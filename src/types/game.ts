export type EraId = 
  | 'ch1_nusantara_kuno' 
  | 'ch2_kedatangan_eropa' 
  | 'ch3_masa_penjajahan' 
  | 'ch4_kebangkitan_nasional' 
  | 'ch5_proklamasi_1945' 
  | 'ch6_mempertahankan_kemerdekaan';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface PlayerState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  direction: Direction;
  isMoving: boolean;
  speed: number;
  animFrame: number;
  characterName: string;
  outfit: string;
}

export interface TileObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'wall' | 'water' | 'building' | 'tree' | 'monument' | 'decoration' | 'gate' | 'boat';
  name?: string;
  spriteType: string;
  color?: string;
  interactive?: boolean;
}

export interface LightSource {
  x: number;
  y: number;
  radius: number;
  color: string;
  intensity: number;
  flicker?: boolean;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  speakerRole?: string;
  portrait: string; // SVG icon or illustration identifier
  text: string;
  historicalNote?: string;
  options?: {
    text: string;
    nextNodeId?: string;
    action?: 'complete_step' | 'give_item' | 'start_quest' | 'open_journal' | 'trigger_cutscene';
    payload?: string;
  }[];
}

export interface NPC {
  id: string;
  name: string;
  title: string;
  role: string;
  x: number;
  y: number;
  direction: Direction;
  spriteStyle: string; // 'king' | 'priest' | 'merchant' | 'pejuang' | 'general' | 'villager' | 'diplomat'
  portrait: string;
  dialogueRootId: string;
  dialogues: Record<string, DialogueNode>;
  questIndicator?: '!' | '?' | 'check' | null;
  historicalBio?: string;
  colorTheme: string;
}

export interface Artifact {
  id: string;
  name: string;
  year: string;
  location: string;
  era: EraId;
  type: 'artifact' | 'document' | 'monument' | 'tool' | 'weapon';
  x: number;
  y: number;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  historicalSignificance: string;
  funFact?: string;
  imagePrompt?: string;
  visualDetail: {
    baseColor: string;
    accentColor: string;
    shape: 'tablet' | 'scroll' | 'dagger' | 'ship' | 'book' | 'flag' | 'typewriter' | 'radio' | 'pottery';
  };
  collected: boolean;
  spawned?: boolean;
  foundInRoom?: boolean;
  buildingId?: string;
  requiredStepId?: string;
  unlockedAt?: number;
}

export type InteriorPropKind =
  | 'bed'
  | 'table'
  | 'desk'
  | 'chest'
  | 'bookshelf'
  | 'cabinet'
  | 'rug'
  | 'hearth'
  | 'altar'
  | 'crate'
  | 'radio_console'
  | 'typewriter_desk'
  | 'throne'
  | 'pillar'
  | 'torch'
  | 'weapon_rack'
  | 'podium'
  | 'pottery_shelf'
  | 'map_table'
  | 'bench_long'
  | 'dining_set'
  | 'study_board'
  | 'loom'
  | 'water_jar'
  | 'bunk_beds'
  | 'screen_divider';

export interface InteriorProp {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: InteriorPropKind;
  label?: string;
  solid?: boolean;
}

export interface InteriorSearchSpot {
  id: string;
  label: string;
  x: number;
  y: number;
  inspectNote: string;
}

export type InteriorTheme =
  | 'majapahit_wood'
  | 'majapahit_noble'
  | 'majapahit_palace'
  | 'candi_stone'
  | 'pesisir_harbor'
  | 'merchant_peranakan'
  | 'colonial_office'
  | 'warehouse'
  | 'cave'
  | 'military_tent'
  | 'village_joglo'
  | 'guerrilla_barrack'
  | 'bamboo_outpost'
  | 'betawi_kebaya'
  | 'student_dorm'
  | 'batavia_hall'
  | 'rengasdengklok_cottage'
  | 'menteng_villa'
  | 'laskar_post'
  | 'dapur_umum'
  | 'radio_studio';

export type InteriorFloorStyle =
  | 'wood'
  | 'herringbone'
  | 'peranakan_tile'
  | 'marble'
  | 'terrazzo'
  | 'stone'
  | 'bamboo_mat'
  | 'earth'
  | 'brick';

