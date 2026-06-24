// IMPORTS
const express = require("express");

// ==========================================
// CONFIGURACIÓN BASE DE DATOS

// ==========================================
// CONFIGURACIÓN EXPRESS

const server = express();

// ARRANCAR EXPRESS

const port = 3000;

server.listen(port, () => {
  console.log(`El servidor se ha arrancado en http://localhost:${port}/`);
});

// ==========================================
// ENDPOINTS

// API
server.get("/", (req, res) => {
  res.send("ok");
});

// GET  /api/recetas
// GET  /api/recetas/:id
// POST  /api/recetas
// PUT  /api/recetas/:id
// DELETE  /api/recetas/:id
