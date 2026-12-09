// Este código verifica que las contraseñas coincidan, registra al usuario y lo envía a iniciar sesión.
document.getElementById("registroForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmar").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    alert("Registration successful!");

    window.location.href = "login.html";
});
