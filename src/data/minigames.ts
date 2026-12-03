export const DEV_M1_QUESTIONS = [
  {
    code: 'if (nota ___ 10) { ... }',
    options: ['=', '===', '!=='],
    answer: 1
  },
  {
    code: 'total = ___ + preco;',
    options: ['quantidade', 'console', 'return'],
    answer: 0
  },
  {
    code: 'alunos[___] // "Helena"',
    options: ['0', '1', '2'],
    answer: 1
  }
];

export function getDevM2Steps(hero: string): string[] {
  return [
    `Ler as notas de ${hero}`,
    'Calcular a média das notas',
    'Verificar se a média é maior ou igual a 7',
    'Exibir o resultado da aprovação'
  ];
}

export const DEV_M2_SHUFFLE_ORDER = [2, 0, 3, 1];

export const MANUT_M1_DIAGNOSTICS = [
  { defect: 'Liga sem vídeo', answer: 'Memória RAM' },
  { defect: 'Desligando por calor', answer: 'Cooler' },
  { defect: 'Sistema muito lento', answer: 'SSD' }
];

export const MANUT_M1_OPTIONS = ['Memória RAM', 'Cooler', 'SSD'];

export const MANUT_M2_PARTS = ['Memória RAM', 'SSD', 'Cooler'];

export const MANUT_M2_CONFIG = {
  greenStart: 42,
  greenEnd: 58,
  markerStep: 1.4,
  frameInterval: 18
};

export const ADM_M1_FORMULAS = [
  '=SOMA(B1:B3)',
  '=MÉDIA(B1:B3)',
  '=MÁXIMO(B1:B3)'
];

export const ADM_M1_ROUNDS = [
  { goal: 'Somar vendas', values: [120, 80, 50], answer: 0 },
  { goal: 'Média das notas', values: [8, 6, 10], answer: 1 },
  { goal: 'Maior valor do caixa', values: [450, 900, 650], answer: 2 }
];

export const ADM_M2_ROUNDS = [
  {
    targetRow: 1,
    fix: '=SOMA(B1:B3)',
    rows: [
      { cell: 'B1', formula: '120', result: '120' },
      { cell: 'B2', formula: 'SOMA(B1:B3)', result: '#ERRO!' },
      { cell: 'B3', formula: '80', result: '80' },
      { cell: 'B4', formula: '=B1+B3', result: '200' }
    ]
  },
  {
    targetRow: 2,
    fix: '=SOMA(B1:B3)',
    rows: [
      { cell: 'B1', formula: '120', result: '120' },
      { cell: 'B2', formula: '80', result: '80' },
      { cell: 'B3', formula: '=TOTAL(B1:B3)', result: '#ERRO!' },
      { cell: 'B4', formula: '=B1+B2+B3', result: '200' }
    ]
  },
  {
    targetRow: 3,
    fix: '=B2/B1',
    rows: [
      { cell: 'B1', formula: '10', result: '10' },
      { cell: 'B2', formula: '20', result: '20' },
      { cell: 'B3', formula: '0', result: '0' },
      { cell: 'B4', formula: '=B2/B3', result: '#DIV/0!' }
    ]
  }
];

export const REDES_M1_SEQUENCES = [
  ['up', 'right', 'down', 'left'],
  ['left', 'up', 'right', 'down'],
  ['down', 'left', 'up', 'right']
] as const;

export const REDES_M2_CONNECTIONS = [
  { label: 'Portal Escolar HTTPS', action: 'a', legitimate: true },
  { label: 'premio_gratis.exe', action: 'b', legitimate: false },
  { label: 'Backup da Secretaria', action: 'a', legitimate: true },
  { label: 'Pacote DDoS', action: 'b', legitimate: false }
] as const;
