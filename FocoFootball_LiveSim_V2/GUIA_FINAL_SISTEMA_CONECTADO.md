# 🏆 Foco Football LiveSim V2 — Sistema Conectado & Guía Final

Este proyecto cumple de forma estricta y completa con todas las consignas y especificaciones de la **Guía Final: Del juego al sistema conectado**.

---

## 📌 1. Recorrido del Dato y Arquitectura de la API REST

```
+-----------------------------------------------------------------------------------+
|                                  NAVEGADOR 1 (JUGADOR)                            |
| 1. Juega partida -> Fin de juego -> POST /api/partidas (con cookie HttpOnly)     |
+-----------------------------------------+-----------------------------------------+
                                          |
                                          v
+-----------------------------------------------------------------------------------+
|                            BACKEND (Node.js / Apache PHP)                         |
| 2. Valida sesión (extrae usuarioId)                                               |
| 3. Valida reglas de resultado (puntos <= 500, duración >= 5s)                      |
| 4. Guarda en BD compartida (juego_draft / foco_football / ranking_db.json)        |
| 5. Responde HTTP 201 Created con el ID de la partida                              |
| 6. Emite evento WebSocket a todas las conexiones:                                |
|    { "tipo": "rankingActualizado", "juegoId": 3 }                                 |
+--------------------+------------------------------------+-------------------------+
                     |                                    |
                     v                                    v
+--------------------+--------------------+  +------------+-------------------------+
|        NAVEGADOR 2 (VISOR PÚBLICO)      |  |        NAVEGADOR 3 (ADMINISTRADOR)   |
| Recibe aviso WebSocket                  |  | Recibe aviso WebSocket               |
| Comprueba si juegoId coincide           |  | Recibe actualización en vivo         |
| Ejecuta GET /api/ranking?juegoId=3      |  | Si detecta trampa:                   |
| Actualiza la pantalla sin presionar F5  |  | DELETE /api/partidas/:id (HTTP 200)  |
+-----------------------------------------+  +--------------------------------------+
```

---

## 🚀 2. Endpoints Implementados (Especificación Exacta)

### 2.1 Consulta del Ranking
- **Ruta:** `GET /api/ranking?juegoId=3`
- **Acceso:** Público (cualquier visor o jugador puede consultar sin sesión).
- **Parámetro:** `juegoId` (filtra por el juego solicitado; responde `404` si el juego no existe).
- **Regla de orden:** Mejor puntaje de cada usuario en ese juego de mayor a menor (`MAX(puntos) DESC`), y ante empate, primero quien alcanzó ese puntaje antes (`MIN(fecha) ASC`).
- **Respuesta JSON (Ejemplo exacto de la guía):**
  ```json
  [
    { "usuarioId": 12, "alias": "Luna", "puntos": 120 },
    { "usuarioId": 8, "alias": "Nico", "puntos": 90 }
  ]
  ```
- **Si no hay resultados:** Devuelve arreglo vacío `[]`.
- **Implementación en JavaScript Frontend:**
  ```javascript
  async function consultarRanking(juegoId) {
    const respuesta = await fetch(`/api/ranking?juegoId=${juegoId}`);
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el ranking");
    }
    return respuesta.json();
  }
  ```

---

### 2.2 Guardar Resultado de una Partida
- **Ruta:** `POST /api/partidas`
- **Encabezados:** `Content-Type: application/json`
- **Autenticación:** Requiere sesión activa del servidor. Si no hay sesión, responde `401 Unauthorized`.
- **Determinación de Identidad:** El servidor extrae el `usuarioId` de la sesión/cookie verificada; **nunca** confía en un `usuarioId` enviado en el cuerpo de la petición.
- **Cuerpo JSON:**
  ```json
  {
    "juegoId": 3,
    "puntos": 120,
    "duracionSegundos": 45
  }
  ```
- **Validación de Reglas en Servidor:**
  - Comprueba que el juego exista.
  - Verifica que el puntaje sea razonable (`0 <= puntos <= 500`) y la duración sea válida (`duracionSegundos >= 5`).
  - Si no cumple, responde `HTTP 400 Bad Request` con mensaje entendible:
    `{ "error": "Puntaje inválido. Debe ser un número entero entre 0 y 500." }`.
