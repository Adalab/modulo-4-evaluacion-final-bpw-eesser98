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

// GET  /api/recetas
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

// GET  /api/recetas/:id
server.get('/api/recetas/:id', async (req, res) => {
  res.json({});
});

// POST  /api/recetas
server.post('/api/recetas/:id', async (req, res) => {
  console.log(req.body);

  res.json({ success: true });
});

// PUT  /api/recetas/:id
// DELETE  /api/recetas/:id
