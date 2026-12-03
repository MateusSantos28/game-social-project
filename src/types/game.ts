export type GameMode =
  | 'title'
  | 'charSelect'
  | 'explore'
  | 'dialogue'
  | 'minigame'
  | 'battle'
  | 'contract'
  | 'hof'
  | 'doom';

export type Direction = 'up' | 'down' | 'left' | 'right';
export type GbaCommand = Direction | 'a' | 'b';

export interface RenderedCharacter {
  id: string;
  px: number;
  py: number;
  dir: Direction;
  frame: number;
}

export type AreaKey = 'courtyard' | 'dev' | 'manut' | 'adm' | 'redes';
export type CourseAreaKey = Exclude<AreaKey, 'courtyard'>;
export type MapId =
  | 'house'
  | 'street'
  | 'restaurant'
  | 'courtyard'
  | 'corridor_1f'
  | 'corridor_2f'
  | 'cafeteria'
  | 'library'
  | CourseAreaKey;

export type WorkplacePropId =
  | 'adm-coffee'
  | 'adm-spreadsheet'
  | 'adm-archive'
  | 'dev-scrum'
  | 'dev-debug-duck'
  | 'dev-deploy'
  | 'manut-test-bench'
  | 'manut-tools'
  | 'manut-components'
  | 'redes-main-rack'
  | 'redes-firewall'
  | 'redes-patch-panel';

export type WorkplacePropDialogueId = `workplace-${WorkplacePropId}`;

export type LabDecorationLayer = 'wall' | 'floor';

export type LabDecorationKind =
  | 'wall-board'
  | 'wall-panel'
  | 'workstation'
  | 'teacher-desk'
  | 'workshop-island'
  | 'workbench'
  | 'shelf'
  | 'meeting-table'
  | 'meeting-chair'
  | 'printer'
  | 'network-bench'
  | 'interactive-prop'
  | 'doom-pc'
  | 'service-counter'
  | 'display-freezer'
  | 'potted-plant'
  | 'interaction';

export interface LabDecorationItem {
  id: string;
  mapId: MapId;
  kind: LabDecorationKind;
  layer: LabDecorationLayer;
  x: number;
  y: number;
  w?: number;
  h?: number;
  solid?: boolean;
  variant?: string;
  propId?: WorkplacePropId;
  dialogueId?: CharacterDialogueId;
}

export type MapDecorationKind = LabDecorationKind | 'tile' | 'scenery' | 'interaction';
export type MapSceneryId =
  | 'house'
  | 'street-facade'
  | 'street-decor'
  | 'restaurant-menu'
  | 'courtyard'
  | 'corridor'
  | 'corridor2f'
  | 'cafeteria';
export type MapInteractionType = 'sign' | 'poster' | 'shower' | 'sofa' | 'prop' | 'doom_pc';

export interface MapDecorationItem {
  id: string;
  mapId: MapId;
  kind: MapDecorationKind;
  layer: LabDecorationLayer;
  x: number;
  y: number;
  w?: number;
  h?: number;
  solid?: boolean;
  variant?: string;
  tileCode?: number;
  sceneId?: MapSceneryId;
  interactionType?: MapInteractionType;
  title?: string;
  text?: string;
  propId?: WorkplacePropId;
  dialogueId?: CharacterDialogueId;
}

export type CharacterDialogueId =
  | 'gta'
  | 'micael'
  | 'david'
  | 'cafeteria-staff'
  | 'student-beatriz'
  | 'student-pedro'
  | 'student-camila'
  | 'student-rafael'
  | 'student-clara'
  | 'arriba-menu'
  | 'arriba-counter'
  | 'library-bookshelf'
  | 'library-catalog'
  | 'cafeteria-snacks'
  | 'cafeteria-counter'
  | 'guide'
  | 'mission-intro'
  | 'boss-pre-mission'
  | 'boss-defeated'
  | WorkplacePropDialogueId;

