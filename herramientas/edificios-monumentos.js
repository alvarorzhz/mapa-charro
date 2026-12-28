// Edificios de los monumentos para el mapa en 3D (js/mapa-3d.js): la planta y la altura del edificio de
// OpenStreetMap en el que cae el punto de cada monumento (MONUMENTOS), con sus partes (torres, cúpulas:
// building:part) si las tiene. En el 3D se pintan de otro color, y herramientas/ciudad-3d.js no los repite. Los monumentos cuyo punto no cae dentro de un edificio (puentes, parques,
// plazas abiertas) se quedan sin él. Los tejados con forma en OSM (cúpulas, chapiteles, a dos aguas) se
// hacen en rodajas. Lo guarda en js/datos/edificios-monumentos.js (qué monumentos tienen edificio) y en
// datos-3d/monumentos.json (las piezas), que el 3D pide al abrirse. Uso:
//   node herramientas/edificios-monumentos.js            (descarga de Overpass)
//   node herramientas/edificios-monumentos.js datos.json (desde una respuesta de Overpass ya guardada)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { sinExport } = require('./datos');
const {
  descargar,
  edificiosYPartes,
  edificioDePunto,
  piezasDeEdificio,
  distanciaM,
  dentroDe,
  ensanchar,
  altura,
  centro
} = require('./edificios-osm');
const { MODELOS: PRINCIPALES, ANADIDOS, TEJADOS, conTejado } = require('./modelos-monumentos');
const { DE_LA_APP, EMBLEMATICOS } = require('./modelos-emblematicos');
const { leerPng } = require('./png');

const MODELOS = { ...PRINCIPALES, ...DE_LA_APP };
const RAIZ = path.join(__dirname, '..');
const ENSANCHE = 0.7; // metros que se ensancha cada planta

const contexto = {};
vm.runInNewContext(
  sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/monumentos.js'), 'utf8')) + ';this.M = MONUMENTOS;',
  contexto
);
const MONUMENTOS = contexto.M;
const las = MONUMENTOS.map(m => m.la),
  los = MONUMENTOS.map(m => m.lo),
  caja = [
    Math.min(...las) - 0.002,
    Math.min(...los) - 0.002,
    Math.max(...las) + 0.002,
    Math.max(...los) + 0.002
  ]
    .map(v => v.toFixed(4))
    .join(',');
const CONSULTA = `[out:json][timeout:180];
(
 way["building"](${caja});
 relation["building"]["type"="multipolygon"](${caja});
 way["building:part"](${caja});
 way["man_made"="bridge"](${caja});
 way["place"="square"](${caja});
);
out body geom;`;

const datos = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : descargar(CONSULTA);
const todos = edificiosYPartes(datos),
  partes = todos.partes,
  edificios = todos.edificios.filter(e => e.t.building),
  puentes = todos.edificios.filter(e => e.t.man_made == 'bridge'),
  plazas = todos.edificios.filter(e => e.t.place == 'square');

// Monumentos que no son un edificio, o cuyo punto cae en el edificio de al lado: sin edificio
const SIN_EDIFICIO = {
  huerto: 'es un jardín',
  cueva: 'es una cripta bajo una plaza'
};
// Monumentos cuyo punto no cae en su edificio (el de la estación está en los andenes; el del estadio, en el
// césped, que es un patio): su edificio de OSM
const SU_EDIFICIO = { helmantico: 'relation/2504343', 'estacion-tren': 'way/71223942' };
// Monumentos que son más de un edificio de OSM: el punto cae en uno y los demás se añaden aquí (la torre de
// las campanas de la Catedral Nueva está dibujada dentro de la planta de la Catedral Vieja)
const MAS_EDIFICIOS = { catedrales: ['way/59010501'] };
// Monumentos que son una plaza: los edificios que la cierran (los que tocan su polígono, place=square de OSM),
// con los soportales (las partes que empiezan por encima del suelo) vaciados por debajo
const PLAZAS = { plazamayor: 'Plaza Mayor' };
const TOCA_PLAZA = 1.5; // metros entre la fachada y el borde de la plaza
// Monumentos que son un puente (man_made=bridge de OSM): su tablero, un poco por encima del suelo. El relieve
// del IGN ya baja hacia el río, así que el tablero va casi a la altura de las orillas
const PUENTES = { puenteromano: 'Puente Romano', 'puente-estevan': 'Puente de Enrique Estevan' };
const ALTURA_PUENTE = 3; // metros sobre el suelo (en OSM no tienen altura)

