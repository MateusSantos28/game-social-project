import { getMorningIntroDialogue } from '../data/dialogues';
import type { AreaInfo, CourseAreaKey, CastInfo, Direction, GameState, DialogueLine } from '../types/game';

interface UiSound {
  enabled: boolean;
  beep: () => void;
  select: () => void;
  success: () => void;
  rooster: () => void;
  setBgm: (mode: 'explore' | 'battle' | null) => void;
}

interface UiMapEntity {
  type: string;
  id?: string;
  name?: string;
  char?: string;
}

interface UiMap {
  entities: UiMapEntity[];
}

interface UiControllerDependencies {
  state: GameState;
  maps: Record<string, UiMap>;
  areaInfo: Record<string, AreaInfo>;
  sound: UiSound;
  getCast: () => CastInfo;
  renderPortrait: (canvasId: string, charKey: string) => void;
  startDialogue: (lines: DialogueLine[]) => void;
  save: () => boolean;
  updateHUD?: () => void;
}

const AREA_KEYS: CourseAreaKey[] = ['dev', 'manut', 'adm', 'redes'];
const SCHOOL_MAPS = ['courtyard', 'corridor_1f', 'corridor_2f', 'cafeteria', 'library'];

export class UiController {
  private areaBannerTimeout: number | null = null;

  constructor(private readonly dependencies: UiControllerDependencies) {}

  public showAreaBanner(areaLabel: string): void {
    if (this.dependencies.state.mode !== 'explore') {
      this.hideAreaBanner();
      return;
    }

    const banner = document.getElementById('areaBanner');
    const text = document.getElementById('areaBannerText');
    const area = this.dependencies.areaInfo[this.dependencies.state.currentMap];
    if (!banner || !text) throw new Error('Required area banner elements not found.');
    if (!area) throw new Error(`Missing area information for map "${this.dependencies.state.currentMap}".`);

    if (this.areaBannerTimeout !== null) window.clearTimeout(this.areaBannerTimeout);
    text.textContent = areaLabel;
    banner.style.setProperty('--area-banner-accent', area.color);
    banner.setAttribute('aria-hidden', 'false');
    banner.classList.add('is-visible');
    this.areaBannerTimeout = window.setTimeout(() => {
      this.hideAreaBanner();
    }, 2200);
  }

  public syncAreaBannerMode(): void {
    if (this.dependencies.state.mode !== 'explore' && this.areaBannerTimeout !== null) {
      this.hideAreaBanner();
    }
  }

  public destroy(): void {
    this.hideAreaBanner();
  }

  public countBadges(): number {
    return AREA_KEYS.filter(area => this.dependencies.state.progress[area].boss).length;
  }

  public syncCharacterUI(): void {
    const { state } = this.dependencies;
    const cast = this.dependencies.getCast();
    const guideEntity = this.dependencies.maps.courtyard.entities.find(entity => entity.type === 'guide');
    if (guideEntity) {
      guideEntity.id = cast.guideKey;
      guideEntity.name = cast.guideName;
      guideEntity.char = cast.guideKey;
    }

    const btnGuide = document.getElementById('btnGuide');
    if (btnGuide) btnGuide.textContent = `💬 GUIA ${cast.guideUpper}`;

    const btnBurrito = document.getElementById('btnBurrito');
    if (btnBurrito) {
      if (state.burritoActive) {
        btnBurrito.style.display = 'inline-block';
        btnBurrito.textContent = '🌯 1.1x ON';
        btnBurrito.style.background = '#15803d';
        btnBurrito.style.borderColor = '#4ade80';
      } else if (state.hasBurrito) {
        btnBurrito.style.display = 'inline-block';
        btnBurrito.textContent = '🌯 COMER';
        btnBurrito.style.background = '#ea580c';
        btnBurrito.style.borderColor = '#fde047';
      } else {
        btnBurrito.style.display = 'none';
      }
    }

    const playerNameLabel = document.getElementById('playerNameLabel');
    if (playerNameLabel) playerNameLabel.textContent = cast.heroUpper;

    const contractBody = document.getElementById('contractBodyText');
    if (contractBody) {
      contractBody.innerHTML = `Eu, <strong>${cast.heroFullName}</strong>, estudante visitante que veio conhecer os cursos da <strong>EEEP Jaime Alencar de Oliveira</strong>, declaro que concluí todas as 4 áreas do curso de Desenvolvimento de Sistemas sob a orientação de <strong>${cast.guideFullName}</strong>, e confirmo minha matrícula!`;
    }
    const signLabel = document.getElementById('contractSignLabel');
    if (signLabel) {
      signLabel.textContent = `BOTÃO A ASSINA • A NOVAMENTE CONFIRMA • B LIMPA (${cast.heroUpper}):`;
    }

    const hofTitle = document.getElementById('hofTitle');
    if (hofTitle) hofTitle.textContent = `PARABÉNS, ${cast.heroUpper}!`;
    const hofHeroRole = document.getElementById('hofHeroRole');
    if (hofHeroRole) hofHeroRole.textContent = cast.heroRoleLabel;
    const hofGuideRole = document.getElementById('hofGuideRole');
    if (hofGuideRole) hofGuideRole.textContent = `GUIA ${cast.guideUpper}`;
    const hofSubtitle = document.getElementById('hofSubtitle');
    if (hofSubtitle) {
      hofSubtitle.textContent = `Você conquistou as 4 Insígnias, venceu todos os chefes e assinou seu contrato! ${cast.welcomeWord} ao curso de Desenvolvimento de Sistemas!`;
    }
  }

