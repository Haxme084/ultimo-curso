// Relaciones previas, normas del curso y portada.
// ---------- Relaciones de antes
function dibujaPrevias() {
  const h = id => estado.cast.some(c => c.id === id);
  estado.previas = (estado.previas || []).filter(x => h(x.a) && h(x.b));
  const per = (v, fn, l) => {
    const s = crea(
      'select',
      {
        ariaLabel: l,
        onchange() {
          fn(+this.value);
          guarda();
        }
      },
      ...estado.cast.map(c => crea('option', { value: c.id, textContent: c.nombre || 'Sin nombre' }))
    );
    s.value = v;
    return s;
  };
  $('pvs').replaceChildren(
    ...estado.previas.map(x => {
      const t = crea(
        'select',
        {
          ariaLabel: 'Tipo de relación',
          onchange() {
            x.t = +this.value;
            guarda();
          }
        },
        ...Contenido.previas.map((d, i) => crea('option', { value: i, textContent: d.que }))
      );
      t.value = x.t;
      return crea(
        'div',
        { className: 'pv' },
        per(x.a, v => (x.a = v), 'Una persona'),
        t,
        per(x.b, v => (x.b = v), 'Otra persona'),
        crea('button', {
          textContent: '×',
          ariaLabel: 'Quitar relación',
          onclick() {
            estado.previas = estado.previas.filter(z => z !== x);
            dibujaPrevias();
            guarda();
          }
        })
      );
    })
  );
  $('bPre').disabled = estado.cast.length < 2;
}
$('bPre').onclick = () => {
  const n = (estado.previas.length * 2) % Math.max(1, estado.cast.length - 1);
  estado.previas.push({ a: estado.cast[n].id, b: estado.cast[n + 1].id, t: 0 });
  dibujaPrevias();
  guarda();
};
$('bFotos').onclick = () => $('fMul').click();
$('fMul').onchange = async e => {
  const l = [...e.target.files];
  e.target.value = '';
  await subir(l);
};
$('fUna').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (f && cambia)
    try {
      cambia.foto = await leeFoto(f);
      estado.ej = false;
      dibujaReparto();
    } catch (x) {
      avisa('Esa imagen no se ha podido abrir. Prueba en JPG o PNG.');
    }
};
$('zona').ondragover = e => {
  e.preventDefault();
  $('zona').classList.add('sobre');
};
$('zona').ondragleave = () => $('zona').classList.remove('sobre');
$('zona').ondrop = e => {
  e.preventDefault();
  $('zona').classList.remove('sobre');
  subir(e.dataTransfer.files);
};
$('bNombres').onclick = () => {
  $('pegar').hidden = !$('pegar').hidden;
  if (!$('pegar').hidden) $('tNom').focus();
};
$('bPeg').onclick = () => {
  const l = $('tNom')
    .value.split('\n')
    .map(s => s.trim().slice(0, 28))
    .filter(Boolean);
  if (!l.length) return;
  limpiaEj();
  l.slice(0, MAX - estado.cast.length).forEach(n => estado.cast.push(persona(n)));
  $('tNom').value = '';
  $('pegar').hidden = true;
  dibujaReparto();
};
$('bMas').onclick = () => {
  if (estado.cast.length >= MAX) return avisa('El máximo es ' + MAX + ' personas.');
  const p = persona('Persona ' + (estado.cast.length + 1));
  estado.cast.push(p);
  estado.ej = false;
  dibujaReparto();
  $('n' + p.id).select();
};
$('bRell').onclick = () => {
  rellena(16);
  dibujaReparto();
};
$('bVac').onclick = () => {
  estado.cast = [];
  estado.ej = false;
  dibujaReparto();
};
for (const [id, k] of Object.entries(CAMPOS))
  $(id).addEventListener($(id).type === 'checkbox' || $(id).tagName === 'SELECT' ? 'change' : 'input', () => {
    estado.opc[k] = $(id).type === 'checkbox' ? $(id).checked : $(id).value;
    if (k === 'talentos' || k === 'edades') dibujaReparto();
    ayuda();
    guarda();
  });
const ponOpc = () => {
  for (const [id, k] of Object.entries(CAMPOS))
    if ($(id).type === 'checkbox') $(id).checked = estado.opc[k];
    else $(id).value = estado.opc[k];
  ayuda();
};
$('oGui').replaceChildren(...Object.entries(Contenido.guiones).map(([v, t]) => crea('option', { value: v, textContent: t[0] })));
$('oMap').replaceChildren(
  crea('option', { value: 'azar', textContent: 'Sorpresa' }),
  ...Object.entries(Contenido.mapas).map(([v, t]) => crea('option', { value: v, textContent: t.nombre }))
);
$('oDir').replaceChildren(
  crea('option', { value: 'azar', textContent: 'Sorpresa' }),
  ...Object.entries(Contenido.directores).map(([v, t]) => crea('option', { value: v, textContent: t.nombre }))
);
function ayuda() {
  $('oGuiT').textContent = Contenido.guiones[estado.opc.guion]?.[1] || '';
  $('oDirT').textContent = Contenido.directores[estado.opc.director]?.descripcion || 'Cada uno da órdenes a su manera.';
  $('oMapT').textContent =
    Contenido.mapas[estado.opc.mapa]?.descripcion || 'Cada mapa tiene sus zonas, su peligro y su historia.';
  const mira = estado.opc.papel === 'mira';
  $('oRitT').textContent =
    estado.opc.ritmo === 'completo'
      ? 'Más vida diaria, más lutos y más discusiones.'
      : 'Crimen, juicio y las tramas principales.';
  $('oPapT').textContent = mira
    ? 'Otra persona decide y acusa por ti.'
    : 'Una decisión por capítulo y tu acusación en cada juicio.';
  $('lPro').hidden = !mira;
  $('lDec').hidden = mira;
  $('oFalT').textContent =
    estado.opc.fallo === 'muere' ? 'Mueren todos menos la persona culpable.' : 'Paga alguien inocente y quien mató sigue suelto.';
  mascota(0);
}
function mascota(t) {
  const m = $('mascota').getContext('2d'),
    b = anima() ? Math.sin(t / 420) : 0;
  m.setTransform(1, 0, 0, 1, 0, 0);
  m.clearRect(0, 0, 480, 520);
  Lamina.director(estado.opc.director);
  m.translate(240, 470);
  m.rotate(b * 0.05);
  m.scale(1 - b * 0.015, 1 + b * 0.025);
  m.translate(-240, -470);
  Lamina.campano(m, 240, 270, 1.3);
  m.setTransform(1, 0, 0, 1, 0, 0);
}
let hT = 0;
function vivoH() {
  cancelAnimationFrame(hT);
  let u = 0;
  const paso = t => {
    if ($('setup').hidden || !anima()) return;
    if (!document.hidden && t - u > 33 && $('mascota').getBoundingClientRect().bottom > 0) {
      u = t;
      mascota(t);
    }
    hT = requestAnimationFrame(paso);
  };
  hT = requestAnimationFrame(paso);
}
function fondoH() {
  const c = $('fondoH'),
    w = c.clientWidth,
    h = c.clientHeight;
  if (!w) return;
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  Decorado.suelto(x, w, h, 'aula', 'rojo', 0);
  const g = x.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, 'rgba(140,24,8,.94)');
  g.addColorStop(0.55, 'rgba(140,24,8,.6)');
  g.addColorStop(1, 'rgba(140,24,8,.1)');
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
}
