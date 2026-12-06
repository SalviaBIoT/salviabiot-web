import { Activity, Download, FileText, Info, Table2 } from "lucide-react";
import { useMemo, useState } from "react";
import { type CampoTelemetryPoint } from "../../data/campo001Telemetry";
import { CAMPAIGN_DATASETS } from "../../data/campaignSeries";
import { useSiteTheme } from "../../hooks/useSiteTheme";
import { trackEvent } from "../../lib/analytics";

type MetricKey =
  | "sueloA"
  | "sueloB"
  | "tempRaiz"
  | "presion"
  | "tempAire"
  | "humAire"
  | "vpd";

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
    key: "sueloA",
    label: "Humedad Suelo A",
    shortLabel: "Suelo A (%)",
    unit: "%",
    color: "#D4955E",
    insight:
      "Sonda capacitiva superficial (GPIO 34, índice relativo 0–100 %). En v4.5 mostró 23 saltos bimodales por condensación en conector JST; resuelto con epóxico en v4.6.",
  },
  {
    key: "sueloB",
    label: "Humedad Suelo B",
    shortLabel: "Suelo B (%)",
    unit: "%",
    color: "#AD703B",
    insight:
      "Sonda capacitiva profunda (GPIO 35). Registró la infiltración real del 14/11 11:50 subiendo a 100 %; en v4.6 se recalibra para ampliar rango dinámico.",
  },
  {
    key: "tempRaiz",
    label: "Temp. Raíz",
    shortLabel: "Raíz (°C)",
    unit: "°C",
    color: "#10B981",
    insight:
      "Sensor DS18B20 enterrado: amortiguó la amplitud diaria del aire en un factor 0,35–0,38 y detectó la infiltración de agua fría el 14/11 (-0,68 °C).",
  },
  {
    key: "presion",
    label: "Presión Barométrica",
    shortLabel: "Presión (hPa)",
    unit: "hPa",
    color: "#38BDF8",
    insight:
      "Barómetro BMP280: reprodujo el ciclo semidiurno compatible con la marea barométrica S₂ (~1.395 m s. n. m. en Pereira) gracias a su exactitud relativa (~0,12 hPa).",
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
      "Dinámica higrométrica continua en 4 días de despliegue (promedio real 81,25 % HR en campo).",
  },
  {
    key: "vpd",
    label: "Déficit VPD",
    shortLabel: "VPD (kPa)",
    unit: "kPa",
    color: "#34D399",
    insight:
      "Cálculo embarcado con ecuación de Tetens verificado con error máximo < 0,0054 kPa frente al recálculo forense.",
  },
];

