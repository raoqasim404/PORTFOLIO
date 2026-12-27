'use client';

// Rao Qasim - https://raoqasim.vercel.app
// Landing loader ported from the Yashas reference: name letters stagger up,
// a slim progress bar fills, then the whole sheet lifts away like a curtain
// while the hero animates in underneath. Recolored to ink / cream / orange.

import React, { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface Props {
  onReveal?: () => void;
  onComplete?: () => void;
  quick?: boolean;
}

export default function GlobalPreloader({ onReveal, onComplete, quick = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const root = rootRef.current;
    const sheet = sheetRef.current;
    const bar = barRef.current;
    const pct = pctRef.current;
    if (!root || !sheet || !bar || !pct) {
      onRevealRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('pl')));

    const letters = Array.from(root.querySelectorAll<HTMLElement>('.ld-letter'));
    const loadMs = quick ? 950 : 2200;
    const startedAt = performance.now();

    // --- Entrance: letters stagger up (Yashas timing: 0.05s apart, expo.out)
    const intro = gsap.timeline();
    intro.fromTo(
      letters,
      { yPercent: 115 },
      { yPercent: 0, duration: quick ? 0.55 : 0.9, ease: 'expo.out', stagger: quick ? 0.03 : 0.05 },
      quick ? 0 : 0.15
    );

    // --- Progress: eased fill to 100 over loadMs, hard cap 4800ms
    let alive = true;
    let raf = 0;
    let lastText = '';
    let exited = false;

    const exit = () => {
      if (exited) return;
      exited = true;
      try {
        localStorage.setItem('preloader-seen-at', String(Date.now()));
      } catch {}
      const t = quick ? 0.55 : 1;
      const tl = gsap.timeline({
        onComplete: () => onCompleteRef.current?.(),
      });
      tl.to(letters, { yPercent: -115, duration: 0.5 * t, ease: 'expo.in', stagger: 0.02 }, 0);
      tl.add(() => onRevealRef.current?.(), 0.18 * t);
      tl.to(sheet, { yPercent: -100, duration: 0.85 * t, ease: 'expo.inOut' }, 0.12 * t);
      tl.set(root, { pointerEvents: 'none' }, 1 * t);
    };

    const tick = (now: number) => {
      if (!alive || exited) return;
      const elapsed = now - startedAt;
      const p = Math.min(1, elapsed / loadMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const pctValue = Math.round(eased * 100);
      bar.style.transform = `scaleX(${eased})`;
      const txt = `${pctValue}`;
      if (txt !== lastText) {
        lastText = txt;
        pct.textContent = txt;
      }
      if (p >= 1 || elapsed >= 4800) {
        exit();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      intro.kill();
      gsap.killTweensOf([sheet, root, bar, ...letters]);
    };
  }, [quick]);

  const split = (word: string) =>
    word.split('').map((ch, i) => (
      <span key={i} aria-hidden="true" className="ld-mask">
        <span className="ld-letter">{ch}</span>
      </span>
    ));

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[99999] cursor-wait select-none overflow-hidden"
    >
      <div ref={sheetRef} className="absolute inset-0 flex flex-col bg-cream text-ink will-change-transform">
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.4em] text-ink/50 sm:text-xs">
            Portfolio — 2026
          </p>
          <h1 aria-label="Rao Qasim" className="leading-none">
            <span aria-hidden="true" className="block font-display text-[clamp(3.2rem,11vw,8.5rem)] font-semibold tracking-[-0.03em]">
              {split('Rao')}
            </span>
            <span aria-hidden="true" className="serif-accent block text-[clamp(3.2rem,11vw,8.5rem)] text-accent">
              {split('Qasim')}
            </span>
          </h1>
        </div>

        <div className="px-6 pb-8 sm:px-12 sm:pb-10">
          <div className="mx-auto flex w-full max-w-3xl items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50">Loading</span>
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-ink/15" aria-hidden="true">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-accent will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="min-w-[3ch] text-right font-mono text-sm tabular-nums text-ink">
              <span ref={pctRef}>0</span>%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