// Las piezas de un puente: su planta, de una altura
const piezasDePuente = pu =>
  pu.anillos.map(r => ({
    h: +((altura(pu.t) == 5 ? ALTURA_PUENTE : altura(pu.t)) + REALCE).toFixed(1),
    b: 0,
    r: [ensanchar(r, ENSANCHE)]
  }));

// --- Modelos hechos a mano (modelos-monumentos.js), en metros desde su centro -----------------------------
const REALCE = 0.6; // metros que se suben las piezas que salen tal cual de OSM
const proyeccion = ([lo0, la0]) => {
  const kx = 111320 * Math.cos((la0 * Math.PI) / 180);
  return {
    aMetros: r => r.map(([lo, la]) => [(lo - lo0) * kx, (la - la0) * 111320]),
    aGrados: r => r.map(([x, y]) => [lo0 + x / kx, la0 + y / 111320])
  };
};
const cerrar = r => (r[0][0] == r[r.length - 1][0] && r[0][1] == r[r.length - 1][1] ? r : [...r, r[0]]);
// La altura del suelo en un punto, en el mismo relieve que pinta la app (relieve/, Terrarium, zoom 10)
const teselas = {};
function suelo([lo, la]) {
  const Z = 10,
    TAM = 512,
    n = 2 ** Z,
    x = ((lo + 180) / 360) * n,
    y = ((1 - Math.asinh(Math.tan((la * Math.PI) / 180)) / Math.PI) / 2) * n,
    clave = `${Z}/${Math.floor(x)}/${Math.floor(y)}`;
  const t = (teselas[clave] ??= leerPng(fs.readFileSync(path.join(RAIZ, `relieve/${clave}.png`)))),
    px = Math.max(0, (x % 1) * TAM - 0.5),
    py = Math.max(0, (y % 1) * TAM - 0.5),
    i = Math.floor(px),
    j = Math.floor(py),
    v = (a, b) => {
      const o = (Math.min(b, TAM - 1) * t.ancho + Math.min(a, TAM - 1)) * t.canales;
      return t.px[o] * 256 + t.px[o + 1] + t.px[o + 2] / 256 - 32768;
    },
    f = px - i,
    g = py - j;
  return (v(i, j) * (1 - f) + v(i + 1, j) * f) * (1 - g) + (v(i, j + 1) * (1 - f) + v(i + 1, j + 1) * f) * g;
}
// MapLibre apoya cada polígono en la altura del relieve en su centro: en cuesta, las ventanas y las torres se
// separarían del muro. Se descuenta esa diferencia para que todo el modelo quede a nivel (el del centro del
// monumento, o «nivel»); lo que arranca del suelo sigue llegando hasta él
function asentar(piezas, { centro: medio, nivel = suelo(medio) }) {
  return piezas.flatMap(({ r, b, h, ...p }) => {
    const puntos = r.flatMap(a => cerrar(a)),
      sube = nivel - suelo([0, 1].map(i => puntos.reduce((s, q) => s + q[i], 0) / puntos.length)),
      alto = +(h + sube).toFixed(1),
      pie = b == 0 ? 0 : Math.max(0, +(b + sube).toFixed(1));
    return alto > pie ? [{ ...p, h: alto, b: pie, r: r.map(cerrar) }] : [];
  });
}
// Las piezas de un modelo, de metros a grados y ya asentadas
function piezasDeModelo(piezas, modelo) {
  const { aGrados } = proyeccion(modelo.centro);
  return asentar(
    piezas.map(p => ({ ...p, r: p.r.map(aGrados) })),
    modelo
  );
}
// La planta de un edificio de OSM como polígonos [contorno, ...patios], en metros
const plantaEnMetros = (e, { aMetros }) =>
  e.anillos.map(r => [aMetros(r), ...e.patios.filter(q => dentroDe(centro(q), r)).map(aMetros)]);

