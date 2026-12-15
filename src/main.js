// Importamos las funciones de la API para interactuar con el backend
import { createTask, deleteTask, getTasks, updateTask } from "./api/client.js";

const find = (selector, root = document) => root.querySelector(selector);
// Insertamos filtros
const FILTERS = {
  ALL: "all",
  PENDING: "pending",
  COMPLETED: "completed",
};
// Insertamos categorías
const CATEGORIES = [
  { value: "work", label: "Trabajo" },
  { value: "personal", label: "Personal" },
  { value: "study", label: "Estudio" },
  { value: "home", label: "Ocio" },
  { value: "uncategorized", label: "Sin categoría" },
];
const ALL_CATEGORIES = "all";

// Insertamos plantillas
const taskTemplate = document.querySelector("#task-template");
const formTemplate = document.querySelector("#task-form-template");

// Insertamos el formulario antes de buscar sus elementos.
document.querySelector("#form-host").append(
  formTemplate.content.cloneNode(true)
);

// Referencias de los elementos principales
const elements = {
  tasks: document.querySelector("#tasks"),
  empty: document.querySelector("#empty"),
  status: document.querySelector("#status"),
  total: document.querySelector("#total"),
  pending: document.querySelector("#pending"),
  completed: document.querySelector("#completed"),
  taskCount: document.querySelector("#task-count"),
  formHost: document.querySelector("#form-host"),
  newTask: document.querySelector("#new-task"),
  taskForm: document.querySelector("#task-form"),
  taskTitle: document.querySelector("#task-title"),
  taskCategory: document.querySelector("#task-category"),
  searchForm: document.querySelector("#task-search-form"),
  categoryFilter: document.querySelector("#category-filter"),
  taskTemplate,
  filterButtons: document.querySelectorAll(".filter-button"),
};
 // Estado de la aplicación
let tasks = []
let tasksLoaded = false;
let tasksLoadFailed = false;

let statusMessage = "";
// Estado de los filtros y búsqueda
let statusIsError = false;
let currentFilter = FILTERS.ALL;
let currentCategory = ALL_CATEGORIES;
let searchQuery = "";

