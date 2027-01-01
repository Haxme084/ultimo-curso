// La partida en pantalla: avanzar, animar, acusar y sonidos.
// ---------- Partida
// Láminas que esperan una respuesta tuya
const pregunta = e => e.t === 'acusa' || e.t === 'decide';
function nueva() {
  const o = estado.opc,
    ip = estado.cast.findIndex(c => 'p' + c.id === o.prota),
    ix = estado.cast.findIndex(c => 'p' + c.id === o.cerebro);
  const ixd = id => estado.cast.findIndex(c => c.id === id);
  estado.run = {
    v: 7,
    cfg: {
      ...o,
      vistas: estado.vistas.slice(-3000),
      cerebro: ix >= 0 ? String(ix) : o.cerebro,
      prota: ip >= 0 ? String(ip) : 'azar',
      seed: alea(),
      previas: estado.previas.filter(x => x.a !== x.b).map(x => ({ a: ixd(x.a), b: ixd(x.b), t: x.t })),
      reparto: estado.cast.map(c => ({
        nombre: c.nombre.trim(),
        g: c.g,
        talento: c.talento,
        libre: c.libre,
        pers: c.pers,
        apt: c.apt || [],
        edad: c.edad || 18,
        foto: c.foto
      }))
    },
    resp: [],
    i: 0,
    tach: {}
  };
  abre();
}
function pideLamina() {
  // siguiente evento, o false si falta tu respuesta
  if (terminada) return false;
  const u = laminas[laminas.length - 1];
  let a;
  if (u && pregunta(u)) {
    const k = laminas.filter(pregunta).length - 1;
    if (estado.run.resp.length <= k) return false;
    a = estado.run.resp[k];
  }
  const x = generador.next(a);
  if (x.done) {
    terminada = true;
    return false;
  }
  laminas.push(x.value);
  return true;
}
async function abre() {
  const R = estado.run;
  $('setup').hidden = true;
  $('juego').hidden = false;
  document.body.classList.add('jg');
  scrollTo(0, 0);
  for (const k in fotos) delete fotos[k];
  await Promise.all([
    Lamina.fuentes(),
    ...R.cfg.reparto.map(async (c, i) => {
      if (c.foto)
        try {
          fotos[i] = await carga(c.foto);
        } catch (e) {}
    })
  ]);
  clase = reparto(R.cfg, azar(R.cfg.seed));
  Lamina.pon(clase, fotos);
  caras = clase.map((p, i) => {
    const c = crea('canvas', { width: 96, height: 96 });
    Lamina.retrato(c.getContext('2d'), i, 3, 3, 88, 88, { luz: 0 });
    return c.toDataURL('image/png');
  });
  $('rQ').replaceChildren(
    crea('option', { value: '', textContent: 'Toda la clase' }),
    ...clase.map(p => crea('option', { value: p.id, textContent: p.name }))
  );
  dibujaLuces();
  generador = partida(R.cfg);
  laminas = [];
  miniaturas = [];
  terminada = false;
  $('ab').replaceChildren();
  $('juego').hidden = false;
  while (laminas.length <= R.i && pideLamina());
  if (R.i >= laminas.length) R.i = laminas.length - 1;
  R.max = Math.max(R.max || 0, R.i);
  while (laminas.length <= R.max && pideLamina());
  muestra(R.i ? 0 : 1);
}
function sale() {
  autoStop();
  cancelAnimationFrame(aT);
  clearTimeout(alT);
  Efectos.para();
  setTimeout(vivoH);
  $('juego').hidden = true;
  $('setup').hidden = false;
  document.body.classList.remove('jg');
  $('seguir').hidden = !estado.run;
  dibujaReparto();
  scrollTo(0, 0);
}
const limpio = s => (s || '').replace(/\*\*/g, '');
const extra = e =>
  e.rows
    ? ' ' + e.rows.map(([i, t]) => `${clase[i].name}: ${limpio(t)}`.replace(/([^.?!»])$/, '$1.')).join(' ')
    : e.fotos
      ? ` Salen: ${e.fotos.map(i => clase[i].name).join(', ')}.`
      : e.sitios
        ? ` Sentados en círculo, en este orden: ${e.sitios.map(i => clase[i].name).join(', ')}.`
        : e.cifra
          ? ` Pone: ${e.cifra}`
          : e.de !== undefined
            ? ' (Mira la imagen.)'
            : '';
