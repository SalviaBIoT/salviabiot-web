import { Activity, Info } from "lucide-react";
import { useMemo, useState } from "react";
import {
  CAMPO_001_META,
  CAMPO_001_SERIES,
  type CampoTelemetryPoint,
} from "../../data/campo001Telemetry";

type MetricKey = "tempRaiz" | "presion" | "tempAire" | "humAire" | "vpd";

interface MetricConfig {
  key: MetricKey;
  label: string;
  shortLabel: string;
  unit: string;
  color: string;
  insight: string;
}

const METRICS: MetricConfig[] = [
  {
    key: "tempRaiz",
    label: "Temp. Raíz",
    shortLabel: "Raíz (°C)",
    unit: "°C",
    color: "#10B981",
    insight:
      "Sensor DS18B20 enterrado: amortiguó la amplitud diaria del aire en un factor 0.35–0.38 y detectó la infiltración de agua fría el 14/11.",
  },
  {
    key: "presion",
    label: "Presión Barométrica",
    shortLabel: "Presión (hPa)",
    unit: "hPa",
    color: "#38BDF8",
    insight:
      "Barómetro BMP280: reprodujo con precisión la marea barométrica ecuatorial semidiurna (S₂), coherente con ~1,395 msnm en Pereira.",
  },
  {
    key: "tempAire",
    label: "Temp. Aire",
    shortLabel: "Aire (°C)",
    unit: "°C",
    color: "#FB923C",
    insight:
      "Ciclo térmico diurno real. El análisis forense identificó un pico por radiación directa a las 10:35 AM que motivó el escudo solar Stevenson en v4.6.",
  },
  {
    key: "humAire",
    label: "Humedad Relativa",
    shortLabel: "HR (%)",
    unit: "%",
    color: "#FACC15",
    insight:
      "Dinámica higrométrica continua en 4 días de despliegue (promedio real 81.25% HR en campo).",
  },
  {
    key: "vpd",
    label: "Déficit VPD",
    shortLabel: "VPD (kPa)",
    unit: "kPa",
    color: "#D4955E",
    insight:
      "Cálculo embarcado con ecuación de Tetens verificado con error máximo < 0.0054 kPa frente al recálculo forense.",
  },
];

