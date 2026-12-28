// Edificios de OpenStreetMap para el mapa en 3D (js/mapa-3d.js) que se piden solo al abrirlo:
//  - los de las paradas de las rutas por la provincia que son un edificio (PARADAS_CON_EDIFICIO), en dorado
//    como los monumentos de la capital, con un punto para su nombre;
//  - los puentes sobre el Tormes en la capital que no son monumento.
// Los de la capital, uno a uno, van aparte (herramientas/ciudad-3d.js).
// Lo guarda en datos-3d/edificios.json (GeoJSON). Uso:
//   node herramientas/edificios-3d.js            (descarga de Overpass)
//   node herramientas/edificios-3d.js datos.json (desde una respuesta de Overpass ya guardada)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { sinExport } = require('./datos');
const {
  descargar,
  ensanchar,
  edificiosYPartes,
  edificioDePunto,
  piezasDeEdificio
} = require('./edificios-osm');

const RAIZ = path.join(__dirname, '..');
const ENSANCHE_PUENTE = 0.5; // metros
const ENSANCHE_PROVINCIA = 0.7;
const DECIMALES = 5; // ~1 m: basta para un edificio y el archivo pesa menos
const PUENTES_CAJA = '40.950,-5.700,40.962,-5.630'; // el Tormes por la capital
const ALTURA_PUENTE = 3; // metros sobre el suelo (en OSM no tienen altura)
// Paradas de RUTAS_PROVINCIA que son un edificio (las demás son miradores, pueblos enteros o paisajes)
const PARADAS_CON_EDIFICIO = [
  'pena-francia',
  'hinojosa-cristo',
  'crcatedral',
  'crplaza',
  'crcastillo',
  'sanfelices',
  'guijuelo',
  'convento-carmelitas',
  'torre-armeria',
  'santiago-alfareria',
  'santa-maria-ledesma'
];

(async () => {
  const contexto = {};
  vm.runInNewContext(
    sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/rutas-provincia.js'), 'utf8')) +
      ';this.R = RUTAS_PROVINCIA;',
    contexto
  );
  vm.runInNewContext(
    sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/edificios-monumentos.js'), 'utf8')) +
      ';this.E = EDIFICIOS_MONUMENTOS;',
    contexto
  );
  const paradas = contexto.R.flatMap(r => r.paradas).filter(p => PARADAS_CON_EDIFICIO.includes(p.id));
  // Los edificios de los monumentos ya van en dorado (datos-3d/monumentos.json): si también fueran en piedra,
  // las dos capas casi a la misma altura parpadearían al moverse
  const deMonumentos = new Set(contexto.E.flatMap(e => [e.osm, ...(e.mas || [])]));
  const cerca = paradas.map(p => `(around:80,${p.la},${p.lo})`);
  const consulta = `[out:json][timeout:180];
(
${cerca.map(c => ` way["building"]${c};\n relation["building"]["type"="multipolygon"]${c};\n way["building:part"]${c};`).join('\n')}
 way["man_made"="bridge"](${PUENTES_CAJA});
);
out body geom;`;
  const datos = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : descargar(consulta);
  const todos = edificiosYPartes(datos),
    partes = todos.partes,
    edificios = todos.edificios.filter(e => e.t.building),
    puentes = todos.edificios.filter(e => e.t.man_made == 'bridge' && !deMonumentos.has(e.id));
  const features = [];

  // Paradas de la provincia: su edificio en dorado y un punto con su nombre
  const sinEdificio = [];
  for (const p of paradas) {
    const hallado = edificioDePunto([p.lo, p.la], edificios);
    if (!hallado) {
      sinEdificio.push(p.id);
      continue;
    }
    const { ed, cercano } = hallado;
    for (const pieza of piezasDeEdificio(ed, partes, ENSANCHE_PROVINCIA))
      features.push({
        type: 'Feature',
        properties: { p: p.id, h: pieza.h, b: pieza.b },
        geometry: { type: 'Polygon', coordinates: pieza.r }
      });
    features.push({
      type: 'Feature',
      properties: { p: p.id, n: p.n },
      geometry: { type: 'Point', coordinates: [p.lo, p.la] }
    });
    console.log(`${p.id} → ${ed.id} ${ed.n}${cercano ? ' (cercano)' : ''}`);
  }

  // Los demás puentes sobre el Tormes en la capital (los que son monumento ya van en dorado): su tablero, un
  // poco por encima del suelo, como en herramientas/edificios-monumentos.js
  for (const pu of puentes)
    for (const r of pu.anillos)
      features.push({
        type: 'Feature',
        properties: { pu: 1, h: ALTURA_PUENTE, b: 0 },
        geometry: { type: 'Polygon', coordinates: [ensanchar(r, ENSANCHE_PUENTE, 1, DECIMALES)] }
      });

  fs.mkdirSync(path.join(RAIZ, 'datos-3d'), { recursive: true });
  fs.writeFileSync(
    path.join(RAIZ, 'datos-3d/edificios.json'),
    JSON.stringify({
      type: 'FeatureCollection',
      fuente: '© colaboradores de OpenStreetMap (ODbL). Generado por herramientas/edificios-3d.js',
      features
    })
  );
  console.log(
    `${puentes.length} puentes; ${paradas.length - sinEdificio.length} paradas con ` +
      `edificio; sin edificio: ${sinEdificio.join(', ') || 'ninguna'}`
  );
})();
