// Estado de la página, opciones por defecto y guardado en el navegador.
const $ = i => document.getElementById(i),
  alea = () => crypto.getRandomValues(new Uint32Array(1))[0];
const crea = (t, p = {}, ...h) => {
  const e = Object.assign(document.createElement(t), p);
  e.append(...h);
  return e;
};
const MAX = 24,
  OPCIONES = {
    nombre: '',
    mapa: 'azar',
    edades: true,
    cerebro: 'azar',
    ritmo: 'grano',
    papel: 'decide',
    prota: 'azar',
    duracion: 'clasica',
    clase: 'facil',
    talentos: true,
    decide: false,
    topo: true,
    giros: true,
    romance: 'basto',
    previasAzar: true,
    eventos: '',
    guion: 'azar',
    director: 'azar',
    fallo: 'sigue',
    formato: 'auto',
    anim: true
  };
const CAMPOS = {
  oNom: 'nombre',
  oMap: 'mapa',
  oEda: 'edades',
  oCer: 'cerebro',
  oRit: 'ritmo',
  oPap: 'papel',
  oPro: 'prota',
  oDur: 'duracion',
  oCla: 'clase',
  oTal: 'talentos',
  oDec: 'decide',
  oTop: 'topo',
  oGir: 'giros',
  oRom: 'romance',
  oGui: 'guion',
  oDir: 'director',
  oFal: 'fallo',
  oFor: 'formato',
  oPre: 'previasAzar',
  oAni: 'anim',
  oEve: 'eventos'
};
let estado = { cast: [], previas: [], vistas: [], opc: { ...OPCIONES }, ej: true, run: null, son: true },
  siguienteId = 1;
let generador,
  laminas = [],
  clase = [],
  terminada = false,
  miniaturas = [],
  sinUso,
  autoT = 0,
  ocupado = false;
const fotos = {}; // imágenes por id de reparto

// ---------- Guardado local (IndexedDB)
const baseDatos = new Promise(ok => {
  try {
    const r = indexedDB.open('ultimo-curso', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => ok(r.result);
    r.onerror = r.onblocked = () => ok(null);
  } catch (e) {
    ok(null);
  }
});
let gT = 0;
const guarda = () => {
  clearTimeout(gT);
  gT = setTimeout(async () => {
    const d = await baseDatos;
    try {
      d?.transaction('kv', 'readwrite').objectStore('kv').put(estado, 'estado');
    } catch (e) {}
  }, 250);
};
const leeGuardado = async () => {
  const d = await baseDatos;
  if (!d) return null;
  return new Promise(ok => {
    try {
      const r = d.transaction('kv').objectStore('kv').get('estado');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => ok(null);
    } catch (e) {
      ok(null);
    }
  });
};
let avT = 0;
const avisa = t => {
  $('av').textContent = t;
  $('av').hidden = false;
  clearTimeout(avT);
  avT = setTimeout(() => ($('av').hidden = true), 3800);
};

// ---------- Reparto
const svg = d => `<svg viewBox="0 0 512 512" aria-hidden="true"><path d="${d}"/></svg>`,
  mayuscula = t => t[0].toUpperCase() + t.slice(1);
