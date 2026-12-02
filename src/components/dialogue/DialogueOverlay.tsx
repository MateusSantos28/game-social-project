export function DialogueOverlay() {
  return (
    <div id="dialogueOverlay">
      <div className="fr-dialogue-box">
        <div className="dialogue-content">
          <div className="dialogue-speaker" id="dialogueSpeaker">
            GUIA
          </div>
          <div className="dialogue-text" id="dialogueText" />
        </div>
        <div className="dialogue-next">▼</div>
      </div>
    </div>
  );
}
