// ===============================
//  IMPORTAÇÕES
// ===============================
import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

// ===============================
//  CONFIGURAÇÕES DO SERVIDOR
// ===============================

// Corrige caminhos para ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inicializa servidor Express
const app = express();

// Habilita CORS e JSON
app.use(cors());
app.use(express.json());

// ===============================
//  BANCO DE DADOS
// ===============================
let db;

async function conectarDB() {
  db = await open({
    filename: path.join(__dirname, "db", "database.db"),
    driver: sqlite3.Database,
  });

  console.log("🔵 Banco de dados SQLite conectado.");
}

conectarDB();

// ===============================
//  ENDPOINTS
// ===============================

// Teste básico
app.get("/ping", (req, res) => {
  res.json({ status: "OK", message: "Servidor funcionando" });
});

// Buscar jurisprudência
app.get("/jurisprudencia", async (req, res) => {
  try {
    const rows = await db.all("SELECT * FROM jurisprudencia ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.log("Erro:", error);
    res.status(500).json({ erro: "Erro ao buscar jurisprudência" });
  }
});

// Inserir nova jurisprudência
app.post("/jurisprudencia", async (req, res) => {
  try {
    const { titulo, data, texto } = req.body;

    const result = await db.run(
      "INSERT INTO jurisprudencia (titulo, data, texto) VALUES (?, ?, ?)",
      [titulo, data, texto]
    );

    res.json({ status: "OK", id: result.lastID });
  } catch (error) {
    console.log("Erro:", error);
    res.status(500).json({ erro: "Erro ao salvar jurisprudência" });
  }
});

// ===============================
//  SERVE ARQUIVOS REACT (DEPLOY)
// ===============================

// Quando estiver no Render, ele serve o build
const buildPath = path.join(__dirname, "build");

app.use(express.static(buildPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

// ===============================
//  INICIA O SERVIDOR
// ===============================
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
