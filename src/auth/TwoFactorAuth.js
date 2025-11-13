import React, { useState } from "react";
import { useAuth } from "./AuthContext";

const TwoFactorAuth = () => {
  const { verifyTwoFactor } = useAuth();
  const [code, setCode] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();
    if (verifyTwoFactor(code)) {
      alert("Autenticação de dois fatores concluída!");
    } else {
      alert("Código inválido. Tente novamente.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-indigo-700 mb-4 text-center">
          Autenticação em Duas Etapas
        </h2>
        <form onSubmit={handleVerify}>
          <input
            type="text"
            placeholder="Digite o código recebido"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full mb-3 p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
          >
            Verificar Código
          </button>
        </form>
      </div>
    </div>
  );
};

export default TwoFactorAuth;
