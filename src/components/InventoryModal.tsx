import React from 'react';
import { Artifact, Chapter } from '../types/game';
import { audioService } from '../services/audioService';
import { ArtifactIllustration } from './ArtifactIllustration';
import { Backpack, X } from 'lucide-react';

interface InventoryModalProps {
  chapters: Chapter[];
  collectedArtifactIds: string[];
  onInspectArtifact: (artifact: Artifact) => void;
  onClose: () => void;
}

export const InventoryModal: React.FC<InventoryModalProps> = ({
  chapters,
  collectedArtifactIds,
  onInspectArtifact,
  onClose
}) => {
  const allArtifacts = chapters.flatMap(c => c.artifacts);
  const collectedList = allArtifacts.filter(a => collectedArtifactIds.includes(a.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border-2 border-sky-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* HEADER */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-950/80 via-slate-900 to-slate-950 border-b border-sky-500/30 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-2.5 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30 shrink-0">
              <Backpack className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-black text-white font-serif tracking-wide truncate">
                Tas Penjelajah Waktu
              </h2>
              <p className="text-[11px] sm:text-xs text-sky-200/80 truncate">
                Koleksi benda pusaka dan dokumen sejarah
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer shrink-0"
            aria-label="Tutup Tas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* INVENTORY GRID */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Koleksi: {collectedList.length} / {allArtifacts.length}
            </span>
            <div className="w-36 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-500 transition-all duration-500"
                style={{ width: `${(collectedList.length / allArtifacts.length) * 100}%` }}
              />
            </div>
          </div>

          {collectedList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {collectedList.map(art => (
                <div
                  key={art.id}
                  onClick={() => {
                    audioService.playInteractSound();
                    onInspectArtifact(art);
                  }}
                  className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-400/80 rounded-xl transition-all flex items-center gap-3 cursor-pointer shadow-md group"
                >
                  <div className="relative shrink-0 p-0.5 rounded-xl bg-slate-950 border border-amber-500/30 group-hover:scale-105 group-hover:border-amber-400 transition-transform">
                    <ArtifactIllustration
                      artifactId={art.id}
                      shape={art.visualDetail.shape}
                      size="sm"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-amber-300">
                      {art.name}
                    </h4>
                    <p className="text-[11px] text-amber-400 font-semibold">{art.year}</p>
                    <p className="text-[11px] text-slate-400 truncate">{art.shortDesc}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                <Backpack className="w-8 h-8" />
              </div>
              <p className="text-sm font-semibold text-slate-300">Belum ada artefak yang dikoleksi</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Jelajahi setiap sudut peta di chapter saat ini dan temukan benda-benda bersejarah!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
