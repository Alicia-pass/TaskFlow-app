const taskService = require('../services/task.service');

// Obtener todas las tareas - código del controlador 200
const obtenerTareas = async (req, res, next) => {
    try {
        const tareas = await taskService.obtenerTodas();
        res.status(200).json(tareas);
    } catch (error) {
        next(error); // Pasar el error al middleware de manejo de errores
    }
};

// Crear una tarea - código del controlador 201
const crearTarea = async (req, res, next) => {
    const { title, description, category } = req.body;

    // Validar el título
    if (!title || typeof title !== 'string' || title.trim().length < 3) {
        return res.status(400).json({
            error: 'El título es obligatorio y debe tener al menos 3 caracteres.'
        });
    }

    // Validar la descripción
    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({
            error: 'La descripción debe ser un texto.'
        });
    }

    if (category !== undefined && !['work', 'personal', 'study', 'home', 'uncategorized'].includes(category)) {
        return res.status(400).json({
            error: 'La categoría no es válida.'
        });
    }
    try {
        const nuevaTarea = await taskService.crearTarea({
            title,
            description,
            category,
        });

        return res.status(201).json(nuevaTarea);
    } catch (error) {
        return next(error);
    }
    }


// Actualizar una tarea - código del controlador 200
const actualizarTarea = async (req, res, next) => {
    const { id } = req.params;
    const changes = req.body;
    const validFields = ['title', 'description', 'completed', 'category'];

    if (
        !changes ||
        typeof changes !== 'object' ||
        Array.isArray(changes) ||
        Object.keys(changes).length === 0 ||
        Object.keys(changes).some(field => !validFields.includes(field))
    ) {
        return res.status(400).json({
            error: 'Debes proporcionar campos válidos para actualizar.'
        });
    }

    if (changes.title !== undefined &&
        (typeof changes.title !== 'string' || changes.title.trim().length < 3)) {
        return res.status(400).json({
            error: 'El título debe tener al menos 3 caracteres.'
        });
    }

    if (changes.description !== undefined && typeof changes.description !== 'string') {
        return res.status(400).json({
            error: 'La descripción debe ser un texto.'
        });
    }

    if (changes.completed !== undefined && typeof changes.completed !== 'boolean') {
        return res.status(400).json({
            error: 'El estado completado debe ser booleano.'
        });
    }

    if (changes.category !== undefined &&
        !['work', 'personal', 'study', 'home', 'uncategorized'].includes(changes.category)) {
        return res.status(400).json({
            error: 'La categoría no es válida.'
        });
    }

    try {
        const updatedTask = await taskService.actualizarTarea(id, changes);
        return res.status(200).json(updatedTask);
    } catch (error) {
        next(error);
    }
};

// Eliminar una tarea - código del controlador 204
const eliminarTarea = async (req, res, next) => {
    const { id } = req.params;

    // Capturar errores al eliminar la tarea y lo devuelve con el código de estado correspondiente
    try {
        await taskService.eliminarTarea(id);

        return res.status(204).send();

    } catch (error) {
        next(error); // Pasar el error al middleware de manejo de errores
    }
};

// Exportar los controladores
module.exports = {
    obtenerTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};