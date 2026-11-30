// Pantallas de arranque del iPhone (la app instalada en la pantalla de inicio): mientras se abre, iOS enseña
// una imagen fija del tamaño exacto de la pantalla. Aquí es la piedra lisa del fondo (clara u oscura, según
// el tema del sistema), y encima la página pinta el vítor a trazos (.arranque en estilos.css).
// Genera arranque/*.png y rehace los <link rel="apple-touch-startup-image"> de index.html.
// Uso, desde la raíz:  node herramientas/pantallas-arranque.js
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const RAIZ = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(RAIZ, 'css/estilos.css'), 'utf8');

// El color del fondo de cada tema, sacado de los tokens (el primero es :root, el segundo el tema oscuro)
const fondos = [...css.matchAll(/--fondo: (#[0-9a-f]{6});/g)].map(m => m[1]);
const TEMAS = { claro: ['light', fondos[0]], oscuro: ['dark', fondos[1]] };

// Pantallas de iPhone en vertical: [ancho y alto en puntos, píxeles por punto]
const PANTALLAS = [
  [440, 956, 3], // 16 Pro Max
  [402, 874, 3], // 16 Pro
  [430, 932, 3], // 14 y 15 Pro Max, 15 y 16 Plus
  [393, 852, 3], // 14 Pro, 15, 15 Pro, 16
  [428, 926, 3], // 12 y 13 Pro Max, 14 Plus
  [390, 844, 3], // 12, 13, 14
  [414, 896, 3], // XS Max, 11 Pro Max
  [375, 812, 3], // X, XS, 11 Pro, 12 y 13 mini
  [414, 896, 2], // XR, 11
  [375, 667, 2] // SE, 8
];

// PNG de un solo color (RGB, sin canal alfa): cada fila es un 0 (sin filtro) y el color repetido
const crc = b => {
  let c,
    t = -1;
  for (const x of b) {
    c = (t ^ x) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t = (t >>> 8) ^ c;
  }
  return (t ^ -1) >>> 0;
};
const trozo = (tipo, datos) => {
  const largo = Buffer.alloc(4),
    cuerpo = Buffer.concat([Buffer.from(tipo), datos]),
    suma = Buffer.alloc(4);
  largo.writeUInt32BE(datos.length);
  suma.writeUInt32BE(crc(cuerpo));
  return Buffer.concat([largo, cuerpo, suma]);
};
function pngLiso(ancho, alto, color) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
  const fila = Buffer.alloc(1 + ancho * 3);
  for (let x = 0; x < ancho; x++) fila.set([r, g, b], 1 + x * 3);
  const cabecera = Buffer.alloc(13);
  cabecera.writeUInt32BE(ancho, 0);
  cabecera.writeUInt32BE(alto, 4);
  cabecera.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    trozo('IHDR', cabecera),
    trozo('IDAT', zlib.deflateSync(Buffer.concat(Array(alto).fill(fila)), { level: 9 })),
    trozo('IEND', Buffer.alloc(0))
  ]);
}

const carpeta = path.join(RAIZ, 'arranque');
fs.mkdirSync(carpeta, { recursive: true });
for (const f of fs.readdirSync(carpeta)) fs.unlinkSync(path.join(carpeta, f));
const enlaces = [];
for (const [ancho, alto, ppp] of PANTALLAS)
  for (const [nombre, [esquema, color]] of Object.entries(TEMAS)) {
    const archivo = `arranque/${nombre}-${ancho * ppp}x${alto * ppp}.png`;
    fs.writeFileSync(path.join(RAIZ, archivo), pngLiso(ancho * ppp, alto * ppp, color));
    enlaces.push(
      `<link rel="apple-touch-startup-image" href="${archivo}" media="(device-width: ${ancho}px) and ` +
        `(device-height: ${alto}px) and (-webkit-device-pixel-ratio: ${ppp}) and (orientation: portrait) and ` +
        `(prefers-color-scheme: ${esquema})">`
    );
  }

const INICIO = '<!-- pantallas de arranque -->',
  FIN = '<!-- /pantallas de arranque -->';
const rutaHtml = path.join(RAIZ, 'index.html');
let html = fs.readFileSync(rutaHtml, 'utf8');
const bloque = INICIO + enlaces.join('') + FIN;
if (html.includes(INICIO)) html = html.replace(new RegExp(INICIO + '[\\s\\S]*?' + FIN), bloque);
else html = html.replace('<link rel="apple-touch-icon"', bloque + '<link rel="apple-touch-icon"');
fs.writeFileSync(rutaHtml, html);
console.log(`${enlaces.length} pantallas de arranque en arranque/ (${TEMAS.claro[1]} y ${TEMAS.oscuro[1]})`);
