// Mapa: plano con las zonas abiertas, quién anda por dónde y dónde ha muerto cada cual. Los mapas están en contenido/mapas.js.
Motor.parte(J => {
  // Cada persona se coloca en una zona, cerca de quien mejor le cae
  const reparte = () => {
    const l = [],
      en = {};
    for (const c of J.azar.mez(J.vivos())) {
      const am = J.amigos(c, J.vivos(), 2).find(x => en[x.id]);
      let z = am && l.filter(x => x[1] === en[am.id]).length < 4 ? en[am.id] : J.azar.de(J.zonasAbiertas)[0];
      if (l.filter(x => x[1] === z).length > 4) z = J.azar.de(J.zonasAbiertas)[0];
      en[c.id] = z;
      l.push([c.id, z]);
    }
    return l;
  };
  J.plano = (title, text, o) =>
    J.lamina('plano', 'papel', title, text, {
      mapa: J.mapaId,
      abiertas: J.zonasAbiertas.map(z => z[0]),
      perdidas: J.zonasPerdidas.slice(),
      cruces: J.cruces.slice(),
      gente: reparte(),
      ...o
    });

  // Dónde puede pasar cada asesinato: si el texto habla de un sitio, tiene que estar abierto
  const SITIOS = [
    [/piscina/, ['piscina']],
    [/biblioteca|estantería|libros/, ['biblioteca', 'archivo']],
    [/cocina|congelad|cámara|jamón|tostadora|sartén/, ['cocina']],
    [/teatro|escenario|decorado|telón|trampilla|foco/, ['teatro', 'escenario']],
    [/piano|guitarra|micrófono/, ['musica', 'teatro', 'escenario', 'comedor']]
  ];
  const zonaDe = m => {
    if (m.en) return J.zonasAbiertas.filter(z => z[0] === m.en);
    const s = SITIOS.find(x => x[0].test(m.arma + ' ' + m.como));
    return s ? J.zonasAbiertas.filter(z => s[1].includes(z[1])) : J.zonasAbiertas;
  };
  J.posibles = l => {
    const v = l.filter(m => (!m.mapa || m.mapa === J.mapaId) && zonaDe(m).length);
    return v.length ? v : l.filter(m => !m.mapa);
  };
  J.lugarPara = m => J.azar.de(zonaDe(m).length ? zonaDe(m) : J.zonasAbiertas)[0];
});
