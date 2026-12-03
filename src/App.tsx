import { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Search } from 'lucide-react';
import { Chapter, EraId, PlayerState, NPC, Artifact, DialogueNode, GameSettings, Achievement, WeatherState, BuildingInterior } from './types/game';
import { NearbyTargetType } from './services/gameEngine';
import { CHAPTERS_DATA, INITIAL_ACHIEVEMENTS } from './data/chaptersData';
import { audioService } from './services/audioService';
import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/HUD';
import { DialogueModal } from './components/DialogueModal';
import { ArtifactModal } from './components/ArtifactModal';
import { JournalModal } from './components/JournalModal';
import { TimelineModal } from './components/TimelineModal';
import { InventoryModal } from './components/InventoryModal';
import { AchievementsModal } from './components/AchievementsModal';
import { SettingsModal } from './components/SettingsModal';
import { CutsceneModal } from './components/CutsceneModal';
import { MainMenu } from './components/MainMenu';
import { LoadingScreen } from './components/LoadingScreen';
import { MobileControls } from './components/MobileControls';
import { TimeTravelTransition, getVehicleTypeForEra, getVehicleInfo } from './components/TimeTravelTransition';

const STORAGE_KEY = 'jejak_nusantara_save_v1';

function reconcileChapterProgress(ch: Chapter, collectedIds: string[]): Chapter {
  const collectedSet = new Set(collectedIds);
  const baseSteps = ch.quest.steps.map(step => {
    if (ch.isCompleted) {
      return { ...step, isCompleted: true };
    }
    if (step.targetType === 'artifact' && collectedSet.has(step.targetId)) {
      return { ...step, isCompleted: true };
    }
    return { ...step };
  });

  const completedStepIds = new Set(baseSteps.filter(s => s.isCompleted).map(s => s.id));
  const firstIncompleteIdx = baseSteps.findIndex(s => !s.isCompleted);
  const currentStepIndex = firstIncompleteIdx >= 0 ? firstIncompleteIdx : Math.max(0, baseSteps.length - 1);

  const nonPortalSteps = baseSteps.filter(
    s => s.targetType !== 'location' && !s.id.includes('portal') && !s.targetId.includes('portal')
  );
  const isQuestDone =
    ch.isCompleted ||
    (nonPortalSteps.length > 0 ? nonPortalSteps.every(s => s.isCompleted) : baseSteps.every(s => s.isCompleted));

  const currentStep = baseSteps[currentStepIndex];
  const syncedArtifacts = ch.artifacts.map(art => {
    const isCollected = art.collected || collectedSet.has(art.id);
    const stepMatchesArt = currentStep?.targetType === 'artifact' && currentStep.targetId === art.id;
    const reqStepCompleted = art.requiredStepId ? completedStepIds.has(art.requiredStepId) : false;
    return {
      ...art,
      collected: isCollected,
      spawned: isCollected ? true : Boolean(art.spawned || stepMatchesArt || reqStepCompleted),
      foundInRoom: isCollected ? true : Boolean(art.foundInRoom)
    };
  });

  return {
    ...ch,
    artifacts: syncedArtifacts,
    quest: {
      ...ch.quest,
      steps: baseSteps,
      currentStepIndex,
      isCompleted: isQuestDone
    }
  };
}

