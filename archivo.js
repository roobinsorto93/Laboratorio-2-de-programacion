// ===============================
// FUNCIONES REUTILIZABLES PRO
// ===============================

// Cambiar texto
function cambiarTexto(idElemento, texto) {
    document.getElementById(idElemento).textContent = texto;
}

// Cambiar fondo con transición
function cambiarFondo(color) {
    document.body.style.transition = "background 0.6s ease";
    document.body.style.background = color;
}

// Alternar clase
function toggleClase(elementos, clase) {
    elementos.forEach(el => el.classList.toggle(clase));
}

// Efecto flash visual
function efectoFlash() {
    document.body.style.opacity = "0.85";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 150);
}

// ===============================
// SALUDO INTERACTIVO
// ===============================

document.getElementById("btnSaludar").addEventListener("click", () => {
    let nombre = document.getElementById("nombre").value.trim();
    if (nombre === "") nombre = "visitante";

    cambiarTexto("salida", `✨ Bienvenido ${nombre} 👋`);
    efectoFlash();
});

// ===============================
// BOTÓN PRO MULTICOLOR
// ===============================

const colores = [
    "linear-gradient(135deg,#ff9a9e,#fad0c4)",
    "linear-gradient(135deg,#a18cd1,#fbc2eb)",
    "linear-gradient(135deg,#f6d365,#fda085)",
    "linear-gradient(135deg,#84fab0,#8fd3f4)",
    "linear-gradient(135deg,#667eea,#764ba2)",
    "linear-gradient(135deg,#ff758c,#ff7eb3)"
];

let indiceColor = 0;
let contadorClicks = 0;

document.getElementById("btnColor").addEventListener("click", () => {
    cambiarFondo(colores[indiceColor]);
    efectoFlash();

    indiceColor = (indiceColor + 1) % colores.length;

    contadorClicks++;
    cambiarTexto("titulo", `🚀 Laboratorio JS Interactivo (${contadorClicks} cambios)`);
});

// ===============================
// TARJETAS ANIMADAS
// ===============================

document.getElementById("activar").addEventListener("click", () => {
    const tarjetas = document.querySelectorAll(".card");
    toggleClase(tarjetas, "activa");

    tarjetas.forEach((card, index) => {
        card.style.transition = "all 0.5s ease";
        card.style.transform = `translateY(${index % 2 === 0 ? "-10px" : "10px"}) scale(1.05)`;
        setTimeout(() => {
            card.style.transform = "";
        }, 500);
    });
});

// ===============================
// SELECT TEMA MEJORADO
// ===============================

document.getElementById("tema").addEventListener("change", function () {
    if (this.value === "oscuro") {
        cambiarFondo("#111");
        document.body.style.color = "white";
    } 
    else if (this.value === "claro") {
        cambiarFondo("linear-gradient(135deg,#667eea,#764ba2)");
        document.body.style.color = "white";
    }
});

// ===============================
// querySelector (detalle visual)
// ===============================

document.querySelector(".descripcion").style.fontStyle = "italic";
document.querySelector(".descripcion").style.opacity = "0.9";

// ===============================
// EFECTO AUTOMÁTICO EN TARJETAS
// ===============================

setInterval(() => {
    const tarjetas = document.querySelectorAll(".card");
    tarjetas.forEach(card => {
        card.classList.toggle("activa");
    });
}, 4000);