/**
 * test_server.js - Suite de verificación automatizada de la Guía Final
 */
const http = require('http');

function request(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(body); } catch (e) {}
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body,
          json
        });
      });
    });
    req.on('error', reject);
    if (data) req.write(typeof data === 'string' ? data : JSON.stringify(data));
    req.end();
  });
}

async function runTests() {
  console.log('--- INICIANDO SUITE DE TESTS GUÍA FINAL ---');
  let failures = 0;

  function assert(condition, message) {
    if (condition) {
      console.log('✅ ' + message);
    } else {
      console.error('❌ ' + message);
      failures++;
    }
  }

  // 1. GET /api/ranking?juegoId=3
  const resRanking = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/ranking?juegoId=3',
    method: 'GET'
  });
  assert(resRanking.status === 200, `GET /api/ranking?juegoId=3 responde HTTP 200 (obtuvo ${resRanking.status})`);
  assert(Array.isArray(resRanking.json), 'GET /api/ranking devuelve un arreglo JSON');
  assert(resRanking.json.length >= 2, 'GET /api/ranking devuelve resultados');
  assert(resRanking.json[0].alias === 'Luna' && resRanking.json[0].puntos === 120, 'Primer lugar es Luna con 120 puntos (ejemplo de la guía)');
  assert(resRanking.json[1].alias === 'Nico' && resRanking.json[1].puntos === 90, 'Segundo lugar es Nico con 90 puntos (ejemplo de la guía)');

  // 2. GET /api/ranking?juegoId=99 (juego inexistente -> 404)
  const resRanking404 = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/ranking?juegoId=99',
    method: 'GET'
  });
  assert(resRanking404.status === 404, `GET /api/ranking?juegoId=99 responde 404 para juego inexistente (obtuvo ${resRanking404.status})`);

  // 3. GET /api/me sin sesión -> 401
  const resMeAnon = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/me',
    method: 'GET'
  });
  assert(resMeAnon.status === 401, `GET /api/me sin sesión responde 401 (obtuvo ${resMeAnon.status})`);

  // 4. POST /api/partidas sin sesión -> 401
  const resPartidaAnon = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/partidas',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { juegoId: 3, puntos: 100, duracionSegundos: 30 });
  assert(resPartidaAnon.status === 401, `POST /api/partidas sin sesión responde 401 (obtuvo ${resPartidaAnon.status})`);

  // 5. Iniciar sesión como 'jugador'
  const resLoginJugador = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { alias: 'jugador', password: 'jugador123' });
  assert(resLoginJugador.status === 200, `Login jugador responde 200 (obtuvo ${resLoginJugador.status})`);
  assert(resLoginJugador.json.usuario.rol === 'jugador', 'Usuario tiene rol "jugador"');

  const cookieJugador = resLoginJugador.headers['set-cookie'] ? resLoginJugador.headers['set-cookie'][0] : '';
  const tokenJugador = resLoginJugador.json.token;

  // 6. GET /api/me con sesión de jugador
  const resMeJugador = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/me',
    method: 'GET',
    headers: { 'Cookie': cookieJugador }
  });
  assert(resMeJugador.status === 200, `GET /api/me autenticado responde 200`);
  assert(resMeJugador.json.alias === 'jugador' && resMeJugador.json.rol === 'jugador', 'GET /api/me devuelve alias y rol');
  assert(!resMeJugador.json.password && !resMeJugador.json.password_hash, 'GET /api/me NO expone contraseñas ni hashes');

  // 7. POST /api/partidas con datos inválidos (trampa/número absurdo) -> 400
  const resTrampa = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/partidas',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Cookie': cookieJugador
    }
  }, { juegoId: 3, puntos: 5000, duracionSegundos: 45 });
  assert(resTrampa.status === 400, `POST /api/partidas con puntaje inválido (5000) es rechazado con HTTP 400`);

  // 8. POST /api/partidas válido -> 201
  const resPartidaOk = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/partidas',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Cookie': cookieJugador
    }
  }, { juegoId: 3, puntos: 150, duracionSegundos: 45 });
  assert(resPartidaOk.status === 201, `POST /api/partidas válido responde HTTP 201 (obtuvo ${resPartidaOk.status})`);
  assert(resPartidaOk.json.id !== undefined, `Responde con id creado: ${resPartidaOk.json.id}`);
  const nuevaPartidaId = resPartidaOk.json.id;

  // 9. Verificar que el ranking ahora incluye al jugador en el primer puesto (150 pts > 120 pts)
  const resRankingNuevo = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/ranking?juegoId=3',
    method: 'GET'
  });
  assert(resRankingNuevo.json[0].alias === 'jugador' && resRankingNuevo.json[0].puntos === 150, 'El ranking refleja la partida guardada');

  // 10. DELETE /api/partidas/:id intentado por JUGADOR -> 403 Forbidden!
  const resDeleteJugador = await request({
    hostname: 'localhost',
    port: 3000,
    path: `/api/partidas/${nuevaPartidaId}`,
    method: 'DELETE',
    headers: { 'Cookie': cookieJugador }
  });
  assert(resDeleteJugador.status === 403, `DELETE /api/partidas por jugador común responde 403 Forbidden (obtuvo ${resDeleteJugador.status})`);

  // 11. Iniciar sesión como 'admin'
  const resLoginAdmin = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/login',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, { alias: 'admin', password: 'admin123' });
  assert(resLoginAdmin.status === 200, `Login admin responde 200`);
  assert(resLoginAdmin.json.usuario.rol === 'admin', 'Usuario tiene rol "admin"');
  const cookieAdmin = resLoginAdmin.headers['set-cookie'] ? resLoginAdmin.headers['set-cookie'][0] : '';

  // 12. DELETE /api/partidas/:id ejecutado por ADMIN -> 200 OK!
  const resDeleteAdmin = await request({
    hostname: 'localhost',
    port: 3000,
    path: `/api/partidas/${nuevaPartidaId}`,
    method: 'DELETE',
    headers: { 'Cookie': cookieAdmin }
  });
  assert(resDeleteAdmin.status === 200, `DELETE /api/partidas por administrador responde 200 OK`);

  // 13. Verificar que la partida eliminada ya no está en el ranking
  const resRankingPostDelete = await request({
    hostname: 'localhost',
    port: 3000,
    path: '/api/ranking?juegoId=3',
    method: 'GET'
  });
  assert(resRankingPostDelete.json[0].alias === 'Luna' && resRankingPostDelete.json[0].puntos === 120, 'Luna vuelve al primer puesto tras borrar la partida');

  console.log(`\n========================================`);
  if (failures === 0) {
    console.log(`🎉 TODOS LOS TESTS PASARON EXITOSAMENTE (0 fallas)`);
  } else {
    console.error(`💥 SE ENCONTRARON ${failures} FALLAS`);
  }
  console.log(`========================================`);
  process.exit(failures > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Error fatal en tests:', err);
  process.exit(1);
});
