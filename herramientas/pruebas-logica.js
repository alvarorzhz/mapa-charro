// Pruebas rápidas de la lógica que solo calcula (fechas, rachas, agenda, sol, sw.js), sin navegador: tardan menos de
// un segundo y van antes de las del navegador (herramientas/pruebas.js), que tardan minutos.
// Uso, desde la raíz del repositorio:  node herramientas/pruebas-logica.js
// Carga con vm los datos y los scripts de LOGICA en un mismo contexto, como hace el navegador con index.html,
// con un document y un window de mentira que aceptan cualquier cosa: aquí no se pinta nada.
const vm = require('vm');
const fs = require('fs');
const path = require('path');
const { sinExport } = require('./datos');
const { igual, cierto } = require('./pruebas/comun');

const RAIZ = path.join(__dirname, '..');
// En el orden de index.html; solo los que hacen falta para las pruebas de abajo
const LOGICA = [
  'js/util.js',
  'js/estado.js',
  'js/guardado.js',
  'js/ruta-contexto.js',
  'js/logros.js',
  'js/agenda.js',
  'js/fiestas.js',
  'js/hora-dorada.js',
  'js/mi-salamanca-calculos.js',
  'js/boton-charro.js',
  'js/vista-previa.js',
  'js/provincia.js',
  'js/pueblos.js',
  'js/mapa-vivo.js',
  'js/tinta.js',
  'js/rana.js',
  'js/cenefa.js',
  'js/ruta-animada.js',
  'js/luz-dia.js',
  'js/clima.js',
  'js/cuentakilometros.js',
  'js/vuelo-provincia.js',
  'js/dehesa.js',
  'js/campanas.js',
  'js/cielo.js'
];

// Un objeto que se deja leer, llamar y construir sin fallar (para el DOM que tocan los scripts al cargar)
const cualquiera = () =>
  new Proxy(function () {}, {
    get: (_, k) => (k == Symbol.toPrimitive ? () => '' : k == 'then' ? undefined : cualquiera()),
    apply: () => cualquiera(),
    construct: () => cualquiera()
  });

function cargarApp() {
  const ctx = vm.createContext({
    console,
    document: cualquiera(),
    window: cualquiera(),
    navigator: cualquiera(),
    location: cualquiera(),
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {},
    setTimeout,
    clearTimeout,
    setInterval() {},
    URLSearchParams,
    performance,
    ResizeObserver: cualquiera(),
    IntersectionObserver: cualquiera()
  });
  for (const f of fs.readdirSync(path.join(RAIZ, 'js/datos')).sort())
    vm.runInContext(sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos', f), 'utf8')), ctx, { filename: f });
  for (const f of LOGICA) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });
  // Las declaraciones de arriba (const, function) se leen evaluando su nombre en el contexto
  return nombre => vm.runInContext(nombre, ctx);
}

const pruebas = [];
const prueba = (nombre, fn) => pruebas.push({ nombre, fn });
const dia = d =>
  d.getFullYear() +
  '-' +
  String(d.getMonth() + 1).padStart(2, '0') +
  '-' +
  String(d.getDate()).padStart(2, '0');

// --- Fechas (util.js) ---------------------------------------------------------
prueba('Fechas: el día es el de Salamanca aunque en UTC aún sea el anterior', app => {
  const diaEnSalamanca = app('diaEnSalamanca');
  igual(diaEnSalamanca(new Date('2026-10-27T23:30:00Z')), '2026-10-28', 'invierno (UTC+1)');
  igual(diaEnSalamanca(new Date('2026-07-01T22:30:00Z')), '2026-07-02', 'verano (UTC+2)');
  igual(diaEnSalamanca(new Date('2026-07-01T21:30:00Z')), '2026-07-01', 'verano, antes de medianoche');
  igual(app('fechaHoy')(), diaEnSalamanca(), 'fechaHoy es el día de Salamanca');
  igual(dia(app('hoyEnSalamanca')()), diaEnSalamanca(), 'hoyEnSalamanca, ese mismo día');
});

prueba('Fechas: sumar días cruza meses, años y cambios de hora', app => {
  const sumarDias = app('sumarDias');
  igual(sumarDias('2026-12-31', 1), '2027-01-01', 'fin de año');
  igual(sumarDias('2026-03-01', -1), '2026-02-28', 'febrero');
  igual(sumarDias('2026-03-28', 2), '2026-03-30', 'cambio de hora de marzo');
  igual(sumarDias('2026-10-24', 2), '2026-10-26', 'cambio de hora de octubre');
});

prueba('Fechas: texto en español', app => {
  const textoFecha = app('textoFecha');
  igual(textoFecha('2026-10-28'), '28 de octubre de 2026', 'por defecto');
  igual(
    textoFecha('2026-10-28', { weekday: 'long', day: 'numeric', month: 'long' }),
    'miércoles, 28 de octubre',
    'con el día'
  );
});

// --- Hoja que sigue al dedo (util.js) -----------------------------------------
prueba('Hoja: al soltarla va a la parada más cercana o, con impulso, a la siguiente', app => {
  const parada = app('paradaAlSoltar'),
    paradas = [0, 300, 700];
  igual(parada(480, 0, paradas), 300, 'despacio, la más cercana');
  igual(parada(520, 0, paradas), 700, 'despacio, pasada la mitad, la grande');
  igual(parada(320, -0.6, paradas), 700, 'lanzada hacia arriba, la siguiente por encima');
  igual(parada(690, 0.6, paradas), 300, 'lanzada hacia abajo desde la grande, la pequeña');
  igual(parada(290, 0.6, paradas), 0, 'lanzada hacia abajo desde la pequeña, se cierra');
  igual(parada(700, -0.8, paradas), 700, 'más arriba de la grande no hay nada');
  igual(parada(200, 0.3, paradas), 0, 'con algo de inercia hacia abajo, cerca del suelo, se cierra');
});

// --- Textos (util.js, logros.js) ----------------------------------------------
prueba('Textos: sin tildes y en minúsculas, y slugs', app => {
  igual(app('normalizar')('Ávila, PEÑARANDA y Güeña'), 'avila, penaranda y guena', 'normalizar');
  igual(app('slug')('  ¡La Plaza Mayor! '), 'la-plaza-mayor', 'slug quita los guiones de los extremos');
  igual(app('slugLogro')('Plaza Mayor!'), 'plaza-mayor-', 'slugLogro los deja (ids ya guardados)');
});

prueba('Textos: erratas que perdona el buscador', app => {
  const d = app('distanciaEdicion'),
    e = app('erratasEntre');
  igual(d('salamnca', 'salamanca'), 1, 'una letra de menos');
  igual(d('slaamanca', 'salamanca'), 1, 'dos letras cruzadas cuentan como una');
  igual(d('tormes', 'tormez'), 1, 'una letra cambiada');
  igual(d('abc', 'xyzxyz', 2), 3, 'pasado el tope devuelve tope + 1');
  igual(e('salamnca', 'salamanca'), 1, 'salamnca → salamanca');
  igual(e('chamberri', 'chamberi'), 1, 'chamberri → chamberí');
  igual(e('salamn', 'salamanca'), 1, 'a medio escribir, contra el principio de la palabra');
  igual(e('sal', 'salamanca'), 0, 'corta: solo si empieza igual');
  igual(e('sol', 'salamanca'), null, 'corta: sin erratas');
  igual(e('rana', 'roma'), null, 'cuatro letras: una errata como mucho');
  igual(e('catedral', 'clerecia'), null, 'palabras distintas no se parecen');
});

