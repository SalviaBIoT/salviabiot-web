import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { computeTravelTransform, INTRO_TIMELINE } from "../../data/brand";
import { IsotipoSvg } from "./IsotipoSvg";

interface IsotipoIntroOverlayProps {
  motionPaused: boolean;
}

const INTRO_STORAGE_KEY = "salviabiot_intro_seen";
const ROOT_PENDING = "intro-pending";
const ROOT_REVEAL = "intro-reveal";
const ROOT_PLAYED = "intro-played";
const PERIPHERAL = "#intro-pcb-left, #intro-pcb-right, #intro-pcb-pads, #intro-waves";

type Phase = "idle" | "playing" | "travelling" | "done";

function isHomePath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === "/" || clean === "/en";
}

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

function finishRoot() {
  const root = document.documentElement;
  root.classList.remove(ROOT_PENDING, ROOT_REVEAL);
  root.classList.add(ROOT_PLAYED);
}

/**
 * Intro de marca: el isotipo se dibuja grande en el centro y viaja hasta la
 * «o» del logo de la portada, donde se integra. Sin botones visibles: se cierra
 * con un toque/clic o con Esc. El overlay existe en el HTML estático y lo
 * muestra `html.intro-pending` (decidido por `public/theme-init.js` antes del
 * primer pintado), de modo que la portada nunca se ve antes de la intro.
 */
export function IsotipoIntroOverlay({ motionPaused }: IsotipoIntroOverlayProps) {
  const { pathname } = useLocation();
  const isHome = isHomePath(pathname);
  const [phase, setPhase] = useState<Phase>("idle");
  const [pulseActive, setPulseActive] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Decide si se reproduce: solo si el script previo al pintado marcó «pendiente».
  useEffect(() => {
    if (!isHome) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motionPaused || reduced || !root.classList.contains(ROOT_PENDING)) {
      finishRoot();
      setPhase("done");
      return;
    }
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // sessionStorage bloqueado: se reproduce una vez sin persistencia.
    }
    setPhase("playing");
  }, [isHome, motionPaused]);

  // Línea de tiempo.
  useEffect(() => {
    if (phase !== "playing" || !svgRef.current) return;
    const svg = svgRef.current;
    const timers: number[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const all = (sel: string) => svg.querySelectorAll<SVGGeometryElement>(sel);
    const draw = (sel: string) => all(sel).forEach((el) => {
      el.style.strokeDashoffset = "0";
    });
    const one = (sel: string) => {
      const el = svg.querySelector<SVGGeometryElement>(sel);
      if (el) el.style.strokeDashoffset = "0";
    };

    const prep: Array<[string, number]> = [
      ["#intro-gnd-tri .intro-draw", 0.16],
      ["#intro-gnd-mid .intro-draw", 0.12],
      ["#intro-gnd-top .intro-draw", 0.12],
      ["#intro-pcb-trunk", 0.12],
      ["#intro-pcb-left, #intro-pcb-right", 0.24],
      ["#intro-pcb-pads .intro-draw", 0.14],
      ["#intro-pcb-to-o", 0.14],
      ["#intro-o-ring .intro-draw", 0.24],
      ["#intro-stem", 0.18],
      ["#intro-seed-cradle .intro-draw", 0.16],
      ["#intro-waves .intro-draw", 0.2],
    ];
    prep.forEach(([sel, dur]) => all(sel).forEach((el) => prepStroke(el, dur)));

    const leaves = svg.querySelector<SVGGElement>("#intro-leaves");
    if (leaves) {
      leaves.style.transition = "none";
      leaves.style.opacity = "0";
      leaves.style.transform = "scale(0.18)";
      leaves.getBoundingClientRect();
      leaves.style.transition = "";
    }
    const dots = ["#intro-seed-core", "#intro-crown-dot"].map((sel) =>
      svg.querySelector<SVGCircleElement>(sel),
    );
    dots.forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "scale(0)";
      }
    });

    // 1. Tierra, 2. circuito, 3. semilla «o», 4. brote, 5. ondas.
    schedule(20, () => draw("#intro-gnd-tri .intro-draw"));
    schedule(120, () => draw("#intro-gnd-mid .intro-draw"));
    schedule(200, () => draw("#intro-gnd-top .intro-draw"));
    schedule(300, () => one("#intro-pcb-trunk"));
    schedule(380, () => draw("#intro-pcb-left, #intro-pcb-right"));
    schedule(560, () => draw("#intro-pcb-pads .intro-draw"));
    schedule(680, () => one("#intro-pcb-to-o"));
    schedule(780, () => draw("#intro-o-ring .intro-draw"));
    schedule(960, () => one("#intro-stem"));
    schedule(1080, () => {
      draw("#intro-seed-cradle .intro-draw");
      dots.forEach((el) => {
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
    schedule(1340, () => draw("#intro-waves .intro-draw"));

    schedule(INTRO_TIMELINE.travelStart, () => setPhase("travelling"));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhase("done");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  // Viaje hacia la «o» del logo, integración y salida.
  useEffect(() => {
    if (phase !== "travelling") return;
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    const timers: number[] = [];
    const schedule = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const after = (target: number) => Math.max(0, target - INTRO_TIMELINE.travelStart);

    svg?.querySelectorAll<SVGElement>(PERIPHERAL).forEach((el) => {
      el.style.transition = "opacity 0.5s ease";
      el.style.opacity = "0";
    });

    const logoImg = document.querySelector<HTMLElement>("[data-hero-logo] img");
    const transform =
      wrap && logoImg
        ? computeTravelTransform(wrap.getBoundingClientRect(), logoImg.getBoundingClientRect())
        : null;

    if (wrap && transform) {
      wrap.style.transformOrigin = `${transform.originX}px ${transform.originY}px`;
      wrap.style.transition = "transform 1s cubic-bezier(0.65, 0, 0.25, 1)";
      wrap.style.transform = `translate(${transform.dx}px, ${transform.dy}px) scale(${transform.scale})`;
    }

    schedule(after(INTRO_TIMELINE.logoReveal), () => {
      document.documentElement.classList.add(ROOT_REVEAL);
      setPulseActive(true);
      window.dispatchEvent(new CustomEvent("salviabiot:intro-pulse"));
    });
    schedule(after(INTRO_TIMELINE.isotipoFade), () => {
      if (wrap) {
        wrap.style.transition = `${wrap.style.transition}, opacity 0.45s ease`;
        wrap.style.opacity = "0";
      }
    });
    schedule(after(INTRO_TIMELINE.end), () => setPhase("done"));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [phase]);

  useEffect(() => {
    if (phase === "done") finishRoot();
  }, [phase]);

  if (!isHome || phase === "done") return null;

  return (
    <div
      role="presentation"
      data-phase={phase}
      onClick={() => setPhase("done")}
      className="intro-overlay"
    >
      <div className="intro-overlay-bg" />
      {pulseActive && (
        <span
          aria-hidden="true"
          className="intro-pulse-ring pointer-events-none fixed top-1/2 left-1/2 h-36 w-36 rounded-full border-2 border-[#10B981]/80 shadow-[0_0_48px_rgba(16,185,129,0.55),inset_0_0_24px_rgba(250,204,21,0.35)]"
        />
      )}
      <div ref={wrapRef} className="intro-overlay-isotipo">
        <IsotipoSvg ref={svgRef} className="h-full w-full" />
      </div>
    </div>
  );
}
