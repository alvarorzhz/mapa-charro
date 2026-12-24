// Logros. Cada logro es { id, n (nombre), d (descripción), c (llevas), m (meta), cat (categoría, para su
// medalla), col (si es una colección) }; está conseguido si c >= m. Los ids solo se usan para saber cuáles acaban de conseguirse
// (no se guardan), pero conviene no cambiarlos.
//
// Se generan solos a partir de los datos, con dos moldes:
//   escalones(): de un contador (zonas pisadas, monumentos, partidas…) salen varios logros con metas
//                crecientes; «mitad» y «todo» se calculan con el total, así que crecen con los datos
//   coleccion(): «todas las de…» un grupo de cosas; se crea uno por cada grupo de zonas, época, ruta,
//                comarca y estilo de monumento. Al añadir una ruta, una época o un estilo, su logro sale solo.

// Visitas y usos guardados en progreso.j (ver estado.js)
const datoJ = (campo, vacio) => (estadoApp.progreso.j && estadoApp.progreso.j[campo]) || vacio;
const monumentosVisitados = () => datoJ('mo', []);
const esMonumento = m => !!m && categoriaMonumento(m) != 'ciudad';
const paradasVisitadas = idRuta => datoJ('r', {})[idRuta] || [];
const paradaVisitada = (ruta, p) =>
  typeof p == 'string' ? monumentosVisitados().includes(p) : paradasVisitadas(ruta.id).includes(p.id);
const rutaCompleta = r => r.paradas.every(p => paradaVisitada(r, p));

// Días seguidos con el reto del día hecho, hasta hoy (o hasta ayer, si hoy aún no se ha jugado)
function rachaReto() {
  const dias = new Set(datoJ('h', []));
  let dia = fechaHoy();
  if (!dias.has(dia)) dia = sumarDias(dia, -1);
  let n = 0;
  while (dias.has(dia)) {
    n++;
    dia = sumarDias(dia, -1);
  }
  return n;
}

// La racha más larga que se ha hecho nunca: la apuntada (j.rm) o la que se ve en los días guardados
function mejorRacha() {
  const dias = [...new Set(datoJ('h', []))].sort();
  let mejor = 0,
    seguidos = 0;
  dias.forEach((f, i) => {
    seguidos = i && dias[i - 1] == sumarDias(f, -1) ? seguidos + 1 : 1;
    mejor = Math.max(mejor, seguidos);
  });
  return Math.max(mejor, datoJ('rm', 0), rachaReto());
}

// Moldes
const escalones = (cat, c, total, metas) =>
  metas
    .map(([id, meta, n, d]) => {
      const m = meta == 'todo' ? total : meta == 'mitad' ? Math.ceil(total / 2) : meta;
      return { id, cat, n, d: d.replace('{m}', m), c, m };
    })
    .filter((a, i, l) => a.m > 0 && a.m <= total && l.findIndex(o => o.m == a.m) == i); // sin metas repetidas
const coleccion = (id, cat, n, d, cosas, hecha) =>
  cosas.length >= 2 ? [{ id, cat, n, d, c: cosas.filter(hecha).length, m: cosas.length, col: true }] : [];
// Como slug(), pero sin quitar los guiones de los extremos: los ids de logros ya guardados dependen de ello
const slugLogro = t => normalizar(t).replace(/[^a-z0-9]+/g, '-');

// Nombre del logro de cada grupo de zonas (NOMBRES_GRUPOS); si se añade un grupo, sale «<grupo> completo»
const LOGRO_DE_GRUPO = [
  'Casco completo',
  'Norte completo',
  'Este completo',
  'Oeste completo',
  'Sur completo',
  'Vuelta al alfoz'
];
// Estilos de los monumentos que dan logro, si hay dos o más de ese estilo
const ESTILOS_LOGRO = [
  ['Plateresco', 'Ruta plateresca'],
  ['Barroco', 'Ruta barroca'],
  ['Románico', 'Ruta románica'],
  ['Gótico', 'Ruta gótica'],
  ['Renacentista', 'Ruta renacentista'],
  ['Modernista', 'Ruta modernista']
];

