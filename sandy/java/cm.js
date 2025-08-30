// script.js
const container = document.getElementById("container");

const texts = [
  "Te Amo 💖",
  "My Love 🌹",
  "Eres mi paz 🕊",
  "Amor sin fronteras 🌍",
  "Tu sonrisa me salva 😊",
  "Contigo todo es posible 💫",
  "Mi corazón te elige cada día ❤",
  "Love beyond color 🌈",
  "Mi cielo 🌤",
  "You and me, always 👫"
];

function createWord() {
  const word = document.createElement("div");
  word.className = "word";
  word.innerText = texts[Math.floor(Math.random() * texts.length)];
  word.style.left = Math.random() * window.innerWidth + "px";
  word.style.animationDuration = (Math.random() * 3 + 2) + "s";
  container.appendChild(word);

  setTimeout(() => {
    container.removeChild(word);
  }, 5000);
}

// setTimeout(() => {
//   const msg = document.getElementById("dedicatoria");
//   if (msg) msg.remove();
// }, 6000);

setInterval(createWord, 100);