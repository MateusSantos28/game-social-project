import type { Direction } from '../types/game';
import { MAP_SPRITE_SIZE } from '../constants/game';
import { SpriteSystem } from '../systems/SpriteSystem';

const PIXEL_CHARACTER_HEIGHT = 22;

interface CharacterPalette {
  hair: string;
  cap: string;
  skin: string;
  shirt: string;
  pants: string;
  accent: string;
  eye?: string;
}

export const CHAR_PALETTES: Record<string, CharacterPalette> = {
    helena: { hair: '#7c2d12', cap: '#facc15', skin: '#f6d2a8', shirt: '#ec4899', pants: '#312e81', accent: '#fde047' },
    bryan: { hair: '#1e1b4b', cap: '#dc2626', skin: '#f5cfa0', shirt: '#2563eb', pants: '#1e293b', accent: '#ffffff' },
    // Trio GTA V
    michael: { hair: '#334155', cap: '#475569', skin: '#f2c89c', shirt: '#1e293b', pants: '#0f172a', accent: '#94a3b8' },
    franklin: { hair: '#09090b', cap: '#16a34a', skin: '#7c4a2d', shirt: '#f8fafc', pants: '#1e3a8a', accent: '#22c55e' },
    trevor: { hair: '#78350f', cap: '#991b1b', skin: '#e6b88a', shirt: '#d6d3d1', pants: '#44403c', accent: '#dc2626' },
    // David (Arriba Sr Carlos - cabelos loiros e olhos verdes)
    david: { hair: '#facc15', cap: '#ea580c', skin: '#f8d5b0', shirt: '#f97316', pants: '#1e293b', accent: '#fde047', eye: '#16a34a' },
    // Micael Jaquison
    micael: { hair: '#09090b', cap: '#09090b', skin: '#f8e3d0', shirt: '#dc2626', pants: '#09090b', accent: '#facc15' },
    // Chefes das 4 áreas
    falcao: { hair: '#0f172a', cap: '#0284c7', skin: '#e6b88a', shirt: '#0f172a', pants: '#1e3a8a', accent: '#38bdf8' },
    alysson: { hair: '#3f2718', cap: '#1d4ed8', skin: '#f0c497', shirt: '#1e40af', pants: '#0f172a', accent: '#60a5fa' },
    igor: { hair: '#1c1917', cap: '#ea580c', skin: '#e8ba8c', shirt: '#c2410c', pants: '#292524', accent: '#fdba74' },
    leoncio: { hair: '#451a03', cap: '#f97316', skin: '#d8a574', shirt: '#44403c', pants: '#1c1917', accent: '#fb923c' },
    maryanne: { hair: '#450a0a', cap: '#eab308', skin: '#f5cfa0', shirt: '#a16207', pants: '#1f2937', accent: '#fef08a' },
    wendila: { hair: '#1f2937', cap: '#ca8a04', skin: '#e0ad7e', shirt: '#854d0e', pants: '#111827', accent: '#fde047' },
    dudu: { hair: '#0f172a', cap: '#7c3aed', skin: '#e8ba8c', shirt: '#5b21b6', pants: '#0f172a', accent: '#4ade80' },
    alisson: { hair: '#27272a', cap: '#6d28d9', skin: '#f2c89c', shirt: '#312e81', pants: '#09090b', accent: '#a78bfa' },
    npc: { hair: '#334155', cap: '#0ea5e9', skin: '#f2c89c', shirt: '#0f766e', pants: '#1e293b', accent: '#99f6e4' }
  };

const spriteSystem = new SpriteSystem();
const portraitRequests = new Map<string, { charKey: string; secondKey: string | null }>();

spriteSystem.onSpriteLoad(spriteKey => {
  portraitRequests.forEach((request, canvasId) => {
    if (request.charKey !== spriteKey && request.secondKey !== spriteKey) return;
    const canvas = document.getElementById(canvasId);
    if (canvas instanceof HTMLCanvasElement && canvas.isConnected) {
      renderPortrait(canvasId, request.charKey, request.secondKey);
    } else {
      portraitRequests.delete(canvasId);
    }
  });
});

