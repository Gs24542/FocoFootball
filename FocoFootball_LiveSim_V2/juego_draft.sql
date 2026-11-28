-- ============================================================
-- PROYECTO INTEGRADOR: DRAFT DE FÚTBOL + BASE DE DATOS
-- Base de Datos: juego_draft
-- Compatible con MySQL 5.7+, MySQL 8.0, MariaDB y phpMyAdmin
-- ============================================================

CREATE DATABASE IF NOT EXISTS `juego_draft`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `juego_draft`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `resultados`;
DROP TABLE IF EXISTS `equipo_partida`;
DROP TABLE IF EXISTS `partidas`;
DROP TABLE IF EXISTS `plantel_jugadores`;
DROP TABLE IF EXISTS `jugadores`;
DROP TABLE IF EXISTS `planteles`;
DROP TABLE IF EXISTS `mundiales`;
DROP TABLE IF EXISTS `selecciones`;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- 1. TABLA: selecciones
-- ============================================================
CREATE TABLE `selecciones` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 2. TABLA: mundiales
-- ============================================================
CREATE TABLE `mundiales` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `anio` INT NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. TABLA: planteles (Relaciona Selección con Edición de Mundial)
-- ============================================================
CREATE TABLE `planteles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `seleccion_id` INT NOT NULL,
  `mundial_id` INT NOT NULL,
  UNIQUE (`seleccion_id`, `mundial_id`),
  FOREIGN KEY (`seleccion_id`) REFERENCES `selecciones`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`mundial_id`) REFERENCES `mundiales`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. TABLA: jugadores
-- ============================================================
CREATE TABLE `jugadores` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(60) NOT NULL,
  `apellido` VARCHAR(60) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. TABLA: plantel_jugadores (Participación deportiva del jugador)
-- ============================================================
CREATE TABLE `plantel_jugadores` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `plantel_id` INT NOT NULL,
  `jugador_id` INT NOT NULL,
  `posicion` VARCHAR(10) NOT NULL, -- ARQ, DEF, MED, DEL
  `dorsal` INT NULL,
  `valoracion` INT NOT NULL,
  UNIQUE (`plantel_id`, `jugador_id`),
  FOREIGN KEY (`plantel_id`) REFERENCES `planteles`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`jugador_id`) REFERENCES `jugadores`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. TABLA: partidas (Estado del draft iniciado por el usuario)
-- ============================================================
CREATE TABLE `partidas` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre_equipo` VARCHAR(80) NOT NULL,
  `formacion` VARCHAR(20) NOT NULL,
  `fecha_inicio` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 7. TABLA: equipo_partida (Jugadores elegidos por el usuario en cada slot)
-- ============================================================
CREATE TABLE `equipo_partida` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `partida_id` INT NOT NULL,
  `plantel_jugador_id` INT NOT NULL,
  `slot` VARCHAR(10) NOT NULL, -- ARQ, LD, DFC1, DFC2, LI, MC1, MC2, MC3, EI, ED, DC
  UNIQUE (`partida_id`, `slot`),
  UNIQUE (`partida_id`, `plantel_jugador_id`),
  FOREIGN KEY (`partida_id`) REFERENCES `partidas`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`plantel_jugador_id`) REFERENCES `plantel_jugadores`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 8. TABLA: resultados (Historial de partidos simulados)
-- ============================================================
CREATE TABLE `resultados` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `partida_id` INT NOT NULL,
  `ronda` VARCHAR(30) NOT NULL,
  `rival` VARCHAR(80) NOT NULL,
  `goles_favor` INT NOT NULL,
  `goles_contra` INT NOT NULL,
  `fecha` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`partida_id`) REFERENCES `partidas`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- CARGA DE DATOS DE PRUEBA (HISTÓRICOS COMPLETOS)
-- ============================================================

-- Selecciones
INSERT INTO `selecciones` (`id`, `nombre`) VALUES
(1, 'Argentina'),
(2, 'Brasil'),
(3, 'Francia'),
(4, 'España'),
(5, 'Alemania'),
(6, 'Italia'),
(7, 'Inglaterra'),
(8, 'Uruguay'),
(9, 'Países Bajos'),
(10, 'Portugal'),
(11, 'Croacia');

