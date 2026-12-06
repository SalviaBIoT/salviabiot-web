import { Activity } from "lucide-react";
import type { SimulatorSeriesPoint } from "../../../lib/mandarinEngine";

interface SimulatorChartProps {
  mode: "campo" | "manual";
  activeSeries: SimulatorSeriesPoint[];
  safeBlockIndex: number;
  hiddenVars: Record<string, boolean>;
  onToggleChartVar: (key: string) => void;
}

/**
 * Gráfica SVG multi-variable normalizada (0–100 %) con toggles por variable.
 */
export function SimulatorChart({
  mode,
  activeSeries,
  safeBlockIndex,
  hiddenVars,
  onToggleChartVar,
}: SimulatorChartProps) {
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

  const bounds: Record<(typeof curves)[number]["key"], [number, number]> = {
    sueloA: [0, 100],
    sueloB: [0, 100],
    tempAire: [0, 45],
    tempRaiz: [0, 45],
    humAire: [15, 100],
    vpd: [0, 3.5],
  };

  const renderedCurves = curves.map((c) => {
    const vals = activeSeries.map((pt) => Number(pt[c.key] ?? 0));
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
            onClick={() => onToggleChartVar(c.key)}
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
            <strong
              className={`shrink-0 ${c.visible ? "text-[#F8FAFC]" : "text-[#64748B]"}`}
            >
              {c.curVal.toLocaleString("es-CO", { maximumFractionDigits: 1 })}{" "}
              {c.unit}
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
              <path
                key={c.key}
                d={c.d}
                fill="none"
                stroke={c.color}
                strokeWidth="2.2"
                strokeOpacity="0.92"
              />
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
              <circle
                key={`dot-${c.key}`}
                cx={cursorX}
                cy={c.curY}
                r="3.5"
                fill={c.color}
                stroke="#090E14"
                strokeWidth="1"
              />
            ))}
        </svg>
      </div>
    </div>
  );
}
