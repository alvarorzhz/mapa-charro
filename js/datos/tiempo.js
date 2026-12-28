// Salamanca en el tiempo: etapas de la historia de la ciudad, época en que aparece cada zona
// y la cerca nueva (muralla medieval).
// - ETAPAS: [año, nombre, texto, cifras, fuentes [[nombre, url]]], en orden; CLAVES_ETAPA, su clave fija.
// - HITOS_TIEMPO: lo que pasó año a año, que se reparte solo por las etapas con RANGOS_ETAPA.
// - EPOCA_ZONA: { idZona: [etapa en que aparece, por qué, fuente] }, solo con un dato fechado y con fuente:
//   la de su ficha (sin tercer elemento) o la que se indica. Las zonas que no están aquí aún no tienen fecha documentada.
// - MURALLA: la cerca nueva sigue «más o menos» los paseos de San Vicente, Carmelitas, Mirat, Canalejas y
//   Rector Esperabé (Wikipedia), que se abrieron en su lugar tras autorizarse el derribo en 1868 (Turismo
//   de Salamanca). El anillo une los puntos de esos paseos (OpenStreetMap): es un trazado aproximado.
//   Puertas: [nombre, lat, lon, aproximada]. Van donde las fuentes las sitúan (la calle que lleva su
//   nombre o el edificio que tenían enfrente), llevadas al anillo; la del Río, en la cabeza del Puente
//   Romano. Faltan la segunda de Santo Tomás y la de San Juan del Alcázar, que no se han podido situar.
//   Fuentes de las puertas: Wikipedia (lista), Salamanca paso a paso y Salamanca en el ayer (blogs de
//   historia local), La Gaceta de Salamanca y Salamancahoy.
export const FUENTE_TURISMO_MURALLAS = [
  'Turismo de Salamanca: Centro de Interpretación de las Murallas',
  'https://salamanca-turismo.gvam.es/en/see/monuments/centro-de-interpretacion-de-las-murallas-de-salamanca'
];
export const FUENTE_WIKI_MURALLAS = [
  'Wikipedia: Murallas de Salamanca',
  'https://es.wikipedia.org/wiki/Murallas_de_Salamanca'
];
export const FUENTE_WIKI_SALAMANCA = [
  'Wikipedia: Salamanca (historia)',
  'https://es.wikipedia.org/wiki/Salamanca'
];
export const FUENTE_AYER = [
  'Salamanca en el ayer: las puertas',
  'https://www.salamancaenelayer.com/2012/11/paseo-de-las-carmelitas.html'
];
export const FUENTE_PASO = [
  'Salamanca paso a paso: las puertas de la muralla',
  'http://salamancapasoapaso.blogspot.com/2013/01/la-muralla-iii-las-puertas.html'
];
export const FUENTE_WIKI_ELEUTERIO = [
  'Wikipedia: Eleuterio de Salamanca',
  'https://es.wikipedia.org/wiki/Eleuterio_de_Salamanca'
];
export const FUENTE_WIKI_CATEDRAL_NUEVA = [
  'Wikipedia: Catedral Nueva de Salamanca',
  'https://es.wikipedia.org/wiki/Catedral_Nueva_de_Salamanca'
];
export const FUENTE_WIKI_PLAZA_MAYOR = [
  'Wikipedia: Plaza Mayor de Salamanca',
  'https://es.wikipedia.org/wiki/Plaza_Mayor_de_Salamanca'
];
export const FUENTE_WIKI_RIADA = [
  'Wikipedia: Riada de San Policarpo',
  'https://es.wikipedia.org/wiki/Riada_de_San_Policarpo'
];
export const FUENTE_WIKI_ARAPILES = [
  'Wikipedia: Batalla de los Arapiles',
  'https://es.wikipedia.org/wiki/Batalla_de_los_Arapiles'
];
export const FUENTE_WIKI_FUERTES = [
  'Wikipedia (en inglés): Siege of the Salamanca forts',
  'https://en.wikipedia.org/wiki/Siege_of_the_Salamanca_forts'
];
export const FUENTE_WIKI_UNAMUNO = [
  'Wikipedia: Miguel de Unamuno',
  'https://es.wikipedia.org/wiki/Miguel_de_Unamuno'
];
export const FUENTE_WIKI_TEJARES = ['Wikipedia: Tejares', 'https://es.wikipedia.org/wiki/Tejares'];
export const ETAPAS = [
  [
    'Siglo IV a. C.',
    'El castro vetón',
    'Los vetones levantan un poblado fortificado en lo alto de la ciudad: primero en el cerro de San Vicente y luego en el teso de las Catedrales. En el 220 a. C. lo asedia y conquista Aníbal.',
    [
      'Su muralla medía unos 1,6 km, cerraba unas 17 hectáreas y tenía entre 3,5 y 7 m de ancho.',
      'Se conserva un tramo de 32 m en el Centro de Interpretación de las Murallas, frente a la Cueva de Salamanca.',
      'En el teso de San Miguel, en Villamayor, hubo otro castro prerromano.'
    ],
    [FUENTE_TURISMO_MURALLAS, FUENTE_WIKI_SALAMANCA]
  ],
  [
    'Siglos I–V',
    'Salmantica romana',
    'La ciudad romana se concentra en el teso de las Catedrales. El Puente Romano, desde el siglo I, lleva la Vía de la Plata sobre el Tormes.',
    ['Del puente quedan 15 de sus 26 arcos de época romana.', 'La Vía de la Plata era su gran camino.'],
    [FUENTE_WIKI_SALAMANCA]
  ],
  [
    'Siglos V–XI',
    'Obispado visigodo y tierra de nadie',
    'Tras Roma llegan los alanos y después los visigodos, con los que Salamanca es sede de un obispado. Desde la conquista musulmana del 712, la ribera del Tormes queda como tierra de frontera, casi despoblada, hasta que los reyes de León empiezan a repoblarla en el siglo X.',
    ['De la ciudad apenas queda nada en pie; el puente aguanta.'],
    [FUENTE_WIKI_SALAMANCA, FUENTE_WIKI_ELEUTERIO]
  ],
  [
    '1102–1217',
    'Repoblación y murallas',
    'En 1102 Raimundo de Borgoña llega con pobladores de muchos orígenes. A comienzos del siglo XII se levanta la cerca vieja y, desde 1147, la cerca nueva, que abraza los arrabales: más de 110 hectáreas y trece puertas.',
    [
      'La cerca vieja seguía casi el trazado de la muralla prerromana y cerraba unas 24 hectáreas.',
      'La cerca nueva la mandó levantar Alfonso VII y se terminó en el siglo XIII.',
      'Muchos pueblos de alrededor aparecen por escrito en estos siglos: Tejares en 1148, Aldeatejada en 1186, Santa Marta en 1201.'
    ],
    [FUENTE_WIKI_SALAMANCA, FUENTE_TURISMO_MURALLAS, FUENTE_WIKI_MURALLAS]
  ],
  [
    '1218–1499',
    'La Universidad medieval',
    'En 1218 Alfonso IX de León funda la Universidad sobre las escuelas de la catedral. La ciudad crece con la lana y los paños, y en el siglo XV la parten en dos los bandos de la nobleza.',
    ['Los dos bandos se agrupaban en torno a las parroquias de San Benito y Santo Tomé.'],
    [FUENTE_WIKI_SALAMANCA]
  ],
  [
    '1500–1699',
    'El Siglo de Oro',
    'El siglo XVI es el de mayor esplendor: la Escuela de Salamanca, con Francisco de Vitoria, renueva la teología y el derecho, y la ciudad se llena de colegios, conventos y palacios platerescos. En el XVII llega la decadencia.',
    ['Hacia 1580 se matriculaban cada año unos 6.500 estudiantes, en una ciudad de unos 24.000 habitantes.'],
    [FUENTE_WIKI_SALAMANCA]
  ],
  [
    '1700–1807',
    'Barroco e Ilustración',
    'Un renacer económico permite terminar la Catedral Nueva y levantar la Plaza Mayor. El terremoto de Lisboa de 1755 daña muchos edificios, que se reparan, y a finales de siglo la Ilustración llega a la Universidad.',
    ['La catedral fue la más afectada por el terremoto de todas las de España.'],
    [FUENTE_WIKI_SALAMANCA, FUENTE_WIKI_PLAZA_MAYOR]
  ],
  [
    '1808–1813',
    'La francesada y los Arapiles',
    'En la guerra de la Independencia los franceses ocupan Salamanca desde 1809. Para levantar defensas derriban buena parte del barrio de los colegios. En 1812 Wellington toma sus fuertes y vence en la batalla de los Arapiles.',
    ['Los colegios derribados estaban en el barrio que después se llamó de los Caídos.'],
    [FUENTE_WIKI_SALAMANCA, FUENTE_WIKI_ARAPILES]
  ],
  [
    '1814–1899',
    'Muralla abajo y tren',
    'La Universidad queda como una universidad de provincias y en 1833 la ciudad pasa a ser capital de la nueva provincia. En 1868 se autoriza el derribo de la muralla y en su lugar se abren paseos. En 1877 llega el tren y, junto a la estación, crecen los primeros barrios fuera del casco.',
    [
      'Los paseos de San Vicente, Carmelitas, Mirat y Canalejas ocupan el sitio de la muralla.',
      'Las puertas fueron cayendo antes: la de Zamora en 1855, la de San Juan del Alcázar en 1865 y la de San Bernardo en 1867.',
      'Hoy quedan tramos junto al río, como en el Huerto de Calixto y Melibea o la Casa Lis.'
    ],
    [FUENTE_WIKI_SALAMANCA, FUENTE_TURISMO_MURALLAS, FUENTE_WIKI_MURALLAS, FUENTE_AYER, FUENTE_PASO]
  ],
  [
    '1900–1935',
    'Ensanche y barrios obreros',
    'Labradores es el primer ensanche, desde 1900. Alrededor crecen barrios de casas levantadas por sus vecinos, como Pizarrales, Chamberí o el Oeste, y junto al tren, los de los ferroviarios.',
    [],
    []
  ],
  [
    '1936–1962',
    'Guerra Civil y posguerra',
    'La sublevación de 1936 triunfa en Salamanca desde el primer día. Entre octubre de 1936 y noviembre de 1937 el palacio Episcopal es residencia y centro de mando del general Franco. En la posguerra la ciudad crece con grupos de viviendas sociales, como El Carmen o La Vega.',
    ['La ciudad fue también sede de organizaciones de Falange y de algunos ministerios.'],
    [FUENTE_WIKI_SALAMANCA]
  ],
  [
    '1963–hoy',
    'La ciudad de hoy',
    'En 1963 Salamanca incorpora el municipio de Tejares. Siguen naciendo barrios en las afueras y, desde los noventa, crecen sobre todo los pueblos de alrededor. En 1988 la ciudad vieja es Patrimonio de la Humanidad.',
    [
      'Buenos Aires nace en 1983 y El Zurguén en 1997.',
      'Carbajosa pasó de unos 1.700 vecinos en el año 2000 a casi 7.800.'
    ],
    [FUENTE_WIKI_SALAMANCA]
  ]
];
// Clave fija de cada etapa, en el orden de ETAPAS. Es lo que se guarda en el progreso (j.et), el número de su
// enlace (#tiempo/<clave + 1>) y el del logro de su época (ep<clave>): así, al partir una etapa en varias,
// nadie pierde lo que tenía. Las siete primeras (0 a 6) son las de antes de la 2.34.0; una etapa nueva lleva
// la siguiente clave libre, esté donde esté.
export const CLAVES_ETAPA = [0, 1, 7, 2, 3, 8, 9, 10, 4, 5, 11, 6];
// Lo de cada etapa que tiene ficha propia en la app (por el índice de ETAPAS): monumentos según su época
// (la de su infografía) y elementos de «Cultura y tradiciones» fechados en ella (con su fuente en su ficha).
// Solo enlaces: los datos están en su sitio. Los pueblos de la provincia se reparten solos por los años
// que citan sus curiosidades (pueblos.js), con RANGOS_ETAPA: [primer año, último año] de cada etapa.
export const RANGOS_ETAPA = [
  [-1000, 0],
  [1, 409],
  [410, 1101],
  [1102, 1217],
  [1218, 1499],
  [1500, 1699],
  [1700, 1807],
  [1808, 1813],
  [1814, 1899],
  [1900, 1935],
  [1936, 1962],
  [1963, 2100]
];
export const RELACIONES_ETAPA = [
  { monumentos: ['botanico', 'cerro-sanvicente'], cultura: [] },
  { monumentos: ['puenteromano'], cultura: [] },
  { monumentos: [], cultura: [] },
  {
    monumentos: [
      'catedrales',
      'sanmarcos',
      'sanmartin',
      'santa-maria-vega',
      'san-cristobal',
      'barbalos',
      'cantuariense',
      'san-julian',
      'santiago'
    ],
    cultura: []
  },
  {
    monumentos: [
      'universidad',
      'conchas',
      'clavero',
      'duenas',
      'santa-clara',
      'casa-muertes',
      'ursulas',
      'hospital-estudio',
      'torre-anaya',
      'arias-corvelle',
      'maria-la-brava'
    ],
    cultura: ['carnaval-del-toro', 'nebrija', 'beatriz-galindo', 'juan-del-encina', 'la-celestina']
  },
  {
    monumentos: [
      'fonseca',
      'sanesteban',
      'monterrey',
      'palacio-salina',
      'clerecia',
      'purisima',
      'veracruz',
      'cueva',
      'san-benito',
      'spiritus',
      'escuelas-menores',
      'orellana',
      'figueroa',
      'san-pablo'
    ],
    cultura: [
      'francisco-maldonado',
      'fray-luis-de-leon',
      'francisco-salinas',
      'santa-teresa-alba',
      'lazarillo-de-tormes'
    ]
  },
  {
    monumentos: ['plazamayor', 'clerecia', 'calatrava', 'palacio-anaya', 'san-sebastian'],
    cultura: ['torres-villarroel', 'mariquelo']
  },
  { monumentos: [], cultura: ['julian-sanchez-el-charro'] },
  {
    monumentos: ['cementerio', 'museo-salamanca', 'glorieta', 'episcopal', 'liceo'],
    cultura: ['tomas-breton']
  },
  {
    monumentos: ['casalis', 'mercado', 'puente-estevan'],
    cultura: ['gabriel-y-galan', 'unamuno', 'cancioneros-salmantinos']
  },
  {
    monumentos: ['logia', 'casa-unamuno', 'banco-espana', 'arrabal'],
    cultura: ['unamuno', 'rafael-farina', 'martin-gaite']
  },
  {
    monumentos: [
      'helmantico',
      'huerto',
      'aldehuela',
      'museo-taurino',
      'da2',
      'automocion',
      'monumenta',
      'congresos'
    ],
    cultura: ['mayalde']
  }
];
// Año a año: [cuándo (como se lee), año (para ordenar y repartir por RANGOS_ETAPA), texto, fuente, lugar].
// lugar, opcional, marca en el mapa dónde pasó: 'm:<monumento>', 'z:<zona>' o 'd:<desaparecido>'. Sin
// fuente (null) solo si lugar es un monumento, una zona o un desaparecido cuya ficha da ese dato.
export const HITOS_TIEMPO = [
  ['Siglo I', 1, 'El Puente Romano lleva la Vía de la Plata sobre el Tormes.', null, 'm:puenteromano'],
  [
    'Siglo IV',
    350,
    'La muralla romana se refuerza con torreones sobre el mismo trazado.',
    FUENTE_WIKI_SALAMANCA,
    'z:univ'
  ],
  [
    '589',
    589,
    'Salamanca ya es sede de un obispado: su obispo, Eleuterio, está en el III Concilio de Toledo.',
    FUENTE_WIKI_ELEUTERIO
  ],
  [
    '712',
    712,
    'Musa ibn Nusair conquista la ciudad. Las algaradas la dejan casi despoblada, aunque el puente sigue en pie.',
    FUENTE_WIKI_SALAMANCA,
    'm:puenteromano'
  ],
  [
    '939',
    939,
    'Tras la batalla de Simancas, Ramiro II de León empieza a repoblar las riberas del Tormes, sobre todo con gente de cerca de León.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '953',
    953,
    'Ordoño III da a la iglesia de León las iglesias recién levantadas en el alfoz de Salamanca.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1102',
    1102,
    'Llega Raimundo de Borgoña con francos, castellanos, serranos, mozárabes, portugaleses… Cada grupo levanta su iglesia, y los serranos dan nombre a una calle que aún existe.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1102',
    1102,
    'Con el obispo Jerónimo de Perigord vuelve la diócesis y empieza la catedral, la que hoy llamamos Vieja.',
    FUENTE_WIKI_SALAMANCA,
    'm:catedrales'
  ],
  [
    '1147',
    1147,
    'Empieza la cerca nueva: un óvalo con centro en la plaza de San Martín.',
    FUENTE_WIKI_MURALLAS,
    'z:centro'
  ],
  [
    '1178',
    1178,
    'Se levanta San Marcos, la iglesia redonda junto a la puerta de Zamora.',
    null,
    'm:sanmarcos'
  ],
  [
    '1218',
    1218,
    'Alfonso IX de León da a las escuelas de la catedral el rango de estudio general: nace la Universidad.',
    FUENTE_WIKI_SALAMANCA,
    'm:universidad'
  ],
  [
    '1255',
    1255,
    'El papa Alejandro IV le da la licencia para enseñar en cualquier parte: sus títulos valen en toda la cristiandad.',
    FUENTE_WIKI_SALAMANCA,
    'm:universidad'
  ],
  [
    '1311',
    1311,
    'Nace en la ciudad Alfonso XI, el único rey de Castilla y León que ha dado Salamanca.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1401',
    1401,
    'Diego de Anaya funda el Colegio de San Bartolomé, el primer colegio mayor.',
    null,
    'd:colegio-san-bartolome'
  ],
  ['1419', 1419, 'Se funda el convento de las Dueñas.', null, 'm:duenas'],
  [
    '1467',
    1467,
    'Enrique IV concede la feria de septiembre, que se celebra en el Teso, al otro lado del puente.',
    null,
    'z:teso'
  ],
  [
    'Siglo XV',
    1470,
    'La Guerra de los Bandos enfrenta a dos familias de la nobleza hasta la concordia que logra San Juan de Sahagún, hoy patrón de la ciudad.',
    FUENTE_WIKI_SALAMANCA
  ],
  ['1472', 1472, 'Empieza el derribo del Alcázar, en la esquina suroeste de la muralla.', null, 'd:alcazar'],
  [
    '1492',
    1492,
    'Nebrija publica en Salamanca la primera gramática de la lengua castellana.',
    FUENTE_WIKI_SALAMANCA,
    'm:universidad'
  ],
  [
    '1492',
    1492,
    'Expulsan a los judíos. Su barrio, junto a la muralla norte, queda tapiado y se llena de conejos: por eso se le llamó el Conejal.',
    FUENTE_WIKI_SALAMANCA
  ],
  ['1493', 1493, 'Empieza la Casa de las Conchas.', null, 'm:conchas'],
  [
    '1513',
    1513,
    'Empieza la Catedral Nueva, junto a la Vieja, que se deja en pie.',
    FUENTE_WIKI_CATEDRAL_NUEVA,
    'm:catedrales'
  ],
  [
    '1520',
    1520,
    'Salamanca se une a los Comuneros. Tras la derrota, Carlos I manda desmochar las torres de los palacios de quienes la apoyaron.',
    FUENTE_WIKI_SALAMANCA
  ],
  ['1521', 1521, 'Empieza el Colegio del Arzobispo Fonseca.', null, 'm:fonseca'],
  [
    '1543',
    1543,
    'En el palacio de Solís se casan el futuro Felipe II y María Manuela de Portugal.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1554',
    1554,
    'La Universidad funda el Colegio Trilingüe, para enseñar latín, griego y hebreo.',
    null,
    'd:colegio-trilingue'
  ],
  [
    '1617',
    1617,
    'Los jesuitas empiezan la Clerecía, que tardará siglo y medio en acabarse.',
    FUENTE_WIKI_SALAMANCA,
    'm:clerecia'
  ],
  [
    '1626',
    1626,
    'El 26 de enero, la riada de San Policarpo inunda la ribera y hunde cuatro arcos del Puente Romano.',
    FUENTE_WIKI_RIADA,
    'm:puenteromano'
  ],
  [
    '1651',
    1651,
    'La ciudad ha bajado a unos 12.000 habitantes, la mitad que en el siglo anterior.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1729',
    1729,
    'Empieza la Plaza Mayor, de Alberto de Churriguera.',
    FUENTE_WIKI_PLAZA_MAYOR,
    'm:plazamayor'
  ],
  [
    '1733',
    1733,
    'Se termina la Catedral Nueva, tras casi un siglo con las obras paradas.',
    FUENTE_WIKI_CATEDRAL_NUEVA,
    'm:catedrales'
  ],
  [
    '1755',
    1755,
    'El 29 de abril se cierra la Plaza Mayor; la casa consistorial se remata en 1756.',
    FUENTE_WIKI_PLAZA_MAYOR,
    'm:plazamayor'
  ],
  [
    '1755',
    1755,
    'El 1 de noviembre, el terremoto de Lisboa sacude la ciudad. En San Martín aún se ven pilares y arcos torcidos, y desde entonces el Mariquelo sube cada año a la torre de la catedral.',
    FUENTE_WIKI_SALAMANCA,
    'm:sanmartin'
  ],
  ['1760', 1760, 'Se levanta el Palacio de Anaya.', null, 'm:palacio-anaya'],
  ['1793', 1793, 'El camino de la puerta de Toro al Alto del Rollo se arregla como paseo.', null, 'z:rollo'],
  ['1809', 1809, 'Las tropas del mariscal Soult ocupan la ciudad.', FUENTE_WIKI_SALAMANCA],
  [
    '1809–1812',
    1810,
    'Para sacar piedra y levantar defensas, los franceses derriban buena parte del barrio de los colegios.',
    FUENTE_WIKI_SALAMANCA,
    'd:colegio-cuenca'
  ],
  [
    '1812',
    1812,
    'En junio, Wellington asedia los tres fuertes que los franceses han hecho en los conventos de San Vicente, San Cayetano y la Merced, hasta que se rinden.',
    FUENTE_WIKI_FUERTES,
    'd:san-vicente'
  ],
  [
    '1812',
    1812,
    'El 22 de julio, en la batalla de los Arapiles, al sur de la ciudad, el ejército aliado de Wellington derrota a los franceses.',
    FUENTE_WIKI_ARAPILES
  ],
  ['1812', 1812, 'Nace la fábrica de almidones de Mirat, que todavía existe.', FUENTE_WIKI_SALAMANCA],
  ['1832', 1832, 'Se abre el cementerio de San Carlos Borromeo.', null, 'm:cementerio'],
  [
    '1833',
    1833,
    'Salamanca pasa a ser capital de la nueva provincia, con su Diputación.',
    FUENTE_WIKI_SALAMANCA
  ],
  ['1848', 1848, 'Abre el Museo de Salamanca, en un palacio del siglo XVI.', null, 'm:museo-salamanca'],
  [
    '1855',
    1855,
    'Se derriba la puerta de Zamora, la entrada principal de la ciudad.',
    null,
    'd:puerta-zamora'
  ],
  ['1856', 1856, 'Se derriba la iglesia de San Adrián.', null, 'd:san-adrian'],
  ['1867', 1867, 'Cae la puerta de San Bernardo, de 1580.', null, 'd:puerta-san-bernardo'],
  [
    '1868',
    1868,
    'Se autoriza el derribo de la muralla; en su lugar se abren paseos.',
    FUENTE_TURISMO_MURALLAS
  ],
  [
    '1873',
    1873,
    'Levantamiento cantonal: dura cuatro días y se sofoca el 26 de julio.',
    FUENTE_WIKI_SALAMANCA
  ],
  ['1877', 1877, 'Llega el tren desde Medina del Campo.', FUENTE_WIKI_SALAMANCA, 'z:estacion'],
  ['1884', 1884, 'Se inaugura La Alamedilla, el primer parque moderno.', null, 'z:alamedilla'],
  [
    '1891',
    1891,
    'Abre el Matadero Municipal en la orilla del Tormes: se acaban las matanzas en plena calle.',
    null,
    'z:tormes'
  ],
  ['1893', 1893, 'Se inaugura la plaza de toros de La Glorieta.', null, 'm:glorieta'],
  ['1905', 1905, 'Se termina la Casa Lis, sobre la muralla.', null, 'm:casalis'],
  ['1909', 1909, 'Abre el Mercado Central.', null, 'm:mercado'],
  [
    '1909',
    1909,
    'En diciembre, una riada anega las huertas del Arrabal, Salas Bajas, Mambrú y Sotomuñiz.',
    null,
    'z:salasbajas'
  ],
  ['1913', 1913, 'Se inaugura el puente de Enrique Estevan.', null, 'm:puente-estevan'],
  [
    '1918',
    1918,
    'Se parcelan los terrenos del Rollo, a unas cinco pesetas el metro cuadrado.',
    null,
    'z:rollo'
  ],
  [
    '1930',
    1930,
    'Telefónica levanta su edificio sobre el solar del palacio de Solís, con la portada y el balcón que quedaban.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1936',
    1936,
    'Los sublevados detienen y fusilan al alcalde, Casto Prieto Carrasco.',
    FUENTE_WIKI_SALAMANCA
  ],
  [
    '1936',
    1936,
    'El 12 de octubre, en el Paraninfo, Unamuno se enfrenta en público a Millán-Astray. Muere en su casa el 31 de diciembre.',
    FUENTE_WIKI_UNAMUNO,
    'm:universidad'
  ],
  [
    '1936–1937',
    1937,
    'Franco vive y tiene su centro de mando en el palacio Episcopal, junto a la Catedral Vieja.',
    FUENTE_WIKI_SALAMANCA,
    'm:catedrales'
  ],
  [
    '1940',
    1940,
    'Pío XII funda la Universidad Pontificia, que hoy tiene su sede en la Clerecía.',
    FUENTE_WIKI_SALAMANCA,
    'm:clerecia'
  ],
  [
    'Posguerra',
    1945,
    'Se reúnen aquí los documentos incautados durante la guerra: así nace el archivo de la Guerra Civil.',
    FUENTE_WIKI_SALAMANCA,
    'm:logia'
  ],
  ['1950', 1950, 'El Carmen entrega sus primeras casas.', null, 'z:carmen'],
  ['1953', 1953, 'La casa de Unamuno abre como museo.', null, 'm:casa-unamuno'],
  ['1954', 1954, 'Se inaugura La Vega, con 650 viviendas sociales.', null, 'z:vega'],
  ['1961', 1961, 'Se urbaniza la primera fase del polígono de El Montalvo.', null, 'z:montalvos'],
  [
    '1963',
    1963,
    'Tejares, hasta entonces un municipio aparte, se une a Salamanca.',
    FUENTE_WIKI_TEJARES,
    'z:tejares'
  ],
  ['1965', 1965, 'Abre el hospital Virgen de la Vega.', null, 'z:hospitales'],
  ['1970', 1970, 'Se inaugura el Helmántico.', null, 'm:helmantico'],
  [
    '1988',
    1988,
    'La Unesco declara la ciudad vieja Patrimonio de la Humanidad.',
    FUENTE_WIKI_SALAMANCA,
    'z:univ'
  ],
  [
    '2002',
    2002,
    'Capital Europea de la Cultura, junto con Brujas. Abre el DA2 en la antigua cárcel.',
    FUENTE_WIKI_SALAMANCA,
    'm:da2'
  ]
];
export const EPOCA_ZONA = {
  sanvicente: [0, 'Cuna de la ciudad: castro vetón en su cerro'],
  univ: [0, 'Teso de las Catedrales, donde estuvo el castro y después la ciudad romana'],
  villamayor: [0, 'Castro prerromano en el teso de San Miguel'],
  arrabal: [1, 'Al otro lado del Puente Romano, del siglo I'],
  centro: [3, 'Dentro de la cerca nueva (desde 1147)'],
  sancti: [3, 'Parroquia desde 1190, dentro de la cerca nueva'],
  sanjuan: [3, 'Iglesia de San Juan de Barbalos, de 1150'],
  tenerias: [3, 'Iglesia de Santiago, de mediados del siglo XII'],
  ursulas: [3, 'Dentro de la cerca nueva (desde 1147)'],
  sancristobal: [3, 'Iglesia de San Cristóbal, de 1128'],
  sanesteban: [3, 'Dentro de la cerca nueva (desde 1147)'],
  santotomas: [3, 'Iglesia de Santo Tomás Cantuariense, de 1175'],
  fontana: [3, 'Monasterio de Santa María de la Vega, de hacia 1150'],
  tejares: [3, 'Pueblo citado en un documento de 1148'],
  castvilliquera: [2, 'Repoblado hacia el año 975'],
  aldeatejada: [3, 'Aparece por escrito en 1186'],
  santamarta: [3, 'Primera mención escrita, de 1201'],
  carbajosa: [4, 'Aparece por escrito en 1248'],
  cabrerizos: [3, 'En el siglo XIII se llamaba «Cabrarizos»'],
  castmoriscos: [3, 'Ya citado en el siglo XIII'],
  pelabravo: [3, 'Castillo de la Torre Mocha, de los siglos XII y XIII (derribado en 2025)'],
  moriscos: [4, 'Su origen se remonta al siglo XIV'],
  villares: [5, 'Iglesia de San Silvestre, empezada en 1619'],
  doninos: [5, 'A comienzos del siglo XVII tenía menos de seis vecinos'],
  garridonorte: [8, 'Nace a finales del XIX con la llegada del tren'],
  estacion: [8, 'Nace junto a la estación, a finales del XIX'],
  alamedilla: [8, 'Primer parque moderno, inaugurado en 1884'],
  glorieta: [8, 'Plaza de toros de La Glorieta, de 1893'],
  labradores: [9, 'Primer ensanche de la ciudad, desde 1900'],
  delicias: [9, 'Colegio de las Esclavas, de 1905'],
  salesas: [9, 'Monasterio de las Salesas, de 1910'],
  prosperidad: [9, 'Nace a principios del siglo XX'],
  pizarrales: [9, 'Nace a principios del siglo XX'],
  chamberi: [9, 'Nace a principios del siglo XX, en el término de Tejares'],
  sanbernardo: [10, 'Primer bloque de viviendas, de los años cuarenta'],
  chinchibarra: [10, 'Crece alrededor del depósito de agua de 1945'],
  carmen: [10, 'Primeras casas entregadas en 1950'],
  vega: [10, 'Inaugurado en 1954'],
  garridosur: [
    9,
    'En 1916 ya existía la barriada de Garrido y Bermejo',
    [
      'SALAMANCArtv AL DÍA',
      'https://salamancartvaldia.es/noticia/2023-12-10-garrido-y-bermejo-el-nacimiento-del-barrio-garrido-335932'
    ]
  ],
  vistahermosa: [11, 'Pasa a Salamanca con Tejares en 1963'],
  buenosaires: [11, 'Nace en 1983'],
  zurguen: [11, 'Nace en 1997'],
  vidal: [
    10,
    'Grupos de viviendas municipales desde los años cuarenta',
    [
      'La Gaceta de Salamanca',
      'https://www.lagacetadesalamanca.es/salamanca/san-jose-san-bernardo-viaje-origenes-vivienda-20250605181332-nt.html'
    ]
  ],
  blanco: [
    9,
    'En 2021 se le daba casi un siglo de historia',
    [
      'El Español-NoticiasCYL',
      'https://elespanol.com/castilla-y-leon/region/salamanca/20211112/barrio-blanco-pueblo-dentro-salamanca/626188394_0.html'
    ]
  ],
  alambres: [
    10,
    'Casas de construcción propia en la posguerra',
    [
      'El Español-NoticiasCYL',
      'https://www.elespanol.com/castilla-y-leon/region/salamanca/20220117/alambres-corrales-ganado-suburbio-marginal-busca-identidad/641435993_0.html'
    ]
  ],
  sanisidro: [
    10,
    'Surge a mediados del siglo XX',
    [
      'El Español-NoticiasCYL',
      'https://elespanol.com/castilla-y-leon/region/salamanca/20220422/san-isidro-antiguo-hospicio-rafael-barrio-obrero/666433740_0.html'
    ]
  ],
  puenteladrillo: [
    8,
    'Primeras casas a finales del siglo XIX',
    [
      'La Gaceta de Salamanca',
      'https://www.lagacetadesalamanca.es/salamanca/barrio-salmantino-creado-ferroviarios-vecinos-cavaron-kilometro-20240224204430-nt.html'
    ]
  ],
  hospitales: [
    11,
    'Nace con el hospital Virgen de la Vega, de 1965',
    [
      'Sanidad de Castilla y León: reseña histórica',
      'https://www.saludcastillayleon.es/CASalamanca/es/resena-historica'
    ]
  ],
  sanjose: [
    11,
    'Surge en los años setenta',
    [
      'SALAMANCArtv AL DÍA',
      'https://salamancartvaldia.es/noticia/2025-01-09-san-jose-el-barrio-obrero-que-mantiene-su-esencia-fotos-361237'
    ]
  ],
  capuchinos: [
    11,
    'Se urbaniza a partir de los años noventa',
    [
      'El Español-NoticiasCYL',
      'https://www.elespanol.com/castilla-y-leon/region/salamanca/20211119/barrio-capuchinos-salamanca-piedra-dorada-expansion-urbana/627687731_0.html'
    ]
  ],
  ciudadjardin: [
    10,
    'Nace a principios de los años cincuenta',
    [
      'Salamancahoy',
      'https://www.salamancahoy.es/salamanca/ciudad/ciudad-jardin-barrio-lleva-anos-sonando-calles-20230501135134-nt.html'
    ]
  ],
  huertaotea: [
    11,
    'Barrio residencial de principios del siglo XXI',
    [
      'El Español-NoticiasCYL',
      'https://www.elespanol.com/castilla-y-leon/region/20180701/huerta-otea-mirador-botanico-rio-tormes/319218877_0.html'
    ]
  ],
  carrascal: [
    3,
    'Repoblado por los reyes de León en la Edad Media',
    ['Wikipedia: Carrascal de Barregas', 'https://es.wikipedia.org/wiki/Carrascal_de_Barregas']
  ],
  rollo: [9, 'Sus terrenos se parcelan en 1918'],
  carmelitas: [9, 'Sus primeras casas se levantan entre 1901 y 1910'],
  tormes: [9, 'Sus casas crecen alrededor del matadero desde los años veinte'],
  teso: [4, 'Enrique IV concede a Salamanca la feria de septiembre en 1467'],
  montalvos: [10, 'Primera fase del polígono, urbanizada en 1961']
};
export const MURALLA = {
  anillo: [
    [40.96185, -5.67505],
    [40.96261, -5.67438],
    [40.96379, -5.67314],
    [40.96495, -5.67241],
    [40.9658, -5.67119],
    [40.966, -5.67047],
    [40.9664, -5.66984],
    [40.96689, -5.66922],
    [40.96787, -5.66793],
    [40.96867, -5.66699],
    [40.96966, -5.66524],
    [40.96987, -5.66462],
    [40.97002, -5.66362],
    [40.96958, -5.66141],
    [40.96913, -5.66013],
    [40.96878, -5.65956],
    [40.96828, -5.65844],
    [40.96763, -5.65827],
    [40.96708, -5.65796],
    [40.96608, -5.65776],
    [40.96317, -5.65854],
    [40.95972, -5.65971],
    [40.95814, -5.66099],
    [40.95873, -5.66376],
    [40.95892, -5.66444],
    [40.95908, -5.665],
    [40.95921, -5.66692],
    [40.9595, -5.66768],
    [40.95932, -5.6684],
    [40.95936, -5.66954],
    [40.95974, -5.6717],
    [40.96, -5.67237],
    [40.96042, -5.67301]
  ],
  puertas: [
    ['Puerta de Zamora', 40.97002, -5.66362, 0],
    ['Puerta de Toro', 40.96878, -5.65956, 0],
    ['Puerta de San Pablo', 40.95892, -5.66444, 0],
    ['Puerta del Río', 40.95936, -5.66954, 0],
    ['Puerta de Villamayor', 40.96787, -5.66793, 0],
    ['Puerta de San Bernardo', 40.96638, -5.66988, 0],
    ['Puerta Falsa', 40.96573, -5.67129, 0],
    ['Puerta de San Vicente', 40.96374, -5.67319, 0],
    ['Puerta de Santo Tomás', 40.96004, -5.6596, 0],
    ['Puerta de Sancti-Spíritus', 40.96479, -5.65811, 1],
    ['Puerta Nueva', 40.9593, -5.66005, 1]
  ],
  levantada: 3, // etapa en que se levanta
  derribada: 8 // etapa en que se derriba
};