// --- Contexto de las rutas (ruta-contexto.js) ---------------------------
prueba('Botón charro: un barrio está completo si está pisado y con todos sus monumentos vistos', app => {
  const delBarrio = id =>
      app('MONUMENTOS')
        .filter(m => m.zona == id)
        .map(m => m.id),
    centro = delBarrio('centro'),
    barrio = app('zonas').find(z => delBarrio(z.id).length == 1)?.id;
  cierto(barrio && centro.length > 1, 'hay un barrio con un solo monumento y el Centro tiene varios');
  const suyo = delBarrio(barrio),
    completos = app('barriosCompletos');
  igual(
    completos({ [barrio]: 'v', centro: 'v', tejares: 'v' }, [...suyo, centro[0]]),
    [barrio],
    'solo el barrio de un monumento'
  );
  igual(completos({ [barrio]: 'q' }, suyo), [], '«Quiero ir» no cuenta');
  igual(completos({ tejares: 'v' }, []), [], 'un barrio sin monumentos no se completa así');
  igual(completos({ centro: 'v' }, centro), ['centro'], 'el Centro, con todos');
});

prueba('Botón charro: comarcas y épocas tienen su celebración; los demás logros van juntos', app => {
  const ci = 0,
    i = 3, // la etapa de la Repoblación (1102–1217)
    clave = app('CLAVES_ETAPA')[i],
    celebraciones = app('celebracionesDeLogros')([
      { id: 'p', n: 'Primer vítor' },
      { id: 'co' + ci, n: 'x' },
      { id: 'ep' + clave, n: 'y' },
      { id: 'mo1', n: 'Otro' }
    ]);
  igual(
    celebraciones.map(c => [c.titulo, c.texto, c.fecha]),
    [
      ['Comarca completa', app('PROVINCIA').com[ci], undefined],
      ['Época completa', app('ETAPAS')[i][1], app('ETAPAS')[i][0]],
      ['Logro conseguido', 'Primer vítor (y 1 más)', undefined]
    ],
    'comarca, época con sus fechas y el resto juntos'
  );
  igual(app('celebracionesDeLogros')([]), [], 'sin logros, nada');
  igual(app('trazosBotonCharro')().hilos.length, 22, 'doce pétalos, ocho lazos y dos aros');
});

prueba('Vista previa: nombre, foto, una curiosidad y si ya has estado', app => {
  const zonas = app('zonas'),
    conFoto = zonas.find(z => app('FOTOS')[z.id] && z.cur.length),
    sinNada = { id: 'x', n: 'Prueba', g: 0, c: 'Frase corta', cur: [] };
  const d = app('datosVistaPreviaZona')(conFoto, 'v');
  igual(
    [d.titulo, d.antetitulo, d.foto, d.linea, d.marca],
    [conFoto.n, app('NOMBRES_GRUPOS')[conFoto.g], app('FOTOS')[conFoto.id], conFoto.cur[0], 'v'],
    'zona con foto y curiosidades'
  );
  const s = app('datosVistaPreviaZona')(sinNada, undefined);
  igual(
    [s.foto, s.linea, s.marca],
    [null, 'Frase corta', ''],
    'sin curiosidades, la frase corta; sin marca, vacía'
  );
  const PUEBLOS = app('PUEBLOS'),
    m = app('PROVINCIA').m.find(m => PUEBLOS[m.n] && PUEBLOS[m.n].cur && PUEBLOS[m.n].cur.length && !m.cap),
    p = app('datosVistaPreviaPueblo')(m, 'w');
  igual(
    [p.titulo, p.antetitulo, p.linea, p.marca],
    [m.n, 'Pueblo · ' + app('PROVINCIA').com[m.c], PUEBLOS[m.n].cur[0], 'w'],
    'pueblo con ficha: su comarca y su primera curiosidad'
  );
  igual(app('TRAZOS_VITOR').length, 6, 'el vítor: V, I, T, R, O y C');
});

prueba('Fiestas locales de los pueblos', app => {
  const texto = app('textoFiestasLocales'),
    datos = app('FIESTAS_LOCALES').m;
  datos.x1 = [2026, '01-20', '09-08'];
  datos.x2 = [2025, '08-16'];
  igual(
    ['x1', 'x2', 'x3'].map(ine => texto({ ine })),
    ['Fiestas locales de 2026: 20 de enero y 8 de septiembre.', 'Fiesta local de 2025: 16 de agosto.', null],
    'dos días, uno o sin datos'
  );
  delete datos.x1;
  delete datos.x2;
});

prueba('Rutas: dificultad por distancia y subida, solo si hay perfil', app => {
  const dificultad = app('dificultadRuta');
  igual(dificultad(2500, { sube: 25 }), 'Fácil', 'corta y llana');
  igual(dificultad(2500, { sube: 60 }), 'Moderada', 'corta pero con cuesta');
  igual(dificultad(5000, { sube: 20 }), 'Moderada', 'llana pero larga');
  igual(dificultad(8000, { sube: 20 }), 'Exigente', 'más de 6 km');
  igual(dificultad(2000, null), null, 'sin perfil, no se dice');
  igual(app('textoDesnivel')({ sube: 25, baja: 62 }), '↗ 25 m · ↘ 62 m', 'desnivel');
});

prueba('Rutas: circular si acaba donde empieza, y escaleras por tramo', app => {
  const recorrido = app('textoRecorrido'),
    T = [
      {
        de: 'a',
        a: 'b',
        m: 500,
        p: [
          [40.965, -5.664],
          [40.962, -5.664]
        ]
      },
      {
        de: 'b',
        a: 'c',
        m: 500,
        p: [
          [40.962, -5.664],
          [40.9655, -5.6642]
        ]
      }
    ];
  igual(recorrido(T), 'Circular', 'acaba a unos 60 m del inicio');
  T[1].p[1] = [40.962, -5.67];
  igual(recorrido(T), 'De ida: acaba a 600 m del inicio', 'acaba lejos');
  igual(recorrido([]), null, 'sin tramos, no se dice');
  const perfil = { escaleras: ['b>c'] };
  cierto(app('tieneEscaleras')(perfil, { de: 'b', a: 'c' }), 'el tramo con escaleras');
  cierto(!app('tieneEscaleras')(perfil, { de: 'a', a: 'b' }), 'y el que no');
  cierto(!app('tieneEscaleras')(null, { de: 'b', a: 'c' }), 'sin perfil, sin escaleras');
  for (const r of app('RUTAS_PROVINCIA'))
    cierto(app('esCircularProvincia')(r), r.id + ': sale y vuelve a la capital');
});

// --- Rachas del reto del día (logros.js) ----------------------------------------
prueba('Rachas: días seguidos hasta hoy, o hasta ayer si hoy aún no se ha jugado', app => {
  const sumarDias = app('sumarDias'),
    hoy = app('fechaHoy')(),
    progreso = app('estadoApp').progreso,
    racha = h => ((progreso.j = { h }), app('rachaReto')());
  igual(racha([hoy, sumarDias(hoy, -1), sumarDias(hoy, -2)]), 3, 'tres días hasta hoy');
  igual(racha([sumarDias(hoy, -1), sumarDias(hoy, -2)]), 2, 'hasta ayer');
  igual(racha([sumarDias(hoy, -2)]), 0, 'se cortó anteayer');
  igual(racha([]), 0, 'sin jugar');
  progreso.j = { h: ['2026-02-27', '2026-02-28', '2026-03-01', '2026-03-03'] };
  igual(app('mejorRacha')(), 3, 'la mejor racha cruza el fin de febrero');
  progreso.j = { h: ['2026-01-01'], rm: 9 };
  igual(app('mejorRacha')(), 9, 'o la apuntada, si es mayor');
  delete progreso.j;
});

