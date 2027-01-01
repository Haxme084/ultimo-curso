// Protagonista: solo en el modo «mirar». Decide, investiga y acusa, pero puede morir o matar como cualquiera.
Motor.parte(J => {
  J.mira = J.cfg.papel === 'mira';
  J.prota = null;
  J.protas = [];
  J.giroProta = null;
  if (J.mira) {
    const i = J.cfg.prota;
    J.prota = (i !== undefined && i !== 'azar' && i !== '' && J.clase[+i]) || J.azar.de(J.clase);
    J.protas.push([J.prota, 1]);
    // A veces la historia va directa a por quien la cuenta
    if (J.azar.si(0.3)) J.giroProta = { cap: 1 + J.azar.int(Math.max(2, J.maxCapitulos - 1)), como: J.azar.si(0.5) ? 'K' : 'V' };
  }
  J.pesoProta = (K, V) => {
    const g = J.giroProta;
    return g && g.cap === J.capitulo && (g.como === 'K' ? K : V) === J.prota
      ? 5
      : J.prota && (K === J.prota || V === J.prota)
        ? 0.5
        : 1;
  };
  J.presentaProta = function* () {
    if (!J.prota) return;
    const P = J.prota;
    yield J.lamina(
      'escena',
      'dia',
      'Un cuaderno en blanco',
      J.rellena(J.azar.de(Contenido.protagonista.empieza), { P, Q: P.quer }),
      { who: [P], prota: 1 }
    );
  };
  J.heredero = l => {
    const v = (l || J.vivos()).filter(c => c !== J.prota && !c.fin);
    return v.length ? J.amigos(J.prota, v, 2)[0] || J.azar.de(v) : null;
  };
  J.relevo = function* () {
    if (!J.prota || !J.prota.fin) return;
    const P = J.prota,
      B = (J.sucesor && !J.sucesor.fin && J.sucesor) || J.heredero();
    if (!B) return;
    const T = Contenido.protagonista.relevo;
    J.sorpresas.push([P, `Protagonista hasta el capítulo ${J.capitulo}`]);
    J.prota = B;
    J.sucesor = null;
    J.protas.push([B, J.capitulo]);
    yield J.lamina('escena', 'papel', 'El cuaderno cambia de manos', J.rellena(T[P.fin[0]] || T.otro, { P, B }), {
      who: [B, P],
      prota: 1
    });
  };
});
