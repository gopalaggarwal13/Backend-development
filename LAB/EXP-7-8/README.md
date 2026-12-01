---
title: "Experiments 7 and 8 — ES6, DOM manipulation and event handling"
layout: default
---

# Experiments 7 & 8 — Interactive Task Planner

**Course:** Backend Development Lab  
**Course Outcome Mapped:** CO2 — Create and build web pages and applications  
**Student:** Gopal Aggarwal · B.Tech CSE · SAP ID 590018885 · UPES Dehradun  
**Date:** 1 December 2026

**Page:** [`index.html`](./index.html) · **Stylesheet:** [`style.css`](./style.css) · **Application logic:** [`app.js`](./app.js)

---

## 1. Aim

To build an interactive task planner that demonstrates modern ES6 syntax, dynamic DOM manipulation and browser event handling. The application lets a user add, complete, reopen, filter, delete and clear tasks while keeping summary values and progress synchronized with the current task array.

## 2. Objectives

After completing these experiments, I am able to:

1. Use `let` and `const` to manage mutable state and fixed DOM references.
2. Define task objects with an ES6 class.
3. Use arrow functions, template literals, destructuring and spread syntax.
4. Transform and select task data with `map()`, `filter()`, `find()` and `some()`.
5. Create and update page elements with DOM methods.
6. Respond to form, input and click events.
7. Use event delegation to manage a dynamic list with one click listener.
8. Derive task counts and completion progress from application state.
9. Build a responsive interface with visible focus states and live status messages.

---

## 3. Tools and environment

| Item | Detail |
|---|---|
| Editor | Visual Studio Code |
| Runtime | JavaScript in a modern browser |
| Languages | HTML5, CSS3 and JavaScript ES6 |
| Page | `index.html` |
| Stylesheet | `style.css` |
| Application logic | `app.js` |
| Report | `README.md` |
| Frameworks | None |

Open `index.html` directly in a modern browser. A local development server can also be started from the `EXP-7-8` folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Tasks are stored in memory and reset when the page reloads.

---

## 4. Theory

### 4.1 ES6 features

ECMAScript 2015, commonly called ES6, introduced syntax that helps organize browser applications. This planner uses a `Task` class to define the shape of a task and a constructor to assign an ID, title, completion state and creation time:

```js
class Task {
  constructor(title) {
    this.id = nextId++;
    this.title = title;
    this.completed = false;
    this.createdAt = new Date();
  }
}
```

The application also uses arrow functions for callbacks, template literals for dynamic labels, destructuring when reading task properties and spread syntax when creating updated task objects and arrays.

### 4.2 Application state and array methods

The `tasks` array is the application's source of truth. Every action updates this array before the page is rendered again. Array methods support the main operations:

| Method | Use in the planner |
|---|---|
| `map()` | Create updated task objects and rendered task elements |
| `filter()` | Select visible tasks, remove a task and clear completed tasks |
| `find()` | Locate the task associated with a clicked action |
| `some()` | Prevent duplicate task titles |

Values such as total, active and completed counts are derived from the array. The progress percentage is calculated as completed tasks divided by total tasks.

### 4.3 DOM manipulation

The Document Object Model represents the HTML document as objects that JavaScript can read and update. The planner selects its controls with `getElementById()` and `querySelector()`. Each task is then built with `createElement()`, configured through properties and attributes, and added to a document fragment-like collection with `replaceChildren()`.

Task titles are assigned with `textContent`, so user-entered text is treated as text instead of HTML. The list, counts, progress bar, empty states and accessible labels are regenerated from the current state.

### 4.4 Event handling and delegation

An event listener runs a function when a browser event occurs. The task form listens for `submit`, so the Add button and Enter key follow the same validation path. The input listener clears an error as the user starts correcting it. Filter and clear buttons listen for clicks.

The task list uses event delegation. One click listener is attached to the `<ul>` instead of adding separate listeners to every generated button. The listener uses `closest()` and `data-action` attributes to determine whether the selected task should be toggled or deleted.

```js
taskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  const taskItem = event.target.closest(".task-item");
  if (!actionButton || !taskItem) return;

  const id = Number(taskItem.dataset.id);
  // Update the matching task, then render again.
});
```

Event delegation remains effective when tasks are added or removed because the list element itself is not replaced.

### 4.5 Accessibility and responsive behavior

The form uses a visible label and links its help and validation messages with `aria-describedby`. Validation sets `aria-invalid`, and status messages use live regions. Toggle controls expose their state with `aria-pressed`; the progress bar updates `aria-valuenow`; delete buttons include the related task title in their accessible name.

The layout uses CSS Grid and Flexbox, then changes to stacked arrangements on narrower screens. Controls have visible focus rings, touch-friendly dimensions and a reduced-motion rule for visitors who request less animation.

---

## 5. Implementation

### 5.1 Page structure

The page follows the visual system used by the other lab experiments. It contains a course header, experiment masthead, aim panel, live summary, interactive planner, concept cards, result panel and student footer. Navigation links move directly to the planner, theory summary and learning outcome.

### 5.2 Task model

Every task contains these properties:

