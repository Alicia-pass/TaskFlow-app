const express = require('express');

const router = express.Router();
const taskController = require('../controllers/task.controller');

//Obtener todas las tareas
router.get('/', taskController.obtenerTareas);

// Crear una tarea
router.post('/', taskController.crearTarea);

// Actualizar una tarea
router.patch('/:id', taskController.actualizarTarea);

// Eliminar una tarea
router.delete('/:id', taskController.eliminarTarea);

// Exportar el router
module.exports = router;