- **Respuesta Exitosa:** `HTTP 201 Created`
  ```json
  {
    "id": 84,
    "mensaje": "Partida registrada con éxito"
  }
  ```
- **Aviso en Pantalla:** El frontend avisa que se guardó **únicamente** tras recibir el estado `201`. Si falla la conexión o devuelve `400`, avisa del error y el jugador nunca ve un mensaje de éxito falso.

---

### 2.3 Autenticación y Autorización (Roles y Sesión)
- **Registro Público:** `POST /api/auth/register` (o `/api/register`)
  - Recibe `{ "alias": "...", "password": "..." }`.
  - **Seguridad:** Hash seguro mediante algoritmos recomendados por OWASP (`scrypt` en Node / `password_hash` BCRYPT en PHP). Nunca guarda contraseñas legibles ni usa MD5/SHA-256 solos.
  - **Asignación de Rol:** Crea **siempre** cuenta de rol `jugador`. El rol de administrador no se elige en formularios públicos.
- **Inicio de Sesión:** `POST /api/auth/login` (o `/api/login`)
  - Compara la contraseña recibida contra el hash guardado.
  - Establece la sesión con cookie segura `HttpOnly`, `SameSite=Lax`.
- **Consultar Usuario Actual:** `GET /api/me`
  - Si hay sesión válida, responde `HTTP 200`:
    ```json
    {
      "usuarioId": 1,
      "alias": "admin",
      "rol": "admin"
    }
    ```
    *(No devuelve contraseñas ni hashes).*
  - Si no hay sesión válida, responde `HTTP 401 Unauthorized`.
  - Permite restaurar el usuario y los controles al recargar la página (F5).
- **Cierre de Sesión:** `POST /api/auth/logout`
  - Invalida la sesión del servidor y elimina la cookie.

---

### 2.4 Control de Permisos y Rol de Administrador
- **Ruta:** `DELETE /api/partidas/:id` (o `DELETE /api/partidas?id=84`)
- **Control en Servidor:**
  - Si una persona **sin sesión** intenta la operación -> `HTTP 401 Unauthorized`.
  - Si tiene sesión válida pero es un **jugador común** -> `HTTP 403 Forbidden`:
    `{ "error": "Acceso denegado. Se requieren permisos de administrador." }`.
  - Si tiene rol **administrador** -> Elimina el registro, responde `HTTP 200 OK` y emite el evento WebSocket para actualizar los rankings de todas las pantallas en vivo.

---

## 📺 3. Segunda Aplicación Integrada: Visor Separado (`visor.html`)

