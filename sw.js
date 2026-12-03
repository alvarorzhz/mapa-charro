// Service worker: deja la app guardada en el móvil para que funcione sin conexión.
// VERSION y ARCHIVOS van vacíos en el repositorio: los rellena `node herramientas/version.js` al publicar.
const VERSION = '';
const CACHE = 'mapa-charro-v' + VERSION;
// <archivos>
const ARCHIVOS = [];
// </archivos>
const ESPERA_RED = 4000; // ms que se espera a la red antes de tirar de la copia guardada

// Lo que lleva ?v= (la huella de su contenido) y ya estaba guardado de la versión anterior es igual: se copia
// de allí en vez de bajarlo otra vez. Lo demás (index.html, iconos, manifest) se baja siempre
const copiaAnterior = async archivo => {
  if (!archivo.includes('?v=')) return null;
  for (const k of await caches.keys())
    if (k.startsWith('mapa-charro-') && k != CACHE) {
      const r = await (await caches.open(k)).match(archivo);
      if (r) return r;
    }
  return null;
};
self.addEventListener('install', e => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(c =>
        Promise.all(
          ARCHIVOS.map(async a => {
            const guardada = await copiaAnterior(a);
            if (guardada) return c.put(a, guardada);
            const res = await fetch(a, { cache: 'no-cache' });
            if (!res.ok) throw new Error('No se pudo guardar ' + a);
            return c.put(a, res);
          })
        )
      )
      .then(() => self.skipWaiting())
  );
});

// Borra las copias de versiones anteriores
self.addEventListener('activate', e => {
  e.waitUntil(
    caches
      .keys()
      .then(ks =>
        Promise.all(ks.filter(k => k.startsWith('mapa-charro-') && k != CACHE).map(k => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

// Solo se guardan respuestas buenas de esta web (nunca de otras ni redirecciones)
const guardar = (req, res) => {
  if (res && res.ok && res.type == 'basic' && !res.redirected) {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(req, copia));
  }
  return res;
};

const conLimite = (p, ms) =>
  new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error('tiempo')), ms);
    p.then(
      r => {
        clearTimeout(t);
        ok(r);
      },
      e => {
        clearTimeout(t);
        mal(e);
      }
    );
  });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method != 'GET') return;
  const url = new URL(req.url);

  // Las páginas: primero la red (para ver siempre la última versión) y, si no hay, la copia. La app (la
  // raíz o index.html) se guarda como index.html; las demás páginas (privacidad, tarjetas de zona) con su
  // propia dirección, para no servir nunca una en lugar de otra
  if (req.mode == 'navigate') {
    const esLaApp =
      url.origin == location.origin &&
      new URL('./', self.registration.scope).pathname == url.pathname.replace(/index\.html$/, '');
    const copia = esLaApp ? new Request('index.html') : new Request(url.origin + url.pathname);
    e.respondWith(
      conLimite(fetch(req), ESPERA_RED)
        .then(res => guardar(copia, res))
        .catch(() => caches.match(copia).then(guardada => guardada || caches.match('index.html')))
    );
    return;
  }

  // Las grabaciones (audio/) van siempre por la red: pesan, se piden a trozos (Range) y no hacen falta sin conexión
  if (url.origin == location.origin && /\/audio\//.test(url.pathname)) return;

  // Archivos de la app (llevan ?v= con la huella de su contenido, así que si cambian son otra dirección).
  // Las fotos se piden sin ?v= y se guardan con él (herramientas/version.js): se buscan sin mirarlo
  if (url.origin == location.origin) {
    const opciones = /\/img\//.test(url.pathname) ? { ignoreSearch: true } : undefined;
    e.respondWith(
      caches
        .open(CACHE)
        .then(c => c.match(req, opciones))
        .then(guardada => guardada || fetch(req).then(res => guardar(req, res)))
    );
  }
});