-- Mundiales
INSERT INTO `mundiales` (`id`, `anio`) VALUES
(1, 1986),
(2, 2002),
(3, 2010),
(4, 2014),
(5, 2018),
(6, 2022),
(7, 2006),
(8, 1966),
(9, 1950),
(10, 2016);

-- Planteles (Selección + Edición)
INSERT INTO `planteles` (`id`, `seleccion_id`, `mundial_id`) VALUES
(1, 1, 1), -- Argentina 1986
(2, 1, 6), -- Argentina 2022
(3, 2, 2), -- Brasil 2002
(4, 3, 5), -- Francia 2018
(5, 4, 3), -- España 2010
(6, 5, 4), -- Alemania 2014
(7, 6, 7), -- Italia 2006
(8, 7, 8), -- Inglaterra 1966
(9, 8, 9), -- Uruguay 1950
(10, 9, 3), -- Países Bajos 2010
(11, 10, 10), -- Portugal 2016
(12, 11, 5); -- Croacia 2018

-- Jugadores (Catálogo general)
INSERT INTO `jugadores` (`id`, `nombre`, `apellido`) VALUES
-- Argentina 1986
(1, 'Diego', 'Maradona'),
(2, 'Nery', 'Pumpido'),
(3, 'Jorge', 'Burruchaga'),
(4, 'José Luis', 'Brown'),
(5, 'Oscar', 'Ruggeri'),
(6, 'Jorge', 'Valdano'),
(7, 'Sergio', 'Batista'),
(8, 'Julio', 'Olarticoechea'),

-- Argentina 2022
(9, 'Lionel', 'Messi'),
(10, 'Emiliano', 'Martínez'),
(11, 'Julián', 'Álvarez'),
(12, 'Cristian', 'Romero'),
(13, 'Nicolás', 'Otamendi'),
(14, 'Nahuel', 'Molina'),
(15, 'Marcos', 'Acuña'),
(16, 'Rodrigo', 'De Paul'),
(17, 'Alexis', 'Mac Allister'),
(18, 'Enzo', 'Fernández'),
(19, 'Ángel', 'Di María'),

-- Brasil 2002
(20, 'Ronaldo', 'Nazário'),
(21, 'Ronaldinho', 'Gaúcho'),
(22, 'Rivaldo', 'Borba'),
(23, 'Roberto', 'Carlos'),
(24, 'Cafú', 'Moraes'),
(25, 'Lúcio', 'Ferreira'),
(26, 'Marcos', 'Silveira'),
(27, 'Gilberto', 'Silva'),

-- Francia 2018
(28, 'Kylian', 'Mbappé'),
(29, 'Antoine', 'Griezmann'),
(30, 'Paul', 'Pogba'),
(31, 'N''Golo', 'Kanté'),
(32, 'Raphaël', 'Varane'),
(33, 'Hugo', 'Lloris'),
(34, 'Lucas', 'Hernández'),

-- España 2010
(35, 'Andrés', 'Iniesta'),
(36, 'Xavi', 'Hernández'),
(37, 'Iker', 'Casillas'),
(38, 'Sergio', 'Ramos'),
(39, 'Carles', 'Puyol'),
(40, 'David', 'Villa'),
(41, 'Sergio', 'Busquets'),