const edificioPorId = (id, de) => {
  const e = edificios.find(x => x.id == id);
  if (!e) throw new Error(`${de}: no está el edificio ${id} en OSM`);
  return e;
};

const resultado = [];
let sinEdificio = [];
for (const m of MONUMENTOS.filter(m => !SIN_EDIFICIO[m.id])) {
  if (PUENTES[m.id]) {
    const pu = puentes.find(e => e.n == PUENTES[m.id]);
    if (!pu) throw new Error(`${m.id}: no está el puente «${PUENTES[m.id]}» en OSM`);
    const modelo = MODELOS[m.id];
    resultado.push({
      m: m.id,
      osm: pu.id,
      piezas: modelo ? piezasDeModelo(modelo.piezas(), modelo) : piezasDePuente(pu)
    });
    console.log(`${m.id} → ${pu.id} ${pu.n} (puente)`);
    continue;
  }
  if (PLAZAS[m.id]) {
    const plaza = plazas.find(e => e.n == PLAZAS[m.id]);
    if (!plaza) throw new Error(`${m.id}: no está la plaza «${PLAZAS[m.id]}» en OSM`);
    const borde = plaza.anillos[0],
      cierran = edificios.filter(e => e.anillos[0].some(v => distanciaM(v, borde) < TOCA_PLAZA));
    const modelo = MODELOS[m.id],
      pr = proyeccion(modelo.centro),
      piezas = piezasDeModelo(modelo.piezas(cierran.flatMap(e => plantaEnMetros(e, pr))), modelo);
    resultado.push({ m: m.id, osm: cierran[0].id, mas: cierran.slice(1).map(e => e.id), piezas });
    console.log(`${m.id} → ${cierran.length} edificios alrededor de ${plaza.id} ${plaza.n}`);
    continue;
  }
  const hallado = SU_EDIFICIO[m.id]
    ? { ed: edificioPorId(SU_EDIFICIO[m.id], m.id) }
    : edificioDePunto([m.lo, m.la], edificios);
  if (!hallado) {
    sinEdificio.push(m.id);
    continue;
  }
  const { ed, cercano } = hallado;
  const mas = (MAS_EDIFICIOS[m.id] || []).map(id => edificioPorId(id, m.id));
  if (MODELOS[m.id] || TEJADOS[m.id]) {
    const modelo = MODELOS[m.id] || { centro: centro(ed.anillos[0]) },
      plantas = plantaEnMetros(ed, proyeccion(modelo.centro)),
      piezas = TEJADOS[m.id]
        ? plantas.flatMap(p => conTejado(p, TEJADOS[m.id]))
        : modelo.piezas(DE_LA_APP[m.id] ? plantas : plantas[0]);
    resultado.push({ m: m.id, osm: ed.id, piezas: piezasDeModelo(piezas, modelo) });
    console.log(`${m.id} → ${ed.id} ${ed.n} (${MODELOS[m.id] ? 'modelo' : 'planta con tejado'})`);
    continue;
  }
  // Cada parte va solo con el primer edificio que la contiene, para no dibujarla dos veces
  const usadas = new Set();
  const deOsm = [ed, ...mas]
    .flatMap(e =>
      piezasDeEdificio(
        e,
        partes.filter(p => !usadas.has(p.id)),
        ENSANCHE,
        true,
        usadas
      )
    )
    .map(p => ({ ...p, h: +(p.h + REALCE).toFixed(1) }));
  const anadido = ANADIDOS[m.id],
    piezas = [
      ...asentar(deOsm, anadido || { centro: centro(ed.anillos[0]) }),
      ...(anadido ? piezasDeModelo(anadido.piezas(), anadido) : [])
    ];
  resultado.push({ m: m.id, osm: ed.id, ...(mas.length ? { mas: mas.map(e => e.id) } : {}), piezas });
  console.log(
    `${m.id} → ${[ed, ...mas].map(e => e.id + ' ' + e.n).join(' + ')}${cercano ? ' (cercano)' : ''}`
  );
}