El archivo [`visor.html`](file:///c:/xampp/htdocs/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/visor.html) es una aplicación independiente pensada para abrirse en una segunda pantalla, computadora o televisor:
- Consume exclusivamente `GET /api/ranking?juegoId=3`.
- No requiere contraseñas de base de datos ni acceso a tablas internas.
- Muestra el acuerdo de datos: `alias` y `puntos`.
- Permite cambiar de juego dinámicamente (`juegoId=1`, `2`, `3`).
- Si no hay resultados para un juego, muestra el estado vacío acordado (`[]`).
- Si se ingresa un ID inexistente, maneja el `404` con mensaje entendible.
- Posee **CORS habilitado** en el servidor para permitir abrirse desde cualquier origen o puerto.

---

## ⚡ 4. Comunicación en Tiempo Real con WebSockets

- **Servidor WebSocket:** Montado en `ws://<host>:3000/ws` mediante protocolo nativo RFC 6455.
- **Evento de Emisión:** Tras guardar exitosamente una partida (`POST /api/partidas`) o tras ser retirada por el administrador (`DELETE /api/partidas/:id`), el backend emite:
  ```json
  {
    "tipo": "rankingActualizado",
    "juegoId": 3
  }
  ```
- **Recepción en Clientes (Juego y Visor):**
  1. El cliente comprueba si el `juegoId` del mensaje coincide con el juego que está mostrando actualmente en pantalla.
  2. Si coincide, vuelve a ejecutar `consultarRanking(juegoId)` y actualiza la lista en vivo con efecto visual de destello, sin recargar la página.
  3. Si muestra otro juego (ej: está viendo el juego 1 y la partida fue en el juego 3), no recarga innecesariamente.
- **Tolerancia a Desconexión:**
  - Si la conexión se interrumpe, la interfaz muestra el estado `🟡 Reconectando...`.
  - Realiza reintentos automáticos con espera (`setTimeout`).
  - Al recuperar la conexión, consulta inmediatamente el ranking para recuperar avisos que hayan ocurrido durante el corte.

---

## 🔑 5. Cuentas de Práctica Precargadas

| Rol | Alias | Contraseña | Permisos |
|---|---|---|---|
| **Administrador** | `admin` | `admin123` | Jugar, guardar partidas, ver ranking y **retirar partidas inválidas** (`DELETE /api/partidas/:id`). |
| **Jugador** | `jugador` | `jugador123` | Jugar, guardar partidas y consultar ranking. |
| **Jugador (Ejemplo Guía)** | `Luna` | `luna123` | Partida registrada con 120 puntos en Juego 3. |
| **Jugador (Ejemplo Guía)** | `Nico` | `nico123` | Partida registrada con 90 puntos en Juego 3. |

*(En el modal de inicio de sesión hay botones de acceso rápido para cargar estas cuentas con 1 clic).*

---

## 🌐 6. Despliegue y Acceso desde Otro Equipo en la Red

### Paso 1: Iniciar el Servidor Backend
En una terminal en la carpeta del proyecto, ejecutá:
```bash
node server.js
```
El servidor arrancará escuchando en `0.0.0.0:3000`, mostrando:
```
====================================================
⚽ FOCO FOOTBALL — SERVIDOR BACKEND ACTIVO
📡 HTTP & REST API : http://localhost:3000
🏆 Visor Separado   : http://localhost:3000/visor.html
⚡ WebSockets       : ws://localhost:3000/ws
🌐 Acceso en Red    : http://0.0.0.0:3000
====================================================
```

### Paso 2: Conocer tu IP de Red Local
En PowerShell podés ver tu IP local ejecutando:
```powershell
ipconfig
```
*(Buscá la dirección IPv4 de tu adaptador Wi-Fi o Ethernet, por ejemplo: `192.168.1.50`).*

### Paso 3: Probar la Comunicación entre dos Equipos
1. **Equipo 1 (Servidor y Visor):**
   - Abrí el visor en el navegador: `http://localhost:3000/visor.html`.
2. **Equipo 2 (Celular u otra PC en la misma red Wi-Fi):**
   - Abrí el juego: `http://192.168.1.50:3000/index.html`.
   - Iniciá sesión con la cuenta `jugador` (o registrá una nueva).
   - Jugá una partida o finalizá un partido y presioná **"📤 Guardar en Ranking (POST /api/partidas)"**.
3. **Resultado Inmediato:**
   - La base de datos guarda la partida y el servidor emite el mensaje WebSocket.
   - En el Equipo 1, el visor se actualiza **al instante sin presionar F5**, mostrando el nuevo puntaje y posición.
4. **Prueba de Permisos (Ventana Privada):**
   - Abrí una ventana incógnito en el Equipo 1 con la cuenta `admin`.
   - Entrá a **"🏆 Ranking Global en Vivo"**.
   - Presioná **"🗑️ Retirar"** en una partida: el servidor autoriza la eliminación (HTTP 200) y el Visor vuelve a actualizarse en tiempo real.

---

## 🧪 7. Verificación Automatizada

El proyecto incluye un script de pruebas unitarias y de integración directa:
```bash
node test_direct.js
```
Ejecuta y valida el 100% de los requerimientos:
- `GET /api/ranking?juegoId=3` (formato, orden `MAX(puntos) DESC`, desempate).
- Respuestas `404` para juegos inexistentes y `[]` para juegos vacíos.
- Autenticación con `GET /api/me` (sin sesión `401`, con sesión `200`, sin contraseñas).
- Seguridad de cookies `HttpOnly` (OWASP).
- Registro público forzado a rol `jugador`.
- Rechazo de puntajes inválidos/trampa en `POST /api/partidas` con `400`.
- Guardado válido con `201` y asignación del usuario por sesión.
- Control de acceso `403 Forbidden` a jugadores comunes en `DELETE /api/partidas/:id`.
- Autorización exitosa `200 OK` para administradores en `DELETE /api/partidas/:id`.
