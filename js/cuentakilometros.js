// Las cifras del marcador ruedan como las de un cuentakilómetros al sumar un sitio (vistas.js, logros.js y
// provincia.js). Con «menos movimiento», la cifra cambia sin más.

const GIRO_CIFRAS = 1100; // ms: lo que tarda la última (.rodillo, estilos.css)

// Lo que gira cada cifra al pasar de un número a otro mayor: [{ tira: '789', pasos: 2 }], de izquierda a derecha.
// La que no cambia no gira; la que falta delante entra desde el 0
function girosDeCifras(antes, ahora) {
  const nuevas = String(ahora),
    viejas = String(antes).padStart(nuevas.length, '0').slice(-nuevas.length);
  return [...nuevas].map((c, i) => {
    const desde = +viejas[i],
      pasos = (+c - desde + 10) % 10;
    return { tira: Array.from({ length: pasos + 1 }, (_, k) => (desde + k) % 10).join(''), pasos };
  });
}

// El texto del elemento ya es el nuevo (es lo que oye el lector de pantalla); los rodillos van encima y se quitan
// al acabar. Sus cifras las pone el CSS desde data-tira: así no cuentan como texto
function rodarCifras(elemento, antes, ahora) {
  if (movimientoReducido() || !(ahora > antes)) return;
  const rodillos = crear('span', 'rodillos');
  rodillos.setAttribute('aria-hidden', 'true');
  girosDeCifras(antes, ahora).forEach(({ tira, pasos }, i, todos) => {
    const rodillo = crear('span', 'rodillo');
    rodillo.dataset.tira = [...tira].join('\n');
    rodillo.style.setProperty('--pasos', pasos);
    rodillo.style.setProperty('--i', todos.length - 1 - i); // empieza por las unidades
    rodillos.append(rodillo);
  });
  elemento.classList.add('rodando');
  elemento.append(rodillos);
  setTimeout(() => {
    rodillos.remove();
    elemento.classList.remove('rodando');
  }, GIRO_CIFRAS);
}
