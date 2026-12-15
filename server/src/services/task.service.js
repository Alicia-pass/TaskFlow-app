const { randomUUID } = require('node:crypto');

// Importar la clase Redis desde el paquete @upstash/redis
const { Redis } = require("@upstash/redis");

const redis = Redis.fromEnv();
const TASKS_KEY = "taskflow:tasks";

// Array que almacena las tareas en memoria
async function leerTareas() {
  return (await redis.get(TASKS_KEY)) || [];
}

// Obtener todas las tareas
const obtenerTodas = async () => {
    return await leerTareas();
};

// Crear una tarea
const crearTarea = async (data) => {
    const tasks = await leerTareas();
    const nuevaTarea = {
        id: randomUUID(),
        title: data.title.trim(),
        description: data.description || '',
        completed: false,
        category: data.category || 'uncategorized'
    };

    // Agregar la nueva tarea al array
    tasks.push(nuevaTarea);
    await redis.set(TASKS_KEY, tasks);

    return nuevaTarea;
};

// Actualizar una tarea
const actualizarTarea = async (id, changes) => {
    const tasks = await leerTareas();
    const task = tasks.find(task => String(task.id) === String(id));

    if (!task) {
        throw new Error('NOT_FOUND');
    }

    if (changes.title !== undefined) task.title = changes.title.trim();
    if (changes.description !== undefined) task.description = changes.description;
    if (changes.completed !== undefined) task.completed = changes.completed;
    if (changes.category !== undefined) task.category = changes.category;

    await redis.set(TASKS_KEY, tasks);
    return task;
};

// Eliminar una tarea
const eliminarTarea = async (id) => {
    const tasks = await leerTareas();
    const indice = tasks.findIndex(
        task => String(task.id) === String(id)
    );

    if (indice === -1) {
        throw new Error('NOT_FOUND'); // Tarea no encontrada
    }

    // Eliminar la tarea del array
    tasks.splice(indice, 1);
    await redis.set(TASKS_KEY, tasks);
};

// Exportar los métodos
module.exports = {
    obtenerTodas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};