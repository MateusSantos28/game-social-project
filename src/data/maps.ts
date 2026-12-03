// O grid contém apenas piso, limites estruturais e portais.
// As decorações, colisões de móveis e interações ficam em labDecorations.ts.

export const MAPS = {
  house: {
    theme: 'house',
    areaLabel: 'QUARTO',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,1,1,4,1,1,1,1,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 3, y: 9, to: 'street', tx: 2, ty: 4, dir: 'down', requiresShower: true }
    ],
    entities: []
  },

  // 2. RUA A CAMINHO DA EEEP JAIME ALENCAR
  street: {
    theme: 'street',
    areaLabel: 'RUA NATALI 132',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,4,1,1,1,4,1,1,1,4,4,1,1,1],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 2, y: 3, to: 'house', tx: 3, ty: 8, dir: 'up' },
      { x: 6, y: 3, to: 'restaurant', tx: 7, ty: 8, dir: 'up' },
      { x: 11, y: 4, to: 'courtyard', tx: 7, ty: 8, dir: 'up' }
    ],
    entities: []
  },

  // 3. RESTAURANTE "ARRIBA SR CARLOS"
  restaurant: {
    theme: 'restaurant',
    areaLabel: 'ARRIBA SR. CARLOS',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 7, y: 9, to: 'street', tx: 6, ty: 4, dir: 'down' }
    ],
    entities: []
  },

  // 4. PÁTIO CENTRAL DA ESCOLA (Inspirado no JSON: piso intertravado, faixas vermelhas, bancos com palmeiras e acessos aos corredores e refeitório)
  courtyard: {
    theme: 'courtyard',
    areaLabel: 'PÁTIO CENTRAL',
    grid: [
      [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 6, y: 0, to: 'corridor_1f', tx: 6, ty: 8, dir: 'up' },
      { x: 7, y: 0, to: 'corridor_1f', tx: 7, ty: 8, dir: 'up' },
      { x: 8, y: 0, to: 'corridor_1f', tx: 8, ty: 8, dir: 'up' },
      { x: 0, y: 4, to: 'cafeteria', tx: 13, ty: 4, dir: 'left' },
      { x: 0, y: 5, to: 'cafeteria', tx: 13, ty: 5, dir: 'left' },
      { x: 14, y: 4, to: 'library', tx: 1, ty: 4, dir: 'right' },
      { x: 14, y: 5, to: 'library', tx: 1, ty: 5, dir: 'right' },
      { x: 7, y: 9, to: 'street', tx: 11, ty: 5, dir: 'down' }
    ],
    entities: []
  },

  // 5. CORREDOR DO TÉRREO (Conecta Pátio -> Oficina de Manutenção, Sala de Administração e Escada para o 2º Andar)
  corridor_1f: {
    theme: 'corridor',
    areaLabel: 'CORREDOR TÉRREO',
    grid: [
      [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1]
    ],
    portals: [
      { x: 6, y: 0, to: 'corridor_2f', tx: 6, ty: 8, dir: 'up' },
      { x: 7, y: 0, to: 'corridor_2f', tx: 7, ty: 8, dir: 'up' },
      { x: 8, y: 0, to: 'corridor_2f', tx: 8, ty: 8, dir: 'up' },
      { x: 0, y: 3, to: 'manut', tx: 7, ty: 8, dir: 'up' },
      { x: 0, y: 4, to: 'manut', tx: 7, ty: 8, dir: 'up' },
      { x: 14, y: 3, to: 'adm', tx: 7, ty: 8, dir: 'up' },
      { x: 14, y: 4, to: 'adm', tx: 7, ty: 8, dir: 'up' },
      { x: 6, y: 9, to: 'courtyard', tx: 6, ty: 1, dir: 'down' },
      { x: 7, y: 9, to: 'courtyard', tx: 7, ty: 1, dir: 'down' },
      { x: 8, y: 9, to: 'courtyard', tx: 8, ty: 1, dir: 'down' }
    ],
    entities: []
  },

  // 6. CORREDOR DO 2º ANDAR (Guarda-corpos vermelhos, lockers e acesso ao Lab. Desenvolvimento e Central de Redes)
  corridor_2f: {
    theme: 'corridor2f',
    areaLabel: 'CORREDOR 2º ANDAR',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,4,4,4,1,1,1,1,1,1]
    ],
    portals: [
      { x: 0, y: 3, to: 'dev', tx: 7, ty: 8, dir: 'up' },
      { x: 0, y: 4, to: 'dev', tx: 7, ty: 8, dir: 'up' },
      { x: 14, y: 3, to: 'redes', tx: 7, ty: 8, dir: 'up' },
      { x: 14, y: 4, to: 'redes', tx: 7, ty: 8, dir: 'up' },
      { x: 6, y: 9, to: 'corridor_1f', tx: 6, ty: 1, dir: 'down' },
      { x: 7, y: 9, to: 'corridor_1f', tx: 7, ty: 1, dir: 'down' },
      { x: 8, y: 9, to: 'corridor_1f', tx: 8, ty: 1, dir: 'down' }
    ],
    entities: []
  },

  // 7. REFEITÓRIO DA ESCOLA (Inspirado no JSON: estrutura metálica verde, cobogós, mesas claras com cadeiras turquesa e balcão de merenda)
  cafeteria: {
    theme: 'cafeteria',
    areaLabel: 'REFEITÓRIO',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,4],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 14, y: 4, to: 'courtyard', tx: 1, ty: 4, dir: 'right' },
      { x: 14, y: 5, to: 'courtyard', tx: 1, ty: 5, dir: 'right' }
    ],
    entities: []
  },

  // 8. BIBLIOTECA & SALA DE ESTUDOS
  library: {
    theme: 'library',
    areaLabel: 'BIBLIOTECA',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [4,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ],
    portals: [
      { x: 0, y: 4, to: 'courtyard', tx: 13, ty: 4, dir: 'left' },
      { x: 0, y: 5, to: 'courtyard', tx: 13, ty: 5, dir: 'left' }
    ],
    entities: []
  },

  // 9. SALA DE DESENVOLVIMENTO (2º Andar - Esquerda)
  dev: {
    theme: 'dev',
    areaLabel: 'LAB. DE DESENVOLVIMENTO',
    areaKey: 'dev',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [{ x: 7, y: 9, to: 'corridor_2f', tx: 1, ty: 3, dir: 'right' }],
    entities: []
  },

  // 10. OFICINA DE MANUTENÇÃO (Térreo - Esquerda)
  manut: {
    theme: 'manut',
    areaLabel: 'OFICINA DE MANUTENÇÃO',
    areaKey: 'manut',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [{ x: 7, y: 9, to: 'corridor_1f', tx: 1, ty: 3, dir: 'right' }],
    entities: []
  },

  // 11. SALA DE ADMINISTRAÇÃO (Térreo - Direita)
  adm: {
    theme: 'adm',
    areaLabel: 'LAB. DE ADMINISTRAÇÃO',
    areaKey: 'adm',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [{ x: 7, y: 9, to: 'corridor_1f', tx: 13, ty: 3, dir: 'left' }],
    entities: []
  },

  // 12. CENTRAL DE REDES (2º Andar - Direita)
  redes: {
    theme: 'redes',
    areaLabel: 'LAB. DE REDES',
    areaKey: 'redes',
    grid: [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,4,1,1,1,1,1,1,1]
    ],
    portals: [{ x: 7, y: 9, to: 'corridor_2f', tx: 13, ty: 3, dir: 'left' }],
    entities: []
  }
};