export type InteriorWindowLayout =
  | 'symmetric'
  | 'triple'
  | 'wide_panoramic'
  | 'left_only'
  | 'right_only'
  | 'high_clerestory'
  | 'none';

export type InteriorRugStyle = 'nusantara' | 'peranakan' | 'woven_mat' | 'colonial_runner' | 'royal';

export interface InteriorWallSegment {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BuildingInterior {
  buildingId: string;
  name: string;
  subtitle: string;
  eraId: EraId;
  theme: InteriorTheme;
  floorStyle?: InteriorFloorStyle;
  windowLayout?: InteriorWindowLayout;
  rugStyle?: InteriorRugStyle;
  roomWidth: number;
  roomHeight: number;
  doorX: number;
  doorY: number;
  partitions?: InteriorWallSegment[];
  innerDoorway?: {
    x: number;
    y: number;
    width: number;
    height: number;
    label?: string;
  };
  artifactPos?: {
    x: number;
    y: number;
    chamberLabel?: string;
  };
  props: InteriorProp[];
  searchSpots: InteriorSearchSpot[];
  artifactSpotId?: string;
}

export interface QuestStep {
  id: string;
  instruction: string;
  targetType: 'npc' | 'artifact' | 'location' | 'inspect';
  targetId: string;
  targetName: string;
  isCompleted: boolean;
  hint: string;
}

export interface Quest {
  id: string;
  chapterId: EraId;
  title: string;
  description: string;
  steps: QuestStep[];
  currentStepIndex: number;
  isCompleted: boolean;
  rewardArtifactId?: string;
  unlocksNextChapter?: boolean;
}

export interface CutsceneSlide {
  title: string;
  subtitle?: string;
  narrative: string;
  speaker?: string;
  historicalFact?: string;
  visualTheme: string;
  cameraFocus?: { x: number; y: number; zoom: number };
  durationMs?: number;
}

export interface Chapter {
  id: EraId;
  number: number;
  title: string;
  eraPeriod: string;
  yearRange: string;
  locationName: string;
  description: string;
  themeColor: string;
  ambientType: 'ancient_temple' | 'harbor_winds' | 'somber_colonial' | 'city_street' | 'tense_night' | 'battle_epic';
  weather: 'clear' | 'dust_motes' | 'golden_hour' | 'vintage_sepia' | 'dramatic_night' | 'rainy_smoke';
  mapWidth: number;
  mapHeight: number;
  playerSpawn: Position;
  timePortal: Position;
  initialCutscene: CutsceneSlide[];
  completionCutscene: CutsceneSlide[];
  quest: Quest;
  npcs: NPC[];
  artifacts: Artifact[];
  tiles: TileObject[];
  lights: LightSource[];
  isCompleted?: boolean;
}

export interface JournalEntry {
  id: string;
  category: 'tokoh' | 'tempat' | 'peristiwa' | 'artefak' | 'kronologi';
  title: string;
  era: EraId;
  eraName: string;
  year: string;
  description: string;
  extendedDetails: string;
  iconName: string;
  unlockedDate: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'exploration' | 'artifacts' | 'story' | 'mastery';
  icon: string;
  maxProgress: number;
  currentProgress: number;
  isUnlocked: boolean;
  unlockedDate?: string;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  showTouchControls: boolean;
  highContrast: boolean;
  dialogueSpeed: 'slow' | 'normal' | 'instant';
  autoSave: boolean;
}

export interface GameProgress {
  currentChapterId: EraId;
  unlockedChapters: EraId[];
  collectedArtifactIds: string[];
  completedQuestIds: string[];
  discoveredJournalEntryIds: string[];
  achievements: Achievement[];
  playerStats: {
    stepsTaken: number;
    dialoguesRead: number;
    erasVisited: number;
    playTimeMinutes: number;
  };
  lastSavedAt: string;
}

export type DynamicWeatherType = 'clear' | 'rain' | 'fog' | 'haze';

export interface WeatherConfig {
  type: DynamicWeatherType;
  name: string;
  description: string;
  icon: 'sun' | 'cloud-rain' | 'cloud-fog' | 'wind';
  ambientRgb: [number, number, number];
  darkness: number;
  windSpeed: number;
  particleType: 'none' | 'rain' | 'fog' | 'haze';
}

export interface WeatherState {
  current: DynamicWeatherType;
  target: DynamicWeatherType;
  transition: number;
  config: WeatherConfig;
}


