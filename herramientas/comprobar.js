// Comprueba el contenido y juega partidas de prueba: node herramientas/comprobar.js [partidas]
const fs = require('fs'),
  ruta = require('path');
const { Contenido: C, partida, raiz } = require('./cargar.js');
const fallos = [];
const falla = t => fallos.length < 40 && fallos.push(t);

// --- Que no falte nada en lo que más se edita
const esLista = (donde, o, campo, min) => {
  if (!Array.isArray(o[campo]) || o[campo].length < min) falla(`${donde}: «${campo}» necesita al menos ${min} textos`);
};
const tiene = (donde, o, ...campos) =>
  campos.forEach(k => (o[k] === undefined || o[k] === '') && falla(`${donde}: falta «${k}»`));
const iconos = new Set(
  [...fs.readFileSync(ruta.join(raiz, 'visual/iconos.js'), 'utf8').matchAll(/^  (\w+): '/gm)].map(m => m[1])
);
for (const [k, c] of Object.entries(C.caracteres)) {
  tiene('Carácter ' + k, c, 'nombre', 'descripcion', 'amistad', 'peligro');
  for (const f of ['niega', 'acusa', 'defiende', 'derrumbe', 'anteMuerte', 'vidaDiaria', 'nota'])
    esLista('Carácter ' + k, c, f, 2);
}
for (const [k, t] of Object.entries(C.talentos)) {
  tiene('Talento ' + k, t, 'nombre', 'tipo', 'grupo', 'descripcion', 'objeto', 'caso', 'castigo', 'escena');
  if (!C.tiposTalento[t.tipo]) falla(`Talento ${k}: el tipo «${t.tipo}» no existe`);
  if (!iconos.has(k)) falla(`Talento ${k}: falta su icono en visual/iconos.js`);
}
for (const [k, a] of Object.entries(C.aptitudes)) {
  tiene('Aptitud ' + k, a, 'nombre', 'descripcion', 'efectos', 'vida');
  if (a.opuesta && C.aptitudes[a.opuesta]?.opuesta !== k) falla(`Aptitud ${k}: su opuesta «${a.opuesta}» no le corresponde`);
}
C.motivos.forEach(m => tiene('Motivo ' + m.id, m, 'id', 'titulo', 'texto'));
C.metodos.forEach(m => tiene('Asesinato «' + m.arma + '»', m, 'causa', 'arma', 'como', 'caso'));
C.arcos.forEach(a => {
  tiene('Historia «' + a.nombre + '»', a, 'pasos', 'fondo', 'siMuere', 'motivo');
  (a.caracteres || []).forEach(k => C.caracteres[k] || falla(`Historia «${a.nombre}»: el carácter «${k}» no existe`));
});
C.girosCaracter.forEach(g =>
  [...g[0], g[1]].forEach(k => C.caracteres[k] || falla(`Giro «${g[2]}»: el carácter «${k}» no existe`))
);
C.girosCaracter.forEach(
  g => C.caracteres[g[1]]?.alCambiar || falla(`Carácter ${g[1]}: falta «alCambiar», porque hay un giro que lleva a él`)
);

for (const [k, d] of Object.entries(C.decisiones)) {
  tiene('Decisión ' + k, d, 'titulo', 'pregunta', 'opciones');
  if (d.opciones?.length !== 2) falla(`Decisión ${k}: necesita dos opciones`);
}
for (const [k, m] of Object.entries(C.mapas)) {
  tiene('Mapa ' + k, m, 'nombre', 'lugar', 'g', 'descripcion', 'empieza', 'historias', 'zonas', 'peligro', 'salida');
  if (m.zonas.length < 8) falla(`Mapa ${k}: necesita al menos 8 zonas`);
  m.historias.forEach(h => C.tramas.some(t => t.id === h) || falla(`Mapa ${k}: la historia «${h}» no existe`));
  m.zonas.forEach((z, i) =>
    m.zonas.forEach(
      (y, j) =>
        j > i &&
        z.x < y.x + y.w &&
        y.x < z.x + z.w &&
        z.y < y.y + y.h &&
        y.y < z.y + z.h &&
        falla(`Mapa ${k}: ${z.n} y ${y.n} se pisan en el plano`)
    )
  );
}
for (const [k, x] of Object.entries(C.senales)) tiene('Señal ' + k, x, 'porque', 've', 'dice', 'confiesa');
C.pistasFalsas.forEach(x => x.length === 4 || falla(`Pista falsa «${x[0]}»: falta la respuesta`));

// --- Partidas completas: sin errores, sin huecos por rellenar y siempre con un único culpable posible
const total = +process.argv[2] || 1000,
  tal = Object.keys(C.talentos),
  car = Object.keys(C.caracteres),
  gui = Object.keys(C.guiones),
  dir = ['azar', ...Object.keys(C.directores)];
const cuenta = {},
  decisiones = {},
  apt = {};
let casos = 0,
  resueltos = 0;
for (let s = 1; s <= total && fallos.length < 40; s++) {
  const n = 6 + (s % 19);
  const cfg = {
    seed: s * 7919,
    reparto: Array.from({ length: n }, (_, i) => ({
      nombre: C.nombres[i][0],
      g: C.nombres[i][1],
      talento: tal[(s * 5 + i * 7) % tal.length],
      pers: car[(s + i * 3) % car.length],
      foto: i % 2 ? 'x' : '',
      edad: s % 3 ? 18 + ((i * 3) % 4) : 18 + ((i * 7) % 40),
      apt: []
    })),
    talentos: s % 5 > 0,
    cerebro: s % 6 ? 'azar' : 'no',
    topo: true,
    giros: s % 4 > 0,
    romance: ['basto', 'suave', 'no'][s % 3],
    previasAzar: true,
    previas: s % 2 ? [{ a: 0, b: 1, t: s % C.previas.length }] : [],
    duracion: ['corta', 'clasica', 'larga'][s % 3],
    clase: ['facil', 'tensa', 'caos'][s % 3],
    fallo: s % 5 === 1 ? 'muere' : 'sigue',
    guion: gui[s % gui.length],
    director: dir[s % dir.length],
    mapa: ['azar', ...Object.keys(C.mapas)][s % 7],
    edades: s % 4 > 0,
    ritmo: s % 2 ? 'grano' : 'completo',
    papel: s % 7 < 2 ? 'mira' : 'decide',
    prota: s % 3 ? 'azar' : '0'
  };
  try {
    let pistas = [];
    const g = partida(cfg);
    let resp;
    for (let x = g.next(); !x.done; x = g.next(resp)) {
      const e = x.value;
      // responde de todas las formas: bien con y sin motivo, mal y «que decida la clase»
      resp = e.t === 'decide' ? s % 2 : e.t === 'acusa' ? [null, e.sol, [e.sol, s % 4], e.cand[0]][(s + casos) % 4] : undefined;
      if (e.t === 'decide') decisiones[e.title] = (decisiones[e.title] || 0) + 1;
      if (e.t === 'acusa' && e.caso && e.porques && new Set(e.porques).size !== 4) falla('Los motivos al acusar se repiten');
      const t = JSON.stringify([
        e.title,
        e.text,
        e.lista,
        e.filas,
        e.lineas,
        e.items,
        e.ops,
        e.filasP,
        e.rows,
        e.cifra,
        e.res && [e.res.verdad, e.res.hist, e.res.otras]
      ]);
      const m = t.match(/undefined|NaN|\{[^}"]{0,20}[|:A-Za-z]|\sde el |\sa el /);
      if (m) falla(`Texto raro («${m[0]}») en «${e.title}»: ${e.text.slice(0, 140)}`);
      if (/^Capítulo \d/.test(e.title)) pistas = [];
      if (e.pista) pistas.push(e);
      const en = e.en;
      if (en) cuenta[en] = (cuenta[en] || 0) + 1;
      if (e.kind === 'aptitud') apt[e.title] = (apt[e.title] || 0) + 1;
      if (e.t === 'acusa' && e.caso) {
        casos++;
        const quedan = e.cand.filter(i => !pistas.some(p => p.elim.includes(i)));
        if (quedan.length !== 1) falla(`Partida ${s}: las pistas dejan ${quedan.length} culpables posibles`);
      }
      if (e.res) resueltos += e.res.casos.filter(k => k.bien).length;
    }
  } catch (z) {
    falla(`Partida ${s}: ${z.stack.split('\n').slice(0, 2).join(' ')}`);
  }
}
console.log(
  `${Object.keys(C.caracteres).length} caracteres, ${tal.length} talentos, ${Object.keys(C.aptitudes).length} aptitudes, ${C.motivos.length} motivos, ${C.metodos.length} asesinatos.`
);
console.log(`${total} partidas, ${casos} juicios, ${resueltos} resueltos.`);
if (process.argv[3]) console.log(cuenta, apt, decisiones);
if (fallos.length) {
  console.log('\nHay cosas que arreglar:\n- ' + fallos.join('\n- '));
  process.exit(1);
}
console.log('Todo correcto.');
