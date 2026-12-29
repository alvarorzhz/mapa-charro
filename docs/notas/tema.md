# Tema «Piedra de Villamayor»

La identidad de la app: piedra dorada de Villamayor, rojo de los vítores pintados en las fachadas y tinta parda de los papeles viejos. Todo vive en tokens al principio de `css/estilos.css`; las reglas no llevan colores, tamaños de letra ni `z-index` sueltos (`comprobar-datos` lo vigila).

## Paleta (claro → oscuro)

- **Vítor** `--vitor` `#a8221c` → `#c23d33`: color principal, marcas «He estado», botones principales. Para texto, `--vitor-texto` (`#a8221c` → `#ef7a6e`).
- **Oro** `--oro` `#7c5410` → `#e0b050`: «Quiero ir», detalles y trama; texto en `--oro-texto`.
- **Piedra** `--fondo` `#d8b97a` → `#14110b` y `--fondo-mapa` `#bc9f6f` → `#211a10`.
- **Papel** `--tarjeta` `#f1e4bd` → `#221c13` y `--arena` `#ecdcae` → `#6a5733` (datos y curiosidades dentro de las fichas).
- **Tinta** `--tinta` `#35240f` → `#ecdcae` (texto) y `--linea` `#6e4f22` → `#b8985a` (bordes).
- Mapa: `--zona-0` … `--zona-6` (rellenos de barrio), `--campo`, `--vecino`, `--rio`, `--parque`, `--calle`, `--ronda`, `--autovia`, `--nacional`, `--comarcal`, `--muralla` y los límites `--lim-fuerte|medio|suave`.
- Derivados: `--superficie-2`, `--superficie-elevada`, `--borde-suave`, `--texto-suave`, `--sombra-mapa`, `--sombra-tarjeta`, `--sombra-flotante`.
- Fijos en los dos temas: `--sobre-color` (blanco sobre color), `--exito*`, `--logro`, `--error-*`, `--tiempo-*`, `--actividad-1..3`, `--desap-viva`.

## Tipografía

- **Títulos**: Alfa Slab One (el `h1` va un poco torcido, como un vítor).
- **Texto**: Lora, de 400 a 700.
- Las dos se sirven desde `fuentes/` (OFL), sin Google Fonts.
- Escala `--letra-*`: mapa-mini 9, diminuta 10, mini 11, pequeña 12, nota 12,5, chica 13, detalle 13,5, media 14, cómoda 15, base 16, destacada 17, subtítulo 18, título-pequeño 20, título-medio 22, título 24 (px). Por encima de 24 solo hay titulares sueltos y van en px.

## Formas y capas

- Radios `--radio-*`: mini 4, pequeño 8, control 10, caja 12, tarjeta 14, panel 16, panel-grande 18, pastilla 99 (px); los círculos, `50%`.
- Capas `--capa-*` de abajo arriba: mapa-detalle 1, mapa-control 2, mapa-globo 4, mapa-capas 5, titulo 8 (el título pegado arriba), ficha 10, buscador 30, paseo 35, aviso 40, flotante 45, ventana 50.

## Acabado iOS

La identidad no cambia (piedra, vítor, pictogramas, bordes, Alfa Slab y Lora); lo que se toma de iOS es cómo se siente. Todo va en tokens y en el apartado «Acabado iOS» al final de `css/estilos.css`.

- **Cristal** en lo que flota sobre el mapa o la página (controles del mapa, «Lista», capas, globos, aviso de logro, novedades, resultados del buscador y la ficha): `--material` (la superficie elevada al 72 %) con `backdrop-filter: var(--material-filtro)` y un canto interior de 0,5 px `--material-canto`. La ficha usa `--material-denso` (86 %), que lleva texto largo.
- **Vidrio en capas** (2.60.0) en los mandos de los mapas (`.ir-lista`, `.zb`, `.leyenda-mini` y, en el 3D, el título, la × y `.m3d-pie`): `--vidrio-tinte` (degradado translúcido), `--vidrio-luces` (brillos del canto y sombra) y `--vidrio-filtro` (desenfoque de 10 px). Lo único que cuesta en cada fotograma es el desenfoque: que siga corto, sin vidrio dentro de vidrio, y en el 3D fuera mientras el mapa se mueve (`.m3d.moviendo`). La refracción de Apple (`backdrop-filter: url()`) no funciona en Safari (WebKit 245510).
- **Los bordes se quedan**: botones, chips, tarjetas y mapas siguen con su borde de 2 px (se probó cambiarlos por rellenos tintados y Álvaro prefirió el borde, 2026-11-03).
- **Movimiento**: `--muelle` (la curva de las hojas de iOS) en `--muelle-tiempo`, y `--rebote` (`linear()`) para el aviso de logro. Lo pulsable se encoge a 0,97 al tocar (`scale`, que no pisa los `transform`), sin destello gris ni retraso.
- **Barra de estado**: en la app instalada va translúcida (`black-translucent`) y `body::before` pone debajo de la hora la franja `--barra-estado`. `theme-color` lleva un color por tema del sistema, y `pintarColorBarra()` (inicio.js) los iguala al tema elegido con el botón. Lo que sube la página al abrir una ficha deja el mapa bajo esa franja.
- **Título grande que se encoge** (móvil): con `animation-timeline: scroll()` el `h1` pasa de 24 a 17 px, se endereza y se queda arriba sobre cristal; sin soporte o con menos movimiento, se queda como siempre.
- **View Transitions**: `conTransicion()` (util.js) para los botones de pestaña; lo nuevo entra subiendo con muelle. Al cambiar de una ficha a otra sin cerrarla, título y contenido entran con la misma curva (`mostrarFicha`).

## Pictogramas y microanimaciones

