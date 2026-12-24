// Pruebas · Mapa de la capital: carga, gestos, zoom, avenidas, calles reales de fondo, capas, filtros y «Estoy aquí».
// Se pasan desde herramientas/pruebas.js (PRUEBAS_ZONA=mapa pasa solo estas).
const {
  prueba,
  igual,
  cierto,
  texto,
  fichaAbierta,
  mapLibreFalso,
  llegaA,
  hastaQue,
  sinTransiciones
} = require('./comun');

prueba('Carga el mapa', async p => {
  igual(
    await p.$$eval('#zg polygon', a => a.length),
    await p.evaluate(() => zonas.length),
    'polígonos de zonas'
  );
  igual(
    await texto(p, '#cn'),
    `0 de ${await p.evaluate(() => todasLasZonas.length)} zonas pisadas`,
    'contador'
  );
  cierto(
    (await p.$$eval('.mon', a => a.filter(e => e.style.display != 'none').length)) >= 3,
    'se ven monumentos'
  );
});

prueba('Arrastrar y acercar el mapa', async p => {
  const vb = () => p.$eval('#m', e => e.getAttribute('viewBox'));
  const antes = await vb();
  const r = await p.$eval('#m', e => {
    const b = e.getBoundingClientRect();
    return [b.x + b.width / 2, b.y + b.height / 2];
  });
  await p.mouse.move(r[0], r[1]);
  await p.mouse.down();
  await p.mouse.move(r[0] + 60, r[1] + 30, { steps: 6 });
  await p.mouse.up();
  // Al soltar puede seguir deslizándose un poco: se espera a que pare
  await p.waitForFunction(() => !enGesto && !animacionMapa, null, { timeout: 3000 });
  cierto((await vb()) != antes, 'el arrastre mueve el mapa');
  cierto(await p.evaluate(() => !enGesto), 'al soltar se da el gesto por terminado');
  cierto(!(await fichaAbierta(p)), 'arrastrar no abre fichas');
  const w0 = +(await vb()).split(' ')[2];
  await p.mouse.wheel(0, -300);
  await p.waitForTimeout(400);
  cierto(+(await vb()).split(' ')[2] < w0, 'la rueda acerca');
  // Un punto cerca del centro que caiga en una zona (no encima de una avenida o un pictograma)
  const punto = await p.evaluate(([x, y]) => {
    for (let d = 0; d < 120; d += 6)
      for (const [dx, dy] of [
        [d, 0],
        [-d, 0],
        [0, d],
        [0, -d]
      ]) {
        const e = document.elementFromPoint(x + dx, y + dy);
        if (e && e.parentNode.id == 'zg') return [x + dx, y + dy];
      }
    return [x, y];
  }, r);
  await p.mouse.click(punto[0], punto[1]);
  cierto(await fichaAbierta(p), 'un toque abre la zona');
  cierto((await p.$eval('.lim.sel', e => e.getAttribute('d'))).length > 10, 'se marca el límite de la zona');
});