export function FieldTelemetryChart() {
  const [metricKey, setMetricKey] = useState<MetricKey>("tempRaiz");
  const [activeIndex, setActiveIndex] = useState<number>(
    CAMPO_001_SERIES.length - 1,
  );

  const metric = METRICS.find((m) => m.key === metricKey) ?? METRICS[0];
  const activePoint: CampoTelemetryPoint =
    CAMPO_001_SERIES[activeIndex] ?? CAMPO_001_SERIES[0];

  const stats = useMemo(() => {
    const values = CAMPO_001_SERIES.map((p) => p[metric.key]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
    const pad = Math.max((max - min) * 0.14, 0.25);
    return {
      min,
      max,
      avg,
      domainMin: min - pad,
      domainMax: max + pad,
    };
  }, [metric.key]);

  // Geometría SVG responsiva (viewBox 760 x 220)
  const W = 760;
  const H = 220;
  const PAD_X = 18;
  const PAD_Y = 20;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_Y * 2;

  const coords = useMemo(() => {
    const span = stats.domainMax - stats.domainMin || 1;
    return CAMPO_001_SERIES.map((pt, idx) => {
      const x =
        PAD_X + (idx / Math.max(CAMPO_001_SERIES.length - 1, 1)) * innerW;
      const y =
        PAD_Y + innerH - ((pt[metric.key] - stats.domainMin) / span) * innerH;
      return { x, y, pt, idx };
    });
  }, [metric.key, stats.domainMin, stats.domainMax, innerW, innerH]);

  const linePath = useMemo(
    () =>
      coords
        .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
        .join(" "),
    [coords],
  );

  const areaPath = useMemo(() => {
    if (coords.length === 0) return "";
    const first = coords[0];
    const last = coords[coords.length - 1];
    return `${linePath} L ${last.x.toFixed(1)} ${(H - PAD_Y).toFixed(1)} L ${first.x.toFixed(1)} ${(H - PAD_Y).toFixed(1)} Z`;
  }, [coords, linePath]);

  const activeCoord = coords[activeIndex] ?? coords[0];

  return (
    <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#0B1117]/95 p-4 sm:p-6">
      {/* Cabecera + selector de variable */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#34D399] uppercase">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              SERIE REAL DE CAMPO · {CAMPO_001_META.code} (
              {CAMPO_001_META.windowLabel})
            </span>
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Promedios reales cada 2 h sobre{" "}
            <strong className="text-[#F8FAFC]">
              {CAMPO_001_META.fieldSamples.toLocaleString("es-CO")} muestras
            </strong>{" "}
            capturadas por {CAMPO_001_META.node}. Pasa el cursor o mueve el
            deslizador para inspeccionar cada bloque.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Variable de telemetría real CAMPO-001"
          className="flex flex-wrap gap-1.5"
        >
          {METRICS.map((item) => {
            const active = item.key === metric.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMetricKey(item.key)}
                className="min-h-[40px] cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all"
                style={{
                  borderColor: active
                    ? item.color
                    : "rgba(255, 255, 255, 0.1)",
                  backgroundColor: active
                    ? `${item.color}1C`
                    : "rgba(17, 25, 34, 0.75)",
                  color: active ? item.color : "#94A3B8",
                }}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lectura activa + Resumen Mín / Media / Máx */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/90 px-3.5 py-2.5">
          <span className="block font-mono text-[10px] text-[#64748B] uppercase">
            BLOQUE SELECCIONADO
          </span>
          <strong
            className="tabular-nums mt-0.5 block font-mono text-lg font-extrabold"
            style={{ color: metric.color }}
          >
            {activePoint[metric.key]} {metric.unit}
          </strong>
          <span className="font-mono text-[10px] text-[#94A3B8]">
            {activePoint.t} · n={activePoint.n}
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-[10px] text-[#64748B] uppercase">
            MÍNIMO (2H)
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {stats.min.toFixed(2)} {metric.unit}
          </strong>
          <span className="font-mono text-[10px] text-[#64748B]">
            Sesión real
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-[10px] text-[#64748B] uppercase">
            MEDIA GLOBAL
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {stats.avg.toFixed(2)} {metric.unit}
          </strong>
          <span className="font-mono text-[10px] text-[#64748B]">
            49 bloques
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-[10px] text-[#64748B] uppercase">
            MÁXIMO (2H)
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {stats.max.toFixed(2)} {metric.unit}
          </strong>
          <span className="font-mono text-[10px] text-[#64748B]">
            Sesión real
          </span>
        </div>
      </div>

      {/* Gráfica SVG interactiva */}
      <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.06] bg-[#090E14] p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Serie temporal real de ${metric.label} del despliegue CAMPO-001`}
          className="h-44 w-full select-none sm:h-56"
        >
          <defs>
            <linearGradient
              id={`grad-${metric.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={metric.color} stopOpacity="0.32" />
              <stop offset="100%" stopColor={metric.color} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Líneas guía horizontales */}
          {[0.2, 0.5, 0.8].map((ratio) => {
            const y = PAD_Y + innerH * ratio;
            return (
              <line
                key={ratio}
                x1={PAD_X}
                y1={y}
                x2={W - PAD_X}
                y2={y}
                stroke="rgba(255,255,255,0.07)"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Área + línea principal */}
          <path d={areaPath} fill={`url(#grad-${metric.key})`} />
          <path
            d={linePath}
            fill="none"
            stroke={metric.color}
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Línea vertical y punto activo */}
          {activeCoord && (
            <>
              <line
                x1={activeCoord.x}
                y1={PAD_Y}
                x2={activeCoord.x}
                y2={H - PAD_Y}
                stroke={metric.color}
                strokeOpacity="0.45"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r="5.5"
                fill="#0B1117"
                stroke={metric.color}
                strokeWidth="2.5"
              />
            </>
          )}

          {/* Zonas interactivas invisibles para hover / click por columna */}
          {coords.map((c) => (
            <rect
              key={c.pt.t}
              x={c.x - innerW / (coords.length * 2)}
              y={0}
              width={innerW / coords.length}
              height={H}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setActiveIndex(c.idx)}
              onClick={() => setActiveIndex(c.idx)}
            />
          ))}
        </svg>

        {/* Eje temporal + deslizador táctil para móvil */}
        <div className="mt-2 px-1">
          <label
            htmlFor="campo-scrubber"
            className="flex items-center justify-between font-mono text-[10px] text-[#64748B]"
          >
            <span>{CAMPO_001_SERIES[0]?.t}</span>
            <span className="text-[#CBD5E1]">
              Inspeccionar ventana: {activePoint.t}
            </span>
            <span>{CAMPO_001_SERIES[CAMPO_001_SERIES.length - 1]?.t}</span>
          </label>
          <input
            id="campo-scrubber"
            type="range"
            min={0}
            max={CAMPO_001_SERIES.length - 1}
            step={1}
            value={activeIndex}
            onChange={(e) => setActiveIndex(Number(e.target.value))}
            className="sensor-range mt-1.5"
            aria-label="Seleccionar bloque temporal de telemetría real CAMPO-001"
          />
        </div>
      </div>

      {/* Nota forense real */}
      <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-white/[0.06] bg-[#111922]/60 px-3.5 py-2.5 text-xs text-[#94A3B8]">
        <Info
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
          aria-hidden="true"
        />
        <span>{metric.insight}</span>
      </div>
    </div>
  );
}
