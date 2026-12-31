# ARCHITECTURE.md — Arquitectura Web (`salviabiot-web`)

> **Alcance exclusivo Web:** Mapa vivo de 1 página del portal `https://salviabiot.com`. **Obligatorio actualizar la Bitácora al cerrar cada sprint web.** Las arquitecturas de Estaciones (`SalviaBIoT_Core/ARCHITECTURE.md`) y Plataforma (`SalviaBIoT_Platform/ARCHITECTURE.md`) viven separadas en sus propios repositorios.

## 1. Mapa de Rutas (24 SSG + 1 Serverless API)

Prerenderizadas en build por [scripts/prerender.mjs](scripts/prerender.mjs) (15 ES + 9 EN) y verificadas por [scripts/check-quality.mjs](scripts/check-quality.mjs):

| Grupo | Rutas | Controlador Principal |
| :--- | :--- | :--- |
| **ES Core** | `/`, `/estaciones`, `/estaciones/:stationSlug` (`terrabit`, `yaku`, `wayra`, `apu`), `/inteligencia`, `/simulador` | [src/App.tsx](src/App.tsx) → `src/pages/*` |
| **ES Evidencia & Lab** | `/evidencia`, `/manifiesto`, `/pilotos`, `/docs`, `/equipo`, `/estado` | [src/App.tsx](src/App.tsx) → `src/pages/*` |
| **ES Legal & Redirect** | `/privacidad`, `/terminos` (`/ia` redirige a `/inteligencia`) | [src/App.tsx](src/App.tsx) → `src/pages/*` |
| **EN (Mirror SSG)** | `/en`, `/en/stations`, `/en/intelligence`, `/en/evidence`, `/en/pilots`, `/en/docs`, `/en/team`, `/en/privacy`, `/en/terms` | [src/lib/i18nRoutes.ts](src/lib/i18nRoutes.ts) · [src/i18n/useI18n.ts](src/i18n/useI18n.ts) → páginas unificadas `src/pages/*` |
| **API Serverless** | `POST /api/brief` (radicación de pilotos con honeypot, `MIN_FILL_MS`, rate-limit y Resend/webhook) | [api/brief.js](api/brief.js) · [functions/api/brief.js](functions/api/brief.js) · [public/_headers](public/_headers) · [public/_redirects](public/_redirects) |

## 2. Mapa de Carpetas y Límites de Responsabilidad

- `src/pages/` — Páginas de ruta, metadata (`usePageMeta`) y composición de secciones. **Sin métricas de campo ni catálogos hardcodeados.**
- `src/components/` — `layout/` (`MainLayout`, header/footer), `sections/` (incluye `brief/` y `simulator/` modularizados `< 400` líneas), `brand/` (avatares, logos, badges) y `ui/`.
- `src/data/` — **Fuente Única de Verdad** de métricas, campañas, estaciones y hallazgos.
- `src/i18n/` — Diccionarios tipados compartidos (`types.ts`, `es.ts`, `en.ts`) y hook síncrono `useI18n.ts` compatible con SSG.
- `src/hooks/` & `src/lib/` — Lógica pura y hooks compartidos (`useSiteTheme`, `usePageMeta`, `mandarinEngine`, `i18nRoutes`, `analytics`).
- `src/styles/` — Design system modularizado (`index.css` → `tokens.css`, `components.css`, `animations.css`, `light-mode.css`).
- `api/` — Lógica de `brief.js` (handler compartido, probado con Vitest).
- `functions/` — Pages Functions de Cloudflare (adaptador de `/api/brief`).
- `public/_headers` y `public/_redirects` — Cabeceras de seguridad y redirecciones 301 (Cloudflare Pages).
- `scripts/` — Pipeline SSG (`prerender.mjs`) y auditoría SEO/enlaces/calidad (`check-quality.mjs`).
- `public/` — Activos estáticos (`assets/salviabiot/`, `brand/layers/`, `data/CAMPO-001..004.csv`, `data/README.md`).

## 3. Fuente Única de Verdad (Métricas Públicas)

