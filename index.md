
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
