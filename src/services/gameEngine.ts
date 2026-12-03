import { Chapter, PlayerState, Position, TileObject, NPC, Artifact, LightSource, WeatherState, BuildingInterior } from '../types/game';
import { renderStructureTile, renderBuildingDoorIndicator } from './buildingRenderer';
import { BUILDING_INTERIORS, isBuildingEnterable, getBuildingDoorPosition } from '../data/buildingInteriors';
import {
  INTERIOR_WALL_HEIGHT,
  renderInteriorBackdrop,
  renderInteriorRoomBase,
  renderInteriorChamberFloor,
  renderInteriorPartitionWall,
  renderInteriorProp,
  renderInteriorSearchSpotMarker,
  renderInteriorAtmosphereOverlay
} from './interiorRenderer';
import { renderHistoricalNPC } from './npcRenderer';
import { renderEraTerrain, renderEraEnvironmentalProps } from './mapEnvironmentRenderer';
import { renderHistoricalArtifactMap } from './artifactMapRenderer';
import { renderEraTimeVehicle } from './timePortalRenderer';
import { renderMainCharacter } from './playerRenderer';
import { WeatherSystem } from './weatherSystem';
import { audioService } from './audioService';
import { AmbientLifeSystem } from './ambientLifeService';

export type NearbyTargetType =
  | 'npc'
  | 'artifact'
  | 'portal'
  | 'tile'
  | 'enter_building'
  | 'exit_building'
  | 'search_spot';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: 'spark' | 'smoke' | 'portal' | 'dust' | 'rain' | 'ripple' | 'fog' | 'haze';
}

export class GameEngine {
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;
  public chapter: Chapter;
  public player: PlayerState;
  public camera: Position = { x: 0, y: 0 };
  public zoom = 1.0;
  public particles: Particle[] = [];
  public keys: Record<string, boolean> = {};
  public isRunning = false;
  public isPaused = false;
  public nearbyTarget: { type: NearbyTargetType; id: string; name: string; x: number; y: number } | null = null;
  public activeInterior: BuildingInterior | null = null;
  public outdoorReturnPos: Position | null = null;
  public checkedSpotIds = new Set<string>();
  public onInteractCallback?: (target: { type: 'npc' | 'artifact' | 'portal'; id: string }) => void;
  public onInteriorChangeCallback?: (interior: BuildingInterior | null) => void;
  public onRoomNoticeCallback?: (notice: { title: string; message: string; isDiscovery?: boolean }) => void;
  public onFindArtifactInRoomCallback?: (artifactId: string) => void;
  public onStepSoundCallback?: () => void;
  public onWeatherChangeCallback?: (weather: WeatherState) => void;
  public weatherSystem = new WeatherSystem();
  public ambientLife = new AmbientLifeSystem();

  private pendingClickInteraction: {
    type: 'npc' | 'artifact' | 'portal' | 'enter_building' | 'exit_building' | 'search_spot';
    id: string;
    x: number;
    y: number;
  } | null = null;
  private animTimer = 0;
  private stepTimer = 0;
  private fadeTimer = 0;
  private doorCooldown = 0;
  private lastTime = 0;
  private animationFrameId: number | null = null;
  private lightCanvas: HTMLCanvasElement | null = null;
  private lightCtx: CanvasRenderingContext2D | null = null;
  private lastWeatherNotifyKey = '';
  private weatherNotifyTimer = 0;

  constructor(canvas: HTMLCanvasElement, chapter: Chapter, player: PlayerState) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2D context from canvas');
    this.ctx = context;
    this.chapter = chapter;
    this.player = player;
    this.weatherSystem.setEra(chapter.id);
    this.ambientLife.setEra(chapter.id);

