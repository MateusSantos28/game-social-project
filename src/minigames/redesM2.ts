import { REDES_M2_CONNECTIONS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runRedesM2({ body, feedback, title, status, sound, completeMission, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let connection = 0;

  function render(): void {
    const item = REDES_M2_CONNECTIONS[connection];
    status.textContent = `CONEXÃO ${connection + 1}/4`;
    body.innerHTML = `<div class="mg-instruction">A libera uma conexão segura • B bloqueia uma ameaça.</div><div class="mg-firewall-card${item.legitimate ? ' safe' : ' unsafe'}"><span>${item.legitimate ? 'CONEXÃO SEGURA' : 'AMEAÇA DETECTADA'}</span><strong>${item.label}</strong><small>${item.legitimate ? 'A • LIBERAR' : 'B • BLOQUEAR'}</small></div>`;
  }

  lifecycle.onCommand(command => {
    if (command !== 'a' && command !== 'b') return;
    if (command !== REDES_M2_CONNECTIONS[connection].action) {
      sound.beep();
      feedback.textContent = 'Ação incorreta: revise a conexão antes de decidir.';
      return;
    }
    sound.select();
    feedback.textContent = command === 'a' ? '✓ Conexão liberada.' : '✓ Ameaça bloqueada.';
    connection++;
    if (connection === REDES_M2_CONNECTIONS.length) completeMission(2);
    else render();
  });

  title.textContent = 'REDES M2: PORTEIRO DO FIREWALL';
  render();
  return lifecycle.cleanup;
}
