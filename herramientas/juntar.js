// Prepara la carpeta que se publica en el Artifact de Claude. Una versión de un Artifact admite como mucho 512
// archivos y la app ya tiene más, así que aquí el código va junto: los scripts de js/ y los datos de js/datos/
// quedan en tres archivos. GitHub Pages no lo necesita y sigue publicando cada archivo por separado.
//   - js/antes.js: los scripts que van delante de los datos en index.html.
//   - js/datos-globales.js: el mismo puente, con los datos dentro en vez de importados.
//   - js/app.js: los demás scripts, en su orden.
// Uso, desde la raíz del repositorio (docs/notas/publicar.md):
//   git archive HEAD | tar -x -C <copia> && node herramientas/version.js <copia>
//   node herramientas/juntar.js <copia> <salida> [lista.json]
// <salida> tiene que ser una carpeta nueva o vacía. lista.json es la lista de rutas que ya tiene el Artifact
// (["img/centro.jpg", …]): si no caben todas las fotos, las que ya están no se quitan.
const fs = require('fs');
const path = require('path');
const { huellaDe } = require('./version');

const MAXIMO = 512;
const ANTES = 'js/antes.js',
  PUENTE = 'js/datos-globales.js',
  APP = 'js/app.js';
// Lo que va en el Artifact además del código y de las fotos (galeria/ y las tarjetas de z/ no van)
const SUELTOS = ['manifest.webmanifest', 'novedades.json', 'novedades-anteriores.json'];
const CARPETAS = ['css', 'icons', 'fuentes', 'audio', 'datos-3d', 'relieve'];

// Junta el código de una web ya sellada. leer(ruta) devuelve el texto de un archivo. Devuelve los archivos
// nuevos ({ ruta: texto }) y las rutas que dejan de hacer falta. No escribe nada
// sinFotos: fotos de pueblos que no van en la carpeta; se quitan de los datos para que la ficha, las listas y
// el juego no las pidan
function juntar(leer, sinFotos = []) {
  const quitados = [];
  const pegar = rutas =>
    rutas
      .map(f => {
        quitados.push(f);
        return `// --- ${f} ---\n${leer(f)}\n`;
      })
      .join('');

  // Cada archivo de datos, en su propia función: lo que no exporta no choca con lo de los demás
  const puente = leer(PUENTE).replace(
    /^import \* as (\w+) from '\.\/(datos\/[^'?]+)(?:\?v=[^']*)?';$/gm,
    (_, nombre, f) => {
      const texto = leer('js/' + f),
        exportados = [...texto.matchAll(/^export const (\w+)/gm)].map(m => m[1]);
      quitados.push('js/' + f);
      return `const ${nombre} = (() => {\n${texto.replace(/^export const /gm, 'const ')}\nreturn { ${exportados.join(', ')} };\n})();`;
    }
  );
  if (/^(import|export) /m.test(puente))
    throw new Error('Queda un import o un export sin juntar en ' + PUENTE);

  const html = leer('index.html');
  const etiqueta = /<script (defer|type="module") src="(js\/[^"?]+)(?:\?v=[^"]*)?"><\/script>\n?/g;
  const scripts = [...html.matchAll(etiqueta)].map(m => m[2]),
    corte = scripts.indexOf(PUENTE);
  if (corte < 1) throw new Error('No encuentro ' + PUENTE + ' entre los scripts de index.html');
  const archivos = {
    [ANTES]: pegar(scripts.slice(0, corte)),
    [PUENTE]: puente + quitarFotos(sinFotos),
    [APP]: pegar(scripts.slice(corte + 1))
  };
  const poner = (f, tipo) => `<script ${tipo} src="${f}?v=${huellaDe(archivos[f])}"></script>`;
  archivos['index.html'] = html
    .replace(etiqueta, '')
    .replace(
      '</body>',
      () => poner(ANTES, 'defer') + poner(PUENTE, 'type="module"') + poner(APP, 'defer') + '</body>'
    );
  return { archivos, quitados };
}

const quitarFotos = rutas =>
  rutas.length
    ? `
const sinFotos = new Set(${JSON.stringify(rutas)});
for (const f of Object.values(pueblos.PUEBLOS)) {
  if (f.foto && sinFotos.has(f.foto[0])) delete f.foto;
  if (f.fotos) f.fotos = f.fotos.filter(x => !sinFotos.has(x[0]));
}
`
    : '';

module.exports = { juntar };

if (require.main === module) {
  const [copia, salida, lista] = process.argv.slice(2);
  if (!copia || !salida) {
    console.log('Uso: node herramientas/juntar.js <copia sellada> <salida> [lista.json]');
    process.exit(1);
  }
  if (fs.existsSync(salida) && fs.readdirSync(salida).length) {
    console.log('La carpeta de salida no está vacía: ' + salida);
    process.exit(1);
  }
  const enCarpeta = d =>
    fs
      .readdirSync(path.join(copia, d), { recursive: true, withFileTypes: true })
      .filter(e => e.isFile() && !e.name.startsWith('.'))
      .map(e => path.relative(copia, path.join(e.parentPath, e.name)).split(path.sep).join('/'))
      .sort();
  const fijos = [...SUELTOS, ...CARPETAS.flatMap(enCarpeta)];
  // Primero las fotos que ya están y las de barrios, monumentos y rutas; después, las demás de los pueblos
  const ya = new Set(lista ? JSON.parse(fs.readFileSync(lista, 'utf8')) : []);
  const orden = f => (ya.has(f) ? 0 : f.startsWith('img/pueblo-') ? 2 : 1);
  const fotos = enCarpeta('img').sort((a, b) => orden(a) - orden(b));
  const caben = MAXIMO - fijos.length - 4, // index.html y los tres de código
    fuera = fotos.splice(Math.max(0, caben));
  const { archivos } = juntar(
    f => fs.readFileSync(path.join(copia, f), 'utf8'),
    [...fuera, ...enCarpeta('galeria')]
  );
  for (const f of [...fijos, ...fotos]) {
    fs.mkdirSync(path.dirname(path.join(salida, f)), { recursive: true });
    fs.copyFileSync(path.join(copia, f), path.join(salida, f));
  }
  for (const [f, texto] of Object.entries(archivos)) {
    fs.mkdirSync(path.dirname(path.join(salida, f)), { recursive: true });
    fs.writeFileSync(path.join(salida, f), texto);
  }
  console.log(`${fijos.length + fotos.length + Object.keys(archivos).length} archivos en ${salida}.`);
  if (fuera.length) console.log(`No caben ${fuera.length} fotos:\n  ${fuera.join('\n  ')}`);
}
