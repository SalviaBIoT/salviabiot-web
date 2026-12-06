import { useLocation } from "react-router-dom";
import {
  getLocaleFromPath,
  localizePath,
  type SiteLocale,
} from "../lib/i18nRoutes";
import { en } from "./en";
import { es } from "./es";
import type { SiteDictionary } from "./types";

const DICTIONARIES: Record<SiteLocale, SiteDictionary> = { es, en };

/**
 * Hook síncrono de internacionalización compatible con SSG (`renderToString`) y SPA.
 */
export function useI18n(): {
  locale: SiteLocale;
  isEn: boolean;
  t: SiteDictionary;
  routeTo: (esPath: string) => string;
} {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  return {
    locale,
    isEn: locale === "en",
    t: DICTIONARIES[locale],
    routeTo: (esPath: string) => localizePath(esPath, locale),
  };
}
