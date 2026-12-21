import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const DIST_SSR = path.join(ROOT, "dist-ssr");
const BASE_URL = "https://salviabiot.com";
// Cifras de funcionamiento: salen del JSON generado desde los CSV (scripts/horas_historicas.py), no se escriben a mano.
const HH = JSON.parse(fs.readFileSync(path.join(ROOT, "public", "data", "horas-historicas.json"), "utf-8"));
const HH_HORAS_ES = HH.historico_total_h.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const HH_HORAS_EN = HH.historico_total_h.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const HH_MUESTRAS = HH.campanas.reduce((a, c) => a + c.muestras_validas, 0);
const HH_N = HH.historico_total_campanas;
// Cloudflare Pages sirve /ruta/index.html en /ruta/ y redirige /ruta -> /ruta/ (308).
// Las URL canónicas y hreflang usan la forma final para no apuntar a redirecciones.
const absUrl = (p) => `${BASE_URL}${p === "/" ? "/" : `${p.replace(/\/+$/, "")}/`}`;

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SalviaBIoT",
  alternateName: "Biological Internet of Things",
  url: `${BASE_URL}/`,
  logo: `${BASE_URL}/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg`,
  email: "contacto@salviabiot.com",
  founder: {
    "@type": "Person",
    name: "Daniel Felipe Duque Lizarralde",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pereira",
    addressRegion: "Risaralda",
    addressCountry: "CO",
  },
  sameAs: [
    "https://www.linkedin.com/company/salviabiot",
    "https://www.instagram.com/salviabiot/",
    "https://www.facebook.com/salviabiot/",
    "https://x.com/SalviaBIoT",
    "https://www.youtube.com/@SalviaBIoT",
    "https://github.com/SalviaBIoT",
  ],
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SalviaBIoT",
  url: `${BASE_URL}/`,
  inLanguage: "es-CO",
};

function makeProductJsonLd(name, description, url) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: absUrl(url.replace(BASE_URL, "")),
    brand: {
      "@type": "Brand",
      name: "SalviaBIoT",
    },
  };
}

