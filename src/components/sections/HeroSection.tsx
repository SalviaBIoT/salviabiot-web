import { ArrowRight, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { HUD_METRICS } from "../../data/ecosystem";

interface HeroSectionProps {
  onOpenPlatformGateway: () => void;
}

export function HeroSection({ onOpenPlatformGateway }: HeroSectionProps) {
  return (
    <section id="top" className="relative w-full overflow-hidden pb-10">
      {/* Portada Atmosférica Full-Bleed compactada para que el HUD respire cerca del pliegue */}
      <div className="relative flex min-h-[460px] flex-col justify-center overflow-hidden px-4 pt-5 pb-10 sm:min-h-[500px] sm:px-6 sm:pt-6 sm:pb-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 72% at 50% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.12) 72%, transparent 94%)",
            maskImage:
              "radial-gradient(ellipse 78% 72% at 50% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.12) 72%, transparent 94%)",
          }}
        >
          <picture>
            <source
              type="image/webp"
              srcSet="/brand/SalviaBIoT_Login_Hero_800.webp 800w, /brand/SalviaBIoT_Login_Hero_1024.webp 1024w"
              sizes="100vw"
            />
            <img
              src="/brand/SalviaBIoT_Login_Hero_1024x1024.jpg"
              alt="Representación visual de estación ambiental SalviaBIoT en ecosistema andino"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="hero-ambient-photo h-full w-full scale-105 object-cover object-center opacity-48 blur-[3px]"
            />
          </picture>
        </div>

        {/* Transición suave lateral y central hacia el lienzo activo */}
        <div
          aria-hidden="true"
          className="hero-ambient-veil pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Píldora superior de estado real (elevada y con jerarquía cromática clara) */}
          <div className="hero-status-pill mb-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B1117]/80 px-4 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-[#F8FAFC] backdrop-blur-md sm:mb-4 sm:gap-2.5 sm:px-5">
            <span
              className="pulse-dot-live inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span className="hero-status-label whitespace-nowrap font-bold tracking-[0.12em] text-[#34D399] uppercase">
              Piloto en preparación
            </span>
            <span className="whitespace-nowrap text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="whitespace-nowrap text-[#CBD5E1]">
              Último dataset:{" "}
              <strong className="hero-status-date font-bold text-[#FACC15]">
                15 Nov 2026
              </strong>
            </span>
          </div>

          {/* Wordmark Principal (protagonista, cercano a la píldora superior) */}
          <div data-hero-logo className="hero-logo-anchor mx-auto my-1 flex justify-center sm:my-2">
            <img
              src="/brand/SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png"
              alt="SalviaBIoT"
              width={720}
              height={270}
              fetchPriority="high"
              className="dark-only-logo -my-7 h-auto w-[min(600px,94vw)] object-contain drop-shadow-[0_8px_28px_rgba(11,17,23,0.8)] sm:-my-9 sm:w-[680px] lg:w-[740px]"
            />
            <img
              src="/brand/SalviaBIoT_Wordmark_Editorial_Claro_Transparente.png"
              alt="SalviaBIoT"
              width={720}
              height={270}
              fetchPriority="high"
              className="light-only-logo -my-7 h-auto w-[min(600px,94vw)] object-contain sm:-my-9 sm:w-[680px] lg:w-[740px]"
            />
          </div>

          {/* Insignia de Identidad: Inteligencia Ambiental */}
          <p className="mt-2 font-mono text-xs font-bold tracking-[0.16em] uppercase sm:mt-3">
            <span className="text-[#FACC15]">Inteligencia Ambiental</span>{" "}
            <span className="text-[#64748B]" aria-hidden="true">
              &middot;
            </span>{" "}
            <span className="text-[#F8FAFC]">
              Monitoreo Hecho en{" "}
              <span className="text-[#FACC15]">Col</span>
              <span className="text-[#38BDF8]">omb</span>
              <span className="text-[#F87171]">ia</span>
            </span>
          </p>

          {/* Único H1 de la Home: Lema Central */}
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] drop-shadow-[0_2px_18px_rgba(11,17,23,0.85)] sm:text-5xl lg:text-[3.2rem]">
            De <span className="text-[#34D399]">Sensores</span> a{" "}
            <span className="text-[#FACC15]">Decisiones</span>
          </h1>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Monitoreo ambiental de precisión en suelo, agua y microclima.
            <br className="hidden sm:inline" /> Datos en tus manos y alertas
            claras en campo.
          </p>

          {/* CTA Primario: Simulador Mandarín + Secundario: Pilotos */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/simulador"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F97316]/60 bg-[#111922]/85 px-7 py-3 font-display text-sm font-bold tracking-tight text-[#F8FAFC] shadow-[0_12px_32px_rgba(249,115,22,0.18)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#FB923C] hover:bg-[#F97316]/15"
            >
              <Sparkles className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
              <span>
                Probar asistente <span className="text-[#FB923C]">Mandarín</span>
              </span>
            </Link>

            <Link
              to="/pilotos"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-7 py-3 font-display text-sm font-bold tracking-tight text-[#04130D] shadow-[0_12px_32px_rgba(16,185,129,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
            >
              <span>Solicitar piloto Finca Zero</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5">
            <Link
              to="/estaciones"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#FACC15]/25 bg-[#111922]/60 px-4 py-1.5 font-mono text-xs text-[#FACC15] transition-colors hover:border-[#34D399]/60 hover:bg-[#10B981]/10 hover:text-[#34D399]"
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Explorar estaciones (TRB &middot; YKU &middot; WYR &middot; APU)</span>
            </Link>
            <button
              type="button"
              onClick={onOpenPlatformGateway}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-white/15 bg-[#111922]/60 px-4 py-1.5 font-mono text-xs text-[#CBD5E1] drop-shadow-[0_1px_6px_rgba(11,17,23,0.9)] transition-colors hover:border-[#34D399]/60 hover:bg-[#10B981]/10 hover:text-[#34D399]"
            >
              Acceso a Plataforma Piloto &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Barra HUD Compacta */}
      <div className="relative z-10 mx-auto mt-2 max-w-6xl px-4 sm:mt-4 sm:px-6">
        <div className="hero-hud-grid grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.48)] sm:grid-cols-4">
          {HUD_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="hero-hud-card bg-[#111922]/94 px-4 py-3.5 text-left sm:px-5"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                {metric.label}
              </p>
              <p
                className={`tabular-nums mt-1 font-mono text-base font-bold sm:text-lg ${metric.accent}`}
              >
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-[#CBD5E1]">{metric.unit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
