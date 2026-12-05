import { ArrowRight, FlaskConical, Pause, Play, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { MandarinSimulator } from "../components/sections/MandarinSimulator";
import { usePageMeta } from "../hooks/usePageMeta";

interface SimulatorPageProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function SimulatorPage({
  motionPaused,
  onToggleMotion,
}: SimulatorPageProps) {
  usePageMeta({
    title: "Laboratorio Interactivo Mandarín | SalviaBIoT",
    description:
      "Prueba en tiempo real cómo Mandarín traduce telemetría sintética de suelo, microclima y batería solar INTI en planes de riego y gajos de decisión.",
    path: "/simulador",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        id="contenido-principal"
        tabIndex={-1}
        className="flex flex-col justify-between gap-4 rounded-3xl border border-[#F97316]/35 bg-[#111922]/85 p-6 outline-none sm:flex-row sm:items-end sm:p-8"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/45 bg-[#F97316]/12 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.14em] text-[#FB923C] uppercase">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Módulo 03 · Laboratorio Demo (Datos Sintéticos)</span>
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Simulador Interactivo Mandarín
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Entorno de pruebas aislado con despliegues reales y modo manual.
            Modifica humedad del suelo, clima y batería para ver cómo
            Mandarín calcula diagnósticos en gajos y la acción recomendada por contexto al instante.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleMotion}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2 font-mono text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#F97316] hover:text-[#F8FAFC]"
        >
          {motionPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              <span>Reanudar avatares</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              <span>Pausar avatares</span>
            </>
          )}
        </button>
      </div>

      <MandarinSimulator motionPaused={motionPaused} />

      {/* Puente a Pilotos y a IA */}
      <div className="surface-gradient-card mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#10B981]/45 bg-[linear-gradient(135deg,rgba(16,185,129,0.14)_0%,rgba(17,25,34,0.92)_55%,rgba(249,115,22,0.1)_100%)] p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] sm:flex-row sm:items-center sm:p-7">
        <div className="max-w-xl">
          <span className="inline-block font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
            // Siguiente paso &middot; Despliegue en campo
          </span>
          <p className="mt-1.5 font-display text-lg font-bold text-[#F8FAFC]">
            ¿Quieres llevar esta telemetría a tu finca, cuenca o reserva?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
            Completa una ficha de proyecto en menos de un minuto para evaluar un
            piloto real con estaciones SalviaBIoT y reglas Mandarín calibradas a
            tu territorio.
          </p>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
          <Link
            to="/inteligencia"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white bg-[#F8FAFC] px-5 py-2.5 font-mono text-xs font-bold text-[#0B1117] shadow-[0_10px_28px_rgba(248,250,252,0.14)] transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            <span>
              Ver arquitectura{" "}
              <span className="text-[#059669]">Savia</span> &amp;{" "}
              <span className="text-[#EA580C]">Mandarín</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#0B1117]" aria-hidden="true" />
          </Link>

          <Link
            to="/pilotos?estacion=trb"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#10B981] px-6 py-2.5 font-mono text-xs font-bold tracking-wide text-[#04130D] uppercase shadow-[0_10px_28px_rgba(16,185,129,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Solicitar Piloto Finca Zero</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SimulatorPage;
