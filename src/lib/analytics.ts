declare global {
  interface Window {
    va?: (
      command: "event" | "beforeSend",
      payload: { name: string; data?: Record<string, string | number | boolean> },
    ) => void;
  }
}

let analyticsInitialized = false;

/**
 * Carga el script de Vercel Web Analytics únicamente cuando el host no es local
 * y el endpoint devuelve JavaScript válido (evita error MIME text/html en consola).
 */
export function initAnalytics(): void {
  if (analyticsInitialized || typeof window === "undefined") return;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
    return;
  }
  analyticsInitialized = true;

  void fetch("/_vercel/insights/script.js", { method: "HEAD" })
    .then((res) => {
      const contentType = res.headers.get("content-type") ?? "";
      if (!res.ok || !contentType.includes("javascript")) return;
      const script = document.createElement("script");
      script.defer = true;
      script.src = "/_vercel/insights/script.js";
      document.body.appendChild(script);
    })
    .catch(() => {
      // Silencioso si Vercel Analytics no está habilitado o es bloqueado
    });
}

/**
 * Emite eventos ligeros de embudo compatibles con Vercel Web Analytics
 * (cero cookies, sin rastreadores de terceros).
 */
export function trackEvent(
  name: string,
  data?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  try {
    if (typeof window.va === "function") {
      window.va("event", { name, data });
    }
  } catch {
    // Silencioso si el bloqueador impide analítica
  }
}
