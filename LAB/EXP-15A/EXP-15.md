---
title: "Experiment 15 Django To-Do Application"
layout: default
---

# Experiment 15 Django To-Do Application

**Lab:** Backend Development Lab  
**Implementation:** EXP-15A  
**Student:** Gopal Aggarwal · B.Tech CSE · SAP ID 590018885 · UPES Dehradun  
**Date:** 1 December 2026

## 1. Aim

Build a Django To-Do application that stores tasks in SQLite and demonstrates modular templates and app-level static files.

## 2. Objectives

1. Map named URLs to Django views and use the ORM to create, read, update and delete tasks.
2. Reuse a base layout with `extends` and render the add form and task rows with `include`.
3. Load an app stylesheet through Django’s `static` tag.
4. Inspect the saved tasks through Django admin.

## 3. Tools and environment

The project uses Python, Django 5.2, SQLite, Django templates and CSS. Run these commands from `EXP-15A`.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. To use the admin interface, run `python manage.py createsuperuser` in another terminal with the virtual environment active, then sign in at `/admin/`.

## 4. Theory

Django’s Model-View-Template pattern separates stored data, request handling and presentation. The `Task` model describes the database fields. The views query or update those records and pass data to the template. Templates render the HTML and resolve named URLs for forms and links. Django serves the app’s stylesheet separately through its static files system.

## 5. Implementation

### 5.1 Model and routes

Each `Task` has a title of up to 200 characters, a completion flag, and a creation timestamp. The model is registered with Django admin. The list displays the newest tasks first.

| Method and path | Action |
|---|---|
| `GET /` | Display the task list and add form |
| `POST /add/` | Create a task from a valid title |
| `POST /toggle/<id>/` | Switch a task between pending and completed |
| `POST /delete/<id>/` | Delete a task |

Each form submits a CSRF token. After a POST, the view redirects to the task list.

### 5.2 Template and static files

| File | Responsibility |
|---|---|
| [base.html](./todo/templates/todo/base.html) | Shared layout, navigation, footer and stylesheet link |
| [task_list.html](./todo/templates/todo/task_list.html) | Extends the base and renders the list, count and empty state |
| [add_task.html](./todo/templates/todo/add_task.html) | Included form for adding a task |
| [task_item.html](./todo/templates/todo/task_item.html) | Included row with task status and action forms |
| [style.css](./todo/static/todo/style.css) | App stylesheet served at `/static/todo/style.css` in development |

## 6. Procedure

1. Apply the checked-in migrations with `python manage.py migrate`.
2. Start the development server and open the task list.
3. Add two tasks and check that the newest task appears first.
4. Complete a task, reopen it, and verify the status after each action.
5. Restart the development server and check that the tasks still appear.
6. Delete a task and verify that it disappears. Inspect the remaining task through Django admin if an admin account is configured.

## 7. Output and observations

| Action | Expected output |
|---|---|
| Open a fresh database | An empty-state message and the add form |
| Add a task | A pending task and an updated count |
| Complete or reopen a task | The corresponding status and action label |
| Delete the final task | The empty state returns |
| Refresh or restart | Saved tasks remain in SQLite |

## 8. Viva questions and answers

**What does template inheritance do?**  
The child template fills blocks defined by the base template, reusing the surrounding page structure.

**Why use an include for each task?**  
Each task uses the same markup and controls, so one reusable template can render every row.

**What is the difference between `makemigrations` and `migrate`?**  
`makemigrations` generates migration files from model changes. `migrate` applies the existing migration files to the database.

**Why are the add, toggle and delete actions POST requests?**  
They change stored records. Each form supplies the CSRF token that Django expects for those requests.

## 9. Result

The app provides an add form, a task list and controls for completing, reopening and deleting tasks. The layout loads its stylesheet through Django static files and reuses templates through inheritance and includes.

## 10. Conclusion

Django templates control how the task data is presented. Views and the ORM handle each change, and SQLite keeps the saved records available after a restart.

## 11. References

1. UPES Backend Development Lab, *Experiment 15 Django To-Do Application Complete Lab Manual*, sections 7 and 8 and the lab assignment on page 30.
2. Django 5.2 documentation, [built-in template tags](https://docs.djangoproject.com/en/5.2/ref/templates/builtins/).
3. Django 5.2 documentation, [static files](https://docs.djangoproject.com/en/5.2/howto/static-files/).
