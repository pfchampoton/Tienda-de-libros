document.getElementById("registroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let password = document.getElementById("password").value;
    let confirmar = document.getElementById("confirmar").value;

    if (password !== confirmar) {
        alert("Las contraseñas no coinciden");
        return;
    }

    alert("¡Registro exitoso!");

    window.location.href = "login.html";
});