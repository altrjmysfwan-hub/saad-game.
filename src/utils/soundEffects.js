class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(val) {
    this.muted = Boolean(val);
  }

  playTone(freq, type = 'sine', duration = 0.18, delay = 0, gainVal = 0.14) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) {}
  }

  playCorrect() {
    this.playTone(523.25, 'triangle', 0.15, 0, 0.16);
    this.playTone(659.25, 'triangle', 0.15, 0.09, 0.16);
    this.playTone(783.99, 'triangle', 0.25, 0.18, 0.18);
  }

  playBonus() {
    this.playTone(880, 'sine', 0.14, 0, 0.12);
    this.playTone(1046.5, 'sine', 0.22, 0.08, 0.14);
  }

  playDuplicate() {
    this.playTone(440, 'sine', 0.14, 0, 0.12);
    this.playTone(392, 'sine', 0.18, 0.1, 0.12);
  }

  playWrong() {
    this.playTone(220, 'sawtooth', 0.2, 0, 0.1);
    this.playTone(185, 'sawtooth', 0.26, 0.12, 0.1);
  }

  playTick() {
    this.playTone(900, 'sine', 0.05, 0, 0.06);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 'triangle', 0.22, idx * 0.13, 0.16);
    });
  }
}

export const soundFX = new SoundEngine();
