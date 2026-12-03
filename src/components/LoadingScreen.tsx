import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, BookOpen, ChevronRight, Clock } from 'lucide-react';
import { audioService } from '../services/audioService';

interface LoadingScreenProps {
  onFinish: () => void;
}

const LOADING_STAGES = [
  {
    threshold: 0,
    label: 'Mengaktifkan Kompas Kronos & Menyelaraskan Garis Waktu...',
    era: 'Persiapan Lintas Dimensi'
  },
  {
    threshold: 24,
    label: 'Menghubungkan Pusaran Waktu Kerajaan Majapahit & Perang Jawa...',
    era: 'Peradaban Kerajaan & Perlawanan Rakyat'
  },
  {
    threshold: 52,
    label: 'Menyatukan Semangat Sumpah Pemuda & Kebangkitan Nasional...',
    era: 'Era Pergerakan & Persatuan Bangsa'
  },
  {
    threshold: 76,
    label: 'Memancarkan Gelora Proklamasi 1945 & Arek-Arek Suroboyo...',
    era: 'Puncak Kemerdekaan & Perjuangan Fisik'
  },
  {
    threshold: 94,
    label: 'Gerbang 6 Era Nusantara Terbuka Sempurna!',
    era: 'Garis Waktu Terhubung'
  }
];

const HISTORICAL_FACTS = [
  {
    era: 'Nusantara Kuno · 1350 M',
    fact: 'Mahapatih Gajah Mada bersumpah tidak akan menikmati kenikmatan duniawi sebelum mempersatukan seluruh wilayah Nusantara di bawah panji kemakmuran bersama.'
  },
  {
    era: 'Perang Jawa · 1825 M',
    fact: 'Pangeran Diponegoro memimpin taktik perang gerilya dengan dukungan ulama dan rakyat desa di Goa Selarong, bertahan melawan ribuan pasukan benteng kolonial.'
  },
  {
    era: 'Kebangkitan Nasional · 1908 & 1928',
    fact: 'Dr. Soetomo menggerakkan kesadaran pendidikan kebangsaan melalui Budi Utomo, yang diteruskan para pemuda dengan ikrar satu tumpah darah, satu bangsa, dan satu bahasa Indonesia.'
  },
  {
    era: 'Proklamasi & Surabaya · 1945',
    fact: 'Bung Karno membacakan teks proklamasi kemerdekaan di Pegangsaan Timur, sementara Bung Tomo mengobarkan semangat "Merdeka atau Mati" mempertahankan kedaulatan tanah air.'
  }
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [factIndex, setFactIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const completedRef = useRef(false);

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);
    setTimeout(() => {
      onFinish();
    }, 600);
  };

  // Smooth 60fps cinematic progress curve
  useEffect(() => {
    let startTime: number | null = null;
    let rafId: number;
    const totalDuration = 3400; // 3.4 seconds smooth cinematic gathering load

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const rawRatio = Math.min(1, elapsed / totalDuration);

      // Smooth cubic ease-in-out curve
      const eased =
        rawRatio < 0.5
          ? 2 * rawRatio * rawRatio
          : 1 - Math.pow(-2 * rawRatio + 2, 2) / 2;

      const nextProgress = Math.min(100, Math.round(eased * 100));
      setProgress(nextProgress);

      if (rawRatio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setIsReady(true);
        // Automatically enter after a brief showcase moment
        setTimeout(() => {
          triggerComplete();
        }, 750);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Cycle historical facts
  useEffect(() => {
    const factInterval = setInterval(() => {
      setFactIndex(prev => (prev + 1) % HISTORICAL_FACTS.length);
    }, 2800);

    return () => clearInterval(factInterval);
  }, []);

  const currentStage =
    [...LOADING_STAGES].reverse().find(s => progress >= s.threshold) || LOADING_STAGES[0];
  const currentFact = HISTORICAL_FACTS[factIndex];

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between p-4 sm:p-8 bg-slate-950 text-slate-100 select-none overflow-hidden transition-all duration-600 ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* 1. CINEMATIC BACKGROUND ARTWORK: THE GRAND GATHERING (CLEAN & UNOBSTRUCTED) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/src/assets/images/gathering_loading_screen_1793858890528.jpg"
          alt="Para Pahlawan Sejarah Nusantara Berkumpul Bersama Sang Penjelajah Waktu"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite] filter brightness-[0.95] contrast-[1.08]"
          style={{
            transformOrigin: 'center 40%',
            animationDuration: '14s'
          }}
        />

        {/* Cinematic Vignette & Atmospheric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/60" />

        {/* Ethereal Golden Glow around the MC's Chrono Compass */}
        <div className="absolute top-[42%] left-[49%] -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-500/25 blur-3xl animate-pulse pointer-events-none" />

        {/* Ambient floating golden time dust particles */}
        <div className="absolute inset-0 bg-[radial-gradient(#f59e0b25_1px,transparent_1px)] [background-size:24px_24px] opacity-40 animate-pulse" />
      </div>

      {/* 2. TOP HEADER: TITLE BADGE & SKIP BUTTON (NO FLOATING HERO NAMES) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-slate-950/80 backdrop-blur-md border border-amber-500/40 px-3.5 py-1.5 rounded-full shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
          <span className="text-xs sm:text-sm font-bold text-amber-300 tracking-wider font-serif">
            JEJAK NUSANTARA
          </span>
          <span className="hidden sm:inline text-xs text-slate-400">·</span>
          <span className="hidden sm:inline text-xs font-semibold text-slate-300">
            Petualangan Menembus Waktu
          </span>
        </div>

        {/* Skip / Enter Action Button */}
        <button
          onClick={() => {
            audioService.init();
            audioService.playInteractSound();
            triggerComplete();
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/90 hover:bg-amber-400 active:scale-95 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer border border-amber-300"
          title="Lewati layar pemuatan"
        >
          <span>{isReady ? 'Mulai Petualangan' : 'Lewati'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 3. CENTER AREA IS KEPT COMPLETELY OPEN AND IMMERSIVE SO ARTWORK SHINES */}
      <div className="my-auto pointer-events-none" />

      {/* 4. BOTTOM PANEL: DYNAMIC PROGRESS BAR & ROTATING HISTORICAL LORE */}
      <div className="relative z-10 w-full max-w-4xl mx-auto space-y-3">
        {/* Loading Bar Card */}
        <div className="bg-slate-950/85 backdrop-blur-md border border-amber-500/35 p-4 sm:p-5 rounded-2xl shadow-2xl space-y-3">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-semibold text-amber-300 truncate">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
              <span className="truncate">{currentStage.era}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono font-black text-amber-300 text-sm sm:text-base shrink-0">
              <span>{progress}%</span>
            </div>
          </div>

          {/* Progress Track */}
          <div className="w-full h-3 bg-slate-900/90 rounded-full overflow-hidden border border-slate-700 p-0.5 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 transition-all duration-150 relative shadow-[0_0_15px_rgba(245,158,11,0.5)]"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse" />
            </div>
          </div>

          {/* Current Stage Label */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-300">
            <p className="italic font-medium truncate">
              {currentStage.label}
            </p>
            <span className="text-amber-400/90 shrink-0 font-semibold hidden sm:inline">
              Nusantara Chrono Engine
            </span>
          </div>
        </div>

        {/* Historical Insight Card ("Catatan Arsip Sejarah") */}
        <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-xl flex items-start gap-3 transition-all">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 mt-0.5">
            <BookOpen className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-left min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-0.5">
              <span>Arsip Jejak Sejarah</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400 font-normal">{currentFact.era}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans line-clamp-2">
              {currentFact.fact}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
