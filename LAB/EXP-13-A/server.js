const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const User = mongoose.model("User", new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true, select: false },
  createdAt: { type: Date, default: Date.now }
}));

const htmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);
const formatDate = (date) => date?.toDateString() ?? "—";

function renderPage(res, { title, content, status = 200 }) {
  const isError = status >= 400;
  const pageTitle = escapeHtml(title);

  return res.status(status).set("Cache-Control", "no-store").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle} | Experiment 13-A</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header class="site-header">
    <div class="frame header-inner">
      <a class="brand" href="/">LAB <span>13-A</span></a>
      <nav class="main-nav" aria-label="Lab navigation">
        <a href="/#signup">Register</a>
        <a href="/#login">Log in</a>
        <a href="/users">User directory</a>
      </nav>
    </div>
  </header>
  <main class="frame sheet">
    <section class="panel result-panel${isError ? " is-error" : ""}" aria-labelledby="result-title">
      <p class="eyebrow">Experiment 13-A · HTTP ${status}</p>
      <h1 id="result-title">${pageTitle}</h1>
      ${content}
      <div class="result-actions">
        <a class="button" href="/">Back to home</a>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="frame footer-inner">
      <p><strong>Gopal Aggarwal</strong> · SAP ID 590018885</p>
      <p>Experiment 13-A · Backend Development Lab</p>
    </div>
  </footer>
</body>
</html>`);
}

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body ?? {};
  if (typeof username !== "string" || !username.trim() ||
      typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) ||
      typeof password !== "string" || password.length < 6 || Buffer.byteLength(password) > 72) {
    return renderPage(res, {
      title: "Invalid registration details",
      content: "<p>Enter a username, a valid email and a password of at least 6 characters and at most 72 bytes.</p>",
      status: 400
    });
  }

  try {
    const user = new User({ username, email, password: await bcrypt.hash(password, 10) });
    await user.save();
    return renderPage(res, {
      title: "User registered successfully",
      content: `<dl class="account-details">
        <div><dt>Username</dt><dd>${escapeHtml(user.username)}</dd></div>
        <div><dt>Email</dt><dd>${escapeHtml(user.email)}</dd></div>
      </dl>`,
      status: 201
    });
  } catch (error) {
    const duplicate = error.code === 11000;
    return renderPage(res, {
      title: "Registration failed",
      content: duplicate ? "<p>Username or email already exists.</p>" : "<p>Unable to register the user.</p>",
      status: duplicate ? 409 : 500
    });
  }
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body ?? {};
  if (typeof username !== "string" || typeof password !== "string" || Buffer.byteLength(password) > 72) {
    return renderPage(res, {
      title: "Invalid login details",
      content: "<p>Enter your username and a password of at most 72 bytes.</p>",
      status: 400
    });
  }

  try {
    const user = await User.findOne({ username: username.trim() }).select("+password");
    if (!user || !await bcrypt.compare(password, user.password)) {
      return renderPage(res, {
        title: "Login failed",
        content: "<p>Incorrect username or password.</p>",
        status: 401
      });
    }

    return renderPage(res, {
      title: "Login successful",
      content: `<p>Welcome back, ${escapeHtml(user.username)}.</p>
      <dl class="account-details">
        <div><dt>Email</dt><dd>${escapeHtml(user.email)}</dd></div>
        <div><dt>Account created</dt><dd>${escapeHtml(formatDate(user.createdAt))}</dd></div>
      </dl>`
    });
  } catch {
    return renderPage(res, {
      title: "Login failed",
      content: "<p>Unable to verify credentials.</p>",
      status: 500
    });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("username email createdAt");
    if (!users.length) {
      return renderPage(res, {
        title: "Registered users",
        content: "<p>No users registered yet. Create a test account to see it here.</p>"
      });
    }

    const rows = users.map((user) => `<tr>
      <td>${escapeHtml(user.username)}</td>
      <td>${escapeHtml(user.email)}</td>
      <td>${escapeHtml(formatDate(user.createdAt))}</td>
    </tr>`).join("");

    return renderPage(res, {
      title: "Registered users",
      content: `<div class="table-wrap" role="region" aria-labelledby="result-title" tabindex="0">
        <table aria-labelledby="result-title">
          <thead><tr>
            <th scope="col">Username</th>
            <th scope="col">Email</th>
            <th scope="col">Date registered</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`
    });
  } catch {
    return renderPage(res, {
      title: "Directory unavailable",
      content: "<p>Unable to retrieve users.</p>",
      status: 500
    });
  }
});

async function start() {
  await mongoose.connect(process.env.DB_URL || "mongodb://127.0.0.1:27017/userdb");
  await User.init();
  console.log("Connected to MongoDB successfully");
  const port = process.env.PORT || 3000;
  const server = app.listen(port, "127.0.0.1", () => {
    console.log(`Server running on http://127.0.0.1:${server.address().port}`);
  });
}

start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
