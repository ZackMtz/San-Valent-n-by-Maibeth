const btnMusica = document.getElementById("btn-musica");
const musica = document.getElementById("musica");

btnMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        btnMusica.textContent = "⏸ Pausar canción";
    } else {
        musica.pause();
        btnMusica.textContent = "▶ Reproducir canción";
    }
});


