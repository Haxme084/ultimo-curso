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
    if (!J.sigueSiFalla && !J.casos.length)
      yield J.lamina('escena', 'rojo', 'Se abre la sesión', J.ordena('j') + ' Y hoy, si falláis, pagáis todos.', {
        campano: 1
      });
    hoy.acusador =
      J.prota && hoy.restoInocentes.includes(J.prota)
        ? J.prota
        : J.azar.de(hoy.restoInocentes.length ? hoy.restoInocentes : [hoy.culpable]);
    const H = hoy.falsoSospechoso;
    J.estadisticas[H.id].acusado++;
    // 1. La pista falsa se aclara: o sale el secreto que escondía, o explica qué hacía
    const acusa = J.rellena(hoy.falsaPista[2].replace('{obj}', hoy.objeto), { H });
    if (hoy.secreto) {
      const z = hoy.secreto;
      if (!hoy.inocentes.includes(z.B) || z.B === H)
        z.B = J.amigos(H, hoy.inocentes, 0)[0] || J.azar.de(hoy.inocentes.filter(c => c !== H));
      z.st = 2;
      J.sumaAfinidad(H, z.B, z.k.afinidad, 'lo que contó en el juicio');
      J.sumaAfinidad(hoy.acusador, H, -1);
      J.sorpresas.push([H, z.k.titulo]);
      const e = J.conversacion('rojo', z.k.titulo, [
        [hoy.acusador, acusa],
        [H, '«No maté a nadie. Escondía otra cosa». Y por fin la cuenta.'],
        [z.B, J.rellena(z.k.verdad, { A: H, B: z.B })]
      ]);
      e.fondo = 1;
      yield e;
    } else {
      const Q =
          J.amigos(H, hoy.inocentes, -2).filter(c => c !== hoy.acusador)[0] || J.azar.de(hoy.inocentes.filter(c => c !== H)),
        t = hoy.falsaPista[3];
      if (Q && t.includes('{Q}')) J.sumaAfinidad(H, Q, 1.5, 'la coartada del juicio');
      yield J.conversacion(
        'rojo',
        J.sinRepetir([
          '¿Qué hacías anoche?',
          'Explícate',
          'Eso es tuyo',
          'Había una razón',
          'No es lo que parece',
          'La pista falsa',
          'Mirad quién estaba allí',
          'Cuenta la verdad'
        ]),
        [
          [hoy.acusador, acusa],
          [H, J.rellena(t, { V: hoy.victima, Q: Q || hoy.acusador, H })],
          [hoy.acusador, J.sinRepetir(Contenido.fueraDeLista)]
        ]
      );
    }
    // 2. Quién tenía motivos: las señales de la tarde, cara a cara
    const con = hoy.senales.filter(o => o.V === hoy.victima && hoy.presentes.includes(o.K));
    if (con.length > 1) {
      con.forEach(o => J.estadisticas[o.K.id].acusado++);
      yield J.conversacion(
        'rojo',
        J.sinRepetir([
          'Tenían un motivo',
          '¿Quién ganaba algo?',
          'Nadie está limpio',
          'Motivos sobre la mesa',
          'Todos miran a tres personas',
          'Preguntas incómodas',
          'Hora de dar la cara'
        ]),
        J.azar
          .mez(con)
          .map(o => [
            o.K,
            J.rellena(J.sinRepetir(Contenido.senales[o.t].dice), { K: o.K, V: o.V, X: o.X || o.C || o.V, C: o.C || o.V })
          ])
      );
    }
    // 3. En «Completo», la discusión que más dolía
    const otra = (...x) => {
      const l = hoy.presentes.filter(c => !x.includes(c));
      return l.length ? J.azar.de(l) : null;
    };
    const en = hoy.presentes
      .filter(
        c => c !== H && J.afinidad(c, hoy.victima) <= -2 && !con.some(o => o.K === c) && J.recuerdoComun(c, hoy.victima, -1)
      )
      .sort((a, b) => J.afinidad(a, hoy.victima) - J.afinidad(b, hoy.victima))[0];
    if (!J.grano && en) {
      const t = J.recuerdoComun(en, hoy.victima, -1),
        x = otra(en),
        y = otra(en, x),
        am = J.amigos(en, hoy.presentes, 2).filter(c => c !== x)[0],
        z = J.sinRepetir(Contenido.viejasRencillas),
        m = { H: en, V: hoy.victima },
        zt = k => J.rellena(z[k].replace('{t}', t), m);
      J.estadisticas[en.id].acusado++;
      yield J.conversacion('rojo', J.sinNegrita(zt(0)), [
        [x, zt(1).replace(/^«([a-zé])/, (q, l) => '«' + l.toUpperCase())],
        [en, J.sinRepetir(Contenido.yaReñian)],
        am ? [am, J.rellena(J.sinRepetir(Contenido.sacanLaCara), m)] : y && [y, J.sinRepetir(Contenido.quitanHierro)]
      ]);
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
    // Al acusar se elige también el motivo. En el modo «mirar» no se pregunta: acusa la protagonista.
    const S = Contenido.senales,
      tipo = hoy.montaje ? 'nota' : hoy.plan.t;
    let r = null;
    if (!hoy.matanza) {
      const k = [...new Set([tipo, ...hoy.senales.map(o => o.t)])];
      for (const x of J.azar.mez(Object.keys(S))) if (k.length < 4 && !k.includes(x)) k.push(x);
      hoy.porques = J.azar.mez(k.slice(0, 4));
    }
    if (!J.mira)
      r = yield J.lamina(
        'acusa',
        'rojo',
        '¿Quién ha sido?',
        J.grano ? 'Revisa las pistas, tacha a quien no encaje y acusa.' : J.ordena('v'),
        {
          cand: hoy.presentes.map(c => c.id),
          caso: 1,
          sol: hoy.culpable.id,
          porques: hoy.porques && hoy.porques.map(k => S[k].porque)
        }
      );
    const [resp, pq] = Array.isArray(r) ? r : [r, null];
    hoy.elegido = resp == null ? null : J.clase[resp];
    hoy.motivoBien =
      hoy.porques && hoy.elegido === hoy.culpable && pq !== null && pq !== undefined ? hoy.porques[pq] === tipo : null;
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
    if (hoy.bien && !J.grano && !hoy.pistas.some(p => p.corto))
      for (let i = 0; i < rz.length; i++) {
        const t = rz[i];
        t.elim.forEach(x => vistos.add(x));
        const quedan = hoy.presentes.length - vistos.size;
        if (i < rz.length - 1) continue;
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
    hoy.acusaFinal =
      J.prota && habla.includes(J.prota)
        ? J.prota
        : J.azar.peso(habla, c => (1 + J.estadisticas[c.id].pistas) * (J.marca(c, 'culpa', hoy.victima) ? 5 : 1));
    if (J.prota && hoy.condenado === J.prota) {
      J.sucesor = hoy.acusaFinal;
      if (hoy.bien)
        yield J.lamina(
          'escena',
          'rojo',
          'La página que falta',
          J.rellena(Contenido.protagonista.pagina, { P: J.prota, B: J.sucesor }),
          {
            who: [J.sucesor, J.prota],
            prota: 1
          }
        );
    }
    J.estadisticas[hoy.acusaFinal.id].pistas++;
    const leal =
      J.hayGiros &&
      J.amigos(
        hoy.condenado,
        hoy.presentes.filter(c => c !== hoy.acusaFinal && c !== hoy.culpable),
        4
      )[0];
    // Lo que han dicho el cuerpo y la última prueba, junto
    const cu = hoy.pistas.filter(p => p.cuerpo && p.corto).map(p => p.corto),
      ul = hoy.pistas.filter(p => p.enig && p.fr).slice(-1)[0],
      robot = cu.length
        ? `«Buscamos a alguien así: ${cu.join(', ')}.${ul ? ` Y ${ul.fr.replace(/«/g, '“').replace(/»/g, '”')}.` : ''} Solo encaja ${J.nombre(hoy.condenado)}». `
        : '';
    yield J.conversacion(
      'rojo',
      J.sinRepetir([
        'La acusación final',
        'Ya está claro',
        'Todo encaja',
        'Solo queda un nombre',
        'Señala con el dedo',
        'El retrato completo'
      ]),
      [
        [
          hoy.acusaFinal,
          (hoy.bien && robot ? robot : `Señala a ${J.nombre(hoy.condenado)}. `) +
            J.rellena(J.frase(hoy.acusaFinal, 'a'), { H: hoy.condenado })
        ],
        [hoy.condenado, J.rellena(J.frase(hoy.condenado, 'n'), { K: hoy.condenado })],
        leal && J.azar.si(0.7)
          ? [
              leal,
              J.azar.de([
                `«¡He sido yo! ¡Dejad en paz a ${J.nombre(hoy.condenado)}!». No sabe ni qué arma se usó.`,
                `«¡No le toquéis! ¡Que os equivocáis!». Le tiembla la voz en la última palabra.`,
                `«Si es ${J.nombre(hoy.condenado)}, me voy yo también». Nadie le contesta.`,
                `«Estuvo conmigo». Todo el mundo sabe que miente.`,
                `«Miradle a la cara y decidme que es un monstruo».`,
                `«Repetid las pruebas. Otra vez. Desde el principio».`
              ])
            ]
          : null
      ]
    );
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
    hoy.votos = `Con ${vot[hoy.condenado.id]} de ${hoy.presentes.length} votos`;
    // El recuento solo se ve si ha estado reñido
    if (!J.grano && vot[hoy.condenado.id] - max() < 3)
      yield J.lamina('votos', 'rojo', 'Por los pelos', '', {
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
      motivo: hoy.motivoBien,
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
        `${hoy.votos}, la clase condena a ${J.nombre(hoy.condenado)}. ${hoy.elegido === hoy.culpable ? 'Tú lo tenías claro, pero nadie te hizo caso.' : 'Hay un silencio raro en la sala.'}`,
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
      hoy.extra = [...J.reacciona(hoy.condenado, 'inocente')];
      yield J.lamina('escena', 'rojo', Contenido.casoAbierto[0][0], Contenido.casoAbierto[0][1], { campano: 1 });
      hoy.culpable.impune = J.capitulo;
      J.sinResolver.push(hoy.ficha);
    } else {
      yield J.lamina(
        'veredicto',
        'rojo',
        'Culpable',
        `${hoy.votos}, la clase acierta. ${J.nombre(hoy.culpable)} mató a ${J.enumera(hoy.matanza ? [hoy.victima] : hoy.victimas)}.`,
        { who: [hoy.culpable], bien: hoy.bien }
      );
      yield* J.derrumbe(hoy.culpable, hoy.matanza ? [hoy.victima] : hoy.victimas, hoy.complice, hoy.inocentes, {
        ...hoy.plan,
        t: hoy.montaje ? 'nota' : hoy.matanza ? 'trampa' : hoy.plan.t
      });
      if (hoy.motivoBien) {
        yield J.lamina(
          'escena',
          'negro',
          'También sabías por qué',
          `${J.nombre(hoy.culpable)} no esperaba que lo entendiera nadie. «Ya que lo sabes, toma. Me lo encontré donde no debía y no me atreví a contarlo».`,
          { who: [hoy.culpable], premio: 1 }
        );
        const x = J.papeles.length > 1 ? J.papeles.shift() : null,
          p =
            J.pistaDelCerebro(hoy.culpable) ||
            (x && J.lamina('archivo', 'papel', x[0], J.rellena(x[1], { A: hoy.culpable }), { who: [hoy.culpable], lore: 1 }));
        if (p) yield p;
      }
      // El crimen se cuenta una sola vez, aquí
      yield J.lamina('caso', 'papel', hoy.ficha.nom, '', { caso: { ...hoy.ficha } });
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
      hoy.extra = [...J.reacciona(hoy.culpable, 'culpable')];
    }
    // Lo que deja cada muerte: en «Al grano», solo lo más importante
    hoy.extra.push(...J.destapaLazos(J.clase.filter(c => c.fin && c.fin[1] === J.capitulo && c !== J.cerebro)));
    if (J.grano && hoy.extra.length > 1) hoy.extra = [hoy.extra.find(e => e.fondo) || hoy.extra[0]];
    yield* hoy.extra;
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
    if (hoy.curio && !J.grano)
      yield J.lamina('curios', 'papel', hoy.curio[0], hoy.curio[1], { items: hoy.curio[2].map(([i, t]) => [i, J.pule(t)]) });
    yield* J.relevo();
    J.anuda(); // quien ha perdido a su gente se acerca a otra
    yield J.lamina('mapa', 'papel', `Quedan ${J.vivos().length}`, `Así están las cosas al final del capítulo ${J.capitulo}`, {
      filasP: J.queHaCambiado(hoy)
        .slice(0, 3)
        .map(x => ({ ...x, t: J.sinNegrita(J.pule(x.t)) }))
    });
  };
});
