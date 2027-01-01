// Colores, fondo, contorno de letras y animación de entrada.
// Todo lo visual cuelga de Lamina. Medidas en píxeles de una lámina de 1200 x 800.
const Lamina = {};
{
  Object.assign(Lamina, { fondo, anima: an });
  Lamina.color = {
    rojo: '#e5391f',
    rojo2: '#c42a13',
    tinta: '#1b0f12',
    papel: '#fff1dc',
    papel2: '#f3dcb8',
    laton: '#ffbf1f',
    laton2: '#f2a900'
  };
  Lamina.letraTitulo = '"Bowlby One", Impact, sans-serif';
  Lamina.letraTexto = 'Rubik, "Segoe UI", sans-serif';
  Lamina.ancho0 = 1200;
  Lamina.alto0 = 800;
  Lamina.enVertical = false;
  Lamina.directorId = 'campano';
  Lamina.fichaInicial = [];
  Lamina.tonos = ['#e5391f', '#ffbf1f', '#0f8b8d', '#7b2d58', '#f07c3e', '#3a5a98'];
  Lamina.clase = [];
  Lamina.fotos = {};
  Lamina.estado = [];
  Lamina.lienzoAux = null; // personajes y fotos
  Lamina.poligono = (c, pts, fill) => {
    c.beginPath();
    pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
  };

  const HOJA = { expediente: 1, parte: 1, normas: 1, mapa: 1, parejas: 1, orla: 1, tabla: 1, caso: 1, archivo: 0 };
  Lamina.contorno = false; // hay decorado debajo: las letras sueltas llevan contorno
  const claro = f => f === Lamina.color.papel || f === Lamina.color.laton || f === '#fff' || f === '#8d7a7e',
    borde = f => (claro(f) ? Lamina.color.tinta : Lamina.color.papel);
  Lamina.escribe = (c, t, x, y, s) => {
    if (Lamina.contorno) {
      c.save();
      c.lineJoin = 'round';
      c.strokeStyle = borde(c.fillStyle === '#ffffff' ? '#fff' : c.fillStyle);
      c.lineWidth = Math.max(4, s * 0.26);
      c.strokeText(t, x, y);
      c.restore();
    }
    c.fillText(t, x, y);
  };
  function fondo(c, e) {
    Decorado.fondo(c, Lamina.ancho0, Lamina.alto0, e);
    Lamina.contorno = true;
    if (HOJA[e.t] && e.ph === 'papel') {
      Lamina.contorno = false;
      const k = ((e.title.length % 3) - 1) * 0.006;
      c.save();
      c.translate(Lamina.ancho0 / 2, Lamina.alto0 / 2);
      c.rotate(k);
      c.fillStyle = 'rgba(20,5,10,.45)';
      c.fillRect(-Lamina.ancho0 / 2 + 34, -Lamina.alto0 / 2 + 30, Lamina.ancho0 - 52, Lamina.alto0 - 82);
      c.fillStyle = '#fff6e6';
      c.fillRect(-Lamina.ancho0 / 2 + 22, -Lamina.alto0 / 2 + 18, Lamina.ancho0 - 46, Lamina.alto0 - 76);
      c.fillStyle = 'rgba(255,191,31,.9)';
      for (const [x, a] of [
        [-Lamina.ancho0 / 2 + 70, -0.5],
        [Lamina.ancho0 / 2 - 74, 0.5]
      ]) {
        c.save();
        c.translate(x, -Lamina.alto0 / 2 + 34);
        c.rotate(a);
        c.fillRect(-60, -15, 120, 30);
        c.restore();
      }
      c.restore();
    }
  }
  // ---------- Animación de entrada: cada pieza que se dibuja espera su turno
  Lamina.animacion = null;
  const vuelve = p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2,
    frena = p => 1 - (1 - p) ** 3,
    DUR = { foto: 420, caja: 260, texto: 420, titulo: 380, dir: 620, luz: 320, signo: 460 };
  function an(c, tipo, x, y, w, h, fn) {
    if (!Lamina.animacion || Lamina.animacion.d) return fn();
    const i = Lamina.animacion.i++,
      t = (Lamina.animacion.ms - i * Lamina.animacion.paso) / DUR[tipo];
    if (t >= 1) return fn();
    Lamina.animacion.vivo = true;
    Lamina.animacion.d = true;
    c.save();
    const cx = x + w / 2,
      cy = y + h / 2;
    if (t <= 0) {
      c.beginPath();
      c.rect(-99, -99, 1, 1);
      c.clip();
    } else if (tipo === 'foto') {
      const q = vuelve(t),
        m = i % 3;
      c.translate(cx, cy);
      if (m === 0) c.translate((1 - frena(t)) * -Lamina.ancho0 * 0.5, 0);
      else if (m === 1) c.translate(0, (1 - frena(t)) * Lamina.alto0 * 0.5);
      c.rotate((1 - t) * (i % 2 ? 0.22 : -0.22));
      c.scale(m === 2 ? Math.max(0.01, q) : 0.7 + 0.3 * q, m === 2 ? Math.max(0.01, q) : 0.7 + 0.3 * q);
      c.translate(-cx, -cy);
    } else if (tipo === 'caja') {
      const q = Math.max(0.01, frena(t));
      c.translate(x, cy);
      c.scale(q, 0.5 + 0.5 * q);
      c.translate(-x, -cy);
    } else if (tipo === 'texto') {
      c.beginPath();
      c.rect(x - 30, y - 60, w + 60, (h + 100) * frena(t));
      c.clip();
    } else if (tipo === 'titulo') {
      c.translate((1 - frena(t)) * -Lamina.ancho0 * 0.7, 0);
      c.transform(1, 0, (1 - t) * 0.5, 1, 0, 0);
    } else if (tipo === 'dir') {
      const q = vuelve(t);
      c.translate(cx, y + h);
      c.scale(1.25 - 0.25 * q, Math.max(0.05, q));
      c.translate(-cx, -y - h);
    } else {
      const q = Math.max(0.01, vuelve(t));
      c.translate(cx, cy);
      c.scale(q, q);
      c.translate(-cx, -cy);
    }
    try {
      return fn();
    } finally {
      Lamina.animacion.d = false;
      c.restore();
    }
  }
  Lamina.crece = i => {
    if (!Lamina.animacion) return 1;
    const t = (Lamina.animacion.ms - 350 - i * 200) / 700;
    if (t < 1) Lamina.animacion.vivo = true;
    return t <= 0 ? 0 : t >= 1 ? 1 : frena(t);
  };
}
