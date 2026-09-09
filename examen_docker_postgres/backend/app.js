const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || "postgres",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "examen",
  port: 5432,
});

app.get("/", (req, res) => {
  res.json({
    message: "API del Sistema de Gestión funcionando",
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      ok: true,
      message: "Backend y PostgreSQL funcionando correctamente",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "Error de conexión con PostgreSQL",
      error: error.message,
    });
  }
});

app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      ok: true,
      time: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Backend ejecutándose en el puerto 3000");
});
