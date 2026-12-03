export function MinigameOverlay() {
  return (
    <div className="overlay-screen" id="minigameOverlay">
      <div className="mg-header">
        <div className="mg-title" id="mgTitle">
          MISSÃO
        </div>
        <div className="mg-status" id="mgStatus">
          Etapa 1/3
        </div>
        <span className="mg-header-action" id="mgExitBtn">
          [B] AÇÃO / VOLTAR
        </span>
      </div>
      <div className="mg-body" id="mgBody" />
      <div className="mg-feedback" id="mgFeedback" />
      <div className="mg-command-footer">
        [SETAS] MOVER • [A] CONFIRMAR • [B] VOLTAR
      </div>
    </div>
  );
}
