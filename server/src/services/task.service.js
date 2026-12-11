const { randomUUID } = require('crypto');

// Array que almacena las tareas en memoria
let tasks = [];

// Obtener todas las tareas
const obtenerTodas = () => {
    return tasks;
};

// Crear una tarea
const crearTarea = (data) => {
    const nuevaTarea = {
        id: randomUUID(),
        title: data.title.trim(),
        description: data.description || '',
        completed: false,
        category: data.category || 'uncategorized'
    };

    // Agregar la nueva tarea al array
    tasks.push(nuevaTarea);

    return nuevaTarea;
};

// Actualizar una tarea
const actualizarTarea = (id, changes) => {
    const task = tasks.find(task => String(task.id) === String(id));

    if (!task) {
        throw new Error('NOT_FOUND');
    }

    if (changes.title !== undefined) task.title = changes.title.trim();
    if (changes.description !== undefined) task.description = changes.description;
    if (changes.completed !== undefined) task.completed = changes.completed;
    if (changes.category !== undefined) task.category = changes.category;

    return task;
};

// Eliminar una tarea
const eliminarTarea = (id) => {
    const indice = tasks.findIndex(
        task => String(task.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('NOT_FOUND'); // Tarea no encontrada
    }

    // Eliminar la tarea del array
    tasks.splice(indice, 1);
};

// Exportar los métodos
module.exports = {
    obtenerTodas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};