prueba('Mantener pulsada una zona enseña su vista previa', async p => {
  // Una zona cuyo centro se vea en pantalla y caiga en su polígono (no en un pictograma o una avenida)
  const zona = await p.evaluate(() => {
    const m = mapaSvg.getScreenCTM();
    for (const z of zonas) {
      if (!z.e || estadoApp.progreso.z[z.id]) continue;
      const x = m.a * z.x + m.c * z.y + m.e,
        y = m.b * z.x + m.d * z.y + m.f;
      if (x > 40 && y > 220 && x < innerWidth - 40 && document.elementFromPoint(x, y) == z.e)
        return { id: z.id, n: z.n, x, y };
    }
  });
  cierto(zona, 'hay una zona a la vista');
  const mantener = async () => {
    await p.mouse.move(zona.x, zona.y);
    await p.mouse.down();
    await p.waitForTimeout(650);
    await p.mouse.up();
  };
  await mantener();
  await hastaQue(() => p.$('.vista-previa'), 'sale la vista previa');
  igual(await texto(p, '.vista-previa strong'), zona.n, 'con el nombre de la zona');
  cierto((await texto(p, '.vp-estado')).includes('Aún sin pisar'), 'y si ya has estado');
  cierto(!(await fichaAbierta(p)), 'soltar no abre la ficha');
  await p.keyboard.press('Escape');
  await hastaQue(async () => !(await p.$('.vista-previa')), 'Escape la cierra');
  // Otra vez, ya pisada, y ahora se toca la tarjeta: abre la ficha
  await p.evaluate(id => (estadoApp.progreso.z[id] = 'v'), zona.id);
  await mantener();
  await hastaQue(() => p.$('.vista-previa .vp-vitor'), 'ya pisada, lleva el vítor');
  await p.click('.vista-previa');
  await llegaA(() => texto(p, '#nm'), zona.n, 'tocar la tarjeta abre la ficha');
  cierto(await p.$('#nm .sello-vitor'), 'con el sello del vítor junto al nombre');
  await hastaQue(async () => !(await p.$('.vista-previa')), 'y la tarjeta se va');
  // Un toque corto sigue abriendo la ficha sin vista previa
  await p.click('#x');
  // Al abrirla, el mapa se ha acercado a la zona: se busca otra vez su sitio
  const [x, y] = await p.evaluate(id => {
    const z = buscarZona(id),
      m = mapaSvg.getScreenCTM();
    return [m.a * z.x + m.c * z.y + m.e, m.b * z.x + m.d * z.y + m.f];
  }, zona.id);
  await p.mouse.click(x, y);
  await llegaA(() => fichaAbierta(p), true, 'el toque corto abre la ficha');
  igual(await p.$$eval('.vista-previa', a => a.length), 0, 'sin vista previa');
});

prueba(
  'Zoom suave y deslizamiento',
  async p => {
    const ancho = () => p.$eval('#m', e => +e.getAttribute('viewBox').split(' ')[2]);
    const quieto = () => p.waitForFunction(() => !enGesto && !animacionMapa, null, { timeout: 3000 });
    const w0 = await ancho();
    await p.click('#zi');
    // El primer fotograma que cambia (mirado en cada fotograma, no tras un tiempo fijo: con prisas se lo saltaría)
    const aMedias = await p.evaluate(
      w0 =>
        new Promise(ok => {
          const mirar = () => {
            const w = +document.querySelector('#m').getAttribute('viewBox').split(' ')[2];
            w < w0 ? ok(w) : requestAnimationFrame(mirar);
          };
          mirar();
        }),
      w0
    );
    cierto(aMedias < w0 && aMedias > w0 / 1.6 + 0.5, 'el botón + acerca poco a poco, viéndose en directo');
    await quieto();
    cierto(Math.abs((await ancho()) - w0 / 1.6) < 1, 'acaba acercado 1,6 veces');
    // Dos toques seguidos se suman
    await p.click('#zo');
    await p.click('#zo');
    await quieto();
    const maximo = await p.evaluate(() => Math.max(ANCHO_MAPA, ALTO_MAPA / proporcionMapa()));
    cierto(Math.abs((await ancho()) - Math.min(w0 * 1.6, maximo)) < 1, 'dos «−» seguidos se suman');
    // Un arrastre rápido sigue deslizándose después de soltar
    const r = await p.$eval('#m', e => {
      const b = e.getBoundingClientRect();
      return [b.x + b.width / 2, b.y + b.height / 2];
    });
    await p.click('#zi');
    await quieto();
    const x0 = await p.$eval('#m', e => +e.getAttribute('viewBox').split(' ')[0]);
    await p.mouse.move(r[0], r[1]);
    await p.mouse.down();
    for (let i = 1; i <= 5; i++) {
      if (i > 1) await p.waitForTimeout(16);
      await p.mouse.move(r[0] - i * 12, r[1]);
    }
    await p.mouse.up();
    const xSoltar = await p.evaluate(() => vistaMapa.x);
    await quieto();
    const x1 = await p.$eval('#m', e => +e.getAttribute('viewBox').split(' ')[0]);
    cierto(x1 > x0, 'el mapa ha avanzado hacia donde se arrastró');
    cierto(x1 > xSoltar + 0.5, 'y sigue deslizándose después de soltar');
    igual(await p.evaluate(() => animacionMapa), null, 'la animación termina');
  },
  { aParte: true }
); // mira fotogramas sueltos de una animación: con otras pruebas a la vez se los salta

