
const botonTema = document.getElementById("btn-tema");
if (botonTema) {
    botonTema.addEventListener("click", () => {
        document.body.classList.toggle("modo-oscuro");
    });
} 

const btnCalcular = document.getElementById("btn-calcular");
const resultadoPromedio = document.getElementById("resultado-promedio");

console.log("Botón calcular capturado:", btnCalcular);

if (btnCalcular) {
    btnCalcular.addEventListener("click", () => {
        const n1 = parseFloat(document.getElementById("nota1").value);
        const n2 = parseFloat(document.getElementById("nota2").value);
        const n3 = parseFloat(document.getElementById("nota3").value);

        console.log("Notas ingresadas:", { n1, n2, n3 });

        if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
            resultadoPromedio.textContent = "Por favor, ingresa las 3 notas.";
            return;
        }

        if (n1 < 0 || n1 > 100 || n2 < 0 || n2 > 100 || n3 < 0 || n3 > 100) {
            resultadoPromedio.textContent = "Las notas deben estar entre 0 y 100.";
            return;
        }

        const promedio = (n1 + n2 + n3) / 3;

        resultadoPromedio.textContent = `Promedio final: ${promedio.toFixed(2)}`;
    });
}

const form = document.getElementById("form-contacto");
const error = document.getElementById("mensaje-error");
const exito = document.getElementById("mensaje-exito");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        console.log("Datos capturados:", { nombre, email, mensaje });

        error.textContent = "";
        exito.textContent = "";

        if (nombre === "") {
            error.textContent = "Nombre obligatorio.";
            return;
        }

        if (!email.includes("@")) {
            error.textContent = "Ingresa un correo válido.";
            return;
        }

        if (mensaje.length < 10) {
            error.textContent = "El mensaje debe tener al menos 10 caracteres.";
            return;
        }

        exito.textContent = "¡Mensaje enviado!";
        form.reset();
    });
}