const textoDe = e =>
  (e.ratos
    ? e.ratos.map(r => (r.est ? r.est + '. ' : '') + limpio(r.t)).join(' ')
    : e.hall
      ? e.hall.map(h => `${h[0]}: ${limpio(h[1])}`).join(' ')
      : e.t === 'plano'
        ? limpio(e.text) +
          (e.negra ? ' Sobre el cerebro: ' + e.negra : '') +
          (e.nota ? ` Nota de ${clase[e.nota.id].name}: ${e.nota.t}` : '')
        : e.ops
          ? limpio(e.text) + ' ' + e.ops.join(' / ')
          : e.filasP
            ? limpio(e.text) +
              ': ' +
              e.filasP.map(f => (f.who.length ? f.who.map(i => clase[i].name).join(' y ') + ': ' : '') + limpio(f.t)).join(' ')
            : e.rows || e.fotos || e.sitios || e.cifra
              ? limpio(e.text) + extra(e)
              : e.lineas
                ? e.lineas.map(([i, t]) => `${clase[i].name}: ${limpio(t)}`).join(' ')
                : e.items
                  ? limpio(e.text) + ' ' + e.items.map(([i, t]) => `${clase[i].name}: ${limpio(t)}`).join(' ')
                  : e.a
                    ? `${e.a[0]}: ${e.a[1].map(i => clase[i].name).join(', ')}. ${e.b[0]}: ${e.b[1].map(i => clase[i].name).join(', ')}.`
                    : e.caso?.oculto
                      ? `Sin resolver. Condenaron a ${clase[e.caso.W].name}, que no había sido.`
                      : '') ||
  limpio(e.text) ||
  (e.lista
    ? e.lista.join(' ')
    : e.filas
      ? e.filas.map(f => f.join(': ')).join('. ') + '.'
      : e.votos
        ? e.votos.map(([a, b]) => `${typeof a === 'number' ? clase[a].name : a}: ${b}`).join(', ') + '.'
        : e.caso
          ? `${e.caso.mu.map(d => `Víctima: ${clase[d.id].name}. ${limpio(d.why)}`).join(' ')} Culpable: ${clase[e.caso.K].name}.`
          : e.res
            ? `${e.res.T}. ${e.res.casos.map(k => `${k.nom}: ${clase[k.K].name} mató a ${clase[k.mu[k.mu.length - 1].id].name}.`).join(' ')} ${e.res.verdad}`
            : '');
let caras = [],
  pestana = 'c',
  aCtx = null;
function suena(e) {
  if (!estado.son) return;
  if (
    e.t === 'debate' ||
    e.t === 'pista' ||
    /tablaP|codigo|grupal|recorte|mesa|declara/.test(e.t) ||
    (e.t === 'escena' && e.rel2)
  ) {
    try {
      aCtx ||= new AudioContext();
      aCtx.resume();
      const t = aCtx.currentTime,
        toca = (h, d, tipo, v, a = 0, h2 = h) => {
          const o = aCtx.createOscillator(),
            g = aCtx.createGain();
          o.type = tipo;
          o.frequency.setValueAtTime(h, t + a);
          o.frequency.exponentialRampToValueAtTime(h2, t + a + d);
          g.gain.setValueAtTime(v, t + a);
          g.gain.exponentialRampToValueAtTime(0.0005, t + a + d);
          o.connect(g).connect(aCtx.destination);
          o.start(t + a);
          o.stop(t + a + d);
        };
      if (e.t === 'debate') {
        toca(1400, 0.35, 'sawtooth', 0.07, 0, 160);
        toca(90, 0.4, 'square', 0.08, 0.05, 50);
      } else if (e.t === 'escena')
        e.rel2 > 0
          ? [659, 831, 988].forEach((h, i) => toca(h, 0.5, 'sine', 0.07, i * 0.08))
          : [311, 294].forEach((h, i) => toca(h, 0.4, 'triangle', 0.09, i * 0.12));
      else [880, 1175].forEach((h, i) => toca(h, 0.22, 'triangle', 0.07, i * 0.09));
    } catch (x) {}
    return;
  }
  const f =
    {
      cuerpo: [523, 415, 330],
      muchos: [330, 262, 196],
      luz: [196, 131],
      veredicto: [392, 523],
      ganador: [523, 659, 784],
      castigo: [220, 165]
    }[e.t] || (e.t === 'titulo' ? [440] : null);
  if (!f) return;
  try {
    aCtx ||= new AudioContext();
    aCtx.resume();
    f.forEach((h, i) =>
      [1, 2.76, 5.4].forEach((m, j) => {
        const o = aCtx.createOscillator(),
          g = aCtx.createGain(),
          t = aCtx.currentTime + i * 0.34;
        o.frequency.value = h * m;
        g.gain.setValueAtTime(0.12 / (j + 1), t);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 1.5 / (j + 1));
        o.connect(g).connect(aCtx.destination);
        o.start(t);
        o.stop(t + 1.6);
      })
    );
  } catch (x) {}
}
const vert = () => {
  const f = estado.run?.cfg.formato || 'auto',
    o = estado.opc.formato || f;
  return o === 'v' || (o === 'auto' && innerWidth <= 700);
};
const escP = () =>
  ['resumen', 'curios'].includes(laminas[estado.run.i].t)
    ? 1
    : Math.min(2, Math.max(1, Math.ceil((($('cv').clientWidth || 800) * devicePixelRatio) / 600) / 2));
