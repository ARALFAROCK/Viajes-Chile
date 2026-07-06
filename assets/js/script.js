document.addEventListener("DOMContentLoaded", function () {

    // Activar tooltips de Bootstrap
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
        new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Mensaje al enviar el formulario de contacto
    const formulario = document.querySelector("form");

    formulario.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Gracias por contactarnos. Tu mensaje fue enviado correctamente.");
        formulario.reset();
    });

});