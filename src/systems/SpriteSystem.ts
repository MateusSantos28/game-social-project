import type { Direction } from '../types/game';
import { CANVAS_RENDER_SCALE, MAP_SPRITE_SIZE } from '../constants/game';

type SpriteEntry =
  | { status: 'loading'; image: HTMLImageElement }
  | {
      status: 'loaded';
      image: HTMLImageElement;
      sourceWidth: number;
      sourceHeight: number;
      bottomOpaqueRow: number;
    }
  | { status: 'missing' };

const SHEET_SPRITES = new Set(['bryan', 'helena', 'npc1', 'npc2', 'npc3', 'npc4']);
const FRAME_COLUMNS = 4;
const FRAME_ROWS = 4;
const SPRITE_ROWS: Record<Direction, number> = {
  down: 0,
  left: 1,
  right: 2,
  up: 3
};

export class SpriteSystem {
  private readonly cache = new Map<string, SpriteEntry>();
  private readonly listeners = new Set<(spriteKey: string) => void>();

  public onSpriteLoad(listener: (spriteKey: string) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public drawMapSprite(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    feetY: number,
    spriteKey: string,
    dir: Direction = 'down',
    frame = 0
  ): boolean {
    const entry = this.getOrLoad(spriteKey);
    if (entry.status !== 'loaded') return false;

    const isSheetSprite = SHEET_SPRITES.has(spriteKey);
    const { image } = entry;
    const scale = this.getMapScale(entry.sourceWidth, entry.sourceHeight);
    const destinationWidth = entry.sourceWidth * scale;
    const destinationHeight = entry.sourceHeight * scale;
    const destinationX = Math.round(centerX * CANVAS_RENDER_SCALE - destinationWidth / 2);
    const destinationY = Math.round(
      feetY * CANVAS_RENDER_SCALE - (entry.bottomOpaqueRow + 1) * scale
    );

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;

    if (isSheetSprite) {
      const sourceColumn =
        ((Math.trunc(frame) % FRAME_COLUMNS) + FRAME_COLUMNS) % FRAME_COLUMNS;
      const sourceRow = SPRITE_ROWS[dir];
      ctx.drawImage(
        image,
        sourceColumn * entry.sourceWidth,
        sourceRow * entry.sourceHeight,
        entry.sourceWidth,
        entry.sourceHeight,
        destinationX,
        destinationY,
        destinationWidth,
        destinationHeight
      );
    } else {
      ctx.drawImage(image, destinationX, destinationY, destinationWidth, destinationHeight);
    }
    ctx.restore();
    return true;
  }

  public drawPortraitSprite(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    maxWidth: number,
    maxHeight: number,
    spriteKey: string
  ): boolean {
    const entry = this.getOrLoad(spriteKey);
    if (entry.status !== 'loaded') return false;

    const isSheetSprite = SHEET_SPRITES.has(spriteKey);
    const sourceWidth = entry.sourceWidth;
    const sourceHeight = entry.sourceHeight;
    const scale = Math.min(3, Math.floor(maxWidth / sourceWidth), Math.floor(maxHeight / sourceHeight));
    if (scale < 1) return false;

    const destinationWidth = sourceWidth * scale;
    const destinationHeight = sourceHeight * scale;
    const destinationX = this.snapToPixelGrid(x + (maxWidth - destinationWidth) / 2, scale);
    const destinationY = this.snapToPixelGrid(y + (maxHeight - destinationHeight) / 2, scale);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (isSheetSprite) {
      ctx.drawImage(
        entry.image,
        0,
        0,
        sourceWidth,
        sourceHeight,
        destinationX,
        destinationY,
        destinationWidth,
        destinationHeight
      );
    } else {
      ctx.drawImage(entry.image, destinationX, destinationY, destinationWidth, destinationHeight);
    }
    ctx.restore();
    return true;
  }

  private getMapScale(sourceWidth: number, sourceHeight: number): number {
    return Math.max(
      1,
      Math.round((MAP_SPRITE_SIZE * CANVAS_RENDER_SCALE) / Math.max(sourceWidth, sourceHeight))
    );
  }

  private snapToPixelGrid(value: number, scale: number): number {
    return Math.round(value / scale) * scale;
  }

  private getOrLoad(spriteKey: string): SpriteEntry {
    const cached = this.cache.get(spriteKey);
    if (cached) return cached;

    const image = new Image();
    const entry: SpriteEntry = { status: 'loading', image };
    this.cache.set(spriteKey, entry);
    image.onload = () => {
      const isSheetSprite = SHEET_SPRITES.has(spriteKey);
      const sourceWidth = isSheetSprite ? image.naturalWidth / FRAME_COLUMNS : image.naturalWidth;
      const sourceHeight = isSheetSprite ? image.naturalHeight / FRAME_ROWS : image.naturalHeight;
      const bottomOpaqueRow = this.findBottomOpaqueRow(
        image,
        0,
        0,
        sourceWidth,
        sourceHeight
      );
      this.cache.set(spriteKey, {
        status: 'loaded',
        image,
        sourceWidth,
        sourceHeight,
        bottomOpaqueRow
      });
      this.listeners.forEach(listener => listener(spriteKey));
    };
    image.onerror = () => {
      this.cache.set(spriteKey, { status: 'missing' });
    };
    image.src = `/sprites/${spriteKey}.png`;
    return entry;
  }

  private findBottomOpaqueRow(
    image: HTMLImageElement,
    sourceX: number,
    sourceY: number,
    sourceWidth: number,
    sourceHeight: number
  ): number {
    const canvas = document.createElement('canvas');
    canvas.width = sourceWidth;
    canvas.height = sourceHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return sourceHeight - 1;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      sourceWidth,
      sourceHeight
    );
    const pixels = ctx.getImageData(0, 0, sourceWidth, sourceHeight).data;
    for (let y = sourceHeight - 1; y >= 0; y--) {
      for (let x = 0; x < sourceWidth; x++) {
        if (pixels[(y * sourceWidth + x) * 4 + 3] > 0) return y;
      }
    }
    return sourceHeight - 1;
  }
}
