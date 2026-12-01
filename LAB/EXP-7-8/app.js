let tasks = [];
let nextId = 1;
let currentFilter = "all";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const formMessage = document.getElementById("formMessage");
const listStatus = document.getElementById("listStatus");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyCopy = document.getElementById("emptyCopy");
const clearCompletedButton = document.getElementById("clearCompleted");
const filterGroup = document.querySelector(".filter-group");
const progressTrack = document.querySelector(".progress-track");
const progressBar = document.getElementById("progressBar");
const progressValue = document.getElementById("progressValue");

const countElements = {
  total: document.getElementById("totalTasks"),
  active: document.getElementById("activeTasks"),
  completed: document.getElementById("completedTasks"),
  allFilter: document.getElementById("allCount"),
  activeFilter: document.getElementById("activeCount"),
  completedFilter: document.getElementById("completedCount")
};

class Task {
  constructor(title) {
    this.id = nextId++;
    this.title = title;
    this.completed = false;
    this.createdAt = new Date();
  }
}

const pluralise = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

const setFormMessage = (message = "", type = "error") => {
  formMessage.textContent = message;
  formMessage.classList.toggle("is-success", type === "success");
};

const getVisibleTasks = () => tasks.filter(({ completed }) => {
  if (currentFilter === "active") return !completed;
  if (currentFilter === "completed") return completed;
  return true;
});

const createTaskElement = ({ id, title, completed, createdAt }) => {
  const item = document.createElement("li");
  item.className = `task-item${completed ? " is-completed" : ""}`;
  item.dataset.id = id;

  const toggleButton = document.createElement("button");
  toggleButton.className = "task-toggle";
  toggleButton.type = "button";
  toggleButton.dataset.action = "toggle";
  toggleButton.setAttribute("aria-pressed", String(completed));
  toggleButton.setAttribute("aria-label", `${completed ? "Mark as in progress" : "Mark as completed"}: ${title}`);
  toggleButton.textContent = "✓";

  const content = document.createElement("div");
  content.className = "task-content";

  const taskTitle = document.createElement("span");
  taskTitle.className = "task-title";
  taskTitle.textContent = title;

  const taskMeta = document.createElement("span");
  taskMeta.className = "task-meta";
  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(createdAt);
  taskMeta.textContent = `${completed ? "Completed" : "In progress"} · Added ${time}`;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";
  deleteButton.setAttribute("aria-label", `Delete task: ${title}`);
  deleteButton.title = "Delete task";
  deleteButton.textContent = "×";

  content.append(taskTitle, taskMeta);
  item.append(toggleButton, content, deleteButton);
  return item;
};

const renderSummary = () => {
  const completed = tasks.filter((task) => task.completed).length;
  const active = tasks.length - completed;
  const percentage = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  countElements.total.textContent = tasks.length;
  countElements.active.textContent = active;
  countElements.completed.textContent = completed;
  countElements.allFilter.textContent = tasks.length;
  countElements.activeFilter.textContent = active;
  countElements.completedFilter.textContent = completed;

  progressValue.textContent = `${percentage}%`;
  progressBar.style.width = `${percentage}%`;
  progressTrack.setAttribute("aria-valuenow", percentage);
  clearCompletedButton.disabled = completed === 0;
};

const renderEmptyState = (visibleTasks) => {
  const isEmpty = visibleTasks.length === 0;
  emptyState.hidden = !isEmpty;
  taskList.hidden = isEmpty;

  if (!isEmpty) return;

  const messages = {
    all: ["No tasks yet", "Add the first task to begin planning."],
    active: ["Nothing in progress", "Every task is complete, or the list is still empty."],
    completed: ["No completed tasks", "Finish a task and it will appear in this view."]
  };

  [emptyTitle.textContent, emptyCopy.textContent] = messages[currentFilter];
};

const renderTasks = () => {
  const visibleTasks = getVisibleTasks();
  const taskElements = visibleTasks.map(createTaskElement);

  taskList.replaceChildren(...taskElements);
  listStatus.textContent = `Showing ${pluralise(visibleTasks.length, "task")} · ${currentFilter === "all" ? "All statuses" : currentFilter}`;

  renderSummary();
  renderEmptyState(visibleTasks);
};

const addTask = (title) => {
  tasks = [...tasks, new Task(title)];
  currentFilter = "all";
};

const toggleTask = (id) => {
  tasks = tasks.map((task) => (
    task.id === id ? { ...task, completed: !task.completed } : task
  ));
};

const deleteTask = (id) => {
  tasks = tasks.filter((task) => task.id !== id);
};

const updateFilterButtons = () => {
  filterGroup.querySelectorAll("[data-filter]").forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
};

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (!title) {
    taskInput.setAttribute("aria-invalid", "true");
    setFormMessage("Enter a task before adding it.");
    taskInput.focus();
    return;
  }

  const duplicate = tasks.some((task) => task.title.toLowerCase() === title.toLowerCase());
  if (duplicate) {
    taskInput.setAttribute("aria-invalid", "true");
    setFormMessage("That task is already on the list.");
    taskInput.focus();
    return;
  }

  addTask(title);
  taskInput.value = "";
  taskInput.removeAttribute("aria-invalid");
  setFormMessage(`Added “${title}”.`, "success");
  updateFilterButtons();
  renderTasks();
  taskInput.focus();
});

taskInput.addEventListener("input", () => {
  taskInput.removeAttribute("aria-invalid");
  setFormMessage();
});

taskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const taskItem = event.target.closest(".task-item");
  if (!actionButton || !taskItem) return;

  const id = Number(taskItem.dataset.id);
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  if (actionButton.dataset.action === "toggle") {
    toggleTask(id);
    setFormMessage(`${task.completed ? "Reopened" : "Completed"} “${task.title}”.`, "success");
  }

  if (actionButton.dataset.action === "delete") {
    deleteTask(id);
    setFormMessage(`Deleted “${task.title}”.`, "success");
  }

  renderTasks();
});

filterGroup.addEventListener("click", (event) => {
  const filterButton = event.target.closest("[data-filter]");
  if (!filterButton) return;

  currentFilter = filterButton.dataset.filter;
  updateFilterButtons();
  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  const completedCount = tasks.filter((task) => task.completed).length;
  if (completedCount === 0) return;

  tasks = tasks.filter((task) => !task.completed);
  setFormMessage(`Cleared ${pluralise(completedCount, "completed task")}.`, "success");
  renderTasks();
});

updateFilterButtons();
renderTasks();
