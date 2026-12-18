import {
  BatteryCharging,
  Clock,
  CloudRain,
  Droplets,
  SlidersHorizontal,
  Thermometer,
  Wind,
} from "lucide-react";
import type {
  MandarinDiagnosis,
  SensorFaultMode,
  SensorReading,
} from "../../../lib/mandarinEngine";

const SEVERITY_STYLES = {
  optimal: "border-[#10B981]/35 bg-[#10B981]/12 text-[#34D399]",
  warning: "border-[#F97316]/45 bg-[#F97316]/15 text-[#FB923C]",
  critical: "border-rose-500/50 bg-rose-500/15 text-rose-300",
  info: "border-[#FACC15]/35 bg-[#FACC15]/12 text-[#FACC15]",
} as const;

interface SimulatorSensorPanelProps {
  mode: "campo" | "manual";
  campaignCode: string;
  hasManualOverride: boolean;
  effectiveReading: SensorReading;
  irrigation: MandarinDiagnosis["irrigation"];
  onUpdateField: <K extends keyof SensorReading>(
    key: K,
    value: SensorReading[K],
  ) => void;
}

/**
 * Columna izquierda del simulador: acción por contexto y sliders de sensores.
 */
export function SimulatorSensorPanel({
  mode,
  campaignCode,
  hasManualOverride,
  effectiveReading,
  irrigation,
  onUpdateField,
}: SimulatorSensorPanelProps) {
  return (
    <div className="flex flex-col gap-4 lg:col-span-5">
      {/* 1. Acción por Contexto arriba */}
      <div className="bio-panel-earth flex flex-col justify-between rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#D4955E]">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ACCIÓN POR CONTEXTO &middot; {irrigation.contextLabel}</span>
          </span>
          <span
            className={`rounded border px-2 py-0.5 font-mono text-xs font-bold tracking-wider uppercase ${
              SEVERITY_STYLES[irrigation.severity]
            }`}
          >
            {irrigation.mode}
          </span>
        </div>

        <p className="mt-2.5 font-display text-base font-bold text-[#F8FAFC]">
          {irrigation.actionSummary}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-[#FACC15]">
            <Clock className="h-3.5 w-3.5 text-[#AD703B]" aria-hidden="true" />
            <span>{irrigation.windowLabel}</span>
          </span>
          <span className="text-[#CBD5E1]">{irrigation.note}</span>
        </div>
      </div>

      {/* 2. Controles de sensores debajo */}
      <div className="flex-1 rounded-2xl border border-[#F97316]/25 bg-[#0B1117]/92 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-2.5 font-mono text-xs text-[#FB923C]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            {mode === "campo"
              ? hasManualOverride
                ? `${campaignCode} (ALTERADO)`
                : "LECTURA REAL INYECTADA"
              : "INYECTAR LECTURAS DE SENSORES"}
          </span>
          <span className="text-[#94A3B8]">
            {mode === "campo" ? campaignCode : "MANUAL"}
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
                <Droplets className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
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
                onUpdateField("soilMoisturePct", Number(e.target.value))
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
                <Thermometer className="h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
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
              onChange={(e) => onUpdateField("airTempC", Number(e.target.value))}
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
                <Wind className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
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
                onUpdateField("relHumidityPct", Number(e.target.value))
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
                Batería simulada (valor ilustrativo, no medido)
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
              onChange={(e) => onUpdateField("batteryV", Number(e.target.value))}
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
              onChange={(e) => onUpdateField("hourOfDay", Number(e.target.value))}
              className="sensor-range mt-1.5"
            />
          </div>

          {/* Simular lluvia prevista + Inyectar falla */}
          <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-3.5">
            <label className="flex min-h-[52px] cursor-pointer items-start gap-3 rounded-xl border border-[#38BDF8]/25 bg-[#111922]/90 px-3.5 py-2.5 transition-colors hover:border-[#38BDF8]/55">
              <input
                type="checkbox"
                checked={Boolean(effectiveReading.rainForecast)}
                onChange={(e) => onUpdateField("rainForecast", e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#38BDF8]"
              />
              <div className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#F8FAFC]">
                  <CloudRain
                    className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>Simular lluvia prevista</span>
                </span>
                <span className="mt-0.5 block text-xs text-[#94A3B8]">
                  Pospone el riego preventivo ante pronóstico próximo de
                  precipitación.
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
                  onUpdateField("sensorFault", e.target.value as SensorFaultMode)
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
  );
}
