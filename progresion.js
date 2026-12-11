console.log("progresion.js se esta ejecutando");
const evaluacion = JSON.parse(

    localStorage.getItem("evaluacion01")
);

const preguntas = JSON.parse(
    localStorage.getItem("preguntas01")
);

const dilemas = JSON.parse(
    localStorage.getItem("dilemas01")
);

if (evaluacion) {
    document.querySelector(
        ".resultado-progresion:first-child strong"
    ).textContent = `${evaluacion.puntuacion}/${evaluacion.totalPreguntas} (${evaluacion.porcentaje}%)`;
}

document.querySelector(
    ".dato-respuesta:first-child strong"
).textContent = evaluacion.puntuacion;

document.querySelector(
    ".dato-respuesta:last-child strong"
).textContent =
    evaluacion.totalPreguntas - evaluacion.puntuacion;

if (evaluacion && preguntas) {

    const contenedor = document.getElementById("lista-respuestas");

    contenedor.innerHTML = "";

    preguntas.forEach((pregunta, indice) => {

        const respuestaUsuario = evaluacion.respuestas[indice];
        const respuestaCorrecta = pregunta.respuestaCorrecta;

        const esCorrecta = respuestaUsuario === respuestaCorrecta;
        
        const resultado = document.createElement("div");
        resultado.classList.add("respuesta-revisada");

        if (esCorrecta) {
            resultado.classList.add("respuesta-correcta");

        } else {
            resultado.classList.add("respuesta-incorrecta");
        }

        resultado.innerHTML = `
            <h5>Pregunta ${indice + 1}</h5>

            <p>${pregunta.pregunta}</p>

            <p>
                Tu respuesta:
                ${pregunta.opciones[respuestaUsuario]}
            </p>

            <p>
                Respuesta correcta:
                ${pregunta.opciones[respuestaCorrecta]}
            </p>
        `;

        contenedor.appendChild(resultado);

    });

}
if (dilemas) {

    const contenedorDilemas =
        document.getElementById("lista-dilemas");

    contenedorDilemas.innerHTML = "";

    dilemas.preguntas.forEach((pregunta, indice) => {

        const respuesta = dilemas.respuestas[indice];

        const resultado = document.createElement("div");
        resultado.classList.add("respuesta-revisada");

        const titulo = document.createElement("h5");
        titulo.textContent = `Dilema ${indice + 1}`;

        const textoPregunta = document.createElement("p");
        textoPregunta.textContent = pregunta;

        const textoRespuesta = document.createElement("p");
        textoRespuesta.textContent =
            `Tu respuesta: ${respuesta || "Sin respuesta"}`;

        resultado.appendChild(titulo);
        resultado.appendChild(textoPregunta);
        resultado.appendChild(textoRespuesta);

        contenedorDilemas.appendChild(resultado);
    });

    // Resultado final editable
    const resultadoSEPC = document.querySelector(
        ".resultado-sepc strong"
    );
    const resultadoSEPCGeneral = document.getElementById(
    "resultado-sepc-general"
);

    if (resultadoSEPC) {

        const campoPromedio = document.createElement("input");
campoPromedio.classList.add("ajuste-sepc");

        campoPromedio.type = "number";
        campoPromedio.min = 0;
        campoPromedio.max = 100;
        campoPromedio.step = 1;
        campoPromedio.placeholder = "0-100";
        campoPromedio.style.width = "90px";

        campoPromedio.value =
            typeof dilemas.sepcPromedio === "number"
                ? dilemas.sepcPromedio
                : "";

        resultadoSEPC.textContent = "";
        resultadoSEPC.appendChild(campoPromedio);

      campoPromedio.addEventListener("input", function () {

    if (this.value === "") {
        dilemas.sepcPromedio = null;
    } else {
        const valor = Number(this.value);

        if (!Number.isFinite(valor) || valor < 0 || valor > 100) {
            return;
        }

        dilemas.sepcPromedio = valor;
    }

    // Actualizar el resultado superior
    if (resultadoSEPCGeneral) {
        resultadoSEPCGeneral.textContent =
            dilemas.sepcPromedio === null
                ? "--/100"
                :`${dilemas.sepcPromedio}/100`;
    }

    localStorage.setItem(
        "dilemas01",
        JSON.stringify(dilemas)
    );
});
if (resultadoSEPCGeneral) {
    resultadoSEPCGeneral.textContent =
        typeof dilemas.sepcPromedio === "number"
            ?`${dilemas.sepcPromedio}/100`
            : "--/100";
}
    }
}