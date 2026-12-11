# Comparativa
Comparar los asistentes ChatGPT y Claude

# Comparativa 1
## Pregunta para ambos

Estoy desarrollando una aplicación de gestión y organización de tareas llamada TaskFlow, con lenguaje HTML, JavaScript y CSS. Dime que es paso a paso y con un ejemplo de código en JavaScript, filtrar tareas como pendientes, completadas y todas.

## Respuesta de ChatGPT
 
Ha explicado primero lo que queremos conseguir y ha incluido una imagen. Después, ha incluido una pequeña explicación de cómo funciona JavaScript, ha cerado el código y ha explicado cada línea y función paso a paso, incluso al final ha hecho un resumen de todo lo que hemos hecho.

## Respuesta Claude

Ha explicado que significa filtrar una tarea. Después, ha creado el código paso a paso, ha explicado de forma sencilla que hace todo el flujo de código que ha creado y ha propuesto unas mejoras para la aplicación

## Conclusiones

Los dos asistentes han cumplido con el objetivo que he pedido. Aunque ChatGPT ha realizado una respuesta mucho más extensa y con más explicaciones, Claude ha ido más directo a lo que se le ha pedido.

Bajo mi punto de vista ChatGPT, usaría ChatGPT para obtener explicaciones ya que son mucho más completas y Claude para cambios o sugerencias concretas en el código.

# Comparativa 2
## Pregunta para ambos
Corrige la función porque no funcionan los filtros: 
function renderTasks() 
{
  const fragment = document.createDocumentFragment();
  const filteredTasks = tasks.filter((task) => { filteredTasks.forEach((task) => {
    const clone = taskTemplate.content.cloneNode(true);
    const item = find(".task-item", clone);
    item.dataset.id = String(task.id);
    item.classList.toggle("is-completed", task.completed);
    find(".task-title", clone).textContent = task.title;
    const description = find(".task-description", clone);
    description.textContent = task.description;
    description.hidden = !task.description;
    const checkbox = find('input[type="checkbox"]', clone);
    checkbox.checked = task.completed;
    find(".checkbox-label", clone).textContent = ${task.completed ? "Marcar como pendiente" : "Completar"}: ${task.title};
    find(".delete-task", clone).setAttribute("aria-label", Eliminar: ${task.title});
    fragment.append(clone);
  });

## Respuesta de ChatGPT

Ha corregido el error, explicando donde estaba y explicando cada línea nueva que ha añadido, también ha dado una opción para los botones en HTML y ha explcado como quedaría el nuevo funcionamiento con un ejemplo.

## Respuesta de Claude

Ha detectado los fallos y ha explicado lo que estaba mal, ha corregido el código y ha dado puntos a tener en cuenta si no funcionaba. También ha sugerido cambiar los botones HTML.

## Conclusiones

Los dos han propuesto la misma solución para el erro en el código. Pero ChatGPT ha proporcionado una explicación mucho más detallada en cambio, Claude solo se ha centrado en corregir el código. 
En mi opinión, trabajaría ayudandome de los dos: Claude para apoyar en errores y corrección de código y ChatGPT para aprender y explicacións concretas de funcionalidades.

# Comparativa 3
## Pregunta para ambos
Crea una función que busque una tarea

## Respuesta de ChatGPT
Ha creado el buscador en HTML y luego la función en JavaScript y lo ha conectado con el botón en HTML. Ha dado un ejemplo de cómo funcionaría y la explicación de que hace cada método.

## Respuesta de Claude
Ha creado lafunción paso a paso y explicando que hace en cada uno. Ha creado el botón en HTML. También ha incluido una variante de buscar una sola tarea por ID, y al final ha recomendado incluir agunas funciones más como en el caso de que hayan muchas tareas y escriba muy rápido hacer que el usuario tenga que esperar 200ms antes de llamar a la función.

## Conclusiones

Los dos han han crado la función. La respuesta de Claude ha sido mucho más completa y el código es más sencillo de interpretar. ChatGPT, en cambio ha dado muchas explicaciones de cómo funciona el código con ejemplos.
En conclusión, en este caso para la creación de código nuevo yo usaría Claude, simpre revisando el código.

# Conclusión final

Despúes de realizar estas comparativas podemos concluir que: 
  - ChatGPT es una herramienta muy útil para explicaciónes y para adquirir nuevos conocimientos. 
  - Claude es una herramienta más específica de creación y correción de código.
En mi opinión, creo que una buena manera de trabajar sería utilizar las dos ya que se pueden complementar bastante bien. También es importante tener en cuenta que deben ser una herramienta complementaria a nuestros conocimientos y debemos usarlas como apoyo.