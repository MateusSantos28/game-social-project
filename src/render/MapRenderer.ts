import { CANVAS_HEIGHT, CANVAS_RENDER_SCALE, CANVAS_WIDTH, COLS, ROWS, TILE } from '../constants/game';
import type { Direction, ProgressState, RenderedCharacter } from '../types/game';
import { getCharactersForMap } from '../data/characters';
import { getLabDecorationsForMap } from '../data/labDecorations';
import type { WorkplacePropId } from '../types/game';
import { drawMapCharacter } from './CharacterRenderer';
import { SceneryRenderer } from './SceneryRenderer';
import { TileRenderer } from './TileRenderer';
import { WorkplaceRenderer } from './WorkplaceRenderer';

interface MapRenderEntity {
  id?: string;
  type: string;
  x: number;
  y: number;
  area?: string;
  char?: string;
  char2?: string;
  mNum?: number;
  propId?: WorkplacePropId;
  w?: number;
  h?: number;
}

interface MapRenderLabel {
  text: string;
  x: number;
  y: number;
  color?: string;
  bg?: string;
}

interface MapRenderMap {
  theme: string;
  grid: number[][];
  entities: MapRenderEntity[];
  labels?: MapRenderLabel[];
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

interface MapRenderPlayer {
  x: number;
  y: number;
  w: number;
  h: number;
  dir: Direction;
  frame: number;
}

interface MapRenderProgress {
  m1: boolean;
  m2: boolean;
  boss: boolean;
}

interface MapRenderInput {
  mapId: string;
  map: MapRenderMap;
  player: MapRenderPlayer;
  cast: { heroKey: string; guideKey: string; guideUpper: string };
  progress: ProgressState;
  contractSigned: boolean;
  hasBurrito: boolean;
  animTick: number;
  countBadges: () => number;
  renderedCharacters: RenderedCharacter[];
}

function getCourseAreaProgress(progress: ProgressState, area?: string): MapRenderProgress | undefined {
  if (area === 'dev' || area === 'manut' || area === 'adm' || area === 'redes') {
    return progress[area];
  }
  return undefined;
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
      progress,
      contractSigned,
      hasBurrito,
      animTick,
      countBadges,
      renderedCharacters
    } = input;
    this.ctx.setTransform(CANVAS_RENDER_SCALE, 0, 0, CANVAS_RENDER_SCALE, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        this.tileRenderer.drawTile(c, r, map.grid[r][c], map.theme, animTick);
      }
    }

    getDoorGroups(map.grid)
      .filter(group => group.columns > 1 || group.rows > 1)
      .forEach(group => this.tileRenderer.drawWideDoor(
        group.x * TILE,
        group.y * TILE,
        group.columns * TILE,
        group.rows * TILE
      ));

    if (map.theme === 'house') {
      this.sceneryRenderer.drawHouseDecorations();
    } else if (map.theme === 'street') {
      this.sceneryRenderer.drawStreetFacade();
      this.sceneryRenderer.drawStreetDecor();
    } else if (['courtyard', 'corridor', 'corridor2f', 'cafeteria'].includes(map.theme)) {
      this.sceneryRenderer.drawSchoolInteriorProps(map.theme);
    } else if (['dev', 'manut', 'adm', 'redes'].includes(map.theme)) {
      this.workplaceRenderer.drawWallDecorations(mapId, animTick);
    }

    const renderList: Array<{ y: number; draw: () => void }> =
      this.workplaceRenderer.getDepthItems(mapId, animTick);
    getLabDecorationsForMap(mapId)
      .filter(item => item.kind === 'doom-pc')
      .forEach(item => renderList.push({
        y: (item.y + 1) * TILE,
        draw: () => this.drawFloatingTag(
          item.x * TILE + 16,
          item.y * TILE - 4,
          '🖥️ DOOM.EXE',
          '#991b1b',
          '#fde047'
        )
      }));
    const renderedCharactersById = new Map(
      renderedCharacters.map(character => [character.id, character])
    );

    map.entities.forEach(ent => {
      if (ent.type === 'sign' || ent.type === 'poster' || ent.type === 'shower') return;
      if (ent.type === 'prop') {
        const propId = ent.propId;
        if (!propId) throw new Error(`Map prop "${ent.id ?? 'unknown'}" is missing its prop ID.`);
        const width = (ent.w ?? 1) * TILE;
        const height = (ent.h ?? 1) * TILE;
        renderList.push({
          y: (ent.y + (ent.h ?? 1)) * TILE,
          draw: () => this.workplaceRenderer.drawProp(
            propId,
            ent.x * TILE,
            ent.y * TILE,
            width,
            height,
            animTick
          )
        });
        return;
      }
      if (ent.type === 'doom_pc') {
        renderList.push({
          y: ent.y * TILE + TILE,
          draw: () => {
            this.workplaceRenderer.drawDoomComputer(ent.x * TILE, ent.y * TILE, animTick);
            this.drawFloatingTag(ent.x * TILE + 16, ent.y * TILE - 4, '🖥️ DOOM.EXE', '#991b1b', '#fde047');
          }
        });
        return;
      }
      if (ent.type === 'sofa') {
        renderList.push({
          y: ent.y * TILE + 28,
          draw: () => this.sceneryRenderer.drawPixelSofa(ent.x * TILE, ent.y * TILE)
        });
      }
    });

    getCharactersForMap(mapId).forEach(character => {
      const rendered = renderedCharactersById.get(character.id);
      const px = rendered?.px ?? character.x * TILE;
      const py = rendered?.py ?? character.y * TILE;
      const ex = character.x * TILE;
      const ey = character.y * TILE;
      const interaction = character.interaction;
      if (interaction?.type === 'boss') {
        renderList.push({
          y: py + TILE,
          draw: () => {
            drawMapCharacter(this.ctx, ex - 16, ey + TILE, character.spriteKey, 'down', 0);
            drawMapCharacter(this.ctx, ex + 48, ey + TILE, character.spriteKey2 ?? 'npc', 'down', 0);
            const prog = getCourseAreaProgress(progress, interaction.area);
            if (!prog) return;
            const tag = prog.boss ? '★ VENCIDOS' : (prog.m1 && prog.m2) ? '⚔️ DESAFIAR!' : '🔒 FAÇA 2 MISSÕES';
            this.drawFloatingTag(ex + 16, ey - 32, tag, prog.boss ? '#16a34a' : (prog.m1 && prog.m2) ? '#dc2626' : '#475569');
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
          if (interaction?.type === 'contract') {
            const allDone = countBadges() === 4 && !contractSigned;
            this.drawFloatingTag(px + 16, py - 30, allDone ? '★ CONTRATO!' : cast.guideUpper, allDone ? '#ca8a04' : '#2563eb');
          } else if (interaction?.type === 'minigame') {
            const areaProgress = getCourseAreaProgress(progress, interaction.area);
            const done = interaction.missionNumber === 1
              ? areaProgress?.m1 ?? false
              : areaProgress?.m2 ?? false;
            this.drawFloatingTag(
              px + 16,
              py - 30,
              done ? `✓ M${interaction.missionNumber}` : `! MISSÃO ${interaction.missionNumber}`,
              done ? '#15803d' : '#2563eb'
            );
          } else if (interaction?.type === 'burrito') {
            this.drawFloatingTag(px + 16, py - 30, hasBurrito ? '🌯 DAVID' : '🌯 BURRITO GRÁTIS!', '#ea580c');
          } else if (interaction?.type === 'healing') {
            this.drawFloatingTag(px + 16, py - 30, '🍲 MERENDA', '#16a34a');
          }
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

    if (map.labels) {
      map.labels.forEach(lbl => {
        this.drawFloatingTag(lbl.x * TILE + 16, lbl.y * TILE, lbl.text, lbl.bg || '#0f172a', lbl.color);
      });
    }
  }

  drawFloatingTag(cx: number, cy: number, text: string, bg = '#0f172a', color = '#fff'): void {
    this.ctx.save();
    this.ctx.font = '6px "Press Start 2P"';
    const width = Math.ceil((this.ctx.measureText(text).width + 12) / 2) * 2;
    const height = 12;
    const left = Math.floor((cx - width / 2) / 2) * 2;
    const top = Math.floor((cy - 8) / 2) * 2;

    this.fillSteppedTag(left + 2, top + 2, width, height, '#0f101a');
    this.fillSteppedTag(left, top, width, height, '#181824');
    this.fillSteppedTag(left + 2, top + 2, width - 4, height - 4, bg);
    this.ctx.fillStyle = '#dbeafe';
    this.ctx.fillRect(left + 4, top + 2, width - 8, 2);
    this.ctx.fillStyle = color;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, left + width / 2, top + height / 2);
    this.ctx.restore();
  }

  private fillSteppedTag(x: number, y: number, width: number, height: number, color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x + 2, y, width - 4, 2);
    this.ctx.fillRect(x, y + 2, width, height - 4);
    this.ctx.fillRect(x + 2, y + height - 2, width - 4, 2);
  }

}