const ROUTES = [
  {
    path: "/",
    title: "SalviaBIoT | De Sensores a Decisiones · Inteligencia Ambiental",
    description:
      "Inteligencia ambiental y monitoreo de campo hecho en Colombia: estaciones modulares (TerraBit validado en campo), plataforma Savia Local-First y copiloto Mandarín.",
    jsonLd: [ORG_JSONLD, WEBSITE_JSONLD],
  },
  {
    path: "/estaciones",
    title: "Estaciones Modulares (TRB · YKU · WYR · APU) | SalviaBIoT",
    description:
      "Comparativa técnica, selector de estación y fichas de TerraBit (validado en campo), Yaku, Wayra y Apu (en diseño).",
  },
  {
    path: "/estaciones/terrabit",
    title: "Estación TerraBit (TRB) · Tierra y Suelo | SalviaBIoT",
    description:
      "Nodo edafoclimático validado en campo (CAMPO-004, 97,14 h): humedad de suelo en 2 profundidades, temperatura radicular DS18B20, aire, presión y VPD.",
    jsonLd: [
      makeProductJsonLd(
        "Estación TerraBit (TRB)",
        "Nodo edafoclimático validado en campo para humedad relativa de suelo, temperatura radicular y VPD.",
        `${BASE_URL}/estaciones/terrabit`,
      ),
    ],
  },
  {
    path: "/estaciones/yaku",
    title: "Estación Yaku (YKU) · Agua y Cuencas | SalviaBIoT",
    description:
      "Centinela hidrológico en diseño para nivel, temperatura hídrica y calidad básica en quebradas y bocatomas.",
    jsonLd: [
      makeProductJsonLd(
        "Estación Yaku (YKU)",
        "Centinela hidrológico en diseño para monitoreo de cuencas y bocatomas.",
        `${BASE_URL}/estaciones/yaku`,
      ),
    ],
  },
  {
    path: "/estaciones/wayra",
    title: "Estación Wayra (WYR) · Aire y Atmósfera | SalviaBIoT",
    description:
      "Estación microclimática en diseño para VPD, lluvia, radiación y CO₂ ambiental como contexto de cultivos y bosques.",
    jsonLd: [
      makeProductJsonLd(
        "Estación Wayra (WYR)",
        "Estación microclimática en diseño para demanda evaporativa y contexto atmosférico.",
        `${BASE_URL}/estaciones/wayra`,
      ),
    ],
  },
  {
    path: "/estaciones/apu",
    title: "Estación Apu (APU) · Nodo Maestro | SalviaBIoT",
    description:
      "Concentrador territorial en diseño / hoja de ruta para enlazar nodos satélite en alta montaña y zonas sin señal.",
    jsonLd: [
      makeProductJsonLd(
        "Concentrador Apu (APU)",
        "Concentrador territorial en diseño para redes de sensores en montaña y páramo.",
        `${BASE_URL}/estaciones/apu`,
      ),
    ],
  },
  {
    path: "/inteligencia",
    title: "Inteligencia Ambiental · Savia & Mandarín | SalviaBIoT",
    description:
      "Arquitectura de Inteligencia Ambiental en dos capas: Savia (plataforma Local-First) y Mandarín (copiloto traductor en gajos).",
  },
  {
    path: "/simulador",
    title: "Laboratorio Interactivo Mandarín | SalviaBIoT",
    description:
      "Simulador abierto de diagnóstico en gajos y cálculo de VPD (Tetens) con datos sintéticos de demostración.",
  },
  {
    path: "/evidencia",
    title: `Centro de Evidencia Abierta · ${HH_N} Despliegues en Campo | SalviaBIoT`,
    description:
      `${HH_N} despliegues reales en campo (${HH_MUESTRAS.toLocaleString("es-CO")} muestras y ${HH_HORAS_ES} h acumuladas, incluyendo CAMPO-004 de 97,14 h), transparencia forense y CSV bajo CC BY 4.0.`,
  },
  {
    path: "/pilotos",
    title: "Solicitar Piloto, Finca Zero & Alianzas | SalviaBIoT",
    description:
      "Ficha de proyecto en 3 pasos para postular tu finca, cuenca o reserva a un piloto SalviaBIoT con tratamiento de datos Ley 1581.",
  },
  {
    path: "/docs",
    title: "Documentación, Arquitectura y Glosario | SalviaBIoT",
    description:
      "Diagrama único de arquitectura con niveles de madurez, glosario técnico, explicación de Mandarín y gajos, y nota cultural andina.",
  },
  {
    path: "/equipo",
    title: "Equipo, Trayectoria y Frontera Institucional | SalviaBIoT",
    description:
      "Fundador de SalviaBIoT en Pereira, Colombia, formación en Ingeniería Electrónica UTP y separación transparente frente a semilleros académicos.",
  },
  {
    path: "/casos-de-uso",
    title: "Casos de uso: fincas, huertas, reservas e investigación | SalviaBIoT",
    description:
      "Dónde ayuda SalviaBIoT: cultivos de altura, huertas, reservas y cuencas, e investigación. Cada caso dice qué está probado hoy y qué falta validar.",
  },
  {
    path: "/resumen",
    title: "Resumen de una página | SalviaBIoT",
    description:
      "SalviaBIoT en una página: qué es, qué mide, evidencia en campo, qué viene y cómo postular a un piloto. Listo para imprimir o guardar como PDF.",
  },
  {
    path: "/estado",
    title: "Estado del Ecosistema y Plataforma | SalviaBIoT",
    description:
      "Estado real y transparente de salviabiot.com v3.0, firmware TerraBit v4.5.2, SalviaBIoT_Platform Local-First y próximos hitos.",
  },
  {
    path: "/privacidad",
    title: "Política de Privacidad y Tratamiento de Datos | SalviaBIoT",
    description:
      "Política de tratamiento de datos personales (Ley 1581 de 2012, Colombia) y principios de Soberanía del Dato de SalviaBIoT.",
  },
  {
    path: "/terminos",
    title: "Términos de Uso y Propiedad Intelectual | SalviaBIoT",
    description:
      "Condiciones de uso de salviabiot.com, alcance de etiquetas de madurez, licencias abiertas (Apache-2.0 / MIT) y reserva de marca.",
  },
  {
    path: "/en",
    lang: "en",
    title: "SalviaBIoT | From Sensors to Decisions · Environmental Intelligence",
    description:
      "Colombian environmental monitoring and field intelligence: modular TerraBit station (field-validated), Local-First Savia platform, and Mandarin copilot.",
  },
  {
    path: "/en/stations",
    lang: "en",
    title: "Modular Stations (TerraBit · Yaku · Wayra · Apu) | SalviaBIoT",
    description:
      "Honest maturity status of SalviaBIoT modular stations: TerraBit (field-validated), Yaku, Wayra, and Apu (in design / roadmap).",
  },
  {
    path: "/en/evidence",
    lang: "en",
    title: `Open Field Evidence (${HH_N} Deployments · CAMPO-005) | SalviaBIoT`,
    description:
      `${HH_N} real field deployments (${HH_MUESTRAS.toLocaleString("en-US")} samples, ${HH_HORAS_EN} h accumulated) including CAMPO-004 (97.14 h, 1,144 samples, 0 bus errors) with CC BY 4.0 CSV download.`,
  },
  {
    path: "/en/pilots",
    lang: "en",
    title: "Pilots, Finca Zero & Partnerships | SalviaBIoT",
    description:
      "Apply for a 45–60 day Finca Zero field pilot in Colombia's Coffee Region or explore institutional research partnerships.",
  },
  {
    path: "/en/intelligence",
    lang: "en",
    title: "Environmental Intelligence · Savia & Mandarín | SalviaBIoT",
    description:
      "Two-layer Environmental Intelligence architecture: Savia (Local-First SQLite platform with Safety Interlock) and Mandarín (actionable gajos copilot).",
  },
  {
    path: "/en/docs",
    lang: "en",
    title: "Documentation, Architecture & Glossary | SalviaBIoT",
    description:
      "SalviaBIoT system architecture, ADR-EMP-002 modular naming standard, technical glossary (VPD, EMA, Savia Link), and Andean cultural note.",
  },
  {
    path: "/en/team",
    lang: "en",
    title: "Team, Background & Institutional Boundary | SalviaBIoT",
    description:
      "SalviaBIoT founder Daniel Felipe Duque Lizarralde (Electronic Engineering UTP, Pereira), visual alliance with Noctua Visual Lab, and academic IP boundary.",
  },
  {
    path: "/en/use-cases",
    lang: "en",
    title: "Use cases: farms, gardens, reserves and research | SalviaBIoT",
    description:
      "Where SalviaBIoT helps: highland crops, gardens, reserves and watersheds, and research. Each case shows what is tested today and what is still to be validated.",
  },
  {
    path: "/en/summary",
    lang: "en",
    title: "One-page summary | SalviaBIoT",
    description:
      "SalviaBIoT in one page: what it is, what it measures, field evidence, what comes next and how to apply for a pilot. Ready to print or save as PDF.",
  },
  {
    path: "/en/privacy",
    lang: "en",
    title: "Privacy Policy & Data Sovereignty | SalviaBIoT",
    description:
      "Personal data processing policy (Colombia Law 1581 of 2012) and environmental Data Sovereignty principles at SalviaBIoT.",
  },
  {
    path: "/en/terms",
    lang: "en",
    title: "Terms of Use & Open Licenses | SalviaBIoT",
    description:
      "Terms of use for salviabiot.com, scope of engineering maturity labels, open-source licenses (MIT / Apache-2.0 / CC BY 4.0), and trademark notice.",
  },
];