  public updateHUD(): void {
    const { state, areaInfo } = this.dependencies;
    const cast = this.dependencies.getCast();
    const info = areaInfo[state.currentMap] || areaInfo.courtyard;
    const areaElement = document.getElementById('hudAreaName');
    if (areaElement) areaElement.textContent = info.name;

    AREA_KEYS.forEach(area => {
      const element = document.getElementById('badge-' + area);
      if (!element) return;
      if (state.progress[area].boss) element.classList.add('earned');
      else element.classList.remove('earned');
    });

    const earned = this.countBadges();
    let objective = '';
    if (state.currentMap === 'house') {
      objective = state.showered
        ? 'Banho tomado! Saia pela porta para ir à rua.'
        : 'Vá até o chuveiro no banheiro (direita) tomar banho!';
    } else if (state.currentMap === 'street') {
      objective = 'Siga pela rua à direita até a entrada da EEEP Jaime Alencar!';
    } else if (state.currentMap === 'restaurant') {
      objective = state.hasBurrito
        ? 'Super Burrito na mochila! Saia pela porta para voltar à rua.'
        : 'Fale com o David no balcão para pegar o Super Burrito!';
    } else if (earned === 4 && !state.contractSigned) {
      objective = `Todas as 4 Insígnias! Fale ${cast.guidePrep} no Pátio Central!`;
    } else if (state.contractSigned) {
      objective = `Parabéns! Você já é ${cast.studentWord} de DS da Jaime Alencar!`;
    } else if (SCHOOL_MAPS.includes(state.currentMap)) {
      const nextArea = AREA_KEYS.find(area => !state.progress[area].boss);
      if (nextArea) {
        objective = `Explore a escola e visite ${areaInfo[nextArea].name} (${earned}/4 Insígnias)`;
      }
    } else if (this.isAreaKey(state.currentMap)) {
      const progress = state.progress[state.currentMap];
      if (!progress.m1 || !progress.m2) {
        const done = (progress.m1 ? 1 : 0) + (progress.m2 ? 1 : 0);
        objective = `Conclua as 2 Missões da sala (${done}/2) para liberar os Chefes!`;
      } else if (!progress.boss) {
        objective = `Missões ok! Enfrente ${areaInfo[state.currentMap].bosses}!`;
      } else {
        objective = 'Área concluída! Volte pelo corredor para explorar outra sala.';
      }
    }
    const objectiveElement = document.getElementById('hudObjective');
    if (objectiveElement) objectiveElement.textContent = objective;
  }

  public selectCharCard(charKey: 'bryan' | 'helena'): void {
    this.dependencies.state.playerChar = charKey;
    this.dependencies.sound.beep();
    const cardBryan = document.getElementById('cardSelectBryan');
    const cardHelena = document.getElementById('cardSelectHelena');
    if (cardBryan && cardHelena) {
      cardBryan.classList.toggle('selected', charKey === 'bryan');
      cardHelena.classList.toggle('selected', charKey === 'helena');
      cardBryan.style.border = charKey === 'bryan' ? '2px solid #facc15' : '2px solid transparent';
      cardHelena.style.border = charKey === 'helena' ? '2px solid #facc15' : '2px solid transparent';
    }
  }

