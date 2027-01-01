// Ratos: la vida diaria de un capítulo junta en láminas de cuatro viñetas, y lazos para que nadie se quede sin relaciones.
Motor.parte(J => {
  const TITULOS = [
    'Lo que pasa hoy',
    'Mientras tanto',
    'Un día cualquiera',
    'Antes de la cena',
    'Por los pasillos',
    'Nadie está quieto',
    'La convivencia',
    'Lo que se comenta'
  ];
  J.ratos = (title, l) =>
    J.lamina('ratos', 'dia', title, '', { ratos: l.map(x => ({ ...x, t: J.pule(x.t), est: x.est ? J.pule(x.est) : '' })) });

  const lazos = c => J.vivos().filter(x => x !== c && Math.abs(J.afinidad(c, x)) >= 3).length;
  const libre = (a, b, t) =>
    (J.romance || !t[3]) &&
    t[2] &&
    Math.abs(t[1]) >= 2 &&
    (J.afinidad(a, b) >= 4 ? t[1] > 0 : J.afinidad(a, b) <= -4 ? t[1] < 0 : true) &&
    !(t[3] && (J.relacion(a, b).fam || J.vivos().some(z => (z !== b && J.relacion(a, z).p) || (z !== a && J.relacion(b, z).p))));
  // Dos personas que apenas se conocen hacen algo. Empieza por quien menos lazos tiene.
  const corto = (usados, mudo) => {
    const v = J.vivos().filter(c => !usados.has(c));
    if (v.length < 2) return null;
    const a = J.azar.peso(v, c => 6 / (1 + lazos(c) ** 2)),
      b = J.azar.peso(
        v.filter(c => c !== a),
        c => 4 / (1 + lazos(c)) + (J.relacion(a, c).h.length ? 1 : 0)
      ),
      l = (mudo ? Contenido.ratos : [...Contenido.ratos, ...Contenido.diario]).filter(t => libre(a, b, t));
    if (!l.length) return null;
    const t = mudo ? J.azar.de(l) : J.sinRepetir(l);
    J.sumaAfinidad(a, b, t[1], t[2]);
    usados.add(a).add(b);
    return { who: [a.id, b.id], t: J.rellena(t[0], { A: a, B: b }), s: Math.sign(t[1]) };
  };

  J.anuda = () => {
    const quiere = Math.min(J.capitulo === 1 ? 1 : 2, J.vivos().length - 1);
    for (let i = 0; i < 60; i++) {
      const sin = J.vivos().filter(c => lazos(c) < quiere);
      if (!sin.length) break;
      corto(new Set(J.vivos().filter(c => !sin.includes(c) && (sin.length > 1 || lazos(c) > quiere + 2))), 1);
    }
  };
  J.diaDeClase = function* () {
    const l = [],
      charlas = [],
      usados = new Set(),
      porId = i => J.clase[i];
    for (const e of J.vidaDiaria()) {
      J.escenasUsadas.push(...(e.sc || []));
      if (e.t !== 'escena') charlas.push(e);
      else {
        l.push({ who: e.who.slice(0, 3), t: e.text, s: e.rel2 || 0, est: e.arco || e.fondo ? e.title : '' });
        e.who.slice(0, 3).forEach(i => usados.add(porId(i)));
      }
    }
    const tope = J.vivos().length < 6 ? 2 : J.grano ? 4 : 8;
    while (l.length < tope) {
      const x = corto(usados) || (usados.clear(), corto(usados));
      if (!x) break;
      l.push(x);
    }
    // Los demás también se cruzan, aunque no se vea: nadie llega al final del capítulo sin nadie a favor o en contra
    J.anuda();
    // En «Al grano», una sola lámina: primero las historias en marcha y los secretos
    if (J.grano && l.length > 4) {
      l.sort((x, y) => (y.est || !y.s ? 1 : 0) - (x.est || !x.s ? 1 : 0));
      l.length = 4;
    }
    for (let i = 0; i < l.length; i += 4) yield J.ratos(J.sinRepetir(TITULOS), l.slice(i, i + 4));
    if (!J.grano && charlas[0]) yield charlas[0];
  };
});
