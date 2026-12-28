// Pruebas · Fichas de zonas y monumentos, el buscador y marcar.
// Se pasan desde herramientas/pruebas.js (PRUEBAS_ZONA=fichas pasa solo estas).
const { prueba, igual, cierto, texto, hastaQue, sinTransiciones, llegaA } = require('./comun');

prueba('Nació en… en la ficha', async (p, url) => {
  await p.goto(url + '#labradores');
  await p.waitForTimeout(300);
  cierto(
    (await texto(p, '#nac')).startsWith('Nació: 1900–1935, en la etapa «Ensanche y barrios obreros»'),
    'con su etapa'
  );
  await p.click('#nac button');
  igual(await texto(p, '#nm'), 'Ensanche y barrios obreros', 'el enlace abre esa etapa');
  igual(await p.evaluate(() => location.hash), '#tiempo/6', 'con su dirección');
  await p.goto(url + '#vidal');
  await p.waitForTimeout(300);
  cierto(!!(await p.$('#nac a[href^="https://"]')), 'con la fuente cuando no viene de la ficha');
  await p.goto(url + '#marin');
  await p.waitForTimeout(300);
  cierto((await texto(p, '#nac')).includes('aún no está documentada'), 'sin fecha, lo dice');
  await p.goto(url + '#monumento/catedrales');
  await hastaQue(() => p.$eval('#nac', e => e.hidden), 'no sale en otras fichas');
});

prueba('Buscador', async p => {
  const resultados = () => p.$$eval('#sr button', bs => bs.map(b => b.textContent));
  await p.fill('#q', 'catedral');
  cierto((await resultados())[0].startsWith('Catedrales Nueva y Vieja'), 'monumentos');
  await p.fill('#q', 'muralla');
  cierto(
    (await resultados()).some(t => t.includes('Salamanca en el tiempo')),
    'etapas de la historia'
  );
  await p.fill('#q', 'rana');
  cierto(
    (await resultados())[0].startsWith('Universidad') && (await resultados())[0].includes('Curiosidad'),
    'palabras de las curiosidades, antes que lo que solo lo lleva en medio (Fuente Serrana)'
  );
  // Al pulsar fuera se recogen; al volver a la caja, vuelven
  await p.click('h1');
  igual(await p.$$eval('#sr button', b => b.length), 0, 'se recogen al pulsar fuera');
  await p.focus('#q');
  cierto((await resultados()).length > 0, 'vuelven al volver a la caja');
  await p.fill('#q', 'garrido norte');
  igual((await resultados())[0].split(/Zona/)[0], 'Garrido Norte', 'varias palabras');
  await p.fill('#q', 'chamberri');
  cierto(
    (await texto(p, '#sr')).startsWith('¿Querías decir…?') && (await resultados())[0].startsWith('Chamberí'),
    '¿Querías decir…?'
  );
  await p.fill('#q', 'ciudad rodirgo');
  cierto(
    (await texto(p, '#sr')).startsWith('¿Querías decir…?') &&
      (await resultados())[0].startsWith('Ciudad Rodrigo'),
    'perdona erratas y lo más parecido sale primero (ciudad rodirgo → Ciudad Rodrigo)'
  );
  cierto((await resultados()).length > 1, 'con erratas, varios parecidos');
  await p.fill('#q', 'PENARANDA');
  cierto((await resultados())[0].startsWith('Peñaranda'), 'sin tildes ni mayúsculas (PENARANDA → Peñaranda)');
  // Con flechas y Intro, y luego aparece en recientes
  await p.fill('#q', 'tejares');
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Enter');
  igual(await texto(p, '#nm'), 'Tejares', 'flechas e Intro abren el resultado');
  await p.click('#x');
  await p.focus('#q');
  cierto((await texto(p, '#sr')).startsWith('Búsquedas recientes'), 'búsquedas recientes con la caja vacía');
  cierto((await resultados())[0].startsWith('Tejares'), 'con lo último elegido');
  // Una pedanía lleva a su municipio en la pestaña Provincia
  const pedania = await p.evaluate(() => pedanias[0].n);
  await p.fill('#q', pedania);
  await p.click('#sr button');
  igual(await p.evaluate(() => estadoApp.pestana), 'prov', 'pedanía, en Provincia');
});

