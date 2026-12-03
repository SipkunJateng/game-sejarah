import React, { useEffect, useRef, useCallback } from 'react';
import { FastForward, SkipForward, Sparkles } from 'lucide-react';
import { audioService } from '../services/audioService';
import { Chapter } from '../types/game';

interface TimeTravelTransitionProps {
  fromChapter: Chapter;
  toChapter?: Chapter;
  onComplete: () => void;
}

export type TimeVehicleType = 'ship' | 'horse' | 'carriage' | 'train' | 'car' | 'plane';

export function getVehicleTypeForEra(chapterId: string): TimeVehicleType {
  switch (chapterId) {
    case 'ch1_nusantara_kuno':
      return 'ship';
    case 'ch2_kedatangan_eropa':
      return 'horse';
    case 'ch3_masa_penjajahan':
      return 'carriage';
    case 'ch4_kebangkitan_nasional':
      return 'train';
    case 'ch5_proklamasi_1945':
      return 'car';
    case 'ch6_mempertahankan_kemerdekaan':
    default:
      return 'plane';
  }
}

export function getVehicleInfo(type: TimeVehicleType) {
  switch (type) {
    case 'ship':
      return {
        name: 'Kapal Layar Jung Samudera',
        actionTitle: 'Berlayar Menembus Gelombang Waktu',
        description: 'Mengarungi samudera Nusantara dengan kapal layar bercadik dan layar pinisi menuju abad perdagangan baru.',
        badge: '⚓ PELAYARAN LINTAS ZAMAN',
        color: '#38bdf8'
      };
    case 'horse':
      return {
        name: 'Kuda Ksatria Waktu',
        actionTitle: 'Memacu Kuda Menembus Cakrawala Sejarah',
        description: 'Menunggangi kuda tangguh melintasi padang sabana dan benteng pelabuhan menuju pergolakan abad ke-19.',
        badge: '🐎 PACUAN LINTAS ZAMAN',
        color: '#f59e0b'
      };
    case 'carriage':
      return {
        name: 'Kereta Kuda Pusaka (Andong)',
        actionTitle: 'Melaju dengan Kereta Kuda Berhias',
        description: 'Membelah pedesaan Jawa dan jalanan berbatu menuju fajar pergerakan nasional awal abad ke-20.',
        badge: '🎠 KERETA KUDA LINTAS ZAMAN',
        color: '#fbbf24'
      };
    case 'train':
      return {
        name: 'Kereta Uap Klasik Lintas Waktu',
        actionTitle: 'Meluncur di Jalur Rel Menembus Waktu',
        description: 'Lokomotif uap bersejarah melaju kencang di atas rel baja membawa semangat persatuan menuju tahun 1945.',
        badge: '🚂 KERETA UAP LINTAS ZAMAN',
        color: '#38bdf8'
      };
    case 'car':
      return {
        name: 'Mobil Klasik Perjuangan 1945',
        actionTitle: 'Menderu Bersama Mobil Pejuang Kemerdekaan',
        description: 'Mobil terbuka berhiaskan Sang Saka Merah Putih melesat kencang menuju medan mempertahankan kedaulatan bangsa.',
        badge: '🚗 MOBIL PERJUANGAN 1945',
        color: '#ef4444'
      };
    case 'plane':
    default:
      return {
        name: 'Pesawat Sayap Merdeka (RI-001)',
        actionTitle: 'Terbang Membelah Angkasa Dirgantara',
        description: 'Sayap pesawat bersejarah mengarungi langit Nusantara menyongsong masa depan Indonesia merdeka.',
        badge: '✈️ SAYAP MERDEKA LINTAS ZAMAN',
        color: '#10b981'
      };
  }
}

interface ParticlePoolItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxSize: number;
  opacity: number;
  col: string;
  alive: boolean;
}

