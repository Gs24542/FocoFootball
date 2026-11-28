# Foco Football — Live Match Simulator V2 & Modo DT ⚽👔

Simulador táctico y estadístico de partidos de fútbol en tiempo real, con **Modo Director Técnico (DT)**, creación de plantillas con estrellas mundiales y guardado directo en **archivos .SQL listos para importar manualmente en phpMyAdmin**.

---

## 🚀 Características del Modo DT

### 1. 👔 Armado de Plantillas y Táctica
- **Personalización del Club**: Nombre del Club, Sigla/Abreviatura, colores primario y secundario, y Nombre del DT.
- **Formaciones Disponibles**: `4-3-3`, `4-4-2`, `4-2-3-1`, `3-5-2` y `5-3-2`.
- **Estilos de Juego**: *Ofensivo Vertiginoso*, *Posesión y Tiqui-taca*, *Contraataque Letal*, *Presión Asfixiante*, *Cerrojazo Defensivo*.
- **Cancha Táctica Interactiva**: Hacé clic en cualquier posición de la cancha para abrir el selector y elegir o sustituir estrellas (POR, DEF, MED, DEL).
- **Cálculo de Medias en Vivo**: Media General, Ataque, Mediocampo y Defensa.
- **Banquillo de suplentes** con 4 plazas.
- Botón **⚡ Auto-completar 11** para armar el equipo ideal al instante.
- **Mercado de Talentos**: más de 36 estrellas mundiales (*Messi, Mbappé, Haaland, Vinícius, Bellingham, De Bruyne, Rodri, Dibu Martínez, Van Dijk, etc.*).
- Creación de **jugadores propios personalizados** con atributos editables.

### 2. 💾 Guardado Directo a .SQL para phpMyAdmin
- El usuario solo tiene que presionar el botón **"💾 Guardar"**.
- Al presionar **Guardar**, el sistema:
  1. Genera automáticamente las sentencias SQL (`CREATE TABLE IF NOT EXISTS`, `INSERT INTO equipos`, `INSERT INTO jugadores`).
  2. Descarga directamente el archivo `.sql` listo para importar en phpMyAdmin.
  3. Si tenés Apache activo en XAMPP, también agrega el equipo automáticamente al archivo local `foco_football.sql`.
  4. Guarda el equipo en tu navegador para que puedas **jugar partidos con él de inmediato**.
- En la pestaña **"Mis Equipos Guardados"** podés presionar **"📥 Descargar .SQL"** en cualquier momento para volver a bajar el archivo de cualquier club que hayas creado.

---

## 📦 Cómo cargar el archivo .SQL en phpMyAdmin

1. Abrí **XAMPP Control Panel** y dale **Start** a **MySQL** (y a **Apache**).
2. Entrá en tu navegador a:  
   👉 [http://localhost/phpmyadmin/](http://localhost/phpmyadmin/)
3. Hacé clic en la pestaña superior **Importar** (Import).
4. Presioná **Seleccionar archivo** y elegí el archivo `.sql` que se descargó al guardar tu equipo (o el archivo base `foco_football.sql`).
5. Bajá al final de la página y hacé clic en **Continuar** (o Importar).
6. ¡Listo! Tu equipo y sus jugadores quedarán registrados en la base de datos `foco_football` en las tablas `equipos` y `jugadores`.

---

## 🏆 Guía Final: Del juego al sistema conectado

El proyecto incluye la implementación completa de la **Guía Final**:
1. **API REST para Ranking y Partidas:**
   - `GET /api/ranking?juegoId=3`
   - `POST /api/partidas` (Guarda partida con validación de puntaje y usuario determinado por sesión)
   - `DELETE /api/partidas/:id` (Operación protegida para Administrador)
2. **Autenticación y Control de Acceso (OWASP):**
   - Registro público con asignación forzada a rol `jugador` (`POST /api/auth/register`).
   - Inicio de sesión con hash seguro y cookies `HttpOnly` (`POST /api/auth/login`).
   - Consulta de sesión para restaurar la interfaz al recargar (`GET /api/me`).
   - Cierre de sesión (`POST /api/auth/logout`).
   - Cuentas de práctica: `admin` / `admin123` (administrador) y `jugador` / `jugador123` (jugador).
3. **Visor Separado (`visor.html`):**
   - Pantalla pública independiente que consume `GET /api/ranking?juegoId=X` y muestra `alias` y `puntos`.
4. **WebSockets en Tiempo Real:**
   - Emisión de `{ "tipo": "rankingActualizado", "juegoId": 3 }`.
   - Actualización automática en segundo plano sin pulsar F5.
   - Manejo de reconexión con espera ("Reconectando...").
5. **Cómo iniciar el sistema conectado:**
   ```bash
   node server.js
   ```
   Abrí `http://localhost:3000` para el juego y `http://localhost:3000/visor.html` para el visor.

Para una guía paso a paso detallada con diagrama de flujo, consultá [GUIA_FINAL_SISTEMA_CONECTADO.md](file:///c:/xampp/htdocs/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/GUIA_FINAL_SISTEMA_CONECTADO.md).

---

## 🎮 Cómo jugar

- **Opción 1 (Sistema Conectado con WebSockets y REST API):**  
  Ejecutá `node server.js` y entrá a `http://localhost:3000/`.
- **Opción 2 (Vía Apache / XAMPP):**  
  Abrí `http://localhost/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/` en el navegador.
- **Opción 3 (Directo):**  
  Hacé doble clic en `index.html`.
