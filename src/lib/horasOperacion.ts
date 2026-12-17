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
