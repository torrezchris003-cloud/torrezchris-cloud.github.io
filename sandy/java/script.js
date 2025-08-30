function playSong(songId) {
  const audio = document.getElementById('audio-player');
  let songSrc = '';

  switch (songId) {
    case 'yellow':
      songSrc = 'audio/yellow.mp3';
      break;
    case 'electric':
      songSrc = 'audio/electric.mp3';
      break;
    case 'rose':
      songSrc = 'audio/rose.mp3';
      break;
    case 'breathe':
      songSrc = 'audio/breathe.mp3';
      break;
  }

  audio.src = songSrc;
  audio.style.display = 'block';
  audio.play();
}

function irASeguridad() {
  window.location.href = 'seguridad.html';
}

// Carrusel automático
const carousel = document.querySelector('.carousel');
let scrollAmount = 0;
const slideWidth = 320; // Ajusta según el ancho de tus slides
const scrollInterval = 3000; // Tiempo entre desplazamientos (ms)

setInterval(() => {
  scrollAmount += slideWidth;
  if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
    scrollAmount = 0; // Reinicia al principio
  }
  carousel.scrollTo({
    left: scrollAmount,
    behavior: 'smooth'
  });
}, scrollInterval);
