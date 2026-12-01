---
title: "Experiment 13-B — Authentication and a Personal Task Workspace"
layout: default
---

# Experiment 13-B — Personal Task Workspace

**Course:** Backend Development Lab  
**Student:** Gopal Aggarwal · B.Tech CSE · SAP ID 590018885 · UPES Dehradun  
**Date:** 1 December 2026

**Page:** [`public/index.html`](./public/index.html) · **Stylesheet:** [`public/style.css`](./public/style.css) · **Browser logic:** [`public/app.js`](./public/app.js) · **Server:** [`server.js`](./server.js)

---

## 1. Aim

To build a personal task workspace with Express and MongoDB. The experiment combines registration, login, JWT authentication and task operations restricted to the account that owns each task.

## 2. Objectives

1. Define validated user and task schemas with Mongoose.
2. Hash passwords on registration and verify credentials on login.
3. Issue and verify a signed JWT for authenticated requests.
4. Create, retrieve, update and delete tasks through a JSON API.
5. Verify that one account cannot read or modify another account’s tasks.

---

## 3. Tools and environment

| Item | Detail |
|---|---|
| Runtime | Node.js and npm |
| Server | Express 4 |
| Database | MongoDB with Mongoose 8 |
| Authentication | bcryptjs and jsonwebtoken |
| Configuration | dotenv and [`.env.example`](./.env.example) |
| Interface | HTML, CSS and JavaScript with Fetch |

Start MongoDB, then run the following from `EXP-13-B` when setting up the project for the first time.

```bash
npm install
cp .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Put the generated value in `JWT_SECRET` in `.env`. The sample configuration uses `mongodb://127.0.0.1:27017/todoapp`. Change `MONGODB_URI` if MongoDB runs elsewhere, or change `PORT` if 3000 is already in use.

```bash
npm start
```

Open `http://127.0.0.1:3000` or the port you configured. Keep `.env` and `node_modules/` out of Git.

---

## 4. Theory

### 4.1 Password verification

The `User` schema runs a Mongoose pre-save hook that hashes new or modified passwords. Login explicitly selects the stored hash and passes it and the supplied password to `bcrypt.compare()`.

### 4.2 JWT and bearer authentication

Registration and login return a signed token with the user ID and a 24-hour expiration. The browser sends it as `Authorization: Bearer TOKEN` on task requests. The authentication middleware verifies the token and makes the user ID available to the route handlers.

### 4.3 Task ownership

The user ID on a new task comes from the verified token. Listing filters by this ID. Reading, updating and deleting a single task filter by both the task ID and the authenticated user ID. A valid task ID owned by another account yields the same `404` response as an unknown ID.

---

## 5. Implementation

### 5.1 Models and routes

The [`User` model](./models/User.js) stores a unique username and email, a password hash, and timestamps. The [`Todo` model](./models/Todo.js) stores its owner, title, description, completion flag, priority, optional due date, and timestamps.

| Route | Purpose | Success status |
|---|---|---:|
| `POST /api/auth/register` | Create an account from username, email and password | 201 |
| `POST /api/auth/login` | Verify email and password and issue a token | 200 |
| `GET /api/todos` | List the authenticated user’s tasks | 200 |
| `POST /api/todos` | Create a task for the authenticated user | 201 |
| `GET /api/todos/:id` | Retrieve one owned task | 200 |
| `PUT /api/todos/:id` | Update an owned task | 200 |
| `DELETE /api/todos/:id` | Delete an owned task | 200 |

### 5.2 Browser workspace

The signed-in view shows the task list and editor. Each task displays its title, priority and completion state, with description and due date when supplied. Completing or reopening a task updates its `completed` field. Edit loads the task into the form so the user can save or cancel.

The browser stores the token in memory. Refreshing or signing out clears browser authentication, while MongoDB retains saved tasks. When a task request returns `401`, the workspace returns to the sign-in screen.

---

## 6. Procedure

1. Start MongoDB and configure the application with a local database and JWT secret.
2. Start the server and register a dummy account in the browser.
3. Add a task with a priority and optional due date. Edit it, mark it complete, and reopen it.
4. Sign out, then sign back in and confirm the saved task is still present.
5. Register a second dummy account and check that its task list is separate.
6. Using an API client, request the first account’s task ID with the second account’s token. Check for `404`.
7. Request the task list with a missing or invalid token. Check for `401`.
8. Return to the owning account, delete the task, and confirm that it disappears from the list.

---

## 7. Output and observations

| Action | Expected output |
|---|---|
| Register or sign in with valid details | An authenticated workspace |
| Create, edit or complete a task | The updated task appears in the list |
| Sign in again | Saved tasks are still available to the owner |
| Request another account’s task | HTTP 404 |
| Call a protected route with a missing or invalid token | HTTP 401 |
| Delete a task | The task is removed from the list |

### Observations

1. Password hashing takes place before the user document is saved.
2. Token verification and task ownership are separate checks.
3. Ending browser authentication clears the current view while preserving the account’s saved tasks.

### Screenshots

Capture registration, sign-in, task creation and editing, deletion, and the authorization responses. Save the images in a local `screenshots/` folder.

---

## 8. Viva questions and answers

**Q1. Why is the password field excluded from ordinary user queries?**  
Most queries only need account details. Login explicitly selects the hash for comparison.

**Q2. Where does a task get its owner ID?**  
The server reads it from the user ID in the verified JWT.

**Q3. What happens if an authenticated user requests another user’s task?**  
The query finds no document matching both the task ID and the authenticated user ID, so the API returns `404`.

**Q4. What is the difference between `401` and `404` here?**  
`401` indicates failed authentication. On a single-task route, `404` indicates there is no matching task for the authenticated user.

**Q5. What persists after a browser refresh?**  
MongoDB keeps the user and task records. The browser’s in-memory token is cleared, so the user signs in again.

---

## 9. Result

The application provides registration, login and a personal task workspace backed by a JWT-protected API. Each account can manage the tasks it owns.

## 10. Conclusion

The experiment connects password hashing, token verification and MongoDB queries in a single application. The owner filter determines which authenticated requests can read or modify each task, and MongoDB preserves tasks across sign-ins.

## 11. References

1. Express — [Routing](https://expressjs.com/en/guide/routing/)
2. Mongoose — [Middleware and save hooks](https://mongoosejs.com/docs/8.x/docs/middleware.html)
3. Auth0 — [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)
4. bcrypt.js — [Password hashing and comparison](https://github.com/dcodeIO/bcrypt.js)

---

[← Back to repository index](../../README.md)
