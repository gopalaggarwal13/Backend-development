
html {
  scroll-behavior: smooth;
}

.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    -45deg,
    #102e23,
    #34785a,
    #16382b,
    #52916b
  );
  background-size: 400% 400%;
  animation: gradientMotion 10s ease infinite;
}

.hero::before,
.hero::after {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  pointer-events: none;
  animation: floating 6s ease-in-out infinite;
}

.hero::before {
  top: -70px;
  right: -40px;
}

.hero::after {
  bottom: -80px;
  left: -30px;
  animation-delay: 2s;
}

.stat,
.project-card,
.panel {
  animation: fadeUp 0.8s ease both;
  transition: transform 0.3s ease,
              box-shadow 0.3s ease;
}

.stat:nth-child(2),
.project-card:nth-child(2) {
  animation-delay: 0.12s;
}

.stat:nth-child(3),
.project-card:nth-child(3) {
  animation-delay: 0.24s;
}

.stat:nth-child(4),
.project-card:nth-child(4) {
  animation-delay: 0.36s;
}

.stat:hover,
.project-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 15px 35px rgba(33,78,59,0.15);
}

.action,
.navbar a {
  transition: all 0.25s ease;
}

.action:hover,
.navbar a:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(33,78,59,0.2);
}

.tag {
  transition: transform 0.25s ease;
}

.tag:hover {
  transform: translateY(-4px) scale(1.05);
}

.live {
  animation: softGlow 3s infinite;
}

.portfolio tbody tr {
  transition: background 0.25s ease;
}

.screenshot-gallery {
  display: grid;
  grid-template-columns: repeat(
    auto-fit, minmax(220px, 1fr)
  );
  gap: 18px;
  margin: 20px 0;
}

.screenshot-gallery img {
  width: 100%;
  border-radius: 10px;
  border: 1px solid #dce5dd;
  transition: transform 0.3s ease,
              box-shadow 0.3s ease;
}

.screenshot-gallery img:hover {
  transform: scale(1.035);
  box-shadow: 0 10px 25px #214e3b22;
}

.gallery-item {
  background: white;
  padding: 12px;
  border-radius: 12px;
  text-align: center;
}

