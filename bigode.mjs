import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Paleta extraída diretamente do sprite helena.png enviado como inspiração
const PALETTE = {
  '.': [0, 0, 0, 0],         // Transparente
  'K': [1, 1, 1, 255],       // Preto (contorno roupa/rosto, olhos e sapatos)
  'Y': [254, 242, 1, 255],   // Amarelo vivo da borda/aba do chapéu
  'G': [191, 182, 32, 255],  // Amarelo-oliva da copa do chapéu
  'O': [179, 161, 10, 255],  // Oliva escuro (contorno e sombra do chapéu)
  'H': [228, 91, 18, 255],   // Laranja vibrante do cabelo
  'h': [191, 77, 15, 255],   // Laranja-queimado (sombra e mechas do cabelo)
  'S': [218, 162, 131, 255], // Pele pêssego
  's': [138, 103, 83, 255],  // Sombra suave da pele / sobrancelha
  'd': [147, 88, 58, 255],   // Sombra quente da pele / nariz
  'r': [87, 52, 34, 255],    // Contorno marrom (braços, mãos e ponta do nariz)
  'P': [180, 48, 158, 255],  // Blusa magenta clara
  'p': [144, 17, 125, 255],  // Blusa magenta sombra
  'm': [70, 7, 62, 255],     // Sombra profunda da blusa
  'B': [58, 10, 158, 255],   // Calça índigo-violeta
  'b': [38, 5, 112, 255],    // Calça índigo sombra
};

// =========================================================
// LINHA 0: FRENTE (DOWN)
// =========================================================
const DOWN_IDLE = [
  '................................',
  '................................',
  '................................',
  '...........OOOOOOOOOO...........',
  '.........OOYYYYYYYYYYOO.........',
  '........OYYYGGGGGGGGYYYO........',
  '........YYYGGGGGGGGGGYYY........',
  '.......OYYGGGGOOOOGGGGYYO.......',
  '......OYYGGOOOOOOOOOOGGYYO......',
  '......YYYOOOOOOOOOOOOOOYYY......',
  '......OHHhHHHHhHHhHHHHhHHO......',
  '......HHhHHssSSSSSSssHHhHH......',
  '.....HHhHHsSSSSSSSSSSsHHhHH.....',
  '.....HhHHhsSSKSSSSKSSshHHhH.....',
  '.....HHhHhsSSKSSSSKSSshHhHH.....',
  '.....hHHhhsSSSSSSSSSSshHHhh.....',
  '.....hHhHhdssSSSSSSssdhHhHh.....',
  '......hHhH.KKKKKKKKKK.HhHh......',
  '.....h.HHhKmmPPPPPPmmKhHH.h.....',
  '.....hHHh.KPPPPPPppPPK.hHHh.....',
  '......Hh.rKPPPPPpppPPKr.hH......',
  '........rSKPPPPppppPPKSr........',
  '........rSKPPPppppppPKSr........',
  '.........rKKPPppppppKKr.........',
  '..........KKKKKKKKKKKK..........',
  '...........KBBK..KbbK...........',
  '...........KBbK..KbbK...........',
  '............KK....KK............',
  '................................',
  '................................',
  '................................',
  '................................',
];

const DOWN_WALK1 = [
  ...DOWN_IDLE.slice(0, 19),
  '.....hHHrSKPPPPPPppPPK.hHHh.....',
  '......HhrSKPPPPPpppPPKr.hH......',
  '.........rKPPPPppppPPKSr........',
  '..........KPPPppppppPKSr........',
  '..........KKPPppppppKKr.........',
  '..........KKKKKKKKKKKK..........',
  '...........KbbK..KBBK...........',
  '............KK...KBbK...........',
  '..................KK............',
  '................................',
  '................................',
  '................................',
  '................................',
];

