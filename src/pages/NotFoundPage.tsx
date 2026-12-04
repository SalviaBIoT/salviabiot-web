import { ArrowLeft, Compass, Cpu, Send, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "404 · Ruta no encontrada | SalviaBIoT",
    description:
      "La ruta solicitada no existe en SalviaBIoT. Regresa al Hub principal o explora nuestros módulos de estaciones, IA y pilotos.",
    path: "/404",
  });

  return (
    <section
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center outline-none sm:px-6 sm:py-28"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/12 px-4 py-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#FB923C] uppercase">
        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
        <span>ERROR 404 · SEÑAL FUERA DE RUTA</span>
      </span>

      <h1 className="font-display mt-6 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
        Esta coordenada no existe en el ecosistema
      </h1>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
        La ruta que buscas pudo haber cambiado con la arquitectura modular v2.0.
        Usa el Hub principal o salta directo al módulo que necesitas.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 font-mono text-xs font-bold tracking-wider text-[#04130D] uppercase transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al Hub</span>
        </Link>

        <Link
          to="/estaciones"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-[#111922] px-5 py-3 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D4955E] hover:text-[#D4955E]"
        >
          <Cpu className="h-4 w-4" aria-hidden="true" />
          <span>Estaciones</span>
        </Link>

        <Link
          to="/simulador"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-[#111922] px-5 py-3 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Simulador</span>
        </Link>

        <Link
          to="/pilotos"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-[#111922] px-5 py-3 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#34D399] hover:text-[#34D399]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Pilotos</span>
        </Link>
      </div>
    </section>
  );
}
export default NotFoundPage;
