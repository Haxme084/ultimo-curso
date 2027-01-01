// Marcas: lo que le queda a cada persona para el resto de la partida. Los textos están en contenido/decisiones.js.
Motor.parte(J => {
  J.marca = (c, k, x) => c.marcas.find(m => m.k === k && (x === undefined || m.x === x.id));
  J.ponMarca = (c, k, x = null) => {
    if (c.fin || J.marca(c, k, x || undefined)) return;
    const t = J.pule(J.rellena(Contenido.marcas[k].texto.replace('{n}', J.capitulo), { X: x }));
    c.marcas = [...c.marcas, { k, cap: J.capitulo, x: x ? x.id : null, t: J.sinNegrita(t) }];
    J.apuntaCambio(c);
  };
  // Cuánto frena o empuja lo vivido a la hora de matar a alguien
  J.pesoMarcas = (K, V) => (J.marca(K, 'deuda', V) ? 0.08 : 1) * (K.calma === V.id ? 0.05 : 1);

  // Lo que se quedó a medias: sale si muere una de las dos personas
  J.pendientes = [];

  // Foto de las relaciones al empezar el capítulo, para contar al final qué ha cambiado
  J.antesDelCapitulo = {};
  J.apuntaInicio = () =>
    (J.antesDelCapitulo = Object.fromEntries(Object.entries(J.relaciones).map(([k, o]) => [k, { v: o.v, p: o.p, est: o.est }])));
  J.queHaCambiado = hoy => {
    const l = [],
      vivo = c => !c.fin;
    const rel = Object.entries(J.relaciones)
      .map(([k, o]) => {
        const [a, b] = k.split('-').map(i => J.clase[i]),
          z = J.antesDelCapitulo[k] || { v: 0 };
        if (!vivo(a) || !vivo(b)) return null;
        const roto = z.p && !o.p,
          nuevo = o.p && !z.p,
          d = o.v - z.v,
          h = o.h.filter(x => !x.est && !x.prev && x.c === J.capitulo && x.d * d > 0).slice(-1)[0];
        if (!roto && !nuevo && (Math.abs(d) < 3 || LAZO(o.v) === LAZO(z.v))) return null;
        const t = roto
          ? 'Lo han dejado'
          : nuevo
            ? 'Ahora son pareja'
            : o.est && o.est !== z.est
              ? `Ahora: ${baja1(o.est)}`
              : `Ahora: ${baja1(LAZO(o.v))}`;
        return {
          w: Math.abs(d) + (roto || nuevo ? 8 : 0),
          who: [a.id, b.id],
          t: t + (h && !J.noCitables.test(h.t) ? `, por ${h.t}.` : '.')
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.w - a.w);
    l.push(...rel.slice(0, 2));
    for (const c of J.vivos()) for (const m of c.marcas) if (m.cap === J.capitulo) l.push({ who: [c.id], t: m.t + '.' });
    l.splice(4);
    for (const c of J.sinResolver)
      l.push({ who: [c.mu[c.mu.length - 1].id], t: 'Su caso sigue abierto. Quien lo hizo cena con el resto.', duda: 1 });
    l.splice(5);
    const p = J.pistasCerebroDadas;
    if (J.cerebro && p.length)
      l.push({ who: [], t: 'Del cerebro del juego: ' + p.map(x => baja1(x.s).replace(/\.$/, '')).join('; ') + '.', duda: 1 });
    return l;
  };
});
