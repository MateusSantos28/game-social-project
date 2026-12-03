import type { GbaCommand } from '../types/game';

export interface MinigameSound {
  beep(): void;
  select(): void;
  error(): void;
}

export interface MinigameContext {
  body: HTMLElement;
  feedback: HTMLElement;
  title: HTMLElement;
  status: HTMLElement;
  sound: MinigameSound;
  completeMission(missionNumber: 1 | 2): void;
  exit(): void;
  onCommand(listener: (command: GbaCommand) => void): () => void;
}

export interface DevM2Context extends MinigameContext {
  heroName: string;
}

export type MinigameCleanup = () => void;
