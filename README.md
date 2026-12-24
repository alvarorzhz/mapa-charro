# Mapa charro de Salamanca

App web para ir marcando los barrios de Salamanca y los pueblos de su provincia: curiosidades, leyendas, monumentos, rutas a pie y en coche, dónde comer, palabras charras y un juego para adivinar zonas. Es un proyecto personal y sin ánimo de lucro.

- Web: https://alvarorzhz.github.io/mapa-charro/
- También funciona dentro de Claude, como artefacto, con el mismo código.
- Privacidad: [privacidad.html](privacidad.html)

## Qué tiene

- **Capital:** 50 barrios y 12 pueblos de alrededor con su ficha (curiosidades, leyendas, fotos, dónde comer), 45 monumentos con su horario y precio, parques y carreteras. Mantén pulsado un barrio para ver una tarjetita con su foto y una curiosidad sin abrir la ficha.
- **Provincia:** los 361 municipios con sus pedanías y sus habitantes (INE, y su población en los censos desde 1842), 110 pueblos con ficha, autovías y nacionales.
- **Mapa en 3D:** la provincia con su relieve y vuelos preparados (la Peña de Francia, las Arribes…) o de pueblo en pueblo por los tuyos («Mis pueblos»), y la capital con el centro histórico en piedra, las catedrales y la Clerecía con sus tejados, la Plaza Mayor con sus soportales y los puentes.
- **Rutas:** 4 a pie por la ciudad y 7 en coche por la provincia, con su mapa, sus tiempos, dificultad, desnivel y escaleras, y el seguimiento «La he hecho» / «La quiero hacer».
- **Salamanca en el tiempo:** 12 etapas, del castro vetón a la ciudad de hoy, que se recorren año a año en el mapa, y la Salamanca desaparecida (18 edificios y lugares que ya no están).
- **Explora:** monumentos, sitios para comer, rutas, cultura y el reto «¿Dónde está?». Desde ahí, los detalles escondidos de las fachadas, la hora dorada (qué fachada de piedra de Villamayor se enciende al amanecer o al atardecer) y, de noche, las leyendas de miedo de «Salamanca de noche». Filtros del mapa que se combinan (zonas pisadas o no, parte de la ciudad y tipo de monumento).
- **Cultura y tradiciones:** fiestas, tradiciones, gastronomía, artesanía, folklore (con grabaciones) y personajes, con sus municipios marcados en el mapa, sus fuentes y lo documentado separado de lo que cuenta la tradición; agenda con las fechas del año y animaciones en los días especiales.
- **Buscador** sin tildes ni mayúsculas que perdona las erratas («univrsidad» encuentra la Universidad).
- **Lo tuyo:** «Tu Salamanca» con tus cifras de la capital y la provincia, mes a mes, y una imagen para compartir; progreso guardado en el navegador o en la cuenta (Google en la web, Claude dentro de Claude), perfil con nivel, historial y logros, cada uno con su dibujo.
- **Carácter charro:** el vítor al marcar «He estado», el botón charro de filigrana que se monta al conseguir un logro o completar un barrio, una comarca o una época, y un toque de tamboril opcional.
- **«¿Qué puedo descubrir hoy?»:** al abrir la app cada día, un resumen, lo que tienes a medias, lo pendiente cerca de ti (con tu permiso), un sitio recomendado del día y un objetivo.
- **En el móvil**, la ficha es una hoja que se arrastra con el dedo; modo claro y oscuro, primer paseo guiado y palabras charras.
- **Avisar de un error** desde arriba, desde cada ficha o desde el pie.
- **Funciona sin conexión** en la web (service worker) y se puede instalar en el móvil.

## Cómo está hecha