function calcularLogros() {
  const pisada = id => estadoApp.progreso.z[id] == 'v',
    pisadas = todasLasZonas.filter(z => pisada(z.id)),
    j = estadoApp.progreso.j || {},
    gps = (estadoApp.progreso.gv || []).length,
    pueblosPisados = pueblos.filter(m => estadoMunicipio(m) == 'v'),
    pedaniasPisadas = pedanias.filter(p => estadoClave(p.k) == 'v'),
    ciudad = z => z.g < 5;
  return [
    // --- Zonas del mapa ---
    ...escalones('zonas', pisadas.length, todasLasZonas.length, [
      ['p', 1, 'Primer vítor', 'Marca tu primer sitio como «He estado»'],
      ['e', 10, 'Explorador', 'Pisa {m} zonas'],
      ['z25', 25, 'Callejero', 'Pisa {m} zonas'],
      ['h', 'mitad', 'Medio mapa', 'Pisa la mitad de las zonas ({m})'],
      ['t', 'todo', 'Charro de pura cepa', 'Pisa todas las zonas ({m})']
    ]),
    ...NOMBRES_GRUPOS.flatMap((nombre, g) =>
      coleccion(
        'k' + g,
        'grupo',
        LOGRO_DE_GRUPO[g] || nombre + ': completo',
        g == 5
          ? 'Pisa los pueblos de alrededor'
          : 'Pisa toda la ' + nombre.toLowerCase().replace('zona sur, al otro lado del tormes', 'zona sur'),
        todasLasZonas.filter(z => z.g == g),
        z => pisada(z.id)
      )
    ).map(a => (a.id == 'k0' ? { ...a, d: 'Pisa todo el casco histórico' } : a)),
    ...coleccion(
      'gr',
      'zonas',
      'Los grandes',
      'Pisa los grandes barrios (Garrido, Pizarrales, Prosperidad…)',
      zonas.filter(z => z.t && ciudad(z)),
      z => pisada(z.id)
    ),
    ...coleccion(
      'ly',
      'leyendas',
      'Cazador de leyendas',
      'Pisa todas las zonas que tienen leyenda',
      zonas.filter(z => z.ly.length),
      z => pisada(z.id)
    ),
    {
      id: 'rv',
      cat: 'rio',
      n: 'Cruzar el Tormes',
      d: 'Pisa 3 barrios del sur y 3 del norte',
      c: Math.min(pisadas.filter(z => z.g == 4).length, 3) + Math.min(pisadas.filter(z => z.g < 4).length, 3),
      m: 6
    },
    {
      id: 'wi',
      cat: 'deseo',
      n: 'Soñador',
      d: 'Apunta 5 sitios como «Quiero ir»',
      c: Object.values(estadoApp.progreso.z).filter(x => x == 'w').length,
      m: 5
    },
    {
      id: 'fr',
      cat: 'rana',
      n: 'Rana a la vista',
      d: 'Encuentra la rana escondida en el mapa',
      c: estadoApp.progreso.f ? 1 : 0,
      m: 1
    },
    ...escalones('gps', gps, Infinity, [
      ['g1', 1, 'Aquí mismo', 'Marca un sitio estando en él, con el botón Estoy aquí'],
      ['g5', 5, 'Con las botas puestas', 'Marca {m} sitios estando en ellos'],
      ['g15', 15, 'Suela gastada', 'Marca {m} sitios estando en ellos']
    ]),
    // --- Fichas y «Salamanca en el tiempo» ---
    ...escalones('lectura', datoJ('fl', []).length, zonas.length, [
      ['fl10', 10, 'Curioso', 'Abre la ficha de {m} zonas'],
      ['flt', 'todo', 'Enciclopedia charra', 'Abre la ficha de todas las zonas ({m})']
    ]),
    ...coleccion(
      'et',
      'epoca',
      'Viaje en el tiempo',
      'Recorre todas las etapas de «Salamanca en el tiempo»',
      CLAVES_ETAPA,
      c => datoJ('et', []).includes(c)
    ),
    ...ETAPAS.flatMap(([anio, nombre], i) =>
      coleccion(
        'ep' + CLAVES_ETAPA[i], // la clave fija: el logro no cambia al partir o añadir etapas
        'epoca',
        nombre,
        'Pisa las zonas que nacen en esta época (' + anio + ')',
        zonas.filter(z => EPOCA_ZONA[z.id] && EPOCA_ZONA[z.id][0] == i),
        z => pisada(z.id)
      )
    ),
    // --- Monumentos y rutas a pie ---
    // Sin los sitios de la ciudad de hoy (estaciones, cines…): esos no son monumentos
    ...escalones(
      'monumento',
      monumentosVisitados().filter(id => esMonumento(buscarMonumento(id))).length,
      MONUMENTOS.filter(esMonumento).length,
      [
        ['mo1', 1, 'Primera visita', 'Visita un monumento (pulsa «He estado aquí» en su ficha)'],
        ['mo5', 5, 'Turista de primera', 'Visita {m} monumentos'],
        ['mot', 'todo', 'Guía de la ciudad', 'Visita todos los monumentos del mapa ({m})']
      ]
    ),
    ...ESTILOS_LOGRO.flatMap(([estilo, nombre]) =>
      coleccion(
        'es-' + slugLogro(estilo),
        'monumento',
        nombre,
        'Visita los monumentos de estilo ' + estilo.toLowerCase(),
        MONUMENTOS.filter(m => (m.estilo || '').toLowerCase().includes(estilo.toLowerCase())),
        m => monumentosVisitados().includes(m.id)
      )
    ),
    ...[...RUTAS, ...RUTAS_PROVINCIA].map(r => ({
      id: 'ru-' + r.id,
      cat: 'ruta',
      n: r.nombre,
      d: 'Pasa por todas sus paradas (pulsa «He estado aquí» en cada una)',
      c: r.paradas.filter(p => paradaVisitada(r, p)).length,
      m: r.paradas.length
    })),
    ...coleccion('ru-todas', 'ruta', 'Andarín', 'Completa todas las rutas a pie', RUTAS, rutaCompleta),
    // Rutas marcadas con «La he hecho» (j.rs, ruta.js)
    ...escalones('ruta', rutasHechas().length, RUTAS.length + RUTAS_PROVINCIA.length, [
      ['rh1', 1, 'Primera ruta', 'Marca una ruta como «La he hecho»'],
      ['rh3', 3, 'Rutero', 'Haz {m} rutas'],
      ['rht', 'todo', 'Trotamundos charro', 'Haz todas las rutas, a pie y en coche ({m})']
    ]),
    ...coleccion(
      'rhp',
      'ruta',
      'De ruta por la provincia',
      'Haz todas las rutas en coche por la provincia',
      RUTAS_PROVINCIA,
      r => estadoRuta(r.id) == 'v'
    ),
    // --- Reto del día ---
    ...escalones('reto', datoJ('n', 0), Infinity, [
      ['jn1', 1, 'Primera partida', 'Termina una partida de «¿Dónde está?»'],
      ['jn10', 10, 'Jugador habitual', 'Termina {m} partidas']
    ]),
    ...escalones('reto', mejorRacha(), Infinity, [
      ['jr3', 3, 'Tres en raya', 'Haz el reto del día {m} días seguidos'],
      ['jr7', 7, 'Semana charra', 'Haz el reto del día {m} días seguidos'],
      ['jr30', 30, 'Mes charro', 'Haz el reto del día {m} días seguidos']
    ]),
    {
      id: 'j8',
      cat: 'reto',
      n: 'Puntería',
      d: 'Saca 800 puntos o más en una partida',
      c: j.m >= 800 ? 1 : 0,
      m: 1
    },
    { id: 'j10', cat: 'reto', n: 'Pleno', d: 'Acierta las 10 pistas de una partida', c: j.pf ? 1 : 0, m: 1 },
    // --- Compartir ---
    {
      id: 'ms',
      cat: 'compartir',
      n: 'Mi Salamanca',
      d: 'Crea la imagen de «Mi Salamanca»',
      c: datoJ('ms', 0) ? 1 : 0,
      m: 1
    },
    ...escalones('compartir', datoJ('cp', 0), Infinity, [
      ['cp3', 3, 'Embajador', 'Comparte {m} sitios con alguien']
    ]),
    // --- Palabras charras (palabras.js) ---
    ...escalones('detalle', detallesEncontrados().length, DETALLES.length, [
      ['de1', 1, 'Ojo avizor', 'Encuentra un detalle escondido'],
      ['de5', 5, 'Buen ojo', 'Encuentra {m} detalles escondidos'],
      ['deall', 'todo', 'Ojo de lince', 'Encuentra los {m} detalles escondidos']
    ]),
    // Salamanca de noche (noche.js): leyendas leídas de noche, en j.ln
    ...escalones(
      'noche',
      datoJ('ln', []).filter(id => LEYENDAS_NOCHE.some(l => l.id == id)).length,
      LEYENDAS_NOCHE.length,
      [
        ['no1', 1, 'Noctámbulo', 'Lee una leyenda de Salamanca de noche'],
        ['noall', 'todo', 'Alma en pena', 'Lee de noche las {m} leyendas de Salamanca de noche']
      ]
    ),
    ...escalones('palabras', datoJ('pv', []).length, PALABRAS_CHARRAS.length, [
      ['pa1', 1, 'Hablas charro', 'Descubre tu primera palabra charra'],
      ['pam', 'mitad', 'Pejilguero', 'Descubre {m} palabras charras'],
      ['pat', 'todo', 'Charro lígrimo', 'Descubre las {m} palabras charras']
    ]),
    // --- Provincia ---
    ...escalones('provincia', pueblosPisados.filter(m => !m.z).length, Infinity, [
      ['p1', 1, 'Saliendo del alfoz', 'Pisa tu primer pueblo de la provincia (pestaña Provincia)']
    ]),
    ...escalones('provincia', pueblosPisados.length, pueblos.length, [
      ['pu10', 10, 'Dominguero', 'Pisa {m} pueblos de la provincia'],
      ['p25', 25, 'Trotapueblos', 'Pisa {m} pueblos de la provincia'],
      ['p100', 100, 'Charro de mapa entero', 'Pisa {m} pueblos de la provincia']
    ]),
    ...escalones('provincia', pedaniasPisadas.length, pedanias.length, [
      ['pe1', 1, 'De anejo en anejo', 'Pisa una pedanía'],
      ['pe10', 10, 'Pedáneo', 'Pisa {m} pedanías']
    ]),
    ...coleccion(
      'pfi',
      'provincia',
      'Pueblos con historia',
      'Pisa los pueblos que tienen ficha',
      pueblos.filter(m => PUEBLOS[m.n]),
      m => estadoMunicipio(m) == 'v'
    ),
    ...coleccion(
      'tch',
      'comarca',
      'Tierra charra',
      'Pisa un pueblo de cada comarca',
      PROVINCIA.com.map((_, ci) => ci),
      ci => pueblosPisados.some(m => m.c == ci)
    ),
    ...PROVINCIA.com.flatMap((nombre, ci) =>
      coleccion(
        'co' + ci,
        'comarca',
        nombre + ' al completo',
        'Pisa todos los pueblos de la comarca',
        pueblos.filter(m => m.c == ci),
        m => estadoMunicipio(m) == 'v'
      )
    )
  ];
}

