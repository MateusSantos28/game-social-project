import { useEffect, type CSSProperties } from 'react';
import { GameCanvas } from './components/canvas/GameCanvas';
import { Hud } from './components/hud/Hud';
import { DialogueOverlay } from './components/dialogue/DialogueOverlay';
import { MinigameOverlay } from './components/minigame/MinigameOverlay';
import { BattleOverlay } from './components/battle/BattleOverlay';
import { ContractOverlay } from './components/contract/ContractOverlay';
import { TitleScreen } from './components/screens/TitleScreen';
import { CharSelectOverlay } from './components/screens/CharSelectOverlay';
import { HallOfFameOverlay } from './components/hall/HallOfFameOverlay';
import { GameControls } from './components/controls/GameControls';
import { AreaBanner } from './components/hud/AreaBanner';
import { useMobileLayout } from './hooks/useMobileLayout';

type MobileRootStyle = CSSProperties & { '--gba-scale'?: number };

function DoomOverlay() {
  return (
    <div className="overlay-screen" id="doomOverlay" style={{ background: '#09090b', padding: 0 }}>
      <div
        className="mg-header"
        style={{
          background: '#450a0a',
          borderBottom: '2px solid #dc2626',
          padding: '4px 8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 5
        }}
      >
        <div className="mg-title" style={{ color: '#facc15', fontSize: 10 }}>
          🔥 DOOM (1993) — MS-DOS EMULATOR
        </div>
        <div id="doomStats" style={{ color: '#fca5a5', fontSize: 8 }}>
          CARREGANDO JS-DOS...
        </div>
        <button
          className="hud-btn"
          id="btnExitDoom"
          style={{ background: '#dc2626', color: '#fff', borderColor: '#fde047' }}
        >
          ✖ PARAR DOOM
        </button>
      </div>
      <div
        id="jsdosViewport"
        style={{
          position: 'relative',
          flex: 1,
          width: '100%',
          height: '100%',
          background: '#000',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div
          id="jsdosContainer"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      <div
        style={{
          background: '#18181b',
          color: '#a1a1aa',
          fontSize: 8,
          textAlign: 'center',
          padding: '3px 6px',
          borderTop: '1px solid #3f3f46'
        }}
      >
        USE AS SETAS PARA MOVER • A ATIRA / ABRE PORTAS • B SAI
      </div>
    </div>
  );
}

export default function App() {
  const { isMobile, orientation, screenScale } = useMobileLayout();
  const mobileStyle: MobileRootStyle | undefined = isMobile
    ? { '--gba-scale': screenScale }
    : undefined;

  useEffect(() => {
    let cancelled = false;
    let cleanup = (): void => {};
    void import('./main').then(({ startGame }) => {
      if (!cancelled) cleanup = startGame();
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return (
    <main
      className="console-wrapper"
      data-mobile={isMobile ? 'true' : undefined}
      data-orientation={isMobile ? orientation : undefined}
      style={mobileStyle}
    >
      <Hud />
      <div className="screen-bezel">
        <div className="screen-stage">
          <div className="screen-viewport">
            <GameCanvas />
            <AreaBanner />
            <div className="fade-overlay" id="fadeOverlay" />
            <TitleScreen />
            <CharSelectOverlay />
            <DialogueOverlay />
            <MinigameOverlay />
            <BattleOverlay />
            <ContractOverlay />
            <DoomOverlay />
            <HallOfFameOverlay />
          </div>
        </div>
      </div>
      <GameControls />
    </main>
  );
}
