// Sella una copia de la web para publicarla: pone la huella (?v=) de cada archivo en index.html,
// js/datos-globales.js y js/mapa-3d.js, la versión en index.html y la lista de archivos y el número interno
// en sw.js. En el repositorio esos archivos van SIN sellar (?v= vacío, sin lista): así dos cambios que se
// hacen a la vez no chocan en las mismas líneas. Se sella solo al publicar:
//   - GitHub Pages: lo hace GitHub Actions (.github/workflows/pruebas.yml) en su copia, antes de subirla.
//   - Artifact de Claude: git archive HEAD | tar -x -C <carpeta>, node herramientas/version.js <carpeta>
//     y publicar desde esa carpeta (docs/notas/publicar.md).
// Las pruebas (pruebas.js, pruebas-logica.js) y comprobar-datos.js usan sellar() en memoria, sin escribir.
// Uso, desde la raíz del repositorio:  node herramientas/version.js <carpeta con la copia de la web>
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');

// Cada archivo de la app lleva en su dirección (?v=) una huella de su contenido: si no cambia, la dirección
// tampoco, y el navegador y el modo sin conexión siguen usando la copia que ya tienen. Solo se baja lo que
// ha cambiado de verdad.
const huellaDe = contenido => crypto.createHash('sha256').update(contenido).digest('hex').slice(0, 10);

