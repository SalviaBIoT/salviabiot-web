import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { STATIONS } from "../../data/ecosystem";
import { BrandMark } from "../common/BrandMark";
import { MaturityBadge } from "../common/MaturityBadge";
import { SectionHeader } from "../common/SectionHeader";

export function StationsCompactStrip() {
  return (
    <section id="estaciones-resumen" className="scroll-reveal py-10">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <SectionHeader
            code="// 02"
            title="Familia Modular de Estaciones"
            subtitle="Una misma placa base inteligente adaptada a cuatro dominios del territorio."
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATIONS.map((station) => (
          <Link
            key={station.id}
            to={`/estaciones?tab=${station.id}`}
            className="group flex flex-col justify-between rounded-2xl border bg-[#111922]/85 p-5 transition-all hover:-translate-y-1"
            style={{
              borderColor: `${station.accentHex}40`,
              backgroundImage: `radial-gradient(circle at 15% 15%, ${station.accentHex}14 0%, transparent 55%)`,
            }}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-bold tracking-wider uppercase"
                    style={{
                      borderColor: `${station.accentHex}45`,
                      backgroundColor: `${station.accentHex}15`,
                      color: station.accentBrightHex,
                    }}
                  >
                    {station.code}
                  </span>

                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#F8FAFC]">
                    {station.name}
                  </h3>
                  <p
                    className="font-mono text-xs font-medium"
                    style={{ color: station.accentBrightHex }}
                  >
                    {station.domain}
                  </p>
                  <div className="mt-2">
                    <MaturityBadge
                      level={station.maturity}
                      note={station.maturityNote}
                    />
                  </div>
                </div>

                <BrandMark
                  name={station.id}
                  mode="labelled"
                  className="h-16 w-16 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20"
                />
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                {station.summary}
              </p>
            </div>

            <div className="mt-4 flex min-h-[44px] items-center gap-1.5 border-t border-white/[0.08] pt-2 font-mono text-xs font-semibold transition-colors group-hover:underline"
              style={{ color: station.accentBrightHex }}
            >
              <span>Inspeccionar módulo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
