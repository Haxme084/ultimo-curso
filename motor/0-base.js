// Base del motor. La partida es una secuencia de láminas: misma semilla y mismas respuestas dan la misma partida.
// Cada archivo de esta carpeta añade una parte con Motor.parte(J => { ... }).
// J guarda todo lo compartido en una partida (J.clase, J.capitulo, J.azar...) y «hoy», lo del capítulo en curso (hoy.culpable, hoy.victima...).
const Motor = {
  partes: [],
  parte(f) {
    this.partes.push(f);
  }
};

function azar(seed) {
  let a = seed >>> 0;
  const r = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.int = n => Math.floor(r() * n);
  r.de = l => l[r.int(l.length)];
  r.si = p => r() < p;
  r.mez = l => {
    l = [...l];
    for (let i = l.length - 1; i > 0; i--) {
      const j = r.int(i + 1);
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  };
  r.peso = (l, f) => {
    const w = l.map(x => Math.max(0.001, f(x)));
    let t = r() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < l.length; i++) if ((t -= w[i]) <= 0) return l[i];
    return l[l.length - 1];
  };
  return r;
}
const huella = s => {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0;
  return h;
};
const forma = (s, g) => s.replace(/\{([^{}|:]*)\|([^{}|]*)\|([^{}|]*)\}/g, (z, o, a, e) => (g === 'a' ? a : g === 'e' ? e : o));
const rolDe = c =>
  c.tal
    ? forma(Contenido.talentos[c.tal].nombre, c.g) + ' Definitiv' + (c.g === 'a' ? 'a' : c.g === 'e' ? 'e' : 'o')
    : c.libre
      ? c.libre
      : '';
const baja1 = s => s[0].toLowerCase() + s.slice(1),
  alta1 = s => s[0].toUpperCase() + s.slice(1);
const CAP_T = [
  'Se abre el telón',
  'Confianza de segunda mano',
  'Doble o nada',
  'La mentira más larga',
  'Cuando deje de sonar',
  'Nadie se despide',
  'Los que quedan'
];
const LAZO = v =>
  v >= 6
    ? 'Uña y carne'
    : v >= 3
      ? 'Buenas migas'
      : v >= 1
        ? 'Se caen bien'
        : v > -1
          ? 'Ni fu ni fa'
          : v > -3
            ? 'Hay roce'
            : v > -6
              ? 'Se llevan a matar'
              : 'Guerra abierta';
const pila = c => c.name.split(' ')[0],
  letras = s =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase();

// Dos aptitudes por persona: las elegidas y, si faltan, al azar. Nunca dos opuestas ni nada que ver con el talento.
function reparteAptitudes(elegidas, r) {
  const A = Contenido.aptitudes,
    l = (elegidas || []).filter(k => A[k]).slice(0, 2);
  for (const k of r.mez(Object.keys(A))) if (l.length < 2 && !l.includes(k) && !l.some(z => A[z].opuesta === k)) l.push(k);
  return l;
}
// Efecto de las aptitudes de una persona: multiplica lo que multiplica y suma lo que suma
const SUMAN = { mentir: 1, amistad: 1, calma: 1 };
const efecto = (c, cual) =>
  c.apt.reduce(
    (t, k) => {
      const e = Contenido.aptitudes[k].efectos[cual];
      return e === undefined ? t : SUMAN[cual] ? t + e : t * e;
    },
    SUMAN[cual] ? 0 : 1
  );
function reparto(cfg, r) {
  const usa = r.mez(Object.keys(RASGOS)).slice(0, 5);
  const P = cfg.reparto.map((c, i) => {
    const t = cfg.talentos ? c.talento : '',
      T = t && Contenido.talentos[t],
      o = {
        id: i,
        num: i + 1,
        foto: !!c.foto,
        edad: Math.max(18, Math.min(99, Math.round(+c.edad) || 18)),
        name: c.nombre,
        g: c.g,
        tal: T ? t : '',
        libre: cfg.talentos && !T && c.libre ? c.libre.n : '',
        cat: T ? T.tipo : cfg.talentos && c.libre ? c.libre.cat : '',
        pers: Contenido.caracteres[c.pers] ? c.pers : 'optimista',
        marcas: []
      };
    for (const k of usa) o[k] = r.de(RASGOS[k].v);
    o.apt = reparteAptitudes(c.apt, r);
    return o;
  });
  P.usa = usa;
  return P;
}

function* partida(cfg) {
  const J = { cfg };
  for (const monta of Motor.partes) monta(J);
  yield* J.prologo();
  while (J.sigueElCurso()) {
    const hoy = {};
    yield* J.abreCapitulo(hoy);
    yield* J.anunciaMotivo(hoy);
    yield* J.planeaCrimen(hoy);
    yield* J.senales(hoy);
    yield* J.hallazgo(hoy);
    yield* J.investiga(hoy);
    yield* J.debate(hoy);
    yield* J.votacion(hoy);
    if (yield* J.sentencia(hoy)) return; // true: la partida ha terminado en este juicio
  }
  yield* J.final();
}
