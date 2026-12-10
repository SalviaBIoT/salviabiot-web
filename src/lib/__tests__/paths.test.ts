import { describe, expect, it } from "vitest";
import { stripTrailingSlash, withTrailingSlash } from "../paths";

describe("withTrailingSlash", () => {
  it("adds the slash Cloudflare Pages expects, keeping query and hash", () => {
    expect(withTrailingSlash("/pilotos")).toBe("/pilotos/");
    expect(withTrailingSlash("/pilotos?tipo=Alianza%20Institucional")).toBe(
      "/pilotos/?tipo=Alianza%20Institucional",
    );
    expect(withTrailingSlash("/estaciones/terrabit#ficha")).toBe("/estaciones/terrabit/#ficha");
    expect(withTrailingSlash("/en")).toBe("/en/");
  });

  it("leaves root, slashed paths, files, external and relative links alone", () => {
    for (const to of [
      "/",
      "/pilotos/",
      "/data/CAMPO-004_TerraBit_INTI_Nov2026.csv",
      "/brand/logo.svg",
      "https://github.com/SalviaBIoT",
      "//cdn.example.com/x",
      "mailto:contacto@salviabiot.com",
      "#contenido",
      "?tab=apu",
      "relativo",
    ]) {
      expect(withTrailingSlash(to)).toBe(to);
    }
  });
});

describe("stripTrailingSlash", () => {
  it("normalizes paths for comparison", () => {
    expect(stripTrailingSlash("/pilotos/")).toBe("/pilotos");
    expect(stripTrailingSlash("/pilotos")).toBe("/pilotos");
    expect(stripTrailingSlash("/")).toBe("/");
    expect(stripTrailingSlash("")).toBe("/");
  });
});
