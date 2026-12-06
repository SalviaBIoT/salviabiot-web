import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  CloudRain,
  Copy,
  Database,
  Droplets,
  Mountain,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Thermometer,
  Wind,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CAMPAIGN_DATASETS } from "../../data/campaignSeries";
import { trackEvent } from "../../lib/analytics";
import {
  analyzeWithMandarin,
  buildPresetSeries,
  SENSOR_PRESETS,
  type SensorFaultMode,
  type SensorReading,
  type SimulatorSeriesPoint,
} from "../../lib/mandarinEngine";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { MandarinAvatar, type CharacterState } from "../salviabiot";

interface MandarinSimulatorProps {
  motionPaused: boolean;
}

const SEVERITY_STYLES = {
  optimal: "border-[#10B981]/35 bg-[#10B981]/12 text-[#34D399]",
  warning: "border-[#F97316]/45 bg-[#F97316]/15 text-[#FB923C]",
  critical: "border-rose-500/50 bg-rose-500/15 text-rose-300",
  info: "border-[#FACC15]/35 bg-[#FACC15]/12 text-[#FACC15]",
} as const;

const OVERALL_BADGE_STYLES = {
  optimal: "border-[#10B981]/45 bg-[#10B981]/15 text-[#34D399]",
  warning: "border-[#F97316]/50 bg-[#F97316]/15 text-[#FB923C]",
  critical: "border-rose-500/55 bg-rose-500/18 text-rose-300",
} as const;

