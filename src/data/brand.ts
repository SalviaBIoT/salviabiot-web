/**
 * Geometría de la marca usada por la intro animada para que el isotipo
 * aterrice sobre la «o» del logo de la portada.
 *
 * Medidas por análisis de píxeles (anillo verde #10B981) de los PNG
 * `SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png` y
 * `..._Editorial_Claro_Transparente.png` (ambos 2400 × 1040 px, misma
 * geometría). Son fracciones del ancho/alto de la imagen renderizada.
 * Si se reemplaza el archivo del logo, volver a medir y ajustar aquí.
 */
export const HERO_WORDMARK = {
  width: 2400,
  height: 1040,
  /** Centro de la «o» de BIoT dentro del PNG (fracción de ancho y alto). */
  oCenter: { x: 0.694, y: 0.4885 },
  /** Diámetro exterior de la «o» como fracción del ancho del PNG. */
  oDiameter: 0.068,
} as const;

/**
 * Isotipo (viewBox 240 × 240): la «o» está centrada en (120, 128) y su
 * diámetro exterior es ≈ 64,6 unidades (radio 27,4 + mitad del trazo 4,9).
 */
export const ISOTIPO = {
  viewBox: 240,
  oCenter: { x: 120, y: 128 },
  oDiameter: 64.6,
} as const;

/** Línea de tiempo de la intro (milisegundos). */
export const INTRO_TIMELINE = {
  /** Fin del dibujo del isotipo y comienzo del viaje hacia el logo. */
  travelStart: 1700,
  /** Momento en que el logo de la portada empieza a aparecer. */
  logoReveal: 2050,
  /** El isotipo se funde con la «o» del logo. */
  isotipoFade: 2750,
  /** Fin de la intro y retirada del overlay. */
  end: 3200,
} as const;

/**
 * Calcula la transformación (traslación + escala) que lleva la «o» del
 * isotipo, ya dibujado en `iso`, hasta la «o» del logo en `logo`.
 * Devuelve `null` si alguno de los rectángulos no tiene tamaño.
 */
export function computeTravelTransform(
  iso: { left: number; top: number; width: number; height: number },
  logo: { left: number; top: number; width: number; height: number },
): { dx: number; dy: number; scale: number; originX: number; originY: number } | null {
  if (iso.width <= 0 || logo.width <= 0) return null;

  const unit = iso.width / ISOTIPO.viewBox;
  const startX = iso.left + ISOTIPO.oCenter.x * unit;
  const startY = iso.top + ISOTIPO.oCenter.y * unit;

  const logoH = logo.width * (HERO_WORDMARK.height / HERO_WORDMARK.width);
  // object-contain con altura auto: la imagen ocupa todo el ancho del <img>.
  const targetX = logo.left + HERO_WORDMARK.oCenter.x * logo.width;
  const targetY = logo.top + (logo.height - logoH) / 2 + HERO_WORDMARK.oCenter.y * logoH;

  const targetDiameter = HERO_WORDMARK.oDiameter * logo.width;
  const isoDiameter = ISOTIPO.oDiameter * unit;

  return {
    dx: targetX - startX,
    dy: targetY - startY,
    scale: targetDiameter / isoDiameter,
    originX: ISOTIPO.oCenter.x * unit,
    originY: ISOTIPO.oCenter.y * unit,
  };
}
