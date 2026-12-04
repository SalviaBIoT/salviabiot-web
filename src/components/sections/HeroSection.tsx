import { ArrowDownRight, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { HUD_METRICS, SITE_CONFIG } from "../../data/ecosystem";

interface HeroSectionProps {
  onOpenPlatformGateway: () => void;
}

export function HeroSection({ onOpenPlatformGateway }: HeroSectionProps) {
  return (
    <section id="top" className="relative w-full overflow-hidden pb-10">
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
          <img
            src="/brand/SalviaBIoT_Login_Hero_1024x1024.jpg"
            alt="Estación de telemetría biológica SalviaBIoT en ecosistema vivo andino"
            className="h-full w-full scale-105 object-cover object-center opacity-48 blur-[3px]"
          />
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
          {/* Píldora superior con el ÚNICO LED #00FF88 ("EN VIVO") */}
          <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B1117]/75 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.1em] text-[#F8FAFC] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.12em]">
            <span
              className="pulse-dot-live inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap font-bold text-[#F8FAFC]">
              EN VIVO
            </span>
            <span className="text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="whitespace-nowrap text-[#CBD5E1]">
              Ecosistema en despliegue · CO
            </span>
          </div>

          {/* Wordmark Principal PNG Alta Resolución */}
          <div className="mx-auto my-1 flex justify-center">
            <img
              src="/brand/SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png"
              alt="SalviaBIoT — De Sensores a Decisiones"
              className="-my-6 h-auto w-[min(560px,92vw)] object-contain drop-shadow-[0_8px_28px_rgba(11,17,23,0.8)] sm:-my-8 sm:w-[640px] lg:w-[680px]"
            />
          </div>

          {/* Único H1 de la Home */}
          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] drop-shadow-[0_2px_18px_rgba(11,17,23,0.85)] outline-none sm:text-5xl lg:text-[3.1rem]"
          >
            Inteligencia{" "}
            <span className="brand-title-accent">Ambiental de Precisión</span>
          </h1>

          {/* Doble CTA Editorial hacia módulos dedicados */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/estaciones"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F8FAFC] px-7 py-3 font-display text-sm font-semibold tracking-tight text-[#0B1117] shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_40px_rgba(255,255,255,0.16)]"
            >
              <Cpu className="h-4 w-4 text-[#0B1117]" aria-hidden="true" />
              <span>Explorar Estaciones</span>
              <ArrowDownRight className="h-4 w-4 text-[#0B1117]" aria-hidden="true" />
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

          <div className="mt-4">
            <button
              type="button"
              onClick={onOpenPlatformGateway}
              className="inline-flex min-h-[44px] cursor-pointer items-center font-mono text-xs text-[#CBD5E1] underline decoration-white/25 underline-offset-4 drop-shadow-[0_1px_6px_rgba(11,17,23,0.9)] transition-colors hover:text-[#34D399] hover:decoration-[#34D399]"
            >
              ¿Ya cuentas con acceso piloto? Ingresar a {SITE_CONFIG.platformName} &rarr;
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
              <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                {metric.label}
              </p>
              <p
                className={`tabular-nums mt-1 font-mono text-base font-bold sm:text-lg ${metric.accent}`}
              >
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{metric.unit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
