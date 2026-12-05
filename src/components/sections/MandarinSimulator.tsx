import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Check,
  Clock,
  CloudRain,
  Copy,
  Database,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  Thermometer,
  Wind,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CAMPO_001_SERIES } from "../../data/campo001Telemetry";
import { trackEvent } from "../../lib/analytics";
import {
  analyzeWithMandarin,
  buildPresetSeries,
  SENSOR_PRESETS,
  type SensorFaultMode,
  type SensorReading,
  type SimulatorSeriesPoint,
} from "../../lib/mandarinEngine";
import { MandarinAvatar } from "../common/MandarinAvatar";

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
  const [searchParams] = useSearchParams();
  const initialReplay = searchParams.get("modo") === "campo001";

  const [mode, setMode] = useState<"synthetic" | "campo001">(
    initialReplay ? "campo001" : "synthetic",
  );
  const [campoIndex, setCampoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [manualOverride, setManualOverride] = useState(false);
  const [chartVar, setChartVar] = useState<
    "sueloA" | "sueloB" | "tempAire" | "tempRaiz" | "humAire" | "vpd" | "presion" | "batteryV"
  >("sueloA");

  const [presetIndex, setPresetIndex] = useState(() => {
    const p = searchParams.get("preset");
    const idx = SENSOR_PRESETS.findIndex((item) => item.biomeType === p);
    return idx >= 0 ? idx : 0;
  });

  const activeSeries: SimulatorSeriesPoint[] = useMemo(() => {
    if (mode === "campo001") {
      return CAMPO_001_SERIES.map((pt) => {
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
  }, [mode, presetIndex]);

  const safeBlockIndex = Math.min(campoIndex, Math.max(activeSeries.length - 1, 0));

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setManualOverride(false);
      setCampoIndex((prev) => (prev + 1) % activeSeries.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, [isPlaying, activeSeries.length]);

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
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const timerRef = useRef<number | null>(null);

  const effectiveReading: SensorReading = useMemo(() => {
    if (mode === "campo001") {
      const pt = CAMPO_001_SERIES[safeBlockIndex] ?? CAMPO_001_SERIES[0];
      const hourStr = pt.t.split(" ")[1]?.split(":")[0] ?? "12";
      return {
        biomeType: "cafe",
        stationId: "TRB-MYU-KTR-01 · CAMPO-004 Real",
        biomeLabel: "Pereira · Eje Cafetero (~1.395 m s. n. m.)",
        soilMoisturePct: Math.round(pt.sueloA),
        airTempC: pt.tempAire,
        relHumidityPct: Math.round(pt.humAire),
        batteryV: 4.1, // Alimentación 5 V en CAMPO-004
        hourOfDay: Number.parseInt(hourStr, 10) || 12,
        rainForecast: false,
        sensorFault: "none",
      };
    }
    if (!manualOverride) {
      const pt = activeSeries[safeBlockIndex] ?? activeSeries[0];
      const base = SENSOR_PRESETS[presetIndex] ?? SENSOR_PRESETS[0];
      if (pt) {
        return {
          ...base,
          soilMoisturePct: pt.sueloA,
          airTempC: pt.tempAire,
          relHumidityPct: pt.humAire,
          batteryV: pt.batteryV,
          hourOfDay: pt.hourOfDay,
          sensorFault: reading.sensorFault ?? "none",
          rainForecast: reading.rainForecast,
        };
      }
    }
    return reading;
  }, [mode, safeBlockIndex, activeSeries, presetIndex, manualOverride, reading]);

  const diagnosis = useMemo(
    () => analyzeWithMandarin(effectiveReading),
    [effectiveReading],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function triggerPulse() {
    setAnalyzing(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setAnalyzing(false), 450);
  }

  function handleSelectPreset(index: number) {
    setMode("synthetic");
    setPresetIndex(index);
    setCampoIndex(0);
    setManualOverride(false);
    setIsPlaying(false);
    if (chartVar === "sueloB" || chartVar === "tempRaiz" || chartVar === "presion") {
      setChartVar("sueloA");
    }
    setReading({ ...SENSOR_PRESETS[index] });
    triggerPulse();
  }

  function handleReset() {
    setMode("synthetic");
    setCampoIndex(0);
    setManualOverride(false);
    setIsPlaying(false);
    setReading({ ...SENSOR_PRESETS[presetIndex] });
    triggerPulse();
  }

  function updateField<K extends keyof SensorReading>(
    key: K,
    value: SensorReading[K],
  ) {
    setMode("synthetic");
    setManualOverride(true);
    setIsPlaying(false);
    setReading((prev) => ({ ...prev, [key]: value }));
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

  const avatarState = analyzing
    ? "thinking"
    : diagnosis.overallSeverity === "optimal"
      ? "happy"
      : "idle";

  return (
    <div
      id="mandarin-live-lab"
      className="bio-panel-mandarin mt-6 rounded-3xl p-6 sm:p-8"
    >
      {/* Cabecera interactiva */}
      <div className="flex flex-col items-start justify-between gap-6 border-b border-[#F97316]/20 pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <MandarinAvatar
            size="md"
            state={avatarState}
            motionPaused={motionPaused}
          />

          <div>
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

            <h2 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
              De datos de sensores a gajos de decisión
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#CBD5E1]">
              {mode === "campo001"
                ? "Reproduciendo los 49 bloques reales (2 h) del despliegue CAMPO-004 (Nov 2026) sobre las reglas de Mandarín."
                : "Datos sintéticos de demostración: ajusta las variables para ver cómo Mandarín explica sus recomendaciones."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleShareScenario}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1117]/90 px-3.5 py-2 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#F97316]/60 hover:text-[#F8FAFC]"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                <span className="text-[#34D399]">Enlace copiado</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compartir escenario</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1117]/90 px-3.5 py-2 font-mono text-xs text-[#CBD5E1] transition-colors hover:border-[#10B981]/55 hover:text-[#34D399]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restablecer</span>
          </button>
        </div>
      </div>

      {/* Selector de modo: Presets con altitud + CAMPO-004 Real */}
      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SENSOR_PRESETS.map((preset, idx) => {
          const active = mode === "synthetic" && idx === presetIndex;
          return (
            <button
              key={preset.biomeType}
              type="button"
              onClick={() => handleSelectPreset(idx)}
              aria-pressed={active}
              className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3.5 py-2 text-left font-mono text-xs transition-colors ${
                active
                  ? "border-[#F97316] bg-[#F97316]/18 font-semibold text-[#F8FAFC]"
                  : "border-white/15 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-[#FACC15]/50 hover:text-[#F8FAFC]"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sun className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>{preset.stationId}</span>
              </span>
              <span className="mt-0.5 text-xs text-[#94A3B8]">
                {preset.biomeLabel}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setMode("campo001");
            setCampoIndex(0);
            setManualOverride(false);
            trackEvent("simulator_campo001_replay");
            triggerPulse();
          }}
          aria-pressed={mode === "campo001"}
          className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3.5 py-2 text-left font-mono text-xs transition-colors ${
            mode === "campo001"
              ? "border-[#10B981] bg-[#10B981]/18 font-bold text-[#34D399]"
              : "border-[#10B981]/35 bg-[#0B1117]/80 text-[#34D399] hover:border-[#10B981]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Reproducir CAMPO-004 (Real)</span>
          </span>
          <span className="mt-0.5 text-xs text-[#94A3B8]">
            Pereira · ~1.395 m s. n. m. (49 bloques)
          </span>
        </button>
      </div>

      {/* Reproductor automático/manual + Gráfica general de transición */}
      <div className="mt-4 rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/95 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs">
            <span className="font-bold text-[#34D399]">
              {mode === "campo001" ? "CAMPO-004 REAL" : "SIMULACIÓN DIURNA"} · Bloque{" "}
              {activeSeries[safeBlockIndex]?.t}
            </span>
            <span className="ml-2 text-[#CBD5E1]">
              ({safeBlockIndex + 1} / {activeSeries.length} bloques de 2 h)
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setManualOverride(false);
              setIsPlaying((prev) => !prev);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#10B981]/45 bg-[#10B981]/15 px-4 py-2 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/25"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pausar reproducción</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reproducir automático</span>
              </>
            )}
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={Math.max(activeSeries.length - 1, 0)}
          step={1}
          value={safeBlockIndex}
          onChange={(e) => {
            setIsPlaying(false);
            setManualOverride(false);
            setCampoIndex(Number(e.target.value));
            triggerPulse();
          }}
          aria-label="Seleccionar bloque temporal para reproducir en Mandarín"
          aria-valuetext={`Bloque ${activeSeries[safeBlockIndex]?.t}`}
          className="sensor-range mt-2"
        />

        {/* Selector de variable + Gráfica SVG de transición */}
        {(() => {
          const availableVars: {
            key: typeof chartVar;
            label: string;
            unit: string;
            color: string;
          }[] = [
            { key: "sueloA", label: "Suelo A", unit: "%", color: "#D4955E" },
            ...(mode === "campo001"
              ? [{ key: "sueloB" as const, label: "Suelo B", unit: "%", color: "#AD703B" }]
              : []),
            { key: "tempAire", label: "Temp. Aire", unit: "°C", color: "#FB923C" },
            ...(mode === "campo001"
              ? [{ key: "tempRaiz" as const, label: "Temp. Raíz", unit: "°C", color: "#10B981" }]
              : []),
            { key: "humAire", label: "HR Aire", unit: "%", color: "#FACC15" },
            { key: "vpd", label: "VPD", unit: "kPa", color: "#34D399" },
            ...(mode === "campo001"
              ? [{ key: "presion" as const, label: "Presión", unit: "hPa", color: "#38BDF8" }]
              : [{ key: "batteryV" as const, label: "Batería", unit: "V", color: "#38BDF8" }]),
          ];
          const activeVar = availableVars.find((v) => v.key === chartVar) ?? availableVars[0];
          const vals = activeSeries.map((pt) => Number(pt[activeVar.key] ?? 0));
          const rawMin = Math.min(...vals);
          const rawMax = Math.max(...vals);
          const pad = Math.max((rawMax - rawMin) * 0.15, activeVar.key === "vpd" ? 0.1 : 1);
          const minV = rawMin - pad;
          const maxV = rawMax + pad;
          const W = 760;
          const H = 136;
          const PX = 16;
          const PY = 14;
          const pts = vals.map((v, i) => {
            const x =
              activeSeries.length <= 1
                ? W / 2
                : PX + (i / (activeSeries.length - 1)) * (W - PX * 2);
            const y = PY + (1 - (v - minV) / (maxV - minV || 1)) * (H - PY * 2);
            return { x, y, v };
          });
          const pathD = pts
            .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(" ");
          const cur = pts[safeBlockIndex] ?? pts[0];

          return (
            <div className="mt-3 border-t border-white/[0.08] pt-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {availableVars.map((v) => (
                    <button
                      key={v.key}
                      type="button"
                      onClick={() => setChartVar(v.key)}
                      className={`min-h-[44px] cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                        activeVar.key === v.key
                          ? "border-[#10B981] bg-[#10B981]/15 font-bold text-[#F8FAFC]"
                          : "border-white/10 bg-[#111922] text-[#94A3B8] hover:text-[#F8FAFC]"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#CBD5E1]">
                  <Activity className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                  <span>
                    Actual:{" "}
                    <strong className="text-[#F8FAFC]">
                      {(cur?.v ?? 0).toLocaleString("es-CO", { maximumFractionDigits: 2 })}{" "}
                      {activeVar.unit}
                    </strong>{" "}
                    (Mín {rawMin.toLocaleString("es-CO", { maximumFractionDigits: 2 })} · Máx{" "}
                    {rawMax.toLocaleString("es-CO", { maximumFractionDigits: 2 })})
                  </span>
                </span>
              </div>

              <div className="keep-dark overflow-hidden rounded-xl border border-white/[0.08] bg-[#090E14] p-2">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  role="img"
                  aria-label={`Gráfica de transición de ${activeVar.label} en ${activeSeries.length} bloques`}
                  className="h-32 w-full select-none"
                >
                  <path d={pathD} fill="none" stroke={activeVar.color} strokeWidth="2.5" />
                  {cur && (
                    <>
                      <line
                        x1={cur.x}
                        y1={PY}
                        x2={cur.x}
                        y2={H - PY}
                        stroke="#FACC15"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <circle cx={cur.x} cy={cur.y} r="5" fill={activeVar.color} stroke="#F8FAFC" strokeWidth="2" />
                    </>
                  )}
                </svg>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Panel interactivo */}
      <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Controles de sensores */}
          <div className="rounded-2xl border border-[#F97316]/25 bg-[#0B1117]/92 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-2.5 font-mono text-xs text-[#FB923C]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {mode === "campo001"
                  ? "LECTURA REAL INYECTADA"
                  : "INYECTAR LECTURAS DE SENSORES"}
              </span>
              <span className="text-[#94A3B8]">
                {mode === "campo001" ? "CAMPO-004" : "SINTÉTICO"}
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

              {/* Controles de contexto: Hora, Lluvia e Inyección de Falla */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-3">
                <div>
                  <label
                    htmlFor="sensor-hour"
                    className="block font-mono text-xs text-[#CBD5E1]"
                  >
                    Hora ({effectiveReading.hourOfDay ?? 14}:00)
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

                <div>
                  <label
                    htmlFor="sensor-fault"
                    className="block font-mono text-xs text-[#CBD5E1]"
                  >
                    Inyectar falla
                  </label>
                  <select
                    id="sensor-fault"
                    value={effectiveReading.sensorFault ?? "none"}
                    onChange={(e) =>
                      updateField(
                        "sensorFault",
                        e.target.value as SensorFaultMode,
                      )
                    }
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#111922] px-2 font-mono text-xs text-[#F8FAFC]"
                  >
                    <option value="none">Sin falla</option>
                    <option value="frozen">Sonda congelada</option>
                    <option value="offline">Sensor desconectado</option>
                  </select>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111922]/80 px-3 py-2 text-xs text-[#CBD5E1]">
                <input
                  type="checkbox"
                  checked={Boolean(effectiveReading.rainForecast)}
                  onChange={(e) =>
                    updateField("rainForecast", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#38BDF8]"
                />
                <CloudRain
                  className="h-3.5 w-3.5 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>Simular lluvia prevista en las próximas horas</span>
              </label>
            </div>
          </div>

          {/* Paquete esquema salviabiot/v1 */}
          <div className="rounded-2xl border border-[#10B981]/25 bg-[#0B1117]/92 p-4">
            <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-xs text-[#34D399]">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                PAQUETE SALVIABIOT/V1
              </span>
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#CBD5E1] hover:text-[#34D399]"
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
            <pre className="tabular-nums overflow-x-auto font-mono text-xs leading-relaxed text-[#CBD5E1]">
              <code>{diagnosis.formattedPacket}</code>
            </pre>
          </div>

          {/* Recomendación de Riego */}
          <div className="bio-panel-earth flex-1 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#D4955E]">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                RECOMENDACIÓN DE RIEGO
              </span>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-xs font-bold tracking-wider uppercase ${
                  SEVERITY_STYLES[diagnosis.irrigation.severity]
                }`}
              >
                {diagnosis.irrigation.mode}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-center font-mono">
              <div className="rounded-lg border border-white/[0.08] bg-[#0B1117]/90 px-2 py-2">
                <span className="block text-xs text-[#94A3B8]">DURACIÓN</span>
                <strong className="tabular-nums text-sm text-[#F8FAFC]">
                  {diagnosis.irrigation.durationMin} min
                </strong>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#0B1117]/90 px-2 py-2">
                <span className="block text-xs text-[#94A3B8]">LÁMINA</span>
                <strong className="tabular-nums text-sm text-[#34D399]">
                  {diagnosis.irrigation.volumeLitersPerM2} L/m²
                </strong>
              </div>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#F8FAFC]">
              <Clock className="h-3.5 w-3.5 text-[#AD703B]" aria-hidden="true" />
              <span>Ventana: {diagnosis.irrigation.windowLabel}</span>
            </p>
            <p className="mt-1 font-mono text-xs text-[#FACC15]">
              Base: {diagnosis.irrigation.baselineComparison}
            </p>
            <p className="mt-1 text-xs text-[#CBD5E1]">
              {diagnosis.irrigation.note}
            </p>
          </div>
        </div>

        {/* Columna derecha: Diagnóstico + 3 Gajos */}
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
              className="flex-1 rounded-2xl border border-[#F97316]/25 bg-[#111922]/90 p-5 transition-colors"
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

          {/* CTA Contextual hacia Pilotos */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 px-5 py-4">
            <p className="text-xs text-[#F8FAFC]">
              ¿Quieres validar estas alertas en tu predio con un nodo real?
            </p>
            <Link
              to={`/pilotos?estacion=trb&tipo=${encodeURIComponent(
                effectiveReading.biomeType === "paramo"
                  ? "Conservación / Páramo"
                  : "Agricultura Regenerativa",
              )}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#10B981] px-4 py-2 font-mono text-xs font-bold text-[#04130D] transition-colors hover:bg-[#34D399]"
            >
              <span>Solicitar piloto TerraBit</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