// Cosas hechas con la app que cuentan para los logros (en progreso.j): con valor, lo añade a esa
// lista (fichas abiertas, etapas vistas); sin valor, suma 1 (partidas, veces que se comparte)
function apuntarUso(campo, valor) {
  const j = (estadoApp.progreso.j = estadoApp.progreso.j || {});
  if (valor !== undefined && (j[campo] || []).includes(valor)) return;
  conAvisoDeLogros(() => {
    if (valor === undefined) j[campo] = (j[campo] || 0) + 1;
    else j[campo] = [...(j[campo] || []), valor];
    guardar({ uso: true });
    actualizar();
  });
}

// --- Visitar un monumento o una parada propia de una ruta ---------------------------------
const estaVisitada = v =>
  v.tipo == 'mo' ? monumentosVisitados().includes(v.id) : paradasVisitadas(v.ruta).includes(v.id);
function ponerVisita(v, si) {
  const j = (estadoApp.progreso.j = estadoApp.progreso.j || {});
  if (v.tipo == 'mo') {
    const mo = new Set(j.mo || []);
    si ? mo.add(v.id) : mo.delete(v.id);
    j.mo = [...mo];
  } else {
    j.r = j.r || {};
    const r = new Set(j.r[v.ruta] || []);
    si ? r.add(v.id) : r.delete(v.id);
    j.r[v.ruta] = [...r];
  }
  guardar();
  actualizar();
  pintarBotonesFicha();
}
function marcarVisita(v = estadoApp.visitaAbierta) {
  if (!v) return;
  apuntarTarea('marca'); // medicion.js
  conAvisoDeLogros(() => {
    if (estaVisitada(v)) {
      ponerVisita(v, false);
      aviso(v.n + ': quitado de «He estado aquí»', {
        accion: [
          'Deshacer',
          () => {
            ponerVisita(v, true);
            aviso('Recuperado: ' + v.n, { tipo: 'exito' });
          }
        ]
      });
    } else {
      ponerVisita(v, true);
      aviso('¡Vítor! ' + v.n + (progresoDeLogro(v) ? ' · ' + progresoDeLogro(v) : ''), { tipo: 'exito' });
      tocarTamboril();
    }
  });
}
// «3 de 9 en Ruta monumental»: cómo va el logro al que suma una visita
function progresoDeLogro(v) {
  const id =
      v.tipo == 'ru'
        ? 'ru-' + v.ruta
        : rutaActiva
          ? 'ru-' + rutaActual().id
          : esMonumento(buscarMonumento(v.id))
            ? 'mot'
            : '',
    a = calcularLogros().find(x => x.id == id);
  return a && a.c < a.m ? a.c + ' de ' + a.m + ' en «' + a.n + '»' : '';
}

