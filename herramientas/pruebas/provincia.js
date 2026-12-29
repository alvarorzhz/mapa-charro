// Pruebas · Pestaña Provincia, fichas de pueblos, población y rutas en coche.
// Se pasan desde herramientas/pruebas.js (PRUEBAS_ZONA=provincia pasa solo estas).
const {
  prueba,
  igual,
  cierto,
  texto,
  fichaAbierta,
  llegaA,
  hastaQue,
  pulsarPestana,
  mapLibreFalso
} = require('./comun');

prueba('Término de Salamanca y municipios vecinos', async p => {
  cierto(
    (await p.$eval('#fondo .termino', e => e.getAttribute('d'))).length > 500,
    'se dibuja el término de Salamanca'
  );
  cierto((await p.$$('#fondo .vecino')).length >= 10, 'y los municipios vecinos');
  const rotulo = () =>
    p.$$eval('#lgf text', ts => ts.filter(t => t.style.display != 'none').map(t => t.textContent));
  // Alejado y con el rótulo del término a la vista (si cae fuera del marco del mapa, se esconde)
  await p.evaluate(() => {
    const e = etiquetasFondo.find(e => e.t.textContent == 'Término de Salamanca');
    centrarMapaEn(e.x, e.y, 400);
    ajustarVista();
  });
  cierto((await rotulo()).includes('Término de Salamanca'), 'con su nombre al alejar el mapa');
  cierto((await rotulo()).length > 3, 'y los nombres de los vecinos');
  await p.evaluate(() => {
    centrarMapaEn(209, 292, 60);
    ajustarVista();
  });
  igual(await rotulo(), [], 'de cerca no estorban');
});

prueba('Lista y provincia', async p => {
  // Dos pestañas, Capital y Provincia; la lista de zonas se abre con un botón del mapa
  igual(await p.$$eval('.seg button', a => a.map(b => b.textContent)), ['Capital', 'Provincia'], 'pestañas');
  await pulsarPestana(p, '#vlist');
  igual(await p.evaluate(() => location.hash), '#lista', 'enlace a la lista');
  cierto(await p.$eval('#vmap', b => b.classList.contains('on')), 'la lista es parte de la capital');
  igual(
    await p.$$eval('#ls .lr', a => a.length),
    await p.evaluate(() => todasLasZonas.length),
    'filas de la lista'
  );
  await pulsarPestana(p, '#ls .volver-mapa');
  cierto(await p.$eval('#ls', e => e.style.display == 'none'), 'se cierra la lista');
  await pulsarPestana(p, '#vprov');
  igual(await p.$$eval('#pm path.pmm', a => a.length), 362, 'municipios en el minimapa');
  igual(
    (await p.$$eval('#pm .pmv-e text', a => a.map(t => t.textContent))).sort(),
    ['A-50', 'A-62', 'A-66', 'CL-517', 'N-501', 'N-620', 'N-630'],
    'autovías y nacionales en el minimapa'
  );
  // Leyenda de carreteras y habitantes en la lista de comarcas (cada pueblo y el total de la comarca)
  igual(await p.$$eval('.pml span', a => a.length), 3, 'leyenda de carreteras');
  cierto(
    await p.$eval('#pcl .pg', e => getComputedStyle(e).display != 'grid'),
    'la lista de pueblos no coge el estilo de las barras del perfil'
  );
  igual(
    await p.evaluate(() =>
      vistaProvincia.comarcas.reduce(
        (s, c) => s + +c.titulo.querySelector('.habc').textContent.replace(/\D/g, ''),
        0
      )
    ),
    328779,
    'las comarcas suman la provincia'
  );
  cierto(/^[\d.]+ hab\.$/.test(await texto(p, '#pcl .pr .habm')), 'habitantes junto a cada pueblo');
  await p.fill('#pq', 'ledesma');
  await p.click('#prs .nm');
  igual(
    await texto(p, '#pm .pms-e text'),
    'Ledesma',
    'el pueblo elegido se resalta en el mapa con su nombre'
  );
  igual(await p.$$eval('#pm .pms-t', a => a.length), 1, 'y solo él');
  cierto(
    /^👥 [\d.]+ habitantes \(INE, 2025\), contando sus pedanías$/.test(await texto(p, '#psb .habitantes')),
    'habitantes con las pedanías'
  );
  await p.click('#psb .q[data-s=v]');
  cierto((await texto(p, '#pcn')).startsWith('1 de 361 pueblos'), 'pueblo marcado');
  // Los pueblos del mapa de la capital también los llevan
  await p.evaluate(() => abrirFicha('santamarta'));
  cierto(
    /^Alrededores · [\d.]+ habitantes \(INE, 2025\)$/.test(await texto(p, '#k')),
    'en los pueblos del alfoz'
  );
  igual(
    await p.evaluate(() => [conMiles(148), conMiles(1045), conMiles(328779)]),
    ['148', '1.045', '328.779'],
    'cifras con punto'
  );
  cierto(await p.$('#psb .verficha'), 'botón de ficha del pueblo');
});

prueba('Ficha de pueblo', async (p, url) => {
  await p.goto(url + '#pueblo/la-alberca');
  igual(await texto(p, '#nm'), 'La Alberca', 'abre la ficha');
  igual(
    (await texto(p, '#info .hab')).split(' ·')[0],
    (await p.evaluate(() => conMiles(HABITANTES.m[37010]))) + ' habitantes (INE, 2025)',
    'habitantes del INE'
  );
  cierto((await texto(p, '#ap')).includes('INE'), 'con su fuente');
  cierto((await p.$$('#cu p')).length >= 2, 'curiosidades');
  await p.click('.bt button[data-s=w]');
  igual(await p.evaluate(() => JSON.parse(localStorage.charro2).p), { m37010: 'w' }, 'marca el pueblo');
});

