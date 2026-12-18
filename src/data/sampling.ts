/**
 * Cadencia de muestreo de la estación TerraBit.
 *
 * `currentMinutes` es la configuración vigente (una lectura cada 5 minutos) y la
 * única cifra que el sitio debe citar como «hoy». Las campañas CAMPO-002 y
 * CAMPO-003 se corrieron con ~15 min; esa cadencia real se conserva en
 * `campaignSeries.ts` y no se reescribe. Motivo (Daniel, 2026-12-18): los
 * 15 min eran un intervalo estándar; 5 min audita mejor el comportamiento
 * climático, por eso es la cadencia vigente.
 */
export const SAMPLING = {
  currentMinutes: 5,
  /** Cadencia medida por campaña (minutos), según los CSV publicados. */
  byCampaign: {
    "CAMPO-001": 5.0,
    "CAMPO-002": 15.1,
    "CAMPO-003": 15.2,
    "CAMPO-004": 5.1,
  },
} as const;

export const SAMPLING_LABEL_ES = `una lectura cada ${SAMPLING.currentMinutes} minutos`;
