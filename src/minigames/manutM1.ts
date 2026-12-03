import { MANUT_M1_DIAGNOSTICS, MANUT_M1_OPTIONS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runManutM1({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let round = 0;
  let selected = 0;

  function render(): void {
    selected = 0;
    status.textContent = `DEFEITO ${round + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Diagnóstico: <strong>${MANUT_M1_DIAGNOSTICS[round].defect}</strong></div><div class="mg-options" id="benchOptions"></div>`;
    const list = body.querySelector<HTMLElement>('#benchOptions');
    if (!list) return;
    MANUT_M1_OPTIONS.forEach((part, index) => {
      const item = document.createElement('div');
      item.className = `mg-option-btn${index === selected ? ' selected' : ''}`;
      item.textContent = part;
      list.appendChild(item);
    });
  }

  function move(step: number): void {
    selected = (selected + step + MANUT_M1_OPTIONS.length) % MANUT_M1_OPTIONS.length;
    body.querySelectorAll<HTMLElement>('.mg-option-btn').forEach((item, index) => {
      item.classList.toggle('selected', index === selected);
    });
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command === 'up') move(-1);
    else if (command === 'down') move(1);
    else if (command === 'a') {
      if (MANUT_M1_OPTIONS[selected] !== MANUT_M1_DIAGNOSTICS[round].answer) {
        sound.beep();
        feedback.textContent = 'Essa peça não resolve o defeito. Tente outra.';
        return;
      }
      sound.select();
      feedback.textContent = '✓ Diagnóstico confirmado.';
      round++;
      if (round === MANUT_M1_DIAGNOSTICS.length) completeMission(1);
      else render();
    }
  });

  title.textContent = 'MANUT M1: DIAGNÓSTICO DE BANCADA';
  render();
  return lifecycle.cleanup;
}
