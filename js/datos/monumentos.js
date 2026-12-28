// Monumentos con mini infografía en el mapa.
// { id (no cambiar: se usa en los enlaces #monumento/id), n: nombre, tipo: pictograma (ver PICTOGRAMAS en js/monumentos.js),
//   la, lo: coordenadas (OpenStreetMap), zona: id de la zona del mapa, top: 1 si es imprescindible (se ve con el mapa de la ciudad),
//   epoca, estilo, datos: [[etiqueta, valor]], curiosidades: [texto], foto: clave de FOTOS o [ruta, pie con autor y
//   licencia] de Wikimedia Commons (opcional), fuente: [[nombre, url]] }
// El orden importa: si dos pictogramas se tapan, se dibuja el que va antes.
export const MONUMENTOS = [
  {
    id: 'plazamayor',
    n: 'Plaza Mayor',
    tipo: 'plaza',
    la: 40.96503,
    lo: -5.66406,
    zona: 'centro',
    top: 1,
    epoca: '1729–1756',
    estilo: 'Barroco',
    datos: [
      ['Arcos', '88'],
      ['Superficie', 'unos 6.400 m²'],
      ['Arquitectos', 'Alberto Churriguera y Andrés García de Quiñones']
    ],
    curiosidades: [
      'Los medallones de sus arcos retratan a reyes de España en el ala este, y a santos, sabios y descubridores en las demás.',
      'Las dos torres previstas sobre el Ayuntamiento nunca se hicieron; se conserva la maqueta de 1745.'
    ],
    foto: 'centro',
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Plaza_Mayor_de_Salamanca']]
  },
  {
    id: 'catedrales',
    n: 'Catedrales Nueva y Vieja',
    tipo: 'catedral',
    la: 40.9606,
    lo: -5.66636,
    zona: 'univ',
    top: 1,
    epoca: 'Vieja: desde el siglo XII · Nueva: 1513–1733',
    estilo: 'Románico y gótico (Vieja); gótico tardío, renacentista y barroco (Nueva)',
    datos: [
      ['Torre', '92 m'],
      ['Retablo de la Vieja', '53 tablas'],
      ['Torre del Gallo', 'hacia 1150']
    ],
    curiosidades: [
      'En la Puerta de Ramos hay un astronauta: lo labró el cantero Miguel Romero en la restauración de 1992.',
      'Están pegadas: el muro sur de la Nueva se apoya en el norte de la Vieja.',
      'Quien aspiraba a un grado pasaba la noche en la capilla de Santa Bárbara, en la Vieja; si suspendía, salía por la «puerta de los carros».'
    ],
    foto: ['img/mon-catedrales.jpg', 'Catedral Nueva. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      ['Wikipedia: Catedral Nueva', 'https://es.wikipedia.org/wiki/Catedral_Nueva_de_Salamanca'],
      ['Wikipedia: Catedral Vieja', 'https://es.wikipedia.org/wiki/Catedral_Vieja_de_Salamanca']
    ]
  },
  {
    id: 'universidad',
    n: 'Universidad (Escuelas Mayores)',
    tipo: 'universidad',
    la: 40.96133,
    lo: -5.6672,
    zona: 'univ',
    top: 1,
    epoca: 'Fundada en 1218 · fachada de 1512–1533',
    estilo: 'Plateresco',
    datos: [
      ['Fundador', 'Alfonso IX de León'],
      ['Título de universidad', '1252, Alfonso X'],
      ['Es la más antigua', 'en funcionamiento de España']
    ],
    curiosidades: [
      'Busca la rana sobre una calavera de la fachada: la tradición dice que quien la encuentra sin ayuda tendrá suerte en los exámenes.',
      'Sus estatutos de 1254 crearon el cargo de bibliotecario: fue la primera universidad de Europa con biblioteca pública.',
      'El Cielo de Salamanca lo pintó Fernando Gallego a finales del siglo XV en la bóveda de la antigua biblioteca. Queda más o menos un tercio, con 14 constelaciones, el Sol y Mercurio, y hoy se ve en las Escuelas Menores.'
    ],
    foto: 'univ',
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Universidad_de_Salamanca'],
      ['La Maleta Inquieta', 'https://lamaletainquieta.com/leyendas-salamanca/'],
      [
        'Guillermo Sánchez León (USAL)',
        'https://diarium.usal.es/guillermo/2019/05/the-sky-of-salamanca-el-cielo-de-salamanca/'
      ],
      ['Carlos Tejero Prieto', 'https://arxiv.org/abs/2202.10442']
    ]
  },
  {
    id: 'clerecia',
    n: 'La Clerecía',
    tipo: 'iglesia',
    la: 40.96277,
    lo: -5.66627,
    zona: 'univ',
    top: 1,
    epoca: '1617–1779',
    estilo: 'Barroco',
    datos: [
      ['Planos', 'Juan Gómez de Mora'],
      ['Cúpula', 'más de 50 m'],
      ['Hoy', 'Universidad Pontificia (desde 1940)']
    ],
    curiosidades: [
      'Se puede subir a sus torres por la Scala Coeli y ver toda la ciudad desde arriba.',
      'Fue colegio de los jesuitas; tras su expulsión, en 1767, el claustro de los estudiantes irlandeses pasó a llamarse «La Irlanda».'
    ],
    foto: [
      'img/mon-clerecia.jpg',
      'Fachada de La Clerecía. Foto: PMRMaeyaert · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca-turismo-prod.gvam.es/en/see/monuments/iglesia-de-la-clerecia-y-universidad-pontificia'
      ]
    ]
  },
  {
    id: 'conchas',
    n: 'Casa de las Conchas',
    tipo: 'concha',
    la: 40.96296,
    lo: -5.66576,
    zona: 'univ',
    top: 1,
    epoca: '1493–1517',
    estilo: 'Gótico tardío y plateresco',
    datos: [
      ['Conchas', 'más de 300'],
      ['Promotor', 'Rodrigo Maldonado de Talavera'],
      ['Hoy', 'biblioteca pública (desde 1993)']
    ],
    curiosidades: [
      'Conserva una de sus dos torres, rebajada: según Wikipedia, por orden de Carlos I para castigar a los Maldonado, comuneros; según Terra Nostrum, en 1772, por sus grietas.'
    ],
    foto: [
      'img/mon-conchas.jpg',
      'Casa de las Conchas. Foto: Benjamín Núñez González · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Casa_de_las_Conchas'],
      ['Terra Nostrum', 'https://www.terranostrum.es/turismo/casa-de-las-conchas-salamanca']
    ]
  },
  {
    id: 'puenteromano',
    n: 'Puente Romano',
    tipo: 'puente',
    la: 40.95719,
    lo: -5.6706,
    zona: 'arrabal',
    top: 1,
    epoca: 'Siglo I',
    estilo: 'Romano',
    datos: [
      ['Arcos', '26 (15 romanos)'],
      ['Tramo romano', '201 m'],
      ['Calzada', 'Vía de la Plata']
    ],
    curiosidades: [
      'A su entrada está el verraco vetón, que sale en el escudo de la ciudad y en el Lazarillo de Tormes.',
      'La riada de San Policarpo, en 1626, derribó varios arcos. Soportó tráfico pesado hasta 1973.'
    ],
    foto: 'arrabal',
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Puente_romano_de_Salamanca']]
  },
  {
    id: 'glorieta',
    n: 'Plaza de toros La Glorieta',
    tipo: 'toros',
    la: 40.9773,
    lo: -5.66125,
    zona: 'glorieta',
    top: 1,
    epoca: '1892–1893',
    datos: [
      ['Inauguración', '11 de septiembre de 1893'],
      ['Aforo', '11.800'],
      ['La pagaron', '213 familias']
    ],
    curiosidades: [
      'Nació en las tertulias del Café Suizo y la financiaron 213 familias salmantinas: por eso la llamaron «la plaza de las 200 familias».',
      'Su feria principal es en septiembre, con la Virgen de la Vega y San Mateo.'
    ],
    foto: 'glorieta',
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Plaza_de_toros_de_La_Glorieta']]
  },
  {
    id: 'helmantico',
    n: 'Estadio Helmántico',
    tipo: 'estadio',
    la: 40.99551,
    lo: -5.66504,
    zona: 'villares',
    top: 1,
    epoca: '1970',
    datos: [
      ['Inauguración', '8 de abril de 1970'],
      ['Aforo', '17.341'],
      ['Selección española', '4 partidos']
    ],
    curiosidades: [
      'En las pistas de al lado, Javier Sotomayor batió en 1993 el récord mundial de salto de altura: 2,45 m.',
      'Está en Villares de la Reina, a unos 3 km de Salamanca. Lo construyó la UD Salamanca.'
    ],
    foto: ['img/mon-helmantico.jpg', 'Estadio Helmántico. Foto: Charro · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Estadio_Helmántico']]
  },
  {
    id: 'aldehuela',
    n: 'Parque y Ciudad Deportiva de La Aldehuela',
    tipo: 'estadio',
    la: 40.9594,
    lo: -5.6368,
    zona: 'prosperidad',
    top: 1,
    epoca: 'Inaugurado en 1988',
    datos: [
      ['Superficie', 'unas 40 hectáreas'],
      ['Proyecto', 'equipo de Alejandro de la Sota (concurso de 1985)'],
      ['Domingos', 'el Rastro, en su recinto ferial']
    ],
    curiosidades: [
      'Toma el nombre de una aldea junto al Tormes que fue feudo de Diego de Guzmán, procurador de Salamanca en la Santa Junta de Ávila durante la guerra de las Comunidades. A mediados del siglo XIX tenía cuatro habitantes.',
      'La finca Aldehuela de los Guzmanes era de Cabrerizos: un decreto de la Junta de 2001 la separó de ese municipio y la sumó al término de Salamanca.',
      'Es el mayor complejo deportivo de la ciudad: velódromo, pista cubierta de atletismo, campos de fútbol y de rugby, rocódromo y piscina.'
    ],
    fuente: [
      ['Ayuntamiento de Salamanca', 'https://www.salamanca.es/que-ver/naturaleza/parque-de-la-aldehuela'],
      ['BOE (29/11/2002)', 'https://www.boe.es/boe/dias/2002/11/29/pdfs/A41978-41978.pdf']
    ]
  },
  {
    id: 'sanesteban',
    n: 'Convento de San Esteban',
    tipo: 'iglesia',
    la: 40.96011,
    lo: -5.66259,
    zona: 'sanesteban',
    epoca: '1524–1610',
    estilo: 'Plateresco',
    datos: [
      ['Orden', 'Dominicos'],
      ['Fachada', 'Rodrigo Gil de Hontañón'],
      ['Retablo', 'José Benito de Churriguera, unos 16 × 24 m']
    ],
    curiosidades: [
      'Según la tradición, Colón expuso su proyecto a los frailes en el llamado claustro de Colón.',
      'Dorar el retablo costó más que hacerlo.'
    ],
    foto: 'sanesteban',
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)']]
  },
  {
    id: 'duenas',
    n: 'Convento de las Dueñas',
    tipo: 'iglesia',
    la: 40.96112,
    lo: -5.66328,
    zona: 'sanesteban',
    epoca: 'Fundado en 1419 · claustro de 1533',
    estilo: 'Renacentista',
    datos: [
      ['Orden', 'Dominicas'],
      ['Fundadora', 'Juana Rodríguez de Monroy'],
      ['Claustro', 'pentagonal irregular']
    ],
    curiosidades: [
      'Los capiteles del claustro están llenos de monstruos y grutescos, de un escultor desconocido.',
      'Se llama «de las Dueñas» porque se pensó como beaterio para señoras nobles.'
    ],
    foto: ['img/mon-duenas.jpg', 'Convento de las Dueñas. Foto: Tamorlan · CC BY 3.0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Convento_de_las_Dueñas_(Salamanca)']]
  },
  {
    id: 'casalis',
    n: 'Casa Lis',
    tipo: 'museo',
    la: 40.95951,
    lo: -5.66686,
    zona: 'univ',
    epoca: 'Terminada en 1905',
    estilo: 'Modernista',
    datos: [
      ['Arquitecto', 'Joaquín de Vargas'],
      ['Promotor', 'Miguel de Lis'],
      ['Hoy', 'Museo de Art Nouveau y Art Déco']
    ],
    curiosidades: [
      'Está levantada sobre la antigua muralla, y su fachada norte es la única muestra de modernismo de la ciudad.',
      'La flor de lis del patio homenajea al apellido de su dueño.'
    ],
    foto: [
      'img/mon-casalis.jpg',
      'Fachada de la Casa Lis. Foto: Jl FilpoC · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Casa_Lis']]
  },
  {
    id: 'huerto',
    n: 'Huerto de Calixto y Melibea',
    tipo: 'jardin',
    la: 40.95948,
    lo: -5.66565,
    zona: 'univ',
    epoca: 'Abierto en 1981',
    datos: [
      ['Inauguración', '12 de junio de 1981'],
      ['Inspiración', 'La Celestina (1499)']
    ],
    curiosidades: ['Al inaugurarlo, Salamanca se hermanó con Coímbra, según recuerda una placa del jardín.'],
    foto: [
      'img/mon-huerto.jpg',
      'Huerto de Calixto y Melibea, con la Catedral al fondo. Foto: Ensalman · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Huerto_de_Calixto_y_Melibea']]
  },
  {
    id: 'clavero',
    n: 'Torre del Clavero',
    tipo: 'torre',
    la: 40.96278,
    lo: -5.66329,
    zona: 'centro',
    epoca: 'Siglo XV',
    datos: [
      ['Altura', 'unos 28 m'],
      ['Planta', 'cuadrada abajo, octogonal arriba'],
      ['Garitas', '8']
    ],
    curiosidades: [
      'Su nombre vendría del clavero de la Orden de Alcántara, el que guardaba las llaves y los archivos.',
      'En septiembre de 1885 se hundió su piso alto, pero la torre aguantó.'
    ],
    foto: [
      'img/mon-clavero.jpg',
      'Torre del Clavero. Foto: Raúl Hernández González · CC BY 2.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Torre_del_Clavero']]
  },
  {
    id: 'monterrey',
    n: 'Palacio de Monterrey',
    tipo: 'palacio',
    la: 40.96517,
    lo: -5.66684,
    zona: 'ursulas',
    epoca: 'Desde 1539',
    estilo: 'Plateresco',
    datos: [
      ['Promotor', 'III conde de Monterrey'],
      ['Se construyó', 'solo el ala sur del proyecto'],
      ['Visitas', 'desde 2018']
    ],
    curiosidades: [
      'Inspiró el estilo neoplateresco o «estilo Monterrey», copiado en edificios de Palencia, Sevilla y Valladolid.'
    ],
    foto: ['img/mon-monterrey.jpg', 'Palacio de Monterrey. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_de_Monterrey']]
  },
  {
    id: 'cueva',
    n: 'Cueva de Salamanca',
    tipo: 'cueva',
    la: 40.96006,
    lo: -5.66466,
    zona: 'sanesteban',
    epoca: 'Iglesia derribada a finales del siglo XVI',
    datos: [
      ['Qué es', 'la cripta de la iglesia de San Cebrián'],
      ['Visitable', 'desde 1993']
    ],
    curiosidades: [
      'Cervantes se burló de la leyenda del diablo maestro en su entremés «La cueva de Salamanca» (1615).',
      'Tras derribarse la iglesia fue trastero, panadería y carbonería.'
    ],
    foto: ['img/mon-cueva.jpg', 'Cueva de Salamanca. Foto: Superchilum · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cueva_de_Salamanca']]
  },
  {
    id: 'fonseca',
    n: 'Colegio del Arzobispo Fonseca',
    tipo: 'universidad',
    la: 40.96526,
    lo: -5.67015,
    zona: 'sanvicente',
    epoca: 'Desde 1521',
    estilo: 'Plateresco',
    datos: [
      ['Fundador', 'Alonso de Fonseca III'],
      ['Claustro', 'unos 40 m por lado, 128 medallones'],
      ['Retablo', 'Alonso de Berruguete']
    ],
    curiosidades: [
      'Lo llaman Colegio de los Irlandeses porque acogió a clérigos irlandeses desde el siglo XIX hasta 1936.',
      'Durante la Guerra Civil fue la embajada de Alemania.'
    ],
    foto: 'sanvicente',
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca-turismo-prod.gvam.es/en/see/monuments/colegio-mayor-fonseca'
      ]
    ]
  },
  {
    id: 'sanmarcos',
    n: 'Iglesia de San Marcos',
    tipo: 'redonda',
    la: 40.96965,
    lo: -5.66384,
    zona: 'sanjuan',
    epoca: '1178',
    estilo: 'Románico',
    datos: [
      ['Planta', 'circular, de traza defensiva'],
      ['Pinturas', 'siglo XIV']
    ],
    curiosidades: ['Sus pinturas murales, con san Cristóbal y la Anunciación, no aparecieron hasta 1967.'],
    foto: [
      'img/mon-sanmarcos.jpg',
      'Iglesia de San Marcos. Foto: Zarateman · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-san-marcos'
      ]
    ]
  },
  {
    id: 'mercado',
    n: 'Mercado Central',
    tipo: 'mercado',
    la: 40.96465,
    lo: -5.66307,
    zona: 'centro',
    epoca: '1899–1909',
    estilo: 'Arquitectura del hierro',
    datos: [
      ['Arquitecto', 'Joaquín de Vargas'],
      ['Planta', '40 × 44 m'],
      ['Inauguración', '15 de abril de 1909']
    ],
    curiosidades: [
      'Se tardó casi diez años en terminar: las fechas grabadas en columnas y puerta, 1905 y 1907, delatan los retrasos.'
    ],
    foto: ['img/mon-mercado.jpg', 'Mercado Central. Foto: Xemenendura · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [['Urbipedia', 'https://www.urbipedia.org/hoja/Mercado_Central_de_Salamanca']]
  },
  {
    id: 'palacio-anaya',
    n: 'Palacio de Anaya',
    tipo: 'palacio',
    la: 40.96167,
    lo: -5.66515,
    zona: 'univ',
    epoca: 'Desde 1760',
    estilo: 'Neoclásico',
    datos: [
      ['Arquitectos', 'José de Hermosilla y Juan de Sagarvinaga'],
      ['Hoy', 'Facultad de Filología']
    ],
    curiosidades: [
      'Sustituyó al Colegio Mayor de San Bartolomé, que fundó Diego de Anaya en 1401 y que dañó el terremoto de Lisboa de 1755. Por eso lo llaman palacio, aunque fue un colegio.',
      'Es uno de los pocos edificios neoclásicos de Salamanca. Dentro guarda un busto de Unamuno de Victorio Macho, de 1930.'
    ],
    foto: ['img/mon-anaya.jpg', 'Palacio de Anaya. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_de_Anaya']]
  },
  {
    id: 'casa-muertes',
    n: 'Casa de las Muertes',
    tipo: 'palacio',
    la: 40.96574,
    lo: -5.66644,
    zona: 'ursulas',
    epoca: 'Hacia 1500',
    estilo: 'Plateresco',
    datos: [
      ['Encargo', 'Alonso de Fonseca'],
      ['Arquitecto', 'Juan de Álava'],
      ['Calle', 'Bordadores']
    ],
    curiosidades: [
      'Su nombre mezcla historia y leyenda: viene de las cuatro calaveras de piedra que sostienen las ventanas de arriba y de los crímenes que se contaron de ella en el siglo XIX.',
      'En el medallón del centro se lee «Severísimo Fonseca Patriarcha Alexandrino». Al lado está la casa en la que vivió Unamuno.'
    ],
    foto: ['img/mon-muertes.jpg', 'Casa de las Muertes. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Casa_de_las_Muertes']]
  },
  {
    id: 'palacio-salina',
    n: 'Palacio de la Salina',
    tipo: 'palacio',
    la: 40.96307,
    lo: -5.6643,
    zona: 'centro',
    epoca: '1538',
    estilo: 'Plateresco con elementos italianos',
    datos: [
      ['Encargo', 'Rodrigo de Messía'],
      ['Arquitecto', 'Rodrigo Gil de Hontañón'],
      ['Hoy', 'Diputación de Salamanca']
    ],
    curiosidades: [
      'Debe su nombre a que fue sede del estanco de la sal hasta 1870.',
      'La Diputación lo compró en 1881 y tiene aquí su sede desde 1884. Su patio, con arcos y ménsulas, es de lo mejor del edificio.'
    ],
    foto: ['img/mon-salina.jpg', 'Palacio de la Salina. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_de_la_Salina']]
  },
  {
    id: 'calatrava',
    n: 'Colegio de Calatrava',
    tipo: 'palacio',
    la: 40.95979,
    lo: -5.66094,
    zona: 'sanesteban',
    epoca: '1717',
    estilo: 'Barroco',
    datos: [
      ['Arquitecto', 'Joaquín Churriguera'],
      ['Reforma', 'Jovellanos, 1790']
    ],
    curiosidades: [
      'Perteneció a las órdenes militares. A finales del siglo XVIII le quitaron casi todo el adorno barroco de la fachada para ajustarla al gusto neoclásico.',
      'Su escalera principal se atribuye a Jerónimo García de Quiñones.'
    ],
    foto: ['img/mon-calatrava.jpg', 'Colegio de Calatrava. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/edificios/colegio-calatrava-salamanca'
      ]
    ]
  },
  {
    id: 'puente-estevan',
    n: 'Puente de Enrique Estevan',
    tipo: 'puente',
    la: 40.95583,
    lo: -5.6663,
    zona: 'tenerias',
    epoca: 'Inaugurado en 1913',
    datos: [
      ['Arcos', '6, de unos 43 m'],
      ['Proyecto', 'Saturnino Zufiarre'],
      ['Constructora', 'Duro Felguera']
    ],
    curiosidades: [
      'Lleva el nombre de Enrique Estevan, el concejal que pidió un puente nuevo para no tener que tocar el Puente Romano.',
      'Bajo su primera piedra, puesta en 1902, se guardó un ejemplar de El Adelanto de ese día. Es Bien de Interés Cultural desde 2016.'
    ],
    foto: [
      'img/mon-estevan.jpg',
      'Puente de Enrique Estevan sobre el Tormes. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Puente_de_Enrique_Estevan']]
  },
  {
    id: 'sanmartin',
    n: 'Iglesia de San Martín',
    tipo: 'iglesia',
    la: 40.9644,
    lo: -5.66448,
    zona: 'centro',
    epoca: 'Siglo XII',
    estilo: 'Románico',
    datos: [
      ['Planta', 'tres naves'],
      ['Portada oculta', 'hasta 1958'],
      ['Coro', 'siglo XVI, de Juan de Álava']
    ],
    curiosidades: [
      'Su plaza fue la Plaza Mayor de Salamanca desde finales del siglo XV: con unos 26.000 m², cuatro veces la actual, llegó a considerarse la más grande de España.',
      'La portada principal quedó tapada a finales del siglo XVII por la capilla del Carmen, de José de Churriguera, y no volvió a verse hasta 1958; una de sus seis arquivoltas lleva un calendario agrícola.',
      'Después de la Catedral Vieja, es el templo románico más importante de la ciudad. Desde su espadaña se ve la Rúa con la Clerecía y la Catedral Nueva al fondo.'
    ],
    foto: [
      'img/mon-sanmartin.jpg',
      'Una portada románica de San Martín. Foto: Zarateman · CC0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-san-martin-de-tours']
    ]
  },
  {
    id: 'casa-unamuno',
    n: 'Casa-Museo de Unamuno',
    tipo: 'museo',
    la: 40.96119,
    lo: -5.66739,
    zona: 'univ',
    epoca: 'Museo desde 1953',
    datos: [
      ['Unamuno vivió aquí', '1900–1914'],
      ['Su biblioteca', 'más de 6.000 libros'],
      ['Es de', 'la Universidad de Salamanca']
    ],
    curiosidades: [
      'Era la Casa Rectoral: la Universidad se la ofreció a Unamuno al nombrarlo rector en 1900, y vivió en ella con su mujer, Concha Lizárraga, y sus hijos hasta que lo destituyeron en 1914.',
      'Su primera directora fue Felisa, hija de Unamuno. Los muebles, libros y objetos de la familia se trajeron de su casa de la calle Bordadores.'
    ],
    foto: [
      'img/mon-unamuno.jpg',
      'La biblioteca de Unamuno. Foto: لا روسا · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/casa-museo-unamuno']]
  },
  {
    id: 'museo-salamanca',
    n: 'Museo de Salamanca',
    tipo: 'museo',
    la: 40.96193,
    lo: -5.66823,
    zona: 'univ',
    epoca: 'Palacio del siglo XVI · museo desde 1848',
    datos: [
      ['Abrió', '1848: el más antiguo de la ciudad'],
      ['En este palacio', 'desde 1948'],
      ['Secciones', 'arqueología, bellas artes y etnología']
    ],
    curiosidades: [
      'El palacio es la Casa de los Doctores de la Reina o de los Álvarez Abarca; el Estado lo compró en 1946 para el museo.',
      'Guarda verracos vetones, miliarios romanos de la Vía de la Plata y un artesonado del siglo XIV que vino del convento de las Dueñas.'
    ],
    foto: [
      'img/mon-museo-salamanca.jpg',
      'Casa de los Abarca, sede del museo. Foto: Zarateman · CC0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/museo-de-salamanca-bellas-artes']]
  },
  {
    id: 'santa-clara',
    n: 'Convento de Santa Clara',
    tipo: 'iglesia',
    la: 40.96179,
    lo: -5.66016,
    zona: 'sancristobal',
    epoca: 'Desde el siglo XIII',
    datos: [
      ['Hoy es', 'Museo de Pintura Medieval'],
      ['Escudos del artesonado', 'cerca de 150'],
      ['Pinturas y techumbre', 'descubiertas en los años 70']
    ],
    curiosidades: [
      'Es el monasterio femenino más antiguo que se conserva en Salamanca: nació en la primera mitad del siglo XIII como un beaterio de mujeres nobles.',
      'Las pinturas del coro bajo pasaron siglos bajo capas de cal, y la techumbre original apareció escondida sobre la bóveda barroca de la iglesia.'
    ],
    foto: ['img/mon-santa-clara.jpg', 'Convento de Santa Clara. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/museo-conventual-de-santa-clara']]
  },
  {
    id: 'purisima',
    n: 'Iglesia de la Purísima',
    tipo: 'iglesia',
    la: 40.96474,
    lo: -5.66728,
    zona: 'ursulas',
    epoca: 'Desde 1636',
    estilo: 'Barroco de gusto napolitano',
    datos: [
      ['Fundador', 'VI conde de Monterrey, virrey de Nápoles'],
      ['Arquitecto', 'Bartolomeo Pichiatti'],
      ['Retablo mayor', 'la Inmaculada de Ribera (1635)']
    ],
    curiosidades: [
      'Según se cuenta, el conde la mandó levantar para cumplir una promesa tras salvarse de una erupción del Vesubio; otras versiones hablan de una grave enfermedad.',
      'Además de Ribera, tiene cuadros de Guido Reni, Lanfranco y Stanzione, y una pintura del altar mayor se atribuye a Rubens o a su taller.'
    ],
    foto: [
      'img/mon-purisima.jpg',
      'Iglesia de la Purísima. Foto: Cruccone · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-la-purisima']]
  },
  {
    id: 'veracruz',
    n: 'Iglesia de la Vera Cruz',
    tipo: 'iglesia',
    la: 40.96624,
    lo: -5.6677,
    zona: 'ursulas',
    epoca: 'Siglo XVI · interior del XVIII',
    estilo: 'Barroco por dentro',
    datos: [
      ['Proyecto', 'Rodrigo Gil de Hontañón'],
      ['Retablo', 'Joaquín de Churriguera'],
      ['Inmaculada', 'de Gregorio Fernández']
    ],
    curiosidades: [
      'Es la única cofradía de Salamanca con templo propio, y hasta principios del siglo XX fue la única que organizaba las procesiones de Semana Santa.',
      'Cuenta la leyenda que la Dolorosa de Felipe del Corral vino en procesión desde Madrid, parando en cada pueblo del camino hasta que su capilla estuvo terminada.'
    ],
    foto: [
      'img/mon-veracruz.jpg',
      'Interior de la Vera Cruz. Foto: Zarateman · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-la-vera-cruz']]
  },
  {
    id: 'automocion',
    n: 'Museo de Historia de la Automoción',
    tipo: 'museo',
    la: 40.95806,
    lo: -5.66688,
    zona: 'tenerias',
    epoca: 'Abierto en 2002',
    datos: [
      ['Vehículos', 'más de 200, unos 140 expuestos'],
      ['Superficie', '4.286 m² en tres plantas'],
      ['La joya', 'un Hispano-Suiza de 1930']
    ],
    curiosidades: [
      'Su Hispano-Suiza de 1930 fue el primer automóvil declarado Bien de Interés Cultural en España.',
      'Tiene el Cadillac Fleetwood 75 de Franco, un Fórmula 1 que pilotó Fernando Alonso y el Jaguar de Camilo José Cela.',
      'Ocupa el edificio de la primera fábrica de electricidad que tuvo Salamanca, frente a la Casa Lis.'
    ],
    foto: ['img/mon-automocion.jpg', 'Entrada del museo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/museo-de-historia-de-la-automocion'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Museo_de_Historia_de_la_Automoci%C3%B3n_de_Salamanca']
    ]
  },
  {
    id: 'museo-taurino',
    n: 'Museo Taurino',
    tipo: 'toros',
    la: 40.96564,
    lo: -5.66358,
    zona: 'centro',
    epoca: 'Abierto en 1993',
    datos: [
      ['Inaugurado', '29 de diciembre de 1993'],
      ['Lo creó', 'la Federación de Peñas Taurinas «Helmántica»'],
      ['Salas', 'siete']
    ],
    curiosidades: [
      'Tiene salas dedicadas a los toreros salmantinos, sobre todo a Santiago Martín «El Viti», El Niño de la Capea y Julio Robles.',
      'Casi todo lo expuesto son donaciones y cesiones de ganaderos, toreros y aficionados de Salamanca.'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/museo-taurino-de-salamanca'],
      ['Museo Taurino: historia', 'https://salamanca.es/museo-taurino/historia']
    ]
  },
  {
    id: 'da2',
    n: 'DA2, Domus Artium 2002',
    tipo: 'museo',
    la: 40.95901,
    lo: -5.65215,
    zona: 'prosperidad',
    epoca: 'Abierto en 2002 · edificio de 1930',
    estilo: 'Arte contemporáneo',
    datos: [
      ['Abrió', 'con la Capital Europea de la Cultura de 2002'],
      ['Edificio', 'la antigua cárcel provincial'],
      ['Reforma', 'Horacio Fernández del Castillo']
    ],
    curiosidades: [
      'Ocupa la antigua prisión provincial, de 1930: la reforma juega con su pasado de cárcel y ganó el Premio Regional de Restauración.',
      'Además de su colección propia, guarda la de la Fundación Coca-Cola España.'
    ],
    foto: ['img/mon-da2.jpg', 'Fachada del DA2. Foto: AlbertRA · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/da2-domus-artium-2002']]
  },
  {
    id: 'museo-comercio',
    n: 'Museo del Comercio y la Industria',
    tipo: 'museo',
    la: 40.9651,
    lo: -5.65413,
    zona: 'delicias',
    epoca: 'En un aljibe de 1870',
    datos: [
      ['Edificio', 'el primer aljibe de la ciudad'],
      ['Lo impulsaron', 'el Ayuntamiento y la Cámara de Comercio']
    ],
    curiosidades: [
      'Ocupa el primer aljibe de Salamanca, un depósito de agua de ladrillo macizo levantado en 1870.',
      'Cuenta las sagas de comerciantes que trajeron la modernidad (Gombau, Mirat, Moneo…) y, con «Los Sonidos del Ayer», la radio desde su nacimiento hasta los años setenta.'
    ],
    foto: ['img/mon-comercio.jpg', 'El antiguo aljibe, hoy museo. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/museo/museo-del-comercio-y-de-la-industria-de-salamanca'
      ]
    ]
  },
  {
    id: 'logia',
    n: 'Logia masónica y Archivo de la Guerra Civil',
    tipo: 'museo',
    la: 40.95958,
    lo: -5.66718,
    zona: 'univ',
    epoca: 'Edificio del siglo XVIII · archivo desde 1999',
    estilo: 'Barroco',
    datos: [
      ['Arquitecto', 'Joaquín de Churriguera'],
      ['Fue', 'casa de niños expósitos y Colegio de San Ambrosio'],
      ['Documentos', 'de 1936 a 1978']
    ],
    curiosidades: [
      'Durante la Guerra Civil alojó a la Guardia Mora de Franco y después guardó la documentación incautada al bando republicano.',
      'Su exposición tiene salas dedicadas a la masonería, con documentos y símbolos originales.'
    ],
    foto: [
      'img/mon-logia.jpg',
      'Antiguo Colegio de San Ambrosio. Foto: PMRMaeyaert · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/museo/centro-documental-de-la-memoria-historica-logia-masonica'
      ]
    ]
  },
  {
    id: 'filmoteca',
    n: 'Filmoteca de Castilla y León',
    tipo: 'museo',
    la: 40.96444,
    lo: -5.66148,
    zona: 'sancristobal',
    epoca: 'Casa del siglo XVII',
    datos: [
      ['Edificio', 'Casa de las Viejas o Colegio de la Caridad'],
      ['Fundador', 'Bartolomé Caballero Torquemada'],
      ['Colección', 'mucha, donada por Basilio Martín Patino']
    ],
    curiosidades: [
      'Fue asilo de viudas durante siglos y, desde la posguerra hasta los años 70, también fábrica de hielo.',
      'Antes de ser filmoteca fue sede de la Fundación Salamanca, que impulsó la Capital Europea de la Cultura de 2002.'
    ],
    foto: [
      'img/mon-filmoteca.jpg',
      'Casa de las Viejas. Foto: Emilio J. Rodríguez Posada · CC BY-SA 2.0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/filmoteca-de-castilla-y-leon']]
  },
  {
    id: 'monumenta',
    n: 'Monumenta Salmanticae',
    tipo: 'museo',
    la: 40.96002,
    lo: -5.66842,
    zona: 'univ',
    epoca: 'Abierto en 2010',
    datos: [
      ['Edificio', 'la antigua iglesia de San Millán'],
      ['En el centro', 'una gran maqueta de la ciudad histórica']
    ],
    curiosidades: [
      'Sobre una gran maqueta se proyectan luz, sonido e imágenes que cuentan cómo cambió Salamanca hasta ser Ciudad Patrimonio de la Humanidad.',
      'Tiene pantallas para explorar más de un centenar de monumentos, juegos de escape, realidad virtual y visitas teatralizadas.'
    ],
    foto: [
      'img/mon-monumenta.jpg',
      'Antigua iglesia de San Millán. Foto: Zarateman · CC0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/monumenta-salmanticae']]
  },
  {
    id: 'santa-maria-vega',
    n: 'Monasterio de Santa María de la Vega',
    tipo: 'iglesia',
    la: 40.95795,
    lo: -5.6636,
    zona: 'fontana',
    epoca: 'Desde el siglo XII',
    estilo: 'Románico, renacentista y barroco',
    datos: [
      ['Arquería románica', 'cinco arcos'],
      ['Claustro', 'siglo XVIII, de Andrés García de Quiñones']
    ],
    curiosidades: [
      'De aquí viene la Virgen de la Vega, patrona de Salamanca, que hoy está en la Catedral Vieja.',
      'Tras la riada de 1236 hubo que rehacer el monasterio. Sus restos están hoy dentro de la Fundación Rodríguez Fabrés, cuya granja escuela inauguró Alfonso XIII en 1914.'
    ],
    foto: 'fontana',
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/monasterio-de-la-virgen-de-la-vega']
    ]
  },
  {
    id: 'botanico',
    n: 'Parque Arqueológico del Botánico',
    tipo: 'roca',
    la: 40.9617,
    lo: -5.67006,
    zona: 'univ',
    epoca: 'Del siglo IV a. C. al Siglo de Oro',
    datos: [
      ['Restos de', 'Colegio Mayor de Cuenca y convento de San Agustín'],
      ['Antes fue', 'las pistas de atletismo de la Universidad']
    ],
    curiosidades: [
      'Las obras de una biblioteca universitaria sacaron a la luz el Colegio de Cuenca y el convento de San Agustín, donde profesó fray Luis de León.',
      'En las visitas guiadas, unas gafas de realidad virtual enseñan cómo eran esos edificios antes de su destrucción en el siglo XIX.'
    ],
    foto: [
      'img/mon-botanico.jpg',
      'Restos excavados en el Botánico. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/parque-arqueologico-del-botanico']
    ]
  },
  {
    id: 'cerro-sanvicente',
    n: 'Museo del Cerro de San Vicente',
    tipo: 'museo',
    la: 40.96191,
    lo: -5.67323,
    zona: 'sanvicente',
    epoca: 'Exposición de 2025 · edificio de 2001',
    datos: [
      ['Debajo', 'un poblado de la primera Edad del Hierro'],
      ['Sobre', 'el claustro del convento de San Vicente'],
      ['Exposición', '«Salamanca invisible»']
    ],
    curiosidades: [
      'Unas pasarelas dejan ver desde arriba restos de casas del primer poblado de la Edad del Hierro, el origen de la ciudad.',
      'Bodegas, suelos y muros del antiguo convento benedictino forman parte del recorrido.'
    ],
    foto: [
      'img/mon-cerro.jpg',
      'Restos de una casa de la Edad del Hierro en el cerro. Foto: Danisd75 · CC BY-SA 3.0 · Wikimedia Commons'
    ],
    fuente: [['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/museo-del-cerro-de-san-vicente']]
  },
  {
    id: 'ursulas',
    n: 'Convento de las Úrsulas',
    tipo: 'iglesia',
    la: 40.966314,
    lo: -5.667103,
    zona: 'ursulas',
    epoca: 'Fundado hacia 1460–1470 · iglesia de los siglos XV y XVI',
    estilo: 'Gótico',
    datos: [
      ['Nombre oficial', 'Convento de la Anunciación'],
      ['Fundadora', 'Sancha Maldonado'],
      ['Sepulcro de Fonseca', 'Diego de Siloé, 1529']
    ],
    curiosidades: [
      'El nombre engaña: sus monjas eran franciscanas. El convento empezó dedicado a santa Úrsula y una bula de 1480 lo cambió por la Anunciación, pero la ciudad se quedó con el primero.',
      'El arzobispo Alonso de Fonseca, sobrino de la fundadora, lo amplió para enterrarse en él. Diego de Siloé hizo en Granada su sepulcro de mármol blanco, que está delante de la capilla mayor.',
      'Las monjas se marcharon en abril de 2018. El museo volvió a abrir en octubre de 2019, reorganizado por la Fundación Las Edades del Hombre.'
    ],
    foto: [
      'img/mon-ursulas.jpg',
      'Convento de las Úrsulas. Foto: Javier Habladorcito · CC BY 2.0 · Wikimedia Commons'
    ],
    fuente: [
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Convento_de_la_Anunciaci%C3%B3n_(Salamanca)'],
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/convento-de-las-ursulas']
    ]
  },
  {
    id: 'spiritus',
    n: 'Iglesia de Sancti Spiritus',
    tipo: 'iglesia',
    la: 40.965336,
    lo: -5.65916,
    zona: 'sancti',
    epoca: 'Fundada hacia 1190 · iglesia de 1541–1544',
    estilo: 'Gótico tardío y plateresco',
    datos: [
      ['Arquitecto', 'fray Martín de Santiago'],
      ['Esculturas del retablo mayor', 'Antonio de Paz, siglo XVII'],
      ['Monumento nacional', 'desde 1931']
    ],
    curiosidades: [
      'Es lo que queda del convento de las Comendadoras de Santiago. El edificio de al lado acabó de cárcel provincial, desde 1843, y se derribó en los años sesenta para hacer viviendas.',
      'En lo alto de la portada, Santiago cabalga en la batalla de Clavijo entre los escudos de León y de Portugal. El de Portugal está por un error: se creía que la fundadora, María Méndez, era infanta portuguesa.',
      'El antiguo coro bajo es la capilla del Cristo de los Milagros, que sale en procesión el domingo de la Ascensión. Encima tiene un artesonado mudéjar del siglo XVI.'
    ],
    foto: [
      'img/mon-spiritus.jpg',
      'Iglesia de Sancti Spiritus. Foto: Zarateman · Dominio público · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-sancti-spiritus'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_Sancti_Spiritus_(Salamanca)']
    ]
  },
  {
    id: 'san-benito',
    n: 'Iglesia de San Benito',
    tipo: 'iglesia',
    la: 40.963808,
    lo: -5.666131,
    zona: 'centro',
    epoca: 'Fundada en el siglo XII · rehecha desde 1506',
    estilo: 'Gótico',
    datos: [
      ['La mandó rehacer', 'el arzobispo Alonso II de Fonseca'],
      ['Panteón', 'de los Maldonado'],
      ['Portada', 'la Anunciación']
    ],
    curiosidades: [
      'Entre la hojarasca de la portada se esconde un tuno con su instrumento. Lo labró en 1995 Miguel Romero, el mismo cantero del astronauta de la Catedral Nueva.',
      'Dio nombre a uno de los dos bandos de nobles que se enfrentaban en el siglo XV, el de San Benito; el otro era el de Santo Tomé. Una de sus campanas todavía se llama «Los Bandos».',
      'Fonseca pagó la iglesia nueva en el mismo sitio donde lo habían bautizado.',
      'El Calvario del retablo, de hacia 1510, estuvo antes en la capilla de la Universidad. Se atribuye a Gil de Ronza.'
    ],
    foto: ['img/mon-san-benito.jpg', 'Portada de San Benito. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-san-benito'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Benito_(Salamanca)']
    ]
  },
  {
    id: 'san-cristobal',
    n: 'Iglesia de San Cristóbal',
    tipo: 'iglesia',
    la: 40.963926,
    lo: -5.659182,
    zona: 'sancristobal',
    epoca: 'Siglo XII',
    estilo: 'Románico',
    datos: [
      ['Primera noticia', '1128'],
      ['Órdenes', 'Santo Sepulcro y San Juan de Jerusalén'],
      ['Premio Europa Nostra', '2000, por su restauración']
    ],
    curiosidades: [
      'Se levanta sobre la roca, y en la roca se excavaron tumbas con forma humana. Algunas se ven por fuera, junto a la cabecera.',
      'Mira los canecillos, las piezas labradas bajo el alero: en las capillas laterales hay grupos de dos o tres cabezas grotescas apretadas.',
      'Desde 1919 fue el colegio de San José, que cerró hacia 1960. En 1985 se hundió la bóveda de la nave, y entonces empezó la restauración.'
    ],
    foto: [
      'img/mon-san-cristobal.jpg',
      'Iglesia de San Cristóbal. Foto: Zarateman · CC0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-san-cristobal'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Crist%C3%B3bal_(Salamanca)']
    ]
  },
  {
    id: 'barbalos',
    n: 'Iglesia de San Juan de Barbalos',
    tipo: 'iglesia',
    la: 40.967842,
    lo: -5.666217,
    zona: 'sanjuan',
    epoca: 'Siglo XII',
    estilo: 'Románico',
    datos: [
      ['La fundó', 'la Orden de San Juan de Jerusalén'],
      ['Consagrada', 'en 1201, según una inscripción'],
      ['Cristo de la Zarza', 'siglo XII, dos metros de alto']
    ],
    curiosidades: [
      'Cuentan que los caballeros quisieron arrancar una zarza que no había manera de quitar, cavaron una zanja y apareció un crucificado. Es el Cristo de la Zarza, de madera de nogal.',
      'Una inscripción junto a la puerta sur recuerda que aquí predicó san Vicente Ferrer a principios del siglo XV. Su púlpito estuvo al lado hasta principios del XX.',
      'Tuvo «emparedadas»: mujeres que se encerraban en celdas pegadas a la iglesia y vivían de las limosnas que les daban por rezar.'
    ],
    foto: [
      'img/mon-barbalos.jpg',
      'Iglesia de San Juan de Barbalos. Foto: Cruccone · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/monumentos/iglesia-de-san-juan-bautista-de-barbalos'
      ],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Juan_de_Barbalos_(Salamanca)']
    ]
  },
  {
    id: 'santiago',
    n: 'Iglesia de Santiago del Arrabal',
    tipo: 'iglesia',
    la: 40.958811,
    lo: -5.668291,
    zona: 'tenerias',
    epoca: 'Fundada en el siglo XII · rehecha en 1951–1965',
    estilo: 'Neomudéjar',
    datos: [
      ['La fundaron', 'los mozárabes'],
      ['Arquitecto de la obra', 'Anselmo Arenillas'],
      ['Material', 'ladrillo']
    ],
    curiosidades: [
      'Parece medieval, pero casi todo es del siglo XX. Iba a ser una restauración y acabó en iglesia nueva: se quitó la torre, se rehicieron ábsides y muros, y se añadió un cimborrio que nunca había tenido.',
      'Hasta 1772 solo la Catedral y ella conservaron el derecho de asilo.',
      'Hasta el siglo XIX, el Ayuntamiento venía a caballo la víspera y el día de Santiago para honrar al santo.',
      'Era la parroquia de curtidores, pescadores y lavanderas. El barrio que la rodeaba desapareció en los años setenta y la dejó sola.'
    ],
    foto: [
      'img/mon-santiago.jpg',
      'Ábsides de Santiago del Arrabal. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-santiago'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_Santiago_del_Arrabal_(Salamanca)']
    ]
  },
  {
    id: 'cantuariense',
    n: 'Iglesia de Santo Tomás Cantuariense',
    tipo: 'iglesia',
    la: 40.960177,
    lo: -5.660229,
    zona: 'santotomas',
    epoca: 'Fundada en 1175',
    estilo: 'Románico',
    datos: [
      ['Dedicada a', 'Tomás Becket, arzobispo de Canterbury'],
      ['Cabecera', 'tres ábsides'],
      ['Culto', 'anglicano, desde 2023']
    ],
    curiosidades: [
      '«Cantuariense» quiere decir «de Canterbury». A Becket lo mataron en 1170 en su propia catedral, y cinco años después ya tenía iglesia aquí: se la considera la primera fuera de Inglaterra.',
      'El dramaturgo salmantino Lucas Fernández fue su cura desde 1514, el mismo año en que imprimió sus Farsas y églogas.',
      'Dentro, en un capitel del crucero, luchan dos jinetes: se lee como la guerra entre cristianos y musulmanes.',
      'La plazuela de al lado, el Corralillo de Santo Tomás, es la única que conserva el nombre de los «corrales» que rodeaban las parroquias medievales.'
    ],
    foto: [
      'img/mon-cantuariense.jpg',
      'Torre de Santo Tomás Cantuariense. Foto: Sergio R. Valdunciel · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-santo-tomas-cantuariense'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_Santo_Tom%C3%A1s_Cantuariense_(Salamanca)']
    ]
  },
  {
    id: 'san-julian',
    n: 'Iglesia de San Julián y Santa Basilisa',
    tipo: 'iglesia',
    la: 40.964842,
    lo: -5.662052,
    zona: 'centro',
    epoca: 'Fundada en 1107 · reformada en los siglos XVI a XVIII',
    estilo: 'Románico y barroco',
    datos: [
      ['De la obra románica', 'la portada norte y la base de la torre'],
      ['Nazareno', 'José de Larra, 1716'],
      ['Aquí está enterrado', 'Ramos del Manzano, preceptor de Carlos II']
    ],
    curiosidades: [
      'En 1740 un predicador se dio cuenta de que en la iglesia no había imágenes de sus titulares. El san Julián que se veneraba era otro, el Hospitalario, a caballo y con una cierva.',
      'Aquel año también se examinaron las reliquias, que habían perdido sus papeles. Un catedrático de Medicina dictaminó que el cúbito era de san Julián y el radio, de santa Basilisa.',
      'En el muro que da a la plaza de Sexmeros, una lápida de pizarra señala el antiguo osario: «Los que dan consejos ciertos a los vivos son los muertos».'
    ],
    foto: [
      'img/mon-san-julian.jpg',
      'Torre de San Julián. Foto: Alberto Sánchez García · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/monumentos/iglesia-de-san-julian-y-santa-basilisa'
      ],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Juli%C3%A1n_y_Santa_Basilisa_(Salamanca)']
    ]
  },
  {
    id: 'san-sebastian',
    n: 'Iglesia de San Sebastián',
    tipo: 'iglesia',
    la: 40.961732,
    lo: -5.665732,
    zona: 'univ',
    epoca: '1730–1739',
    estilo: 'Barroco',
    datos: [
      ['Arquitecto', 'Alberto de Churriguera'],
      ['Santos de las portadas', 'José de Larra'],
      ['Era la capilla', 'del Colegio de Anaya']
    ],
    curiosidades: [
      'Cerró al culto en 1840. Con el colegio convertido en Gobierno Civil, sirvió de archivo y de almacén de tabaco, y no volvió a ser parroquia hasta 1909.',
      'Tenía una espadaña barroca que se arruinó en 1853; el frontón triangular de la fachada ocupa su lugar.',
      'El terremoto de Lisboa de 1755 le causó daños que todavía se notan.',
      'La portada lateral estuvo tapada por un muro hasta su última restauración. La preside san Juan de Sahagún, patrono de la ciudad y antiguo colegial de la casa.'
    ],
    foto: [
      'img/mon-san-sebastian.jpg',
      'Iglesia de San Sebastián. Foto: Cruccone · CC BY 3.0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/iglesia-de-san-sebastian'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Sebasti%C3%A1n_(Salamanca)']
    ]
  },
  {
    id: 'san-pablo',
    n: 'Iglesia de San Pablo',
    tipo: 'iglesia',
    la: 40.961899,
    lo: -5.663438,
    zona: 'sanesteban',
    epoca: 'Consagrada en 1667',
    estilo: 'Barroco',
    datos: [
      ['Primer nombre', 'Santísima Trinidad'],
      ['Era de', 'los trinitarios descalzos'],
      ['Se llama San Pablo', 'desde 1840']
    ],
    curiosidades: [
      'Heredó el nombre de otra: en 1840 se mudó aquí la parroquia de San Pablo, porque su iglesia estaba en ruinas. Aquellas ruinas son las de San Polo. En la fachada sigue el relieve de la Trinidad, su primera titular.',
      'Del convento solo queda la fachada. Fue cuartel de la Guardia Civil y ahora son los juzgados.',
      'Dentro está Jesús Rescatado, imagen de una de las hermandades históricas de la Semana Santa salmantina.'
    ],
    foto: ['img/mon-san-pablo.jpg', 'Iglesia de San Pablo. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_de_San_Pablo_(Salamanca)']]
  },
  {
    id: 'arrabal',
    n: 'Iglesia Nueva del Arrabal',
    tipo: 'iglesia',
    la: 40.955047,
    lo: -5.668883,
    zona: 'arrabal',
    epoca: '1952',
    estilo: 'Historicista, a la manera de El Escorial',
    datos: [
      ['Arquitecto', 'Genaro de No'],
      ['Material', 'piedra de Villamayor'],
      ['Hoy', 'sin culto y cerrada al público']
    ],
    curiosidades: [
      'Dio servicio poco más de medio siglo. En 2006 dejó de ser iglesia: estaba muy deteriorada y las carreteras la habían separado de sus barrios, así que el culto volvió a la vieja.',
      'El gran mural del ábside es de Genaro de No Soler, hijo del arquitecto.',
      'El Jueves Santo sale de aquí la Hermandad del Amor y de la Paz, que nació en esta iglesia en 1971, con la ciudad vieja de fondo.',
      'En la isleta de enfrente quedaron hasta 2012 los olmos secos que Agustín Ibarrola pintó en los años noventa. Los recuerda una placa de bronce.'
    ],
    foto: [
      'img/mon-arrabal.jpg',
      'Iglesia Nueva del Arrabal. Foto: MiguelAlanCS · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/monumentos/iglesia-nueva-de-la-santisima-trinidad-del-arrabal'
      ],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Iglesia_Nueva_del_Arrabal_(Salamanca)']
    ]
  },
  {
    id: 'escuelas-menores',
    n: 'Escuelas Menores',
    tipo: 'universidad',
    la: 40.961404,
    lo: -5.668203,
    zona: 'univ',
    epoca: 'Siglos XV y XVI · acabadas en 1533',
    estilo: 'Plateresco',
    datos: [
      ['Se estudiaba', 'el bachiller'],
      ['Patio', 'de arcos mixtilíneos'],
      ['Dentro', 'el Cielo de Salamanca']
    ],
    curiosidades: [
      'Eran la antesala de la Universidad: aquí se aprendía gramática o lógica, y solo con el título de bachiller se pasaba a las Escuelas Mayores, en la misma plaza.',
      'El Cielo de Salamanca no se pintó para este sitio. Estaba en la bóveda de la antigua biblioteca de la Universidad, oculto durante siglos, y se trasladó aquí a mediados del siglo XX.',
      'En los medallones de la portada se cree ver a Cristo, a Hércules y a Teseo. Más arriba está el escudo de Carlos V.',
      'El patio ha acogido Los burgueses de Calais de Rodin, en 2002, y una muestra de Miquel Barceló, en 2018.'
    ],
    foto: [
      'img/mon-escuelas-menores.jpg',
      'Patio de las Escuelas Menores. Foto: José Luis Filpo Cabana · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/monumentos/patio-de-escuelas-menores-de-la-universidad-de-salamanca'
      ],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Escuelas_Menores_(Salamanca)']
    ]
  },
  {
    id: 'hospital-estudio',
    n: 'Hospital del Estudio',
    tipo: 'universidad',
    la: 40.961435,
    lo: -5.667688,
    zona: 'univ',
    epoca: 'Fundado en 1413 · ampliado en 1483–1492',
    estilo: 'Gótico tardío',
    datos: [
      ['Para', 'estudiantes sin recursos'],
      ['Funcionó', 'hasta 1810'],
      ['Hoy', 'rectorado de la Universidad']
    ],
    curiosidades: [
      'Más que un hospital era un albergue: daba cama y cuidados a los estudiantes pobres. Una de las condiciones para entrar era no tener ninguna enfermedad contagiosa.',
      'A los escudos de los Reyes Católicos de la portada les falta la granada, que se añadió después: cuando se labraron aún no habían conquistado Granada.',
      'La portada era de colores. Al analizarla aparecieron restos de pintura azul y ocre.',
      'En 1505 se alojó aquí Juan de Flandes, pintor de la reina Isabel, para hacer el retablo de la capilla de las Escuelas Mayores.'
    ],
    foto: [
      'img/mon-hospital-estudio.jpg',
      'Portada del Hospital del Estudio. Foto: José Luis Filpo Cabana · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Hospital_del_Estudio_(Salamanca)']]
  },
  {
    id: 'orellana',
    n: 'Palacio de Orellana',
    tipo: 'palacio',
    la: 40.962183,
    lo: -5.664448,
    zona: 'univ',
    epoca: 'Hacia 1576 · ampliado en 1856',
    estilo: 'Renacentista',
    datos: [
      ['Lo mandó hacer', 'Francisco Pereira de Anaya'],
      ['Monumento', 'desde el año 2000'],
      ['Hoy', 'propiedad privada, no se visita']
    ],
    curiosidades: [
      'Seguramente es el último palacio renacentista que se levantó en la ciudad. Recuerda al de Monterrey, pero sin su decoración: solo lleva tres escudos.',
      'La torre de la iglesia de San Adrián estaba pegada a él, y la calle pasaba por debajo de su arco. Cuando la derribaron, el palacio creció en 1856 copiando la fachada original.',
      'Fíjate en los balcones del segundo piso: se alternan los frontones rectos y los curvos.',
      'Durante la Guerra Civil tuvo aquí su despacho Wilhelm Faupel, embajador de Hitler ante Franco.'
    ],
    foto: [
      'img/mon-orellana.jpg',
      'Palacio de Orellana. Foto: Pipaina · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/palacio-de-orellana'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_de_Orellana']
    ]
  },
  {
    id: 'torre-anaya',
    n: 'Torre de los Anaya',
    tipo: 'torre',
    la: 40.961959,
    lo: -5.664561,
    zona: 'univ',
    epoca: 'Siglo XV · reformada en el XX',
    estilo: 'Casa fuerte medieval',
    datos: [
      ['Linaje', 'los Anaya, como el palacio de Orellana'],
      ['Del Ayuntamiento', 'desde 1985'],
      ['Hoy', 'sala de exposiciones, gratis']
    ],
    curiosidades: [
      'Mucha gente la llama Torre de Abrantes, pero es un error: el palacio de los duques de Abrantes estaba al otro lado de la calle.',
      'En los años setenta le añadieron una planta de cristal con cornisa de hormigón. Gustó tan poco que hubo que cambiarla por piedra arenisca como la de abajo.',
      'La galería que da a la calle San Pablo es nueva: se construyó en la reforma de 1987 a 1992. De la casa antigua quedan la torre, el patio y varios techos de madera.'
    ],
    foto: [
      'img/mon-torre-anaya.jpg',
      'Torre de los Anaya. Foto: Roman Santos · CC BY 2.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Turismo de Salamanca',
        'https://salamanca.es/que-ver/monumentos/sala-de-exposiciones-de-la-torre-de-los-anaya'
      ],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Torre_de_los_Anaya']
    ]
  },
  {
    id: 'episcopal',
    n: 'Palacio Episcopal',
    tipo: 'palacio',
    la: 40.96064,
    lo: -5.667364,
    zona: 'univ',
    epoca: '1887–1889',
    estilo: 'Clasicista',
    datos: [
      ['Arquitecto', 'José Secall'],
      ['Casa de los obispos', 'hasta 1964'],
      ['Hoy', 'Museo Diocesano (desde 2023)']
    ],
    curiosidades: [
      'Entre 1936 y 1937 fue la residencia y el cuartel general de Franco: se lo cedió el obispo Pla y Deniel. En el jardín se construyó un búnker.',
      'Sustituye al palacio de los obispos de siempre, que venía del siglo XIV y amenazaba ruina: lo derribaron en 1887.',
      'Fue también Museo de Historia de la Ciudad. El de ahora tiene obras de Fernando Gallego y Berruguete, y unas gafas de realidad virtual para sobrevolar la Catedral.',
      'La estatua del padre Cámara, el obispo que lo mandó construir, es de Aniceto Marinas y antes estaba en la plaza de Anaya.'
    ],
    foto: ['img/mon-episcopal.jpg', 'Palacio Episcopal. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/museo/palacio-episcopal'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_Episcopal_de_Salamanca']
    ]
  },
  {
    id: 'arias-corvelle',
    n: 'Palacio de Arias Corvelle',
    tipo: 'palacio',
    la: 40.967601,
    lo: -5.662896,
    zona: 'sanjuan',
    epoca: '1470 · muy reformado después',
    estilo: 'Gótico y renacentista',
    datos: [
      ['Fachada', 'esgrafiada'],
      ['Patio', 'dos plantas, con medallones'],
      ['Hoy', 'Centro Cultural Hispano-Japonés']
    ],
    curiosidades: [
      'Este palacio y el de San Boal, a su lado, eran uno solo. Se dividieron definitivamente en 1906, cuando el marqués de Almarza vendió una parte para la Escuela de San Eloy.',
      'Antes de llenarse de cultura japonesa fue Escuela de Comercio y facultad de Empresariales. El centro, de la Universidad, abrió en 1999.',
      'Ha tenido un nombre por cada dueño: Arias Corvelle, marqués de Almarza, marqués de Cerralbo y San Boal, por la plaza.'
    ],
    foto: [
      'img/mon-arias-corvelle.jpg',
      'Fachada del palacio de Arias Corvelle. Foto: Zarateman · CC0 · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/palacio-de-san-boal'],
      ['Wikipedia', 'https://es.wikipedia.org/wiki/Palacio_de_Arias_Corvelle_(Salamanca)']
    ]
  },
  {
    id: 'figueroa',
    n: 'Palacio de Figueroa (Casino)',
    tipo: 'palacio',
    la: 40.965982,
    lo: -5.664203,
    zona: 'centro',
    epoca: 'Mediados del siglo XVI · reformado en 1920 y 1948',
    estilo: 'Renacentista',
    datos: [
      ['Lo mandó hacer', 'Juan Rodríguez de Figueroa'],
      ['Dos fachadas', 'calles Zamora y Concejo'],
      ['Del Casino', 'desde 1919']
    ],
    curiosidades: [
      'Unamuno fue socio y presidente del Casino. La tarde del 12 de octubre de 1936, tras enfrentarse a Millán Astray en la Universidad, vino a su tertulia y lo abuchearon. Su hijo quiso sacarlo por la puerta más cercana y él contestó: «Tu padre nunca salió por la Puerta de los Carros».',
      'Del palacio original quedan las dos portadas y alguna ventana. En 1948 se le añadió un piso y se derribó el torreón que miraba a la plaza de la Libertad.',
      'En el centro de la cubierta de cristal del patio está el escudo de la ciudad. Se puede entrar a la cafetería por la calle Concejo.'
    ],
    foto: [
      'img/mon-figueroa.jpg',
      'Palacio de Figueroa. Foto: Chus.box · CC BY-SA 3.0 es · Wikimedia Commons'
    ],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/palacio-de-rodriguez-de-figueroa']
    ]
  },
  {
    id: 'maria-la-brava',
    n: 'Casa de Doña María la Brava',
    tipo: 'palacio',
    la: 40.966766,
    lo: -5.665081,
    zona: 'centro',
    epoca: 'Hacia 1485',
    estilo: 'Gótico',
    datos: [
      ['Del siglo XV queda', 'la fachada'],
      ['Escudos', 'Enríquez de Sevilla, Monroy y Maldonado'],
      ['Monumento', 'desde 1983']
    ],
    curiosidades: [
      'Doña María no vivió entre estas paredes: la casa la levantaron sus descendientes en el solar de la suya. El escudo de la izquierda sí lleva sus armas, las de los Monroy.',
      'Las bolas de piedra que la recorren eran un adorno muy de moda en tiempos de Isabel la Católica. El balcón se abrió más tarde.',
      'En el siglo XX fue liceo escolar y sede del Centro Farmacéutico Salmantino.',
      'La historia de su venganza está en «Salamanca de noche»: se lee entera cuando se pone el sol.'
    ],
    foto: [
      'img/mon-maria-la-brava.jpg',
      'Casa de Doña María la Brava. Foto: Tamorlan · CC BY 3.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Casa_de_do%C3%B1a_Mar%C3%ADa_la_Brava']]
  },
  {
    id: 'banco-espana',
    n: 'Antiguo Banco de España',
    tipo: 'palacio',
    la: 40.966946,
    lo: -5.66376,
    zona: 'centro',
    epoca: '1936–1940',
    estilo: 'Historicista, con aire del Renacimiento',
    datos: [
      ['Arquitecto', 'Romualdo de Madariaga'],
      ['De la Universidad', 'desde 2016'],
      ['Hoy', 'Centro Internacional del Español']
    ],
    curiosidades: [
      'Las cámaras acorazadas siguen en el semisótano. Donde se guardaban las pesetas se hacen exposiciones, lecturas dramatizadas y microteatro.',
      'Se construyó en plena Guerra Civil y tardó cuatro años.',
      'Tras el cierre del banco pasó casi dos décadas vacío, hasta que la Universidad lo estrenó en octubre de 2022. Se conservaron rejas y puertas blindadas.'
    ],
    foto: ['img/mon-banco-espana.jpg', 'Antiguo Banco de España. Foto: Zarateman · CC0 · Wikimedia Commons'],
    fuente: [
      [
        'Diario de Castilla y León',
        'https://www.diariodecastillayleon.es/castilla-y-leon/221016/8839/camara-acorazada-antiguo-banco-espana-salamanca-alberga-investigacion-espanol.html'
      ],
      [
        'Ministerio de Hacienda',
        'https://www.hacienda.gob.es/Documentacion/Publico/GabineteMinistro/Notas%20Prensa/2016/SUBSECRETAR%C3%8DA/17-05-16%20Nota%20Prensa%20Cesi%C3%B3n%20BE%20Salamanca.pdf'
      ]
    ]
  },
  {
    id: 'congresos',
    n: 'Palacio de Congresos',
    tipo: 'auditorio',
    la: 40.962662,
    lo: -5.66965,
    zona: 'univ',
    epoca: '1988–1992',
    estilo: 'Contemporáneo',
    datos: [
      ['Arquitecto', 'Juan Navarro Baldeweg'],
      ['Sala menor', '400 personas'],
      ['Sala exterior', '430 m²']
    ],
    curiosidades: [
      'Lo mejor está dentro: la Sala Mayor tiene una cúpula suspendida, que descarga su peso en lo alto de los arcos que la llevan.',
      'Se levantó donde estuvo el antiguo «barrio chino», en el que empezó a cantar de niño Rafael Farina. Su estatua está junto al edificio.'
    ],
    foto: [
      'img/mon-congresos.jpg',
      'Palacio de Congresos. Foto: Atletico11 · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Wikipedia',
        'https://es.wikipedia.org/wiki/Palacio_de_Congresos_y_Exposiciones_de_Castilla_y_Le%C3%B3n_(Salamanca)'
      ]
    ]
  },
  {
    id: 'liceo',
    n: 'Teatro Liceo',
    tipo: 'teatro',
    la: 40.96609,
    lo: -5.662316,
    zona: 'centro',
    epoca: '1862 · reabierto en 2002',
    datos: [
      ['Lo levantó', 'la sociedad Liceo de la Unión'],
      ['Del Ayuntamiento', 'desde 1997'],
      ['Reapertura', 'con la reina Sofía, tras ocho años cerrado']
    ],
    curiosidades: [
      'Está encima de un convento. Bajo el escenario siguen los restos del claustro de San Antonio el Real, de franciscanos, del siglo XVIII. La otra parte de las ruinas está dentro de la tienda Zara.',
      'Dicen que, si un día se llena del todo, ocurrirá una desgracia. Por eso, cuentan, siempre quedan butacas sin vender.',
      'La pintura del techo es de un profesor de Bellas Artes de la Universidad de Salamanca.'
    ],
    foto: ['img/mon-liceo.jpg', 'Teatro Liceo. Foto: MiguelAlanCS · CC BY-SA 4.0 · Wikimedia Commons'],
    fuente: [
      ['Turismo de Salamanca', 'https://salamanca.es/que-ver/monumentos/teatro-liceo'],
      [
        'Turismo de Castilla y León',
        'https://www.turismocastillayleon.com/es/patrimonio-cultura/restos-convento-san-antonio-real'
      ]
    ]
  },
  {
    id: 'estacion-tren',
    n: 'Estación de tren',
    tipo: 'estacion',
    la: 40.97138,
    lo: -5.64863,
    zona: 'estacion',
    epoca: 'El tren llegó en 1877 · edificio de 2002',
    datos: [
      ['Arquitectos', 'Antonio Fernández Alba y Óscar Palazón'],
      ['Andenes', '3, con 5 vías para viajeros'],
      ['Dentro', 'el centro comercial Vialia']
    ],
    curiosidades: [
      'El tren llegó a Salamanca el 26 de agosto de 1877; Alfonso XII lo inauguró el 1 de septiembre. En 1886 se abrió la segunda línea, hacia Portugal por Fuentes de Oñoro.',
      'La estación de hoy, de 2002, sustituyó a otra de cristal inaugurada en 1973 y derribada en 1999.'
    ],
    foto: [
      'img/mon-estaciontren.jpg',
      'Estación de tren de Salamanca. Foto: Mentxuwiki · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Estaci%C3%B3n_de_Salamanca']]
  },
  {
    id: 'estacion-autobuses',
    n: 'Estación de autobuses',
    tipo: 'autobus',
    la: 40.97,
    lo: -5.67555,
    zona: 'sanbernardo',
    epoca: 'Desde 1975',
    datos: [
      ['Dirección', 'Avenida de Filiberto Villalobos, 71'],
      ['Paraje', 'El Calvario']
    ],
    curiosidades: [
      'En diciembre de 1975 el Ministerio de Obras Públicas dio su explotación por 75 años al Sindicato Provincial de Transportes de Salamanca, en el paraje de El Calvario.',
      'Se construyó sobre el antiguo estadio de La Unión.'
    ],
    foto: [
      'img/mon-estacionbus.jpg',
      'Estación de autobuses, en San Bernardo. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      ['BOE, 15 de diciembre de 1975', 'https://boe.es/boe/dias/1975/12/15/pdfs/A26028-26030.pdf'],
      [
        'Universidad de Salamanca (INICO): cincuenta años de la estación',
        'https://sid-inico.usal.es/noticias/de-construirse-sobre-el-estadio-de-la-union-a-ser-objeto-de-una-importante-reforma-cincuenta-anos-de-la-estacion-de-autobuses-de-salamanca/'
      ]
    ]
  },
  {
    id: 'cines-van-dyck',
    n: 'Cines Van Dyck',
    tipo: 'cine',
    la: 40.97312,
    lo: -5.66263,
    zona: 'salesas',
    epoca: 'Desde comienzos de los años ochenta',
    datos: [
      ['Dirección', 'Paseo de Torres Villarroel, 40 y 45'],
      ['Programación', 'también en versión original']
    ],
    curiosidades: [
      'Nacieron a comienzos de los ochenta, cuando iban cerrando los grandes cines del centro: el España hacia 1985 y el Gran Vía entre 1986 y 1988.',
      'El más grande de aquellos, el Coliseum, abrió en 1933 con 1.500 butacas.'
    ],
    fuente: [
      [
        'Tribuna de Salamanca, 30/9/2026',
        'https://www.tribunasalamanca.com/noticias/460676/de-los-grandes-cines-del-centro-a-los-multicines-medio-siglo-de-peliculas-en-salamanca'
      ]
    ]
  },
  {
    id: 'el-tormes',
    n: 'Centro Comercial El Tormes',
    tipo: 'comercial',
    la: 40.95029,
    lo: -5.64934,
    zona: 'santamarta',
    epoca: 'Inaugurado en 2000',
    datos: [
      ['Superficie', 'unos 60.000 m²'],
      ['Tiendas', 'unas 70'],
      ['Municipio', 'Santa Marta de Tormes']
    ],
    curiosidades: [
      'Sus cines abrieron también en 2000. Los gestionó Van Dyck durante 26 años y, desde el 1 de octubre de 2026, Ocine; siguen abiertos.',
      'En 2019 lo compró el fondo estadounidense LaSalle por unos 65 millones de euros.'
    ],
    foto: [
      'img/mon-eltormes.jpg',
      'Centro Comercial El Tormes. Foto: Centro Comercial El Tormes · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [
      [
        'Brainsre.news, 24/6/2026',
        'https://brainsre.news/fondo-santander-adquisicion-centro-comercial-tormes/'
      ],
      [
        'Tribuna de Salamanca, 30/9/2026',
        'https://www.tribunasalamanca.com/noticias/460676/de-los-grandes-cines-del-centro-a-los-multicines-medio-siglo-de-peliculas-en-salamanca'
      ]
    ]
  },
  {
    id: 'cementerio',
    n: 'Cementerio de San Carlos Borromeo',
    tipo: 'cementerio',
    la: 40.97322,
    lo: -5.68498,
    zona: 'pizarrales',
    epoca: 'Desde 1832',
    datos: [
      ['Trazado', 'Tomás Francisco Cafranga'],
      ['Ampliaciones', 'José Secall (desde 1867) y José Yarnoz (años veinte)']
    ],
    curiosidades: [
      'Se abrió en 1832 en la antigua huerta de Villasandín; los primeros entierros fueron en mayo.',
      'Aquí están enterrados Miguel de Unamuno y Rafael Farina, entre otros salmantinos.',
      'Uno de sus panteones es el de Teresa de Zúñiga, «la Corneja», famosa por su pleito con el Ayuntamiento por la casa que le derribaron para abrir la Rúa Mayor.'
    ],
    foto: [
      'img/mon-cementerio.jpg',
      'Cementerio de San Carlos Borromeo. Foto: Daniel Di Palma · CC BY-SA 4.0 · Wikimedia Commons'
    ],
    fuente: [['Wikipedia', 'https://es.wikipedia.org/wiki/Cementerio_de_San_Carlos_Borromeo_(Salamanca)']]
  }
];
