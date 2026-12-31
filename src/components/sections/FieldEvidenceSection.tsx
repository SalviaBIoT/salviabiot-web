import { SIGUIENTE_CAMPANA } from "../../data/horasHistoricas";
import { ArrowRight, Camera, CheckCircle2, MapPin } from "lucide-react";
import { Link } from "../common/AppLink";
import { FIELD_EVIDENCE } from "../../data/ecosystem";
import { TERRABIT_DATASET_SUMMARY } from "../../data/historicalCampaigns";
import { SAMPLING } from "../../data/sampling";
import { useLiveTelemetry } from "../../hooks/useLiveTelemetry";
import { SectionHeader } from "../common/SectionHeader";
import { FieldTelemetryChart } from "./FieldTelemetryChart";

interface FieldEvidenceSectionProps {
  compact?: boolean;
  showChart?: boolean;
}

export function FieldEvidenceSection({
  compact = false,
  showChart = false,
}: FieldEvidenceSectionProps) {
  const { terrabit } = useLiveTelemetry();
  const longestHours = terrabit.longestHours.toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const longestDays = terrabit.longestDays.toLocaleString("es-CO", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const totalHours = terrabit.totalHours.toLocaleString("es-CO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section id="evidencia-campo" className="scroll-reveal py-10">
      <SectionHeader
        code={compact ? "// EVIDENCIA EN CAMPO" : "// VALIDACIÓN EN TERRITORIO"}
        title="Evidencia Real en Campo"
        subtitle="Ingeniería probada fuera del escritorio: registros continuos, calibración física y despliegue en Eje Cafetero."
        accent="emerald"
      />

      <div className="bio-panel-savia rounded-3xl p-6 sm:p-8">
        {compact ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#10B981]/12 px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CAMPO-001 a CAMPO-005 · May–Dic 2026</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0B1117]/80 px-3 py-1 font-mono text-xs text-[#CBD5E1]">
                  <MapPin className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                  <span>{FIELD_EVIDENCE.territory}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/estado"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B1117]/80 px-4 py-2 font-mono text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#34D399]/60 hover:text-[#34D399]"
                >
                  <span>Estado del sistema</span>
                </Link>
                <Link
                  to="/evidencia"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-4 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/20"
                >
                  <span>Ver datos y fallos</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              {FIELD_EVIDENCE.nodeLabel} validado en condiciones reales
            </h3>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                  DESPLIEGUE MÁS LARGO{terrabit.longestIsLive ? " · EN CURSO" : ""}
                </p>
                <p className="tabular-nums mt-1 font-mono text-xl font-extrabold text-[#34D399] sm:text-2xl">
                  {longestHours} h ({longestDays} d)
                </p>
                <p className="mt-1 text-xs text-[#CBD5E1]">
                  {terrabit.longestCode} · {totalHours} h acumuladas
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                  CONTINUIDAD DE REGISTRO
                </p>
                <p className="tabular-nums mt-1 font-mono text-xl font-extrabold text-[#FACC15] sm:text-2xl">
                  99,6 % <span className="whitespace-nowrap">en CAMPO-004</span>
                </p>
                <p className="mt-1 text-xs text-[#CBD5E1]">
                  1.144 / 1.148 ciclos registrados + respaldo MicroSD
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                  CICLO DE TRABAJO
                </p>
                <p className="tabular-nums mt-1 font-mono text-xl font-extrabold text-[#38BDF8] sm:text-2xl">
                  97,9 % en reposo
                </p>
                <p className="mt-1 text-xs text-[#CBD5E1]">
                  6,2 s por lectura · una lectura cada {SAMPLING.currentMinutes} min
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues reales en campo ({TERRABIT_DATASET_SUMMARY.fieldHoursTotal} y{" "}
              {TERRABIT_DATASET_SUMMARY.fieldSamplesTotal.toLocaleString("es-CO")} muestras):
              estabilidad de firmware y registro validada; perfilado energético y humedad
              volumétrica calibrada llegan con {SIGUIENTE_CAMPANA}.
            </p>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Izquierda: Narrativa verificada + métricas CAMPO-004 */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#10B981]/40 bg-[#10B981]/12 px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#34D399] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reporte {FIELD_EVIDENCE.reportCode}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0B1117]/80 px-3 py-1 font-mono text-xs text-[#CBD5E1]">
                  <MapPin className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
                  <span>{FIELD_EVIDENCE.territory}</span>
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                {FIELD_EVIDENCE.nodeLabel} validado en condiciones reales
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {FIELD_EVIDENCE.summary}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {FIELD_EVIDENCE.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 p-4"
                  >
                    <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                      {metric.label}
                    </p>
                    <p
                      className={`tabular-nums mt-1 font-mono text-xl font-extrabold sm:text-2xl ${metric.accent}`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-[#CBD5E1]">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Derecha: Espacio preparado para fotografía real de campo + enlace */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-[#10B981]/30 bg-[#0B1117]/85 p-5 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#34D399] uppercase">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>Documentación Visual &amp; Gráfica Real</span>
                </div>
                <h4 className="mt-3 font-display text-lg font-bold text-[#F8FAFC]">
                  Telemetría verificada + Galería territorial
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  En SalviaBIoT no usamos fotografías de banco ni métricas
                  inventadas. Explora los{" "}
                  <strong className="text-[#F8FAFC]">{TERRABIT_DATASET_SUMMARY.fieldDeploymentsCount} despliegues en campo</strong>{" "}
                  (destacando <strong className="text-[#F8FAFC]">CAMPO-003</strong>{" "}
                  de octubre y <strong className="text-[#F8FAFC]">CAMPO-004</strong>{" "}
                  forense de noviembre) junto a la bitácora visual con{" "}
                  <strong className="text-[#F8FAFC]">Noctua Visual Lab</strong>.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-4">
                <Link
                  to="/pilotos?tipo=Conservaci%C3%B3n%20%2F%20P%C3%A1ramo"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10B981] px-4 py-2 font-mono text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
                >
                  <span>Proponer territorio para piloto</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Gráfica interactiva real CAMPO-004 */}
        {showChart && <FieldTelemetryChart />}
      </div>
    </section>
  );
}
