import React from 'react';
import { Chapter, EraId } from '../types/game';
import { audioService } from '../services/audioService';
import {
  Play,
  BookOpen,
  Compass,
  Award,
  Settings,
  RotateCcw,
  Lock,
  CheckCircle2,
  MapPin,
  Scroll
} from 'lucide-react';

interface MainMenuProps {
  chapters: Chapter[];
  unlockedChapters: EraId[];
  currentChapterId: EraId;
  collectedCount?: number;
  totalArtifacts?: number;
  onStartNewGame: () => void;
  onContinueGame: () => void;
  onSelectChapter?: (chapterId: EraId) => void;
  onOpenTimeline: () => void;
  onOpenJournal: () => void;
  onOpenAchievements: () => void;
  onOpenSettings: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  chapters,
  unlockedChapters,
  currentChapterId,
  collectedCount = 0,
  totalArtifacts = 12,
  onStartNewGame,
  onContinueGame,
  onSelectChapter,
  onOpenTimeline,
  onOpenJournal,
  onOpenAchievements,
  onOpenSettings
}) => {
  const activeChapter = chapters.find(c => c.id === currentChapterId) || chapters[0];
  const hasProgress =
    unlockedChapters.length > 1 ||
    collectedCount > 0 ||
    chapters.some(c => c.quest.steps.some(s => s.isCompleted));

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-4 sm:p-8 lg:p-10 bg-slate-950 overflow-y-auto z-40 select-none">
      {/* LAYERED NUSANTARA HERITAGE ATMOSPHERE */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Warm royal gold & deep spice ocean radial lighting */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 18%, rgba(217, 119, 6, 0.20) 0%, rgba(120, 53, 15, 0.08) 38%, rgba(2, 6, 23, 0.98) 78%)'
          }}
        />
        <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] bg-amber-600/12 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] bg-sky-600/12 rounded-full blur-3xl" />

        {/* Subtle cartographic grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f59e0b08_1px,transparent_1px),linear-gradient(to_bottom,#f59e0b08_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        {/* Decorative Top Arch Frame */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      </div>

      {/* TOP NAVIGATION BAR */}
      <header className="relative z-10 flex items-center justify-between w-full max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5 text-xs text-amber-300/90 font-semibold tracking-wider uppercase">
          <Compass className="w-4 h-4 text-amber-400" />
          <span>Kronik Sejarah Nusantara</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400 hidden sm:inline">1293 – 1949 M</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
            <span>Artefak Tersimpan: <strong className="text-amber-300">{collectedCount}/{totalArtifacts}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Era Terbuka: <strong className="text-amber-300">{unlockedChapters.length}/6</strong></span>
          </div>

          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenSettings();
            }}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-amber-300 rounded-xl border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer text-xs font-semibold"
            title="Pengaturan & Panduan"
          >
            <Settings className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Pengaturan</span>
          </button>
        </div>
      </header>

      {/* HERO CENTERPIECE & ACTIONS */}
      <main className="relative z-10 my-auto py-6 max-w-5xl mx-auto w-full flex flex-col items-center text-center">
        {/* Animated Surya Majapahit Emblem */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-4 flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500 via-orange-600 to-sky-500 animate-spin blur-md opacity-70"
            style={{ animationDuration: '10s' }}
          />
          <svg
            className="absolute -inset-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)] text-amber-400/40 animate-spin"
            style={{ animationDuration: '24s' }}
            viewBox="0 0 120 120"
          >
            <circle
              cx="60"
              cy="60"
              r="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
          </svg>
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-950 border-2 border-amber-400 flex items-center justify-center shadow-2xl">
            <Compass className="w-10 h-10 text-amber-400 animate-pulse" />
          </div>
        </div>

        {/* Title & Editorial Kicker */}
        <p className="text-xs font-bold tracking-[0.25em] text-amber-400/90 uppercase mb-1">
          Eksplorasi Interaktif Lintas Zaman
        </p>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-400 to-amber-600 font-serif tracking-wider drop-shadow-2xl">
          JEJAK NUSANTARA
        </h1>
        <p className="text-xs sm:text-base font-medium text-slate-300 max-w-xl mt-2 mb-6 leading-relaxed">
          Selami langsung 6 babak penting sejarah bangsa, berdialog dengan tokoh peradaban, dan kumpulkan bukti autentik dari Majapahit hingga Proklamasi.
        </p>

        {/* ACTIVE CHAPTER STATUS CARD */}
        <div className="w-full max-w-xl mb-5 bg-slate-900/80 backdrop-blur-md border border-amber-500/25 rounded-2xl p-3.5 sm:p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Pos Waktu Saat Ini · Babak {activeChapter.number}</span>
            </div>
            <h2 className="text-sm sm:text-base font-bold text-white font-serif truncate mt-0.5">
              {activeChapter.title} ({activeChapter.yearRange})
            </h2>
            <p className="text-xs text-slate-400 truncate mt-0.5">
              {activeChapter.locationName}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                audioService.init();
                audioService.playInteractSound();
                audioService.playTimeWarp();
                onContinueGame();
              }}
              className="w-full sm:w-auto py-3 px-5 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 active:scale-[0.99] text-slate-950 font-black rounded-xl shadow-lg hover:shadow-amber-500/25 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>{hasProgress ? 'LANJUTKAN MISI' : 'MULAI PETUALANGAN'}</span>
            </button>
          </div>
        </div>

        {/* SECONDARY ACTION BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-xl">
          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenTimeline();
            }}
            className="p-3 bg-slate-900/85 hover:bg-slate-800/95 border border-slate-800 hover:border-amber-400/50 rounded-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <Compass className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform shrink-0" />
            <span className="text-xs font-bold text-slate-200 group-hover:text-amber-300">Peta Waktu</span>
          </button>

          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenJournal();
            }}
            className="p-3 bg-slate-900/85 hover:bg-slate-800/95 border border-slate-800 hover:border-amber-400/50 rounded-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <BookOpen className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
            <span className="text-xs font-bold text-slate-200 group-hover:text-amber-300">Jurnal ({collectedCount})</span>
          </button>

          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenAchievements();
            }}
            className="p-3 bg-slate-900/85 hover:bg-slate-800/95 border border-slate-800 hover:border-amber-400/50 rounded-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <Award className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform shrink-0" />
            <span className="text-xs font-bold text-slate-200 group-hover:text-amber-300">Prestasi</span>
          </button>

          <button
            onClick={() => {
              audioService.init();
              audioService.playInteractSound();
              onStartNewGame();
            }}
            className="p-3 bg-slate-900/85 hover:bg-slate-800/95 border border-slate-800 hover:border-sky-400/50 rounded-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
            title="Mulai ulang petualangan dari Babak 1"
          >
            <RotateCcw className="w-4 h-4 text-sky-400 group-hover:-rotate-45 transition-transform shrink-0" />
            <span className="text-xs font-bold text-slate-200 group-hover:text-sky-300">Ulang Awal</span>
          </button>
        </div>

        {/* 6 ERA INTERACTIVE SHOWCASE */}
        <div className="mt-6 w-full max-w-4xl bg-slate-900/65 backdrop-blur-md p-3.5 sm:p-5 rounded-2xl border border-slate-800/90 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-400 mb-3 px-1 text-left">
            <div className="flex items-center gap-2 font-bold text-slate-200">
              <Scroll className="w-4 h-4 text-amber-400 shrink-0" />
              <span>6 Babak Peradaban Indonesia</span>
            </div>
            <span className="font-semibold text-amber-400 tabular-nums">{unlockedChapters.length} dari 6 Era Terbuka</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-left">
            {chapters.map(ch => {
              const isUnlocked = unlockedChapters.includes(ch.id);
              const isCurrent = ch.id === currentChapterId;
              const completedSteps = ch.quest.steps.filter(s => s.isCompleted).length;
              const totalSteps = ch.quest.steps.length;

              return (
                <button
                  key={ch.id}
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (!isUnlocked) return;
                    audioService.init();
                    audioService.playInteractSound();
                    if (onSelectChapter) {
                      onSelectChapter(ch.id);
                    } else {
                      onContinueGame();
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-slate-800/95 border-amber-400/80 shadow-md cursor-pointer'
                      : isUnlocked
                      ? 'bg-slate-900/90 hover:bg-slate-800/80 border-slate-700/80 hover:border-amber-500/50 text-slate-200 cursor-pointer'
                      : 'bg-slate-950/50 border-slate-800/50 text-slate-500 opacity-65 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 mb-1">
                      <span className="font-bold text-amber-400/90">Babak 0{ch.number}</span>
                      {ch.isCompleted || ch.quest.isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : isUnlocked ? (
                        <span className="text-[10px] font-mono text-slate-400">
                          {completedSteps}/{totalSteps} Misi
                        </span>
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                      )}
                    </div>

                    <div className="font-bold text-xs sm:text-sm text-white font-serif truncate flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: isUnlocked ? ch.themeColor : '#475569' }}
                      />
                      <span className="truncate">{ch.title}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-1.5 border-t border-slate-800/80">
                    <span className="truncate">{ch.yearRange}</span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                        Aktif
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 text-center text-[11px] sm:text-xs text-slate-500 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-4 pb-2">
        <span className="md:hidden">Geser joystick atau ketuk peta untuk bergerak · Tekan tombol aksi untuk berinteraksi</span>
        <span className="hidden md:inline">Gunakan tombol WASD / Panah untuk bergerak</span>
        <span aria-hidden="true" className="hidden md:inline">·</span>
        <span className="hidden md:inline">Tekan E atau Spasi untuk berinteraksi dengan Tokoh & Artefak</span>
      </footer>
    </div>
  );
};
