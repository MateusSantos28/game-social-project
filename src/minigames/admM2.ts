import { ADM_M2_ROUNDS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runAdmM2({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let round = 0;
  let selected = 0;

  function render(): void {
    const sheet = ADM_M2_ROUNDS[round];
    const row = sheet.rows[selected];
    status.textContent = `ERRO ${round + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Use ▲/▼ para localizar a única célula com erro.</div><div class="mg-spreadsheet"><div class="mg-formula-bar"><b>fx</b><span>${row.formula}</span></div><table><tbody>${sheet.rows.map((item, index) => `<tr class="mg-sheet-row${index === selected ? ' selected' : ''}"><td>A${index + 1}</td><td class="mg-sheet-cell${index === selected ? ' selected' : ''}">${item.cell}</td><td>${item.result}</td></tr>`).join('')}</tbody></table></div>`;
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command === 'up' || command === 'down') {
      selected = (selected + (command === 'up' ? 3 : 1)) % 4;
      render();
    } else if (command === 'a') {
      const sheet = ADM_M2_ROUNDS[round];
      if (selected !== sheet.targetRow) {
        sound.beep();
        feedback.textContent = 'Essa célula não contém o erro da rodada.';
        return;
      }
      sound.select();
      feedback.textContent = `✓ Corrigido para ${sheet.fix}`;
      round++;
      if (round === ADM_M2_ROUNDS.length) completeMission(2);
      else {
        selected = 0;
        render();
      }
    }
  });

  title.textContent = 'ADM M2: CAÇA AO #ERRO! NO EXCEL';
  render();
  return lifecycle.cleanup;
}
