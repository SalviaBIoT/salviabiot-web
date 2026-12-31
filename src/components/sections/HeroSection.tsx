import { N_CAMPANAS } from "../../data/horasHistoricas";
import { ArrowRight, ArrowUpRight, PlayCircle } from "lucide-react";
import { Link } from "../common/AppLink";
import { HUD_METRICS, SITE_CONFIG } from "../../data/ecosystem";
import { useLiveTelemetry } from "../../hooks/useLiveTelemetry";
import { UltimoDespliegue } from "./UltimoDespliegue";
import { SAMPLING } from "../../data/sampling";
import { useSiteTheme } from "../../hooks/useSiteTheme";

interface HeroSectionProps {
  onOpenPlatformGateway?: () => void;
}

export function HeroSection(_props: HeroSectionProps) {
  const theme = useSiteTheme();
  const { terrabit } = useLiveTelemetry();

  const liveDays = terrabit.totalDays.toLocaleString("es-CO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const liveTotalHours = terrabit.totalHours.toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section id="top" className="relative w-full overflow-hidden pb-10">
      {/* Portada Atmosférica Full-Bleed limpia para comprensión en 5 segundos */}
      <div className="relative flex min-h-[440px] flex-col justify-center overflow-hidden px-4 pt-6 pb-8 sm:min-h-[480px] sm:px-6 sm:pt-8 sm:pb-10">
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
              alt="Estación ambiental SalviaBIoT en ecosistema andino"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="hero-ambient-photo h-full w-full scale-105 object-cover object-center opacity-40 blur-[3px]"
            />
          </picture>
        </div>

        <div
          aria-hidden="true"
          className="hero-ambient-veil pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Píldora superior de estado humano y atemporal */}
          <div className="hero-status-pill mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B1117]/80 px-4 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-[#F8FAFC] backdrop-blur-md sm:px-5">
            <span
              className="pulse-dot-live inline-block h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span className="hero-status-label font-bold text-[#34D399]">
              Probado en campo ({N_CAMPANAS} campañas)
            </span>
            <span className="text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#CBD5E1]">Plataforma en prototipo</span>
            <span className="text-[#64748B]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#FACC15]">Cupos Finca Zero abiertos</span>
          </div>

          {/* Wordmark Principal */}
          <div
            data-hero-logo
            className="hero-logo-anchor mx-auto my-1 flex justify-center sm:my-2"
          >
            {theme === "light" ? (
              <img
                src="/brand/SalviaBIoT_Wordmark_Editorial_Claro_Transparente.png"
                alt="SalviaBIoT"
                width={640}
                height={240}
                fetchPriority="high"
                className="-my-6 h-auto w-[min(560px,94vw)] object-contain sm:-my-9 sm:w-[680px] lg:w-[720px]"
              />
            ) : (
              <img
                src="/brand/SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png"
                alt="SalviaBIoT"
                width={640}
                height={240}
                fetchPriority="high"
                className="-my-6 h-auto w-[min(560px,94vw)] object-contain drop-shadow-[0_8px_28px_rgba(11,17,23,0.8)] sm:-my-9 sm:w-[680px] lg:w-[720px]"
              />
            )}
          </div>

          {/* H1: lema insignia de la marca (con «Colombia» en los colores del país) */}
          <h1 className="font-mono mt-3 text-sm font-bold tracking-[0.16em] uppercase sm:mt-4 sm:text-lg">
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
          </h1>

          {/* Propuesta de valor en lenguaje llano */}
          <h2 className="font-display mx-auto mt-3.5 max-w-4xl text-lg font-bold tracking-tight text-[#F8FAFC] sm:mt-4 sm:text-2xl">
            Estación de campo que mide suelo, raíz y aire para avisarte cuándo
            actuar
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Hoy funciona <strong className="text-[#F8FAFC]">TerraBit</strong>{" "}
            (suelo y aire), con una lectura cada {SAMPLING.currentMinutes}{" "}
            minutos. Yaku (agua) y Wayra (atmósfera) están en diseño. Pensado para{" "}
            <strong className="text-[#F8FAFC]">
              agricultura, conservación e investigación
            </strong>{" "}
            en Colombia: café, huerta, reservas o páramo.
          </p>

          {/* CTA principal, demostración de la plataforma y simulador */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/pilotos"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-7 py-3 font-display text-sm font-bold tracking-tight text-[#04130D] shadow-[0_12px_32px_rgba(16,185,129,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
            >
              <span>Quiero un piloto en mi finca</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#10B981]/50 bg-[#111922]/85 px-6 py-3 font-display text-sm font-semibold tracking-tight text-[#F8FAFC] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#34D399] hover:text-[#34D399]"
            >
              <span>Ver la demo</span>
              <ArrowUpRight className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
            </a>

            <Link
              to="/simulador"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#111922]/85 px-6 py-3 font-display text-sm font-semibold tracking-tight text-[#F8FAFC] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#FB923C]/70 hover:text-[#FB923C]"
            >
              <PlayCircle className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
              <span>Probar el simulador</span>
            </Link>
          </div>
        </div>
      </div>

      <UltimoDespliegue />

      {/* Barra HUD Compacta en lenguaje llano */}
      <div className="relative z-10 mx-auto mt-2 max-w-6xl px-4 sm:mt-4 sm:px-6">
        <div className="hero-hud-grid grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] shadow-[0_16px_40px_rgba(0,0,0,0.48)] sm:grid-cols-4">
          {HUD_METRICS.map((metric) => {
            const value =
              metric.id === "campo"
                ? `${liveDays} días · ${terrabit.campaignsCount} pruebas`
                : metric.value;
            const unit =
              metric.id === "campo"
                ? `${liveTotalHours} h de lecturas reales en Pereira`
                : metric.unit;
            return (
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
                  {value}
                </p>
                <p className="mt-0.5 text-xs text-[#CBD5E1]">{unit}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
