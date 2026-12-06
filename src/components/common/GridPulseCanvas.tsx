import { useEffect, useRef } from "react";

interface GridPulseCanvasProps {
  theme: "dark" | "light";
  motionPaused: boolean;
}

const GRID_STEP = 48;
const RING_SIGMA = 64;
const PULSE_INTERVAL_MS = 9000;

export function GridPulseCanvas({ theme, motionPaused }: GridPulseCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || motionPaused) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    interface Pulse {
      startTime: number;
      speed: number;
      amp: number;
    }

    const pulses: Pulse[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getOrigin = () => {
      const logoEl = document.querySelector("[data-hero-logo]");
      if (logoEl) {
        const rect = logoEl.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      }
      return {
        x: width / 2,
        y: 200 - window.scrollY,
      };
    };

    const triggerPulse = (amp: number, speed: number) => {
      if (document.visibilityState !== "visible") return;
      pulses.push({
        startTime: performance.now(),
        speed,
        amp,
      });
      if (pulses.length > 3) pulses.shift();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const initialTimer = window.setTimeout(() => triggerPulse(1, 0.55), 300);
    const intervalId = window.setInterval(
      () => triggerPulse(0.65, 0.45),
      PULSE_INTERVAL_MS,
    );

    const rgb = theme === "light" ? "6, 95, 70" : "16, 185, 129";
    const maxAlpha = theme === "light" ? 0.48 : 0.72;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (pulses.length > 0) {
        const diagonal = Math.hypot(width, height) * 1.15;
        const origin = getOrigin();
        const scrollY = window.scrollY;
        const startY = -(scrollY % GRID_STEP);

        // Limpiar pulsos terminados
        for (let i = pulses.length - 1; i >= 0; i--) {
          const radius = (now - pulses[i].startTime) * pulses[i].speed;
          if (radius > diagonal + RING_SIGMA * 3) {
            pulses.splice(i, 1);
          }
        }

        if (pulses.length > 0) {
          for (let y = startY; y <= height + GRID_STEP; y += GRID_STEP) {
            for (let x = 0; x <= width + GRID_STEP; x += GRID_STEP) {
              const dist = Math.hypot(x - origin.x, y - origin.y);
              let intensity = 0;

              for (let i = 0; i < pulses.length; i++) {
                const p = pulses[i];
                const radius = (now - p.startTime) * p.speed;
                const delta = dist - radius;
                const gauss = Math.exp(
                  -(delta * delta) / (2 * RING_SIGMA * RING_SIGMA),
                );
                const fade = Math.max(0, 1 - radius / diagonal);
                intensity += gauss * fade * p.amp;
              }

              if (intensity > 0.03) {
                const clamped = Math.min(1, intensity);
                const alpha = clamped * maxAlpha;
                const dotRadius = 1.1 + clamped * 1.4;
                ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [theme, motionPaused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
