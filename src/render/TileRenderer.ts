import { COLS, ROWS, TILE } from '../constants/game';

export type DoorOrientation = 'front' | 'bottom' | 'left' | 'right';

const WALL_COLORS: Record<string, string> = {
  restaurant: '#f5e6c8',
  courtyard: '#e6e9e7',
  corridor: '#e6e9e7',
  corridor2f: '#e6e9e7',
  cafeteria: '#e6e9e7',
  library: '#e6e9e7',
  dev: '#d9e7e9',
  manut: '#989fa0',
  adm: '#eadcc5',
  redes: '#344956'
};

const TRIM_COLORS: Record<string, string> = {
  restaurant: '#b45309',
  courtyard: '#C82333',
  corridor: '#C82333',
  corridor2f: '#C82333',
  cafeteria: '#C82333',
  library: '#C82333',
  dev: '#468a9a',
  manut: '#e5a928',
  adm: '#327b73',
  redes: '#23a5b2'
};

interface PixelMatPalette {
  fill: string;
  trim: string;
}

const STAIR_MAT_PALETTE: PixelMatPalette = { fill: '#C82333', trim: '#ffffff' };

const MAT_COLORS: Record<string, PixelMatPalette> = {
  house: { fill: '#9a3412', trim: '#fbbf24' },
  restaurant: { fill: '#7f1d1d', trim: '#fca5a5' },
  courtyard: { fill: '#C82333', trim: '#f8f8eb' },
  corridor: { fill: '#C82333', trim: '#f8f8eb' },
  corridor2f: { fill: '#C82333', trim: '#f8f8eb' },
  cafeteria: { fill: '#0f766e', trim: '#99f6e4' },
  library: { fill: '#1e3a8a', trim: '#6ee7b7' },
  dev: { fill: '#25617a', trim: '#7dd3fc' },
  manut: { fill: '#854d0e', trim: '#facc15' },
  adm: { fill: '#327b73', trim: '#fef3c7' },
  redes: { fill: '#155e75', trim: '#67e8f9' }
};

function drawPixelBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  fillColor: string,
  outlineColor = '#181824'
): void {
  const left = Math.floor(x / 2) * 2;
  const top = Math.floor(y / 2) * 2;
  const right = Math.ceil((x + width) / 2) * 2;
  const bottom = Math.ceil((y + height) / 2) * 2;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (right - left <= 4 || bottom - top <= 4) {
    ctx.fillStyle = fillColor;
    ctx.fillRect(left, top, right - left, bottom - top);
    if (bottom - top > 4) {
      ctx.fillStyle = outlineColor;
      ctx.fillRect(left, bottom - 2, right - left, 2);
    } else if (right - left > 4) {
      ctx.fillStyle = outlineColor;
      ctx.fillRect(right - 2, top, 2, bottom - top);
    }
    ctx.restore();
    return;
  }
  ctx.fillStyle = outlineColor;
  ctx.fillRect(left, top, right - left, bottom - top);
  ctx.fillStyle = fillColor;
  ctx.fillRect(left + 2, top + 2, Math.max(0, right - left - 4), Math.max(0, bottom - top - 4));
  ctx.restore();
}

function drawPixelOutline(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string
): void {
  const left = Math.floor(x / 2) * 2;
  const top = Math.floor(y / 2) * 2;
  const right = Math.ceil((x + width) / 2) * 2;
  const bottom = Math.ceil((y + height) / 2) * 2;
  ctx.fillStyle = color;
  ctx.fillRect(left, top, right - left, 2);
  ctx.fillRect(left, bottom - 2, right - left, 2);
  ctx.fillRect(left, top + 2, 2, Math.max(0, bottom - top - 4));
  ctx.fillRect(right - 2, top + 2, 2, Math.max(0, bottom - top - 4));
}

