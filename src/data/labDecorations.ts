// Edite x/y para mover; coordenadas são tiles de 32px.
// Use w/h para áreas; solid controla colisão.
// Adicione copiando item e trocando mapId (dev/manut/adm/redes).
// Comente/remova item para excluir decoração, colisão e interação.
// layer 'wall' desenha primeiro; 'floor' respeita depth sorting.
// Kinds: wall-board, wall-panel, workstation, teacher-desk, workshop-island, workbench, shelf, meeting-table, meeting-chair, printer, network-bench, interactive-prop, doom-pc.
import type { LabDecorationItem } from '../types/game';

export const LAB_DECORATIONS: LabDecorationItem[] = [
  { id: 'dev-algorithms-board', mapId: 'dev', kind: 'wall-board', layer: 'wall', x: 2, y: 0, w: 5, h: 1, variant: 'algorithms' },




  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 3, y: 1, w: 3, h: 1, solid: true, variant: 'dev' },
  { id: 'dev_doom_pc', mapId: 'dev', kind: 'doom-pc', layer: 'floor', x: 13, y: 1, solid: true },
  { id: 'dev_debug_duck', mapId: 'dev', kind: 'interactive-prop', layer: 'floor', x: 1, y: 8, solid: true, propId: 'dev-debug-duck', dialogueId: 'workplace-dev-debug-duck' },

  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 2, y: 3, w: 3, h: 1, solid: true, variant: 'dev' },
  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 2, y: 5, w: 3, h: 1, solid: true, variant: 'dev' },
  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 2, y: 7, w: 3, h: 1, solid: true, variant: 'dev' },
  
  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 10, y: 3, w: 3, h: 1, solid: true, variant: 'dev' },
  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 10, y: 5, w: 3, h: 1, solid: true, variant: 'dev' },
  { id: 'dev-teacher-desk', mapId: 'dev', kind: 'teacher-desk', layer: 'floor', x: 10, y: 7, w: 3, h: 1, solid: true, variant: 'dev' },




  { id: 'manut_tool_panel', mapId: 'manut', kind: 'interactive-prop', layer: 'wall', x: 3, y: 0, solid: true, propId: 'manut-tools', dialogueId: 'workplace-manut-tools' },

  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 1, y: 3, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 1, y: 5, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 1, y: 7, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
  
  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 9, y: 3, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 9, y: 5, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
  { id: 'manut_open_test_bench', mapId: 'manut', kind: 'interactive-prop', layer: 'floor', x: 9, y: 7, solid: true, propId: 'manut-test-bench', dialogueId: 'workplace-manut-test-bench' },
                                                                                                                                                                                                                                                                    
  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 2, y: 3, w: 3, h: 1, solid: true, variant: 'anti-static' },
  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 2, y: 5, w: 3, h: 1, solid: true, variant: 'anti-static' },
  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 2, y: 7, w: 3, h: 1, solid: true, variant: 'anti-static' },

  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 10, y: 3, w: 3, h: 1, solid: true, variant: 'anti-static' },
  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 10, y: 5, w: 3, h: 1, solid: true, variant: 'anti-static' },
  { id: 'manut-island-right', mapId: 'manut', kind: 'workshop-island', layer: 'floor', x: 10, y: 7, w: 3, h: 1, solid: true, variant: 'anti-static' },

  { id: 'manut_component_shelf', mapId: 'manut', kind: 'shelf', layer: 'floor', x: 12, y: 0, w: 2, h: 2, solid: true, variant: 'components', dialogueId: 'workplace-manut-components' },
  { id: 'manut_component_shelf', mapId: 'manut', kind: 'shelf', layer: 'floor', x: 10, y: 0, w: 2, h: 2, solid: true, variant: 'components', dialogueId: 'workplace-manut-components' },
  { id: 'manut_component_shelf', mapId: 'manut', kind: 'shelf', layer: 'floor', x: 1, y: 0, w: 2, h: 2, solid: true, variant: 'components', dialogueId: 'workplace-manut-components' },

  


  { id: 'adm-kanban-board', mapId: 'adm', kind: 'wall-board', layer: 'wall', x: 2, y: 0, w: 4, h: 1, variant: 'kanban' },
  { id: 'adm-goals-chart', mapId: 'adm', kind: 'wall-board', layer: 'wall', x: 7, y: 0, w: 3, h: 1, variant: 'metrics' },
  { id: 'adm-coordination-lower', mapId: 'adm', kind: 'workbench', layer: 'floor', x: 2, y: 3, solid: true, variant: 'coordination' },

  { id: 'adm-meeting-table', mapId: 'adm', kind: 'meeting-table', layer: 'floor', x: 2, y: 3, w: 3, h: 2, solid: true },
  { id: 'adm-meeting-chair-left', mapId: 'adm', kind: 'meeting-chair', layer: 'floor', x: 5, y: 3, solid: true },
  { id: 'adm-meeting-chair-left', mapId: 'adm', kind: 'meeting-chair', layer: 'floor', x: 1, y: 3, solid: true },

  { id: 'adm-meeting-table', mapId: 'adm', kind: 'meeting-table', layer: 'floor', x: 2, y: 6, w: 3, h: 2, solid: true },
  { id: 'adm-meeting-chair-left', mapId: 'adm', kind: 'meeting-chair', layer: 'floor', x: 1, y: 6, solid: true },
  { id: 'adm-meeting-chair-right', mapId: 'adm', kind: 'meeting-chair', layer: 'floor', x: 5, y: 6, solid: true },

  { id: 'adm_contract_archive', mapId: 'adm', kind: 'shelf', layer: 'floor', x: 12, y: -1, w: 2, h: 3, solid: true, variant: 'steel', dialogueId: 'workplace-adm-archive' },



  { id: 'redes-cable-tray', mapId: 'redes', kind: 'wall-panel', layer: 'wall', x: 3, y: 0, w: 9, h: 1, variant: 'fiber-utp' },
  { id: 'redes_main_server_rack', mapId: 'redes', kind: 'interactive-prop', layer: 'floor', x: 1, y: -1, w: 2, h: 3, solid: true, propId: 'redes-main-rack', dialogueId: 'workplace-redes-main-rack' },

  { id: 'redes-firewall-console', mapId: 'redes', kind: 'interactive-prop', layer: 'floor', x: 1, y: 5, solid: true, propId: 'redes-firewall', dialogueId: 'workplace-redes-firewall' },

  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 2, y: 2, w: 2, h: 1, solid: true, variant: 'crimper' },
  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 2, y: 4, w: 2, h: 1, solid: true, variant: 'crimper' },
  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 2, y: 6, w: 2, h: 1, solid: true, variant: 'crimper' },

  { id: 'redes-router-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 5, y: 6, w: 2, h: 1, solid: true, variant: 'routers' },
  { id: 'redes-router-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 5, y: 4, w: 2, h: 1, solid: true, variant: 'routers' },
  { id: 'redes-router-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 5, y: 2, w: 2, h: 1, solid: true, variant: 'routers' },
  

  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 11, y: 2, w: 2, h: 1, solid: true, variant: 'crimper' },
  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 11, y: 4, w: 2, h: 1, solid: true, variant: 'crimper' },
  { id: 'redes-crimper-bench', mapId: 'redes', kind: 'network-bench', layer: 'floor', x: 11, y: 6, w: 2, h: 1, solid: true, variant: 'crimper' },

];

export function getLabDecorationsForMap(mapId: string): LabDecorationItem[] {
  return LAB_DECORATIONS.filter(item => item.mapId === mapId);
}