// --- Pintar: el siguiente logro, a la vista, y la lista con medallas -----------------------
// Medallas: pictogramas propios (caja de 24 × 24, solo trazos, como los de «Explora» y los monumentos)
const MEDALLAS = {
  zonas:
    'M12 21.5s-6.5-6.3-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11.5-6.5 11.5zM9.5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  grupo: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M15.5 8.5l-2 5-5 2 2-5z',
  leyendas:
    'M6 3.5h12v14a3 3 0 0 1-3 3H6a3 3 0 0 1 0-6h9M6 3.5a2.25 2.25 0 0 0 0 4.5h2M10.5 8h4.5M10.5 11.5h4.5',
  rio: 'M2 9h20M2 9v11h1.5a4.25 4.25 0 0 1 8.5 0 4.25 4.25 0 0 1 8.5 0H22V9',
  deseo: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  rana: 'M5 10a3 3 0 1 1 5-2.2h4A3 3 0 1 1 19 10c1.3 1.3 2 3 2 4.5C21 18 17 20 12 20s-9-2-9-5.5C3 13 3.7 11.3 5 10zM6.5 7.5h.01M17.5 7.5h.01M8.5 15c2 1.3 5 1.3 7 0',
  detalle: 'M4 10.5a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0M15.2 15.2 21 21',
  noche: 'M9 10h6v11H9zM7 21h10M12 10V8.5M12 2.5c1.5 1.8 2 3 2 3.8a2 2 0 0 1-4 0c0-.8.5-2 2-3.8z',
  gps: 'M7 3h5v8l6.5 3a3 3 0 0 1 2 2.8V19H4V3zM4 15h16.5M7 7h5',
  provincia: 'M3 6l6-2.5 6 2.5 6-2.5v14.5L15 20.5 9 18l-6 2.5zM9 3.5V18M15 6v14.5',
  comarca:
    'M12 22V8M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zm0 0c2-1 3-3 3-5-2 1-3 3-3 5zM12 13c-2-1-3.5-3-3.5-5 2 .8 3.5 3 3.5 5zm0 0c2-1 3.5-3 3.5-5-2 .8-3.5 3-3.5 5zM12 18c-2-1-3.5-3-3.5-5 2 .8 3.5 3 3.5 5zm0 0c2-1 3.5-3 3.5-5-2 .8-3.5 3-3.5 5z',
  epoca: 'M4 21V9h3v2h2V9h2v2h2V9h2v2h2V9h3v12M3 21h18M10 21v-4a2 2 0 0 1 4 0v4',
  ruta: 'M8 3c1.7 0 2.5 2 2.5 4.5S9.5 12 8 12 5.5 10 5.5 7.5 6.3 3 8 3zM6 14.5h4V16a2 2 0 0 1-4 0zM16 8c1.7 0 2.5 2 2.5 4.5S17.5 17 16 17s-2.5-2-2.5-4.5S14.3 8 16 8zM14 19.5h4V21a2 2 0 0 1-4 0z',
  monumento: 'M3 9l9-5 9 5zM5.5 9v9M9.5 9v9M14.5 9v9M18.5 9v9M3 18h18M2 21h20',
  reto: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
  lectura: 'M2 5c3-1 7-1 10 1.5C15 4 19 4 22 5v14c-3-1-7-1-10 1.5C9 18 5 18 2 19zM12 6.5v14',
  compartir: 'M3 10v4h3l8 5V5L6 10zM17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11',
  palabras: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5',
  // Pictogramas de cada logro (ICONO_LOGRO): que no se repitan entre los de una misma familia
  brocha: 'M12 2.5V9M9 9h6v3H9zM9 12c0 3.5-.8 6-2 9h10c-1.2-3-2-5.5-2-9M12 16v5',
  prismaticos:
    'M3 16.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M14 16.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M4 15l2-9h3l1 10M20 15l-2-9h-3l-1 10M10 12h4',
  poste: 'M12 2.5v19M9 21.5h6M12 5h7l2 2.25-2 2.25h-7M12 11.5H5l-2 2.25L5 16h7',
  mitad: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 3v18M12 7h7.5M12 10h8.8M12 14h8.8M12 17h7.5',
  sombrero:
    'M2 16c0 1.7 4.5 3 10 3s10-1.3 10-3-4.5-2.5-10-2.5S2 14.3 2 16zM7 15V9.5C7 7 9 5.5 12 5.5s5 1.5 5 4V15M7 12.5c3 .8 7 .8 10 0',
  casas: 'M2 21h20M3 21V11l4-4 4 4v10M11 21V8l5-5 5 5v13M6 14h2M6 17.5h2M14 11h4M14 15h4',
  catedral: 'M3 21h18M5 21v-8h5M10 21V8l2.5-5L15 8v13M15 13h4v8M12.5 21v-3M11.5 11h2',
  norte: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 5.5 15 12l-3 1.5L9 12zM12 13.5V18',
  este: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M18.5 12 12 15l-1.5-3L12 9zM10.5 12H6',
  oeste: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M5.5 12 12 9l1.5 3L12 15zM13.5 12H18',
  sur: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 18.5 9 12l3-1.5 3 1.5zM12 10.5V6',
  vuelta: 'M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
  diana:
    'M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0M9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M12 2v3M12 19v3M2 12h3M19 12h3',
  suela:
    'M9.5 2.5c3 0 4.5 2.5 4.5 6 0 2.5-1 4-1 6.5 0 3.5-1 6.5-3.5 6.5S6 19 6 15.5c0-2-1-4-1-7 0-3.5 1.5-6 4.5-6zM8 16.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M7.5 7h4.5M7.5 10.5h4.5',
  libros: 'M4 4h4v17H4zM8 6h4v15H8zM13 5.5l3.8-1 4 15.5-3.8 1zM4 8h4M8 10h4',
  reloj: 'M6 2.5h12M6 21.5h12M7 2.5c0 5 5 6 5 9.5s-5 4.5-5 9.5M17 2.5c0 5-5 6-5 9.5s5 4.5 5 9.5M9.5 18.5h5',
  choza: 'M2 20.5h20M4.5 20.5V13M19.5 20.5V13M3 13.5 12 5l9 8.5M10 20.5v-4a2 2 0 0 1 4 0v4M12 5V3',
  arco: 'M2.5 6h19M3 9h18M4 9v12M20 9v12M3 21h4M17 21h4M4 6V4h16v2M8 21v-6a4 4 0 0 1 8 0v6',
  corona: 'M4 18h16M4 18 3 8l5 4 4-6 4 6 5-4-1 10M4 21h16M12 14.5h.01',
  birrete: 'M2 9l10-4.5L22 9l-10 4.5zM6 11v5c1.5 1.5 3.5 2 6 2s4.5-.5 6-2v-5M22 9v6',
  pluma: 'M20.5 3.5C12 4 7 10 5.5 18.5M20.5 3.5c-.5 7-5.5 12-13 13M3.5 21l2-2.5M11 11.5l-2.5-1',
  soportales:
    'M2 20.5h20M3 20.5V6h18v14.5M2 6h20M3 10h18M5.5 20.5v-4a2.5 2.5 0 0 1 5 0v4M13.5 20.5v-4a2.5 2.5 0 0 1 5 0v4',
  canon:
    'M3 9.5 17 5l1.5 4.5L5 14zM18 5.8l2.5-.8.9 2.8-2.5.8M5 16.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M8.5 16.5h.01M2 21h20',
  tren: 'M3 17V9h8v8M11 12h7l2.5 5M5 9V5h4v4M14 12V7h2v5M2 17h19M5.5 19.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M14.5 19.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M5 12h4',
  fabrica: 'M2 21h20M3 21V11l5 3v-3l5 3v-3l5 3M18 21V4h3v17M7 18h2M12 18h2',
  radio: 'M3 9h18v11H3zM7 9l9-5M7.5 14.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15 12.5h3M15 15h3M15 17.5h3',
  torres:
    'M2 21h20M4 21V10h6v11M10 21V4h6v17M16 21v-8h4v8M12.5 7.5h1M12.5 11h1M12.5 14.5h1M6.5 13.5h1M6.5 17h1',
  entrada: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v2M15 11v2M15 15v2',
  camara: 'M3 8h4l2-3h6l2 3h4v12H3zM8.5 13.5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0',
  concha:
    'M12 20.5 3 11c0-4.5 4-7.5 9-7.5s9 3 9 7.5zM12 20.5V3.5M12 20.5 7.5 4.5M12 20.5l4.5-16M12 20.5 4 7.5M12 20.5l8-13',
  salomonica: 'M8.5 3h7M8.5 21h7M10 3c4 2-4 4 0 6s-4 4 0 6-4 4 0 6M14 3c-4 2 4 4 0 6s4 4 0 6 4 4 0 6',
  romanico: 'M5 21V10a7 7 0 0 1 14 0v11zM2.5 21h19M9 21v-8a3 3 0 0 1 6 0v8',
  gotico:
    'M5 21V11c0-5 4-7.5 7-9 3 1.5 7 4 7 9v10zM2.5 21h19M9.5 21v-8c0-2 1.2-3.5 2.5-4.5 1.3 1 2.5 2.5 2.5 4.5v8',
  cupula: 'M3 21h18M5 21v-6h14v6M5 15a7 7 0 0 1 14 0M12 8V3M10.5 4.5h3M9 21v-3M15 21v-3',
  lirio:
    'M12 21v-9M12 12c-4 0-6-3-6-7 3 0 6 2 6 7zm0 0c4 0 6-3 6-7-3 0-6 2-6 7zM12 17c-2.5 0-4.5-1-5.5-3M12 17c2.5 0 4.5-1 5.5-3',
  coche: 'M3 16v-4l2.5-5h13l2.5 5v4zM3 12h18M5 16v2.5M19 16v2.5M6.5 14h.01M17.5 14h.01',
  meta: 'M5 21V3M5 4h14v9H5M5 8.5h14M9.5 4v9M14 4v9',
  mochila: 'M6 9a6 6 0 0 1 12 0v11H6zM9 4V3h6v1M6 13h12M10 13v2.5h4V13',
  montana: 'M2 20l7-12 4 6 3-4 6 10zM7.5 10.5 9 12l1.5-1.5',
  globo: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3c3 3 3.5 15 0 18M12 3c-3 3-3.5 15 0 18',
  carretera: 'M9 3 4 21M15 3l5 18M12 5v2.5M12 10.5v3M12 16.5V20',
  pregunta: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01',
  tresEnRaya: 'M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17M4.5 19.5l15-15',
  calendario:
    'M3 6h18v15H3zM3 10h18M8 3.5v4M16 3.5v4M7 14h.01M10.3 14h.01M13.6 14h.01M17 14h.01M7 17.5h.01M10.3 17.5h.01M13.6 17.5h.01',
  llama:
    'M12 21.5c-4 0-6.5-2.8-6.5-6.5 0-4 3-6 4-10 2 1.5 3 3.5 3 5.5 1-.7 1.8-2 2-3.5 2 2 4 4.5 4 8 0 3.7-2.5 6.5-6.5 6.5zM12 21.5c-1.7 0-3-1.2-3-3 0-2 1.5-3 2-4.5 1.5 1 4 2.5 4 4.5 0 1.8-1.3 3-3 3z',
  pleno: 'M2 12.5l4.5 4.5L15 7.5M10.5 15.5 12 17l9.5-10.5',
  foto: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15.5 8.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
  ojo: 'M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  lince:
    'M5 9.5 4 3l5 3.5h6L20 3l-1 6.5c1.3 1.6 2 3.4 2 5.5 0 3.5-4 6-9 6s-9-2.5-9-6c0-2.1.7-3.9 2-5.5zM4 3V1.5M20 3V1.5M9 12.5h.01M15 12.5h.01M10.5 16l1.5 1 1.5-1',
  fantasma:
    'M5 21V10a7 7 0 0 1 14 0v11l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2zM9.5 10.5h.01M14.5 10.5h.01M10.5 14a2 2 0 0 0 3 0',
  pajaro:
    'M3 13c2 0 3.5-1 4.5-3A5 5 0 0 1 17 9.5l3.5-1-2.5 2.5c0 4.5-3.5 8-8.5 8C6 19 4 16.5 3 13zM14.5 9.5h.01M9 19l-1 2.5M12 18.5l1 3',
  abecedario: 'M4 4h13a3 3 0 0 1 3 3v14H7a3 3 0 0 1-3-3zM4 18a3 3 0 0 1 3-3h13M9 12l3-6.5 3 6.5M10 10h4',
  salida: 'M4 4h11l5 5-5 5H4zM12 14v7.5M9 21.5h6M7.5 9h6M11 6.5 13.5 9 11 11.5',
  sombrilla: 'M3 11a9 9 0 0 1 18 0zM12 11v8.5a2 2 0 0 1-4 0M12 2v2',
  mapaHecho: 'M3 6l6-2.5 6 2.5 6-2.5v8M3 6v14.5L9 18l4 1.7M9 3.5V18M15 6v6M14.5 18l2.5 2.5 4.5-5',
  casita: 'M3 11 12 4l9 7M5 9.5V20h14V9.5M10 20v-5h4v5',
  espadana:
    'M4 21V10l8-7 8 7v11M2 21h20M9 13V9.5a3 3 0 0 1 6 0V13zM10.5 12c0-1.2.6-2 1.5-2s1.5.8 1.5 2zM10 21v-4h4v4',
  escudo: 'M4 4h16v7c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10zM12 4v17M4 11h16',
  toro: 'M3 5c0 3 2 4.5 5 4.5M21 5c0 3-2 4.5-5 4.5M8 9.5h8l-.5 6c-.3 3-1.7 5-3.5 5s-3.2-2-3.5-5zM8 10.5 5.5 12M16 10.5l2.5 1.5M10 17.5h.01M14 17.5h.01M9.8 12.5h.01M14.2 12.5h.01',
  // La de «logros» del marcador y el trofeo de lo que no tiene categoría
  logros:
    'M8 2.5l2.5 6M16 2.5l-2.5 6M7 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 12.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-1-1.8 1 .35-2L9.1 14.6l2-.3z',
  trofeo: 'M7 3h10v5a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5v4'
};
// Cada logro con su pictograma (si no está aquí, el de su categoría): los de una misma serie no se repiten
const ICONO_LOGRO = {
  p: 'brocha',
  e: 'prismaticos',
  z25: 'poste',
  h: 'mitad',
  t: 'sombrero',
  k0: 'catedral',
  k1: 'norte',
  k2: 'este',
  k3: 'oeste',
  k4: 'sur',
  k5: 'vuelta',
  gr: 'casas',
  g1: 'diana',
  g15: 'suela',
  flt: 'libros',
  et: 'reloj',
  mo1: 'entrada',
  mo5: 'camara',
  'ru-todas': 'meta',
  rh1: 'mochila',
  rh3: 'montana',
  rht: 'globo',
  rhp: 'carretera',
  jn1: 'pregunta',
  jn10: 'trofeo',
  jr3: 'tresEnRaya',
  jr7: 'calendario',
  jr30: 'llama',
  j10: 'pleno',
  ms: 'foto',
  de5: 'ojo',
  deall: 'lince',
  noall: 'fantasma',
  pam: 'pajaro',
  pat: 'abecedario',
  p1: 'salida',
  pu10: 'sombrilla',
  p100: 'mapaHecho',
  pe1: 'casita',
  pe10: 'espadana',
  pfi: 'escudo',
  tch: 'toro'
};
// Las épocas de «Salamanca en el tiempo», por su clave fija (CLAVES_ETAPA), y los estilos de monumento
const ICONO_ETAPA = {
  0: 'choza',
  1: 'arco',
  7: 'corona',
  2: 'epoca',
  3: 'birrete',
  8: 'pluma',
  9: 'soportales',
  10: 'canon',
  4: 'tren',
  5: 'fabrica',
  11: 'radio',
  6: 'torres'
};
const ICONO_ESTILO = {
  plateresco: 'concha',
  barroco: 'salomonica',
  romanico: 'romanico',
  gotico: 'gotico',
  renacentista: 'cupula',
  modernista: 'lirio'
};
function medallaDe(a) {
  const clave =
    ICONO_LOGRO[a.id] ||
    (/^ep\d+$/.test(a.id) && ICONO_ETAPA[a.id.slice(2)]) ||
    (a.id.startsWith('es-') && ICONO_ESTILO[a.id.slice(3).replace(/-/g, '')]) ||
    (a.id.startsWith('ru-') && RUTAS_PROVINCIA.some(r => 'ru-' + r.id == a.id) && 'coche') ||
    a.cat;
  return MEDALLAS[clave];
}
// Un logro conseguido no se pierde porque la app crezca: j.lg apunta con cuántas cosas se consiguió
// ({ id: m }) y sigue conseguido mientras no se quite nada de lo que lo dio (apuntarLogros, al guardar)
const conseguido = a => a.c >= a.m || (datoJ('lg', {})[a.id] > 0 && a.c >= datoJ('lg', {})[a.id]);
function apuntarLogros() {
  const j = estadoApp.progreso.j,
    lg = { ...(j.lg || {}) };
  calcularLogros().forEach(a => {
    if (a.c >= a.m) lg[a.id] = Math.min(lg[a.id] || a.m, a.m);
    else if (lg[a.id] && a.c < lg[a.id]) delete lg[a.id];
  });
  j.lg = lg;
  j.rm = mejorRacha();
}
// La medalla es adorno (el lector no la lee): un círculo con el pictograma (trazo de MEDALLAS)
const medallaDecorativa = (clase, trazo) => {
  const e = crear('span', clase),
    svg = crearSvg('svg', { class: 'picto', viewBox: '0 0 24 24' }, e);
  crearSvg('path', { d: trazo || MEDALLAS.trofeo }, svg);
  e.setAttribute('aria-hidden', 'true');
  return e;
};
// El siguiente: el empezado al que menos le falta (en proporción); si no hay, el primero sin empezar
function siguienteLogro(logros) {
  const pendientes = logros.filter(a => !conseguido(a));
  return (
    pendientes.filter(a => a.c > 0).sort((a, b) => b.c / b.m - a.c / a.m || a.m - a.c - (b.m - b.c))[0] ||
    pendientes[0]
  );
}
// Merece la pena enseñarlo si con poco se consigue: le faltan 3 o menos, o ya va por la mitad
const logroAlAlcance = a => a.m - a.c <= 3 || a.c / a.m >= 0.5;
const barra = fraccion => {
  const i = crear('i');
  i.style.width = Math.round(Math.min(1, fraccion) * 100) + '%';
  return crear('span', 'pb', i);
};