| Métrica | Valor Canónico | Archivo Fuente (`src/data/`) | Uso Principal |
| :--- | :--- | :--- | :--- |
| Horas netas en campo (`CAMPO-001..004`) | `532,33 h` (`4` despliegues) | `TERRABIT_DATASET_SUMMARY.fieldHoursTotal` ([historicalCampaigns.ts](src/data/historicalCampaigns.ts)) | `/evidencia`, `/manifiesto`, Home |
| Sesión continua más larga (`CAMPO-002`) | `207,66 h` (`8,65 días`, `20–28 jul 2026`) | `TERRABIT_DATASET_SUMMARY.longestContinuousSession` ([historicalCampaigns.ts](src/data/historicalCampaigns.ts)) | `/evidencia`, Home |
| Muestras válidas en 4 CSV públicos | `3.273` (`3.275` crudas) | `TERRABIT_DATASET_SUMMARY.fieldSamplesTotal` ([historicalCampaigns.ts](src/data/historicalCampaigns.ts)) | `/evidencia`, `/manifiesto`, `public/data/README.md` |
| Total acumulado estación + banco largo | `22.933` (`17.435` banco 5 s + `5.498` curadas) | `TERRABIT_DATASET_SUMMARY.totalRecordedIncludingLongBench` ([historicalCampaigns.ts](src/data/historicalCampaigns.ts)) | `/evidencia`, `public/data/README.md` |
| Estabilidad académica InBeersa (UTP) | `81,13 h` (`993/993` JSON, `500 WAV`) | `INBEERSA_ACADEMIC_EVIDENCE` ([historicalCampaigns.ts](src/data/historicalCampaigns.ts)) | `/evidencia`, `/equipo` |

## 4. Contratos de Tema y Marca

- **Tema (`dark` / `light`):** Gestionado en `App.tsx` (`localStorage.salviabiot_theme` + `html[data-theme]`) y leído reactivamente por componentes mediante [useSiteTheme.ts](src/hooks/useSiteTheme.ts).
- **Avatares Canvas v2.2:** Activos en `public/assets/salviabiot/` (`Savia_Personaje_Base_Alfa.png`, `Savia_Ojos_Feliz_Overlay.png`, `Mandarin_Personaje_Base_Alfa.png`, `Mandarin_Ojos_Feliz_Overlay.png`).
- **Bloque F (Capas Hardware/Software):** Variantes `_Claro.svg` y `_Oscuro.svg` para `INTI`, `CHASKI`, `MAYU` y `KUNTUR` en `public/brand/layers/`.

## 5. Bitácora de Sprints

- **Enlace a la demostración (2026-12-31):** los botones «Plataforma» del menú abren `https://demo.salviabiot.com` (`SITE_CONFIG.demoUrl`), también enlazado en la portada y en `/pilotos/`. Es la página del cliente de `SalviaBIoT_Platform` con datos grabados, no en vivo. `app.salviabiot.com` sigue reservado para la plataforma real y `VITE_PLATFORM_LIVE` no cambia.

- **Nombre de la estación (2026-12-31):** la estación física pasa a llamarse `TRB-MYU-KTR-001` en textos, catálogos y datos públicos (antes «TerraBit INTI»: `INTI` es el perfil solar y esta estación usa red eléctrica, `MYU`). TerraBit sigue como dominio de suelo. No cambian los nombres de los CSV publicados. `horas-historicas` se regeneró desde `horas_historicas.py`; `SHA256SUMS.txt` actualizado. Los CSV se versionan byte a byte (`.gitattributes`): Git convertía sus saltos de línea y los hashes publicados no coincidían con la descarga; `check-quality.mjs` ahora lo controla. `CAMPO-003` pasa a `172,00 h` netas y `CAMPO-005` recoge el cambio a sombra y ventilación del 18 de diciembre.

- **InBeersa: horas totales y racha continua (2026-12-21):** `public/data/inbeersa-summary.json` y `STATIC_INBEERSA_FALLBACK` pasan de `81,13 h` (prueba de nov) a `299,20 h` = `243,34 h` con dato medido en SD (hasta 2026-12-19 08:13) + `55,86 h` de **continuidad declarada** por el responsable (sin registro medido), y añaden `racha_continua_h` (`217,01 h`). Estado `DECLARADO`; regla única de horas (hueco <= 2 h). Nuevos campos opcionales validados en `api/telemetry-summary.js`. Nueva `GET /api/inbeersa` ([api/inbeersa.js](api/inbeersa.js) · [functions/api/inbeersa.js](functions/api/inbeersa.js)): lee `temperatura_interna` (y `horas_func` / `racha_continua_h` cuando el firmware 2.5.0 las publique) de Ubidots, comprueba que no haya huecos > 2 h desde el último dato medido y devuelve `en_marcha` / `sin_confirmar` / `revisar`; sin Ubidots sirve el libro congelado. Secretos solo en el servidor: `UBIDOTS_INBEERSA_TOKEN` (solo lectura) y `UBIDOTS_INBEERSA_DEVICE` (`inbeersa-nodo01`) — **pendiente añadirlas a `.env.example`** y a las variables de Cloudflare Pages. Tarjeta «Horas de operación» muestra total, racha y la nota de horas declaradas. El JSON se regenera desde el libro con `tools/web/generar_resumen_web.py` del repo `Estacion_InBeersa`. Parámetros `start`/`page_size`/`next` de Ubidots **sin verificar contra una respuesta real**.

