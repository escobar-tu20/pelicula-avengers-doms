
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuBtn.textContent =
        nav.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// CUENTA REGRESIVA
const estreno = new Date("2026-12-18T00:00:00-05:00").getTime();

function actualizarCuenta() {
    const ahora = Date.now();
    const diferencia = estreno - ahora;

    if (diferencia <= 0) {
        document.getElementById("countdown").innerHTML =
            "<h2>¡DOOMSDAY HA LLEGADO!</h2>";
        return;
    }

    const dias = Math.floor(diferencia / 86400000);
    const horas = Math.floor((diferencia % 86400000) / 3600000);
    const minutos = Math.floor((diferencia % 3600000) / 60000);
    const segundos = Math.floor((diferencia % 60000) / 1000);

    document.getElementById("days").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(segundos).padStart(2, "0");
}

actualizarCuenta();
setInterval(actualizarCuenta, 1000);

// ANIMACIONES AL DESPLAZARSE
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(
    ".story-grid, .character, .doom-content, .video-container"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

const style = document.createElement("style");

style.textContent = `
.reveal {
    opacity: 0;
    transform: translateY(25px);
    transition: .8s ease;
}
.reveal.show {
    opacity: 1;
    transform: translateY(0);
}
`;

document.head.appendChild(style);
