// Dibujo de cada director. Para añadir uno: otra función aquí y sus frases en contenido/directores.js.
{
  // Directores: cuerpo propio, cara y birrete comunes
  const birrete = (c, x, y, k) => {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    Lamina.poligono(
      c,
      [
        [-120, 0],
        [0, -40],
        [120, 0],
        [0, 38]
      ],
      Lamina.color.tinta
    );
    c.strokeStyle = '#7a5a5f';
    c.lineWidth = 3;
    c.stroke();
    c.strokeStyle = Lamina.color.papel;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(98, 18);
    c.lineTo(100, 72);
    c.stroke();
    c.fillStyle = Lamina.color.papel;
    c.strokeStyle = Lamina.color.tinta;
    c.lineWidth = 5;
    c.beginPath();
    c.arc(100, 80, 13, 0, 7);
    c.fill();
    c.stroke();
    c.restore();
  };
  function cara(c, x, y, k, mal, sinOjos) {
    c.save();
    c.translate(x, y);
    c.scale(k, k);
    c.lineJoin = 'round';
    c.strokeStyle = Lamina.color.tinta;
    if (!sinOjos) {
      c.fillStyle = '#fff';
      c.lineWidth = 8;
      c.beginPath();
      c.arc(-40, -32, 29, 0, 7);
      c.fill();
      c.stroke();
      c.beginPath();
      c.arc(42, -32, 21, 0, 7);
      c.fill();
      c.stroke();
      c.fillStyle = mal ? Lamina.color.rojo : Lamina.color.tinta;
      c.beginPath();
      c.arc(-34, -28, 11, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(46, -29, 7, 0, 7);
      c.fill();
      c.lineWidth = 11;
      c.beginPath();
      c.moveTo(-82, -76);
      c.lineTo(-18, -60);
      c.moveTo(74, -72);
      c.lineTo(22, -58);
      c.stroke();
    }
    c.beginPath();
    c.moveTo(-72, 18);
    c.quadraticCurveTo(0, 48, 76, 8);
    c.quadraticCurveTo(58, 82, 0, 82);
    c.quadraticCurveTo(-52, 80, -72, 18);
    c.closePath();
    c.fillStyle = '#fff';
    c.fill();
    c.lineWidth = 8;
    c.stroke();
    c.lineWidth = 5;
    for (const [a, b, d] of [
      [-42, 30, 66],
      [-14, 35, 80],
      [15, 33, 80],
      [44, 24, 68]
    ]) {
      c.beginPath();
      c.moveTo(a, b);
      c.lineTo(a * 0.92, d);
      c.stroke();
    }
    c.restore();
  }
  const CUERPO = {
    campano(c, mal) {
      c.fillStyle = '#b3261a';
      c.beginPath();
      c.ellipse(20, 158, 30, 26, 0, 0, 7);
      c.fill();
      c.stroke();
      const f = () => {
        c.beginPath();
        c.moveTo(-150, 130);
        c.bezierCurveTo(-105, 80, -118, -20, -92, -90);
        c.bezierCurveTo(-70, -150, 70, -150, 92, -90);
        c.bezierCurveTo(118, -20, 105, 80, 150, 130);
        c.quadraticCurveTo(0, 175, -150, 130);
        c.closePath();
      };
      f();
      const g = c.createLinearGradient(-120, 0, 130, 0);
      g.addColorStop(0, '#ffe07a');
      g.addColorStop(0.45, '#ffbf1f');
      g.addColorStop(1, '#c97a00');
      c.fillStyle = g;
      c.fill();
      c.save();
      f();
      c.clip();
      c.fillStyle = 'rgba(120,50,0,.35)';
      c.beginPath();
      c.ellipse(140, 0, 80, 220, 0.15, 0, 7);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.55)';
      c.beginPath();
      c.ellipse(-78, -50, 12, 56, 0.22, 0, 7);
      c.fill();
      c.fillStyle = '#c97a00';
      c.fillRect(-160, 92, 320, 10);
      c.restore();
      f();
      c.stroke();
      birrete(c, 0, -138, 1);
      cara(c, 0, 0, 1, mal);
    },
    tiza(c, mal) {
      const f = () => {
        c.beginPath();
        c.moveTo(-82, -130);
        c.lineTo(82, -130);
        c.lineTo(86, 150);
        c.lineTo(40, 176);
        c.lineTo(-10, 160);
        c.lineTo(-60, 180);
        c.lineTo(-86, 146);
        c.closePath();
      };
      f();
      c.fillStyle = '#fbf7ee';
      c.fill();
      c.save();
      f();
      c.clip();
      c.fillStyle = '#d9d0c0';
      c.fillRect(44, -140, 60, 340);
      c.fillStyle = '#0f8b8d';
      c.fillRect(-100, 100, 200, 26);
      c.restore();
      f();
      c.stroke();
      birrete(c, 0, -132, 0.92);
      cara(c, 0, 4, 0.86, mal);
      c.fillStyle = '#fbf7ee';
      for (const [x, y] of [
        [-118, 170],
        [112, 164],
        [130, 182]
      ]) {
        c.beginPath();
        c.arc(x, y, 7, 0, 7);
        c.fill();
      }
    },
    grapas(c, mal) {
      c.fillStyle = '#5d6470';
      c.beginPath();
      c.roundRect(-160, 120, 320, 46, 14);
      c.fill();
      c.stroke();
      c.fillStyle = '#c9ced6';
      c.fillRect(-120, 92, 240, 28);
      c.strokeRect(-120, 92, 240, 28);
      const f = () => {
        c.beginPath();
        c.moveTo(-160, 96);
        c.lineTo(-150, -70);
        c.quadraticCurveTo(-140, -126, -80, -128);
        c.lineTo(80, -128);
        c.quadraticCurveTo(140, -126, 150, -70);
        c.lineTo(160, 96);
        c.closePath();
      };
      f();
      c.fillStyle = '#e5391f';
      c.fill();
      c.save();
      f();
      c.clip();
      c.fillStyle = '#a92410';
      c.fillRect(84, -140, 90, 260);
      c.fillStyle = 'rgba(255,255,255,.5)';
      c.fillRect(-130, -96, 14, 120);
      c.restore();
      f();
      c.stroke();
      birrete(c, 0, -130, 1);
      cara(c, 0, 4, 1.02, mal);
    },
    flan(c, mal) {
      c.fillStyle = '#fff';
      c.beginPath();
      c.ellipse(0, 160, 178, 24, 0, 0, 7);
      c.fill();
      c.stroke();
      const f = () => {
        c.beginPath();
        c.moveTo(-138, 152);
        c.bezierCurveTo(-130, 40, -108, -60, -92, -110);
        c.quadraticCurveTo(0, -146, 92, -110);
        c.bezierCurveTo(108, -60, 130, 40, 138, 152);
        c.quadraticCurveTo(0, 182, -138, 152);
        c.closePath();
      };
      f();
      c.fillStyle = '#ffd36b';
      c.fill();
      c.save();
      f();
      c.clip();
      c.fillStyle = '#e9a93a';
      c.beginPath();
      c.ellipse(140, 40, 70, 220, 0.1, 0, 7);
      c.fill();
      c.fillStyle = '#8a3b12';
      c.beginPath();
      c.moveTo(-160, -150);
      c.lineTo(160, -150);
      c.lineTo(160, -84);
      c.quadraticCurveTo(108, -40, 84, -78);
      c.quadraticCurveTo(50, -100, 20, -78);
      c.quadraticCurveTo(-20, -94, -60, -76);
      c.quadraticCurveTo(-96, -16, -160, -80);
      c.closePath();
      c.fill();
      c.restore();
      f();
      c.stroke();
      birrete(c, 0, -136, 0.95);
      cara(c, 0, 26, 0.92, mal);
    },
    semaforo(c, mal) {
      c.fillStyle = '#6b565b';
      c.fillRect(-16, 150, 32, 36);
      c.strokeRect(-16, 150, 32, 36);
      c.fillStyle = '#ffbf1f';
      c.beginPath();
      c.roundRect(-104, -136, 208, 296, 26);
      c.fill();
      c.stroke();
      c.fillStyle = '#2b2226';
      c.beginPath();
      c.roundRect(-78, -116, 156, 178, 18);
      c.fill();
      [
        ['#ff5a3c', -84],
        ['#ffcf3f', -26],
        ['#37c06a', 32]
      ].forEach(([k, y], i) => {
        c.fillStyle = k;
        c.beginPath();
        c.arc(0, y, 25, 0, 7);
        c.fill();
        c.lineWidth = 5;
        c.stroke();
        c.fillStyle = Lamina.color.tinta;
        c.beginPath();
        c.arc(6, y + 3, 9, 0, 7);
        c.fill();
      });
      birrete(c, 0, -138, 0.95);
      cara(c, 0, 62, 0.92, mal, 1);
    },
    pincho(c, mal) {
      const v = '#3f9a4d',
        o = '#2c7238';
      c.lineCap = 'round';
      for (const [w, k] of [
        [62, Lamina.color.tinta],
        [44, v]
      ]) {
        c.strokeStyle = k;
        c.lineWidth = w;
        c.beginPath();
        c.moveTo(-80, 40);
        c.quadraticCurveTo(-150, 40, -146, -30);
        c.moveTo(80, 10);
        c.quadraticCurveTo(152, 10, 146, -62);
        c.stroke();
      }
      c.strokeStyle = Lamina.color.tinta;
      c.lineWidth = 10;
      c.lineCap = 'butt';
      const f = () => {
        c.beginPath();
        c.roundRect(-92, -134, 184, 270, 88);
      };
      f();
      c.fillStyle = v;
      c.fill();
      c.save();
      f();
      c.clip();
      c.fillStyle = o;
      c.fillRect(50, -140, 60, 290);
      c.restore();
      f();
      c.stroke();
      c.strokeStyle = Lamina.color.papel;
      c.lineWidth = 5;
      for (const [x, y] of [
        [-68, -64],
        [-74, 66],
        [70, -50],
        [66, 74],
        [-30, 106],
        [36, 108],
        [-146, -20],
        [146, -44]
      ]) {
        c.beginPath();
        c.moveTo(x - 9, y - 6);
        c.lineTo(x, y);
        c.lineTo(x + 9, y - 6);
        c.stroke();
      }
      c.strokeStyle = Lamina.color.tinta;
      c.lineWidth = 10;
      Lamina.poligono(
        c,
        [
          [-112, 118],
          [112, 118],
          [84, 186],
          [-84, 186]
        ],
        '#c4572b'
      );
      c.stroke();
      birrete(c, 0, -132, 0.92);
      cara(c, 0, 6, 0.88, mal);
    },
    tele(c, mal) {
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(-20, -118);
      c.lineTo(-92, -196);
      c.moveTo(24, -118);
      c.lineTo(108, -190);
      c.stroke();
      c.fillStyle = Lamina.color.rojo;
      for (const [x, y] of [
        [-92, -196],
        [108, -190]
      ]) {
        c.beginPath();
        c.arc(x, y, 12, 0, 7);
        c.fill();
        c.stroke();
      }
      c.lineWidth = 10;
      c.fillStyle = '#5b2f17';
      Lamina.poligono(
        c,
        [
          [-110, 130],
          [-84, 130],
          [-104, 188],
          [-126, 188]
        ],
        '#5b2f17'
      );
      c.stroke();
      Lamina.poligono(
        c,
        [
          [84, 130],
          [110, 130],
          [126, 188],
          [104, 188]
        ],
        '#5b2f17'
      );
      c.stroke();
      c.fillStyle = '#0f8b8d';
      c.beginPath();
      c.roundRect(-166, -120, 332, 256, 34);
      c.fill();
      c.stroke();
      c.fillStyle = '#ffe9c4';
      c.beginPath();
      c.roundRect(-138, -94, 220, 204, 44);
      c.fill();
      c.lineWidth = 8;
      c.stroke();
      c.fillStyle = Lamina.color.laton;
      for (const y of [-60, 0]) {
        c.beginPath();
        c.arc(124, y, 18, 0, 7);
        c.fill();
        c.lineWidth = 6;
        c.stroke();
      }
      c.lineWidth = 6;
      for (const y of [52, 70, 88]) {
        c.beginPath();
        c.moveTo(106, y);
        c.lineTo(142, y);
        c.stroke();
      }
      birrete(c, -20, -122, 0.8);
      cara(c, -28, 12, 0.95, mal);
    }
  };
  Lamina.campano = (c, x, y, s, mal) =>
    Lamina.anima(c, 'dir', x - 150 * s, y - 190 * s, 300 * s, 380 * s, () => campano0(c, x, y, s, mal));
  function campano0(c, x, y, s, mal) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.lineJoin = 'round';
    c.fillStyle = Lamina.color.tinta;
    c.beginPath();
    c.ellipse(0, 190, 150, 18, 0, 0, 7);
    c.globalAlpha = 0.35;
    c.fill();
    c.globalAlpha = 1;
    c.strokeStyle = Lamina.color.tinta;
    c.lineWidth = 10;
    (CUERPO[Lamina.directorId] || CUERPO.campano)(c, mal);
    c.restore();
  }
}