export function drawPixelChar(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  feetY: number,
  charKey: string,
  dir: Direction = 'down',
  frame = 0,
  unit = 2
): void {
  const palette = CHAR_PALETTES[charKey] || CHAR_PALETTES.npc;
  const snappedCenterX = Math.round(centerX / unit) * unit;
  const snappedFeetY = Math.round(feetY / unit) * unit;
  const left = snappedCenterX - 7 * unit;
  const top = snappedFeetY - PIXEL_CHARACTER_HEIGHT * unit;
  const bob = frame === 1 ? -1 : 0;
  const forwardX = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
  const forwardY = dir === 'up' ? -1 : dir === 'down' ? 1 : 0;
  const leftLegStep = frame === 3;
  const rightLegStep = frame === 1;
  const outline = '#181824';

  const rect = (
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    verticalOffset = 0
  ): void => {
    ctx.fillStyle = color;
    ctx.fillRect(
      left + x * unit,
      top + (y + verticalOffset) * unit,
      width * unit,
      height * unit
    );
  };
  const outlinedRect = (
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
    verticalOffset = 0
  ): void => {
    rect(x, y, width, height, outline, verticalOffset);
    rect(x + 1, y + 1, width - 2, height - 2, color, verticalOffset);
  };

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  outlinedRect(
    4 + (leftLegStep ? forwardX : 0),
    16 + (leftLegStep ? forwardY : 0),
    3,
    6,
    palette.pants
  );
  outlinedRect(
    8 + (rightLegStep ? forwardX : 0),
    16 + (rightLegStep ? forwardY : 0),
    3,
    6,
    palette.pants
  );
  if (charKey === 'micael') {
    rect(5, 19, 1, 1, '#ffffff');
    rect(9, 19, 1, 1, '#ffffff');
  }
  rect(5, 20, 1, 1, '#475569');
  rect(9, 20, 1, 1, '#475569');
  outlinedRect(1, 10, 3, 7, palette.skin, bob);
  outlinedRect(10, 10, 3, 7, palette.skin, bob);
  if (charKey === 'micael') rect(11, 14, 1, 1, '#ffffff', bob);
  outlinedRect(3, 9, 8, 9, palette.shirt, bob);
  rect(7, 11, 1, 5, palette.accent, bob);
  outlinedRect(4, 2, 7, 8, palette.skin, bob);

  if (charKey === 'bryan') {
    outlinedRect(3, 0, 9, 4, palette.cap, bob);
    rect(6, 1, 3, 1, '#ffffff', bob);
  } else if (charKey === 'micael') {
    outlinedRect(3, 0, 9, 4, '#09090b', bob);
    rect(4, 3, 1, 5, '#09090b', bob);
    rect(10, 3, 1, 5, '#09090b', bob);
    rect(4, 2, 7, 1, '#ffffff', bob);
  } else if (charKey === 'david') {
    outlinedRect(4, 0, 7, 4, '#fde047', bob);
    rect(5, 12, 5, 5, '#ea580c', bob);
  } else if (charKey === 'trevor') {
    rect(5, 2, 5, 2, palette.skin, bob);
    rect(4, 3, 1, 3, palette.hair, bob);
    rect(10, 3, 1, 3, palette.hair, bob);
  } else {
    outlinedRect(4, 0, 7, 4, palette.hair, bob);
    if (charKey === 'helena' || charKey === 'maryanne' || charKey === 'wendila') {
      rect(4, 4, 1, 5, palette.hair, bob);
      rect(10, 4, 1, 5, palette.hair, bob);
      rect(5, 2, 5, 1, palette.cap, bob);
    } else {
      rect(5, 2, 5, 1, palette.cap, bob);
    }
  }

  if (dir !== 'up') {
    const eyeShift = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
    rect(6 + eyeShift, 6, 1, 1, palette.eye || '#0f172a', bob);
    rect(9 + eyeShift, 6, 1, 1, palette.eye || '#0f172a', bob);
  }
  ctx.restore();
}

export function drawMapCharacter(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  feetY: number,
  charKey: string,
  dir: Direction = 'down',
  frame = 0
): void {
  drawCharacterShadow(ctx, centerX, feetY);
  if (spriteSystem.drawMapSprite(ctx, centerX, feetY, charKey, dir, frame)) return;
  drawPixelChar(ctx, centerX, feetY, charKey, dir, frame, MAP_SPRITE_SIZE / PIXEL_CHARACTER_HEIGHT);
}

function drawCharacterShadow(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  feetY: number
): void {
  const x = Math.round(centerX / 2) * 2;
  const y = Math.round(feetY / 2) * 2;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.fillRect(x - 8, y - 6, 16, 2);
  ctx.fillRect(x - 12, y - 4, 24, 2);
  ctx.fillRect(x - 8, y - 2, 16, 2);
  ctx.restore();
}

function drawPortraitCharacter(
  ctx: CanvasRenderingContext2D,
  charKey: string,
  x: number,
  y: number,
  width: number,
  height: number
): void {
  if (spriteSystem.drawPortraitSprite(ctx, x, y, width, height, charKey)) return;

  const unit = Math.min(3, Math.floor(width / 14), Math.floor(height / PIXEL_CHARACTER_HEIGHT));
  if (unit < 1) return;
  const charHeight = PIXEL_CHARACTER_HEIGHT * unit;
  drawPixelChar(
    ctx,
    x + width / 2,
    y + (height + charHeight) / 2,
    charKey,
    'down',
    0,
    unit
  );
}

export function renderPortrait(canvasId: string, charKey: string, secondKey: string | null = null): void {
  portraitRequests.set(canvasId, { charKey, secondKey });
  const canvas = document.getElementById(canvasId);
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (secondKey) {
    const characterWidth = canvas.width / 2 - 4;
    const characterHeight = canvas.height - 8;
    drawPortraitCharacter(ctx, charKey, 2, 4, characterWidth, characterHeight);
    drawPortraitCharacter(
      ctx,
      secondKey,
      canvas.width / 2 + 2,
      4,
      characterWidth,
      characterHeight
    );
  } else {
    drawPortraitCharacter(ctx, charKey, 2, 2, canvas.width - 4, canvas.height - 4);
  }
}

