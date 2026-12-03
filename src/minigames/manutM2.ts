import { MANUT_M2_CONFIG, MANUT_M2_PARTS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runManutM2({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let piece = 0;
  let position = 0;
  let direction = 1;
  let timer: number | null = null;
  let canHit = true;

  function render(): void {
    status.textContent = `PEÇA ${piece + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Aperte A quando o marcador passar pela faixa verde.</div><div class="mg-sheet"><div class="mg-sheet-heading">${MANUT_M2_PARTS[piece]}</div><div class="mg-timing-track"><div class="mg-timing-zone"></div><div class="mg-timing-marker" id="timingMarker"></div></div></div>`;
    const marker = body.querySelector<HTMLElement>('#timingMarker');
    if (marker) marker.style.left = `${position}%`;
  }

  function stopMarker(): void {
    lifecycle.clearInterval(timer);
    timer = null;
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command !== 'a') return;
    if (!canHit || position < MANUT_M2_CONFIG.greenStart || position > MANUT_M2_CONFIG.greenEnd) {
      sound.beep();
      feedback.textContent = 'Quase! Continue observando o marcador.';
      return;
    }
    sound.select();
    canHit = false;
    feedback.textContent = '✓ Peça encaixada!';
    piece++;
    if (piece === MANUT_M2_PARTS.length) {
      stopMarker();
      completeMission(2);
    } else render();
  });

  title.textContent = 'MANUT M2: ENCAIXE NA PLACA-MÃE';
  render();
  timer = lifecycle.scheduleInterval(() => {
    position += direction * MANUT_M2_CONFIG.markerStep;
    if (position >= 100) {
      position = 100;
      direction = -1;
    } else if (position <= 0) {
      position = 0;
      direction = 1;
    }
    if (position < MANUT_M2_CONFIG.greenStart || position > MANUT_M2_CONFIG.greenEnd) canHit = true;
    const marker = body.querySelector<HTMLElement>('#timingMarker');
    if (marker) marker.style.left = `${position}%`;
  }, MANUT_M2_CONFIG.frameInterval);
  return lifecycle.cleanup;
}
