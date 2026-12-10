declare global {
  interface Window {
    va?: (
      command: "event" | "beforeSend",
      payload: { name: string; data?: Record<string, string | number | boolean> },
    ) => void;
  }
}

/**
 * Analítica de página: Cloudflare Web Analytics se inyecta desde el panel de
 * Cloudflare Pages (Metrics), sin cookies ni script propio en el código.
 * Se conserva la función como no-op para no romper los puntos de llamada.
 */
export function initAnalytics(): void {
  // Intencionalmente vacío (migración Vercel → Cloudflare, 2026-12-10).
}

/**
 * Emite eventos de embudo solo si existe un colector compatible (`window.va`).
 * Sin colector es un no-op (cero cookies, sin rastreadores de terceros).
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
