// CONFIGURACIÓN PERSONALIZADA
const nombre = "Yuyu"; // <-- CAMBIE EL NOMBRE AQUÍ

// Elementos
const btnAbrir = document.getElementById("btnAbrir");
const inicio = document.getElementById("inicio");
const contenido = document.getElementById("contenido");
const cuenta = document.getElementById("cuenta");
const mensaje = document.querySelector(".mensaje");
const titulo = document.getElementById("titulo");
const fraseTexto = document.getElementById("frase");
const musica = document.getElementById("musica");


// Canvas
const canvas = document.getElementById("fuegos");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

// Frases
const frases = [
    "Que este nuevo año esté lleno de salud",
    "Gracias por estar siempre",
    "Que todos tus sueños se hagan realidad",
    "Este año será increíble",
    "Lo mejor apenas comienza",
    "Te amo chapaarra",
    "Te amoooo muchoooooo Yuyu <3",
    "No me voy a rendir y voy a volver a buscarte",
    "Si ves esto escapate de tu casita un rato JASJAJS",
    "Si te escapas responde con esta palabra: PEDRO ",
    "Feliz año nuevoooo, te amoo"
];

let iFrase = 0;

// BOTÓN ABRIR
btnAbrir.addEventListener("click", () => {
    inicio.style.display = "none";
    contenido.style.display = "block";
    musica.play();
    cuentaRegresiva(3);
});

// CUENTA REGRESIVA
function cuentaRegresiva(n) {
    if (n > 0) {
        cuenta.textContent = n;
        setTimeout(() => cuentaRegresiva(n - 1), 1000);
    } else {
        cuenta.textContent = "";
        iniciarCelebracion();
    }
}

// CELEBRACIÓN
function iniciarCelebracion() {
    mensaje.style.display = "block";
    titulo.textContent = `¡Feliz Año Nuevo, ${nombre}!`;
    iniciarFuegos();
    cambiarFrases();
}

// FRASES
function cambiarFrases() {
    fraseTexto.textContent = frases[iFrase];
    iFrase = (iFrase + 1) % frases.length;
    setTimeout(cambiarFrases, 3000);
}


// EFECTOS AVANZADOS
let particulas = [];

function iniciarFuegos() {
    setInterval(explosion, 700);
    animar();
}

function explosion() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 100; i++) {
        particulas.push({
            x,
            y,
            dx: (Math.random() - 0.5) * 6,
            dy: (Math.random() - 0.5) * 6,
            vida: 120,
            size: Math.random() * 3 + 1,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`
        });
    }
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particulas.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;
        p.vida--;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.vida <= 0) particulas.splice(i, 1);
    });

    requestAnimationFrame(animar);
}
