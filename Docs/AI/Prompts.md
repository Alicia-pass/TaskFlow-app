# Prompts y experimentos con IA

# Asignación de roles

Rol asignado: actúa como un Tester de software especializado en aplicaciones web y JavaScript.

# Asignación de Few-shot prompting

Se han proporcionado varios ejemplos, algunos ejemplos, para comprobar el funcionamiento de la apicación, unos son posibles y otros no.

# Prompt utilizado

Actúa como un Tester de software especializado en aplicaciones web y JavaScript. Analiza y comprueba el funcionamiento de TaskFlow.
Quiero que sigas estos ejemplos:

**Ejemplo 1:**
Si una tarea se crea sin título, comprueba que la aplicación no guarda la tarea.

**Ejemplo 2:**
Si una tarea se marca como completada, comprueba que cambia y que se actualizan correctamente los contadores.

**Ejemplo 3:**
Si el usuario realiza una búsqueda y después elimina el texto, comprueba que vuelven a aparecer las tareas correspondientes al filtro activo.

**Ejemplo 4:**
Si se elimina una tarea, comprueba que desaparece de la lista y que también se actualiza la información almacenada.

No modifiques ningún archivo. Primero quiero saber el resultado de todo el análisis.

# Resultado

- Ejemplo 1 : Aprobado. La validación bloquea el envío y no se guarda la tarea.
- Ejemplo 2 : Aprobado. La tarea cambia, los contadores se suman y el cambio también se guarda.
- Ejemplo 3 : Aprobado. Con el filtro aplicado al quitar la búsqueda vuelve a aparecer el filtro seleccionado y su contenido.
- Ejemplo 4 : Aprobado. La tarea desaparece de la lista y se elimina de localStorage, también se actualizan los contadores.

# Resolver un problema complejo con y sin IA

Problema planteado: Los botones para filtrar las tareas no funcionan correctamente.

Resolución sin IA:
- Comprobación del código 
- Localización de etiquetas de botones en index.html y comprobación de escritura.
- Localizción de la función en main.js que contenía los botones llamada renderStatics().
- Búsqueda de información y lecturas de código.
- Pruebas en el código.
- Resolución del problema: no se dio con la solución.

Resolución con IA:
- Pregunta a GitHub Copilot por el problema.
- Solución propuesta: asignación de la clase. filter-button a cada botón en index.html.

# Conclusión 

Para la resolución de el problema palantado se ha necesitado la inteligencia artificial, ya que por medios propios no se llegó a resolver el problema. 
La respuesta de GitHub Copilot fue mucho más rápida y efectiva y tras probar los cambios y comprobar el funcionamiento se han aceptado.

# Nuevas implementaciones

## Nuevos filtros

Se ha añadido un nuevo filtro para nuevas categorías: Trabajo, Personal, Estudio, Hogar y Sin categoría.

Cuando se crea una tarea puedes asignar una nueva categoría, también se puede filtrar la lista de treas por estas nuevas categorías.

## Búsqueda mejorada

Se ha mejorado, ya se podía buscar por título y descripción. Ahora también ignora si no se escribe el acento o si falta una mayúscula.

## Edición de tareas

Se ha implementado la edición en línea de cada tarea. Cada tarea tiene un nuevo botón para poder cambiar el título, la descripción y la categoría.


# Comparación de GitHub y Cursor

| Aspecto | GitHub Copilot | Cursor |
|---|---|---|
| Entorno | Se integra en Visual Studio Code. | Es un editor propio. |
| Edición de código | SI | SI |
| Edición de varios archivos | SI | SI |
| Detección de errores | SI | SI |
| Facilidad de uso | Cómodo si utilizas Visual Studio Code. | Hay que adaptarse a un nuevo editor. |
| Limitaciones | Uso gratuito | Límite de uso gratuito |

