import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import React from "react";
import Dashboard from "./Dashboard";

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-indigo-700 text-white p-4 text-center text-xl font-bold">
        Painel Administrativo - JurisApp
      </header>

      <main className="p-6">
        <Dashboard />
      </main>
    </div>
  );
};

export default AdminPanel;
