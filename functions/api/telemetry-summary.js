// Cloudflare Pages Function: GET & POST /api/telemetry-summary
// Expone el resumen operativo canónico de SalviaBIoT desde Upstash KV con fallback
// limpio a `public/data/telemetry-summary.json` si KV no está configurado o no responde.
import {
  handleGetTelemetrySummary,
  handlePostTelemetrySummary,
} from "../../api/telemetry-summary.js";

const BASE_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

export async function onRequestGet({ request, env }) {
  const { status, body, cacheControl } = await handleGetTelemetrySummary({
    env,
    requestUrl: request.url,
  });
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      "Cache-Control": cacheControl,
    },
  });
}

export async function onRequestPost({ request, env }) {
  const rawBody = await request.text();
  const headers = Object.fromEntries(request.headers);
  const { status, body } = await handlePostTelemetrySummary({
    env,
    headers,
    rawBody,
  });
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...BASE_HEADERS,
      "Cache-Control": "no-store",
    },
  });
}
