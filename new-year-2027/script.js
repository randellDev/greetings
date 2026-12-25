import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// ---------- 3D floating particle atmosphere ----------
const sceneHost = document.querySelector("#three-scene");
let renderer, scene, camera, stars;

try {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 100);
  camera.position.z = 7;

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);

  sceneHost.appendChild(renderer.domElement);

  const count = innerWidth < 650 ? 450 : 900;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 17;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 9;
    sizes[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xe8c77e,
    size: 0.025,
    transparent: true,
    opacity: 0.72,
    sizeAttenuation: true,
  });

  stars = new THREE.Points(geometry, material);
  scene.add(stars);

  const animate3D = () => {
    requestAnimationFrame(animate3D);
    stars.rotation.y += 0.00035;
    stars.rotation.x = Math.sin(Date.now() * 0.00015) * 0.035;
    renderer.render(scene, camera);
  };

  animate3D();
} catch (error) {
  console.warn("3D background could not start; the greeting and fireworks will still work.", error);
}

addEventListener("resize", () => {
  if (!renderer || !camera) return;

  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
});

// ---------- Canvas fireworks ----------
const canvas = document.querySelector("#fireworks");
const ctx = canvas.getContext("2d");

let width = 0,
  height = 0,
  particles = [],
  lastLaunch = 0;

const colors = ["#ffe6a6", "#f5c66d", "#ffffff", "#d8b5ff", "#9fdcff", "#ffb7c5"];

function resizeCanvas() {
  const dpr = Math.min(devicePixelRatio || 1, 2);

  width = innerWidth;
  height = innerHeight;

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);

  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function burst(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  const amount = innerWidth < 650 ? 48 : 76;

  for (let i = 0; i < amount; i++) {
    const angle = (Math.PI * 2 * i) / amount + Math.random() * 0.08;
    const speed = 1.1 + Math.random() * 3.3;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 30,
      maxLife: 85,
      color,
      size: 1 + Math.random() * 1.7,
    });
  }
}

function launchRandom() {
  burst(width * (0.14 + Math.random() * 0.72), height * (0.12 + Math.random() * 0.43));
}

function animateFireworks(time) {
  requestAnimationFrame(animateFireworks);

  ctx.clearRect(0, 0, width, height);

  if (time - lastLaunch > (innerWidth < 650 ? 1150 : 850)) {
    launchRandom();
    lastLaunch = time;
  }

  particles = particles.filter((p) => p.life > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.vx *= 0.992;
    p.vy *= 0.992;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

resizeCanvas();
addEventListener("resize", resizeCanvas);
requestAnimationFrame(animateFireworks);

// A few opening bursts so the first seconds feel celebratory.
setTimeout(() => burst(width * 0.25, height * 0.28), 450);
setTimeout(() => burst(width * 0.76, height * 0.22), 1050);
setTimeout(() => burst(width * 0.5, height * 0.16), 1750);

// ---------- Surprise message ----------
const button = document.querySelector("#surprise-button");
const message = document.querySelector("#hidden-message");

button.addEventListener("click", () => {
  const opening = message.hidden;

  message.hidden = !opening;
  button.setAttribute("aria-expanded", String(opening));

  button.innerHTML = opening
    ? 'CLOSE MESSAGE <span aria-hidden="true">−</span>'
    : 'OPEN YOUR NEW YEAR WISH <span aria-hidden="true">↗</span>';

  if (opening) {
    message.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});

/* =================================
   AUTOMATIC PHOTO SLIDESHOW
================================= */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

const slideDuration = 3500;

// Change photo every 3.5 seconds
if (slides.length > 1) {
  setInterval(() => {
    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
  }, slideDuration);
}