- **Pictogramas propios** en los botones de «Explora» y en «Tu Salamanca»: SVG en línea en `index.html` (`.ico` > `svg.picto`, caja de 24 × 24, solo trazos de 1,8 en `--vitor-texto`), con el mismo trazo que los de los monumentos del mapa (`PICTOGRAMAS`, monumentos.js). Nada de emojis del sistema ahí; sobre el rojo («¿Qué puedo descubrir hoy?», pestaña activa) van en `currentColor`.
- **Fotos grandes**: la de la ficha (`#ph`) va a lo ancho en 3:2 hasta 240 px de alto y entra con un fundido (`.cargando`, `pintarFotoDe` en ficha.js). Las listas de Monumentos, Dónde comer y Rutas llevan una miniatura (`miniaturaFoto(foto, sello)`, util.js) con el pictograma o el icono de la ruta en la esquina; sin foto, solo el sello.
- **Marcador vivo**: al subir las zonas pisadas o los logros, la cifra entra desde abajo en rojo vítor (`.sube`), la medalla late (`.latido`), la barra lleva un brillo (`.brillo`) y la del siguiente logro crece desde donde estaba (`barraQueCrece`, logros.js). Todo con `animarUnaVez(elemento, clase)` (util.js); el texto ya es el final desde el primer momento y con «menos movimiento» no se anima nada.

## Arranque, cartela, filigrana y tamboril

- **Grano de piedra**: el fondo de la página lleva `--grano-piedra` (ruido SVG en un data URI, uno por tema) encima de `--fondo`. Si hace falta en otra superficie, `background: var(--grano-piedra), <color>`. Las páginas que cargan `estilos.css` necesitan `img-src data:` en su CSP (también `privacidad.html`).
- **Filigrana charra**: `--filigrana` es una máscara (cuenta, rombo, cuenta) que toma el color de `background`. Sustituye a la raya discontinua sobre «Siguiente logro» y va encima del pie (`.ver::before`); para otro sitio, la clase `.filigrana`.
- **El vítor dibujado** (2.41.0): `dibujoVitor(clase)` (util.js, trazos en `TRAZOS_VITOR`, los mismos del arranque) da el SVG del vítor; cada trazo lleva su turno `--i` para pintarse en orden (`@keyframes vitor-trazo`, desde `from`: con «menos movimiento» sale ya pintado). Sale en el aviso de «¡Vítor!» (`aviso` lo añade solo a los de tipo `exito` que empiezan así), como sello rojo y torcido junto al nombre de la ficha cuando ya has estado (`pintarSelloVitor`, ficha.js: se estampa si se acaba de marcar con la ficha abierta), en la vista previa de lo ya pisado y apagado en el estado vacío de «Tu Salamanca». A tamaño pequeño necesita al menos ~1,2 em de alto y trazo 6,5 para leerse.
- **Arranque**: `.arranque` en `index.html` (un vítor de seis trazos: V, I, T, R, O y C) solo se ve con la app instalada (`display-mode: standalone`) y sin «menos movimiento»; se pinta a trazos y se desvanece en 1,4 s sin recibir toques. Antes, iOS enseña la piedra lisa: `arranque/*.png` y sus `<link rel="apple-touch-startup-image">` los hace `node herramientas/pantallas-arranque.js` (tamaños de iPhone en la lista `PANTALLAS`; no se guardan para usar sin conexión).
- **Cartela y rosa de los vientos**: la leyenda del mapa (`.leyenda-mini`) es una cartela con título «Salamanca», doble filete en oro; la rosa (`.rosa-vientos`, SVG en `index.html`) va abajo a la derecha. Las dos son adorno: `aria-hidden` y sin toques.
- **Medallas**: `MEDALLAS` (logros.js) guarda los trazos de los pictogramas (caja 24 × 24, solo trazos): uno por categoría (los de las cabeceras de «Logros»), más `logros`, `trofeo` y uno propio por logro. `medallaDe(logro)` elige el suyo: `ICONO_LOGRO` (por id), `ICONO_ETAPA` (épocas, por su clave fija), `ICONO_ESTILO` (estilos de monumento), coche para las rutas en coche y, si no, el de su categoría. Dentro de una serie no se repiten (la prueba «medallas sin pictogramas repetidos», tu-salamanca.js, solo deja repetir entre comarcas y entre rutas del mismo tipo): un logro nuevo con id fijo lleva su entrada en `ICONO_LOGRO`. `medallaDecorativa(clase, trazo)` lo pinta en el círculo; los colores de la medalla conseguida son `--medalla-fondo`, `--medalla-trazo` y `--medalla-aro` (en modo noche, vino oscuro con trazo crema y aro de oro, para que se lea). Nada de emojis en las medallas.
- **Tamboril** (`tamboril.js`): un «ta-ta-tán» sintetizado con Web Audio (sin archivos) al marcar «He estado» en una zona, un pueblo, un monumento o una ruta. Apagado por defecto; el botón del pie lo pone y se recuerda en `charro-tamboril` (localStorage, fuera del progreso).

## Modo oscuro

En oscuro la base es casi negra y cálida, y las superficies se aclaran cuanto más arriba están (fondo `#14110b` < tarjeta `#221c13` < elevada `#2e2619`), como las capas de iOS. Un solo par de bloques: `@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){…}}` y `:root[data-theme="dark"]{…}`, con el mismo contenido (el segundo es el del botón «Tema oscuro»). Un token nuevo que cambie con el tema va en `:root` y en los dos bloques; `comprobar-datos` falla si los dos no son iguales o si se usa un `var(--…)` que no existe.

## Para qué sirve y qué evitar

Sirve para todo lo de la app, incluidas las tarjetas para compartir. No metas temas genéricos, degradados morados, todo centrado ni Inter: el carácter está en la piedra, el vítor y los pictogramas propios.
