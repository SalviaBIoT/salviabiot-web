/**
 * Genera los PDF de una página (ES y EN) a partir de las rutas imprimibles
 * /resumen y /en/summary del build en `dist/`.
 *
 * Uso: npm run build && npm run export:pdf
 * Salida: public/descargas/SalviaBIoT_Resumen_ES.pdf y _EN.pdf
 * (se versionan para que Cloudflare Pages los sirva tal cual).
 *
 * Usa playwright-core con el Chrome/Edge instalado (no descarga navegadores).
 * Variable opcional: CHROME_PATH para indicar otro ejecutable.
 */
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { chromium } from "playwright-core";

const DIST = resolve("dist");
const OUT = resolve("public", "descargas");
const TARGETS = [
  { route: "/resumen/", file: "SalviaBIoT_Resumen_ES.pdf" },
  { route: "/en/summary/", file: "SalviaBIoT_Resumen_EN.pdf" },
];
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No se encontró Chrome/Edge. Define CHROME_PATH.");
  return found;
}

if (!existsSync(join(DIST, "index.html"))) {
  console.error("Falta dist/. Ejecuta `npm run build` primero.");
  process.exit(1);
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let rel = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, "");
  let file = join(DIST, rel);
  if (!file.startsWith(DIST)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "Content-Type": MIME[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: findBrowser() });
try {
  for (const { route, file } of TARGETS) {
    const page = await browser.newPage();
    await page.addInitScript(() => sessionStorage.setItem("salviabiot_intro_seen", "1"));
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForSelector(".summary-sheet");
    await page.emulateMedia({ media: "print" });
    const buf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    const pages = (buf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    if (pages !== 1) throw new Error(`${file}: ${pages} páginas (debe ser 1).`);
    writeFileSync(join(OUT, file), buf);
    console.log(`OK ${file} · ${pages} página · ${(buf.length / 1024).toFixed(0)} KB`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
