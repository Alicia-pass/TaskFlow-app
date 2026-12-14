# App_TaskFlow
Aplicación para organizar tareas

# Descripción
TaskFlow es una aplicación web que permite la organización y la gestión de tareas de forma sencilla e intuitiva.
La aplicación utiliza la arquitectura cliente-servidor, donde el frontend se comunica con el backend desarrollado con Node.js y Express.

# Características
- Gestionar tareas
- Comprobar el estado de las tareas
- Buscar en títulos y descripciones, ignorando mayúsculas y acentos
- Filtrar por estado y categoría
- Editar el título, la descripción y la categoría de una tarea

# Tecnologías utilizadas
- HTML5: Para la estructura de la aplicación
- JavaScript: funcionalidades del frontend
- CSS: diseño de estilos de la interfaz
- Vite:  desarrollo del frontend
- Node.js: entorno de ejecución del backend
- Express: framework para desarrollar el servidor y la API REST
- Nodemon: reinicio automático del servidor
- Thunder Client: pruebas de endpoints

# Abrir TaskFlow

## Abrir con Vercel

Copiar el enlace en el navegador: https://taskflow-app1-five.vercel.app/

# Instalación en un servidor local

- Clonar el repositorio : https://github.com/Alicia-pass/TaskFlow-app
- Instalar la dependencia raíz: npm install
- Instalar el servidor: cd server y npm install
- Iniciar el servidor(desde la carpeta server): npm run dev
- Iniciar el frontend: npx vite
- Copiar el servidor en el navegador

Nota: actualmente las tareas se guardan en la memoria del servidor.

# Arquitectura de carpetas

```text
App_TaskFlow
|
|---api/            #Despliegue para Vercel
|    |---index.js   
|    |---[...path].js   
|
|
|
|---server/
|       |
|       |---node_modules
|       |---.env
|       |---pakage.json
|       |---Pruebas de integración
|       |
|       |---src/
|       |    |
|       |    |---config/
|       |    |      |---env.js
|       |    |
|       |    |---controllers/
|       |    |          |---task.controller.js
|       |    |
|       |    |---routes/
|       |    |      |---task.routes.js
|       |    |
|       |    |---services/
|       |          |---task.service.js
|       |
|       |---index.js        #Punto de entrada del servidor
|
|
|---src/
|    |
|    |---api/
|    |     |---client.js
|    |
|    |---index.css      #Estilos propios y variables css
|    |---main.js        #Lógic del frontend
|
|
|---index.html      #Estructura de HTML semántico
|---package.json    
|---README.md
|
|---[Otros archivos y carpetas del proyecto]
```


# Funcionamiento del middleware

- CORS: se congigura con app.use(cors()); que permite que el frontend pueda realizar peticiones al backend desde un origen diferente.

- Express: se configura con app.use(express.json()); que permite analizar el cuerpo de las peticiones y acceder a sus datos.

- Gestión de errores: recide los errores mediante next(error) y primero comprueba si el error corresponde a una tarea inexistente, si es NOT_FOUND devuelve HTTPS 404 y si es un error no contemplado devuelve HTTP 500

# Interacción con API REST

TaskFlow utiliza una API REST desarrollada con Node.js y Express para gestionar las tareas desde el frontend.
La comunicación se realiza con peticiones asíncronas de HTTP utilizando la función fletch() de JavaScript.

- Dirección de la API: http://localhost:3000/api/v1/tasks

## Endpoints disponibles

| Método HTTP | Endpoint | Función |
| --- | --- | --- |
| GET | /api/v1/tasks | Obtener todas las tareas |
| POST | /api/v1/tasks | Crear nueva tarea |
| PATCH | /api/v1/tasks/:id | Actualizar una tarea |
| DELETE | /api/v1/tasks/:id | Eliminar una tarea |


## Consultar tareas (GET)

Permite recuperar todas las tareas almacenadas en el servidor.

Petición: GET http://localhost:3000/api/v1/tasks

Resultado: el servidor devuelve las tareas en formato JSON

## Crear una tarea (POST)

Permite añadir una nueva tarea al servidor.

Petición: POST http://localhost:3000/api/v1/tasks

Cuerpo de la petición:
{
  "title": "Ejemplo 2",
  "description": "Crear una nueva tarea",
}

Resultado: código HTTP 201 Created, el servidor crea la tarea y devuelve el identificador de la tarea junto con sus datos.

## Actualizar una tarea (PATCH)

Permite modificar los datos de una tarea existente sin enviar todos los campos

Petición: POST http://localhost:3000/api/v1/tasks/id_tarea

Cuerpo de la petición:
{
    "completed" : true
}

Resultado: el servidor actualiza los datos de la tarea indicada y devuelve la tarea completa.

## Eliminar una tarea (DELETE)

Permite eliminar una tarea

Petición: DELETE http://localhost:3000/api/v1/tasks/id_tarea

Resultado: código HTTP 204 No Content, la tarea se elimina correctamente.

## Códigos HTTP

La API utiliza los siguientes códigos HTTP para indicar el resultado de las operaciones

| Código | Significado | Situación en TaskFlow |
| --- | --- | --- |
| 200 | OK | Consulta o actualización correcta |
| 201 | Created | Nueva tarea creada |
| 204 | No Content | Tarea eliminada |
| 400 | Bad Request | Datos incorrectos |
| 404 | Not Found | Se intenta eliminar una tarea que no existe |
| 500 | Internal Server Error | Error interno del servidor | 


# Estructura

<img width="1920" height="1080" alt="Estructura" src="https://github.com/user-attachments/assets/4a0f0e4a-5c2a-4f7f-8701-363f13f763e0" />
