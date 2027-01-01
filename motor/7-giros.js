// Giros, muertos que importan y sucesos especiales.
Motor.parte(J => {
  Object.assign(J, { giros, muertoImportante: fantasma, suceso2: sucede });

  J.revelaTopo = t => {
    t.visto = true;
    const m = { T: t.c, Q: t.c.quer, MM: J.cerebro, U: null };
    if (t.k.culpaAOtro) {
      m.U = J.azar.de(J.vivos().filter(c => c !== t.c && c !== J.cerebro));
      t.real = m.U;
    }
    J.azar
      .mez(J.vivos().filter(c => c !== t.c))
      .slice(0, 2)
      .forEach(c => J.sumaAfinidad(c, t.c, t.k.afinidad, 'lo del topo'));
    t.m = m;
    J.sorpresas.push([t.real || t.c, t.k.nombre]);
    return J.lamina('escena', 'rojo', t.k.titulo, J.rellena(t.k.revelacion, m), { who: m.U ? [t.c, m.U] : [t.c] });
  };

  function* giros() {
    const tope = J.guion === 'cascada' ? 4 : 2;
    if (!J.hayGiros || J.capitulo < 2 || J.numGiros >= tope || !J.azar.si(J.guion === 'cascada' ? 0.95 : 0.5)) return;
    J.numGiros++;
    const l = J.vivos().filter(c => !c.girado),
      g =
        J.azar.si(0.55) || !J.cfg.talentos
          ? J.azar.mez(Contenido.girosCaracter).find(x => l.some(c => x[0].includes(c.pers)))
          : null;
    if (g) {
      const c = J.azar.de(l.filter(z => g[0].includes(z.pers))),
        an = forma(J.caracter(c).nombre, c.g);
      c.girado = 1;
      c.pers = g[1];
      J.apuntaCambio(c);
      J.sorpresas.push([c, `De ${an.toLowerCase()} a ${forma(J.caracter(c).nombre, c.g).toLowerCase()}`]);
      yield J.lamina('escena', 'rojo', g[2], J.rellena(g[3], { A: c }), { who: [c] });
      const q = Contenido.caracteres[g[1]].alCambiar,
        b = J.amigos(c, J.vivos(), 0)[0] || J.azar.de(J.vivos().filter(z => z !== c));
      if (q) {
        J.sumaAfinidad(b, c, 1, 'aquella charla');
        yield J.conversacion('papel', J.azar.de(['El motivo', 'Alguien pregunta por fin', 'Lo que había pasado']), [
          [b, q[0]],
          [c, q[1]]
        ]);
      }
      return;
    }
    const c = J.azar.mez(l.filter(z => z.tal || z.libre))[0];
    if (!c) return;
    const t = J.azar.de(Contenido.girosTalento),
      an = rolDe(c),
      us = new Set(J.clase.map(p => p.tal));
    c.tal = J.azar.de(Object.keys(Contenido.talentos).filter(k => !us.has(k)));
    c.libre = '';
    c.cat = Contenido.talentos[c.tal].tipo;
    c.girado = 1;
    J.apuntaCambio(c);
    J.sorpresas.push([c, `${t[1]}: ${rolDe(c)}`]);
    yield J.lamina('escena', 'rojo', t[1], J.rellena(t[2], { A: c, O: an, R: rolDe(c) }), { who: [c] });
    const q = J.sinRepetir(Contenido.porTalento[t[0]]),
      b = J.amigos(c, J.vivos(), 0)[0] || J.azar.de(J.vivos().filter(z => z !== c));
    J.sumaAfinidad(b, c, 1, 'lo del talento oculto');
    yield J.conversacion('papel', J.azar.de(['Por qué lo escondía', 'La pregunta que tocaba', 'Nadie esconde algo porque sí']), [
      [b, q[0]],
      [c, q[1]]
    ]);
  }
  function* fantasma() {
    const m = J.clase.filter(c => c.fin && !['fuga'].includes(c.fin[0]) && c !== J.cerebro && !c.eco);
    if (!J.hayGiros || !m.length || J.numFantasmas >= (J.guion === 'cascada' ? 3 : 2) || !J.azar.si(0.6)) return;
    J.numFantasmas++;
    const X = J.azar.de(m),
      Y =
        J.amigos(
          X,
          J.vivos().filter(c => c !== J.cerebro),
          1
        )[0] || J.azar.de(J.vivos().filter(c => c !== J.cerebro)),
      g = J.sinRepetir(Contenido.fantasmas.filter(z => z[2] !== 'pista' || J.pistasCerebro.length));
    X.eco = 1;
    J.sorpresas.push([X, 'Importante después de morir']);
    if (g[2] === 'llave') J.llaves.push([X, Y]);
    if (g[2] === 'amigo') J.sumaAfinidad(X, Y, 3, 'lo que supo después de su muerte');
    yield J.lamina('escena', 'papel', J.sinNegrita(J.rellena(g[0], { X, Y })), J.rellena(g[1], { X, Y }), {
      who: [X, Y],
      eco: 1
    });
    if (g[2] === 'pista') {
      const p = J.pistaDelCerebro(Y);
      if (p) yield p;
    }
  }
  function* sucede() {
    if (J.suceso === 'motin') {
      const l = J.azar.mez(J.vivos().filter(c => c !== J.cerebro)),
        a = J.azar.peso(l, c => (['impulsivo', 'leal', 'chulo', 'mandon', 'competitivo'].includes(c.pers) ? 4 : 1)),
        [b, c] = l.filter(z => z !== a);
      if (!c) return;
      yield J.lamina('escena', 'rojo', Contenido.motin[0][0], J.rellena(Contenido.motin[0][1], { A: a, B: b, C: c }), {
        who: [a, b, c]
      });
      yield J.lamina('escena', 'rojo', Contenido.motin[1][0], J.rellena(Contenido.motin[1][1], { A: a }), { who: [a] });
      const cs = J.castigo(a);
      J.muere(a, 'normas');
      J.otrasMuertes.push({ id: a.id, cap: J.capitulo, t: 'Lideró el motín contra el director' });
      yield J.lamina('castigo', 'negro', cs[0], cs[1], { who: [a] });
      yield J.apagaLuz(a);
      yield* J.reacciona(a, 'otro');
      J.sumaAfinidad(b, c, 2, 'el motín');
    }
    if (J.suceso === 'fuga') {
      const a = J.azar.de(J.vivos().filter(c => c !== J.cerebro));
      yield J.lamina('escena', 'papel', Contenido.fuga[0][0], J.rellena(Contenido.fuga[0][1], { A: a }), { who: [a] });
      J.huido = a;
      a.fin = ['fuga', J.capitulo, null];
      yield J.lamina('escena', 'negro', Contenido.fuga[1][0], J.rellena(Contenido.fuga[1][1], { A: a }), { who: [a] });
    }
    if (J.suceso === 'banquete') {
      const l = J.vivos().filter(c => c !== J.cerebro),
        a = J.azar.peso(
          l,
          c => (['leal', 'buenazo', 'ingenuo'].includes(c.pers) ? 4 : 1) * (J.amigos(c, J.vivos(), 2).length ? 3 : 1)
        ),
        b =
          J.amigos(
            a,
            J.vivos().filter(c => c !== J.cerebro),
            0
          )[0] || J.azar.de(l.filter(c => c !== a));
      yield J.lamina('escena', 'rojo', Contenido.banquete[0][0], Contenido.banquete[0][1], { campano: 1 });
      yield J.lamina('escena', 'negro', Contenido.banquete[1][0], J.rellena(Contenido.banquete[1][1], { A: a, B: b }), {
        who: [a, b]
      });
      J.muere(a, 'sacrificio');
      J.otrasMuertes.push({ id: a.id, cap: J.capitulo, t: `Dio su antídoto a ${b.name}` });
      b.debe = a;
      J.sumaAfinidad(a, b, 4, 'el último vaso');
      yield J.apagaLuz(a);
      yield* J.reacciona(a, 'otro');
    }
  }
});
