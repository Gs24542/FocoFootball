<?php
$host = 'localhost';
$db   = 'juego_draft';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        $user,
        $pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );
} catch (PDOException $e) {
    // Si la base no existe aún, intentar crearla e importar juego_draft.sql
    if ($e->getCode() == 1049) {
        try {
            $rootPdo = new PDO("mysql:host=$host;charset=utf8mb4", $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
            $rootPdo->exec("CREATE DATABASE IF NOT EXISTS `$db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
            $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]);
            $sqlFile = dirname(__DIR__) . '/juego_draft.sql';
            if (file_exists($sqlFile)) {
                $pdo->exec(file_get_contents($sqlFile));
            }
        } catch (Exception $inner) {
            http_response_code(500);
            echo json_encode(['error' => 'No se pudo conectar a la base de datos: ' . $e->getMessage()]);
            exit;
        }
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'No se pudo conectar a la base de datos: ' . $e->getMessage()]);
        exit;
    }
}