// La barra del siguiente logro: si es el mismo que antes y ha avanzado, sale desde donde estaba y crece
function barraQueCrece(sig, antes) {
  const caja = barra(sig.c / sig.m);
  if (antes && antes.id == sig.id && antes.fraccion < sig.c / sig.m) {
    const i = caja.firstChild,
      final = i.style.width;
    i.style.width = Math.round(antes.fraccion * 100) + '%';
    requestAnimationFrame(() => requestAnimationFrame(() => (i.style.width = final)));
  }
  return caja;
}

// Logro al que suma una zona al marcarla («5 de 7 en Norte completo»): el de su grupo
function progresoDeZona(z) {
  const a = calcularLogros().find(x => x.id == 'k' + z.g);
  return a && a.c < a.m ? a.c + ' de ' + a.m + ' en «' + a.n + '»' : '';
}

// Lo que enseñaba el marcador la última vez: si sube, la cifra late y la barra del siguiente crece desde donde estaba
let logrosPintados = null,
  siguientePintado = null;

function pintarLogros() {
  const logros = calcularLogros(),
    hechos = logros.filter(conseguido).length,
    pisadas = todasLasZonas.filter(z => estadoApp.progreso.z[z.id] == 'v').length;
  // El botón de «Lo tuyo» lleva el resumen
  $('#tsr').textContent =
    pisadas +
    (pisadas == 1 ? ' zona pisada' : ' zonas pisadas') +
    ' · ' +
    hechos +
    ' de ' +
    logros.length +
    ' logros';
  // Junto a lo explorado, los logros conseguidos: llevan a la pestaña de logros de «Tu Salamanca»
  const conseguidos = $('#lgr');
  conseguidos.textContent = '';
  const medalla = medallaDecorativa('medalla', MEDALLAS.logros),
    cifra = crear('b', '', String(hechos));
  conseguidos.append(medalla, crear('span', '', cifra, '/' + logros.length + ' logros'));
  if (logrosPintados != null && hechos > logrosPintados) {
    rodarCifras(cifra, logrosPintados, hechos); // cuentakilometros.js
    animarUnaVez(medalla, 'latido');
  }
  logrosPintados = hechos;
  conseguidos.setAttribute('aria-label', hechos + ' de ' + logros.length + ' logros: ver tus logros');
  conseguidos.onclick = () => abrirTuSalamanca('logros');
  // El siguiente, bajo el marcador solo cuando está al alcance; al pulsarlo se abren sus logros
  const sig = siguienteLogro(logros),
    linea = $('#sig');
  linea.textContent = '';
  linea.hidden = !sig || !logroAlAlcance(sig);
  linea.removeAttribute('tabindex'); // en el HTML no se alcanza con el tabulador hasta tener contenido
  if (sig) {
    linea.append(
      medallaDecorativa('medalla', medallaDe(sig)),
      crear(
        'span',
        'texto',
        crear('b', '', 'Siguiente', crear('span', 'largo', ' logro'), ': ' + sig.n),
        crear('small', '', sig.d + ' · ' + Math.min(sig.c, sig.m) + ' de ' + sig.m)
      ),
      crear('span', 'cuenta-sig', Math.min(sig.c, sig.m) + '/' + sig.m), // en el móvil, en vez de la descripción
      barraQueCrece(sig, siguientePintado)
    );
    siguientePintado = { id: sig.id, fraccion: sig.c / sig.m };
    linea.onclick = () => {
      const categoria = CATEGORIAS_LOGRO.find(c => c[2].includes(sig.cat));
      if (categoria) categoriasAbiertas.add(categoria[0]);
      abrirTuSalamanca('logros', categoria && categoria[0]);
    };
  }
}

