/**
 * Web Audio API Tactile Sound Engine & Global Audio Controller
 * Synthesizes zero-latency acoustic clicks, micro-ticks, and atmospheric resonance.
 */

class SoundController {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private enabled: boolean = true;

  constructor() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("raoqasim_sound_enabled");
      this.enabled = stored !== null ? stored === "true" : true;
    }
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        // Master chain: instruments feed a gain stage into a gentle limiter,
        // so raising levels adds loudness without harsh clipping.
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 12;
        comp.attack.value = 0.002;
        comp.release.value = 0.12;
        comp.connect(this.ctx.destination);
        this.master = this.ctx.createGain();
        this.master.connect(comp);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Create + resume the context inside a real user gesture (autoplay policy).
  public unlock() {
    this.getAudioContext();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (typeof window !== "undefined") {
      localStorage.setItem("raoqasim_sound_enabled", String(val));
    }
  }

  // 1. Tactile Mechanical Click (Button & Link Presses)
  public playClick(volume = 0.35) {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.035);

      filter.type = "highpass";
      filter.frequency.setValueAtTime(400, t);

      gain.gain.setValueAtTime(volume * 4.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master ?? ctx.destination);

      osc.start(t);
      osc.stop(t + 0.08);
    } catch {
      // AudioContext unavailable
    }
  }

  // 2. Micro-Hover Acoustic Tick
  public playHover(volume = 0.15) {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.02);

      gain.gain.setValueAtTime(volume * 2.9, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

      osc.connect(gain);
      gain.connect(this.master ?? ctx.destination);

      osc.start(t);
      osc.stop(t + 0.04);
    } catch {
      // AudioContext unavailable
    }
  }

  // 3. Scramble Chatter Sound
  public playScramble(volume = 0.18) {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Random high click freq
      const freq = 1200 + Math.random() * 800;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(volume * 2.7, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

      osc.connect(gain);
      gain.connect(this.master ?? ctx.destination);

      osc.start(t);
      osc.stop(t + 0.035);
    } catch {
      // AudioContext unavailable
    }
  }

  // 4. Universe Deep Focus Impact
  public playFocus(volume = 0.45) {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.35);

      gain.gain.setValueAtTime(volume * 2.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);

      osc.connect(gain);
      gain.connect(this.master ?? ctx.destination);

      osc.start(t);
      osc.stop(t + 0.4);
    } catch {
      // AudioContext unavailable
    }
  }

  // 5. Konami Easter Egg Arpeggio
  public playKonami() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99]; // C Major arpeggio
      notes.forEach((freq, idx) => {
        const t = ctx.currentTime + idx * 0.08;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.6, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(this.master ?? ctx.destination);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    } catch {
      // AudioContext unavailable
    }
  }

}

export const soundManager = new SoundController();

import { useState, useEffect, useCallback } from "react";

export function useAudioManager() {
  const [enabled, setEnabled] = useState(soundManager.isEnabled());

  const toggleSound = useCallback(() => {
    const next = !soundManager.isEnabled();
    soundManager.setEnabled(next);
    setEnabled(next);
  }, []);

  useEffect(() => {
    // 1. Global Click Sound Interceptor
    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("button, a, [role='button']");
      if (!target || target.closest("[data-no-click-sfx='true']")) return;
      soundManager.playClick();
    };

    // Unlock audio on the very first real gesture so hover SFX work too.
    const handleUnlock = () => soundManager.unlock();
    window.addEventListener("pointerdown", handleUnlock, { passive: true });
    window.addEventListener("keydown", handleUnlock);

    window.addEventListener("click", handleGlobalClick, { capture: true });

    // 2. Konami Code Easter Egg (↑ ↑ ↓ ↓ ← → ← → B A)
    const konamiSequence = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a"
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === konamiSequence[konamiIndex].toLowerCase()) {
        konamiIndex++;
        if (konamiIndex === konamiSequence.length) {
          konamiIndex = 0;
          soundManager.playKonami();
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
      window.removeEventListener("click", handleGlobalClick, { capture: true });
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return {
    soundEnabled: enabled,
    toggleSound,
    playClick: () => soundManager.playClick(),
    playHover: () => soundManager.playHover(),
    playScramble: () => soundManager.playScramble(),
    playFocus: () => soundManager.playFocus(),
  };
}
