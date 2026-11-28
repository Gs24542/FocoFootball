# ⚽ Manual de Usuario — Foco Football LiveSim V2

Guía completa para instalar, ejecutar, jugar, autenticarse, aparecer en los rankings y usar el visor en vivo desde una o varias computadoras.

---

## 1. Cómo poner en marcha el juego (2 formas)

Podés ejecutar el sistema con **XAMPP (Apache + MySQL + PHP)** o con **Node.js**. Elegí la opción que estés usando en tu equipo:

### Opción A: Usando XAMPP (Apache + MySQL) — *Recomendado si usás Windows/XAMPP*

1. Abrí **XAMPP Control Panel**.
2. Presioná **Start** en **Apache** y en **MySQL** (ambos deben quedar en verde).
3. Asegurate de que la carpeta del proyecto esté ubicada en:
   ```
   C:\xampp\htdocs\FocoFootball_LiveSim_V2\FocoFootball_LiveSim_V2\
   ```
4. *(Opcional / Primera vez)* Si querés cargar las tablas completas del **Modo Draft** y del **Modo DT** en MySQL:
   * Abrí **phpMyAdmin** en tu navegador: `http://localhost/phpmyadmin`
   * Importá el archivo `foco_football.sql` (crea la base `foco_football` con equipos, mercado de jugadores, usuarios, juegos y ranking).
   * Importá el archivo `juego_draft.sql` (crea la base `juego_draft` con las selecciones históricas y mundiales).
   * *Nota:* Si solo querés usar el ranking y las cuentas de usuario, `api.php` crea automáticamente las tablas `usuarios`, `juegos` y `partidas_ranking` en `foco_football` la primera vez que las consultás.
5. Abrí el juego en tu navegador:
   ```
   http://localhost/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/
   ```
6. Para abrir el **Visor de Ranking** en otra ventana o pantalla:
   ```
   http://localhost/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/visor.html
   ```

> **Importante:** No abras `index.html` haciendo doble clic desde el Explorador (`file:///...`). Hacelo siempre desde `http://localhost/...` para que funcionen PHP, MySQL y las sesiones.

---

### Opción B: Usando Node.js (con WebSockets nativos en tiempo real)

1. Abrí una terminal en la carpeta del proyecto.
2. Ejecutá:
   ```bash
   node server.js
   ```
   *(o `npm start`)*
3. Abrí en tu navegador:
   * **Juego principal:** `http://localhost:3000`
   * **Visor de ranking en vivo:** `http://localhost:3000/visor.html`
4. En este modo, los datos del ranking y usuarios se guardan de forma persistente en `data/ranking_db.json`.

---

## 2. Cómo conectarse desde otra computadora o celular

Para usar el sistema desde otro equipo en la misma red Wi-Fi o de la escuela:

1. En la PC donde corre XAMPP o Node.js, abrí una terminal (`cmd` o PowerShell) y ejecutá:
   ```cmd
   ipconfig
   ```
   Buscá tu **Dirección IPv4** (por ejemplo: `192.168.1.50`).
2. Asegurate de que el **Firewall de Windows** permita el puerto `80` (XAMPP) o `3000` (Node.js).
3. Desde el navegador del otro equipo o celular, entrá usando esa IP en lugar de `localhost`:
   * **Con XAMPP:** `http://192.168.1.50/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/`
   * **Visor con XAMPP:** `http://192.168.1.50/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/visor.html`
   * **Con Node.js:** `http://192.168.1.50:3000` y `http://192.168.1.50:3000/visor.html`

---

## 3. Cuentas, Registro e Inicio de Sesión

Para poder guardar tus partidas en el ranking necesitás estar identificado.

### Crear una cuenta nueva (Rol Jugador)
1. En la barra superior derecha, hacé clic en **Iniciar Sesión / Registrarse**.
2. Elegí la pestaña **📝 Registrarse (Jugador)**.
3. Escribí un **Alias** (entre 3 y 30 caracteres) y una **Contraseña** (mínimo 4 caracteres).
4. Hacé clic en **Crear Cuenta de Jugador**.
   * *Seguridad:* Todas las cuentas creadas desde el formulario público reciben automáticamente el rol **Jugador**. Las contraseñas se guardan cifradas con hash seguro (`BCRYPT` en PHP / `scrypt` con salt en Node.js) y la sesión se mantiene mediante cookie `HttpOnly`.

### Cuentas de práctica precargadas
El sistema incluye cuentas listas para probar desde los botones rápidos del modal de acceso:

| Usuario (Alias) | Contraseña | Rol | Qué puede hacer |
| :--- | :--- | :--- | :--- |
| `admin` | `admin123` | **Administrador** | Jugar, guardar partidas, ver ranking y **retirar partidas inválidas** (`🗑️ Retirar`). |
| `jugador` | `jugador123` | **Jugador** | Jugar, guardar partidas y consultar el ranking. |
| `Luna` | `luna123` | **Jugador** | Cuenta de ejemplo precargada en el ranking (120 pts). |
| `Nico` | `nico123` | **Jugador** | Cuenta de ejemplo precargada en el ranking (90 pts). |

---

## 4. Cómo jugar (Modos disponibles)

Desde el menú principal podés elegir entre:

1. **⚡ Partido Rápido / Modo DT & Partidos**:
   * Elegí equipo local y visitante entre clubes (`Real Madrid`, `Manchester City`, `Liverpool FC`, `River Plate`, `Boca Juniors`, `Foco United`, `Solar City`, etc.) y selecciones históricas (`Argentina 2022`, `Brasil 2002`, `Francia 2018`, `España 2010`, `Alemania 2014`, `Italia 2006`, `Portugal 2016`, `Países Bajos 2010`, `Croacia 2018`).
   * O armá tu propio equipo en **Modo DT** fichando jugadores del mercado de talentos (leyendas y actuales como Pelé, Zidane, Messi, Mbappé, Haaland, Lamine Yamal, etc.).
   * Durante el partido podés cambiar la **táctica en vivo** (`Ofensivo`, `Equilibrado`, `Posesión`, `Defensivo`), la **velocidad** (`1×`, `2×`, `4×`, `8×`) y pausar.
