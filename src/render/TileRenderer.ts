import { COLS, TILE } from '../constants/game';

export class TileRenderer {
  private readonly ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  drawTile(c: number, r: number, tile: number, theme: string, animTick: number): void {
    const x = c * TILE;
    const y = r * TILE;

    if (theme === 'house') {
      // Quarto Indie — Piso de madeira tábua a tábua com veios orgânicos
      if (c >= 9) {
        this.ctx.fillStyle = (c + r) % 2 === 0 ? '#e0f2fe' : '#bae6fd';
      } else {
        this.ctx.fillStyle = ['#d97706', '#c2660a', '#b45309'][c % 3];
      }
      this.ctx.fillRect(x, y, TILE, TILE);
      if (c < 9) {
        this.ctx.strokeStyle = 'rgba(120, 53, 15, 0.35)';
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + TILE - 0.5);
        this.ctx.lineTo(x + TILE, y + TILE - 0.5);
        this.ctx.stroke();
        this.ctx.fillStyle = 'rgba(253, 230, 138, 0.25)';
        this.ctx.fillRect(x + 3, y + 4 + (r * 5 + c * 3) % 14, TILE - 8, 2);
      } else {
        this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        this.ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
      }
    } else if (theme === 'street') {
      if (tile === 9) {
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#172f50';
        this.ctx.fillRect(x, y + 27, TILE, 5);
        this.ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
        this.ctx.fillRect(x + ((c * 7) % 18), y + ((r * 11) % 20), 4, 2);
        if (r === 6) {
          this.ctx.fillStyle = '#facc15';
          this.ctx.fillRect(x + 5, y + 16, 22, 3);
        }
      } else {
        this.ctx.fillStyle = (c + r) % 2 === 0 ? '#cbd5e1' : '#94a3b8';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
        this.ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
      }
    } else if (theme === 'restaurant') {
      // Cantina Mexicana — Ladrilho terracota artesanal com brilho e junta
      this.ctx.fillStyle = ['#fef3c7', '#fed7aa', '#fdba74'][c % 3];
      this.ctx.beginPath();
      this.ctx.roundRect(x + 1, y + 1, TILE - 2, TILE - 2, 3);
      this.ctx.fill();
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      this.ctx.fillRect(x + 4, y + 4, TILE - 8, 3);
      this.ctx.fillStyle = 'rgba(180, 83, 9, 0.25)';
      this.ctx.fillRect(x + 6, y + TILE - 8, TILE - 12, 2);
    } else if (theme === 'courtyard') {
      // Piso intertravado em leque ensolarado da EEEP
      const shades = ['#e2e8f0', '#cbd5e1', '#d6dee8'];
      this.ctx.fillStyle = shades[(c + r) % 3];
      this.ctx.beginPath();
      this.ctx.roundRect(x + 1, y + 1, TILE - 2, TILE - 2, 4);
      this.ctx.fill();
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      this.ctx.fillRect(x + 4, y + 4, TILE - 10, 2);
    } else if (theme === 'corridor' || theme === 'corridor2f') {
      // Corredor EEEP — Cerâmica polida com reflexo diagonal
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#F5F7FA' : '#e2e8f0';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      this.ctx.beginPath();
      this.ctx.moveTo(x + 2, y + TILE - 2);
      this.ctx.lineTo(x + TILE - 2, y + 2);
      this.ctx.lineTo(x + TILE - 2, y + 8);
      this.ctx.lineTo(x + 8, y + TILE - 2);
      this.ctx.closePath();
      this.ctx.fill();
    } else if (theme === 'cafeteria') {
      // Refeitório — Placas de cimento queimado com junta seca
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#cbd5e1' : '#b8c2cc';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
      this.ctx.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
      this.ctx.fillStyle = 'rgba(241, 245, 249, 0.3)';
      this.ctx.fillRect(x + 6, y + 6, 6, 2);
    } else if (theme === 'library') {
      // Biblioteca — Lâmina de madeira de leitura com veios suaves
      this.ctx.fillStyle = ['#f3e8ff', '#e9d5ff', '#efdcff'][c % 3];
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = 'rgba(168, 85, 247, 0.18)';
      this.ctx.fillRect(x + 4, y + ((r * 7 + c * 5) % 18), TILE - 8, 2);
    } else if (theme === 'dev') {
      // Lab de Desenvolvimento — Piso técnico azul com grade de circuito
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#dbeafe' : '#cfe2ff';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)';
      this.ctx.beginPath();
      this.ctx.moveTo(x, y + 8);
      this.ctx.lineTo(x + TILE, y + 8);
      this.ctx.moveTo(x + 8, y);
      this.ctx.lineTo(x + 8, y + TILE);
      this.ctx.stroke();
      this.ctx.fillStyle = '#3b82f6';
      this.ctx.fillRect(x + 6, y + 6, 4, 4);
    } else if (theme === 'manut') {
      // Oficina — Piso industrial de borracha antiderrapante com tachas
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#ffedd5' : '#fed7aa';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = 'rgba(194, 65, 12, 0.35)';
      this.ctx.fillRect(x + 5, y + 5, 3, 3);
      this.ctx.fillRect(x + TILE - 8, y + TILE - 8, 3, 3);
    } else if (theme === 'adm') {
      // Administração — Carpete corporativo claro com trama fina
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#fef9c3' : '#fef08a';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = 'rgba(202, 138, 4, 0.2)';
      for (let i = 4; i < TILE; i += 6) {
        this.ctx.fillRect(x + i, y + 3, 1, TILE - 6);
      }
    } else {
      // Central de Redes — Piso elevado datacenter com grade de ventilação
      this.ctx.fillStyle = (c + r) % 2 === 0 ? '#ede9fe' : '#ddd6fe';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = 'rgba(109, 40, 217, 0.4)';
      for (let i = 6; i < TILE - 4; i += 5) {
        this.ctx.fillRect(x + 5, y + i, TILE - 10, 2);
      }
    }

