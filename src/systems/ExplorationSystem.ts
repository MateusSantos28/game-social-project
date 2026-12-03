import {
  getDialogueById,
  getDoomPcDialogue,
  getSchoolIntroDialogue,
  getShowerPromptDialogue,
  getShowerTakenDialogue,
  getSofaDialogue
} from '../data/dialogues';
import { getBossData } from '../data/bosses';
import { getCharactersForMap, type CharacterDefinition } from '../data/characters';
import { getMapDecorationsForMap } from '../data/labDecorations';
import type {
  CastInfo,
  CourseAreaKey,
  DialogueLine,
  Direction,
  GameState,
  KeysState,
  LabDecorationKind,
  RenderedCharacter,
  WorkplacePropId,
  CharacterDialogueId
} from '../types/game';
import type { DialogueOptions } from './DialogueSystem';

interface ExplorationEntity {
  id: string;
  type: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  title?: string;
  text?: string;
  propId?: WorkplacePropId;
  dialogueId?: CharacterDialogueId;
  labKind?: LabDecorationKind;
  character?: CharacterDefinition;
}

interface ExplorationMap {
  theme: string;
  areaLabel: string;
  grid: number[][];
  portals: ExplorationPortal[];
}

interface ExplorationPortal {
  x: number;
  y: number;
  to: string;
  tx: number;
  ty: number;
  dir: string;
  requiresShower?: boolean;
}

interface RuntimeCharacter extends RenderedCharacter {
  definition: CharacterDefinition;
  originX: number;
  originY: number;
  tileX: number;
  tileY: number;
  stepTimer: number;
  pauseTimer: number;
  targetTileX: number | null;
  targetTileY: number | null;
  moving: boolean;
}

interface ExplorationSound {
  door: () => void;
  error: () => void;
  playEncounterAlert: () => void;
  shower: () => void;
  select: () => void;
  success: () => void;
  heal: () => void;
}

interface ExplorationDependencies {
  state: GameState;
  maps: Record<string, ExplorationMap>;
  keys: KeysState;
  getCast: () => CastInfo;
  sound: ExplorationSound;
  startDialogue: (
    lines: DialogueLine[],
    onComplete?: (() => void) | null,
    options?: DialogueOptions
  ) => void;
  nextDialogueLine: () => void;
  getBattleQteResolve: () => (() => void) | null;
  talkToGuide: () => void;
  startMinigame: (
    area: CourseAreaKey,
    missionNumber: 1 | 2,
    dialogueId: 'mission-intro'
  ) => void;
  startBattle: (area: CourseAreaKey) => void;
  startDoom: () => void;
  showAreaBanner: (areaLabel: string) => void;
  updateHUD: () => void;
  syncCharacterUI: () => void;
  save: () => boolean;
}

const TILE = 32;
const COLS = 15;
const ROWS = 10;

export class ExplorationSystem {
  private transitioning = false;
  private encounterAlerting = false;
  private encounterAlertTimeout: number | null = null;
  private encounterAlertContinuation: (() => void) | null = null;
  private showerPromptCooldown = 0;
  private readonly timeouts = new Set<number>();
  private readonly runtimeCharacters = new Map<string, RuntimeCharacter>();
  private runtimeMapId = '';

  constructor(private readonly dependencies: ExplorationDependencies) {
    this.resetCharacterRuntime(dependencies.state.currentMap);
  }

  public destroy(): void {
    this.cancelEncounterAlert();
    this.timeouts.forEach(timeout => window.clearTimeout(timeout));
    this.timeouts.clear();
    this.transitioning = false;
  }

