const STORAGE_KEY = "taskflow-tasks";
const find = (selector, root = document) => root.querySelector(selector);
// Insertamos filtros
const FILTERS = {
  ALL: "all",
  PENDING: "pending",
  COMPLETED: "completed",
};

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
  searchForm: document.querySelector("#task-search-form"),
  taskTemplate,
  filterButtons: document.querySelectorAll(".filter-button"),
};

let tasks = loadTasks();

let storageAvailable = true;
let statusMessage = "";
let currentFilter = FILTERS.ALL;
let searchQuery = "";

// Comprueba si un objeto es una tarea válida (tiene un título no vacío).
function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    !Array.isArray(task) &&
    typeof task.title === "string" &&
    task.title.trim().length > 0
  );
}

// Lee las tareas guardadas en localStorage y descarta las que no tienen un título válido.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    if (!Array.isArray(saved)) return [];

    return saved
      .filter(isValidTask)
      .map((task) => ({
        ...task,
        id: task.id ?? crypto.randomUUID(),
        description: typeof task.description === "string" ? task.description : "",
        completed: Boolean(task.completed),
      }));
  } catch {
    return [];
  }
}

// Guarda la lista de tareas en localStorage y marca si el almacenamiento está disponible.
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    storageAvailable = true;
  } catch { storageAvailable = false; }
}

// Actualiza los contadores de total, pendientes, completadas y el texto del recuento.
function renderStatistics() {
  const completed = tasks.filter((task) => task.completed).length;
  elements.total.textContent = tasks.length;
  elements.pending.textContent = tasks.length - completed;
  elements.completed.textContent = completed;
  elements.taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "tarea" : "tareas"}`;
}

// Indica si el título o la descripción de una tarea contienen el texto buscado.
function matchesSearch(task) {
  if (!searchQuery) return true;
  const haystack = `${task.title} ${task.description}`.toLocaleLowerCase();
  return haystack.includes(searchQuery.toLocaleLowerCase());
}

//Comprueba si una tarea coincide con el filtro actual y la búsqueda.
function getFilteredTasks() {
  return tasks.filter((task) => {
    if (!matchesSearch(task)) return false;
    if (currentFilter === FILTERS.PENDING) {
      return !task.completed;
    }

    if (currentFilter === FILTERS.COMPLETED) {
      return task.completed;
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

  find(".task-title", clone).textContent = task.title;

  const description = find(".task-description", clone);
  description.textContent = task.description;
  description.hidden = !task.description;

  const checkbox = find('input[type="checkbox"]', clone);
  checkbox.checked = task.completed;

  find(".checkbox-label", clone).textContent =
    `${task.completed ? "Marcar como pendiente" : "Completar"}: ${task.title}`;

  find(".delete-task", clone).setAttribute(
    "aria-label",
    `Eliminar: ${task.title}`
  );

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
  } else if (tasks.length === 0) {
    elements.empty.textContent =
      "Todavía no tienes tareas.\nAñade tu primera tarea.";
  } else if (searchQuery) {
    elements.empty.textContent =
      "No hay tareas que coincidan con la búsqueda.";
  } else if (currentFilter === FILTERS.PENDING) {
    elements.empty.textContent =
      "No hay tareas pendientes.";
  } else if (currentFilter === FILTERS.COMPLETED) {
    elements.empty.textContent =
      "No hay tareas completadas.";
  } else {
    elements.empty.textContent = "No hay ninguna tarea.";
  }
}

// Muestra el mensaje de estado, o un aviso si no se puede usar el almacenamiento.
function renderStatus() {
  const status = elements.status;
  status.classList.toggle("is-warning", !storageAvailable);
  status.textContent = storageAvailable ? statusMessage
    : "No se pueden guardar los cambios en este navegador. Solo se conservarán mientras la página siga abierta.";
}

// Vuelve a dibujar estadísticas, lista de tareas y mensaje de estado.
function render() {
  renderStatistics();
  renderTasks();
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

// Crea una tarea nueva a partir del formulario, la guarda y actualiza la vista.
find("#task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  const title = String(fields.get("title") || "").trim();
  const titleInput = find("#task-title");
  if (!title) {
    titleInput.setCustomValidity("Escribe un título para la tarea.");
    titleInput.reportValidity();
    return;
  }
  titleInput.setCustomValidity("");
  tasks.push({
    id: crypto.randomUUID(),
    title,
    description: String(fields.get("description") || "").trim(),
    completed: false,
  });
  persist();
  form.reset();
  statusMessage = storageAvailable ? "Tarea añadida y guardada en este navegador." : "";
  render();
  setFormOpen(false);
});

// Quita el error de validación del título en cuanto el usuario vuelve a escribir.
find("#task-title").addEventListener("input", (event) => event.target.setCustomValidity(""));
// Al cancelar el formulario, limpia el aviso, el mensaje de estado y lo cierra.
find("#task-form").addEventListener("reset", () => {
  find("#task-title").setCustomValidity("");
  statusMessage = "";
  renderStatus();
  setFormOpen(false);
});

// Marca una tarea como completada o pendiente al cambiar su casilla.
find("#tasks").addEventListener("change", (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;
  const id = event.target.closest(".task-item").dataset.id;
  const task = tasks.find((item) => String(item.id) === id);
  if (!task) return;
  task.completed = event.target.checked;
  persist();
  statusMessage = task.completed ? "Tarea completada." : "Tarea marcada como pendiente.";
  const item = event.target.closest(".task-item");
  item.classList.toggle("is-completed", task.completed);
  find(".checkbox-label", item).textContent = `${task.completed ? "Marcar como pendiente" : "Completar"}: ${task.title}`;
  renderStatistics();
  renderStatus();
  renderTasks();
});

// Elimina la tarea del botón pulsado, guarda el cambio y devuelve el foco a otra tarea.
find("#tasks").addEventListener("click", (event) => {
  const button = event.target.closest(".delete-task");
  if (!button) return;
  const item = button.closest(".task-item");
  const id = item.dataset.id;
  const nextId = (item.nextElementSibling || item.previousElementSibling)?.dataset.id;
  tasks = tasks.filter((task) => String(task.id) !== id);
  persist();
  statusMessage = "Tarea eliminada.";
  render();
  const nextItem = [...find("#tasks").children].find((node) => node.dataset.id === nextId);
  (nextItem ? find('input[type="checkbox"]', nextItem) : find("#new-task")).focus();
});
// Maneja la entrada de texto en el campo de búsqueda.
find("#task-search-form").addEventListener("submit", (event) => {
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

elements.filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setFilter(button.dataset.filter);
  });
});

render();
