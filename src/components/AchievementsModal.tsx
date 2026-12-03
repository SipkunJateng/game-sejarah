import React from 'react';
import { Achievement } from '../types/game';
import { audioService } from '../services/audioService';
import { Award, CheckCircle2, Lock, X, Sparkles } from 'lucide-react';

interface AchievementsModalProps {
  achievements: Achievement[];
  onClose: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  achievements,
  onClose
}) => {
  const unlockedCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl bg-slate-900 border-2 border-yellow-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* HEADER */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-yellow-950/80 via-slate-900 to-slate-950 border-b border-yellow-500/30 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-2.5 bg-yellow-500/20 text-yellow-400 rounded-xl border border-yellow-500/30 shrink-0">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-black text-white font-serif tracking-wide truncate">
                Prestasi Penjelajah
              </h2>
              <p className="text-[11px] sm:text-xs text-yellow-200/80 truncate">
                Pencapaian eksplorasi dan penemuan artefak
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer shrink-0"
            aria-label="Tutup Prestasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PROGRESS SUMMARY */}
        <div className="p-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300">
            Terbuka: {unlockedCount} / {achievements.length} Prestasi
          </span>
          <div className="w-40 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 transition-all duration-500"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            />
          </div>
        </div>

        {/* ACHIEVEMENTS LIST */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-xl border transition-all flex items-start gap-4 ${
                ach.isUnlocked
                  ? 'bg-slate-800/80 border-yellow-500/50 shadow-md'
                  : 'bg-slate-950/40 border-slate-800/60 opacity-60'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center border text-xl shrink-0 ${
                  ach.isUnlocked
                    ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300'
                    : 'bg-slate-800 border-slate-700 text-slate-500'
                }`}
              >
                {ach.isUnlocked ? <Sparkles className="w-6 h-6 text-yellow-400" /> : <Lock className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold text-white truncate">{ach.title}</h4>
                  {ach.isUnlocked && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-700/50">
                      <CheckCircle2 className="w-3 h-3" />
                      Selesai
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mb-2">{ach.description}</p>
                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                    <span>Progres</span>
                    <span>
                      {ach.currentProgress} / {ach.maxProgress}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        ach.isUnlocked ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{
                        width: `${Math.min(100, (ach.currentProgress / ach.maxProgress) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