// Los edificios emblemáticos que no son monumentos de la app: solo se ven (y se leen) en el 3D, así que van en las
// piezas, con su nombre en un punto, y no en la lista
const emblematicos = Object.entries(EMBLEMATICOS).map(([id, modelo]) => ({
  id,
  n: modelo.n,
  centro: modelo.centro,
  piezas: piezasDeModelo(
    modelo.piezas(plantaEnMetros(edificioPorId(modelo.osm, id), proyeccion(modelo.centro))),
    modelo
  )
}));

// La lista (qué monumento tiene edificio) va con la app; las piezas, aparte, en datos-3d/monumentos.json, que
// el 3D pide solo al abrirse (con los tejados pesan unos 200 KB)
fs.writeFileSync(
  path.join(RAIZ, 'js/datos/edificios-monumentos.js'),
  '// Monumentos con su edificio de OpenStreetMap en el mapa en 3D (las piezas, en datos-3d/monumentos.json).\n' +
    '// Generado por herramientas/edificios-monumentos.js: no editar a mano.\n' +
    'export const EDIFICIOS_MONUMENTOS = ' +
    JSON.stringify(resultado.map(({ piezas, ...e }) => e)) +
    ';\n'
);
// Con seis decimales (unos 10 cm), que hacen falta para los pináculos y las ventanas
const recortar = r => r.map(a => a.map(([x, y]) => [+x.toFixed(6), +y.toFixed(6)]));
// Las piezas iguales (misma altura y material) de un monumento van juntas en un MultiPolygon, que pesa menos: las
// filas de ventanas, los pináculos…
function agrupar(id, piezas) {
  const grupos = new Map();
  piezas.forEach(p => {
    const clave = [p.b, p.h, p.c].join();
    if (!grupos.has(clave)) grupos.set(clave, { p, poligonos: [] });
    grupos.get(clave).poligonos.push(recortar(p.r));
  });
  return [...grupos.values()].map(({ p, poligonos }) => ({
    type: 'Feature',
    properties: { id, h: p.h, b: p.b, ...(p.c ? { c: p.c } : {}) },
    geometry:
      poligonos.length == 1
        ? { type: 'Polygon', coordinates: poligonos[0] }
        : { type: 'MultiPolygon', coordinates: poligonos }
  }));
}
fs.mkdirSync(path.join(RAIZ, 'datos-3d'), { recursive: true });
fs.writeFileSync(
  path.join(RAIZ, 'datos-3d/monumentos.json'),
  JSON.stringify({
    type: 'FeatureCollection',
    fuente:
      '© colaboradores de OpenStreetMap (ODbL); alturas de los modelos: © Instituto Geográfico Nacional. Generado por herramientas/edificios-monumentos.js',
    features: [
      ...resultado.flatMap(e => agrupar(e.m, e.piezas)),
      ...emblematicos.flatMap(e => agrupar(e.id, e.piezas)),
      ...emblematicos.map(e => ({
        type: 'Feature',
        properties: { id: e.id, n: e.n },
        geometry: { type: 'Point', coordinates: e.centro }
      }))
    ]
  })
);
console.log(
  `${resultado.length} monumentos con edificio (${resultado.reduce((s, e) => s + e.piezas.length, 0)} piezas); ` +
    `${emblematicos.length} emblemáticos más; sin edificio: ${sinEdificio.join(', ')}`
);
