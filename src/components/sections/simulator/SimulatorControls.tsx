import {
  ChevronDown,
  ChevronUp,
  Database,
  Mountain,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { CAMPAIGN_DATASETS } from "../../../data/campaignSeries";
import {
  SENSOR_PRESETS,
  type SimulatorSeriesPoint,
} from "../../../lib/mandarinEngine";
import { SimulatorChart } from "./SimulatorChart";

interface SimulatorControlsProps {
  mode: "campo" | "manual";
  selectedCampaignId: string;
  campaignCode: string;
  presetIndex: number;
  customAltitude: string;
  showAltitudeInput: boolean;
  hasManualAlteration: boolean;
  isPlaying: boolean;
  stepBlocks: number;
  safeBlockIndex: number;
  activeSeries: SimulatorSeriesPoint[];
  hiddenVars: Record<string, boolean>;
  onSwitchToManual: () => void;
  onSelectCampaign: (campaignId: string, trackCode?: string) => void;
  onClearManualAlteration: () => void;
  onSelectPreset: (index: number) => void;
  onShowAltitudeInput: (show: boolean) => void;
  onChangeAltitude: (rawValue: string) => void;
  onTogglePlay: () => void;
  onChangeStepBlocks: (blocks: number) => void;
  onChangeBlockIndex: (idx: number) => void;
  onToggleChartVar: (key: string) => void;
}

/**
 * Controles de modo (Campo vs Manual), presets de bioma y reproductor diurno.
 */
export function SimulatorControls({
  mode,
  selectedCampaignId,
  campaignCode,
  presetIndex,
  customAltitude,
  showAltitudeInput,
  hasManualAlteration,
  isPlaying,
  stepBlocks,
  safeBlockIndex,
  activeSeries,
  hiddenVars,
  onSwitchToManual,
  onSelectCampaign,
  onClearManualAlteration,
  onSelectPreset,
  onShowAltitudeInput,
  onChangeAltitude,
  onTogglePlay,
  onChangeStepBlocks,
  onChangeBlockIndex,
  onToggleChartVar,
}: SimulatorControlsProps) {
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSwitchToManual}
            aria-pressed={mode === "manual"}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-bold transition-all ${
              mode === "manual"
                ? "border-[#F97316] bg-[linear-gradient(125deg,rgba(249,115,22,0.28)_0%,rgba(250,204,21,0.14)_100%)] text-[#F8FAFC] shadow-[0_0_20px_rgba(249,115,22,0.22)]"
                : "border-[#F97316]/45 bg-[#111922] text-[#FB923C] hover:border-[#F97316] hover:bg-[#F97316]/12"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Simulador Manual</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCampaign("campo-002-jul", "CAMPO-002")}
            aria-pressed={mode === "campo" && selectedCampaignId === "campo-002-jul"}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors ${
              mode === "campo" && selectedCampaignId === "campo-002-jul"
                ? "border-[#10B981] bg-[#10B981]/18 font-bold text-[#34D399]"
                : "border-white/15 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-[#10B981]/60"
            }`}
          >
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>CAMPO-002 (Principal · 8,65 d)</span>
          </button>

          <div className="flex items-center gap-1.5">
            <label htmlFor="other-campaigns-select" className="sr-only">
              Otras validaciones en campo
            </label>
            <select
              id="other-campaigns-select"
              value={mode === "campo" ? selectedCampaignId : ""}
              onChange={(e) => {
                if (e.target.value) onSelectCampaign(e.target.value);
              }}
              className="min-h-[44px] cursor-pointer rounded-xl border border-white/15 bg-[#0B1117]/90 px-3 py-2 font-mono text-xs text-[#CBD5E1] hover:border-[#10B981]/60"
            >
              <option value="" disabled>
                Otras validaciones...
              </option>
              {[
                ...CAMPAIGN_DATASETS.filter((c) => c.id === "campo-002-jul"),
                ...CAMPAIGN_DATASETS.filter((c) => c.id !== "campo-002-jul"),
              ].map((camp) => (
                <option key={camp.id} value={camp.id}>
                  {camp.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasManualAlteration && (
          <button
            type="button"
            onClick={onClearManualAlteration}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[#FACC15]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quitar alteración manual</span>
          </button>
        )}
      </div>

      {mode === "manual" && (
        <div className="mt-3 grid gap-2.5 rounded-2xl border border-[#F97316]/30 bg-[#0B1117]/90 p-3 sm:grid-cols-4 sm:items-center">
          {SENSOR_PRESETS.map((preset, idx) => (
            <button
              key={preset.biomeType}
              type="button"
              onClick={() => onSelectPreset(idx)}
              aria-pressed={idx === presetIndex}
              className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center font-mono text-xs transition-colors ${
                idx === presetIndex
                  ? "border-[#F97316] bg-[#F97316]/18 font-bold text-[#F8FAFC]"
                  : "border-white/10 bg-[#111922] text-[#CBD5E1] hover:border-[#F97316]/45"
              }`}
            >
              {preset.stationId.split("·")[1]?.trim() ?? preset.stationId}
            </button>
          ))}
          {!showAltitudeInput ? (
            <button
              type="button"
              onClick={() => onShowAltitudeInput(true)}
              aria-expanded={false}
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111922] px-3 py-2 font-mono text-xs text-[#FACC15] transition-colors hover:border-[#FACC15]/55 hover:bg-[#FACC15]/10"
            >
              <Mountain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Altitud opcional</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <div className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#FACC15]/45 bg-[#111922] px-3 py-1.5">
              <label
                htmlFor="manual-altitude"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#FACC15]"
              >
                <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Alt (m):</span>
              </label>
              <input
                id="manual-altitude"
                type="text"
                inputMode="numeric"
                value={customAltitude}
                onChange={(e) => onChangeAltitude(e.target.value)}
                className="w-16 bg-transparent text-center font-mono text-xs font-bold text-[#F8FAFC] outline-none"
              />
              <button
                type="button"
                aria-label="Ocultar entrada de altitud"
                onClick={() => onShowAltitudeInput(false)}
                className="inline-flex min-h-[44px] min-w-[28px] cursor-pointer items-center justify-center text-[#94A3B8] hover:text-[#FACC15]"
              >
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      <div className="mt-3 rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/95 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex min-h-[44px] min-w-[132px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#10B981]/50 bg-[#10B981]/15 px-4 py-1.5 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/25"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Automático</span>
                </>
              )}
            </button>

            <div className="flex items-center">
              <label htmlFor="timeline-step" className="sr-only">
                Intervalo de avance automático
              </label>
              <select
                id="timeline-step"
                value={stepBlocks}
                onChange={(e) => onChangeStepBlocks(Number(e.target.value))}
                className="min-h-[44px] cursor-pointer rounded-xl border border-white/15 bg-[#111922] px-3 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#10B981]/50"
              >
                <option value={1}>Salto: 2 h</option>
                <option value={2}>Salto: 4 h</option>
                <option value={3}>Salto: 6 h</option>
                <option value={6}>Salto: 12 h</option>
                <option value={12}>Salto: 24 h (1 día)</option>
              </select>
            </div>

            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-[#111922]/85 px-3 py-1.5">
              <span className="font-bold text-[#F8FAFC]">
                {mode === "campo" ? campaignCode : "Simulación 24 h"}
              </span>
              <span className="text-[#64748B]" aria-hidden="true">
                &middot;
              </span>
              <span className="text-[#34D399]">
                {activeSeries[safeBlockIndex]?.t}
              </span>
              <span className="tabular-nums text-[#94A3B8]">
                ({safeBlockIndex + 1}/{activeSeries.length})
              </span>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111922]/75 px-3.5 py-1.5 lg:max-w-md">
            <span className="shrink-0 font-mono text-xs font-semibold text-[#CBD5E1]">
              Línea de tiempo
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(activeSeries.length - 1, 0)}
              step={1}
              value={safeBlockIndex}
              onChange={(e) => onChangeBlockIndex(Number(e.target.value))}
              aria-label="Seleccionar bloque temporal para reproducir en Mandarín"
              aria-valuetext={`Bloque ${activeSeries[safeBlockIndex]?.t}`}
              className="sensor-range flex-1"
            />
          </div>
        </div>

        <SimulatorChart
          mode={mode}
          activeSeries={activeSeries}
          safeBlockIndex={safeBlockIndex}
          hiddenVars={hiddenVars}
          onToggleChartVar={onToggleChartVar}
        />
      </div>
    </>
  );
}