prueba('Con ratón: globo, «/» y atajos', async p => {
  const escritorio = await p.evaluate(() => esEscritorio());
  // Globo con el nombre al pasar por una zona
  // Un punto de la zona que no tape ningún rótulo
  const caja = await p.evaluate(() => {
    const z = buscarZona('prosperidad');
    document.querySelector('.mw').scrollIntoView({ block: 'center' });
    const r = z.e.getBoundingClientRect();
    for (let i = 1; i < 10; i++)
      for (let j = 1; j < 10; j++) {
        const x = r.x + (r.width * i) / 10,
          y = r.y + (r.height * j) / 10;
        if (document.elementFromPoint(x, y) == z.e) return { x, y };
      }
  });
  await p.mouse.move(caja.x, caja.y);
  await p.mouse.move(caja.x + 2, caja.y + 2);
  cierto(!(await p.$eval('.globo', e => e.hidden)), 'aparece el globo');
  cierto((await texto(p, '.globo')).startsWith('ProsperidadSin pisar'), 'dice el nombre y cómo está la zona');
  await p.mouse.move(2, 2);
  cierto(await p.$eval('.globo', e => e.hidden), 'se va al salir del mapa');
  // Por el fondo, el nombre del término o del municipio vecino; al pulsarlo, un aviso con él
  const vecino = await p.evaluate(() => {
    Object.assign(vistaMapa, { x: 0, y: 0, w: 400, h: 480 }); // el mapa entero, con los vecinos a la vista
    ajustarVista();
    document.querySelector('.mw').scrollIntoView({ block: 'center' });
    const r = $('#m').getBoundingClientRect();
    for (let i = 1; i < 20; i++)
      for (let j = 1; j < 20; j++) {
        const x = r.x + (r.width * i) / 20,
          y = r.y + (r.height * j) / 20,
          m = document.elementFromPoint(x, y) == $('#m') && municipioFondoEn(x, y);
        if (m && m.n != 'Término de Salamanca') return { x, y, n: m.n };
      }
  });
  await p.mouse.move(vecino.x - 1, vecino.y - 1);
  await p.mouse.move(vecino.x, vecino.y);
  cierto(
    (await texto(p, '.globo')).startsWith(vecino.n + 'Municipio vecino'),
    'globo con el municipio vecino'
  );
  await p.mouse.click(vecino.x, vecino.y);
  cierto((await texto(p, '#ts')).startsWith(vecino.n), 'al pulsarlo, aviso con su nombre');
  // «/» lleva al buscador
  await p.click('h1');
  await p.keyboard.press('/');
  igual(await p.evaluate(() => document.activeElement.id), 'q', '«/» enfoca el buscador');
  // Atajos a la vista, solo en escritorio
  igual(await p.$eval('.atajos', e => getComputedStyle(e).display != 'none'), escritorio, 'línea de atajos');
});

prueba('Barrios nuevos y otros nombres', async p => {
  for (const id of ['ciudadjardin', 'huertaotea', 'salasbajas'])
    cierto(await p.evaluate(id => !!buscarZona(id).e, id), 'en el mapa: ' + id);
  // Un nombre popular lleva a su barrio, y la ficha lo dice
  await p.fill('#q', 'las claras');
  await p.press('#q', 'Enter');
  igual(await texto(p, '#nm'), 'San Cristóbal', 'el buscador encuentra los otros nombres');
  igual(await texto(p, '#otros'), 'También: Las Claras', 'la ficha los muestra');
  await p.fill('#q', 'huerta otea');
  await p.press('#q', 'Enter');
  igual(await texto(p, '#nm'), 'Huerta Otea', 'barrio nuevo');
  cierto(await p.$eval('#otros', e => e.hidden), 'sin otros nombres, no sale la línea');
  cierto(
    (await texto(p, '#ap')).includes('límite en el mapa es aproximado'),
    'avisa de que su límite es aproximado'
  );
});