    if (tile === 10) {
      this.ctx.fillStyle = '#0284c7';
      this.ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
      this.ctx.fillStyle = '#7dd3fc';
      const drop = (animTick % 16);
      this.ctx.fillRect(x + 8, y + 6 + (drop % 14), 2, 5);
      this.ctx.fillRect(x + 16, y + 10 + ((drop + 6) % 14), 2, 5);
      this.ctx.fillRect(x + 22, y + 6 + ((drop + 11) % 14), 2, 5);
    } else if (tile === 11) {
      if (theme === 'courtyard') {
        // Banco de praça estilizado — assento de ripas de madeira com pés
        this.ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 3, y + 5, TILE - 4, TILE - 6, 4);
        this.ctx.fill();
        this.ctx.fillStyle = '#92400e';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 2, y + 2, TILE - 4, TILE - 8, 3);
        this.ctx.fill();
        this.ctx.fillStyle = '#b45309';
        for (let s = 0; s < 3; s++) {
          this.ctx.fillRect(x + 4, y + 4 + s * 5, TILE - 8, 3);
        }
        this.ctx.fillStyle = 'rgba(253, 230, 138, 0.4)';
        this.ctx.fillRect(x + 4, y + 4, TILE - 8, 1);
      } else if (theme === 'cafeteria') {
        // Mesa redonda com prato e cadeiras turquesa
        this.ctx.fillStyle = '#14b8a6';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 5, y + 1, 9, 5, 2);
        this.ctx.roundRect(x + 18, y + 1, 9, 5, 2);
        this.ctx.roundRect(x + 5, y + TILE - 6, 9, 5, 2);
        this.ctx.roundRect(x + 18, y + TILE - 6, 9, 5, 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#f8fafc';
        this.ctx.beginPath();
        this.ctx.arc(x + TILE / 2, y + TILE / 2, 9, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#f97316';
        this.ctx.beginPath();
        this.ctx.arc(x + TILE / 2, y + TILE / 2, 5, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // Mesa de estudo da biblioteca com livro aberto e luminária
        this.ctx.fillStyle = '#92400e';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 2, y + 4, TILE - 4, TILE - 8, 3);
        this.ctx.fill();
        this.ctx.fillStyle = '#b45309';
        this.ctx.fillRect(x + 4, y + 6, TILE - 8, TILE - 12);
        this.ctx.fillStyle = '#fef3c7';
        this.ctx.fillRect(x + 8, y + 9, 7, 9);
        this.ctx.fillRect(x + 17, y + 9, 7, 9);
        this.ctx.fillStyle = '#facc15';
        this.ctx.beginPath();
        this.ctx.arc(x + TILE / 2, y + 6, 3, 0, Math.PI * 2);
        this.ctx.fill();
      }
    } else if (tile === 2) {
      this.ctx.fillStyle = '#4ade80';
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = '#16a34a';
      this.ctx.fillRect(x + 4, y + 8, 4, 6);
      this.ctx.fillRect(x + 18, y + 18, 4, 6);
      this.ctx.fillRect(x + 12, y + 4, 3, 5);
    } else if (tile === 1) {
      if (['courtyard', 'corridor', 'corridor2f', 'cafeteria', 'library'].includes(theme)) {
        // Paredes brancas da EEEP
        this.ctx.fillStyle = '#F5F7FA';
        this.ctx.fillRect(x, y, TILE, TILE);

        if (c === 0) {
          // Parede lateral esquerda (vertical)
          this.ctx.fillStyle = '#cbd5e1';
          this.ctx.fillRect(x + TILE - 5, y, 5, TILE);
          this.ctx.fillStyle = '#C82333';
          this.ctx.fillRect(x + 12, y, 4, TILE);
        } else if (c === COLS - 1) {
          // Parede lateral direita (vertical)
          this.ctx.fillStyle = '#cbd5e1';
          this.ctx.fillRect(x, y, 5, TILE);
          this.ctx.fillStyle = '#C82333';
          this.ctx.fillRect(x + 16, y, 4, TILE);
        } else {
          // Paredes superior e inferior (horizontal)
          this.ctx.fillStyle = '#cbd5e1';
          this.ctx.fillRect(x, y + TILE - 5, TILE, 5);
          this.ctx.fillStyle = '#C82333';
          this.ctx.fillRect(x, y + 14, TILE, 4);
        }
      } else {
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#1e293b';
        this.ctx.fillRect(x, y + TILE - 6, TILE, 6);
        this.ctx.fillStyle = '#475569';
        this.ctx.fillRect(x + 2, y + 2, TILE - 4, 4);
      }
    } else if (tile === 3) {
      this.ctx.fillStyle = '#475569';
      this.ctx.beginPath();
      this.ctx.roundRect(x + 2, y + 4, TILE - 4, TILE - 6, 3);
      this.ctx.fill();
      if (theme === 'restaurant') {
        // Balcão cantina com toalha e brilho
        this.ctx.fillStyle = '#ea580c';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 4, y + 6, TILE - 8, TILE - 10, 3);
        this.ctx.fill();
        this.ctx.fillStyle = 'rgba(255, 237, 213, 0.6)';
        this.ctx.fillRect(x + 6, y + 8, TILE - 12, 3);
      } else if (theme === 'corridor' || theme === 'corridor2f') {
        // Lockers (armários cinzas) nos corredores
        this.ctx.fillStyle = '#8C929A';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 3, y + 3, TILE - 6, TILE - 5, 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#cbd5e1';
        this.ctx.fillRect(x + 4, y + 4, TILE - 8, 2);
        this.ctx.fillStyle = '#334155';
        this.ctx.fillRect(x + 15, y + 4, 2, TILE - 7);
        this.ctx.fillStyle = '#facc15';
        this.ctx.fillRect(x + 7, y + 9, 5, 2);
        this.ctx.fillRect(x + 20, y + 9, 5, 2);
      } else if (theme === 'cafeteria') {
        // Balcão térmico de merenda
        this.ctx.fillStyle = '#e2e8f0';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 2, y + 4, TILE - 4, TILE - 6, 3);
        this.ctx.fill();
        this.ctx.fillStyle = '#f97316';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 6, y + 8, TILE - 12, 10, 2);
        this.ctx.fill();
        this.ctx.fillStyle = 'rgba(255, 237, 213, 0.7)';
        this.ctx.fillRect(x + 7, y + 9, TILE - 14, 2);
      } else if (theme === 'library') {
        // Estantes de livros coloridos com prateleira e lombadas variadas
        this.ctx.fillStyle = '#78350f';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 2, y + 2, TILE - 4, TILE - 4, 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#5b2b11';
        this.ctx.fillRect(x + 3, y + 14, TILE - 6, 2);
        const bookColors = ['#ef4444', '#3b82f6', '#22c55e', '#facc15'];
        bookColors.forEach((color, bi) => {
          this.ctx.fillStyle = color;
          this.ctx.fillRect(x + 5 + bi * 6, y + 6, 4, 8);
          this.ctx.fillStyle = 'rgba(255,255,255,0.5)';
          this.ctx.fillRect(x + 5 + bi * 6, y + 8, 4, 1);
        });
      } else if (theme === 'dev') {
        // Bancada de laboratório com monitor e teclado
        this.ctx.fillStyle = '#0ea5e9';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 4, y + 5, TILE - 8, TILE - 9, 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#0f172a';
        this.ctx.fillRect(x + 7, y + 7, TILE - 14, 8);
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 9, y + 9, TILE - 18, 2);
      } else if (theme === 'manut') {
        // Bancada de oficina com grade perfurada
        this.ctx.fillStyle = '#f97316';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 4, y + 6, TILE - 8, TILE - 11, 2);
        this.ctx.fill();
        this.ctx.fillStyle = 'rgba(124, 45, 18, 0.6)';
        for (let i = 7; i < TILE - 6; i += 5) {
          this.ctx.fillRect(x + i, y + 9, 2, 2);
          this.ctx.fillRect(x + i, y + 15, 2, 2);
        }
      } else if (theme === 'adm') {
        // Arquivo/escritório com gavetas
        this.ctx.fillStyle = '#ca8a04';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 4, y + 5, TILE - 8, TILE - 9, 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#854d0e';
        this.ctx.fillRect(x + 5, y + 11, TILE - 10, 2);
        this.ctx.fillRect(x + 5, y + 17, TILE - 10, 2);
        this.ctx.fillStyle = '#fde047';
        this.ctx.fillRect(x + 13, y + 8, 6, 2);
        this.ctx.fillRect(x + 13, y + 14, 6, 2);
      } else {
        // Servidor/rack com LEDs animados
        this.ctx.fillStyle = '#1e1b4b';
        this.ctx.beginPath();
        this.ctx.roundRect(x + 4, y + 4, TILE - 8, TILE - 8, 2);
        this.ctx.fill();
        this.ctx.fillStyle = (animTick + c) % 30 < 15 ? '#4ade80' : '#a855f7';
        this.ctx.fillRect(x + 8, y + 10, 4, 4);
        this.ctx.fillStyle = (animTick + c + 10) % 30 < 15 ? '#38bdf8' : '#facc15';
        this.ctx.fillRect(x + 18, y + 10, 4, 4);
      }
    } else if (tile === 4) {
      this.ctx.fillStyle = '#78350f';
      this.ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 2);
      this.ctx.fillStyle = '#92400e';
      this.ctx.fillRect(x + 6, y + 6, TILE - 12, TILE - 8);
      this.ctx.fillStyle = '#fbbf24';
      this.ctx.beginPath();
      this.ctx.arc(x + TILE - 8, y + TILE / 2, 3, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.fillStyle = 'rgba(255,255,255,0.25)';
      this.ctx.fillRect(x + 6, y + 6, TILE - 12, 3);
    } else if (tile === 6) {
      if (['courtyard', 'corridor', 'corridor2f'].includes(theme)) {
        // Faixa lateral de piso vermelho sob as marquises (do JSON)
        this.ctx.fillStyle = '#C82333';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        this.ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
      } else {
        this.ctx.fillStyle = '#22c55e';
        this.ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 4);
        this.ctx.fillStyle = '#16a34a';
        this.ctx.fillRect(x + 6, y + 6, TILE - 12, TILE - 12);
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 10, y + 10, TILE - 20, 2);
      }
    } else if (tile === 8) {
      this.ctx.fillStyle = '#78350f';
      this.ctx.fillRect(x + 10, y + 18, 12, 14);
      this.ctx.fillStyle = '#5b341f';
      this.ctx.fillRect(x + 12, y + 20, 3, 10);
      this.ctx.fillStyle = '#14532d';
      this.ctx.beginPath();
      this.ctx.arc(x + TILE / 2, y + 12, 15, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.fillStyle = '#15803d';
      this.ctx.beginPath();
      this.ctx.arc(x + TILE / 2, y + 10, 12, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.fillStyle = '#22c55e';
      this.ctx.beginPath();
      this.ctx.arc(x + TILE / 2 - 4, y + 8, 8, 0, Math.PI * 2);
      this.ctx.arc(x + TILE / 2 + 5, y + 12, 7, 0, Math.PI * 2);
      this.ctx.fill();
      if (theme === 'street') {
        this.ctx.fillStyle = '#4ade80';
        this.ctx.fillRect(x + 8, y + 9, 3, 2);
        this.ctx.fillRect(x + 21, y + 6, 3, 2);
        this.ctx.fillStyle = '#f472b6';
        this.ctx.fillRect(x + 5, y + 29, 2, 2);
        this.ctx.fillRect(x + 25, y + 30, 2, 2);
        this.ctx.fillStyle = '#facc15';
        this.ctx.fillRect(x + 7, y + 31, 2, 1);
        this.ctx.fillRect(x + 23, y + 28, 2, 1);
      }
    }
  }
}
