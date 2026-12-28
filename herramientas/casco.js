// El polígono del centro histórico de la capital, para los generadores del mapa en 3D: una lista de anillos
// [lon, lat]. PRUEBAS_NAVEGADOR=/ruta/a/chromium usa ese navegador
const fs = require('fs');
const path = require('path');
const http = require('http');

const RAIZ = path.join(__dirname, '..');
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (e) {
  const global = require('child_process').execSync('npm root -g', { encoding: 'utf8' }).trim();
  ({ chromium } = require(path.join(global, 'playwright')));
}

// El polígono del centro histórico sale de la propia app (cascoEnGeojson, mapa-3d.js): las zonas se
// recortan en el navegador (construirZonas, mapa.js)
async function poligonoCasco() {
  const tipos = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
  const srv = http.createServer((req, res) => {
    const archivo = path.join(RAIZ, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
    fs.readFile(archivo, (e, d) => {
      if (e) return res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] || 'text/html' }).end(d);
    });
  });
  await new Promise(r => srv.listen(0, r));
  const navegador = await chromium.launch(
    process.env.PRUEBAS_NAVEGADOR ? { executablePath: process.env.PRUEBAS_NAVEGADOR } : {}
  );
  const pagina = await navegador.newPage();
  await pagina.goto(`http://localhost:${srv.address().port}/`);
  await pagina.waitForFunction(() => typeof cascoEnGeojson == 'function' && zonas.every(z => z.g || z.P));
  const casco = await pagina.evaluate(() => cascoEnGeojson());
  await navegador.close();
  srv.close();
  return casco.coordinates.map(p => p[0]);
}

module.exports = { poligonoCasco };
