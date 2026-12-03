import type { BattleCreatureKey, CourseAreaKey } from '../types/game';

type AnimFrame = 0 | 1;

interface BattlePalette {
  platform: string;
  platformLight: string;
  accent: string;
  glow: string;
}

const OUTLINE = '#181824';

const PALETTES: Record<CourseAreaKey, BattlePalette> = {
  dev: { platform: '#315b9b', platformLight: '#6c9de0', accent: '#38bdf8', glow: '#4ade80' },
  manut: { platform: '#88472f', platformLight: '#ce7447', accent: '#38bdf8', glow: '#facc15' },
  adm: { platform: '#8b642f', platformLight: '#d2a456', accent: '#4b8d73', glow: '#4ade80' },
  redes: { platform: '#4e3b83', platformLight: '#8268bd', accent: '#22d3ee', glow: '#f87171' }
};

const PIXEL_GLYPHS: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '5': ['111', '100', '111', '001', '111'],
  '#': ['101', '111', '101', '111', '101'],
  R: ['110', '101', '110', '101', '101'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  '!': ['1', '1', '1', '0', '1']
};

function pixelRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string
): void {
  const left = Math.round(x / 2) * 2;
  const top = Math.round(y / 2) * 2;
  const right = Math.round((x + width) / 2) * 2;
  const bottom = Math.round((y + height) / 2) * 2;
  ctx.fillStyle = color;
  ctx.fillRect(left, top, right - left, bottom - top);
}

function pixelBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  fill: string
): void {
  pixelRect(ctx, x, y, width, height, OUTLINE);
  if (width > 4 && height > 2) {
    pixelRect(ctx, x + 2, y + 2, width - 4, Math.max(2, height - 4), fill);
  }
}

function pixelPolygon(
  ctx: CanvasRenderingContext2D,
  points: Array<[number, number]>,
  fill: string,
  outline = OUTLINE
): void {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = outline;
  ctx.lineWidth = 4;
  ctx.lineJoin = 'miter';
  ctx.stroke();
}

function drawPixelText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  scale = 2
): void {
  let cursorX = x;
  for (const character of text) {
    const glyph = PIXEL_GLYPHS[character];
    if (!glyph) continue;
    glyph.forEach((row, rowIndex) => {
      [...row].forEach((pixel, columnIndex) => {
        if (pixel === '1') {
          pixelRect(ctx, cursorX + columnIndex * scale, y + rowIndex * scale, scale, scale, color);
        }
      });
    });
    cursorX += (Math.max(...glyph.map(row => row.length)) + 1) * scale;
  }
}

function drawPedestal(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  top: number,
  palette: BattlePalette
): void {
  const layers = [
    { inset: 30, height: 4, color: palette.platformLight },
    { inset: 18, height: 4, color: palette.platformLight },
    { inset: 8, height: 4, color: palette.platformLight },
    { inset: 0, height: 6, color: palette.platform },
    { inset: 8, height: 4, color: palette.platform },
    { inset: 20, height: 2, color: palette.platform }
  ];

  let y = top;
  layers.forEach(layer => {
    const x = centerX - (56 - layer.inset);
    const width = (56 - layer.inset) * 2;
    pixelBox(ctx, x, y, width, layer.height, layer.color);
    y += layer.height;
  });
  pixelRect(ctx, centerX - 30, y - 4, 60, 2, palette.accent);
}

function drawBugDev(ctx: CanvasRenderingContext2D, frame: AnimFrame): void {
  const fire = frame === 0 ? '#ef4444' : '#f97316';
  const flameCore = frame === 0 ? '#facc15' : '#fde68a';
  pixelRect(ctx, 40, 16, 8, 10, fire);
  pixelRect(ctx, 44, 10, 8, 12, flameCore);
  pixelRect(ctx, 56, 12, 8, 14, fire);
  pixelRect(ctx, 62, 18, 8, 8, flameCore);
  pixelRect(ctx, 70, 14, 8, 12, fire);

  pixelBox(ctx, 28, 48, 16, 18, '#334155');
  pixelBox(ctx, 68, 48, 16, 18, '#334155');
  pixelBox(ctx, 28, 32, 12, 8, '#475569');
  pixelBox(ctx, 72, 32, 12, 8, '#475569');
  pixelBox(ctx, 32, 24, 48, 44, '#64747c');
  pixelRect(ctx, 38, 22, 36, 4, '#94a3b8');

  pixelBox(ctx, 38, 32, 36, 20, '#0f172a');
  pixelRect(ctx, 42, 36, 28, 2, '#243449');
  drawPixelText(ctx, '500', 45, 37, frame === 0 ? '#ef4444' : '#fb7185');
  pixelRect(ctx, 38, 56, 6, 6, '#22c55e');
  pixelRect(ctx, 48, 56, 6, 6, '#38bdf8');
  pixelRect(ctx, 58, 56, 6, 6, '#22c55e');
  pixelRect(ctx, 68, 56, 6, 6, '#facc15');

  pixelBox(ctx, 38, 10, 4, 16, '#38bdf8');
  pixelBox(ctx, 70, 10, 4, 16, '#38bdf8');
  pixelRect(ctx, 34, 8, 10, 4, '#4ade80');
  pixelRect(ctx, 68, 8, 10, 4, '#4ade80');
}

