// Álbum de miniaturas.
// ---------- Álbum
const capDe = e => (/^(Prólogo|Final|Último)/.test(e.capT) ? e.capT : 'Capítulo ' + e.cap);
let alT = 0;
function dibujaAlbum(espera = 60) {
  clearTimeout(alT);
  document.querySelectorAll('#ab .on').forEach(b => b.classList.remove('on'));
  miniaturas[estado.run.i]?.classList.add('on');
  const cv = crea('canvas'),
    paso = () => {
      const t0 = performance.now();
      if (!estado.run) return;
      for (let i = 0; i <= estado.run.max && i < laminas.length; i++) {
        if (miniaturas[i]) continue;
        const e = laminas[i],
          c = capDe(e);
        let g = [...$('ab').children].find(s => s.dataset.c === c);
        if (!g) {
          g = crea('section', {}, crea('h3', { textContent: c }), crea('div', { className: 'th' }));
          g.dataset.c = c;
          $('ab').append(g);
        }
        Lamina.modo(vert());
        Lamina.pinta(cv, e, 0.25);
        const b = crea(
          'button',
          {
            title: e.title,
            ariaLabel: 'Ver: ' + e.title,
            onclick() {
              autoStop();
              estado.run.i = i;
              muestra();
              $('cv').scrollIntoView({ block: 'center' });
            }
          },
          crea('img', { src: cv.toDataURL('image/jpeg', 0.7), alt: '' })
        );
        miniaturas[i] = b;
        g.lastChild.append(b);
        if (i === estado.run.i) b.classList.add('on');
        if (performance.now() - t0 > 20) {
          Lamina.fija(laminas[estado.run.i]);
          alT = setTimeout(paso, 30);
          return;
        }
      }
      Lamina.fija(laminas[estado.run.i]);
    };
  alT = setTimeout(paso, espera);
}