export const TimeTravelTransition: React.FC<TimeTravelTransitionProps> = ({
  fromChapter,
  toChapter,
  onComplete
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const yearTextRef = useRef<HTMLSpanElement | null>(null);

  const vehicleType = getVehicleTypeForEra(fromChapter.id);
  const vehicleInfo = getVehicleInfo(vehicleType);

  // Store onComplete in a ref so changes in parent re-render never recreate timers or get stuck
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const hasFinishedRef = useRef(false);
  const isExitingRef = useRef(false);
  const exitProgressRef = useRef(0);

  const finishTransition = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    onCompleteRef.current();
  }, []);

  // Trigger rapid graceful exit flash
  const triggerExit = useCallback(() => {
    if (hasFinishedRef.current || isExitingRef.current) return;
    isExitingRef.current = true;
  }, []);

  // Dedicated Vehicle Sound Effects
  useEffect(() => {
    switch (vehicleType) {
      case 'ship':
        audioService.playShipSailingSound(3.8);
        break;
      case 'horse':
        audioService.playHorseGallopSound(3.8);
        break;
      case 'carriage':
        audioService.playCarriageSound(3.8);
        break;
      case 'train':
        audioService.playTrainWhistleSound();
        audioService.playTrainChugSound(3.8);
        break;
      case 'car':
        audioService.playVintageCarSound(3.8);
        break;
      case 'plane':
      default:
        audioService.playAirplaneSound(3.8);
        break;
    }
  }, [vehicleType]);

  // Main Canvas Render & Animation Loop (Rock-solid 60/120fps with Zero React Re-render Thrashing)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;
    let lastTimestamp = performance.now();
    const startTime = performance.now();
    const totalDurationMs = 3800;

    const startNum = parseInt(fromChapter.yearRange.replace(/[^0-9]/g, '').slice(0, 4), 10) || 1350;
    const targetNum = toChapter
      ? parseInt(toChapter.yearRange.replace(/[^0-9]/g, '').slice(0, 4), 10) || 1945
      : startNum + 100;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Pre-allocated Particle Pool (Zero GC allocation during playback)
    const MAX_FX_PARTICLES = 80;
    const fxParticles: ParticlePoolItem[] = Array.from({ length: MAX_FX_PARTICLES }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 0,
      maxSize: 0,
      opacity: 0,
      col: '#ffffff',
      alive: false
    }));
    let particleCursor = 0;

    const emitParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      maxSize: number,
      opacity: number,
      col: string
    ) => {
      const p = fxParticles[particleCursor];
      p.x = x;
      p.y = y;
      p.vx = vx;
      p.vy = vy;
      p.size = size;
      p.maxSize = maxSize;
      p.opacity = opacity;
      p.col = col;
      p.alive = true;
      particleCursor = (particleCursor + 1) % MAX_FX_PARTICLES;
    };

    // Pre-allocated Warp Speed Streaks
    const warpStars: { x: number; y: number; length: number; speed: number; col: string; width: number }[] = [];
    for (let i = 0; i < 90; i++) {
      warpStars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        length: 30 + Math.random() * 110,
        speed: 750 + Math.random() * 950,
        col: Math.random() > 0.4 ? '#38bdf8' : Math.random() > 0.5 ? '#f59e0b' : '#a855f7',
        width: 1 + Math.random() * 2
      });
    }

    // Concentric Dimensional Vortex Rings
    const ringCount = 8;

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      time += dt;

      const w = canvas.width;
      const h = canvas.height;

      // Calculate smooth overall transition progress
      const elapsedMs = now - startTime;
      let rawProgress = Math.min(1, Math.max(0, elapsedMs / totalDurationMs));

      // If user triggered skip/exit early, accelerate exit
      if (isExitingRef.current) {
        exitProgressRef.current = Math.min(1, exitProgressRef.current + dt * 4.2);
        if (exitProgressRef.current >= 1) {
          finishTransition();
          return;
        }
      }

      // Smooth Ease-in-out cosmic velocity curve
      const speedMult = 1.0 + Math.sin(rawProgress * Math.PI) * 2.8;

      // Update DOM nodes directly without triggering React re-renders!
      const pct = Math.min(100, Math.round(rawProgress * 100));
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${pct}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (yearTextRef.current) {
        const curYear = Math.round(startNum + (targetNum - startNum) * Math.pow(rawProgress, 1.4));
        yearTextRef.current.textContent = `${curYear} Masehi`;
      }

      // Check if automatic duration completed
      if (rawProgress >= 1 && !isExitingRef.current) {
        isExitingRef.current = true;
      }

      // 1. DYNAMIC SPACE-TIME WARP VOID BACKGROUND
      const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.7);
      if (vehicleType === 'ship') {
        bgGrad.addColorStop(0, '#0284c7');
        bgGrad.addColorStop(0.3, '#0369a1');
        bgGrad.addColorStop(0.65, '#082f49');
        bgGrad.addColorStop(1, '#020617');
      } else if (vehicleType === 'horse') {
        bgGrad.addColorStop(0, '#b45309');
        bgGrad.addColorStop(0.35, '#292524');
        bgGrad.addColorStop(0.7, '#14532d');
        bgGrad.addColorStop(1, '#020617');
      } else if (vehicleType === 'carriage') {
        bgGrad.addColorStop(0, '#d97706');
        bgGrad.addColorStop(0.35, '#451a03');
        bgGrad.addColorStop(0.7, '#1e1b4b');
        bgGrad.addColorStop(1, '#020617');
      } else if (vehicleType === 'train') {
        bgGrad.addColorStop(0, '#0284c7');
        bgGrad.addColorStop(0.35, '#1e293b');
        bgGrad.addColorStop(0.7, '#0f172a');
        bgGrad.addColorStop(1, '#020617');
      } else if (vehicleType === 'car') {
        bgGrad.addColorStop(0, '#dc2626');
        bgGrad.addColorStop(0.35, '#1e1b4b');
        bgGrad.addColorStop(0.7, '#0f172a');
        bgGrad.addColorStop(1, '#020617');
      } else {
        bgGrad.addColorStop(0, '#38bdf8');
        bgGrad.addColorStop(0.35, '#1e1b4b');
        bgGrad.addColorStop(0.7, '#0284c7');
        bgGrad.addColorStop(1, '#020617');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. DIMENSIONAL VORTEX EXPANDING RINGS
      ctx.save();
      for (let r = 0; r < ringCount; r++) {
        const ringPhase = (time * 0.9 + r / ringCount) % 1;
        const ringRadius = Math.pow(ringPhase, 1.8) * Math.hypot(w, h) * 0.65;
        const ringAlpha = Math.sin(ringPhase * Math.PI) * 0.35 * (speedMult / 2.5);
        if (ringAlpha > 0.02) {
          ctx.strokeStyle = r % 2 === 0 ? `rgba(56, 189, 248, ${ringAlpha})` : `rgba(245, 158, 11, ${ringAlpha})`;
          ctx.lineWidth = 1.5 + ringPhase * 6;
          ctx.beginPath();
          ctx.ellipse(w * 0.5, h * 0.5, ringRadius * 1.3, ringRadius * 0.75, Math.sin(time * 0.5) * 0.1, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 3. WARP SPEED STREAKS
      for (const st of warpStars) {
        st.x -= st.speed * dt * speedMult;
        if (st.x < -st.length) {
          st.x = w + Math.random() * 140;
          st.y = Math.random() * h;
        }
        ctx.strokeStyle = st.col;
        ctx.lineWidth = st.width;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.length * speedMult, st.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1.0;

      // 4. VEHICLE SPECIFIC ANIMATION DRAWINGS
      const groundY = h * 0.72;
      switch (vehicleType) {
        // ==========================================
        // 1. SHIP: JUNG SAMUDERA MAJAPAHIT (1350 M)
        // ==========================================
        case 'ship': {
          const waterY = h * 0.68;
          const shipX = w * 0.44;
          const bob = Math.sin(time * 3.5) * 12;
          const pitch = Math.sin(time * 2.8) * 0.05;
          const shipY = waterY + bob;

          // Multi-layer oceanic waves with foam crests
          const waveCount = 5;
          for (let layer = 0; layer < waveCount; layer++) {
            ctx.fillStyle = layer % 2 === 0 ? 'rgba(3, 105, 161, 0.78)' : 'rgba(2, 132, 199, 0.65)';
            ctx.beginPath();
            ctx.moveTo(0, h);
            for (let x = 0; x <= w; x += 25) {
              const wy = waterY + 18 + layer * 14 + Math.sin(x * 0.016 - time * 8 * speedMult + layer * 1.2) * (13 + layer * 3);
              ctx.lineTo(x, wy);
            }
            ctx.lineTo(w, h);
            ctx.closePath();
            ctx.fill();

            // Foam crest
            ctx.strokeStyle = 'rgba(241, 245, 249, 0.45)';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 30) {
              const wy = waterY + 16 + layer * 14 + Math.sin(x * 0.016 - time * 8 * speedMult + layer * 1.2) * (13 + layer * 3);
              if (x === 0) ctx.moveTo(x, wy);
              else ctx.lineTo(x, wy);
            }
            ctx.stroke();
          }

          // Sea foam wake particles
          if (Math.random() < 0.7) {
            emitParticle(
              shipX + 115,
              shipY + 22,
              -(290 + Math.random() * 200) * speedMult,
              -(50 + Math.random() * 70),
              4 + Math.random() * 5,
              18 + Math.random() * 12,
              0.8,
              '#e0f2fe'
            );
          }
          if (Math.random() < 0.5) {
            emitParticle(
              shipX - 120,
              shipY + 18,
              -(220 + Math.random() * 150) * speedMult,
              -(30 + Math.random() * 40),
              3 + Math.random() * 4,
              16 + Math.random() * 10,
              0.6,
              '#bae6fd'
            );
          }

          ctx.save();
          ctx.translate(shipX, shipY);
          ctx.rotate(pitch);

          // Ship Hull (Majapahit Ocean-Going Jung)
          ctx.fillStyle = '#5c2b09';
          ctx.beginPath();
          ctx.moveTo(-130, -12);
          ctx.bezierCurveTo(-100, 52, 95, 52, 138, -6);
          ctx.lineTo(156, -30);
          ctx.lineTo(118, -25);
          ctx.lineTo(-98, -25);
          ctx.lineTo(-130, -12);
          ctx.closePath();
          ctx.fill();

          // Golden sheer line and trim
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          // Wooden Planking lines
          ctx.strokeStyle = '#3d1a04';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-120, 2);
          ctx.quadraticCurveTo(5, 30, 126, 2);
          ctx.moveTo(-108, 18);
          ctx.quadraticCurveTo(5, 40, 108, 18);
          ctx.stroke();

          // Stern Castle (Buritan Bertingkat)
          ctx.fillStyle = '#78350f';
          ctx.fillRect(-115, -46, 38, 22);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.strokeRect(-115, -46, 38, 22);

          // Royal Surya Majapahit Bronze & Gold Shields along gunwale
          for (let s = -75; s <= 75; s += 26) {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.arc(s, -14, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(s, -14, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#92400e';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Ornate Golden Dragon / Garuda Figurehead at Bow
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(140, -18);
          ctx.quadraticCurveTo(160, -32, 168, -44);
          ctx.lineTo(162, -48);
          ctx.lineTo(152, -42);
          ctx.quadraticCurveTo(144, -32, 134, -22);
          ctx.closePath();
          ctx.fill();
          // Dragon head with snout and ruby eye
          ctx.beginPath();
          ctx.arc(162, -46, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(163, -48, 2, 0, Math.PI * 2);
          ctx.fill();

          // 2 Towering Masts with Tiered Billowing Sails
          [-42, 48].forEach((mastX, idx) => {
            const mastH = idx === 0 ? 116 : 100;
            // Wooden Mast pole
            ctx.fillStyle = '#3e1f07';
            ctx.fillRect(mastX - 4.5, -mastH - 24, 9, mastH + 6);
            // Sail yards (horizontal crossbeams)
            ctx.fillStyle = '#78350f';
            ctx.fillRect(mastX - 48, -mastH - 14, 96, 4.5);
            ctx.fillRect(mastX - 38, -mastH / 2 - 16, 76, 4.5);

            const sailBelly = Math.sin(time * 6.5) * 6 + 20;

            // Upper Tier Sail
            ctx.fillStyle = idx === 0 ? '#f8fafc' : '#dc2626';
            ctx.beginPath();
            ctx.moveTo(mastX - 42, -mastH - 12);
            ctx.quadraticCurveTo(mastX + sailBelly, -mastH * 0.76, mastX + 46, -mastH / 2 - 16);
            ctx.lineTo(mastX - 36, -mastH / 2 - 16);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Lower Tier Sail
            ctx.fillStyle = idx === 0 ? '#dc2626' : '#f8fafc';
            ctx.beginPath();
            ctx.moveTo(mastX - 36, -mastH / 2 - 16);
            ctx.quadraticCurveTo(mastX + sailBelly * 0.85, -20, mastX + 40, -24);
            ctx.lineTo(mastX - 32, -24);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Majapahit Golden Swallowtail Pennant Flag
            const pennantWave = Math.sin(time * 14 + idx) * 7;
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.moveTo(mastX + 4, -mastH - 24);
            ctx.lineTo(mastX + 42 + pennantWave, -mastH - 19);
            ctx.lineTo(mastX + 4, -mastH - 14);
            ctx.closePath();
            ctx.fill();
          });

          // Helmsman & Steering Oar
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(-18, -44, 15, 20);
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(-10, -50, 7.5, 0, Math.PI * 2);
          ctx.fill();
          // Javanese Udeng Headband
          ctx.fillStyle = '#b45309';
          ctx.fillRect(-17, -56, 15, 6);
          // Steering tiller
          ctx.strokeStyle = '#3e1f07';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(-12, -38);
          ctx.lineTo(-30, -28);
          ctx.stroke();

          ctx.restore();
          break;
        }

        // ==========================================
        // 2. HORSE: KUDA KSATRIA WAKTU (1825 M)
        // ==========================================
        case 'horse': {
          const horseX = w * 0.46;
          const gallopSpeed = 16;
          const phase = (time * gallopSpeed) % (Math.PI * 2);
          const bodyBob = Math.sin(phase) * 12;
          const bodyTilt = Math.cos(phase) * 0.1;
          const horseY = groundY - 22 + bodyBob;

          // Parallax Ground Turf
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, groundY + 16, w, 50);
          ctx.fillStyle = '#166534';
          ctx.fillRect(0, groundY + 12, w, 6);

          const turfSpacing = 40;
          const turfOffset = (time * 1200 * speedMult) % turfSpacing;
          ctx.fillStyle = '#22c55e';
          for (let tx = -turfSpacing; tx < w + turfSpacing; tx += turfSpacing) {
            ctx.fillRect(tx - turfOffset, groundY + 10, 16, 4);
          }

          // Hoof Dust Particles
          if (Math.random() < 0.65) {
            emitParticle(
              horseX - 55,
              groundY + 10,
              -(270 + Math.random() * 220) * speedMult,
              -(40 + Math.random() * 70),
              5 + Math.random() * 6,
              22 + Math.random() * 14,
              0.75,
              '#78350f'
            );
          }

          ctx.save();
          ctx.translate(horseX, horseY);
          ctx.rotate(bodyTilt);

          const horseColor = '#451a03'; // Rich dark chestnut coat
          const highlightColor = '#5c2b09';

          // Galloping Leg Calculations (4 Articulated Limbs with Hocks, Knees & Hooves)
          const hindPhase1 = Math.sin(phase);
          const hindPhase2 = Math.sin(phase + 0.9);
          const forePhase1 = Math.sin(phase + Math.PI);
          const forePhase2 = Math.sin(phase + Math.PI + 0.9);

          // Helper to draw an articulated horse leg with hoof
          const drawHindLeg = (startX: number, p: number, isFar: boolean) => {
            const hockX = startX - 18 + p * 16;
            const hockY = 18 - Math.max(0, p * 8);
            const hoofX = hockX - 16 + p * 26;
            const hoofY = 38 - Math.max(0, -p * 10);

            ctx.strokeStyle = isFar ? '#2e1202' : horseColor;
            ctx.lineWidth = isFar ? 6 : 7;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(startX, 0);
            ctx.lineTo(hockX, hockY);
            ctx.lineTo(hoofX, hoofY);
            ctx.stroke();

            // Dark Hoof
            ctx.fillStyle = '#18181b';
            ctx.beginPath();
            ctx.rect(hoofX - 4, hoofY - 2, 8, 6);
            ctx.fill();
            // Golden shoe rim
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(hoofX - 4, hoofY + 3, 8, 2);
          };

          const drawForeLeg = (startX: number, p: number, isFar: boolean) => {
            const kneeX = startX + 16 + p * 18;
            const kneeY = 16 - Math.max(0, p * 10);
            const hoofX = kneeX + 14 + p * 24;
            const hoofY = 38 - Math.max(0, -p * 12);

            ctx.strokeStyle = isFar ? '#2e1202' : horseColor;
            ctx.lineWidth = isFar ? 6 : 7;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(startX, 0);
            ctx.lineTo(kneeX, kneeY);
            ctx.lineTo(hoofX, hoofY);
            ctx.stroke();

            // Dark Hoof
            ctx.fillStyle = '#18181b';
            ctx.beginPath();
            ctx.rect(hoofX - 4, hoofY - 2, 8, 6);
            ctx.fill();
            // Golden shoe rim
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(hoofX - 4, hoofY + 3, 8, 2);
          };

          // 1. Far Legs (Drawn behind body)
          drawHindLeg(-44, hindPhase2, true);
          drawForeLeg(42, forePhase2, true);

          // 2. Horse Barrel / Torso & Haunches
          ctx.fillStyle = horseColor;
          // Haunch (rump)
          ctx.beginPath();
          ctx.ellipse(-38, -8, 26, 20, -0.2, 0, Math.PI * 2);
          ctx.fill();
          // Front shoulder
          ctx.beginPath();
          ctx.ellipse(32, -8, 22, 18, 0.25, 0, Math.PI * 2);
          ctx.fill();
          // Central Barrel
          ctx.beginPath();
          ctx.ellipse(0, -6, 52, 22, 0, 0, Math.PI * 2);
          ctx.fill();

          // Subtle muscle highlight
          ctx.fillStyle = highlightColor;
          ctx.beginPath();
          ctx.ellipse(2, -10, 42, 14, 0, 0, Math.PI * 2);
          ctx.fill();

          // 3. Luxurious Flowing Tail
          const tailWave = Math.sin(time * 22) * 12;
          ctx.strokeStyle = '#18181b';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-54, -10);
          ctx.quadraticCurveTo(-78 + tailWave, -4, -98 + tailWave * 1.5, 18);
          ctx.stroke();
          ctx.strokeStyle = '#27272a';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(-54, -8);
          ctx.quadraticCurveTo(-80 + tailWave, -1, -94 + tailWave * 1.3, 14);
          ctx.stroke();

          // 4. POWERFUL ARCHED EQUINE NECK (Seamlessly connected to chest)
          ctx.fillStyle = horseColor;
          ctx.beginPath();
          ctx.moveTo(24, -18);
          ctx.quadraticCurveTo(46, -48, 72, -50);
          ctx.lineTo(82, -42);
          ctx.quadraticCurveTo(62, -16, 42, -2);
          ctx.closePath();
          ctx.fill();

          // 5. BEAUTIFUL COMPLETE HORSE HEAD & MUZZLE
          // Jaw & Mandible
          ctx.beginPath();
          ctx.ellipse(72, -38, 14, 12, 0.35, 0, Math.PI * 2);
          ctx.fill();

          // Forehead and Muzzle / Snout tapering forward
          ctx.beginPath();
          ctx.moveTo(70, -48);
          ctx.lineTo(96, -34);
          ctx.quadraticCurveTo(102, -28, 96, -24);
          ctx.lineTo(76, -26);
          ctx.closePath();
          ctx.fill();

          // Dark flared nostril
          ctx.fillStyle = '#18181b';
          ctx.beginPath();
          ctx.ellipse(94, -28, 3.5, 2.5, -0.3, 0, Math.PI * 2);
          ctx.fill();

          // Mouth slit
          ctx.strokeStyle = '#18181b';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(96, -25);
          ctx.lineTo(88, -24);
          ctx.stroke();

          // White blaze marking on forehead
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.ellipse(80, -40, 5, 2.5, -0.4, 0, Math.PI * 2);
          ctx.fill();

          // Alert Pointed Ears
          // Far Ear
          ctx.fillStyle = '#2e1202';
          ctx.beginPath();
          ctx.moveTo(65, -50);
          ctx.lineTo(68, -65);
          ctx.lineTo(72, -49);
          ctx.closePath();
          ctx.fill();
          // Near Ear
          ctx.fillStyle = horseColor;
          ctx.beginPath();
          ctx.moveTo(72, -49);
          ctx.lineTo(76, -67);
          ctx.lineTo(81, -48);
          ctx.closePath();
          ctx.fill();
          // Inner ear shadow
          ctx.fillStyle = '#18181b';
          ctx.beginPath();
          ctx.moveTo(74, -51);
          ctx.lineTo(76, -64);
          ctx.lineTo(78, -49);
          ctx.closePath();
          ctx.fill();

          // Expressive Horse Eye
          ctx.fillStyle = '#09090b';
          ctx.beginPath();
          ctx.arc(76, -42, 3.5, 0, Math.PI * 2);
          ctx.fill();
          // Eye highlight spark
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(77, -43, 1.2, 0, Math.PI * 2);
          ctx.fill();

          // Flowing Black Mane blowing back in the gale
          ctx.fillStyle = '#18181b';
          for (let m = 0; m < 7; m++) {
            const maneWave = Math.sin(time * 24 + m) * 3;
            ctx.beginPath();
            ctx.arc(40 + m * 6.5 + maneWave, -26 - m * 4.5, 7 - m * 0.4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Gilded Bridle & Bit
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          // Browband & crownpiece
          ctx.moveTo(74, -48);
          ctx.lineTo(72, -34);
          // Noseband
          ctx.moveTo(86, -38);
          ctx.lineTo(88, -26);
          // Cheekpiece to bit
          ctx.moveTo(72, -34);
          ctx.lineTo(90, -26);
          ctx.stroke();

          // Brass Bit Ring
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(90, -26, 3, 0, Math.PI * 2);
          ctx.fill();

          // 6. Near Legs (Drawn in front of body)
          drawHindLeg(-36, hindPhase1, false);
          drawForeLeg(36, forePhase1, false);

          // 7. Royal Shabrack & Saddle
          ctx.fillStyle = '#dc2626'; // Royal crimson cloth
          ctx.beginPath();
          ctx.roundRect(-22, -22, 42, 18, 4);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b'; // Gold embroidery border
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Gilded fringe trim
          ctx.fillStyle = '#fef08a';
          for (let fr = -18; fr <= 16; fr += 4) {
            ctx.fillRect(fr, -4, 2.5, 4);
          }

          // Leather Saddle & Girth
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.ellipse(0, -16, 16, 8, 0, 0, Math.PI * 2);
          ctx.fill();

          // Brass Stirrup
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -8);
          ctx.lineTo(-2, 10);
          ctx.arc(-2, 12, 3.5, 0, Math.PI);
          ctx.stroke();

          // 8. RIDER: PANGERAN DIPONEGORO / KSATRIA WAKTU
          const riderX = -2;
          const riderY = -28;

          // Flowing Jubah Hijau Ksatria (Royal Green Cloak)
          const cloakWave = Math.sin(time * 20) * 10;
          ctx.fillStyle = '#14532d';
          ctx.beginPath();
          ctx.moveTo(riderX - 8, riderY - 14);
          ctx.quadraticCurveTo(riderX - 48 + cloakWave, riderY + 4, riderX - 68 + cloakWave * 1.4, riderY + 22);
          ctx.lineTo(riderX - 6, riderY + 12);
          ctx.closePath();
          ctx.fill();

          // Warrior Torso & White Robes (Busana Pejuang)
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.ellipse(riderX, riderY, 15, 23, 0.1, 0, Math.PI * 2);
          ctx.fill();

          // Green sash (Selendang Hijau)
          ctx.fillStyle = '#16a34a';
          ctx.fillRect(riderX - 8, riderY - 2, 18, 6);

          // Head & Dignified Face
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(riderX + 4, riderY - 23, 9, 0, Math.PI * 2);
          ctx.fill();
          // Warrior eyes & mustache
          ctx.fillStyle = '#18181b';
          ctx.fillRect(riderX + 8, riderY - 24, 2, 2);
          ctx.fillRect(riderX + 6, riderY - 20, 5, 1.5);

          // Sorban Putih & Emerald Brooch (Iconic Diponegoro Turban)
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(riderX + 4, riderY - 28, 11, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.arc(riderX + 5, riderY - 29, 3, 0, Math.PI * 2);
          ctx.fill();

          // Rider Arms & Hands holding reins
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(riderX + 2, riderY - 10);
          ctx.lineTo(riderX + 18, riderY - 6);
          ctx.lineTo(riderX + 26, riderY - 2);
          ctx.stroke();

          // Hands
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(riderX + 26, riderY - 2, 3.5, 0, Math.PI * 2);
          ctx.fill();

          // Leather Reins leading from hands to bit
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(riderX + 26, riderY - 2);
          ctx.quadraticCurveTo(60, -18, 90, -26);
          ctx.stroke();

          ctx.restore();
          break;
        }

        // ==========================================
        // 3. CARRIAGE: ANDONG KERATON JOGJA (1890 M)
        // ==========================================
        case 'carriage': {
          const carrX = w * 0.42;
          const bodyBob = Math.sin(time * 18) * 3.5;
          const carrY = groundY - 15 + bodyBob;

          // Cobblestone Road Parallax
          ctx.fillStyle = '#334155';
          ctx.fillRect(0, groundY + 14, w, 50);

          const cobbleSpacing = 32;
          const cobbleOffset = (time * 1100 * speedMult) % cobbleSpacing;
          ctx.fillStyle = '#475569';
          for (let cx = -cobbleSpacing; cx < w + cobbleSpacing; cx += cobbleSpacing) {
            ctx.fillRect(cx - cobbleOffset, groundY + 16, 26, 12);
          }

          if (Math.random() < 0.65) {
            emitParticle(
              carrX - 120,
              groundY + 12,
              -(240 + Math.random() * 200) * speedMult,
              -(30 + Math.random() * 50),
              4 + Math.random() * 6,
              20 + Math.random() * 12,
              0.7,
              '#64748b'
            );
          }

          ctx.save();
          ctx.translate(carrX, carrY);

          // ------------------------------------
          // CARRIAGE HORSE (NOW FULLY DETAILED & WITH HEAD!)
          // ------------------------------------
          const hOffset = 118;
          const horsePhase = (time * 16) % (Math.PI * 2);
          const hHorseColor = '#451a03';

          // Trotting leg motions
          const hRearP1 = Math.sin(horsePhase);
          const hRearP2 = Math.sin(horsePhase + Math.PI);
          const hFrontP1 = Math.sin(horsePhase + Math.PI * 0.5);
          const hFrontP2 = Math.sin(horsePhase + Math.PI * 1.5);

          const drawCarriageLeg = (xBase: number, p: number, isFar: boolean) => {
            const kneeX = xBase + p * 12;
            const kneeY = 14 - Math.max(0, p * 6);
            const hoofX = kneeX + p * 16;
            const hoofY = 32 - Math.max(0, -p * 8);

            ctx.strokeStyle = isFar ? '#2b1002' : hHorseColor;
            ctx.lineWidth = isFar ? 4.5 : 5.5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(xBase, 0);
            ctx.lineTo(kneeX, kneeY);
            ctx.lineTo(hoofX, hoofY);
            ctx.stroke();

            // Hoof
            ctx.fillStyle = '#18181b';
            ctx.fillRect(hoofX - 3.5, hoofY - 2, 7, 5);
          };

          // Far Legs
          drawCarriageLeg(hOffset - 26, hRearP2, true);
          drawCarriageLeg(hOffset + 24, hFrontP2, true);

          // Horse Body / Torso
          ctx.fillStyle = hHorseColor;
          ctx.beginPath();
          ctx.ellipse(hOffset, -14, 40, 18, 0, 0, Math.PI * 2);
          ctx.fill();

          // Full Muscular Neck
          ctx.beginPath();
          ctx.moveTo(hOffset + 22, -20);
          ctx.quadraticCurveTo(hOffset + 42, -44, hOffset + 60, -46);
          ctx.lineTo(hOffset + 68, -38);
          ctx.quadraticCurveTo(hOffset + 50, -14, hOffset + 36, -8);
          ctx.closePath();
          ctx.fill();

          // COMPLETE HORSE HEAD & SNOUT
          // Mandible
          ctx.beginPath();
          ctx.ellipse(hOffset + 62, -36, 12, 10, 0.3, 0, Math.PI * 2);
          ctx.fill();
          // Muzzle extending forward
          ctx.beginPath();
          ctx.moveTo(hOffset + 60, -45);
          ctx.lineTo(hOffset + 84, -32);
          ctx.quadraticCurveTo(hOffset + 89, -27, hOffset + 84, -23);
          ctx.lineTo(hOffset + 66, -26);
          ctx.closePath();
          ctx.fill();

          // Nostril & mouth
          ctx.fillStyle = '#18181b';
          ctx.beginPath();
          ctx.ellipse(hOffset + 82, -26, 3, 2, -0.3, 0, Math.PI * 2);
          ctx.fill();

          // Eye & Leather Blinker (Kacamata Kuda Andong)
          ctx.fillStyle = '#09090b';
          ctx.beginPath();
          ctx.arc(hOffset + 66, -39, 3, 0, Math.PI * 2);
          ctx.fill();
          // Blinker flap
          ctx.fillStyle = '#1c1917';
          ctx.beginPath();
          ctx.roundRect(hOffset + 62, -44, 7, 10, 2);
          ctx.fill();

          // Ears
          ctx.fillStyle = hHorseColor;
          ctx.beginPath();
          ctx.moveTo(hOffset + 58, -46);
          ctx.lineTo(hOffset + 62, -60);
          ctx.lineTo(hOffset + 66, -45);
          ctx.closePath();
          ctx.fill();

          // Mane
          ctx.fillStyle = '#18181b';
          for (let cm = 0; cm < 6; cm++) {
            ctx.beginPath();
            ctx.arc(hOffset + 32 + cm * 5.5, -24 - cm * 4, 5, 0, Math.PI * 2);
            ctx.fill();
          }

          // Swishing Tail
          ctx.strokeStyle = '#18181b';
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(hOffset - 38, -16);
          ctx.quadraticCurveTo(hOffset - 58, -10, hOffset - 66, 6);
          ctx.stroke();

          // Near Legs
          drawCarriageLeg(hOffset - 20, hRearP1, false);
          drawCarriageLeg(hOffset + 30, hFrontP1, false);

          // Harness, Collar & Carriage Traces
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          // Chest harness
          ctx.moveTo(hOffset + 35, -14);
          ctx.lineTo(hOffset + 50, -4);
          // Girth strap
          ctx.moveTo(hOffset - 2, -24);
          ctx.lineTo(hOffset - 2, -2);
          // Bridle
          ctx.moveTo(hOffset + 60, -45);
          ctx.lineTo(hOffset + 78, -25);
          ctx.stroke();

          // Wooden Carriage Shaft (connecting horse to carriage)
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-10, 2);
          ctx.lineTo(hOffset + 20, 2);
          ctx.stroke();

          // ------------------------------------
          // CARRIAGE CABIN (ROYAL ANDONG JOGJA)
          // ------------------------------------
          // Main Body
          ctx.fillStyle = '#5c2b09';
          ctx.beginPath();
          ctx.roundRect(-102, -56, 98, 54, [14, 14, 4, 4]);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b'; // Royal Gold trim
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Curved Canopy Roof
          ctx.fillStyle = '#1c1917';
          ctx.beginPath();
          ctx.roundRect(-106, -64, 106, 10, 5);
          ctx.fill();

          // Glowing Arched Window
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.roundRect(-80, -46, 36, 26, [8, 8, 2, 2]);
          ctx.fill();
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Passenger Silhouette (Raden / Putri Keraton)
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(-68, -36, 15, 16);
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(-60, -42, 6, 0, Math.PI * 2);
          ctx.fill();
          // Sanggul / Blangkon
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.arc(-64, -43, 4, 0, Math.PI * 2);
          ctx.fill();

          // COACHMAN BOX SEAT & REAL KUSIR (COACHMAN)
          ctx.fillStyle = '#451a03';
          ctx.fillRect(-6, -34, 22, 22);

          // Coachman Body (Surjan Lurik)
          ctx.fillStyle = '#713f12';
          ctx.beginPath();
          ctx.roundRect(-2, -48, 16, 20, 3);
          ctx.fill();
          // Coachman Head & Blangkon
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(6, -53, 6, 0, Math.PI * 2);
          ctx.fill();
          // Javanese Blangkon with mondholan at back
          ctx.fillStyle = '#451a03';
          ctx.beginPath();
          ctx.ellipse(6, -56, 7.5, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, -53, 3, 0, Math.PI * 2); // Mondholan
          ctx.fill();

          // Coachman Reins (held in hand going to horse bit)
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(12, -44);
          ctx.lineTo(hOffset + 78, -25);
          ctx.stroke();

          // Whip in Coachman's hand
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(12, -46);
          ctx.lineTo(24, -68);
          ctx.stroke();

          // Dual Brass Lanterns with Radiant Forward Glow
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(-108, -38, 8, 15);
          const lampGlow = ctx.createRadialGradient(-104, -31, 2, -104, -31, 35);
          lampGlow.addColorStop(0, 'rgba(253, 224, 71, 0.95)');
          lampGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.4)');
          lampGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = lampGlow;
          ctx.beginPath();
          ctx.arc(-104, -31, 35, 0, Math.PI * 2);
          ctx.fill();

          // Front Lantern on Coachman Box
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(14, -28, 7, 12);

          // Rotating Spoke Wheels
          const spinAngle = time * 24 * speedMult;
          [-76, -14].forEach((wx, idx) => {
            const rad = idx === 0 ? 20 : 15;
            const wy = 8;
            ctx.save();
            ctx.translate(wx, wy);
            ctx.rotate(spinAngle);
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.stroke();
            // Spokes
            for (let sp = 0; sp < 10; sp++) {
              const ang = (sp * Math.PI * 2) / 10;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
              ctx.stroke();
            }
            // Hub
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.arc(0, 0, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          ctx.restore();
          break;
        }

        // ==========================================
        // 4. TRAIN: LOKOMOTIF UAP NIS 1867 (1920 M)
        // ==========================================
        case 'train': {
          const trackY = groundY;

          // Distant Java Highland & Telegraph Poles Parallax
          ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
          ctx.beginPath();
          ctx.moveTo(0, trackY + 12);
          for (let mx = 0; mx <= w + 120; mx += 120) {
            const mh = 45 + Math.sin(mx * 0.012 + 1.2) * 32 + Math.cos(mx * 0.005) * 20;
            ctx.lineTo(mx, trackY - mh);
          }
          ctx.lineTo(w, trackY + 12);
          ctx.closePath();
          ctx.fill();

          const poleSpacing = 260;
          const poleOffset = (time * 680 * speedMult) % poleSpacing;
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
          ctx.lineWidth = 3;
          let prevPoleX: number | null = null;
          for (let px = -poleSpacing; px < w + poleSpacing; px += poleSpacing) {
            const curX = px - poleOffset;
            ctx.beginPath();
            ctx.moveTo(curX, trackY + 12);
            ctx.lineTo(curX, trackY - 125);
            ctx.moveTo(curX - 10, trackY - 116);
            ctx.lineTo(curX + 10, trackY - 116);
            ctx.stroke();
            if (prevPoleX !== null) {
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(prevPoleX, trackY - 116);
              ctx.quadraticCurveTo((prevPoleX + curX) * 0.5, trackY - 98, curX, trackY - 116);
              ctx.stroke();
              ctx.lineWidth = 3;
            }
            prevPoleX = curX;
          }

          // Railroad Track Bed, Ballast & Sleepers
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, trackY + 12, w, 58);
          ctx.fillStyle = '#334155';
          ctx.fillRect(0, trackY + 12, w, 10);
          const sleeperSpacing = 36;
          const sleeperOffset = (time * 1200 * speedMult) % sleeperSpacing;
          ctx.fillStyle = '#451a03';
          for (let sx = -sleeperSpacing; sx < w + sleeperSpacing; sx += sleeperSpacing) {
            ctx.fillRect(sx - sleeperOffset, trackY + 13, 18, 13);
            ctx.fillStyle = '#78350f';
            ctx.fillRect(sx - sleeperOffset, trackY + 13, 18, 3);
            ctx.fillStyle = '#451a03';
          }

          // Steel Rail with metallic sheen
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.moveTo(0, trackY + 12);
          ctx.lineTo(w, trackY + 12);
          ctx.stroke();

          const trainX = w * 0.45;
          const trainY = trackY - 14;

          // Voluminous Steam Clouds & Glowing Embers from Smokestack
          if (Math.random() < 0.85) {
            emitParticle(
              trainX + 130,
              trainY - 116,
              -(320 + Math.random() * 250) * speedMult,
              -(55 + Math.random() * 75),
              14 + Math.random() * 10,
              74 + Math.random() * 48,
              0.82,
              Math.random() > 0.25 ? '#f1f5f9' : '#cbd5e1'
            );
          }
          if (Math.random() < 0.35) {
            emitParticle(
              trainX + 130,
              trainY - 114,
              -(280 + Math.random() * 220) * speedMult,
              -(70 + Math.random() * 60),
              2 + Math.random() * 2,
              5,
              0.95,
              '#fb923c'
            );
          }
          // Cylinder exhaust steam puff near front wheel
          if (Math.sin(time * 24 * speedMult) > 0.65 && Math.random() < 0.7) {
            emitParticle(
              trainX + 150,
              trainY + 4,
              -(220 + Math.random() * 140) * speedMult,
              10 + Math.random() * 15,
              7 + Math.random() * 6,
              28 + Math.random() * 12,
              0.65,
              '#e2e8f0'
            );
          }

          ctx.save();
          const trainJolt = Math.sin(time * 30 * speedMult) * 1.4;
          ctx.translate(trainX, trainY + trainJolt);

          // Ground Shadow beneath entire consist
          ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
          ctx.fillRect(-235, 19, 415, 7);

          const wheelSpin = time * 24 * speedMult;

          // Helper for Bogie / Small Iron Wheel with Spokes
          const drawSmallWheel = (wx: number, wy: number, rad: number) => {
            ctx.save();
            ctx.translate(wx, wy);
            ctx.rotate(wheelSpin * (19 / rad));
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2.5;
            ctx.stroke();
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1.6;
            for (let s = 0; s < 6; s++) {
              const ang = (s * Math.PI) / 3;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(Math.cos(ang) * (rad - 2), Math.sin(ang) * (rad - 2));
              ctx.stroke();
            }
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          };

          // Iron Couplers connecting Coach -> Tender -> Locomotive
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-102, -16);
          ctx.lineTo(-86, -16);
          ctx.moveTo(-34, -16);
          ctx.lineTo(-22, -16);
          ctx.stroke();

          // --- 1. PASSENGER CARRIAGE (GERBONG PENUMPANG NIS) ---
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.roundRect(-230, -86, 132, 72, 4);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.strokeRect(-228, -84, 128, 68);
          // Clerestory Roof
          ctx.fillStyle = '#1c1917';
          ctx.beginPath();
          ctx.roundRect(-235, -94, 142, 10, [6, 6, 0, 0]);
          ctx.fill();
          ctx.fillStyle = '#334155';
          ctx.fillRect(-210, -98, 92, 5);
          // Warm Illuminated Carriage Windows with Passenger Silhouettes
          for (let wnd = 0; wnd < 3; wnd++) {
            const wx = -212 + wnd * 38;
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(wx, -68, 24, 22);
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(wx + 12, -56, 4.5, 0, Math.PI * 2);
            ctx.fillRect(wx + 7, -51, 10, 5);
            ctx.fill();
            ctx.strokeStyle = '#451a03';
            ctx.lineWidth = 1.8;
            ctx.strokeRect(wx, -68, 24, 22);
          }
          // Carriage Underframe & Dual Bogie Wheels resting on rail (y = +12)
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-226, -14, 124, 10);
          [-208, -184, -142, -118].forEach(wx => drawSmallWheel(wx, 9, 11));

          // --- 2. COAL TENDER (GERBONG BATUBARA) ---
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.roundRect(-88, -74, 58, 60, [3, 3, 0, 0]);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.8;
          ctx.strokeRect(-86, -72, 54, 56);
          // Heap of Coal
          ctx.fillStyle = '#09090b';
          ctx.beginPath();
          ctx.arc(-70, -75, 13, Math.PI, 0);
          ctx.arc(-52, -77, 15, Math.PI, 0);
          ctx.arc(-38, -74, 10, Math.PI, 0);
          ctx.fill();
          // Tender Underframe & Wheels
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-86, -14, 54, 9);
          [-74, -44].forEach(wx => drawSmallWheel(wx, 9, 11));

          // --- 3. STEAM LOCOMOTIVE CABIN ---
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-24, -100, 56, 86);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(-24, -100, 56, 86);
          ctx.fillStyle = '#1c1917';
          ctx.beginPath();
          ctx.roundRect(-28, -107, 64, 9, [5, 5, 0, 0]);
          ctx.fill();
          // Cabin Window with Masinis (Train Engineer)
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(-10, -82, 26, 22);
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(-4, -70, 14, 10);
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(3, -75, 5.5, 0, Math.PI * 2);
          ctx.fill();
          // Masinis cap
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(-3, -81, 12, 4);
          // Rear cab wheel
          drawSmallWheel(2, 7, 13);

          // --- 4. BOILER CYLINDER & SMOKEBOX ---
          const bGrad = ctx.createLinearGradient(32, -84, 32, -14);
          bGrad.addColorStop(0, '#475569');
          bGrad.addColorStop(0.35, '#1e293b');
          bGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.roundRect(32, -84, 118, 70, [0, 16, 4, 0]);
          ctx.fill();

          // Dark Smokebox Front Section
          ctx.fillStyle = '#09090b';
          ctx.beginPath();
          ctx.roundRect(120, -84, 30, 70, [0, 14, 4, 0]);
          ctx.fill();

          // Brass Boiler Bands & NIS Plaque
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(62, -84, 5, 70);
          ctx.fillRect(96, -84, 5, 70);
          ctx.fillRect(118, -84, 4, 70);
          ctx.fillStyle = '#78350f';
          ctx.fillRect(69, -60, 25, 11);
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 7.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('NIS-1867', 81.5, -52);
          ctx.textAlign = 'left';

          // Steam Dome & Brass Bell
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(76, -86, 11, Math.PI, 0);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(104, -85, 7, Math.PI, 0);
          ctx.fill();

          // Flared Smokestack (Cerobong Asap)
          ctx.fillStyle = '#09090b';
          ctx.beginPath();
          ctx.moveTo(125, -84);
          ctx.lineTo(121, -118);
          ctx.lineTo(143, -118);
          ctx.lineTo(139, -84);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(118, -122, 28, 6);

          // Main Chassis Frame Bar
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-24, -14, 174, 11);

          // Steam Cylinder Block above Front Pilot
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.roundRect(136, -12, 26, 20, 4);
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // COW-CATCHER / PILOT WEDGE AT FRONT
          ctx.fillStyle = '#b91c1c';
          ctx.beginPath();
          ctx.moveTo(150, -10);
          ctx.lineTo(180, 14);
          ctx.lineTo(150, 14);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Front Leading Pilot Wheel
          drawSmallWheel(146, 10, 10);

          // Radiant Golden Headlamp Beam
          const beamGrad = ctx.createRadialGradient(152, -52, 8, 390, -52, 300);
          beamGrad.addColorStop(0, 'rgba(253, 224, 71, 0.96)');
          beamGrad.addColorStop(0.4, 'rgba(250, 204, 21, 0.42)');
          beamGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(152, -52);
          ctx.lineTo(460, -118);
          ctx.lineTo(460, 18);
          ctx.closePath();
          ctx.fill();

          // High-Intensity Front Lantern Box + Glowing Lens
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(146, -60, 12, 16);
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.arc(158, -52, 5, 0, Math.PI * 2);
          ctx.fill();

          // Locomotive Drive Wheels & Articulated Connecting Rod
          const wheels = [42, 84, 122];
          const crankRad = 8.5;

          wheels.forEach(wx => {
            ctx.save();
            ctx.translate(wx, 2);
            ctx.rotate(wheelSpin);
            ctx.fillStyle = '#b91c1c';
            ctx.beginPath();
            ctx.arc(0, 0, 18.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 3;
            ctx.stroke();
            // Spokes inside drive wheel
            ctx.strokeStyle = '#7f1d1d';
            ctx.lineWidth = 2;
            for (let sp = 0; sp < 8; sp++) {
              const ang = (sp * Math.PI) / 4;
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(Math.cos(ang) * 16, Math.sin(ang) * 16);
              ctx.stroke();
            }
            // Counterweight wedge
            ctx.fillStyle = '#991b1b';
            ctx.beginPath();
            ctx.arc(0, 0, 16.5, 0, Math.PI * 0.8);
            ctx.fill();
            // Center axle
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(0, 0, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // Horizontal Connecting Side-Rod (Batang Penggerak Roda)
          const crankX = Math.cos(wheelSpin) * crankRad;
          const crankY = Math.sin(wheelSpin) * crankRad;
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(wheels[0] + crankX, 2 + crankY);
          ctx.lineTo(wheels[2] + crankX, 2 + crankY);
          ctx.stroke();
          // Piston rod extending forward into cylinder block
          ctx.beginPath();
          ctx.moveTo(wheels[2] + crankX, 2 + crankY);
          ctx.lineTo(148, -2);
          ctx.stroke();
          // Crankpins
          ctx.fillStyle = '#f59e0b';
          wheels.forEach(wx => {
            ctx.beginPath();
            ctx.arc(wx + crankX, 2 + crankY, 3, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.restore();
          break;
        }

        // ==========================================
        // 5. CAR: MOBIL KLASIK 1945 (1945 M)
        // ==========================================
        case 'car': {
          const roadY = groundY;

          // Asphalt Road & Dashed Centerline
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(0, roadY + 12, w, 50);
          const dashSpacing = 48;
          const dashOffset = (time * 1400 * speedMult) % dashSpacing;
          ctx.fillStyle = '#f8fafc';
          for (let dx = -dashSpacing; dx < w + dashSpacing; dx += dashSpacing) {
            ctx.fillRect(dx - dashOffset, roadY + 28, 24, 4);
          }

          const carX = w * 0.44;
          const carY = roadY - 10 + Math.sin(time * 26) * 1.5;

          // Exhaust Smoke Particles
          if (Math.random() < 0.65) {
            emitParticle(
              carX - 110,
              carY - 8,
              -(280 + Math.random() * 220) * speedMult,
              -(25 + Math.random() * 45),
              6 + Math.random() * 6,
              26 + Math.random() * 16,
              0.7,
              '#94a3b8'
            );
          }

          ctx.save();
          ctx.translate(carX, carY);

          // Car Body (Classic 1945 Open Touring Limousine)
          ctx.fillStyle = '#1e3a8a'; // Deep patriotic blue
          ctx.beginPath();
          ctx.moveTo(-102, -18);
          ctx.lineTo(-76, -42);
          ctx.lineTo(-20, -42);
          ctx.lineTo(26, -42);
          ctx.lineTo(46, -28);
          ctx.lineTo(102, -26);
          ctx.lineTo(108, -8);
          ctx.lineTo(-102, -8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Chrome Side Trim & Door lines
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-96, -20);
          ctx.lineTo(98, -20);
          ctx.stroke();

          // Wheel Fenders / Arches & Running Board
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(-60, -4, 26, Math.PI, 0);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(60, -4, 26, Math.PI, 0);
          ctx.fill();
          // Running board between wheels
          ctx.fillStyle = '#334155';
          ctx.fillRect(-34, -2, 68, 5);

          // Front Chrome Grille & Curved Bumpers
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(104, -26, 6, 20);
          // Front bumper
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(112, -22);
          ctx.lineTo(112, -4);
          ctx.stroke();
          // Rear bumper
          ctx.beginPath();
          ctx.moveTo(-106, -20);
          ctx.lineTo(-106, -4);
          ctx.stroke();

          // Chrome Windshield Frame & Glass
          ctx.fillStyle = 'rgba(147, 197, 253, 0.4)';
          ctx.beginPath();
          ctx.moveTo(24, -42);
          ctx.lineTo(14, -66);
          ctx.lineTo(-4, -66);
          ctx.lineTo(6, -42);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // Sang Saka Merah Putih Flag Fluttering on Front Fender
          const flagWave = Math.sin(time * 24) * 8;
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(96, -26);
          ctx.lineTo(96, -70);
          ctx.stroke();

          // Merah
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(96, -70);
          ctx.lineTo(62 + flagWave, -68);
          ctx.lineTo(62 + flagWave, -57);
          ctx.lineTo(96, -59);
          ctx.closePath();
          ctx.fill();

          // Putih
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.moveTo(96, -59);
          ctx.lineTo(62 + flagWave, -57);
          ctx.lineTo(62 + flagWave, -46);
          ctx.lineTo(96, -48);
          ctx.closePath();
          ctx.fill();

          // Pejuang Passengers (Bung Karno & Bung Hatta Style)
          // Bung Karno standing / saluting in back seat
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(-16, -56, 18, 18);
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(-7, -64, 7, 0, Math.PI * 2);
          ctx.fill();
          // Iconic Peci Hitam (Songkok)
          ctx.fillStyle = '#09090b';
          ctx.fillRect(-12, -73, 11, 7);

          // Saluting Arm (Merdeka!)
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-2, -52);
          ctx.lineTo(12, -66);
          ctx.stroke();

          // Driver in front seat holding steering wheel
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(8, -52, 14, 14);
          ctx.fillStyle = '#fed7aa';
          ctx.beginPath();
          ctx.arc(15, -58, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#09090b';
          ctx.fillRect(11, -66, 9, 6); // Driver peci

          // Steering wheel
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(28, -48, 6.5, 0, Math.PI * 2);
          ctx.stroke();

          // Chrome Headlight & Projecting Beam
          const carBeam = ctx.createRadialGradient(104, -18, 4, 330, -18, 230);
          carBeam.addColorStop(0, 'rgba(253, 224, 71, 0.98)');
          carBeam.addColorStop(0.5, 'rgba(250, 204, 21, 0.45)');
          carBeam.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = carBeam;
          ctx.beginPath();
          ctx.moveTo(104, -18);
          ctx.lineTo(350, -62);
          ctx.lineTo(350, 26);
          ctx.closePath();
          ctx.fill();

          // Spoke Wheels with Whitewall Tires
          const carSpin = time * 28 * speedMult;
          [-60, 60].forEach(wx => {
            ctx.save();
            ctx.translate(wx, 6);
            ctx.rotate(carSpin);
            // Outer tire
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(0, 0, 19, 0, Math.PI * 2);
            ctx.fill();
            // Whitewall ring
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, 14, 0, Math.PI * 2);
            ctx.stroke();
            // Chrome hubcap
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          ctx.restore();
          break;
        }

        // ==========================================
        // 6. PLANE: DAKOTA RI-001 SEULAWAH (1998/MODERN)
        // ==========================================
        case 'plane':
        default: {
          const planeX = w * 0.46;
          const planePitch = Math.sin(time * 2.6) * 0.055;
          const planeY = h * 0.48 + Math.sin(time * 3.1) * 14;

          // Far Cloud Layer Parallax (Behind Plane)
          for (let c = 0; c < 6; c++) {
            const cx = ((time * 260 * speedMult + c * 310) % (w + 420)) - 210;
            const cy = h * 0.16 + ((c * 95) % (h * 0.62));
            const cloudX = w - cx;
            ctx.fillStyle = 'rgba(226, 232, 240, 0.16)';
            ctx.beginPath();
            ctx.arc(cloudX, cy, 48 + c * 8, 0, Math.PI * 2);
            ctx.arc(cloudX + 36, cy + 8, 36 + c * 6, 0, Math.PI * 2);
            ctx.arc(cloudX - 34, cy + 10, 34 + c * 5, 0, Math.PI * 2);
            ctx.fill();
          }

          // Wingtip Vapor / Contrails & Engine Exhaust Shimmer
          if (Math.random() < 0.85) {
            emitParticle(
              planeX - 96,
              planeY + 26,
              -(380 + Math.random() * 210) * speedMult,
              (Math.random() - 0.5) * 14,
              3.5 + Math.random() * 3,
              18 + Math.random() * 10,
              0.7,
              '#e0f2fe'
            );
          }
          if (Math.random() < 0.6) {
            emitParticle(
              planeX - 24,
              planeY - 22,
              -(340 + Math.random() * 180) * speedMult,
              (Math.random() - 0.5) * 10,
              3 + Math.random() * 2.5,
              14 + Math.random() * 8,
              0.55,
              '#bae6fd'
            );
          }

          // Helper to draw spinning 3-blade propeller + motion-blur disc + yellow tips
          const drawSpinningPropeller = (px: number, py: number, radius: number, speedOffset: number) => {
            const propAngle = time * 42 + speedOffset;
            // Semi-transparent blurred propeller disc
            ctx.fillStyle = 'rgba(241, 245, 249, 0.22)';
            ctx.beginPath();
            ctx.ellipse(px, py, 4.5, radius, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // 3 Rotating Blades projected in 2.5D perspective
            for (let b = 0; b < 3; b++) {
              const ang = propAngle + (b * Math.PI * 2) / 3;
              const tipY = Math.sin(ang) * radius;
              const bladeThick = 2.4 + Math.cos(ang) * 0.8;
              ctx.strokeStyle = '#334155';
              ctx.lineWidth = bladeThick;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(px + Math.cos(ang) * 2.5, py + tipY);
              ctx.stroke();

              // Yellow safety blade tip
              ctx.fillStyle = '#facc15';
              ctx.beginPath();
              ctx.arc(px + Math.cos(ang) * 2.5, py + tipY * 0.94, 2.3, 0, Math.PI * 2);
              ctx.fill();
            }

            // Polished Chrome Spinner Cone
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.ellipse(px + 2, py, 5.5, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1;
            ctx.stroke();
          };

          ctx.save();
          ctx.translate(planeX, planeY);
          ctx.rotate(planePitch);

          // 1. FAR WING & FAR ENGINE NACELLE (Drawn behind fuselage for authentic Dakota twin-engine silhouette)
          ctx.fillStyle = '#64748b';
          ctx.beginPath();
          ctx.moveTo(14, -8);
          ctx.lineTo(2, -52);
          ctx.lineTo(-26, -48);
          ctx.lineTo(-22, -6);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Far Engine Nacelle & Spinning Propeller
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.roundRect(-2, -32, 32, 13, 4);
          ctx.fill();
          drawSpinningPropeller(31, -25.5, 17, 1.1);

          // Far Horizontal Tailplane
          ctx.fillStyle = '#64748b';
          ctx.beginPath();
          ctx.moveTo(-88, -6);
          ctx.lineTo(-104, -22);
          ctx.lineTo(-116, -20);
          ctx.lineTo(-106, -4);
          ctx.closePath();
          ctx.fill();

          // 2. TAIL FIN (Vertical Stabilizer) with Full Sang Saka Merah Putih
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.moveTo(-88, -6);
          ctx.lineTo(-124, -62);
          ctx.lineTo(-96, -62);
          ctx.lineTo(-70, -8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#dc2626';
          ctx.beginPath();
          ctx.moveTo(-112, -62);
          ctx.lineTo(-124, -62);
          ctx.lineTo(-107, -36);
          ctx.lineTo(-95, -36);
          ctx.closePath();
          ctx.fill();

          // Blinking Tail Beacon
          const tailBeacon = Math.sin(time * 10) > 0.2;
          if (tailBeacon) {
            ctx.fillStyle = 'rgba(248, 113, 113, 0.45)';
            ctx.beginPath();
            ctx.arc(-114, -63, 9, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = tailBeacon ? '#ef4444' : '#7f1d1d';
          ctx.beginPath();
          ctx.arc(-114, -63, 2.8, 0, Math.PI * 2);
          ctx.fill();

          // 3. STREAMLINED FUSELAGE (Douglas C-47 / Dakota RI-001 Seulawah)
          const fGrad = ctx.createLinearGradient(-118, -26, -118, 22);
          fGrad.addColorStop(0, '#ffffff');
          fGrad.addColorStop(0.45, '#e2e8f0');
          fGrad.addColorStop(0.85, '#94a3b8');
          fGrad.addColorStop(1, '#475569');
          ctx.fillStyle = fGrad;
          ctx.beginPath();
          ctx.moveTo(-116, -6);
          ctx.quadraticCurveTo(-15, -27, 94, -13);
          ctx.quadraticCurveTo(126, 0, 98, 13);
          ctx.quadraticCurveTo(-10, 22, -106, 5);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Patriotic Merah-Putih Cheatline along Fuselage
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(-90, -4.5, 184, 5);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(-90, 0.5, 184, 2.5);

          // "RI-001" Emblem & Seulawah Nose Crest
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 9.5px sans-serif';
          ctx.fillText('RI-001 SEULAWAH', -52, -8);

          // Cockpit Windows with Pilot Silhouette & Glass Glare
          ctx.fillStyle = '#0284c7';
          ctx.beginPath();
          ctx.moveTo(64, -15);
          ctx.lineTo(90, -8);
          ctx.lineTo(82, -2);
          ctx.lineTo(60, -6);
          ctx.closePath();
          ctx.fill();
          // Pilot inside cockpit
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(73, -9, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Illuminated Passenger Cabin Portholes
          for (let p = 0; p < 5; p++) {
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.roundRect(-68 + p * 22, -12, 9, 6, 2);
            ctx.fill();
            ctx.strokeStyle = '#475569';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Retracted Tailwheel under aft fuselage
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(-96, 8, 4.5, 0, Math.PI * 2);
          ctx.fill();

          // 4. NEAR SWEPT WING, RETRACTED WHEEL POD & NEAR ENGINE NACELLE
          const wingGrad = ctx.createLinearGradient(-20, 0, 20, 50);
          wingGrad.addColorStop(0, '#cbd5e1');
          wingGrad.addColorStop(1, '#64748b');
          ctx.fillStyle = wingGrad;
          ctx.beginPath();
          ctx.moveTo(8, 2);
          ctx.lineTo(42, 48);
          ctx.lineTo(-18, 48);
          ctx.lineTo(-34, 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Wing Roundel Merah-Putih Insignia
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(-8, 22, 16, 5);
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(-8, 27, 16, 5);

          // Near Engine Cowling & Exhaust Flame Flicker
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.roundRect(12, 12, 42, 16, 5);
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          // Partially tucked landing tire under nacelle
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.ellipse(26, 29, 8, 4, 0, 0, Math.PI * 2);
          ctx.fill();

          // Subtle exhaust flame behind cowling
          const flameLen = 6 + Math.sin(time * 55) * 3;
          ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
          ctx.beginPath();
          ctx.moveTo(12, 20);
          ctx.lineTo(12 - flameLen, 22);
          ctx.lineTo(12, 24);
          ctx.closePath();
          ctx.fill();

          // Spinning Near Engine Propeller
          drawSpinningPropeller(56, 20, 22, 0);

          // Wingtip Green Navigation Strobe Light
          const wingGlow = 0.65 + Math.sin(time * 12) * 0.35;
          ctx.fillStyle = `rgba(34, 197, 94, ${wingGlow * 0.45})`;
          ctx.beginPath();
          ctx.arc(36, 44, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(36, 44, 3.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();

          // Foreground Fast Cloud Wisps (In Front of Plane for True Depth & Speed)
          ctx.fillStyle = 'rgba(248, 250, 252, 0.14)';
          for (let fc = 0; fc < 3; fc++) {
            const fcx = ((time * 620 * speedMult + fc * 480) % (w + 500)) - 250;
            const fcy = h * 0.3 + fc * 145;
            ctx.beginPath();
            ctx.ellipse(w - fcx, fcy, 110, 22, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        }
      }

      // 5. UPDATE AND RENDER PARTICLE POOL
      for (let i = 0; i < MAX_FX_PARTICLES; i++) {
        const p = fxParticles[i];
        if (!p.alive) continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.size = Math.min(p.maxSize, p.size + 36 * dt);
        p.opacity -= 0.32 * dt;
        if (p.opacity <= 0 || p.x < -100) {
          p.alive = false;
          continue;
        }
        ctx.fillStyle = p.col;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      // 6. CINEMATIC ENTRANCE DISSOLVE & EXIT ARRIVAL FLASH (Natural, Fluid Blend)
      // Entrance soft fade (first 0.35s)
      if (rawProgress < 0.1) {
        const entryAlpha = Math.max(0, 1 - rawProgress / 0.1);
        ctx.fillStyle = `rgba(2, 6, 23, ${entryAlpha})`;
        ctx.fillRect(0, 0, w, h);
      }

      // Exit radiant flash (smooth dimension breach bloom)
      if (isExitingRef.current) {
        const exitBloom = exitProgressRef.current;
        const flashGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.7);
        flashGrad.addColorStop(0, `rgba(255, 255, 255, ${exitBloom})`);
        flashGrad.addColorStop(0.5, `rgba(56, 189, 248, ${exitBloom * 0.85})`);
        flashGrad.addColorStop(1, `rgba(15, 23, 42, ${exitBloom * 0.95})`);
        ctx.fillStyle = flashGrad;
        ctx.fillRect(0, 0, w, h);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    // Guaranteed fail-safe timer so animation can NEVER get stuck
    const fallbackTimeout = setTimeout(() => {
      finishTransition();
    }, totalDurationMs + 800);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(fallbackTimeout);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [fromChapter, toChapter, vehicleType, finishTransition]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-8 pointer-events-auto select-none overflow-hidden font-sans transition-opacity duration-300"
      onClick={triggerExit}
    >
      {/* Dynamic Animated Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Top Header: Historical Vehicle Badge & Action Title */}
      <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 bg-slate-950/85 backdrop-blur-md border border-slate-700/70 p-3 sm:p-4 rounded-2xl shadow-2xl max-w-4xl mx-auto w-full transition-all">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span
              className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-950 shadow-sm shrink-0"
              style={{ backgroundColor: vehicleInfo.color }}
            >
              {vehicleInfo.badge}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-400 truncate">
              {fromChapter.title} ({fromChapter.yearRange})
            </span>
          </div>
          <h1 className="text-sm sm:text-2xl font-black text-white font-serif tracking-wide leading-snug">
            {vehicleInfo.actionTitle}
          </h1>
          <p className="hidden sm:block text-xs text-slate-300 max-w-2xl leading-relaxed">
            {vehicleInfo.description}
          </p>
        </div>

        {/* Dynamic Year Counter in Gold Box & Responsive Skip Button */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <div className="flex flex-col items-center justify-center bg-slate-900/90 border-2 border-amber-500/60 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl shadow-lg shrink-0">
            <span className="text-[9px] sm:text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Kronos Waktu</span>
            </span>
            <span
              ref={yearTextRef}
              className="text-base sm:text-2xl font-mono font-black text-white tracking-wider tabular-nums"
            >
              {fromChapter.yearRange}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              audioService.playInteractSound();
              triggerExit();
            }}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800/95 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl border border-slate-600 text-xs font-bold transition-all shadow-md cursor-pointer active:scale-95 shrink-0"
            title="Lewati transisi"
          >
            <span>Lewati</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Progress Bar & Era Transition Target */}
      <div className="relative z-10 max-w-3xl mx-auto w-full space-y-2.5">
        <div className="bg-slate-950/85 backdrop-blur-md border border-slate-700/70 p-3 sm:p-4 rounded-2xl shadow-2xl space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-bold">
            <div className="flex items-center gap-2 text-slate-300 min-w-0">
              <FastForward className="w-4 h-4 text-sky-400 animate-pulse shrink-0" />
              <span className="truncate">
                Menuju:{' '}
                <strong className="text-amber-300">
                  {toChapter ? `${toChapter.title} (${toChapter.yearRange})` : 'Era Berikutnya'}
                </strong>
              </span>
            </div>
            <span ref={pctTextRef} className="text-amber-400 font-mono text-xs sm:text-sm tabular-nums shrink-0">
              0%
            </span>
          </div>

          {/* Progress Track */}
          <div className="w-full bg-slate-800/90 rounded-full h-2.5 sm:h-3 overflow-hidden border border-slate-700 p-0.5">
            <div
              ref={progressBarRef}
              className="h-full rounded-full shadow-lg"
              style={{
                background: `linear-gradient(90deg, #f59e0b, #38bdf8, ${vehicleInfo.color})`,
                width: '0%'
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-slate-400">
            <span className="truncate">{fromChapter.eraPeriod}</span>
            <span className="text-slate-400 italic">Ketuk layar untuk mempercepat</span>
          </div>
        </div>
      </div>
    </div>
  );
};
