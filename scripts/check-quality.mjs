import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const PUBLIC = path.join(ROOT, "public");
const SCRIPTS = path.join(ROOT, "scripts");
const DIST = path.join(ROOT, "dist");

const errors = [];
const HORAS_HISTORICAS_JSON = JSON.parse(fs.readFileSync(path.join(PUBLIC, "data", "horas-historicas.json"), "utf-8"));

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Mojibake check across src, public, scripts, dist
const mojibakeRegex = /\u00C3|\u00E2\u20AC|\uFFFD/;
for (const dir of [SRC, PUBLIC, SCRIPTS, DIST]) {
  for (const file of walkFiles(dir, [".ts", ".tsx", ".css", ".html", ".mjs", ".xml"])) {
    const lines = fs.readFileSync(file, "utf-8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (mojibakeRegex.test(line)) {
        errors.push(`Mojibake in ${path.relative(ROOT, file)}:${idx + 1}: ${line.trim()}`);
      }
    });
  }
}

// 2. Small font size check (<=11px) in src
const smallFontRegex = /text-\[(?:8|9|10|11)px\]/;
for (const file of walkFiles(SRC, [".tsx", ".ts", ".css"])) {
  const lines = fs.readFileSync(file, "utf-8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (smallFontRegex.test(line)) {
      errors.push(`Font <=11px in ${path.relative(ROOT, file)}:${idx + 1}: ${line.trim()}`);
    }
  });
}

