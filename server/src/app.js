const express = require('express');

const cors = require('cors');

//Importar las rutas de tareas
const taskRoutes = require('./routes/task.routes');

// Crear una instancia de la aplicación Express
const app = express();

//Incorporar middleware para manejar CORS y parsear JSON
app.use(cors());
app.use(express.json());

// Conectar las rutas de tareas a la aplicación
app.use('/api/v1/tasks', taskRoutes);

//Middleware para manejar errores
app.use((err, req, res, next) => {

    // Comprobar si la tarea existe y devolver el código de estado correspondiente
    if (err.message === 'NOT_FOUND') {
        return res.status(404).json({
            error: 'La tarea no existe.'
        });
    }
    console.error('Error interno de la API:', err.message);
    // Devolver un error genérico para otros errores
    return res.status(500).json({
        error: 'Error interno del servidor.'
    });
});

module.exports = app;