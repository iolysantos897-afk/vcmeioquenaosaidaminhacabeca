function abrirCarta() {
    document.getElementById("inicio").style.display = "none";

    const conteudo = document.getElementById("conteudo");
    conteudo.classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("carta").classList.add("ativa");
    }, 300);
}

// ⏳ contador
const inicio = new Date("2025-07-27");

function atualizarTempo() {
    const agora = new Date();
    const diff = agora - inicio;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("contador").innerText =
        "Estamos juntas há " + dias + " dias 💙";
}

setInterval(atualizarTempo, 1000);

// ✨ estrelas caindo
const canvas = document.getElementById("estrelas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let estrelas = [];

for (let i = 0; i < 100; i++) {
    estrelas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 1 + 0.5
    });
}

function desenharEstrelas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    estrelas.forEach(e => {
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.fill();

        e.y += e.speed;

        if (e.y > canvas.height) {
            e.y = 0;
            e.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(desenharEstrelas);
}

desenharEstrelas();