function drawBlueScreenTitan(ctx: CanvasRenderingContext2D, frame: AnimFrame): void {
  const smokeY = frame === 0 ? 14 : 10;
  pixelRect(ctx, 28, smokeY, 12, 8, '#94a3b8');
  pixelRect(ctx, 42, smokeY - 6, 10, 8, '#64748b');
  pixelRect(ctx, 72, smokeY - 2, 12, 8, '#94a3b8');

  pixelBox(ctx, 20, 38, 20, 30, '#738087');
  pixelRect(ctx, 24, 44, 12, 18, '#17232a');
  pixelRect(ctx, 28, 48, 6, 6, frame === 0 ? '#f97316' : '#ef4444');
  pixelBox(ctx, 38, 22, 48, 48, '#64747c');
  pixelRect(ctx, 46, 26, 34, 26, '#1d4ed8');
  pixelRect(ctx, 50, 30, 26, 2, '#bfdbfe');
  pixelRect(ctx, 54, 36, 4, 4, '#eff6ff');
  pixelRect(ctx, 68, 36, 4, 4, '#eff6ff');
  pixelRect(ctx, 58, 44, 8, 2, '#bfdbfe');
  pixelRect(ctx, 48, 56, 28, 8, '#17232a');
  pixelRect(ctx, 52, 58, 6, 4, '#22c55e');
  pixelRect(ctx, 64, 58, 6, 4, frame === 0 ? '#ef4444' : '#facc15');

  pixelRect(ctx, 32, 16, 4, 8, '#cbd5e1');
  pixelRect(ctx, 80, 14, 4, 8, '#94a3b8');
  pixelRect(ctx, frame === 0 ? 26 : 84, 30, 4, 4, '#facc15');
}

function drawReferenceChaos(ctx: CanvasRenderingContext2D, frame: AnimFrame): void {
  const floatOffset = frame === 0 ? 0 : 4;
  pixelBox(ctx, 18, 24 + floatOffset, 18, 14, '#c56b4f');
  pixelRect(ctx, 22, 28 + floatOffset, 10, 2, '#f5e8d2');
  pixelBox(ctx, 78, 20 - floatOffset, 18, 14, '#2c6570');
  pixelRect(ctx, 82, 24 - floatOffset, 10, 2, '#f5e8d2');

  pixelBox(ctx, 30, 24, 52, 44, '#f5e8d2');
  pixelRect(ctx, 34, 28, 44, 8, '#4b8d73');
  pixelRect(ctx, 38, 30, 20, 2, '#e2e8f0');
  for (let row = 0; row < 3; row++) {
    const y = 40 + row * 8;
    pixelRect(ctx, 36, y, 40, 2, '#9ca3af');
    pixelRect(ctx, 46, y, 2, 8, '#9ca3af');
    pixelRect(ctx, 60, y, 2, 8, '#9ca3af');
  }
  pixelRect(ctx, 40, 38, 6, 6, '#181824');
  pixelRect(ctx, 64, 38, 6, 6, '#181824');
  pixelRect(ctx, 42, 40, 2, 2, '#f87171');
  pixelRect(ctx, 66, 40, 2, 2, '#f87171');
  pixelBox(ctx, 38, 54, 40, 12, '#ef4444');
  drawPixelText(ctx, '#REF!', 40, 56, '#fff7ed');

  pixelRect(ctx, 86, 38, 4, 12, '#dc2626');
  pixelRect(ctx, 82, 48, 12, 4, '#dc2626');
  pixelRect(ctx, 84, 52, 8, 4, '#ef4444');
  pixelBox(ctx, 34, 10 + floatOffset, 44, 12, frame === 0 ? '#dc2626' : '#f97316');
  drawPixelText(ctx, '#REF!', 38, 12 + floatOffset, '#fff7ed');
}

