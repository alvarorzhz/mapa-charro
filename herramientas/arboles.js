// Los árboles de la capital y su alfoz para el mapa en 3D (js/mapa-3d.js), con la altura y el ancho de copa que
// mide el LiDAR del IGN (cobertura mdsn_v025, vegetación, cada 2,5 m). Los guarda en teselas vectoriales,
// datos-3d/arboles/14/{x}/{y}.pbf, y los apunta en js/datos/arboles-3d.js.
//  - cada árbol es un punto más alto que los de alrededor, de tres metros o más, y verde en la ortofoto PNOA (así
//    se quedan fuera farolas, grúas y cables). En una arboleda cerrada, una copa puede ser más de un árbol;
//  - solo los que tienen un edificio de datos-3d/ciudad a unos CERCA cuadros (el monte y la dehesa serían 200.000
//    más), y ninguno encima de un tejado: hay que generar antes la ciudad.
// Uso: node herramientas/arboles.js <carpeta para las descargas>  (la misma que ciudad-3d.js)
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { createHash } = require('crypto');
const { escribirTesela, leerTesela } = require('./mvt');
const { dentroDe } = require('./edificios-osm');
const C = require('./cuadros-ign');

const RAIZ = path.join(__dirname, '..');
const MINIMO = 3, // metros: más bajo es seto o matorral
  MAXIMO = 35, // más alto no es un árbol de aquí
  CUADRO = 256, // unidades de la tesela: unos 58 m
  CERCA = 2,
  VERDOR = 4; // 2·verde - rojo - azul en la ortofoto

// Los árboles de un cuadro: sus puntos más altos en cinco celdas a la redonda, con el sitio, la altura y el radio
function arbolesDe(veg, edif, verdor) {
  const { ncols, nrows, v } = veg,
    celda = C.LADO / ncols,
    en = (g, i, j) => (i < 0 || j < 0 || i >= ncols || j >= nrows ? 0 : g.v[j * ncols + i]),
    alrededor = (i, j, f) => {
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) f(i + di, j + dj, di, dj);
    },
    lista = [];
  for (let j = 0; j < nrows; j++)
    for (let i = 0; i < ncols; i++) {
      const h = v[j * ncols + i];
      if (h < MINIMO || h > MAXIMO || en(edif, i, j) > 2) continue;
      let cima = true,
        copa = 0,
        peso = 0,
        [sx, sy] = [0, 0];
      alrededor(i, j, (a, b, di, dj) => {
        const w = en(veg, a, b);
        // Entre dos iguales, el primero
        if (w > h || (w == h && (dj < 0 || (dj == 0 && di < 0)))) cima = false;
        if (w > h / 2) copa++;
        if (w > h / 2 && Math.abs(di) < 2 && Math.abs(dj) < 2) {
          peso += w;
          sx += di * w;
          sy += dj * w;
        }
      });
      if (!cima || verdor(i, j) < VERDOR) continue;
      const r = Math.max(1.5, Math.min(4.5, Math.sqrt((copa * celda * celda) / Math.PI) * 0.9, h * 0.45));
      // Alto, flaco y pegado a un edificio: es un trozo de fachada que el LiDAR toma por vegetación
      let pegado = false;
      alrededor(i, j, (a, b) => {
        if (en(edif, a, b) > h * 0.6) pegado = true;
      });
      if (pegado && h > r * 4) continue;
      lista.push({
        x: (i + 0.5 + sx / peso) * celda,
        y: C.LADO - (j + 0.5 + sy / peso) * celda,
        h,
        r
      });
    }
  return lista;
}

// La copa: un hexágono ancho hasta las tres cuartas partes de la altura y otro más estrecho encima
const hexagono = ([x, y], r) =>
  Array.from({ length: 6 }, (_, i) => [
    Math.round(x + r * Math.cos((i * Math.PI) / 3)),
    Math.round(y + r * Math.sin((i * Math.PI) / 3))
  ]);
const medio = v => Math.round(v * 2) / 2;
const piezasDe = (p, h, r) => [
  { p: { h: medio(h * 0.72), b: medio(h * 0.2) }, r: [hexagono(p, r)] },
  { p: { h: medio(h), b: medio(h * 0.72), a: 1 }, r: [hexagono(p, r * 0.62)] }
];

