import { TILE } from '../constants/game';
import { getLabDecorationsForMap } from '../data/labDecorations';
import type { LabDecorationItem, WorkplacePropId } from '../types/game';

type DeskStyle = 'dev' | 'manut' | 'adm' | 'redes';
type MonitorStyle = 'code' | 'spreadsheet' | 'hardware' | 'deploy' | 'noc';
type ShelfStyle = 'components' | 'steel' | 'bookshelf';
type WallBoardStyle = 'algorithms' | 'kanban' | 'metrics' | 'scrum' | 'menu' | 'reading-rules' | 'snacks' | 'bunting';

export interface WorkplaceRenderItem {
  y: number;
  draw: () => void;
}

function drawPixelBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string,
  outline = '#181824'
): void {
  const left = Math.floor(x / 2) * 2;
  const top = Math.floor(y / 2) * 2;
  const right = Math.ceil((x + width) / 2) * 2;
  const bottom = Math.ceil((y + height) / 2) * 2;
  ctx.fillStyle = outline;
  ctx.fillRect(left, top, right - left, bottom - top);
  ctx.fillStyle = fill;
  ctx.fillRect(left + 2, top + 2, Math.max(0, right - left - 4), Math.max(0, bottom - top - 4));
}

function drawHardShadow(ctx: CanvasRenderingContext2D, x: number, y: number, width: number): void {
  ctx.fillStyle = '#181824';
  ctx.fillRect(x + 2, y, Math.max(0, width - 4), 4);
}

function drawComputerStation(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  style: DeskStyle,
  animTick: number,
  doom = false
): void {
  const surfaces: Record<DeskStyle, string> = {
    dev: '#788994',
    manut: '#347c9b',
    adm: '#84939a',
    redes: '#738995'
  };
  const screen = doom
    ? (animTick % 20 < 10 ? '#dc2626' : '#f97316')
    : style === 'adm'
      ? '#4ade80'
      : style === 'manut'
        ? '#38bdf8'
        : style === 'redes'
          ? '#22d3ee'
          : '#4ade80';

  drawHardShadow(ctx, x + 2, y + 28, TILE - 4);
  drawPixelBox(ctx, x + 8, y + 2, 16, 12, '#334155');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 10, y + 4, 12, 8);
  ctx.fillStyle = screen;
  ctx.fillRect(x + 12, y + 6, 8, 2);
  ctx.fillStyle = doom ? '#facc15' : '#cbd5e1';
  ctx.fillRect(x + 12, y + 9, 6, 2);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x + 14, y + 14, 4, 2);
  drawPixelBox(ctx, x + 2, y + 16, TILE - 4, 8, surfaces[style]);
  drawPixelBox(ctx, x + 10, y + 18, 12, 4, '#d6dce0');
  drawPixelBox(ctx, x + 4, y + 25, 6, 5, '#475569');
  ctx.fillStyle = doom ? '#4ade80' : '#94a3b8';
  ctx.fillRect(x + 6, y + 27, 2, 2);
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 25, y + 24, 3, 6);
}

export function drawMonitorSetup(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  style: MonitorStyle,
  animTick: number
): void {
  const color = style === 'spreadsheet'
    ? '#4ade80'
    : style === 'hardware'
      ? '#38bdf8'
      : style === 'noc'
        ? '#22d3ee'
        : style === 'deploy'
          ? '#c084fc'
          : (animTick % 24 < 12 ? '#4ade80' : '#38bdf8');
  drawPixelBox(ctx, x + 7, y + 2, 18, 13, '#334155');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 10, y + 5, 12, 7);
  ctx.fillStyle = color;
  ctx.fillRect(x + 12, y + 7, 8, 2);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(x + 14, y + 15, 4, 3);
}

export function drawWorkDesk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  style: DeskStyle,
  animTick: number
): void {
  drawComputerStation(ctx, x, y, style, animTick);
}

