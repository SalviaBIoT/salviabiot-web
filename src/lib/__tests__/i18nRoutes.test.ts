import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  EN_TO_ES_MAP,
  ES_TO_EN_MAP,
  getAlternateLangPath,
  getLocaleFromPath,
  isEnglishPath,
  localizePath,
} from "../i18nRoutes";

describe("i18nRoutes", () => {
  it("maintains strict 1:1 symmetry between ES and EN route maps", () => {
    const esRoutes = Object.keys(ES_TO_EN_MAP);
    const enRoutes = Object.keys(EN_TO_ES_MAP);

    expect(esRoutes.length).toBe(11);
    expect(enRoutes.length).toBe(11);

    for (const esPath of esRoutes) {
      const enPath = ES_TO_EN_MAP[esPath];
      expect(EN_TO_ES_MAP[enPath]).toBe(esPath);
      expect(getAlternateLangPath(esPath)).toBe(enPath);
      expect(getAlternateLangPath(enPath)).toBe(esPath);
    }
  });

  it("detects locale and localizes paths correctly (including trailing slashes)", () => {
    expect(isEnglishPath("/en")).toBe(true);
    expect(isEnglishPath("/en/pilots/")).toBe(true);
    expect(isEnglishPath("/pilotos")).toBe(false);
    expect(getLocaleFromPath("/en/evidence")).toBe("en");
    expect(getLocaleFromPath("/evidencia")).toBe("es");
    expect(localizePath("/pilotos", "en")).toBe("/en/pilots");
    expect(localizePath("/en/pilots", "es")).toBe("/pilotos");
  });

  it("includes every mapped ES and EN route in public/sitemap.xml", () => {
    const sitemapPath = path.resolve(process.cwd(), "public/sitemap.xml");
    const sitemap = fs.readFileSync(sitemapPath, "utf8");

    for (const [esPath, enPath] of Object.entries(ES_TO_EN_MAP)) {
      // Forma final servida por Cloudflare Pages: con barra al final.
      const esUrl = esPath === "/" ? "https://salviabiot.com/" : `https://salviabiot.com${esPath}/`;
      const enUrl = `https://salviabiot.com${enPath}/`;
      expect(sitemap).toContain(`<loc>${esUrl}</loc>`);
      expect(sitemap).toContain(`<loc>${enUrl}</loc>`);
    }
  });
});
