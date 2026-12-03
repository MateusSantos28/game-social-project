import type { Direction, GbaCommand, KeysState } from '../types/game';

interface InputSystemActions {
  getMode: () => string;
  sendDoomKey: (keyCode: number, pressed: boolean) => void;
}

const DOOM_DIRECTION_KEYS: Record<Direction, number> = {
  up: 38,
  down: 40,
  left: 37,
  right: 39
};

const KEY_DIRECTIONS: Record<string, Direction> = {
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right'
};

const KEY_COMMANDS: Record<string, 'a' | 'b'> = {
  Enter: 'a',
  Space: 'a',
  KeyZ: 'a',
  Escape: 'b',
  Backspace: 'b',
  KeyX: 'b'
};

function isDirection(value: string | undefined): value is Direction {
  return value === 'up' || value === 'down' || value === 'left' || value === 'right';
}

export class InputSystem {
  public readonly keys: KeysState = {
    up: false,
    down: false,
    left: false,
    right: false
  };

  private readonly cleanups: (() => void)[] = [];
  private readonly commandListeners = new Set<(cmd: GbaCommand) => void>();

  constructor(private readonly actions: InputSystemActions) {
    this.addWindowListener('keydown', this.handleKeyDown);
    this.addWindowListener('keyup', this.handleKeyUp);
    this.addPhysicalControlListeners();
  }

  public onCommand(listener: (cmd: GbaCommand) => void): () => void {
    this.commandListeners.add(listener);
    const unsubscribe = (): void => {
      this.commandListeners.delete(listener);
    };
    return unsubscribe;
  }

  public destroy(): void {
    this.cleanups.forEach((cleanup) => cleanup());
    this.cleanups.length = 0;
    this.commandListeners.clear();
    this.keys.up = false;
    this.keys.down = false;
    this.keys.left = false;
    this.keys.right = false;
  }

  private emitCommand(command: GbaCommand): void {
    this.commandListeners.forEach((listener) => listener(command));
  }

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    const direction = KEY_DIRECTIONS[event.code];
    const command = KEY_COMMANDS[event.code];
    if (!direction && !command) return;

    event.preventDefault();
    if (direction) {
      const alreadyPressed = this.keys[direction];
      this.keys[direction] = true;
      if (!alreadyPressed && this.actions.getMode() === 'doom') {
        this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], true);
      }
    }

    if (!event.repeat) {
      if (direction) this.emitCommand(direction);
      else if (command) this.emitCommand(command);
    }
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    const direction = KEY_DIRECTIONS[event.code];
    if (!direction) return;

    this.keys[direction] = false;
    if (this.actions.getMode() === 'doom') {
      this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], false);
    }
  };

  private addWindowListener<K extends 'keydown' | 'keyup'>(
    type: K,
    listener: (event: KeyboardEvent) => void
  ): void {
    window.addEventListener(type, listener);
    this.cleanups.push(() => window.removeEventListener(type, listener));
  }

  private addPhysicalControlListeners(): void {
    document.querySelectorAll<HTMLButtonElement>('.dpad-btn').forEach((button) => {
      const direction = button.dataset.dir;
      if (!isDirection(direction)) return;
      this.addControlListeners(button, direction);
    });

    const buttonA = document.getElementById('btnA');
    const buttonB = document.getElementById('btnB');
    if (buttonA instanceof HTMLButtonElement) this.addActionButtonListeners(buttonA, 'a');
    if (buttonB instanceof HTMLButtonElement) this.addActionButtonListeners(buttonB, 'b');
  }

  private addControlListeners(button: HTMLButtonElement, direction: Direction): void {
    const press = (event: PointerEvent): void => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      button.classList.add('pressed');
      this.keys[direction] = true;
      if (this.actions.getMode() === 'doom') {
        this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], true);
      }
      this.emitCommand(direction);
    };
    const release = (event: PointerEvent): void => {
      event.preventDefault();
      this.keys[direction] = false;
      button.classList.remove('pressed');
      if (this.actions.getMode() === 'doom') {
        this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], false);
      }
    };

    this.addPointerListeners(button, press, release);
  }

  private addActionButtonListeners(button: HTMLButtonElement, command: 'a' | 'b'): void {
    const press = (event: PointerEvent): void => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      button.classList.add('pressed');
      this.emitCommand(command);
    };
    const release = (event: PointerEvent): void => {
      event.preventDefault();
      button.classList.remove('pressed');
    };

    this.addPointerListeners(button, press, release);
  }

  private addPointerListeners(
    button: HTMLButtonElement,
    press: (event: PointerEvent) => void,
    release: (event: PointerEvent) => void
  ): void {
    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    this.cleanups.push(() => {
      button.removeEventListener('pointerdown', press);
      button.removeEventListener('pointerup', release);
      button.removeEventListener('pointercancel', release);
    });
  }
}
