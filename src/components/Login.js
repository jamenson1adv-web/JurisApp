import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Login() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // ⚖️ Simulação de login local (pode conectar ao Firebase ou API depois)
    if (usuario === "admin" && senha === "1234") {
      localStorage.setItem("usuario", usuario);
      navigate("/dashboard");
    } else {
      setErro("Usuário ou senha incorretos.");
    }
  };

  return (
    <div className="login-container">
      <h2>
        Login <span>JurisApp ⚖️</span>
      </h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit">Entrar</button>

        {erro && (
          <p style={{ color: "red", fontSize: "14px", marginTop: "8px" }}>
            {erro}
          </p>
        )}
      </form>

      <div style={{ marginTop: "15px" }}>
        <a href="/register">Cadastrar</a> | <a href="/forgot">Esqueci a senha</a>
      </div>
    </div>
  );
}
