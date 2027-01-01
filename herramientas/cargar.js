// Carga contenido y motor en Node, en el mismo orden que index.html
const fs = require('fs'),
  ruta = require('path'),
  raiz = ruta.join(__dirname, '..');
const orden = [...fs.readFileSync(ruta.join(raiz, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
const codigo = orden
  .filter(f => /^(contenido|motor)\//.test(f))
  .map(f => fs.readFileSync(ruta.join(raiz, f), 'utf8'))
  .join('\n');
module.exports = new Function(codigo + '\nreturn { Contenido, RASGOS, LAZO, partida, azar, reparto, rolDe, forma };')();
module.exports.orden = orden;
module.exports.raiz = raiz;
globalThis.Contenido = module.exports.Contenido;
