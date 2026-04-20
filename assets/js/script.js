const formulario = document.getElementById("datos");

// inputs del formulario como referencias para consultar su valor
const inputNombre = document.querySelector("input[name='nombre']");
const inputApellido = document.querySelector("input[name='apellido']");
const inputEdad = document.querySelector("input[name='edad']");
const inputCorreo = document.querySelector("input[name='correo']");
const inputPais = document.querySelector("select[name='pais']");
const inputContraseña = document.querySelector("input[name='contraseña']");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Los datos fueron enviados correctamente");
});