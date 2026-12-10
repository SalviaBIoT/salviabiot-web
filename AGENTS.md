# AGENTS.md — salviabiot-web

> Si este archivo y el código difieren, manda el código.

## 1. Alcance
- Portal `https://salviabiot.com` en Cloudflare Pages (Vite + React + TypeScript estricto, SSG + Pages Function `functions/api/brief.js`; Vercel retirado 2026-12-10). Mapa en `ARCHITECTURE.md`.

## 2. Límites
- Métricas, campañas y estaciones viven en `src/data/`. No escribirlas a mano en `src/pages/`.
- Módulos de sección por debajo de 400 líneas.
- `POST /api/brief`: no quitar honeypot, tiempo mínimo de llenado ni límite de tasa.

## 3. Cierre y seguridad
- `npm run gate` (tipos, tests, build, calidad) y entrada en la bitácora de `ARCHITECTURE.md`.
- Cada push a `main` publica en producción: no hacer push sin aprobación de Daniel.
- Nunca leer ni commitear `.env` reales; documentar variables nuevas en `.env.example`.

## Cifras y estados
- Antes de escribir cualquier dato, cifra o estado de este proyecto, verifícalo en la fuente de verdad del autor (no pública) y usa el verbo exacto: VALIDADO, CONSTRUIDO, EN DESARROLLO, HOJA DE RUTA o DECLARADO.
- Si no tienes acceso a esa fuente, pregunta; no lo afirmes.
