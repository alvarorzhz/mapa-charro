// Fichas de pueblos de la provincia: { 'Nombre del municipio' (igual que en PROVINCIA): {
//   cur: [curiosidades], mon: monumento o lugar principal { n, tipo (pictograma), epoca, estilo, datos },
//   foto (opcional): [ruta, pie con «Foto: autor · licencia»] de Wikimedia Commons, la principal (img/),
//   fotos (opcional): [las demás, igual] (galeria/),
//   comer: [{ n, a, p, s }], fuente: [[nombre, url]] } }. Todo con fuente verificable.
// Los habitantes salen de habitantes.js (INE), para todos los municipios.
export const PUEBLOS = {
  'Ciudad Rodrigo': {
    cur: [
      'Su Carnaval del Toro tiene documentos desde 1417: ya entonces se corrían toros.',
      'Las murallas, empezadas por Fernando II de León en el siglo XII, miden más de dos kilómetros y conservan seis puertas.',
      'Wellington la tomó a los franceses la noche del 19 de enero de 1812, y por ello recibió el título de duque de Ciudad Rodrigo.',
      'En 1475 los Reyes Católicos le concedieron un mercado franco cada semana, para compensar los continuos asedios de la frontera. Desde 1990 lo recuerda el Martes Mayor.',
      'En 1810 aguantó veinticuatro días el sitio de los franceses, y con ello retrasó un mes la invasión de Portugal que dirigía Masséna.'
    ],
    mon: {
      n: 'Catedral de Santa María',
      tipo: 'catedral',
      epoca: 'Siglos XII–XIV',
      estilo: 'Románico en transición al gótico',
      datos: [
        ['Iniciada', 'con Fernando II de León'],
        ['Torre', '1764–1770']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ciudad_Rodrigo']],
    comer: [
      {
        n: 'Parador de Ciudad Rodrigo (restaurante Río Águeda)',
        a: 'Plaza del Castillo, s/n',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,4 sobre 10 con unas 3.800 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Cafetería-Restaurante La Rúa',
        a: 'Avenida de España, 35',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,5 sobre 10 con unas 860 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'La Alberca': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:La_Alberca,_vista.jpg
      [
        'galeria/la-alberca-2.jpg',
        'Casas de La Alberca entre huertas. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1940 fue el primer pueblo de España declarado Conjunto Histórico-Artístico.',
      'Cada 13 de junio se bendice el marrano de San Antón, un cerdo que andará suelto por las calles y que alimentan los vecinos hasta que se rifa el 17 de enero.',
      'El día después del 15 de agosto se representa La Loa, una comedia popular que mezcla lo religioso y lo profano.',
      'Cuenta la tradición que en el siglo XV las mujeres del pueblo derrotaron a las tropas portuguesas del prior de Crato y les quitaron el pendón, que todavía se guarda en el pueblo.',
      'En 1520, según las crónicas, los vecinos fundieron anillos y joyas de plata para acabar una campana a la que le faltaba metal para las asas.',
      'En quince canchales de sus alrededores hay pinturas rupestres, como las Cabras Pintás o los Canchales de Mahoma.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Terminada en 1733',
      datos: [['Púlpito', 'de granito policromado, siglo XVI']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Alberca_(Salamanca)'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ],
    comer: [
      {
        n: 'Doña Consuelo',
        a: 'Plaza Mayor',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,6 sobre 10 con unas 1.200 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Restaurante El Encuentro',
        a: 'Calle Tablado 8',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,5 sobre 10 con unas 3.600 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Béjar: {
    cur: [
      'En 1691 los duques trajeron pañeros flamencos; la industria textil vivió su mejor momento en los años sesenta.',
      'En el Corpus salen los Hombres de Musgo, vecinos cubiertos de musgo que recrean la leyenda de la conquista de la villa.',
      'La Puerta de la Traición, en su muralla medieval, está ligada a esa leyenda.',
      'Su plaza de toros de El Castañar, de 1711, se tiene por la más antigua de España de las que se conservan.',
      'Cervantes dedicó la primera parte del Quijote al duque de Béjar, y Góngora dedicó a la misma casa sus Soledades.'
    ],
    mon: {
      n: 'El Bosque',
      tipo: 'jardin',
      epoca: 'Siglo XVI',
      estilo: 'Jardín renacentista italiano',
      datos: [
        ['Lo hicieron', 'los duques de Béjar'],
        ['Jardín artístico', 'desde 1946']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Béjar']],
    comer: [
      {
        n: 'Casa Pavón',
        a: 'Plaza Mayor',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,8 sobre 10 con unas 1.800 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'La Alegría del Castañar (Casa Senén)',
        a: 'Paraje del Castañar de Bejar',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,3 sobre 10 con unas 2.200 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Candelario: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_general_de_Candelario.jpg
      [
        'galeria/candelario-2.jpg',
        'Candelario al pie de la sierra. Foto: seiho · CC BY-SA 2.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Sus batipuertas permiten cerrar la casa aunque el portón esté abierto, y servían de burladero al matar las reses.',
      'Por las regaderas, canalillos en las calles, baja el agua de los neveros de la sierra; se usaban para limpiar tras la matanza.',
      'Su embutido se hizo famoso desde que lo probó Carlos IV tras una cacería. El conjunto histórico es Bien de Interés Cultural desde 1975.',
      'En el traje típico, el serenero de la mujer es de paño verde si está casada y amarillo si es soltera.',
      'Ha sido plató muchas veces: en 1956 Joselito rodó aquí «El pequeño ruiseñor», y es la Calenda de la serie «Luna, el misterio de Calenda».'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      estilo: 'Mudéjar, gótico y barroco',
      datos: [
        ['Artesonado', 'mudéjar'],
        ['Rosetón', 'gótico']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Candelario']],
    comer: [
      {
        n: 'El Portón de Candelario',
        a: 'Calle Pedro Muñoz Rico, 58',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,8 sobre 10 con unas 1.400 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Mesón La Candela',
        a: 'Calle Núñez Losada, 19',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,2 sobre 10 con unas 750 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Ledesma: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:General_view_of_Ledesma.jpg
      [
        'galeria/ledesma-2.jpg',
        'El Tormes y el Puente Viejo desde Ledesma. Foto: Envision Studio · CC BY-SA 2.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su nombre viene del romano Bletisa; Plutarco ya menciona a sus habitantes, los bletonenses.',
      'Su puente viejo, de base románica del siglo XII, fue hasta el XIX el más alto sobre el Tormes. En 1812 las tropas de Napoleón volaron uno de sus arcos.',
      'La fortaleza se empezó a levantar a finales del siglo XII por orden de Fernando II de León.',
      'Hacia 1840, en un arrebato liberal, el ayuntamiento tiró al río cuatro verracos de piedra. El que se ve hoy apareció en 1957, al hacer las Escuelas.',
      'Su mercado del Jueves de la Ascensión llegó a ser el mayor comercio de bueyes de España.'
    ],
    mon: {
      n: 'Iglesia de Santa María la Mayor',
      tipo: 'iglesia',
      epoca: 'Desde finales del siglo XII; ampliada en 1492–1500',
      estilo: 'Románico final y gótico hispano-flamenco',
      datos: [
        ['Ampliación', 'Juan Gil de Hontañón el Viejo'],
        ['Bien de Interés Cultural', '2002']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ledesma_(Salamanca)']],
    comer: [
      {
        n: 'La Fernandica',
        a: 'Calle Cerezo 2',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,8 sobre 10 con unas 1.100 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Las Cadenas',
        a: 'Plaza del Mercado 14',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 7,1 sobre 10 con unas 820 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Alba de Tormes': {
    cur: [
      'Santa Teresa murió aquí el 4 de octubre de 1582, en el convento de la Anunciación, donde se conserva su cuerpo.',
      'El castillo de los duques de Alba se empezó hacia 1430 y fue destruido en la Guerra de la Independencia.',
      'Su pieza de alfarería más propia es el botijo de filigrana.',
      'El 5 de febrero, por Santa Águeda, las mujeres casadas, «las Águedas», toman la calle en una fiesta que simboliza su rebeldía frente al poder de los hombres.',
      'Según la tradición, las almendras garrapiñadas de Alba las empezaron a hacer las monjas del convento de la Anunciación.'
    ],
    mon: {
      n: 'Iglesia de San Juan',
      tipo: 'iglesia',
      epoca: 'Finales del siglo XII y principios del XIII',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Destaca', 'la mejor muestra románico-mudéjar de la provincia'],
        ['Es', 'Monumento Nacional']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Alba_de_Tormes']],
    comer: [
      {
        n: 'Bar Miratormes',
        a: 'Calle Puerta del Río, s/n',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,9 sobre 10 con unas 1.000 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Mar.Lo',
        a: 'Carretera de Peñaranda, 57',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,1 sobre 10 con unas 700 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Miranda del Castañar': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_de_toros_de_Miranda_del_Casta%C3%B1ar.jpg
      [
        'galeria/miranda-del-castanar-2.jpg',
        'Plaza de toros de Miranda del Castañar, cuadrada y empedrada. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su casco antiguo es conjunto histórico-artístico desde el 8 de marzo de 1973.',
      'La muralla se empezó a principios del siglo XIII y conserva sus cuatro puertas.',
      'La calle Derecha es la espina dorsal del pueblo.',
      'La víspera de las fiestas, el 7 de septiembre, la procesión de los candiles recorre el pueblo detrás del tamborilero, el «bobo de la danza» y la «mocina del ramo». Es Fiesta de Interés Turístico Regional desde 2017.',
      'En 1954 la duquesa de Alba, Cayetana Fitz-James Stuart, donó el castillo a la villa.'
    ],
    mon: {
      n: 'Castillo de los Zúñiga',
      tipo: 'torre',
      epoca: 'Siglo XIV, sobre otro del XII',
      datos: [
        ['Planta', 'trapecio irregular con cubos'],
        ['Recinto', 'en parte de 1451']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Miranda_del_Castañar']],
    comer: [
      {
        n: 'Posada Miranda',
        a: 'Calle Arrabal, 11',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,2 sobre 10 con unas 480 opiniones. Precio medio: menos de 20  €.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'San Benito',
        a: 'Plaza de la Constitución, 1',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,2 sobre 10 con unas 440 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Mogarraz: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Fuente_de_la_Pila.jpg
      [
        'galeria/mogarraz-2.jpg',
        'Fuente de la Pila, en Mogarraz. Foto: Remisina · CC BY-SA 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Una exposición en las fachadas ha «resucitado» los rostros de 388 vecinos que no emigraron en los años sesenta.',
      'Su conjunto histórico es Bien de Interés Cultural desde 1998.',
      'Está entre los Pueblos Más Bonitos de España desde 2014.',
      'El arabista Miguel Asín Palacios relacionó su nombre con una palabra árabe que viene a significar «plantío». Su escudo, de 1994, lleva un cerezo arrancado.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de las Nieves',
      tipo: 'iglesia',
      datos: [
        ['Planta', 'de cruz latina'],
        ['Altar', 'barroco']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Mogarraz']],
    comer: [
      {
        n: 'Restaurante Mirasierra',
        a: 'Calle Miguel Ángel Maíllo, 58',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,5 sobre 10 con unas 3.500 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'San Martín del Castañar': {
    cur: [
      'Desde 1834 el cementerio está dentro de las murallas del castillo.',
      'El patio de armas, que se usaba para el ganado, acabó siendo una plaza de toros.',
      'En el castillo está el museo de la reserva de la biosfera, sobre la flora y la fauna de la sierra.',
      'En 1225 Alfonso IX de León lo dio como señorío al obispo de Salamanca.',
      'Una bodega del siglo XVI se ha recuperado como museo del vino. Las fiestas del Socorro son el 20 de noviembre.'
    ],
    mon: {
      n: 'Iglesia de San Martín de Tours',
      tipo: 'iglesia',
      epoca: 'Siglos XIII–XVIII',
      datos: [
        ['Naves', 'tres'],
        ['Artesonado', 'mudéjar'],
        ['Bien de Interés Cultural', '1981']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Martín_del_Castañar']],
    comer: [
      {
        n: 'El Mesón de San Martín',
        a: 'Plaza Mayor',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,6 sobre 10 con unas 1.500 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Sequeros: {
    foto: [
      'img/pueblo-sequeros.jpg',
      'Calle de Sequeros. Foto: Luis Rogelio HM · CC BY-SA 2.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue cabeza de partido judicial hasta 1968.',
      'Fernando VI le concedió el título de villa en 1756.',
      'En la iglesia de Santa María del Robledo reposan los restos de Juana Hernández, la «moza santa».',
      'Desde 1213 fue del alfoz de Miranda del Castañar, que creó Alfonso IX de León.',
      'El camino del Asentadero y el Bosque de los Espejos, de unos 9 km, lo une con San Martín del Castañar y Las Casas del Conde, con obras de arte por el camino.'
    ],
    mon: {
      n: 'Santa María del Robledo',
      tipo: 'iglesia',
      datos: [['Camarín', 'de la Virgen, en la planta alta']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sequeros']]
  },
  Guijuelo: {
    foto: [
      'img/pueblo-guijuelo.jpg',
      'El Torreón, ábside de una antigua iglesia gótica. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_de_toros_de_Guijuelo.jpg
      [
        'galeria/guijuelo-2.jpg',
        'Plaza de toros de Guijuelo. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'El jamón y los embutidos dan trabajo a unas 2.500 personas en 173 empresas: el 65 % de la población activa.',
      'El tren llegó en 1896 y pasó por el pueblo hasta mediados de los ochenta.',
      'En 1920 fue el primer pueblo de la provincia con alcantarillado.',
      'En 1909 estrenó a la vez el edificio del Reloj, sede del ayuntamiento, y la plaza de toros, y ese mismo año Alfonso XIII le dio el título de villa.',
      'Su escudo, de 1958, lleva tres abejas de oro, cuatro ramos de encina y una iglesia arruinada.'
    ],
    mon: {
      n: 'El Torreón',
      tipo: 'torre',
      epoca: 'Siglo XV',
      estilo: 'Gótico',
      datos: [['Qué es', 'el ábside de una antigua iglesia']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Guijuelo']],
    comer: [
      {
        n: 'Viró Gastrobar',
        a: 'Calle Gabriel y Galán',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,7 sobre 10 con unas 2.100 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Café Bar El Rincón de Curro',
        a: 'Calle Reina Sofía, 17',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 8,6 sobre 10 con unas 800 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Peñaranda de Bracamonte': {
    foto: ['img/pueblo-penaranda.jpg', 'Plaza Nueva de Peñaranda. Foto: Zarateman · CC0 · Wikimedia Commons'],
    cur: [
      'El 9 de julio de 1939 estalló en la estación un tren con explosivos, «el Polvorín»: destruyó unos mil edificios y dejó más de cien muertos.',
      'Aquí nació la Fundación Germán Sánchez Ruipérez, que abrió en 1989 su Centro de Desarrollo Sociocultural.',
      'Sus tres plazas porticadas son conjunto histórico-artístico desde 1973.',
      'Según una leyenda, Santa Teresa pidió agua en la villa y se la negaron; sacudió su alpargata y anunció que la iglesia de San Miguel sería destruida tres veces.',
      'El mercadillo de los jueves viene de 1375, cuando Juan I le concedió mercado semanal. Hasta el siglo XV se llamaba Peñaranda de Cantaracillo.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Desde el siglo XV',
      estilo: 'Clasicista',
      datos: [
        ['Incendio', '1971'],
        ['Reabrió', '1981']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Peñaranda_de_Bracamonte']],
    comer: [
      {
        n: 'Las Cabañas',
        a: 'Calle Carmen 14',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,8 sobre 10 con unas 2.500 opiniones. Precio medio: 30 a 45 €.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Vitigudino: {
    foto: [
      'img/pueblo-vitigudino.jpg',
      'Torre de la iglesia de San Nicolás de Bari. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hacia 1752, según el Catastro de Ensenada, tenía 180 vecinos y 181 casas.',
      'En 1844 consiguió ayuntamiento propio como cabeza de partido judicial.',
      'La cruz de su escudo, de 1870, recuerda una batalla del 17 de enero de 1477.',
      'Su nombre vendría de Alvito Godino, un hombre de la corte de Ramiro II de León en el siglo X.',
      'Aquí nació Nicolás de Ribera «el Mozo», tesorero de Pizarro en la conquista del Perú. Por la Virgen del Socorro, el 15 de agosto, hay feria, y el 16 mercado de ganado.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Vitigudino']],
    comer: [
      {
        n: 'Bar Restaurante Asador Tino',
        a: 'Calle Trinquete 8',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,8 sobre 10 con unas 480 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Café Casino',
        a: 'Calle Santa Ana, 1',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 7,7 sobre 10 con unas 380 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Aldeadávila de la Ribera': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_de_Aldead%C3%A1vila_de_la_Ribera,_Castilla_y_Le%C3%B3n_(Espa%C3%B1a).jpg
      [
        'galeria/aldeadavila-de-la-ribera-2.jpg',
        'Aldeadávila de la Ribera, con la torre de la iglesia. Foto: MaGrc · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su presa, con unos 2.400 GWh al año, es la de mayor producción eléctrica de España.',
      'El cañón del Duero en los Arribes supera los 100 km: uno de los mayores de la península.',
      'En la presa se rodó Doctor Zhivago (1965), y en las galerías de la central, La cabina (1972).',
      'Desde las visitas de Unamuno, entre 1894 y 1902, se la conoce como «el corazón de Las Arribes».',
      'En 1590, por decreto de Felipe II, se asentaron aquí 23 familias moriscas.',
      'La Bufa de San Antón es la única mascarada de invierno que queda en la provincia.',
      'El convento de La Verde se fundó en 1270. En él se lee: «Entre la vida y la muerte no hay espacio ninguno».',
      'Cuenta la tradición que Santa Marina, perseguida por los musulmanes, pidió a una peña que se abriera para esconderse; allí se levantó después un altar.',
      'Del Picón de Felipe se cuentan dos historias: que un vecino se arrojó desde él por amor a una novia portuguesa, o que quería derribar la roca para cruzar el Duero a Portugal.'
    ],
    mon: {
      n: 'Presa de Aldeadávila',
      tipo: 'presa',
      datos: [
        ['Producción', 'unos 2.400 GWh al año'],
        ['Cine', 'Doctor Zhivago (1965)']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeadávila_de_la_Ribera']],
    comer: [
      {
        n: 'Corazón de Las Arribes',
        a: 'Carretera de Aldeadávila 39',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,8 sobre 10 con unas 650 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Rinconada de las Arribes',
        a: 'Calle Joaquín González, 6',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 7,7 sobre 10 con unas 220 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Montemayor del Río': {
    foto: [
      'img/pueblo-montemayor.jpg',
      'Calle de Montemayor del Río. Foto: Jesusccastillo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su puente de piedra, de un solo ojo, se hizo hacia 1700 sobre el río Cuerpo de Hombre; era del marqués y se pagaba portazgo.',
      'Es conjunto histórico desde 1982.',
      'Sus banasteros hacían cestos con tiras de castaño: la madera se calentaba en un horno casi siempre bajo tierra y, aún caliente, se hendía en tiras finas, las «verganchas». Madoz cuenta en 1848 que los vendían en Candelario.',
      'El 1 de noviembre es el día de los calbotes, una merienda con castañas asadas; el 17 de enero, San Antón, el del chorizo.'
    ],
    mon: {
      n: 'Castillo de San Vicente',
      tipo: 'torre',
      datos: [
        ['Torres', '6 (4 cuadradas y 2 semicirculares)'],
        ['Dónde', 'en lo alto de la colina']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Montemayor_del_Río']]
  },
  'Linares de Riofrío': {
    foto: [
      'img/pueblo-linares.jpg',
      'Linares de Riofrío. Foto: Mikelzubi · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1959 todavía funcionaban 15 hornos de cal.',
      'En 1248 desapareció el concejo de Monleón y Linares pasó al de Salamanca.',
      'En su término se han encontrado seis lagares excavados en la roca.',
      'Su «cal morena» se usó en la argamasa de la Plaza Mayor de Salamanca.',
      'A sus vecinos se les llama linarejos.',
      'Madoz contaba en 1847 casi mil vecinos, cinco molinos de harina y mercado los sábados.',
      'Su Fiesta de la Fresa es normalmente el primer fin de semana de junio.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Linares_de_Riofrío']],
    comer: [
      {
        n: 'Restaurante España',
        a: 'Calle de Juan Carlos I',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,2 sobre 10 con unas 540 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Macotera: {
    foto: [
      'img/pueblo-macotera.jpg',
      'Ayuntamiento y museo de las llanuras y campiñas. Foto: Macotera Nieto · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Isabel II le dio el título de villa el 10 de agosto de 1861.',
      'En 2001 recuperó el encierro a caballo, que no se celebraba desde 1951.',
      'El 27 de diciembre es el Día de los Quintos.',
      'Según la leyenda, los musulmanes mutilaron a la Virgen de la Encina y ella se apareció en una encina; por eso la imagen de hoy es solo un armazón con cabeza y manos.',
      'A su artesonado mudéjar lo llaman «el cielo de Macotera». Bajo las casas hay bodegas excavadas en la arenisca, con un hueco a la calle, la bisnera, para meter la uva.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora del Castillo',
      tipo: 'iglesia',
      epoca: '1475–1508',
      estilo: 'Hispano-flamenco',
      datos: [['Planta', 'de salón, con tres naves']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Macotera']]
  },
  'El Cabaco': {
    cur: [
      'En su término está la Peña de Francia, a 1.727 m.',
      'Las Cavenes son grandes zanjas de minas romanas a cielo abierto, zona arqueológica protegida desde 2006.',
      'Antes se escribía El Cavaco, que se relaciona con «sitio donde se ha cavado».',
      'Fue de Miranda del Castañar desde 1215 hasta 1811, cuando se abolieron los señoríos.',
      'Su fiesta mayor es el 25 de agosto, por la Degollación de San Juan Bautista; la adelantan desde el 29 para que vaya más gente. Los mozos tienen su fiesta el 26 de diciembre.'
    ],
    mon: {
      n: 'Santuario de la Peña de Francia',
      tipo: 'iglesia',
      datos: [
        ['Altitud', '1.727 m'],
        ['Bien de Interés Cultural', '1956']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Cabaco']],
    comer: [
      {
        n: 'Restaurante El Final',
        a: 'Carretera Peña de Francia',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,1 sobre 10 con unas 570 opiniones. Precio medio: 20 a 30 €.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Mesón Río Almar',
        a: 'Carretera Tamames 6',
        p: 'Otro de los mejor valorados del pueblo en Gastroranking: 7,5 sobre 10 con unas 830 opiniones. Precio medio: 20 a 30 €.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Villar de la Yegua': {
    foto: [
      'img/pueblo-villaryegua.jpg',
      'Grabados de Siega Verde. Foto: Vanbasten 23 · CC0 · Wikimedia Commons'
    ],
    cur: [
      'En su término está Siega Verde: más de 500 grabados del Paleolítico en 96 paneles a lo largo de un kilómetro del río Águeda. Los descubrió Manuel Santonja el 17 de octubre de 1988.',
      'En 1640, en la guerra con Portugal, se libró aquí la batalla de Villar de la Yegua.',
      'Su nombre aparece escrito por primera vez en 1376.',
      'Durante un tiempo se llamó Villar de Caraveo, por el dueño que la compró. Los vecinos la recobraron por 15.000 maravedís, en parte con un préstamo de Fuenteguinaldo, y recuperaron el nombre.'
    ],
    mon: {
      n: 'Siega Verde',
      tipo: 'roca',
      epoca: 'Paleolítico superior (hace 20.000–9.000 años)',
      datos: [
        ['Grabados', 'más de 500'],
        ['Paneles', '96'],
        ['Patrimonio de la Humanidad', 'con el valle del Côa']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_la_Yegua'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Siega_Verde']
    ]
  },
  'Hinojosa de Duero': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_desde_el_Mirador_de_la_Pe%C3%B1a_La_Vela_01.jpg
      [
        'galeria/hinojosa-de-duero-2.jpg',
        'Vista desde el mirador de la Peña La Vela, en Hinojosa de Duero. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Forma parte del Parque Natural de Arribes del Duero, declarado en 2002.',
      'Hay restos vetones en los castros de Moncalvo y de la Escala.',
      'Sus fiestas, con toros, son por San Juan, el 24 de junio.',
      'Su nombre viene de «Finoiosa», el lugar de los hinojos.',
      'El baile de la bandera recuerda cómo el pueblo se libró de su señorío en el siglo XV; a principios de agosto se celebra la fiesta de El Feudal.',
      'A principios de mayo tiene feria del queso, y el 24 de diciembre los quintos encienden una hoguera.'
    ],
    mon: {
      n: 'Ermita del Santísimo Cristo de la Misericordia',
      tipo: 'iglesia',
      epoca: 'Siglo XIII',
      datos: [
        ['Romería', 'último domingo de abril'],
        ['Es también', 'un mirador']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Hinojosa_de_Duero']]
  },
  'San Felices de los Gallegos': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Castillo_de_San_Felices_de_Gallegos_torre.jpg
      [
        'galeria/san-felices-de-los-gallegos-2.jpg',
        'Castillo de San Felices de los Gallegos. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su castillo lo mandó levantar en 1296 el rey Dionisio I de Portugal.',
      'Con el Tratado de Alcañices (1297) pasó a Portugal, y en 1326 volvió a León.',
      'El «noveno» era el impuesto de los duques de Alba: la novena parte de la cosecha. Tras un pleito de 1837 a 1852 los pueblos se lo quitaron, y desde 1864 lo celebran con la fiesta del Noveno, en mayo.',
      'El 15 de marzo de 1809 lo tomaron los franceses y fue su cuartel general en la zona durante unos tres años.'
    ],
    mon: {
      n: 'Castillo',
      tipo: 'torre',
      epoca: 'Finales del siglo XIII y principios del XIV',
      datos: [['Torre del homenaje', 'hoy centro de interpretación']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Felices_de_los_Gallegos']],
    comer: [
      {
        n: 'Mesa Del Conde',
        a: 'Calle Lavaderos, 18',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,5 sobre 10 con unas 460 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Sotoserrano: {
    foto: [
      'img/pueblo-sotoserrano.jpg',
      'Sotoserrano entre sus huertas. Foto: Sotos · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'El río Alagón forma aquí el meandro del Melero, entre Salamanca y Cáceres.',
      'Un documento de 1289 muestra a judíos de Miranda prestando dinero a vecinos del pueblo.',
      'Con 508 metros, es el pueblo más bajo de la provincia, y en sus huertas se dan naranjos y cerezos.',
      'En 1927 un incendio quemó todo el archivo del ayuntamiento. El Sábado Santo se cuelga en la plaza el Judas, un muñeco de paja que se quema el Lunes de Pascua.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      estilo: 'Románico',
      datos: [['Junto a', 'la plaza del Castillo y su torre del reloj']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sotoserrano']]
  },
  Saucelle: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_del_embalse_de_Saucelle_desde_Vilvestre,_Castilla_y_L%C3%A9on_(Espa%C3%B1a).jpg
      [
        'galeria/saucelle-2.jpg',
        'En piragua por el embalse de Saucelle, desde Vilvestre. Foto: MaGrc · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su presa sobre el Duero se hizo entre 1950 y 1956.',
      'El poblado que se levantó para los trabajadores quedó abandonado y hoy es un complejo turístico.',
      'Desde 2017 tiene la ruta de las Lavanderas, que acaba en el antiguo lavadero, hoy jardín botánico.',
      'A finales del siglo XII Alfonso IX la entregó a la Orden de Santiago, y perteneció al obispado de León de Santiago hasta 1873.',
      'En el censo de 1842 aparece como «Sahucelle».',
      'Su iglesia parroquial guarda una Inmaculada de Pedro de Mena.',
      'Por San Lorenzo, su patrón, el 10 de agosto, se baila el paleo.'
    ],
    mon: {
      n: 'Presa de Saucelle',
      tipo: 'presa',
      epoca: '1950–1956',
      datos: [['Inauguración', '29 de septiembre de 1956']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Saucelle']]
  },
  Mieza: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Ermita_del_Humilladero,_Mieza.jpg
      [
        'galeria/mieza-2.jpg',
        'Ermita del Humilladero, en Mieza. Foto: peru, lili eta marije · CC BY-SA 2.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En las Cortes de Burgos de 1315 aparece como aldea del concejo de Ledesma.',
      'Entre 2000 y 2018 perdió 146 vecinos, el 42 %.',
      'Desde el mirador de la Code se ve el cañón del Duero frente a Portugal. Sus vecinos al otro lado de la raya son Fornos y Mazouco.',
      'Tuvo castillo, como Vilvestre, Barruecopardo y Aldeadávila, para defender la frontera de León frente a Portugal.'
    ],
    mon: {
      n: 'Iglesia de San Sebastián',
      tipo: 'iglesia',
      datos: [
        ['Dónde', 'en la plaza mayor'],
        ['Fiesta', '20 de enero']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Mieza_(Salamanca)']]
  },
  'Villarino de los Aires': {
    cur: [
      'La filoxera arrasó sus viñas hacia 1890 y muchos vecinos emigraron a Cuba; en 1919 fundaron en La Habana el Club Villarino, que todavía existe.',
      'La canción del «burro de Villarino» (para ellos, el burro del tío Silguero) se compuso en habla riberana; el burro tiene una escultura de granito frente a las escuelas.',
      'Cuentan que, contra una plaga de pulgones, metieron 60 nombres de santos en un sombrero y salió tres veces San Juan de Sahagún. Su hoguera se enciende el 11 de junio.',
      'El poblado de La Rachita se construyó para los trabajadores de la central hidroeléctrica, y el de Santa Catalina creció alrededor de los barracones de los obreros que la levantaron.',
      'Cabeza de Framontanos fue municipio propio hasta 1974 y conserva sus fiestas, por San Juan.'
    ],
    mon: {
      n: 'Iglesia de Santa María la Mayor',
      tipo: 'iglesia',
      datos: [
        ['Dentro', 'un corazón de 2 m cubierto de armas'],
        ['Las armas', 'las entregaron los mozos hacia 1896']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villarino_de_los_Aires'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/ruta-duero/villarino-aires'
      ]
    ]
  },
  Lumbrales: {
    foto: [
      'img/pueblo-lumbrales.jpg',
      'Plaza de Lumbrales. Foto: Emilio del Prado · CC BY 2.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece por primera vez en 1175, como Santa María de Liminares, en el documento con el que Fernando II de León restauró la diócesis de Ciudad Rodrigo.',
      'En 1647, durante la guerra de independencia de Portugal, lo incendió el gobernador portugués de la Beira.',
      'El tren llegó el 25 de julio de 1887 con la línea de La Fuente de San Esteban a Barca de Alba, cerrada en 1985 y Bien de Interés Cultural desde 2000.',
      'De su castro de Las Merchanas vienen los verracos que hoy adornan la fachada de la Casa del Conde y la plaza del Mercado.',
      'El nombre podría venir del leonés «llume», fuego, o del latín «limen», frontera.'
    ],
    mon: {
      n: 'Castro de Las Merchanas',
      tipo: 'roca',
      epoca: 'Siglo II a. C. – siglo V',
      estilo: 'Castro vetón',
      datos: [
        ['Extensión', '8,5 hectáreas, en un meandro del Camaces'],
        ['Monumento', 'desde el 3 de junio de 1931'],
        ['Acceso', 'al aire libre, en una finca particular']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Lumbrales'],
      ['Wikipedia (Castro de Las Merchanas)', 'https://es.wikipedia.org/wiki/Castro_de_Las_Merchanas'],
      [
        'Wikipedia (línea La Fuente de San Esteban-Barca de Alba)',
        'https://es.wikipedia.org/wiki/L%C3%ADnea_La_Fuente_de_San_Esteban-Barca_de_Alba'
      ],
      [
        'Turismo de Castilla y León (Las Merchanas)',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/despoblado-castro-merchanas'
      ],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ],
    comer: [
      {
        n: 'Restaurante El Rincón Charro',
        a: 'Plaza San Sebastián, 6',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,9 sobre 10 con unas 1.000 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'Pereña de la Ribera': {
    foto: [
      'img/pueblo-perena.jpg',
      'El Duero desde Pereña de la Ribera. Foto: MaGrc · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El 14 de mayo de 1721 se rompió una piedra hallada junto a la Virgen del Castillo, usada a veces de peana, y apareció una tablilla con su figura: la Virgen Chica.',
      'En el Pozo Airón, en el arroyo de los Cuernos, una cueva deja pasar por detrás de la cascada. El camino sale del arco de la plaza.',
      'La fábrica de quesos se trasladó a Vitigudino, pero el queso sigue llevando el nombre de Pereña.',
      'En 1262 Alfonso X el Sabio se la dio en señorío a Martín Alfonso, hijo de Alfonso IX de León.',
      'El Pozo de los Humos, una de las grandes cascadas de las Arribes, cae en su límite con Masueco.'
    ],
    mon: {
      n: 'Iglesia de Santa María',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [
        ['Obra central', 'Pedro de Lanestosa «el Viejo»'],
        ['Torre', 'un castillo medieval reaprovechado'],
        ['Rayo', '24 de mayo de 2009']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Pere%C3%B1a_de_la_Ribera']]
  },
  Masueco: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vistamasueco2.jpg
      ['galeria/masueco-2.jpg', 'Masueco entre viñas. Foto: Jacker585 · Dominio público · Wikimedia Commons']
    ],
    cur: [
      'Unamuno escribió en 1898 sobre el negrillo (un olmo) que crecía junto a la iglesia, «el primero de España» en corpulencia según el tío Mateo de su relato.',
      'Su seminario, fundado en 1692 por Martín Cubilano, catedrático de Humanidades en Salamanca, fue el centro de estudios más importante de la comarca. Queda la fachada.',
      'La grieta entre la torre y la nave de la iglesia se achacó durante años al terremoto de Lisboa de 1755, pero su origen es incierto.',
      'El Pozo de los Humos, una de las cascadas más conocidas de las Arribes, está en su límite con Pereña de la Ribera.'
    ],
    mon: {
      n: 'Iglesia de San Nicolás de Bari',
      tipo: 'iglesia',
      estilo: 'Gótico isabelino',
      datos: [
        ['Obra de', 'la familia de canteros Lanestosa'],
        ['Torre', 'quizá de un antiguo castillo']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Masueco']]
  },
  'Fuentes de Oñoro': {
    foto: [
      'img/pueblo-fuentes.jpg',
      'Estación de Fuentes de Oñoro. Foto: Antero Pires · CC BY-SA 2.0 · Wikimedia Commons'
    ],
    cur: [
      'Del 3 al 5 de mayo de 1811, Wellington frenó aquí al mariscal Masséna, que intentaba socorrer a la guarnición francesa cercada en Almeida.',
      'El 3 de mayo de 1811, con la iglesia en llamas, el párroco Luis Silva cruzó entre los disparos para salvar el copón; lo recuerda el escudo del pueblo.',
      'La estación abrió el 25 de mayo de 1886 y a su lado nació la Colonia de la Estación. En 2018 el pueblo viejo tenía 215 vecinos; la Colonia, 385, y Nuevo Poblado, 588.',
      'Su escudo, de 1955, lleva una cruz de Santa Bárbara, un león, un castillo por la victoria sobre Napoleón y tres árboles donde, según se cuenta, fusilaron a enemigos.',
      'Es el principal paso fronterizo entre España y Portugal y tuvo una aduana importante.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Fuentes_de_O%C3%B1oro'],
      ['Wikipedia (batalla)', 'https://es.wikipedia.org/wiki/Batalla_de_Fuentes_de_O%C3%B1oro'],
      ['Wikipedia (estación)', 'https://es.wikipedia.org/wiki/Estaci%C3%B3n_de_Fuentes_de_O%C3%B1oro'],
      ['Ayuntamiento de Fuentes de Oñoro', 'https://fuentesdeonoro.es/batalla-de-fuentes-de-onoro/']
    ],
    comer: [
      {
        n: 'Cafetería Javi Grupo Gildo',
        a: 'Avenida Europa, 49',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,3 sobre 10 con unas 760 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'La Pedresina',
        a: 'Carretera N-620',
        p: 'Área de servicio junto a la frontera: 7,7 sobre 10 en Gastroranking con unas 5.500 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  'La Fuente de San Esteban': {
    foto: [
      'img/pueblo-fuentesanesteban.jpg',
      'Estación de La Fuente de San Esteban-Boadilla. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:PlazaMayor_Laftesanesteban.JPG
      [
        'galeria/la-fuente-de-san-esteban-2.jpg',
        'Mercadillo del domingo en la plaza Mayor de La Fuente de San Esteban. Foto: Nacho.grafista · CC0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su estación abrió en 1886 y desde 1887 fue nudo ferroviario: de aquí salía la línea a Barca de Alba, camino de Oporto, cerrada en 1985.',
      'El Surexpreso, el tren París–Lisboa, paraba aquí: hacía el viaje por Salamanca, sin pasar por Madrid.',
      'El actor Santiago Ramos, Goya al mejor actor por Como un relámpago (1996), nació en 1949 en Boadilla, una de sus pedanías.',
      'La línea férrea que iba de aquí a La Fregeneda es Bien de Interés Cultural desde el año 2000. En septiembre de 2024 se derribó el muelle de la estación, y las asociaciones de patrimonio lo denunciaron.'
    ],
    mon: {
      n: 'Iglesia parroquial de San Esteban',
      tipo: 'iglesia',
      datos: [
        ['Dentro', 'un Cristo del siglo XVIII'],
        ['Febrero de 2026', 'las lluvias hundieron una bóveda lateral']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Fuente_de_San_Esteban'],
      [
        'Wikipedia (estación)',
        'https://es.wikipedia.org/wiki/Estaci%C3%B3n_de_La_Fuente_de_San_Esteban-Boadilla'
      ],
      ['Wikipedia (Santiago Ramos)', 'https://es.wikipedia.org/wiki/Santiago_Ramos'],
      [
        'SALAMANCArtv AL DÍA (4/2/2026)',
        'https://salamancartvaldia.es/noticia/2026-02-04-las-intensas-lluvias-provocan-el-derrumbe-de-una-boveda-en-la-iglesia-de-la-fuente-de-san-esteban-385037'
      ],
      [
        'La Gaceta de Salamanca (4/2/2026)',
        'https://www.lagacetadesalamanca.es/provincia/derrumbe-iglesia-fuente-san-esteban-causa-lluvias-20260204140522-nt.html'
      ],
      [
        'La Gaceta de Salamanca (17/11/2026)',
        'https://www.lagacetadesalamanca.es/provincia/asociacion-todavi-cumple-anos-pide-puesta-valor-20261117124717-nt.html'
      ],
      [
        'Salamanca24horas (7/9/2024)',
        'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/sorpresa-fuente-san-esteban-derribo'
      ]
    ],
    comer: [
      {
        n: 'Vegallana',
        a: 'Carretera N-620, km 289',
        p: 'El mejor valorado del pueblo en Gastroranking: 7,0 sobre 10 con unas 720 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Arapiles: {
    foto: [
      'img/pueblo-arapiles.jpg',
      'Monumento a la batalla de los Arapiles. Foto: Mapper59 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Panoramica_Arapiles_Salamanca.jpg
      [
        'galeria/arapiles-2.jpg',
        'Campos a la entrada de Arapiles. Foto: Hari Seldon · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'El 22 de julio de 1812, en sus cerros, Wellington venció a Marmont: unas 12.500 bajas francesas, prisioneros incluidos, frente a 5.220 aliadas.',
      'Los británicos y portugueses la llaman batalla de Salamanca. Tras ella Wellington entró en Madrid el 12 de agosto de 1812.',
      'Galdós cerró con «La batalla de los Arapiles» (1875) la primera serie de los Episodios Nacionales.',
      'En la batalla murió el general británico Le Marchant. En noviembre de 2026 vinieron sus descendientes a recordarlo.',
      'En las paredes del pueblo hay murales de grafiti, y su autor, Daniel Martín, ha dado aquí un taller.'
    ],
    mon: {
      n: 'Aula de Interpretación de la Batalla de Arapiles',
      tipo: 'museo',
      datos: [
        ['Maqueta', 'más de 5 m, con 5.200 figuras'],
        ['Dirección', 'calle Salas Pombo, 20']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Arapiles'],
      ['Wikipedia (batalla)', 'https://es.wikipedia.org/wiki/Batalla_de_los_Arapiles'],
      ['Wikipedia (novela)', 'https://es.wikipedia.org/wiki/La_batalla_de_los_Arapiles'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/aula-interpretacion-batalla-arapiles'
      ],
      [
        'La Gaceta de Salamanca (14/11/2026)',
        'https://www.lagacetadesalamanca.es/provincia/marchant-vuelve-arapiles-20261114203542-ga.html'
      ],
      [
        'La Gaceta de Salamanca (5/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/grafitero-daniel-martin-ensena-arte-arapiles-20261205202206-nt.html'
      ]
    ]
  },
  Tamames: {
    foto: [
      'img/pueblo-tamames.jpg',
      'Iglesia de la Asunción y ayuntamiento. Foto: Coxuxo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En octubre de 1809 el duque del Parque derrotó aquí al general francés Marchand: unas 1.500 bajas francesas frente a 700 españolas, y les tomaron un águila.',
      'En 1811 los lanceros de Julián Sánchez «El Charro» asaltaron un convoy francés en el término; en represalia, los franceses saquearon e incendiaron el pueblo.',
      'En la fiesta de los cencerros, a finales de enero, los niños recorren el pueblo de madrugada tocando cencerros para despertar a los vecinos.',
      'Su nombre sería el de un antiguo propietario mozárabe, Tammam o Temam. En Cuéllar hubo en 1244 un alcalde que se llamaba Don Thamam.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglos XV–XVI',
      datos: [
        ['Capilla mayor', 'Gil de Hontañón'],
        ['Torre', 'siglo XV, lo más antiguo'],
        ['1710', 'destruida en buena parte en la Guerra de Sucesión']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Tamames']],
    comer: [
      {
        n: 'Bar Restaurante El Casino',
        a: 'Plaza de la Iglesia, 7',
        p: 'El mejor valorado del pueblo en Gastroranking: 8,4 sobre 10 con unas 400 opiniones.',
        s: 'Gastroranking, oct. 2026'
      },
      {
        n: 'Restaurante la Bombilla',
        a: 'Avenida Abusejo, 7',
        p: 'El segundo del pueblo en Gastroranking: 7,1 sobre 10 con unas 575 opiniones.',
        s: 'Gastroranking, oct. 2026'
      }
    ]
  },
  Villoria: {
    foto: [
      'img/pueblo-villoria.jpg',
      'Ayuntamiento de Villoria. Foto: Villavillavilla123456 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue cabeza del cuarto de Villoria, una de las divisiones de la tierra de Salamanca en el Reino de León.',
      'Al oeste del pueblo hay una villa romana, Bien de Interés Cultural desde el 23 de diciembre de 1992.',
      'El Club de Pelota Las Villas nació en 1993 junto con el Centro de Tecnificación de pelota de Castilla y León.',
      'Su nombre podría venir del latín «Villa Aurea», villa de oro, o de una propietaria llamada Oria.',
      'En junio de 1812 los franceses le prendieron fuego, según recoge Madoz.',
      'Su iglesia de San Pedro, de los siglos XIII al XV, conserva el ábside románico y es Bien de Interés Cultural desde 1993.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      epoca: 'Primera mitad del siglo XIII; naves laterales del XVI',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Ábside', 'semicircular, con ocho arcos ciegos'],
        ['Cristo', 'del siglo XIV']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villoria_(Salamanca)'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-parroquial-san-pedro-villoria'
      ]
    ]
  },
  Babilafuente: {
    foto: [
      'img/pueblo-babilafuente.jpg',
      'Plaza Mayor, ayuntamiento e iglesia. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece por primera vez el 3 de mayo de 1215, cuando Sancha Gómez vendió la heredad de «Vaguilafointe» al deán de Salamanca.',
      'En 1752 Torres Villarroel escribió sobre las virtudes del agua de su fuente, rica en litina; en 1955 se declaró de utilidad pública.',
      'El 21 de junio de 1812, en la retirada de Marmont, los franceses incendiaron el pueblo y dañaron la iglesia.',
      'En 1523 Carlos V vendió la villa a Alonso de Acevedo y Zúñiga.',
      'Desde 2006 tiene una planta de bioetanol. Celebra San Blas el 3 de febrero, los quintos el 1 de mayo y San Roque el 16 de agosto.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Babilafuente'],
      ['Flags of the World', 'https://crwflags.com/FOTW/flags/es-sa-bb.html']
    ]
  },
  Cantalapiedra: {
    foto: [
      'img/pueblo-cantalapiedra.jpg',
      'Ayuntamiento de Cantalapiedra. Foto: Cruccone · CC BY 3.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Cantalapiedra_monumento_plaza.jpg
      [
        'galeria/cantalapiedra-2.jpg',
        'Carro sobre un pilar, monumento en la plaza de Cantalapiedra. Foto: Cruccone · CC BY 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1136 el rey la donó al obispo de Salamanca. Los documentos la llaman Campum de Petra (1136) y Candelapiedra (1251) antes de Cantalapiedra (1265).',
      'De su muralla, levantada en la frontera entre León y Castilla, solo queda el Torreón del Deán, que debe el nombre a los deanes de la catedral de Salamanca.',
      'En 1877 abrió su estación, en la línea de tren de Salamanca a Medina del Campo.',
      'Madoz contaba en 1846 ocho fábricas de tinajas.',
      'El monasterio del Sagrado Corazón lo fundó en 1920 la madre Amparo, que había nacido en la villa.'
    ],
    mon: {
      n: 'Iglesia de Santa María del Castillo',
      tipo: 'iglesia',
      epoca: 'Finales del siglo XIV o principios del XV, sobre una románica',
      estilo: 'Gótico y mudéjar',
      datos: [
        ['Naves', 'tres, con arcos apuntados de ladrillo'],
        ['Espadaña', 'siglo XVIII'],
        ['Monumento nacional', '1931']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Cantalapiedra'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-santa-maria-castillo-cantalapiedra'
      ]
    ]
  },
  Terradillos: {
    foto: [
      'img/pueblo-terradillos.jpg',
      'Vista de Terradillos. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la urbanización El Encinar vive cerca del 85 % del municipio: pasó de unos 750 habitantes en 1986 a unos 3.500 en 2006.',
      'En los años noventa llamaban a El Encinar «la cuna de Salamanca» por los muchos niños que nacían allí.',
      'En la batalla de los Arapiles hubo tropas francesas en lo que hoy es El Encinar y Los Cisnes; cerca queda un paraje llamado «Cementerio de los franceses».',
      'La biblioteca Sinfo Casero, en El Encinar, ganó en 2026 un premio María Moliner.',
      'Junto a la biblioteca de El Encinar hay un «jardín violeta», abierto en 2020 en memoria de las víctimas de la violencia de género.'
    ],
    mon: {
      n: 'Dolmen de Piedras Hitas',
      tipo: 'roca',
      datos: [
        ['Dónde', 'a unos 900 m al suroeste del pueblo'],
        ['Paraje', 'La Torrecilla']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Terradillos'],
      [
        'La Gaceta de Salamanca (25/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/biblioteca-sinfo-casero-encinar-recibe-premio-maria-20260925173621-nt.html'
      ],
      [
        'Salamanca24horas (30/11/2020)',
        'https://www.salamanca24horas.com/provincia/alba-de-tormes/terradillos-cuenta-jardin-violeta-honor'
      ]
    ]
  },
  Almendra: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Una_lengua_del_Almendra_I_-_panoramio.jpg
      [
        'galeria/almendra-2.jpg',
        'Una lengua del embalse de Almendra. Foto: Perronaider · CC BY-SA 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1462 la Villa y Tierra de Ledesma, a la que pertenecía, se dio como condado a Beltrán de la Cueva y dejó de ser realengo.',
      'Su iglesia de San Miguel Arcángel se levantó entre finales del siglo XVII y comienzos del XVIII.',
      'Según la tradición, un terrateniente repartió su hacienda entre dos hijos; por eso el pueblo tiene dos pendones, que se guardan en la iglesia.',
      'Da nombre a la presa de Almendra, que está a seis kilómetros del pueblo.',
      'El pozo de El Ruillón y algunas de sus fuentes se consideran de época romana.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Finales del siglo XVII – comienzos del XVIII',
      datos: [['Guarda', 'los dos pendones del pueblo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Almendra_(Salamanca)']]
  },
  Trabanca: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Se%C3%B1al_del_GR-14_en_el_puente_de_San_Lorenzo.jpg
      [
        'galeria/trabanca-2.jpg',
        'Señal de la Senda del Duero (GR-14) hacia Trabanca, en el puente de San Lorenzo. Foto: Tres1416 · Dominio público · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1941 los vecinos compraron las tierras del marqués del Castelar.',
      'Es la sede de la Agrupación Europea de Cooperación Territorial Duero-Douro, que une a pueblos de los dos lados de la raya.',
      'En el centro del pueblo se conserva una fragua de piedra y vigas de madera de más de doscientos años.',
      'A la entrada desde Vitigudino tiene un parque de construcciones populares de 10 000 m².',
      'Desde 2015 los vecinos hacen teatro con su propio grupo, TRA-CA.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Trabanca']]
  },
  Vilvestre: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_de_Vilvestre,_provincia_de_Salamanca,_Espa%C3%B1a.jpg
      [
        'galeria/vilvestre-2.jpg',
        'Vista de Vilvestre. Foto: 63684091@N00 (Flickr) · CC BY-SA 2.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1192 Alfonso IX de León donó Vilvestre y su término al arzobispado de Santiago.',
      'Se fortificó entre la segunda mitad del siglo XII y comienzos del XIII para defender la frontera con Portugal. Su castillo quedó en ruinas en la guerra de Restauración portuguesa (1640–1668).',
      'Celebra a la Virgen del Castillo el 17 de mayo y sus fiestas de toros el penúltimo fin de semana de agosto.',
      'En 1481 Isabel la Católica mandó ejecutar a Pedro de Miranda, señal de que aquí vivía una comunidad judía importante.',
      'Su escudo lleva un olivo por sus olivares, bandas azules por el Duero y la cruz de Santiago por su pasado compostelano.',
      'En el censo de 1940 aparece como «Silvestre». En 1850 tenía 1.272 habitantes; en 2025, 374.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Empezada en el siglo XVI',
      estilo: 'Gótico y renacentista',
      datos: [['Destaca', 'su retablo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Vilvestre']]
  },
  'La Fregeneda': {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:R%C3%ADo_%C3%81gueda_Camino_de_Hierro_La_Fregeneda_Parque_Natural_Arribes_del_Duero_Salamanca.jpg
      [
        'galeria/la-fregeneda-2.jpg',
        'El Águeda desde el Camino de Hierro de La Fregeneda. Foto: Tanja Freibott · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'El Tratado de Alcañices, de 1297, llevó la raya al Águeda y convirtió en frontera el paso entre La Fregeneda y Barca de Alba.',
      'En 1811, en la Guerra de la Independencia, Wellington puso aquí su cuartel.',
      'El tren de La Fuente de San Esteban a Barca de Alba abrió en 1887 y cerró en 1985. Para cruzar los arribes del Águeda hicieron falta 20 túneles y 12 puentes; desde 2019 se puede recorrer a pie: es el Camino de Hierro.',
      'En los documentos antiguos aparece como «La Frexeneda», que viene de «La Fresneda», bosque de fresnos.',
      'El muelle de Vega Terrón, a 133 metros, es el punto más bajo de Castilla y León.',
      'En el arroyo de las Almas, junto a la unión del Águeda y el Duero, hay al menos 600 grabados rupestres, algunos del Paleolítico Superior.',
      'Fernando II de León la cedió en el siglo XII a la Orden del Temple. Las tropas portuguesas la saquearon en 1664 y 1707.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Siglos XVI–XVIII',
      estilo: 'Gótico y barroco',
      datos: [['Retablo mayor', 'del siglo XVII, dedicado a san Marcos']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Fregeneda']]
  },
  Ledrada: {
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Torre_en_Ledrada.jpg
      ['galeria/ledrada-2.jpg', 'Torre de Ledrada. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons']
    ],
    cur: [
      'Desde 1209 forma parte de la Comunidad de Villa y Tierra de Béjar.',
      'En 1234 su beneficiado fue uno de los fundadores del «Cabildo de Clérigos del quarto de arriba de la tierra de Bexar».',
      'Estuvo ligada a los Stúñiga, duques de Béjar, hasta 1833, cuando pasó a la provincia de Salamanca.',
      'En 1470 aparece escrito «El Hedrada».',
      'Vive sobre todo de la chacina, y algunos de sus jamones llevan la denominación de Guijuelo. El primer domingo de octubre celebra la boda de la Virgen.',
      'Aquí nació el médico y botánico Vicente Cervantes (1755–1829).'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      estilo: 'Románico',
      datos: []
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ledrada']]
  },
  Monleón: {
    foto: [
      'img/pueblo-monleon.jpg',
      'Castillo de Monleón. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_aerea_de_Monle%C3%B3n_(Salamanca,_Espa%C3%B1a).jpg
      [
        'galeria/monleon-2.jpg',
        'Monleón desde el aire, dentro de su muralla. Foto: Oddmeter · Dominio público · Wikimedia Commons'
      ]
    ],
    cur: [
      'En 1199 Alfonso IX lo hizo villa con concejo propio; en 1248 Fernando III se lo quitó y lo sumó al de Salamanca.',
      'Estuvo amurallado desde su repoblación, a finales del siglo XII, y aún quedan restos de la muralla.',
      'En 1330 sus vecinos se quejaron a Alfonso XI de que Salamanca no respetaba el fuero que les habían dado al repoblarlo.',
      'El alcalde Rodrigo Maldonado fue apresado por Fernando el Católico por acuñar moneda sin permiso; su mujer resistió en el castillo hasta rendirse, y se les perdonó la vida.',
      'El romance «Los mozos de Monleón», recogido por Dámaso Ledesma en 1907, lo arregló García Lorca para canto y piano y lo grabó con La Argentinita.',
      'Por San Blas, el 3 de febrero, se bendicen las gargantillas, y por San Jorge, el 23 de abril, el santo sube a las eras a bendecir los campos.'
    ],
    mon: {
      n: 'Castillo de Monleón',
      tipo: 'torre',
      epoca: 'Siglo XV, sobre una fortaleza del XII',
      datos: [
        ['Torre', '37 m, cinco plantas'],
        ['Hoy', 'privado y restaurado']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Monle%C3%B3n']]
  },
  'Puente del Congosto': {
    foto: [
      'img/pueblo-congosto.jpg',
      'Castillo y puente viejo de Puente del Congosto. Foto: David Perez · CC BY 3.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:PANORAMICA_PUENTE_DEL_CONGOSTO.jpg
      [
        'galeria/puente-del-congosto-2.jpg',
        'Puente del Congosto y su castillo, desde el puente viejo. Foto: Eulalia Monteverde · CC0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Enrique III lo donó a Gil González Dávila el 2 de noviembre de 1393.',
      'Según la tradición, Isabel la Católica estaba en su castillo en 1497 cuando supo de la muerte de su hijo; el historiador Carlos Sánchez cree que quienes se alojaron fueron Margarita de Austria y la infanta Isabel.',
      'Su puente sobre el Tormes es probablemente de los siglos XII o XIII y guardaba el camino de Ávila a Ciudad Rodrigo. En 1809 las tropas francesas ocuparon el castillo durante dos años.',
      'En 1539 Carlos V dio la villa al duque de Alba para ayudar a pagar sus campañas contra los otomanos.',
      'Pedro de la Gasca, que pacificó el Perú para Carlos V, se crio en su castillo; lo recuerda una placa en la muralla.',
      'Su verraco vetón está en la plaza de los Dados, frente al Ayuntamiento. A sus vecinos se les llama chapuceros.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      estilo: 'Gótico',
      datos: [['Naves', 'tres']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Puente_del_Congosto']]
  },
  Fuenteguinaldo: {
    // https://commons.wikimedia.org/wiki/File:Fuenteguinaldo,_Wellington's_headquarter.jpg
    foto: [
      'img/pueblo-fuenteguinaldo.jpg',
      'Casa del cuartel general de Wellington (1811-1812). Foto: Alta Falisa · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Fuenteguinaldo_-_Cuartel_General_de_Lord_Wellington.jpg
      [
        'galeria/fuenteguinaldo-2.jpg',
        'Placa de la casa donde vivió lord Wellington, en Fuenteguinaldo. Foto: Malm1972 · CC BY-SA 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Entre noviembre de 1807 y mayo de 1813, en plena Guerra de la Independencia, por sus calles no dejaron de pasar tropas francesas, españolas, portuguesas y británicas.',
      'Wellington tuvo aquí su cuartel general en tres ocasiones. Una placa de bronce de Ricardo Flecha recuerda sus estancias, y un portal señala la casa donde vivió.',
      'En su término está el castro de Irueña, de origen celta y luego romanizado. En las fiestas de agosto se mantiene la vieja costumbre de los toros a caballo, que atrae a jinetes también de Portugal.',
      'Sus calles forman círculos alrededor del centro.',
      'Las obras de su iglesia de San Juan Bautista empezaron en 1543 y no acabaron hasta 1700.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [['Retablo', 'de Lucas Mitata, manierismo romanista salmantino']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Fuenteguinaldo'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Yecla de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Yecla_la_Vieja_Castro_278.JPG
    foto: [
      'img/pueblo-yecla-de-yeltes.jpg',
      'Muralla del castro de Yecla la Vieja. Foto: GFreihalter · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'A un kilómetro del pueblo está el castro vetón de Yecla la Vieja, que conserva entera su muralla, tres puertas y un campo de piedras hincadas para frenar a los atacantes.',
      'Su escudo, aprobado en 2006, lleva una escena de caza grabada en uno de los sillares del castro.',
      'En el siglo XII se llamaba «Ecla» y a finales del XIII «Ecra»; el nombre de Yecla de Yeltes es oficial desde el 2 de julio de 1916.',
      'Hasta el siglo XV fue señorío del arzobispado de Santiago de Compostela.',
      'Dentro del castro solo queda en pie la ermita de la Virgen del Castillo, levantada mucho después de que se abandonara.'
    ],
    mon: {
      n: 'Castro de Yecla la Vieja',
      tipo: 'roca',
      epoca: 'Edad del Hierro, con huellas romanas y visigodas',
      datos: [
        ['Pueblo', 'vetones'],
        ['Dentro', 'la ermita de Nuestra Señora del Castillo']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Yecla_de_Yeltes'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Villavieja de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Soportales_(elcordon.es)_-_panoramio.jpg
    foto: [
      'img/pueblo-villavieja-de-yeltes.jpg',
      'Soportales de Villavieja de Yeltes. Foto: Adolfo Andrés · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'El 8 de septiembre de 1650, durante la fiesta de la Virgen de la Peña de Francia, la atacaron tropas portuguesas. Los vecinos que se quedaron resistieron en la iglesia y les causaron más de cien muertos y heridos.',
      'Fue un pueblo de curtidores y zapateros: hacia 1909 había unos 50 talleres de calzado y 18 tenerías.',
      'Se llama a sí misma «Capital de la Charrería». El 27 de agosto, en las fiestas de Nuestra Señora de los Caballeros, se baila el Cordón en la Plaza Mayor.',
      'Se llamó Villar de la Vieja. No se sabe quién era la vieja: el «de Yeltes» llegó en 1916.',
      'Cerca del dolmen de la dehesa de Nampalancar y junto a la carretera de Villares hubo, probablemente, dos poblados de la Edad del Cobre.'
    ],
    mon: {
      n: 'Puente de Hierro',
      tipo: 'puente',
      epoca: 'Finales del siglo XIX',
      estilo: 'Viaducto metálico de tipo Eiffel',
      datos: [
        ['Cruza', 'el valle del Yeltes'],
        ['Era de', 'la línea de La Fuente de San Esteban a Pocinho (Portugal)']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villavieja_de_Yeltes']]
  },
  Cepeda: {
    // https://commons.wikimedia.org/wiki/File:Cepeda,_Salamanca_-_vista_xeral_2.jpg
    foto: [
      'img/pueblo-cepeda.jpg',
      'Vista general de Cepeda. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Cepeda,_Salamanca_-_ermida_de_El_Humilladero.jpg
      [
        'galeria/cepeda-2.jpg',
        'Ermita del Humilladero, en Cepeda. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'A mediados del siglo XVII se hizo villa independiente pagando 3.500 ducados.',
      'Ya aparece en el «Repertorio de todos los caminos de España» de Juan de Villuga, de 1546.',
      'En San Marcos, el 25 de abril, se recitan «Las Relaciones»: peticiones y agradecimientos en verso. El Sábado Santo los mozos cortan ramas para El Ramo, y cada especie tiene su significado.',
      'Está sobre un antiguo castro, y por aquí pasaron también los romanos: han aparecido un ara y restos de columnas.',
      'Queda la llamada Casa de los Judíos, en ruinas, y dinteles de casas en los que las familias proclamaban su conversión.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Siglos XVI–XVIII',
      estilo: 'Sobre todo barroco',
      datos: [['Retablo', 'siglo XVII, de Ambrosio de Villalobos']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cepeda_(Salamanca)']]
  },
  Valero: {
    // https://commons.wikimedia.org/wiki/File:View_of_Valero.jpg
    foto: ['img/pueblo-valero.jpg', 'Vista de Valero. Foto: Mikelzubi · CC BY-SA 3.0 · Wikimedia Commons'],
    cur: [
      'El 19 de septiembre de 1636 Felipe IV creó el marquesado de Valero para el duque de Béjar, con Valero, El Endrinal, San Miguel, Los Santos, Frades y Tornadizo.',
      'Su piscina natural en el río Quilamas, de 1985, aprovecha la presa de una central eléctrica de 1920 que daba luz también a Frades de la Sierra. Antes se llamaba «Charco el Pozo».',
      'La batalla de Segoyuela, entre don Rodrigo y los musulmanes, está en el origen de la leyenda de la reina Quilama, que da nombre a esta sierra.',
      'Su nombre podría venir de Valerio, dueño de una villa romana. Su patrón es San Valerio, el 29 de enero, y el 2 de febrero celebra las Candelas.',
      'En la Cueva del Tío Papas hay pinturas rupestres: figuras humanas y geométricas en rojo, algunas con el borde blanco.'
    ],
    mon: {
      n: 'Cueva del Tío Papas',
      tipo: 'roca',
      epoca: 'Prehistoria',
      datos: [['Pinturas', 'figuras humanas y geométricas']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valero_(Salamanca)'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'San Esteban de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:San_Esteban_de_la_Sierra_1.jpg
    foto: [
      'img/pueblo-san-esteban-de-la-sierra.jpg',
      'Vista de San Esteban de la Sierra hacia el oeste. Foto: Mikelzubi · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Los documentos más antiguos, del siglo XV, hablan de una comunidad judía con su propio barrio; entonces el pueblo se llamaba Santisteban.',
      'Su vino, que lleva el nombre de la sierra del Tiriñuelo, ganó la Espiga de Plata en 1997. Los dulces del pueblo son las perronillas y los sacatrapos.',
      'Las fiestas del Cristo, desde el 14 de septiembre, cierran la cosecha y la vendimia. Empiezan con la Quema del Castillo: un mozo trepa por un tronco engrasado hasta el premio, desde hace décadas un jamón.',
      'En San Esteban los mayordomos de la fiesta van por matrimonios, y preparan dulces y anisete.'
    ],
    mon: {
      n: 'Puente sobre el Alagón',
      tipo: 'puente',
      epoca: 'Época románica',
      datos: [
        ['Ojos', '4 (Madoz, 1847)'],
        ['Se le llama', '«puente romano», aunque no lo es']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Esteban_de_la_Sierra']]
  },
  'Fuenterroble de Salvatierra': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Fuenterroble_de_Salvatierra.JPG
    foto: [
      'img/pueblo-fuenterroble-de-salvatierra.jpg',
      'Iglesia de Fuenterroble de Salvatierra. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Por el pueblo pasa la Vía de la Plata, que conserva aquí su firme romano en buen estado; a las afueras quedan dos miliarios.',
      'Antes que de peregrinos fue camino de arrieros. Su albergue, junto a la iglesia y llevado por el párroco don Blas Rodríguez, lo ha hecho uno de los grandes sitios del Camino de Santiago del sur, con un museo dedicado a la Vía.',
      'Las casas tradicionales están hechas con pizarra.',
      'En el siglo XVIII se llamaba «Fuente el Roble».',
      'Junto al albergue hay un pequeño parque temático de la Vía de la Plata.'
    ],
    mon: {
      n: 'Iglesia de Santa María la Blanca',
      tipo: 'iglesia',
      epoca: 'Siglo XV',
      estilo: 'Gótico',
      datos: [['Retablo', 'atribuido a Churriguera']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Fuenterroble_de_Salvatierra']]
  },
  'Villanueva del Conde': {
    // https://commons.wikimedia.org/wiki/File:Villanueva_del_Conde_-_001_(32464911404).jpg
    foto: [
      'img/pueblo-villanueva-del-conde.jpg',
      'Plaza de Villanueva del Conde. Foto: Luis Rogelio HM · CC BY-SA 2.0 · Wikimedia Commons'
    ],
    cur: [
      'Primero se llamó Aldea el Conde; lo de «Villanueva» llegó al hacerse villa, y «del Conde» recuerda a los condes de Miranda.',
      'Sus casas forman un núcleo cerrado, como una muralla, terminado en el siglo XVIII. Dentro quedan las «huertitas», a las que se entra por tres pasadizos bajo las casas y por «callejinas» entre muros de piedra de un metro.',
      'Cada familia tiene su mote: «Lobos», «Quitapenas», «Dientes», «Canala» o «Puñalines». Por el pueblo pasa el Camino de los Prodigios, de unos 11 km con obras de arte, que sale de Miranda del Castañar.',
      'En 2015 empezó el procedimiento para declararla conjunto histórico.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villanueva_del_Conde']]
  },
  'Herguijuela de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:SDFHDS02.jpg
    foto: [
      'img/pueblo-herguijuela-de-la-sierra.jpg',
      'Vista de Herguijuela de la Sierra. Foto: Sotos · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene del latín «ecclesiola», iglesita: en 1188 aparece como «Ecclesiola», y nada tiene que ver con Guijuelo.',
      'Ese mismo año de 1188 Alfonso IX de León lo donó al arzobispado de Santiago de Compostela.',
      'Unamuno lo nombra en un poema de su «Cancionero» fechado el 28 de junio de 1928.',
      'En 1215 se la nombra como «Ecclesia» y en 1629 como «Erguijuela».'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Herguijuela_de_la_Sierra']]
  },
  Alaraz: {
    cur: [
      'El primer documento que lo nombra es de 1224, cuando se llamaba Santa María del Campo. Su nombre se relaciona con el árabe y querría decir «campo de cultivo».',
      'Carlos V pasó por aquí camino de su retiro de Yuste: lo dice un documento del 8 de noviembre de 1556.',
      'Cerca de la ermita del Cristo aparecieron pizarras visigodas con inscripciones en latín, hoy en el Museo de Salamanca. Es el pueblo del pintor Lorenzo Albarrán (1874–1938), que restauró obras del Palacio Real.',
      'En la zona de Los Molinos hay restos de la Edad del Bronce.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora del Castillo',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [
        ['Planta', 'de cruz latina, una nave'],
        ['Crucero', 'terminado en 1555 por Juan Sánchez del Castillo'],
        ['Retablo', 'barroco, dorado en 1704']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Alaraz']]
  },
  Barruecopardo: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Barruecopardo.JPG
    foto: [
      'img/pueblo-barruecopardo.jpg',
      'Ayuntamiento de Barruecopardo. Foto: Antonio GarMi · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre junta «barrueco», una roca suelta, con el color pardo del lugar.',
      'En 1157 Fernando II de León creó el señorío de Barruecopardo para Armengol VII, conde de Urgel, según se cuenta como regalo de boda. Desde 1195 fue de la Orden de Santiago.',
      'Las tropas portuguesas lo saquearon en 1644 y lo quemaron en 1653 y 1654. Su mina de wolframio dio mineral en las dos guerras mundiales.',
      'Los romanos habrían llevado a sus vecinos a una aldea en llano, a un kilómetro, que la tradición llama Valverde.',
      'En los años sesenta se encontraron hachas de mano, flechas, raspadores y molinos de sus primeros pobladores.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Barruecopardo']]
  },
  Monsagro: {
    // https://commons.wikimedia.org/wiki/File:Monsagro_(Salamanca).jpg
    foto: ['img/pueblo-monsagro.jpg', 'Vista de Monsagro. Foto: Toprural · CC BY-SA 2.0 · Wikimedia Commons'],
    cur: [
      'En las fachadas de algunas casas se ven fósiles marinos de más de 400 millones de años, del Ordovícico: rastros de trilobites (cruzianas) y galerías de gusanos.',
      'El Museo de los Mares Antiguos enseña fósiles de distintas épocas.',
      'Su escudo lleva dos truchas bajo un sombrero de obispo, porque fue de la jurisdicción y el obispado de Ciudad Rodrigo.',
      'Las Eras, donde se trillaba el cereal, son Bien de Interés Cultural. Son una treintena de círculos empedrados con lajas que bajan por la ladera como una cascada, documentados desde el siglo XVIII.',
      'En la ruta del vaho, la senda antigua que unía el pueblo con Las Hurdes, hay un centenar de castaños centenarios.'
    ],
    mon: {
      n: 'Museo de los Mares Antiguos',
      tipo: 'museo',
      datos: [['Fósiles', 'de más de 400 millones de años']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Monsagro'],
      [
        'Salamanca24horas (4/4/2025)',
        'https://www.salamanca24horas.com/provincia/la-sierra/monsagro-seran-bic-unico-castilla'
      ],
      [
        'Salamanca24horas (11/12/2025)',
        'https://www.salamanca24horas.com/provincia/la-sierra/monsagro-son-interes-cultural'
      ],
      [
        'La Gaceta de Salamanca (15/5/2026)',
        'https://www.lagacetadesalamanca.es/salamanca/raul-tapia-centenar-castanos-centenarios-tramo-concentracion-20260515220121-nt.html'
      ]
    ]
  },
  'Calzada de Valdunciel': {
    // https://commons.wikimedia.org/wiki/File:Miliariosclazada_devaldunciel.JPG
    foto: [
      'img/pueblo-calzada-de-valdunciel.jpg',
      'Miliario romano, partido en trozos, junto al arroyo de Calzada de Valdunciel. Foto: Caligatus · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Su nombre, «Calçada», viene de la Vía de la Plata, que pasa por el pueblo: junto al arroyo Valdunciel, a unos 14 km de Salamanca, queda un miliario partido.',
      'El pilón de la Fuente Buena, de origen romano, aprovecha una estela de granito de época imperial con una mujer recostada que sostiene un vaso.',
      'Los «pontones» que servían para cruzar el arroyo de la Vega serían, según algunos autores, trozos de miliarios romanos sin inscripción.',
      'De aquí es Tomás Castañeda, el campanero que desde 2011 toca a mano las campanas de la Plaza Mayor de Salamanca.',
      'Los retablos de San Antonio y de la Virgen del Rosario de su iglesia se restauraron en 2018. El primero lo pagaron la parroquia y los donativos; el segundo, el Ayuntamiento.'
    ],
    mon: {
      n: 'Iglesia de Santa Elena',
      tipo: 'iglesia',
      epoca: 'Sobre todo del siglo XVI',
      datos: [
        ['Retablo', 'siglo XVIII, churrigueresco'],
        ['Antes', 'restos de una iglesia románica del XII']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Calzada_de_Valdunciel'],
      [
        'La Gaceta de Salamanca (8/9/2026)',
        'https://www.lagacetadesalamanca.es/salamanca/tomas-castaneda-campanero-parece-facil-costado-aprender-20260907064500-nt.html'
      ],
      [
        'Salamanca24horas (8/8/2018)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/retablos-laterales-iglesia-calzada-valdunciel'
      ]
    ]
  },
  'Salvatierra de Tormes': {
    // https://commons.wikimedia.org/wiki/File:CASTILLO_DE_SALVATIERRA_DE_TORMES.JPG
    foto: [
      'img/pueblo-salvatierra-de-tormes.jpg',
      'Ruinas del castillo de Salvatierra de Tormes. Foto: Alfredo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:PB020901_Muralla_Salvatierra_de_Tormes.jpg
      [
        'galeria/salvatierra-de-tormes-2.jpg',
        'Puerta del Río de la muralla, desde el castillo, con el embalse de Santa Teresa detrás. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Alfonso IX de León le dio concejo y título de villa en 1203: estaba junto al Tormes, en la raya con Ávila, y se le levantó una fortaleza para defenderla.',
      'Se quedó casi vacía en los años cincuenta y sesenta con el embalse de Santa Teresa, que iba a inundarla; al final el agua no llegó a anegar el pueblo.',
      'Aquí nació en 1879 el médico Filiberto Villalobos, que fue ministro de Instrucción Pública en la Segunda República. Quedan trozos de su muralla medieval y restos de una sinagoga.',
      'Bajo el agua del embalse quedó el Cortinal de San Juan, un importante yacimiento visigodo.'
    ],
    mon: {
      n: 'Castillo de la Mora Encantada',
      tipo: 'torre',
      datos: [['Defendía', 'la villa desde el fuero de 1203']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Salvatierra_de_Tormes']]
  },
  Navasfrías: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Navasfrías.jpg
    foto: [
      'img/pueblo-navasfrias.jpg',
      'Casa consistorial de Navasfrías. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se nombra por primera vez en 1219, en una donación de Alfonso IX de León; en 1226 el rey lo dio a la Orden de Alcántara.',
      'En los ríos Águeda, Roladrón y Rubiós se pueden encontrar pepitas de oro con la batea, y siempre han sido ricos en truchas.',
      'Junto a la ermita del Cristo de la Misericordia, pequeña y gótica, hay un tilo milenario. Por San Juan, el 24 de junio, hay encierros y desencierros a caballo.',
      'Sus minas de estaño y wolframio se explotaron de 1903 a 1975. Hoy se visitan con guía sus galerías, como la del Pozo Hondo.',
      'Una calzada cruzaba el Águeda por el puente romano de El Villar, que sigue en pie.'
    ],
    mon: {
      n: 'Iglesia de San Juan Evangelista',
      tipo: 'iglesia',
      estilo: 'Románico hispano-portugués',
      datos: [['Visitada', 'en 1499 por frey Nicolás de Ovando']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Navasfr%C3%ADas'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Aldea del Obispo': {
    // https://commons.wikimedia.org/wiki/File:Aldea_del_Obispo_05_by-dpc.jpg
    foto: [
      'img/pueblo-aldea-del-obispo.jpg',
      'Ayuntamiento de Aldea del Obispo. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_Mayor_0230.jpg
      [
        'galeria/aldea-del-obispo-2.jpg',
        'Plaza Mayor de Aldea del Obispo. Foto: Juan Lagunilla · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Debe su apellido a Fernando II de León, que en el siglo XII se la dio como señorío al obispo de Ciudad Rodrigo; así siguió hasta el siglo XIX.',
      'Con el Tratado de Alcañices, en 1297, León perdió el Riba-Coa y el pueblo quedó en plena frontera con Portugal.',
      'El Real Fuerte de la Concepción se empezó el 8 de diciembre de 1663, día de la Inmaculada, y de ahí su nombre. El 20 de julio de 1810, ante la invasión de Masséna, los ingleses de Wellington lo volaron. En 2012 se restauró como hotel.',
      'En el Real Fuerte cabían hasta 1.500 infantes y 200 jinetes, con sus tres cuerpos unidos por pasadizos.',
      'En la finca de El Gardón, en Castillejo de Dos Casas, quedan la muralla y algún cubo de un castillo del siglo XVI.'
    ],
    mon: {
      n: 'Real Fuerte de la Concepción',
      tipo: 'torre',
      epoca: '1663; rehecho entre 1736 y 1758',
      estilo: 'Fortaleza abaluartada',
      datos: [
        ['Murallas', 'de más de 51 m de largo y 9,5 m de alto'],
        ['Patio', 'de 50 m de lado']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldea_del_Obispo'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Real_Fuerte_de_la_Concepción'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Castillejo de Martín Viejo': {
    // https://commons.wikimedia.org/wiki/File:Castillejo_de_Martin_Viejo_03_by-dpc.jpg
    foto: [
      'img/pueblo-castillejo-de-martin-viejo.jpg',
      'Iglesia de San Juan Evangelista. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Comparte con Villar de la Yegua y Villar de Argañán los grabados de Siega Verde, hechos entre el 20.000 y el 11.000 antes de Cristo.',
      'Fue anejo de la parroquia de Villar del Rey hasta 1718, cuando la Guerra de Sucesión dejó aquel pueblo arrasado y el cura se mudó a Castillejo. Villar del Rey quedó deshabitado del todo el 25 de abril de 1810.',
      'Sus fiestas son San Juan ante Portam Latinam, el 6 de mayo, y la Asunción, el 15 de agosto.',
      'En sus grabados de Siega Verde hay caballos, uros, ciervos y cabras, y también animales que hoy ya no viven por aquí.',
      'Tras la reconquista llegaron repobladores de media península: gallegos, asturianos, leoneses, segovianos, riojanos y hasta vascones.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Castillejo_de_Martín_Viejo']]
  },
  Cerralbo: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Cerralbo.JPG
    foto: [
      'img/pueblo-cerralbo.jpg',
      'Cerralbo desde el castillo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_Cerralbo.JPG
      [
        'galeria/cerralbo-2.jpg',
        'El este de Cerralbo, desde el castillo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En el siglo XII Fernando II de León lo puso en manos de la Orden del Temple, que lo tuvo hasta que el papa disolvió la orden en 1311.',
      'El señorío de los Pacheco, de 1372, se convirtió en marquesado en 1533 por orden de Carlos I.',
      'En 1920 los vecinos compraron todo el término municipal por 1.250.000 pesetas: hasta entonces las tierras eran de los marqueses de Cerralbo, a los que pagaban renta.',
      'El XVII marqués de Cerralbo, Enrique de Aguilera y Gamboa, fue quien dio origen al Museo Cerralbo de Madrid.',
      'El convento de Nuestra Señora de los Ángeles, del siglo XVI, fue de los franciscanos descalzos hasta la desamortización.',
      'Su nombre uniría «cerro» y «blanco».'
    ],
    mon: {
      n: 'Castillo',
      tipo: 'torre',
      epoca: 'Siglos XIV–XV',
      datos: [['Lo levantaron', 'los Pacheco, señores y luego marqueses de Cerralbo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cerralbo']]
  },
  Sobradillo: {
    // https://commons.wikimedia.org/wiki/File:Casa_del_Parque_"Torreón_de_Sobradillo",_Sobradillo_(Salamanca).jpg
    foto: [
      'img/pueblo-sobradillo.jpg',
      'Torreón de Sobradillo, hoy Casa del Parque de Arribes del Duero. Foto: megustasobradillo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su escudo, de 1965, lleva la cruz potenzada negra de los Templarios.',
      'Hacia la Inmaculada, en diciembre, se celebra la capachera: se mueven en círculo capachos ardiendo que iluminan la plaza. Se recuperó en 2019, después de 65 años sin celebrarse.',
      'A mediados del siglo XIX, según Madoz, tenía 200 casas y 1.104 habitantes.',
      'La torre del castillo, de la segunda mitad del siglo XV, es hoy la Casa del Parque de las Arribes del Duero.',
      'Sobradillo podría querer decir «alcornocalillo»: «sobro» es alcornoque, como en portugués y en gallego.'
    ],
    mon: {
      n: 'Torre del Homenaje',
      tipo: 'torre',
      epoca: 'Castillo del siglo XII; la torre se rehízo en el XV',
      datos: [['Escudos', 'de los Rodríguez de Ledesma']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Sobradillo_(Salamanca)'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'El Bodón': {
    // https://commons.wikimedia.org/wiki/File:Moniloto_de_El_Bod%C3%B3n.jpg
    foto: [
      'img/pueblo-el-bodon.jpg',
      'Monumento al combate de El Bodón, del 25 de septiembre de 1811. Foto: Alta Falisa · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El 25 de septiembre de 1811, en la Guerra de la Independencia, se libró aquí el combate de El Bodón entre los franceses y los aliados de Wellington.',
      'En la lucha, la caballería francesa tomó dos cañones portugueses y el 5.º regimiento de infantería inglés los recuperó cargando contra ella. Al día siguiente Wellington no quiso pelear en Fuenteguinaldo y se retiró a Portugal.',
      'Un monolito recuerda los 200 años del combate. En la repoblación leonesa se llamaba simplemente Bodón y dependía de Ciudad Rodrigo.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Bodón']]
  },
  'Puerto de Béjar': {
    // https://commons.wikimedia.org/wiki/File:La_Vía_de_la_Plata_en_Puerto_de_Béjar_-_panoramio.jpg
    foto: [
      'img/pueblo-puerto-de-bejar.jpg',
      'La Vía de la Plata en Puerto de Béjar. Foto: pacorro39 · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1812 los franceses quemaron el pueblo y se llevaron la lámpara de la iglesia porque no les pagaron 14.000 reales.',
      'Para compensarlo, los vecinos entregaron a la Iglesia un castañar de 44 castaños valorado en 6.000 reales, y desde entonces aquel paraje se llama La Lámpara.',
      'Por su término pasa la calzada romana de la Vía de la Plata: en 2001 se excavó su pavimento original, y aún se conserva el miliario CXXXIII.',
      'La calle Quemada recuerda el incendio de los franceses. Allí se enciende la hoguera de las fiestas del Cristo de la Piedad y de San Juan.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Puerto_de_Béjar']]
  },
  'Cespedosa de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Letrero_de_Cespedosa_de_Tormes.jpg
    foto: [
      'img/pueblo-cespedosa-de-tormes.jpg',
      'Entrada a Cespedosa de Tormes, con la torre del castillo al fondo. Foto: @ondasderuido · CC BY-SA 2.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Castillocespedosa.jpg
      [
        'galeria/cespedosa-de-tormes-2.jpg',
        'Torre del castillo de Cespedosa de Tormes. Foto: Richigomez · CC BY-SA 4.0 · Wikimedia Commons'
      ],
      // https://commons.wikimedia.org/wiki/File:Paisaje,_Cespedosa.jpg
      [
        'galeria/cespedosa-de-tormes-3.jpg',
        'Encinas en Cespedosa de Tormes. Foto: @ondasderuido · CC BY-SA 2.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'La repobló hacia el año 1100 Raimundo de Borgoña, yerno de Alfonso VI. En 1393 Enrique III dio su señorío a Gil González Dávila.',
      'Fue de la provincia de Ávila hasta 1833, y en lo eclesiástico siguió dependiendo de Ávila hasta 1959.',
      'En las fiestas de la Virgen del Carrascal, el 8 de septiembre, se baila la danza de palos.',
      '«Cepedosa», como se escribía antes, vendría de «cepa», otro nombre del brezo.',
      'Pleiteó con el concejo de Salvatierra por las lindes hasta bien entrado el siglo XV.',
      'En La Torrecilla quedan restos de un asentamiento del final del Imperio romano.'
    ],
    mon: {
      n: 'Iglesia de la Exaltación de la Santa Cruz',
      tipo: 'iglesia',
      epoca: 'Siglo XV',
      datos: [
        ['Construida', 'en mampostería y granito'],
        ['Torre', 'cuatro campanas, una unida al reloj']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cespedosa_de_Tormes']]
  },
  'Santiago de la Puebla': {
    // https://commons.wikimedia.org/wiki/File:Santiago_de_la_puebla_antigua.jpg
    foto: [
      'img/pueblo-santiago-de-la-puebla.jpg',
      'Portada de la iglesia de Santiago de la Puebla, en una foto antigua del «Catálogo monumental» de Gómez-Moreno. Foto: Manuel Gómez-Moreno · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'En su término han aparecido hachas y puntas de flecha de piedra pulimentada que podrían ser de hacia el 3000 antes de Cristo.',
      'En 1279 Alfonso X lo donó a su hija Beatriz, y en 1282 el infante Sancho lo vendió al concejo de Alba de Tormes. En 1304 los de Alba lo saquearon.',
      'Según la leyenda, su patrón, Santiago, había luchado en varias batallas contra los moros. Su fiesta es el 25 de julio, y la de San Jorge, el 23 de abril.',
      'A la entrada de la iglesia cuelga un cocodrilo. Se cuenta que lo trajo el señor de la villa y que los vecinos lo mataron.',
      'La capilla del Licenciado Toribio, del siglo XVI, tiene una reja de Juan Francés y un retablo atribuido a Diego Siloe y Felipe Bigarny.',
      'Queda el arranque de su puente medieval, por donde pasaba un ramal hacia Medina del Campo.'
    ],
    mon: {
      n: 'Iglesia de Santiago',
      tipo: 'iglesia',
      estilo: 'Gótico',
      datos: [
        ['Capilla del Licenciado Toribio', 'primer tercio del siglo XVI'],
        ['Retablo mayor', 'principios del siglo XVII']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Santiago_de_la_Puebla'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Galisancho: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Galisancho.jpg
    foto: [
      'img/pueblo-galisancho.jpg',
      'Ayuntamiento de Galisancho. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su primera fecha documentada es el 9 de junio de 1220, cuando aparece como «Galinsancho» en un intercambio de bienes entre el obispo de Salamanca y el cabildo de la catedral.',
      'Lo fundaron los repobladores leoneses con el nombre de «Galind Sancholo», en el cuarto de Cantalberque, tierra de Alba de Tormes.',
      'Sus pueblos de colonización, Santa Teresa y Santa Inés, duplicaron la población: en los años noventa llegó a 785 vecinos. Su patrón es San Fernando, el 30 de mayo.',
      'Del dolmen de La Ermita han salido más de 200 vasijas. Se usó desde cerca del año 3000 a. C. hasta bien entrado el segundo milenio.',
      'En el siglo XIII, Santa Teresa se llamaba Verzemuele y Cartala, Muno Cartala.'
    ],
    mon: {
      n: 'Dolmen de La Ermita',
      tipo: 'roca',
      epoca: 'Desde cerca del 3000 a. C.',
      datos: [['Tipo', 'sepulcro de corredor']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Galisancho'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Robleda: {
    // https://commons.wikimedia.org/wiki/File:Robleda_(Salamanca).jpg
    foto: ['img/pueblo-robleda.jpg', 'Vista de Robleda. Foto: Javi · CC BY-SA 2.0 · Wikimedia Commons'],
    cur: [
      'Es el único pueblo de la provincia con los nombres de las calles en dos lenguas: leonés y castellano.',
      'Cuando Fernando II de León creó la diócesis de Ciudad Rodrigo, en el siglo XII, se llamaba «Robreda».',
      'A mediados del siglo XIX, según Madoz, tenía 1.388 habitantes. Su escudo lleva cinco piñas verdes y cinco bellotas de oro.',
      'La ermita del «Santu Cristu» es de 1522, el año en que murió Nebrija.',
      'El habla de la zona es la palra de El Rebollar. En ella se rodó «Pastoris» (2026), de Pablo Moreno, la primera película hecha en palra.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Robleda_(Salamanca)'],
      [
        'La Gaceta de Salamanca (2/12/2025)',
        'https://www.lagacetadesalamanca.es/provincia/ermita-cristo-acogio-robleda-buscando-nebrija-20251202200418-ga.html'
      ],
      [
        'La Gaceta de Salamanca (17/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/primera-pelicula-rodada-habla-palra-preestreno-dia-20260717150042-nt.html'
      ]
    ]
  },
  Martiago: {
    // https://commons.wikimedia.org/wiki/File:Martiago,_plaza_Constitucional.jpg
    foto: ['img/pueblo-martiago.jpg', 'Plaza de Martiago. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Según el filólogo Antonio Llorente Maldonado, es el único nombre de lugar de la provincia que lleva con seguridad el sufijo celtorromano «-ago».',
      'En 1950, en unas obras de la iglesia, apareció una piedra votiva romana.',
      'En 1848, según Madoz, tenía 180 casas, 793 habitantes y tres molinos harineros.',
      'Más de cincuenta fachadas llevan una palabra del habla del pueblo, elegida por el vecino de la casa. «Sitial», por ejemplo, es un asiento sin respaldo para estar junto a la lumbre.',
      'En las fiestas del Cristo de los Remedios, en septiembre, los quintos levantan la cucaña, un pino pulido de 18 metros. Antes se trepaba hasta arriba para ganar un jamón.',
      'El Puente Gatos, de un solo arco sobre el río Burguillos, se cree medieval. En 2026 entró en la Lista Roja del Patrimonio.',
      'En el límite con Robledillo de Gata quedan restos de «El Fortín», una torre de vigilancia de pizarra que sirvió también en la guerra de la Independencia.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Martiago'],
      [
        'La Gaceta de Salamanca (14/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-salmantino-adorna-calles-palabras-tipicas-sitial-20260413100335-nt.html'
      ],
      [
        'La Gaceta de Salamanca (11/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/cucana-martiago-empire-state-comarca-20260911205504-ga.html'
      ],
      [
        'La Gaceta de Salamanca (24/3/2026)',
        'https://www.lagacetadesalamanca.es/provincia/puente-gatos-martiago-entra-lista-roja-patrimonio-20260324101530-nt.html'
      ],
      [
        'La Gaceta de Salamanca (6/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/fortin-martiago-entra-lista-roja-patrimonio-ante-20260805061500-nt.html'
      ]
    ]
  },
  Garcibuey: {
    // https://commons.wikimedia.org/wiki/File:Garcibuey.jpg
    foto: [
      'img/pueblo-garcibuey.jpg',
      'Vista de Garcibuey. Foto: Garcibuey · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Cuenta la leyenda que en las Peñas las Palomas hay escondidas dos palomas de oro del tesoro de Muza y Don Rodrigo, y que la Cueva la Mora comunica con el castillo de las Quilamas.',
      'En los años cuarenta los vecinos levantaron con su trabajo el estanque de la Palla, un depósito de riego de 3.000 m³. En los sesenta crearon la cooperativa San Andrés, que hizo y vendió vino durante 25 años.',
      'El 5 de febrero celebra las Águedas, y el 25 de abril va en romería por San Marcos a Cepeda.',
      'Por San Antón, el 17 de enero, se bendicen los animales a la puerta de la iglesia y se come el primer chorizo.',
      'Antes del agua corriente se iba a por ella a dos fuentes: el Pilar de abajo y el Pilar de arriba.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Garcibuey']]
  },
  'Cereceda de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Cerecedavista.jpg
    foto: [
      'img/pueblo-cereceda-de-la-sierra.jpg',
      'Vista de Cereceda de la Sierra. Foto: Calpisa · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Puente_Canter%C3%ADa_(Cereceda_de_la_Sierra).jpg
      [
        'galeria/cereceda-de-la-sierra-2.jpg',
        'Puente Cantería, en Cereceda de la Sierra. Foto: Gato cereceda · CC BY-SA 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'A sus vecinos los llaman «gatos»: puede venir del dicho «arreguñan las bardas» o de la Peña del Gato, junto a la entrada norte del pueblo.',
      'Su puente Cantería, de piedra y con dos pequeños ojos, puede ser romano o medieval.',
      'Tiene dos patrones, San Pablo, el 15 de enero, y San Marcos, el 25 de abril. En 1847 tenía 58 casas y 210 habitantes.',
      'En San Marcos la procesión da la vuelta a la iglesia y luego hay ofertorio, con tamborileros y bailes charros.',
      'En su frontón, de los años cincuenta, se juega también a la calva.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora del Rosario', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cereceda_de_la_Sierra']]
  },
  Juzbado: {
    // https://commons.wikimedia.org/wiki/File:Juzbado_wikipedia_1.jpg
    foto: [
      'img/pueblo-juzbado.jpg',
      'Juzbado desde Los Berrocales. Foto: Centro codel · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Un verraco vetón hallado en su término muestra que estaba habitado al menos desde el siglo V antes de Cristo.',
      'Lo fundó Ramiro II de León en el siglo X con el nombre de Iusvado, y en 1173 Fernando II se lo dio al obispo de Salamanca como señorío.',
      'Desde 1985 funciona aquí la fábrica de combustible nuclear de Enusa, que abastece centrales de España y de otros países.',
      'Ramiro II lo habría repoblado con gentes de Galicia, Asturias y el norte de León.'
    ],
    mon: {
      n: 'Museo de la Falla',
      tipo: 'museo',
      epoca: '2013',
      datos: [
        ['Explica', 'una falla de más de 160 km entre España y Portugal'],
        ['Está en', 'una antigua casa tradicional']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Juzbado']]
  },
  'Almenara de Tormes': {
    cur: [
      'En la cueva de La Mora han aparecido piedras talladas de hace unos 300.000 años.',
      'En 1167 Fernando II se lo dio al obispo de Salamanca. El 26 de agosto de 1315 Alfonso XI mandó derribar su castillo por los males que causaba a la comarca.',
      'Se llama «de Tormes» desde un real decreto del 2 de julio de 1916. En una pared de la iglesia hay agujeros que parecen de bala, de cuando la saquearon los franceses.',
      'Los capiteles de la iglesia conservan parte de su color: tres águilas de dos cabezas y Jesucristo entre San Pedro y San Pablo.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglo XII',
      estilo: 'Románico',
      datos: [
        ['Bien de Interés Cultural', '1993'],
        ['Lleva piedras', 'de la desaparecida iglesia de San Salvador']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Almenara_de_Tormes'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Palencia de Negrilla': {
    cur: [
      'Sus repobladores llegaron de la ciudad de Palencia. El apellido viene de los negrillos, los olmos, que casi desaparecieron con la enfermedad de los años setenta y ochenta.',
      'Según la leyenda, en una peste de la Edad Media los sanos se fueron a Palencia de Negrilla y los enfermos se quedaron en cuarentena en Negrilla de Palencia.',
      'Fue señorío de la catedral, dependiente del obispo de Salamanca.',
      'De la iglesia románica queda el muro norte, del siglo XII. La portada sur es una de las joyas del gótico hispanoflamenco de la provincia.'
    ],
    mon: {
      n: 'Iglesia de la Exaltación de la Santa Cruz',
      tipo: 'iglesia',
      datos: [
        ['Bien de Interés Cultural', 'desde 1969'],
        ['La llaman', 'una de las tres «catedrales» de La Armuña']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Palencia_de_Negrilla'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Villaverde de Guareña': {
    cur: [
      'En 1480 los Reyes Católicos libraron a sus vecinos de dar soldados y alojar tropas. El privilegio se firmó en Córdoba el 31 de julio de 1482 y se renovaba en cada reinado.',
      'Según la tradición, en el siglo XVI un campesino halló un Cristo enterrado en la alquería de Sordos: los bueyes de Gomecello no lo pudieron mover, pero las vacas flacas de Villaverde sí.',
      'Se llama «de Guareña» desde el 2 de julio de 1916, por un arroyo que va a dar al río Guareña.',
      'En la Edad Media se llamaba Speola.',
      'El privilegio de los Reyes Católicos se perdió con la Constitución, y Fernando VII lo renovó al volver el absolutismo.',
      'La portada sur de la iglesia recuerda a las de Rodrigo Gil de Hontañón.'
    ],
    mon: {
      n: 'Iglesia de San Cornelio y San Cipriano',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      estilo: 'Gótico y renacentista',
      datos: [
        ['Bien de Interés Cultural', '1993'],
        ['Tribuna', 'de 1601']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villaverde_de_Guareña'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Ahigal de los Aceiteros': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Ahigal_de_Aceiteros.jpg
    foto: [
      'img/pueblo-ahigal-de-los-aceiteros.jpg',
      'Ayuntamiento de Ahigal de los Aceiteros. Foto: Hovallef · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre vendría de «la Figal», la higuera: a finales del siglo XV todavía se llamaba Figal.',
      'Según contaban sus vecinos a Madoz, el primero que se asentó aquí fue un colmenero con su familia.',
      'El 5 de julio de 1851 el Tribunal Supremo lo libró, con otros pueblos vecinos, de pagar el noveno a los duques de Alba. Lo celebra el 11 de mayo con la fiesta de El Noveno.',
      'En el siglo XVIII su ayuntamiento era una panera, un almacén de grano.'
    ],
    mon: {
      n: 'Iglesia de Santa María Magdalena',
      tipo: 'iglesia',
      epoca: 'Siglo XVII',
      datos: [
        ['Retablo', 'barroco, de principios del XVIII'],
        ['Lo hizo', 'Felipe Cervera, alumno de Churriguera']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ahigal_de_los_Aceiteros']]
  },
  'Gallegos de Argañán': {
    // https://commons.wikimedia.org/wiki/File:Verraco_(Gallegos_de_Argañán)_en_el_Museo_de_Salamanca1.jpg
    foto: [
      'img/pueblo-gallegos-de-arganan.jpg',
      'Verraco vetón de Gallegos de Argañán, hoy en el Museo de Salamanca. Foto: A. Laguna · CC0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de la repoblación de Fernando II de León hacia 1157, con gentes traídas de Galicia.',
      'En un contrafuerte de la iglesia, a unos 2,5 metros de altura, hay una piedra romana con un voto a Júpiter: «Vitulo, hijo de Arreino, cumplió de buen grado el voto».',
      'El 5 de febrero, por las Águedas, es el día de las mujeres: las mayordomas del año anterior «echan» a las dos nuevas.',
      '«Argañán» podría venir de «argana», la raspa de la espiga, por lo bien que se da aquí el cereal.',
      'Por San Isidro se bendicen los campos en procesión.'
    ],
    mon: {
      n: 'Iglesia de Santiago Apóstol',
      tipo: 'iglesia',
      epoca: 'Hacia 1540',
      estilo: 'Gótico final y renacentista',
      datos: [['Aspecto', 'austero y fuerte, casi defensivo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Gallegos_de_Argañán']]
  },
  'Colmenar de Montemayor': {
    // https://commons.wikimedia.org/wiki/File:Casa_palaciega_en_Colmenar_de_Montemayor.jpg
    foto: [
      'img/pueblo-colmenar-de-montemayor.jpg',
      'Casa palaciega de Colmenar de Montemayor. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Colmenar_de_Montemayor,_vista.jpg
      [
        'galeria/colmenar-de-montemayor-2.jpg',
        'Vista de Colmenar de Montemayor. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Nació hacia 1227, cuando Alfonso IX creó el concejo de Montemayor del Río, del que le viene el apellido.',
      'Una placa de 2012 recuerda al maestro Melquiades Rodríguez Tocino, secuestrado y fusilado el 8 de agosto de 1936.',
      'El 14 de septiembre sacan en romería al Cristo de la Salud por las calles.',
      'Su nombre recordaría las muchas colmenas que hubo en los alrededores.',
      'Además de la iglesia tiene la ermita de Nuestra Señora de la Consolación.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglos XIII–XIV, reformada después',
      datos: [
        ['Alrededor', '«El Portal», cerrado por un muro de cantería'],
        ['Retablo', 'cubierto en origen de pan de oro']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Colmenar_de_Montemayor']]
  },
  Golpejas: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Golpejas.JPG
    foto: [
      'img/pueblo-golpejas.jpg',
      'Iglesia de Golpejas. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece en el fuero de Ledesma de 1161 como «Golpeyas de la Torre».',
      'Desde los años sesenta tuvo una mina de estaño de 80 hectáreas. Cerró en 1988 y dejó un lago de unas tres hectáreas en el que no viven peces ni insectos.',
      'Cuenta la leyenda que en la Peña de la Mora una bella mora bajaba cada mañana a peinarse al arroyo que pasa junto a una cueva. Su patrón es San Bartolomé, el 24 de agosto.',
      'Su iglesia es del siglo XVIII: se levantó cuando se hundió la románica.'
    ],
    mon: {
      n: 'Iglesia de San Nicolás de Bari',
      tipo: 'iglesia',
      epoca: 'Siglo XVIII',
      datos: [
        ['Conserva', 'dos columnas y una portada románicas'],
        ['Retablo', 'barroco']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Golpejas']]
  },
  'Saelices el Chico': {
    // https://commons.wikimedia.org/wiki/File:Saelices_el_Chico_03_by-dpc.jpg
    foto: [
      'img/pueblo-saelices-el-chico.jpg',
      'Puente medieval e iglesia de San Benito. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Bajo restos medievales apareció una villa romana del siglo IV, con un pasillo de suelo de mosaico.',
      'En 1169 Fernando II de León dio la aldea de «Sancti Felicis» a los monjes benedictinos de Santa Águeda, en Ciudad Rodrigo.',
      'Enusa sacó uranio de su mina desde 1974 hasta 2001.',
      'Se cuenta que la Peña de la Vieja, una piedra del arroyo, la tiró al agua una anciana y creció hasta dejarla cruzar.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Saelices_el_Chico']]
  },
  'Nava de Francia': {
    // https://commons.wikimedia.org/wiki/File:SDFNDF31.jpg
    foto: [
      'img/pueblo-nava-de-francia.jpg',
      'Ayuntamiento de Nava de Francia. Foto: Sotos · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Guarda un documento firmado por el rey en Ciudad Rodrigo el 19 de noviembre de 1213, escrito en bajo latín vulgar.',
      'El 13 de octubre de 1296, en Tordesillas, el monasterio que era su dueño renunció al lugar a cambio de 200 maravedíes que pagó Miranda.',
      'Cerca está el dolmen de La Morisca, con un túmulo circular de diez metros de diámetro. Sus fiestas son el 18 de agosto.',
      'El túmulo de La Morisca tiene solo medio metro de altura y pasó desapercibido hasta hace poco.'
    ],
    mon: {
      n: 'Dolmen de La Morisca',
      tipo: 'roca',
      epoca: 'Prehistoria',
      datos: [['Túmulo', 'diez metros de diámetro']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Nava_de_Francia']]
  },
  Villasbuenas: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Villasbuenas_al_atardecer.jpg
    foto: [
      'img/pueblo-villasbuenas.jpg',
      'Villasbuenas al atardecer. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Villabonos, y así aparece en un documento de la catedral de Salamanca de 1265.',
      'Se conserva una estela romana dedicada a Ciliborcae, una diosa prerromana de las fuentes cuyo nombre podría significar «portadora de salud».',
      'En 1788 se descubrieron en su término cuarzos citrinos de calidad de gema. En 1806 la marquesa de Zayas regaló a la reina María Luisa dos peinetas hechas con ellos.',
      'La mina de citrinos se explotó hasta 1907 y volvió a abrirse en 1940 con el nombre de Margarita, hasta los años sesenta.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villasbuenas']]
  },
  Sorihuela: {
    // https://commons.wikimedia.org/wiki/File:Panorama_Sorihuela.jpg
    foto: [
      'img/pueblo-sorihuela.jpg',
      'Vista de Sorihuela. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre podría significar «Soria pequeña», por los repobladores que llegaron en la segunda mitad del siglo XII.',
      'Sus hombres lucharon en las Navas de Tolosa, en las mesnadas del obispo de Plasencia junto a Alfonso VIII.',
      'Fue castellana, de la Tierra de Béjar, hasta que en 1425 perdió el voto en Cortes y pasó al Reino de León.',
      'Su fiesta mayor es el Cristo de Valvanera, el 14 de septiembre. El pico de los Concejiles, en su término, llega a 1358 metros.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sorihuela']]
  },
  Agallas: {
    // https://commons.wikimedia.org/wiki/File:Agallas_01.jpg
    foto: [
      'img/pueblo-agallas.jpg',
      'Vista general de Agallas. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El Ídolo de Agallas, de la Edad del Bronce, es una figura humana tallada en pizarra de más de un metro de alto.',
      'En 1985 apareció un ara romana del siglo I con una dedicatoria en latín.',
      'Una piedra del pueblo lleva tallada la fecha de 1612 y una cruz que parece de la Orden de Santiago, aunque Agallas nunca fue de esa orden.',
      'En mayo de 2010 el pleno del ayuntamiento pidió pasar a Extremadura y dejar Castilla y León.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Agallas']]
  },
  Bermellar: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Bermellar.jpg
    foto: [
      'img/pueblo-bermellar.jpg',
      'Ayuntamiento de Bermellar. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Sobre el río Huebra está el castro de Saldañuela, una fortaleza de la Edad del Hierro.',
      'En el siglo XII Fernando II de León lo puso en manos de la Orden del Temple. Cuando el papa disolvió la orden, en 1311, pasó al obispo de Ciudad Rodrigo.',
      'Su término está dentro del parque natural de Arribes del Duero, con cigüeña negra, alimoche y águila perdicera.',
      'Hay dos teorías sobre su nombre: el color bermellón de la tierra o los membrillos, «marmiellos» en leonés.'
    ],
    mon: {
      n: 'Castro de Saldañuela',
      tipo: 'roca',
      epoca: 'Prerromano',
      datos: [['Situación', 'sobre el río Huebra']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Bermellar']]
  },
  'Cerezal de Peñahorcada': {
    // https://commons.wikimedia.org/wiki/File:Cerezal_de_Peñahorcada.jpg
    foto: [
      'img/pueblo-cerezal-de-penahorcada.jpg',
      'Casas de Cerezal de Peñahorcada. Foto: Vanbasten 23 · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Su apellido viene de dos peñascos casi inaccesibles que forman una «horcada». El teso de Peñahorcada mide 836 metros.',
      'Fue de la Orden de Santiago desde el siglo XII hasta 1873, cuando pasó a la diócesis de Ciudad Rodrigo.',
      'Madoz contaba en 1847 un pueblo partido en dos barrios por un arroyo que se cruzaba por cinco puentecillos de piedra.',
      'Su fiesta es San Marcos, el 25 de abril.'
    ],
    mon: {
      n: 'Iglesia de San Marcos',
      tipo: 'iglesia',
      epoca: 'Origen gótico',
      estilo: 'De influencia neoclásica',
      datos: [
        ['Conserva', 'el arco gótico de la portada'],
        ['Retablo', 'siglo XVIII'],
        ['Cruz repujada', 'siglo XVI']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cerezal_de_Pe%C3%B1ahorcada']]
  },
  Gajates: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Gajates.jpg
    foto: [
      'img/pueblo-gajates.jpg',
      'Ayuntamiento de Gajates. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se fundó con la repoblación de Ramiro II de León, en el siglo X. En el XIII se escribía «Gayates».',
      'En 1196 su pedanía, Galleguillos, entonces «Galegos de Alfaraz», fue saqueada por tropas castellanas: la frontera estaba muy cerca.',
      'Quedan restos de El Palacio, un palacio fortaleza del siglo XII.',
      'Galleguillos tiene una pequeña iglesia románico-mudéjar de finales del siglo XII, con una rareza: una sola nave lateral.',
      'El palacio se habría construido para descanso de Alfonso VI de León.'
    ],
    mon: {
      n: 'Iglesia del Salvador',
      tipo: 'iglesia',
      epoca: 'Siglo XIII',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Ábside', 'siete paños entre ocho bandas'],
        ['Dentro', 'la tumba renacentista de Pedro Aponte (siglo XVI)']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Gajates'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Rágama: {
    // https://commons.wikimedia.org/wiki/File:20210907_105303_Rágama.jpg
    foto: [
      'img/pueblo-ragama.jpg',
      'Iglesia y casas de ladrillo de Rágama. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue de la Comunidad de Villa y Tierra de Arévalo desde la repoblación de los siglos XI y XII hasta 1833, cuando pasó a Salamanca.',
      'Aquí nació en 1464 Francisco de Carvajal, conquistador en México y Perú al que llamaron «el demonio de los Andes». Murió ejecutado en 1548.',
      'A la salida hacia Peñaranda está El Humilladero: una cruz de granito con el Cristo delante y la Virgen detrás, bajo un pórtico de cuatro pilares.',
      'Alrededor de la iglesia queda un conjunto de casas mudéjares tradicionales de dos plantas.',
      'La iglesia guarda un artesonado de colores.'
    ],
    mon: {
      n: 'Iglesia del Salvador',
      tipo: 'iglesia',
      estilo: 'Románico-mudéjar',
      datos: [['Dentro', 'un artesonado policromado']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/R%C3%A1gama'],
      ['Wikipedia: Francisco de Carvajal', 'https://es.wikipedia.org/wiki/Francisco_de_Carvajal']
    ]
  },
  Retortillo: {
    // https://commons.wikimedia.org/wiki/File:Vista_de_Retortillo_(Salamanca).jpg
    foto: ['img/pueblo-retortillo.jpg', 'Vista de Retortillo. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Su balneario aprovecha un manantial que brota en el mismo lecho del río Yeltes a 48,5 °C, con unos 212 litros por minuto. Sus aguas se declararon de utilidad pública el 14 de julio de 1905.',
      'Los romanos ya lo usaban: se halló un ara dedicada a las aguas del Yeltes, «Aquis Eletesibus».',
      'En 1561 Felipe II dejó a Juan Solís levantar una casa fuerte. En 1840 se usaron sus piedras para el frontón y la torre del reloj.',
      'La honda de su escudo recuerda a los guerrilleros de don Julián Sánchez, «el Charro», en la guerra de la Independencia.'
    ],
    mon: {
      n: 'Puente sobre el Yeltes',
      tipo: 'puente',
      epoca: 'Considerado romano',
      datos: [['Un solo arco', 'apoyado en dos rocas del cauce']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Retortillo_(Salamanca)']]
  },
  'Sancti-Spíritus': {
    // https://commons.wikimedia.org/wiki/File:Sancti-Spiritus_02_by-dpc.jpg
    foto: [
      'img/pueblo-sancti-spiritus.jpg',
      'Entrada a Sancti-Spíritus. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Con 141,90 km² es el tercer municipio más grande de la provincia.',
      'El abrigo de Camaces, un asentamiento neolítico, es bien de interés cultural desde 1983.',
      'Al retirarse en la guerra de la Independencia, los franceses quemaron el pueblo, con la iglesia y el ayuntamiento y sus archivos.',
      'Su escudo es una paloma de plata en vuelo sobre azul. La fiesta mayor es la infraoctava del Corpus.'
    ],
    mon: {
      n: 'Iglesia Vieja',
      tipo: 'iglesia',
      epoca: 'Hacia 1475',
      datos: [
        ['Planta', 'de salón'],
        ['Hallazgo', 'un arco de herradura, al restaurarla en los años 2000']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sancti-Sp%C3%ADritus_(Salamanca)']]
  },
  'Martín de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Martín_de_Yeltes-Récolte_du_blé-1967_08_07.jpg
    foto: [
      'img/pueblo-martin-de-yeltes.jpg',
      'Trilla en las eras de Martín de Yeltes en 1967. Foto: Daniel Villafruela · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamó Martín del Río hasta 1910, cuando tomó el nombre del río Yeltes. Un real decreto de 1916 lo confirmó.',
      'En el siglo XIX era lugar de paso de pastores, carruajes y caballerías que subían de Extremadura a León, con posadas y ventorros.',
      'En 1902 absorbió el término de Campocerrado, que en 1900 tenía 162 vecinos, tras un desahucio que hizo la Guardia Civil.',
      'Sus fiestas son San Antonio, el 13 de junio, y San Martín, el 11 de noviembre.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Mart%C3%ADn_de_Yeltes']]
  },
  Villasrubias: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Villasrubias.jpg
    foto: [
      'img/pueblo-villasrubias.jpg',
      'Casa consistorial de Villasrubias. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1191 Alfonso IX de León lo donó a la Orden de Santiago.',
      'Su torre de las campanas era en 1700 una torre de defensa que también servía de horca. Los arcos se le añadieron hacia 1945.',
      'En la dehesa de Jaque hay una piedra con doce eslabones de cadena grabados: de ahí la leyenda del «tesoro de Jaque».',
      'La víspera de San Ceferino, su patrón, el 26 de agosto, se planta en la plaza el mejor pino del pinar. En Carnaval los quintos matan el gallo.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villasrubias']]
  },
  'Frades de la Sierra': {
    cur: [
      'Aquí nació en 1870 el poeta José María Gabriel y Galán. Su casa natal se puede visitar.',
      'Alfonso X le dio franquicias y título de lealtad porque sus hijos le ayudaron a conquistar el reino de Murcia.',
      'Hasta el 2 de julio de 1916 se llamaba solo Frades.',
      'Madoz contaba en 1847 lobos abundantes en la sierra y telares que tejían sayal, una tela basta.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Frades_de_la_Sierra']]
  },
  'Santibáñez de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Panoramicasantibanezsierra.jpg
    foto: [
      'img/pueblo-santibanez-de-la-sierra.jpg',
      'Vista de Santibáñez de la Sierra. Foto: P nx · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Una inscripción de la antigua ermita de San Juan recuerda su fundación en el año 583.',
      'Por aquí pasaba una calzada romana que se partía en dos: hacia Coria y hacia las minas de oro de Las Cavenes, en El Cabaco.',
      'Las fiestas de San Agustín van del 26 al 29 de agosto, y el 29 es el Día del Toro. El 1 de noviembre se hace la Calbochada, con castañas asadas.',
      'Santibáñez viene de «Sanctus Joannis», San Juan, por la ermita de la que solo quedan los cimientos en el monte.',
      'El pueblo se asienta sobre un antiguo castro vetón.'
    ],
    mon: {
      n: 'Puente romano de Puentes de Alagón',
      tipo: 'puente',
      epoca: 'Siglo I a. C.',
      datos: [
        ['Sobre', 'el río Alagón'],
        ['Es', 'uno de los más antiguos de la Península']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Santib%C3%A1%C3%B1ez_de_la_Sierra']]
  },
  Topas: {
    cur: [
      'El 12 de abril de 1136 Alfonso VII donó «Thopas» al obispado de Salamanca.',
      'Felipe II la vendió en 1583 a Nicolás de Grimaldo, y el 8 de noviembre de 1586 el concejo compró su propia villa por 3000 ducados.',
      'En el castillo se alojó Fernando el Católico en 1475, camino de la batalla de Toro. Se llama «del Buen Amor» por el obispo Alonso de Fonseca y su amante, Teresa de las Cuevas, que vivían juntos en él.',
      'Su fiesta es San Antonio de Padua, el 13 de junio.'
    ],
    mon: {
      n: 'Castillo del Buen Amor',
      tipo: 'torre',
      epoca: 'Siglo XV',
      estilo: 'Castillo reformado como palacio renacentista',
      datos: [
        ['Monumento', 'desde 1931'],
        ['Hoy', 'hotel, desde 2003']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Topas'],
      ['Wikipedia: Castillo del Buen Amor', 'https://es.wikipedia.org/wiki/Castillo_del_Buen_Amor']
    ]
  },
  'La Zarza de Pumareda': {
    // https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_Baile_de_la_rosca_-_Zarza_de_Pomareda_(Salamanca).jpg
    foto: [
      'img/pueblo-la-zarza-de-pumareda.jpg',
      'Baile de la rosca en La Zarza de Pumareda, en una lámina antigua. Foto: Fundación Joaquín Díaz · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Antes se llamaba «Sarça de Conosapo». El «Pumareda» podría venir de un reparto de tierras del siglo XV con un licenciado de ese apellido.',
      'Entre los siglos XVI y XVIII fue anejo de Aldeadávila, y hasta el XIX dependió del conde de Ledesma.',
      'Su torreón del reloj es de 1921.',
      '«Pumareda» es, en leonés, un campo de manzanos.'
    ],
    mon: {
      n: 'Puente de Santo Domingo',
      tipo: 'puente',
      epoca: 'Siglos XVII–XVIII',
      datos: [['También', 'puente Robledo o puente Grande']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Zarza_de_Pumareda']]
  },
  'Encinasola de los Comendadores': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Picones.JPG
    foto: [
      'img/pueblo-encinasola-de-los-comendadores.jpg',
      'Iglesia de Picones, pedanía de Encinasola. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En su pedanía de Picones está el castro del Picón de la Mora, de la Segunda Edad del Hierro.',
      'En el siglo XIII se escribía «Erzinasola». En 1185 se cerró el pleito con Zamora y pasó para siempre a la diócesis de Salamanca.',
      'En 1901, 104 vecinos compraron todo el término a los señores de Guadramiro por 475 000 pesetas.',
      'Tiene el nombre de municipio más largo de la provincia: 30 caracteres, contando los espacios.'
    ],
    mon: { n: 'Castro del Picón de la Mora', tipo: 'roca', epoca: 'Segunda Edad del Hierro' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Encinasola_de_los_Comendadores'],
      [
        'La Gaceta de Salamanca (21/5/2024)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-nombre-largo-provincia-salamanca-20240521170048-nt.html'
      ]
    ]
  },
  'Zorita de la Frontera': {
    // https://commons.wikimedia.org/wiki/File:Zorita_de_la_Frontera_02.jpg
    foto: [
      'img/pueblo-zorita-de-la-frontera.jpg',
      'Torre de la iglesia de Zorita de la Frontera. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su apellido viene de los siglos XII y XIII, cuando estaba en la frontera entre León y Castilla. «Zorita» podría venir del árabe y significar «paloma azul».',
      'En la Edad Media se escribía «Çurita», y en un mapa de 1700 aparece como «Corita».',
      'Su escudo, aprobado en 2008, lleva un león rojo y un pino de oro arrancado.',
      'La torre escalonada de su iglesia es del siglo XVI, con reformas de 1762, y se rehabilitó en 2026.',
      'Su ermita mudéjar tiene unos 500 años. En noviembre de 2024 se le cayó parte del techo.',
      'En la Casa de la Libertad, abierta en 2022, el artista Jaime del Val hace arte e investigación y organiza jornadas de puertas abiertas.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Siglos XV–XVI',
      datos: [
        ['Nave central', 'artesonado mudéjar del siglo XV'],
        ['A los pies', 'tribuna plateresca de madera'],
        ['Retablo mayor', 'churrigueresco']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Zorita_de_la_Frontera'],
      [
        'La Gaceta de Salamanca (10/9/2026)',
        'https://www.lagacetadesalamanca.es/tu-gaceta/ecos/zorita-frontera-bonito-20260910094151-nt.html'
      ],
      [
        'Salamanca24horas (25/11/2024)',
        'https://www.salamanca24horas.com/provincia/penaranda-las-villas/cae-techo-ermita-zorita-frontera'
      ],
      [
        'La Gaceta de Salamanca (25/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/casa-libertad-acoge-proyectos-internacionales-vanguardia-cultural-20260925085443-nt.html'
      ]
    ]
  },
  Montejo: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Apóstol_en_Montejo_(Salamanca).jpg
    foto: [
      'img/pueblo-montejo.jpg',
      'Iglesia de San Pedro Apóstol. Foto: Miguel Gallego Angulo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Lo atraviesa el embalse de Santa Teresa, que recoge las aguas del Tormes.',
      'Aquí nacieron los hermanos Rodríguez Laso: Simón fue rector del Colegio de España en Bolonia desde 1788 hasta su muerte en 1821.',
      'La fuente de los hermanos Rodríguez Laso, «el caño», es de 1799.',
      'Celebra San Blas el 3 de febrero y San Antonio el 13 de junio.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Montejo_(Salamanca)']]
  },
  Gomecello: {
    cur: [
      'Su nombre viene de Gómez Tello, a quien los reyes de León encargaron repoblar la zona. En el siglo XIII se escribía «Gomeçello».',
      'Su estación de tren abrió en 1877 con la línea de Salamanca a Medina del Campo.',
      'Desde 2007 trata aquí los residuos de toda la provincia. Sus dos silos de cereal se ven a muchos kilómetros.',
      'Sus fiestas son el penúltimo fin de semana de agosto, por la Virgen de la Esperanza.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Gomecello']]
  },
  Espeja: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Lino_Espeja.jpg
    foto: [
      'img/pueblo-espeja.jpg',
      'Iglesia de San Lino, en Espeja. Foto: Tuispi · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Espeja_-_Memorial_to_Maj-Gal_Henry_MacKinnon.jpg
      [
        'galeria/espeja-2.jpg',
        'Recuerdo del general Mackinnon, junto a la iglesia de Espeja. Foto: Alta Falisa · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Aparece por primera vez en 1376, en un documento del archivo de Ciudad Rodrigo.',
      'En 1626 se vendió como villa de señorío, y en 1685 el hijo del comprador fue nombrado marqués de Espeja.',
      'En 1812 murió aquí luchando contra los franceses el general británico Henry Mackinnon, y lo enterraron con honores en la plaza de la iglesia.',
      'Su patrón es San Lino, el 23 de septiembre. El escudo lleva tres columnas de oro, la del medio caída.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Espeja']]
  },
  'Paradinas de San Juan': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_(Paradinas_de_San_Juan,_Salamanca).jpg
    foto: [
      'img/pueblo-paradinas-de-san-juan.jpg',
      'Iglesia de San Pedro, en Paradinas de San Juan. Foto: jm · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Se documenta en 1113, cuando la reina Urraca la donó a la Orden de San Juan, de la que toma el apellido.',
      'En 1183 se trataron aquí las paces entre Fernando II de León y Alfonso VIII de Castilla. En 1197 los castellanos tomaron la villa y su castillo.',
      'Aquí nació en 1395 Alonso de Paradinas, obispo de Ciudad Rodrigo y copista del Libro de buen amor: su copia está en la Universidad de Salamanca.',
      'Su romería del Hinojal es el último fin de semana de agosto; el pozo del agua milagrosa de la ermita se tenía por bueno contra las viruelas.'
    ],
    mon: {
      n: 'Iglesia de San Pedro Apóstol',
      tipo: 'iglesia',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Naves', 'tres'],
        ['Portada', 'de piedra, con dos arquivoltas']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Paradinas_de_San_Juan']]
  },
  Puertas: {
    // https://commons.wikimedia.org/wiki/File:La_Puente.jpg
    foto: ['img/pueblo-puertas.jpg', 'La puente vieja de Puertas. Foto: Nodras · CC0 · Wikimedia Commons'],
    cur: [
      'En 1265 se llamaba Sancta María de Cabeça de Porcas.',
      'El 13 de mayo de 1597 se juzgó a su cura, Gonzalo Pérez, por decir misa demasiado temprano y jugar a la pelota en las calles. Lo amonestaron y pagó las costas.',
      'Vive de las vacas moruchas y charolesas, y en 2025 tenía 66 vecinos.'
    ],
    mon: {
      n: 'Iglesia de Santa Marina',
      tipo: 'iglesia',
      epoca: 'Siglos XVI–XVII',
      datos: [
        ['Hecha', 'quizá con sillares de un templo románico'],
        ['Espadaña', 'maciza, de dos vanos']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Puertas_(Salamanca)']]
  },
  'Guijo de Ávila': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Guijo_de_Ávila.jpg
    foto: [
      'img/pueblo-guijo-de-avila.jpg',
      'Ayuntamiento de Guijo de Ávila. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su apellido viene de Ávila: tras la repoblación del siglo XII quedó ligado a esa tierra.',
      'En el siglo XV, cuando la Tierra de Béjar pasó a León, quedó como el pedazo de Castilla más al oeste, rodeado de tierras leonesas por tres de sus cuatro lados.',
      'Tiene un aula de energías renovables con su propia estación meteorológica.',
      'La víspera de San Antonio, el 12 de junio, se encendía la «velá», una hoguera. En 2026 volvió, pero con velas en la plaza, por el riesgo de incendios.',
      'Su historia está contada en «Guijo de Ávila en el pasado», un libro de la Diputación que explica cómo se separó del señorío del obispo en Bonilla.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Guijo_de_%C3%81vila'],
      [
        'La Gaceta de Salamanca (9/6/2026)',
        'https://www.lagacetadesalamanca.es/provincia/vela-san-antonio-adaptada-nuevos-tiempos-20260609192647-nt.html'
      ],
      [
        'Salamanca24horas (22/7/2021)',
        'https://www.salamanca24horas.com/provincia/historia-memoria-guijo-avila-vistahermosa'
      ]
    ]
  },
  'Valverde de Valdelacasa': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_Santiago_El_Mayor_en_Valverde_de_Valdelacasa_lateral.jpg
    foto: [
      'img/pueblo-valverde-de-valdelacasa.jpg',
      'Iglesia de Santiago el Mayor. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue pueblo de frontera: el límite entre León y Castilla iba por la Vía de la Plata.',
      'En 1209 entró en la Comunidad de Villa y Tierra de Béjar, y en 1396 pasó con ella a los Zúñiga.',
      'Tiene un monumento al peregrino, por el Camino de Santiago de la Vía de la Plata.',
      'En la Bendita Cruz de Mayo se sale en procesión con cruces adornadas con flores. Desde el mirador del valle del Sangusín se bendicen los cuatro puntos cardinales.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valverde_de_Valdelacasa'],
      [
        'La Gaceta de Salamanca (4/5/2025)',
        'https://www.lagacetadesalamanca.es/provincia/valverde-valdelacasa-cumple-tradicion-celebra-bendita-cruz-20250504210859-ga.html'
      ]
    ]
  },
  'Mancera de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Mancera_de_Abajo.jpg
    foto: [
      'img/pueblo-mancera-de-abajo.jpg',
      'Vista de Mancera de Abajo. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue villa del señorío del marqués de Malpica y la cabeza de las siete villas que lo formaban.',
      'Madoz contaba en 1848 un palacio del marqués ya inhabitable y las ruinas de un convento de los Mínimos.',
      'Hasta el siglo XV fue de la Tierra de Ávila; después pasó a la jurisdicción de Salamanca.',
      'Madoz contaba 75 casas, con la escuela en los altos del ayuntamiento y la cárcel, la panera y la carnicería en los bajos.'
    ],
    mon: {
      n: 'Palacio de los Marqueses de Mancera',
      tipo: 'palacio',
      datos: [['Señorío', 'del marqués de Malpica']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Mancera_de_Abajo']]
  },
  'Villar de Ciervo': {
    // https://commons.wikimedia.org/wiki/File:Villar_de_Ciervo_06_by-dpc.jpg
    foto: [
      'img/pueblo-villar-de-ciervo.jpg',
      'Ayuntamiento de Villar de Ciervo. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre podría venir de los muchos ciervos que había cuando se fundó, entre los siglos XII y XIII.',
      'A mediados del siglo XIX tenía 957 vecinos y 240 casas, según Madoz.',
      'Su patrón es San Agustín, con fiesta el 28 de agosto.',
      'Ha apostado por el almendro ecológico: en 2022 acogió unas jornadas técnicas para llevar este cultivo a la Raya.'
    ],
    mon: { n: 'Iglesia de San Agustín', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_Ciervo'],
      [
        'Salamanca24horas (20/5/2022)',
        'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/almendro-debate-villar-ciervo-sabado'
      ]
    ]
  },
  Larrodrigo: {
    // https://commons.wikimedia.org/wiki/File:Larrodrigo_02.jpg
    foto: [
      'img/pueblo-larrodrigo.jpg',
      'Vista de Larrodrigo. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Pela Rodrigo, en el XV Felarrodrigo y en el censo de 1842 La Rodrigo.',
      'Por él pasaba la calzada de Alba de Tormes a Valladolid.',
      'Su escudo junta un verraco, una encina y una cruz de la Orden de San Juan.',
      'En la plaza hay un verraco vetón de granito, probablemente del siglo VI antes de Cristo.'
    ],
    mon: { n: 'Verraco de Larrodrigo', tipo: 'roca', epoca: 'Probablemente del siglo VI antes de Cristo' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Larrodrigo'],
      [
        'La Gaceta de Salamanca (15/11/2026)',
        'https://www.lagacetadesalamanca.es/tu-gaceta/ecos/la-gaceta-larrodrigo-bonito-20261115103958-nt.html'
      ]
    ]
  },
  'Tarazona de Guareña': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Tarazona_de_Guareña.jpg
    foto: [
      'img/pueblo-tarazona-de-guarena.jpg',
      'Ayuntamiento de Tarazona de Guareña. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se escribía «Taraçona»: quizá la poblaron gentes de Tarazona, en Aragón.',
      'Tomó el apellido del río Guareña el 2 de julio de 1916.',
      'Por San Miguel, el 29 de septiembre, hay encierros por el campo, con jinetes que llevan los toros hasta la plaza, y peñas que invitan a los forasteros.',
      'Las peñas abren las fiestas de San Miguel. En 2026 la Resacoxis cumplió veinte años.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Tarazona_de_Guare%C3%B1a'],
      [
        'La Gaceta de Salamanca (26/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/anos-recuerdos-estrenan-fiestas-san-miguel-tarazona-20260926074343-ga.html'
      ]
    ]
  },
  Huerta: {
    // https://commons.wikimedia.org/wiki/File:Huerta,_vista_población.jpg
    foto: [
      'img/pueblo-huerta.jpg',
      'Huerta desde la carretera de Babilafuente. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre aparece hacia 1163, en el testamento de don Vela, canónigo de la catedral de Salamanca.',
      'Pedro Maldonado Pimentel, nieto del dueño de la heredad de Huerta, fue ejecutado en 1522 por luchar con los comuneros.',
      'En el siglo XVI vivió de sus aceñas, molinos de harina del Tormes; la Aceña de Huerta sigue en pie. La riada de San Policarpo, en 1626, la destruyó casi por completo.',
      'Su calle de los Mesones recuerda las posadas del camino de Salamanca a Madrid. Su patrón es San Bartolomé, el 24 de agosto.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Huerta_(Salamanca)']]
  },
  'Monterrubio de Armuña': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Monterrubio_de_Armu%C3%B1a.jpg
    foto: [
      'img/pueblo-monterrubio-de-armuna.jpg',
      'Ayuntamiento de Monterrubio de Armuña. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Monte Ruvio. El «de Armuña» se le añadió para no confundirlo con otros Monterrubio, como el de la Sierra.',
      'Por su cercanía a Salamanca, su población se ha multiplicado por diez desde 1991. En 1848 Madoz le contaba 126 vecinos y unas 48 casas.',
      'Además de la iglesia de San Miguel, tiene la ermita de Nuestra Señora del Viso.',
      'A la ermita del Viso la llaman «el balcón de La Armuña»: en días claros se ve hasta la sierra de Candelario. Su Virgen es la patrona de toda la comarca.',
      'La Panera, un edificio de 1900, se está rehabilitando como espacio cultural.'
    ],
    mon: { n: 'Iglesia de San Miguel', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Monterrubio_de_Armu%C3%B1a'],
      [
        'La Gaceta de Salamanca (9/10/2026)',
        'https://www.lagacetadesalamanca.es/provincia/monterrubio-pueblo-mirar-arriba-escenario-20261009140700-nt.html'
      ],
      [
        'Salamanca24horas (18/3/2025)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/ermita-viso-monterrubio-armuna-amanece'
      ],
      [
        'La Gaceta de Salamanca (25/10/2026)',
        'https://www.lagacetadesalamanca.es/provincia/arranca-transformacion-panera-monterrubio-tras-veintiun-anos-20261025190221-nt.html'
      ]
    ]
  },
  'Calvarrasa de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Calvarrasa_de_Abajo,_Ayuntamiento.jpg
    foto: [
      'img/pueblo-calvarrasa-de-abajo.jpg',
      'Ayuntamiento de Calvarrasa de Abajo. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Calvarrasa Danaya.',
      'El 7 de junio de 2012 inauguró, detrás de la iglesia, una plaza dedicada al programa de televisión «Sálvame».',
      'Su término reúne los núcleos de Amatos, El Salinar, Los Arenales y Valdecarretas, y el despoblado de La Cabezuela.',
      'En agosto las peñas desfilan por las calles, a cuál más original. En 2026 fue el desfile número XXI.',
      'Su campo de fútbol lleva el nombre de Vicente del Bosque.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      epoca: 'Finales del siglo XVI o principios del XVII',
      estilo: 'Románico',
      datos: [['Núcleos', 'Amatos, El Salinar, Los Arenales y Valdecarretas']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Calvarrasa_de_Abajo'],
      [
        'La Gaceta de Salamanca (6/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/originalidad-color-diversion-calvarrasa-abajo-20260806222124-ga.html'
      ],
      [
        'La Gaceta de Salamanca (7/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/habilidad-risas-calvarrasa-abajo-20260807225238-ga.html'
      ]
    ]
  },
  Aldealengua: {
    // https://commons.wikimedia.org/wiki/File:Aldealengua,_Ayuntamiento.jpg
    foto: [
      'img/pueblo-aldealengua.jpg',
      'Ayuntamiento de Aldealengua. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Aldealuenga, que en leonés vendría a ser «aldea lejana» o «aldea larga». Perteneció al cuarto de Villoria.',
      'El Tormes le sirve de límite, y en sus orillas se rema y se nada.',
      'Preparaba salas para los peregrinos, que salían del pueblo por el llamado Camino de Santiaguillo. Sus fiestas son San Juan, el 23 y el 24 de junio.',
      'El último domingo de mayo es la romería de la Virgen de Pedrarias. La organizan las mujeres, que adornan la carroza y visten a la Virgen.'
    ],
    mon: {
      n: 'Iglesia de Santiago Apóstol',
      tipo: 'iglesia',
      epoca: 'Terminada hacia el siglo XV, sobre una iglesia de los siglos XII y XIII',
      estilo: 'Románico-mudéjar',
      datos: [['Fiestas', 'San Juan, 23 y 24 de junio']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldealengua'],
      [
        'La Gaceta de Salamanca (31/5/2026)',
        'https://www.lagacetadesalamanca.es/provincia/localidad-mantiene-viva-romeria-virgen-pedrarias-gracias-20260531165436-nt.html'
      ]
    ]
  },
  Villoruela: {
    // https://commons.wikimedia.org/wiki/File:Villoruela,_Convento_Monasterio_de_Santa_Maria_La_Alta.jpg
    foto: [
      'img/pueblo-villoruela.jpg',
      'Monasterio de Santa María la Alta. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fernando II de León la donó en 1184 a la Orden de Santiago. El primer documento que la nombra, de 1201, la llama Villoriola.',
      'Se decía que aquí había nacido Felipe II, porque en la parroquia apareció un registro de su bautismo de 1527. Hoy se sabe que nació en Valladolid.',
      'Vive del campo y del mimbre, que se trabaja de forma artesana.',
      'Su fiesta del Cristo de la Esperanza, el 29 de mayo, es una fiesta de voto que nació tras las granizadas de 1799.',
      'En 1510 Catalina de Anaya fundó el monasterio de trinitarias de Santa María la Alta. La borrasca Filomena dañó el edificio en 2021 y las monjas tuvieron que irse a El Toboso.'
    ],
    mon: {
      n: 'Monasterio de Santa María la Alta',
      tipo: 'iglesia',
      epoca: 'Fundado en 1510; el edificio es del siglo XVII',
      estilo: 'Convento de trinitarias de clausura',
      datos: [['Incendio', '26 de enero de 1956']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villoruela']]
  },
  'Galindo y Perahuy': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Galindo_y_Perahuy.jpg
    foto: [
      'img/pueblo-galindo-y-perahuy.jpg',
      'Ayuntamiento de Galindo y Perahuy. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tiene al menos cuatro monumentos megalíticos, dos dólmenes y dos cámaras, de entre el 3000 y el 1500 antes de Cristo: una de las mayores concentraciones del Campo Charro.',
      'Entre 1976 y 1981 estuvo unido al municipio de Barbadillo.',
      'Por Santa Lucía, la noche del 12 de diciembre, los vecinos rodean una hoguera. Y el martes de Carnaval el Ayuntamiento invita a longaniza, queso y escabeche.',
      'Su campo de fútbol lleva el nombre de la santa salmantina Bonifacia Rodríguez Castro.'
    ],
    mon: {
      n: 'Iglesia de Santo Tomás Apóstol',
      tipo: 'iglesia',
      epoca: '1835',
      estilo: 'Con pila bautismal románica',
      datos: [['Pila', 'traída del antiguo convento de Santo Tomé']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Galindo_y_Perahuy']]
  },
  'Encinas de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Encinas_de_Abajo,_Iglesia_de_Santo_Domingo_de_Guzm%C3%A1n.jpg
    foto: [
      'img/pueblo-encinas-de-abajo.jpg',
      'Iglesia de Santo Domingo de Guzmán. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Orzinas y pertenecía al cuarto de Villoria.',
      'Cilloruelo, que forma parte del municipio, ya existía en el siglo XIII con el nombre de Celleruelo.',
      'Su patrón es Santo Domingo, el 8 de agosto.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Encinas_de_Abajo']]
  },
  'Matilla de los Caños del Río': {
    // https://commons.wikimedia.org/wiki/File:091003_1317_6594_ViL_-_Matilla_de_los_Ca%C3%B1os_del_R%C3%ADo_-_Desde_Teso_Pelado_-T91.jpg
    foto: [
      'img/pueblo-matilla-de-los-canos-del-rio.jpg',
      'Matilla desde el Teso Pelado. Foto: Juan Pablo Zumel Arranz · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Fernando el Católico mandó destruir su castillo en 1505. En el Teso del Castillo quedan tramos de muralla y han aparecido balas de cañón y hasta una armadura completa.',
      'Aquí estudió el escultor Venancio Blanco: sus antiguas escuelas son hoy un museo con su nombre, y la iglesia de Santiago guarda dos obras suyas, San Isidro (1944) y Santa Águeda (1990).',
      'En su término estuvo el aeródromo de San Fernando, donde se reunió la Junta de Defensa Nacional en 1936.',
      'El lunes de Carnaval los quintos preparan la comida típica de limones.'
    ],
    mon: {
      n: 'Ermita de la Virgen del Cueto',
      tipo: 'iglesia',
      epoca: 'Siglo XVII; camarín del XVIII',
      estilo: 'Decoración interior rococó',
      datos: [['Dónde', 'a unos 6 km del pueblo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Matilla_de_los_Ca%C3%B1os_del_R%C3%ADo']]
  },
  'Los Santos': {
    // https://commons.wikimedia.org/wiki/File:Parque_tem%C3%A1tico_del_granito_en_Los_Santos.jpg
    foto: [
      'img/pueblo-los-santos.jpg',
      'Parque temático del granito. Foto: Hovallef · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Felipe IV le dio el título de villa, y sus vecinos compraron después la jurisdicción al duque de Béjar.',
      'Es pueblo de canteros: el granito tiene aquí cuatro cooperativas. En 1849 Madoz contaba también fraguas y talleres de cencerros.',
      'Su Parque Temático del Granito recorre la historia de la cantería, con una calzada romana y esculturas de Amable Diego.',
      'La Virgen del Gozo se celebra el lunes siguiente al primer lunes después de Pascua, con subasta de donaciones. Su patrón es San Bartolomé, el 24 de agosto.',
      'La capilla mayor de su iglesia, del siglo XIII, es de los góticos más antiguos de la provincia. Las tres naves son del XVI.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Siglos XIII y XVI',
      datos: [
        ['Capilla mayor', 'gótica, del siglo XIII'],
        ['Construcción', 'granito']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Los_Santos_(Salamanca)'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'La Vellés': {
    // https://commons.wikimedia.org/wiki/File:La_Vell%C3%A9s,_calle_Mayor.jpg
    foto: [
      'img/pueblo-la-velles.jpg',
      'Calle Mayor de La Vellés. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se fundó con el nombre de Avilés, quizá con gente llegada de Asturias, y el nombre acabó en La Vellés.',
      'Desde el siglo XII fue del Abadengo de la Armuña, el señorío del cabildo de la catedral de Salamanca.',
      'En 1849 Madoz lo describía con 150 casas de un solo piso y «6 calles desempedradas y sucias».',
      'En septiembre de 1242 una mujer, Doña Facio, vendió a la catedral sus tierras y prados de Gansinos por 200 maravedís.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Vell%C3%A9s']]
  },
  Aldearrubia: {
    cur: [
      'En la Edad Media se llamaba Aldea Ruvia, y fue señorío de los duques de Alba.',
      'Su iglesia de San Miguel es Bien de Interés Cultural desde el 29 de julio de 1993. Dentro destaca el Cristo de la Esperanza.',
      'Celebra la Asunción el 15 de agosto y San Miguel el 29 de septiembre.',
      'Su iglesia se levantó en 1620 sobre un santuario prerrománico, y conserva la cabecera antigua. El retablo barroco desapareció en la Guerra de la Independencia.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Casi toda del siglo XVII, con restos anteriores',
      estilo: 'Bien de Interés Cultural',
      datos: [['BIC', '29 de julio de 1993']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldearrubia'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Mozárbez: {
    // https://commons.wikimedia.org/wiki/File:Moz%C3%A1rbez,_Ayuntamiento.jpg
    foto: [
      'img/pueblo-mozarbez.jpg',
      'Ayuntamiento de Mozárbez. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de que lo repoblaron mozárabes: en la Edad Media se escribía Moçaraves.',
      'Se cree que la pizarra gris verdosa de sus canteras se usó en el suelo de la Plaza Mayor de Salamanca.',
      'Por San Blas, el 3 de febrero, se reparten gargantillas bendecidas; la víspera son «Las Candelas» y el día 4, «San Blasito».',
      'La torre del reloj de su ayuntamiento se acabó en 1903.'
    ],
    mon: {
      n: 'Iglesia de Santo Tomás Apóstol',
      tipo: 'iglesia',
      epoca: 'Siglo XVIII',
      estilo: 'De formas sencillas, en piedra, ladrillo y enfoscado',
      datos: [['Torre del reloj', '1903']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Moz%C3%A1rbez']]
  },
  'Miranda de Azán': {
    // https://commons.wikimedia.org/wiki/File:Miranda_de_Az%C3%A1n,_Arco_e_Iglesia.jpg
    foto: [
      'img/pueblo-miranda-de-azan.jpg',
      'Arco e iglesia de Miranda de Azán. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Alquería de Azán hubo una lujosa villa romana, habitada entre los siglos I y IV, junto a la calzada de Astorga a Mérida.',
      'El documento más antiguo que la nombra es de 1190: una donación a la Iglesia.',
      'En julio de 1812 los vecinos dejaron el pueblo y se refugiaron en Salamanca; en el pico de Miranda chocaron aliados y franceses.',
      'También hubo gente en época romana en Aldearrica, El Centenero, La Atalaya y La Torrecilla: han aparecido tejas, cerámica y ruedas de molino.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Miranda_de_Az%C3%A1n']]
  },
  'Santibáñez de Béjar': {
    // https://commons.wikimedia.org/wiki/File:Vista_de_la_iglesia_de_Santib%C3%A1%C3%B1ez.jpg
    foto: [
      'img/pueblo-santibanez-de-bejar.jpg',
      'Iglesia de Santiago Apóstol. Foto: Salmantino0 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Antiguamente se llamaba San Juan, y de ahí viene Santibáñez.',
      'Su torre medieval se libró del derribo gracias a Isabel la Católica, al contrario que la de El Guijo.',
      'La encina del Carrasco tiene unos 450 años y unos 15 metros de alto.',
      'En su término hay unas 930 norias, aunque solo se usan unas 40. Su colegio, de 1912, es el más antiguo de la comarca.',
      'Su patrona es la Virgen de Valparaíso, talla románica del siglo XII y una de las esculturas más importantes de la provincia. Su fiesta es el primer fin de semana de octubre.'
    ],
    mon: {
      n: 'Iglesia de Santiago Apóstol',
      tipo: 'iglesia',
      epoca: 'Mediados del siglo XV',
      estilo: 'Con campanario de 24,5 metros',
      datos: [['Patrona', 'Virgen de Valparaíso, siglo XII']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Santib%C3%A1%C3%B1ez_de_B%C3%A9jar']]
  },
  Machacón: {
    // https://commons.wikimedia.org/wiki/File:Plaza_en_Machac%C3%B3n.jpg
    foto: ['img/pueblo-machacon.jpg', 'Plaza de Machacón. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En la Edad Media perteneció al cuarto de Peña del Rey de la tierra de Salamanca.',
      'Nuevo Francos lo levantó en 1963 el Instituto Nacional de Colonización para regar con el canal de Villagonzalo.',
      'Tiene dos iglesias: la de San Benito en Machacón y la de San Cipriano en Francos Viejo.',
      'En 2024 salió en el informativo de Antena 3 como uno de los pueblos con el nombre «más divertido» de España.',
      'Aquí nació, en el siglo XIX, el sacerdote Moisés Sánchez Barrado, amigo de Unamuno y de Antonio Machado. En 2026 se publicó su biografía.'
    ],
    mon: { n: 'Iglesia de San Benito', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Machac%C3%B3n'],
      [
        'Salamanca24horas (7/4/2024)',
        'https://www.salamanca24horas.com/provincia/machacon-municipio-salamanca-protagonista-informativo'
      ],
      [
        'La Gaceta de Salamanca (2/10/2026)',
        'https://www.lagacetadesalamanca.es/salamanca/tio-paso-canutas-guerra-civil-nunca-colgo-20261001110756-nt.html'
      ]
    ]
  },
  Garcihernández: {
    // https://commons.wikimedia.org/wiki/File:Northen_%E2%80%93_Battle_of_Garc%C3%ADa_Hern%C3%A1ndez.JPG
    foto: [
      'img/pueblo-garcihernandez.jpg',
      'La carga de Garcihernández, cuadro de Adolph Northen. Foto: Adolph Northen · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Garci Fernández. Tiene restos vetones en la Cuesta de Santa Ana y una villa romana en La Serna.',
      'El 23 de julio de 1812, un día después de los Arapiles, los dragones de la Legión Alemana del Rey rompieron aquí un cuadro de infantería francesa, algo que la caballería casi nunca lograba.',
      'Algunas unidades de caballería alemanas llevaban todavía en la Primera Guerra Mundial el nombre de Garcihernández como honor de batalla.',
      'Su patrón es San Juan Bautista, el 24 de junio. Por el pueblo pasa el río Gamo.'
    ],
    mon: {
      n: 'Iglesia de San Juan Bautista',
      tipo: 'iglesia',
      epoca: 'Reformada',
      estilo: 'Mudéjar',
      datos: [['Batalla', '23 de julio de 1812']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Garcihern%C3%A1ndez']]
  },
  Galinduste: {
    // https://commons.wikimedia.org/wiki/File:Castillo_de_Galinduste_(Salamanca).JPG
    foto: [
      'img/pueblo-galinduste.jpg',
      'Torre del Reloj, resto del castillo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1265 se escribía Galind Iuste: un nombre y un apellido juntos, quizá de un poblador vascón.',
      'La Torre del Reloj es lo que queda de un antiguo castillo, con muros de casi dos metros. En el siglo XVIII servía de panera y de sala del concejo.',
      'En 1950 llegó a 1.574 vecinos; hoy tiene la cuarta parte.',
      'Su iglesia de Nuestra Señora de la Zarza guarda una techumbre mudéjar de finales del siglo XVI.'
    ],
    mon: {
      n: 'Torre del Reloj',
      tipo: 'torre',
      epoca: 'Medieval; muy reformada en 1920',
      estilo: 'Defensivo',
      datos: [['BIC', '1949']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Galinduste']]
  },
  Barbadillo: {
    // https://commons.wikimedia.org/wiki/File:Plaza_monumental_con_fuente_en_Barbadillo.jpg
    foto: [
      'img/pueblo-barbadillo.jpg',
      'Plaza con fuente en Barbadillo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Barvadiello y pertenecía al cuarto de Baños.',
      'Gejo de Doña Mencía y Valverde de Valmuza son trozos de su término separados del resto.',
      'La estación de Barbadillo y Calzada, que lleva su nombre, está en realidad en Calzada de Don Diego.',
      'En una pared del Ayuntamiento hay un mural de una mujer cosiendo. Lo pintó Daniel Martín como homenaje a la mujer rural.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Barbadillo_(Salamanca)'],
      [
        'Salamanca24horas (29/1/2023)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/barbadillo-estrena-primer-mural-imagen'
      ]
    ]
  },
  'El Cubo de Don Sancho': {
    // https://commons.wikimedia.org/wiki/File:Cubo_de_El_Cubo_de_Don_Sancho.jpg
    foto: [
      'img/pueblo-el-cubo-de-don-sancho.jpg',
      'El cubo, la torre que da nombre al pueblo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Al principio se llamaba solo El Cubo, por la torre defensiva de los reyes de León. El «de Don Sancho» llegó en el siglo XVIII.',
      'La tradición dice que en su casa fuerte estuvo preso el infante don Sancho, aunque otros autores atribuyen el nombre al rey Sancho IV.',
      'Tiene dólmenes en El Campo, grabados prehistóricos en la Peña del Tejado y el molino del marqués de Cerralbo, junto al río Huebra.',
      'En el siglo XVIII pasó a manos del marqués de Cerralbo.',
      'Hoy el Ayuntamiento está en su castillo, una torre señorial de finales del siglo XIV o principios del XV.'
    ],
    mon: {
      n: 'Fortaleza',
      tipo: 'torre',
      epoca: 'Siglo XIV',
      estilo: 'Casa fuerte, hoy en ruina',
      datos: [['Iglesia', 'Nuestra Señora de la O, siglos XVII–XVIII']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Cubo_de_Don_Sancho'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'El Cerro': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_El_Cerro_(Salamanca).JPG
    foto: [
      'img/pueblo-el-cerro.jpg',
      'Iglesia de San Nicolás. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hacia 1227 Alfonso IX lo integró en el concejo de Montemayor del Río.',
      'Desde el área recreativa de La Dehesa, a un kilómetro, se ve tanto que lo llaman «el Balcón de Extremadura».',
      'Hasta trece de sus vecinos han llegado a los cien años. Su patrón es San Ramón, el 31 de agosto, y a sus vecinos se les llama cerrúos.',
      'En sus alrededores hay castros que todavía no se han estudiado, y pocos vecinos saben dónde están.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Cerro_(Salamanca)']]
  },
  'San Miguel de Valero': {
    // https://commons.wikimedia.org/wiki/File:San_Miguel_de_Valero_-_casas_r%C3%BAa_de_La_Pe%C3%B1a.jpg
    foto: [
      'img/pueblo-san-miguel-de-valero.jpg',
      'Casas de la rúa de La Peña. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre vendría del romano Valerio. En el siglo XVII el duque de Béjar creó el marquesado de Valero, y en el XVIII el pueblo compró su libertad al duque.',
      'La batalla de Segolluela, en su castillo, entre musulmanes y don Rodrigo, está en el origen de la leyenda de la Reina Quilama.',
      'Su fiesta mayor es San Miguel, el 29 de septiembre, con jota; la Fiesta Chica, el 8 de mayo, con hoguera. Sus platos son los frejones y las patatas meneás.',
      'La iglesia se levantó a finales del siglo XV a las afueras del pueblo.',
      'En sus cuevas hay pinturas en las paredes, y en la zona han aparecido cerámica y dólmenes.'
    ],
    mon: {
      n: 'Iglesia de San Miguel',
      tipo: 'iglesia',
      epoca: 'Siglos XV–XVII',
      estilo: 'Con artesonado mudéjar',
      datos: [['Fiesta', 'San Miguel, 29 de septiembre']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Miguel_de_Valero']]
  },
  Bañobárez: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Ap%C3%B3stol,_Ba%C3%B1ob%C3%A1rez_01.jpg
    foto: [
      'img/pueblo-banobarez.jpg',
      'Iglesia de San Pedro Apóstol. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Antiguamente se llamaba Vañevárez. A finales del siglo XII los reyes de León dejaron el Abadengo en manos de la Orden del Temple.',
      'En la dehesa de Medinilla hay una necrópolis tardorromana y visigoda, y hay restos de la Edad del Bronce de unos tres mil años.',
      'Su ayuntamiento es de 1792. El 14 de septiembre celebra al Cristo de la Salud, y el 7 de junio, su feria de ganado.',
      'Medinilla, Arévalo y Arevalillo fueron de San Felices de los Gallegos antes de pasar a Bañobárez.'
    ],
    mon: {
      n: 'Iglesia de San Pedro Apóstol',
      tipo: 'iglesia',
      epoca: 'Siglos XV–XVI',
      estilo: 'De granito, con retablo renacentista',
      datos: [['Retablo', 'de los mejores de la diócesis de Ciudad Rodrigo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ba%C3%B1ob%C3%A1rez']]
  },
  Valverdón: {
    // https://commons.wikimedia.org/wiki/File:Iglesia-Front%C3%B3n_de_Valverd%C3%B3n.jpg
    foto: [
      'img/pueblo-valverdon.jpg',
      'Iglesia y frontón de Valverdón. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media pertenecía al cuarto de Armuña de la tierra de Salamanca. Su término tiene dos núcleos, Valverdón y Zorita.',
      'Además de San Juan, el 24 de junio, celebra la «Fiesta Nueva» el 15 de junio.',
      'Aquí nació en 1931 el poeta, ensayista y traductor Luis Frayle Delgado.',
      'En diciembre monta un belén viviente con más de ochenta vecinos y dieciséis puestos. La ropa de los figurantes se hace a medida durante el año.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valverd%C3%B3n'],
      [
        'La Gaceta de Salamanca (19/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/ilusion-une-pueblo-ano-20261219222630-ga.html'
      ]
    ]
  },
  'Serradilla del Arroyo': {
    // https://commons.wikimedia.org/wiki/File:El_valle_de_Serradilla_del_Arroyo.jpg
    foto: [
      'img/pueblo-serradilla-del-arroyo.jpg',
      'El valle de Serradilla del Arroyo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Cuando Fernando II creó la diócesis de Ciudad Rodrigo, en el siglo XII, se llamaba Sierra del Arroyo.',
      'Su escudo lleva cinco flores de lino y una lanzadera de tejer.',
      'Parte de su término está en el parque natural de Las Batuecas-Sierra de Francia. Celebra San Blas, San Lorenzo y el Cristo de los Afligidos, el 14 de septiembre.',
      'El Viernes Santo, un centenar de vecinos representa la Pasión por las calles, con catorce estaciones hasta el Teso Santo. Es Fiesta de Interés Turístico Regional desde 2025.',
      'En diciembre hace su matanza tradicional, y al cerdo lo llaman Lolo. El de 2026 era Lolo II, y ese mismo día se presentaba a Lolo III.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Serradilla_del_Arroyo'],
      [
        'La Gaceta de Salamanca (2/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/dos-horas-intensa-pasion-serradilla-arroyo-cita-20260401142817-nt.html'
      ],
      [
        'La Gaceta de Salamanca (3/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/multitudinaria-pasion-serradilla-arroyo-20260403170002-ga.html'
      ],
      [
        'La Gaceta de Salamanca (12/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/140-kilos-sabor-serradilla-arroyo-20261212191634-ga.html'
      ]
    ]
  },
  Palaciosrubios: {
    // https://commons.wikimedia.org/wiki/File:Vista_de_la_iglesia_de_Palacios_Rubios_desde_la_era.JPG
    foto: [
      'img/pueblo-palaciosrubios.jpg',
      'Palaciosrubios y su iglesia, desde la era. Foto: julioje79 · CC BY 3.0 · Wikimedia Commons'
    ],
    cur: [
      '«Palacio» era antes un granero y «rubio», rojo: el nombre hablaría de un granero rojo, quizá de ladrillo, o de un almacén de rubión, una clase de trigo.',
      'Aquí nació Juan López de Vivero (1450-1524), consejero de los Reyes Católicos, conocido como Juan López de Palacios Rubios.',
      'El 1 de septiembre de 1637 compró a Felipe IV el título de villa.',
      'En 2011 fue el pueblo más pequeño de los treinta que recibieron el distintivo «Ciudad de la Ciencia y la Innovación».'
    ],
    mon: {
      n: 'Iglesia de San Andrés',
      tipo: 'iglesia',
      epoca: 'Finales del siglo XII o principios del XIII; torre del XVIII',
      estilo: 'Tres naves con bóvedas de crucería',
      datos: [['Virgen del Rosario', '«La Tropezona»']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Palaciosrubios']]
  },
  Monleras: {
    // https://commons.wikimedia.org/wiki/File:20210909_113152_Monleras.jpg
    foto: [
      'img/pueblo-monleras.jpg',
      'Vista de Monleras. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'La tradición dice que su nombre viene de «molineras», por las mujeres que atendían los molinos; un lingüista lo saca del latín «molinarias», los canales que llevaban el agua a los molinos.',
      'Sancho «el de la Paz» tuvo aquí su palacio y empezó una iglesia que quedó sin terminar al morir él.',
      'El embalse de Almendra, de los años sesenta, anegó un castro y los puentes que lo unían con Zamora, entre ellos uno de hierro.',
      'En sus fiestas de agosto se elige mozo y moza, y no faltan las perronillas y el aguardiente.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Monleras']]
  },
  'Villaseco de los Reyes': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Villaseco_de_los_Reyes.jpg
    foto: [
      'img/pueblo-villaseco-de-los-reyes.jpg',
      'Iglesia de Villaseco de los Reyes. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Antes se llamaba Villarseco de Yuso; tomó el «de los Reyes» de la ermita de Nuestra Señora de los Reyes, que Madoz llamó «grandiosa».',
      'Su pedanía de Berganciano se llamaba Bregançiano porque la repoblaron gentes de Braganza.',
      'La presa de Almendra, levantada entre 1965 y 1970, anegó las tierras fértiles del norte del municipio.',
      'Su pedanía de El Campo tomó el apellido «de Ledesma» para no confundirse con El Campo de Peñaranda.',
      'Gejo se llamaba Seyxu en el siglo XIII y Xexo en el XVI.'
    ],
    mon: { n: 'Ermita de Nuestra Señora de los Reyes', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villaseco_de_los_Reyes']]
  },
  'Fuentes de Béjar': {
    // https://commons.wikimedia.org/wiki/File:Fuentes_de_Bejar_Iglesia.jpg
    foto: [
      'img/pueblo-fuentes-de-bejar.jpg',
      'Iglesia de Fuentes de Béjar. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de los muchos veneros, fuentes y manantiales de su término.',
      'Sus canteros trabajaron el granito desde el siglo XVI hasta mediados del XX.',
      'En el cerro quedan restos de un castillo que podrían ser de los siglos VIII al XII, y su ermita de San Blas estaría sobre un posible templo romano.',
      'Algunas de sus fuentes tienen nombre propio: Cebrián, Mari Muñoz, Olalla o la Parola. De ellas nace el río Sangusín.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Fuentes_de_B%C3%A9jar']]
  },
  Cabrillas: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Cabrillas.jpg
    foto: [
      'img/pueblo-cabrillas.jpg',
      'Ayuntamiento de Cabrillas. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece por primera vez como Cabrelas, en un documento de Fernando II de León de diciembre de 1173.',
      'Su señorío nació a finales del siglo XIV con Pedro de Anaya, y en 1894 Alfonso XIII lo convirtió en condado.',
      'Su Semana Santa tiene más de siete siglos y pasos de Luis Salvador Carmona y Mariano Benlliure.',
      'Según el documento se la llama Cabreias, Caprejas o, en una bula del papa Clemente IV de 1265, Cabrellas.',
      'En su término hubo gente ya en época romana.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cabrillas_(Salamanca)']]
  },
  Cantagallo: {
    // https://commons.wikimedia.org/wiki/File:Vista_de_Cantagallo_(Salamanca).jpg
    foto: [
      'img/pueblo-cantagallo.jpg',
      'Una calle de Cantagallo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Ermita_del_Cristo_de_las_Batallas_de_Cantagallo_(Salamanca).jpg
      [
        'galeria/cantagallo-2.jpg',
        'Ermita del Cristo de las Batallas, en Cantagallo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'La tradición dice que su Cristo de las Batallas estuvo en la batalla de las Navas de Tolosa, en 1212.',
      'Por su término pasa el límite con Extremadura, en el pico Peña Negra, de 1.634 metros.',
      'Por San Gregorio, el 9 de mayo, el Ayuntamiento invita a bizcochos y vino.',
      'En su escudo no hay ningún gallo: lleva tres cantos de plata, una mata de lino y un erizo de castaña.',
      'Por Todos los Santos se hace la calbotada: castañas asadas y chocolate.',
      'Tiene un centro de interpretación de la Ruta de la Plata a su paso por la sierra de Béjar, abierto en 2026.'
    ],
    mon: {
      n: 'Ermita del Cristo de las Batallas',
      tipo: 'iglesia',
      epoca: 'Siglo XII',
      estilo: 'Ermita',
      datos: [['Iglesia', 'Nuestra Señora del Rosario, siglo XVI']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Cantagallo_(Salamanca)'],
      [
        'La Gaceta de Salamanca (14/5/2025)',
        'https://www.lagacetadesalamanca.es/provincia/pelota-golf-pez-marino-fresas-secretos-esconden-20250512112751-ga.html'
      ],
      [
        'La Gaceta de Salamanca (1/11/2026)',
        'https://www.lagacetadesalamanca.es/provincia/cantagallo-saborea-otono-calbotada-chocolate-20261101213610-ga.html'
      ],
      [
        'Salamanca24horas (13/1/2026)',
        'https://www.salamanca24horas.com/provincia/bejar/cantagallo-cuenta-nuevo-edificio-conocer'
      ]
    ]
  },
  Boada: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Se%C3%B1ora_de_la_Asunci%C3%B3n_y_Torre_del_Reloj_en_Boada.jpg
    foto: [
      'img/pueblo-boada.jpg',
      'Iglesia de la Asunción y Torre del Reloj. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1905 sus autoridades escribieron al presidente de Argentina para proponerle trasladar allí el pueblo entero, porque la venta de los bienes comunales había dejado sin tierras a casi todos los vecinos.',
      'Cuando los llamaron antipatriotas, respondieron que «el patriotismo consiste en comer y en dar de comer a sus hijos». En 1906 el Estado creó en Boada un campo de demostración de cultivo.',
      'Madoz lo describía en 1846 sobre una pequeña altura en medio de un llano, con una laguna de «muy buenas tencas».',
      'Su estación de tren cerró el 1 de enero de 1985. Es Bien de Interés Cultural, y el Ayuntamiento quiere convertirla en un espacio turístico.',
      'En julio de 2026 acogió el primer Desafío Charro: quince pueblos y cerca de mil personas compitiendo en pruebas de habilidad y tradición.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Boada_(Salamanca)'],
      [
        'La Gaceta de Salamanca (8/4/2025)',
        'https://www.lagacetadesalamanca.es/provincia/boada-rescatara-estacion-tren-transformarla-espacio-turistico-20250408145049-nt.html'
      ],
      [
        'La Gaceta de Salamanca (18/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/desafio-charro-muestra-fuerza-pueblos-20260718173412-ga.html'
      ]
    ]
  },
  'Calvarrasa de Arriba': {
    // https://commons.wikimedia.org/wiki/File:Calvarrasa_de_Arriba,_vista_población.jpg
    foto: [
      'img/pueblo-calvarrasa-de-arriba.jpg',
      'Vista de Calvarrasa de Arriba. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Calvarrasa de Genescal y pertenecía al cuarto de Peña del Rey, de la jurisdicción de Salamanca.',
      'La batalla de los Arapiles, en 1812, se libró a pocos kilómetros del pueblo.',
      'Su ermita barroca guarda a la Virgen de la Peña. Cuenta una leyenda que la imagen fue robada y llevada a la zona de la batalla de los Arapiles.',
      '«Calva» y «rasa»: el nombre describe una llanura alta y sin vegetación.',
      'En su Plaza Mayor está la iglesia de San Pedro Apóstol.'
    ],
    mon: {
      n: 'Ermita de la Virgen de la Peña',
      tipo: 'iglesia',
      estilo: 'Barroco',
      datos: [['Fiestas', 'Virgen de la Peña y San Pedro (29 de junio)']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Calvarrasa_de_Arriba']]
  },
  Valdelosa: {
    // https://commons.wikimedia.org/wiki/File:Fuente_de_la_plaza_en_Valdelosa.jpg
    foto: [
      'img/pueblo-valdelosa.jpg',
      'Fuente de la plaza de Valdelosa. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El fuero que Fernando II de León dio a Ledesma en 1161 ya la cita como «Val de la Ossa».',
      'Los reyes de León la cedieron a la Orden de San Juan, dentro de la encomienda de Zamayón. Por eso su escudo lleva la cruz de Malta y la dehesa se llama Valencia de la Encomienda.',
      'Tiene un gran alcornocal, el de Valdelosa. Celebra San Sebastián el 20 de enero y San Roque del 15 al 18 de agosto.',
      'El corcho llegó a dar entre el 35 y el 40 % de los ingresos del municipio, según contaba su alcalde en 2020. Entonces quedaban aquí tres empresas dedicadas a él.'
    ],
    mon: {
      n: 'Iglesia de San Sebastián',
      tipo: 'iglesia',
      datos: [['Naturaleza', 'Alcornocal de Valdelosa']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valdelosa'],
      [
        'Salamanca24horas (19/8/2020)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/valdelosa-apuesta-corcho-parque-solar'
      ]
    ]
  },
  Buenavista: {
    // https://commons.wikimedia.org/wiki/File:Plaza_de_Buenavista.jpg
    foto: [
      'img/pueblo-buenavista.jpg',
      'Plaza en la calle de Santa Isabel de Buenavista. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta 1910 se llamaba Pocilgas. En la Edad Media era Bozigas, y en el siglo XV, Poçilgas.',
      'Hoy el núcleo más poblado del término no es Buenavista, sino Cuatro Calzadas, que creció en el siglo XXI con sus urbanizaciones.',
      'Celebra Santa Isabel el 2 de julio, con romería y campeonato de calva.',
      'Va al revés que muchos pueblos: de 80 vecinos en 1996 pasó a 351 en 2018.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Buenavista_(Salamanca)'],
      [
        'Salamanca24horas (13/1/2019)',
        'https://www.salamanca24horas.com/provincia/alba-de-tormes/buenavista-oasis-azote-despoblacion-provincia'
      ]
    ]
  },
  'San Morales': {
    // https://commons.wikimedia.org/wiki/File:San_Morales,_Ayuntamiento_de_San_Morales.jpg
    foto: [
      'img/pueblo-san-morales.jpg',
      'Ayuntamiento de San Morales. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:San_Morales,_vista_de_la_poblaci%C3%B3n.jpg
      [
        'galeria/san-morales-2.jpg',
        'Vista de San Morales. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En el siglo XIII se llamaba Salmorales y pertenecía al cuarto de Villoria.',
      'Carlos I dio su señorío a los Alba, quitándoselo a los Maldonado, como premio por apoyarle en la guerra de las Comunidades.',
      'Cuentan que San Morales y la vecina Huerta comparten patrón, San Bartolomé (24 de agosto), porque cambiaron una imagen del santo por un verraco.',
      'En su término hay al menos tres yacimientos romanos.',
      'También aparecieron pizarras grabadas con cuentas de ventas de cereal y ganado. Quizá alguna sirviera para enseñar.',
      'La riada de San Policarpo, en 1626, causó aquí graves destrozos.'
    ],
    mon: {
      n: 'Iglesia de San Bartolomé',
      tipo: 'iglesia',
      datos: [['Fiesta', 'San Bartolomé, 24 de agosto']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Morales']]
  },
  'Arabayona de Mógica': {
    // https://commons.wikimedia.org/wiki/File:Ermita_del_Santo_Cristo_de_Hornillos.jpg
    foto: [
      'img/pueblo-arabayona-de-mogica.jpg',
      'Ermita del Santo Cristo de Hornillos, en Arabayona de Mógica. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Los reyes leoneses la repoblaron con el nombre de Forniellos, del que salió Hornillos. Después fue Arabayona, y en los años noventa tomó su nombre de hoy.',
      'Se la considera uno de los lugares más importantes de producción de patatas.',
      'La romería del Santísimo Cristo de Hornillos, el último fin de semana de octubre, dura cinco días.',
      'En agosto celebra la Fiesta de la Patata, que en 2026 cumplió 38 ediciones, y una feria en la que los niños venden patatas a granel.',
      'Bajo la parte más alta del pueblo hay bodegas excavadas a pico y pala. Además de vino, guardaban las patatas para la siembra.'
    ],
    mon: {
      n: 'Ermita del Santo Cristo de Hornillos',
      tipo: 'iglesia',
      datos: [['Iglesia', 'Nuestra Señora de la Zarza']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Arabayona_de_M%C3%B3gica'],
      [
        'La Gaceta de Salamanca (21/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/gran-cita-patata-arabayona-20260820050000-nt.html'
      ],
      [
        'La Gaceta de Salamanca (13/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-salmantino-bodegas-hablan-silenciosamente-pasado-vitivinicola-20261212160457-nt.html'
      ]
    ]
  },
  Rollán: {
    // https://commons.wikimedia.org/wiki/File:Vista_de_Rollán.jpg
    foto: ['img/pueblo-rollan.jpg', 'Vista de Rollán. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Rollán es la forma de aquí de Roldán. Lucas Fernández, en el siglo XVI, ya juraba «¡Juro a sant Rollán!».',
      'Perteneció a la Orden de Alcántara. Su escudo lleva la cruz de la orden y la corona de infante de don Luis Antonio Jaime, hijo de Felipe V y señor de la villa.',
      'Conserva restos de un verraco vetón de hacia el año 200 a. C. Algunos vecinos se unieron a la guerrilla de Julián Sánchez «el Charro» contra los franceses.',
      'En Salamanca los Rollán eran de los francos, llegados del otro lado de los Pirineos: en 1212 un Don Rollán tenía tierras en Santa Marta.',
      'Cerca pasaban dos calzadas romanas: la de Los Mártires y la que unía Ledesma con Cáceres.'
    ],
    mon: {
      n: 'Iglesia de San Lorenzo',
      tipo: 'iglesia',
      datos: [['Ermitas', 'Cristo del Humilladero y Santos Mártires']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Roll%C3%A1n']]
  },
  Navales: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Navales.jpg
    foto: ['img/pueblo-navales.jpg', 'Iglesia de Navales. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En la Edad Media se llamaba Nabares, y pertenecía al cuarto de Cantalberque de la jurisdicción de Alba.',
      'En 1430 pasó al señorío de Alba, que después fue ducado.',
      'Madoz le contaba en 1849 62 casas y una escuela con 26 niños y niñas.',
      'El Domingo de Ramos, la cofradía de la Vera Cruz reparte sus cargos con la baraja: a quien le toca el as de oros es el mayordomo. Luego cada cofrade recibe una hogaza y una pinta de vino.',
      'En 2025 el as de oros eligió por primera vez a una mujer como mayordoma.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Navales_(Salamanca)'],
      [
        'La Gaceta de Salamanca (23/3/2024)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-salmantino-elige-enterradores-oros-20240323104019-nt.html'
      ],
      [
        'La Gaceta de Salamanca (13/4/2025)',
        'https://www.lagacetadesalamanca.es/provincia/confusion-emocion-elegir-primera-mujer-mayordoma-navales-20250413210027-ga.html'
      ]
    ]
  },
  'Pedrosillo de los Aires': {
    // https://commons.wikimedia.org/wiki/File:Castillejo_01.jpg
    foto: [
      'img/pueblo-pedrosillo-de-los-aires.jpg',
      'Iglesia de Castillejo, pedanía de Pedrosillo de los Aires. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de Alfonso IX de León, a principios del siglo XIII, y perteneció al alfoz de Salvatierra.',
      'Su término tiene nueve núcleos, y cuatro de ellos (Herreros de Salvatierra, Las Cuestas, Valdejerruz y Villar de Salvatierra) están despoblados.',
      'Madoz decía en 1849 que su clima era frío y que lo cruzaba un arroyo llamado Mendigos.',
      'Sale a menudo entre los sitios más fríos de España: 10,5 grados bajo cero en enero de 2025.',
      'Su escudo, de 2024, lleva un miliario romano, dos azadas cruzadas y dos ondas por el río Alhándiga y el arroyo de los Mendigos.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pedrosillo_de_los_Aires'],
      [
        'La Gaceta de Salamanca (16/1/2025)',
        'https://www.lagacetadesalamanca.es/provincia/frio-polar-llega-municipios-salmantinos-gente-sale-20250115061500-nt.html'
      ],
      [
        'Salamanca24horas (24/3/2021)',
        'https://www.salamanca24horas.com/provincia/pedrosillo-aires-lugares-frios-espana'
      ],
      [
        'Salamanca24horas (30/12/2024)',
        'https://www.salamanca24horas.com/provincia/guijuelo/pedrosillo-aires-aprueba-nuevo-escudo'
      ]
    ]
  },
  Tordillos: {
    // https://commons.wikimedia.org/wiki/File:Tordillos_02.jpg
    foto: ['img/pueblo-tordillos.jpg', 'Tordillos. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En la Edad Media se llamaba Tordiellos y dependía de Alba de Tormes.',
      'Un verraco vetón, hoy desaparecido, demuestra que el lugar ya estaba poblado antes de los romanos.',
      'Lo cruza el río Margañán, con su puente. En el páramo de Tordillos hay un yacimiento de la Edad del Bronce.',
      'Aquí nació Teresa de Layz. Ella y su marido dieron en 1571 los terrenos para el convento que Santa Teresa fundó en Alba de Tormes, y la santa lo contó en el «Libro de las Fundaciones».'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Tordillos'],
      ['Wikipedia: Aldeaseca de la Frontera', 'https://es.wikipedia.org/wiki/Aldeaseca_de_la_Frontera'],
      [
        'La Gaceta de Salamanca (6/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/tordillos-revive-profundas-raices-teresianas-representacion-juan-20260906154835-ga.html'
      ]
    ]
  },
  'Las Veguillas': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_y_plaza_en_Las_Veguillas.jpg
    foto: [
      'img/pueblo-las-veguillas.jpg',
      'Iglesia y plaza de Las Veguillas. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:SA-Las_Veguillas_panor%C3%A1mica.jpg
      [
        'galeria/las-veguillas-2.jpg',
        'Vista de Las Veguillas. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Su pedanía de Llén es la más antigua: en la Edad Media se llamaba Layn Malo. Las Veguillas nació después, en el siglo XIV.',
      'En su término hubo un pueblo, Argança, repoblado con gente del Bierzo.',
      'El Cristo de Cabrera es una talla románica sacada de un tronco. Unamuno lo llamó «Cristo campesino», y su romería es el 18 de junio.',
      'De aquí era el jurista Juan Iglesias Santos (1917-2003), premio Príncipe de Asturias de Ciencias Sociales en 2001.',
      'La ermita del Cristo de Cabrera está a dos kilómetros y medio del pueblo, en un alto entre encinas.'
    ],
    mon: {
      n: 'Ermita del Santo Cristo de Cabrera',
      tipo: 'iglesia',
      epoca: 'Talla románica, quizá del siglo XI',
      datos: [['Romería', '18 de junio']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Las_Veguillas']]
  },
  'San Pedro de Rozados': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_de_Rozados.jpg
    foto: [
      'img/pueblo-san-pedro-de-rozados.jpg',
      'Iglesia de San Pedro de Rozados. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media era Sant Pedro de Roçados, del cuarto de Peña del Rey.',
      'Cerca de las Siete Carreras apareció una inscripción que cuenta una reparación de la Vía de la Plata en tiempos de Nerón.',
      'Un mapa de Nicolas Sanson de 1666 ya dibuja sus «Siete Carreras». Su iglesia de San Pedro tiene espadaña de dos filas de arcos.',
      'En el siglo XIII ya existían pedanías como Aldeagordo, Cemprón, Terrubias o Esteban Isidro, que se llamaba «Estevan Esudo».'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      datos: [['Fiestas', 'San Blas (3 de febrero), Corpus y verano']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Pedro_de_Rozados']]
  },
  'Parada de Arriba': {
    // https://commons.wikimedia.org/wiki/File:Parada_de_Arriba,_Iglesia.jpg
    foto: [
      'img/pueblo-parada-de-arriba.jpg',
      'Iglesia de Parada de Arriba. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1265 aparece como Parada de Suso, que quiere decir «de arriba». Pertenecía al cuarto de Baños.',
      'Tantos ganaderos vendían en Salamanca la leche de sus vacas que se le conocía como «Parada de los lecheros».',
      'Por eso su escudo, aprobado en 2016, lleva una lechera de plata.',
      '«Parada» sería el descanso después de una cuesta: el lugar llano donde uno se para a tomar aire. La de Abajo es hoy Florida de Liébana.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Parada_de_Arriba']]
  },
  'Aldehuela de la Bóveda': {
    // https://commons.wikimedia.org/wiki/File:Aldehuela_de_la_Boveda_03_by-dpc.jpg
    foto: [
      'img/pueblo-aldehuela-de-la-boveda.jpg',
      'Iglesia de Aldehuela de la Bóveda. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Bovadiella de Castro y pertenecía al cuarto de Baños.',
      'Madoz contaba en 1845 que su gran iglesia de la Asunción apenas se usaba por estar en terreno pantanoso, y que hacía de parroquia una pequeña ermita del centro.',
      'El punto más alto del término es el cerro de Las Palicias, de 873 metros. Su patrona es la Virgen del Rosario, el 7 de octubre.',
      'A las afueras están las ruinas de la iglesia vieja, de granito y del siglo XVI, que perdió tejados y retablos en un incendio. Está en la Lista Roja del Patrimonio.',
      'En la finca de Castro Enríquez vive «Moro», un toro morucho criado a mano y manso.'
    ],
    mon: { n: 'Iglesia vieja', tipo: 'iglesia', epoca: 'Siglo XVI' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldehuela_de_la_B%C3%B3veda'],
      [
        'Salamanca24horas (3/8/2022)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/iglesia-vieja-aldehuela-boveda-entra'
      ],
      [
        'La Gaceta de Salamanca (3/9/2026)',
        'https://www.lagacetadesalamanca.es/campo/moro-toro-jardin-casa-20260903222709-nt.html'
      ]
    ]
  },
  Beleña: {
    // https://commons.wikimedia.org/wiki/File:Vista_panorámica_de_Beleña,_desde_la_subida_al_cementerio.jpg
    foto: [
      'img/pueblo-belena.jpg',
      'Beleña, desde la subida al cementerio. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Belena; ya en el siglo XV tenía el nombre de hoy. Pertenecía al cuarto de Allende el Río, de Alba.',
      'Madoz cuenta que su iglesia de San Antonio se levantó de nueva planta en 1838.',
      'Celebra San Antonio de Padua el 13 de junio, con romería y teatro.',
      'En Navidad hay una ruta de quince belenes al aire libre, hechos por los vecinos con materiales reciclados.'
    ],
    mon: {
      n: 'Iglesia de San Miguel',
      tipo: 'iglesia',
      datos: [['Fiesta', 'San Antonio, 13 de junio']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Bele%C3%B1a_(Salamanca)'],
      [
        'Salamanca24horas (12/12/2026)',
        'https://www.salamanca24horas.com/provincia/quince-belenes-reciclados-convierten-belena-museo-navideno-aire-libre'
      ]
    ]
  },
  'Florida de Liébana': {
    // https://commons.wikimedia.org/wiki/File:Restos_de_la_antigua_Iglesia_de_Florida_de_Liébana.jpg
    foto: [
      'img/pueblo-florida-de-liebana.jpg',
      'Restos de la antigua iglesia de Florida de Liébana. Foto: Rebe de Winter · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Muelas. Fue «la Florida» y desde 1641 Florida de Liébana.',
      'Sus vecinos abastecían de frutas y hortalizas a Salamanca desde la ribera del Tormes.',
      'Los datos más antiguos hablan de una iglesia del siglo XII en lo alto de un teso; sus restos de hoy, con el cementerio, son de los siglos XVII al XIX.',
      'Su Coro Arte Música nació en 2004 como coro femenino. En 2017 cantó en Montpellier.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Florida_de_Li%C3%A9bana'],
      [
        'Salamanca24horas (10/10/2017)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/coro-florida-liebana-participara-conciertos'
      ]
    ]
  },
  'Aldeaseca de la Frontera': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_Aldeaseca_de_la_Frontera.JPG
    foto: [
      'img/pueblo-aldeaseca-de-la-frontera.jpg',
      'Iglesia de Aldeaseca de la Frontera. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El «de la Frontera» le viene de estar en la vieja raya entre los reinos de León y Castilla, del lado leonés.',
      'En el páramo de Tordillos, dentro de su término, hay un yacimiento de la Edad del Bronce con vasijas, útiles de metal y una rueda de molino romana.',
      'Por San Isidro, el 15 de mayo, los quintos ponen el Mayo.',
      'Su iglesia de la Asunción es mudéjar. En las fiestas de agosto, además de bailar jotas a la patrona, se juegan partidos de pelota a mano.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Torre', 'Siglo XVI'],
        ['Púlpito', 'Siglo XV']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeaseca_de_la_Frontera'],
      [
        'La Gaceta de Salamanca (15/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/devocion-alegria-aldeaseca-20260815222747-ga.html'
      ]
    ]
  },
  'El Campo de Peñaranda': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_El_Campo_de_Peñaranda.jpg
    foto: [
      'img/pueblo-el-campo-de-penaranda.jpg',
      'Vista de El Campo de Peñaranda. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_El_Progreso_en_El_Campo_de_Pe%C3%B1aranda.jpg
      [
        'galeria/el-campo-de-penaranda-2.jpg',
        'Plaza del Progreso, en El Campo de Peñaranda. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En la Edad Media se llamaba solo El Campo. Tomó el apellido de Peñaranda para no confundirse con El Campo de Ledesma.',
      'Su iglesia es de ladrillo por fuera y tiene tres naves con columnas renacentistas; parece que la hizo Martín Navarro entre 1560 y 1570.',
      'Sus dos pedanías, Aldeayuste y Riolobos, están despobladas.',
      'La torre de su iglesia se ve desde toda la comarca.',
      'La portada norte de la iglesia, la más bonita, está sin uso y medio tapada por una capilla del siglo XVIII.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      epoca: '1560-1570',
      estilo: 'Renacimiento',
      datos: [['Torre', 'Juan Burgueño, hacia 1594']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Campo_de_Pe%C3%B1aranda']]
  },
  'Aldeanueva de Figueroa': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santiago_Apostol_en_Aldenueva_de_Figueroa.jpg
    foto: [
      'img/pueblo-aldeanueva-de-figueroa.jpg',
      'Iglesia de Santiago Apóstol, en Aldeanueva de Figueroa. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Paisaje_rural_(35501309204).jpg
      [
        'galeria/aldeanueva-de-figueroa-2.jpg',
        'Campo segado en Aldeanueva de Figueroa. Foto: Frayle · CC0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Se llamaba Aldeanueva del Arçobispo, porque era señorío del arzobispo de Santiago.',
      'Nació en el siglo XIV alrededor de una atalaya que defendía la frontera del reino de León frente a Castilla. Al norte quedan las ruinas del castillo de Lagunas Rubias.',
      'Su iglesia de Santiago se levantó sobre la atalaya y lleva los escudos de los Zúñiga y Figueroa, Fonseca y Acevedo.',
      'Tiene tres senderos señalizados: el del Mirador del Castillejo, el de Lagunas Rubias y el castillo, y el de la Fuente de la Reguera, que se puede hacer en silla de ruedas.',
      'En agosto se llena con un mercadillo gastronómico solidario: 3.500 raciones para casi mil personas en 2026.',
      'En 2019, 24 vecinos prestaron 440 fotos antiguas de sus familias para el archivo de la Diputación.'
    ],
    mon: {
      n: 'Iglesia de Santiago Apóstol',
      tipo: 'iglesia',
      epoca: 'Torre del siglo XIV, reformada en el XVI',
      datos: [['Castillo', 'Lagunas Rubias, en ruinas']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeanueva_de_Figueroa'],
      [
        'La Gaceta de Salamanca (27/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/proyecto-columpio-armuna-20260922050000-nt.html'
      ],
      [
        'La Gaceta de Salamanca (19/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/municipio-armunes-convierte-gastronomia-gesto-solidario-20260819220017-ga.html'
      ],
      [
        'Salamanca24horas (21/7/2019)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/aldeanueva-figueroa-exhibe-memoria-grafica'
      ]
    ]
  },
  'Espino de la Orbada': {
    // https://commons.wikimedia.org/wiki/File:Puente_meideval_en_Espino_de_la_Orbada.jpg
    foto: [
      'img/pueblo-espino-de-la-orbada.jpg',
      'Puente medieval de Espino de la Orbada. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Spino de Lorvada, del cuarto de Armuña.',
      'En 1911 su alcalde, Nicolás del Teso, impulsó desde aquí la Liga de Agricultores y Ganaderos de Salamanca.',
      'Lo cruza el río Guareña, con un puente medieval.',
      'Aquí se celebró una de las primeras ediciones de Lenteja Metálica, el festival de rock que cada año cambia de pueblo por La Armuña.'
    ],
    mon: {
      n: 'Puente medieval',
      tipo: 'puente',
      epoca: 'Edad Media',
      datos: [['Iglesia', 'Santiago Apóstol']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Espino_de_la_Orbada'],
      [
        'La Gaceta de Salamanca (22/5/2026)',
        'https://www.lagacetadesalamanca.es/provincia/localidad-transformara-eras-escenario-festival-rock-20260522125453-nt.html'
      ]
    ]
  },
  'Parada de Rubiales': {
    // https://commons.wikimedia.org/wiki/File:Calle_de_las_bodegas_en_Parada_de_Rubiales.jpg
    foto: [
      'img/pueblo-parada-de-rubiales.jpg',
      'Calle de las bodegas, en Parada de Rubiales. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El primer documento que la nombra es del 17 de enero de 1268.',
      'Rubiales era un pueblo vecino de gentes de Galicia que se despobló en el siglo XVI; su término pasó a Parada.',
      'Tiene más de 150 bodegas antiguas y un parque, La Alameda, de más de cinco hectáreas dentro del pueblo.',
      'De la iglesia de Rubiales, el pueblo despoblado, vienen algunos ornamentos de la parroquia y su Cristo del siglo XV.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      estilo: 'Románico-mudéjar, con ampliación barroca (1675-1681)',
      datos: [
        ['Torre', '1575'],
        ['Fiesta', 'San Quirico, 16 de junio']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Parada_de_Rubiales']]
  },
  Cipérez: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Cipérez.jpg
    foto: ['img/pueblo-ciperez.jpg', 'Iglesia de Cipérez. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En el siglo XIII se llamaba Cipedres. Se ha propuesto que venga de «Ziti Petriz» y que sus primeros pobladores llegaran de la zona de Nájera.',
      'Llegó a 1421 habitantes en 1950. Tenía mercado de ganado los martes.',
      'Es conocido por sus obleas artesanas.',
      'En la Edad Moderna fue cabeza de una de las «rodas» en que se repartía la tierra de Ledesma.'
    ],
    mon: {
      n: 'Iglesia de San Pedro Apóstol',
      tipo: 'iglesia',
      datos: [['Ermita', 'Humilladero, con el Cristo del Amparo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cip%C3%A9rez']]
  },
  'Escurial de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Escurial_de_la_sierra.jpg
    foto: [
      'img/pueblo-escurial-de-la-sierra.jpg',
      'Escurial de la Sierra. Foto: Luisp · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Perteneció al cuarto de Peña del Rey, de la jurisdicción de Salamanca.',
      'Madoz le contaba 603 habitantes a mediados del siglo XIX y hablaba de una fuente de agua ferruginosa.',
      'El domingo de Pascua celebra el Día del Hornazo, y su patrona, Santa Marina, el 18 de julio.',
      'Madoz contaba que el pósito, el almacén de grano del pueblo, lo había construido un sacerdote de aquí, y que la cárcel era oscura y «nada segura».',
      'En sus fiestas hay calva, encuentro de carros, danzas y teatrillos.'
    ],
    mon: { n: 'Iglesia de Santa Marina', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Escurial_de_la_Sierra']]
  },
  Vecinos: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Juan_Bautista,_Vecinos.jpg
    foto: [
      'img/pueblo-vecinos.jpg',
      'Iglesia de San Juan Bautista, en Vecinos. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba, nada menos, Malos Vezinos.',
      'Pertenecía al cuarto de Corvacera, que tomaba el nombre de una de sus pedanías de hoy, Corbacera.',
      'Su patrón es San Juan, el 24 de junio, como su iglesia.',
      'Sus pedanías ya estaban en el siglo XIII: Corbacera era Corvagera y Sanchiricones, Sanchinicones.'
    ],
    mon: {
      n: 'Iglesia de San Juan Bautista',
      tipo: 'iglesia',
      datos: [['Fiesta', 'San Juan, 24 de junio']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Vecinos_(Salamanca)']]
  },
  Morasverdes: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Bartolomé,_Morasverdes_01.jpg
    foto: [
      'img/pueblo-morasverdes.jpg',
      'Iglesia de San Bartolomé, en Morasverdes. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Cuando se hizo villa, hacia 1662, pasó a llamarse Salvatierra de Francia. Madoz todavía recogía los dos nombres en 1845.',
      'A mediados del siglo XIX tenía 30 molinos harineros junto a su río.',
      'Su puente de piedra sobre el río Morasverdes mide 80 metros de largo.',
      'En 1475 los Reyes dieron por error a Luis de Miranda las tercias del pueblo, una parte de los diezmos. Se corrigió al año siguiente.'
    ],
    mon: {
      n: 'Iglesia de San Bartolomé',
      tipo: 'iglesia',
      datos: [
        ['Retablo', 'Barroco, finales del siglo XVIII'],
        ['Pila bautismal', '1582']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Morasverdes']]
  },
  Santiz: {
    // https://commons.wikimedia.org/wiki/File:20201208_122118_San_Miguel_Arcángel,_Santiz.jpg
    foto: [
      'img/pueblo-santiz.jpg',
      'Portada románica de la iglesia de San Miguel Arcángel, en Santiz. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre vendría del latín Sanctus Thyrsus, San Tirso. El fuero de Ledesma de 1161 ya lo cita.',
      'Perteneció a la diócesis de Zamora hasta 1959.',
      'El alcornoque gordo de La Calahorra tiene unos 600 años. Una leyenda del pueblo explica el nombre del Teso Santo con una farsa del cura y el sacristán.',
      'Su alcornoque gordo forma parte de la «Ruta de las Catedrales Vivas».'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Último tercio del siglo XII',
      estilo: 'Románico',
      datos: [['Portada', 'Piedra de Villamayor']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Santiz']]
  },
  'Cabeza del Caballo': {
    // https://commons.wikimedia.org/wiki/File:Puente_Robleo.jpg
    foto: [
      'img/pueblo-cabeza-del-caballo.jpg',
      'Puente Robleo, en Cabeza del Caballo. Foto: Cdcienses · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Muy cerca cae el Pozo de los Humos, una cascada de unos 50 metros entre Pereña y Masueco.',
      'En Las Espundias el río de las Uces esconde su cauce entre las rocas. El molino de Lucas, restaurado, se alcanza por el Puente Palo.',
      'Su juego tradicional es el tiro al palancón.',
      'En el tiro al palancón se lanza, a pie parado, una pesada barra de hierro de picar piedra: tiene que girar en el aire y caer de punta.'
    ],
    mon: {
      n: 'Puente Robleo',
      tipo: 'puente',
      estilo: 'Granito sin argamasa',
      datos: [['Fiestas', 'Virgen del Rosario, primer domingo de octubre']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cabeza_del_Caballo']]
  },
  Morille: {
    // https://commons.wikimedia.org/wiki/File:Plaza_de_la_Constitución_en_Morille.jpg
    foto: [
      'img/pueblo-morille.jpg',
      'Plaza de la Constitución, en Morille. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Moriel y pertenecía al cuarto de Peña del Rey.',
      'En los años cincuenta se abrieron sus minas, la «Mina Alegría», que cerraron en los ochenta.',
      'Tiene un cementerio de arte, un museo del comercio y el centro de estudios de la Vía de la Plata y del viaje.',
      'Su iglesia parroquial está dedicada a El Salvador.'
    ],
    mon: {
      n: 'Cementerio de arte',
      tipo: 'cementerio',
      datos: [['Iglesia', 'El Salvador']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Morille']]
  },
  'Villagonzalo de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_Bernardo_Carpio.jpg
    foto: [
      'img/pueblo-villagonzalo-de-tormes.jpg',
      'Vista de Carpio Bernardo, en Villagonzalo de Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació en el siglo XIV con el nombre de Aldea de Ayuso.',
      'En su término está el aeropuerto de Salamanca-Matacán.',
      'En 1857 su término creció al unírsele Carpio Bernardo.',
      'En junio, su pedanía de Carpio Bernardo celebra una fiesta medieval por el caballero Bernardo del Carpio, con cetrería y lectura de romances al caer la noche.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Visitación', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villagonzalo_de_Tormes'],
      [
        'La Gaceta de Salamanca (3/6/2026)',
        'https://www.lagacetadesalamanca.es/provincia/programa-actos-pequena-localidad-cuenta-restos-castillo-20260603183932-nt.html'
      ]
    ]
  },
  'Villar de Peralonso': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Villar_de_Peralonso_1.jpg
    foto: [
      'img/pueblo-villar-de-peralonso.jpg',
      'Iglesia de Villar de Peralonso. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamaba Villar de Pero Alonso: «villar» es pueblo en leonés y Pero Alonso, probablemente, quien dirigió la repoblación.',
      'En Sahelicejos hay un dolmen que conserva su cámara funeraria.',
      'Tuvo una mina de uranio desde los años cincuenta hasta los setenta, y durante buena parte del siglo XX fue un centro alfarero.',
      'Su iglesia está dedicada a la Asunción.'
    ],
    mon: {
      n: 'Dolmen de Sahelicejos',
      tipo: 'roca',
      epoca: 'Prehistoria',
      datos: [['Iglesia', 'La Asunción']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_Peralonso']]
  },
  Forfoleda: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Forfoleda.jpg
    foto: [
      'img/pueblo-forfoleda.jpg',
      'Iglesia de Forfoleda. Foto: Armunia · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Forfolera y pertenecía al cuarto de Armuña.',
      'Está dentro de la denominación de origen Tierra del Vino de Zamora, y todavía tiene bodegas familiares excavadas en la roca.',
      'Los capiteles de su iglesia tienen leones con una sola cabeza, una arpía y un basilisco con dos águilas.',
      'El nombre vendría del latín «malas hojas» o «falsas hojas»: hojarasca, en una palabra.',
      'Los capiteles románicos de la iglesia recuerdan a los de San Martín, en Salamanca, y sus hojas en círculos, a la Catedral Vieja.'
    ],
    mon: {
      n: 'Iglesia de Santo Tomás',
      tipo: 'iglesia',
      epoca: 'Siglo XII',
      estilo: 'Románico',
      datos: [['Fiestas', 'Santa Isabel, primer fin de semana de julio']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Forfoleda'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Sanchotello: {
    // https://commons.wikimedia.org/wiki/File:SA-Sanchotello_calle_mayor.jpg
    foto: [
      'img/pueblo-sanchotello.jpg',
      'Calle Mayor de Sanchotello. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:SA-Sanchotello_panor%C3%A1mica.jpg
      [
        'galeria/sanchotello-2.jpg',
        'Tejados de Sanchotello y el monte de Piquitos. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Los censos del siglo XIX lo escribían Sancho Tello.',
      'Desde 1209 formó parte de la Comunidad de Villa y Tierra de Béjar.',
      'El 31 de mayo se bendicen los campos en la Peña de los Frailes. Madoz escribió en 1849 que no había en él «nada que merezca describirse».',
      'Compartía estación de tren con el vecino Fresnedoso.',
      'El 13 de septiembre se sube al Cristo del Humilladero en procesión, y baja una semana después.',
      'Aquí la calva se juega mucho, como en Sorihuela, Valbuena o Puente del Congosto.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      datos: [['Fiestas', 'La Asunción (15 de agosto) y Cristo del Humilladero (14 de septiembre)']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sanchotello']]
  },
  'Alba de Yeltes': {
    cur: [
      'En el siglo XV se llamaba Aldeadalva.',
      'Felipe IV dio a Luis Nieto de Silva el título de conde de Alba de Yeltes, y el pueblo pasó a ser cabeza de condado.',
      'Celebra a los Santos Ángeles Custodios el 2 de octubre.',
      'Dos primos del pueblo crían «minibueyes», becerros mansos de pocos meses con los que hacen encierros para niños.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      epoca: 'Portada de finales del siglo XV',
      datos: [['Pila bautismal', 'Granito, quizá del siglo XVI']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Alba_de_Yeltes'],
      [
        'La Gaceta de Salamanca (12/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/minibueyes-puesto-moda-20260911125659-nt.html'
      ]
    ]
  },
  'Sieteiglesias de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Sieteiglesias_de_Tormes.jpg
    foto: [
      'img/pueblo-sieteiglesias-de-tormes.jpg',
      'Iglesia de Sieteiglesias de Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Siet Ecclesias; en el siglo XV ya era Sieteiglesias.',
      'Pertenecía al cuarto de Allende el Río, de la jurisdicción de Alba de Tormes.',
      'Madoz habla en 1849 de un priorato de los jerónimos de Alba y de una laguna cercana a la que achacaban enfermedades.',
      'Por San Gervasio y San Protasio, en junio, se reparten cerezas: más de 60 kilos en 2026. Recuerda a los mozos de la Sierra, que venían a trabajar al campo y las traían de regalo.',
      'En esas mismas fiestas hay un mercado romano, con vecinos vestidos de Baco, Diana o Júpiter.'
    ],
    mon: {
      n: 'Iglesia de San Gervasio y San Protasio',
      tipo: 'iglesia',
      datos: [['Pedanía', 'Pedro Martín']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Sieteiglesias_de_Tormes'],
      [
        'La Gaceta de Salamanca (19/6/2026)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-repartido-kilos-cerezas-dia-grande-fiestas-20260619183023-ga.html'
      ],
      [
        'La Gaceta de Salamanca (21/6/2026)',
        'https://www.lagacetadesalamanca.es/provincia/dioses-romanos-invaden-sieteiglesias-tormes-20260621200603-ga.html'
      ]
    ]
  },
  'San Muñoz': {
    // https://commons.wikimedia.org/wiki/File:Vista_de_la_Iglesia_Parroquial_de_San_Muñoz_al_atardecer.jpg
    foto: [
      'img/pueblo-san-munoz.jpg',
      'La iglesia de San Muñoz al atardecer. Foto: Supertoci · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de Sancho Muñoz, acortado con el tiempo.',
      'El 17 de noviembre de 1812 hubo un combate junto al río Huebra entre los aliados y los franceses. Sus jóvenes se llaman a sí mismos «Hijos del Huebra».',
      'Su torre del reloj, en la plaza, es de 1897. El Cristo de la Buena Muerte, de finales del siglo XVI, podría ser de Juan de Juni o de su taller.',
      'Muñoz, el siguiente pueblo río abajo, podría deber su nombre a la misma familia.'
    ],
    mon: {
      n: 'Torre del Reloj',
      tipo: 'torre',
      epoca: '1897',
      datos: [['Iglesia', 'San Juan Bautista, en el Teso del Calvario']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/San_Mu%C3%B1oz']]
  },
  'Casillas de Flores': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_casillas.jpg
    foto: [
      'img/pueblo-casillas-de-flores.jpg',
      'Iglesia de Casillas de Flores. Foto: Lanchas David · CC BY-SA 2.5 · Wikimedia Commons'
    ],
    cur: [
      'Alfonso VI de León la fundó a finales del siglo XI con categoría de villa.',
      'Cuando Portugal se quedó el Riba Côa en 1297, el pueblo pasó a ser frontera. Forcalhos, ya en Portugal, está a 8 kilómetros.',
      'En los años sesenta se explotaron minas de uranio y estaño cerca del pueblo, y la población se duplicó.',
      'De familia de Casillas era el ganadero José Pinto (1961-2019), conocido por los concursos Saber y Ganar y ¡Boom!.'
    ],
    mon: {
      n: 'Dolmen de la Casa del Moro',
      tipo: 'roca',
      epoca: 'Prehistoria',
      datos: [['Fiestas', 'Santa Cruz (3 de mayo) y San Mauro (15 de agosto)']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Casillas_de_Flores']]
  },
  Tardáguila: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Tardáguila.jpg
    foto: [
      'img/pueblo-tardaguila.jpg',
      'Iglesia de Tardáguila. Foto: Juan laso · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamaba Oterdaguila (1265) u Otero del Águila (1240): el otero del águila.',
      'Según la tradición, los Reyes Católicos regalaron en 1503 la alquería de Espino-Arcillo al Gran Capitán.',
      'Vecinos de Tardáguila y Arcediano encontraron la imagen de Santa Engracia en la raya entre los dos pueblos, y los de Tardáguila se la llevaron con sus bueyes.',
      'Hacia 1880 el marqués de la Mina mandó excavar en Arcillo, y a mediados del siglo XX apareció allí un cementerio con sarcófagos de granito.',
      'En Arcillo quedan la ermita de San Andrés y los restos de dos casas.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      estilo: 'De origen románico',
      datos: [['Patrón', 'San Pedro ad Víncula, 1 de agosto']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Tard%C3%A1guila']]
  },
  Valdecarros: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Valdecarros.jpg
    foto: [
      'img/pueblo-valdecarros.jpg',
      'Iglesia de Valdecarros. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Pertenecía al cuarto de Cantalberque, de la jurisdicción de Alba de Tormes.',
      'Madoz le contaba en 1849 95 casas «de mediana construcción».',
      'Su patrón es San Vicente Mártir, el 22 de enero; su escudo y su bandera se aprobaron en 2012.',
      'El 28 de diciembre los quintos hacen «La Horca»: un reo y un verdugo llegan a la plaza en burro, y en el juicio se repasa en verso lo que ha pasado en el pueblo durante el año.'
    ],
    mon: {
      n: 'Iglesia de San Vicente Mártir',
      tipo: 'iglesia',
      datos: [['Fiesta', 'San Vicente, 22 de enero']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valdecarros_(Salamanca)'],
      [
        'La Gaceta de Salamanca (28/12/2024)',
        'https://www.lagacetadesalamanca.es/provincia/celebrado-horca-valdecarros-tradicion-unica-castilla-leon-20241228204731-ga.html'
      ],
      [
        'La Gaceta de Salamanca (27/12/2025)',
        'https://www.lagacetadesalamanca.es/provincia/siglo-tradicion-valdecarros-20251227175540-nt.html'
      ]
    ]
  },
  'Horcajo Medianero': {
    // https://commons.wikimedia.org/wiki/File:Horcajo_Medianero-torreón.jpg
    foto: [
      'img/pueblo-horcajo-medianero.jpg',
      'Torre del reloj de Horcajo Medianero. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su «Medianero» le viene de estar en la vieja frontera entre los reinos de León y Castilla. En el siglo XIII se escribía Forcajo.',
      'Perteneció al alfoz de Alba de Tormes.',
      'Madoz le contaba en 1847 525 habitantes, 142 casas y una escuela con 54 niños, y citaba la ermita de Nuestra Señora de Valdegimena.',
      'Madoz situaba la ermita de Nuestra Señora de Valdejimena en el despoblado de Sancho Pedro de Abajo, entre fuentes «de aguas muy crudas».'
    ],
    mon: { n: 'Ermita de Nuestra Señora de Valdejimena', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Horcajo_Medianero']]
  },
  Torresmenudas: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Torresmenudas_01.jpg
    foto: [
      'img/pueblo-torresmenudas.jpg',
      'Iglesia de San Román Mártir, en Torresmenudas. Foto: Armunia · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'El fuero que Fernando II de León dio a Ledesma en 1161 ya la nombra como Torres Menudas.',
      'En el Teso del Cuerno, en la raya con Forfoleda, hubo un poblado de la Edad del Bronce.',
      'El Lunes de Aguas sacan en procesión a la Virgen de la Paz y por la tarde comen el hornazo en el monte. Dicen que se llama así porque ese día solía llover mucho.',
      'En la portada románica de su iglesia hay sapos, aves, un pez, un león y un hombre agarrado a una rama.'
    ],
    mon: {
      n: 'Iglesia de San Román',
      tipo: 'iglesia',
      epoca: 'Portada del siglo XII; torre del XVII',
      estilo: 'Románico',
      datos: [['Protección', 'Bien de Interés Cultural']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Torresmenudas'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Anaya de Alba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_de_Anaya_de_Alba.jpg
    foto: [
      'img/pueblo-anaya-de-alba.jpg',
      'Iglesia de San Pedro, en Anaya de Alba. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Ya se llamaba Anaya en el siglo XIII. El nombre podría venir del árabe an-nahya, «agua estancada».',
      'Madoz lo describía en 1845 en una llanura pantanosa, con un solo pozo para todo el pueblo; en verano tenían que pedir agua a los vecinos.',
      'El 14 de septiembre el Santo Cristo del Ámparo sale de su ermita del cementerio hasta la iglesia. Aquí nació el poeta Adares (1923-2001).',
      'Otra teoría dice que Anaya viene del vasco «anaia», el hermano.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Anaya_de_Alba']]
  },
  'Bóveda del Río Almar': {
    // https://commons.wikimedia.org/wiki/File:Puente_sobre_el_río_Almar_en_Bóveda_del_Río_Almar.jpg
    foto: [
      'img/pueblo-boveda-del-rio-almar.jpg',
      'Puente sobre el Almar, en Bóveda del Río Almar. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_en_la_calle_Salas_Pombo_en_B%C3%B3veda_del_R%C3%ADo_Almar.jpg
      [
        'galeria/boveda-del-rio-almar-2.jpg',
        'Plaza de la calle Salas Pombo, en Bóveda del Río Almar. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Un documento de Alfonso VI del 30 de diciembre de 1107 ya la cita como «Bovatam, in rivulum de Almar».',
      'Hasta 1833 perteneció a la Comunidad de Villa y Tierra de Ávila y a su obispado.',
      'Su patrona es la Virgen de las Angustias, el 15 de septiembre.',
      'En septiembre de 2026 reunió a las artesanas y productoras de la zona en el primer encuentro «Raíces Creadoras».',
      'Los vecinos conservan la costumbre de hacer jabón en casa. Con una foto de ese trabajo se presentaron a un concurso de pueblos.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de las Angustias',
      tipo: 'iglesia',
      datos: [['Fiesta', '15 de septiembre']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/B%C3%B3veda_del_R%C3%ADo_Almar'],
      [
        'La Gaceta de Salamanca (18/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/boveda-rio-almar-acoge-encuentro-artesanas-productoras-20260918092708-nt.html'
      ],
      [
        'La Gaceta de Salamanca (24/8/2026)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/concurso-pueblo-boveda-rio-almar-herencia-espuma-20260822060000-nt.html'
      ]
    ]
  },
  'Valdefuentes de Sangusín': {
    // https://commons.wikimedia.org/wiki/File:Valdefuentes_de_Sangusín_-_vista_xeral.jpg
    foto: [
      'img/pueblo-valdefuentes-de-sangusin.jpg',
      'Vista de Valdefuentes de Sangusín. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media el río Sangusín se llamaba Salgosin, que vendría de «abundante en sauces».',
      'Se conserva una estatua-menhir de hacia 2300-1900 a. C., hoy en el Museo de Salamanca.',
      'Su iglesia gótica tiene una torre de 25 metros con una escalera de caracol de 53 pasos.',
      'No le puede ir mejor el nombre: tiene decenas de fuentes, como la de la Clica, la del Beso, la de Machaculos o el Caño de tía Tila.',
      'La bóveda de su iglesia, estrellada y muy alta, tiene el mismo dibujo que la de La Fregeneda.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      estilo: 'Gótico',
      datos: [['Patrona', 'Virgen del Carrascal, en su ermita']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valdefuentes_de_Sangus%C3%ADn'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Pitiegua: {
    // https://commons.wikimedia.org/wiki/File:Pitiegua,_Iglesia_de_San_Miguel_Arcángel.jpg
    foto: [
      'img/pueblo-pitiegua.jpg',
      'Iglesia de San Miguel Arcángel, en Pitiegua. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El yacimiento de Nava Grande demuestra que ya había gente aquí en época romana.',
      'Wellington se alojó en Pitiegua y escribió cartas desde allí el 7 y el 8 de noviembre de 1812.',
      'Su apeadero de tren empezó a funcionar en 1877, con la línea de Salamanca a Medina del Campo.',
      'En la «Laguna de las Tencas», donde está el yacimiento de Nava Grande, aparecieron cerámicas y tejas romanas. La iglesia de San Miguel tiene origen mudéjar.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Siglos XII y XIII, muy reformada',
      estilo: 'Mudéjar',
      datos: [['Fiestas', 'San Miguel (29 de septiembre) y San Sebastián (20 de enero)']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pitiegua'],
      [
        'Salamanca24horas (7/9/2020)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/localidad-armunesa-pitiegua-elegida-municipio'
      ]
    ]
  },
  'Peralejos de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Peralejos_de_Abajo.jpg
    foto: [
      'img/pueblo-peralejos-de-abajo.jpg',
      'Iglesia de la Asunción, en Peralejos de Abajo. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamaba Perreleios o Perrelegio, por lo pedregoso del terreno; en 1169 ya sale en un documento de Fernando II.',
      'Fue señorío de la Orden de Santiago desde el siglo XII hasta 1873.',
      'Fue un pueblo alfarero hasta los años setenta. Por San Blas, el 3 de febrero, se bendicen las gargantillas, que protegen la garganta.',
      'En el siglo XIII era Perreleios «de Yuso», que quería decir de abajo.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Peralejos_de_Abajo']]
  },
  Armenteros: {
    // https://commons.wikimedia.org/wiki/File:Armenteros-iglesia.jpg
    foto: [
      'img/pueblo-armenteros.jpg',
      'Iglesia de Armenteros. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre vendría de su fundador, un tal Godumer Armentero.',
      'Perteneció a la Comunidad de Villa y Tierra de Ávila, y a su diócesis hasta 1959.',
      'En la finca de Pero Fuertes hubo un monasterio visigodo o tardorromano. Su caño de Íñigo Blasco, de granito, es de 1903.',
      'En su término hay restos megalíticos y romanos.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora del Rosario',
      tipo: 'iglesia',
      datos: [['Fiesta', 'Primer domingo de octubre']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Armenteros']]
  },
  'Monterrubio de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Monterrubio_de_la_Sierra.jpg
    foto: [
      'img/pueblo-monterrubio-de-la-sierra.jpg',
      'Iglesia de Monterrubio de la Sierra. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Monte Ruvio y pertenecía al cuarto de Peña del Rey.',
      'Madoz cuenta en 1848 que su parroquia estaba dedicada a Santo Tomás; hoy es la de San Miguel Arcángel.',
      'Su patrón es San Juan Bautista.',
      'En la iglesia se puede ver un «Descendimiento» de casi tres metros, obra de Guillermo Otero, que lo pintó en 2024 para terminar la carrera de Bellas Artes.'
    ],
    mon: { n: 'Iglesia de San Miguel Arcángel', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Monterrubio_de_la_Sierra'],
      [
        'La Gaceta de Salamanca (13/5/2026)',
        'https://www.lagacetadesalamanca.es/provincia/iglesia-monterrubio-sierra-acoge-obra-descendimiento-guillermo-20260513190952-nt.html'
      ]
    ]
  },
  'El Pino de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Lorenzo.jpg
    foto: [
      'img/pueblo-el-pino-de-tormes.jpg',
      'Iglesia de San Lorenzo, en El Pino de Tormes. Foto: Rebe de Winter · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba solo El Pino y pertenecía al cuarto de Baños.',
      'Su otro núcleo es Zaratán.',
      'Madoz lo describía en 1849 con 34 casas, el cementerio en lo alto del pueblo y un arroyo llamado Alameda.',
      'Se quedó sin pino en noviembre de 2023: la borrasca Ciarán derribó el que había frente a la iglesia, de unos 15 metros.'
    ],
    mon: { n: 'Iglesia de San Lorenzo', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Pino_de_Tormes'],
      [
        'La Gaceta de Salamanca (2/11/2023)',
        'https://www.lagacetadesalamanca.es/provincia/viento-derriba-pino-frente-iglesia-pino-tormes-20231102092103-nt.html'
      ]
    ]
  },
  'Campillo de Azaba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Sebastián,_Campillo_de_Azaba.jpg
    foto: [
      'img/pueblo-campillo-de-azaba.jpg',
      'Iglesia de San Sebastián, en Campillo de Azaba. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Madoz lo llamaba en 1846 «Campillo de Ciudad Rodrigo o de Azaba», y decía que lo combatían todos los vientos.',
      'En su término está el despoblado medieval de Martinfernando; el pueblo de hoy es de la Edad Moderna.',
      'Celebra San Antonio del 12 al 14 de junio y San Sebastián el 20 de enero.',
      '«Campillo» no es aquí un campo pequeño, sino un claro sin árboles en medio de tierras de monte.',
      'Su iglesia es del siglo XX, y tiene plaza de toros.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Campillo_de_Azaba']]
  },
  'San Pedro del Valle': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_del_Valle.jpg
    foto: [
      'img/pueblo-san-pedro-del-valle.jpg',
      'Iglesia de San Pedro del Valle. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació en el siglo XIV con el nombre de El Balle.',
      'Tiene una fuente románica.',
      'En su pedanía de Carrascal de Velambélez está la iglesia de Nuestra Señora del Castillo.',
      'Por San Pedro, los niños se sientan en el suelo y los pendones, los estandartes y las andas les pasan por encima de la cabeza. Es para protegerlos todo el año.'
    ],
    mon: {
      n: 'Fuente románica',
      tipo: 'roca',
      estilo: 'Románico',
      datos: [['Iglesia', 'San Pedro Apóstol']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/San_Pedro_del_Valle'],
      [
        'La Gaceta de Salamanca (29/6/2025)',
        'https://www.lagacetadesalamanca.es/provincia/tradiciones-pie-letra-san-pedro-valle-20250629210327-ga.html'
      ]
    ]
  },
  'Vega de Tirados': {
    // https://commons.wikimedia.org/wiki/File:Fuente_en_Vega_de_Tirados.jpg
    foto: [
      'img/pueblo-vega-de-tirados.jpg',
      'Fuente de Vega de Tirados. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media aparecen por separado Vega y Tyrados.',
      'En Tirados de la Vega quedan las ruinas de la iglesia románica de San Miguel, abandonada a finales del siglo XIX.',
      'En su iglesia se guarda el Cristo de las Aguas, su patrón.',
      'El ayuntamiento es de 1876 y se hizo para casi todo: también fue archivo, cárcel y escuela para 75 niños.',
      'Por las calles hay murales pintados por alumnos de Bellas Artes, del certamen VegArte, que empezó en 2018.',
      'En 2026 el obispado cedió por 50 años al Ayuntamiento la iglesia arruinada de San Miguel, para que pueda salvarla.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      datos: [['Patrón', 'Cristo de las Aguas']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Vega_de_Tirados'],
      [
        'La Gaceta de Salamanca (2/3/2026)',
        'https://www.lagacetadesalamanca.es/provincia/buscamos-recuperar-sentimientos-identidad-pertenencia-vecinos-20260301063000-nt.html'
      ],
      [
        'Salamanca24horas (27/1/2018)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/vega-tirados-presenta-primer-certamen'
      ],
      [
        'La Gaceta de Salamanca (9/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/tirados-vega-acuerda-cesion-iglesia-20261209200442-nt.html'
      ]
    ]
  },
  'Villaseco de los Gamitos': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Villaseco_de_los_Gamitos.jpg
    foto: [
      'img/pueblo-villaseco-de-los-gamitos.jpg',
      'Iglesia de San Vicente Mártir, en Villaseco de los Gamitos. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamaba Villarseco: «villar» es pueblo en leonés. Perdió la erre y después ganó el «de los Gamitos».',
      'Desde el siglo XII perteneció al alfoz de Ledesma.',
      'Conserva fragua, lavaderos, molinos de agua y el dolmen de Muélledes o Casa del Moro.',
      'Madoz le contaba cien casas y citaba una ermita de Nuestra Señora del Castillo. De su cura dependía también Encina de San Silvestre.'
    ],
    mon: {
      n: 'Dolmen de Muélledes',
      tipo: 'roca',
      epoca: 'Prehistoria',
      datos: [['Iglesia', 'San Vicente']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villaseco_de_los_Gamitos']]
  },
  Alconada: {
    // https://commons.wikimedia.org/wiki/File:Alconada,_vista_población.jpg
    foto: [
      'img/pueblo-alconada.jpg',
      'Vista de Alconada. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1244 se escribía Archonata. Vendría de «arcón», un mojón de lindes; lo de «halcón» es etimología popular.',
      'Estuvo ligada a la casa de Alba en la Edad Media y la Moderna.',
      'Su iglesia tiene un retablo del siglo XVIII y pinturas del XVI. Celebra el 29 de junio y San Bartolo, el 24 de agosto.',
      'A principios del siglo XV pertenecía al cuarto de Rialmar, y en 1826 Miñano ya la llamaba Alconada.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Alconada']]
  },
  'Calzada de Don Diego': {
    // https://commons.wikimedia.org/wiki/File:Calzada_de_Don_Diego_03_by-dpc.jpg
    foto: [
      'img/pueblo-calzada-de-don-diego.jpg',
      'Una calle de Calzada de Don Diego. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Caniellas de Calçada y pertenecía al cuarto de Baños.',
      'Su pedanía de El Tejado era en el siglo XIII El Tellado, y allí está el castillo de El Tejado.',
      'Madoz cuenta en 1846 que tenía una posada y una ermita de Nuestra Señora de Belén.',
      'Conserva un torreón y la antigua estación de tren, entre Calzada y Castrejón.'
    ],
    mon: {
      n: 'Castillo de El Tejado',
      tipo: 'torre',
      datos: [['Iglesia', 'Santo Domingo de Guzmán']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Calzada_de_Don_Diego']]
  },
  'Pedrosillo de Alba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Pedro_en_Pedrosillo_de_Alba_ábside.jpg
    foto: [
      'img/pueblo-pedrosillo-de-alba.jpg',
      'Ábside de la iglesia de San Pedro, en Pedrosillo de Alba. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Peidrosielo.',
      'Tras un saqueo castellano en 1196, Alfonso IX de León ayudó a recuperarlo; de entonces data el comienzo de su iglesia.',
      'A principios del siglo XX muchos vecinos emigraron a California y a las acerías de Youngstown, en Ohio.',
      'En el siglo XVI las bóvedas de su iglesia se cambiaron por un techo de madera a dos aguas.',
      'En la iglesia de Turra de Alba, del siglo XII, una restauración retiró el retablo barroco que tapaba el ábside.'
    ],
    mon: {
      n: 'Iglesia de San Pedro Apóstol',
      tipo: 'iglesia',
      epoca: 'Ábside del siglo XIII',
      estilo: 'Románico-mudéjar',
      datos: [['Pila bautismal', 'Siglo XII']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pedrosillo_de_Alba'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Guadramiro: {
    // https://commons.wikimedia.org/wiki/File:Torre_de_Guadramiro.jpg
    foto: [
      'img/pueblo-guadramiro.jpg',
      'Torre de Guadramiro. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre uniría el árabe wadi, río, con Ramiro II de León, que lo reconquistó tras la batalla de Simancas (939).',
      'Fue cabeza del señorío de Guadramiro. Diego de Torres Villarroel ambientó aquí una de sus obras.',
      'Su torre del siglo XIV es, según la Wikipedia, el único edificio de la provincia con pináculos con pomas.',
      'Hasta el siglo XIX hubo autores que creían que aquí estuvo Miróbriga. En el siglo XII ya era villa.'
    ],
    mon: {
      n: 'Torre de Guadramiro',
      tipo: 'torre',
      epoca: 'Siglo XIV',
      datos: [
        ['Altura', '23 metros'],
        ['Protección', 'Bien de Interés Cultural']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Guadramiro']]
  },
  'Encina de San Silvestre': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Encina_de_San_Silvestre.jpg
    foto: [
      'img/pueblo-encina-de-san-silvestre.jpg',
      'Iglesia de San Miguel, en Encina de San Silvestre. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Dependió del condado de Ledesma hasta el siglo XIX.',
      'Según algunos autores, aquí nació en 1468 el músico y poeta Juan del Encina, que habría tomado su nombre del pueblo.',
      'La ermita de la Virgen de la Peña del Castillo está en un cerro que ya estuvo habitado en la antigüedad. Tiene un atrio de columnas de granito y, al lado, una plaza de toros entre peñas. La romería es el primer fin de semana de septiembre.',
      'Tan suyo sienten a Juan del Encina que el escudo lleva una pluma, un pergamino y un tintero.'
    ],
    mon: {
      n: 'Iglesia de San Miguel',
      tipo: 'iglesia',
      datos: [['Comarca', 'Tierra de Ledesma']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Encina_de_San_Silvestre'],
      [
        'Junta de Castilla y León: ermita de la Peña del Castillo',
        'https://jcyl.es/jcyl/patrimoniocultural/TERPAT/SantuariosErmitasHumilladeros/index_htm_files/15-Pena%20del%20Castillo,%20Encina.pdf'
      ],
      [
        'La Gaceta de Salamanca (10/11/2024)',
        'https://www.lagacetadesalamanca.es/provincia/sentido-homenaje-juan-encina-encina-san-silvestre-20241110121036-ga.html'
      ]
    ]
  },
  'Pajares de la Laguna': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Pajares_de_La_Laguna.jpg
    foto: [
      'img/pueblo-pajares-de-la-laguna.jpg',
      'Iglesia de Pajares de la Laguna. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Pallares y pertenecía al cuarto de Armuña.',
      'El «de la Laguna» se le añadió en 1916, por una laguna que tuvo hasta mediados del siglo XX.',
      'Su iglesia románica se hundió en 1943; la de hoy se inauguró el 26 de mayo de 1946 en el mismo solar.',
      'En agosto sale en procesión el Cristo de la Piedad, del siglo XVII, y los vecinos lo esperan a la puerta de casa para hacerle sus «mandas», casi siempre por la salud. La costumbre pasa de los tres siglos.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: '1946',
      datos: [['Arquitecto', 'Francisco Gil y González']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pajares_de_la_Laguna'],
      [
        'La Gaceta de Salamanca (22/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/pajares-laguna-honra-tradiciones-centenarias-20260822214404-ga.html'
      ]
    ]
  },
  'Horcajo de Montemayor': {
    // https://commons.wikimedia.org/wiki/File:Puente_Sangusín_Horcajo.jpg
    foto: [
      'img/pueblo-horcajo-de-montemayor.jpg',
      'Puente sobre el Sangusín, en Horcajo de Montemayor. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Calle_Regajo_desde_Plaza_del_Ca%C3%B1o.jpg
      [
        'galeria/horcajo-de-montemayor-2.jpg',
        'Calle Regajo, en Horcajo de Montemayor. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Está en la horca que forman el arroyo Valtornero y el río Sangusín. Lo de Montemayor viene del concejo al que perteneció desde 1227.',
      'Junto al Sangusín tiene puente, molino rehabilitado y unas tumbas que podrían ser visigodas.',
      'Uno de sus rincones se llama el Recó de la Poca Sangre. Celebra San Pedro el 29 de junio.',
      'Conserva su losa, el lavadero, y el potro donde se herraba a los animales.',
      'A la entrada desde Béjar está la ermita del Humilladero.'
    ],
    mon: { n: 'Iglesia de San Pedro', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Horcajo_de_Montemayor']]
  },
  Cordovilla: {
    // https://commons.wikimedia.org/wiki/File:Cordovilla,_Iglesia_parroquial_de_Cordovilla.jpg
    foto: [
      'img/pueblo-cordovilla.jpg',
      'Iglesia de Cordovilla. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Cordoviella y pertenecía al cuarto de Villoria.',
      'En la madrugada del 24 al 25 de julio, los mozos dejan ramas de chopo en las ventanas de las solteras, que les responden con embutido, vino y pastas.',
      'Madoz cuenta en 1847 que la casa del ayuntamiento servía también de cárcel.',
      'El 25 de julio la procesión de Santiago pasa entre las ramas de chopo que adornan las calles.',
      'El 15 de mayo, por San Isidro, son «las fiestas chicas»: los agricultores invitan a vino y aperitivo.'
    ],
    mon: {
      n: 'Iglesia de Santiago',
      tipo: 'iglesia',
      datos: [['Fiesta', 'Santiago, 25 de julio']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cordovilla_(Salamanca)']]
  },
  'Membribe de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Castillo_de_Navagallega.jpg
    foto: [
      'img/pueblo-membribe-de-la-sierra.jpg',
      'Castillo de Navagallega, en Membribe de la Sierra. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Benvibre, lo que hace pensar que lo repoblaron gentes de Bembibre, en el Bierzo.',
      'En Navagallega quedan las ruinas del castillo de Santa Cruz, del siglo X, que mandó levantar Ramiro II de León.',
      'Navagallega se unió a Membribe hacia 1850. Su iglesia de las Nieves es tardorrománica.',
      'La iglesia del pueblo es del siglo XVI y está en ruinas, sobre otra de hacia el XIII.',
      'Las fiestas de San Roque empiezan el 16 de agosto y acaban con una gran paella en la plaza.'
    ],
    mon: {
      n: 'Castillo de Santa Cruz',
      tipo: 'torre',
      epoca: 'Siglo X',
      datos: [['Protección', 'Bien de Interés Cultural']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Membribe_de_la_Sierra']]
  },
  'Sardón de los Frailes': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Sardón_de_los_Frailes.jpg
    foto: [
      'img/pueblo-sardon-de-los-frailes.jpg',
      'Iglesia de San Pedro Apóstol, en Sardón de los Frailes. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El «de los Frailes» le viene de su señorío: desde el siglo XIV fue de los dominicos de San Esteban de Salamanca, hasta el siglo XIX.',
      'Perteneció al alfoz de Ledesma.',
      'Madoz lo describía en 1849 con unas 40 casas en dos barrios y una ermita de Santa Ana.',
      'Desde 2018, una marcha recorre las orillas del embalse de Almendra, entre peñas a las que el agua lleva medio siglo dando forma.',
      'Aunque es muy pequeño, tiene piscina climatizada y pabellón de deportes.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      epoca: 'Portada medieval',
      datos: [['Señorío', 'Dominicos de San Esteban']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Sard%C3%B3n_de_los_Frailes'],
      [
        'Salamanca24horas (9/4/2018)',
        'https://www.salamanca24horas.com/provincia/vitigudino-arribes-abadengo/sardon-frailes-suma-marchas-secretos'
      ],
      [
        'Salamanca24horas (31/1/2018)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/sardon-frailes-abre-turismo-deportivo'
      ]
    ]
  },
  'Tejeda y Segoyuela': {
    // https://commons.wikimedia.org/wiki/File:Castillo_de_Tejeda_01_by-dpc.jpg
    foto: [
      'img/pueblo-tejeda-y-segoyuela.jpg',
      'Castillo de Tejeda. Foto: David Perez · CC BY 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Tejeda vendría de «bosque de tejos»; Segoyuela, del celta: segos, «victoria», y briga, «ciudad».',
      'Hacia 1450 Fernando de Texeda vació Navarredonda y se llevó a sus vecinos a Tejeda. Cuando el corregidor de Salamanca llamó a concejo, no apareció ningún hombre.',
      'El corregidor mandó derribar la horca del señor; la tradición la sitúa en el Teso de la Horca.',
      'Tejeda se nombra por primera vez, como Teyeda, el 9 de junio de 1220. En 1355 Pedro I dio su señorío a Alfonso Pérez de Tejeda.'
    ],
    mon: {
      n: 'Castillo de Tejeda',
      tipo: 'torre',
      epoca: '1453',
      datos: [['Convento', 'San Antonio, de 1561']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Tejeda_y_Segoyuela']]
  },
  'La Encina': {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_La_Encina.jpg
    foto: [
      'img/pueblo-la-encina.jpg',
      'Vista de La Encina. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_y_fuente_en_La_Encina.jpg
      [
        'galeria/la-encina-2.jpg',
        'Plaza y fuente de La Encina. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En el siglo XII pertenecía al cabildo de la catedral de Ciudad Rodrigo; en el XVII se hizo villa.',
      'Apareció una inscripción romana con el nombre «TONCATIVS».',
      'Por San Antón, el 17 de enero, enciende una iluminaria. Tiene un mirador sobre los riscos del Águeda.',
      'En el Sierro Grande hay restos de la Edad del Cobre, y en El Olmo y El Encinar, de época romana.',
      'El 5 de febrero celebra las Águedas.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Encina_(Salamanca)']]
  },
  Fresnedoso: {
    // https://commons.wikimedia.org/wiki/File:Panorama_Fresnedoso.jpg
    foto: [
      'img/pueblo-fresnedoso.jpg',
      'Vista de Fresnedoso. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Según la tradición, el granito de sus canteras se llevó a Salamanca para adoquinar la Plaza Mayor.',
      'Su campanario está a unos 20 metros de la iglesia, que a su vez queda a 300 metros del pueblo.',
      'El Ventorro de Fresnedoso fue parada de correos y caballerizas en la Vía de la Plata.',
      'A sus vecinos los llaman «habilidosos», dicen que por tener el campanario separado de la iglesia y por su fama de canteros.'
    ],
    mon: {
      n: 'Iglesia de San Antonio Abad',
      tipo: 'iglesia',
      datos: [['Fiestas', '17 de enero y 14 de septiembre']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Fresnedoso']]
  },
  Moríñigo: {
    // https://commons.wikimedia.org/wiki/File:Moriñigo,_Iglesia_de_San_Pedro_Advincula.jpg
    foto: [
      'img/pueblo-morinigo.jpg',
      'Iglesia de San Pedro Advíncula, en Moríñigo. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Moronegro y pertenecía al cuarto de Villoria.',
      'En su término está el despoblado de Santidad.',
      'Celebra San Antonio de Padua el 13 de junio.',
      'Por las calles hay carteles con frases para pararse a pensar.'
    ],
    mon: {
      n: 'Iglesia de San Pedro ad Víncula',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [['Ermita', 'Santo Cristo de la Misericordia']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Mor%C3%AD%C3%B1igo'],
      [
        'La Gaceta de Salamanca (1/10/2026)',
        'https://www.lagacetadesalamanca.es/provincia/lucha-constante-dar-vida-pueblo-20260928050000-nt.html'
      ]
    ]
  },
  Aldeacipreste: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_la_Asunción_en_Aldeacipreste.jpg
    foto: [
      'img/pueblo-aldeacipreste.jpg',
      'Iglesia de la Asunción, en Aldeacipreste. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de Alfonso IX hacia 1227, dentro del concejo de Montemayor del Río.',
      'Su escudo lleva una becerra morucha y una cabeza de perro con un pan en la boca.',
      'Por San Roque, el 16 de agosto, los devotos pujan por llevar un varal de las andas del santo al entrar en la iglesia.',
      'Tras la procesión de San Roque se subastan las pernillas entre los devotos, y hay torneos de calva y de cartas.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeacipreste']]
  },
  'El Milano': {
    // https://commons.wikimedia.org/wiki/File:El_Milano_-_P1260633.jpg
    foto: [
      'img/pueblo-el-milano.jpg',
      'El Milano, con la espadaña de su iglesia. Foto: El Pantera · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su escudo, de 2007, lleva un milano negro volando.',
      'Está en La Ramajería, en la comarca de Vitigudino.',
      'El domingo de Pascua se come el hornazo en La Peña Gorda. Celebra San Antonio el 13 y el 14 de junio.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Purificación', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Milano']]
  },
  'Olmedo de Camaces': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Olmedo_de_Camaces.jpg
    foto: [
      'img/pueblo-olmedo-de-camaces.jpg',
      'Iglesia de Olmedo de Camaces. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de los olmos que tuvo y del campo de Camaces, alrededor del río.',
      'Un tornado derribó el único olmo de la plaza, el que daba nombre al pueblo, tras unos 250 años.',
      'Los reyes de León dieron El Abadengo a la Orden del Temple. Su escudo lleva el olmo, la bandera de San Jorge y el puente viejo.',
      'El retablo mayor de su iglesia, del siglo XVIII, tiene grietas. En 2025 las Cortes de Castilla y León aprobaron pedir que se restaure.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Olmedo_de_Camaces'],
      [
        'La Gaceta de Salamanca (21/3/2025)',
        'https://www.lagacetadesalamanca.es/provincia/aprobada-restauracion-retablo-olmedo-camaces-20250321201750-nt.html'
      ]
    ]
  },
  'Añover de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Vista_general_de_Añover_de_Tormes.jpg
    foto: [
      'img/pueblo-anover-de-tormes.jpg',
      'Vista de Añover de Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El 18 de noviembre de 1609 Felipe III creó el condado de Añover de Tormes.',
      'El primer conde fue Juan Niño de Guevara, hermano del inquisidor general Fernando Niño de Guevara.',
      'Su patrona es Santa Elena.'
    ],
    mon: { n: 'Iglesia de la Santa Cruz', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/A%C3%B1over_de_Tormes']]
  },
  Fuenteliante: {
    // https://commons.wikimedia.org/wiki/File:FUENTELIANTE_10.jpg
    foto: [
      'img/pueblo-fuenteliante.jpg',
      'Charca en la dehesa de Fuenteliante. Foto: Gelomadrid15 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XV se llamaba Fuentelifante.',
      'El pueblo se quedó vacío y en 1784 lo repoblaron veinte familias de Olmedo de Camaces, Bañobárez y antiguos renteros.',
      'Madoz le contaba en 1847 tres molinos harineros y unas 1700 cabezas de ganado lanar fino.',
      'Hacia 2023 nació un niño en el pueblo. Era el primero en más de 25 años.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Fuenteliante'],
      [
        'La Gaceta de Salamanca (16/1/2024)',
        'https://www.lagacetadesalamanca.es/provincia/siglo-xiv-curioso-pueblo-salamanca-vislumbra-regreso-20240116104034-nt.html'
      ]
    ]
  },
  'Carrascal del Obispo': {
    // https://commons.wikimedia.org/wiki/File:091004_1429_6724_Sa_Carrascal_T91.jpg
    foto: [
      'img/pueblo-carrascal-del-obispo.jpg',
      'Carrascal del Obispo, desde La Costera. Foto: Juan Pablo Zumel Arranz · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llamaba Aldea del Obispo. El apellido le viene de que Alfonso VII lo donó al obispo de Salamanca el 3 de enero de 1136.',
      'En el siglo XV ya era Carrascal del Obispo. Perteneció al cuarto de Corvacera.',
      'Dos de sus plazas recuerdan a vecinos queridos: el médico Luis Fernando Mateos y Manuel Díaz, párroco durante más de cincuenta años.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Carrascal_del_Obispo'],
      [
        'Salamanca24horas (22/8/2021)',
        'https://www.salamanca24horas.com/provincia/carrascal-obispo-renombra-plazas-honor'
      ]
    ]
  },
  'La Orbada': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_La_Orbada_campanario.jpg
    foto: [
      'img/pueblo-la-orbada.jpg',
      'Campanario de la iglesia de La Orbada. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Lorvada y pertenecía al cuarto de Armuña.',
      'Su patrón es San Miguel Arcángel y su patrona, Nuestra Señora de la Encarnación.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Orbada']]
  },
  'Fresno Alhándiga': {
    // https://commons.wikimedia.org/wiki/File:Fresno_Alhándiga_01.jpg
    foto: [
      'img/pueblo-fresno-alhandiga.jpg',
      'Una calle de Fresno Alhándiga. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En su término se libró en 939 la batalla de Alhandega, que ganó Ramiro II de León.',
      'El nombre de Fresno no aparece hasta el siglo XIV, cuando se repobló el despoblado de Alhandega.',
      'Madoz cuenta en 1847 que en su arroyo había truchas y anguilas. Celebra la Santa Cruz el 3 y el 4 de mayo.',
      'En diciembre hace una matanza tradicional que se sostiene con voluntarios. En 2025 comieron 280 personas.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      datos: [['Ermita', 'San Isidro']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Fresno_Alh%C3%A1ndiga'],
      [
        'La Gaceta de Salamanca (6/12/2025)',
        'https://www.lagacetadesalamanca.es/provincia/fresno-alhandiga-homenajea-voluntarios-matanza-tradicional-20251206175008-ga.html'
      ]
    ]
  },
  Zamayón: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Zamayón.jpg
    foto: ['img/pueblo-zamayon.jpg', 'Iglesia de Zamayón. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Su nombre vendría de «cima», a través de Cimayón, por el pequeño cerro donde se asienta.',
      'En 1136 Alfonso VII lo dio al obispado de Salamanca; después fue de la encomienda de la Orden de San Juan.',
      'Madoz describe en 1850 la casa palacio de la antigua encomienda y la ermita de San Miguel, que había sido su parroquia.',
      'En Soria hay un Zamajón, y su nombre tendría el mismo origen.',
      'La encomienda de Zamayón llegaba hasta la dehesa de Valencia de la Encomienda, en Valdelosa.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      datos: [['Ermita', 'San Miguel']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Zamay%C3%B3n']]
  },
  'Narros de Matalayegua': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_la_Purificación,_Narros_de_Matalayegua_01.jpg
    foto: [
      'img/pueblo-narros-de-matalayegua.jpg',
      'Iglesia de la Purificación, en Narros de Matalayegua. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIV aparece como Naharros.',
      'Madoz cuenta en 1849 que por el pueblo pasaba la calzada de Ciudad Rodrigo a Alba de Tormes.',
      'Su término creció en 1857 con Cortos de la Sierra y Peralejos de Solís, y en 1877 con Íñigo.',
      'Sus pedanías ya existían en el siglo XIII: Íñigo era Enego y Peralejos de Solís, Perreleios.'
    ],
    mon: {
      n: 'Iglesia de la Purificación',
      tipo: 'iglesia',
      datos: [['Pedanías', 'Ocho núcleos y dos despoblados']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Narros_de_Matalayegua']]
  },
  'Robliza de Cojos': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santo_Domingo_de_Guzmán,_Robliza_de_Cojos_01.jpg
    foto: [
      'img/pueblo-robliza-de-cojos.jpg',
      'Iglesia de Santo Domingo de Guzmán, en Robliza de Cojos. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media eran Roveriza (Robliza), Coxes de Iohan Thome (Cojos) y Munno Donno (San Fernando).',
      'En septiembre de 1936, en el Campo del Hospicio de la finca de San Fernando, el general Franco fue nombrado jefe del Estado.',
      'Madoz lo describía en 1849 con unas 50 casas y una escuela con 30 niños.',
      'Cojos y Robliza se juntaron hacia 1850: uno puso 67 habitantes y el otro, 166.'
    ],
    mon: {
      n: 'Iglesia de Santo Domingo de Guzmán',
      tipo: 'iglesia',
      datos: [['Pedanías', 'Cojos de Robliza y San Fernando']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Robliza_de_Cojos']]
  },
  Valdelageve: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Valdelageve.jpg
    foto: [
      'img/pueblo-valdelageve.jpg',
      'Vista de Valdelageve. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de Alfonso IX hacia 1227, dentro del concejo de Montemayor del Río.',
      'Está en el límite sur de la provincia, junto a Extremadura. En 1849 producía vino, aceite, centeno y lino.',
      'Las fiestas de los Mártires eran el 20 de enero; ahora se celebran en agosto para que puedan venir los emigrados.'
    ],
    mon: {
      n: 'Iglesia de San Fabián y San Sebastián',
      tipo: 'iglesia',
      datos: [['Fiestas', 'Los Mártires, en agosto']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Valdelageve']]
  },
  'Aldehuela de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Aldehuela_de_yeltes.jpg
    foto: [
      'img/pueblo-aldehuela-de-yeltes.jpg',
      'Iglesia de la Purísima. Foto: Fran Fernández · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Aldeyuela, de donde viene su nombre de hoy. Quedó en la diócesis de Ciudad Rodrigo, creada por Fernando II de León en el siglo XII.',
      'Tiene dos humedales muy valiosos por los que pasan aves migratorias: la Laguna del Cristo y la Charca de la Cervera.',
      'Su Torre del Reloj se levantó en 1886. Celebra al Cristo de la Laguna el 14 de septiembre.',
      'Unamuno escribió un poema junto a la laguna del Cristo «en la Aldehuela de Yeltes, una noche de luna llena».'
    ],
    mon: {
      n: 'Iglesia de la Purísima',
      tipo: 'iglesia',
      epoca: 'Siglo XVIII',
      datos: [['Torre del Reloj', '1886']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldehuela_de_Yeltes']]
  },
  'La Maya': {
    // https://commons.wikimedia.org/wiki/File:La_Maya-Salamanca_02.JPG
    foto: [
      'img/pueblo-la-maya.jpg',
      'Iglesia de Santiago. Foto: Adolfobrigido · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació en el siglo XIV con el nombre de Amaya, dentro del cuarto de Allende el Río de la tierra de Alba de Tormes.',
      'Madoz le contaba en 1848 treinta vecinos y 97 almas. Sus patronos son Santiago y San Blas.',
      'Lo cruzan la autovía de la Ruta de la Plata y la N-630, y es zona de paso de grullas.',
      'En el gran apagón de abril de 2025, su gasolinera de la A-66 fue de las pocas que siguieron sirviendo, gracias a un generador. Hubo colas de hasta seis kilómetros.',
      'En la procesión de San Blas, en febrero, abre paso un pendón centenario.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Maya_(Salamanca)'],
      [
        'La Gaceta de Salamanca (28/4/2026)',
        'https://www.lagacetadesalamanca.es/salamanca/gasolinera-salmantina-hizo-historia-gran-apagon-intervenir-20260427064500-nt.html'
      ],
      [
        'La Gaceta de Salamanca (3/2/2025)',
        'https://www.lagacetadesalamanca.es/provincia/maya-despide-fiestas-san-blas-citas-religiosas-20250203185315-ga.html'
      ]
    ]
  },
  Cristóbal: {
    // https://commons.wikimedia.org/wiki/File:Crist%C3%B3bal_de_la_Sierra_-_vista_da_igrexa.jpg
    foto: [
      'img/pueblo-cristobal.jpg',
      'Iglesia de Cristóbal. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Crist%C3%B3bal_de_la_Sierra_-_fonte.jpg
      ['galeria/cristobal-2.jpg', 'Fuente de Cristóbal. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons']
    ],
    cur: [
      'Se repobló hacia 1227 con Alfonso IX de León, dentro del concejo de Montemayor del Río, y toma el nombre de quien dirigió aquella repoblación.',
      'En junio de 1922 pasó por el pueblo Alfonso XIII, que iba de Las Hurdes a Béjar.',
      'Madoz le contaba en 1847 451 habitantes, 170 casas y tres fuentes. Su patrón es el Cristo del Humilladero, con su ermita.',
      'En Los Castillos hay grabados en granito de la Edad del Bronce, y tanto allí como en La Corona hubo castros.',
      'En las Peñas del Ituero y la Toroza quedan escorias de minas romanas.'
    ],
    mon: { n: 'Iglesia de San Martín', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Crist%C3%B3bal_(Salamanca)']]
  },
  'Sepulcro-Hilario': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Ad_Vincula,_Sepulcro-Hilario_02.jpg
    foto: [
      'img/pueblo-sepulcro-hilario.jpg',
      'Iglesia de San Pedro ad Vincula. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Según la tradición se llamaba Colmenar Viejo, hasta que apareció un sepulcro que una inscripción atribuía a un obispo Hilario. El nombre ya figura en 1480, aunque no está probado que ese obispo existiera.',
      'Del barro colorado de Las Barrizas salían tejas y ladrillos, y mezclado con paja daba a la lata de los cencerros un tono dorado y más dureza.',
      'La concentración parcelaria dejó sus 23 467 parcelas en menos de mil, con 64 kilómetros de caminos nuevos.',
      'Tuvo un palacio: aún se llaman «prados del palacio» los que hay detrás de las escuelas.',
      'Lo repobló Raimundo de Borgoña, y apellidos de la zona como Gascón o Garzón recordarían a los franceses que llegaron con él.'
    ],
    mon: {
      n: 'Iglesia de San Pedro ad Vincula',
      tipo: 'iglesia',
      datos: [
        ['Naves', 'dos: la tercera no se hizo porque se acabó el dinero'],
        ['Retablo mayor', 'renacentista']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sepulcro-Hilario']]
  },
  Abusejo: {
    // https://commons.wikimedia.org/wiki/File:Abusejo_-_praza_maior.jpg
    foto: ['img/pueblo-abusejo.jpg', 'Plaza Mayor. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Aparece por primera vez, como «Aguseio», en un documento de Fernando II de León del 14 de enero de 1174.',
      'Su fiesta mayor es el primer domingo de mayo, por San José; la segunda, por San Sebastián, el último fin de semana de enero.',
      'Su iglesia de la Asunción es moderna: la antigua, mucho más valiosa, se derribó en los años sesenta.',
      'Durante años se creyó que fue una fortaleza del rey de Navarra. Era una confusión con Ausejo, en La Rioja.',
      'La leyenda de La Migá cuenta que unos pastores vieron cabras a lo lejos y migaron el pan para la leche. Eran machos, y se quedaron sin pan y sin leche.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Abusejo']]
  },
  'Pedrosillo el Ralo': {
    // https://commons.wikimedia.org/wiki/File:Ermita_de_Nuestra_Se%C3%B1ora_de_Gracia.jpg
    foto: [
      'img/pueblo-pedrosillo-el-ralo.jpg',
      'Ermita de Nuestra Señora de Gracia. Foto: Jorge Carro · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      '«Ralo» vendría de que sus casas antiguas estaban más separadas de lo normal. En 1240 un documento de la diócesis lo llama Perosillo Raro.',
      'El garbanzo pequeño se llama «pedrosillano» en otras regiones por este pueblo, que era donde más se cultivaba.',
      'Su ermita de Nuestra Señora de Gracia es del siglo XV.',
      'Las campanas de su iglesia son de 1789 y de 1805.',
      'Antes de llegar al nombre de hoy fue Perosielloraro, Perosilloralo y Pedrosillo-Ralo.'
    ],
    mon: {
      n: 'Iglesia de San Andrés',
      tipo: 'iglesia',
      epoca: 'Mediados o finales del siglo XVI',
      estilo: 'Barroco',
      datos: [
        ['Reforma', '1749, Manuel de Lara Churriguera'],
        ['Retablos', 'José de Churriguera, hacia 1700']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Pedrosillo_el_Ralo']]
  },
  Aldearrodrigo: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_Aldearrodrigo.jpg
    foto: [
      'img/pueblo-aldearrodrigo.jpg',
      'Iglesia de San Miguel Arcángel. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Un documento de Alfonso VII del 3 de enero de 1136 lo llama «Aldeam de domno Rodríguez»: el nombre vendría de un repoblador llamado Rodrigo.',
      'En 1185 los obispos de Salamanca y Zamora firmaron una concordia sobre la «Aldea de don Rodrigo», que se quedó en la diócesis salmantina.',
      'La Rivera de Cañedo debe su nombre a los cañaverales, donde se refugian aves como la polluela y el rascón.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Siglo XII',
      estilo: 'Románico',
      datos: [['Rehecha', 'casi entera en época renacentista']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldearrodrigo']]
  },
  Endrinal: {
    // https://commons.wikimedia.org/wiki/File:Endrinal_01.jpg
    foto: ['img/pueblo-endrinal.jpg', 'Endrinal. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Endrinal_de_la_Sierra_-_panoramio.jpg
      [
        'galeria/endrinal-2.jpg',
        'Vista de Endrinal. Foto: FRAN Lopez Riveiros · CC BY-SA 3.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Un mapa de 1700 lo llama «Landrina» y otro de 1800, «El Andrinal».',
      'Sus fiestas van del 24 de junio a la primera semana de julio, con romería y capeas; el patrón es San Pedro.',
      'Madoz le contaba en 1847 524 habitantes, 115 casas y una escuela con cincuenta niños y niñas. Al municipio pertenecen también Casas de Monleón y Villar de Leche.',
      'La iglesia, del siglo XVI, está sobre otra anterior con cripta. A su alrededor aparecieron tumbas hechas con lajas de pizarra.',
      'En Villar de Leche queda parte de la torre del castillo de Valdemedina.',
      'La ermita de la Virgen de El Mensegal, a dos kilómetros, es del siglo XVI.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [
        ['Cabecera', 'sillares de granito y bóvedas de nervios'],
        ['Antes', 'un templo anterior, quizá del siglo XI']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Endrinal_(municipio)']]
  },
  'Palacios del Arzobispo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Palacios_del_Arzobispo.jpg
    foto: [
      'img/pueblo-palacios-del-arzobispo.jpg',
      'Iglesia parroquial. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Según la tradición, el arzobispo del nombre es el de Santiago de Compostela: Alfonso VII le habría dado estas tierras en 1140, y una carta del papa de 1178 muestra a esa sede como dueña de la villa.',
      'A principios del siglo XVII ya era de Salamanca, y tenía cinco ermitas bien conservadas.',
      'Celebra San Juan el 24 de junio y, en agosto, las fiestas de la asociación cultural La Morera.',
      'Un sendero de setas de 16,5 kilómetros une el pueblo con Santiz por el mayor alcornocal de Castilla y León. En Palacios hay siete paneles sobre los hongos.',
      'Además de la iglesia, que es barroca, conserva un palacio renacentista.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Palacios_del_Arzobispo'],
      [
        'Salamanca24horas (14/6/2023)',
        'https://www.salamanca24horas.com/provincia/palacios-arzobispo-santiz-sendero-micologico'
      ]
    ]
  },
  Éjeme: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_%C3%89jeme.jpg
    foto: [
      'img/pueblo-ejeme.jpg',
      'Iglesia de Nuestra Señora del Rosario. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Fexem, y en el XV, Fexeme. Era del cuarto de Cantalberque, en la tierra de Alba de Tormes.',
      'A sus vecinos se les llama ejemeños, ejemenses y también cigueños. El patrón es San Agustín.',
      'Además de Éjeme, el municipio tiene los núcleos de Portillo y Martín Vicente. El Tormes cruza su término.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora del Rosario', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/%C3%89jeme']]
  },
  'Serradilla del Llano': {
    // https://commons.wikimedia.org/wiki/File:SerradillaDelLlano.jpg
    foto: [
      'img/pueblo-serradilla-del-llano.jpg',
      'Serradilla del Llano. Foto: Ziegler175 · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Cuando Fernando II de León creó la diócesis de Ciudad Rodrigo, en el siglo XII, se llamaba Sierra del Llano.',
      'Su patrona es Santa Catalina, el 25 de noviembre, pero la fiesta más concurrida es la del Cristo, el 6 de agosto.',
      'Tiene vistas a la sierra de Gata y lo riega el río Agadón. Al municipio pertenece también Porteros.',
      'En 2023 ocho personas en paro arreglaron varias parcelas del pueblo y las convirtieron en «jardines para la reflexión».'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Serradilla_del_Llano'],
      [
        'La Gaceta de Salamanca (25/7/2023)',
        'https://www.lagacetadesalamanca.es/provincia/jardines-reflexion-serradilla-llano-20230725191649-ga.html'
      ]
    ]
  },
  Bogajo: {
    // https://commons.wikimedia.org/wiki/File:Espada%C3%B1a_de_la_Iglesia_Parroquial_de_Bogajo.jpg
    foto: ['img/pueblo-bogajo.jpg', 'Espadaña de la iglesia. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Puente_-_panoramio_-_Adolfo_Andr%C3%A9s.jpg
      ['galeria/bogajo-2.jpg', 'Puente de Bogajo. Foto: Adolfo Andrés · CC BY-SA 3.0 · Wikimedia Commons']
    ],
    cur: [
      'Aparece por primera vez en la bula con la que Alejandro III erigió la diócesis de Ciudad Rodrigo, en 1175.',
      'El tren de La Fuente de San Esteban a Barca de Alba, abierto en 1887, paró en Bogajo hasta que se cerró la línea en 1985.',
      'Su patrona es Nuestra Señora del Peral, que da nombre a la iglesia, y sus fiestas son por San Juan, el 24 de junio.',
      'Un «bogajo» es una bola que les sale a los robles: de ahí vendría el nombre.',
      'Un documento medieval situaba en su término el monasterio de Peraria. Después el pueblo fue de los templarios.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora del Peral', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Bogajo']]
  },
  Peromingo: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santo_Domingo_de_Guzm%C3%A1n_en_Peromingo.jpg
    foto: [
      'img/pueblo-peromingo.jpg',
      'Iglesia de Santo Domingo de Guzmán. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Desde 1209 formó parte de la Comunidad de Villa y Tierra de Béjar.',
      'Desde 1425 votaba en Cortes con Salamanca, porque Béjar había perdido su voto.',
      'Madoz le contaba en 1849 65 casas, 293 habitantes y una escuela con cincuenta niños. Su iglesia es de Santo Domingo de Guzmán.',
      'Por San Antón, en enero, el santo sale con música de tamboril y se bendicen los animales en la plaza.',
      'Aquí nació la pintora Pilar Hernández, que fue también maestra en la Escuela de Arte de San Eloy.'
    ],
    mon: { n: 'Iglesia de Santo Domingo', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Peromingo'],
      [
        'La Gaceta de Salamanca (17/1/2026)',
        'https://www.lagacetadesalamanca.es/provincia/misa-bendicion-animales-peromingo-20260117193158-ga.html'
      ],
      [
        'Salamanca24horas (5/4/2019)',
        'https://www.salamanca24horas.com/provincia/peromingo-sevilla-traves-exposicion-antologica'
      ]
    ]
  },
  'Dios le Guarde': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_la_Pur%C3%ADsima,_Dios_le_Guarde_01.jpg
    foto: [
      'img/pueblo-dios-le-guarde.jpg',
      'Iglesia de la Purísima. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XII, cuando se creó la diócesis de Ciudad Rodrigo, ya se llamaba Diosloguarde.',
      'En su término el río Morasverdes desemboca en el Yeltes, y casi todas sus calles están en cuesta.',
      'Su fiesta es el Cristo, el 14 de septiembre; el último día, voluntarios cocinan paella y carne para una comida popular a las afueras.',
      'Tiene plaza de toros, frontón y campo de fútbol de hierba natural.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Dios_le_Guarde']]
  },
  Madroñal: {
    // https://commons.wikimedia.org/wiki/File:Madroñal_-_campanario.jpg
    foto: [
      'img/pueblo-madronal.jpg',
      'Campanario de Madroñal. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Desde 1213 formó parte del alfoz de Miranda del Castañar, creado por Alfonso IX de León en la sierra de Francia.',
      'Madoz le contaba en 1848 32 casas y 131 almas. A unos doscientos pasos del pueblo, una fuente abundante daba origen al arroyo del Coso.',
      'Su término mide poco más de kilómetro y medio cuadrado, de los más pequeños de la provincia.',
      'Vive de la cereza: por Santiago y Santa Ana celebra su feria, y desde 2024 una cereza gigante de hierro recibe a los visitantes en un espacio que explica cómo se cultiva.',
      'Por él pasa la senda de los «Mil Colores», 10 kilómetros en círculo con Cepeda y Herguijuela de la Sierra entre castaños, robles y madroños.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Madro%C3%B1al_(Salamanca)'],
      [
        'La Gaceta de Salamanca (20/8/2024)',
        'https://www.lagacetadesalamanca.es/provincia/madronal-estrena-espacio-interpretativo-sobre-cereza-20240820155110-ga.html'
      ],
      [
        'La Gaceta de Salamanca (29/7/2023)',
        'https://www.lagacetadesalamanca.es/provincia/recursos-tradiciones-naturaleza-madronal-20230729191428-ga.html'
      ],
      [
        'La Gaceta de Salamanca (10/11/2023)',
        'https://www.lagacetadesalamanca.es/provincia/senda-mil-colores-une-tres-pueblos-corazon-20231109063000-nt.html'
      ]
    ]
  },
  'Carpio de Azaba': {
    // https://commons.wikimedia.org/wiki/File:Carpio_de_Azaba_plaza.jpg
    foto: ['img/pueblo-carpio-de-azaba.jpg', 'La plaza. Foto: Tuispi · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En 1962 ganó el premio de honor del II Concurso de Embellecimiento de Pueblos.',
      'Su municipio reúne siete núcleos: Carpio, Aldeanueva de Azaba, la Aldehuela, Fonseca, Hincapié, Manzano y Palacios.',
      'Su patrón es San Isidro Labrador, el 15 de mayo. Madoz le contaba en 1846 186 habitantes.',
      'En 2025 acogió en sus antiguas escuelas las jornadas «Dehesas con Futuro», sobre cómo cuidar el encinar.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Concepción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Carpio_de_Azaba'],
      [
        'Salamanca24horas (22/11/2025)',
        'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/carpio-azaba-acoge-iii-jornadas'
      ]
    ]
  },
  Buenamadre: {
    // https://commons.wikimedia.org/wiki/File:Tumbafrailes.png
    foto: [
      'img/pueblo-buenamadre.jpg',
      'El río Tumbafrailes a su paso por Buenamadre. Foto: Javitomad · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de «Bonam Matrem», como figura en la donación de Fernando II de León de enero de 1167, la primera vez que se nombra.',
      'Con aquella donación el rey se lo dio en señorío al alcaide de Salamanca, Miguel Sexmiro.',
      'En tiempos de Madoz, su ermita de la Virgen de los Remedios tenía fiesta el primer lunes después de Pascua. Al municipio pertenecen Los Campos y Aldeávila de Revilla.',
      'La leyenda dice que la buena madre fue una mujer que defendió a sus tres hijas de los asaltantes. En la iglesia hay un escudo con tres corazones.',
      'Junto al pueblo quedan las ruinas de su castillo, que es Bien de Interés Cultural. En 1545 el cabildo de la catedral de Salamanca, que era su dueño, ya tuvo que mandar arreglarlo.',
      'El Lunes de Aguas mucha gente va a comer el hornazo a la ermita de los Remedios, que tiene hasta plaza de toros.'
    ],
    mon: { n: 'Castillo de Buenamadre', tipo: 'torre' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Buenamadre'],
      [
        'La Gaceta de Salamanca (6/6/2024)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-salmantino-debe-nombre-madre-salvo-vida-20240606112426-nt.html'
      ],
      [
        'La Gaceta de Salamanca (7/1/2025)',
        'https://www.lagacetadesalamanca.es/provincia/castillo-buenamadre-languidece-falta-accion-20250107183046-nt.html'
      ],
      [
        'Salamanca24horas (25/4/2022)',
        'https://www.salamanca24horas.com/provincia/virgen-remedios-buenamadre-luce-tradicional'
      ]
    ]
  },
  'Villalba de los Llanos': {
    // https://commons.wikimedia.org/wiki/File:091003_1858_6649_ViL_Iglesia_T91.jpg
    foto: [
      'img/pueblo-villalba-de-los-llanos.jpg',
      'Iglesia de Villalba de los Llanos. Foto: Juan Pablo Zumel Arranz · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Antes se llamaba Garcivelasco. Cambió de nombre en el siglo XV, cuando cambió de dueño y recibió el título de villa.',
      'El 26 de julio de 1454 Enrique Enríquez y su mujer fundaron con sus bienes de aquí un mayorazgo, con licencia de Juan II.',
      'Vive sobre todo de la vaca morucha, el toro de lidia y el cerdo ibérico, en fincas como Maza de San Pedro, Monte Alto o Negrillos.',
      'En Monte Abajo se cría el toro de lidia de la ganadería de Juan Luis Fraile.',
      'Quedan restos romanos en Maza de San Pedro y en Negrillos.'
    ],
    mon: {
      n: 'Iglesia de la Asunción',
      tipo: 'iglesia',
      estilo: 'Románico',
      datos: [
        ['Dentro', 'la tumba de María Rodríguez de Monroy, con el escudo de los Enríquez'],
        ['Está en', 'la plaza El Toral']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villalba_de_los_Llanos']]
  },
  'Villares de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Castillo_de_Villares_de_Yeltes.jpg
    foto: ['img/pueblo-villares-de-yeltes.jpg', 'El castillo. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Tiene un menhir fálico de la Edad de los Metales, uno de los pocos de su clase en la provincia.',
      'Su escudo lleva dos bordones de peregrino y veneras, porque por aquí pasaba un ramal del Camino de Santiago.',
      'En 1462 Enrique IV hizo conde de Ledesma a Beltrán de la Cueva, con rentas de este pueblo. Fue de la diócesis de Salamanca hasta 1958, y desde entonces es de la de Ciudad Rodrigo.',
      'El menhir estuvo de pie junto a la ermita de Huebra. Lo mutilarían al construirla.',
      'El Catastro de Ensenada medía el término en 36 yugadas: legua y media de norte a sur.'
    ],
    mon: {
      n: 'Castillo de Villares de Yeltes',
      tipo: 'torre',
      epoca: 'Siglo XV',
      estilo: 'Torre medieval',
      datos: [
        ['Muros', 'pizarra con esquinas de granito, almenados'],
        ['Dentro', 'tuvo cuatro pisos de madera']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villares_de_Yeltes']]
  },
  'La Mata de Ledesma': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_La_Mata_de_Ledesma.jpg
    foto: [
      'img/pueblo-la-mata-de-ledesma.jpg',
      'Iglesia de San Miguel Arcángel. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media aparece como La Mata, Porcariza y Sexu. Desde el siglo XII fue de la tierra de Ledesma.',
      'En El Guijo hay diez túmulos megalíticos del Calcolítico, y el dolmen de El Mesón, en Porqueriza, está casi intacto.',
      'Sus fiestas van del 13 al 16 de agosto, con el día grande el 15, por la Asunción.',
      'En El Gejo de Diego Gómez hay otro dolmen, con el túmulo bien conservado.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      estilo: 'Románico',
      datos: [['Conserva', 'su portada románica']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Mata_de_Ledesma']]
  },
  'Tabera de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Juan_Bautista_en_Tabera_de_Abajo.jpg
    foto: [
      'img/pueblo-tabera-de-abajo.jpg',
      'Iglesia de San Juan Bautista. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tras la repoblación medieval se llamaba Tavan de Moriel, y en el censo de 1842 aparece como Tavera de Abajo.',
      'Su término reúne más de una docena de núcleos, como Carreros, Padierno, Tabera de Arriba o Tellosancho, y varios despoblados.',
      'Madoz le contaba en 1849 unas veinte casas y 63 almas. Su patrón es San Juan y su patrona, Santa Bárbara.',
      'En Tabera de Arriba está la iglesia de Santiago Apóstol.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Tabera_de_Abajo']]
  },
  Saldeana: {
    // https://commons.wikimedia.org/wiki/File:Puente_Resbala.jpg
    foto: ['img/pueblo-saldeana.jpg', 'Puente de Resbala. Foto: Barahir · CC BY-SA 3.0 · Wikimedia Commons'],
    cur: [
      'Según la leyenda, los romanos alzaron sobre el castro un templo a Diana, «Saltus Dianae», de donde vendría el nombre.',
      'Está dentro del parque natural de Arribes del Duero. Su mirador del Fraile y la Monja se llama así por dos rocas con esas formas.',
      'En 1185 se resolvió un pleito entre las diócesis de Zamora y Salamanca por el pueblo, que pasó casi enseguida a la Orden de Santiago.',
      'Dentro del castro quedan restos de casas de planta rectangular, medio escondidos por la vegetación.'
    ],
    mon: {
      n: 'Castro de El Castillo',
      tipo: 'roca',
      epoca: 'Prehistoria',
      estilo: 'Poblado fortificado vetón',
      datos: [
        ['Superficie', 'unas 3,5 hectáreas'],
        ['Conserva', 'parte de la muralla y un campo de piedras hincadas']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Saldeana'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Villar de Argañán': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_Villar_de_Arga%C3%B1%C3%A1n.jpg
    foto: [
      'img/pueblo-villar-de-arganan.jpg',
      'Iglesia parroquial. Foto: Tuispi · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta los años cincuenta del siglo XX se llamó Villar de Puerco. «Villar» es «pueblo» en leonés, y «de Argañán», por el campo en el que está.',
      'En el dolmen de Hurtada aparecieron objetos de adorno: aquí ya vivía gente en la Prehistoria.',
      'Además de Villar, el municipio tiene los núcleos de Hurtada, Martillán y Sexmiro.',
      'De aquí era Agustina Vicente, nacida en 1917, que en 2024 cumplió 107 años y fue la «abuela» de la provincia.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_Arga%C3%B1%C3%A1n'],
      [
        'La Gaceta de Salamanca (8/12/2024)',
        'https://www.lagacetadesalamanca.es/provincia/agustina-vicente-alcanza-107-anos-santa-marta-20241208123843-nt.html'
      ]
    ]
  },
  'La Alberguería de Argañán': {
    // https://commons.wikimedia.org/wiki/File:Plaza_de_La_Albergueria_de_Arga%C3%B1an.jpg
    foto: [
      'img/pueblo-la-albergueria-de-arganan.jpg',
      'La plaza. Foto: Julio Codesal · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Quedó en la frontera cuando León perdió el Riba-Côa por el Tratado de Alcañices, en 1297.',
      'Por Santa Ana, el 26 de julio, se ofrecen roscones que luego se subastan, y al día siguiente, Santa Ana Chica, hay vaquillas.',
      'Tiene escudo aprobado, pero su ayuntamiento todavía no ha adoptado bandera.',
      'Los portugueses la atacaron en 1643 sin poder con el castillo. Lo tomaron en 1660, y al año siguiente se recuperó.'
    ],
    mon: {
      n: 'Castillo de La Alberguería',
      tipo: 'torre',
      epoca: 'Siglo XIV, con reformas hasta el XVI',
      datos: [
        ['Bien de interés cultural', 'desde 1949'],
        ['Hoy', 'en ruinas']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Alberguer%C3%ADa_de_Arga%C3%B1%C3%A1n']]
  },
  'Santa María de Sando': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santa_Mar%C3%ADa_de_Sando_en_su_vista_frontal.jpg
    foto: [
      'img/pueblo-santa-maria-de-sando.jpg',
      'Iglesia de la Asunción. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1339 Lope de Estúñiga dio parte de su término a los agustinos, que lo conservaron hasta el siglo XIX.',
      'Fue de la tierra de Ledesma. A sus vecinos se les llama santamarigüeños.',
      'Su patrón es el Cristo de las Batallas. Madoz le contaba en 1849 215 habitantes, 60 casas y una escuela con veinte niños.',
      'En 2026 los vecinos se vistieron de campesinos, nobles y mercaderes para representar la boda de Isabel y Fernando. La foto ganó el premio del público del concurso «Así somos en mi pueblo», con 749 votos.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Santa_Mar%C3%ADa_de_Sando'],
      [
        'La Gaceta de Salamanca (31/8/2026)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/concurso-pueblo-santa-maria-sando-vuelve-medievo-20260830060300-nt.html'
      ],
      [
        'La Gaceta de Salamanca (22/9/2026)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/santa-maria-sando-alza-premio-publico-xvi-20260922111858-nt.html'
      ]
    ]
  },
  'Aldeanueva de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Ap%C3%B3stol,_Aldeanueva_de_la_Sierra.jpg
    foto: [
      'img/pueblo-aldeanueva-de-la-sierra.jpg',
      'Iglesia de San Pedro Apóstol. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se cree que nació con la repoblación de Alfonso IX de León, a principios del siglo XIII, dentro del concejo de Miranda del Castañar.',
      'Está en Las Quilamas, en la sierra de Francia, a 981 metros de altitud. A sus vecinos se les llama colambreros.',
      'Su iglesia está dedicada a San Pedro Apóstol, y sus campos son de secano, sobre todo de trigo y cebada.'
    ],
    mon: { n: 'Iglesia de San Pedro Apóstol', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeanueva_de_la_Sierra']]
  },
  Pinedas: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Señora_de_las_Nieves_en_Pinedas_lateral_y_puerta_principal.jpg
    foto: [
      'img/pueblo-pinedas.jpg',
      'Iglesia de Nuestra Señora de las Nieves, en Pinedas. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de Alfonso IX de León hacia 1227, dentro del concejo de Montemayor del Río.',
      '«La Callejita» es un pequeño túnel que une la calle Larga con la plaza Mayor.',
      'Madoz le contaba en 1849 170 habitantes y 32 casas.',
      'En el alto de los Palacios hay restos de castros y un sepulcro excavado en la roca, la Tumba del Moro.',
      'La gripe de 1918 se llevó a 22 vecinos: en proporción, fue el pueblo más castigado de la provincia.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de las Nieves',
      tipo: 'iglesia',
      epoca: 'Siglo XVI, reformada después',
      datos: [
        ['Planta', 'una sola nave'],
        ['Torre', 'campanario adosado y un pequeño pórtico']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Pinedas']]
  },
  'El Arco': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Félix_en_El_Arco.jpg
    foto: [
      'img/pueblo-el-arco.jpg',
      'Iglesia de San Félix, en El Arco. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1136 Alfonso VII de León se lo dio al obispado de Salamanca.',
      'Está en la Tierra de Ledesma, a 776 metros de altitud. Su iglesia está dedicada a San Félix.',
      'Madoz le contaba en 1845 103 habitantes, unas treinta casas y 261 fanegas de tierra de cultivo.',
      'Su historia está en «Raíces vivas de El Arco», de Manuel Castaño Pardo, publicado por la Diputación.'
    ],
    mon: { n: 'Iglesia de San Félix', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Arco_(Salamanca)'],
      [
        'Salamanca24horas (14/7/2021)',
        'https://www.salamanca24horas.com/provincia/obras-centradas-historia-arco-valderrodrigo'
      ]
    ]
  },
  'El Tejado': {
    // https://commons.wikimedia.org/wiki/File:BerruecoI.JPG
    foto: [
      'img/pueblo-el-tejado.jpg',
      'El Tejado, desde el cerro del Berrueco. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Es el primer pueblo de la provincia por el que entra el Tormes. Su ayuntamiento está en La Magdalena, y al municipio pertenece también La Casilla.',
      'Aquí nació, el 8 de junio de 1901, Salustiano Sánchez Blázquez, que entre junio y septiembre de 2013 fue el hombre vivo de más edad del mundo.',
      'En 1539 pasó de la Orden de Calatrava a los duques de Alba. Hasta principios del siglo XVII fue de la Comunidad de Villa y Tierra de Ávila.',
      'En lo más alto del cerro del Berrueco está Cancho Enamorado, un poblado de la Edad del Bronce donde se excavaron seis viviendas.'
    ],
    mon: {
      n: 'Cerro del Berrueco',
      tipo: 'roca',
      epoca: 'Del Paleolítico Superior a la Edad del Hierro',
      estilo: 'Conjunto arqueológico',
      datos: [
        ['Monumento histórico-artístico', 'desde 1931'],
        ['Cumbre', '1354 m, en la Casa del Santo']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Tejado']]
  },
  'La Sagrada': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Fernando,_La_Sagrada.jpg
    foto: [
      'img/pueblo-la-sagrada.jpg',
      'Iglesia de La Sagrada. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII ya se llamaba así. En el XV sus pedanías eran «Lañaya» y «Carrascalexo», hoy Anaya de Huebra y Carrascalejo de Huebra.',
      'Carrascalejo de Huebra es un pueblo de colonización de los años sesenta: sus obras salieron a subasta el 31 de julio de 1961. El Carrascalejo antiguo está despoblado.',
      'Madoz le contaba en 1849 unas 45 casas y 140 almas.',
      'Al Carrascalejo medieval lo llaman ahora Carrascalejo Viejo: se quedó vacío a mediados del siglo XX.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Sagrada_(Salamanca)']]
  },
  'Berrocal de Huebra': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santo_Tomás_Apóstol,_Berrocal_de_Huebra_01.jpg
    foto: [
      'img/pueblo-berrocal-de-huebra.jpg',
      'Iglesia de Santo Tomás Apóstol, en Berrocal de Huebra. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Toma el nombre del río Huebra, que da nombre también a su comarca. Fue de la Valdobla de Salamanca.',
      'Madoz hablaba de una romería «muy concurrida» a la ermita de Nuestra Señora de la Esperanza, a media legua al sur del pueblo.',
      'Su municipio reúne Berrocal, Domingo Señor, Coca de Huebra y Coquilla de Huebra, y los despoblados de Gallinero, Torre de Velayos y Villar del Profeta.',
      'En la Edad Media ya existían Coca, Coquilla y Gallineros, y a Villar del Profeta lo llamaban «Billar».'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Berrocal_de_Huebra']]
  },
  'Nava de Béjar': {
    // https://commons.wikimedia.org/wiki/File:Nava_de_béjar_calle_pocillo.jpg
    foto: [
      'img/pueblo-nava-de-bejar.jpg',
      'Calle Pocillo de Nava de Béjar. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Está a 1054 metros de altitud, y su término sube hasta 1266 metros en un pico del suroeste.',
      'Entre 1974 y 1982 estuvo agregado a Guijuelo, hasta que recuperó su ayuntamiento.',
      'Junto a la carretera de Ledrada está el «lago de las ranas», una charca donde hay ranas casi todo el año. Sus fiestas son por Santo Domingo de Guzmán, el 4 de agosto.',
      'A las afueras conserva un lavadero de piedra. En ese arroyo se merienda con música en las fiestas.'
    ],
    mon: { n: 'Iglesia de Santo Domingo de Guzmán', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Nava_de_B%C3%A9jar']]
  },
  Pelayos: {
    // https://commons.wikimedia.org/wiki/File:Dehesa_Los_Valhondos_Jamon_BEHER_Bernardo_Hernandez_Salamanca_Pelayos.jpg
    foto: [
      'img/pueblo-pelayos.jpg',
      'Dehesa de encinas en Pelayos. Foto: Pravdaverita · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII ya se llamaba así. Madoz le contaba en 1849 226 almas y una iglesia de San Pedro.',
      'La N-630 y la autovía de la Ruta de la Plata cruzan su término por la presa del embalse de Santa Teresa.',
      'Al municipio pertenecen Santa Teresa, Derrengada-Valhondos, Cañal y Velayos, y despoblados como Torre Clemente de Abajo y de Arriba.',
      'Una escultura de Santa Teresa mira al pantano desde lo alto de una peña. Está ahí desde los años sesenta y es el mirador del pueblo.'
    ],
    mon: { n: 'Iglesia de San Pedro', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pelayos'],
      [
        'La Gaceta de Salamanca (22/10/2026)',
        'https://www.lagacetadesalamanca.es/tu-gaceta/ecos/pelayos-pueblo-bonito-20261022081244-nt.html'
      ]
    ]
  },
  'Chagarcía Medianero': {
    // https://commons.wikimedia.org/wiki/File:Chagarcía_Medianero_vista_panorámica.jpg
    foto: [
      'img/pueblo-chagarcia-medianero.jpg',
      'Vista de Chagarcía Medianero. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      '«Medianero» porque estaba en la raya entre León y Castilla, en el lado leonés de la tierra de Alba de Tormes.',
      'En los censos de 1842 y 1857 aparece con el nombre de Cubo de Don Sancho.',
      'Está a 1031 metros de altitud. Madoz le contaba en 1847 185 habitantes, 49 casas y una escuela con 29 niños. Al municipio pertenece también Juarros.',
      'Una de sus calles principales lleva el nombre de Raúl Díaz de Dios, músico de folclore charro, por lo que ha hecho por el pueblo.',
      'En 2023 prohibió pasar por sus caminos a los camiones de más de 12 toneladas, para plantar cara a una mina.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Chagarc%C3%ADa_Medianero'],
      [
        'Salamanca24horas (8/10/2018)',
        'https://www.salamanca24horas.com/provincia/alba-de-tormes/chagarcia-medianero-inaugura-calle-dedicada'
      ],
      [
        'La Gaceta de Salamanca (15/5/2023)',
        'https://www.lagacetadesalamanca.es/provincia/sorprendente-iniciativa-mina-pueblo-salmantina-20230515110956-nt.html'
      ]
    ]
  },
  'Sanchón de la Ribera': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Cristóbal_en_Sanchón_de_la_Ribera_portada.jpg
    foto: [
      'img/pueblo-sanchon-de-la-ribera.jpg',
      'Iglesia de San Cristóbal, en Sanchón de la Ribera. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Fue de la tierra de Ledesma, y desde 1844 del partido judicial de Vitigudino.',
      'Hacia 1850 se le unió Carrasco, que sigue siendo su otro núcleo.',
      'Madoz le contaba en 1849 24 casas y 66 almas. Además de la iglesia de San Cristóbal, tiene la ermita de El Humilladero.'
    ],
    mon: { n: 'Iglesia de San Cristóbal', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sanch%C3%B3n_de_la_Ribera']]
  },
  'Cabezabellosa de la Calzada': {
    cur: [
      'Su nombre vendría del latín «villosus», velludo: compara la vegetación de un altozano con el pelo de una cabeza. En la Edad Media se escribía Cabeçavellosa.',
      '«De la Calzada» porque está sobre la antigua calzada que unía Salamanca con Medina del Campo.',
      'Madoz contaba en 1846 que sus anejos de La Mata y La Puebla de Escalonilla estaban ya destruidos y despoblados.',
      'No es la única: hay otra Cabezabellosa en Cáceres, y en León y en Granada hay nombres con la misma idea, como Peñavellosa o Capileira.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cabezabellosa_de_la_Calzada']]
  },
  Barbalos: {
    // https://commons.wikimedia.org/wiki/File:El_r%C3%ADo_Huebra_en_Moraleja_de_Huebra.jpg
    foto: [
      'img/pueblo-barbalos.jpg',
      'El río Huebra y su puente en Moraleja de Huebra, pedanía de Barbalos. Foto: Javi hdh · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Dos de sus núcleos ya existían en la Edad Media, con los nombres de Endura y El Corral: hoy son Hondura de Huebra y Corral de Garcíñigo.',
      'Su municipio reúne además Alcazarén y Moraleja de Huebra, y el despoblado de Garcíñigo.',
      'Madoz le contaba en 1846 28 casas, dos fuentes que no se secaban y correo una vez a la semana desde Tamames.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Barbalos']]
  },
  Casafranca: {
    // https://commons.wikimedia.org/wiki/File:Casafranca_12.jpg
    foto: [
      'img/pueblo-casafranca.jpg',
      'Iglesia de Casafranca. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de Alfonso IX de León, a principios del siglo XIII, dentro del alfoz de Salvatierra.',
      'En el Antiguo Régimen fue anejo de Fuenterroble de Salvatierra, hasta que se separó.',
      'Su iglesia está dedicada a los santos Fabián y Sebastián. Al municipio pertenece también Aldeanueva de Campomojado.'
    ],
    mon: { n: 'Iglesia de San Fabián y San Sebastián', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Casafranca']]
  },
  'La Alameda de Gardón': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santiago_Apóstol,_La_Alameda_de_Gardón.jpg
    foto: [
      'img/pueblo-la-alameda-de-gardon.jpg',
      'Iglesia de Santiago Apóstol, en La Alameda de Gardón. Foto: Tuispi · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'El Tratado de Alcañices, en 1297, la dejó en la frontera, y para reforzarla se levantó el castillo de Gardón.',
      'En el censo de 1842 aparece solo como «Alameda».',
      'Además de la iglesia de Santiago Apóstol, tiene la ermita del Cristo.',
      'En el siglo XVII las tropas portuguesas arrasaron la zona y quemaron el castillo de Gardón.'
    ],
    mon: { n: 'Iglesia de Santiago Apóstol', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Alameda_de_Gard%C3%B3n']]
  },
  'Aldeavieja de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Torre%C3%B3n_de_la_Iglesia_de_Aldeavieja_de_Tormes.jpg
    foto: [
      'img/pueblo-aldeavieja-de-tormes.jpg',
      'Torre de la iglesia de Aldeavieja de Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'A un kilómetro al sureste del pueblo está el dolmen de El Terriñuelo, bien de interés cultural: es el rastro más antiguo de gente en su término.',
      'Lo fundó la repoblación de Alfonso IX de León a principios del siglo XIII, dentro del alfoz de Salvatierra. Hoy se asoma al embalse de Santa Teresa.',
      'Madoz contaba en 1845 sus 313 habitantes dedicados al campo, al ganado y a la «trajinería con asnos». En 1974 lo unieron a Guijuelo, y en 1982 volvió a ser municipio.',
      'En el dolmen aparecieron cuchillos de sílex, puntas de flecha, un puñal y una plaquita de oro. Conserva diez de sus grandes piedras.'
    ],
    mon: {
      n: 'Dolmen de El Terriñuelo',
      tipo: 'roca',
      epoca: 'Prehistoria',
      estilo: 'Sepulcro megalítico',
      datos: [['Protección', 'Bien de interés cultural']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeavieja_de_Tormes'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Arcediano: {
    // https://commons.wikimedia.org/wiki/File:Arcediano,_calle_de_Salamanca,_Ermita.jpg
    foto: [
      'img/pueblo-arcediano.jpg',
      'Calle de Salamanca y ermita de Arcediano. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Toma el nombre de su dueño y poblador, el arcediano Rozalino o Rozalín, de origen gallego, hacia 1120. Después fue señorío del obispo de Salamanca.',
      'Una leyenda local cuenta que el emperador Adriano, muerto de sed en un verano armuñés, descubrió aquí el botijo gracias a un labrador.',
      'Su Cruz del Humilladero es de 1783 y tiene buenas vistas de La Armuña. Por Santiago celebra sus fiestas grandes, y por San Miguel, las «fiestas chicas».',
      'En 2024 era el municipio con más renta por persona de la provincia, según el INE: 18.460 euros, frente a los 14.405 de la capital.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      epoca: 'Gótica, con retablos del siglo XVII',
      estilo: 'Una sola nave con fuertes contrafuertes',
      datos: [
        ['Tribuna del coro', 'plateresca, de Juan Negrete'],
        ['Capilla mayor', 'trompas aveneradas de Pedro de Lanestosa']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Arcediano_(Salamanca)'],
      [
        'La Gaceta de Salamanca (29/10/2024)',
        'https://www.lagacetadesalamanca.es/provincia/pintoresco-pueblo-puede-presumir-rico-salamanca-20241029181052-nt.html'
      ]
    ]
  },
  'Berrocal de Salvatierra': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_Nuestra_Se%C3%B1ora_de_la_Asunci%C3%B3n.jpg
    foto: [
      'img/pueblo-berrocal-de-salvatierra.jpg',
      'Iglesia de la Asunción de Berrocal de Salvatierra. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En su término nace el río Alhándiga, donde se juntan los arroyos de Navalcuerno y Valdelosanchos.',
      'Madoz lo describía partido en dos barrios, uno en ladera y otro en llano, con un puente de madera «bastante seguro» sobre el arroyo.',
      'Su iglesia de la Asunción, del siglo XVIII, está en lo alto de la Peña Abunacada. El 2 de julio, día de la Visitación, se juntan vecinos y forasteros de los pueblos de al lado.',
      'En agosto los vecinos salen en bici todos juntos hasta Pizarral. En 2026 la vuelta cumplió treinta años.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglo XVIII',
      datos: [['Situación', 'en lo alto de la Peña Abunacada']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Berrocal_de_Salvatierra'],
      [
        'La Gaceta de Salamanca (12/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/vuelta-ciclista-berrocal-salvatierra-celebra-treinta-anos-20260812185441-ga.html'
      ]
    ]
  },
  Cantaracillo: {
    // https://commons.wikimedia.org/wiki/File:Cantaracillo_05_by-dpc.jpg
    foto: [
      'img/pueblo-cantaracillo.jpg',
      'Una calle de Cantaracillo. Foto: David Perez · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece como Cantarziello desde 1250. Vendría de «Campo de Arziello», y «arziello» es un diminutivo antiguo de arco: quizá un resto de piedra que llamó la atención de los repobladores.',
      'Estaba en la frontera entre Castilla y León, y como Cantalapiedra tuvo una torre fortificada. Fue de la Comunidad de Villa y Tierra de Ávila hasta 1833.',
      'Madoz la situaba en la carretera de Madrid a Portugal por Ciudad Rodrigo, con 120 casas y ganado lanar churro.',
      'A la torre de la iglesia la llaman «La Buena Moza», porque se ve a kilómetros a la redonda.',
      'El ábside mudéjar, de ladrillo y hacia 1200, tiene una forma poligonal poco corriente. Las naves guardan un artesonado con mocárabes.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      estilo: 'Con ábside mudéjar',
      datos: [['Ermita', 'del Santísimo Cristo']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Cantaracillo'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'Coca de Alba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Coca_de_Alba.JPG
    foto: [
      'img/pueblo-coca-de-alba.jpg',
      'Ábside de la iglesia de Coca de Alba. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene del lugar de origen de sus repobladores: gentes de Coca, en Segovia.',
      'Por estar cerca de la frontera entre León y Castilla, las tropas castellanas lo atacaron y saquearon en 1196.',
      'Su escudo, de 2014, lleva el ábside de la iglesia, cinco espigas y el ajedrezado de los duques de Alba. Aquí nació el jesuita Gaspar Astete.',
      'De la iglesia que ya existía en 1244 solo queda el ábside, con tres filas de arcos de ladrillo. La nave y la espadaña son de los años setenta.'
    ],
    mon: {
      n: 'Iglesia parroquial',
      tipo: 'iglesia',
      epoca: 'Documentada en 1244',
      estilo: 'Románico-mudéjar',
      datos: [
        ['Lo más antiguo', 'el ábside'],
        ['Reforma', 'años setenta del siglo XX']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Coca_de_Alba'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'El Pedroso de la Armuña': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Apostol_en_El_Pedroso_de_la_Armu%C3%B1a.jpg
    foto: [
      'img/pueblo-el-pedroso-de-la-armuna.jpg',
      'Iglesia de San Pedro de El Pedroso de la Armuña. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1532 Gonzalo de Ovalle cedió a los vecinos los «quiñones», tierras que hoy son del Ayuntamiento y que arrienda a gente empadronada en el pueblo.',
      'En 1487 la Corona mandó derribar la torre de Suero de Solís, que no se entendía con los vecinos; con su piedra y su solar se levantó la iglesia de San Pedro.',
      'Hasta 1916 se llamaba solo El Pedroso: cambió de nombre para no confundirse con un pueblo andaluz. Su estación del tren de Medina a Salamanca abrió en 1877.',
      'Creció junto al Cordel de Merinas, un camino de ganado trashumante. Sus fiestas empiezan el 26 de agosto.'
    ],
    mon: {
      n: 'Iglesia de San Pedro',
      tipo: 'iglesia',
      epoca: 'Principios del siglo XVI',
      estilo: 'Levantada con la piedra de una torre',
      datos: [['Torre derribada', 'la de Suero de Solís, en 1487']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/El_Pedroso_de_la_Armu%C3%B1a']]
  },
  'El Tornadizo': {
    // https://commons.wikimedia.org/wiki/File:El_Tornadizo_-_igrexa_de_San_Gabriel_o_arcanxo_2.jpg
    foto: [
      'img/pueblo-el-tornadizo.jpg',
      'Iglesia de El Tornadizo. Foto: Estevoaei · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Lo repoblaron los reyes de León entre finales del siglo XII y principios del XIII, dentro del alfoz de Monleón. El municipio incluye también Mata de Arriba.',
      'Madoz lo describía en la ladera de un pequeño cerro, con clima «muy frío» y tres arroyuelos que regaban las tierras antes de bajar al Alagón.',
      'Celebra la Virgen del Rosario el 8 de septiembre, con vaquillas y comidas de hermandad, y San Sebastián el 20 de enero.',
      'La plaza de toros de las fiestas la montan los vecinos entre todos.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Tornadizo'],
      [
        'La Gaceta de Salamanca (15/9/2026)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/concurso-pueblo-tornadizo-unido-poner-punto-plaza-20260914050000-nt.html'
      ]
    ]
  },
  'Gallegos de Solmirón': {
    // https://commons.wikimedia.org/wiki/File:Nevada_en_Gallego_de_Solmir%C3%B3n_en_marzo_de_2018.jpg
    foto: [
      'img/pueblo-gallegos-de-solmiron.jpg',
      'Gallegos de Solmirón nevado, en marzo de 2018. Foto: Amesamora · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Vista_desde_el_Cristo_(carretera_de_Guijuelo).jpg
      [
        'galeria/gallegos-de-solmiron-2.jpg',
        'Gallegos de Solmirón, desde el Cristo. Foto: Amesamora · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      '«Gallegos» porque lo repoblaron gentes de Galicia, y «Solmirón» por estar al pie de la sierra del Mirón.',
      'Fue de la Comunidad de Villa y Tierra de Ávila hasta principios del siglo XV; desde 1425 votaba en Cortes con Salamanca.',
      'A mediados del siglo XIX tenía 739 habitantes y dos ermitas, la del Ecce Homo y la de Nuestra Señora de Gracia. Aquí nació el biblista Evaristo Martín Nieto.',
      'En las fiestas de septiembre, los quintos corren las cintas en burro mientras les llueven huevos y harina. Después van de casa en casa a merendar.',
      'Su patrona, la Virgen de Gracia Carrero, tiene la fiesta el 8 de septiembre: la imagen se lleva al pueblo la víspera y luego vuelve a su ermita.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Gallegos_de_Solmir%C3%B3n'],
      [
        'La Gaceta de Salamanca (5/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/quintos-gallegos-solmiron-faltan-carrera-cintas-20260905193703-ga.html'
      ],
      [
        'La Gaceta de Salamanca (15/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/virgen-gracia-carrero-regresa-ermita-20260815232433-ga.html'
      ]
    ]
  },
  'La Alamedilla': {
    // https://commons.wikimedia.org/wiki/File:La_Alamedilla,_entrada.jpg
    foto: [
      'img/pueblo-la-alamedilla.jpg',
      'Entrada a La Alamedilla. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació por la frontera: el reino de León perdió frente a Portugal la comarca del Riba-Coa en 1297, y la raya quedó al lado. Su escudo lleva una atalaya y las tres columnas de Ciudad Rodrigo.',
      'En 1811, en plena guerra de la Independencia, acampó aquí la 7.ª división del ejército anglo-portugués.',
      'Fue un pueblo bilingüe donde se hablaba portugués. Su «fala» se parece a la del valle de Jálama, en Cáceres, y se tiene por un portugués con rasgos leoneses.',
      'En 2025 había justo el mismo número de hombres que de mujeres, algo que solo pasaba en siete municipios de la provincia.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Alamedilla'],
      [
        'La Gaceta de Salamanca (3/12/2025)',
        'https://www.lagacetadesalamanca.es/salamanca/tres-pueblos-salmantinos-dos-hombres-censados-mujer-20251202192324-nt.html'
      ]
    ]
  },
  'La Atalaya': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Miguel,_La_Atalaya_01.jpg
    foto: [
      'img/pueblo-la-atalaya.jpg',
      'Iglesia de San Miguel de La Atalaya. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tras la repoblación quedó en el Campo de Agadones, dentro de la diócesis de Ciudad Rodrigo que creó Fernando II de León en el siglo XII.',
      'Su escudo lleva una atalaya, un alcornoque al que le falta parte del corcho, una mata de jara en flor y un cardador de lino.',
      'Conserva muchas casas de pizarra a la vieja usanza. Su patrón, San Miguel, se celebra el 8 de mayo, y desde 1991 la juventud organiza otra fiesta a mediados de agosto.',
      'Desde 2026 tiene una piscina natural en el río Agadón, a tres kilómetros y medio del pueblo, con merendero.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Atalaya_(Salamanca)'],
      [
        'La Gaceta de Salamanca (31/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/escapada-refrescante-estreno-atalaya-20260730155431-ga.html'
      ]
    ]
  },
  'La Peña': {
    // https://commons.wikimedia.org/wiki/File:Vista_de_La_Pe%C3%B1a,_Castilla_y_Le%C3%B3n_(Espa%C3%B1a).jpg
    foto: ['img/pueblo-la-pena.jpg', 'Vista de La Peña. Foto: MaGrc · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Junto al pueblo se alza la Peña Gorda, una mole de episienita de 41 metros de alto y 71 de diámetro, catalogada como lugar de interés geológico.',
      'La Peña Gorda se formó como granito hace unos 310-320 millones de años, a tres kilómetros bajo tierra; unas alteraciones la hicieron más dura y la erosión la dejó sola en la llanura.',
      'En el siglo XIII se llamaba Penalfange, «Peña Alfanje», quizá por la curva de la roca. Su escudo, de 2016, lleva la peña y las armas de los duques de Alburquerque.',
      'Podría ser la «Penna» que Ramiro II repobló en el siglo X, aunque los historiadores la han buscado también en Peñaranda y en Peñausende.'
    ],
    mon: {
      n: 'La Peña Gorda',
      tipo: 'roca',
      epoca: 'Hace unos 310-320 millones de años',
      estilo: 'Monte isla de episienita',
      datos: [
        ['Altura', '41 m'],
        ['Diámetro', '71 m']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Pe%C3%B1a_(Salamanca)']]
  },
  'La Rinconada de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_La_Rinconada_de_La_Sierra.jpg
    foto: [
      'img/pueblo-la-rinconada-de-la-sierra.jpg',
      'Vista de La Rinconada de la Sierra. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació con la repoblación de los reyes de León y perteneció al arciprestazgo de la Valdobla, en la tierra de Salamanca.',
      'Por Santiago, el 25 de julio, celebra su fiesta grande con una comida en la que se junta casi todo el pueblo.',
      'Por las Candelas, el 2 de febrero, se presenta el ramo en la iglesia.',
      'Su iglesia es la de Santiago Apóstol. En 2024 un nido enorme estaba hundiendo el tejado junto al campanario.',
      'Las fiestas de Santiago acaban con una paella para unas 300 personas.'
    ],
    mon: { n: 'Iglesia de Santiago Apóstol', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Rinconada_de_la_Sierra'],
      [
        'La Gaceta de Salamanca (16/11/2024)',
        'https://www.lagacetadesalamanca.es/provincia/llamada-socorro-salvar-iglesia-pueblo-20241115061500-nt.html'
      ],
      [
        'La Gaceta de Salamanca (26/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/300-paellas-despiden-fiestas-rinconada-sierra-20260726170424-ga.html'
      ]
    ]
  },
  'La Tala': {
    // https://commons.wikimedia.org/wiki/File:La_Tala_panor%C3%A1mica.jpg
    foto: ['img/pueblo-la-tala.jpg', 'Vista de La Tala. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Nació con la repoblación de Alfonso IX a principios del siglo XIII, dentro del alfoz de Salvatierra; hoy el embalse de Santa Teresa la separa de esa comarca.',
      'Una parte de su término, alrededor del despoblado de Horcajo, fue de la Comunidad de Villa y Tierra de Ávila y de su obispado.',
      'Madoz la situaba en el límite con Ávila, con monte de encina, buenos manantiales y la calzada que subía a Alba de Tormes.',
      'En la Navidad de 2024 puso en la plaza Mayor un «árbol de los deseos», con los de los vecinos escritos en bolas de madera.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Tala'],
      [
        'La Gaceta de Salamanca (14/12/2024)',
        'https://www.lagacetadesalamanca.es/provincia/tala-ilumina-navidad-arbol-deseos-20241214183857-ga.html'
      ]
    ]
  },
  'La Vídola': {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_La_V%C3%ADdola.JPG
    foto: [
      'img/pueblo-la-vidola.jpg',
      'Vista de La Vídola. Foto: Almaraduz · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1923 los vecinos compraron el pueblo entero, con sus tierras, al sobrino francés de su última dueña, por cuatro millones de reales.',
      'Del siglo XV al XVIII fue del Colegio Mayor de San Bartolomé de Salamanca. Ya aparece como «Bidola» en un documento de 1265.',
      'La noche del 7 de diciembre celebra «Las Bolagas», una hoguera enorme de piornos; antes se quemaban bolagas, que ya escasean.',
      'Nadie está seguro de lo que significa su nombre. Unos lo creen anterior a los romanos; otros, que viene de «vetula», vieja.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Inmaculada',
      tipo: 'iglesia',
      estilo: 'Con pinturas murales medievales',
      datos: [['Al lado', 'el «Palacio», casa señorial del siglo XVIII']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_V%C3%ADdola']]
  },
  Malpartida: {
    // https://commons.wikimedia.org/wiki/File:Malpartida.jpg
    foto: [
      'img/pueblo-malpartida.jpg',
      'Una calle de Malpartida. Foto: Craig pucela · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Es de los pueblos más jóvenes de la zona: se fundó en el siglo XV, en el cuarto de Rialmar de la tierra de Alba de Tormes.',
      'Según Madoz, está en una altura junto a un riachuelo que nace en la sierra de Salrota y deja a un lado la villa y al otro Santiago de la Puebla.',
      'Tenía una fuente «muy cargada de partículas nitrosas», buena para «extirpar ciertas dolencias». Su iglesia está dedicada a San Cristóbal.',
      'Un mural de Daniel Martín en la plaza Nueva pinta el camino del Molino, uno de los rincones del pueblo.',
      'En 2022 recuperó la Cruz de Mayo, que se había perdido por falta de mayordomos. Se lleva en andas una gran cruz.'
    ],
    mon: { n: 'Iglesia de San Cristóbal', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Malpartida'],
      [
        'La Gaceta de Salamanca (4/8/2023)',
        'https://www.lagacetadesalamanca.es/provincia/malpartida-disfruta-plaza-nueva-renovada-decorada-20230804110237-nt.html'
      ],
      [
        'Salamanca24horas (3/5/2022)',
        'https://www.salamanca24horas.com/provincia/penaranda-las-villas/asociacion-berrocal-malpartida-recupera-fiesta'
      ]
    ]
  },
  Martinamor: {
    // https://commons.wikimedia.org/wiki/File:Parque_e_Iglesia_en_Martinamor_I.jpg
    foto: [
      'img/pueblo-martinamor.jpg',
      'Parque e iglesia de Martinamor. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se escribía Martín Amor y pertenecía al cuarto de Allende el Río de la tierra de Alba de Tormes.',
      'Sus pedanías de Revilla y Matamala ya existían en el siglo XIII, cuando la primera se llamaba Ribileya.',
      'El pueblo está a 956 metros, en un altiplano que sube hasta los 1.009 del cerro Corral. Lo cruza la N-630 por su kilómetro 360.',
      'En 2025 recuperó la romería a San Pelayo, a unos cuatro kilómetros, y puso la primera piedra para levantar de nuevo su ermita en ruinas.',
      'Tiene una plaza dedicada al cantaor Rafael Farina, a la que se llevan claveles en las fiestas de San Bartolomé, en agosto.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Martinamor'],
      [
        'La Gaceta de Salamanca (30/8/2025)',
        'https://www.lagacetadesalamanca.es/provincia/union-esperanza-primera-piedra-recuperar-antigua-ermita-20250830181311-ga.html'
      ],
      [
        'La Gaceta de Salamanca (27/6/2026)',
        'https://www.lagacetadesalamanca.es/provincia/localidad-recuperado-romeria-tres-siglos-antiguedad-20260627185723-nt.html'
      ],
      [
        'La Gaceta de Salamanca (24/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/claveles-honor-san-bartolome-despedir-fiestas-martinamor-20260824175937-ga.html'
      ]
    ]
  },
  Moronta: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santa_Mar%C3%ADa_Magdalena_en_Moronta_lateral.jpg
    foto: [
      'img/pueblo-moronta.jpg',
      'Iglesia de Santa María Magdalena de Moronta. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1904, 24 vecinos compraron a los marqueses de Castellanos todo el término municipal por 379.500 pesetas.',
      'Su origen estaría en la repoblación de Ramiro II de León, en el siglo X. Fernando II la cedió después a la Orden de Santiago, que la tuvo hasta el siglo XV.',
      'A mediados del siglo XIX, Madoz contaba solo 22 casas y 94 habitantes, junto a la rivera de la Cabrera.',
      'En el siglo XV pasó con Guadramiro a los Maldonado, marqueses de Castellanos desde 1763.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Moronta']]
  },
  'Nava de Sotrobal': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nava_de_Sotrobal.JPG
    foto: [
      'img/pueblo-nava-de-sotrobal.jpg',
      'Iglesia de San Miguel de Nava de Sotrobal. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Sotrobal aparece en 1178 y querría decir «bosque de lobos». Debe el apellido a un pueblo vecino, hoy despoblado, del que dependió.',
      'Las tropas castellanas la saquearon en 1196, y las francesas de Soult volvieron a saquear pueblo e iglesia en noviembre de 1812.',
      'Por San Miguel, el 29 de septiembre, se baila con dulzaina y tamboril y hay capea en la plaza de toros del Calvario. De aquí es el torero Flores Blázquez, que tomó la alternativa en 1967.',
      'En el Paredón hay un yacimiento romano. En el siglo XVII el pueblo se llamaba Nava de Alba.'
    ],
    mon: {
      n: 'Iglesia de San Miguel',
      tipo: 'iglesia',
      epoca: 'Siglos XVI–XVIII',
      estilo: 'Dos naves con armadura de madera',
      datos: [
        ['Tribuna', 'renacentista popular, del siglo XVI'],
        ['Baptisterio', 'yeserías barrocas del siglo XVIII']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Nava_de_Sotrobal']]
  },
  Navacarros: {
    // https://commons.wikimedia.org/wiki/File:Navacarros_con_la_sierra_de_fondo.jpg
    foto: [
      'img/pueblo-navacarros.jpg',
      'Navacarros con la sierra de Béjar al fondo. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Parte de la estación de esquí de La Covatilla está en su término, que sube hasta los 2.364 metros del Canchal Negro.',
      'Su iglesia fue parroquia de cuatro pueblos, Palomares, Vallejera, La Hoya y Navacarros, y aún se ven las puertas por las que entraban los vecinos de cada uno.',
      'El «Libro Becerro» de la parroquia, empezado en 1729 por el cura Miguel Sánchez Castaño, cuenta la vida del pueblo hasta 1889. En el camino a Vallejera queda un puente romano.',
      'En julio se corre la Garduña Trail, con 28 kilómetros y 1.325 metros de subida. En 2026 se apuntaron 600 corredores.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Primera mitad del siglo XVII',
      estilo: 'De las más grandes de la comarca',
      datos: [
        ['Lienzo', '«Las bodas místicas de Santa Catalina»'],
        ['Ermita', 'El Humilladero, de 1645']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Navacarros'],
      [
        'La Gaceta de Salamanca (13/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/navacarros-acoge-sabado-segunda-edicion-garduna-trail-20260713171517-nt.html'
      ]
    ]
  },
  'Negrilla de Palencia': {
    // https://commons.wikimedia.org/wiki/File:Negrilla_de_Palencia,_Plaza_Mayor.jpg
    foto: [
      'img/pueblo-negrilla-de-palencia.jpg',
      'Plaza Mayor de Negrilla de Palencia. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Aparece como Nigriela en un documento de Fernando II del 29 de julio de 1173; en el siglo XIII ya se decía Negrilla.',
      'El «de Palencia» se lo añadieron por estar junto a Palencia de Negrilla, que a su vez toma el apellido de ella.',
      'Fue del cuarto de Armuña de la tierra de Salamanca y después señorío del obispo salmantino. Su iglesia es la de San Bartolomé.',
      'En la iglesia hay una Dolorosa de hacia 1600 con la madera dañada. En 2026 los vecinos vendían lotería y pinchos para pagar su restauración.'
    ],
    mon: { n: 'Iglesia de San Bartolomé', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Negrilla_de_Palencia'],
      [
        'La Gaceta de Salamanca (30/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/mision-vecinal-pueblo-salamanca-restaurar-dolorosa-siglo-20260829133546-nt.html'
      ]
    ]
  },
  Peñacaballera: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Pe%C3%B1acaballera_(Salamanca)_edited.jpg
    foto: [
      'img/pueblo-penacaballera.jpg',
      'Iglesia de Peñacaballera. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene de las «peñas caballeras»: grandes bolos de granito apoyados sobre una base estrecha, que parecen a punto de caerse.',
      'Nació hacia 1227, cuando Alfonso IX de León creó el concejo de Montemayor del Río. Su escudo lleva hojas de castaño, una peña caballera y un miliario romano: su término está en la Ruta de la Plata.',
      'En el paraje del Coto, hoy Colonia San Miguel, había un castaño que los entendidos tenían por uno de los más grandes de España, hasta que se secó y hubo que talarlo.',
      'El Coto es un jardín histórico de cuatro hectáreas terminado en 1910, con una gran escalinata y un cenador octogonal. Lo promovió el conde de Trespalacios.',
      'Aquí se come calderillo bejarano, patatas revueltas y zorongollo.'
    ],
    mon: {
      n: 'Coto de Nuestra Señora del Carmen',
      tipo: 'jardin',
      epoca: '1910',
      datos: [
        ['Arquitecto', 'Esteban Veyrat Pellorce'],
        ['Superficie', 'cuatro hectáreas']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pe%C3%B1acaballera'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Peñarandilla: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Pe%C3%B1arandilla.JPG
    foto: [
      'img/pueblo-penarandilla.jpg',
      'Iglesia de Peñarandilla. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Alfonso IX la nombra en 1217 como «Penaranda de Sordos». Luego fue Peñaranda a secas, y el diminutivo le llegó por la vecina y más grande Peñaranda de Bracamonte.',
      'Su escudo y su bandera, de 2019, recuerdan el mudéjar de la zona, la casa de Alba y los últimos viajes de santa Teresa, con un libro y una pluma.',
      'Su iglesia románico-mudéjar es de la época de la repoblación. El 15 de mayo el pueblo dedica una celebración a sus agricultores y ganaderos.',
      'El ábside mudéjar de la iglesia y su puerta antigua aparecieron al quitar una pared que los tapaba.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Edad Media',
      estilo: 'Románico-mudéjar',
      datos: [['Fiesta', 'la Asunción, el 15 de agosto']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pe%C3%B1arandilla'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Pizarral: {
    // https://commons.wikimedia.org/wiki/File:Pizarral_18.jpg
    foto: [
      'img/pueblo-pizarral.jpg',
      'Una calle de Pizarral. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre lo dice todo: el terreno es de pizarra, y de pizarra son sus fuentes y los puentecillos sobre el arroyo y el regato que cruzan el pueblo.',
      'Aparece escrito como «Piçarral» en 1629. Su caserío de Torozos quizá recuerde a los repobladores venidos de los Montes de Torozos, entre Palencia y Valladolid.',
      'Su escudo lleva un muro de pizarra, un rosario y una vaca negra. En 2020 estrenó su primera plaza pública, junto al Ayuntamiento.',
      'En 2019 recuperó, tras 65 años, la fiesta de Santa Bárbara: en diciembre sale la santa en procesión al caer el sol y se enciende una hoguera.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pizarral'],
      [
        'La Gaceta de Salamanca (12/12/2026)',
        'https://www.lagacetadesalamanca.es/provincia/pizarral-celebra-fiesta-invierno-honor-santa-barbara-20261212203940-ga.html'
      ]
    ]
  },
  'Puebla de Yeltes': {
    // https://commons.wikimedia.org/wiki/File:Ermita_del_Santo_Cristo_del_Humilladero,_Puebla_de_Yeltes_01.jpg
    foto: [
      'img/pueblo-puebla-de-yeltes.jpg',
      'Ermita del Santo Cristo del Humilladero. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Lo cruza el río Yeltes y otro más pequeño, el Altejos, al que llaman el Chico. Sobre este queda un puente de dos ojos, de pizarra y argamasa, de finales del siglo XII o principios del XIII.',
      'Por el Yeltes pasaba una calzada romana; de su puente quedan restos, y se usó hasta que en 1898 se levantó el Puente Nuevo, de cinco ojos.',
      'Su escudo lleva una rueda de molino y una rueda de carro sobre ondas de agua. Celebra a San Gil el 1 de septiembre.',
      'El techo de madera del presbiterio de su iglesia es renacentista y se restauró en 2021. Tiene tallados personajes de la época, con sus vestidos, tocados y peinados.',
      'En San Gil se juega al «caballo cagón»: se divide el suelo en cuadros y se apuesta dónde hará el caballo sus necesidades.'
    ],
    mon: {
      n: 'Iglesia de la Degollación de San Juan Bautista',
      tipo: 'iglesia',
      estilo: 'Con artesonado mudéjar',
      datos: [['Lo mejor', 'el artesonado que rodea el ábside']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Puebla_de_Yeltes'],
      [
        'Salamanca24horas (16/9/2021)',
        'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/iglesia-puebla-yeltes-luce-nuevo'
      ],
      [
        'La Gaceta de Salamanca (27/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/puebla-yeltes-rebosa-vida-san-gil-20260826050000-nt.html'
      ]
    ]
  },
  Salmoral: {
    // https://commons.wikimedia.org/wiki/File:Salmoral_22.jpg
    foto: [
      'img/pueblo-salmoral.jpg',
      'En la plaza de Salmoral. Foto: 19Tarrestnom65 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre viene del latín «sal muria», salmuera: habla de suelos salinos. San Morales, cerca de la capital, tendría el mismo origen.',
      'Fue de la Comunidad de Villa y Tierra de Ávila hasta el siglo XV, cuando pasó a la jurisdicción de Salamanca. Hoy linda con la provincia de Ávila.',
      'Sus pellejeros fueron tan conocidos que en la comarca llamaban «pelliqueros» a todos los de Salmoral. Su fiesta grande es San Roque, el 16 de agosto.',
      'La iglesia tiene naves laterales tan estrechas que parecen capillas.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Asunción',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      datos: [
        ['Construcción', 'sillares de granito'],
        ['Capilla mayor', 'bóveda estrellada']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Salmoral'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  'San Pelayo de Guareña': {
    // https://commons.wikimedia.org/wiki/File:San_Pelayo_de_la_Guare%C3%B1a_(16448584074).jpg
    foto: [
      'img/pueblo-san-pelayo-de-guarena.jpg',
      'Paisaje de San Pelayo de Guareña. Foto: Frayle from Salamanca · CC BY 2.0 · Wikimedia Commons'
    ],
    cur: [
      'Su iglesia románica es singular: por dentro es como un anfiteatro, con el altar más bajo que los fieles, que se sientan en gradas como en un teatro romano.',
      'En 1136 Alfonso VII lo dio al obispado de Salamanca, cuando se llamaba «Sant Pelayo».',
      'Hasta 1916 se llamó solo San Pelayo; ese año tomó el apellido de Guareña. Por su término corre la ribera de Cañedo, que nace en Topas.',
      'La capilla mayor es de la segunda mitad del siglo XII. Tiene un pequeño rosetón calado, muy al gusto del románico de Zamora.'
    ],
    mon: {
      n: 'Iglesia de San Pelayo',
      tipo: 'iglesia',
      estilo: 'Románica',
      datos: [['Interior', 'en gradas, como un anfiteatro']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/San_Pelayo_de_Guare%C3%B1a'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Sando: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Sando.jpg
    foto: ['img/pueblo-sando.jpg', 'Iglesia de Sando. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Lo repobló Ramiro II de León en el siglo X, y más tarde fue señorío de los agustinos.',
      'Está en la ruta que, según la tradición, hizo San Francisco de Asís por la provincia de Salamanca.',
      'Madoz lo describía en un terreno llano «y muy pintoresco», con monte de encina y roble y una iglesia de San Cristóbal que tenía como anejo el despoblado de Valero.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sando_(Salamanca)']]
  },
  Tenebrón: {
    cur: [
      'Dicen que aquí había un bosque tan espeso y oscuro, tan tenebroso, que de él viene el nombre; y que el vecino Dios le Guarde se llama así porque se bendecía a quien iba a cruzarlo.',
      'El 17 de mayo de 1690 Carlos II creó el marquesado de Tenebrón para Félix Nieto de Silva.',
      'En su cocina hay hornazo, patatas meneás y bollo maimón. La fiesta del pueblo es San Ceferino, el 26 de agosto.',
      'Conserva la matanza, el Lunes de Aguas y las Águedas.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Tenebr%C3%B3n']]
  },
  Valdehijaderos: {
    // https://commons.wikimedia.org/wiki/File:Panoramicavaldehijaderos.jpg
    foto: [
      'img/pueblo-valdehijaderos.jpg',
      'Vista de Valdehijaderos. Foto: W.R.C.D. · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'Es «Val de Ahijaderos»: un ahijadero es, según la RAE, un prado salmantino que se reserva para que críen las ovejas.',
      'El pueblo creció a lo largo de la Cañada Real Soriana Occidental, camino de los pastos de Extremadura. Sobre el arroyo de San Marcos, en la cañada, está «La Puente», de origen romano.',
      'La calva es su gran diversión: el campeón de España de 2012 es de aquí.',
      'Las dos campanas de la iglesia eran de 1928 y llevan grabado el nombre del alcalde de entonces. En abril de 2026 robaron la pequeña.',
      'Por San Marcos, el 25 de abril, es tradición comer huevos.'
    ],
    mon: {
      n: 'Iglesia de San Juan Degollado',
      tipo: 'iglesia',
      estilo: 'Parroquial',
      datos: [['Pila bautismal', 'de origen visigodo']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valdehijaderos'],
      [
        'La Gaceta de Salamanca (30/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/roban-campanas-iglesia-valdehijaderos-20260429063000-nt.html'
      ],
      [
        'La Gaceta de Salamanca (25/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/valdehijaderos-falta-cita-san-marcos-20260425200950-ga.html'
      ]
    ]
  },
  Valderrodrigo: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Se%C3%B1ora_del_Rosario_en_Valderrodrigo.jpg
    foto: [
      'img/pueblo-valderrodrigo.jpg',
      'Iglesia de Nuestra Señora del Rosario de Valderrodrigo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su nombre es «valle de Rodrigo», por quien dirigió su repoblación; hay quien apunta a Rodrigo González Girón, el de Ciudad Rodrigo.',
      'Fernando II lo dejó en manos de la Orden de Santiago en el siglo XII, y siguió en su obispado de León de Santiago hasta 1873.',
      'Tiene una estatua del Torito Perdigón, que da nombre a su fiesta del último fin de semana de julio. En octubre celebra Las Madrinas.',
      'El puente «El Ran», sobre el río de las Uces, es de 1904. En noviembre de 2025 un vehículo pesado hundió su empedrado.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora del Rosario', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valderrodrigo'],
      [
        'La Gaceta de Salamanca (22/11/2025)',
        'https://www.lagacetadesalamanca.es/provincia/identifican-presunto-autor-danos-historico-puente-ran-20251122113202-nt.html'
      ]
    ]
  },
  Valdunciel: {
    // https://commons.wikimedia.org/wiki/File:Valdunciel,_vista_de_la_poblaci%C3%B3n.jpg
    foto: [
      'img/pueblo-valdunciel.jpg',
      'Vista de Valdunciel. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Ya aparece como «Val Llonziel» en el fuero que Fernando II dio a Ledesma en 1161; en el siglo XIII se escribía Valnuziel.',
      'Perteneció al cuarto de Armuña de la tierra de Salamanca. El pueblo está a 804 metros, junto al arroyo de la Vega.',
      'A mediados del siglo XIX dependían de él las alquerías de Huelmos de Sañedo y Narros de Valdunciel. Su iglesia es la de San Vicente Mártir.',
      'Todavía se ve circular por el pueblo un tractor Lanz de los años cincuenta, matriculado como vehículo histórico.',
      'De aquí era el sacerdote Ángel Alonso Escribano, beatificado en 2017.'
    ],
    mon: { n: 'Iglesia de San Vicente Mártir', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Valdunciel'],
      [
        'La Gaceta de Salamanca (5/12/2024)',
        'https://www.lagacetadesalamanca.es/campo/motor-ruge-20241205123606-nt.html'
      ],
      [
        'Salamanca24horas (13/8/2017)',
        'https://www.salamanca24horas.com/provincia/comarca-de-salamanca/misa-accion-gracias-valdunciel-beatificacion'
      ]
    ]
  },
  Valsalabroso: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Valsalabroso.jpg
    foto: [
      'img/pueblo-valsalabroso.jpg',
      'Iglesia de Valsalabroso. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Casa_consistorial_de_Valsalabroso.jpg
      [
        'galeria/valsalabroso-2.jpg',
        'Ayuntamiento de Valsalabroso. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Fernando II lo nombra «Vallem Salebrosum» en un documento de diciembre de 1169.',
      'Los restos de un castro vetón muestran que ya había gente aquí en la Edad del Hierro.',
      'En el siglo XVI era señorío compartido entre la Corona y el arciprestazgo de Santiago de Compostela. Su iglesia está dedicada a San Ildefonso.',
      'En Las Uces está la ermita de la Madre de Dios, del siglo XII.'
    ],
    mon: { n: 'Iglesia de San Ildefonso', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Valsalabroso']]
  },
  'Villar de Gallimazo': {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_Villar_de_Gallimazo.jpg
    foto: [
      'img/pueblo-villar-de-gallimazo.jpg',
      'Vista de Villar de Gallimazo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1180 lo tomaron los ejércitos castellanos de Alfonso VIII, y Fernando II de León lo recuperó tres años después con el tratado de Fresno-Lavandera.',
      'La víspera de San Pedro ad Víncula, su fiesta grande del 1 de agosto, el pueblo se come las doce uvas frente al reloj del Ayuntamiento.',
      'Junto a su pedanía de Pedrezuela de San Bricio está el azud de Riolobos, una de las mayores reservas de aves migratorias de la provincia.',
      'A principios del siglo XX le llegó el tren, con la línea de Salamanca a Ávila.'
    ],
    mon: {
      n: 'Iglesia de San Pedro ad Víncula y San Felipe',
      tipo: 'iglesia',
      estilo: 'De ladrillo, con ábside románico-mudéjar',
      datos: [['Torre', 'de sillería, a los pies']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_Gallimazo']]
  },
  'Villar de Samaniego': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_Santo_Toribio_lateral.jpg
    foto: [
      'img/pueblo-villar-de-samaniego.jpg',
      'Iglesia de Santo Toribio de Villar de Samaniego. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta 1910 se llamó Villar de Ciervos, y cambió de nombre por las confusiones con Villar de Ciervo.',
      'Nació con la repoblación de Fernando II de León en el siglo XII. «Villar» quiere decir «pueblo» en leonés.',
      'Madoz lo describía con 30 casas y una iglesia de Santo Toribio, aneja de La Vídola. La rivera de la Peña marca su límite norte.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villar_de_Samaniego']]
  },
  Villarmayor: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Villarmayor.jpg
    foto: [
      'img/pueblo-villarmayor.jpg',
      'Iglesia de Villarmayor. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su término guarda el dolmen de El Torrejón, los dólmenes de El Guijo y el poblado neolítico de Peñamecer.',
      'Quedan una fuente romana y el arco de un puente romano, al que llaman «La Puente».',
      'En la Virgen de las Nieves, el 5 de agosto, se canta «la parodia», coplas que critican al Ayuntamiento y lo más sonado del año. La víspera de Santa Águeda las mujeres encienden una hoguera para quemar lo malo.',
      'El Ayuntamiento ha recuperado la fiesta de San Vicente, el 22 de enero. Se bebe «la Juana», una limonada que lleva de casi todo.'
    ],
    mon: {
      n: 'Dolmen de El Torrejón',
      tipo: 'roca',
      epoca: 'Megalítico',
      estilo: 'Sepulcro de piedra',
      datos: [['Cerca', 'los dólmenes de El Guijo']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villarmayor_(Salamanca)']]
  },
  'Vallejera de Riofrío': {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_Vallejera..jpg
    foto: [
      'img/pueblo-vallejera-de-riofrio.jpg',
      'Vista de Vallejera de Riofrío. Foto: Salmantino0 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la fiesta del Cristo, el segundo fin de semana de mayo, la procesión va acompañada de un cerezo cortado la víspera, colgado de galletas, rosquillas y perrunillas que los vecinos se comen al acabar.',
      'Antes se llamaba Vallegera de Béjar y era del cuarto de Valvaneda de la Comunidad de Villa y Tierra de Béjar. En su término está el puerto de Vallejera, a 1.200 metros.',
      'El castaño es casi el 60 % de sus árboles: con los pueblos vecinos de la sierra forma una de las zonas más castañeras de Europa.',
      'Es el segundo pueblo más alto de la provincia, a 1.240 metros, solo por detrás de La Hoya.',
      'La escuela, cerrada en 1978 por falta de niños, es hoy un alojamiento de 25 plazas.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Vallejera_de_Riofr%C3%ADo']]
  },
  Pelarrodríguez: {
    // https://commons.wikimedia.org/wiki/File:Panor%C3%A1mica_de_Pelarrodr%C3%ADguez_desde_la_dehesa.jpg
    foto: [
      'img/pueblo-pelarrodriguez.jpg',
      'Pelarrodríguez desde la dehesa. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tomaría el nombre de un tal Pelay o Pelayo Rodríguez que dirigió su repoblación; por eso los del pueblo lo llaman a menudo «Pelayo».',
      'En los documentos de Ramiro III y Bermudo II de León aparece un Pelayo Rodríguez, conde de Cea, cercano a la corte, aunque no se puede asegurar que fuera él.',
      'El municipio incluye la pequeña pedanía de Peramato.',
      'La pared trasera de la iglesia de San Esteban servía de frontón.',
      'Los vecinos de la calle El Cardadal tienen su propia fiesta de las greguerías, en honor a Ramón Gómez de la Serna.'
    ],
    mon: { n: 'Iglesia de San Esteban Protomártir', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pelarrodr%C3%ADguez'],
      [
        'La Gaceta de Salamanca (25/9/2026)',
        'https://www.lagacetadesalamanca.es/tu-gaceta/ecos/la-gaceta-pelarrodriguez-bonito-20260925105040-nt.html'
      ],
      [
        'Salamanca24horas (26/5/2020)',
        'https://www.salamanca24horas.com/provincia/ledesma-campo-charro/encuentro-virtual-amigos-pelarrodriguez-greguerias'
      ]
    ]
  },
  'Poveda de las Cintas': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Poveda_de_las_Cintas.jpg
    foto: [
      'img/pueblo-poveda-de-las-cintas.jpg',
      'Ayuntamiento de Poveda de las Cintas. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tras la repoblación de los reyes de León quedó en el cuarto de Villoria de la tierra de Salamanca.',
      'Madoz lo describía en una altura a la izquierda del río Guareña, cuyas aguas regaban algunos prados.',
      'Entonces su iglesia era de Nuestra Señora del Castillo y los vecinos bebían de una fuente de agua «de mala calidad por su crudeza». Hoy la parroquia es la de Nuestra Señora del Rosario.',
      'En 2026 el Ayuntamiento preparaba junto a la biblioteca una «tienda con vida», para volver a tener tienda y atender también a los pueblos cercanos.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Poveda_de_las_Cintas'],
      [
        'La Gaceta de Salamanca (8/11/2026)',
        'https://www.lagacetadesalamanca.es/provincia/nueva-tienda-vida-poveda-comarca-20261108185848-nt.html'
      ]
    ]
  },
  'Ahigal de Villarino': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Ahigal_de_Villarino_vista_lateral.jpg
    foto: [
      'img/pueblo-ahigal-de-villarino.jpg',
      'Iglesia de Ahigal de Villarino. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Ahigal viene del leonés «la figal», la higuera: en 1265 se escribía Figal, y desde el siglo XVII, La Higal.',
      'Madoz contaba a mediados del siglo XIX que tenía dos barrios y un palacio de los antiguos condes de Ledesma.',
      'Entonces pasaban de mil sus ovejas churras, y en su término había «mucha caza» de liebres, perdices, lobos y raposas.',
      'El «de Villarino» le vendría de la «roda» de Villarino, una de las partes de la tierra de Ledesma.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ahigal_de_Villarino']]
  },
  'Aldeaseca de Alba': {
    cur: [
      'El 2 de febrero celebra San Blas, y en la iglesia se bendicen las gargantas.',
      'Aquí nació en 1907 Amadora Gómez Alonso, la Madre Amadora, fundadora de las Celadoras del Reinado del Corazón de Jesús.',
      'Hace honor a su nombre: Madoz contaba que en el centro del pueblo solo había un pozo «de mala y escasa agua». Su fiesta grande es San Andrés, el 30 de noviembre.'
    ],
    mon: {
      n: 'Iglesia de San Andrés',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      estilo: 'Sobre un templo románico-mudéjar anterior',
      datos: [
        ['Retablo', 'rococó'],
        ['Remate', 'espadaña']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Aldeaseca_de_Alba']]
  },
  Barceo: {
    // https://commons.wikimedia.org/wiki/File:Casa_consistorial_de_Barceo.jpg
    foto: [
      'img/pueblo-barceo.jpg',
      'Ayuntamiento de Barceo. Foto: Rastrojo · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Es uno de los pocos pueblos de la provincia que se gobiernan en concejo abierto, con los vecinos reunidos en asamblea.',
      'En la Edad Media se llamaba Barteo, y su pedanía de Barceíno, Bartillino. El diminutivo indica que quienes la repoblaron venían de otras zonas del reino de León.',
      'Fue de la Orden de Santiago y dependió de su obispado de León hasta 1873, cuando pasó a la diócesis de Ciudad Rodrigo.',
      'Sus casas de granito labrado son un buen ejemplo de la arquitectura de La Ramajería.'
    ],
    mon: { n: 'Museo Etnográfico de Barceo', tipo: 'museo' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Barceo']]
  },
  Brincones: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Santiago_Apostol_en_Brincones_y_cruz_lateral.jpg
    foto: [
      'img/pueblo-brincones.jpg',
      'Iglesia de Santiago Apóstol, en Brincones. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'A su párroco lo llamaban «el obispillo de Brincones», porque de él dependían catorce vicarías.',
      'Cada vicario cobraba cien ducados del cura de Brincones, que a cambio se quedaba los diezmos de todas las vicarías, según Madoz.',
      'Por el pueblo pasaba la calzada de Aldeadávila de la Ribera a Ledesma y Salamanca.',
      'Nadie sabe seguro de dónde viene su nombre. El filólogo Pascual Riesco cree que era el mote de sus molinos, por cómo se movían con el agua.'
    ],
    mon: { n: 'Iglesia de Santiago Apóstol', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Brincones'],
      [
        'La Gaceta de Salamanca (2/7/2024)',
        'https://www.lagacetadesalamanca.es/provincia/mote-vinculado-agua-origen-curioso-nombre-pueblo-20240702103055-nt.html'
      ]
    ]
  },
  'Canillas de Abajo': {
    // https://commons.wikimedia.org/wiki/File:Fachada_del_palacio_de_Canillas_de_Abajo.jpg
    foto: [
      'img/pueblo-canillas-de-abajo.jpg',
      'Palacio del marqués de Canillas, en Canillas de Abajo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Caniellas de Pero Nunno.',
      'Sus pedanías ya existían entonces con otros nombres: Quejigal era Quexigal, y Sagos era Sabugo.',
      'Conserva el palacio del marqués de Canillas. El pueblo está a 814 metros, junto al río Seco, y la autovía A-62 cruza su término.',
      'Su iglesia parroquial es la de San Vicente Mártir.'
    ],
    mon: { n: 'Palacio del marqués de Canillas', tipo: 'palacio' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Canillas_de_Abajo']]
  },
  Cantalpino: {
    // https://commons.wikimedia.org/wiki/File:Cantalpino_iglesia_SPedro_07.jpg
    foto: [
      'img/pueblo-cantalpino.jpg',
      'Iglesia de San Pedro Apóstol, en Cantalpino. Foto: Cruccone · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    cur: [
      'En un testamento de 1264 aparece como Candelpino. El «Cant-» de Cantalpino, Cantalapiedra y Cantaracillo vendría de «campo», quizá campo de batalla: los tres están en la antigua frontera de León y Castilla.',
      'Aquí nació sor Eusebia Palomino, la monja salesiana que beatificó Juan Pablo II.',
      'En 1950 llegó a tener 2.490 habitantes; hoy ronda los 800.',
      'La iglesia está llena de marcas de cantero, y al pie de la torre se abre una portada plateresca.'
    ],
    mon: {
      n: 'Iglesia de San Pedro Apóstol',
      tipo: 'iglesia',
      epoca: 'Naves y torre del siglo XVI, cabecera del XVIII',
      estilo: 'Renacentista y barroca',
      datos: [
        ['Portada de la torre', 'plateresca'],
        ['Protección', 'Bien de Interés Cultural']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Cantalpino'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/en/heritage-culture/churches-chapels/parish-church-san-pedro-apostol-cantalpino'
      ],
      ['Tus Casas Rurales', 'https://www.tuscasasrurales.com/que-ver-en-cantalpino-5564.htm'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Castraz: {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Castraz.jpg
    foto: [
      'img/pueblo-castraz.jpg',
      'Ayuntamiento de Castraz. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En su pedanía de Sepúlveda de Yeltes está la ermita de la Virgen de la Vega, que se tiene por templaria.',
      'Pedraza de Yeltes, hoy despoblado, conserva una torre y una ermita.',
      'En 1887 vivían aquí 385 personas; hoy son poco más de treinta.',
      'En el dolmen de Sepúlveda aparecieron objetos de adorno prehistóricos.'
    ],
    mon: { n: 'Torre de Pedraza de Yeltes', tipo: 'torre' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Castraz'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/']
    ]
  },
  'Cilleros de la Bastida': {
    // https://commons.wikimedia.org/wiki/File:Cilleros_de_la_Bastida,_fuente.jpg
    foto: [
      'img/pueblo-cilleros-de-la-bastida.jpg',
      'Fuente de Cilleros de la Bastida. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'De aquí es Agustín Sánchez Vidal, ensayista, guionista y novelista.',
      'Su fiesta de San Juan, el 24 de junio, se pasó al 24 de agosto para que pudiera venir más gente. También celebra Santa Lucía, el 13 de diciembre.',
      'Madoz contaba que el Yeltes se cruzaba aquí por dos puentecitos de madera por los que solo podían pasar personas.',
      'En 2024 era el municipio con menos habitantes de la provincia: 21 en el censo y una docena a diario. Son dos calles y una plazuela con fuente.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Cilleros_de_la_Bastida'],
      [
        'La Gaceta de Salamanca (8/5/2024)',
        'https://www.lagacetadesalamanca.es/provincia/vive-pueblo-pequeno-salamanca-20240507060000-nt.html'
      ]
    ]
  },
  'Doñinos de Ledesma': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Zafrón_(Salamanca).jpg
    foto: [
      'img/pueblo-doninos-de-ledesma.jpg',
      'Iglesia de Zafrón, pedanía de Doñinos de Ledesma. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hay dos dólmenes en su término: uno en la ribera de la Gudina, en Zafrón, y el de Carrasco Zapata, en Tozas.',
      'Su pedanía de Zafrón se fundó en el siglo X, en tiempos de Ramiro II de León.',
      'Conserva una fuente medieval, y celebra San Blas el 3 de febrero.'
    ],
    mon: {
      n: 'Dolmen de Carrasco Zapata',
      tipo: 'roca',
      epoca: 'Megalítico',
      datos: [['Dónde', 'en Tozas']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Do%C3%B1inos_de_Ledesma']]
  },
  'El Maíllo': {
    // https://commons.wikimedia.org/wiki/File:El_Maíllo,_plaza_de_España.jpg
    foto: [
      'img/pueblo-el-maillo.jpg',
      'Plaza de España de El Maíllo. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su plato más raro es «el limón»: limones, naranjas, chorizo, huevo cocido, ajo y, si se quiere, sardinas en lata, con una salsa de yema y vino. Lo típico de diario son las patatas meneás.',
      'De su pasado se sabe poco, porque el archivo municipal ardió en la década de 1930.',
      'Madoz lo llamaba Mahillo, y contaba que por casi todas sus calles pasaban arroyuelos de agua.',
      'En octubre, por la Virgen del Rosario, hay encierro a caballo. Antes se almuerza en la dehesa: más de 300 bocadillos de escabeche en 2026.'
    ],
    mon: { n: 'Iglesia de Santa María Magdalena', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Ma%C3%ADllo'],
      [
        'La Gaceta de Salamanca (5/10/2026)',
        'https://www.lagacetadesalamanca.es/provincia/brillante-rapido-encierro-caballo-maillo-20261005143428-ga.html'
      ]
    ]
  },
  'El Manzano': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Julián_Martir_en_El_Manzano_lateral.jpg
    foto: [
      'img/pueblo-el-manzano.jpg',
      'Iglesia de San Julián Mártir, en El Manzano. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'La espadaña de su iglesia tiene una rareza: está construida al revés.',
      'A su «fuente romana» le viene el nombre del parecido: es de principios del siglo XIX y servía sobre todo de lavadero.',
      'El primer sábado de octubre es su Fiesta Mayor, la del Rosario: las madrinas, vestidas de charras, sacan a la Virgen en procesión y luego se pujan los bollos maimones.',
      'La iglesia de San Julián tiene un artesonado de madera de influencia mudéjar.'
    ],
    mon: {
      n: 'Iglesia de San Julián Mártir',
      tipo: 'iglesia',
      epoca: 'Siglo XVI',
      estilo: 'De sillería',
      datos: [
        ['Dentro', 'frescos y artesonado'],
        ['Fuera', 'un vía crucis esculpido en piedra']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Manzano_(Espa%C3%B1a)'],
      [
        'La Gaceta de Salamanca (15/6/2025)',
        'https://www.lagacetadesalamanca.es/provincia/arcos-ecos-emociono-iglesia-manzano-20250615180709-ga.html'
      ]
    ]
  },
  'El Payo': {
    // https://commons.wikimedia.org/wiki/File:El_Payo,_fuente.jpg
    foto: ['img/pueblo-el-payo.jpg', 'Fuente de El Payo. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Por San Juan, los quintos levantan en la plaza una viga de 23 metros, a fuerza de sogas.',
      'En la Edad Media se llamaba Payo de Valencia, y fue señorío de la familia de los Águila.',
      'Madoz contaba que era una sola calle en cuesta, con la iglesia en lo más alto.',
      'En 1950 pasaba de 2.000 habitantes; hoy ronda los 300.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Payo'],
      ['Festivales de España', 'https://www.festivalesdeespana.com/festival/fiestas-de-san-juan-el-payo'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/']
    ]
  },
  'El Sahugo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro_Apóstol,_El_Sahugo_01.jpg
    foto: [
      'img/pueblo-el-sahugo.jpg',
      'Iglesia de San Pedro Apóstol, en El Sahugo. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Antes se llamaba simplemente Saugo, y así lo escribía todavía Madoz a mediados del siglo XIX.',
      'Alrededor del pueblo había, según Madoz, varias fuentes de «excelentes aguas», y unas cuantas casas quedaban al otro lado del arroyo Mayas.',
      'En 1887 pasó de mil habitantes; hoy no llega a 200. De su término es también Posadillas.',
      'En 2024 su único bar cumplió 50 años. Para celebrarlo, las vecinas se hicieron una foto «asaltando» una taberna de los años sesenta, cuando era cosa de hombres.',
      'Conserva la costumbre de levantar un pino en las fiestas.'
    ],
    mon: { n: 'Iglesia de San Pedro Apóstol', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/El_Sahugo'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/'],
      [
        'La Gaceta de Salamanca (3/9/2024)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/concurso-pueblo-mujeres-sahugo-asaltan-taberna-20240902060500-nt.html'
      ],
      [
        'La Gaceta de Salamanca (3/11/2025)',
        'https://www.lagacetadesalamanca.es/provincia/primeros-pasos-declarar-bien-interes-cultural-tradicion-20251103171041-nt.html'
      ]
    ]
  },
  'Encinas de Arriba': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Encinas_de_Arriba.jpg
    foto: [
      'img/pueblo-encinas-de-arriba.jpg',
      'Vista de Encinas de Arriba. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Ejeme está a menos de dos kilómetros, pero en la otra orilla del Tormes: por carretera hay más de quince.',
      'En la Edad Media se llamaba Ezinas. Su escudo lleva tres encinas.',
      'En tiempos de Madoz no había puente: el Tormes se cruzaba por un vado cuando traía poca agua, y se pescaban truchas, tencas, barbos y anguilas.',
      'En julio los vecinos bajan más de un kilómetro del Tormes en barcas hechas por ellos, cuanto más raras mejor. En 2026 fue la edición número 16.',
      'Sus fiestas de invierno son por San Esteban, el 26 de diciembre, con procesión y matanza.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Encinas_de_Arriba'],
      [
        'La Gaceta de Salamanca (24/7/2026)',
        'https://www.lagacetadesalamanca.es/provincia/preparado-nueva-edicion-descenso-tormes-encinas-arriba-20260723070000-nt.html'
      ],
      [
        'La Gaceta de Salamanca (26/12/2025)',
        'https://www.lagacetadesalamanca.es/provincia/encinas-arriba-rinde-honores-san-esteban-dia-20251226191250-nt.html'
      ]
    ]
  },
  Espadaña: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_La_Espadaña.jpg
    foto: ['img/pueblo-espadana.jpg', 'Vista de Espadaña. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'En la Edad Media se escribía Spadana.',
      'Son tres pueblos en uno: Espadaña, Pedernal y Becerril.',
      'En 1887 el municipio tenía 410 habitantes; hoy, poco más de treinta.'
    ],
    mon: { n: 'Iglesia de Santa Ana', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Espada%C3%B1a_(Salamanca)'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/']
    ]
  },
  Garcirrey: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Garcirrey_espadaña.jpg
    foto: [
      'img/pueblo-garcirrey.jpg',
      'Iglesia de Garcirrey. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Antes era García Rey: el nombre apuntaría a que lo fundó García I de León, que reinó del 910 al 914.',
      'Fue cabeza de una de las «rodas» en que se repartía la tierra de Ledesma.',
      'Su término reúne nueve lugares, uno de ellos despoblado, con nombres como Alcornocal, Berrocalejo o Casasola de la Encomienda.',
      'Es el segundo municipio de la provincia con más proporción de vecinos con estudios superiores: 28 de 56, según el INE en 2025.'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Garcirrey'],
      [
        'La Gaceta de Salamanca (10/3/2025)',
        'https://www.lagacetadesalamanca.es/provincia/aldeatejada-garcirrey-cabeza-pueblos-universitarios-20250309061500-nt.html'
      ]
    ]
  },
  'Gejuelo del Barro': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Gejuelo_del_Barro.jpg
    foto: [
      'img/pueblo-gejuelo-del-barro.jpg',
      'Iglesia de Gejuelo del Barro. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la dehesa de Muélledes está el dolmen de la Casa del Moro, del cuarto milenio antes de Cristo y casi intacto.',
      'En el siglo XIII se llamaba Sexolo, y en el XV, Xexuelo.',
      'Madoz lo describía en un llano cercado de peñas y monte, con 26 casas y una iglesia de Santa Bárbara.',
      'En 2025 los vecinos dibujaron en el campo una vaca morucha gigante con bolos de forraje y se metieron dentro para la foto. Ganaron el primer premio de fotografía de «Así somos en mi pueblo».'
    ],
    mon: {
      n: 'Dolmen de la Casa del Moro',
      tipo: 'roca',
      epoca: 'Cuarto milenio antes de Cristo',
      datos: [['Dónde', 'en la dehesa de Muélledes']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Gejuelo_del_Barro'],
      [
        'La Gaceta de Salamanca (1/9/2025)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/concurso-pueblo-gejuelo-barro-late-ritmo-vaca-20250829050000-nt.html'
      ],
      [
        'La Gaceta de Salamanca (20/9/2025)',
        'https://www.lagacetadesalamanca.es/especiales/asi-somos-en-mi-pueblo/conoce-ganadores-concurso-pueblo-20250919061300-nt.html'
      ]
    ]
  },
  'Herguijuela de Ciudad Rodrigo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Señora_de_las_Nieves,_Herguijuela_de_Ciudad_Rodrigo.jpg
    foto: [
      'img/pueblo-herguijuela-de-ciudad-rodrigo.jpg',
      'Iglesia de Nuestra Señora de las Nieves, en Herguijuela de Ciudad Rodrigo. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Herguijuela viene del latín «ecclesiola», iglesita. Podría recordar una pequeña iglesia de época visigoda.',
      'Un arroyo parte el pueblo en dos laderas, y por su término pasan el Águeda y el Agadones.',
      'De su municipio es también Cespedosa de Agadones.',
      'En el paraje de El Castillo quedan restos de un recinto amurallado. En el pueblo, las casas son de pizarra y hay una ermita del Cristo de los Remedios.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de las Nieves', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Herguijuela_de_Ciudad_Rodrigo'],
      [
        'La Gaceta de Salamanca (21/5/2024)',
        'https://www.lagacetadesalamanca.es/provincia/pueblo-nombre-largo-provincia-salamanca-20240521170048-nt.html'
      ]
    ]
  },
  'Herguijuela del Campo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_la_Purificación_de_Nuestra_Señora_en_Herguijuela_del_Campo.jpg
    foto: [
      'img/pueblo-herguijuela-del-campo.jpg',
      'Iglesia de la Purificación, en Herguijuela del Campo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta la década de 1920 se llamó Herguijuela de la Sierpe, por el pueblo vecino.',
      'Su nombre medieval era El Erguixuela, del latín «ecclesiola», iglesita. Y «campo» quería decir terreno sin árboles.',
      'En tiempos de Madoz la mayor parte de sus tierras eran del marqués de Cerralbo.',
      'Se fundó en el siglo XIV. Sus fiestas son el 2 de febrero y el 14 de junio.'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Herguijuela_del_Campo']]
  },
  Iruelos: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_Nuestra_Señora_del_Rosario_campanario.jpg
    foto: [
      'img/pueblo-iruelos.jpg',
      'Campanario de la iglesia de Iruelos. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Puente_sobre_el_r%C3%ADo_Parpatelas_en_Iruelos.jpg
      [
        'galeria/iruelos-2.jpg',
        'Puente sobre el Parpatelas, en Iruelos. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En el siglo XII, cuando entró en la tierra de Ledesma, se llamaba Oriolos.',
      'Madoz contaba que todas sus casas formaban una sola calle, ancha y sin empedrar.',
      'Fuera del pueblo está la ermita de la Santísima Trinidad, que la gente llamaba «Mesón Nuevo», junto a la calzada de Ledesma.',
      'Aquí se apunta la lluvia para la Agencia Estatal de Meteorología desde marzo de 1954. En 2023 la Agencia premió a la vecina que se encarga desde 2001.',
      'En 2026 estrenó un monumento diseñado por dos vecinos.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora del Rosario', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iruelos'],
      [
        'Salamanca24horas (24/3/2023)',
        'https://www.salamanca24horas.com/provincia/estacion-pluviometrica-iruelos-recibe-nueve'
      ],
      [
        'Salamanca24horas (29/3/2026)',
        'https://www.salamanca24horas.com/provincia/vitigudino-arribes-abadengo/iruelos-rinde-homenaje-identidad-inauguracion'
      ]
    ]
  },
  'Ituero de Azaba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Silvestre,_Ituero_de_Azaba.jpg
    foto: [
      'img/pueblo-ituero-de-azaba.jpg',
      'Iglesia de San Silvestre, en Ituero de Azaba. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Fituero.',
      'Su escudo lleva una tiara de papa sobre una pila bautismal: su iglesia es de San Silvestre, que fue papa.',
      'Todo el término era, según Madoz, un encinar con algún roble, y junto a la rivera de Azaba había huertos de toda clase de legumbres.'
    ],
    mon: { n: 'Iglesia de San Silvestre', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ituero_de_Azaba']]
  },
  'La Bastida': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Francisco_de_Asís,_La_Bastida_02.jpg
    foto: [
      'img/pueblo-la-bastida.jpg',
      'Iglesia de San Francisco de Asís, en La Bastida. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Es de los pueblos más pequeños de la provincia: 22 habitantes en 2025.',
      'Por él pasa el Yeltes recién nacido, que en tiempos de Madoz regaba la mitad de sus tierras.',
      'Sus vecinos hacían y vendían cisco, y en el monte había jabalíes, ciervos y corzos.'
    ],
    mon: { n: 'Iglesia de San Francisco de Asís', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Bastida_(Salamanca)'],
      ['INE, Padrón municipal', 'https://www.ine.es/jaxiT3/Tabla.htm?t=2891']
    ]
  },
  'La Bouza': {
    // https://commons.wikimedia.org/wiki/File:La_panorámicica_de_La_Bouza.jpg
    foto: ['img/pueblo-la-bouza.jpg', 'Vista de La Bouza. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'La repoblaron gallegos de Orense, y hasta principios del siglo XX se habló aquí un dialecto gallego-portugués.',
      'Su nombre significa «bosque denso» en leonés y en gallego.',
      'Alfonso IX de León se la dio al monasterio de Santa María de Aguiar. Con el Tratado de Alcañices, en 1297, el monasterio quedó en Portugal y el pueblo, en la frontera.',
      'No tuvo escudo hasta 2026. Lleva un león, flores de lis por los monjes del Císter, y carrascas y espigas de centeno por el nombre del pueblo.',
      'Es de los pocos pueblos con más mujeres que hombres: un 45 % más en 2025.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Bouza'],
      [
        'La Gaceta de Salamanca (20/4/2026)',
        'https://www.lagacetadesalamanca.es/provincia/bouza-presume-identidad-luz-propio-escudo-20260419172707-nt.html'
      ],
      [
        'La Gaceta de Salamanca (3/12/2025)',
        'https://www.lagacetadesalamanca.es/salamanca/tres-pueblos-salmantinos-dos-hombres-censados-mujer-20251202192324-nt.html'
      ]
    ]
  },
  'La Cabeza de Béjar': {
    // https://commons.wikimedia.org/wiki/File:SA-La_Cabeza_de_Béjar_09.jpg
    foto: [
      'img/pueblo-la-cabeza-de-bejar.jpg',
      'Ermita de San Roque, en La Cabeza de Béjar. Foto: Adolfobrigido · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llama «La Cabeza» porque aquí empezaban la tierra de Béjar y Castilla: al otro lado del arroyo de la Mula ya era el reino de León.',
      'Ese arroyo, un regatillo, ya aparece como frontera en un documento de Alfonso VIII de 1193.',
      'En uno de sus cerros había, según Madoz, infinidad de piedrecitas transparentes y otras mayores con cristal de roca.',
      'A mediados del siglo XIX muchos hombres eran arrieros de aceite y grano, y las mujeres hilaban lana para las fábricas de Béjar.'
    ],
    mon: { n: 'Iglesia de la Purísima Concepción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Cabeza_de_B%C3%A9jar']]
  },
  'La Calzada de Béjar': {
    // https://commons.wikimedia.org/wiki/File:La_Calzada_de_Bejar_desde_el_fortín_romano.jpg
    foto: [
      'img/pueblo-la-calzada-de-bejar.jpg',
      'La Calzada de Béjar, desde el fortín romano. Foto: pacorro39 · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Ermita_La_Calzada.JPG
      [
        'galeria/la-calzada-de-bejar-2.jpg',
        'Ermita del Cristo de la Misericordia, en La Calzada de Béjar. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Debe su nombre a la Vía de la Plata, y tiene un fortín romano.',
      'La calzada lo partía en dos obispados: a un lado, La Calzada era de Coria; al otro, la calle de las Casas de la Calzada era de Plasencia.',
      'El 14 de septiembre, de noche, los vecinos pasean al Cristo en procesión y cantan ante las casas que lo piden.',
      'Era pueblo de frontera: La Calzada pertenecía al reino de León y quedaba fuera de la tierra de Béjar.',
      'Tiene iglesia de la Asunción y ermita del Cristo de la Misericordia.'
    ],
    mon: { n: 'Fortín romano', tipo: 'torre', epoca: 'Época romana' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Calzada_de_B%C3%A9jar']]
  },
  'La Hoya': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_La_Hoya.jpg
    foto: ['img/pueblo-la-hoya.jpg', 'Vista de La Hoya. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    cur: [
      'Es el municipio más alto de la provincia: el pueblo está a 1.242 metros.',
      'Desde aquí sube la carretera a la estación de esquí de La Covatilla.',
      'Con el agua que baja de la sierra se regaban prados de «yerbas muy finas», contaba Madoz, que ponía su clima como «muy frío».',
      'Su patrón es el Espíritu Santo, y la fiesta, el Domingo de Pentecostés. Tiene un mirador nuevo.'
    ],
    mon: { n: 'Iglesia del Espíritu Santo', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/La_Hoya_(Salamanca)'],
      [
        'La Gaceta de Salamanca (23/5/2026)',
        'https://www.lagacetadesalamanca.es/provincia/festival-candela-llega-pueblo-alto-provincia-20260523160538-ga.html'
      ],
      [
        'La Gaceta de Salamanca (24/5/2026)',
        'https://www.lagacetadesalamanca.es/provincia/espiritu-santo-vuelve-hoya-bendecir-fieles-20260524210719-ga.html'
      ]
    ]
  },
  'La Redonda': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Martín_en_La_Redonda_con_la_torre.jpg
    foto: [
      'img/pueblo-la-redonda.jpg',
      'Iglesia de San Martín y su torre, en La Redonda. Foto: Hovallef · CC BY 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Cerca del pueblo está la Peña del Perdón, con una leyenda sobre un pecado perdonado.',
      'Hacia Sobradillo queda el dolmen de los Pedazos de La Mata.',
      'Fue de los templarios hasta que se disolvió la orden, y después del obispo de Ciudad Rodrigo, hasta el siglo XIX.'
    ],
    mon: { n: 'Iglesia de San Martín', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Redonda']]
  },
  'La Sierpe': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_La_Sierpe.jpg
    foto: [
      'img/pueblo-la-sierpe.jpg',
      'Vista de La Sierpe. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Era una dehesa que sus vecinos llevaban en renta de padres a hijos, y acabaron comprándola.',
      'En 1939 la dueña quiso desahuciarlos. Ganaron el pleito en Sequeros y en Salamanca, y el 16 de diciembre de 1940 firmaron la escritura.',
      'La repartieron en 96 partes entre 19 renteros, y con los gastos les costó cerca de un millón y medio de pesetas.',
      'Hoy tiene menos de cincuenta vecinos, y en invierno quedan unos veinte.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/La_Sierpe_(Salamanca)']]
  },
  Lagunilla: {
    // https://commons.wikimedia.org/wiki/File:La_ermita_del_Cristo_Afligido_en_Lagunilla_portada.jpg
    foto: [
      'img/pueblo-lagunilla.jpg',
      'Ermita del Cristo Afligido, en Lagunilla. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Plaza_y_fuente_en_Lagunilla.jpg
      [
        'galeria/lagunilla-2.jpg',
        'Plaza y fuente de Lagunilla. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'Tuvo palacio de verano de los obispos de Coria, de 1686: hasta aquí llegaba su diócesis.',
      'En 1922 pasó por aquí Alfonso XIII camino de Las Hurdes.',
      'Su hospital de Santo Domingo, de 1696, cuidó a muchos soldados heridos en la guerra de la Independencia.',
      'Hasta 1572 se representaban autos sacramentales en la iglesia, en el atrio y en el cementerio.',
      'Una letrilla puesta en boca de los moros recuerda un tesoro en el valle: «¡Ay, Hornacín, Hornacín, si supieran los cristianos el oro que queda en ti!».'
    ],
    mon: {
      n: 'Palacio Episcopal',
      tipo: 'palacio',
      epoca: '1686',
      datos: [['También', 'ermita del Cristo de los Afligidos, de 1697']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Lagunilla_(Salamanca)']]
  },
  'Las Casas del Conde': {
    // https://commons.wikimedia.org/wiki/File:Las_Casas_del_Conde1.jpg
    foto: [
      'img/pueblo-las-casas-del-conde.jpg',
      'Vista de Las Casas del Conde. Foto: Jarana · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Su primer nombre fue Las Casas del Sapo; después, Villanueva de las Casas.',
      'En 1757 el rey lo hizo villa y le dio montes de El Cabaco. El pleito que siguió ocupa 1.720 páginas, y en 1763 lo ganó El Cabaco.',
      'Un arroyo separa sus dos barrios, el Viejo y el Nuevo, unidos por un puente.',
      'Aquí maduran hasta naranjos y limoneros. Por el camino «Asentadero-Bosque de los Espejos», que pasa por el pueblo, hay olivos tallados.'
    ],
    mon: {
      n: 'Iglesia de Santa Catalina',
      tipo: 'iglesia',
      datos: [['Cerca', 'un vía crucis de granito que acaba en tres cruces']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Las_Casas_del_Conde']]
  },
  Molinillo: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Molinillo.jpg
    foto: [
      'img/pueblo-molinillo.jpg',
      'Vista de Molinillo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Está en un espolón a más de 200 metros por encima del Sangusín, que por aquí se junta con el Alagón.',
      'Un visitador del obispado escribió a principios del siglo XVII que casi se mata al llegar, porque «rodó la mula conmigo».',
      'El mismo visitador cuenta que un cura al que desterraron por ladrón se llevó «de rabia» la tabla con las misas que debían los vecinos.',
      'Hasta 2007 tuvo una bodega cooperativa con vino muy apreciado en la comarca.'
    ],
    mon: { n: 'Iglesia de San Bartolomé', tipo: 'iglesia', datos: [['Fiesta', '24 de agosto']] },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Molinillo']]
  },
  'Monforte de la Sierra': {
    // https://commons.wikimedia.org/wiki/File:SDFMDS01_edited.jpg
    foto: [
      'img/pueblo-monforte-de-la-sierra.jpg',
      'Monforte de la Sierra. Foto: Sotos · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'De aquí era Tomás González Hernández (1780-1833), que reorganizó el Archivo de Simancas después de la guerra de la Independencia.',
      'Por su término pasa el Camino del Agua, una ruta de unos 9 kilómetros desde Mogarraz con esculturas en el bosque, como «Serena», una ninfa entre los árboles.',
      'Madoz contaba que casi todo el pueblo era una sola calle, con casas de dos y tres pisos.',
      'El Camino del Agua cruza el río Bocino por una pasarela y el arroyo Milano por dos puentes, y tiene un mirador sobre Mogarraz.',
      'Quedan casas serranas de madera, con sus tramoneras.'
    ],
    mon: {
      n: 'Iglesia de San Miguel Arcángel',
      tipo: 'iglesia',
      datos: [
        ['Torre', 'de sillería'],
        ['Dónde', 'en lo más alto del pueblo']
      ]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Monforte_de_la_Sierra']]
  },
  'Navalmoral de Béjar': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Navalmoral_de_Béjar.JPG
    foto: [
      'img/pueblo-navalmoral-de-bejar.jpg',
      'Iglesia de Navalmoral de Béjar. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Tiene su día de la tortilla: los vecinos suben a la peña de La Corbera y comparten las que hacen con patatas de sus huertas.',
      'Hasta el siglo XX se llamó solo Navalmoral.',
      'En tiempos de Madoz su cura atendía también una parte de Béjar, el arrabal.',
      'Todavía se hacen la vendimia y la matanza a la antigua usanza.'
    ],
    mon: { n: 'Iglesia de San Bartolomé Apóstol', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Navalmoral_de_B%C3%A9jar'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/']
    ]
  },
  Navamorales: {
    // https://commons.wikimedia.org/wiki/File:Puestasol_era_cerrada.JPG
    foto: [
      'img/pueblo-navamorales.jpg',
      'Puesta de sol en Navamorales. Foto: Navamorales · Dominio público · Wikimedia Commons'
    ],
    cur: [
      'Aquí el río Corneja desemboca en el Tormes.',
      'Conserva un dolmen del Neolítico, y han aparecido monedas romanas en su término.',
      'Fue de Ávila hasta finales del siglo XVI, cuando pasó con los duques de Alba a Salamanca.',
      'Los quintos corrían los gallos a caballo; en los últimos años los cambiaron por cintas de tela.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Natividad',
      tipo: 'iglesia',
      epoca: 'Primera fase acabada hacia 1506',
      datos: [['Dentro', 'las tallas de Santa Justa y Santa Rufina']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Navamorales']]
  },
  'Navarredonda de la Rinconada': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Navarredonda_de_la_Rinconada.jpg
    foto: [
      'img/pueblo-navarredonda-de-la-rinconada.jpg',
      'Vista de Navarredonda de la Rinconada. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'A sus vecinos los llaman «caleros»: el pueblo está en la zona de Las Quilamas conocida como La Calería.',
      'En la Edad Media era del arciprestazgo de la Valdobla.',
      'Celebra sus fiestas el 1 de junio y el 30 de noviembre.',
      'En La Rueda, una gran losa de pizarra al aire libre, hay grabados de escaleras, pies y jinetes con sus caballos.'
    ],
    mon: { n: 'Grabados de La Rueda', tipo: 'roca', datos: [['Situación', 'junto al Pico de la Cueva']] },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Navarredonda_de_la_Rinconada'],
      ['Escapada Rural', 'https://www.escapadarural.com/que-hacer/navarredonda-de-la-rinconada'],
      [
        'Monumentos de Castilla y León (Junta)',
        'https://analisis.datosabiertos.jcyl.es/explore/dataset/relacion-monumentos/'
      ]
    ]
  },
  Pastores: {
    // https://commons.wikimedia.org/wiki/File:Casa_consistorial_de_Pastores.jpg
    foto: [
      'img/pueblo-pastores.jpg',
      'Ayuntamiento de Pastores. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 2026, con 56 vecinos, programó para sus fiestas de verano un concierto gratis de Leticia Sabater en la Plaza Mayor.',
      'Su fiesta es San Pedro de Alcántara, el 19 de octubre, con misa solemne y merienda en el centro social.',
      'En su término está el despoblado de Cuadrados.'
    ],
    mon: { n: 'Iglesia de San Pedro de Alcántara', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pastores_(Salamanca)'],
      [
        'SALAMANCArtv: Leticia Sabater en Pastores',
        'https://salamancartvaldia.es/noticia/2026-07-31-leticia-sabater-entre-las-propuestas-musicales-de-las-fiestas-de-verano-de-pastores-395044'
      ],
      [
        'SALAMANCArtv: San Pedro de Alcántara',
        'https://salamancartvaldia.es/noticia/2026-10-19-los-vecinos-de-pastores-comparten-la-fiesta-de-san-pedro-de-alcantara-399369'
      ]
    ]
  },
  'Pedraza de Alba': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Pedraza_de_Alba.jpg
    foto: [
      'img/pueblo-pedraza-de-alba.jpg',
      'Vista de Pedraza de Alba. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Lo habrían repoblado gentes de Pedraza, la villa de Segovia, que le dieron su nombre.',
      'Madoz le contaba 130 habitantes; en 1950 llegó a 833, y hoy tiene algo más de 200.',
      'En su término está el despoblado de Gómez Velasco, que ya entonces dependía de su párroco.',
      'En enero de 2025 bajó a 11,2 grados bajo cero, la tercera mínima de España ese día.'
    ],
    mon: { n: 'Iglesia de San Juan Bautista', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pedraza_de_Alba'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/'],
      [
        'La Gaceta de Salamanca (16/1/2025)',
        'https://www.lagacetadesalamanca.es/provincia/frio-polar-llega-municipios-salmantinos-gente-sale-20250115061500-nt.html'
      ]
    ]
  },
  'Peralejos de Arriba': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Peralejos_de_Arriba.jpg
    foto: [
      'img/pueblo-peralejos-de-arriba.jpg',
      'Iglesia de Peralejos de Arriba. Foto: Mscs · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Perreleios de Suso: «suso» quería decir arriba.',
      'El nombre de hoy ya aparece en un inventario del archivo de la catedral de Salamanca de 1616.',
      'Celebra San Mateo el 21 de septiembre, y tiene una ermita de Nuestra Señora de los Villares.',
      'Desde el siglo XII fue de la tierra de Ledesma.'
    ],
    mon: { n: 'Ermita de Nuestra Señora de los Villares', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Peralejos_de_Arriba']]
  },
  Peñaparda: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Señora_del_Carmen,_Peñaparda_01.jpg
    foto: [
      'img/pueblo-penaparda.jpg',
      'Iglesia de Nuestra Señora del Carmen, en Peñaparda. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Su pandero es cuadrado y se toca con una porra, como la del tamborilero.',
      'Tiene bailes propios: el ajecháu, el salteáu y el corríu brincáu, y el ofretoriu, que se bailaba a la Virgen del Rosario el primer domingo de octubre.',
      'Aquí se conserva el habla de El Rebollar, una variedad del leonés.',
      'En tiempos de Madoz se cosechaba «bastante lino». Hoy un museo enseña todo el proceso, de la planta a la madeja.'
    ],
    mon: { n: 'Museo Etnográfico del Lino', tipo: 'museo', datos: [['Visita', 'gratuita, con cita previa']] },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Pe%C3%B1aparda'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/museo-etnografico-lino'
      ]
    ]
  },
  'Pozos de Hinojo': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Juan_Evangelista_en_Pozos_del_Hinojo_en_la_dehesa.jpg
    foto: [
      'img/pueblo-pozos-de-hinojo.jpg',
      'Iglesia de San Juan Evangelista, en Pozos de Hinojo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Pozos de Fenoio: «fenoio» es hinojo en leonés.',
      'Su escudo es un jeroglífico: dos brocales de pozo y una mata de hinojo.',
      'Por el sur de su término baja el Huebra, que después se junta con el Yeltes.',
      'En el siglo XVI se escribía «Pozos de Ynoxo»: el leonés iba dejando paso al castellano.'
    ],
    mon: { n: 'Iglesia de San Juan Evangelista', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Pozos_de_Hinojo']]
  },
  'Puebla de Azaba': {
    // https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Puebla_de_Azaba.jpg
    foto: [
      'img/pueblo-puebla-de-azaba.jpg',
      'Ayuntamiento de Puebla de Azaba. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fotos: [
      // https://commons.wikimedia.org/wiki/File:Puebla_de_Azaba,_fuente.jpg
      [
        'galeria/puebla-de-azaba-2.jpg',
        'Fuente de Puebla de Azaba. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
      ]
    ],
    cur: [
      'En la Edad Media se llamaba solo Puebla.',
      'En agosto hay encierros, como en los pueblos vecinos de Ituero y El Bodón.',
      'En su pedanía de Castillejo de Azaba, las fiestas de agosto acaban con un ofertorio de roscones a la Virgen de Fátima, con música y bailes charros.',
      'De aquí era Miguel Méndez, uno de los «últimos de Filipinas» y el único salmantino que sobrevivió al asedio de Baler. Una placa en el Ayuntamiento lo recuerda desde 2023.',
      'Felipe Calvo ha montado en una casa vieja un museo con 11.000 insectos de 2.000 especies, y algunos vivos, como los insectos palo.',
      'En Castillejo de Azaba quedan restos de un castillo medieval. En 2025 las Cortes de Castilla y León aprobaron pedir que sea Bien de Interés Cultural.'
    ],
    mon: { n: 'Castillo de Castillejo de Azaba', tipo: 'torre' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Puebla_de_Azaba'],
      [
        'SALAMANCArtv: Castillejo de Azaba',
        'https://salamancartvaldia.es/noticia/2023-08-13-castillejo-de-azaba-honra-a-la-virgen-de-fatima-con-ofertorio-de-roscones-incluido-328131'
      ],
      [
        'El Español: fiestas de toros en la provincia',
        'https://www.elespanol.com/castilla-y-leon/region/salamanca/20230618/toro-eleva-temperatura-calendario-festivo-provincia-salamanca/771922837_0.html'
      ],
      [
        'La Gaceta de Salamanca (18/12/2023)',
        'https://www.lagacetadesalamanca.es/provincia/puebla-azaba-rinde-ante-heroe-filipinas-20231218201711-ga.html'
      ],
      [
        'Salamanca24horas (18/12/2023)',
        'https://www.salamanca24horas.com/provincia/ciudad-rodrigo/galeria-puebla-azaba-homenajea-d'
      ],
      [
        'La Gaceta de Salamanca (17/7/2024)',
        'https://www.lagacetadesalamanca.es/provincia/ano-600-visitas-apertura-casa-museo-insectos-20240715184652-nt.html'
      ],
      [
        'La Gaceta de Salamanca (7/11/2025)',
        'https://www.lagacetadesalamanca.es/provincia/castillo-castillejo-azaba-incluido-catalogo-bienes-culturales-20251107155732-nt.html'
      ]
    ]
  },
  'Puebla de San Medel': {
    // https://commons.wikimedia.org/wiki/File:Puebla_de_San_Medel.jpg
    foto: [
      'img/pueblo-puebla-de-san-medel.jpg',
      'Casas de la calle Constitución, en Puebla de San Medel. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Un miliario de la Vía de la Plata hizo de escalón en la puerta de la iglesia de San Medel, y después, de apoyo de la escalera del campanario.',
      'Marcaba la milla 145 y es de los años 250 o 251, del emperador Decio. Hoy está otra vez junto a la calzada, y en la iglesia queda una réplica.',
      'En la Edad Media el pueblo se llamaba solo San Medel. Celebra San Pedro el primer fin de semana de julio.',
      'A finales de agosto celebra el Cristo del Amparo, al que antes venían en rogativa los pueblos de la zona. En 2026 la misa fue en la iglesia de San Medel, que no tiene techo.'
    ],
    mon: {
      n: 'Miliario de la milla 145',
      tipo: 'roca',
      epoca: 'Años 250–251',
      datos: [
        ['Material', 'granito'],
        ['En San Medel', 'una réplica']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Puebla_de_San_Medel'],
      [
        'Junta de Castilla y León: miliario 28',
        'https://www.jcyl.es/jcyl/patrimoniocultural/miliarios/assets/28_iglesia-de-san-medel.pdf'
      ],
      [
        'La Gaceta de Salamanca (30/8/2026)',
        'https://www.lagacetadesalamanca.es/provincia/san-medel-cumple-cristo-amparo-regresa-iglesia-20260830195242-ga.html'
      ]
    ]
  },
  'Puerto Seguro': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Sebastián_en_Puerto_Seguro_torre.jpg
    foto: [
      'img/pueblo-puerto-seguro.jpg',
      'Torre de la iglesia de San Sebastián, en Puerto Seguro. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta 1916 se llamó Barba de Puerco. El nombre nuevo es el título del diputado que consiguió el cambio, el marqués de Puerto Seguro.',
      'La noche del 19 al 20 de marzo de 1810 los franceses quisieron tomar por sorpresa su puente sobre el Águeda, y los fusileros ingleses los rechazaron.',
      'Pleiteó con San Felices y Ahigal contra la casa de Alba por el Noveno, y los tres pueblos ganaron. Lo recuerdan cada 11 de mayo.',
      'Hasta aquí llega una calzada desde San Felices, y hubo aduana con Portugal.'
    ],
    mon: {
      n: 'Puente de los Franceses',
      tipo: 'puente',
      epoca: 'De origen romano, rehecho en la Edad Media',
      datos: [
        ['Sobre', 'el río Águeda'],
        ['Reconstruido', 'varias veces, la última en 1906']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Puerto_Seguro'],
      [
        'History of War: Barba del Puerco, 1810',
        'https://www.historyofwar.org/articles/skirmish_barba_del_puerco.html'
      ]
    ]
  },
  'San Cristóbal de la Cuesta': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Cristóbal,_San_Cristóbal_de_la_Cuesta.jpg
    foto: [
      'img/pueblo-san-cristobal-de-la-cuesta.jpg',
      'Iglesia de San Cristóbal de la Cuesta. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En 1136 Alfonso VII se lo dio al obispado de Salamanca.',
      'Es de los pocos pueblos que crecen: nunca había tenido tantos vecinos como ahora, más de 1.100.',
      'El domingo de Pentecostés celebra la Virgen de la Encina. Su imagen está en la iglesia desde que se hundió su ermita.',
      'Dejó de ser municipio y se unió a Castellanos de Moriscos, pero recuperó su ayuntamiento antes del censo de 1991.'
    ],
    mon: {
      n: 'Iglesia de San Cristóbal',
      tipo: 'iglesia',
      epoca: 'Siglo XVI, reformada en 1750',
      datos: [
        ['Portada', 'de Agustín de Vargas'],
        ['Retablo', 'de Juan Sánchez, 1755']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/San_Crist%C3%B3bal_de_la_Cuesta'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/']
    ]
  },
  'San Miguel del Robledo': {
    // https://commons.wikimedia.org/wiki/File:Casa_consistorial_de_San_Miguel_del_Robledo_02.jpg
    foto: [
      'img/pueblo-san-miguel-del-robledo.jpg',
      'Ayuntamiento de San Miguel del Robledo. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Hasta 1982 se llamó Arroyomuerto, y mucha gente lo sigue llamando así.',
      'Madoz creía que el nombre venía del riachuelo junto al que está el pueblo.',
      'Sus vecinos dejaron el pueblo antiguo, alrededor de la ermita, para bajar junto al río.',
      'En junio de 2022 acogió «Empoblados», un festival de arte contra la despoblación.'
    ],
    mon: { n: 'Iglesia de San Miguel', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/San_Miguel_del_Robledo'],
      [
        'Salamanca24horas (18/6/2022)',
        'https://www.salamanca24horas.com/provincia/la-sierra/san-miguel-robledo-acoge-23'
      ]
    ]
  },
  'Sanchón de la Sagrada': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Miguel,_Sanchón_de_la_Sagrada_02.jpg
    foto: [
      'img/pueblo-sanchon-de-la-sagrada.jpg',
      'Iglesia de San Miguel, en Sanchón de la Sagrada. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Velasco Sanchón.',
      'Un arroyo movía aquí un molino harinero, y por su término pasaba la calzada de Tamames a Salamanca, según Madoz.',
      'Su cura atendía también la iglesia de La Sagrada, el pueblo vecino que le da apellido.'
    ],
    mon: { n: 'Iglesia de San Miguel', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Sanch%C3%B3n_de_la_Sagrada']]
  },
  'Tremedal de Tormes': {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Tremedal_de_Tormes.jpg
    foto: [
      'img/pueblo-tremedal-de-tormes.jpg',
      'Vista de Tremedal de Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Junto a su iglesia se encontró el «Guerrero de Tremedal», una estatua-menhir de la Edad del Bronce que está en el Museo de Salamanca.',
      'Es una figura humana de granito de 1,81 metros, con collar, cinturón, armas y costillas marcadas. Le falta la cabeza.',
      'Se cuenta que antes estuvo junto a una fuente de aguas termales.',
      'En Peñalvo está la iglesia del Santo Ángel de la Guarda.'
    ],
    mon: {
      n: 'Guerrero de Tremedal',
      tipo: 'roca',
      epoca: 'Edad del Bronce',
      estilo: 'Estatua-menhir de granito',
      datos: [
        ['Altura', '1,81 m'],
        ['Hoy', 'en el Museo de Salamanca']
      ]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Tremedal_de_Tormes'],
      [
        'Zephyrus 49, Universidad de Salamanca',
        'https://revistas.usal.es/index.php/0514-7336/article/download/5153/5191/'
      ]
    ]
  },
  Valdelacasa: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Nuestra_Señora_de_la_Misericordia_en_Valdelacasa_trasera.jpg
    foto: [
      'img/pueblo-valdelacasa.jpg',
      'Iglesia de Nuestra Señora de la Misericordia, en Valdelacasa. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Nació en la raya de León y Castilla, por donde pasa la Vía de la Plata.',
      'La repoblaron gentes de Ávila, y en 1209 entró en la tierra de Béjar.',
      'De sus 200 casas, contaba Madoz, 120 eran habitables y las demás servían para guardar pasto y ganado.',
      'Su escudo lleva una torre y la cadena de los Zúñiga, señores de Béjar.'
    ],
    mon: {
      n: 'Iglesia de Nuestra Señora de la Misericordia',
      tipo: 'iglesia',
      datos: [['También', 'ermita de San Antonio']]
    },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Valdelacasa']]
  },
  Valdemierque: {
    // https://commons.wikimedia.org/wiki/File:Valdemierque.jpg
    foto: [
      'img/pueblo-valdemierque.jpg',
      'Iglesia antigua de Valdemierque. Foto: Garrapata · CC0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Val de Mielec, y en el siglo XV, Valdemielque.',
      'Desde 2007 corre cada agosto sus 10 kilómetros, en las fiestas de San Roque.',
      'Está en la calzada que subía del puerto de Béjar a Alba de Tormes. En su término quedan los despoblados de Velaviejo y Abusejo de Arriba.',
      'En la Edad Media Velaviejo era un pueblo y se escribía «Vela Vieyo».'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Valdemierque']]
  },
  'Ventosa del Río Almar': {
    // https://commons.wikimedia.org/wiki/File:Iglesia_de_Ventosa_del_R%C3%ADo_Almar.jpg
    foto: [
      'img/pueblo-ventosa-del-rio-almar.jpg',
      'Iglesia de Ventosa del Río Almar. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Se llama así por el viento que le da, y Almar vendría de «alamar», alameda.',
      'Su escudo, de 2014, lleva un monte con cuevas, un olmo y la torre de la iglesia.',
      'En la Edad Media era del cuarto de Rialmar, en la tierra de Alba de Tormes.'
    ],
    mon: { n: 'Iglesia de Nuestra Señora de la Asunción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Ventosa_del_R%C3%ADo_Almar']]
  },
  Villaflores: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Martín_en_Villaflores.jpg
    foto: [
      'img/pueblo-villaflores.jpg',
      'Iglesia de San Martín, en Villaflores. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En la Edad Media se llamaba Velacos.',
      'Tiene tres despoblados en su término: Mazores Nuevo, Mazores Viejo y Morquera.',
      'En 1960 pasaba de mil habitantes; hoy tiene unos 250.',
      'Entre Villaflores y Cantalapiedra quedan los restos de la torre de la Magdalena, una atalaya redonda de unos nueve metros de ancho que pudo ser musulmana.'
    ],
    mon: { n: 'Iglesia de San Martín', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villaflores_(Salamanca)'],
      ['INE, censos de población desde 1842', 'https://www.ine.es/intercensal/'],
      [
        'La Gaceta de Salamanca (1/9/2026)',
        'https://www.lagacetadesalamanca.es/provincia/peligran-ultimos-restos-historica-torre-pueblo-apenas-20260831110228-nt.html'
      ]
    ]
  },
  Villarmuerto: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_San_Cipriano_en_Villarmuerto.jpg
    foto: [
      'img/pueblo-villarmuerto.jpg',
      'Iglesia de San Cipriano, en Villarmuerto. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'No hay ningún muerto detrás que se sepa: en el siglo XIII ya era Villarmorto, y «villar» quiere decir pueblo en leonés.',
      'Tres arroyos cruzan su término, y uno de ellos pasa por el pueblo.',
      'Su cosecha era sobre todo de centeno, según Madoz; lo demás se compraba en los mercados de Ledesma y Vitigudino.',
      'San Cipriano era el 16 de septiembre, pero la fiesta se pasó al segundo domingo de agosto. Su otro núcleo, Villargordo, celebra Santa Bárbara el 20 de agosto.'
    ],
    mon: { n: 'Iglesia de San Cipriano', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Villarmuerto'],
      [
        'Salamanca24horas (3/2/2018)',
        'https://www.salamanca24horas.com/provincia/vitigudino-arribes-abadengo/villarmuerto-municipio-leones-mes-turismo'
      ]
    ]
  },
  Villasdardo: {
    // https://commons.wikimedia.org/wiki/File:Iglesia_parroquial_de_la_Purísima_Concepción_en_Villasdardo_campanario.jpg
    foto: [
      'img/pueblo-villasdardo.jpg',
      'Iglesia de la Purísima Concepción, en Villasdardo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En el siglo XIII se llamaba Villares Sordo, y en el XV, Villares Dardo.',
      'En el siglo XVI fue señorío de Fernán Álvarez Abarca, médico del rey.',
      'Conserva sus «antanas», que así se llaman aquí las fuentes antiguas.',
      'En su término hay un dolmen, la Casa del Moro, con restos de la cámara y del corredor.',
      '«Villares» quería decir en leonés pueblos, o casas. Lo que significa «Dardo» nadie lo sabe.'
    ],
    mon: { n: 'Iglesia de la Purísima Concepción', tipo: 'iglesia' },
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Villasdardo']]
  },
  Zamarra: {
    // https://commons.wikimedia.org/wiki/File:Casa_consistorial_de_Zamarra.jpg
    foto: [
      'img/pueblo-zamarra.jpg',
      'Ayuntamiento de Zamarra. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'En su término está Lerilla, una ciudad prerromana, romana y visigoda levantada sobre un promontorio de roca.',
      'La defendían murallas, fosos y el propio barranco, como a otros castros salmantinos.',
      'Allí han aparecido pizarras visigodas con grabados. De su municipio es también Villarejo.',
      'Su escudo hace honor al nombre: lleva una zamarra de pastor. También lleva el ídolo de Lerilla y una estela funeraria antigua.'
    ],
    mon: {
      n: 'Castro de Lerilla',
      tipo: 'roca',
      epoca: 'Prerromano, romano y visigodo',
      datos: [['Defensa', 'murallas y fosos']]
    },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Zamarra'],
      ['Turismo de Castilla y León', 'https://www.turismocastillayleon.com/es/patrimonio-cultura/lerilla'],
      [
        'La Gaceta de Salamanca (14/5/2025)',
        'https://www.lagacetadesalamanca.es/provincia/pelota-golf-pez-marino-fresas-secretos-esconden-20250512112751-ga.html'
      ]
    ]
  },
  Zarapicos: {
    // https://commons.wikimedia.org/wiki/File:Panorámica_de_Zarapicos.jpg
    foto: [
      'img/pueblo-zarapicos.jpg',
      'Vista de Zarapicos. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    cur: [
      'Ya aparece como Çarapicos en 1161, en el fuero que Fernando II dio a Ledesma.',
      'En su monte está el Campo de Golf de Salamanca, de 18 hoyos, de 1990.',
      'Por Santiago, a finales de julio, hay «lavado de caras» al amanecer, baile del arroz y baile de la escoba con chocolate.',
      'Su escudo lleva dos zarapitos, las aves que recuerdan su nombre, y una pelota de golf.'
    ],
    mon: { n: 'Iglesia de Santiago Apóstol', tipo: 'iglesia' },
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Zarapicos'],
      [
        'Festivales de España',
        'https://www.festivalesdeespana.com/festival/fiestas-de-santiago-y-santa-ana-zarapicos'
      ],
      ['GolfPass', 'https://www.golfpass.com/courses/23222-salamanca-golf-country-club-zarapicos-course/'],
      [
        'La Gaceta de Salamanca (14/5/2025)',
        'https://www.lagacetadesalamanca.es/provincia/pelota-golf-pez-marino-fresas-secretos-esconden-20250512112751-ga.html'
      ]
    ]
  }
};
