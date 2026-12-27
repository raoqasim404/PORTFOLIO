'use client';

import { useEffect, useRef, useState } from 'react';
import FlowField from '@/components/canvas/FlowField';

const INK = '#11100E';
const PAPER = '#F3EEE5';
const ACCENT = '#FF4D2E';
const INTRO_MS = 3400;

interface StageMap {
  cols: number;
  rows: number;
  data: string;
}

interface PortraitMap extends StageMap {
  stages?: StageMap[];
}

interface Props {
  src?: string;
  label?: string;
  /** Hero only: after the sequence lands, keep a slow cinematic zoom
   *  breathing + periodic light sweep rendering continuously. */
  continuous?: boolean;
}

export default function AitezazPortrait({
  src = '/portrait/map',
  label = 'Portrait of Rao Qasim',
  continuous = false,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stageMaps: StageMap[] = [];
    let stageBits: Uint8Array[] = [];
    let bases: HTMLCanvasElement[] = [];
    let finalImg: HTMLImageElement | null = null;
    let dpr = 1;
    let introStart = 0;
    let introDone = reduced;
    let visible = false;
    let raf = 0;
    let destroyed = false;
    let lastDraw = 0;
    // Hold the reveal until the global preloader finishes, so the hero
    // portrait animates in after the preloader instead of behind it.
    let preloaderDone = reduced || (window as any).__preloaderDone === true;
    const onPreloaderComplete = () => {
      preloaderDone = true;
      schedule();
    };

    const finishing = (g: CanvasRenderingContext2D) => {
      const gr = g.createRadialGradient(
        canvas.width / 2,
        canvas.height * 0.46,
        canvas.height * 0.22,
        canvas.width / 2,
        canvas.height * 0.5,
        canvas.height * 0.8,
      );
      gr.addColorStop(0, 'rgba(0,0,0,0)');
      gr.addColorStop(1, 'rgba(0,0,0,0.62)');
      g.fillStyle = gr;
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.globalAlpha = 0.07;
      g.fillStyle = '#000';
      const step = Math.max(2, Math.round(3 * dpr));
      for (let y = 0; y < canvas.height; y += step) g.fillRect(0, y, canvas.width, 1);
      g.globalAlpha = 1;
    };

    const buildBase = (map: StageMap, bits: Uint8Array, isFinal: boolean) => {
      const off = document.createElement('canvas');
      off.width = canvas.width;
      off.height = canvas.height;
      const octx = off.getContext('2d');
      if (!octx) return off;

      // Final stage: render the crisp dithered portrait image itself
      // (cover-fit), so the sequence lands on the clean fine-dot image.
      if (isFinal && finalImg && finalImg.naturalWidth) {
        const iw = finalImg.naturalWidth;
        const ih = finalImg.naturalHeight;
        const scale = Math.max(off.width / iw, off.height / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        octx.drawImage(finalImg, (off.width - dw) / 2, (off.height - dh) / 2, dw, dh);
        return off;
      }

      const { cols, rows } = map;
      const scale = Math.max(canvas.width / cols, canvas.height / rows);
      const ox = (canvas.width - cols * scale) / 2;
      const oy = (canvas.height - rows * scale) / 2;
      const cellSize = Math.ceil(scale);
      octx.fillStyle = INK;
      octx.fillRect(0, 0, off.width, off.height);
      octx.fillStyle = PAPER;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const n = j * cols + i;
          if (!(bits[n >> 3] & (1 << (n & 7)))) continue;
          octx.fillRect(Math.floor(ox + i * scale), Math.floor(oy + j * scale), cellSize, cellSize);
        }
      }
      finishing(octx);
      return off;
    };

    const buildBases = () => {
      if (!canvas.width || !stageMaps.length) return;
      bases = stageMaps.map((m, i) => buildBase(m, stageBits[i], i === stageMaps.length - 1));
    };

    const drawFinal = (now: number) => {
      const W = canvas.width;
      const H = canvas.height;
      const base = bases[bases.length - 1];
      if (!continuous || reduced) {
        ctx.drawImage(base, 0, 0);
        return;
      }
      // Throttle continuous rendering to ~30fps — smooth, never laggy.
      if (now - lastDraw < 33) return;
      lastDraw = now;

      const t = now - (introStart || now);
      // Slow cinematic zoom breathing (9s in/out) + gentle vertical drift —
      // the portrait feels alive without ever leaving the frame.
      const breathe = 1.035 + 0.03 * (0.5 - 0.5 * Math.cos((t / 9000) * Math.PI * 2)); // min zoom keeps drift covered
      const driftY = Math.sin((t / 13000) * Math.PI * 2) * H * 0.014;
      const dw = W * breathe;
      const dh = H * breathe;
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(base, (W - dw) / 2, (H - dh) / 2 + driftY, dw, dh);

      // Periodic light sweep every 7s (1.5s pass).
      const cycle = t % 7000;
      if (cycle < 1500) {
        const p = cycle / 1500;
        const cx = (-0.4 + p * 1.8) * W;
        const grad = ctx.createLinearGradient(cx - W * 0.28, 0, cx + W * 0.28, 0);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.13)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,77,46,0.22)';
        ctx.fillRect(cx, 0, Math.max(1, Math.round(dpr)), H);
      }
    };

    const render = (now: number) => {
      raf = 0;
      if (destroyed || !bases.length) return;
      const W = canvas.width;
      const H = canvas.height;

      if (introDone) {
        drawFinal(now);
        if (continuous && !reduced && visible) schedule();
        return;
      }
      if (!visible) return;
      if (!preloaderDone) {
        schedule();
        return;
      }
      if (!introStart) introStart = now;

      const elapsed = now - introStart;
      const segment = INTRO_MS / bases.length;
      const stageIdx = Math.min(bases.length - 1, Math.floor(elapsed / segment));
      const local = Math.min(1, Math.max(0, (elapsed - stageIdx * segment) / segment));
      // Wipe sweeps in the first 72% of each stage, then holds the refined image.
      const wipe = Math.min(1, local / 0.72);
      const eased = 1 - Math.pow(1 - wipe, 3);
      const clipH = eased * H * 1.02;

      if (stageIdx === 0) {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, W, H);
      } else {
        ctx.drawImage(bases[stageIdx - 1], 0, 0);
      }

      if (clipH > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, W, clipH);
        ctx.clip();
        ctx.drawImage(bases[stageIdx], 0, 0);
        ctx.restore();
      }

      if (wipe < 1) {
        ctx.fillStyle = ACCENT;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(0, Math.min(H, clipH), W, Math.max(1, Math.round(dpr)));
        ctx.globalAlpha = 1;
      }

      if (elapsed >= INTRO_MS) {
        introDone = true;
      }
      schedule();
    };

    const schedule = () => {
      if (!raf && !destroyed) raf = requestAnimationFrame(render);
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      buildBases();
      if (!introDone && !introStart) {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      schedule();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { threshold: 0.3 },
    );
    io.observe(wrap);
    window.addEventListener('preloaderComplete', onPreloaderComplete);

    const ro = new ResizeObserver(() => resize());
    ro.observe(wrap);

    const decode = (data: string) => {
      const raw = atob(data);
      const arr = new Uint8Array(raw.length);
      for (let k = 0; k < raw.length; k++) arr[k] = raw.charCodeAt(k);
      return arr;
    };

    const loadFinalImage = () =>
      new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image();
        const timer = window.setTimeout(() => resolve(null), 2500);
        img.onload = () => {
          window.clearTimeout(timer);
          resolve(img);
        };
        img.onerror = () => {
          window.clearTimeout(timer);
          resolve(null);
        };
        img.src = '/portrait-final-img.webp';
      });

    Promise.all([
      fetch(src).then((r) => {
        if (!r.ok) throw new Error('missing');
        return r.json() as Promise<PortraitMap>;
      }),
      loadFinalImage(),
    ])
      .then(([m, img]) => {
        if (destroyed) return;
        finalImg = img;
        const stages = m.stages && m.stages.length ? m.stages : [m];
        stageMaps = stages;
        stageBits = stages.map((s) => decode(s.data));
        resize();
      })
      .catch(() => {
        if (!destroyed) setFailed(true);
      });

    return () => {
      destroyed = true;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('preloaderComplete', onPreloaderComplete);
      io.disconnect();
      ro.disconnect();
    };
  }, [src, continuous]);

  if (failed) return <FlowField />;

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} role="img" aria-label={label} className="block h-full w-full" />
    </div>
  );
}
