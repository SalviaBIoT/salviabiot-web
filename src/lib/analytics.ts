import { track } from "@vercel/analytics";

/**
 * Emite eventos personalizados compatibles con Vercel Web Analytics.
 * Utiliza la función track() del paquete oficial @vercel/analytics.
 * 
 * @param name - Nombre del evento a rastrear
 * @param data - Datos opcionales del evento
 */
export function trackEvent(
  name: string,
  data?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  
  try {
    // Utiliza la función track del paquete oficial de Vercel Analytics
    track(name, data);
  } catch {
    // Silencioso si el bloqueador impide analítica
  }
}