  public isSolidAt(px: number, py: number): boolean {
    const { state, maps } = this.dependencies;
    const map = maps[state.currentMap];
    if (!map) return true;
    const playerBox = {
      left: px + 2,
      right: px + state.player.w - 2,
      top: py + 6,
      bottom: py + state.player.h
    };
    if (
      playerBox.left < 0
      || playerBox.top < 0
      || playerBox.right > COLS * TILE
      || playerBox.bottom > ROWS * TILE
    ) return true;

    const firstColumn = Math.floor(playerBox.left / TILE);
    const lastColumn = Math.ceil(playerBox.right / TILE) - 1;
    const firstRow = Math.floor(playerBox.top / TILE);
    const lastRow = Math.ceil(playerBox.bottom / TILE) - 1;

    for (let row = firstRow; row <= lastRow; row++) {
      for (let column = firstColumn; column <= lastColumn; column++) {
        const tile = map.grid[row][column];
        if (tile === 1) return true;
      }
    }

    if (this.isMapDecorationBlocking(state.currentMap, playerBox)) return true;

    for (const character of this.getRuntimeCharacters(state.currentMap)) {
      for (const box of this.getCharacterCollisionBoxes(character)) {
        if (this.boxesOverlap(playerBox, box)) return true;
      }
    }

    return false;
  }

  public resetCharacterRuntime(mapId: string): void {
    this.cancelEncounterAlert();
    this.runtimeMapId = mapId;
    this.runtimeCharacters.clear();
    const characters = getCharactersForMap(mapId);
    for (const definition of characters.filter(character => character.wanders !== true)) {
      this.runtimeCharacters.set(
        definition.id,
        this.createRuntimeCharacter(
          definition,
          definition.x,
          definition.y,
          definition.initialDir ?? 'down',
          0
        )
      );
    }

    for (const definition of characters.filter(character => character.wanders === true)) {
      const runtime = this.createRuntimeCharacter(
        definition,
        definition.x,
        definition.y,
        this.randomDirection(),
        this.randomInitialPauseTimer()
      );
      this.runtimeCharacters.set(definition.id, runtime);
      const candidates = this.getSafeSpawnTiles(runtime);
      if (candidates.length > 0) {
        const [tileX, tileY] = candidates[Math.floor(Math.random() * candidates.length)];
        runtime.tileX = tileX;
        runtime.tileY = tileY;
        runtime.px = tileX * TILE;
        runtime.py = tileY * TILE;
      }
    }
  }

  private createRuntimeCharacter(
    definition: CharacterDefinition,
    tileX: number,
    tileY: number,
    dir: Direction,
    pauseTimer: number
  ): RuntimeCharacter {
    return {
      id: definition.id,
      definition,
      originX: definition.x,
      originY: definition.y,
      tileX,
      tileY,
      px: tileX * TILE,
      py: tileY * TILE,
      dir,
      frame: 0,
      stepTimer: 0,
      pauseTimer,
      targetTileX: null,
      targetTileY: null,
      moving: false
    };
  }

  public getRenderedCharacters(mapId: string): RenderedCharacter[] {
    const characters = this.getRuntimeCharacters(mapId);
    return characters.map(({ id, px, py, dir, frame }) => ({ id, px, py, dir, frame }));
  }

  public changeMap(toMap: string, tx: number, ty: number, dir: Direction): void {
    if (this.transitioning) return;
    this.transitioning = true;
    this.dependencies.sound.door();
    const fade = document.getElementById('fadeOverlay');
    fade?.classList.add('active');

    this.schedule(() => {
      const { state } = this.dependencies;
      state.currentMap = toMap;
      state.player.x = tx * TILE + 5;
      state.player.y = ty * TILE + 5;
      state.player.dir = dir;
      this.resetCharacterRuntime(toMap);
      this.dependencies.showAreaBanner(this.dependencies.maps[toMap].areaLabel);
      this.dependencies.updateHUD();
      this.schedule(() => {
        fade?.classList.remove('active');
        this.transitioning = false;

        if (toMap === 'courtyard' && !state.schoolIntroSeen) {
          state.schoolIntroSeen = true;
          const cast = this.dependencies.getCast();
          this.dependencies.save();
          this.dependencies.startDialogue(getSchoolIntroDialogue(cast));
        }
      }, 150);
    }, 200);
  }

