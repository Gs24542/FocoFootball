/**
 * server.js - Servidor Backend Completo (Node.js) para Foco Football LiveSim V2
 * Cumple estrictamente con todas las especificaciones de la "Guía Final":
 * 1. API REST: GET /api/ranking, POST /api/partidas, DELETE /api/partidas/:id
 * 2. Autenticación y Autorización (roles 'jugador' y 'admin', sesiones HttpOnly, hash seguro con salt)
 * 3. GET /api/me para restaurar sesión
 * 4. WebSocket Server en tiempo real (RFC 6455 nativo) que emite { tipo: "rankingActualizado", juegoId }
 * 5. Servidor HTTP estático para juego (index.html) y visor separado (visor.html)
 * 6. Soporte Multi-Equipo y CORS completo
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const url = require('url');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'ranking_db.json');

// Asegurar carpeta de datos
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// ================= GESTOR DE CONTRASEÑAS (OWASP CRYPTO) =================
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const keyBuffer = Buffer.from(key, 'hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(keyBuffer, derivedKey);
}

// ================= BASE DE DATOS LOCAL PERSISTENTE =================
function getInitialDb() {
  return {
    usuarios: [
      {
        id: 1,
        alias: 'admin',
        password_hash: hashPassword('admin123'),
        rol: 'admin',
        creado_en: '2026-11-20T10:00:00.000Z'
      },
      {
        id: 2,
        alias: 'jugador',
        password_hash: hashPassword('jugador123'),
        rol: 'jugador',
        creado_en: '2026-11-20T10:05:00.000Z'
      },
      {
        id: 12,
        alias: 'Luna',
        password_hash: hashPassword('luna123'),
        rol: 'jugador',
        creado_en: '2026-11-20T10:10:00.000Z'
      },
      {
        id: 8,
        alias: 'Nico',
        password_hash: hashPassword('nico123'),
        rol: 'jugador',
        creado_en: '2026-11-20T10:15:00.000Z'
      }
    ],
    juegos: [
      { id: 1, nombre: 'Modo Draft Táctico', descripcion: 'Sorteo histórico de planteles y mundiales' },
      { id: 2, nombre: 'Modo DT & Partidos', descripcion: 'Simulador dinámico con táctica en vivo' },
      { id: 3, nombre: 'Foco Football Skills', descripcion: 'Desafío de penales, tiros libres y jugadas rápidas' }
    ],
    partidas_ranking: [
      {
        id: 1,
        usuario_id: 12, // Luna
        juego_id: 3,
        puntos: 120,
        duracion_segundos: 45,
        fecha: '2026-11-20T11:00:00.000Z'
      },
      {
        id: 2,
        usuario_id: 8, // Nico
        juego_id: 3,
        puntos: 90,
        duracion_segundos: 50,
        fecha: '2026-11-20T11:15:00.000Z'
      },
      {
        id: 3,
        usuario_id: 2, // jugador
        juego_id: 1,
        puntos: 88,
        duracion_segundos: 120,
        fecha: '2026-11-20T11:20:00.000Z'
      }
    ],
    nextUserId: 13,
    nextPartidaId: 4
  };
}

let db = null;
function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } else {
      db = getInitialDb();
      saveDb();
    }
  } catch (err) {
    console.error('Error cargando DB local, inicializando:', err.message);
    db = getInitialDb();
  }
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('Error guardando DB local:', err.message);
  }
}

loadDb();

// ================= SESIONES EN MEMORIA =================
// Mapa token -> { userId, expiresAt, csrfToken }
const sessions = new Map();
const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 horas

function createSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  const csrfToken = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  sessions.set(token, { userId, expiresAt, csrfToken });
  return token;
}

function getSessionInfo(req) {
  // 1. De cookies
  let token = null;
  let fromCookie = false;
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const cookies = cookieHeader.split(';').map(c => c.trim());
    for (const c of cookies) {
      if (c.startsWith('session_token=')) {
        token = c.substring('session_token='.length);
        fromCookie = true;
        break;
      }
    }
  }

  // 2. De header Authorization Bearer si no está en cookie
  if (!token && req.headers.authorization) {
    const parts = req.headers.authorization.split(' ');
    if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
      token = parts[1];
      fromCookie = false;
    }
  }

  if (!token) return null;

  const session = sessions.get(token);
  if (!session) return null;

  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return null;
  }

  const user = db.usuarios.find(u => u.id === session.userId);
  if (!user) return null;

  return { user, token, csrfToken: session.csrfToken, fromCookie };
}

function getSessionUser(req) {
  const info = getSessionInfo(req);
  return info ? info.user : null;
}

function isHttpsRequest(req) {
  return Boolean(
    (req.socket && req.socket.encrypted) ||
    req.headers['x-forwarded-proto'] === 'https'
  );
}

function buildSessionCookie(token, maxAgeSeconds, req) {
  const secureFlag = isHttpsRequest(req) ? '; Secure' : '';
  return `session_token=${token}; Path=/; HttpOnly; SameSite=Lax${secureFlag}; Max-Age=${maxAgeSeconds}`;
}

function verifyCsrf(req, sessionInfo) {
  // Si la petición viene de un navegador (envía Origin o Sec-Fetch-Site) y usa cookie de sesión,
  // exigir el token CSRF válido en el encabezado X-CSRF-Token.
  if (!sessionInfo || !sessionInfo.fromCookie) return true;
  const hasBrowserContext = Boolean(req.headers.origin || req.headers['sec-fetch-site']);
  const sentCsrf = req.headers['x-csrf-token'];
  if (hasBrowserContext || sentCsrf !== undefined) {
    return typeof sentCsrf === 'string' && sentCsrf === sessionInfo.csrfToken;
  }
  return true;
}

// ================= CLIENTES WEBSOCKET =================
const wsClients = new Set();

function buildWsFrame(text) {
  const payload = Buffer.from(text, 'utf8');
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.from([0x81, len]);
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

function broadcastWs(data) {
  const messageStr = JSON.stringify(data);
  const frame = buildWsFrame(messageStr);
  for (const socket of wsClients) {
    try {
      if (socket.writable) {
        socket.write(frame);
      }
    } catch (err) {
      wsClients.delete(socket);
    }
  }
}

// ================= MIME TYPES =================
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.sql': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

// ================= HELPERS HTTP =================
function getCorsHeaders(req) {
  const origin = req && req.headers && req.headers.origin;
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, X-CSRF-Token'
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Credentials'] = 'true';
    headers['Vary'] = 'Origin';
  } else {
    headers['Access-Control-Allow-Origin'] = '*';
  }
  return headers;
}

function sendJson(res, statusCode, data, headers = {}, req = null) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...getCorsHeaders(req),
    ...headers
  });
  res.end(JSON.stringify(data, null, 2));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1e6) { // 1MB max
        req.connection.destroy();
        reject(new Error('Body too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('JSON mal formado'));
      }
    });
    req.on('error', reject);
  });
}

// ================= REQUEST LISTENER =================
const requestListener = async (req, res) => {
  const parsedUrl = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();
  const getQueryParam = (name) => parsedUrl.searchParams.get(name);

  // CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, getCorsHeaders(req));
    return res.end();
  }

  // ================= 1. API: GET /api/ranking?juegoId=3 =================
  if (pathname === '/api/ranking' && method === 'GET') {
    const juegoIdParam = parsedUrl.searchParams.get('juegoId');
    if (juegoIdParam === null || juegoIdParam === '') {
      return sendJson(res, 400, { error: 'Se requiere el parámetro juegoId. Ejemplo: /api/ranking?juegoId=3' });
    }

    const juegoId = parseInt(juegoIdParam, 10);
    const juegoExiste = db.juegos.some(j => j.id === juegoId);
    if (!juegoExiste) {
      return sendJson(res, 404, { error: `El juego con id ${juegoId} no existe.` });
    }

    // Filtrar partidas de este juego
    const partidasJuego = db.partidas_ranking.filter(p => p.juego_id === juegoId);

    if (partidasJuego.length === 0) {
      return sendJson(res, 200, []);
    }

    // Calcular el mejor puntaje de cada usuario en este juego
    // Si empatan, primero quien alcanzó ese puntaje antes (primera_fecha asc)
    const porUsuario = new Map();
    for (const p of partidasJuego) {
      const uId = p.usuario_id;
      const u = db.usuarios.find(user => user.id === uId);
      const alias = u ? u.alias : `Jugador #${uId}`;

      if (!porUsuario.has(uId)) {
        porUsuario.set(uId, {
          usuarioId: uId,
          alias: alias,
          puntos: p.puntos,
          primeraFecha: new Date(p.fecha).getTime()
        });
      } else {
        const actual = porUsuario.get(uId);
        if (p.puntos > actual.puntos) {
          actual.puntos = p.puntos;
          actual.primeraFecha = new Date(p.fecha).getTime();
        } else if (p.puntos === actual.puntos) {
          const pFecha = new Date(p.fecha).getTime();
          if (pFecha < actual.primeraFecha) {
            actual.primeraFecha = pFecha;
          }
        }
      }
    }

    // Ordenar de mayor a menor puntaje; desempate por primeraFecha asc
    const ranking = Array.from(porUsuario.values())
      .sort((a, b) => {
        if (b.puntos !== a.puntos) return b.puntos - a.puntos;
        return a.primeraFecha - b.primeraFecha;
      })
      .map(item => ({
        usuarioId: item.usuarioId,
        alias: item.alias,
        puntos: item.puntos
      }));

    return sendJson(res, 200, ranking);
  }

  // ================= 2. API: POST /api/partidas =================
  if (pathname === '/api/partidas' && method === 'POST') {
    // 2.1 Verificar autenticación en el servidor (no aceptar usuarioId enviado por el cliente)
    const sessionInfo = getSessionInfo(req);
    if (!sessionInfo) {
      return sendJson(res, 401, { error: 'No autenticado. Debes iniciar sesión para guardar una partida.' }, {}, req);
    }
    if (!verifyCsrf(req, sessionInfo)) {
      return sendJson(res, 403, { error: 'Token CSRF inválido o faltante.' }, {}, req);
    }
    const user = sessionInfo.user;

    try {
      const body = await parseJsonBody(req);
      const juegoId = parseInt(body.juegoId, 10);
      const puntos = parseInt(body.puntos, 10);
      const duracionSegundos = parseInt(body.duracionSegundos, 10);

      // Comprobar que el juego existe
      const juegoExiste = db.juegos.some(j => j.id === juegoId);
      if (!juegoExiste) {
        return sendJson(res, 400, { error: `El juego con id ${juegoId} no existe.` });
      }

      // Reglas de validación de resultado
      if (isNaN(puntos) || puntos < 0 || puntos > 500) {
        return sendJson(res, 400, {
          error: 'Puntaje inválido. Debe ser un número entero entre 0 y 500.'
        });
      }

      if (isNaN(duracionSegundos) || duracionSegundos < 5) {
        return sendJson(res, 400, {
          error: 'Duración inválida. Una partida válida debe durar al menos 5 segundos.'
        });
      }

      // El servidor determina el usuario y la fecha
      const nuevaPartida = {
        id: db.nextPartidaId++,
        usuario_id: user.id,
        juego_id: juegoId,
        puntos: puntos,
        duracion_segundos: duracionSegundos,
        fecha: new Date().toISOString()
      };

      db.partidas_ranking.push(nuevaPartida);
      saveDb();

      // Aviso WebSocket a todos los visores y pantallas conectadas
      broadcastWs({
        tipo: 'rankingActualizado',
        juegoId: juegoId
      });

      // Responder 201 y el identificador del registro creado
      return sendJson(res, 201, {
        id: nuevaPartida.id,
        mensaje: 'Partida guardada exitosamente'
      });
    } catch (err) {
      return sendJson(res, 400, { error: err.message || 'Error al procesar la solicitud' });
    }
  }

  // ================= 3. API: DELETE /api/partidas/:id =================
  if ((pathname.startsWith('/api/partidas/') || pathname === '/api/partidas') && method === 'DELETE') {
    const sessionInfo = getSessionInfo(req);
    if (!sessionInfo) {
      return sendJson(res, 401, { error: 'No autenticado. Inicie sesión para realizar esta operación.' }, {}, req);
    }
    if (!verifyCsrf(req, sessionInfo)) {
      return sendJson(res, 403, { error: 'Token CSRF inválido o faltante.' }, {}, req);
    }
    const user = sessionInfo.user;

    // Autorización: solo administrador
    if (user.rol !== 'admin') {
      return sendJson(res, 403, {
        error: 'Acceso denegado. Se requieren permisos de administrador para retirar resultados del ranking.'
      });
    }

    let partidaId = 0;
    if (pathname.startsWith('/api/partidas/')) {
      partidaId = parseInt(pathname.substring('/api/partidas/'.length), 10);
    } else if (parsedUrl.searchParams.get('id')) {
      partidaId = parseInt(parsedUrl.searchParams.get('id'), 10);
    }

    const idx = db.partidas_ranking.findIndex(p => p.id === partidaId);
    if (idx === -1) {
      return sendJson(res, 404, { error: `La partida con id ${partidaId} no existe en el ranking.` });
    }

    const juegoId = db.partidas_ranking[idx].juego_id;
    db.partidas_ranking.splice(idx, 1);
    saveDb();

    // Notificar por WebSocket a los visores
    broadcastWs({
      tipo: 'rankingActualizado',
      juegoId: juegoId
    });

    return sendJson(res, 200, {
      ok: true,
      mensaje: `Partida ${partidaId} retirada del ranking por el administrador.`
    });
  }

  // ================= 4. API: GET /api/me =================
  if (pathname === '/api/me' && method === 'GET') {
    const sessionInfo = getSessionInfo(req);
    if (!sessionInfo) {
      return sendJson(res, 401, { error: 'No hay sesión activa.' }, {}, req);
    }
    const user = sessionInfo.user;

    // Devuelve únicamente datos necesarios para la pantalla (NUNCA contraseña ni hashes)
    return sendJson(res, 200, {
      usuarioId: user.id,
      alias: user.alias,
      rol: user.rol,
      csrfToken: sessionInfo.csrfToken
    }, {}, req);
  }

  // ================= 5. API: POST /api/auth/register o /api/register =================
  if ((pathname === '/api/auth/register' || pathname === '/api/register') && method === 'POST') {
    try {
      const body = await parseJsonBody(req);
      const alias = (body.alias || '').trim();
      const password = (body.password || '').trim();

      if (!alias || alias.length < 3 || alias.length > 30) {
        return sendJson(res, 400, { error: 'El alias debe tener entre 3 y 30 caracteres.' });
      }

      if (!password || password.length < 4) {
        return sendJson(res, 400, { error: 'La contraseña debe tener al menos 4 caracteres.' });
      }

      const existe = db.usuarios.some(u => u.alias.toLowerCase() === alias.toLowerCase());
      if (existe) {
        return sendJson(res, 409, { error: `El alias '${alias}' ya está en uso. Elegí otro.` });
      }

      // El registro SIEMPRE crea cuenta con rol 'jugador'
      const nuevoUsuario = {
        id: db.nextUserId++,
        alias: alias,
        password_hash: hashPassword(password),
        rol: 'jugador',
        creado_en: new Date().toISOString()
      };

      db.usuarios.push(nuevoUsuario);
      saveDb();

      const sessionToken = createSession(nuevoUsuario.id);
      const sessionData = sessions.get(sessionToken);
      const cookieVal = buildSessionCookie(sessionToken, SESSION_DURATION_MS / 1000, req);

      return sendJson(res, 201, {
        success: true,
        mensaje: 'Cuenta de jugador creada con éxito',
        token: sessionToken,
        csrfToken: sessionData.csrfToken,
        usuario: {
          id: nuevoUsuario.id,
          alias: nuevoUsuario.alias,
          rol: nuevoUsuario.rol
        }
      }, { 'Set-Cookie': cookieVal }, req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message }, {}, req);
    }
  }

  // ================= 6. API: POST /api/auth/login o /api/login =================
  if ((pathname === '/api/auth/login' || pathname === '/api/login') && method === 'POST') {
    try {
      const body = await parseJsonBody(req);
      const alias = (body.alias || '').trim();
      const password = (body.password || '').trim();

      const user = db.usuarios.find(u => u.alias.toLowerCase() === alias.toLowerCase());
      if (!user || !verifyPassword(password, user.password_hash)) {
        return sendJson(res, 401, { error: 'Credenciales inválidas. Alias o contraseña incorrectos.' }, {}, req);
      }

      const sessionToken = createSession(user.id);
      const sessionData = sessions.get(sessionToken);
      const cookieVal = buildSessionCookie(sessionToken, SESSION_DURATION_MS / 1000, req);

      return sendJson(res, 200, {
        success: true,
        token: sessionToken,
        csrfToken: sessionData.csrfToken,
        usuario: {
          id: user.id,
          alias: user.alias,
          rol: user.rol
        }
      }, { 'Set-Cookie': cookieVal }, req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message }, {}, req);
    }
  }

  // ================= 7. API: POST /api/auth/logout o /api/logout =================
  if ((pathname === '/api/auth/logout' || pathname === '/api/logout') && method === 'POST') {
    const sessionInfo = getSessionInfo(req);
    if (sessionInfo && !verifyCsrf(req, sessionInfo)) {
      return sendJson(res, 403, { error: 'Token CSRF inválido o faltante.' }, {}, req);
    }
    if (sessionInfo && sessionInfo.token) {
      sessions.delete(sessionInfo.token);
    }
    const cookieVal = buildSessionCookie('', 0, req);
    return sendJson(res, 200, { success: true, mensaje: 'Sesión cerrada.' }, { 'Set-Cookie': cookieVal }, req);
  }

  // ================= 8. API: GET /api/juegos =================
  if (pathname === '/api/juegos' && method === 'GET') {
    return sendJson(res, 200, db.juegos);
  }

  // ================= 9. API: GET /api/partidas/todas (para panel admin) =================
  if (pathname === '/api/partidas/todas' && method === 'GET') {
    const juegoIdParam = parsedUrl.searchParams.get('juegoId');
    let list = db.partidas_ranking;
    if (juegoIdParam) {
      const jId = parseInt(juegoIdParam, 10);
      list = list.filter(p => p.juego_id === jId);
    }
    const resultado = list.map(p => {
      const u = db.usuarios.find(user => user.id === p.usuario_id);
      return {
        id: p.id,
        usuarioId: p.usuario_id,
        alias: u ? u.alias : `Usuario #${p.usuario_id}`,
        juegoId: p.juego_id,
        puntos: p.puntos,
        duracionSegundos: p.duracion_segundos,
        fecha: p.fecha
      };
    }).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    return sendJson(res, 200, resultado);
  }

  // ================= SERVIR ARCHIVOS ESTÁTICOS =================
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);

  // Seguridad contra directory traversal
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end('Acceso denegado');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Intentar agregar .html o devolver 404
      if (fs.existsSync(filePath + '.html')) {
        filePath = filePath + '.html';
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Archivo no encontrado');
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(filePath).pipe(res);
  });
};

const server = http.createServer(requestListener);

// ================= PROTOCOLO WEBSOCKET NATVO (RFC 6455) =================
server.on('upgrade', (req, socket, head) => {
  const parsedUrl = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  if (parsedUrl.pathname !== '/ws') {
    socket.destroy();
    return;
  }

  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }

  const acceptKey = crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');

  const responseHeaders = [
    'HTTP/1.1 101 Switching Protocols',
    'Upgrade: websocket',
    'Connection: Upgrade',
    `Sec-WebSocket-Accept: ${acceptKey}`,
    '\r\n'
  ];

  socket.write(responseHeaders.join('\r\n'));
  wsClients.add(socket);

  // Enviar mensaje de bienvenida
  const welcomeMsg = buildWsFrame(JSON.stringify({
    tipo: 'conectado',
    mensaje: 'Conexión WebSocket establecida con el servidor Foco Football'
  }));
  socket.write(welcomeMsg);

  // Manejar mensajes entrantes del cliente
  socket.on('data', buffer => {
    try {
      if (buffer.length < 2) return;
      const opcode = buffer[0] & 0x0f;

      // Opcode 8: Close
      if (opcode === 8) {
        wsClients.delete(socket);
        socket.end();
        return;
      }

      // Opcode 9: Ping -> Responder Pong (opcode 10)
      if (opcode === 9) {
        socket.write(Buffer.from([0x8a, 0x00]));
        return;
      }

      // Si envía texto (opcode 1)
      if (opcode === 1) {
        const isMasked = (buffer[1] & 0x80) !== 0;
        let payloadLen = buffer[1] & 0x7f;
        let offset = 2;
        if (payloadLen === 126) {
          payloadLen = buffer.readUInt16BE(2);
          offset = 4;
        } else if (payloadLen === 127) {
          payloadLen = Number(buffer.readBigUInt64BE(2));
          offset = 10;
        }
        if (isMasked) {
          const mask = buffer.slice(offset, offset + 4);
          offset += 4;
          const payload = buffer.slice(offset, offset + payloadLen);
          for (let i = 0; i < payload.length; i++) {
            payload[i] ^= mask[i % 4];
          }
        }
      }
    } catch (e) {
      // Ignorar frames mal formados
    }
  });

  socket.on('close', () => {
    wsClients.delete(socket);
  });

  socket.on('error', () => {
    wsClients.delete(socket);
  });
});

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`====================================================`);
    console.log(`⚽ FOCO FOOTBALL — SERVIDOR BACKEND ACTIVO`);
    console.log(`📡 HTTP & REST API : http://localhost:${PORT}`);
    console.log(`🏆 Visor Separado   : http://localhost:${PORT}/visor.html`);
    console.log(`⚡ WebSockets       : ws://localhost:${PORT}/ws`);
    console.log(`🌐 Acceso en Red    : http://0.0.0.0:${PORT}`);
    console.log(`====================================================`);
  });
}

module.exports = {
  server,
  requestListener,
  db,
  sessions,
  createSession,
  hashPassword,
  verifyPassword,
  broadcastWs
};