2. **🎲 Modo Draft Táctico**:
   * Creá una partida con el nombre de tu equipo y elegí una formación (ej. `4-3-3`).
   * Sorteá una selección y mundial histórico (12 planteles disponibles, incluyendo `Argentina 1986`, `Argentina 2022`, `Brasil 2002`, `Italia 2006`, `Inglaterra 1966`, `Uruguay 1950`, `Portugal 2016`, `Croacia 2018`, etc.).
   * Completá los 11 puestos de la cancha eligiendo jugadores por posición y jugá el partido.
3. **🏆 Ranking Global en Vivo**:
   * Muestra la tabla de posiciones en tiempo real conectada a la base de datos compartida.
4. **⚙️ Configuración / Modo Carrera**:
   * Permite ajustar duración del partido (`90`, `45` o `30` minutos), velocidad predeterminada y sonido.

---

## 5. Cómo aparecer en los Rankings (Paso a paso)

Para que tu puntaje aparezca en la tabla de posiciones compartida:

1. **Iniciá sesión** con tu cuenta (si jugaste como "Invitado", al intentar guardar te pedirá iniciar sesión o registrarte).
2. **Jugá un partido hasta el final** (en Partido Rápido, Modo DT o Draft).
   * Al terminar el encuentro, el sistema calcula automáticamente tu puntaje (entre `40` y `300` puntos) según los goles convertidos, tiros al arco y resultado (victoria `+60`, empate `+30`, derrota `+15`).
3. En la pantalla de resultado final, buscá la tarjeta **"🏆 GUARDAR RESULTADO EN RANKING GLOBAL"** y presioná:
   ```
   📤 Guardar en Ranking (POST /api/partidas)
   ```
4. Esperá a que aparezca el mensaje verde **`✅ ¡Guardado con éxito! (ID Partida: ...)`**.
   * *Regla de integridad:* El servidor verifica tu sesión, valida que los puntos estén dentro del rango permitido (`0` a `500`) y que la partida dure al menos `5` segundos. Nunca confía en un `usuarioId` enviado manualmente desde el navegador.

### ¿Cómo se ordena el ranking?
* Se muestra **el mejor puntaje** (`MAX`) alcanzado por cada jugador en ese juego.
* Se ordena de **mayor a menor puntaje**.
* **Desempate:** Si dos jugadores tienen el mismo puntaje máximo, aparece primero quien lo alcanzó **antes** (fecha más antigua).
* Cada juego tiene su propio ranking independiente (**Juego 1: Draft**, **Juego 2: Modo DT**, **Juego 3: Foco Skills**).

---

## 6. Cómo usar el Visor Separado (`visor.html`)

El visor está pensado para proyectarse en otra computadora o televisor sin abrir el juego:

1. Abrí `visor.html` en otra ventana o en otro equipo de la red.
2. Elegí el juego que querés monitorear con los botones (**Juego 3**, **Juego 1**, **Juego 2**) o escribiendo un ID y tocando **Ver ID**.
3. Cuando cualquier jugador termine una partida y presione **Guardar en Ranking**:
   * Con **Node.js**: el servidor envía un aviso por **WebSocket** (`{ "tipo": "rankingActualizado", "juegoId": X }`) y el visor recarga automáticamente la tabla al instante, sin apretar F5.
   * Con **XAMPP (Apache/MySQL)**: el visor sincroniza automáticamente contra MySQL cada 3 segundos.

---

## 7. Cómo moderar el Ranking (Solo Administradores)

1. Iniciá sesión con una cuenta de rol `admin` (por ejemplo `admin` / `admin123`).
2. Entrá a **🏆 Ranking Global** desde el menú principal.
3. Verás el banner **"Modo Administrador Activo"** y una columna extra **Acción Admin** con el botón **🗑️ Retirar** junto a cada puntaje.
4. Al hacer clic en **🗑️ Retirar**, se envía `DELETE /api/partidas/:id` al servidor, que vuelve a verificar en el backend que tengas rol `admin` antes de eliminar el registro de la base de datos.

---

## 8. Solución de problemas frecuentes

| Problema | Causa probable | Cómo resolverlo |
| :--- | :--- | :--- |
| **Error HTTP 405 al registrarse o iniciar sesión** | Estás abriendo el archivo con Live Server / `file://` o tenés caché vieja en el navegador. | Abrí desde `http://localhost/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/` con Apache iniciado en XAMPP y recargá con **`Ctrl + F5`**. |
| **"Sin conexión a base de datos MySQL"** | MySQL no está iniciado en XAMPP. | Abrí XAMPP Control Panel e iniciá **MySQL** (puerto `3306`). |
| **No aparece mi puntaje en el ranking** | Jugaste como Invitado o no presionaste el botón de guardar al terminar el partido. | Iniciá sesión y, al finalizar el partido, presioná **📤 Guardar en Ranking** hasta ver el mensaje verde de confirmación. |
| **No veo el botón "🗑️ Retirar"** | Tu cuenta tiene rol `jugador`. | Cerrá sesión e ingresá con la cuenta `admin` (`admin123`). |
| **No conecta desde otro equipo o celular** | Estás usando `localhost` en el celular o el firewall bloquea el puerto. | Usá la IP local de la PC (ej. `http://192.168.1.50/...`) y habilitá el puerto `80` (o `3000`) en el Firewall de Windows. |
