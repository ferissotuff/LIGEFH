const preguntas = [
    {
        pregunta: "¿Qué se entiende por desigualdad de género?",
        opciones: [
            "Las diferencias en las edades de las personas.",
            "Las diferencias en oportunidades, responsabilidades y derechos por razones de género.",
            "La diversidad de género.",
            "Las diferencias de opiniones entre las personas."
        ],
        respuestaCorrecta: 1
    },
 {
        pregunta: "¿Qué característica predominó en la organización de numerosas sociedades tradicionales respecto a los roles de género?",
        opciones: [
            "Hombres y mujeres compartían las mismas responsabilidades en todos los ámbitos.",
            "Las mujeres desempeñaban principalmente los trabajos políticos.",
            "Los hombres tenían mayor participación en el trabajo y la política, mientras que las mujeres eran asociadas principalmente con el hogar.",
            "No existían responsabilidades familiares diferenciadas."
        ],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Qué factores contribuyeron a transformar las concepciones tradicionales sobre los roles de género?",
        opciones: [
            "Los avances sociales y el reconocimiento de derechos.",
            "La eliminación de las instituciones educativas.",
            "La disminución de las oportunidades laborales.",
            "Las diferencias económicas entre países."
        ],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Qué estudia la sociología?",
        opciones: [
            "Los planetas.",
            "Los animales y seres vivos.",
            "Matemáticas.",
            "La sociedad y sus cambios."
        ],
        respuestaCorrecta: 3
    },
    {
        pregunta: "¿En qué ámbito enfrentaron históricamente mayores restricciones las mujeres?",
        opciones: [
            "El entrenamiento deportivo.",
            "El acceso a la educación.",
            "Las actividades recreativas únicamente.",
            "La alimentación."
        ],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Qué organización promueve una educación de calidad sin discriminación?",
        opciones: [
            "FIFA.",
            "OIT.",
            "UNESCO.",
            "INEGI."
        ],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Qué se entiende por brecha de género?",
        opciones: [
            "Las diferencias sistemáticas entre mujeres y hombres en el acceso a oportunidades, recursos y condiciones de vida.",
            "Una guerra entre países.",
            "Las diferencias de edad entre grupos sociales.",
            "Una separación entre instituciones escolares."
        ],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Qué organización internacional promueve condiciones de trabajo dignas y estudia las problemáticas del ámbito laboral?",
        opciones: [
            "UNESCO.",
            "INEGI.",
            "ONU Mujeres.",
            "Organización Internacional del Trabajo (OIT)."
        ],
        respuestaCorrecta: 3
    },
    {
        pregunta: "¿Qué puede llegar a afectar las oportunidades en el ámbito laboral de una persona?",
        opciones: [
            "Su color favorito.",
            "Las responsabilidades familiares.",
            "Su gusto musical.",
            "Sus pasatiempos."
        ],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Qué es un estereotipo de género?",
        opciones: [
            "Leyes internacionales.",
            "Diferencias de la edad.",
            "Ideas de cómo deberían comportarse hombres y mujeres.",
            "Actividades escolares."
        ],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Cuál es un ejemplo de un estereotipo masculino?",
        opciones: [
            "Los hombres deben ser fuertes.",
            "Todos deben estudiar.",
            "Respetar las opiniones.",
            "Hacer el aseo en el hogar."
        ],
        respuestaCorrecta: 0
    },
    {
        pregunta: "¿Qué pueden causar los estereotipos de género?",
        opciones: [
            "Más beneficios para todos.",
            "Cambios climáticos.",
            "Ganar más dinero.",
            "Presión y limitaciones personales."
        ],
        respuestaCorrecta: 3
    },
    {
        pregunta: "¿Qué organismo de las Naciones Unidas trabaja por la igualdad de género y el empoderamiento de las mujeres?",
        opciones: [
            "AFA.",
            "ONU Mujeres.",
            "OIT.",
            "UNESCO."
        ],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Qué derecho político fue históricamente negado a las mujeres en numerosos países?",
        opciones: [
            "El derecho a la alimentación.",
            "El derecho a viajar.",
            "El derecho al voto y a participar en la vida política.",
            "El derecho a practicar deportes."
        ],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Qué institución recopila información estadística de México?",
        opciones: [
            "CONCACAF.",
            "FMF.",
            "INEGI.",
            "OIT."
        ],
        respuestaCorrecta: 2
    }
];
let preguntaActual = 0;
let respuestasUsuario = [];
let puntuacion = 0
function mostrarPregunta() {

    const pregunta = preguntas[preguntaActual];

    document.getElementById("contador-preguntas").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    document.getElementById("texto-pregunta").textContent =
        pregunta.pregunta;

        const progreso = ((preguntaActual + 1) / preguntas.length) * 100;

document.querySelector(".progreso-actual").style.width =
    `${progreso}%`;

    const contenedor = document.getElementById("contenedor-opciones");

    contenedor.innerHTML = "";

    pregunta.opciones.forEach((opcion, indice) => {

        const etiqueta = document.createElement("label");
        etiqueta.classList.add("opcion");

        etiqueta.innerHTML = `
            <input type="radio" name="respuesta" value="${indice}">
            <span>${String.fromCharCode(65 + indice)}) ${opcion}</span>
        `;

        contenedor.appendChild(etiqueta);

    });

}
mostrarPregunta();