function drawDdosSwarm(ctx: CanvasRenderingContext2D, frame: AnimFrame): void {
  pixelBox(ctx, 28, 32, 56, 32, '#30304f');
  pixelRect(ctx, 34, 38, 44, 4, '#475569');
  pixelRect(ctx, 38, 48, 6, 4, '#4ade80');
  pixelRect(ctx, 50, 48, 6, 4, '#facc15');
  pixelRect(ctx, 62, 48, 6, 4, '#ef4444');
  pixelRect(ctx, 74, 48, 4, 4, '#22d3ee');

  pixelBox(ctx, 34, 18, 4, 18, '#94a3b8');
  pixelBox(ctx, 74, 18, 4, 18, '#94a3b8');
  pixelRect(ctx, 30, 14, 12, 4, '#f87171');
  pixelRect(ctx, 70, 14, 12, 4, '#f87171');
  pixelRect(ctx, 24, 20, 4, 8, '#ef4444');
  pixelRect(ctx, 18, 24, 4, 8, '#f87171');
  pixelRect(ctx, 84, 20, 4, 8, '#ef4444');
  pixelRect(ctx, 90, 24, 4, 8, '#f87171');

  pixelBox(ctx, 48, 42, 18, 20, '#cbd5e1');
  pixelRect(ctx, 52, 38, 10, 6, '#64748b');
  pixelRect(ctx, 54, 48, 6, 8, '#181824');
  pixelRect(ctx, 56, 50, 2, 2, '#facc15');
  pixelRect(ctx, frame === 0 ? 50 : 58, 56, 6, 4, '#ef4444');
  pixelRect(ctx, 38 + frame * 12, 26, 8, 6, '#ef4444');
  pixelRect(ctx, 66 - frame * 8, 22, 8, 6, '#f87171');
}

function drawEnemyCreature(
  ctx: CanvasRenderingContext2D,
  key: BattleCreatureKey,
  frame: AnimFrame
): void {
  switch (key) {
    case 'bug_dev':
      drawBugDev(ctx, frame);
      break;
    case 'bsod_manut':
      drawBlueScreenTitan(ctx, frame);
      break;
    case 'ref_adm':
      drawReferenceChaos(ctx, frame);
      break;
    case 'ddos_redes':
      drawDdosSwarm(ctx, frame);
      break;
  }
}

function drawPlayerBattleRig(
  ctx: CanvasRenderingContext2D,
  area: CourseAreaKey,
  frame: AnimFrame
): void {
  const palette = PALETTES[area];
  ctx.save();
  ctx.globalAlpha = frame === 0 ? 0.18 : 0.28;
  pixelPolygon(ctx, [[64, 32], [110, 16], [110, 38], [72, 48]], palette.accent, palette.accent);
  ctx.restore();

  pixelPolygon(ctx, [[34, 22], [64, 22], [84, 36], [54, 36]], '#64748b');
  pixelPolygon(ctx, [[38, 24], [62, 24], [78, 34], [54, 34]], '#334155', '#94a3b8');
  pixelRect(ctx, 48, 26, 8, 2, palette.accent);
  pixelRect(ctx, 50, 30, 14, 2, '#cbd5e1');

  pixelPolygon(ctx, [[28, 42], [72, 42], [96, 58], [50, 58]], '#94a3b8');
  pixelPolygon(ctx, [[32, 44], [70, 44], [88, 56], [50, 56]], '#263449');
  pixelRect(ctx, 42, 46, 30, 2, '#64748b');
  for (let row = 0; row < 3; row++) {
    const y = 48 + row * 4;
    for (let column = 0; column < 6; column++) {
      pixelRect(
        ctx,
        42 + column * 6 + row * 2,
        y,
        4,
        2,
        frame === 0 && (column + row) % 3 === 0 ? palette.glow : palette.accent
      );
    }
  }
  pixelPolygon(ctx, [[50, 58], [96, 58], [90, 64], [44, 64]], '#64748b');
  pixelRect(ctx, 60, 60, 12, 2, palette.glow);
}

export class BattleCreatureRenderer {
  public drawEnemy(
    ctx: CanvasRenderingContext2D,
    creatureKey: BattleCreatureKey,
    area: CourseAreaKey,
    animFrame: AnimFrame
  ): void {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    drawPedestal(ctx, 56, 68, PALETTES[area]);
    drawEnemyCreature(ctx, creatureKey, animFrame);
  }

  public drawPlayerBattleRig(
    ctx: CanvasRenderingContext2D,
    area: CourseAreaKey,
    animFrame: AnimFrame
  ): void {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    drawPedestal(ctx, 56, 52, PALETTES[area]);
    drawPlayerBattleRig(ctx, area, animFrame);
  }
}