prueba('Buscar, abrir ficha y marcar', async p => {
  await p.fill('#q', 'tejares');
  await p.press('#q', 'Enter');
  igual(await texto(p, '#nm'), 'Tejares', 'ficha abierta');
  igual(await p.evaluate(() => location.hash), '#tejares', 'enlace');
  await p.click('.bt button[data-s=v]');
  igual(
    await texto(p, '#cn'),
    `1 de ${await p.evaluate(() => todasLasZonas.length)} zonas pisadas`,
    'contador tras marcar'
  );
  // Al subir, la cifra entra animada y la barra lleva un brillo (el texto ya es el final desde el principio)
  cierto(
    await p.evaluate(() => {
      const anim = e => e.getAnimations().length > 0 || e.classList.contains('rodando');
      return (
        anim(document.querySelector('#cn .cifra')) ||
        !matchMedia('(prefers-reduced-motion: no-preference)').matches
      );
    }),
    'la cifra de zonas pisadas se anima al subir'
  );
  await llegaA(
    () => p.$eval('#cn .cifra', e => e.classList.contains('rodando')),
    false,
    'y la animación se quita al acabar'
  );
  igual(
    await p.evaluate(() => JSON.parse(localStorage.charro2).z),
    { tejares: 'v' },
    'guardado en el navegador'
  );
  await p.reload();
  igual(
    await texto(p, '#cn'),
    `1 de ${await p.evaluate(() => todasLasZonas.length)} zonas pisadas`,
    'sigue tras recargar'
  );
});

prueba('Ficha sin apartados vacíos y panel del móvil', async (p, url) => {
  await p.goto(url + '#platina');
  cierto(await p.$eval('#hl', e => e.hidden), 'sin leyendas no sale el apartado Leyenda');
  await p.goto(url + '#centro');
  cierto(!(await p.$eval('#hl', e => e.hidden)), 'con leyendas sí sale');
  if (!(await p.evaluate(() => esEscritorio()))) {
    const alto = () => p.$eval('#sh', e => e.getBoundingClientRect().height);
    const antes = await alto();
    await p.click('#asa');
    await p.waitForTimeout(400);
    cierto((await alto()) > antes, 'el asa agranda el panel');
  }
});

