// Junta todo en un solo archivo para jugar sin carpeta: node herramientas/empaquetar.js
const fs = require('fs'),
  ruta = require('path'),
  raiz = ruta.join(__dirname, '..'),
  lee = f => fs.readFileSync(ruta.join(raiz, f), 'utf8');
let html = lee('index.html');
html = html.replace(/<link rel="stylesheet" href="([^":]+)">/g, (_, f) => `<style>\n${lee(f)}</style>`);
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, f) => `<script>\n${lee(f)}</script>`);
const salida = ruta.join(raiz, 'Ultimo Curso.html');
fs.writeFileSync(salida, html);
console.log('Creado «Ultimo Curso.html»,', Math.round(html.length / 1024), 'KB');
