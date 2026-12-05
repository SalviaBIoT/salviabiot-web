import { Sparkles } from "lucide-react";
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

      <DataCycleSection />
    </div>
  );
}

export default AIPage;
