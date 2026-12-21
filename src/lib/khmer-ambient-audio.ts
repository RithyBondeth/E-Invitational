/**
 * Serene, ultra-lightweight Khmer pentatonic ambient soundscape engine
 * inspired by traditional Cambodian Khim (hammered dulcimer) & warm temple silk pads.
 *
 * Zero external MP3 dependencies required for instant startup; if you later add
 * `/public/audio/music.mp3`, this controller can easily swap to an HTMLAudioElement.
 */
class KhmerAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private padOscA: OscillatorNode | null = null;
  private padOscB: OscillatorNode | null = null;
  private timer: number | null = null;
  private playing = false;
  private step = 0;

  // Serene Khmer major pentatonic (D4, E4, F#4, A4, B4, D5, E5, F#5, A5)
  private readonly melodyHz = [
    293.66, // D4
    369.99, // F#4
    440.0, // A4
    493.88, // B4
    587.33, // D5
    493.88, // B4
    440.0, // A4
    369.99, // F#4
    329.63, // E4
    440.0, // A4
    587.33, // D5
    659.25, // E5
    587.33, // D5
    440.0, // A4
    369.99, // F#4
    293.66, // D4
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1850;
      filter.Q.value = 0.7;

      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.value = 0.42;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.34;

      this.delayNode.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayNode.connect(filter);

      filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private pluckKhimNote(freq: number, velocity = 0.065) {
    if (!this.ctx || !this.delayNode || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    harmGain.gain.setValueAtTime(0.22, now);
    harmGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(env);
    harmonic.connect(harmGain);
    harmGain.connect(env);
    env.connect(this.delayNode);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 3.3);
    harmonic.stop(now + 3.3);
  }

  private startPad() {
    if (!this.ctx || !this.masterGain || this.padOscA) return;
    const now = this.ctx.currentTime;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.024, now);

    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    oscA.type = "sine";
    oscB.type = "sine";
    oscA.frequency.setValueAtTime(146.83, now); // D3
    oscB.frequency.setValueAtTime(220.0, now); // A3

    oscA.connect(padGain);
    oscB.connect(padGain);
    padGain.connect(this.masterGain);

    oscA.start(now);
    oscB.start(now);
    this.padOscA = oscA;
    this.padOscB = oscB;
  }

  private scheduleNextNote = () => {
    if (!this.playing) return;
    const freq = this.melodyHz[this.step % this.melodyHz.length];
    this.pluckKhimNote(freq, this.step % 4 === 0 ? 0.07 : 0.048);

    // Occasional gentle fifth harmony
    if (this.step % 4 === 0) {
      window.setTimeout(() => {
        if (this.playing) this.pluckKhimNote(freq * 1.5, 0.032);
      }, 280);
    }

    this.step += 1;
    const nextInterval = this.step % 4 === 0 ? 1850 : 1250;
    this.timer = window.setTimeout(this.scheduleNextNote, nextInterval);
  };

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (this.playing) return true;
    this.playing = true;
    this.startPad();

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.65, now + 1.2);

    this.scheduleNextNote();
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const khmerAudio = new KhmerAmbientAudio();
