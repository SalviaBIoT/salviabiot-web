import { Check, RotateCcw, Share2 } from "lucide-react";
import type { SiteTheme } from "../../../hooks/useSiteTheme";
import type { MandarinDiagnosis } from "../../../lib/mandarinEngine";
import { MandarinAvatar, type CharacterState } from "../../salviabiot";

type OverallSeverity = MandarinDiagnosis["overallSeverity"];

const OVERALL_BADGE_STYLES: Record<OverallSeverity, string> = {
  optimal: "border-[#10B981]/45 bg-[#10B981]/15 text-[#34D399]",
  warning: "border-[#F97316]/50 bg-[#F97316]/15 text-[#FB923C]",
  critical: "border-rose-500/55 bg-rose-500/18 text-rose-300",
};

interface SimulatorHeaderProps {
  avatarState: CharacterState;
  theme: SiteTheme;
  motionPaused: boolean;
  analyzing: boolean;
  overallSeverity: OverallSeverity;
  overallStatus: string;
  mode: "campo" | "manual";
  campaignCode: string;
  campaignWindowLabel: string;
  biomeLabel: string;
  copiedLink: boolean;
  onShareScenario: () => void;
  onReset: () => void;
}

/**
 * Cabecera interactiva del Simulador Mandarín: avatar v2.2, estado y acciones rápidas.
 */
export function SimulatorHeader({
  avatarState,
  theme,
  motionPaused,
  analyzing,
  overallSeverity,
  overallStatus,
  mode,
  campaignCode,
  campaignWindowLabel,
  biomeLabel,
  copiedLink,
  onShareScenario,
  onReset,
}: SimulatorHeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-5 border-b border-[#F97316]/20 pb-5 lg:flex-row lg:items-center">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <MandarinAvatar
          size={164}
          state={avatarState}
          halo={true}
          theme={theme}
          paused={motionPaused}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/12 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#FB923C] uppercase">
              <span>
                {analyzing ? "Analizando sensores" : "Simulador Mandarín"}
              </span>
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="agent-dot h-1.5 w-1.5 rounded-full bg-[#FB923C]" />
                <span className="agent-dot h-1.5 w-1.5 rounded-full bg-[#FB923C]" />
                <span className="agent-dot h-1.5 w-1.5 rounded-full bg-[#FB923C]" />
              </span>
            </span>

            <span
              aria-live="polite"
              className={`rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase ${
                OVERALL_BADGE_STYLES[overallSeverity]
              }`}
            >
              {overallStatus}
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#F8FAFC] sm:text-3xl">
            De <span className="text-[#34D399]">Sensores</span> a{" "}
            <span className="text-[#FACC15]">Decisiones</span>
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-[#CBD5E1]">
            {mode === "campo"
              ? `Reproduciendo ${campaignCode} (${campaignWindowLabel}) · Puedes alterar cualquier sensor en vivo.`
              : `Simulador manual (${biomeLabel}): ajusta altitud, sensores o reproduce el ciclo diurno.`}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center justify-start gap-3 lg:w-auto lg:justify-end">
        <button
          type="button"
          onClick={onShareScenario}
          className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#F97316]/55 bg-[#F97316]/16 px-5 py-2.5 font-mono text-xs font-bold text-[#FB923C] shadow-[0_6px_20px_rgba(249,115,22,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#FB923C] hover:bg-[#F97316]/28 hover:text-[#F8FAFC]"
        >
          {copiedLink ? (
            <>
              <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
              <span className="text-[#34D399]">Enlace copiado</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Compartir escenario</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#10B981]/55 bg-[#10B981]/16 px-5 py-2.5 font-mono text-xs font-bold text-[#34D399] shadow-[0_6px_20px_rgba(16,185,129,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#34D399] hover:bg-[#10B981]/28 hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Restablecer</span>
        </button>
      </div>
    </div>
  );
}
