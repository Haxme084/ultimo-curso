// Historias de fondo: relaciones previas, arcos, empeños y líos.
Motor.parte(J => {
  Object.assign(J, { avanzaArco: avanza });

  // ---------- Lo que ya había y los arcos
  // ¿Encaja esta relación con estas edades? Ver el principio de contenido/relaciones.js
  const encaja = (e, ...p) => {
    if (!e || !J.edades) return true;
    const l = p.map(c => c.edad),
      mn = Math.min(...l),
      mx = Math.max(...l),
      d = mx - mn;
    return mn >= (e.min || 0) && mx >= (e.mayor || 0) && d >= (e.dif || 0) && d <= (e.max ?? 99);
  };
  const ponPrevia = (a, b, d) => {
    if (!a || !b || a === b || J.relacion(a, b).a) return;
    if (J.edades && b.edad > a.edad) [a, b] = [b, a]; // {A} es la persona mayor
    const o = J.relacionNueva(a, b);
    o.v = d.afinidad;
    o.a = d.que;
    if (d.familia) o.fam = 1;
    o.h.push({ t: d.que.toLowerCase(), d: d.afinidad, c: 0, prev: 1 });
    J.fotoRelaciones = null;
    J.previas.push([a, b, d]);
  };
  (J.cfg.previas || []).forEach(x => ponPrevia(J.clase[x.a], J.clase[x.b], Contenido.previas[x.t]));
  if (J.cfg.previasAzar) {
    const m = J.azar.mez(J.clase),
      k = J.guion === 'rencillas' ? Math.min(4, Math.floor(J.total / 3)) : J.total >= 14 ? 2 : 1;
    for (let i = 0; i < k; i++) {
      const l = Contenido.previas.filter(
        d =>
          (J.romance || !d.romance) &&
          m[i * 2 + 1] &&
          encaja(d.edad, m[i * 2], m[i * 2 + 1]) &&
          !J.previas.some(p => p[2] === d) &&
          (J.guion !== 'rencillas' || d.afinidad < 2)
      );
      if (l.length) ponPrevia(m[i * 2], m[i * 2 + 1], J.azar.de(l));
    }
  }
  J.arcos = [];
  J.yaEnArco = new Map();
  J.libreDeArco = c => (J.yaEnArco.get(c) || 0) < 1;
  // Pocas historias, pero seguidas: si una se corta, empieza otra
  J.nuevoArco = () => {
    const a0 = J.azar.peso(
      Contenido.arcos.filter(a => (!a.romance || J.romance) && !J.arcos.some(z => z.a === a)),
      a => (a.romance ? (J.guion === 'pasiones' ? 6 : 1.2) : 1) * (J.vistasAntes.has(huella(a.nombre)) ? 0.35 : 1)
    );
    const lib = J.vivos().filter(J.libreDeArco);
    if (lib.length < 2 || !a0) return;
    const A1 = J.azar.peso(lib, c => (a0.caracteres && a0.caracteres.includes(c.pers) ? 5 : 1)),
      B1 = J.azar.peso(
        lib.filter(c => c !== A1 && !(a0.romance && J.relacion(A1, c).fam)),
        c => (a0.caracteres && a0.caracteres.includes(c.pers) ? 2 : 1) * (J.relacion(A1, c).a ? 2 : 1)
      );
    if (!B1) return;
    J.yaEnArco.set(A1, 1);
    J.yaEnArco.set(B1, 1);
    J.arcos.push({ a: a0, A: A1, B: B1, i: 0 });
  };
  for (let i = 0; i < (J.grano ? 2 : 3); i++) J.nuevoArco();
  J.empenos = [];
  {
    const us = J.azar
        .mez(Contenido.empenos.filter(e => !e.edad || !J.edades || J.clase.some(c => encaja(e.edad, c))))
        .sort((a, b) => J.vistasAntes.has(huella('emp' + a.id)) - J.vistasAntes.has(huella('emp' + b.id))),
      g = J.azar.mez(J.clase.filter(c => c !== J.cerebro && !J.topos.some(t => t.c === c)));
    for (let i = 0; i < (J.grano ? 2 : 3) && g[i]; i++) {
      const a = g.find(c => !J.empenos.some(z => z.A === c) && encaja(us[i] && us[i].edad, c));
      if (!a || !us[i]) continue;
      const b = J.azar.peso(
        J.clase.filter(c => c !== a),
        c => 1 + Math.max(0, J.afinidad(a, c))
      );
      J.empenos.push({ A: a, B: b, k: us[i], st: 0 });
      J.escenasUsadas.push(huella('emp' + us[i].id));
    }
  }
  J.trio =
    J.romance && (J.guion === 'pasiones' || J.azar.si(0.18))
      ? (() => {
          const l = J.azar.mez(J.clase).slice(0, 3);
          return l.length === 3 ? { l, i: 0 } : null;
        })()
      : null;
  J.escenaLio = (a, b) => J.rellena(J.sinRepetir(J.romance === 'basto' ? Contenido.lios.b : Contenido.lios.s), { A: a, B: b });
  function* avanza(x) {
    const s = x.a.pasos[x.i++],
      t = s[0] === 'LIO' ? J.escenaLio(x.A, x.B) : J.rellena(s[0], { A: x.A, B: x.B }),
      o = J.relacionNueva(x.A, x.B);
    J.sumaAfinidad(x.A, x.B, s[2]);
    o.est = J.rellena(s[1], { A: x.A, B: x.B });
    if (s[3]) o.p = 1;
    o.h.push({ t: baja1(o.est), d: s[2], c: J.capitulo, est: 1 });
    J.fotoRelaciones = null;
    J.escenasUsadas.push(huella(x.a.nombre));
    yield J.lamina('escena', 'dia', o.est, t, { who: [x.A, x.B], rel2: Math.sign(s[2]), arco: 1 });
  }
});