function preguntaAnterior() {
    if (preguntaActual > 0) {
        preguntaActual--;

        mostrarPregunta();

        const respuestaGuardada = respuestasUsuario[preguntaActual];

        if (respuestaGuardada !== undefined) {
            document.querySelector(
               `input[name="respuesta"][value="${respuestaGuardada}"]`
            ).checked = true;
        }
    }
}

function siguientePregunta() {

    const seleccion = 
    document.querySelector(
        'input[name="respuesta"]:checked'
    );

    if (!seleccion) {
        alert("Selecciona una respuesta antes de continuar.");
        return;
    }

    respuestasUsuario[preguntaActual] = 
    Number(seleccion.value);

    preguntaActual++;

    if (preguntaActual < preguntas.length) {
        mostrarPregunta();
    } else {
        mostrarResultados();
    }

}
function mostrarResultados() {
    puntuacion = 0;

    for (let i = 0; i < preguntas.length; i++) {
        if (respuestasUsuario[i] === preguntas[i].respuestaCorrecta) {
            puntuacion++;
        }
    }

    const porcentaje = Math.round((puntuacion / preguntas.length) * 100);
    localStorage.setItem("evaluacion01",JSON.stringify({
        puntuacion: puntuacion,
        totalPreguntas: preguntas.length,
        porcentaje: porcentaje,
        respuestas: respuestasUsuario,
        fecha: new Date().toISOString()
    }));

    localStorage.setItem("preguntas01",JSON.stringify(preguntas));
    // ID anónimo del participante
let codigoAnonimo = localStorage.getItem("codigoAnonimo");

if (!codigoAnonimo) {
    codigoAnonimo = "LIG-" + Date.now() + "-" +
        Math.random().toString(36).slice(2, 7);

    localStorage.setItem("codigoAnonimo", codigoAnonimo);
}

// ID único del intento
const idIntento = "EVAL-" + Date.now() + "-" +
    Math.random().toString(36).slice(2, 7);

const fechaHora = new Date().toISOString();

// Datos que enviaremos
const datosEnvio = {
    idIntento: idIntento,
    codigoAnonimo: codigoAnonimo,
    fechaHora: fechaHora,
    tipoActividad: "Evaluación",
    puntuacionEvaluacion: puntuacion,
    totalPreguntas: preguntas.length,
    dilemas: [],
    sepcPromedio: "",
    estadoEvaluacion: "Completada"
};

// Enviar resultados 
fetch("https://script.google.com/macros/s/AKfycbzFUmwkB5AzA5igLKUeppzFKkuMjL1ruaxT6Z1yq4b4Xbp11xopJ51Q4fGXtSilwcYtiA/exec", {
    method: "POST",
    mode: "no-cors",
    headers: {
        "Content-Type": "text/plain"
    },
    body: JSON.stringify(datosEnvio)
}).catch(error => {
    console.error("Error al enviar resultados:", error);
});

    document.querySelector(".cuestionario").innerHTML = `
        <div class="resultados-evaluacion">

            <span class="numero-leccion">RESULTADOS</span>

            <h2>Evaluación completada</h2>

            <p class="mensaje-resultado">
                Has terminado la evaluación de esta lección.
            </p>

            <div class="calificacion-resultado">
                <strong>${puntuacion}/${preguntas.length}</strong>
                <span>${porcentaje}% de aciertos</span>
            </div>

            <p class="mensaje-final">
                Obtuviste ${puntuacion} respuestas correctas de un total de ${preguntas.length}.
            </p>
        <a href="progresion-01.html"
        class="boton-progresion">
        Ver mi progresion </a>
        </div>
    `;
}