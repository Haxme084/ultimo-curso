// Pinta una lámina completa, entera o en mitad de su animación.
{
  const fija = e => {
    if (e && e.mut) Lamina.clase.forEach(p => Object.assign(p, Lamina.fichaInicial[p.id], e.mut[p.id]));
  };
  function pinta(cv, e, esc = 1, ms) {
    // con ms dibuja ese instante de la entrada y dice si falta animación
    fija(e);
    Lamina.directorId = e.dir || 'campano';
    const hh = alto(e);
    if (cv.width !== Math.round(Lamina.ancho0 * esc) || cv.height !== Math.round(hh * esc)) {
      cv.width = Math.round(Lamina.ancho0 * esc);
      cv.height = Math.round(hh * esc);
    }
    Lamina.estado = e.estado;
    Lamina.protagonista = e.pro;
    const c = cv.getContext('2d');
    c.setTransform(esc, 0, 0, esc, 0, 0);
    c.textBaseline = 'alphabetic';
    c.textAlign = 'left';
    c.lineCap = 'butt';
    c.lineJoin = 'miter';
    c.filter = 'none';
    if (LARGO[e.t]) {
      Lamina.contorno = false;
      LARGO[e.t](c, e, hh);
      return false;
    }
    Lamina.fondo(c, e);
    const k = (e.fines || e.cand || e.g || e.ratos || e.gente || (/luces|mapa/.test(e.t) ? Lamina.clase : e.who) || []).length;
    Lamina.animacion = ms === undefined ? null : { ms, i: 0, paso: Math.max(16, Math.min(105, 1100 / (k * 2 + 4))), vivo: false };
    try {
      ((Lamina.enVertical && Lamina.vertical[e.t]) || Lamina.horizontal[e.t])(c, e);
    } finally {
      Lamina.pieLamina(c, e);
      Lamina.contorno = false;
    }
    const v = Lamina.animacion && Lamina.animacion.vivo;
    Lamina.animacion = null;
    return v;
  }
  const altos = new WeakMap();
  const LARGO = { resumen: Lamina.resumen, curios: Lamina.curios };
  const mide = e => {
    Lamina.enVertical = MODO && e.t !== 'resumen';
    Lamina.ancho0 = Lamina.enVertical ? 900 : 1200;
    Lamina.alto0 = Lamina.enVertical ? 1200 : 800;
  };
  let MODO = false;
  const alto = e => {
    mide(e);
    if (!LARGO[e.t]) return Lamina.alto0;
    const k = altos.get(e) || {};
    if (!k[Lamina.ancho0]) {
      Lamina.estado = e.estado;
      Lamina.lienzoAux ||= document.createElement('canvas');
      Lamina.lienzoAux.width = Lamina.lienzoAux.height = 8;
      k[Lamina.ancho0] = Math.ceil(LARGO[e.t](Lamina.lienzoAux.getContext('2d'), e, 100));
      altos.set(e, k);
    }
    return k[Lamina.ancho0];
  };
  Object.assign(Lamina, {
    alto,
    pinta,
    fija,
    ancho: e => (mide(e), Lamina.ancho0),
    director(id) {
      Lamina.directorId = id;
    },
    modo(v) {
      MODO = v;
    },
    pon(p, f) {
      Lamina.clase = p;
      Lamina.fotos = f;
      Lamina.estado = [];
      Lamina.fichaInicial = Object.values(p).reduce((o, x, i) => {
        o[x.id ?? i] = { tal: x.tal, libre: x.libre, cat: x.cat, pers: x.pers, marcas: [] };
        return o;
      }, []);
    },
    async fuentes() {
      try {
        await Promise.all(
          [`40px "Bowlby One"`, '500 40px Rubik', '600 40px Rubik', '700 40px Rubik', '800 40px Rubik'].map(x =>
            document.fonts.load(x, 'Aáñ¿')
          )
        );
      } catch (e) {}
    }
  });
}