    this.updateViewportZoom();
    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();
    const maxCamX = Math.max(0, chapter.mapWidth - viewW);
    const maxCamY = Math.max(0, chapter.mapHeight - viewH);
    this.camera.x = Math.max(0, Math.min(maxCamX, player.x - viewW / 2));
    this.camera.y = Math.max(0, Math.min(maxCamY, player.y - viewH / 2));
  }

  public updateViewportZoom() {
    const w = this.canvas.width || window.innerWidth;
    const h = this.canvas.height || window.innerHeight;
    if (w < 560) {
      this.zoom = Math.max(0.68, Math.min(0.9, w / 560));
    } else if (h < 480 && w < 940) {
      this.zoom = Math.max(0.72, Math.min(0.92, h / 500));
    } else {
      this.zoom = 1.0;
    }
  }

  public getViewWidth(): number {
    return (this.canvas.width || window.innerWidth) / (this.zoom || 1);
  }

  public getViewHeight(): number {
    return (this.canvas.height || window.innerHeight) / (this.zoom || 1);
  }

  public setChapter(newChapter: Chapter) {
    this.chapter = newChapter;
    this.activeInterior = null;
    this.outdoorReturnPos = null;
    this.checkedSpotIds.clear();
    this.doorCooldown = 0;
    this.fadeTimer = 0;
    this.player.x = newChapter.playerSpawn.x;
    this.player.y = newChapter.playerSpawn.y;
    this.player.targetX = newChapter.playerSpawn.x;
    this.player.targetY = newChapter.playerSpawn.y;
    this.pendingClickInteraction = null;
    this.nearbyTarget = null;
    this.particles = [];
    this.weatherSystem.setEra(newChapter.id);
    this.ambientLife.setEra(newChapter.id);
    this.onInteriorChangeCallback?.(null);

    // Snap camera immediately onto new chapter spawn so transitions never pan from previous era coordinates
    this.updateViewportZoom();
    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();
    const maxCamX = Math.max(0, newChapter.mapWidth - viewW);
    const maxCamY = Math.max(0, newChapter.mapHeight - viewH);
    this.camera.x = Math.max(0, Math.min(maxCamX, this.player.x - viewW / 2));
    this.camera.y = Math.max(0, Math.min(maxCamY, this.player.y - viewH / 2));
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  public stop() {
    this.isRunning = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private loop = (time: number) => {
    if (!this.isRunning) return;
    const dt = Math.min((time - this.lastTime) / 1000, 0.1);
    this.lastTime = time;

    this.update(dt);
    this.render();

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  public handleKeyDown(code: string) {
    if (this.isPaused) return;
    this.keys[code] = true;
    if (code === 'KeyE' || code === 'Space') {
      this.triggerInteraction();
    }
  }

  public handleKeyUp(code: string) {
    this.keys[code] = false;
  }

  public setVirtualMovement(dx: number, dy: number, forceSprint: boolean = false) {
    const mag = Math.hypot(dx, dy);
    if (mag > 0.1) {
      this.player.isMoving = true;
      const effectiveBaseSpeed = Math.max(260, this.player.speed || 260);
      const isShift = this.keys['ShiftLeft'] || this.keys['ShiftRight'] || forceSprint || mag > 0.85;
      const speed = isShift ? effectiveBaseSpeed * 1.35 : effectiveBaseSpeed;

      const step = speed * 0.022;
      const newX = this.player.x + dx * step;
      const newY = this.player.y + dy * step;
      
      if (Math.abs(dx) > Math.abs(dy)) {
        this.player.direction = dx > 0 ? 'right' : 'left';
      } else {
        this.player.direction = dy > 0 ? 'down' : 'up';
      }

      this.tryMovePlayer(newX, newY);
      this.player.targetX = this.player.x;
      this.player.targetY = this.player.y;
    } else {
      this.player.isMoving = false;
    }
  }

  public enterBuilding(tile: TileObject) {
    const room = BUILDING_INTERIORS[tile.id];
    if (!room || this.activeInterior) return;

    const door = getBuildingDoorPosition(tile);
    this.outdoorReturnPos = { x: door.x, y: door.y + 12 };
    this.activeInterior = room;
    this.player.x = room.doorX;
    this.player.y = room.doorY - 26;
    this.player.targetX = this.player.x;
    this.player.targetY = this.player.y;
    this.player.direction = 'up';
    this.player.isMoving = false;
    this.pendingClickInteraction = null;
    this.nearbyTarget = null;
    this.particles = [];
    this.doorCooldown = 0.5;
    this.fadeTimer = 0.28;

    audioService.playInteractSound();
    this.snapCameraToInterior(room);
    this.onInteriorChangeCallback?.(room);

    const revealed = this.getRoomRevealedArtifact(room);
    if (revealed) {
      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18;
        const rad = 10 + Math.random() * 24;
        this.particles.push({
          x: revealed.spot.x + Math.cos(ang) * rad,
          y: revealed.spot.y - 6 + Math.sin(ang) * rad * 0.55,
          vx: (Math.random() - 0.5) * 14,
          vy: -16 - Math.random() * 22,
          life: 0.7 + Math.random() * 0.65,
          maxLife: 1.35,
          size: 2.2 + Math.random() * 2.4,
          color: Math.random() > 0.3 ? 'rgba(251, 191, 36, 0.95)' : 'rgba(254, 240, 138, 0.95)',
          type: 'spark'
        });
      }
      const chamberLabel = room.artifactPos?.chamberLabel || 'ruang dalam terpisah';
      this.onRoomNoticeCallback?.({
        title: `✨ ${revealed.artifact.name}`,
        message: `Artefak bersinar dan melayang di ${chamberLabel}! Dekati dan tekan [E] untuk mengambilnya.`,
        isDiscovery: true
      });
    } else {
      const lockedArt = this.chapter.artifacts.find(
        a => a.buildingId === room.buildingId && !a.collected
      );
      if (lockedArt) {
        this.onRoomNoticeCallback?.({
          title: room.name,
          message: `Ada ruang simpan terpisah di dalam bangunan ini. Bicaralah dengan tokoh sejarah di luar terlebih dahulu untuk membuka ${lockedArt.name}.`,
          isDiscovery: false
        });
      } else {
        this.onRoomNoticeCallback?.({
          title: room.name,
          message: room.subtitle,
          isDiscovery: false
        });
      }
    }
  }

  public exitBuilding() {
    if (!this.activeInterior) return;
    const ret = this.outdoorReturnPos || { ...this.chapter.playerSpawn };

    this.activeInterior = null;
    this.player.x = ret.x;
    this.player.y = ret.y;
    this.player.targetX = ret.x;
    this.player.targetY = ret.y;
    this.player.direction = 'down';
    this.player.isMoving = false;
    this.pendingClickInteraction = null;
    this.nearbyTarget = null;
    this.particles = [];
    this.doorCooldown = 0.5;
    this.fadeTimer = 0.28;

    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();
    const maxCamX = Math.max(0, this.chapter.mapWidth - viewW);
    const maxCamY = Math.max(0, this.chapter.mapHeight - viewH);
    this.camera.x = Math.max(0, Math.min(maxCamX, this.player.x - viewW / 2));
    this.camera.y = Math.max(0, Math.min(maxCamY, this.player.y - viewH / 2));

    audioService.playInteractSound();
    this.onInteriorChangeCallback?.(null);
  }

  private snapCameraToInterior(room: BuildingInterior) {
    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();
    if (room.roomWidth <= viewW) {
      this.camera.x = -(viewW - room.roomWidth) / 2;
    } else {
      const maxX = room.roomWidth - viewW;
      this.camera.x = Math.max(0, Math.min(maxX, this.player.x - viewW / 2));
    }

    if (room.roomHeight + 56 <= viewH) {
      this.camera.y = -(viewH - room.roomHeight) / 2;
    } else {
      const maxY = Math.max(-44, room.roomHeight + 24 - viewH);
      this.camera.y = Math.max(-44, Math.min(maxY, this.player.y - viewH / 2));
    }
  }

  private getRoomRevealedArtifact(room: BuildingInterior): { artifact: Artifact; spot: { id: string; x: number; y: number } } | null {
    const art = this.chapter.artifacts.find(
      a => a.buildingId === room.buildingId && this.isArtifactAvailable(a)
    );
    if (!art) return null;
    const spot = room.artifactPos
      ? { id: 'artifact_chamber', x: room.artifactPos.x, y: room.artifactPos.y }
      : room.searchSpots.find(s => s.id === room.artifactSpotId) ||
        room.searchSpots[0] || { id: 'artifact_chamber', x: room.roomWidth / 2, y: 195 };
    return { artifact: art, spot };
  }

  private getRoomPendingArtifact(_room: BuildingInterior): Artifact | null {
    return null;
  }

  private inspectSearchSpot(spotId: string) {
    if (!this.activeInterior) return;
    const room = this.activeInterior;
    const spot = room.searchSpots.find(s => s.id === spotId);
    if (!spot) return;

    this.checkedSpotIds.add(spot.id);
    audioService.playInteractSound();
    this.onRoomNoticeCallback?.({
      title: spot.label,
      message: spot.inspectNote,
      isDiscovery: false
    });
  }

  public setClickTarget(worldX: number, worldY: number) {
    if (this.isPaused) return;

    if (this.activeInterior) {
      const room = this.activeInterior;
      this.player.targetX = Math.max(30, Math.min(room.roomWidth - 30, worldX));
      this.player.targetY = Math.max(INTERIOR_WALL_HEIGHT + 18, Math.min(room.roomHeight - 18, worldY));
      this.pendingClickInteraction = null;

      // 1. Check revealed room artifact
      const revealed = this.getRoomRevealedArtifact(room);
      if (revealed) {
        const hitArt =
          Math.abs(worldX - revealed.spot.x) <= 58 &&
          worldY >= revealed.spot.y - 72 &&
          worldY <= revealed.spot.y + 42;
        if (hitArt) {
          this.player.targetX = revealed.spot.x;
          this.player.targetY = revealed.spot.y;
          const dist = Math.hypot(revealed.spot.x - this.player.x, revealed.spot.y - this.player.y);
          if (dist <= 95) {
            this.onInteractCallback?.({ type: 'artifact', id: revealed.artifact.id });
          } else {
            this.pendingClickInteraction = {
              type: 'artifact',
              id: revealed.artifact.id,
              x: revealed.spot.x,
              y: revealed.spot.y
            };
          }
          return;
        }
      }

      // 2. Check search spots inside room
      for (const spot of room.searchSpots) {
        if (Math.hypot(spot.x - worldX, spot.y - worldY) < 58) {
          this.player.targetX = spot.x;
          this.player.targetY = spot.y;
          const dist = Math.hypot(spot.x - this.player.x, spot.y - this.player.y);
          if (dist <= 80) {
            this.inspectSearchSpot(spot.id);
          } else {
            this.pendingClickInteraction = { type: 'search_spot', id: spot.id, x: spot.x, y: spot.y };
          }
          return;
        }
      }

      // 3. Check south exit mat
      if (
        Math.abs(worldX - room.doorX) <= 56 &&
        worldY >= room.roomHeight - 54 &&
        worldY <= room.roomHeight + 16
      ) {
        const exitY = room.roomHeight - 24;
        this.player.targetX = room.doorX;
        this.player.targetY = exitY;
        const dist = Math.hypot(room.doorX - this.player.x, exitY - this.player.y);
        if (dist <= 68) {
          this.exitBuilding();
        } else {
          this.pendingClickInteraction = { type: 'exit_building', id: room.buildingId, x: room.doorX, y: exitY };
        }
      }
      return;
    }

    this.player.targetX = Math.max(30, Math.min(this.chapter.mapWidth - 30, worldX));
    this.player.targetY = Math.max(30, Math.min(this.chapter.mapHeight - 30, worldY));
    this.pendingClickInteraction = null;

    // Check dropped outdoor Artifacts FIRST with generous sprite + overhead badge hitbox
    for (const art of this.chapter.artifacts) {
      if (this.isArtifactDropped(art)) {
        const hitArtifact =
          Math.abs(worldX - art.x) <= 62 &&
          worldY >= art.y - 74 &&
          worldY <= art.y + 44;
        if (hitArtifact) {
          this.player.targetX = art.x;
          this.player.targetY = art.y;
          const playerDist = Math.hypot(art.x - this.player.x, art.y - this.player.y);
          if (playerDist <= 110) {
            if (this.onInteractCallback) {
              this.onInteractCallback({ type: 'artifact', id: art.id });
            }
          } else {
            this.pendingClickInteraction = { type: 'artifact', id: art.id, x: art.x, y: art.y };
          }
          return;
        }
      }
    }

    // Check if clicked directly on or near an NPC
    for (const npc of this.chapter.npcs) {
      const dist = Math.hypot(npc.x - worldX, npc.y - worldY);
      if (dist < 56) {
        this.player.targetX = npc.x;
        this.player.targetY = npc.y;
        const playerDist = Math.hypot(npc.x - this.player.x, npc.y - this.player.y);
        if (playerDist <= 95) {
          if (this.onInteractCallback) {
            this.onInteractCallback({ type: 'npc', id: npc.id });
          }
        } else {
          this.pendingClickInteraction = { type: 'npc', id: npc.id, x: npc.x, y: npc.y };
        }
        return;
      }
    }

    // Check if clicked anywhere on Time Vehicle sprite, boarding ring, or overhead plaque
    const px = this.chapter.timePortal.x;
    const py = this.chapter.timePortal.y;
    const portalDist = Math.hypot(px - worldX, py - worldY);
    const hitVehicleBox =
      Math.abs(worldX - px) <= 155 &&
      worldY >= py - 128 &&
      worldY <= py + 80;
    if (portalDist < 120 || hitVehicleBox) {
      this.player.targetX = px;
      this.player.targetY = py;
      const playerDist = Math.hypot(px - this.player.x, py - this.player.y);
      if (playerDist <= 135) {
        if (this.onInteractCallback) {
          this.onInteractCallback({ type: 'portal', id: 'portal' });
        }
      } else {
        this.pendingClickInteraction = { type: 'portal', id: 'portal', x: px, y: py };
      }
      return;
    }

    // Check if clicked on an enterable building / house -> walk to front door and enter
    for (const tile of this.chapter.tiles) {
      if (!isBuildingEnterable(tile)) continue;
      const hitBuilding =
        worldX >= tile.x - 10 &&
        worldX <= tile.x + tile.width + 10 &&
        worldY >= tile.y - 16 &&
        worldY <= tile.y + tile.height + 26;
      if (hitBuilding) {
        const door = getBuildingDoorPosition(tile);
        this.player.targetX = door.x;
        this.player.targetY = door.y;
        const playerDist = Math.hypot(door.x - this.player.x, door.y - this.player.y);
        if (playerDist <= 68) {
          this.enterBuilding(tile);
        } else {
          this.pendingClickInteraction = { type: 'enter_building', id: tile.id, x: door.x, y: door.y };
        }
        return;
      }
    }
  }

  public triggerInteraction() {
    if (!this.nearbyTarget) return;
    if (this.nearbyTarget.type === 'enter_building') {
      const tile = this.chapter.tiles.find(t => t.id === this.nearbyTarget!.id);
      if (tile) this.enterBuilding(tile);
      return;
    }
    if (this.nearbyTarget.type === 'exit_building') {
      this.exitBuilding();
      return;
    }
    if (this.nearbyTarget.type === 'search_spot') {
      this.inspectSearchSpot(this.nearbyTarget.id);
      return;
    }
    if (this.onInteractCallback) {
      this.onInteractCallback({
        type: this.nearbyTarget.type as 'npc' | 'artifact' | 'portal',
        id: this.nearbyTarget.id
      });
    }
  }

  private update(dt: number) {
    this.animTimer += dt;
    this.stepTimer += dt;
    if (this.fadeTimer > 0) this.fadeTimer = Math.max(0, this.fadeTimer - dt);
    if (this.doorCooldown > 0) this.doorCooldown = Math.max(0, this.doorCooldown - dt);

    if (this.isPaused) {
      this.player.isMoving = false;
      this.player.animFrame = 0;
      this.updateParticles(dt);
      if (!this.activeInterior) {
        this.ambientLife.update(dt, this.player);
      }
      return;
    }

    // Movement by Keyboard (WASD / Arrows)
    let moveX = 0;
    let moveY = 0;

    if (this.keys['KeyW'] || this.keys['ArrowUp']) moveY -= 1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) moveY += 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;

    const isShift = this.keys['ShiftLeft'] || this.keys['ShiftRight'];
    const effectiveBaseSpeed = Math.max(260, this.player.speed || 260);
    const currentSpeed = isShift ? effectiveBaseSpeed * 1.35 : effectiveBaseSpeed;

    if (moveX !== 0 || moveY !== 0) {
      // Normalize vector
      const len = Math.sqrt(moveX * moveX + moveY * moveY);
      moveX /= len;
      moveY /= len;

      if (Math.abs(moveX) > Math.abs(moveY)) {
        this.player.direction = moveX > 0 ? 'right' : 'left';
      } else {
        this.player.direction = moveY > 0 ? 'down' : 'up';
      }

      this.player.isMoving = true;
      const newX = this.player.x + moveX * currentSpeed * dt;
      const newY = this.player.y + moveY * currentSpeed * dt;

      this.tryMovePlayer(newX, newY);
      this.player.targetX = this.player.x;
      this.player.targetY = this.player.y;
      this.pendingClickInteraction = null;
    } else {
      // Move towards click target if active
      const distToTarget = Math.hypot(this.player.targetX - this.player.x, this.player.targetY - this.player.y);
      if (distToTarget > 6) {
        this.player.isMoving = true;
        const dirX = (this.player.targetX - this.player.x) / distToTarget;
        const dirY = (this.player.targetY - this.player.y) / distToTarget;

        if (Math.abs(dirX) > Math.abs(dirY)) {
          this.player.direction = dirX > 0 ? 'right' : 'left';
        } else {
          this.player.direction = dirY > 0 ? 'down' : 'up';
        }

        const moveStep = Math.min(distToTarget, currentSpeed * dt);
        this.tryMovePlayer(this.player.x + dirX * moveStep, this.player.y + dirY * moveStep);
      } else {
        this.player.isMoving = false;
      }
    }

    // If we have a pending click interaction and player reached proximity, trigger it
    if (this.pendingClickInteraction) {
      const pType = this.pendingClickInteraction.type;
      const triggerRange =
        pType === 'portal'
          ? 135
          : pType === 'enter_building' || pType === 'exit_building'
          ? 68
          : pType === 'search_spot'
          ? 80
          : 110;
      const dist = Math.hypot(this.pendingClickInteraction.x - this.player.x, this.pendingClickInteraction.y - this.player.y);
      if (dist <= triggerRange) {
        const target = this.pendingClickInteraction;
        this.pendingClickInteraction = null;
        if (target.type === 'enter_building') {
          const tile = this.chapter.tiles.find(t => t.id === target.id);
          if (tile) this.enterBuilding(tile);
        } else if (target.type === 'exit_building') {
          this.exitBuilding();
        } else if (target.type === 'search_spot') {
          this.inspectSearchSpot(target.id);
        } else if (this.onInteractCallback) {
          this.onInteractCallback({ type: target.type, id: target.id });
        }
      }
    }

    // Automatic walk-in / walk-out doorway transitions
    if (this.doorCooldown <= 0 && this.player.isMoving) {
      if (this.activeInterior) {
        if (
          this.player.direction === 'down' &&
          Math.abs(this.player.x - this.activeInterior.doorX) < 34 &&
          this.player.y >= this.activeInterior.roomHeight - 28
        ) {
          this.exitBuilding();
          return;
        }
      } else if (this.player.direction === 'up') {
        for (const tile of this.chapter.tiles) {
          if (!isBuildingEnterable(tile)) continue;
          const door = getBuildingDoorPosition(tile);
          if (
            Math.abs(this.player.x - door.x) < 28 &&
            this.player.y <= tile.y + tile.height + 2 &&
            this.player.y >= tile.y + tile.height * 0.45
          ) {
            this.enterBuilding(tile);
            return;
          }
        }
      }
    }

    // Walking animation frame & footstep particles
    if (this.player.isMoving) {
      this.player.animFrame = Math.floor(this.animTimer * (isShift ? 11 : 8)) % 4;
      if (this.stepTimer > (isShift ? 0.22 : 0.28)) {
        this.stepTimer = 0;
        if (this.onStepSoundCallback) this.onStepSoundCallback();
        // Emit subtle footstep dust & golden time-spark
        this.particles.push({
          x: this.player.x + (Math.random() - 0.5) * 12,
          y: this.player.y + 22,
          vx: (Math.random() - 0.5) * 14,
          vy: -6 - Math.random() * 10,
          life: 0.55,
          maxLife: 0.55,
          size: 2 + Math.random() * 1.8,
          color: Math.random() > 0.4 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(226, 232, 240, 0.4)',
          type: 'dust'
        });
      }
    } else {
      this.player.animFrame = 0;
    }

    // Smooth Frame-Rate-Independent Camera Follow
    const camAlpha = 1 - Math.exp(-8.5 * dt);
    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();
    if (this.activeInterior) {
      const room = this.activeInterior;
      let goalCamX: number;
      let goalCamY: number;

      if (room.roomWidth <= viewW) {
        goalCamX = -(viewW - room.roomWidth) / 2;
      } else {
        const maxX = room.roomWidth - viewW;
        goalCamX = Math.max(0, Math.min(maxX, this.player.x - viewW / 2));
      }

      if (room.roomHeight + 56 <= viewH) {
        goalCamY = -(viewH - room.roomHeight) / 2;
      } else {
        const maxY = Math.max(-44, room.roomHeight + 24 - viewH);
        goalCamY = Math.max(-44, Math.min(maxY, this.player.y - viewH / 2));
      }

      this.camera.x += (goalCamX - this.camera.x) * camAlpha;
      this.camera.y += (goalCamY - this.camera.y) * camAlpha;
    } else {
      const targetCamX = this.player.x - viewW / 2;
      const targetCamY = this.player.y - viewH / 2;

      this.camera.x += (targetCamX - this.camera.x) * camAlpha;
      this.camera.y += (targetCamY - this.camera.y) * camAlpha;

      // Camera Clamping (safe even if canvas exceeds map bounds)
      const maxCamX = Math.max(0, this.chapter.mapWidth - viewW);
      const maxCamY = Math.max(0, this.chapter.mapHeight - viewH);
      this.camera.x = Math.max(0, Math.min(maxCamX, this.camera.x));
      this.camera.y = Math.max(0, Math.min(maxCamY, this.camera.y));
    }

    // Update Proximity for Nearby Interactions
    this.checkNearbyInteractions();

    // Update Particles
    this.updateParticles(dt);

    // Update Ambient Life (Roaming Cats & Gossiping Citizens outdoors)
    if (!this.activeInterior) {
      this.ambientLife.update(dt, this.player);
    }
  }

  private tryMovePlayer(newX: number, newY: number) {
    if (this.activeInterior) {
      const room = this.activeInterior;
      const boundedX = Math.max(30, Math.min(room.roomWidth - 30, newX));
      const boundedY = Math.max(INTERIOR_WALL_HEIGHT + 18, Math.min(room.roomHeight - 18, newY));
      const playerRadius = 16;
      let collideX = false;
      let collideY = false;

      const obstacles: { x: number; y: number; width: number; height: number }[] = [
        ...room.props.filter(prop => prop.solid !== false),
        ...(room.partitions || [])
      ];

      for (const rect of obstacles) {
        const closestX = Math.max(rect.x, Math.min(boundedX, rect.x + rect.width));
        const closestY = Math.max(rect.y, Math.min(this.player.y, rect.y + rect.height));
        const distX = boundedX - closestX;
        const distY = this.player.y - closestY;
        if (distX * distX + distY * distY < playerRadius * playerRadius) {
          collideX = true;
        }

        const closestY2 = Math.max(rect.y, Math.min(boundedY, rect.y + rect.height));
        const closestX2 = Math.max(rect.x, Math.min(this.player.x, rect.x + rect.width));
        const distX2 = this.player.x - closestX2;
        const distY2 = boundedY - closestY2;
        if (distX2 * distX2 + distY2 * distY2 < playerRadius * playerRadius) {
          collideY = true;
        }
      }

      if (!collideX) this.player.x = boundedX;
      if (!collideY) this.player.y = boundedY;
      return;
    }

    // Map bounds check
    const boundedX = Math.max(25, Math.min(this.chapter.mapWidth - 25, newX));
    const boundedY = Math.max(25, Math.min(this.chapter.mapHeight - 25, newY));

    // Collision with Obstacles & Tiles
    const playerRadius = 18;
    let collideX = false;
    let collideY = false;

    for (const tile of this.chapter.tiles) {
      // Docks, piers, boats, and ground decorations (except park benches) do not block walking
      if (
        (tile.type === 'decoration' && tile.spriteType !== 'park_bench') ||
        tile.type === 'boat' ||
        tile.spriteType === 'wood_dock' ||
        tile.spriteType === 'stone_pier'
      ) {
        continue;
      }

      // If this tile is water, allow walking if player is on or near any dock or pier
      if (tile.type === 'water') {
        const isOnDock = this.chapter.tiles.some(
          d => (d.spriteType === 'wood_dock' || d.spriteType === 'stone_pier') &&
               boundedX >= d.x - 20 && boundedX <= d.x + d.width + 20 &&
               boundedY >= d.y - 20 && boundedY <= d.y + d.height + 30
        );
        if (isOnDock) {
          continue;
        }
      }

      let tileX = tile.x;
      let tileW = tile.width;
      let tileY = tile.y;
      let tileH = tile.height;

      if (tile.type === 'tree') {
        // Collide only with the tree trunk base so players can walk smoothly behind canopies
        tileX = tile.x + tile.width * 0.28;
        tileW = tile.width * 0.44;
        tileY = tile.y + tile.height * 0.58;
        tileH = tile.height * 0.36;
      } else if (tile.spriteType === 'bamboo_flagpole') {
        tileY = tile.y + tile.height - 20;
        tileH = 20;
      } else if (tile.spriteType === 'heroes_monument') {
        tileY = tile.y + tile.height - 26;
        tileH = 26;
      } else if (tile.spriteType === 'park_bench') {
        tileY = tile.y + tile.height * 0.4;
        tileH = tile.height * 0.6;
      } else if (tile.type === 'building' || tile.type === 'monument') {
        // In 2.5D perspective, only the top/roof portion blocks walking,
        // leaving the front veranda, porch, and entrance accessible to talk to NPCs!
        tileH = tile.height * 0.45;
      }

      // Simple AABB vs Circle
      const closestX = Math.max(tileX, Math.min(boundedX, tileX + tileW));
      const closestY = Math.max(tileY, Math.min(this.player.y, tileY + tileH));
      const distX = boundedX - closestX;
      const distY = this.player.y - closestY;

      if (distX * distX + distY * distY < playerRadius * playerRadius) {
        collideX = true;
      }

      const closestY2 = Math.max(tileY, Math.min(boundedY, tileY + tileH));
      const closestX2 = Math.max(tileX, Math.min(this.player.x, tileX + tileW));
      const distX2 = this.player.x - closestX2;
      const distY2 = boundedY - closestY2;

      if (distX2 * distX2 + distY2 * distY2 < playerRadius * playerRadius) {
        collideY = true;
      }
    }

    if (!collideX) this.player.x = boundedX;
    if (!collideY) this.player.y = boundedY;
  }

  public getTimeVehicleName(chapterId: string): string {
    switch (chapterId) {
      case 'ch1_nusantara_kuno':
        return 'Kapal Layar Jung Waktu';
      case 'ch2_kedatangan_eropa':
        return 'Kuda Ksatria Waktu';
      case 'ch3_masa_penjajahan':
        return 'Kereta Kuda Pusaka';
      case 'ch4_kebangkitan_nasional':
        return 'Kereta Uap Klasik';
      case 'ch5_proklamasi_1945':
        return 'Mobil Klasik Perjuangan';
      case 'ch6_mempertahankan_kemerdekaan':
      default:
        return 'Pesawat Sayap Merdeka';
    }
  }

  private checkNearbyInteractions() {
    if (this.activeInterior) {
      const room = this.activeInterior;
      let closestTarget: { type: NearbyTargetType; id: string; name: string; x: number; y: number } | null = null;
      let minDistance = Infinity;

      // 1. Revealed artifact in room takes highest priority
      const revealed = this.getRoomRevealedArtifact(room);
      if (revealed) {
        const dist = Math.hypot(revealed.spot.x - this.player.x, revealed.spot.y - this.player.y);
        if (dist < 88) {
          minDistance = dist;
          closestTarget = {
            type: 'artifact',
            id: revealed.artifact.id,
            name: revealed.artifact.name,
            x: revealed.spot.x,
            y: revealed.spot.y
          };
        }
      }

      // 2. Search spots inside the room (skip spot if its artifact is already revealed right there)
      for (const spot of room.searchSpots) {
        if (revealed && spot.id === room.artifactSpotId) continue;
        const dist = Math.hypot(spot.x - this.player.x, spot.y - this.player.y);
        if (dist < 76 && (!closestTarget || dist < minDistance)) {
          minDistance = dist;
          closestTarget = { type: 'search_spot', id: spot.id, name: spot.label, x: spot.x, y: spot.y };
        }
      }

      // 3. South exit doorway mat
      const exitY = room.roomHeight - 22;
      const exitDist = Math.hypot(room.doorX - this.player.x, exitY - this.player.y);
      if (exitDist < 68 && (!closestTarget || exitDist < minDistance)) {
        minDistance = exitDist;
        closestTarget = { type: 'exit_building', id: room.buildingId, name: room.name, x: room.doorX, y: exitY };
      }

      this.nearbyTarget = closestTarget;
      return;
    }

    const npcRadius = 95;
    const artifactRadius = 110;
    const currentStep = this.chapter.quest.steps[this.chapter.quest.currentStepIndex];

    let closestTarget: { type: NearbyTargetType; id: string; name: string; x: number; y: number } | null = null;
    let minDistance = Infinity;

    // 1. Check Outdoor Artifacts FIRST
    let closestArtifactDist = artifactRadius;
    let closestArtifact: { type: 'artifact'; id: string; name: string; x: number; y: number } | null = null;
    for (const art of this.chapter.artifacts) {
      if (this.isArtifactDropped(art)) {
        const dist = Math.hypot(art.x - this.player.x, art.y - this.player.y);
        if (dist < closestArtifactDist) {
          closestArtifactDist = dist;
          closestArtifact = { type: 'artifact', id: art.id, name: art.name, x: art.x, y: art.y };
        }
      }
    }

    if (closestArtifact) {
      closestTarget = closestArtifact;
      minDistance = closestArtifactDist;
    }

    // 2. Check NPCs
    for (const npc of this.chapter.npcs) {
      const dist = Math.hypot(npc.x - this.player.x, npc.y - this.player.y);
      if (dist < npcRadius) {
        const isActiveQuestNpc = currentStep?.targetType === 'npc' && currentStep.targetId === npc.id && !currentStep.isCompleted;
        if (!closestTarget || (isActiveQuestNpc && dist < minDistance)) {
          minDistance = dist;
          closestTarget = { type: 'npc', id: npc.id, name: npc.name, x: npc.x, y: npc.y };
        }
      }
    }

    // 3. Check Time Vehicle
    const portalDist = Math.hypot(this.chapter.timePortal.x - this.player.x, this.chapter.timePortal.y - this.player.y);
    const portalMaxDist = 135;
    if (
      portalDist < portalMaxDist &&
      (!closestTarget || portalDist < minDistance || (closestTarget.type === 'npc' && this.chapter.quest.isCompleted))
    ) {
      minDistance = portalDist;
      closestTarget = {
        type: 'portal',
        id: `portal_${this.chapter.id}`,
        name: this.getTimeVehicleName(this.chapter.id),
        x: this.chapter.timePortal.x,
        y: this.chapter.timePortal.y
      };
    }

    // 4. Check Enterable Building Doorways
    for (const tile of this.chapter.tiles) {
      if (!isBuildingEnterable(tile)) continue;
      const door = getBuildingDoorPosition(tile);
      const dist = Math.hypot(door.x - this.player.x, door.y - this.player.y);
      if (dist < 58) {
        const hasBuildingArt = this.chapter.artifacts.some(
          a => a.buildingId === tile.id && this.isArtifactAvailable(a)
        );
        const roomName = BUILDING_INTERIORS[tile.id]?.name || tile.name || 'Bangunan';
        if (!closestTarget || (hasBuildingArt && dist < minDistance)) {
          minDistance = dist;
          closestTarget = {
            type: 'enter_building',
            id: tile.id,
            name: roomName,
            x: door.x,
            y: door.y
          };
        }
      }
    }

    this.nearbyTarget = closestTarget;
  }

  private updateParticles(dt: number) {
    // Indoors: animate sparkle/dust particles & continuously emit glowing particles around revealed artifacts
    if (this.activeInterior) {
      const revealed = this.getRoomRevealedArtifact(this.activeInterior);
      if (revealed && this.particles.length < 48) {
        const spawnCount = this.particles.length < 24 ? 2 : 1;
        for (let s = 0; s < spawnCount; s++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = 10 + Math.random() * 24;
          this.particles.push({
            x: revealed.spot.x + Math.cos(ang) * rad,
            y: revealed.spot.y - 6 + Math.sin(ang) * rad * 0.55,
            vx: (Math.random() - 0.5) * 14,
            vy: -16 - Math.random() * 22,
            life: 0.75 + Math.random() * 0.6,
            maxLife: 1.35,
            size: 2.2 + Math.random() * 2.6,
            color: Math.random() > 0.3 ? 'rgba(251, 191, 36, 0.95)' : 'rgba(254, 240, 138, 0.95)',
            type: 'spark'
          });
        }
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
        }
      }
      return;
    }

    // 1. Automatic Dynamic Weather Update (Chapter-weighted random transitions)
    this.weatherSystem.update(
      dt,
      this.chapter.id,
      this.camera,
      this.getViewWidth(),
      this.getViewHeight(),
      (p) => {
        if (this.particles.length < 150) {
          this.particles.push(p);
        }
      }
    );

    if (this.onWeatherChangeCallback) {
      this.weatherNotifyTimer += dt;
      const ws = this.weatherSystem.getState();
      const key = `${ws.current}->${ws.target}:${ws.transition >= 1 ? '1' : '0'}`;
      if (key !== this.lastWeatherNotifyKey || (ws.transition < 1 && this.weatherNotifyTimer >= 0.4)) {
        this.lastWeatherNotifyKey = key;
        this.weatherNotifyTimer = 0;
        this.onWeatherChangeCallback(ws);
      }
    }

    // 2. Era-Specific Time Vehicle Ambient Particles
    if (this.particles.length < 80) {
      const p = this.chapter.timePortal;
      if (Math.random() < 0.45) {
        if (this.chapter.id === 'ch1_nusantara_kuno') {
          // River water foam and ocean spray at ship hull
          this.particles.push({
            x: p.x + 55 + (Math.random() - 0.5) * 70,
            y: p.y + 52 + Math.random() * 16,
            vx: -15 - Math.random() * 20,
            vy: (Math.random() - 0.5) * 8,
            life: 1.8,
            maxLife: 1.8,
            size: 2.5 + Math.random() * 3,
            color: 'rgba(224, 242, 254, 0.7)',
            type: 'portal'
          });
        } else if (this.chapter.id === 'ch2_kedatangan_eropa') {
          // Paddock dust and royal golden sparks around horse
          this.particles.push({
            x: p.x - 10 + (Math.random() - 0.5) * 35,
            y: p.y + 20 + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 15,
            vy: -12 - Math.random() * 15,
            life: 1.5,
            maxLife: 1.5,
            size: 2 + Math.random() * 2.5,
            color: Math.random() > 0.5 ? 'rgba(251, 191, 36, 0.75)' : 'rgba(217, 119, 6, 0.55)',
            type: 'portal'
          });
        } else if (this.chapter.id === 'ch3_masa_penjajahan') {
          // Carriage lantern sparks and country road dust
          this.particles.push({
            x: p.x - 30 + (Math.random() - 0.5) * 40,
            y: p.y + 15 + Math.random() * 10,
            vx: -10 - Math.random() * 15,
            vy: -10 - Math.random() * 12,
            life: 1.6,
            maxLife: 1.6,
            size: 2.5 + Math.random() * 2.5,
            color: 'rgba(254, 215, 170, 0.65)',
            type: 'portal'
          });
        } else if (this.chapter.id === 'ch4_kebangkitan_nasional') {
          // Steam locomotive smokestack billowing puffs
          this.particles.push({
            x: p.x + 36 + (Math.random() - 0.5) * 8,
            y: p.y - 35,
            vx: -(20 + Math.random() * 25),
            vy: -(26 + Math.random() * 22),
            life: 2.4,
            maxLife: 2.4,
            size: 5 + Math.random() * 5,
            color: 'rgba(241, 245, 249, 0.7)',
            type: 'portal'
          });
        } else if (this.chapter.id === 'ch5_proklamasi_1945') {
          // Classic automobile exhaust vapor & Merdeka red-white sparks
          this.particles.push({
            x: p.x - 55 + (Math.random() - 0.5) * 6,
            y: p.y + 12 + (Math.random() - 0.5) * 4,
            vx: -(15 + Math.random() * 15),
            vy: -(8 + Math.random() * 10),
            life: 1.6,
            maxLife: 1.6,
            size: 3 + Math.random() * 3,
            color: Math.random() > 0.6 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(248, 250, 252, 0.65)',
            type: 'portal'
          });
        } else {
          // Chapter 6: Aircraft propeller slipstream air swirls
          this.particles.push({
            x: p.x + 65 + (Math.random() - 0.5) * 10,
            y: p.y + (Math.random() - 0.5) * 20,
            vx: (25 + Math.random() * 30),
            vy: (Math.random() - 0.5) * 16,
            life: 1.4,
            maxLife: 1.4,
            size: 2.5 + Math.random() * 3,
            color: 'rgba(253, 230, 138, 0.65)',
            type: 'portal'
          });
        }
      }
    }

    // Update existing particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  // --- RENDER PIPELINE ---

  public render() {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    const viewW = this.getViewWidth();
    const viewH = this.getViewHeight();

    ctx.clearRect(0, 0, width, height);

    if (this.activeInterior) {
      const room = this.activeInterior;
      renderInteriorBackdrop(ctx, width, height, room);

      ctx.save();
      ctx.scale(this.zoom, this.zoom);
      ctx.translate(-this.camera.x, -this.camera.y);

      const isNearExit = this.nearbyTarget?.type === 'exit_building';
      renderInteriorRoomBase(ctx, room, this.animTimer, isNearExit);

      // Draw rugs beneath furniture and entities
      for (const prop of room.props) {
        if (prop.kind === 'rug') {
          renderInteriorProp(ctx, prop, this.animTimer, room.theme);
        }
      }

      const revealed = this.getRoomRevealedArtifact(room);
      const pendingArt = this.getRoomPendingArtifact(room);

      // Draw inner doorway floor mat & separated artifact chamber dais
      renderInteriorChamberFloor(ctx, room, this.animTimer, Boolean(revealed));

      // Draw floor search spot markers
      for (const spot of room.searchSpots) {
        if (revealed && spot.id === room.artifactSpotId) continue;
        renderInteriorSearchSpotMarker(ctx, spot, {
          hasUnfoundArtifact: false,
          isNearby: this.nearbyTarget?.type === 'search_spot' && this.nearbyTarget.id === spot.id,
          wasChecked: this.checkedSpotIds.has(spot.id) && !(pendingArt && room.artifactSpotId === spot.id),
          animTimer: this.animTimer
        });
      }

      // Gather Y-sorted interior entities (furniture, 2.5D partition walls, floating artifact, player)
      const ySortedInterior: { sortY: number; draw: () => void }[] = [];
      for (const prop of room.props) {
        if (prop.kind === 'rug') continue;
        ySortedInterior.push({
          sortY: prop.y + prop.height,
          draw: () => renderInteriorProp(ctx, prop, this.animTimer, room.theme)
        });
      }

      for (const seg of room.partitions || []) {
        ySortedInterior.push({
          sortY: seg.y + seg.height,
          draw: () => renderInteriorPartitionWall(ctx, seg, room.theme)
        });
      }

      if (revealed) {
        const displayArt: Artifact = {
          ...revealed.artifact,
          x: revealed.spot.x,
          y: revealed.spot.y
        };
        ySortedInterior.push({
          sortY: revealed.spot.y + 22,
          draw: () => renderHistoricalArtifactMap(ctx, displayArt, this.animTimer, true, true)
        });
      }

      ySortedInterior.push({
        sortY: this.player.y + 23,
        draw: () => renderMainCharacter(ctx, this.player, this.animTimer)
      });

      ySortedInterior.sort((a, b) => a.sortY - b.sortY);
      for (const item of ySortedInterior) {
        item.draw();
      }

      renderInteriorAtmosphereOverlay(ctx, room, this.player, this.animTimer);
      this.renderParticles(ctx);
      this.renderInteractionAura(ctx);

      ctx.restore();

      if (this.fadeTimer > 0) {
        ctx.fillStyle = `rgba(2, 6, 23, ${Math.min(1, (this.fadeTimer / 0.28) * 0.85)})`;
        ctx.fillRect(0, 0, width, height);
      }
      return;
    }

    ctx.save();
    ctx.scale(this.zoom, this.zoom);
    // Apply smooth sub-pixel Camera Translation (avoids 1px pan jitter)
    ctx.translate(-this.camera.x, -this.camera.y);

    // 1. Render Terrain Grid & Ground
    this.renderTerrain(ctx);

    // 2. Render Ground-Layer Tiles (Water -> Fields -> Docks/Piers -> Boats)
    const groundTiles = this.chapter.tiles
      .filter(tile => this.isGroundTile(tile))
      .sort((a, b) => this.getGroundTileOrder(a) - this.getGroundTileOrder(b));
    for (const tile of groundTiles) {
      this.renderSingleTile(ctx, tile);
    }

    // 2.5. Render Era Environmental Props & Historical Detail
    renderEraEnvironmentalProps(ctx, this.chapter, this.animTimer);

    // 3. Gather & 2.5D Y-Depth Sort Upright World Entities
    const ySortedDrawables: { sortY: number; draw: () => void }[] = [];

    for (const tile of this.chapter.tiles) {
      if (this.isGroundTile(tile)) continue;
      ySortedDrawables.push({
        sortY: tile.y + tile.height,
        draw: () => this.renderSingleTile(ctx, tile)
      });

      if (isBuildingEnterable(tile)) {
        const hasActiveArtifact = this.chapter.artifacts.some(
          a => a.buildingId === tile.id && this.isArtifactAvailable(a)
        );
        const isNearbyDoor = this.nearbyTarget?.type === 'enter_building' && this.nearbyTarget.id === tile.id;
        ySortedDrawables.push({
          sortY: tile.y + tile.height + 2,
          draw: () =>
            renderBuildingDoorIndicator(ctx, tile, {
              hasActiveArtifact,
              isNearby: isNearbyDoor,
              animTimer: this.animTimer
            })
        });
      }
    }

    const portal = this.chapter.timePortal;
    const nonPortalSteps = this.chapter.quest.steps.filter(
      s => s.targetType !== 'location' && !s.id.includes('portal') && !s.targetId.includes('portal')
    );
    const isPortalReady =
      this.chapter.quest.isCompleted || (nonPortalSteps.length > 0 ? nonPortalSteps.every(s => s.isCompleted) : true);
    const isPortalNearby = this.nearbyTarget?.type === 'portal';
    ySortedDrawables.push({
      sortY: portal.y + (this.chapter.id === 'ch1_nusantara_kuno' ? 40 : 24),
      draw: () => renderEraTimeVehicle(ctx, this.chapter.id, portal, isPortalReady, this.animTimer, isPortalNearby)
    });

    const currentTargetId = this.chapter.quest.steps[this.chapter.quest.currentStepIndex]?.targetId;
    for (const art of this.chapter.artifacts) {
      if (!this.isArtifactDropped(art)) continue;
      const isCurrentQuestTarget = currentTargetId === art.id;
      ySortedDrawables.push({
        sortY: art.y + 22,
        draw: () => renderHistoricalArtifactMap(ctx, art, this.animTimer, isCurrentQuestTarget)
      });
    }

    for (const citizen of this.ambientLife.citizens) {
      ySortedDrawables.push({
        sortY: citizen.y + 22,
        draw: () => this.ambientLife.renderFullScaleCitizen(ctx, citizen, this.animTimer)
      });
    }

    for (const cat of this.ambientLife.cats) {
      ySortedDrawables.push({
        sortY: cat.y + 6,
        draw: () => this.ambientLife.renderCat(ctx, cat, this.animTimer)
      });
    }

    for (const npc of this.chapter.npcs) {
      const isQuestTarget = currentTargetId === npc.id;
      ySortedDrawables.push({
        sortY: npc.y + 22,
        draw: () => renderHistoricalNPC(ctx, npc, this.animTimer, isQuestTarget)
      });
    }

    ySortedDrawables.push({
      sortY: this.player.y + 23,
      draw: () => renderMainCharacter(ctx, this.player, this.animTimer)
    });

    ySortedDrawables.sort((a, b) => a.sortY - b.sortY);
    for (const item of ySortedDrawables) {
      item.draw();
    }

    // 4. Render Dynamic Ambient Lighting & Vignette Overlay
    this.renderLighting(ctx);

    // 5. Render Particles
    this.renderParticles(ctx);

    // 6. Render Nearby Interaction Prompts
    this.renderInteractionAura(ctx);

    // 7. Render Dynamic Atmospheric Weather Overlays (Rolling Fog Banks, God-Rays, Lightning Bloom)
    this.weatherSystem.renderOverlay(ctx, this.camera, viewW, viewH);

    ctx.restore();

    if (this.fadeTimer > 0) {
      ctx.fillStyle = `rgba(2, 6, 23, ${Math.min(1, (this.fadeTimer / 0.28) * 0.85)})`;
      ctx.fillRect(0, 0, width, height);
    }
  }

  private isGroundTile(tile: TileObject): boolean {
    return (
      tile.type === 'water' ||
      tile.type === 'boat' ||
      tile.spriteType === 'wood_dock' ||
      tile.spriteType === 'stone_pier' ||
      tile.spriteType === 'sugarcane_field'
    );
  }

  private getGroundTileOrder(tile: TileObject): number {
    if (tile.type === 'water') return 0;
    if (tile.spriteType === 'sugarcane_field') return 1;
    if (tile.spriteType === 'wood_dock' || tile.spriteType === 'stone_pier') return 2;
    if (tile.type === 'boat') return 3;
    return 4;
  }

  private renderTerrain(ctx: CanvasRenderingContext2D) {
    // Rich era-tailored ground, paths, rivers, and lawns
    renderEraTerrain(ctx, this.chapter, this.animTimer);
  }

  private renderSingleTile(ctx: CanvasRenderingContext2D, tile: TileObject) {
    ctx.save();

    // First check if our dedicated historical building/structure renderer handles this tile
    if (renderStructureTile(ctx, tile, this.animTimer)) {
      ctx.restore();
      return;
    }

    if (tile.type === 'water') {
      // Animated Water Waves
      ctx.fillStyle = tile.color || '#0284c7';
      ctx.fillRect(tile.x, tile.y, tile.width, tile.height);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      const waveOffset = (this.animTimer * 40) % 60;
      for (let wy = tile.y + 20; wy < tile.y + tile.height; wy += 35) {
        ctx.beginPath();
        for (let wx = tile.x - 30; wx < tile.x + tile.width + 30; wx += 40) {
          ctx.quadraticCurveTo(wx + waveOffset, wy - 6, wx + waveOffset + 20, wy);
        }
        ctx.stroke();
      }
    } else if (tile.type === 'building' || tile.type === 'monument') {
      // Building Base Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.ellipse(tile.x + tile.width / 2, tile.y + tile.height + 10, tile.width / 2 + 10, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Building Facade
      ctx.fillStyle = tile.color || '#334155';
      ctx.beginPath();
      ctx.roundRect(tile.x, tile.y, tile.width, tile.height, 12);
      ctx.fill();

      // Roof / Accent Top
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(tile.x, tile.y, tile.width, Math.min(30, tile.height / 3));

      // Outline Border
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2;
      ctx.strokeRect(tile.x, tile.y, tile.width, tile.height);

      // Windows & Doors
      ctx.fillStyle = '#020617';
      const doorW = 36;
      const doorH = 48;
      ctx.fillRect(tile.x + tile.width / 2 - doorW / 2, tile.y + tile.height - doorH, doorW, doorH);

      // Name tag on building
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tile.spriteType.replace(/_/g, ' ').toUpperCase(), tile.x + tile.width / 2, tile.y - 12);
    } else if (tile.type === 'boat') {
      // Boat Hull
      ctx.fillStyle = tile.color || '#854d0e';
      ctx.beginPath();
      ctx.roundRect(tile.x, tile.y, tile.width, tile.height, 20);
      ctx.fill();

      // White Sail Mast
      ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
      ctx.beginPath();
      ctx.moveTo(tile.x + tile.width / 2, tile.y + 10);
      ctx.lineTo(tile.x + tile.width / 2 - 35, tile.y - 45);
      ctx.lineTo(tile.x + tile.width / 2 + 35, tile.y - 45);
      ctx.closePath();
      ctx.fill();
    } else if (tile.type === 'tree') {
      // Tree Canopy
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(tile.x + tile.width / 2, tile.y + tile.height, 40, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.fillRect(tile.x + tile.width / 2 - 8, tile.y + tile.height / 2, 16, tile.height / 2);

      ctx.fillStyle = tile.color || '#16a34a';
      ctx.beginPath();
      ctx.arc(tile.x + tile.width / 2, tile.y + tile.height / 3, tile.width / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  /** Check if an artifact is unlocked (after prerequisite step / active quest / spawned) */
  public isArtifactAvailable(art: Artifact): boolean {
    if (art.collected) return false;
    if (art.spawned === true) return true;

    const currentStep = this.chapter.quest.steps[this.chapter.quest.currentStepIndex];
    if (currentStep && currentStep.targetType === 'artifact' && currentStep.targetId === art.id) {
      return true;
    }

    if (art.requiredStepId) {
      const step = this.chapter.quest.steps.find(s => s.id === art.requiredStepId);
      return !!step && step.isCompleted;
    }

    return false;
  }

  /** Check if an outdoor artifact is visible directly on the exterior map */
  public isArtifactDropped(art: Artifact): boolean {
    if (art.buildingId) return false;
    return this.isArtifactAvailable(art);
  }

  private renderParticles(ctx: CanvasRenderingContext2D) {
    for (const pt of this.particles) {
      ctx.save();
      const lifeRatio = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.globalAlpha = lifeRatio;
      if (pt.type === 'rain') {
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + pt.vx * 0.045, pt.y + pt.vy * 0.045);
        ctx.stroke();
      } else if (pt.type === 'ripple') {
        const radius = pt.size + (1 - lifeRatio) * 6;
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(pt.x, pt.y, radius, radius * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (pt.type === 'fog') {
        const fade = Math.sin(lifeRatio * Math.PI);
        ctx.globalAlpha = Math.max(0, fade);
        const grad = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, pt.size);
        grad.addColorStop(0, pt.color);
        grad.addColorStop(1, 'rgba(226, 232, 240, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (pt.type === 'haze') {
        ctx.globalAlpha = Math.sin(lifeRatio * Math.PI);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (pt.type === 'spark') {
        const fade = Math.sin(lifeRatio * Math.PI);
        const glowR = pt.size * 3.4;
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, glowR);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.32, pt.color);
        grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.globalAlpha = Math.max(0, fade);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private renderLighting(ctx: CanvasRenderingContext2D) {
    const viewW = Math.ceil(this.getViewWidth());
    const viewH = Math.ceil(this.getViewHeight());
    if (viewW <= 0 || viewH <= 0) return;
    if (!this.lightCanvas) {
      this.lightCanvas = document.createElement('canvas');
      this.lightCtx = this.lightCanvas.getContext('2d');
    }
    if (this.lightCanvas.width !== viewW || this.lightCanvas.height !== viewH) {
      this.lightCanvas.width = viewW;
      this.lightCanvas.height = viewH;
    }
    if (!this.lightCtx) return;

    const lCtx = this.lightCtx;

    // Dynamic blended ambient darkness and tone from active weather system
    const ambientLighting = this.weatherSystem.getAmbientLighting();
    const ambientDarkness = ambientLighting.color;

    lCtx.clearRect(0, 0, this.lightCanvas.width, this.lightCanvas.height);
    lCtx.save();
    lCtx.fillStyle = ambientDarkness;
    lCtx.fillRect(0, 0, this.lightCanvas.width, this.lightCanvas.height);

    // Carve out light circles on the offscreen canvas only
    lCtx.globalCompositeOperation = 'destination-out';

    // Player screen position
    const pScreenX = this.player.x - this.camera.x;
    const pScreenY = this.player.y - this.camera.y;

    const playerGlow = lCtx.createRadialGradient(pScreenX, pScreenY, 10, pScreenX, pScreenY, 160);
    playerGlow.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
    playerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    lCtx.fillStyle = playerGlow;
    lCtx.beginPath();
    lCtx.arc(pScreenX, pScreenY, 160, 0, Math.PI * 2);
    lCtx.fill();

    // Chapter light sources
    for (const light of this.chapter.lights) {
      const lScreenX = light.x - this.camera.x;
      const lScreenY = light.y - this.camera.y;
      const flickerRadius = light.flicker ? light.radius + Math.sin(this.animTimer * 10 + light.x) * 8 : light.radius;

      const grad = lCtx.createRadialGradient(lScreenX, lScreenY, 10, lScreenX, lScreenY, flickerRadius);
      grad.addColorStop(0, `rgba(0, 0, 0, ${light.intensity})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      lCtx.fillStyle = grad;
      lCtx.beginPath();
      lCtx.arc(lScreenX, lScreenY, flickerRadius, 0, Math.PI * 2);
      lCtx.fill();
    }

    lCtx.restore();

    // Draw the lighting mask directly over the camera viewport (sub-pixel aligned)
    ctx.drawImage(this.lightCanvas, this.camera.x, this.camera.y);
  }

  private renderInteractionAura(ctx: CanvasRenderingContext2D) {
    if (!this.nearbyTarget) return;
    // Time portals already render an integrated ground Chrono Boarding Ring and elevated active badge
    if (this.nearbyTarget.type === 'portal') return;

    ctx.save();
    const t = this.nearbyTarget;
    const auraRadius = 38 + Math.sin(this.animTimer * 6) * 4;

    ctx.strokeStyle = t.type === 'artifact' ? '#fbbf24' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -this.animTimer * 20;
    ctx.beginPath();
    ctx.arc(t.x, t.y, auraRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Artifacts already render their own overhead name pill and "[E] Ambil" tag
    if (t.type !== 'artifact') {
      const isCompact = this.zoom < 1;
      const prefix = isCompact ? '' : '[E] ';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = t.type === 'enter_building' || t.type === 'exit_building' ? '#fbbf24' : '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([]);
      const badgeY = Math.max(this.camera.y + 72, t.y - auraRadius - 20);
      let label = `${prefix}Interaksi: ${t.name}`;
      if (t.type === 'enter_building') {
        label = `${prefix}Masuk: ${t.name}`;
      } else if (t.type === 'exit_building') {
        label = `${prefix}Keluar Ruangan`;
      } else if (t.type === 'search_spot') {
        label = `${prefix}Periksa: ${t.name}`;
      }
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      const maxBadgeW = Math.max(160, this.getViewWidth() - 28);
      let textWidth = ctx.measureText(label).width;
      if (textWidth + 24 > maxBadgeW) {
        while (label.length > 8 && ctx.measureText(label + '…').width + 24 > maxBadgeW) {
          label = label.slice(0, -1);
        }
        label = `${label}…`;
        textWidth = ctx.measureText(label).width;
      }

      const halfBox = textWidth / 2 + 12;
      const clampedX = Math.max(
        this.camera.x + halfBox + 10,
        Math.min(this.camera.x + this.getViewWidth() - halfBox - 10, t.x)
      );

      ctx.beginPath();
      ctx.roundRect(clampedX - halfBox, badgeY - 14, halfBox * 2, 28, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, clampedX, badgeY);
    }

    ctx.restore();
  }
}
