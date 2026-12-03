import React from 'react';
import { Artifact } from '../types/game';
import { audioService } from '../services/audioService';
import { ArtifactIllustration } from './ArtifactIllustration';
import { Sparkles, BookOpen, MapPin, Calendar, Check, X, Award } from 'lucide-react';

interface ArtifactModalProps {
  artifact: Artifact;
  onCollect: () => void;
  onClose: () => void;
  isNewDiscovery?: boolean;
}

export const ArtifactModal: React.FC<ArtifactModalProps> = ({
  artifact,
  onCollect,
  onClose,
  isNewDiscovery = false
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* CLOSE BUTTON */}
        <button
          onClick={() => {
            audioService.playInteractSound();
            if (isNewDiscovery) {
              onCollect();
            } else {
              onClose();
            }
          }}
          title={isNewDiscovery ? 'Simpan ke Jurnal & Tutup' : 'Tutup'}
          aria-label="Tutup"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full z-10 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* SCROLLABLE HEADER + BODY */}
        <div className="overflow-y-auto flex-1">
          {/* HEADER / DISCOVERY BANNER */}
          <div className="relative p-4 pb-3 sm:p-6 sm:pb-4 bg-gradient-to-b from-amber-950/80 via-slate-900 to-slate-950 border-b border-slate-800 text-center flex flex-col items-center">
            {isNewDiscovery && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-[11px] sm:text-xs uppercase tracking-wider rounded-full shadow-lg mb-2.5 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                Artefak Baru Ditemukan!
              </div>
            )}

            {/* Museum Reliquary Showcase with Spotlighting */}
            <div className="relative my-1.5 p-1 rounded-2xl bg-gradient-to-b from-amber-400/40 via-amber-600/20 to-slate-800/80 shadow-2xl">
              <div
                className="w-24 h-24 sm:w-36 sm:h-36 rounded-xl flex items-center justify-center border border-amber-400/30 relative overflow-hidden"
                style={{
                  backgroundColor: '#090d16',
                  boxShadow: `0 0 45px ${artifact.visualDetail.accentColor}55, inset 0 0 25px rgba(0,0,0,0.8)`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-amber-400/15 via-transparent to-black/60 pointer-events-none" />
                <ArtifactIllustration
                  artifactId={artifact.id}
                  shape={artifact.visualDetail.shape}
                  size="xl"
                  className="z-10 transform hover:scale-110 transition-transform duration-300 scale-75 sm:scale-100"
                />
                <div className="absolute -top-12 -left-12 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              </div>
            </div>

            <h2 className="text-lg sm:text-2xl font-black text-white font-serif tracking-wide mt-2 px-6">
              {artifact.name}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-[11px] sm:text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5 bg-slate-800/90 px-2.5 py-1 rounded-lg border border-slate-700">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{artifact.year}</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/90 px-2.5 py-1 rounded-lg border border-slate-700">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{artifact.location}</span>
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] sm:text-[11px] uppercase font-bold">
                <Award className="w-3 h-3" />
                Benda Pusaka
              </span>
            </div>
          </div>

          {/* BODY CONTENT */}
          <div className="p-4 sm:p-6 space-y-3.5 text-slate-200 text-xs sm:text-sm">
          {/* Main Description */}
          <p className="leading-relaxed text-slate-300 font-sans">{artifact.fullDesc}</p>

          {/* Significance */}
          <div className="bg-slate-950/80 border border-amber-500/20 rounded-xl p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-1.5">
              <BookOpen className="w-4 h-4" />
              Signifikansi Sejarah
            </h4>
            <p className="text-xs leading-relaxed text-slate-300">
              {artifact.historicalSignificance}
            </p>
          </div>

          {/* Fun Fact */}
          {artifact.funFact && (
            <div className="bg-sky-950/40 border border-sky-500/30 rounded-xl p-3.5 text-xs text-sky-200/90 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-sky-300 block mb-0.5">Tahukah Kamu?</strong>
                {artifact.funFact}
              </div>
            </div>
          )}
          </div>
        </div>

        {/* FOOTER ACTIONS */}
        <div className="p-3.5 sm:p-4 bg-slate-950/90 border-t border-slate-800 flex items-center justify-end gap-3 shrink-0">
          <button
            onClick={() => {
              audioService.playInteractSound();
              onCollect();
            }}
            className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 active:scale-98 text-slate-950 font-black rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Simpan ke Jurnal & Lanjutkan</span>
          </button>
        </div>
      </div>
    </div>
  );
};
