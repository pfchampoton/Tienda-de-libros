// Este código verifica los datos del usuario, inicia sesión y lo dirige a la página principal.
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Obtener datos ingresados
    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    // Obtener usuarios registrados
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscar usuario
    const usuarioEncontrado = usuarios.find(
        u => u.control === control && u.password === password
    );

    if (usuarioEncontrado) {

        alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");

        // Guardar sesión actual
        sessionStorage.setItem(
            "usuarioActivo",
            JSON.stringify({
                nombre: usuarioEncontrado.nombre,
                control: usuarioEncontrado.control,
                especialidad: usuarioEncontrado.especialidad,
                semestre: usuarioEncontrado.semestre
            })
        );

        // Entrar a la página principal
        window.location.href = "inicio.html";

    } else {
        alert("Número de control o contraseña incorrectos.");
    }
});
