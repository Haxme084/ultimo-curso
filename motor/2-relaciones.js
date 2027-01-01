// Relaciones: afinidad, recuerdos compartidos, amistades y enemistades.
Motor.parte(J => {
  // ---------- Relaciones: v afinidad, p pareja, a de antes, est estado del arco, h historial
  J.relaciones = {};
  J.fotoRelaciones = null;
  J.cambios = {};
  J.clavePar = (a, b) => (a.id < b.id ? a.id + '-' + b.id : b.id + '-' + a.id);
  J.relacionNueva = (a, b) => (J.relaciones[J.clavePar(a, b)] ||= { v: 0, h: [] });
  J.relacion = (a, b) => J.relaciones[J.clavePar(a, b)] || { v: 0, h: [] };
  J.afinidad = (a, b) => J.relacion(a, b).v;
  J.capitulo = 0;
  J.tituloCapitulo = 'Prólogo';
  J.sumaAfinidad = (a, b, v, tag) => {
    if (v > 0) v = Math.max(0.5, v + efecto(a, 'amistad') + efecto(b, 'amistad'));
    if (v < 0) v = Math.min(-0.5, v + efecto(a, 'calma') + efecto(b, 'calma'));
    v += (J.caracter(a).amistad + J.caracter(b).amistad) / 3;
    v = Math.round(v * 2) / 2;
    const o = J.relacionNueva(a, b);
    o.v = Math.max(-10, Math.min(10, o.v + v));
    if (tag) o.h.push({ t: tag, d: v, c: J.capitulo });
    J.fotoRelaciones = null;
    return v;
  };
  J.noCitables =
    /^(lo que se contaron|lo que le contó|aquella charla|lo del talento|la bronca (ajena|con)|lo del topo|el motín|el último vaso|el plan con|lo que supo)/;
  J.recuerdoComun = (a, b, s) => {
    const h = J.relacion(a, b)
      .h.filter(x => !x.prev && !x.est && !J.noCitables.test(x.t) && x.d * s > 0)
      .sort((x, y) => (y.d - x.d) * s)[0];
    return h && h.t;
  };
  J.esImportante = o => o.p || o.a || o.est || Math.abs(o.v) >= 2.5; // solo se enseñan las que importan
  J.copiaRelaciones = () =>
    (J.fotoRelaciones ||= Object.fromEntries(
      Object.entries(J.relaciones)
        .filter(([, o]) => J.esImportante(o))
        .map(([k, o]) => [k, { v: o.v, p: o.p, a: o.a, est: o.est, h: [...o.h] }])
    ));
  J.amigos = (c, l, min) =>
    l
      .filter(x => x !== c && J.afinidad(x, c) >= min)
      .sort((x, y) => (J.relacion(y, c).p ? 20 : 0) + J.afinidad(y, c) - (J.relacion(x, c).p ? 20 : 0) - J.afinidad(x, c));
  J.enemigos = (c, l) => l.filter(x => x !== c && J.afinidad(x, c) <= -3).sort((x, y) => J.afinidad(x, c) - J.afinidad(y, c));
});
