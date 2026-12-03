import React, { useState } from 'react';
import { Chapter, PlayerState, Quest, BuildingInterior } from '../types/game';
import { NearbyTargetType } from '../services/gameEngine';
import {
  BookOpen,
  Compass,
  Backpack,
  Settings,
  HelpCircle,
  MapPin,
  Sparkles,
  DoorOpen,
  LogOut,
  Search,
  ChevronDown,
  ChevronUp,
  Radar
} from 'lucide-react';
import { PlayerAvatar } from './PlayerAvatar';
import { audioService } from '../services/audioService';

interface HUDProps {
  chapter: Chapter;
  player: PlayerState;
  quest: Quest;
  collectedCount: number;
  totalArtifacts: number;
  nearbyTarget: { type: NearbyTargetType; id: string; name: string } | null;
  activeInterior?: BuildingInterior | null;
  showTouchControls?: boolean;
  onExitBuilding?: () => void;
  onOpenJournal: () => void;
  onOpenTimeline: () => void;
  onOpenInventory: () => void;
  onOpenSettings: () => void;
  onInteract: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  chapter,
  player,
  quest,
  collectedCount,
  totalArtifacts,
  nearbyTarget,
  activeInterior,
  showTouchControls = true,
  onExitBuilding,
  onOpenJournal,
  onOpenTimeline,
  onOpenInventory,
  onOpenSettings,
  onInteract
}) => {
  const [isMobileQuestExpanded, setIsMobileQuestExpanded] = useState(false);

  const currentStep = quest.steps[quest.currentStepIndex];
  const nonPortalSteps = quest.steps.filter(
    s => s.targetType !== 'location' && !s.id.includes('portal') && !s.targetId.includes('portal')
  );
  const allCompleted =
    quest.isCompleted ||
    (nonPortalSteps.length > 0 ? nonPortalSteps.every(s => s.isCompleted) : quest.steps.every(s => s.isCompleted));

  // Calculate minimap blips (outdoor world or active interior room)
  const mapW = activeInterior ? activeInterior.roomWidth : chapter.mapWidth;
  const mapH = activeInterior ? activeInterior.roomHeight : chapter.mapHeight;
  const miniW = 140;
  const miniH = 95;
  const playerMiniX = Math.max(2, Math.min(miniW - 2, (player.x / mapW) * miniW));
  const playerMiniY = Math.max(2, Math.min(miniH - 2, (player.y / mapH) * miniH));

  const renderMinimapContent = () => (
    <div
      className="relative bg-slate-950 border border-slate-800 rounded-lg overflow-hidden shrink-0"
      style={{ width: miniW, height: miniH }}
    >
      {activeInterior ? (
        <>
          {activeInterior.props.map(prop => (
            <div
              key={prop.id}
              className={`absolute rounded-[1px] ${
                prop.kind === 'rug' ? 'bg-amber-900/40' : 'bg-slate-600/80'
              }`}
              style={{
                left: (prop.x / mapW) * miniW,
                top: (prop.y / mapH) * miniH,
                width: Math.max(3, (prop.width / mapW) * miniW),
                height: Math.max(3, (prop.height / mapH) * miniH)
              }}
            />
          ))}
          {activeInterior.partitions?.map((seg, idx) => (
            <div
              key={`part_${idx}`}
              className="absolute bg-amber-500/80 rounded-[1px]"
              style={{
                left: (seg.x / mapW) * miniW,
                top: (seg.y / mapH) * miniH,
                width: Math.max(2, (seg.width / mapW) * miniW),
                height: Math.max(2, (seg.height / mapH) * miniH)
              }}
            />
          ))}
          {activeInterior.artifactPos &&
            chapter.artifacts.some(a => {
              if (a.collected || a.buildingId !== activeInterior.buildingId) return false;
              if (a.spawned) return true;
              const step = quest.steps[quest.currentStepIndex];
              if (step && step.targetType === 'artifact' && step.targetId === a.id) return true;
              if (a.requiredStepId) {
                const s = quest.steps.find(st => st.id === a.requiredStepId);
                return !!s && s.isCompleted;
              }
              return false;
            }) && (
              <div
                className="absolute w-3 h-3 -translate-x-1.5 -translate-y-1.5 bg-amber-300 rounded-full border border-amber-500 animate-ping z-10"
                style={{
                  left: (activeInterior.artifactPos.x / mapW) * miniW,
                  top: (activeInterior.artifactPos.y / mapH) * miniH
                }}
                title={activeInterior.artifactPos.chamberLabel || 'Artefak di Ruang Terpisah'}
              />
            )}
          {activeInterior.searchSpots.map(spot => (
            <div
              key={spot.id}
              className="absolute w-2 h-2 -translate-x-1 -translate-y-1 bg-sky-400 rounded-full border border-sky-200"
              style={{
                left: (spot.x / mapW) * miniW,
                top: (spot.y / mapH) * miniH
              }}
              title={spot.label}
            />
          ))}
          <div
            className="absolute w-3.5 h-1.5 -translate-x-1/2 -translate-y-1 bg-amber-400 rounded-sm"
            style={{
              left: (activeInterior.doorX / mapW) * miniW,
              top: (activeInterior.roomHeight / mapH) * miniH - 2
            }}
            title="Pintu Keluar"
          />
        </>
      ) : (
        <>
          {chapter.tiles.map(tile => (
            <div
              key={tile.id}
              className="absolute bg-slate-700/60 rounded-[1px]"
              style={{
                left: (tile.x / mapW) * miniW,
                top: (tile.y / mapH) * miniH,
                width: Math.max(2, (tile.width / mapW) * miniW),
                height: Math.max(2, (tile.height / mapH) * miniH)
              }}
            />
          ))}
          {chapter.npcs.map(npc => (
            <div
              key={npc.id}
              className="absolute w-2 h-2 -translate-x-1 -translate-y-1 bg-amber-400 rounded-full shadow-sm"
              style={{
                left: (npc.x / mapW) * miniW,
                top: (npc.y / mapH) * miniH
              }}
              title={npc.name}
            />
          ))}
          {chapter.artifacts
            .filter(art => {
              if (art.collected) return false;
              if (art.spawned) return true;
              const step = quest.steps[quest.currentStepIndex];
              if (step && step.targetType === 'artifact' && step.targetId === art.id) {
                return true;
              }
              if (art.requiredStepId) {
                const s = quest.steps.find(st => st.id === art.requiredStepId);
                return !!s && s.isCompleted;
              }
              return false;
            })
            .map(art => {
              const isCurrentTarget = quest.steps[quest.currentStepIndex]?.targetId === art.id;
              return (
                <div
                  key={art.id}
                  className={`absolute -translate-x-1.5 -translate-y-1.5 rounded-full ${
                    isCurrentTarget
                      ? 'w-3.5 h-3.5 bg-amber-300 border-2 border-amber-500 animate-ping z-10'
                      : 'w-2 h-2 bg-amber-400 border border-amber-200 opacity-95 shadow-sm'
                  }`}
                  style={{
                    left: (art.x / mapW) * miniW,
                    top: (art.y / mapH) * miniH
                  }}
                  title={`Peninggalan: ${art.name}${isCurrentTarget ? ' – TARGET MISI' : ''}`}
                />
              );
            })}
          {(() => {
            let vIcon = '⚓';
            let vName = 'Kapal Layar Jung';
            if (chapter.id === 'ch2_kedatangan_eropa') {
              vIcon = '🐎';
              vName = 'Kuda Ksatria';
            } else if (chapter.id === 'ch3_masa_penjajahan') {
              vIcon = '🎠';
              vName = 'Kereta Kuda';
            } else if (chapter.id === 'ch4_kebangkitan_nasional') {
              vIcon = '🚂';
              vName = 'Kereta Api Uap';
            } else if (chapter.id === 'ch5_proklamasi_1945') {
              vIcon = '🚗';
              vName = 'Mobil Perjuangan';
            } else if (chapter.id === 'ch6_mempertahankan_kemerdekaan') {
              vIcon = '✈️';
              vName = 'Pesawat Merdeka';
            }
            const isReady = allCompleted;

            return (
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
                style={{
                  left: (chapter.timePortal.x / mapW) * miniW,
                  top: (chapter.timePortal.y / mapH) * miniH
                }}
                title={`${vIcon} ${vName}: ${isReady ? 'SIAP PINDAH ERA (Tekan E)' : 'Terkunci (Selesaikan Misi)'}`}
              >
                {isReady && <span className="absolute w-4 h-4 rounded-full bg-cyan-400/40 animate-ping" />}
                <div
                  className={`w-3 h-3 rounded-full flex items-center justify-center text-[8px] font-bold border ${
                    isReady
                      ? 'bg-cyan-500 border-cyan-200 text-white shadow-sm shadow-cyan-500/50'
                      : 'bg-amber-600/90 border-amber-300/60 text-amber-100'
                  }`}
                >
                  <span className="leading-none select-none">{vIcon}</span>
                </div>
              </div>
            );
          })()}
        </>
      )}

      {/* Player dot */}
      <div
        className="absolute w-2.5 h-2.5 -translate-x-1.5 -translate-y-1.5 bg-emerald-400 rounded-full border border-white z-10"
        style={{
          left: playerMiniX,
          top: playerMiniY
        }}
      />
    </div>
  );

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4 md:p-5 overflow-hidden z-20">
      {/* ======================================================================== */}
      {/* MOBILE COMPACT STACKED TOP HUD (< md): ZERO OVERLAP, INTERACTIVE DRAWER  */}
      {/* ======================================================================== */}
      <div className="md:hidden flex flex-col gap-1.5 w-full">
        {/* ROW 1: Compact Single-Line Header */}
        <div className="pointer-events-auto flex items-center justify-between gap-2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl px-2.5 py-1.5 shadow-xl">
          {/* Avatar + Chapter Info */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              onClick={() => {
                audioService.playInteractSound();
                onOpenSettings();
              }}
              className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg active:scale-95 transition-transform"
              title="Profil & Pengaturan"
            >
              <PlayerAvatar outfit={player.outfit} size="sm" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span
                  className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded text-white shrink-0"
                  style={{ backgroundColor: chapter.themeColor }}
                >
                  Bab {chapter.number}
                </span>
                <span className="text-[11px] font-bold text-white font-serif truncate">
                  {chapter.title}
                </span>
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {chapter.yearRange} · {collectedCount}/{totalArtifacts} Artefak
              </div>
            </div>
          </div>

          {/* Quick Top Controls (Interactive Quest/Radar toggle, Timeline, Settings) */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                audioService.playInteractSound();
                setIsMobileQuestExpanded(prev => !prev);
              }}
              className={`h-9 px-2 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors whitespace-nowrap ${
                isMobileQuestExpanded
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-800/90 text-amber-300 border-amber-500/40'
              }`}
              aria-expanded={isMobileQuestExpanded}
              title="Buka / Tutup Detail Misi & Radar"
            >
              <Radar className="w-3.5 h-3.5 shrink-0" />
              <span className="tabular-nums">
                {allCompleted ? 'Selesai' : `${Math.min(quest.currentStepIndex + 1, quest.steps.length)}/${quest.steps.length}`}
              </span>
              {isMobileQuestExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>

            <button
              onClick={() => {
                audioService.playInteractSound();
                onOpenTimeline();
              }}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700 text-purple-300 active:scale-95 transition-transform"
              aria-label="Garis Waktu"
              title="Garis Waktu Sejarah"
            >
              <Compass className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                audioService.playInteractSound();
                onOpenSettings();
              }}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200 active:scale-95 transition-transform"
              aria-label="Pengaturan"
              title="Pengaturan"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ROW 2: Slim Active Interior Strip (Only when inside a building) */}
        {activeInterior && (
          <div className="pointer-events-auto bg-amber-950/90 backdrop-blur-md border border-amber-500/50 rounded-xl px-3 py-1.5 shadow-lg flex items-center justify-between gap-2">
            <div className="min-w-0 flex items-center gap-1.5">
              <DoorOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="text-[11px] font-bold text-white truncate">{activeInterior.name}</span>
            </div>
            {onExitBuilding && (
              <button
                onClick={onExitBuilding}
                className="shrink-0 flex items-center gap-1 px-2.5 py-1 bg-amber-500 active:bg-amber-400 text-slate-950 font-bold text-[11px] rounded-lg transition-colors"
              >
                <LogOut className="w-3 h-3" />
                <span>Keluar</span>
              </button>
            )}
          </div>
        )}

        {/* ROW 3: Interactive 1-Line Quest Ticker (Tap to expand detail & Minimap Radar) */}
        <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md border border-amber-500/30 rounded-xl shadow-lg overflow-hidden">
          <button
            onClick={() => {
              audioService.playInteractSound();
              setIsMobileQuestExpanded(prev => !prev);
            }}
            className="w-full px-3 py-2 flex items-center justify-between gap-2 text-left active:bg-slate-800/60 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                  allCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-400'
                }`}
              >
                {allCompleted ? '✓' : quest.currentStepIndex + 1}
              </span>
              <span className="text-xs font-medium text-slate-100 truncate">
                {currentStep && !allCompleted
                  ? currentStep.instruction
                  : 'Misi selesai! Naik kendaraan waktu.'}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-amber-400 shrink-0">
              {isMobileQuestExpanded ? 'Tutup' : 'Detail'}
            </span>
          </button>

          {isMobileQuestExpanded && (
            <div className="px-3 pb-3 pt-1.5 border-t border-slate-800/80 flex flex-col sm:flex-row gap-2.5">
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                    {quest.title}
                  </span>
                  <span className="text-[10px] text-slate-400 tabular-nums shrink-0">
                    Langkah {Math.min(quest.currentStepIndex + 1, quest.steps.length)}/{quest.steps.length}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {currentStep && !allCompleted
                    ? currentStep.instruction
                    : 'Misi era selesai! Dekati dan masuki Kendaraan Waktu untuk melanjutkan ke babak berikutnya.'}
                </p>
                {currentStep?.hint && !allCompleted && (
                  <p className="text-[11px] text-amber-300/85 flex items-start gap-1 leading-relaxed">
                    <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{currentStep.hint}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 pt-1 border-t border-slate-800/60">
                <div className="text-[10px] text-slate-400 space-y-1">
                  <div className="font-bold text-slate-300 uppercase">Radar Peta</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Kamu
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Tokoh / Artefak
                  </div>
                </div>
                {renderMinimapContent()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ======================================================================== */}
      {/* DESKTOP TOP BAR (md+): SPACIOUS SIDE-BY-SIDE LAYOUT                      */}
      {/* ======================================================================== */}
      <div className="hidden md:flex items-start justify-between w-full gap-4">
        {/* PLAYER AVATAR & CHAPTER BADGE (+ INTERIOR ROOM INDICATOR) */}
        <div className="flex flex-col gap-2 max-w-sm">
          <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 shadow-xl flex items-center gap-3">
            <button
              onClick={onOpenSettings}
              className="group relative cursor-pointer shrink-0"
              title="Kustomisasi Karakter & Pengaturan"
            >
              <PlayerAvatar outfit={player.outfit} size="md" className="group-hover:border-amber-300 transition-colors" />
              <span className="absolute -bottom-1 inset-x-0 mx-auto w-fit px-1.5 py-0.2 bg-amber-500 text-slate-950 font-black text-[9px] rounded truncate max-w-[52px]">
                {player.characterName}
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="px-2 py-0.5 text-xs font-bold uppercase rounded-md text-white shadow-sm shrink-0"
                  style={{ backgroundColor: chapter.themeColor }}
                >
                  Babak {chapter.number}
                </span>
                <span className="text-xs font-semibold text-slate-300 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                  <span className="truncate">{chapter.yearRange}</span>
                </span>
              </div>
              <h2 className="text-base font-bold text-white tracking-wide font-serif line-clamp-1">
                {chapter.title}
              </h2>
              <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{chapter.locationName}</p>
            </div>
          </div>

          {activeInterior && (
            <div className="pointer-events-auto bg-amber-950/90 backdrop-blur-md border border-amber-500/50 rounded-xl px-3 py-2 shadow-lg flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  Di Dalam Ruangan
                </div>
                <div className="text-xs font-bold text-white truncate">{activeInterior.name}</div>
              </div>
              {onExitBuilding && (
                <button
                  onClick={onExitBuilding}
                  className="shrink-0 flex items-center gap-1 px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] rounded-lg transition-colors cursor-pointer"
                  title="Keluar ke Peta Utama"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Keluar</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* ACTIVE QUEST & MINIMAP PANEL */}
        <div className="flex items-start gap-2">
          <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md border border-amber-500/30 rounded-xl p-3 shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Misi Aktif
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-800 text-slate-300 rounded-full tabular-nums">
                Langkah {Math.min(quest.currentStepIndex + 1, quest.steps.length)} / {quest.steps.length}
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 mb-1">{quest.title}</h3>
            {currentStep && !allCompleted ? (
              <div className="bg-slate-950/80 rounded-lg p-2 border border-slate-800/80 text-xs">
                <div className="flex items-start gap-2 text-slate-200 font-medium">
                  <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {quest.currentStepIndex + 1}
                  </span>
                  <span>{currentStep.instruction}</span>
                </div>
                {currentStep.hint && (
                  <p className="text-[11px] text-amber-300/80 mt-1 pl-6 flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 shrink-0" />
                    {currentStep.hint}
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-lg p-2 text-xs text-emerald-300 font-semibold flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-[10px] font-bold">
                  ✓
                </span>
                Misi era selesai! Masuki Kendaraan Waktu untuk melanjutkan.
              </div>
            )}
          </div>

          <div className="pointer-events-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2 shadow-xl">
            <div className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center justify-between gap-2">
              <span>Radar Peta</span>
              <span className="text-amber-400 tabular-nums">
                {collectedCount}/{totalArtifacts} Artefak
              </span>
            </div>
            {renderMinimapContent()}
          </div>
        </div>
      </div>

      {/* ======================================================================== */}
      {/* PROXIMITY INTERACTION POPUP (Desktop, or Mobile when Joystick Hidden)    */}
      {/* ======================================================================== */}
      {nearbyTarget && (
        <div
          className={`self-center pointer-events-auto mb-2 animate-bounce ${
            showTouchControls ? 'hidden md:block' : 'block'
          }`}
        >
          <button
            onClick={onInteract}
            className={`flex items-center gap-2.5 px-5 py-3 text-white font-bold rounded-full shadow-2xl border-2 active:scale-95 transition-all text-sm sm:text-base cursor-pointer max-w-[90vw] ${
              nearbyTarget.type === 'enter_building' || nearbyTarget.type === 'exit_building'
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 border-amber-300/70'
                : 'bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 border-sky-300/60'
            }`}
          >
            {nearbyTarget.type === 'enter_building' ? (
              <DoorOpen className="w-5 h-5 shrink-0" />
            ) : nearbyTarget.type === 'exit_building' ? (
              <LogOut className="w-5 h-5 shrink-0" />
            ) : nearbyTarget.type === 'search_spot' ? (
              <Search className="w-5 h-5 shrink-0" />
            ) : (
              <Sparkles className="w-5 h-5 shrink-0 animate-spin" style={{ animationDuration: '3s' }} />
            )}
            <span className="truncate">
              {nearbyTarget.type === 'enter_building'
                ? 'Masuk: '
                : nearbyTarget.type === 'exit_building'
                ? 'Keluar: '
                : nearbyTarget.type === 'search_spot'
                ? 'Periksa: '
                : nearbyTarget.type === 'artifact'
                ? 'Ambil: '
                : 'Interaksi: '}
              <strong className="text-yellow-200">{nearbyTarget.name}</strong>
            </span>
            <span className="hidden md:inline-block px-2 py-0.5 bg-black/40 text-xs rounded border border-white/20 shrink-0">
              [E]
            </span>
          </button>
        </div>
      )}

      {/* ======================================================================== */}
      {/* BOTTOM ACTION BAR (Hidden on mobile when Touch Controls are active!)     */}
      {/* ======================================================================== */}
      <div
        className={`items-center justify-between w-full ${
          showTouchControls ? 'hidden md:flex' : 'flex'
        }`}
      >
        {/* KEYBOARD CONTROLS HELPER (Desktop) */}
        <div className="hidden md:flex items-center gap-2 pointer-events-auto bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-[11px] text-slate-400">
          <span>
            Gerak: <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700">W</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700 mx-0.5">A</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700">S</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700 ml-0.5">D</kbd>
          </span>
          <span className="text-slate-600">|</span>
          <span>
            Interaksi: <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700">E</kbd> / <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded border border-slate-700">Spasi</kbd>
          </span>
        </div>

        {/* QUICK MENU BUTTONS */}
        <div className="flex items-center gap-2 pointer-events-auto ml-auto">
          <button
            onClick={onOpenJournal}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-slate-200 hover:text-amber-300 font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 shadow-lg transition-all cursor-pointer"
            title="Buka Jurnal Sejarah"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Jurnal Sejarah</span>
          </button>
          <button
            onClick={onOpenInventory}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-slate-200 hover:text-sky-300 font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 shadow-lg transition-all cursor-pointer"
            title="Buka Koleksi Artefak & Dokumen"
          >
            <Backpack className="w-4 h-4 text-sky-400" />
            <span className="hidden sm:inline">Artefak</span>
            <span className="px-1.5 py-0.2 bg-sky-950 text-sky-300 text-[10px] rounded-full border border-sky-700/50 tabular-nums">
              {collectedCount}
            </span>
          </button>
          <button
            onClick={onOpenTimeline}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-slate-200 hover:text-purple-300 font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 shadow-lg transition-all cursor-pointer"
            title="Buka Garis Waktu Sejarah"
          >
            <Compass className="w-4 h-4 text-purple-400" />
            <span className="hidden sm:inline">Garis Waktu</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="p-2.5 bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-slate-300 hover:text-white rounded-xl border border-slate-700 shadow-lg transition-all cursor-pointer"
            title="Pengaturan & Menu"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
