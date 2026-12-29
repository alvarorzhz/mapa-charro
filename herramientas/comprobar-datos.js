// Comprueba que los datos son coherentes: ids, fuentes, fotos, monumentos, ruta, pueblos y lista sin conexión.
// Uso, desde la raíz del repositorio:  node herramientas/comprobar-datos.js   (sale con error si algo falla)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { createHash } = require('crypto');
const { sinExport } = require('./datos');
const { leerTesela } = require('./mvt');

const RAIZ = path.join(__dirname, '..');
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const existe = f => fs.existsSync(path.join(RAIZ, f));

// Carga los archivos de datos como lo haría el navegador (scripts clásicos que comparten ámbito)
const datos = [
  'zonas',
  'monumentos',
  'visitas',
  'rutas',
  'tramos',
  'perfil-rutas',
  'rutas-provincia',
  'tramos-provincia',
  'pueblos',
  'contenido',
  'geometria',
  'alfoz',
  'tiempo',
  'carreteras',
  'provincia',
  'ciudad-3d',
  'arboles-3d',
  'carreteras-provincia',
  'habitantes',
  'censos',
  'parques',
  'firebase',
  'palabras',
  'fiestas',
  'fiestas-locales',
  'cultura',
  'detalles',
  'fachadas',
  'orientacion-fachadas',
  'desaparecida',
  'noche',
  'relieve',
  'vuelos-3d',
  'edificios-monumentos',
  'dehesa',
  'cielo'
];
const codigo =
  sinExport(datos.map(d => leer('js/datos/' + d + '.js')).join('\n;\n')) +
  '\n;({ NOMBRES_GRUPOS, ZONAS_GRANDES, ZONAS, OTROS_NOMBRES, SEMILLAS_REPARTO, MONUMENTOS, VISITAS, FUENTE_VISITAS, RUTAS, TRAMOS_RUTAS, PERFIL_RUTAS, PUEBLOS, FIESTAS_LOCALES, CURIOSIDADES, LEYENDAS, FOTOS, DONDE_COMER,' +
  ' POSICION_EXACTA, LIMITES_BARRIOS, ZONAS_NO_OFICIALES, CARRETERAS, ESCUDOS, AVENIDAS, INFO_VIAS, INFO_AVENIDAS, PROVINCIA, ALFOZ, LIMITES_ALFOZ, LIMITES_VECINOS, CONFIG_FIREBASE, ETAPAS, CLAVES_ETAPA, HITOS_TIEMPO, EPOCA_ZONA, MURALLA, RELACIONES_ETAPA, RANGOS_ETAPA, PALABRAS_CHARRAS, FUENTES_PALABRAS, DIAS_ESPECIALES, ESTACIONES, RUTAS_PROVINCIA, SALIDA_PROVINCIA, TRAMOS_PROVINCIA, CARRETERAS_PROVINCIA, HABITANTES, CENSOS, PARQUES, CULTURA, CATEGORIAS_CULTURA, TIPOS_TEXTO_CULTURA, DETALLES, FACHADAS, ORIENTACION_FACHADAS, DESAPARECIDOS, LEYENDAS_NOCHE, RELIEVE, VUELOS_3D, EDIFICIOS_MONUMENTOS, CIUDAD_3D, ARBOLES_3D, DEHESA, CONSTELACIONES_CIELO })';
const D = vm.runInNewContext(codigo, {});

const WEB_PUBLICA = 'https://alvarorzhz.github.io/mapa-charro/';
const errores = [],
  avisos = [];
const mal = texto => errores.push(texto);
const comprobar = (condicion, texto) => condicion || mal(texto);

// --- Zonas ------------------------------------------------------------------
const ids = D.ZONAS.map(z => z[0]);
const idsZona = new Set([...ids, 'resto']);
comprobar(ids.length == new Set(ids).size, 'Hay ids de zona repetidos');
D.ZONAS.forEach(([id, n, l, g, la, lo]) => {
  comprobar(D.NOMBRES_GRUPOS[g], `Zona ${id}: grupo ${g} no existe`);
  comprobar(la > 40.8 && la < 41.1 && lo > -5.9 && lo < -5.4, `Zona ${id}: coordenadas fuera de Salamanca`);
  comprobar(n && l, `Zona ${id}: le falta nombre o etiqueta`);
});
for (const conjunto of ['ZONAS_GRANDES', 'POSICION_EXACTA', 'ZONAS_NO_OFICIALES'])
  for (const id of D[conjunto]) comprobar(idsZona.has(id), `${conjunto}: «${id}» no es una zona`);
for (const id in D.LIMITES_BARRIOS) comprobar(idsZona.has(id), `LIMITES_BARRIOS: «${id}» no es una zona`);
// Pueblos de alrededor: cada uno con su término municipal, y el pueblo dentro de él
const dentro = (P, la, lo) => {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++)
    if (
      P[i][0] > la != P[j][0] > la &&
      lo < ((P[j][1] - P[i][1]) * (la - P[i][0])) / (P[j][0] - P[i][0]) + P[i][1]
    )
      d = !d;
  return d;
};
Object.entries(D.ALFOZ).forEach(([nombre, id]) => {
  const z = D.ZONAS.find(q => q[0] == id),
    P = D.LIMITES_ALFOZ[id];
  comprobar(z, `ALFOZ: «${id}» (${nombre}) no es una zona`);
  comprobar(
    P && P.length > 10,
    `${nombre}: falta su término en LIMITES_ALFOZ (node herramientas/lindes-alfoz.js)`
  );
  if (z && P) comprobar(dentro(P, z[4], z[5]), `${nombre}: el pueblo queda fuera de su término municipal`);
});
// Municipios vecinos que asoman por el mapa (fondo): nombres de la provincia, fuera del alfoz y con anillos
Object.entries(D.LIMITES_VECINOS).forEach(([nombre, anillos]) => {
  comprobar(
    D.PROVINCIA.m.some(m => m.n == nombre) && !D.ALFOZ[nombre] && nombre != 'Salamanca',
    `LIMITES_VECINOS: «${nombre}» no es un municipio vecino de la provincia`
  );
  comprobar(
    anillos.length &&
      anillos.every(a => a.length >= 3 && a.every(q => q.length == 2 && q.every(Number.isFinite))),
    `LIMITES_VECINOS ${nombre}: anillos mal formados`
  );
});
// Configuración de Firebase (cuenta con Google en la web): null o los datos que da la consola de Firebase
comprobar(
  D.CONFIG_FIREBASE === null ||
    ['apiKey', 'authDomain', 'projectId', 'appId'].every(
      k => typeof D.CONFIG_FIREBASE[k] == 'string' && D.CONFIG_FIREBASE[k]
    ),
  'CONFIG_FIREBASE: tiene que ser null o llevar apiKey, authDomain, projectId y appId'
);
D.ZONAS.filter(z => z[3] == 5).forEach(z =>
  comprobar(Object.values(D.ALFOZ).includes(z[0]), `Zona ${z[0]}: pueblo de alrededor sin entrada en ALFOZ`)
);

// Otros nombres (en la ficha y el buscador) y puntos de más para los límites aproximados
for (const id in D.OTROS_NOMBRES)
  comprobar(
    idsZona.has(id) &&
      D.OTROS_NOMBRES[id].length &&
      D.OTROS_NOMBRES[id].every(n => n && typeof n == 'string'),
    `OTROS_NOMBRES: «${id}» no es una zona o tiene nombres vacíos`
  );
for (const id in D.SEMILLAS_REPARTO)
  comprobar(
    D.ZONAS_NO_OFICIALES.has(id),
    `SEMILLAS_REPARTO: «${id}» no tiene límite aproximado (ZONAS_NO_OFICIALES)`
  );

// Claves repetidas en los datos: en un objeto de JavaScript la segunda pisa a la primera sin avisar
for (const f of datos) {
  const texto = leer('js/datos/' + f + '.js');
  for (const [, nombre, cuerpo] of texto.matchAll(/^export const (\w+) = \{\n([\s\S]*?)\n\};/gm)) {
    const claves = [...cuerpo.matchAll(/^ {2}'?([\w-]+)'?: /gm)].map(m => m[1]);
    claves
      .filter((k, i) => claves.indexOf(k) != i)
      .forEach(k => comprobar(false, `${f}.js: «${k}» aparece dos veces en ${nombre}`));
  }
}

// --- Contenido de las fichas ------------------------------------------------
for (const obj of ['CURIOSIDADES', 'LEYENDAS', 'FOTOS', 'DONDE_COMER'])
  for (const id in D[obj]) comprobar(idsZona.has(id), `${obj}: «${id}» no es una zona`);
for (const id in D.CURIOSIDADES)
  D.CURIOSIDADES[id].forEach((t, i) => comprobar(t && t.trim(), `Curiosidad vacía en ${id} (${i})`));
for (const id in D.FOTOS) {
  const [ruta, pie] = D.FOTOS[id];
  comprobar(existe(ruta), `Foto de ${id}: no existe ${ruta}`);
  comprobar(/Foto: .+·/.test(pie), `Foto de ${id}: el pie debe llevar «Foto: autor · licencia»`);
}
const revisarSitios = (sitios, donde) =>
  sitios.forEach(s => {
    for (const campo of ['n', 'a', 'p', 's'])
      comprobar(s[campo], `Dónde comer en ${donde}: «${s.n || '?'}» sin campo «${campo}»`);
    if (!/\d{4}/.test(s.s || '')) avisos.push(`Dónde comer en ${donde}: «${s.n}» sin fecha en la fuente`);
  });
for (const id in D.DONDE_COMER) revisarSitios(D.DONDE_COMER[id], id);

