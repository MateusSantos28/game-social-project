import { ADM_M1_FORMULAS, ADM_M1_ROUNDS } from '../data/minigames';
import { createMinigameLifecycle } from './lifecycle';
import type { MinigameContext, MinigameCleanup } from './types';

export function runAdmM1({ body, feedback, title, status, sound, completeMission, exit, onCommand }: MinigameContext): MinigameCleanup {
  const lifecycle = createMinigameLifecycle(onCommand);
  let round = 0;
  let selected = 0;
  body.classList.add('adm-m1');

  function render(): void {
    const item = ADM_M1_ROUNDS[round];
    selected = 0;
    status.textContent = `META ${round + 1}/3`;
    body.innerHTML = `<div class="mg-instruction">Meta: <strong>${item.goal}</strong></div><div class="mg-spreadsheet"><div class="mg-formula-bar"><b>fx</b><span id="mgFormula">${ADM_M1_FORMULAS[selected]}</span></div><table><tbody>${item.values.map((value, index) => `<tr><td>B${index + 1}</td><td>${value}</td></tr>`).join('')}<tr class="mg-result-row"><td>B4</td><td id="mgResult">?</td></tr></tbody></table></div><div class="mg-options" id="formulaOptions"></div>`;
    const options = body.querySelector<HTMLElement>('#formulaOptions');
    if (!options) return;
    ADM_M1_FORMULAS.forEach((formula, index) => {
      const cell = document.createElement('div');
      cell.className = `mg-formula-choice${index === selected ? ' selected' : ''}`;
      cell.textContent = formula;
      options.appendChild(cell);
    });
  }

  function move(step: number): void {
    selected = (selected + step + ADM_M1_FORMULAS.length) % ADM_M1_FORMULAS.length;
    const formula = body.querySelector<HTMLElement>('#mgFormula');
    const result = body.querySelector<HTMLElement>('#mgResult');
    if (formula) formula.textContent = ADM_M1_FORMULAS[selected];
    if (result) result.textContent = '';
    body.querySelectorAll<HTMLElement>('.mg-formula-choice').forEach((cell, index) => {
      cell.classList.toggle('selected', index === selected);
    });
  }

  lifecycle.onCommand(command => {
    if (command === 'b') return exit();
    if (command === 'up') move(-1);
    else if (command === 'down') move(1);
    else if (command === 'a') {
      if (selected !== ADM_M1_ROUNDS[round].answer) {
        sound.beep();
        feedback.textContent = 'Fórmula diferente da meta. Escolha outra célula.';
        return;
      }
      sound.select();
      const result = body.querySelector<HTMLElement>('#mgResult');
      if (result) result.textContent = '✓';
      feedback.textContent = '✓ Fórmula aplicada!';
      round++;
      if (round === ADM_M1_ROUNDS.length) completeMission(1);
      else render();
    }
  });

  title.textContent = 'ADM M1: FÓRMULA CERTA NO EXCEL';
  render();
  return () => {
    body.classList.remove('adm-m1');
    lifecycle.cleanup();
  };
}