@keyframes gradientMotion {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes floating {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(20px); }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes softGlow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(52,120,90,0.15);
  }
  50% {
    box-shadow: 0 0 0 5px rgba(52,120,90,0.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio *,
  .portfolio *::before,
  .portfolio *::after {
    animation: none !important;
    transition: none !important;
  }

  html {
    scroll-behavior: auto;
  }
}

---
title: Backend Development Portfolio
layout: default
---

<style>
:root {
  --forest: #214e3b;
  --green: #34785a;
  --cream: #f8f7f2;
  --ink: #24332b;
  --muted: #65736b;
  --border: #dce5dd;
}

body {
  background: var(--cream);
}

.portfolio {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: var(--ink);
  line-height: 1.7;
  max-width: 1200px;
  margin: auto;
}

.portfolio * {
  box-sizing: border-box;
}

.portfolio a {
  text-decoration: none;
}

.portfolio h2 {
  color: var(--forest);
  font-size: 27px;
  border-bottom: 2px solid var(--border);
  padding-bottom: 12px;
  margin-top: 45px;
}

.hero {
  background: linear-gradient(135deg, #16382b, #34785a);
  color: white;
  padding: 55px 30px;
  border-radius: 20px;
  text-align: center;
  margin-bottom: 25px;
}

.hero h1 {
  color: white !important;
  font-size: clamp(30px, 5vw, 46px);
  border: none;
  margin: 12px 0;
}

.hero p {
  color: #e2eee6;
  margin: 8px 0;
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: 700;
}

.hero-name {
  font-size: 23px;
  font-weight: 700;
  margin-top: 25px !important;
}

.navbar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin: 25px 0;
}

.navbar a {
  color: var(--forest);
  background: white;
  border: 1px solid var(--border);
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
}

.navbar a:hover {
  background: var(--forest);
  color: white;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  gap: 15px;
  margin: 25px 0;
}

.stat {
  background: white;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 22px 10px;
  text-align: center;
}

.stat strong {
  display: block;
  font-size: 32px;
  color: var(--forest);
}

.stat span {
  color: var(--muted);
  font-size: 13px;
}

.panel {
  background: white;
  padding: 25px;
  border: 1px solid var(--border);
  border-radius: 14px;
  margin: 20px 0;
}

.table-wrap {
  overflow-x: auto;
  background: white;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.portfolio table {
  width: 100%;
  border-collapse: collapse;
  margin: 0;
  display: table;
  font-size: 14px;
}

.portfolio th {
  background: var(--forest);
  color: white;
  padding: 15px;
  text-align: left;
}

.portfolio td {
  padding: 15px 12px;
  border: 0;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.portfolio tr:nth-child(even) {
  background: #f3f7f3;
}

.portfolio tbody tr:hover {
  background: #eaf2eb;
}

.exp-number {
  font-weight: 700;
  color: var(--forest);
  white-space: nowrap;
}

.action {
  display: inline-block;
  padding: 7px 12px;
  border: 1px solid var(--green);
  border-radius: 6px;
  color: var(--forest) !important;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  margin: 3px 0;
}

.action:hover {
  background: #e2eee5;
}

.live {
  background: var(--forest);
  color: white !important;
}

.live:hover {
  background: var(--green);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
}

.project-card {
  background: white;
  border: 1px solid var(--border);
  border-top: 4px solid var(--green);
  border-radius: 12px;
  padding: 22px;
}

.project-card h3 {
  color: var(--forest);
  margin-top: 8px;
  font-size: 19px;
}

.project-card p {
  color: var(--muted);
  font-size: 14px;
}

.tag {
  display: inline-block;
  background: #e7f0e8;
  color: var(--forest);
  border-radius: 20px;
  padding: 6px 13px;
  margin: 4px;
  font-size: 12px;
  font-weight: 600;
}

.note {
  border-left: 4px solid var(--green);
  background: #eaf2eb;
  padding: 15px 20px;
  margin: 20px 0;
  border-radius: 0 8px 8px 0;
  font-size: 14px;
}

.footer {
  background: #16382b;
  color: white;
  text-align: center;
  padding: 35px 20px;
  border-radius: 15px;
  margin-top: 45px;
}

.footer a {
  color: #c1e4cb;
}

.footer h3 {
  color: white;
}

@media (max-width: 600px) {
  .hero {
    padding: 35px 15px;
  }

  .portfolio table {
    min-width: 620px;
  }

  .panel {
    padding: 16px;
  }

  .portfolio h2 {
    font-size: 23px;
  }
}
</style>

{% assign repo = "https://github.com/gopalaggarwal13/backend-development" %}

<div class="portfolio">

<section class="hero">
  <div class="eyebrow">Academic Portfolio · UPES Dehradun</div>
  <h1>Backend Development</h1>
  <p>From Web Fundamentals to Full-Stack Applications</p>
  <p class="hero-name">Gopal Aggarwal</p>
  <p>B.Tech Computer Science &amp; Engineering</p>
  <p>SAP ID: 590018885</p>
  <br>
  <a href="{{ repo }}" style="background:white;color:#214e3b;padding:12px 22px;border-radius:8px;font-weight:700;">View GitHub Repository ↗</a>
</section>

<nav class="navbar">
  <a href="#about">About</a>
  <a href="#experiments">Lab Experiments</a>
  <a href="#assignments">Assignments</a>
  <a href="#theory">Theory Projects</a>
  <a href="#technologies">Technologies</a>
</nav>

<div class="stats">
  <div class="stat">
    <strong>13</strong>
    <span>Lab Submissions</span>
  </div>
  <div class="stat">
    <strong>02</strong>
    <span>Assignments</span>
  </div>
  <div class="stat">
    <strong>06</strong>
    <span>Theory Projects</span>
  </div>
  <div class="stat">
    <strong>Full Stack</strong>
    <span>Development</span>
  </div>
</div>

<h2 id="about">01. About This Portfolio</h2>

<div class="panel">
  <p>
    Welcome to my Backend Development coursework portfolio.
    This repository documents my practical learning throughout
    the course at the University of Petroleum and Energy Studies,
    Dehradun.
  </p>
  <p>
    It covers frontend development, server-side programming,
    database management, authentication, REST APIs and full-stack
    web applications. Each submission contains source code,
    documentation and available execution evidence.
  </p>
  <strong>Student:</strong> Gopal Aggarwal<br>
  <strong>SAP ID:</strong> 590018885<br>
  <strong>Program:</strong> B.Tech Computer Science &amp; Engineering<br>
  <strong>University:</strong> UPES Dehradun
</div>

<h2 id="experiments">02. Lab Experiments</h2>

<p>Explore the practical experiments, reports, source code and application demonstrations.</p>

<div class="table-wrap">
<table>
<thead>
<tr>
  <th>Experiment</th>
  <th>Description</th>
  <th>Report</th>
  <th>Demo / Output</th>
  <th>Source</th>
</tr>
</thead>
<tbody>

<tr>
<td class="exp-number">EXP-01</td>
<td>Web Page using HTML5 Elements</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-1/report.md">Report</a></td>
<td><a class="action live" href="./LAB/EXP-1/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-1">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-02</td>
<td>Web Page using Cascading Style Sheets</td>
<td><a class="action" href="./LAB/EXP-2/report.html">Report</a></td>
<td><a class="action live" href="./LAB/EXP-2/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-2">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-03</td>
<td>Responsive Web Design using HTML and CSS</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-3/README.md">Report</a></td>
<td><a class="action live" href="./LAB/EXP-3/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-3">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-04</td>
<td>Responsive Web Pages using Bootstrap and Tailwind CSS</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-4/README.md">Report</a></td>
<td><a class="action live" href="./LAB/EXP-4/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-4">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-05</td>
<td>JavaScript Arrays, Objects and Functions</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-5/README.md">Report</a></td>
<td><a class="action live" href="./LAB/EXP-5/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-5">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-07 &amp; 08</td>
<td>JavaScript and Interactive Web Application</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-7-8/README.md">Report</a></td>
<td><a class="action live" href="./LAB/EXP-7-8/index.html">Live Demo ↗</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-7-8">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-09, 10 &amp; 11</td>
<td>Web Data Handling using JSON, XML and Server Requests</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-9-10-11/README.md">Report</a></td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-9-10-11/README.md">Documentation</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-9-10-11">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-12</td>
<td>Node.js, Express.js and EJS Templating</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-12/README.md">Report</a></td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-12/README.md">Screenshots</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-12">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-12B</td>
<td>Session-Based Login and To-Do List Manager</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-12-B/README.md">Report</a></td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-12-B/README.md">Screenshots</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-12-B">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-13A</td>
<td>Backend Web Application using Node.js and Express</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-13-A/report.md">Report</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-13-A/screenshots">Screenshots</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-13-A">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-13B</td>
<td>JWT Authentication and MongoDB To-Do Application</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-13-B/report.md">Report</a></td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-13-B/README.md">Documentation</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-13-B">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-14</td>
<td>PostgreSQL, MongoDB, CRUD Operations, JSONB and Indexing</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-14/README.md">Report</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-14/screenshots">Screenshots</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-14">Code</a></td>
</tr>

<tr>
<td class="exp-number">EXP-15A</td>
<td>Django-Based To-Do List Application</td>
<td><a class="action" href="{{ repo }}/blob/main/LAB/EXP-15A/EXP-15.md">Report</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-15A/screenshots">Screenshots</a></td>
<td><a class="action" href="{{ repo }}/tree/main/LAB/EXP-15A">Code</a></td>
</tr>

</tbody>
</table>
</div>

<div class="note">
  <strong>Execution Information:</strong>
  Frontend experiments can be opened directly through GitHub Pages.
  Applications requiring Node.js, Python, Django or database servers
  must be executed locally. Screenshots are provided wherever available.
</div>

<h2 id="assignments">03. Course Assignments</h2>

<div class="cards">

<div class="project-card">
  <span class="tag">Assignment 01</span>
  <h3>Notes Management Application</h3>
  <p>A browser-based notes application demonstrating LocalStorage,
  JSON data handling and note management operations.</p>
  <span class="tag">HTML</span>
  <span class="tag">CSS</span>
  <span class="tag">JavaScript</span>
  <br><br>
  <a class="action live" href="./Theory/Assignment-01/index.html">Live Demo ↗</a>
  <a class="action" href="{{ repo }}/tree/main/Theory/Assignment-01">Assignment Files</a>
</div>

<div class="project-card">
  <span class="tag">Assignment 02</span>
  <h3>SQL and NoSQL Database Management</h3>
  <p>Working with PostgreSQL JSONB, flexible data structures,
  MongoDB documents and database queries.</p>
  <span class="tag">PostgreSQL</span>
  <span class="tag">MongoDB</span>
  <span class="tag">JSONB</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/Assignment-02">Report &amp; Execution Evidence</a>
</div>

</div>

<h2 id="theory">04. Theory Projects</h2>

<div class="cards">

<div class="project-card">
  <h3>Express Demo</h3>
  <p>Server-side programming and routing using Express.js.</p>
  <span class="tag">Node.js</span>
  <span class="tag">Express</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/Lecture1/express-demo">View Source ↗</a>
</div>

<div class="project-card">
  <h3>Session Management</h3>
  <p>Managing user sessions and application state.</p>
  <span class="tag">Express</span>
  <span class="tag">Sessions</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/Sessions">View Source ↗</a>
</div>

<div class="project-card">
  <h3>Flask Backend</h3>
  <p>Python-based backend development using Flask.</p>
  <span class="tag">Python</span>
  <span class="tag">Flask</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/Flask/backend-project">View Source ↗</a>
</div>

<div class="project-card">
  <h3>FastAPI Project</h3>
  <p>Modern Python API development and backend services.</p>
  <span class="tag">Python</span>
  <span class="tag">FastAPI</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/FastAPI/fastapi-project">View Source ↗</a>
</div>

<div class="project-card">
  <h3>Server-Side Rendering</h3>
  <p>Generating dynamic web pages on the server.</p>
  <span class="tag">Python</span>
  <span class="tag">SSR</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/ssr-python">View Source ↗</a>
</div>

<div class="project-card">
  <h3>EJS Views</h3>
  <p>Dynamic HTML templates and reusable views.</p>
  <span class="tag">Express</span>
  <span class="tag">EJS</span>
  <br><br>
  <a class="action" href="{{ repo }}/tree/main/Theory/views">View Source ↗</a>
</div>

</div>

<h2 id="technologies">05. Technologies &amp; Tools</h2>

<div class="panel">
  <h3>Frontend Development</h3>
  <span class="tag">HTML5</span>
  <span class="tag">CSS3</span>
  <span class="tag">JavaScript</span>
  <span class="tag">Bootstrap</span>
  <span class="tag">Tailwind CSS</span>

  <h3>Backend Development</h3>
  <span class="tag">Node.js</span>
  <span class="tag">Express.js</span>
  <span class="tag">Python</span>
  <span class="tag">Flask</span>
  <span class="tag">FastAPI</span>
  <span class="tag">Django</span>
  <span class="tag">EJS</span>

  <h3>Databases &amp; Security</h3>
  <span class="tag">PostgreSQL</span>
  <span class="tag">MongoDB</span>
  <span class="tag">SQLite</span>
  <span class="tag">JSONB</span>
  <span class="tag">JWT</span>
  <span class="tag">Session Authentication</span>

  <h3>Development Tools</h3>
  <span class="tag">Git</span>
  <span class="tag">GitHub</span>
  <span class="tag">VS Code</span>
  <span class="tag">GitHub Pages</span>
  <span class="tag">macOS</span>
</div>

<h2>06. Learning Outcomes</h2>

<div class="panel">
<ul>
  <li>Designing responsive and interactive web applications.</li>
  <li>Implementing server-side routing and REST APIs.</li>
  <li>Understanding JSON, XML and browser-based storage.</li>
  <li>Implementing session-based and JWT authentication.</li>
  <li>Performing CRUD operations using relational and document databases.</li>
  <li>Developing applications using Express, Flask, FastAPI and Django.</li>
  <li>Managing source code using Git and GitHub.</li>
  <li>Documenting and demonstrating practical software implementations.</li>
</ul>
</div>

<footer class="footer">
  <div class="eyebrow">Backend Development Coursework</div>
  <h3>Gopal Aggarwal</h3>
  <p>SAP ID: 590018885<br>
  B.Tech Computer Science &amp; Engineering<br>
  UPES Dehradun</p>
  <p><a href="{{ repo }}">GitHub Repository</a> ·
  <a href="{{ repo }}/blob/main/README.md">Documentation</a></p>
  <p style="font-size:12px;color:#c1e4cb;">
    Academic Portfolio | 2026
  </p>
</footer>

</div>

