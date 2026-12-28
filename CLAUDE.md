# Mapa charro — notas para Claude

PWA en JavaScript sin framework (scripts clásicos con `defer` y ámbito global compartido, en el orden de `index.html`, ver `docs/notas/dependencias.md`; los datos son módulos que `js/datos-globales.js` deja en `globalThis`). Se publica igual en GitHub Pages y en un Artifact de Claude.

## Para gastar poco

- Lee solo lo que pide la tarea: busca con Grep el nombre de la función o del id y abre ese trozo (`offset`/`limit`), no el archivo entero ni carpetas enteras.
- No abras ni busques en los datos voluminosos salvo que la tarea sea justo de esos datos: `js/datos/alfoz.js`, `provincia.js`, `geometria.js`, `carreteras.js`, `carreteras-provincia.js`, `tramos.js`, `tramos-provincia.js`, `habitantes.js`, `censos.js`, `parques.js`, `edificios-monumentos.js` y `orientacion-fachadas.js`, ni `datos-3d/`, `relieve/`, `z/` o `arranque/`. Tienen líneas de decenas de KB (coordenadas). Si necesitas un dato suyo, sácalo con `node -e` (cargando el archivo y mirando solo esa clave). Los generados no se editan a mano: se regeneran con su script de `herramientas/`.
- El detalle de cada parte está en `docs/notas/`. Abre solo la nota del tema que tocas.

## Reglas siempre

- Idioma de la app y de los commits: español. Nombres en español y descriptivos; Prettier.
- No inventes datos: curiosidades, restaurantes, leyendas y cultura llevan fuente verificable.
- «Haz el commit» = publicarlo en la web: `npm run antes-del-commit` (si falla, no hay commit: encadena con `&&`), commit y push a la rama de trabajo, PR con squash a `main` titulado «2.x.y: …» y merge cuando GitHub Actions esté en verde. Cada cambio publicado sube la versión de `package.json` (al menos la tercera cifra) y lleva su entrada en `novedades.json` (`usuario` y `tecnico`, la más nueva primero). Detalle en `docs/notas/publicar.md`.
- Las huellas `?v=`, la versión de `index.html` y la lista de `sw.js` van vacías en el repositorio: las pone `node herramientas/version.js <carpeta>` al publicar, sobre una copia (GitHub Actions para Pages; a mano para el Artifact). No las rellenes ni selles el repositorio.
- El código tiene que funcionar dentro de Claude (`window.claude.use(...)`) y en la web (null, todo en localStorage `charro2`).
- No cambies los campos del progreso (`z`, `p`, `gv`, `f`, `t`, `j`) ni los ids de zonas, logros, rutas o detalles: lo nuevo va dentro de `j`. Ver `docs/notas/guardado.md`.
- Nada de `innerHTML`, `eval` ni HTML como texto: se construye con `crear()` (util.js). Ver `docs/notas/seguridad.md`.
- Función nueva → su prueba en `herramientas/pruebas-logica.js` si solo calcula, o en `herramientas/pruebas/<zona>.js` si toca la página; tipo de dato nuevo → su comprobación en `herramientas/comprobar-datos.js`.
- `js/datos/*` solo declara constantes (`export const`; un archivo nuevo se importa en `js/datos-globales.js`); la lógica va en `js/*.js`. Usa los ayudantes de `util.js` (`crear`, `crearSvg`, `crearBotonesFiltro`, `activarGestos`).

## Dónde está cada cosa

Lógica en `js/`, datos en `js/datos/`, nota en `docs/notas/` entre paréntesis.

