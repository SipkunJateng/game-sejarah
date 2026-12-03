import { Position, DynamicWeatherType, WeatherConfig, WeatherState } from '../types/game';
import { Particle } from './gameEngine';

export type { DynamicWeatherType, WeatherConfig, WeatherState };

export const WEATHER_CONFIGS: Record<DynamicWeatherType, WeatherConfig> = {
  clear: {
    type: 'clear',
    name: 'Cerah',
    description: 'Langit cerah berhawa sejuk dengan pancaran sinar matahari jernih.',
    icon: 'sun',
    ambientRgb: [15, 23, 42],
    darkness: 0.14,
    windSpeed: 10,
    particleType: 'none'
  },
  rain: {
    type: 'rain',
    name: 'Hujan',
    description: 'Rintik hujan membasahi tanah dengan gemericik riak air.',
    icon: 'cloud-rain',
    ambientRgb: [12, 22, 42],
    darkness: 0.36,
    windSpeed: -68,
    particleType: 'rain'
  },
  fog: {
    type: 'fog',
    name: 'Kabut',
    description: 'Kabut lembut menyelimuti lembah dan bangunan bersejarah.',
    icon: 'cloud-fog',
    ambientRgb: [24, 34, 48],
    darkness: 0.22,
    windSpeed: 18,
    particleType: 'fog'
  },
  haze: {
    type: 'haze',
    name: 'Embun Senja',
    description: 'Bias kabut tipis dan partikel udara hangat berhembus perlahan.',
    icon: 'wind',
    ambientRgb: [30, 22, 18],
    darkness: 0.27,
    windSpeed: -24,
    particleType: 'haze'
  }
};

interface ChapterWeatherProfile {
  weights: Record<DynamicWeatherType, number>;
  durationRange: [number, number];
}

const CHAPTER_WEATHER_PROFILES: Record<string, ChapterWeatherProfile> = {
  // Babak 1: Majapahit 1350 M - cerah keemasan, kabut pagi Sungai Brantas, embun candi, sesekali hujan tropis
  ch1_nusantara_kuno: {
    weights: { clear: 0.40, fog: 0.25, haze: 0.20, rain: 0.15 },
    durationRange: [22, 34]
  },
  // Babak 2: Pelabuhan Banten 1596 M - kabut laut dermaga dan hujan pesisir
  ch2_kedatangan_eropa: {
    weights: { clear: 0.32, fog: 0.34, rain: 0.26, haze: 0.08 },
    durationRange: [20, 32]
  },
  // Babak 3: Perang Jawa 1825 M - kabut tebal perbukitan Selarong & hujan gerilya
  ch3_masa_penjajahan: {
    weights: { fog: 0.42, rain: 0.32, clear: 0.16, haze: 0.10 },
    durationRange: [18, 30]
  },
  // Babak 4: Kebangkitan Nasional Batavia 1908-1928 M - cerah kota, hujan rintik jalanan, kabut pagi
  ch4_kebangkitan_nasional: {
    weights: { clear: 0.38, rain: 0.32, fog: 0.22, haze: 0.08 },
    durationRange: [20, 32]
  },
  // Babak 5: Proklamasi 1945 - kabut fajar menyingsing dan pagi cerah bersejarah
  ch5_proklamasi_1945: {
    weights: { clear: 0.44, fog: 0.34, haze: 0.14, rain: 0.08 },
    durationRange: [22, 35]
  },
  // Babak 6: Pertempuran Surabaya 10 Nov 1945 - kabut asap pertempuran, hujan dramatis, kabut gelap
  ch6_mempertahankan_kemerdekaan: {
    weights: { haze: 0.38, rain: 0.32, fog: 0.20, clear: 0.10 },
    durationRange: [18, 28]
  }
};

const DEFAULT_PROFILE: ChapterWeatherProfile = {
  weights: { clear: 0.4, fog: 0.25, rain: 0.25, haze: 0.1 },
  durationRange: [20, 32]
};

