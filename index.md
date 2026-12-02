
---
title: Backend Development Portfolio
layout: default
---

<style>
html {
  scroll-behavior: smooth;
}
body {
  background: #f7f6ef;
}
.portfolio {
  font-family: system-ui, sans-serif;
  color: #214e3b;
  max-width: 1200px;
  margin: auto;
}
.portfolio * {
  box-sizing: border-box;
}
.hero {
  position: relative;
  overflow: hidden;
  padding: 65px 20px;
  border-radius: 24px;
  text-align: center;
  color: white;
  background: linear-gradient(-45deg,
    #102e23, #34785a, #16382b, #52916b);
  background-size: 400% 400%;
  animation: gradient 9s ease infinite;
}
.hero h1 {
  color: white;
  font-size: clamp(30px, 5vw, 52px);
  border: none;
  margin: 20px 0;
}
.hero p {
  color: #e2f1e7;
}
.eyebrow {
  letter-spacing: 4px;
  font-size: 12px;
  font-weight: 700;
}
.hero::before, .hero::after {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: #ffffff12;
  animation: float 6s ease-in-out infinite;
  pointer-events: none;
}
.hero::before {
  top: -60px;
  right: -40px;
}
.hero::after {
  bottom: -70px;
  left: -30px;
  animation-delay: 2s;
}
.navbar {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 25px 0;
}
.navbar a, .action {
  display: inline-block;
  padding: 10px 16px;
  background: #214e3b;
  color: white !important;
  border-radius: 9px;
  text-decoration: none !important;
  font-size: 13px;
  font-weight: 600;
  transition: .3s;
}
.navbar a:hover, .action:hover {
  background: #44845e;
  transform: translateY(-4px);
  box-shadow: 0 8px 18px #214e3b33;
}
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 25px 0;
}
.stat {
  padding: 24px 10px;
  background: white;
  border: 1px solid #dce5dc;
  border-radius: 16px;
  text-align: center;
  transition: .3s;
  animation: enter .8s both;
}
.stat strong {
  display: block;
  font-size: 36px;
  color: #214e3b;
}
.stat:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 25px #214e3b22;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin: 25px 0;
}
.tag {
  background: #e2ede3;
  border: 1px solid #c8ddcc;
  border-radius: 30px;
  padding: 8px 15px;
  font-size: 13px;
  animation: float 4s ease-in-out infinite;
}
.tag:nth-child(even) {
  animation-delay: 1s;
}
.section-title {
  font-size: 28px;
  margin: 45px 0 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #b7cdbb;
}
.panel {
  background: white;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #dce5dc;
}
.project-grid {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(250px, 1fr));
  gap: 18px;
}
.project-card {
  background: white;
  padding: 23px;
  border: 1px solid #dce5dc;
  border-radius: 16px;
  transition: transform .3s, box-shadow .3s;
  animation: enter .7s both;
}
.project-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 30px #214e3b22;
}
.project-card h3 {
  margin-top: 12px;
  color: #214e3b;
}
.project-card p {
  color: #647369;
  font-size: 14px;
}
.number {
  color: #44845e;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 18px;
}
.secondary {
  background: #e4eee5;
  color: #214e3b !important;
}
.live {
  animation: glow 3s infinite;
}
.gallery {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  padding: 20px 0;
}
.gallery a {
  display: block;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid #dce5dc;
  background: #f0f3ef;
}
.gallery img {
  width: 100%;
  height: 160px;
  object-fit: contain;
  display: block;
  transition: transform .35s;
}
.gallery img:hover {
  transform: scale(1.06);
}
.gallery span {
  display: block;
  padding: 8px;
  text-align: center;
  font-size: 12px;
}
.gallery-section {
  background: white;
  border-radius: 16px;
  padding: 22px;
  margin: 20px 0;
  border: 1px solid #dce5dc;
  scroll-margin-top: 20px;
}
.gallery-section:target {
  outline: 3px solid #7eae89;
  animation: enter .5s both;
}
.footer {
  background: #16382b;
  color: white;
  text-align: center;
  padding: 35px 20px;
  border-radius: 16px;
  margin-top: 45px;
}
.footer a {
  color: #d2efda;
}
@keyframes gradient {
  0%,100% {background-position:0% 50%;}
  50% {background-position:100% 50%;}
}
@keyframes float {
  0%,100% {transform:translateY(0);}
  50% {transform:translateY(-6px);}
}
@keyframes enter {
  from {opacity:0;transform:translateY(18px);}
  to {opacity:1;transform:translateY(0);}
}
@keyframes glow {
  0%,100% {box-shadow:0 0 0 0 #44845e22;}
  50% {box-shadow:0 0 0 5px #44845e15;}
}
@media(max-width:600px) {
  .hero {padding:40px 15px;}
  .stat strong {font-size:25px;}
  .stat {font-size:11px;}
  .project-grid {grid-template-columns:1fr;}
}
@media(prefers-reduced-motion:reduce) {
  html {scroll-behavior:auto;}
  .portfolio *, .portfolio *::before,
  .portfolio *::after {
    animation:none !important;
    transition:none !important;
  }
}
</style>

<div class="portfolio" id="top">

<div class="hero">
<div class="eyebrow">ACADEMIC PORTFOLIO · UPES DEHRADUN</div>
<h1>Backend Development</h1>
<p>From Web Fundamentals to Full-Stack Applications</p>
<h2 style="color:white;border:none;">Gopal Aggarwal</h2>
<p>B.Tech Computer Science & Engineering<br>
SAP ID: 590018885</p>
</div>

<div class="navbar">
<a href="#about">About</a>
<a href="#experiments">Experiments</a>
<a href="#assignments">Assignments</a>
<a href="#theory">Theory</a>
<a href="#screenshots">Screenshots</a>
<a href="https://github.com/gopalaggarwal13/backend-development">GitHub</a>
</div>

<div class="stats">
<div class="stat"><strong>13</strong>Lab Submissions</div>
<div class="stat"><strong>02</strong>Assignments</div>
<div class="stat"><strong>06</strong>Theory Projects</div>
</div>

<div class="tags">
<span class="tag">HTML5</span>
<span class="tag">CSS3</span>
<span class="tag">JavaScript</span>
<span class="tag">Bootstrap</span>
<span class="tag">Tailwind CSS</span>
<span class="tag">Node.js</span>
<span class="tag">Express.js</span>
<span class="tag">Python</span>
<span class="tag">Flask</span>
<span class="tag">FastAPI</span>
<span class="tag">Django</span>
<span class="tag">MongoDB</span>
<span class="tag">PostgreSQL</span>
<span class="tag">JWT</span>
<span class="tag">EJS</span>
</div>

<h2 class="section-title" id="about">01 / About This Portfolio</h2>

<div class="panel">
This portfolio documents my practical learning throughout the Backend Development course at UPES. It includes frontend development, server-side programming, database management, authentication, API development and full-stack applications, along with lab reports and actual execution screenshots.
</div>

<h2 class="section-title" id="experiments">02 / Lab Experiments</h2>

{% assign repo = "https://github.com/gopalaggarwal13/backend-development" %}

{% assign experiments = "EXP-1|HTML5 Web Page|report.md|index.html;EXP-2|Cascading Style Sheets|report.md|index.html;EXP-3|Responsive Web Design|README.md|index.html;EXP-4|Bootstrap and Tailwind CSS|README.md|index.html;EXP-5|JavaScript Arrays, Objects and Functions|README.md|index.html;EXP-7-8|JavaScript and DOM Programming|README.md|index.html;EXP-9-10-11|JSON, XML and Server Requests|README.md|index.html;EXP-12|Node.js, Express and EJS|README.md|none;EXP-12-B|Session-Based Login and To-Do Manager|README.md|none;EXP-13-A|Express and MongoDB Application|report.md|none;EXP-13-B|JWT Authentication and To-Do Application|report.md|public/index.html;EXP-14|PostgreSQL, MongoDB and JSONB|README.md|none;EXP-15A|Django To-Do Application|EXP-15.md|none" | split: ";" %}

<div class="project-grid">
{% for experiment in experiments %}
{% assign item = experiment | split: "|" %}
{% assign folder = item[0] %}
{% assign prefix = "/LAB/" | append: folder | append: "/screenshots/" %}
{% assign photos = site.static_files | where_exp: "file", "file.path contains prefix" %}

<div class="project-card">
<div class="number">{{ folder }}</div>
<h3>{{ item[1] }}</h3>
<p>Backend Development Laboratory</p>
<div class="actions">

<a class="action secondary" href="{{ repo }}/blob/main/LAB/{{ folder }}/{{ item[2] }}">Report</a>

<a class="action secondary" href="{{ repo }}/tree/main/LAB/{{ folder }}">Source</a>

{% if item[3] != "none" %}
{% assign demo = "/LAB/" | append: folder | append: "/" | append: item[3] %}
<a class="action live" href="{{ demo | relative_url }}" target="_blank" rel="noopener">Live Preview ↗</a>
{% endif %}

{% if photos.size > 0 %}
<a class="action" href="#gallery-{{ folder }}">Screenshots</a>
{% endif %}

</div>
{% if folder == "EXP-13-B" %}
<p>Frontend preview. Authentication requires the backend server.</p>
{% endif %}
{% if folder == "EXP-9-10-11" %}
<p>Server-dependent operations require local execution.</p>
{% endif %}
</div>

{% endfor %}
</div>

<h2 class="section-title" id="assignments">03 / Assignments</h2>

<div class="project-grid">

<div class="project-card">
<div class="number">ASSIGNMENT 01</div>
<h3>Notes Application</h3>
<p>Browser storage, JSON and CRUD operations.</p>
<div class="actions">
<a class="action secondary" href="{{ repo }}/tree/main/Theory/Assignment-01">Source & Report</a>
<a class="action live" href="{{ '/Theory/Assignment-01/index.html' | relative_url }}">Live Preview</a>
</div>
</div>

<div class="project-card">
<div class="number">ASSIGNMENT 02</div>
<h3>Database Management</h3>
<p>PostgreSQL, MongoDB and flexible data models.</p>
<div class="actions">
<a class="action" href="{{ repo }}/tree/main/Theory/Assignment-02">Source & Report</a>
</div>
</div>

</div>

<h2 class="section-title" id="theory">04 / Theory Projects</h2>

{% assign theory = "Express Demo|Lecture1/express-demo;Session Management|Sessions;Flask Project|Flask/backend-project;FastAPI Project|FastAPI/fastapi-project;Server-Side Rendering|ssr-python;EJS Views|views" | split: ";" %}

<div class="project-grid">
{% for project in theory %}
{% assign item = project | split: "|" %}
<div class="project-card">
<div class="number">THEORY PROJECT</div>
<h3>{{ item[0] }}</h3>
<a class="action" href="{{ repo }}/tree/main/Theory/{{ item[1] }}">View Source ↗</a>
</div>
{% endfor %}
</div>

<h2 class="section-title" id="screenshots">05 / Execution Gallery</h2>

<div class="panel">
Actual screenshots captured during practical execution. Click any image to open it in full resolution.
</div>

{% for experiment in experiments %}
{% assign item = experiment | split: "|" %}
{% assign folder = item[0] %}
{% assign prefix = "/LAB/" | append: folder | append: "/screenshots/" %}
{% assign photos = site.static_files | where_exp: "file", "file.path contains prefix" | sort: "path" %}

{% if photos.size > 0 %}
<div class="gallery-section" id="gallery-{{ folder }}">
<h3>{{ folder }} — {{ item[1] }}</h3>
<div class="gallery">

{% for photo in photos %}
{% assign ext = photo.extname | downcase %}
{% if ext == ".png" or ext == ".jpg" or ext == ".jpeg" or ext == ".webp" %}
<a href="{{ photo.path | relative_url | uri_escape }}" target="_blank" rel="noopener">
<img src="{{ photo.path | relative_url | uri_escape }}" alt="{{ folder }} execution screenshot {{ forloop.index }}" loading="lazy">
<span>Execution Screenshot {{ forloop.index }}</span>
</a>
{% endif %}
{% endfor %}

</div>
<a class="action secondary" href="#experiments">Back to Experiments ↑</a>
</div>
{% endif %}
{% endfor %}

<div class="footer">
<h2 style="color:white;border:none;">Gopal Aggarwal</h2>
<p>Backend Development · UPES Dehradun</p>
<p>SAP ID: 590018885</p>
<a href="{{ repo }}">GitHub Repository</a>
&nbsp; | &nbsp;
<a href="#top">Back to Top ↑</a>
</div>

</div>
