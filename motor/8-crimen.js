// El crimen: quién, a quién, por qué y cómo se encuentra.
Motor.parte(J => {
  Object.assign(J, { eligeCrimen: trama_crimen });

  // ---------- Quién mata a quién y por qué
  function trama_crimen(V0, mot, dat, sinV) {
    const Ks = V0.filter(c => c !== J.cerebro),
      Vv = V0.filter(c => c !== J.cerebro && !sinV.includes(c)),
      op = {};
    const kw = c =>
        J.caracter(c).peligro * efecto(c, 'matar') * (J.casos.some(x => x.C === c.id) ? 0.5 : 1) * (c.impune ? 1.6 : 1),
      vw = c => efecto(c, 'victima');
    const mete = (t, w, K, V, label, why, ex = {}) =>
      (op[t] ||= []).push({ t, w: w * kw(K) * vw(V) * J.pesoMarcas(K, V) * J.pesoProta(K, V), K, V, label, why, ...ex });
    const ult = J.casos[J.casos.length - 1],
      X = ult && ult.bien ? J.clase[ult.K] : null,
      det = ult && J.clase[ult.det];
    for (const x of J.arcos)
      if (x.i > 0 && Ks.includes(x.A) && Ks.includes(x.B))
        for (const [K, V] of [
          [x.A, x.B],
          [x.B, x.A]
        ])
          if (Vv.includes(V) && (!x.a.asesino || x[x.a.asesino] === K))
            mete('arco', 1, K, V, x.a.nombre, J.rellena(x.a.motivo, { K, V }));
    for (const z of J.empenos)
      if (z.st && z.st < 3 && Ks.includes(z.A))
        for (const V of Vv)
          if (V !== z.A && V.id % 2 === J.capitulo % 2)
            mete('empeno', J.afinidad(z.A, V) >= 3 ? 0.15 : 1, z.A, V, z.k.titulo, J.rellena(z.k.motivo, { K: z.A, V }));
    const mal = ult && !ult.bien && J.clase[ult.W];
    if (mal)
      for (const K of Ks)
        if (Vv.includes(det) && K !== det && (J.relacion(K, mal).p || J.relacion(K, mal).fam || J.afinidad(K, mal) >= 3))
          mete(
            'venganza',
            6,
            K,
            det,
            'Por un inocente',
            `${J.nombre(det)} convenció a la clase de que ${J.nombre(mal)} era culpable. No lo era. ${J.nombre(K)} se lo había gritado a todos y nadie quiso oírlo.`,
            { X: mal }
          );
    for (const K of Ks)
      for (const V of Vv) {
        if (K === V) continue;
        const a = J.afinidad(K, V),
          frio = a >= 3 ? 0.12 : 1,
          m = { K, V },
          tg = J.recuerdoComun(K, V, -1),
          pv = J.relacion(K, V).a && a < 0 && J.relacion(K, V).a;
        if (pv)
          mete(
            'rencor',
            3,
            K,
            V,
            'Cuentas pendientes',
            J.rellena(
              `La cosa venía de antes: ${pv.toLowerCase()}. Encerrarl{KV:os|as|es} en el mismo sitio era cuestión de tiempo. {K} fue quien no aguantó más.`,
              m
            )
          );
        else if (a <= -3 && tg)
          mete(
            'rencor',
            -a,
            K,
            V,
            'Rencor',
            `${J.nombre(K)} y ${J.nombre(V)} no se podían ni ver desde ${tg}. Esa noche volvieron a engancharse, y ${J.nombre(K)} pasó de las palabras a los hechos.`,
            { tg }
          );
        if (X && X !== K && X !== V && det === V && J.afinidad(K, X) >= 3)
          mete(
            'venganza',
            J.afinidad(K, X) * 2,
            K,
            V,
            'Venganza',
            `${J.nombre(V)} fue quien señaló a ${J.nombre(X)} en el juicio anterior. Tenía razón, y a ${J.nombre(K)} le dio exactamente igual: se la tenía jurada.`,
            { X }
          );
        if (K.impune) {
          const c0 = J.casos.find(c => c.n === K.impune);
          mete(
            'tapar',
            3 * frio,
            K,
            V,
            'Tapar un crimen con otro',
            `${J.nombre(V)} había atado cabos: fue ${J.nombre(K)} quien mató a ${J.nombre(J.clase[c0.mu[0].id])} en el capítulo ${c0.n}. Quiso hablarlo antes de contarlo.`
          );
        }
        const w = frio,
          MO = {
            secretos: () =>
              dat.de &&
              dat.de[V.id] === K.id &&
              `${J.nombre(V)} tenía el sobre de ${J.nombre(K)} y sabía que ${K.sec}. Le dijo que lo contaría en la cena. No llegó a la cena.`,
            parejas: () => {
              const Q = J.clase[dat.par[K.id]];
              return (
                Q &&
                Q !== V &&
                J.rellena(
                  '{K} y {Z} estaban atad{KZ:os|as|es} de dos en dos: si {K} se graduaba, {Z} salía también. {K} eligió a {V} y se convenció de que así salvaba a alguien.',
                  { K, V, Z: Q }
                )
              );
            },
            pronostico: () =>
              dat.de[V.id] === K.id &&
              J.rellena(
                'El tablón decía que {V} iba a matar a {K}. Lo había calculado una tostadora, sí. {K} prefirió no comprobarlo y se adelantó.',
                m
              ),
            memoria: () =>
              dat.de[K.id] === V.id &&
              `El recuerdo que le devolvieron a ${J.nombre(K)} era solo esto: «${J.sinNegrita(dat.txt[K.id])}». Sin el resto, sonaba a traición. Con el resto, no lo era.`,
            futuro: () =>
              dat.de[K.id] === V.id &&
              `La carta de ${J.nombre(K)} hablaba de ${J.nombre(V)}: ${J.sinNegrita(dat.txt[K.id])}. ${J.nombre(K)} la leyó cien veces hasta que sonó a amenaza.`,
            video: () =>
              `En el vídeo de ${J.nombre(K)} salía ${K.quer}. Alguien llamaba a la puerta y se cortaba. ${J.nombre(K)} tenía que salir a comprobarlo, costara lo que costara. Le costó a ${J.nombre(V)}.`,
            maletin: () =>
              J.rellena(
                'Cien millones tapan muchos agujeros, y en casa de {K} había unos cuantos. Se lo contó a {V} en broma. «No tienes lo que hay que tener», contestó {V}.',
                m
              ),
            reloj: () =>
              J.rellena(
                'Quedaban cuarenta minutos en el reloj. {V} pedía calma y confiar en el grupo. {K} ya solo oía el tictac.',
                m
              ),
            fiebre: () =>
              J.rellena(
                'Con fiebre y sin filtro, {V} le soltó a {K} que nadie le echaría de menos. Con fiebre y sin freno, {K} contestó.',
                m
              ),
            votacion: () =>
              J.rellena(
                '{K} salió como la persona que sobraba. Luego se enteró de que el voto decisivo era de {V}, que le había sonreído toda la cena.',
                m
              ),
            curso: () =>
              J.rellena(
                'El diario contaba cómo escapó la única superviviente del curso anterior. {K} siguió el manual al pie de la letra. {V} había intentado quemar esa página.',
                m
              ),
            hambre: () =>
              J.rellena(
                'Tercer día sin comer. {K} pilló a {V} zampándose a escondidas la última lata. Y se le nubló la vista.',
                m
              ),
            telefono: () =>
              `${J.nombre(K)} solo quería llamar a ${K.quer}. Una llamada de un minuto. ${J.nombre(V)} había escondido la moneda «por el bien de todos».`,
            herencia: () =>
              J.rellena(
                'En el catálogo de la herencia, lo de {V} venía en la portada. {K} lo miraba cada noche. Al final le puso fecha.',
                m
              ),
            silencio: () =>
              J.rellena(
                'Con la ley del silencio, {V} le escribió a {K} una sola palabra en la pizarra. {K} no podía contestar. Así que no contestó.',
                m
              ),
            subasta: () =>
              J.rellena(
                '{K} pagó años de vida por una respuesta: quién le estaba traicionando. El director dijo «{V}». Garantizado. Mintió.',
                m
              ),
            perdon: () =>
              J.rellena('{V} le pidió perdón a {K} por algo que {K} ni sabía. Hasta entonces no había nada que perdonar.', m),
            escalera: () =>
              J.rellena(
                'A {K} le tocaba el último peldaño. {V} dormía dos más arriba y dijo que no pensaba cambiarse. El agua subía.',
                m
              ),
            invitado: () =>
              J.rellena(
                '{K} repasó la foto de clase mil veces y decidió que quien sobraba era {V}. No sobraba nadie: el director se lo había inventado.',
                m
              ),
            amnistia: () =>
              J.rellena(
                'El indulto estaba escondido en el cuarto de {V}. Con ese papel, matar salía gratis. {K} lo encontró después: era una fotocopia sin valor.',
                m
              )
          }[mot.id];
        const tx = mot.porque ? J.rellena(mot.porque, m) : MO && MO();
        if (tx) mete('motivo', w, K, V, mot.titulo, tx);
        if (V.id % 3 === 0 || Vv.length < 6)
          mete(
            'pillado',
            w,
            K,
            V,
            'Silenciar a un testigo',
            J.rellena(
              J.topos.some(t => t.c === K)
                ? '{V} pilló a {K} pasándole información a Campano, y pensaba contarlo en el desayuno. No hubo desayuno.'
                : '{V} pilló a {K} forzando el despacho de Campano para escaparse sin el resto. {K} le pidió que no dijera nada. {V} dijo que no podía prometerlo.',
              m
            )
          );
        if (K.cat && K.cat === V.cat)
          mete(
            'envidia',
            w,
            K,
            V,
            'Envidia',
            J.rellena(
              `Tenían talentos parecidos, y a {V} siempre le aplaudían más. {K} oyó decir que con {V} bastaba. Que para qué hacían falta dos.`,
              m
            )
          );
        if (!J.hayGiros) continue;
        if (V.id % 2)
          mete(
            'broma',
            w * 0.7,
            K,
            V,
            'Una broma que se fue de las manos',
            J.rellena(
              'Iba a ser un susto. {K} lo tenía ensayado, con testigo y todo. {V} dio un paso atrás donde no debía. {K} se asustó y lo escondió.',
              m
            )
          );
        if (J.topos.some(t => t.c === K && t.k.id === 'chantaje'))
          mete(
            'topo',
            w,
            K,
            V,
            'Chantaje de Campano',
            `Campano tenía a ${K.quer}. Le dio a elegir a ${J.nombre(K)}: o seguía obedeciendo, o recibiría un paquete. El nombre de ${J.nombre(V)} venía ya escrito en la nota.`
          );
        if (J.cerebro)
          mete(
            'nota',
            w * 0.6,
            K,
            V,
            'Una nota falsa',
            J.rellena(
              '{K} recibió una nota anónima: «{V} va a por ti esta noche». Era mentira. Alguien quería que {K} se la creyera, y ese alguien mueve los hilos del juego.',
              m
            )
          );
        mete(
          'trampa',
          w * (a < 0 ? 2 : 1),
          K,
          V,
          'En defensa propia',
          J.rellena(
            'El plan era de {V}: citó a {K} a solas para matarle. {K} forcejeó, le dio la vuelta a la trampa y, en vez de contarlo, lo tapó.',
            m
          )
        );
        const T = J.azar.de(V0.filter(c => c !== K && c !== V));
        mete(
          'error',
          w * (a >= 2 ? 3 : 1),
          K,
          V,
          'Víctima equivocada',
          J.rellena('{K} iba a por {T}. Lo tenía todo calculado, menos que {V} le cambiaría el sitio en el último momento.', {
            K,
            V,
            T
          }),
          { X: T }
        );
        for (const C of J.amigos(K, V0, 2)) {
          if (C === V || C === J.cerebro) continue;
          const v = J.azar.int(3),
            txt = [
              '{K} y {C} lo planearon a medias: {C} entretuvo a {V} y {K} dio el golpe. Las normas solo cuentan a quien mata, así que {C} se libra. Legalmente.',
              '{K} y {C} iban a hacerlo junt{KC:os|as|es}. En la puerta, {C} se rajó. {K} entró igual.',
              'La idea fue de {C}: víctima, hora y coartada. Convenció a {K} para dar el golpe porque quien no mata no se la juega. {K} se enteró de esa parte en el juicio.'
            ][v];
          mete(
            'duo',
            J.afinidad(K, C) * frio * (J.afinidad(C, V) >= 3 ? 0.1 : 1),
            K,
            V,
            ['Un plan a medias', 'Un plan de dos que acabó en uno', 'Un plan ajeno'][v],
            J.rellena(txt, { K, V, C }),
            { C, duo: v }
          );
          if (J.afinidad(C, V) <= -3)
            mete(
              'proteger',
              3 * frio,
              K,
              V,
              'Por proteger a alguien',
              J.rellena(
                '{V} le había dicho a {K} que pensaba matar a {C}. Igual era un farol. {K} no quiso jugarse a {C} para averiguarlo.',
                { K, V, C }
              ),
              { X: C }
            );
        }
        if (J.romance)
          for (const C of V0)
            if (C !== K && C !== V && C !== J.cerebro && J.relacion(C, V).p && J.afinidad(K, C) >= 1)
              mete(
                'celos',
                3,
                K,
                V,
                'Celos',
                J.rellena('{K} llevaba semanas mirando a {C}, y {C} solo miraba a {V}. {K} creyó que, sin {V}, le mirarían.', {
                  K,
                  V,
                  C
                }),
                { X: C }
              );
        if (a >= 3)
          mete(
            'socios',
            a * 0.5,
            K,
            V,
            'Un socio que se echa atrás',
            J.rellena(
              '{K} y {V} habían planeado junt{KV:os|as|es} matar a otra persona. {V} se arrepintió y dijo que lo contaría todo. {K} no se fio de su silencio.',
              m
            )
          );
      }
    const PT = {
      empeno: 3,
      arco: J.guion === 'pasiones' ? 6 : 3.4,
      rencor: J.guion === 'rencillas' ? 6 : 2.2,
      venganza: 4,
      tapar: 3,
      motivo: 4,
      pillado: 0.8,
      envidia: 0.9,
      broma: 0.8,
      topo: 0.9,
      nota: 0.9,
      trampa: 0.9,
      error: 1,
      duo: 2.1,
      proteger: 1.6,
      celos: J.guion === 'pasiones' ? 5 : 2,
      socios: 1.2
    };
    const t = J.azar.peso(
      Object.keys(op),
      k => PT[k] * (J.motivosUsados[k] ? (k === 'motivo' ? 0.7 : k === 'arco' ? 0.6 : 0.2) : 1)
    );
    const o = J.azar.peso(op[t], o => o.w);
    o.todas = Object.values(op).flat();
    return o;
  }
  J.porqueSegunda = (K, V, V2, M, L2) => {
    const l = [
      [
        'Lo vio todo',
        `${J.nombre(V2)} volvía a por ${V2.tal ? Contenido.talentos[V2.tal].objeto : 'su chaqueta'} y se encontró con la escena. ${J.nombre(K)} no podía dejar que saliera de ${L2}.`
      ],
      [
        'Fue a ayudar',
        `${J.nombre(V2)} oyó el ruido y corrió a ayudar a ${J.nombre(V)}. Reconoció la voz de ${J.nombre(K)}, y ${J.nombre(K)} se dio cuenta.`
      ],
      [
        'Encontró el arma',
        `${J.nombre(V2)} encontró ${M.arma} antes que nadie y fue a preguntarle a ${J.nombre(K)} a solas, por si había una explicación. No la había.`
      ],
      [
        'Pidió algo a cambio',
        `${J.nombre(V2)} lo sabía y puso precio a su silencio. ${J.nombre(K)} dijo que sí a todo y esperó a que se diera la vuelta.`
      ],
      [
        'Iba a cargar con la culpa',
        `${J.nombre(K)} quería que ${J.nombre(V2)} pareciera culpable: una nota de confesión, el arma en su bolsillo... Pero ${J.nombre(V2)} se despertó a medias.`
      ]
    ];
    if (J.afinidad(V, V2) >= 3)
      return J.azar.si(0.6)
        ? [
            'No iba a parar',
            `${J.nombre(V2)} era uña y carne con ${J.nombre(V)}. ${J.nombre(K)} sabía que no pararía hasta dar con quien lo hizo, así que no esperó.`
          ]
        : l[1];
    return J.azar.de(l);
  };
  J.hora2 = h => String((h + 24) % 24).padStart(2, '0');
  J.minutos = ['05', '15', '20', '40', '50'];
  J.planeaCrimen = function* (hoy) {
    // ---------- El crimen
    const V0 = J.vivos();
    hoy.noVictimas = [];
    hoy.plan = J.eligeCrimen(V0, hoy.motivo, hoy.reparto, hoy.noVictimas);
    hoy.matanza = J.suceso === 'matanza' && J.capitulo === J.capituloSuceso && V0.filter(c => c !== J.cerebro).length >= 6;
    if (
      J.hayGiros &&
      !hoy.matanza &&
      hoy.plan.V.apt.includes('suertudo') &&
      !hoy.plan.V.chiripa &&
      V0.length > 5 &&
      J.azar.si(0.6)
    ) {
      const x = hoy.plan.V;
      x.chiripa = 1;
      hoy.noVictimas = [x];
      J.ponMarca(x, 'cojera');
      yield J.lamina(
        'escena',
        'rojo',
        'De chiripa',
        `Alguien ha intentado matar a ${J.nombre(x)}. Se agachó a por ${x.tal ? Contenido.talentos[x.tal].objeto : 'una moneda'} justo cuando pasaba el golpe, y rodó escaleras abajo. Desde hoy cojea.`,
        { who: [x] }
      );
      hoy.plan = J.eligeCrimen(V0, hoy.motivo, hoy.reparto, hoy.noVictimas);
    }
    // Una decisión puede dejar a alguien a salvo esta noche: quien mata tiene que cambiar de plan
    hoy.aSalvo = [];
    if (!hoy.matanza) {
      yield* J.decision(hoy);
      if (hoy.aSalvo.includes(hoy.plan.V)) {
        hoy.noVictimas.push(...hoy.aSalvo);
        hoy.plan = J.eligeCrimen(V0, hoy.motivo, hoy.reparto, hoy.noVictimas);
      }
    }
    hoy.montaje =
      J.puedeFingir &&
      !hoy.matanza &&
      !J.montado &&
      J.cerebro &&
      !J.cerebro.fin &&
      J.capitulo >= Math.min(3, J.maxCapitulos) &&
      V0.length >= 8;
    if (hoy.montaje) J.montado = true;
    hoy.culpable = hoy.plan.K;
    hoy.victima = hoy.plan.V;
    hoy.porque = hoy.plan.why;
    hoy.etiqueta = hoy.plan.label;
    hoy.complice = hoy.matanza ? null : hoy.plan.C || null;
    hoy.victima2 = null;
    hoy.muertes = undefined;
    hoy.victimas = undefined;
    hoy.modo = 'juntos';
    const hh = J.azar.int(4) + 21,
      hora = J.hora2(hh) + ':' + J.azar.de(J.minutos);
    if (hoy.matanza) {
      const m = Math.max(3, Math.min(5, Math.floor((V0.length - 2) / 2.6))),
        l = [];
      const pool = J.azar.mez(V0.filter(c => c !== J.cerebro));
      l.push(pool.shift());
      while (l.length < m + 1) {
        const an = l.length > 1 ? l[l.length - 2] : l[0],
          s = J.azar.peso(pool, c => 1 + Math.max(0, J.afinidad(c, an)));
        pool.splice(pool.indexOf(s), 1);
        l.push(s);
      }
      hoy.muertes = [];
      for (let i = 0; i < m; i++) {
        const v = l[i],
          k = l[i + 1],
          x = i ? l[i - 1] : null,
          M = J.sinRepetir(
            J.posibles(Contenido.metodos).filter(
              z => /golpe|arma blanca/.test(z.causa) && !/barril|queso|piñata|globo|cometa|tocadiscos|estantería/.test(z.arma)
            )
          );
        const amig = x && J.afinidad(k, x) >= 1,
          t = J.azar.de(Contenido.banoDeSangre[!i ? 'primero' : amig || J.azar.si(0.5) ? 'venganza' : 'miedo']);
        hoy.muertes.push({
          id: v.id,
          por: k.id,
          L: J.azar.de(J.zonasAbiertas)[0],
          hora: J.hora2(23 + i) + ':' + J.azar.de(J.minutos),
          M,
          como: `Todo a oscuras. ${J.nombre(k)} tenía a mano ${M.arma}.`,
          label: !i ? 'Pánico' : t.includes('{X}') ? 'Ojo por ojo' : 'Miedo',
          why: J.rellena(t, { K: k, V: v, X: x || v })
        });
      }
      hoy.culpable = l[m];
      hoy.victima = l[m - 1];
      hoy.victimas = l.slice(0, m);
      J.sorpresas.push([
        l[0],
        'Primera en caer en la noche larga'.replace('Primera', forma('{Primero|Primera|Primere}', l[0].g))
      ]);
    } else {
      if (hoy.montaje) {
        hoy.victima = J.cerebro;
        if (hoy.culpable === J.cerebro) hoy.culpable = J.azar.de(V0.filter(c => c !== J.cerebro));
        J.culpableEnganado = hoy.culpable;
        hoy.complice = null;
        hoy.etiqueta = 'Una nota falsa';
        hoy.porque = `${J.nombre(hoy.culpable)} recibió una nota: «${J.nombre(hoy.victima)} va a por ti esta noche». Se defendió antes de que pasara nada. Recuerda el golpe, pero no recuerda haber visto la cara.`;
      }
      J.motivosUsados[hoy.montaje ? 'nota' : hoy.plan.t] = 1;
      if (hoy.etiqueta === 'Una nota falsa') J.notasFalsas.push(hoy.culpable);
      if (!hoy.montaje && J.capitulo === J.capituloDoble && V0.length >= 7)
        hoy.victima2 = J.azar.peso(
          V0.filter(c => ![hoy.culpable, hoy.victima, J.cerebro, hoy.complice, ...hoy.aSalvo].includes(c)),
          c => (1 + Math.max(0, J.afinidad(c, hoy.victima)) * 0.6) * efecto(c, 'victima')
        );
      const M = J.sinRepetir(J.posibles(Contenido.metodos)),
        L = J.lugarPara(M);
      hoy.muertes = [
        {
          id: hoy.victima.id,
          por: hoy.culpable.id,
          L,
          hora,
          M,
          como: J.rellena(M.como, { K: hoy.culpable, V: hoy.victima, L }),
          label: hoy.etiqueta,
          why: hoy.porque
        }
      ];
      if (hoy.victima2) {
        const M2 = J.sinRepetir(J.posibles(Contenido.metodos).filter(m => m.causa !== M.causa && m.causa !== 'congelación')),
          L2 =
            [0, 1, 2, 3, 4].map(() => J.lugarPara(M2)).find(z => z !== L) ||
            J.azar.de(J.zonasAbiertas.filter(z => z[0] !== L))[0],
          w2 = J.porqueSegunda(hoy.culpable, hoy.victima, hoy.victima2, M, L2);
        hoy.muertes.push({
          id: hoy.victima2.id,
          por: hoy.culpable.id,
          L: L2,
          hora: J.hora2(hh + 1) + ':' + J.azar.de(J.minutos),
          M: M2,
          como: J.rellena(M2.como, { K: hoy.culpable, V: hoy.victima2, L: L2 }),
          label: w2[0],
          why: w2[1]
        });
        hoy.modo = J.azar.de(['juntos', 'investigacion', 'investigacion', 'juicio']);
      }
      hoy.victimas = hoy.victima2 ? [hoy.victima, hoy.victima2] : [hoy.victima];
    }
    hoy.muertes.forEach(d => {
      d.como = J.pule(d.como);
      d.why = J.pule(d.why);
      d.label = J.pule(d.label);
    });
    hoy.metodo = hoy.muertes[hoy.matanza ? hoy.muertes.length - 1 : 0].M;
    hoy.lugar = hoy.muertes[hoy.matanza ? hoy.muertes.length - 1 : 0].L;
    hoy.nombreDe = v =>
      v.tal ? J.rellena(forma(Contenido.talentos[v.tal].caso, v.g), { V: v.name }) : hoy.muertes.find(d => d.id === v.id).M.caso;
    hoy.nombreJuicio = hoy.matanza
      ? 'La noche larga'
      : J.sinNegrita((hoy.modo === 'juicio' ? [hoy.victima] : hoy.victimas).map(hoy.nombreDe).join(' / '));
    hoy.presentes = V0.filter(c => !hoy.victimas.includes(c));
    hoy.inocentes = hoy.presentes.filter(c => c !== hoy.culpable);
    hoy.descubren = J.azar.mez(hoy.inocentes).slice(0, 3);
    if (J.prota && hoy.inocentes.includes(J.prota))
      hoy.descubren = [J.prota, ...hoy.descubren.filter(c => c !== J.prota)].slice(0, 3);
    ({
      pis: hoy.pistas,
      oculta: hoy.armaOculta,
      horaV: hoy.horaFalsa
    } = J.preparaPistas(
      hoy.culpable,
      hoy.presentes,
      hoy.victima,
      hoy.metodo,
      hoy.lugar,
      hoy.inocentes,
      hoy.matanza ? hoy.muertes[hoy.muertes.length - 1].hora : hora,
      !!hoy.victima2 || hoy.matanza
    ));
  };

  // Lo que se ve esa tarde: quien planea el crimen, mezclado con otras personas que también tenían algo pendiente
  J.vistoTipo = {};
  J.senales = function* (hoy) {
    hoy.senales = [];
    if (hoy.matanza) return;
    const S = Contenido.senales,
      todas = hoy.plan.todas.filter(o => S[o.t] && o.w > 0),
      tipo = hoy.montaje ? 'nota' : hoy.plan.t,
      el = { ...hoy.plan, t: tipo, K: hoy.culpable, V: hoy.victima },
      l = [el];
    const mete = (f, p) => {
      const g = todas.filter(
        o => f(o) && !l.some(z => z.K === o.K || z.t === o.t) && o.K !== hoy.victima && o.V !== o.K && !(o.X && o.X.fin)
      );
      if (!g.length) return;
      // primero el tipo de señal menos vista en la partida, luego la persona
      const t = J.azar.peso([...new Set(g.map(o => o.t))], k => 1 / (1 + 4 * (J.vistoTipo[k] || 0)));
      J.vistoTipo[t] = (J.vistoTipo[t] || 0) + 1;
      l.push(
        J.azar.peso(
          g.filter(o => o.t === t),
          p || (o => o.w)
        )
      );
    };
    mete(o => o.V === hoy.victima);
    mete(o => o.V === hoy.victima);
    mete(o => o.V !== hoy.victima);
    hoy.senales = l;
    const ve = o =>
      J.rellena(o.tg && S[o.t].cita && J.azar.si(0.5) ? J.azar.de(S[o.t].cita) : J.sinRepetir(S[o.t].ve), {
        K: o.K,
        V: o.V,
        X: o.X || o.C || o.V,
        C: o.C || o.V,
        t: o.tg || ''
      });
    yield J.lamina(
      'tarde',
      'dia',
      J.azar.de(['Esa misma tarde', 'Horas antes', 'Antes de que pasara', 'La última tarde tranquila']),
      'Alguien de aquí va a matar esta noche. Nadie le da importancia a esto.',
      { who: [], rows: J.azar.mez(l).map(o => [o.K.id, J.pule(ve(o))]) }
    );
  };

  J.hallazgo = function* (hoy) {
    const datos = d => [
      ['Lugar', d.L],
      ['Hora', hoy.horaFalsa && d === hoy.muertes[0] ? hoy.horaFalsa : d.hora],
      ['Causa', hoy.armaOculta && d === hoy.muertes[0] ? 'sin determinar' : d.M.causa],
      ['Arma', hoy.armaOculta && d === hoy.muertes[0] ? 'no se ha hecho pública' : d.M.arma]
    ];
    hoy.laminaPista = p =>
      J.lamina(p.t, 'papel', p.title, p.text, {
        who: p.t === 'declara' ? p.lineas.map(x => x[0]) : [p.F],
        kind: p.kind,
        elim: p.elim,
        pista: 1,
        sol: hoy.culpable.id,
        ...(p.enig ? { en: p.mec } : {}),
        ...Object.fromEntries(
          ['lineas', 'rows', 'fotos', 'sitios', 'vic', 'cifra', 'de', 'modo'].filter(k => p[k] !== undefined).map(k => [k, p[k]])
        )
      });
    const duelo = function* () {
      // lo que una decisión dejó a medias
      const pe = J.pendientes.find(p => (hoy.victimas.includes(p.A) || hoy.victimas.includes(p.B)) && p.A.fin);
      J.pendientes = J.pendientes.filter(p => !p.A.fin && !p.B.fin);
      if (pe) yield J.lamina('escena', 'papel', 'Lo que era para mañana', J.rellena(pe.t, pe), { who: [pe.A, pe.B], duelo: 1 });
      if (hoy.callado && hoy.victimas.includes(hoy.callado[1]) && !hoy.callado[0].fin) {
        const [A, B] = hoy.callado;
        J.ponMarca(A, 'culpa', B);
        yield J.lamina(
          'escena',
          'papel',
          'Lo sabía',
          `${J.nombre(A)} tuvo un mal presentimiento con ${J.nombre(B)} y no dijo nada. Ahora repite la hora a la que se calló.`,
          { who: [A, B], duelo: 1 }
        );
        return;
      }
      if (pe) return;
      const de = hoy.matanza
        ? [...hoy.victimas]
            .sort(
              (a, b) =>
                J.vivos().some(c => J.relacion(c, b).p || J.relacion(c, b).fam) -
                J.vivos().some(c => J.relacion(c, a).p || J.relacion(c, a).fam)
            )
            .slice(0, 2)
        : hoy.victimas.filter(v => v.fin);
      for (const x of J.arcos)
        if (hoy.victimas.includes(x.A) || hoy.victimas.includes(x.B)) {
          const F = hoy.victimas.includes(x.A) ? x.B : x.A;
          if (!F.fin && x.i > 0) {
            yield J.lamina('escena', 'papel', J.relacionNueva(x.A, x.B).est, J.rellena(x.a.siMuere, { F, A: x.A, B: x.B }), {
              who: [F, F === x.A ? x.B : x.A],
              duelo: 1
            });
            return;
          }
        }
      for (const v of de.slice(0, J.grano ? 1 : 2)) yield* J.reacciona(v, 'hallazgo');
    };
    if (hoy.matanza) {
      yield J.lamina(
        'escena',
        'negro',
        'Se va la luz',
        'A las once se va la luz en toda la academia. Se oye un grito. Luego otro. Alguien ha empezado a matar y el resto se defiende.',
        { campano: 1 }
      );
      hoy.victimas.forEach((v, i) => {
        J.muere(v, 'crimen', J.clase[hoy.muertes[i].por]);
        J.cruces.push([v.id, hoy.muertes[i].L]);
      });
      yield J.lamina(
        'muchos',
        'negro',
        'Baño de sangre',
        `Cuando vuelve la luz, ${hoy.victimas.length} personas no se levantan. Quienes mataron también han caído. Menos una persona.`,
        { who: hoy.victimas }
      );
    } else {
      const vivos0 = J.vivos().length - 1;
      J.muere(hoy.victima, 'crimen', hoy.culpable);
      J.cruces.push([hoy.victima.id, hoy.lugar]);
      yield J.lamina(
        'cuerpo',
        'negro',
        'Ha muerto ' + hoy.victima.name,
        `${J.rellena(J.sinRepetir(Contenido.descubrimientos), {
          A: hoy.descubren[0],
          B: hoy.descubren[1] || hoy.descubren[0],
          C: hoy.descubren[2] || hoy.culpable,
          L: hoy.lugar
        })} ${hoy.montaje ? 'Campano no deja que nadie se acerque a verle la cara.' : ''} Quedan ${vivos0}.`.replace('  ', ' '),
        { who: [hoy.victima], zona: hoy.lugar, filas: datos(hoy.muertes[0]) }
      );
    }
    hoy.hallaSegunda = function* () {
      J.muere(hoy.victima2, 'crimen', hoy.culpable);
      J.cruces.push([hoy.victima2.id, hoy.muertes[1].L]);
      yield J.lamina(
        'cuerpo',
        'negro',
        'Y no es la única víctima',
        `Estaba en ${hoy.muertes[1].L}. Es ${J.nombre(hoy.victima2)}.`,
        { who: [hoy.victima2], zona: hoy.muertes[1].L, filas: datos(hoy.muertes[1]) }
      );
      yield J.lamina(
        'pista',
        'papel',
        'El orden de las muertes',
        `${J.nombre(hoy.victima)} murió a las ${hoy.muertes[0].hora} y ${J.nombre(hoy.victima2)}, a las ${hoy.muertes[1].hora}. Una sola persona, y la segunda muerte es consecuencia de la primera.`,
        { who: [J.azar.de(hoy.inocentes)], kind: 'coartada', elim: [], pista: 1 }
      );
    };
    if (hoy.victima2 && hoy.modo === 'juntos') {
      yield* hoy.hallaSegunda();
    }
    if (hoy.victima2 && hoy.modo !== 'juntos')
      yield J.lamina(
        'escena',
        'papel',
        'Falta alguien',
        `Pasan lista. Falta ${J.nombre(hoy.victima2)}. «Estará durmiendo», dice alguien, y nadie se ríe.`,
        { who: J.azar.mez(hoy.inocentes).slice(0, 1) }
      );
    yield* duelo();
    if (hoy.matanza)
      yield J.lamina(
        'tabla',
        'papel',
        'La cadena de la noche',
        'Quién mató a quién, por orden. La última línea es la que se juzga.',
        { cadena: hoy.muertes.map((d, i) => [i < hoy.muertes.length - 1 ? d.por : null, d.id, d.why, d.hora]) }
      );
    yield* J.relevo();
  };
});