// 3. Verify dist exists before running SSG/SEO checks
if (!fs.existsSync(DIST)) {
  errors.push("dist/ folder not found. Run `npm run build` before `npm run check:quality`.");
} else {
  // 3a. Cloudflare Pages: parse public/_headers (global "/*" block) and public/_redirects
  const headersText = fs.readFileSync(path.join(PUBLIC, "_headers"), "utf-8");
  const globalHeaderKeys = new Set();
  let inGlobalBlock = false;
  for (const rawLine of headersText.split(/\r?\n/)) {
    if (/^\S/.test(rawLine)) {
      inGlobalBlock = rawLine.trim() === "/*";
      continue;
    }
    const m = rawLine.match(/^\s+([A-Za-z-]+):/);
    if (inGlobalBlock && m) globalHeaderKeys.add(m[1]);
  }
  const redirectRules = fs
    .readFileSync(path.join(PUBLIC, "_redirects"), "utf-8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => {
      const [source, destination, status] = l.split(/\s+/);
      return { source, destination, status };
    });
  // Every redirect must land on a file or prerendered route that exists in dist/
  for (const rule of redirectRules) {
    const dest = rule.destination.replace(/^\//, "");
    const asFile = path.join(DIST, dest);
    const asRoute = path.join(DIST, dest, "index.html");
    if (!fs.existsSync(asFile) && !fs.existsSync(asRoute)) {
      errors.push(`_redirects destination missing in dist/: ${rule.source} -> ${rule.destination}`);
    }
  }

  // 3b. Verify every sitemap.xml URL has a prerendered HTML file in dist/
  const sitemapXml = fs.readFileSync(path.join(PUBLIC, "sitemap.xml"), "utf-8");
  const locs = [...sitemapXml.matchAll(/<loc>https:\/\/salviabiot\.com([^<]*)<\/loc>/g)].map(
    (m) => m[1] || "/",
  );
  for (const routePath of locs) {
    const relHtml =
      routePath === "/"
        ? "index.html"
        : path.join(routePath.replace(/^\//, ""), "index.html");
    const fullHtml = path.join(DIST, relHtml);
    if (!fs.existsSync(fullHtml)) {
      errors.push(`Sitemap URL ${routePath} missing in dist/: ${relHtml}`);
      continue;
    }

    const html = fs.readFileSync(fullHtml, "utf-8");
    if (html.includes("Esta coordenada no existe en el ecosistema")) {
      errors.push(`Soft-404 detected in prerendered ${relHtml}`);
    }
    if (!/<h1\b[^>]*>[\s\S]*?<\/h1>/i.test(html)) {
      errors.push(`Missing <h1> in prerendered ${relHtml}`);
    }
    const expectedCanon = `https://salviabiot.com${routePath}`;
    if (!html.includes(`<link rel="canonical" href="${expectedCanon}"`)) {
      errors.push(`Canonical mismatch in ${relHtml} (expected ${expectedCanon})`);
    }
    if (routePath === "/en" || routePath.startsWith("/en/")) {
      if (!html.includes('<html lang="en">')) {
        errors.push(`Missing lang="en" in ${relHtml}`);
      }
      if (!html.includes('<meta property="og:locale" content="en_US" />')) {
        errors.push(`Missing og:locale en_US in ${relHtml}`);
      }
      if (!html.includes('hreflang="es"') || !html.includes('hreflang="x-default"')) {
        errors.push(`Missing hreflang alternate tags in ${relHtml}`);
      }
    }
  }

  // 3c. Verify no inline executable <script> tags in dist/index.html (CSP script-src 'self')
  const indexHtml = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");
  const scriptTags = [...indexHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [, attrs, body] of scriptTags) {
    const isJsonLd = /type=["']application\/ld\+json["']/i.test(attrs);
    const hasSrc = /\bsrc=/i.test(attrs);
    if (!isJsonLd && !hasSrc && body.trim().length > 0) {
      errors.push("Inline executable <script> found in dist/index.html (violates CSP script-src 'self').");
    }
  }

  // 3d. Verify evidence block deduplication across prerendered routes
  const evidenceHeading = "Estación TRB-MYU-KTR-001 v4.5 validado";
  const routesWithHeading = [];
  for (const routePath of locs) {
    const relHtml =
      routePath === "/" ? "index.html" : path.join(routePath.replace(/^\//, ""), "index.html");
    const fullHtml = path.join(DIST, relHtml);
    if (fs.existsSync(fullHtml) && fs.readFileSync(fullHtml, "utf-8").includes(evidenceHeading)) {
      routesWithHeading.push(routePath);
    }
  }
  if (routesWithHeading.length > 1) {
    errors.push(`Evidence block duplicated across routes: ${routesWithHeading.join(", ")}`);
  }

  // 3e. Verify CSV datasets exist in public/data and dist/data and match expected raw row counts
  const expectedCsvs = [
    ["CAMPO-001_TerraBit_Mayo_2026.csv", 608],
    ["CAMPO-002_TerraBit_Julio_2026.csv", 834],
    ["CAMPO-003_TerraBit_Octubre_2026.csv", 687],
    ["CAMPO-004_TerraBit_INTI_Nov2026.csv", 1146],
    // La corrida en curso crece con cada CSV nuevo: su cuenta sale del módulo generado (scripts/horas_historicas.py).
    ["CAMPO-005_TerraBit_INTI_Patio_Dic2026.csv", HORAS_HISTORICAS_JSON.campanas.find((c) => c.codigo === "CAMPO-005").filas],
  ];
  // El JSON de horas históricas debe corresponder a los CSV publicados (misma huella SHA-256): evita cifras desfasadas.
  for (const c of HORAS_HISTORICAS_JSON.campanas) {
    const f = path.join(PUBLIC, "data", c.csv);
    if (!fs.existsSync(f)) continue;
    const hash = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
    if (hash !== c.sha256) errors.push(`horas-historicas.json desfasado: ${c.csv} cambió; regenerar con horas_historicas.py`);
  }
  // Cada CSV publicado debe coincidir byte a byte con SHA256SUMS.txt (si Git convierte los saltos de línea, el hash falla).
  const sums = fs.readFileSync(path.join(PUBLIC, "data", "SHA256SUMS.txt"), "utf-8");
  for (const [csvName] of expectedCsvs) {
    const f = path.join(DIST, "data", csvName);
    if (!fs.existsSync(f)) continue;
    const hash = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
    if (!sums.includes(`${hash}  ${csvName}`)) errors.push(`SHA256SUMS.txt no coincide con ${csvName}`);
  }
  for (const [csvName, expectedRows] of expectedCsvs) {
    const pubCsv = path.join(PUBLIC, "data", csvName);
    const distCsv = path.join(DIST, "data", csvName);
    if (!fs.existsSync(pubCsv) || !fs.existsSync(distCsv)) {
      errors.push(`Missing CSV dataset ${csvName} in public/data or dist/data`);
      continue;
    }
    const dataRows = fs.readFileSync(pubCsv, "utf-8").trim().split(/\r?\n/).length - 1;
    if (dataRows !== expectedRows) {
      errors.push(`CSV row count mismatch in ${csvName}: expected ${expectedRows}, got ${dataRows}`);
    }
  }

  // 3f. Verify site.webmanifest completeness and icon files
  const manifestPath = path.join(PUBLIC, "site.webmanifest");
  if (!fs.existsSync(manifestPath)) {
    errors.push("Missing public/site.webmanifest");
  } else {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    for (const field of ["id", "name", "short_name", "start_url", "scope", "description", "lang"]) {
      if (!manifest[field]) errors.push(`site.webmanifest missing required field: ${field}`);
    }
    for (const icon of manifest.icons ?? []) {
      const iconFile = path.join(PUBLIC, icon.src.replace(/^\//, ""));
      if (!fs.existsSync(iconFile)) {
        errors.push(`site.webmanifest icon missing on disk: ${icon.src}`);
      }
    }
  }

  // 3g. Verify security headers and CSV 301 redirects (Cloudflare Pages)
  for (const reqKey of [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "Permissions-Policy",
    "Cross-Origin-Opener-Policy",
  ]) {
    if (!globalHeaderKeys.has(reqKey)) errors.push(`public/_headers missing security header: ${reqKey}`);
  }
  const redirectSources = new Map(redirectRules.map((r) => [r.source, r.status]));
  for (const legacyCsv of [
    "/data/CAMPO-001_TerraBit_INTI_Nov2026.csv",
    "/data/CAMPO-000C_TerraBit_Octubre_2026.csv",
    "/data/CAMPO-000B_TerraBit_Julio_2026.csv",
    "/data/CAMPO-000A_TerraBit_Mayo_2026.csv",
  ]) {
    if (redirectSources.get(legacyCsv) !== "301") {
      errors.push(`public/_redirects missing 301 redirect for legacy CSV: ${legacyCsv}`);
    }
  }
}

// 3h. Enlaces internos con la URL final de Cloudflare Pages (barra al final):
//     /ruta -> /ruta/ cuesta un 308 por clic. Se exceptúan archivos (con
//     extensión), /cdn-cgi/ y la raíz.
{
  const htmlFiles = walkFiles(DIST, [".html"]);
  const offenders = new Set();
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf-8");
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      if (href === "/" || href.endsWith("/") || href.startsWith("/cdn-cgi/")) continue;
      if (href.slice(href.lastIndexOf("/") + 1).includes(".")) continue;
      offenders.add(`${path.relative(DIST, file)} -> ${href}`);
    }
  }
  for (const o of [...offenders].slice(0, 20)) {
    errors.push(`Internal link without trailing slash (308 hop): ${o}`);
  }
}

if (errors.length > 0) {
  console.error("Quality check failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log("Quality check passed: 0 mojibake, 0 <=11px fonts, all SSG routes, hreflang, canonical, sitemap, CSP, CSVs, manifest & headers verified.");
