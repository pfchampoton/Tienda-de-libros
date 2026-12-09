// Este código verifica los datos del usuario, inicia sesión y lo dirige a la página principal.
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get entered data
    const studentID = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    // Get registered users
    const users = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Find user
    const foundUser = users.find(
        u => u.control === studentID && u.password === password
    );

    if (foundUser) {

        alert("Welcome, " + foundUser.nombre + "!");

        // Save current session
        sessionStorage.setItem(
            "usuarioActivo",
            JSON.stringify({
                nombre: foundUser.nombre,
                control: foundUser.control,
                especialidad: foundUser.especialidad,
                semestre: foundUser.semestre
            })
        );

        // Go to the main page
        window.location.href = "inicio.html";

    } else {
        alert("Incorrect student ID number or password.");
    }
});
