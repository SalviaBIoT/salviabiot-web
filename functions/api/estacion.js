// Cloudflare Pages Function: GET /api/estacion (la lógica y su documentación están en ../../api/estacion.js).
import { aplicarSnapshot, calcularHistorico, leerEstacion } from "../../api/estacion.js";

const CACHE_S = 300;

async function leerAsset(env, requestUrl, ruta) {
  try {
    if (!env?.ASSETS || typeof env.ASSETS.fetch !== "function") return null;
    const r = await env.ASSETS.fetch(new Request(new URL(ruta, requestUrl).toString()));
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

export async function onRequestGet({ env, request }) {
  const { status, cuerpo } = await leerEstacion(env);
  const [snapshot, hh] = await Promise.all([
    leerAsset(env, request.url, "/data/estacion-snapshot.json"),
    leerAsset(env, request.url, "/data/horas-historicas.json"),
  ]);
  const base = aplicarSnapshot(cuerpo, snapshot);
  const historico = calcularHistorico(hh, status === 200 ? cuerpo : null);
  const final = historico ? { ...base, historico } : base;
  const respaldo = status !== 200 && !final.error;
  return new Response(JSON.stringify(final), {
    status: status === 200 || respaldo ? 200 : status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? `public, max-age=${CACHE_S}` : "public, max-age=60",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