-- Alemania 2014
(42, 'Manuel', 'Neuer'),
(43, 'Thomas', 'Müller'),
(44, 'Toni', 'Kroos'),
(45, 'Philipp', 'Lahm'),
(46, 'Mats', 'Hummels'),
(47, 'Miroslav', 'Klose'),
(48, 'Bastian', 'Schweinsteiger'),
-- Italia 2006
(49, 'Gianluigi', 'Buffon'),
(50, 'Fabio', 'Cannavaro'),
(51, 'Alessandro', 'Nesta'),
(52, 'Gianluca', 'Zambrotta'),
(53, 'Andrea', 'Pirlo'),
(54, 'Gennaro', 'Gattuso'),
(55, 'Francesco', 'Totti'),
(56, 'Alessandro', 'Del Piero'),
-- Inglaterra 1966
(57, 'Gordon', 'Banks'),
(58, 'Bobby', 'Moore'),
(59, 'Jack', 'Charlton'),
(60, 'Bobby', 'Charlton'),
(61, 'Nobby', 'Stiles'),
(62, 'Martin', 'Peters'),
(63, 'Geoff', 'Hurst'),
-- Uruguay 1950
(64, 'Roque', 'Máspoli'),
(65, 'Matías', 'González'),
(66, 'Schubert', 'Gambetta'),
(67, 'Obdulio', 'Varela'),
(68, 'Juan Alberto', 'Schiaffino'),
(69, 'Alcides', 'Ghiggia'),
(70, 'Óscar', 'Míguez'),
-- Países Bajos 2010
(71, 'Maarten', 'Stekelenburg'),
(72, 'John', 'Heitinga'),
(73, 'Giovanni', 'van Bronckhorst'),
(74, 'Mark', 'van Bommel'),
(75, 'Wesley', 'Sneijder'),
(76, 'Arjen', 'Robben'),
(77, 'Robin', 'van Persie'),
-- Portugal 2016
(78, 'Rui', 'Patrício'),
(79, 'Pepe', 'Ferreira'),
(80, 'José', 'Fonte'),
(81, 'Raphaël', 'Guerreiro'),
(82, 'João', 'Moutinho'),
(83, 'William', 'Carvalho'),
(84, 'Nani', 'Almeida'),
(85, 'Cristiano', 'Ronaldo'),
-- Croacia 2018
(86, 'Danijel', 'Subašić'),
(87, 'Dejan', 'Lovren'),
(88, 'Domagoj', 'Vida'),
(89, 'Luka', 'Modrić'),
(90, 'Ivan', 'Rakitić'),
(91, 'Marcelo', 'Brozović'),
(92, 'Ivan', 'Perišić'),
(93, 'Mario', 'Mandžukić');

-- Plantel Jugadores (Detalle deportivo por participación)
INSERT INTO `plantel_jugadores` (`plantel_id`, `jugador_id`, `posicion`, `dorsal`, `valoracion`) VALUES
-- Plantel 1: Argentina 1986
(1, 2, 'ARQ', 18, 86),
(1, 4, 'DEF', 5, 85),
(1, 5, 'DEF', 19, 87),
(1, 8, 'DEF', 16, 83),
(1, 7, 'MED', 2, 85),
(1, 3, 'MED', 7, 88),
(1, 1, 'MED', 10, 98),
(1, 6, 'DEL', 11, 87),

-- Plantel 2: Argentina 2022
(2, 10, 'ARQ', 23, 91),
(2, 14, 'DEF', 26, 84),
(2, 12, 'DEF', 13, 88),
(2, 13, 'DEF', 19, 86),
(2, 15, 'DEF', 8, 83),
(2, 16, 'MED', 7, 86),
(2, 17, 'MED', 20, 87),
(2, 18, 'MED', 24, 86),
(2, 19, 'DEL', 11, 89),
(2, 9, 'DEL', 10, 97),
(2, 11, 'DEL', 9, 88),

-- Plantel 3: Brasil 2002
(3, 26, 'ARQ', 1, 87),
(3, 24, 'DEF', 2, 90),
(3, 25, 'DEF', 3, 89),
(3, 23, 'DEF', 6, 92),
(3, 27, 'MED', 8, 86),
(3, 21, 'MED', 11, 94),
(3, 22, 'DEL', 10, 93),
(3, 20, 'DEL', 9, 97),

-- Plantel 4: Francia 2018
(4, 33, 'ARQ', 1, 88),
(4, 32, 'DEF', 4, 88),
(4, 34, 'DEF', 21, 85),
(4, 31, 'MED', 13, 91),
(4, 30, 'MED', 6, 88),
(4, 29, 'DEL', 7, 89),
(4, 28, 'DEL', 10, 95),

-- Plantel 5: España 2010
(5, 37, 'ARQ', 1, 92),
(5, 38, 'DEF', 15, 91),
(5, 39, 'DEF', 5, 90),
(5, 41, 'MED', 16, 90),
(5, 36, 'MED', 8, 93),
(5, 35, 'MED', 6, 95),
(5, 40, 'DEL', 7, 92),