// Lista plegada por categorías (pestaña «Logros» de «Tu Salamanca»): en cada cabecera, su medalla, cuántos y
// su barra. Dentro, primero los empezados (los más cerca, arriba), luego los que faltan y al final los
// conseguidos.
function listaDeLogros(logros = calcularLogros()) {
  const orden = a => (conseguido(a) ? 2 : a.c > 0 ? 0 : 1),
    caja = crear('div', 'lista-logros');
  CATEGORIAS_LOGRO.forEach(([nombre, medalla, cats]) => {
    const deLaCategoria = logros.filter(a => cats.includes(a.cat));
    if (!deLaCategoria.length) return;
    const hechosCat = deLaCategoria.filter(conseguido).length,
      plegable = crear(
        'details',
        'cat-logros' + (hechosCat == deLaCategoria.length ? ' completa' : ''),
        crear(
          'summary',
          '',
          medallaDecorativa('medalla' + (hechosCat ? ' con' : ''), medalla),
          crear(
            'span',
            'texto',
            crear('b', '', nombre),
            crear('small', '', hechosCat + ' de ' + deLaCategoria.length)
          ),
          barra(hechosCat / deLaCategoria.length),
          // Categoría entera: lleva prendido un botón charro, quieto (lo conseguido)
          hechosCat == deLaCategoria.length && typeof dibujoBotonCharro == 'function'
            ? crear('span', 'boton-charro-prendido', dibujoBotonCharro())
            : null
        )
      );
    plegable.dataset.cat = nombre;
    plegable.open = categoriasAbiertas.has(nombre);
    plegable.ontoggle = () =>
      plegable.open ? categoriasAbiertas.add(nombre) : categoriasAbiertas.delete(nombre);
    [...deLaCategoria]
      .sort((a, b) => orden(a) - orden(b) || b.c / b.m - a.c / a.m)
      .forEach(a => {
        const hecho = conseguido(a),
          cuenta = Math.min(a.c, a.m);
        plegable.appendChild(
          crear(
            'div',
            'ac' + (hecho ? ' ok' : ''),
            medallaDecorativa('medalla', medallaDe(a)),
            crear(
              'div',
              'texto',
              crear('b', '', a.n),
              crear('small', '', a.d + ' · ' + (hecho ? '✓ conseguido' : cuenta + ' de ' + a.m))
            ),
            barra(cuenta / a.m)
          )
        );
      });
    caja.appendChild(plegable);
  });
  return caja;
}
// Categorías de la lista de logros: [nombre, trazo de la medalla, categorías de los logros (cat)]
const CATEGORIAS_LOGRO = [
  ['Barrios y zonas', MEDALLAS.zonas, ['zonas', 'grupo']],
  ['Pisado con GPS', MEDALLAS.gps, ['gps']],
  ['Provincia', MEDALLAS.provincia, ['provincia']],
  ['Comarcas', MEDALLAS.comarca, ['comarca']],
  ['Monumentos', MEDALLAS.monumento, ['monumento']],
  ['Rutas', MEDALLAS.ruta, ['ruta']],
  ['Historia', MEDALLAS.epoca, ['epoca']],
  ['Lectura', MEDALLAS.lectura, ['lectura']],
  ['Reto «¿Dónde está?»', MEDALLAS.reto, ['reto']],
  ['Palabras charras', MEDALLAS.palabras, ['palabras']],
  ['Compartir', MEDALLAS.compartir, ['compartir']],
  ['Detalles escondidos', MEDALLAS.detalle, ['detalle']],
  ['De noche', MEDALLAS.noche, ['noche']],
  ['Sorpresas', MEDALLAS.rana, ['leyendas', 'rio', 'deseo', 'rana']]
];
const categoriasAbiertas = new Set(); // las que se han abierto, para que sigan abiertas al repintar

