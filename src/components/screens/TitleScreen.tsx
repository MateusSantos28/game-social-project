export function TitleScreen() {
  return (
    <div className="overlay-screen active" id="titleScreen">
      <div className="title-badge">
        EDIÇÃO FIRERED • DESENVOLVIMENTO DE SISTEMAS
      </div>
      <div className="title-logo">
        <h1>
          JORNADA DS:
          <br />
          JAIME ALENCAR
        </h1>
        <p>De casa até a EEEP Jaime Alencar de Oliveira!</p>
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
          className="btn-pixel blue"
          id="btnContinueGame"
          style={{ display: 'none' }}
        >
          ▶ CONTINUAR JORNADA
        </button>
        <button className="btn-pixel" id="btnStartGame">
          ▶ INICIAR JORNADA
        </button>
      </div>
      <div className="blink-text">PRESSIONE ENTER OU CLIQUE PARA COMEÇAR</div>
    </div>
  );
}
