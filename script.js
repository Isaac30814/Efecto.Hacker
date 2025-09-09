// Canvas hacker
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

// Texto en cascada
const letters = ["Te Amo", "My Love", "Te Amo", "My Love", "💕","💞"];

const fontSize = 24;
const columns = canvas.width / (fontSize * 2);

const drops = [];
for (let x = 0; x < columns; x++) {
  drops[x] = 1;
}

function draw() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff66cc";
  ctx.font = fontSize + "px Courier New";

  for (let i = 0; i < drops.length; i++) {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize * 2, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(draw, 60);

window.addEventListener("resize", () => {
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
});

// --- Carta con animación ---
const carta = document.getElementById("carta");
const btn = document.getElementById("toggleBtn");

let abierta = false;

btn.addEventListener("click", () => {
  abierta = !abierta;
  if (abierta) {
    carta.classList.add("show");
    btn.textContent = "Cerrar Carta";
  } else {
    carta.classList.remove("show");
    btn.textContent = "Abrir Carta";
  }
});