// Actualiza los contadores de total, pendientes, completadas y el texto del recuento.
function renderStatistics() {
  const completed = tasks.filter((task) => task.completed).length;
  elements.total.textContent = tasks.length;
  elements.pending.textContent = tasks.length - completed;
  elements.completed.textContent = completed;
  elements.taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "tarea" : "tareas"}`;
}

// Indica si el título o la descripción de una tarea contienen el texto buscado.
function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

// Comprueba si una tarea coincide con la búsqueda actual.
function matchesSearch(task) {
  if (!searchQuery) return true;
  const haystack = normalizeSearchText(`${task.title} ${task.description}`);
  return haystack.includes(normalizeSearchText(searchQuery));
}

//Comprueba si una tarea coincide con el filtro actual y la búsqueda.
function getFilteredTasks() {
  return tasks.filter((task) => {
    if (!matchesSearch(task)) return false;
    if (currentFilter === FILTERS.PENDING && task.completed) return false;
    if (currentFilter === FILTERS.COMPLETED && !task.completed) return false;
    if (
      currentCategory !== ALL_CATEGORIES &&
      task.category !== currentCategory
    ) {
      return false;
    }
    return true;
  });
}

//Crea el elemento de la tarea a partir de la plantilla y los datos de la tarea.
function createTaskElement(task) {
  const clone = taskTemplate.content.cloneNode(true);
  const item = find(".task-item", clone);

  item.dataset.id = String(task.id);
  item.classList.toggle("is-completed", task.completed);

  const display = find(".task-display", clone);
  find(".task-title", display).textContent = task.title;

  const description = find(".task-description", display);
  description.textContent = task.description;
  description.hidden = !task.description;
  find(".task-category", display).textContent =
    CATEGORIES.find((category) => category.value === task.category).label;

  const checkbox = find('input[type="checkbox"]', clone);
  checkbox.checked = task.completed;

  find(".checkbox-label", clone).textContent =
    `${task.completed ? "Marcar como pendiente" : "Completar"}: ${task.title}`;

  find(".delete-task", clone).setAttribute(
    "aria-label",
    `Eliminar: ${task.title}`
  );
  find(".edit-task", clone).setAttribute("aria-label", `Editar: ${task.title}`);

  // Rellenamos el formulario de edición con los datos de la tarea
  const editForm = find(".task-edit-form", clone);
  const editTitle = find(".edit-title", editForm);
  const editDescription = find(".edit-description", editForm);
  const editCategory = find(".edit-category", editForm);
  editTitle.value = task.title;
  editTitle.setAttribute("aria-label", `Título de ${task.title}`);
  editDescription.value = task.description;
  editDescription.setAttribute("aria-label", `Descripción de ${task.title}`);
  editCategory.value = task.category;
  editCategory.setAttribute("aria-label", `Categoría de ${task.title}`);

  return clone;
}

// Pinta la lista de las tareas que coinciden con el filtro y la búsqueda
function renderTasks() {
  const fragment = document.createDocumentFragment();
  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach((task) => {
    fragment.append(createTaskElement(task)); });

  elements.tasks.replaceChildren(fragment);

  elements.empty.hidden = filteredTasks.length > 0;

  if (filteredTasks.length > 0) {
    elements.empty.textContent = "";
  } else if (tasksLoadFailed) { // Si la carga de tareas falló, mostrar un mensaje de error
    elements.empty.textContent = "No se pudieron cargar las tareas.";
  } else if (!tasksLoaded) { // Si las tareas aún no se han cargado, mostrar un mensaje de carga
    elements.empty.textContent = "Cargando tareas...";
  } else if (tasks.length === 0) { // Si no hay tareas, mostrar un mensaje indicando que no hay tareas
    elements.empty.textContent =
      "Todavía no tienes tareas.\nAñade tu primera tarea.";
  } else if (searchQuery) { // Si hay una búsqueda activa, mostrar un mensaje indicando que no hay tareas que coincidan con la búsqueda
    elements.empty.textContent =
      "No hay tareas que coincidan con la búsqueda.";
  } else if (currentCategory !== ALL_CATEGORIES) { // Si hay un filtro de categoría activo, mostrar un mensaje indicando que no hay tareas en esa categoría
    elements.empty.textContent =
      "No hay tareas en esta categoría.";
  } else if (currentFilter === FILTERS.PENDING) { // Si el filtro de pendientes está activo, mostrar un mensaje indicando que no hay tareas pendientes
    elements.empty.textContent =
      "No hay tareas pendientes.";
  } else if (currentFilter === FILTERS.COMPLETED) { // Si el filtro de completadas está activo, mostrar un mensaje indicando que no hay tareas completadas
    elements.empty.textContent =
      "No hay tareas completadas.";
  } else { // Si no hay tareas que coincidan con el filtro y la búsqueda, mostrar un mensaje indicando que no hay tareas
    elements.empty.textContent = "No hay ninguna tarea.";
  }
}

// Muestra el último resultado o error de comunicación con la API.
function renderStatus() {
  const status = elements.status;
  status.classList.toggle("is-warning", statusIsError);
  status.textContent = statusMessage;
}

// Vuelve a dibujar estadísticas, lista de tareas y mensaje de estado.
function render() {
  renderStatistics();
  renderTasks();
  renderStatus();
}

// Muestra un mensaje de estado y si es un error, cambia el estilo del mensaje.
function showStatus(message, isError = false) {
  statusMessage = message;
  statusIsError = isError;
  renderStatus();
}

// Abre o cierra el formulario de nueva tarea y mueve el foco al control adecuado.
function setFormOpen(open) {
  elements.formHost.hidden = !open;
  elements.newTask.setAttribute("aria-expanded", String(open));
  (open ? elements.taskTitle : elements.newTask).focus();
}

// Alterna la visibilidad del formulario al pulsar el botón de nueva tarea.
find("#new-task").addEventListener("click", () => {
  setFormOpen(find("#form-host").hidden);
});

// Cierra el formulario con Escape y borra lo escrito.
find("#task-form").addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    find("#task-form").reset();
  }
});

// Crea una tarea nueva en la API y actualiza la vista con su respuesta.
find("#task-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const title = String(fields.get("title") || "").trim();
  const titleInput = find("#task-title");
  if (title.length < 3) { // Validación del título de la tarea
    titleInput.setCustomValidity("Escribe un título de al menos 3 caracteres.");
    titleInput.reportValidity();
    return;
  }
  titleInput.setCustomValidity("");

  // Creamos la tarea en la API y actualizamos la lista de tareas con la respuesta.
  showStatus("Añadiendo tarea...");
  try {
    const task = await createTask({
      title,
      description: String(fields.get("description") || "").trim(),
      category: String(fields.get("category") || "uncategorized"),
    });
    tasks.push(task);
    form.reset();
    showStatus("Tarea añadida.");
    render();
    setFormOpen(false);
  } catch (error) {
    showStatus(`No se pudo añadir la tarea: ${error.message}`, true);
  }
});

// Quita el error de validación del título en cuanto el usuario vuelve a escribir.
find("#task-title").addEventListener("input", (event) => event.target.setCustomValidity(""));
// Al cancelar el formulario, limpia el aviso, el mensaje de estado y lo cierra.
find("#task-form").addEventListener("reset", () => {
  find("#task-title").setCustomValidity("");
  statusMessage = "";
  statusIsError = false;
  renderStatus();
  setFormOpen(false);
});

// Marca una tarea como completada o pendiente mediante la API.
find("#tasks").addEventListener("change", async (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;
  const id = event.target.closest(".task-item").dataset.id;
  const task = tasks.find((item) => String(item.id) === id);
  if (!task) return;
  // Actualizamos la tarea en la API y la lista de tareas con la respuesta.
  showStatus("Actualizando tarea...");
  try {
    const updatedTask = await updateTask(task.id, {
      completed: event.target.checked,
    });
    tasks = tasks.map((currentTask) =>
      currentTask.id === task.id ? updatedTask : currentTask
    );
    showStatus(
      updatedTask.completed
        ? "Tarea completada."
        : "Tarea marcada como pendiente."
    );
    render();
  } catch (error) {
    showStatus(`No se pudo actualizar la tarea: ${error.message}`, true);
    renderTasks();
  }
});

// Elimina la tarea en la API y devuelve el foco a otra tarea.
find("#tasks").addEventListener("click", async (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const id = item.dataset.id;
  const task = tasks.find((currentTask) => String(currentTask.id) === id);
  if (!task) return;

  // Si se pulsa el botón de editar, muestra el formulario de edición y oculta la vista de la tarea.
  const editButton = event.target.closest(".edit-task");
  if (editButton) {
    const editForm = find(".task-edit-form", item);
    find(".task-display", item).hidden = true;
    editForm.hidden = false;
    editButton.hidden = true;
    find(".edit-title", editForm).focus();
    return;
  }

  // Si se pulsa el botón de cancelar edición, oculta el formulario de edición y muestra la vista de la tarea.
  const cancelButton = event.target.closest(".cancel-edit");
  if (cancelButton) {
    find(".task-edit-form", item).hidden = true;
    find(".task-display", item).hidden = false;
    find(".edit-task", item).hidden = false;
    find(".edit-task", item).focus();
    return;
  }

  const deleteButton = event.target.closest(".delete-task");
  if (!deleteButton) return;

  const nextId = (item.nextElementSibling || item.previousElementSibling)?.dataset.id;
  // Eliminamos la tarea en la API y actualizamos la lista de tareas con la respuesta.
  showStatus("Eliminando tarea...");
  try {
    await deleteTask(id);
    tasks = tasks.filter((currentTask) => String(currentTask.id) !== id);
    showStatus("Tarea eliminada.");
    render();
    const nextItem = [...find("#tasks").children].find((node) => node.dataset.id === nextId);
    (nextItem ? find('input[type="checkbox"]', nextItem) : find("#new-task")).focus();
  } catch (error) {
    showStatus(`No se pudo eliminar la tarea: ${error.message}`, true);
  }
});

// Guarda en la API los cambios de una tarea editada y vuelve a pintar la lista.
find("#tasks").addEventListener("submit", async (event) => {
  if (!event.target.matches(".task-edit-form")) return;
  event.preventDefault();

  const item = event.target.closest(".task-item");
  const task = tasks.find(
    (currentTask) => String(currentTask.id) === item.dataset.id
  );
  if (!task) return;

  const titleInput = find(".edit-title", event.target);
  const title = titleInput.value.trim();
  // Validación del título de la tarea editada
  if (title.length < 3) {
    titleInput.setCustomValidity("Escribe un título de al menos 3 caracteres.");
    titleInput.reportValidity();
    return;
  }

  titleInput.setCustomValidity("");
  // Actualizamos la tarea en la API y la lista de tareas con la respuesta.
  showStatus("Actualizando tarea...");
  try {
    const updatedTask = await updateTask(task.id, {
      title,
      description: find(".edit-description", event.target).value.trim(),
      category: find(".edit-category", event.target).value,
    });
    tasks = tasks.map((currentTask) =>
      currentTask.id === task.id ? updatedTask : currentTask
    );
    showStatus("Tarea actualizada.");
    render();
    const updatedItem = [...elements.tasks.children].find(
      (node) => node.dataset.id === String(task.id)
    );
    if (updatedItem) find(".edit-task", updatedItem).focus();
  } catch (error) {
    showStatus(`No se pudo actualizar la tarea: ${error.message}`, true);
  }
});

// Quita el error de validación del título en cuanto el usuario vuelve a escribir.
find("#tasks").addEventListener("input", (event) => {
  if (event.target.matches(".edit-title")) {
    event.target.setCustomValidity("");
  }
});
// Maneja la entrada de texto en el campo de búsqueda.
find("#task-search-form").addEventListener("input", (event) => {
  if (event.target.name !== "query") return;
  searchQuery = event.target.value.trim();
  renderTasks();
});

//Evita que el formulario de búsqueda recargue la página y guarda el texto buscado.
find("#task-search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  searchQuery = String(
    new FormData(event.currentTarget).get("query") || "").trim();

  renderTasks();
});

// Cambia el filtro (todas, pendientes o completadas) y vuelve a pintar la lista.
function setFilter(filter) {
  if (!Object.values(FILTERS).includes(filter)) {
    return;
  }
  currentFilter = filter;
   elements.filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.setAttribute("aria-pressed", String(isActive));
  });
  render();
}

// Maneja los clics en los botones de filtro y el cambio de categoría.
elements.filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setFilter(button.dataset.filter);
  });
});

// Maneja el cambio de categoría en el filtro y vuelve a pintar la lista.
elements.categoryFilter.addEventListener("change", (event) => {
  currentCategory = event.target.value;
  renderTasks();
});

// Carga las tareas desde la API al iniciar la aplicación y maneja errores.
getTasks()
  .then((loadedTasks) => {
    tasks = loadedTasks.map((task) => ({
      ...task,
      description: typeof task.description === "string" ? task.description : "",
      completed: Boolean(task.completed),
      category: CATEGORIES.some((category) => category.value === task.category)
        ? task.category
        : "uncategorized",
    }));
    tasksLoaded = true;
    tasksLoadFailed = false;
    render();
  })
  // Maneja errores de carga de tareas desde la API y se actualiza.
  .catch((error) => {
    tasksLoaded = true;
    tasksLoadFailed = true;
    showStatus(`No se pudieron cargar las tareas: ${error.message}`, true);
    render();
  });

render();