function drawPixelMat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  palette: PixelMatPalette = STAIR_MAT_PALETTE,
  inset = 4
): void {
  drawPixelBox(ctx, x, y, width, height, palette.fill, '#181824');
  if (width > inset * 2 + 4 && height > inset * 2 + 4) {
    drawPixelOutline(
      ctx,
      x + inset,
      y + inset,
      width - inset * 2,
      height - inset * 2,
      palette.trim
    );
  }
}

function drawPixelEllipse(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radius: number,
  fillColor: string,
  outlineColor = '#181824'
): void {
  const cx = Math.round(centerX / 2) * 2;
  const cy = Math.round(centerY / 2) * 2;
  const drawLayer = (size: number, color: string): void => {
    if (size <= 0) return;
    const extent = Math.ceil(size / 2) * 2;
    ctx.fillStyle = color;
    for (let y = -extent; y <= extent; y += 2) {
      for (let x = -extent; x <= extent; x += 2) {
        const sampleX = x + 1;
        const sampleY = y + 1;
        if ((sampleX * sampleX) / (size * size) + (sampleY * sampleY) / (size * size) <= 1) {
          ctx.fillRect(cx + x, cy + y, 2, 2);
        }
      }
    }
  };
  drawLayer(radius, outlineColor);
  drawLayer(Math.max(0, radius - 2), fillColor);
}

