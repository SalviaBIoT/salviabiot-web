// Cloudflare Pages Function: GET /api/estacion (la lógica y su documentación están en ../../api/estacion.js).
import { leerEstacion } from "../../api/estacion.js";

const CACHE_S = 300;

export async function onRequestGet({ env }) {
  const { status, cuerpo } = await leerEstacion(env);
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? `public, max-age=${CACHE_S}` : "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
