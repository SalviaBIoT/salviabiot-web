import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Link } from "../common/AppLink";
import { STATIONS } from "../../data/ecosystem";
import { BrandMark } from "../common/BrandMark";
import { MaturityBadge } from "../common/MaturityBadge";
import { SectionHeader } from "../common/SectionHeader";

export function StationsCompactStrip() {
  const [terrabit, ...upcoming] = STATIONS;

  return (
    <section id="estaciones-resumen" className="scroll-reveal py-10">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <SectionHeader
            code="// ESTACIONES"
            title="Qué funciona hoy y qué viene después"
            subtitle="Empezamos por el suelo con TerraBit (ya probado en campo). Agua, aire y alta montaña están en diseño sobre la misma base electrónica."
            accent="earth"
          />
        </div>

        <Link
          to="/estaciones"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#AD703B]/45 bg-[#AD703B]/10 px-4 py-2 font-mono text-xs font-bold text-[#D4955E] transition-colors hover:border-[#D4955E] hover:bg-[#AD703B]/20 sm:mb-8"
        >
          <span>Ver fichas técnicas</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* TerraBit: protagonista operativo hoy */}
      <Link
        to={`/estaciones/${terrabit.id === "trb" ? "terrabit" : terrabit.id}`}
        className="group block rounded-3xl border border-[#AD703B]/45 bg-[#111922]/90 p-6 transition-all hover:-translate-y-0.5 hover:border-[#D4955E]"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 20%, ${terrabit.accentHex}18 0%, transparent 55%)`,
        }}
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <BrandMark
              name={terrabit.id}
              mode="labelled"
              className="h-16 w-16 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#10B981]/12 px-2.5 py-0.5 font-mono text-xs font-bold text-[#34D399] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lo que funciona hoy</span>
                </span>
                <MaturityBadge level={terrabit.maturity} note={terrabit.maturityNote} />
              </div>

              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC]">
                {terrabit.name} · <span className="text-[#D4955E]">{terrabit.domain}</span>
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
                {terrabit.summary}
              </p>
            </div>
          </div>

          <span className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-[#D4955E] group-hover:underline">
            <span>Ver ficha de TerraBit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Próximas estaciones (peso visual secundario y honesto) */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {upcoming.map((station) => (
          <Link
            key={station.id}
            to={`/estaciones?tab=${station.id}`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#111922]/70 p-4 transition-colors hover:border-white/25"
          >
            <div className="flex min-w-0 items-center gap-3">
              <BrandMark
                name={station.id}
                mode="labelled"
                className="h-11 w-11 shrink-0 object-contain opacity-85 transition-transform group-hover:scale-105"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-display text-base font-bold text-[#F8FAFC]">
                    {station.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#94A3B8]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>En diseño</span>
                  </span>
                </div>
                <p className="truncate text-xs text-[#94A3B8]">{station.domain}</p>
              </div>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F8FAFC]"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
