import { useEffect } from "react";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

const BASE_URL = "https://salviabiot.com";

export function usePageMeta({ title, description, path }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang =
      path === "/en" || path.startsWith("/en/") ? "en" : "es";

    const descMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (descMeta) {
      descMeta.content = description;
    }

    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    if (ogTitle) {
      ogTitle.content = title;
    }

    const ogDesc = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (ogDesc) {
      ogDesc.content = description;
    }

    // Forma final servida por Cloudflare Pages (con barra), igual que el prerender.
    const normalizedPath = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;

    const ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    if (ogUrl) {
      ogUrl.content = canonicalUrl;
    }

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [title, description, path]);
}
