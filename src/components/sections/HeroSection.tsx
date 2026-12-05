import { ArrowRight, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { HUD_METRICS, SITE_CONFIG } from "../../data/ecosystem";

interface HeroSectionProps {
  onOpenPlatformGateway: () => void;
}

export function HeroSection({ onOpenPlatformGateway }: HeroSectionProps) {
  return (
    <section id="top" className="keep-dark relative w-full overflow-hidden pb-10">
      {/* Portada Atmosférica Full-Bleed compactada para que el HUD respire cerca del pliegue */}
      <div className="relative flex min-h-[520px] flex-col justify-center overflow-hidden px-4 pt-10 pb-14 sm:min-h-[560px] sm:px-6 sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 18%, black 65%, transparent 96%)",
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 18%, black 65%, transparent 96%)",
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
              className="h-full w-full scale-105 object-cover object-center opacity-48 blur-[3px]"
            />
          </picture>
        </div>

        {/* Transición suave lateral y central hacia #0B1117 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0B1117 0%, rgba(11,17,23,0.4) 16%, transparent 45%, transparent 55%, rgba(11,17,23,0.4) 84%, #0B1117 100%), radial-gradient(ellipse 64% 52% at 50% 48%, rgba(11,17,23,0.62) 0%, rgba(11,17,23,0.18) 72%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Píldora superior de estado real (sin "EN VIVO" ambiguo) */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1117]/80 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-[#F8FAFC] backdrop-blur-md sm:gap-2.5 sm:px-4">
            <span
              className="pulse-dot-live inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap font-bold text-[#F8FAFC]">
              Piloto en preparación
            </span>
            <span className="whitespace-nowrap text-[#94A3B8]" aria-hidden="true">
              ·
            </span>
            <span className="whitespace-nowrap text-[#CBD5E1]">
              Último dataset: 15 nov 2026
            </span>
          </div>

          {/* Wordmark Principal */}
          <div className="mx-auto my-1 flex justify-center">
            <img
              src="/brand/SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png"
              alt="SalviaBIoT"
              width={640}
              height={240}
              fetchPriority="high"
              className="-my-6 h-auto w-[min(560px,92vw)] object-contain drop-shadow-[0_8px_28px_rgba(11,17,23,0.8)] sm:-my-8 sm:w-[640px] lg:w-[680px]"
            />
          </div>

          {/* Insignia de Identidad: Inteligencia Ambiental */}
          <p className="mt-2 font-mono text-xs font-bold tracking-[0.16em] text-[#34D399] uppercase">
            Inteligencia Ambiental · Monitoreo Hecho en Colombia
          </p>

          {/* Único H1 de la Home: Lema Central */}
          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] drop-shadow-[0_2px_18px_rgba(11,17,23,0.85)] outline-none sm:text-5xl lg:text-[3.2rem]"
          >
            De Sensores a{" "}
            <span className="brand-title-accent">Decisiones</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Monitoreo ambiental de suelo, agua y microclima para caficultores,
            guardianes de cuenca e investigadores. Datos en tus manos y alertas
            claras en campo.
          </p>

          {/* CTA Primario: Pilotos + Secundario: Simulador */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/pilotos"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-7 py-3 font-display text-sm font-bold tracking-tight text-[#04130D] shadow-[0_12px_32px_rgba(16,185,129,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
            >
              <span>Solicitar piloto</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/simulador"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F97316]/45 bg-[#111922]/80 px-7 py-3 font-display text-sm font-semibold tracking-tight text-[#F8FAFC] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#F97316]/80 hover:bg-[#16202B]/95"
            >
              <Sparkles className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
              <span>
                Probar Simulador <span className="text-[#FB923C]">Mandarín</span>
              </span>
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              to="/estaciones"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#FACC15] underline decoration-[#FACC15]/35 underline-offset-4 transition-colors hover:text-[#FDE047]"
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Explorar estaciones (TRB · YKU · WYR · APU)</span>
            </Link>
            <button
              type="button"
              onClick={onOpenPlatformGateway}
              className="inline-flex min-h-[44px] cursor-pointer items-center font-mono text-xs text-[#CBD5E1] underline decoration-white/25 underline-offset-4 drop-shadow-[0_1px_6px_rgba(11,17,23,0.9)] transition-colors hover:text-[#34D399] hover:decoration-[#34D399]"
            >
              Acceso piloto Local-First ({SITE_CONFIG.platformName}) &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Barra HUD Compacta */}
      <div className="relative z-10 mx-auto mt-2 max-w-6xl px-4 sm:mt-4 sm:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.48)] sm:grid-cols-4">
          {HUD_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="bg-[#111922]/94 px-4 py-3.5 text-left sm:px-5"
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