function fmtEs(n: number, decimals = 2): string {
  return n.toLocaleString("es-CO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function FieldTelemetryChart() {
  const theme = useSiteTheme();
  const isLight = theme === "light";
  const [datasetId, setDatasetId] = useState<string>("campo-003-oct");
  const [metricKey, setMetricKey] = useState<MetricKey>("sueloA");
  const [showTable, setShowTable] = useState(false);

  const activeDataset =
    CAMPAIGN_DATASETS.find((d) => d.id === datasetId) ?? CAMPAIGN_DATASETS[2] ?? CAMPAIGN_DATASETS[0];
  const series = activeDataset.series;

  const [activeIndex, setActiveIndex] = useState<number>(
    series.length - 1,
  );

  const safeIndex = Math.min(activeIndex, Math.max(series.length - 1, 0));
  const metric = METRICS.find((m) => m.key === metricKey) ?? METRICS[0];
  const activePoint: CampoTelemetryPoint =
    series[safeIndex] ?? series[0];

  const stats = useMemo(() => {
    const values = series.map((p) => p[metric.key]);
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
  }, [metric.key, series]);

  // Geometría SVG responsiva (viewBox 760 x 220)
  const W = 760;
  const H = 220;
  const PAD_X = 18;
  const PAD_Y = 20;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_Y * 2;

  const coords = useMemo(() => {
    const span = stats.domainMax - stats.domainMin || 1;
    return series.map((pt, idx) => {
      const x =
        PAD_X + (idx / Math.max(series.length - 1, 1)) * innerW;
      const y =
        PAD_Y + innerH - ((pt[metric.key] - stats.domainMin) / span) * innerH;
      return { x, y, pt, idx };
    });
  }, [metric.key, stats.domainMin, stats.domainMax, innerW, innerH, series]);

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

  const activeCoord = coords[safeIndex] ?? coords[0];

  return (
    <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#0B1117]/95 p-4 sm:p-6">
      {/* Selector de despliegue / campaña */}
      <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4">
        <span className="mr-1 font-mono text-xs font-semibold text-[#94A3B8] uppercase">
          Despliegue:
        </span>
        {CAMPAIGN_DATASETS.map((ds) => {
          const isSelected = ds.id === activeDataset.id;
          return (
            <button
              key={ds.id}
              type="button"
              onClick={() => {
                setDatasetId(ds.id);
                setActiveIndex(ds.series.length - 1);
              }}
              aria-pressed={isSelected}
              className={`min-h-[44px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                isSelected
                  ? isLight
                    ? "border-[#059669] bg-[#059669] font-bold text-white"
                    : "border-[#10B981] bg-[#10B981]/18 font-bold text-[#34D399]"
                  : "border-white/10 bg-[#111922] text-[#CBD5E1] hover:border-white/25"
              }`}
            >
              {ds.label}
            </button>
          );
        })}
      </div>

      {/* Cabecera + selector de variable */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.14em] text-[#34D399] uppercase">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              SERIE REAL · {activeDataset.code} ({activeDataset.windowLabel})
            </span>
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Promedios reales cada 2 h sobre{" "}
            <strong className="text-[#F8FAFC]">
              {activeDataset.samples.toLocaleString("es-CO")} muestras
            </strong>{" "}
            ({activeDataset.cadenceNote}).
          </p>
        </div>

        <div
          role="tablist"
          aria-label={`Variable de telemetría real ${activeDataset.code}`}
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
                className="min-h-[44px] cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition-all"
                style={{
                  borderColor: active
                    ? item.color
                    : "var(--card-border-subtle)",
                  backgroundColor: active
                    ? `${item.color}1C`
                    : "var(--card-bg-elevated)",
                  color: active ? "var(--text-main)" : undefined,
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
          <span className="block font-mono text-xs text-[#94A3B8] uppercase">
            BLOQUE SELECCIONADO
          </span>
          <strong
            className="tabular-nums mt-0.5 block font-mono text-lg font-extrabold text-[#F8FAFC]"
          >
            {fmtEs(activePoint[metric.key], metric.key === "humAire" ? 1 : 2)}{" "}
            {metric.unit}
          </strong>
          <span className="font-mono text-xs text-[#94A3B8]">
            {activePoint.t} · n={activePoint.n}
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-xs text-[#94A3B8] uppercase">
            MÍNIMO (2H)
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {fmtEs(stats.min)} {metric.unit}
          </strong>
          <span className="font-mono text-xs text-[#94A3B8]">
            Sesión real
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-xs text-[#94A3B8] uppercase">
            MEDIA GLOBAL
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {fmtEs(stats.avg)} {metric.unit}
          </strong>
          <span className="font-mono text-xs text-[#94A3B8]">
            {series.length} bloques
          </span>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111922]/70 px-3.5 py-2.5">
          <span className="block font-mono text-xs text-[#94A3B8] uppercase">
            MÁXIMO (2H)
          </span>
          <strong className="tabular-nums mt-0.5 block font-mono text-base font-bold text-[#F8FAFC]">
            {fmtEs(stats.max)} {metric.unit}
          </strong>
          <span className="font-mono text-xs text-[#94A3B8]">
            Sesión real
          </span>
        </div>
      </div>

      {/* Gráfica SVG interactiva */}
      <div
        className={`mt-4 overflow-hidden rounded-xl border p-2 sm:p-3 ${
          isLight
            ? "border-slate-300/80 bg-[#EFF4FA]"
            : "border-white/[0.06] bg-[#090E14]"
        }`}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Serie temporal real de ${metric.label} del despliegue ${activeDataset.code}: mínimo ${fmtEs(stats.min)} ${metric.unit}, media ${fmtEs(stats.avg)} ${metric.unit}, máximo ${fmtEs(stats.max)} ${metric.unit}`}
          className="h-44 w-full select-none sm:h-56"
        >
          <title>
            {`${metric.label} — ${activeDataset.code} (Mín ${fmtEs(stats.min)} / Máx ${fmtEs(stats.max)} ${metric.unit})`}
          </title>
          <defs>
            <linearGradient
              id={`grad-${metric.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={metric.color}
                stopOpacity={isLight ? "0.28" : "0.32"}
              />
              <stop offset="100%" stopColor={metric.color} stopOpacity="0.03" />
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
                stroke={isLight ? "rgba(15,23,42,0.10)" : "rgba(255,255,255,0.07)"}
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
            strokeWidth="2.6"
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
                strokeOpacity="0.55"
                strokeDasharray="3 3"
              />
              <circle
                cx={activeCoord.x}
                cy={activeCoord.y}
                r="5.5"
                fill={isLight ? "#FFFFFF" : "#0B1117"}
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
            className={`flex items-center justify-between font-mono text-xs ${
              isLight ? "text-slate-600" : "text-[#94A3B8]"
            }`}
          >
            <span>{series[0]?.t}</span>
            <span className={isLight ? "font-semibold text-slate-900" : "text-[#CBD5E1]"}>
              Inspeccionar ventana: {activePoint.t}
            </span>
            <span>{series[series.length - 1]?.t}</span>
          </label>
          <input
            id="campo-scrubber"
            type="range"
            min={0}
            max={Math.max(series.length - 1, 0)}
            step={1}
            value={safeIndex}
            onChange={(e) => setActiveIndex(Number(e.target.value))}
            className="sensor-range mt-1.5"
            aria-label={`Seleccionar bloque temporal de telemetría real ${activeDataset.code}`}
          />
        </div>
      </div>

      {/* Nota forense real + acciones abiertas */}
      <div className="mt-3.5 flex flex-col justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#111922]/60 px-3.5 py-3 text-xs text-[#CBD5E1] sm:flex-row sm:items-center">
        <div className="flex items-start gap-2">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
            aria-hidden="true"
          />
          <span>{metric.insight}</span>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTable((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1117] px-3 py-1.5 font-mono text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#34D399]/60"
          >
            <Table2 className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            <span>{showTable ? "Ocultar tabla" : "Ver tabla de datos"}</span>
          </button>

          <a
            href={activeDataset.csvUrl}
            download
            onClick={() =>
              trackEvent("evidence_csv_download", { code: activeDataset.code })
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#10B981]/45 bg-[#10B981]/12 px-3 py-1.5 font-mono text-xs font-bold text-[#34D399] transition-colors hover:bg-[#10B981]/20"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CSV (CC BY 4.0)</span>
          </a>

          {activeDataset.readmeUrl && (
            <a
              href={activeDataset.readmeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1117] px-3 py-1.5 font-mono text-xs text-[#CBD5E1] transition-colors hover:text-[#F8FAFC]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Método</span>
            </a>
          )}
        </div>
      </div>

      {/* Tabla accesible alternativa para lectores de pantalla y copia */}
      {showTable && (
        <div className="mt-4 max-h-80 overflow-auto rounded-xl border border-white/[0.08] bg-[#090E14] p-3">
          <table className="w-full min-w-[640px] border-collapse text-left font-mono text-xs">
            <caption className="pb-2 text-left text-xs text-[#94A3B8]">
              Tabla de {series.length} bloques (2 h) — {activeDataset.code} ·{" "}
              {activeDataset.cadenceNote}
            </caption>
            <thead className="sticky top-0 bg-[#111922] text-[#94A3B8]">
              <tr className="border-b border-white/[0.1]">
                <th className="px-2 py-2">Ventana</th>
                <th className="px-2 py-2">n</th>
                <th className="px-2 py-2">Suelo A (%)</th>
                <th className="px-2 py-2">Suelo B (%)</th>
                <th className="px-2 py-2">Raíz (°C)</th>
                <th className="px-2 py-2">Aire (°C)</th>
                <th className="px-2 py-2">HR (%)</th>
                <th className="px-2 py-2">Presión (hPa)</th>
                <th className="px-2 py-2">VPD (kPa)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-[#CBD5E1]">
              {series.map((pt) => (
                <tr key={pt.t}>
                  <td className="px-2 py-1.5 font-semibold text-[#F8FAFC]">
                    {pt.t}
                  </td>
                  <td className="px-2 py-1.5">{pt.n}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.sueloA)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.sueloB)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.tempRaiz)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.tempAire)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.humAire, 1)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.presion)}</td>
                  <td className="px-2 py-1.5">{fmtEs(pt.vpd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
