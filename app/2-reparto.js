// La clase: subir fotos, nombres y tarjetas de cada persona.
const persona = (nombre, g = 'o', foto = null, talento = '', pers = '') => ({
  id: siguienteId++,
  nombre,
  g,
  foto,
  talento,
  libre: null,
  pers
});
const VIEJOS =
  /^(Repostería|Cocina de batalla|Cata de croquetas|Coctelería sin alcohol|Violín|Pintura mural|Batería|Poesía|Escultura en hielo|Fotografía|Magia de escenario|Teatro|Baile urbano|Doblaje|Monólogos|Cosplay|Boxeo|Atletismo|Escalada|Portería de fútbol|Patinaje|Esgrima|Química|Robótica|Astronomía|Medicina|Botánica|Programación|Speedrunning|Ajedrez|Póker|Rol de mesa|Máquinas recreativas|Investigación privada|Ocultismo|Cerrajería|Criptografía|Espionaje|Carpintería|Costura|Mecánica|Jardinería|Limpieza|Conducción de autobuses|Liderazgo|Influencer|Cotilleo|Debate|Celestina|Ventas|Buena suerte|Mala suerte|Siestas|Llegar tarde|Encontrar aparcamiento)$/;
const migra = c => {
  if (c.pers === undefined) {
    const t = c.talento || '';
    c.pers = '';
    c.libre = t && !VIEJOS.test(t) ? { n: t, cat: 'mente' } : null;
    c.talento = '';
  }
  return c;
};
const tieneTal = c => !!(c.talento || c.libre);
const carga = src =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });
async function leeFoto(file) {
  const u = URL.createObjectURL(file);
  try {
    const i = await carga(u),
      s = Math.min(1, 720 / Math.max(i.naturalWidth, i.naturalHeight)),
      c = crea('canvas', {
        width: Math.max(1, Math.round(i.naturalWidth * s)),
        height: Math.max(1, Math.round(i.naturalHeight * s))
      }),
      x = c.getContext('2d');
    x.fillStyle = '#fff1dc';
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(i, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.86);
  } finally {
    URL.revokeObjectURL(u);
  }
}
const limpiaEj = () => {
  if (estado.ej) {
    estado.cast = [];
    estado.previas = [];
    estado.ej = false;
  }
};
async function subir(files) {
  files = [...files].filter(f => f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|avif)$/i.test(f.name));
  if (!files.length) return;
  limpiaEj();
  let mal = 0,
    sobra = 0;
  for (const f of files) {
    if (estado.cast.length >= MAX) {
      sobra++;
      continue;
    }
    try {
      const d = await leeFoto(f);
      let n = f.name
        .replace(/\.[^.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .trim()
        .slice(0, 28);
      if (!n || /^[\s\d]*$/.test(n) || /^(IMG|image|DSC|WhatsApp|Screenshot|captura|photo|foto)\b/i.test(n))
        n = 'Persona ' + (estado.cast.length + 1);
      estado.cast.push(persona(mayuscula(n), 'o', d));
    } catch (e) {
      mal++;
    }
  }
  dibujaReparto();
  if (mal)
    avisa(
      mal +
        (mal > 1
          ? ' imágenes no se han podido abrir. Prueba en JPG o PNG.'
          : ' imagen no se ha podido abrir. Prueba en JPG o PNG.')
    );
  else if (sobra) avisa('El máximo es ' + MAX + ' personas.');
}
async function mini(cv, c, i) {
  cv.width = cv.height = 260;
  const x = cv.getContext('2d');
  let im = null;
  if (c.foto)
    try {
      im = await carga(c.foto);
    } catch (e) {}
  Lamina.pon({ [i]: { name: c.nombre || '?' } }, im ? { [i]: im } : {});
  x.fillStyle = '#f3dcb8';
  x.fillRect(0, 0, 260, 260);
  Lamina.retrato(x, i, 8, 8, 236, 236, {});
}
let cambia = null;
// Botón de aptitudes: las elegidas o «al azar»
function pintaApt(b, c) {
  const l = (c.apt || []).filter(k => Contenido.aptitudes[k]);
  b.className = 'el';
  b.innerHTML = svg(Iconos.neuro);
  b.append(
    crea(
      'span',
      {},
      l.length ? l.map(k => forma(Contenido.aptitudes[k].nombre, c.g)).join(', ') : 'Al azar',
      crea('small', { textContent: 'Aptitudes' })
    )
  );
}
function pintaEl(b, tipo, c) {
  if (tipo === 'a') return pintaApt(b, c);
  const T = Contenido.talentos[c.talento],
    p = Contenido.caracteres[c.pers],
    falta = tipo === 't' ? !tieneTal(c) : !p;
  b.className = 'el' + (falta ? ' falta' : '');
  b.innerHTML = tipo === 't' ? svg(T ? Iconos[c.talento] : Iconos.inventos) : svg(Iconos.teatro);
  const t =
    tipo === 't'
      ? T
        ? forma(T.nombre, c.g)
        : c.libre
          ? c.libre.n
          : 'Elegir talento'
      : p
        ? forma(p.nombre, c.g)
        : 'Elegir carácter';
  b.append(
    crea(
      'span',
      {},
      t,
      crea('small', {
        textContent:
          tipo === 't'
            ? T
              ? Contenido.tiposTalento[T.tipo][0]
              : c.libre
                ? Contenido.tiposTalento[c.libre.cat][0]
                : 'Obligatorio'
            : p
              ? 'Carácter'
              : 'Obligatorio'
      })
    )
  );
}
async function dibujaReparto() {
  $('cast').replaceChildren(
    ...estado.cast.map((c, i) => {
      const cv = crea('canvas'),
        bt = crea('button', {
          id: 't' + c.id,
          onclick() {
            elige('t', c);
          }
        }),
        bp = crea('button', {
          id: 'p' + c.id,
          onclick() {
            elige('p', c);
          }
        });
      const ba = crea('button', {
        id: 'a' + c.id,
        onclick() {
          elige('a', c);
        }
      });
      const nom = crea('input', {
        id: 'n' + c.id,
        value: c.nombre,
        maxLength: 28,
        ariaLabel: 'Nombre',
        oninput() {
          c.nombre = this.value;
          estado.ej = false;
          cuenta();
          guarda();
        },
        onchange() {
          mini(cv, c, i);
          dibujaPrevias();
        }
      });
      const pr = crea(
        'select',
        {
          id: 'g' + c.id,
          ariaLabel: 'Pronombre',
          onchange() {
            c.g = this.value;
            pintaEl(bt, 't', c);
            pintaEl(bp, 'p', c);
            pintaApt(ba, c);
            guarda();
          }
        },
        ...[
          ['o', 'Él'],
          ['a', 'Ella'],
          ['e', 'Elle']
        ].map(([v, t]) => crea('option', { value: v, textContent: t }))
      );
      pr.value = c.g;
      pintaApt(ba, c);
      pintaEl(bt, 't', c);
      pintaEl(bp, 'p', c);
      const caja = crea(
        'div',
        { className: 'al' },
        crea(
          'button',
          {
            className: 'ft',
            ariaLabel: 'Cambiar la foto de ' + c.nombre,
            onclick() {
              cambia = c;
              $('fUna').click();
            }
          },
          cv
        ),
        crea('button', {
          className: 'x',
          textContent: '×',
          ariaLabel: 'Quitar a ' + c.nombre,
          onclick() {
            estado.cast = estado.cast.filter(z => z !== c);
            estado.ej = false;
            dibujaReparto();
          }
        }),
        nom,
        pr
      );
      if (estado.opc.edades !== false)
        caja.append(
          crea(
            'label',
            { className: 'ed', htmlFor: 'e' + c.id, textContent: 'Edad' },
            crea('input', {
              id: 'e' + c.id,
              type: 'number',
              min: 18,
              max: 99,
              value: c.edad || 18,
              inputMode: 'numeric',
              onchange() {
                c.edad = Math.max(18, Math.min(99, Math.round(+this.value) || 18));
                this.value = c.edad;
                dibujaPrevias();
                guarda();
              }
            })
          )
        );
      if (estado.opc.talentos) caja.append(bt);
      caja.append(bp, ba);
      mini(cv, c, i);
      return caja;
    })
  );
  dibujaPrevias();
  cuenta();
  guarda();
}
const faltan = () => [
  estado.opc.talentos ? estado.cast.filter(c => !tieneTal(c)).length : 0,
  estado.cast.filter(c => !Contenido.caracteres[c.pers]).length
];
function cuenta() {
  const n = estado.cast.length,
    sin = estado.cast.some(c => !c.nombre.trim()),
    [ft, fp] = faltan();
  $('avisoEj').hidden = !estado.ej;
  $('bIni').disabled = n < 6 || sin || ft + fp > 0;
  $('bAzar').hidden = !(ft + fp) || !n;
  $('cuenta').textContent =
    n < 6
      ? `Hay ${n} ${n === 1 ? 'persona' : 'personas'}. Hacen falta 6 como mínimo.`
      : sin
        ? 'Hay alguien sin nombre.'
        : ft + fp
          ? 'Falta por elegir: ' +
            [ft && `${ft} ${ft > 1 ? 'talentos' : 'talento'}`, fp && `${fp} ${fp > 1 ? 'caracteres' : 'carácter'}`]
              .filter(Boolean)
              .join(' y ') +
            '.'
          : `${n} personas en clase, todo listo.`;
  const v = estado.opc.cerebro;
  $('oCer').replaceChildren(
    crea('option', { value: 'azar', textContent: 'Alguien de la clase, al azar' }),
    crea('option', { value: 'no', textContent: 'Nadie: sin cerebro' }),
    ...estado.cast.map(c => crea('option', { value: 'p' + c.id, textContent: c.nombre || 'Sin nombre' }))
  );
  $('oCer').value = v;
  if ($('oCer').selectedIndex < 0) $('oCer').value = estado.opc.cerebro = 'azar';
  const pr = estado.opc.prota;
  $('oPro').replaceChildren(
    crea('option', { value: 'azar', textContent: 'Alguien de la clase, al azar' }),
    ...estado.cast.map(c => crea('option', { value: 'p' + c.id, textContent: c.nombre || 'Sin nombre' }))
  );
  $('oPro').value = pr;
  if ($('oPro').selectedIndex < 0) $('oPro').value = estado.opc.prota = 'azar';
}
const rellena = n => {
  const u = new Set(estado.cast.map(c => c.nombre)),
    t = new Set(estado.cast.map(c => c.talento));
  for (const [a, g, tl, pe] of Contenido.nombres) {
    if (estado.cast.length >= n) break;
    if (!u.has(a)) estado.cast.push(persona(a, g, null, t.has(tl) ? '' : tl, pe));
  }
};
$('bAzar').onclick = () => {
  const us = new Set(estado.cast.map(c => c.talento)),
    l = Object.keys(Contenido.talentos)
      .filter(k => !us.has(k))
      .sort(() => Math.random() - 0.5),
    p = Object.keys(Contenido.caracteres);
  for (const c of estado.cast) {
    if (!tieneTal(c)) c.talento = l.pop();
    if (!Contenido.caracteres[c.pers]) c.pers = p[Math.floor(Math.random() * p.length)];
  }
  dibujaReparto();
};
