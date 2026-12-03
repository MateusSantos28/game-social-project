import { REDES_M1_SEQUENCES } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { Direction } from '../types/game';
import type { MinigameContext, MinigameCleanup } from './types';

const SYMBOLS: Record<Direction, string> = { up: '▲', right: '►', down: '▼', left: '◄' };

export function runRedesM1({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let round = 0;
  let entered = 0;
  let ready = false;

  function render(): void {
    const sequence = REDES_M1_SEQUENCES[round];
    status.textContent = `HANDSHAKE ${round + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Repita a sequência com as Setas. Um erro reinicia apenas esta sequência.</div><div class="mg-sheet"><div class="mg-sheet-heading">SERVIDOR</div><div class="mg-signal-sequence">${sequence.map(direction => SYMBOLS[direction]).join(' ')}</div><div class="mg-sheet-heading">SEU SINAL</div><div class="mg-signal-sequence">${sequence.map((_, index) => index < entered ? SYMBOLS[sequence[index]] : '＿').join(' ')}</div></div>`;
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command === 'a') {
      if (!ready) return;
      sound.select();
      round++;
      entered = 0;
      ready = false;
      feedback.textContent = '✓ Sinal sincronizado!';
      if (round === REDES_M1_SEQUENCES.length) completeMission(1);
      else render();
      return;
    }
    if (command !== 'up' && command !== 'down' && command !== 'left' && command !== 'right') return;
    if (ready) return;
    const sequence = REDES_M1_SEQUENCES[round];
    if (command !== sequence[entered]) {
      entered = 0;
      sound.beep();
      feedback.textContent = 'Sinal fora de ordem. Repita a sequência atual.';
    } else {
      entered++;
      feedback.textContent = '';
      if (entered === sequence.length) {
        ready = true;
        feedback.textContent = 'Sequência recebida. Aperte A para sincronizar.';
      }
    }
    render();
  });

  title.textContent = 'REDES M1: HANDSHAKE DE REDE';
  render();
  return lifecycle.cleanup;
}
