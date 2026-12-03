import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Sparkles, BookOpen, Backpack, DoorOpen, LogOut, Search, MessageCircle, Compass } from 'lucide-react';
import { audioService } from '../services/audioService';
import { NearbyTargetType } from '../services/gameEngine';

interface MobileControlsProps {
  onMove: (dx: number, dy: number) => void;
  onInteract: () => void;
  onOpenJournal: () => void;
  onOpenInventory: () => void;
  nearbyTarget: { type: NearbyTargetType; id: string; name: string } | null;
  collectedCount?: number;
}

function getActionMeta(type?: NearbyTargetType) {
  switch (type) {
    case 'enter_building':
      return {
        verb: 'Masuk',
        shortLabel: 'MASUK',
        Icon: DoorOpen,
        btnClass: 'bg-gradient-to-tr from-amber-600 to-amber-400 text-slate-950 border-amber-200 shadow-amber-500/40'
      };
    case 'exit_building':
      return {
        verb: 'Keluar',
        shortLabel: 'KELUAR',
        Icon: LogOut,
        btnClass: 'bg-gradient-to-tr from-amber-600 to-orange-400 text-slate-950 border-amber-200 shadow-amber-500/40'
      };
    case 'search_spot':
      return {
        verb: 'Periksa',
        shortLabel: 'PERIKSA',
        Icon: Search,
        btnClass: 'bg-gradient-to-tr from-sky-600 to-cyan-400 text-slate-950 border-sky-200 shadow-sky-500/40'
      };
    case 'artifact':
      return {
        verb: 'Ambil',
        shortLabel: 'AMBIL',
        Icon: Sparkles,
        btnClass: 'bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 border-white shadow-amber-400/50'
      };
    case 'npc':
      return {
        verb: 'Bicara',
        shortLabel: 'BICARA',
        Icon: MessageCircle,
        btnClass: 'bg-gradient-to-tr from-sky-600 to-blue-400 text-white border-sky-200 shadow-sky-500/40'
      };
    case 'portal':
      return {
        verb: 'Naik',
        shortLabel: 'NAIK',
        Icon: Compass,
        btnClass: 'bg-gradient-to-tr from-cyan-600 to-emerald-400 text-slate-950 border-cyan-200 shadow-cyan-500/40'
      };
    default:
      return {
        verb: '',
        shortLabel: 'AKSI',
        Icon: Sparkles,
        btnClass: 'bg-slate-900/90 text-slate-300 border-slate-700'
      };
  }
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onMove,
  onInteract,
  onOpenJournal,
  onOpenInventory,
  nearbyTarget,
  collectedCount = 0
}) => {
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const pointerIdRef = useRef<number | null>(null);
  const maxRadius = 38;

  const updateStickFromClient = useCallback(
    (clientX: number, clientY: number) => {
      if (!joystickBaseRef.current) return;
      const rect = joystickBaseRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      let dx = clientX - centerX;
      let dy = clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance > maxRadius) {
        dx = (dx / distance) * maxRadius;
        dy = (dy / distance) * maxRadius;
      }

      setKnobPos({ x: dx, y: dy });
      onMove(dx / maxRadius, dy / maxRadius);
    },
    [maxRadius, onMove]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging || pointerIdRef.current !== e.pointerId) return;
      e.preventDefault();
      updateStickFromClient(e.clientX, e.clientY);
    },
    [isDragging, updateStickFromClient]
  );

  const handlePointerEnd = useCallback(
    (e: PointerEvent) => {
      if (pointerIdRef.current !== e.pointerId) return;
      setIsDragging(false);
      pointerIdRef.current = null;
      setKnobPos({ x: 0, y: 0 });
      onMove(0, 0);
    },
    [onMove]
  );

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove, { passive: false });
      window.addEventListener('pointerup', handlePointerEnd);
      window.addEventListener('pointercancel', handlePointerEnd);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerEnd);
      window.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [isDragging, handlePointerMove, handlePointerEnd]);

  const handleJoystickPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    pointerIdRef.current = e.pointerId;
    setIsDragging(true);
    updateStickFromClient(e.clientX, e.clientY);
  };

  const actionMeta = getActionMeta(nearbyTarget?.type);
  const ActionIcon = actionMeta.Icon;

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 px-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-end justify-between pointer-events-none z-30 select-none">
      {/* LEFT THUMB ZONE: VIRTUAL ANALOG JOYSTICK */}
      <div
        ref={joystickBaseRef}
        onPointerDown={handleJoystickPointerDown}
        className="pointer-events-auto relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-950/65 backdrop-blur-md border-2 border-slate-700/80 flex items-center justify-center shadow-2xl active:border-sky-400/80 transition-colors touch-none"
        aria-label="Joystick Gerak"
      >
        <div className="absolute inset-2 rounded-full border border-dashed border-slate-700/50 pointer-events-none" />
        {/* Subtle cardinal direction indicators */}
        <span className="absolute top-1.5 text-[8px] text-slate-500 font-bold pointer-events-none">▲</span>
        <span className="absolute bottom-1.5 text-[8px] text-slate-500 font-bold pointer-events-none">▼</span>
        <span className="absolute left-1.5 text-[8px] text-slate-500 font-bold pointer-events-none">◀</span>
        <span className="absolute right-1.5 text-[8px] text-slate-500 font-bold pointer-events-none">▶</span>

        {/* DRAGGABLE KNOB */}
        <div
          className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-600 to-blue-400 border-2 border-white shadow-xl flex items-center justify-center pointer-events-none"
          style={{
            transform: `translate(${knobPos.x}px, ${knobPos.y}px)`
          }}
        >
          <div className="w-2.5 h-2.5 bg-white rounded-full opacity-85" />
        </div>
      </div>

      {/* RIGHT THUMB ZONE: CONTEXTUAL TARGET CHIP + ACTION BUTTONS */}
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        {/* Contextual Nearby Target Pill (1 clean line, never collides with buttons) */}
        {nearbyTarget && (
          <button
            onClick={() => {
              audioService.playInteractSound();
              onInteract();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-amber-400/70 text-xs font-bold text-white shadow-xl max-w-[205px] active:scale-95 transition-transform"
          >
            <span className="text-amber-300 shrink-0">{actionMeta.verb}:</span>
            <span className="truncate">{nearbyTarget.name}</span>
          </button>
        )}

        <div className="flex items-end gap-2">
          {/* Quick Journal Button */}
          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenJournal();
            }}
            className="w-11 h-11 rounded-full bg-slate-900/90 backdrop-blur-md border border-amber-500/50 text-amber-400 flex items-center justify-center shadow-lg active:scale-90 transition-transform"
            aria-label="Jurnal Sejarah"
          >
            <BookOpen className="w-5 h-5" />
          </button>

          {/* Quick Inventory Button */}
          <button
            onClick={() => {
              audioService.playInteractSound();
              onOpenInventory();
            }}
            className="relative w-11 h-11 rounded-full bg-slate-900/90 backdrop-blur-md border border-sky-500/50 text-sky-400 flex items-center justify-center shadow-lg active:scale-90 transition-transform"
            aria-label="Artefak"
          >
            <Backpack className="w-5 h-5" />
            {collectedCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-sky-500 text-slate-950 text-[10px] font-black flex items-center justify-center border border-slate-900 tabular-nums">
                {collectedCount}
              </span>
            )}
          </button>

          {/* PRIMARY CONTEXTUAL ACTION BUTTON */}
          <button
            onClick={() => {
              audioService.playInteractSound();
              onInteract();
            }}
            className={`w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-2xl active:scale-90 transition-all font-black text-[10px] tracking-tight border-2 ${actionMeta.btnClass} ${
              nearbyTarget ? 'scale-105' : ''
            }`}
            aria-label={nearbyTarget ? `${actionMeta.verb} ${nearbyTarget.name}` : 'Tombol Interaksi'}
          >
            <ActionIcon className="w-5 h-5 mb-0.5" />
            <span className="leading-none">{actionMeta.shortLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