export class TileRenderer {
  private readonly ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  drawTile(
    c: number,
    r: number,
    tile: number,
    theme: string,
    animTick: number,
    doorOrientation: DoorOrientation = 'front'
  ): void {
    const x = c * TILE;
    const y = r * TILE;
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;

    if (r === ROWS - 1 && theme !== 'street') {
      this.ctx.fillStyle = '#0f131d';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.restore();
      return;
    }

    if (theme === 'house') {
      // Quarto Indie — Piso de madeira tábua a tábua com veios orgânicos
      if (c >= 9) {
        this.ctx.fillStyle = (c + r) % 2 === 0 ? '#d9e3e5' : '#c8d6d9';
      } else {
        this.ctx.fillStyle = ['#b87940', '#a96d3c', '#9d6036'][c % 3];
      }
      this.ctx.fillRect(x, y, TILE, TILE);
      if (c < 9) {
        this.ctx.fillStyle = '#492b1d';
        this.ctx.fillRect(x, y + TILE - 2, TILE, 2);
        this.ctx.fillStyle = '#f4d7a4';
        this.ctx.fillRect(x + 4, y + 4 + Math.floor(((r * 5 + c * 3) % 14) / 2) * 2, TILE - 8, 2);
      } else {
        drawPixelOutline(this.ctx, x, y, TILE, TILE, '#3e7782');
      }
    } else if (theme === 'street') {
      if (tile === 9) {
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#172f50';
        this.ctx.fillRect(x, y + 26, TILE, 6);
        this.ctx.fillStyle = '#94a3b8';
        this.ctx.fillRect(x + ((c * 7) % 18), y + ((r * 11) % 20), 4, 2);
        if (r === 6) {
          this.ctx.fillStyle = '#facc15';
          this.ctx.fillRect(x + 4, y + 16, 24, 4);
        }
      } else {
        this.ctx.fillStyle = (c + r) % 2 === 0 ? '#bdc6c9' : '#aeb9bd';
        this.ctx.fillRect(x, y, TILE, TILE);
        drawPixelOutline(this.ctx, x, y, TILE, TILE, '#2f3c45');
      }
    } else if (theme === 'restaurant') {
      // Cantina Mexicana — Ladrilho terracota artesanal com brilho e junta
      const tileColor = ['#ead7ad', '#e7c9a8', '#dfb894'][c % 3];
      drawPixelBox(this.ctx, x + 1, y + 1, TILE - 2, TILE - 2, tileColor, '#9a6242');
      this.ctx.fillStyle = '#fff7e0';
      this.ctx.fillRect(x + 4, y + 4, TILE - 8, 2);
      this.ctx.fillStyle = '#73402a';
      this.ctx.fillRect(x + 6, y + TILE - 8, TILE - 12, 2);
    } else if (theme === 'courtyard') {
      // Piso intertravado em leque ensolarado da EEEP
      const shades = ['#d4d8d8', '#c5cccd', '#ccd2d2'];
      const tileColor = shades[(c + r) % 3];
      drawPixelBox(this.ctx, x + 1, y + 1, TILE - 2, TILE - 2, tileColor, '#8a9696');
      this.ctx.fillStyle = '#f8f8eb';
      this.ctx.fillRect(x + 4, y + 4, TILE - 10, 2);
    } else if (theme === 'corridor' || theme === 'corridor2f') {
      // Corredor EEEP — Cerâmica polida com reflexo diagonal
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#e3e7e6' : '#d8dedd';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = '#f9f9ef';
      for (let step = 0; step < 10; step++) {
        this.ctx.fillRect(x + 4 + step * 2, y + 24 - step * 2, 2, 2);
        this.ctx.fillRect(x + 6 + step * 2, y + 24 - step * 2, 2, 2);
      }
    } else if (theme === 'cafeteria') {
      // Refeitório — Placas de cimento queimado com junta seca
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#c5ccca' : '#b8c1bf';
      this.ctx.fillRect(x, y, TILE, TILE);
      drawPixelOutline(this.ctx, x, y, TILE, TILE, '#404e4c');
      this.ctx.fillStyle = '#f1f4eb';
      this.ctx.fillRect(x + 6, y + 6, 6, 2);
    } else if (theme === 'library') {
      // Biblioteca — Lâmina de madeira de leitura com veios suaves
      this.ctx.fillStyle = ['#e4d7bf', '#d9cbb1', '#dfd1b8'][c % 3];
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = '#694c32';
      this.ctx.fillRect(x + 4, y + Math.floor(((r * 7 + c * 5) % 18) / 2) * 2, TILE - 8, 2);
    } else if (theme === 'dev') {
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#d9e3e5' : '#dfe8e9';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = '#c9d6d9';
      this.ctx.fillRect(x, y + TILE - 2, TILE, 2);
    } else if (theme === 'manut') {
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#777f82' : '#7d8587';
      this.ctx.fillRect(x, y, TILE, TILE);
      if (c % 4 === 0) {
        this.ctx.fillStyle = '#687174';
        this.ctx.fillRect(x, y + TILE - 2, TILE, 2);
      }
    } else if (theme === 'adm') {
      const planks = ['#cda77a', '#d8b589', '#c79f73'];
      this.ctx.fillStyle = planks[c % planks.length];
      this.ctx.fillRect(x, y, TILE, TILE);
      if (r % 2 === 1) {
        this.ctx.fillStyle = '#a87d5c';
        this.ctx.fillRect(x, y + TILE - 2, TILE, 2);
      }
    } else if (theme === 'redes') {
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#293b45' : '#2d404a';
      this.ctx.fillRect(x, y, TILE, TILE);
      if (c % 4 === 0 && r % 3 === 0) {
        this.ctx.fillStyle = '#40545d';
        this.ctx.fillRect(x + 6, y + 8, 20, 2);
        this.ctx.fillStyle = '#1c2a32';
        this.ctx.fillRect(x + 8, y + 14, 2, 10);
        this.ctx.fillRect(x + 14, y + 14, 2, 10);
        this.ctx.fillRect(x + 20, y + 14, 2, 10);
      }
    }

    if (tile === 10) {
      this.ctx.fillStyle = '#0284c7';
      this.ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
      this.ctx.fillStyle = '#7dd3fc';
      const drop = (animTick % 16);
      this.ctx.fillRect(x + 8, y + 6 + Math.floor((drop % 14) / 2) * 2, 2, 4);
      this.ctx.fillRect(x + 16, y + 10 + Math.floor(((drop + 6) % 14) / 2) * 2, 2, 4);
      this.ctx.fillRect(x + 22, y + 6 + Math.floor(((drop + 11) % 14) / 2) * 2, 2, 4);
    } else if (tile === 11) {
      if (theme === 'courtyard') {
        // Banco de praça estilizado — assento de ripas de madeira com pés
        drawPixelBox(this.ctx, x + 3, y + 5, TILE - 4, TILE - 6, '#0f172a', '#0f172a');
        drawPixelBox(this.ctx, x + 2, y + 2, TILE - 4, TILE - 8, '#92400e', '#451a03');
        this.ctx.fillStyle = '#b45309';
        for (let s = 0; s < 3; s++) {
          this.ctx.fillRect(x + 4, y + 4 + s * 6, TILE - 8, 4);
        }
        this.ctx.fillStyle = '#fde68a';
        this.ctx.fillRect(x + 4, y + 4, TILE - 8, 2);
      } else if (theme === 'cafeteria') {
        // Mesa redonda com prato e cadeiras turquesa
        drawPixelBox(this.ctx, x + 5, y + 1, 9, 5, '#14b8a6');
        drawPixelBox(this.ctx, x + 18, y + 1, 9, 5, '#14b8a6');
        drawPixelBox(this.ctx, x + 5, y + TILE - 6, 9, 5, '#14b8a6');
        drawPixelBox(this.ctx, x + 18, y + TILE - 6, 9, 5, '#14b8a6');
        drawPixelEllipse(this.ctx, x + TILE / 2, y + TILE / 2, 9, '#f8fafc', '#475569');
        drawPixelEllipse(this.ctx, x + TILE / 2, y + TILE / 2, 5, '#f97316', '#9a3412');
      } else {
        // Mesa de estudo da biblioteca com livro aberto e luminária
        drawPixelBox(this.ctx, x + 2, y + 4, TILE - 4, TILE - 8, '#92400e', '#451a03');
        this.ctx.fillStyle = '#b45309';
        this.ctx.fillRect(x + 4, y + 6, TILE - 8, TILE - 12);
        this.ctx.fillStyle = '#fef3c7';
        this.ctx.fillRect(x + 8, y + 8, 8, 10);
        this.ctx.fillRect(x + 16, y + 8, 8, 10);
        drawPixelEllipse(this.ctx, x + TILE / 2, y + 6, 3, '#facc15', '#854d0e');
      }
    } else if (tile === 2) {
      this.ctx.fillStyle = '#16a34a';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = '#22c55e';
      this.ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
      this.ctx.fillStyle = '#4ade80';
      this.ctx.fillRect(x + 4, y + 6, 4, 6);
      this.ctx.fillRect(x + 18, y + 16, 4, 6);
      this.ctx.fillRect(x + 10, y + 12, 6, 4);
    } else if (tile === 1) {
      if ([
        'restaurant', 'courtyard', 'corridor', 'corridor2f', 'cafeteria', 'library',
        'dev', 'manut', 'adm', 'redes'
      ].includes(theme)) {
        // Paredes brancas da EEEP
        this.ctx.fillStyle = WALL_COLORS[theme] ?? '#e6e9e7';
        this.ctx.fillRect(x, y, TILE, TILE);

        if (c === 0) {
          // Parede lateral esquerda (vertical)
          this.ctx.fillStyle = theme === 'redes' ? '#1e303b' : '#c3cbca';
          this.ctx.fillRect(x + TILE - 6, y, 6, TILE);
          this.ctx.fillStyle = TRIM_COLORS[theme] ?? '#C82333';
          this.ctx.fillRect(x + 12, y, 4, TILE);
        } else if (c === COLS - 1) {
          // Parede lateral direita (vertical)
          this.ctx.fillStyle = theme === 'redes' ? '#1e303b' : '#c3cbca';
          this.ctx.fillRect(x, y, 6, TILE);
          this.ctx.fillStyle = TRIM_COLORS[theme] ?? '#C82333';
          this.ctx.fillRect(x + 16, y, 4, TILE);
        } else {
          // Paredes superior e inferior (horizontal)
          this.ctx.fillStyle = '#181824';
          this.ctx.fillRect(x, y + TILE - 7, TILE, 2);
          this.ctx.fillStyle = theme === 'redes' ? '#1e303b' : '#c3cbca';
          this.ctx.fillRect(x, y + TILE - 6, TILE, 6);
          this.ctx.fillStyle = TRIM_COLORS[theme] ?? '#C82333';
          this.ctx.fillRect(x, y + 14, TILE, 4);
        }
      } else {
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#1e293b';
        this.ctx.fillRect(x, y + TILE - 6, TILE, 6);
        this.ctx.fillStyle = '#181824';
        this.ctx.fillRect(x, y + TILE - 8, TILE, 2);
        this.ctx.fillStyle = '#475569';
        this.ctx.fillRect(x + 2, y + 2, TILE - 4, 4);
      }
    } else if (tile === 3 && ['dev', 'manut', 'adm', 'redes'].includes(theme)) {
      // Os móveis sólidos das salas técnicas são desenhados pelo WorkplaceRenderer.
    } else if (tile === 3) {
      drawPixelBox(this.ctx, x + 2, y + 4, TILE - 4, TILE - 6, '#475569', '#263344');
      if (theme === 'restaurant') {
        // Balcão cantina com toalha e brilho
        drawPixelBox(this.ctx, x + 4, y + 6, TILE - 8, TILE - 10, '#cf7440', '#7b3d27');
        this.ctx.fillStyle = '#ffedd5';
        this.ctx.fillRect(x + 6, y + 8, TILE - 12, 2);
      } else if (theme === 'corridor' || theme === 'corridor2f') {
        // Lockers (armários cinzas) nos corredores
        drawPixelBox(this.ctx, x + 3, y + 3, TILE - 6, TILE - 5, '#8a9698', '#39484b');
        this.ctx.fillStyle = '#cbd2d0';
        this.ctx.fillRect(x + 4, y + 4, TILE - 8, 2);
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x + 15, y + 4, 2, TILE - 7);
        this.ctx.fillStyle = '#facc15';
        this.ctx.fillRect(x + 7, y + 9, 5, 2);
        this.ctx.fillRect(x + 20, y + 9, 5, 2);
      } else if (theme === 'cafeteria') {
        // Balcão térmico de merenda
        drawPixelBox(this.ctx, x + 2, y + 4, TILE - 4, TILE - 6, '#cdd5d2', '#52615f');
        drawPixelBox(this.ctx, x + 6, y + 8, TILE - 12, 10, '#d58a55', '#8d4e2e');
        this.ctx.fillStyle = '#ffedd5';
        this.ctx.fillRect(x + 7, y + 9, TILE - 14, 2);
      } else if (theme === 'library') {
        // Estantes de livros coloridos com prateleira e lombadas variadas
        drawPixelBox(this.ctx, x + 2, y + 2, TILE - 4, TILE - 4, '#78350f', '#451a03');
        this.ctx.fillStyle = '#5b2b11';
        this.ctx.fillRect(x + 3, y + 14, TILE - 6, 2);
        const bookColors = ['#ef4444', '#3b82f6', '#22c55e', '#facc15'];
        bookColors.forEach((color, bi) => {
          this.ctx.fillStyle = color;
          this.ctx.fillRect(x + 5 + bi * 6, y + 6, 4, 8);
          this.ctx.fillStyle = '#ffffff';
          this.ctx.fillRect(x + 5 + bi * 6, y + 8, 4, 2);
        });
      } else if (theme === 'dev') {
        // Bancada de laboratório com monitor e teclado
        drawPixelBox(this.ctx, x + 4, y + 5, TILE - 8, TILE - 9, '#578a9b', '#29495a');
        this.ctx.fillStyle = '#0f172a';
        this.ctx.fillRect(x + 7, y + 7, TILE - 14, 8);
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 9, y + 9, TILE - 18, 2);
      } else if (theme === 'manut') {
        // Bancada de oficina com grade perfurada
        drawPixelBox(this.ctx, x + 4, y + 6, TILE - 8, TILE - 11, '#c67845', '#714327');
        this.ctx.fillStyle = '#7c2d12';
        for (let i = 7; i < TILE - 6; i += 5) {
          this.ctx.fillRect(x + i, y + 9, 2, 2);
          this.ctx.fillRect(x + i, y + 15, 2, 2);
        }
      } else if (theme === 'adm') {
        // Arquivo/escritório com gavetas
        drawPixelBox(this.ctx, x + 4, y + 5, TILE - 8, TILE - 9, '#b4934c', '#62502c');
        this.ctx.fillStyle = '#854d0e';
        this.ctx.fillRect(x + 5, y + 11, TILE - 10, 2);
        this.ctx.fillRect(x + 5, y + 17, TILE - 10, 2);
        this.ctx.fillStyle = '#fde047';
        this.ctx.fillRect(x + 13, y + 8, 6, 2);
        this.ctx.fillRect(x + 13, y + 14, 6, 2);
      } else {
        // Servidor/rack com LEDs animados
        drawPixelBox(this.ctx, x + 4, y + 4, TILE - 8, TILE - 8, '#33324c', '#181824');
        this.ctx.fillStyle = (animTick + c) % 30 < 15 ? '#4ade80' : '#a855f7';
        this.ctx.fillRect(x + 8, y + 10, 4, 4);
        this.ctx.fillStyle = (animTick + c + 10) % 30 < 15 ? '#38bdf8' : '#facc15';
        this.ctx.fillRect(x + 18, y + 10, 4, 4);
      }
    } else if (tile === 4) {
      if (doorOrientation === 'front') {
        drawPixelBox(this.ctx, x + 2, y + 2, TILE - 4, TILE - 2, '#78350f', '#451a03');
        this.ctx.fillStyle = '#92400e';
        this.ctx.fillRect(x + 6, y + 6, TILE - 12, TILE - 8);
        drawPixelBox(this.ctx, x + TILE - 10, y + TILE / 2 - 2, 4, 4, '#fbbf24', '#854d0e');
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 6, y + 6, TILE - 12, 2);
      }
    } else if (tile === 6) {
      if (['courtyard', 'corridor', 'corridor2f'].includes(theme)) {
        drawPixelMat(this.ctx, x, y, TILE, TILE);
      } else {
        drawPixelBox(this.ctx, x + 2, y + 2, TILE - 4, TILE - 4, '#22a854', '#14532d');
        this.ctx.fillStyle = '#16a34a';
        this.ctx.fillRect(x + 6, y + 6, TILE - 12, TILE - 12);
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 10, y + 10, TILE - 20, 2);
      }
    } else if (tile === 8) {
      this.ctx.fillStyle = '#78350f';
      this.ctx.fillRect(x + 10, y + 18, 12, 14);
      this.ctx.fillStyle = '#5b341f';
      this.ctx.fillRect(x + 12, y + 20, 4, 10);
      drawPixelEllipse(this.ctx, x + TILE / 2, y + 12, 15, '#14532d', '#113c25');
      drawPixelEllipse(this.ctx, x + TILE / 2, y + 10, 12, '#15803d', '#14532d');
      drawPixelEllipse(this.ctx, x + TILE / 2 - 4, y + 8, 8, '#22a854', '#14532d');
      drawPixelEllipse(this.ctx, x + TILE / 2 + 5, y + 12, 7, '#22a854', '#14532d');
      if (theme === 'street') {
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 8, y + 8, 4, 2);
        this.ctx.fillRect(x + 20, y + 6, 4, 2);
        this.ctx.fillStyle = '#f472b6';
        this.ctx.fillRect(x + 5, y + 29, 2, 2);
        this.ctx.fillRect(x + 25, y + 30, 2, 2);
        this.ctx.fillStyle = '#facc15';
        this.ctx.fillRect(x + 6, y + 30, 2, 2);
        this.ctx.fillRect(x + 24, y + 28, 2, 2);
      }
    }
    this.ctx.restore();
  }

  drawSideOpening(
    x: number,
    y: number,
    width: number,
    height: number,
    side: 'left' | 'right',
    theme: string
  ): void {
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;

    const wallColor = WALL_COLORS[theme] ?? '#e6e9e7';
    const trimColor = TRIM_COLORS[theme] ?? '#C82333';
    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(x, y, width, 6);
    this.ctx.fillStyle = wallColor;
    this.ctx.fillRect(x + 2, y + 2, width - 4, 2);
    this.ctx.fillStyle = trimColor;
    this.ctx.fillRect(x + 4, y + 6, width - 8, 2);

    for (let step = 0; step < 3; step++) {
      this.ctx.fillStyle = step === 0 ? '#0f131d' : '#1e293b';
      const shadeX = side === 'left' ? x + step * 2 : x + width - 2 - step * 2;
      const shadeY = y + 10 + step * 2;
      this.ctx.fillRect(shadeX, shadeY, 2, height - 20 - step * 4);
    }

    const jambX = side === 'left' ? x + width - 8 : x + 2;
    drawPixelBox(this.ctx, jambX, y + 8, 6, height - 16, wallColor, '#181824');
    this.ctx.fillStyle = trimColor;
    this.ctx.fillRect(jambX + 2, y + 10, 2, height - 20);

    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(x + 2, y + height - 6, width - 4, 6);
    this.ctx.fillStyle = trimColor;
    this.ctx.fillRect(x + 4, y + height - 4, width - 8, 2);
    this.ctx.restore();
  }

  drawPartitionOpening(x: number, y: number, width: number, height: number, theme: string): void {
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(x + 2, y + 2, width - 4, 2);
    this.ctx.fillRect(x + 2, y + height - 4, width - 4, 2);
    drawPixelBox(
      this.ctx,
      x + width - 8,
      y + 4,
      6,
      height - 8,
      WALL_COLORS[theme] ?? '#e6e9e7',
      '#181824'
    );
    this.ctx.fillStyle = TRIM_COLORS[theme] ?? '#C82333';
    this.ctx.fillRect(x + width - 4, y + 6, 2, height - 12);
    this.ctx.restore();
  }

  drawTransitionMat(
    c: number,
    r: number,
    orientation: 'bottom' | 'left' | 'right',
    theme: string
  ): void {
    const x = c * TILE;
    const y = r * TILE;
    const colors = MAT_COLORS[theme] ?? { fill: '#9a3412', trim: '#f8f8f0' };
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;

    if (orientation === 'bottom') {
      drawPixelMat(this.ctx, x + 4, y + 2, 24, 30, colors);
    } else {
      const matX = orientation === 'left' ? x + 2 : x + TILE - 14;
      drawPixelMat(this.ctx, matX, y + 2, 12, 28, colors, 2);
    }

    this.ctx.restore();
  }

  drawInteriorBottomEdge(): void {
    this.ctx.save();
    this.ctx.fillStyle = '#181824';
    this.ctx.fillRect(0, (ROWS - 1) * TILE, COLS * TILE, 2);
    this.ctx.restore();
  }

  drawWideDoor(x: number, y: number, width: number, height: number): void {
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;

    this.ctx.fillStyle = '#2b1a14';
    this.ctx.fillRect(x, y, width, height);
    this.ctx.fillStyle = '#5b2b18';
    this.ctx.fillRect(x + 2, y + 2, width - 4, height - 2);
    this.ctx.fillStyle = '#78350f';
    this.ctx.fillRect(x + 6, y + 4, width - 12, height - 8);
    this.ctx.fillStyle = '#92400e';
    this.ctx.fillRect(x + 8, y + 6, width - 16, height - 12);

    this.ctx.fillStyle = '#ffedd5';
    this.ctx.fillRect(x + 8, y + 6, width - 16, 2);
    this.ctx.fillStyle = '#291810';
    this.ctx.fillRect(x + 8, y + height - 6, width - 16, 2);

    drawPixelBox(
      this.ctx,
      x + width - 14,
      y + Math.floor(height / 2) - 2,
      4,
      4,
      '#fbbf24',
      '#854d0e'
    );

    this.ctx.restore();
  }
}
