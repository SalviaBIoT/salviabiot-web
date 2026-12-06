import React, { useEffect, useRef } from 'react';

export type CharacterId = 'mandarin' | 'savia';
export type CharacterState = 'idle' | 'listening' | 'speaking' | 'happy';
export type CharacterTheme = 'dark' | 'light' | 'transparent';

export interface SalviaBiOTCharacterProps {
  character: CharacterId;
  baseSrc: string;
  eyesSrc: string;
  state?: CharacterState;
  halo?: boolean;
  theme?: CharacterTheme;
  size?: number;
  paused?: boolean;
  className?: string;
  alt?: string;
}

interface CharacterConfig {
  targetH: number;
  pivotY: number;
  canopyTop: number;
  canopySpan: number;
  baseCenterY: number;
  shadowY: number;
  shadowRx: number;
  isFloating: boolean;
  speakColorA: string;
  speakColorB: string;
  haloBgDark: string;
  haloBgLight: string;
}

const CONFIG: Record<CharacterId, CharacterConfig> = {
  mandarin: {
    targetH: 420,
    pivotY: 520,
    canopyTop: 345,
    canopySpan: 320,
    baseCenterY: 487,
    shadowY: 489,
    shadowRx: 74,
    isFloating: false,
    speakColorA: 'rgba(249, 115, 22, ',
    speakColorB: 'rgba(16, 185, 129, ',
    haloBgDark:
      'radial-gradient(closest-side at 50% 50%, rgba(249, 115, 22, 0.34) 0%, rgba(249, 115, 22, 0.20) 38%, rgba(234, 88, 12, 0.08) 68%, rgba(249, 115, 22, 0.02) 86%, transparent 98%)',
    haloBgLight:
      'radial-gradient(closest-side at 50% 50%, rgba(249, 115, 22, 0.36) 0%, rgba(249, 115, 22, 0.22) 38%, rgba(234, 88, 12, 0.09) 68%, rgba(249, 115, 22, 0.02) 86%, transparent 98%)',
  },
  savia: {
    targetH: 382,
    pivotY: 291.5,
    canopyTop: 200,
    canopySpan: 176,
    baseCenterY: 314,
    shadowY: 482,
    shadowRx: 86,
    isFloating: true,
    speakColorA: 'rgba(16, 185, 129, ',
    speakColorB: 'rgba(56, 189, 248, ',
    haloBgDark:
      'radial-gradient(closest-side at 50% 50%, rgba(16, 185, 129, 0.38) 0%, rgba(16, 185, 129, 0.22) 38%, rgba(5, 150, 105, 0.09) 68%, rgba(16, 185, 129, 0.02) 86%, transparent 98%)',
    haloBgLight:
      'radial-gradient(closest-side at 50% 50%, rgba(16, 185, 129, 0.40) 0%, rgba(16, 185, 129, 0.24) 38%, rgba(5, 150, 105, 0.10) 68%, rgba(16, 185, 129, 0.02) 86%, transparent 98%)',
  },
};

