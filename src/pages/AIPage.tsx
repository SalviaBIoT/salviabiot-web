import { ArrowRight, Sparkles } from "lucide-react";
import { MaturityBadge } from "../components/common/MaturityBadge";
import { AIEcosystemModule } from "../components/sections/AIEcosystemModule";
import { DataCycleSection } from "../components/sections/DataCycleSection";
import { usePageMeta } from "../hooks/usePageMeta";

interface AIPageProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function AIPage({ motionPaused, onToggleMotion }: AIPageProps) {
  usePageMeta({
    title: "Inteligencia Ambiental · Savia & Mandarín | SalviaBIoT",
    description:
      "Conoce la arquitectura de Inteligencia Ambiental de SalviaBIoT: Savia (plataforma Local-First) y Mandarín (copiloto traductor en gajos) junto al ciclo del dato.",
    path: "/inteligencia",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="mb-4 rounded-3xl border border-[#10B981]/30 bg-[#111922]/85 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Módulo 02 · Inteligencia Ambiental</span>
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Inteligencia Ambiental en Dos Capas
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Separamos la memoria analítica, psicrometría y seguridad física en
          plataforma Local-First (<strong className="text-[#34D399]">Savia</strong>)
          de la traducción clara en gajos para quien trabaja la tierra (
          <strong className="text-[#FB923C]">Mandarín</strong>).
        </p>
      </div>

      <AIEcosystemModule
        motionPaused={motionPaused}
        onToggleMotion={onToggleMotion}
      />

      {/* Diagrama de Flujo con Niveles de Madurez (§7) */}
      <section className="my-8 rounded-3xl border border-white/[0.08] bg-[#111922]/90 p-6 sm:p-8">
        <p className="font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
          // Flujo de Datos &amp; Madurez
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#F8FAFC]">
          Del Sensor en Campo a la Decisión en Territorio
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { step: "01", title: "Sensor TerraBit", detail: "Suelo, raíz, clima y MicroSD", level: "validado" as const },
            { step: "02", title: "Wi-Fi / MQTT · Apu", detail: "Wi-Fi hoy · LoRa en ruta", level: "diseno" as const },
            { step: "03", title: "Savia Local-First", detail: "SQLite WAL + Safety Interlock", level: "banco" as const },
            { step: "04", title: "Mandarín (Gajos)", detail: "Simulador operativo + copiloto", level: "banco" as const },
            { step: "05", title: "Decisión & Acción", detail: "Riego y cuidado en campo", level: "validado" as const },
          ].map((node, idx, arr) => (
            <div key={node.step} className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1117]/85 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#94A3B8]">{node.step}</span>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-[#34D399] lg:block" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#F8FAFC]">
                  {node.title}
                </h3>
                <p className="mt-1 text-xs text-[#CBD5E1]">{node.detail}</p>
              </div>
              <div className="mt-3">
                <MaturityBadge level={node.level} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <DataCycleSection />
    </div>
  );
}

export default AIPage;
