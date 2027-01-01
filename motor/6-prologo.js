// Prólogo.
Motor.parte(J => {
  J.prologo = function* () {
    // ---------- Prólogo
    yield J.lamina('titulo', 'dia', 'Prólogo', J.cfg.nombre || 'Academia Campanario', { grande: 1 });
    yield J.lamina(
      'escena',
      'dia',
      'Una clase sin ventanas',
      `${J.total} personas adultas despiertan en pupitres de instituto. Las ventanas están tapiadas, los móviles han volado y en la pizarra pone: «Bienvenida, clase del último curso».`,
      { who: J.azar.mez(J.clase).slice(0, 3) }
    );
    yield J.lamina(
      'luces',
      'negro',
      'Se encienden las luces',
      J.cfg.talentos
        ? 'Cada talento, una luz. Mientras brille, esa persona sigue con vida.'
        : 'Cada persona, una luz. Mientras brille, sigue con vida.'
    );
    yield J.lamina('escena', 'rojo', 'Habla el director', J.director.saludo, { campano: 1 });
    yield J.lamina('normas', 'papel', 'Reglamento', '', {
      lista: [
        'Prohibido salir del recinto. Prohibido preguntar por qué.',
        J.sigueSiFalla
          ? 'Quien mate y llegue al final sin que le pillen, se gradúa con honores.'
          : 'Quien mate y no sea descubierto se gradúa y se va.',
        'Cuando alguien encuentra un cuerpo, se avisa a toda la clase.',
        'Tras investigar hay juicio, y toda la clase vota.',
        'Solo cuenta como culpable quien da el golpe. Quien ayuda no gana nada.',
        J.sigueSiFalla
          ? 'Si falláis, paga una persona inocente y el caso queda abierto.'
          : 'Si falláis, castigo para todos menos para la persona culpable.'
      ]
    });
    for (const [a, b, d] of J.previas)
      yield J.lamina('escena', 'dia', 'Ya se conocían: ' + d.que.toLowerCase(), `${J.nombre(a)} y ${J.nombre(b)}. ${d.como}`, {
        who: [a, b],
        rel2: Math.sign(d.afinidad)
      });
  };
});
