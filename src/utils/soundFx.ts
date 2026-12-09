// Subtle Web Audio API synthesized exploration sound effects (no external audio files needed)

class SoundFxEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === "undefined") return null;
    try {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return null;

      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    gainPeak = 0.045,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playStep() {
    this.playTone(440, 0.09, "triangle", 0.03);
  }

  public playDiscover() {
    this.playTone(523.25, 0.16, "triangle", 0.04, 0);
    this.playTone(659.25, 0.22, "sine", 0.045, 0.08);
  }

  public playQuestComplete() {
    this.playTone(440, 0.14, "triangle", 0.04, 0);
    this.playTone(554.37, 0.14, "triangle", 0.04, 0.09);
    this.playTone(659.25, 0.28, "sine", 0.05, 0.18);
  }

  public playScoreUnlock() {
    this.playTone(392, 0.15, "sine", 0.035, 0);
    this.playTone(493.88, 0.15, "sine", 0.04, 0.09);
    this.playTone(587.33, 0.18, "triangle", 0.045, 0.18);
    this.playTone(783.99, 0.34, "sine", 0.05, 0.27);
  }
}

export const soundFx = new SoundFxEngine();
