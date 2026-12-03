export function TitleScreen() {
  return (
    <div className="overlay-screen active" id="titleScreen">
      <div className="title-badge">
        DESENVOLVIMENTO DE SISTEMAS 2026
      </div>
      <div className="title-logo">
        <h1>
          DS JOURNEY:
          <br />
          JAIME ALENCAR
        </h1>
        <p>EEEP Jaime Alencar de Oliveira!</p>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 10,
          flexWrap: 'wrap',
          justifyContent: 'center',
          margin: '4px 0'
        }}
      >
        <button
          className="btn-pixel blue title-action"
          id="btnContinueGame"
          style={{ display: 'none' }}
        >
          ▶ CONTINUAR JORNADA
        </button>
        <button className="btn-pixel title-action" id="btnStartGame">
          ▶ INICIAR JORNADA
        </button>
      </div>
      <div className="blink-text">USE AS SETAS E O BOTÃO A PARA ESCOLHER</div>
    </div>
  );
}