const HREFLANG_PAIRS = [
  ["/", "/en"],
  ["/estaciones", "/en/stations"],
  ["/inteligencia", "/en/intelligence"],
  ["/evidencia", "/en/evidence"],
  ["/pilotos", "/en/pilots"],
  ["/docs", "/en/docs"],
  ["/equipo", "/en/team"],
  ["/casos-de-uso", "/en/use-cases"],
  ["/resumen", "/en/summary"],
  ["/privacidad", "/en/privacy"],
  ["/terminos", "/en/terms"],
];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function run() {
  const templatePath = path.join(DIST, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");
  const ssrModuleUrl = pathToFileURL(path.join(DIST_SSR, "entry-server.js")).href;
  const { render } = await import(ssrModuleUrl);

  const noscriptBlock = `
    <noscript>
      <div style="max-width:640px;margin:24px auto;padding:16px 20px;border:1px solid #10b981;border-radius:12px;background:#111922;color:#f8fafc;font-family:sans-serif;">
        <strong>SalviaBIoT · De Sensores a Decisiones</strong><br/>
        Inteligencia ambiental y monitoreo hecho en Colombia. Para usar el simulador interactivo activa JavaScript o escríbenos a
        <a href="mailto:contacto@salviabiot.com" style="color:#34d399;">contacto@salviabiot.com</a>.
      </div>
    </noscript>`;

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const canonicalUrl = absUrl(route.path);

    let html = template;
    if (route.lang === "en") {
      html = html.replace('<html lang="es">', '<html lang="en">');
      html = html.replace(
        '<meta property="og:locale" content="es_CO" />',
        '<meta property="og:locale" content="en_US" />',
      );
    }
    html = html.replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeAttr(route.title)}</title>`,
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    );
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    );

    if (route.jsonLd && route.jsonLd.length > 0) {
      const ldScripts = route.jsonLd
        .map(
          (obj) =>
            `<script type="application/ld+json">${JSON.stringify(obj)}</script>`,
        )
        .join("\n    ");
      html = html.replace("</head>", `    ${ldScripts}\n  </head>`);
    }

    const pair = HREFLANG_PAIRS.find(
      ([esPath, enPath]) => esPath === route.path || enPath === route.path,
    );
    if (pair) {
      const [esPath, enPath] = pair;
      const esHref = absUrl(esPath);
      const enHref = absUrl(enPath);
      const altTags = [
        `<link rel="alternate" hreflang="es" href="${esHref}" />`,
        `<link rel="alternate" hreflang="en" href="${enHref}" />`,
        `<link rel="alternate" hreflang="x-default" href="${esHref}" />`,
      ].join("\n    ");
      html = html.replace("</head>", `    ${altTags}\n  </head>`);
    }

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>${noscriptBlock}`,
    );

    const outDir =
      route.path === "/" ? DIST : path.join(DIST, route.path.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), html, "utf-8");
    console.log(`Prerendered: ${route.path} -> ${path.relative(DIST, path.join(outDir, "index.html"))}`);
  }

  fs.rmSync(DIST_SSR, { recursive: true, force: true });
  console.log("SSG prerender complete.");
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
