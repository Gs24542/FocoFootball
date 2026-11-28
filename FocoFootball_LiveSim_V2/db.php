<?php
/**
 * Conexión a Base de Datos MySQL (XAMPP / phpMyAdmin)
 * Base de datos: foco_football
 * Usuario por defecto en XAMPP: root sin contraseña
 */

function getDbConnection() {
    $host = 'localhost';
    $user = 'root';
    $pass = '';
    $dbname = 'foco_football';
    $charset = 'utf8mb4';

    try {
        // Intentar conectar directamente a la base de datos
        $dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        return new PDO($dsn, $user, $pass, $options);
    } catch (PDOException $e) {
        // Si el error es que la base de datos no existe (1049), intentamos crearla
        if ($e->getCode() == 1049) {
            try {
                $rootDsn = "mysql:host=$host;charset=$charset";
                $rootPdo = new PDO($rootDsn, $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
                $rootPdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
                
                // Conectar a la base recién creada
                $dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
                $pdo = new PDO($dsn, $user, $pass, [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                ]);

                // Ejecutar script inicial si existe
                $sqlPath = __DIR__ . '/foco_football.sql';
                if (file_exists($sqlPath)) {
                    $sql = file_get_contents($sqlPath);
                    $pdo->exec($sql);
                }
                return $pdo;
            } catch (Exception $innerEx) {
                return null;
            }
        }
        return null;
    }
}