prueba('Los rótulos del mapa no se pisan ni quedan debajo de los botones', async p => {
  const choques = () =>
    p.evaluate(() => {
      const caja = el => {
          const r = el.getBoundingClientRect();
          return r.width ? [r.left, r.top, r.right, r.bottom, el.textContent.trim() || el.className] : null;
        },
        pisan = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3],
        visible = el => el.style.display != 'none' && el.style.visibility != 'hidden',
        rotulos = [
          ...zonas.filter(z => z.etiqueta).map(z => z.etiqueta.el),
          ...etiquetasFondo.map(e => e.t).filter(visible),
          ...[$('#rl')].filter(visible)
        ]
          .map(caja)
          .filter(Boolean),
        flotan = [...document.querySelectorAll(FLOTAN_SOBRE_EL_MAPA)].map(caja).filter(Boolean),
        r = [];
      rotulos.forEach((a, i) => {
        rotulos.slice(i + 1).forEach(b => pisan(a, b) && r.push(a[4] + ' / ' + b[4]));
        flotan.forEach(f => pisan(a, f) && r.push(a[4] + ' bajo ' + f[4]));
      });
      return r;
    });
  for (const [ancho, alto] of [
    [390, 844],
    [375, 667],
    [1280, 800]
  ]) {
    await p.setViewportSize({ width: ancho, height: alto });
    await p.evaluate(() => ajustarVista());
    igual(await choques(), [], `sin choques a ${ancho}×${alto}`);
  }
  // Más lejos, con los pueblos de alrededor
  await p.evaluate(() => {
    centrarMapaEn(200, 240, 380);
    ajustarVista();
  });
  igual(await choques(), [], 'sin choques con el mapa alejado');
});

prueba('Nombres de avenidas solo al pulsarlas', async p => {
  const etiqueta = () => p.$eval('.ava', g => (g.style.display == 'none' ? '' : g.textContent));
  // Cerca, sobre una avenida, sin nada pulsado: no hay ningún nombre
  const nombre = await p.evaluate(() => {
    const nombre = Object.keys(tramosAvenidas).find(n => /Mirat/.test(n)),
      trazo = tramosAvenidas[nombre][0],
      q = trazo.getPointAtLength(trazo.getTotalLength() / 2);
    centrarMapaEn(q.x, q.y, 60);
    ajustarVista();
    return nombre;
  });
  igual(await etiqueta(), '', 'sin pulsar, no se ve ningún nombre de avenida');
  // Pulsar en el centro del tramo
  const xy = await p.evaluate(nombre => {
    const trazo = tramosAvenidas[nombre][0],
      q = trazo.getPointAtLength(trazo.getTotalLength() / 2),
      m = trazo.getScreenCTM();
    return [m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f];
  }, nombre);
  await p.mouse.click(xy[0], xy[1]);
  await llegaA(() => texto(p, '#nm'), nombre, 'pulsar la avenida abre su ficha');
  igual(await etiqueta(), 'Av. de Mirat', 'y se ve su nombre');
  await p.click('#x');
  igual(await etiqueta(), '', 'al cerrar la ficha, el nombre desaparece');
});