// --- Agenda (agenda.js) ---------------------------------------------------------
prueba('Agenda: Pascua y fiestas que dependen de ella', app => {
  const pascua = app('domingoDeResurreccion');
  igual(dia(pascua(2025)), '2025-04-20', '2025');
  igual(dia(pascua(2026)), '2026-04-05', '2026');
  igual(dia(pascua(2027)), '2027-03-28', '2027');
  igual(dia(app('fechaDeAgenda')('P-46', 2026)), '2026-02-18', 'Miércoles de Ceniza');
  igual(dia(app('fechaDeAgenda')('P+8', 2026)), '2026-04-13', 'Lunes de Aguas');
});

prueba('Agenda: próximas citas ordenadas y sin ninguna ya pasada', app => {
  const hoy = new Date(2026, 9, 18),
    citas = app('proximasCitas')(hoy);
  cierto(citas.length > 0, 'hay citas');
  cierto(
    citas.every((x, i) => x.hasta >= hoy && x.dentro >= 0 && (!i || citas[i - 1].desde <= x.desde)),
    'ordenadas por fecha y sin pasadas'
  );
  cierto(
    citas.every(x => x.dentro == Math.max(0, app('diasEntre')(hoy, x.desde))),
    'los días que faltan cuadran con la fecha'
  );
});

// --- Días especiales (fiestas.js) -------------------------------------------------
prueba('Días especiales: equinoccios y solsticios a su hora', app => {
  const momento = app('momentoEstacion'),
    // Hora UTC publicada (Observatorio Astronómico Nacional / USNO) de 2026
    esperadas = ['2026-03-20T14:46Z', '2026-06-21T08:24Z', '2026-09-23T00:05Z', '2026-12-21T20:50Z'];
  esperadas.forEach((t, i) => {
    const error = Math.abs(momento(2026, i) - new Date(t)) / 6e4;
    cierto(error < 3, `estación ${i}: ${momento(2026, i).toISOString()} (se esperaba ${t})`);
  });
});

prueba('Días especiales: fijos, desde la Pascua y cambios de estación', app => {
  const de = d => (app('diaEspecial')(d) || {}).id;
  igual(de('2026-12-24'), 'navidad', 'Nochebuena');
  igual(de('2026-12-25'), 'navidad', 'Navidad');
  igual(de('2027-01-06'), 'reyes', 'Reyes');
  igual(de('2026-04-13'), 'lunes-de-aguas', 'Lunes de Aguas de 2026');
  igual(de('2026-03-29'), 'semana-santa', 'Domingo de Ramos');
  igual(de('2026-04-05'), 'semana-santa', 'Domingo de Resurrección');
  igual(de('2026-02-15'), 'carnaval', 'Carnaval de 2026');
  igual(de('2026-06-12'), 'san-juan-de-sahagun', 'San Juan de Sahagún');
  igual(de('2026-03-20'), 'primavera', 'equinoccio de marzo');
  igual(de('2026-09-23'), 'otono', 'equinoccio de septiembre (pasada la medianoche en Salamanca)');
  igual(de('2026-12-21'), 'invierno', 'solsticio de diciembre');
  igual(de('2026-11-12'), undefined, 'un día cualquiera');
  cierto(/hacia las 15:4[5-7],/.test(app('diaEspecial')('2026-03-20').texto), 'con la hora de Salamanca');
});

// --- Sol (hora-dorada.js) -------------------------------------------------------
prueba('Sol: altura a mediodía en Salamanca en los solsticios', app => {
  const sol = app('posicionSol'),
    verano = sol(new Date('2026-06-21T12:24:00Z')),
    invierno = sol(new Date('2026-12-21T12:20:00Z'));
  cierto(Math.abs(verano.altura - 72.5) < 0.5, 'en verano, unos 72,5° (es ' + verano.altura.toFixed(2) + ')');
  cierto(
    Math.abs(invierno.altura - 25.6) < 0.5,
    'en invierno, unos 25,6° (es ' + invierno.altura.toFixed(2) + ')'
  );
  cierto(Math.abs(verano.acimut - 180) < 3, 'mirando al sur');
});

prueba('Salamanca de noche: las leyendas leídas se guardan en j.ln, sin repetir ni ids raros', app => {
  const limpio = app('limpiarProgreso')({
    z: {},
    p: {},
    j: { ln: ['cueva', 'cueva', 'no-existe', 'calisto'] }
  });
  igual(limpio.j.ln, ['cueva', 'calisto'], 'se quedan las que existen, una vez');
  igual(app('limpiarProgreso')({ z: {}, p: {}, j: {} }).j.ln, [], 'sin leídas, una lista vacía');
});

prueba('Salamanca de noche: de la puesta de sol al amanecer', app => {
  const noche = app('estadoNoche'),
    hora = t => app('horaSalamanca')(t),
    tarde = noche(new Date('2026-11-23T14:00:00Z')), // las 15:00 en Salamanca
    cena = noche(new Date('2026-11-23T21:00:00Z')),
    madrugada = noche(new Date('2026-11-24T03:00:00Z'));
  igual(tarde.noche, false, 'a media tarde no es de noche');
  cierto(
    /^1[78]:\d\d$/.test(hora(tarde.abre)),
    'en noviembre se abre hacia las seis (' + hora(tarde.abre) + ')'
  );
  igual(cena.noche, true, 'a las diez de la noche sí');
  cierto(
    /^0[78]:\d\d$/.test(hora(cena.hasta)),
    'y dura hasta que amanece al día siguiente (' + hora(cena.hasta) + ')'
  );
  igual(madrugada.noche, true, 'de madrugada, también');
  igual(+madrugada.hasta, +cena.hasta, 'hasta el mismo amanecer');
  igual(noche(new Date('2026-06-21T19:30:00Z')).noche, false, 'en junio, a las 21:30 aún hay sol');
});

// --- Tu Salamanca (mi-salamanca-calculos.js) --------------------------------------
prueba('Tu Salamanca: inicio de cada periodo', app => {
  const inicio = app('inicioPeriodo'),
    hoy = new Date(2026, 9, 28);
  igual(dia(inicio('12m', hoy)), '2025-11-01', 'últimos 12 meses');
  igual(dia(inicio('año', hoy)), '2026-01-01', 'este año');
  igual(inicio('todo', hoy), null, 'siempre');
});

// --- Juntar el progreso del navegador con el de la cuenta (guardado.js) ----------
// Es lo que corre al entrar en una cuenta con progreso en el navegador, o cuando han cambiado los dos lados:
// si falla, alguien pierde lo que llevaba. Cada caso, con ids que existen (los raros los quita limpiarProgreso).
const ids = app => {
  const zonas = app('todasLasZonas').map(z => z.id),
    pueblos = app('pueblos').map(m => m.k),
    ruta = app('RUTAS').find(r => r.paradas.some(p => typeof p != 'string')),
    paradas = ruta.paradas.filter(p => typeof p != 'string').map(p => p.id);
  return {
    zonas,
    pueblos,
    mo: app('MONUMENTOS').map(m => m.id),
    ruta: ruta.id,
    paradas,
    rutaProvincia: app('RUTAS_PROVINCIA')[0].id
  };
};

