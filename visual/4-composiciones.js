// Composiciones: escenas de una o varias personas, mapa de relaciones, diálogos y resumen final.
{
  Object.assign(Lamina, {
    unaPersona: lado,
    variasPersonas: fila,
    rejilla,
    mapaRelaciones: red,
    leyenda,
    resumen,
    dialogo,
    cadenaMuertes: cadena,
    casoSinResolver: abierto,
    curios
  });

  function lado(c, e, o = {}) {
    // una figura y texto: tres composiciones
    const id = e.who[0],
      dir = e.campano || id === undefined,
      v = Lamina.huellaTexto(e.title + e.text) % 3,
      bg = e.ph === 'papel' ? '#fffaf0' : Lamina.color.papel,
      som = e.ph === 'negro' || e.duelo ? Lamina.color.rojo : Lamina.color.tinta;
    let x = 555,
      w = 594;
    if (v === 1) {
      x = 56;
      if (dir) Lamina.campano(c, 920, 430, 1.5, e.ph === 'negro');
      else Lamina.polaroid(c, id, 720, 110, 420, 0.05, { gris: o.gris });
    } else if (dir) Lamina.campano(c, 285, 420, 1.45, e.ph === 'negro');
    else if (v === 2)
      Lamina.vineta(
        c,
        id,
        [
          [-20, -20],
          [540, -20],
          [420, 820],
          [-20, 820]
        ],
        { gris: o.gris }
      );
    else {
      Lamina.retrato(c, id, 60, 70, 430, 610, { gris: o.gris, cruz: o.cruz, oscuro: e.ph === 'negro' });
    }
    if (!dir && v !== 1) {
      Lamina.anima(c, 'caja', 20, 612, 490, 94, () =>
        Lamina.poligono(
          c,
          v === 2
            ? [
                [0, 628],
                [452, 612],
                [438, 690],
                [0, 706]
              ]
            : [
                [40, 628],
                [510, 612],
                [500, 690],
                [30, 706]
              ],
          Lamina.color.tinta
        )
      );
      Lamina.nombre(c, id, v === 2 ? 220 : 270, 672, 400, Lamina.color.laton);
    }
    const t = Lamina.titulo(c, e.title, x, 135, w - 4, 54, Lamina.colorTitulo(e)),
      y = 135 + t.h - t.s * 0.3,
      hh = Math.min(690 - y, 130 + Lamina.cortaLineas(c, e.text, 44, w - 74).length * 58);
    Lamina.caja(c, x - 5, y, w, hh, bg, som);
    if (!dir || e.ph === 'rojo')
      Lamina.anima(c, 'caja', x, y, 1, 1, () =>
        Lamina.poligono(
          c,
          v === 1
            ? [
                [x + w - 20, y + hh * 0.4],
                [x + w + 46, y + hh * 0.5],
                [x + w - 20, y + hh * 0.62]
              ]
            : [
                [x, y + hh * 0.4],
                [x - 54, y + hh * 0.5],
                [x, y + hh * 0.62]
              ],
          bg
        )
      );
    Lamina.parrafo(c, e.text, x + 35, y + 16, w - 74, hh - 34, { neg: Lamina.color.rojo2 });
  }
  function fila(c, e) {
    // dos o tres personas: cuatro composiciones
    const n = e.who.length,
      v = n === 2 ? Lamina.huellaTexto(e.title + e.text) % 4 : 0,
      bg = e.ph === 'papel' ? '#fffaf0' : Lamina.color.papel,
      som = e.ph === 'negro' || e.duelo ? Lamina.color.rojo : Lamina.color.tinta,
      [a, b] = e.who;
    if (v === 1) {
      // polaroids
      Lamina.polaroid(c, b, 265, 250, 330, 0.09, Lamina.aspecto(e, b));
      Lamina.polaroid(c, a, 50, 90, 330, -0.07, Lamina.aspecto(e, a));
      if (e.rel2) Lamina.signoRelacion(c, 160, 600, e.rel2, 56);
      const t = Lamina.titulo(c, e.title, 660, 130, 490, 52, Lamina.colorTitulo(e)),
        y = 130 + t.h - t.s * 0.3;
      Lamina.caja(c, 655, y, 494, 690 - y, bg, som);
      Lamina.parrafo(c, e.text, 690, y + 16, 426, 650 - y, { neg: Lamina.color.rojo2, max: 42 });
      return;
    }
    if (v === 2) {
      // viñetas a sangre
      Lamina.vineta(
        c,
        a,
        [
          [-20, -20],
          [660, -20],
          [540, 500],
          [-20, 540]
        ],
        Lamina.aspecto(e, a)
      );
      Lamina.vineta(
        c,
        b,
        [
          [690, -20],
          [1220, -20],
          [1220, 450],
          [570, 498]
        ],
        Lamina.aspecto(e, b)
      );
      if (e.rel2) Lamina.signoRelacion(c, 612, 250, e.rel2, 56);
      Lamina.nombre(c, a, 210, 470, 360, Lamina.color.laton);
      Lamina.nombre(c, b, 920, 420, 400, Lamina.color.laton);
      Lamina.etiqueta(c, e.title, 40, 26, 34, e.ph);
      Lamina.caja(c, 56, 530, 1080, 206, bg, som);
      Lamina.parrafo(c, e.text, 96, 542, 1000, 178, { neg: Lamina.color.rojo2, max: 42 });
      return;
    }
    if (v === 3) {
      // medallones
      const t = Lamina.titulo(c, e.title, 600, 96, 1060, 56, Lamina.colorTitulo(e), { al: 'center' }),
        y = 96 + t.h - t.s * 0.3;
      Lamina.caja(c, 120, y, 960, 400 - y, bg, som);
      Lamina.anima(c, 'caja', 240, 380, 1, 1, () => {
        Lamina.poligono(
          c,
          [
            [250, 388],
            [330, 388],
            [250, 440]
          ],
          bg
        );
        Lamina.poligono(
          c,
          [
            [950, 388],
            [870, 388],
            [950, 440]
          ],
          bg
        );
      });
      Lamina.parrafo(c, e.text, 160, y + 12, 880, 372 - y, { neg: Lamina.color.rojo2, max: 42 });
      Lamina.medallon(c, a, 250, 560, 122, Lamina.aspecto(e, a));
      Lamina.medallon(c, b, 950, 560, 122, Lamina.aspecto(e, b));
      Lamina.nombre(c, a, 250, 728, 330, Lamina.color.papel);
      Lamina.nombre(c, b, 950, 728, 330, Lamina.color.papel);
      if (e.rel2) Lamina.signoRelacion(c, 600, 575, e.rel2, 70);
      return;
    }
    const w = n === 2 ? 400 : 330,
      g = 34,
      tot = n * w + (n - 1) * g;
    let x = (Lamina.ancho0 - tot) / 2;
    e.who.forEach((id, i) => {
      Lamina.retrato(c, id, x, 96 + (n === 3 ? (i % 2) * 18 : 0), w, 370, { ...Lamina.aspecto(e, id), oscuro: e.ph === 'negro' });
      Lamina.anima(c, 'caja', x, 424, w, 56, () =>
        Lamina.poligono(
          c,
          [
            [x + 10, 430],
            [x + w - 10, 424],
            [x + w - 20, 474],
            [x, 480]
          ],
          Lamina.color.tinta
        )
      );
      Lamina.nombre(c, id, x + w / 2 - 5, 463, w - 50, Lamina.color.laton);
      x += w + g;
    });
    if (e.rel2 && n === 2) Lamina.signoRelacion(c, 600, 260, e.rel2, 52);
    Lamina.etiqueta(c, e.title, 56, 24, 34, e.ph);
    Lamina.caja(c, 56, 512, 1080, 222, bg, som);
    Lamina.parrafo(c, e.text, 96, 526, 1000, 192, { neg: Lamina.color.rojo2, max: 42 });
  }
  function rejilla(c, ids, x, y, w, h, fn) {
    const n = ids.length;
    let col = 1,
      best = 0;
    for (let k = 1; k <= n; k++) {
      const r = Math.ceil(n / k),
        s = Math.min(w / k, (h / r) * 0.78);
      if (s > best) {
        best = s;
        col = k;
      }
    }
    const r = Math.ceil(n / col);
    let ch = h / r;
    const cw = Math.min(w / col, ch * 0.95);
    if (ch > cw * 1.4) {
      y += ((ch - cw * 1.4) * r) / 2;
      ch = cw * 1.4;
    }
    ids.forEach((id, i) => {
      const f = Math.floor(i / col),
        en = f === r - 1 ? n - f * col : col,
        x0 = x + (w - en * cw) / 2;
      fn(id, x0 + (i % col) * cw, y + f * ch, cw, ch);
    });
  }

  // Hora, lugar y arma en una sola frase
  Lamina.parteForense = f => {
    const [l, h, c, a] = f.map(x => x[1]),
      may = t => t[0].toUpperCase() + t.slice(1);
    return `**${h}**. ${may(l)}. ${may(c)}. Arma: **${a}**.`;
  };
  // Para que la red se lea: las parejas, lo que viene de antes y los dos lazos más fuertes de cada persona
  Lamina.lazosFuertes = e => {
    const l = Object.entries(e.rel)
        .map(([k, o]) => [k, o, ...k.split('-').map(Number)])
        .filter(x => !e.estado[x[2]] && !e.estado[x[3]])
        .sort((a, b) => Math.abs(b[1].v) - Math.abs(a[1].v)),
      n = {},
      r = {};
    for (const [k, o, a, b] of l)
      if (o.p || o.a || o.est || (n[a] || 0) < 2 || (n[b] || 0) < 2) {
        r[k] = o;
        n[a] = (n[a] || 0) + 1;
        n[b] = (n[b] || 0) + 1;
      }
    return r;
  };
  // Lo que ha cambiado en el capítulo, junto a la red
  Lamina.novedades = (c, f, x, y, w, h, e) => {
    const k = h / Math.max(f.length, w < 500 ? 3 : 1),
      g = w < 500;
    f.forEach((q, i) => {
      const yy = y + i * k,
        r = g ? 76 : Math.min(k - 12, 78);
      c.fillStyle = q.duda ? 'rgba(255,191,31,.4)' : 'rgba(27,15,18,.08)';
      c.fillRect(x, yy, w, k - 10);
      q.who.forEach((id, j) =>
        Lamina.retrato(c, id, x + 10 + j * r * 0.92, yy + 8, r * 0.84, g ? r : k - 26, { luz: 0, gris: !!e.estado[id] })
      );
      const nm = q.who.map(id => `**${Lamina.clase[id].name}**`).join(' y ');
      if (g)
        Lamina.parrafo(c, `${nm}. ${q.t}`, x + 12, yy + r + 12, w - 24, k - r - 28, {
          max: 25,
          neg: Lamina.color.rojo2,
          arriba: 1
        });
      else
        Lamina.parrafo(c, `${nm}. ${q.t}`, x + 24 + r * 1.84, yy + 2, w - r * 1.84 - 40, k - 14, {
          max: 27,
          neg: Lamina.color.rojo2
        });
    });
  };
  // Un interrogante en un círculo, para lo que falta por saber
  Lamina.signoDuda = (c, x, y, r) => {
    c.fillStyle = Lamina.color.tinta;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.fillStyle = Lamina.color.laton;
    c.font = `${r * 1.25}px ${Lamina.letraTitulo}`;
    c.textAlign = 'center';
    c.fillText('?', x, y + r * 0.45);
    c.textAlign = 'left';
  };
  Lamina.destino = f => {
    const d = f.fin;
    return f.mm
      ? 'Cerebro del juego'
      : f.gana
        ? d
          ? 'Gana'
          : 'Sale con vida'
        : ({
            crimen: 'Víctima',
            castigo: 'Culpable',
            normas: 'Infracción',
            juicio: 'Juicio fallido',
            sacrificio: 'Se sacrificó',
            atrapado: 'No salió'
          }[d && d[0]] || '') + (d && ['crimen', 'castigo', 'normas'].includes(d[0]) ? `, cap. ${d[1]}` : '');
  };
  const TEAL = '#0f7072';
  function red(c, ids, rel, x, y, w, h, est) {
    // mapa de relaciones
    const n = ids.length,
      pos = {};
    let r = 66;
    const pts = []; // reparto por longitud de arco para que nadie se pise
    for (; r > 22; r -= 2) {
      const rx = w / 2 - r * 1.4,
        ry = h / 2 - r * 1.4,
        S = 720,
        ac = [0];
      let px = 0,
        py = -ry;
      for (let i = 1; i <= S; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / S,
          qx = Math.cos(a) * rx,
          qy = Math.sin(a) * ry;
        ac.push(ac[i - 1] + Math.hypot(qx - px, qy - py));
        px = qx;
        py = qy;
      }
      pts.length = 0;
      let j = 0;
      for (let i = 0; i < n; i++) {
        const d = (ac[S] * i) / n;
        while (ac[j] < d) j++;
        const a = -Math.PI / 2 + (j * 2 * Math.PI) / S;
        pts.push([x + w / 2 + Math.cos(a) * rx, y + h / 2 - 10 + Math.sin(a) * ry]);
      }
      if (pts.every((p, i) => pts.every((z, k) => k <= i || Math.abs(p[0] - z[0]) > r * 2.2 || Math.abs(p[1] - z[1]) > r * 2.5)))
        break;
    }
    ids.forEach((id, i) => (pos[id] = pts[i]));
    const pila = id => Lamina.clase[id].name.split(' ')[0],
      rep = id => ids.some(z => z !== id && pila(z) === pila(id));
    const L = Object.entries(rel)
      .map(([k, o]) => [...k.split('-').map(Number), o])
      .filter(([a, b, o]) => pos[a] && pos[b] && (o.p || o.est || o.a || Math.abs(o.v) >= 2.5))
      .sort((a, b) => Math.abs(a[2].v) - Math.abs(b[2].v));
    for (const [a, b, o] of L) {
      const [x1, y1] = pos[a],
        [x2, y2] = pos[b],
        cx = ((x1 + x2) / 2) * 0.8 + (x + w / 2) * 0.2,
        cy = ((y1 + y2) / 2) * 0.8 + (y + h / 2) * 0.2;
      c.strokeStyle = o.p ? Lamina.color.rojo : o.v > 0 ? TEAL : Lamina.color.tinta;
      c.lineWidth = o.p ? 9 : 2 + Math.min(7, Math.abs(o.v) * 0.8);
      c.setLineDash(o.v < 0 && !o.p ? [14, 9] : []);
      c.beginPath();
      c.moveTo(x1, y1);
      c.quadraticCurveTo(cx, cy, x2, y2);
      c.stroke();
      c.setLineDash([]);
      if (o.p) {
        const mx = (x1 + 2 * cx + x2) / 4,
          my = (y1 + 2 * cy + y2) / 4;
        corazon(c, mx, my, 26);
      }
    }
    ids.forEach(id => {
      const [a, b] = pos[id],
        m = !!est[id];
      Lamina.retrato(c, id, a - r, b - r, r * 2, r * 1.8, { gris: m, cruz: m, luz: 0 });
      const nn = rep(id) ? Lamina.clase[id].name : pila(id);
      let s = Math.min(26, r * 0.48);
      c.font = `800 ${s}px ${Lamina.letraTexto}`;
      while (c.measureText(nn).width > r * 2.2 && s > 11) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
      const tw = c.measureText(nn).width;
      c.fillStyle = Lamina.color.papel;
      c.fillRect(a - tw / 2 - 6, b + r * 0.9, tw + 12, s * 1.3);
      c.fillStyle = Lamina.color.tinta;
      c.textAlign = 'center';
      c.fillText(nn, a, b + r * 0.9 + s);
      c.textAlign = 'left';
    });
    if (!L.length) Lamina.parrafo(c, 'De momento, nadie se casa con nadie.', x + w * 0.3, y + h * 0.4, w * 0.4, 100, { max: 32 });
  }
  const corazon = (c, x, y, s) => Lamina.anima(c, 'signo', x - s, y - s, s * 2, s * 2, () => Lamina.pintaCorazon(c, x, y, s));
  Lamina.pintaCorazon = (c, x, y, s) => {
    c.fillStyle = Lamina.color.rojo;
    c.strokeStyle = Lamina.color.papel;
    c.lineWidth = s * 0.16;
    c.beginPath();
    c.moveTo(x, y + s * 0.8);
    c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.1, x, y - s * 0.35);
    c.bezierCurveTo(x + s * 0.8, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.8);
    c.closePath();
    c.fill();
    c.stroke();
  };
  function leyenda(c, x, y) {
    c.font = `600 23px ${Lamina.letraTexto}`;
    for (const [t, col, d, w] of [
      ['Pareja', Lamina.color.rojo, [], 9],
      ['Se llevan bien', TEAL, [], 6],
      ['Se llevan mal', Lamina.color.tinta, [12, 8], 6]
    ]) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.setLineDash(d);
      c.beginPath();
      c.moveTo(x, y - 8);
      c.lineTo(x + 56, y - 8);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = Lamina.color.tinta;
      c.fillText(t, x + 68, y);
      x += 68 + c.measureText(t).width + 40;
    }
  }

  // ---------- Resumen final: cartel largo, alto según lo que haya pasado
  function resumen(c, e, alto) {
    const R = e.res,
      M = 56,
      A = Lamina.ancho0 - M * 2,
      est = e.estado;
    let y = 0;
    const tx = (t, x, yy, w, o = {}) => {
      const tam = o.t || 27;
      const L = Lamina.cortaLineas(c, t, tam, w);
      let z = yy + tam;
      for (const l of L) {
        for (const [px, m] of l) {
          let xx = x + px;
          for (const [s, n, a] of m) {
            c.font = `${n || o.b ? 800 : 500} ${tam}px ${Lamina.letraTexto}`;
            c.fillStyle = n ? o.neg || o.col || Lamina.color.tinta : o.col || Lamina.color.tinta;
            c.fillText(s, xx, z);
            xx += a;
          }
        }
        z += tam * 1.3;
      }
      return L.length * tam * 1.3;
    };
    const cab = (t, col = Lamina.color.rojo, bg) => {
        y += 54;
        if (bg) {
          c.fillStyle = bg;
        }
        Lamina.titulo(c, t, M, y + 34, A, 46, col);
        y += 62;
      },
      may = s => s[0].toUpperCase() + s.slice(1);
    c.fillStyle = Lamina.color.papel;
    c.fillRect(0, 0, Lamina.ancho0, alto);
    // cabecera
    const ng = R.gan.length,
      col = Math.min(ng, 6) || 1,
      pw = ng ? Math.min(230, A / col - 22) : 0,
      nf = Math.ceil(ng / 6),
      hc = 250 + nf * (pw * 1.15 + 62) + (ng ? 0 : 190);
    c.fillStyle = Lamina.color.rojo;
    c.fillRect(0, 0, Lamina.ancho0, hc);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        b = a + Math.PI / 16;
      c.save();
      c.beginPath();
      c.rect(0, 0, Lamina.ancho0, hc);
      c.clip();
      Lamina.poligono(
        c,
        [
          [600, hc * 0.6],
          [600 + 1800 * Math.cos(a), hc * 0.6 + 1800 * Math.sin(a)],
          [600 + 1800 * Math.cos(b), hc * 0.6 + 1800 * Math.sin(b)]
        ],
        Lamina.color.rojo2
      );
      c.restore();
    }
    c.font = `700 32px ${Lamina.letraTexto}`;
    c.fillStyle = Lamina.color.papel;
    c.fillText(e.text, M, 70);
    c.font = `600 21px ${Lamina.letraTexto}`;
    c.textAlign = 'right';
    c.fillText(`${R.mapa && R.mapa !== e.text ? R.mapa + '. ' : ''}${R.guion}, con ${R.director}`, Lamina.ancho0 - M, 70);
    c.textAlign = 'left';
    Lamina.titulo(c, R.T, M, 150, A, 72, Lamina.color.laton);
    c.font = `600 30px ${Lamina.letraTexto}`;
    c.fillStyle = Lamina.color.papel;
    c.fillText(R.sub, M, 200);
    if (ng)
      R.gan.forEach((id, i) => {
        const f = Math.floor(i / 6),
          en = f === nf - 1 ? ng - f * 6 : 6,
          x = M + (i % 6) * (pw + 22),
          yy = 232 + f * (pw * 1.15 + 62);
        Lamina.retrato(c, id, x, yy, pw, pw * 1.15, { sombra: Lamina.color.tinta });
        Lamina.nombre(c, id, x + pw / 2, yy + pw * 1.15 + 40, pw + 14, Lamina.color.papel);
      });
    else Lamina.campano(c, 1000, 250, 0.9, 1);
    y = hc;
    // la verdad
    c.fillStyle = Lamina.color.tinta;
    const hv0 = y;
    const med = Math.max(R.mm !== null ? 270 : 0, 130 + Lamina.cortaLineas(c, R.verdad, 30, R.mm !== null ? 800 : A).length * 39);
    c.fillRect(0, y, Lamina.ancho0, med + 20);
    const vx = R.mm !== null ? 330 : M;
    if (R.mm !== null) {
      Lamina.retrato(c, R.mm, M, y + 30, 210, 190, { sombra: Lamina.color.rojo, luz: 0 });
      Lamina.nombre(c, R.mm, M + 105, y + 254, 230, Lamina.color.laton);
    }
    Lamina.titulo(c, R.trama, vx, y + 66, Lamina.ancho0 - vx - M, 42, Lamina.color.laton);
    c.font = `600 24px ${Lamina.letraTexto}`;
    c.fillStyle = Lamina.color.papel;
    if (R.mm !== null) c.fillText('Quien movía los hilos', vx, y + 102);
    tx(R.verdad, vx, y + 108, Lamina.ancho0 - vx - M, { t: 30, col: Lamina.color.papel });
    y = hv0 + med + 20;
    // casos
    if (R.casos.length) cab('Los crímenes');
    for (const k of R.casos) {
      c.fillStyle = k.bien ? Lamina.color.tinta : Lamina.color.rojo;
      c.fillRect(0, y, Lamina.ancho0, 58);
      c.fillStyle = Lamina.color.laton;
      let s = 32;
      c.font = `${s}px ${Lamina.letraTitulo}`;
      const tt = `${k.n}. ${k.nom}`;
      while (c.measureText(tt).width > A - 210 && s > 17) c.font = `${--s}px ${Lamina.letraTitulo}`;
      c.fillText(tt, M, y + 40);
      c.font = `800 25px ${Lamina.letraTexto}`;
      c.fillStyle = Lamina.color.papel;
      c.textAlign = 'right';
      c.fillText(
        k.falso ? 'Muerte fingida' : k.bien ? 'Resuelto' : k.tarde ? 'Resuelto tarde' : 'Impune',
        Lamina.ancho0 - M,
        y + 38
      );
      c.textAlign = 'left';
      y += 76;
      const y0 = y;
      for (const d of k.mu) {
        Lamina.retrato(c, d.id, M, y, 160, 170, { gris: 1, cruz: 1, luz: 0 });
        Lamina.nombre(c, d.id, M + 80, y + 204, 180, Lamina.color.tinta);
        let yy = y - 6;
        const x = 256,
          w = 620;
        yy +=
          tx(
            `**${may(d.M.causa)}, con ${d.M.arma}. En ${d.L}, a las ${d.hora}.**`.replace(
              /con (la cámara|una barandilla|una estantería)/,
              z => z.replace('con ', 'por ')
            ),
            x,
            yy,
            w,
            { t: 24, neg: Lamina.color.rojo2 }
          ) + 4;
        yy += tx(d.como, x, yy, w, { t: 25 }) + 8;
        yy += tx(`**${d.label}.** ${d.why}`, x, yy, w, { t: 25, neg: Lamina.color.rojo2 });
        y = Math.max(y + 226, yy + 22);
      }
      Lamina.retrato(c, k.K, 920, y0, 180, 190, { sombra: Lamina.color.rojo, luz: 0 });
      Lamina.nombre(c, k.K, 1010, y0 + 226, 230, Lamina.color.tinta);
      let yk = y0 + 236;
      if (k.cast) yk += tx(`Castigo: **${k.cast}**`, 920, yk, 226, { t: 22 });
      if (k.C !== null && k.C !== undefined)
        yk += tx(`${k.duo === 1 ? 'Se rajó' : 'Le ayudó'} **${Lamina.clase[k.C].name}**`, 920, yk + 4, 226, { t: 22 }) + 4;
      if (!k.bien) yk += tx(`Condenaron a **${Lamina.clase[k.W].name}**`, 920, yk + 4, 226, { t: 22 }) + 4;
      else yk += tx(`Le señaló **${Lamina.clase[k.det].name}**`, 920, yk + 4, 226, { t: 22 }) + 4;
      y = Math.max(y, yk + 20) + 8;
    }
    if (R.otras.length) {
      cab('Otras muertes');
      R.otras.forEach(o => {
        Lamina.retrato(c, o.id, M, y, 100, 106, { gris: 1, cruz: 1, luz: 0 });
        tx(`**${Lamina.clase[o.id].name}**, capítulo ${o.cap}. ${o.t}.`, 184, y + 22, A - 130, { t: 28 });
        y += 128;
      });
    }
    if (R.hist.length) {
      cab('Giros y sorpresas');
      const hw = A / 2,
        H0 = y;
      R.hist.forEach(([id, t], i) => {
        const x = M + (i % 2) * hw,
          yy = H0 + Math.floor(i / 2) * 116;
        Lamina.retrato(c, id, x, yy, 84, 88, { luz: 0, gris: !!est[id], cruz: !!est[id] });
        Lamina.nombreIzquierda(c, id, x + 108, yy + 32, hw - 124);
        tx(t, x + 108, yy + 34, hw - 124, { t: t.length > 52 ? 19 : 23, col: Lamina.color.rojo2 });
      });
      y = H0 + Math.ceil(R.hist.length / 2) * 116;
    }
    // relaciones
    cab('Quién con quién');
    red(
      c,
      Lamina.clase.map(p => p.id),
      e.rel,
      30,
      y,
      Lamina.ancho0 - 60,
      780,
      est
    );
    y += 800;
    leyenda(c, M, y + 10);
    y += 44;
    const y1 = y,
      cw = A / 2 - 20,
      lis = (t, l, x) => {
        let z = y1;
        Lamina.titulo(c, t, x, z + 34, cw, 32, Lamina.color.rojo);
        z += 50;
        if (!l.length) z += tx('Nadie llegó a tanto.', x, z, cw, { t: 25 });
        l.forEach(o => {
          z += tx(
            `**${Lamina.clase[o.a].name}** ${/^h?i[^e]/i.test(Lamina.clase[o.b].name) ? 'e' : 'y'} **${Lamina.clase[o.b].name}**`,
            x,
            z,
            cw,
            { t: 27, neg: Lamina.color.tinta }
          );
          z +=
            tx(
              (o.est || (o.p ? 'Pareja' : o.prev || LAZO(o.v))) +
                (o.t ? (o.prev && !o.est ? `. Luego, ${o.t}` : `, por ${o.t}`) : ''),
              x,
              z,
              cw,
              { t: 24, col: Lamina.color.rojo2 }
            ) + 12;
        });
        return z;
      };
    y = Math.max(lis('Los que mejor se llevaron', R.bien, M), lis('Los que acabaron a matar', R.mal, M + A / 2 + 20)) + 8;
    if (R.previas.length) {
      Lamina.titulo(c, 'Se conocían de antes', M, y + 34, A, 32, Lamina.color.rojo);
      y += 48;
      R.previas.forEach(([a, b, t]) => {
        y +=
          tx(
            `**${Lamina.clase[a].name}** ${/^h?i[^e]/i.test(Lamina.clase[b].name) ? 'e' : 'y'} **${Lamina.clase[b].name}**: ${t.toLowerCase()}`,
            M,
            y,
            A,
            { t: 26, neg: Lamina.color.tinta }
          ) + 4;
      });
    }
    // menciones
    cab('Menciones');
    const ms = [['Mejor olfato', R.olfato[0], `${R.olfato[1]} pistas`]];
    if (R.sosp[1]) ms.push(['Siempre bajo sospecha', R.sosp[0], R.sosp[1] > 1 ? `${R.sosp[1]} acusaciones` : 'Una acusación']);
    if (R.oculto !== null) ms.push(['El gran engaño', R.oculto, 'Pagó por una muerte fingida']);
    const mw = A / 2;
    ms.forEach(([t, id, d], i) => {
      const x = M + (i % 2) * mw,
        yy = y + Math.floor(i / 2) * 150;
      Lamina.retrato(c, id, x, yy, 110, 116, { luz: 0 });
      Lamina.titulo(c, t, x + 140, yy + 34, mw - 160, 27, Lamina.color.rojo);
      tx(`**${Lamina.clase[id].name}**`, x + 140, yy + 42, mw - 160, { t: 27 });
      tx(d, x + 140, yy + 78, mw - 160, { t: 23 });
    });
    y += Math.ceil(ms.length / 2) * 150;
    if (R.tu)
      y += tx(
        `Tus acusaciones: **${R.tu[0]} de ${R.tu[1]}** acertadas.${R.mot !== null && R.mot !== undefined ? ` Motivos acertados: **${R.mot}**.` : ''}`,
        M,
        y,
        A,
        { t: 32, neg: Lamina.color.rojo2 }
      );
    // destino de cada cual
    cab('Qué fue de cada cual');
    const cg = Lamina.clase.length > 15 ? 6 : 5,
      gw = A / cg,
      gh = gw * 1.1 + 92;
    Lamina.clase.forEach((p, i) => {
      const f = R.fines[i],
        x = M + (i % cg) * gw,
        yy = y + Math.floor(i / cg) * gh,
        m = f.fin && !f.gana,
        z = gw * 0.82;
      Lamina.retrato(c, p.id, x, yy, z, z * 1.1, {
        gris: m,
        cruz: m,
        luz: 0,
        sombra: f.gana ? Lamina.color.rojo : Lamina.color.tinta
      });
      if (p.tal) Lamina.luz(c, p.id, x + z * 0.9, yy + z * 1.02, 22, !m, 0);
      Lamina.nombre(c, p.id, x + z / 2, yy + z * 1.1 + 34, gw * 0.95, Lamina.color.tinta);
      let s = 21;
      const t = Lamina.destino(f);
      c.font = `600 ${s}px ${Lamina.letraTexto}`;
      while (c.measureText(t).width > gw * 0.96 && s > 12) c.font = `600 ${--s}px ${Lamina.letraTexto}`;
      c.fillStyle = f.gana || f.mm ? Lamina.color.rojo2 : Lamina.color.tinta;
      c.textAlign = 'center';
      c.fillText(t, x + z / 2, yy + z * 1.1 + 60);
      c.textAlign = 'left';
    });
    y += Math.ceil(Lamina.clase.length / cg) * gh;
    y += 10;
    c.fillStyle = Lamina.color.tinta;
    c.fillRect(0, y, Lamina.ancho0, 70);
    c.font = `26px ${Lamina.letraTitulo}`;
    c.fillStyle = Lamina.color.laton;
    c.fillText('Último Curso', M, y + 45);
    return y + 70;
  }
  // Conversación: una fila por intervención, alternando lados
  function dialogo(c, L, x, y, w, h, o = {}) {
    const n = L.length,
      g = 14,
      fh = (h - g * (n - 1)) / n,
      lado0 = {};
    let ult = 1;
    L.forEach(([id, t], i) => {
      lado0[id] ??= ult = 1 - ult;
      const der = lado0[id],
        pw = Math.min(fh * 0.92, w * 0.22),
        yy = y + i * (fh + g),
        px = der ? x + w - pw : x;
      const ph = Math.min(fh - 34, pw * 1.3);
      Lamina.retrato(c, id, px, yy, pw, ph, { luz: 0, oscuro: o.oscuro, gris: o.gris && !!Lamina.estado[id] });
      Lamina.nombre(c, id, px + pw / 2, yy + ph + 28, pw * 1.12, o.col || Lamina.color.papel);
      const bx = der ? x : x + pw + 34,
        bw = w - pw - 34;
      const bg = o.bg || Lamina.color.papel;
      Lamina.caja(c, bx, yy, bw, fh - 22, bg, o.oscuro ? Lamina.color.rojo : Lamina.color.tinta);
      const my = yy + Math.min((fh - 22) * 0.42, ph * 0.5);
      if (der)
        Lamina.poligono(
          c,
          [
            [bx + bw - 12, my - 16],
            [bx + bw + 24, my],
            [bx + bw - 10, my + 18]
          ],
          bg
        );
      else
        Lamina.poligono(
          c,
          [
            [bx + 8, my - 16],
            [bx - 24, my],
            [bx + 10, my + 18]
          ],
          bg
        );
      Lamina.parrafo(c, t, bx + 26, yy + 8, bw - 54, fh - 40, { max: Lamina.enVertical ? 37 : 34, neg: Lamina.color.rojo2 });
    });
  }
  function cadena(c, t, L) {
    Lamina.titulo(c, t, 56, 92, Lamina.ancho0 - 112, 54, Lamina.color.rojo);
    const n = L.length,
      h = (Lamina.alto0 - 170) / n,
      s = Math.min(h - 34, Lamina.enVertical ? 130 : 120);
    L.forEach(([k, v, por, hora], i) => {
      const y = 116 + i * h;
      if (k !== null) Lamina.retrato(c, k, 50, y, s, s, { luz: 0, sombra: Lamina.color.rojo, gris: !!Lamina.estado[k] });
      else {
        Lamina.poligono(
          c,
          [
            [58, y],
            [50 + s, y],
            [42 + s, y + s],
            [50, y + s]
          ],
          Lamina.color.tinta
        );
        c.font = `${s * 0.7}px ${Lamina.letraTitulo}`;
        c.fillStyle = Lamina.color.laton;
        c.textAlign = 'center';
        c.fillText('?', 50 + s / 2, y + s * 0.76);
        c.textAlign = 'left';
      }
      const x2 = 50 + s + 62;
      Lamina.poligono(
        c,
        [
          [x2 - 48, y + s * 0.42],
          [x2 - 26, y + s * 0.42],
          [x2 - 26, y + s * 0.28],
          [x2 - 4, y + s * 0.5],
          [x2 - 26, y + s * 0.72],
          [x2 - 26, y + s * 0.58],
          [x2 - 48, y + s * 0.58]
        ],
        Lamina.color.rojo
      );
      Lamina.retrato(c, v, x2 + 4, y, s, s, { luz: 0, gris: 1, cruz: 1 });
      if (k !== null) Lamina.nombre(c, k, 50 + s / 2, y + s + 26, s + 40, Lamina.color.tinta);
      Lamina.nombre(c, v, x2 + 4 + s / 2, y + s + 26, s + 40, Lamina.color.tinta);
      const tx = x2 + s + 34;
      Lamina.parrafo(
        c,
        `**${hora}.** ${k === null ? 'Quien hizo esto sigue con vida.' : por}`,
        tx,
        y - 6,
        Lamina.ancho0 - tx - 40,
        h - 8,
        { max: 30, neg: Lamina.color.rojo2 }
      );
    });
  }
  function abierto(c, e) {
    const k = e.caso;
    Lamina.titulo(c, e.title, 56, 96, Lamina.ancho0 - 112, 54, Lamina.color.rojo);
    const s = Lamina.enVertical ? 300 : 300,
      y = 140;
    Lamina.retrato(c, k.mu[0].id, 60, y, s, s * 1.1, { gris: 1, cruz: 1 });
    Lamina.nombre(c, k.mu[0].id, 60 + s / 2, y + s * 1.1 + 42, s, Lamina.color.tinta);
    const x = Lamina.ancho0 - 60 - s;
    Lamina.poligono(
      c,
      [
        [x + 22, y],
        [x + s, y],
        [x + s - 22, y + s * 1.1],
        [x, y + s * 1.1]
      ],
      Lamina.color.tinta
    );
    c.font = `210px ${Lamina.letraTitulo}`;
    c.fillStyle = Lamina.color.laton;
    c.textAlign = 'center';
    c.fillText('?', x + s / 2, y + s * 0.8);
    c.font = `800 30px ${Lamina.letraTexto}`;
    c.fillStyle = Lamina.color.tinta;
    c.fillText('Sin resolver', x + s / 2, y + s * 1.1 + 42);
    c.textAlign = 'left';
    Lamina.caja(
      c,
      56,
      y + s * 1.1 + 74,
      Lamina.ancho0 - 116,
      Lamina.alto0 - (y + s * 1.1 + 74) - 70,
      Lamina.color.laton,
      Lamina.color.tinta
    );
    Lamina.parrafo(
      c,
      `Condenaron a **${Lamina.clase[k.W].name}** y no había sido. Quien mató a **${k.mu.map(d => Lamina.clase[d.id].name).join(' y a ')}** sigue en clase.`,
      96,
      y + s * 1.1 + 86,
      Lamina.ancho0 - 196,
      Lamina.alto0 - (y + s * 1.1 + 74) - 96,
      { max: 38, neg: Lamina.color.rojo2 }
    );
  }
  function curios(c, e, alto) {
    c.fillStyle = Lamina.color.papel;
    c.fillRect(0, 0, Lamina.ancho0, alto);
    c.fillStyle = Lamina.color.tinta;
    const tt = Lamina.titulo(c, e.title, 50, 84, Lamina.ancho0 - 100, 52, Lamina.color.rojo);
    let y = 84 + tt.h - tt.s * 0.4;
    y += Lamina.parrafo(c, e.text, 50, y, Lamina.ancho0 - 100, 120, { max: 30, arriba: 1 }) + 24;
    const col = Lamina.enVertical ? 1 : 2,
      w = (Lamina.ancho0 - 100 - (col - 1) * 34) / col,
      ys = Array(col).fill(y);
    e.items.forEach(([id, t]) => {
      const k = ys.indexOf(Math.min(...ys)),
        x = 50 + k * (w + 34),
        yy = ys[k];
      const L = Lamina.cortaLineas(c, t, 27, w - 146).length,
        h = Math.max(142, 46 + L * 35 + 14);
      c.fillStyle = '#fff';
      c.fillRect(x, yy, w, h - 12);
      Lamina.retrato(c, id, x + 8, yy + 8, 106, 112, { luz: 0, gris: !!Lamina.estado[id], cruz: !!Lamina.estado[id] });
      Lamina.nombreIzquierda(c, id, x + 134, yy + 36, w - 146);
      Lamina.parrafo(c, t, x + 134, yy + 42, w - 146, h - 60, { max: 27, arriba: 1, neg: Lamina.color.rojo2 });
      ys[k] += h;
    });
    return Math.max(...ys) + 60;
  }
}
