import { CANVAS_HEIGHT, CANVAS_RENDER_SCALE, CANVAS_WIDTH, COLS, MAP_SPRITE_SIZE, ROWS, TILE } from '../constants/game';
import type { Direction, ExclamationEmote, RenderedCharacter } from '../types/game';
import { getCharactersForMap } from '../data/characters';
import { getMapDecorationsForMap } from '../data/labDecorations';
import { drawMapCharacter } from './CharacterRenderer';
import { SceneryRenderer } from './SceneryRenderer';
import { TileRenderer, type DoorOrientation } from './TileRenderer';
import { WorkplaceRenderer } from './WorkplaceRenderer';

interface MapRenderMap {
  theme: string;
  grid: number[][];
  portals: Array<{ x: number; y: number }>;
}

interface DoorGroup {
  x: number;
  y: number;
  columns: number;
  rows: number;
}

function getDoorGroups(grid: number[][]): DoorGroup[] {
  const visited = grid.map(row => row.map(() => false));
  const groups: DoorGroup[] = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] !== 4 || visited[y][x]) continue;

      let columns = 1;
      while (x + columns < grid[y].length && grid[y][x + columns] === 4 && !visited[y][x + columns]) {
        columns++;
      }

      let rows = 1;
      while (y + rows < grid.length && grid[y + rows][x] === 4 && !visited[y + rows][x]) {
        rows++;
      }

      const horizontal = columns >= rows;
      const groupColumns = horizontal ? columns : 1;
      const groupRows = horizontal ? 1 : rows;
      groups.push({ x, y, columns: groupColumns, rows: groupRows });

      for (let row = y; row < y + groupRows; row++) {
        for (let column = x; column < x + groupColumns; column++) {
          visited[row][column] = true;
        }
      }
    }
  }

  return groups;
}

function getDoorOrientation(map: MapRenderMap, x: number, y: number): DoorOrientation {
  if (map.theme === 'street') return 'front';
  const portal = map.portals.find(candidate => candidate.x === x && candidate.y === y);
  if (!portal) return 'front';
  if (portal.y === ROWS - 1) return 'bottom';
  if (portal.x === 0) return 'left';
  if (portal.x === COLS - 1) return 'right';
  return 'front';
}

interface MapRenderPlayer {
  x: number;
  y: number;
  w: number;
  h: number;
  dir: Direction;
  frame: number;
}

interface MapRenderInput {
  mapId: string;
  map: MapRenderMap;
  player: MapRenderPlayer;
  cast: { heroKey: string; guideKey: string };
  animTick: number;
  renderedCharacters: RenderedCharacter[];
  exclamationEmote: ExclamationEmote | null;
}

