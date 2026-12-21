// Cifras de funcionamiento de TerraBit derivadas del módulo GENERADO (fuente única: CSV con hash, regla «hueco <= 2 h cuenta»).
// Cualquier texto de la web que cite horas, campañas o la corrida más larga debe salir de aquí, no de números sueltos.
import { HORAS_HISTORICAS as H } from "./horasHistoricas.generated";

const fmt = (n: number, locale: string, d = 2) =>
  n.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d });

export const N_CAMPANAS = H.historico_total_campanas;
export const HISTORICO_TOTAL_H = H.historico_total_h;
export const HISTORICO_TOTAL_ES = fmt(H.historico_total_h, "es-CO");
export const HISTORICO_TOTAL_EN = fmt(H.historico_total_h, "en-US");
export const HISTORICO_DIAS_ES = fmt(H.historico_total_h / 24, "es-CO", 1);
export const MUESTRAS_VALIDAS_TOTAL = H.campanas.reduce((a, c) => a + c.muestras_validas, 0);
export const FILAS_CRUDAS_TOTAL = H.campanas.reduce((a, c) => a + c.filas, 0);
export const RECORD_AUDITADO = H.despliegue_mas_largo_auditado;
export const RECORD_ES = fmt(H.despliegue_mas_largo_auditado.horas, "es-CO");
export const EN_CURSO = H.despliegue_en_curso;
export const EN_CURSO_ES = fmt(H.corrida_en_curso.horas_al_ultimo_csv, "es-CO", 1);
export const SIGUIENTE_CAMPANA = H.siguiente_campana;
export const CAMPANAS_GENERADAS = H.campanas;
export const NETAS_DE = (codigo: string) => H.campanas.find((c) => c.codigo === codigo)?.horas ?? 0;
export const EN_CURSO_DESDE_ES = new Date(H.despliegue_en_curso.desde).toLocaleDateString("es-CO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Bogota",
});
