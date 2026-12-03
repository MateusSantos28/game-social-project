import type {
  CastInfo,
  CharacterDialogueId,
  CourseAreaKey,
  DialogueLine,
  WorkplacePropDialogueId
} from '../types/game';

/* ==========================================================================
   1. DIÁLOGOS DE INTRODUÇÃO, CASA E TRANSIÇÕES
========================================================================== */

export function getMorningIntroDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: 'AMANHECER — CÓ-CO-RO-CÓÓÓ!',
      char: cast.heroKey,
      text: 'Os galos estão cantando lá fora! Um novo dia começou no seu quarto.'
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: 'Hoje vou conhecer a EEEP! Mas antes, vou ao banheiro tomar um banho.'
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: 'Para interaigir com objetos, aperte "A".'
    }
  ];
}

export function getShowerTakenDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: 'CHUVEIRO',
      char: cast.heroKey,
      text: 'Banho tomado! Já posso sair.'
    }
  ];
}

export function getShowerPromptDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: 'Opa! Melhor ir ao banheiro antes...'
    }
  ];
}

export function getSchoolIntroDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Olá, ${cast.heroFullName}! Seja muito ${cast.welcomeWord.toLowerCase()} à EEEP Jaime Alencar de Oliveira!`
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: `Oi, ${cast.guideName}! gostaria de conhecer o curso de Desenvolvimento de Sistemas, pode me ajudar?.`
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Claro ${cast.heroName} ! Dentro do curso há quatro principais áreas: desenvolvimento, manutenção, adiministração e redes de computadores.`
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: 'Use as setas para se mover; Espaço/A avança a escrita e confirma. B cancela diálogos.'
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: 'Complete duas missões por área e vença os chefes para ganhar quatro insígnias.'
    }
  ];
}

