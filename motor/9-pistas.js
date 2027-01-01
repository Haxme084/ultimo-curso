// Investigación: filtros, enigmas y coartadas. Cada enigma señala a una sola persona.
Motor.parte(J => {
  Object.assign(J, { preparaPistas: deduce });

  // ---------- Pistas de cada caso
  J.pista = (kind, title, text, elim, cand, fr) => {
    const F = J.azar.peso(cand, c => efecto(c, 'pistas') * (c === J.prota ? 5 : 1));
    J.estadisticas[F.id].pistas++;
    return { t: 'pista', kind, title, text, elim: elim.map(c => c.id), F, fr };
  };
  const usMec = new Set();
  function deduce(K, cand, V, M, L, busca, hora, doble) {
    const otros = cand.filter(c => c !== K),
      fuera = new Set(),
      out = [],
      q = c => !fuera.has(c),
      resto = () => otros.filter(q),
      nm = c => letras(pila(c)).replace(/[^A-Z]/g, ''),
      enye = /Ñ|ñ/.test(pila(K)),
      quien = l => l.length > 1;
    const min = (+hora.slice(0, 2) < 12 ? +hora.slice(0, 2) + 24 : +hora.slice(0, 2)) * 60 + +hora.slice(3),
      tt = m => J.hora2(Math.floor(m / 60)) + ':' + String(m % 60).padStart(2, '0');
    const dentro = (m = min) => [m - 7 - J.azar.int(14), m + 7 + J.azar.int(14)],
      lejos = () =>
        J.azar.si(0.5)
          ? (a => [a, a + 8 + J.azar.int(16)])(min - 50 - J.azar.int(25))
          : (a => [a, a + 8 + J.azar.int(16)])(min + 19 + J.azar.int(15)),
      va = (t, [a, b]) => t.replace('{a}', tt(a)).replace('{b}', tt(b));
    const tabla = (title, text, filas, elim, fr, kind = 'tabla') => ({
      ...J.pista(kind, title, text, elim, busca, fr),
      t: 'tablaP',
      rows: J.azar.mez(filas.map(([c, t]) => [c.id, t]))
    });
    const habla = (title, text, lin, elim, fr, kind = 'dicho2') => ({
      ...J.pista(kind, title, text, elim, busca, fr),
      t: 'declara',
      lineas: J.azar.mez(lin)
    });
    const conds = x => [
      [`es ${x % 2 ? 'impar' : 'par'}`, n => n % 2 === x % 2],
      ...[3, 5, 8, 10, 12].map(k => (x > k ? [`es mayor que ${k}`, n => n > k] : [`no pasa de ${k}`, n => n <= k])),
      ...(x % 3 === 0 ? [['es múltiplo de tres', n => n % 3 === 0]] : []),
      ...(x > 9
        ? [
            [
              `sus cifras suman ${Math.floor(x / 10) + (x % 10)}`,
              n => Math.floor(n / 10) + (n % 10) === Math.floor(x / 10) + (x % 10)
            ]
          ]
        : [])
    ];
    // --- Filtros: descartan a unas pocas personas
    const filtros = {
      numero: () => {
        const c = J.azar.de(conds(K.num)),
          cae = otros.filter(z => !c[1](z.num));
        return [
          cae,
          () =>
            J.pista(
              'numero',
              'Media chapa',
              `Quien mató perdió su chapa con el número de lista. Está rota, pero se nota que el número ${c[0]}.`,
              cae,
              busca,
              `el número de la chapa ${c[0]}`
            )
        ];
      },
      aptitud: () => {
        // una aptitud que el culpable no tiene y que no encaja con cómo se hizo
        const l = Object.keys(Contenido.aptitudes).filter(
          k => Contenido.aptitudes[k].descarta && !K.apt.includes(k) && otros.some(c => c.apt.includes(k))
        );
        if (!l.length) return [[]];
        const ap = Contenido.aptitudes[J.azar.de(l)],
          cae = otros.filter(c => c.apt.some(k => Contenido.aptitudes[k] === ap));
        return [
          cae,
          () =>
            J.pista(
              'aptitud',
              ap.descarta[0],
              ap.descarta[1],
              cae,
              busca,
              `${J.enumera(cae)} no ${cae.length > 1 ? 'encajan' : 'encaja'} con cómo se hizo`
            )
        ];
      },
      marca: () => {
        // lo que le pasó a alguien en otro capítulo le libra de este crimen
        const l = otros.flatMap(c =>
          c.marcas.filter(m => m.cap < J.capitulo && Contenido.marcas[m.k].descarta && !J.marca(K, m.k)).map(m => [c, m])
        );
        if (!l.length) return [[]];
        const [c, m] = J.azar.de(l),
          t = Contenido.marcas[m.k].descarta;
        return [
          [c],
          () =>
            J.pista(
              'marca',
              t[0],
              J.rellena(t[1].replace('{n}', m.cap), { L: c, X: m.x !== null ? J.clase[m.x] : null }),
              [c],
              busca,
              `${J.nombre(c)} no está en condiciones de hacer algo así`
            )
        ];
      },
      trato: () => {
        const cae = otros.filter(c => J.afinidad(c, V) <= -2);
        return [
          J.afinidad(K, V) > -2 ? cae : [],
          () =>
            J.pista(
              'trato',
              'Abrió sin mirar',
              `${J.nombre(V)} dejó entrar a quien le mató. A ${J.enumera(cae)} no ${cae.length > 1 ? 'les' : 'le'} habría abierto ni con una orden judicial.`,
              cae,
              busca,
              `${J.nombre(V)} le abrió la puerta, y a ${J.enumera(cae)} no ${cae.length > 1 ? 'les' : 'le'} abría`
            )
        ];
      },
      amor: () => {
        const x = otros.filter(c => J.relacion(c, V).p || J.relacion(c, V).fam);
        return [
          x,
          () =>
            J.pista(
              'trato',
              'La señal',
              `${J.nombre(V)} tenía una forma secreta de llamar a la puerta con ${J.enumera(x)}. Anoche no sonó: quien llamó no la conocía.`,
              x,
              busca,
              `${J.enumera(x)} ${x.length > 1 ? 'habrían' : 'habría'} llamado de otra manera`
            )
        ];
      },
      ojo: () => {
        // alguien con buen ojo, memoria, oído... descarta a otra persona
        const a = J.azar.de(busca.filter(c => c.apt.some(k => Contenido.aptitudes[k].investiga) && !c.usoOjo)),
          x = a && J.azar.de(otros.filter(c => c !== a));
        if (!x) return [[]];
        const t = Contenido.aptitudes[J.azar.de(a.apt.filter(k => Contenido.aptitudes[k].investiga))].investiga;
        return [
          [x],
          () => {
            a.usoOjo = 1;
            J.estadisticas[a.id].pistas++;
            return {
              ...J.pista(
                'aptitud',
                t[0],
                J.rellena(t[1], { A: a, L: x }),
                [x],
                [a],
                `${J.nombre(a)} se fijó, y ${J.nombre(x)} quedó fuera`
              ),
              F: a
            };
          }
        ];
      },
      poder: () => {
        const a = J.azar.de(busca.filter(c => c.tal && Contenido.talentos[c.tal].investiga && !c.usoP)),
          x = a && J.azar.de(otros.filter(c => c !== a));
        if (!x) return [[]];
        return [
          [x],
          () => {
            a.usoP = 1;
            J.estadisticas[a.id].pistas++;
            return {
              ...J.pista(
                'poder',
                Contenido.talentos[a.tal].investiga[0],
                J.rellena(Contenido.talentos[a.tal].investiga[1], { A: a, L: x }),
                [x],
                [a],
                `${J.nombre(a)} puso su talento encima de la mesa y ${J.nombre(x)} quedó fuera`
              ),
              F: a
            };
          }
        ];
      }
    };
    // --- El cuerpo: cada dato de la ficha deja una pista según cómo fue la muerte
    const clase = /golpe|blanca|flecha/.test(M.causa) ? 'cerca' : /enven|picad/.test(M.causa) ? 'veneno' : 'trampa';
    const conEnigma = J.azar.si(0.4), // a veces el cuerpo lo dice todo; a veces deja a unas pocas personas y hace falta algo más
      meta = conEnigma ? 3 : 0;
    const pon = p => {
      p.cuerpo = 1;
      out.push(p);
      p.elim.forEach(i => fuera.add(J.clase[i]));
    };
    for (const k of J.azar.mez(['marca', 'aptitud', 'trato', 'amor'])) {
      if (!(k === 'marca' || J.azar.si(0.35)) || out.length > 1) continue;
      const [cae, hace] = filtros[k](),
        nv = (cae || []).filter(q);
      if (nv.length && resto().length - nv.length >= Math.min(1, otros.length)) pon(hace());
    }
    const orden = J.azar
      .mez(J.rasgos)
      .map(k => [k, otros.filter(c => c[k] !== K[k])])
      .sort((a, b) => b[1].length - a[1].length + (J.azar() - 0.5) * 4);
    for (const [k, cae] of orden) {
      // al menos tres cosas en el cuerpo, aunque alguna solo confirme lo que ya se sabía
      const datos = out.filter(p => p.corto).length;
      if ((resto().length <= meta && datos > 2) || datos > 4) break;
      if (!cae.length || (conEnigma && resto().length - cae.filter(q).length < 1)) continue;
      const [t, x] = Contenido.autopsia[k][clase][K[k]];
      pon({ ...J.pista(k, t, x, cae, busca, RASGOS[k].fr(K[k])), corto: k === 'mano' ? 'persona ' + K[k] : RASGOS[k].f(K[k]) });
    }
    // Si aún quedan demasiadas personas, alguien con buen ojo o un talento útil descarta a otra
    for (const k of J.azar.mez(['ojo', 'poder', 'numero'])) {
      if (resto().length <= 4) break;
      const [cae, hace] = filtros[k](),
        nv = (cae || []).filter(q);
      if (nv.length && resto().length - nv.length >= 1) pon(hace());
    }
    while (resto().length > 4) {
      const g = J.azar.mez(resto()).slice(0, resto().length - 3),
        t = J.sinRepetir(Contenido.coartadas);
      pon(
        J.pista(
          'coartada',
          t[0],
          J.rellena(t[1].replace(/\{L\}/g, J.enumera(g)), { L: g[0] }),
          g,
          busca,
          `${J.enumera(g)} tienen coartada`
        )
      );
    }
    // --- Enigma: lo que distingue a quien mató entre las últimas personas
    let F = J.azar.mez(resto());
    const EN = {
      engano: [
        [0, 1, 2],
        v => {
          const t = Contenido.enganos[v];
          return [
            tabla(
              t[0],
              t[1],
              [K, ...F].map(c => [c, c === K ? t[3] : t[2]]),
              F,
              t[4],
              'trampa'
            )
          ];
        }
      ],
      logica: [
        [0],
        () => {
          if (F.length < 2) return;
          const z = F.map(c => {
              const x = J.azar.de(F.filter(y => y !== c));
              return [c, J.azar.si(0.5) ? `«${J.nombre(x)} no ha sido».` : `«Lo que dice ${J.nombre(x)} es verdad».`];
            }),
            x = J.azar.de(F);
          return [
            habla(
              'Una sola mentira',
              'El polígrafo del director ha pitado una sola vez, y no sabe con quién. Solo miente quien mató.',
              [...z, [K, J.azar.si(0.5) ? `«Ha sido ${J.nombre(x)}».` : `«${J.nombre(x)} está mintiendo».`]],
              F,
              'solo una de esas frases puede ser mentira sin que se caigan las demás'
            )
          ];
        }
      ],
      recorte: [
        ['trozo', 'pixel', 'negativo'],
        v =>
          [K, ...F].every(c => c.foto) && [
            {
              ...J.pista(
                'foto',
                Contenido.fotosRotas[v][0],
                Contenido.fotosRotas[v][1] + ` Es de una de estas personas: ${J.enumera(J.azar.mez([K, ...F]))}.`,
                F,
                busca,
                'esa cara solo puede ser de una persona'
              ),
              t: 'recorte',
              de: K.id,
              modo: v
            }
          ]
      ],
      codigo: [
        Object.keys(Contenido.cifrados),
        v => {
          const x = nm(K),
            az = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          if (x.length < 3 || enye || F.some(c => nm(c) === x)) return;
          const vo = s => s.replace(/[AEIOU]/g, '_'),
            so = s => [...s].sort().join(''),
            pu = s => s.slice(0, 2) + s.slice(-2);
          let y;
          if (v === 'numeros') y = [...x].map(l => az.indexOf(l) + 1).join(' - ');
          if (v === 'reves') y = [...x].reverse().join('');
          if (v === 'vocales') {
            if (F.some(c => vo(nm(c)) === vo(x))) return;
            y = vo(x);
          }
          if (v === 'salto') y = [...x].map(l => az[(az.indexOf(l) + 1) % 26]).join('');
          if (v === 'orden') {
            if (F.some(c => so(nm(c)) === so(x))) return;
            y = J.azar.mez([...x]).join(' ');
          }
          if (v === 'silabas') {
            if (x.length < 5 || F.some(c => pu(nm(c)) === pu(x))) return;
            y = x.slice(0, 2) + ' ... ' + x.slice(-2);
          }
          if (y === x) return;
          return [
            {
              ...J.pista(
                'letra',
                Contenido.cifrados[v][0],
                Contenido.cifrados[v][1],
                F,
                busca,
                'el mensaje de la víctima, bien leído, dice un nombre'
              ),
              t: 'codigo',
              cifra: y,
              modo: v
            }
          ];
        }
      ],
      mote: [
        [0],
        () => {
          const l = J.azar.mez(Contenido.motes),
            k = [K, ...F].map((c, i) => [c, l[i]]);
          return [
            tabla(
              'La libreta de motes',
              `${J.nombre(V)} le ponía un mote a todo el mundo. Los apuntaba para no liarse.`,
              k,
              [],
              ''
            ),
            J.pista(
              'grabacion',
              'La última grabación',
              `La grabadora de ${J.nombre(V)} se quedó encendida. Se oye la puerta y su voz: «Ah, eres tú, ${l[0].slice(1, -1)}. Pasa, pasa».`,
              F,
              busca,
              `${J.nombre(V)} llamó a quien entraba por su mote: ${l[0]}`
            )
          ];
        }
      ],
      numero: [
        [0],
        () => {
          const cs = conds(K.num),
            G2 = [K, ...F];
          for (let i = 0; i < 14; i++) {
            const [a, b] = J.azar.mez(cs);
            if (!b) return;
            const ok = G2.filter(c => a[1](c.num) && b[1](c.num));
            if (ok.length === 1 && G2.filter(c => a[1](c.num)).length > 1)
              return [
                J.pista(
                  'numero',
                  'El acertijo de la lista',
                  `El director disfruta: «Os daré el número de lista de quien fue. ${alta1(a[0])} y ${b[0]}». Está entre ${J.enumera(J.azar.mez(G2))}.`,
                  F,
                  busca,
                  `el número ${a[0]} y ${b[0]}: solo hay uno así`
                )
              ];
          }
        }
      ],
      cebo: [
        [0, 1],
        v => {
          const t = Contenido.cebos[v],
            l = J.azar.mez(t[2]);
          if (F.length > 3) return;
          return [
            tabla(
              t[0],
              t[1].replace('{X}', l[0]),
              [K, ...F].map((c, i) => [c, l[i]]),
              F,
              `solo a una persona se le había hablado de ${l[0]}`,
              'trampa'
            )
          ];
        }
      ],
      voz: [
        [0, 1, 2],
        v => {
          if (F.some(c => c.pers === K.pers)) return;
          const t = J.sinRepetir(J.caracter(K).nota),
            x = [
              [
                'Una nota sin firma',
                `La letra está disfrazada. La forma de hablar, no: ${t}. ¿De qué carácter es quien la escribió?`
              ],
              ['El loro lo cuenta todo', `El loro de la biblioteca repite lo último que oyó: ${t}. ¿A quién se parece hablando?`],
              [
                'Voz distorsionada',
                `En el contestador hay un mensaje con la voz cambiada: ${t}. La voz se disfraza; el carácter, peor.`
              ]
            ][v];
          return [J.pista('grabacion', x[0], x[1], F, busca, 'esa forma de hablar solo encaja con un carácter')];
        }
      ],
      restos: [
        [0],
        () => {
          const l = J.azar.mez(Contenido.restos);
          return [
            tabla(
              'Vaciad los bolsillos',
              `En la ropa de ${J.nombre(V)} hay restos de ${l[0][0]}. Cada cual enseña lo que lleva encima.`,
              [K, ...F].map((c, i) => [c, l[i][1]]),
              F,
              `los restos de ${l[0][0]} solo salen de un bolsillo`,
              'objeto'
            )
          ];
        }
      ],
      cadena: [
        [0],
        () => {
          if (F.length < 2) return;
          const o = J.azar.de(Contenido.deManoEnMano);
          return [
            habla(
              'De mano en mano',
              `Con ${o} se abrió la puerta de la víctima. Anoche cambió de manos varias veces.`,
              [
                ...F.map((c, i) => [
                  c,
                  i === F.length - 1
                    ? `«Se lo presté a alguien que lo pidió con muchísima educación. No os digo a quién».`
                    : `«Se lo pasé a ${J.nombre(F[i + 1])} y no volví a verlo».`
                ]),
                [K, `«A mí me lo pidió ${J.nombre(F[0])} y se lo devolví».`]
              ],
              F,
              `${J.nombre(F[0])} dice que no lo volvió a ver: alguien miente sobre la devolución`
            )
          ];
        }
      ],
      recuerdo: [
        [0],
        () => {
          const o = J.relacion(K, V),
            h = o.h.filter(x => !x.prev && !x.est && !J.noCitables.test(x.t)).slice(-1)[0];
          if (!h || !J.esImportante(o) || F.some(c => J.relacion(c, V).h.some(x => x.t === h.t))) return;
          return [
            J.pista(
              'grabacion',
              'Última página del diario',
              `${J.nombre(V)} escribió: «He quedado luego con la persona de ${h.t}. Hoy me miraba raro». En las relaciones se ve quién compartió eso.`.replace(
                ' de el ',
                ' del '
              ),
              F,
              busca,
              `${h.t} solo lo vivió una persona con ${J.nombre(V)}`
            )
          ];
        }
      ],
      mentira: [
        [0],
        () => {
          const ld = J.azar.mez(Contenido.verdades),
            m = J.sinRepetir(Contenido.mentiras);
          return [
            habla(
              '¿Dónde estabas anoche?',
              'Alguien de aquí miente.',
              [...F.map((c, i) => [c, J.rellena(ld[i], { A: c, V })]), [K, J.rellena(m[0], { K })]],
              [],
              '',
              'dicho'
            ),
            J.pista('hecho', 'Un dato incómodo', m[1], F, busca, m[2])
          ];
        }
      ],
      desliz: [
        [0],
        () => {
          oculta = true;
          const ld = J.azar.mez(Contenido.lamentos);
          return [
            habla(
              'Primeras reacciones',
              'El arma no se ha hecho pública. Alguien habla de más.',
              [
                ...F.map((c, i) => [c, J.rellena(ld[i], { A: c, V })]),
                [K, J.rellena(J.sinRepetir(Contenido.deslices), { V, W: M.arma })]
              ],
              F,
              `nadie había dicho que el arma fuera ${M.arma}, y alguien lo sabía`,
              'dicho'
            )
          ];
        }
      ]
    };
    let oculta = false,
      horaV = null,
      enig = [],
      mec = 'filtros';
    if (F.length) {
      if (usMec.size > 9) usMec.clear();
      const ops = Object.entries(EN)
        .filter(([k]) => !usMec.has(k))
        .flatMap(([k, [vs]]) => {
          const v = J.azar.de(vs);
          return [
            [
              k,
              v,
              J.azar() * ({ recorte: 1.5, desliz: 0.9, mentira: 0.95, recuerdo: 2 }[k] || 1) -
                (J.vistasAntes.has(huella('mec' + k + v)) ? 0.8 : 0)
            ]
          ];
        })
        .sort((a, b) => b[2] - a[2]);
      for (const [k, v] of ops) {
        const p = EN[k][1](v);
        if (!p || !p.length) {
          horaV = null;
          oculta = false;
          continue;
        }
        enig = p;
        mec = k;
        usMec.add(k);
        J.escenasUsadas.push(huella('mec' + k + v));
        break;
      }
    }
    if (!enig.length && F.length) enig = EN.mentira[1](0);
    enig.forEach(p => {
      p.enig = 1;
      p.mec = mec;
    });
    const cub = new Set(enig.flatMap(p => p.elim));
    cub.forEach(c => fuera.add(c));
    F.forEach(c => fuera.add(c));
    return { pis: [...out, ...enig], oculta, mec, horaV };
  }
  J.investiga = function* (hoy) {
    // La pista falsa apunta a quien escondía algo o ya estaba bajo sospecha. En el juicio se sabrá la verdad.
    hoy.secreto = J.empenos.filter(z => z.st === 1 && hoy.inocentes.includes(z.A) && hoy.inocentes.length > 2)[0] || null;
    hoy.falsoSospechoso = J.azar.peso(
      hoy.inocentes,
      c => efecto(c, 'sospecha') * (hoy.secreto && hoy.secreto.A === c ? 12 : 1) * (J.marca(c, 'senal') ? 5 : 1)
    );
    if (hoy.secreto && hoy.secreto.A !== hoy.falsoSospechoso) hoy.secreto = null;
    hoy.objeto = hoy.falsoSospechoso.tal
      ? Contenido.talentos[hoy.falsoSospechoso.tal].objeto
      : J.azar.de(['un llavero', 'un cuaderno', 'una horquilla', 'un mechero sin gas']);
    J.estadisticas[hoy.falsoSospechoso.id].acusado++;
    hoy.restoInocentes = hoy.inocentes.filter(c => c !== hoy.falsoSospechoso);
    hoy.falsaPista = J.sinRepetir(Contenido.pistasFalsas);
    hoy.pistaFalsa = J.pista(
      'objeto',
      hoy.falsaPista[0],
      J.rellena(hoy.falsaPista[1].replace('{obj}', hoy.objeto), { H: hoy.falsoSospechoso }),
      [],
      hoy.restoInocentes.length ? hoy.restoInocentes : hoy.inocentes
    );
    // Todo lo que dice el cuerpo, en una sola lámina, con la pista falsa mezclada
    const cuerpo = hoy.pistas.filter(p => p.cuerpo),
      enigma = hoy.pistas.filter(p => !p.cuerpo);
    yield J.lamina('autopsia', 'papel', 'Lo que dice el cuerpo', '', {
      who: [hoy.victima],
      hall: J.azar.mez([...cuerpo, hoy.pistaFalsa]).map(p => [J.pule(J.sinNegrita(p.title)), J.pule(p.text)]),
      elim: [...new Set(cuerpo.flatMap(p => p.elim))],
      pista: 1,
      sol: hoy.culpable.id,
      causa: alta1(hoy.metodo.causa)
    });
    if (hoy.victima2 && hoy.modo === 'investigacion') {
      const F = J.azar.de(hoy.inocentes);
      yield J.lamina(
        'escena',
        'negro',
        'Una puerta que no abre',
        `Buscando más pistas, ${J.nombre(F)} empuja una puerta atrancada en ${hoy.muertes[1].L}. La atranca otro cuerpo.`,
        { who: [F] }
      );
      yield* hoy.hallaSegunda();
    }
    hoy.guardada = hoy.victima2 && hoy.modo === 'juicio' ? enigma : [];
    if (!hoy.guardada.length) for (const p of enigma) yield hoy.laminaPista(p);
  };
});
