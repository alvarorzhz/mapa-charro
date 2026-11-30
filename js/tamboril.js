// Toque de tamboril al marcar «He estado» (zona, pueblo, monumento o ruta): un «ta-ta-tán» sintetizado en el
// momento con Web Audio (sin archivos de sonido). Apagado por defecto; se pone desde el pie y se recuerda en
// este navegador (no va en el progreso).

const CLAVE_TAMBORIL = 'charro-tamboril';
const tamborilPuesto = () => leerLocal(CLAVE_TAMBORIL) == '1';
let contextoAudio = null;

// Golpes del toque: [segundos desde el primero, fuerza de 0 a 1]
const TOQUE_TAMBORIL = [
  [0, 0.55],
  [0.11, 0.5],
  [0.24, 1]
];

// Un golpe: el parche (un tono grave que cae) y el bordón (ruido agudo y corto)
function golpeDeTamboril(ctx, cuando, fuerza) {
  const parche = ctx.createOscillator(),
    volumenParche = ctx.createGain();
  parche.type = 'sine';
  parche.frequency.setValueAtTime(200, cuando);
  parche.frequency.exponentialRampToValueAtTime(115, cuando + 0.14);
  volumenParche.gain.setValueAtTime(0.5 * fuerza, cuando);
  volumenParche.gain.exponentialRampToValueAtTime(0.001, cuando + 0.2);
  parche.connect(volumenParche).connect(ctx.destination);
  parche.start(cuando);
  parche.stop(cuando + 0.22);

  const muestras = Math.round(ctx.sampleRate * 0.16),
    ruido = ctx.createBuffer(1, muestras, ctx.sampleRate),
    datos = ruido.getChannelData(0);
  for (let i = 0; i < muestras; i++) datos[i] = Math.random() * 2 - 1;
  const bordon = ctx.createBufferSource(),
    filtro = ctx.createBiquadFilter(),
    volumenBordon = ctx.createGain();
  bordon.buffer = ruido;
  filtro.type = 'bandpass';
  filtro.frequency.value = 2600;
  filtro.Q.value = 0.8;
  volumenBordon.gain.setValueAtTime(0.3 * fuerza, cuando);
  volumenBordon.gain.exponentialRampToValueAtTime(0.001, cuando + 0.14);
  bordon.connect(filtro).connect(volumenBordon).connect(ctx.destination);
  bordon.start(cuando);
}

// Suena solo si está puesto (o si se fuerza, al encenderlo desde el pie). Sin Web Audio, no hace nada
function tocarTamboril(forzar) {
  if (!forzar && !tamborilPuesto()) return;
  const Contexto = window.AudioContext || window.webkitAudioContext;
  if (!Contexto) return;
  try {
    contextoAudio = contextoAudio || new Contexto();
    if (contextoAudio.state == 'suspended') contextoAudio.resume();
    const ahora = contextoAudio.currentTime + 0.02;
    TOQUE_TAMBORIL.forEach(([t, fuerza]) => golpeDeTamboril(contextoAudio, ahora + t, fuerza));
  } catch (e) {
    // el navegador no deja sonar: se sigue sin sonido
  }
}

// Botón del pie (como el de las fiestas, dice lo que hace al pulsarlo); al ponerlo, suena una vez
function botonTamboril() {
  const boton = crear('button', 'enlace');
  const pintar = () => {
    const puesto = tamborilPuesto();
    boton.textContent = puesto ? 'Quitar el tamboril al marcar' : 'Poner el tamboril al marcar';
  };
  boton.onclick = () => {
    escribirLocal(CLAVE_TAMBORIL, tamborilPuesto() ? null : '1');
    if (tamborilPuesto()) tocarTamboril();
    pintar();
  };
  pintar();
  return boton;
}