prueba(
  'Mapa real de fondo: encendido de entrada, sigue al mapa y se recuerda si se apaga',
  async (p, url) => {
    const camara = () => p.evaluate(() => window.camaraFondo);
    await p.waitForFunction(() => window.camaraFondo);
    cierto(await p.$eval('.mw', e => e.classList.contains('fondo-real')), 'encendido de entrada');
    igual(await p.getAttribute('#frb', 'aria-pressed'), 'true', 'el interruptor lo dice');
    igual(await p.evaluate(() => localStorage.getItem('charro-fondo-real')), null, 'sin guardar nada');
    const antes = await camara();
    cierto(
      Math.abs(antes.center[0] + 5.66) < 0.05 && Math.abs(antes.center[1] - 40.965) < 0.05,
      'centrado en Salamanca'
    );
    await p.click('#zi');
    await p.waitForTimeout(700);
    cierto((await camara()).zoom > antes.zoom + 0.3, 'al acercar el dibujo, el fondo se acerca con él');
    await p.evaluate(() => {
      vistaMapa.w = 120;
      ajustarVista();
    });
    igual(
      await p.$$eval('.avp, .ava', a => a.filter(e => getComputedStyle(e).display != 'none').length),
      0,
      'sin nuestras avenidas ni sus nombres'
    );
    igual(await p.$eval('#pk', e => getComputedStyle(e).display), 'none', 'ni nuestros parques');
    // Apagado: se recuerda y ya no se pide MapLibre al volver
    await p.click('#zc');
    await p.click('#frb');
    cierto(!(await p.$eval('.mw', e => e.classList.contains('fondo-real'))), 'se apaga');
    cierto(await p.$eval('#pk', e => getComputedStyle(e).display != 'none'), 'y vuelven los parques');
    igual(await p.evaluate(() => localStorage.getItem('charro-fondo-real')), '0', 'y se recuerda');
    p.pedidasMapLibre = 0;
    await p.goto(url);
    await p.waitForTimeout(400);
    cierto(!(await p.$eval('.mw', e => e.classList.contains('fondo-real'))), 'sigue apagado al volver');
    igual(p.pedidasMapLibre, 0, 'sin pedir MapLibre');
    // Encendido otra vez a mano
    await p.click('#zc');
    await p.click('#frb');
    await p.waitForFunction(() => window.camaraFondo);
    igual(await p.evaluate(() => localStorage.getItem('charro-fondo-real')), '1', 'encendido otra vez');
  },
  { conFondoReal: true, rutas: mapLibreFalso }
);

prueba(
  'Mapa real de fondo: sin poder cargarlo de entrada, se queda apagado sin avisar',
  async p => {
    await p.waitForTimeout(600);
    cierto(!(await p.$eval('.mw', e => e.classList.contains('fondo-real'))), 'apagado');
    igual(await texto(p, '#ts'), '', 'sin aviso de error');
    igual(await p.evaluate(() => localStorage.getItem('charro-fondo-real')), null, 'sin guardar nada');
  },
  {
    conFondoReal: true,
    rutas: p => p.route('https://cdnjs.cloudflare.com/**', r => r.abort())
  }
);

prueba('Panel de capas y leyenda', async p => {
  cierto(await p.$eval('#capas', e => e.hidden), 'cerrado al empezar');
  await p.click('#zc');
  cierto(!(await p.$eval('#capas', e => e.hidden)), 'el botón lo abre');
  igual(await p.$eval('#zc', e => e.getAttribute('aria-expanded')), 'true', 'y lo anuncia');
  igual((await p.$$('#capas .lg span')).length, 11, 'con la leyenda dentro');
  // Los parques, manchas verdes sin interruptor propio: las esconden las calles reales
  igual(
    await p.$$eval('#pk path', a => a.length),
    await p.evaluate(() => PARQUES.length),
    'parques en el mapa'
  );
  cierto(!(await p.$('#pkb')), 'sin interruptor de parques');
  await p.click('#rb');
  igual(await p.$eval('#rd', e => e.style.display), 'none', 'Carreteras se apaga');
  igual(await p.$eval('#rb', e => e.getAttribute('aria-pressed')), 'false', 'y el interruptor lo dice');
  await p.click('#rb');
  igual(await p.$eval('#rd', e => e.style.display), '', 'y se vuelve a encender');
  await p.keyboard.press('Escape');
  cierto(await p.$eval('#capas', e => e.hidden), 'Esc lo cierra');
  await p.click('#zc');
  await p.mouse.click(5, 5);
  cierto(await p.$eval('#capas', e => e.hidden), 'tocar fuera lo cierra');
  // «Explora», bajo el mapa (en escritorio no lo tapa la ficha)
  for (const [id, que] of [
    ['#hy', '¿Qué puedo descubrir hoy?'],
    ['#mns', 'Monumentos'],
    ['#rt', 'Rutas'],
    ['#tm', 'Salamanca en el tiempo'],
    ['#dc', 'Dónde comer'],
    ['#jug', '¿Dónde está?']
  ])
    cierto(await p.$eval('#explorar ' + id, e => e.offsetParent != null), que + ' a la vista en «Explora»');
  igual(
    await p.$eval('#cmp', e => e.getAttribute('aria-label')),
    'Compartir este sitio',
    'Compartir, como icono con nombre'
  );
});

