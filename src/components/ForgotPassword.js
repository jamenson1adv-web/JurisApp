import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      setMsg("Digite um e-mail válido.");
      return;
    }

    // ⚖️ Simula envio de e-mail
    setMsg("Instruções de recuperação enviadas para o e-mail informado.");

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="forgot-container">
      <h2>
        Recuperar Senha <span>JurisApp ⚖️</span>
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Digite seu e-mail cadastrado"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Enviar</button>
      </form>

      {msg && (
        <p style={{ color: msg.includes("enviadas") ? "green" : "red" }}>{msg}</p>
      )}

      <div style={{ marginTop: "10px" }}>
        <a href="/login">Voltar ao login</a>
      </div>
    </div>
  );
}
