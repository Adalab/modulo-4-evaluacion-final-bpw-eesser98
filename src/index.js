// IMPORTS
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise'); // Importar la biblioteca de MySQL
require('dotenv').config(); // Importamos la biblioteca de variables de entorno

// ==========================================
// CONFIGURACIÓN BASE DE DATOS

const getConexion = async () => {
  const datosConexion = {
    host: process.env.MYSQL_HOST || 'localhost',
    port: process.env.MYSQL_PORT || 3306,
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_SCHEMA || 'mydb',
  };

  const conexion = await mysql.createConnection(datosConexion); // Crear la cajita de la conexión en el Workbench
  await conexion.connect(); // Hacer click en la cajita de la conex del Workbench

  return conexion;
};

// ==========================================
// CONFIGURACIÓN EXPRESS

const server = express();

//Configuración para que sea un API RESTful
server.use(cors()); //API pública
server.use(express.json({ limit: '25Mb' }));

// ARRANCAR EXPRESS

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`El servidor se ha arrancado en http://localhost:${port}/`);
});

// ==========================================
// ENDPOINTS

// API
server.get('/', (req, res) => {
  res.send('ok');
});

// GET  /api/recetas -> listar todas las recetas
server.get('/api/recetas', async (req, res) => {
  const nombre = req.query.nombre || '';

  // 1. Nos conectamos a la bbdd
  const conexion = await getConexion();

  // 2. Preparamos una query = SELECT
  const queryListarRecetas = `
  SELECT * 
    FROM recetas 
    WHERE nombre LIKE ?
    ORDER BY nombre 
    LIMIT 10;`;

  // 3. Lanzamos la query y nos quedamos con los resultados
  const [resultados] = await conexion.query(queryListarRecetas, [
    `%${nombre}%`,
  ]);

  // 4. Cerramos la conexión
  await conexion.end();

  // 5. Responder con los datos
  res.json(resultados);
});

// GET /api/recetas/:id -> obtener una receta concreta
server.get('/api/recetas/:id', async (req, res) => {
  const id = req.params.id;

  const conexion = await getConexion();

  const query = `
    SELECT *
    FROM recetas
    WHERE id_receta = ?;
  `;

  const [resultado] = await conexion.query(query, [id]);

  await conexion.end();

  res.json(resultado[0]);
});

// POST /api/recetas -> crear recetas
server.post('/api/recetas', async (req, res) => {
  const {
    nombre,
    instrucciones,
    tiempo_preparacion,
    dificultad,
    id_categoria,
  } = req.body;

  const conexion = await getConexion();

  const query = `
    INSERT INTO recetas
    (nombre, instrucciones, tiempo_preparacion, dificultad, id_categoria)
    VALUES (?, ?, ?, ?, ?);
  `;

  const [resultado] = await conexion.query(query, [
    nombre,
    instrucciones,
    tiempo_preparacion,
    dificultad,
    id_categoria,
  ]);

  await conexion.end();

  res.json({
    success: true,
    id: resultado.insertId,
  });
});

// PUT /api/recetas/:id -> modificar una receta
server.put('/api/recetas/:id', async (req, res) => {
  const id = req.params.id;

  const {
    nombre,
    instrucciones,
    tiempo_preparacion,
    dificultad,
    id_categoria,
  } = req.body;

  const conexion = await getConexion();

  const query = `
    UPDATE recetas
    SET
      nombre = ?,
      instrucciones = ?,
      tiempo_preparacion = ?,
      dificultad = ?,
      id_categoria = ?
    WHERE id_receta = ?;
  `;

  await conexion.query(query, [
    nombre,
    instrucciones,
    tiempo_preparacion,
    dificultad,
    id_categoria,
    id,
  ]);

  await conexion.end();

  res.json({
    success: true,
  });
});

// DELETE /api/recetas/:id -> eliminar una receta
server.delete('/api/recetas/:id', async (req, res) => {
  const id = req.params.id;

  const conexion = await getConexion();

  const query = `
    DELETE FROM recetas
    WHERE id_receta = ?;
  `;

  await conexion.query(query, [id]);

  await conexion.end();

  res.json({
    success: true,
  });
});
