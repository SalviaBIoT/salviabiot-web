export type SiteLocale = "es" | "en";

export const ES_TO_EN_MAP: Record<string, string> = {
  "/": "/en",
  "/estaciones": "/en/stations",
  "/inteligencia": "/en/intelligence",
  "/evidencia": "/en/evidence",
  "/pilotos": "/en/pilots",
  "/docs": "/en/docs",
  "/equipo": "/en/team",
  "/casos-de-uso": "/en/use-cases",
  "/resumen": "/en/summary",
  "/privacidad": "/en/privacy",
  "/terminos": "/en/terms",
};

export const EN_TO_ES_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(ES_TO_EN_MAP).map(([es, en]) => [en, es]),
);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

export function isEnglishPath(pathname: string): boolean {
  const clean = normalizePath(pathname);
  return clean === "/en" || clean.startsWith("/en/");
}

export function getLocaleFromPath(pathname: string): SiteLocale {
  return isEnglishPath(pathname) ? "en" : "es";
}

export function localizePath(esPath: string, locale: SiteLocale): string {
  const clean = normalizePath(esPath);
  if (locale === "en") {
    return ES_TO_EN_MAP[clean] ?? clean;
  }
  return EN_TO_ES_MAP[clean] ?? clean;
}

export function getAlternateLangPath(pathname: string): string {
  const clean = normalizePath(pathname);
  if (isEnglishPath(clean)) {
    return EN_TO_ES_MAP[clean] ?? "/";
  }
  return ES_TO_EN_MAP[clean] ?? "/en";
}
