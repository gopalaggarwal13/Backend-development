const byId = (id) => document.getElementById(id);
const authPanel = byId("auth");
const dashboard = byId("dashboard");
const welcome = byId("welcome");
const message = byId("message");
const form = byId("todo");
const saveButton = byId("saveTask");
const cancelButton = byId("cancel");
const taskList = byId("list");
const summary = byId("taskSummary");
const emptyTasks = byId("emptyTasks");
const dueDateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeZone: "UTC" });

let session = null;
let operation = null;
let editing = null;
let tasks = [];

function showMessage(text = "", state = "success") {
  message.dataset.state = state;
  message.textContent = text;
}

async function api(path, method = "GET", body) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (session) headers.Authorization = `Bearer ${session.token}`;

  const response = await fetch(`/api/${path}`, {
    method,
    headers,
    signal: session?.controller.signal,
    body: body === undefined ? undefined : JSON.stringify(body)
  });

  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("The server returned an unexpected response.");
  }

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (HTTP ${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return data;
}

async function runAction(button, action) {
  if (operation) return;
  const current = { button };
  operation = current;
  button.disabled = true;
  showMessage();

  try {
    await action();
  } catch (error) {
    if (operation !== current) return;
    if (session && error.status === 401) {
      endSession();
      showMessage("Your sign-in has expired. Sign in again to continue.", "error");
    } else {
      showMessage(error.message, "error");
    }
  } finally {
    if (operation === current) {
      button.disabled = false;
      operation = null;
    }
  }
}

function resetEditor() {
  editing = null;
  form.reset();
  byId("editorTitle").textContent = "New task";
  saveButton.textContent = "Add task";
  cancelButton.hidden = true;
}

function endSession() {
  session?.controller.abort();
  session = null;
  if (operation) operation.button.disabled = false;
  operation = null;
  tasks = [];
  taskList.replaceChildren();
  summary.textContent = "";
  emptyTasks.hidden = true;
  resetEditor();
  dashboard.hidden = true;
  authPanel.hidden = false;
  byId("login-email").focus();
}

for (const mode of ["login", "register"]) {
  const authForm = byId(mode);
  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.submitter ?? authForm.querySelector('button[type="submit"]');

    return runAction(button, async () => {
      const data = await api(`auth/${mode}`, "POST", Object.fromEntries(new FormData(authForm)));
      session = { token: data.token, controller: new AbortController() };
      byId("login").reset();
      byId("register").reset();
      authPanel.hidden = true;
      dashboard.hidden = false;
      welcome.textContent = `Welcome, ${data.user.username}`;
      welcome.focus();
      await loadTasks();
    });
  });
}

function makeText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function taskCard(task) {
  const card = document.createElement("li");
  card.className = task.completed ? "task-card is-completed" : "task-card";
  card.dataset.priority = task.priority;
  card.dataset.id = task._id;

  const heading = document.createElement("div");
  heading.className = "task-heading";
  heading.append(
    makeText("h3", "task-title", task.title),
    makeText("p", "task-state", task.completed ? "Completed" : "Open")
  );
  card.append(heading);

  if (task.description) card.append(makeText("p", "task-description", task.description));
  const priorities = { low: "Low", medium: "Medium", high: "High" };
  const details = [`${priorities[task.priority] ?? "Medium"} priority`];
  if (task.dueDate) details.push(`Due ${dueDateFormat.format(new Date(task.dueDate))}`);
  card.append(makeText("p", "task-meta", details.join(" · ")));

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const labels = { toggle: task.completed ? "Reopen" : "Complete", edit: "Edit", delete: "Delete" };
  for (const [action, label] of Object.entries(labels)) {
    const button = makeText("button", action === "delete" ? "button button-danger" : "button", label);
    button.type = "button";
    button.dataset.action = action;
    button.setAttribute("aria-label", `${label}: ${task.title}`);
    if (action === "toggle") button.id = `toggle-${task._id}`;
    actions.append(button);
  }
  card.append(actions);
  return card;
}

async function loadTasks() {
  const current = session;
  summary.textContent = "Loading tasks…";

  try {
    const { todos } = await api("todos");
    if (session !== current) return;
    tasks = todos;
    taskList.replaceChildren(...tasks.map(taskCard));
    emptyTasks.hidden = tasks.length > 0;
    const done = tasks.filter((task) => task.completed).length;
    summary.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} · ${done} completed`;
  } catch (error) {
    if (session === current) summary.textContent = "Could not load tasks.";
    throw error;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(form));
  body.dueDate = body.dueDate || null;

  return runAction(saveButton, async () => {
    const current = session;
    const taskId = editing;
    await api(taskId ? `todos/${taskId}` : "todos", taskId ? "PUT" : "POST", body);
    if (session !== current) return;
    resetEditor();
    await loadTasks();
    if (session !== current) return;
    showMessage(taskId ? "Task updated." : "Task added.");
    byId("task-title").focus();
  });
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || operation) return;

  const task = tasks.find(({ _id }) => _id === button.closest(".task-card").dataset.id);
  if (!task) return;
  const action = button.dataset.action;

  if (action === "edit") {
    editing = task._id;
    form.elements.title.value = task.title;
    form.elements.description.value = task.description ?? "";
    form.elements.priority.value = task.priority;
    form.elements.dueDate.value = task.dueDate?.slice(0, 10) ?? "";
    byId("editorTitle").textContent = "Edit task";
    saveButton.textContent = "Save changes";
    cancelButton.hidden = false;
    showMessage();
    byId("task-title").focus();
    return;
  }

  return runAction(button, async () => {
    const current = session;
    const deleting = action === "delete";
    if (deleting) {
      await api(`todos/${task._id}`, "DELETE");
    } else {
      await api(`todos/${task._id}`, "PUT", { completed: !task.completed });
    }
    if (session !== current) return;
    if (deleting && editing === task._id) resetEditor();

    await loadTasks();
    if (session !== current) return;
    const focusTarget = deleting ? byId("tasks-title") : byId(`toggle-${task._id}`);
    focusTarget?.focus({ preventScroll: true });
    showMessage(deleting ? "Task deleted." : task.completed ? "Task reopened." : "Task completed.");
  });
});

cancelButton.addEventListener("click", () => {
  if (operation) return;
  resetEditor();
  byId("task-title").focus();
});

byId("logout").addEventListener("click", () => {
  endSession();
  showMessage("Signed out.");
});
