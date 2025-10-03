import { useEffect, useState } from "react";
import "./Player.css";

export default function Player() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    fetch("./core/story.html", { method: "HEAD", cache: "no-store" })
      .then((r) => setStatus(r.ok ? "ready" : "missing"))
      .catch(() => setStatus("missing"));
  }, []);

  if (status === "checking") {
    return (
      <div className="player-container">
        <div className="player-message">Verificando conteúdo em ./core…</div>
      </div>
    );
  }

  if (status === "missing") {
    return (
      <div className="player-container">
        <div className="player-message error">
          Nenhum conteúdo foi encontrado na pasta <code>core</code>.
        </div>
      </div>
    );
  }

  return (
    <div className="player-iframe">
      <iframe
        title="storyline"
        src="./core/story.html"
        allow="fullscreen"
        allowFullScreen
      />
    </div>
  );
}
