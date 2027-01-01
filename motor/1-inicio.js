// Arranque: opciones de la partida y funciones básicas de texto.
Motor.parte(J => {
  J.azar = azar(J.cfg.seed);
  J.clase = reparto(J.cfg, J.azar);
  J.total = J.clase.length;
  J.rasgos = J.clase.usa;
  J.director = Contenido.directores[J.cfg.director] || J.azar.de(Object.values(Contenido.directores));
  J.directorId = Object.keys(Contenido.directores).find(k => Contenido.directores[k] === J.director);
  J.guion =
    J.cfg.guion && J.cfg.guion !== 'azar' && Contenido.guiones[J.cfg.guion]
      ? J.cfg.guion
      : J.azar.de(Object.keys(Contenido.guiones).slice(1));
  J.romance = J.cfg.romance === 'no' ? '' : J.cfg.romance || 'basto';
  J.sigueSiFalla = J.cfg.fallo !== 'muere';
  J.hayGiros = J.cfg.giros;
  J.edades = J.cfg.edades !== false; // si las edades cuentan para elegir relaciones y secretos
  J.grano = J.cfg.ritmo !== 'completo'; // «Al grano»: solo crimen, juicio y tramas principales
  const q0 = J.azar.mez(Contenido.queridos),
    s0 = J.azar.mez(Contenido.secretos);
  J.clase.forEach((c, i) => {
    c.quer = q0[i % q0.length];
    c.sec = s0[i % s0.length];
  });
  J.nombre = c => `**${c.name}**`;
  J.caracter = c => Contenido.caracteres[c.pers];
  J.suQuerido = c => c.quer.replace(/^su /, 'mi ');
  J.rellena = (s, m) =>
    s.replace(/\{([A-Z]{1,2}\d?|t)(?::([^{}]+))?\}/g, (z, k, g) => {
      if (g && k.length === 2 && !m[k] && m[k[0]] && m[k[1]]) {
        const x = [m[k[0]], m[k[1]]],
          [o, a, e] = g.split('|');
        return x.every(c => c.g === 'a') ? a : x.some(c => c.g === 'e') ? e : o;
      }
      if (m[k] === undefined || m[k] === null) return z;
      return typeof m[k] === 'string' ? m[k] : g ? forma('{' + g + '}', m[k].g) : J.nombre(m[k]);
    });
  J.vivos = () => J.clase.filter(c => !c.fin);
  J.sinNegrita = t => t.replace(/\*\*/g, '');
  J.enumera = l =>
    l.length < 2 ? l.map(J.nombre).join('') : l.slice(0, -1).map(J.nombre).join(', ') + ' y ' + J.nombre(l[l.length - 1]);
});
