// Panel lateral: cuaderno, relaciones e historia.
function dibujaRelaciones() {
  const e = laminas[estado.run.i],
    q = $('rQ').value,
    l = Object.entries(e.rel)
      .map(([k, o]) => [...k.split('-').map(Number), o])
      .filter(([a, b, o]) => o.h.length && (q === '' || a == q || b == q))
      .sort((x, y) => (y[2].p ? 20 : 0) + y[2].v - (x[2].p ? 20 : 0) - x[2].v);
  $('rL').replaceChildren(
    ...(l.length ? l : []).map(([a, b, o]) => {
      if (b == q && q !== '') [a, b] = [b, a];
      const w = Math.min(50, Math.abs(o.v) * 5),
        u = crea('u');
      u.style.cssText = `--l:${o.v < 0 ? 50 - w : 50}%;--w:${w}%;--k:${o.p ? '#e5391f' : o.v < 0 ? '#1b0f12' : '#0f7072'}`;
      const f = i => clase[i].name + (e.estado[i] ? ' †' : '');
      return crea(
        'div',
        { className: 're' + (o.v > 0 ? ' bi' : '') },
        crea('div', {}, ...(q === '' ? [a, b] : [b]).map(i => crea('img', { src: caras[i], alt: '' }))),
        crea(
          'div',
          {},
          crea('b', { textContent: q === '' ? f(a) + ' y ' + f(b) : f(b) }),
          u,
          crea(
            'span',
            {},
            crea('em', { textContent: o.est || (o.p ? 'Pareja' : LAZO(o.v)) }),
            (o.a ? ` · ${o.a}` : '') +
              '. ' +
              mayuscula(
                o.h
                  .filter(h => !h.prev && !h.est)
                  .slice(-3)
                  .reverse()
                  .map(h => h.t)
                  .join(', ') || (o.a ? 'Se conocían de antes' : 'Van poco a poco')
              ) +
              '.'
          )
        )
      );
    }),
    ...(l.length ? [] : [crea('p', { textContent: 'De momento no hay nada que contar.', style: 'margin-top:12px' })])
  );
}
function dibujaHistoria() {
  const v = laminas.slice(0, estado.run.i + 1),
    l = v.filter(
      x =>
        x.lore ||
        x.t === 'veredicto' ||
        /^Ya se conocían|Había un topo|Un secreto póstumo|Falta un cuerpo|Un cajón|Un caso cerrado|Confesión en/.test(x.title) ||
        x.eco ||
        x.fondo ||
        x.t === 'curios' ||
        x.t === 'caso'
    );
  $('hL').replaceChildren(
    ...(l.length
      ? l
          .filter(x => x.t !== 'veredicto' || x.cerebro)
          .reverse()
          .map(x =>
            crea('div', { className: 'hi' }, crea('b', { textContent: x.title }), crea('span', { textContent: textoDe(x) }))
          )
      : [
          crea('p', {
            textContent: 'Aquí se guardan los papeles que vayan apareciendo y los casos cerrados.',
            style: 'margin-top:12px'
          })
        ])
  );
}
function dibujaCuaderno(e, espera) {
  const R = estado.run,
    final = e.cap && laminas.some((x, i) => i <= R.i && x.title === 'Capítulo final'),
    vis = laminas.slice(0, R.i + 1);
  const caso = vis.filter(x => x.cap === e.cap && x.pista),
    negras = vis.filter(x => x.cerebro && x.t === 'pista');
  $('cu').classList.toggle('ac', espera);
  $('cuT').textContent = espera ? 'Te toca acusar' : 'Cuaderno';
  $('cuI').textContent = espera
    ? 'Compara las pistas con cada ficha: número de lista, carácter y costumbres también cuentan. Las coartadas y los registros son ciertos; los objetos olvidados y los rumores pueden ser una trampa.'
    : caso.length || negras.length
      ? 'Tacha a quien no encaje con las pistas.'
      : 'Aquí se apuntan las pistas y las fichas de quienes siguen con vida.';
  $('pi').replaceChildren(
    ...(final ? [] : caso).map(x =>
      crea('li', {
        textContent: x.lineas
          ? `${limpio(x.text)} ${x.lineas.map(([i, t]) => `${clase[i].name}: ${limpio(t)}`).join(' ')}`
          : limpio(x.text) + extra(x)
      })
    ),
    ...negras.map(x =>
      crea('li', {
        className: 'ne',
        textContent: 'Sobre el cerebro: ' + limpio(x.text).replace(' No es de este caso: es del cerebro del juego.', '')
      })
    )
  );
  const t = (R.tach[e.cap] ||= []),
    ids = espera ? e.cand : clase.filter(p => !e.estado[p.id]).map(p => p.id);
  $('fi').replaceChildren(
    ...ids.map(id => {
      const p = clase[id],
        cv = crea('canvas', { width: 120, height: 120 });
      Lamina.retrato(cv.getContext('2d'), id, 4, 4, 108, 108, {});
      const d = crea('div', { className: 'so' + (t.includes(id) ? ' t' : '') }),
        bt = crea('button', {
          textContent: t.includes(id) ? 'Volver' : 'Tachar',
          ariaLabel: (t.includes(id) ? 'Recuperar a ' : 'Tachar a ') + p.name,
          onclick() {
            const k = t.indexOf(id);
            k < 0 ? t.push(id) : t.splice(k, 1);
            d.classList.toggle('t', k < 0);
            bt.textContent = k < 0 ? 'Volver' : 'Tachar';
            guarda();
          }
        });
      const der = crea('div', {}, bt);
      if (espera)
        der.append(
          crea('button', { className: 'ab', textContent: 'Acusar', ariaLabel: 'Acusar a ' + p.name, onclick: () => acusa(id) })
        );
      d.append(
        cv,
        crea(
          'div',
          {},
          crea('b', { textContent: p.name }),
          crea('span', { textContent: rolDe(p) }),
          crea('span', {
            textContent: [
              `nº ${p.num}`,
              forma(Contenido.caracteres[p.pers].nombre, p.g).toLowerCase(),
              ...clase.usa.map(k => RASGOS[k].f(p[k])),
              ...p.apt.map(k => forma(Contenido.aptitudes[k].nombre, p.g).toLowerCase())
            ]
              .filter(Boolean)
              .join(', ')
          })
        ),
        der
      );
      return d;
    })
  );
}
