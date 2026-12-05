import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Check,
  Clock,
  CloudRain,
  Copy,
  Database,
  Droplets,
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
  SENSOR_PRESETS,
  type SensorFaultMode,
  type SensorReading,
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

  const [presetIndex, setPresetIndex] = useState(() => {
    const p = searchParams.get("preset");
    const idx = SENSOR_PRESETS.findIndex((item) => item.biomeType === p);
    return idx >= 0 ? idx : 0;
  });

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
      const pt = CAMPO_001_SERIES[campoIndex] ?? CAMPO_001_SERIES[0];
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
    return reading;
  }, [mode, campoIndex, reading]);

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
    setReading({ ...SENSOR_PRESETS[index] });
    triggerPulse();
  }

  function handleReset() {
    setMode("synthetic");
    setReading({ ...SENSOR_PRESETS[presetIndex] });
    triggerPulse();
  }

  function updateField<K extends keyof SensorReading>(
    key: K,
    value: SensorReading[K],
  ) {
    setMode("synthetic");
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

      {/* Selector de modo: Presets sintéticos + Reproducir CAMPO-001 real */}
      <div className="mt-5 flex flex-wrap gap-2">
        {SENSOR_PRESETS.map((preset, idx) => {
          const active = mode === "synthetic" && idx === presetIndex;
          return (
            <button
              key={preset.biomeType}
              type="button"
              onClick={() => handleSelectPreset(idx)}
              aria-pressed={active}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors ${
                active
                  ? "border-[#F97316] bg-[#F97316]/18 font-semibold text-[#F8FAFC]"
                  : "border-white/15 bg-[#0B1117]/80 text-[#CBD5E1] hover:border-[#FACC15]/50 hover:text-[#F8FAFC]"
              }`}
            >
              <Sun className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
              <span>{preset.stationId}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setMode("campo001");
            trackEvent("simulator_campo001_replay");
            triggerPulse();
          }}
          aria-pressed={mode === "campo001"}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-xs transition-colors ${
            mode === "campo001"
              ? "border-[#10B981] bg-[#10B981]/18 font-bold text-[#34D399]"
              : "border-[#10B981]/35 bg-[#0B1117]/80 text-[#34D399] hover:border-[#10B981]"
          }`}
        >
          <Database className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reproducir CAMPO-004 (Real)</span>
        </button>
      </div>

      {/* Barra de reproducción CAMPO-004 si está activo */}
      {mode === "campo001" && (
        <div className="mt-4 rounded-2xl border border-[#10B981]/35 bg-[#0B1117]/95 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="font-bold text-[#34D399]">
              REPRODUCCIÓN CAMPO-004 · Bloque{" "}
              {CAMPO_001_SERIES[campoIndex]?.t} (n=
              {CAMPO_001_SERIES[campoIndex]?.n})
            </span>
            <span className="text-[#CBD5E1]">
              {campoIndex + 1} / {CAMPO_001_SERIES.length} bloques de 2 h
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={CAMPO_001_SERIES.length - 1}
            step={1}
            value={campoIndex}
            onChange={(e) => {
              setCampoIndex(Number(e.target.value));
              triggerPulse();
            }}
            aria-label="Seleccionar bloque temporal de CAMPO-004 para reproducir en Mandarín"
            aria-valuetext={`Bloque ${CAMPO_001_SERIES[campoIndex]?.t}`}
            className="sensor-range mt-2"
          />
        </div>
      )}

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