  public interact(): void {
    const { state } = this.dependencies;
    if (this.encounterAlerting) return;
    if (state.mode === 'dialogue') {
      this.dependencies.nextDialogueLine();
      return;
    }
    if (state.mode === 'battle') {
      const resolveQte = this.dependencies.getBattleQteResolve();
      if (resolveQte) {
        resolveQte();
        return;
      }
    }
    if (state.mode !== 'explore') return;

    const cast = this.dependencies.getCast();
    const map = this.dependencies.maps[state.currentMap];
    if (!map) return;
    const cx = state.player.x + state.player.w / 2;
    const cy = state.player.y + state.player.h / 2;
    let fx = cx, fy = cy;
    if (state.player.dir === 'up') fy -= 24;
    if (state.player.dir === 'down') fy += 24;
    if (state.player.dir === 'left') fx -= 24;
    if (state.player.dir === 'right') fx += 24;

    let target: ExplorationEntity | null = null;
    let bestDist = 44;
    for (const entity of this.getEntities(state.currentMap)) {
      if (entity.type === 'sofa') {
        const sx = entity.x * TILE;
        const sy = entity.y * TILE;
        const sw = (entity.w || 2) * TILE;
        const sh = (entity.h || 1) * TILE;
        const closestX = Math.max(sx, Math.min(fx, sx + sw));
        const closestY = Math.max(sy, Math.min(fy, sy + sh));
        const dist = Math.hypot(fx - closestX, fy - closestY);
        if (dist < bestDist) {
          bestDist = dist;
          target = entity;
        }
        continue;
      }
      const character = entity.character
        ? this.runtimeCharacters.get(entity.character.id)
        : undefined;
      const centers = entity.character?.interaction?.type === 'boss'
        ? [
            { x: (entity.x - 1) * TILE + TILE / 2, y: entity.y * TILE + TILE / 2 },
            { x: entity.x * TILE + TILE / 2, y: entity.y * TILE + TILE / 2 },
            { x: (entity.x + 1) * TILE + TILE / 2, y: entity.y * TILE + TILE / 2 }
          ]
        : entity.type === 'prop'
          ? [{
              x: (entity.x + (entity.w ?? 1) / 2) * TILE,
              y: (entity.y + (entity.h ?? 1) / 2) * TILE
            }]
        : [{
            x: (character?.px ?? entity.x * TILE) + TILE / 2,
            y: (character?.py ?? entity.y * TILE) + TILE / 2
          }];
      const dist = Math.min(...centers.map(center => Math.hypot(fx - center.x, fy - center.y)));
      if (dist < bestDist) {
        bestDist = dist;
        target = entity;
      }
    }

    if (!target) return;

    if (target.character) {
      this.turnCharacterToPlayer(target.character);
      if (this.shouldPlayEncounterAlert(target.character)) {
        this.startEncounterAlert(target.character, cast);
      } else {
        this.interactWithCharacter(target.character, cast);
      }
    } else if (target.labKind === 'doom-pc') {
      this.dependencies.startDialogue(getDoomPcDialogue(cast), () => this.dependencies.startDoom());
    } else if (target.type === 'prop') {
      if (!target.dialogueId) {
        throw new Error(`Workplace prop "${target.id}" is missing its dialogue ID.`);
      }
      this.dependencies.startDialogue(getDialogueById(target.dialogueId, cast));
    } else if (target.type === 'shower') {
      this.dependencies.sound.shower();
      state.showered = true;
      state.player.hp = state.player.maxHp;
      this.dependencies.updateHUD();
      this.dependencies.save();
      this.dependencies.startDialogue(getShowerTakenDialogue(cast));
    } else if (target.type === 'poster') {
      this.dependencies.startDialogue([
        { speaker: target.title ?? '', char: cast.heroKey, text: target.text ?? '' }
      ]);
    } else if (target.type === 'sofa') {
      const isDamaged = state.player.hp < 100;
      if (isDamaged) {
        this.dependencies.startDialogue(getSofaDialogue(true, cast), () => {
          this.dependencies.sound.heal();
          state.player.hp = 100;
          this.dependencies.updateHUD();
        });
      } else {
        this.dependencies.startDialogue(getSofaDialogue(false, cast));
      }
    } else if (target.type === 'sign' || target.type === 'swing') {
      if (target.dialogueId) {
        this.dependencies.startDialogue(getDialogueById(target.dialogueId, cast));
      } else {
        this.dependencies.startDialogue([
          { speaker: target.title || 'PLACA DA ESCOLA', char: cast.heroKey, text: target.text ?? '' }
        ]);
      }
    } else if (target.type === 'doom_pc') {
      this.dependencies.startDialogue(getDoomPcDialogue(cast), () => this.dependencies.startDoom());
    }
  }