export function getContinueGameDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Jogo carregado com sucesso! ${cast.welcomeWord} de volta, ${cast.heroName}.`
    }
  ];
}

/* ==========================================================================
   2. DIÁLOGOS DE NPCS, OBJETOS E EASTER EGGS
========================================================================== */

export const GTA_DIALOGUE: DialogueLine[] = [
  {
    speaker: 'MICHAEL DE SANTA',
    char: 'michael',
    text: 'Mais de dez anos em Los Santos, e já trocaram a gente por novatos em Vice City!'
  },
  {
    speaker: 'FRANKLIN CLINTON',
    char: 'franklin',
    text: 'Mike, fizemos nossa grana! Deixa Jason e Lucia correrem atrás da fama.'
  },
  {
    speaker: 'TREVOR PHILIPS',
    char: 'trevor',
    text: 'LUCIA E JASON?! Vou invadir Vice City e provar que sou o protagonista!'
  }
];

export function getDavidDialogue(stage: 'first' | 'hasBurrito' | 'active', cast: CastInfo): DialogueLine[] {
  if (stage === 'first') {
    return [
      {
        speaker: 'DAVID — ARRIBA SR CARLOS',
        char: 'david',
        text: `¡Hola, ${cast.heroName}! Bem-vindo ao Arriba Sr Carlos! Meu nome é David.`
      },
      {
        speaker: 'DAVID — ARRIBA SR CARLOS',
        char: 'david',
        text: 'Toma um Super Burrito Californiano! Ele aumenta sua velocidade em 10%.'
      },
      {
        speaker: 'DAVID — ARRIBA SR CARLOS',
        char: 'david',
        text: 'Para comer, basta pressionar B.'
      }
    ];
  }
  if (stage === 'hasBurrito') {
    return [
      {
        speaker: 'DAVID — ARRIBA SR CARLOS',
        char: 'david',
        text: 'Seu burrito está pronto! Ele aumenta sua velocidade em 10%.'
      }
    ];
  }
  return [
    {
      speaker: 'DAVID — ARRIBA SR CARLOS',
      char: 'david',
      text: 'O burrito já fez efeito! Você está mais veloz.'
    }
  ];
}

export function getBurritoDialogue(alreadyActive: boolean, cast: CastInfo): DialogueLine[] {
  if (alreadyActive) {
    return [
      {
        speaker: 'SUPER BURRITO CALIFORNIANO',
        char: cast.heroKey,
        text: 'O Super Burrito está ativo! Sua velocidade aumentou em 10%.'
      }
    ];
  }
  return [
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: 'Que burrito delicioso!'
    }
  ];
}

export function getCafeteriaDialogue(staffName: string, cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: staffName,
      char: 'npc',
      text: `A merenda daqui é incrível, ${cast.heroName}! Você aceita um pouco? Sua energia foi 100% restaurada!`
    }
  ];
}

export function getSofaDialogue(isDamaged: boolean, cast: CastInfo): DialogueLine[] {
  if (isDamaged) {
    return [
      {
        speaker: 'SOFÁ DA ADMINISTRAÇÃO',
        char: cast.heroKey,
        text: 'O sofá da Administração é macio. Um bom descanso restaurou suas forças!'
      },
      {
        speaker: 'SISTEMA',
        char: cast.heroKey,
        text: 'Seu HP foi totalmente recuperado (100 HP)!'
      }
    ];
  }
  return [
    {
      speaker: 'SOFÁ DA ADMINISTRAÇÃO',
      char: cast.heroKey,
      text: 'Um sofá vermelho aconchegante, perfeito para reuniões e descanso.'
    }
  ];
}

export function getDoomPcDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: 'PC RETRÔ DO LABORATÓRIO',
      char: cast.heroKey,
      text: 'Alguém deixou um terminal MS-DOS aberto rodando DOOM.EXE (1993) nesse computador!'
    }
  ];
}

const WORKPLACE_PROP_DIALOGUES: Record<
  WorkplacePropDialogueId,
  Omit<DialogueLine, 'char'>
> = {
  'workplace-adm-coffee': {
    speaker: 'MÁQUINA DE CAFÉ',
    text: "Café forte, planilha leve. Se's aninhados e uma pausa curta renova o foco da equipe."
  },
  'workplace-adm-spreadsheet': {
    speaker: 'PLANILHA MESTRE',
    text: 'Receitas, custos e saldo: fórmulas claras evitam sustos no fechamento.'
  },
  'workplace-adm-archive': {
    speaker: 'ARQUIVO DE CONTRATOS',
    text: 'Contratos guardam prazos, valores e assinaturas. Organização também é gestão.'
  },
  'workplace-dev-scrum': {
    speaker: 'QUADRO SCRUM',
    text: 'A fazer, em andamento, concluído: visualize o fluxo e resolva bloqueios.'
  },

  'workplace-dev-debug-duck': {
    speaker: 'PATO DE DEBUG',
    text: '1, 2, 3 indiozinhos... Quá! Reproduza o erro e reduza o caso antes de mudar o código.',
  },

  'workplace-dev-deploy': {
    speaker: 'ESTAÇÃO DE DEPLOY',
    text: 'Build aprovado? Publique em etapas e monitore o serviço após o deploy.'
  },
  'workplace-manut-test-bench': {
    speaker: 'BANCADA DE TESTES',
    text: 'Teste fonte, RAM e temperaturas antes de fechar o gabinete. Diagnóstico primeiro!'
  },
  'workplace-manut-tools': {
    speaker: 'PAINEL DE FERRAMENTAS',
    text: 'O multímetro mede tensão; use a ferramenta certa antes de trocar peças.'
  },
  'workplace-manut-components': {
    speaker: 'ESTANTE DE COMPONENTES',
    text: 'Separe as peças por tipo e use proteção antiestática. Chips não gostam de choques.'
  },
  'workplace-redes-main-rack': {
    speaker: 'RACK PRINCIPAL',
    text: 'Racks organizam servidores e fluxo de ar. Etiquete cabos para achar falhas.'
  },
  'workplace-redes-firewall': {
    speaker: 'CONSOLE DO NOC',
    text: 'Monitore alertas, tráfego e latência. Uma métrica sozinha não conta tudo.'
  },
  'workplace-redes-patch-panel': {
    speaker: 'PATCH PANEL',
    text: 'O patch panel organiza enlaces. Registre cada porta antes de mudar conexões.'
  }
};

function isWorkplacePropDialogueId(
  dialogueId: CharacterDialogueId
): dialogueId is WorkplacePropDialogueId {
  return Object.prototype.hasOwnProperty.call(WORKPLACE_PROP_DIALOGUES, dialogueId);
}

/* ==========================================================================
   3. DIÁLOGOS DO GUIA (CAMPUS, HP E CONTRATO)
========================================================================== */

export function getGuidePhoneDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `${cast.heroName}, estou no pátio da escola. Siga pela rua até o portão!`
    }
  ];
}

export function getGuideContractDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `${cast.heroName}!! Você conseguiu! Conquistou as 4 Insígnias da EEEP Jaime Alencar de Oliveira!`
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: `${cast.guideName}, obrigado pelas dicas! Sem você, eu não venceria os chefes.`
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: 'Quero estudar Desenvolvimento de Sistemas aqui!'
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `A equipe aprovou sua matrícula, ${cast.heroName}!`
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: 'A assina; A de novo confirma. B limpa a assinatura para refazer.'
    }
  ];
}

export function getGuideSignedDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `${cast.welcomeWord} ao curso, ${cast.heroName}! Energia restaurada.`
    }
  ];
}

export function getGuideStatusDialogue(cast: CastInfo, earned: number, names: string[]): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Oi, ${cast.heroName}! HP restaurado.`
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Você já tem ${earned}/4 Insígnias. Ainda faltam: ${names.join(', ')}.`
    },
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: 'Térreo: Manutenção e Administração. 2º andar: Desenvolvimento e Redes.'
    }
  ];
}

/* ==========================================================================
   4. DIÁLOGOS DE MISSÕES PRÁTICAS
========================================================================== */

export const MISSION_ALREADY_DONE_DIALOGUE: DialogueLine[] = [
  {
    speaker: 'MONITOR',
    char: 'npc',
    text: 'Você já completou esta missão com perfeição! Pode avançar para o próximo desafio.'
  }
];

export function getMissionIntroDialogue(area: string, mNum: number, cast: CastInfo): DialogueLine[] {
  const isHelena = cast.heroKey === 'helena';
  const table: Record<string, Record<number, DialogueLine[]>> = {
    dev: {
      1: [
        {
          speaker: 'MONITOR DE CÓDIGO',
          char: 'npc',
          text: `Desenvolvimento cria e testa programas. O script da escola falhou, ${cast.heroName}!`
        },
        {
          speaker: 'MONITOR DE CÓDIGO',
          char: 'npc',
          text: 'Complete três lacunas com a lógica certa para compilar o código.'
        }
      ],
      2: [
        {
          speaker: 'MONITORA DE ALGORITMOS',
          char: 'npc',
          text: `${isHelena ? 'Bem-vinda' : 'Bem-vindo'}, ${cast.heroName}! Aqui organizamos ideias em algoritmos.`
        },
        {
          speaker: 'MONITORA DE ALGORITMOS',
          char: 'npc',
          text: 'Ordene quatro passos para calcular a média e mostrar o resultado.'
        }
      ]
    },
    manut: {
      1: [
        {
          speaker: 'MONITOR DA BANCADA',
          char: 'npc',
          text: `Manutenção diagnostica e conserta computadores, ${cast.heroName}.`
        },
        {
          speaker: 'MONITOR DA BANCADA',
          char: 'npc',
          text: 'Leia cada defeito e escolha RAM, Cooler ou SSD para resolvê-lo.'
        }
      ],
      2: [
        {
          speaker: 'MONITORA TÉRMICA',
          char: 'npc',
          text: 'Agora encaixe três peças na placa-mãe.'
        },
        {
          speaker: 'MONITORA TÉRMICA',
          char: 'npc',
          text: 'Aperte "A" quando o marcador cruzar a faixa verde.'
        }
      ]
    },
    adm: {
      1: [
        {
          speaker: 'MONITOR FINANCEIRO',
          char: 'npc',
          text: `Administração planeja recursos e acompanha resultados, ${cast.heroName}.`
        },
        {
          speaker: 'MONITOR FINANCEIRO',
          char: 'npc',
          text: 'No Excel, escolha a fórmula certa para cada meta da planilha.'
        }
      ],
      2: [
        {
          speaker: 'MONITORA DE GESTÃO',
          char: 'npc',
          text: `Nós verificamos as planilhas para encontrar erros nas contas, mas não conseguimos. Vc consegue corrigi-las por nós, ${cast.heroName}?`
        },
        {
          speaker: 'MONITORA DE GESTÃO',
          char: 'npc',
          text: 'No Excel, localize e corrija a célula errada em cada rodada.'
        }
      ]
    },
    redes: {
      1: [
        {
          speaker: 'MONITOR DE REDES',
          char: 'npc',
          text: `Redes conectam computadores e mantêm os dados em trânsito, ${cast.heroName}.`
        },
        {
          speaker: 'MONITOR DE REDES',
          char: 'npc',
          text: 'Repita com as Setas os quatro sinais enviados pelo servidor.'
        }
      ],
      2: [
        {
          speaker: 'MONITORA DE FIREWALL',
          char: 'npc',
          text: 'O firewall protege a rede e filtra conexões suspeitas.'
        },
        {
          speaker: 'MONITORA DE FIREWALL',
          char: 'npc',
          text: '"A" libera conexões seguras; "B" bloqueia ameaças. Avalie quatro conexões.'
        }
      ]
    }
  };
  return table[area]?.[mNum] || [];
}

export function getMissionCompleteDialogue(
  areaName: string,
  bosses: string,
  mNum: number,
  bothDone: boolean,
  cast: CastInfo
): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: bothDone
        ? `${cast.heroName}, as duas missões de ${areaName} estão feitas! Encare ${bosses} no fundo da sala!`
        : `Missão ${mNum} concluída, ${cast.heroName}! Faça a outra para desafiar os chefes.`
    }
  ];
}

/* ==========================================================================
   5. DIÁLOGOS DE CHEFES E BATALHAS
========================================================================== */

export function getBossPreMissionDialogue(area: string, cast: CastInfo): DialogueLine[] {
  const table: Record<string, DialogueLine[]> = {
    dev: [
      {
        speaker: 'FALCÃO',
        char: 'falcao',
        text: 'Alysson, quem fez esse commit na branch main numa sexta-feira sem testar?!'
      },
      {
        speaker: 'ALYSSON',
        char: 'alysson',
        text: `Na minha máquina funciona! Oi, ${cast.heroName}, veio encarar?`
      },
      {
        speaker: 'FALCÃO',
        char: 'falcao',
        text: 'Faça as missões de código e ordene o algoritmo antes do duelo!'
      }
    ],
    manut: [
      {
        speaker: 'LEÔNCIO',
        char: 'leoncio',
        text: 'Igor! Sumiu a pasta térmica? O processador vai derreter!'
      },
      {
        speaker: 'IGOR',
        char: 'igor',
        text: `Calma, Leôncio! ${cast.heroName} chegou para salvar a bancada.`
      },
      {
        speaker: 'LEÔNCIO',
        char: 'leoncio',
        text: 'Diagnostique os defeitos e encaixe as peças para ganhar a insígnia!'
      }
    ],
    adm: [
      {
        speaker: 'MARYANNE',
        char: 'maryanne',
        text: 'Células alinhadas são pura arte, Wendila!'
      },
      {
        speaker: 'WENDILA',
        char: 'wendila',
        text: `Sem planilhar demais, Maryanne. ${cast.heroName} chegou!`
      },
      {
        speaker: 'MARYANNE',
        char: 'maryanne',
        text: 'Use fórmulas e encontre erros no Excel antes do nosso duelo!'
      }
    ],
    redes: [
      {
        speaker: 'ALISSON',
        char: 'alisson',
        text: 'Dudu, latência em 400 ms! Tem loop no switch?'
      },
      {
        speaker: 'DUDU',
        char: 'dudu',
        text: `É broadcast storm! Oi, ${cast.heroName}, chegou na hora do caos.`
      },
      {
        speaker: 'DUDU & ALISSON',
        char: 'dudu',
        char2: 'alisson',
        text: 'Sincronize sinais e filtre conexões para ganhar a insígnia!'
      }
    ]
  };
  return table[area] || [];
}

export function getBossDefeatedDialogue(bossName: string, heroName: string): DialogueLine[] {
  return [
    {
      speaker: bossName,
      text: `Você venceu, ${heroName}! A insígnia é sua!`
    }
  ];
}

export function getBattleVictoryDialogue(
  data: { name: string; char1: string; char2?: string; winText: string },
  badgeName: string,
  earned: number,
  cast: CastInfo
): DialogueLine[] {
  const lines: DialogueLine[] = [
    {
      speaker: data.name,
      char: data.char1,
      char2: data.char2,
      text: data.winText
    },
    {
      speaker: cast.heroUpper,
      char: cast.heroKey,
      text: `Consegui a ${badgeName}! (${earned}/4 Insígnias)`
    }
  ];
  if (earned === 4) {
    lines.push({
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `${cast.heroName}, você tem as quatro insígnias! Volte ao pátio para assinar o contrato.`
    });
  }
  return lines;
}

export function getBattleDefeatDialogue(cast: CastInfo): DialogueLine[] {
  return [
    {
      speaker: cast.guideUpper,
      char: cast.guideKey,
      text: `Quase, ${cast.heroName}! Recuperei suas energias.`
    }
  ];
}

export interface CharacterDialogueContext {
  stage?: 'first' | 'hasBurrito' | 'active';
  guideStage?: 'phone' | 'contract' | 'signed' | 'status';
  earned?: number;
  names?: string[];
  staffName?: string;
  area?: CourseAreaKey;
  missionNumber?: 1 | 2;
  bossName?: string;
}

export function getDialogueById(
  dialogueId: CharacterDialogueId,
  cast: CastInfo,
  context: CharacterDialogueContext = {}
): DialogueLine[] {
  if (isWorkplacePropDialogueId(dialogueId)) {
    return [{ ...WORKPLACE_PROP_DIALOGUES[dialogueId], char: cast.heroKey }];
  }

  switch (dialogueId) {
    case 'gta':
      return GTA_DIALOGUE;
    case 'david':
      if (!context.stage) throw new Error('David dialogue requires a stage.');
      return getDavidDialogue(context.stage, cast);
    case 'cafeteria-staff':
      if (!context.staffName) throw new Error('Cafeteria dialogue requires the staff member name.');
      return getCafeteriaDialogue(context.staffName, cast);
    case 'student-beatriz':
      return [{
        speaker: 'ALUNA BEATRIZ',
        char: 'npc',
        text: 'Esse é pátio da nossa escola! Você pode seguir pelo corredor ao térreo ou subir ao 2º andar.'
      }];
    case 'student-pedro':
      return [{
        speaker: 'ALUNO PEDRO',
        char: 'npc',
        text: 'Nessas salas temos: Manutenção à esquerda e Administração à direita. Suba para Desenvolvimento e Redes de computadores.'
      }];
    case 'student-camila':
      return [{
        speaker: 'ALUNA CAMILA',
        char: 'npc',
        text: 'No 2º andar, Desenvolvimento fica à esquerda e Redes à direita. O pátio é lá embaixo!'
      }];
    case 'student-rafael':
      return [{
        speaker: 'ALUNO RAFAEL',
        char: 'npc',
        text: 'A merenda da tia é a mais cruel mofi!'
      }];
    case 'student-clara':
      return [{
        speaker: 'BIBLIOTECÁRIA CLARA',
        char: 'npc',
        text: `Sim, ${cast.heroName}! aqui na Biblioteca temos livros de Algoritmos, Computadores, Administração e redes, fique a vontade.`
      }];
    case 'arriba-menu':
      return [{
        speaker: 'CARDÁPIO ARRIBA',
        char: cast.heroKey,
        text: 'Tacos, burritos e pratos da casa: sabores mexicanos para recarregar a aventura!'
      }];
    case 'arriba-counter':
      return [{
        speaker: 'BALCÃO ARRIBA',
        char: cast.heroKey,
        text: 'Pedido preparado na hora. O aroma de tortilla toma conta do salão!'
      }];
    case 'library-bookshelf':
      return [{
        speaker: 'ESTANTE DE TI',
        char: cast.heroKey,
        text: 'Livros de programação, redes e sistemas estão organizados por assunto.'
      }];
    case 'library-catalog':
      return [{
        speaker: 'CATÁLOGO DA BIBLIOTECA',
        char: cast.heroKey,
        text: 'Consulta disponível: encontre títulos e devolva cada livro à sua estante.'
      }];
    case 'cafeteria-snacks':
      return [{
        speaker: 'LANCHES DA CANTINA',
        char: cast.heroKey,
        text: 'Salgados, sucos e lanches fresquinhos para o intervalo!'
      }];
    case 'cafeteria-counter':
      return [{
        speaker: 'BALCÃO DA CANTINA',
        char: cast.heroKey,
        text: 'Os salgados estão quentinhos. Peça seu lanche para o intervalo!'
      }];
    case 'mission-intro':
      if (!context.area || !context.missionNumber) {
        throw new Error('Mission dialogue requires an area and mission number.');
      }
      return getMissionIntroDialogue(context.area, context.missionNumber, cast);
      
    case 'boss-pre-mission':
      if (!context.area) throw new Error('Boss dialogue requires an area.');

      return getBossPreMissionDialogue(context.area, cast);
    case 'boss-defeated':
      if (!context.bossName) throw new Error('Defeated boss dialogue requires the boss name.');
      return getBossDefeatedDialogue(context.bossName, cast.heroName);

    case 'guide':
      if (!context.guideStage) throw new Error('Guide dialogue requires an interaction stage.');
      if (context.guideStage === 'phone') return getGuidePhoneDialogue(cast);
      if (context.guideStage === 'contract') return getGuideContractDialogue(cast);
      if (context.guideStage === 'signed') return getGuideSignedDialogue(cast);
      if (context.earned === undefined || !context.names) {
        throw new Error('Guide status dialogue requires earned badges and remaining area names.');
      }
      return getGuideStatusDialogue(cast, context.earned, context.names);
  }

  throw new Error(`Unknown dialogue ID: ${dialogueId}`);
}