HTML, CSS y JavaScript sin frameworks ni compilación: scripts clásicos que comparten el ámbito global, así que **el orden de carga en `index.html` importa** (utilidades, datos, estado y después el resto; lo vigila `herramientas/dependencias.js`, que escribe `docs/notas/dependencias.md`). Los datos son módulos (`export const`) que `js/datos-globales.js` deja en `globalThis`. El mapa real y el 3D usan [MapLibre GL](https://maplibre.org/) con teselas de [OpenFreeMap](https://openfreemap.org/), cargados solo al abrirlos.

```
index.html             Estructura de la página y carga de scripts
css/estilos.css        Estilos (móvil primero; a partir de 900 px, dos columnas)
js/util.js             Proyección, geometría, fechas de Salamanca, textos, DOM/SVG, filtros, avisos y gestos
js/datos-globales.js   Importa los datos y los deja en globalThis
js/datos/              Solo datos, sin lógica (cada archivo explica su formato al principio)
  zonas.js             Barrios y pueblos del mapa
  contenido.js         Curiosidades, leyendas, fotos y dónde comer
  monumentos.js, visitas.js   Monumentos y sitios del mapa; su horario y precio
  rutas.js, tramos.js  Rutas a pie y su camino por calles reales (generado); perfil-rutas.js, su desnivel
  rutas-provincia.js   Rutas en coche; tramos-provincia.js, su camino por carretera (generado)
  pueblos.js           Fichas de pueblos de la provincia
  provincia.js         Municipios, comarcas y pedanías
  fiestas-locales.js           Fiestas locales de cada municipio, de la Junta (generado)
  habitantes.js, censos.js    Población del INE: padrón y censos desde 1842 (generados)
  cultura.js, fiestas.js      Cultura y tradiciones; días especiales
  tiempo.js, desaparecida.js  «Salamanca en el tiempo» y la Salamanca desaparecida
  detalles.js, fachadas.js, orientacion-fachadas.js, noche.js   Detalles escondidos, hora dorada, leyendas de noche
  relieve.js, vuelos-3d.js, edificios-monumentos.js   Mapa en 3D (relieve/ y datos-3d/ son sus teselas y edificios)
  geometria.js, alfoz.js, carreteras.js, carreteras-provincia.js, parques.js   Lindes y trazados
  palabras.js          Palabras charras
  firebase.js          Configuración pública de Firebase (ver «Seguridad»)
js/*.js                La lógica: mapa, fichas, provincia, 3D, rutas, logros, Tu Salamanca, juego, buscador, cuenta…
img/, icons/           Fotos e iconos (icons/icono.svg es el original del icono)
audio/                 Grabaciones de folklore (Wikimedia Commons)
arranque/              Pantallas de arranque del iPhone (generadas)
fuentes/               Tipografías (woff2) con su licencia
z/                     Tarjetas para compartir cada zona (generadas)
sitemap.xml            Páginas para los buscadores
sw.js                  Service worker: la web sin conexión
herramientas/          Generadores de datos, comprobaciones y pruebas
docs/notas/            Cómo funciona cada parte, con detalle
```

`CLAUDE.md` tiene las normas del proyecto y `docs/notas/` el detalle de cada parte (formato del progreso, publicación, mapa, provincia, rutas, contenido…).

## Trabajar en ella

```
npm ci                       # dependencias (Playwright va fijado a una versión exacta)
npm run antes-del-commit     # novedades + orden de scripts + comprobar datos + ESLint + pruebas de lógica y en el navegador
npm run formato              # Prettier (CI comprueba el formato)
```

- `node herramientas/version.js <carpeta>` sella una copia de la web al publicar: pone en el `?v=` de cada archivo la huella de su contenido (así el móvil solo baja lo que cambia), la versión y la lista de `sw.js`. En el repositorio van vacíos, para que dos cambios a la vez no choquen; GitHub Actions lo hace antes de subir la web. `node herramientas/novedades.js` archiva las novedades viejas (lo hace `antes-del-commit`).
- `herramientas/pruebas-logica.js` prueba sin navegador, en menos de un segundo, lo que solo calcula (fechas, rachas, agenda, sol, cómo se junta el progreso con el de la cuenta, `sw.js`).
- `herramientas/comprobar-datos.js` revisa ids, fuentes, fotos, coordenadas, rutas y que todo esté enlazado.
- `herramientas/pruebas.js` abre la app en Chromium, en móvil y en escritorio, y prueba casi todo, incluido el contraste (axe) y el modo sin conexión. `PRUEBAS_TAMANO=movil` o `escritorio` pasa solo uno; van varias a la vez (`PRUEBAS_HILOS`). Las pruebas están en `herramientas/pruebas/`, un archivo por zona (mapa, fichas, guardado, cuenta…); `PRUEBAS_ZONA=mapa` pasa solo esa.
- Generadores de datos en `herramientas/` (no se editan a mano sus resultados): rutas y tramos, habitantes y censos del INE, carreteras, parques, relieve y edificios del 3D, orientación de las fachadas, perfil de las rutas, tarjetas para compartir (`tarjetas.js`), pantallas de arranque e iconos. Cada uno explica al principio cómo se usa.

## Publicación

GitHub Actions (`.github/workflows/pruebas.yml`) repite en cada push la comprobación de datos, el formato, ESLint y las pruebas. En `main`, si todo pasa, publica la web en GitHub Pages. Cada lunes, `revision-semanal.yml` revisa los enlaces de las fuentes, los restaurantes con datos de más de un año y Lighthouse. Dependabot propone las actualizaciones de las dependencias.

Cada versión (`package.json`, visible al pie de la app) lleva su entrada en `novedades.json`, que se ve al pulsar el número de versión.

## Seguridad

- **La clave de Firebase (`js/datos/firebase.js`) es pública a propósito.** En las apps web de Firebase esa clave solo identifica el proyecto y viaja a todos los navegadores; no da acceso a los datos. Lo que los protege es:
  - las **reglas de Firestore**, que solo dejan a cada persona leer y escribir su propio documento `progreso/<uid>`;
  - los **dominios autorizados** de Firebase Auth (la web y `localhost`);
  - la **restricción de la clave** por sitio web en Google Cloud.
- La app crea todo el contenido como texto (nada de `innerHTML` con datos de fuera) y limpia el progreso guardado al leerlo.
- Si encuentras un fallo de seguridad, escribe a la dirección de [privacidad.html](privacidad.html) en vez de abrir una incidencia pública.

## Datos, fuentes y licencias

Ningún dato está inventado: cada curiosidad, leyenda, restaurante y cifra lleva su fuente.

- **Mapas:** lindes, calles, carreteras, parques, edificios y pedanías © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), cruzados con el Nomenclátor del INE, Wikipedia y Wikidata. Comarcas tradicionales según Llorente Maldonado (1976).
- **Rutas:** caminos calculados con OSRM sobre OpenStreetMap; desnivel con EU-DEM (Copernicus).
- **Mapa real y 3D:** MapLibre GL y teselas de OpenFreeMap; relieve de los «Terrain Tiles» de Mapzen (AWS Open Data).
- **Habitantes:** INE, Padrón municipal (cifras oficiales) y Censos de Población desde 1842.
- **Horarios de los monumentos:** folleto oficial de Turismo de Salamanca de la temporada.
- **Fotos y grabaciones:** Wikimedia Commons, con su autor y licencia en cada ficha.
- **Textos:** resúmenes propios a partir de Wikipedia, Turismo de Castilla y León, el Ayuntamiento, la prensa local y guías como Repsol, Michelin y Gastroranking; cada ficha enlaza las suyas.
- **Tipografías:** Alfa Slab One y Lora (SIL Open Font License), servidas desde la propia web (`fuentes/`).

El código no tiene todavía una licencia de código abierto: se puede leer y aprender de él, pero para reutilizarlo hay que pedir permiso.
