// Vida diaria entre crimen y crimen.
Motor.parte(J => {
  Object.assign(J, { vidaDiaria: vida });

  // ---------- Vida diaria de un capítulo
  function* vida() {
    const tope = Math.max(3, Math.min(5, Math.round(J.vivos().length / 3))) + (J.guion === 'tranquilo' ? 3 : 0);
    let hechas = 0;
    const act = J.azar.mez(J.arcos.filter(x => !x.A.fin && !x.B.fin && x.i < x.a.pasos.length)).slice(0, 3);
    const cola = act.map(x => ['arco', x]);
    while (cola.length < tope) cola.push(['libre']);
    if (J.trio && J.trio.i < 3 && J.trio.l.every(c => !c.fin)) cola.push(['trio']);
    const gente = J.azar.mez(J.vivos());
    let gi = 0;
    const sig = () => gente[gi++ % gente.length];
    for (const z of J.empenos) {
      if (z.A.fin || z.st > 1) continue;
      if (z.B.fin || z.B === z.A) z.B = J.amigos(z.A, J.vivos(), -3)[0] || J.azar.de(J.vivos().filter(c => c !== z.A));
      if (cola.filter(q => q[0] === 'emp').length < 2 && J.azar.si(z.st ? 0.75 : 0.6)) {
        const q = cola.findIndex(y => y[0] === 'libre');
        if (q >= 0 && cola.length > 3) cola.splice(q, 1);
        cola.push(['emp', z]);
      }
    }
    {
      const l = [];
      for (const a of J.vivos())
        for (const b of J.vivos())
          if (a !== b && J.afinidad(a, b) <= -4) for (const c of J.amigos(a, J.vivos(), 2.5)) if (c !== b) l.push([a, b, c]);
      if (l.length && J.azar.si(0.5)) cola.push(['partido', J.azar.de(l)]);
    }
    for (const [k, x] of J.azar.mez(cola)) {
      if (k === 'emp') {
        x.st++;
        if (x.st === 1)
          yield J.lamina(
            'escena',
            'dia',
            J.azar.de(['Algo raro', 'Nadie pregunta', 'Un detalle que no encaja', 'Se hace el sueco']),
            J.rellena(x.k.indicio, { A: x.A, B: x.B }),
            { who: [x.A] }
          );
        else {
          J.sumaAfinidad(x.A, x.B, x.k.afinidad, 'lo que le contó a solas');
          J.sorpresas.push([x.A, x.k.titulo]);
          yield J.lamina('escena', 'dia', x.k.titulo, J.rellena(x.k.verdad, { A: x.A, B: x.B }), {
            who: [x.A, x.B],
            rel2: 1,
            fondo: 1
          });
        }
        continue;
      }
      if (k === 'partido') {
        const [a, b, c] = x,
          t = J.sinRepetir(Contenido.tomanPartido);
        if (t[1]) J.sumaAfinidad(c, b, t[1], 'la bronca ajena');
        if (t[2]) J.sumaAfinidad(c, a, t[2], 'la bronca con ' + b.name);
        yield J.lamina('escena', 'dia', 'Toma partido', J.rellena(t[0], { A: a, B: b, C: c }), { who: [c, a, b] });
        continue;
      }
      if (k === 'arco') {
        yield* J.avanzaArco(x);
        continue;
      }
      if (k === 'trio') {
        const [a, b, c] = J.trio.l,
          t = Contenido.trios[0][J.trio.i];
        if (J.trio.i === 0) {
          J.relacionNueva(a, b).est = J.relacionNueva(a, c).est = 'Rollo a tres bandas';
          J.sumaAfinidad(a, b, 1.5);
          J.sumaAfinidad(a, c, 1.5);
        }
        if (J.trio.i === 1) {
          J.relacionNueva(a, b).est = J.relacionNueva(a, c).est = 'Ruptura en estéreo';
          J.sumaAfinidad(a, b, -4);
          J.sumaAfinidad(a, c, -4);
          J.relacionNueva(b, c).est = 'Alianza inesperada';
          J.sumaAfinidad(b, c, 3);
        }
        if (J.trio.i === 2) {
          J.relacionNueva(b, c).est = 'Pareja sorpresa';
          J.relacionNueva(b, c).p = 1;
          J.sumaAfinidad(b, c, 3);
        }
        J.trio.i++;
        J.fotoRelaciones = null;
        yield J.lamina('escena', 'dia', 'Un lío a tres', J.rellena(t, { A: a, B: b, C: c }), { who: [a, b, c], arco: 1 });
        continue;
      }
      const a = sig(),
        resto = J.vivos().filter(c => c !== a),
        con = resto.filter(c => J.relacion(a, c).h.length);
      const b = con.length && J.azar.si(0.6) ? J.azar.peso(con, c => 1 + Math.abs(J.afinidad(a, c))) : J.azar.de(resto),
        m = { A: a, B: b },
        v = J.afinidad(a, b),
        o = J.relacion(a, b);
      hechas++;
      if (J.azar.si(0.27)) {
        const l = o.p ? 'pareja' : v >= 3.5 ? 'amigos' : v <= -3.5 ? 'enemigos' : 'libre',
          g = J.quedaAlguno(Contenido.conversaciones[l]) ? l : J.quedaAlguno(Contenido.conversaciones.libre) ? 'libre' : null;
        if (g) {
          const t = J.sinRepetir(Contenido.conversaciones[g]);
          if (g !== 'libre') J.sumaAfinidad(a, b, g === 'enemigos' ? -0.5 : 0.5);
          yield J.conversacion('dia', t[0], [
            [a, J.rellena(t[1], m)],
            [b, J.rellena(t[2], m)],
            [a, J.rellena(t[3], m)]
          ]);
          continue;
        }
      }
      if (J.azar.si(0.16)) {
        const ap = Contenido.aptitudes[J.azar.de(a.apt)];
        if (J.quedaAlguno(ap.vida)) {
          J.sumaAfinidad(a, b, 0.5);
          yield J.lamina('escena', 'dia', forma(ap.nombre, a.g), J.rellena(J.sinRepetir(ap.vida), m), { who: [a, b] });
          continue;
        }
      }
      if (rolDe(a) && J.quedaAlguno(Contenido.noTodoEsTalento) && J.azar.si(0.07)) {
        J.sumaAfinidad(a, b, 0.5);
        const T = baja1(rolDe(a));
        yield J.lamina('escena', 'dia', 'No todo es talento', J.rellena(J.sinRepetir(Contenido.noTodoEsTalento), { ...m, T }), {
          who: [a, b]
        });
        continue;
      }
      if (a.tal && !a.luce && Contenido.talentos[a.tal].escena && J.azar.si(0.28)) {
        a.luce = 1;
        J.sumaAfinidad(a, b, 0.5);
        J.escenasUsadas.push(huella('u' + a.tal));
        yield J.lamina('escena', 'dia', rolDe(a), J.rellena(Contenido.talentos[a.tal].escena, m), { who: [a, b] });
        continue;
      }
      if (J.escenasPropias.length && J.azar.si(0.35)) {
        const c = J.azar.de(resto.filter(z => z !== b)),
          p = J.azar.de(J.escenasPropias),
          w = [a, ...(p.includes('{B') ? [b] : []), ...(p.includes('{C') ? [c] : [])];
        yield J.lamina('escena', 'dia', 'Vida diaria', J.rellena(p, { ...m, C: c }), { who: w });
        continue;
      }
      if (hechas === 2 && resto.length > 3 && J.azar.si(0.7)) {
        const c = J.azar.de(resto.filter(z => z !== b));
        yield J.lamina('escena', 'dia', 'Tiempo libre', J.rellena(J.sinRepetir(Contenido.vidaTrios), { ...m, C: c }), {
          who: [a, b, c]
        });
        continue;
      }
      if (o.p && J.quedaAlguno(Contenido.vidaPareja) && J.azar.si(0.75)) {
        const t = J.romance === 'basto' && J.azar.si(0.4) ? J.escenaLio(a, b) : J.rellena(J.sinRepetir(Contenido.vidaPareja), m);
        J.sumaAfinidad(a, b, 0.5);
        yield J.lamina('escena', 'dia', 'En pareja', t, { who: [a, b], rel2: 1 });
        continue;
      }
      if (v >= 4 && J.quedaAlguno(Contenido.vidaAmigos) && J.azar.si(0.55)) {
        J.sumaAfinidad(a, b, 0.5);
        yield J.lamina('escena', 'dia', 'Buena gente', J.rellena(J.sinRepetir(Contenido.vidaAmigos), m), {
          who: [a, b],
          rel2: 1
        });
        continue;
      }
      if (v <= -4 && J.quedaAlguno(Contenido.vidaEnemigos) && J.azar.si(0.55)) {
        J.sumaAfinidad(a, b, -0.5);
        yield J.lamina('escena', 'dia', 'Mala sangre', J.rellena(J.sinRepetir(Contenido.vidaEnemigos), m), {
          who: [a, b],
          rel2: -1
        });
        continue;
      }
      if (J.quedaAlguno(J.caracter(a).vidaDiaria) && J.azar.si(0.25)) {
        yield J.lamina('escena', 'dia', forma(J.caracter(a).nombre, a.g), J.rellena(J.sinRepetir(J.caracter(a).vidaDiaria), m), {
          who: [a, b]
        });
        continue;
      }
      const ev = J.sinRepetir(
        Contenido.diario.filter(
          z =>
            (J.romance || !z[3]) &&
            (v >= 4 ? z[1] > 0 : v <= -4 ? z[1] < 0 : 1) &&
            !(z[3] && (o.fam || [a, b].some(c => J.vivos().some(y => J.relacion(c, y).p && y !== a && y !== b))))
        )
      );
      const d = J.sumaAfinidad(a, b, ev[1] * 0.7, ev[2]);
      if (ev[1] < 0) J.fotoRelaciones = null;
      yield J.lamina('escena', 'dia', 'Vida diaria', J.rellena(ev[0], m), {
        who: [a, b],
        rel2: Math.abs(ev[1]) >= 2 ? Math.sign(ev[1]) : 0
      });
    }
  }
});
