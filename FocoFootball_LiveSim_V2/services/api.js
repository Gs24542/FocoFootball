/**
 * services/api.js - Capa de comunicación Frontend <-> Backend
 * Cumple estrictamente con la especificación de PDF 1 (Págs 12, 13, 14, 15)
 * Soporta tanto el backend PHP (Apache en XAMPP) como el backend Node.js (Express en puerto 3000)
 */

// Intentar primero ruta relativa a Apache/PHP, luego puerto 3000 de Node
let API_MODE = 'php'; // 'php' o 'node'
const PHP_URL = './juego-futbol-api';
const NODE_HOST = (typeof window !== 'undefined' && window.location && window.location.hostname)
  ? window.location.hostname
  : 'localhost';
const NODE_URL = `http://${NODE_HOST}:3000/api`;

async function pedir(rutaPhp, rutaNode = null, opciones = {}) {
  // 1. Probar PHP (Apache)
  try {
    const url = `${PHP_URL}${rutaPhp}`;
    const respuesta = await fetch(url, opciones);
    if (respuesta.ok) {
      return await respuesta.json();
    }
  } catch (err) {}

  // 2. Probar Node.js (Express)
  if (rutaNode) {
    try {
      const url = `${NODE_URL}${rutaNode}`;
      const respuesta = await fetch(url, opciones);
      if (respuesta.ok) {
        return await respuesta.json();
      }
    } catch (err) {}
  }

  throw new Error('No se pudo conectar con el backend (Apache/PHP o Node.js)');
}

// 1. Obtener Selecciones
export function obtenerSelecciones() {
  return pedir('/selecciones.php', '/selecciones');
}

// 2. Obtener Sorteo aleatorio de Selección y Mundial (PDF 1 Pág 12)
export function obtenerSorteo() {
  return pedir('/sorteo.php', '/sorteo');
}

// 3. Obtener Jugadores de un plantel sorteado filtrado por posición (PDF 1 Pág 12)
export function obtenerJugadores(plantelId, posicion = '') {
  const pos = encodeURIComponent(posicion);
  return pedir(
    `/jugadores.php?plantel_id=${plantelId}&posicion=${pos}`,
    `/jugadores?plantel_id=${plantelId}&posicion=${pos}`
  );
}

// 4. Crear Partida nueva en la base de datos (PDF 1 Pág 12)
export function crearPartida(nombreEquipo, formacion) {
  return pedir('/partidas.php', '/partidas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre_equipo: nombreEquipo,
      formacion: formacion
    })
  });
}

// 5. Guardar Jugador elegido en un slot de la formación (PDF 1 Pág 12)
export function guardarJugador(partidaId, plantelJugadorId, slot) {
  return pedir('/guardar_jugador.php', '/guardar_jugador', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      partida_id: partidaId,
      plantel_jugador_id: plantelJugadorId,
      slot: slot
    })
  });
}

// 6. Cargar el equipo completo guardado en MySQL con JOINs (PDF 1 Pág 12)
export function cargarEquipo(partidaId) {
  return pedir(`/equipo.php?partida_id=${partidaId}`, `/equipo?partida_id=${partidaId}`);
}

// 7. Quitar jugador de un slot de la formación (PDF 1 Pág 12)
export function quitarJugador(partidaId, slot) {
  return pedir('/quitar_jugador.php', '/quitar_jugador', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      partida_id: partidaId,
      slot: slot
    })
  });
}

// 8. Guardar resultado de simulación de partido (PDF 1 Pág 13 y 16)
export function guardarResultado(partidaId, ronda, rival, golesFavor, golesContra) {
  return pedir('/guardar_resultado.php', '/guardar_resultado', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      partida_id: partidaId,
      ronda: ronda,
      rival: rival,
      goles_favor: golesFavor,
      goles_contra: golesContra
    })
  });
}

// 9. Estadísticas con JOIN, GROUP BY, AVG y HAVING (PDF 1 Pág 16-17)
export function obtenerEstadisticas() {
  return pedir('/estadisticas.php', '/estadisticas');
}