prueba('Sellos «V» y rutas sobre zonas pisadas', async p => {
  await p.evaluate(() => {
    estadoApp.progreso.z.centro = 'v';
    todasLasZonas.forEach(pintarZona);
  });
  // De lejos no se ven los sellos; al acercar, sí
  await p.evaluate(() => {
    vistaMapa.w = 300;
    ajustarVista();
  });
  cierto(await p.$eval('#sg', e => getComputedStyle(e).display == 'none'), 'sin sellos de lejos');
  await p.evaluate(() => {
    vistaMapa = { x: 180, y: 220, w: 80, h: 80 };
    ajustarVista();
  });
  cierto(await p.$eval('#sg', e => getComputedStyle(e).display != 'none'), 'con sellos de cerca');
  // Con una ruta, las zonas pisadas se aclaran, sin sellos, y la ruta lleva borde blanco
  await p.click('#rt');
  await p.click('.tarjeta-ruta >> nth=0');
  cierto(await p.evaluate(() => document.body.classList.contains('con-ruta')), 'modo ruta');
  igual(await p.$eval('.z.v', e => getComputedStyle(e).fillOpacity), '0.35', 'zonas pisadas aclaradas');
  cierto(await p.$eval('#sg', e => getComputedStyle(e).display == 'none'), 'sin sellos con la ruta');
  cierto((await p.$$('.ruta-monumental .rt-borde')).length > 0, 'borde blanco de la ruta');
  // Contexto de la ruta: dificultad, desnivel, si es circular y dónde hay escaleras (perfil-rutas.js)
  const ficha = await p.$eval('#info', e => e.innerText);
  cierto(/Dificultad\s*Fácil/i.test(ficha), 'dificultad');
  cierto(/Desnivel\s*↗ \d+ m · ↘ \d+ m/i.test(ficha), 'desnivel');
  cierto(/Recorrido\s*De ida: acaba a/i.test(ficha), 'no es circular');
  cierto(ficha.includes('Accesibilidad: hay escaleras en los tramos'), 'escaleras');
  cierto(ficha.includes('con escaleras'), 'y en el tramo que las tiene');
});

prueba(
  'Estoy aquí (GPS)',
  async p => {
    await p.click('#zl');
    await llegaA(() => texto(p, '#nm'), 'Tejares', 'localiza la zona');
    cierto((await texto(p, '#here')).startsWith('Estás aquí'), 'aviso de que estás aquí');
    await p.click('.bt button[data-s=v]');
    igual(await p.evaluate(() => JSON.parse(localStorage.charro2).gv), ['tejares'], 'pisado con GPS');
  },
  { geolocation: { latitude: 40.9575, longitude: -5.697 }, permissions: ['geolocation'] }
);

