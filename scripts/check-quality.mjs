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
}

if (errors.length > 0) {
  console.error("Quality check failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log("Quality check passed: 0 mojibake, 0 <=11px fonts, all SSG routes, hreflang, canonical, sitemap & CSP verified.");
