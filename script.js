const tools = [
  "ChatGPT (text)",
  "Claude",
  "Gemini",
  "Midjourney (images)",
  "Perplexity (search)",
  "Synthesia (video)",
  "Zapier (automation)",
];

const sceneDuration = 10000;
const start = performance.now();

const frame = document.querySelector(".frame");
const scene = document.getElementById("scene");
const toolsLayer = document.getElementById("tools");
const finalCopy = document.getElementById("final-copy");
const aiTitle = document.getElementById("ai-title");
const particleCanvas = document.getElementById("particles");
const pctx = particleCanvas.getContext("2d");
const linkLayer = document.getElementById("link-layer");

linkLayer.innerHTML = `
  <defs>
    <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="rgba(128, 210, 255, 0.1)" />
      <stop offset="50%" stop-color="rgba(145, 129, 255, 0.6)" />
      <stop offset="100%" stop-color="rgba(128, 210, 255, 0.1)" />
    </linearGradient>
  </defs>
`;

const linkNodes = tools.map(() => {
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", "50");
  line.setAttribute("y1", "50");
  line.setAttribute("x2", "50");
  line.setAttribute("y2", "50");
  linkLayer.appendChild(line);
  return line;
});

const toolNodes = tools.map((label, index) => {
  const node = document.createElement("span");
  node.className = "tool";
  node.textContent = label;
  node.dataset.index = index;
  toolsLayer.appendChild(node);

  setTimeout(() => node.style.setProperty("--enter", "1"), 220 + index * 180);
  return node;
});

const particles = Array.from({ length: 120 }, () => ({
  x: Math.random(),
  y: Math.random(),
  z: Math.random() * 0.9 + 0.1,
  size: Math.random() * 2.1 + 0.5,
  speed: Math.random() * 0.00016 + 0.00004,
  drift: (Math.random() - 0.5) * 0.00008,
}));

function drawParticles(t) {
  const { width, height } = particleCanvas;
  pctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    p.y += p.speed;
    p.x += Math.sin(t * 0.0002 + p.y * 14) * p.drift;
    if (p.y > 1.05) {
      p.y = -0.05;
      p.x = Math.random();
    }

    const x = p.x * width;
    const y = p.y * height;
    const glow = (1 - p.z) * 0.8 + 0.2;
    const r = p.size * (2 - p.z);

    const grad = pctx.createRadialGradient(x, y, 0, x, y, r * 8);
    grad.addColorStop(0, `rgba(176, 228, 255, ${0.78 * glow})`);
    grad.addColorStop(1, "rgba(122, 178, 255, 0)");

    pctx.fillStyle = grad;
    pctx.beginPath();
    pctx.arc(x, y, r * 5, 0, Math.PI * 2);
    pctx.fill();
  });
}

let flashed = false;
let copyShown = false;

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function animate(now) {
  const elapsed = (now - start) % sceneDuration;
  const progress = elapsed / sceneDuration;

  const orbitRadiusX = window.innerWidth * 0.19;
  const orbitRadiusY = window.innerHeight * 0.13;
  const orbitTilt = Math.sin(elapsed * 0.00038) * 18;

  toolNodes.forEach((node, i) => {
    const baseAngle = (i / toolNodes.length) * Math.PI * 2;
    const orbitAngle = baseAngle + elapsed * 0.00056;
    const depth = Math.sin(orbitAngle * 1.2) * 110;

    const x = Math.cos(orbitAngle) * orbitRadiusX;
    const y = Math.sin(orbitAngle) * orbitRadiusY;
    const z = depth;

    const spin = Math.sin(elapsed * 0.001 + i * 0.7) * 14;
    node.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${spin}deg) rotateX(${orbitTilt}deg)`;

    const depthAlpha = (z + 140) / 280;
    node.style.opacity = `${0.45 + depthAlpha * 0.55}`;
    node.style.filter = `blur(${(1 - depthAlpha) * 1.3}px) drop-shadow(0 0 8px rgba(113,172,255,.8))`;

    const xPercent = 50 + (x / window.innerWidth) * 100;
    const yPercent = 50 + (y / window.innerHeight) * 100;

    const line = linkNodes[i];
    line.setAttribute("x1", "50");
    line.setAttribute("y1", "50");
    line.setAttribute("x2", xPercent.toFixed(3));
    line.setAttribute("y2", yPercent.toFixed(3));
    line.style.opacity = (0.2 + depthAlpha * 0.7).toFixed(2);
  });

  const pulse = easeInOutCubic((Math.sin(elapsed * 0.0014) + 1) / 2);
  aiTitle.style.textShadow = `0 0 ${24 + pulse * 16}px rgba(78,169,255,0.58), 0 0 ${50 + pulse * 22}px rgba(111,109,255,0.56)`;

  if (!flashed && progress > 0.61) {
    frame.classList.add("flash");
    setTimeout(() => frame.classList.remove("flash"), 700);
    flashed = true;
  }

  if (!copyShown && progress > 0.64) {
    finalCopy.classList.add("show");
    copyShown = true;
  }

  if (progress < 0.1) {
    flashed = false;
    copyShown = false;
    finalCopy.classList.remove("show");
  }

  if (progress > 0.68) {
    const zoom = 1 + (progress - 0.68) * 0.12;
    scene.style.transform = `scale(${zoom}) translateY(${-(progress - 0.68) * 1.8}%)`;
  } else {
    scene.style.transform = "";
  }

  if (progress > 0.4 && progress < 0.48) {
    const g = Math.sin(progress * 240) * 0.55;
    aiTitle.style.transform = `skewX(${g}deg)`;
  } else {
    aiTitle.style.transform = "";
  }

  drawParticles(now);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
