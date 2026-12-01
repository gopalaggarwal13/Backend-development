# Assignment 01 — Notes App\n\n**Student:** Gopal Aggarwal  \n**SAP ID:** 590018885  \n**Course:** Backend Development · UPES
A simple responsive notes application built with HTML, CSS and vanilla JavaScript.

**Features:** add/read/edit/delete notes, completion toggle, search/filter, timestamps, dark mode and localStorage persistence.

## Run
Open `index.html` in a browser. No installation or backend is required.

## Verify storage
Open Developer Tools → Application → Local Storage and check the `notes` key. In Console:
```js
JSON.parse(localStorage.getItem("notes"))
```