- **InBeersa en Evidencia y PDF por script (2026-12-18):** El bloque de la estación InBeersa (semillero Kilby, UTP) vuelve a `/evidencia/` como `InBeersaEvidence.tsx`, con su aviso de independencia jurídica. Nuevo `scripts/export-pdf.mjs` (`npm run export:pdf`, dependencia de desarrollo `playwright-core`, usa el Chrome/Edge instalado): sirve `dist/`, imprime `/resumen/` y `/en/summary/` a A4 de una sola página (falla si hay más) y escribe `public/descargas/SalviaBIoT_Resumen_{ES,EN}.pdf`, que se versionan. Flujo: `npm run build && npm run export:pdf` y volver a compilar si cambian los textos. `/resumen` añade logo, cifras destacadas y botón de descarga.

- **Identidad, intro que nace del logo y casos de uso (2026-12-18, sin commit):** La intro ya no tiene botón: el isotipo grande (`IsotipoSvg.tsx`, `IsotipoIntroOverlay.tsx`) se dibuja y viaja (FLIP, `computeTravelTransform` en `src/data/brand.ts`) hasta la «o» del logo de la portada; solo en `/` y `/en`, una vez por pestaña (`sessionStorage`). El overlay vive en el HTML estático y `public/theme-init.js` marca `html.intro-pending` antes del primer pintado (sin parpadeo; red de seguridad CSS a los 8 s; `prefers-reduced-motion` la omite). Constantes de la «o» medidas por píxeles de los PNG del wordmark. `Navbar`: logo compacto oficial, enlaces Casos de uso y Simulador, botón Plataforma en `2xl`, redes en el menú móvil, menú colapsado bajo `xl`. `HeroSection`: lema «Inteligencia Ambiental · Monitoreo Hecho en Colombia» tricolor, público amplio y TerraBit (suelo y aire). `src/data/sampling.ts`: «hoy una lectura cada 5 min», con la cadencia real por campaña (CAMPO-002/003 ≈ 15 min; el motivo está **pendiente de confirmar** con Daniel). Nuevas rutas `/casos-de-uso`, `/en/use-cases` (`src/data/useCases.ts`; tarjetas con foto solo cuando exista) y `/resumen`, `/en/summary` (A4 de una página, imprimible; cifras desde `src/data/`). Estados alineados con `ESTADO_REAL.md` (Savia/Mandarín en banco; Portal «Operativo»; paso 5 del flujo = hoja de ruta). Botón flotante móvil solo tras el primer scroll. No se tocaron registros totales ni horas. **Pendiente:** PDF generado por script (requiere aprobar Playwright), jerga a `/docs/`, Evidencia/Equipo/Pilotos (Fase E), home EN con lema tricolor, fotos de campo.

- **Reforma Narrativa, Intro Isotipo & Claridad (2026-12-18):** Implementada animación de apertura del isotipo (`IsotipoIntroOverlay.tsx`, basada en `SalviaBIoT_Suite_Animada_v5.html` comprimida a ~2.2 s, 1x por sesión vía `sessionStorage`, con soporte `prefers-reduced-motion` y botón Saltar). Corregido contraste del logo en `Navbar` para Modo Campo (claro) usando el isotipo SVG + wordmark tipográfico; simplificado `Navbar` a 5 enlaces + `Más` + CTA `Solicitar piloto`; depurados los bordes sociales del `Footer` conservando los 3 correos oficiales. Reescrito `HeroSection`, `HUD_METRICS`, `HomePage` (añadido bloque *El problema*), `EcosystemOverview` (explicación de *gajos*), `StationsCompactStrip` (protagonismo de TerraBit frente a módulos en diseño) y `FieldEvidenceSection` (enlace a `/estado`). Ocultadas tarjetas vacías de galería e InBeersa en `/evidencia`; añadidas respuestas rápidas y ancla directa al formulario en `/pilotos`; integrado `/manifiesto` en `/equipo` con redirección `301` (`public/_redirects`). `npm run gate` en verde (38/38 tests, 24 rutas SSG).