const DOWN_WALK2 = [
  ...DOWN_IDLE.slice(0, 19),
  '.....hHHh.KPPPPPPppPPKSrHHh.....',
  '......Hh.rKPPPPPpppPPKSrHh......',
  '........rSKPPPPppppPPKr.........',
  '........rSKPPPppppppPK..........',
  '.........rKKPPppppppKK..........',
  '..........KKKKKKKKKKKK..........',
  '...........KBBK..KbbK...........',
  '...........KBbK...KK............',
  '............KK..................',
  '................................',
  '................................',
  '................................',
  '................................',
];

// =========================================================
// LINHA 1: DIREITA (RIGHT) - Baseado fielmente no helena.png
// =========================================================
const RIGHT_IDLE = [
  '................................',
  '................................',
  '................................',
  '...........OOOOOOOOO............',
  '..........OYYYYYYYYYOO..........',
  '.........OYYYGGGGGGYYYO.........',
  '.........YYYGGGGGGGOOYYO........',
  '........OYYGGGGGGGOOOYYO........',
  '........YYGGGGGGOOOOOOYYO.......',
  '.......OYYGGGGOOOOOOOOOYYO......',
  '.......YYGGhHHHHhhHHHhKKO.......',
  '........HHhHHhhhHHHhssK.........',
  '.......HHHHhhHhHHhssSSK.........',
  '.......HHhHhHhHHhsSKSSK.........',
  '.......HhhHhHHHHhSSKSSr.........',
  '.......HhHHhhHHSSSSSSSr.........',
  '.......hHHhhhhSSSSSSSd..........',
  '........HhHhHhKhKKKKK...........',
  '......h.HhH.hHHhmpK.............',
  '......hHHH.KPhhSrppK............',
  '.......Hh..KPrSSrPpK............',
  '...........KPrSSrPpK............',
  '...........KPPrrPppK............',
  '...........KKPPppppK............',
  '............KKKKKKK.............',
  '..............KBbK..............',
  '..............KBbK..............',
  '...............KK...............',
  '................................',
  '................................',
  '................................',
  '................................',
];

const RIGHT_WALK1 = [
  ...RIGHT_IDLE.slice(0, 18),
  '......h.HhH.hHHhmpK.............',
  '......hHHH.KPhhPpppK............',
  '.......Hh..KrSSrPPpK............',
  '...........KrSSrPppK............',
  '...........KPrrPpppK............',
  '...........KKPPppppK............',
  '............KKKKKKK.............',
  '...........KBbK.KBbK............',
  '..........KBbK...KBbK...........',
  '...........KK.....KK............',
  '................................',
  '................................',
  '................................',
  '................................',
];

const RIGHT_WALK2 = [
  ...RIGHT_IDLE.slice(0, 18),
  '......h.HhH.hHHhmpK.............',
  '......hHHH.KPhhPpppK............',
  '.......Hh..KPPPrSSrK............',
  '...........KPPprSSrK............',
  '...........KPPpprrPK............',
  '...........KKPPppppK............',
  '............KKKKKKK.............',
  '............KbbKKBBK............',
  '............KbbK.KBbK...........',
  '.............KK...KK............',
  '................................',
  '................................',
  '................................',
  '................................',
];

// =========================================================
// LINHA 3: COSTAS (UP)
// =========================================================
const UP_IDLE = [
  '................................',
  '................................',
  '................................',
  '...........OOOOOOOOOO...........',
  '.........OOYYYYYYYYYYOO.........',
  '........OYYYGGGGGGGGYYYO........',
  '........YYYGGGGGGGGGGYYY........',
  '.......OYYGGGGOOOOGGGGYYO.......',
  '......OYYGGOOOOOOOOOOGGYYO......',
  '......YYYOOOOOOOOOOOOOOYYY......',
  '......OHHhHHHHhHHhHHHHhHHO......',
  '......HHhHHHHhHHHHhHHHHhHH......',
  '.....HHhHHhHHHHHHHHHHhHHhHH.....',
  '.....HhHHHHHhHHHHHHhHHHHHhH.....',
  '.....HHhHHhHHHHhhHHHHhHHhHH.....',
  '.....hHHhHHHHhHHHHhHHHHhHHh.....',
  '.....hHhHHhHHHHhhHHHHhHHhHh.....',
  '......hHhHHHhHHHHHHhHHHhHh......',
  '.....h.HHhHhhHHHHHHhhHhHH.h.....',
  '.....hHHh.hHHhhHHhhHHh.hHHh.....',
  '......Hh.rKhHHhHHhHHhKr.hH......',
  '........rSKPPPphhpPPPKSr........',
  '........rSKPPppppppPPKSr........',
  '.........rKKPPppppppKKr.........',
  '..........KKKKKKKKKKKK..........',
  '...........KBBK..KbbK...........',
  '...........KBbK..KbbK...........',
  '............KK....KK............',
  '................................',
  '................................',
  '................................',
  '................................',
];

