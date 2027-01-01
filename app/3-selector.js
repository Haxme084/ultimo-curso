// Ventana para elegir talento, carácter y aptitudes.
// ---------- Selector de talento y carácter
let tipoSelector = 't',
  personaElegida = null;
const ORI = {
  canon: 'De la saga',
  clasicos: 'Clásicos de fans',
  ingenio: 'Con guasa',
  raros: 'Raros de verdad',
  unicos: 'Únicos en su especie'
};
const llano = s =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
$('dO').replaceChildren(
  crea('option', { value: '', textContent: 'Todos' }),
  ...Object.entries(ORI).map(([v, t]) => crea('option', { value: v, textContent: t }))
);
$('dK').replaceChildren(
  crea('option', { value: '', textContent: 'Cualquier tipo' }),
  ...Object.entries(Contenido.tiposTalento).map(([v, t]) => crea('option', { value: v, textContent: t[0] }))
);
$('iC').replaceChildren(
  ...Object.entries(Contenido.tiposTalento).map(([v, t]) => crea('option', { value: v, textContent: t[0] }))
);
function elige(tipo, c) {
  tipoSelector = tipo;
  personaElegida = c;
  $('dT').textContent = { t: 'Talento de ', p: 'Carácter de ', a: 'Aptitudes de ' }[tipo] + (c.nombre || 'esta persona');
  $('df').hidden = $('di').hidden = tipo !== 't';
  $('dB').value = '';
  $('iN').value = c.libre ? c.libre.n : '';
  if (c.libre) $('iC').value = c.libre.cat;
  dibujaOpciones();
  $('dlg').showModal();
  $('dl').scrollTop = 0;
}
function asignaEleccion(fn) {
  fn();
  estado.ej = estado.ej && true;
  $('dlg').close();
  pintaEl($('t' + personaElegida.id) || crea('button'), 't', personaElegida);
  pintaEl($('p' + personaElegida.id), 'p', personaElegida);
  cuenta();
  guarda();
}
// Hasta dos aptitudes. Las que falten salen al azar al empezar; elegir una quita su contraria.
function dibujaAptitudes(c) {
  const A = Contenido.aptitudes,
    pon = l => {
      c.apt = l;
      estado.ej = estado.ej && true;
      pintaApt($('a' + c.id), c);
      guarda();
      const y = $('dl').scrollTop;
      dibujaAptitudes(c);
      $('dl').scrollTop = y;
    };
  c.apt ||= [];
  const azar = crea('button', {
    className: 'op sin' + (c.apt.length ? '' : ' on'),
    ariaPressed: String(!c.apt.length),
    onclick: () => pon([])
  });
  azar.append(
    crea(
      'span',
      {},
      crea('b', { textContent: 'Al azar' }),
      'Salen dos distintas en cada partida. También puedes elegir una o dos aquí debajo.'
    )
  );
  $('dl').replaceChildren(
    azar,
    ...Object.entries(A).map(([k, a]) => {
      const puesta = c.apt.includes(k),
        b = crea('button', {
          className: 'op sin' + (puesta ? ' on' : ''),
          ariaPressed: String(puesta),
          onclick: () =>
            pon(puesta ? c.apt.filter(z => z !== k) : [...c.apt.filter(z => A[z] && A[z].opuesta !== k).slice(-1), k])
        });
      b.append(
        crea(
          'span',
          {},
          crea('b', { textContent: forma(a.nombre, c.g) }),
          a.descripcion,
          crea('small', { textContent: resumenEfectos(a.efectos) })
        )
      );
      return b;
    })
  );
}
const resumenEfectos = e =>
  [
    e.pistas > 1 && 'encuentra más pistas',
    e.pistas < 1 && 'encuentra menos pistas',
    e.matar > 1 && 'más capaz de matar',
    e.matar < 1 && 'menos capaz de matar',
    e.victima > 1 && 'más fácil que acabe siendo víctima',
    e.victima < 1 && 'más difícil que acabe siendo víctima',
    e.sospecha && 'le acusan más',
    e.convence && 'la clase falla menos',
    e.mentir > 0 && 'si mata, cuesta más pillarle',
    e.mentir < 0 && 'si mata, se le pilla antes',
    e.amistad > 0 && 'hace amigos antes',
    e.amistad < 0 && 'le cuesta hacer amigos',
    e.calma && 'suaviza las broncas',
    e.suerte && 'una vez por partida se libra de morir'
  ]
    .filter(Boolean)
    .join('; ')
    .replace(/^./, l => l.toUpperCase());
function dibujaOpciones() {
  const c = personaElegida;
  if (tipoSelector === 'a') return dibujaAptitudes(c);
  if (tipoSelector === 'p') {
    $('dl').replaceChildren(
      ...Object.entries(Contenido.caracteres).map(([k, p]) => {
        const b = crea('button', { className: 'op sin', onclick: () => asignaEleccion(() => (c.pers = k)) });
        b.append(
          crea(
            'span',
            {},
            crea('b', { textContent: forma(p.nombre, c.g) }),
            forma(p.descripcion, c.g),
            crea('small', {
              textContent: [
                p.amistad >= 0.3
                  ? 'Hace amigos con facilidad'
                  : p.amistad <= -0.3
                    ? 'Hace enemigos con facilidad'
                    : 'Trato normal',
                p.peligro >= 1.2 ? 'peligro si hay motivo' : p.peligro <= 0.8 ? 'difícil que mate' : ''
              ]
                .filter(Boolean)
                .join('; ')
            })
          )
        );
        return b;
      })
    );
    return;
  }
  const q = llano($('dB').value),
    o = $('dO').value,
    k = $('dK').value,
    us = {};
  estado.cast.forEach(x => x !== c && x.talento && (us[x.talento] = x.nombre));
  const l = Object.entries(Contenido.talentos).filter(
    ([, t]) =>
      (!o || t.grupo === o) &&
      (!k || t.tipo === k) &&
      (!q || llano(t.nombre + ' ' + forma(t.nombre, 'o') + ' ' + forma(t.nombre, 'a') + ' ' + t.descripcion).includes(q))
  );
  $('dl').replaceChildren(
    ...l.map(([id, t]) => {
      const b = crea('button', {
          className: 'op',
          onclick: () =>
            asignaEleccion(() => {
              c.talento = id;
              c.libre = null;
            })
        }),
        i = crea('i');
      i.innerHTML = svg(Iconos[id]);
      b.append(
        i,
        crea(
          'span',
          {},
          crea('b', { textContent: forma(t.nombre, c.g) }),
          forma(t.descripcion, c.g),
          crea('small', { textContent: us[id] ? 'Ya lo tiene ' + us[id] : Contenido.tiposTalento[t.tipo].join(': ') })
        )
      );
      return b;
    }),
    ...(l.length ? [] : [crea('p', { textContent: 'No hay ninguno así. Puedes inventarlo aquí abajo.' })])
  );
}
$('dB').oninput = $('dO').onchange = $('dK').onchange = dibujaOpciones;
$('dX').onclick = () => $('dlg').close();
$('iB').onclick = () => {
  const n = $('iN').value.trim();
  if (!n) return $('iN').focus();
  asignaEleccion(() => {
    personaElegida.libre = { n, cat: $('iC').value };
    personaElegida.talento = '';
  });
};
