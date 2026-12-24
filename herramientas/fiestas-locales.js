// Fiestas locales (los dos festivos propios de cada municipio) según el calendario de la Junta de Castilla y
// León (datos abiertos, CC BY 4.0). Lo guarda en js/datos/fiestas-locales.js, con el año más reciente que haya
// de cada municipio. Uso:  node herramientas/fiestas-locales.js [respuesta-guardada.json]
// (la Junta publica cada año a finales del anterior: basta con volver a ejecutarlo)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { sinExport } = require('./datos');
const { execFileSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const DATOS = 'https://analisis.datosabiertos.jcyl.es';
const CONJUNTO = 'fiestas-locales-calendario-de-fiestas-de-caracter-local';

const { PROVINCIA } = vm.runInNewContext(
  sinExport(fs.readFileSync(path.join(RAIZ, 'js/datos/provincia.js'), 'utf8')) + ';({ PROVINCIA })',
  {}
);
const filas = JSON.parse(
  process.argv[2]
    ? fs.readFileSync(process.argv[2], 'utf8')
    : execFileSync(
        'curl',
        [
          '-sSf',
          '-m',
          '120',
          `${DATOS}/api/explore/v2.1/catalog/datasets/${CONJUNTO}/exports/json?where=search(provincia,%22Salamanca%22)`
        ],
        { encoding: 'utf8', maxBuffer: 1 << 26 }
      )
);

const porMunicipio = {};
filas.forEach(f => {
  const [anio, mes, dia] = f.fecha_fiesta.split('-');
  const anios = (porMunicipio[f.ine] = porMunicipio[f.ine] || {});
  (anios[anio] = anios[anio] || new Set()).add(mes + '-' + dia);
});
const m = {};
PROVINCIA.m.forEach(({ ine }) => {
  const anios = porMunicipio[ine];
  if (!anios) return;
  const anio = Object.keys(anios).sort().pop();
  m[ine] = [+anio, ...[...anios[anio]].sort()];
});
const sin = PROVINCIA.m.filter(x => !m[x.ine]).map(x => x.n);
fs.writeFileSync(
  path.join(RAIZ, 'js/datos/fiestas-locales.js'),
  `// Fiestas locales de cada municipio: { código INE: [año, 'mes-día', …] }, del calendario de la Junta.
// Generado con node herramientas/fiestas-locales.js: no editar a mano.
// prettier-ignore
export const FIESTAS_LOCALES = {
  fuente: ['Junta de Castilla y León, fiestas locales', '${DATOS}/explore/dataset/${CONJUNTO}/'],
  m: ${JSON.stringify(m)}
};
`
);
console.log(
  `${Object.keys(m).length} municipios con fiestas locales. Sin datos: ${sin.join(', ') || 'ninguno'}`
);