  private getEntities(mapId: string): ExplorationEntity[] {
    const characters = getCharactersForMap(mapId).map(character => ({
      id: character.id,
      type: 'character',
      x: character.x,
      y: character.y,
      character
    }));
    const decorations = getMapDecorationsForMap(mapId);
    const interactives: ExplorationEntity[] = [];
    decorations.forEach(item => {
      if (item.kind === 'interaction' && item.interactionType) {
        interactives.push({
          id: item.id,
          type: item.interactionType,
          x: item.x,
          y: item.y,
          w: item.w,
          h: item.h,
          title: item.title,
          text: item.text,
          dialogueId: item.dialogueId
        });
        return;
      }
      if (!item.dialogueId && item.kind !== 'doom-pc') return;
      const labKind = item.kind === 'tile' || item.kind === 'scenery' || item.kind === 'interaction'
        ? undefined
        : item.kind;
      interactives.push({
        id: item.id,
        type: item.kind === 'doom-pc' ? 'doom_pc' : 'prop',
        x: item.x,
        y: item.y,
        w: item.w,
        h: item.h,
        dialogueId: item.dialogueId,
        propId: item.propId,
        labKind
      });
    });
    return [...characters, ...interactives];
  }

  private isMapDecorationBlocking(
    mapId: string,
    box: { left: number; right: number; top: number; bottom: number }
  ): boolean {
    return getMapDecorationsForMap(mapId).some(item => {
      if (item.solid !== true) return false;
      const bounds = {
        left: item.x * TILE,
        right: (item.x + (item.w ?? 1)) * TILE,
        top: item.y * TILE,
        bottom: (item.y + (item.h ?? 1)) * TILE
      };
      return this.boxesOverlap(box, bounds);
    });
  }

  private isMapDecorationTileBlocked(mapId: string, x: number, y: number): boolean {
    return getMapDecorationsForMap(mapId).some(item =>
      item.solid === true
      && x >= item.x
      && x < item.x + (item.w ?? 1)
      && y >= item.y
      && y < item.y + (item.h ?? 1)
    );
  }

  private getRuntimeCharacters(mapId: string): RuntimeCharacter[] {
    if (this.runtimeMapId !== mapId) this.resetCharacterRuntime(mapId);
    return [...this.runtimeCharacters.values()];
  }

  private getCharacterCollisionBoxes(
    character: RuntimeCharacter
  ): Array<{ left: number; right: number; top: number; bottom: number }> {
    if (character.definition.interaction?.type === 'boss') {
      const y = character.definition.y * TILE;
      return [-1, 1].map(offset => {
        const x = (character.definition.x + offset) * TILE;
        return { left: x + 4, right: x + TILE - 4, top: y + 6, bottom: y + TILE - 2 };
      });
    }
    return [{
      left: character.px + 4,
      right: character.px + TILE - 4,
      top: character.py + 6,
      bottom: character.py + TILE - 2
    }];
  }

  private getPlayerCollisionBox(): { left: number; right: number; top: number; bottom: number } {
    const { player } = this.dependencies.state;
    return {
      left: player.x + 2,
      right: player.x + player.w - 2,
      top: player.y + 6,
      bottom: player.y + player.h
    };
  }

  private boxesOverlap(
    first: { left: number; right: number; top: number; bottom: number },
    second: { left: number; right: number; top: number; bottom: number }
  ): boolean {
    return first.left < second.right
      && first.right > second.left
      && first.top < second.bottom
      && first.bottom > second.top;
  }

