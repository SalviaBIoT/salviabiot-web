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

## Reportes y trazabilidad
- Este repo es del ámbito `salviabiot`. Todo reporte de sesión, auditoría o decisión (de código o no: visual, de marca, de campo) va al **hub privado de ese ámbito** (`salviabiot-hq`), en `reportes/`; no a este repo ni a la raíz.
- **Escríbelo como archivo, no solo en tu respuesta.** Pasos: (1) lee `ecosistema/mapa.yaml` de `ecosistema-hq` (carpeta `00_Ecosistema_HQ`, hermana de las carpetas de proyectos en `Developer/`) y toma la `ruta` del hub `salviabiot-hq`; (2) copia `plantillas/reporte.md` de ese hub a `reportes/<ID>_<Titulo>_<AAAA-MM-DD>.md` con **todos** sus campos (`id, fecha, tipo: Reporte, ambito, estado, clasificacion`; no inventes otros valores); (3) el `id` es el siguiente libre del prefijo que usa el hub (mira su `INDICE.md`; nunca reutilices uno); (4) ejecuta `python herramientas/cerrar.py` en `ecosistema-hq` y corrige lo que falle. Sin commit ni push salvo orden de Daniel.
- Solo si no tienes acceso al disco de Daniel: entrega el reporte completo en tu respuesta con su *front-matter* y di que debe guardarse en `salviabiot-hq`.
- La documentación técnica propia del repo (README, ARCHITECTURE, `docs/`) sí se queda aquí.
