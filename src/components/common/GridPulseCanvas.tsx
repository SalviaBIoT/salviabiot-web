import { useEffect, useRef } from "react";

interface GridPulseCanvasProps {
  theme: "dark" | "light";
  motionPaused: boolean;
}

const GRID_STEP = 48;
const RING_SIGMA = 64;
const CARD_RING_SIGMA = 44;
const PULSE_INTERVAL_MS = 9000;
const CARD_COOLDOWN_MS = 240;

const CARD_SELECTOR = [
  "article",
  ".bio-panel",
  ".bio-panel-savia",
  ".bio-panel-earth",
  ".bio-panel-mandarin",
  ".surface-gradient-card",
  ".hero-hud-card",
  "[data-social-id]",
  "#estaciones-resumen a",
].join(", ");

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
    let lastCardEl: Element | null = null;
    let lastCardPulseAt = 0;

    interface Pulse {
      startTime: number;
      speed: number;
      amp: number;
      sigma: number;
      maxRadius: number;
      originX?: number;
      originY?: number;
      scrollAtStart?: number;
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

    const getHeroOrigin = () => {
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

    const triggerAmbientPulse = (amp: number, speed: number) => {
      if (document.visibilityState !== "visible") return;
      pulses.push({
        startTime: performance.now(),
        speed,
        amp,
        sigma: RING_SIGMA,
        maxRadius: Math.hypot(width, height) * 1.15,
      });
      if (pulses.length > 4) pulses.shift();
    };

    const triggerCardPulse = (el: Element) => {
      if (document.visibilityState !== "visible") return;
      const now = performance.now();
      if (now - lastCardPulseAt < CARD_COOLDOWN_MS) return;
      lastCardPulseAt = now;

      const rect = el.getBoundingClientRect();
      const maxR = Math.min(420, Math.max(240, Math.hypot(rect.width, rect.height) * 0.85));
      pulses.push({
        startTime: now,
        speed: 0.42,
        amp: 0.62,
        sigma: CARD_RING_SIGMA,
        maxRadius: maxR,
        originX: rect.left + rect.width / 2,
        originY: rect.top + rect.height / 2,
        scrollAtStart: window.scrollY,
      });
      if (pulses.length > 4) pulses.shift();
    };

    const handlePointerOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = e.target as Element | null;
      const card = target?.closest?.(CARD_SELECTOR) ?? null;
      if (card && card !== lastCardEl) {
        lastCardEl = card;
        triggerCardPulse(card);
      } else if (!card) {
        lastCardEl = null;
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as Element | null;
      const card = target?.closest?.(CARD_SELECTOR) ?? null;
      if (card && card !== lastCardEl) {
        lastCardEl = card;
        triggerCardPulse(card);
      }
    };

    const handleIntroPulse = () => {
      const logoImg = document.querySelector<HTMLElement>("[data-hero-logo] img");
      const rect = logoImg?.getBoundingClientRect();
      pulses.push({
        startTime: performance.now(),
        speed: 0.45,
        amp: 0.9,
        sigma: RING_SIGMA,
        maxRadius: Math.hypot(width, height) * 0.9,
        originX: rect ? rect.left + rect.width / 2 : width / 2,
        originY: rect ? rect.top + rect.height / 2 : height / 2,
        scrollAtStart: window.scrollY,
      });
      if (pulses.length > 5) pulses.shift();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("salviabiot:intro-pulse", handleIntroPulse);
    document.addEventListener("pointerover", handlePointerOver, { passive: true });
    document.addEventListener("focusin", handleFocusIn, { passive: true });

    const initialTimer = window.setTimeout(() => triggerAmbientPulse(1, 0.55), 300);
    const intervalId = window.setInterval(
      () => triggerAmbientPulse(0.65, 0.45),
      PULSE_INTERVAL_MS,
    );

    const rgb = theme === "light" ? "6, 95, 70" : "16, 185, 129";
    const maxAlpha = theme === "light" ? 0.52 : 0.74;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (pulses.length > 0) {
        const heroOrigin = getHeroOrigin();
        const scrollY = window.scrollY;
        const startY = -(scrollY % GRID_STEP);

        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          const radius = (now - p.startTime) * p.speed;
          if (radius > p.maxRadius + p.sigma * 3) {
            pulses.splice(i, 1);
          }
        }

        if (pulses.length > 0) {
          for (let y = startY; y <= height + GRID_STEP; y += GRID_STEP) {
            for (let x = 0; x <= width + GRID_STEP; x += GRID_STEP) {
              let intensity = 0;

              for (let i = 0; i < pulses.length; i++) {
                const p = pulses[i];
                const ox = p.originX ?? heroOrigin.x;
                const oy =
                  p.originY !== undefined
                    ? p.originY - (scrollY - (p.scrollAtStart ?? scrollY))
                    : heroOrigin.y;
                const dist = Math.hypot(x - ox, y - oy);
                const radius = (now - p.startTime) * p.speed;
                const delta = dist - radius;
                const gauss = Math.exp(
                  -(delta * delta) / (2 * p.sigma * p.sigma),
                );
                const fade = Math.max(0, 1 - radius / p.maxRadius);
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
      window.removeEventListener("salviabiot:intro-pulse", handleIntroPulse);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("focusin", handleFocusIn);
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
