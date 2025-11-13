import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const app = express();
app.use(cors());
app.use(express.json());

// Caminho do banco
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "jurisapp.db");

// Inicializa banco SQLite
let db;
(async () => {
  db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });
  await db.exec(`
    CREATE TABLE IF NOT EXISTS jurisprudencia (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tema TEXT NOT NULL,
      resumo TEXT NOT NULL
    );
  `);
  console.log("✅ Banco SQLite conectado e tabela jurisprudencia pronta.");
})();

// 🔄 Sincronização genérica
app.post("/sync", async (req, res) => {
  const dados = req.body;
  console.log("⚖️ Dados recebidos para sincronização:", dados);
  res.json({ status: "OK", recebidos: dados.length || 0 });
});

// 🔍 Pesquisa jurídica
app.get("/pesquisa", async (req, res) => {
  const termo = (req.query.q || "").toLowerCase();
  console.log(`🔎 Pesquisa recebida: ${termo}`);
  const resultados = await db.all(
    `SELECT id, tema, resumo FROM jurisprudencia WHERE LOWER(tema) LIKE ?`,
    [`%${termo}%`]
  );
  res.json({ resultados });
});

// ➕ Inserir nova jurisprudência
app.post("/jurisprudencia", async (req, res) => {
  const { tema, resumo } = req.body;
  if (!tema || !resumo)
    return res.status(400).json({ error: "Tema e resumo são obrigatórios." });
  const result = await db.run(
    `INSERT INTO jurisprudencia (tema, resumo) VALUES (?, ?)`,
    [tema, resumo]
  );
  res.json({ status: "OK", id: result.lastID });
});

// 🚀 Inicia servidor
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
