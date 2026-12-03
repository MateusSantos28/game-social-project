import type { CastInfo, GbaCommand } from '../types/game';

interface ContractSound {
  beep: () => void;
  error: () => void;
  fanfare: () => void;
}

interface ContractSystemDependencies {
  sound: ContractSound;
  getCast: () => CastInfo;
  setMode: (mode: 'contract' | 'hof') => void;
  setContractSigned: (signed: boolean) => void;
  save: () => boolean;
  syncCharacterUI: () => void;
  renderPortrait: (canvasId: string, charKey: string) => void;
  updateHUD: () => void;
}

export class ContractSystem {
  private hasSigned = false;
  private canvas: HTMLCanvasElement | null = null;
  private context: CanvasRenderingContext2D | null = null;
  private signatureTimer: ReturnType<typeof setInterval> | null = null;

  constructor(private readonly dependencies: ContractSystemDependencies) {}

  public setupSignaturePad(): void {
    const canvasElement = document.getElementById('signatureCanvas');
    if (!(canvasElement instanceof HTMLCanvasElement)) return;
    const context = canvasElement.getContext('2d');
    if (!context) return;

    this.canvas = canvasElement;
    this.context = context;
  }

  public open(): void {
    this.dependencies.setMode('contract');
    this.hasSigned = false;
    this.stopSignatureAnimation();
    this.dependencies.syncCharacterUI();

    const message = document.getElementById('contractMsg');
    if (message) message.textContent = '';

    if (this.canvas && this.context) {
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    document.getElementById('contractOverlay')?.classList.add('active');
  }

  public handleCommand(command: GbaCommand): void {
    if (command === 'b') {
      this.clearSignature();
    } else if (command === 'a') {
      if (!this.hasSigned) this.drawSignature();
      else if (!this.signatureTimer) this.confirmSignature();
    }
  }

  public destroy(): void {
    this.stopSignatureAnimation();
    this.canvas = null;
    this.context = null;
  }

  private drawSignature(): void {
    if (!this.canvas || !this.context) {
      this.dependencies.sound.error();
      const message = document.getElementById('contractMsg');
      if (message) message.textContent = 'Não foi possível desenhar a assinatura.';
      return;
    }

    this.hasSigned = true;
    const signature = this.dependencies.getCast().heroFullName;
    let visibleCharacters = 0;
    const drawProgress = (): void => {
      if (!this.canvas || !this.context) return;
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.context.fillStyle = '#1e3a8a';
      this.context.font = 'italic 34px "VT323", cursive';
      this.context.textBaseline = 'middle';
      this.context.fillText(signature.slice(0, visibleCharacters), 24, this.canvas.height / 2);
    };

    this.stopSignatureAnimation();
    drawProgress();
    this.signatureTimer = setInterval(() => {
      visibleCharacters++;
      drawProgress();
      if (visibleCharacters >= signature.length) this.stopSignatureAnimation();
    }, 75);

    const message = document.getElementById('contractMsg');
    if (message) message.textContent = '';
  }

  private clearSignature(): void {
    this.dependencies.sound.beep();
    this.stopSignatureAnimation();
    if (this.canvas && this.context) {
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    this.hasSigned = false;
    const message = document.getElementById('contractMsg');
    if (message) message.textContent = '';
  }

  private confirmSignature(): void {
    if (!this.hasSigned) {
      this.dependencies.sound.error();
      const message = document.getElementById('contractMsg');
      if (message) {
        message.textContent = 'Por favor, assine no quadro acima antes de confirmar!';
      }
      return;
    }

    const cast = this.dependencies.getCast();
    this.dependencies.sound.fanfare();
    this.dependencies.setContractSigned(true);
    this.dependencies.save();
    this.dependencies.syncCharacterUI();
    document.getElementById('contractOverlay')?.classList.remove('active');
    document.getElementById('hallOfFameOverlay')?.classList.add('active');
    this.dependencies.setMode('hof');
    this.dependencies.renderPortrait('hofHeroCanvas', cast.heroKey);
    this.dependencies.renderPortrait('hofGuideCanvas', cast.guideKey);
    this.dependencies.updateHUD();
  }

  private stopSignatureAnimation(): void {
    if (!this.signatureTimer) return;
    clearInterval(this.signatureTimer);
    this.signatureTimer = null;
  }
}
