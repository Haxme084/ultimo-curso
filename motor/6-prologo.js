// Prólogo: el mapa, el director y quién se conocía de antes.
Motor.parte(J => {
  J.prologo = function* () {
    yield J.plano(J.mapa.empieza[0], J.mapa.empieza[1].replace('{N}', J.total), {});
    yield J.lamina('escena', 'rojo', 'Habla el director', J.director.saludo, { campano: 1 });
    if (!J.grano)
      yield J.lamina('normas', 'papel', 'Reglamento', '', {
        lista: [
          J.sigueSiFalla
            ? 'Quien mate y llegue al final sin que le pillen, gana.'
            : 'Quien mate y no sea descubierto se va a casa.',
          'Después de cada muerte hay juicio, y vota todo el mundo.',
          'Solo cuenta como culpable quien da el golpe. Ayudar no sirve de nada.',
          J.sigueSiFalla
            ? 'Si falláis, paga alguien inocente y quien mató sigue entre vosotros.'
            : 'Si falláis, morís todos menos quien mató.'
        ]
      });
    yield* J.presentaProta();
    if (J.previas.length)
      yield J.ratos(
        'Ya se conocían',
        J.previas
          .slice(0, 4)
          .map(([a, b, d]) => ({ who: [a.id, b.id], t: J.rellena(d.como, { A: a, B: b }), s: Math.sign(d.afinidad), est: d.que }))
      );
  };
});