- **Puente de Telemetría Operativa (2026-12-17):** Añadido contrato único `public/data/telemetry-summary.json` (respaldo estático validado `532,33 h` / `3.273` muestras / `4` campañas) y Pages Function `GET`/`POST /api/telemetry-summary` ([api/telemetry-summary.js](api/telemetry-summary.js) · [functions/api/telemetry-summary.js](functions/api/telemetry-summary.js)) con autenticación Bearer (`TELEMETRY_SYNC_TOKEN`), aislamiento estricto de ámbito (`salviabiot`), almacenamiento en Upstash KV y fallback automático al JSON estático.

- **Sprint 4 · Rutas y caché (2026-12-10):** `Link`/`NavLink` se importan de `src/components/common/AppLink.tsx`, que añade la barra final (`withTrailingSlash` en `src/lib/paths.ts`) y evita el 308 de Pages en cada enlace interno. `check-quality.mjs` falla si un `href` interno del `dist/` queda sin barra. JSON-LD con barra final. Imágenes sin hash movidas de `/assets/salviabiot/` a `/media/salviabiot/` (caché 7 días; `/assets/*` queda solo para archivos con hash). Corregido: el botón flotante de pilotos aparecía en `/pilotos/` en visitas directas.

- **Correos de /api/brief (2026-12-10):** la autorrespuesta vuelve a incluir la copia de la ficha y el nombre, pasados por `defangText` (enlaces desactivados, se conservan `salviabiot.com` y el correo del visitante), con tope de 2500 caracteres y aviso "¿No enviaste esta solicitud?". Cabecera de marca compartida (`brandHeaderHtml`) con el wordmark recortado `SalviaBIoT_Wordmark_Principal_Tight.png` a 300 px en ambos correos.

- **Seguridad y SEO post-auditoría (2026-12-10):** `api/brief.js` exige `Origin` permitido (`BRIEF_ALLOWED_ORIGINS` para extras) y `Content-Type: application/json`, `elapsedMs` obligatorio, consentimiento Ley 1581 validado en servidor (marca de tiempo del servidor), falla cerrado (503) si Upstash está configurado y no responde, y la autorrespuesta ya no incluye texto del visitante (tope 2/destinatario y 40 globales cada 24 h). `functions/api/brief.js` añade cabeceras de seguridad. `canonical`, `hreflang`, `og:url`, sitemap y `/ia` usan barra final (forma servida por Cloudflare Pages). 21 tests.

- **Salida de Vercel (2026-12-10):** Eliminado `vercel.json`; `scripts/check-quality.mjs` ahora valida `public/_headers` y `public/_redirects` (antes validaba la configuración de Vercel, que ya no se servía). Hosting, analítica y API en Cloudflare.
- **Infra (2026-12-10):** `.gitignore` con bloque Zero-Trust estándar y `.github/dependabot.yml` (npm semanal agrupando minor/patch, GitHub Actions mensual). Sin cambios de UI, rutas ni contenido.

- **Sprint 4 (2026-12-06):** Suite Vitest (16 tests en `mandarinEngine`, `buildMandarinRecommendation`, `i18nRoutes` y `api/brief`), script `npm run gate` en `package.json`, CI en `.github/workflows/ci.yml` y rate-limit Upstash Redis REST + fallback `Map` en `api/brief.js` (documentado en `.env.example`).
- **Sprint 3 (2026-12-06):** Migración a `src/i18n/` (`types.ts`, `es.ts`, `en.ts`, `useI18n.ts`) tipado compartido ES/EN sin librerías externas (`0 KB` extra), unificación de las 9 rutas `/en/*` y `BriefBuilderSection`, y eliminación de `EnglishPages.tsx` y `EnBriefBuilderSection.tsx` preservando 25 rutas SSG, `hreflang` y `canonical`.
- **Sprint 2 (2026-12-06):** Modularización `< 400` líneas sin cambios de UI ni rutas: `BriefBuilderSection.tsx` → `src/components/sections/brief/` (6 módulos), `MandarinSimulator.tsx` → `src/components/sections/simulator/` (6 módulos) y `src/styles/index.css` → `tokens.css`, `components.css`, `animations.css` y `light-mode.css`.
- **Sprint 1 (2026-12-06):** Creación de `ARCHITECTURE.md`, actualización de `AGENTS.md` (Fuente Única de Verdad + gate de cierre), centralización de `207,66 h` (`CAMPO-002`) y métricas de `TERRABIT_DATASET_SUMMARY`, y documentación explícita de `22.933` (`17.435` + `5.498`) en `historicalCampaigns.ts` y `public/data/README.md`.
