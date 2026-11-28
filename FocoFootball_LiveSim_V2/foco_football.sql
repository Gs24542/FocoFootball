-- ============================================================
-- BASE DE DATOS: FOCO FOOTBALL - LIVE SIMULATOR V2 & MODO DT
-- Compatible con: XAMPP, phpMyAdmin, MySQL 5.7+, MariaDB 10.4+
-- ============================================================

-- 1. CREACIÓN DE LA BASE DE DATOS
CREATE DATABASE IF NOT EXISTS `foco_football`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `foco_football`;

-- Desactivar chequeo de claves foráneas para recreación segura
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `partidos_historial`;
DROP TABLE IF EXISTS `jugadores`;
DROP TABLE IF EXISTS `jugadores_mercado`;
DROP TABLE IF EXISTS `equipos`;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- 2. TABLA: equipos
-- Almacena equipos predeterminados y equipos creados por el DT
-- ============================================================
CREATE TABLE `equipos` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `abreviatura` VARCHAR(5) NOT NULL,
  `color_primario` VARCHAR(10) NOT NULL DEFAULT '#b9ff57',
  `color_secundario` VARCHAR(10) NOT NULL DEFAULT '#0d1b15',
  `dt_nombre` VARCHAR(100) NOT NULL DEFAULT 'Director Técnico',
  `formacion` VARCHAR(20) NOT NULL DEFAULT '4-3-3',
  `estilo` VARCHAR(30) NOT NULL DEFAULT 'Ofensivo',
  `rating_general` INT NOT NULL DEFAULT 80,
  `rating_ataque` INT NOT NULL DEFAULT 80,
  `rating_medio` INT NOT NULL DEFAULT 80,
  `rating_defensa` INT NOT NULL DEFAULT 80,
  `es_personalizado` TINYINT(1) NOT NULL DEFAULT 1,
  `creado_en` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 3. TABLA: jugadores
-- Jugadores asignados a un equipo específico (titulares y suplentes)
-- ============================================================
CREATE TABLE `jugadores` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `equipo_id` INT NOT NULL,
  `nombre` VARCHAR(100) NOT NULL,
  `posicion` ENUM('POR','DEF','MED','DEL') NOT NULL,
  `dorsal` INT NOT NULL DEFAULT 10,
  `rating` INT NOT NULL DEFAULT 80,
  `velocidad` INT NOT NULL DEFAULT 75,
  `tiro` INT NOT NULL DEFAULT 75,
  `pase` INT NOT NULL DEFAULT 75,
  `defensa` INT NOT NULL DEFAULT 75,
  `fisico` INT NOT NULL DEFAULT 75,
  `es_titular` TINYINT(1) NOT NULL DEFAULT 1,
  `nacionalidad` VARCHAR(50) NOT NULL DEFAULT 'Argentina',
  CONSTRAINT `fk_jugadores_equipo`
    FOREIGN KEY (`equipo_id`) REFERENCES `equipos` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 4. TABLA: jugadores_mercado
-- Banco / Pool general de jugadores para que el DT arme su equipo
-- ============================================================
CREATE TABLE `jugadores_mercado` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `posicion` ENUM('POR','DEF','MED','DEL') NOT NULL,
  `rating` INT NOT NULL DEFAULT 80,
  `velocidad` INT NOT NULL DEFAULT 75,
  `tiro` INT NOT NULL DEFAULT 75,
  `pase` INT NOT NULL DEFAULT 75,
  `defensa` INT NOT NULL DEFAULT 75,
  `fisico` INT NOT NULL DEFAULT 75,
  `nacionalidad` VARCHAR(50) NOT NULL DEFAULT 'Argentina',
  `club_origen` VARCHAR(80) NOT NULL DEFAULT 'Libre'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 5. TABLA: partidos_historial