// --- Monumentos ---------------------------------------------------------------
const bloque = leer('js/monumentos.js').split('const PICTOGRAMAS = {')[1].split('};')[0];
const pictogramas = new Set([...bloque.matchAll(/^\s{2}(\w+):/gm)].map(m => m[1]));
const idsMonumento = new Set();
D.MONUMENTOS.forEach(m => {
  comprobar(!idsMonumento.has(m.id), `Monumento repetido: ${m.id}`);
  idsMonumento.add(m.id);
  comprobar(idsZona.has(m.zona), `Monumento ${m.id}: la zona «${m.zona}» no existe`);
  comprobar(pictogramas.has(m.tipo), `Monumento ${m.id}: no hay pictograma «${m.tipo}»`);
  comprobar(
    m.la > 40.9 && m.la < 41.02 && m.lo > -5.75 && m.lo < -5.6,
    `Monumento ${m.id}: coordenadas fuera del mapa`
  );
  comprobar(m.datos && m.datos.length, `Monumento ${m.id}: sin datos clave`);
  comprobar(m.curiosidades && m.curiosidades.length, `Monumento ${m.id}: sin curiosidades`);
  comprobar(
    m.fuente && m.fuente.length && m.fuente.every(f => /^https:\/\//.test(f[1])),
    `Monumento ${m.id}: sin fuente con enlace`
  );
  if (Array.isArray(m.foto)) {
    comprobar(existe(m.foto[0]), `Monumento ${m.id}: no existe ${m.foto[0]}`);
    comprobar(
      /Foto: .+·/.test(m.foto[1] || ''),
      `Monumento ${m.id}: el pie debe llevar «Foto: autor · licencia»`
    );
  } else if (m.foto) comprobar(D.FOTOS[m.foto], `Monumento ${m.id}: la foto «${m.foto}» no está en FOTOS`);
});

// --- Visitas: horario y precio de los monumentos (datos/visitas.js) ------------------
const fv = D.FUENTE_VISITAS;
comprobar(
  /^https:\/\//.test(fv.url) &&
    /^https:\/\//.test(fv.pdf) &&
    fv.vigente &&
    /^\d{4}-\d{2}-\d{2}$/.test(fv.revisado),
  'FUENTE_VISITAS: le falta url, pdf, vigente o revisado (AAAA-MM-DD)'
);
const parejas = l => Array.isArray(l) && l.length && l.every(x => x.length == 2 && x[0] && x[1]);
const CAMPOS_VISITA = new Set(['libre', 'cerrado', 'horario', 'precio', 'gratis', 'nota', 'web']);
for (const id in D.VISITAS) {
  const v = D.VISITAS[id],
    que = `Visita de ${id}`;
  comprobar(idsMonumento.has(id), `${que}: no hay monumento con ese id`);
  Object.keys(v).forEach(k => comprobar(CAMPOS_VISITA.has(k), `${que}: campo desconocido «${k}»`));
  if (v.libre) {
    comprobar(Object.keys(v).length == 1, `${que}: un espacio libre no lleva más datos`);
    continue;
  }
  comprobar(v.horario || v.cerrado || v.nota, `${que}: sin horario, ni «cerrado», ni nota`);
  if (v.horario) comprobar(parejas(v.horario), `${que}: el horario va como [[días, horas]]`);
  if (v.precio) comprobar(parejas(v.precio), `${que}: el precio va como [[quién, cuánto]]`);
  if (v.web) comprobar(/^https:\/\//.test(v.web), `${que}: la web debe ser https`);
}

// --- Rutas a pie --------------------------------------------------------------
const idsRuta = new Set();
D.RUTAS.forEach(r => {
  comprobar(r.id && !idsRuta.has(r.id), `Rutas: id «${r.id}» vacío o repetido`);
  idsRuta.add(r.id);
  comprobar(r.nombre && r.icono && r.resumen, `Ruta ${r.id}: falta nombre, icono o resumen`);
  if (r.fuente) comprobar(/^https?:\/\//.test(r.fuente[1]), `Ruta ${r.id}: la fuente del resumen sin enlace`);
  const idParada = p => (typeof p == 'string' ? p : p.id);
  r.paradas.forEach(p => {
    if (typeof p == 'string')
      return comprobar(idsMonumento.has(p), `Ruta ${r.id}: la parada «${p}» no es un monumento`);
    for (const campo of ['id', 'n', 'dir', 'texto'])
      comprobar(p[campo], `Ruta ${r.id}: la parada «${p.n || p.id}» sin «${campo}»`);
    comprobar(
      p.la > 40.9 && p.la < 41.05 && p.lo > -5.75 && p.lo < -5.55,
      `Ruta ${r.id}: la parada «${p.n}» cae fuera del mapa`
    );
    comprobar(
      Array.isArray(p.fuente) && p.fuente[0] && /^https?:\/\//.test(p.fuente[1]),
      `Ruta ${r.id}: la parada «${p.n}» sin fuente con enlace`
    );
    if (p.cultura)
      comprobar(
        D.CULTURA.some(c => c.id == p.cultura),
        `Ruta ${r.id}: la parada «${p.n}» enlaza a «${p.cultura}», que no está en CULTURA`
      );
  });
  comprobar(new Set(r.paradas.map(idParada)).size == r.paradas.length, `Ruta ${r.id}: hay paradas repetidas`);
  const T = D.TRAMOS_RUTAS[r.id] || [];
  comprobar(
    T.length == r.paradas.length - 1 &&
      T.every((t, i) => t.de == idParada(r.paradas[i]) && t.a == idParada(r.paradas[i + 1])),
    `Ruta ${r.id}: los tramos no unen las paradas en orden (node herramientas/rutas.js ${r.id})`
  );
  T.forEach((t, i) => comprobar(t.m > 0 && t.p.length >= 2, `Ruta ${r.id}: el tramo ${i + 1} está vacío`));
  // El perfil (desnivel y escaleras) tiene que ser de estos tramos
  const perfil = D.PERFIL_RUTAS[r.id];
  comprobar(
    perfil && perfil.firma.join() == T.map(t => t.de + '>' + t.a + ':' + t.m).join(),
    `Ruta ${r.id}: el perfil no es de estos tramos (node herramientas/perfil-rutas.js ${r.id})`
  );
  if (perfil) {
    comprobar(
      [perfil.sube, perfil.baja, perfil.alta].every(n => Number.isInteger(n) && n >= 0),
      `Ruta ${r.id}: el perfil tiene un desnivel que no es un número de metros`
    );
    perfil.escaleras.forEach(e =>
      comprobar(
        T.some(t => t.de + '>' + t.a == e),
        `Ruta ${r.id}: el perfil marca escaleras en «${e}», que no es un tramo de la ruta`
      )
    );
  }
});
for (const id in D.TRAMOS_RUTAS) comprobar(idsRuta.has(id), `TRAMOS_RUTAS: «${id}» no es una ruta`);
for (const id in D.PERFIL_RUTAS) comprobar(idsRuta.has(id), `PERFIL_RUTAS: «${id}» no es una ruta`);

// --- Rutas por la provincia (en coche) -----------------------------------------------
const enlaceValido = f => Array.isArray(f) && f[0] && /^https:\/\//.test(f[1] || '');
// --- Parques (los genera herramientas/parques.js) ------------------------------------------------------
D.PARQUES.forEach(p =>
  comprobar(
    p.n &&
      p.ha > 0 &&
      p.R.length &&
      p.R.every(
        r =>
          r.length >= 6 &&
          r.length % 2 == 0 &&
          r.every((v, i) => (i % 2 ? v > -5.75 && v < -5.58 : v > 40.9 && v < 41.02))
      ),
    `Parque «${p.n}»: datos raros`
  )
);

// --- Fiestas locales de cada municipio (las genera herramientas/fiestas-locales.js) -----------------------
{
  const codigos = new Set(D.PROVINCIA.m.map(m => m.ine));
  for (const ine in D.FIESTAS_LOCALES.m) {
    const [anio, ...dias] = D.FIESTAS_LOCALES.m[ine];
    comprobar(codigos.has(ine), `Fiestas locales: ${ine} no es un municipio de la provincia`);
    comprobar(
      anio > 2000 && dias.length && dias.every(d => !isNaN(new Date(`${anio}-${d}T00:00:00Z`))),
      `Fiestas locales: datos raros de ${ine}; ejecuta node herramientas/fiestas-locales.js`
    );
  }
}

// --- Habitantes de cada municipio (los genera herramientas/habitantes.js) ---------------------------------
D.PROVINCIA.m.forEach(m =>
  comprobar(
    Number.isInteger(D.HABITANTES.m[m.ine]) && D.HABITANTES.m[m.ine] > 0,
    `Habitantes: falta ${m.n} (${m.ine}); ejecuta node herramientas/habitantes.js`
  )
);
comprobar(/^\d+ de \w+ de \d{4}$/.test(D.HABITANTES.fecha), 'Habitantes: fecha rara');
// La serie anual (evolución de la población en las fichas): años en orden, una cifra entera por año o null,
// la última igual a la de «m», y los tipos no definitivos en posiciones que existen
{
  const { anios, serie, tipos } = D.HABITANTES;
  comprobar(
    Array.isArray(anios) &&
      anios.length > 1 &&
      anios.every((a, i) => Number.isInteger(a) && (!i || a > anios[i - 1])),
    'Habitantes: años de la serie raros'
  );
  comprobar(
    String(D.HABITANTES.fecha).endsWith(String(anios[anios.length - 1])),
    'Habitantes: el último año de la serie no es el de la fecha'
  );
  D.PROVINCIA.m.forEach(m => {
    const s = serie[m.ine];
    comprobar(
      Array.isArray(s) &&
        s.length == anios.length &&
        s.every(n => n === null || (Number.isInteger(n) && n >= 0)),
      `Habitantes: serie rara de ${m.n}; ejecuta node herramientas/habitantes.js`
    );
    comprobar(
      s && s[s.length - 1] === D.HABITANTES.m[m.ine],
      `Habitantes: la serie de ${m.n} no acaba en su cifra`
    );
  });
  Object.entries(tipos).forEach(([ine, t]) =>
    Object.keys(t).forEach(i =>
      comprobar(serie[ine] && serie[ine][i] != null, `Habitantes: tipo de dato sin cifra (${ine}, ${i})`)
    )
  );
}

// --- Población en los Censos desde 1842 (los genera herramientas/censos.js) -------------------------------
// Años en orden, de derecho y de hecho una cifra entera o null por censo, todos los municipios con alguna
// cifra, y notas [texto, [censos que existen]]
{
  const { anios, derecho, hecho, notas, fuente } = D.CENSOS;
  comprobar(
    Array.isArray(anios) &&
      anios.length > 1 &&
      anios.every((a, i) => Number.isInteger(a) && (!i || a > anios[i - 1])),
    'Censos: años raros'
  );
  comprobar(
    Array.isArray(fuente) && /^https:\/\/www\.ine\.es\//.test(fuente[1]),
    'Censos: sin fuente del INE'
  );
  const serieBien = s =>
    Array.isArray(s) &&
    s.length == anios.length &&
    s.every(n => n === null || (Number.isInteger(n) && n >= 0));
  D.PROVINCIA.m.forEach(m =>
    comprobar(
      serieBien(derecho[m.ine]) && serieBien(hecho[m.ine]) && derecho[m.ine].some(n => n != null),
      `Censos: serie rara de ${m.n}; ejecuta node herramientas/censos.js`
    )
  );
  Object.entries(notas).forEach(([ine, lista]) =>
    comprobar(
      derecho[ine] &&
        lista.every(
          ([t, a]) =>
            typeof t == 'string' && t.length > 5 && Array.isArray(a) && a.every(x => anios.includes(x))
        ),
      `Censos: notas raras de ${ine}`
    )
  );
}

// --- Carreteras del mapa de la provincia (las genera herramientas/carreteras-provincia.js) ---------------
D.CARRETERAS_PROVINCIA.forEach(c => {
  comprobar(
    /^(A|N|CL)-\d+$/.test(c.ref) && 'anc'.includes(c.t) && c.t.length == 1,
    `Carretera ${c.ref}: ref o tipo raros`
  );
  comprobar(c.n && Array.isArray(c.l) && c.l.length, `Carretera ${c.ref}: sin nombre o sin líneas`);
  (c.l || []).forEach(l => {
    let la = 0,
      lo = 0,
      dentro = l.length >= 4 && l.length % 2 == 0;
    for (let i = 0; i < l.length; i += 2) {
      la += l[i];
      lo += l[i + 1];
      dentro = dentro && la > 40200 && la < 41400 && lo > -7100 && lo < -4800;
    }
    comprobar(dentro, `Carretera ${c.ref}: una línea se sale de la provincia`);
  });
});

// --- Mapa en 3D: teselas de relieve (las genera herramientas/relieve.js) y vuelos preparados ----------------
{
  const R = D.RELIEVE,
    [oeste, sur, este, norte] = R.limites,
    teselaX = (lon, z) => Math.floor(((lon + 180) / 360) * 2 ** z),
    teselaY = (lat, z) => {
      const r = (lat * Math.PI) / 180;
      return Math.floor(((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z);
    };
  let esperadas = 0;
  for (let z = R.zoomMin; z <= R.zoomMax; z++)
    for (let x = teselaX(oeste, z); x <= teselaX(este, z); x++)
      for (let y = teselaY(norte, z); y <= teselaY(sur, z); y++) {
        esperadas++;
        comprobar(existe(`relieve/${z}/${x}/${y}.png`), `Relieve: falta la tesela ${z}/${x}/${y}`);
      }
  comprobar(
    esperadas == R.teselas,
    `Relieve: ${esperadas} teselas por los límites y RELIEVE dice ${R.teselas}`
  );
  const ids3d = new Set();
  D.VUELOS_3D.forEach(v => {
    comprobar(!ids3d.has(v.id), `Vuelo 3D ${v.id}: id repetido`);
    ids3d.add(v.id);
    comprobar(v.n && v.texto, `Vuelo 3D ${v.id}: sin nombre o sin texto`);
    comprobar(
      v.la > sur && v.la < norte && v.lo > oeste && v.lo < este,
      `Vuelo 3D ${v.id}: fuera del relieve`
    );
    comprobar(
      v.zoom >= R.zoomMin && v.zoom <= 17.5 && v.pitch >= 0 && v.pitch <= 75 && v.rumbo >= 0 && v.rumbo < 360,
      `Vuelo 3D ${v.id}: zoom, inclinación o rumbo raros`
    );
    comprobar((v.fuente || []).every(enlaceValido) && v.fuente.length, `Vuelo 3D ${v.id}: sin fuente`);
  });
  // Edificios de los monumentos (los genera herramientas/edificios-monumentos.js)
  // Dehesa del mapa de la provincia (dehesa.js) y constelaciones del Cielo de Salamanca (cielo.js)
  const municipios = new Set(D.PROVINCIA.m.map(m => m.n));
  D.DEHESA.forEach(({ p, animal, fuente }) => {
    comprobar(municipios.has(p), `Dehesa: «${p}» no es un municipio de PROVINCIA`);
    comprobar([null, 'toro', 'cerdo'].includes(animal), `Dehesa: «${p}»: animal «${animal}» desconocido`);
    comprobar(/^https:\/\//.test((fuente || [])[1]), `Dehesa: «${p}» sin fuente`);
  });
  comprobar(D.CONSTELACIONES_CIELO.length == 14, 'Cielo de Salamanca: se conservan 14 constelaciones');
  D.CONSTELACIONES_CIELO.forEach(({ n, clase, estrellas, lineas }) => {
    comprobar(['zodiaco', 'norte', 'sur'].includes(clase), `Cielo: «${n}»: clase «${clase}» desconocida`);
    comprobar(
      estrellas.every(([a, d, m]) => a >= 0 && a < 360 && Math.abs(d) <= 90 && m < 7),
      `Cielo: «${n}»: estrella fuera del cielo`
    );
    comprobar(
      lineas.every(l => l.length > 1 && l.every(i => estrellas[i])),
      `Cielo: «${n}»: línea a una estrella que no está`
    );
  });
  const idsMon = new Set(D.MONUMENTOS.map(m => m.id));
  D.EDIFICIOS_MONUMENTOS.forEach(e => {
    comprobar(idsMon.has(e.m), `Edificio de monumento: «${e.m}» no está en MONUMENTOS`);
    [e.osm, ...(e.mas || [])].forEach(id =>
      comprobar(/^(way|relation)\/\d+$/.test(id), `Edificio de monumento «${e.m}»: id de OSM raro «${id}»`)
    );
  });
  if (
    comprobar(
      existe('datos-3d/monumentos.json'),
      'Falta datos-3d/monumentos.json (herramientas/edificios-monumentos.js)'
    )
  ) {
    // Polygon o, las piezas iguales de un monumento, MultiPolygon; c es el material (sin él, piedra)
    const piezas = JSON.parse(leer('datos-3d/monumentos.json')).features,
      materiales = ['teja', 'pizarra', 'cristal', 'hueco', 'claro', 'cesped'],
      anillos = g => (g.type == 'MultiPolygon' ? g.coordinates.flat() : g.coordinates),
      conEdificio = new Set(D.EDIFICIOS_MONUMENTOS.map(e => e.m));
    [...conEdificio].forEach(m =>
      comprobar(
        piezas.some(f => f.properties.id == m),
        `Edificio del monumento ${m}: sin piezas en datos-3d`
      )
    );
    piezas.forEach(({ properties: { id, h, b, c }, geometry: g }) =>
      comprobar(
        conEdificio.has(id) &&
          h >= b &&
          (!c || materiales.includes(c)) &&
          anillos(g).every(
            a => a.length >= 4 && a.every(([lo, la]) => la > 40.9 && la < 41.05 && lo > -5.75 && lo < -5.55)
          ),
        `Edificio del monumento ${id}: alturas, plantas o materiales raros`
      )
    );
  }
  // La ciudad entera (herramientas/ciudad-3d.js): cada tesela, con sus edificios dentro o casi
  const { teselas, huella: huellaCiudad, edificios, zoom } = D.CIUDAD_3D,
    contenido = createHash('sha256');
  let muros = 0;
  teselas.forEach(t => {
    const f = `datos-3d/ciudad/${zoom}/${t}.pbf`;
    if (!comprobar(existe(f), `Falta ${f} (herramientas/ciudad-3d.js)`)) return;
    const b = fs.readFileSync(path.join(RAIZ, f)),
      { nombre, extension, piezas } = leerTesela(b);
    contenido.update(b);
    muros += piezas.filter(x => !x.p.t && !x.p.n).length;
    comprobar(
      nombre == 'ciudad' &&
        piezas.every(
          ({ p: { h, b = 0 }, r }) =>
            h > b &&
            h < 90 &&
            r.every(a => a.length > 2 && a.flat().every(v => v > -extension / 2 && v < extension * 1.5))
        ),
      `${f}: alturas o plantas raras`
    );
  });
  comprobar(contenido.digest('hex').slice(0, 10) == huellaCiudad, 'La ciudad en 3D no es la de su huella');
  comprobar(
    edificios > 50000 && muros >= edificios * 0.95,
    `Ciudad en 3D: solo ${muros} cuerpos de edificio`
  );
  // Los árboles (herramientas/arboles.js): cada uno, dos piezas, la copa y su remate
  const contenidoArboles = createHash('sha256');
  let copas = 0;
  D.ARBOLES_3D.teselas.forEach(t => {
    const f = `datos-3d/arboles/${zoom}/${t}.pbf`;
    if (!comprobar(existe(f), `Falta ${f} (herramientas/arboles.js)`)) return;
    const b = fs.readFileSync(path.join(RAIZ, f)),
      { nombre, piezas } = leerTesela(b);
    contenidoArboles.update(b);
    copas += piezas.filter(x => x.p.a).length;
    comprobar(
      nombre == 'arboles' && piezas.every(({ p, r }) => p.h > p.b && p.h <= 35 && r[0].length > 2),
      `${f}: árboles raros`
    );
  });
  comprobar(
    contenidoArboles.digest('hex').slice(0, 10) == D.ARBOLES_3D.huella && copas == D.ARBOLES_3D.arboles,
    'Los árboles del 3D no son los de su huella'
  );
  // Puentes y edificios de las paradas de la provincia (herramientas/edificios-3d.js), que el 3D
  // pide al abrirse
  if (
    comprobar(
      existe('datos-3d/edificios.json'),
      'Falta datos-3d/edificios.json (herramientas/edificios-3d.js)'
    )
  ) {
    const { features } = JSON.parse(leer('datos-3d/edificios.json')),
      idsParadas = new Set(D.RUTAS_PROVINCIA.flatMap(r => r.paradas.map(p => p.id))),
      puentes = features.filter(f => f.properties.pu == 1);
    comprobar(puentes.length >= 4, `Edificios 3D: solo ${puentes.length} puentes sobre el Tormes`);
    features.forEach(f => {
      const { p, pu, h, b } = f.properties;
      comprobar(pu || idsParadas.has(p), `Edificio 3D: la parada «${p}» no está en RUTAS_PROVINCIA`);
      if (f.geometry.type == 'Point') return;
      comprobar(
        h >= b &&
          f.geometry.coordinates.every(
            a => a.length >= 4 && a.every(([lo, la]) => la > 40.1 && la < 41.5 && lo > -7.1 && lo < -4.9)
          ),
        `Edificio 3D ${pu ? 'de un puente' : p}: alturas o plantas raras`
      );
    });
  }
}

D.RUTAS_PROVINCIA.forEach(r => {
  comprobar(/^[a-z0-9-]+$/.test(r.id), `Ruta de la provincia «${r.id}»: id no válido`);
  comprobar(!idsRuta.has(r.id), `Ruta de la provincia «${r.id}»: ese id ya es de una ruta a pie`);
  comprobar(
    r.nombre && r.icono && r.tema && r.resumen,
    `Ruta ${r.id}: le falta nombre, icono, tema o resumen`
  );
  comprobar(['medio', 'dia'].includes(r.duracion), `Ruta ${r.id}: duración «${r.duracion}» (medio o dia)`);
  comprobar(enlaceValido(r.fuente), `Ruta ${r.id}: sin fuente con enlace`);
  comprobar(
    r.paradas.length >= 2 && r.paradas.length <= 9,
    `Ruta ${r.id}: entre 2 y 9 paradas (Google Maps)`
  );
  const ids = r.paradas.map(p => p.id);
  comprobar(ids.length == new Set(ids).size, `Ruta ${r.id}: paradas repetidas`);
  r.paradas.forEach(p => {
    comprobar(
      p.n && p.municipio && p.ver && p.min > 0,
      `Ruta ${r.id}, ${p.id}: falta nombre, municipio, qué ver o minutos`
    );
    comprobar(
      p.la > 40.2 && p.la < 41.35 && p.lo > -7.0 && p.lo < -5.0,
      `Ruta ${r.id}, ${p.id}: fuera de la provincia`
    );
    comprobar(enlaceValido(p.fuente), `Ruta ${r.id}, ${p.id}: sin fuente con enlace`);
    (p.masFuentes || []).forEach(f =>
      comprobar(enlaceValido(f), `Ruta ${r.id}, ${p.id}: otra fuente sin enlace`)
    );
    if (p.foto) {
      comprobar(existe(p.foto[0]), `Ruta ${r.id}, ${p.id}: no existe la foto ${p.foto[0]}`);
      comprobar(
        /Foto: .+ · .+ · /.test(p.foto[1]),
        `Ruta ${r.id}, ${p.id}: pie de foto sin autor y licencia`
      );
    }
  });
  // Los tramos tienen que ser de estas paradas, en este orden y en este sitio
  const firma = [
    { id: 'salida', ...D.SALIDA_PROVINCIA },
    ...r.paradas,
    { id: 'salida', ...D.SALIDA_PROVINCIA }
  ].map(p => p.id + '@' + p.la + ',' + p.lo);
  const T = D.TRAMOS_PROVINCIA[r.id];
  comprobar(
    T && T.firma.join() == firma.join() && T.tramos.length == r.paradas.length + 1,
    `Ruta ${r.id}: los tramos en coche no son de estas paradas: node herramientas/rutas-provincia.js ${r.id}`
  );
});

// --- Pueblos de la provincia --------------------------------------------------
const municipios = new Set(D.PROVINCIA.m.map(m => m.n));
const fotosUsadas = new Set(),
  conFotoDeRuta = new Set(
    D.RUTAS_PROVINCIA.flatMap(r =>
      r.paradas.filter(p => p.foto).map(p => p.municipio.replace(/ \(.*\)$/, ''))
    )
  );
for (const n in D.PUEBLOS) {
  const p = D.PUEBLOS[n];
  comprobar(municipios.has(n), `Pueblo «${n}»: no está en PROVINCIA (el nombre tiene que coincidir)`);
  comprobar(p.cur && p.cur.length, `Pueblo «${n}»: le faltan curiosidades`);
  comprobar(p.fuente && p.fuente.length, `Pueblo «${n}»: sin fuente`);
  if (p.mon) comprobar(pictogramas.has(p.mon.tipo), `Pueblo «${n}»: no hay pictograma «${p.mon.tipo}»`);
  if (p.comer) revisarSitios(p.comer, n);
  // foto: la principal (en img/); fotos: las demás (en galeria/, que no se guarda para usar sin conexión)
  comprobar(
    !p.fotos || p.foto || conFotoDeRuta.has(n),
    `Pueblo «${n}»: tiene «fotos» pero no foto principal`
  );
  for (const f of [p.foto, ...(p.fotos || [])].filter(Boolean)) {
    comprobar(existe(f[0]), `Pueblo «${n}»: no existe ${f[0]}`);
    comprobar(/Foto: .+·/.test(f[1] || ''), `Pueblo «${n}»: el pie debe llevar «Foto: autor · licencia»`);
    comprobar(!fotosUsadas.has(f[0]), `Pueblo «${n}»: ${f[0]} ya es de otra ficha`);
    fotosUsadas.add(f[0]);
  }
  for (const f of p.fotos || [])
    comprobar(/^galeria\//.test(f[0]), `Pueblo «${n}»: ${f[0]} tiene que ir en galeria/`);
}
if (existe('galeria'))
  for (const f of fs.readdirSync(path.join(RAIZ, 'galeria')))
    comprobar(fotosUsadas.has('galeria/' + f), `galeria/${f} no la usa ningún pueblo`);
for (const n in D.ALFOZ)
  comprobar(municipios.has(n) && idsZona.has(D.ALFOZ[n]), `ALFOZ: «${n}» mal enlazado`);

// --- Carreteras ---------------------------------------------------------------
D.ESCUDOS.forEach(([n]) => comprobar(D.INFO_VIAS[n], `Escudo «${n}» sin ficha en INFO_VIAS`));
D.AVENIDAS.forEach(([n]) => n && comprobar(D.INFO_AVENIDAS[n], `Avenida «${n}» sin ficha en INFO_AVENIDAS`));

// --- Palabras charras -----------------------------------------------------------
const idsPalabra = D.PALABRAS_CHARRAS.map(w => w.id);
comprobar(idsPalabra.length == new Set(idsPalabra).size, 'Palabras charras: hay ids repetidos');
for (const clave in D.FUENTES_PALABRAS) {
  const [nombre, url] = D.FUENTES_PALABRAS[clave];
  comprobar(nombre && /^https:\/\//.test(url), `FUENTES_PALABRAS: «${clave}» sin nombre o sin enlace`);
}
D.PALABRAS_CHARRAS.forEach(w => {
  comprobar(/^[a-z0-9]+$/.test(w.id || ''), `Palabra «${w.p}»: id no válido`);
  comprobar(w.p && w.s && w.e, `Palabra ${w.id}: le falta la palabra, el significado o el ejemplo`);
  comprobar(D.FUENTES_PALABRAS[w.f], `Palabra ${w.id}: sin fuente (o la fuente «${w.f}» no existe)`);
  (w.z || []).forEach(z => comprobar(idsZona.has(z), `Palabra ${w.id}: «${z}» no es una zona`));
});

// --- Salamanca en el tiempo ------------------------------------------------------
const esFuente = f => Array.isArray(f) && f[0] && /^https?:\/\//.test(f[1]);
D.ETAPAS.forEach(([anio, nombre, texto, hitos, fuentes], i) => {
  comprobar(
    anio && nombre && texto && Array.isArray(hitos),
    `Etapa ${i}: le falta año, nombre, texto o hitos`
  );
  fuentes.forEach(f => comprobar(esFuente(f), `Etapa «${nombre}»: fuente mal escrita`));
});
for (const id in D.EPOCA_ZONA) {
  const [etapa, motivo, fuente] = D.EPOCA_ZONA[id];
  comprobar(idsZona.has(id) && id != 'resto', `EPOCA_ZONA: «${id}» no es una zona del mapa`);
  comprobar(
    Number.isInteger(etapa) && etapa >= 0 && etapa < D.ETAPAS.length,
    `EPOCA_ZONA ${id}: etapa ${etapa} no existe`
  );
  comprobar(motivo, `EPOCA_ZONA ${id}: falta el porqué`);
  // Sin fuente propia, el dato sale de su ficha (curiosidades) o de la muralla y el castro
  if (fuente !== undefined) comprobar(esFuente(fuente), `EPOCA_ZONA ${id}: fuente mal escrita`);
  else
    comprobar(
      (D.CURIOSIDADES[id] || []).length || /cerca nueva|castro|Puente Romano|Catedrales/.test(motivo),
      `EPOCA_ZONA ${id}: sin fuente propia ni curiosidades en su ficha`
    );
}
{
  const M = D.MURALLA,
    enCasco = ([la, lo]) => la > 40.95 && la < 40.98 && lo > -5.68 && lo < -5.65;
  comprobar(M.anillo.length > 10 && M.anillo.every(enCasco), 'MURALLA: el anillo se sale del casco');
  M.puertas.forEach(p =>
    comprobar(p[0] && enCasco([p[1], p[2]]), `MURALLA: puerta «${p[0]}» fuera del casco`)
  );
  comprobar(
    M.levantada < M.derribada && M.derribada < D.ETAPAS.length,
    'MURALLA: etapas de levantada y derribada'
  );
}

// --- index.html y sw.js -------------------------------------------------------
const html = leer('index.html');
// En el repositorio, cada ?v= va vacío (lo rellena version.js al publicar)
const enlazados = [...html.matchAll(/(?:src|href)="([^"#:]+?)(\?v=([0-9a-f]*))?"/g)];
enlazados.forEach(m => comprobar(existe(m[1]), `index.html enlaza ${m[1]}, que no existe`));
// La frase de arriba cuenta lo mismo que el marcador: barrios, pueblos y el resto de la provincia
const barrios = D.ZONAS.filter(z => z[3] < 5).length,
  pueblosMapa = D.ZONAS.filter(z => z[3] == 5).length;
comprobar(
  html.includes(`class="sub">${barrios} barrios, ${pueblosMapa} pueblos y el resto de la provincia.`),
  `index.html: la frase de arriba debe decir «${barrios} barrios, ${pueblosMapa} pueblos y el resto de la provincia»`
);
// Las huellas (?v=), la versión y la lista de sw.js se ponen al publicar (herramientas/version.js): en el
// repositorio van sin sellar, para que dos cambios a la vez no choquen en las mismas líneas
const { sellar, SIN_SELLAR } = require('./version');
for (const [f, sinSellar] of Object.entries(SIN_SELLAR))
  comprobar(
    sinSellar(leer(f)),
    `${f} está sellado (huellas ?v=, versión o lista de sw.js): en el repositorio va sin sellar. ` +
      'Deshazlo con git checkout origin/main -- ' +
      f +
      ' y vuelve a hacer tus cambios (version.js sella solo copias, ver docs/notas/publicar.md)'
  );
// Lo demás se mira sobre la web como se publica, sellada en memoria
const RECUERDA_VERSION = ': revisa herramientas/version.js';
let sellado = null;
try {
  sellado = sellar(RAIZ);
} catch (e) {
  mal('No se puede sellar la web para publicarla: ' + e.message);
}
const htmlSellado = sellado ? sellado.archivos['index.html'] : html,
  sw = sellado ? sellado.archivos['sw.js'] : leer('sw.js');
const huella = f =>
  require('crypto')
    .createHash('sha256')
    .update(fs.readFileSync(path.join(RAIZ, f)))
    .digest('hex')
    .slice(0, 10);
const enlazadosSellados = [...htmlSellado.matchAll(/(?:src|href)="([^"#:]+?)(\?v=([0-9a-f]+))?"/g)];
enlazadosSellados
  .filter(m => m[3])
  .forEach(m =>
    comprobar(sw.includes("'" + m[1] + '?v=' + m[3] + "'"), `sw.js no guarda ${m[1]} para usar sin conexión`)
  );
// Y al revés: lo que guarda sw.js tiene que existir (si falta uno solo, el service worker no se
// instala y la web se queda sin modo sin conexión, sin ningún error a la vista), y tiene que guardar
// todo lo de img/ e icons/, las fotos de las fichas y los iconos del manifest
const listaSw = (sw.match(/\/\/ <archivos>([\s\S]*?)\/\/ <\/archivos>/) || [null, ''])[1],
  enSw = new Set([...listaSw.matchAll(/'([^']+)'/g)].map(m => m[1]));
comprobar(enSw.size > 0, 'sw.js no tiene lista de archivos' + RECUERDA_VERSION);
enSw.forEach(a => {
  const f = a.split('?')[0];
  comprobar(f == './' || existe(f), `sw.js guarda ${f}, que no existe` + RECUERDA_VERSION);
});
for (const f of fs.readdirSync(path.join(RAIZ, 'icons')).filter(f => !f.startsWith('.')))
  comprobar(enSw.has('icons/' + f), `sw.js no guarda icons/${f}` + RECUERDA_VERSION);
// Las fotos, con la huella de su contenido (sw.js las busca sin mirar el ?v=)
for (const f of fs.readdirSync(path.join(RAIZ, 'img')).filter(f => !f.startsWith('.')))
  comprobar(
    enSw.has('img/' + f + '?v=' + huella('img/' + f)),
    `sw.js no guarda img/${f} como está ahora` + RECUERDA_VERSION
  );
const enSwSinHuella = new Set([...enSw].map(a => a.split('?')[0]));
const usadasEnDatos = [
  ...Object.entries(D.FOTOS).map(([id, [ruta]]) => [ruta, 'la foto de ' + id]),
  ...JSON.parse(leer('manifest.webmanifest')).icons.map(i => [i.src, 'el manifest'])
];
usadasEnDatos.forEach(([ruta, quien]) => {
  if (/^(https?:|data:)/.test(ruta)) return;
  comprobar(existe(ruta), `${quien} usa ${ruta}, que no existe`);
  comprobar(enSwSinHuella.has(ruta), `sw.js no guarda ${ruta} (${quien}) para usar sin conexión`);
});

// Versión visible: la de package.json, con formato 1.4.0, copiada en index.html por version.js
const versionPaquete = JSON.parse(leer('package.json')).version;
comprobar(
  /^\d+\.\d+\.\d+$/.test(versionPaquete),
  `package.json: la versión ${versionPaquete} no tiene formato 1.4.0`
);
comprobar(
  htmlSellado.includes('<meta name="version" content="' + versionPaquete + '">'),
  'index.html no tiene dónde poner la versión de package.json' + RECUERDA_VERSION
);

// Novedades: una entrada por versión, de la más nueva a la más vieja; la primera es la de package.json. Las
// últimas diez van en novedades.json y las demás, siguiendo, en novedades-anteriores.json (version.js)
{
  let novedades = [];
  try {
    const recientes = JSON.parse(leer('novedades.json'));
    comprobar(
      recientes.length <= 10,
      'novedades.json tiene más de diez versiones: ejecuta node herramientas/novedades.js'
    );
    novedades = [...recientes, ...JSON.parse(leer('novedades-anteriores.json'))];
  } catch (e) {
    mal('novedades.json o novedades-anteriores.json no se pueden leer: ' + e.message);
  }
  const num = v => v.split('.').map(Number),
    mayor = (a, b) => {
      const [x, y] = [num(a), num(b)];
      return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    };
  comprobar(
    novedades.length && novedades[0].version == versionPaquete,
    `novedades.json: falta la entrada de la ${versionPaquete}`
  );
  novedades.forEach((n, i) => {
    comprobar(/^\d+\.\d+\.\d+$/.test(n.version), `novedades.json: versión «${n.version}» mal escrita`);
    comprobar(
      /^\d{4}-\d\d-\d\d$/.test(n.fecha),
      `novedades.json ${n.version}: fecha «${n.fecha}» (AAAA-MM-DD)`
    );
    comprobar(
      n.titulo &&
        n.tecnico &&
        Array.isArray(n.usuario) &&
        n.usuario.length &&
        n.usuario.every(t => t && typeof t == 'string'),
      `novedades.json ${n.version}: falta título, técnico o los puntos para el usuario (una lista de frases)`
    );
    if (i)
      comprobar(
        mayor(novedades[i - 1].version, n.version) > 0,
        `novedades.json: ${n.version} fuera de orden`
      );
  });
}

// Tarjetas de las zonas (herramientas/tarjetas.js): página e imagen por zona, al día con los datos
{
  const medidasJpg = b => {
    // Busca el marcador SOF del JPG, donde van el alto y el ancho
    for (let i = 2; i < b.length - 9;) {
      if (b[i] != 0xff) return null;
      const m = b[i + 1],
        largo = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + largo;
    }
    return null;
  };
  const esc = s =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  D.ZONAS.forEach(([id, n, , , , , c]) => {
    const pag = 'z/' + id + '.html',
      img = 'z/' + id + '.jpg',
      regenerar = ': node herramientas/tarjetas.js zonas';
    if (!existe(pag) || !existe(img)) return mal(`Falta la tarjeta de ${id} (${pag} o ${img})` + regenerar);
    const h = leer(pag);
    comprobar(
      h.includes('og:title" content="' + esc(n) + ' · '),
      `${pag}: el nombre no coincide con los datos` + regenerar
    );
    comprobar(
      h.includes('og:description" content="' + esc(c || '') + '"'),
      `${pag}: la frase no coincide` + regenerar
    );
    comprobar(h.includes("location.replace('../#" + id + "'"), `${pag}: no lleva a la ficha #${id}`);
    const m = medidasJpg(fs.readFileSync(path.join(RAIZ, img)));
    comprobar(m && m[0] == 1200 && m[1] == 630, `${img} debería medir 1200×630`);
  });
  const sobran = fs.existsSync(path.join(RAIZ, 'z'))
    ? fs
        .readdirSync(path.join(RAIZ, 'z'))
        .filter(f => !D.ZONAS.some(z => f == z[0] + '.html' || f == z[0] + '.jpg'))
    : [];
  comprobar(!sobran.length, 'z/ tiene archivos de zonas que ya no existen: ' + sobran.join(', '));
}

// Tarjeta Open Graph: la imagen tiene que estar en el repositorio y medir 1200×630
const imagenOg = (html.match(/property="og:image" content="https:\/\/[^/]+\/mapa-charro\/([^"]+)"/) || [])[1];
comprobar(imagenOg, 'index.html no tiene og:image de la web pública');
if (imagenOg) {
  comprobar(
    existe(imagenOg),
    `og:image apunta a ${imagenOg}, que no existe: node herramientas/tarjetas.js general`
  );
  if (existe(imagenOg)) {
    const png = fs.readFileSync(path.join(RAIZ, imagenOg));
    comprobar(
      png.readUInt32BE(16) == 1200 && png.readUInt32BE(20) == 630,
      `${imagenOg} debería medir 1200×630 para la tarjeta al compartir`
    );
  }
}

for (const f of fs.readdirSync(path.join(RAIZ, 'js')).filter(f => f.endsWith('.js')))
  comprobar(html.includes('js/' + f + '?'), `js/${f} no está enlazado en index.html`);
// Los datos del 3D (datos-3d/), con la huella de su contenido al sellar: sw.js sirve siempre la copia guardada
const sellado3d = sellado ? sellado.archivos['js/mapa-3d.js'] : leer('js/mapa-3d.js');
for (const [, f, v] of sellado3d.matchAll(/'(datos-3d\/[^'?]+)(?:\?v=([0-9a-f]+))?'/g))
  comprobar(v == huella(f), `js/mapa-3d.js: ${f} ha cambiado y su ?v= no` + RECUERDA_VERSION);
// Los datos son módulos: los importa js/datos-globales.js, cada uno con la huella de su contenido al sellar
const puente = sellado ? sellado.archivos['js/datos-globales.js'] : leer('js/datos-globales.js');
for (const f of fs.readdirSync(path.join(RAIZ, 'js/datos')).filter(f => f.endsWith('.js')))
  comprobar(
    puente.includes("'./datos/" + f + '?v=' + huella('js/datos/' + f) + "'"),
    `js/datos/${f} no está importado en js/datos-globales.js con la huella de ahora` + RECUERDA_VERSION
  );
for (const f of fs.readdirSync(path.join(RAIZ, 'js/datos')).filter(f => f.endsWith('.js')))
  comprobar(
    leer('js/datos/' + f)
      .split('\n')
      .every(l => !/^(const|let|var|function) /.test(l)),
    `js/datos/${f}: lo de arriba del todo va con export const (es un módulo)`
  );

// --- Cultura y tradiciones -------------------------------------------------------------------------
{
  const vistos = new Set(),
    categorias = new Set(D.CATEGORIAS_CULTURA.map(c => c[0])),
    municipios = new Set(D.PROVINCIA.m.map(m => m.n)),
    hoy = new Date().toISOString().slice(0, 10),
    LICENCIAS = /^(CC0|CC BY(-SA)? [1-4]\.0|Dominio público)$/;
  D.CULTURA.forEach(c => {
    const que = `Cultura «${c.id}»`;
    comprobar(/^[a-z0-9-]+$/.test(c.id || '') && !vistos.has(c.id), `${que}: id vacío, raro o repetido`);
    vistos.add(c.id);
    for (const campo of ['n', 'resumen'])
      comprobar(typeof c[campo] == 'string' && c[campo].trim(), `${que}: falta «${campo}»`);
    comprobar(categorias.has(c.cat), `${que}: la categoría «${c.cat}» no existe`);
    // Dónde: algún municipio, pedanía o comarca, y que existan de verdad (nada de sitios inventados)
    comprobar(
      (c.municipios || []).length + (c.pedanias || []).length + (c.comarcas || []).length > 0,
      `${que}: no dice dónde (municipios, pedanías o comarcas)`
    );
    (c.municipios || []).forEach(n =>
      comprobar(municipios.has(n), `${que}: el municipio «${n}» no está en PROVINCIA`)
    );
    (c.pedanias || []).forEach(([n, p]) =>
      comprobar(
        (D.PROVINCIA.m.find(m => m.n == n) || { ped: [] }).ped.includes(p),
        `${que}: «${p}» no es una pedanía de «${n}»`
      )
    );
    (c.comarcas || []).forEach(n =>
      comprobar(D.PROVINCIA.com.includes(n), `${que}: la comarca «${n}» no existe`)
    );
    comprobar(
      c.cuando === undefined || (typeof c.cuando == 'string' && c.cuando.trim()),
      `${que}: «cuando» vacío`
    );
    // Fechas de la agenda: solo con «cuando», y con días que existan ('MM-DD') o días desde la Pascua
    if (c.fechas !== undefined) {
      comprobar(c.cuando, `${que}: tiene «fechas» pero no «cuando»`);
      const fechaValida = f => {
        if (/^P[+-]\d{1,3}$/.test(f)) return true;
        const m = /^(\d\d)-(\d\d)$/.exec(f || '');
        return !!m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= new Date(2024, +m[1], 0).getDate();
      };
      comprobar(Array.isArray(c.fechas) && c.fechas.length, `${que}: «fechas» vacío`);
      (c.fechas || []).forEach((t, i) => {
        const [de, a, nota] = Array.isArray(t) ? t : [];
        comprobar(fechaValida(de), `${que}: la fecha ${i + 1} no es 'MM-DD' ni 'P+N'`);
        comprobar(!a || fechaValida(a), `${que}: el final de la fecha ${i + 1} no es 'MM-DD' ni 'P+N'`);
        comprobar(
          !a || (a[0] == 'P') == (de[0] == 'P'),
          `${que}: la fecha ${i + 1} mezcla Pascua y día fijo`
        );
        comprobar(
          !a || de[0] != 'P' || +a.slice(1) >= +de.slice(1),
          `${que}: la fecha ${i + 1} acaba antes de empezar`
        );
        comprobar(nota === undefined || (typeof nota == 'string' && nota.length < 80), `${que}: nota rara`);
      });
    }
    // Textos con su tipo: documentado, tradición o divulgativo
    comprobar(Array.isArray(c.textos) && c.textos.length, `${que}: sin textos`);
    (c.textos || []).forEach(([tipo, texto], i) => {
      comprobar(
        D.TIPOS_TEXTO_CULTURA[tipo],
        `${que}: el texto ${i + 1} tiene un tipo desconocido («${tipo}»)`
      );
      comprobar(typeof texto == 'string' && texto.length > 20, `${que}: el texto ${i + 1} está vacío`);
    });
    comprobar(
      (c.textos || []).some(([tipo]) => tipo == 'hecho'),
      `${que}: necesita al menos un dato documentado`
    );
    // Relacionados: que existan
    const rel = c.relacionados || {};
    (rel.zonas || []).forEach(id => comprobar(idsZona.has(id), `${que}: la zona «${id}» no existe`));
    (rel.monumentos || []).forEach(id =>
      comprobar(
        D.MONUMENTOS.some(m => m.id == id),
        `${que}: el monumento «${id}» no existe`
      )
    );
    (rel.cultura || []).forEach(id =>
      comprobar(
        D.CULTURA.some(o => o.id == id && o != c),
        `${que}: el elemento cultural «${id}» no existe`
      )
    );
    // Fuentes: al menos una, con enlace https
    comprobar(Array.isArray(c.fuentes) && c.fuentes.length, `${que}: sin fuentes`);
    (c.fuentes || []).forEach(([medio, url]) =>
      comprobar(medio && /^https:\/\/[^\s]+$/.test(url || ''), `${que}: fuente mal escrita («${medio}»)`)
    );
    comprobar(
      /^\d{4}-\d\d-\d\d$/.test(c.revisado || '') && c.revisado <= hoy,
      `${que}: «revisado» tiene que ser una fecha (AAAA-MM-DD) que no sea futura`
    );
    // Foto: archivo, autor, licencia y página en Wikimedia Commons
    if (c.foto) {
      const f = c.foto;
      comprobar(fs.existsSync(path.join(RAIZ, f.src || '')), `${que}: no existe la foto ${f.src}`);
      comprobar(f.pie && f.autor, `${que}: la foto necesita pie y autor`);
      comprobar(
        LICENCIAS.test(f.licencia || ''),
        `${que}: licencia de la foto desconocida («${f.licencia}»)`
      );
      comprobar(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(f.url || ''),
        `${que}: la foto necesita el enlace a su página en Commons`
      );
    }
    // Grabación: archivo en audio/, título, detalle, autor, licencia libre y página en Wikimedia Commons
    if (c.audio) {
      const a = c.audio;
      comprobar(
        /^audio\/[a-z0-9-]+\.mp3$/.test(a.src || '') && fs.existsSync(path.join(RAIZ, a.src)),
        `${que}: no existe la grabación ${a.src}`
      );
      comprobar(a.titulo && a.detalle && a.autor, `${que}: la grabación necesita título, detalle y autor`);
      comprobar(
        LICENCIAS.test(a.licencia || ''),
        `${que}: licencia de la grabación desconocida («${a.licencia}»)`
      );
      comprobar(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(a.url || ''),
        `${que}: la grabación necesita el enlace a su página en Commons`
      );
    }
  });
  // Categorías: solo las que tienen contenido
  D.CATEGORIAS_CULTURA.forEach(([k, n]) =>
    comprobar(
      D.CULTURA.some(c => c.cat == k),
      `Cultura: la categoría «${n}» no tiene ningún elemento`
    )
  );
}

// --- La hora dorada: fachadas y su orientación (generada con herramientas/fachadas.js) -------------
{
  const vistos = new Set();
  comprobar(Array.isArray(D.FACHADAS) && D.FACHADAS.length, 'FACHADAS está vacío');
  D.FACHADAS.forEach(f => {
    const que = `Fachada «${f.id}»`;
    comprobar(/^[a-z0-9-]{1,60}$/.test(f.id || '') && !vistos.has(f.id), `${que}: id vacío, raro o repetido`);
    vistos.add(f.id);
    for (const campo of ['n', 'sitio'])
      comprobar(typeof f[campo] == 'string' && f[campo].trim(), `${que}: falta «${campo}»`);
    comprobar(idsMonumento.has(f.monumento), `${que}: el monumento «${f.monumento}» no existe`);
    comprobar(
      /^(way|relation)\/\d+$/.test(f.edificio || ''),
      `${que}: «edificio» tiene que ser way/N o relation/N`
    );
    comprobar(/^node\/\d+$/.test(f.delante || ''), `${que}: «delante» tiene que ser node/N`);
    comprobar(['fuera', 'dentro'].includes(f.hacia), `${que}: «hacia» tiene que ser 'fuera' o 'dentro'`);
    comprobar(
      Array.isArray(f.fuente) && f.fuente.length && f.fuente.every(enlaceValido),
      `${que}: sin fuente`
    );
    const o = D.ORIENTACION_FACHADAS[f.id];
    comprobar(
      o && o[0] >= 0 && o[0] < 360 && o[1] == [f.edificio, f.delante, f.hacia].join(' '),
      `${que}: falta su orientación o ha cambiado; ejecuta: node herramientas/fachadas.js`
    );
  });
  for (const id in D.ORIENTACION_FACHADAS)
    comprobar(
      vistos.has(id),
      `ORIENTACION_FACHADAS: «${id}» ya no está en FACHADAS; ejecuta: node herramientas/fachadas.js`
    );
}

// --- Salamanca desaparecida ------------------------------------------------------------------------
{
  const vistos = new Set(),
    hoy = new Date().toISOString().slice(0, 10),
    etapaValida = e => Number.isInteger(e) && e >= 0 && e < D.ETAPAS.length;
  comprobar(Array.isArray(D.DESAPARECIDOS) && D.DESAPARECIDOS.length, 'DESAPARECIDOS está vacío');
  D.DESAPARECIDOS.forEach(d => {
    const que = `Desaparecido «${d.id}»`;
    comprobar(/^[a-z0-9-]{1,60}$/.test(d.id || '') && !vistos.has(d.id), `${que}: id vacío, raro o repetido`);
    vistos.add(d.id);
    for (const campo of ['n', 'donde'])
      comprobar(typeof d[campo] == 'string' && d[campo].trim(), `${que}: falta «${campo}»`);
    comprobar(
      d.tipo in { iglesia: 1, universidad: 1, torre: 1, palacio: 1, plaza: 1 },
      `${que}: tipo de pictograma raro`
    );
    comprobar(
      d.la > 40.9 && d.la < 41.05 && d.lo > -5.75 && d.lo < -5.6,
      `${que}: coordenadas fuera de la capital`
    );
    for (const campo of ['levantado', 'perdido'])
      comprobar(
        Array.isArray(d[campo]) && typeof d[campo][0] == 'string' && d[campo][0] && etapaValida(d[campo][1]),
        `${que}: «${campo}» tiene que ser [texto, etapa]`
      );
    comprobar(
      d.levantado && d.perdido && d.levantado[1] <= d.perdido[1],
      `${que}: se pierde antes de levantarse`
    );
    comprobar(
      Array.isArray(d.textos) && d.textos.some(([tipo]) => tipo == 'hecho'),
      `${que}: necesita al menos un dato documentado`
    );
    (d.textos || []).forEach(([tipo, texto], i) =>
      comprobar(
        D.TIPOS_TEXTO_CULTURA[tipo] && typeof texto == 'string' && texto.length > 20,
        `${que}: el texto ${i + 1} está vacío o tiene un tipo desconocido`
      )
    );
    comprobar(
      Array.isArray(d.fuentes) && d.fuentes.length && d.fuentes.every(enlaceValido),
      `${que}: sin fuentes o con una mal escrita`
    );
    comprobar(
      /^\d{4}-\d\d-\d\d$/.test(d.revisado || '') && d.revisado <= hoy,
      `${que}: «revisado» tiene que ser una fecha (AAAA-MM-DD) que no sea futura`
    );
  });
}

// --- Salamanca de noche ---------------------------------------------------------------------------
{
  const vistos = new Set(),
    hoy = new Date().toISOString().slice(0, 10);
  comprobar(Array.isArray(D.LEYENDAS_NOCHE) && D.LEYENDAS_NOCHE.length, 'LEYENDAS_NOCHE está vacío');
  D.LEYENDAS_NOCHE.forEach(l => {
    const que = `Leyenda de noche «${l.id}»`;
    comprobar(/^[a-z0-9-]{1,60}$/.test(l.id || '') && !vistos.has(l.id), `${que}: id vacío, raro o repetido`);
    vistos.add(l.id);
    for (const campo of ['n', 'icono', 'donde'])
      comprobar(typeof l[campo] == 'string' && l[campo].trim(), `${que}: falta «${campo}»`);
    if (l.monumento) {
      comprobar(idsMonumento.has(l.monumento), `${que}: el monumento «${l.monumento}» no existe`);
      comprobar(l.la == null && l.lo == null, `${que}: con monumento, el punto es el suyo (sin la ni lo)`);
    } else
      comprobar(
        l.la > 40.9 && l.la < 41.05 && l.lo > -5.75 && l.lo < -5.6,
        `${que}: sin monumento necesita un punto (la, lo) dentro de la capital`
      );
    comprobar(Array.isArray(l.textos) && l.textos.length, `${que}: sin textos`);
    (l.textos || []).forEach(([tipo, texto], i) =>
      comprobar(
        D.TIPOS_TEXTO_CULTURA[tipo] && typeof texto == 'string' && texto.length > 20,
        `${que}: el texto ${i + 1} está vacío o tiene un tipo desconocido`
      )
    );
    comprobar(
      Array.isArray(l.fuentes) && l.fuentes.length && l.fuentes.every(enlaceValido),
      `${que}: sin fuentes o con una mal escrita`
    );
    comprobar(
      /^\d{4}-\d\d-\d\d$/.test(l.revisado || '') && l.revisado <= hoy,
      `${que}: «revisado» tiene que ser una fecha (AAAA-MM-DD) que no sea futura`
    );
  });
}

// --- Detalles escondidos ---------------------------------------------------------------------------
{
  const vistos = new Set(),
    hoy = new Date().toISOString().slice(0, 10),
    LICENCIAS = /^(CC0|CC BY(-SA)? [1-4]\.0( ES)?|Dominio público)$/;
  comprobar(Array.isArray(D.DETALLES) && D.DETALLES.length, 'DETALLES está vacío');
  D.DETALLES.forEach(d => {
    const que = `Detalle «${d.id}»`;
    comprobar(/^[a-z0-9-]{1,60}$/.test(d.id || '') && !vistos.has(d.id), `${que}: id vacío, raro o repetido`);
    vistos.add(d.id);
    for (const campo of ['n', 'icono', 'pista'])
      comprobar(typeof d[campo] == 'string' && d[campo].trim(), `${que}: falta «${campo}»`);
    comprobar(idsMonumento.has(d.monumento), `${que}: el monumento «${d.monumento}» no existe`);
    comprobar(Array.isArray(d.textos) && d.textos.length, `${que}: sin textos`);
    (d.textos || []).forEach(([tipo, texto], i) =>
      comprobar(
        D.TIPOS_TEXTO_CULTURA[tipo] && typeof texto == 'string' && texto.length > 20,
        `${que}: el texto ${i + 1} está vacío o tiene un tipo desconocido`
      )
    );
    comprobar(
      (d.textos || []).some(([tipo]) => tipo == 'hecho'),
      `${que}: necesita al menos un dato documentado`
    );
    comprobar(Array.isArray(d.fuentes) && d.fuentes.length, `${que}: sin fuentes`);
    (d.fuentes || []).forEach(([medio, url]) =>
      comprobar(medio && /^https:\/\/[^\s]+$/.test(url || ''), `${que}: fuente mal escrita («${medio}»)`)
    );
    comprobar(
      /^\d{4}-\d\d-\d\d$/.test(d.revisado || '') && d.revisado <= hoy,
      `${que}: «revisado» tiene que ser una fecha (AAAA-MM-DD) que no sea futura`
    );
    if (d.foto) {
      const f = d.foto;
      comprobar(
        /^img\/detalle-[a-z0-9-]+\.jpg$/.test(f.src || '') && existe(f.src),
        `${que}: no existe la foto ${f.src}`
      );
      comprobar(f.pie && f.autor, `${que}: la foto necesita pie y autor`);
      comprobar(
        LICENCIAS.test(f.licencia || ''),
        `${que}: licencia de la foto desconocida («${f.licencia}»)`
      );
      comprobar(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(f.url || ''),
        `${que}: la foto necesita el enlace a su página en Commons`
      );
    }
  });
}

// --- Días especiales (fiestas.js) -------------------------------------------------------------------
{
  // Las animaciones están en la lógica (ANIMACIONES_FIESTA de js/fiestas.js): se leen sus nombres
  const bloque = /const ANIMACIONES_FIESTA = \{([\s\S]*?)\n\};/.exec(leer('js/fiestas.js')),
    animaciones = new Set(bloque ? [...bloque[1].matchAll(/^ {2}([a-z]+):/gm)].map(m => m[1]) : []),
    fecha = /^(\d{2}-\d{2}|P[+-]\d+)$/,
    vistos = new Set();
  comprobar(animaciones.size, 'js/fiestas.js: no se encuentra ANIMACIONES_FIESTA');
  D.DIAS_ESPECIALES.forEach(f => {
    const que = `Día especial «${f.id}»`;
    comprobar(/^[a-z0-9-]+$/.test(f.id || '') && !vistos.has(f.id), `${que}: id vacío, raro o repetido`);
    vistos.add(f.id);
    for (const campo of ['n', 'icono', 'texto'])
      comprobar(typeof f[campo] == 'string' && f[campo].trim(), `${que}: falta «${campo}»`);
    comprobar(fecha.test(f.desde || ''), `${que}: «desde» tiene que ser MM-DD o P+N`);
    comprobar(!f.hasta || fecha.test(f.hasta), `${que}: «hasta» tiene que ser MM-DD o P+N`);
    comprobar(animaciones.has(f.anim), `${que}: la animación «${f.anim}» no existe`);
    comprobar(
      !f.cultura || D.CULTURA.some(c => c.id == f.cultura),
      `${que}: «${f.cultura}» no está en CULTURA`
    );
    (f.fuentes || []).forEach(([medio, url]) =>
      comprobar(medio && /^https:\/\//.test(url || ''), `${que}: fuente sin medio o sin https`)
    );
  });
  comprobar(D.ESTACIONES.length == 4, 'ESTACIONES: tienen que ser cuatro');
  D.ESTACIONES.forEach(([id, n, anim, icono]) => {
    comprobar(id && n && icono && !vistos.has(id), `Estación «${id}»: incompleta o con id repetido`);
    vistos.add(id);
    comprobar(animaciones.has(anim), `Estación «${id}»: la animación «${anim}» no existe`);
  });
}

// --- Salamanca en el tiempo: lo relacionado con cada etapa ----------------------------------------
comprobar(
  D.RELACIONES_ETAPA.length == D.ETAPAS.length && D.RANGOS_ETAPA.length == D.ETAPAS.length,
  'RELACIONES_ETAPA y RANGOS_ETAPA tienen que tener una entrada por etapa'
);
D.RANGOS_ETAPA.forEach(([a, b], i) =>
  comprobar(
    a <= b && (i == 0 || a == D.RANGOS_ETAPA[i - 1][1] + 1),
    `RANGOS_ETAPA: la etapa ${i + 1} no sigue a la anterior sin huecos`
  )
);
// Claves fijas: una por etapa, sin repetir, y las siete de antes (0 a 6) en su orden de siempre
comprobar(
  D.CLAVES_ETAPA.length == D.ETAPAS.length &&
    new Set(D.CLAVES_ETAPA).size == D.ETAPAS.length &&
    D.CLAVES_ETAPA.every(c => Number.isInteger(c) && c >= 0 && c < D.ETAPAS.length) &&
    D.CLAVES_ETAPA.filter(c => c < 7).every((c, k) => c == k),
  'CLAVES_ETAPA: una clave distinta por etapa, de 0 a ' +
    (D.ETAPAS.length - 1) +
    ', con las siete primeras en orden'
);
// Año a año: en orden, cada uno dentro de alguna etapa, con fuente (o la ficha de su lugar) y lugar que existe
{
  const idsDesaparecido = new Set(D.DESAPARECIDOS.map(d => d.id)),
    lugarExiste = l => {
      const [tipo, id] = l.split(':');
      return { m: idsMonumento, z: idsZona, d: idsDesaparecido }[tipo]?.has(id) && id != 'resto';
    };
  D.HITOS_TIEMPO.forEach(([cuando, anio, texto, fuente, lugar], k) => {
    const que = `Hito ${k + 1} (${cuando})`;
    comprobar(cuando && texto && Number.isInteger(anio), `${que}: le falta cuándo, año o texto`);
    comprobar(
      D.RANGOS_ETAPA.some(([a, b]) => anio >= a && anio <= b),
      `${que}: el año ${anio} no cae en ninguna etapa`
    );
    comprobar(k == 0 || anio >= D.HITOS_TIEMPO[k - 1][1], `${que}: no va en orden de año`);
    if (lugar !== undefined) comprobar(lugarExiste(lugar), `${que}: el lugar «${lugar}» no existe`);
    if (fuente === null) comprobar(lugar, `${que}: sin fuente tiene que llevar el lugar cuya ficha la da`);
    else comprobar(esFuente(fuente), `${que}: fuente mal escrita`);
  });
}
D.RELACIONES_ETAPA.forEach((r, i) => {
  r.monumentos.forEach(id =>
    comprobar(idsMonumento.has(id), `RELACIONES_ETAPA ${i + 1}: el monumento «${id}» no existe`)
  );
  r.cultura.forEach(id =>
    comprobar(
      D.CULTURA.some(c => c.id == id),
      `RELACIONES_ETAPA ${i + 1}: «${id}» no está en CULTURA`
    )
  );
});

// --- sitemap.xml y tipografías propias ---------------------------------------------
{
  const mapa = fs.readFileSync(path.join(RAIZ, 'sitemap.xml'), 'utf8'),
    urls = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  comprobar(mapa.startsWith('<?xml') && mapa.includes('</urlset>'), 'sitemap.xml no está bien formado');
  urls.forEach(u => {
    comprobar(u.startsWith(WEB_PUBLICA), `sitemap.xml: ${u} no es de la web`);
    const archivo = u.slice(WEB_PUBLICA.length) || 'index.html';
    comprobar(fs.existsSync(path.join(RAIZ, archivo)), `sitemap.xml: no existe ${archivo}`);
  });
  comprobar(urls.includes(WEB_PUBLICA), 'sitemap.xml: falta la página principal');
  comprobar(!html.includes('fonts.googleapis.com'), 'index.html pide las fuentes a Google: van en fuentes/');
  for (const f of ['alfa-slab-one.woff2', 'lora.woff2'])
    comprobar(fs.existsSync(path.join(RAIZ, 'fuentes', f)), `falta fuentes/${f}`);
}

// --- Seguridad: CSP de las páginas y huellas (SRI) de los scripts de otras webs ------------------------
{
  const huella = t => "'sha256-" + require('crypto').createHash('sha256').update(t).digest('base64') + "'";
  for (const pagina of ['index.html', 'privacidad.html']) {
    const texto = leer(pagina),
      csp = (texto.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/) || [])[1];
    comprobar(csp, `${pagina} no lleva la política de seguridad (meta Content-Security-Policy)`);
    if (!csp) continue;
    comprobar(
      texto.indexOf('Content-Security-Policy') < texto.indexOf('<script'),
      `${pagina}: la política de seguridad tiene que ir antes del primer <script>`
    );
    const scripts = (csp.match(/script-src ([^;]+)/) || [])[1] || '';
    comprobar(
      !/'unsafe-(inline|eval)'/.test(scripts),
      `${pagina}: la CSP no puede permitir 'unsafe-inline' ni 'unsafe-eval' en scripts`
    );
    for (const directiva of ["object-src 'none'", "base-uri 'self'", "form-action 'none'"])
      comprobar(csp.includes(directiva), `${pagina}: a la CSP le falta «${directiva}»`);
    // Cada <script> escrito en la página tiene que tener su huella en script-src (si se cambia, se recalcula)
    for (const m of texto.matchAll(/<script>([\s\S]*?)<\/script>/g))
      comprobar(
        scripts.includes(huella(m[1])),
        `${pagina}: un <script> de la página no tiene su huella en la CSP; pon ${huella(m[1])} en script-src`
      );
  }
  // Los scripts que se cargan de otras webs llevan huella (SRI) y su web está permitida en la CSP
  const cspApp = (html.match(/content="(default-src[^"]+)"/) || [])[1] || '';
  for (const archivo of fs.readdirSync(path.join(RAIZ, 'js')).filter(f => f.endsWith('.js'))) {
    const codigo = leer('js/' + archivo);
    comprobar(
      !/createElement\('script'\)/.test(codigo) || archivo == 'util.js',
      `js/${archivo} crea un <script> a mano: usa cargarScriptExterno (util.js), que exige la huella SRI`
    );
    for (const m of codigo.matchAll(/'(sha384-[A-Za-z0-9+/=]+)'/g))
      comprobar(m[1].length == 71, `js/${archivo}: huella SRI mal copiada (${m[1]})`);
  }
  for (const web of ['https://cdnjs.cloudflare.com', 'https://www.gstatic.com'])
    comprobar(cspApp.includes(web), `index.html: la CSP no deja cargar scripts de ${web}`);
}

// --- Tema «Piedra de Villamayor» (css/estilos.css, docs/notas/tema.md) ----------
{
  // El CSS va formateado con Prettier: se compacta (sin comentarios ni espacios de sobra) para buscar en él
  const css = leer('css/estilos.css')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/ ?([{}:;,>()]) ?/g, '$1')
      .replace(/["']/g, '"'),
    inicioReglas = css.indexOf('}html{'),
    reglas = css.slice(inicioReglas),
    oscuroSistema = css.match(
      /@media\(prefers-color-scheme:dark\)\{:root:not\(\[data-theme="light"\]\)\{([^}]*)\}\}/
    ),
    oscuroElegido = css.match(/:root\[data-theme="dark"\]\{([^}]*)\}/);
  comprobar(
    (css.match(/prefers-color-scheme:dark/g) || []).length == 1 && oscuroSistema && oscuroElegido,
    'estilos.css: el modo oscuro va en un solo par de bloques (el del sistema y el elegido con el botón)'
  );
  if (oscuroSistema && oscuroElegido)
    comprobar(
      oscuroSistema[1] == oscuroElegido[1],
      'estilos.css: los dos bloques del modo oscuro tienen que ser iguales'
    );
  const definidos = new Set([...css.matchAll(/(--[\w-]+):/g)].map(m => m[1]));
  for (const f of [
    'css/estilos.css',
    'index.html',
    ...fs
      .readdirSync(path.join(RAIZ, 'js'))
      .filter(f => f.endsWith('.js'))
      .map(f => 'js/' + f)
  ])
    for (const [, token] of leer(f)
      .matchAll(/var\((--[\w-]+)\)|color\('(--[\w-]+)'\)/g)
      .map(m => [m[0], m[1] || m[2]]))
      comprobar(definidos.has(token), `${f}: usa ${token}, que no está en estilos.css`);
  const colores = reglas.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  comprobar(
    !colores.length,
    `estilos.css: colores escritos a mano fuera de los temas (${[...new Set(colores)].join(', ')}): usa un token`
  );
  const tamanos = [...reglas.matchAll(/(?:font-size:|[^-\w]font:)[^;}]*?(?<![/\d.])(\d+(?:\.\d+)?)px/g)].map(
    m => +m[1]
  );
  comprobar(
    tamanos.every(t => t > 24),
    `estilos.css: tamaños de letra sueltos (${[...new Set(tamanos.filter(t => t <= 24))].join(', ')} px): usa --letra-*`
  );
  comprobar(!/z-index:\d/.test(reglas), 'estilos.css: z-index con número suelto: usa --capa-*');
}

// --- Resultado ----------------------------------------------------------------
avisos.forEach(a => console.log('! Aviso: ' + a));
if (errores.length) {
  console.log('✗ ' + errores.length + ' problema' + (errores.length > 1 ? 's' : '') + ' en los datos:');
  errores.forEach(e => console.log('  - ' + e));
  process.exit(1);
}
console.log(
  `✓ Datos correctos: ${ids.length} zonas, ${D.MONUMENTOS.length} monumentos, ${D.RUTAS.length} rutas a pie, ${D.PALABRAS_CHARRAS.length} palabras charras, ${D.RUTAS_PROVINCIA.length} ${D.RUTAS_PROVINCIA.length == 1 ? 'ruta' : 'rutas'} por la provincia, ` +
    `${Object.keys(D.PUEBLOS).length} pueblos con ficha, ${Object.keys(D.DONDE_COMER).length} zonas con dónde comer, ${D.CULTURA.length} de cultura y tradiciones.`
);