  private isNpcPositionBlocked(
    character: RuntimeCharacter,
    px: number,
    py: number
  ): boolean {
    const { state, maps } = this.dependencies;
    const map = maps[state.currentMap];
    if (!map) return true;
    const candidate = {
      left: px + 4,
      right: px + TILE - 4,
      top: py + 6,
      bottom: py + TILE - 2
    };
    if (
      candidate.left < 0
      || candidate.top < 0
      || candidate.right > COLS * TILE
      || candidate.bottom > ROWS * TILE
      || this.boxesOverlap(candidate, this.getPlayerCollisionBox())
    ) return true;

    const firstColumn = Math.floor(candidate.left / TILE);
    const lastColumn = Math.ceil(candidate.right / TILE) - 1;
    const firstRow = Math.floor(candidate.top / TILE);
    const lastRow = Math.ceil(candidate.bottom / TILE) - 1;
    for (let row = firstRow; row <= lastRow; row++) {
      for (let column = firstColumn; column <= lastColumn; column++) {
        const tile = map.grid[row]?.[column];
        if (tile === undefined || tile === 1 || tile === 4) return true;
      }
    }

    if (this.isMapDecorationBlocking(state.currentMap, candidate)) return true;

    for (const other of this.getRuntimeCharacters(state.currentMap)) {
      if (other.id === character.id) continue;
      if (other.targetTileX === Math.round(px / TILE) && other.targetTileY === Math.round(py / TILE)) {
        return true;
      }
      if (this.getCharacterCollisionBoxes(other).some(box => this.boxesOverlap(candidate, box))) {
        return true;
      }
    }
    return false;
  }

  private isValidWanderTile(character: RuntimeCharacter, x: number, y: number): boolean {
    const { state, maps } = this.dependencies;
    const map = maps[state.currentMap];
    const radius = character.definition.wanderRadius ?? 2;
    if (
      !map
      || x < 0 || y < 0 || x >= COLS || y >= ROWS
      || Math.abs(x - character.originX) > radius
      || Math.abs(y - character.originY) > radius
      || !this.isWalkableTile(map, x, y)
    ) return false;
    return !this.isNpcPositionBlocked(character, x * TILE, y * TILE);
  }

  private getSafeSpawnTiles(character: RuntimeCharacter): Array<[number, number]> {
    const { state, maps } = this.dependencies;
    const map = maps[state.currentMap];
    if (!map) return [];
    const radius = character.definition.spawnRadius
      ?? character.definition.wanderRadius
      ?? 2;
    const playerTileX = Math.floor((state.player.x + state.player.w / 2) / TILE);
    const playerTileY = Math.floor((state.player.y + state.player.h / 2) / TILE);
    const candidates: Array<[number, number]> = [];

    for (let y = character.originY - radius; y <= character.originY + radius; y++) {
      for (let x = character.originX - radius; x <= character.originX + radius; x++) {
        if (
          Math.abs(x - character.originX) > radius
          || Math.abs(y - character.originY) > radius
          || !this.isWalkableTile(map, x, y)
          || map.portals.some(portal =>
            Math.abs(x - portal.x) + Math.abs(y - portal.y) <= 1
          )
          || Math.abs(x - playerTileX) + Math.abs(y - playerTileY) <= 1
          || this.isNpcPositionBlocked(character, x * TILE, y * TILE)
        ) continue;
        candidates.push([x, y]);
      }
    }
    return candidates;
  }

  private isWalkableTile(map: ExplorationMap, x: number, y: number): boolean {
    const tile = map.grid[y]?.[x];
    return tile !== undefined
      && tile !== 1 && tile !== 4
      && !this.isMapDecorationTileBlocked(map.theme, x, y)
      && !map.portals.some(portal => portal.x === x && portal.y === y);
  }

  private randomDirection(): Direction {
    const directions: Direction[] = ['up', 'down', 'left', 'right'];
    return directions[Math.floor(Math.random() * directions.length)];
  }

  private randomInitialPauseTimer(): number {
    return 15 + Math.floor(Math.random() * 146);
  }

