// Lo que comparten los generadores de la capital en 3D (ciudad-3d.js y arboles.js): qué teselas la cubren, el paso
// entre grados y metros y las descargas del IGN (alturas del LiDAR y ortofoto), en cuadros de LADO metros.
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { leerPng } = require('./png');

// Las teselas de zoom 14 que cubren todas las zonas de la app: de Doñinos a Pelabravo y de Aldeatejada a Moriscos
const Z = 14,
  EXTENSION = 8192, // unidades por tesela: unos 22 cm
  XS = [7928, 7939],
  YS = [6138, 6150];
const lonDe = x => (x / 2 ** Z) * 360 - 180,
  latDe = y => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** Z))) * 180) / Math.PI,
  xDe = lo => ((lo + 180) / 360) * 2 ** Z,
  yDe = la => ((1 - Math.asinh(Math.tan((la * Math.PI) / 180)) / Math.PI) / 2) * 2 ** Z;
const LIMITES = [lonDe(XS[0]), latDe(YS[1] + 1), lonDe(XS[1] + 1), latDe(YS[0])].map(v => +v.toFixed(6)); // oeste, sur, este, norte

// --- UTM 30 N (EPSG:25830), en el que sirve los datos el IGN ----------------------------------------------
function utm(lo, la) {
  const a = 6378137,
    f = 1 / 298.257222101,
    e = Math.sqrt(f * (2 - f)),
    n = f / (2 - f),
    A = (a / (1 + n)) * (1 + n ** 2 / 4 + n ** 4 / 64),
    al = [
      n / 2 - (2 * n ** 2) / 3 + (5 * n ** 3) / 16,
      (13 * n ** 2) / 48 - (3 * n ** 3) / 5,
      (61 * n ** 3) / 240
    ],
    s = Math.sin((la * Math.PI) / 180),
    l = ((lo + 3) * Math.PI) / 180,
    t = Math.sinh(Math.atanh(s) - e * Math.atanh(e * s)),
    xi = Math.atan2(t, Math.cos(l)),
    eta = Math.atanh(Math.sin(l) / Math.sqrt(1 + t * t)),
    suma = g => al.reduce((r, c, j) => r + c * g(2 * (j + 1)), 0);
  return [
    500000 + 0.9996 * A * (eta + suma(j => Math.cos(j * xi) * Math.sinh(j * eta))),
    0.9996 * A * (xi + suma(j => Math.sin(j * xi) * Math.cosh(j * eta)))
  ];
}

// Y al revés, de metros a grados: se corrige la diferencia hasta que casa (con dos o tres vueltas sobra)
function lonLat([x, y]) {
  let lo = -5.66,
    la = 40.96;
  for (let i = 0; i < 4; i++) {
    const o = utm(lo, la),
      ex = utm(lo + 1e-4, la).map((v, k) => (v - o[k]) / 1e-4),
      ey = utm(lo, la + 1e-4).map((v, k) => (v - o[k]) / 1e-4),
      det = ex[0] * ey[1] - ex[1] * ey[0],
      [u, v] = [x - o[0], y - o[1]];
    lo += (u * ey[1] - v * ey[0]) / det;
    la += (v * ex[0] - u * ex[1]) / det;
  }
  return [lo, la];
}

// --- Descargas, en cuadros de LADO metros -----------------------------------------------------------------
const LADO = 2000;
const curl = (url, archivo) =>
  new Promise((bien, mal) =>
    execFile('curl', ['-sSf', '-m', '90', '-o', archivo, url], e => (e ? mal(e) : bien()))
  );
async function bajar(url, archivo, vale) {
  for (let i = 0; i < 4; i++) {
    if (fs.existsSync(archivo) && vale(fs.readFileSync(archivo))) return;
    await curl(url, archivo).catch(() => {});
  }
  if (!vale(fs.readFileSync(archivo))) throw new Error('No se ha podido bajar ' + url);
}
const ALTURAS = (x, y) =>
    'https://wcs-mds.idee.es/mds?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=mdsn_e025' +
    `&SUBSET=x(${x},${x + LADO})&SUBSET=y(${y},${y + LADO})&FORMAT=ArcGrid`,
  VEGETACION = (x, y) => ALTURAS(x, y).replace('mdsn_e025', 'mdsn_v025'),
  ORTOFOTO = (x, y) =>
    'https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&STYLES=' +
    '&LAYERS=OI.OrthoimageCoverage&SRS=EPSG:25830&FORMAT=image/png&WIDTH=1000&HEIGHT=1000' +
    `&BBOX=${x},${y},${x + LADO},${y + LADO}`;

function leerAlturas(archivo) {
  const texto = fs.readFileSync(archivo, 'latin1'),
    dato = n => +new RegExp(n + '\\s+(-?[\\d.]+)').exec(texto)[1],
    ncols = dato('ncols'),
    nrows = dato('nrows'),
    desde = /(?:cellsize|dy)\s+[\d.]+\s*\n(?:\s*NODATA_value\s+\S+\s*\n)?/i.exec(texto),
    v = new Float32Array(ncols * nrows),
    numeros = texto
      .slice(desde.index + desde[0].length)
      .trim()
      .split(/\s+/, v.length);
  if (numeros.length < v.length) throw new Error('Alturas a medias: ' + archivo);
  for (let i = 0; i < v.length; i++) v[i] = +numeros[i] || 0;
  return { ncols, nrows, v };
}

// Los cuadros que tapan las teselas, con sus alturas («capa»: ALTURAS o VEGETACION, y su nombre de archivo) y su foto
const ESQUINAS = [0, 2].flatMap(i => [1, 3].map(j => utm(LIMITES[i], LIMITES[j])));
async function bajarCuadros(carpeta, capas, conCuadro) {
  const [x0, y0] = [0, 1].map(k => Math.floor((Math.min(...ESQUINAS.map(e => e[k])) - 100) / LADO) * LADO),
    [x1, y1] = [0, 1].map(k => Math.max(...ESQUINAS.map(e => e[k])) + 100),
    pendientes = [];
  for (let x = x0; x < x1; x += LADO) for (let y = y0; y < y1; y += LADO) pendientes.push([x, y]);
  await Promise.all(
    Array.from({ length: 5 }, async () => {
      for (let c; (c = pendientes.shift());) {
        const [x, y] = c,
          foto = path.join(carpeta, `foto_${x}_${y}.png`),
          alturas = {};
        for (const [nombre, url] of Object.entries(capas)) {
          const a = path.join(carpeta, `${nombre}_${x}_${y}.asc`);
          await bajar(url(x, y), a, b => b.includes('ncols') && b.length > 1e6);
          alturas[nombre] = leerAlturas(a);
        }
        await bajar(ORTOFOTO(x, y), foto, b => b.length > 1000 && b.readUInt32BE(0) == 0x89504e47);
        conCuadro(c, alturas, leerPng(fs.readFileSync(foto)));
      }
    })
  );
}

module.exports = {
  Z,
  EXTENSION,
  XS,
  YS,
  LIMITES,
  ESQUINAS,
  LADO,
  ALTURAS,
  VEGETACION,
  xDe,
  yDe,
  utm,
  lonLat,
  bajarCuadros
};