| Property | Purpose |
|---|---|
| `id` | Unique numeric identifier used by DOM actions |
| `title` | Trimmed text entered by the user |
| `completed` | Boolean value representing task status |
| `createdAt` | `Date` value used for the displayed creation time |

The numeric ID is stored in the list item's `data-id` attribute. This connects an action in the rendered list to its corresponding object in the task array.

### 5.3 State-changing functions

| Function | Purpose |
|---|---|
| `addTask(title)` | Add a new `Task` object and return to the All filter |
| `toggleTask(id)` | Create an updated array with the selected status reversed |
| `deleteTask(id)` | Remove the selected object from the array |
| `getVisibleTasks()` | Return tasks matching the current status filter |
| `renderTasks()` | Rebuild the list, status summary and empty state |
| `renderSummary()` | Update counts, completion percentage and clear-button state |

### 5.4 Validation and feedback

The form trims surrounding spaces and rejects an empty title. It compares titles without case sensitivity to prevent duplicates. Invalid input receives `aria-invalid="true"`, a visible message and keyboard focus. Successful actions also produce live messages, including the affected task title.

### 5.5 Filtering and progress

The All, In progress and Completed buttons change `currentFilter`, update their `aria-pressed` values and render only matching objects. Filter badges always show counts from the complete array. The progress bar is independent of the current filter and represents overall completion.

### 5.6 Visual design

The stylesheet uses the warm paper, dark ink, rust, ochre and sage palette shared by the other lab experiments. The masthead and accession card identify the combined experiment, while bordered panels organize the live interface. Fluid spacing, `clamp()`, CSS Grid, Flexbox and media queries keep the page usable on desktop, tablet and mobile screens.

---

## 6. Procedure

1. Create `index.html`, `style.css` and `app.js` in the experiment folder.
2. Add a semantic header, main content sections, task form, filter controls and footer.
3. Define the `Task` class and initialize the task array, ID counter and active filter.
4. Select the required form, list, count, progress and status elements.
5. Write functions to add, toggle, delete and filter task objects.
6. Create each task list item with DOM methods and descriptive attributes.
7. Render the visible list, counts, progress and empty state after every state change.
8. Add form validation and case-insensitive duplicate detection.
9. Connect submit, input and click event listeners.
10. Use event delegation for task completion and deletion.
11. Add responsive styling, focus states, live messages and reduced-motion support.
12. Test adding, completing, reopening, filtering, deleting and clearing tasks.

---

## 7. Output and observations

The completed planner includes the following features.

- An instructional empty state when the page first opens.
- Task entry using the Add task button or the Enter key.
- An All view that shows newly added tasks, with controls for changing their status or deleting them.
- Task counts, filter badges and completion progress that update after each action.

### Observations

1. The interface can be regenerated from the task array without storing duplicate display state.
2. `map()` is useful for immutable updates, while `filter()` is suitable for selection and removal.
3. A single delegated event listener can manage controls added after the page first loads.
4. Form submission handles both pointer and keyboard input through one code path.
5. Deriving counts from the current array keeps the summary synchronized.
6. `textContent` safely displays user-entered task titles.
7. ARIA states and live messages make dynamic changes clearer to assistive technology.
8. In-memory state is appropriate for this demonstration but resets when the page reloads.

---

## 8. Viva questions and answers

**Q1. What is ES6?**  
ES6 is the 2015 edition of ECMAScript. It introduced features including classes, arrow functions, template literals, destructuring, spread syntax, `let` and `const`.

**Q2. What is the DOM?**  
The Document Object Model is the browser's object representation of a document. JavaScript can use it to inspect, create, update and remove page content.

**Q3. Why does the form listen for `submit` instead of only the Add button's `click` event?**  
A submit listener handles both selecting the button and pressing Enter in the text field through the same validation logic.

**Q4. What is event delegation?**  
Event delegation attaches a listener to an ancestor and identifies the child that initiated a bubbled event. It is useful for dynamic lists.

**Q5. Why is `data-id` used on each task item?**  
It connects a rendered list item to the unique ID of its task object so the correct state can be updated.

**Q6. What does the spread operator do in `tasks = [...tasks, new Task(title)]`?**  
It copies the existing array elements into a new array and appends the new task.

**Q7. How is a task marked complete?**  
The selected task is found by ID, and `map()` returns a new array in which that object's `completed` Boolean is reversed.

**Q8. Where are the tasks stored?**  
They are stored in a JavaScript array in browser memory. Reloading the page resets the list.

---

## 9. Result

An interactive and responsive task planner was created with ES6 features, dynamic DOM rendering and delegated browser events. The application supports validated task entry, status changes, filters, deletion, completed-task clearing, derived counts and completion progress.

## 10. Conclusion

These combined experiments demonstrate the relationship between application state, the DOM and user events. ES6 syntax keeps the logic organized, array methods make updates predictable, and event delegation efficiently manages a changing list. The final page uses the same visual and reporting structure as the other Backend Development Lab experiments.

## 11. References

1. MDN Web Docs — [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
2. MDN Web Docs — [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)
3. MDN Web Docs — [`addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
4. MDN Web Docs — [Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
5. MDN Web Docs — [Using data attributes](https://developer.mozilla.org/en-US/docs/Learn/HTML/Howto/Use_data_attributes)

---

[← Back to repository index](../../README.md)
