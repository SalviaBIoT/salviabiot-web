// Cloudflare Pages Function: GET /api/inbeersa (la lógica y su documentación están en ../../api/inbeersa.js).
// Solo lectura. Si Ubidots no está configurado o no responde, sirve el libro publicado (public/data/inbeersa-summary.json)
// congelado y marcado como respaldo: nunca un error vacío ni una cifra presentada como «en vivo» sin serlo.
import { calcularHoras, leerInbeersa } from "../../api/inbeersa.js";
import { STATIC_INBEERSA_FALLBACK } from "../../api/telemetry-summary.js";

const CACHE_S = 120;

async function leerLibro(env, requestUrl) {
  try {
    if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
      const r = await env.ASSETS.fetch(new Request(new URL("/data/inbeersa-summary.json", requestUrl).toString()));
      if (r.ok) return await r.json();
    }
  } catch {
    // continúa al respaldo embebido
  }
  return { ...STATIC_INBEERSA_FALLBACK };
}

export async function onRequestGet({ env, request }) {
  const libro = await leerLibro(env, request.url);
  const { status, cuerpo } = await leerInbeersa({ env, libro });
  const ahoraMs = Date.now();
  let final = cuerpo;
  if (status !== 200) {
    const r = calcularHoras({ libro, ahoraMs });
    const edad = Math.max(0, Math.round((ahoraMs - Date.parse(r.ultima_confirmacion_iso)) / 1000));
    final = {
      estacion: "inbeersa",
      ...r,
      horas_declaradas: libro.horas_declaradas ?? 0,
      edad_s: Number.isFinite(edad) ? edad : null,
      estado_verificacion: "DECLARADO",
      fuente: "respaldo: libro publicado (la lectura en vivo no está disponible)",
    };
  }
  return new Response(JSON.stringify(final), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? `public, max-age=${CACHE_S}` : "public, max-age=60",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
