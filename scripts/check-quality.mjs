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
  // 3a. Verify every vercel.json rewrite destination exists in dist/
  const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf-8"));
  for (const rw of vercelConfig.rewrites ?? []) {
    const targetFile = path.join(DIST, rw.destination.replace(/^\//, ""));
    if (!fs.existsSync(targetFile)) {
      errors.push(`Missing prerendered file for vercel rewrite ${rw.source} -> ${rw.destination}`);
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
  const evidenceHeading = "Nodo TerraBit INTI v4.5 validado";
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
  ];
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

  // 3g. Verify security headers and CSV 301 redirects in vercel.json
  const globalHeaders = (vercelConfig.headers ?? []).find((h) => h.source === "/(.*)")?.headers ?? [];
  const headerKeys = new Set(globalHeaders.map((h) => h.key));
  for (const reqKey of [
    "Strict-Transport-Security",
    "Content-Security-Policy",
    "X-Content-Type-Options",
    "Permissions-Policy",
    "Cross-Origin-Opener-Policy",
  ]) {
    if (!headerKeys.has(reqKey)) errors.push(`vercel.json missing security header: ${reqKey}`);
  }
  const redirectSources = new Set((vercelConfig.redirects ?? []).map((r) => r.source));
  for (const legacyCsv of [
    "/data/CAMPO-001_TerraBit_INTI_Nov2026.csv",
    "/data/CAMPO-000C_TerraBit_Octubre_2026.csv",
    "/data/CAMPO-000B_TerraBit_Julio_2026.csv",
    "/data/CAMPO-000A_TerraBit_Mayo_2026.csv",
  ]) {
    if (!redirectSources.has(legacyCsv)) {
      errors.push(`vercel.json missing 301 redirect for legacy CSV: ${legacyCsv}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Quality check failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log("Quality check passed: 0 mojibake, 0 <=11px fonts, all SSG routes, hreflang, canonical, sitemap, CSP, CSVs, manifest & headers verified.");
