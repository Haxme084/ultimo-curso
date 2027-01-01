// Arranque de la página.
let rT = 0;
addEventListener('resize', () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    if (!$('juego').hidden && laminas.length) {
      $('marco').classList.toggle('v', vert());
      dibuja(laminas[estado.run.i]);
    }
    fondoH();
  }, 200);
});

// ---------- Arranque
async function arranca(h) {
  const g = (await leeGuardado()) || h;
  if (g?.cast) {
    estado = { ...estado, ...g, opc: { ...OPCIONES, ...g.opc } };
    estado.cast.forEach(migra);
    if (estado.run && estado.run.v !== 7) estado.run = null;
    if (typeof estado.opc.romance === 'boolean') estado.opc.romance = estado.opc.romance ? 'basto' : 'no';
    if (estado.opc.nombre === 'Academia Campanario') estado.opc.nombre = '';
    estado.vistas ||= [];
    siguienteId = 1 + Math.max(0, ...estado.cast.map(c => c.id));
  } else rellena(16);
  await Lamina.fuentes();
  Efectos.monta($('fx'), $('marco'));
  cuenta();
  ponOpc();
  fondoH();
  vivoH();
  pinSon();
  $('seguir').hidden = !estado.run;
  dibujaReparto();
  if (estado.run && estado.enJuego) abre();
}
window.claude?.hot?.snapshot?.(() => estado);
if (window.claude?.hot?.ready) window.claude.hot.ready(arranca);
else arranca(window.claude?.hot?.data);
