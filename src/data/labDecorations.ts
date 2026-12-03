// Edite x/y para mover (tiles de 32px) e w/h para áreas; solid controla colisão.
// Adicione copiando um item e ajustando mapId/kind, ou comente/remova-o para excluí-lo.
// Decorações de tile, grupos de cenário, interações e móveis de laboratório usam a mesma lista.
// layer 'wall' desenha primeiro; 'floor' respeita depth sorting.
// Kinds: tile, scenery, interaction e os tipos específicos dos laboratórios.
import type { LabDecorationItem, MapDecorationItem } from '../types/game';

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

  { id: 'arriba-service-counter', mapId: 'restaurant', kind: 'service-counter', layer: 'floor', x: 5, y: 1, w: 5, solid: true, variant: 'restaurant' },
  { id: 'arriba-counter-interaction', mapId: 'restaurant', kind: 'interaction', layer: 'floor', x: 5, y: 2, dialogueId: 'arriba-counter' },
  { id: 'arriba-bunting', mapId: 'restaurant', kind: 'wall-board', layer: 'wall', x: 9, y: 0, w: 4, h: 1, variant: 'bunting' },
  { id: 'arriba-corner-cactus', mapId: 'restaurant', kind: 'potted-plant', layer: 'floor', x: 13, y: 2, solid: true },
  { id: 'arriba-table-west-north', mapId: 'restaurant', kind: 'meeting-table', layer: 'floor', x: 1, y: 4, w: 3, h: 2, solid: true, variant: 'restaurant' },
  { id: 'arriba-table-east-north', mapId: 'restaurant', kind: 'meeting-table', layer: 'floor', x: 11, y: 4, w: 3, h: 2, solid: true, variant: 'restaurant' },
  { id: 'arriba-table-west-south', mapId: 'restaurant', kind: 'meeting-table', layer: 'floor', x: 1, y: 7, w: 3, h: 2, solid: true, variant: 'restaurant' },
  { id: 'arriba-table-east-south', mapId: 'restaurant', kind: 'meeting-table', layer: 'floor', x: 11, y: 7, w: 3, h: 2, solid: true, variant: 'restaurant' },
  { id: 'arriba-chair-north-west', mapId: 'restaurant', kind: 'meeting-chair', layer: 'floor', x: 4, y: 4, solid: true, variant: 'restaurant' },
  { id: 'arriba-chair-north-east', mapId: 'restaurant', kind: 'meeting-chair', layer: 'floor', x: 10, y: 4, solid: true, variant: 'restaurant' },
  { id: 'arriba-chair-south-west', mapId: 'restaurant', kind: 'meeting-chair', layer: 'floor', x: 4, y: 7, solid: true, variant: 'restaurant' },
  { id: 'arriba-chair-south-east', mapId: 'restaurant', kind: 'meeting-chair', layer: 'floor', x: 10, y: 7, solid: true, variant: 'restaurant' },


  { id: 'library-rules-board', mapId: 'library', kind: 'wall-board', layer: 'wall', x: 6, y: 0, w: 3, h: 1, variant: 'reading-rules' },
  { id: 'library-bookshelf-west', mapId: 'library', kind: 'shelf', layer: 'floor', x: 1, y: 2, w: 2, h: 2, solid: true, variant: 'bookshelf', dialogueId: 'library-bookshelf' },
  { id: 'library-bookshelf-west-middle', mapId: 'library', kind: 'shelf', layer: 'floor', x: 4, y: 2, w: 2, h: 2, solid: true, variant: 'bookshelf' },
  { id: 'library-bookshelf-east-middle', mapId: 'library', kind: 'shelf', layer: 'floor', x: 8, y: 2, w: 2, h: 2, solid: true, variant: 'bookshelf' },
  { id: 'library-bookshelf-east', mapId: 'library', kind: 'shelf', layer: 'floor', x: 11, y: 2, w: 2, h: 2, solid: true, variant: 'bookshelf' },
  { id: 'library-librarian-counter', mapId: 'library', kind: 'workbench', layer: 'floor', x: 11, y: 8, w: 3, solid: true, variant: 'library' },
  { id: 'library-librarian-counter', mapId: 'library', kind: 'workbench', layer: 'floor', x: 11, y: 1, w: 3, solid: true, variant: 'library' },
  { id: 'library-librarian-counter', mapId: 'library', kind: 'workbench', layer: 'floor', x: 2, y: 1, w: 3, solid: true, variant: 'library' },
  { id: 'library-study-table-west', mapId: 'library', kind: 'meeting-table', layer: 'floor', x: 2, y: 6, w: 3, h: 2, solid: true, variant: 'library' },
  { id: 'library-study-table-east', mapId: 'library', kind: 'meeting-table', layer: 'floor', x: 7, y: 6, w: 3, h: 2, solid: true, variant: 'library' },
  { id: 'library-study-chair-west', mapId: 'library', kind: 'meeting-chair', layer: 'floor', x: 5, y: 6, solid: true },
  { id: 'library-study-chair-east', mapId: 'library', kind: 'meeting-chair', layer: 'floor', x: 10, y: 6, solid: true },


  { id: 'cafeteria-service-counter', mapId: 'cafeteria', kind: 'service-counter', layer: 'floor', x: 1, y: 1, w: 5, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-counter-interaction', mapId: 'cafeteria', kind: 'interaction', layer: 'floor', x: 1, y: 2, dialogueId: 'cafeteria-counter' },
  { id: 'cafeteria-drink-freezer', mapId: 'cafeteria', kind: 'display-freezer', layer: 'floor', x: 12, y: 1, h: 2, solid: true },
  { id: 'cafeteria-snacks-board', mapId: 'cafeteria', kind: 'wall-board', layer: 'wall', x: 7, y: 0, w: 3, h: 1, variant: 'snacks', dialogueId: 'cafeteria-snacks' },
  { id: 'cafeteria-table-west', mapId: 'cafeteria', kind: 'meeting-table', layer: 'floor', x: 1, y: 5, w: 3, h: 2, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-table-center', mapId: 'cafeteria', kind: 'meeting-table', layer: 'floor', x: 6, y: 5, w: 3, h: 2, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-table-east', mapId: 'cafeteria', kind: 'meeting-table', layer: 'floor', x: 10, y: 5, w: 3, h: 2, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-chair-west', mapId: 'cafeteria', kind: 'meeting-chair', layer: 'floor', x: 4, y: 5, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-chair-center', mapId: 'cafeteria', kind: 'meeting-chair', layer: 'floor', x: 5, y: 4, solid: true, variant: 'cafeteria' },
  { id: 'cafeteria-chair-east', mapId: 'cafeteria', kind: 'meeting-chair', layer: 'floor', x: 9, y: 4, solid: true, variant: 'cafeteria' },

];

