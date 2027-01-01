// Textos: evita repetir frases, da formato y crea cada lámina.
Motor.parte(J => {
  // Escenas: no repite en la partida y deja para el final las vistas en partidas anteriores
  J.yaUsados = new Set();
  J.vistasAntes = new Map((J.cfg.vistas || []).map((h, i) => [h, i]));
  J.escenasUsadas = [];
  const hz = x =>
    huella(
      typeof x === 'string'
        ? x
        : !Array.isArray(x)
          ? 'o' + (x.nombre || x.arma || x.titulo || x.id)
          : x[0] + (x[1] && x[1].length ? x[1] : '')
    );
  J.sinRepetir = l => {
    let o = l.filter(x => !J.yaUsados.has(x));
    if (!o.length) {
      l.forEach(x => J.yaUsados.delete(x));
      o = l;
    }
    const nu = o.filter(x => !J.vistasAntes.has(hz(x)));
    const x = J.azar.de(
      nu.length
        ? nu
        : [...o].sort((a, b) => J.vistasAntes.get(hz(a)) - J.vistasAntes.get(hz(b))).slice(0, Math.ceil(o.length / 2))
    );
    J.yaUsados.add(x);
    J.escenasUsadas.push(hz(x));
    return x;
  };
  J.quedaAlguno = l => l.some(x => !J.yaUsados.has(x));
  J.estadisticas = J.clase.map(() => ({ pistas: 0, acusado: 0 }));
  // Los textos dicen «la academia»: en otro mapa se cambia por su nombre
  const aqui = s => {
    const { lugar, g } = J.mapa,
      fem = g === 'a';
    if (lugar === 'la academia' || !/academia/i.test(s)) return s;
    return s
      .replace(/toda la academia/g, `${fem ? 'toda' : 'todo'} ${lugar}`)
      .replace(
        /(otra|esta) academia/g,
        (z, x) => (fem ? x : x === 'otra' ? 'otro' : 'este') + ' ' + lugar.split(' ').slice(1).join(' ')
      )
      .replace(/la academia/g, lugar)
      .replace(/La academia/g, alta1(lugar));
  };
  J.pule = s =>
    aqui(s)
      .replace(/Campano(?!rio)/g, J.director.nombre)
      .replace(/ y (?=\**(?:[IÍií]|[Hh][ií](?![eé])))/g, ' e ')
      .replace(/(^|\s)de el /g, '$1del ')
      .replace(/(^|\s)a el /g, '$1al ')
      .replace(/([^.](?:[.?!]|\.»)) ([a-záéíóú])/g, (z, a, b) => a + ' ' + b.toUpperCase());
  J.lamina = (t, ph, title, text, o = {}) => {
    const pt = (title + ' ' + text).toLowerCase(),
      z = o.zona || (J.mapa.zonas.find(z => pt.includes(z.n.replace(/^(el|la|los|las) /, '').toLowerCase())) || {}).n;
    const e = {
      t,
      ph,
      title: J.pule(title),
      text: J.pule(text),
      cap: J.capitulo,
      capT: J.tituloCapitulo,
      dir: J.directorId,
      dec: z && ph !== 'rojo' ? J.mapa.zonas.find(x => x.n === z).d : undefined,
      estado: J.clase.map(c => (c.fin ? c.fin[0] : '')),
      rel: J.copiaRelaciones(),
      mut: J.cambios,
      pro: J.prota ? J.prota.id : undefined,
      ...o,
      who: (o.who || []).map(c => c.id)
    };
    for (const k of ['lista']) if (e[k]) e[k] = e[k].map(J.pule);
    if (J.escenasUsadas.length) e.sc = J.escenasUsadas.splice(0);
    if (e.lineas) e.lineas = e.lineas.map(([c, x]) => [c.id === undefined ? c : c.id, J.pule(x)]);
    return e;
  };
  J.conversacion = (ph, title, lineas) =>
    J.lamina('charla', ph, title, '', { lineas: lineas.filter(Boolean), who: lineas.filter(Boolean).map(x => x[0]) });
  J.frase = (c, k) => J.sinRepetir(J.caracter(c)[{ n: 'niega', a: 'acusa', d: 'defiende' }[k]]);
  J.ordena = k => J.sinRepetir([...J.director[{ c: 'cuerpo', j: 'juicio', v: 'votar' }[k]], ...Contenido.directorGeneral[k]]);
  J.anteMuerte = c => J.sinRepetir(J.caracter(c).anteMuerte);
  J.apuntaCambio = c => {
    J.cambios = { ...J.cambios, [c.id]: { tal: c.tal, libre: c.libre, cat: c.cat, pers: c.pers, marcas: c.marcas } };
  };
});
