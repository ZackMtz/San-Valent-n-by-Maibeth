// 💘 Corazones flechados cayendo
function crearCorazonFlechado() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerText = "💘";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = Math.random() * 3 + 2 + "s";
    corazon.style.fontSize = Math.random() * 30 + 24 + "px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

// ❤️ Explosión de corazones
function explotarCorazones() {
    for (let i = 0; i < 30; i++) {
        const corazon = document.createElement("div");
        corazon.classList.add("explosion");
        corazon.innerText = "❤️";

        corazon.style.left = Math.random() * window.innerWidth + "px";
        corazon.style.top = Math.random() * window.innerHeight + "px";
        corazon.style.fontSize = Math.random() * 20 + 24 + "px";

        document.body.appendChild(corazon);

        setTimeout(() => corazon.remove(), 1000);
    }
}

// Al entrar a la página
window.addEventListener("load", () => {
    explotarCorazones();              // explotan una vez
    setInterval(crearCorazonFlechado, 300); // luego caen
});