-- Plantel 6: Alemania 2014
(6, 42, 'ARQ', 1, 93),
(6, 45, 'DEF', 16, 91),
(6, 46, 'DEF', 5, 89),
(6, 48, 'MED', 7, 89),
(6, 44, 'MED', 18, 91),
(6, 43, 'DEL', 13, 90),
(6, 47, 'DEL', 11, 88),
-- Plantel 7: Italia 2006
(7, 49, 'ARQ', 1, 94),
(7, 50, 'DEF', 5, 93),
(7, 51, 'DEF', 13, 90),
(7, 52, 'DEF', 19, 88),
(7, 53, 'MED', 21, 93),
(7, 54, 'MED', 8, 88),
(7, 55, 'DEL', 10, 91),
(7, 56, 'DEL', 7, 90),
-- Plantel 8: Inglaterra 1966
(8, 57, 'ARQ', 1, 91),
(8, 58, 'DEF', 6, 92),
(8, 59, 'DEF', 5, 87),
(8, 60, 'MED', 9, 93),
(8, 61, 'MED', 4, 86),
(8, 62, 'MED', 16, 86),
(8, 63, 'DEL', 10, 90),
-- Plantel 9: Uruguay 1950
(9, 64, 'ARQ', 1, 88),
(9, 65, 'DEF', 2, 86),
(9, 66, 'DEF', 4, 87),
(9, 67, 'MED', 5, 92),
(9, 68, 'MED', 10, 92),
(9, 69, 'DEL', 7, 90),
(9, 70, 'DEL', 9, 88),
-- Plantel 10: Países Bajos 2010
(10, 71, 'ARQ', 1, 86),
(10, 72, 'DEF', 3, 84),
(10, 73, 'DEF', 5, 86),
(10, 74, 'MED', 6, 86),
(10, 75, 'MED', 10, 92),
(10, 76, 'DEL', 11, 91),
(10, 77, 'DEL', 9, 90),
-- Plantel 11: Portugal 2016
(11, 78, 'ARQ', 1, 87),
(11, 79, 'DEF', 3, 89),
(11, 80, 'DEF', 4, 84),
(11, 81, 'DEF', 5, 84),
(11, 82, 'MED', 8, 86),
(11, 83, 'MED', 14, 84),
(11, 84, 'DEL', 17, 86),
(11, 85, 'DEL', 7, 96),
-- Plantel 12: Croacia 2018
(12, 86, 'ARQ', 23, 86),
(12, 87, 'DEF', 6, 85),
(12, 88, 'DEF', 21, 84),
(12, 89, 'MED', 10, 93),
(12, 90, 'MED', 7, 89),
(12, 91, 'MED', 11, 87),
(12, 92, 'DEL', 4, 87),
(12, 93, 'DEL', 17, 88);

-- ============================================================
-- 9. TABLAS DE LA GUÍA FINAL (SISTEMA CONECTADO & RANKING)
-- ============================================================

CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `alias` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `rol` ENUM('jugador', 'admin') NOT NULL DEFAULT 'jugador',
  `creado_en` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `juegos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `descripcion` TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `partidas_ranking` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `usuario_id` INT NOT NULL,
  `juego_id` INT NOT NULL,
  `puntos` INT NOT NULL,
  `duracion_segundos` INT NOT NULL DEFAULT 0,
  `fecha` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`juego_id`) REFERENCES `juegos`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `juegos` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Modo Draft Táctico', 'Sorteo histórico de selecciones y mundiales'),
(2, 'Modo DT & Partidos', 'Simulación en vivo con decisiones tácticas'),
(3, 'Foco Football Skills', 'Desafío de penales, tiros libres y habilidades rápidas')
ON DUPLICATE KEY UPDATE `nombre` = VALUES(`nombre`);

INSERT INTO `usuarios` (`id`, `alias`, `password_hash`, `rol`) VALUES
(1, 'admin', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'admin'),
(2, 'jugador', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador'),
(12, 'Luna', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador'),
(8, 'Nico', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador')
ON DUPLICATE KEY UPDATE `alias` = VALUES(`alias`);

INSERT INTO `partidas_ranking` (`id`, `usuario_id`, `juego_id`, `puntos`, `duracion_segundos`, `fecha`) VALUES
(1, 12, 3, 120, 45, '2026-11-20 10:00:00'),
(2, 8, 3, 90, 50, '2026-11-20 10:15:00'),
(3, 2, 1, 85, 120, '2026-11-20 10:30:00')
ON DUPLICATE KEY UPDATE `puntos` = VALUES(`puntos`);

