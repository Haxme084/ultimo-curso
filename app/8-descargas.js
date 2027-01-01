// Guardar imágenes sueltas o en ZIP.
// ---------- Descargas
let descargas = null;
const listo = (async () => {
  try {
    descargas = (await window.claude?.use?.('downloads')) || null;
  } catch (e) {}
})();
const slug = s =>
  s
    .normalize('NFD')
    .replace(/[^\w ]/g, '')
    .trim()
    .toLowerCase()
    .replace(/ +/g, '-')
    .slice(0, 48);
let cvF = null;
const imagenDe = (e, tipo, q, esc) =>
  new Promise(ok => {
    const c = (cvF ||= crea('canvas'));
    Lamina.modo(vert());
    Lamina.pinta(c, e, e.t === 'resumen' ? Math.min(esc, 1.5) : esc);
    Lamina.fija(laminas[estado.run.i]);
    c.toBlob(ok, tipo, q);
  });
async function descarga(filename, data) {
  if (!window.claude?.use) {
    const a = crea('a', { href: URL.createObjectURL(data), download: filename });
    document.body.append(a);
    a.click();
    a.remove();
    return;
  }
  if (!descargas) await Promise.race([listo, new Promise(r => setTimeout(r, 4000))]);
  if (!descargas) return avisa('Aquí no se puede descargar. Haz clic derecho en la imagen y guárdala.');
  try {
    await descargas.save({ filename, data });
    avisa('Guardado: ' + filename);
  } catch (e) {
    avisa(
      e.code === 'declined'
        ? 'Descarga cancelada.'
        : e.code === 'rate_limited'
          ? 'Ya hay una descarga pendiente. Espera un momento.'
          : 'No se ha podido guardar. Prueba con clic derecho sobre la imagen.'
    );
  }
}
const crcT = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function zip(ar) {
  // sin compresión: los JPG ya lo están
  const out = [],
    cen = [];
  let off = 0;
  for (const [n, b] of ar) {
    const nb = new TextEncoder().encode(n);
    let c = ~0;
    for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8);
    c = ~c >>> 0;
    const h = (sig, ext) => {
      const v = new DataView(new ArrayBuffer(ext ? 46 : 30));
      let o = 0;
      const u4 = x => {
          v.setUint32(o, x, true);
          o += 4;
        },
        u2 = x => {
          v.setUint16(o, x, true);
          o += 2;
        };
      u4(sig);
      if (ext) u2(20);
      u2(20);
      u2(0);
      u2(0);
      u2(0);
      u2(0x5c21);
      u4(c);
      u4(b.length);
      u4(b.length);
      u2(nb.length);
      u2(0);
      if (ext) {
        u2(0);
        u2(0);
        u2(0);
        u4(0);
        u4(off);
      }
      return new Uint8Array(v.buffer);
    };
    cen.push(h(0x02014b50, 1), nb);
    out.push(h(0x04034b50), nb, b);
    off += 30 + nb.length + b.length;
  }
  const cl = cen.reduce((s, x) => s + x.length, 0),
    v = new DataView(new ArrayBuffer(22));
  v.setUint32(0, 0x06054b50, true);
  v.setUint16(8, ar.length, true);
  v.setUint16(10, ar.length, true);
  v.setUint32(12, cl, true);
  v.setUint32(16, off, true);
  return new Blob([...out, ...cen, new Uint8Array(v.buffer)], { type: 'application/zip' });
}
async function bajaZip(l, n) {
  if (ocupado) return;
  ocupado = true;
  autoStop();
  try {
    const ar = [];
    for (const [i, e] of l) {
      avisa(`Preparando ${ar.length + 1} de ${l.length} imágenes`);
      ar.push([
        `${String(i + 1).padStart(3, '0')}-${slug(e.title)}.jpg`,
        new Uint8Array(await (await imagenDe(e, 'image/jpeg', 0.88, innerWidth <= 700 ? 1 : 1.25)).arrayBuffer())
      ]);
      if (ar.length % 8 === 0) await new Promise(r => setTimeout(r));
    }
    await descarga(n, zip(ar));
  } catch (x) {
    avisa('No ha cabido en memoria. Prueba con «Imágenes del capítulo».');
  } finally {
    ocupado = false;
  }
}
$('bImg').onclick = async () => {
  const e = laminas[estado.run.i];
  descarga(`${String(estado.run.i + 1).padStart(3, '0')}-${slug(e.title)}.png`, await imagenDe(e, 'image/png', 1, 1.5));
};
const hasta = () => laminas.map((e, i) => [i, e]).slice(0, estado.run.max + 1);
$('bZc').onclick = () => {
  const c = capDe(laminas[estado.run.i]);
  bajaZip(
    hasta().filter(([, e]) => capDe(e) === c),
    `ultimo-curso-${slug(c)}.zip`
  );
};
$('bZt').onclick = () => bajaZip(hasta(), 'ultimo-curso-partida.zip');
