/*
 * Láminas de la estación 13, África y su diáspora (semanas 157-168).  El color
 * va del oro de la mañana al rojo de la tarde y al índigo de la noche.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};

  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  // a line without filling
  function l(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }

  L[157] = {
    que: "El corazón pesado contra la pluma", tono: "#8f6a0c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#ecd394"), i, n = "#2b1a10";
      for (i = 0; i < 8; i++) o += K.R(0, 6 + i * 15, 120, 1.4, "#d9b970");
      o += K.R(0, 101, 120, 19, "#1d6f73") + K.R(0, 98, 120, 4, n);
      o += K.R(57, 26, 6, 73, n) + K.p("M46 99l6-8h16l6 8z", n) + K.C(60, 24, 6, "#b5402a", 'stroke="' + n + '" stroke-width="2.5"');
      o += K.R(20, 33, 80, 5, n) + l("M27 38L15 75M27 38L39 75M93 38L81 75M93 38L105 75", n, 1.8);
      o += K.p("M11 75h32q-3 9-16 9t-16-9z", "#c98a1b", 'stroke="' + n + '" stroke-width="2"') + K.p("M77 75h32q-3 9-16 9t-16-9z", "#c98a1b", 'stroke="' + n + '" stroke-width="2"');
      // the heart, as the sign «ib»: a little jar with its two veins
      o += K.p("M20 48h14v5q8 2 7 10-2 9-11 12h-6q-9-3-11-12-1-8 7-10z", "#b5402a", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + K.R(17, 45, 20, 5, n);
      o += K.p("M90 75q-9-15-5-28 3-8 11-9 7 6 5 17-2 12-8 20z", "#fffaf0", 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"') + l("M92 74q1-15 2-28M86 56l6 4M86 63l6 4M101 52l-7 5", n, 1.5);
      return o;
    }
  };

  L[158] = {
    que: "Zera Yacob reza en su cueva", tono: "#a2661a",
    dibujo: function (K) {
      var boca = "M24 106Q14 70 30 44 42 20 66 20q24 3 31 30 7 26 1 56z", n = "#2a1510", o = K.R(0, 0, 120, 120, "#3b1f14");
      o += K.p("M14 108Q4 70 22 38 36 11 66 11q32 4 40 36 8 30 1 61z", "#6b3417") + '<clipPath id="l158-a"><path d="' + boca + '"/></clipPath><g clip-path="url(#l158-a)">' + K.R(0, 0, 120, 120, "#f7cf6d");
      o += K.rueda(1, 14, function (a) { return g("translate(78 46) rotate(" + (a * 180 / Math.PI).toFixed(1) + ")", K.p("M18-2.600L90-13V13L18 2.600z", "#fbe7ab")); });
      o += K.C(78, 46, 16, "#fffbe6") + K.C(78, 46, 11.5, "#f2a62b") + K.p("M70 110V84l8-1 3-10h20v37z", "#c2752f") + "</g>";
      o += K.p("M0 98q28-5 60-4t60 5v21H0z", n);
      // sitting, wrapped in the white shamma, with the face and the hands up
      o += K.p("M22 101q0-10 9-14-1-20 13-24l11 4q4 8 4 17 11 4 13 14-26 7-50 3z", "#fffaf0") + l("M36 68q-2 14 6 22 10 5 22 6", "#d3bd98", 3) + l("M52 74L64 66 66 57", "#5a2d18", 4.5) + K.p("M47 65l15-2 3 6-15 14z", "#fffaf0");
      o += K.p("M42 47q9-6 14 0l2 6 3 4-3 1q0 6-5 6l-1 5H43z", "#5a2d18") + K.p("M38 62Q32 46 44 41q10-3 14 6-9-1-11 5-1 6-3 12z", "#fffaf0") + K.p("M57 59q1 8-5 10-5-2-3-6 5 0 8-4z", n);
      return o + K.p("M21 99q26 6 52-2l1 4q-27 8-53 2z", "#a62f22");
    }
  };

  L[159] = {
    que: "Las cabezas de barro del alfarero Ajala", tono: "#b1561c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#4a1c12"), i;
      function cabeza(t, a, b, n, rota) {
        var q = K.p("M-9 22V38h18V22z", b) + K.p("M0-30C15-30 21-17 20-3 19 12 11 27 0 27S-19 12-20-3C-21-17-15-30 0-30z", a);
        q += K.p("M-20-6q-4 0-3 6t4 6zM20-6q4 0 3 6t-4 6z", b);
        for (i = -2; i < 3; i++) q += l("M" + i * 6.4 + " " + (-25 + Math.abs(i) * 3) + "V-13", b, 1.3) + l("M" + i * 5.4 + " 21V" + (15 - Math.abs(i)), b, 1.1);
        q += l("M-14-7q5-4 10 0M4-7q5-4 10 0", n, 1.8) + K.p("M-15-1q5-5 11 0-6 4-11 0zM4-1q6-5 11 0-5 4-11 0z", n);
        q += K.p("M-2-2h4l3 9q-5 3-10 0z", b) + K.p("M-6 14q3-2.5 6-1.5 3-1 6 1.5-6 4-12 0z", n);
        q += l("M-10 29H10M-9.5 34H9.5", n, 1.3);
        return g(t, q + (rota ? l(rota, "#f0a04a", 2) : ""));
      }
      o += K.p("M8 120V62Q10 12 60 12t52 50v58z", "#8d2f16") + K.p("M22 120V66Q24 24 60 24t38 42v54z", "#e07a1f") + K.p("M36 120V70q2-34 24-34t24 34v50z", "#f9c04d");
      o += cabeza("translate(26 68) rotate(-9) scale(.8)", "#7a4530", "#5e3120", "#2a1410", "") + cabeza("translate(94 68) rotate(9) scale(.8)", "#7a4530", "#5e3120", "#2a1410", "");
      o += l("M18 44l6 9-5 7 7 8M101 44l-5 10 6 6-6 9", "#23100c", 2.4);
      o += cabeza("translate(60 61) scale(1.14)", "#c8642a", "#9c4418", "#3a170c", "");
      return o + K.R(0, 100, 120, 20, "#2b120c") + K.R(0, 98, 120, 4, "#6d2a16");
    }
  };

  L[160] = {
    que: "Dos cocodrilos con un solo estómago", tono: "#a63d17",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#e3a93c"), n = "#24140d", i;
      for (i = 0; i < 6; i++) o += K.R(0, i * 24 - 1, 120, 1.6, "#cf922a") + K.R(i * 24 - 1, 0, 1.6, 120, "#cf922a");
      // seen from above: the snout with its two eyes, the paws, the saw of the tail
      function pata(s, y) { return l("M" + 6 * s + " " + 15 * y + "L" + 15 * s + " " + 19 * y + "L" + 14 * s + " " + 27 * y, n, 4.6) + l("M" + 11 * s + " " + 29 * y + "L" + 14 * s + " " + 27 * y + "L" + 18 * s + " " + 29 * y, n, 2.6); }
      function coco(c) {
        var q = K.p("M-3.5-53Q0-55 3.5-53L6-38Q9-35 7-29L9-16V16Q8 26 4.5 34L8 36 3.5 40 6.5 43 2.5 47 0 55-2.5 47-6.5 43-3.5 40-8 36-4.5 34Q-8 26-9 16V-16L-7-29Q-9-35-6-38z", n);
        return q + pata(1, -1) + pata(-1, -1) + pata(1, 1) + pata(-1, 1) + K.C(-3.6, -35, 1.9, c) + K.C(3.6, -35, 1.9, c) + l("M0-50V-41", c, 1.4);
      }
      o += g("translate(60 61) rotate(-45)", coco("#e3a93c")) + g("translate(60 61) rotate(45)", coco("#e3a93c"));
      return o + K.C(60, 61, 15, "#b23a1a", 'stroke="' + n + '" stroke-width="4"') + K.C(60, 61, 7, "#e3a93c") + K.C(60, 61, 3, n);
    }
  };

  L[161] = {
    que: "Hormigas que cargan juntas una hoja", tono: "#96301f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f3cf86") + K.C(60, 54, 45, "#f8e2ae"), n = "#2a110d";
      o += K.p("M0 98q30-7 60-6t60 6v22H0z", "#96301f") + K.p("M0 106q30-6 60-5t60 5v14H0z", "#742318");
      o += K.p("M10 50Q26 17 66 20q28 3 44 25Q92 68 58 66 28 65 10 50z", "#3c7d33") + K.p("M10 50Q26 17 66 20q28 3 44 25-50-7-100 5z", "#5a9c42");
      o += l("M6 51Q56 36 110 45M34 45l8-15M54 42l10-18M76 42l10-12M36 46l10 13M58 43l8 18M80 43l5 13", "#24551f", 1.8);
      function h(x, y, s) {
        return g("translate(" + x + " " + y + ") scale(" + s + ")", '<ellipse cx="-11" cy="0" rx="7.5" ry="5.8" fill="' + n + '"/><ellipse cx="-1" cy="-2" rx="5.5" ry="3.8" fill="' + n + '"/>' + K.C(9, -5, 5.2, n) +
          l("M-3 0L-10 12M0 0L-1 13M3-1L10 12", n, 2) + l("M12-8L13-18M9-9L6-19M1-4L-3-17", n, 1.8) + l("M13-3l4 1", n, 2));
      }
      return o + h(30, 82, 1) + h(62, 80, 1) + h(94, 82, 1);
    }
  };

  L[162] = {
    que: "El volcán de Martinica al amanecer", tono: "#8f2b3c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#3b1d3f") + K.R(0, 22, 120, 98, "#8f2b3c") + K.R(0, 42, 120, 78, "#d9542f") + K.R(0, 60, 120, 60, "#f3a13a");
      o += K.C(84, 74, 17, "#ffe9a8");
      o += K.p("M48 32q-9-6-3-13 0-9 11-8 5-9 15-3 13-3 13 6 8 6-1 10-5 9-15 5-6 7-11 5z", "#1f1424");
      o += K.p("M4 86Q34 72 48 32l7 4 6-3 6 4Q80 74 116 86z", "#17302b") + K.p("M61 33l6 4Q80 74 116 86H70Q58 62 61 33z", "#2c5644") + K.p("M52 35l3 1 6-3-1 14-4 7z", "#f3a13a");
      o += K.R(0, 85, 120, 35, "#1c5a6b") + K.p("M0 94h38l6 3H0zM70 92h50v3H64zM20 104h46v3H14z", "#ffce7a");
      // a canoe with its square sail
      return o + K.p("M78 100h30q-3 9-9 9H86q-6 0-8-9z", "#1f1424") + K.p("M92 76l14 21H92z", "#fff3d6") + K.R(90, 74, 2.4, 27, "#1f1424");
    }
  };

  L[163] = {
    que: "Un rostro negro y su máscara blanca", tono: "#7d2a4c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#d8586a") + K.p("M0 0H120V26L0 96z", "#eda35c"), n = "#2a1418";
      var cara = "C55 16 62 24 62 36C62 40 60 42 61 46C62 51 68 55 68 59C68 62 63 62 62 63C67 65 67 69 64 71C67 73 66 77 62 77C61 80 64 83 60 86";
      o += K.p("M36 16" + cara + "C55 90 47 88 44 90C43 97 46 104 58 112L58 120H4V112C16 106 20 98 18 84C8 72 6 56 9 42C12 26 22 16 36 16z", n);
      o += K.p("M9 42C12 26 22 16 36 16 52 16 58 22 61 31 48 27 34 32 28 44c-2 8-3 14-8 18z", "#120709") + l("M48 45q6-3 9 0M31 55q-6-2-6 5t6 6", "#6d3a34", 2);
      o += g("translate(26 1)", K.p("M46 15" + "C57 17 62 24 62 36C62 40 60 42 61 46C62 51 68 55 68 59C68 62 63 62 62 63C67 65 67 69 64 71C67 73 66 77 62 77C61 80 64 83 60 86C56 90 50 89 46 87C56 66 56 36 46 15z", "#fffaf2") +
        K.p("M46 15C56 36 56 66 46 87l-4-2C50 64 50 38 42 17z", "#c9b8b4") + K.p("M54 47q4-4 7 0-3 4-7 0z", n) + l("M59 70h5", n, 2));
      // the hand that holds it
      return o + K.p("M74 120q-2-14 0-20 0-8 3-14 3-3 5 1l1 6q6-8 11-7 4 2-1 7l-5 7q2 12 1 20z", "#4a2520");
    }
  };

  L[164] = {
    que: "La estrella negra, sostenida entre todos", tono: "#6a2c5a",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 38, "#c22f2b") + K.R(0, 38, 120, 36, "#f2b928") + K.R(0, 74, 120, 46, "#2f7a3f"), d = "", i, a, r;
      for (i = 0; i < 10; i++) { a = i * Math.PI / 5 - Math.PI / 2; r = i % 2 ? 13 : 33; d += (i ? "L" : "M") + (60 + Math.cos(a) * r).toFixed(1) + " " + (47 + Math.sin(a) * r).toFixed(1); }
      o += K.C(60, 47, 38, "#fbe3a0", 'opacity=".55"') + K.p(d + "z", "#17100d");
      function brazo(x, y, h, t, c, m) {
        return g("translate(" + x + " " + y + ") rotate(" + t + ")", K.p("M-6 " + h + "L-4.5 12H4.500L6 " + h + "z", c) + K.p("M-5 14Q-8 6-7 0q1-2 3-1l1 4V-6q1.5-2 3 0 1.5-3 3 0 1.8-2 3 .5L6 3Q7 9 5 14z", c) + K.R(-6, 26, 12, 7, m));
      }
      o += brazo(30, 72, 60, 14, "#5b2e1c", "#f2b928") + brazo(90, 72, 60, -14, "#7a4426", "#c22f2b") + brazo(46, 81, 60, 5, "#3a1b12", "#fffaf0") + brazo(75, 81, 60, -5, "#4a2417", "#f2b928");
      return o;
    }
  };

  L[165] = {
    que: "África armada con estantes de libros", tono: "#56306a",
    dibujo: function (K) {
      var af = "M35 13L46 12 56 11 58 16 66 21 69 18 81 20 85 25 92 41 98 48 107 46 104 53 100 58 93 65 92 69 93 76 93 81 87 86 87 91 84 95 82 100 78 104 71 105 66 105 64 99 62 93 59 85 60 77 59 70 55 63 55 57 50 53 44 54 33 55 25 51 21 45 20 41 22 34 27 25 31 20z", mg = "M103 78l1 4-4 13-4-1 1-9z";
      var c = ["#c9421f", "#e9ab22", "#2f7a3f", "#f6ead0", "#2e5a9a", "#8a2f5a"], r = K.azar(165), o = K.R(0, 0, 120, 120, "#efdcb4") + K.C(60, 60, 54, "#f8ecd0"), y, x, w, h;
      o += '<clipPath id="l165-a"><path d="' + af + mg + '"/></clipPath><g clip-path="url(#l165-a)">' + K.R(0, 0, 120, 120, "#2b1720");
      for (y = 0; y < 6; y++) {
        for (x = 14; x < 110; x += w + 0.9) { w = 4 + Math.floor(r() * 4); h = 12.5 + r() * 3; o += K.R(x, (10 + y * 17 + 16 - h).toFixed(1), w, h.toFixed(1), c[Math.floor(r() * 6)]); }
        o += K.R(0, 26 + y * 17, 120, 2.6, "#7b4a28");
      }
      return o + '</g><path d="' + af + mg + '" fill="none" stroke="#2b1720" stroke-width="3" stroke-linejoin="round"/>';
    }
  };

  L[166] = {
    que: "Una mujer con un árbol por tocado", tono: "#453673",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f0a354") + K.C(76, 50, 40, "#f9cf7a"), n = "#2b1512", q, v = ["#1f5a38", "#2f7a3f", "#5a9a3e"];
      q = K.p("M52 50C62 48 66 54 65 60C64 64 68 67 71 70C72 73 67 73 67 74C71 76 70 79 68 80C70 82 69 85 66 85C66 89 67 92 62 93C57 95 52 92 49 95C48 102 54 106 68 111V126H14V113C28 106 33 98 32 86C26 76 28 56 52 50z", n);
      // the wrap, its folds turned into branches
      q += K.p("M66 60C54 58 40 66 31 84 22 72 22 54 32 42L58 40C66 46 68 54 66 60z", "#453673") + l("M64 53C50 52 36 60 27 74M60 45C48 44 34 50 25 62", "#e9ab22", 2.6);
      [[24, 38, 14, 0], [40, 24, 16, 1], [62, 18, 15, 0], [82, 28, 14, 1], [78, 42, 10, 0], [34, 42, 12, 2], [54, 32, 15, 2], [68, 34, 10, 1]].forEach(function (m) { q += K.C(m[0], m[1], m[2], v[m[3]]); });
      [[28, 30], [44, 18], [62, 24], [78, 30], [40, 38], [58, 40], [76, 44], [24, 44]].forEach(function (m) { q += K.C(m[0], m[1], 2.8, "#f6d24e"); });
      return o + g("translate(7 4)", q + K.C(41, 85, 4.4, "none", 'stroke="#e9ab22" stroke-width="2.4"') + l("M35 104q12 9 26 5M32 109q14 9 32 6", "#e9ab22", 2.6));
    }
  };

  L[167] = {
    que: "Grilletes y fuegos del 4 de Julio", tono: "#33386f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#161a3f"), h = "#8d93a8", s = "#c7cbd8", n = "#0c0e24";
      function fuego(x, y, r, c, m) {
        return g("translate(" + x + " " + y + ")", K.rueda(r, m, function (a, u, w) { return l("M" + (u * 0.3).toFixed(1) + " " + (w * 0.3).toFixed(1) + "L" + (u * 0.8).toFixed(1) + " " + (w * 0.8).toFixed(1), c, 2.4) + K.C(u.toFixed(1), w.toFixed(1), 2, c); }));
      }
      o += fuego(38, 36, 22, "#f0503f", 12) + fuego(80, 30, 19, "#fff6e0", 10) + fuego(62, 52, 13, "#f5bd3a", 9);
      o += K.p("M0 92q60-10 120 0v28H0z", "#0c0e24");
      function aro(x, t) {
        return g("translate(" + x + " 82) rotate(" + t + ")", K.C(0, 0, 16, "none", 'stroke="' + n + '" stroke-width="13"') + K.C(0, 0, 16, "none", 'stroke="' + h + '" stroke-width="8"') + l("M-13-9A16 16 0 0 1 9-13", s, 2.6) + K.R(-6, 12, 12, 10, h, 'rx="2" stroke="' + n + '" stroke-width="2"') + K.C(0, 17, 2, n));
      }
      o += aro(32, 14) + aro(88, -14);
      // the chain
      [[46, 100, 30], [60, 104, 0], [74, 100, -30]].forEach(function (e, i) { o += g("translate(" + e[0] + " " + e[1] + ") rotate(" + e[2] + ")", '<rect x="-9" y="-5" width="18" height="10" rx="5" fill="none" stroke="' + n + '" stroke-width="7"/><rect x="-9" y="-5" width="18" height="10" rx="5" fill="none" stroke="' + (i === 1 ? s : h) + '" stroke-width="3.6"/>'); });
      return o;
    }
  };

  L[168] = {
    que: "La carta de la cárcel de Birmingham", tono: "#23365f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#23365f"), i, j;
      for (i = 0; i < 8; i++) for (j = 0; j < 5; j++) o += K.R(j * 30 - (i % 2 ? 15 : 0) + 1, i * 15 + 1, 28, 13, (i * 3 + j) % 4 ? "#2f4676" : "#3a5488");
      o += K.R(24, 14, 72, 66, "#111c38") + K.R(29, 19, 62, 58, "#f08a3c") + K.R(29, 19, 62, 20, "#d5574a") + K.R(29, 60, 62, 17, "#fbd070") + K.C(60, 62, 12, "#fff3cf") + K.R(29, 68, 62, 9, "#33406b");
      for (i = 0; i < 4; i++) o += K.R(38 + i * 13, 16, 5, 62, "#0d152c");
      o += K.R(16, 78, 88, 7, "#8fa3cb") + K.R(16, 85, 88, 4, "#111c38");
      // the sheets, over the sill, and the pen
      o += g("translate(56 86) rotate(-7)", K.R(-22, -16, 42, 34, "#c9bfa6") + K.R(-19, -20, 42, 35, "#fffaf0") + l("M-13-13H16M-13-7H17M-13-1H14M-13 5H16M-13 11H2", "#23365f", 2));
      return o + g("translate(80 88) rotate(38)", K.p("M-3-26h6V8L0 16-3 8z", "#e9ab22") + K.p("M-3 8h6L0 16z", "#1a1410") + K.R(-3, -26, 6, 6, "#c9421f"));
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
