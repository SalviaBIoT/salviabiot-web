import type { ImgHTMLAttributes } from "react";
import { useSiteTheme } from "../../hooks/useSiteTheme";

export type BrandMarkName =
  | "trb"
  | "yku"
  | "wyr"
  | "apu"
  | "inti"
  | "mayu"
  | "kuntur"
  | "chaski"
  | "wordmark"
  | "wordmark-compact"
  | "isotipo"
  | "savia-mono"
  | "mandarin-mono";

const BRAND_MARK_DARK: Record<BrandMarkName, string> = {
  trb: "/brand/stations/TRB_TerraBit_Oscuro.svg",
  yku: "/brand/stations/YKU_Yaku_Oscuro.svg",
  wyr: "/brand/stations/WYR_Wayra_Oscuro.svg",
  apu: "/brand/stations/APU_Apu_Oscuro.svg",
  inti: "/brand/layers/INTI_Inti_Oscuro.svg",
  mayu: "/brand/layers/MAYU_Mayu_Oscuro.svg",
  kuntur: "/brand/layers/KUNTUR_Kuntur_Oscuro.svg",
  chaski: "/brand/layers/CHASKI_Chaski_Oscuro.svg",
  wordmark: "/brand/SalviaBIoT_Wordmark_Principal_Tight.png",
  "wordmark-compact": "/brand/SalviaBIoT_Wordmark_Compacto_Tight.png",
  isotipo: "/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg",
  "savia-mono": "/brand/agents/Savia_Monocromo_Verde.png",
  "mandarin-mono": "/brand/agents/Mandarin_Monocromo_Naranja.png",
};

const BRAND_MARK_LIGHT: Partial<Record<BrandMarkName, string>> = {
  trb: "/brand/stations/TRB_TerraBit_Claro_512.png",
  yku: "/brand/stations/YKU_Yaku_Claro_512.png",
  wyr: "/brand/stations/WYR_Wayra_Claro_512.png",
  apu: "/brand/stations/APU_Apu_Claro_512.png",
  inti: "/brand/layers/INTI_Inti_Claro.svg",
  mayu: "/brand/layers/MAYU_Mayu_Claro.svg",
  kuntur: "/brand/layers/KUNTUR_Kuntur_Claro.svg",
  chaski: "/brand/layers/CHASKI_Chaski_Claro.svg",
  wordmark: "/brand/SalviaBIoT_Wordmark_Editorial_Claro_Transparente.png",
  "wordmark-compact": "/brand/SalviaBIoT_Wordmark_Compacto_Claro_Transparente.png",
};

type BaseProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  name: BrandMarkName;
};

type BrandMarkProps =
  | (BaseProps & { mode: "informative"; alt: string })
  | (BaseProps & { mode: "labelled"; alt?: never });

export function BrandMark({ name, mode, className = "", ...rest }: BrandMarkProps) {
  const theme = useSiteTheme();
  const darkSrc = BRAND_MARK_DARK[name];
  const lightSrc = BRAND_MARK_LIGHT[name];
  const alt = mode === "labelled" ? "" : rest.alt;
  const hiddenProps = mode === "labelled" ? { "aria-hidden": true as const } : {};
  const activeSrc = theme === "light" && lightSrc ? lightSrc : darkSrc;

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      {...hiddenProps}
      {...rest}
    />
  );
}