prueba('Juntar progresos: con un lado vacío, el otro queda tal cual', app => {
  const juntar = app('juntarProgresos'),
    limpiar = app('limpiarProgreso'),
    { zonas, pueblos, mo } = ids(app),
    lleno = limpiar({
      z: { [zonas[0]]: 'v', [zonas[1]]: 'w' },
      p: { [pueblos[0]]: 'v' },
      gv: [zonas[0]],
      f: 1,
      j: { m: 40, d: '2026-11-30', h: ['2026-11-29', '2026-11-30'], mo: [mo[0]], n: 3, rm: 5 }
    }),
    sinT = ({ t, ...resto }) => resto;
  igual(sinT(juntar(lleno, {})), sinT(lleno), 'lleno + vacío');
  igual(sinT(juntar({}, lleno)), sinT(lleno), 'vacío + lleno');
  igual(sinT(juntar({}, {})), sinT(limpiar({})), 'vacío + vacío');
  cierto(juntar({}, {}).t > 0, 'lo juntado lleva la hora de ahora, para que gane a las dos copias');
});

prueba('Juntar progresos: «He estado» gana a «Quiero ir», venga del lado que venga', app => {
  const juntar = app('juntarProgresos'),
    { zonas, pueblos, ruta, rutaProvincia } = ids(app),
    [a, b, c, d] = zonas,
    r = juntar(
      { z: { [a]: 'v', [b]: 'w', [c]: 'w' }, p: { [pueblos[0]]: 'w' }, j: { rs: { [ruta]: 'v' } } },
      {
        z: { [a]: 'w', [b]: 'v', [d]: 'w' },
        p: { [pueblos[0]]: 'v' },
        j: { rs: { [ruta]: 'w', [rutaProvincia]: 'w' } }
      }
    );
  igual(r.z, { [a]: 'v', [b]: 'v', [c]: 'w', [d]: 'w' }, 'zonas de la capital');
  igual(r.p, { [pueblos[0]]: 'v' }, 'pueblos');
  igual(r.j.rs, { [ruta]: 'v', [rutaProvincia]: 'w' }, 'rutas: «la he hecho» gana a «la quiero hacer»');
});

prueba('Juntar progresos: las listas se suman sin repetir y los contadores se quedan con el mayor', app => {
  const juntar = app('juntarProgresos'),
    { zonas, mo, ruta, paradas } = ids(app),
    r = juntar(
      {
        z: { [zonas[0]]: 'v', [zonas[1]]: 'v' },
        gv: [zonas[0]],
        j: {
          m: 80,
          n: 2,
          ms: 9,
          cp: 1,
          rm: 3,
          h: ['2026-11-01'],
          mo: [mo[0], mo[1]],
          r: { [ruta]: [paradas[0]] }
        }
      },
      {
        z: { [zonas[0]]: 'v', [zonas[1]]: 'v' },
        gv: [zonas[0], zonas[1]],
        f: 1,
        j: {
          m: 30,
          n: 7,
          ms: 4,
          cp: 6,
          rm: 8,
          pf: 1,
          h: ['2026-11-01', '2026-11-02'],
          mo: [mo[1]],
          r: { [ruta]: [paradas[0], paradas[1]] }
        }
      }
    );
  igual(r.gv, [zonas[0], zonas[1]], 'zonas marcadas con el GPS, una vez cada una');
  igual(r.j.h, ['2026-11-01', '2026-11-02'], 'días del reto, sin repetir y en orden');
  igual(r.j.mo, [mo[0], mo[1]], 'monumentos visitados');
  igual(r.j.r, { [ruta]: [paradas[0], paradas[1]] }, 'paradas de las rutas');
  igual([r.j.m, r.j.n, r.j.ms, r.j.cp, r.j.rm], [80, 7, 9, 6, 8], 'puntos, partidas, racha, etc.: el mayor');
  igual([r.f, r.j.pf], [1, 1], 'la rana y la partida perfecta, si están en un lado');
});

prueba('Juntar progresos: logros con su cifra más baja y el día de juego del lado más reciente', app => {
  const juntar = app('juntarProgresos'),
    r = juntar(
      { j: { d: '2026-11-20', s: 70, lg: { p: 1, e: 12 } } },
      { j: { d: '2026-11-25', s: 40, lg: { e: 10, z25: 25 } } }
    );
  igual(
    r.j.lg,
    { p: 1, e: 10, z25: 25 },
    'un logro en los dos lados se queda con lo que costó conseguirlo antes'
  );
  igual([r.j.d, r.j.s], ['2026-11-25', 40], 'la partida de hoy, la del lado que jugó más tarde');
  const alReves = juntar({ j: { d: '2026-11-25', s: 40 } }, { j: { d: '2026-11-20', s: 70 } });
  igual([alReves.j.d, alReves.j.s], ['2026-11-25', 40], 'da igual el orden');
});

prueba('Juntar progresos: lo raro o roto de un lado no se cuela ni rompe el otro', app => {
  const juntar = app('juntarProgresos'),
    { zonas } = ids(app),
    r = juntar(
      {
        z: { [zonas[0]]: 'v', 'no-existe': 'v' },
        gv: ['no-existe', 7],
        j: { m: -5, h: ['ayer', '2026-11-03'], mo: ['inventado'] }
      },
      { z: { [zonas[1]]: 'x' }, j: { m: 'mucho', n: 1e9, lg: { 'id con espacios': 3 } } }
    );
  igual(r.z, { [zonas[0]]: 'v' }, 'solo zonas que existen y con marca válida');
  igual(r.gv, [], 'GPS solo de zonas pisadas');
  igual([r.j.m, r.j.n], [0, 1e6], 'contadores dentro de sus límites');
  igual(r.j.h, ['2026-11-03'], 'solo fechas');
  igual([r.j.mo, r.j.lg], [[], {}], 'ni monumentos ni logros inventados');
});

prueba('Juntar historiales: cada cosa una vez, con la fecha más antigua que se conozca', app => {
  const juntar = app('juntarHistoriales');
  igual(juntar(undefined, undefined), undefined, 'sin historial en ningún lado, sigue sin haberlo');
  igual(juntar(undefined, [['2026-11-01', 'z', 'centro']]), [['2026-11-01', 'z', 'centro']], 'un solo lado');
  igual(
    juntar(
      [
        ['2026-11-05', 'z', 'centro'],
        ['2026-11-02', 'mo', 'catedrales']
      ],
      [
        ['2026-11-01', 'z', 'centro'],
        ['2026-11-09', 'mo', 'catedrales'],
        ['2026-11-03', 'p', 'm']
      ]
    ),
    [
      ['2026-11-01', 'z', 'centro'],
      ['2026-11-02', 'mo', 'catedrales'],
      ['2026-11-03', 'p', 'm']
    ],
    'la fecha más antigua de cada cosa'
  );
  igual(
    juntar([['', 'z', 'centro']], [['2026-11-04', 'z', 'centro']]),
    [['2026-11-04', 'z', 'centro']],
    'una fecha conocida gana a «de antes» (sin fecha)'
  );
  igual(
    juntar([['2026-11-04', 'z', 'centro']], [['', 'z', 'centro']]),
    [['2026-11-04', 'z', 'centro']],
    'y al revés también'
  );
  igual(
    juntar([['2026-11-04', 'z', 'centro'], 'roto', null], []),
    [['2026-11-04', 'z', 'centro']],
    'sin entradas rotas'
  );
  const juntarProgresos = app('juntarProgresos'),
    r = juntarProgresos(
      {
        j: {
          hi: [
            ['2026-11-05', 'z', 'centro'],
            ['2026-11-06', 'zz', 'x']
          ]
        }
      },
      { j: { hi: [['2026-11-02', 'z', 'centro']] } }
    );
  igual(r.j.hi, [['2026-11-02', 'z', 'centro']], 'dentro de juntarProgresos, y sin tipos que no existen');
});

