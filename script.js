// Referencias a los botones
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");

// ===== CORAZONES CAYENDO =====
function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerText = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

setInterval(crearCorazon, 300);

// ===== BOTÓN NO (crece y se mueve) =====
let tamañoNo = 1;

btnNo.addEventListener("click", () => {
    tamañoNo += 0.2;
    const moverX = Math.random() * 60 - 30;
    const moverY = Math.random() * 30 - 15;

    btnNo.style.transform = `scale(${tamañoNo}) translate(${moverX}px, ${moverY}px)`;
});

// ===== BOTÓN SÍ (ir a otra página) =====
btnSi.addEventListener("click", () => {
    window.location.href = "amor.html";
});


function explotarCorazones() {
    for (let i = 0; i < 30; i++) {
        const corazon = document.createElement("div");
        corazon.classList.add("explosion");
        corazon.innerText = "❤️";

        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.top = Math.random() * 100 + "vh";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 1000);
    }
}

/* Explosión automática al cargar la página */
window.addEventListener("load", explotarCorazones);