prueba('Ficha de pueblo con varias fotos: flechas, dedo, y la que no llega se quita', async (p, url) => {
  const foto = () => p.$eval('#ph', e => e.getAttribute('src'));
  await p.goto(url + '#pueblo/ledesma');
  await p.waitForSelector('#sh.o');
  const fotos = await p.evaluate(() => {
    const m = PROVINCIA.m.find(m => m.n == 'Ledesma');
    return fotosDePueblo(fichaPueblo(m), paradasDeMunicipio(m), culturaDeMunicipio(m)).map(f => f[0]);
  });
  const n = fotos.length;
  cierto(n >= 3 && new Set(fotos).size == n, 'varias fotos, sin repetir');
  igual(await foto(), fotos[0], 'empieza por la principal');
  igual(await texto(p, '#phc'), '1 / ' + n, 'con la cuenta');
  await p.click('#phs');
  igual([await foto(), await texto(p, '#phc')], [fotos[1], '2 / ' + n], 'la siguiente');
  cierto((await texto(p, '#pc')).includes('Foto: '), 'con su autor');
  await p.click('#pha');
  await p.click('#pha');
  igual(await foto(), fotos[n - 1], 'y hacia atrás da la vuelta');
  await p.evaluate(() => {
    const img = $('#ph'),
      toque = (tipo, x) => {
        const t = new Touch({ identifier: 1, target: img, clientX: x, clientY: 200 });
        img.dispatchEvent(
          new TouchEvent(tipo, { touches: tipo == 'touchend' ? [] : [t], changedTouches: [t] })
        );
      };
    toque('touchstart', 250);
    toque('touchend', 100);
  });
  igual(await foto(), fotos[0], 'al deslizar el dedo, la siguiente');
  await p.evaluate(() => pintarFotosDe([['img/no-existe.jpg', 'A. Foto: B · CC0'], FOTOS.tejares]));
  await hastaQue(
    () => p.evaluate(() => $('#phn').hidden && $('#ph').getAttribute('src') == FOTOS.tejares[0]),
    'la que no llega se quita'
  );
  await p.evaluate(() => pintarFotosDe([['img/no-existe-2.jpg', 'A. Foto: B · CC0']]));
  await hastaQue(() => p.$eval('#ph', e => e.hidden), 'y si era la única, sin foto');
  // Con una sola foto no hay flechas, tampoco al pasar a un barrio
  await p.click('#x');
  await p.evaluate(() => abrirFicha('tejares'));
  cierto(await p.$eval('#phn', e => e.hidden), 'en un barrio, sin flechas');
});

prueba('Mantener pulsado un pueblo en el minimapa enseña su vista previa', async p => {
  await pulsarPestana(p, '#vprov');
  await p.evaluate(() => transicionActual && transicionActual.finished); // durante el cambio no se toca nada
  // Ciudad Rodrigo tiene ficha: su centro en la pantalla, si cae en su término
  const punto = await p.evaluate(() => {
    const m = PROVINCIA.m.find(m => m.n == 'Ciudad Rodrigo'),
      camino = vistaProvincia.caminos.get(m);
    camino.scrollIntoView({ block: 'center' });
    const r = camino.getBoundingClientRect();
    for (let d = 0; d < 30; d += 3)
      for (const [dx, dy] of [
        [d, 0],
        [-d, 0],
        [0, d],
        [0, -d]
      ]) {
        const x = r.x + r.width / 2 + dx,
          y = r.y + r.height / 2 + dy;
        if (document.elementFromPoint(x, y) == camino) return [x, y];
      }
  });
  cierto(punto, 'Ciudad Rodrigo se ve en el minimapa');
  await p.mouse.move(punto[0], punto[1]);
  await p.mouse.down();
  await p.waitForTimeout(650);
  await p.mouse.up();
  await hastaQue(() => p.$('.vista-previa'), 'sale la vista previa');
  igual(await texto(p, '.vista-previa strong'), 'Ciudad Rodrigo', 'con su nombre');
  cierto((await texto(p, '.vista-previa small')).startsWith('Pueblo · '), 'y su comarca');
  cierto((await texto(p, '.vp-linea')).length > 20, 'y una curiosidad');
  cierto(!(await texto(p, '#psb')).includes('Ciudad Rodrigo'), 'sin elegir el pueblo en la barra');
  await p.click('.vista-previa');
  await llegaA(() => texto(p, '#nm'), 'Ciudad Rodrigo', 'tocarla abre su ficha');
});

prueba('La ficha del pueblo se abre desde su fila de la provincia', async p => {
  await pulsarPestana(p, '#vprov');
  const conFicha = await p.evaluate(() => Object.keys(PUEBLOS).length);
  await p.click('.ver-fichas');
  igual(
    await p.$$eval('#pcl .pg:not([hidden])', a => a.length),
    conFicha,
    'el botón deja en la lista solo los pueblos con ficha'
  );
  igual(await p.$$eval('#pm path.fic', a => a.length), conFicha, 'y los marca en el minimapa');
  await p.fill('#pq', 'alberca');
  await p.click('#prs .fichafila');
  igual(await texto(p, '#nm'), 'La Alberca', 'el buscador de la provincia abre la ficha');
});

