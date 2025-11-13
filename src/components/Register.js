import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Register() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!usuario || !senha) {
      setMsg("Preencha todos os campos.");
      return;
    }

    // ⚖️ Salva no armazenamento local (simulação)
    localStorage.setItem("usuarioRegistrado", JSON.stringify({ usuario, senha }));

    setMsg("Cadastro realizado com sucesso!");
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="register-container">
      <h2>
        Cadastro <span>JurisApp ⚖️</span>
      </h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Crie um nome de usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Crie uma senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit">Cadastrar</button>
      </form>

      {msg && (
        <p style={{ color: msg.includes("sucesso") ? "green" : "red" }}>{msg}</p>
      )}

      <div style={{ marginTop: "10px" }}>
        <a href="/login">Voltar ao login</a>
      </div>
    </div>
  );
}
