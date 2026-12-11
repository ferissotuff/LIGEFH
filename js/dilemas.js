console.log ("Java Script esta funcionando");

const preguntas = [
    "¿La desigualdad de género es algo natural del ser humano o una construcción social que se ha desarrollado a través de los años?",

    "Si todas las personas nacen con los mismos derechos, ¿por qué las sociedades han establecido diferencias en las oportunidades que reciben?",

    "¿Realmente somos libres de elegir cómo queremos vivir o nuestras decisiones están condicionadas por los estereotipos que aprendemos desde la infancia?",

    "Si una sociedad reconoce legalmente la igualdad, pero mantiene costumbres discriminatorias, ¿puede considerarse verdaderamente justa?",

    "¿Es posible alcanzar una igualdad de género real sin transformar las formas en que las personas han sido educadas de generación en generación?",

    "¿En qué medida una persona es responsable de reproducir una desigualdad que aprendió desde pequeña sin cuestionarla?"
];

const textoPregunta = document.getElementById("texto-pregunta");
const numeroPregunta = document.getElementById("numero-pregunta");
const contadorPregunta = document.getElementById("contador-pregunta");
const barraProgreso = document.getElementById("barra-progreso");
const respuestaEstudiante = document.getElementById("respuesta-estudiante");
const botonSiguiente = document.getElementById("siguiente-pregunta");
const botonAnterior = document.getElementById("pregunta-anterior");
const contenedorDilema = document.querySelector(".contenedor-dilema");
const finalizacionDilemas = document.getElementById ("finalizacion-dilemas");

let preguntaActual = 0;

const respuestas = new Array(preguntas.length).fill("");


function mostrarPregunta() {

    botonAnterior.hidden = preguntaActual=== 0;
    textoPregunta.textContent = preguntas[preguntaActual];

    numeroPregunta.textContent =
  `PREGUNTA ${String(preguntaActual + 1).padStart(2, "0")}`;

    contadorPregunta.textContent =
`${String(preguntaActual + 1).padStart(2, "0")} / 06`;

    barraProgreso.style.width =
    `${((preguntaActual + 1) / preguntas.length) * 100}%`;

    respuestaEstudiante.value = respuestas[preguntaActual];

    botonSiguiente.textContent =
        preguntaActual === preguntas.length - 1
            ? "Finalizar"
            : "Siguiente pregunta";
}


respuestaEstudiante.addEventListener("input", function () {

    respuestas[preguntaActual] = respuestaEstudiante.value;

});


botonSiguiente.addEventListener("click", function () {

    respuestas[preguntaActual] = respuestaEstudiante.value;

    if (respuestas[preguntaActual].trim() === "") {
        alert("Escribe tu respuesta antes de continuar.");
        return;
    }

    if (preguntaActual < preguntas.length - 1) {

        preguntaActual++;
        mostrarPregunta();

    } else {
    localStorage.setItem("dilemas01",
    JSON.stringify({
        preguntas: preguntas,
        respuestas: respuestas,
        fecha:new
        Date().toISOString(),
        evaluacion: null
    }));
    // Recuperar el código anónimo
let codigoAnonimo = localStorage.getItem("codigoAnonimo");

if (!codigoAnonimo) {
    codigoAnonimo = "LIG-" + Date.now() + "-" +
        Math.random().toString(36).slice(2, 7);

    localStorage.setItem("codigoAnonimo", codigoAnonimo);
}

// Crear ID único del intento
const idIntento = "DIL-" + Date.now() + "-" +
    Math.random().toString(36).slice(2, 7);

const fechaHora = new Date().toISOString();

// Preparar las respuestas 
const datosEnvio = {
    idIntento: idIntento,
    codigoAnonimo: codigoAnonimo,
    fechaHora: fechaHora,
    tipoActividad: "Dilemas Éticos",
    puntuacionEvaluacion: "",
    totalPreguntas: "",
    preguntas: preguntas,
    dilemas: respuestas,
    sepcPromedio: "",
    estadoEvaluacion: "Pendiente"
};

// Enviar respuestas
fetch("https://script.google.com/macros/s/AKfycbzFUmwkB5AzA5igLKUeppzFKkuMjL1ruaxT6Z1yq4b4Xbp11xopJ51Q4fGXtSilwcYtiA/exec", {
    method: "POST",
    mode: "no-cors",
    headers: {
        "Content-Type": "text/plain"
    },
    body: JSON.stringify(datosEnvio)
})
.then(() => {

    function consultarResultado(intentosRestantes) {

        const consulta = document.createElement("script");

        window.resultadoLIGEFH = function(resultado) {

            consulta.remove();
            delete window.resultadoLIGEFH;

            if (
                resultado.encontrado &&
                resultado.estado === "Completada" &&
                Array.isArray(resultado.evaluaciones) &&
                resultado.evaluaciones.length === 6
            ) {

                const datosGuardados = JSON.parse(
                    localStorage.getItem("dilemas01")
                );

                datosGuardados.evaluaciones = resultado.evaluaciones;
                datosGuardados.sepcPromedio = resultado.puntuacion;

                localStorage.setItem(
                    "dilemas01",
                    JSON.stringify(datosGuardados)
                );

                console.log("Evaluaciones SEPC recuperadas correctamente.");

                return;
            }

            if (
                resultado.estado &&
                resultado.estado.startsWith("Error IA:")
            ) {
                console.error("Error en evaluación:", resultado.estado);
                return;
            }

            if (intentosRestantes > 0) {
                setTimeout(() => {
                    consultarResultado(intentosRestantes - 1);
                }, 3000);
            } else {
                console.error("Se agotó el tiempo de espera de las evaluaciones.");
            }
        };

        consulta.onerror = function() {

            consulta.remove();
            delete window.resultadoLIGEFH;

            if (intentosRestantes > 0) {
                setTimeout(() => {
                    consultarResultado(intentosRestantes - 1);
                }, 3000);
            } else {
                console.error("No se pudieron consultar los resultados SEPC.");
            }
        };

        consulta.src =
            "https://script.google.com/macros/s/AKfycbzFUmwkB5AzA5igLKUeppzFKkuMjL1ruaxT6Z1yq4b4Xbp11xopJ51Q4fGXtSilwcYtiA/exec?idIntento=" +
            encodeURIComponent(idIntento) +
            "&callback=resultadoLIGEFH&t=" + Date.now();

        document.body.appendChild(consulta);
    }

    setTimeout(() => {
        consultarResultado(30);
    }, 3000);

})
.catch(error => {
    console.error("Error al enviar respuestas:", error);
});
        contenedorDilema.hidden = true;
        finalizacionDilemas.hidden = false;
    }

});

botonAnterior.addEventListener("click", function () {
if (preguntaActual > 0) {

        preguntaActual--;
        mostrarPregunta();
    }
});

mostrarPregunta();