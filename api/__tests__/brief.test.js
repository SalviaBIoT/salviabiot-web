import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, {
  defangText,
  escapeHtml,
  isRateLimited,
  resetInMemoryRateLimit,
} from "../brief.js";

const JSON_HEADERS = {
  origin: "https://salviabiot.com",
  "content-type": "application/json",
};

function createMockRes() {
  const headers = {};
  return {
    statusCode: 200,
    headers,
    body: null,
    setHeader(k, v) {
      headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

describe("/api/brief serverless handler", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetInMemoryRateLimit();
    process.env = { ...originalEnv, RESEND_API_KEY: "re_test_key" };
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("escapes HTML special characters safely", () => {
    expect(escapeHtml(`<script>alert("x" & 'y')</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;",
    );
  });

  it("defangs links but keeps own domain and the visitor's email", () => {
    const out = defangText(
      "Mira http://malo.example y www.otro.co · salviabiot.com/pilotos · yo@correo.com · 1.000 msnm",
      ["yo@correo.com"],
    );
    expect(out).toBe(
      "Mira hxxp[:]//malo[.]example y www[.]otro[.]co · salviabiot.com/pilotos · yo@correo.com · 1.000 msnm",
    );
  });

  it("rejects non-POST methods with 405", async () => {
    const res = createMockRes();
    await handler({ method: "GET", headers: {} }, res);
    expect(res.statusCode).toBe(405);
    expect(res.body?.ok).toBe(false);
  });

  it("silently neutralizes honeypot and sub-MIN_FILL_MS submissions", async () => {
    const resHoneypot = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { companyWebsite: "https://spam.example", briefText: "Spam" },
      },
      resHoneypot,
    );
    expect(resHoneypot.statusCode).toBe(200);
    expect(resHoneypot.body?.id).toBeNull();

    const resFast = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { elapsedMs: 500, briefText: "Bot too fast" },
      },
      resFast,
    );
    expect(resFast.statusCode).toBe(200);
    expect(resFast.body?.id).toBeNull();
  });

  it("rejects empty briefText with 400", async () => {
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { elapsedMs: 5000, briefText: "   " },
      },
      res,
    );
    expect(res.statusCode).toBe(400);
    expect(res.body?.ok).toBe(false);
  });

  it("enforces in-memory rate limit fallback after 5 requests per IP", async () => {
    const ip = "198.51.100.42";
    for (let i = 0; i < 5; i += 1) {
      expect(await isRateLimited(ip)).toBe(false);
    }
    expect(await isRateLimited(ip)).toBe(true);
  });

  it("rejects foreign origins and non-JSON content types", async () => {
    const resOrigin = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { ...JSON_HEADERS, origin: "https://evil.example" },
        body: { elapsedMs: 5000, briefText: "x", privacyConsent: true },
      },
      resOrigin,
    );
    expect(resOrigin.statusCode).toBe(403);

    const resNoOrigin = createMockRes();
    await handler(
      { method: "POST", headers: { "content-type": "application/json" }, body: {} },
      resNoOrigin,
    );
    expect(resNoOrigin.statusCode).toBe(403);

    const resText = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { ...JSON_HEADERS, "content-type": "text/plain" },
        body: '{"briefText":"x"}',
      },
      resText,
    );
    expect(resText.statusCode).toBe(415);
  });

  it("neutralizes submissions that omit elapsedMs", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { briefText: "Sin tiempo", privacyConsent: true, email: "a@b.co" },
      },
      res,
    );
    expect(res.statusCode).toBe(200);
    expect(res.body?.id).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("rejects submissions without privacy consent (Ley 1581)", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { elapsedMs: 5000, briefText: "Ficha", privacyConsent: false },
      },
      res,
    );
    expect(res.statusCode).toBe(400);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("fails closed (503) when Upstash is configured but unreachable", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://upstash.invalid";
    process.env.UPSTASH_REDIS_REST_TOKEN = "test";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValue(new Error("network down"));
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: JSON_HEADERS,
        body: { elapsedMs: 5000, briefText: "Ficha", privacyConsent: true },
      },
      res,
    );
    expect(res.statusCode).toBe(503);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls.some(([url]) => String(url).includes("resend"))).toBe(false);
  });

  it("auto-reply returns the brief with links defanged and is capped per recipient", async () => {
    const sent = [];
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
      if (String(url).includes("api.resend.com")) {
        sent.push(JSON.parse(init.body));
        return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
      }
      return new Response("{}", { status: 200 });
    });
    const payload = {
      elapsedMs: 5000,
      privacyConsent: true,
      email: "victima@example.com",
      name: "PHISH-NAME",
      organization: "PHISH-ORG",
      place: "PHISH-PLACE",
      briefText: "PHISH-BRIEF http://malo.example",
    };

    for (let i = 0; i < 3; i += 1) {
      const res = createMockRes();
      await handler(
        { method: "POST", headers: { ...JSON_HEADERS, "x-forwarded-for": `203.0.113.${i}` }, body: payload },
        res,
      );
      expect(res.statusCode).toBe(200);
      expect(res.body?.autoReplySent).toBe(i < 2);
    }

    const autoReplies = sent.filter((m) => m.to[0] === "victima@example.com");
    expect(autoReplies).toHaveLength(2);
    for (const m of autoReplies) {
      const blob = `${m.subject}${m.html}${m.text}`;
      // La copia vuelve al visitante, pero sin enlaces clicables.
      expect(blob).toContain("PHISH-BRIEF");
      expect(blob).toContain("malo[.]example");
      expect(blob).not.toMatch(/https?:\/\/malo|malo\.example/);
    }
  });

  it("returns 400 for malformed JSON", async () => {
    const res = createMockRes();
    await handler({ method: "POST", headers: JSON_HEADERS, body: "{no es json" }, res);
    expect(res.statusCode).toBe(400);
  });

  it("keeps the request in Notion when Resend fails, and 502 only if both fail", async () => {
    process.env.NOTION_API_KEY = "ntn_test";
    let notionOk = true;
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
      if (String(url).includes("api.resend.com")) return new Response("{}", { status: 500 });
      return new Response("{}", { status: notionOk ? 200 : 500 });
    });
    const body = { elapsedMs: 5000, briefText: "Ficha", privacyConsent: true };

    const res = createMockRes();
    await handler({ method: "POST", headers: JSON_HEADERS, body }, res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ ok: true, emailDelivered: false, notionSynced: true });

    notionOk = false;
    const resBoth = createMockRes();
    await handler({ method: "POST", headers: { ...JSON_HEADERS, "x-forwarded-for": "203.0.113.99" }, body }, resBoth);
    expect(resBoth.statusCode).toBe(502);
  });
});
