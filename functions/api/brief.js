// Cloudflare Pages Function: POST /api/brief
// Adaptador delgado sobre el handler de api/brief.js (misma lógica que Vercel,
// una sola fuente de verdad). Requiere el flag de compatibilidad `nodejs_compat`
// (Settings → Runtime → Compatibility flags) por el uso de node:crypto.
import handler from "../../api/brief.js";

function syncEnv(env) {
  globalThis.process ??= { env: {} };
  globalThis.process.env ??= {};
  for (const [key, value] of Object.entries(env ?? {})) {
    if (typeof value === "string") globalThis.process.env[key] = value;
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  syncEnv(env);

  const headers = Object.fromEntries(request.headers);
  const rawBody = request.method === "POST" ? await request.text() : "";
  const req = {
    method: request.method,
    headers: {
      ...headers,
      "x-forwarded-for": headers["cf-connecting-ip"] ?? headers["x-forwarded-for"] ?? "",
    },
    body: rawBody,
    socket: {},
  };

  // `_headers` de Pages no se aplica a respuestas de Functions: se fijan aquí.
  const outHeaders = new Headers({
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "Cross-Origin-Resource-Policy": "same-origin",
  });
  let status = 200;
  let payload = "";
  const res = {
    setHeader(name, value) {
      outHeaders.set(name, value);
    },
    status(code) {
      status = code;
      return res;
    },
    json(data) {
      outHeaders.set("Content-Type", "application/json; charset=utf-8");
      payload = JSON.stringify(data);
      return res;
    },
  };

  try {
    await handler(req, res);
  } catch {
    status = 500;
    outHeaders.set("Content-Type", "application/json; charset=utf-8");
    payload = JSON.stringify({ ok: false, fallback: true, message: "Error interno." });
  }
  return new Response(payload, { status, headers: outHeaders });
}
