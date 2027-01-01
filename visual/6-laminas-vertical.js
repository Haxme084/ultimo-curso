// Las mismas láminas en vertical (900 x 1200). Si falta una, se usa la horizontal.
{
  // Versión vertical (900 x 1200) para móvil
  const cabV = (c, e, col, max = 60) => {
    const t = Lamina.titulo(c, e.title, 50, 100, Lamina.ancho0 - 100, max, col);
    return 100 + t.h - t.s * 0.55;
  };
  const retV = (c, ids, y, h, o = {}) => {
    const n = ids.length,
      g = 22,
      w = Math.min((Lamina.ancho0 - 100 - g * (n - 1)) / n, h * 0.95),
      x0 = (Lamina.ancho0 - n * w - g * (n - 1)) / 2;
    ids.forEach((id, i) => {
      const x = x0 + i * (w + g),
        m = o.gris ?? !!Lamina.estado[id];
      Lamina.retrato(c, id, x, y, w, h - 54, { gris: m, cruz: o.cruz, oscuro: o.oscuro });
      Lamina.nombre(c, id, x + w / 2, y + h - 8, w * 1.02, o.col);
    });
  };
  const texV = (c, t, y, bg, som, o = {}) => {
    Lamina.caja(c, 44, y, Lamina.ancho0 - 94, Lamina.alto0 - y - 74, bg, som);
    Lamina.parrafo(c, t, 82, y + 14, Lamina.ancho0 - 168, Lamina.alto0 - y - 104, { max: 46, neg: Lamina.color.rojo2, ...o });
  };
  Lamina.vertical = {
    titulo(c, e) {
      if (e.juicio) {
        Lamina.campano(c, 450, 400, 1.6, 1);
        Lamina.poligono(
          c,
          [
            [0, 740],
            [Lamina.ancho0, 680],
            [Lamina.ancho0, 1060],
            [0, 1110]
          ],
          Lamina.color.tinta
        );
        Lamina.titulo(c, e.title, 450, 880, 800, 96, Lamina.color.laton, { al: 'center', min: 0.42 });
        Lamina.parrafo(c, e.text, 60, 950, 780, 90, { col: Lamina.color.papel, max: 36 });
      } else {
        Lamina.campano(c, 450, 400, 1.75, e.ph === 'negro');
        Lamina.poligono(
          c,
          [
            [0, 780],
            [Lamina.ancho0, 730],
            [Lamina.ancho0, 1070],
            [0, 1120]
          ],
          e.ph === 'negro' ? Lamina.color.rojo : Lamina.color.tinta
        );
        Lamina.titulo(c, e.title, 60, 890, 780, 84, Lamina.color.papel);
        Lamina.parrafo(c, e.text, 60, 920, 780, 130, { col: Lamina.color.laton, max: 54, arriba: 1 });
      }
    },
    escena(c, e) {
      const n = e.who.length,
        v = e.campano || !n ? 0 : Lamina.huellaTexto(e.title + e.text) % 3,
        bg = e.ph === 'papel' ? '#fffaf0' : Lamina.color.papel,
        som = e.ph === 'negro' || e.duelo ? Lamina.color.rojo : Lamina.color.tinta,
        o = id => Lamina.aspecto(e, id);
      if (v === 2 && n <= 2) {
        if (n === 1)
          Lamina.vineta(
            c,
            e.who[0],
            [
              [-20, -20],
              [920, -20],
              [920, 640],
              [-20, 760]
            ],
            o(e.who[0])
          );
        else {
          Lamina.vineta(
            c,
            e.who[0],
            [
              [-20, -20],
              [560, -20],
              [400, 700],
              [-20, 740]
            ],
            o(e.who[0])
          );
          Lamina.vineta(
            c,
            e.who[1],
            [
              [590, -20],
              [920, -20],
              [920, 650],
              [430, 696]
            ],
            o(e.who[1])
          );
          Lamina.nombre(c, e.who[1], 690, 620, 360, Lamina.color.laton);
        }
        Lamina.nombre(c, e.who[0], n === 1 ? 300 : 190, 660, 340, Lamina.color.laton);
        if (e.rel2 && n === 2) Lamina.signoRelacion(c, 495, 330, e.rel2, 56);
        Lamina.etiqueta(c, e.title, 30, 30, 44, e.ph);
        texV(c, e.text, 730, bg, som);
        return;
      }
      const y = cabV(c, e, Lamina.colorTitulo(e)),
        h = 700 - y;
      if (!n || e.campano) Lamina.campano(c, 450, y + h * 0.5, h / 420, e.ph === 'negro');
      else if (v === 1 && n <= 2) {
        const w = Math.min(n === 1 ? 440 : 400, h / 1.16);
        if (n === 1) Lamina.polaroid(c, e.who[0], 450 - w / 2, y + 16, w, -0.04, o(e.who[0]));
        else {
          Lamina.polaroid(c, e.who[1], 450, y + h - w * 1.2 + 6, w, 0.07, o(e.who[1]));
          Lamina.polaroid(c, e.who[0], 440 - w, y + 16, w, -0.06, o(e.who[0]));
        }
      } else retV(c, e.who, y + 10, h - 10, { col: Lamina.color.papel, oscuro: e.ph === 'negro' });
      if (e.rel2 && n === 2) Lamina.signoRelacion(c, 450, y + h * 0.45, e.rel2, 52);
      texV(c, e.text, 716, bg, som);
    },
    debate(c, e) {
      const y = cabV(c, e, Lamina.color.laton);
      retV(c, e.who, y + 10, 640 - y, { col: Lamina.color.papel });
      texV(c, e.text, 690, Lamina.color.papel, Lamina.color.tinta);
    },
    cuerpo(c, e) {
      Lamina.poligono(
        c,
        [
          [0, 700],
          [Lamina.ancho0, 240],
          [Lamina.ancho0, 640],
          [0, 1040]
        ],
        Lamina.color.rojo
      );
      const y = cabV(c, e, Lamina.color.papel, 66);
      c.save();
      c.translate(450, y + 330);
      c.rotate(-0.05);
      Lamina.retrato(c, e.who[0], -240, -310, 480, 620, { gris: 1, cruz: 1, sombra: Lamina.color.laton });
      c.restore();
      if (!e.filas) return texV(c, e.text, 930, Lamina.color.papel, Lamina.color.tinta);
      const y2 = 890;
      Lamina.caja(c, 44, y2, Lamina.ancho0 - 94, Lamina.alto0 - y2 - 74, Lamina.color.papel, Lamina.color.tinta);
      Lamina.parrafo(c, e.text, 82, y2 + 8, Lamina.ancho0 - 168, 130, { max: 38, neg: Lamina.color.rojo2 });
      c.fillStyle = Lamina.color.tinta;
      c.fillRect(82, y2 + 142, Lamina.ancho0 - 168, 4);
      Lamina.parrafo(c, Lamina.parteForense(e.filas), 82, y2 + 150, Lamina.ancho0 - 168, 76, {
        neg: Lamina.color.rojo2,
        max: 32
      });
    },
    luz(c, e) {
      const id = e.who[0],
        y = cabV(c, e, Lamina.color.laton);
      Lamina.retrato(c, id, 60, y + 20, 340, 400, { gris: 1, oscuro: 1, luz: 0 });
      Lamina.nombre(c, id, 230, y + 470, 360, Lamina.color.papel);
      Lamina.luz(c, id, 640, y + 220, 160, false);
      Lamina.parrafo(c, e.text, 60, y + 500, 780, 120, { col: Lamina.color.papel, max: 40 });
      const k = Math.min(8, Math.ceil(Lamina.clase.length / 2)),
        s = 780 / k;
      Lamina.clase.forEach((p, i) =>
        Lamina.luz(
          c,
          p.id,
          60 + s / 2 + (i % k) * s,
          y + 690 + Math.floor(i / k) * Math.min(s, 110),
          Math.min(s, 110) * 0.36,
          !e.estado[p.id]
        )
      );
    },
    archivo(c, e) {
      const ne = e.ph !== 'papel' && e.ph !== 'dia';
      Lamina.poligono(
        c,
        [
          [54, 74],
          [860, 60],
          [872, 1110],
          [44, 1096]
        ],
        ne ? Lamina.color.rojo : Lamina.color.tinta
      );
      Lamina.poligono(
        c,
        [
          [40, 60],
          [846, 46],
          [858, 1094],
          [30, 1080]
        ],
        '#fffaf0'
      );
      c.fillStyle = '#e8d9bd';
      for (let y = 330; y < 1040; y += 70) c.fillRect(80, y, 730, 2);
      Lamina.poligono(
        c,
        [
          [360, 26],
          [540, 20],
          [546, 72],
          [364, 78]
        ],
        Lamina.color.laton
      );
      const t = Lamina.titulo(c, e.title, 84, 180, 720, 66, Lamina.color.rojo),
        y = 180 + t.h - t.s * 0.4;
      Lamina.parrafo(c, e.text, 84, y, 720, 860 - y, { max: 50, neg: Lamina.color.rojo2 });
      if (e.who.length) Lamina.retrato(c, e.who[0], 610, 880, 190, 190, { luz: 0 });
    },
    expediente(c, e) {
      const y = cabV(c, e, Lamina.color.rojo, 54);
      let x = 50,
        y2 = y + 10;
      if (e.who.length) {
        Lamina.retrato(c, e.who[0], 280, y + 10, 340, 330, { gris: 1 });
        Lamina.nombre(c, e.who[0], 450, y + 382, 500, Lamina.color.tinta);
        y2 = y + 410;
      }
      const n = e.filas.length,
        h = Math.min(130, (Lamina.alto0 - y2 - (e.text ? 170 : 80)) / n);
      e.filas.forEach(([a, b], i) => {
        const yy = y2 + i * h;
        c.font = `700 27px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.rojo2;
        c.fillText(a, x, yy + 32);
        Lamina.parrafo(c, b[0].toUpperCase() + b.slice(1), x, yy + 36, 800, h - 44, { max: 40, arriba: 1 });
        c.fillStyle = Lamina.color.tinta;
        c.fillRect(x, yy + h - 4, 800, 3);
      });
      if (e.text) Lamina.parrafo(c, e.text, 50, Lamina.alto0 - 160, 800, 90, { max: 32, col: Lamina.color.rojo2 });
    },
    pista(c, e) {
      const ne = e.ph === 'negro',
        y = cabV(c, e, ne ? Lamina.color.papel : Lamina.color.rojo);
      c.save();
      c.translate(40, y - 52);
      c.scale(0.8, 0.8);
      Lamina.horizontal.pistaIco(c, e, ne);
      c.restore();
      texV(c, e.text, y + 500, ne ? Lamina.color.papel : '#fff', Lamina.color.tinta, { max: 44 });
      const id = e.who[0];
      if (id !== undefined && Lamina.estado) {
        Lamina.retrato(c, id, 640, y + 300, 170, 180, { luz: 0 });
        c.fillStyle = Lamina.colorTexto(e.ph);
        c.font = `600 25px ${Lamina.letraTexto}`;
        c.textAlign = 'right';
        Lamina.escribe(c, 'Lo encuentra', 620, y + 420, 25);
        c.textAlign = 'left';
        let s = 30;
        c.font = `800 ${s}px ${Lamina.letraTexto}`;
        while (c.measureText(Lamina.clase[id].name).width > 170 && s > 15) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
        c.textAlign = 'right';
        Lamina.escribe(c, Lamina.clase[id].name, 620, y + 456, 30);
        c.textAlign = 'left';
      }
    },
    reconstruye(c, e) {
      const y = cabV(c, e, Lamina.color.rojo);
      retV(c, e.who, y + 10, 480, { col: Lamina.color.tinta });
      Lamina.poligono(
        c,
        [
          [410, y + 190],
          [460, y + 190],
          [460, y + 150],
          [530, y + 225],
          [460, y + 300],
          [460, y + 260],
          [410, y + 260]
        ],
        Lamina.color.rojo
      );
      texV(c, e.text, y + 520, Lamina.color.laton, Lamina.color.tinta);
    },
    votos(c, e) {
      const y = cabV(c, e, Lamina.color.papel, 74),
        L = e.votos.slice(0, 7),
        h = Math.min(230, (Lamina.alto0 - y - 90) / L.length),
        mx = Math.max(...L.map(v => v[1]), 1);
      L.forEach(([id, v], i) => {
        const yy = y + 20 + i * h,
          num = typeof id === 'number';
        if (num) Lamina.retrato(c, id, 50, yy, Math.min(150, h * 0.8), h - 24, { luz: 0 });
        c.fillStyle = Lamina.color.papel;
        c.font = `800 ${Math.min(34, h * 0.3)}px ${Lamina.letraTexto}`;
        Lamina.escribe(c, num ? Lamina.clase[id].name : id, 220, yy + h * 0.3, 30);
        Lamina.poligono(
          c,
          [
            [220, yy + h * 0.4],
            [230 + (520 * v * Lamina.crece(i)) / mx, yy + h * 0.4],
            [220 + (520 * v * Lamina.crece(i)) / mx, yy + h * 0.8],
            [214, yy + h * 0.8]
          ],
          i ? Lamina.color.tinta : Lamina.color.laton
        );
        c.font = `${Math.min(56, h * 0.42)}px ${Lamina.letraTitulo}`;
        Lamina.escribe(c, String(Math.round(v * Lamina.crece(i))), 780, yy + h * 0.78, 40);
      });
    },
    veredicto(c, e) {
      Lamina.poligono(
        c,
        [
          [0, 760],
          [Lamina.ancho0, 640],
          [Lamina.ancho0, Lamina.alto0],
          [0, Lamina.alto0]
        ],
        e.ph === 'negro' ? Lamina.color.rojo : Lamina.color.tinta
      );
      if (e.cerebro) Lamina.campano(c, 740, 230, 0.8, 1);
      Lamina.retrato(c, e.who[0], 80, 60, e.cerebro ? 480 : 740, 600, { sombra: Lamina.color.laton });
      Lamina.nombre(c, e.who[0], e.cerebro ? 320 : 450, 712, 520, Lamina.color.papel);
      const t = Lamina.titulo(c, e.title, 60, 850, 780, 88, Lamina.color.laton);
      Lamina.parrafo(c, e.text, 60, 850 + t.h - t.s * 0.6, 780, 1130 - (850 + t.h - t.s * 0.6), {
        col: Lamina.color.papel,
        neg: Lamina.color.laton,
        max: 42,
        arriba: 1
      });
    },
    castigo(c, e) {
      const y = cabV(c, e, Lamina.color.laton);
      c.fillStyle = Lamina.color.laton;
      c.beginPath();
      c.ellipse(450, 700, 330, 44, 0, 0, 7);
      c.fill();
      Lamina.retrato(c, e.who[0], 220, y + 10, 460, 660 - y, { oscuro: 1, gris: 0 });
      Lamina.nombre(c, e.who[0], 450, 722, 480, Lamina.color.tinta);
      texV(c, e.text, 760, Lamina.color.papel, Lamina.color.rojo, { max: 42 });
    },
    caso(c, e) {
      const k = e.caso;
      if (k.mu.length > 2)
        return Lamina.cadenaMuertes(
          c,
          e.title,
          k.mu.map(d => [d.por, d.id, d.why, d.hora])
        );
      if (k.oculto) return Lamina.casoSinResolver(c, e);
      let y = cabV(c, e, Lamina.color.rojo, 54) + 10;
      const n = k.mu.length,
        hk = 250,
        h = (Lamina.alto0 - y - hk - 90) / n;
      k.mu.forEach((d, i) => {
        const yy = y + i * h,
          pw = n > 1 ? 170 : 240,
          ph = Math.min(h - 60, pw * 1.15),
          x = 60 + pw + 30,
          w = Lamina.ancho0 - x - 50;
        Lamina.retrato(c, d.id, 50, yy, pw, ph, { gris: 1, cruz: 1 });
        Lamina.nombre(c, d.id, 50 + pw / 2, yy + ph + 34, pw + 30, Lamina.color.tinta);
        c.font = `800 30px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.rojo2;
        Lamina.parrafo(c, `**${d.label}**`, x, yy - 4, w, 44, { max: 30, neg: Lamina.color.rojo2, arriba: 1 });
        Lamina.parrafo(c, d.why, x, yy + 44, w, h - 132, { max: 34, arriba: 1, neg: Lamina.color.tinta });
        c.fillStyle = Lamina.color.tinta;
        c.fillRect(x, yy + h - 82, w, 3);
        Lamina.parrafo(
          c,
          `${d.M.arma[0].toUpperCase() + d.M.arma.slice(1)}. En ${d.L}, a las ${d.hora}.`,
          x,
          yy + h - 78,
          w,
          66,
          { max: 26, arriba: 1 }
        );
      });
      y = Lamina.alto0 - hk - 70;
      c.fillStyle = Lamina.color.tinta;
      c.fillRect(0, y, Lamina.ancho0, hk);
      Lamina.retrato(c, k.K, 50, y + 22, 200, 200, { sombra: Lamina.color.rojo });
      c.font = `700 26px ${Lamina.letraTexto}`;
      c.fillStyle = Lamina.color.laton;
      c.fillText('Culpable', 290, y + 56);
      Lamina.parrafo(c, `**${Lamina.clase[k.K].name}**`, 290, y + 62, 550, 54, { max: 40, neg: Lamina.color.papel, arriba: 1 });
      Lamina.parrafo(
        c,
        `Castigo: ${k.cast}.` +
          (k.C !== null && k.C !== undefined ? ` ${k.duo === 1 ? 'Se rajó' : 'Le ayudó'} ${Lamina.clase[k.C].name}.` : ''),
        290,
        y + 122,
        550,
        110,
        { max: 30, col: Lamina.color.papel, arriba: 1 }
      );
    },
    muchos(c, e) {
      const y = cabV(c, e, Lamina.color.rojo);
      Lamina.rejilla(c, e.who, 40, y + 10, Lamina.ancho0 - 80, 800 - y, (id, x, a, w, h) => {
        Lamina.retrato(c, id, x + w * 0.08, a + 4, w * 0.84, h - 44, { gris: 1, cruz: 1, oscuro: 1, luz: 0 });
        Lamina.nombre(c, id, x + w / 2, a + h - 8, w * 0.96, Lamina.color.papel);
      });
      texV(c, e.text, 850, Lamina.color.papel, Lamina.color.rojo, { max: 40 });
    },
    acusa(c, e) {
      const y = cabV(c, e, Lamina.color.papel, 74);
      Lamina.rejilla(c, e.cand, 40, y + 10, Lamina.ancho0 - 80, 960 - y, (id, x, a, w, h) => {
        Lamina.retrato(c, id, x + w * 0.08, a + 6, w * 0.84, h - 50, { luz: 0 });
        Lamina.nombre(c, id, x + w / 2, a + h - 10, w * 0.94, Lamina.color.papel);
      });
      Lamina.parrafo(c, e.text, 50, 1010, 800, 110, { col: Lamina.color.laton, max: 38 });
    },
    luces(c, e) {
      const y = cabV(c, e, Lamina.color.laton);
      Lamina.rejilla(
        c,
        Lamina.clase.map(p => p.id),
        40,
        y + 10,
        Lamina.ancho0 - 80,
        950 - y,
        (id, x, a, w, h) => {
          const t = Math.min(w, h - 34);
          Lamina.luz(c, id, x + w / 2, a + t * 0.47, t * 0.33, !e.estado[id]);
          Lamina.nombre(c, id, x + w / 2, a + t * 0.8 + 34, w * 0.94, e.estado[id] ? '#8d7a7e' : Lamina.color.papel);
        }
      );
      Lamina.parrafo(c, e.text, 50, 1000, 800, 120, { col: Lamina.color.papel, max: 40 });
    },
    normas(c, e) {
      const y = cabV(c, e, Lamina.color.rojo) + 14,
        h = Math.min(160, (Lamina.alto0 - y - 80) / e.lista.length);
      e.lista.forEach((t, i) => {
        const yy = y + i * h;
        Lamina.poligono(
          c,
          [
            [50, yy + 14],
            [122, yy + 10],
            [116, yy + 80],
            [44, yy + 84]
          ],
          Lamina.color.tinta
        );
        c.fillStyle = Lamina.color.laton;
        c.font = `40px ${Lamina.letraTitulo}`;
        c.textAlign = 'center';
        c.fillText(i + 1, 83, yy + 62);
        c.textAlign = 'left';
        Lamina.parrafo(c, t, 150, yy, 700, h - 8, { max: 38, arriba: 1 });
      });
    },
    parejas(c, e) {
      const y = cabV(c, e, e.ph === 'papel' ? Lamina.color.rojo : Lamina.colorTexto(e.ph)) + 10,
        n = e.g.length,
        col = n > 7 ? 2 : 1,
        fil = Math.ceil(n / col),
        w = 800 / col,
        h = Math.min(150, (1000 - y) / fil),
        s = Math.min(h - 40, w * 0.36);
      e.g.forEach(([a, b], i) => {
        const x = 50 + (i % col) * w,
          yy = y + Math.floor(i / col) * h,
          z = Math.min(w * 0.84, 460),
          x0 = col === 1 ? 220 : x,
          x2 = x0 + z - s;
        Lamina.retrato(c, a, x0, yy, s, s, { luz: 0 });
        Lamina.retrato(c, b, x2, yy, s, s, { luz: 0 });
        const m = x0 + z / 2,
          k = 18,
          yk = yy + s / 2;
        if (e.m === '>')
          Lamina.poligono(
            c,
            [
              [m - k, yk - 7],
              [m, yk - 7],
              [m, yk - k],
              [m + k, yk],
              [m, yk + k],
              [m, yk + 7],
              [m - k, yk + 7]
            ],
            Lamina.colorTexto(e.ph)
          );
        else {
          c.fillStyle = Lamina.colorTexto(e.ph);
          c.fillRect(m - k, yk - 4, k * 2, 8);
          c.fillRect(m - 4, yk - k, 8, k * 2);
        }
        const nw = Math.min(z * 0.48, s * 1.55);
        Lamina.nombre(c, a, x0 + s / 2, yy + s + 28, nw, Lamina.colorTexto(e.ph));
        Lamina.nombre(c, b, x2 + s / 2, yy + s + 28, nw, Lamina.colorTexto(e.ph));
      });
      Lamina.parrafo(c, e.text, 50, 1030, 800, 100, { col: Lamina.colorTexto(e.ph), neg: Lamina.colorTexto(e.ph), max: 36 });
    },
    mapa(c, e) {
      const y = cabV(c, e, Lamina.color.rojo),
        n = (e.filasP || []).length,
        ab = n ? 250 : 0;
      Lamina.parrafo(c, e.text, 50, y, 800, 44, { max: 30, arriba: 1 });
      Lamina.mapaRelaciones(
        c,
        Lamina.clase.filter(p => !e.estado[p.id]).map(p => p.id),
        Lamina.lazosFuertes(e),
        20,
        y + 50,
        Lamina.ancho0 - 40,
        960 - y - ab,
        e.estado
      );
      if (n) Lamina.novedades(c, e.filasP, 50, 1085 - ab, 800, ab, e);
      Lamina.leyenda(c, 50, 1120);
    },
    ganador(c, e) {
      const cl = Lamina.colorTexto(e.ph),
        y = cabV(c, e, e.ph === 'dia' ? Lamina.color.tinta : Lamina.color.laton, 76);
      if (e.who.length)
        Lamina.rejilla(c, e.who, 40, y + 10, Lamina.ancho0 - 80, 980 - y, (id, x, a, w, h) => {
          Lamina.retrato(c, id, x + w * 0.07, a + 6, w * 0.86, h - 58, { sombra: Lamina.color.rojo });
          Lamina.nombre(c, id, x + w / 2, a + h - 12, w * 0.96, cl);
        });
      else Lamina.campano(c, 450, 520, 1.8, 1);
      Lamina.parrafo(c, e.text, 50, 1010, 800, 110, { col: cl, max: 42 });
    },
    orla(c, e) {
      const y = cabV(c, e, Lamina.color.rojo, 54);
      Lamina.rejilla(
        c,
        e.fines.map(f => f.id),
        30,
        y,
        Lamina.ancho0 - 60,
        Lamina.alto0 - y - 60,
        (id, x, a, w, h) => {
          const f = e.fines[id],
            m = f.fin && !f.gana;
          Lamina.retrato(c, id, x + w * 0.08, a + 4, w * 0.84, h - 68, {
            gris: m,
            cruz: m,
            luz: 0,
            sombra: f.gana ? Lamina.color.rojo : Lamina.color.tinta
          });
          Lamina.nombre(c, id, x + w / 2, a + h - 34, w * 0.96, Lamina.color.tinta);
          const s = Lamina.destino(f);
          let z = 22;
          c.font = `600 ${z}px ${Lamina.letraTexto}`;
          while (c.measureText(s).width > w * 0.97 && z > 11) c.font = `600 ${--z}px ${Lamina.letraTexto}`;
          c.fillStyle = f.gana || f.mm ? Lamina.color.rojo2 : Lamina.color.tinta;
          c.textAlign = 'center';
          c.fillText(s, x + w / 2, a + h - 10);
          c.textAlign = 'left';
        }
      );
    }
  };
}
