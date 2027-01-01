// Juicio: discusiones, votación y sentencia.
Motor.parte(J => {
  J.debate = function* (hoy) {
    // ---------- Juicio
    yield J.lamina(
      'titulo',
      'rojo',
      hoy.nombreJuicio,
      'Juicio ' + J.capitulo + ', por ' + J.sinNegrita(J.enumera(hoy.modo === 'juicio' ? [hoy.victima] : hoy.victimas)),
      { juicio: 1 }
    );
    yield J.lamina(
      'escena',
      'rojo',
      'Se abre la sesión',
      (J.casos.length ? J.ordena('j') : (J.yaUsados.add(J.director.juicio[0]), J.director.juicio[0])) +
        (J.sigueSiFalla ? '' : ' Y hoy, si falláis, pagáis todos.'),
      { campano: 1 }
    );
    if (hoy.presentes.length >= 5 && J.azar.si(0.55)) {
      const b = J.sinRepetir(Contenido.bandos),
        m = J.azar.mez(hoy.presentes),
        k = Math.ceil(m.length / 2);
      yield J.lamina('bandos', 'rojo', b[0], '', {
        a: [b[1], m.slice(0, k).map(c => c.id)],
        b: [b[2], m.slice(k).map(c => c.id)]
      });
    }
    hoy.acusador = J.azar.de(hoy.restoInocentes.length ? hoy.restoInocentes : [hoy.culpable]);
    hoy.otraPersona = (...x) => {
      const l = hoy.presentes.filter(c => !x.includes(c));
      return l.length ? J.azar.de(l) : null;
    };
    hoy.broncas = [];
    const c1 = hoy.otraPersona(hoy.acusador, hoy.falsoSospechoso);
    hoy.broncas.push([
      hoy.falsoSospechoso,
      J.conversacion('rojo', hoy.falsaPista[0], [
        [hoy.acusador, J.rellena(hoy.falsaPista[2].replace('{obj}', hoy.objeto), { H: hoy.falsoSospechoso })],
        [hoy.falsoSospechoso, J.rellena(J.frase(hoy.falsoSospechoso, 'd'), { K: hoy.falsoSospechoso })],
        c1 && [c1, J.sinRepetir(Contenido.dudas)]
      ])
    ]);
    const en = hoy.presentes
      .filter(
        c =>
          c !== hoy.falsoSospechoso &&
          c !== hoy.acusador &&
          J.afinidad(c, hoy.victima) <= -2 &&
          (J.recuerdoComun(c, hoy.victima, -1) || (J.relacion(c, hoy.victima).a && J.afinidad(c, hoy.victima) < 0))
      )
      .sort((a, b) => J.afinidad(a, hoy.victima) - J.afinidad(b, hoy.victima))[0];
    if (en) {
      const t = J.recuerdoComun(en, hoy.victima, -1),
        x = hoy.otraPersona(en),
        y = hoy.otraPersona(en, x),
        am = J.amigos(en, hoy.presentes, 2).filter(c => c !== x)[0],
        z = J.sinRepetir(Contenido.viejasRencillas),
        mm2 = { H: en, V: hoy.victima },
        zt = k => J.rellena(z[k].replace('{t}', t), mm2);
      hoy.broncas.push([
        en,
        J.conversacion('rojo', t ? J.sinNegrita(zt(0)) : 'Cuentas pendientes', [
          [
            x,
            t
              ? zt(1).replace(/^«([a-zé])/, (q, l) => '«' + l.toUpperCase())
              : `«${J.nombre(en)} y ${J.nombre(hoy.victima)} ya venían reñid${J.rellena('{EV:os|as|es}', { E: en, V: hoy.victima })} de casa. ${J.relacion(en, hoy.victima).a}, ni más ni menos».`
          ],
          [en, J.sinRepetir(Contenido.yaReñian)],
          am ? [am, J.rellena(J.sinRepetir(Contenido.sacanLaCara), mm2)] : y && [y, J.sinRepetir(Contenido.quitanHierro)]
        ])
      ]);
    }
    const pa = J.amigos(
      hoy.victima,
      hoy.presentes.filter(c => c !== hoy.falsoSospechoso),
      3
    )[0];
    if (pa && pa !== en) {
      const x = hoy.otraPersona(pa),
        t = J.recuerdoComun(pa, hoy.victima, 1),
        z = J.sinRepetir(Contenido.lagrimas),
        y = hoy.otraPersona(pa, x);
      hoy.broncas.push([
        pa,
        J.conversacion('rojo', z[0], [
          [x, J.rellena(z[1], { H: pa, V: hoy.victima })],
          [
            pa,
            t && J.azar.si(0.5)
              ? J.azar.de([
                  `«¿Llorar? Llevo toda la noche pensando en ${t}. No me quedan».`,
                  `«Anoche me acordé de ${t} y me reí. Me reí. Ya estaba muerto y yo riéndome».`.replace(
                    'Ya estaba muerto',
                    'Y ya había pasado'
                  )
                ])
              : J.rellena(J.sinRepetir(Contenido.porQueNoLloro), { V: hoy.victima })
          ],
          y && [y, J.sinRepetir(Contenido.pidenCalma)]
        ])
      ]);
    }
    while (hoy.broncas.length < 4) {
      const h = hoy.otraPersona(...hoy.broncas.map(b => b[0])) || J.azar.de(hoy.presentes),
        x = hoy.otraPersona(h) || hoy.acusador,
        y = hoy.otraPersona(h, x),
        b = J.sinRepetir(Contenido.broncas);
      hoy.broncas.push([
        h,
        J.conversacion('rojo', b[0], [
          [x, J.rellena(b[1], { H: h, V: hoy.victima, A: x })],
          [h, J.rellena(b[2], { H: h, V: hoy.victima, A: x, C: y || x })],
          y && [y, J.rellena(b[3], { C: y, V: hoy.victima, H: h, A: x })]
        ])
      ]);
    }
    const saca = [hoy.broncas[0], ...J.azar.mez(hoy.broncas.slice(1)).slice(0, hoy.presentes.length > 5 ? 2 : 1)];
    for (const [i, b] of saca.entries()) {
      J.estadisticas[b[0].id].acusado++;
      yield b[1];
      if (!i && hoy.presentes.length > 4 && J.azar.si(0.6)) {
        const t = J.sinRepetir(Contenido.momentosJuicio),
          w = J.azar.mez(hoy.presentes).slice(0, 3);
        yield J.lamina('escena', 'rojo', t[0], J.rellena(t[1], { A: w[0], B: w[1], C: w[2] }), {
          who: w.slice(0, /\{C\}/.test(t[1]) ? 3 : 2)
        });
      }
    }
    if (hoy.victima2 && hoy.modo === 'juicio') {
      yield J.lamina(
        'escena',
        'negro',
        'El juicio se detiene',
        `La puerta se abre de golpe. Campano, sin aliento: «Ejem. Traigo novedades. Ha aparecido ${J.nombre(hoy.victima2)}. Lo de aparecer es un decir».`,
        { campano: 1 }
      );
      yield* hoy.hallaSegunda();
      for (const p of hoy.guardada) yield hoy.laminaPista(p);
    }
  };

  J.votacion = function* (hoy) {
    const resp = yield J.lamina('acusa', 'rojo', '¿Quién ha sido?', 'Revisa las pistas, tacha a quien no encaje y acusa.', {
      cand: hoy.presentes.map(c => c.id),
      caso: 1
    });
    hoy.elegido = resp == null ? null : J.clase[resp];
    let pf = Math.max(0, J.fallo + efecto(hoy.culpable, 'mentir'));
    pf *= Math.min(1, ...hoy.presentes.filter(c => c !== hoy.culpable).map(c => efecto(c, 'convence')));
    hoy.fallaClase = J.azar.si(pf);
    hoy.bien = J.cfg.decide && hoy.elegido ? hoy.elegido === hoy.culpable : !hoy.fallaClase;
    hoy.condenado = hoy.bien ? hoy.culpable : J.cfg.decide && hoy.elegido ? hoy.elegido : hoy.falsoSospechoso;
    const rz = hoy.pistas
        .filter(p => p.elim.length && p.fr)
        .sort((a, b) => (a.enig || 0) - (b.enig || 0) || b.elim.length - a.elim.length),
      vistos = new Set(),
      habla = J.azar.mez(hoy.inocentes.filter(c => c !== hoy.condenado));
    if (!habla.length) habla.push(hoy.inocentes[0] || hoy.acusador);
    if (hoy.bien)
      for (let i = 0; i < rz.length; i++) {
        const t = rz[i];
        t.elim.forEach(x => vistos.add(x));
        const quedan = hoy.presentes.length - vistos.size;
        if (i > 1 && i < rz.length - 1) continue;
        yield J.lamina(
          'debate',
          'rojo',
          ['hecho', 'dicho', 'dicho2'].includes(t.kind)
            ? J.azar.de(['¡Mentira!', '¡Te he pillado!', '¡Eso es falso!', '¡Repítelo si te atreves!'])
            : J.sinRepetir(Contenido.gritosJuicio),
          `«${alta1(t.fr).replace(/«/g, '“').replace(/»/g, '”')}${/[.?!]$/.test(t.fr) ? '' : '.'}». ${quedan === 1 ? J.sinRepetir(Contenido.cuentan.uno) : J.sinRepetir(Contenido.cuentan.mas).replace('{n}', quedan)}`.replace(
            '.». ',
            '». '
          ),
          { who: [habla[i % habla.length]] }
        );
      }
    hoy.acusaFinal = J.azar.peso(habla, c => 1 + J.estadisticas[c.id].pistas);
    J.estadisticas[hoy.acusaFinal.id].pistas++;
    const leal =
      J.hayGiros &&
      J.amigos(
        hoy.condenado,
        hoy.presentes.filter(c => c !== hoy.acusaFinal && c !== hoy.culpable),
        4
      )[0];
    yield J.conversacion('rojo', 'La acusación final', [
      [hoy.acusaFinal, J.rellena(J.frase(hoy.acusaFinal, 'a'), { H: hoy.condenado }) + ` Señala a ${J.nombre(hoy.condenado)}.`],
      [hoy.condenado, J.rellena(J.frase(hoy.condenado, 'n'), { K: hoy.condenado })],
      leal && J.azar.si(0.7)
        ? [
            leal,
            J.azar.de([
              `«¡He sido yo! ¡Dejad en paz a ${J.nombre(hoy.condenado)}!». No sabe ni qué arma se usó.`,
              `«¡No le toquéis! ¡Que os equivocáis!». Le tiembla la voz en la última palabra.`
            ])
          ]
        : null
    ]);
    if (hoy.bien && !hoy.matanza)
      for (const d of hoy.muertes)
        yield J.lamina(
          'reconstruye',
          'papel',
          hoy.victima2 ? 'Cómo murió ' + J.clase[d.id].name : 'Reconstrucción del crimen',
          d.como,
          { who: [hoy.culpable, J.clase[d.id]] }
        );
    yield J.lamina('escena', 'rojo', 'Hora de votar', J.ordena('v'), { campano: 1 });
    const vot = {};
    hoy.presentes.forEach(v => {
      let x = hoy.condenado;
      if (v === hoy.condenado || leal === v || J.azar.si(0.13))
        x = J.azar.peso(
          hoy.presentes.filter(c => c !== v),
          c => (c === hoy.condenado ? 0.01 : Math.max(0.3, 1 - J.afinidad(v, c) * 0.3))
        );
      vot[x.id] = (vot[x.id] || 0) + 1;
    });
    const max = () =>
      Math.max(
        0,
        ...Object.keys(vot)
          .filter(k => +k !== hoy.condenado.id)
          .map(k => vot[k])
      );
    while ((vot[hoy.condenado.id] || 0) <= max()) {
      const o = Object.keys(vot)
        .filter(k => +k !== hoy.condenado.id)
        .sort((a, b) => vot[b] - vot[a])[0];
      vot[o]--;
      vot[hoy.condenado.id] = (vot[hoy.condenado.id] || 0) + 1;
    }
    yield J.lamina('votos', 'rojo', 'Recuento', '', {
      votos: Object.entries(vot)
        .filter(x => x[1])
        .map(([k, v]) => [+k, v])
        .sort((a, b) => b[1] - a[1]),
      total: hoy.presentes.length
    });
  };

  J.sentencia = function* (hoy) {
    hoy.ficha = {
      n: J.capitulo,
      nom: hoy.matanza ? hoy.nombreJuicio : J.sinNegrita(hoy.victimas.map(hoy.nombreDe).join(' / ')),
      mu: hoy.muertes,
      K: hoy.culpable.id,
      C: hoy.complice ? hoy.complice.id : null,
      duo: hoy.plan.duo,
      bien: hoy.bien,
      W: hoy.condenado.id,
      det: hoy.acusaFinal.id,
      acierto: hoy.elegido ? hoy.elegido === hoy.culpable : null,
      cast: null,
      falso: hoy.montaje,
      matanza: hoy.matanza
    };
    J.casos.push(hoy.ficha);

    if (!hoy.bien && !J.sigueSiFalla) {
      yield J.lamina(
        'veredicto',
        'negro',
        'Veredicto equivocado',
        `La clase señala a ${J.nombre(hoy.condenado)} y mete la pata hasta el fondo. Fue ${J.nombre(hoy.culpable)}.`,
        { who: [hoy.culpable], bien: hoy.bien }
      );
      for (const d of hoy.muertes) yield J.lamina('escena', 'negro', d.label, d.why, { who: [J.clase[d.por], J.clase[d.id]] });
      const socio = hoy.motivo.id === 'parejas' && J.clase[hoy.reparto.par[hoy.culpable.id]],
        sal = socio && !socio.fin && socio !== J.cerebro ? socio : null,
        caen = J.vivos().filter(c => c !== hoy.culpable && c !== J.cerebro && c !== sal);
      caen.forEach(c => J.muere(c, 'juicio', hoy.culpable));
      yield J.lamina(
        'muchos',
        'negro',
        'Castigo colectivo',
        'Campano se frota las manos. El suelo de la sala se abre como un libro y la clase entera cae al índice. Se apagan todas las luces.',
        { who: caen }
      );
      if (sal)
        yield J.lamina(
          'escena',
          'negro',
          'De dos en dos',
          `Las normas eran las normas: ${J.nombre(sal)} estaba en pareja con ${J.nombre(hoy.culpable)} y sale también. No le da las gracias.`,
          { who: [sal, hoy.culpable] }
        );
      if (J.cerebro) {
        J.cerebro.fin = null;
        yield J.lamina(
          'veredicto',
          'rojo',
          'El cerebro del juego',
          `Desde la sala de control alguien aplaude. ${J.nombre(J.cerebro)} dirigía a Campano desde el primer día y nadie se enteró.`,
          { who: [J.cerebro], cerebro: 1 }
        );
        yield J.lamina('archivo', 'negro', J.trama.nombre, J.rellena(J.trama.verdad, { K: J.cerebro }), {
          who: [J.cerebro],
          lore: 1
        });
        J.cerebro.fin = ['cerebro', J.capitulo, null];
      }
      hoy.culpable.gana = true;
      if (sal) sal.gana = true;
      yield* J.cierre('culpable', sal ? [hoy.culpable, sal] : [hoy.culpable]);
      return true;
    }
    if (!hoy.bien) {
      // el juego sigue: paga alguien inocente y el caso queda abierto
      yield J.lamina(
        'veredicto',
        'negro',
        'Veredicto equivocado',
        `La clase condena a ${J.nombre(hoy.condenado)}. ${hoy.elegido === hoy.culpable ? 'Tú lo tenías claro, pero nadie te hizo caso.' : 'Hay un silencio raro en la sala.'}`,
        { who: [hoy.condenado], bien: hoy.bien, oculto: 1 }
      );
      const qu = J.amigos(hoy.condenado, J.vivos(), 2)[0];
      yield J.conversacion('negro', 'Nadie le cree', [
        [
          hoy.condenado,
          `«Os lo voy a repetir una vez: no he sido yo. Y cuando os deis cuenta, seguirá ahí, cenando con vosotros».`
        ],
        qu && [
          qu,
          J.relacion(qu, hoy.condenado).p
            ? `«¡Yo dormí a su lado, joé! ¡No salió de la cama!». Nadie quiere oírlo.`
            : J.recuerdoComun(qu, hoy.condenado, 1)
              ? `«Quien hizo conmigo lo de ${J.recuerdoComun(qu, hoy.condenado, 1).replace(/^lo de /, '')} no mata a nadie».`.replace(
                  'lo de la',
                  'la'
                )
              : '«Nos estamos equivocando. Lo sé, lo sé, lo sé».'
        ]
      ]);
      const cs = J.castigo(hoy.condenado);
      hoy.ficha.cast = cs[0];
      J.muere(hoy.condenado, 'juicio', hoy.culpable);
      J.otrasMuertes.push({ id: hoy.condenado.id, cap: J.capitulo, t: 'Pagó por un crimen que no cometió' });
      yield J.lamina('castigo', 'negro', cs[0], cs[1], { who: [hoy.condenado] });
      yield J.apagaLuz(hoy.condenado);
      yield* J.reacciona(hoy.condenado, 'inocente');
      yield J.lamina('escena', 'rojo', Contenido.casoAbierto[0][0], Contenido.casoAbierto[0][1], { campano: 1 });
      hoy.culpable.impune = J.capitulo;
      J.sinResolver.push(hoy.ficha);
      yield J.lamina('caso', 'papel', hoy.ficha.nom, '', { caso: { ...hoy.ficha, K: null, C: null, oculto: 1 } });
    } else {
      yield J.lamina(
        'veredicto',
        'rojo',
        'Culpable',
        `La clase acierta. ${J.nombre(hoy.culpable)} mató a ${J.enumera(hoy.matanza ? [hoy.victima] : hoy.victimas)}.`,
        { who: [hoy.culpable], bien: hoy.bien }
      );
      yield* J.derrumbe(hoy.culpable, hoy.matanza ? [hoy.victima] : hoy.victimas, hoy.complice, hoy.inocentes);
      for (const d of hoy.matanza ? [hoy.muertes[hoy.muertes.length - 1]] : hoy.muertes)
        yield J.lamina(
          'escena',
          'negro',
          hoy.victima2 ? `Por qué ${J.clase[d.id].name}: ${baja1(d.label)}` : 'Por qué: ' + baja1(d.label),
          d.why,
          { who: [hoy.culpable, J.clase[d.id], ...(hoy.complice && d === hoy.muertes[0] ? [hoy.complice] : [])] }
        );
      if (hoy.complice) {
        hoy.inocentes
          .filter(c => c !== hoy.complice && (J.afinidad(c, hoy.victima) >= 2 || J.azar.si(0.2)))
          .slice(0, 3)
          .forEach(c => J.sumaAfinidad(c, hoy.complice, -3, 'el plan con ' + hoy.culpable.name));
        J.sorpresas.push([hoy.complice, hoy.plan.duo === 1 ? 'Se rajó en la puerta' : 'Cómplice de ' + hoy.culpable.name]);
      }
      const cs = J.castigo(hoy.culpable);
      hoy.ficha.cast = cs[0];
      J.muere(hoy.culpable, 'castigo');
      yield J.lamina('castigo', 'negro', cs[0], cs[1], { who: [hoy.culpable] });
      yield J.apagaLuz(hoy.culpable);
      yield* J.reacciona(hoy.culpable, 'culpable');
      yield J.lamina('caso', 'papel', hoy.ficha.nom, '', { caso: hoy.ficha });
    }
    yield* J.destapaLazos(J.clase.filter(c => c.fin && c.fin[1] === J.capitulo && c !== J.cerebro));
    for (const c0 of [...J.sinResolver])
      if (J.clase[c0.K].fin && c0 !== hoy.ficha) yield J.destapaCaso(c0, 'Un caso cerrado tarde');
    for (const t of J.topos)
      if (!t.visto && t.c.fin) {
        t.visto = true;
        J.sorpresas.push([t.c, t.k.nombre]);
        yield J.lamina(
          'escena',
          'papel',
          'Un secreto póstumo',
          J.azar.de([
            `En la taquilla de ${J.nombre(t.c)} hay un transmisor. Trabajaba para Campano, y nadie llegó a preguntarle por qué.`,
            `Suena un pitido bajo la cama de ${J.nombre(t.c)}: «informe de hoy, por favor». Era el topo. Ya no va a contestar.`
          ]),
          { who: [t.c] }
        );
      }
    if (hoy.curio)
      yield J.lamina('curios', 'papel', hoy.curio[0], hoy.curio[1], { items: hoy.curio[2].map(([i, t]) => [i, J.pule(t)]) });
    else
      yield J.lamina('escena', 'papel', 'Después del juicio', J.sinRepetir(Contenido.trasElJuicio), {
        who: J.azar.mez(J.vivos()).slice(0, 2)
      });
    yield J.lamina('mapa', 'papel', 'Cómo está el patio', `Fin del capítulo ${J.capitulo}. Quedan ${J.vivos().length}.`);
  };
});
