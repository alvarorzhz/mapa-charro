// Leer PNG sin dependencias (lo justo: RGB o RGBA de 8 bits, sin entrelazar). Lo usan relieve.js y nieve.js.
const zlib = require('zlib');

const paeth = (a, b, c) => {
  const p = a + b - c,
    pa = Math.abs(p - a),
    pb = Math.abs(p - b),
    pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
};
function leerPng(b) {
  let i = 8,
    ancho,
    alto,
    tipo;
  const trozos = [];
  while (i < b.length) {
    const largo = b.readUInt32BE(i),
      nombre = b.toString('latin1', i + 4, i + 8),
      d = b.subarray(i + 8, i + 8 + largo);
    if (nombre == 'IHDR') [ancho, alto, tipo] = [d.readUInt32BE(0), d.readUInt32BE(4), d[9]];
    if (nombre == 'IDAT') trozos.push(d);
    i += 12 + largo;
  }
  const canales = tipo == 6 ? 4 : 3,
    fila = ancho * canales,
    crudo = zlib.inflateSync(Buffer.concat(trozos)),
    px = Buffer.alloc(fila * alto);
  for (let y = 0; y < alto; y++) {
    const f = crudo[y * (fila + 1)];
    for (let x = 0; x < fila; x++) {
      const c = crudo[y * (fila + 1) + 1 + x],
        a = x >= canales ? px[y * fila + x - canales] : 0,
        arriba = y ? px[(y - 1) * fila + x] : 0,
        ac = x >= canales && y ? px[(y - 1) * fila + x - canales] : 0;
      px[y * fila + x] = (c + [0, a, arriba, (a + arriba) >> 1, paeth(a, arriba, ac)][f]) & 255;
    }
  }
  return { ancho, canales, px };
}

module.exports = { leerPng, paeth };
