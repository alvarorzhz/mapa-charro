// Dehesa del mapa de la provincia (js/dehesa.js): en qué municipios se dibujan toros, cerdos ibéricos o solo encinas.
// { p: municipio (como en PROVINCIA), animal: 'toro', 'cerdo' o null (solo encinas), fuente: [nombre, url] }
// El orden importa: si dos corros quedan encimados en pantalla, se dibuja el que va antes. Cada sitio lleva una
// fuente de que allí se crían o hay encinar; el dibujo no señala ninguna finca.
export const DEHESA = [
  {
    p: 'Tabera de Abajo',
    animal: 'toro',
    fuente: [
      'Turismo de Castilla y León',
      'https://www.turismocastillayleon.com/es/naturaleza/ganaderia-valdefresno'
    ]
  },
  {
    p: 'Vitigudino',
    animal: 'cerdo',
    fuente: [
      'Ibericomio (cooperativa de ganaderos de Vitigudino)',
      'https://ibericomio.es/gb/iberian-acorn-fed-ham/jamon-bellota-50-iberico-vitigudino-salamanca.html'
    ]
  },
  {
    p: 'Villalba de los Llanos',
    animal: 'cerdo',
    fuente: ['Wikipedia', 'https://es.wikipedia.org/wiki/Villalba_de_los_Llanos']
  },
  {
    p: 'Ledesma',
    animal: 'toro',
    fuente: ['Pícuco', 'https://www.picuco.com/es-es/activities/visita-ganaderia-toros-ledesma-salamanca']
  },
  {
    p: 'San Pedro de Rozados',
    animal: 'toro',
    fuente: [
      'Turismo de Castilla y León',
      'https://www.turismocastillayleon.com/es/patrimonio-cultura/via-plata/san-pedro-rozados'
    ]
  },
  {
    p: 'Guijuelo',
    animal: null, // allí se curan los jamones, pero buena parte de los cerdos viene de fuera
    fuente: ['Wikipedia', 'https://es.wikipedia.org/wiki/Guijuelo']
  },
  {
    p: 'Carpio de Azaba',
    animal: null,
    fuente: [
      'Salamanca 24 Horas',
      'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/carpio-azaba-acoge-iii-jornadas'
    ]
  },
  {
    p: 'Sando',
    animal: null,
    fuente: ['Wikipedia', 'https://es.wikipedia.org/wiki/Sando_(Salamanca)']
  }
];