export const MAP_DECORATIONS: MapDecorationItem[] = [
  ...LAB_DECORATIONS,
  { id: 'house-bed', mapId: 'house', kind: 'tile', layer: 'floor', x: 1, y: 1, w: 2, h: 2, tileCode: 3, solid: true },
  { id: 'house-cat-collision', mapId: 'house', kind: 'tile', layer: 'floor', x: 3, y: 1, tileCode: 7, solid: true },
  { id: 'house-shower', mapId: 'house', kind: 'tile', layer: 'floor', x: 9, y: 1, w: 2, h: 2, tileCode: 10, solid: true },
  { id: 'house-sink', mapId: 'house', kind: 'tile', layer: 'floor', x: 13, y: 1, tileCode: 3, solid: true },
  { id: 'house-toilet', mapId: 'house', kind: 'tile', layer: 'floor', x: 13, y: 4, tileCode: 3, solid: true },
  { id: 'house-record-player', mapId: 'house', kind: 'tile', layer: 'floor', x: 1, y: 6, w: 1, h: 2, tileCode: 3, solid: true },
  { id: 'house-scenery', mapId: 'house', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'house' },
  { id: 'house-poster-pinkfloyd', mapId: 'house', kind: 'interaction', layer: 'wall', x: 3, y: 1, interactionType: 'poster', title: 'PÔSTER: PINK FLOYD', text: 'Um pôster clássico do prisma de "The Dark Side of the Moon" (Pink Floyd) na parede do quarto.' },
  { id: 'house-poster-nirvana', mapId: 'house', kind: 'interaction', layer: 'wall', x: 4, y: 0, interactionType: 'poster', title: 'PÔSTER: NIRVANA', text: 'Pôster vintage do álbum "Nevermind" do Nirvana ao lado de discos de vinil empilhados.' },
  { id: 'house-poster-radiohead', mapId: 'house', kind: 'interaction', layer: 'wall', x: 5, y: 0, interactionType: 'poster', title: 'PÔSTER: RADIOHEAD', text: 'Pôster indie da banda Radiohead na parede do quarto.' },
  { id: 'indie_guitar', mapId: 'house', kind: 'interaction', layer: 'wall', x: 6, y: 0, interactionType: 'sign', title: 'GUITARRA & VITROLA', text: 'Sua guitarra elétrica e vitrola com discos de vinil.' },
  { id: 'room_cat', mapId: 'house', kind: 'interaction', layer: 'floor', x: 3, y: 2, interactionType: 'sign', title: 'GATO CARAMELO & CAMINHA', text: 'Seu gatinho caramelo dorme aconchegado na caminha fofa. Miau!' },
  { id: 'bed_note', mapId: 'house', kind: 'interaction', layer: 'floor', x: 2, y: 2, interactionType: 'sign', title: 'CAMA BAGUNÇADA', text: 'Você acabou de acordar com o canto dos galos! Melhor ir ao banheiro à direita tomar um banho.' },
  { id: 'shower_box', mapId: 'house', kind: 'interaction', layer: 'floor', x: 10, y: 2, interactionType: 'shower' },

  { id: 'street-crosswalk-barriers', mapId: 'street', kind: 'tile', layer: 'floor', x: 8, y: 4, w: 3, tileCode: 7, solid: true },
  { id: 'street-school-planter-collision', mapId: 'street', kind: 'tile', layer: 'floor', x: 12, y: 4, w: 2, tileCode: 7, solid: true },
  { id: 'street-asphalt', mapId: 'street', kind: 'tile', layer: 'floor', x: 0, y: 6, w: 15, h: 2, tileCode: 9 },
  { id: 'street-tree-1', mapId: 'street', kind: 'tile', layer: 'floor', x: 1, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-2', mapId: 'street', kind: 'tile', layer: 'floor', x: 3, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-3', mapId: 'street', kind: 'tile', layer: 'floor', x: 5, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-4', mapId: 'street', kind: 'tile', layer: 'floor', x: 7, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-5', mapId: 'street', kind: 'tile', layer: 'floor', x: 9, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-6', mapId: 'street', kind: 'tile', layer: 'floor', x: 11, y: 9, tileCode: 8, solid: true },
  { id: 'street-tree-7', mapId: 'street', kind: 'tile', layer: 'floor', x: 13, y: 9, tileCode: 8, solid: true },
  { id: 'street-facade', mapId: 'street', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'street-facade' },
  { id: 'street-decor', mapId: 'street', kind: 'scenery', layer: 'floor', x: 0, y: 0, sceneId: 'street-decor' },
  { id: 'school_facade_sign', mapId: 'street', kind: 'interaction', layer: 'wall', x: 12, y: 3, interactionType: 'sign', title: 'FACHADA — EDUCAÇÃO PROFISSIONAL', text: 'EEEP JAIME ALENCAR DE OLIVEIRA — Educação Profissional. Entre pelo portão verde para conhecer o campus!' },

  { id: 'restaurant-menu-board', mapId: 'restaurant', kind: 'scenery', layer: 'wall', x: 2, y: 0, sceneId: 'restaurant-menu', dialogueId: 'arriba-menu' },
  { id: 'menu_board', mapId: 'restaurant', kind: 'interaction', layer: 'wall', x: 2, y: 2, interactionType: 'sign', title: 'CARDÁPIO MEXICANO', text: 'ESPECIAL DA CASA: Super Burrito Californiano! Garante energia máxima e +1.1x de velocidade permanente!' },
  { id: 'cafeteria-structure', mapId: 'cafeteria', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'cafeteria' },

  { id: 'courtyard-planter-north-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 4, y: 1, tileCode: 7, solid: true },
  { id: 'courtyard-planter-north-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 10, y: 1, tileCode: 7, solid: true },
  { id: 'courtyard-planter-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 2, y: 2, tileCode: 7, solid: true },
  { id: 'courtyard-garden-north-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 3, y: 2, w: 3, tileCode: 2 },
  { id: 'courtyard-garden-north-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 9, y: 2, w: 3, tileCode: 2 },
  { id: 'courtyard-planter-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 12, y: 2, tileCode: 7, solid: true },
  { id: 'courtyard-garden-west-row', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 3, y: 3, tileCode: 2 },
  { id: 'courtyard-tree-north-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 4, y: 3, tileCode: 8, solid: true },
  { id: 'courtyard-garden-west-edge', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 5, y: 3, tileCode: 2 },
  { id: 'courtyard-garden-east-row', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 9, y: 3, tileCode: 2 },
  { id: 'courtyard-tree-north-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 10, y: 3, tileCode: 8, solid: true },
  { id: 'courtyard-garden-east-edge', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 11, y: 3, tileCode: 2 },
  { id: 'courtyard-garden-south-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 3, y: 4, w: 3, h: 2, tileCode: 2 },
  { id: 'courtyard-garden-south-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 9, y: 4, w: 3, h: 2, tileCode: 2 },
  { id: 'courtyard-garden-west-lower-row', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 3, y: 6, tileCode: 2 },
  { id: 'courtyard-tree-south-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 4, y: 6, tileCode: 8, solid: true },
  { id: 'courtyard-garden-west-lower-edge', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 5, y: 6, tileCode: 2 },
  { id: 'courtyard-garden-east-lower-row', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 9, y: 6, tileCode: 2 },
  { id: 'courtyard-tree-south-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 10, y: 6, tileCode: 8, solid: true },
  { id: 'courtyard-garden-east-lower-edge', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 11, y: 6, tileCode: 2 },
  { id: 'courtyard-planter-south-west', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 2, y: 7, tileCode: 7, solid: true },
  { id: 'courtyard-garden-west-lower-bank', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 3, y: 7, w: 4, h: 2, tileCode: 2 },
  { id: 'courtyard-planter-south-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 12, y: 7, tileCode: 7, solid: true },
  { id: 'courtyard-garden-east-lower-bank', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 9, y: 7, w: 3, tileCode: 2 },
  { id: 'courtyard-garden-south-middle-east', mapId: 'courtyard', kind: 'tile', layer: 'floor', x: 8, y: 8, w: 4, tileCode: 2 },
  { id: 'courtyard-scenery', mapId: 'courtyard', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'courtyard' },
  { id: 'patio_bench_info', mapId: 'courtyard', kind: 'interaction', layer: 'wall', x: 3, y: 0, interactionType: 'sign', title: 'BANCO DO PÁTIO', text: 'Bancos quadrados de alvenaria branca com assento de madeira escura e palmeiras ornamentais no centro do pátio.' },
  { id: 'patio_extinguisher', mapId: 'courtyard', kind: 'interaction', layer: 'wall', x: 11, y: 0, interactionType: 'sign', title: 'MAPA DO CAMPUS EEEP', text: 'TÉRREO: Refeitório (Oeste), Biblioteca (Leste), Manutenção e Administração (Corredor Norte). 2º ANDAR (Escada): Lab. Desenvolvimento e Central de Redes.' },

  { id: 'corridor1f-lockers-west', mapId: 'corridor_1f', kind: 'tile', layer: 'floor', x: 1, y: 1, w: 2, tileCode: 3, solid: true },

  { id: 'corridor1f-stair-stripe', mapId: 'corridor_1f', kind: 'tile', layer: 'floor', x: 6, y: 1, w: 3, tileCode: 6 },

  { id: 'corridor1f-lockers-east', mapId: 'corridor_1f', kind: 'tile', layer: 'floor', x: 12, y: 1, w: 2, tileCode: 3, solid: true },
  { id: 'corridor1f-lockers-lower-west', mapId: 'corridor_1f', kind: 'tile', layer: 'floor', x: 1, y: 6, w: 2, tileCode: 3, solid: true },
  { id: 'corridor1f-lockers-lower-east', mapId: 'corridor_1f', kind: 'tile', layer: 'floor', x: 12, y: 6, w: 2, tileCode: 3, solid: true },
  { id: 'corridor1f-stair', mapId: 'corridor_1f', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'corridor' },
  { id: 'c1_lockers', mapId: 'corridor_1f', kind: 'interaction', layer: 'wall', x: 2, y: 1, interactionType: 'sign', title: 'ARMÁRIOS & EXTINTOR', text: 'Fileira de armários escolares (lockers) cinzas e extintor de incêndio na parede branca com faixa vermelha.' },

  { id: 'corridor2f-lockers-west', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 1, y: 1, w: 3, tileCode: 3, solid: true },
  { id: 'corridor2f-poster-left', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 6, y: 1, tileCode: 5, solid: true },
  { id: 'corridor2f-poster-right', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 8, y: 1, tileCode: 5, solid: true },
  { id: 'corridor2f-lockers-east', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 11, y: 1, w: 3, tileCode: 3, solid: true },
  { id: 'corridor2f-rail-collider-2', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 5, y: 5, tileCode: 7, solid: true },
  { id: 'corridor2f-rail-collider-3', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 9, y: 5, tileCode: 7, solid: true },
  { id: 'corridor2f-rail-collider-4', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 13, y: 5, tileCode: 7, solid: true },
  { id: 'corridor2f-left-railing', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 1, y: 6, w: 4, tileCode: 6, solid: true },
  { id: 'corridor2f-right-railing', mapId: 'corridor_2f', kind: 'tile', layer: 'floor', x: 10, y: 6, w: 4, tileCode: 6, solid: true },
  { id: 'corridor2f-scenery', mapId: 'corridor_2f', kind: 'scenery', layer: 'wall', x: 0, y: 0, sceneId: 'corridor2f' },
  { id: 'c2_mural1', mapId: 'corridor_2f', kind: 'interaction', layer: 'wall', x: 6, y: 1, interactionType: 'sign', title: 'MURAL DE PROJETOS DS', text: 'Exposição dos projetos integradores em React, TypeScript, Banco de Dados e Redes criados pelos alunos do 3º ano.' },
  { id: 'c2_mural2', mapId: 'corridor_2f', kind: 'interaction', layer: 'wall', x: 8, y: 1, interactionType: 'sign', title: 'PASSARELA SUPERIOR', text: 'Corrimão tubular pintado de vermelho intenso com vista panorâmica para as palmeiras do pátio central.' },

  { id: 'library-rules-board-dialogue', mapId: 'library', kind: 'interaction', layer: 'wall', x: 6, y: 0, interactionType: 'sign', title: 'REGRAS DA BIBLIOTECA', text: 'Silêncio, cuidado com os livros e bons estudos!' },
  { id: 'book_clean_code', mapId: 'library', kind: 'interaction', layer: 'floor', x: 5, y: 3, interactionType: 'sign', title: 'ESTANTE DE COMPUTAÇÃO', text: 'Livros em destaque: "Código Limpo", "Redes de Computadores" e "Sistemas Operacionais Modernos".' }
];

export function getMapDecorationsForMap(mapId: string): MapDecorationItem[] {
  return MAP_DECORATIONS.filter(item => item.mapId === mapId);
}

export function getLabDecorationsForMap(mapId: string): LabDecorationItem[] {
  return LAB_DECORATIONS.filter(item => item.mapId === mapId);
}
