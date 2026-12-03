import React, { useEffect, useState } from 'react';
import { DialogueNode, NPC } from '../types/game';
import { audioService } from '../services/audioService';
import { NPCPortrait } from './NPCPortrait';
import { BookOpen, ChevronRight, X } from 'lucide-react';

interface DialogueModalProps {
  npc: NPC;
  currentNode: DialogueNode;
  onSelectOption: (option: {
    text: string;
    nextNodeId?: string;
    action?: 'complete_step' | 'give_item' | 'start_quest' | 'open_journal' | 'trigger_cutscene';
    payload?: string;
  }) => void;
  onClose: () => void;
}

export const DialogueModal: React.FC<DialogueModalProps> = ({
  npc,
  currentNode,
  onSelectOption,
  onClose
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let currentIndex = 0;
    const fullText = currentNode.text;
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
        if (currentIndex % 3 === 0) {
          audioService.playDialogueBlip();
        }
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 22);
    return () => clearInterval(typingInterval);
  }, [currentNode]);

  const handleSkipTyping = () => {
    if (isTyping) {
      setDisplayedText(currentNode.text);
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in font-sans">
      <div
        className="w-full max-w-2xl max-h-[88dvh] bg-slate-900 border-2 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all"
        style={{ borderColor: npc.colorTheme }}
        onClick={handleSkipTyping}
      >
        {/* HEADER / CHARACTER INFO */}
        <div className="flex items-center justify-between gap-2 p-3 sm:p-4 bg-slate-950/80 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {/* Avatar frame with authentic historical figure portrait */}
            <div
              className="w-12 h-12 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 shrink-0 shadow-2xl p-0.5 overflow-hidden transition-all ring-2 ring-amber-500/30"
              style={{ backgroundColor: `${npc.colorTheme}25`, borderColor: npc.colorTheme }}
            >
              <NPCPortrait npcId={npc.id} size="lg" className="w-full h-full rounded-xl" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-sm sm:text-lg font-bold text-white tracking-wide font-serif leading-tight">
                  {currentNode.speaker || npc.name}
                </h3>
                <span
                  className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md text-white shrink-0"
                  style={{ backgroundColor: npc.colorTheme }}
                >
                  {npc.title}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 truncate mt-0.5">{currentNode.speakerRole || npc.role}</p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all cursor-pointer shrink-0"
            title="Tutup dialog"
            aria-label="Tutup dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* DIALOGUE BODY */}
        <div className="p-4 sm:p-5 flex flex-col gap-3.5 overflow-y-auto flex-1">
          {/* Speech Text */}
          <div className="text-slate-100 text-sm sm:text-lg leading-relaxed font-sans min-h-[3.5rem]">
            {displayedText}
            {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-amber-400 animate-pulse" />}
          </div>
          {isTyping && (
            <p className="text-[11px] text-slate-400 italic">Ketuk teks untuk menampilkan seluruh percakapan</p>
          )}

          {/* HISTORICAL CONTEXT CALLOUT */}
          {currentNode.historicalNote && !isTyping && (
            <div className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-200/90 flex items-start gap-2.5 shadow-md">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-300 block mb-0.5">Catatan Sejarah:</strong>
                {currentNode.historicalNote}
              </div>
            </div>
          )}

          {/* DIALOGUE OPTIONS & REPLIES */}
          {!isTyping && (
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-800">
              {currentNode.options && currentNode.options.length > 0 ? (
                currentNode.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={e => {
                      e.stopPropagation();
                      audioService.playInteractSound();
                      onSelectOption(opt);
                    }}
                    className="flex items-center justify-between p-3.5 bg-slate-800/80 hover:bg-slate-700/90 active:scale-[0.99] rounded-xl border border-slate-700 hover:border-amber-400 text-left text-sm font-semibold text-slate-100 hover:text-amber-300 transition-all cursor-pointer group"
                  >
                    <span>{opt.text}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                  </button>
                ))
              ) : (
                <button
                  onClick={e => {
                    e.stopPropagation();
                    audioService.playInteractSound();
                    onClose();
                  }}
                  className="flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  <span>Tutup Percakapan</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
