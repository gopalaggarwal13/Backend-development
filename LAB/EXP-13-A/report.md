---
title: "Experiment 13-A — Express and Mongoose User Management"
layout: default
---

# Experiment 13-A — User Management

**Course:** Backend Development Lab  
**Student:** Gopal Aggarwal · B.Tech CSE · SAP ID 590018885 · UPES Dehradun  
**Date:** 1 December 2026

**Page:** [`public/index.html`](./public/index.html) · **Stylesheet:** [`public/style.css`](./public/style.css) · **Server:** [`server.js`](./server.js)

---

## 1. Aim

To build a local user management application with Express, Mongoose and MongoDB. The application demonstrates registration, credential verification and retrieval of user records.

## 2. Objectives

1. Connect an Express application to MongoDB through Mongoose.
2. Define a `User` model with required fields and unique indexes.
3. Validate registration details and hash passwords before saving them.
4. Verify credentials with a database query and bcrypt comparison.
5. Display registered users and handle invalid or duplicate submissions.

---

## 3. Tools and environment

| Item | Detail |
|---|---|
| Runtime | Node.js and npm |
| Web server | Express 4 |
| Database | MongoDB, with `mongosh` for inspection |
| Data modeling | Mongoose 8 |
| Password hashing | bcryptjs |
| Interface | HTML5 and CSS3 |

Start MongoDB locally, then run these commands from `EXP-13-A`.

```bash
npm ci
npm start
```

Open `http://127.0.0.1:3000`. The server uses `mongodb://127.0.0.1:27017/userdb` by default. Set `DB_URL` or `PORT` to override either setting.

---

## 4. Theory

### 4.1 Express routes and form data

Express serves the home page and stylesheet from `public/`. The registration and login forms send POST requests. The server parses both URL-encoded form data and JSON request bodies.

### 4.2 Schemas, models and unique indexes

A Mongoose schema defines the shape and behavior of a document. The `User` model applies the schema to the `users` collection. Separate unique indexes enforce uniqueness for usernames and email addresses. The server waits for model initialization before listening.

### 4.3 Password hashing and verification

Registration passes the password to `bcrypt.hash()` and stores the resulting hash. Login retrieves the matching account and uses `bcrypt.compare()` to check the submitted password. Both routes enforce bcrypt’s 72-byte limit.

---

## 5. Implementation

### 5.1 User document

| Field | Purpose |
|---|---|
| `username` | Required, trimmed and unique |
| `email` | Required, trimmed, normalized to lowercase and unique |
| `password` | Bcrypt hash excluded from queries by default |
| `createdAt` | Date and time assigned when the account is created |

### 5.2 Routes

| Route | Operation | Expected status |
|---|---|---:|
| `GET /` | Serve the registration and login forms | 200 |
| `POST /signup` | Validate the input, hash the password and save a user | 201 |
| `POST /login` | Find a user and verify the password | 200 |
| `GET /users` | List usernames, email addresses and registration dates | 200 |

Invalid form data returns `400`, incorrect credentials return `401`, and a duplicate username or email returns `409`.

### 5.3 Interface and lab scope

The home page shows the forms and their routes. Result pages share the same stylesheet and identify the response status. Login demonstrates credential verification for a single request. Use dummy accounts because the local directory displays registered usernames and emails without a login check.

---

## 6. Procedure

1. Start MongoDB and confirm the connection with `mongosh`.
2. Install dependencies, run the app and open the home page.
3. Register a test user, then verify the registered credentials.
4. Open the directory and check the account details.
5. Repeat the registration with the same username or email and check for `409`.
6. Submit an incorrect password and check for `401`.
7. Inspect the saved record in the default database without displaying the password hash.

```javascript
use userdb
db.users.find({}, { password: 0 })
```

---

## 7. Output and observations

| Action | Expected output |
|---|---|
| Register a new test account | Confirmation with the username and email |
| Register with a duplicate username or email | Duplicate-account message |
| Verify valid credentials | Login confirmation and account details |
| Verify incorrect credentials | Incorrect username or password message |
| Open the user directory | Table of registered usernames, emails and dates |

### Observations

1. The directory reads from MongoDB, so saved accounts are available after the Node.js server restarts.
2. The login query explicitly selects the password hash for comparison. The directory query selects only display fields.
3. HTTP statuses distinguish successful creation, invalid fields, failed verification and duplicate records.

### Screenshots

Capture the server startup, home page, successful registration, successful login, user directory and MongoDB query output. Save the images in a local `screenshots/` folder.

---

## 8. Viva questions and answers

**Q1. What is the difference between a Mongoose schema and a model?**  
A schema defines document fields and options. A model uses that schema to create and query documents.

**Q2. What enforces unique usernames and emails?**  
MongoDB enforces separate unique indexes for those fields.

**Q3. Why hash passwords?**  
The application can verify a password by comparing it with a stored hash, so it can avoid storing the original password.

**Q4. Why does login use `select("+password")`?**  
The schema excludes the hash by default, so login explicitly requests it for comparison.

**Q5. What is the difference between HTTP 401 and 409 in this app?**  
`401` signals failed credential verification. `409` signals a duplicate username or email during registration.

---

## 9. Result

The application demonstrates user creation, credential verification and user listing through Express routes backed by MongoDB.

## 10. Conclusion

The experiment brings together Express form handling, Mongoose schemas and MongoDB queries. It also demonstrates how a password hash can be stored and used for verification while account pages display only the intended fields.

## 11. References

1. UPES Backend Development Lab — *Experiment 13-A: Express + Mongoose User Management Tutorial*
2. Express — [Express 4 API reference](https://expressjs.com/en/4x/api/)
3. Mongoose — [Schemas and models](https://mongoosejs.com/docs/8.x/docs/guide.html)
4. MongoDB — [Unique indexes](https://www.mongodb.com/docs/manual/core/index-unique/)
5. bcrypt.js — [Password hashing and comparison](https://github.com/dcodeIO/bcrypt.js)

---

[← Back to repository index](../../README.md)