export function drawCabinetOrShelf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  style: ShelfStyle
): void {
  const body = style === 'components' ? '#475569' : '#89959a';
  drawHardShadow(ctx, x, y + height - 4, width);
  drawPixelBox(ctx, x + 2, y + 2, width - 4, height - 6, body);
  const shelfCount = Math.max(1, Math.floor(height / TILE));
  for (let shelf = 1; shelf < shelfCount; shelf++) {
    const shelfY = y + shelf * TILE;
    ctx.fillStyle = '#181824';
    ctx.fillRect(x + 5, shelfY, width - 10, 2);
  }
  if (style === 'components') {
    const colors = ['#22c55e', '#eab308', '#38bdf8'];
    colors.forEach((color, index) => {
      ctx.fillStyle = color;
      ctx.fillRect(x + 7 + index * 8, y + 8, 6, Math.max(6, height - 16));
    });
  } else if (style === 'bookshelf') {
    const colors = ['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#6d28d9'];
    const rows = Math.max(1, Math.floor(height / TILE));
    const booksPerRow = Math.max(1, Math.floor((width - 14) / 10));
    for (let row = 0; row < rows; row++) {
      for (let book = 0; book < booksPerRow; book++) {
        const bookX = x + 7 + book * 10;
        const bookY = y + row * TILE + 6;
        drawPixelBox(ctx, bookX, bookY, 8, 16, colors[(book + row) % colors.length]);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(bookX + 2, bookY + 4, 4, 2);
      }
    }
  } else {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x + 7, y + 8, Math.max(4, width / 2 - 9), Math.max(6, height - 16));
    ctx.fillRect(x + width / 2 + 2, y + 8, Math.max(4, width / 2 - 9), Math.max(6, height - 16));
  }
}

export function drawWallBoard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  style: WallBoardStyle
): void {
  if (style === 'bunting') {
    ctx.fillStyle = '#181824';
    ctx.fillRect(x + 6, y + 7, width - 12, 2);
    const colors = ['#dc2626', '#facc15', '#16a34a', '#2563eb'];
    const count = Math.max(2, Math.floor((width - 14) / 18));
    for (let flag = 0; flag < count; flag++) {
      const flagX = x + 8 + flag * Math.floor((width - 24) / count);
      const flagY = y + 9 + (flag % 2) * 2;
      drawPixelBox(ctx, flagX, flagY, 10, 10, colors[flag % colors.length]);
    }
    return;
  }

  const boardColor = style === 'menu'
    ? '#fef3c7'
    : style === 'reading-rules'
      ? '#e2e8f0'
      : style === 'snacks'
        ? '#fef9c3'
        : '#dce4e5';
  drawPixelBox(ctx, x + 2, y + 2, width - 4, height - 4, boardColor);
  const columns = 3;
  const gap = 6;
  const cardWidth = Math.max(12, Math.floor((width - 16 - gap * (columns - 1)) / columns));
  for (let column = 0; column < columns; column++) {
    const cardX = x + 8 + column * (cardWidth + gap);
    if (style === 'metrics') {
      const barHeight = 7 + column * 4;
      ctx.fillStyle = ['#2c6570', '#4b8d73', '#c56b4f'][column];
      ctx.fillRect(cardX, y + height - 8 - barHeight, cardWidth - 3, barHeight);
    } else {
      const cardColors = style === 'menu'
        ? ['#9a3412', '#b45309', '#166534']
        : style === 'snacks'
          ? ['#dc2626', '#f97316', '#15803d']
          : style === 'reading-rules'
            ? ['#1d4ed8', '#166534', '#a16207']
            : ['#2c6570', '#c56b4f', '#4b8d73'];
      ctx.fillStyle = cardColors[column];
      ctx.fillRect(cardX, y + 8, cardWidth - 3, 5);
      ctx.fillStyle = '#f8faf8';
      ctx.fillRect(cardX + 2, y + 17, Math.max(4, cardWidth - 8), 2);
    }
  }
}

