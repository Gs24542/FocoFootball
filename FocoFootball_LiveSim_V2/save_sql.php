<?php
/**
 * Guarda directamente el código SQL generado en foco_football.sql
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$rawInput = file_get_contents('php://input');
$body = json_decode($rawInput, true);

if (!$body || empty($body['sql'])) {
    echo json_encode(['success' => false, 'message' => 'No se recibió código SQL.']);
    exit;
}

$sqlContent = "\n\n" . trim($body['sql']) . "\n";
$filePath = __DIR__ . '/foco_football.sql';
$rootFilePath = dirname(__DIR__) . '/foco_football.sql';

$written = false;
if (file_exists($filePath)) {
    file_put_contents($filePath, $sqlContent, FILE_APPEND | LOCK_EX);
    $written = true;
}
if (file_exists($rootFilePath)) {
    file_put_contents($rootFilePath, $sqlContent, FILE_APPEND | LOCK_EX);
    $written = true;
}

echo json_encode([
    'success' => true,
    'message' => 'Código SQL guardado directamente en foco_football.sql',
    'written_to_disk' => $written
]);