export class MapRenderer {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly tileRenderer: TileRenderer;
  private readonly sceneryRenderer: SceneryRenderer;
  private readonly workplaceRenderer: WorkplaceRenderer;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
    this.tileRenderer = new TileRenderer(ctx);
    this.sceneryRenderer = new SceneryRenderer(ctx);
    this.workplaceRenderer = new WorkplaceRenderer(ctx);
  }

  renderGame(input: MapRenderInput): void {
    const {
      mapId,
      map,
      player,
      cast,
      animTick,
      renderedCharacters,
      exclamationEmote
    } = input;
    this.ctx.setTransform(CANVAS_RENDER_SCALE, 0, 0, CANVAS_RENDER_SCALE, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    const decorations = getMapDecorationsForMap(mapId);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        this.tileRenderer.drawTile(
          c,
          r,
          map.grid[r][c],
          map.theme,
          animTick,
          getDoorOrientation(map, c, r)
        );
      }
    }

    decorations.forEach(item => {
      if (item.kind !== 'tile' || item.tileCode === undefined) return;
      const width = item.w ?? 1;
      const height = item.h ?? 1;
      for (let row = 0; row < height; row++) {
        for (let column = 0; column < width; column++) {
          this.tileRenderer.drawTile(
            item.x + column,
            item.y + row,
            item.tileCode,
            map.theme,
            animTick
          );
        }
      }
    });

    getDoorGroups(map.grid).forEach(group => {
      const orientation = getDoorOrientation(map, group.x, group.y);
      if (orientation === 'left' || orientation === 'right') {
        this.tileRenderer.drawSideOpening(
          group.x * TILE,
          group.y * TILE,
          group.columns * TILE,
          group.rows * TILE,
          orientation,
          map.theme
        );
      } else if (
        orientation === 'front'
        && (group.columns > 1 || group.rows > 1)
      ) {
        this.tileRenderer.drawWideDoor(
          group.x * TILE,
          group.y * TILE,
          group.columns * TILE,
          group.rows * TILE
        );
      }
    });

    if (map.theme === 'house') {
      this.tileRenderer.drawPartitionOpening(8 * TILE, 5 * TILE, TILE, 2 * TILE, map.theme);
    }

    if (map.theme !== 'street') {
      map.portals.forEach(portal => {
        if (portal.y === ROWS - 1) {
          this.tileRenderer.drawTransitionMat(portal.x, ROWS - 2, 'bottom', map.theme);
        } else if (portal.x === 0) {
          this.tileRenderer.drawTransitionMat(1, portal.y, 'left', map.theme);
        } else if (portal.x === COLS - 1) {
          this.tileRenderer.drawTransitionMat(COLS - 2, portal.y, 'right', map.theme);
        }
      });
      this.tileRenderer.drawInteriorBottomEdge();
    }

    decorations.forEach(item => {
      if (item.kind === 'scenery' && item.sceneId) {
        this.sceneryRenderer.drawSceneDecoration(item.sceneId, item.x, item.y);
      }
    });
    this.workplaceRenderer.drawWallDecorations(mapId, animTick);

    const renderList: Array<{ y: number; draw: () => void }> =
      this.workplaceRenderer.getDepthItems(mapId, animTick);
    const renderedCharactersById = new Map(
      renderedCharacters.map(character => [character.id, character])
    );

    getCharactersForMap(mapId).forEach(character => {
      const rendered = renderedCharactersById.get(character.id);
      const px = rendered?.px ?? character.x * TILE;
      const py = rendered?.py ?? character.y * TILE;
      const interaction = character.interaction;
      if (interaction?.type === 'boss') {
        renderList.push({
          y: py + TILE,
          draw: () => {
            const direction = rendered?.dir ?? 'down';
            const frame = rendered?.frame ?? 0;
            drawMapCharacter(this.ctx, px - 16, py + TILE, character.spriteKey, direction, frame);
            drawMapCharacter(this.ctx, px + 48, py + TILE, character.spriteKey2 ?? 'npc', direction, frame);
          }
        });
        return;
      }

      const spriteKey = interaction?.type === 'contract' ? cast.guideKey : character.spriteKey;
      renderList.push({
        y: py + TILE,
        draw: () => {
          drawMapCharacter(
            this.ctx,
            px + TILE / 2,
            py + TILE,
            spriteKey,
            rendered?.dir ?? character.initialDir ?? 'down',
            rendered?.frame ?? 0
          );
        }
      });
    });

    // Jogador dinâmico (Bryan ou Helena)
    renderList.push({
      y: player.y + player.h,
      draw: () => drawMapCharacter(
        this.ctx,
        player.x + player.w / 2,
        player.y + player.h,
        cast.heroKey,
        player.dir,
        player.frame
      )
    });

    renderList.sort((a, b) => a.y - b.y);
    renderList.forEach(item => item.draw());
    if (exclamationEmote) this.drawExclamationEmote(exclamationEmote);
  }

  private drawExclamationEmote(emote: ExclamationEmote): void {
    const pop = emote.elapsedMs < 120
      ? Math.round((Math.sin((emote.elapsedMs / 120) * Math.PI) * 6) / 2) * 2
      : 0;
    const spriteTop = emote.y - MAP_SPRITE_SIZE;
    const left = Math.round((emote.x - 12) / 2) * 2;
    const top = Math.max(4, Math.floor((spriteTop - 22 - pop) / 2) * 2);

    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(left + 4, top, 16, 2);
    this.ctx.fillRect(left + 2, top + 2, 20, 2);
    this.ctx.fillRect(left, top + 4, 24, 10);
    this.ctx.fillRect(left + 2, top + 14, 20, 2);
    this.ctx.fillRect(left + 4, top + 16, 16, 2);
    this.ctx.fillRect(left + 8, top + 16, 8, 2);
    this.ctx.fillRect(left + 10, top + 18, 4, 2);

    this.ctx.fillStyle = '#d8d8c8';
    this.ctx.fillRect(left + 6, top + 2, 12, 2);
    this.ctx.fillRect(left + 4, top + 4, 16, 2);
    this.ctx.fillStyle = '#f8f8f0';
    this.ctx.fillRect(left + 4, top + 6, 16, 8);
    this.ctx.fillRect(left + 6, top + 14, 12, 2);
    this.ctx.fillRect(left + 10, top + 16, 4, 2);
    this.ctx.fillRect(left + 12, top + 18, 2, 2);
    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(left + 10, top + 6, 4, 6);
    this.ctx.fillRect(left + 10, top + 14, 4, 2);
    this.ctx.restore();
  }
}
