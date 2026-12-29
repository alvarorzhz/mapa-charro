// Las plantas de los edificios según el Catastro, para el mapa en 3D (las usa ciudad-3d.js): el servicio WFS de la
// Junta de Castilla y León (IDECyL) con las partes de los edificios del Catastro de 2021, en EPSG:25830. Cada
// parte es un trozo de un edificio con el mismo número de plantas; las que no levantan del suelo (sótanos,
// piscinas, patios) tienen cero. OpenStreetMap se deja sin dibujar muchos edificios de los barrios y los pueblos.
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { area, cortar, juntar, meter, quitar, sacar } = require('./formas-3d');

const LADO = 2000, // metros de cada cuadro que se pide
  TOPE = 10000, // lo más que da el servicio de una vez
  PARTE = 25, // m²: las partes más pequeñas se juntan con la de al lado de su edificio
  MISMA_ALTURA = 1.6, // m: menos que esto no se nota como otro tejado
  PATIO = 20; // m²: los patios de luces más pequeños no se dibujan: desde fuera parecen agujeros en el tejado
const SERVICIO =
  'https://idecyl.jcyl.es/geoserver/catastro/ows?service=WFS&version=2.0.0&request=GetFeature' +
  '&typeNames=catastro:catastro_cyl_2021_edificios_partes&srsName=EPSG:25830&outputFormat=application/json';

const curl = (url, archivo) =>
  new Promise(bien => execFile('curl', ['-sSf', '-m', '90', '-o', archivo, url], () => bien()));
const leer = archivo => {
  try {
    return JSON.parse(fs.readFileSync(archivo, 'utf8')).features;
  } catch (e) {
    return null;
  }
};
// Un cuadro; si no cabe entero en una respuesta, en cuatro
async function cuadro(carpeta, x, y, lado) {
  const archivo = path.join(carpeta, `catastro_${x}_${y}_${lado}.json`);
  for (let i = 0; i < 4 && !leer(archivo); i++)
    await curl(`${SERVICIO}&bbox=${x},${y},${x + lado},${y + lado},EPSG:25830`, archivo);
  const lista = leer(archivo);
  if (!lista) throw new Error('No se ha podido bajar ' + archivo);
  if (lista.length < TOPE) return lista;
  const m = lado / 2;
  return (await Promise.all([0, m].flatMap(i => [0, m].map(j => cuadro(carpeta, x + i, y + j, m))))).flat();
}

// Las partes de cada edificio, juntas las que tienen las mismas plantas y sin sus patios más pequeños:
// [{ plantas, r: [contorno, ...patios] }], en metros UTM. Las tiras (el vuelo de los balcones) y los trozos
// pequeños (casetones de escalera) se juntan con lo demás del edificio, y también las partes que por fuera son el
// mismo tejado: casi las mismas plantas y, en «medir» (la altura real de un polígono, o null), a la misma altura
function juntarPartes(partes, medir = () => null) {
  const edificios = new Map();
  for (const { id, plantas, poligonos } of partes) {
    if (!(plantas > 0)) continue;
    if (!edificios.has(id)) edificios.set(id, new Map());
    const e = edificios.get(id);
    e.set(plantas, [...(e.get(plantas) || []), ...poligonos]);
  }
  const lista = [];
  for (const e of edificios.values()) {
    const buenos = [],
      sueltos = [];
    for (const [plantas, p] of e)
      for (const r of juntar(...p)) {
        const entero = area(r) >= PARTE && meter(r, 1).some(q => area(q) > 4);
        (entero ? buenos : sueltos).push({ plantas, sup: area(r), p: [r] });
      }
    buenos.sort((a, b) => b.sup - a.sup);
    // Un edificio que solo tiene trozos pequeños (un garaje, una caseta) se queda como está
    if (!buenos.length) buenos.push(...sueltos.splice(0));
    const grupos = [];
    for (const b of buenos) {
      b.h = medir(b.p[0]);
      const igual = grupos.find(
        g =>
          g.plantas == b.plantas ||
          (Math.min(g.plantas, b.plantas) > 1 &&
            Math.abs(g.plantas - b.plantas) <= 2 &&
            g.h != null &&
            b.h != null &&
            Math.abs(g.h - b.h) < MISMA_ALTURA)
      );
      if (igual) igual.p.push(...b.p);
      else grupos.push(b);
    }
    for (const s of sueltos) {
      // Con el que más lo rodea; si no toca a ninguno, se queda suelto
      const [caja] = s.p.map(r => sacar(r[0], 0.15)[0]),
        toca = grupos
          .map(g => ({
            g,
            a: g.p.reduce((t, r) => t + cortar(r, [caja]).reduce((u, q) => u + area(q), 0), 0)
          }))
          .filter(x => x.a > 0.05)
          .sort((a, b) => b.a - a.a)[0];
      if (toca) toca.g.p.push(...s.p);
      else if (s.sup >= 6) grupos.push(s);
    }
    for (const { plantas, p } of grupos)
      for (const [contorno, ...patios] of juntar(...p))
        lista.push({ plantas, r: [contorno, ...patios.filter(q => area([q]) >= PATIO)] });
  }
  return lista;
}

// Todas las plantas entre dos esquinas, [x0, y0] y [x1, y1], sin las de los edificios de «menos» (polígonos).
// medir: la de juntarPartes
async function plantasCatastro(carpeta, [x0, y0], [x1, y1], menos, medir) {
  const cuadros = [],
    base = v => Math.floor(v / LADO) * LADO,
    partes = new Map();
  for (let x = base(x0); x < x1; x += LADO) for (let y = base(y0); y < y1; y += LADO) cuadros.push([x, y]);
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let c; (c = cuadros.shift());)
        for (const f of await cuadro(carpeta, ...c, LADO))
          if (f.geometry)
            partes.set(f.id, {
              id: f.properties.localid.split('_part')[0],
              plantas: f.properties.numberoffloorsaboveground,
              poligonos: f.geometry.coordinates
            });
    })
  );
  const cajaDe = r => {
      const xs = r[0].map(p => p[0]),
        ys = r[0].map(p => p[1]);
      return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    },
    vedados = menos.map(r => ({ r, c: cajaDe(r) }));
  return juntarPartes(partes.values(), medir).flatMap(e => {
    const c = cajaDe(e.r),
      tapan = vedados.filter(v => v.c[0] < c[2] && v.c[2] > c[0] && v.c[1] < c[3] && v.c[3] > c[1]);
    if (!tapan.length) return [e];
    const quedan = quitar(e.r, ...tapan.map(v => v.r)),
      sup = quedan.reduce((s, r) => s + area(r), 0);
    // Lo que apenas sobra es que las dos plantas no casan del todo, no otro edificio
    if (sup > area(e.r) * 0.97) return [e];
    if (sup < area(e.r) * 0.4) return [];
    return quedan.filter(r => area(r) > 15 && meter(r, 1.2).length).map(r => ({ ...e, r }));
  });
}

module.exports = { plantasCatastro, juntarPartes };
