/*
// To add an NPC:
// characters['new_npc'] = {
//   id: 'new_npc', name: 'Novo NPC', mapId: 'courtyard', x: 3, y: 4,
//   spriteKey: 'npc', dialogueId: 'student-beatriz',
// };
*/
import type { CourseAreaKey, CharacterDialogueId, Direction, MapId } from '../types/game';

type CharacterInteraction =
  | { type: 'burrito' }
  | { type: 'healing' }
  | { type: 'select' }
  | { type: 'contract' }
  | { type: 'minigame'; area: CourseAreaKey; missionNumber: 1 | 2 }
  | { type: 'boss'; area: CourseAreaKey };

export interface CharacterDefinition {
  id: string;
  name: string;
  mapId: MapId;
  x: number;
  y: number;
  spriteKey: string;
  spriteKey2?: string;
  dialogueId: CharacterDialogueId;
  interaction?: CharacterInteraction;
  wanders?: boolean;
  wanderRadius?: number;
  spawnRadius?: number;
  initialDir?: Direction;
}

export const CHARACTERS: Record<string, CharacterDefinition> = {
  gta_michael: {
    id: 'gta_michael',
    name: 'MICHAEL DE SANTA',
    mapId: 'street',
    x: 1,
    y: 8,
    spriteKey: 'michael',
    dialogueId: 'gta',
    wanders: false
  },
  gta_franklin: {
    id: 'gta_franklin',
    name: 'FRANKLIN CLINTON',
    mapId: 'street',
    x: 2,
    y: 8,
    spriteKey: 'franklin',
    dialogueId: 'gta',
    wanders: false
  },
  gta_trevor: {
    id: 'gta_trevor',
    name: 'TREVOR PHILIPS',
    mapId: 'street',
    x: 3,
    y: 8,
    spriteKey: 'trevor',
    dialogueId: 'gta',
    wanders: false
  },
  micael_jaquison: {
    id: 'micael_jaquison',
    name: 'MICAEL JAQUISON',
    mapId: 'street',
    x: 8,
    y: 8,
    spriteKey: 'micael',
    dialogueId: 'micael',
    interaction: { type: 'select' },
    wanders: false
  },
  david_npc: {
    id: 'david_npc',
    name: 'David',
    mapId: 'restaurant',
    x: 7,
    y: 2,
    spriteKey: 'david',
    dialogueId: 'david',
    interaction: { type: 'burrito' },
    wanders: false
  },
  helena: {
    id: 'helena',
    name: 'Helena',
    mapId: 'courtyard',
    x: 7,
    y: 3,
    spriteKey: 'helena',
    dialogueId: 'guide',
    interaction: { type: 'contract' },
    wanders: false
  },
  patio_student_1: {
    id: 'patio_student_1',
    name: 'ALUNA BEATRIZ',
    mapId: 'courtyard',
    x: 4,
    y: 5,
    spriteKey: 'npc1',
    dialogueId: 'student-beatriz',
    wanders: true,
    wanderRadius: 2
  },
  c1_student: {
    id: 'c1_student',
    name: 'ALUNO PEDRO',
    mapId: 'corridor_1f',
    x: 5,
    y: 4,
    spriteKey: 'npc3',
    dialogueId: 'student-pedro',
    wanders: true,
    wanderRadius: 2
  },
  c2_student: {
    id: 'c2_student',
    name: 'ALUNA CAMILA',
    mapId: 'corridor_2f',
    x: 9,
    y: 4,
    spriteKey: 'npc4',
    dialogueId: 'student-camila',
    wanders: true,
    wanderRadius: 2
  },
  merendeira_npc: {
    id: 'merendeira_npc',
    name: 'TIA DA MERENDA',
    mapId: 'cafeteria',
    x: 4,
    y: 2,
    spriteKey: 'npc4',
    dialogueId: 'cafeteria-staff',
    interaction: { type: 'healing' },
    wanders: false
  },
  cafeteria_student: {
    id: 'cafeteria_student',
    name: 'ALUNO RAFAEL',
    mapId: 'cafeteria',
    x: 8,
    y: 5,
    spriteKey: 'npc2',
    dialogueId: 'student-rafael',
    wanders: true,
    wanderRadius: 2
  },
  librarian_npc: {
    id: 'librarian_npc',
    name: 'BIBLIOTECÁRIA CLARA',
    mapId: 'library',
    x: 11,
    y: 5,
    spriteKey: 'npc1',
    dialogueId: 'student-clara',
    wanders: true,
    wanderRadius: 2
  },
  dev_m1: {
    id: 'dev_m1',
    name: 'Monitor de Bugs',
    mapId: 'dev',
    x: 3,
    y: 5,
    spriteKey: 'npc2',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'dev', missionNumber: 1 }
  },
  dev_m2: {
    id: 'dev_m2',
    name: 'Terminal Lógica',
    mapId: 'dev',
    x: 11,
    y: 5,
    spriteKey: 'npc4',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'dev', missionNumber: 2 }
  },
  dev_boss: {
    id: 'dev_boss',
    name: 'Falcão & Alysson',
    mapId: 'dev',
    x: 7,
    y: 2,
    spriteKey: 'falcao',
    spriteKey2: 'alysson',
    dialogueId: 'boss-pre-mission',
    wanders: false,
    interaction: { type: 'boss', area: 'dev' }
  },
  manut_m1: {
    id: 'manut_m1',
    name: 'Bancada PC',
    mapId: 'manut',
    x: 3,
    y: 5,
    spriteKey: 'npc2',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'manut', missionNumber: 1 }
  },
  manut_m2: {
    id: 'manut_m2',
    name: 'Estação Térmica',
    mapId: 'manut',
    x: 11,
    y: 5,
    spriteKey: 'npc4',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'manut', missionNumber: 2 }
  },
  manut_boss: {
    id: 'manut_boss',
    name: 'Igor & Leôncio',
    mapId: 'manut',
    x: 7,
    y: 2,
    spriteKey: 'igor',
    spriteKey2: 'leoncio',
    dialogueId: 'boss-pre-mission',
    wanders: false,
    interaction: { type: 'boss', area: 'manut' }
  },
  adm_m1: {
    id: 'adm_m1',
    name: 'Analista Caixa',
    mapId: 'adm',
    x: 4,
    y: 5,
    spriteKey: 'npc2',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'adm', missionNumber: 1 }
  },
  adm_m2: {
    id: 'adm_m2',
    name: 'Quadro Kanban',
    mapId: 'adm',
    x: 10,
    y: 5,
    spriteKey: 'npc4',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'adm', missionNumber: 2 }
  },
  adm_boss: {
    id: 'adm_boss',
    name: 'Maryanne & Wendila',
    mapId: 'adm',
    x: 7,
    y: 2,
    spriteKey: 'maryanne',
    spriteKey2: 'wendila',
    dialogueId: 'boss-pre-mission',
    wanders: false,
    interaction: { type: 'boss', area: 'adm' }
  },
  redes_m1: {
    id: 'redes_m1',
    name: 'Rack de Cabos',
    mapId: 'redes',
    x: 4,
    y: 5,
    spriteKey: 'npc2',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'redes', missionNumber: 1 }
  },
  redes_m2: {
    id: 'redes_m2',
    name: 'Servidor Firewall',
    mapId: 'redes',
    x: 10,
    y: 5,
    spriteKey: 'npc4',
    dialogueId: 'mission-intro',
    wanders: false,
    interaction: { type: 'minigame', area: 'redes', missionNumber: 2 }
  },
  redes_boss: {
    id: 'redes_boss',
    name: 'Dudu & Alisson',
    mapId: 'redes',
    x: 7,
    y: 2,
    spriteKey: 'dudu',
    spriteKey2: 'alisson',
    dialogueId: 'boss-pre-mission',
    wanders: false,
    interaction: { type: 'boss', area: 'redes' }
  }
};

export function getCharactersForMap(mapId: string): CharacterDefinition[] {
  return Object.values(CHARACTERS).filter(character => character.mapId === mapId);
}
