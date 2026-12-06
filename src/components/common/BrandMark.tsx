import type { ImgHTMLAttributes } from "react";

export type BrandMarkName =
  | "trb"
  | "yku"
  | "wyr"
  | "apu"
  | "wordmark"
  | "wordmark-compact"
  | "isotipo"
  | "savia-mono"
  | "mandarin-mono";

const BRAND_MARK_ASSETS: Record<BrandMarkName, string> = {
  trb: "/brand/stations/TRB_TerraBit_Oscuro.svg",
  yku: "/brand/stations/YKU_Yaku_Oscuro.svg",
  wyr: "/brand/stations/WYR_Wayra_Oscuro.svg",
  apu: "/brand/stations/APU_Apu_Oscuro.svg",
  wordmark: "/brand/SalviaBIoT_Wordmark_Principal_Tight.png",
  "wordmark-compact": "/brand/SalviaBIoT_Wordmark_Compacto_Oscuro_Transparente.png",
  isotipo: "/brand/SalviaBIoT_Isotipo_Principal_Oscuro.svg",
  "savia-mono": "/brand/agents/Savia_Monocromo_Verde.png",
  "mandarin-mono": "/brand/agents/Mandarin_Monocromo_Naranja.png",
};

type BaseProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  name: BrandMarkName;
};

type BrandMarkProps =
  | (BaseProps & { mode: "informative"; alt: string })
  | (BaseProps & { mode: "labelled"; alt?: never });

export function BrandMark({ name, mode, className, ...rest }: BrandMarkProps) {
  const src = BRAND_MARK_ASSETS[name];

  if (mode === "labelled") {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={className}
        {...rest}
      />
    );
  }

  return <img src={src} alt={rest.alt} className={className} {...rest} />;
}
