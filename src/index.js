import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.js";
import "./index.css";

// Renderiza o aplicativo React
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// Registrar o service worker para PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then(() => console.log("⚖️ Service Worker registrado com sucesso."))
      .catch((err) => console.error("❌ Erro ao registrar Service Worker:", err));
  });
}
