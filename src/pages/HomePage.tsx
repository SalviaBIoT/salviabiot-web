import { ArrowRight, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { EcosystemOverview } from "../components/sections/EcosystemOverview";
import { FieldEvidenceSection } from "../components/sections/FieldEvidenceSection";
import { HeroSection } from "../components/sections/HeroSection";
import { StationsCompactStrip } from "../components/sections/StationsCompactStrip";
import { usePageMeta } from "../hooks/usePageMeta";

interface HomePageProps {
  onOpenPlatformGateway: () => void;
}

export function HomePage({ onOpenPlatformGateway }: HomePageProps) {
  usePageMeta({
    title: "SalviaBIoT | De Sensores a Decisiones",
    description:
      "Telemetría biológica e inteligencia ambiental de precisión. Estaciones modulares TRB, YKU, WYR y APU, motor cognitivo Savia y copiloto de campo Mandarín.",
    path: "/",
  });

  return (
    <>
      <HeroSection onOpenPlatformGateway={onOpenPlatformGateway} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
                      src="/assets/salviabiot/Mandarin_Personaje_Base_Alfa.png"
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
