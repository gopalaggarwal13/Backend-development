# Assignment 01 — Build a Notes App\n\n**Student:** Gopal Aggarwal  \n**SAP ID:** 590018885  \n**Course:** Backend Development · UPES

## Aim
To build a Notes App using HTML, CSS and JavaScript and store data in the browser using localStorage and JSON.

## Theory
Web Storage stores key-value data in the browser. localStorage persists until it is cleared and is shared between tabs of the same origin. Storage values are strings, so arrays and objects are converted using `JSON.stringify()` and restored using `JSON.parse()`.

## Required Features
- Add and display notes
- Edit and delete individual notes
- Persist notes after page refresh
- Store each note's id, text, createdAt and updatedAt

## Extra Features
- Complete/undo notes
- Search and filter
- Light/dark mode saved in localStorage
- Responsive layout

## Procedure
1. Create the HTML form, search/filter controls and notes container.
2. Style the page using CSS.
3. Implement `getNotes()` to retrieve and parse stored JSON.
4. Implement `saveNotes()` to stringify and store the notes array.
5. Create add, edit, delete and completion functions.
6. Render the notes on load and after changes.
7. Test refreshing, editing, deleting, searching and filtering.

## Example Note Object
```js
{
  id: 1710000000000,
  text: "Example note",
  completed: false,
  createdAt: "2026-11-28T06:00:00.000Z",
  updatedAt: null
}
```

## Storage Methods
- Save: `localStorage.setItem("notes", JSON.stringify(notes))`
- Read: `JSON.parse(localStorage.getItem("notes"))`
- Theme setting is stored separately as `notesTheme`.

## Result
The Notes App runs in a browser. Notes can be created, displayed, updated, deleted, searched and marked complete. Data remains saved after refreshing.

## Conclusion
This task practices localStorage, JSON conversion, arrays, objects, functions, DOM manipulation and CRUD operations. Browser storage is useful for frontend persistence but is not a substitute for a server database.