const calma = matchMedia('(prefers-reduced-motion: reduce)'),
  anima = () => estado.opc.anim !== false && !calma.matches;
let aT = 0;
function dibuja(e, vivo) {
  // entrada animada: se redibuja hasta que todo está en su sitio
  cancelAnimationFrame(aT);
  aT = 0;
  const cv = $('cv'),
    esc = escP();
  Lamina.modo(vert());
  if (!vivo || !anima() || ['resumen', 'curios'].includes(e.t)) {
    Lamina.pinta(cv, e, esc);
    if (vivo) Efectos.va(e);
    else Efectos.para();
    return;
  }
  const ea = Math.min(esc, innerWidth <= 700 ? 1 : 1.25);
  let t0 = 0;
  const paso = t => {
    t0 ||= t;
    Lamina.modo(vert());
    const sigue = Lamina.pinta(cv, e, ea, t - t0) && t - t0 < 3600;
    if (sigue) aT = requestAnimationFrame(paso);
    else {
      aT = 0;
      Lamina.pinta(cv, e, esc);
    }
  };
  Lamina.pinta(cv, e, ea, 0);
  aT = requestAnimationFrame(paso);
  Efectos.va(e);
}
function muestra(sonar) {
  const R = estado.run,
    e = laminas[R.i];
  R.max = Math.max(R.max || 0, R.i);
  $('marco').classList.toggle('v', vert());
  dibuja(e, sonar);
  for (const h of e.sc || []) if (!estado.vistas.includes(h)) estado.vistas.push(h);
  $('cv').setAttribute('aria-label', e.title);
  $('cap').textContent = textoDe(e);
  $('don').textContent =
    (e.cap && !/^(Final|Último)/.test(e.capT)
      ? (innerWidth <= 700 && e.pro !== undefined ? 'Cap. ' : 'Capítulo ') + e.cap
      : e.capT) +
    (e.pro !== undefined
      ? innerWidth <= 700
        ? ` ★ ${clase[e.pro].name.split(' ')[0]}`
        : `. Protagonista: ${clase[e.pro].name}`
      : '');
  const nAc = laminas.slice(0, R.i + 1).filter(pregunta).length - 1,
    espera = pregunta(e) && R.resp.length <= nAc;
  $('bSig').textContent = espera
    ? e.t === 'decide'
      ? 'Que pase lo que sea'
      : 'Que decida la clase'
    : (terminada || (R.i === laminas.length - 1 && e.fin)) && R.i === laminas.length - 1
      ? 'Fin del curso'
      : e.t === 'cuerpo'
        ? 'Investigar'
        : 'Siguiente';
  $('bSig').disabled = !!e.fin;
  $('bAtr').disabled = !R.i;
  $('bOtra').hidden = !e.fin;
  $('bSalto').disabled = espera || !!e.fin;
  if (sonar) suena(e);
  if (espera) {
    autoStop();
    if (e.t === 'acusa') ponTab('c');
  }
  $('ops').hidden = !(espera && e.t === 'decide');
  if (espera && e.t === 'decide')
    $('ops').replaceChildren(...e.ops.map((t, i) => crea('button', { textContent: t, onclick: () => acusa(i) })));
  dibujaLuces(e, sonar);
  dibujaRelaciones();
  dibujaHistoria();
  dibujaCuaderno(e, espera && e.t === 'acusa');
  dibujaAlbum(sonar && anima() ? 1500 : 60);
  guarda();
}
function avanza() {
  const R = estado.run,
    e = laminas[R.i];
  if (pregunta(e)) {
    const k = laminas.slice(0, R.i + 1).filter(pregunta).length - 1;
    if (R.resp.length <= k) R.resp.push(null);
  }
  if (R.i < laminas.length - 1 || pideLamina()) {
    R.i++;
    muestra(1);
    if (innerWidth <= 700 && $('cv').getBoundingClientRect().top < -40) $('barra').scrollIntoView();
    return true;
  }
  muestra();
  return false;
}
function acusa(id) {
  estado.run.resp.push(id);
  $('cv').scrollIntoView({ block: 'nearest' });
  avanza();
}
const CLAVE = [
  'titulo',
  'decide',
  'tarde',
  'muchos',
  'cuerpo',
  'acusa',
  'veredicto',
  'castigo',
  'caso',
  'parte',
  'ganador',
  'orla',
  'resumen'
];
$('bSig').onclick = () => {
  autoStop();
  avanza();
};
$('cv').onclick = () => {
  if (!$('bSig').disabled && !pregunta(laminas[estado.run.i])) {
    autoStop();
    avanza();
  }
};
{
  let x0 = null,
    y0;
  $('cv').addEventListener(
    'touchstart',
    e => {
      x0 = e.touches.length === 1 ? e.touches[0].clientX : null;
      y0 = e.touches[0].clientY;
    },
    { passive: true }
  );
  $('cv').addEventListener('touchend', e => {
    if (x0 === null) return;
    const d = e.changedTouches[0].clientX - x0,
      v = Math.abs(e.changedTouches[0].clientY - y0);
    x0 = null;
    if (Math.abs(d) < 45 || v > 60) return;
    e.preventDefault();
    if (d > 0) $('bAtr').click();
    else if (!$('bSig').disabled && !pregunta(laminas[estado.run.i])) {
      autoStop();
      avanza();
    }
  });
}
$('bAtr').onclick = () => {
  autoStop();
  if (estado.run.i) {
    estado.run.i--;
    muestra();
  }
};
$('bSalto').onclick = () => {
  autoStop();
  const R = estado.run;
  for (let k = 0; k < 90; k++) {
    if (R.i >= laminas.length - 1 && !pideLamina()) break;
    R.i++;
    if (CLAVE.includes(laminas[R.i].t)) break;
  }
  muestra(1);
};
function autoStop() {
  clearTimeout(autoT);
  autoT = 0;
  $('bAuto').classList.remove('on');
  $('bAuto').setAttribute('aria-pressed', 'false');
}
function autoGo() {
  const e = laminas[estado.run.i];
  autoT = setTimeout(
    () => {
      if (!autoT || !avanza()) return autoStop();
      const n = laminas[estado.run.i];
      if (pregunta(n) || n.fin) autoStop();
      else autoGo();
    },
    1900 + textoDe(e).length * 38
  );
}
$('bAuto').onclick = () => {
  if (autoT) return autoStop();
  if (pregunta(laminas[estado.run.i]) || laminas[estado.run.i].fin) return;
  $('bAuto').classList.add('on');
  $('bAuto').setAttribute('aria-pressed', 'true');
  autoGo();
};
$('bSon').onclick = () => {
  estado.son = !estado.son;
  pinSon();
  guarda();
};
const pinSon = () => {
  $('bSon').textContent = 'Sonido: ' + (estado.son ? 'sí' : 'no');
  $('bSon').setAttribute('aria-pressed', estado.son);
};
$('bSalir').onclick = sale;
$('bOtra').onclick = () => {
  estado.run.cfg = { ...estado.run.cfg, vistas: estado.vistas.slice(-3000), seed: alea() };
  estado.run = { v: 7, cfg: estado.run.cfg, resp: [], i: 0, tach: {} };
  abre();
};
$('bIni').onclick = nueva;
$('seguir').onclick = () => estado.run && abre();
addEventListener('keydown', e => {
  if ($('juego').hidden || (/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName) && e.key === ' ')) return;
  if (e.key === 'ArrowRight' && !$('bSig').disabled && !pregunta(laminas[estado.run.i])) {
    autoStop();
    avanza();
  }
  if (e.key === 'ArrowLeft') $('bAtr').click();
});

function dibujaLuces(e, anim) {
  const L = $('luz');
  if (!e) {
    L.replaceChildren(
      ...clase.map(p => {
        const s = crea('span', { title: p.name + (rolDe(p) ? ', ' + rolDe(p) : '') });
        s.innerHTML = svg(Iconos[p.tal || 'inventos']);
        return s;
      })
    );
    return;
  }
  let n = 0;
  clase.forEach((p, i) => {
    const s = L.children[i],
      off = !!e.estado[i];
    s.classList.toggle('ya', !!anim && off && !s.classList.contains('off'));
    s.classList.toggle('off', off);
    s.classList.toggle('pro', e.pro === i);
    if (!off) n++;
  });
  L.setAttribute('aria-label', `${n} de ${clase.length} luces encendidas`);
}
function ponTab(t) {
  pestana = t;
  for (const b of $('tb').children) b.classList.toggle('on', b.dataset.t === t);
  $('tc').hidden = t !== 'c';
  $('tr').hidden = t !== 'r';
  $('th2').hidden = t !== 'h';
}
$('tb').onclick = e => e.target.dataset.t && ponTab(e.target.dataset.t);
$('rQ').onchange = () => dibujaRelaciones();
ponTab('c');
