import type { BossData } from '../types/game';

type BossArea = 'dev' | 'manut' | 'adm' | 'redes';

interface BossCast {
  heroKey: string;
  heroName: string;
  heroUpper: string;
  guideKey: string;
  guideUpper: string;
}

export function getBossData(area: BossArea, cast: BossCast) {
  const isHelena = cast.heroKey === 'helena';
  const table: Record<BossArea, BossData> = {
    dev: {
      name: 'FALCÃO & ALYSSON',
      char1: 'falcao',
      char2: 'alysson',
      creatureKey: 'bug_dev',
      creatureName: 'BUG CRÍTICO 500',
      theme: 'theme-dev',
      maxHp: 145,
      intro: [
        {
          speaker: 'FALCÃO & ALYSSON',
          char: 'falcao',
          char2: 'alysson',
          text: `Mandou bem, ${cast.heroName}! Hora do deploy final contra Dev!`
        },
        {
          speaker: cast.heroUpper,
          char: cast.heroKey,
          text: `${isHelena ? 'Pronta' : 'Pronto'}! Meu raciocínio está afiado!`
        },
        {
          speaker: cast.guideUpper,
          char: cast.guideKey,
          text: `Aperte A na faixa verde para dano crítico. Use Debugar contra Bugs!`
        },
        {
          speaker: 'FALCÃO & ALYSSON',
          char: 'falcao',
          char2: 'alysson',
          text: 'Chega de papo! Vamos testar sua lógica no Loop Infinito!'
        }
      ],
      winText: `Código impecável, ${cast.heroName}! Insígnia do Código conquistada!`
    },
    manut: {
      name: 'IGOR & LEÔNCIO',
      char1: 'igor',
      char2: 'leoncio',
      creatureKey: 'bsod_manut',
      creatureName: 'TITÃ DA TELA AZUL',
      theme: 'theme-manut',
      maxHp: 150,
      intro: [
        {
          speaker: 'LEÔNCIO',
          char: 'leoncio',
          char2: 'igor',
          text: 'Achamos a pasta térmica! O PC vai respirar de novo.'
        },
        {
          speaker: 'IGOR',
          char: 'igor',
          text: `Você montou o PC, ${cast.heroName}. Agora enfrente nosso calor!`
        },
        {
          speaker: cast.guideUpper,
          char: cast.guideKey,
          text: `Use Pasta Térmica para esfriar e Overclock Turbo para atacar!`
        },
        {
          speaker: 'LEÔNCIO & IGOR',
          char: 'leoncio',
          char2: 'igor',
          text: 'Parafusos apertados? Então aguente nossa sobrecarga!'
        }
      ],
      winText: 'PC gelado e montagem perfeita! Insígnia do Hardware conquistada!'
    },
    adm: {
      name: 'MARYANNE & WENDILA',
      char1: 'maryanne',
      char2: 'wendila',
      creatureKey: 'ref_adm',
      creatureName: 'CAOS DO #REF!',
      theme: 'theme-adm',
      maxHp: 145,
      intro: [
        {
          speaker: 'MARYANNE',
          char: 'maryanne',
          char2: 'wendila',
          text: `Fluxo de caixa fechado e Kanban em dia, ${cast.heroName}! Excel é poderoso!`
        },
        {
          speaker: 'WENDILA',
          char: 'wendila',
          text: 'Agora encare decisões de negócio sob pressão!'
        },
        {
          speaker: cast.guideUpper,
          char: cast.guideKey,
          text: 'Use Pitch Rápido e Investir na alta. ROI Máximo pede verba cheia!'
        },
        {
          speaker: 'MARYANNE & WENDILA',
          char: 'maryanne',
          char2: 'wendila',
          text: `Auditoria iniciada! Prove que você é ${isHelena ? 'gestora' : 'gestor'}!`
        }
      ],
      winText: `Gestão brilhante, ${cast.heroName}! Insígnia da Gestão conquistada!`
    },
    redes: {
      name: 'DUDU & ALISSON',
      char1: 'dudu',
      char2: 'alisson',
      creatureKey: 'ddos_redes',
      creatureName: 'ENXAME DDoS',
      theme: 'theme-redes',
      maxHp: 155,
      intro: [
        {
          speaker: 'DUDU & ALISSON',
          char: 'dudu',
          char2: 'alisson',
          text: `Cabos certos e firewall ligado, ${cast.heroName}! Agora, teste sua rota.`
        },
        {
          speaker: cast.heroUpper,
          char: cast.heroKey,
          text: 'Minha conexão está firme. Podem mandar o tráfego!'
        },
        {
          speaker: cast.guideUpper,
          char: cast.guideKey,
          text: 'Use Port Scan para abrir caminho. Estabilizar Rota reduz Ping!'
        },
        {
          speaker: 'DUDU & ALISSON',
          char: 'dudu',
          char2: 'alisson',
          text: 'Switches ligados! Vamos ver se aguenta nosso tráfego!'
        }
      ],
      winText: 'Rede estável, sem perdas! Insígnia da Conexão conquistada!'
    }
  };
  return table[area];
}
