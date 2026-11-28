<?php
/**
 * API REST para Foco Football LiveSim V2
 * Conecta con MySQL / phpMyAdmin para gestionar equipos, jugadores del Modo DT e historial
 */

header('Content-Type: application/json; charset=utf-8');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-CSRF-Token');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? $_POST['action'] ?? '';
$rawInput = file_get_contents('php://input');
$body = json_decode($rawInput, true) ?: $_POST;

if (empty($action) && isset($body['action'])) {
    $action = $body['action'];
}

$pdo = getDbConnection();

function jsonOut($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

// 1. CHEQUEO DE ESTADO / CONEXIÓN
if ($action === 'status') {
    if (!$pdo) {
        jsonOut([
            'success' => false,
            'db_connected' => false,
            'message' => 'No se pudo conectar a MySQL. Asegúrate de iniciar MySQL en XAMPP Control Panel.',
            'db_name' => 'foco_football'
        ]);
    }

    try {
        $check = $pdo->query("SHOW TABLES LIKE 'equipos'")->rowCount();
        $teamCount = 0;
        $playerCount = 0;

        if ($check > 0) {
            $teamCount = (int)$pdo->query("SELECT COUNT(*) FROM equipos")->fetchColumn();
            $playerCount = (int)$pdo->query("SELECT COUNT(*) FROM jugadores_mercado")->fetchColumn();
        }

        jsonOut([
            'success' => true,
            'db_connected' => true,
            'tables_exist' => $check > 0,
            'team_count' => $teamCount,
            'market_player_count' => $playerCount,
            'db_name' => 'foco_football',
            'message' => 'Conexión activa con MySQL / phpMyAdmin.'
        ]);
    } catch (Exception $e) {
        jsonOut([
            'success' => false,
            'db_connected' => true,
            'tables_exist' => false,
            'error' => $e->getMessage()
        ]);
    }
}

// 2. INICIALIZAR BASE DE DATOS DESDE ARCHIVO SQL
if ($action === 'init_db') {
    if (!$pdo) {
        jsonOut(['success' => false, 'message' => 'MySQL no está conectado.'], 500);
    }
    try {
        $sqlPath = __DIR__ . '/foco_football.sql';
        if (!file_exists($sqlPath)) {
            $sqlPath = dirname(__DIR__) . '/foco_football.sql';
        }

        if (file_exists($sqlPath)) {
            $sql = file_get_contents($sqlPath);
            $pdo->exec($sql);
            jsonOut(['success' => true, 'message' => 'Base de datos inicializada correctamente desde foco_football.sql']);
        } else {
            jsonOut(['success' => false, 'message' => 'Archivo foco_football.sql no encontrado'], 404);
        }
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// Requerir conexión para el resto de endpoints
if (!$pdo) {
    jsonOut([
        'success' => false,
        'db_connected' => false,
        'message' => 'Sin conexión a base de datos MySQL (XAMPP).'
    ], 503);
}

// 3. OBTENER EQUIPOS Y SUS JUGADORES
if ($action === 'get_teams') {
    try {
        $stmt = $pdo->query("SELECT * FROM equipos ORDER BY es_personalizado DESC, rating_general DESC");
        $teams = $stmt->fetchAll();

        // Obtener jugadores para cada equipo
        $stmtPlayers = $pdo->prepare("SELECT * FROM jugadores WHERE equipo_id = ? ORDER BY es_titular DESC, posicion, rating DESC");

        foreach ($teams as &$t) {
            $stmtPlayers->execute([$t['id']]);
            $t['jugadores'] = $stmtPlayers->fetchAll();
            $t['short'] = $t['abreviatura'];
            $t['rating'] = (int)$t['rating_general'];
            $t['color'] = $t['color_primario'];
        }

        jsonOut(['success' => true, 'teams' => $teams]);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 4. OBTENER JUGADORES DEL MERCADO (POOL MODO DT)
if ($action === 'get_market') {
    try {
        $stmt = $pdo->query("SELECT * FROM jugadores_mercado ORDER BY rating DESC, nombre ASC");
        $players = $stmt->fetchAll();
        jsonOut(['success' => true, 'players' => $players]);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 5. GUARDAR NUEVO EQUIPO DEL MODO DT
if ($action === 'save_team' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $nombre = trim($body['nombre'] ?? 'Mi Club DT');
        $abreviatura = strtoupper(substr(trim($body['abreviatura'] ?? 'DT'), 0, 4));
        $color_primario = $body['color_primario'] ?? '#b9ff57';
        $color_secundario = $body['color_secundario'] ?? '#0d1b15';
        $dt_nombre = trim($body['dt_nombre'] ?? 'Director Técnico');
        $formacion = $body['formacion'] ?? '4-3-3';
        $estilo = $body['estilo'] ?? 'Ofensivo';
        $rating_general = (int)($body['rating_general'] ?? 80);
        $rating_ataque = (int)($body['rating_ataque'] ?? 80);
        $rating_medio = (int)($body['rating_medio'] ?? 80);
        $rating_defensa = (int)($body['rating_defensa'] ?? 80);
        $jugadores = $body['jugadores'] ?? [];

        $pdo->beginTransaction();

        $stmt = $pdo->prepare("
            INSERT INTO equipos (nombre, abreviatura, color_primario, color_secundario, dt_nombre, formacion, estilo, rating_general, rating_ataque, rating_medio, rating_defensa, es_personalizado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
        ");
        $stmt->execute([$nombre, $abreviatura, $color_primario, $color_secundario, $dt_nombre, $formacion, $estilo, $rating_general, $rating_ataque, $rating_medio, $rating_defensa]);
        $teamId = (int)$pdo->lastInsertId();

        if (!empty($jugadores) && is_array($jugadores)) {
            $stmtPlayer = $pdo->prepare("
                INSERT INTO jugadores (equipo_id, nombre, posicion, dorsal, rating, velocidad, tiro, pase, defensa, fisico, es_titular, nacionalidad)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");

            foreach ($jugadores as $idx => $p) {
                $pName = $p['nombre'] ?? 'Jugador ' . ($idx + 1);
                $pPos = in_array($p['posicion'] ?? '', ['POR', 'DEF', 'MED', 'DEL']) ? $p['posicion'] : 'MED';
                $pDorsal = (int)($p['dorsal'] ?? ($idx + 1));
                $pRating = (int)($p['rating'] ?? 75);
                $pVel = (int)($p['velocidad'] ?? 75);
                $pTir = (int)($p['tiro'] ?? 70);
                $pPas = (int)($p['pase'] ?? 75);
                $pDef = (int)($p['defensa'] ?? 70);
                $pFis = (int)($p['fisico'] ?? 75);
                $pTitular = isset($p['es_titular']) ? (int)$p['es_titular'] : ($idx < 11 ? 1 : 0);
                $pPais = $p['nacionalidad'] ?? 'Argentina';

                $stmtPlayer->execute([$teamId, $pName, $pPos, $pDorsal, $pRating, $pVel, $pTir, $pPas, $pDef, $pFis, $pTitular, $pPais]);
            }
        }

        $pdo->commit();

        jsonOut([
            'success' => true,
            'team_id' => $teamId,
            'message' => "¡Equipo '$nombre' guardado con éxito en la base de datos MySQL / phpMyAdmin!",
            'team' => [
                'id' => $teamId,
                'name' => $nombre,
                'short' => $abreviatura,
                'color' => $color_primario,
                'color_secundario' => $color_secundario,
                'dt_nombre' => $dt_nombre,
                'formacion' => $formacion,
                'estilo' => $estilo,
                'rating' => $rating_general,
                'rating_ataque' => $rating_ataque,
                'rating_medio' => $rating_medio,
                'rating_defensa' => $rating_defensa,
                'es_personalizado' => 1
            ]
        ]);
    } catch (Exception $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 6. ELIMINAR EQUIPO CREADO
if ($action === 'delete_team' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $teamId = (int)($body['id'] ?? 0);
        if ($teamId <= 0) {
            jsonOut(['success' => false, 'message' => 'ID inválido.'], 400);
        }

        $stmt = $pdo->prepare("DELETE FROM equipos WHERE id = ? AND es_personalizado = 1");
        $stmt->execute([$teamId]);

        jsonOut(['success' => true, 'message' => 'Equipo eliminado de la base de datos.']);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 7. CREAR JUGADOR PERSONALIZADO PARA EL MERCADO
if ($action === 'create_market_player' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $nombre = trim($body['nombre'] ?? '');
        $posicion = $body['posicion'] ?? 'DEL';
        $rating = (int)($body['rating'] ?? 80);
        $velocidad = (int)($body['velocidad'] ?? 75);
        $tiro = (int)($body['tiro'] ?? 75);
        $pase = (int)($body['pase'] ?? 75);
        $defensa = (int)($body['defensa'] ?? 75);
        $fisico = (int)($body['fisico'] ?? 75);
        $nacionalidad = trim($body['nacionalidad'] ?? 'Argentina');
        $club_origen = trim($body['club_origen'] ?? 'Creado');

        if (empty($nombre)) {
            jsonOut(['success' => false, 'message' => 'El nombre del jugador es obligatorio.'], 400);
        }

        $stmt = $pdo->prepare("
            INSERT INTO jugadores_mercado (nombre, posicion, rating, velocidad, tiro, pase, defensa, fisico, nacionalidad, club_origen)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$nombre, $posicion, $rating, $velocidad, $tiro, $pase, $defensa, $fisico, $nacionalidad, $club_origen]);
        $newId = (int)$pdo->lastInsertId();

        jsonOut([
            'success' => true,
            'player_id' => $newId,
            'message' => "Jugador '$nombre' agregado al mercado de talentos."
        ]);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 8. GUARDAR RESULTADO DE PARTIDO EN HISTORIAL
if ($action === 'save_match' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $localId = isset($body['home_id']) ? (int)$body['home_id'] : null;
        $visitanteId = isset($body['away_id']) ? (int)$body['away_id'] : null;
        $nombreLocal = $body['home_name'] ?? 'Local';
        $nombreVisitante = $body['away_name'] ?? 'Visitante';
        $golesLocal = (int)($body['home_score'] ?? 0);
        $golesVisitante = (int)($body['away_score'] ?? 0);
        $detalles = json_encode($body['details'] ?? [], JSON_UNESCAPED_UNICODE);

        $stmt = $pdo->prepare("
            INSERT INTO partidos_historial (equipo_local_id, equipo_visitante_id, nombre_local, nombre_visitante, goles_local, goles_visitante, detalles_json)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([$localId, $visitanteId, $nombreLocal, $nombreVisitante, $golesLocal, $golesVisitante, $detalles]);

        jsonOut(['success' => true, 'match_id' => (int)$pdo->lastInsertId()]);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// 9. OBTENER HISTORIAL DE PARTIDOS
if ($action === 'get_history') {
    try {
        $stmt = $pdo->query("SELECT * FROM partidos_historial ORDER BY fecha DESC LIMIT 20");
        $history = $stmt->fetchAll();
        jsonOut(['success' => true, 'history' => $history]);
    } catch (Exception $e) {
        jsonOut(['success' => false, 'error' => $e->getMessage()], 500);
    }
}

// ============================================================
// ENDPOINTS GUÍA FINAL: SISTEMA CONECTADO, RANKING Y SESIONES
// ============================================================
if (session_status() === PHP_SESSION_NONE) {
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    @session_start([
        'cookie_httponly' => true,
        'cookie_secure' => $isHttps,
        'cookie_samesite' => 'Lax'
    ]);
}

function getOrCreateCsrfToken() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(24));
    }
    return $_SESSION['csrf_token'];
}

function verifyPhpCsrf() {
    $sent = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (empty($_SESSION['csrf_token']) || !hash_equals($_SESSION['csrf_token'], $sent)) {
        jsonOut(['error' => 'Token CSRF inválido o faltante. Recargá la página e intentá de nuevo.'], 403);
    }
}

function ensureConnectedTables($pdo) {
    static $done = false;
    if ($done) return;
    $done = true;

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `usuarios` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `alias` VARCHAR(50) NOT NULL UNIQUE,
            `password_hash` VARCHAR(255) NOT NULL,
            `rol` ENUM('jugador', 'admin') NOT NULL DEFAULT 'jugador',
            `creado_en` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `juegos` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `nombre` VARCHAR(100) NOT NULL,
            `descripcion` TEXT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `partidas_ranking` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `usuario_id` INT NOT NULL,
            `juego_id` INT NOT NULL,
            `puntos` INT NOT NULL,
            `duracion_segundos` INT NOT NULL DEFAULT 0,
            `fecha` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`juego_id`) REFERENCES `juegos`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    if ((int)$pdo->query("SELECT COUNT(*) FROM juegos")->fetchColumn() === 0) {
        $pdo->exec("
            INSERT INTO `juegos` (`id`, `nombre`, `descripcion`) VALUES
            (1, 'Modo Draft Táctico', 'Sorteo histórico de selecciones y mundiales'),
            (2, 'Modo DT & Partidos', 'Simulación en vivo con decisiones tácticas'),
            (3, 'Foco Football Skills', 'Desafío de penales, tiros libres y habilidades rápidas')
        ");
    }

    $seedUsers = [
        [1, 'admin', 'admin123', 'admin'],
        [2, 'jugador', 'jugador123', 'jugador'],
        [12, 'Luna', 'luna123', 'jugador'],
        [8, 'Nico', 'nico123', 'jugador']
    ];
    $stmtCheckUser = $pdo->prepare("SELECT id, password_hash FROM usuarios WHERE alias = ?");
    $stmtInsertUser = $pdo->prepare("INSERT INTO usuarios (id, alias, password_hash, rol) VALUES (?, ?, ?, ?)");
    $stmtFixHash = $pdo->prepare("UPDATE usuarios SET password_hash = ? WHERE id = ?");
    foreach ($seedUsers as [$uId, $uAlias, $uPass, $uRol]) {
        $stmtCheckUser->execute([$uAlias]);
        $existing = $stmtCheckUser->fetch();
        if (!$existing) {
            $stmtInsertUser->execute([$uId, $uAlias, password_hash($uPass, PASSWORD_BCRYPT), $uRol]);
        } elseif ($existing['password_hash'] === '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC') {
            $stmtFixHash->execute([password_hash($uPass, PASSWORD_BCRYPT), $existing['id']]);
        }
    }

    if ((int)$pdo->query("SELECT COUNT(*) FROM partidas_ranking")->fetchColumn() === 0) {
        $pdo->exec("
            INSERT INTO `partidas_ranking` (`id`, `usuario_id`, `juego_id`, `puntos`, `duracion_segundos`, `fecha`) VALUES
            (1, 12, 3, 120, 45, '2026-11-20 10:00:00'),
            (2, 8, 3, 90, 50, '2026-11-20 10:15:00'),
            (3, 2, 1, 85, 120, '2026-11-20 10:30:00')
        ");
    }
}

if (in_array($action, ['ranking', 'partidas', 'partidas_todas', 'delete_partida', 'me', 'login', 'register', 'logout'], true)) {
    try {
        ensureConnectedTables($pdo);
    } catch (Exception $e) {
        jsonOut(['error' => 'Error inicializando tablas en MySQL: ' . $e->getMessage()], 500);
    }
}

// 10. GET /api/ranking?juegoId=X (o action=ranking)
if ($action === 'ranking') {
    $juegoId = isset($_GET['juegoId']) ? (int)$_GET['juegoId'] : (isset($body['juegoId']) ? (int)$body['juegoId'] : 0);
    if ($juegoId <= 0) {
        jsonOut(['error' => 'Se requiere el parámetro juegoId'], 400);
    }

    try {
        // Verificar existencia del juego
        $stmtJuego = $pdo->prepare("SELECT COUNT(*) FROM juegos WHERE id = ?");
        $stmtJuego->execute([$juegoId]);
        if ($stmtJuego->fetchColumn() == 0) {
            jsonOut(['error' => "El juego con id $juegoId no existe."], 404);
        }

        // Obtener ranking: mejor puntaje por usuario, desempate por primera fecha
        $sql = "
            SELECT p.usuario_id AS usuarioId,
                   u.alias AS alias,
                   MAX(p.puntos) AS puntos,
                   MIN(p.fecha) AS primera_fecha
            FROM partidas_ranking p
            JOIN usuarios u ON u.id = p.usuario_id
            WHERE p.juego_id = ?
            GROUP BY p.usuario_id, u.alias
            ORDER BY puntos DESC, primera_fecha ASC
        ";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$juegoId]);
        $rows = $stmt->fetchAll();

        $ranking = array_map(function($r) {
            return [
                'usuarioId' => (int)$r['usuarioId'],
                'alias' => $r['alias'],
                'puntos' => (int)$r['puntos']
            ];
        }, $rows);

        jsonOut($ranking, 200);
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 11. POST /api/partidas (o action=partidas)
if ($action === 'partidas' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    // Autenticación en servidor: no aceptar usuarioId libremente escrito por el navegador
    if (empty($_SESSION['user_id'])) {
        jsonOut(['error' => 'No autenticado. Inicie sesión para guardar partidas.'], 401);
    }
    verifyPhpCsrf();
    $userId = (int)$_SESSION['user_id'];

    $juegoId = (int)($body['juegoId'] ?? 0);
    $puntos = (int)($body['puntos'] ?? -1);
    $duracion = (int)($body['duracionSegundos'] ?? 0);

    // Comprobar que el juego existe
    $stmtJuego = $pdo->prepare("SELECT COUNT(*) FROM juegos WHERE id = ?");
    $stmtJuego->execute([$juegoId]);
    if ($stmtJuego->fetchColumn() == 0) {
        jsonOut(['error' => "El juego con id $juegoId no existe."], 400);
    }

    // Comprobar reglas del resultado
    if ($puntos < 0 || $puntos > 500) {
        jsonOut(['error' => 'Puntaje inválido. Debe estar entre 0 y 500 puntos.'], 400);
    }
    if ($duracion < 5) {
        jsonOut(['error' => 'Duración inválida. Debe ser de al menos 5 segundos.'], 400);
    }

    try {
        $stmt = $pdo->prepare("
            INSERT INTO partidas_ranking (usuario_id, juego_id, puntos, duracion_segundos)
            VALUES (?, ?, ?, ?)
        ");
        $stmt->execute([$userId, $juegoId, $puntos, $duracion]);
        $partidaId = (int)$pdo->lastInsertId();

        jsonOut([
            'id' => $partidaId,
            'mensaje' => 'Partida guardada exitosamente'
        ], 201);
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 11b. GET action=partidas_todas (para panel admin)
if ($action === 'partidas_todas') {
    $juegoId = isset($_GET['juegoId']) ? (int)$_GET['juegoId'] : 0;
    try {
        $sql = "
            SELECT p.id, p.usuario_id AS usuarioId, u.alias, p.juego_id AS juegoId,
                   p.puntos, p.duracion_segundos AS duracionSegundos, p.fecha
            FROM partidas_ranking p
            JOIN usuarios u ON u.id = p.usuario_id
        ";
        $params = [];
        if ($juegoId > 0) {
            $sql .= " WHERE p.juego_id = ?";
            $params[] = $juegoId;
        }
        $sql .= " ORDER BY p.fecha DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();
        foreach ($rows as &$r) {
            $r['id'] = (int)$r['id'];
            $r['usuarioId'] = (int)$r['usuarioId'];
            $r['juegoId'] = (int)$r['juegoId'];
            $r['puntos'] = (int)$r['puntos'];
            $r['duracionSegundos'] = (int)$r['duracionSegundos'];
        }
        jsonOut($rows, 200);
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 12. DELETE /api/partidas/:id (o action=delete_partida)
if ($action === 'delete_partida' || ($action === 'partidas' && $_SERVER['REQUEST_METHOD'] === 'DELETE')) {
    if (empty($_SESSION['user_id'])) {
        jsonOut(['error' => 'No autenticado.'], 401);
    }
    verifyPhpCsrf();
    if (empty($_SESSION['rol']) || $_SESSION['rol'] !== 'admin') {
        jsonOut(['error' => 'Acceso denegado. Se requiere rol de administrador.'], 403);
    }

    $partidaId = (int)($_GET['id'] ?? $body['id'] ?? 0);
    if ($partidaId <= 0) {
        jsonOut(['error' => 'ID de partida inválido.'], 400);
    }

    try {
        $stmt = $pdo->prepare("DELETE FROM partidas_ranking WHERE id = ?");
        $stmt->execute([$partidaId]);
        if ($stmt->rowCount() > 0) {
            jsonOut(['ok' => true, 'mensaje' => 'Partida retirada del ranking por el administrador.']);
        } else {
            jsonOut(['error' => 'La partida especificada no existe.'], 404);
        }
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 13. GET /api/me (o action=me)
if ($action === 'me') {
    if (empty($_SESSION['user_id'])) {
        jsonOut(['error' => 'No hay sesión activa.'], 401);
    }
    jsonOut([
        'usuarioId' => (int)$_SESSION['user_id'],
        'alias' => $_SESSION['alias'],
        'rol' => $_SESSION['rol'],
        'csrfToken' => getOrCreateCsrfToken()
    ]);
}

// 14. POST /api/auth/login (o action=login)
if ($action === 'login' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $alias = trim($body['alias'] ?? '');
    $pass = trim($body['password'] ?? '');

    if (empty($alias) || empty($pass)) {
        jsonOut(['error' => 'Faltan credenciales.'], 400);
    }

    try {
        $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE LOWER(alias) = LOWER(?)");
        $stmt->execute([$alias]);
        $user = $stmt->fetch();

        if ($user && password_verify($pass, $user['password_hash'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['alias'] = $user['alias'];
            $_SESSION['rol'] = $user['rol'];

            jsonOut([
                'success' => true,
                'csrfToken' => getOrCreateCsrfToken(),
                'usuario' => [
                    'id' => (int)$user['id'],
                    'alias' => $user['alias'],
                    'rol' => $user['rol']
                ]
            ]);
        } else {
            jsonOut(['error' => 'Credenciales inválidas.'], 401);
        }
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 15. POST /api/auth/register (o action=register)
if ($action === 'register' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $alias = trim($body['alias'] ?? '');
    $pass = trim($body['password'] ?? '');

    if (strlen($alias) < 3 || strlen($alias) > 30) {
        jsonOut(['error' => 'El alias debe tener entre 3 y 30 caracteres.'], 400);
    }
    if (strlen($pass) < 4) {
        jsonOut(['error' => 'La contraseña debe tener al menos 4 caracteres.'], 400);
    }

    try {
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM usuarios WHERE LOWER(alias) = LOWER(?)");
        $stmt->execute([$alias]);
        if ($stmt->fetchColumn() > 0) {
            jsonOut(['error' => "El alias '$alias' ya está en uso."], 409);
        }

        $hash = password_hash($pass, PASSWORD_BCRYPT);
        // El registro público SIEMPRE asigna rol 'jugador'
        $stmtInsert = $pdo->prepare("INSERT INTO usuarios (alias, password_hash, rol) VALUES (?, ?, 'jugador')");
        $stmtInsert->execute([$alias, $hash]);
        $newId = (int)$pdo->lastInsertId();

        $_SESSION['user_id'] = $newId;
        $_SESSION['alias'] = $alias;
        $_SESSION['rol'] = 'jugador';

        jsonOut([
            'success' => true,
            'mensaje' => 'Cuenta de jugador creada con éxito',
            'csrfToken' => getOrCreateCsrfToken(),
            'usuario' => [
                'id' => $newId,
                'alias' => $alias,
                'rol' => 'jugador'
            ]
        ], 201);
    } catch (Exception $e) {
        jsonOut(['error' => $e->getMessage()], 500);
    }
}

// 16. POST /api/auth/logout (o action=logout)
if ($action === 'logout') {
    if (!empty($_SESSION['user_id'])) {
        verifyPhpCsrf();
    }
    $_SESSION = [];
    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000,
            $params["path"], $params["domain"],
            $params["secure"], $params["httponly"]
        );
    }
    session_destroy();
    jsonOut(['success' => true, 'mensaje' => 'Sesión cerrada.']);
}

// ACCIÓN DESCONOCIDA
jsonOut(['success' => false, 'message' => "Acción '$action' no reconocida."], 400);
