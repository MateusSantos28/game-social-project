import { DEV_M1_QUESTIONS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runDevM1({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let round = 0;
  let selected = 0;

  function render(): void {
    const question = DEV_M1_QUESTIONS[round];
    selected = 0;
    status.textContent = `QUESTÃO ${round + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Complete a lacuna:</div><pre class="mg-code-box">${question.code}</pre><div class="mg-options" id="bugOpts"></div>`;
    const list = body.querySelector<HTMLElement>('#bugOpts');
    if (!list) return;
    question.options.forEach((option, index) => {
      const cell = document.createElement('div');
      cell.className = `mg-option-btn${index === selected ? ' selected' : ''}`;
      cell.textContent = option;
      list.appendChild(cell);
    });
  }

  function selectOption(step: number): void {
    const length = DEV_M1_QUESTIONS[round].options.length;
    selected = (selected + step + length) % length;
    body.querySelectorAll<HTMLElement>('.mg-option-btn').forEach((item, index) => {
      item.classList.toggle('selected', index === selected);
    });
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command === 'up') selectOption(-1);
    else if (command === 'down') selectOption(1);
    else if (command === 'a') {
      if (selected !== DEV_M1_QUESTIONS[round].answer) {
        sound.beep();
        feedback.textContent = 'Ainda não. Revise a lacuna e tente outra resposta.';
        return;
      }
      sound.select();
      feedback.textContent = '✓ Código correto!';
      round++;
      if (round === DEV_M1_QUESTIONS.length) completeMission(1);
      else render();
    }
  });

  title.textContent = 'DEV M1: QUIZ DE CÓDIGO';
  render();
  return lifecycle.cleanup;
}
