# Refactorización

Hemos realizado varios cambios en el código para mejorar su estructura y su organización.
Hemos conservado todas las funcionalidades del código.

# Cambios realizados

    1. Creación de una constante para los filtros: se ha llamado FILTERS y así tenemos los filtros "all", "pending" y "completed" en un único sitio y podemos llamarlo cuando sea necesario.

    2. Creación de objeto elements: hemos agrupado todas las referencias de HTML en un mismo objeto para que resulte más sencillo localizarlos y acceder a ellos.

    3. Creación de la función isValidTask(): sirve para comprobar si los datos son válidos (que sea un objeto, que el título sea una cadena de texto y que no este vacío), también lo hemos incorporado en la función loadTasks() para que se descarten de LocalStorage las tareas que no cumplen con los requisitos.

    4. Hemos separado la búsqueda y el filtrado: hemos creado dos funciones separadas para cada acción. La función matchesSearch() para comprobar si aparece el texto introducido por el usuario. Y la función getFiltredTasks() para que solo muestre las tareas que coincidan con la búsqueda.

    5. Hemos creado la función createTaskElement(): así utilizamos la plantilla HTML para la cración de tareas y evitamos volver a repetir el proceso

    6. Hemos simplificado la función renderTasks(): utiliza la función getFiltredTasks() para obtener las tareas que tienen que aparecer y la función createTaskElement() para crear los elementos visuales que necesita. Tambén se han cambiado el texto de los mensajes que muestra.

    7. Hemos creado la función setFilter(): así se centraliza el cambio de filtro y se separa la acción lógica de la parte que contiene la creación de los botones.

    8. Hemos documentado que hace cada función para mejorar el orden y la comprensión del código.


# MCP

Se ha configurado el servidor MCP de tipo Filesystem para Visual Studio Code en `.vscode/mcp.json`.
Utilizamos Node.js que al iniciar el servidor por primera vez en comando `npx` descarga `@modelcontextprotocol/server-filesystem` si no está disponible.
El servidor solo recibe acceso a la carpeta del proyecto (`${workspaceFolder}`).

Este servidor nos ha permitido conectar los archivos del proyecto TaskFlow con un asistente de  inteligencia artificial.

# Consultas realizadas

Prompt 1: Analiza con MPC Filesystem toda la estructura del proyecto TaskFlow y explica para que sirve cada archivo y su relación. No modifiques nada del proyecto.

Prompt 2: Analiza el código de TaskFlow y comprueba cómo se implementan las funcionalidades de crear, guardar, buscar, filtrar, completar y eliminar tareas. Comprueba también que los datos se almacenan en localStorage. No cambies el código.

Prompt 3: Comprueba los elementos de index.html y relacionalos con las funciones que se utilizan en main.js. No modifiques nada.


# Herramientas proporcionadas por Filesystem

- directroy_tree : visualiza la estructura de directorios del archivo.
- list_directory : muestra el contenido de la carpeta.
- read_file : lee el contenido de un archivo.
- read_multiples_files : lee varios archivos simultáneamente.

# Resultados obtenidos

Filesystem MPC permite consultar cualquier archivo del proyecto. Analiza el código con un contexto, en el que además explica detalladamente cada función y su relación. 
Todas las consultas realizadas han sido para comprobar su funcionamiento y especificando que no modificara el código ni el proyecto.

# Conclusión

La integración de Filesystem ha permitido que la inteligencia artificial tenga acceso directo a todos los archivos del proyecto TaskFlow. Eso puede facilitar mucho el trabajo de consulta y comprobación de archivos. También creo que es una herramienta que ayuda bastante para poder tener en cuenta cuando tienes un gran volúmen de trabajo.

