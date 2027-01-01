// Una decisión por capítulo. Los textos están en contenido/decisiones.js; aquí, cuándo sale cada una y qué cambia.
Motor.parte(J => {
  const usadas = new Set();
  const D = Contenido.decisiones;
  const gente = (...x) => J.vivos().filter(c => !x.includes(c) && (c !== J.prota || J.vivos().length < 6));
  // Cada una devuelve null si no toca, o { m: papeles, hace: [opción 0, opción 1] }. «hace» devuelve 'nada' para usar el otro texto.
  const CUANDO = {
    peligro(hoy) {
      // el propio sitio se vuelve peligroso: alguien se la juega o se pierde una zona
      if (J.capitulo < J.capituloPeligro || usadas.has('peligro') || J.zonasAbiertas.length < 6) return null;
      const A = J.azar.de(gente()),
        z = J.azar.de(J.zonasAbiertas.slice(0, -1)),
        d = J.mapa.peligro;
      return {
        d,
        m: { A, Z: z[0] },
        hace: [
          () => {
            const bien = J.azar.si(0.45);
            if (!bien) J.ponMarca(A, / mano/.test(d.opciones[0].pasa) ? 'mano' : 'cojera');
            J.sumaAfinidad(A, J.azar.de(gente(A)), 3, 'la noche del peligro');
            return bien ? 'nada' : '';
          },
          () => {
            J.zonasAbiertas = J.zonasAbiertas.filter(x => x !== z);
            J.zonasPerdidas.push(z[0]);
          }
        ]
      };
    },
    aviso(hoy) {
      if (J.vivos().length < 7) return null;
      const real = J.azar.si(0.6) && hoy.plan.V !== J.prota,
        B = real ? hoy.plan.V : J.azar.de(gente(hoy.plan.K, hoy.plan.V)),
        A = J.amigos(B, gente(B, hoy.plan.K), 0)[0];
      if (!A) return null;
      return {
        m: { A, B },
        hace: [
          () => {
            J.sumaAfinidad(A, B, 2, 'la noche del pomo');
            hoy.aSalvo.push(A, B);
            return hoy.plan.V === B ? '' : 'nada';
          },
          () => {
            hoy.callado = [A, B];
          }
        ]
      };
    },
    secreto() {
      const z = J.empenos.find(x => x.st === 1 && !x.A.fin && x.A !== J.prota);
      if (!z) return null;
      const A = J.azar.de(gente(z.A)),
        B = z.A;
      return {
        m: { A, B },
        hace: [
          () => {
            J.sumaAfinidad(A, B, -4, 'lo que contó en la cena');
            J.ponMarca(B, 'senal');
          },
          () => {
            J.sumaAfinidad(A, B, 3, 'el secreto bien guardado');
            J.ponMarca(B, 'deuda', A);
          }
        ]
      };
    },
    paz() {
      const l = [],
        g = gente();
      for (const a of g) for (const b of g) if (a !== b && J.afinidad(a, b) <= -2.5) l.push([a, b]);
      if (!l.length) return null;
      const [A, B] = J.azar.de(l);
      return {
        m: { A, B },
        hace: [
          () => {
            const bien = J.azar.si(0.65);
            J.sumaAfinidad(A, B, bien ? 6 : -3, 'los tres folios');
            return bien ? '' : 'nada';
          },
          () => {
            J.pendientes.push({ A, B, t: D.paz.pendiente });
          }
        ]
      };
    },
    flechazo() {
      if (!J.romance) return null;
      const l = [],
        g = gente();
      for (const b of g)
        for (const c of g)
          if (b !== c && J.relacion(b, c).p && !J.relacion(b, c).fam)
            for (const a of g)
              if (a !== b && a !== c && !J.relacion(a, b).fam && !J.vivos().some(z => J.relacion(a, z).p)) l.push([a, b, c]);
      if (!l.length) return null;
      const [A, B, C] = J.azar.peso(l, x => 1 + Math.max(0, J.afinidad(x[0], x[1])));
      return {
        m: { A, B, C },
        hace: [
          () => {
            J.relacionNueva(B, C).p = 0;
            J.relacionNueva(B, C).est = 'Ruptura';
            J.sumaAfinidad(B, C, -4, 'aquella noche en otro cuarto');
            J.sumaAfinidad(A, B, 3, 'lo que por fin se dijeron');
            J.sumaAfinidad(A, C, -5, 'lo de meterse en medio');
          },
          () => {
            J.sumaAfinidad(A, C, -2, 'el plato fregado');
            J.sumaAfinidad(A, B, 1);
          }
        ]
      };
    },
    cerradura(hoy) {
      if (J.vivos().length < 7) return null;
      const g = gente(),
        A = J.azar.si(0.4) && g.includes(hoy.plan.V) ? hoy.plan.V : J.azar.de(g),
        B = J.azar.de(g.filter(c => c !== A)),
        para = (x, y) => () => {
          hoy.aSalvo.push(x);
          J.sumaAfinidad(x, y, -3, 'la cerradura buena');
        };
      return { m: { A, B }, hace: [para(A, B), para(B, A)] };
    },
    trato() {
      if (!J.cerebro || !J.pistasCerebro.length) return null;
      const A = J.azar.de(gente().filter(c => !J.marca(c, 'cojera'))),
        B = A && J.azar.de(gente(A));
      if (!B) return null;
      return {
        m: { A, B },
        campano: 1,
        hace: [
          () => {
            J.ponMarca(A, 'cojera');
          },
          () => {
            J.sumaAfinidad(A, B, 2, 'los calcetines prestados');
          }
        ],
        luego: [() => J.pistaDelCerebro(A)]
      };
    },
    cuchillo() {
      const c = J.casos[J.casos.length - 1];
      if (!c) return null;
      const C = J.clase[c.W],
        B = J.clase[c.det],
        A = C.fin && !B.fin && J.amigos(C, gente(B), 2)[0];
      if (!A) return null;
      return {
        m: { A, B, C },
        hace: [
          () => {
            J.sumaAfinidad(A, B, 3, 'aquel hombro');
            A.calma = B.id;
          },
          () => {
            J.sumaAfinidad(A, B, -3, 'aquella manzana');
          }
        ]
      };
    },
    ventana() {
      const [A, B] = J.azar.mez(gente());
      if (!B) return null;
      let suerte = false;
      return {
        m: { A, B },
        hace: [
          () => {
            suerte = J.papeles.length > 1 && J.azar.si(0.5);
            J.sumaAfinidad(A, B, 2, 'la ventana del baño');
            if (!suerte) J.ponMarca(A, 'mano');
            return suerte ? '' : 'nada';
          },
          () => {
            J.sumaAfinidad(A, B, 3, 'los planes para cuando salieran');
          }
        ],
        luego: [
          () => {
            if (!suerte) return null;
            const x = J.papeles.shift();
            return J.lamina('archivo', 'papel', x[0], J.rellena(x[1], { A }), { who: [A], lore: 1 });
          }
        ]
      };
    },
    registro() {
      const t = J.topos.find(x => !x.visto && !x.c.fin && x.c !== J.prota),
        B = t && J.azar.si(0.6) ? t.c : J.azar.de(gente()),
        A = J.azar.de(gente(B)),
        es = t && t.c === B;
      if (!A || (!t && J.azar.si(0.5))) return null;
      return {
        m: { A, B },
        hace: [
          () => {
            J.sumaAfinidad(A, B, -3, 'lo del registro');
            return es ? '' : 'nada';
          },
          () => {
            J.sumaAfinidad(A, B, 1);
          }
        ],
        luego: [() => (es ? J.revelaTopo(t) : null)]
      };
    }
  };

  J.decision = function* (hoy) {
    let x = null,
      k;
    for (k of J.azar
      .mez(Object.keys(CUANDO))
      .sort((a, b) => usadas.has(a) - usadas.has(b) || (b === 'peligro') - (a === 'peligro'))) {
      x = CUANDO[k](hoy);
      if (x) break;
    }
    if (!x) return;
    usadas.add(k);
    const d = x.d || D[k],
      w = Object.values(x.m).filter(c => c.name),
      pon = s => J.rellena(s, x.m),
      P = J.prota;
    let i;
    if (J.mira) {
      const lanza = ['impulsivo', 'chulo', 'competitivo', 'mandon', 'optimista', 'ingenuo'].includes(P.pers);
      i = J.azar.si(lanza ? 0.7 : 0.45) ? 0 : 1;
    } else {
      const r = yield J.lamina('decide', x.campano ? 'rojo' : 'dia', d.titulo, pon(d.pregunta), {
        who: w,
        campano: x.campano,
        ops: d.opciones.map(o => J.sinNegrita(J.pule(pon(o.frase))))
      });
      i = r === 0 || r === 1 ? r : J.azar.int(2);
    }
    const o = d.opciones[i],
      r = x.hace[i](),
      pasa = pon(r === 'nada' ? o.nada : o.pasa);
    const f = pon(o.frase);
    yield J.lamina(
      'escena',
      x.campano ? 'rojo' : 'dia',
      J.mira ? d.titulo : J.sinNegrita(f),
      J.mira
        ? `${pon(d.pregunta).replace(/ ¿Hace algo.*$/, '')} ${J.nombre(P)} decide por el grupo: «${baja1(f).replace(/\.$/, '')}». ${pasa}`
        : pasa,
      { who: J.mira ? [P, ...w].slice(0, 3) : w.slice(0, 2), elige: 1 }
    );
    const mas = x.luego && x.luego[i] && x.luego[i]();
    if (mas) yield mas;
  };
});
