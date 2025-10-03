import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function App() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("./core/meta.xml", {
          method: "HEAD",
          cache: "no-store",
        });
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (alive && res.ok && ct.includes("xml")) {
          navigate("/curso", { replace: true });
        } else if (alive) {
          setStatus("missing");
        }
      } catch {
        if (alive) setStatus("missing");
      }
    })();
    return () => {
      alive = false;
    };
  }, [navigate]);

  if (status === "checking") {
    return (
      <div className="app-container">
        <h1>Storyline Reader</h1>
        <p>by Jonatha Teixeira</p>
        <p className="notice">Verificando conteúdo na pasta Core…</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1>Storyline Reader</h1>
      <p>by Jonatha Teixeira</p>
      <p className="notice">
        <b>Notice:</b> no content found in the Core folder.
      </p>
    </div>
  );
}