function smoothstep(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

export class WeatherSystem {
  public current: DynamicWeatherType = 'clear';
  public target: DynamicWeatherType = 'clear';
  public transitionProgress = 1.0;
  public weatherDuration = 26;
  public transitionDuration = 6.0; // Smooth 6-second crossfade between weather phases

  private chapterId = 'ch1_nusantara_kuno';
  private timer = 0;
  private animTime = 0;

  constructor(initialWeather: DynamicWeatherType = 'clear') {
    this.current = initialWeather;
    this.target = initialWeather;
    this.transitionProgress = 1.0;
  }

  /** Pick a weighted random weather for the active chapter */
  private pickRandomWeather(chapterId: string, exclude?: DynamicWeatherType): DynamicWeatherType {
    const profile = CHAPTER_WEATHER_PROFILES[chapterId] || DEFAULT_PROFILE;
    const entries = (Object.entries(profile.weights) as [DynamicWeatherType, number][]).filter(
      ([type, weight]) => weight > 0 && type !== exclude
    );

    const totalWeight = entries.reduce((sum, [, w]) => sum + w, 0);
    if (totalWeight <= 0) return 'clear';

    let roll = Math.random() * totalWeight;
    for (const [type, weight] of entries) {
      roll -= weight;
      if (roll <= 0) {
        return type;
      }
    }
    return entries[entries.length - 1][0];
  }

  private pickNextDuration(chapterId: string): number {
    const profile = CHAPTER_WEATHER_PROFILES[chapterId] || DEFAULT_PROFILE;
    const [minDur, maxDur] = profile.durationRange;
    return minDur + Math.random() * (maxDur - minDur);
  }

  /** Set initial chapter-appropriate random weather for the era */
  public setEra(chapterId: string) {
    this.chapterId = chapterId;
    const initial = this.pickRandomWeather(chapterId);
    this.current = initial;
    this.target = initial;
    this.transitionProgress = 1.0;
    this.timer = 0;
    // Start the first weather transition slightly sooner so the player experiences living atmosphere
    this.weatherDuration = Math.max(14, this.pickNextDuration(chapterId) * 0.7);
  }

  /** Smoothly transition to a new random weather weighted by the current chapter */
  public cycleNextWeather() {
    const next = this.pickRandomWeather(this.chapterId, this.current);
    this.target = next;
    this.transitionProgress = 0;
    this.timer = 0;
    this.weatherDuration = this.pickNextDuration(this.chapterId);
  }

  /** Returns smooth intensity (0..1) of a given weather type during or after transitions */
  public getWeatherIntensity(type: DynamicWeatherType): number {
    const t = smoothstep(this.transitionProgress);
    if (this.current === type && this.target === type) return 1;
    if (this.current === type && this.target !== type) return 1 - t;
    if (this.current !== type && this.target === type) return t;
    return 0;
  }

  /** Periodic update for automatic weather transitions and subtle atmospheric particles */
  public update(
    dt: number,
    chapterId: string,
    camera: Position,
    viewportW: number,
    viewportH: number,
    spawnParticle: (p: Particle) => void
  ) {
    this.chapterId = chapterId;
    this.timer += dt;
    this.animTime += dt;

    // Smooth weather crossfade
    if (this.transitionProgress < 1.0) {
      this.transitionProgress = Math.min(1.0, this.transitionProgress + dt / this.transitionDuration);
      if (this.transitionProgress >= 1.0) {
        this.current = this.target;
      }
    } else if (this.timer >= this.weatherDuration) {
      this.cycleNextWeather();
    }

    // 1. Rain & ground splash ripples
    const rainIntensity = this.getWeatherIntensity('rain');
    if (rainIntensity > 0.04) {
      const rainDropCount = Math.max(1, Math.round(4 * rainIntensity));
      for (let i = 0; i < rainDropCount; i++) {
        if (Math.random() > rainIntensity && i > 0) continue;
        const rx = camera.x + Math.random() * (viewportW + 220) - 40;
        const ry = camera.y - 25 + Math.random() * 40;
        spawnParticle({
          x: rx,
          y: ry,
          vx: -62 + (Math.random() - 0.5) * 18,
          vy: 470 + Math.random() * 130,
          life: 0.9,
          maxLife: 0.9,
          size: 1.6,
          color: `rgba(219, 234, 254, ${(0.58 * rainIntensity).toFixed(2)})`,
          type: 'rain'
        });

        // Subtle expanding water ripple on the ground
        if (Math.random() < 0.24 * rainIntensity) {
          spawnParticle({
            x: camera.x + Math.random() * viewportW,
            y: camera.y + Math.random() * viewportH,
            vx: 0,
            vy: 0,
            life: 0.45,
            maxLife: 0.45,
            size: 2.2 + Math.random() * 2,
            color: `rgba(224, 242, 254, ${(0.42 * rainIntensity).toFixed(2)})`,
            type: 'ripple'
          });
        }
      }
    }

    // 2. Subtle drifting fog wisps
    const fogIntensity = this.getWeatherIntensity('fog');
    if (fogIntensity > 0.08 && Math.random() < 0.45 * fogIntensity) {
      spawnParticle({
        x: camera.x - 30 + Math.random() * (viewportW + 60),
        y: camera.y + Math.random() * viewportH,
        vx: 14 + Math.random() * 16,
        vy: (Math.random() - 0.5) * 6,
        life: 3.4,
        maxLife: 3.4,
        size: 18 + Math.random() * 22,
        color: `rgba(226, 232, 240, ${(0.09 * fogIntensity).toFixed(2)})`,
        type: 'fog'
      });
    }

    // 3. Subtle chapter-themed haze / ember / golden dust motes
    const hazeIntensity = this.getWeatherIntensity('haze');
    if (hazeIntensity > 0.08 && Math.random() < 0.4 * hazeIntensity) {
      const isBattleEra = this.chapterId === 'ch6_mempertahankan_kemerdekaan';
      const moteColor = isBattleEra
        ? Math.random() > 0.35
          ? `rgba(203, 213, 225, ${(0.22 * hazeIntensity).toFixed(2)})`
          : `rgba(251, 146, 60, ${(0.48 * hazeIntensity).toFixed(2)})`
        : `rgba(253, 230, 138, ${(0.34 * hazeIntensity).toFixed(2)})`;

      spawnParticle({
        x: camera.x + Math.random() * viewportW,
        y: camera.y + Math.random() * viewportH,
        vx: isBattleEra ? -22 - Math.random() * 14 : 10 + Math.random() * 12,
        vy: isBattleEra ? -12 - Math.random() * 16 : -4 - Math.random() * 8,
        life: 2.6,
        maxLife: 2.6,
        size: isBattleEra ? 1.8 + Math.random() * 2 : 2 + Math.random() * 2,
        color: moteColor,
        type: 'haze'
      });
    }
  }

  /** Calculate blended ambient darkness and color for the game lighting mask */
  public getAmbientLighting(): { color: string; darkness: number } {
    const c1 = WEATHER_CONFIGS[this.current];
    const c2 = WEATHER_CONFIGS[this.target];
    const t = smoothstep(this.transitionProgress);

    const r = Math.round(c1.ambientRgb[0] * (1 - t) + c2.ambientRgb[0] * t);
    const g = Math.round(c1.ambientRgb[1] * (1 - t) + c2.ambientRgb[1] * t);
    const b = Math.round(c1.ambientRgb[2] * (1 - t) + c2.ambientRgb[2] * t);
    const dark = c1.darkness * (1 - t) + c2.darkness * t;

    return {
      color: `rgba(${r}, ${g}, ${b}, ${dark.toFixed(2)})`,
      darkness: dark
    };
  }

  /** Render subtle atmospheric weather washes, drifting volumetric fog banks, and sunbeams */
  public renderOverlay(
    ctx: CanvasRenderingContext2D,
    camera: Position,
    viewportW: number,
    viewportH: number
  ) {
    if (viewportW <= 0 || viewportH <= 0) return;

    const viewX = Math.floor(camera.x);
    const viewY = Math.floor(camera.y);

    const clearIntensity = this.getWeatherIntensity('clear');
    const rainIntensity = this.getWeatherIntensity('rain');
    const fogIntensity = this.getWeatherIntensity('fog');
    const hazeIntensity = this.getWeatherIntensity('haze');

    ctx.save();

    // 1. Subtle warm sunbeam glow when clear
    if (clearIntensity > 0.02) {
      const sunPulse = 0.85 + Math.sin(this.animTime * 0.6) * 0.15;
      const sunGrad = ctx.createRadialGradient(
        viewX + viewportW * 0.82,
        viewY + viewportH * 0.12,
        10,
        viewX + viewportW * 0.82,
        viewY + viewportH * 0.12,
        Math.max(viewportW, viewportH) * 0.65
      );
      sunGrad.addColorStop(0, `rgba(254, 243, 199, ${(0.09 * clearIntensity * sunPulse).toFixed(3)})`);
      sunGrad.addColorStop(0.5, `rgba(253, 224, 71, ${(0.03 * clearIntensity).toFixed(3)})`);
      sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(viewX, viewY, viewportW, viewportH);
    }

    // 2. Subtle cool overcast blue-slate tint during rain
    if (rainIntensity > 0.02) {
      const rainGrad = ctx.createLinearGradient(viewX, viewY, viewX, viewY + viewportH);
      rainGrad.addColorStop(0, `rgba(15, 23, 42, ${(0.16 * rainIntensity).toFixed(3)})`);
      rainGrad.addColorStop(0.5, `rgba(30, 58, 138, ${(0.09 * rainIntensity).toFixed(3)})`);
      rainGrad.addColorStop(1, `rgba(15, 23, 42, ${(0.18 * rainIntensity).toFixed(3)})`);
      ctx.fillStyle = rainGrad;
      ctx.fillRect(viewX, viewY, viewportW, viewportH);
    }

    // 3. Soft drifting volumetric fog veil & rolling fog banks
    if (fogIntensity > 0.02) {
      // Base soft milky mist wash
      const mistGrad = ctx.createLinearGradient(viewX, viewY, viewX, viewY + viewportH);
      mistGrad.addColorStop(0, `rgba(226, 232, 240, ${(0.14 * fogIntensity).toFixed(3)})`);
      mistGrad.addColorStop(0.55, `rgba(203, 213, 225, ${(0.19 * fogIntensity).toFixed(3)})`);
      mistGrad.addColorStop(1, `rgba(241, 245, 249, ${(0.24 * fogIntensity).toFixed(3)})`);
      ctx.fillStyle = mistGrad;
      ctx.fillRect(viewX, viewY, viewportW, viewportH);

      // Slow drifting radial fog clouds across viewport
      const cloudCount = 7;
      for (let i = 0; i < cloudCount; i++) {
        const speed = 14 + (i % 3) * 7;
        const spanW = viewportW + 440;
        const driftX = ((i * 290 + this.animTime * speed - camera.x * 0.45) % spanW + spanW) % spanW - 220;
        const baseY = ((i * 157) % Math.max(200, viewportH)) + Math.sin(this.animTime * 0.35 + i * 1.7) * 28;
        const cx = viewX + driftX;
        const cy = viewY + baseY;
        const radius = 160 + (i % 3) * 55;

        const cloudGrad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
        cloudGrad.addColorStop(0, `rgba(241, 245, 249, ${(0.16 * fogIntensity).toFixed(3)})`);
        cloudGrad.addColorStop(0.55, `rgba(226, 232, 240, ${(0.08 * fogIntensity).toFixed(3)})`);
        cloudGrad.addColorStop(1, 'rgba(226, 232, 240, 0)');
        ctx.fillStyle = cloudGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Chapter-aware atmospheric haze (warm golden dusk vs Surabaya battle smoke haze)
    if (hazeIntensity > 0.02) {
      const isBattleEra = this.chapterId === 'ch6_mempertahankan_kemerdekaan';
      const topColor = isBattleEra
        ? `rgba(51, 65, 85, ${(0.20 * hazeIntensity).toFixed(3)})`
        : `rgba(217, 119, 6, ${(0.10 * hazeIntensity).toFixed(3)})`;
      const bottomColor = isBattleEra
        ? `rgba(124, 45, 18, ${(0.16 * hazeIntensity).toFixed(3)})`
        : `rgba(251, 191, 36, ${(0.14 * hazeIntensity).toFixed(3)})`;

      const hazeGrad = ctx.createLinearGradient(viewX, viewY, viewX, viewY + viewportH);
      hazeGrad.addColorStop(0, topColor);
      hazeGrad.addColorStop(1, bottomColor);
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(viewX, viewY, viewportW, viewportH);

      // Soft drifting haze puffs
      const puffCount = 5;
      for (let i = 0; i < puffCount; i++) {
        const spanW = viewportW + 380;
        const driftSign = isBattleEra ? -1 : 1;
        const driftX =
          ((i * 310 + this.animTime * 18 * driftSign - camera.x * 0.35) % spanW + spanW) % spanW - 190;
        const cx = viewX + driftX;
        const cy = viewY + ((i * 193) % Math.max(200, viewportH)) + Math.cos(this.animTime * 0.4 + i) * 20;
        const radius = 140 + (i % 2) * 50;

        const puffGrad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius);
        if (isBattleEra) {
          puffGrad.addColorStop(0, `rgba(100, 116, 139, ${(0.17 * hazeIntensity).toFixed(3)})`);
          puffGrad.addColorStop(1, 'rgba(100, 116, 139, 0)');
        } else {
          puffGrad.addColorStop(0, `rgba(253, 230, 138, ${(0.11 * hazeIntensity).toFixed(3)})`);
          puffGrad.addColorStop(1, 'rgba(253, 230, 138, 0)');
        }
        ctx.fillStyle = puffGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  /** Current UI state */
  public getState(): WeatherState {
    const active = this.transitionProgress >= 0.5 ? this.target : this.current;
    return {
      current: this.current,
      target: this.target,
      transition: this.transitionProgress,
      config: WEATHER_CONFIGS[active]
    };
  }
}
