<?php
$conexion = new PDO(
    "mysql:host=localhost;dbname=pfchampoton;charset=utf8mb4",
    "root",
    ""
);

$nombre = trim($_POST["nombre"] ?? "");

if ($nombre === "") {
    exit("Escribe un nombre.");
}

$sql = "INSERT INTO integrantes (nombre) VALUES (:nombre)";

$consulta = $conexion->prepare($sql);
$consulta->execute(["nombre" => $nombre]);

echo "Nombre guardado correctamente.";
echo '<br><a href="index.php">Regresar</a>';
?>