  private randomPauseTimer(): number {
    return 120 + Math.floor(Math.random() * 141);
  }

  private updateWanderingCharacters(): void {
    const { state } = this.dependencies;
    if (state.mode !== 'explore' || this.transitioning) return;
    const directions: Direction[] = ['up', 'down', 'left', 'right'];
    const offsets: Record<Direction, { x: number; y: number }> = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    for (const character of this.getRuntimeCharacters(state.currentMap)) {
      if (!character.definition.wanders) continue;
      if (character.moving) {
        const offset = offsets[character.dir];
        const nextX = character.px + offset.x * 0.9;
        const nextY = character.py + offset.y * 0.9;
        if (!this.isNpcPositionBlocked(character, nextX, nextY)) {
          character.px = nextX;
          character.py = nextY;
          character.stepTimer++;
          if (character.stepTimer >= 8) {
            character.frame = (character.frame + 1) % 4;
            character.stepTimer = 0;
          }
        } else {
          character.frame = 0;
          character.stepTimer = 0;
        }

        if (
          character.targetTileX !== null
          && character.targetTileY !== null
          && Math.abs(character.px - character.targetTileX * TILE) < 0.9
          && Math.abs(character.py - character.targetTileY * TILE) < 0.9
        ) {
          character.px = character.targetTileX * TILE;
          character.py = character.targetTileY * TILE;
          character.tileX = character.targetTileX;
          character.tileY = character.targetTileY;
          character.targetTileX = null;
          character.targetTileY = null;
          character.moving = false;
          character.frame = 0;
          character.stepTimer = 0;
          character.pauseTimer = this.randomPauseTimer();
        }
        continue;
      }

      character.frame = 0;
      if (character.pauseTimer > 0) {
        character.pauseTimer--;
        continue;
      }

      character.dir = directions[Math.floor(Math.random() * directions.length)];
      if (Math.random() < 0.2) {
        character.pauseTimer = this.randomPauseTimer();
        continue;
      }
      const offset = offsets[character.dir];
      const targetX = character.tileX + offset.x;
      const targetY = character.tileY + offset.y;
      if (this.isValidWanderTile(character, targetX, targetY)) {
        character.targetTileX = targetX;
        character.targetTileY = targetY;
        character.moving = true;
        character.stepTimer = 0;
      } else {
        character.pauseTimer = this.randomPauseTimer();
      }
    }
  }

  private turnCharacterToPlayer(definition: CharacterDefinition): void {
    const runtime = this.runtimeCharacters.get(definition.id);
    if (!runtime) return;
    const player = this.dependencies.state.player;
    const centers = definition.interaction?.type === 'boss'
      ? [
          { x: (definition.x - 1) * TILE + TILE / 2, y: definition.y * TILE + TILE / 2 },
          { x: definition.x * TILE + TILE / 2, y: definition.y * TILE + TILE / 2 },
          { x: (definition.x + 1) * TILE + TILE / 2, y: definition.y * TILE + TILE / 2 }
        ]
      : [{ x: runtime.px + TILE / 2, y: runtime.py + TILE / 2 }];
    const playerX = player.x + player.w / 2;
    const playerY = player.y + player.h / 2;
    const center = centers.reduce((nearest, current) =>
      Math.hypot(playerX - current.x, playerY - current.y)
        < Math.hypot(playerX - nearest.x, playerY - nearest.y)
        ? current
        : nearest
    );
    const dx = playerX - center.x;
    const dy = playerY - center.y;
    runtime.dir = Math.abs(dx) > Math.abs(dy)
      ? (dx < 0 ? 'left' : 'right')
      : (dy < 0 ? 'up' : 'down');
    runtime.frame = 0;
  }

