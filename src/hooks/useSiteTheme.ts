import { useEffect, useState } from "react";

export type SiteTheme = "dark" | "light";

function readDomTheme(): SiteTheme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

export function useSiteTheme(): SiteTheme {
  const [theme, setTheme] = useState<SiteTheme>(readDomTheme);

  useEffect(() => {
    setTheme(readDomTheme());

    const observer = new MutationObserver(() => {
      setTheme(readDomTheme());
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return theme;
}
