// Salamanca desaparecida (js/desaparecida.js): conventos, colegios, iglesias, puertas y torres de la capital
// que ya no existen.
// En «Salamanca en el tiempo» aparecen en la etapa en que se levantan y se quedan como fantasmas desde la etapa
// en que se pierden. { id (no cambiar: enlaces #desaparecida/id), n, tipo: pictograma (PICTOGRAMAS, monumentos.js),
//   la, lo: un punto de OpenStreetMap de lo que hay hoy en su sitio, aproximada: true si las fuentes solo dan la zona,
//   donde: dónde estaba y qué hay hoy, levantado y perdido: [texto, etapa de ETAPAS],
//   textos: [[tipo de TIPOS_TEXTO_CULTURA, texto]], fuentes: [[nombre, url]], revisado: 'AAAA-MM-DD' }
export const FUENTE_GACETA_FANTASMA = [
  'La Gaceta de Salamanca: la Salamanca «fantasma» (2025)',
  'https://www.lagacetadesalamanca.es/salamanca/salamanca-fantasma-seduce-visitantes-lunes-ofrece-jornada-20250518191316-nt.html'
];
export const FUENTE_GACETA_DESAPARECIDA = [
  'La Gaceta de Salamanca: la Salamanca desaparecida (2020)',
  'https://www.lagacetadesalamanca.es/salamanca/la-salamanca-desaparecida-vuelve-a-la-actualidad-NG4769816'
];
export const FUENTE_GACETA_CIENCIAS = [
  'La Gaceta de Salamanca: la historia oculta en el entorno de la Facultad de Ciencias (2020)',
  'https://www.lagacetadesalamanca.es/salamanca/la-historia-de-salamanca-oculta-en-el-entorno-de-la-facultad-de-ciencias-KJ5830972'
];
export const FUENTE_ASEDIO_FUERTES = [
  'Wikipedia: Siege of the Salamanca forts',
  'https://en.wikipedia.org/wiki/Siege_of_the_Salamanca_forts'
];
export const FUENTE_TRIBUNA_SAN_AGUSTIN = [
  'Tribuna de Salamanca: así era San Agustín (2023)',
  'https://www.tribunasalamanca.com/noticias/319618/asi-era-san-agustin-el-gran-monasterio-perdido-de-salamanca'
];

export const FUENTE_AYER_BALMES = [
  'Salamanca en el ayer: calle de Balmes (el Alcázar, el Colegio del Rey y el Trilingüe)',
  'https://www.salamancaenelayer.com/2012/11/calle-de-balmes.html'
];
export const FUENTE_PASO_PUERTAS = [
  'Salamanca paso a paso: las puertas de la muralla',
  'https://salamancapasoapaso.blogspot.com/2013/01/la-muralla-iii-las-puertas.html'
];
export const FUENTE_WIKI_CIUDAD = ['Wikipedia: Salamanca', 'https://es.wikipedia.org/wiki/Salamanca'];
export const FUENTE_WIKI_MURALLAS_DES = [
  'Wikipedia: Murallas de Salamanca',
  'https://es.wikipedia.org/wiki/Murallas_de_Salamanca'
];
export const FUENTE_WIKI_SAN_BARTOLOME = [
  'Wikipedia (en inglés): Colegio Mayor de San Bartolomé',
  'https://en.wikipedia.org/wiki/Colegio_Mayor_de_San_Bartolom%C3%A9,_Salamanca'
];
export const FUENTE_TURISMO_POZO_NIEVE = [
  'Turismo de Salamanca: pozo de nieve del convento de San Andrés',
  'https://salamanca-turismo-prod.gvam.es/en/see/monuments/pozo-de-la-nieve'
];

