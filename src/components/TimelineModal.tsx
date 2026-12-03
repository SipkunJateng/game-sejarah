import React from 'react';
import { Chapter, EraId } from '../types/game';
import { audioService } from '../services/audioService';
import { Compass, CheckCircle2, Lock, X, Calendar, Play } from 'lucide-react';

interface TimelineModalProps {
  chapters: Chapter[];
  unlockedChapters: EraId[];
  currentChapterId: EraId;
  onSelectChapter: (chapterId: EraId) => void;
  onClose: () => void;
}

export const TimelineModal: React.FC<TimelineModalProps> = ({
  chapters,
  unlockedChapters,
  currentChapterId,
  onSelectChapter,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 border-2 border-purple-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* HEADER */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-950/80 via-slate-900 to-slate-950 border-b border-purple-500/30 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-2.5 bg-purple-500/20 text-purple-400 rounded-xl border border-purple-500/30 shrink-0">
              <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-black text-white font-serif tracking-wide truncate">
                Garis Waktu Nusantara
              </h2>
              <p className="text-[11px] sm:text-xs text-purple-200/80 truncate">
                Peta kronologi 6 era sejarah besar bangsa Indonesia
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer shrink-0"
            aria-label="Tutup Garis Waktu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TIMELINE PATH LIST */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          <div className="relative pl-6 sm:pl-10 space-y-6 sm:space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-4 before:bottom-4 before:w-1 before:bg-gradient-to-b before:from-amber-500 before:via-purple-500 before:to-orange-500">
            {chapters.map((ch) => {
              const isUnlocked = unlockedChapters.includes(ch.id);
              const isCurrent = currentChapterId === ch.id;

              return (
                <div key={ch.id} className="relative group">
                  {/* Timeline Node Icon */}
                  <div
                    className={`absolute -left-6 sm:-left-10 top-3 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 z-10 transition-all ${
                      isCurrent
                        ? 'bg-amber-400 border-white text-slate-950 shadow-lg scale-110'
                        : isUnlocked
                        ? 'bg-emerald-500 border-white text-slate-950'
                        : 'bg-slate-800 border-slate-600 text-slate-500'
                    }`}
                  >
                    {isCurrent ? (
                      <span className="text-xs font-black">●</span>
                    ) : isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Lock className="w-3.5 h-3.5" />
                    )}
                  </div>

                  {/* Chapter Card */}
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                      isCurrent
                        ? 'bg-slate-800/90 border-amber-400 shadow-xl'
                        : isUnlocked
                        ? 'bg-slate-800/60 border-slate-700 hover:border-purple-400/80 shadow-md'
                        : 'bg-slate-950/40 border-slate-800/60 opacity-60'
                    }`}
                  >
                    <div className="flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="px-2.5 py-0.5 text-xs font-extrabold uppercase rounded-md text-white shadow-sm"
                          style={{ backgroundColor: ch.themeColor }}
                        >
                          Chapter {ch.number}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700">
                          <Calendar className="w-3.5 h-3.5" />
                          {ch.yearRange}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 bg-amber-500 text-slate-950 rounded-full animate-pulse">
                            Lokasi Sekarang
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white font-serif">
                        {ch.title}: <span className="text-slate-300 font-sans">{ch.eraPeriod}</span>
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{ch.description}</p>
                    </div>

                    {/* Travel Action Button */}
                    <div className="shrink-0 w-full md:w-auto">
                      {isUnlocked ? (
                        <button
                          onClick={() => {
                            audioService.playInteractSound();
                            audioService.playTimeWarp();
                            onSelectChapter(ch.id);
                            onClose();
                          }}
                          className={`w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-slate-700 text-amber-300 border border-amber-400/50'
                              : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg active:scale-95'
                          }`}
                        >
                          <Play className="w-4 h-4" />
                          <span>{isCurrent ? 'Sedang Dimainkan' : 'Jelajahi Era Ini'}</span>
                        </button>
                      ) : (
                        <div className="flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-950/80 border border-slate-800 text-slate-500 rounded-xl text-xs font-semibold">
                          <Lock className="w-3.5 h-3.5" />
                          <span>Selesaikan Chapter {ch.number - 1}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