export default function App() {
  // Game Chapters Data State
  const [chapters, setChapters] = useState<Chapter[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const savedCollectedIds: string[] = Array.isArray(parsed.collectedArtifactIds) ? parsed.collectedArtifactIds : [];
        if (parsed.chapters && Array.isArray(parsed.chapters)) {
          return CHAPTERS_DATA.map(freshCh => {
            const savedCh = parsed.chapters.find((c: any) => c.id === freshCh.id);
            if (!savedCh) return reconcileChapterProgress(freshCh, savedCollectedIds);
            const mergedCh: Chapter = {
              ...freshCh,
              isCompleted: !!savedCh.isCompleted,
              quest: {
                ...freshCh.quest,
                currentStepIndex: typeof savedCh.quest?.currentStepIndex === 'number' ? savedCh.quest.currentStepIndex : 0,
                isCompleted: !!savedCh.quest?.isCompleted,
                steps: freshCh.quest.steps.map(step => {
                  const savedStep = savedCh.quest?.steps?.find((s: any) => s.id === step.id);
                  return {
                    ...step,
                    isCompleted: !!savedStep?.isCompleted
                  };
                })
              },
              artifacts: freshCh.artifacts.map(freshArt => {
                const savedArt = savedCh.artifacts?.find((a: any) => a.id === freshArt.id);
                return {
                  ...freshArt,
                  collected: savedArt ? !!savedArt.collected : false,
                  spawned: savedArt ? !!savedArt.spawned : false,
                  foundInRoom: savedArt ? !!savedArt.foundInRoom : false
                };
              })
            };
            return reconcileChapterProgress(mergedCh, savedCollectedIds);
          });
        }
      } catch {
        // Fallback to fresh data
      }
    }
    return JSON.parse(JSON.stringify(CHAPTERS_DATA));
  });

  // Current State
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [gameMode, setGameMode] = useState<'menu' | 'playing' | 'cutscene'>('menu');
  const [currentChapterId, setCurrentChapterId] = useState<EraId>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.currentChapterId) return parsed.currentChapterId;
      } catch {}
    }
    return 'ch1_nusantara_kuno';
  });

  const [unlockedChapters, setUnlockedChapters] = useState<EraId[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.unlockedChapters) return parsed.unlockedChapters;
      } catch {}
    }
    return ['ch1_nusantara_kuno'];
  });

  const [collectedArtifactIds, setCollectedArtifactIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.collectedArtifactIds) return parsed.collectedArtifactIds;
      } catch {}
    }
    return [];
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.achievements) return parsed.achievements;
      } catch {}
    }
    return INITIAL_ACHIEVEMENTS;
  });

  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    musicEnabled: true,
    soundVolume: 0.8,
    musicVolume: 0.5,
    showTouchControls: true,
    highContrast: false,
    dialogueSpeed: 'normal',
    autoSave: true
  });

  const [playerState, setPlayerState] = useState<PlayerState>(() => {
    let savedName = 'Arga';
    let savedOutfit = 'explorer';
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.characterName) savedName = parsed.characterName;
        if (parsed.outfit) savedOutfit = parsed.outfit;
      } catch {}
    }
    return {
      x: 300,
      y: 700,
      targetX: 300,
      targetY: 700,
      direction: 'down',
      isMoving: false,
      speed: 260,
      animFrame: 0,
      characterName: savedName,
      outfit: savedOutfit
    };
  });

  // Modal States
  const [activeDialogue, setActiveDialogue] = useState<{ npc: NPC; currentNode: DialogueNode } | null>(null);
  const [inspectingArtifact, setInspectingArtifact] = useState<{ artifact: Artifact; isNewDiscovery: boolean } | null>(null);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Cutscene
  const [cutsceneQueue, setCutsceneQueue] = useState<{
    slides: Chapter['initialCutscene'];
    onDone: () => void;
  } | null>(null);

  // Nearby target indicator
  const [nearbyTarget, setNearbyTarget] = useState<{
    type: NearbyTargetType;
    id: string;
    name: string;
  } | null>(null);

  // Building Interior & Room Search Notice State
  const [activeInterior, setActiveInterior] = useState<BuildingInterior | null>(null);
  const [roomNotice, setRoomNotice] = useState<{ title: string; message: string; isDiscovery?: boolean } | null>(null);
  const roomNoticeTimerRef = useRef<number | null>(null);

  // Portal Warning Toast
  const [portalWarning, setPortalWarning] = useState<string | null>(null);
  const [itemDropAlert, setItemDropAlert] = useState<{ name: string; location: string } | null>(null);

  // Time Travel Transition State
  const [trainTransition, setTrainTransition] = useState<{
    fromChapter: Chapter;
    toChapter?: Chapter;
    onDone: () => void;
  } | null>(null);

  // Reset Data Notification Toast
  const [resetToast, setResetToast] = useState<string | null>(null);

  // References to engine controls
  const engineMoveRef = useRef<((dx: number, dy: number) => void) | null>(null);
  const engineInteractRef = useRef<(() => void) | null>(null);
  const engineExitBuildingRef = useRef<(() => void) | null>(null);

  // Dynamic Weather State
  const [currentWeather, setCurrentWeather] = useState<WeatherState | null>(null);

  const showRoomNotice = useCallback((notice: { title: string; message: string; isDiscovery?: boolean }) => {
    setRoomNotice(notice);
    if (roomNoticeTimerRef.current !== null) {
      window.clearTimeout(roomNoticeTimerRef.current);
    }
    roomNoticeTimerRef.current = window.setTimeout(() => {
      setRoomNotice(null);
      roomNoticeTimerRef.current = null;
    }, 4500);
  }, []);

  const currentChapter = chapters.find(c => c.id === currentChapterId) || chapters[0];

  // Auto-Save Progress to LocalStorage
  const saveGame = useCallback(() => {
    const saveData = {
      chapters,
      currentChapterId,
      unlockedChapters,
      collectedArtifactIds,
      achievements,
      characterName: playerState.characterName,
      outfit: playerState.outfit,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
  }, [chapters, currentChapterId, unlockedChapters, collectedArtifactIds, achievements, playerState.characterName, playerState.outfit]);

  useEffect(() => {
    if (settings.autoSave && gameMode === 'playing') {
      saveGame();
    }
  }, [saveGame, settings.autoSave, gameMode]);

  // Update BGM when entering or changing chapters (pause during vehicle transition so vehicle audio is crisp)
  useEffect(() => {
    if (trainTransition) {
      audioService.stopBGM();
      return;
    }

    if (gameMode === 'playing') {
      audioService.playEraBGM(currentChapterId);
    } else {
      audioService.playEraBGM('menu');
    }
    return () => {
      audioService.stopBGM();
    };
  }, [gameMode, currentChapterId, trainTransition]);

  // Update Achievements Progress
  const updateAchievementProgress = (id: string, amount: number) => {
    setAchievements(prev =>
      prev.map(ach => {
        if (ach.id === id) {
          const newProg = Math.min(ach.maxProgress, ach.currentProgress + amount);
          const unlocked = newProg >= ach.maxProgress;
          if (unlocked && !ach.isUnlocked) {
            audioService.playObjectiveComplete();
            confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
          }
          return { ...ach, currentProgress: newProg, isUnlocked: unlocked };
        }
        return ach;
      })
    );
  };

  // --- ACTIONS ---

  const handleStartNewGame = () => {
    const freshChapters = JSON.parse(JSON.stringify(CHAPTERS_DATA));
    setChapters(freshChapters);
    setCurrentChapterId('ch1_nusantara_kuno');
    setUnlockedChapters(['ch1_nusantara_kuno']);
    setCollectedArtifactIds([]);
    setAchievements(INITIAL_ACHIEVEMENTS);
    setActiveInterior(null);
    setRoomNotice(null);

    const firstChapter = freshChapters[0];
    setPlayerState(p => ({
      ...p,
      x: firstChapter.playerSpawn.x,
      y: firstChapter.playerSpawn.y,
      targetX: firstChapter.playerSpawn.x,
      targetY: firstChapter.playerSpawn.y
    }));

    // Play Initial Cutscene for Chapter 1
    setCutsceneQueue({
      slides: firstChapter.initialCutscene,
      onDone: () => {
        setCutsceneQueue(null);
        setGameMode('playing');
      }
    });
    setGameMode('cutscene');
  };

  const handleContinueGame = () => {
    setActiveInterior(null);
    setRoomNotice(null);
    setPlayerState(p => ({
      ...p,
      x: currentChapter.playerSpawn.x,
      y: currentChapter.playerSpawn.y,
      targetX: currentChapter.playerSpawn.x,
      targetY: currentChapter.playerSpawn.y
    }));
    setGameMode('playing');
  };

  const handleSelectChapter = (chapterId: EraId) => {
    const targetChapter = chapters.find(c => c.id === chapterId);
    if (!targetChapter) return;
    setIsTimelineOpen(false);
    setActiveInterior(null);
    setRoomNotice(null);

    if (chapterId !== currentChapterId) {
      setTrainTransition({
        fromChapter: currentChapter,
        toChapter: targetChapter,
        onDone: () => {
          setCurrentChapterId(chapterId);
          setPlayerState(p => ({
            ...p,
            x: targetChapter.playerSpawn.x,
            y: targetChapter.playerSpawn.y,
            targetX: targetChapter.playerSpawn.x,
            targetY: targetChapter.playerSpawn.y
          }));
          setCutsceneQueue({
            slides: targetChapter.initialCutscene,
            onDone: () => {
              setCutsceneQueue(null);
              setGameMode('playing');
            }
          });
          setGameMode('cutscene');
        }
      });
    } else {
      setPlayerState(p => ({
        ...p,
        x: targetChapter.playerSpawn.x,
        y: targetChapter.playerSpawn.y,
        targetX: targetChapter.playerSpawn.x,
        targetY: targetChapter.playerSpawn.y
      }));
      setGameMode('playing');
    }
  };

  // Dialogue Step Progression
  const handleSelectDialogueOption = (option: {
    text: string;
    nextNodeId?: string;
    action?: 'complete_step' | 'give_item' | 'start_quest' | 'open_journal' | 'trigger_cutscene';
    payload?: string;
  }) => {
    if (!activeDialogue) return;

    let handledStepByOption = false;

    if (option.action === 'complete_step') {
      handledStepByOption = true;
      const targetStepId =
        option.payload ||
        currentChapter.quest.steps.find(s => s.targetType === 'npc' && s.targetId === activeDialogue.npc.id && !s.isCompleted)?.id ||
        currentChapter.quest.currentStepIndex;
      const matchedStep =
        typeof targetStepId === 'string'
          ? currentChapter.quest.steps.find(s => s.id === targetStepId)
          : currentChapter.quest.steps[targetStepId];
      if (!matchedStep || !matchedStep.isCompleted) {
        updateAchievementProgress('ach_diplomat_waktu', 1);
      }
      advanceQuestStep(targetStepId);
    } else if (option.action === 'give_item') {
      handledStepByOption = true;
      const art = currentChapter.artifacts.find(
        a => a.id === option.payload || a.requiredStepId === currentChapter.quest.steps[currentChapter.quest.currentStepIndex]?.id
      );
      if (art) {
        handleCollectArtifact(art);
      } else {
        advanceQuestStep(option.payload || currentChapter.quest.currentStepIndex);
      }
      updateAchievementProgress('ach_diplomat_waktu', 1);
    }

    if (option.nextNodeId) {
      const nextNode = activeDialogue.npc.dialogues[option.nextNodeId];
      if (nextNode) {
        setActiveDialogue({ npc: activeDialogue.npc, currentNode: nextNode });
        return;
      }
    }

    // Dialogue reached the end: if interacting with the current quest NPC and not already handled above, complete the step
    if (!handledStepByOption) {
      const currentStep = currentChapter.quest.steps[currentChapter.quest.currentStepIndex];
      if (currentStep && currentStep.targetType === 'npc' && currentStep.targetId === activeDialogue.npc.id && !currentStep.isCompleted) {
        advanceQuestStep(currentStep.id);
        updateAchievementProgress('ach_diplomat_waktu', 1);
      }
    }
    setActiveDialogue(null);
  };

  // Helper to mark a quest step complete and compute artifact drops cleanly inside state updates
  const applyStepCompletionToChapter = (
    ch: Chapter,
    stepIdentifier: number | string | undefined,
    collectedIds: string[]
  ): { updatedChapter: Chapter; droppedFirst: Artifact | null; becameQuestDone: boolean } => {
    const updatedSteps = [...ch.quest.steps];
    let targetIndex = -1;

    if (typeof stepIdentifier === 'string') {
      targetIndex = updatedSteps.findIndex(s => s.id === stepIdentifier);
    } else if (typeof stepIdentifier === 'number') {
      targetIndex = stepIdentifier;
    } else {
      targetIndex = updatedSteps.findIndex(s => !s.isCompleted);
    }

    const wasAlreadyCompleted = targetIndex >= 0 && targetIndex < updatedSteps.length && updatedSteps[targetIndex].isCompleted;
    if (targetIndex >= 0 && targetIndex < updatedSteps.length) {
      updatedSteps[targetIndex] = { ...updatedSteps[targetIndex], isCompleted: true };
    }

    const intermediateCh = reconcileChapterProgress(
      {
        ...ch,
        quest: {
          ...ch.quest,
          steps: updatedSteps
        }
      },
      collectedIds
    );

    const completedStep = targetIndex >= 0 ? updatedSteps[targetIndex] : null;
    const nextStep = intermediateCh.quest.steps[intermediateCh.quest.currentStepIndex];

    let droppedFirst: Artifact | null = null;
    if (completedStep && !wasAlreadyCompleted) {
      const candidates = intermediateCh.artifacts.filter(
        a =>
          !a.collected &&
          (a.requiredStepId === completedStep.id ||
            (nextStep?.targetType === 'artifact' && nextStep.targetId === a.id))
      );
      if (candidates.length > 0) {
        droppedFirst = candidates[0];
      }
    }

    return {
      updatedChapter: intermediateCh,
      droppedFirst,
      becameQuestDone: intermediateCh.quest.isCompleted && !ch.quest.isCompleted
    };
  };

  // Advance Quest Step
  const advanceQuestStep = (stepIdentifier?: number | string) => {
    let newlyDroppedArtifact: Artifact | null = null;
    let shouldTriggerObjectiveSound = false;
    let shouldTriggerConfetti = false;

    setChapters(prev =>
      prev.map(ch => {
        if (ch.id !== currentChapterId) return ch;
        const { updatedChapter, droppedFirst, becameQuestDone } = applyStepCompletionToChapter(
          ch,
          stepIdentifier,
          collectedArtifactIds
        );
        if (droppedFirst) {
          newlyDroppedArtifact = droppedFirst;
        } else if (
          updatedChapter.quest.steps.filter(s => s.isCompleted).length >
          ch.quest.steps.filter(s => s.isCompleted).length
        ) {
          shouldTriggerObjectiveSound = true;
        }
        if (becameQuestDone) {
          shouldTriggerConfetti = true;
        }
        return updatedChapter;
      })
    );

    if (newlyDroppedArtifact) {
      const dropped: Artifact = newlyDroppedArtifact;
      audioService.playItemDropSound();
      setItemDropAlert({ name: dropped.name, location: dropped.location });
      setTimeout(() => setItemDropAlert(null), 5000);
    } else if (shouldTriggerObjectiveSound) {
      audioService.playObjectiveComplete();
    }

    if (shouldTriggerConfetti) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  };

  // Reveal artifact found inside a building room
  const handleFindArtifactInRoom = useCallback(
    (artifactId: string) => {
      setChapters(prev =>
        prev.map(ch => {
          if (ch.id !== currentChapterId) return ch;
          return {
            ...ch,
            artifacts: ch.artifacts.map(a =>
              a.id === artifactId ? { ...a, foundInRoom: true } : a
            )
          };
        })
      );
    },
    [currentChapterId]
  );

  // Collect Artifact
  const handleCollectArtifact = (artifact: Artifact) => {
    const nextCollectedIds = collectedArtifactIds.includes(artifact.id)
      ? collectedArtifactIds
      : [...collectedArtifactIds, artifact.id];

    const isNewCollect = !collectedArtifactIds.includes(artifact.id);
    if (isNewCollect) {
      setCollectedArtifactIds(nextCollectedIds);
      audioService.playArtifactDiscovery();
      updateAchievementProgress('ach_penjelajah_nusantara', 1);
      updateAchievementProgress('ach_pemburu_sejarah', 1);
    }

    let newlyDroppedArtifact: Artifact | null = null;
    let shouldTriggerConfetti = false;

    setChapters(prev =>
      prev.map(ch => {
        if (ch.id !== currentChapterId) return ch;

        const withCollectedArt: Chapter = {
          ...ch,
          artifacts: ch.artifacts.map(a =>
            a.id === artifact.id ? { ...a, collected: true, spawned: true, foundInRoom: true } : a
          )
        };

        const targetStep = withCollectedArt.quest.steps.find(
          s => s.targetType === 'artifact' && s.targetId === artifact.id && !s.isCompleted
        );

        if (targetStep) {
          const { updatedChapter, droppedFirst, becameQuestDone } = applyStepCompletionToChapter(
            withCollectedArt,
            targetStep.id,
            nextCollectedIds
          );
          if (droppedFirst) newlyDroppedArtifact = droppedFirst;
          if (becameQuestDone) shouldTriggerConfetti = true;
          return updatedChapter;
        }

        const reconciled = reconcileChapterProgress(withCollectedArt, nextCollectedIds);
        if (reconciled.quest.isCompleted && !ch.quest.isCompleted) {
          shouldTriggerConfetti = true;
        }
        return reconciled;
      })
    );

    if (newlyDroppedArtifact) {
      const dropped: Artifact = newlyDroppedArtifact;
      audioService.playItemDropSound();
      setItemDropAlert({ name: dropped.name, location: dropped.location });
      setTimeout(() => setItemDropAlert(null), 5000);
    }

    if (shouldTriggerConfetti) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }

    setInspectingArtifact(null);
  };

  // Enter Time Vehicle / Transition
  const handleEnterPortal = () => {
    const nonPortalSteps = currentChapter.quest.steps.filter(
      s => s.targetType !== 'location' && !s.id.includes('portal') && !s.targetId.includes('portal')
    );
    const isQuestDone =
      nonPortalSteps.length > 0
        ? nonPortalSteps.every(s => s.isCompleted)
        : currentChapter.quest.steps.every(s => s.isCompleted);

    if (!isQuestDone) {
      const remainingCount = nonPortalSteps.filter(s => !s.isCompleted).length;
      const vehicleName = getVehicleInfo(getVehicleTypeForEra(currentChapterId)).name;
      audioService.playInteractSound();
      setPortalWarning(`${vehicleName} belum dapat diberangkatkan! Selesaikan ${remainingCount} misi tersisa di era ini.`);
      setTimeout(() => setPortalWarning(null), 3500);
      return;
    }

    const completedCountAfter = chapters.filter(
      ch => ch.id === currentChapterId || ch.isCompleted || ch.quest.steps.every(s => s.isCompleted)
    ).length;

    setChapters(prev =>
      prev.map(ch => {
        if (ch.id === currentChapterId) {
          return {
            ...ch,
            isCompleted: true,
            quest: {
              ...ch.quest,
              steps: ch.quest.steps.map(s => ({ ...s, isCompleted: true })),
              currentStepIndex: Math.max(0, ch.quest.steps.length - 1),
              isCompleted: true
            }
          };
        }
        return ch;
      })
    );

    audioService.playChapterCompleteFanfare();
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });

    const currentIndex = chapters.findIndex(c => c.id === currentChapterId);
    const nextChapter = chapters[currentIndex + 1];
    if (nextChapter) {
      if (!unlockedChapters.includes(nextChapter.id)) {
        setUnlockedChapters(prev => [...prev, nextChapter.id]);
      }
    }

    setAchievements(prev =>
      prev.map(ach => {
        if (ach.id !== 'ach_penjelajah_waktu') return ach;
        const newProg = Math.min(ach.maxProgress, Math.max(ach.currentProgress, completedCountAfter));
        return {
          ...ach,
          currentProgress: newProg,
          isUnlocked: newProg >= ach.maxProgress
        };
      })
    );

    // Trigger the time travel vehicle transition
    setTrainTransition({
      fromChapter: currentChapter,
      toChapter: nextChapter,
      onDone: () => {
        setCutsceneQueue({
          slides: currentChapter.completionCutscene,
          onDone: () => {
            if (nextChapter) {
              setCurrentChapterId(nextChapter.id);
              setPlayerState(p => ({
                ...p,
                x: nextChapter.playerSpawn.x,
                y: nextChapter.playerSpawn.y,
                targetX: nextChapter.playerSpawn.x,
                targetY: nextChapter.playerSpawn.y
              }));
              setCutsceneQueue({
                slides: nextChapter.initialCutscene,
                onDone: () => {
                  setCutsceneQueue(null);
                  setGameMode('playing');
                }
              });
              setGameMode('cutscene');
            } else {
              setCutsceneQueue(null);
              setGameMode('menu');
              confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 } });
              setResetToast('Selamat! Kamu telah menuntaskan seluruh 6 babak Jejak Nusantara!');
              setTimeout(() => setResetToast(null), 6000);
            }
          }
        });
        setGameMode('cutscene');
      }
    });
  };

  const handleResetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    const freshChapters = JSON.parse(JSON.stringify(CHAPTERS_DATA));
    setChapters(freshChapters);
    setCurrentChapterId('ch1_nusantara_kuno');
    setUnlockedChapters(['ch1_nusantara_kuno']);
    setCollectedArtifactIds([]);
    setAchievements(INITIAL_ACHIEVEMENTS);

    const firstChapter = freshChapters[0];
    setPlayerState({
      x: firstChapter.playerSpawn.x,
      y: firstChapter.playerSpawn.y,
      targetX: firstChapter.playerSpawn.x,
      targetY: firstChapter.playerSpawn.y,
      direction: 'down',
      isMoving: false,
      speed: 260,
      animFrame: 0,
      characterName: 'Penjelajah',
      outfit: 'explorer'
    });

    setActiveInterior(null);
    setRoomNotice(null);
    setActiveDialogue(null);
    setInspectingArtifact(null);
    setCutsceneQueue(null);
    setPortalWarning(null);
    setItemDropAlert(null);
    setTrainTransition(null);
    setIsSettingsOpen(false);
    setIsTimelineOpen(false);
    setIsJournalOpen(false);
    setIsInventoryOpen(false);
    setIsAchievementsOpen(false);
    setGameMode('menu');

    audioService.playInteractSound();
    setResetToast('Seluruh data perjalanan berhasil direset ke awal. Selamat berpetualang kembali!');
    setTimeout(() => setResetToast(null), 4000);
  };

  return (
    <div className="relative w-screen h-dvh overflow-hidden bg-slate-950 text-slate-100 font-sans select-none">
      {/* 0. INITIAL LOADING SCREEN */}
      {isInitialLoading && (
        <LoadingScreen onFinish={() => setIsInitialLoading(false)} />
      )}

      {/* 1. MAIN MENU SCREEN */}
      {gameMode === 'menu' && (
        <MainMenu
          chapters={chapters}
          unlockedChapters={unlockedChapters}
          currentChapterId={currentChapterId}
          collectedCount={collectedArtifactIds.length}
          totalArtifacts={chapters.reduce((acc, c) => acc + c.artifacts.length, 0)}
          onStartNewGame={handleStartNewGame}
          onContinueGame={handleContinueGame}
          onSelectChapter={handleSelectChapter}
          onOpenTimeline={() => setIsTimelineOpen(true)}
          onOpenJournal={() => setIsJournalOpen(true)}
          onOpenAchievements={() => setIsAchievementsOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      )}

      {/* 2. GAME CANVAS & GAMEPLAY VIEW */}
      {gameMode === 'playing' && (
        <>
          <GameCanvas
            chapter={currentChapter}
            playerState={playerState}
            onUpdatePlayerPos={(x, y) => setPlayerState(p => ({ ...p, x, y }))}
            onOpenDialogue={(npc, node) => setActiveDialogue({ npc, currentNode: node })}
            onDiscoverArtifact={artifact => {
              setRoomNotice(null);
              setInspectingArtifact({ artifact, isNewDiscovery: true });
            }}
            onEnterPortal={() => {
              setActiveInterior(null);
              setRoomNotice(null);
              handleEnterPortal();
            }}
            onNearbyTargetChange={setNearbyTarget}
            onWeatherChange={setCurrentWeather}
            onInteriorChange={setActiveInterior}
            onRoomNotice={showRoomNotice}
            onFindArtifactInRoom={handleFindArtifactInRoom}
            registerEngineMove={cb => {
              engineMoveRef.current = cb;
            }}
            registerEngineInteract={cb => {
              engineInteractRef.current = cb;
            }}
            registerEngineExitBuilding={cb => {
              engineExitBuildingRef.current = cb;
            }}
            isPaused={Boolean(
              activeDialogue ||
              inspectingArtifact ||
              isJournalOpen ||
              isTimelineOpen ||
              isInventoryOpen ||
              isAchievementsOpen ||
              isSettingsOpen ||
              trainTransition
            )}
          />

          {/* HUD OVERLAY */}
          <HUD
            chapter={currentChapter}
            player={playerState}
            quest={currentChapter.quest}
            collectedCount={collectedArtifactIds.length}
            totalArtifacts={chapters.reduce((acc, c) => acc + c.artifacts.length, 0)}
            nearbyTarget={nearbyTarget}
            activeInterior={activeInterior}
            showTouchControls={settings.showTouchControls}
            onExitBuilding={() => {
              if (engineExitBuildingRef.current) engineExitBuildingRef.current();
            }}
            onOpenJournal={() => setIsJournalOpen(true)}
            onOpenTimeline={() => setIsTimelineOpen(true)}
            onOpenInventory={() => setIsInventoryOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onInteract={() => {
              if (engineInteractRef.current) engineInteractRef.current();
            }}
          />

          {/* TOUCH MOBILE CONTROLS */}
          {settings.showTouchControls && (
            <MobileControls
              onMove={(dx, dy) => {
                if (engineMoveRef.current) engineMoveRef.current(dx, dy);
              }}
              onInteract={() => {
                if (engineInteractRef.current) engineInteractRef.current();
              }}
              onOpenJournal={() => setIsJournalOpen(true)}
              onOpenInventory={() => setIsInventoryOpen(true)}
              nearbyTarget={nearbyTarget}
              collectedCount={collectedArtifactIds.length}
            />
          )}

          {/* ROOM SEARCH / DISCOVERY NOTICE BANNER */}
          {roomNotice && (
            <button
              type="button"
              onClick={() => setRoomNotice(null)}
              className={`fixed md:absolute ${
                settings.showTouchControls ? 'bottom-36' : 'bottom-20'
              } md:bottom-24 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full max-w-lg p-3 sm:p-4 rounded-2xl text-center shadow-2xl z-30 backdrop-blur-md border-2 cursor-pointer transition-all active:scale-98 ${
                roomNotice.isDiscovery
                  ? 'bg-gradient-to-r from-amber-950/95 via-slate-900/95 to-amber-950/95 border-amber-400 text-amber-100'
                  : 'bg-slate-900/95 border-sky-400/70 text-slate-100'
              }`}
            >
              <div
                className={`flex items-center justify-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider mb-1 ${
                  roomNotice.isDiscovery ? 'text-amber-300' : 'text-sky-300'
                }`}
              >
                {roomNotice.isDiscovery ? (
                  <Sparkles className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                ) : (
                  <Search className="w-4 h-4 text-sky-400 shrink-0" />
                )}
                <span className="truncate">{roomNotice.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{roomNotice.message}</p>
              <span className="block md:hidden text-[10px] text-slate-400 mt-1">Ketuk untuk menutup</span>
            </button>
          )}

          {/* ITEM DROP NOTIFICATION BANNER */}
          {itemDropAlert && (
            <button
              type="button"
              onClick={() => setItemDropAlert(null)}
              className="fixed md:absolute top-28 sm:top-20 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full max-w-lg p-3 sm:p-4 bg-gradient-to-r from-amber-950/95 via-slate-900/95 to-amber-950/95 border-2 border-amber-400 text-amber-100 rounded-2xl text-center shadow-2xl z-40 animate-bounce backdrop-blur-md cursor-pointer"
            >
              <div className="flex items-center justify-center gap-2 text-amber-300 font-bold text-xs sm:text-sm uppercase tracking-wider mb-0.5">
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                <span>Artefak Terungkap di Ruang Terpisah!</span>
              </div>
              <div className="font-bold text-white text-sm sm:text-base font-serif">
                {itemDropAlert.name}
              </div>
              <div className="text-[11px] text-amber-200/90 mt-0.5">
                Lokasi: <span className="font-semibold text-white">{itemDropAlert.location}</span>
              </div>
            </button>
          )}

          {/* PORTAL WARNING TOAST */}
          {portalWarning && (
            <button
              type="button"
              onClick={() => setPortalWarning(null)}
              className="fixed md:absolute top-28 sm:top-20 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full max-w-md p-3 bg-red-950/95 border-2 border-red-500 text-red-200 text-xs sm:text-sm font-bold rounded-2xl text-center shadow-2xl z-40 animate-bounce cursor-pointer"
            >
              {portalWarning}
            </button>
          )}
        </>
      )}

      {/* 3. CINEMATIC CUTSCENE PLAYER */}
      {gameMode === 'cutscene' && cutsceneQueue && (
        <CutsceneModal slides={cutsceneQueue.slides} onComplete={cutsceneQueue.onDone} />
      )}

      {/* 4. MODALS & POPUPS */}
      {/* Dialogue Modal */}
      {activeDialogue && (
        <DialogueModal
          npc={activeDialogue.npc}
          currentNode={activeDialogue.currentNode}
          onSelectOption={handleSelectDialogueOption}
          onClose={() => {
            const currentStep = currentChapter.quest.steps[currentChapter.quest.currentStepIndex];
            if (currentStep && currentStep.targetType === 'npc' && currentStep.targetId === activeDialogue.npc.id && !currentStep.isCompleted) {
              advanceQuestStep(currentStep.id);
              updateAchievementProgress('ach_diplomat_waktu', 1);
            }
            setActiveDialogue(null);
          }}
        />
      )}

      {/* Artifact Inspection Modal */}
      {inspectingArtifact && (
        <ArtifactModal
          artifact={inspectingArtifact.artifact}
          isNewDiscovery={inspectingArtifact.isNewDiscovery}
          onCollect={() => handleCollectArtifact(inspectingArtifact.artifact)}
          onClose={() => {
            if (inspectingArtifact.isNewDiscovery) {
              handleCollectArtifact(inspectingArtifact.artifact);
            } else {
              setInspectingArtifact(null);
            }
          }}
        />
      )}

      {/* Journal Modal */}
      {isJournalOpen && (
        <JournalModal
          chapters={chapters}
          collectedArtifactIds={collectedArtifactIds}
          currentChapterId={currentChapterId}
          onInspectArtifact={art => {
            setInspectingArtifact({ artifact: art, isNewDiscovery: false });
          }}
          onClose={() => setIsJournalOpen(false)}
        />
      )}

      {/* Timeline Modal */}
      {isTimelineOpen && (
        <TimelineModal
          chapters={chapters}
          unlockedChapters={unlockedChapters}
          currentChapterId={currentChapterId}
          onSelectChapter={handleSelectChapter}
          onClose={() => setIsTimelineOpen(false)}
        />
      )}

      {/* Inventory Modal */}
      {isInventoryOpen && (
        <InventoryModal
          chapters={chapters}
          collectedArtifactIds={collectedArtifactIds}
          onInspectArtifact={art => {
            setInspectingArtifact({ artifact: art, isNewDiscovery: false });
          }}
          onClose={() => setIsInventoryOpen(false)}
        />
      )}

      {/* Achievements Modal */}
      {isAchievementsOpen && (
        <AchievementsModal
          achievements={achievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          characterName={playerState.characterName}
          characterOutfit={playerState.outfit}
          onUpdateSettings={setSettings}
          onUpdateCharacterName={name => setPlayerState(p => ({ ...p, characterName: name }))}
          onUpdateCharacterOutfit={outfit => setPlayerState(p => ({ ...p, outfit }))}
          onSaveGame={saveGame}
          onResetGame={handleResetGame}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {/* Era Time-Travel Cinematic Transition (Pindah Dimensi/Waktu) */}
      {trainTransition && (
        <TimeTravelTransition
          fromChapter={trainTransition.fromChapter}
          toChapter={trainTransition.toChapter}
          onComplete={() => {
            const cb = trainTransition.onDone;
            setTrainTransition(null);
            cb();
          }}
        />
      )}

      {/* Reset Data Success Toast */}
      {resetToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-auto max-w-md px-4 py-3 bg-emerald-950/95 border-2 border-emerald-400 text-emerald-100 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in backdrop-blur-md">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <span className="text-xs sm:text-sm font-bold tracking-wide">{resetToast}</span>
        </div>
      )}
    </div>
  );
}
