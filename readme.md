# API REST de Recetas

## Descripción

Este proyecto consiste en el desarrollo de una API REST para la gestión de recetas de cocina utilizando **Node.js**, **Express.js** y **MySQL**.

La API permite realizar las operaciones básicas CRUD (Crear, Leer, Actualizar y Eliminar) sobre la entidad principal **recetas**.

---

## Tecnologías utilizadas

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- cors

---

## Instalación

1. Clonar el repositorio.

```bash
git clone <URL_DEL_REPOSITORIO>
```

2. Acceder a la carpeta del proyecto.

```bash
cd servidor-recetas
```

3. Instalar las dependencias.

```bash
npm install
```

4. Crear un archivo `.env` con los datos de conexión a MySQL.

Ejemplo:

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=tu_password
MYSQL_SCHEMA=recetas
PORT=3000
```

5. Importar el archivo `esquema-recetas.sql` en MySQL.

6. Iniciar el servidor.

```bash
npm run dev
```

o

```bash
npm start
```

El servidor quedará disponible en:

```
http://localhost:3000
```

---

# Base de datos

La base de datos está formada por las siguientes tablas:

- categorias
- recetas
- ingredientes
- recetas_ingredientes

La entidad principal de la API es **recetas**.

---

# Endpoints

## Obtener todas las recetas

**GET**

```
/api/recetas
```

Respuesta:

```json
[
  {
    "id_receta": 1,
    "nombre": "Tortilla de patatas",
    "instrucciones": "...",
    "tiempo_preparacion": 30,
    "dificultad": "Fácil",
    "id_categoria": 1
  }
]
```

---

## Obtener una receta por ID

**GET**

```
/api/recetas/:id
```

Ejemplo:

```
GET /api/recetas/1
```

---

## Crear una receta

**POST**

```
/api/recetas
```

Body:

```json
{
  "nombre": "Tortilla de patatas",
  "instrucciones": "Batir los huevos y freír las patatas.",
  "tiempo_preparacion": 30,
  "dificultad": "Fácil",
  "id_categoria": 1
}
```

Respuesta:

```json
{
  "success": true,
  "id": 6
}
```

---

## Actualizar una receta

**PUT**

```
/api/recetas/:id
```

Ejemplo:

```json
{
  "nombre": "Tortilla española",
  "instrucciones": "Freír las patatas y mezclar con los huevos.",
  "tiempo_preparacion": 35,
  "dificultad": "Media",
  "id_categoria": 1
}
```

Respuesta:

```json
{
  "success": true
}
```

---

## Eliminar una receta

**DELETE**

```
/api/recetas/:id
```

Respuesta:

```json
{
  "success": true
}
```

---