- **Arranque, novedades, fuentes, días especiales**: `inicio.js`, `bienvenida.js`, `paseo.js`, `fiestas.js`; datos: `fiestas.js` (interfaz)
- **Estado, guardado, cuentas**: `estado.js`, `guardado.js`, `cuenta.js`, `copia.js`; datos: `firebase.js` (guardado)
- **Mapa de la capital**: `mapa.js` → `mapa-fondo.js` → `mapa-vias.js` → `mapa-vista.js`, `mapa-real.js`, `mapa-teclado.js`, `vista-previa.js` (mantener pulsado), `mapa-vivo.js` (río, cigüeñas y nieve), `luz-dia.js` (atardecer y farolas), `clima.js` (lluvia y niebla de verdad), `tinta.js` (al marcar una zona), `campanas.js` (a las horas en punto); datos: `nieve.js`, `zonas.js`, `geometria.js`, `carreteras.js`, `alfoz.js`, `parques.js` (mapa)
- **Pestañas, lista, capas, filtros**: `vistas.js`, `escritorio.js`, `enlaces.js` (mapa)
- **Fichas de zona y relacionados** (hoja arrastrable en el móvil): `ficha.js`, `ficha-entrada.js`, `rana.js`, `monumentos.js`, `cielo.js` (Cielo de Salamanca); datos: `contenido.js`, `monumentos.js`, `visitas.js`, `cielo.js` (interfaz, contenido)
- **Provincia y pueblos, mapa en 3D**: `provincia.js`, `pueblos.js`, `ubicacion.js`, `mapa-3d.js`, `vuelo-provincia.js`, `dehesa.js`; datos: `dehesa.js`, `provincia.js`, `pueblos.js`, `habitantes.js`, `censos.js`, `carreteras-provincia.js`, `relieve.js` + `relieve/` (teselas PNG generadas), `vuelos-3d.js`, `edificios-monumentos.js` + `datos-3d/`, `ciudad-3d.js` (provincia)
- **Rutas**: `ruta-contexto.js`, `ruta.js`, `ruta-provincia.js`, `ruta-animada.js`; datos: `rutas.js`, `tramos.js`, `rutas-provincia.js`, `tramos-provincia.js`, `perfil-rutas.js` (rutas)
- **Explora: monumentos, comer, buscador**: `explorar.js`, `buscador.js` (sin tildes y con erratas); datos: `contenido.js`, `monumentos.js` (interfaz)
- **¿Qué puedo descubrir hoy?**: `hoy.js` (interfaz)
- **Cultura, agenda**: `cultura.js`, `agenda.js`; datos: `cultura.js` (contenido)
- **Salamanca en el tiempo, desaparecida**: `tiempo.js`, `desaparecida.js`, `tiempo-edificios.js`; datos: `tiempo.js`, `desaparecida.js` (contenido)
- **Detalles escondidos, hora dorada, Salamanca de noche**: `detalles.js`, `hora-dorada.js`, `noche.js`; datos: `detalles.js`, `fachadas.js`, `orientacion-fachadas.js`, `noche.js` (contenido)
- **Logros, cifras que ruedan (`cuentakilometros.js`), vítor y botón charro, Tu/Mi Salamanca, juego**: `logros.js`, `boton-charro.js`, `perfil.js`, `mi-salamanca-calculos.js` → `-piezas.js` → `mi-salamanca.js`, `imagen.js`, `juego.js` (logros-y-tu-salamanca)
- **Palabras, avisar, medición**: `palabras.js`, `avisar.js`, `medicion.js`; datos: `palabras.js` (interfaz)
- **Estilos, tema, tamboril**: `css/estilos.css`, `tamboril.js` (tema)
- **Pruebas**: `herramientas/pruebas-logica.js` (sin navegador), `herramientas/pruebas.js` + `herramientas/pruebas/<zona>.js` (pruebas)
- **Comprobación y generadores**: `herramientas/comprobar-datos.js`, `herramientas/*.js` (publicar)

Notas en `docs/notas/`: `publicar`, `pruebas`, `guardado`, `mapa`, `provincia`, `rutas`, `contenido`, `interfaz`, `logros-y-tu-salamanca`, `seguridad`, `tema`, `dependencias` (generada). Si cambias cómo funciona algo, actualiza su nota (no este archivo, salvo que cambie el mapa o una regla de arriba).