export function MandarinSimulator({ motionPaused }: MandarinSimulatorProps) {
  const theme = useSiteTheme();
  const [searchParams] = useSearchParams();
  const initialReplay = searchParams.get("modo") === "campo001";

  const [mode, setMode] = useState<"campo" | "manual">(
    initialReplay ? "campo" : "campo",
  );
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("campo-002-jul");
  const [blockIndex, setBlockIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [manualOverride, setManualOverride] = useState<Partial<SensorReading> | null>(null);
  const [hiddenVars, setHiddenVars] = useState<Record<string, boolean>>({});

  const toggleChartVar = (key: string) => {
    setHiddenVars((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [presetIndex, setPresetIndex] = useState(() => {
    const p = searchParams.get("preset");
    const idx = SENSOR_PRESETS.findIndex((item) => item.biomeType === p);
    return idx >= 0 ? idx : 0;
  });
  const [customAltitude, setCustomAltitude] = useState<string>("1620");
  const [showAltitudeInput, setShowAltitudeInput] = useState<boolean>(false);
  const [manualOffsets, setManualOffsets] = useState<{
    soilMoisturePct?: number;
    airTempC?: number;
    relHumidityPct?: number;
    batteryV?: number;
  }>({});

  const activeCampaign = useMemo(
    () =>
      CAMPAIGN_DATASETS.find((c) => c.id === selectedCampaignId) ??
      CAMPAIGN_DATASETS[CAMPAIGN_DATASETS.length - 1],
    [selectedCampaignId],
  );

  const baseSeries: SimulatorSeriesPoint[] = useMemo(() => {
    if (mode === "campo") {
      return activeCampaign.series.map((pt) => {
        const hourStr = pt.t.split(" ")[1]?.split(":")[0] ?? "12";
        return {
          t: pt.t,
          sueloA: pt.sueloA,
          sueloB: pt.sueloB,
          tempAire: pt.tempAire,
          tempRaiz: pt.tempRaiz,
          humAire: pt.humAire,
          vpd: pt.vpd,
          presion: pt.presion,
          batteryV: 4.1,
          hourOfDay: Number.parseInt(hourStr, 10) || 12,
        };
      });
    }
    return buildPresetSeries(SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0]);
  }, [mode, activeCampaign, presetIndex]);

  const activeSeries: SimulatorSeriesPoint[] = useMemo(() => {
    if (
      manualOffsets.soilMoisturePct === undefined &&
      manualOffsets.airTempC === undefined &&
      manualOffsets.relHumidityPct === undefined &&
      manualOffsets.batteryV === undefined
    ) {
      return baseSeries;
    }
    return baseSeries.map((pt) => {
      const nextSoil = Math.max(0, Math.min(100, Math.round(pt.sueloA + (manualOffsets.soilMoisturePct ?? 0))));
      const nextTemp = Math.max(0, Math.min(46, Number((pt.tempAire + (manualOffsets.airTempC ?? 0)).toFixed(1))));
      const nextRh = Math.max(15, Math.min(100, Math.round(pt.humAire + (manualOffsets.relHumidityPct ?? 0))));
      const nextBatt = Math.max(3.2, Math.min(4.2, Number((pt.batteryV + (manualOffsets.batteryV ?? 0)).toFixed(2))));
      const svp = 0.61078 * Math.exp((17.27 * nextTemp) / (nextTemp + 237.3));
      const nextVpd = Number(Math.max(0, svp * (1 - nextRh / 100)).toFixed(2));
      return {
        ...pt,
        sueloA: nextSoil,
        tempAire: nextTemp,
        humAire: nextRh,
        batteryV: nextBatt,
        vpd:
          manualOffsets.airTempC !== undefined ||
          manualOffsets.relHumidityPct !== undefined
            ? nextVpd
            : pt.vpd,
      };
    });
  }, [baseSeries, manualOffsets]);

  const [stepBlocks, setStepBlocks] = useState<number>(1);
  const safeBlockIndex = Math.min(blockIndex, Math.max(activeSeries.length - 1, 0));

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setManualOverride((prev) =>
        prev
          ? {
              rainForecast: prev.rainForecast,
              sensorFault: prev.sensorFault,
            }
          : null,
      );
      setBlockIndex((prev) => (prev + stepBlocks) % activeSeries.length);
    }, 380);
    return () => window.clearInterval(id);
  }, [isPlaying, activeSeries.length, stepBlocks]);

  const [reading, setReading] = useState<SensorReading>(() => {
    const base = SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0];
    const soil = Number(searchParams.get("soil"));
    const temp = Number(searchParams.get("temp"));
    const rh = Number(searchParams.get("rh"));
    const batt = Number(searchParams.get("batt"));
    return {
      ...base,
      soilMoisturePct: Number.isFinite(soil) && soil > 0 ? soil : base.soilMoisturePct,
      airTempC: Number.isFinite(temp) && temp > 0 ? temp : base.airTempC,
      relHumidityPct: Number.isFinite(rh) && rh >= 15 ? rh : base.relHumidityPct,
      batteryV: Number.isFinite(batt) && batt >= 3.2 ? batt : base.batteryV,
    };
  });

  const [analyzing, setAnalyzing] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [packetOpen, setPacketOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speakTimerRef = useRef<number | null>(null);

  const effectiveReading: SensorReading = useMemo(() => {
    const pt = activeSeries[safeBlockIndex] ?? activeSeries[0];
    if (mode === "campo" && pt) {
      return {
        biomeType: "cafe",
        stationId: `TRB-MYU-KTR-01 · ${activeCampaign.code} Real`,
        biomeLabel: "Pereira · Eje Cafetero (~1.395 m s. n. m.)",
        soilMoisturePct: Math.round(pt.sueloA),
        airTempC: pt.tempAire,
        relHumidityPct: Math.round(pt.humAire),
        batteryV: pt.batteryV,
        hourOfDay: manualOverride?.hourOfDay ?? pt.hourOfDay,
        rainForecast: manualOverride?.rainForecast ?? false,
        sensorFault: manualOverride?.sensorFault ?? "none",
      };
    }
    const base = SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0];
    const altLabel =
      showAltitudeInput && customAltitude.trim()
        ? `${base.biomeLabel.split("·")[0]?.trim() ?? "Manual"} · ${customAltitude.trim()} m s. n. m.`
        : base.biomeLabel;
    if (pt) {
      return {
        ...base,
        biomeLabel: altLabel,
        soilMoisturePct: pt.sueloA,
        airTempC: pt.tempAire,
        relHumidityPct: pt.humAire,
        batteryV: pt.batteryV,
        hourOfDay: manualOverride?.hourOfDay ?? pt.hourOfDay,
        sensorFault: manualOverride?.sensorFault ?? reading.sensorFault ?? "none",
        rainForecast: manualOverride?.rainForecast ?? reading.rainForecast,
      };
    }
    return {
      ...reading,
      ...manualOverride,
      biomeLabel: altLabel,
    };
  }, [mode, activeSeries, safeBlockIndex, activeCampaign.code, manualOverride, presetIndex, customAltitude, showAltitudeInput, reading]);

  const diagnosis = useMemo(
    () => analyzeWithMandarin(effectiveReading),
    [effectiveReading],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  function triggerPulse() {
    setAnalyzing(true);
    setSpeaking(false);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setAnalyzing(false);
      setSpeaking(true);
      speakTimerRef.current = window.setTimeout(() => {
        setSpeaking(false);
      }, 1800);
    }, 650);
  }

  function handleSelectPreset(index: number) {
    setMode("manual");
    setPresetIndex(index);
    setBlockIndex(0);
    setManualOverride(null);
    setManualOffsets({});
    setIsPlaying(false);
    const preset = SENSOR_PRESETS[index] ?? SENSOR_PRESETS[0];
    const altMatch = preset.biomeLabel.match(/(\d[\d.]*)\s*m/);
    if (altMatch?.[1]) setCustomAltitude(altMatch[1].replace(/\./g, ""));
    setReading({ ...preset });
    triggerPulse();
  }

  function handleReset() {
    setBlockIndex(0);
    setManualOverride(null);
    setManualOffsets({});
    setIsPlaying(false);
    setReading({ ...SENSOR_PRESETS[presetIndex] });
    triggerPulse();
  }

  function updateField<K extends keyof SensorReading>(
    key: K,
    value: SensorReading[K],
  ) {
    setIsPlaying(false);
    const basePt = baseSeries[safeBlockIndex];
    if (key === "soilMoisturePct" && basePt) {
      setManualOffsets((prev) => ({ ...prev, soilMoisturePct: Number(value) - basePt.sueloA }));
    } else if (key === "airTempC" && basePt) {
      setManualOffsets((prev) => ({ ...prev, airTempC: Number(value) - basePt.tempAire }));
    } else if (key === "relHumidityPct" && basePt) {
      setManualOffsets((prev) => ({ ...prev, relHumidityPct: Number(value) - basePt.humAire }));
    } else if (key === "batteryV" && basePt) {
      setManualOffsets((prev) => ({ ...prev, batteryV: Number(value) - basePt.batteryV }));
    }
    setManualOverride((prev) => ({ ...(prev ?? {}), [key]: value }));
    if (mode === "manual") {
      setReading((prev) => ({ ...prev, [key]: value }));
    }
    triggerPulse();
  }

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(diagnosis.jsonPacket);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  }

  async function handleShareScenario() {
    const params = new URLSearchParams({
      preset: effectiveReading.biomeType,
      soil: String(effectiveReading.soilMoisturePct),
      temp: String(effectiveReading.airTempC),
      rh: String(effectiveReading.relHumidityPct),
      batt: String(effectiveReading.batteryV),
    });
    const url = `${window.location.origin}/simulador?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  }

  const avatarState: CharacterState = analyzing
    ? "listening"
    : speaking || isPlaying
      ? "speaking"
      : diagnosis.overallSeverity === "optimal"
        ? "happy"
        : "idle";

  return (
    <div
      id="mandarin-live-lab"
      className="bio-panel-mandarin mt-4 rounded-3xl p-5 sm:p-6"
    >
      {/* Cabecera interactiva */}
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
                  OVERALL_BADGE_STYLES[diagnosis.overallSeverity]
                }`}
              >
                {diagnosis.overallStatus}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#F8FAFC] sm:text-3xl">
              De <span className="text-[#34D399]">Sensores</span> a{" "}
              <span className="text-[#FACC15]">Decisiones</span>
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#CBD5E1]">
              {mode === "campo"
                ? `Reproduciendo ${activeCampaign.code} (${activeCampaign.windowLabel}) · Puedes alterar cualquier sensor en vivo.`
                : `Simulador manual (${effectiveReading.biomeLabel}): ajusta altitud, sensores o reproduce el ciclo diurno.`}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center justify-start gap-3 lg:w-auto lg:justify-end">
          <button
            type="button"
            onClick={handleShareScenario}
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
            onClick={handleReset}
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-[#10B981]/55 bg-[#10B981]/16 px-5 py-2.5 font-mono text-xs font-bold text-[#34D399] shadow-[0_6px_20px_rgba(16,185,129,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#34D399] hover:bg-[#10B981]/28 hover:text-[#F8FAFC]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Restablecer</span>
          </button>
        </div>
      </div>

      {/* Selector principal: Simulador Manual destacado a la izquierda + CAMPO-002 + Otras validaciones */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("manual");
              setBlockIndex(0);
              setManualOverride(null);
              setManualOffsets({});
              setIsPlaying(false);
              triggerPulse();
            }}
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
            onClick={() => {
              setMode("campo");
              setSelectedCampaignId("campo-002-jul");
              setBlockIndex(0);
              setManualOverride(null);
              setManualOffsets({});
              trackEvent("simulator_campo_replay", { code: "CAMPO-002" });
              triggerPulse();
            }}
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
                if (!e.target.value) return;
                setMode("campo");
                setSelectedCampaignId(e.target.value);
                setBlockIndex(0);
                setManualOverride(null);
                setManualOffsets({});
                trackEvent("simulator_campo_replay", { id: e.target.value });
                triggerPulse();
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

        {(manualOverride ||
          manualOffsets.soilMoisturePct !== undefined ||
          manualOffsets.airTempC !== undefined ||
          manualOffsets.relHumidityPct !== undefined ||
          manualOffsets.batteryV !== undefined) && (
          <button
            type="button"
            onClick={() => {
              setManualOverride(null);
              setManualOffsets({});
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[#FACC15]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quitar alteración manual</span>
          </button>
        )}
      </div>

      {/* Controles centrados de Simulador Manual (3 Pisos Térmicos + Altitud opcional desplegable) */}
      {mode === "manual" && (
        <div className="mt-3 grid gap-2.5 rounded-2xl border border-[#F97316]/30 bg-[#0B1117]/90 p-3 sm:grid-cols-4 sm:items-center">
          {SENSOR_PRESETS.map((preset, idx) => (
            <button
              key={preset.biomeType}
              type="button"
              onClick={() => handleSelectPreset(idx)}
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
              onClick={() => setShowAltitudeInput(true)}
              aria-expanded={false}
              className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111922] px-3 py-2 font-mono text-xs text-[#FACC15] transition-colors hover:border-[#FACC15]/55 hover:bg-[#FACC15]/10"
            >
              <Mountain className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Altitud opcional</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <div className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#FACC15]/45 bg-[#111922] px-3 py-1.5">
              <label htmlFor="manual-altitude" className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#FACC15]">
                <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Alt (m):</span>
              </label>
              <input
                id="manual-altitude"
                type="text"
                inputMode="numeric"
                value={customAltitude}
                onChange={(e) => {
                  const digits = e.target.value.replace(/[^\d]/g, "");
                  setCustomAltitude(digits);
                  const alt = Number.parseInt(digits, 10);
                  if (Number.isFinite(alt) && alt > 0) {
                    const targetBiome =
                      alt >= 2200 ? "paramo" : alt >= 1100 ? "cafe" : "sequia";
                    const nextIdx = SENSOR_PRESETS.findIndex(
                      (p) => p.biomeType === targetBiome,
                    );
                    if (nextIdx >= 0 && nextIdx !== presetIndex) {
                      setPresetIndex(nextIdx);
                      setManualOverride(null);
                      setManualOffsets({});
                      setReading({ ...SENSOR_PRESETS[nextIdx] });
                      triggerPulse();
                    }
                  }
                }}
                className="w-16 bg-transparent text-center font-mono text-xs font-bold text-[#F8FAFC] outline-none"
              />
              <button
                type="button"
                aria-label="Ocultar entrada de altitud"
                onClick={() => setShowAltitudeInput(false)}
                className="inline-flex min-h-[44px] min-w-[28px] cursor-pointer items-center justify-center text-[#94A3B8] hover:text-[#FACC15]"
              >
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Reproductor compacto + Gráfica Sintetizada Multi-Variable (Escala Unificada 0–100 %) */}
      <div className="mt-3 rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/95 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setManualOverride(null);
                setIsPlaying((prev) => !prev);
              }}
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
                onChange={(e) => setStepBlocks(Number(e.target.value))}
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
                {mode === "campo" ? activeCampaign.code : "Simulación 24 h"}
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
              onChange={(e) => {
                setIsPlaying(false);
                setBlockIndex(Number(e.target.value));
                triggerPulse();
              }}
              aria-label="Seleccionar bloque temporal para reproducir en Mandarín"
              aria-valuetext={`Bloque ${activeSeries[safeBlockIndex]?.t}`}
              className="sensor-range flex-1"
            />
          </div>
        </div>

        {/* Gráfica Sintetizada Multi-Variable en Escala Normalizada (0–100 %) */}
        {(() => {
          const curves: {
            key: "sueloA" | "sueloB" | "tempAire" | "tempRaiz" | "humAire" | "vpd";
            label: string;
            unit: string;
            color: string;
          }[] = [
            { key: "sueloA", label: "Suelo A", unit: "%", color: "#D4955E" },
            ...(mode === "campo"
              ? [{ key: "sueloB" as const, label: "Suelo B", unit: "%", color: "#C084FC" }]
              : []),
            { key: "tempAire", label: "T. Aire", unit: "°C", color: "#FB7185" },
            ...(mode === "campo"
              ? [{ key: "tempRaiz" as const, label: "T. Raíz", unit: "°C", color: "#34D399" }]
              : []),
            { key: "humAire", label: "HR", unit: "%", color: "#38BDF8" },
            { key: "vpd", label: "VPD", unit: "kPa", color: "#FACC15" },
          ];
          const W = 760;
          const H = 120;
          const PX = 10;
          const PY = 10;
          const cursorX =
            activeSeries.length <= 1
              ? W / 2
              : PX + (safeBlockIndex / (activeSeries.length - 1)) * (W - PX * 2);

          const renderedCurves = curves.map((c) => {
            const vals = activeSeries.map((pt) => Number(pt[c.key] ?? 0));
            const bounds: Record<typeof c.key, [number, number]> = {
              sueloA: [0, 100],
              sueloB: [0, 100],
              tempAire: [0, 45],
              tempRaiz: [0, 45],
              humAire: [15, 100],
              vpd: [0, 3.5],
            };
            const [minV, maxV] = bounds[c.key];
            const span = maxV - minV || 1;
            const d = vals
              .map((v, i) => {
                const x =
                  activeSeries.length <= 1
                    ? W / 2
                    : PX + (i / (activeSeries.length - 1)) * (W - PX * 2);
                const norm = Math.max(0, Math.min(1, (v - minV) / span));
                const y = PY + (1 - norm) * (H - PY * 2);
                return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
              })
              .join(" ");
            const curVal = vals[safeBlockIndex] ?? vals[0] ?? 0;
            const curNorm = Math.max(0, Math.min(1, (curVal - minV) / span));
            const curY = PY + (1 - curNorm) * (H - PY * 2);
            const visible = !hiddenVars[c.key];
            return { ...c, d, curVal, curY, visible };
          });

          return (
            <div className="mt-2.5 border-t border-white/[0.08] pt-2.5">
              <div className="mb-1.5 flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span>Mostrar / ocultar variables en gráfica:</span>
                </span>
              </div>
              <div
                className={`mb-2 grid grid-cols-2 gap-1.5 font-mono text-xs sm:grid-cols-3 ${
                  renderedCurves.length > 4 ? "lg:grid-cols-6" : "lg:grid-cols-4"
                }`}
              >
                {renderedCurves.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    aria-pressed={c.visible}
                    onClick={() => toggleChartVar(c.key)}
                    className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1 transition-all ${
                      c.visible
                        ? "border-white/15 bg-[#111922] text-[#CBD5E1]"
                        : "border-white/[0.06] bg-[#0B1117]/60 text-[#64748B] opacity-55 line-through"
                    }`}
                  >
                    <span
                      className="inline-block h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: c.color }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{c.label}:</span>
                    <strong className={`shrink-0 ${c.visible ? "text-[#F8FAFC]" : "text-[#64748B]"}`}>
                      {c.curVal.toLocaleString("es-CO", { maximumFractionDigits: 1 })} {c.unit}
                    </strong>
                  </button>
                ))}
              </div>

              <div className="keep-dark overflow-hidden rounded-xl border border-white/[0.08] bg-[#090E14] p-1.5">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  role="img"
                  aria-label={`Gráfica sintetizada de comportamiento multi-variable en ${activeSeries.length} bloques`}
                  className="h-28 w-full select-none"
                >
                  {renderedCurves
                    .filter((c) => c.visible)
                    .map((c) => (
                      <path key={c.key} d={c.d} fill="none" stroke={c.color} strokeWidth="2.2" strokeOpacity="0.92" />
                    ))}
                  <line
                    x1={cursorX}
                    y1={PY}
                    x2={cursorX}
                    y2={H - PY}
                    stroke="#F8FAFC"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {renderedCurves
                    .filter((c) => c.visible)
                    .map((c) => (
                      <circle key={`dot-${c.key}`} cx={cursorX} cy={c.curY} r="3.5" fill={c.color} stroke="#090E14" strokeWidth="1" />
                    ))}
                </svg>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Panel interactivo en 2 columnas: Izquierda (Acción por Contexto + Sensores) · Derecha (Diagnóstico + 3 Gajos + Paquete + CTA) */}
      <div className="mt-4 grid items-stretch gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* 1. Acción por Contexto arriba */}
          <div className="bio-panel-earth flex flex-col justify-between rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#D4955E]">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ACCIÓN POR CONTEXTO &middot; {diagnosis.irrigation.contextLabel}</span>
              </span>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-xs font-bold tracking-wider uppercase ${
                  SEVERITY_STYLES[diagnosis.irrigation.severity]
                }`}
              >
                {diagnosis.irrigation.mode}
              </span>
            </div>

            <p className="mt-2.5 font-display text-base font-bold text-[#F8FAFC]">
              {diagnosis.irrigation.actionSummary}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[#FACC15]">
                <Clock className="h-3.5 w-3.5 text-[#AD703B]" aria-hidden="true" />
                <span>{diagnosis.irrigation.windowLabel}</span>
              </span>
              <span className="text-[#CBD5E1]">{diagnosis.irrigation.note}</span>
            </div>
          </div>

          {/* 2. Controles de sensores debajo (con Lluvia prevista y Falla integrados) */}
          <div className="flex-1 rounded-2xl border border-[#F97316]/25 bg-[#0B1117]/92 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-2.5 font-mono text-xs text-[#FB923C]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {mode === "campo"
                  ? manualOverride
                    ? `${activeCampaign.code} (ALTERADO)`
                    : "LECTURA REAL INYECTADA"
                  : "INYECTAR LECTURAS DE SENSORES"}
              </span>
              <span className="text-[#94A3B8]">
                {mode === "campo" ? activeCampaign.code : "MANUAL"}
              </span>
            </div>

            <div className="space-y-4">
              {/* Saturación relativa del suelo */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label
                    htmlFor="sensor-soil"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]"
                  >
                    <Droplets
                      className="h-3.5 w-3.5 text-[#10B981]"
                      aria-hidden="true"
                    />
                    Saturación relativa del suelo
                  </label>
                  <span className="tabular-nums font-mono font-bold text-[#34D399]">
                    {effectiveReading.soilMoisturePct} %
                  </span>
                </div>
                <input
                  id="sensor-soil"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={effectiveReading.soilMoisturePct}
                  aria-valuetext={`${effectiveReading.soilMoisturePct} por ciento de saturación relativa`}
                  onChange={(e) =>
                    updateField("soilMoisturePct", Number(e.target.value))
                  }
                  className="sensor-range"
                />
              </div>

              {/* Temperatura del aire */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label
                    htmlFor="sensor-temp"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]"
                  >
                    <Thermometer
                      className="h-3.5 w-3.5 text-[#FB923C]"
                      aria-hidden="true"
                    />
                    Temperatura del aire
                  </label>
                  <span className="tabular-nums font-mono font-bold text-[#FB923C]">
                    {effectiveReading.airTempC.toLocaleString("es-CO", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{" "}
                  °C
                  </span>
                </div>
                <input
                  id="sensor-temp"
                  type="range"
                  min={0}
                  max={46}
                  step={0.5}
                  value={effectiveReading.airTempC}
                  aria-valuetext={`${effectiveReading.airTempC.toFixed(1)} grados Celsius`}
                  onChange={(e) =>
                    updateField("airTempC", Number(e.target.value))
                  }
                  className="sensor-range"
                />
              </div>

              {/* Humedad relativa */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label
                    htmlFor="sensor-rh"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]"
                  >
                    <Wind
                      className="h-3.5 w-3.5 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    Humedad del aire
                  </label>
                  <span className="tabular-nums font-mono font-bold text-[#38BDF8]">
                    {effectiveReading.relHumidityPct} %
                  </span>
                </div>
                <input
                  id="sensor-rh"
                  type="range"
                  min={15}
                  max={100}
                  step={1}
                  value={effectiveReading.relHumidityPct}
                  aria-valuetext={`${effectiveReading.relHumidityPct} por ciento de humedad relativa`}
                  onChange={(e) =>
                    updateField("relHumidityPct", Number(e.target.value))
                  }
                  className="sensor-range"
                />
              </div>

              {/* Batería */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <label
                    htmlFor="sensor-batt"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]"
                  >
                    <BatteryCharging
                      className="h-3.5 w-3.5 text-[#FACC15]"
                      aria-hidden="true"
                    />
                    Batería simulada (perfil INTI)
                  </label>
                  <span className="tabular-nums font-mono font-bold text-[#FACC15]">
                    {effectiveReading.batteryV.toLocaleString("es-CO", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{" "}
                  V
                  </span>
                </div>
                <input
                  id="sensor-batt"
                  type="range"
                  min={3.2}
                  max={4.2}
                  step={0.02}
                  value={effectiveReading.batteryV}
                  aria-valuetext={`${effectiveReading.batteryV.toFixed(2)} voltios`}
                  onChange={(e) =>
                    updateField("batteryV", Number(e.target.value))
                  }
                  className="sensor-range"
                />
              </div>

              {/* Hora del día */}
              <div className="border-t border-white/[0.08] pt-3">
                <label
                  htmlFor="sensor-hour"
                  className="block font-mono text-xs text-[#CBD5E1]"
                >
                  Hora del día ({effectiveReading.hourOfDay ?? 14}:00)
                </label>
                <input
                  id="sensor-hour"
                  type="range"
                  min={0}
                  max={23}
                  step={1}
                  value={effectiveReading.hourOfDay ?? 14}
                  onChange={(e) =>
                    updateField("hourOfDay", Number(e.target.value))
                  }
                  className="sensor-range mt-1.5"
                />
              </div>

              {/* Simular lluvia prevista + Inyectar falla en 2 filas dentro del panel de sensores */}
              <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-3.5">
                <label className="flex min-h-[52px] cursor-pointer items-start gap-3 rounded-xl border border-[#38BDF8]/25 bg-[#111922]/90 px-3.5 py-2.5 transition-colors hover:border-[#38BDF8]/55">
                  <input
                    type="checkbox"
                    checked={Boolean(effectiveReading.rainForecast)}
                    onChange={(e) =>
                      updateField("rainForecast", e.target.checked)
                    }
                    className="mt-1 h-4 w-4 shrink-0 accent-[#38BDF8]"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#F8FAFC]">
                      <CloudRain className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                      <span>Simular lluvia prevista</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-[#94A3B8]">
                      Pospone el riego preventivo ante pronóstico próximo de precipitación.
                    </span>
                  </div>
                </label>

                <div className="flex flex-col gap-2 rounded-xl border border-amber-400/25 bg-[#111922]/90 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="sensor-fault"
                      className="block font-mono text-xs font-bold text-[#F8FAFC]"
                    >
                      Inyectar falla de sensor
                    </label>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      Prueba tolerancia ante sonda congelada o desconectada.
                    </p>
                  </div>
                  <select
                    id="sensor-fault"
                    value={effectiveReading.sensorFault ?? "none"}
                    onChange={(e) =>
                      updateField(
                        "sensorFault",
                        e.target.value as SensorFaultMode,
                      )
                    }
                    className="min-h-[44px] w-full shrink-0 rounded-xl border border-white/15 bg-[#0B1117] px-3 font-mono text-xs text-[#F8FAFC] sm:w-52"
                  >
                    <option value="none">Falla: Ninguna</option>
                    <option value="frozen">Falla: Sonda congelada</option>
                    <option value="offline">Falla: Sensor desconectado</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: Diagnóstico + 3 Gajos + Paquete SalviaBIoT/v1 + CTA */}
        <div
          aria-live="polite"
          className="flex flex-col gap-4 lg:col-span-7"
        >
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

          {/* Paquete esquema salviabiot/v1 centrado entre los gajos y el CTA inferior (oculto por defecto, no imprimible) */}
          <div className="no-print my-auto rounded-2xl border border-[#10B981]/25 bg-[#0B1117]/92 px-4 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#34D399]">
              <button
                type="button"
                aria-expanded={packetOpen}
                onClick={() => setPacketOpen((prev) => !prev)}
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
                onClick={handleCopyJson}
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

          {/* CTA Contextual hacia Pilotos (alineado al fondo de la columna) */}
          <div className="surface-gradient-card flex flex-col justify-between gap-3 rounded-2xl border border-[#10B981]/45 bg-[linear-gradient(125deg,rgba(16,185,129,0.16)_0%,rgba(17,25,34,0.92)_100%)] px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-sm font-bold text-[#F8FAFC]">
                ¿Quieres validar estas alertas en tu predio con un nodo real?
              </p>
              <p className="mt-0.5 text-xs text-[#CBD5E1]">
                Postúlate a Finca Zero (45–60 días) o solicita diagnóstico técnico en sitio.
              </p>
            </div>
            <Link
              to={`/pilotos?estacion=trb&tipo=${encodeURIComponent(
                effectiveReading.biomeType === "paramo"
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
      </div>
    </div>
  );
}