export const SalviaBiOTCharacterCanvas: React.FC<SalviaBiOTCharacterProps> = ({
  character,
  baseSrc,
  eyesSrc,
  state = 'idle',
  halo = true,
  theme = 'dark',
  size = 320,
  paused = false,
  className = '',
  alt,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<CharacterState>(state);
  const themeRef = useRef<CharacterTheme>(theme);
  const pausedRef = useRef<boolean>(paused);
  stateRef.current = state;
  themeRef.current = theme;
  pausedRef.current = paused;

  const cfg = CONFIG[character];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgBase = new Image();
    const imgEyes = new Image();
    imgBase.crossOrigin = 'anonymous';
    imgEyes.crossOrigin = 'anonymous';

    const compCanvas = document.createElement('canvas');
    const compCtx = compCanvas.getContext('2d');
    if (!compCtx) return;

    let loaded = 0;
    let rafId = 0;

    const isBlinking = (tSec: number, curState: CharacterState): boolean => {
      if (curState === 'happy') return true;
      const cycle = tSec % 3.8;
      return (
        (cycle >= 0.95 && cycle <= 1.07) ||
        (cycle >= 2.55 && cycle <= 2.66) ||
        (cycle >= 2.78 && cycle <= 2.89)
      );
    };

    const drawShadow = (lift: number, breath: number, isLight: boolean) => {
      const scale = 1.0 - lift * 0.014 - breath * 0.022;
      const rx = cfg.shadowRx * scale;
      const ry = 11 * scale;
      const alpha = (isLight ? 0.21 : 0.44) * (1.0 - lift * 0.018);

      ctx.save();
      ctx.translate(300, cfg.shadowY);
      ctx.scale(rx, ry);
      const grad = ctx.createRadialGradient(0, 0, 0.1, 0, 0, 1);
      grad.addColorStop(0, `rgba(2, 6, 12, ${alpha})`);
      grad.addColorStop(0.65, `rgba(2, 6, 12, ${alpha * 0.45})`);
      grad.addColorStop(1, 'rgba(2, 6, 12, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawAtomicOrbits = (tSec: number, backPass: boolean, isLight: boolean) => {
      if (stateRef.current !== 'listening') return;
      const cx = 300;
      const cy = 300;
      const orbits = [
        { color: isLight ? '#6E3F1D' : '#AD703B', tilt: 0.52, rx: 224, ry: 78, speed: 2.1, phase: 0.0 },
        { color: isLight ? '#0369A1' : '#38BDF8', tilt: -0.52, rx: 224, ry: 78, speed: 2.3, phase: 1.57 },
        { color: isLight ? '#059669' : '#10B981', tilt: 1.12, rx: 218, ry: 72, speed: 1.9, phase: 3.14 },
        { color: isLight ? '#C27D00' : '#FACC15', tilt: -1.12, rx: 218, ry: 72, speed: 2.5, phase: 4.71 },
      ];

      for (const o of orbits) {
        if (backPass) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(o.tilt);
          ctx.beginPath();
          ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = o.color + (isLight ? '55' : '2A');
          ctx.lineWidth = isLight ? 1.8 : 1.4;
          ctx.stroke();
          ctx.restore();
        }
        const ang = tSec * o.speed + o.phase;
        const depth = Math.sin(ang);
        const isBack = depth < 0;
        if (isBack !== backPass) continue;

        const lx = Math.cos(ang) * o.rx;
        const ly = Math.sin(ang) * o.ry;
        const cosT = Math.cos(o.tilt);
        const sinT = Math.sin(o.tilt);
        const x = cx + lx * cosT - ly * sinT;
        const y = cy + lx * sinT + ly * cosT;
        const r = 4.6 + (depth + 1) * 1.4;
        ctx.save();
        ctx.globalAlpha = isBack ? 0.45 : 0.96;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = o.color;
        ctx.shadowColor = o.color;
        ctx.shadowBlur = isBack ? 4 : 12;
        ctx.fill();
        ctx.restore();
      }
    };

    const drawEffects = (tSec: number, curState: CharacterState) => {
      const cx = 300;
      const cy = 300;
      if (curState === 'speaking') {
        for (let i = 0; i < 2; i++) {
          const p = (tSec * 0.85 + i * 0.5) % 1.0;
          const r = 130 + p * 98;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle =
            i % 2 === 0
              ? `${cfg.speakColorA}${(1 - p) * 0.46})`
              : `${cfg.speakColorB}${(1 - p) * 0.34})`;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }
      } else if (curState === 'happy') {
        const palette = ['#10B981', '#38BDF8', '#FACC15', '#F97316', '#AD703B'];
        const count = 12;
        for (let i = 0; i < count; i++) {
          const p = (tSec * 0.72 + i / count) % 1.0;
          const ease = 1 - Math.pow(1 - p, 2);
          const r = 92 + ease * 160;
          const ang = (i % 2 === 0 ? 0 : Math.PI) + (((i * 0.618) % 1) - 0.5) * 1.65;
          const x = cx + Math.cos(ang) * r;
          const y = cy + Math.sin(ang) * (r * 0.85);
          const alpha = p < 0.15 ? p / 0.15 : (1 - p) / 0.85;
          const dotR = 2.6 + (1 - p) * 3.8;
          const col = palette[i % palette.length];
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha)) * 0.92;
          ctx.fillStyle = col;
          ctx.shadowColor = col;
          ctx.shadowBlur = 9;
          ctx.beginPath();
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const loop = (nowMs: number) => {
      const tSec = nowMs * 0.001;
      const curState = stateRef.current;
      const isLight = themeRef.current !== 'dark';
      ctx.clearRect(0, 0, 600, 600);

      drawAtomicOrbits(tSec, true, isLight);
      drawEffects(tSec, curState);

      const blinking = isBlinking(tSec, curState);
      compCtx.clearRect(0, 0, compCanvas.width, compCanvas.height);
      compCtx.drawImage(imgBase, 0, 0);
      if (blinking) compCtx.drawImage(imgEyes, 0, 0);

      let freq = 2.094;
      let breathAmp = cfg.isFloating ? 0.014 : 0.018;
      let swayAmp = cfg.isFloating ? 2.2 : 3.2;
      let tiltRad = 0;
      let lift = 0;

      if (curState === 'listening') {
        freq = 2.8;
        swayAmp = 2.4;
        if (!cfg.isFloating) tiltRad = 0.014 * Math.sin(tSec * 2.4);
      } else if (curState === 'speaking') {
        freq = 6.4;
        breathAmp = 0.024;
        swayAmp = 3.8;
      } else if (curState === 'happy') {
        freq = 4.6;
        breathAmp = 0.028;
        swayAmp = 4.2;
        lift = Math.abs(Math.sin(tSec * 4.0)) * (cfg.isFloating ? 9 : 12);
      }

      const floatY = cfg.isFloating ? -Math.sin(tSec * 1.745) * 5 - lift * 0.5 : -lift;
      const breath = 0.5 - 0.5 * Math.cos(tSec * freq);
      const blinkSquash = blinking && curState !== 'happy' ? 0.006 : 0;
      const sy = 1.0 + breathAmp * breath - blinkSquash;
      const sx = 1.0 - breathAmp * 0.42 * breath + blinkSquash * 0.4;
      const swayPhase = Math.sin(tSec * 2.094);

      drawShadow(Math.max(0, -floatY), breath, isLight);

      const sw = compCanvas.width;
      const sh = compCanvas.height;
      const baseScale = cfg.targetH / sh;

      ctx.save();
      ctx.translate(300, cfg.baseCenterY + floatY);
      ctx.rotate(tiltRad);
      ctx.scale(baseScale * sx, baseScale * sy);

      const stripH = 4;
      for (let y = 0; y < sh; y += stripH) {
        const hSlice = Math.min(stripH, sh - y);
        const canopyT = Math.max(0, Math.min(1, (cfg.canopyTop - y) / cfg.canopySpan));
        const canopyW = canopyT * canopyT * (3 - 2 * canopyT);
        const dx = swayAmp * swayPhase * canopyW;
        ctx.drawImage(compCanvas, 0, y, sw, hSlice, -sw * 0.5 + dx, y - cfg.pivotY, sw, hSlice + 0.6);
      }
      ctx.restore();

      drawAtomicOrbits(tSec, false, isLight);
      if (!pausedRef.current) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onLoad = () => {
      loaded += 1;
      if (loaded === 2) {
        compCanvas.width = imgBase.width;
        compCanvas.height = imgBase.height;
        rafId = requestAnimationFrame(loop);
      }
    };

    imgBase.onload = onLoad;
    imgEyes.onload = onLoad;
    imgBase.src = baseSrc;
    imgEyes.src = eyesSrc;

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [baseSrc, eyesSrc, cfg, paused, state, theme]);

  const isLight = theme === 'light';
  const outerRingColor = isLight ? 'rgba(5, 150, 105, 0.72)' : 'rgba(16, 185, 129, 0.68)';
  const innerRingColor = isLight ? 'rgba(194, 125, 0, 0.72)' : 'rgba(250, 204, 21, 0.72)';
  const haloBg = isLight ? cfg.haloBgLight : cfg.haloBgDark;

  return (
    <div
      className={className}
      role="img"
      aria-label={alt ?? `${character === 'mandarin' ? 'Mandarín' : 'Savia'} · ${state}`}
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'visible',
      }}
    >
      {halo && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: -(size * 0.0375),
              borderRadius: '50%',
              pointerEvents: 'none',
              background: haloBg,
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: size * 0.025,
              borderRadius: '50%',
              border: `1.5px dashed ${outerRingColor}`,
              pointerEvents: 'none',
              animation: `salviaSpinSlow ${state === 'listening' ? 11 : 28}s linear infinite`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: size * 0.0875,
              borderRadius: '50%',
              border: `1.5px dashed ${innerRingColor}`,
              pointerEvents: 'none',
              animation: `salviaSpinRev ${state === 'listening' ? 7 : 18}s linear infinite`,
              animationPlayState: paused ? 'paused' : 'running',
            }}
          />
          <style>{`
            @keyframes salviaSpinSlow { to { transform: rotate(360deg); } }
            @keyframes salviaSpinRev { to { transform: rotate(-360deg); } }
          `}</style>
        </>
      )}
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        style={{ position: 'relative', zIndex: 2, width: size, height: size, display: 'block' }}
      />
    </div>
  );
};
