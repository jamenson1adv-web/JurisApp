import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();

  // Se o usuário não estiver logado, redireciona para /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Caso contrário, mostra o conteúdo
  return children;
};

export default PrivateRoute;
