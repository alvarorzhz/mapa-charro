// Contenido de las fichas: curiosidades, leyendas, fotos y dónde comer
// Todo el contenido lleva fuente verificable (ver «Sobre los datos» en index.html). Las claves son ids de zona.

// Curiosidades: { idZona: [párrafo, ...] }. Si una zona no tiene, la ficha muestra su frase corta.
export const CURIOSIDADES = {
  centro: [
    'La Plaza Mayor es barroca, obra de los Churriguera: se levantó entre 1729 y 1756. No es un cuadrado perfecto, porque sus cuatro lados miden distinto.',
    'Cada 25 de julio se coloca en lo alto la Mariseca, un toro de lata que anuncia las corridas de las ferias.',
    'La Torre del Clavero, del siglo XV, mide unos 28 metros. El clavero era quien guardaba las llaves y los archivos de la Orden de Alcántara.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/seis-curiosidades-de-la-plaza-mayor-que-no-conocias-MF10731278
    'La Plaza Mayor tuvo árboles y jardines: las primeras acacias se plantaron en 1870, y en la primavera de 1954 se quitó todo para poner las losas de granito de hoy. Los coches no salieron de ella hasta 1972.',
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/plaza-mayor-salamanca-cuadrada-nueve-curiosidades-sabias-20230416170502-nt.html
    'A la Plaza Mayor se asoman 477 balcones. En el lado de Petrineros forman una línea seguida, porque los dueños quisieron ampliarlos para alquilarlos en los espectáculos; enfrente van de uno en uno.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/seis-curiosidades-de-la-plaza-mayor-que-no-conocias-MF10731278
    'La Plaza Mayor fue también plaza de toros, incluso antes de estar terminada. La última corrida fue de noche, el 13 de junio de 1992.',
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/plaza-mayor-salamanca-cuadrada-nueve-curiosidades-sabias-20230416170502-nt.html
    'Las cuatro campanas del Ayuntamiento tienen nombre: Romana, Satinay, Bentula y Esquilonada. Llegaron con la espadaña, unos cien años después de acabarse la plaza.',
    // Fuente: https://www.eldiario.es/castilla-y-leon/provincias/salamanca/plaza-mayor-salamanca-luce-nuevo-medallon-homenaje-alfonso-ix-leon_1_10430690.html
    'Alfonso IX, el rey que fundó la Universidad, no tuvo su medallón en la Plaza Mayor hasta el 4 de agosto de 2023. Óscar Alvariño lo talló allí mismo, subido a un andamio durante tres meses.',
    // Fuente: https://salamanca.es/que-ver/monumentos/teatro-liceo
    'Al rehabilitar el Teatro Liceo, que es de 1862, aparecieron restos del claustro del convento de San Antonio el Real. Siguen allí, bajo el escenario.'
  ],
  univ: [
    'La Universidad la fundó Alfonso IX de León en 1218. Su fachada esconde una rana sobre una calavera: dicen que da suerte a quien la encuentra.',
    'En la Catedral Nueva, durante la restauración de 1992, un cantero talló un astronauta en la Puerta de Ramos.',
    'Cada 31 de octubre el Mariquelo sube con su gaita a la torre de la Catedral para dar gracias porque el terremoto de Lisboa de 1755 no la derribó.',
    'La Casa de las Conchas lleva más de 300 conchas en su fachada, y sus sótanos sirvieron de cárcel para estudiantes castigados.'
  ],
  sanvicente: [
    // Fuente: https://es.wikipedia.org/wiki/Parque_Arqueol%C3%B3gico_del_Cerro_de_San_Vicente_(Salamanca)
    'Es la cuna de la ciudad: aquí nació en el siglo VII antes de Cristo el primer poblado estable. Hacia el siglo IV casi todos se mudaron al teso de las Catedrales, donde levantaron el castro de Salmantica.',
    // Fuente: https://es.wikipedia.org/wiki/Parque_Arqueol%C3%B3gico_del_Cerro_de_San_Vicente_(Salamanca)
    'En las excavaciones de 2021 apareció un amuleto de la diosa egipcia Hathor, junto a otras piezas egipcias y fenicias: ya llegaban aquí cosas del otro lado del Mediterráneo.',
    // Fuente: https://salamanca.es/en/see/monuments/laderas-del-cerro-de-san-vicente
    'Sobre las ruinas del monasterio surgió a finales del siglo XIX el barrio de Los Milagros. En 1949, al hacer el Colegio Mayor de Guadalupe, aparecieron los primeros restos de la Edad del Hierro.',
    // Fuente: https://salamanca.es/en/see/monuments/laderas-del-cerro-de-san-vicente
    'Sus laderas fueron huerta hasta los años ochenta. Desde 2022 son un parque botánico con almendros, membrillos, huertos urbanos y una noria con su alberca.',
    // Fuente: https://es.wikipedia.org/wiki/Parque_Arqueol%C3%B3gico_del_Cerro_de_San_Vicente_(Salamanca)
    'Debe su nombre al monasterio benedictino de San Vicente, la primera fundación monástica de la ciudad. Los franceses lo hicieron fortín en 1809 y quedó destruido en el sitio de 1812.',
    'Aquí están el Colegio del Arzobispo Fonseca, del siglo XVI, y el Palacio de Congresos de 1992, levantado donde estuvo el antiguo «barrio chino». Junto a él hay una estatua del cantaor Rafael Farina, de Agustín Casillas.'
  ],
  sancti: [
    'Fue parroquia desde 1190 y convento desde 1268, fundado por Martín Alfonso, hijo de Alfonso IX, y su esposa María Méndez; los dos están enterrados dentro.',
    'Lo llevaban las comendadoras de la Orden de Santiago, que acogían a las mujeres de los caballeros salmantinos mientras ellos estaban en la guerra.',
    'Guarda el Cristo de los Milagros, del siglo XIV, y un artesonado mudéjar en el coro.',
    // Fuente: https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-sancti-spiritus
    'En la portada plateresca hay dos medallones con bustos de un hombre y una mujer, seguramente los fundadores, con sus escudos a los lados.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_Sancti_Spiritus_(Salamanca)
    'La portada la labró Martín de Santiago con Pedro de Ibarra, y casi todas las figuras del retablo mayor, del siglo XVII, son de Antonio de Paz. La iglesia es monumento nacional desde 1931.',
    // Fuentes: https://es.wikipedia.org/wiki/Iglesia_de_Sancti_Spiritus_(Salamanca) y https://en.wikipedia.org/wiki/Church_of_Sancti_Spiritus
    'Con la desamortización las monjas tuvieron que irse entre 1837 y 1840, y el convento llegó a ser cárcel. En 1965 lo derribaron entero: solo quedó la iglesia, y en el solar se hicieron pisos y se abrió el rondín de Sancti-Spíritus.'
  ],
  sanjuan: [
    'La iglesia de San Juan de Barbalos es de 1150 y la levantaron los caballeros de la Orden del Hospital de San Juan de Jerusalén. «Barbalos» era el pueblo donde la orden tenía sus tierras.',
    'Dentro está el Cristo de la Zarza, del siglo XII: una talla en nogal de unos dos metros.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Juan_de_Barbalos
    'Aunque en el siglo XVIII la reformaron a lo barroco, conserva su ábside románico con tres ventanas y una cornisa con caras, animales y hasta una escena de músicos. Es Bien de Interés Cultural desde 1983.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Marcos_(Salamanca)
    'Por fuera, San Marcos es un círculo de piedra; por dentro esconde tres naves y tres ábsides. Se pensó que la habían redondeado después para defenderse, pero en 1967 se vio que las marcas de los canteros se repiten por toda la obra: nació redonda.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Marcos_(Salamanca)
    'En las obras de 1967 en San Marcos salió de debajo del suelo un Cristo de madera del siglo XIV, roto y sin nariz, pies ni pierna izquierda. Lo restauró Alfonso Albarrán.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Marcos_(Salamanca)
    'San Marcos dejó de ser parroquia en 1887 y tardó 81 años en volver a serlo: fue en 1968.'
  ],
  tenerias: [
    'Su nombre viene de las tenerías, los talleres donde se curtían las pieles junto al río. Antes se le llamó barrio de Santiago.',
    'La iglesia de Santiago, junto al Puente Romano, la fundaron los mozárabes a mediados del siglo XII; era la puerta de entrada de los peregrinos de la Vía de la Plata.',
    'El 26 de enero de 1626 la riada de San Policarpo arrasó la ribera: murieron 142 personas, más de 1.500 viviendas sufrieron daños y se hundieron cuatro arcos del Puente Romano.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/asi-cambio-el-entorno-del-puente-romano-de-salamanca-AD5050552
    'En 1914 el curtidor Félix Herrera compró terrenos municipales para levantar su fábrica. Ese edificio es hoy la Casa-Escuela Santiago Uno de los Escolapios.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/viejo-barrio-ribera-20250628064500-nt.html
    'Las viejas tenerías del paseo de San Gregorio cayeron en la primavera de 1976. Al cerrar las fábricas, muchos vecinos se fueron a Vidal, San Bernardo, San José o La Vega.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/viejo-barrio-ribera-20250628064500-nt.html
    'El derribo del barrio empezó el 17 de febrero de 1978: cayeron 31 viviendas y locales y se borraron calles como Pradillo, Torrente o la plaza de Calatrava. Solo se salvaron las casas pegadas a la muralla.'
  ],
  ursulas: [
    // Fuentes: https://es.wikipedia.org/wiki/Convento_de_las_%C3%9Arsulas_(Salamanca) y https://www.spain.info/es/lugares-interes/convento-las-ursulas/
    'El Convento de la Anunciación, las Úrsulas, lo fundó Sancha Maldonado en el siglo XV y lo amplió su sobrino, el arzobispo Alonso de Fonseca, para enterrarse en él. Enfrente, en la calle Bordadores, está la Casa de las Muertes.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_las_%C3%9Arsulas_(Salamanca)
    'El sepulcro del arzobispo lo talló Diego de Siloé en 1529, en Granada, con mármol de la sierra de los Filabres.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_las_%C3%9Arsulas_(Salamanca)
    'Las monjas se fueron en abril de 2018 y desde entonces cuida el edificio la Fundación Las Edades del Hombre. Su museo, abierto en 1968 en el coro bajo, se renovó en 2019.',
    // Fuente: https://salamanca.es/que-ver/monumentos/convento-de-las-ursulas
    'Su ábside poligonal se alza como un castillo y lo llaman el Torreón de las Úrsulas. Mira sus gárgolas: son animales fantásticos.',
    // Fuente: https://salamanca.es/que-ver/monumentos/convento-de-las-ursulas
    'Las reglas del convento solo dejaban entrar a mujeres de los linajes Fonseca, Acevedo, Ulloa y Maldonado, y nunca llegó a las cincuenta monjas que se esperaban.',
    // Fuente: https://salamancartvaldia.es/noticia/2020-08-08-el-claustro-de-las-ursulas-la-pequena-joya-escondida-del-centro-de-la-ciudad-24538
    'El claustro, de hacia 1790, es obra de García de Quiñones: un cuadrado de 27 metros de lado y dos pisos que aprovecha los antepechos góticos del claustro anterior.'
  ],
  sancristobal: [
    'La iglesia de San Cristóbal es de 1128 y desde 1145 fue de la Orden de San Juan de Jerusalén. En 1919 se convirtió en colegio y cerró en 1960.',
    'Bajo su ábside apareció una necrópolis con tumbas excavadas en la roca, y dentro se guarda el Cristo de los Carboneros, una talla románica.',
    'En el convento de Santa Clara, en febrero de 1973, unos obreros que arreglaban el tejado encontraron un artesonado mudéjar de los siglos XIV y XV, oculto unos 250 años sobre la bóveda barroca. Hoy se visita por pasarelas.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Cristóbal_(Salamanca)
    'En la repoblación de la ciudad, desde 1102, fueron gentes venidas de Toro las que se asentaron aquí y le dieron el nombre de San Cristóbal. En 1901 a la iglesia se le hundió el techo y quedó casi en ruinas hasta las obras de 1918.',
    // Fuente: https://europeanheritageawards-archive.eu/laureates-1978-2022/detail/restoration-of-san-christobal-church-salamanca
    'Cuando empezaron a restaurarla estaba casi en ruinas. Las obras, en tres fases entre 1985 y 1994, las dirigieron los arquitectos salmantinos José Carlos Marcos Berrocal, Ángel León y Pablo Núñez, y ganaron un diploma de los premios Europa Nostra de 1999.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_San_Crist%C3%B3bal_(Salamanca)
    'Tuvo una torre campanario a los pies, sobre la tribuna, pero se derrumbó hace siglos y no se volvió a levantar.',
    // Fuente: https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-san-cristobal
    'Lo mejor está en los capiteles: en uno se entrelazan unos leones y en otros dos crece un follaje de aire bizantino.'
  ],
  sanesteban: [
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)
    'Su retablo mayor lo trazó José Benito de Churriguera en 1692: mide unos 16 metros de ancho y 24 de alto. La madera vino de los pinares de Valsaín y de Soria, más cien troncos que regaló la Casa de Alba desde Piedrahíta.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)
    'En el retablo, el martirio de san Esteban lo pintó Claudio Coello. En el coro está «El triunfo de la Iglesia», de Antonio Palomino.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)
    'El claustro de los Reyes se hizo entre 1533 y 1544, dirigido por fray Martín de Santiago: abajo, dieciséis medallones de profetas; arriba, cuarenta arcos de medio punto.',
    'En 1527 encarcelaron aquí a Ignacio de Loyola, y Colón se alojó con los dominicos mientras buscaba apoyo para su viaje. La fachada del convento es plateresca.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)
    'La escalera de Soto la trazó Rodrigo Gil de Hontañón entre 1553 y 1556 y la pagó fray Domingo de Soto. Unía la iglesia, la sacristía, el coro, la biblioteca y las celdas.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_San_Esteban_(Salamanca)
    'Aquí descansa el Gran Duque de Alba, muerto en Tomar (Portugal) en 1582. Sus restos llegaron en 1619 y desde 1983 están en una capilla con un mausoleo de Chueca Goitia.',
    // Fuente: https://es.wikipedia.org/wiki/Convento_de_las_Dueñas_(Salamanca)
    'Enfrente, el convento de las Dueñas lo fundó en 1419 Juana Rodríguez de Monroy. Su claustro de 1533 tiene forma de pentágono irregular, porque sigue las casas de antes, y capiteles llenos de monstruos de un escultor desconocido.'
  ],
  labradores: [
    'Su nombre viene de las tierras de labranza que había aquí. Desde 1900 fue el primer ensanche de la ciudad; ya en 1858 un plano mostraba un camino llamado Ronda de Labradores.',
    'A la avenida de Portugal la llamaban el «Broadway charro» por sus cines, bares y salas de fiesta, y en carnaval llegaban a juntarse mil disfrazados entre la calle Valencia y la avenida.',
    'El Mercado de San Juan se proyectó en 1939, obra de Luis Gutiérrez Soto y Javier Barroso.',
    // Fuente: https://es.wikipedia.org/wiki/Barrio_del_Oeste
    'La avenida de Portugal fue vía de tren: el ramal norte se terminó en 1896 y se desmontó en 1957. Las calles se quedaron a la altura de la vía, y de ahí vienen sus desniveles.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/asi-surgio-el-ensanche-de-labradores-y-salesas-DC6488454
    'Ya en 1934 los alcaldes de Salamanca y Tejares pidieron sacar de aquí el tren de Portugal. La guerra lo retrasó, y la variante de Tejares no se estrenó hasta el 8 de agosto de 1954.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/asi-surgio-el-ensanche-de-labradores-y-salesas-DC6488454
    'El Mercado de San Juan abrió en 1945 para dar servicio a la zona norte. Tenía 103 puestos dentro, ocho tiendas por fuera, 86 bancas para verduras y vendedores ambulantes, y hasta un bar.',
    // Fuente: https://lacronicadesalamanca.com/241812-un-paseo-por-labradores/
    'A esta zona la llamaban la de los «hotelitos», por sus casas sueltas con jardín. Una de las que siguen en pie es la biblioteca Gabriel y Galán, de 1912 y de estilo ecléctico, obra del arquitecto catalán Joaquín Secall.'
  ],
  salesas: [
    'El nombre viene del monasterio de las Salesas, de la Orden de la Visitación, fundado en 1910; hoy es la parroquia de María Mediadora.',
    'Aquí estuvieron los cuarteles: el de Ingenieros General Arroquia, neoplateresco, de los años veinte, y el de Caballería Julián Sánchez «El Charro», en cuyo lugar está hoy El Corte Inglés.',
    'Los niños jugaban a indios y vaqueros en los solares y fábricas abandonadas que había hasta la plaza de Madrid.',
    // Fuente: https://www.diocesisdesalamanca.com/noticias/una-vida-de-humildad-y-amor-a-dios-en-el-convento-salmantino-de-las-salesas/
    'Las salesas llegaron desde Burgos el 30 de abril de 1910. Hoy son diez monjas: cuatro españolas, cuatro de Burundi, una de Kenia y una de Colombia.',
    // Fuente: https://www.diocesisdesalamanca.com/noticias/fe-y-arte-analiza-la-obra-de-nunez-sole-en-la-parroquia-maria-mediadora/
    'El relieve de la Visitación de la fachada de María Mediadora es del escultor zamorano Núñez Solé, que en 1963 hizo también esculturas y vidrieras para la parroquia.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20240318/barrio-salesas-tierras-indios-vaqueros-cuarteles-salamanca/839916065_0.html
    'El cuartel de Ingenieros es de los años veinte, pero no se llamó General Arroquia hasta unas dos décadas después. Por la avenida de Federico Anaya, la que unía la ciudad vieja con la nueva, había tanta luz que se paseaba de noche.'
  ],
  garridosur: [
    'Nació con las «casas baratas» en hilera que promovieron Manuel Garrido, concejal, y Santiago Bermejo, confitero. En 1916 la prensa ya hablaba de la barriada de Garrido y Bermejo.',
    'La primera piedra de la iglesia de la Virgen de Fátima se puso en 1955 y se inauguró en 1960. En la esquina de Federico Anaya con María Auxiliadora estaba el cine Taramona.',
    // Fuente: https://salamancartvaldia.es/noticia/2023-12-10-garrido-y-bermejo-el-nacimiento-del-barrio-garrido-335932
    'Manuel Garrido, que da nombre al barrio, fue elegido concejal en 1917 por el mismo distrito que Miguel de Unamuno, y con más votos: 318 frente a 205.',
    // Fuente: https://www.lagacetadesalamanca.es/hemeroteca/garrido-pizarrales-vidal-procede-nombre-KTGS258615
    'Manuel Garrido era albañil y Santiago Bermejo, confitero. En 2009 una calle del barrio pasó a llamarse de Garrido y Bermejo, en recuerdo de los dos.',
    // Fuente: https://www.salamancaenelayer.com/2021/12/el-cinema-taramona.html
    'El cine Taramona abrió el 12 de septiembre de 1933 con «Carne de cabaret», una película de Hollywood hablada en español. Tenía unas 700 butacas y se podía convertir en salón de baile. Lo levantó el contratista Juan de Taramona, que vivía en el barrio.',
    // Fuente: https://www.salamancaenelayer.com/2021/12/el-cinema-taramona.html
    'El Taramona cerró en 1982, tras casi 50 años, cuando proyectaba «Emmanuelle». Para entonces era un cine de reestrenos y programas dobles, y en su solar se levantó un bloque de pisos.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211226/garrido-sur-barrio-llego-acoger-demografico-capital/636686383_0.html
    'Aún quedan algunas casas bajas de las de antes, como en las calles El Greco o Cabeza de Vaca. Muchos bajos de los edificios de los sesenta se pensaron para tiendas, pero acabaron siendo garajes.'
  ],
  garridonorte: [
    'Es el barrio con más vecinos de la capital: dicen que quien no gana Garrido no gana el Ayuntamiento.',
    'Nació a finales del siglo XIX, con la llegada del tren. El parque Garrido se inauguró el 7 de diciembre de 1974.',
    'El Multiusos Sánchez Paraíso se construyó para la Capitalidad Cultural Europea de 2002, y la mezquita de la plaza García Lorca ocupa la antigua tienda El Manolo.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211209/garrido-norte-crisol-razas-culturas-ciudad-salamanca/633437537_0.html
    'En la inauguración de la plaza de Barcelona, diseñada por Antonio Fernández Alba, el alcalde barcelonés Pasqual Maragall empezó su discurso con «¡Queridos ciudadanos de Málaga!».',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211209/garrido-norte-crisol-razas-culturas-ciudad-salamanca/633437537_0.html
    'A mediados de los ochenta la mayoría de sus calles seguían sin asfaltar. La «Operación Asfalto» de octubre de 1982 urbanizó 120 calles y asfaltó otras 180 en toda la ciudad.',
    // Fuente: https://salamancartvaldia.es/not/181874/populoso-moderno-barrio-garrido-norte/
    'Su asociación de vecinos, Navega, nació en 1982 y tiene su sede en el antiguo colegio de San Mateo. La fiesta del barrio es el 25 de julio.'
  ],
  estacion: [
    'Nació junto a la estación para las familias del ferrocarril. El tren llegó a Salamanca a finales del siglo XIX y con él creció todo Garrido.',
    // Fuente: https://www.salamancaenelayer.com/2012/09/la-estacion-de-ferrocarril.html
    'La línea de Medina del Campo a Salamanca se inauguró oficialmente el 9 de septiembre de 1877, con el rey Alfonso XII presente.',
    // Fuente: https://www.salamancaenelayer.com/2012/09/la-estacion-de-ferrocarril.html
    'La vieja estación se derribó en 1970 y la nueva se inauguró en 1973. En 2001 se levantó Vialia, que une estación y centro comercial.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/asi-se-transformo-el-paseo-de-la-estacion-vida-e-industria-en-torno-al-tren-CH6382994
    'El paseo de la Estación se llamó también avenida de Canals y del General Mola. A su alrededor hubo fábricas de chocolate, galletas, hielo o gaseosa que repartían sus productos en tren.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/las-tres-versiones-de-la-estacion-del-ferrocarril-de-salamanca-BG6383056
    'La primera estación, de 1877, la proyectó el ingeniero Pelayo Clairac, con un cocherón para cuatro locomotoras. Pronto se quedó pequeña: la prensa la llamó «barracón asqueroso e inmundo».',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/las-tres-versiones-de-la-estacion-del-ferrocarril-de-salamanca-BG6383056
    'Delante de la estación de los años setenta había una plazuela con árboles, bancos y una fuente con una obra de Martín Chirino. La escultura se fue luego a Valladolid y acabó en Madrid.'
  ],
  chinchibarra: [
    'Su nombre, según los historiadores locales, podría venir del vasco. Creció alrededor del depósito de agua, inaugurado en 1945 el día de San Juan de Sahagún.',
    'Se proyectaron hasta doscientos bloques de viviendas, algunos de nueve plantas, pero apenas se levantó una decena de tres alturas.',
    'A finales de los setenta aquí se ponían las ferias, antes de mudarse a La Aldehuela. Hoy tiene el parque Würzburg, la biblioteca Torrente Ballester y el Conservatorio Superior de Música.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/anos-faro-agua-senalo-norte-capital-20251018070000-nt.html
    'El depósito lo diseñó el ingeniero Ildefonso Sánchez del Río, que tomó como modelo el que había hecho en Oviedo. Parece una fortaleza medieval, con ventanas estrechas como saeteras.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/anos-faro-agua-senalo-norte-capital-20251018070000-nt.html
    'Las obras empezaron en 1941 y se sacaron 16.000 metros cúbicos de tierra. Se inauguró con solo la mitad hecha y no se acabó hasta 1951, con 40.000 metros cúbicos de agua.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/anos-faro-agua-senalo-norte-capital-20251018070000-nt.html
    'Según Loren Ruano, en la campa del depósito se jugaron los primeros partidos de fútbol de Salamanca.'
  ],
  glorieta: [
    'La plaza de toros de La Glorieta la impulsaron los comerciantes a finales del siglo XIX, y a su lado estuvo, a comienzos del XX, el primer campo de fútbol de la ciudad.',
    // Fuente: https://es.wikipedia.org/wiki/Plaza_de_toros_de_Salamanca
    'La pagaron 213 familias salmantinas, y por eso se la llamó «la plaza de las 200 familias». Su ruedo mide 54 metros de diámetro.',
    // Fuente: https://www.salamancaenelayer.com/2016/11/la-plaza-de-toros-de-la-glorieta.html
    'Se inauguró el 11 de septiembre de 1893 sin una de sus figuras: cuatro días antes llegó de Murcia un telegrama de Mazzantini, «Guerrita cogido, cornada cuello». El primer toro de su historia, Ranchero, lo mató Mazzantini de una estocada.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/las-tres-plazas-de-toros-que-ha-tenido-salamanca-FK10298836
    'Es la tercera plaza de toros fija de la ciudad, después de la del Campo de San Francisco (1840-1863) y la de los Mínimos (1864-1892). Desde que abrió solo se ha quedado sin toros dos veces: en 1936, por la Guerra Civil, y en septiembre de 2020, por la pandemia.',
    // Fuente: https://es.wikipedia.org/wiki/Plaza_de_toros_de_Salamanca
    'Su ruedo ha visto de todo: en 1960, un rodeo benéfico de militares estadounidenses de la base de Morón, y la llegada de una contrarreloj de la Vuelta a España.',
    // Fuente: https://es.wikipedia.org/wiki/Plaza_de_toros_de_Salamanca
    'Se levantó en poco más de un año: las obras empezaron el 30 de mayo de 1892. Mezcla ladrillo, piedra de Villamayor y hierro en la galería de arriba, y sus palcos tienen adornos de aire árabe.',
    // Fuente: https://es.wikipedia.org/wiki/Plaza_de_toros_de_Salamanca
    'Al abrir cabían unas 10.850 personas: 5.839 en el tendido, 2.722 en las gradas y 2.297 en palcos y andanadas. En 1993, al cumplir cien años, se amplió hasta las 11.800 localidades.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/20190114/julio-robles-recuerdo-dias-oscuros-frios/368464686_0.html
    'Junto a la plaza está la estatua del torero Julio Robles, obra de Salvador Amaya. Cada enero el Ayuntamiento y las peñas taurinas le llevan flores: murió el 14 de enero de 2001, once años después de una grave cogida en Béziers.'
  ],
  alamedilla: [
    // Fuente: https://aytosalamanca.es/documents/d/guest/la-alamedilla-el-primer-parque-moderno-de-salamanca
    'Fue el primer parque moderno de Salamanca: el Ayuntamiento compró el terreno el 26 de noviembre de 1879 y lo inauguró en las ferias de 1883.',
    'El nombre viene de los álamos negrillos que se plantaron en el paseo del Rollo a finales del siglo XVIII. Aún conserva un cedro del Líbano de más de 125 años.',
    'Tiene cinco esculturas de Agustín Casillas, de 1963, como el «Rapto de Europa», y un tren de hormigón de 1961 en la zona infantil.',
    // Fuente: https://aytosalamanca.es/documents/d/guest/la-alamedilla-el-primer-parque-moderno-de-salamanca
    'En las ferias de 1884 acogió una gran exposición de agricultura, ganadería e industria, y se aprovechó para celebrar la llegada del tren a la frontera con Portugal. El jurado premió al Ayuntamiento con una medalla de oro por sus jardines.',
    // Fuente: https://aytosalamanca.es/documents/d/guest/la-alamedilla-el-primer-parque-moderno-de-salamanca
    'En las ferias de 1889 hubo carreras de velocípedos, pero algunas se suspendieron: el público, por verlas mejor, se metía entre las bicis.',
    // Fuente: https://aytosalamanca.es/documents/d/guest/la-alamedilla-el-primer-parque-moderno-de-salamanca
    'Su estanque tenía tantos peces de colores que en 1897 el alcalde pidió permiso para sacar unos cuantos y venderlos.',
    // Fuente: https://aytosalamanca.es/documents/d/guest/la-alamedilla-el-primer-parque-moderno-de-salamanca
    'En 1898 se trajo aquí el templete de música de la Plaza Mayor, para que la banda tocase en el parque. No cuajó: en 1906 el templete volvió a la Plaza.'
  ],
  santotomas: [
    'La iglesia de Santo Tomás Cantuariense la fundaron en 1175 dos hermanos ingleses, Ricardo y Randulfo. Fue la primera fuera de Inglaterra dedicada a Tomás Becket, canonizado muy poco antes.',
    'En la repoblación medieval esta parte de la ciudad se llenó de colonos portugueses.',
    // Fuente: https://www.turismocastillayleon.com/es/patrimonio-cultura/iglesias-ermitas/iglesia-santo-tomas-cantuariense-29cf6
    'Por fuera luce tres ábsides románicos escalonados, y se entra por debajo de la torre, a los pies del templo, como en otras iglesias salmantinas.',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_Santo_Tom%C3%A1s_Cantuariense_(Salamanca)
    'Desde 1514 fue su cura Lucas Fernández, el dramaturgo salmantino, el mismo año en que se imprimieron sus «Farsas y églogas».',
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_Santo_Tom%C3%A1s_Cantuariense_(Salamanca)
    'En un capitel del crucero pelean dos jinetes: se lee como una imagen de la guerra entre cristianos y musulmanes. La iglesia es Bien de Interés Cultural desde 1983.',
    // Fuente: https://alfayomega.es/fue-la-primera-en-memoria-de-santo-tomas-becket/
    'En la guerra de los bandos del siglo XV fue un bastión de los de San Benito: por eso algunas ventanas, como las de la torre, tienen forma de saetera.',
    // Fuente: https://alfayomega.es/fue-la-primera-en-memoria-de-santo-tomas-becket/
    'Sus sillares llevan unas 700 marcas de cantero, que decían de qué cantera salía cada piedra y qué maestro la había trabajado. Dentro hay una tabla del siglo XVI de la Virgen de la Consolación con una cesta de fruta y dos cerezas.',
    // Fuente: https://www.salamanca.es/que-ver/monumentos/iglesia-de-santo-tomas-cantuariense
    'La fundaron dos ingleses y vuelve a tener culto de tradición inglesa: en 2023 el obispado la cedió a la Iglesia Española Reformada Episcopal, de la Comunión Anglicana.'
  ],
  delicias: [
    'Lo bautizaron los ferroviarios que vivían aquí, inspirados en el barrio madrileño de Las Delicias.',
    'El colegio de las Esclavas, de 1905, es de piedra de Villamayor. En 1983 su huerta se convirtió en el parque Picasso, de 8.000 metros cuadrados.',
    'El depósito de aguas de Campoamor, de 1914, se derribó en 2002; en su solar está hoy el Museo del Comercio.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20180318/delicias-sagrado-corazon-abastecimiento/292971627_0.html
    'El barrio quedaba encerrado entre la vía del tren y el asilo de San Rafael: «No te podías comunicar con Garrido más que saltando la rampa de la vía», recuerda una vecina. Las casas eran de planta baja, con alcobas y jardín.',
    // Fuente: https://lacronicadesalamanca.com/331518-el-rollo-el-barrio-con-jurisdiccion-propia/
    'El parque Picasso se inauguró el 25 de noviembre de 1984, y entonces fue el cuarto más grande de la ciudad.'
  ],
  sanisidro: [
    'Toma el nombre de su iglesia. Creció tras la Guerra Civil con casas bajas alrededor del antiguo hospicio de San Rafael, que hoy es una residencia de mayores.',
    'Sus vecinos trabajaban en el ferrocarril y en las fábricas del Alto del Rollo. El mercado de la plaza de Trujillo se convirtió a principios de este siglo en un centro cultural.',
    // Fuente: https://www.salamancaenelayer.com/2019/11/el-asilo-de-san-rafael.html
    'La residencia de San Rafael viene del asilo que fundó en 1874 el médico salmantino Rafael Pérez Piñuela; en 1908 se trasladó a una finca del paseo del Rollo, frente a las Esclavas.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20220422/san-isidro-antiguo-hospicio-rafael-barrio-obrero/666433740_0.html
    'Tras la guerra, aquí solo había huertas alrededor del colegio de las Esclavas, que fue solo de chicas hasta los años noventa. Los vecinos recuerdan unas verbenas de verano en las que se juntaba toda la familia.',
    // Fuente: https://lacronicadesalamanca.com/326020-el-barrio-humilde-que-florecio-la-prosperidad/
    'En «La Prospe» las primeras casas eran de planta baja, con corrales de vacas, cerdos, gallinas y patos, y a veces dos o tres familias compartían vivienda. Las parcelas costaban una peseta el metro en lo más caro, y entre 60 y 80 céntimos cerca del río.'
  ],
  prosperidad: [
    'Su nombre imita al de un ensanche madrileño y recuerda a quienes llegaban de los pueblos buscando prosperar. Esteban Corral, que hizo fortuna en Argentina, parceló los terrenos y bautizó calles como México, Perú o Argentina.',
    'Está en Cuatro Caminos, donde las huertas bajaban hasta el río. Sus primeros vecinos trabajaban en la fábrica de fertilizantes Mirat, el ferrocarril, curtidurías e imprentas.',
    // Fuente: https://www.ub.edu/geocrit/sn/sn-146(139).htm
    'Entre 1919 y 1922 se levantaron, junto al Depósito de Aguas de 1917, casas de una planta para unos 250 vecinos: fue el germen del barrio.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/20180311/prosperidad-camino-agua-progreso/291221741_0.html
    'La antigua prisión provincial se convirtió en el DA2, museo de arte contemporáneo, con la Capitalidad Cultural Europea de 2002.',
    // Fuente: https://lacronicadesalamanca.com/326020-el-barrio-humilde-que-florecio-la-prosperidad/
    'A la Prosperidad, San Isidro y Delicias juntas las llamaban «La Prospe». En 1915 aquí no vivía nadie: solo estaban el colegio de las Esclavas y la fábrica de harinas El Ángel.',
    'En 1923 los vecinos pidieron agua y servicios, y en el pleno de febrero algunos concejales propusieron dejar el barrio a su suerte. En 1925 la Junta de Sanidad llegó a plantear derribar las casas.',
    'El noviciado de los jesuitas se inauguró el 10 de octubre de 1926. En la Guerra Civil fue cuartel de Falange, hospital y oficina de recuperación de documentos, y los jesuitas no lo recuperaron entero hasta 1943.',
    'En 1979 se propuso hacer mil viviendas en la huerta de los jesuitas. El Ayuntamiento la compró por 100 millones de pesetas y hoy es el parque de los Jesuitas: unas 60.000 personas fueron a verlo cuando se inauguró.'
  ],
  rollo: [
    'Aquí está el Museo del Comercio y la Industria, con la antigua marca de la fábrica Mirat en su fachada.',
    // Fuente: https://lacronicadesalamanca.com/331518-el-rollo-el-barrio-con-jurisdiccion-propia/
    'El nombre viene del rollo de justicia, la columna de piedra que marcaba la jurisdicción de la ciudad. Al levantar la Plaza Mayor se trasladó aquí, y el sitio pasó a llamarse Alto del Rollo.',
    // Fuente: https://lacronicadesalamanca.com/331518-el-rollo-el-barrio-con-jurisdiccion-propia/
    'En 1793 se arregló como paseo el camino desde la Puerta de Toro hasta el Alto del Rollo: el Paseo del Rollo. La avenida se llamó Rodríguez San Pedro desde 1906, Hermanos Pérez Almeida desde 1942 y avenida de los Comuneros desde 1980.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-12-24-memorias-del-rollo-382647
    '«Las Pajas» era como llamaban los vecinos a la carretera de Cabrerizos, con establos y un campo de fútbol. Casi todas las familias del barrio trabajaban en la RENFE.',
    // Fuente: https://lacronicadesalamanca.com/331518-el-rollo-el-barrio-con-jurisdiccion-propia/
    'Esteban Corral y Castro, el mismo que después parceló la Prosperidad, compró los terrenos en 1918, los partió en diecisiete parcelas a unas cinco pesetas el metro cuadrado y abrió las calles Ecuador, Bolivia y Chile.',
    'La fábrica de zapatillas Tejisa, en la calle Colombia, llegó a dar trabajo a más de mil personas. Cuando Jesús Málaga llegó a la alcaldía, taxis, ambulancias y repartidores de butano se negaban a entrar por el barro.'
  ],
  puenteladrillo: [
    'Su nombre viene del puente de ladrillo que cruza las vías del tren hacia Madrid. El barrio lo levantaron familias de ferroviarios junto a los talleres de reparación.',
    'El alcantarillado y el agua corriente no llegaron hasta los años setenta, y el primer supermercado, en 1993.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-barrio-salmantino-que-nacio-ligado-al-ferrocarril-HN7168449
    'El 18 de diciembre de 1936 diez aviones bombardearon la estación. Una bomba dirigida al puente no lo alcanzó, pero mató a tres vecinos de una casa junto a la vía.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-barrio-salmantino-que-nacio-ligado-al-ferrocarril-HN7168449
    'Muchos vecinos se despertaban con «la burra», la bocina de vapor de los talleres de Renfe. El puente se hizo hacia 1889 con ladrillo de La Cerámica Salmantina.',
    // Fuente: https://lacronicadesalamanca.com/334730-los-dos-puentes-de-puente-ladrillo/
    'El puente servía también para que las ovejas cruzaran las vías en la trashumancia.',
    'El cura Heliodoro Morales levantó con los vecinos la iglesia de la Asunción en terrenos de Renfe, sin licencia, y dejó una deuda de cien mil pesetas. Tenía un perro que hacía de monaguillo en misa.',
    'Unos 700 vecinos, mujeres y niños incluidos, cavaron las zanjas de sus dos primeras fuentes, la «Virgen María» y «La Misión». Al campo de fútbol lo llamaban «La Ferro».'
  ],
  carmelitas: [
    'La asociación de vecinos ZOES nació en 1977, con una cuota de 25 pesetas al mes, para pedir asfalto y agua potable.',
    'Desde 2013 su Galería Urbana llena el barrio de grafitis y murales de artistas de toda España.',
    'Tiene más de 400 comercios, entre ellos unas 35 peluquerías, y la calle Wences Moreno es la segunda más comercial de la ciudad.',
    // Fuente: https://lacronicadesalamanca.com/329428-el-oeste-del-barro-a-la-vanguardia-de-salamanca/
    'El barrio nació de un convento de Santa Teresa: las Carmelitas Descalzas, fundadas en 1571, se instalaron desde 1614 junto a la puerta de Villamayor. Entre 1901 y 1910 se levantaron aquí las primeras dieciocho casas molineras, con patio delante y huerta.',
    // Fuente: https://es.wikipedia.org/wiki/Barrio_del_Oeste
    'En los años setenta las calles eran de tierra, sin aceras ni alumbrado, y el agua no subía más allá del segundo piso: las tareas de casa se hacían de madrugada. La última casa con jardín de los años treinta se derribó en 2004.',
    'Los vecinos montaron un rastro sin permiso en la plaza del Oeste, anunciado con pintadas en las tapias. Con el alcalde Jesús Málaga se legalizó, y años después se trasladó a la ribera del Tormes y luego a La Aldehuela.'
  ],
  sanbernardo: [
    'Los monjes bernardos llegaron en 1581; su convento lo destruyeron los franceses en la Guerra de la Independencia. El nombre oficial de barrio llegó en 1979.',
    'El primer bloque de viviendas, el grupo Mariano Rodríguez, es de los años cuarenta. En 1975 llegaron la estación de autobuses y el mercado.',
    'Desde los años ochenta sus zonas verdes funcionan como un museo de esculturas al aire libre.',
    // Fuente: https://lacronicadesalamanca.com/330201-san-bernardo-el-barrio-de-los-mil-anos/
    'Hasta 1979 se llamó Salas Pombo, por el gobernador civil que impulsó sus viviendas. Los pisos eran tan pequeños que, como recuerda un vecino, «solo los padres tenían cama»: los niños dormían en literas.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-origen-del-barrio-de-san-bernardo-del-calvario-a-la-estacion-de-autobuses-CM6925523
    'La estación de autobuses, inaugurada el 22 de diciembre de 1975, ocupa el solar de El Calvario, el campo de fútbol que se bendijo en 1923 y que fue durante 47 años el de la UD Salamanca.',
    // Fuente: https://www.salamancaenelayer.com/2026/03/la-metamorfosis-del-barrio-salas-pombo.html
    'La primera piedra de las casas de Salas Pombo se puso el 2 de diciembre de 1947, tras meses de obras paradas por falta de hierro, ladrillo y cemento. En diciembre de 1950 se entregaron las llaves de 194 viviendas.',
    // Fuente: https://www.salamancaenelayer.com/2026/03/la-metamorfosis-del-barrio-salas-pombo.html
    'En 1952 las Oblatas de Cristo Sacerdote levantaron su convento, y en 1954 llegaron los Maristas con su colegio, en la actual avenida de los Maristas.',
    // Fuente: https://arquitecturaviva.com/obras/iglesia-parroquial-de-san-juan-de-mata-salamanca
    'La parroquia de San Juan de Mata, de los trinitarios, es del año 2000. Dentro, un pilar de piedra sube hasta el techo y lleva la luz hasta la urna con las reliquias del santo, que están en Salamanca desde 1966.',
    // Fuente: https://lacronicadesalamanca.com/303318-urbanizando-el-barrio-de-san-bernardo/
    'Muchas calles siguieron sin urbanizar hasta los años ochenta. Las obras de 1981 las pagaron el MOPU y la Diputación, y los vecinos solo pusieron el 20 % del coste.'
  ],
  hospitales: [
    'Aquí están el Hospital Clínico y el Campus Miguel de Unamuno, con las facultades de Derecho, Economía y Medicina.',
    // Fuente: https://es.wikipedia.org/wiki/Complejo_Hospitalario_de_Salamanca
    'El Hospital Clínico y el edificio Materno-Infantil los inauguraron en 1975 los entonces príncipes Juan Carlos y Sofía.',
    // Fuente: https://www.casareal.es/ES/Actividades/Paginas/actividades_actividades_detalle.aspx?data=15593
    'El rey Felipe VI inauguró el nuevo Hospital Universitario el 17 de enero de 2023. Tiene 863 camas y 25 quirófanos.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-campus-unamuno-un-ejemplo-de-la-arquitectura-contemporanea-CG9899433
    'El primer edificio del Campus Unamuno fue la Facultad de Farmacia, inaugurada en 1980 y obra de los arquitectos Julio Cano Lasso e Ignacio Mendaro.',
    // Fuente: https://www.diariodecastillayleon.es/castilla-y-leon/230413/10466/desaparece-antiguo-hospital-clinico-universitario-salamanca-asi-sido-derribo.html
    'El viejo Clínico, de hasta siete plantas, se derribó tras casi 50 años. Desapareció del todo el 11 de abril de 2023, y en su solar irá el edificio de consultas del nuevo hospital.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-campus-unamuno-un-ejemplo-de-la-arquitectura-contemporanea-CG9899433
    'El Campus Unamuno tiene 22 edificios. El último gran edificio que se levantó es el Dioscórides, de los arquitectos Luis Ferreira y Eduardo Dorado.'
  ],
  pizarrales: [
    'Nació a comienzos del siglo XX con casas de pizarra y sin permisos (la licencia oficial llegó en 1966). Los vecinos llevaron el agua hasta sus casas a pico y pala.',
    'En pocos años tuvo de todo: iglesia en 1916, sociedad de socorros mutuos en 1917, escuela en 1918 y depósito de agua en 1927. Bebían de fuentes como el caño Mamarón o la Cagalona.',
    'Tuvo el cine del señor Ulpiano y un teatro en el local de la señora Victorina.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/historia-pizarrales-barrio-obrero-hizo-necesidad-virtud-20240310185851-nt.html
    'Las casas se levantaban sin permiso, en horas libres y días de fiesta: como recoge un estudio de Miguel Borrego, «las obras se hacían de noche y las multas se ponían de día». Entre 1910 y 1930 pasó de 53 a 1.427 vecinos.',
    'Para traer el agua, en los años sesenta, unos mil vecinos abrieron por turnos una zanja de 2.200 metros desde el depósito de la Chinchibarra, y cada uno puso 1.000 pesetas. El depósito del teso de los Cañones se inauguró el 6 de octubre de 1963 con una verbena.',
    // Fuente: https://salamancartvaldia.es/noticia/2019-07-06-el-barrio-de-los-pizarrales-en-los-anos-50-55517
    'La espadaña de su iglesia vieja, de 1916, no es de aquí: antes fue de la ermita de la Misericordia.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211231/pizarrales-barrio-surgio-suburbio-emigrantes-convertirse-obrero/638436195_0.html
    'Siempre fue barrio obrero. Aquí nació el Grupo Cultural Instructivo de Obreros Republicanos, y por eso la represión tras la Guerra Civil fue más dura: el barrio se llenó de viudas y huérfanos.',
    // Fuente: https://lacronicadesalamanca.com/261240-mi-barrio-pizarrales/
    'En 1979 el nuevo depósito del teso de los Cañones podía guardar 23.000 m³, pero el agua no llegaba hasta él. La asociación de vecinos Munibar pedía bloques de solo tres o cuatro pisos y un parque en la huerta de Garcinuño.'
  ],
  blanco: [
    'Su nombre viene de sus primeras casas de una planta, blancas como la nieve.',
    'La calle Don Quijote es la de mayor pendiente de Salamanca. Los propios vecinos hicieron las tuberías del agua trabajando los fines de semana.',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-blanco/
    'En 1930 solo vivían aquí seis matrimonios con sus hijos, seguramente atraídos por la obra del cercano Cuartel de Ingenieros. Levantaron sus casas entre todos, en terrenos baldíos y llenos de cuestas.',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-blanco/
    'Por la Santa Misión de 1950 se predicó aquí bajo un techado de lonas, y en su recuerdo las calles se rebautizaron: La Misión, Nazaret, San Luis Gonzaga…',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-blanco/
    'En 1955, dirigidos por Saturnino Barrios y Antonio Berrocal, los vecinos llevaron con su trabajo el agua y el alcantarillado a casi cien casas. El resto del barrio esperó hasta 1958.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211112/barrio-blanco-pueblo-dentro-salamanca/626188394_0.html
    'La calle Regato del Anís recuerda un arroyo que hoy va bajo el asfalto. El nombre era irónico: olía fatal. Antes, el agua se compraba en el pozo de la «Señora Anita».',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211112/barrio-blanco-pueblo-dentro-salamanca/626188394_0.html
    'Donde hoy pasa la avenida de Salamanca solo había un camino de tierra, y allí se montaban el circo y la feria. Los niños se dividían en dos bandos: «los de arriba» y «los de abajo».'
  ],
  capuchinos: [
    'Antes se llamaba La Charca-Capuchinos, por una pequeña poza que había aquí, entre los caminos de Toro y Zamora.',
    // Fuente: https://www.lagacetadesalamanca.es/hemeroteca/capuchinos-tenia-calles-barro-carrefour-OTGS256484
    'Creció alrededor del hipermercado Pryca, hoy Carrefour, que abrió el 26 de octubre de 1989 con más de 8.000 m² y 266 trabajadores; su nombre juntaba «precio» y «calidad». Casi todas sus fachadas son de piedra de Villamayor.',
    // Fuente: https://www.lagacetadesalamanca.es/hemeroteca/capuchinos-tenia-calles-barro-carrefour-OTGS256484
    'Antes de los bloques había casas bajas, calles de barro, la fuente del Cántaro y la vaquería Balta, adonde se iba a por leche. Las calles nuevas tomaron nombres de pueblos de Castilla y León.',
    // Fuente: https://www.diocesisdesalamanca.com/noticias/25-aniversario-de-la-parroquia-nuestra-senora-de-lourdes/
    'Su iglesia, en la calle Riaño, es la única de la diócesis dedicada a la Virgen de Lourdes. Es octogonal, y bajo su primera piedra, de 1997, se enterró una urna con monedas y los periódicos del día.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211119/barrio-capuchinos-salamanca-piedra-dorada-expansion-urbana/627687731_0.html
    'Fue campo de juego de los niños de Blanco y Pizarrales, y hoy acoge el instituto García Bernalt, que se quedó pequeño en El Rollo.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20180624/capuchinos-barrio-piedra-dorada/317469283_0.html
    'Su gran espacio abierto es la plaza de Burgos. Casi no tiene tiendas, más allá de las de diario: el hipermercado está al lado.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20180624/capuchinos-barrio-piedra-dorada/317469283_0.html
    'Tras los vecinos llegaron el centro de salud, el centro de Aspace para personas con parálisis cerebral, la residencia Boni Mediero para enfermos de alzhéimer y el centro de tratamiento postal de Correos.'
  ],
  platina: [
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-agua-salmantina-filtrada-por-la-piedra-de-villamayor-que-fue-la-mejor-de-espana-KA2367378
    'Junto al cementerio brotaba el manantial de La Platina. Su agua se embotelló desde los años sesenta, ganó una medalla de oro en 1985 y en 1995 una revista la eligió la mejor de España.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-manantial-de-la-platina-vuelve-a-brotar-YC2352155
    'La urbanización del barrio acabó con la embotelladora. En 2020 el agua volvió a brotar por las paredes del Instituto de Neurociencias.',
    // Fuente: https://www.agronewscastillayleon.com/el-salmantino-campus-de-la-platina-servira-de-apoyo-al-sector-agropecuario-de-castilla-y-leon
    'En 2018 el Ayuntamiento cedió aquí parcelas al CSIC y a la Universidad para un campus agroambiental, con el IRNASA y la Facultad de Ciencias Agrarias y Ambientales.'
  ],
  arrabal: [
    'Su iglesia vieja, de la Santísima Trinidad, es románica del siglo XII. Se dejó de usar en los años cincuenta y ha vuelto a abrirse al culto.',
    'El Puente Romano, que perdió varios arcos en la riada de 1626, se reparó en tiempos de Felipe IV. Junto a él está el verraco de piedra de los vetones.',
    'En la Edad Media aquí se guardaba el ganado de la ciudad y pasaban los peregrinos de la Vía de la Plata.',
    // Fuente: https://es.wikipedia.org/wiki/Puente_romano_de_Salamanca
    'Bajo el empedrado del Puente Romano, a unos 50 cm, siguen las losas de la calzada romana original.',
    'El 21 de julio de 1812, la víspera de la batalla de los Arapiles, las tropas de Wellington tomaron el puente.'
  ],
  tejares: [
    'Fue un pueblo independiente hasta 1963. Aparece en un documento de Alfonso VII de 1148 y vivía de sus tejas, ladrillos y aguas medicinales.',
    'El palacio de verano de los marqueses de Castellanos, del siglo XVIII, es hoy un centro de educación vial.',
    'En la octava de Pentecostés se celebra la romería de la Virgen de la Salud, con alfarería, garrapiñadas y chanfaina.',
    // Fuente: https://es.wikipedia.org/wiki/Tejares
    'Sus aguas sulfurosas, minero-medicinales, tuvieron fama. Su aceña molió grano, después dio electricidad y hoy es vivienda.',
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/mural-echar-raices-vecinos-trastormes-unidos-pared-20260422184231-nt.html
    'En abril de 2026, escolares y vecinos de los barrios de este lado del río pintaron juntos un mural en el parque de la Salud. Su lema: «Barrios con raíces».'
  ],
  alambres: [
    'Su nombre viene de las alambradas de los corrales de ganado que había junto al Teso de la Feria y el Cordel de Merinas.',
    'Por su calle principal pasaban vacas lecheras, y había quien venía desde la zona de la Catedral a por leche fresca. Los vecinos pagaron su capilla en los años sesenta.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/gran-riada-chamberi-vecinos-atrincheran-horas-capilla-20240120202822-nt.html
    'En la tromba del Corpus de 1976 no murió nadie, pero en el barrio se ahogaron 40 corderos, 11 añojos, 200 gallinas y un cerdo.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/gran-riada-chamberi-vecinos-atrincheran-horas-capilla-20240120202822-nt.html
    'En los años cuarenta, con permiso del Ayuntamiento de Tejares, aquí se vendían parcelas a 50 céntimos o una peseta el metro cuadrado, y cada familia se hacía su casa.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/gran-riada-chamberi-vecinos-atrincheran-horas-capilla-20240120202822-nt.html
    'En los sesenta llegaron por fin tres caños públicos a la calle Mayor, y fueron los propios vecinos quienes cavaron cuatro metros para meter las tuberías.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/mujer-puso-alambres-mapa-era-aurelia-lopez-20260817162643-nt.html
    'Una calle peatonal de 127 metros recuerda desde 2004 a Aurelia López, la vecina que presidió la asociación del barrio y consiguió el centro cívico en 1984.'
  ],
  zurguen: [
    'Debe su nombre al arroyo que lo cruza, cantado por poetas como Meléndez Valdés; el nombre podría venir del árabe. El barrio nació en 1997 con 120 viviendas protegidas.',
    'Cada 23 de junio celebra la única hoguera de San Juan que sobrevive en la capital.',
    'Por la orilla del arroyo pasan el Camino de Santiago de Fonseca y la Cañada Real.'
  ],
  vistahermosa: [
    'Hereda el nombre del pueblo de Vistahermosa, que pertenecía a Tejares y pasó a Salamanca en 1963. Está en el cerro de Buenaventura, con vistas a toda la ciudad.',
    'Empezó en los años cincuenta con tres calles: la carretera de Vistahermosa, San Cosme y San Damián. Ha recuperado sus fiestas de San Joaquín y Santa Ana.',
    // Fuente: https://noticiascyl.elespanol.com/t/1751829/vistahermosa-mirador-salamanca-barrio-dormitorio
    'En el cerro había una poza adonde las mujeres del antiguo pueblo iban a lavar la ropa.',
    // Fuente: https://noticiascyl.elespanol.com/t/1751829/vistahermosa-mirador-salamanca-barrio-dormitorio
    'El pueblo vivió años de esplendor gracias a la fábrica de un empresario catalán, con cine a diario, biblioteca y regalos de Reyes para los hijos de los obreros.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-poblado-de-vistahermosa-una-decada-despues-de-su-desalojo-ED2140745
    'Al sur estaba el poblado de una granja, con iglesia, Correos y escuela. Sus últimas casas se derribaron el 28 de mayo de 2013; solo quedó en pie la iglesia.',
    // Fuente: https://salamancartvaldia.es/noticia/2021-07-21-guijo-de-avila-y-vistahermosa-cuentan-su-historia-en-libros-editados-por-la-diputacion-91
    'Su historia está en un libro de Javier Barragués que editó la Diputación en 2021: el pueblo vivió del curtido entre 1871 y 1986, con dos sagas de industriales, los Charro y los Ferrán.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/20180408/vistahermosa-mirador-salamanca-barrio-dormitorio/298221057_0.html
    'Los vecinos trabajaban en la granja y en las fábricas de curtidos y de cerámica. Cuando la empresa pasó a manos de los obreros, la cooperativa acabó en quiebra.'
  ],
  vega: [
    'Su nombre honra a la Virgen de la Vega, patrona de Salamanca. Se inauguró el 7 de mayo de 1954 con unas 650 viviendas sociales.',
    'Sus casas bajas y blancas tienen soportales y patios con jardines, en calles estrechas alrededor de la plaza de la iglesia.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/la-historia-del-pueblo-blanco-de-664-casas-dentro-de-la-capital-salmantina-HK7419339
    'Franco entregó en persona las llaves a los primeros vecinos, y el obispo Barbado Viejo bendijo el barrio.',
    // Fuente: https://lacronicadesalamanca.com/327296-la-vega-el-jardin-de-salamanca/
    'El Colegio de Arquitectos de Salamanca hizo el proyecto gratis. Las obras empezaron en 1950.',
    // Fuente: https://lacronicadesalamanca.com/327296-la-vega-el-jardin-de-salamanca/
    'Los primeros vecinos eran inquilinos que pagaban cada mes una especie de hipoteca y no fueron dueños de sus casas hasta 1973. Quien se iba antes perdía lo pagado.',
    // Fuente: https://lacronicadesalamanca.com/327296-la-vega-el-jardin-de-salamanca/
    'En las fiestas de la patrona, del 2 al 9 de septiembre, los vecinos competían por el jardín más bonito a pie de calle.',
    // Fuente: https://lacronicadesalamanca.com/327296-la-vega-el-jardin-de-salamanca/
    'En los años sesenta, el único televisor del barrio estaba en el bar de Ezequiel, que se convirtió en el centro social.'
  ],
  sanjose: [
    'Surgió en los años setenta, como continuación de La Vega, para la gente que llegaba de los pueblos. Al principio no tenía consultorio, ni tiendas, ni colegios.',
    'El puente de Felipe VI, del año 2000, lo une con el paseo de Canalejas. En el campo Reina Sofía juega Unionistas de Salamanca.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20220303/san-jose-barrio-obrero-surgio-reivindicacion-vecinal/653934766_0.html
    'Fue cuna del movimiento vecinal. Para tener consultorio, en la calle Manuel Parada, los vecinos hicieron colas enormes, y su asociación llegó hasta el Ministerio de Vivienda, en Madrid, para conseguir dinero contra las humedades de los pisos.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20220303/san-jose-barrio-obrero-surgio-reivindicacion-vecinal/653934766_0.html
    'La primera tienda del barrio, en la calle Manuel Parada, vendía «un poco de todo». Después llegaron la farmacia y los bares.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/san-jose-san-bernardo-viaje-origenes-vivienda-20250605181332-nt.html
    'Se levantaron más de mil viviendas frente a la silueta monumental de Salamanca, que ayudaron a que la ciudad creciera hacia el sur del río.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20220303/san-jose-barrio-obrero-surgio-reivindicacion-vecinal/653934766_0.html
    'Josefa «Pepita» Mena, una de sus primeras inquilinas, presidió la asociación de vecinos durante décadas y llegó a concejala.'
  ],
  villamayor: [
    'De sus canteras, documentadas desde el siglo XVI, salió la piedra dorada de las catedrales, la Casa de las Conchas y la Plaza Mayor.',
    'El 1 de agosto de 1774, «el Centellazo»: un rayo cayó en la torre de la iglesia y no hubo víctimas.',
    'En el teso de San Miguel hubo un castro prerromano. Hoy tiene unos 7.700 vecinos y desde 2017 incluye Mozodiel de Sanchiñigo.',
    // Fuente: https://es.wikipedia.org/wiki/Villamayor_(Salamanca)
    'Fue tierra de realengo hasta que Felipe III se la cedió como señorío a Juan Álvarez Maldonado. En 1850, según Madoz, tenía 87 casas, tres fuentes y 389 vecinos.',
    // Fuente: https://www.villamayor.es/villamayor/villamayor.html
    'Antes de 1548 los jesuitas tuvieron aquí su primera casa de Salamanca, cedida por los Maldonado. Aún quedan restos de sus bodegas en el cruce de las calles Arrabalillo y Empedrada.',
    // Fuente: https://www.villamayor.es/villamayor/villamayor.html
    'Las actas notariales ponen nombre a sus canteras: la de «las rozas» dio piedra a San Esteban en 1557 y la de los Jesuitas, a la Clerecía en 1592. En 1600 el cantero Domingo Palacio se comprometió a sacar toda la piedra que hiciera falta para la Catedral.',
    // Fuente: https://salamancartvaldia.es/noticia/2024-07-20-la-metamorfosis-de-este-municipio-salmantino-antano-pueblo-hoy-ciudad-351178
    'Entre 2000 y 2023 pasó de 2.901 a 7.541 vecinos, un 160 % más: es el segundo municipio de la provincia que más ha crecido, solo por detrás de Carbajosa.'
  ],
  santamarta: [
    'Su nombre une a su patrona, Santa Marta, y el río. La primera mención escrita que se conserva es de diciembre de 1201.',
    'En 1963 Salamanca intentó anexionarla, pero no se aprobó. Hoy, con unos 15.000 vecinos, es el municipio más poblado del alfoz.',
    'Celebra San Blas el 3 de febrero y Santa Marta el 29 de julio.',
    // Fuente: https://es.wikipedia.org/wiki/Santa_Marta_de_Tormes
    'En su término hay yacimientos del Paleolítico, achelenses y musterienses, y poblados del Neolítico. En 1848, según Madoz, tenía unas 30 casas y 143 vecinos.'
  ],
  cabrerizos: [
    'En el siglo XIII se llamaba «Cabrarizos». En su término, en La Flecha, está el oratorio de Fray Luis de León.',
    'Entre 1996 y 2006 su población creció un 128,8 %: fue el primero del alfoz en apostar por los chalets.',
    // Fuente: https://es.wikipedia.org/wiki/Cabrerizos
    'El pueblo se levantó en alto, a unos 823 metros, para que no lo alcanzaran las riadas del Tormes. En su término está el despoblado de Ribas, que repobló Ramiro II de León en el siglo X.',
    // Fuente: https://es.wikipedia.org/wiki/Cabrerizos
    'Su pabellón de deportes lleva el nombre de Vicente del Bosque, y su biblioteca, el de Berta Pallares.',
    // Fuente: https://ayto-cabrerizos.com/historia-ayuntamiento-cabrerizos/
    'Su escudo cuenta el nombre: una cabra por los pastores de cabras que se juntaron en torno a la fortaleza de Ripas, un castillo y una media luna por la victoria cristiana de Simancas, en el año 939.',
    // Fuente: https://ayto-cabrerizos.com/historia-ayuntamiento-cabrerizos/
    'A comienzos del siglo XVII tenía 45 vecinos y una iglesia de cantería «muy bien labrada», con su torre y cuatro campanas. Ya en 1240 el chantre Pedro dejó al cabildo de la catedral tierras, aceñas, viñas y casas del pueblo.'
  ],
  carbajosa: [
    'Aparece en 1248 como «Carvayosa la Sagrada»: el nombre viene del carbajo, un tipo de roble. La fundó Alfonso IX a comienzos del siglo XIII.',
    'Tuvo su papel en la batalla de los Arapiles, el 22 de julio de 1812.',
    'Es uno de los municipios más jóvenes de la provincia. Su patrón es San Roque, el 16 de agosto.',
    // Fuente: https://salamancartvaldia.es/noticia/2024-07-20-la-metamorfosis-de-este-municipio-salmantino-antano-pueblo-hoy-ciudad-351178
    'Es el municipio de la provincia que más ha crecido: entre 2000 y 2023 pasó de 1.674 a 7.553 vecinos, un 351 % más.',
    // Fuente: https://es.wikipedia.org/wiki/Carbajosa_de_la_Sagrada
    'Su escudo es «parlante»: tres encinas por el carbajo de su nombre y, debajo, un capelo de canónigo. A mediados del siglo XIX, según Madoz, tenía unas 44 casas, una escuela y varias fuentes.',
    // Fuente: http://carbajosadelasagrada.es/municipio/historia/
    'La víspera de los Arapiles, el 21 de julio de 1812, el grueso del ejército aliado acampó en Carbajosa y sus alrededores. Wellington pasó esa noche en la cercana alquería de La Pinilla.',
    // Fuente: https://www.villamayor.es/villamayor/villamayor.html
    'En 1523 el cantero Machín de Sarasola, de Villamayor, se comprometió a hacer un arco de piedra de Villamayor en su iglesia.'
  ],
  villares: [
    'Su nombre recuerda a la reina Berenguela, esposa de Alfonso IX, que vivió aquí: se llamaba «Villar de la Reyna».',
    'La iglesia de San Silvestre se empezó en 1619 y tiene una cúpula elíptica. Las fiestas son el 31 de diciembre, por San Silvestre.',
    'El estadio Helmántico está en su término municipal.',
    // Fuente: https://es.wikipedia.org/wiki/Villares_de_la_Reina
    'A San Silvestre la llaman una de las tres «catedrales» de La Armuña, con las iglesias de Palencia de Negrilla y Villaverde de Guareña. Es de piedra de Villamayor, salvo la portada principal, de granito, y guarda siete retablos.',
    // Fuente: https://villaresdelareina.es/municipio/historia/
    'Tuvo un poblado, Panaderos, en la zona del Helmántico, donde vivían los panaderos que daban pan a Salamanca. Lo arrasaron en la Guerra de la Independencia y unos cuarenta panaderos se mudaron al pueblo.',
    // Fuente: https://villaresdelareina.es/municipio/historia/
    'Aldeaseca de Armuña forma parte del municipio desde el 1 de enero de 1851. La casa-palacio de la reina Berenguela estaba al sur del pueblo, en el paraje de «Los Palacios» o «Las Excoronas».'
  ],
  aldeatejada: [
    'Aparece como «Aldea Teiada» en 1186. Del 10 al 13 de noviembre de 1543, Felipe II y María Manuela de Portugal se alojaron aquí antes de su boda en Salamanca.',
    'Por su término pasa la Cañada Real de la Vizana.',
    // Fuente: https://es.wikipedia.org/wiki/Aldeatejada
    'Su nombre fue cambiando en los papeles: «Aldea Teiada» en 1186, «Aldea Tellada» en 1210 y «Aldeatellada» en el siglo XIII, antes de quedarse en Aldeatejada.',
    // Fuente: https://es.wikipedia.org/wiki/Aldeatejada
    'La riada de San Policarpo de 1626, la que hundió arcos del Puente Romano, también llegó aquí: dañó la iglesia y se llevó tres casas.',
    // Fuente: https://www.lagacetadesalamanca.es/provincia/aldeatejada-cierra-fiestas-santa-barbara-bailes-paleos-20241201155654-ga.html
    'Su patrona es Santa Bárbara: a primeros de diciembre la sacan en procesión y los jóvenes bailan paleos al son de la gaita y el tamboril; después hay caldo para todos en la sede de la asociación Santa Bárbara.',
    // Fuente: https://salamancadiario.com/20250222/arranca-el-taller-de-costura-para-seguir-elaborando-los-trajes-de-epoca-de-las-visperas-nupciales
    'Cada año recrea en las Vísperas Nupciales la estancia de Felipe II y María Manuela de Portugal antes de su boda de 1543. Un taller de más de veinte personas cose a mano los trajes de época: ya hay un centenar, y se suman unos 25 cada año.',
    // Fuente: https://www.agronewscastillayleon.com/la-feria-de-la-miel-de-la-localidad-salmantina-de-aldeatejada-reune-60-expositores-los-proximos-29-y
    'También tiene su Feria de la Miel, a finales de noviembre. En 2014, en su quinta edición, reunió 60 puestos, algunos de Portugal, con catas de morcilla con miel, cerveza con miel e hidromiel.'
  ],
  doninos: [
    'A comienzos del siglo XVII tenía menos de seis vecinos; en 1842, 140. Hoy supera los 2.200 (2.273 en el padrón de 2025).',
    // Fuente: https://es.wikipedia.org/wiki/Do%C3%B1inos_de_Salamanca
    'En la Edad Media era parte del cuarto de Baños, en la tierra de Salamanca. Hasta el siglo XVII dependía de Carrascal de Barregas para la iglesia; al crecer se hizo municipio y se quedó con Santibáñez del Río y El Pegollo.',
    // Fuentes: https://www.turismocastillayleon.com/es/patrimonio-cultura/museo-angel-mateos y https://www.terranostrum.es/turismo/salamanca/el-campo-charro/doninos-de-salamanca/museo-angel-mateos-escultura-hormigon
    'El Museo Ángel Mateos guarda más de 170 obras en hormigón que el escultor hizo entre los años setenta y los noventa. El propio edificio es una «escultura habitable»: él decía que era una escultura que contiene muchas esculturas.',
    // Fuente: https://www.leonoticias.com/castillayleon/doninos-salamanca-folclore-20210510125700-nt.html
    'Cada 6 de mayo había romería a Santibáñez del Río, a 1,2 km, por San Juan ante Portam Latinam. Su iglesia románica, Bien de Interés Cultural desde 1983, está en ruinas, y alguna vez se dijo misa de campaña entre sus restos.',
    // Fuente: https://www.leonoticias.com/castillayleon/doninos-salamanca-folclore-20210510125700-nt.html
    'Tiene dos patrones: San Marcos, el 25 de abril, del pueblo, y Santo Domingo de Guzmán, el 8 de agosto, de la iglesia. Su grupo de folclore, San Marcos, baila con traje típico y va de los 6 a los 70 años.'
  ],
  carrascal: [
    'Su término, de casi 77 km², es de los más grandes de la provincia, y la mayoría de sus vecinos vive en la urbanización Peñasolana, junto a Los Montalvos.',
    // Fuente: https://carrascaldebarregas.com/historia-del-municipio/
    'En 1162 se libró en el arroyo de la Valmuza una batalla entre los nobles del alfoz salmantino y el rey Fernando II. En junio de 1812 las tropas de Wellington hicieron retirarse aquí a los franceses.',
    // Fuente: https://es.wikipedia.org/wiki/Carrascal_de_Barregas
    'Su término está partido en cinco islas separadas por tierras de los municipios vecinos.',
    'En su término está el antiguo Sanatorio Antituberculoso de los Montalvos, impulsado por el doctor Filiberto Villalobos: primera piedra en 1935 y 13 años de obras. Se anunció como el mayor de España y hoy es el Hospital de los Montalvos.',
    // Fuentes: https://salamancamedica.es/el-hospital-de-los-montalvos/ y https://www.lagacetadesalamanca.es/salamanca/el-gobierno-eliminara-los-carteles-en-la-n-620-que-anuncian-el-hospital-martinez-anido-CN8384127
    'El sanatorio lo proyectó Rafael Bergamín, que se exilió en Venezuela tras la guerra. Lo terminó Genaro de No, y al final tuvo 601 camas. Abrió en 1948 con el nombre del militar Martínez Anido, y se llama Los Montalvos desde 2001.',
    // Fuente: https://carrascaldebarregas.com/historia-del-municipio/
    'El sanatorio tuvo cementerio propio: entre 1950 y 1985 se enterró allí a 1.071 personas. Su fachada luce la cruz de Lorena, símbolo de la lucha contra la tuberculosis.',
    // Fuente: https://es.wikipedia.org/wiki/Carrascal_de_Barregas
    'A mediados del siglo XIX, el pueblo tenía 77 habitantes y unas veinte casas.',
    // Fuente: https://es.wikipedia.org/wiki/Carrascal_de_Barregas
    'Peñasolana empezó a dibujarse en 1978, con parcelas para chalés. No se vendió tanto como se esperaba y se siguió con adosados, que todos conocen como los «colorines».',
    // Fuente: https://salamancadiario.com/20220610/guillermo-rivas-estas-son-las-mejores-fiestas-que-ha-habido-nunca-en-carrascal-de-barregas/
    'En las fiestas de junio, después de la misa se sirve el «vino carrascaleño», con charanga.'
  ],
  pelabravo: [
    'Según la tradición lo fundó Pelay o Pelayo Bravo, por orden de los reyes de León.',
    // Fuentes: https://es.wikipedia.org/wiki/Pelabravo y https://www.lagacetadesalamanca.es/provincia/junta-abre-expediente-infraccion-vecino-derribo-ruinas-20251105134123-nt.html
    'En Naharros del Río estaban las ruinas del castillo de la Torre Mocha, de los siglos XII y XIII y Bien de Interés Cultural. En octubre de 2025 el dueño de la finca las derribó y tiró las piedras a una laguna; la Junta abrió un expediente y llevó el caso a la Fiscalía.',
    // Fuente: https://es.wikipedia.org/wiki/Pelabravo
    'La mayoría de sus vecinos vive en Nuevo Naharros. La iglesia de San Juan Bautista se rehízo a finales del siglo XVIII y su espadaña quedó suelta, apartada del templo, porque la obra nunca se terminó.',
    // Fuente: https://pelabravo.es/el-municipio/historia/
    'La iglesia se derribó en buena parte en 1785 y se rehízo hasta 1793. La torre quedó separada del templo, y de ahí la copla: «En Pelabravo la torre / ha reñido con la iglesia».',
    // Fuente: https://pelabravo.es/el-municipio/historia/
    'El nombre «Pelai Bravo» aparece escrito por primera vez en 1213. Naharros del Río tuvo parroquia y concejo propios hasta el siglo XVI, cuando la compraron los Solís, luego duques de Montellano, y acabó despoblada.'
  ],
  castmoriscos: [
    'En el siglo XIII ya se llamaba «Castellanos de Morisco», porque lo repoblaron colonos de Castilla. Su iglesia de San Esteban es Bien de Interés Cultural desde 1999.',
    'En 1826 tenía unos 221 habitantes; hoy supera los 3.100.',
    // Fuente: https://es.wikipedia.org/wiki/Castellanos_de_Moriscos
    'Madoz cuenta que el nombre recuerda el reparto de Raimundo de Borgoña, hacia 1100: los franceses se quedaron casi toda La Armuña, y los castellanos, esta parte. Por eso hay un Castellanos de Moriscos y un Castellanos de Villiquera.',
    // Fuente: https://es.wikipedia.org/wiki/Castellanos_de_Moriscos
    'Su patrón es el Cristo de las Batallas, que tenía ermita propia en el siglo XIX, a las afueras del pueblo.',
    // Fuente: https://castellanosdemoriscos.es/opencms/opencms/municipio/historia/
    'Su primera noticia escrita es del 14 de enero de 1212. El nombre completo aparece por primera vez en 1289, en la venta de una tierra por 36 maravedís «de la moneda blanca de la guerra».',
    // Fuente: https://castellanosdemoriscos.es/opencms/opencms/municipio/lugares-de-interes/
    'A principios del siglo XVII la iglesia no tenía torre y las campanas no se oían en una parte del pueblo. La torre llegó en 1631, de mano del cantero Juan Ruano. La bóveda de la capilla mayor es de 1520.',
    // Fuente: https://castellanosdemoriscos.es/opencms/opencms/municipio/lugares-de-interes/
    'En los años 70 la iglesia de San Esteban estaba tan ruinosa que se cerró al culto. Las imágenes y hasta las campanas se fueron a una capilla en la antigua casa del cura, y así estuvo casi cuarenta años.',
    // Fuente: https://castellanosdemoriscos.es/opencms/opencms/municipio/blason-municipal/
    'Su escudo lleva una media luna de plata por los moriscos que se quedaron tras la Reconquista, tres espigas por el trigo candeal y un lago por la laguna que había en el centro del pueblo.'
  ],
  castvilliquera: [
    'Lo repoblaron hacia el año 975 castellanos del ejército de Ramiro II. «Villiquera» podría venir del latín villicus, el administrador de una finca romana.',
    'A sus vecinos los llaman «cucos», por los dos cucos de su escudo.',
    // Fuente: https://es.wikipedia.org/wiki/Castellanos_de_Villiquera
    'Los repobladores eligieron un alto para librarse de las crecidas del arroyo de la Encina. El pueblo de Villiquera, más antiguo, estaba uno o dos kilómetros al sur.',
    // Fuente: https://es.wikipedia.org/wiki/Castellanos_de_Villiquera
    'Su escudo es de 2014 y lleva alrededor catorce espigas de oro. En 2017 su pedanía de Mozodiel de Sanchiñigo pasó a Villamayor.',
    // Fuente: https://www.mancomunidaddeledesma.com/Galerias-F1.php?d=municipios-%2Fcastellanos-de-villiquera-%2Fhistoria-cultura-turismo%2F&tp=No&r=Galerias.php%3Fd%3Dmunicipios-%2Fcastellanos-de-villiquera-%2F&ro=AZ&ud=Castellanos+de+Villiquera.
    'La nave, la portada y la torre de la iglesia de San Juan Bautista son del siglo XVI, obra de Rodrigo Gil de Hontañón. La capilla mayor y la sacristía las añadió Pedro Gutiérrez en el XVII.',
    // Fuente: https://www.gronze.com/castilla-y-leon/salamanca/castellanos-villiquera
    'Es parada de los peregrinos de la Vía de la Plata camino de Santiago. En la torre de su iglesia tienen un reloj de sol de 1704.',
    // Fuente: https://www.mancomunidaddeledesma.com/Galerias-F1.php?d=municipios-%2Fcastellanos-de-villiquera-%2Fhistoria-cultura-turismo%2F&tp=No&r=Galerias.php%3Fd%3Dmunicipios-%2Fcastellanos-de-villiquera-%2F&ro=AZ&ud=Castellanos+de+Villiquera.
    'Por Las Águedas, el 5 de febrero, las mujeres mandan en el pueblo, y por la noche queman un muñeco de paja. En su pedanía de Carbajosa de Armuña, el retablo de la iglesia es de José Benito Churriguera.'
  ],
  fontana: [
    'Del monasterio de Santa María de la Vega, de hacia 1150 y después de los canónigos de San Agustín, quedan cinco arcos con 16 capiteles de escenas de caza, bailes y animales.',
    // Fuente: https://www.romanicodigital.com/actualidad/noticias/fachada-sala-capitular-santa-maria-vega-salamanca-valorizacion-y-difusion-una
    'Esos arcos son Bien de Interés Cultural desde 1931. Siempre se dijo que eran del claustro, pero hoy se cree que eran la entrada a la sala capitular.',
    // Fuente: https://es.wikipedia.org/wiki/Monasterio_de_Santa_Mar%C3%ADa_de_la_Vega_(Salamanca)
    'Sobre el solar del monasterio se levantó la Granja Escuela-Asilo de la Fundación Rodríguez Fabrés, obra modernista de Joaquín de Vargas, el arquitecto de la Casa Lis, que inauguró Alfonso XIII a finales de 1914.',
    // Fuente: https://es.wikipedia.org/wiki/Colegio_de_la_Pur%C3%ADsima_Concepci%C3%B3n_de_los_Ni%C3%B1os_Hu%C3%A9rfanos_(Salamanca)
    'El Edificio Solís, en el paseo de Canalejas, nació en 1542 como colegio de huérfanos del obispo Francisco de Solís. En el siglo XX fue manicomio, y desde 1971 es la Facultad de Educación.',
    // Fuente: https://es.wikipedia.org/wiki/Puente_Felipe_VI
    'El puente que cruza el Tormes desde aquí se hizo en el año 2000 como puente Príncipe de Asturias; hoy se llama Felipe VI y mide 182 metros.',
    // Fuente: https://www.guiaarqueologicaciudadespatrimonio.org/salamanca-itinerario-i
    'Junto a ese puente se conservan norias circulares de mampostería que regaban las huertas de la ribera.'
  ],
  teso: [
    'Aquí, junto al Puente Romano, se celebraba la feria de ganado de septiembre, que arranca el día de la Virgen de la Vega, el 8.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20211126/arrabal-transcurre-historia-literaria-salamanca/629437869_0.html
    'El Parador de Turismo ocupa el antiguo espacio cercado del Teso, donde las reses esperaban a ser vendidas o sacrificadas.',
    // Fuente: https://www.lagacetadesalamanca.es/hemeroteca/teso-feria-AEGS184224
    'Enrique IV concedió a Salamanca la feria de septiembre en 1467; en junio se celebraba otra, la del Teso o de San Juan.',
    // Fuente: https://salamancartvaldia.es/noticia/2020-02-17-el-teso-de-la-feria-antiguo-escaparate-ganadero-37316
    'Ya lo citaba Covarrubias en 1611: «un campo en Salamanca, de la otra parte de la puente, donde se hace la feria famosa». Según él, se llamaba así porque nunca se ara y está «tiesso».',
    // Fuente: https://salamancartvaldia.es/noticia/2020-02-17-el-teso-de-la-feria-antiguo-escaparate-ganadero-37316
    '«Teso» es una palabra muy leonesa: una loma que se alza unas decenas de metros. Desde aquí se ven de frente el teso de las Catedrales y, a los lados, los de San Vicente y San Cristóbal.'
  ],
  carmen: [
    'Nació para sacar de las chabolas a vecinos de Pizarrales: en 1948 el Ayuntamiento creó el Patronato Benéfico Nuestra Señora del Carmen y en 1950 entregó las primeras casas, unifamiliares, del arquitecto Fernando Población.',
    // Fuente: https://es.wikipedia.org/wiki/El_Carmen_(Salamanca)
    'Tiene dos mitades con nombre propio: el Carmen Blanco, de casas adosadas, y el Carmen Rojo, de bloques de ladrillo visto.',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-el-carmen/
    'Se hizo en tres fases, de 118, 230 y 222 viviendas. Las 118 primeras casas las levantaron sus futuros vecinos con sus manos: ese trabajo contó como el 10 % del coste; el Ayuntamiento puso el 30 % y el Instituto Nacional de la Vivienda, el 60 %.',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-el-carmen/
    'En la segunda fase, la Obra Sindical del Hogar convirtió las 230 viviendas previstas en 452 «miniviviendas» de peores materiales, que estuvieron sin servicios mínimos hasta los años sesenta.',
    // Fuente: https://www.consejosocialbarriospbc.es/barrio-el-carmen/
    'Como faltaban escuelas para tanto niño, el Movimiento Social Cristiano levantó dos detrás del Carmen Rojo.'
  ],
  chamberi: [
    'Nació a principios del siglo XX dentro del término de Tejares, con casas levantadas a mano en solares que vendía un hombre apodado «el zamorano». En 1969 ya dependía de Salamanca.',
    'El 27 de mayo de 1976 una tormenta convirtió la calle Mayor en un río. Meses después, unos 300 vecinos se encerraron 26 horas en su capilla para pedir soluciones.'
  ],
  buenosaires: [
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/decenas-personas-vuelcan-buenos-aires-celebre-aniversario-20230625204502-nt.html
    'Nació en 1983 en la periferia, entre la vía del tren, la autovía y el río. Los primeros vecinos recibieron las llaves de sus pisos el 6 de junio.',
    // Fuente: http://habitat.aq.upm.es/evbpes/abpes_9.html
    'Se construyó para realojar a unas 350 familias humildes que vivían en casas deterioradas del casco antiguo, cuando se rehabilitó el centro histórico.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20260520/asdecoba-herencia-aristocrata-obrero-pulmon-social-lucha-narcotrafico-salamanca/1003744247823_0.html
    'Aquí nació, con ASDECOBA, el catering Algo Nuevo, en un edificio que había sido picadero de heroína. Empezó con seis comidas al día y hoy prepara 1.200.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20260520/asdecoba-herencia-aristocrata-obrero-pulmon-social-lucha-narcotrafico-salamanca/1003744247823_0.html
    'ASDECOBA empezó llamándose Asociación Cultural Buenos Aires, y juntó en un solo grupo a los vecinos, las familias del colegio, los mayores y los jóvenes.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20201011/emiliano-tapia-proporciona-puestos-narcotrafico-buenos-aires/527447966_0.html
    'Su parroquia, de la Virgen de Nazaret, es también taller y albergue: en 2020 acogía a 36 personas.',
    // Fuente: https://es.wikipedia.org/wiki/Buenos_Aires_(Salamanca)
    'Ha perdido vecinos: tenía 1.326 en 2001 y 907 en 2014.'
  ],
  moriscos: [
    'Su nombre se debe a que lo poblaron moriscos; antes se decía «Morisco». En el siglo XIV formaba parte de la región de Villoria.',
    'En 1877 se inauguró su estación, en la línea de Salamanca a Medina del Campo.'
  ],
  tormes: [
    // Fuente: https://www.ub.edu/geocrit/sn/sn-146(139).htm
    'Nació como polígono de viviendas: el proyecto del Polígono de El Tormes es de 1959, y en 1965 se adjudicó allí el grupo de viviendas San Mateo.',
    // Fuente: https://www.salamanca24horas.com/local/salamanca-suma-nuevo-balcon-urbano-inauguracion-mirador-tormes
    'En la calle Diego Pisador se abrió en 2026 un mirador de la Ruta de los Miradores, con la vista de la ciudad que sale en muchas postales.',
    // Fuente: https://es.wikipedia.org/wiki/Diego_Pisador
    'Esa calle recuerda a Diego Pisador, vihuelista nacido en Salamanca hacia 1510 que publicó en 1552 un Libro de música de vihuela dedicado a Felipe II.',
    // Fuente: https://salamancartvaldia.es/noticia/2020-10-25-el-matadero-municipal-en-la-margen-izquierda-del-rio-tormes-19208
    'En 1891 se abrió en esta orilla del Tormes el Matadero Municipal. Con él se acabó la costumbre de hacer las matanzas en plena calle.',
    // Fuente: https://www.salamancaenelayer.com/2026/06/la-evolucion-del-barrio-san-jose.html
    'Antes de llamarse El Tormes fue el «barrio del Matadero»: sus casas crecieron alrededor del matadero desde los años veinte. El barrio actual nació en 1981.'
  ],
  alcaldes: [
    // Fuente: https://avlosalcaldes.org/quienes-somos/
    // Fuente: https://salamancartvaldia.es/noticia/2022-07-02-nada-avanza-en-el-barrio-los-alcaldes-299683
    'Es uno de los barrios más jóvenes de la ciudad. Sus vecinos ya reclamaban mejoras con Román García al frente en 2022; la asociación vecinal quedó registrada el 7 de julio de 2025 y celebró sus primeras fiestas del 2 al 5 de julio de 2026.',
    // Fuente: https://salamancartvaldia.es/noticia/2022-07-02-nada-avanza-en-el-barrio-los-alcaldes-299683
    'Mezcla grandes bloques de pisos y chalés. En 2022 solo entraba en el barrio una línea de autobús, la 5.',
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/barrio-trastormesino-quiere-coches-circulen-despacio-pasen-20240818201444-nt.html
    'Sus vecinos se unieron a los de Buenos Aires, Chamberí, Tejares y Vistahermosa en el colectivo Uniendo Barrios. Llevan más de veinte años pidiendo que la línea 8 pare en la plaza de Los Alcaldes.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/la-selva-del-parque-de-los-alcaldes-ED13015188
    'En 2008 el Ayuntamiento cedió al Ministerio de Cultura un solar de 6.000 m² del barrio para ampliar el Centro Documental de la Memoria Histórica.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/barrio-alcaldes-busca-nuevos-residentes-20230717172626-nt.html
    'Algunas de sus calles llevan nombre de alcalde, como Alcalde Bravo García o Alcalde Málaga Guerrero.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-centro-de-salamanca-se-vacia-y-crecen-los-barrios-del-oeste-JY8661193
    'Para el Ayuntamiento no es un barrio aparte: en sus estadísticas, sus promociones de viviendas cuentan dentro de Tejares.'
  ],
  vidal: [
    'Debe su nombre a los constructores, Balbino y Manuel, que levantaron sus primeras viviendas.',
    // Fuente: https://www.ub.edu/geocrit/sn/sn-146(139).htm
    'Fue un barrio de viviendas sociales proyectado en 1943 para 400 casas. La primera piedra se puso en junio de 1945 y en 1948 había 170 viviendas.',
    // Fuente: https://www.salamancaenelayer.com/2012/11/avenida-de-portugal.html
    'La avenida de Portugal ocupa el trazado de la antigua vía del tren a Portugal, desviada por Tejares en 1954. En 1967 el terraplén seguía en pie en la plaza del barrio Vidal.',
    // Fuente: https://lacronicadesalamanca.com/329048-vidal-el-barrio-multicultural/
    'Empezó por su cuenta: en 1934 Manuel Vidal, el dueño de los terrenos, se puso a construir casas, y quienes se las compraban también. Nadie pidió licencia ni presentó planos, y el Ayuntamiento no intervino hasta 1938, tras una denuncia.',
    // Fuente: https://lacronicadesalamanca.com/329048-vidal-el-barrio-multicultural/
    'El grupo de casas protegidas lo firmó el arquitecto Francisco Cabrero: viviendas de 58 metros útiles para unas 3.000 personas. Su inauguración oficial fue el 4 de diciembre de 1950.',
    // Fuente: https://lacronicadesalamanca.com/329048-vidal-el-barrio-multicultural/
    'El barrio se levantó junto al Regato del Anís, que bajaba hasta el Tormes por la puerta de los Milagros. Lo de «anís» era pura ironía: olía fatal.'
  ],
  ciudadjardin: [
    // Fuentes: https://www.salamancahoy.es/salamanca/ciudad/ciudad-jardin-barrio-lleva-anos-sonando-calles-20230501135134-nt.html y https://www.ub.edu/geocrit/sn/sn-146(139).htm
    'Se proyectó en los años cuarenta para familias obreras. En 1950 se preparaban 126 viviendas, y a principios de los cincuenta nació con nueve bloques; muchos pisos los ocuparon militares del cuartel de ingenieros.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-01-27-ciudad-jardin-el-barrio-que-surgio-de-una-utopia-fotos-362169
    'Sus vecinos lo llaman el barrio «de las dos mentiras»: ni ciudad ni jardín.',
    // Fuente: https://www.salamancahoy.es/salamanca/ciudad/ciudad-jardin-barrio-lleva-anos-sonando-calles-20230501135134-nt.html
    'En 1973 una inmobiliaria madrileña compró el barrio por nueve millones de pesetas; en 1980 cada piso se vendía por un millón.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-01-27-ciudad-jardin-el-barrio-que-surgio-de-una-utopia-fotos-362169
    'Las casas iban a ir forradas de piedra de Villamayor, pero se quedaron en unas líneas pintadas en la pared que la imitaban. En algunos bloques todavía se ven.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-01-27-ciudad-jardin-el-barrio-que-surgio-de-una-utopia-fotos-362169
    'En los primeros años casi no había luz en la calle, el agua se cogía cada dos días del depósito de detrás del bloque 1 o de la fuente del Cántaro, y el único autobús, el de Villares, pasaba dos veces al día.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-01-27-ciudad-jardin-el-barrio-que-surgio-de-una-utopia-fotos-362169
    'Su parroquia es «una casa hecha capilla». En una Misa del Gallo volvió a sonar un armonio que llevaba unos 50 años mudo: se lo había regalado a los vecinos don Luis, un pastor protestante que vivía en el barrio.'
  ],
  huertaotea: [
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/20180701/huerta-otea-mirador-botanico-rio-tormes/319218877_0.html
    'El nombre viene de una antigua finca: la huerta desde la que se «oteaba» el casco histórico de Salamanca.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/20180701/huerta-otea-mirador-botanico-rio-tormes/319218877_0.html
    'En 1942 la condesa propietaria vendió la finca a su rentero, Valentín Carrasco, que la convirtió en un referente de hortalizas tempranas con invernaderos.',
    // Fuente: https://salamancartvaldia.es/noticia/2023-02-02-huerta-otea-creemos-en-el-barrio-y-apostamos-fuerte-por-el-y-por-sus-habitantes-314741
    'Fue el barrio de Salamanca que más creció en una década: pasó de 2.025 empadronados en 2012 a 2.769 en 2022.',
    'Sus orillas del Tormes son de las que eligen los salmantinos para celebrar el Lunes de Aguas.',
    // Fuente: http://huertaotea.es/los-origenes-del-barrio-la-huerta-otea-centenaria/
    'El camino a la finca ya sale en un plano de Salamanca de 1858. Fue de Agustín Maldonado y Carvajal, marqués de Castellanos, que vivía en el palacio de Tejares, y luego de los condes de Monterrón.'
  ],
  salasbajas: [
    // Fuente: https://www.salamancaenelayer.com/2020/04/riadas-inundaciones-del-tormes-y.html
    'En la riada de diciembre de 1909 las huertas del Arrabal, Salas Bajas, Mambrú y Sotomuñiz quedaron completamente anegadas.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/ya-hay-fecha-aproximada-para-la-entrega-de-los-huertos-urbanos-de-salas-bajas-XI4497088
    'Junto a Salas Bajas hay un parque de 100.000 m² con unos 600 huertos urbanos ecológicos de 45 m², cercados con cantos rodados del río Yeltes.',
    // Fuente: https://deportes.usal.es/sefyd/instalaciones/complejo-deportivo-salas-bajas/
    'La Universidad de Salamanca tiene aquí su complejo deportivo, con pista de atletismo, campo de rugby, fútbol, tenis y pádel.'
  ],
  marin: [
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-centro-de-salamanca-se-vacia-y-crecen-los-barrios-del-oeste-JY8661193
    'Para el Ayuntamiento no es un barrio aparte: en sus estadísticas, Marín I y II cuentan dentro de La Platina.',
    // Fuente: https://lacronicadesalamanca.com/234522-nuevo-proyecto-de-vivienda-protegida-en-el-marin-con-firma/
    'La promoción Jardines del Marín, de 96 viviendas protegidas, es del arquitecto Julio Touza, y su forma imita las curvas del Tormes.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-centro-de-salamanca-se-vacia-y-crecen-los-barrios-del-oeste-JY8661193
    'Es de lo que más crece: su sector, con Huerta Otea, pasó de unos 1.900 vecinos en 2010 a más de 2.700, un 41 % más.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/el-unico-barrio-de-salamanca-que-no-perdio-poblacion-en-2020-CX7132026
    'En 2020, el año de la pandemia, fue el único sector de Salamanca que no perdió habitantes: ganó cinco.',
    // Fuente: https://www.elespanol.com/castilla-y-leon/region/salamanca/20220317/salamanca-transforma-ribera-salas-bajas-marin-corredor/657934362_0.html
    'El proyecto de la ribera le reserva un circuito de running de 1,4 km y arboledas que tapen el ruido de la autovía A-62.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/medio-millar-pisos-toman-forma-cuentagotas-capital-20260516182524-nt.html
    'Sigue creciendo: en mayo de 2026 tenía cuatro promociones con 114 pisos y licencia para el último bloque de la zona, de 31. Se construye rápido porque la urbanización ya está hecha.',
    // Fuente: https://www.aytosalamanca.es/documents/d/guest/b24_c_informacion_complementaria_itinerario4
    'Por sus corredores verdes pasa la Ruta del Tejares Histórico del Ayuntamiento: 4,15 km a los dos lados del Tormes, el 91 % se puede hacer en bici.'
  ],
  montalvos: [
    // Fuente: https://poligonoelmontalvo.com/quienes-somos/
    'El polígono lo promovió el Instituto Nacional de Urbanización y se urbanizó en dos fases, en 1961 y 1977. La primera licencia para una nave se pidió en 1966.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-11-06-el-montalvo-i-compromiso-servicios-y-reivindicaciones-para-seguir-avanzando-378910
    'Pasa por ser el polígono más antiguo de la provincia, y lo gestionan a medias los ayuntamientos de Salamanca y Carbajosa de la Sagrada.',
    // Fuente: https://poligonoelmontalvo.com/quienes-somos/
    'Sus empresarios se organizaron pronto: su asociación se fundó el 27 de abril de 1972.',
    // Fuente: https://salamancartvaldia.es/noticia/2025-11-06-salamanca-un-tablero-industrial-con-una-treintena-de-poligonos-379716
    'Hoy tiene tres fases, Montalvo I, II y III, con más de 135 hectáreas y más de 600 empresas, sobre todo de logística, fábricas, comercio y servicios.',
    // Fuente: https://noticiassalamanca.com/cultura/escultura-poligono-industrial-el-montalvo-ii/
    'El Montalvo II lo inauguró Juan José Lucas, presidente de la Junta, el 13 de noviembre de 1991. Lo recuerda una escultura de piedra colocada en 1993.'
  ]
};
// Leyendas: { idZona: [párrafo, ...] }
export const LEYENDAS = {
  castmoriscos: [
    // Fuente: https://castellanosdemoriscos.es/opencms/opencms/municipio/ferias-y-fiestas/
    'Cuenta la tradición que, cuando los franceses ocuparon Salamanca en la Guerra de la Independencia, un vecino escondió a tiempo la talla del Cristo de las Batallas y la libró del saqueo. Por eso su fiesta está tan arraigada. Antes era en junio, pero chocaba con la recogida de las lentejas y pasó a agosto.'
  ],
  centro: [
    // Fuentes: https://es.wikipedia.org/wiki/Torre_del_Clavero y https://www.terranostrum.es/turismo/torre-del-clavero-salamanca
    'Se cuenta que, para acabar con las luchas de los bandos, los Reyes Católicos mandaron desmochar las torres de los nobles. La del Clavero se libró; la de la Casa de las Conchas quedó mucho más baja.',
    'San Martín partió su capa para compartirla con un mendigo y esa noche soñó con Cristo vestido con esa mitad. La media capa se guardó como reliquia y de ella vendría la palabra «capilla». La escena está sobre la puerta del Obispo de la Plaza Mayor, junto a su iglesia del Corrillo.',
    'El milagro del Pozo Amarillo: en esta calle, san Juan de Sahagún salvó a un niño que se había caído a un pozo. Una lápida lo recuerda.',
    'Cuenta la tradición que en 1706, en la Guerra de Sucesión, los salmantinos se encomendaron a la Virgen de la Vega y rechazaron a las tropas portuguesas; como premio, Felipe V habría concedido a la ciudad su Plaza Mayor.',
    // Fuente: https://salamanca.es/que-ver/monumentos/teatro-liceo
    'La maldición del Liceo: se dice que, el día que se llene el teatro entero, ocurrirá una desgracia. Por eso, cuentan, siempre quedan algunas butacas sin vender.'
  ],
  univ: [
    // Fuente: https://es.wikipedia.org/wiki/Casa_de_las_Conchas
    'Las flores de lis de los Maldonado: cuenta la leyenda que su antepasado Aldana venció en duelo al duque de Normandía, y el rey de Francia le dejó llevar la flor de lis diciendo «cette fleur de plat est maldonnée». Aldana, que no sabía francés, creyó que le daba un apellido y desde entonces se llamaron Maldonado.',
    // Fuente: https://www.lagacetadesalamanca.es/salamanca/pequeno-cristo-acompano-cid-campeador-20261204170112-nt.html
    'El Cristo de las Batallas, en la cabecera de la Catedral Nueva, es según la tradición el que acompañaba al Cid: antes de cada batalla, él y sus hombres se encomendaban a esta pequeña talla románica en las misas del obispo Jerónimo, que llegó a Salamanca en 1102.',
    'La Casa de las Conchas: dicen que bajo una de sus conchas hay escondido un tesoro en monedas de oro.',
    'Calle Tentenecio: un toro bravo escapado iba a embestir a san Juan de Sahagún, patrón de la ciudad, que le dijo «Tente, necio» y el animal se amansó.',
    'El Huerto de Calixto y Melibea, junto a la Casa Lis, es el jardín donde la tradición sitúa los amores de «La Celestina».'
  ],
  sanvicente: [
    'Cuentan Plutarco y Polieno que, cuando Aníbal tomó Salmantica, dejó salir a sus habitantes sin armas. Las mujeres escondieron espadas bajo la ropa, los hombres plantaron cara y Aníbal, admirado, les devolvió la ciudad.'
  ],
  sanjuan: [
    'María la Brava: en el siglo XV la ciudad estaba partida en dos bandos. Cuando mataron a los dos hijos de María de Monroy, ella persiguió a los asesinos hasta Portugal y volvió con sus cabezas para dejarlas en la tumba de sus hijos. Su casa está en la plaza de los Bandos.',
    'La tradición dice que san Vicente Ferrer predicó en esta iglesia, desde un púlpito que ya no existe.',
    'Santa Teresa vivió entre 1570 y 1574 en la casa de la calle Condes de Crespo Rascón, mientras fundaba aquí su séptimo convento de carmelitas descalzas. La tradición la tiene por el lugar donde se inspiró el «Vivo sin vivir en mí».'
  ],
  tenerias: [
    'La Puerta de los Milagros: se creía que el agua de su arroyo curaba el mal de ojo, y que allí rondaba un fantasma.',
    'En la Peña Celestina estuvo el alcázar de la ciudad y, junto a él, el barrio judío medieval.'
  ],
  ursulas: [
    'La Casa de las Muertes: sus calaveras de la fachada y un crimen de cuatro personas en el siglo XIX le dieron nombre; la calle Bordadores llegó a llamarse «de las Muertes».',
    'Se dice que el conde de Monterrey mandó excavar un túnel bajo la plaza hasta el convento de las Agustinas para visitar en secreto a su hija, priora de clausura. Nunca se ha demostrado.'
  ],
  arrabal: [
    'El Lazarillo y el verraco: en el primer capítulo de la novela, el ciego manda al niño acercar la oreja al toro de piedra del Puente Romano y le golpea la cabeza contra él.',
    'La víspera de Pentecostés, la romería de la Virgen de la Encarnación sale de aquí; una semana después le toca a la Virgen de la Salud, en Tejares.',
    // Fuente: https://es.wikipedia.org/wiki/Puente_romano_de_Salamanca
    'La creencia popular decía que el puente lo levantó Hércules y que Trajano lo reconstruyó.',
    'Se cuenta que un pastor dio con los restos del puente antiguo al ver a un toro rascarse contra un árbol en la orilla. Por eso el escudo de la ciudad lleva el puente, el toro y el árbol.'
  ],
  tejares: [
    'Lunes de Aguas: según la tradición, en Cuaresma las mujeres de la mancebía eran desterradas a Tejares; el lunes tras la Pascua los estudiantes cruzaban a recibirlas y merendaban hornazo. Así nació la fiesta.',
    'El Lazarillo dice que nació «dentro del río Tormes», en una aceña de Tejares donde trabajaba su padre.',
    // Fuente: https://es.wikipedia.org/wiki/Tejares
    'Según la tradición, la Virgen de la Salud apareció en una gruta junto al puente de la Salud.'
  ],
  sanesteban: [
    'La Cueva de Salamanca: en la cripta de la antigua iglesia de San Cebrián, el diablo enseñaba magia a grupos de siete alumnos durante siete años, y uno debía quedarse a su servicio. El marqués de Villena escapó, pero perdió su sombra.'
  ],
  fontana: [
    'Cuenta la leyenda que la talla de la Virgen de la Vega, patrona de Salamanca, llegó desde Constantinopla. Era la titular del monasterio de Santa María de la Vega, cuyas ruinas están en este barrio; hoy preside el altar mayor de la Catedral Vieja.'
  ],
  sancti: [
    // Fuente: https://es.wikipedia.org/wiki/Iglesia_de_Sancti_Spiritus_(Salamanca)
    'Sobre la puerta de la iglesia, una pizarra cuenta una leyenda apócrifa sobre la fundación del templo y los privilegios que consiguió. Encima, en el frontón, Santiago cabalga en la legendaria batalla de Clavijo.'
  ],
  sancristobal: [
    // Fuente: https://www.salamancaenelayer.com/2012/08/plaza-de-san-cristobal.html
    'Cuentan las crónicas que en 1412 san Vicente Ferrer vino a predicar a San Cristóbal y acudió tanta gente que tuvo que hacerlo en la plazuela, porque en la iglesia no cabían. En 1910 todavía había allí una cruz que lo recordaba.'
  ],
  santamarta: [
    // Fuente: https://salamancartvaldia.es/noticia/2026-06-04-santa-marta-revive-su-historia-con-la-semana-de-las-carbajalas-391864
    'La leyenda de la Tarasca: la patrona, santa Marta, amansó a este monstruo solo con la oración y el cordón de su vestido. En 2026 el pueblo la representó en su Semana Cultural de Las Carbajalas.',
    // Fuente: https://www.lagacetadesalamanca.es/provincia/leyenda-quinciano-cobra-vida-santa-marta-tormes-20240202110008-ga.html
    'Quinciano, cuenta la leyenda, se enamoró de santa Águeda y, cuando ella lo rechazó, mandó cortarle un pecho y torturarla hasta la muerte. Cada año las Águedas del pueblo hacen un muñeco suyo y lo queman la víspera de la santa, una costumbre que viene al menos de finales del siglo XIX.'
  ]
};
// Fotos: { idZona: [ruta en img/, pie con autor y licencia] }. El texto hasta «. Foto» se usa como texto alternativo.
export const FOTOS = {
  vidal: [
    'img/vidal.jpg',
    'Biblioteca municipal del barrio Vidal. Foto: Biblioteca Torrente Ballester · CC BY-SA 3.0 · Wikimedia Commons'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  capuchinos: [
    'img/capuchinos.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  huertaotea: [
    'img/huertaotea.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  buenosaires: [
    'img/buenosaires.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  vega: [
    'img/vega.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  marin: [
    'img/marin.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  // Ortofoto PNOA (WMS https://www.ign.es/wms-inspire/pnoa-ma): no hay fotos libres del barrio en Commons (nov. 2026)
  alcaldes: [
    'img/alcaldes.jpg',
    'Vista aérea del barrio, con su límite marcado. Foto: PNOA © Instituto Geográfico Nacional · CC BY 4.0 · scne.es'
  ],
  tejares: [
    'img/tejares.jpg',
    'Antigua estación de Tejares-Chamberí. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  labradores: [
    'img/labradores.jpg',
    'Mercado de San Juan. Foto: Mentxuwiki · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  chinchibarra: [
    'img/chinchibarra.jpg',
    'Parque Würzburg. Foto: Mentxuwiki · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  moriscos: [
    'img/moriscos.jpg',
    'Iglesia de San Pedro Apóstol. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  castmoriscos: [
    'img/castmoriscos.jpg',
    'Iglesia de San Esteban. Foto: Victor · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  villamayor: [
    'img/villamayor.jpg',
    'Pórtico de la iglesia de San Miguel Arcángel. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  cabrerizos: [
    'img/cabrerizos.jpg',
    'Iglesia de San Vicente Mártir. Foto: Rebe de Winter · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  carbajosa: [
    'img/carbajosa.jpg',
    'Iglesia de Nuestra Señora de la Asunción. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  villares: [
    'img/villares.jpg',
    'Iglesia de San Silvestre. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  pelabravo: [
    'img/pelabravo.jpg',
    'Ruinas del castillo de la Torre Mocha, en Naharros del Río, antes de su derribo en 2025. Foto: Ramajero · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  aldeatejada: [
    'img/aldeatejada.jpg',
    'Iglesia de Santiago Apóstol. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  castvilliquera: [
    'img/castvilliquera.jpg',
    'Iglesia de San Juan Bautista. Foto: José Antonio Gil Martínez · CC BY 2.0 · Wikimedia Commons'
  ],
  sanvicente: [
    'img/sanvicente.jpg',
    'Patio del Colegio del Arzobispo Fonseca. Foto: José Luis Filpo Cabana · CC BY 3.0 · Wikimedia Commons'
  ],
  santotomas: [
    'img/santotomas.jpg',
    'Ábsides de la iglesia de Santo Tomás Cantuariense. Foto: Zarateman · CC0 · Wikimedia Commons'
  ],
  alamedilla: [
    'img/alamedilla.jpg',
    'Parque de la Alamedilla. Foto: Björn Láczay · CC BY-SA 2.0 · Wikimedia Commons'
  ],
  rollo: ['img/rollo.jpg', 'Museo del Comercio y la Industria. Foto: Zarateman · CC0 · Wikimedia Commons'],
  tenerias: [
    'img/tenerias.jpg',
    'Iglesia de Santiago, junto al Puente Romano. Foto: Superchilum · CC BY-SA 3.0 es · Wikimedia Commons'
  ],
  doninos: [
    'img/doninos.jpg',
    'Iglesia de Santo Domingo de Guzmán. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  sanbernardo: [
    'img/sanbernardo.jpg',
    'Arco del Campus Miguel de Unamuno. Foto: Ensalman · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  centro: ['img/centro.jpg', 'Plaza Mayor. Foto: Anual · CC BY-SA 4.0 · Wikimedia Commons'],
  univ: ['img/univ.jpg', 'Fachada de las Escuelas Mayores. Foto: Zarateman · CC0 · Wikimedia Commons'],
  sanesteban: [
    'img/sanesteban.jpg',
    'Fachada del Convento de San Esteban. Foto: Zarateman · CC0 · Wikimedia Commons'
  ],
  arrabal: [
    'img/arrabal.jpg',
    'Puente Romano y catedral. Foto: Josep Maria Viñolas Esteva · CC BY 4.0 · Wikimedia Commons'
  ],
  ursulas: ['img/ursulas.jpg', 'Convento de las Úrsulas. Foto: Zarateman · CC0 · Wikimedia Commons'],
  sancristobal: [
    'img/sancristobal.jpg',
    'Iglesia de San Cristóbal. Foto: Zarateman · CC0 · Wikimedia Commons'
  ],
  sancti: [
    'img/sancti.jpg',
    'Iglesia de Sancti-Spíritus. Foto: Zarateman · dominio público · Wikimedia Commons'
  ],
  sanjuan: ['img/sanjuan.jpg', 'Iglesia de San Juan de Barbalos. Foto: Zarateman · CC0 · Wikimedia Commons'],
  glorieta: [
    'img/glorieta.jpg',
    'Plaza de toros de La Glorieta. Foto: Ytha67 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  estacion: [
    'img/estacion.jpg',
    'Fachada de la estación de tren (Vialia). Foto: Vivir el tren · CC BY 2.0 · Wikimedia Commons'
  ],
  carmelitas: [
    'img/carmelitas.jpg',
    'Murales de la Galería Urbana del Barrio del Oeste. Foto: MAngeluX · CC BY 2.0 · Wikimedia Commons'
  ],
  hospitales: [
    'img/hospitales.jpg',
    'Nuevo Hospital Universitario de Salamanca. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  platina: [
    'img/platina.jpg',
    'Instituto de Neurociencias de Castilla y León (INCYL). Foto: davidbenito · CC BY-SA 2.0 · Wikimedia Commons'
  ],
  salesas: [
    'img/salesas.jpg',
    'Parroquia de María Mediadora, en el paseo de Torres Villarroel. Foto: Zarateman · CC0 · Wikimedia Commons'
  ],
  prosperidad: [
    'img/prosperidad.jpg',
    'Parroquia del Milagro de San José. Foto: Zarateman · CC BY-SA 3.0 · Wikimedia Commons'
  ],
  delicias: [
    'img/delicias.jpg',
    'Iglesia de San Isidro de las Esclavas, en el paseo del Rollo. Foto: Zarateman · CC0 · Wikimedia Commons'
  ],
  carrascal: [
    'img/carrascal.jpg',
    'Iglesia de San Pedro Apóstol. Foto: Malopez 21 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  santamarta: [
    'img/santamarta.jpg',
    'Iglesia parroquial de Santa Marta de Tormes. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  montalvos: [
    'img/montalvos.jpg',
    'Carteles de salida de Salamanca y entrada a Carbajosa, entre las naves del polígono. Foto: Mentxuwiki · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  carmen: [
    'img/carmen.jpg',
    'Busto de don Jesús García Rodríguez, párroco del barrio, puesto por suscripción popular en 2004. Foto: Mapper59 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  blanco: [
    'img/blanco.jpg',
    'Casas bajas en la calle San Pascasio, en 2015. Foto: r2hox · CC BY-SA 2.0 · Wikimedia Commons'
  ],
  alambres: [
    'img/alambres.jpg',
    'Mural del proyecto de arte urbano «Rutas centrífugas» en una casa del barrio, en 2015. Foto: r2hox · CC BY-SA 2.0 · Wikimedia Commons'
  ],
  vistahermosa: [
    'img/vistahermosa.jpg',
    'Aula al aire libre del arroyo del Zurguén, al pie del cerro. Foto: Mapper59 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  fontana: [
    'img/fontana.jpg',
    'Arcos del monasterio de Santa María de la Vega en 1891. Foto: J. Laurent · dominio público · Wikimedia Commons'
  ],
  garridosur: [
    'img/garridosur.jpg',
    'Mural de un ojo en la glorieta del Coronel Antonio Heredero Gil. Foto: Emilio J. Rodríguez Posada · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  garridonorte: [
    'img/garridonorte.jpg',
    'Pabellón Multiusos Sánchez Paraíso. Foto: inventoprod · CC BY-SA 3.0 · Wikimedia Commons'
  ],
  ciudadjardin: [
    'img/ciudadjardin.jpg',
    'Facultad de Bellas Artes. Foto: Andrea Ferrero7 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  sanisidro: [
    'img/sanisidro.jpg',
    'Centro Municipal Integrado de la plaza de Trujillo. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  puenteladrillo: [
    'img/puenteladrillo.jpg',
    'Busto de Tomás Bretón. Foto: Mapper59 · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  tormes: [
    'img/tormes.jpg',
    'Paseo a orillas del Tormes, frente a la catedral. Foto: Gabriel Fdez. · CC BY 2.0 · Wikimedia Commons'
  ],
  chamberi: [
    'img/chamberi.jpg',
    'Antiguo silo de cereales. Foto: Rodelar · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  salasbajas: [
    'img/salasbajas.jpg',
    'Restos de una antigua noria junto al arroyo del Zurguén. Foto: FLAVIVSAETIVS · CC BY-SA 4.0 · Wikimedia Commons'
  ],
  zurguen: ['img/zurguen.jpg', 'Iglesia de la Sagrada Familia. Foto: roquic · CC BY 3.0 · Wikimedia Commons'],
  teso: [
    'img/teso.jpg',
    'Parador de Salamanca. Foto: Michael Stallbaum · dominio público · Wikimedia Commons'
  ],
  sanjose: [
    'img/sanjose.jpg',
    'Parque y campos de deporte junto a la Vía Helmántica. Foto: pictures Jettcom · CC BY 3.0 · Wikimedia Commons'
  ],
  pizarrales: [
    'img/pizarrales.jpg',
    'Monumento a San Marcelino Champagnat. Foto: Hovallef · CC BY-SA 4.0 · Wikimedia Commons'
  ]
};
// Dónde comer: { idZona: [{ n: nombre, t: tipo de cocina, a: dirección, p: descripción, s: fuente y fecha }] }
export const DONDE_COMER = {
  univ: [
    {
      n: 'El Huerto de Doña Deseada',
      t: 'Cocina de autor',
      a: 'Calle Gibraltar 8-18 (Patio Chico)',
      p: 'Detrás de la Catedral, con ventanal al Patio Chico.',
      s: 'Guía Repsol 2026, recomendado'
    },
    {
      n: 'Corte y Cata',
      t: 'Restaurante',
      a: 'Calle Libreros 2',
      p: 'Frente a la fachada de la Universidad.',
      s: 'Guía Repsol 2026, recomendado'
    },
    {
      n: 'La Taberna de Libreros',
      t: 'Taberna',
      a: 'Calle Libreros 24',
      p: 'En la calle de la Universidad.',
      s: 'Guía Repsol 2026, recomendado'
    }
  ],
  centro: [
    {
      n: 'ConSentido',
      t: 'Restaurante',
      a: 'Plaza del Mercado 8-10',
      p: 'Con dos Soles, uno de los tres mejores de la ciudad para la guía.',
      s: 'Guía Repsol 2026 (2 Soles)'
    },
    {
      n: 'Bambú',
      t: 'Restaurante',
      a: 'Calle Prior',
      p: 'El único de la capital con Bib Gourmand en la Guía Michelin 2026, por su relación calidad-precio.',
      s: 'Guía Michelin 2026'
    },
    {
      n: 'Mesón Cervantes',
      t: 'Mesón',
      a: 'Plaza Mayor',
      p: 'Con vistas a la Plaza Mayor, reconocido como «casa de toda la vida».',
      s: 'Guía Repsol, Soletes con Solera 2024'
    },
    {
      n: 'Winelovers',
      t: 'Vinos y tapas',
      a: 'Calle Íscar Peyra 5',
      p: '4,7 en Tripadvisor con unas 600 opiniones, en pleno casco.',
      s: 'Tripadvisor, oct. 2026'
    }
  ],
  sanvicente: [
    {
      n: 'Víctor Gutiérrez',
      t: 'Alta cocina',
      a: 'Calle Empedrada, 4',
      p: 'Una estrella Michelin y dos Soles Repsol: uno de los mejores de la ciudad.',
      s: 'Guía Michelin 2026 (1 estrella) y Guía Repsol (2 Soles)'
    }
  ],
  ursulas: [
    {
      n: 'Pascua',
      t: 'Restaurante',
      a: 'Plaza de Monterrey 2 (hotel Eunice)',
      p: 'Un Sol Repsol desde la guía de 2026.',
      s: 'Guía Repsol 2026 (1 Sol)'
    }
  ],
  sancti: [
    {
      n: 'Vida y Comida',
      t: 'Restaurante',
      a: 'Plaza de Santa Eulalia 11',
      p: 'A un paso de la iglesia de Sancti-Spíritus.',
      s: 'Guía Repsol 2026, recomendado'
    },
    {
      // Calle Pozo Hilera, 8: está en Sancti-Spíritus, no en Garrido Norte (OpenStreetMap)
      n: 'Café Bar Japonés Aí',
      t: 'Bar',
      a: 'Calle Pozo Hilera, 8',
      p: 'Bar japonés con 7,5 sobre 10 en Gastroranking y unas 2.300 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  sanesteban: [
    {
      n: 'En la Parra',
      t: 'Restaurante',
      a: 'Calle San Pablo 80',
      p: 'Con un Sol desde 2021, frente al convento de San Esteban.',
      s: 'Guía Repsol 2026 (1 Sol)'
    },
    {
      n: 'Vinodiario',
      t: 'Mediterránea',
      a: 'Plaza Basilios 1',
      p: '4,7 en Tripadvisor con unas 3.700 opiniones.',
      s: 'Tripadvisor, oct. 2026'
    },
    {
      n: 'Ment',
      t: 'Restaurante',
      a: 'Calle San Pablo 80-82',
      p: 'El restaurante del chef Óscar Calleja.',
      s: 'Guía Repsol 2026, recomendado'
    }
  ],
  salesas: [
    {
      n: 'Mesón Los Faroles',
      t: 'Bar de pinchos',
      a: 'Calle Van Dyck 26',
      p: 'En la calle de los pinchos, barato y con 4,3 en Tripadvisor (unas 470 opiniones).',
      s: 'Tripadvisor, oct. 2026'
    }
  ],
  garridosur: [
    {
      // Calle Ayala, 3: en Garrido Sur (OpenStreetMap); restaurante de un tenedor (Turismo de Castilla y León)
      n: 'Restaurante Orquídea',
      t: 'Restaurante',
      a: 'Calle Ayala, 3',
      p: '8,4 sobre 10 en Gastroranking con unas 2.100 opiniones de Google y Tripadvisor.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  garridonorte: [
    {
      // Avenida de los Cedros, 30: en Garrido Norte, no en Garrido Sur (OpenStreetMap, web del bar)
      n: 'Café Bar Leyma',
      t: 'Bar de barrio',
      a: 'Avenida de los Cedros, 30',
      p: 'Montaditos, tostas, hamburguesas y torreznos; 4,6 sobre 5 en Google con unas 1.150 opiniones.',
      s: 'web del bar y Gastroranking, oct. 2026'
    }
  ],
  estacion: [
    {
      n: 'Orquídea',
      t: 'Mediterránea y española',
      a: 'A unos 650 m de la estación de tren',
      p: '4,2 en Tripadvisor con unas 300 opiniones; es de los más cercanos a la estación.',
      s: 'Tripadvisor, oct. 2026'
    }
  ],
  tejares: [
    {
      n: 'Restaurante Cala Fornells',
      t: 'Mediterránea',
      a: 'A unos 300 m de la estación de Tejares-Chamberí',
      p: 'El mejor valorado de los que hay junto a la estación: 4,2 en Tripadvisor con unas 600 opiniones.',
      s: 'Tripadvisor, oct. 2026'
    }
  ],
  teso: [
    {
      n: 'Pucela',
      t: 'Cocina tradicional',
      a: 'Carretera de Béjar',
      p: 'Carnes, pescados y cochinillo, con vistas a la ciudad. Conviene reservar.',
      s: 'Guía Repsol 2026, recomendado'
    }
  ],
  santamarta: [
    {
      n: 'El Trashoguero',
      t: 'Cocina tradicional',
      a: 'Avenida de Madrid',
      p: 'Famoso por sus carnes y croquetas: 8,7 sobre 10 con unas 940 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  villares: [
    {
      n: 'Asador Los Arcos',
      t: 'Asador',
      a: 'Ronda Marte 98, polígono Los Villares',
      p: '8,2 sobre 10 con unas 3.800 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  cabrerizos: [
    {
      n: 'Izurpi',
      t: 'Cocina tradicional',
      a: 'Calle Constitución 17',
      p: 'Muy valorado por su menú degustación: 4,6 sobre 5 en Google con unas 890 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  aldeatejada: [
    {
      n: 'Bar Mati',
      t: 'Bar de tapas',
      a: 'Avenida de la Peña de Francia, 53',
      p: 'Más de 50 años en el pueblo: callos, morro, oreja, chanfaina y paellas, con terraza en verano.',
      s: 'Salamanca en Bandeja, oct. 2026'
    }
  ],
  sancristobal: [
    {
      n: 'Sibuya Urban Sushi Bar',
      t: 'Japonesa',
      a: 'Gran Vía, 58',
      p: 'El mejor valorado de la zona en Gastroranking: 8,8 sobre 10 con unas 5.200 opiniones. Precio medio: 20 a 30 €.',
      s: 'Gastroranking, oct. 2026'
    },
    {
      n: 'El Alquimista',
      t: 'Restaurante',
      a: 'Plaza de San Cristóbal, 6',
      p: 'Otro de los mejor valorados de la zona en Gastroranking: 8,6 sobre 10 con unas 2.500 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  montalvos: [
    {
      n: 'Arrocería Eider',
      t: 'Restaurante',
      a: 'Calle Laguna Negra, 84',
      p: 'El mejor valorado de la zona en Gastroranking: 8,6 sobre 10 con unas 1.200 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  carmelitas: [
    {
      n: 'La Tertulia Venezolana',
      t: 'Bar de copas',
      a: 'Avenida de Portugal, 131',
      p: 'El mejor valorado de la zona en Gastroranking: 8,5 sobre 10 con unas 710 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  blanco: [
    {
      n: 'Bar Hamburgo II',
      t: 'Bar',
      a: 'Calle Bachiller Sansón Carrasco, 12',
      p: 'El mejor valorado de la zona en Gastroranking: 8,5 sobre 10 con unas 300 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  arrabal: [
    {
      n: 'Baobar SteakHouse',
      t: 'Asador',
      a: 'A unos 100 m del Puente Romano',
      p: 'El mejor valorado de la zona en Gastroranking: 8,5 sobre 10 con unas 980 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  sanjose: [
    {
      n: 'Restaurante Guinaldo',
      t: 'Restaurante',
      a: 'Avenida Hilario Goyenechea, 17',
      p: 'El mejor valorado de la zona en Gastroranking: 8,5 sobre 10 con unas 1.800 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  sanbernardo: [
    {
      n: 'La Tabernita',
      t: 'Bar',
      a: 'Calle Arapiles, 47',
      p: 'El mejor valorado de la zona en Gastroranking: 8,4 sobre 10 con unas 520 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  labradores: [
    {
      n: 'Mey Wei Yuan',
      t: 'China',
      a: 'Calle Dimas Madariaga, 38',
      p: 'El mejor valorado de la zona en Gastroranking: 8,2 sobre 10 con unas 970 opiniones.',
      s: 'Gastroranking, oct. 2026'
    },
    {
      n: 'Angus Deli',
      t: 'Restaurante',
      a: 'Calle Río Tormes',
      p: 'Otro de los mejor valorados de la zona en Gastroranking: 8,3 sobre 10 con unas 440 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  sanjuan: [
    {
      n: "Restaurante Veggie Sue's",
      t: 'Restaurante',
      a: 'Calle Condes de Crespo Rascón, 12',
      p: 'El mejor valorado de la zona en Gastroranking: 8,3 sobre 10 con unas 410 opiniones.',
      s: 'Gastroranking, oct. 2026'
    },
    {
      n: '269 Gastro Vegan',
      t: 'Restaurante',
      a: 'Calle Condes de Crespo Rascón, 11',
      p: 'Otro de los mejor valorados de la zona en Gastroranking: 8,1 sobre 10 con unas 1.400 opiniones. Precio medio: 30 a 45 €.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  tormes: [
    {
      n: 'Bar Torres II',
      t: 'Cafetería',
      a: 'Plaza Maestro Tárrega, 7',
      p: 'El mejor valorado de la zona en Gastroranking: 8,3 sobre 10 con unas 220 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  vidal: [
    {
      n: 'Crepería Volare',
      t: 'Restaurante',
      a: 'Paseo Doctor Torres Villarroel 37',
      p: 'El mejor valorado de la zona en Gastroranking: 8,0 sobre 10 con unas 460 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  rollo: [
    {
      n: 'OS-DA-MA',
      t: 'Restaurante',
      a: 'Calle Pintor González Ubierna, 1',
      p: 'El mejor valorado de la zona en Gastroranking: 7,9 sobre 10 con unas 160 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  delicias: [
    {
      n: 'Café Bar Jintena’s',
      t: 'Bar',
      a: 'Calle Bolivia, 21',
      p: 'El mejor valorado de la zona en Gastroranking: 7,9 sobre 10 con unas 220 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  prosperidad: [
    {
      // Calle Núñez de Zamora, 1: en Prosperidad (OpenStreetMap)
      n: 'Bar la Cantina',
      t: 'Bar de tapas',
      a: 'Calle Núñez de Zamora, 1',
      p: 'Tapas y pinchos con terraza: 4,3 sobre 5 en Google con unas 240 opiniones, según Gastroranking.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  fontana: [
    {
      n: 'Cafetería Con Pan y Vino',
      t: 'Bar',
      a: 'Calle Jardines, 12-22',
      p: 'El mejor valorado de la zona en Gastroranking: 7,8 sobre 10 con unas 200 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  glorieta: [
    {
      n: 'Tristan',
      t: 'Restaurante',
      a: 'Avenida Agustinos Recoletos, 44',
      p: 'El mejor valorado de la zona en Gastroranking: 7,7 sobre 10 con unas 2.700 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  pizarrales: [
    {
      n: 'La Plazzoletta de Merino',
      t: 'Restaurante',
      a: 'Calle Federico de Onís, 42',
      p: 'El mejor valorado de la zona en Gastroranking: 7,6 sobre 10 con unas 130 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  chamberi: [
    {
      n: 'Restaurante El Caracol del Bierzo',
      t: 'Restaurante',
      a: 'Avenida de Lasalle, 91',
      p: 'El mejor valorado de la zona en Gastroranking: 7,4 sobre 10 con unas 1.900 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  santotomas: [
    {
      n: 'Bar Le Cantine',
      t: 'Bar',
      a: 'Paseo de Canalejas, 103',
      p: 'El mejor valorado de la zona en Gastroranking: 7,4 sobre 10 con unas 73 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  chinchibarra: [
    {
      n: 'Bar El Duende',
      t: 'Bar',
      a: 'Avenida de Federico Anaya, 49',
      p: 'El mejor valorado de la zona en Gastroranking: 7,4 sobre 10 con unas 320 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  sanisidro: [
    {
      n: 'Bar San-mar',
      t: 'Bar de copas',
      a: 'Paseo del Rollo, 44',
      p: 'El mejor valorado de la zona en Gastroranking: 7,0 sobre 10 con unas 74 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  villamayor: [
    {
      n: 'Bar La Fragua',
      t: 'Bar',
      a: 'Carretera SA-300, 25',
      p: 'El mejor valorado de la zona en Gastroranking: 7,8 sobre 10 con unas 220 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  carbajosa: [
    {
      n: 'El Montalvo',
      t: 'Restaurante',
      a: 'Calle Newton, 36',
      p: 'El mejor valorado de la zona en Gastroranking: 8,1 sobre 10 con unas 990 opiniones.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  castmoriscos: [
    {
      n: 'Mesón Castellano',
      t: 'Restaurante',
      a: 'Carretera de Valladolid, 4-6',
      p: 'El mejor valorado de la zona en Gastroranking: 8,3 sobre 10 con unas 2.800 opiniones. Precio medio: 30 a 45 €.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  capuchinos: [
    {
      n: 'Mesón Borgoña',
      t: 'Mesón',
      a: 'Avenida de los Agustinos Recoletos, 99',
      p: 'Mesón de barrio con terraza: 6,7 sobre 10 en Gastroranking con unas 420 opiniones. Destacan sus pinchos, sobre todo el de tortilla, y los desayunos.',
      s: 'Gastroranking, oct. 2026'
    }
  ],
  puenteladrillo: [
    {
      // https://gastroranking.es/r/bar-casa-pato_271504/
      n: 'Bar Casa Pato',
      t: 'Bar',
      a: 'Calle Jesús Arambarri, 202',
      p: 'El mejor valorado del barrio en Gastroranking: 9 sobre 10 con unas 490 opiniones.',
      s: 'Gastroranking, nov. 2026'
    }
  ],
  vega: [
    {
      // https://gastroranking.es/r/bar-madronal_275166/
      n: 'Bar Madroñal',
      t: 'Bar',
      a: 'Plaza Virgen de la Vega, 9',
      p: 'En la plaza del barrio. 8,8 sobre 10 en Gastroranking con unas 150 opiniones.',
      s: 'Gastroranking, nov. 2026'
    }
  ],
  huertaotea: [
    {
      // https://gastroranking.es/r/pituca_297674/
      n: 'Pituca',
      t: 'Bar',
      a: 'Avenida Tinamar, 14',
      p: '8,4 sobre 10 en Gastroranking con unas 55 opiniones.',
      s: 'Gastroranking, nov. 2026'
    }
  ],
  salasbajas: [
    {
      // https://gastroranking.es/r/bar-lorenzo-3_274909/
      n: 'Bar Lorenzo',
      t: 'Bar',
      a: 'Paseo Luis Cortés, 28',
      p: '8,2 sobre 10 en Gastroranking con unas 200 opiniones.',
      s: 'Gastroranking, nov. 2026'
    }
  ],
  zurguen: [
    {
      // https://gastroranking.es/r/fenix_12800/
      n: 'Fenix',
      t: 'Restaurante',
      a: 'Calle Saavedra y Fajardo, 96',
      p: 'El mejor valorado del barrio en Gastroranking: 7 sobre 10 con unas 790 opiniones.',
      s: 'Gastroranking, nov. 2026'
    }
  ]
};
// Zonas colocadas con una coordenada exacta; el resto lleva el aviso «Posición aproximada»
export const POSICION_EXACTA = new Set([
  'sanvicente',
  'tenerias',
  'santotomas',
  'labradores',
  'salesas',
  'garridosur',
  'garridonorte',
  'chinchibarra',
  'glorieta',
  'alamedilla',
  'fontana',
  'delicias',
  'sanisidro',
  'prosperidad',
  'rollo',
  'puenteladrillo',
  'carmelitas',
  'sanbernardo',
  'carmen',
  'vidal',
  'pizarrales',
  'blanco',
  'capuchinos',
  'platina',
  'arrabal',
  'tormes',
  'chamberi',
  'tejares',
  'buenosaires',
  'alambres',
  'zurguen',
  'vistahermosa',
  'vega',
  'teso',
  'sanjose',
  'marin',
  'alcaldes',
  'montalvos',
  'univ',
  'ursulas',
  'sanesteban',
  'estacion',
  'hospitales',
  'villamayor',
  'aldeatejada',
  'villares',
  'cabrerizos',
  'santamarta',
  'carbajosa',
  'doninos',
  'carrascal',
  'pelabravo',
  'moriscos',
  'castmoriscos',
  'castvilliquera',
  'centro',
  'sancti',
  'sanjuan',
  'sancristobal'
]);