const UP_WALK1 = [
  ...UP_IDLE.slice(0, 19),
  '.....hHHrShHHhhHHhhHHh.hHHh.....',
  '......HhrSKhHHhHHhHHhKr.hH......',
  '.........rKPPPphhpPPPKSr........',
  '..........KPPppppppPPKSr........',
  '..........KKPPppppppKKr.........',
  ...DOWN_WALK1.slice(24),
];

const UP_WALK2 = [
  ...UP_IDLE.slice(0, 19),
  '.....hHHh.hHHhhHHhhHHhSrHHh.....',
  '......Hh.rKhHHhHHhHHhKSrHh......',
  '........rSKPPPphhpPPPKr.........',
  '........rSKPPppppppPPK..........',
  '.........rKKPPppppppKK..........',
  ...DOWN_WALK2.slice(24),
];

const mirror = (grid) => grid.map((row) => row.split('').reverse().join(''));

// Mesma ordem 4x4 do bryan.png:
// Linha 0: Frente | Linha 1: Direita | Linha 2: Esquerda | Linha 3: Costas
const SHEET = [
  [DOWN_IDLE, DOWN_WALK1, DOWN_IDLE, DOWN_WALK2],
  [RIGHT_IDLE, RIGHT_WALK1, RIGHT_IDLE, RIGHT_WALK2],
  [mirror(RIGHT_IDLE), mirror(RIGHT_WALK1), mirror(RIGHT_IDLE), mirror(RIGHT_WALK2)],
  [UP_IDLE, UP_WALK1, UP_IDLE, UP_WALK2],
];

const WIDTH = 128;
const HEIGHT = 128;
const raw = Buffer.alloc((WIDTH * 4 + 1) * HEIGHT);

for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4; c++) {
    const frame = SHEET[r][c];
    for (let y = 0; y < 32; y++) {
      if (frame[y].length !== 32) {
        throw new Error(`Quadro [${r},${c}] linha ${y} tem ${frame[y].length} colunas`);
      }
      const py = r * 32 + y;
      const rowOffset = py * (WIDTH * 4 + 1);
      raw[rowOffset] = 0;
      for (let x = 0; x < 32; x++) {
        const px = c * 32 + x;
        const color = PALETTE[frame[y][x]];
        if (!color) {
          throw new Error(`Cor '${frame[y][x]}' inexistente em [${r},${c}]`);
        }
        const idx = rowOffset + 1 + px * 4;
        raw[idx] = color[0];
        raw[idx + 1] = color[1];
        raw[idx + 2] = color[2];
        raw[idx + 3] = color[3];
      }
    }
  }
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let k = 0; k < 8; k++) {
      crc = (crc & 1) ? (0xedb88320 ^ (crc >>> 1)) : (crc >>> 1);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(WIDTH, 0);
ihdr.writeUInt32BE(HEIGHT, 4);
ihdr[8] = 8;
ihdr[9] = 6; // RGBA

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);

const outPath = path.join('public', 'sprites', 'helena.png');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, png);
console.log(`Gerado com sucesso: ${outPath} (${WIDTH}x${HEIGHT})`);