export function drawServerRack(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  animTick: number
): void {
  drawHardShadow(ctx, x, y + height - 2, width);
  drawPixelBox(ctx, x, y, width, height, '#17232a');
  const units = Math.max(2, Math.floor((height - 8) / 12));
  for (let unit = 0; unit < units; unit++) {
    const unitY = y + 5 + unit * 12;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 4, unitY, width - 8, 7);
    ctx.fillStyle = (animTick + unit * 5) % 24 < 12 ? '#4ade80' : '#166534';
    ctx.fillRect(x + 7, unitY + 2, 2, 2);
    ctx.fillStyle = (animTick + unit * 7) % 30 < 15 ? '#facc15' : '#854d0e';
    ctx.fillRect(x + 12, unitY + 2, 2, 2);
  }
}

function drawWorkshopIsland(ctx: CanvasRenderingContext2D, x: number, y: number, width: number): void {
  drawHardShadow(ctx, x + 2, y + 29, width - 4);
  drawPixelBox(ctx, x + 2, y + 6, width - 4, 19, '#1d5260');
  ctx.fillStyle = '#347c7d';
  ctx.fillRect(x + 5, y + 9, width - 10, 12);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + 9, y + 12, 10, 6);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + 11, y + 14, 6, 2);
  ctx.fillStyle = '#c56b4f';
  ctx.fillRect(x + width - 25, y + 11, 12, 7);
  ctx.fillStyle = '#e2e8e8';
  ctx.fillRect(x + width - 23, y + 13, 8, 2);
}

function drawMeetingTable(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  variant?: string
): void {
  const palettes: Record<string, { outline: string; top: string; inset: string; detail: string }> = {
    restaurant: { outline: '#78350f', top: '#c56b4f', inset: '#f5e8d2', detail: '#9a3412' },
    cafeteria: { outline: '#334155', top: '#cbd5d1', inset: '#f8fafc', detail: '#15803d' },
    library: { outline: '#451a03', top: '#a65e48', inset: '#f5e8d2', detail: '#2c6570' }
  };
  const palette = palettes[variant ?? ''] ?? {
    outline: '#a65e48',
    top: '#d08b69',
    inset: '#f5e8d2',
    detail: '#2c6570'
  };
  drawHardShadow(ctx, x + 2, y + height - 3, width - 4);
  drawPixelBox(ctx, x + 2, y + 4, width - 4, height - 8, palette.top, palette.outline);
  ctx.fillStyle = palette.top;
  ctx.fillRect(x + 6, y + 8, width - 12, height - 16);
  drawPixelBox(ctx, x + 18, y + 12, 22, 12, palette.inset);
  ctx.fillStyle = palette.detail;
  ctx.fillRect(x + 22, y + 16, 14, 2);
  drawPixelBox(ctx, x + 52, y + 18, 22, 12, palette.inset);
  ctx.fillStyle = palette.detail;
  ctx.fillRect(x + 56, y + 22, 14, 2);
}

function drawMeetingChair(ctx: CanvasRenderingContext2D, x: number, y: number, variant?: string): void {
  const colors = variant === 'restaurant'
    ? { back: '#78350f', seat: '#c56b4f' }
    : variant === 'cafeteria'
      ? { back: '#166534', seat: '#cbd5d1' }
      : { back: '#2c6570', seat: '#c56b4f' };
  drawHardShadow(ctx, x + 5, y + 27, 22);
  drawPixelBox(ctx, x + 7, y + 5, 18, 8, colors.back);
  drawPixelBox(ctx, x + 7, y + 14, 18, 7, colors.seat);
  ctx.fillStyle = '#181824';
  ctx.fillRect(x + 9, y + 21, 2, 8);
  ctx.fillRect(x + 21, y + 21, 2, 8);
}

function drawNetworkBench(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  routerSide: boolean
): void {
  drawHardShadow(ctx, x + 2, y + 28, width - 4);
  drawPixelBox(ctx, x + 2, y + 12, width - 4, 12, '#526b76');
  ctx.fillStyle = '#8ca4aa';
  ctx.fillRect(x + 5, y + 14, width - 10, 2);
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 5, y + 24, 4, 6);
  ctx.fillRect(x + width - 9, y + 24, 4, 6);
  if (routerSide) {
    drawPixelBox(ctx, x + 8, y + 5, width - 16, 8, '#17232a');
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(x + 12, y + 8, 2, 2);
    ctx.fillRect(x + 18, y + 8, 2, 2);
    ctx.fillStyle = '#181824';
    ctx.fillRect(x + 10, y, 2, 7);
    ctx.fillRect(x + width - 12, y, 2, 7);
    return;
  }
  drawPixelBox(ctx, x + 6, y + 5, 12, 8, '#dbeafe');
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(x + 10, y + 8, 4, 2);
  drawPixelBox(ctx, x + width - 19, y + 4, 12, 10, '#d6a52a');
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 19, y + 17, 10, 2);
}

