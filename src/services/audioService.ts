/**
 * Audio Synthesizer Service for Jejak Nusantara
 * Uses HTML5 Web Audio API to procedurally generate rich period-appropriate BGM and Sound FX
 * without any external asset dependencies or copyright issues.
 */
class AudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMusicPlaying = false;
  private currentEra: string | null = null;
  private musicInterval: number | null = null;
  private ambientOscillators: OscillatorNode[] = [];

  private soundEnabled = true;
  private musicEnabled = true;
  private sfxVolume = 0.8;
  private musicVolume = 0.5;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  public init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.musicEnabled ? this.musicVolume : 0, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.soundEnabled ? this.sfxVolume : 0, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public updateSettings(soundEnabled: boolean, musicEnabled: boolean, sfxVol = 0.8, musicVol = 0.5) {
    this.soundEnabled = soundEnabled;
    this.musicEnabled = musicEnabled;
    this.sfxVolume = sfxVol;
    this.musicVolume = musicVol;

    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(musicEnabled ? musicVol : 0, this.ctx.currentTime);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(soundEnabled ? sfxVol : 0, this.ctx.currentTime);
    }
  }

  // --- SOUND EFFECTS ---

  /** Play a short dialogue typing blip */
  public playDialogueBlip(pitchOffset = 0) {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      const baseFreq = 420 + Math.random() * 80 + pitchOffset;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.08 * this.sfxVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Audio context might be suspended
    }
  }

  /** Shimmering magical discovery sound when an artifact or clue is found */
  public playArtifactDiscovery() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
      notes.forEach((freq, index) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + index * 0.08);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + index * 0.08);
        gain.gain.linearRampToValueAtTime(0.18 * this.sfxVolume, this.ctx.currentTime + index * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + index * 0.08 + 0.6);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.ctx.currentTime + index * 0.08);
        osc.stop(this.ctx.currentTime + index * 0.08 + 0.6);
      });
    } catch {
      // Ignore
    }
  }

  /** Satisfying celestial item drop bounce sound when an item drops after completing a task */
  public playItemDropSound() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const notes = [880, 1174.66, 1760]; // A5, D6, A6
      notes.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, this.ctx.currentTime + idx * 0.05 + 0.15);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.22 * this.sfxVolume, this.ctx.currentTime + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.05 + 0.5);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.ctx.currentTime + idx * 0.05);
        osc.stop(this.ctx.currentTime + idx * 0.05 + 0.5);
      });
    } catch {
      // Ignore
    }
  }

  /** Time portal vortex swoosh */
  public playTimeWarp() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.8);
      osc.frequency.exponentialRampToValueAtTime(220, this.ctx.currentTime + 1.6);

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.25 * this.sfxVolume, this.ctx.currentTime + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.6);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 1.6);
    } catch {
      // Ignore
    }
  }

  /** Mission step or objective complete */
  public playObjectiveComplete() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const chords = [587.33, 739.99, 880.00, 1174.66]; // D, F#, A, D
      chords.forEach((freq, idx) => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.06);

        gain.gain.setValueAtTime(0.01, this.ctx.currentTime + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.15 * this.sfxVolume, this.ctx.currentTime + idx * 0.06 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.06 + 0.8);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.ctx.currentTime + idx * 0.06);
        osc.stop(this.ctx.currentTime + idx * 0.06 + 0.8);
      });
    } catch {
      // Ignore
    }
  }

  /** Chapter victory fanfare */
  public playChapterCompleteFanfare() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const melody = [
        { f: 523.25, d: 0.2, t: 0 },
        { f: 659.25, d: 0.2, t: 0.2 },
        { f: 783.99, d: 0.2, t: 0.4 },
        { f: 1046.50, d: 0.6, t: 0.6 },
        { f: 880.00, d: 0.2, t: 1.2 },
        { f: 1046.50, d: 0.8, t: 1.4 },
      ];
      melody.forEach(item => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(item.f, this.ctx.currentTime + item.t);

        gain.gain.setValueAtTime(0.01, this.ctx.currentTime + item.t);
        gain.gain.linearRampToValueAtTime(0.25 * this.sfxVolume, this.ctx.currentTime + item.t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + item.t + item.d);

        osc.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(this.ctx.currentTime + item.t);
        osc.stop(this.ctx.currentTime + item.t + item.d);
      });
    } catch {
      // Ignore
    }
  }

  /** Subtle button click / interact sound */
  public playInteractSound() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, this.ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.12 * this.sfxVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch {
      // Ignore
    }
  }

  /** Step sound when walking on different terrain */
  public playStepSound() {
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140 + Math.random() * 40, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.03);

      gain.gain.setValueAtTime(0.04 * this.sfxVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    } catch {
      // Ignore
    }
  }

  /** Sweet ambient cat meow / purr */
  public playCatMeowSound() {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Classic cat meow formant sweep: Me-o-w
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.linearRampToValueAtTime(840, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12 * this.sfxVolume, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch {
      // Ignore
    }
  }

  /** Majestic vintage steam train whistle blast (TOOT-TOOT) */
  public playTrainWhistleSound() {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      // Classic two-tone steam locomotive whistle chord (E5 and G#5 with vibrato)
      const freqs = [659.25, 830.61, 987.77];
      
      freqs.forEach(freq => {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // Add subtle steam vibrato
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 1.02, now + 0.8);
        osc.frequency.linearRampToValueAtTime(freq * 0.98, now + 1.6);

        // Lowpass filter for warm resonant steam body
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18 * this.sfxVolume, now + 0.15);
        gain.gain.setValueAtTime(0.16 * this.sfxVolume, now + 1.2);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 2.2);
      });
    } catch {
      // Ignore
    }
  }

  /** Rhythmic steam locomotive chuffing sequence that accelerates */
  public playTrainChugSound(durationSec = 4.0) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      let time = 0;
      let interval = 0.45; // Start slow, speed up
      while (time < durationSec) {
        const strokeTime = now + time;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(90 + Math.random() * 20, strokeTime);
        osc.frequency.exponentialRampToValueAtTime(30, strokeTime + 0.09);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(450 + Math.random() * 100, strokeTime);
        filter.Q.setValueAtTime(1.5, strokeTime);

        gain.gain.setValueAtTime(0.18 * this.sfxVolume, strokeTime);
        gain.gain.exponentialRampToValueAtTime(0.001, strokeTime + 0.09);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);

        osc.start(strokeTime);
        osc.stop(strokeTime + 0.09);

        time += interval;
        interval = Math.max(0.12, interval * 0.92); // Accelerate!
      }
    } catch {
      // Ignore
    }
  }

  /** Ocean wave surge and bell for ancient sailing ship voyage */
  public playShipSailingSound(durationSec = 4.5) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      // 1. Ocean wave white noise whoosh using lowpass noise buffer
      const bufferSize = Math.floor(this.ctx.sampleRate * 2.5);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, now);
      filter.frequency.linearRampToValueAtTime(750, now + 1.8);
      filter.frequency.linearRampToValueAtTime(300, now + 3.8);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22 * this.sfxVolume, now + 0.8);
      gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      noise.start(now);
      noise.stop(now + durationSec);

      // 2. Ship bell chimes
      setTimeout(() => this.playBellTone(880, 1.8, 'sine', 0.2), 400);
      setTimeout(() => this.playBellTone(880, 2.0, 'sine', 0.22), 900);
    } catch {
      // Ignore
    }
  }

  /** Rhythmic horse gallop with accelerating hoofbeats and whinny */
  public playHorseGallopSound(durationSec = 4.5) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      let time = 0;
      let interval = 0.32;

      // Gallop rhythm: pair of hooves (ba-dump, ba-dump)
      while (time < durationSec) {
        const t1 = now + time;
        const t2 = t1 + 0.08;

        [t1, t2].forEach((t, idx) => {
          if (!this.ctx || !this.sfxGain) return;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          const f = this.ctx.createBiquadFilter();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(idx === 0 ? 110 : 95, t);
          osc.frequency.exponentialRampToValueAtTime(35, t + 0.07);

          f.type = 'bandpass';
          f.frequency.setValueAtTime(320 + idx * 40, t);
          f.Q.setValueAtTime(2.0, t);

          g.gain.setValueAtTime(0.24 * this.sfxVolume, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);

          osc.connect(f);
          f.connect(g);
          g.connect(this.sfxGain);

          osc.start(t);
          osc.stop(t + 0.07);
        });

        time += interval;
        interval = Math.max(0.18, interval * 0.95);
      }

      // Horse whinny pitch sweep
      setTimeout(() => {
        if (!this.ctx || !this.sfxGain || !this.soundEnabled) return;
        const whinnyOsc = this.ctx.createOscillator();
        const whinnyGain = this.ctx.createGain();
        const wNow = this.ctx.currentTime;

        whinnyOsc.type = 'sawtooth';
        whinnyOsc.frequency.setValueAtTime(650, wNow);
        whinnyOsc.frequency.linearRampToValueAtTime(920, wNow + 0.25);
        whinnyOsc.frequency.linearRampToValueAtTime(580, wNow + 0.6);

        whinnyGain.gain.setValueAtTime(0.12 * this.sfxVolume, wNow);
        whinnyGain.gain.exponentialRampToValueAtTime(0.001, wNow + 0.65);

        whinnyOsc.connect(whinnyGain);
        whinnyGain.connect(this.sfxGain);

        whinnyOsc.start(wNow);
        whinnyOsc.stop(wNow + 0.65);
      }, 500);
    } catch {
      // Ignore
    }
  }

  /** Horse carriage rolling on cobblestone with wheels and hooves */
  public playCarriageSound(durationSec = 4.5) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      this.playHorseGallopSound(durationSec);
      // Add wood wheel rumble
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(55, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12 * this.sfxVolume, now + 0.5);
      gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + durationSec);
    } catch {
      // Ignore
    }
  }

  /** Classic 1945 automobile engine revving and horn honk */
  public playVintageCarSound(durationSec = 4.5) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      // 1. Engine rumble acceleration
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(65, now);
      osc.frequency.linearRampToValueAtTime(130, now + 1.2);
      osc.frequency.linearRampToValueAtTime(160, now + 3.0);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.18 * this.sfxVolume, now + 0.3);
      gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + durationSec);

      // 2. Vintage horn "Beep-Beep"
      setTimeout(() => {
        if (!this.ctx || !this.sfxGain || !this.soundEnabled) return;
        const hNow = this.ctx.currentTime;
        const hOsc1 = this.ctx.createOscillator();
        const hOsc2 = this.ctx.createOscillator();
        const hGain = this.ctx.createGain();

        hOsc1.type = 'triangle';
        hOsc2.type = 'triangle';
        hOsc1.frequency.setValueAtTime(349.23, hNow); // F4
        hOsc2.frequency.setValueAtTime(440.0, hNow);  // A4

        hGain.gain.setValueAtTime(0.2 * this.sfxVolume, hNow);
        hGain.gain.exponentialRampToValueAtTime(0.001, hNow + 0.4);

        hOsc1.connect(hGain);
        hOsc2.connect(hGain);
        hGain.connect(this.sfxGain);

        hOsc1.start(hNow);
        hOsc2.start(hNow);
        hOsc1.stop(hNow + 0.4);
        hOsc2.stop(hNow + 0.4);
      }, 600);
    } catch {
      // Ignore
    }
  }

  /** Historic aircraft propeller engine roar */
  public playAirplaneSound(durationSec = 4.5) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.linearRampToValueAtTime(115, now + 2.0);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2 * this.sfxVolume, now + 0.6);
      gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + durationSec);
    } catch {
      // Ignore
    }
  }

  /** Dramatic rumbling thunder clap for storm weather */
  public playThunderSound(isClose = false) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const duration = isClose ? 3.5 : 2.5;

      // 1. Initial sharp lightning crack if close
      if (isClose) {
        const crackOsc = this.ctx.createOscillator();
        const crackGain = this.ctx.createGain();
        crackOsc.type = 'sawtooth';
        crackOsc.frequency.setValueAtTime(260, now);
        crackOsc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

        crackGain.gain.setValueAtTime(0.35 * this.sfxVolume, now);
        crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        crackOsc.connect(crackGain);
        crackGain.connect(this.sfxGain);

        crackOsc.start(now);
        crackOsc.stop(now + 0.15);
      }

      // 2. Rolling deep bass rumble
      const rumbleOsc = this.ctx.createOscillator();
      const rumbleGain = this.ctx.createGain();
      const rumbleFilter = this.ctx.createBiquadFilter();

      rumbleOsc.type = 'triangle';
      rumbleOsc.frequency.setValueAtTime(65, now);
      rumbleOsc.frequency.linearRampToValueAtTime(35, now + duration);

      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(160, now);
      rumbleFilter.frequency.exponentialRampToValueAtTime(50, now + duration);

      rumbleGain.gain.setValueAtTime(0.01, now);
      rumbleGain.gain.linearRampToValueAtTime((isClose ? 0.38 : 0.22) * this.sfxVolume, now + 0.25);
      rumbleGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      rumbleOsc.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(this.sfxGain);

      rumbleOsc.start(now);
      rumbleOsc.stop(now + duration);
    } catch {
      // Ignore
    }
  }

  /** Ambient gust of wind */
  public playWindGustSound(durationSec = 2.8) {
    this.init();
    if (!this.soundEnabled || !this.ctx || !this.sfxGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(170, now + durationSec * 0.4);
      osc.frequency.linearRampToValueAtTime(80, now + durationSec);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, now);
      filter.Q.setValueAtTime(1.2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12 * this.sfxVolume, now + durationSec * 0.35);
      gain.gain.linearRampToValueAtTime(0.001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + durationSec);
    } catch {
      // Ignore
    }
  }

  // --- ERA-SPECIFIC PROCEDURAL BGM ENGINE ---

  public playEraBGM(eraId: string) {
    this.init();
    if (this.currentEra === eraId && this.isMusicPlaying) return;
    this.stopBGM();

    this.currentEra = eraId;
    this.isMusicPlaying = true;
    if (!this.musicEnabled) return;

    // Start procedural looping composition based on the historical era
    let step = 0;
    const intervalTime = 1200; // ms per beat

    const playBeat = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain || !this.musicEnabled) return;

      switch (this.currentEra) {
        case 'ch1_nusantara_kuno': {
          // Gamelan Pelog / Slendro pentatonic scale tones (warm bronze gong & saron)
          // Scale approx: Pelog (E, F, G#, B, C)
          const gamelanFrequencies = [164.81, 220.0, 246.94, 329.63, 440.0, 493.88, 659.25];
          const gongTone = 82.41; // Low E gong
          
          if (step % 8 === 0) {
            this.playBellTone(gongTone, 2.5, 'triangle', 0.25);
          }
          
          const melodicNotes = [gamelanFrequencies[step % 5], gamelanFrequencies[(step * 2) % gamelanFrequencies.length]];
          const note = melodicNotes[Math.floor(Math.random() * melodicNotes.length)];
          this.playBellTone(note, 1.2, 'sine', 0.12);
          
          if (step % 4 === 2) {
            this.playBellTone(gamelanFrequencies[3], 0.8, 'sine', 0.08);
          }
          break;
        }
        case 'ch2_kedatangan_eropa': {
          // Harbor wind drone & Renaissance lute / ocean adventure scale (D minor / Dorian)
          const harborNotes = [220, 261.63, 293.66, 349.23, 440, 523.25];
          if (step % 6 === 0) {
            this.playBellTone(110, 3.0, 'sawtooth', 0.1); // Ship horn / low bass
          }
          const note = harborNotes[step % harborNotes.length];
          this.playBellTone(note, 0.8, 'triangle', 0.14);
          break;
        }
        case 'ch3_masa_penjajahan': {
          // Somber, dramatic colonial tension & Diponegoro guerrilla theme (A minor / Phrygian)
          const warNotes = [110, 130.81, 164.81, 196, 220];
          if (step % 4 === 0) {
            this.playDrumThud(0.2);
          }
          const note = warNotes[step % warNotes.length];
          this.playBellTone(note, 1.8, 'sine', 0.15);
          break;
        }
        case 'ch4_kebangkitan_nasional': {
          // Intellectual awakening, early 20th century classical violin/piano waltz (C Major / G Major)
          const awakeningNotes = [261.63, 329.63, 392.00, 523.25, 493.88, 392.00];
          const note = awakeningNotes[step % awakeningNotes.length];
          this.playBellTone(note, 0.9, 'triangle', 0.12);
          if (step % 2 === 0) {
            this.playBellTone(130.81, 1.4, 'sine', 0.1);
          }
          break;
        }
        case 'ch5_proklamasi_1945': {
          // Dramatic tension, August 1945 midnight countdown, radio telegraph beeps & solemn brass
          if (step % 4 === 0) {
            this.playMorseTelegraph();
          }
          const proklamasiNotes = [174.61, 220.0, 261.63, 349.23];
          const note = proklamasiNotes[step % proklamasiNotes.length];
          this.playBellTone(note, 2.0, 'sine', 0.15);
          break;
        }
        case 'ch6_mempertahankan_kemerdekaan': {
          // Surabaya 10 Nov - Heroic march, battle courage, brass triumph (D minor to D Major)
          if (step % 2 === 0) {
            this.playDrumThud(0.25);
          }
          const heroicNotes = [293.66, 369.99, 440.00, 587.33];
          const note = heroicNotes[step % heroicNotes.length];
          this.playBellTone(note, 0.8, 'triangle', 0.18);
          break;
        }
        default: {
          // Museum / Main Menu mystery ambient
          const menuNotes = [220, 277.18, 329.63, 440];
          this.playBellTone(menuNotes[step % menuNotes.length], 2.0, 'sine', 0.1);
        }
      }
      step++;
    };

    playBeat();
    this.musicInterval = window.setInterval(playBeat, intervalTime);
  }

  private playBellTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.1) {
    if (!this.ctx || !this.musicGain || !this.musicEnabled) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume * this.musicVolume, this.ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore
    }
  }

  private playDrumThud(volume = 0.2) {
    if (!this.ctx || !this.musicGain || !this.musicEnabled) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(100, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(volume * this.musicVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {
      // Ignore
    }
  }

  private playMorseTelegraph() {
    if (!this.ctx || !this.musicGain || !this.musicEnabled) return;
    try {
      const times = [0, 0.12, 0.24];
      times.forEach(t => {
        if (!this.ctx || !this.musicGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1000, this.ctx.currentTime + t);

        gain.gain.setValueAtTime(0.04 * this.musicVolume, this.ctx.currentTime + t);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + t + 0.06);

        osc.connect(gain);
        gain.connect(this.musicGain);

        osc.start(this.ctx.currentTime + t);
        osc.stop(this.ctx.currentTime + t + 0.06);
      });
    } catch {
      // Ignore
    }
  }

  public stopBGM() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.ambientOscillators.forEach(osc => {
      try {
        osc.stop();
      } catch {
        // Ignore
      }
    });
    this.ambientOscillators = [];
    this.isMusicPlaying = false;
    this.currentEra = null;
  }
}

export const audioService = new AudioService();
