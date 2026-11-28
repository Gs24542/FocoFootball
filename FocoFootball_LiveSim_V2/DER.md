# Diagrama Entidad-Relación (DER) — Proyecto Draft de Fútbol

**Asignatura:** Programación — 7° año  
**Proyecto:** Draft de Fútbol (Vue.js + Base de Datos MySQL)  
**Base de datos:** `juego_draft`

---

## 1. Diagrama Entidad-Relación (Mermaid)

```mermaid
erDiagram
    SELECCIONES ||--o{ PLANTELES : "tiene"
    MUNDIALES ||--o{ PLANTELES : "corresponde_a"
    PLANTELES ||--o{ PLANTEL_JUGADORES : "contiene"
    JUGADORES ||--o{ PLANTEL_JUGADORES : "participa_en"
    PARTIDAS ||--o{ EQUIPO_PARTIDA : "alinea"
    PLANTEL_JUGADORES ||--o{ EQUIPO_PARTIDA : "es_elegido_en"
    PARTIDAS ||--o{ RESULTADOS : "registra"

    SELECCIONES {
        int id PK
        varchar nombre UK
    }

    MUNDIALES {
        int id PK
        int anio UK
    }

    PLANTELES {
        int id PK
        int seleccion_id FK
        int mundial_id FK
    }

    JUGADORES {
        int id PK
        varchar nombre
        varchar apellido
    }

    PLANTEL_JUGADORES {
        int id PK
        int plantel_id FK
        int jugador_id FK
        varchar posicion
        int dorsal
        int valoracion
    }

    PARTIDAS {
        int id PK
        varchar nombre_equipo
        varchar formacion
        datetime fecha_inicio
    }

    EQUIPO_PARTIDA {
        int id PK
        int partida_id FK
        int plantel_jugador_id FK
        varchar slot
    }

    RESULTADOS {
        int id PK
        int partida_id FK
        varchar ronda
        varchar rival
        int goles_favor
        int goles_contra
        datetime fecha
    }
```

---

## 2. Descripción de Entidades y Atributos

### 🏛️ Dominio Histórico del Fútbol

1. **`selecciones`**: Almacena cada país o selección nacional una sola vez.
   - `id`: Clave primaria autoincremental.
   - `nombre`: Nombre oficial de la selección (único, no nulo).

2. **`mundiales`**: Guarda cada edición de la Copa del Mundo una sola vez.
   - `id`: Clave primaria autoincremental.
   - `anio`: Año en que se disputó el torneo (único, ej: 1986, 2022).

3. **`planteles`**: Entidad asociativa que vincula una selección con un Mundial concreto.
   - `id`: Clave primaria.
   - `seleccion_id`: Clave foránea referenciando a `selecciones(id)`.
   - `mundial_id`: Clave foránea referenciando a `mundiales(id)`.
   - *Restricción UNIQUE* `(seleccion_id, mundial_id)`: Impide duplicar el mismo plantel para la misma edición.

4. **`jugadores`**: Datos personales básicos del futbolista.
   - `id`: Clave primaria.
   - `nombre`: Nombre de pila.
   - `apellido`: Apellido.

5. **`plantel_jugadores`**: Representa la participación concreta de un jugador en un plantel mundialista específico.
   - `id`: Clave primaria.
   - `plantel_id`: Clave foránea referenciando a `planteles(id)`.
   - `jugador_id`: Clave foránea referenciando a `jugadores(id)`.
   - `posicion`: Posición en ese torneo (`ARQ`, `DEF`, `MED`, `DEL`).
   - `dorsal`: Número de camiseta usado.
   - `valoracion`: Media o valoración de rendimiento (0-99).
   - *Restricción UNIQUE* `(plantel_id, jugador_id)`: Un jugador no puede figurar dos veces en el mismo plantel.

---

### 🎮 Dominio de Partida y Juego del Usuario

6. **`partidas`**: Representa cada sesión de draft iniciada por un usuario.
   - `id`: Clave primaria autoincremental.
   - `nombre_equipo`: Nombre asignado al club o equipo.
   - `formacion`: Esquema táctico elegido (ej: `4-3-3`, `4-4-2`).
   - `fecha_inicio`: Marca temporal de creación.

7. **`equipo_partida`**: Almacena la formación concreta armada por el usuario para su partida.
   - `id`: Clave primaria autoincremental.
   - `partida_id`: Clave foránea referenciando a `partidas(id)`.
   - `plantel_jugador_id`: Clave foránea referenciando a `plantel_jugadores(id)`.
   - `slot`: Posición asignada en la cancha (`ARQ`, `LD`, `DFC1`, `DFC2`, `LI`, `MC1`, `MC2`, `MC3`, `EI`, `ED`, `DC`).
   - *Restricción UNIQUE* `(partida_id, slot)`: No se puede ubicar dos jugadores en la misma posición.
   - *Restricción UNIQUE* `(partida_id, plantel_jugador_id)`: No se puede repetir el mismo jugador en una misma partida.

8. **`resultados`**: Guarda el resultado de cada partido o simulación disputada por el equipo de la partida.
   - `id`: Clave primaria autoincremental.
   - `partida_id`: Clave foránea referenciando a `partidas(id)`.
   - `ronda`: Instancia jugada (ej: `Cuartos de final`, `Amistoso`, `Final`).
   - `rival`: Nombre del adversario enfrentado.
   - `goles_favor`: Cantidad de goles marcados por el equipo del usuario.
   - `goles_contra`: Goles recibidos.
   - `fecha`: Fecha y hora del partido.