// Ejecuta «cambio» y, si con él se consigue algún logro nuevo o se completa un barrio, lo celebra con el botón
// charro (boton-charro.js) después del aviso del cambio
function conAvisoDeLogros(cambio) {
  const antes = new Set(
      calcularLogros()
        .filter(conseguido)
        .map(a => a.id)
    ),
    barriosAntes = new Set(barriosCompletos());
  cambio();
  const nuevos = calcularLogros().filter(a => conseguido(a) && !antes.has(a.id)),
    barrios = barriosCompletos().filter(id => !barriosAntes.has(id));
  // Después del aviso del cambio; si hay uno con «Deshacer» a la vista, se espera a que se vaya
  const celebrar = () => {
    if ($('#ts').classList.contains('con-accion')) return setTimeout(celebrar, 800);
    barrios.forEach(id =>
      celebrarConBotonCharro({ tipo: 'barrio', titulo: 'Barrio completo', texto: buscarZona(id).n })
    );
    celebracionesDeLogros(nuevos).forEach(celebrarConBotonCharro);
  };
  if (nuevos.length || barrios.length) setTimeout(celebrar, 2100);
}

// La rana escondida en una esquina del mapa
$('#fr').onclick = () => {
  const primeraVez = !estadoApp.progreso.f;
  estadoApp.progreso.f = 1;
  guardar();
  actualizar();
  aviso('¡Has encontrado la rana!', { tipo: 'logro' });
  if (primeraVez)
    setTimeout(
      () => celebrarConBotonCharro({ tipo: 'logro', titulo: 'Logro conseguido', texto: 'Rana a la vista' }),
      2100
    );
};
