// Una función por tipo de lámina, en horizontal (1200 x 800).
{
  Lamina.horizontal = {
    charla(c, e) {
      Lamina.titulo(c, e.title, 56, 86, Lamina.ancho0 - 112, 54, e.ph === 'dia' ? Lamina.color.tinta : Lamina.color.laton);
      Lamina.dialogo(c, e.lineas, 56, 116, Lamina.ancho0 - 112, Lamina.alto0 - 176, { oscuro: e.ph === 'negro' });
    },
    declara(c, e) {
      Lamina.titulo(c, e.title, 56, 78, Lamina.ancho0 - 112, 54, Lamina.color.rojo);
      Lamina.parrafo(c, e.text, 56, 90, Lamina.ancho0 - 112, Lamina.enVertical ? 76 : 44, {
        max: 29,
        arriba: 1,
        col: Lamina.color.tinta
      });
      Lamina.dialogo(
        c,
        e.lineas,
        56,
        Lamina.enVertical ? 186 : 148,
        Lamina.ancho0 - 112,
        Lamina.alto0 - (Lamina.enVertical ? 246 : 208),
        { col: Lamina.color.papel, bg: '#fffaf0' }
      );
    },
    // Plano del sitio: zonas abiertas, cerradas y perdidas, quién anda por dónde y dónde murió cada cual
    plano(c, e) {
      const V = Lamina.enVertical,
        A = Lamina.ancho0,
        M = Contenido.mapas[e.mapa],
        C = Lamina.color,
        t = Lamina.titulo(c, e.title, 40, V ? 84 : 74, A - 80, V ? 54 : 50, C.laton),
        y0 = (V ? 84 : 74) + t.h - t.s * 0.55,
        ex = !!(e.nota || e.negra),
        mx = V ? 34 : 36,
        mw = V ? A - 68 : 690,
        mh = V ? 600 : Lamina.alto0 - y0 - 66,
        u = mw / 12,
        v = mh / 8;
      c.fillStyle = '#123a5c';
      c.fillRect(mx - 8, y0 - 6, mw + 16, mh + 14);
      c.strokeStyle = 'rgba(255,255,255,.13)';
      c.lineWidth = 1;
      c.beginPath();
      for (let i = 0; i <= 24; i++) {
        c.moveTo(mx + (i * u) / 2, y0);
        c.lineTo(mx + (i * u) / 2, y0 + mh);
      }
      for (let i = 0; i <= 16; i++) {
        c.moveTo(mx, y0 + (i * v) / 2);
        c.lineTo(mx + mw, y0 + (i * v) / 2);
      }
      c.stroke();
      const su = Lamina.contorno;
      Lamina.contorno = false;
      for (const z of M.zonas) {
        const x = mx + z.x * u + 4,
          y = y0 + z.y * v + 4,
          w = z.w * u - 8,
          h = z.h * v - 8,
          ab = e.abiertas.includes(z.n),
          pe = e.perdidas.includes(z.n),
          nu = e.nueva === z.n;
        Lamina.anima(c, 'caja', x, y, w, h, () => {
          c.fillStyle = pe ? '#4a1d1a' : nu ? C.laton : ab ? '#fff1dc' : '#1d4f78';
          c.fillRect(x, y, w, h);
          if (!ab && !pe) {
            // candado
            c.fillStyle = 'rgba(255,255,255,.55)';
            const k = Math.min(w, h) * 0.13,
              cx = x + w / 2,
              cy = y + h * 0.62;
            c.fillRect(cx - k, cy - k * 0.4, k * 2, k * 1.5);
            c.strokeStyle = 'rgba(255,255,255,.55)';
            c.lineWidth = k * 0.4;
            c.beginPath();
            c.arc(cx, cy - k * 0.4, k * 0.65, Math.PI, 0);
            c.stroke();
          }
          if (pe) {
            c.strokeStyle = C.rojo;
            c.lineWidth = 9;
            c.beginPath();
            c.moveTo(x + 8, y + 8);
            c.lineTo(x + w - 8, y + h - 8);
            c.moveTo(x + w - 8, y + 8);
            c.lineTo(x + 8, y + h - 8);
            c.stroke();
          }
          const nom = z.n.replace(/^(el|la|los|las) /, '');
          let s2 = 21;
          c.font = `800 ${s2}px ${Lamina.letraTexto}`;
          while (c.measureText(nom).width > w - 12 && s2 > 11) c.font = `800 ${--s2}px ${Lamina.letraTexto}`;
          c.fillStyle = ab && !pe ? C.tinta : '#fff';
          c.textAlign = 'center';
          c.fillText(nom[0].toUpperCase() + nom.slice(1), x + w / 2, y + s2 + 5);
          c.textAlign = 'left';
        });
        // gente y cruces
        const g = e.gente.filter(q => q[1] === z.n).map(q => [q[0], 0]),
          d = e.cruces.filter(q => q[0] !== undefined && q[1] === z.n).map(q => [q[0], 1]),
          l = [...g, ...d];
        if (!l.length || pe) continue;
        const top = y + 32,
          hh = h - 38,
          nc = Math.max(1, Math.min(l.length, Math.ceil(Math.sqrt((l.length * w) / Math.max(hh, 20))))),
          nf = Math.ceil(l.length / nc),
          r = Math.min(34, (w / nc) * 0.44, (hh / nf) * 0.44);
        l.forEach(([id, m], i) => {
          const f = Math.floor(i / nc),
            en = f === nf - 1 ? l.length - f * nc : nc;
          Lamina.medallon(
            c,
            id,
            x + w / 2 + ((i % nc) - (en - 1) / 2) * r * 2.25,
            top + hh / 2 + (f - (nf - 1) / 2) * r * 2.2,
            r * 0.9,
            {
              gris: m,
              cruz: m,
              aro: e.pro === id ? C.rojo : undefined
            }
          );
        });
      }
      // texto, pista del cerebro y nota del cuaderno
      const tx = V ? 34 : mx + mw + 30,
        tw = V ? A - 68 : A - tx - 36,
        ty = V ? y0 + mh + 28 : y0 - 6,
        fin = Lamina.alto0 - 66,
        cajas = [[e.text, '#fffaf0', C.tinta, e.text.length + 60]];
      if (e.negra) cajas.push([`**Sobre el cerebro del juego.** ${e.negra}`, '#2b1024', C.papel, e.negra.length + 40]);
      if (e.nota)
        cajas.push([
          `**${Lamina.clase[e.nota.id].name}**: «${e.nota.t.replace(/\.$/, '')}».`,
          C.laton,
          C.tinta,
          e.nota.t.length + 40,
          e.nota.id
        ]);
      const tot = cajas.reduce((a, b) => a + Math.max(b[3], 90), 0),
        alto = fin - ty - (cajas.length - 1) * 16;
      let y = ty;
      for (const [q, bg, col, n, quien] of cajas) {
        const h = ex ? (alto * Math.max(n, 90)) / tot : Math.min(alto, V ? alto : 420),
          f = quien === undefined ? 0 : Math.min(h - 24, 110);
        Lamina.caja(c, tx, y, tw - 6, h - 8, bg, C.tinta);
        if (f) Lamina.retrato(c, quien, tx + 14, y + (h - f) / 2 - 2, f * 0.86, f - 8, { luz: 0 });
        Lamina.parrafo(c, q, tx + 22 + f, y + 8, tw - 52 - f, h - 28, {
          max: V ? 34 : 32,
          col,
          neg: bg === '#2b1024' ? C.laton : C.rojo2
        });
        y += h + 16;
      }
      Lamina.contorno = su;
    },
    // Ratos: hasta cuatro escenas pequeñas en una lámina
    ratos(c, e) {
      const V = Lamina.enVertical,
        A = Lamina.ancho0,
        n = e.ratos.length,
        t = Lamina.titulo(c, e.title, 44, V ? 92 : 78, A - 88, V ? 60 : 54, Lamina.color.laton),
        y0 = (V ? 92 : 78) + t.h - t.s * 0.5,
        col = V || n < 2 ? 1 : n === 2 ? 1 : 2,
        f = Math.ceil(n / col),
        w = (A - 84 - (col - 1) * 24) / col,
        h = Math.min(V ? 330 : 320, (Lamina.alto0 - y0 - 58) / f);
      e.ratos.forEach((q, i) => {
        const x = 42 + (i % col) * (w + 24),
          y = y0 + Math.floor(i / col) * h,
          hh = h - 24,
          som = q.s > 0 ? '#0f7072' : q.s < 0 ? Lamina.color.rojo : Lamina.color.tinta;
        Lamina.caja(c, x, y, w - 8, hh, '#fffaf0', som);
        const k = q.who.length,
          r = Math.min(hh - 30, k > 2 ? w * 0.145 : k > 1 ? w * 0.19 : w * 0.28, 170);
        q.who.forEach((id, j) =>
          Lamina.retrato(c, id, x + 14 + j * r * 0.94, y + 14, r * 0.9, Math.min(hh - 32, r * 1.25), { luz: 0 })
        );
        if (q.s && k === 2) Lamina.signoRelacion(c, x + 14 + r * 0.93, y + Math.min(hh - 32, r * 1.25) + 2, q.s, 17);
        const tx = x + 30 + k * r * 0.94,
          tw = w - (tx - x) - 30,
          cab = q.est ? 40 : 0;
        if (cab) Lamina.parrafo(c, `**${q.est}**`, tx, y + 10, tw, 38, { max: 27, neg: som, arriba: 1 });
        Lamina.parrafo(c, q.t, tx, y + 8 + cab, tw, hh - 22 - cab, {
          max: V ? 32 : 30,
          neg: Lamina.color.tinta,
          arriba: cab ? 1 : 0
        });
      });
    },
    // Autopsia: la víctima en el centro y una etiqueta por cada pista
    autopsia(c, e) {
      const V = Lamina.enVertical,
        A = Lamina.ancho0,
        id = e.who[0],
        n = e.hall.length,
        C = Lamina.color,
        pw = V ? 250 : 300,
        t = Lamina.titulo(c, e.title, V ? 320 : 56, V ? 110 : 84, V ? A - 370 : A - 112, V ? 58 : 52, C.rojo),
        py = V ? 60 : 112;
      Lamina.retrato(c, id, V ? 46 : 56, py, pw, V ? 260 : 400, { gris: 1 });
      Lamina.nombre(c, id, (V ? 46 : 56) + pw / 2, py + (V ? 260 : 400) + 38, pw, C.tinta);
      const cx = V ? 320 : 56,
        cy = V ? 110 + t.h - t.s * 0.3 : 572;
      Lamina.parrafo(
        c,
        `**${e.causa}.** Compara esto con las fichas. Una de estas pistas puede ser una trampa.`,
        cx,
        cy,
        V ? A - 370 : pw + 10,
        V ? 320 - cy : 150,
        {
          max: V ? 28 : 26,
          neg: C.rojo2,
          arriba: 1
        }
      );
      const x = V ? 46 : 400,
        y0 = V ? 384 : 108,
        w = V ? A - 92 : A - x - 50,
        col = 1,
        h = Math.min(V ? 190 : 150, (Lamina.alto0 - y0 - 76) / Math.ceil(n / col));
      e.hall.forEach(([a, b], i) => {
        const y = y0 + i * h;
        Lamina.caja(c, x, y, w - 6, h - 16, i % 2 ? '#fff1dc' : '#ffe4a3', C.tinta);
        Lamina.anima(c, 'luz', x + 10, y + 8, 40, 40, () => {
          c.fillStyle = C.rojo;
          c.beginPath();
          c.arc(x + 32, y + (h - 16) / 2, 20, 0, 7);
          c.fill();
          c.fillStyle = C.papel;
          c.font = `22px ${Lamina.letraTitulo}`;
          c.textAlign = 'center';
          c.fillText(i + 1, x + 32, y + (h - 16) / 2 + 8);
          c.textAlign = 'left';
        });
        Lamina.parrafo(c, `**${a}.** ${b}`, x + 66, y + 4, w - 96, h - 28, { max: V ? 31 : 29, neg: C.rojo2 });
      });
    },
    // Quién lleva la historia
    prota(c, e) {
      const V = Lamina.enVertical,
        A = Lamina.ancho0,
        [id, viejo] = e.who,
        p = Lamina.clase[id],
        C = Lamina.color;
      Lamina.poligono(
        c,
        V
          ? [
              [0, 520],
              [A, 400],
              [A, 860],
              [0, 980]
            ]
          : [
              [0, 420],
              [A, 250],
              [A, 640],
              [0, 760]
            ],
        C.rojo
      );
      const w = V ? 480 : 420,
        h = V ? 560 : 560,
        x = V ? (A - w) / 2 : 80,
        y = V ? 190 : 120;
      Lamina.retrato(c, id, x, y, w, h, { sombra: C.laton });
      if (viejo !== undefined) Lamina.retrato(c, viejo, V ? 40 : 30, y + h - 190, 150, 170, { gris: 1, cruz: 1, luz: 0 });
      Lamina.etiqueta(c, e.title, V ? 46 : 560, V ? 50 : 70, V ? 48 : 42, 'negro');
      const tx = V ? 50 : 560,
        tt = Lamina.titulo(c, p.name, tx, V ? 830 : 220, V ? A - 100 : 590, V ? 78 : 76, C.papel),
        y1 = (V ? 830 : 220) + tt.h - tt.s * 0.4,
        fi = [
          rolDe(p),
          forma(Contenido.caracteres[p.pers].nombre, p.g).toLowerCase(),
          ...p.apt.map(k => forma(Contenido.aptitudes[k].nombre, p.g).toLowerCase())
        ]
          .filter(Boolean)
          .join(', ');
      Lamina.caja(c, tx - 4, y1, V ? A - 92 : 580, Lamina.alto0 - y1 - 80, '#fffaf0', C.tinta);
      Lamina.parrafo(c, `${e.text} **${fi}.**`, tx + 30, y1 + 10, V ? A - 164 : 510, Lamina.alto0 - y1 - 110, {
        max: 36,
        neg: C.rojo2
      });
    },
    // Lo que se ve la tarde del crimen: una ficha por persona
    tarde(c, e) {
      const V = Lamina.enVertical,
        t = Lamina.titulo(c, e.title, 50, V ? 100 : 84, Lamina.ancho0 - 100, V ? 62 : 56, Lamina.color.laton),
        y0 = (V ? 100 : 84) + t.h - t.s * 0.55;
      Lamina.parrafo(c, e.text, 54, y0, Lamina.ancho0 - 108, V ? 90 : 50, {
        col: Lamina.color.papel,
        max: V ? 34 : 30,
        arriba: 1
      });
      const col = V ? 1 : 2,
        f = Math.ceil(e.rows.length / col),
        y1 = y0 + (V ? 104 : 62),
        h = Math.min(V ? 235 : 300, (Lamina.alto0 - y1 - 62) / f),
        w = (Lamina.ancho0 - 100 - (col - 1) * 26) / col,
        rw = Math.min(h * 0.72, V ? 160 : 170);
      e.rows.forEach(([id, tx], i) => {
        const x = 50 + (i % col) * (w + 26),
          y = y1 + Math.floor(i / col) * h;
        Lamina.caja(c, x, y, w - 8, h - 26, '#fffaf0', i % 2 ? Lamina.color.rojo : Lamina.color.tinta);
        Lamina.retrato(c, id, x + 16, y + 14, rw, h - 56, { luz: 0 });
        Lamina.parrafo(c, `**${Lamina.clase[id].name}**`, x + rw + 36, y + 12, w - rw - 64, 40, {
          max: 28,
          neg: Lamina.color.rojo2,
          arriba: 1
        });
        Lamina.parrafo(c, tx, x + rw + 36, y + 54, w - rw - 64, h - 96, { max: V ? 34 : 33, neg: Lamina.color.tinta, arriba: 1 });
      });
    },
    // Una decisión: quién pregunta, qué pasa y las dos salidas
    decide(c, e) {
      const V = Lamina.enVertical,
        A = Lamina.ancho0,
        t = Lamina.titulo(
          c,
          e.title,
          50,
          V ? 100 : 90,
          A - 100,
          V ? 66 : 60,
          e.ph === 'rojo' ? Lamina.color.laton : Lamina.color.rojo
        ),
        y0 = (V ? 100 : 90) + t.h - t.s * 0.5,
        n = e.who.length,
        hr = V ? 400 : 330,
        rw = V ? Math.min(330, (A - 100 - (n - 1) * 24) / n) : Math.min(250, (560 - (n - 1) * 20) / n);
      e.who.forEach((id, i) => {
        const x = (V ? (A - n * rw - (n - 1) * 24) / 2 : 56) + i * (rw + (V ? 24 : 20));
        Lamina.retrato(c, id, x, y0, rw, hr - 46, {});
        Lamina.nombre(c, id, x + rw / 2, y0 + hr - 8, rw, e.ph === 'rojo' ? Lamina.color.papel : Lamina.color.tinta);
      });
      const qx = V ? 46 : 56 + n * rw + (n - 1) * 20 + 36,
        qy = V ? y0 + hr + 24 : y0,
        qw = A - qx - 54,
        qh = V ? 270 : hr - 30;
      Lamina.caja(c, qx, qy, qw, qh, '#fffaf0', Lamina.color.tinta);
      Lamina.parrafo(c, e.text, qx + 30, qy + 12, qw - 64, qh - 28, { max: 40, neg: Lamina.color.rojo2 });
      const oy = V ? qy + qh + 34 : y0 + hr + 26,
        oh = V ? (Lamina.alto0 - oy - 76) / 2 : Lamina.alto0 - oy - 76;
      e.ops.forEach((o, i) => {
        const ow = V ? A - 100 : (A - 130) / 2,
          x = V ? 46 : 50 + i * (ow + 26),
          y = V ? oy + i * oh : oy;
        Lamina.caja(c, x, y, ow, oh - (V ? 24 : 0), i ? Lamina.color.papel : Lamina.color.laton, Lamina.color.tinta);
        Lamina.parrafo(c, `**${o}**`, x + 30, y + 8, ow - 64, oh - (V ? 42 : 20), { max: 42, neg: Lamina.color.tinta });
      });
    },
    tablaP(c, e) {
      const t = Lamina.titulo(
          c,
          e.title,
          50,
          Lamina.enVertical ? 100 : 84,
          Lamina.ancho0 - 100,
          Lamina.enVertical ? 60 : 54,
          Lamina.color.rojo
        ),
        y0 = (Lamina.enVertical ? 100 : 84) + t.h - t.s * 0.6,
        ht = Lamina.enVertical ? 250 : 130;
      Lamina.caja(c, 46, y0, Lamina.ancho0 - 100, ht, '#fffaf0', Lamina.color.tinta);
      Lamina.parrafo(c, e.text, 80, y0 + 8, Lamina.ancho0 - 164, ht - 14, {
        max: Lamina.enVertical ? 36 : 33,
        neg: Lamina.color.rojo2
      });
      const col = Lamina.enVertical ? 1 : e.rows.length > 2 ? 2 : 1,
        f = Math.ceil(e.rows.length / col),
        y1 = y0 + ht + 34,
        h = Math.min(Lamina.enVertical ? 190 : 170, (Lamina.alto0 - y1 - 60) / f),
        w = (Lamina.ancho0 - 100 - (col - 1) * 30) / col;
      e.rows.forEach(([id, tx], i) => {
        const x = 50 + (i % col) * (w + 30),
          y = y1 + Math.floor(i / col) * h;
        Lamina.caja(c, x, y, w - 8, h - 26, i % 2 ? Lamina.color.papel : Lamina.color.laton, Lamina.color.tinta);
        Lamina.retrato(c, id, x + 14, y + 10, h - 50, h - 46, { luz: 0 });
        Lamina.anima(c, 'texto', x + h - 20, y, w - h, h, () => {
          c.fillStyle = Lamina.color.tinta;
          const sw = Lamina.contorno;
          Lamina.contorno = false;
          let s = 27;
          c.font = `700 ${s}px ${Lamina.letraTexto}`;
          while (c.measureText(Lamina.clase[id].name).width > w - h - 20 && s > 14) c.font = `700 ${--s}px ${Lamina.letraTexto}`;
          c.fillText(Lamina.clase[id].name, x + h - 16, y + h * 0.3);
          s = Lamina.enVertical ? 42 : 36;
          c.font = `800 ${s}px ${Lamina.letraTexto}`;
          while (c.measureText(tx).width > w - h - 20 && s > 16) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
          c.fillStyle = Lamina.color.rojo2;
          c.fillText(tx, x + h - 16, y + h * 0.62);
          Lamina.contorno = sw;
        });
      });
    },
    grupal(c, e) {
      const t = Lamina.titulo(c, e.title, 50, Lamina.enVertical ? 100 : 84, Lamina.ancho0 - 100, 54, Lamina.color.rojo),
        y = (Lamina.enVertical ? 100 : 84) + t.h - t.s * 0.5,
        h = Lamina.alto0 - y - (Lamina.enVertical ? 330 : 236);
      Lamina.anima(c, 'foto', 60, y, Lamina.ancho0 - 120, h, () => {
        c.save();
        c.translate(Lamina.ancho0 / 2, y + h / 2);
        c.rotate(-0.012);
        c.fillStyle = 'rgba(20,5,10,.45)';
        c.fillRect(-Lamina.ancho0 / 2 + 74, -h / 2 + 16, Lamina.ancho0 - 124, h);
        c.fillStyle = '#fffaf0';
        c.fillRect(-Lamina.ancho0 / 2 + 60, -h / 2, Lamina.ancho0 - 120, h);
        c.fillStyle = '#3b2a20';
        c.fillRect(-Lamina.ancho0 / 2 + 78, -h / 2 + 18, Lamina.ancho0 - 156, h - 36);
        c.restore();
      });
      Lamina.rejilla(c, e.fotos, 92, y + 26, Lamina.ancho0 - 184, h - 52, (id, x, a, w, hh) => {
        Lamina.retrato(c, id, x + 6, a + 4, w - 12, hh - 38, { luz: 0, k: 0, filtro: 'sepia(.55)' });
        Lamina.nombre(c, id, x + w / 2, a + hh - 9, w * 0.96, Lamina.color.papel);
      });
      Lamina.caja(
        c,
        56,
        Lamina.alto0 - (Lamina.enVertical ? 300 : 206),
        Lamina.ancho0 - 116,
        Lamina.enVertical ? 226 : 140,
        '#fffaf0',
        Lamina.color.tinta
      );
      Lamina.parrafo(
        c,
        e.text,
        92,
        Lamina.alto0 - (Lamina.enVertical ? 292 : 198),
        Lamina.ancho0 - 188,
        Lamina.enVertical ? 206 : 122,
        { max: 38, neg: Lamina.color.rojo2 }
      );
    },
    mesa(c, e) {
      const t = Lamina.titulo(c, e.title, 50, Lamina.enVertical ? 100 : 84, Lamina.ancho0 - 100, 54, Lamina.color.rojo),
        n = e.sitios.length,
        cx = Lamina.enVertical ? 450 : 350,
        cy = Lamina.enVertical ? 530 : 430,
        rx = Lamina.enVertical ? 320 : 245,
        ry = Lamina.enVertical ? 300 : 245,
        s = Math.min(124, 760 / n);
      Lamina.anima(c, 'signo', cx - 180, cy - 180, 360, 360, () => {
        c.fillStyle = 'rgba(20,5,10,.4)';
        c.beginPath();
        c.ellipse(cx + 8, cy + 14, rx * 0.62, ry * 0.62, 0, 0, 7);
        c.fill();
        c.fillStyle = '#fffaf0';
        c.strokeStyle = Lamina.color.tinta;
        c.lineWidth = 8;
        c.beginPath();
        c.ellipse(cx, cy, rx * 0.62, ry * 0.62, 0, 0, 7);
        c.fill();
        c.stroke();
        c.fillStyle = Lamina.color.laton;
        c.beginPath();
        c.arc(cx, cy, 46, 0, 7);
        c.fill();
        c.fillStyle = Lamina.color.rojo;
        c.beginPath();
        c.arc(cx, cy, 24, 0, 7);
        c.fill();
        for (let i = 0; i < n; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
          c.fillStyle = '#e8d9bd';
          c.beginPath();
          c.arc(cx + Math.cos(a) * rx * 0.46, cy + Math.sin(a) * ry * 0.46, 24, 0, 7);
          c.fill();
        }
      });
      e.sitios.forEach((id, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n,
          x = cx + Math.cos(a) * rx,
          y = cy + Math.sin(a) * ry,
          v = id === e.vic;
        Lamina.retrato(c, id, x - s / 2, y - s / 2, s, s, {
          luz: 0,
          k: 0,
          gris: v,
          cruz: v,
          sombra: v ? Lamina.color.rojo : Lamina.color.tinta
        });
        Lamina.nombre(c, id, x, y + s / 2 + 26, s * 1.5, Lamina.color.papel);
      });
      if (Lamina.enVertical) {
        Lamina.caja(c, 44, 960, Lamina.ancho0 - 94, 170, '#fffaf0', Lamina.color.tinta);
        Lamina.parrafo(c, e.text, 80, 968, Lamina.ancho0 - 166, 152, { max: 40, neg: Lamina.color.rojo2 });
      } else {
        Lamina.caja(c, 690, 150, 450, 530, '#fffaf0', Lamina.color.tinta);
        Lamina.parrafo(c, e.text, 724, 166, 386, 498, { max: 42, neg: Lamina.color.rojo2 });
      }
    },
    recorte(c, e) {
      const t = Lamina.titulo(c, e.title, 50, Lamina.enVertical ? 100 : 84, Lamina.ancho0 - 100, 54, Lamina.color.rojo),
        im = Lamina.fotos[e.de],
        x = Lamina.enVertical ? 130 : 60,
        y = Lamina.enVertical ? 180 : 130,
        w = Lamina.enVertical ? 640 : 560,
        h = Lamina.enVertical ? 520 : 560;
      Lamina.anima(c, 'foto', x, y, w, h, () => {
        c.fillStyle = 'rgba(20,5,10,.45)';
        c.fillRect(x + 12, y + 16, w, h);
        c.fillStyle = '#1b0f12';
        c.fillRect(x, y, w, h);
        if (!im) return;
        if (e.modo === 'trozo') {
          c.fillStyle = '#e8d9bd';
          c.fillRect(x, y, w, h);
          const sh = im.height * 0.2,
            sy = im.height * 0.24,
            hh = h * 0.46,
            yy = y + h * 0.27;
          c.save();
          c.beginPath();
          c.moveTo(x + 30, yy);
          for (let i = 1; i <= 14; i++) c.lineTo(x + 30 + ((w - 60) * i) / 14, yy + (i % 2 ? 16 : -6));
          for (let i = 14; i >= 0; i--) c.lineTo(x + 30 + ((w - 60) * i) / 14, yy + hh + (i % 2 ? -18 : 8));
          c.closePath();
          c.save();
          c.shadowColor = 'rgba(0,0,0,.5)';
          c.shadowBlur = 20;
          c.fillStyle = '#fff';
          c.fill();
          c.restore();
          c.clip();
          const sw = Math.min(im.width, (sh * (w - 60)) / hh);
          c.drawImage(im, (im.width - sw) / 2, sy, sw, sh, x + 30, yy - 10, w - 60, hh + 24);
          c.restore();
        } else if (e.modo === 'pixel') {
          const k = document.createElement('canvas');
          k.width = 15;
          k.height = Math.round((15 * h) / w);
          const z = k.getContext('2d'),
            s = Math.max(k.width / im.width, k.height / im.height);
          z.drawImage(im, (k.width - im.width * s) / 2, (k.height - im.height * s) * 0.25, im.width * s, im.height * s);
          c.save();
          c.imageSmoothingEnabled = false;
          c.filter = 'contrast(1.15)';
          c.drawImage(k, x + 14, y + 14, w - 28, h - 28);
          c.restore();
          c.fillStyle = 'rgba(0,0,0,.25)';
          for (let i = y + 14; i < y + h - 14; i += 8) c.fillRect(x + 14, i, w - 28, 3);
          c.fillStyle = Lamina.color.rojo;
          c.beginPath();
          c.arc(x + 46, y + 46, 12, 0, 7);
          c.fill();
          c.font = `700 26px ${Lamina.letraTexto}`;
          c.fillStyle = '#fff';
          c.fillText('REC', x + 68, y + 55);
        } else {
          c.save();
          c.beginPath();
          c.rect(x + 60, y + 14, w - 120, h - 28);
          c.clip();
          c.filter = 'invert(1) sepia(.5) hue-rotate(160deg)';
          const s = Math.max((w - 120) / im.width, (h - 28) / im.height);
          c.drawImage(im, x + w / 2 - (im.width * s) / 2, y + 14 + (h - 28 - im.height * s) * 0.25, im.width * s, im.height * s);
          c.restore();
          c.fillStyle = Lamina.color.papel;
          for (let i = 0; i < 9; i++) {
            c.fillRect(x + 20, y + 24 + (i * h) / 9, 24, h / 9 - 24);
            c.fillRect(x + w - 44, y + 24 + (i * h) / 9, 24, h / 9 - 24);
          }
        }
      });
      if (Lamina.enVertical) {
        Lamina.caja(c, 44, 760, Lamina.ancho0 - 94, 360, '#fffaf0', Lamina.color.tinta);
        Lamina.parrafo(c, e.text, 82, 774, Lamina.ancho0 - 168, 330, { max: 42, neg: Lamina.color.rojo2 });
      } else {
        Lamina.caja(c, 660, 150, 480, 520, '#fffaf0', Lamina.color.tinta);
        Lamina.parrafo(c, e.text, 696, 166, 412, 486, { max: 40, neg: Lamina.color.rojo2 });
      }
    },
    codigo(c, e) {
      const t = Lamina.titulo(c, e.title, 50, Lamina.enVertical ? 100 : 84, Lamina.ancho0 - 100, 54, Lamina.color.rojo),
        y = Lamina.enVertical ? 200 : 130,
        h = Lamina.enVertical ? 420 : 310,
        m = e.modo === 'reves';
      Lamina.anima(c, 'foto', 70, y, Lamina.ancho0 - 140, h, () => {
        c.save();
        c.translate(Lamina.ancho0 / 2, y + h / 2);
        c.rotate(m ? 0 : -0.02);
        const w = Lamina.ancho0 - 150;
        c.fillStyle = 'rgba(20,5,10,.45)';
        c.fillRect(-w / 2 + 12, -h / 2 + 16, w, h);
        c.fillStyle = m ? '#a9c9d4' : '#fffaf0';
        c.fillRect(-w / 2, -h / 2, w, h);
        if (m) {
          c.strokeStyle = Lamina.color.tinta;
          c.lineWidth = 16;
          c.strokeRect(-w / 2, -h / 2, w, h);
          c.fillStyle = 'rgba(255,255,255,.35)';
          for (let i = 0; i < 26; i++) {
            c.beginPath();
            c.ellipse(-w / 2 + 40 + (i * (w - 80)) / 26, h / 2 - 40 - (i % 5) * 20, 6, 26, 0, 0, 7);
            c.fill();
          }
        } else {
          c.fillStyle = '#e8d9bd';
          for (let i = 1; i < 6; i++) c.fillRect(-w / 2, -h / 2 + (i * h) / 6, w, 3);
        }
        let s = Lamina.enVertical ? 150 : 170;
        const tx = m ? [...e.cifra].reverse().join('') : e.cifra;
        c.font = `${s}px ${Lamina.letraTitulo}`;
        while (c.measureText(tx).width > w - 90 && s > 30) c.font = `${(s -= 3)}px ${Lamina.letraTitulo}`;
        if (m) c.scale(-1, 1);
        c.fillStyle = m ? '#3d6675' : Lamina.color.tinta;
        c.textAlign = 'center';
        c.fillText(tx, 0, s * 0.36);
        c.textAlign = 'left';
        c.restore();
      });
      const y2 = y + h + 44;
      Lamina.caja(c, 56, y2, Lamina.ancho0 - 116, Lamina.alto0 - y2 - 76, Lamina.color.laton, Lamina.color.tinta);
      Lamina.parrafo(c, e.text, 94, y2 + 8, Lamina.ancho0 - 192, Lamina.alto0 - y2 - 100, { max: 42, neg: Lamina.color.rojo2 });
    },
    bandos(c, e) {
      Lamina.titulo(c, e.title, Lamina.ancho0 / 2, 96, Lamina.ancho0 - 100, 58, Lamina.color.papel, { al: 'center' });
      const m = (Lamina.ancho0 - 100) / 2;
      [
        [e.a, 40, Lamina.color.laton],
        [e.b, Lamina.ancho0 - 40 - m, Lamina.color.papel]
      ].forEach(([[t, ids], x, col]) => {
        Lamina.caja(c, x, 150, m, Lamina.alto0 - 230, col, Lamina.color.tinta);
        Lamina.parrafo(c, `**${t}**`, x + 46, 160, m - 86, 100, { max: 38, neg: Lamina.color.tinta });
        Lamina.rejilla(c, ids, x + 16, 268, m - 36, Lamina.alto0 - 370, (id, a, b, w, h) => {
          Lamina.retrato(c, id, a + w * 0.1, b + 4, w * 0.8, h - 42, { luz: 0 });
          Lamina.nombre(c, id, a + w / 2, b + h - 10, w * 0.94, Lamina.color.tinta);
        });
      });
      Lamina.poligono(
        c,
        [
          [Lamina.ancho0 / 2 - 14, 130],
          [Lamina.ancho0 / 2 + 40, 130],
          [Lamina.ancho0 / 2 + 14, Lamina.alto0 / 2 - 20],
          [Lamina.ancho0 / 2 + 44, Lamina.alto0 / 2 - 20],
          [Lamina.ancho0 / 2 - 34, Lamina.alto0 - 90],
          [Lamina.ancho0 / 2 - 6, Lamina.alto0 / 2 + 50],
          [Lamina.ancho0 / 2 - 40, Lamina.alto0 / 2 + 50]
        ],
        Lamina.color.tinta
      );
    },
    tabla(c, e) {
      Lamina.cadenaMuertes(c, e.title, e.cadena);
    },
    titulo(c, e) {
      const j = e.juicio;
      if (j) {
        Lamina.campano(c, 600, 250, 1.05, 1);
        Lamina.poligono(
          c,
          [
            [0, 470],
            [Lamina.ancho0, 410],
            [Lamina.ancho0, 690],
            [0, 730]
          ],
          Lamina.color.tinta
        );
        Lamina.titulo(c, e.title, 600, 590, 1080, 120, Lamina.color.laton, { al: 'center', min: 0.25 });
        let s = 38;
        c.font = `700 ${s}px ${Lamina.letraTexto}`;
        while (c.measureText(e.text).width > 1080 && s > 20) c.font = `700 ${--s}px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.papel;
        c.textAlign = 'center';
        c.fillText(e.text, 600, 662);
        c.textAlign = 'left';
      } else {
        Lamina.campano(c, 930, 400, 1.65, e.ph === 'negro');
        Lamina.poligono(
          c,
          [
            [0, 300],
            [760, 250],
            [700, 610],
            [0, 640]
          ],
          e.ph === 'negro' ? Lamina.color.rojo : Lamina.color.tinta
        );
        Lamina.titulo(c, e.title, 60, 400, 600, 78, Lamina.color.papel);
        const t = e.text;
        Lamina.parrafo(c, t, 62, 430, 590, 160, { col: Lamina.color.laton, max: 52 });
      }
    },
    escena(c, e) {
      e.who.length >= 2 ? Lamina.variasPersonas(c, e) : Lamina.unaPersona(c, e, { gris: e.who.length && e.estado[e.who[0]] });
    },
    debate(c, e) {
      const id = e.who[0];
      Lamina.retrato(c, id, 700, 50, 440, 560, { oscuro: 1, sombra: Lamina.color.tinta });
      Lamina.nombre(c, id, 920, 660, 400, Lamina.color.papel);
      if (e.contra !== undefined) {
        Lamina.retrato(c, e.contra, 70, 500, 180, 220, { sombra: Lamina.color.tinta });
        c.font = `700 26px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.papel;
        c.fillText('Contra', 280, 640);
        c.font = `800 32px ${Lamina.letraTexto}`;
        let s = 32;
        while (c.measureText(Lamina.clase[e.contra].name).width > 390 && s > 16) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
        c.fillText(Lamina.clase[e.contra].name, 280, 680);
      }
      const t = Lamina.titulo(c, e.title, 60, 105, 610, 52, Lamina.color.laton),
        y = 105 + t.h - t.s * 0.4,
        h = (e.contra !== undefined ? 470 : 690) - y;
      Lamina.caja(c, 56, y, 620, h, Lamina.color.papel, Lamina.color.tinta);
      Lamina.poligono(
        c,
        [
          [668, y + h * 0.4],
          [735, y + h * 0.5],
          [668, y + h * 0.62]
        ],
        Lamina.color.papel
      );
      Lamina.parrafo(c, e.text, 92, y + 14, 550, h - 28, { neg: Lamina.color.rojo2, max: 48 });
    },
    acusa(c, e) {
      Lamina.titulo(c, e.title, 600, 110, 1080, 74, Lamina.color.papel, { al: 'center' });
      Lamina.rejilla(c, e.cand, 60, 150, 1080, 510, (id, x, y, w, h) => {
        Lamina.retrato(c, id, x + w * 0.1, y + 8, w * 0.8, h - 52, {});
        Lamina.nombre(c, id, x + w / 2, y + h - 12, w * 0.92, Lamina.color.papel);
      });
      Lamina.parrafo(c, e.text, 60, 680, 1080, 60, { col: Lamina.color.laton, max: 32 });
    },
    luces(c, e) {
      Lamina.titulo(c, e.title, 60, 100, 1080, 62, Lamina.color.laton);
      Lamina.rejilla(
        c,
        Lamina.clase.map(p => p.id),
        50,
        130,
        1100,
        530,
        (id, x, y, w, h) => {
          const t = Math.min(w, h - 34);
          Lamina.luz(c, id, x + w / 2, y + t * 0.47, t * 0.33, !e.estado[id]);
          Lamina.nombre(
            c,
            id,
            x + w / 2,
            y + t * 0.47 + t * 0.33 + Math.min(34, h * 0.2),
            w * 0.94,
            e.estado[id] ? '#8d7a7e' : Lamina.color.papel
          );
        }
      );
      Lamina.parrafo(c, e.text, 60, 672, 1080, 72, { col: Lamina.color.papel, max: 34 });
    },
    luz(c, e) {
      const id = e.who[0];
      Lamina.retrato(c, id, 60, 90, 340, 420, { gris: 1, oscuro: 1, luz: 0 });
      Lamina.luz(c, id, 640, 290, 150, false);
      c.strokeStyle = '#8d7a7e';
      c.lineWidth = 9;
      c.lineCap = 'round';
      for (const [a, b] of [
        [600, 0],
        [650, -14]
      ]) {
        c.globalAlpha = 0.55;
        c.beginPath();
        c.moveTo(a, 118);
        c.bezierCurveTo(a - 34, 84 + b, a + 38, 60 + b, a, 24 + b);
        c.stroke();
      }
      c.globalAlpha = 1;
      c.lineCap = 'butt';
      const t = Lamina.titulo(c, e.title, 830, 230, 330, 52, Lamina.color.laton);
      Lamina.parrafo(c, e.text, 830, 230 + t.h - t.s * 0.5, 320, 250, { col: Lamina.color.papel, max: 36, arriba: 1 });
      Lamina.nombre(c, id, 230, 556, 340, Lamina.color.papel);
      const n = Lamina.clase.length,
        f = n > 14 ? 2 : 1,
        k = Math.ceil(n / f),
        s = Math.min(84, 1080 / k);
      Lamina.clase.forEach((p, i) =>
        Lamina.luz(
          c,
          p.id,
          60 + s / 2 + (i % k) * s,
          (f === 2 ? 622 : 660) + Math.floor(i / k) * s * 0.92,
          s * 0.36,
          !e.estado[p.id]
        )
      );
    },
    archivo(c, e) {
      const ne = e.ph === 'negro' || e.ph === 'rojo';
      c.save();
      c.translate(600, 400);
      c.rotate(-0.025);
      Lamina.poligono(
        c,
        [
          [-505, -300],
          [520, -320],
          [532, 330],
          [-515, 318]
        ],
        ne ? Lamina.color.rojo : Lamina.color.tinta
      );
      Lamina.poligono(
        c,
        [
          [-520, -318],
          [505, -335],
          [515, 312],
          [-530, 302]
        ],
        '#fffaf0'
      );
      c.fillStyle = '#e8d9bd';
      for (let y = -120; y < 290; y += 58) c.fillRect(-470, y, 930, 2);
      c.fillStyle = Lamina.color.laton;
      Lamina.poligono(
        c,
        [
          [-90, -352],
          [95, -360],
          [100, -312],
          [-85, -304]
        ],
        Lamina.color.laton
      );
      const t = Lamina.titulo(c, e.title, -470, -215, 930, 62, Lamina.color.rojo);
      Lamina.parrafo(c, e.text, -470, -215 + t.h - t.s * 0.4, 930, 440 - t.h, { max: 48, neg: Lamina.color.rojo2 });
      c.restore();
      if (e.who.length) {
        c.save();
        c.translate(1000, 610);
        c.rotate(0.06);
        Lamina.retrato(c, e.who[0], -80, -90, 160, 180, { luz: 0 });
        c.restore();
      }
    },
    parejas(c, e) {
      Lamina.titulo(c, e.title, 60, 92, 1080, 62, e.ph === 'papel' ? Lamina.color.rojo : Lamina.colorTexto(e.ph));
      const n = e.g.length,
        col = n > 12 ? 4 : n > 6 ? 3 : 2,
        fil = Math.ceil(n / col),
        w = 1080 / col,
        h = Math.min(190, 530 / fil),
        s = Math.min(h - 48, w * 0.38);
      e.g.forEach(([a, b], i) => {
        const x = 60 + (i % col) * w,
          y = 122 + Math.floor(i / col) * h,
          z = w * 0.86,
          x2 = x + z - s;
        Lamina.retrato(c, a, x, y, s, s, { luz: 0 });
        Lamina.retrato(c, b, x2, y, s, s, { luz: 0 });
        const m = x + z / 2,
          k = Math.min(20, (x2 - x - s) * 0.4),
          yy = y + s / 2;
        if (e.m === '>')
          Lamina.poligono(
            c,
            [
              [m - k, yy - k * 0.4],
              [m, yy - k * 0.4],
              [m, yy - k],
              [m + k, yy],
              [m, yy + k],
              [m, yy + k * 0.4],
              [m - k, yy + k * 0.4]
            ],
            Lamina.colorTexto(e.ph)
          );
        else {
          c.fillStyle = Lamina.colorTexto(e.ph);
          c.fillRect(m - k, yy - k * 0.22, k * 2, k * 0.44);
          c.fillRect(m - k * 0.22, yy - k, k * 0.44, k * 2);
        }
        const nw = Math.min(z * 0.45, s * 1.5);
        Lamina.nombre(c, a, x + s / 2, y + s + 32, nw, Lamina.colorTexto(e.ph));
        Lamina.nombre(c, b, x2 + s / 2, y + s + 32, nw, Lamina.colorTexto(e.ph));
      });
      Lamina.parrafo(c, e.text, 60, 676, 1080, 64, { col: Lamina.colorTexto(e.ph), neg: Lamina.colorTexto(e.ph), max: 32 });
    },
    mapa(c, e) {
      const f = e.filasP || [],
        n = f.length;
      Lamina.titulo(c, e.title, 70, 84, 420, 56, Lamina.color.rojo);
      Lamina.parrafo(c, e.text, 500, 40, 630, 50, { max: 26 });
      Lamina.mapaRelaciones(
        c,
        Lamina.clase.filter(p => !e.estado[p.id]).map(p => p.id),
        Lamina.lazosFuertes(e),
        40,
        100,
        n ? 740 : 1120,
        600,
        e.estado
      );
      Lamina.novedades(c, f, 800, 120, 340, 560, e);
      Lamina.leyenda(c, 70, 735);
    },
    muchos(c, e) {
      Lamina.titulo(c, e.title, 60, 90, 1080, 64, Lamina.color.rojo);
      Lamina.rejilla(c, e.who, 60, 120, 1080, 440, (id, x, y, w, h) => {
        Lamina.retrato(c, id, x + w * 0.1, y + 4, w * 0.8, h - 42, { gris: 1, cruz: 1, oscuro: 1 });
        Lamina.nombre(c, id, x + w / 2, y + h - 8, w * 0.94, Lamina.color.papel);
      });
      Lamina.caja(c, 56, 580, 1080, 160, Lamina.color.papel, Lamina.color.rojo);
      Lamina.parrafo(c, e.text, 96, 590, 1000, 138, { max: 38 });
    },
    normas(c, e) {
      Lamina.titulo(c, e.title, 70, 100, 1060, 60, Lamina.color.rojo);
      const h = Math.min(110, 600 / e.lista.length);
      e.lista.forEach((t, i) => {
        const y = 135 + i * h;
        Lamina.poligono(
          c,
          [
            [70, y + 14],
            [132, y + 10],
            [126, y + h - 18],
            [64, y + h - 14]
          ],
          Lamina.color.tinta
        );
        c.fillStyle = Lamina.color.laton;
        c.font = `36px ${Lamina.letraTitulo}`;
        c.textAlign = 'center';
        c.fillText(i + 1, 98, y + h / 2 + 12);
        c.textAlign = 'left';
        Lamina.parrafo(c, t, 160, y, 960, h, { max: 33 });
      });
    },
    cuerpo(c, e) {
      const id = e.who[0];
      Lamina.poligono(
        c,
        [
          [0, 560],
          [Lamina.ancho0, 120],
          [Lamina.ancho0, 470],
          [0, 800]
        ],
        Lamina.color.rojo
      );
      c.save();
      c.translate(330, 390);
      c.rotate(-0.06);
      Lamina.retrato(c, id, -230, -320, 460, 620, { gris: 1, cruz: 1, sombra: Lamina.color.laton });
      c.restore();
      const t = Lamina.titulo(c, e.title, 620, 200, 530, 70, Lamina.color.papel),
        y = 200 + t.h - t.s * 0.3;
      Lamina.caja(c, 616, y, 526, 670 - y, Lamina.color.papel, Lamina.color.tinta);
      const k = e.filas ? 150 : 0;
      Lamina.parrafo(c, e.text, 652, y + 16, 456, 638 - y - k, { neg: Lamina.color.rojo2, max: 40 });
      if (k) {
        c.fillStyle = Lamina.color.tinta;
        c.fillRect(652, 664 - k, 456, 4);
        Lamina.parrafo(c, Lamina.parteForense(e.filas), 652, 672 - k, 456, k - 14, { neg: Lamina.color.rojo2, max: 29 });
      }
    },
    expediente(c, e) {
      const con = e.who.length;
      if (con) {
        Lamina.retrato(c, e.who[0], 70, 130, 340, 470, { gris: 1 });
        Lamina.nombre(c, e.who[0], 238, 655, 360, Lamina.color.tinta);
      }
      Lamina.titulo(c, e.title, 70, 88, 1060, 52, Lamina.color.rojo);
      const x = con ? 480 : 70,
        w = 1130 - x,
        n = e.filas.length,
        h = Math.min(128, (e.text ? 460 : 570) / n);
      e.filas.forEach(([a, b], i) => {
        const y = 122 + i * h;
        c.font = `700 25px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.rojo2;
        c.fillText(a, x, y + 28);
        Lamina.parrafo(c, b[0].toUpperCase() + b.slice(1), x, y + 30, w, h - 36, { max: 38, arriba: 1 });
        c.fillStyle = Lamina.color.tinta;
        c.fillRect(x, y + h - 4, w, 3);
      });
      if (e.text) Lamina.parrafo(c, e.text, x, 600, w, 120, { max: 30, col: Lamina.color.rojo2 });
    },
    pistaIco(c, e, ne) {
      c.save();
      c.translate(300, 390);
      const fv = Lamina.huellaTexto(e.title) % 4,
        fc = ne ? Lamina.color.rojo : [Lamina.color.laton, '#5cc7bd', '#ff9d84', '#b9d65a'][Lamina.huellaTexto(e.text) % 4];
      Lamina.anima(c, 'foto', -240, -290, 480, 580, () => {
        if (fv === 1) {
          c.fillStyle = Lamina.color.tinta;
          c.beginPath();
          c.arc(10, 12, 262, 0, 7);
          c.fill();
          c.fillStyle = fc;
          c.beginPath();
          c.arc(0, 0, 255, 0, 7);
          c.fill();
        } else if (fv === 2) {
          const z = (k, f, d) =>
            Lamina.poligono(
              c,
              Array.from({ length: 28 }, (_, i) => {
                const a = (i * Math.PI) / 14,
                  rr = (i % 2 ? 0.82 : 1) * k;
                return [Math.cos(a) * rr + d, Math.sin(a) * rr + d];
              }),
              f
            );
          z(290, Lamina.color.tinta, 10);
          z(280, fc, 0);
        } else if (fv === 3) {
          Lamina.poligono(
            c,
            [
              [-216, -250],
              [236, -262],
              [236, 268],
              [-216, 262]
            ],
            Lamina.color.tinta
          );
          Lamina.poligono(
            c,
            [
              [-230, -264],
              [220, -276],
              [224, 252],
              [-232, 246]
            ],
            '#fffaf0'
          );
          Lamina.poligono(
            c,
            [
              [-200, -234],
              [192, -246],
              [196, 160],
              [-202, 156]
            ],
            fc
          );
        } else {
          Lamina.poligono(
            c,
            [
              [-216, -286],
              [252, -266],
              [232, 304],
              [-226, 284]
            ],
            Lamina.color.tinta
          );
          Lamina.poligono(
            c,
            [
              [-230, -300],
              [240, -280],
              [220, 290],
              [-240, 270]
            ],
            fc
          );
        }
      });
      c.strokeStyle = c.fillStyle = Lamina.color.tinta;
      c.lineWidth = 16;
      c.lineCap = c.lineJoin = 'round';
      (
        ({
          mano() {
            c.beginPath();
            c.roundRect(-85, -10, 160, 150, 45);
            c.fill();
            [
              [-72, -130, 0],
              [-32, -165, 0],
              [8, -155, 0],
              [48, -115, 0]
            ].forEach(([x, y]) => {
              c.beginPath();
              c.roundRect(x - 14, y, 32, 170, 16);
              c.fill();
            });
            c.save();
            c.translate(85, 60);
            c.rotate(0.7);
            c.beginPath();
            c.roundRect(-18, -90, 36, 130, 18);
            c.fill();
            c.restore();
          },
          pie() {
            [
              [-70, 60, -0.12],
              [70, -60, 0.12]
            ].forEach(([x, y, a]) => {
              c.save();
              c.translate(x, y);
              c.rotate(a);
              c.beginPath();
              c.ellipse(0, -40, 42, 74, 0, 0, 7);
              c.fill();
              c.beginPath();
              c.ellipse(0, 78, 32, 36, 0, 0, 7);
              c.fill();
              c.restore();
            });
          },
          ala() {
            c.fillRect(-95, -170, 190, 330);
            c.fillStyle = ne ? Lamina.color.papel : Lamina.color.papel;
            c.beginPath();
            c.arc(60, 0, 15, 0, 7);
            c.fill();
            c.fillRect(-60, -130, 120, 60);
          },
          taq() {
            c.fillRect(-100, -180, 200, 350);
            c.fillStyle = Lamina.color.papel;
            for (let i = 0; i < 4; i++) c.fillRect(-55, -140 + i * 26, 110, 11);
            c.fillRect(50, 20, 20, 60);
          },
          coartada() {
            Lamina.icono(
              c,
              {
                tal: [
                  'relojeria',
                  'siesta',
                  'cocina',
                  'teatro',
                  'ascensores',
                  'karaoke',
                  'canicas',
                  'puzles',
                  'mudanzas',
                  'camas',
                  'medium',
                  'sofa',
                  'muebles',
                  'testigo'
                ].filter(k => Iconos[k])[Lamina.huellaTexto(e.title) % 13]
              },
              0,
              -30,
              310,
              Lamina.color.tinta
            );
          },
          poder() {
            Lamina.icono(c, Lamina.clase[e.who[0]], 0, -30, 330, Lamina.color.tinta);
          },
          numero() {
            c.font = `300px ${Lamina.letraTitulo}`;
            c.textAlign = 'center';
            c.fillText('nº', 0, 70);
            c.textAlign = 'left';
          },
          grabacion() {
            Lamina.icono(
              c,
              { tal: /loro/.test(e.title) ? 'loros' : /nota|diario/i.test(e.title) ? 'anonimos' : 'dj' },
              0,
              -30,
              320,
              Lamina.color.tinta
            );
          },
          letra() {
            Lamina.icono(c, { tal: 'literatura' }, 0, -30, 270, Lamina.color.tinta);
            c.lineWidth = 14;
            c.setLineDash([46, 24]);
            c.beginPath();
            c.moveTo(-160, 165);
            c.lineTo(150, 150);
            c.stroke();
            c.setLineDash([]);
          },
          hecho() {
            c.font = `360px ${Lamina.letraTitulo}`;
            c.textAlign = 'center';
            c.fillText('!', 0, 120);
            c.textAlign = 'left';
          },
          aptitud() {
            Lamina.icono(c, { tal: 'neuro' }, 0, -30, 330, Lamina.color.tinta);
          },
          talento() {
            Lamina.icono(c, { tal: 'mecanica' }, 0, -10, 320, Lamina.color.tinta);
          },
          trato() {
            c.fillRect(-120, -170, 150, 330);
            Lamina.poligono(
              c,
              [
                [30, -170],
                [140, -120],
                [140, 200],
                [30, 160]
              ],
              Lamina.color.tinta
            );
            c.fillStyle = Lamina.color.papel;
            c.beginPath();
            c.arc(60, 20, 13, 0, 7);
            c.fill();
          },
          col() {
            Lamina.icono(c, { tal: 'perfumes' }, 0, -10, 320, Lamina.color.tinta);
          },
          sue() {
            Lamina.icono(c, { tal: 'siesta' }, 0, -10, 320, Lamina.color.tinta);
          },
          ali() {
            Lamina.icono(c, { tal: 'flores' }, 0, -10, 320, Lamina.color.tinta);
          },
          lla() {
            Lamina.icono(c, { tal: 'museo' }, 0, -10, 320, Lamina.color.tinta);
          },
          mer() {
            Lamina.icono(c, { tal: 'reposteria' }, 0, -10, 320, Lamina.color.tinta);
          },
          objeto() {
            const k = {
              'Ropa recién lavada': 'calcetines',
              'Un vendaje nuevo': 'momias',
              'Debía dinero': 'magnate',
              'Un dibujo inquietante': 'artista',
              'Cama vacía': 'camas',
              'Una lista': 'oposiciones',
              'Le vieron correr': 'speedrun',
              'Ha desayunado dos veces': 'queso',
              'Un testigo borroso': 'testigo',
              'Una discusión': 'quejas'
            }[e.title];
            if (k && Iconos[k]) return Lamina.icono(c, { tal: k }, 0, -30, 320, Lamina.color.tinta);
            c.lineWidth = 34;
            c.beginPath();
            c.arc(-30, -60, 100, 0, 7);
            c.stroke();
            c.lineWidth = 46;
            c.beginPath();
            c.moveTo(50, 24);
            c.lineTo(140, 128);
            c.stroke();
          }
        })[e.kind] || (() => {})
      )();
      c.restore();
    },
    pista(c, e) {
      const ne = e.ph === 'negro';
      Lamina.horizontal.pistaIco(c, e, ne);
      const t = Lamina.titulo(c, e.title, 590, 130, 550, 56, ne ? Lamina.color.papel : Lamina.color.rojo),
        y = 130 + t.h - t.s * 0.3;
      Lamina.caja(c, 586, y, 556, 520 - y, ne ? Lamina.color.papel : '#fff', Lamina.color.tinta);
      Lamina.parrafo(c, e.text, 620, y + 12, 490, 494 - y, { neg: Lamina.color.rojo2, max: 38 });
      if (e.who.length) {
        Lamina.retrato(c, e.who[0], 596, 566, 130, 160);
        c.fillStyle = Lamina.colorTexto(e.ph);
        c.font = `600 25px ${Lamina.letraTexto}`;
        Lamina.escribe(c, 'Lo encuentra', 756, 640, 25);
        let s = 34;
        c.font = `800 ${s}px ${Lamina.letraTexto}`;
        while (c.measureText(Lamina.clase[e.who[0]].name).width > 380 && s > 16) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
        Lamina.escribe(c, Lamina.clase[e.who[0]].name, 756, 680, 34);
      }
    },
    reconstruye(c, e) {
      Lamina.titulo(c, e.title, 70, 88, 1060, 52, Lamina.color.rojo);
      Lamina.retrato(c, e.who[0], 130, 116, 340, 340, { sombra: Lamina.color.rojo });
      Lamina.retrato(c, e.who[1], 730, 116, 340, 340, { gris: 1 });
      Lamina.poligono(
        c,
        [
          [515, 252],
          [605, 252],
          [605, 215],
          [695, 287],
          [605, 359],
          [605, 322],
          [515, 322]
        ],
        Lamina.color.rojo
      );
      Lamina.caja(c, 60, 482, 1080, 254, Lamina.color.laton, Lamina.color.tinta);
      Lamina.parrafo(c, e.text, 100, 494, 1000, 230, { neg: Lamina.color.rojo2, max: 38 });
    },
    votos(c, e) {
      Lamina.titulo(c, e.title, 60, 105, 1080, 72, Lamina.color.papel);
      const L = e.votos.slice(0, 6),
        h = Math.min(170, 580 / L.length),
        mx = Math.max(...L.map(v => v[1]), 1);
      L.forEach(([id, v], i) => {
        const y = 145 + i * h,
          num = typeof id === 'number';
        if (num) Lamina.retrato(c, id, 60, y, h * 0.8, h - 22);
        c.fillStyle = Lamina.color.papel;
        let s = Math.min(38, h * 0.3);
        c.font = `800 ${s}px ${Lamina.letraTexto}`;
        Lamina.escribe(c, num ? Lamina.clase[id].name : id, 230, y + h * 0.3, 30);
        Lamina.poligono(
          c,
          [
            [230, y + h * 0.4],
            [240 + (780 * v * Lamina.crece(i)) / mx, y + h * 0.4],
            [230 + (780 * v * Lamina.crece(i)) / mx, y + h * 0.8],
            [224, y + h * 0.8]
          ],
          i ? Lamina.color.tinta : Lamina.color.laton
        );
        c.font = `${Math.min(56, h * 0.42)}px ${Lamina.letraTitulo}`;
        Lamina.escribe(c, String(Math.round(v * Lamina.crece(i))), 1060, y + h * 0.78, 40);
      });
    },
    veredicto(c, e) {
      const id = e.who[0];
      if (e.cerebro) Lamina.campano(c, 880, 235, 0.95, 1);
      Lamina.poligono(
        c,
        [
          [0, 330],
          [Lamina.ancho0, 210],
          [Lamina.ancho0, 640],
          [0, 720]
        ],
        e.ph === 'negro' ? Lamina.color.rojo : Lamina.color.tinta
      );
      Lamina.retrato(c, id, 70, 50, 430, 610, { oscuro: 1, sombra: Lamina.color.laton });
      Lamina.nombre(c, id, 285, 722, 430, Lamina.color.papel);
      const t = Lamina.titulo(c, e.title, 560, 390, 590, 84, Lamina.color.laton);
      Lamina.parrafo(c, e.text, 560, 390 + t.h - t.s * 0.6, 580, 660 - (390 + t.h - t.s * 0.6), {
        col: Lamina.color.papel,
        neg: Lamina.color.laton,
        max: 36
      });
    },
    castigo(c, e) {
      c.fillStyle = Lamina.color.laton;
      c.beginPath();
      c.ellipse(330, 690, 290, 46, 0, 0, 7);
      c.fill();
      Lamina.retrato(c, e.who[0], 110, 70, 430, 590, { oscuro: 1 });
      Lamina.nombre(c, e.who[0], 325, 716, 420, Lamina.color.tinta);
      c.font = `700 30px ${Lamina.letraTexto}`;
      c.fillStyle = Lamina.color.papel;
      Lamina.escribe(c, 'Castigo', 640, 110, 30);
      const t = Lamina.titulo(c, e.title, 640, 175, 510, 58, Lamina.color.laton),
        y = 175 + t.h - t.s * 0.3;
      Lamina.caja(c, 636, y, 506, 690 - y, Lamina.color.papel, Lamina.color.rojo);
      Lamina.parrafo(c, e.text, 670, y + 14, 440, 660 - y, { neg: Lamina.color.rojo2, max: 38 });
    },
    caso(c, e) {
      const k = e.caso,
        n = k.mu.length,
        h = 610 / n;
      if (n > 2)
        return Lamina.cadenaMuertes(
          c,
          e.title,
          k.mu.map(d => [d.por, d.id, d.why, d.hora])
        );
      if (k.oculto) return Lamina.casoSinResolver(c, e);
      Lamina.titulo(c, e.title, 70, 88, 800, 50, Lamina.color.rojo);
      k.mu.forEach((d, i) => {
        const y = 118 + i * h,
          pw = n > 1 ? 180 : 250,
          ph = n > 1 ? h - 66 : 330;
        Lamina.retrato(c, d.id, 66, y, pw, ph, { gris: 1, cruz: 1 });
        Lamina.nombre(c, d.id, 66 + pw / 2, y + ph + 36, pw + 20, Lamina.color.tinta);
        const x = 66 + pw + 36,
          w = 810 - x;
        c.font = `800 27px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.rojo2;
        let b = d.label;
        c.fillText(b, x, y + 24);
        const pie1 = n > 1 ? 64 : 120;
        Lamina.parrafo(c, d.why, x, y + 34, w, h - 60 - pie1, { max: 31, arriba: 1, neg: Lamina.color.tinta });
        const yy = y + h - 26 - pie1;
        c.fillStyle = Lamina.color.tinta;
        c.fillRect(x, yy, w, 3);
        Lamina.parrafo(
          c,
          `${d.M.arma[0].toUpperCase() + d.M.arma.slice(1)}. En ${d.L}, a las ${d.hora}.`.replace('En el ', 'En el '),
          x,
          yy + 6,
          w,
          pie1 - 14,
          { max: 26, arriba: 1 }
        );
      });
      Lamina.retrato(c, k.K, 860, 150, 270, k.C !== null ? 290 : 400, { sombra: Lamina.color.rojo });
      c.font = `700 24px ${Lamina.letraTexto}`;
      c.fillStyle = Lamina.color.rojo2;
      c.fillText('Culpable', 860, 136);
      let y = k.C !== null ? 476 : 586;
      Lamina.nombre(c, k.K, 990, y, 270, Lamina.color.tinta);
      if (k.C !== null) {
        Lamina.retrato(c, k.C, 868, 500, 100, 110, { luz: 0 });
        c.font = `600 21px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.tinta;
        c.fillText(k.duo === 1 ? 'Se rajó' : 'Con ayuda de', 992, 545);
        Lamina.parrafo(c, `**${Lamina.clase[k.C].name}**`, 992, 552, 150, 60, { max: 23, arriba: 1 });
        y = 622;
      }
      if (k.cast) {
        c.font = `600 21px ${Lamina.letraTexto}`;
        c.fillStyle = Lamina.color.rojo2;
        c.fillText('Castigo', 860, y + 36);
        Lamina.parrafo(c, k.cast, 860, y + 38, 280, 74, { max: 28, arriba: 1 });
      }
      c.save();
      c.translate(1015, 84);
      c.rotate(-0.08);
      const s = k.bien ? 'Resuelto' : 'Impune';
      c.font = `40px ${Lamina.letraTitulo}`;
      const w = c.measureText(s).width;
      c.strokeStyle = c.fillStyle = k.bien ? '#0f7072' : Lamina.color.rojo;
      c.lineWidth = 6;
      c.strokeRect(-w / 2 - 16, -40, w + 32, 56);
      c.textAlign = 'center';
      c.fillText(s, 0, 2);
      c.restore();
      c.textAlign = 'left';
    },
    ganador(c, e) {
      const cl = Lamina.colorTexto(e.ph);
      Lamina.titulo(c, e.title, 600, 110, 1080, 78, e.ph === 'dia' ? Lamina.color.tinta : Lamina.color.laton, { al: 'center' });
      if (e.who.length)
        Lamina.rejilla(c, e.who, 60, 145, 1080, 520, (id, x, y, w, h) => {
          Lamina.retrato(c, id, x + w * 0.08, y + 6, w * 0.84, h - 58, { sombra: Lamina.color.rojo });
          Lamina.nombre(c, id, x + w / 2, y + h - 12, w * 0.95, cl);
        });
      else Lamina.campano(c, 600, 400, 1.4, 1);
      c.font = `700 34px ${Lamina.letraTexto}`;
      c.fillStyle = cl;
      c.textAlign = 'center';
      Lamina.escribe(c, e.text, 600, 722, 34);
      c.textAlign = 'left';
    },
    orla(c, e) {
      Lamina.titulo(c, e.title, 70, 88, 1060, 54, Lamina.color.rojo);
      Lamina.rejilla(
        c,
        e.fines.map(f => f.id),
        60,
        112,
        1090,
        630,
        (id, x, y, w, h) => {
          const f = e.fines[id],
            d = f.fin,
            m = d && !f.gana;
          Lamina.retrato(c, id, x + w * 0.1, y + 4, w * 0.8, h - 68, {
            gris: m,
            cruz: m,
            sombra: f.gana ? Lamina.color.rojo : Lamina.color.tinta
          });
          Lamina.nombre(c, id, x + w / 2, y + h - 34, w * 0.95, Lamina.color.tinta);
          const s = Lamina.destino(f),
            _ = 0
              ? 'x'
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
          let z = 22;
          c.font = `600 ${z}px ${Lamina.letraTexto}`;
          while (c.measureText(s).width > w * 0.96 && z > 11) c.font = `600 ${--z}px ${Lamina.letraTexto}`;
          c.fillStyle = f.gana || f.mm ? Lamina.color.rojo2 : Lamina.color.tinta;
          c.textAlign = 'center';
          c.fillText(s, x + w / 2, y + h - 10);
          c.textAlign = 'left';
        }
      );
    }
  };
}
