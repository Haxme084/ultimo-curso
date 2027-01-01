// Piezas sueltas: retratos, polaroids, textos, cajas, títulos y luces.
{
  Object.assign(Lamina, { cortaLineas: lineas, pieLamina: pie });

  const pth = {};
  Lamina.icono = (c, p, x, y, t, col) => {
    const k = (p && p.tal) || 'inventos';
    pth[k] ||= new Path2D(Iconos[k]);
    c.save();
    c.translate(x - t / 2, y - t / 2);
    c.scale(t / 512, t / 512);
    c.fillStyle = col;
    c.fill(pth[k]);
    c.restore();
  };
  Lamina.luz = (c, id, x, y, r, on, halo = 1) =>
    Lamina.anima(c, 'luz', x - r, y - r, r * 2, r * 2, () => luz0(c, id, x, y, r, on, halo));
  function luz0(c, id, x, y, r, on, halo = 1) {
    if (on && halo) {
      const g = c.createRadialGradient(x, y, r * 0.7, x, y, r * 1.75);
      g.addColorStop(0, 'rgba(255,191,31,.75)');
      g.addColorStop(1, 'rgba(255,191,31,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, r * 1.75, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = on ? Lamina.color.laton : '#33262a';
    c.fill();
    c.lineWidth = Math.max(2, r * 0.09);
    c.strokeStyle = on ? Lamina.color.papel : '#6b565b';
    c.stroke();
    Lamina.icono(c, Lamina.clase[id], x, y, r * 1.36, on ? Lamina.color.tinta : '#7d686d');
    if (!on) {
      c.strokeStyle = Lamina.color.rojo;
      c.lineWidth = r * 0.14;
      c.beginPath();
      c.moveTo(x - r * 0.62, y + r * 0.62);
      c.lineTo(x + r * 0.62, y - r * 0.62);
      c.stroke();
    }
  }
  function relleno(c, id, x, y, w, h, o = {}) {
    const im = Lamina.fotos[id];
    if (im) {
      const iw = im.width,
        ih = im.height,
        s = Math.max(w / iw, h / ih);
      if (o.gris) c.filter = 'grayscale(1) contrast(1.1)';
      else if (o.filtro) c.filter = o.filtro;
      c.drawImage(im, x + (w - iw * s) / 2, y + (h - ih * s) * 0.25, iw * s, ih * s);
      c.filter = 'none';
    } else {
      // silueta con detalles propios de cada cual
      c.fillStyle = o.gris ? '#8b8078' : Lamina.tonos[id % 6];
      c.fillRect(x, y, w, h);
      const cx = x + w / 2,
        u = Math.min(w, h * 0.8);
      c.fillStyle = 'rgba(255,241,220,.16)';
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7 + id;
        Lamina.poligono(c, [
          [cx, y + h * 0.4],
          [cx + Math.cos(a) * h * 1.2, y + h * 0.4 + Math.sin(a) * h * 1.2],
          [cx + Math.cos(a + 0.3) * h * 1.2, y + h * 0.4 + Math.sin(a + 0.3) * h * 1.2]
        ]);
        c.fill();
      }
      c.fillStyle = '#1b0f12';
      const hy = y + h * 0.4;
      [
        () => {
          c.beginPath();
          c.ellipse(cx, hy - u * 0.06, u * 0.25, u * 0.27, 0, Math.PI, 0);
          c.fill();
        },
        () => {
          c.beginPath();
          c.ellipse(cx, hy + u * 0.05, u * 0.27, u * 0.36, 0, 0, 7);
          c.fill();
        },
        () => {
          for (let i = 0; i < 7; i++)
            Lamina.poligono(
              c,
              [
                [cx - u * 0.26 + i * u * 0.075, hy - u * 0.1],
                [cx - u * 0.24 + i * u * 0.08, hy - u * 0.4 + (i % 2) * u * 0.06],
                [cx - u * 0.14 + i * u * 0.075, hy - u * 0.1]
              ],
              '#1b0f12'
            );
        },
        () => {
          c.beginPath();
          c.arc(cx, hy - u * 0.3, u * 0.12, 0, 7);
          c.fill();
        },
        () => {
          c.beginPath();
          c.arc(cx - u * 0.25, hy - u * 0.1, u * 0.11, 0, 7);
          c.arc(cx + u * 0.25, hy - u * 0.1, u * 0.11, 0, 7);
          c.fill();
        }
      ][id % 5]();
      c.beginPath();
      c.ellipse(cx, hy, u * 0.2, u * 0.25, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.ellipse(cx, y + h * 1.03, u * 0.42, h * 0.38, 0, 0, 7);
      c.fill();
      c.fillStyle = Lamina.color.papel;
      if (id % 3 === 0) {
        c.fillRect(cx - u * 0.15, hy - u * 0.04, u * 0.12, u * 0.05);
        c.fillRect(cx + u * 0.03, hy - u * 0.04, u * 0.12, u * 0.05);
      } else {
        c.beginPath();
        c.arc(cx - u * 0.08, hy - u * 0.01, u * 0.022, 0, 7);
        c.arc(cx + u * 0.08, hy - u * 0.01, u * 0.022, 0, 7);
        c.fill();
      }
      if (Lamina.clase[id] && !o.mudo) {
        c.font = `${u * 0.16}px ${Lamina.letraTitulo}`;
        c.textAlign = 'center';
        c.fillText(
          Lamina.clase[id].name
            .split(/\s+/)
            .map(z => z[0])
            .slice(0, 2)
            .join('')
            .toUpperCase(),
          cx,
          y + h * 0.86
        );
        c.textAlign = 'left';
      }
    }
    if (o.gris) {
      c.fillStyle = 'rgba(27,15,18,.22)';
      c.fillRect(x, y, w, h);
    }
    if (o.cruz) {
      c.strokeStyle = Lamina.color.rojo;
      c.lineWidth = w * 0.085;
      c.beginPath();
      c.moveTo(x + w * 0.16, y + h * 0.14);
      c.lineTo(x + w * 0.84, y + h * 0.86);
      c.moveTo(x + w * 0.84, y + h * 0.14);
      c.lineTo(x + w * 0.16, y + h * 0.86);
      c.stroke();
    }
  }
  Lamina.retrato = (c, id, x, y, w, h, o = {}) => Lamina.anima(c, 'foto', x, y, w, h, () => retrato0(c, id, x, y, w, h, o));
  function retrato0(c, id, x, y, w, h, o) {
    const k = o.k ?? Math.min(26, w * 0.1),
      pts = [
        [x + k, y],
        [x + w, y],
        [x + w - k, y + h],
        [x, y + h]
      ],
      b = Math.max(3, w * 0.022);
    Lamina.poligono(
      c,
      pts.map(p => [p[0] + b * 2.2, p[1] + b * 2.2]),
      o.sombra || (o.oscuro ? Lamina.color.rojo : Lamina.color.tinta)
    );
    c.save();
    Lamina.poligono(c, pts, Lamina.tonos[id % 6]);
    c.clip();
    relleno(c, id, x, y, w, h, o);
    c.restore();
    Lamina.poligono(c, pts);
    c.strokeStyle = Lamina.color.papel;
    c.lineWidth = b;
    c.stroke();
    if (o.luz !== 0 && w >= 170 && Lamina.clase[id] && Lamina.clase[id].tal)
      luz0(c, id, x + k + 34, y + 38, Math.min(36, w * 0.11), !Lamina.estado[id], 0);
    if (Lamina.protagonista === id && w >= 60) {
      const r = Math.max(12, Math.min(32, w * 0.1));
      distintivo(c, x + w - r * 0.9, y + r * 0.9, r);
    }
  }
  // Estrella: esta persona lleva la historia
  function distintivo(c, x, y, r) {
    c.fillStyle = Lamina.color.tinta;
    c.beginPath();
    c.arc(x, y, r * 1.25, 0, 7);
    c.fill();
    c.fillStyle = Lamina.color.laton;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        q = i % 2 ? r * 0.45 : r;
      c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    c.closePath();
    c.fill();
  }
  // Otras formas de enseñar a la gente: viñeta a sangre, polaroid y medallón
  Lamina.vineta = (c, id, pts, o = {}) => {
    const xs = pts.map(p => p[0]),
      ys = pts.map(p => p[1]),
      x = Math.min(...xs),
      y = Math.min(...ys),
      w = Math.max(...xs) - x,
      h = Math.max(...ys) - y;
    Lamina.anima(c, 'foto', x, y, w, h, () => {
      c.save();
      Lamina.poligono(c, pts, Lamina.tonos[id % 6]);
      c.clip();
      relleno(c, id, x, y, w, h, { ...o, mudo: 1 });
      c.restore();
      Lamina.poligono(c, pts);
      c.strokeStyle = Lamina.color.papel;
      c.lineWidth = 11;
      c.lineJoin = 'miter';
      c.stroke();
      Lamina.poligono(c, pts);
      c.strokeStyle = Lamina.color.tinta;
      c.lineWidth = 3;
      c.stroke();
      if (Lamina.protagonista === id) {
        const mx = pts.reduce((a, q) => a + q[0], 0) / pts.length;
        distintivo(c, mx, Math.max(46, y + 46), 30);
      }
    });
  };
  Lamina.polaroid = (c, id, x, y, w, rot, o = {}) => {
    const h = w * 1.2;
    Lamina.anima(c, 'foto', x, y, w, h, () => {
      c.save();
      c.translate(x + w / 2, y + h / 2);
      c.rotate(rot);
      c.fillStyle = 'rgba(20,5,10,.4)';
      c.fillRect(-w / 2 + 9, -h / 2 + 12, w, h);
      c.fillStyle = '#fffaf0';
      c.fillRect(-w / 2, -h / 2, w, h);
      const m = w * 0.06;
      c.save();
      c.beginPath();
      c.rect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - w * 0.24);
      c.clip();
      relleno(c, id, -w / 2 + m, -h / 2 + m, w - 2 * m, h - w * 0.24, o);
      c.restore();
      const su = Lamina.contorno;
      Lamina.contorno = false;
      Lamina.nombre(c, id, 0, h / 2 - w * 0.065, w * 0.86, Lamina.color.tinta);
      Lamina.contorno = su;
      c.fillStyle = 'rgba(255,191,31,.85)';
      c.rotate(-rot * 2);
      c.fillRect(-w * 0.17, -h / 2 - 16, w * 0.34, 32);
      c.restore();
    });
  };
  Lamina.medallon = (c, id, x, y, r, o = {}) =>
    Lamina.anima(c, 'foto', x - r, y - r, r * 2, r * 2, () => {
      c.fillStyle = o.sombra || Lamina.color.tinta;
      c.beginPath();
      c.arc(x + Math.min(8, r * 0.14), y + Math.min(10, r * 0.18), r + Math.min(6, r * 0.1), 0, 7);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.clip();
      relleno(c, id, x - r, y - r, r * 2, r * 2, { ...o, mudo: 1 });
      c.restore();
      c.strokeStyle = Lamina.color.papel;
      c.lineWidth = Math.max(5, r * 0.07);
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.stroke();
      if (Lamina.protagonista === id && r > 20) distintivo(c, x + r * 0.72, y + r * 0.72, Math.max(8, r * 0.26));
      c.strokeStyle = o.aro || Lamina.color.laton;
      c.lineWidth = Math.max(3, r * 0.035);
      c.beginPath();
      c.arc(x, y, r + r * 0.07, 0, 7);
      c.stroke();
    });
  Lamina.signoRelacion = (c, x, y, m, s = 46) =>
    Lamina.anima(c, 'signo', x - s, y - s, s * 2, s * 2, () => {
      if (m > 0) return Lamina.pintaCorazon(c, x, y, s);
      c.fillStyle = Lamina.color.laton;
      c.strokeStyle = Lamina.color.tinta;
      c.lineWidth = 9;
      c.lineJoin = 'round';
      c.beginPath();
      [
        [18, -90],
        [-46, 10],
        [-4, 10],
        [-26, 90],
        [50, -24],
        [4, -24],
        [40, -90]
      ].forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](x + (p[0] * s) / 50, y + (p[1] * s) / 50));
      c.closePath();
      c.stroke();
      c.fill();
    });
  Lamina.huellaTexto = t => {
    let z = 7;
    for (let i = 0; i < t.length; i++) z = (Math.imul(z, 31) + t.charCodeAt(i)) | 0;
    return z >>> 0;
  };
  // texto con **negrita**
  function lineas(c, t, tam, w) {
    const out = [[]];
    let x = 0;
    c.font = `500 ${tam}px ${Lamina.letraTexto}`;
    const esp = c.measureText(' ').width;
    let neg = false,
      partes = [];
    t.split('**').forEach((s, i) => {
      neg = i % 2 === 1;
      s.split(/( )/).forEach(p => {
        if (p) partes.push([p, neg]);
      });
    });
    const pal = [];
    let cur = [];
    for (const p of partes)
      if (p[0] === ' ') {
        if (cur.length) pal.push(cur);
        cur = [];
      } else cur.push(p);
    if (cur.length) pal.push(cur);
    for (const pz of pal) {
      let an = 0;
      const m = pz.map(([s, n]) => {
        c.font = `${n ? 800 : 500} ${tam}px ${Lamina.letraTexto}`;
        const l = c.measureText(s).width;
        an += l;
        return [s, n, l];
      });
      if (x && x + an > w) {
        out.push([]);
        x = 0;
      }
      out[out.length - 1].push([x, m]);
      x += an + esp;
    }
    return out;
  }
  Lamina.parrafo = (c, t, x, y, w, h, o = {}) => Lamina.anima(c, 'texto', x, y, w, h, () => parrafo0(c, t, x, y, w, h, o));
  function parrafo0(c, t, x, y, w, h, o) {
    let tam = o.max || 44,
      L;
    for (; ; tam -= 2) {
      L = lineas(c, t, tam, w);
      if (L.length * tam * 1.3 <= h || tam <= 20) break;
    }
    const alto = L.length * tam * 1.3;
    let yy = y + (o.arriba ? 0 : (h - alto) / 2) + tam * 0.98;
    for (const l of L) {
      for (const [px, m] of l) {
        let xx = x + px;
        for (const [s, n, a] of m) {
          c.font = `${n ? 800 : 500} ${tam}px ${Lamina.letraTexto}`;
          c.fillStyle = n ? o.neg || o.col || Lamina.color.tinta : o.col || Lamina.color.tinta;
          if (o.col && !o.liso) Lamina.escribe(c, s, xx, yy, tam);
          else c.fillText(s, xx, yy);
          xx += a;
        }
      }
      yy += tam * 1.3;
    }
    return alto;
  }
  Lamina.titulo = (c, t, x, y, w, max, col, o = {}) =>
    Lamina.anima(c, o.al ? 'signo' : 'titulo', o.al ? x - w / 2 : x, y - max, w, max * 1.2, () =>
      titulo0(c, t, x, y, w, max, col, o)
    );
  function titulo0(c, t, x, y, w, max, col, o) {
    let s = max;
    c.font = `${s}px ${Lamina.letraTitulo}`;
    const min = max * (o.min || 0.55);
    while (c.measureText(t).width > w && s > min) {
      s -= 2;
      c.font = `${s}px ${Lamina.letraTitulo}`;
    }
    const L = [''];
    for (const p of t.split(' ')) {
      const z = L[L.length - 1];
      if (z && c.measureText(z + ' ' + p).width > w) L.push(p);
      else L[L.length - 1] = z ? z + ' ' + p : p;
    }
    c.fillStyle = col;
    c.textAlign = o.al || 'left';
    const base = o.abajo ? y - (L.length - 1) * s * 1.08 : y;
    L.forEach((l, i) => Lamina.escribe(c, l, x, base + i * s * 1.08, s));
    c.textAlign = 'left';
    return { s, n: L.length, w: Math.max(...L.map(l => c.measureText(l).width)), h: L.length * s * 1.08 };
  }
  Lamina.etiqueta = (c, t, x, y, max, ph) => Lamina.anima(c, 'titulo', x, y, 600, max, () => etiqueta0(c, t, x, y, max, ph));
  function etiqueta0(c, t, x, y, max, ph) {
    // rótulo en tira
    let s = max;
    c.font = `${s}px ${Lamina.letraTitulo}`;
    while (c.measureText(t).width > 1000 && s > 26) {
      s -= 2;
      c.font = `${s}px ${Lamina.letraTitulo}`;
    }
    const w = c.measureText(t).width,
      bg = ph === 'negro' || ph === 'papel' ? Lamina.color.rojo : Lamina.color.tinta;
    Lamina.poligono(
      c,
      [
        [x + 10, y],
        [x + w + 62, y],
        [x + w + 48, y + s * 1.7],
        [x, y + s * 1.7]
      ],
      bg
    );
    c.fillStyle = Lamina.color.papel;
    c.fillText(t, x + 30, y + s * 1.22);
  }
  function pie(c, e) {
    const cl = e.ph === 'negro' || e.ph === 'rojo';
    c.font = `700 22px ${Lamina.letraTexto}`;
    c.fillStyle = cl ? Lamina.color.papel : Lamina.color.tinta;
    c.globalAlpha = 0.85;
    c.textAlign = 'left';
    Lamina.escribe(
      c,
      /^(Prólogo|Final|Último)/.test(e.capT) ? e.capT : `Capítulo ${e.cap}: ${e.capT}`,
      56,
      Lamina.alto0 - 24,
      22
    );
    c.textAlign = 'right';
    Lamina.escribe(c, 'Último Curso', Lamina.ancho0 - 50, Lamina.alto0 - 24, 22);
    c.textAlign = 'left';
    c.globalAlpha = 1;
  }
  const corto = id => {
    const n = Lamina.clase[id].name,
      z = n.split(' ')[0];
    return Object.values(Lamina.clase).some(p => p !== Lamina.clase[id] && p.name && p.name.split(' ')[0] === z) ? n : z;
  };
  Lamina.nombre = (c, id, x, y, w, col) => {
    if (Lamina.animacion && !Lamina.animacion.d && Lamina.animacion.ms < (Lamina.animacion.i - 1) * Lamina.animacion.paso + 210) {
      Lamina.animacion.vivo = true;
      return 0;
    }
    let s = Math.min(30, w * 0.19),
      t = Lamina.clase[id].name;
    c.font = `800 ${s}px ${Lamina.letraTexto}`;
    if (c.measureText(t).width > w * 1.3) t = corto(id);
    c.font = `800 ${s}px ${Lamina.letraTexto}`;
    while (c.measureText(t).width > w && s > 13) {
      s--;
      c.font = `800 ${s}px ${Lamina.letraTexto}`;
    }
    let z = t;
    while (c.measureText(z).width > w && z.length > 4) z = z.slice(0, -2) + '…';
    c.fillStyle = col;
    c.textAlign = 'center';
    Lamina.escribe(c, z, x, y, s);
    c.textAlign = 'left';
    return s;
  };
  Lamina.nombreIzquierda = (c, id, x, y, w) => {
    let s = 27;
    const t = Lamina.clase[id].name;
    c.font = `800 ${s}px ${Lamina.letraTexto}`;
    while (c.measureText(t).width > w && s > 13) c.font = `800 ${--s}px ${Lamina.letraTexto}`;
    c.fillStyle = Lamina.color.tinta;
    c.fillText(t, x, y);
  };
  Lamina.caja = (c, x, y, w, h, bg, som) => Lamina.anima(c, 'caja', x, y, w, h, () => caja0(c, x, y, w, h, bg, som));
  const caja0 = (c, x, y, w, h, bg, som) => {
    Lamina.poligono(
      c,
      [
        [x + 14, y + 10],
        [x + w + 10, y + 16],
        [x + w, y + h + 10],
        [x + 4, y + h + 12]
      ],
      som
    );
    Lamina.poligono(
      c,
      [
        [x + 6, y],
        [x + w, y + 6],
        [x + w - 8, y + h],
        [x, y + h - 4]
      ],
      bg
    );
  };
  Lamina.colorTexto = ph => (ph === 'negro' || ph === 'rojo' ? Lamina.color.papel : Lamina.color.tinta);

  Lamina.colorTitulo = e =>
    e.ph === 'papel' && !e.duelo && !e.fondo
      ? Lamina.color.rojo
      : e.ph === 'dia'
        ? Lamina.color.tinta
        : e.ph === 'papel'
          ? Lamina.color.laton
          : Lamina.colorTexto(e.ph);
  Lamina.aspecto = (e, id) => ({ gris: !!e.estado[id] && e.t !== 'veredicto', cruz: !!e.estado[id] && !!e.duelo });
}
