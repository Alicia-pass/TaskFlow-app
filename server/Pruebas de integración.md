# Pruebas de integracióm con Thunder Client

# Prueba 1

Objetivo: comprobar que el servidor rechaza las peticiones que no tienen un título válido.


| Campo | Valor |
|---|---|---|
| Método | POST |
| URL | http://localhost:3000/api/v1/tasks |
| Body | JSON |


Datos introducidos:
{
    "description" : "Tarea sin título"
}

Resultados obtenidos:
- Código HTTP: 400 Bad Request
- Mensaje: El título es obligatorio y debe tener al menos 3 caracteres."
- La tarea no se crea.


# Prueba 2

Objetivo: comprobar si el middleware identifica los errores NOT_FOUND


| Campo | Valor |
|---|---|---|
| Método | DELETE |
| URL | http://localhost:3000/api/v1/tasks/1234-no-existe |
| Body | JSON |


Resultados obtenidos:
- Código HTTP: 404 Not Found
- Mensaje: La tarea no existe.


# Prueba 3

Objetivo: Comprobar que la API puede crear tareas nuevas.


| Campo | Valor |
|---|---|---|
| Método | GET |
| URL | http://localhost:3000/api/v1/tasks |

Resultados obtenidos:
- Código HTTP: 200 OK
- Devuelve: [ ] (Array vacío porque no hay tareas)


# Prueba 4

Objetivo: comprobar que se puede crear una tarea con todos los datos válidos.

| Campo | Valor |
|---|---|---|
| Método | POST |
| URL | http://localhost:3000/api/v1/tasks |
| Body | JSON |


Datos introducidos:
{
    "title" : "Prueba 4",
    "description" : "Comprobar que se crea la tarea."
}

Resultados obtenidos:
- Código HTTP: 201 Created
- Se ha generado un identificador único para la tarea.
- Aparecen todos los datos de la tarea introducidos en la respuesta.


# Prueba 5

Objetivo: eliminar una tarea existente.


| Campo | Valor |
|---|---|---|
| Método | DELETE |
| URL | http://localhost:3000/api/v1/tasks/3cd5830d-5013-44be-a70e-136237882b73 |


ID de la tarea generada en la prueba 4: 3cd5830d-5013-44be-a70e-136237882b73

Resultados obtenidos:
- Código HTTPS: 204 No Content
- Tarea eliminada correctamente.
- Comprobación con un GET y no hay tareas.

# Prueba 6

Objetivo: Comprobación de errores no controlados.

Procedimiento:
- Se provocó un error en task.controller.js en el controlador obtenerTareas mediante un throw new Error ('ERROR_INTERNO_PRUEBA')
- El controlador capturó el error y lo envió al middleware con next(error)
- Se realizó la prueba en Thunder Client con un GET a http://localhost:3000/api/v1/tasks

Resultados obtenidos:
- Código HTTP: 500 Internal Server Error
- Mensaje: Error interno del servidor.