// Devuelve el contenido sellado de los cuatro archivos que cambian, sin escribir nada:
// { archivos: { 'index.html': …, 'js/datos-globales.js': …, 'js/mapa-3d.js': …, 'sw.js': … },
//   version, versionInterna, guardados (la lista de sw.js) }
function sellar(raiz = RAIZ) {
  const leer = f => fs.readFileSync(path.join(raiz, f), 'utf8');
  const huella = f => huellaDe(fs.readFileSync(path.join(raiz, f)));

  // 1. Los datos (js/datos/) son módulos que importa js/datos-globales.js: cada import, con la huella de su archivo
  const PUENTE = 'js/datos-globales.js';
  const puente = leer(PUENTE).replace(
    /from '\.\/(datos\/[^'?]+)(\?v=[^']*)?'/g,
    (_, f) => `from './${f}?v=${huella('js/' + f)}'`
  );

  // 1b. Los datos del mapa en 3D (datos-3d/) no se guardan al instalar, pero sw.js guarda cada archivo de la
  //     app la primera vez que se pide y luego lo sirve siempre de la copia: sin huella, el móvil se quedaba
  //     con los edificios de la primera vez que abrió el 3D. js/mapa-3d.js los pide con la de su contenido
  const MAPA_3D = 'js/mapa-3d.js';
  const mapa3d = leer(MAPA_3D).replace(
    /'(datos-3d\/[^'?]+)(\?v=[^']*)?'/g,
    (_, f) => `'${f}?v=${huella(f)}'`
  );

  // 2. index.html: cada archivo enlazado con ?v= lleva su huella. El puente se mide ya sellado, que es como
  //    se publica (si cambia un dato, cambia el puente y el navegador lo vuelve a pedir)
  const huellaSellada = f => (f == PUENTE ? huellaDe(puente) : f == MAPA_3D ? huellaDe(mapa3d) : huella(f));
  let html = leer('index.html').replace(
    /((?:src|href)=")([^"?#:]+)\?v=[^"]*"/g,
    (_, antes, f) => `${antes}${f}?v=${huellaSellada(f)}"`
  );

  // Lista de archivos para guardar sin conexión. Las fotos (img/) llevan su huella solo aquí: la app las pide
  // sin ?v= y sw.js las busca sin mirarlo, pero así una foto que no cambia no se vuelve a bajar
  const locales = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map(m => m[1])
    .filter(u => !/^(https?:|data:|#)/.test(u))
    // Las pantallas de arranque del iPhone (herramientas/pantallas-arranque.js) las pide iOS al instalar la app:
    // no hace falta guardar las 20 para usar sin conexión
    .filter(u => !u.startsWith('arranque/'));
  const datos = [...puente.matchAll(/from '\.\/(datos\/[^']+)'/g)].map(m => 'js/' + m[1]);
  const carpeta = d =>
    fs
      .readdirSync(path.join(raiz, d))
      .filter(f => !f.startsWith('.'))
      .sort()
      .map(f => d + '/' + f);
  const guardados = [
    ...new Set([
      './',
      'index.html',
      'manifest.webmanifest',
      ...locales,
      ...datos,
      ...carpeta('icons'),
      ...carpeta('img').map(f => f + '?v=' + huella(f))
    ])
  ];
  for (const a of guardados) {
    const f = a.split('?')[0];
    if (f != './' && !fs.existsSync(path.join(raiz, f)))
      throw new Error('No existe ' + f + ' (referenciado en index.html o en ' + PUENTE + ')');
  }

  // 3. Versión: la «humana» de package.json (1.4.0: la primera cifra para cambios grandes, la segunda para
  //    funciones nuevas y la tercera para arreglos; se sube a mano) y la interna, la huella de todo lo que se
  //    guarda: cambia con cualquier archivo, y es la misma en GitHub Pages y en el Artifact si salen del mismo
  //    commit. Sale al pie entre paréntesis y da nombre a la caché de sw.js
  const version = JSON.parse(leer('package.json')).version;
  const versionInterna = huellaDe(version + '\n' + guardados.join('\n')).slice(0, 8);
  html = html.replace(
    /<meta name="version" content="[^"]*"><meta name="version-interna" content="[^"]*">/,
    `<meta name="version" content="${version}"><meta name="version-interna" content="${versionInterna}">`
  );

  // 4. sw.js
  const sw = leer('sw.js')
    .replace(/const VERSION = '[^']*';/, `const VERSION = '${versionInterna}';`)
    .replace(
      /\/\/ <archivos>[\s\S]*?\/\/ <\/archivos>/,
      '// <archivos>\nconst ARCHIVOS = [\n' +
        guardados.map(a => "  '" + a + "'").join(',\n') +
        '\n];\n// </archivos>'
    );

  return {
    archivos: { 'index.html': html, [PUENTE]: puente, [MAPA_3D]: mapa3d, 'sw.js': sw },
    version,
    versionInterna,
    guardados
  };
}

// Cómo van en el repositorio (sin sellar): lo mira comprobar-datos.js, para que no se suba una copia sellada
const SIN_SELLAR = {
  'index.html': html =>
    !/\?v=[^"]/.test(html) &&
    html.includes('<meta name="version" content=""><meta name="version-interna" content="">'),
  'js/datos-globales.js': s => !/from '[^']*\?v=/.test(s),
  'js/mapa-3d.js': s => !/datos-3d\/[^'?]+\?v=/.test(s),
  'sw.js': s =>
    s.includes("const VERSION = '';") && /\/\/ <archivos>\nconst ARCHIVOS = \[\];\n\/\/ <\/archivos>/.test(s)
};

module.exports = { sellar, SIN_SELLAR, huellaDe };

if (require.main === module) {
  const destino = process.argv[2];
  if (!destino) {
    console.log(
      'Uso: node herramientas/version.js <carpeta>\n' +
        'Sella una COPIA de la web (git archive HEAD | tar -x -C <carpeta>), nunca el repositorio.'
    );
    process.exit(1);
  }
  const raiz = path.resolve(destino);
  if (raiz == RAIZ) {
    console.log('No selles el repositorio: los archivos van sin sellar (ver docs/notas/publicar.md).');
    process.exit(1);
  }
  const sellado = sellar(raiz);
  for (const [f, s] of Object.entries(sellado.archivos)) fs.writeFileSync(path.join(raiz, f), s);
  console.log(
    `Versión ${sellado.version} (${sellado.versionInterna}): ${sellado.guardados.length} archivos para usar sin conexión.`
  );
}
