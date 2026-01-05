const audio = document.getElementById("audio");
const startOverlay = document.getElementById("start-overlay");
const textLayer = document.getElementById("text-layer");
const starsContainer = document.getElementById("stars");

/* 🌟 ESTRELLAS */
function createStars() {
    starsContainer.innerHTML = "";
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");
        star.className = "star";

        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 5}s`;

        starsContainer.appendChild(star);
    }
}
createStars();

/* 💕 FRASES */
const frasesAmor = [
  "Te quiero",
  "Te quiero mucho",
  "Te pienso",
  "Me gustas",
  "Me gustas mucho",
  "Siempre tú",
  "Contigo",
  "Contigo todo",
  "Me haces sonreír",
  "Me haces sentir bien",
  "Me haces sentir en calma",
  "Me gusta tenerte aquí",
  "Me gusta cuando estás",
  "Me gusta escucharte",
  "Pensar en ti",
  "Eres mi lugar seguro",
  "Eres mi paz",
  "Me haces falta",
  "Me gusta coincidir contigo",
  "Me gusta estar contigo",
  "Me gustas más de lo que digo",
  "Me gustas más de lo que imaginas",
  "Siempre pienso en ti",
  "Me haces sentir bonito",
  "Aquí contigo",
  "Solo tú",
  "Tú y yo",
  "Me quedo contigo"
];

let intervaloPrevia;
let intervaloPost;

/* 🌙 MENSAJES FLOTANTES */
function mostrarMensajeFlotante() {
    const el = document.createElement("div");
    el.className = "floating-text";
    el.textContent = frasesAmor[Math.floor(Math.random() * frasesAmor.length)];

    const x = Math.random() * 80 + 10;
    const y = Math.random() * 60 + 20;

    el.style.left = `${x}%`;
    el.style.top = `${y}%`;

    const driftX = (Math.random() * 60 - 30) + "px";
    const driftY = (-20 - Math.random() * 60) + "px";

    el.style.setProperty("--drift-x", driftX);
    el.style.setProperty("--drift-y", driftY);
    el.style.animationDuration = "9000ms";

    textLayer.appendChild(el);
    setTimeout(() => el.remove(), 9000);
}

/* ▶️ PREVIO */
function iniciarPrevio() {
    intervaloPrevia = setInterval(mostrarMensajeFlotante, 1200);
}
iniciarPrevio();

function detenerPrevio() {
    clearInterval(intervaloPrevia);
}

/* 🌌 DURANTE LA CANCIÓN */
function iniciarMensajesPost() {
    intervaloPost = setInterval(mostrarMensajeFlotante, 3000);
}

function detenerMensajesPost() {
    clearInterval(intervaloPost);
}

/* 🌑 FINAL */
function mostrarFinal() {
    detenerMensajesPost();

    const fondo = document.createElement("div");
    fondo.className = "final-overlay";

    const mensaje = document.createElement("div");
    mensaje.className = "final-text";
    mensaje.textContent = "Te quiero, mi niña";

    fondo.appendChild(mensaje);
    document.body.appendChild(fondo);

    fondo.addEventListener("click", reiniciarTodo);
}

/* 🔄 REINICIO */
function reiniciarTodo() {
    audio.pause();
    audio.currentTime = 0;

    document.querySelectorAll(".final-overlay").forEach(el => el.remove());
    textLayer.innerHTML = "";

    startOverlay.style.display = "flex";
    startOverlay.classList.remove("fade-out");

    createStars();
    iniciarPrevio();
}

/* ▶️ CLICK INICIO */
startOverlay.addEventListener("click", async () => {
    detenerPrevio();
    startOverlay.classList.add("fade-out");

    await new Promise(resolve => setTimeout(resolve, 2000));

    startOverlay.style.display = "none";
    audio.play();

    iniciarHistoria();          // 👈 TU FUNCIÓN VA APARTE
    iniciarMensajesPost();
});

/* 🎵 FIN DE CANCIÓN */
audio.addEventListener("ended", mostrarFinal);
async function iniciarHistoria() {
    await mostrarTextoCentral(
        "¿Sabes?\n\nLlevaba rato queriendo dedicarte otra canción, y al igual que la pasada",
        15000
    );

    await mostrarTextoCentral(
        "pero quería que tuviera algo más.\n\nLa anterior fue la serie, la primerita fue la paginita…",
        9000
    );

     await mostrarTextoCentral(
        "y esta también tenía que ser especial.",
        9000
    );

    await mostrarTextoCentral(
        "¿Sabes, mi niña?\n\nCreo que esta cancioncita describe muy bien cómo me siento por ti.",
        6500
    );

    await mostrarTextoCentral(
        "Tú…\n\nToda tú tienes algo que hasta el día de hoy no logro entender qué es,\npero cada vez que pienso en ello me vuelve completamente loco.",
        8000
    );

    await mostrarTextoCentral(
        "Hay tanto de ti que me gusta, que me encanta,\nque todo eso hace que me dé muchísimo miedo perderte.",
        6500
    );

    await mostrarTextoCentral(
        "Me gustas.\n\nMe gustas mucho,\ncomo no te das una idea.",
        6000
    );

    await mostrarTextoCentral(
        "Tanto, que cuando te fuiste no dejé de pensar en ti.\n\nQuería con todo mi corazón que volvieras,\npero no sabía cómo lograrlo.",
        8000
    );

    await mostrarTextoCentral(
        "Y gracias a la vida estás aquí.\n\nDecidiste estarlo,\ny ahora aprecio cada momento contigo aún más de lo que ya lo hacía.",
        8000
    );

    await mostrarTextoCentral(
        "Adoro tenerte aquí.",
        4500
    );

    await mostrarTextoCentral(
        "Adoro tu carita,\ntus ojitos,\ntu cabello tan hermoso.",
        6000
    );

    await mostrarTextoCentral(
        "Adoro cómo se hace tu boquita cuando guiñas\ny sacas tu lengüita tan bonita.",
        6500
    );

    await mostrarTextoCentral(
        "Adoro cómo te miras cuando sonríes en fotitos.",
        5500
    );

    await mostrarTextoCentral(
        "Adoro tu voz,\nadoro cuando me mandas besitos.",
        5500
    );

    await mostrarTextoCentral(
        "Adoro cómo te quedan todos y cada uno de tus vestidos,\ny todos y cada uno de tus outfits.",
        6500
    );

    await mostrarTextoCentral(
        "Adoro escucharte todo el día,\ncomo me mandas y mandas audios.",
        5500
    );

    await mostrarTextoCentral(
        "Me gustas como no te das una idea,\ny muero por ofrecerte mi vida entera, de todo corazón.\n\nEspero estar a tu medida.",
        8000
    );

    await mostrarTextoCentral(
        "Me gustas, Helenita.\n\nMe gustas como no te das una idea, mi amor.",
        6500
    );

    await mostrarTextoCentral(
        "Espero que todo esto te haga sentir feliz,\nasí como tú logras hacerme sentir a mí.",
        6500
    );

    await mostrarTextoCentral(
        "Entonces dime, mi niña…",
        12000
    );

     await mostrarTextoCentral(
        "¿te sientes bien gustándome tanto?",
        20000
    );
}

/* ✍️ TEXTO CENTRAL */
function mostrarTextoCentral(texto, duracion = 6000) {
    return new Promise(resolve => {
        const el = document.createElement("div");
        el.className = "central-text";
        el.textContent = texto;

        textLayer.appendChild(el);

        setTimeout(() => {
            el.remove();
            resolve();
        }, duracion);
    });
}