import { Sound } from './systems/Sound';
import { renderPortrait } from './render/CharacterRenderer';
import { MapRenderer } from './render/MapRenderer';
import { BattleCreatureRenderer } from './render/BattleCreatureRenderer';
import { DialogueSystem } from './systems/DialogueSystem';
import { SaveSystem } from './systems/SaveSystem';
import { InputSystem } from './systems/InputSystem';
import { BattleSystem } from './systems/BattleSystem';
import { ContractSystem } from './systems/ContractSystem';
import { ExplorationSystem } from './systems/ExplorationSystem';
import { UiController } from './systems/UiController';
import { DoomSystem } from './systems/DoomSystem';

import type {
  GameState,
  CastInfo,
  CourseAreaKey,
  AreaInfo,
  Direction,
  GbaCommand,
  BossData
} from './types/game';

import {
  getDialogueById,
  getContinueGameDialogue,
  getBurritoDialogue,
  MISSION_ALREADY_DONE_DIALOGUE,
  getMissionCompleteDialogue,
  getBattleVictoryDialogue,
  getBattleDefeatDialogue
} from './data/dialogues';

import { MAPS as MAP_DATA } from './data/maps';
import { getBossData } from './data/bosses';
import { runDevM1 } from './minigames/devM1';
import { runDevM2 } from './minigames/devM2';
import { runManutM1 } from './minigames/manutM1';
import { runManutM2 } from './minigames/manutM2';
import { runAdmM1 } from './minigames/admM1';
import { runAdmM2 } from './minigames/admM2';
import { runRedesM1 } from './minigames/redesM1';
import { runRedesM2 } from './minigames/redesM2';
import { CANVAS_RENDER_SCALE } from './constants/game';


let runtimeInitialized = false;
let cleanupRuntime: (() => void) | null = null;

export function destroyGame(): void {
  cleanupRuntime?.();
  cleanupRuntime = null;
  runtimeInitialized = false;
}

