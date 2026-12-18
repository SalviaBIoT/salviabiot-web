import { Mail, Send, Sparkles } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Link } from "../components/common/AppLink";
import { BriefBuilderSection } from "../components/sections/BriefBuilderSection";
import { CommercialOfferSection } from "../components/sections/CommercialOfferSection";
import { PlatformGateway } from "../components/sections/PlatformGateway";
import { SITE_CONFIG } from "../data/ecosystem";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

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
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.pilots);

  const [searchParams] = useSearchParams();
  const tipoParam = searchParams.get("tipo") ?? "";
  const estacionParam = (searchParams.get("estacion") ?? "").toLowerCase();
  const nodoParam = searchParams.get("nodo") ?? "";
  const mappedDomain = STATION_TO_DOMAIN[estacionParam];
  const initialDomains = mappedDomain ? [mappedDomain] : [];
  const initialNotes = nodoParam
    ? `Configuración modular sugerida desde /estaciones: ${nodoParam}.`
    : "";

  if (isEn) {
    const p = t.enViews.pilots;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-5xl space-y-8 px-4 py-10 outline-none sm:px-6"
      >
        <header className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/90 p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#34D399] uppercase">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{p.eyebrow}</span>
          </span>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
            {p.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{p.body}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE_CONFIG.emails.partnerships}?subject=${encodeURIComponent("[SalviaBIoT] Pilot / Partnership Inquiry")}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 font-mono text-xs font-bold text-[#04130D] hover:bg-[#34D399]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>
                {p.emailPrefix} {SITE_CONFIG.emails.partnerships}
              </span>
            </a>
            <Link
              to="/pilotos"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#0B1117] px-5 py-3 font-mono text-xs font-semibold text-[#F8FAFC]"
            >
              <Sparkles className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <span>{p.spanishCta}</span>
            </Link>
          </div>
        </header>

        <BriefBuilderSection
          key={`en-${tipoParam}-${estacionParam}-${nodoParam}`}
          initialProjectType={tipoParam}
          initialDomains={initialDomains}
          initialNotes={initialNotes}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        className="mb-4 rounded-3xl border border-[#10B981]/35 bg-[#111922]/85 p-6 sm:p-8"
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
          institución. Arma tu ficha de proyecto y envíala directo a nuestro
          equipo sin salir de la web.
        </p>

        {/* 3 respuestas rápidas visibles sin abrir FAQ + acceso directo al formulario */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/80 p-3.5 text-xs">
            <p className="font-mono font-bold text-[#34D399]">¿Cuánto cuesta?</p>
            <p className="mt-1 text-[#CBD5E1]">
              Finca Zero es sin costo (préstamo del equipo). Otros proyectos se
              cotizan tras un diagnóstico.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/80 p-3.5 text-xs">
            <p className="font-mono font-bold text-[#FACC15]">¿Qué necesito?</p>
            <p className="mt-1 text-[#CBD5E1]">
              Estar cerca de Pereira (para Finca Zero) y contar con punto de 5 V
              (Wi-Fi o tarjeta SD).
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/80 p-3.5 text-xs">
            <p className="font-mono font-bold text-[#38BDF8]">¿Qué pasa después?</p>
            <p className="mt-1 text-[#CBD5E1]">
              Recibes un radicado inmediato y nuestro equipo te contacta para
              agendar visita técnica.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <a
            href="#brief-builder"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#10B981] px-5 py-2.5 font-display text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
          >
            <span>Ir directo al formulario</span>
          </a>
        </div>
      </div>

      <CommercialOfferSection />

      <div id="brief-builder" className="scroll-mt-24">
        <BriefBuilderSection
          key={`${tipoParam}-${estacionParam}-${nodoParam}`}
          initialProjectType={tipoParam}
          initialDomains={initialDomains}
          initialNotes={initialNotes}
        />
      </div>

      <PlatformGateway onOpenPlatformGateway={onOpenPlatformGateway} />
    </div>
  );
}

export default PilotsPage;