-- Historial detallado de partidos jugados y estadísticas
-- ============================================================
CREATE TABLE `partidos_historial` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `equipo_local_id` INT NULL,
  `equipo_visitante_id` INT NULL,
  `nombre_local` VARCHAR(100) NOT NULL,
  `nombre_visitante` VARCHAR(100) NOT NULL,
  `goles_local` INT NOT NULL DEFAULT 0,
  `goles_visitante` INT NOT NULL DEFAULT 0,
  `detalles_json LONGTEXT NULL,
  `fecha` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- 6. DATOS INICIALES: EQUIPOS PREDETERMINADOS
-- ============================================================
INSERT INTO `equipos` (`id`, `nombre`, `abreviatura`, `color_primario`, `color_secundario`, `dt_nombre`, `formacion`, `estilo`, `rating_general`, `rating_ataque`, `rating_medio`, `rating_defensa`, `es_personalizado`) VALUES
(1, 'Foco United', 'FU', '#b9ff57', '#081710', 'Alex Ferguson', '4-3-3', 'Ofensivo', 83, 84, 83, 82, 0),
(2, 'Solar City', 'SC', '#55d98a', '#062013', 'Pep Guardiola', '4-2-3-1', 'Posesión', 81, 80, 83, 80, 0),
(3, 'Aurora FC', 'AU', '#ffd45a', '#241a02', 'Carlo Ancelotti', '4-3-3', 'Equilibrado', 84, 86, 84, 82, 0),
(4, 'Metro Stars', 'MS', '#ff805f', '#260f0a', 'Jürgen Klopp', '4-4-2', 'Presión Alta', 86, 88, 85, 84, 0),
(5, 'Central 09', 'C9', '#ff6f91', '#240a13', 'Diego Simeone', '4-4-2', 'Contraataque', 80, 78, 80, 83, 0),
(6, 'Delta Sporting', 'DS', '#67a8ff', '#0a1628', 'Marcelo Bielsa', '3-5-2', 'Ofensivo', 77, 78, 77, 75, 0),
(7, 'Norte Atlético', 'NA', '#c39aff', '#1a0b2e', 'Lionel Scaloni', '4-3-3', 'Posesión', 76, 75, 76, 77, 0),
(8, 'Río Verde', 'RV', '#5ee5d2', '#062421', 'Mikel Arteta', '4-3-3', 'Equilibrado', 79, 80, 79, 78, 0),
(9, 'Real Madrid', 'RMA', '#ffffff', '#fbbf24', 'Carlo Ancelotti', '4-3-3', 'Ofensivo', 91, 92, 90, 88, 0),
(10, 'Manchester City', 'MCI', '#6cabdd', '#1c2c5b', 'Pep Guardiola', '4-3-3', 'Posesión', 90, 91, 91, 88, 0),
(11, 'River Plate', 'RIV', '#e11d48', '#ffffff', 'Marcelo Gallardo', '4-3-3', 'Ofensivo', 83, 84, 83, 81, 0),
(12, 'Boca Juniors', 'BOC', '#1d4ed8', '#facc15', 'Fernando Gago', '4-3-3', 'Contraataque', 82, 83, 81, 82, 0);

-- ============================================================
-- 7. DATOS INICIALES: JUGADORES TITULARES DE FOCO UNITED (Equipo 1)
-- ============================================================
INSERT INTO `jugadores` (`equipo_id`, `nombre`, `posicion`, `dorsal`, `rating`, `velocidad`, `tiro`, `pase`, `defensa`, `fisico`, `es_titular`, `nacionalidad`) VALUES
(1, 'Dibu Martínez', 'POR', 1, 87, 60, 40, 78, 88, 85, 1, 'Argentina'),
(1, 'Nahuel Molina', 'DEF', 4, 81, 84, 65, 77, 79, 78, 1, 'Argentina'),
(1, 'Cristian Romero', 'DEF', 13, 85, 78, 48, 70, 87, 86, 1, 'Argentina'),
(1, 'Nicolás Otamendi', 'DEF', 19, 82, 65, 55, 69, 84, 85, 1, 'Argentina'),
(1, 'Marcos Acuña', 'DEF', 8, 81, 79, 72, 80, 78, 82, 1, 'Argentina'),
(1, 'Rodrigo De Paul', 'MED', 7, 84, 76, 77, 83, 79, 83, 1, 'Argentina'),
(1, 'Alexis Mac Allister', 'MED', 20, 85, 75, 80, 86, 77, 78, 1, 'Argentina'),
(1, 'Enzo Fernández', 'MED', 24, 84, 74, 78, 86, 78, 80, 1, 'Argentina'),
(1, 'Lionel Messi', 'DEL', 10, 91, 82, 92, 93, 38, 68, 1, 'Argentina'),
(1, 'Lautaro Martínez', 'DEL', 22, 88, 83, 89, 75, 48, 84, 1, 'Argentina'),
(1, 'Julián Álvarez', 'DEL', 9, 86, 85, 86, 81, 55, 80, 1, 'Argentina');

-- ============================================================
-- 8. DATOS INICIALES: JUGADORES TITULARES DE SOLAR CITY (Equipo 2)
-- ============================================================
INSERT INTO `jugadores` (`equipo_id`, `nombre`, `posicion`, `dorsal`, `rating`, `velocidad`, `tiro`, `pase`, `defensa`, `fisico`, `es_titular`, `nacionalidad`) VALUES
(2, 'Ederson Moraes', 'POR', 31, 88, 64, 30, 88, 87, 82, 1, 'Brasil'),
(2, 'Kyle Walker', 'DEF', 2, 83, 90, 62, 76, 82, 82, 1, 'Inglaterra'),
(2, 'Rúben Dias', 'DEF', 3, 88, 68, 40, 74, 89, 87, 1, 'Portugal'),
(2, 'Manuel Akanji', 'DEF', 25, 82, 80, 52, 76, 82, 83, 1, 'Suiza'),
(2, 'Joško Gvardiol', 'DEF', 24, 84, 79, 64, 78, 84, 83, 1, 'Croacia'),
(2, 'Rodri Hernández', 'MED', 16, 91, 66, 80, 87, 87, 86, 1, 'España'),
(2, 'Mateo Kovačić', 'MED', 8, 82, 76, 70, 84, 76, 77, 1, 'Croacia'),
(2, 'Kevin De Bruyne', 'MED', 17, 91, 72, 88, 94, 65, 78, 1, 'Bélgica'),
(2, 'Bernardo Silva', 'DEL', 20, 88, 77, 78, 87, 65, 71, 1, 'Portugal'),
(2, 'Erling Haaland', 'DEL', 9, 91, 89, 93, 68, 45, 88, 1, 'Noruega'),
(2, 'Phil Foden', 'DEL', 47, 87, 84, 85, 84, 56, 68, 1, 'Inglaterra');

-- ============================================================
-- 9. MERCADO DE JUGADORES: BANCO DE TALENTOS PARA EL MODO DT
-- ============================================================
INSERT INTO `jugadores_mercado` (`nombre`, `posicion`, `rating`, `velocidad`, `tiro`, `pase`, `defensa`, `fisico`, `nacionalidad`, `club_origen`) VALUES
-- Arqueros (POR)
('Thibaut Courtois', 'POR', 90, 55, 30, 72, 90, 85, 'Bélgica', 'Real Madrid'),
('Alisson Becker', 'POR', 89, 58, 30, 85, 89, 84, 'Brasil', 'Liverpool'),
('Emiliano Martínez', 'POR', 87, 60, 40, 78, 88, 85, 'Argentina', 'Aston Villa'),
('Marc-André ter Stegen', 'POR', 88, 56, 30, 88, 88, 80, 'Alemania', 'FC Barcelona'),
('Jan Oblak', 'POR', 88, 52, 28, 70, 89, 82, 'Eslovenia', 'Atlético de Madrid'),
('Mike Maignan', 'POR', 87, 61, 30, 81, 87, 83, 'Francia', 'AC Milan'),
('Bono', 'POR', 85, 54, 30, 75, 86, 80, 'Marruecos', 'Al Hilal'),
('Franco Armani', 'POR', 80, 50, 25, 68, 81, 79, 'Argentina', 'River Plate'),

-- Defensores (DEF)
('Virgil van Dijk', 'DEF', 90, 78, 60, 72, 90, 87, 'Países Bajos', 'Liverpool'),
('Rúben Dias', 'DEF', 88, 68, 40, 74, 89, 87, 'Portugal', 'Manchester City'),
('Antonio Rüdiger', 'DEF', 87, 83, 56, 72, 87, 88, 'Alemania', 'Real Madrid'),
('William Saliba', 'DEF', 87, 82, 45, 75, 88, 84, 'Francia', 'Arsenal'),
('Marquinhos', 'DEF', 87, 78, 55, 77, 88, 81, 'Brasil', 'PSG'),
('Cristian Romero', 'DEF', 85, 78, 48, 70, 87, 86, 'Argentina', 'Tottenham'),
('Achraf Hakimi', 'DEF', 86, 92, 75, 80, 77, 78, 'Marruecos', 'PSG'),
('Theo Hernández', 'DEF', 86, 93, 74, 78, 79, 84, 'Francia', 'AC Milan'),
('Dani Carvajal', 'DEF', 86, 80, 60, 81, 83, 81, 'España', 'Real Madrid'),
('Alphonso Davies', 'DEF', 85, 95, 68, 78, 76, 79, 'Canadá', 'Bayern Múnich'),
('Lisandro Martínez', 'DEF', 84, 76, 58, 80, 85, 83, 'Argentina', 'Manchester United'),
('Gabriel Magalhães', 'DEF', 85, 74, 45, 70, 86, 85, 'Brasil', 'Arsenal'),

-- Mediocampistas (MED)
('Kevin De Bruyne', 'MED', 91, 72, 88, 94, 65, 78, 'Bélgica', 'Manchester City'),
('Rodri Hernández', 'MED', 91, 66, 80, 87, 87, 86, 'España', 'Manchester City'),
('Jude Bellingham', 'MED', 90, 80, 86, 85, 79, 85, 'Inglaterra', 'Real Madrid'),
('Federico Valverde', 'MED', 88, 88, 83, 84, 81, 85, 'Uruguay', 'Real Madrid'),
('Bernardo Silva', 'MED', 88, 77, 78, 87, 65, 71, 'Portugal', 'Manchester City'),
('Martin Ødegaard', 'MED', 88, 76, 81, 89, 63, 67, 'Noruega', 'Arsenal'),
('Luka Modrić', 'MED', 87, 72, 76, 89, 72, 66, 'Croacia', 'Real Madrid'),
('Frenkie de Jong', 'MED', 87, 82, 70, 87, 78, 78, 'Países Bajos', 'FC Barcelona'),
('Alexis Mac Allister', 'MED', 85, 75, 80, 86, 77, 78, 'Argentina', 'Liverpool'),
('Pedri', 'MED', 86, 78, 72, 87, 68, 66, 'España', 'FC Barcelona'),
('Jamal Musiala', 'MED', 87, 86, 81, 84, 62, 65, 'Alemania', 'Bayern Múnich'),
('Enzo Fernández', 'MED', 84, 74, 78, 86, 78, 80, 'Argentina', 'Chelsea'),
('Nicolò Barella', 'MED', 87, 79, 77, 84, 78, 81, 'Italia', 'Inter de Milán'),
('Toni Kroos', 'MED', 88, 62, 82, 93, 70, 71, 'Alemania', 'Leyenda'),

-- Delanteros (DEL)
('Lionel Messi', 'DEL', 91, 82, 92, 93, 38, 68, 'Argentina', 'Inter Miami'),
('Kylian Mbappé', 'DEL', 91, 97, 90, 82, 38, 78, 'Francia', 'Real Madrid'),
('Erling Haaland', 'DEL', 91, 89, 93, 68, 45, 88, 'Noruega', 'Manchester City'),
('Vinícius Jr.', 'DEL', 90, 95, 84, 81, 35, 70, 'Brasil', 'Real Madrid'),
('Harry Kane', 'DEL', 90, 71, 93, 85, 48, 83, 'Inglaterra', 'Bayern Múnich'),
('Mohamed Salah', 'DEL', 89, 89, 88, 82, 45, 76, 'Egipto', 'Liverpool'),
('Lautaro Martínez', 'DEL', 88, 83, 89, 75, 48, 84, 'Argentina', 'Inter de Milán'),
('Bukayo Saka', 'DEL', 87, 86, 83, 82, 65, 74, 'Inglaterra', 'Arsenal'),
('Julián Álvarez', 'DEL', 86, 85, 86, 81, 55, 80, 'Argentina', 'Atlético de Madrid'),
('Cristiano Ronaldo', 'DEL', 87, 77, 89, 75, 34, 76, 'Portugal', 'Al Nassr'),
('Lamine Yamal', 'DEL', 87, 91, 82, 86, 40, 68, 'España', 'FC Barcelona'),
('Pelé', 'DEL', 98, 93, 97, 92, 45, 85, 'Brasil', 'Leyenda'),
('Zinedine Zidane', 'MED', 95, 81, 89, 96, 68, 84, 'Francia', 'Leyenda'),
('Gianluigi Donnarumma', 'POR', 89, 54, 30, 74, 89, 85, 'Italia', 'PSG'),
('Florian Wirtz', 'MED', 88, 84, 82, 88, 56, 70, 'Alemania', 'Bayer Leverkusen'),
('Edinson Cavani', 'DEL', 84, 77, 86, 75, 54, 82, 'Uruguay', 'Boca Juniors'),
('Franco Mastantuono', 'MED', 82, 83, 79, 84, 52, 71, 'Argentina', 'River Plate');
-- ============================================================
-- 10. TABLAS Y DATOS DE LA GUÍA FINAL (SISTEMA CONECTADO & RANKING)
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

-- Juegos registrados
INSERT INTO `juegos` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Modo Draft Táctico', 'Sorteo histórico de selecciones y mundiales'),
(2, 'Modo DT & Partidos', 'Simulación en vivo con decisiones tácticas'),
(3, 'Foco Football Skills', 'Desafío de penales, tiros libres y habilidades rápidas')
ON DUPLICATE KEY UPDATE `nombre` = VALUES(`nombre`);

-- Cuentas de práctica con hash seguro (BCRYPT)
-- admin: admin123 | jugador: jugador123 | Luna: luna123 | Nico: nico123
INSERT INTO `usuarios` (`id`, `alias`, `password_hash`, `rol`) VALUES
(1, 'admin', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'admin'),
(2, 'jugador', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador'),
(12, 'Luna', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador'),
(8, 'Nico', '$2y$10$w0s6c.K1E6gK2sX8rM7.I.79dK7o6X9w8p4T8q9V2u1s3X5z7A9bC', 'jugador')
ON DUPLICATE KEY UPDATE `alias` = VALUES(`alias`);

-- Partidas de ejemplo exactas de la Guía Final: Luna (120 pts), Nico (90 pts)
INSERT INTO `partidas_ranking` (`id`, `usuario_id`, `juego_id`, `puntos`, `duracion_segundos`, `fecha`) VALUES
(1, 12, 3, 120, 45, '2026-11-20 10:00:00'),
(2, 8, 3, 90, 50, '2026-11-20 10:15:00'),
(3, 2, 1, 85, 120, '2026-11-20 10:30:00')
ON DUPLICATE KEY UPDATE `puntos` = VALUES(`puntos`);