export function initializeGame(): void {
  if (runtimeInitialized) return;
  runtimeInitialized = true;

  const gameApi = (() => {
  'use strict';

  const TILE = 32;
  const BASE_PLAYER_SPEED = 2.4;
  const CANVAS_WIDTH = 480;
  const CANVAS_HEIGHT = 320;
  const MAPS_BY_NAME: Record<string, (typeof MAP_DATA)[keyof typeof MAP_DATA]> = MAP_DATA;
  const getElement = (id: string): HTMLElement => {
    const element = document.getElementById(id);
    if (!element) throw new Error(`Required element not found: #${id}`);
    return element;
  };
  let saveNoticeTimer: ReturnType<typeof setTimeout> | null = null;
  let gameLoopRafId: number | null = null;
  const isDirection = (value: string): value is Direction =>
    value === 'up' || value === 'down' || value === 'left' || value === 'right';
  const isProgressState = (value: unknown): value is GameState['progress'] => {
    if (!value || typeof value !== 'object') return false;
    const progress = value as Record<string, unknown>;
    return (['dev', 'manut', 'adm', 'redes'] as const).every(area => {
      const entry = progress[area];
      if (!entry || typeof entry !== 'object') return false;
      const areaProgress = entry as Record<string, unknown>;
      return typeof areaProgress.m1 === 'boolean'
        && typeof areaProgress.m2 === 'boolean'
        && typeof areaProgress.boss === 'boolean';
    });
  };

  function showSaveNotice(): void {
    const el = document.getElementById('saveToast');
    if (!el) return;
    el.classList.add('visible');
    if (saveNoticeTimer) clearTimeout(saveNoticeTimer);
    saveNoticeTimer = setTimeout(() => {
      el.classList.remove('visible');
      saveNoticeTimer = null;
    }, 1800);
  }

  /* ==========================================================================
     2. ESTADO GLOBAL DO JOGO E ELENCO DINÂMICO
  ========================================================================== */
  const state: GameState = {
    mode: 'title', // title | charSelect | explore | dialogue | minigame | battle | contract | hof
    playerChar: 'bryan',
    currentMap: 'house',
    introSeen: false,
    schoolIntroSeen: false,
    showered: false,
    hasBurrito: false,
    burritoActive: false,
    contractSigned: false,
    exclamationEmote: null,
    player: {
      x: 3 * TILE + 5,
      y: 3 * TILE + 5,
      w: 22,
      h: 22,
      dir: 'down',
      frame: 0,
      stepTimer: 0,
      hp: 100,
      maxHp: 100
    },
    progress: {
      dev: { m1: false, m2: false, boss: false },
      manut: { m1: false, m2: false, boss: false },
      adm: { m1: false, m2: false, boss: false },
      redes: { m1: false, m2: false, boss: false }
    },
  };

  /* ==========================================================================
     SISTEMA DE PERSISTÊNCIA LOCAL (LOCALSTORAGE) COM AUTO-SAVE
  ========================================================================== */
  const Storage = new SaveSystem(
    () => ({
      playerChar: state.playerChar,
      progress: state.progress,
      contractSigned: state.contractSigned,
      introSeen: state.introSeen,
      schoolIntroSeen: state.schoolIntroSeen,
      showered: state.showered,
      hasBurrito: state.hasBurrito,
      burritoActive: state.burritoActive,
      currentMap: state.currentMap,
      player: {
        x: Math.round(state.player.x),
        y: Math.round(state.player.y),
        dir: state.player.dir,
        hp: state.player.hp,
        maxHp: state.player.maxHp
      },
      savedAt: Date.now()
    }),
    (data) => {
      if (data.playerChar === 'bryan' || data.playerChar === 'helena') {
        state.playerChar = data.playerChar;
      }
      if (isProgressState(data.progress)) state.progress = data.progress;
      state.contractSigned = !!data.contractSigned;
      state.introSeen = !!data.introSeen;
      state.schoolIntroSeen = !!data.schoolIntroSeen;
      state.showered = !!data.showered;
      state.hasBurrito = !!data.hasBurrito;
      state.burritoActive = !!data.burritoActive;
      if (data.currentMap && MAPS_BY_NAME[data.currentMap]) {
        state.currentMap = data.currentMap;
      }
      if (data.player) {
        state.player.x = data.player.x ?? state.player.x;
        state.player.y = data.player.y ?? state.player.y;
        if (typeof data.player.dir === 'string' && isDirection(data.player.dir)) {
          state.player.dir = data.player.dir;
        }
        state.player.hp = data.player.hp ?? 100;
        state.player.maxHp = data.player.maxHp ?? 100;
      }
      syncCharacterUI();
    },
    showSaveNotice
  );

  const requireButton = (id: string): HTMLButtonElement => {
    const element = document.getElementById(id);
    if (!(element instanceof HTMLButtonElement)) {
      throw new Error(`Required button not found: #${id}`);
    }
    return element;
  };
  const saveGameButton = requireButton('btnSaveGame');
  const audioButton = requireButton('btnAudio');
  const handleSaveGame = (): void => {
    Storage.save();
  };
  const updateAudioButton = (): void => {
    audioButton.textContent = Sound.enabled ? '🔊 SOM' : '🔇 MUDO';
    audioButton.title = Sound.enabled ? 'Mutar som do jogo' : 'Ativar som do jogo';
    audioButton.setAttribute('aria-label', audioButton.title);
    audioButton.setAttribute('aria-pressed', String(Sound.enabled));
  };
  const handleAudioToggle = (): void => {
    Sound.enabled = !Sound.enabled;
    if (Sound.enabled) Sound.init();
    updateAudioButton();
  };
  saveGameButton.addEventListener('click', handleSaveGame);
  audioButton.addEventListener('click', handleAudioToggle);
  updateAudioButton();

  function getCast(): CastInfo {
    if (state.playerChar === 'bryan') {
      return {
        heroKey: 'bryan',
        heroName: 'Bryan',
        heroFullName: 'Bryan Ferreira',
        heroUpper: 'BRYAN',
        heroRoleLabel: 'NOVO ALUNO DS',
        studentWord: 'aluno',
        welcomeWord: 'Bem-vindo',
        guideKey: 'helena',
        guideName: 'Helena',
        guideFullName: 'Helena',
        guideUpper: 'HELENA',
        guidePrep: 'com a Helena'
      };
    }
    return {
      heroKey: 'helena',
      heroName: 'Helena',
      heroFullName: 'Helena',
      heroUpper: 'HELENA',
      heroRoleLabel: 'NOVA ALUNA DS',
      studentWord: 'aluna',
      welcomeWord: 'Bem-vinda',
      guideKey: 'bryan',
      guideName: 'Bryan',
      guideFullName: 'Bryan Ferreira',
      guideUpper: 'BRYAN',
      guidePrep: 'com o Bryan'
    };
  }

  const AREA_INFO: Record<string, AreaInfo> = {
    house: { name: 'CASA — QUARTO INDIE & BANHEIRO', color: '#8b5cf6' },
    street: { name: 'RUA — CAMINHO PARA A EEEP', color: '#0284c7' },
    restaurant: { name: 'RESTAURANTE ARRIBA SR CARLOS', color: '#ea580c' },
    courtyard: { name: 'PÁTIO CENTRAL — EEEP JAIME ALENCAR', color: '#16a34a' },
    corridor_1f: { name: 'CORREDOR TÉRREO — ALA DE SALAS', color: '#0f766e' },
    corridor_2f: { name: '2º ANDAR — CORREDOR DOS LABS', color: '#1d4ed8' },
    cafeteria: { name: 'REFEITÓRIO & ÁREA DE CONVIVÊNCIA', color: '#d97706' },
    library: { name: 'BIBLIOTECA & SALA DE ESTUDOS', color: '#7c3aed' },
    dev: { name: 'LAB. DESENVOLVIMENTO (2º ANDAR)', color: '#2563eb', badge: 'Insígnia do Código', bosses: 'Falcão & Alysson Gabriel' },
    manut: { name: 'OFICINA DE MANUTENÇÃO (TÉRREO)', color: '#ea580c', badge: 'Insígnia do Hardware', bosses: 'Igor & Leôncio' },
    adm: { name: 'SALA DE ADMINISTRAÇÃO (TÉRREO)', color: '#ca8a04', badge: 'Insígnia da Gestão', bosses: 'Maryanne & Wendila' },
    redes: { name: 'CENTRAL DE REDES (2º ANDAR)', color: '#7c3aed', badge: 'Insígnia da Conexão', bosses: 'Dudu & Alisson Coelho' }
  };

  /* ==========================================================================
     3. RENDERIZADOR DE SPRITES PIXEL-ART (PERSONAGENS E RETRATOS)
  ========================================================================== */
  function syncCharacterUI(): void {
    uiController.syncCharacterUI();
  }

  function consumeBurrito(): void {
    const cast = getCast();
    if (state.burritoActive) {
      Dialogue.start(getBurritoDialogue(true, cast));
      return;
    }
    if (!state.hasBurrito) return;
    Sound.eat();
    state.burritoActive = true;
    state.player.hp = state.player.maxHp;
    syncCharacterUI();
    Storage.save();
    Dialogue.start(getBurritoDialogue(false, cast));
  }

  /* ==========================================================================
     5. SISTEMA DE DIÁLOGOS ESTILO FIRERED
  ========================================================================== */
  const Dialogue = new DialogueSystem({
    setMode: (mode) => {
      state.mode = mode;
    },
    showOverlay: () => getElement('dialogueOverlay').classList.add('active'),
    hideOverlay: () => getElement('dialogueOverlay').classList.remove('active'),
    setSpeaker: (speaker) => {
      getElement('dialogueSpeaker').textContent = speaker;
    },
    setText: (text) => {
      getElement('dialogueText').textContent = text;
    },
    playBeep: () => Sound.beep()
  });

  const uiController = new UiController({
    state,
    maps: MAPS_BY_NAME,
    areaInfo: AREA_INFO,
    sound: Sound,
    getCast,
    renderPortrait: (canvasId, charKey) => renderPortrait(canvasId, charKey),
    startDialogue: lines => Dialogue.start(lines),
    save: () => Storage.save()
  });

  /* ==========================================================================
     6. HUD E SISTEMA DO GUIA DINÂMICO
  ========================================================================== */
  function countBadges(): number {
    return uiController.countBadges();
  }

  function updateHUD(): void {
    uiController.updateHUD();
  }

  function talkToGuide(): void {
    const cast = getCast();
    if (state.currentMap === 'house' || state.currentMap === 'street' || state.currentMap === 'restaurant') {
      Dialogue.start(getDialogueById('guide', cast, { guideStage: 'phone' }));
      return;
    }

    const earned = countBadges();

    if (earned === 4 && !state.contractSigned) {
      Sound.fanfare();
      Dialogue.start(getDialogueById('guide', cast, { guideStage: 'contract' }), () => {
        openContractScreen();
      });
      return;
    }

    Sound.heal();
    state.player.hp = state.player.maxHp;

    if (state.contractSigned) {
      Dialogue.start(getDialogueById('guide', cast, { guideStage: 'signed' }));
      return;
    }

    const areas: CourseAreaKey[] = ['dev', 'manut', 'adm', 'redes'];
    const pending = areas.filter(area => !state.progress[area].boss);
    const names = pending.map(k => AREA_INFO[k].name.replace('LAB. ', '').replace('OFICINA DE ', '').replace('SALA DE ', '').replace('CENTRAL DE ', ''));

    Dialogue.start(getDialogueById('guide', cast, { guideStage: 'status', earned, names }));
  }

  /* ==========================================================================
     7. OS 8 MINI-JOGOS (2 POR ÁREA)
  ========================================================================== */
  let activeMinigameCleanup: (() => void) | null = null;

  function closeMinigame(): void {
    if (activeMinigameCleanup) {
      activeMinigameCleanup();
      activeMinigameCleanup = null;
    }
    getElement('minigameOverlay').classList.remove('active');
    state.mode = 'explore';
    updateHUD();
  }

  function completeMission(area: CourseAreaKey, mNum: 1 | 2): void {
    const cast = getCast();
    Sound.success();
    state.progress[area][mNum === 1 ? 'm1' : 'm2'] = true;
    closeMinigame();
    Storage.save();
    const bothDone = state.progress[area].m1 && state.progress[area].m2;
    Dialogue.start(
      getMissionCompleteDialogue(AREA_INFO[area].name, AREA_INFO[area].bosses!, mNum, bothDone, cast)
    );
    updateHUD();
  }

  function openMinigameScreen(area: CourseAreaKey, mNum: 1 | 2): void {
    const overlay = getElement('minigameOverlay');
    const body = getElement('mgBody');
    const feedback = getElement('mgFeedback');
    const title = getElement('mgTitle');
    const status = getElement('mgStatus');

    state.mode = 'minigame';
    feedback.textContent = '';
    body.innerHTML = '';
    overlay.classList.add('active');
    const context = {
      body,
      feedback,
      title,
      status,
      sound: Sound,
      onCommand: (listener: (command: GbaCommand) => void) => Input.onCommand(listener),
      exit: closeMinigame,
      completeMission: (missionNumber: 1 | 2) => completeMission('dev', missionNumber)
    };
    const manutContext = {
      ...context,
      completeMission: (missionNumber: 1 | 2) => completeMission('manut', missionNumber)
    };
    const admContext = {
      ...context,
      completeMission: (missionNumber: 1 | 2) => completeMission('adm', missionNumber)
    };
    const redesContext = {
      ...context,
      completeMission: (missionNumber: 1 | 2) => completeMission('redes', missionNumber)
    };

    if (area === 'dev' && mNum === 1) activeMinigameCleanup = runDevM1(context);
    else if (area === 'dev' && mNum === 2) activeMinigameCleanup = runDevM2({ ...context, heroName: getCast().heroName });
    else if (area === 'manut' && mNum === 1) activeMinigameCleanup = runManutM1(manutContext);
    else if (area === 'manut' && mNum === 2) activeMinigameCleanup = runManutM2(manutContext);
    else if (area === 'adm' && mNum === 1) activeMinigameCleanup = runAdmM1(admContext);
    else if (area === 'adm' && mNum === 2) activeMinigameCleanup = runAdmM2(admContext);
    else if (area === 'redes' && mNum === 1) activeMinigameCleanup = runRedesM1(redesContext);
    else if (area === 'redes' && mNum === 2) activeMinigameCleanup = runRedesM2(redesContext);
  }

  function startMinigame(
    area: CourseAreaKey,
    mNum: 1 | 2,
    dialogueId: 'mission-intro'
  ): void {
    if (state.progress[area][mNum === 1 ? 'm1' : 'm2']) {
      Dialogue.start(MISSION_ALREADY_DONE_DIALOGUE);
      return;
    }

    const cast = getCast();
    const intro = getDialogueById(dialogueId, cast, { area, missionNumber: mNum });
    Dialogue.start(intro, () => {
      openMinigameScreen(area, mNum);
    }, { endMode: 'minigame' });
  }

  /* ==========================================================================
     8. SISTEMA DE BATALHA POKÉMON FIRERED + 4 MECÂNICAS ESPECIAIS ÚNICAS
  ========================================================================== */
  function transitionToBattle(area: CourseAreaKey): void {
    const fade = document.getElementById('fadeOverlay');
    Sound.select();
    if (fade) {
      fade.classList.add('active');
      setTimeout(() => {
        Battle.start(area);
        setTimeout(() => {
          fade.classList.remove('active');
        }, 140);
      }, 220);
    } else {
      Battle.start(area);
    }
  }

  const battleCreatureRenderer = new BattleCreatureRenderer();
  const renderBattleScene = (boss: BossData, area: CourseAreaKey, animFrame: 0 | 1): void => {
    const enemyCanvas = document.getElementById('bossSpriteCanvas');
    const playerCanvas = document.getElementById('playerSpriteCanvas');
    if (!(enemyCanvas instanceof HTMLCanvasElement)) {
      throw new Error('Required canvas not found: #bossSpriteCanvas');
    }
    if (!(playerCanvas instanceof HTMLCanvasElement)) {
      throw new Error('Required canvas not found: #playerSpriteCanvas');
    }
    const enemyContext = enemyCanvas.getContext('2d');
    const playerContext = playerCanvas.getContext('2d');
    if (!enemyContext || !playerContext) {
      throw new Error('Battle canvas 2D context is unavailable');
    }
    battleCreatureRenderer.drawEnemy(enemyContext, boss.creatureKey, area, animFrame);
    battleCreatureRenderer.drawPlayerBattleRig(playerContext, area, animFrame);
  };

  const Battle = new BattleSystem({
    state,
    sound: Sound,
    getCast,
    getBossData,
    renderBattleScene,
    syncCharacterUI,
    save: () => Storage.save(),
    updateHUD,
    countBadges,
    getAreaBadge: area => AREA_INFO[area].badge!,
    getVictoryDialogue: getBattleVictoryDialogue,
    getDefeatDialogue: getBattleDefeatDialogue,
    startDialogue: lines => Dialogue.start(lines)
  });

  /* ==========================================================================
     9. CONTRATO INTERATIVO COM ASSINATURA EM CANVAS + HALL DA FAMA
  ========================================================================== */
  const Contract = new ContractSystem({
    sound: Sound,
    getCast,
    setMode: mode => { state.mode = mode; },
    setContractSigned: signed => { state.contractSigned = signed; },
    save: () => Storage.save(),
    syncCharacterUI,
    renderPortrait,
    updateHUD
  });

  function openContractScreen(): void {
    Contract.open();
  }

  /* ==========================================================================
     10. EXPLORATION AND INTERACTIONS
  ========================================================================== */
  function interact(): void {
    exploration.interact();
  }

  const canvasElement = document.getElementById('gameCanvas');
  if (!(canvasElement instanceof HTMLCanvasElement)) {
    throw new Error('Required canvas not found: #gameCanvas');
  }
  const canvas = canvasElement;
  canvas.width = CANVAS_WIDTH * CANVAS_RENDER_SCALE;   // 960
  canvas.height = CANVAS_HEIGHT * CANVAS_RENDER_SCALE; // 640
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error('Canvas 2D context is unavailable');
  ctx.imageSmoothingEnabled = false;
  let animTick = 0;

  const mapRenderer = new MapRenderer(ctx);

  function renderGame(): void {
    mapRenderer.renderGame({
      mapId: state.currentMap,
      map: MAPS_BY_NAME[state.currentMap],
      player: state.player,
      cast: getCast(),
      animTick,
      renderedCharacters: exploration.getRenderedCharacters(state.currentMap),
      exclamationEmote: state.exclamationEmote
    });
  }

  /* ==========================================================================
     11B. EASTER EGG: DOOM ORIGINAL (1993) VIA JS-DOS + FALLBACK 3D OFFLINE
  ========================================================================== */
  /* ==========================================================================
     12. LOOP PRINCIPAL
  ========================================================================== */
  function updatePlayer(): void {
    exploration.updatePlayer(BASE_PLAYER_SPEED);
  }

  let gameRunning = true;

  let lastFrameTime: number | null = null;
  function gameLoop(timestamp = performance.now()): void {
    if (!gameRunning) return;
    const elapsedMs = lastFrameTime === null ? 0 : Math.max(0, timestamp - lastFrameTime);
    lastFrameTime = timestamp;
    if (state.exclamationEmote) {
      state.exclamationEmote.elapsedMs = Math.min(
        state.exclamationEmote.durationMs,
        state.exclamationEmote.elapsedMs + elapsedMs
      );
    }
    animTick++;
    updatePlayer();
    uiController.syncAreaBannerMode();
    renderGame();
    gameLoopRafId = requestAnimationFrame(gameLoop);
  }

  /* ==========================================================================
     13. EVENTOS DE TECLADO, MOUSE, SELEÇÃO DE PERSONAGEM E CONTROLES GBA
  ========================================================================== */
  function selectCharCard(charKey: 'bryan' | 'helena'): void {
    uiController.selectCharCard(charKey);
  }

  function openCharSelectFromTitle(): void {
    uiController.openCharSelectFromTitle();
  }

  function confirmCharacterAndStart(): void {
    uiController.confirmCharacterAndStart();
  }

  function resetGame(): void {
    exploration.cancelEncounterAlert();
    Sound.beep();
    Sound.stopBgm();
    state.currentMap = 'house';
    state.player.x = 3 * TILE + 5;
    state.player.y = 3 * TILE + 5;
    exploration.resetCharacterRuntime(state.currentMap);
    state.player.dir = 'down';
    state.player.hp = 100;
    state.contractSigned = false;
    state.introSeen = false;
    state.schoolIntroSeen = false;
    state.showered = false;
    state.hasBurrito = false;
    state.burritoActive = false;
    const areas: CourseAreaKey[] = ['dev', 'manut', 'adm', 'redes'];
    areas.forEach(area => {
      state.progress[area] = { m1: false, m2: false, boss: false };
    });
    syncCharacterUI();
    uiController.showTitleScreen();
    const btnCont = getElement('btnContinueGame');
    if (btnCont) btnCont.style.display = Storage.hasSave() ? 'inline-block' : 'none';
    uiController.updateTitleSelection();
    updateHUD();
  }

  const Input = new InputSystem({
    getMode: () => state.mode,
    sendDoomKey: (keyCode, pressed) => DoomGame.sendKey(keyCode, pressed)
  });

  const DoomGame = new DoomSystem({
    state,
    getKeys: () => Input.keys,
    sound: Sound
  });

  const exploration = new ExplorationSystem({
    state,
    maps: MAPS_BY_NAME,
    keys: Input.keys,
    getCast,
    sound: Sound,
    startDialogue: (lines, onComplete, options) => Dialogue.start(lines, onComplete, options),
    nextDialogueLine: () => Dialogue.nextLine(),
    getBattleQteResolve: () => Battle.qteResolve,
    talkToGuide,
    startMinigame,
    startBattle: transitionToBattle,
    startDoom: () => { void DoomGame.start(); },
    showAreaBanner: areaLabel => uiController.showAreaBanner(areaLabel),
    updateHUD,
    syncCharacterUI,
    save: () => Storage.save()
  });

  function continueGame(): void {
    if (Storage.load()) {
      const cast = getCast();
      Sound.success();
      getElement('titleScreen').classList.remove('active');
      state.mode = 'explore';
      updateHUD();
      if (Sound.enabled) Sound.setBgm('explore');
      Dialogue.start(getContinueGameDialogue(cast));
    }
  }

  Input.onCommand(command => {
    if (command === 'a' && state.exclamationEmote) return;

    if (state.mode === 'title') {
      if (command === 'a') {
        if (uiController.getSelectedTitleButtonId() === 'btnContinueGame') continueGame();
        else openCharSelectFromTitle();
      } else if (command !== 'b') {
        uiController.moveTitleSelection(command);
      }
      return;
    }

    if (state.mode === 'charSelect') {
      if (command === 'left') selectCharCard('bryan');
      else if (command === 'right') selectCharCard('helena');
      else if (command === 'a') confirmCharacterAndStart();
      else if (command === 'b') uiController.cancelCharacterSelection();
      return;
    }

    if (state.mode === 'dialogue') {
      if (command === 'a' && !Dialogue.skipTyping()) Dialogue.nextLine();
      return;
    }

    if (state.mode === 'battle') {
      Battle.handleCommand(command);
      return;
    }

    if (state.mode === 'contract') {
      Contract.handleCommand(command);
      return;
    }

    if (state.mode === 'doom') {
      if (command === 'a') DoomGame.shoot();
      else if (command === 'b') void DoomGame.stop();
      return;
    }

    if (state.mode === 'hof') {
      if (command === 'a') resetGame();
      return;
    }

    if (state.mode === 'minigame') {
      return;
    }

    if (state.mode === 'explore') {
      if (command === 'a') interact();
      else if (command === 'b' && state.hasBurrito) consumeBurrito();
    }
  });

  /* ==========================================================================
     14. INICIALIZAÇÃO
  ========================================================================== */
  let gameInitialized = false;
  function initGame(): void {
    if (gameInitialized) return;
    gameInitialized = true;
    syncCharacterUI();
    Contract.setupSignaturePad();
    if (Storage.hasSave()) {
      const btnCont = getElement('btnContinueGame');
      if (btnCont) btnCont.style.display = 'inline-block';
    }
    uiController.updateTitleSelection();
    updateHUD();
    gameLoop();
  }

  function destroyRuntime(): void {
    gameRunning = false;
    if (gameLoopRafId !== null) {
      cancelAnimationFrame(gameLoopRafId);
      gameLoopRafId = null;
    }
    if (saveNoticeTimer !== null) {
      clearTimeout(saveNoticeTimer);
      saveNoticeTimer = null;
    }
    saveGameButton.removeEventListener('click', handleSaveGame);
    audioButton.removeEventListener('click', handleAudioToggle);
    Input.destroy();
    Dialogue.destroy();
    Battle.destroy();
    Contract.destroy();
    exploration.destroy();
    uiController.destroy();
    if (DoomGame.active) void DoomGame.stop();
    if (activeMinigameCleanup) {
      activeMinigameCleanup();
      activeMinigameCleanup = null;
    }
    window.removeEventListener('DOMContentLoaded', initGame);
    if (window.onload === initGame) window.onload = null;
  }

  window.onload = initGame;
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }

  return { destroy: destroyRuntime };
  })();

  cleanupRuntime = gameApi.destroy;
}
