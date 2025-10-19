import express from "express";
import mysql from "mysql2";

import { fileURLToPath } from "url";
import path from "path";

const app = express();
app.use(express.json());


// Configurar __dirname no ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir frontend estático
app.use(express.static(path.join(__dirname, "public")));


// Conexão com MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // altere se necessário
  password: "", // sua senha
  database: "",
  port: 3302         // ou a porta que você usa
});

// Testar conexão
db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err);
    return;
  }
  console.log("Conectado ao MySQL!");
});

// Rota: listar autores
app.get("/autores", (req, res) => {
  const sql = "SELECT id, nome FROM autores";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Rota: listar autores e suas postagens (INNER JOIN)
app.get("/postagens", (req, res) => {
  const sql = `
    SELECT postagens.id, postagens.titulo, postagens.conteudo, autores.nome AS autor
    FROM postagens
    INNER JOIN autores ON postagens.autor_id = autores.id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Erro ao buscar dados" });
    }
    res.json(results);
  });
});

// Rota: inserir novo autor
app.post("/autor", (req, res) => {
  const { nome, email } = req.body;
  const sql = "INSERT INTO autores (nome, email) VALUES (?, ?)";
  db.query(sql, [nome, email], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, nome, email });
  });
});

// Rota: inserir nova postagem
app.post("/postagem", (req, res) => {
  const { titulo, conteudo, autor_id } = req.body;
  const sql = "INSERT INTO postagens (titulo, conteudo, autor_id) VALUES (?, ?, ?)";
  db.query(sql, [titulo, conteudo, autor_id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, titulo, conteudo, autor_id });
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
