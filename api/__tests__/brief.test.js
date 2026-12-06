import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, {
  escapeHtml,
  isRateLimited,
  resetInMemoryRateLimit,
} from "../brief.js";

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
        headers: {},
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
        headers: {},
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
        headers: {},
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
});