prueba('Filtros combinables del mapa', async p => {
  const atenuadas = () => p.$$eval('#zg .z.fuera', a => a.length);
  igual(await atenuadas(), 0, 'sin filtros no se atenúa nada');
  await p.evaluate(() => marcarZona('tejares', 'v'));
  await p.click('#zc');
  // Solo «Sin pisar» y solo el sur: se combinan
  await p.click('#fmap [aria-label="Zonas"] button:nth-child(1)');
  await p.click('#fmap [aria-label="Zonas"] button:nth-child(2)');
  const sinPisarSur = await p.evaluate(
    () => zonas.filter(z => z.g == 4 && !estadoApp.progreso.z[z.id]).length
  );
  await p.evaluate(() => GRUPOS_FILTRO.forEach(([g]) => g != 4 && filtrosMapa.grupos.delete(g)));
  await p.evaluate(() => aplicarFiltrosMapa());
  igual(
    await p.$$eval('#zg .z:not(.fuera)', a => a.length),
    sinPisarSur,
    'quedan a la vista las zonas del sur sin pisar'
  );
  cierto(
    await p.evaluate(() => buscarZona('tejares').e.classList.contains('fuera')),
    'Tejares (pisada) se atenúa'
  );
  cierto(
    (await texto(p, '#fmap .fmap-r')).startsWith('Se ven ' + sinPisarSur + ' de '),
    'el resumen lo cuenta'
  );
  cierto(await p.$eval('#zc', e => e.classList.contains('filtrado')), 'el botón de capas avisa del filtro');
  // Monumentos: quitar «Iglesias» los quita del mapa
  await p.click('#fmap [aria-label="Monumentos"] button:nth-child(1)');
  cierto(
    await p.evaluate(() =>
      MONUMENTOS.filter(m => categoriaMonumento(m) == 'religioso').every(m => m.g.style.display == 'none')
    ),
    'sin iglesias en el mapa'
  );
  await p.click('#fmap .fmap-r button');
  igual(await atenuadas(), 0, '«Quitar filtros» lo deja como estaba');
  cierto(!(await p.$eval('#zc', e => e.classList.contains('filtrado'))), 'y el aviso se quita');
});

// --- Mapa vivo (mapa-vivo.js) ---------------------------------------------------
prueba('Mapa vivo: el río se mueve, se apaga en las capas y se recuerda', async p => {
  const pintado = () =>
    p.evaluate(() => {
      const { lienzo, ctx } = lienzoCapital;
      return ctx.getImageData(0, 0, lienzo.width, lienzo.height).data.some(v => v);
    });
  await hastaQue(() => p.evaluate(() => mapaVivo.fotogramas > 3), 'los fotogramas van pasando');
  cierto(await pintado(), 'hay agua en el lienzo');
  const [mapa, lienzo] = await p.evaluate(() =>
    [mapaSvg, lienzoCapital.lienzo].map(e => {
      const r = e.getBoundingClientRect();
      return [r.left, r.top, r.width, r.height].map(Math.round);
    })
  );
  igual(lienzo, mapa, 'el lienzo está justo encima del mapa');
  igual(
    await p.$eval('.lienzo-vivo', e => getComputedStyle(e).pointerEvents),
    'none',
    'y no se queda con los toques'
  );
  await p.click('#zc');
  await p.click('#mvb');
  igual(await p.getAttribute('#mvb', 'aria-pressed'), 'false', 'el interruptor lo apaga');
  cierto(!(await pintado()), 'y el lienzo queda limpio');
  igual(await p.evaluate(() => localStorage.getItem('charro-mapa-vivo')), '0', 'se recuerda');
});

prueba('Mapa vivo: al mover el mapa, el río va con él', async p => {
  await p.evaluate(() => {
    vistaMapa.x += 20;
    ajustarVista();
  });
  igual(
    await p.evaluate(() => vistaRio.x),
    await p.evaluate(() => vistaPintada.x),
    'mismo encuadre que el mapa'
  );
});

prueba(
  'Mapa vivo: con «menos movimiento» no se anima nada',
  async p => {
    await p.waitForTimeout(300);
    igual(await p.evaluate(() => mapaVivo.fotogramas), 0, 'ni un fotograma');
    cierto(await p.$eval('#mvb', e => e.hidden), 'y no hay nada que apagar');
  },
  {
    antes: () => {
      const original = window.matchMedia.bind(window);
      window.matchMedia = q =>
        q.includes('prefers-reduced-motion') ? { matches: true, addEventListener() {} } : original(q);
    }
  }
);