prueba('Juntar progresos: con Firestore (listas envueltas) se recupera igual', app => {
  const aLaNube = app('aLaNube'),
    desdeLaNube = app('desdeLaNube'),
    progreso = { z: { centro: 'v' }, j: { hi: [['2026-11-01', 'z', 'centro']], h: ['2026-11-01'] } },
    subido = aLaNube(progreso);
  cierto(!subido.j.hi.some(Array.isArray), 'sin listas dentro de listas al subir');
  igual(desdeLaNube(subido), progreso, 'y al bajar, igual que estaba');
  igual(desdeLaNube(progreso), progreso, 'lo que no iba envuelto (cuenta de Claude) no cambia');
});

// --- Modo sin conexión (sw.js) --------------------------------------------------
// El service worker, con unas cachés y una red de mentira que apuntan lo que se pide
function cargarSw(codigo, almacen, pedidos) {
  const escuchas = {};
  // Como la Cache API: las direcciones, completas (relativas a la web) y de un Request, su url
  const clave = u => new URL(u.url || String(u), 'http://web/').href,
    sinBusqueda = u => clave(u).split('?')[0];
  const abrir = async k => {
    if (!almacen.has(k)) almacen.set(k, new Map());
    const m = almacen.get(k);
    return {
      put: async (u, r) => m.set(clave(u), r),
      match: async (u, o) =>
        m.get(clave(u)) ||
        (o && o.ignoreSearch ? [...m].find(([k]) => sinBusqueda(k) == sinBusqueda(u))?.[1] : undefined)
    };
  };
  const caches = {
    keys: async () => [...almacen.keys()],
    open: abrir,
    delete: async k => almacen.delete(k),
    match: async (u, o) => {
      for (const k of almacen.keys()) {
        const r = await (await abrir(k)).match(u, o);
        if (r) return r;
      }
    }
  };
  const ctx = vm.createContext({
    self: {
      addEventListener: (t, f) => (escuchas[t] = f),
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      registration: { scope: 'http://web/' }
    },
    location: { origin: 'http://web' },
    caches,
    fetch: async u => (
      pedidos.push(String(u)),
      {
        ok: true,
        type: 'basic',
        clone() {
          return this;
        }
      }
    ),
    URL,
    Request: class {
      constructor(u) {
        this.url = u;
      }
    },
    setTimeout,
    clearTimeout
  });
  vm.runInContext(codigo, ctx, { filename: 'sw.js' });
  const esperar = async tipo => {
    let espera;
    escuchas[tipo]({ waitUntil: p => (espera = p) });
    await espera;
  };
  return {
    instalar: async () => (await esperar('install'), await esperar('activate')),
    pedir: async url => {
      let respuesta;
      escuchas.fetch({ request: { method: 'GET', url, mode: 'no-cors' }, respondWith: r => (respuesta = r) });
      return respuesta;
    }
  };
}

prueba('Sin conexión: una versión nueva solo baja lo que ha cambiado', async () => {
  const sw = require('./version').sellar(RAIZ).archivos['sw.js'],
    archivos = [...sw.match(/const ARCHIVOS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]),
    almacen = new Map(),
    pedidos = [];
  await cargarSw(sw, almacen, pedidos).instalar();
  igual(pedidos.length, archivos.length, 'la primera vez lo baja todo');
  // Versión siguiente en la que solo ha cambiado util.js
  const nueva = sw
    .replace(/const VERSION = '([^']*)';/, (_, v) => `const VERSION = '${v}-otra';`)
    .replace(/'js\/util\.js\?v=[0-9a-f]+'/, "'js/util.js?v=otra'");
  pedidos.length = 0;
  const otra = cargarSw(nueva, almacen, pedidos);
  await otra.instalar();
  igual(almacen.size, 1, 'la copia vieja se borra');
  igual(
    pedidos.filter(u => u.includes('?v=')),
    ['js/util.js?v=otra'],
    'de lo que lleva huella, solo baja lo que ha cambiado'
  );
  cierto(
    pedidos.every(u => u.includes('?v=') || !/^(js|css|img)\//.test(u)),
    'y sin huella, solo la página, el manifest y los iconos (' + pedidos.join(', ') + ')'
  );
  pedidos.length = 0;
  cierto(await otra.pedir('http://web/img/tejares.jpg'), 'las fotos se piden sin ?v= y salen de la copia');
  igual(pedidos, [], 'sin ir a la red');
});

