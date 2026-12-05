declare global {
  interface Window {
    va?: (
      command: "event" | "beforeSend",
      payload: { name: string; data?: Record<string, string | number | boolean> },
    ) => void;
  }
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
