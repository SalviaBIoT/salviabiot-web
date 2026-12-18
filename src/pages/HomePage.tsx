import { ArrowRight, Database, Send } from "lucide-react";
import { Link } from "../components/common/AppLink";
import { EcosystemOverview } from "../components/sections/EcosystemOverview";
import { FieldEvidenceSection } from "../components/sections/FieldEvidenceSection";
import { HeroSection } from "../components/sections/HeroSection";
import { StationsCompactStrip } from "../components/sections/StationsCompactStrip";
import { usePageMeta } from "../hooks/usePageMeta";
import { useI18n } from "../i18n/useI18n";

interface HomePageProps {
  onOpenPlatformGateway: () => void;
}

export function HomePage({ onOpenPlatformGateway }: HomePageProps) {
  const { isEn, t } = useI18n();
  usePageMeta(t.meta.home);

  if (isEn) {
    const h = t.enViews.home;
    return (
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mx-auto max-w-6xl space-y-10 px-4 py-10 outline-none sm:px-6"
      >
        <section className="rounded-3xl border border-[#10B981]/35 bg-[#111922]/95 p-8 sm:p-12">
          <p className="font-mono text-sm font-bold tracking-[0.16em] uppercase sm:text-base">
            <span className="text-[#FACC15]">Environmental Intelligence</span>{" "}
            <span className="text-[#64748B]" aria-hidden="true">
              &middot;
            </span>{" "}
            <span className="text-[#F8FAFC]">
              Made in{" "}
              <span style={{ color: "#FACC15" }}>Col</span>
              <span style={{ color: "#38BDF8" }}>omb</span>
              <span style={{ color: "#F87171" }}>ia</span>
            </span>
          </p>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {h.titleLead}{" "}
            <span className="brand-title-accent">{h.titleAccent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {h.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/en/pilots"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 font-display text-sm font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
            >
              <span>{h.ctaPilot}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/en/evidence"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#111922] px-6 py-3 font-display text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#34D399]"
            >
              <Database className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <span>{h.ctaEvidence}</span>
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {h.cards.map((card) => (
            <article
              key={card.code}
              className="rounded-2xl border border-white/[0.08] bg-[#111922]/90 p-6"
            >
              <span className={`font-mono text-xs font-bold ${card.accentClass}`}>
                {card.code}
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                {card.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                {card.body}
              </p>
              <Link
                to={card.to}
                className={`mt-4 inline-flex min-h-[44px] items-center font-mono text-xs font-bold underline ${card.accentClass}`}
              >
                {card.linkLabel}
              </Link>
            </article>
          ))}
        </section>
      </div>
    );
  }

  return (
    <>
      <HeroSection onOpenPlatformGateway={onOpenPlatformGateway} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* El problema (1 párrafo claro antes de la solución) */}
        <section className="scroll-reveal pt-6 pb-4">
          <div className="rounded-2xl border border-white/[0.08] bg-[#111922]/75 px-6 py-5 sm:px-8">
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
              El problema
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Hoy muchas decisiones en finca o reserva —cuándo regar, si hubo estrés
              hídrico o cómo cambió el microclima— se toman a ojo o cuando el daño ya
              se ve en la planta. SalviaBIoT convierte lecturas reales del suelo y el
              aire en avisos simples antes de que sea tarde.
            </p>
          </div>
        </section>

        <EcosystemOverview />
        <StationsCompactStrip />
        <FieldEvidenceSection compact />

        {/* Banda CTA Dual Final del Hub */}
        <section className="scroll-reveal pt-10 pb-16 sm:pb-20">
          <div className="surface-gradient-card rounded-3xl border border-white/[0.1] bg-[linear-gradient(125deg,rgba(16,185,129,0.14)_0%,rgba(17,25,34,0.94)_52%,rgba(249,115,22,0.14)_100%)] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-bold tracking-[0.16em] text-[#34D399] uppercase">
                  // SIGUIENTE PASO
                </p>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                  Explora el simulador interactivo o diseña tu piloto territorial
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  Prueba cómo Mandarín traduce lecturas de sensores sin registro,
                  o arma tu ficha de proyecto en 60 segundos para tu finca,
                  reserva o investigación.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/simulador"
                  className="group relative inline-flex min-h-[48px] items-center rounded-xl border border-[#F97316]/65 bg-[#F97316]/15 py-3 pr-14 pl-5 font-mono text-xs font-bold tracking-wider text-[#FB923C] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#F97316]/25"
                >
                  <span>Abrir Simulador</span>
                  <span
                    aria-hidden="true"
                    className="absolute -right-2.5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F97316]/80 bg-[#0B1117] shadow-[0_6px_22px_rgba(249,115,22,0.28)] transition-transform duration-200 group-hover:scale-105"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.36) 0%, rgba(249, 115, 22, 0.14) 55%, rgba(11, 17, 23, 0.96) 100%)",
                    }}
                  >
                    <span className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-[#FACC15]/55" />
                    <img
                      src="/media/salviabiot/Mandarin_Personaje_Base_Alfa.png"
                      alt=""
                      width={40}
                      height={40}
                      className="relative z-10 h-10 w-10 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                    />
                  </span>
                </Link>

                <Link
                  to="/pilotos"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-6 py-3 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitar Piloto</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;