// --- Orden de carga de los scripts (herramientas/dependencias.js) ---------------
prueba('Orden de scripts: el de index.html vale y uno cambiado de sitio se detecta', () => {
  const { calcular } = require('./dependencias');
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  igual(calcular(html).problemas, [], 'index.html, tal cual');
  // estado.js crea estadoApp, que mapa.js usa al cargarse: si va detrás, la app no arranca
  const roto =
    html.replace(/<script defer src="js\/estado\.js[^>]*><\/script>/, '') +
    '<script defer src="js/estado.js"></script>';
  cierto(
    calcular(roto).problemas.some(p => p.startsWith('js/mapa.js usa al cargarse «estadoApp» (js/estado.js')),
    'mapa.js antes que estado.js'
  );
  // Lo que va dentro de «if (typeof X …)» no cuenta: mapa.js mira si mapa-fondo.js ya está
  cierto(!calcular(html).problemas.some(p => p.includes('limiteSeleccion')), 'typeof protege');
});

// --- Mapa vivo (mapa-vivo.js) ---------------------------------------------------
prueba('Mapa vivo: nieva del solsticio de diciembre al equinoccio de marzo', app => {
  const esInvierno = app('esInvierno');
  igual(
    ['2026-12-20', '2026-12-23', '2027-01-15', '2027-03-15', '2027-03-23', '2027-08-01'].map(d =>
      esInvierno(new Date(d + 'T12:00:00Z'))
    ),
    [false, true, true, true, false, false],
    'días de invierno'
  );
});
prueba('Mapa vivo: las cigüeñas cruzan de lado a lado y miran hacia donde van', app => {
  const [crearVuelo, posicionCiguena] = [app('crearVuelo'), app('posicionCiguena')];
  const ida = crearVuelo(400, 500, 1000, [0.1, 0.5, 0.5, 0.5, 0.99]),
    vuelta = crearVuelo(400, 500, 1000, [0.9, 0.5, 0.5, 0.5, 0]);
  igual([ida.cuantas, vuelta.cuantas], [3, 1], 'de una a tres');
  cierto(posicionCiguena(ida, 0, 1000).x < 0, 'sale de fuera del mapa');
  cierto(posicionCiguena(ida, 0, 1000 + ida.dura).x > 400, 'y acaba fuera por el otro lado');
  cierto(Math.cos(posicionCiguena(ida, 0, 5000).rumbo) > 0, 'hacia la derecha');
  cierto(Math.cos(posicionCiguena(vuelta, 0, 5000).rumbo) < 0, 'hacia la izquierda');
  for (let t = 1000; t < 9000; t += 100) {
    const { alas } = posicionCiguena(ida, 1, t);
    cierto(alas >= 0.44 && alas <= 1, 'las alas, entre batidas y abiertas');
  }
});

// --- Luz del día y tiempo que hace (luz-dia.js, clima.js) -------------------------
prueba('Luz del día: dorada con el sol bajo, oscura de noche y con farolas', app => {
  const luzDelDia = app('luzDelDia');
  igual(luzDelDia(40), { dorado: 0, noche: 0, farolas: false }, 'a mediodía, nada');
  igual(luzDelDia(1), { dorado: 1, noche: 0, farolas: false }, 'al ponerse, dorada');
  igual(luzDelDia(-14), { dorado: 0, noche: 1, farolas: true }, 'de noche, oscura y con farolas');
  const { dorado, noche } = luzDelDia(-4);
  cierto(dorado > 0 && dorado < 1 && noche > 0 && noche < 1, 'en el crepúsculo, un poco de cada');
});
prueba('Luz del día: las farolas van seguidas por la calle y no se repiten', app => {
  const sitiosFarolas = app('sitiosFarolas'),
    calle = [
      [0, 0],
      [4, 0],
      [10, 0]
    ];
  igual(
    sitiosFarolas([calle], 2).map(q => q[0]),
    [0, 2, 4, 6, 8],
    'cada 2, también al pasar de un tramo a otro'
  );
  igual(sitiosFarolas([calle, calle], 2).length, 5, 'dos caminos por la misma calle, una vez');
});
prueba('El tiempo: se entiende lo que responde Open-Meteo y lo demás se descarta', app => {
  const leerClima = app('leerClima'),
    clima = (weather_code, wind_direction_10m) =>
      leerClima({ weather_code, temperature_2m: -0.3, wind_speed_10m: 20, wind_direction_10m });
  igual(clima(63, 270), { texto: 'lluvia', tipo: 'lluvia', fuerza: 0.75, grados: 0, inclina: 0.5 }, 'lluvia');
  cierto(clima(63, 90).inclina < 0, 'con viento del este, cae hacia la izquierda');
  igual(clima(45, 0).tipo, 'niebla', 'niebla');
  igual(clima(2, 0).tipo, '', 'con nubes no se dibuja nada');
  igual(
    [undefined, {}, { weather_code: 1234, temperature_2m: 3 }, { weather_code: 61 }].map(leerClima),
    [null, null, null, null],
    'raro'
  );
});

// --- Rutas que se dibujan, tinta y rana (ruta-animada.js, tinta.js, rana.js) ----------
prueba('Rutas animadas: cada tramo a su tiempo, con descanso en las paradas', app => {
  const [planDeRuta, momentoDeRuta] = [app('planDeRuta'), app('momentoDeRuta')],
    plan = planDeRuta([100, 300], 4000);
  igual(plan.tramos[0], { desde: 0, hasta: 1000 }, 'el corto, la cuarta parte');
  igual(momentoDeRuta(plan, 500), { tramo: 0, k: 0.5 }, 'a mitad del primero');
  igual(momentoDeRuta(plan, 1100), { tramo: 0, k: 1 }, 'descansando en la parada');
  igual(momentoDeRuta(plan, plan.dura + 5000), { tramo: 1, k: 1 }, 'al final');
});
prueba('Rutas animadas: el camino se corta por donde va el caminante', app => {
  const [medirCamino, cortarCamino] = [app('medirCamino'), app('cortarCamino')],
    c = medirCamino([
      [0, 0],
      [10, 0],
      [10, 10],
      [10, 10]
    ]);
  igual(cortarCamino(c, 0.75).en, [10, 5], 'tres cuartas partes');
  igual(cortarCamino(c, 0.25).P.length, 2, 'solo los puntos andados');
  igual(cortarCamino(c, 1).en, [10, 10], 'entero');
  igual(cortarCamino(c, 0).en, [0, 0], 'y al empezar');
});
prueba('Tinta: al acabar cubre la zona entera', app => {
  const trazoTinta = app('trazoTinta');
  for (const fases of [
    [0, 0, 0],
    [1, 2, 3],
    [4, 0.5, 5]
  ]) {
    // Los puntos de control de la mancha (sin las gotas)
    const mancha = trazoTinta([50, 50], 20, 1, fases).split('Z')[0],
      puntos = [...mancha.matchAll(/[MQ ]?(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
    cierto(puntos.length > 40 && puntos.every(q => Math.hypot(q[0] - 50, q[1] - 50) > 19.8), 'llega a todo');
  }
});
prueba('Cenefa: motivos bien cortados, simétrica y siempre la misma para cada sitio', app => {
  const [motivos, hilos, filas, puntadasCenefa] = [
    app('MOTIVOS_CENEFA'),
    app('HILOS_CENEFA'),
    app('FILAS_CENEFA'),
    app('puntadasCenefa')
  ];
  for (const [clave, m] of Object.entries(motivos)) {
    cierto(m.length == 13 && m.every(f => f.length == m[0].length && f.length <= 15), clave + ', su tamaño');
    cierto(
      m.every(f => [...f].every(h => h == '.' || hilos[h])),
      clave + ', hilos que existen'
    );
  }
  for (const nombre of ['Centro', 'La Alberca', 'Ledesma', 'Béjar', 'Pizarrales', 'Vitigudino'])
    for (const dePie of [false, true])
      for (const largo of [123, 124, 260]) {
        const P = puntadasCenefa(largo, nombre, dePie),
          [ancho, alto] = dePie ? [filas, largo] : [largo, filas];
        cierto(
          P.every(([x, y]) => x >= 0 && y >= 0 && x < ancho && y < alto),
          nombre + ': dentro de la tira'
        );
        cierto(
          P.every((q, i) => q[3] >= 0 && q[3] <= 1 && (!i || q[3] >= P[i - 1][3])),
          'en orden'
        );
        igual(puntadasCenefa(largo, nombre, dePie), P, 'siempre igual');
        if (dePie || largo % 2 == 0) continue;
        const puestas = new Set(P.map(([x, y, h]) => x + ',' + y + h));
        cierto(
          P.every(([x, y, h]) => puestas.has(largo - 1 - x + ',' + y + h)),
          nombre + ': simétrica'
        );
      }
});
prueba('Cuentakilómetros: cada cifra gira lo suyo', app => {
  const girosDeCifras = app('girosDeCifras');
  igual(girosDeCifras(3, 4), [{ tira: '34', pasos: 1 }], 'una');
  igual(
    girosDeCifras(9, 10),
    [
      { tira: '01', pasos: 1 },
      { tira: '90', pasos: 1 }
    ],
    'al pasar de 9 a 10 entra la decena'
  );
  igual(girosDeCifras(20, 21)[0], { tira: '2', pasos: 0 }, 'la que no cambia no gira');
});
prueba('Vuelo a la provincia: sale de un encuadre y llega al otro sin perder la ciudad', app => {
  const encuadreDeVuelo = app('encuadreDeVuelo'),
    desde = { x: 80, y: 30, w: 20 },
    hasta = { x: 0, y: 0, w: 140 };
  igual(encuadreDeVuelo(desde, hasta, 0), desde, 'al salir');
  const fin = encuadreDeVuelo(desde, hasta, 1);
  cierto(
    ['x', 'y', 'w'].every(k => Math.abs(fin[k] - hasta[k]) < 1e-9),
    'al llegar'
  );
  for (let t = 0; t <= 1; t += 0.1) {
    const v = encuadreDeVuelo(desde, hasta, t);
    cierto(v.x <= 90 && v.x + v.w >= 90, 'la ciudad, siempre a la vista');
  }
  cierto(Number.isFinite(encuadreDeVuelo(hasta, hasta, 0.5).x), 'sin cambiar de tamaño');
});
prueba('Minimapa: mover lo ya pintado deja cada punto en su sitio, o pide redibujar', app => {
  const moverPintado = app('moverPintado'),
    pintada = { x: 40, y: 30, w: 40, h: 30 },
    [ancho, alto] = [400, 300],
    margen = 0.25;
  igual(moverPintado(pintada, pintada, ancho, alto), { x: 0, y: 0, k: 1 }, 'sin moverse');
  const vista = { x: 45, y: 28, w: 36, h: 27 },
    t = moverPintado(pintada, vista, ancho, alto);
  // El punto (60, 40): donde lo deja la transformación y donde tiene que verse
  const visto = (p, eje, tam, px, d) =>
    -margen * px + d + (t.k * (p - (pintada[eje] - margen * pintada[tam])) * px) / pintada[tam];
  cierto(Math.abs(visto(60, 'x', 'w', ancho, t.x) - ((60 - vista.x) * ancho) / vista.w) < 1e-9, 'a lo ancho');
  cierto(Math.abs(visto(40, 'y', 'h', alto, t.y) - ((40 - vista.y) * alto) / vista.h) < 1e-9, 'a lo alto');
  igual(moverPintado(pintada, { ...pintada, x: 51 }, ancho, alto), null, 'fuera del margen');
  igual(moverPintado(pintada, { x: 45, y: 34, w: 20, h: 15 }, ancho, alto), null, 'mucho más cerca');
});
prueba('Dehesa: los animales van y vuelven, y los corros no se enciman', app => {
  const [pasoDeAnimal, corrosQueCaben] = [app('pasoDeAnimal'), app('corrosQueCaben')];
  igual(pasoDeAnimal(1500, 0), { x: 0, mira: 1, anda: false, baja: 1 }, 'comiendo');
  const yendo = pasoDeAnimal(15000 * 0.4, 0);
  cierto(
    yendo.anda && yendo.x > 0 && yendo.x < 1 && yendo.mira == 1 && !yendo.baja,
    'va, con la cabeza alta'
  );
  cierto(pasoDeAnimal(15000 * 0.9, 0).mira == -1, 'y vuelve');
  igual(
    corrosQueCaben([
      { x: 0, y: 0 },
      { x: 20, y: 0 },
      { x: 60, y: 0 }
    ]).map(c => c.x),
    [0, 60],
    'el del medio no cabe'
  );
});
prueba('Campanas: tantos toques como la hora de Salamanca, y las palomas se van', app => {
  const [toques, falta] = [app('toquesDeLaHora'), app('faltaParaLaHora')];
  igual(toques(new Date('2026-12-24T11:00:00Z')), 12, 'mediodía');
  igual(toques(new Date('2026-07-01T11:00:00Z')), 1, 'la una, con horario de verano');
  igual(toques(new Date('2026-12-24T23:00:00Z')), 12, 'medianoche');
  igual(falta(new Date('2026-12-24T11:59:00Z')), 60000, 'falta un minuto');
  const [sitioPaloma, p] = [app('sitioPaloma'), app('crearPaloma')([0.1, 0.9, 0.5, 0])];
  igual([sitioPaloma(p, 0), sitioPaloma(p, 60000)], [null, null], 'ni antes ni después');
  const lejos = ms => Math.hypot(sitioPaloma(p, ms).x, sitioPaloma(p, ms).y);
  cierto(lejos(300) < 40 && lejos(6500) > 90, 'se alejan de la torre');
});
prueba('Cielo de Salamanca: las 14 caben en el dibujo, con el este a la izquierda', app => {
  const dibujo = app('constelacionesEnElDibujo')();
  igual(dibujo.length, 14, 'todas');
  cierto(
    dibujo.every(({ puntos }) => puntos.every(([x, y]) => x > 5 && x < 315 && y > 5 && y < 227)),
    'dentro'
  );
  const x = n => dibujo.find(o => o.c.n == n).puntos[0][0];
  cierto(x('Leo') > x('Virgo') && x('Virgo') > x('Sagitario'), 'de derecha a izquierda');
});
prueba('Rana: en una de cada cinco fotos, y cada día en otras', app => {
  const ranaEnFoto = app('ranaEnFoto'),
    fotos = Array.from({ length: 1000 }, (_, i) => `img/foto-${i}.jpg`),
    con = dia => fotos.filter(f => ranaEnFoto(f, dia));
  const hoy = con('2026-12-24'),
    manana = con('2026-12-25');
  cierto(hoy.length > 140 && hoy.length < 260, 'unas 200 de 1000: ' + hoy.length);
  igual(con('2026-12-24'), hoy, 'el mismo día, las mismas');
  cierto(manana.filter(f => hoy.includes(f)).length < 90, 'al día siguiente, otras');
});

// Las formas de los monumentos en 3D (herramientas/formas-3d.js), en metros
const CUADRADO = [
  [0, 0],
  [20, 0],
  [20, 10],
  [0, 10]
];
prueba('Monumentos en 3D: un cuerpo lleva sus muros y un tejado que se estrecha hasta la cumbrera', () => {
  const F = require('./formas-3d'),
    [muros, ...tejado] = F.cuerpo(CUADRADO, 8, 12);
  igual([muros.b, muros.h, muros.c], [0, 8, undefined], 'muros de piedra hasta el alero');
  cierto(
    tejado.every(p => p.c == 'teja' && p.b >= 8),
    'encima, teja'
  );
  igual(+Math.max(...tejado.map(p => p.h)).toFixed(2), 12, 'hasta la cumbrera');
  const areas = tejado.map(p => F.area(p.r));
  cierto(
    areas.every((a, i) => !i || a < areas[i - 1]),
    'cada rodaja, más pequeña'
  );
  // Con hastiales a los lados cortos, el tejado llega de lado a lado
  const lados = [
      [CUADRADO[1], CUADRADO[2]],
      [CUADRADO[3], CUADRADO[0]]
    ],
    ultima = F.cuerpo(CUADRADO, 8, 12, { hastiales: lados })
      .at(-1)
      .r[0].map(p => p[0]);
  cierto(Math.min(...ultima) < 0.1 && Math.max(...ultima) > 19.9, 'a dos aguas');
});
prueba('Monumentos en 3D: meter y sacar un contorno, con su patio', () => {
  const F = require('./formas-3d'),
    patio = [
      [8, 3],
      [12, 3],
      [12, 7],
      [8, 7]
    ];
  igual(Math.round(F.area(F.meter([CUADRADO], 1)[0])), 18 * 8, 'un metro hacia dentro');
  igual(Math.round(F.area(F.sacar(CUADRADO, 1))), 22 * 12, 'y hacia fuera');
  igual(F.meter([CUADRADO], 6).length, 0, 'si no cabe, nada');
  igual(Math.round(F.area([CUADRADO, patio])), 200 - 16, 'el patio se descuenta');
  igual(Math.round(F.area(F.quitar([CUADRADO], [patio])[0])), 200 - 16, 'y se puede vaciar');
});
prueba('Monumentos en 3D: las ventanas asoman por fuera del muro, repartidas y a su altura', () => {
  const F = require('./formas-3d'),
    v = F.vanos([0, 0], [20, 0], 4, 1.5, 3, 6);
  igual(v.length, 4, 'cuatro');
  cierto(
    v.every(p => p.c == 'hueco' && p.b == 3 && p.h == 6),
    'de tres a seis metros'
  );
  // Andando de A a B, el exterior queda a la derecha (aquí, y negativa)
  cierto(
    v.every(p => Math.min(...p.r[0].map(q => q[1])) < 0),
    'por fuera'
  );
  const arco = F.vanos([0, 0], [20, 0], 1, 2, 0, 6, { arco: true });
  cierto(arco.length > 1 && Math.max(...arco.map(p => p.h)) <= 6.01, 'con arco, en rodajas y sin pasarse');
});
prueba('Monumentos en 3D: cada modelo es de un monumento de la app', app => {
  const { MODELOS, ANADIDOS, TEJADOS } = require('./modelos-monumentos'),
    ids = app('MONUMENTOS').map(m => m.id);
  igual(
    [MODELOS, ANADIDOS, TEJADOS].flatMap(o => Object.keys(o)).filter(id => !ids.includes(id)),
    [],
    'ninguno suelto'
  );
  cierto(
    Object.values(TEJADOS).every(([alero, cumbre]) => alero > 2 && cumbre > alero),
    'la cumbrera, por encima del alero'
  );
});

prueba('Edificios emblemáticos en 3D: cada uno con su ficha y su edificio de OSM', app => {
  const { DE_LA_APP } = require('./modelos-emblematicos'),
    { MODELOS, TEJADOS } = require('./modelos-monumentos'),
    ids = app('MONUMENTOS').map(m => m.id),
    edificios = app('EDIFICIOS_MONUMENTOS'),
    conOsm = Object.entries(DE_LA_APP).filter(([, e]) => e.osm);
  igual(
    Object.keys(DE_LA_APP).filter(id => !ids.includes(id) || MODELOS[id] || TEJADOS[id]),
    [],
    'todos tienen ficha y un solo modelo'
  );
  igual(
    conOsm.filter(([id, e]) => !edificios.some(x => x.m == id && x.osm == e.osm)).map(([id]) => id),
    [],
    'el edificio generado es el de su modelo'
  );
  const osm = edificios.flatMap(e => [e.osm, ...(e.mas || [])]);
  igual(new Set(osm).size, osm.length, 'un edificio no es de dos monumentos');
});

prueba('Ciudad en 3D: las partes de un edificio del Catastro se juntan en sus cuerpos', () => {
  const { juntarPartes } = require('./plantas-catastro'),
    { area } = require('./formas-3d'),
    caja = (x0, y0, x1, y1) => [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
      [x0, y0]
    ],
    parte = (id, plantas, ...r) => ({ id, plantas, poligonos: [r] }),
    total = l => Math.round(l.reduce((s, e) => s + area(e.r), 0));
  let l = juntarPartes([parte('a', 5, caja(0, 0, 20, 20)), parte('a', 4, caja(20, 0, 20.8, 20))]);
  igual([l.length, l[0].plantas, total(l)], [1, 5, 416], 'el vuelo de los balcones va con el edificio');
  l = juntarPartes([parte('a', 5, caja(0, 0, 20, 20)), parte('a', 1, caja(20, 0, 30, 20))]);
  igual(l.map(e => e.plantas).sort(), [1, 5], 'el bajo del patio, aparte');
  l = juntarPartes([parte('a', 5, caja(0, 0, 20, 20)), parte('a', 6, caja(20, 0, 30, 20))], () => 16);
  igual(l.length, 1, 'a la misma altura, un solo tejado');
  igual(juntarPartes([parte('a', 0, caja(0, 0, 20, 20))]), [], 'un sótano no se levanta');
  l = juntarPartes([parte('a', 3, caja(0, 0, 30, 30), caja(2, 2, 5, 5), caja(10, 10, 20, 20))]);
  igual([l[0].r.length, total(l)], [2, 800], 'los patios de luces pequeños se tapan; los grandes, no');
});

prueba('Árboles en 3D: uno por copa, y nada de fachadas ni farolas', () => {
  const { arbolesDe, piezasDe } = require('./arboles'),
    lado = 20,
    capa = puntos => {
      const v = new Float32Array(lado * lado);
      puntos.forEach(([i, j, h]) => (v[j * lado + i] = h));
      return { ncols: lado, nrows: lado, v };
    },
    copa = (i, j, h) => [-1, 0, 1].flatMap(a => [-1, 0, 1].map(b => [i + a, j + b, a || b ? h * 0.7 : h])),
    verde = () => 20,
    nada = capa([]);
  let l = arbolesDe(capa([...copa(5, 5, 8), ...copa(12, 12, 12)]), nada, verde);
  igual(
    l.map(a => a.h),
    [8, 12],
    'dos copas, dos árboles'
  );
  cierto(l[0].x > 0 && l[0].r >= 1.5 && l[0].r <= 4.5, 'con una copa razonable');
  igual(arbolesDe(capa(copa(5, 5, 8)), nada, () => 0).length, 0, 'lo que no es verde no es un árbol');
  igual(arbolesDe(capa(copa(5, 5, 2)), nada, verde).length, 0, 'ni un seto');
  l = arbolesDe(capa([[5, 5, 22]]), capa([[6, 5, 22]]), verde);
  igual(l.length, 0, 'ni un trozo de fachada');
  const [abajo, arriba] = piezasDe([100, 100], 10, 12);
  igual([abajo.p.h, arriba.p.h, arriba.p.a], [arriba.p.b, 10, 1], 'el remate, encima de la copa');
});

prueba('Ciudad en 3D: una tesela escrita se lee igual, con sus patios', () => {
  const { escribirTesela, leerTesela } = require('./mvt'),
    piezas = [
      {
        p: { h: 9.4, b: 3 },
        r: [
          [
            [0, 0],
            [300, 0],
            [300, 200],
            [0, 200]
          ],
          [
            [20, 40],
            [40, 40],
            [40, 20]
          ]
        ]
      },
      {
        p: { h: 12, c: 1 },
        r: [
          [
            [-5, 8190],
            [8200, 8190],
            [4, 9000]
          ]
        ]
      }
    ];
  igual(
    leerTesela(escribirTesela('ciudad', 8192, piezas)),
    { nombre: 'ciudad', extension: 8192, piezas },
    ''
  );
});

// --- Ejecución ----------------------------------------------------------------
const app = cargarApp();
let fallos = 0;
(async () => {
  for (const { nombre, fn } of pruebas)
    try {
      await fn(app);
      console.log('✓ ' + nombre);
    } catch (e) {
      fallos++;
      console.log('✗ ' + nombre + '\n    ' + e.message);
    }
  console.log(
    fallos ? `\n${fallos} prueba(s) fallida(s)` : `\nTodas las pruebas de lógica pasan (${pruebas.length}).`
  );
  process.exit(fallos ? 1 : 0);
})();