  public moveTitleSelection(direction: Direction): void {
    const buttons = this.getTitleButtons();
    if (buttons.length < 2) {
      this.updateTitleSelection();
      return;
    }

    const increment = direction === 'left' || direction === 'up' ? -1 : 1;
    const currentIndex = buttons.findIndex(button => button.classList.contains('selected'));
    const index = currentIndex < 0 ? 0 : currentIndex;
    const nextIndex = (index + increment + buttons.length) % buttons.length;
    this.applyTitleSelection(buttons, nextIndex);
  }

  public getSelectedTitleButtonId(): string {
    const buttons = this.getTitleButtons();
    if (buttons.length === 0) return 'btnStartGame';
    const selectedIndex = buttons.findIndex(button => button.classList.contains('selected'));
    const index = selectedIndex < 0 ? 0 : selectedIndex;
    this.applyTitleSelection(buttons, index);
    return buttons[index].id;
  }

  public updateTitleSelection(): void {
    const buttons = this.getTitleButtons();
    if (buttons.length === 0) return;
    const selectedIndex = buttons.findIndex(button => button.classList.contains('selected'));
    this.applyTitleSelection(buttons, selectedIndex < 0 ? 0 : selectedIndex);
  }

  public openCharSelectFromTitle(): void {
    const { state } = this.dependencies;
    if (state.mode !== 'title') return;
    this.dependencies.sound.select();
    document.getElementById('titleScreen')?.classList.remove('active');
    document.getElementById('charSelectScreen')?.classList.add('active');
    state.mode = 'charSelect';
    this.dependencies.renderPortrait('selectBryanCanvas', 'bryan');
    this.dependencies.renderPortrait('selectHelenaCanvas', 'helena');
    this.selectCharCard(state.playerChar);
  }

  public confirmCharacterAndStart(): void {
    const { state, sound } = this.dependencies;
    if (state.mode !== 'charSelect') return;
    sound.success();
    this.syncCharacterUI();
    document.getElementById('charSelectScreen')?.classList.remove('active');
    state.mode = 'explore';
    this.updateHUD();
    if (sound.enabled) sound.setBgm('explore');

    if (!state.introSeen) {
      state.introSeen = true;
      const cast = this.dependencies.getCast();
      this.dependencies.save();
      sound.rooster();
      this.dependencies.startDialogue(getMorningIntroDialogue(cast));
    }
  }

  public cancelCharacterSelection(): void {
    this.dependencies.sound.beep();
    document.getElementById('charSelectScreen')?.classList.remove('active');
    document.getElementById('titleScreen')?.classList.add('active');
    this.dependencies.state.mode = 'title';
  }

  public showTitleScreen(): void {
    document.getElementById('hallOfFameOverlay')?.classList.remove('active');
    document.getElementById('charSelectScreen')?.classList.remove('active');
    document.getElementById('titleScreen')?.classList.add('active');
    this.dependencies.state.mode = 'title';
    this.updateTitleSelection();
  }

  private getTitleButtons(): HTMLButtonElement[] {
    return Array.from(document.querySelectorAll<HTMLButtonElement>('#titleScreen .title-action'))
      .filter(button => button.style.display !== 'none' && getComputedStyle(button).display !== 'none');
  }

  private applyTitleSelection(buttons: HTMLButtonElement[], selectedIndex: number): void {
    buttons.forEach((button, index) => {
      button.classList.toggle('selected', index === selectedIndex);
    });
  }

  private isAreaKey(mapKey: string): mapKey is CourseAreaKey {
    return AREA_KEYS.some(area => area === mapKey);
  }

  private hideAreaBanner(): void {
    if (this.areaBannerTimeout !== null) {
      window.clearTimeout(this.areaBannerTimeout);
      this.areaBannerTimeout = null;
    }

    const banner = document.getElementById('areaBanner');
    if (!banner) return;
    banner.classList.remove('is-visible');
    banner.setAttribute('aria-hidden', 'true');
  }
}