function drawPegboard(ctx: CanvasRenderingContext2D, x: number, y: number, width: number): void {
  drawPixelBox(ctx, x + 2, y + 2, width - 4, TILE - 4, '#715e4f');
  const tools = Math.min(5, Math.max(3, Math.floor(width / 28)));
  const spacing = Math.floor((width - 24) / tools);
  for (let index = 0; index < tools; index++) {
    ctx.fillStyle = ['#ef4444', '#38bdf8', '#facc15', '#cbd5e1', '#22c55e'][index];
    ctx.fillRect(x + 12 + index * spacing, y + 8, 4, 16);
  }
}

function drawNetworkConduits(ctx: CanvasRenderingContext2D, x: number, y: number, width: number): void {
  drawPixelBox(ctx, x + 2, y + 5, width - 4, 8, '#66777c');
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 6, y + 7, width - 12, 2);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + 6, y + 10, width - 12, 2);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + Math.floor(width * 2 / 3), y + 11, 2, TILE + 6);
  ctx.fillRect(x + width - 24, y + 11, 2, TILE - 5);
}

function drawSupportCounter(ctx: CanvasRenderingContext2D, x: number, y: number, width: number): void {
  drawHardShadow(ctx, x, y + 28, width);
  drawPixelBox(ctx, x + 2, y + 15, width - 4, 11, '#7b898d');
  ctx.fillStyle = '#d4dddd';
  ctx.fillRect(x + 4, y + 17, width - 8, 2);
  ctx.fillStyle = '#56646a';
  ctx.fillRect(x + 5, y + 26, 4, 4);
  ctx.fillRect(x + width - 9, y + 26, 4, 4);
}

function drawServiceCounter(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  variant: 'restaurant' | 'cafeteria'
): void {
  const palette = variant === 'restaurant'
    ? { body: '#9a3412', edge: '#78350f', top: '#d08b50', accent: '#facc15' }
    : { body: '#64747c', edge: '#334155', top: '#d5ddd9', accent: '#22c55e' };
  drawHardShadow(ctx, x + 2, y + 28, width - 4);
  drawPixelBox(ctx, x + 2, y + 10, width - 4, 18, palette.body, palette.edge);
  drawPixelBox(ctx, x, y + 5, width, 9, palette.top, palette.edge);
  ctx.fillStyle = palette.accent;
  for (let itemX = x + 8; itemX < x + width - 12; itemX += 26) {
    drawPixelBox(ctx, itemX, y + 7, 12, 5, variant === 'restaurant' ? '#f97316' : '#facc15');
    ctx.fillRect(itemX + 4, y + 9, 4, 2);
  }
  ctx.fillStyle = palette.edge;
  for (let panelX = x + 12; panelX < x + width - 8; panelX += 24) {
    ctx.fillRect(panelX, y + 18, 2, 8);
  }
}

function drawDisplayFreezer(ctx: CanvasRenderingContext2D, x: number, y: number, height: number): void {
  drawHardShadow(ctx, x + 4, y + height - 2, TILE - 8);
  drawPixelBox(ctx, x + 4, y + 2, TILE - 8, height - 4, '#aab6bd');
  drawPixelBox(ctx, x + 8, y + 8, TILE - 16, height - 22, '#164e63', '#181824');
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(x + 12, y + 12, TILE - 24, 2);
  ctx.fillRect(x + 12, y + 18, TILE - 24, 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 18, y + 10, 2, Math.max(4, height - 30));
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + TILE - 11, y + 12, 2, height - 28);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x + 6, y + height - 8, TILE - 12, 4);
}