prueba('Evolución de la población en la ficha del municipio', async (p, url) => {
  await p.goto(url + '#pueblo/la-alberca');
  cierto(await p.$eval('#demo', e => !e.hidden), 'sale en la ficha del pueblo');
  const datos = await p.evaluate(() => {
    const s = HABITANTES.serie['37010'],
      a = HABITANTES.anios;
    return {
      n: s.filter(n => n != null).length,
      primero: s[0],
      ultimo: s[s.length - 1],
      a0: a[0],
      a1: a[a.length - 1]
    };
  });
  igual(
    await p.$$eval('#demo .demo-tabla', t => t[0].querySelectorAll('tbody tr').length),
    datos.n,
    'una fila por año con cifra'
  );
  cierto((await p.$$('#demo svg.demo-graf')).length >= 1, 'con su gráfico');
  // La variación desde el primer año, calculada de las cifras
  const dif = datos.ultimo - datos.primero,
    esperado =
      (dif < 0 ? '−' : '+') +
      (await p.evaluate(n => conMiles(n), Math.abs(dif))) +
      ' (' +
      (dif < 0 ? '−' : '+') +
      new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(
        Math.abs((dif / datos.primero) * 100)
      ) +
      ' %)';
  igual(await texto(p, '#demo .dato b'), esperado, 'variación desde ' + datos.a0);
  cierto((await texto(p, '#demo .demo-fte')).includes('INE'), 'con su fuente');
  cierto((await texto(p, '#demo .demo-leyenda')).includes('oficial'), 'dice que las cifras son oficiales');
  // Sin cifras comparables no hay variación: una cifra no definitiva no se compara
  igual(
    await p.evaluate(() => {
      const puntos = [
        { anio: 2014, n: 10, oficial: true },
        { anio: 2024, n: 8, oficial: false }
      ];
      return variacionHabitantes(puntos, 2014, 2024);
    }),
    null,
    'no compara con una cifra no definitiva'
  );
  // Al tocar el gráfico sale el año y la cifra
  const caja = await (await p.$('#demo .demo-graf')).boundingBox();
  await p.evaluate(() => document.querySelector('#demo .demo-graf').scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(400);
  const caja2 = await (await p.$('#demo .demo-graf')).boundingBox();
  await p.mouse.move(caja2.x + caja2.width - 14, caja2.y + caja2.height / 2);
  cierto(caja && (await p.$eval('#demo .demo-guia', g => g.style.display != 'none')), 'guía al pasar');
  igual(
    await p.$eval('#demo .demo-guia-anio', t => t.textContent),
    String(datos.a1),
    'el último año, al final'
  );
  // Los censos desde 1842: un segundo gráfico, una fila por censo con cifra, las notas del INE sin códigos
  const censos = await p.evaluate(() => ({
    n: CENSOS.anios.filter((a, i) => CENSOS.derecho['37010'][i] != null || CENSOS.hecho['37010'][i] != null)
      .length,
    notas: (CENSOS.notas['37010'] || []).length
  }));
  cierto(censos.n > 10, 'La Alberca tiene censos');
  igual(await p.$$eval('#demo svg.demo-graf', g => g.length), 2, 'gráfico del Padrón y de los censos');
  igual(
    await p.$$eval('#demo .demo-tabla', t => t[1].querySelectorAll('tbody tr').length),
    censos.n,
    'una fila por censo con cifra'
  );
  igual(await p.$$eval('#demo details li', l => l.length), censos.notas, 'las notas del INE');
  cierto((await texto(p, '#demo')).includes('Alteraciones de los municipios'), 'con la fuente de los censos');
  igual(
    await p.evaluate(() =>
      textoNotaCenso([
        'Entre el Censo de 1981 y el anterior, crece porque incorpora a 37111 (Corporario)',
        []
      ])
    ),
    'Entre el Censo de 1981 y el anterior, crece porque incorpora a Corporario',
    'las notas sin códigos'
  );
  igual(
    await p.evaluate(() => textoNotaCenso(['En estos Censos se denominaba Alameda, La', [1857, 1860, 1877]])),
    'En estos Censos se denominaba Alameda, La (censos de 1857, 1860 y 1877)',
    'con los censos a los que se refiere'
  );
  // Pueblos de alrededor del mapa de la capital: también; barrios y otras fichas: no
  await p.goto(url + '#villamayor');
  cierto(await p.$eval('#demo', e => !e.hidden), 'en la ficha de un pueblo de alrededor');
  await p.goto(url + '#centro');
  cierto(await p.$eval('#demo', e => e.hidden), 'no en un barrio');
  await p.goto(url + '#monumento/catedrales');
  cierto(await p.$eval('#demo', e => e.hidden), 'no en un monumento');
});

prueba('La ficha del pueblo deja ver el mapa de la provincia', async p => {
  await pulsarPestana(p, '#vprov');
  await p.evaluate(() => abrirPueblo(PROVINCIA.m.find(m => m.n == 'Ledesma')));
  await p.waitForTimeout(600);
  const [mapa, ficha] = await p.evaluate(() =>
    ['.pmf', '#sh'].map(s => document.querySelector(s).getBoundingClientRect().top)
  );
  // En el móvil el mapa sube hasta arriba, por encima del panel; en el escritorio la ficha va al lado
  if (!(await p.evaluate(() => esEscritorio())))
    cierto(mapa >= 0 && mapa < ficha - 200, 'el mapa queda a la vista');
  igual(await texto(p, '#nm'), 'Ledesma', 'ficha abierta');
});

prueba('Rutas por la provincia', async (p, url) => {
  // La lista única tiene las rutas a pie y las de la provincia, con filtros
  await p.click('#rt');
  cierto((await texto(p, '#info')).includes('Por la provincia, en coche'), 'apartado de la provincia');
  await p.click('#info .fl button:text-is("A pie")');
  cierto(!(await texto(p, '#info')).includes('Arribes del norte'), 'el filtro A pie la esconde');
  await p.click('#info .fl button:text-is("Por la provincia")');
  igual(
    await p.$$eval('.tarjeta-ruta', a => a.length),
    await p.evaluate(() => RUTAS_PROVINCIA.length),
    'solo las de la provincia'
  );
  await p.click('.tarjeta-ruta:has-text("Arribes del norte")');
  igual(await p.evaluate(() => location.hash), '#ruta-arribes-norte', 'abre la ruta');
  cierto(await p.isVisible('.mapa-ruta-prov'), 'con su mapa');
  cierto(
    (await p.$eval('#info', e => e.innerText)).includes('Circular, desde Salamanca'),
    'sale y vuelve a la capital'
  );
  igual(await p.$$eval('.mapa-ruta-prov .rpn', a => a.length), 8, 'nueve paradas en ocho marcadores');
  igual(await texto(p, '.mapa-ruta-prov .rpn.varias text'), '8–9', 'los dos miradores de la presa, juntos');
  const datos = await texto(p, '#info .datos');
  cierto(
    /Día completo/.test(datos) && /\d+ km/.test(datos) && /Al volante/.test(datos),
    'duración, km y tiempo'
  );
  const google = await p.$eval('#nb a.principal', a => a.href);
  cierto(
    google.startsWith('https://www.google.com/maps/dir/?api=1') && google.includes('waypoints='),
    'Google Maps'
  );
  cierto(await p.isVisible('.mapa-ruta-prov .pmv-t.a'), 'con las autovías de referencia');
  // Seguimiento: «La quiero hacer», luego «La he hecho» (va al historial) y en la lista lleva su etiqueta
  igual(
    await p.$$eval('.bt button[data-s]:not([hidden])', a => a.map(b => b.textContent)),
    ['La he hecho', 'La quiero hacer'],
    'botones de seguimiento'
  );
  await p.click('.bt button[data-s=w]');
  igual(await p.evaluate(() => estadoApp.progreso.j.rs), { 'arribes-norte': 'w' }, 'la quiere hacer');
  await p.click('.bt button[data-s=v]');
  igual(await p.evaluate(() => estadoApp.progreso.j.rs), { 'arribes-norte': 'v' }, 'la ha hecho');
  cierto(
    await p.evaluate(() => calcularLogros().some(a => a.id == 'rh1' && a.c >= a.m)),
    'logro de la primera ruta hecha'
  );
  igual(
    await p.evaluate(() => {
      const a = calcularLogros().find(a => a.id == 'rhp');
      return [a.c, a.m];
    }),
    [1, await p.evaluate(() => RUTAS_PROVINCIA.length)],
    'y cuenta para hacer todas las de la provincia'
  );
  cierto(
    await p.evaluate(() => estadoApp.progreso.j.hi.some(e => e[1] == 'rh' && e[2] == 'arribes-norte')),
    'historial'
  );
  cierto(await p.$eval('.bt button[data-s=v]', b => b.classList.contains('on')), 'botón marcado');
  igual(
    await p.evaluate(
      () =>
        juntarProgresos({ z: {}, j: { rs: { 'arribes-norte': 'w', sierra: 'w' } } }, estadoApp.progreso).j.rs
    ),
    { 'arribes-norte': 'v' },
    'al juntar, gana «la he hecho» y se quitan las rutas que no existen'
  );
  await p.evaluate(() => abrirRutas());
  cierto(
    (await texto(p, '.tarjeta-ruta:has-text("Arribes del norte") .marca-ruta')).includes('La has hecho'),
    'etiqueta en la lista'
  );
  await p.click('.tarjeta-ruta:has-text("Arribes del norte")');
  await p.click('.bt button[data-s=v]');
  igual(await p.evaluate(() => estadoApp.progreso.j.rs), {}, 'pulsar otra vez la quita');
  // Las paradas: desde el mapa y con «Siguiente»; foto, cómo llegar, más fuentes y «He estado aquí»
  await p.$eval('.mapa-ruta-prov .rpn >> nth=4', g =>
    g.dispatchEvent(new MouseEvent('click', { bubbles: true }))
  );
  igual(await p.evaluate(() => location.hash), '#ruta-arribes-norte/5', 'abre la parada del mapa');
  igual(await texto(p, '#nm'), 'Cabeza de Framontanos', 'su ficha');
  cierto(
    await p.waitForSelector('#ph', { state: 'visible', timeout: 3000 }).then(
      () => true,
      () => false
    ),
    'con foto'
  );
  igual(await p.$$eval('#nb a.llegar', a => a.length), 2, 'cómo llegar en Google Maps y OpenStreetMap');
  cierto((await p.$$('#ap a')).length > 1, 'y todas sus fuentes');
  await p.click('.bt button[data-s=v]');
  igual(
    await p.evaluate(() => estadoApp.progreso.j.r['arribes-norte']),
    ['cabeza-framontanos'],
    'parada visitada'
  );
  cierto(
    await p.evaluate(() => calcularLogros().some(a => a.id == 'ru-arribes-norte' && a.c == 1 && a.m == 9)),
    'cuenta para su logro'
  );
  await p.click('#nb .navruta button.principal');
  igual(await p.evaluate(() => location.hash), '#ruta-arribes-norte/6', 'la siguiente');
  // Todas las rutas de la provincia se abren sin errores
  for (const id of await p.evaluate(() => RUTAS_PROVINCIA.map(r => r.id))) {
    await p.evaluate(h => (location.hash = h), '#ruta-' + id + '/1');
    await hastaQue(() => fichaAbierta(p), 'abre ' + id);
  }
  // Enlace directo a una parada y búsqueda
  await p.goto(url + '#ruta-arribes-norte/2');
  await llegaA(() => texto(p, '#nm'), 'Trabanca y su mercadillo portugués', 'enlace a la parada');
  await p.fill('#q', 'cabeza de framontanos');
  cierto((await texto(p, '#sr')).includes('Arribes del norte'), 'el buscador la encuentra');
});

prueba('Ficha de «Resto de la provincia»', async p => {
  await p.evaluate(() => abrirFicha('resto'));
  cierto(await fichaAbierta(p), 'se abre');
  igual(await texto(p, '#nm'), 'Resto de la provincia', 'con su nombre');
  await p.evaluate(() => cerrarFicha());
  await pulsarPestana(p, '#vlist');
  await p.click('.lr .nm:text-is("Resto de la provincia")');
  cierto(await fichaAbierta(p), 'también desde la Lista');
});

prueba(
  'Provincia: «Estoy aquí» en el minimapa',
  async p => {
    await pulsarPestana(p, '#vprov');
    await p.click('.pmw .pzl');
    await p.waitForFunction(() => puebloSeleccionado && puebloSeleccionado.n == 'La Alberca');
    cierto(
      (await texto(p, '#psb')).includes('Estás en el término de La Alberca'),
      'elige el pueblo donde estás'
    );
    igual(await p.$$eval('#pm .pmp circle', a => a.length), 3, 'y pinta el punto azul con su precisión');
    cierto(
      await p.evaluate(
        () =>
          !Object.keys(localStorage).some(k => /ubica|posici/i.test(k)) &&
          !/40\.48/.test(localStorage.charro2 || '')
      ),
      'la ubicación no se guarda'
    );
    // En la capital: lo dice y ofrece ir a su mapa
    // (el navegador da por buena una posición de hace menos de un minuto: las demás se pasan directamente)
    await p.evaluate(() =>
      alLocalizarEnProvincia({ coords: { latitude: 40.9651, longitude: -5.6641, accuracy: 20 } })
    );
    await p.waitForFunction(() => !document.querySelector('#pgm').hidden);
    cierto((await texto(p, '#pgm')).includes('Estás en la capital'), 'en la capital avisa');
    await p.click('#pgm button');
    await p.waitForSelector('#sh.o');
    igual(await p.evaluate(() => estadoApp.pestana), 'map', 'y lleva al mapa de la capital');
    // Fuera de la provincia (antes se cierra la ficha: en el escritorio, al subir hasta las pestañas, la tapa)
    await p.evaluate(() => cerrarFicha());
    await pulsarPestana(p, '#vprov');
    await p.evaluate(() =>
      alLocalizarEnProvincia({ coords: { latitude: 40.4168, longitude: -3.7038, accuracy: 20 } })
    );
    await p.waitForFunction(() =>
      document.querySelector('#pgm').textContent.includes('fuera de la provincia')
    );
    igual(await p.$$eval('#pm .pmp circle', a => a.length), 0, 'sin punto fuera de la provincia');
  },
  { geolocation: { latitude: 40.4889, longitude: -6.1103 }, permissions: ['geolocation'] }
);

prueba(
  'Provincia en 3D: se abre desde el minimapa, pinta los pueblos marcados y vuela',
  async p => {
    const relieve = [];
    p.on('request', r => /\/relieve\//.test(r.url()) && relieve.push(r.url()));
    await pulsarPestana(p, '#vprov');
    igual(p.pedidasMapLibre, 0, 'el 3D no carga nada hasta abrirlo');
    await p.click('.pmw .b3d');
    await p.waitForFunction(() => window.estilo3d);
    cierto(await p.$eval('.m3d', e => !e.hidden), 'se abre a pantalla completa');
    igual(await p.$eval('.m3d-caja', e => e.getAttribute('role')), 'dialog', 'como un diálogo');
    const estilo = await p.evaluate(() => window.estilo3d);
    igual(estilo.terrain.source, 'relieve', 'con el relieve');
    cierto(
      /\/relieve\/\{z\}\/\{x\}\/\{y\}\.png$/.test(estilo.sources.relieve.tiles[0]),
      'que sale de las teselas de la propia web'
    );
    igual(estilo.sources.municipios.data.features.length, 362, 'y los municipios encima');
    igual(relieve.length, 0, 'sin pedir teselas sueltas (las pide MapLibre)');
    // Marcar un pueblo desde la barra del 3D lo repinta en el relieve
    await p.evaluate(() => mostrarMunicipio3d(PROVINCIA.m.find(m => m.n == 'La Alberca')));
    igual(await texto(p, '.m3d-info strong'), 'La Alberca', 'el pueblo pulsado, abajo');
    await p.click('.m3d-info .q[data-s="v"]');
    igual(
      await p.evaluate(
        () => window.datos3d.municipios.features.find(f => f.properties.n == 'La Alberca').properties.marca
      ),
      'v',
      'He estado se pinta en el relieve'
    );
    igual(
      await p.evaluate(() => estadoApp.progreso.p[PROVINCIA.m.find(m => m.n == 'La Alberca').k]),
      'v',
      'y se guarda como siempre'
    );
    // Vuelos preparados
    igual(
      await p.$$eval('.m3d-vuelos button', a => a.length),
      await p.evaluate(() => VUELOS_3D.length + 2),
      'los vuelos, «Mis pueblos» y la provincia entera'
    );
    await p.click('.m3d-vuelos button:has-text("Arribes")');
    igual(await p.evaluate(() => window.vuelo3d.center), [-6.69, 41.2], 'vuela al cañón de las Arribes');
    // «Mis pueblos»: de pueblo en pueblo de los marcados, empezando por el más cercano a la capital
    igual(
      await p.evaluate(() =>
        ordenarRecorrido(
          [
            { n: 'lejos', p: [40.6, -6.5] },
            { n: 'cerca', p: [41, -5.7] },
            { n: 'medio', p: [40.8, -6] }
          ],
          [40.965, -5.664]
        ).map(x => x.n)
      ),
      ['cerca', 'medio', 'lejos'],
      'el orden del vuelo va de cercano en cercano'
    );
    await p.evaluate(() => {
      marcarMunicipio(
        PROVINCIA.m.find(m => m.n == 'Ledesma'),
        'w'
      );
      window.vuelos3d = [];
    });
    await p.click('.m3d-vuelos button:has-text("Mis pueblos")');
    await llegaA(() => texto(p, '.m3d-info'), '2 pueblos marcados', 'acaba con todos a la vista');
    igual(
      await p.evaluate(() =>
        window.vuelos3d.map(v => PROVINCIA.m.find(m => centroDeMunicipio(m)[1] == v.center[0]).n)
      ),
      ['Ledesma', 'La Alberca'],
      'pasando por cada pueblo marcado, el más cercano primero'
    );
    cierto(await p.evaluate(() => !!window.vuelo3d.bounds), 'y al final los encuadra');
    // Escape cierra, suelta el mapa y devuelve el foco
    await p.keyboard.press('Escape');
    cierto(await p.$eval('.m3d', e => e.hidden), 'Escape lo cierra');
    igual(await p.evaluate(() => window.mapas3d), 0, 'y suelta el mapa (memoria del iPhone)');
    cierto(await p.$eval('.pmw .b3d', b => b == document.activeElement), 'el foco vuelve al botón');
  },
  { rutas: mapLibreFalso }
);

prueba(
  'Capital en 3D: abre donde se mira, con edificios, monumentos y zonas marcables',
  async p => {
    await p.evaluate(() => {
      vistaMapa.w = 60;
      vistaMapa.h = 72;
      centrarMapaEn(...proyectar(40.9606, -5.66636), 60);
      ajustarVista();
    });
    await p.click('#z3d');
    await p.waitForFunction(() => window.estilo3d);
    igual(await texto(p, '#t3d'), 'Salamanca en 3D', 'con su título');
    // El mapa llena la pantalla y el pie de vidrio flota encima, sin tapar lo enfocado ni desenfocar al mover
    const [lienzo, pie] = await p.$$eval('.m3d-mapa, .m3d-pie', a =>
      a.map(e => e.getBoundingClientRect().toJSON())
    );
    igual(
      [lienzo.width, lienzo.height],
      await p.evaluate(() => [innerWidth, innerHeight]),
      'el mapa, entero'
    );
    cierto(pie.bottom <= lienzo.height && pie.right <= lienzo.width, 'el pie cabe en la pantalla');
    cierto(
      await p.evaluate(() => window.margen3d.bottom + window.margen3d.left > 0),
      'la cámara se aparta del pie'
    );
    const filtroPie = () => p.$eval('.m3d-pie', e => getComputedStyle(e).backdropFilter);
    const avisar3d = e => p.evaluate(e => window.avisos3d[e].forEach(f => f({})), e);
    cierto((await filtroPie()).includes('blur'), 'quieto, el vidrio desenfoca');
    await avisar3d('movestart');
    igual(await filtroPie(), 'none', 'en movimiento, no');
    await avisar3d('moveend');
    await hastaQue(async () => (await filtroPie()).includes('blur'), 'al parar, el desenfoque vuelve');
    const camara = await p.evaluate(() => window.camara3d);
    cierto(
      Math.abs(camara.center[0] + 5.6664) < 0.01 && Math.abs(camara.center[1] - 40.9606) < 0.01,
      'centrado donde se miraba el mapa'
    );
    cierto(camara.zoom >= 14 && camara.pitch > 45, 'de cerca e inclinado, para ver los edificios');
    const estilo = await p.evaluate(() => window.estilo3d);
    const capa = id => estilo.layers.find(l => l.id == id);
    igual(capa('edificios').type, 'fill-extrusion', 'edificios con altura');
    igual(capa('monumentos-edificios').type, 'fill-extrusion', 'y los de los monumentos, aparte');
    igual(
      estilo.sources.monumentos.data.features.length,
      await p.evaluate(() => MONUMENTOS.length),
      'todos los monumentos rotulados'
    );
    cierto(
      await p.evaluate(
        async a =>
          (await (await fetch(a)).json()).features.filter(f => f.properties.id == 'catedrales').length > 100,
        estilo.sources['edificios-monumentos'].data
      ),
      'la catedral tiene su edificio, con sus torres y cúpulas en piezas'
    );
    cierto(
      await p.evaluate(
        async a =>
          Math.max(
            ...(await (await fetch(a)).json()).features
              .filter(f => f.properties.id == 'catedrales')
              .map(f => f.properties.h)
          ) > 90,
        estilo.sources['edificios-monumentos'].data
      ),
      'con la torre de las campanas entera (está en la planta de la Catedral Vieja)'
    );
    // La ciudad entera, edificio a edificio, en teselas de la propia web; los de OpenFreeMap, solo fuera de ella
    igual(capa('ciudad-edificios')['source-layer'], 'ciudad', 'los edificios de la capital');
    cierto(capa('ciudad-tejados').minzoom > capa('ciudad-edificios').minzoom, 'los tejados, de más cerca');
    const [distinto, [distancia, rectangulo]] = capa('edificios').filter;
    igual([distinto, distancia, rectangulo.type], ['>', 'distance', 'Polygon'], 'OpenFreeMap, fuera');
    igual(
      rectangulo.coordinates[0][0],
      estilo.sources.ciudad.bounds.slice(0, 2),
      'justo hasta donde llegan las teselas'
    );
    cierto(
      await p.evaluate(async plantilla => {
        const url = plantilla.replace('{z}/{x}/{y}', '14/' + CIUDAD_3D.teselas[14]),
          r = await fetch(url);
        return r.ok && /\.pbf\?v=[0-9a-f]+$/.test(url) && (await r.arrayBuffer()).byteLength > 1000;
      }, estilo.sources.ciudad.tiles[0]),
      'y las teselas están, con la huella de su contenido'
    );
    // El suelo: calles, parques y cementerios de OpenFreeMap, debajo de los edificios, y los árboles
    const orden = id => estilo.layers.findIndex(l => l.id == id);
    for (const id of ['verde', 'cementerios', 'pistas', 'plazas', 'calles', 'vias-tren'])
      cierto(orden(id) >= 0 && orden(id) < orden('ciudad-edificios'), id + ', en el suelo');
    cierto(orden('calles-nombres') > orden('ciudad-edificios'), 'los nombres de las calles, encima');
    cierto(capa('arboles').minzoom >= 15, 'los árboles, solo de cerca');
    cierto(
      await p.evaluate(async plantilla => {
        const url = plantilla.replace('{z}/{x}/{y}', '14/' + ARBOLES_3D.teselas[14]),
          r = await fetch(url);
        return r.ok && /\.pbf\?v=[0-9a-f]+$/.test(url);
      }, estilo.sources.arboles.tiles[0]),
      'y sus teselas están'
    );
    cierto(
      await p.evaluate(async a => {
        const f = (await (await fetch(a)).json()).features;
        return ['plazamayor', 'puenteromano', 'puente-estevan'].every(id =>
          f.some(x => x.properties.id == id)
        );
      }, estilo.sources['edificios-monumentos'].data),
      'la Plaza Mayor y los puentes Romano y de Enrique Estevan, en dorado'
    );
    // Los monumentos principales llevan tejados y ventanas, cada material con su color
    cierto(
      await p.evaluate(async a => {
        const f = (await (await fetch(a)).json()).features;
        return ['catedrales', 'clerecia', 'sanesteban', 'universidad', 'conchas', 'plazamayor'].every(id =>
          ['teja', 'hueco'].every(c => f.some(x => x.properties.id == id && x.properties.c == c))
        );
      }, estilo.sources['edificios-monumentos'].data),
      'los principales, con tejado y ventanas'
    );
    // Los edificios emblemáticos (2.58.0) tienen ficha: su modelo lleva el id del monumento
    cierto(
      await p.evaluate(async a => {
        const f = (await (await fetch(a)).json()).features;
        return ['ursulas', 'torre-anaya', 'liceo'].every(
          id => buscarMonumento(id) && f.some(x => x.properties.id == id && x.properties.h > 5)
        );
      }, estilo.sources['edificios-monumentos'].data),
      'los emblemáticos, con su edificio y su ficha'
    );
    const color = capa('monumentos-edificios').paint['fill-extrusion-color'];
    igual(JSON.stringify(color.slice(0, 2)), JSON.stringify(['match', ['get', 'c']]), 'color por material');
    igual(new Set(color.slice(2).filter(v => /^(#|rgb)/.test(v))).size, 7, 'siete materiales, siete colores');
    cierto(
      await p.evaluate(
        async a => (await (await fetch(a)).json()).features.some(x => x.properties.pu == 1),
        estilo.sources['edificios-3d'].data
      ),
      'y los demás puentes'
    );
    // Sin un punto por monumento: el que tiene edificio dorado ya se ve, y los secundarios se rotulan de cerca
    igual(
      JSON.stringify(capa('monumentos-punto').filter),
      JSON.stringify(['==', ['get', 'ed'], 0]),
      'punto solo en los monumentos sin edificio'
    );
    igual(
      estilo.sources.monumentos.data.features.find(f => f.properties.id == 'catedrales').properties.ed,
      1,
      'la catedral no lleva punto'
    );
    cierto(capa('monumentos-menores').minzoom > capa('monumentos').minzoom, 'los secundarios, de más cerca');
    igual(
      estilo.sources.zonas.data.features.length,
      await p.evaluate(() => zonas.length),
      'las zonas de la capital'
    );
    // Una zona pulsada se marca desde el 3D
    await p.evaluate(() => mostrarZona3d(zonas.find(z => z.id == 'univ')));
    await p.click('.m3d-info .q[data-s="w"]');
    igual(await p.evaluate(() => estadoApp.progreso.z.univ), 'w', 'Quiero ir se guarda');
    igual(
      await p.evaluate(
        () => window.datos3d.zonas.features.find(f => f.properties.id == 'univ').properties.marca
      ),
      'w',
      'y se pinta en el 3D'
    );
    // Los edificios de la provincia vienen de un archivo que solo se pide aquí
    const archivo = estilo.sources['edificios-3d'].data;
    cierto(/\/datos-3d\/edificios\.json\?v=[0-9a-f]+$/.test(archivo), 'de un archivo de la propia web');
    cierto(
      await p.evaluate(
        async a => (await (await fetch(a)).json()).features.some(f => f.properties.p == 'crcatedral'),
        archivo
      ),
      'con la catedral de Ciudad Rodrigo'
    );
    // Un edificio de la provincia pulsado: su nombre, su pueblo y su ficha
    await p.evaluate(() => mostrarParada3d('crcatedral'));
    igual(await texto(p, '.m3d-info small'), 'Ciudad Rodrigo', 'la parada pulsada, con su pueblo');
    // Un monumento pulsado abre su ficha y cierra el 3D
    await p.evaluate(() => mostrarMonumento3d(MONUMENTOS.find(m => m.id == 'catedrales')));
    await p.click('.m3d-info button:has-text("Ver ficha")');
    cierto(await p.$eval('.m3d', e => e.hidden), 'se cierra el 3D');
    await llegaA(() => texto(p, '#nm'), 'Catedrales Nueva y Vieja', 'y se abre la ficha del monumento');
  },
  { rutas: mapLibreFalso }
);

prueba('Se abren todas las fichas de los pueblos', async p => {
  const mal = await p.evaluate(() => {
    const fallos = [];
    for (const m of PROVINCIA.m.filter(m => PUEBLOS[m.n]))
      try {
        abrirPueblo(m);
        if ($('#nm').textContent != m.n || !$('#cu').textContent) fallos.push(m.n);
      } catch (e) {
        fallos.push(m.n + ': ' + e.message);
      }
    return fallos;
  });
  igual(mal, [], 'fichas que fallan');
});

prueba('Provincia: nieve en las sierras solo en invierno', async p => {
  igual(await p.evaluate(() => esInvierno(new Date('2026-07-15T12:00:00Z'))), false, 'julio no es invierno');
  await p.clock.setFixedTime(new Date('2027-01-15T12:00:00Z'));
  await p.evaluate(() => cambiarPestana('prov'));
  cierto((await p.$$('#pm .nieve path')).length > 5, 'en enero, las cumbres en blanco');
  igual((await p.$$('.pmw .lienzo-vivo')).length, 1, 'con su lienzo para los copos y las cigüeñas');
});

prueba('Provincia: al marcar un pueblo, la tinta lo llena', async p => {
  await p.evaluate(() => {
    cambiarPestana('prov');
    seleccionarPueblo(PROVINCIA.m.find(m => m.n == 'Ledesma'));
    document.querySelector('#psb .q').click();
  });
  cierto(await p.$('#pm .tinta'), 'sale la mancha');
  await hastaQue(async () => !(await p.$('#pm .tinta')), 'y se quita al acabar');
  cierto(await p.$('#pm .pmm.v'), 'el pueblo queda marcado');
});

prueba('De la capital a la provincia: el minimapa sale de la ciudad y se abre entero', async p => {
  // Se apunta lo más cerca que ha estado: desde fuera se puede llegar tarde a mirarlo
  await p.evaluate(() => {
    window.masCerca = Infinity;
    const mirar = () => {
      if (vistaProvincia) window.masCerca = Math.min(window.masCerca, vistaProvincia.vista.w);
      requestAnimationFrame(mirar);
    };
    mirar();
  });
  await pulsarPestana(p, '#vprov');
  cierto((await p.evaluate(() => window.masCerca)) < 100, 'empieza cerca');
  cierto((await p.evaluate(() => vistaProvincia.vista.w)) > 140, 'acaba viéndose entera');
  await hastaQue(() => p.evaluate(() => !document.documentElement.className.includes('vuelo')), 'sin restos');
  await pulsarPestana(p, '#vmap');
  igual(await p.evaluate(() => estadoApp.pestana), 'map', 'y vuelve');
  await hastaQue(() => p.evaluate(() => !document.documentElement.className.includes('vuelo')), 'sin restos');
});
prueba('De la capital a la provincia: pulsar otra vez a medio vuelo no corta el segundo', async p => {
  if (p.viewportSize().width >= 900) return; // en escritorio no hay cambio de pantalla
  await pulsarPestana(p, '#vprov');
  await hastaQue(
    () => p.evaluate(() => !document.documentElement.className.includes('vuelo')),
    'en la provincia'
  );
  const clases = await p.evaluate(async () => {
    window.cortadas = [];
    addEventListener('unhandledrejection', e => window.cortadas.push(String(e.reason)));
    $('#vmap').click();
    await transicionActual.ready;
    const primera = transicionActual;
    $('#vprov').click();
    await primera.finished;
    await transicionActual.ready;
    return document.documentElement.className;
  });
  igual(clases.trim(), 'vuelo-provincia vuelo-sube', 'el segundo vuelo sigue con lo suyo');
  await hastaQue(() => p.evaluate(() => !document.documentElement.className.includes('vuelo')), 'sin restos');
  igual(await p.evaluate(() => estadoApp.pestana), 'prov', 'y acaba donde se pidió');
  igual(await p.evaluate(() => window.cortadas), [], 'sin errores sueltos');
});
prueba('Minimapa: al arrastrarlo se mueve lo ya pintado, sin redibujarlo en cada fotograma', async p => {
  await pulsarPestana(p, '#vprov');
  await p.click('.pmw .zb button');
  await p.click('.pmw .zb button');
  await p.evaluate(() => {
    document.querySelector('.pmf').scrollIntoView({ block: 'center' });
    window.redibujos = 0;
    new MutationObserver(m => (window.redibujos += m.length)).observe($('#pm'), {
      attributes: true,
      attributeFilter: ['viewBox']
    });
  });
  // Dónde se ve en la pantalla un punto fijo del mapa, y el recuadro
  const mirar = () =>
      p.evaluate(() => {
        const q = new DOMPoint(70, 50).matrixTransform($('#pm').getScreenCTM()),
          r = document.querySelector('.pmf').getBoundingClientRect(),
          s = $('#pm').getBoundingClientRect();
        return {
          x: q.x,
          y: q.y,
          r: { x: r.x, y: r.y, w: r.width, h: r.height },
          tapado: s.left <= r.left && s.top <= r.top && s.right >= r.right && s.bottom >= r.bottom,
          transformado: $('#pm').style.transform,
          redibujos: window.redibujos
        };
      }),
    antes = await mirar(),
    x = antes.r.x + antes.r.w * 0.4,
    y = antes.r.y + antes.r.h / 2;
  await p.mouse.move(x, y);
  await p.mouse.down();
  // El primer tramo no cuenta: hasta UMBRAL_TOQUE px es un toque, no un arrastre
  await p.mouse.move(x + 10, y + 10);
  await p.mouse.move(x + 12, y + 10);
  await p.evaluate(() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))));
  Object.assign(antes, await mirar());
  for (let i = 1; i <= 10; i++) await p.mouse.move(x + 12 + i * 3, y + 10 + i * 2);
  await hastaQue(async () => Math.abs((await mirar()).x - antes.x - 30) < 1.5, 'sigue al dedo');
  const moviendo = await mirar();
  cierto(Math.abs(moviendo.y - antes.y - 20) < 1.5, 'también de arriba abajo');
  igual(moviendo.redibujos, 0, 'sin redibujar');
  cierto(moviendo.transformado, 'se mueve la imagen');
  cierto(moviendo.tapado, 'sin dejar huecos');
  await p.mouse.up();
  const fin = await mirar();
  igual([fin.redibujos, fin.transformado], [1, ''], 'al soltar se redibuja una vez');
  cierto(Math.abs(fin.x - moviendo.x) < 1 && Math.abs(fin.y - moviendo.y) < 1, 'y no da un salto');
});
prueba('Dehesa: hay corros en el mapa de la provincia', async p => {
  await pulsarPestana(p, '#vprov');
  await hastaQue(() => p.evaluate(() => !!corrosDehesa), 'pintados');
  cierto(
    await p.evaluate(() => corrosDehesa.every(c => c.x > 0 && c.x < 141 && c.y > 0 && c.y < 107)),
    'dentro de la provincia'
  );
  // Cada corro va a su paso, quepan los que quepan: si no, al acercar el mapa los animales saltarían de sitio
  const [fases, suyas] = await p.evaluate(() => {
    const original = pasoDeAnimal,
      l = mapaVivo.lienzos.find(q => q.svg.id == 'pm'),
      vistas = [];
    window.pasoDeAnimal = (ahora, fase) => (vistas.push(fase.toFixed(2)), original(ahora, fase));
    pintarDehesa(l, 0, vistaProvincia.vista, vistaProvincia.aLienzo);
    window.pasoDeAnimal = original;
    const s = l.ancho / vistaProvincia.vista.w,
      caben = corrosQueCaben(corrosDehesa.map((c, i) => ({ x: c.x * s, y: c.y * s, animal: c.animal, i })));
    return [
      vistas,
      caben.filter(c => c.animal).flatMap(c => ANIMALES_CORRO.map(a => (a.fase + c.i * 0.19).toFixed(2)))
    ];
  });
  igual(fases, suyas, 'cada uno con su paso');
});
