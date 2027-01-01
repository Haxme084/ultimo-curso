// Comienzo de cada capítulo y motivo del director.
Motor.parte(J => {
  J.sigueElCurso = () =>
    J.capitulo < J.maxCapitulos && J.vivos().length >= 5 && (J.capitulo < 2 || J.vivos().length > J.metaVivos);

  J.abreCapitulo = function* (hoy) {
    J.capitulo++;
    J.tituloCapitulo = CAP_T[J.capitulo - 1];
    yield J.lamina('titulo', 'dia', 'Capítulo ' + J.capitulo, J.tituloCapitulo, { grande: 1 });
    if (J.capitulo > 1 && J.zonas.length) {
      const z = J.zonas.shift();
      J.zonasAbiertas.push(z);
      if (J.azar.si(0.5)) {
        const x = J.azar.mez(J.vivos()).slice(0, 2);
        yield J.lamina(
          'escena',
          'dia',
          'Se abre una zona nueva',
          `Ya se puede entrar en ${z[0]}: ${z[1]}. ${J.nombre(x[0])} y ${J.nombre(x[1])} van a cotillear.`,
          { who: x }
        );
      }
    }
    yield* J.luto();
    yield* J.vidaDiaria();
    yield* J.destapaLazos([]);
    yield* J.giros();
    yield* J.muertoImportante();
    if (J.papeles.length) {
      const x = J.papeles.shift();
      yield J.lamina('archivo', 'papel', x[0], x[1], { who: [J.azar.de(J.vivos())], lore: 1 });
    }
    for (const t of J.topos)
      if (!t.visto && !t.c.fin) {
        if (J.capitulo >= t.cap) {
          yield J.revelaTopo(t);
          const b = t.m.U || J.amigos(t.c, J.vivos(), 0)[0] || J.azar.de(J.vivos().filter(c => c !== t.c)),
            q = t.k.explica;
          yield J.conversacion('papel', J.azar.de(['A solas', 'Cuando se van los demás', 'Le debía una explicación']), [
            [b, q[0]],
            [t.c, q[1]]
          ]);
        } else if (!t.ind) {
          t.ind = 1;
          yield J.lamina('escena', 'papel', 'Alguien se va de la lengua', J.rellena(t.k.indicio, { T: t.c }), { campano: 1 });
        }
      }
    if (J.suceso && J.suceso !== 'matanza' && J.capitulo === J.capituloSuceso && J.vivos().length >= 8) yield* J.suceso2();
  };

  J.anunciaMotivo = function* (hoy) {
    // Motivo
    hoy.motivo = J.sinRepetir(Contenido.motivos);
    hoy.reparto = {};
    hoy.vivosMotivo = J.azar.mez(J.vivos());
    hoy.curio = null;
    yield J.lamina('escena', 'rojo', hoy.motivo.titulo, hoy.motivo.texto, { campano: 1 });
    const rueda = () => {
      hoy.reparto.de = {};
      hoy.vivosMotivo.forEach((c, i) => (hoy.reparto.de[c.id] = hoy.vivosMotivo[(i + 1) % hoy.vivosMotivo.length].id));
    };
    if (hoy.motivo.id === 'parejas') {
      hoy.reparto.par = {};
      const g = [];
      for (let i = 0; i + 1 < hoy.vivosMotivo.length; i += 2) {
        g.push([hoy.vivosMotivo[i].id, hoy.vivosMotivo[i + 1].id]);
        hoy.reparto.par[hoy.vivosMotivo[i].id] = hoy.vivosMotivo[i + 1].id;
        hoy.reparto.par[hoy.vivosMotivo[i + 1].id] = hoy.vivosMotivo[i].id;
      }
      yield J.lamina(
        'parejas',
        'dia',
        'Las parejas',
        hoy.vivosMotivo.length % 2
          ? `${J.nombre(hoy.vivosMotivo[hoy.vivosMotivo.length - 1])} se queda sin pareja. Campano finge que le da pena.`
          : 'Si alguien se gradúa, su pareja sale también.',
        { g, m: '+' }
      );
    }
    if (['secretos', 'pronostico'].includes(hoy.motivo.id)) {
      rueda();
      const s = hoy.motivo.id === 'secretos';
      yield J.lamina(
        'parejas',
        s ? 'papel' : 'rojo',
        s ? 'Quién sabe qué de quién' : 'Quién matará a quién',
        s
          ? 'La persona de la izquierda guarda el secreto de la derecha.'
          : 'Según la tostadora, la persona de la izquierda matará a la derecha.',
        { g: hoy.vivosMotivo.map(c => [c.id, hoy.reparto.de[c.id]]), m: '>' }
      );
    }
    if (hoy.motivo.id === 'secretos')
      hoy.curio = [
        'Los secretos, al descubierto',
        'El director los lee todos. Los de los muertos, también.',
        hoy.vivosMotivo.map(c => [c.id, alta1(c.sec) + '.'])
      ];
    if (hoy.motivo.id === 'memoria') {
      rueda();
      const s = J.sinRepetir(Contenido.recuerdos);
      hoy.reparto.txt = {};
      hoy.vivosMotivo.forEach(
        (c, i) =>
          (hoy.reparto.txt[c.id] = J.rellena(s.recuerdos[i % s.recuerdos.length], { X: J.clase[hoy.reparto.de[c.id]], A: c }))
      );
      hoy.curio = [s.titulo, s.intro, hoy.vivosMotivo.map(c => [c.id, hoy.reparto.txt[c.id]])];
    }
    if (hoy.motivo.id === 'futuro') {
      rueda();
      const l = J.azar.mez(Contenido.cartas);
      hoy.reparto.txt = {};
      hoy.vivosMotivo.forEach((c, i) => {
        let t = l[i % l.length];
        hoy.reparto.txt[c.id] = J.rellena(t, { X: J.clase[hoy.reparto.de[c.id]] });
        if (!t.includes('{X}')) hoy.reparto.de[c.id] = -1;
      });
      hoy.curio = [
        'Lo que decían las cartas',
        'Firmadas por cada cual, dentro de diez años.',
        hoy.vivosMotivo.map(c => [c.id, hoy.reparto.txt[c.id]])
      ];
    }
    if (hoy.motivo.id === 'telefono') {
      const l = J.azar.mez(Contenido.llamadas);
      hoy.curio = [
        'A quién habría llamado cada cual',
        'El director había pinchado los pensamientos. O eso dice.',
        hoy.vivosMotivo.map((c, i) => [
          c.id,
          J.rellena(l[i % l.length], { Q: c.quer, X: hoy.vivosMotivo[(i + 1) % hoy.vivosMotivo.length] })
        ])
      ];
    }
    if (hoy.motivo.id === 'video') {
      const l = [
        'Al otro lado de la puerta estaba el cartero.',
        'La imagen seguía: llegaba tarde a cenar, y ya.',
        'El vídeo era de hace tres años.',
        'Quien llamaba traía una tarta.',
        'Se había dejado las llaves.',
        'Era un anuncio. Lo demás, recortado.',
        'Alguien preguntaba por la academia.',
        'No se cortó: se acabó la cinta.'
      ];
      hoy.curio = [
        'Cómo seguían los vídeos',
        'El director por fin pone la segunda mitad.',
        hoy.vivosMotivo.map((c, i) => [c.id, `${alta1(c.quer)}. ${l[i % l.length]}`])
      ];
    }
    if (hoy.motivo.id === 'votacion') {
      const x = J.azar.de(J.vivos()),
        g = J.azar.mez(J.vivos().filter(c => c !== x)).slice(0, 3),
        t = J.vivos().length,
        a = Math.max(2, Math.ceil(t * 0.45)),
        b = Math.max(1, Math.floor((t - a) / 2));
      yield J.lamina('votos', 'rojo', 'La persona que sobra', '', {
        votos: [
          [x.id, a],
          [g[0].id, b],
          [g[1].id, t - a - b]
        ].filter(v => v[1] > 0),
        total: t
      });
    }
  };
});
