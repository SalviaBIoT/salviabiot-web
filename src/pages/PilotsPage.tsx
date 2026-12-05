import { Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { BriefBuilderSection } from "../components/sections/BriefBuilderSection";
import { CommercialOfferSection } from "../components/sections/CommercialOfferSection";
import { PlatformGateway } from "../components/sections/PlatformGateway";
import { usePageMeta } from "../hooks/usePageMeta";

interface PilotsPageProps {
  onOpenPlatformGateway: () => void;
}

const STATION_TO_DOMAIN: Record<string, string> = {
  trb: "TRB · TerraBit (Suelo)",
  yku: "YKU · Yaku (Agua)",
  wyr: "WYR · Wayra (Aire)",
  apu: "APU · Apu (Alta Montaña)",
  ia: "Savia & Mandarín (IA)",
};

export function PilotsPage({ onOpenPlatformGateway }: PilotsPageProps) {
  usePageMeta({
    title: "Pilotos, Alianzas & Ficha de Proyecto | SalviaBIoT",
    description:
      "Completa la ficha de tu finca, reserva o proyecto y envíala directo a SalviaBIoT para pilotos en campo, convocatoria Finca Zero o alianzas.",
    path: "/pilotos",
  });

  const [searchParams] = useSearchParams();
  const tipoParam = searchParams.get("tipo") ?? "";
  const estacionParam = (searchParams.get("estacion") ?? "").toLowerCase();
  const nodoParam = searchParams.get("nodo") ?? "";
  const mappedDomain = STATION_TO_DOMAIN[estacionParam];
  const initialDomains = mappedDomain ? [mappedDomain] : [];
  const initialNotes = nodoParam
    ? `Configuración modular sugerida desde /estaciones: ${nodoParam}.`
    : "";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mb-4 rounded-3xl border border-[#10B981]/35 bg-[#111922]/85 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Módulo 05 · Pilotos, Alianzas &amp; Plataforma</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Diseña tu Piloto Territorial o Alianza
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          Completa solo los datos que apliquen a tu predio, reserva o
          institución. Savia arma tu ficha de proyecto y la envía directo a
          nuestro equipo sin salir de la web.
        </p>
      </div>

      <CommercialOfferSection />

      <BriefBuilderSection
        key={`${tipoParam}-${estacionParam}-${nodoParam}`}
        initialProjectType={tipoParam}
        initialDomains={initialDomains}
        initialNotes={initialNotes}
      />

      <PlatformGateway onOpenPlatformGateway={onOpenPlatformGateway} />
    </div>
  );
}

export default PilotsPage;