prueba('La ficha del móvil sigue al dedo', async (p, url) => {
  if (await p.evaluate(() => esEscritorio())) return;
  await p.goto(url + '#centro');
  await p.waitForSelector('#sh.o');
  await sinTransiciones(p);
  const alto = () => p.$eval('#sh', e => e.getBoundingClientRect().height);
  const arriba = () => p.$eval('#sh', e => e.getBoundingClientRect().top);
  const grande = () => p.$eval('#sh', e => e.classList.contains('grande'));
  const { x, y } = await p.$eval('#asa', e => {
    const r = e.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  const antes = await alto();
  // Despacio hacia arriba: la hoja crece con el dedo y, pasada la mitad, se queda grande
  await p.mouse.move(x, y);
  await p.mouse.down();
  await p.mouse.move(x, y - 60, { steps: 6 });
  cierto(
    Math.abs((await alto()) - (antes + 60)) < 3,
    'mientras se arrastra, crece lo mismo que sube el dedo'
  );
  await p.mouse.move(x, y - 250, { steps: 10 });
  await p.waitForTimeout(150);
  await p.mouse.up();
  await sinTransiciones(p);
  cierto(await grande(), 'al soltarla arriba se queda grande');
  cierto((await arriba()) >= 12, 'grande, no llega hasta arriba del todo');
  // Hacia abajo desde arriba: vuelve a la altura pequeña
  const y2 = (await arriba()) + 10;
  await p.mouse.move(x, y2);
  await p.mouse.down();
  await p.mouse.move(x, y2 + 300, { steps: 10 });
  await p.waitForTimeout(150);
  await p.mouse.up();
  await sinTransiciones(p);
  cierto(!(await grande()) && (await p.$eval('#sh', e => e.classList.contains('o'))), 'baja a la pequeña');
  // Desde el contenido, con el dedo: hacia arriba la agranda sin desplazar el texto
  const toque = (tipo, cy) =>
    p.$eval(
      '#sh .sb',
      (sb, [tipo, cy]) => {
        const t = new Touch({ identifier: 1, target: sb, clientX: 100, clientY: cy });
        const e = new TouchEvent(tipo, {
          touches: tipo == 'touchend' ? [] : [t],
          changedTouches: [t],
          bubbles: true,
          cancelable: true
        });
        sb.dispatchEvent(e);
        return e.defaultPrevented;
      },
      [tipo, cy]
    );
  const y3 = (await p.$eval('#sh .sb', e => e.getBoundingClientRect().top)) + 40;
  await toque('touchstart', y3);
  for (let i = 1; i <= 10; i++) cierto(await toque('touchmove', y3 - i * 30), 'la hoja se lleva el gesto');
  await p.waitForTimeout(150);
  await toque('touchend', y3 - 300);
  await sinTransiciones(p);
  cierto(await grande(), 'arrastrando el contenido hacia arriba se agranda');
  igual(await p.$eval('#sh .sb', e => e.scrollTop), 0, 'sin desplazar el texto');
  // Ya grande, con el texto desplazado, hacia abajo se desplaza el texto (no la hoja)
  await p.$eval('#sh .sb', e => (e.scrollTop = 200));
  await toque('touchstart', y3);
  cierto(!(await toque('touchmove', y3 + 20)), 'con el texto bajado, lo desplaza el navegador');
  await toque('touchend', y3 + 20);
  // Lanzada hacia abajo desde la pequeña con el ratón en el asa: se cierra
  await p.$eval('#sh .sb', e => (e.scrollTop = 0));
  await p.evaluate(() => $('#sh').classList.remove('grande'));
  await sinTransiciones(p);
  const y4 = (await arriba()) + 10;
  await p.mouse.move(x, y4);
  await p.mouse.down();
  await p.mouse.move(x, y4 + 200, { steps: 2 });
  await p.mouse.up();
  await hastaQue(() => p.$eval('#sh', e => !e.classList.contains('o')), 'lanzada hacia abajo, se cierra');
});

prueba('Los avisos no tapan la ficha', async (p, url) => {
  await p.goto(url + '#centro');
  await p.waitForSelector('#sh.o');
  await sinTransiciones(p);
  await p.evaluate(() => aviso('Prueba de aviso'));
  await sinTransiciones(p);
  const { aviso: abajoAviso, techo } = await p.evaluate(() => ({
    aviso: $('#ts').getBoundingClientRect().bottom,
    techo: (esEscritorio() ? $('#sh .bt') : $('#sh')).getBoundingClientRect().top
  }));
  cierto(abajoAviso <= techo, 'el aviso queda por encima (en el móvil, de toda la ficha)');
});

prueba('Botón charro: celebra el barrio completo y el logro, sin estorbar', async (p, url) => {
  await p.clock.install();
  // Sancti Spiritus tiene un solo monumento, su iglesia: vista la iglesia, pisar el barrio lo completa
  await p.goto(url + '#monumento/spiritus');
  await p.click('.bt button[data-s=v]');
  await p.clock.runFor(6000); // que pase lo que celebre el primer monumento
  await p.evaluate(() => document.querySelectorAll('.celebracion-charra').forEach(e => e.remove()));
  await p.goto(url + '#sancti');
  await p.click('.bt button[data-s=v]');
  cierto(!(await p.$('.celebracion-charra')), 'no tapa el aviso del vítor');
  await p.clock.runFor(2200);
  igual(await p.$eval('.celebracion-charra', e => e.getAttribute('role')), 'status', 'lo lee el lector');
  igual(await p.$$eval('.celebracion-charra .hilo', a => a.length), 20, 'doce pétalos y ocho lazos');
  cierto(
    await p.$eval('.celebracion-charra', e => getComputedStyle(e).pointerEvents == 'none'),
    'no recibe toques: no estorba'
  );
  // Van uno detrás de otro; un toque en cualquier sitio cierra el que está y sale el siguiente
  const vistos = [];
  for (let i = 0; i < 6 && (await p.$('.celebracion-charra')); i++) {
    vistos.push(
      await p.$eval(
        '.celebracion-charra',
        e =>
          (e.classList.contains('grande') ? 'grande: ' : 'pequeño: ') + e.querySelector('strong').textContent
      )
    );
    await p.mouse.click(5, 5);
    await p.clock.runFor(300);
  }
  const barrio = vistos.indexOf('pequeño: ' + (await p.evaluate(() => zonas.find(z => z.id == 'sancti').n))),
    logro = vistos.indexOf('grande: Primer vítor');
  cierto(
    barrio >= 0 && logro > barrio,
    'el barrio completo en pequeño y luego el logro en grande: ' + vistos
  );
  // Sin tocar, se va solo
  await p.evaluate(() =>
    celebrarConBotonCharro({ tipo: 'logro', titulo: 'Logro conseguido', texto: 'Prueba' })
  );
  cierto(await p.$('.celebracion-charra.grande'), 'sale');
  await p.clock.runFor(3600);
  cierto(!(await p.$('.celebracion-charra')), 'y se va solo');
});

prueba('Monumentos', async (p, url) => {
  await p.goto(url + '#monumento/catedrales');
  igual(await texto(p, '#nm'), 'Catedrales Nueva y Vieja', 'abre el monumento');
  cierto((await p.$$('#info .dato')).length >= 2, 'datos clave');
  igual(
    await p.$$eval('.bt button', a => a.map(b => (b.hidden ? '' : b.textContent || 'compartir'))),
    ['He estado aquí', '', 'compartir'],
    'He estado aquí y Compartir'
  );
  // Visitarlo cuenta para los logros de monumentos, y se puede deshacer
  await p.click('.bt button[data-s=v]');
  igual(await p.evaluate(() => estadoApp.progreso.j.mo), ['catedrales'], 'visitado');
  cierto(
    await p.evaluate(() => calcularLogros().find(a => a.id == 'mo5').c == 1),
    'suma al logro de monumentos'
  );
  await p.click('.bt button[data-s=v]');
  await p.click('#ts button');
  igual(await p.evaluate(() => estadoApp.progreso.j.mo), ['catedrales'], 'quitar se deshace');
  await p.click('#nb button');
  igual(await p.evaluate(() => location.hash), '#univ', 'Ver el barrio');
  cierto((await p.$$('#mz button')).length >= 3, 'monumentos del barrio');
  await p.click('#x');
  await p.click('#zc');
  await p.click('#mb');
  igual(await p.$eval('#mon', e => e.style.display), 'none', 'el interruptor oculta los monumentos');
});

prueba('Fichas: para seguir explorando', async (p, url) => {
  const filas = () =>
    p.$$eval('#rel .rel-fila', fs =>
      fs.map(f => [f.querySelector('.rel-t').textContent, f.querySelectorAll('button,.rel-etq').length])
    );
  // Monumento: la ruta que pasa (con su parada) y lo que hay cerca, con distancia calculada
  await p.goto(url + '#monumento/catedrales');
  const mo = await filas();
  igual(mo[0], ['En la ruta:', 1], 'la ruta monumental');
  cierto((await texto(p, '#rel')).includes('parada 5 de 9'), 'con su número de parada');
  cierto(
    mo.some(f => f[0] == 'Cerca, en línea recta:' && f[1] >= 1),
    'monumentos cercanos'
  );
  cierto(
    mo.some(f => f[0] == 'En «Salamanca en el tiempo»:'),
    'y su etapa de la historia'
  );
  const cercano = await p.evaluate(() => {
    const fila = [...document.querySelectorAll('#rel .rel-fila')].find(f =>
        f.textContent.includes('Cerca, en')
      ),
      boton = fila.querySelector('button'),
      id = MONUMENTOS.find(m => boton.textContent.includes(m.n)).id;
    boton.click();
    return id;
  });
  igual(await p.evaluate(() => location.hash), '#monumento/' + cercano, 'y se abren');
  // Zona: rutas a pie y parques dentro de su límite; los monumentos visitados, con ✓
  await p.evaluate(() => {
    ponerVisita({ tipo: 'mo', id: 'catedrales', n: 'Catedrales' }, true);
    abrirFicha('univ');
  });
  cierto((await texto(p, '#rel')).includes('Ruta monumental'), 'la ruta que pasa por el barrio');
  cierto((await texto(p, '#mz')).includes('Catedrales Nueva y Vieja ✓'), 'monumento visitado marcado');
  // En la zona van abajo, tras curiosidades, leyenda y dónde comer, en líneas plegadas con su número
  cierto(
    await p.evaluate(() =>
      ['#mz', '#culf', '#rel'].every(
        s => $('#eat').compareDocumentPosition($(s)) & Node.DOCUMENT_POSITION_FOLLOWING
      )
    ),
    'monumentos, cultura y rutas, debajo de lo principal'
  );
  igual(
    await p.$$eval('#mz details, #culf details, #rel details', ds =>
      ds.map(d => [
        d.open,
        [...d.querySelectorAll('summary span')]
          .map(s => s.textContent)
          .join('|')
          .replace(/\d+/g, 'N')
      ])
    ),
    [
      [false, 'Monumentos|N|N ✓'],
      [false, 'Cultura y tradiciones|N'],
      [false, 'Rutas a pie que pasan por aquí|N'],
      [false, 'Aquí hubo|N']
    ],
    'plegados, con cuántos hay y cuántos visitados'
  );
  // Dónde comer, también en una línea plegada, la primera de ellas
  igual(
    await p.evaluate(() => [
      $('#eat details').open,
      $('#eat summary').textContent == 'Dónde comer' + DONDE_COMER.univ.length
    ]),
    [false, true],
    'dónde comer, plegado y con cuántos sitios'
  );
  cierto(!(await texto(p, '#idx')).includes('Dónde comer'), 'y ya no sale en el índice de la ficha');
  await p.evaluate(() => abrirFicha('arrabal'));
  cierto((await texto(p, '#rel')).includes('Parque Elio Antonio de Nebrija'), 'sus parques');
  await p.evaluate(() => abrirFicha('garridosur'));
  cierto(await p.$eval('#rel', e => e.hidden), 'sin nada relacionado, no sale');
  // Pueblo: qué ver (paradas de las rutas, con su tiempo de visita), rutas en coche, pedanías, foto y cercanos
  await p.goto(url + '#pueblo/la-alberca');
  const pu = await filas();
  igual(
    pu.map(f => f[0]),
    [
      'Qué ver:',
      'Rutas en coche que pasan por aquí:',
      'En «Salamanca en el tiempo»:',
      'Otros pueblos cerca, en línea recta:'
    ],
    'apartados del pueblo'
  );
  cierto(
    await p.evaluate(
      () => !!($('#rel').compareDocumentPosition($('#hc')) & Node.DOCUMENT_POSITION_FOLLOWING)
    ),
    'en el pueblo, «Qué ver» sigue arriba'
  );
  cierto((await texto(p, '#rel')).includes('unos 90 min'), 'tiempo de visita de los datos de la ruta');
  cierto((await texto(p, '#info .peds')).includes('Las Batuecas'), 'nombres de las pedanías');
  cierto(!(await p.$eval('#ph', e => e.hidden)), 'con foto (de la parada de la ruta)');
  cierto((await texto(p, '#pc')).includes('Wikimedia Commons'), 'y su autoría');
  await p.click('#rel button');
  igual(await p.evaluate(() => location.hash), '#ruta-sierra-francia/2', 'Qué ver abre la parada');
  cierto(
    (await texto(p, '#nb')).includes('Ver la ficha de La Alberca'),
    'y la parada lleva de vuelta al pueblo'
  );
  // Un sitio propio de una ruta a pie lleva a su barrio
  await p.goto(url + '#ruta-murales/3');
  cierto((await texto(p, '#nb')).includes('Ver Barrio del Oeste'), 'el mural lleva a su barrio');
});

prueba('Horario y precio de los monumentos («Visitar»)', async (p, url) => {
  await p.goto(url + '#monumento/catedrales');
  await p.waitForSelector('#sh.o');
  const visita = await texto(p, '#info .visita');
  cierto(visita.includes('Horario') && visita.includes('Entrada'), 'las Catedrales, con horario y entrada');
  cierto(visita.includes('10 €') && visita.includes('Gratis:'), 'con precio y cuándo es gratis');
  cierto(
    await p.$eval('#info .visita .fte a', a => a.href == FUENTE_VISITAS.url && a.target == '_blank'),
    'y la fuente oficial, en otra pestaña'
  );
  // Un espacio abierto, uno cerrado y uno sin datos de visita
  await p.evaluate(() => abrirMonumento('plazamayor'));
  cierto((await texto(p, '#info .visita')).includes('Espacio abierto'), 'la Plaza Mayor, siempre abierta');
  await p.evaluate(() => abrirMonumento('museo-salamanca'));
  cierto(
    (await texto(p, '#info .visita')).includes('Cerrado temporalmente'),
    'el Museo de Salamanca, cerrado'
  );
  await p.evaluate(() => abrirMonumento('helmantico'));
  igual(await p.$$eval('#info .visita', l => l.length), 0, 'el Helmántico no lleva «Visitar»');
  // Cada monumento nuevo con su ficha, su foto y su horario
  await p.evaluate(() => abrirMonumento('sanmartin'));
  cierto((await texto(p, '#info .visita')).includes('3 €'), 'San Martín, con su entrada');
  cierto(await p.isVisible('#ph'), 'y su foto');
});

prueba('Fotos de monumentos y pueblos, y sitios de la ciudad de hoy', async (p, url) => {
  // Todos los monumentos tienen foto con autor y licencia, salvo los que no la tienen libre en Commons
  // (hoy: La Aldehuela, el Museo Taurino y los cines Van Dyck)
  const sinFoto = await p.evaluate(() => MONUMENTOS.filter(m => !fotoDeMonumento(m)).map(m => m.id));
  cierto(sinFoto.length <= 3, 'casi todos los monumentos con foto (faltan: ' + sinFoto.join(', ') + ')');
  await p.goto(url + '#monumento/catedrales');
  await p.waitForSelector('#sh.o');
  cierto(await p.isVisible('#ph'), 'las Catedrales, con su foto');
  cierto((await texto(p, '#pc')).includes('Foto: Zarateman · CC0'), 'y su autoría');
  // Foto grande (3:2, hasta 240 px de alto) que entra con un fundido y no se queda a medias
  const foto = await p.$eval('#ph', e => ({
    alto: e.getBoundingClientRect().height,
    ancho: e.getBoundingClientRect().width
  }));
  cierto(
    foto.alto > 160 && foto.alto <= 241,
    'la foto de la ficha es grande (' + Math.round(foto.alto) + ' px)'
  );
  cierto(foto.alto <= foto.ancho, 'y apaisada');
  await llegaA(
    () => p.$eval('#ph', e => e.classList.contains('cargando')),
    false,
    'la foto termina de entrar'
  );
  // Un sitio de la ciudad de hoy: se presenta como sitio, no como monumento
  await p.evaluate(() => abrirMonumento('estacion-tren'));
  cierto((await texto(p, '#k')).startsWith('Sitio · '), 'la estación es un sitio');
  cierto((await texto(p, '#info')).includes('1877'), 'con su historia');
  // Pueblo con foto propia y pueblo nuevo con ficha
  await p.goto(url + '#pueblo/penaranda-de-bracamonte');
  await p.waitForSelector('#sh.o');
  cierto(await p.isVisible('#ph'), 'Peñaranda, con foto');
  await p.goto(url + '#pueblo/la-fregeneda');
  await p.waitForSelector('#sh.o');
  igual(await texto(p, '#nm'), 'La Fregeneda', 'ficha nueva de La Fregeneda');
  cierto((await texto(p, '#rel')).includes('Qué ver'), 'con lo que se ve allí en las rutas');
});

prueba('Las estaciones y los cines salen como «Sitio» en el buscador', async p => {
  await p.fill('#q', 'estación de tren');
  await p.waitForTimeout(200);
  cierto((await texto(p, '#sr')).includes('Sitio ·'), 'dice «Sitio»');
  await p.fill('#q', 'catedral nueva');
  await p.waitForTimeout(200);
  cierto((await texto(p, '#sr')).includes('Monumento ·'), 'y los monumentos, «Monumento»');
});

// --- Cómo entra la ficha (ficha-entrada.js) ----------------------------------------
prueba('Ficha: la foto sale en su sitio y las curiosidades entran una a una', async p => {
  await p.evaluate(() => {
    window.sueltas = 0;
    new MutationObserver(l =>
      l.forEach(m => m.addedNodes.forEach(n => n.nodeName == 'IMG' && window.sueltas++))
    ).observe(document.body, { childList: true });
    abrirFicha('centro');
  });
  await hastaQue(
    () => p.$eval('#ph', e => e.naturalWidth > 0 && getComputedStyle(e).opacity == '1'),
    'la foto acaba puesta'
  );
  igual(await p.evaluate(() => window.sueltas), 0, 'sin ninguna copia volando por la página');
  igual(await p.$eval('#ph', e => getComputedStyle(e).translate), 'none', 'ni se mueve de su sitio');
  await p.$eval('#cu', e => e.scrollIntoView());
  await hastaQue(
    () => p.$eval('#cu p', e => getComputedStyle(e).opacity == '1' && !e.getAnimations().length),
    'la curiosidad acaba puesta'
  );
});

// --- La cenefa de bordado (cenefa.js) ----------------------------------------------
prueba('Ficha: al sacar un barrio o un pueblo asoma la cenefa, se borda y se guarda', async p => {
  const hay = () => p.$$eval('.cenefa', c => c.length);
  await p.evaluate(() => abrirFicha('centro'));
  igual(await hay(), 1, 'en un barrio');
  cierto(
    await p.$eval('.cenefa', e => e.ariaHidden == 'true' && getComputedStyle(e).pointerEvents == 'none'),
    'sin lector ni toques'
  );
  await p.evaluate(() => abrirPueblo(PROVINCIA.m.find(m => m.n == 'La Alberca')));
  igual(await hay(), 1, 'al pasar a un pueblo, solo la suya');
  await hastaQue(async () => (await hay()) == 0, 'se guarda sola');
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.evaluate(() => abrirFicha('centro'));
  igual(await hay(), 0, 'con menos movimiento no sale');
});

// --- Rutas que se dibujan (ruta-animada.js) ---------------------------------------
prueba('Ruta a pie: el camino se dibuja solo con el caminante, y al acabar queda entero', async p => {
  const caminos = () =>
    p.evaluate(() =>
      dibujosRutas[rutaElegida].trazos.map(t => t.trazo.style.display + t.trazo.getAttribute('d'))
    );
  await p.evaluate(() => activarRuta(true, 0));
  const enteros = await caminos();
  await p.evaluate(() => abrirRuta(0));
  cierto(await p.$('#caminante .caminante'), 'sale el caminante');
  cierto(
    (await caminos()).every(c => c.startsWith('none')),
    'con el camino por dibujar'
  );
  await hastaQue(async () => !(await caminos())[0].startsWith('none'), 'que se va trazando');
  await p.evaluate(() => pararRutaAnimada());
  igual(await caminos(), enteros, 'al parar queda entero');
  cierto(!(await p.$('.caminante')), 'y sin caminante');
  // De una parada a la siguiente, llega andando con la ruta ya dibujada
  await p.evaluate(() => abrirParada(2));
  cierto(await p.$('.caminante'), 'llega andando');
  igual(await caminos(), enteros, 'con el camino entero');
  await hastaQue(async () => !(await p.$('.caminante')), 'y se va');
});
prueba('Ruta en coche: el coche recorre el mapa de la ficha y no estorba al cambiar de ficha', async p => {
  await p.evaluate(() => abrirRutaProvincia(0));
  cierto(await p.$('.mapa-ruta-prov .coche-ruta'), 'sale el coche');
  await p.evaluate(() => abrirFicha('centro'));
  await hastaQue(() => p.evaluate(() => !rutaEnMarcha), 'al abrir otra ficha, se para');
});

// --- La rana de las fotos (rana.js) -------------------------------------------------
prueba(
  'Rana: asoma en la foto, salta al tocarla y se cuenta',
  async p => {
    await p.evaluate(() => localStorage.removeItem('charro-rana'));
    await p.evaluate(() => abrirFicha('centro'));
    await p.waitForSelector('.rana-boton', { state: 'attached' });
    await p.$eval('.rana-boton', b => b.click());
    cierto(!(await p.$('.rana-boton')), 'ya no asoma');
    cierto((await texto(p, '#ts')).includes('¡Croac!'), 'croa');
    igual(await p.evaluate(() => leerRanas().n), 1, 'y se apunta');
    await hastaQue(async () => !(await p.$('.rana-saltando')), 'el salto acaba y se recoge');
    igual(await p.evaluate(() => estadoApp.progreso.f), 0, 'no es la rana del mapa');
    // Con la foto casi fuera por arriba también salta
    const pasos = await p.evaluate(() => {
      saltarRana({ left: 40, top: 4, width: 58 });
      const [salto] = document.querySelector('.rana-saltando').getAnimations();
      return salto.effect.getKeyframes().map(k => k.transform);
    });
    cierto(pasos.length > 10 && pasos.every(t => t && !t.includes('NaN')), 'el salto tiene todos sus pasos');
  },
  { hash: '?rana=1' }
);

prueba('Cielo de Salamanca: se encienden una a una en la ficha de la Universidad', async p => {
  await p.evaluate(() => abrirMonumento('universidad'));
  igual((await p.$$('.cielo .constelacion')).length, 14, 'las 14');
  await p.$eval('.cielo svg', e => e.scrollIntoView({ block: 'center' }));
  const encendidas = () => p.$$eval('.cielo .encendida', es => es.length);
  await hastaQue(async () => (await encendidas()) == 2, 'primero una y luego otra');
  igual(await texto(p, '.rotulo-cielo'), 'Virgo · signo del Zodiaco', 'dice cuál es');
  await p.$eval('.cielo .constelacion:last-of-type', g => g.dispatchEvent(new MouseEvent('click')));
  igual(await encendidas(), 14, 'al tocar una, todas');
  igual(await texto(p, '.rotulo-cielo'), 'Corona Austral · constelación del sur', 'y dice cuál es');
  await p.evaluate(() => abrirMonumento('clerecia'));
  igual(await p.$('.cielo'), null, 'solo en la suya');
});