// --- Luz del día y tiempo que hace (luz-dia.js, clima.js) -------------------------
const opacidad = (p, clase) => p.$eval('#m .' + clase, e => +e.style.opacity);
prueba(
  'Luz del día: de noche el mapa se oscurece y se encienden las farolas',
  async p => {
    await hastaQue(() => p.$('.farolas.encendidas'), 'farolas encendidas');
    igual(await opacidad(p, 'luz-noche'), 1, 'con el velo de la noche');
    igual(await opacidad(p, 'luz-dorada'), 0, 'sin luz dorada');
    cierto((await p.$eval('.farolas .foco', e => e.getAttribute('d'))).split('M').length > 20, 'hay farolas');
    const colorLinde = () => p.$eval('.lim.linde', e => getComputedStyle(e).stroke);
    cierto(
      await p.evaluate(
        () =>
          document.querySelector('.luz-dia').compareDocumentPosition(document.querySelector('.lim.linde')) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ),
      'los límites entre barrios van encima del velo y de las farolas'
    );
    igual(await colorLinde(), 'rgb(240, 226, 184)', 'y en claro');
    await p.evaluate(() => abrirTiempo(5));
    cierto(!(await p.isVisible('.luz-dia')), 'en «Salamanca en el tiempo» no sale');
    cierto((await colorLinde()) != 'rgb(240, 226, 184)', 'y los límites, como de día');
    await p.evaluate(() => {
      cerrarFicha();
      ponerMapaVivo(false);
    });
    igual(await opacidad(p, 'luz-noche'), 0, 'sin mapa vivo, el mapa de siempre');
    cierto(!(await p.$('.farolas.encendidas')), 'y las farolas, apagadas');
  },
  { hash: '?luz=noche' }
);
prueba('Luz del día: de día no hay velo ni se dibujan las farolas', async p => {
  await hastaQue(() => p.evaluate(() => luzPuesta), 'puesta');
  igual([await opacidad(p, 'luz-noche'), await opacidad(p, 'luz-dorada')], [0, 0], 'sin velos');
  cierto(!(await p.$('.farolas path')), 'sin farolas');
});

const responderClima = codigo => p =>
  p.route(/^https:\/\/api\.open-meteo\.com\//, r => {
    p.pedidoClima = r.request().url();
    r.fulfill({
      contentType: 'application/json',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({
        current: { weather_code: codigo, temperature_2m: 8.4, wind_speed_10m: 10, wind_direction_10m: 250 }
      })
    });
  });
prueba(
  'El tiempo: si llueve en Salamanca, llueve en el mapa',
  async p => {
    await hastaQue(() => p.isVisible('.clima-ahora'), 'sale el cartelito');
    igual(await texto(p, '.clima-ahora'), 'Llueve · 8°', 'con los grados');
    cierto(
      p.pedidoClima.includes('latitude=40.965&longitude=-5.664'),
      'se pide el del centro, no el de la persona'
    );
    const lluvias = () =>
      p.evaluate(() => {
        let n = 0;
        const original = PINTAR_CLIMA.lluvia;
        PINTAR_CLIMA.lluvia = () => n++;
        pintarLienzoVivo(lienzoCapital);
        PINTAR_CLIMA.lluvia = original;
        return n;
      });
    igual(await lluvias(), 1, 'se pinta en el lienzo');
    await p.evaluate(() => abrirTiempo(4));
    cierto(!(await p.isVisible('.clima-ahora')), 'en «Salamanca en el tiempo», sin cartelito');
    igual(await lluvias(), 0, 'y sin la lluvia de hoy');
    await p.evaluate(() => cerrarFicha());
    await p.click('#zc');
    cierto((await texto(p, '#clima-panel')).includes('Open-Meteo'), 'y las capas dicen de dónde sale');
    await p.click('#mvb');
    cierto(!(await p.isVisible('.clima-ahora')), 'con el mapa vivo apagado, no');
  },
  { rutas: responderClima(63) }
);
prueba(
  'El tiempo: con el cielo despejado no se dibuja nada, y sin conexión tampoco',
  async p => {
    await hastaQue(() => p.evaluate(() => clima && clima.texto == 'despejado'), 'llega');
    cierto(!(await p.isVisible('.clima-ahora')), 'sin cartelito');
    await p.evaluate(() => {
      localStorage.setItem(
        CLAVE_CLIMA,
        JSON.stringify({ t: Date.now() - CLIMA_CADUCA - 1, actual: { weather_code: 63, temperature_2m: 5 } })
      );
      climaPedido = Date.now();
      return pedirClima();
    });
    igual(await p.evaluate(() => clima), null, 'lo de hace horas no vale');
  },
  { rutas: responderClima(0) }
);