  private interactWithCharacter(character: CharacterDefinition, cast: CastInfo): void {
    const { state } = this.dependencies;
    const interaction = character.interaction;

    if (interaction?.type === 'contract') {
      this.dependencies.talkToGuide();
    } else if (interaction?.type === 'burrito') {
      if (!state.hasBurrito) {
        this.dependencies.sound.success();
        state.hasBurrito = true;
        this.dependencies.syncCharacterUI();
        this.dependencies.updateHUD();
        this.dependencies.save();
        this.dependencies.startDialogue(getDialogueById(character.dialogueId, cast, { stage: 'first' }));
      } else {
        const stage = state.burritoActive ? 'active' : 'hasBurrito';
        this.dependencies.startDialogue(getDialogueById(character.dialogueId, cast, { stage }));
      }
    } else if (interaction?.type === 'healing') {
      this.dependencies.sound.heal();
      state.player.hp = state.player.maxHp;
      this.dependencies.updateHUD();
      this.dependencies.startDialogue(
        getDialogueById(character.dialogueId, cast, { staffName: character.name })
      );
    } else if (interaction?.type === 'select') {
      this.dependencies.sound.select();
      this.dependencies.startDialogue(getDialogueById(character.dialogueId, cast));
    } else if (interaction?.type === 'minigame') {
      if (character.dialogueId !== 'mission-intro') {
        throw new Error(`Minigame character "${character.id}" must use the mission-intro dialogue.`);
      }
      this.dependencies.startMinigame(
        interaction.area,
        interaction.missionNumber,
        character.dialogueId
      );
    } else if (interaction?.type === 'boss') {
      const progress = state.progress[interaction.area];
      const bossData = getBossData(interaction.area, cast);
      if (progress.boss) {
        this.dependencies.startDialogue(
          getDialogueById('boss-defeated', cast, { bossName: bossData.name })
        );
      } else if (!progress.m1 || !progress.m2) {
        this.dependencies.startDialogue(
          getDialogueById(character.dialogueId, cast, { area: interaction.area })
        );
      } else {
        this.dependencies.startDialogue(bossData.intro, () => {
          this.dependencies.startBattle(interaction.area);
        }, { endMode: 'battle' });
      }
    } else {
      this.dependencies.startDialogue(getDialogueById(character.dialogueId, cast));
    }
  }

  private shouldPlayEncounterAlert(character: CharacterDefinition): boolean {
    const interaction = character.interaction;
    if (interaction?.type === 'minigame') {
      const progress = this.dependencies.state.progress[interaction.area];
      return !progress[interaction.missionNumber === 1 ? 'm1' : 'm2'];
    }
    if (interaction?.type === 'boss') {
      const progress = this.dependencies.state.progress[interaction.area];
      return progress.m1 && progress.m2 && !progress.boss;
    }
    return false;
  }

  private startEncounterAlert(character: CharacterDefinition, cast: CastInfo): void {
    const runtime = this.runtimeCharacters.get(character.id);
    if (!runtime) throw new Error(`Missing runtime character "${character.id}" for encounter alert.`);

    const { state } = this.dependencies;
    const durationMs = 550;
    this.encounterAlerting = true;
    this.encounterAlertContinuation = () => this.interactWithCharacter(character, cast);
    state.exclamationEmote = {
      x: runtime.px + TILE / 2,
      y: runtime.py + TILE,
      elapsedMs: 0,
      durationMs
    };
    this.dependencies.sound.playEncounterAlert();
    this.encounterAlertTimeout = window.setTimeout(() => {
      this.encounterAlertTimeout = null;
      const continuation = this.encounterAlertContinuation;
      const shouldContinue = state.mode === 'explore';
      this.cancelEncounterAlert();
      if (shouldContinue) continuation?.();
    }, durationMs);
  }

  public cancelEncounterAlert(): void {
    if (this.encounterAlertTimeout !== null) {
      window.clearTimeout(this.encounterAlertTimeout);
      this.encounterAlertTimeout = null;
    }
    this.encounterAlerting = false;
    this.encounterAlertContinuation = null;
    this.dependencies.state.exclamationEmote = null;
  }

