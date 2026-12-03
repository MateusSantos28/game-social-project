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
  private readonly mobileKeyboardKeys: Record<Direction, Set<string>> = {
    up: new Set<string>(),
    down: new Set<string>(),
    left: new Set<string>(),
    right: new Set<string>()
  };
  private readonly mobilePointerIds: Record<Direction, Set<number>> = {
    up: new Set<number>(),
    down: new Set<number>(),
    left: new Set<number>(),
    right: new Set<number>()
  };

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
    Object.values(this.mobileKeyboardKeys).forEach(keys => keys.clear());
    Object.values(this.mobilePointerIds).forEach(pointerIds => pointerIds.clear());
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
      if (this.isMobileLayout()) {
        this.mobileKeyboardKeys[direction].add(event.code);
        this.syncMobileDirection(direction);
      } else {
        const alreadyPressed = this.keys[direction];
        this.keys[direction] = true;
        if (!alreadyPressed && this.actions.getMode() === 'doom') {
          this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], true);
        }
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

    if (this.isMobileLayout()) {
      this.mobileKeyboardKeys[direction].delete(event.code);
      this.syncMobileDirection(direction);
    } else {
      this.mobileKeyboardKeys[direction].delete(event.code);
      this.keys[direction] = false;
      if (this.actions.getMode() === 'doom') {
        this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], false);
      }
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
    const activePointerIds = new Set<number>();
    const press = (event: PointerEvent): void => {
      event.preventDefault();
      if (activePointerIds.has(event.pointerId)) return;
      activePointerIds.add(event.pointerId);
      button.setPointerCapture(event.pointerId);
      button.classList.add('pressed');
      if (this.isMobileLayout()) {
        this.mobilePointerIds[direction].add(event.pointerId);
        this.syncMobileDirection(direction);
        this.vibrateMobile();
      } else {
        this.keys[direction] = true;
        if (this.actions.getMode() === 'doom') {
          this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], true);
        }
      }
      this.emitCommand(direction);
    };
    const release = (event: PointerEvent): void => {
      event.preventDefault();
      const wasActive = activePointerIds.delete(event.pointerId);
      const wasMobilePointer = this.mobilePointerIds[direction].delete(event.pointerId);
      if (this.isMobileLayout() || wasMobilePointer) {
        if (!wasActive && !wasMobilePointer) return;
        this.syncMobileDirection(direction);
      } else {
        this.keys[direction] = false;
        if (this.actions.getMode() === 'doom') {
          this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], false);
        }
      }
      if (activePointerIds.size === 0) {
        button.classList.remove('pressed');
      }
    };

    this.addPointerListeners(button, press, release, () => this.isMobileLayout());
  }

  private addActionButtonListeners(button: HTMLButtonElement, command: 'a' | 'b'): void {
    const activePointerIds = new Set<number>();
    const press = (event: PointerEvent): void => {
      event.preventDefault();
      if (activePointerIds.has(event.pointerId)) return;
      activePointerIds.add(event.pointerId);
      button.setPointerCapture(event.pointerId);
      button.classList.add('pressed');
      if (this.isMobileLayout()) this.vibrateMobile();
      this.emitCommand(command);
    };
    const release = (event: PointerEvent): void => {
      event.preventDefault();
      activePointerIds.delete(event.pointerId);
      if (activePointerIds.size === 0) button.classList.remove('pressed');
    };

    this.addPointerListeners(button, press, release, () => this.isMobileLayout());
  }

  private addPointerListeners(
    button: HTMLButtonElement,
    press: (event: PointerEvent) => void,
    release: (event: PointerEvent) => void,
    releaseOnLeave: () => boolean
  ): void {
    const handlePointerLeave = (event: PointerEvent): void => {
      if (releaseOnLeave()) release(event);
    };
    button.addEventListener('pointerdown', press);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('pointerleave', handlePointerLeave);
    this.cleanups.push(() => {
      button.removeEventListener('pointerdown', press);
      button.removeEventListener('pointerup', release);
      button.removeEventListener('pointercancel', release);
      button.removeEventListener('pointerleave', handlePointerLeave);
    });
  }

  private isMobileLayout(): boolean {
    return document.querySelector('.console-wrapper[data-mobile="true"]') !== null;
  }

  private syncMobileDirection(direction: Direction): void {
    const wasPressed = this.keys[direction];
    const isPressed = this.mobileKeyboardKeys[direction].size > 0
      || this.mobilePointerIds[direction].size > 0;
    this.keys[direction] = isPressed;
    if (wasPressed !== isPressed && this.actions.getMode() === 'doom') {
      this.actions.sendDoomKey(DOOM_DIRECTION_KEYS[direction], isPressed);
    }
  }

  private vibrateMobile(): void {
    if (this.isMobileLayout()) navigator.vibrate?.(10);
  }
}