prueba(
  'El tiempo: la niebla es clara hasta el borde, sin cercos grises',
  async p => {
    await hastaQue(() => p.isVisible('.clima-ahora'), 'hay niebla');
    const [r, g, b, a] = await p.evaluate(() => [
      ...leerColoresClima(performance.now()).banco.getContext('2d').getImageData(108, 64, 1, 1).data
    ]);
    cierto(a > 20 && a < 160, 'cerca del borde es difusa');
    cierto(Math.min(r, g, b) > 200, `y del color de la niebla: ${[r, g, b]}`);
  },
  { hash: '?tiempo=niebla' }
);

// --- Barrio conquistado (tinta.js) ----------------------------------------------------
prueba('Barrio conquistado: la tinta se extiende por la zona y luego queda su color', async p => {
  await p.evaluate(() => {
    abrirFicha('centro');
    marcarZona('centro', 'v');
  });
  cierto(await p.$('.tinta .tinta-mancha'), 'sale la mancha');
  await hastaQue(async () => !(await p.$('.tinta')), 'y al acabar se quita');
  igual(await p.evaluate(() => buscarZona('centro').e.getAttribute('style') || ''), '', 'sin estilos a mano');
  await sinTransiciones(p);
  igual(
    await p.evaluate(() => getComputedStyle(buscarZona('centro').e).fill),
    'rgb(168, 34, 28)',
    'la zona, en rojo vítor'
  );
  // Quitar la marca a medias la para
  await p.evaluate(() => {
    marcarZona('univ', 'v');
    marcarZona('univ', 'v');
  });
  await hastaQue(async () => !(await p.$('.tinta')), 'sin mancha si se quita la marca');
});

prueba(
  'Campanas: las torres repican y sueltan palomas',
  async p => {
    await hastaQue(() => p.evaluate(() => !!repique), 'suenan');
    const estado = await p.evaluate(() => ({ toques: repique.toques, torres: Object.keys(repique.palomas) }));
    cierto(estado.toques >= 1 && estado.toques <= 12, 'como la hora');
    cierto(estado.torres.includes('catedrales'), 'las de la catedral');
    await p.evaluate(() => {
      repique.inicio -= 60000;
    });
    await hastaQue(() => p.evaluate(() => !repique), 'y acaban');
    await p.evaluate(() => {
      ponerMapaVivo(false);
      repicar(3);
    });
    igual(await p.evaluate(() => repique), null, 'sin mapa vivo no tocan');
  },
  { hash: '?campanas=1' }
);
prueba('Marcador: al sumar un sitio, la cifra rueda y se queda la nueva', async p => {
  await p.evaluate(() => marcarZona('vidal', 'v'));
  igual(await p.$$eval('#cn .rodillo', rs => rs.map(r => r.dataset.tira)), ['0\n1'], 'del 0 al 1');
  igual(await texto(p, '#cn .cifra'), '1', 'el texto ya es el nuevo');
  await hastaQue(async () => !(await p.$('#cn .rodillos')), 'al acabar se quitan');
  await p.evaluate(() => marcarZona('vidal', null));
  igual(await p.$('#cn .rodillos'), null, 'al quitar no rueda');
});