export interface AreaProgress {
  m1: boolean;
  m2: boolean;
  boss: boolean;
}

export interface ProgressState {
  dev: AreaProgress;
  manut: AreaProgress;
  adm: AreaProgress;
  redes: AreaProgress;
}

export interface PlayerState {
  x: number;
  y: number;
  w: number;
  h: number;
  dir: Direction;
  frame: number;
  stepTimer: number;
  hp: number;
  maxHp: number;
}

export interface ExclamationEmote {
  x: number;
  y: number;
  elapsedMs: number;
  durationMs: number;
}

export interface GameState {
  mode: GameMode;
  playerChar: 'bryan' | 'helena';
  currentMap: string;
  introSeen: boolean;
  schoolIntroSeen: boolean;
  showered: boolean;
  hasBurrito: boolean;
  burritoActive: boolean;
  contractSigned: boolean;
  player: PlayerState;
  progress: ProgressState;
  exclamationEmote: ExclamationEmote | null;
}

export interface KeysState {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
}

export interface Portal {
  x: number;
  y: number;
  to: AreaKey;
  tx: number;
  ty: number;
  dir: Direction;
}

export type EntityType = 'guide' | 'sign' | 'swing' | 'mission' | 'boss' | 'sofa' | 'prop';

export interface BaseEntity {
  id: string;
  type: EntityType;
  x: number;
  y: number;
  w?: number;
  h?: number;
  name?: string;
  char?: string;
  char2?: string;
}

export interface GuideEntity extends BaseEntity {
  type: 'guide';
}

export interface SignEntity extends BaseEntity {
  type: 'sign' | 'swing';
  text: string;
}

export interface MissionEntity extends BaseEntity {
  type: 'mission';
  area: AreaKey;
  mNum: 1 | 2;
}

export interface BossEntity extends BaseEntity {
  type: 'boss';
  area: AreaKey;
  char: string;
  char2: string;
}

export interface SofaEntity extends BaseEntity {
  type: 'sofa';
  w: number;
  h: number;
}

export interface WorkplacePropEntity extends BaseEntity {
  type: 'prop';
  propId: WorkplacePropId;
  solid: true;
  dialogueId?: WorkplacePropDialogueId;
}

export type GameEntity =
  | GuideEntity
  | SignEntity
  | MissionEntity
  | BossEntity
  | SofaEntity
  | WorkplacePropEntity;

export interface MapData {
  theme: AreaKey;
  areaKey?: AreaKey;
  areaLabel: string;
  grid: number[][];
  portals: Portal[];
  entities: GameEntity[];
}

export interface CastInfo {
  heroKey: string;
  heroName: string;
  heroFullName: string;
  heroUpper: string;
  heroRoleLabel: string;
  studentWord: string;
  welcomeWord: string;
  guideKey: string;
  guideName: string;
  guideFullName: string;
  guideUpper: string;
  guidePrep: string;
}

export interface DialogueLine {
  speaker: string;
  char?: string;
  char2?: string;
  text: string;
}

export interface AreaInfo {
  name: string;
  color: string;
  badge?: string;
  bosses?: string;
}

export interface BossData {
  name: string;
  char1: string;
  char2: string;
  creatureKey: BattleCreatureKey;
  creatureName: string;
  theme: string;
  maxHp: number;
  intro: DialogueLine[];
  winText: string;
}

export type BattleCreatureKey = 'bug_dev' | 'bsod_manut' | 'ref_adm' | 'ddos_redes';

export interface BattleMove {
  name: string;
  meta: string;
  fn: () => void;
  corrupted?: boolean;
}

export interface SaveData {
  progress: ProgressState;
  contractSigned: boolean;
  introSeen: boolean;
  currentMap: AreaKey;
  player: {
    x: number;
    y: number;
    dir: Direction;
    hp: number;
    maxHp: number;
  };
  savedAt: number;
}
