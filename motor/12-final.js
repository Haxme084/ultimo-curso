// Capítulo final, desenlace y resumen.
Motor.parte(J => {
  J.final = function* () {
    // ---------- Final
    J.capitulo++;
    J.tituloCapitulo = 'Último capítulo';
    yield J.lamina('titulo', 'negro', 'Capítulo final', J.cerebro ? 'El cerebro del juego' : 'La última campanada', {
      grande: 1
    });
    if (!J.grano || !J.cerebro)
      yield J.lamina(
        'escena',
        'negro',
        'La sala de control',
        `${J.vivos().length > 5 ? 'Quienes quedan' : J.enumera(J.vivos())} encuentran una puerta escondida en ${J.azar.de(J.zonasAbiertas)[0]}. Detrás hay pantallas: desde aquí se ha controlado todo.`,
        { who: J.vivos().slice(0, 3) }
      );
    for (const x of J.papeles.splice(0, J.grano ? 1 : 2))
      yield J.lamina('archivo', 'papel', x[0], J.rellena(x[1], { A: J.azar.de(J.vivos()) }), {
        who: [J.azar.de(J.vivos())],
        lore: 1
      });
    let bienF2 = null;
    if (J.cerebro) {
      const oculto = !!J.cerebro.fin,
        cand = oculto ? [...J.vivos(), J.cerebro] : J.vivos(),
        busca = J.vivos().filter(c => c !== J.cerebro);
      if (oculto)
        yield J.lamina(
          'escena',
          'negro',
          'Falta un cuerpo',
          `En la enfermería hay una camilla vacía: la de ${J.nombre(J.cerebro)}. ${J.culpableEnganado ? `¿Y si nunca hubo cuerpo? Entonces ${J.nombre(J.culpableEnganado)} pagó por un crimen que no existió.` : 'Su castigo fue de mentira. Quien manda aquí no se castiga a sí mismo.'}`,
          { who: J.culpableEnganado ? [J.cerebro, J.culpableEnganado] : [J.cerebro] }
        );
      if (J.notasFalsas.length) {
        const s = [...new Set(J.notasFalsas)];
        yield J.lamina(
          'escena',
          'papel',
          'Un cajón lleno de notas',
          `Están los borradores: «va a por ti esta noche». ${J.enumera(s)} no se lo ${s.length > 1 ? 'inventaron' : 'inventó'}. Alguien del grupo empujó las fichas.`,
          { who: s.slice(0, 2) }
        );
      }
      while (J.pistasCerebroDadas.length < 2 && J.pistasCerebro.length) yield J.pistaDelCerebro(J.azar.de(busca));
      let otros = cand.filter(c => c !== J.cerebro && J.pistasCerebroDadas.every(p => p.test(c)));
      if (!J.grano)
        yield J.lamina('normas', 'papel', 'Todo lo que sabemos del cerebro', '', { lista: J.pistasCerebroDadas.map(p => p.s) });
      while (otros.length) {
        const g = otros.splice(0, 3);
        yield J.lamina(
          'pista',
          'negro',
          'Mientras hablaba el director',
          `Una grabación demuestra que ${J.enumera(g)} ${g.length > 1 ? 'estaban' : 'estaba'} a la vista de todo el mundo mientras Campano hablaba en directo.`,
          { who: [J.azar.de(busca)], kind: 'coartada', elim: g.map(c => c.id), cerebro: 1 }
        );
      }
      if (!J.grano)
        yield J.lamina('titulo', 'rojo', 'La mano que mueve los hilos', 'Juicio final, contra el cerebro del juego', {
          juicio: 1
        });
      const resp = J.mira
        ? null
        : yield J.lamina('acusa', 'rojo', '¿Quién es el cerebro?', 'Junta las pistas negras de todos los capítulos y acusa.', {
            cand: cand.map(c => c.id),
            final: 1,
            sol: J.cerebro.id
          });
      const pick = resp == null ? null : J.clase[resp],
        bien = !(J.cfg.decide && pick && pick !== J.cerebro),
        W = bien ? J.cerebro : pick,
        hb = busca.filter(c => c !== W);
      J.aciertoFinal = pick ? pick === J.cerebro : null;
      const det =
        J.prota && hb.includes(J.prota) ? J.prota : J.azar.peso(hb.length ? hb : busca, c => 1 + J.estadisticas[c.id].pistas);
      yield J.conversacion('rojo', 'La última acusación', [
        [det, J.rellena(J.frase(det, 'a'), { H: W }) + ` Señala a ${J.nombre(W)}.`],
        !oculto || W !== J.cerebro ? [W, J.rellena(J.frase(W, 'n'), { K: W })] : null
      ]);
      if (!bien && J.sigueSiFalla && W !== J.cerebro && !W.fin) {
        const cs = J.castigo(W);
        J.muere(W, 'juicio', J.cerebro);
        J.otrasMuertes.push({ id: W.id, cap: J.capitulo, t: 'Le tomaron por el cerebro del juego' });
        yield J.lamina('castigo', 'negro', cs[0], cs[1], { who: [W] });
      }
      J.cerebro.fin = null;
      yield J.lamina(
        'veredicto',
        bien ? 'rojo' : 'negro',
        bien ? 'El cerebro del juego' : 'No era esa persona',
        bien
          ? `Campano se apaga y cae al suelo. ${J.nombre(J.cerebro)} ${oculto ? 'sale de detrás de las pantallas' : 'se levanta'} y empieza a aplaudir.${oculto ? ' Nunca llegó a morir.' : ''}`
          : `Silencio. Luego, una risa. ${J.nombre(J.cerebro)} era el cerebro desde el principio.`,
        { who: [J.cerebro], cerebro: 1, bien }
      );
      yield J.lamina('archivo', 'negro', J.trama.nombre, J.rellena(J.trama.verdad, { K: J.cerebro }), {
        who: [J.cerebro],
        lore: 1
      });
      const viv = J.vivos().filter(c => c !== J.cerebro),
        am = J.amigos(J.cerebro, viv, 1.5)[0],
        eno = J.enemigos(J.cerebro, viv)[0],
        otro = J.azar.de(viv.filter(c => c !== am && c !== eno)) || null,
        t = am && J.recuerdoComun(am, J.cerebro, 1),
        mu = J.clase.filter(c => c.fin && c !== J.huido)[0];
      yield J.conversacion('negro', 'Cara a cara', [
        am
          ? [
              am,
              J.relacion(am, J.cerebro).p
                ? '«¿Algo de lo nuestro fue verdad?».'
                : t
                  ? `«¿Y ${t}? ¿Eso también estaba en el guion?».`
                  : '«Tú y yo éramos colegas».'
            ]
          : [viv[0], '«Comías con nosotros. Todos los días. Nos pasabas la sal».'],
        [
          J.cerebro,
          am
            ? J.azar.de([
                '«Eso no estaba en el plan». Tarda demasiado en decirlo.',
                '«Tú eras lo único que no quería perder».',
                '«Hubo días en que se me olvidaba por qué os tenía aquí».',
                '«No me mires así. Así, no».',
                '«Intenté que no te tocara. Tres veces».'
              ])
            : '«Alguien tenía que pasarla».'
        ],
        eno
          ? [
              eno,
              J.azar.de([
                '«Sabía que me caías mal por algo».',
                '«Lo dije el primer día. Nadie me hizo caso».',
                '«Ahora entiendo por qué tenías respuesta para todo».',
                '«Tantas noches vigilándote y no lo vi».'
              ])
            ]
          : mu && otro
            ? [otro, `«Por ${J.nombre(mu)}. Por cada persona que falta en esta sala».`]
            : null,
        [
          J.cerebro,
          J.azar.de([
            '«Volvería a hacerlo. Con mejor iluminación».',
            '«¿Queréis saber lo peor? Que os he cogido cariño».',
            '«Me preguntaba cuánto tardaríais. He perdido una apuesta conmigo».'
          ])
        ]
      ]);
      if (!bien && !J.sigueSiFalla) {
        const caen = J.vivos().filter(c => c !== J.cerebro);
        caen.forEach(c => J.muere(c, 'juicio', J.cerebro));
        J.cerebro.gana = true;
        yield J.lamina(
          'muchos',
          'negro',
          'Repetimos curso',
          'Las pantallas se encienden a la vez: «Suspenso general». La sala se queda a oscuras.',
          { who: caen }
        );
        yield* J.cierre('cerebro', [J.cerebro]);
        return true;
      }
    } else {
      yield J.lamina(
        'escena',
        'negro',
        'Nadie al otro lado',
        'No hay cerebro. Solo un programa que alguien dejó encendido hace años.',
        { campano: 1 }
      );
      yield J.lamina('archivo', 'negro', J.trama.nombre, J.trama.sinCerebro, { who: [J.azar.de(J.vivos())], lore: 1 });
    }

    for (const t of J.topos)
      if (t.visto && t.m && !t.c.fin && t.c !== J.cerebro && (!t.real || !t.real.fin))
        yield J.lamina('escena', 'papel', 'Lo que queda del topo', J.rellena(t.k.final, t.m), { who: [t.c] });
    for (const c of [...J.sinResolver]) yield J.destapaCaso(c, 'Confesión en la puerta');
    if (J.llaves.length) {
      const [X, Y] = J.llaves[0],
        y = Y && !Y.fin && Y !== J.cerebro ? Y : J.azar.de(J.vivos().filter(c => c !== J.cerebro));
      yield J.lamina(
        'escena',
        'papel',
        'Gracias a ' + X.name,
        `Lo que dejó ${J.nombre(X)} encaja justo aquí. ${J.nombre(y)} cierra los ojos un segundo antes de girar la mano. La primera cerradura cede.`,
        { who: [X, y], eco: 1 }
      );
    }
    const vuelve = J.huido && J.huido.fin && J.huido.fin[0] === 'fuga';
    if (vuelve) {
      J.huido.fin = null;
      J.sorpresas.push([J.huido, 'Volvió a por el resto']);
      yield J.lamina('escena', 'dia', Contenido.vuelve[0], J.rellena(Contenido.vuelve[1], { A: J.huido }), { who: [J.huido] });
    }
    const q = J.vivos().filter(c => c !== J.cerebro),
      unidad = q.reduce((s, a, i) => s + q.slice(i + 1).reduce((t, b) => t + J.afinidad(a, b), 0), 0);
    const fin =
        !vuelve && !J.llaves.length && J.azar.si(Math.max(0.04, Math.min(0.25, 0.13 - unidad * 0.008)))
          ? 'desesperacion'
          : q.length > 2 && !vuelve && J.azar.si(0.17)
            ? 'sacrificio'
            : 'esperanza',
      si = fin === 'desesperacion' ? Math.floor((q.length - 1) / 2) : q.length;
    yield J.lamina('votos', 'rojo', '¿Salir o quedarse?', '', {
      votos: [
        ['Esperanza', si],
        ['Miedo', q.length - si]
      ],
      total: q.length
    });
    if (J.cerebro && fin !== 'desesperacion') {
      const cs = J.castigo(J.cerebro);
      J.muere(J.cerebro, 'cerebro');
      yield J.lamina('castigo', 'negro', cs[0], cs[1], { who: [J.cerebro] });
    }
    const S = fin === 'sacrificio' ? J.azar.peso(q, c => (c.pers === 'leal' || c.pers === 'buenazo' || c.debe ? 4 : 1)) : null;
    yield J.lamina(
      'escena',
      fin === 'desesperacion' ? 'negro' : 'dia',
      Contenido.finales[fin][0],
      J.rellena(Contenido.finales[fin][1], { S: S || q[0], F: J.mapa.salida }) +
        (S && S.debe ? ` «Se lo debía a ${J.nombre(S.debe)}».` : ''),
      { who: S ? [S] : q.slice(0, 3) }
    );
    if (S) {
      J.muere(S, 'sacrificio');
      J.otrasMuertes.push({ id: S.id, cap: J.capitulo, t: 'Sujetó la puerta para que saliera el resto' });
    }
    let gan;
    if (fin === 'desesperacion') {
      q.forEach(c => (c.fin = ['atrapado', J.capitulo, null]));
      gan = J.cerebro ? [J.cerebro] : [];
      if (J.cerebro) J.cerebro.gana = true;
    } else {
      gan = q.filter(c => c !== S);
      gan.forEach(c => (c.gana = true));
      if (!J.grano) yield J.lamina('archivo', 'dia', 'Lo que hay fuera', J.trama.fuera, { who: gan.slice(0, 1), lore: 1 });
    }
    yield* J.cierre(fin === 'desesperacion' ? (J.cerebro ? 'cerebro' : 'nadie') : 'supervivientes', gan);
  };

  Object.assign(J, { cierre });

  function* cierre(tipo, gan) {
    J.tituloCapitulo = 'Final';
    if (J.prota && J.protas.length && J.prota.gana !== undefined) J.sorpresas.push([J.prota, 'Terminó el cuaderno']);
    if (J.huido && J.huido.fin && J.huido.fin[0] === 'fuga') {
      J.huido.fin = null;
      J.huido.gana = true;
      J.sorpresas.push([J.huido, 'Se escapó de verdad']);
      if (!gan.includes(J.huido)) gan.push(J.huido);
    }
    const T = {
      supervivientes: gan.length === 1 ? 'Una sola persona sale' : 'Han sobrevivido',
      culpable: gan.length > 1 ? 'Se gradúan' : 'Se gradúa',
      cerebro: 'Gana el cerebro del juego',
      nadie: 'No gana nadie'
    }[tipo];
    const sub = J.pule(
      {
        supervivientes: J.azar.de([
          'Salen por la puerta grande y sin mirar atrás.',
          'Nadie habla hasta que dejan de ver el edificio.',
          'Cuentan cuántos son. Lo cuentan dos veces.',
          'Salen de la mano, por si acaso.',
          'Prometen verse cada año. Lo van a cumplir.'
        ]),
        culpable: 'El crimen perfecto existía.',
        cerebro: 'El curso que viene, más.',
        nadie: 'Campano vuelve a dar la hora.'
      }[tipo]
    );
    yield J.lamina('ganador', tipo === 'supervivientes' ? 'dia' : 'negro', T, sub, { who: gan, gana: 1 });
    const top = k => J.clase.map((c, i) => [c.id, J.estadisticas[i][k]]).sort((a, b) => b[1] - a[1])[0],
      ent = Object.entries(J.relaciones)
        .filter(([, o]) => J.esImportante(o))
        .map(([k, o]) => {
          const [a, b] = k.split('-').map(Number),
            h = o.h.filter(x => !x.prev && !x.est).sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
          return { a, b, v: o.v, p: o.p, est: o.est, prev: o.a, t: (h.find(x => x.d * o.v > 0) || { t: '' }).t };
        });
    const con = J.casos.filter(c => c.acierto !== null),
      res = {
        T,
        sub,
        gan: gan.map(c => c.id),
        mm: J.cerebro ? J.cerebro.id : null,
        casos: J.casos,
        otras: J.otrasMuertes.map(o => ({ ...o, t: J.pule(o.t) })),
        trama: J.trama.nombre,
        verdad: J.sinNegrita(J.pule(J.rellena(J.cerebro ? J.trama.verdad : J.trama.sinCerebro, { K: J.cerebro || J.clase[0] }))),
        oculto: J.culpableEnganado ? J.culpableEnganado.id : null,
        guion: Contenido.guiones[J.guion][0],
        director: J.director.nombre,
        mapa: J.mapa.nombre,
        hist: J.sorpresas.map(([c, t]) => [c.id, J.pule(t)]),
        bien: ent
          .filter(x => x.p || x.v >= 3 || (x.est && x.v > 0))
          .sort((x, y) => (y.p ? 9 : 0) + y.v - x.v - (x.p ? 9 : 0))
          .slice(0, 5),
        mal: ent
          .filter(x => !x.p && (x.v <= -3 || (x.est && x.v < 0)))
          .sort((x, y) => x.v - y.v)
          .slice(0, 5),
        previas: J.previas.map(([a, b, d]) => [a.id, b.id, d.que]),
        olfato: top('pistas'),
        sosp: top('acusado'),
        tu:
          con.length || J.aciertoFinal !== null
            ? [con.filter(c => c.acierto).length + (J.aciertoFinal ? 1 : 0), con.length + (J.aciertoFinal !== null ? 1 : 0)]
            : null,
        mot: con.some(c => c.motivo !== null) ? con.filter(c => c.motivo).length : null,
        protas: J.protas.map(([c, n]) => [c.id, n]),
        fines: J.clase.map(c => ({ id: c.id, fin: c.fin, gana: !!c.gana, mm: c === J.cerebro }))
      };
    yield J.lamina('orla', 'papel', J.sitio, 'Orla del curso', { fines: res.fines });
    yield J.lamina('resumen', 'papel', 'Resumen del curso', J.sitio, { res, fin: 1 });
  }
});
