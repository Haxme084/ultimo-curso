// Vida diaria entre crimen y crimen.
Motor.parte(J => {
  Object.assign(J, { vidaDiaria: vida });

  // ---------- Vida diaria de un capítulo
  function* vida() {
    // Solo entra lo que cambia algo: historias en marcha, secretos, broncas y escenas que dejan huella en una relación
    let propias = 0;
    const cola = [];
    const act = J.arcos.filter(x => !x.A.fin && !x.B.fin && x.i < x.a.pasos.length);
    if (!act.length || (!J.grano && act.length < 2)) {
      J.nuevoArco();
      const n = J.arcos[J.arcos.length - 1];
      if (n && !n.i && !act.includes(n) && !n.A.fin && !n.B.fin) act.push(n);
    }
    act
      .sort((x, y) => y.i - x.i)
      .slice(0, 2)
      .forEach(x => cola.push(['arco', x]));
    for (
      let i = 0;
      i < (J.grano ? (J.prota || !act.length || J.azar.si(0.3) ? 1 : 0) : 2) + (J.guion === 'tranquilo' ? 2 : 0);
      i++
    )
      cola.push(['libre']);
    if (J.trio && J.trio.i < 3 && J.trio.l.every(c => !c.fin)) cola.push(['trio']);
    {
      const z = J.empenos.filter(x => !x.A.fin && x.st < 2).sort((x, y) => y.st - x.st)[0];
      if (z) {
        if (z.B.fin || z.B === z.A) z.B = J.amigos(z.A, J.vivos(), -3)[0] || J.azar.de(J.vivos().filter(c => c !== z.A));
        // el indicio sale en la vida diaria; la verdad puede salir aquí o en el juicio
        if (!z.st || z.cap < J.capitulo - 1 || J.azar.si(0.4)) cola.push(['emp', z]);
      }
    }
    if (!J.grano) {
      const l = [];
      for (const a of J.vivos())
        for (const b of J.vivos())
          if (a !== b && J.afinidad(a, b) <= -4) for (const c of J.amigos(a, J.vivos(), 2.5)) if (c !== b) l.push([a, b, c]);
      if (l.length && J.azar.si(0.4)) cola.push(['partido', J.azar.de(l)]);
    }
    // Las escenas sueltas se centran en quien ya tiene algo a medias
    const foco = new Set([...act.flatMap(x => [x.A, x.B]), ...J.empenos.map(z => z.A)]);
    let primera = true;
    for (const [k, x] of J.azar.mez(cola)) {
      if (k === 'emp') {
        x.st++;
        x.cap = J.capitulo;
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
      const a = primera && J.prota ? J.prota : J.azar.peso(J.vivos(), c => (foco.has(c) ? 3 : 1)),
        resto = J.vivos().filter(c => c !== a),
        con = resto.filter(c => J.relacion(a, c).h.length);
      primera = false;
      const b = con.length && J.azar.si(0.7) ? J.azar.peso(con, c => 1 + Math.abs(J.afinidad(a, c))) : J.azar.de(resto),
        m = { A: a, B: b },
        v = J.afinidad(a, b),
        o = J.relacion(a, b);
      if (J.escenasPropias.length && J.azar.si(0.35)) {
        const c = J.azar.de(resto.filter(z => z !== b)),
          p = J.azar.de(J.escenasPropias),
          w = [a, ...(p.includes('{B') ? [b] : []), ...(p.includes('{C') ? [c] : [])];
        yield J.lamina('escena', 'dia', 'Vida diaria', J.rellena(p, { ...m, C: c }), { who: w });
        continue;
      }
      const l = o.p ? 'pareja' : v >= 3.5 ? 'amigos' : v <= -3.5 ? 'enemigos' : null;
      if (!J.grano && l && J.quedaAlguno(Contenido.conversaciones[l]) && J.azar.si(0.4)) {
        const t = J.sinRepetir(Contenido.conversaciones[l]);
        J.sumaAfinidad(a, b, l === 'enemigos' ? -1 : 1);
        yield J.conversacion('dia', t[0], [
          [a, J.rellena(t[1], m)],
          [b, J.rellena(t[2], m)],
          [a, J.rellena(t[3], m)]
        ]);
        continue;
      }
      // «Completo»: como mucho una escena por capítulo para conocer a alguien
      if (!J.grano && !propias && J.azar.si(0.55)) {
        propias = 1;
        const ap = Contenido.aptitudes[J.azar.de(a.apt)],
          ops = [
            a.tal &&
              !a.luce &&
              Contenido.talentos[a.tal].escena && [rolDe(a), () => ((a.luce = 1), Contenido.talentos[a.tal].escena)],
            J.quedaAlguno(ap.vida) && [forma(ap.nombre, a.g), () => J.sinRepetir(ap.vida)],
            J.quedaAlguno(J.caracter(a).vidaDiaria) && [
              forma(J.caracter(a).nombre, a.g),
              () => J.sinRepetir(J.caracter(a).vidaDiaria)
            ],
            rolDe(a) &&
              J.quedaAlguno(Contenido.noTodoEsTalento) && ['No todo es talento', () => J.sinRepetir(Contenido.noTodoEsTalento)],
            J.quedaAlguno(Contenido.conversaciones.libre) && ['', () => J.sinRepetir(Contenido.conversaciones.libre)],
            resto.length > 3 && J.quedaAlguno(Contenido.vidaTrios) && ['Tiempo libre', () => J.sinRepetir(Contenido.vidaTrios)]
          ].filter(Boolean),
          z = J.azar.de(ops);
        if (z) {
          const t = z[1]();
          const tres = z[0] === 'Tiempo libre' ? J.azar.de(resto.filter(c => c !== b)) : null;
          if (tres) m.C = tres;
          J.sumaAfinidad(a, b, 1.5);
          if (Array.isArray(t))
            yield J.conversacion('dia', t[0], [
              [a, J.rellena(t[1], m)],
              [b, J.rellena(t[2], m)],
              [a, J.rellena(t[3], m)]
            ]);
          else
            yield J.lamina('escena', 'dia', z[0], J.rellena(t, rolDe(a) ? { ...m, T: baja1(rolDe(a)) } : m), {
              who: [a, b, tres].filter(Boolean)
            });
          continue;
        }
      }
      if (o.p && J.quedaAlguno(Contenido.vidaPareja)) {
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
      const ev = J.sinRepetir(
        Contenido.diario.filter(
          z =>
            (J.romance || !z[3]) &&
            z[2] &&
            (!J.grano || Math.abs(z[1]) >= 2) &&
            (v >= 4 ? z[1] > 0 : v <= -4 ? z[1] < 0 : 1) &&
            !(z[3] && (o.fam || [a, b].some(c => J.vivos().some(y => J.relacion(c, y).p && y !== a && y !== b))))
        )
      );
      const d = J.sumaAfinidad(a, b, ev[1], ev[2]);
      if (ev[1] < 0) J.fotoRelaciones = null;
      yield J.lamina('escena', 'dia', 'Vida diaria', J.rellena(ev[0], m), {
        who: [a, b],
        rel2: Math.abs(ev[1]) >= 2 ? Math.sign(ev[1]) : 0
      });
    }
  }
});
