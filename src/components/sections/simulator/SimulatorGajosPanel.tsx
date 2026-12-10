import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link } from "../../common/AppLink";
import type { MandarinDiagnosis } from "../../../lib/mandarinEngine";

const SEVERITY_STYLES = {
  optimal: "border-[#10B981]/35 bg-[#10B981]/12 text-[#34D399]",
  warning: "border-[#F97316]/45 bg-[#F97316]/15 text-[#FB923C]",
  critical: "border-rose-500/50 bg-rose-500/15 text-rose-300",
  info: "border-[#FACC15]/35 bg-[#FACC15]/12 text-[#FACC15]",
} as const;

interface SimulatorGajosPanelProps {
  diagnosis: MandarinDiagnosis;
  biomeType: string;
  packetOpen: boolean;
  copiedJson: boolean;
  onTogglePacket: () => void;
  onCopyJson: () => void;
}

/**
 * Columna derecha del simulador: diagnóstico general, 3 gajos de decisión, JSON y CTA.
 */
export function SimulatorGajosPanel({
  diagnosis,
  biomeType,
  packetOpen,
  copiedJson,
  onTogglePacket,
  onCopyJson,
}: SimulatorGajosPanelProps) {
  return (
    <div aria-live="polite" className="flex flex-col gap-4 lg:col-span-7">
      <div className="rounded-2xl border border-white/[0.08] bg-[#0B1117]/90 px-4 py-3 text-sm text-[#F8FAFC]">
        <span className="font-mono text-xs font-semibold text-[#FB923C]">
          DIAGNÓSTICO GENERAL:{" "}
        </span>
        {diagnosis.headline}
      </div>

      {diagnosis.slices.map((slice) => (
        <article
          key={slice.id}
          className="rounded-2xl border border-[#F97316]/25 bg-[#111922]/90 p-4 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`rounded border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider uppercase ${
                SEVERITY_STYLES[slice.severity]
              }`}
            >
              {slice.label}
            </span>
            {slice.severity === "critical" ? (
              <AlertTriangle
                className="h-4 w-4 text-rose-400"
                aria-hidden="true"
              />
            ) : (
              <Sparkles
                className="h-4 w-4 text-[#FB923C]"
                aria-hidden="true"
              />
            )}
          </div>

          <h3 className="mt-3 font-display text-base font-bold text-[#F8FAFC]">
            {slice.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#CBD5E1]">{slice.summary}</p>
          <p className="mt-1.5 font-mono text-xs text-[#94A3B8]">
            {slice.rationale}
          </p>
          <p className="mt-3 border-t border-white/[0.08] pt-2.5 font-mono text-xs text-[#34D399]">
            &gt;_ Acción sugerida: {slice.action}
          </p>
        </article>
      ))}

      {/* Paquete esquema salviabiot/v1 */}
      <div className="no-print my-auto rounded-2xl border border-[#10B981]/25 bg-[#0B1117]/92 px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#34D399]">
          <button
            type="button"
            aria-expanded={packetOpen}
            onClick={onTogglePacket}
            className="inline-flex min-h-[44px] cursor-pointer flex-col items-start justify-center text-left hover:text-[#6EE7B7]"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PAQUETE SALVIABIOT/V1</span>
              <span className="text-[#94A3B8]">
                ({packetOpen ? "Ocultar" : "Ver"})
              </span>
            </span>
            <span className="text-xs font-normal text-[#94A3B8]">
              Datos JSON de salida que transmite la estación en este instante.
            </span>
          </button>
          <button
            type="button"
            onClick={onCopyJson}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs text-[#CBD5E1] hover:text-[#34D399]"
          >
            {copiedJson ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>JSON copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copiar JSON</span>
              </>
            )}
          </button>
        </div>
        {packetOpen && (
          <pre className="tabular-nums mt-2 overflow-x-auto border-t border-white/[0.08] pt-2 font-mono text-xs leading-relaxed text-[#CBD5E1]">
            <code>{diagnosis.formattedPacket}</code>
          </pre>
        )}
      </div>

      {/* CTA Contextual hacia Pilotos */}
      <div className="surface-gradient-card flex flex-col justify-between gap-3 rounded-2xl border border-[#10B981]/45 bg-[linear-gradient(125deg,rgba(16,185,129,0.16)_0%,rgba(17,25,34,0.92)_100%)] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-bold text-[#F8FAFC]">
            ¿Quieres validar estas alertas en tu predio con un nodo real?
          </p>
          <p className="mt-0.5 text-xs text-[#CBD5E1]">
            Postúlate a Finca Zero (45–60 días) o solicita diagnóstico técnico en
            sitio.
          </p>
        </div>
        <Link
          to={`/pilotos?estacion=trb&tipo=${encodeURIComponent(
            biomeType === "paramo"
              ? "Conservación / Páramo"
              : "Agricultura Regenerativa",
          )}`}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-2.5 font-mono text-xs font-bold tracking-wide text-[#04130D] uppercase shadow-[0_8px_24px_rgba(16,185,129,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#34D399]"
        >
          <span>Solicitar piloto TerraBit</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
