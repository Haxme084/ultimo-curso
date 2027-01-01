// Efectos sobre la lámina: partículas, destellos y sacudidas. Solo en pantalla, nunca en la imagen guardada
const Efectos = (() => {
  let cv,
    c,
    marco,
    W = 0,
    H = 0,
    l = [],
    id = 0,
    ult = 0,
    cont = null,
    flash = null,
    on = true;
  const R = (a, b) => a + Math.random() * (b - a),
    de = a => a[Math.floor(Math.random() * a.length)];
  const COL = ['#e5391f', '#ffbf1f', '#5cc7bd', '#fff1dc', '#ff5f7e', '#b9d65a', '#cba7ec'];
  const D = {
    conf(p) {
      c.rotate(p.a);
      c.fillStyle = p.k;
      c.fillRect(-p.s / 2, -p.s * 0.3 * Math.abs(Math.cos(p.a * 3)), p.s, p.s * 0.6 * Math.abs(Math.cos(p.a * 3)) + 1);
    },
    cora(p) {
      const s = p.s;
      c.fillStyle = p.k;
      c.beginPath();
      c.moveTo(0, s * 0.8);
      c.bezierCurveTo(-s * 1.5, -s * 0.1, -s * 0.8, -s * 1.1, 0, -s * 0.35);
      c.bezierCurveTo(s * 0.8, -s * 1.1, s * 1.5, -s * 0.1, 0, s * 0.8);
      c.fill();
    },
    chispa(p) {
      c.fillStyle = p.k;
      c.rotate(Math.atan2(p.vy, p.vx));
      c.fillRect(-p.s * 2, -p.s * 0.22, p.s * 4, p.s * 0.44);
    },
    ascua(p) {
      c.fillStyle = p.k;
      c.beginPath();
      c.arc(0, 0, p.s * 0.4, 0, 7);
      c.fill();
      c.globalAlpha *= 0.25;
      c.beginPath();
      c.arc(0, 0, p.s, 0, 7);
      c.fill();
    },
    mota(p) {
      c.fillStyle = p.k;
      c.beginPath();
      c.arc(0, 0, p.s * 0.3, 0, 7);
      c.fill();
    },
    cristal(p) {
      c.rotate(p.a);
      c.fillStyle = p.k;
      c.beginPath();
      c.moveTo(-p.s, p.s * 0.5);
      c.lineTo(p.s * 0.2, -p.s);
      c.lineTo(p.s, p.s * 0.7);
      c.fill();
      c.strokeStyle = '#1b0f12';
      c.lineWidth = 1.5;
      c.stroke();
    },
    petalo(p) {
      c.rotate(p.a);
      c.fillStyle = p.k;
      c.beginPath();
      c.ellipse(0, 0, p.s, p.s * 0.45, 0, 0, 7);
      c.fill();
    },
    estrella(p) {
      c.rotate(p.a);
      c.fillStyle = p.k;
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? p.s * 0.42 : p.s,
          a = (i * Math.PI) / 5;
        c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.fill();
    },
    humo(p) {
      c.fillStyle = p.k;
      c.globalAlpha *= 0.3;
      c.beginPath();
      c.arc(0, 0, p.s * (1.8 - p.t / p.v), 0, 7);
      c.fill();
    }
  };
  const mas = (t, x, y, vx, vy, s, k, v, g = 0, w = 0) => {
    if (l.length < 260) l.push({ T: t, x, y, vx, vy, s, k, t: v, v, g, w, a: R(0, 6) });
  };
  const golpe = (n, x, y, t, k, f = 420, s = [6, 13], g = 500) => {
    for (let i = 0; i < n; i++) {
      const a = R(0, 6.28),
        q = R(f * 0.3, f);
      mas(t, x, y, Math.cos(a) * q, Math.sin(a) * q, R(...s), de(k), R(0.5, 1.2), g, R(-7, 7));
    }
  };
  const lluvia = (t, k, n, s) => dt => {
      if (Math.random() < n * dt) mas(t, R(0, W), -20, R(-25, 25), R(40, 120), R(...s), de(k), 9, 12, R(-2, 2));
    },
    sube = (t, k, n, s) => dt => {
      if (Math.random() < n * dt) mas(t, R(0, W), H + 10, R(-18, 18), R(-110, -40), R(...s), de(k), R(3, 6), -6, R(-1, 1));
    };
  const clase = (n, ms = 520) => {
    marco.classList.remove('tiembla', 'golpe', 'cae', 'vuelta', 'zoom');
    void marco.offsetWidth;
    marco.classList.add(n);
    setTimeout(() => marco.classList.remove(n), ms);
  };
  function paso(z) {
    const dt = Math.min(0.05, (z - ult) / 1000 || 0.016);
    ult = z;
    c.clearRect(0, 0, W, H);
    if (cont) cont(dt);
    if (flash) {
      flash.t -= dt;
      if (flash.t <= 0) flash = null;
      else {
        c.globalAlpha = Math.min(1, flash.t / flash.v) * flash.f;
        c.fillStyle = flash.k;
        c.fillRect(0, 0, W, H);
        c.globalAlpha = 1;
      }
    }
    l = l.filter(p => (p.t -= dt) > 0 && p.y < H + 40 && p.y > -60);
    for (const p of l) {
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.a += p.w * dt;
      c.save();
      c.globalAlpha = Math.min(1, p.t * 2.2);
      c.translate(p.x, p.y);
      D[p.T](p);
      c.restore();
    }
    id = l.length || cont || flash ? requestAnimationFrame(paso) : 0;
  }
  const arranca = () => {
    if (!id && !document.hidden) {
      ult = performance.now();
      id = requestAnimationFrame(paso);
    }
  };
  return {
    monta(a, b) {
      cv = a;
      marco = b;
      c = cv.getContext('2d');
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          cancelAnimationFrame(id);
          id = 0;
        } else if (cont) arranca();
      });
    },
    activo(v) {
      on = v;
      if (!v) this.para();
    },
    para() {
      cancelAnimationFrame(id);
      id = 0;
      l = [];
      cont = flash = null;
      if (c) c.clearRect(0, 0, W, H);
    },
    mide() {
      const b = marco.getBoundingClientRect(),
        d = Math.min(1.5, devicePixelRatio);
      W = b.width;
      H = Math.min(b.height, 1600);
      cv.width = W * d;
      cv.height = H * d;
      cv.style.height = H + 'px';
      c.setTransform(d, 0, 0, d, 0, 0);
    },
    va(e) {
      this.para();
      if (!on) return;
      this.mide();
      const cx = W / 2,
        cy = H * 0.42,
        luz = (k, f = 0.8, v = 0.35) => (flash = { t: v, v, k, f });
      const A = {
        titulo() {
          clase('zoom');
          luz(e.juicio ? '#e5391f' : '#ffbf1f', 0.7, 0.4);
          golpe(26, cx, H * 0.6, 'estrella', COL, 520);
          if (e.juicio) cont = sube('ascua', ['#ffbf1f', '#ff7a3c'], 12, [3, 8]);
        },
        cuerpo() {
          clase('tiembla', 700);
          luz('#e5391f', 1, 0.7);
          golpe(34, W * 0.3, cy, 'cristal', ['#fff1dc', '#e5391f', '#8b1c10'], 620, [6, 17]);
          cont = lluvia('petalo', ['#8b1c10', '#e5391f'], 5, [5, 10]);
        },
        muchos() {
          A.cuerpo();
        },
        luz() {
          luz('#fff6d8', 1, 0.25);
          golpe(22, W * 0.53, H * 0.36, 'chispa', ['#ffbf1f', '#fff1dc'], 460, [3, 6], 700);
          cont = dt => {
            if (Math.random() < 7 * dt) mas('humo', W * 0.53 + R(-20, 20), H * 0.25, R(-10, 10), -36, R(10, 20), '#b9a9ad', 2.6);
          };
        },
        luces() {
          cont = sube('mota', ['#ffbf1f', '#fff1dc'], 14, [4, 10]);
        },
        debate() {
          clase('golpe', 420);
          luz('#fff1dc', 0.95, 0.28);
          golpe(30, W * 0.66, cy, 'cristal', ['#ffbf1f', '#fff1dc', '#5cc7bd'], 760, [6, 18], 300);
        },
        veredicto() {
          clase('tiembla', 600);
          luz(e.ph === 'negro' ? '#1b0f12' : '#ffbf1f', 1, 0.6);
          golpe(40, W * 0.25, cy, 'estrella', e.ph === 'negro' ? ['#e5391f', '#8b1c10'] : COL, 640);
        },
        castigo() {
          clase('tiembla', 800);
          luz('#e5391f', 0.8, 0.5);
          cont = sube('ascua', ['#ff7a3c', '#ffbf1f', '#e5391f'], 26, [4, 11]);
        },
        ganador() {
          luz('#fff1dc', 0.9, 0.5);
          for (const x of [0.1, 0.9]) golpe(46, W * x, H * 0.7, 'conf', COL, 760, [8, 15], 420);
          cont = lluvia('conf', COL, 26, [8, 15]);
        },
        votos() {
          cont = (() => {
            let n = 0;
            return dt => {
              n += dt;
              if (n < 2 && Math.random() < 22 * dt)
                mas(
                  'chispa',
                  R(W * 0.2, W * 0.85),
                  H * 0.25,
                  R(60, 240),
                  R(-90, 40),
                  R(3, 5),
                  de(['#ffbf1f', '#fff1dc']),
                  0.7,
                  300
                );
              if (n > 2.4) cont = null;
            };
          })();
        },
        acusa() {
          clase('zoom');
          cont = sube('ascua', ['#ffbf1f'], 9, [3, 7]);
        },
        decide() {
          clase('zoom');
          cont = sube('mota', ['#ffbf1f', '#fff1dc'], 9, [4, 9]);
        },
        tarde() {
          luz('#1b0f12', 0.6, 0.4);
          cont = sube('mota', ['#ff9d5c', '#ffe9a8'], 12, [4, 9]);
        },
        plano() {
          clase('cae');
        },
        autopsia() {
          clase('golpe', 380);
        },
        prota() {
          clase('zoom');
          luz('#ffbf1f', 0.8, 0.4);
          golpe(30, W * 0.3, cy, 'estrella', COL, 520);
        },
        caso() {
          clase('golpe', 380);
        },
        expediente() {
          clase('cae');
        },
        archivo() {
          clase('cae');
          cont = lluvia('mota', ['#fff1dc'], 4, [4, 9]);
        },
        pista() {
          clase('vuelta');
          golpe(14, W * 0.25, cy, 'estrella', ['#ffbf1f', '#fff1dc'], 360, [5, 10]);
        },
        recorte() {
          luz('#fff', 1, 0.5);
        },
        grupal() {
          luz('#fff', 1, 0.5);
        },
        codigo() {
          clase('vuelta');
        },
        orla() {
          cont = lluvia('conf', COL, 8, [7, 12]);
        },
        resumen() {
          cont = lluvia('conf', COL, 12, [8, 14]);
        }
      };
      if (A[e.t]) A[e.t]();
      else if (e.duelo) cont = lluvia('petalo', ['#f3c9d4', '#fff1dc', '#c9a0b4'], 9, [5, 10]);
      else if (e.title === 'En pareja' || e.rel2 > 0) {
        golpe(12, cx, cy, 'cora', ['#ff5f7e', '#e5391f', '#fff1dc'], 260, [8, 16], -60);
        cont = sube('cora', ['#ff5f7e', '#ffb0c4'], 5, [7, 15]);
      } else if (e.rel2 < 0) {
        clase('golpe', 420);
        luz('#fff1dc', 0.8, 0.2);
        golpe(22, cx, cy, 'chispa', ['#ffbf1f', '#e5391f', '#fff1dc'], 520, [4, 7]);
      } else if (e.campano) {
        clase('golpe', 380);
        golpe(14, W * 0.25, cy, 'estrella', COL, 420);
        cont = sube('mota', ['#ffbf1f'], 8, [4, 9]);
      } else if (e.fondo) cont = sube('mota', ['#cba7ec', '#fff1dc'], 10, [4, 9]);
      else if (e.ph === 'negro') cont = sube('ascua', ['#8b1c10', '#e5391f'], 7, [3, 7]);
      else if (e.ph === 'rojo') cont = sube('ascua', ['#ffbf1f', '#ff7a3c'], 9, [3, 7]);
      else cont = sube('mota', ['#fff1dc', '#ffe9a8'], 7, [4, 9]);
      arranca();
    }
  };
})();
