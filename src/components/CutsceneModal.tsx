import React, { useEffect, useState, useRef } from 'react';
import { CutsceneSlide } from '../types/game';
import { audioService } from '../services/audioService';
import { BookOpen, ChevronRight, SkipForward } from 'lucide-react';

interface CutsceneModalProps {
  slides: CutsceneSlide[];
  onComplete: () => void;
}

export const CutsceneModal: React.FC<CutsceneModalProps> = ({ slides, onComplete }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const slide = slides[currentSlideIndex] ?? slides[0];

  useEffect(() => {
    setCurrentSlideIndex(0);
  }, [slides]);

  useEffect(() => {
    if (!slide) return;
    setDisplayedText('');
    setIsTyping(true);
    let currentIndex = 0;
    const fullText = slide.narrative;
    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
        if (currentIndex % 3 === 0) {
          audioService.playDialogueBlip(-40);
        }
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [currentSlideIndex, slide]);

  const handleNext = () => {
    if (isTyping && slide) {
      setDisplayedText(slide.narrative);
      setIsTyping(false);
      return;
    }
    if (currentSlideIndex < slides.length - 1) {
      audioService.playInteractSound();
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      audioService.playTimeWarp();
      onCompleteRef.current();
    }
  };

  const handleSkip = () => {
    audioService.playInteractSound();
    onCompleteRef.current();
  };

  if (!slide) return null;

  return (
    <div
      onClick={handleNext}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black cursor-pointer select-none animate-fade-in"
    >
      {/* TOP WIDESCREEN LETTERBOX */}
      <div className="h-14 sm:h-20 bg-black flex items-center justify-between gap-2 px-3.5 sm:px-6 z-10 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-red-600 rounded-full animate-ping shrink-0" />
          <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase truncate">
            <span className="hidden sm:inline">Rekaman Perjalanan Waktu · </span>
            Babak {currentSlideIndex + 1}/{slides.length}
          </span>
        </div>
        <button
          onClick={e => {
            e.stopPropagation();
            handleSkip();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold border border-slate-700 transition-all cursor-pointer shrink-0"
        >
          <span>Lewati</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* CENTER CINEMATIC SCENARIO */}
      <div className="flex-1 flex flex-col items-center justify-center p-5 sm:p-12 relative overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {/* Ambient background aura */}
        <div className="absolute w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-2xl text-center space-y-3 sm:space-y-4 my-auto">
          {slide.subtitle && (
            <p className="text-[11px] sm:text-sm font-bold text-amber-400 uppercase tracking-widest font-sans">
              {slide.subtitle}
            </p>
          )}

          <h2 className="text-xl sm:text-4xl font-black text-white font-serif tracking-wide leading-tight">
            {slide.title}
          </h2>

          <div className="text-sm sm:text-xl text-slate-200 leading-relaxed font-sans min-h-[4rem] max-w-xl mx-auto">
            {displayedText}
            {isTyping && <span className="inline-block w-2 h-4 sm:h-5 ml-1 bg-amber-400 animate-pulse" />}
          </div>

          {/* HISTORICAL FACT NOTE */}
          {slide.historicalFact && !isTyping && (
            <div className="mt-4 sm:mt-6 inline-flex items-start gap-2 px-3.5 py-2.5 bg-amber-950/40 border border-amber-500/30 rounded-xl text-xs text-amber-300 text-left max-w-lg mx-auto shadow-lg animate-fade-in">
              <BookOpen className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <span>
                <strong>Konteks Sejarah:</strong> {slide.historicalFact}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM WIDESCREEN LETTERBOX */}
      <div className="h-16 sm:h-24 bg-black flex items-center justify-between gap-2 px-3.5 sm:px-6 z-10 border-t border-white/5 shrink-0">
        <span className="text-[11px] sm:text-xs text-slate-400 font-sans truncate">
          Ketuk layar untuk melanjutkan
        </span>
        <div className="flex items-center gap-2 ml-auto shrink-0">
          <button
            onClick={e => {
              e.stopPropagation();
              handleNext();
            }}
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all cursor-pointer"
          >
            <span>{currentSlideIndex < slides.length - 1 ? 'Lanjutkan' : 'Mulai Petualangan'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
