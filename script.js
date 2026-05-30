// script.js

var display = document.getElementById("display");
var listaHistorial = document.getElementById("listaHistorial");

// Mostrar historial guardado al abrir la página
window.onload = function () {
    mostrarHistorial();
};

// Agregar números y operadores
function agregar(valor) {

    display.value += valor;

}

// Limpiar pantalla
function limpiar() {

    display.value = "";

}

// Borrar un carácter
function borrarUno() {

    display.value = display.value.slice(0, -1);

}

// Calcular resultado
function calcular() {

    try {

        var expresion = display.value;

        var resultado = eval(expresion);

        var operacion = expresion + " = " + resultado;

        guardarHistorial(operacion);

        display.value = resultado;

    } catch (error) {

        alert("Operación inválida");

    }

}

// Guardar historial en localStorage
function guardarHistorial(operacion) {

    var historial =
        JSON.parse(localStorage.getItem("historial")) || [];

    historial.push(operacion);

    localStorage.setItem(
        "historial",
        JSON.stringify(historial)
    );

    mostrarHistorial();

}

// Mostrar historial en pantalla
function mostrarHistorial() {

    listaHistorial.innerHTML = "";

    var historial =
        JSON.parse(localStorage.getItem("historial")) || [];

    for (var i = 0; i < historial.length; i++) {

        var li = document.createElement("li");

        li.textContent = historial[i];

        listaHistorial.appendChild(li);

    }

}

// Eliminar historial
function eliminarHistorial() {

    localStorage.removeItem("historial");

    mostrarHistorial();

}