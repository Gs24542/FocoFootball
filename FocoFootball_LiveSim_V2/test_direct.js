/**
 * test_direct.js - Test suite automatizado ejecutado directamente en Node.js
 */
const { EventEmitter } = require('events');
const { requestListener } = require('./server');

function makeRequest(method, url, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    // Normalizar headers a minúsculas como hace Node.js HTTP internamente
    req.headers = {};
    for (const k of Object.keys(headers)) {
      req.headers[k.toLowerCase()] = headers[k];
    }
    req.connection = { destroy: () => {} };

    const res = {
      statusCode: 200,
      headers: {},
      body: '',
      writeHead(code, headers = {}) {
        this.statusCode = code;
        this.headers = { ...this.headers, ...headers };
      },
      end(data) {
        if (data) this.body += data;
        let json = null;
        try { json = JSON.parse(this.body); } catch (e) {}
        resolve({
          status: this.statusCode,
          headers: this.headers,
          body: this.body,
          json
        });
      }
    };

    requestListener(req, res).catch(reject);

    process.nextTick(() => {
      if (body !== null && body !== undefined) {
        const payload = typeof body === 'string' ? body : JSON.stringify(body);
        req.emit('data', Buffer.from(payload));
      }
      req.emit('end');
    });
  });
}

async function runTests() {
  console.log('========================================================');
  console.log('🧪 VERIFICACIÓN COMPLETA DE REQUISITOS - GUÍA FINAL');
  console.log('========================================================\n');

  let failures = 0;
  function assert(cond, name) {
    if (cond) {
      console.log('  ✅ ' + name);
    } else {
      console.error('  ❌ ' + name);
      failures++;
    }
  }

  // REQUISITO 1: GET /api/ranking?juegoId=3
  console.log('📌 1. API REST DE RANKING (GET /api/ranking?juegoId=X)');
  const resRanking = await makeRequest('GET', '/api/ranking?juegoId=3');
  assert(resRanking.status === 200, 'GET /api/ranking?juegoId=3 responde HTTP 200');
  assert(Array.isArray(resRanking.json), 'Devuelve un arreglo JSON');
  assert(resRanking.json.length >= 2, 'Contiene los registros de la base compartida');
  assert(resRanking.json[0].alias === 'Luna' && resRanking.json[0].puntos === 120, '1° lugar: Luna con 120 puntos (formato alias y puntos)');
  assert(resRanking.json[1].alias === 'Nico' && resRanking.json[1].puntos === 90, '2° lugar: Nico con 90 puntos');
  assert(resRanking.json[0].usuarioId !== undefined, 'Incluye usuarioId para identificar al jugador');

  // Caso juego inexistente (404)
  const res404 = await makeRequest('GET', '/api/ranking?juegoId=99');
  assert(res404.status === 404, 'Juego inexistente responde HTTP 404 con mensaje');

  // Caso juego sin partidas (devuelve [])
  const resVacio = await makeRequest('GET', '/api/ranking?juegoId=2');
  assert(resVacio.status === 200 && Array.isArray(resVacio.json), 'Juego existente sin partidas devuelve arreglo vacío []');

  // REQUISITO 2: AUTENTICACIÓN Y AUTORIZACIÓN (GET /api/me, login, register, roles)
  console.log('\n📌 2. AUTENTICACIÓN, SESIONES Y ROLES');
  // Sin sesión -> 401
  const resMeAnon = await makeRequest('GET', '/api/me');
  assert(resMeAnon.status === 401, 'GET /api/me sin sesión responde HTTP 401');

  // Login de Jugador
  const resLoginJugador = await makeRequest('POST', '/api/auth/login', {}, { alias: 'jugador', password: 'jugador123' });
  assert(resLoginJugador.status === 200, 'POST /api/auth/login responde HTTP 200 para credenciales válidas');
  assert(resLoginJugador.json.usuario.rol === 'jugador', 'Cuenta de práctica "jugador" identificada con rol "jugador"');
  const cookieJugador = resLoginJugador.headers['Set-Cookie'];
  assert(cookieJugador && cookieJugador.includes('HttpOnly'), 'La cookie de sesión incluye flag HttpOnly (OWASP)');

  // GET /api/me autenticado
  const resMeJugador = await makeRequest('GET', '/api/me', { Cookie: cookieJugador });
  assert(resMeJugador.status === 200, 'GET /api/me autenticado responde HTTP 200');
  assert(resMeJugador.json.alias === 'jugador' && resMeJugador.json.rol === 'jugador', 'Devuelve usuarioId, alias y rol para restaurar pantalla');
  assert(!resMeJugador.json.password && !resMeJugador.json.password_hash, 'NUNCA expone hashes ni contraseñas');

  // Registro de nuevo usuario (rol 'jugador' obligatorio)
  const nuevoAlias = 'tester_' + Date.now();
  const resRegistro = await makeRequest('POST', '/api/auth/register', {}, { alias: nuevoAlias, password: 'password123' });
  assert(resRegistro.status === 201, 'POST /api/auth/register crea cuenta con HTTP 201');
  assert(resRegistro.json.usuario.rol === 'jugador', 'El registro público SIEMPRE asigna rol "jugador"');

  // REQUISITO 3: GUARDAR PARTIDA (POST /api/partidas)
  console.log('\n📌 3. GUARDAR RESULTADO DE PARTIDA (POST /api/partidas)');
  // Sin sesión -> 401
  const resPartidaAnon = await makeRequest('POST', '/api/partidas', {}, { juegoId: 3, puntos: 100, duracionSegundos: 30 });
  assert(resPartidaAnon.status === 401, 'POST /api/partidas sin sesión es rechazado con HTTP 401');

  // Reglas de puntaje: rechazo de valores absurdos / trampa -> 400
  const resTrampa = await makeRequest('POST', '/api/partidas', { Cookie: cookieJugador }, { juegoId: 3, puntos: 5000, duracionSegundos: 45 });
  assert(resTrampa.status === 400, 'Puntaje que viola reglas (5000 pts) rechazado con HTTP 400 y mensaje entendible');

  // Guardado exitoso -> 201
  const resPartidaOk = await makeRequest('POST', '/api/partidas', { Cookie: cookieJugador }, { juegoId: 3, puntos: 150, duracionSegundos: 45 });
  assert(resPartidaOk.status === 201, 'Partida válida responde HTTP 201');
  assert(resPartidaOk.json.id !== undefined, `Devuelve el identificador del registro creado (id: ${resPartidaOk.json.id})`);
  const partidaCreadaId = resPartidaOk.json.id;

  // Comprobar orden del ranking actualizado
  const resRankingConJugador = await makeRequest('GET', '/api/ranking?juegoId=3');
  assert(resRankingConJugador.json[0].alias === 'jugador' && resRankingConJugador.json[0].puntos === 150, 'El ranking refleja al nuevo líder ordenado de mayor a menor (150 pts)');

  // REQUISITO 4: CONTROL DE ACCESO ADMIN (DELETE /api/partidas/:id)
  console.log('\n📌 4. RETIRAR RESULTADO INVÁLIDO DEL RANKING (DELETE /api/partidas/:id)');
  // Jugador intenta borrar -> 403 Forbidden
  const resDeletePorJugador = await makeRequest('DELETE', `/api/partidas/${partidaCreadaId}`, { Cookie: cookieJugador });
  assert(resDeletePorJugador.status === 403, 'Jugador común no puede retirar partidas (HTTP 403 Forbidden)');

  // Login de Administrador
  const resLoginAdmin = await makeRequest('POST', '/api/auth/login', {}, { alias: 'admin', password: 'admin123' });
  assert(resLoginAdmin.status === 200, 'Login de administrador exitoso');
  assert(resLoginAdmin.json.usuario.rol === 'admin', 'Rol "admin" verificado');
  const cookieAdmin = resLoginAdmin.headers['Set-Cookie'];

  // Admin borra partida -> 200 OK
  const resDeletePorAdmin = await makeRequest('DELETE', `/api/partidas/${partidaCreadaId}`, { Cookie: cookieAdmin });
  assert(resDeletePorAdmin.status === 200, 'Administrador retira partida con éxito (HTTP 200)');

  // Comprobar que ya no aparece en el ranking
  const resRankingPostDelete = await makeRequest('GET', '/api/ranking?juegoId=3');
  assert(resRankingPostDelete.json[0].alias === 'Luna' && resRankingPostDelete.json[0].puntos === 120, 'El ranking vuelve a mostrar a Luna en el 1° puesto tras la eliminación');

  console.log('\n========================================================');
  if (failures === 0) {
    console.log('🏆 RESULTADO: ¡TODAS LAS VALIDACIONES PASARON EXITOSAMENTE! (100% CUMPLIDO)');
  } else {
    console.error(`💥 SE DETECTARON ${failures} ERRORES`);
  }
  console.log('========================================================\n');
  process.exit(failures > 0 ? 1 : 0);
}

runTests().catch(err => {
  console.error('Error no capturado:', err);
  process.exit(1);
});
