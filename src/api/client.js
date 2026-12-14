// Dirección de la API
export const API_URL = import.meta.env.DEV 
? "http://localhost:3000/api/v1/tasks" 
: "https://taskflow.vercel.app/api/v1/tasks";
  


// Función para realizar solicitudes a la API
async function request(path = "", options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  // Leer la respuesta como texto y luego intentar parsearla como JSON
  const responseText = await response.text();
  let responseBody;
  if (responseText) {
    try {
      responseBody = JSON.parse(responseText);
    } catch {
      responseBody = responseText;
    }
  }

  // Comprobar si la respuesta de la API es exitosa (código de estado 2xx)
  if (!response.ok) {
    const message =
      typeof responseBody === "object" && responseBody !== null
        ? responseBody.error
        : responseBody;
    throw new Error(
      message || `Error de la API (${response.status} ${response.statusText}).`
    );
  }

  return responseBody;
}

// Funcion para obtener todas las tareas desde la API
export function getTasks() {
  return request();
}

// Función para crear una nueva tarea en la API
export function createTask(task) {
  return request("", {
    method: "POST",
    body: JSON.stringify(task),
  });
}

// Función para actualizar una tarea existente en la API
export function updateTask(id, changes) {
  return request(`/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

// Función para eliminar una tarea en la API
export function deleteTask(id) {
  return request(`/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