async function generar(carpeta) {
  const { CIUDAD_3D } = await import(pathToFileURL(path.join(RAIZ, 'js/datos/ciudad-3d.js'))),
    CIUDAD = CIUDAD_3D.teselas;
  const teselas = new Map();
  let cuantos = 0;
  await C.bajarCuadros(
    carpeta,
    { vegetacion: C.VEGETACION, alturas: C.ALTURAS },
    ([x0, y0], { vegetacion, alturas }, foto) => {
      // El más verde de los nueve píxeles de alrededor (la foto y el LiDAR no casan al centímetro)
      const verdor = (i, j) => {
        const u = Math.floor(((i + 0.5) / vegetacion.ncols) * foto.ancho),
          w = Math.floor(((j + 0.5) / vegetacion.nrows) * foto.ancho);
        let mejor = -999;
        for (let a = u - 1; a <= u + 1; a++)
          for (let b = w - 1; b <= w + 1; b++) {
            if (a < 0 || b < 0 || a >= foto.ancho || b >= foto.ancho) continue;
            const o = (b * foto.ancho + a) * foto.canales;
            mejor = Math.max(mejor, 2 * foto.px[o + 1] - foto.px[o] - foto.px[o + 2]);
          }
        return mejor;
      };
      for (const a of arbolesDe(vegetacion, alturas, verdor)) {
        const [lo, la] = C.lonLat([x0 + a.x, y0 + a.y]),
          [tx, ty] = [C.xDe(lo), C.yDe(la)],
          [i, j] = [Math.floor(tx), Math.floor(ty)];
        if (i < C.XS[0] || i > C.XS[1] || j < C.YS[0] || j > C.YS[1]) continue;
        const k = i + '/' + j,
          unidad = C.EXTENSION / ((40075016.7 * Math.cos((la * Math.PI) / 180)) / 2 ** C.Z);
        if (!teselas.has(k)) teselas.set(k, []);
        teselas.get(k).push({ p: [(tx - i) * C.EXTENSION, (ty - j) * C.EXTENSION], h: a.h, r: a.r * unidad });
      }
    }
  );

  const destino = path.join(RAIZ, 'datos-3d/arboles');
  fs.rmSync(destino, { recursive: true, force: true });
  const huella = createHash('sha256'),
    claves = [],
    habitados = new Set();
  for (const k of CIUDAD) {
    const [i, j] = k.split('/').map(v => (v * C.EXTENSION) / CUADRO);
    for (const { r } of leerTesela(fs.readFileSync(path.join(RAIZ, `datos-3d/ciudad/${C.Z}/${k}.pbf`)))
      .piezas)
      habitados.add([i + Math.floor(r[0][0][0] / CUADRO), j + Math.floor(r[0][0][1] / CUADRO)].join());
  }
  const conCasas = (k, p) => {
    const [i, j] = k.split('/').map((v, n) => (v * C.EXTENSION) / CUADRO + Math.floor(p[n] / CUADRO));
    for (let a = -CERCA; a <= CERCA; a++)
      for (let b = -CERCA; b <= CERCA; b++) if (habitados.has(i + a + ',' + (j + b))) return true;
    return false;
  };
  let peso = 0;
  for (const k of [...teselas.keys()].sort()) {
    // Los edificios de esa tesela, en una rejilla, para no plantar nada en un tejado
    const CELDA = 128,
      rejilla = new Map(),
      ciudad = path.join(RAIZ, `datos-3d/ciudad/${C.Z}/${k}.pbf`);
    if (fs.existsSync(ciudad))
      for (const { r } of leerTesela(fs.readFileSync(ciudad)).piezas) {
        const [xs, ys] = [0, 1].map(i => r[0].map(p => p[i]));
        for (let i = Math.floor(Math.min(...xs) / CELDA); i <= Math.max(...xs) / CELDA; i++)
          for (let j = Math.floor(Math.min(...ys) / CELDA); j <= Math.max(...ys) / CELDA; j++) {
            const c = i + ',' + j;
            if (!rejilla.has(c)) rejilla.set(c, []);
            rejilla.get(c).push(r);
          }
      }
    const libres = teselas
      .get(k)
      .filter(
        ({ p }) =>
          conCasas(k, p) &&
          !(rejilla.get(p.map(v => Math.floor(v / CELDA)).join()) || []).some(
            r => dentroDe(p, r[0]) && !r.slice(1).some(q => dentroDe(p, q))
          )
      )
      .sort((a, b) => a.p[1] - b.p[1] || a.p[0] - b.p[0]);
    if (!libres.length) continue;
    const b = escribirTesela(
        'arboles',
        C.EXTENSION,
        libres.flatMap(a => piezasDe(a.p, a.h, a.r))
      ),
      f = path.join(destino, String(C.Z), k + '.pbf');
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, b);
    huella.update(b);
    claves.push(k);
    peso += b.length;
    cuantos += libres.length;
  }
  fs.writeFileSync(
    path.join(RAIZ, 'js/datos/arboles-3d.js'),
    `// Generado por herramientas/arboles.js: los árboles de la capital para el mapa en 3D. No editar a mano.
export const ARBOLES_3D = ${JSON.stringify({ huella: huella.digest('hex').slice(0, 10), arboles: cuantos, teselas: claves })};
`
  );
  console.log({ cuantos, teselas: claves.length, MB: +(peso / 1e6).toFixed(2) });
}

module.exports = { arbolesDe, piezasDe };
if (require.main == module) {
  if (!process.argv[2]) throw new Error('Falta la carpeta para las descargas');
  generar(process.argv[2]);
}
