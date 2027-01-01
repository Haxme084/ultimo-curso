// Papeles ocultos: cerebro, topos, suceso especial y pistas del cerebro.
Motor.parte(J => {
  // ---------- Papeles
  J.cerebro = null;
  J.puedeFingir = false;
  J.culpableEnganado = null;
  J.aciertoFinal = null;
  if (J.cfg.cerebro === 'azar') J.cerebro = J.azar.de(J.clase);
  else if (J.cfg.cerebro !== 'no') J.cerebro = J.clase[+J.cfg.cerebro] || J.azar.de(J.clase);
  if (J.cerebro && J.hayGiros && J.total >= 10) J.puedeFingir = J.azar.si(J.guion === 'cascada' ? 0.5 : 0.15);
  J.mapaId = Contenido.mapas[J.cfg.mapa] ? J.cfg.mapa : J.azar.de(Object.keys(Contenido.mapas));
  J.mapa = Contenido.mapas[J.mapaId];
  J.sitio = J.cfg.nombre && J.cfg.nombre !== 'Academia Campanario' ? J.cfg.nombre : J.mapa.nombre;
  J.trama = J.sinRepetir(Contenido.tramas.filter(t => J.mapa.historias.includes(t.id)));
  J.papeles = J.trama.papeles.slice();
  J.maxCapitulos = Math.min({ corta: 3, clasica: 5, larga: 7 }[J.cfg.duracion] || 5, J.guion === 'tranquilo' ? 3 : 9);
  J.fallo = { facil: 0.03, tensa: 0.14, caos: 0.33 }[J.cfg.clase] ?? 0.03;
  J.metaVivos = J.guion === 'tranquilo' ? Math.ceil(J.total * 0.6) : Math.max(3, Math.round(J.total * (0.2 + J.azar() * 0.3)));
  J.capituloDoble = J.guion !== 'tranquilo' && J.guion !== 'sangre' && J.azar.si(0.6) ? 2 + J.azar.int(3) : 0;
  J.suceso =
    J.guion === 'sangre'
      ? 'matanza'
      : J.guion === 'motin'
        ? 'motin'
        : J.guion === 'fuga'
          ? 'fuga'
          : J.guion === 'tranquilo'
            ? 'banquete'
            : J.hayGiros && J.azar.si(0.4)
              ? J.azar.de(['motin', 'fuga', 'banquete', 'banquete', J.total >= 13 ? 'matanza' : 'motin'])
              : null;
  J.capituloSuceso = J.guion === 'sangre' ? (J.total >= 11 ? 2 : 1) : 2 + J.azar.int(2);
  J.casos = [];
  J.otrasMuertes = [];
  J.previas = [];
  J.motivosUsados = {};
  J.notasFalsas = [];
  J.sorpresas = [];
  J.llaves = [];
  J.sinResolver = [];
  J.numGiros = 0;
  J.numFantasmas = 0;
  J.ultMec = '';
  J.huido = null;
  J.montado = false;
  J.escenasPropias = (J.cfg.eventos || '')
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);
  J.zonas = J.mapa.zonas.map(z => [z.n, z.d]); // [nombre, fondo]
  J.zonasAbiertas = J.zonas.splice(0, 5);
  J.zonasPerdidas = [];
  J.cruces = []; // dónde ha muerto cada cual
  J.capituloPeligro = 2 + J.azar.int(2);
  J.muere = (c, tipo, por) => {
    c.fin = [tipo, J.capitulo, por ? por.id : null];
  };
  J.topos = [];
  if (J.cfg.topo && J.total >= 8 && (J.guion === 'topera' || J.azar.si(0.8)))
    for (let i = 0; i < (J.guion === 'topera' ? 2 : 1); i++) {
      const T = J.azar.de(J.clase.filter(c => c !== J.cerebro && !J.topos.some(t => t.c === c))),
        k = J.sinRepetir(Contenido.topos.filter(t => (t.id !== 'familia' || J.cerebro) && !J.topos.some(z => z.k === t)));
      J.topos.push({ c: T, k, cap: 2 + J.azar.int(Math.max(1, J.maxCapitulos - 2)) });
    }

  // Pistas del cerebro: rasgos y letras de su nombre
  J.pistasCerebro = J.cerebro
    ? J.azar.mez([
        ...J.rasgos.map(k => ({
          kind: k,
          title: RASGOS[k].mm[0],
          text: RASGOS[k].mm[1](J.cerebro[k]),
          s: RASGOS[k].s(J.cerebro[k]),
          test: c => c[k] === J.cerebro[k]
        })),
        ...(() => {
          const x = letras(pila(J.cerebro)).replace(/[^A-ZÑ]/g, ''),
            l = J.azar.de([...x]);
          return x.length > 1
            ? [
                {
                  kind: 'letra',
                  title: 'Un sobre quemado',
                  text: `En la papelera del despacho hay un sobre medio quemado. Del nombre solo se lee una letra: la ${l}.`,
                  s: `Su nombre lleva una ${l}.`,
                  test: c => letras(pila(c)).includes(l)
                },
                {
                  kind: 'letra',
                  title: 'La placa de la silla',
                  text: `La silla de la sala de control tiene una placa con ${x.length} huecos para letras.`,
                  s: `Su nombre tiene ${x.length} letras.`,
                  test: c => letras(pila(c)).replace(/[^A-ZÑ]/g, '').length === x.length
                }
              ]
            : [];
        })()
      ])
    : [];
  J.pistasCerebroDadas = [];
  J.pistaNegra = () => {
    const p = J.pistasCerebro.shift();
    if (p) J.pistasCerebroDadas.push(p);
    return p && J.pule(p.text);
  };
  J.pistaDelCerebro = c => {
    const p = J.pistasCerebro.shift();
    if (!p) return null;
    J.pistasCerebroDadas.push(p);
    return J.lamina('pista', 'negro', p.title, p.text + ' No es de este caso: es del cerebro del juego.', {
      who: [c],
      kind: p.kind,
      cerebro: 1
    });
  };
});
