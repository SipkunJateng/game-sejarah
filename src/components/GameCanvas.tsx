import React, { useEffect, useRef } from 'react';
import { Chapter, PlayerState, NPC, Artifact, DialogueNode, WeatherState, BuildingInterior } from '../types/game';
import { GameEngine, NearbyTargetType } from '../services/gameEngine';
import { audioService } from '../services/audioService';

interface GameCanvasProps {
  chapter: Chapter;
  playerState: PlayerState;
  onUpdatePlayerPos: (x: number, y: number) => void;
  onOpenDialogue: (npc: NPC, node: DialogueNode) => void;
  onDiscoverArtifact: (artifact: Artifact) => void;
  onEnterPortal: () => void;
  onNearbyTargetChange: (target: { type: NearbyTargetType; id: string; name: string } | null) => void;
  onWeatherChange?: (weather: WeatherState) => void;
  onInteriorChange?: (interior: BuildingInterior | null) => void;
  onRoomNotice?: (notice: { title: string; message: string; isDiscovery?: boolean }) => void;
  onFindArtifactInRoom?: (artifactId: string) => void;
  registerEngineMove?: (callback: (dx: number, dy: number) => void) => void;
  registerEngineInteract?: (callback: () => void) => void;
  registerEngineExitBuilding?: (callback: () => void) => void;
  isPaused?: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  chapter,
  playerState,
  onUpdatePlayerPos,
  onOpenDialogue,
  onDiscoverArtifact,
  onEnterPortal,
  onNearbyTargetChange,
  onWeatherChange,
  onInteriorChange,
  onRoomNotice,
  onFindArtifactInRoom,
  registerEngineMove,
  registerEngineInteract,
  registerEngineExitBuilding,
  isPaused = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  // Keep latest refs to prevent stale closure issues
  const chapterRef = useRef(chapter);
  chapterRef.current = chapter;
  const onOpenDialogueRef = useRef(onOpenDialogue);
  onOpenDialogueRef.current = onOpenDialogue;
  const onDiscoverArtifactRef = useRef(onDiscoverArtifact);
  onDiscoverArtifactRef.current = onDiscoverArtifact;
  const onEnterPortalRef = useRef(onEnterPortal);
  onEnterPortalRef.current = onEnterPortal;
  const onNearbyTargetChangeRef = useRef(onNearbyTargetChange);
  onNearbyTargetChangeRef.current = onNearbyTargetChange;
  const onUpdatePlayerPosRef = useRef(onUpdatePlayerPos);
  onUpdatePlayerPosRef.current = onUpdatePlayerPos;
  const onWeatherChangeRef = useRef(onWeatherChange);
  onWeatherChangeRef.current = onWeatherChange;
  const onInteriorChangeRef = useRef(onInteriorChange);
  onInteriorChangeRef.current = onInteriorChange;
  const onRoomNoticeRef = useRef(onRoomNotice);
  onRoomNoticeRef.current = onRoomNotice;
  const onFindArtifactInRoomRef = useRef(onFindArtifactInRoom);
  onFindArtifactInRoomRef.current = onFindArtifactInRoom;
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  // Propagate chapter state updates to active engine
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.chapter = chapter;
    }
  }, [chapter]);

  // Propagate character name and outfit customization to active engine
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.player.characterName = playerState.characterName;
      engineRef.current.player.outfit = playerState.outfit;
    }
  }, [playerState.characterName, playerState.outfit]);

  // Pause engine input when modals or transitions are open
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.isPaused = isPaused;
      if (isPaused) {
        engineRef.current.keys = {};
      }
    }
  }, [isPaused]);

  // Initialize GameEngine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Resize canvas to full window
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      engineRef.current?.updateViewportZoom();
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const engine = new GameEngine(canvas, chapter, { ...playerState });
    engine.isPaused = isPausedRef.current;
    engineRef.current = engine;

    // Callbacks always read from fresh refs
    engine.onInteractCallback = target => {
      const currentCh = chapterRef.current;
      if (target.type === 'npc') {
        const npc = currentCh.npcs.find(n => n.id === target.id);
        if (npc) {
          const rootNode = npc.dialogues[npc.dialogueRootId];
          if (rootNode) onOpenDialogueRef.current(npc, rootNode);
        }
      } else if (target.type === 'artifact') {
        const art = currentCh.artifacts.find(a => a.id === target.id);
        if (art && !art.collected) {
          onDiscoverArtifactRef.current(art);
        }
      } else if (target.type === 'portal') {
        onEnterPortalRef.current();
      }
    };

    engine.onInteriorChangeCallback = interior => {
      onInteriorChangeRef.current?.(interior);
    };

    engine.onRoomNoticeCallback = notice => {
      onRoomNoticeRef.current?.(notice);
    };

    engine.onFindArtifactInRoomCallback = artifactId => {
      onFindArtifactInRoomRef.current?.(artifactId);
    };

    engine.onStepSoundCallback = () => {
      audioService.playStepSound();
    };

    engine.onWeatherChangeCallback = weather => {
      onWeatherChangeRef.current?.(weather);
    };

    engine.start();

    // Register external controllers for virtual stick, interaction button, and room exit
    if (registerEngineMove) {
      registerEngineMove((dx, dy) => {
        engine.setVirtualMovement(dx, dy);
      });
    }

    if (registerEngineInteract) {
      registerEngineInteract(() => {
        engine.triggerInteraction();
      });
    }

    if (registerEngineExitBuilding) {
      registerEngineExitBuilding(() => {
        engine.exitBuilding();
      });
    }

    // Key listeners
    const onKeyDown = (e: KeyboardEvent) => {
      engine.handleKeyDown(e.code);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      engine.handleKeyUp(e.code);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Poll nearby target & position (only if running)
    const pollInterval = setInterval(() => {
      if (engine.isRunning) {
        onNearbyTargetChangeRef.current(engine.nearbyTarget);
        // Only update parent pos if player actually moved to avoid unnecessary re-renders
        if (engine.player.isMoving) {
          onUpdatePlayerPosRef.current(engine.player.x, engine.player.y);
        }
      }
    }, 100);

    return () => {
      clearInterval(pollInterval);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      engine.stop();
    };
  }, [chapter.id]);

  // Handle canvas click / tap for click-to-move
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!engineRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const zoom = engineRef.current.zoom || 1;
    const clickScreenX = (e.clientX - rect.left) / zoom;
    const clickScreenY = (e.clientY - rect.top) / zoom;

    const worldX = clickScreenX + engineRef.current.camera.x;
    const worldY = clickScreenY + engineRef.current.camera.y;

    engineRef.current.setClickTarget(worldX, worldY);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
    />
  );
};
