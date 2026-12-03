import { SpriteCanvas } from '../canvas/SpriteCanvas';

export function CharSelectOverlay() {
  return (
    <div className="overlay-screen char-select-screen" id="charSelectScreen">
      <div className="title-badge">SELEÇÃO DE PERSONAGEM</div>
      <div className="char-select-header">
        <h1>QUEM VAI JOGAR?</h1>
        <p>O outro personagem será seu Guia na escola!</p>
      </div>
      <div className="char-select-cards">
        <div className="title-char-card char-select-card" id="cardSelectBryan">
          <SpriteCanvas id="selectBryanCanvas" width={48} height={48} />
          <span>JOGAR COM BRYAN</span>
          <small>Guia: Helena</small>
        </div>
        <div className="title-char-card char-select-card" id="cardSelectHelena">
          <SpriteCanvas id="selectHelenaCanvas" width={48} height={48} />
          <span>JOGAR COM HELENA</span>
          <small>Guia: Bryan</small>
        </div>
      </div>
      <button className="btn-pixel green char-select-confirm" id="btnConfirmChar">
        ▶ CONFIRMAR ESCOLHA
      </button>
      <div className="blink-text char-select-instructions">
        USE ◀ ▶ PARA ESCOLHER • A CONFIRMA • B VOLTA
      </div>
    </div>
  );
}
