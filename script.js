/* ==========================
   PARTICLES
========================== */

particlesJS("particles-js", {
    particles: {
        number: {
            value: 160,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 1,
            random: true
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: false
        },

        move: {
            enable: true,
            speed: 1,
            random: true,
            out_mode: "out"
        }
    },

    interactivity: {
        detect_on: "canvas",

        events: {
            onhover: {
                enable: true,
                mode: "bubble"
            },

            onclick: {
                enable: true,
                mode: "repulse"
            },

            resize: true
        },

        modes: {
            bubble: {
                distance: 250,
                size: 8,
                duration: 2,
                opacity: 1,
                speed: 3
            },

            repulse: {
                distance: 300,
                duration: 0.4
            }
        }
    },

    retina_detect: true
});


/* ==========================
   ZOOM CON SCROLL
========================== */

const asteroidContainer =
    document.querySelector(".asteroid-container");

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    let scaleValue =
        1 + scrollPosition / 1000;

    scaleValue =
        Math.max(
            0.6,
            Math.min(scaleValue, 8)
        );

    asteroidContainer.style.transform =
        `translate(-50%, -50%) scale(${scaleValue})`;

});

/* ==========================
   ZOOM TEXTO1
========================== */


const firstText = document.querySelector(".first-text");

window.addEventListener("scroll", () => {

    const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        window.scrollY / maxScroll;

    const textScale =
        1 - (progress * 0.8);

    const opacity =
        1 - (progress * 1.2);

    firstText.style.transform =
        `translateX(-50%) scale(${textScale})`;

    firstText.style.opacity =
        Math.max(0, opacity);

});

/* ==========================
   BTN COMENZAR VIAJE
========================== */


// Contenedor del botón
const startButton =
    document.querySelector(".start-journey");

// Botón
const startBtn =
    document.querySelector("#startJourney");

// Volcán
const volcano =
    document.querySelector(".volcano");


/* ==========================
   Mostrar botón al final
========================== */

window.addEventListener("scroll", () => {

    const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        window.scrollY / maxScroll;

    if (progress > 0.9) {
        startButton.classList.add("visible");
    } else {
        startButton.classList.remove("visible");
    }

});


/* ==========================
   Click en comenzar viaje
========================== */

startBtn.addEventListener("click", () => {

    // Ocultar el bloque completo
    startButton.classList.remove("visible");

    // Mostrar volcán
    volcano.classList.add("show");

});