function drawPottedCactus(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawHardShadow(ctx, x + 6, y + 28, 20);
  drawPixelBox(ctx, x + 7, y + 20, 18, 10, '#b45309', '#78350f');
  drawPixelBox(ctx, x + 13, y + 7, 6, 15, '#15803d');
  drawPixelBox(ctx, x + 7, y + 12, 6, 4, '#22c55e');
  drawPixelBox(ctx, x + 19, y + 10, 6, 4, '#22c55e');
  ctx.fillStyle = '#86efac';
  ctx.fillRect(x + 15, y + 9, 2, 8);
}

function drawPrinter(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawPixelBox(ctx, x + 5, y + 7, 22, 16, '#d7dede');
  ctx.fillStyle = '#7b898d';
  ctx.fillRect(x + 8, y + 9, 16, 5);
  ctx.fillStyle = '#f8faf8';
  ctx.fillRect(x + 10, y + 17, 12, 6);
}

function drawOpenComputerCase(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawHardShadow(ctx, x + 3, y + 27, 26);
  drawPixelBox(ctx, x + 3, y + 5, 26, 22, '#64747c');
  ctx.fillStyle = '#17232a';
  ctx.fillRect(x + 6, y + 8, 20, 15);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(x + 8, y + 10, 11, 10);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x + 10, y + 12, 5, 5);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 19, y + 11, 2, 9);
}

function drawCoffeeMachine(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawPixelBox(ctx, x + 8, y + 5, 16, 23, '#334155');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 11, y + 8, 10, 7);
  ctx.fillStyle = '#c56b4f';
  ctx.fillRect(x + 13, y + 10, 6, 2);
  drawPixelBox(ctx, x + 12, y + 21, 8, 5, '#f8fafc');
}

function drawDebugDuck(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawHardShadow(ctx, x + 6, y + 25, 20);
  drawPixelBox(ctx, x + 8, y + 9, 18, 15, '#facc15');
  ctx.fillStyle = '#181824';
  ctx.fillRect(x + 18, y + 12, 2, 2);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(x + 24, y + 15, 4, 2);
}

function drawToolPanel(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number): void {
  drawPegboard(ctx, x, y, width);
  const colors = ['#ef4444', '#38bdf8', '#facc15', '#cbd5e1'];
  colors.forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + 5 + index * 6, y + 7, 3, Math.max(8, height - 14));
  });
}

function drawPatchPanel(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  drawPixelBox(ctx, x + 2, y + 4, TILE - 4, TILE - 8, '#312e81');
  const colors = ['#ef4444', '#22c55e', '#38bdf8', '#facc15'];
  colors.forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + 6 + index * 5, y + 9, 3, 9);
  });
}

export class WorkplaceRenderer {
  constructor(private readonly ctx: CanvasRenderingContext2D) {}

  drawWallDecorations(mapId: string, animTick: number): void {
    getLabDecorationsForMap(mapId)
      .filter(item => item.layer === 'wall')
      .forEach(item => this.drawDecoration(item, animTick));
  }

  getDepthItems(mapId: string, animTick: number): WorkplaceRenderItem[] {
    return getLabDecorationsForMap(mapId)
      .filter(item => item.layer === 'floor')
      .map(item => ({
        y: (item.y + (item.h ?? 1)) * TILE,
        draw: () => this.drawDecoration(item, animTick)
      }));
  }

  drawDoomComputer(x: number, y: number, animTick: number): void {
    drawComputerStation(this.ctx, x, y, 'dev', animTick, true);
  }

