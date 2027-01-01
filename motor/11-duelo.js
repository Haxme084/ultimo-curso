// Reacciones a las muertes, verdades de fondo y derrumbe del culpable.
Motor.parte(J => {
  Object.assign(J, { reacciona, luto, destapaLazos, castigo });

  // ---------- Quién llora a quién: nadie pierde a su pareja o a su familia sin decir nada
  const lazoDe = (c, v) => {
    const o = J.relacion(c, v);
    return o.p
      ? 'pareja'
      : o.fam
        ? 'familia'
        : /^Ex/.test(o.a || '') || /rota|Ruptura/.test(o.est || '')
          ? 'ex'
          : o.v >= 3
            ? 'amigo'
            : o.v <= -3
              ? 'enemigo'
              : /Rivales/.test(o.a || o.est || '')
                ? 'rival'
                : '';
  };
  function* reacciona(v, tipo) {
    const orden = ['pareja', 'familia', 'amigo', 'ex', 'rival', 'enemigo'],
      l = J.vivos()
        .filter(c => c !== v)
        .map(c => [c, lazoDe(c, v)])
        .filter(x => x[1])
        .sort(
          (a, b) => orden.indexOf(a[1]) - orden.indexOf(b[1]) || Math.abs(J.afinidad(b[0], v)) - Math.abs(J.afinidad(a[0], v))
        );
    const fu = l.filter(x => ['pareja', 'familia'].includes(x[1])),
      ot = l.filter(x => !fu.includes(x));
    let ya = 0;
    for (const [c, t] of [
      ...fu,
      ...(tipo === 'hallazgo'
        ? [ot.find(x => x[1] === 'amigo'), ot.find(x => ['ex', 'rival', 'enemigo'].includes(x[1]))]
        : [ot[0]]
      ).filter(Boolean)
    ].slice(0, 3)) {
      if (tipo === 'inocente' && ['enemigo', 'rival'].includes(t)) continue;
      const B =
        tipo === 'inocente'
          ? Contenido.llantoInocente
          : tipo === 'culpable'
            ? Contenido.llantoCulpable[t] || Contenido.llantoCulpable.enemigo
            : Contenido.llantoVictima[t];
      c.lloro = J.capitulo;
      ya++;
      if (fu.some(x => x[0] === c) || t === 'amigo') (c.penas ||= []).push({ v, t, cap: J.capitulo });
      yield J.lamina(
        'escena',
        tipo === 'culpable' ? 'negro' : 'papel',
        J.sinRepetir(Contenido.titulosDuelo[t]),
        J.rellena(J.sinRepetir(B), { A: c, V: v, F: c }),
        { who: [c, v], duelo: 1, rel2: ['enemigo', 'rival'].includes(t) ? 0 : 1 }
      );
    }
    const am = ot
      .filter(x => x[1] === 'amigo')
      .slice(tipo === 'hallazgo' ? 1 : 3, 4)
      .map(x => x[0]);
    if (tipo === 'hallazgo' && am.length) {
      ya++;
      yield J.conversacion(
        'papel',
        J.azar.de(['En el pasillo', 'Nadie vuelve a su cuarto', 'Lo que dicen los demás', 'Después del aviso']),
        am.map(c => [c, J.rellena(J.anteMuerte(c), { A: c, V: v, K: c })])
      );
    }
    if (!ya && tipo === 'hallazgo') {
      const c = J.azar.de(J.vivos());
      yield J.lamina(
        'escena',
        'papel',
        J.sinRepetir(Contenido.titulosDuelo.nadie),
        J.rellena(J.sinRepetir(Contenido.llantoVictima.nadie), { A: c, V: v }),
        { who: [c, v], duelo: 1 }
      );
    }
  }
  function* luto() {
    // quien perdió a alguien en el capítulo anterior no está como si nada
    const l = J.vivos()
      .filter(c => (c.penas || []).some(p => p.cap === J.capitulo - 1))
      .map(c => [c, c.penas.filter(p => p.cap === J.capitulo - 1)[0]])
      .sort((a, b) => (a[1].t === 'amigo') - (b[1].t === 'amigo'));
    let k = 0;
    for (const [c, p] of l) {
      if (k >= 2 || (k && p.t === 'amigo')) break;
      k++;
      const B = J.amigos(c, J.vivos(), 0)[0] || J.azar.de(J.vivos().filter(z => z !== c));
      J.sumaAfinidad(c, B, 0.5);
      yield J.lamina(
        'escena',
        'papel',
        J.azar.de(
          p.t === 'amigo'
            ? ['Costumbres', 'Hueco en la mesa', 'Todavía le habla']
            : ['La primera noche', 'Sigue poniendo dos platos', 'Nadie le dice que pare', 'El cuarto de al lado']
        ),
        J.rellena(J.sinRepetir(Contenido.luto[p.t]), { A: c, B, V: p.v }),
        { who: [c, p.v], duelo: 1 }
      );
    }
  }
  // Lo que había debajo de cada relación: sale cuando se completa o cuando ya es tarde
  const debajo = [];
  function* destapaLazos(muertos) {
    const l = [];
    for (const x of J.arcos)
      if (x.i && !x.visto) {
        const t = x.a.fondo,
          m = [x.A, x.B].some(c => muertos.includes(c));
        if (m || (!muertos.length && x.i >= x.a.pasos.length)) l.push([x, x.A, x.B, t, m, x.a.nombre]);
      }
    for (const z of J.previas) {
      const [a, b, d] = z,
        m = [a, b].some(c => muertos.includes(c));
      if (!z.visto && d.fondo && (m || (!muertos.length && J.capitulo > 1 && !a.fin && !b.fin && J.azar.si(0.5))))
        l.push([z, a, b, d.fondo, m, d.que]);
    }
    for (const [x, a, b, t, m] of J.azar.mez(l).slice(0, muertos.length ? 2 : 1)) {
      x.visto = 1;
      if (!m) J.sumaAfinidad(a, b, 2, 'lo que se contaron por fin');
      yield J.lamina(
        'escena',
        'papel',
        m
          ? J.azar.de(['Demasiado tarde para saberlo', 'Lo que no llegó a decir', 'La otra mitad de la historia'])
          : J.azar.de(['Por fin se lo cuenta', 'Lo que había detrás', 'La versión completa']),
        J.rellena(t, { A: a, B: b }),
        { who: [a, b], fondo: 1 }
      );
    }
    for (const z of J.empenos)
      if (z.st < 2 && muertos.includes(z.A)) {
        z.st = 3;
        J.sorpresas.push([z.A, z.k.titulo]);
        yield J.lamina(
          'escena',
          'papel',
          J.azar.de(['Entre sus cosas', 'Lo que guardaba', 'Nadie lo sabía']),
          J.rellena(z.k.siMuere, { A: z.A, B: z.B }),
          { who: [z.A], fondo: 1 }
        );
      }
  }
  function castigo(c) {
    const t = c.tal && Contenido.talentos[c.tal],
      x = t ? t.castigo : J.sinRepetir(Contenido.castigos.general);
    return x.map(s => J.rellena(forma(s, c.g), { K: c }));
  }
  Object.assign(J, { destapaCaso: destapa, derrumbe });

  function destapa(c, t) {
    J.sinResolver.splice(J.sinResolver.indexOf(c), 1);
    const K = J.clase[c.K],
      V = J.clase[c.mu[c.matanza ? c.mu.length - 1 : 0].id],
      d = c.mu.find(z => z.id === V.id);
    c.tarde = true;
    J.sorpresas.push([K, `Mató a ${V.name} y no le pillaron a tiempo`]);
    return J.lamina(
      'escena',
      'rojo',
      t,
      `${K.fin ? 'Entre las cosas de ' + J.nombre(K) + ' aparece la prueba' : J.nombre(K) + ' no puede más y lo suelta'}: fue ${J.nombre(K)} quien mató a ${J.nombre(V)}. ${J.nombre(J.clase[c.W])} era inocente. ${d.why}`,
      { who: [K, V, J.clase[c.W]] }
    );
  }

  // ---------- El derrumbe: conversación construida con las relaciones de la partida
  function* derrumbe(K, Vs, C, l) {
    const V = Vs[0],
      m = { K, V },
      llo = K.lloro === J.capitulo,
      adi = () =>
        J.rellena(J.sinRepetir(Contenido.ultimasPalabras), { Q: J.suQuerido(K) + (J.suQuerido(K).includes(',') ? ',' : '') })
          .replace(',».', '».')
          .replace(',?', '?')
          .replace(',.', '.')
          .replace(', una vez', ' una vez'),
      amV = J.amigos(
        V,
        l.filter(c => c !== C),
        1.5
      )[0],
      amK =
        J.amigos(
          K,
          l.filter(c => c !== C && c !== amV),
          1.5
        )[0] || (amV && J.afinidad(amV, K) >= 1.5 ? amV : null),
      en = J.enemigos(K, l).filter(c => c !== amV)[0],
      tp = J.recuerdoComun(K, V, 1),
      tn = J.recuerdoComun(K, V, -1),
      rv = amV && J.recuerdoComun(amV, V, 1),
      ek = J.relacion(K, V).est,
      l1 = [[K, J.rellena(J.sinRepetir(J.caracter(K).derrumbe), { K })]];
    if (amV)
      l1.push([
        amV,
        J.relacion(amV, V).p
          ? J.azar.de([
              `«Esta mañana he hecho dos cafés. DOS. ¿Sabes lo que es tirar uno por el fregadero?».`,
              `«Me dijo “ahora vuelvo”. Eso fue lo último que me dijo. “Ahora vuelvo”».`
            ])
          : rv
            ? J.azar.de([
                `«${J.nombre(V)} y yo teníamos ${rv}. ¿Tú qué tienes ahora?».`,
                `«Anoche nos estuvimos riendo de ${rv}. Hasta las tantas. Y tú estabas delante».`,
                `«Me contó mil veces ${rv}. Mil. Y yo haciéndome el dormid${forma('{o|a|e}', amV.g)}».`
              ])
            : `«${J.nombre(V)} te habría perdonado. Yo no soy ${J.nombre(V)}».`
      ]);
    else {
      const x = J.azar.de(l);
      l1.push([
        x,
        J.azar.de([
          `«Nadie de aquí conocía bien a ${J.nombre(V)}. Y ahora ya es tarde».`,
          `«Me sentaba a su lado y no sé ni de dónde era. ¿Tú lo sabías?».`
        ])
      ]);
    }
    l1.push([
      K,
      tp
        ? J.azar.de([
            `«¿Crees que no me acuerdo de ${tp}? Me acuerdo de todo. Ese es el problema».`,
            `«${tp[0].toUpperCase() + tp.slice(1)} fue el mejor rato que he pasado aquí. Lo pensé mientras lo hacía».`
          ])
        : tn
          ? J.azar.de([
              `«Nunca le perdoné ${tn}. Y no era para tanto. Eso es lo peor: que no era para tanto».`,
              `«Todo empezó con ${tn}. ¿Os dais cuenta? Con ${tn}».`
            ])
          : ek
            ? `«No tenéis ni idea de lo que había entre ${J.nombre(V)} y yo».`
            : `«Casi ni hablábamos. No sé ni qué desayunaba. No dejo de pensar en eso».`
    ]);
    if (llo) {
      const x = amV || J.azar.de(l);
      l1.splice(1, 1, [
        x,
        J.azar.de([
          `«Lloraste por ${J.nombre(V)} delante de todos. Te sujeté yo».`,
          '«Esta mañana me abrazaste tú a mí. TÚ a mí».',
          '«Te creí las lágrimas. Te traje agua».'
        ])
      ]);
      if (J.azar.si(0.6))
        l1[2] = [
          K,
          J.azar.de([
            '«Las lágrimas eran de verdad. Es lo único que no fingí».',
            '«No lloraba por vosotros. Lloraba por lo que acababa de hacer».',
            '«Nadie me preguntó por qué lloraba».'
          ])
        ];
    }
    yield J.conversacion('negro', J.azar.de(['El derrumbe', 'Se acabó fingir', 'Habla por fin', 'Lo que queda debajo']), l1);
    const l2 = [];
    if (C)
      l2.push(
        [
          C,
          J.azar.de([
            `«Yo también lo sabía». Se hace un silencio. «Yo también».`,
            `«Iba a pararlo. Os juro que iba a pararlo». Nadie le mira.`
          ])
        ],
        [K, `«Calla, ${J.nombre(C)}. El golpe lo di yo».`]
      );
    if (amK) {
      const t = J.recuerdoComun(amK, K, 1);
      l2.push(
        [
          amK,
          J.relacion(amK, K).p
            ? J.azar.de([
                `«Has dormido a mi lado. Me has dado las buenas noches. Con esas manos».`,
                `«Dime que es mentira y nos vamos a cenar. Dímelo. Venga». No se lo dice.`
              ])
            : t
              ? J.azar.de([
                  `«Después de ${t}, yo habría puesto la mano en el fuego por ti». Se mira la mano.`,
                  `«¿También era mentira ${t}? Contéstame a eso y ya está. A eso solo».`
                ])
              : '«Solo tenías que pedir ayuda, leche. Solo eso».'
        ],
        [
          K,
          J.relacion(amK, K).p
            ? '«Eso no. Eso era verdad. Quédate con eso».'
            : J.azar.de([
                `«No, ${J.nombre(amK)}. Lo nuestro iba en serio. Es lo único que iba en serio».`,
                `«Guárdame la silla». Es una broma. No se ríe nadie, y ${J.nombre(amK)} menos.`
              ])
        ]
      );
    }
    if (en)
      l2.push([
        en,
        J.azar.de([
          `«Lo dije el primer día y me llamasteis exagerad${forma('{o|a|e}', en.g)}».`,
          J.recuerdoComun(en, K, -1)
            ? `«Y yo preocupándome por ${J.recuerdoComun(en, K, -1)}. Ojalá siguiera siendo eso».`
            : '«Me caías fatal. No sabes lo poco que me alegro de tener razón».'
        ])
      ]);
    if (!l2.length) {
      const x = J.azar.de(l);
      l2.push([x, J.sinRepetir(Contenido.nadieHabla)], [K, adi()]);
    } else if (l2.length < 3) l2.push([K, adi()]);
    yield J.conversacion(
      'negro',
      J.azar.de(['Cara a cara', 'Las últimas preguntas', 'Lo que se dicen', 'Antes del castigo']),
      l2.slice(0, 4)
    );
  }
});
