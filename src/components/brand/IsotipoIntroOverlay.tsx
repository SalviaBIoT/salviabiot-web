import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { isEnglishPath } from "../../lib/i18nRoutes";

interface IsotipoIntroOverlayProps {
  theme: "dark" | "light";
  motionPaused: boolean;
}

const INTRO_STORAGE_KEY = "salviabiot_intro_seen";

function prepStroke(el: SVGGeometryElement, durationSec: number) {
  const len = typeof el.getTotalLength === "function" ? el.getTotalLength() : 100;
  el.style.transition = "none";
  el.style.strokeDasharray = `${len}`;
  el.style.strokeDashoffset = `${len}`;
  el.style.setProperty("--intro-dur", `${durationSec}s`);
  el.style.opacity = "1";
  el.getBoundingClientRect();
  el.style.transition = "";
}

function runStroke(el: SVGGeometryElement | null) {
  if (el) {
    el.style.strokeDashoffset = "0";
  }
}

export function IsotipoIntroOverlay({
  theme,
  motionPaused,
}: IsotipoIntroOverlayProps) {
  const [phase, setPhase] = useState<"idle" | "playing" | "travelling" | "done">("idle");
  const svgRef = useRef<SVGSVGElement>(null);
  const { pathname } = useLocation();
  const isEn = isEnglishPath(pathname);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionPaused || reducedMotion) {
      setPhase("done");
      return;
    }
    try {
      if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1") {
        setPhase("done");
        return;
      }
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Si sessionStorage está bloqueado, reproducir una vez sin persistencia
    }
    setPhase("playing");
  }, [motionPaused]);

  useEffect(() => {
    if (phase !== "playing" || !svgRef.current) return;

    const svg = svgRef.current;
    const timers: number[] = [];

    const drawAll = (selector: string, dur: number) => {
      svg.querySelectorAll<SVGGeometryElement>(selector).forEach((el) => prepStroke(el, dur));
    };

    // Preparar trazos calibrados del isotipo (secuencia comprimida a ~2.2s)
    drawAll("#intro-gnd-tri .intro-draw", 0.16);
    drawAll("#intro-gnd-mid .intro-draw", 0.12);
    drawAll("#intro-gnd-top .intro-draw", 0.12);
    drawAll("#intro-pcb-trunk", 0.12);
    drawAll("#intro-pcb-left, #intro-pcb-right", 0.24);
    drawAll("#intro-pcb-pads .intro-draw", 0.14);
    drawAll("#intro-pcb-to-o", 0.14);
    drawAll("#intro-o-ring .intro-draw", 0.24);
    drawAll("#intro-stem", 0.18);
    drawAll("#intro-seed-cradle .intro-draw", 0.16);
    drawAll("#intro-waves .intro-draw", 0.2);

    const leaves = svg.querySelector<SVGGElement>("#intro-leaves");
    if (leaves) {
      leaves.style.transition = "none";
      leaves.style.opacity = "0";
      leaves.style.transform = "scale(0.18)";
      leaves.getBoundingClientRect();
      leaves.style.transition = "";
    }

    const dots = ["#intro-seed-core", "#intro-crown-dot"];
    dots.forEach((sel) => {
      const el = svg.querySelector<SVGCircleElement>(sel);
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "scale(0)";
      }
    });

    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    // 1. Tierra orgánica (0.02s - 0.28s)
    schedule(20, () => svg.querySelectorAll<SVGGeometryElement>("#intro-gnd-tri .intro-draw").forEach(runStroke));
    schedule(120, () => svg.querySelectorAll<SVGGeometryElement>("#intro-gnd-mid .intro-draw").forEach(runStroke));
    schedule(200, () => svg.querySelectorAll<SVGGeometryElement>("#intro-gnd-top .intro-draw").forEach(runStroke));

    // 2. Circuitos PCB + pads (0.30s - 0.65s)
    schedule(300, () => runStroke(svg.querySelector("#intro-pcb-trunk")));
    schedule(380, () => {
      runStroke(svg.querySelector("#intro-pcb-left"));
      runStroke(svg.querySelector("#intro-pcb-right"));
    });
    schedule(560, () => svg.querySelectorAll<SVGGeometryElement>("#intro-pcb-pads .intro-draw").forEach(runStroke));

    // 3. Energía hacia la semilla «o» (0.68s - 1.00s)
    schedule(680, () => runStroke(svg.querySelector("#intro-pcb-to-o")));
    schedule(780, () => svg.querySelectorAll<SVGGeometryElement>("#intro-o-ring .intro-draw").forEach(runStroke));

    // 4. Floración solar: tallo + núcleo + hojas (0.96s - 1.38s)
    schedule(960, () => runStroke(svg.querySelector("#intro-stem")));
    schedule(1080, () => {
      svg.querySelectorAll<SVGGeometryElement>("#intro-seed-cradle .intro-draw").forEach(runStroke);
      dots.forEach((sel) => {
        const el = svg.querySelector<SVGCircleElement>(sel);
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "scale(1)";
        }
      });
    });
    schedule(1160, () => {
      if (leaves) {
        leaves.style.opacity = "1";
        leaves.style.transform = "scale(1)";
      }
    });

    // 5. Ondas de telemetría (1.34s - 1.68s)
    schedule(1340, () => svg.querySelectorAll<SVGGeometryElement>("#intro-waves .intro-draw").forEach(runStroke));

    // 6. Viaje fluido estilo darwinlab.co hacia el navbar y salida (1.72s - 2.25s)
    schedule(1720, () => setPhase("travelling"));
    schedule(2250, () => setPhase("done"));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("done");
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  if (phase === "idle" || phase === "done") {
    return null;
  }

  const isLight = theme === "light";

  return (
    <div
      role="presentation"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-500 ${
        phase === "travelling" ? "pointer-events-none opacity-0" : "opacity-100"
      } ${isLight ? "bg-[#E4E9F0]" : "bg-[#0B1117]"}`}
    >
      <div
        className={`flex flex-col items-center gap-4 transition-transform duration-500 ease-out ${
          phase === "travelling" ? "-translate-y-12 scale-75" : "translate-y-0 scale-100"
        }`}
      >
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 240 240"
          width="168"
          height="168"
          aria-hidden="true"
          className="h-36 w-36 sm:h-44 sm:w-44"
        >
          <defs>
            <mask id="intro-mi-back" maskContentUnits="userSpaceOnUse">
              <rect x="-150" y="-150" width="540" height="540" fill="#FFFFFF" />
              <path
                d="M 107 103 C 115 100, 125 100, 133 103"
                stroke="#000000"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 107 153.5 C 115 156.5, 125 156.5, 133 153.5"
                stroke="#000000"
                strokeWidth="14.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="120" cy="71" r="7.8" fill="#000000" />
              <circle cx="38" cy="166" r="4" fill="#000000" />
              <circle cx="202" cy="166" r="4" fill="#000000" />
            </mask>
            <mask id="intro-mi-leaves" maskContentUnits="userSpaceOnUse">
              <rect x="-150" y="-150" width="540" height="540" fill="#FFFFFF" />
              <g transform="translate(120, 70)">
                <path
                  d="M 0 -10 Q -1 -28, 0.8 -48"
                  stroke="#000000"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M -10 -2 Q -32 -12, -50 -30"
                  stroke="#000000"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 10 -2 Q 32 -12, 50 -30"
                  stroke="#000000"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
              <circle cx="120" cy="71" r="7.8" fill="#000000" />
            </mask>
            <clipPath id="intro-clip-above-o">
              <rect x="40" y="0" width="160" height="101.2" />
            </clipPath>
          </defs>

          <g
            id="intro-gnd-tri"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 41 L -12 23.5 L 0 23.5" />
            <path className="intro-draw" d="M 0 41 L 12 23.5 L 0 23.5" />
          </g>
          <g
            id="intro-gnd-mid"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 12.5 L -18 12.5" />
            <path className="intro-draw" d="M 0 12.5 L 18 12.5" />
          </g>
          <g
            id="intro-gnd-top"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 0 L -28 0" />
            <path className="intro-draw" d="M 0 0 L 28 0" />
          </g>

          <g mask="url(#intro-mi-back)">
            <path
              id="intro-pcb-trunk"
              className="intro-draw"
              d="M 120 196 L 120 182"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              id="intro-pcb-left"
              className="intro-draw"
              d="M 120 182 L 106 182 L 88 166 L 44 166"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              id="intro-pcb-right"
              className="intro-draw"
              d="M 120 182 L 134 182 L 152 166 L 196 166"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              id="intro-pcb-to-o"
              className="intro-draw"
              d="M 120 182 L 120 154"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <g
            id="intro-pcb-pads"
            fill="none"
            stroke="#AD703B"
            strokeWidth="4.5"
            strokeLinecap="round"
          >
            <path className="intro-draw" d="M 44.2 166 A 6.2 6.2 0 1 0 31.8 166" />
            <path className="intro-draw" d="M 44.2 166 A 6.2 6.2 0 1 1 31.8 166" />
            <path className="intro-draw" d="M 195.8 166 A 6.2 6.2 0 1 0 208.2 166" />
            <path className="intro-draw" d="M 195.8 166 A 6.2 6.2 0 1 1 208.2 166" />
          </g>

          <g clipPath="url(#intro-clip-above-o)">
            <g mask="url(#intro-mi-back)">
              <path
                id="intro-stem"
                className="intro-draw"
                d="M 120 102 C 113 92, 127 82, 120 71"
                stroke="#059669"
                strokeWidth="6.4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g
              id="intro-leaves"
              mask="url(#intro-mi-leaves)"
              className="intro-leaf-el"
              style={{ transformOrigin: "120px 71px" }}
            >
              <g transform="translate(120, 70)">
                <path
                  d="M 0 -4 C -15 -18, -14 -45, 1 -62 C 16 -45, 15 -18, 0 -4 Z"
                  fill="#10B981"
                />
                <path
                  d="M -4 2 C -26 2, -56 -16, -64 -40 C -39 -42, -18 -22, -4 2 Z"
                  fill="#10B981"
                />
                <path
                  d="M 4 2 C 26 2, 56 -16, 64 -40 C 39 -42, 18 -22, 4 2 Z"
                  fill="#10B981"
                />
              </g>
            </g>
          </g>

          <g
            id="intro-o-ring"
            transform="translate(120, 128) scale(0.96)"
            stroke="#10B981"
            strokeWidth="10.2"
            strokeLinecap="round"
            fill="none"
          >
            <path
              className="intro-draw"
              d="M 0 28.5 C 16 28.5, 28 18, 29 2 C 30 -14, 19 -28, 0 -28"
            />
            <path
              className="intro-draw"
              d="M 0 28.5 C -16 28.5, -28 18, -29 2 C -30 -14, -19 -28, 0 -28"
            />
          </g>

          <g transform="translate(120, 128) scale(0.96)">
            <g
              id="intro-seed-cradle"
              stroke="#AD703B"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            >
              <path className="intro-draw" d="M 0 15.25 C -4 15.25, -8 13.5, -11 10" />
              <path className="intro-draw" d="M 0 15.25 C 4 15.25, 8 13.5, 11 10" />
            </g>
            <circle
              id="intro-seed-core"
              cx="0"
              cy="-1.5"
              r="8.2"
              fill="#FACC15"
              style={{
                transformOrigin: "0px -1.5px",
                transition:
                  "transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
              }}
            />
          </g>

          <circle
            id="intro-crown-dot"
            cx="120"
            cy="71"
            r="4.9"
            fill="#FACC15"
            style={{
              transformOrigin: "120px 71px",
              transition:
                "transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
            }}
          />

          <g id="intro-waves" stroke="#FACC15" strokeLinecap="round" fill="none">
            <path
              className="intro-draw"
              strokeWidth="5.4"
              d="M 74.34 133.61 A 46 46 0 0 1 85.28 97.82"
            />
            <path
              className="intro-draw"
              strokeWidth="5.4"
              d="M 165.66 133.61 A 46 46 0 0 0 154.72 97.82"
            />
            <path
              className="intro-draw"
              strokeWidth="4.8"
              opacity="0.92"
              d="M 59.59 136.49 A 61 61 0 0 1 74.67 87.18"
            />
            <path
              className="intro-draw"
              strokeWidth="4.8"
              opacity="0.92"
              d="M 180.41 136.49 A 61 61 0 0 0 165.33 87.18"
            />
          </g>
        </svg>

        <p
          className={`font-display text-lg font-bold tracking-tight transition-opacity duration-300 ${
            isLight ? "text-[#0F172A]" : "text-[#F8FAFC]"
          }`}
        >
          Salvia<span className="text-[#10B981]">BIoT</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => setPhase("done")}
        className={`mt-6 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
          isLight
            ? "border-[#CBD5E1] text-[#475569] hover:text-[#0F172A]"
            : "border-white/15 text-[#94A3B8] hover:text-[#F8FAFC]"
        }`}
      >
        {isEn ? "Skip intro" : "Saltar intro"}
      </button>
    </div>
  );
}