  public updatePlayer(baseSpeed: number): void {
    const { state, keys } = this.dependencies;
    if (this.showerPromptCooldown > 0) this.showerPromptCooldown--;
    if (state.mode !== 'explore') {
      this.cancelEncounterAlert();
      return;
    }
    if (this.transitioning) return;
    this.updateWanderingCharacters();
    if (this.encounterAlerting) return;

    const currentSpeed = state.burritoActive ? baseSpeed * 1.1 : baseSpeed;
    let dx = 0, dy = 0;
    if (keys.up) { dy = -currentSpeed; state.player.dir = 'up'; }
    else if (keys.down) { dy = currentSpeed; state.player.dir = 'down'; }
    else if (keys.left) { dx = -currentSpeed; state.player.dir = 'left'; }
    else if (keys.right) { dx = currentSpeed; state.player.dir = 'right'; }

    if (dy > 0) {
      const map = this.dependencies.maps[state.currentMap];
      const playerColumn = Math.floor((state.player.x + state.player.w / 2) / TILE);
      const playerRow = Math.floor((state.player.y + state.player.h / 2) / TILE);
      const bottomPortal = map?.portals.find(portal =>
        portal.y === ROWS - 1
        && portal.x === playerColumn
        && playerRow === ROWS - 2
      );
      if (bottomPortal) {
        this.activatePortal(bottomPortal);
        return;
      }
    }

    if (dx !== 0 || dy !== 0) {
      const previousX = state.player.x;
      const previousY = state.player.y;
      const nx = state.player.x + dx;
      const ny = state.player.y + dy;
      if (!this.isSolidAt(nx, state.player.y)) state.player.x = nx;
      if (!this.isSolidAt(state.player.x, ny)) state.player.y = ny;

      const moved = state.player.x !== previousX || state.player.y !== previousY;
      if (moved) {
        if (state.player.stepTimer === 0) {
          state.player.frame = 1;
          state.player.stepTimer = 1;
        } else if (state.player.stepTimer >= 8) {
          state.player.frame = (state.player.frame + 1) % 4;
          state.player.stepTimer = 1;
        } else {
          state.player.stepTimer++;
        }
        if (state.currentMap === 'house') {
          const previousArea = this.getHouseAreaLabel(previousX, state.player.w);
          const currentArea = this.getHouseAreaLabel(state.player.x, state.player.w);
          const playerRow = Math.floor((state.player.y + state.player.h / 2) / TILE);
          if (previousArea !== currentArea && playerRow === 5) {
            this.dependencies.showAreaBanner(currentArea);
          }
        }
      } else {
        state.player.frame = state.player.frame === 1 ? 2 : 0;
        state.player.stepTimer = 0;
      }

      const map = this.dependencies.maps[state.currentMap];
      if (!map) return;
      const playerColumn = Math.floor((state.player.x + state.player.w / 2) / TILE);
      const playerRow = Math.floor((state.player.y + state.player.h / 2) / TILE);
      for (const portal of map.portals) {
        if (portal.x === playerColumn && portal.y === playerRow) {
          this.activatePortal(portal);
          break;
        }
      }
    } else {
      state.player.frame = state.player.frame === 1 ? 2 : 0;
      state.player.stepTimer = 0;
    }
  }

  private activatePortal(portal: ExplorationPortal): void {
    const { state, keys } = this.dependencies;
    if (portal.requiresShower && !state.showered) {
      if (this.showerPromptCooldown === 0) {
        this.showerPromptCooldown = 60;
        this.dependencies.sound.error();
        keys.down = false;
        this.dependencies.startDialogue(getShowerPromptDialogue(this.dependencies.getCast()));
      }
      return;
    }
    this.changeMap(portal.to, portal.tx, portal.ty, portal.dir as Direction);
  }

  private schedule(callback: () => void, delay: number): void {
    let timeout = 0;
    timeout = window.setTimeout(() => {
      this.timeouts.delete(timeout);
      callback();
    }, delay);
    this.timeouts.add(timeout);
  }

  private getHouseAreaLabel(playerX: number, playerWidth: number): 'QUARTO' | 'BANHEIRO' {
    const centerColumn = Math.floor((playerX + playerWidth / 2) / TILE);
    return centerColumn >= 9 ? 'BANHEIRO' : 'QUARTO';
  }
}
