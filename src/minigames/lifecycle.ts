import type { GbaCommand } from '../types/game';
import type { MinigameCleanup } from './types';

export interface MinigameLifecycle {
  onCommand(listener: (command: GbaCommand) => void): () => void;
  clearTimeouts(): void;
  schedule(callback: () => void, delayMs: number): void;
  scheduleInterval(callback: () => void, intervalMs: number): number | null;
  clearInterval(intervalId: number | null): void;
  cleanup: MinigameCleanup;
}

export function createMinigameLifecycle(
  subscribe: (listener: (command: GbaCommand) => void) => () => void
): MinigameLifecycle {
  const timeoutIds = new Set<number>();
  const intervalIds = new Set<number>();
  const commandUnsubscribers = new Set<() => void>();
  let isActive = true;

  function onCommand(listener: (command: GbaCommand) => void): () => void {
    if (!isActive) return () => undefined;
    const unsubscribe = subscribe(command => {
      if (isActive) listener(command);
    });
    commandUnsubscribers.add(unsubscribe);
    return () => {
      if (!commandUnsubscribers.delete(unsubscribe)) return;
      unsubscribe();
    };
  }

  function clearTimeouts(): void {
    timeoutIds.forEach(timeoutId => window.clearTimeout(timeoutId));
    timeoutIds.clear();
  }

  function schedule(callback: () => void, delayMs: number): void {
    if (!isActive) return;
    let timeoutId = 0;
    timeoutId = window.setTimeout(() => {
      timeoutIds.delete(timeoutId);
      if (isActive) callback();
    }, delayMs);
    timeoutIds.add(timeoutId);
  }

  function scheduleInterval(callback: () => void, intervalMs: number): number | null {
    if (!isActive) return null;
    const intervalId = window.setInterval(() => {
      if (isActive) callback();
    }, intervalMs);
    intervalIds.add(intervalId);
    return intervalId;
  }

  function clearInterval(intervalId: number | null): void {
    if (intervalId === null || !intervalIds.delete(intervalId)) return;
    window.clearInterval(intervalId);
  }

  function cleanup(): void {
    if (!isActive) return;
    isActive = false;
    clearTimeouts();
    intervalIds.forEach(intervalId => window.clearInterval(intervalId));
    intervalIds.clear();
    commandUnsubscribers.forEach(unsubscribe => unsubscribe());
    commandUnsubscribers.clear();
  }

  return {
    onCommand,
    clearTimeouts,
    schedule,
    scheduleInterval,
    clearInterval,
    cleanup
  };
}