  private drawDecoration(item: LabDecorationItem, animTick: number): void {
    const x = item.x * TILE;
    const y = item.y * TILE;
    const width = (item.w ?? 1) * TILE;
    const height = (item.h ?? 1) * TILE;
    switch (item.kind) {
      case 'wall-board':
        {
          const wallBoardStyles: WallBoardStyle[] = [
            'menu', 'reading-rules', 'snacks', 'bunting', 'metrics', 'algorithms', 'scrum'
          ];
          const wallBoardStyle = wallBoardStyles.find(style => style === item.variant) ?? 'kanban';
        drawWallBoard(
          this.ctx,
          x,
          y,
          width,
          height,
          wallBoardStyle
        );
        break;
        }
      case 'wall-panel':
        if (item.variant === 'fiber-utp') drawNetworkConduits(this.ctx, x, y, width);
        else drawPegboard(this.ctx, x, y, width);
        break;
      case 'workstation': {
        const style: DeskStyle = item.variant === 'spreadsheet' || item.variant === 'coordination'
          ? 'adm'
          : item.variant === 'manut'
            ? 'manut'
            : item.variant === 'redes'
              ? 'redes'
              : 'dev';
        drawComputerStation(this.ctx, x, y, style, animTick);
        break;
      }
      case 'teacher-desk':
        drawSupportCounter(this.ctx, x, y, width);
        drawComputerStation(this.ctx, x + Math.floor((width - TILE) / 2), y, 'dev', animTick);
        break;
      case 'workshop-island':
        drawWorkshopIsland(this.ctx, x, y, width);
        break;
      case 'workbench':
        drawSupportCounter(this.ctx, x, y, width);
        break;
      case 'shelf':
        drawCabinetOrShelf(
          this.ctx,
          x,
          y,
          width,
          height,
          item.variant === 'bookshelf' ? 'bookshelf' : item.variant === 'components' ? 'components' : 'steel'
        );
        break;
      case 'meeting-table':
        drawMeetingTable(this.ctx, x, y, width, height, item.variant);
        break;
      case 'meeting-chair':
        drawMeetingChair(this.ctx, x, y, item.variant);
        break;
      case 'service-counter':
        drawServiceCounter(
          this.ctx,
          x,
          y,
          width,
          item.variant === 'restaurant' ? 'restaurant' : 'cafeteria'
        );
        break;
      case 'display-freezer':
        drawDisplayFreezer(this.ctx, x, y, height);
        break;
      case 'potted-plant':
        drawPottedCactus(this.ctx, x, y);
        break;
      case 'printer':
        drawPrinter(this.ctx, x, y);
        break;
      case 'network-bench':
        drawNetworkBench(this.ctx, x, y, width, item.variant === 'routers');
        break;
      case 'interactive-prop':
        if (!item.propId) throw new Error(`Lab decoration "${item.id}" is missing its prop ID.`);
        this.drawProp(item.propId, x, y, width, height, animTick);
        break;
      case 'interaction':
        break;
      case 'doom-pc':
        this.drawDoomComputer(x, y, animTick);
        break;
    }
  }

  drawProp(
    propId: WorkplacePropId,
    x: number,
    y: number,
    width: number,
    height: number,
    animTick: number
  ): void {
    switch (propId) {
      case 'adm-coffee':
        drawCoffeeMachine(this.ctx, x, y);
        break;
      case 'adm-spreadsheet':
        drawComputerStation(this.ctx, x, y, 'adm', animTick);
        break;
      case 'adm-archive':
        drawCabinetOrShelf(this.ctx, x, y, width, height, 'steel');
        break;
      case 'manut-components':
        drawCabinetOrShelf(this.ctx, x, y, width, height, 'components');
        break;
      case 'dev-scrum':
        drawWallBoard(this.ctx, x + 2, y + 2, width - 4, height - 4, 'scrum');
        break;
      case 'dev-debug-duck':
        drawDebugDuck(this.ctx, x, y);
        break;
      case 'dev-deploy':
        drawServerRack(this.ctx, x + 5, y + 2, TILE - 10, TILE - 4, animTick);
        break;
      case 'manut-test-bench':
        drawOpenComputerCase(this.ctx, x, y);
        break;
      case 'manut-tools':
        drawToolPanel(this.ctx, x, y, width, height);
        break;
      case 'redes-main-rack':
        drawServerRack(this.ctx, x + 2, y, width - 4, height, animTick);
        break;
      case 'redes-firewall':
        drawComputerStation(this.ctx, x, y, 'redes', animTick);
        break;
      case 'redes-patch-panel':
        drawPatchPanel(this.ctx, x, y);
        break;
    }
  }
}
