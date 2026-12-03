// Novedades: novedades.json se queda con las últimas NOVEDADES_RECIENTES (se baja al entrar y se guarda sin
// conexión); las demás pasan, la más nueva primero, a novedades-anteriores.json, que solo se pide al pulsar
// «Ver las anteriores». Va en «npm run antes-del-commit».
// Uso, desde la raíz del repositorio:  node herramientas/novedades.js
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const escribir = (f, s) => fs.writeFileSync(path.join(RAIZ, f), s);

const NOVEDADES_RECIENTES = 10;
const novedades = JSON.parse(leer('novedades.json'));
if (novedades.length > NOVEDADES_RECIENTES) {
  const anteriores = fs.existsSync(path.join(RAIZ, 'novedades-anteriores.json'))
    ? JSON.parse(leer('novedades-anteriores.json'))
    : [];
  escribir(
    'novedades-anteriores.json',
    JSON.stringify([...novedades.slice(NOVEDADES_RECIENTES), ...anteriores], null, 2) + '\n'
  );
  escribir('novedades.json', JSON.stringify(novedades.slice(0, NOVEDADES_RECIENTES), null, 2) + '\n');
}
