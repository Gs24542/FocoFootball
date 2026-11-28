(() => {
  "use strict";

  // Helpers de selección DOM
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  // ================= BANCO DE JUGADORES Y DATOS HISTÓRICOS (PDF 1) =================
  const HISTORIC_PLANTELES = [
    { plantel_id: 1, seleccion: "Argentina", anio: 1986 },
    { plantel_id: 2, seleccion: "Argentina", anio: 2022 },
    { plantel_id: 3, seleccion: "Brasil", anio: 2002 },
    { plantel_id: 4, seleccion: "Francia", anio: 2018 },
    { plantel_id: 5, seleccion: "España", anio: 2010 },
    { plantel_id: 6, seleccion: "Alemania", anio: 2014 },
    { plantel_id: 7, seleccion: "Italia", anio: 2006 },
    { plantel_id: 8, seleccion: "Inglaterra", anio: 1966 },
    { plantel_id: 9, seleccion: "Uruguay", anio: 1950 },
    { plantel_id: 10, seleccion: "Países Bajos", anio: 2010 },
    { plantel_id: 11, seleccion: "Portugal", anio: 2016 },
    { plantel_id: 12, seleccion: "Croacia", anio: 2018 }
  ];

  const HISTORIC_PLAYERS = [
    // Argentina 1986
    { plantel_jugador_id: 1, plantel_id: 1, nombre: "Nery", apellido: "Pumpido", posicion: "ARQ", dorsal: 18, valoracion: 86, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 2, plantel_id: 1, nombre: "José Luis", apellido: "Brown", posicion: "DEF", dorsal: 5, valoracion: 85, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 3, plantel_id: 1, nombre: "Oscar", apellido: "Ruggeri", posicion: "DEF", dorsal: 19, valoracion: 87, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 4, plantel_id: 1, nombre: "Julio", apellido: "Olarticoechea", posicion: "DEF", dorsal: 16, valoracion: 83, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 5, plantel_id: 1, nombre: "Sergio", apellido: "Batista", posicion: "MED", dorsal: 2, valoracion: 85, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 6, plantel_id: 1, nombre: "Jorge", apellido: "Burruchaga", posicion: "MED", dorsal: 7, valoracion: 88, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 7, plantel_id: 1, nombre: "Diego", apellido: "Maradona", posicion: "MED", dorsal: 10, valoracion: 98, seleccion: "Argentina", anio: 1986 },
    { plantel_jugador_id: 8, plantel_id: 1, nombre: "Jorge", apellido: "Valdano", posicion: "DEL", dorsal: 11, valoracion: 87, seleccion: "Argentina", anio: 1986 },

    // Argentina 2022
    { plantel_jugador_id: 9, plantel_id: 2, nombre: "Emiliano", apellido: "Martínez", posicion: "ARQ", dorsal: 23, valoracion: 91, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 10, plantel_id: 2, nombre: "Nahuel", apellido: "Molina", posicion: "DEF", dorsal: 26, valoracion: 84, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 11, plantel_id: 2, nombre: "Cristian", apellido: "Romero", posicion: "DEF", dorsal: 13, valoracion: 88, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 12, plantel_id: 2, nombre: "Nicolás", apellido: "Otamendi", posicion: "DEF", dorsal: 19, valoracion: 86, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 13, plantel_id: 2, nombre: "Marcos", apellido: "Acuña", posicion: "DEF", dorsal: 8, valoracion: 83, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 14, plantel_id: 2, nombre: "Rodrigo", apellido: "De Paul", posicion: "MED", dorsal: 7, valoracion: 86, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 15, plantel_id: 2, nombre: "Alexis", apellido: "Mac Allister", posicion: "MED", dorsal: 20, valoracion: 87, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 16, plantel_id: 2, nombre: "Enzo", apellido: "Fernández", posicion: "MED", dorsal: 24, valoracion: 86, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 17, plantel_id: 2, nombre: "Ángel", apellido: "Di María", posicion: "DEL", dorsal: 11, valoracion: 89, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 18, plantel_id: 2, nombre: "Lionel", apellido: "Messi", posicion: "DEL", dorsal: 10, valoracion: 97, seleccion: "Argentina", anio: 2022 },
    { plantel_jugador_id: 19, plantel_id: 2, nombre: "Julián", apellido: "Álvarez", posicion: "DEL", dorsal: 9, valoracion: 88, seleccion: "Argentina", anio: 2022 },

    // Brasil 2002
    { plantel_jugador_id: 20, plantel_id: 3, nombre: "Marcos", apellido: "Silveira", posicion: "ARQ", dorsal: 1, valoracion: 87, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 21, plantel_id: 3, nombre: "Cafú", apellido: "Moraes", posicion: "DEF", dorsal: 2, valoracion: 90, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 22, plantel_id: 3, nombre: "Lúcio", apellido: "Ferreira", posicion: "DEF", dorsal: 3, valoracion: 89, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 23, plantel_id: 3, nombre: "Roberto", apellido: "Carlos", posicion: "DEF", dorsal: 6, valoracion: 92, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 24, plantel_id: 3, nombre: "Gilberto", apellido: "Silva", posicion: "MED", dorsal: 8, valoracion: 86, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 25, plantel_id: 3, nombre: "Ronaldinho", apellido: "Gaúcho", posicion: "MED", dorsal: 11, valoracion: 94, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 26, plantel_id: 3, nombre: "Rivaldo", apellido: "Borba", posicion: "DEL", dorsal: 10, valoracion: 93, seleccion: "Brasil", anio: 2002 },
    { plantel_jugador_id: 27, plantel_id: 3, nombre: "Ronaldo", apellido: "Nazário", posicion: "DEL", dorsal: 9, valoracion: 97, seleccion: "Brasil", anio: 2002 },

    // Francia 2018
    { plantel_jugador_id: 28, plantel_id: 4, nombre: "Hugo", apellido: "Lloris", posicion: "ARQ", dorsal: 1, valoracion: 88, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 29, plantel_id: 4, nombre: "Raphaël", apellido: "Varane", posicion: "DEF", dorsal: 4, valoracion: 88, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 30, plantel_id: 4, nombre: "Lucas", apellido: "Hernández", posicion: "DEF", dorsal: 21, valoracion: 85, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 31, plantel_id: 4, nombre: "N'Golo", apellido: "Kanté", posicion: "MED", dorsal: 13, valoracion: 91, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 32, plantel_id: 4, nombre: "Paul", apellido: "Pogba", posicion: "MED", dorsal: 6, valoracion: 88, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 33, plantel_id: 4, nombre: "Antoine", apellido: "Griezmann", posicion: "DEL", dorsal: 7, valoracion: 89, seleccion: "Francia", anio: 2018 },
    { plantel_jugador_id: 34, plantel_id: 4, nombre: "Kylian", apellido: "Mbappé", posicion: "DEL", dorsal: 10, valoracion: 95, seleccion: "Francia", anio: 2018 },

    // España 2010
    { plantel_jugador_id: 35, plantel_id: 5, nombre: "Iker", apellido: "Casillas", posicion: "ARQ", dorsal: 1, valoracion: 92, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 36, plantel_id: 5, nombre: "Sergio", apellido: "Ramos", posicion: "DEF", dorsal: 15, valoracion: 91, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 37, plantel_id: 5, nombre: "Carles", apellido: "Puyol", posicion: "DEF", dorsal: 5, valoracion: 90, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 38, plantel_id: 5, nombre: "Sergio", apellido: "Busquets", posicion: "MED", dorsal: 16, valoracion: 90, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 39, plantel_id: 5, nombre: "Xavi", apellido: "Hernández", posicion: "MED", dorsal: 8, valoracion: 93, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 40, plantel_id: 5, nombre: "Andrés", apellido: "Iniesta", posicion: "MED", dorsal: 6, valoracion: 95, seleccion: "España", anio: 2010 },
    { plantel_jugador_id: 41, plantel_id: 5, nombre: "David", apellido: "Villa", posicion: "DEL", dorsal: 7, valoracion: 92, seleccion: "España", anio: 2010 },

    // Alemania 2014
    { plantel_jugador_id: 42, plantel_id: 6, nombre: "Manuel", apellido: "Neuer", posicion: "ARQ", dorsal: 1, valoracion: 93, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 43, plantel_id: 6, nombre: "Philipp", apellido: "Lahm", posicion: "DEF", dorsal: 16, valoracion: 91, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 44, plantel_id: 6, nombre: "Mats", apellido: "Hummels", posicion: "DEF", dorsal: 5, valoracion: 89, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 45, plantel_id: 6, nombre: "Bastian", apellido: "Schweinsteiger", posicion: "MED", dorsal: 7, valoracion: 89, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 46, plantel_id: 6, nombre: "Toni", apellido: "Kroos", posicion: "MED", dorsal: 18, valoracion: 91, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 47, plantel_id: 6, nombre: "Thomas", apellido: "Müller", posicion: "DEL", dorsal: 13, valoracion: 90, seleccion: "Alemania", anio: 2014 },
    { plantel_jugador_id: 48, plantel_id: 6, nombre: "Miroslav", apellido: "Klose", posicion: "DEL", dorsal: 11, valoracion: 88, seleccion: "Alemania", anio: 2014 },

    // Italia 2006
    { plantel_jugador_id: 49, plantel_id: 7, nombre: "Gianluigi", apellido: "Buffon", posicion: "ARQ", dorsal: 1, valoracion: 94, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 50, plantel_id: 7, nombre: "Fabio", apellido: "Cannavaro", posicion: "DEF", dorsal: 5, valoracion: 93, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 51, plantel_id: 7, nombre: "Alessandro", apellido: "Nesta", posicion: "DEF", dorsal: 13, valoracion: 90, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 52, plantel_id: 7, nombre: "Gianluca", apellido: "Zambrotta", posicion: "DEF", dorsal: 19, valoracion: 88, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 53, plantel_id: 7, nombre: "Andrea", apellido: "Pirlo", posicion: "MED", dorsal: 21, valoracion: 93, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 54, plantel_id: 7, nombre: "Gennaro", apellido: "Gattuso", posicion: "MED", dorsal: 8, valoracion: 88, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 55, plantel_id: 7, nombre: "Francesco", apellido: "Totti", posicion: "DEL", dorsal: 10, valoracion: 91, seleccion: "Italia", anio: 2006 },
    { plantel_jugador_id: 56, plantel_id: 7, nombre: "Alessandro", apellido: "Del Piero", posicion: "DEL", dorsal: 7, valoracion: 90, seleccion: "Italia", anio: 2006 },

    // Inglaterra 1966
    { plantel_jugador_id: 57, plantel_id: 8, nombre: "Gordon", apellido: "Banks", posicion: "ARQ", dorsal: 1, valoracion: 91, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 58, plantel_id: 8, nombre: "Bobby", apellido: "Moore", posicion: "DEF", dorsal: 6, valoracion: 92, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 59, plantel_id: 8, nombre: "Jack", apellido: "Charlton", posicion: "DEF", dorsal: 5, valoracion: 87, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 60, plantel_id: 8, nombre: "Bobby", apellido: "Charlton", posicion: "MED", dorsal: 9, valoracion: 93, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 61, plantel_id: 8, nombre: "Nobby", apellido: "Stiles", posicion: "MED", dorsal: 4, valoracion: 86, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 62, plantel_id: 8, nombre: "Martin", apellido: "Peters", posicion: "MED", dorsal: 16, valoracion: 86, seleccion: "Inglaterra", anio: 1966 },
    { plantel_jugador_id: 63, plantel_id: 8, nombre: "Geoff", apellido: "Hurst", posicion: "DEL", dorsal: 10, valoracion: 90, seleccion: "Inglaterra", anio: 1966 },

    // Uruguay 1950
    { plantel_jugador_id: 64, plantel_id: 9, nombre: "Roque", apellido: "Máspoli", posicion: "ARQ", dorsal: 1, valoracion: 88, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 65, plantel_id: 9, nombre: "Matías", apellido: "González", posicion: "DEF", dorsal: 2, valoracion: 86, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 66, plantel_id: 9, nombre: "Schubert", apellido: "Gambetta", posicion: "DEF", dorsal: 4, valoracion: 87, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 67, plantel_id: 9, nombre: "Obdulio", apellido: "Varela", posicion: "MED", dorsal: 5, valoracion: 92, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 68, plantel_id: 9, nombre: "Juan Alberto", apellido: "Schiaffino", posicion: "MED", dorsal: 10, valoracion: 92, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 69, plantel_id: 9, nombre: "Alcides", apellido: "Ghiggia", posicion: "DEL", dorsal: 7, valoracion: 90, seleccion: "Uruguay", anio: 1950 },
    { plantel_jugador_id: 70, plantel_id: 9, nombre: "Óscar", apellido: "Míguez", posicion: "DEL", dorsal: 9, valoracion: 88, seleccion: "Uruguay", anio: 1950 },

    // Países Bajos 2010
    { plantel_jugador_id: 71, plantel_id: 10, nombre: "Maarten", apellido: "Stekelenburg", posicion: "ARQ", dorsal: 1, valoracion: 86, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 72, plantel_id: 10, nombre: "John", apellido: "Heitinga", posicion: "DEF", dorsal: 3, valoracion: 84, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 73, plantel_id: 10, nombre: "Giovanni", apellido: "van Bronckhorst", posicion: "DEF", dorsal: 5, valoracion: 86, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 74, plantel_id: 10, nombre: "Mark", apellido: "van Bommel", posicion: "MED", dorsal: 6, valoracion: 86, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 75, plantel_id: 10, nombre: "Wesley", apellido: "Sneijder", posicion: "MED", dorsal: 10, valoracion: 92, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 76, plantel_id: 10, nombre: "Arjen", apellido: "Robben", posicion: "DEL", dorsal: 11, valoracion: 91, seleccion: "Países Bajos", anio: 2010 },
    { plantel_jugador_id: 77, plantel_id: 10, nombre: "Robin", apellido: "van Persie", posicion: "DEL", dorsal: 9, valoracion: 90, seleccion: "Países Bajos", anio: 2010 },

    // Portugal 2016
    { plantel_jugador_id: 78, plantel_id: 11, nombre: "Rui", apellido: "Patrício", posicion: "ARQ", dorsal: 1, valoracion: 87, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 79, plantel_id: 11, nombre: "Pepe", apellido: "Ferreira", posicion: "DEF", dorsal: 3, valoracion: 89, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 80, plantel_id: 11, nombre: "José", apellido: "Fonte", posicion: "DEF", dorsal: 4, valoracion: 84, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 81, plantel_id: 11, nombre: "Raphaël", apellido: "Guerreiro", posicion: "DEF", dorsal: 5, valoracion: 84, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 82, plantel_id: 11, nombre: "João", apellido: "Moutinho", posicion: "MED", dorsal: 8, valoracion: 86, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 83, plantel_id: 11, nombre: "William", apellido: "Carvalho", posicion: "MED", dorsal: 14, valoracion: 84, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 84, plantel_id: 11, nombre: "Nani", apellido: "Almeida", posicion: "DEL", dorsal: 17, valoracion: 86, seleccion: "Portugal", anio: 2016 },
    { plantel_jugador_id: 85, plantel_id: 11, nombre: "Cristiano", apellido: "Ronaldo", posicion: "DEL", dorsal: 7, valoracion: 96, seleccion: "Portugal", anio: 2016 },

    // Croacia 2018
    { plantel_jugador_id: 86, plantel_id: 12, nombre: "Danijel", apellido: "Subašić", posicion: "ARQ", dorsal: 23, valoracion: 86, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 87, plantel_id: 12, nombre: "Dejan", apellido: "Lovren", posicion: "DEF", dorsal: 6, valoracion: 85, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 88, plantel_id: 12, nombre: "Domagoj", apellido: "Vida", posicion: "DEF", dorsal: 21, valoracion: 84, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 89, plantel_id: 12, nombre: "Luka", apellido: "Modrić", posicion: "MED", dorsal: 10, valoracion: 93, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 90, plantel_id: 12, nombre: "Ivan", apellido: "Rakitić", posicion: "MED", dorsal: 7, valoracion: 89, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 91, plantel_id: 12, nombre: "Marcelo", apellido: "Brozović", posicion: "MED", dorsal: 11, valoracion: 87, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 92, plantel_id: 12, nombre: "Ivan", apellido: "Perišić", posicion: "DEL", dorsal: 4, valoracion: 87, seleccion: "Croacia", anio: 2018 },
    { plantel_jugador_id: 93, plantel_id: 12, nombre: "Mario", apellido: "Mandžukić", posicion: "DEL", dorsal: 17, valoracion: 88, seleccion: "Croacia", anio: 2018 }
  ];

  // ================= BANCO DE JUGADORES PARA MODO DT =================
  const EXTRA_MARKET_PLAYERS = [
    { id: "ex_1", nombre: "Pelé", posicion: "DEL", rating: 98, velocidad: 93, tiro: 97, pase: 92, defensa: 45, fisico: 85, nacionalidad: "Brasil", club_origen: "Santos FC" },
    { id: "ex_2", nombre: "Zinedine Zidane", posicion: "MED", rating: 95, velocidad: 81, tiro: 89, pase: 96, defensa: 68, fisico: 84, nacionalidad: "Francia", club_origen: "Real Madrid" },
    { id: "ex_3", nombre: "Lamine Yamal", posicion: "DEL", rating: 87, velocidad: 91, tiro: 82, pase: 86, defensa: 40, fisico: 68, nacionalidad: "España", club_origen: "FC Barcelona" },
    { id: "ex_4", nombre: "Jude Bellingham", posicion: "MED", rating: 90, velocidad: 82, tiro: 87, pase: 86, defensa: 78, fisico: 85, nacionalidad: "Inglaterra", club_origen: "Real Madrid" },
    { id: "ex_5", nombre: "Vinícius Jr.", posicion: "DEL", rating: 91, velocidad: 95, tiro: 85, pase: 82, defensa: 35, fisico: 72, nacionalidad: "Brasil", club_origen: "Real Madrid" },
    { id: "ex_6", nombre: "Erling Haaland", posicion: "DEL", rating: 91, velocidad: 89, tiro: 94, pase: 68, defensa: 45, fisico: 89, nacionalidad: "Noruega", club_origen: "Manchester City" },
    { id: "ex_7", nombre: "Rodri Hernández", posicion: "MED", rating: 91, velocidad: 68, tiro: 81, pase: 89, defensa: 87, fisico: 86, nacionalidad: "España", club_origen: "Manchester City" },
    { id: "ex_8", nombre: "Kevin De Bruyne", posicion: "MED", rating: 91, velocidad: 72, tiro: 88, pase: 95, defensa: 64, fisico: 78, nacionalidad: "Bélgica", club_origen: "Manchester City" },
    { id: "ex_9", nombre: "Virgil van Dijk", posicion: "DEF", rating: 90, velocidad: 79, tiro: 60, pase: 74, defensa: 91, fisico: 88, nacionalidad: "Países Bajos", club_origen: "Liverpool" },
    { id: "ex_10", nombre: "Mohamed Salah", posicion: "DEL", rating: 89, velocidad: 89, tiro: 88, pase: 83, defensa: 45, fisico: 77, nacionalidad: "Egipto", club_origen: "Liverpool" },
    { id: "ex_11", nombre: "Federico Valverde", posicion: "MED", rating: 89, velocidad: 88, tiro: 84, pase: 85, defensa: 82, fisico: 86, nacionalidad: "Uruguay", club_origen: "Real Madrid" },
    { id: "ex_12", nombre: "Gianluigi Donnarumma", posicion: "ARQ", rating: 89, velocidad: 54, tiro: 30, pase: 74, defensa: 89, fisico: 85, nacionalidad: "Italia", club_origen: "PSG" },
    { id: "ex_13", nombre: "Thibaut Courtois", posicion: "ARQ", rating: 90, velocidad: 55, tiro: 30, pase: 74, defensa: 90, fisico: 86, nacionalidad: "Bélgica", club_origen: "Real Madrid" },
    { id: "ex_14", nombre: "Achraf Hakimi", posicion: "DEF", rating: 87, velocidad: 93, tiro: 75, pase: 81, defensa: 78, fisico: 79, nacionalidad: "Marruecos", club_origen: "PSG" },
    { id: "ex_15", nombre: "Florian Wirtz", posicion: "MED", rating: 88, velocidad: 84, tiro: 82, pase: 88, defensa: 56, fisico: 70, nacionalidad: "Alemania", club_origen: "Bayer Leverkusen" },
    { id: "ex_16", nombre: "Franco Mastantuono", posicion: "MED", rating: 82, velocidad: 83, tiro: 79, pase: 84, defensa: 52, fisico: 71, nacionalidad: "Argentina", club_origen: "River Plate" },
    { id: "ex_17", nombre: "Edinson Cavani", posicion: "DEL", rating: 84, velocidad: 77, tiro: 86, pase: 75, defensa: 54, fisico: 82, nacionalidad: "Uruguay", club_origen: "Boca Juniors" },
    { id: "ex_18", nombre: "Miguel Borja", posicion: "DEL", rating: 82, velocidad: 79, tiro: 84, pase: 70, defensa: 40, fisico: 84, nacionalidad: "Colombia", club_origen: "River Plate" }
  ];

  const DEFAULT_MARKET_PLAYERS = [
    ...HISTORIC_PLAYERS.map(p => ({
      id: "m_" + p.plantel_jugador_id,
      nombre: `${p.nombre} ${p.apellido}`,
      posicion: p.posicion,
      rating: p.valoracion,
      velocidad: p.valoracion - Math.floor(Math.random() * 8),
      tiro: p.posicion === "DEL" ? p.valoracion : 65,
      pase: p.posicion === "MED" ? p.valoracion : 70,
      defensa: (p.posicion === "DEF" || p.posicion === "ARQ") ? p.valoracion : 50,
      fisico: 80,
      nacionalidad: p.seleccion,
      club_origen: `Mundial ${p.anio}`
    })),
    ...EXTRA_MARKET_PLAYERS
  ];

  const DEFAULT_TEAMS = [
    {
      id: "arg_2022", name: "Argentina 2022", short: "ARG", rating: 91, color: "#75aadb", color_secundario: "#ffffff",
      dt_nombre: "Lionel Scaloni", formacion: "4-3-3", estilo: "Ofensivo",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 2).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "bra_2002", name: "Brasil 2002", short: "BRA", rating: 92, color: "#ffd45a", color_secundario: "#009c3b",
      dt_nombre: "Luiz Felipe Scolari", formacion: "3-5-2", estilo: "Ofensivo",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 3).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "fra_2018", name: "Francia 2018", short: "FRA", rating: 90, color: "#002395", color_secundario: "#ed2939",
      dt_nombre: "Didier Deschamps", formacion: "4-3-3", estilo: "Equilibrado",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 4).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "esp_2010", name: "España 2010", short: "ESP", rating: 92, color: "#c60b1e", color_secundario: "#ffc400",
      dt_nombre: "Vicente del Bosque", formacion: "4-3-3", estilo: "Posesión",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 5).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "ale_2014", name: "Alemania 2014", short: "ALE", rating: 91, color: "#f8fafc", color_secundario: "#111827",
      dt_nombre: "Joachim Löw", formacion: "4-3-3", estilo: "Presión Alta",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 6).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "ita_2006", name: "Italia 2006", short: "ITA", rating: 91, color: "#0052b4", color_secundario: "#ffffff",
      dt_nombre: "Marcello Lippi", formacion: "4-4-2", estilo: "Contraataque",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 7).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "por_2016", name: "Portugal 2016", short: "POR", rating: 88, color: "#b91c1c", color_secundario: "#15803d",
      dt_nombre: "Fernando Santos", formacion: "4-3-3", estilo: "Equilibrado",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 11).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "ned_2010", name: "Países Bajos 2010", short: "NED", rating: 89, color: "#f97316", color_secundario: "#0f172a",
      dt_nombre: "Bert van Marwijk", formacion: "4-2-3-1", estilo: "Ofensivo",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 10).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "cro_2018", name: "Croacia 2018", short: "CRO", rating: 88, color: "#ef4444", color_secundario: "#ffffff",
      dt_nombre: "Zlatko Dalić", formacion: "4-3-3", estilo: "Posesión",
      jugadores: HISTORIC_PLAYERS.filter(p => p.plantel_id === 12).map(p => ({
        nombre: `${p.nombre} ${p.apellido}`, posicion: p.posicion, rating: p.valoracion, dorsal: p.dorsal, es_titular: 1
      }))
    },
    {
      id: "real_madrid", name: "Real Madrid", short: "RMA", rating: 91, color: "#ffffff", color_secundario: "#fbbf24",
      dt_nombre: "Carlo Ancelotti", formacion: "4-3-3", estilo: "Ofensivo",
      jugadores: [
        { nombre: "Thibaut Courtois", posicion: "ARQ", rating: 90, dorsal: 1, es_titular: 1 },
        { nombre: "Dani Carvajal", posicion: "DEF", rating: 86, dorsal: 2, es_titular: 1 },
        { nombre: "Antonio Rüdiger", posicion: "DEF", rating: 87, dorsal: 22, es_titular: 1 },
        { nombre: "Federico Valverde", posicion: "MED", rating: 89, dorsal: 8, es_titular: 1 },
        { nombre: "Jude Bellingham", posicion: "MED", rating: 90, dorsal: 5, es_titular: 1 },
        { nombre: "Kylian Mbappé", posicion: "DEL", rating: 91, dorsal: 9, es_titular: 1 },
        { nombre: "Vinícius Jr.", posicion: "DEL", rating: 91, dorsal: 7, es_titular: 1 }
      ]
    },
    {
      id: "man_city", name: "Manchester City", short: "MCI", rating: 90, color: "#6cabdd", color_secundario: "#1c2c5b",
      dt_nombre: "Pep Guardiola", formacion: "4-3-3", estilo: "Posesión",
      jugadores: [
        { nombre: "Ederson Moraes", posicion: "ARQ", rating: 88, dorsal: 31, es_titular: 1 },
        { nombre: "Rúben Dias", posicion: "DEF", rating: 88, dorsal: 3, es_titular: 1 },
        { nombre: "Joško Gvardiol", posicion: "DEF", rating: 84, dorsal: 24, es_titular: 1 },
        { nombre: "Rodri Hernández", posicion: "MED", rating: 91, dorsal: 16, es_titular: 1 },
        { nombre: "Kevin De Bruyne", posicion: "MED", rating: 91, dorsal: 17, es_titular: 1 },
        { nombre: "Phil Foden", posicion: "DEL", rating: 87, dorsal: 47, es_titular: 1 },
        { nombre: "Erling Haaland", posicion: "DEL", rating: 91, dorsal: 9, es_titular: 1 }
      ]
    },
    {
      id: "liverpool", name: "Liverpool FC", short: "LIV", rating: 88, color: "#c8102e", color_secundario: "#00b2a9",
      dt_nombre: "Arne Slot", formacion: "4-3-3", estilo: "Presión Alta",
      jugadores: [
        { nombre: "Alisson Becker", posicion: "ARQ", rating: 89, dorsal: 1, es_titular: 1 },
        { nombre: "Virgil van Dijk", posicion: "DEF", rating: 90, dorsal: 4, es_titular: 1 },
        { nombre: "Alexis Mac Allister", posicion: "MED", rating: 86, dorsal: 10, es_titular: 1 },
        { nombre: "Mohamed Salah", posicion: "DEL", rating: 89, dorsal: 11, es_titular: 1 }
      ]
    },
    {
      id: "river_plate", name: "River Plate", short: "RIV", rating: 83, color: "#e11d48", color_secundario: "#ffffff",
      dt_nombre: "Marcelo Gallardo", formacion: "4-3-3", estilo: "Ofensivo",
      jugadores: [
        { nombre: "Franco Armani", posicion: "ARQ", rating: 81, dorsal: 1, es_titular: 1 },
        { nombre: "Franco Mastantuono", posicion: "MED", rating: 82, dorsal: 30, es_titular: 1 },
        { nombre: "Miguel Borja", posicion: "DEL", rating: 82, dorsal: 9, es_titular: 1 }
      ]
    },
    {
      id: "boca_juniors", name: "Boca Juniors", short: "BOC", rating: 82, color: "#1d4ed8", color_secundario: "#facc15",
      dt_nombre: "Fernando Gago", formacion: "4-3-3", estilo: "Contraataque",
      jugadores: [
        { nombre: "Sergio Romero", posicion: "ARQ", rating: 80, dorsal: 1, es_titular: 1 },
        { nombre: "Edinson Cavani", posicion: "DEL", rating: 84, dorsal: 10, es_titular: 1 }
      ]
    }
  ];

  // ================= ESTADO GLOBAL =================
  const state = {
    teams: [...DEFAULT_TEAMS],
    marketPlayers: [...DEFAULT_MARKET_PLAYERS],
    customTeams: [],
    home: null,
    away: null,
    minute: 0,
    score: [0, 0],
    running: false,
    paused: false,
    speed: 2,
    duration: 90,
    events: [],
    stats: null,
    timer: null,
    soundEnabled: true,
    inGameTactic: "equilibrado",
    activeSlotIndex: null,
    activeSlotType: "pitch",
    dtSquad: {
      name: "Foco Dream Team",
      short: "FDT",
      dt: "DT Táctico",
      color: "#b9ff57",
      colorSec: "#0d1b15",
      formation: "4-3-3",
      style: "Ofensivo",
      players: [],
      bench: []
    },
    currentUser: null,
    currentRankingJuegoId: 3,
    globalWs: null,
    wsReconnectTimer: null,
    lastMatchPoints: 120,
    lastMatchDuration: 45
  };

  // ================= ESTADO DEL MODO DRAFT (PDF 1) =================
  const draftState = {
    partidaId: null,
    nombreEquipo: "Mi Selección Draft",
    formacion: "4-3-3",
    sorteo: null,
    equipoSlots: {}, // clave: slot (ARQ, LD, etc) -> valor: objeto jugador
    activeSlot: null,
    activePos: "DC"
  };

  const DRAFT_SLOTS = [
    { slot: "ARQ", label: "Arquero", pos: "ARQ", x: 50, y: 88, num: 1 },
    { slot: "LI", label: "Lat. Izq", pos: "DEF", x: 16, y: 68, num: 3 },
    { slot: "DFC1", label: "Central Izq", pos: "DEF", x: 38, y: 72, num: 2 },
    { slot: "DFC2", label: "Central Der", pos: "DEF", x: 62, y: 72, num: 6 },
    { slot: "LD", label: "Lat. Der", pos: "DEF", x: 84, y: 68, num: 4 },
    { slot: "MC1", label: "Volante Izq", pos: "MED", x: 28, y: 46, num: 8 },
    { slot: "MC2", label: "Pivote Central", pos: "MED", x: 50, y: 52, num: 5 },
    { slot: "MC3", label: "Volante Der", pos: "MED", x: 72, y: 46, num: 10 },
    { slot: "EI", label: "Extremo Izq", pos: "DEL", x: 20, y: 22, num: 11 },
    { slot: "DC", label: "Delantero Centro", pos: "DEL", x: 50, y: 16, num: 9 },
    { slot: "ED", label: "Extremo Der", pos: "DEL", x: 80, y: 22, num: 7 }
  ];

  // ================= SONIDO (WEB AUDIO API) =================
  const Sound = {
    ctx: null,
    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    },
    whistle() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const t = this.ctx.currentTime;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc1.frequency.setValueAtTime(2600, t);
        osc2.frequency.setValueAtTime(2950, t);
        gain.gain.setValueAtTime(0.01, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);

        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + 0.35);
        osc2.stop(t + 0.35);
      } catch (e) {}
    },
    cheer() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const t = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 1.5;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(800, t);
        filter.Q.setValueAtTime(1.5, t);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.01, t);
        gain.gain.linearRampToValueAtTime(0.25, t + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 1.4);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(t);
        noise.stop(t + 1.5);
      } catch (e) {}
    },
    kick() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(35, t + 0.12);
        gain.gain.setValueAtTime(0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.12);
      } catch (e) {}
    }
  };

  function showToast(message, type = "success") {
    const container = $("#toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "error" ? "❌" : type === "info" ? "ℹ️" : "✅";
    toast.innerHTML = `<span>${icon}</span><div>${message}</div>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  function go(name) {
    $$(".screen").forEach(x => x.classList.remove("active"));
    const target = $(`#screen-${name}`);
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (name === "stats-sql") {
      cargarEstadisticasSql();
    }
    if (name === "ranking") {
      recargarRankingPantalla();
    }
  }

  window.go = go;

  // ================= CLIENTE API HÍBRIDO (PHP / NODE / LOCAL FALLBACK) =================
  async function apiFetch(pathPhp, pathNode, options = {}) {
    // 1. Probar PHP en Apache
    try {
      const res = await fetch(`juego-futbol-api/${pathPhp}`, options);
      if (res.ok) return await res.json();
    } catch (e) {}

    // 2. Probar Node en puerto 3000
    if (pathNode) {
      try {
        const host = window.location.hostname || "localhost";
        const res = await fetch(`http://${host}:3000/api/${pathNode}`, options);
        if (res.ok) return await res.json();
      } catch (e) {}
    }

    return null; // Fallback
  }

  // ================= LÓGICA DEL MODO DRAFT (PDF 1) =================
  async function initDraft() {
    // Recuperar partidaId desde localStorage (PDF 1 Pág 15)
    const savedPartidaId = Number(localStorage.getItem("partidaId"));
    if (savedPartidaId) {
      draftState.partidaId = savedPartidaId;
      await recargarEquipoDraft();
    } else {
      await comenzarPartidaDraft("Mi Selección Draft", "4-3-3", false);
    }
    renderDraftPitchSlots();
  }

  async function comenzarPartidaDraft(nombreEquipo = "Mi Selección Draft", formacion = "4-3-3", notificar = true) {
    draftState.nombreEquipo = nombreEquipo;
    draftState.formacion = formacion;
    draftState.equipoSlots = {};

    // 1. Intentar llamar al backend para crear la partida (PDF 1 Pág 10 & 14)
    const res = await apiFetch("partidas.php", "partidas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre_equipo: nombreEquipo, formacion: formacion })
    });

    if (res && res.id) {
      draftState.partidaId = Number(res.id);
    } else {
      // Fallback local
      draftState.partidaId = Date.now();
    }

    localStorage.setItem("partidaId", draftState.partidaId);

    if ($("#draftPartidaTitle")) {
      $("#draftPartidaTitle").textContent = `Partida #${draftState.partidaId} · ${nombreEquipo}`;
    }
    if ($("#draftPartidaSubtitle")) {
      $("#draftPartidaSubtitle").textContent = `Formación: ${formacion} · Sorteá una selección y elegí tus jugadores`;
    }

    renderDraftPitchSlots();
    if (notificar) showToast(`¡Partida #${draftState.partidaId} iniciada! Sorteá una selección.`, "success");
  }

  async function tirarSorteoDraft() {
    Sound.whistle();

    // 1. Intentar sorteo desde el backend (PDF 1 Pág 8-9 & 14)
    const res = await apiFetch("sorteo.php", "sorteo");

    if (res && res.seleccion) {
      draftState.sorteo = res;
    } else {
      // Fallback con datos de HISTORIC_PLANTELES
      const idx = Math.floor(Math.random() * HISTORIC_PLANTELES.length);
      draftState.sorteo = HISTORIC_PLANTELES[idx];
    }

    if ($("#sorteoResultado")) {
      $("#sorteoResultado").textContent = `${draftState.sorteo.seleccion} - Mundial ${draftState.sorteo.anio}`;
    }
    if ($("#sorteoDetalle")) {
      $("#sorteoDetalle").textContent = `Plantel #${draftState.sorteo.plantel_id} sorteado. Hacé clic en cualquier posición de la cancha.`;
    }

    // Si ya había un slot seleccionado, actualizar candidatos
    if (draftState.activeSlot) {
      await verCandidatosParaSlot(draftState.activeSlot);
    }

    showToast(`¡Sorteado: ${draftState.sorteo.seleccion} (${draftState.sorteo.anio})!`, "info");
  }

  async function verCandidatosParaSlot(slotObj) {
    draftState.activeSlot = slotObj;
    draftState.activePos = slotObj.pos;

    // Resaltar visualmente el slot activo
    $$(".draft-player-node").forEach(n => n.classList.remove("active-slot"));
    $(`#slot_node_${slotObj.slot}`)?.classList.add("active-slot");

    if ($("#draftSlotPanelTitle")) {
      $("#draftSlotPanelTitle").textContent = `Candidatos para ${slotObj.slot} (${slotObj.label})`;
    }

    if (!draftState.sorteo) {
      if ($("#draftCandidatosList")) {
        $("#draftCandidatosList").innerHTML = `
          <div style="text-align:center; padding:30px 10px; color:var(--muted);">
            <p>Primero presioná el botón <strong>"🎲 Tirar / Sortear"</strong> para obtener una selección.</p>
          </div>
        `;
      }
      return;
    }

    // 2. Pedir jugadores al backend (PDF 1 Pág 9 & 14)
    const plantelId = draftState.sorteo.plantel_id;
    let jugadores = await apiFetch(
      `jugadores.php?plantel_id=${plantelId}&posicion=${slotObj.pos}`,
      `jugadores?plantel_id=${plantelId}&posicion=${slotObj.pos}`
    );

    if (!jugadores || !Array.isArray(jugadores)) {
      // Fallback local
      jugadores = HISTORIC_PLAYERS.filter(p => p.plantel_id === plantelId && p.posicion === slotObj.pos);
    }

    renderCandidatosList(jugadores, slotObj);
  }

  function renderCandidatosList(candidatos, slotObj) {
    const list = $("#draftCandidatosList");
    if (!list) return;
    list.innerHTML = "";

    if (candidatos.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding:25px 10px; color:var(--muted);">
          <p>No hay jugadores en posición <strong>${slotObj.pos}</strong> en ${draftState.sorteo.seleccion} ${draftState.sorteo.anio}.</p>
          <small>Presioná "Tirar / Sortear" nuevamente para cambiar de selección.</small>
        </div>
      `;
      return;
    }

    candidatos.forEach(c => {
      const item = document.createElement("div");
      item.className = "modal-player-item";
      item.innerHTML = `
        <div class="modal-p-left">
          <div class="modal-p-ovr">${c.valoracion || c.rating}</div>
          <div>
            <strong>${c.nombre} ${c.apellido}</strong>
            <small style="display:block; color:var(--muted);">${c.posicion} · Dorsal #${c.dorsal || "--"} · ${draftState.sorteo.seleccion}</small>
          </div>
        </div>
        <button class="primary" style="padding:6px 14px; font-size:0.75rem;">Elegir</button>
      `;
      item.onclick = () => elegirJugadorParaDraft(c, slotObj.slot);
      list.appendChild(item);
    });
  }

  async function elegirJugadorParaDraft(jugador, slot) {
    Sound.kick();

    // 1. Guardar en base de datos vía PHP o Node (PDF 1 Pág 10-11 & 14)
    await apiFetch("guardar_jugador.php", "guardar_jugador", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partida_id: draftState.partidaId,
        plantel_jugador_id: jugador.plantel_jugador_id,
        slot: slot
      })
    });

    // Guardar en estado local
    draftState.equipoSlots[slot] = {
      ...jugador,
      seleccion: draftState.sorteo ? draftState.sorteo.seleccion : "N/A",
      anio: draftState.sorteo ? draftState.sorteo.anio : 2022
    };

    localStorage.setItem(`draftEquipo_${draftState.partidaId}`, JSON.stringify(draftState.equipoSlots));

    renderDraftPitchSlots();
    showToast(`¡${jugador.nombre} ${jugador.apellido} asignado a ${slot}!`, "success");
  }

  async function quitarJugadorDeDraft(slot, e) {
    if (e) e.stopPropagation();

    // 1. Llamar a quitar_jugador.php (PDF 1 Pág 11)
    await apiFetch("quitar_jugador.php", "quitar_jugador", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partida_id: draftState.partidaId,
        slot: slot
      })
    });

    delete draftState.equipoSlots[slot];
    localStorage.setItem(`draftEquipo_${draftState.partidaId}`, JSON.stringify(draftState.equipoSlots));

    renderDraftPitchSlots();
    showToast(`Posición ${slot} liberada.`, "info");
  }

  async function recargarEquipoDraft() {
    // 1. Pedir a equipo.php (PDF 1 Pág 11-12 & 15)
    const filas = await apiFetch(`equipo.php?partida_id=${draftState.partidaId}`, `equipo?partida_id=${draftState.partidaId}`);

    if (filas && Array.isArray(filas) && filas.length > 0) {
      draftState.equipoSlots = {};
      filas.forEach(f => {
        draftState.equipoSlots[f.slot] = f;
      });
    } else {
      // Fallback a localStorage
      const local = localStorage.getItem(`draftEquipo_${draftState.partidaId}`);
      if (local) {
        try { draftState.equipoSlots = JSON.parse(local); } catch (e) {}
      }
    }

    if ($("#draftPartidaTitle")) {
      $("#draftPartidaTitle").textContent = `Partida #${draftState.partidaId} · ${draftState.nombreEquipo}`;
    }

    renderDraftPitchSlots();
  }

  function renderDraftPitchSlots() {
    const container = $("#draftPitchSlots");
    if (!container) return;
    container.innerHTML = "";

    let totalVal = 0;
    let count = 0;

    DRAFT_SLOTS.forEach(s => {
      const player = draftState.equipoSlots[s.slot];
      const node = document.createElement("div");
      node.className = `player-node draft-player-node ${!player ? "draft-slot-empty" : ""}`;
      node.id = `slot_node_${s.slot}`;
      node.style.left = `${s.x}%`;
      node.style.top = `${s.y}%`;
      node.onclick = () => verCandidatosParaSlot(s);

      if (player) {
        totalVal += (player.valoracion || player.rating || 80);
        count++;
        const pName = (player.apellido || player.nombre || "Jugador");
        node.innerHTML = `
          <button class="remove-slot-btn" onclick="quitarJugadorDeDraft('${s.slot}', event)" title="Quitar">✕</button>
          <div class="player-circle">
            <span class="num">${player.dorsal || s.num}</span>
            <span class="rating-badge">${player.valoracion || player.rating}</span>
          </div>
          <div class="player-label">
            <span class="slot-tag">${s.slot}</span> ${pName}
          </div>
        `;
      } else {
        node.innerHTML = `
          <div class="player-circle" style="background:#091a12; border-color:rgba(185,255,87,0.4);">
            <span class="num" style="color:var(--accent); font-size:0.75rem;">+</span>
          </div>
          <div class="player-label">
            <span class="slot-tag">${s.slot}</span> <small style="color:var(--muted);">${s.pos}</small>
          </div>
        `;
      }
      container.appendChild(node);
    });

    const media = count > 0 ? Math.round(totalVal / count) : "--";
    if ($("#draftMediaBadge")) $("#draftMediaBadge").textContent = media;
  }

  window.quitarJugadorDeDraft = quitarJugadorDeDraft;

  // ================= SIMULAR PARTIDO CON EQUIPO DRAFT (PDF 1 PÁG 16) =================
  function simularPartidoConDraft() {
    const keys = Object.keys(draftState.equipoSlots);
    if (keys.length < 5) {
      showToast("Completá al menos 5 posiciones en el Draft para disputar un partido.", "error");
      return;
    }

    const jugadoresList = keys.map(k => {
      const p = draftState.equipoSlots[k];
      return {
        nombre: `${p.nombre} ${p.apellido}`,
        posicion: p.posicion,
        rating: p.valoracion || p.rating || 82,
        dorsal: p.dorsal || 10,
        es_titular: 1
      };
    });

    const draftTeam = {
      id: "draft_" + draftState.partidaId,
      name: draftState.nombreEquipo || "Equipo Draft",
      short: "DFT",
      color: "#b9ff57",
      color_primario: "#b9ff57",
      dt_nombre: "DT Selección",
      formacion: draftState.formacion || "4-3-3",
      rating: Math.round(jugadoresList.reduce((acc, j) => acc + j.rating, 0) / jugadoresList.length),
      jugadores: jugadoresList
    };

    state.home = draftTeam;
    // Rival: un equipo histórico predeterminado
    state.away = DEFAULT_TEAMS[1]; // Brasil 2002 o Francia

    setLiveNames();
    start();
  }

  // ================= CONSULTA SQL ESTADÍSTICAS (PDF 1 PÁGS 16-17) =================
  async function cargarEstadisticasSql() {
    const tbody = $("#sqlStatsTableBody");
    if (!tbody) return;

    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:20px; color:var(--muted);">Consultando MySQL...</td></tr>`;

    let data = await apiFetch("estadisticas.php", "estadisticas");

    if (!data || !Array.isArray(data) || data.length === 0) {
      // Fallback con datos calculados localmente de HISTORIC_PLAYERS
      const counts = {};
      HISTORIC_PLAYERS.forEach(p => {
        if (!counts[p.seleccion]) counts[p.seleccion] = { count: 0, sum: 0 };
        counts[p.seleccion].count++;
        counts[p.seleccion].sum += p.valoracion;
      });
      data = Object.keys(counts).map(k => ({
        seleccion: k,
        cantidad_jugadores: counts[k].count,
        promedio_valoracion: (counts[k].sum / counts[k].count).toFixed(1)
      })).sort((a, b) => b.promedio_valoracion - a.promedio_valoracion);
    }

    tbody.innerHTML = "";
    data.forEach((row, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight:900; color:var(--accent);">${i + 1}</td>
        <td><strong>${row.seleccion}</strong></td>
        <td>${row.cantidad_jugadores} futbolistas</td>
        <td><b style="color:var(--accent);">${row.promedio_valoracion}</b></td>
      `;
      tbody.appendChild(tr);
    });
  }

  // ================= MODO DT LIBRE (SQUAD BUILDER & MYSQL EXPORT) =================
  function initDtSquad() {
    autoFillSquad(false);
  }

  function autoFillSquad(showNotif = true) {
    const formation = state.dtSquad.formation;
    const slots = DRAFT_SLOTS;
    const usedIds = new Set();

    const filledPlayers = slots.map((slot, idx) => {
      const candidates = state.marketPlayers.filter(p => p.posicion === slot.pos && !usedIds.has(p.id));
      const chosen = candidates[0] || state.marketPlayers.find(p => !usedIds.has(p.id)) || state.marketPlayers[0];
      if (chosen) usedIds.add(chosen.id);

      return {
        ...chosen,
        posicion: slot.pos,
        dorsal: slot.num,
        slot_label: slot.label,
        es_titular: 1
      };
    });

    state.dtSquad.players = filledPlayers;
    const benchPositions = ["POR", "DEF", "MED", "DEL"];
    state.dtSquad.bench = benchPositions.map((pos, i) => {
      const cand = state.marketPlayers.find(p => p.posicion === pos && !usedIds.has(p.id)) || state.marketPlayers[i];
      if (cand) usedIds.add(cand.id);
      return { ...cand, dorsal: 12 + i, es_titular: 0 };
    });

    renderPitchNodes();
    renderBenchSlots();
    calculateSquadRatings();

    if (showNotif) showToast("¡Once titular completado con estrellas!", "success");
  }

  function renderPitchNodes() {
    const container = $("#pitchNodes");
    if (!container) return;
    container.innerHTML = "";

    DRAFT_SLOTS.forEach((slot, index) => {
      const player = state.dtSquad.players[index];
      const node = document.createElement("div");
      node.className = "player-node";
      node.style.left = `${slot.x}%`;
      node.style.top = `${slot.y}%`;
      node.onclick = () => openPlayerSelector(index, "pitch", slot.pos);

      const pName = player ? player.nombre.split(" ").slice(-1)[0] : "Vacío";
      const pRating = player ? player.rating : "--";
      const pNum = player ? (player.dorsal || slot.num) : slot.num;

      node.innerHTML = `
        <div class="player-circle">
          <span class="num">${pNum}</span>
          <span class="rating-badge">${pRating}</span>
        </div>
        <div class="player-label">
          <span class="player-pos-tag">${slot.pos}</span>${pName}
        </div>
      `;
      container.appendChild(node);
    });
  }

  function renderBenchSlots() {
    const container = $("#benchSlots");
    if (!container) return;
    container.innerHTML = "";

    state.dtSquad.bench.forEach((player, idx) => {
      const card = document.createElement("div");
      card.className = "bench-card";
      card.onclick = () => openPlayerSelector(idx, "bench", player ? player.posicion : "MED");

      card.innerHTML = `
        <div class="b-badge">${player ? player.posicion : "+"}</div>
        <div class="b-info">
          <b>${player ? player.nombre : "Elegir suplente"}</b>
          <small>Rating: ${player ? player.rating : "--"}</small>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function calculateSquadRatings() {
    const starters = state.dtSquad.players.filter(Boolean);
    if (starters.length === 0) return;

    const atkPlayers = starters.filter(p => p.posicion === "DEL");
    const midPlayers = starters.filter(p => p.posicion === "MED");
    const defPlayers = starters.filter(p => p.posicion === "DEF" || p.posicion === "POR");

    const avg = arr => arr.length ? Math.round(arr.reduce((s, p) => s + p.rating, 0) / arr.length) : 75;

    const ovrAtk = avg(atkPlayers);
    const ovrMid = avg(midPlayers);
    const ovrDef = avg(defPlayers);
    const ovrGen = Math.round((ovrAtk * 0.35) + (ovrMid * 0.35) + (ovrDef * 0.30));

    state.dtSquad.rating_general = ovrGen;
    state.dtSquad.rating_ataque = ovrAtk;
    state.dtSquad.rating_medio = ovrMid;
    state.dtSquad.rating_defensa = ovrDef;

    if ($("#ovrGeneral")) $("#ovrGeneral").textContent = ovrGen;
    if ($("#ovrAttack")) $("#ovrAttack").textContent = ovrAtk;
    if ($("#ovrMidfield")) $("#ovrMidfield").textContent = ovrMid;
    if ($("#ovrDefense")) $("#ovrDefense").textContent = ovrDef;
  }

  function openPlayerSelector(slotIndex, slotType, requiredPos) {
    state.activeSlotIndex = slotIndex;
    state.activeSlotType = slotType;

    const modal = $("#playerSelectorModal");
    if (!modal) return;
    modal.style.display = "flex";
    $("#selectorModalTitle").textContent = `Elegir Jugador (${requiredPos})`;
    $("#selectorModalSubtitle").textContent = `Filtrando por posición: ${requiredPos}`;

    renderModalPlayers(requiredPos, "");
    $("#modalSearchInput").value = "";
    $("#modalSearchInput").oninput = e => renderModalPlayers(requiredPos, e.target.value);
  }

  function closePlayerSelector() {
    $("#playerSelectorModal").style.display = "none";
  }

  window.closePlayerSelector = closePlayerSelector;

  function renderModalPlayers(requiredPos, query = "") {
    const list = $("#modalPlayerList");
    if (!list) return;
    list.innerHTML = "";

    const q = query.toLowerCase().trim();
    let filtered = state.marketPlayers.filter(p => {
      const matchPos = !requiredPos || p.posicion === requiredPos;
      const matchText = !q || p.nombre.toLowerCase().includes(q) || (p.club_origen && p.club_origen.toLowerCase().includes(q));
      return matchPos && matchText;
    });

    if (filtered.length === 0) {
      filtered = state.marketPlayers.filter(p => !q || p.nombre.toLowerCase().includes(q));
    }

    filtered.forEach(p => {
      const item = document.createElement("div");
      item.className = "modal-player-item";
      item.innerHTML = `
        <div class="modal-p-left">
          <div class="modal-p-ovr">${p.rating}</div>
          <div>
            <strong>${p.nombre}</strong>
            <small style="display:block; color:var(--muted);">${p.posicion} · ${p.club_origen || "Libre"} · ${p.nacionalidad || "N/A"}</small>
          </div>
        </div>
        <button class="primary" style="padding:6px 14px; font-size:0.75rem;">Elegir</button>
      `;
      item.onclick = () => choosePlayerForSlot(p);
      list.appendChild(item);
    });
  }

  function choosePlayerForSlot(player) {
    if (state.activeSlotType === "pitch") {
      const targetPos = state.dtSquad.players[state.activeSlotIndex]?.posicion || player.posicion;
      state.dtSquad.players[state.activeSlotIndex] = {
        ...player,
        posicion: targetPos,
        dorsal: state.dtSquad.players[state.activeSlotIndex]?.dorsal || 10,
        es_titular: 1
      };
      renderPitchNodes();
    } else {
      state.dtSquad.bench[state.activeSlotIndex] = { ...player, es_titular: 0 };
      renderBenchSlots();
    }
    calculateSquadRatings();
    closePlayerSelector();
    showToast(`Asignaste a ${player.nombre}.`, "info");
  }

  function generateTeamSql(team) {
    const safe = str => (str || "").replace(/'/g, "''");
    const teamName = safe(team.nombre || team.name);
    const short = safe(team.abreviatura || team.short);
    const dt = safe(team.dt_nombre);
    const colorPrim = team.color_primario || team.color || "#b9ff57";
    const colorSec = team.color_secundario || "#0d1b15";
    const form = safe(team.formacion || "4-3-3");
    const style = safe(team.estilo || "Ofensivo");
    const ovr = team.rating_general || team.rating || 82;

    const playersSql = (team.jugadores || []).map(j => {
      const pName = safe(j.nombre);
      const pos = safe(j.posicion || "MED");
      const dorsal = +j.dorsal || 10;
      const rat = +j.rating || 80;
      return `(@equipo_id, '${pName}', '${pos}', ${dorsal}, ${rat}, 1)`;
    }).join(",\n");

    return `-- ============================================================
-- EQUIPO EXPORTADO: ${teamName}
-- Compatible con juego_draft y phpMyAdmin
-- ============================================================
USE \`juego_draft\`;

INSERT INTO \`partidas\` (\`nombre_equipo\`, \`formacion\`)
VALUES ('${teamName}', '${form}');

SET @equipo_id = LAST_INSERT_ID();
`;
  }

  function downloadSqlFile(filename, sqlContent) {
    const blob = new Blob([sqlContent], { type: "text/sql;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }

  function saveTeamDirectly() {
    const nameInput = $("#teamNameInput");
    const shortInput = $("#teamShortInput");
    const dtInput = $("#teamDtInput");
    const colorInput = $("#teamColorInput");
    const colorSecInput = $("#teamColorSecInput");
    const formationSelect = $("#teamFormationSelect");
    const styleSelect = $("#teamStyleSelect");

    const teamData = {
      id: "dt_" + Date.now(),
      nombre: nameInput.value.trim() || "Mi Club DT",
      name: nameInput.value.trim() || "Mi Club DT",
      abreviatura: (shortInput.value.trim() || "DT").toUpperCase(),
      short: (shortInput.value.trim() || "DT").toUpperCase(),
      color_primario: colorInput.value,
      color: colorInput.value,
      color_secundario: colorSecInput.value,
      dt_nombre: dtInput.value.trim() || "Director Técnico",
      formacion: formationSelect.value,
      estilo: styleSelect.value,
      rating_general: state.dtSquad.rating_general || 82,
      rating: state.dtSquad.rating_general || 82,
      es_personalizado: 1,
      jugadores: [
        ...state.dtSquad.players.map((p, i) => ({ ...p, dorsal: p.dorsal || (i + 1), es_titular: 1 })),
        ...state.dtSquad.bench.map((p, i) => ({ ...p, dorsal: p.dorsal || (12 + i), es_titular: 0 }))
      ]
    };

    const sqlCode = generateTeamSql(teamData);
    const cleanFileName = `equipo_${teamData.abreviatura.toLowerCase()}_${Date.now()}.sql`;
    downloadSqlFile(cleanFileName, sqlCode);

    state.customTeams.unshift(teamData);
    localStorage.setItem("focoCustomTeams", JSON.stringify(state.customTeams));
    state.teams = [...DEFAULT_TEAMS, ...state.customTeams];
    updateTeamsCounter();
    setupTeams();

    showToast(`¡Equipo '${teamData.name}' guardado! Se descargó ${cleanFileName}.`, "success");
    switchDtTab("my-teams");
  }

  function renderSavedTeamsList() {
    const container = $("#savedTeamsList");
    if (!container) return;
    container.innerHTML = "";

    if (state.customTeams.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:50px 20px; color:var(--muted);">
          <h3>No creaste ningún equipo aún</h3>
          <p>Andá a la pestaña "Armar Plantilla", elegí tus jugadores estrella y presioná "Guardar".</p>
          <button class="primary" style="margin-top:15px;" onclick="switchDtTab('builder')">Comenzar a armar equipo</button>
        </div>
      `;
      return;
    }

    state.customTeams.forEach(team => {
      const card = document.createElement("div");
      card.className = "saved-team-card";
      card.innerHTML = `
        <div>
          <div class="team-card-head">
            <div class="team-crest" style="background:${team.color || '#b9ff57'}; color:#06100c;">
              ${team.short || team.abreviatura}
            </div>
            <div>
              <h3>${team.name || team.nombre}</h3>
              <small>DT: ${team.dt_nombre || "DT"} · ${team.formacion || "4-3-3"}</small>
            </div>
          </div>
          <div class="team-card-stats">
            <div><small>Media</small><b>${team.rating || 80}</b></div>
            <div><small>Estilo</small><b>${team.estilo || "Ofensivo"}</b></div>
            <div><small>Jugadores</small><b>${team.jugadores ? team.jugadores.length : 11}</b></div>
          </div>
        </div>
        <div class="team-card-actions">
          <button class="primary" onclick="playWithTeam('${team.id}')">▶ Jugar</button>
          <button class="secondary danger-text" onclick="deleteSavedTeam('${team.id}')">Eliminar</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function deleteSavedTeam(teamId) {
    if (!confirm("¿Seguro que querés eliminar este equipo?")) return;
    state.customTeams = state.customTeams.filter(t => t.id != teamId);
    localStorage.setItem("focoCustomTeams", JSON.stringify(state.customTeams));
    state.teams = [...DEFAULT_TEAMS, ...state.customTeams];
    updateTeamsCounter();
    setupTeams();
    renderSavedTeamsList();
    showToast("Equipo eliminado.", "info");
  }

  window.deleteSavedTeam = deleteSavedTeam;

  function playWithTeam(teamId) {
    const chosen = state.teams.find(t => t.id == teamId);
    if (!chosen) return;
    state.home = chosen;
    renderTeams();
    go("teams");
    showToast(`Seleccionaste a ${chosen.name}.`, "success");
  }

  window.playWithTeam = playWithTeam;

  function switchDtTab(tabId) {
    $$(".tab-btn").forEach(b => b.classList.remove("active"));
    $$(".dt-tab-content").forEach(c => c.classList.remove("active"));

    if (tabId === "builder") {
      $("#tabBuilderBtn")?.classList.add("active");
      $("#dt-tab-builder")?.classList.add("active");
      renderPitchNodes();
      renderBenchSlots();
    } else if (tabId === "my-teams") {
      $("#tabMyTeamsBtn")?.classList.add("active");
      $("#dt-tab-my-teams")?.classList.add("active");
      renderSavedTeamsList();
    } else if (tabId === "market") {
      $("#tabMarketBtn")?.classList.add("active");
      $("#dt-tab-market")?.classList.add("active");
      renderMarketCards();
    }
  }

  window.switchDtTab = switchDtTab;

  function renderMarketCards(filterPos = "ALL", query = "") {
    const container = $("#marketCardsContainer");
    if (!container) return;
    container.innerHTML = "";

    const q = query.toLowerCase().trim();
    const filtered = state.marketPlayers.filter(p => {
      const matchPos = filterPos === "ALL" || p.posicion === filterPos;
      const matchQ = !q || p.nombre.toLowerCase().includes(q) || (p.club_origen && p.club_origen.toLowerCase().includes(q));
      return matchPos && matchQ;
    });

    filtered.forEach(p => {
      const card = document.createElement("div");
      card.className = "player-market-card";
      card.innerHTML = `
        <div>
          <div class="p-head">
            <span class="p-ovr">${p.rating}</span>
            <span class="p-pos ${p.posicion}">${p.posicion}</span>
          </div>
          <div class="p-body">
            <h4>${p.nombre}</h4>
            <small>${p.nacionalidad || "N/A"} · ${p.club_origen || "Mundial"}</small>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function openCreatePlayerModal() {
    $("#createPlayerModal").style.display = "flex";
  }

  function closeCreatePlayerModal() {
    $("#createPlayerModal").style.display = "none";
  }

  window.openCreatePlayerModal = openCreatePlayerModal;
  window.closeCreatePlayerModal = closeCreatePlayerModal;

  function submitCustomPlayer() {
    const name = $("#custPlayerName").value.trim();
    if (!name) return;

    const newPlayer = {
      id: "cust_" + Date.now(),
      nombre: name,
      posicion: $("#custPlayerPos").value,
      rating: +$("#custPlayerRating").value || 84,
      nacionalidad: $("#custPlayerCountry").value || "Argentina",
      club_origen: $("#custPlayerClub").value || "Creado",
      velocidad: +$("#custVel").value || 80,
      tiro: +$("#custTir").value || 80,
      pase: +$("#custPas").value || 80,
      defensa: +$("#custDef").value || 70,
      fisico: 75
    };

    state.marketPlayers.unshift(newPlayer);
    closeCreatePlayerModal();
    renderMarketCards();
    showToast(`¡Jugador '${name}' agregado al mercado!`, "success");
  }

  window.submitCustomPlayer = submitCustomPlayer;

  function loadSavedTeams() {
    const saved = localStorage.getItem("focoCustomTeams");
    if (saved) {
      try { state.customTeams = JSON.parse(saved); } catch (e) { state.customTeams = []; }
    }
    state.teams = [...DEFAULT_TEAMS, ...state.customTeams];
    updateTeamsCounter();
    setupTeams();
  }

  function updateTeamsCounter() {
    if ($("#myTeamsCount")) $("#myTeamsCount").textContent = state.customTeams.length;
  }

  // ================= MATCH SETUP & SIMULATION =================
  function setupTeams() {
    const box = $("#teamList");
    if (!box) return;
    box.innerHTML = "";

    state.teams.forEach(t => {
      const b = document.createElement("button");
      const isCustom = t.es_personalizado ? "⭐ " : "";
      b.className = t.es_personalizado ? "custom-team-btn" : "";
      b.textContent = `${isCustom}${t.short || t.abreviatura} · ${t.name || t.nombre} (${t.rating || 80})`;
      b.onclick = () => choose(t);
      box.appendChild(b);
    });

    if (!state.home) state.home = state.teams[0];
    if (!state.away) state.away = state.teams[1];
    renderTeams();
  }

  let chooseSide = 0;
  function choose(t) {
    if (chooseSide === 0) {
      state.home = t;
      chooseSide = 1;
    } else {
      if (t.id === state.home.id) return;
      state.away = t;
      chooseSide = 0;
    }
    renderTeams();
  }

  function renderTeams() {
    if (!state.home || !state.away) return;

    [["home", state.home], ["away", state.away]].forEach(([side, t]) => {
      const name = t.name || t.nombre;
      const short = t.short || t.abreviatura;
      const color = t.color || t.color_primario || "#b9ff57";
      const rating = t.rating || 80;
      const dt = t.dt_nombre ? `DT: ${t.dt_nombre}` : "DT Táctico";

      if ($(`#${side}Name`)) $(`#${side}Name`).textContent = name;
      if ($(`#${side}Badge`)) {
        $(`#${side}Badge`).textContent = short;
        $(`#${side}Badge`).style.background = color;
      }
      if ($(`#${side}Rating`)) $(`#${side}Rating`).textContent = rating;
      if ($(`#${side}DtBadge`)) $(`#${side}DtBadge`).textContent = dt;
    });

    $$("#teamList button").forEach(b => {
      const hShort = state.home.short || state.home.abreviatura;
      const aShort = state.away.short || state.away.abreviatura;
      b.classList.toggle("selected", b.textContent.includes(` ${hShort} `) || b.textContent.includes(` ${aShort} `));
    });
  }

  function freshStats() {
    return {
      possession: [50, 50],
      shots: [0, 0],
      onTarget: [0, 0],
      passes: [0, 0],
      fouls: [0, 0],
      corners: [0, 0],
      offsides: [0, 0],
      yellow: [0, 0],
      danger: [0, 0],
      attacks: [0, 0],
      scorers: []
    };
  }

  function start() {
    clearInterval(state.timer);
    state.minute = 0;
    state.score = [0, 0];
    state.events = [];
    state.stats = freshStats();
    state.running = true;
    state.paused = false;
    state.inGameTactic = "equilibrado";
    state.speed = +$("#defaultSpeed")?.value || state.speed;
    if ($("#speed")) $("#speed").value = state.speed;

    setLiveNames();
    $("#timeline").innerHTML = "";
    updateUI();
    go("live");

    Sound.whistle();
    addEvent(0, "▶", "Pitazo inicial del árbitro.", "Comienza el partido. Los dos seleccionados disputan la posesión.");
    state.timer = setInterval(tick, 420);
  }

  function setLiveNames() {
    [["liveHome", state.home], ["liveAway", state.away]].forEach(([id, t]) => {
      $(`#${id}Name`).textContent = t.name || t.nombre;
      $(`#${id}Badge`).textContent = t.short || t.abreviatura;
      $(`#${id}Badge`).style.background = t.color || t.color_primario || "#b9ff57";
      if ($(`#${id}Tactics`)) $(`#${id}Tactics`).textContent = `${t.formacion || "4-3-3"} · ${t.estilo || "Ofensivo"}`;
    });
  }

  function tick() {
    if (!state.running || state.paused) return;
    const steps = state.speed;
    for (let i = 0; i < steps; i++) {
      if (!state.running) break;
      state.minute++;
      simulateMinute();
      if (state.minute >= state.duration) {
        finish();
        break;
      }
    }
    updateUI();
  }

  function weighted(a, b) {
    const x = Math.max(40, a);
    const y = Math.max(40, b);
    return Math.random() < (x / (x + y));
  }

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function getPlayerName(side, posGroup = "DEL") {
    const team = side === 0 ? state.home : state.away;
    if (team.jugadores && team.jugadores.length > 0) {
      const candidates = team.jugadores.filter(p => posGroup === "ANY" || p.posicion === posGroup);
      if (candidates.length > 0) {
        return candidates[Math.floor(Math.random() * candidates.length)].nombre;
      }
      return team.jugadores[Math.floor(Math.random() * team.jugadores.length)].nombre;
    }
    return side === 0 ? "Messi" : "Ronaldo";
  }

  function simulateMinute() {
    let h = state.home.rating || 82;
    let a = state.away.rating || 82;

    if (state.inGameTactic === "ofensivo") h += 4;
    else if (state.inGameTactic === "posesion") h += 2;
    else if (state.inGameTactic === "defensivo") h -= 2;

    let favored = weighted(h, a) ? 0 : 1;
    state.stats.attacks[favored] += Math.random() < 0.55 ? 1 : 0;

    updateRadarPitch(favored);

    if (Math.random() < 0.75) {
      let p = favored;
      state.stats.possession[p] += Math.random() < 0.5 ? 1 : -1;
      state.stats.possession[p] = clamp(state.stats.possession[p], 32, 68);
      state.stats.possession[1] = 100 - state.stats.possession[0];
    }

    if (Math.random() < 0.85) {
      let p = weighted(h, a) ? 0 : 1;
      state.stats.passes[p] += Math.floor(4 + Math.random() * 8);
    }

    if (Math.random() < 0.33) {
      let p = weighted(h, a) ? 0 : 1;
      state.stats.shots[p]++;
      state.stats.danger[p] += Math.random() < 0.65 ? 1 : 0;
      if (Math.random() < 0.50) state.stats.onTarget[p]++;

      const shooter = getPlayerName(p, "DEL");
      const assister = getPlayerName(p, "MED");
      const gk = getPlayerName(p === 0 ? 1 : 0, "ARQ");

      const chance = (0.02 + (state.stats.onTarget[p] - state.stats.shots[p] * 0.3) * 0.003) * (state.minute > 75 ? 1.15 : 1);

      if (Math.random() < chance) {
        state.score[p]++;
        state.stats.scorers.push({ minute: state.minute, player: shooter, team: p === 0 ? state.home.name : state.away.name });
        triggerRadarPulse();
        Sound.cheer();
        addEvent(
          state.minute,
          "⚽",
          `¡GOOOOOOL DE ${p === 0 ? state.home.name.toUpperCase() : state.away.name.toUpperCase()}!`,
          `¡Gran definición de ${shooter}! Asistencia precisa de ${assister}.`
        );
      } else if (Math.random() < 0.34) {
        Sound.kick();
        addEvent(
          state.minute,
          "🥅",
          `¡Ocasión para ${p === 0 ? state.home.name : state.away.name}!`,
          `Disparo de ${shooter}. ¡Responde ${gk} con una tapada salvadora!`
        );
      }
    }

    if (Math.random() < 0.11) {
      let p = weighted(h, a) ? 0 : 1;
      state.stats.fouls[p]++;
      if (Math.random() < 0.22) {
        state.stats.yellow[p]++;
        const foulPlayer = getPlayerName(p, "DEF");
        addEvent(state.minute, "🟨", `Amonestación en ${p === 0 ? state.home.name : state.away.name}.`, `Falta táctica de ${foulPlayer}.`);
      }
    }

    if (Math.random() < 0.08) {
      let p = weighted(h, a) ? 0 : 1;
      state.stats.corners[p]++;
      addEvent(state.minute, "🚩", `Córner para ${p === 0 ? state.home.name : state.away.name}.`, "Centro cerrado al área.");
    }

    if (state.minute === 45) {
      Sound.whistle();
      addEvent(45, "⏸️", "Entretiempo.", `Parcial: ${state.home.name} ${state.score[0]} — ${state.score[1]} ${state.away.name}.`);
    }
    if (state.minute === 46) {
      Sound.whistle();
      addEvent(46, "▶", "Segundo tiempo en marcha.", "Se reanuda el encuentro.");
    }
    if (state.minute === 90) {
      addEvent(90, "⏱️", "Tiempo reglamentario cumplido.", "Se juegan los instantes finales.");
    }
  }

  function updateRadarPitch(favoredSide) {
    const ball = $("#radarBall");
    if (!ball) return;
    const targetX = favoredSide === 0 ? (65 + Math.random() * 26) : (10 + Math.random() * 25);
    const targetY = 25 + Math.random() * 50;
    ball.style.left = `${targetX}%`;
    ball.style.top = `${targetY}%`;
  }

  function triggerRadarPulse() {
    const pulse = $("#radarPulse");
    if (!pulse) return;
    pulse.classList.remove("active");
    void pulse.offsetWidth;
    pulse.classList.add("active");
  }

  function addEvent(min, icon, title, desc = "") {
    state.events.unshift({ min, icon, title, desc });
    if (state.events.length > 90) state.events.pop();

    const e = document.createElement("article");
    e.className = "event" + (icon === "⚽" ? " goal" : icon === "🟨" ? " card" : "");
    e.innerHTML = `
      <div class="minute">${min}'</div>
      <div class="icon">${icon}</div>
      <div>
        <strong>${title}</strong>
        ${desc ? `<p>${desc}</p>` : ""}
      </div>
    `;
    const box = $("#timeline");
    if (box) box.prepend(e);
  }

  function statRow(label, a, b) {
    const total = (a + b) || 1;
    const pa = Math.round((a / total) * 100);
    return `
      <div class="stat">
        <div class="stat-head">
          <b>${a}</b>
          <span>${label}</span>
          <b>${b}</b>
        </div>
        <div class="stat-bar">
          <i style="width:${pa}%"></i>
          <i class="away" style="width:${100 - pa}%"></i>
        </div>
      </div>
    `;
  }

  function updateStats() {
    const s = state.stats;
    if (!s) return;
    const statsBox = $("#stats");
    if (statsBox) {
      statsBox.innerHTML = [
        statRow("Posesión (%)", Math.round(s.possession[0]), Math.round(s.possession[1])),
        statRow("Tiros Totales", s.shots[0], s.shots[1]),
        statRow("Tiros al Arco", s.onTarget[0], s.onTarget[1]),
        statRow("Pases", s.passes[0], s.passes[1]),
        statRow("Faltas", s.fouls[0], s.fouls[1]),
        statRow("Corners", s.corners[0], s.corners[1]),
        statRow("Amarillas", s.yellow[0], s.yellow[1])
      ].join("");
    }

    if ($("#dangerHome")) $("#dangerHome").textContent = s.danger[0];
    if ($("#dangerAway")) $("#dangerAway").textContent = s.danger[1];

    let m = clamp(50 + (s.possession[0] - 50) * 1.2 + (state.score[0] - state.score[1]) * 8, 10, 90);
    if ($("#momentumFill")) $("#momentumFill").style.width = `${m}%`;
    if ($("#momentumHome")) $("#momentumHome").textContent = `${Math.round(m)}%`;
    if ($("#momentumAway")) $("#momentumAway").textContent = `${Math.round(100 - m)}%`;
  }

  function updateUI() {
    if ($("#liveHomeScore")) $("#liveHomeScore").textContent = state.score[0];
    if ($("#liveAwayScore")) $("#liveAwayScore").textContent = state.score[1];
    if ($("#liveMinute")) $("#liveMinute").textContent = `${state.minute}'`;

    const diff = state.score[0] - state.score[1];
    const statusText = $("#matchStatus");
    if (statusText) {
      statusText.textContent = diff === 0
        ? "Partido parejo y muy disputado en la mitad de la cancha."
        : diff > 0
          ? `${state.home.name} lidera el marcador y controla el balón.`
          : `${state.away.name} se pone arriba. Se adelantan las líneas.`;
    }
    updateStats();
  }

  function pause() {
    state.paused = !state.paused;
    const btn = $("#pauseBtn");
    if (btn) btn.textContent = state.paused ? "▶ Continuar" : "Ⅱ Pausar";
  }

  async function finish() {
    if (!state.running) return;
    state.running = false;
    clearInterval(state.timer);
    state.timer = null;

    Sound.whistle();

    $("#resHome").textContent = state.home.name;
    $("#resAway").textContent = state.away.name;
    $("#resHomeBadge").textContent = state.home.short || "LOC";
    $("#resAwayBadge").textContent = state.away.short || "VIS";
    $("#resHomeBadge").style.background = state.home.color || "#b9ff57";
    $("#resAwayBadge").style.background = state.away.color || "#55d98a";
    $("#resHS").textContent = state.score[0];
    $("#resAS").textContent = state.score[1];

    const h = state.score[0];
    const a = state.score[1];
    $("#resultHeadline").textContent = h === a ? "Empate reglamentario." : h > a ? `¡Victoria de ${state.home.name}!` : `¡Victoria de ${state.away.name}!`;

    computeMvp();

    const s = state.stats;
    $("#finalStats").innerHTML = `
      <div><small>Posesión</small><b>${Math.round(s.possession[0])}% — ${Math.round(s.possession[1])}%</b></div>
      <div><small>Tiros</small><b>${s.shots[0]} — ${s.shots[1]}</b></div>
      <div><small>Al Arco</small><b>${s.onTarget[0]} — ${s.onTarget[1]}</b></div>
      <div><small>Corners</small><b>${s.corners[0]} — ${s.corners[1]}</b></div>
    `;

    // 2. GUARDAR RESULTADO EN MYSQL (PDF 1 Pág 16 & PDF 2 Pág 15)
    if (draftState.partidaId) {
      await apiFetch("guardar_resultado.php", "guardar_resultado", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partida_id: draftState.partidaId,
          ronda: "Cuartos de final",
          rival: state.away.name,
          goles_favor: h,
          goles_contra: a
        })
      });
      showToast(`Resultado guardado en MySQL (tabla 'resultados').`, "info");
    }

    saveCareer(h > a);

    // 3. CALCULAR PUNTOS PARA EL RANKING GLOBAL (GUÍA FINAL: POST /api/partidas)
    let calculatedPoints = (h * 25) + (s.onTarget[0] * 5);
    if (h > a) calculatedPoints += 60;
    else if (h === a) calculatedPoints += 30;
    else calculatedPoints += 15;
    calculatedPoints = Math.min(Math.max(calculatedPoints, 40), 300);

    state.lastMatchPoints = calculatedPoints;
    state.lastMatchDuration = state.duration || 45;

    if ($("#rankPointsPreview")) {
      $("#rankPointsPreview").textContent = `${calculatedPoints} PTS`;
    }
    const btnGuardarRank = $("#btnGuardarPartidaRanking");
    if (btnGuardarRank) {
      btnGuardarRank.disabled = false;
      btnGuardarRank.textContent = "📤 Guardar en Ranking (POST /api/partidas)";
    }
    if ($("#saveRankingMsg")) {
      $("#saveRankingMsg").textContent = "";
    }

    go("result");
  }

  function computeMvp() {
    let mvpName = "Diego Maradona";
    let mvpDesc = "Calificación 9.6 · Desequilibrio individual y liderazgo en la cancha.";
    if (state.stats.scorers.length > 0) {
      mvpName = state.stats.scorers[0].player;
      mvpDesc = "Calificación 9.5 · Autor del gol decisivo del partido.";
    }
    if ($("#mvpPlayerName")) $("#mvpPlayerName").textContent = mvpName;
    if ($("#mvpPlayerDesc")) $("#mvpPlayerDesc").textContent = mvpDesc;
  }

  function saveCareer(win) {
    let c = JSON.parse(localStorage.getItem("focoCareer") || '{"matches":0,"wins":0}');
    c.matches++;
    if (win) c.wins++;
    localStorage.setItem("focoCareer", JSON.stringify(c));
    if ($("#careerMatches")) $("#careerMatches").textContent = c.matches;
    if ($("#careerWins")) $("#careerWins").textContent = c.wins;
  }

  function loadCareer() {
    let c = JSON.parse(localStorage.getItem("focoCareer") || '{"matches":0,"wins":0}');
    if ($("#careerMatches")) $("#careerMatches").textContent = c.matches;
    if ($("#careerWins")) $("#careerWins").textContent = c.wins;
  }

  function loadSettings() {
    let s = JSON.parse(localStorage.getItem("focoLiveSettings") || "null");
    if (s) {
      state.duration = +s.duration || 90;
      state.speed = +s.speed || 2;
      state.soundEnabled = s.sound !== false;
      if ($("#duration")) $("#duration").value = state.duration;
      if ($("#defaultSpeed")) $("#defaultSpeed").value = state.speed;
      if ($("#sound")) $("#sound").checked = state.soundEnabled;
    }
  }

  function saveSettings() {
    const dur = +$("#duration")?.value || 90;
    const spd = +$("#defaultSpeed")?.value || 2;
    const snd = $("#sound")?.checked ?? true;

    state.duration = dur;
    state.speed = spd;
    state.soundEnabled = snd;

    localStorage.setItem("focoLiveSettings", JSON.stringify({ duration: dur, speed: spd, sound: snd }));
    showToast("Configuración guardada.", "success");
    go("menu");
  }

  // ================= EVENT LISTENERS =================
  function setupEventListeners() {
    $$("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

    if ($("#startBtn")) $("#startBtn").onclick = start;
    if ($("#rematch")) $("#rematch").onclick = start;
    if ($("#pauseBtn")) $("#pauseBtn").onclick = pause;
    if ($("#finishBtn")) $("#finishBtn").onclick = finish;
    if ($("#speed")) $("#speed").onchange = e => state.speed = +e.target.value;

    const soundToggle = $("#soundToggleBtn");
    if (soundToggle) {
      soundToggle.onclick = () => {
        state.soundEnabled = !state.soundEnabled;
        soundToggle.textContent = state.soundEnabled ? "🔊 Sonido" : "🔇 Silencio";
        showToast(state.soundEnabled ? "Sonido activado" : "Sonido silenciado", "info");
      };
    }

    if ($("#saveSettings")) $("#saveSettings").onclick = saveSettings;

    // Modo Draft Buttons (PDF 1)
    if ($("#btnTirarSorteo")) $("#btnTirarSorteo").onclick = tirarSorteoDraft;
    if ($("#btnNuevaPartida")) {
      $("#btnNuevaPartida").onclick = () => {
        const nombre = prompt("Nombre del equipo para la nueva partida:", "Mi Selección Draft") || "Mi Selección Draft";
        comenzarPartidaDraft(nombre, "4-3-3", true);
      };
    }
    if ($("#btnJugarConDraft")) $("#btnJugarConDraft").onclick = simularPartidoConDraft;
    if ($("#btnReiniciarDraft")) {
      $("#btnReiniciarDraft").onclick = () => {
        if (confirm("¿Vaciar los jugadores de esta partida?")) {
          draftState.equipoSlots = {};
          renderDraftPitchSlots();
          showToast("Equipo del draft vaciado.", "info");
        }
      };
    }
    if ($("#btnRefreshSqlStats")) $("#btnRefreshSqlStats").onclick = cargarEstadisticasSql;

    // Modo DT Creador
    const saveBtn = $("#saveTeamBtn");
    if (saveBtn) saveBtn.onclick = saveTeamDirectly;
    if ($("#autoFillSquadBtn")) $("#autoFillSquadBtn").onclick = () => autoFillSquad(true);
    if ($("#autoFillBenchBtn")) $("#autoFillBenchBtn").onclick = () => autoFillSquad(true);
    if ($("#clearSquadBtn")) {
      $("#clearSquadBtn").onclick = () => {
        state.dtSquad.players = [];
        renderPitchNodes();
        calculateSquadRatings();
        showToast("Plantilla vaciada.", "info");
      };
    }

    if ($("#openCreatePlayerModalBtn")) $("#openCreatePlayerModalBtn").onclick = openCreatePlayerModal;

    $$(".filter-pill").forEach(pill => {
      pill.onclick = () => {
        $$(".filter-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        renderMarketCards(pill.dataset.pos, $("#marketSearchInput")?.value || "");
      };
    });

    const marketSearch = $("#marketSearchInput");
    if (marketSearch) {
      marketSearch.oninput = e => {
        const activePos = $(".filter-pill.active")?.dataset.pos || "ALL";
        renderMarketCards(activePos, e.target.value);
      };
    }

    $$(".tactic-btn").forEach(btn => {
      btn.onclick = () => {
        $$(".tactic-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.inGameTactic = btn.dataset.tactic;
        showToast(`Táctica: ${btn.textContent}`, "info");
      };
    });
  }

  // =========================================================================
  // SISTEMA CONECTADO: RANKING, AUTENTICACIÓN, ROLES Y WEBSOCKETS (GUÍA FINAL)
  // =========================================================================

  const NOMBRES_JUEGOS_GLOBAL = {
    1: "Juego 1: Modo Draft Táctico",
    2: "Juego 2: Modo DT & Partidos",
    3: "Juego 3: Foco Football Skills"
  };

  function isNodeBackend() {
    return window.location.port === "3000";
  }

  function getPhpApiUrl() {
    // Si está en XAMPP Apache (puerto 80/443 o sin puerto), usar ruta relativa ./api.php
    if (!window.location.port || window.location.port === "80" || window.location.port === "443") {
      return "./api.php";
    }
    // Si está en Live Server / servidor estático (ej. puerto 5500), apuntar a Apache en puerto 80
    const host = window.location.hostname || "localhost";
    return `http://${host}/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/api.php`;
  }

  function resolveConnectedEndpoint(path) {
    if (isNodeBackend()) {
      return path;
    }
    if (window.location.protocol === "file:") {
      return `http://localhost/FocoFootball_LiveSim_V2/FocoFootball_LiveSim_V2/api.php${toPhpQuery(path)}`;
    }
    return `${getPhpApiUrl()}${toPhpQuery(path)}`;
  }

  function toPhpQuery(path) {
    if (path.startsWith("/api/ranking")) {
      const q = path.includes("?") ? "&" + path.split("?")[1] : "";
      return `?action=ranking${q}`;
    }
    if (path.startsWith("/api/partidas/todas")) {
      const q = path.includes("?") ? "&" + path.split("?")[1] : "";
      return `?action=partidas_todas${q}`;
    }
    if (path.startsWith("/api/partidas/")) {
      const id = path.substring("/api/partidas/".length);
      return `?action=delete_partida&id=${encodeURIComponent(id)}`;
    }
    if (path === "/api/partidas") return "?action=partidas";
    if (path === "/api/me") return "?action=me";
    if (path === "/api/auth/login") return "?action=login";
    if (path === "/api/auth/register") return "?action=register";
    if (path === "/api/auth/logout") return "?action=logout";
    return "";
  }

  async function parseJsonSafe(res) {
    const text = await res.text();
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch (e) {
      return null;
    }
  }

  async function fetchConnected(path, options = {}) {
    const method = (options.method || "GET").toUpperCase();
    const headers = { ...(options.headers || {}) };
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method) && state.csrfToken) {
      headers["X-CSRF-Token"] = state.csrfToken;
    }
    return fetch(resolveConnectedEndpoint(path), {
      credentials: "include",
      ...options,
      headers
    });
  }

  // 1. FUNCIÓN EXACTA DE LA GUÍA FINAL (Pág 1)
  // async function consultarRanking(juegoId) { ... }
  async function consultarRanking(juegoId) {
    const respuesta = await fetchConnected(`/api/ranking?juegoId=${juegoId}`);
    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error(`El juego ${juegoId} no existe (HTTP 404)`);
      }
      throw new Error(`No se pudo cargar el ranking (HTTP ${respuesta.status})`);
    }
    return respuesta.json();
  }

  // 2. CARGAR Y RENDERIZAR RANKING EN LA PANTALLA
  async function recargarRankingPantalla() {
    const tbody = $("#tbodyRankingMain");
    const title = $("#rankingGameTitle");
    const desc = $("#rankingGameDesc");
    const jId = state.currentRankingJuegoId;

    if (title) title.textContent = NOMBRES_JUEGOS_GLOBAL[jId] || `Juego ID ${jId}`;
    if (desc) desc.innerHTML = `Consumiendo <code>GET /api/ranking?juegoId=${jId}</code> · Tiempo real vía WebSockets`;

    if (!tbody) return;

    // Llamar a consultarRanking usando await dentro de un try/catch (Guía Pág 1)
    try {
      const isAdmin = state.currentUser && state.currentUser.rol === 'admin';
      const [ranking, todasPartidas] = await Promise.all([
        consultarRanking(jId),
        isAdmin
          ? fetchConnected(`/api/partidas/todas?juegoId=${jId}`).then(r => (r.ok ? r.json() : [])).catch(() => [])
          : Promise.resolve([])
      ]);

      // Si todavía no hay resultados, devuelvan un arreglo vacío: [] (Guía Pág 1)
      if (!Array.isArray(ranking) || ranking.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="${isAdmin ? 4 : 3}" style="text-align:center; padding:30px; color:var(--muted);">
              📭 No hay partidas registradas todavía para este juego.<br>
              <small>¡Jugá una partida para inaugurar la tabla de posiciones!</small>
            </td>
          </tr>
        `;
        return;
      }

      let html = "";

      ranking.forEach((item, idx) => {
        const pos = idx + 1;
        let posDisplay = `#${pos}`;
        if (pos === 1) posDisplay = "🥇 1°";
        else if (pos === 2) posDisplay = "🥈 2°";
        else if (pos === 3) posDisplay = "🥉 3°";

        let adminBtn = "";
        if (isAdmin) {
          // Buscar el ID real de la partida que corresponde a este puntaje en el ranking
          const partidasMatch = (todasPartidas || [])
            .filter(p => p.usuarioId === item.usuarioId && p.puntos === item.puntos)
            .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
          const partidaId = partidasMatch.length > 0 ? partidasMatch[0].id : null;

          adminBtn = `
            <td style="text-align:right;">
              ${partidaId !== null
                ? `<button class="btn-delete-record" onclick="retirarPartidaRanking(${partidaId})" title="Retirar resultado inválido (DELETE /api/partidas/${partidaId})">🗑️ Retirar</button>`
                : `<span style="color:var(--muted); font-size:0.75rem;">Sin ID</span>`
              }
            </td>
          `;
        }

        html += `
          <tr>
            <td class="pos-col">${posDisplay}</td>
            <td>
              <strong>${escapeHtml(item.alias)}</strong>
              <small style="color:var(--muted); font-size:0.75rem; margin-left:6px;">(ID: ${item.usuarioId})</small>
            </td>
            <td class="points-col">${item.puntos} PTS</td>
            ${adminBtn}
          </tr>
        `;
      });

      tbody.innerHTML = html;

    } catch (err) {
      // Si falla, muestren el mensaje del error (Guía Pág 1)
      tbody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center; padding:30px; color:var(--red);">
            ⚠️ Error: ${escapeHtml(err.message)}
          </td>
        </tr>
      `;
    }
  }

  // 3. CAMBIAR JUEGO EN LA PANTALLA DE RANKING (Guía Pág 3)
  function cambiarJuegoRanking(juegoId) {
    state.currentRankingJuegoId = juegoId;
    if ($("#btnJuego1")) $("#btnJuego1").classList.toggle("active", juegoId === 1);
    if ($("#btnJuego2")) $("#btnJuego2").classList.toggle("active", juegoId === 2);
    if ($("#btnJuego3")) $("#btnJuego3").classList.toggle("active", juegoId === 3);
    recargarRankingPantalla();
  }

  // 4. RETIRAR PARTIDA DEL RANKING (OPERACIÓN ADMIN: DELETE /api/partidas/:id)
  async function retirarPartidaRanking(partidaId) {
    if (!state.currentUser || state.currentUser.rol !== 'admin') {
      showToast("Acceso denegado: solo un administrador puede retirar partidas.", "error");
      return;
    }

    if (!confirm(`¿Confirmás retirar la partida #${partidaId} del ranking?`)) {
      return;
    }

    try {
      const res = await fetchConnected(`/api/partidas/${partidaId}`, {
        method: "DELETE"
      });

      if (res.status === 403) {
        const errJson = await parseJsonSafe(res);
        showToast(errJson?.error || "Error 403: Permisos insuficientes.", "error");
        return;
      }
      if (!res.ok) {
        const errJson = await parseJsonSafe(res);
        showToast(errJson?.error || "No se pudo retirar la partida.", "error");
        return;
      }

      showToast("Partida retirada del ranking con éxito (DELETE 200).", "success");
      recargarRankingPantalla();
    } catch (e) {
      showToast("Error de conexión al retirar la partida.", "error");
    }
  }

  // 5. GUARDAR PARTIDA EN EL RANKING (POST /api/partidas) (Guía Págs 1 y 2)
  async function guardarPartidaEnRanking() {
    const btn = $("#btnGuardarPartidaRanking");
    const msg = $("#saveRankingMsg");

    if (!state.currentUser) {
      showToast("Debes iniciar sesión para registrar tu partida en el ranking.", "warning");
      openAuthModal();
      return;
    }

    const datos = {
      juegoId: 3,
      puntos: state.lastMatchPoints || 120,
      duracionSegundos: state.lastMatchDuration || 45
    };

    if (btn) {
      btn.disabled = true;
      btn.textContent = "⏳ Guardando en el servidor...";
    }
    if (msg) {
      msg.textContent = "";
      msg.style.color = "var(--muted)";
    }

    try {
      // En fetch, esta operación se configura con method: "POST",
      // Content-Type: application/json y body: JSON.stringify(datos) (Guía Pág 1)
      const respuesta = await fetchConnected('/api/partidas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      // El servidor responde 201 y el identificador creado (Guía Pág 2)
      if (respuesta.status === 201) {
        const resJson = (await parseJsonSafe(respuesta)) || {};
        if (msg) {
          msg.textContent = `✅ ¡Guardado con éxito! (ID Partida: ${resJson.id})`;
          msg.style.color = "var(--green)";
        }
        showToast(`¡Partida guardada en la BD compartida (ID #${resJson.id})!`, "success");
        if (btn) btn.textContent = "✓ Partida Registrada";

        // Vuelvan a pedir el ranking cuando el servidor confirme (Guía Pág 2)
        recargarRankingPantalla();

      } else if (respuesta.status === 400 || respuesta.status === 403) {
        // Si no cumple las reglas, estado 400 y mensaje entendible (Guía Pág 2)
        const errJson = (await parseJsonSafe(respuesta)) || {};
        if (msg) {
          msg.textContent = `❌ ${errJson.error || 'Datos no válidos'}`;
          msg.style.color = "var(--red)";
        }
        showToast(errJson.error || "Puntaje rechazado por las reglas.", "error");
        if (btn) btn.disabled = false;

      } else if (respuesta.status === 401) {
        if (msg) {
          msg.textContent = "❌ Sesión expirada. Inicie sesión nuevamente.";
          msg.style.color = "var(--red)";
        }
        showToast("Sesión expirada. Inicie sesión nuevamente.", "warning");
        if (btn) btn.disabled = false;
        openAuthModal();

      } else {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

    } catch (err) {
      // En la pantalla, avisen que se guardó solamente después de recibir la confirmación.
      // Si se pierde la conexión, el jugador no debería ver un mensaje de éxito. (Guía Pág 2)
      if (msg) {
        msg.textContent = `❌ Error de conexión al guardar resultado: ${err.message}`;
        msg.style.color = "var(--red)";
      }
      showToast("No se pudo conectar con el servidor para guardar la partida.", "error");
      if (btn) {
        btn.disabled = false;
        btn.textContent = "📤 Reintentar Guardar Partida";
      }
    }
  }

  // 6. AUTENTICACIÓN Y RECUPERACIÓN DE SESIÓN (GET /api/me) (Guía Pág 2)
  async function verificarSesion() {
    const aliasEl = $("#userAliasDisplay");
    const roleEl = $("#userRoleBadge");
    const btnAuth = $("#btnOpenAuthModal");
    const btnOut = $("#btnLogout");
    const adminBanner = $("#adminModeBanner");
    const thAdmin = $("#thAdminAction");

    try {
      // Incorporen una consulta como GET /api/me.
      // Devuelve identificador, alias y rol. Si no hay sesión, 401. (Guía Pág 2)
      const res = await fetchConnected('/api/me');
      if (res.ok) {
        const user = await parseJsonSafe(res);
        if (user && user.alias) {
          state.currentUser = user;
          state.csrfToken = user.csrfToken || state.csrfToken || null;

          if (aliasEl) aliasEl.textContent = user.alias;
          if (roleEl) {
            roleEl.textContent = user.rol.toUpperCase();
            roleEl.className = `role-pill ${user.rol}`;
            roleEl.style.display = "inline-block";
          }
          if (btnAuth) btnAuth.style.display = "none";
          if (btnOut) btnOut.style.display = "inline-flex";

          const isAdmin = user.rol === 'admin';
          if (adminBanner) adminBanner.style.display = isAdmin ? "flex" : "none";
          if (thAdmin) thAdmin.style.display = isAdmin ? "table-cell" : "none";
          return;
        }
      }
    } catch (e) {}

    // No hay sesión activa
    state.currentUser = null;
    state.csrfToken = null;
    if (aliasEl) aliasEl.textContent = "Invitado";
    if (roleEl) roleEl.style.display = "none";
    if (btnAuth) btnAuth.style.display = "inline-flex";
    if (btnOut) btnOut.style.display = "none";
    if (adminBanner) adminBanner.style.display = "none";
    if (thAdmin) thAdmin.style.display = "none";
  }

  // 7. INICIAR SESIÓN (POST /api/auth/login)
  async function submitLogin() {
    const alias = $("#loginAlias")?.value?.trim();
    const password = $("#loginPass")?.value?.trim();
    const alertBox = $("#authAlert");

    if (!alias || !password) {
      if (alertBox) {
        alertBox.textContent = "Completá alias y contraseña.";
        alertBox.style.display = "block";
      }
      return;
    }

    try {
      const res = await fetchConnected('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alias, password })
      });

      const data = await parseJsonSafe(res);
      if (!data) {
        if (alertBox) {
          alertBox.textContent = `Error HTTP ${res.status} en ${res.url}. Verificá que Apache y MySQL estén iniciados en XAMPP.`;
          alertBox.style.display = "block";
        }
        return;
      }

      if (!res.ok) {
        if (alertBox) {
          alertBox.textContent = data.error || "Credenciales incorrectas.";
          alertBox.style.display = "block";
        }
        return;
      }

      state.csrfToken = data.csrfToken || null;
      showToast(`¡Sesión iniciada como ${data.usuario.alias}! (Rol: ${data.usuario.rol})`, "success");
      closeAuthModal();
      await verificarSesion();
      recargarRankingPantalla();

    } catch (e) {
      if (alertBox) {
        alertBox.textContent = "No se pudo conectar con el servidor Node.js (puerto 3000). Ejecutá 'node server.js'.";
        alertBox.style.display = "block";
      }
    }
  }

  // 8. REGISTRO (POST /api/auth/register)
  async function submitRegister() {
    const alias = $("#regAlias")?.value?.trim();
    const password = $("#regPass")?.value?.trim();
    const alertBox = $("#authAlert");

    if (!alias || alias.length < 3) {
      if (alertBox) {
        alertBox.textContent = "El alias debe tener al menos 3 caracteres.";
        alertBox.style.display = "block";
      }
      return;
    }
    if (!password || password.length < 4) {
      if (alertBox) {
        alertBox.textContent = "La contraseña debe tener al menos 4 caracteres.";
        alertBox.style.display = "block";
      }
      return;
    }

    try {
      const res = await fetchConnected('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alias, password })
      });

      const data = await parseJsonSafe(res);
      if (!data) {
        if (alertBox) {
          alertBox.textContent = `Error HTTP ${res.status} en ${res.url}. Verificá que Apache y MySQL estén iniciados en XAMPP.`;
          alertBox.style.display = "block";
        }
        return;
      }

      if (!res.ok) {
        if (alertBox) {
          alertBox.textContent = data.error || "No se pudo crear la cuenta.";
          alertBox.style.display = "block";
        }
        return;
      }

      state.csrfToken = data.csrfToken || null;
      showToast(`¡Cuenta de jugador '${data.usuario.alias}' creada con éxito!`, "success");
      closeAuthModal();
      await verificarSesion();
      recargarRankingPantalla();

    } catch (e) {
      if (alertBox) {
        alertBox.textContent = "No se pudo conectar con el servidor Node.js (puerto 3000). Ejecutá 'node server.js'.";
        alertBox.style.display = "block";
      }
    }
  }

  // 9. CERRAR SESIÓN (POST /api/auth/logout)
  async function logoutUsuario() {
    try {
      await fetchConnected('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    state.csrfToken = null;
    showToast("Sesión cerrada.", "info");
    await verificarSesion();
    recargarRankingPantalla();
  }

  // 10. CONTROL DEL MODAL DE AUTENTICACIÓN
  function openAuthModal() {
    const modal = $("#authModal");
    if (modal) modal.style.display = "flex";
    const alertBox = $("#authAlert");
    if (alertBox) alertBox.style.display = "none";
    switchAuthTab('login');
  }

  function closeAuthModal() {
    const modal = $("#authModal");
    if (modal) modal.style.display = "none";
  }

  function switchAuthTab(tab) {
    const tabLogin = $("#tabLoginBtn");
    const tabReg = $("#tabRegisterBtn");
    const formLogin = $("#loginForm");
    const formReg = $("#registerForm");
    const alertBox = $("#authAlert");
    if (alertBox) alertBox.style.display = "none";

    if (tab === 'login') {
      if (tabLogin) tabLogin.classList.add("active");
      if (tabReg) tabReg.classList.remove("active");
      if (formLogin) formLogin.style.display = "block";
      if (formReg) formReg.style.display = "none";
    } else {
      if (tabReg) tabReg.classList.add("active");
      if (tabLogin) tabLogin.classList.remove("active");
      if (formReg) formReg.style.display = "block";
      if (formLogin) formLogin.style.display = "none";
    }
  }

  function fillTestAccount(alias, pass) {
    switchAuthTab('login');
    if ($("#loginAlias")) $("#loginAlias").value = alias;
    if ($("#loginPass")) $("#loginPass").value = pass;
    showToast(`Credenciales de práctica cargadas: ${alias}`, "info");
  }

  // 11. WEBSOCKETS EN TIEMPO REAL (Guía Pág 3) + FALLBACK XAMPP/PHP
  function initGlobalWebSocket() {
    if (state.globalWs) {
      try { state.globalWs.close(); } catch (e) {}
    }

    const dot = $("#globalWsDot");
    const txt = $("#globalWsText");
    const tag = $("#rankingScreenWsTag");

    // En modo Apache/XAMPP (sin servidor Node en puerto 3000), usar polling automático a MySQL
    if (!isNodeBackend() && window.location.protocol !== "file:") {
      if (dot) dot.className = "ws-dot connected";
      if (txt) txt.textContent = "🟢 En Vivo (MySQL / XAMPP)";
      if (tag) tag.textContent = "🟢 En Vivo (MySQL)";
      if (!state.phpPollingTimer) {
        state.phpPollingTimer = setInterval(() => {
          recargarRankingPantalla();
        }, 4000);
      }
      return;
    }

    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsHost = window.location.host || "localhost:3000";
    const wsUrl = `${wsProtocol}//${wsHost}/ws`;

    if (dot) dot.className = "ws-dot reconnecting";
    if (txt) txt.textContent = "Conectando WebSockets...";
    if (tag) tag.textContent = "🟡 Conectando...";

    try {
      const ws = new WebSocket(wsUrl);
      state.globalWs = ws;

      ws.onopen = () => {
        if (dot) dot.className = "ws-dot connected";
        if (txt) txt.textContent = "🟢 En Vivo (WebSockets)";
        if (tag) tag.textContent = "🟢 En Vivo";
        if (state.wsReconnectTimer) {
          clearTimeout(state.wsReconnectTimer);
          state.wsReconnectTimer = null;
        }
      };

      ws.onmessage = (event) => {
        try {
          const mensaje = JSON.parse(event.data);
          // Si el servidor emite { "tipo": "rankingActualizado", "juegoId": 3 }
          if (mensaje.tipo === "rankingActualizado") {
            // Comprobar si corresponde al juego que estamos viendo
            if (parseInt(mensaje.juegoId, 10) === state.currentRankingJuegoId) {
              recargarRankingPantalla();
            }
          }
        } catch (e) {}
      };

      ws.onclose = () => {
        if (dot) dot.className = "ws-dot reconnecting";
        if (txt) txt.textContent = "🟡 Reconectando...";
        if (tag) tag.textContent = "🟡 Reconectando...";

        if (!state.wsReconnectTimer) {
          state.wsReconnectTimer = setTimeout(() => {
            state.wsReconnectTimer = null;
            initGlobalWebSocket();
            // Al recuperar la conexión, consulten otra vez el ranking (Guía Pág 3)
            recargarRankingPantalla();
          }, 3000);
        }
      };

      ws.onerror = () => {
        if (dot) dot.className = "ws-dot disconnected";
        if (txt) txt.textContent = "🔴 WebSocket desconectado";
        if (tag) tag.textContent = "🔴 Desconectado";
      };

    } catch (e) {
      if (dot) dot.className = "ws-dot disconnected";
      if (txt) txt.textContent = "🔴 Error WebSocket";
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  // Exportar funciones globales para interacción de botones
  window.consultarRanking = consultarRanking;
  window.recargarRankingPantalla = recargarRankingPantalla;
  window.cambiarJuegoRanking = cambiarJuegoRanking;
  window.retirarPartidaRanking = retirarPartidaRanking;
  window.guardarPartidaEnRanking = guardarPartidaEnRanking;
  window.verificarSesion = verificarSesion;
  window.submitLogin = submitLogin;
  window.submitRegister = submitRegister;
  window.logoutUsuario = logoutUsuario;
  window.openAuthModal = openAuthModal;
  window.closeAuthModal = closeAuthModal;
  window.switchAuthTab = switchAuthTab;
  window.fillTestAccount = fillTestAccount;

  // ================= INICIALIZACIÓN =================
  setupEventListeners();
  loadSettings();
  loadCareer();
  loadSavedTeams();
  initDtSquad();
  initDraft();

  // Iniciar Sistema Conectado (Guía Final)
  verificarSesion();
  initGlobalWebSocket();
  recargarRankingPantalla();
})();