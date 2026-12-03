import { DEV_M2_SHUFFLE_ORDER, getDevM2Steps } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { DevM2Context, MinigameCleanup } from './types';

export function runDevM2({ body, feedback, title, status, sound, completeMission, exit, onCommand, heroName }: DevM2Context): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  const steps = getDevM2Steps(heroName);
  const queue: number[] = [];
  let selected = 0;

  function render(): void {
    const available = DEV_M2_SHUFFLE_ORDER.filter(step => !queue.includes(step));
    selected = Math.min(selected, Math.max(0, available.length - 1));
    status.textContent = `FILA ${queue.length}/4`;
    body.innerHTML = `<div class="mg-instruction">▲/▼ seleciona • A adiciona • B desfaz.</div><div class="mg-sheet"><div class="mg-sheet-heading">ORDEM FINAL</div><div class="mg-sheet-queue">${queue.map(step => steps[step]).join('<br>') || 'Fila vazia'}</div><div class="mg-options" id="algoOpts"></div></div>`;
    const list = body.querySelector<HTMLElement>('#algoOpts');
    if (!list) return;
    available.forEach((step, index) => {
      const item = document.createElement('div');
      item.className = `mg-option-btn${index === selected ? ' selected' : ''}`;
      item.textContent = steps[step];
      list.appendChild(item);
    });
  }

  lifecycle.onCommand(command => {
    if (command === 'b') {
      if (queue.length) {
        queue.pop();
        selected = 0;
        sound.beep();
        render();
      } else exit();
      return;
    }
    const available = DEV_M2_SHUFFLE_ORDER.filter(step => !queue.includes(step));
    if (command === 'up' || command === 'down') {
      selected = (selected + (command === 'up' ? available.length - 1 : 1)) % available.length;
      render();
    } else if (command === 'a') {
      if (available[selected] !== queue.length) {
        sound.beep();
        feedback.textContent = 'Essa etapa ainda não pode entrar na fila.';
        return;
      }
      queue.push(available[selected]);
      sound.select();
      feedback.textContent = '✓ Etapa adicionada.';
      if (queue.length === steps.length) completeMission(2);
      else render();
    }
  });

  title.textContent = 'DEV M2: ORDEM DO ALGORITMO';
  render();
  return lifecycle.cleanup;
}
