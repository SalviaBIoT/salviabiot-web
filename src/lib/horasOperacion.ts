// Utilidades de la tarjeta «Horas de operación»: formato de antigüedad y de cifras, separado del componente para poder probarlo.
export function formatearEdad(segundos: number | null | undefined): string {
  if (segundos === null || segundos === undefined || !Number.isFinite(segundos)) return "sin fecha";
  const s = Math.max(0, Math.round(segundos));
  if (s < 90) return "hace un momento";
  if (s < 3600) return `hace ${Math.round(s / 60)} min`;
  if (s < 48 * 3600) return `hace ${Math.round(s / 3600)} h`;
  return `hace ${Math.round(s / 86400)} días`;
}

export function formatearHoras(h: number): string {
  return `${h.toLocaleString("es-CO", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} h`;
}

export type EstadoInbeersa = "en_marcha" | "sin_confirmar" | "revisar";

// Rótulo honesto del estado de la estación académica: solo «en marcha» si un dato reciente lo confirma.
export function rotuloEstadoInbeersa(estado: EstadoInbeersa | string | undefined): string {
  if (estado === "en_marcha") return "en marcha";
  if (estado === "revisar") return "cifra en verificación";
  return "última confirmación";
}

// Nota visible cuando parte de las horas no tiene registro medido (continuidad declarada por el responsable).
export function notaHorasDeclaradas(horasDeclaradas: number | undefined | null): string | null {
  if (typeof horasDeclaradas !== "number" || !Number.isFinite(horasDeclaradas) || horasDeclaradas <= 0) return null;
  return `Incluye ${formatearHoras(horasDeclaradas)} declaradas por el responsable del proyecto, sin registro medido todavía.`;
}