export const DESAPARECIDOS = [
  {
    id: 'san-vicente',
    n: 'Monasterio de San Vicente',
    tipo: 'iglesia',
    la: 40.961905,
    lo: -5.673225,
    donde: 'En lo alto del cerro de San Vicente. Sus restos forman parte del Museo del Cerro de San Vicente.',
    levantado: ['antes de 1143', 3],
    perdido: ['1812', 7],
    textos: [
      [
        'hecho',
        'Los monjes de Cluny eligieron este cerro, la cuna de la ciudad, para su priorato antes de 1143.'
      ],
      [
        'hecho',
        'Con la ocupación francesa se convirtió en el primer fuerte de la ciudad, y de sus piedras salieron otras fortificaciones.'
      ],
      [
        'hecho',
        'En junio de 1812 aguantó diez días el asedio del ejército de Wellington. Las balas al rojo le prendieron fuego una y otra vez al tejado y a la torre, hasta que la guarnición se rindió el 27 de junio. Después, los aliados arrasaron los tres fuertes.'
      ],
      [
        'hecho',
        'A primeros de julio estalló en el cerro la pólvora que habían dejado los franceses: murieron una veintena de vecinos y algunos soldados, y se vinieron abajo muchas construcciones de alrededor.'
      ],
      ['hecho', 'El museo del cerro enseña un suelo de mosaico del siglo XVI que es original del monasterio.']
    ],
    fuentes: [FUENTE_GACETA_FANTASMA, FUENTE_GACETA_DESAPARECIDA, FUENTE_ASEDIO_FUERTES],
    revisado: '2026-10-21'
  },
  {
    id: 'san-cayetano',
    n: 'Convento de San Cayetano',
    tipo: 'iglesia',
    la: 40.96137,
    lo: -5.672413,
    aproximada: true,
    donde:
      'Al otro lado del arroyo de los Milagros, en la actual vaguada de la Palma, junto al cerro de San Vicente. Las fuentes dan la zona, no el sitio exacto.',
    levantado: ['1702–1709', 6],
    perdido: ['1812', 7],
    textos: [
      [
        'hecho',
        'Se construyó entre 1702 y 1709, cerca del cerro de San Vicente, al otro lado del arroyo de los Milagros.'
      ],
      [
        'hecho',
        'Los franceses lo convirtieron en uno de sus tres fuertes y lo desmontaron en parte para tener vista despejada y sacar piedra.'
      ],
      [
        'hecho',
        'El 27 de junio de 1812 la artillería aliada abrió brecha en sus muros, y fue el primero en sacar la bandera blanca. Después lo arrasaron.'
      ]
    ],
    fuentes: [FUENTE_GACETA_FANTASMA, FUENTE_GACETA_DESAPARECIDA, FUENTE_ASEDIO_FUERTES],
    revisado: '2026-10-21'
  },
  {
    id: 'la-merced',
    n: 'Convento de la Merced Calzada',
    tipo: 'iglesia',
    la: 40.960337,
    lo: -5.66978,
    donde:
      'En la actual plaza de la Merced. Parte de la Facultad de Ciencias está construida sobre su solar.',
    levantado: ['1412', 4],
    perdido: ['1812', 7],
    textos: [
      ['hecho', 'Lo fundaron los mercedarios calzados en 1412.'],
      ['hecho', 'Tenía un claustro parecido al de las Dueñas, que derribaron los franceses.'],
      [
        'hecho',
        'Fue el tercero de los fuertes franceses que el ejército de Wellington sitió en junio de 1812.'
      ],
      ['hecho', 'En su solar hubo después un cuartel, y en parte de él se levantó la Facultad de Ciencias.']
    ],
    fuentes: [FUENTE_GACETA_FANTASMA, FUENTE_GACETA_CIENCIAS, FUENTE_ASEDIO_FUERTES],
    revisado: '2026-10-21'
  },
  {
    id: 'san-agustin',
    n: 'Convento de San Agustín',
    tipo: 'iglesia',
    la: 40.961702,
    lo: -5.670059,
    donde:
      'Junto al actual Botánico. Una parte se ve en el Parque Arqueológico del Botánico; el resto estaría bajo la calle Balmes.',
    levantado: ['1377', 4],
    perdido: ['guerra de la Independencia', 7],
    textos: [
      ['hecho', 'En 1377 se cedieron a los agustinos los terrenos para levantarlo.'],
      [
        'hecho',
        'Sobrevivió a dos incendios, en 1589 y en 1744, pero no a la guerra: los franceses lo volaron.'
      ],
      ['divulgativo', 'Se comparaba con San Esteban.'],
      [
        'hecho',
        'Lo que se ve hoy en el Parque Arqueológico del Botánico es, según Turismo de Salamanca, más o menos la cuarta parte de lo que fue.'
      ]
    ],
    fuentes: [FUENTE_TRIBUNA_SAN_AGUSTIN, FUENTE_GACETA_CIENCIAS, FUENTE_GACETA_FANTASMA],
    revisado: '2026-10-21'
  },
  {
    id: 'colegio-cuenca',
    n: 'Colegio Mayor de Cuenca',
    tipo: 'universidad',
    la: 40.961702,
    lo: -5.670059,
    donde: 'En el actual Botánico, donde sus restos se ven en el Parque Arqueológico.',
    levantado: ['siglo XVI', 5],
    perdido: ['guerra de la Independencia', 7],
    textos: [
      ['hecho', 'Era uno de los colegios mayores de la Universidad, levantado en el siglo XVI.'],
      [
        'divulgativo',
        'Por los grabados y documentos que se conservan, se cree que se parecía al Colegio Fonseca.'
      ],
      [
        'hecho',
        'Los franceses lo derribaron para fortificar la ciudad durante la guerra de la Independencia.'
      ],
      [
        'hecho',
        'Sus restos aparecieron en el Botánico al excavar para una nueva biblioteca universitaria. Hoy se visitan en el Parque Arqueológico.'
      ]
    ],
    fuentes: [FUENTE_TRIBUNA_SAN_AGUSTIN, FUENTE_GACETA_FANTASMA, FUENTE_GACETA_DESAPARECIDA],
    revisado: '2026-10-21'
  },
  {
    id: 'colegio-oviedo',
    n: 'Colegio Mayor de Oviedo',
    tipo: 'universidad',
    la: 40.961702,
    lo: -5.670059,
    aproximada: true,
    donde:
      'Junto a la parroquia de San Bartolomé y al Colegio de Cuenca, cerca del actual Botánico. Las fuentes dan la zona, no el sitio exacto.',
    levantado: ['principios del siglo XVI', 5],
    perdido: ['1812', 7],
    textos: [
      [
        'hecho',
        'Lo fundó a principios del siglo XVI Diego de Muros, obispo de Oviedo, donde había estado la casa del conde de Alba.'
      ],
      ['hecho', 'Los franceses volaron su torre y las casas de alrededor; su capilla se perdió en 1812.'],
      ['hecho', 'Como desapareció casi sin dejar restos, hoy cuesta saber cómo era.']
    ],
    fuentes: [
      FUENTE_GACETA_CIENCIAS,
      FUENTE_GACETA_DESAPARECIDA,
      [
        'Anuario del Departamento de Historia y Teoría del Arte (UAM)',
        'https://revistas-new.uam.es/anuario/article/download/2525/2673/4724'
      ]
    ],
    revisado: '2026-10-21'
  },
  {
    id: 'san-adrian',
    n: 'Iglesia de San Adrián',
    tipo: 'iglesia',
    la: 40.962431,
    lo: -5.663847,
    donde: 'En el centro de la actual plaza de Colón, rodeada de palacios.',
    levantado: ['ya existía en 1497', 4],
    perdido: ['1856', 8],
    textos: [
      [
        'hecho',
        'En 1497 el príncipe Juan mandó empedrar las calles de alrededor, y junto a ella se levantaron palacios como los de Orellana, Abrantes o Maldonado.'
      ],
      [
        'hecho',
        'A su lado estaba el Colegio viejo de Oviedo, fundado en 1386 y conocido como «Pan y Carbón».'
      ],
      [
        'hecho',
        'La guerra de la Independencia dejó la zona en ruinas: los restos del colegio de los Clérigos Menores se derribaron en 1839, y la iglesia, en 1856.'
      ],
      [
        'hecho',
        'La explanada que quedó se llamó plaza de Menores, del Carbón o de la Leña, por lo que allí se vendía. Los jardines se hicieron en 1892, con planos de Pedro Vidal.'
      ]
    ],
    fuentes: [
      [
        'Ayuntamiento de Salamanca: La plaza de Colón, un jardín con historia',
        'https://aytosalamanca.es/documents/d/guest/la-plaza-de-colon-un-jardin-con-historia'
      ],
      FUENTE_GACETA_FANTASMA
    ],
    revisado: '2026-10-21'
  },
  {
    id: 'san-francisco',
    n: 'Convento de San Francisco el Real',
    tipo: 'iglesia',
    la: 40.965335,
    lo: -5.668157,
    donde:
      'Junto al Campo de San Francisco. Sus restos están en el convento de los Capuchinos y bajo la capilla de la Venerable Orden Tercera.',
    levantado: ['1231', 4],
    perdido: ['guerra de la Independencia', 7],
    textos: [
      ['hecho', 'Lo fundaron en 1231 discípulos de san Francisco de Asís.'],
      ['hecho', 'Desapareció durante la guerra de la Independencia.'],
      [
        'hecho',
        'Dentro de los Capuchinos quedan restos de su capilla mayor y de su ábside sur, con ventanas ojivales, y la capilla de la Venerable Orden Tercera se levantó sobre otro de sus ábsides.'
      ]
    ],
    fuentes: [
      [
        'Turismo de Castilla y León: Convento de los Capuchinos',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/convento-capuchinos'
      ],
      FUENTE_GACETA_DESAPARECIDA
    ],
    revisado: '2026-10-21'
  },
  {
    id: 'alcazar',
    n: 'Alcázar de Salamanca',
    tipo: 'torre',
    la: 40.96137,
    lo: -5.672413,
    aproximada: true,
    donde:
      'En la Peña Celestina, en la esquina suroeste de la muralla, sobre el vado del Tormes. Sus restos salieron a la luz en 1997; las fuentes dan la zona, no el punto exacto.',
    levantado: ['hacia 1280', 4],
    perdido: ['derribado desde 1472', 4],
    textos: [
      [
        'hecho',
        'Antes hubo un «castillo viejo», del que se conocen sus alcaides entre 1206 y 1210. El alcázar nuevo se atribuye al infante don Sancho, hacia 1280.'
      ],
      [
        'hecho',
        'En 1288 lo tomaron por sorpresa los partidarios del infante don Juan, que lo usaron para atacar la ciudad hasta que los vecinos los echaron.'
      ],
      [
        'hecho',
        'En 1469 hubo que recuperarlo de los descontentos con Enrique IV, y después se mandó derribar. A cambio, la ciudad recibió sus piedras, varias rentas y la feria franca de septiembre. El derribo empezó en 1472 y dejó en pie, al menos, el torreón.'
      ],
      [
        'hecho',
        'En 1812 los franceses volaron lo que quedaba con 200 libras de pólvora para levantar en su sitio el fuerte de San Cayetano.'
      ],
      [
        'hecho',
        'En 1997, al derribar una fábrica de curtidos al pie de la Peña Celestina, aparecieron la base del gran torreón y parte de sus muros.'
      ]
    ],
    fuentes: [FUENTE_AYER_BALMES],
    revisado: '2026-11-28'
  },
  {
    id: 'colegio-rey',
    n: 'Colegio del Rey',
    tipo: 'universidad',
    la: 40.960367,
    lo: -5.670429,
    donde:
      'Donde hoy está la Facultad de Ciencias, en la plaza de los Caídos: al hacerla, en los años sesenta, aparecieron restos del colegio.',
    levantado: ['hacia 1560', 5],
    perdido: ['1812', 7],
    textos: [
      [
        'hecho',
        'Era el colegio de la Orden de Santiago. Se llamó «del Rey» porque se refundó bajo el patrocinio de Carlos V, que quiso figurar entre los fundadores de las instituciones de la ciudad.'
      ],
      [
        'hecho',
        'Las obras empezaron hacia 1560 con trazas de Rodrigo Gil de Hontañón, y siguieron Juan Gómez de Mora y Juan Moreno. Su patio, con dos galerías de columnas dóricas, se tenía por uno de los mejores edificios de Salamanca.'
      ],
      [
        'hecho',
        'A principios de 1812 lo derribaron los franceses porque estorbaba los disparos del fuerte de San Cayetano, y con sus piedras levantaron otras defensas.'
      ],
      [
        'hecho',
        'En 1885 aún se veían en pie un ala entera del patio y casi otra. El solar fue cuartel de intendencia hasta que en 1963 pasó a la Universidad.'
      ]
    ],
    fuentes: [FUENTE_AYER_BALMES],
    revisado: '2026-11-28'
  },
  {
    id: 'colegio-trilingue',
    n: 'Colegio Trilingüe',
    tipo: 'universidad',
    la: 40.960833,
    lo: -5.669024,
    aproximada: true,
    donde:
      'Junto a la calle que lleva su nombre, detrás de donde estuvo San Agustín. En su solar está desde 1989 el edificio de la Facultad de Físicas.',
    levantado: ['1554', 5],
    perdido: ['1812', 7],
    textos: [
      [
        'hecho',
        'La Universidad lo fundó en 1554 para enseñar latín, griego y hebreo, como el Trilingüe de Alcalá. Empezó con nueve colegiales: dos de hebreo, tres de griego y cuatro de retórica.'
      ],
      [
        'hecho',
        'En 1812, para sacar piedra para el fuerte de San Vicente, el mariscal Marmont mandó derribarlo junto con el Colegio de Cuenca. Prometió pagarlo, y la Universidad nunca cobró.'
      ],
      [
        'hecho',
        'Se reconstruyó a partir de 1867, aprovechando su claustro, como Colegio del Príncipe Alfonso, pero acabó de cuartel de caballería. En 1989 la Facultad de Físicas estrenó edificio sobre su solar.'
      ]
    ],
    fuentes: [FUENTE_AYER_BALMES],
    revisado: '2026-11-28'
  },
  {
    id: 'colegio-san-bartolome',
    n: 'Colegio viejo de San Bartolomé',
    tipo: 'universidad',
    la: 40.961622,
    lo: -5.665542,
    donde: 'Donde hoy está el Palacio de Anaya, que se levantó en su lugar.',
    levantado: ['1401', 4],
    perdido: ['1760', 6],
    textos: [
      [
        'hecho',
        'Lo fundó Diego de Anaya en 1401, y por él se le llamaba Colegio de Anaya. Fue el primer colegio mayor y el modelo de los demás.'
      ],
      [
        'hecho',
        'Nació para pagar los estudios a jóvenes listos sin dinero, pero a finales del siglo XVI sus plazas ya eran de hijos de familias nobles o ricas.'
      ],
      [
        'hecho',
        'Su primer edificio, al parecer de ladrillo y modesto, quedó muy dañado. En 1760 empezó en su lugar el Palacio de Anaya, uno de los pocos edificios neoclásicos de Salamanca.'
      ]
    ],
    fuentes: [FUENTE_WIKI_SAN_BARTOLOME],
    revisado: '2026-11-28'
  },
  {
    id: 'victoria',
    n: 'Monasterio de Nuestra Señora de la Victoria',
    tipo: 'iglesia',
    la: 40.960282,
    lo: -5.654171,
    aproximada: true,
    donde: 'Lo que quedó está dentro de la fábrica de Mirat, levantada en el siglo XIX.',
    levantado: ['terminado en 1513', 5],
    perdido: ['guerra de la Independencia', 7],
    textos: [
      ['hecho', 'Era un monasterio de la Orden de San Jerónimo, terminado en 1513.'],
      [
        'hecho',
        'Los franceses lo dejaron medio destruido en la guerra de la Independencia. Lo que quedó acabó dentro de las naves de la fábrica de Mirat.'
      ]
    ],
    fuentes: [FUENTE_WIKI_CIUDAD],
    revisado: '2026-11-28'
  },
  {
    id: 'san-andres',
    n: 'Convento de San Andrés',
    tipo: 'iglesia',
    la: 40.958901,
    lo: -5.663545,
    donde:
      'Fuera de la puerta de San Pablo, junto al río. Quedan la iglesia del Carmen de Abajo, que era su capilla de la Orden Tercera, y el pozo de nieve.',
    levantado: ['siglo XVI', 5],
    perdido: ['siglo XIX', 8],
    textos: [
      [
        'hecho',
        'Era un gran convento de carmelitas levantado en el siglo XVI fuera de la muralla, junto a la puerta de San Pablo.'
      ],
      [
        'hecho',
        'La riada de San Policarpo, en 1626, lo dejó casi destruido. Se rehízo en el siglo XVII, tan grande que lo llamaban el «Escorial salmantino».'
      ],
      [
        'hecho',
        'Desapareció en el siglo XIX. De todo aquello solo quedan la capilla de la Orden Tercera, hoy iglesia del Carmen de Abajo, y algunas dependencias, como el pozo de nieve.'
      ]
    ],
    fuentes: [FUENTE_WIKI_CIUDAD, FUENTE_TURISMO_POZO_NIEVE],
    revisado: '2026-11-28'
  },
  {
    id: 'puerta-zamora',
    n: 'Puerta de Zamora',
    tipo: 'torre',
    la: 40.97002,
    lo: -5.66362,
    donde: 'Al final de la calle Zamora, en el norte de la muralla.',
    levantado: ['con la cerca nueva, desde 1147', 3],
    perdido: ['1855', 8],
    textos: [
      [
        'hecho',
        'Era la entrada principal de la ciudad. Aquí juraban los reyes respetar los fueros y privilegios de Salamanca antes de entrar.'
      ],
      [
        'hecho',
        'Se rehízo en 1534 para recibir al emperador Carlos V. Bajo su arco había una imagen de san Juan de Sahagún.'
      ],
      [
        'hecho',
        'Tenía torres de planta cuadrada a los lados de un arco ojival, el más trabajado de todas las puertas. Se derribó en 1855.'
      ]
    ],
    fuentes: [FUENTE_PASO_PUERTAS],
    revisado: '2026-11-28'
  },
  {
    id: 'puerta-san-bernardo',
    n: 'Puerta de San Bernardo',
    tipo: 'torre',
    la: 40.96638,
    lo: -5.66988,
    donde: 'En la muralla del oeste, cerca del Campo de San Francisco.',
    levantado: ['1580', 5],
    perdido: ['1867', 8],
    textos: [
      [
        'hecho',
        'Tomaba el nombre del convento de monjes del Císter que tenía delante, que quedó arruinado en la guerra de la Independencia, cuando se pusieron allí baterías contra el fuerte de San Vicente.'
      ],
      ['hecho', 'La puerta se construyó en 1580 y se derribó en 1867.']
    ],
    fuentes: [FUENTE_PASO_PUERTAS],
    revisado: '2026-11-28'
  },
  {
    id: 'puerta-rio',
    n: 'Puerta del Río',
    tipo: 'torre',
    la: 40.95936,
    lo: -5.66954,
    donde: 'En la cabeza del Puente Romano, al pie de la ciudad.',
    levantado: ['antes de la cerca nueva', 3],
    perdido: ['finales del siglo XIX', 8],
    textos: [
      [
        'hecho',
        'Con la de San Juan del Alcázar, era una de las dos puertas que la cerca nueva heredó de la muralla anterior. Tenía un arco apuntado.'
      ],
      ['tradicion', 'Se cuenta que por ella entró Aníbal cuando tomó la ciudad.'],
      [
        'hecho',
        'Los franceses pensaron derribarla para abrir un camino directo del puente a la Universidad, pero nunca empezaron. Su arco desapareció a finales del siglo XIX.'
      ]
    ],
    fuentes: [FUENTE_PASO_PUERTAS],
    revisado: '2026-11-28'
  },
  {
    id: 'postigo-ciego',
    n: 'Postigo ciego de la cerca vieja',
    tipo: 'torre',
    la: 40.95936,
    lo: -5.66954,
    aproximada: true,
    donde: 'Bajaba hacia el Puente Romano. Las fuentes dan la zona, no el punto exacto.',
    levantado: ['con la cerca vieja, comienzos del siglo XII', 3],
    perdido: ['mediados del siglo XIX', 8],
    textos: [
      [
        'hecho',
        'Era un postigo con arco ojival de la cerca vieja, la primera muralla medieval, que daba al puente.'
      ],
      ['hecho', 'Se derribó a mediados del siglo XIX y fue lo último que quedaba en pie de la cerca vieja.']
    ],
    fuentes: [FUENTE_WIKI_MURALLAS_DES],
    revisado: '2026-11-28'
  }
];
