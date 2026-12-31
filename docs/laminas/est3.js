/*
 * Estación 3, el Medioevo (semanas 27-38): mosaico, miniatura, azulejo y
 * heráldica.  El tono va del bermellón al lapislázuli, de ahí al turquesa
 * del islam y termina en el oro de la paja de Buridán.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[27] = {
    que: "Atenas frente a Jerusalén", tono: "#b0502e",
    dibujo: function (K) {
      var R = K.R, p = K.p, i, o = R(0, 0, 120, 120, "#e9b44c") + R(0, 0, 60, 120, "#2c5a86");
      // Atenas
      o += p("M12 47L35 31 58 47z", "#fbf3e0") + p("M22 45L35 36 48 45z", "#c65a34") + R(13, 49, 44, 5, "#fbf3e0");
      for (i = 0; i < 4; i++) o += R(16 + i * 10.7, 55, 6, 25, "#fbf3e0");
      o += R(12, 80, 46, 5, "#fbf3e0");
      // Jerusalén
      o += R(64, 56, 45, 29, "#a5432a") + R(79, 36, 15, 49, "#8a3322") + p("M76 37L86.5 22 97 37z", "#fbf3e0");
      for (i = 0; i < 4; i++) o += R(64 + i * 12.7, 50, 7, 8, "#a5432a");
      o += R(79, 44, 15, 41, "#8a3322") + p("M80.5 85V70a6 6 0 0 1 12 0V85z", "#3a1c16") + R(84, 46, 5, 9, "#e9b44c") + R(68, 64, 4, 8, "#e9b44c") + R(101, 64, 4, 8, "#e9b44c");
      // el suelo, partido
      return o + p("M0 85H58L52 97 60 107 55 120H0z", "#5f7a45") + p("M120 85H62L57 97 65 107 60 120H120z", "#7a5a32") + p("M58 0H63V85L58.5 97 66 107 61 120H55L60 107 52 97 58 85z", "#231914");
    }
  };

  L[28] = {
    que: "Las peras que robó Agustín", tono: "#a83a26",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#1f2c57") + C(27, 32, 10, "#f6e6b8") + C(32, 29, 9, "#1f2c57");
      function pera(x, y, s) { return G("translate(" + x + " " + y + ") scale(" + s + ")", p("M0-20C6-20 7-12 9-5 12 2 17 6 17 15 17 26 9 31 0 31S-17 26-17 15C-17 6-12 2-9-5-7-12-6-20 0-20z", "#e8b53a") + p("M4-18C8-12 7-7 10-1 13 5 17 8 17 15 17 26 9 31 0 31 10 26 11 14 7 4 5-3 6-10 4-18z", "#bf7f22") + S("M0-20Q1-26 4-30", "#7a4a26", 3)); }
      o += S("M120 12Q84 10 42 24", "#7a4a26", 7) + S("M88 14Q92 20 92 26M64 17V26", "#7a4a26", 4);
      o += p("M44 24Q30 24 24 40 42 42 44 24zM74 15Q70 0 88 2 88 14 74 15zM100 12Q110 16 112 34 98 30 100 12z", "#4f8a4a");
      o += pera(94, 48, 0.72) + pera(60, 52, 1.05);
      // la mano
      o += p("M20 120L38 92 60 102 50 120z", "#b8352a") + S("M33 97L57 108", "#e8b53a", 4);
      o += p("M42 94Q38 78 46 74 58 92 74 78 80 84 74 93 66 104 58 103z", "#e6ae84") + S("M46 86Q38 76 41 64", "#e6ae84", 8) + S("M68 90Q80 86 81 72", "#e6ae84", 7) + S("M66 86Q74 80 74 66", "#e6ae84", 7) + S("M77.5 70Q78 80 71 86", "#a8683f", 1.5);
      return o;
    }
  };

  L[29] = {
    que: "Las dos ciudades, una sobre la otra", tono: "#9a2f3e",
    dibujo: function (K) {
      var p = K.p, R = K.R;
      function ciudad(a, b, t, v) {
        return p("M14 60V42H28V34H40V60z", a) + p("M106 60V42H92V34H80V60z", a) + R(38, 28, 44, 32, a) + R(52, 14, 16, 46, b) +
          p("M49 15L60 0 71 15zM25 35L34 24 43 35zM77 35L86 24 95 35zM11 43L20 34 28 43zM92 43L100 34 109 43z", t) +
          p("M54 60V48a6 6 0 0 1 12 0V60z", v) + R(57, 21, 6, 9, v) + R(42, 38, 5, 8, v) + R(73, 38, 5, 8, v) + R(28, 43, 5, 8, v) + R(87, 43, 5, 8, v);
      }
      var o = R(0, 0, 120, 60, "#f0c04e") + R(0, 60, 120, 60, "#33182a");
      o += K.rueda(80, 24, function (a, x, y, i) { return i > 11 ? p("M60 60L" + (60 + x).toFixed(1) + " " + (60 + y).toFixed(1) + "L" + (60 + Math.cos(a + 0.13) * 80).toFixed(1) + " " + (60 + Math.sin(a + 0.13) * 80).toFixed(1) + "z", "#f8dc8c") : ""; });
      o += G("translate(8 11) scale(.87 .82)", ciudad("#fffaf0", "#e9dfcf", "#2f4f9a", "#2f4f9a")) + G("translate(8 109) scale(.87 -.82)", ciudad("#8c2f34", "#a93c36", "#150c16", "#f09a3c"));
      return o + R(0, 58, 120, 4, "#fffaf0");
    }
  };

  L[30] = {
    que: "La rueda de la fortuna", tono: "#86345a",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#4a2450");
      function gente(t, ropa) { return G(t, p("M-8 14Q-9-1 0-1T8 14z", ropa) + S("M-6 5L-11 13M6 5L11 13", ropa, 4.5) + C(0, -6, 5.6, "#f0c9a0")); }
      o += C(60, 66, 30, "none", 'stroke="#e9b23e" stroke-width="7"') + K.rueda(28, 8, function (a, x, y) { return S("M60 66L" + (60 + x).toFixed(1) + " " + (66 + y).toFixed(1), "#e9b23e", 4); }) + C(60, 66, 8, "#c93a2a", 'stroke="#e9b23e" stroke-width="3"');
      o += gente("translate(60 25) scale(1.15)", "#c93a2a") + p("M52 16V5L56.5 10 60 3 63.5 10 68 5V16z", "#ffd75e");
      o += gente("translate(25 66) rotate(-18) scale(1.15)", "#4f8a5a") + gente("translate(97 62) rotate(168) scale(1.15)", "#3f7fb5") + gente("translate(56 101) rotate(-90) scale(1.1)", "#b9a7a0");
      return o + p("M86 99l-2-10 6 4 4-7 4 6 6-3-2 10z", "#ffd75e");
    }
  };

  L[31] = {
    que: "La isla perdida de Gaunilo", tono: "#5f3f7c",
    dibujo: function (K) {
      var p = K.p, C = K.C, x, y, o = K.R(0, 0, 120, 120, "#27418c");
      for (y = 0; y < 8; y++) for (x = 0; x < 7; x++) o += S("M" + (x * 20 - (y % 2) * 10) + " " + (8 + y * 15) + "q5-7 10 0t10 0", "#5f7cc4", 1.8);
      o += p("M17 72Q14 56 32 52 40 40 60 42 82 38 90 52 108 58 103 74 98 88 76 86 60 94 44 87 22 88 17 72z", "#f3dfa6") + p("M24 70Q24 60 38 57 46 46 61 48 80 45 86 57 98 62 96 71 90 80 74 79 60 86 45 80 26 82 24 70z", "#4f9a55");
      o += p("M58 50Q50 62 60 68T58 90H66Q74 76 66 67T66 49z", "#8fc6e8");
      function arbol(a, b, s) { return G("translate(" + a + " " + b + ") scale(" + s + ")", K.R(-2.5, 0, 5, 16, "#6b3f22") + C(0, -7, 13, "#1f6a3c") + C(-5, -10, 3, "#ffcf4a") + C(5, -8, 3, "#ffcf4a") + C(-1, -1, 3, "#ffcf4a")); }
      o += arbol(40, 54, 1.15) + arbol(83, 57, 1);
      // el palacio de oro
      o += p("M52 46V28H57V22L62 14 67 22V28H72V46z", "#ffd75e") + p("M59 46V37a3 3 0 0 1 6 0V46z", "#b8352a");
      return o + S("M10 72Q8 50 28 44 38 6 62 6T94 44Q114 54 110 78 98 100 76 95 60 102 42 96 14 96 10 72z", "#fff", 2.6, 'stroke-dasharray="1 7"');
    }
  };

  L[32] = {
    que: "La rosa y el nombre «rosa»", tono: "#454a9c",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#f4e6c4"), i, a;
      function petalos(r, k, e) { return K.rueda(r, 5, function (t, x, y) { return '<circle cx="' + (Math.cos(t - 1.571) * r).toFixed(1) + '" cy="' + (Math.sin(t - 1.571) * r).toFixed(1) + '" r="' + k + '" ' + e + "/>"; }); }
      function hojas(e) { for (var q = "", j = 0; j < 5; j++) q += '<path d="M-6-27L0-42 6-27z" transform="rotate(' + (36 + j * 72) + ')" ' + e + "/>"; return q; }
      o += '<defs><clipPath id="l32-a"><path d="M-50-50H0V50H-50z"/></clipPath></defs>';
      // la palabra: solo el trazo
      a = 'fill="#f4e6c4" stroke="#2b2f6e" stroke-width="2.6"';
      i = hojas(a) + petalos(19, 15, a) + C(0, 0, 21, "#f4e6c4") + petalos(9, 8, a) + C(0, 0, 7, "#f4e6c4", 'stroke="#2b2f6e" stroke-width="2.6"');
      o += G("translate(60 52)", i);
      // la cosa: la mitad pintada
      i = hojas('fill="#3f7a48"') + petalos(19, 16.3, 'fill="#c22d2a"') + C(0, 0, 20, "#c22d2a") + petalos(9, 9, 'fill="#ee7a63"') + C(0, 0, 8, "#f0b93a");
      o += G("translate(60 52)", '<g clip-path="url(#l32-a)">' + i + "</g>") + S("M60 12V92", "#2b2f6e", 1.6);
      // la filacteria
      o += p("M16 84L28 90V104L14 98zM104 84L92 90V104L106 98z", "#2b2f6e") + p("M24 84Q60 96 96 84V101Q60 113 24 101z", "#fffaf0", 'stroke="#2b2f6e" stroke-width="2"');
      return o + '<text x="60" y="102" text-anchor="middle" font-family="Palatino, Georgia, serif" font-weight="700" font-size="14" letter-spacing="3" fill="#2b2f6e">ROSA</text>';
    }
  };

  L[33] = {
    que: "Las esferas y la luz que baja", tono: "#26588f",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#123a63"), i;
      function est(r, f) { return '<path d="M' + (60 - r) + " " + (60 - r) + "h" + 2 * r + "v" + 2 * r + "h-" + 2 * r + 'z" fill="' + f + '"/><path d="M' + (60 - r) + " " + (60 - r) + "h" + 2 * r + "v" + 2 * r + "h-" + 2 * r + 'z" fill="' + f + '" transform="rotate(45 60 60)"/>'; }
      o += est(43, "#e6b642") + est(38.5, "#f7ecd0");
      [["#1d4f86", 38], ["#2c8a9a", 32], ["#1d4f86", 26], ["#2c8a9a", 20], ["#1d4f86", 14]].forEach(function (v) { o += C(60, 60, v[1], v[0], 'stroke="#f7ecd0" stroke-width="1.3"'); });
      // la luz del intelecto agente
      o += p("M52 8H68L63 58H57z", "#ffe28a");
      [[38, -20, 3.4], [32, 150, 3.4], [26, 35, 3.2], [20, 200, 3], [38, 110, 3]].forEach(function (v) { i = v[1] * Math.PI / 180; o += C((60 + Math.cos(i) * v[0]).toFixed(1), (60 + Math.sin(i) * v[0]).toFixed(1), v[2] + 0.6, "#ffcf4a"); });
      return o + C(60, 60, 8, "#3f7a48") + p("M54 57q4-5 9-3 0 5-4 5-3 4-5-2z", "#f0dca8");
    }
  };

  L[34] = {
    que: "El algodón y el fuego", tono: "#1f6a80",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#1b7484"), x, y;
      for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) o += G("translate(" + (x * 30) + " " + (y * 30) + ")", p("M0-13L4-4 13 0 4 4 0 13-4 4-13 0-4-4z", "#155f6f"));
      // el algodón
      o += S("M37 108Q36 90 38 74", "#7a4a26", 4.5) + p("M37 96Q22 96 18 82 34 82 37 96z", "#8cb15a") + p("M20 60Q24 82 38 80T57 60L50 68 44 56 38 70 31 56 27 68z", "#7a4a26");
      o += C(27, 50, 12, "#fffaf0") + C(48, 50, 12, "#fffaf0") + C(38, 38, 13, "#fffaf0") + C(38, 55, 12, "#fffaf0") + S("M30 57Q38 52 38 42M46 57Q40 54 38 46", "#cdd8d4", 2.2);
      o += p("M20 62Q28 68 32 78L38 66 44 78Q49 68 57 62 56 80 38 82T20 62z", "#8f5a2e");
      // el fuego
      o += p("M84 22C88 38 104 44 104 68 104 86 95 95 84 95S64 86 64 70C64 58 71 54 72 42 78 46 79 50 80 54 86 46 88 34 84 22z", "#e2502a") + p("M85 48C88 58 97 62 97 76 97 88 91 94 84 94S71 88 71 78C71 70 75 68 77 62 79 64 80 66 81 69 85 63 87 56 85 48z", "#f7a531") + p("M84 70C87 76 91 78 91 85 91 91 88 94 84 94S77 91 77 86C77 80 82 78 84 70z", "#fff0b0");
      return o + S("M68 104L100 98M68 98L100 104", "#4a2c1a", 5.5);
    }
  };

  L[35] = {
    que: "El barco que aparece entre los «no»", tono: "#2a6b62",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#123f3f"), x, y, d = "";
      // «no», en hebreo y en judeoárabe, por todas partes menos donde está el barco
      for (y = 0; y < 8; y++) for (x = 0; x < 6; x++) d += "M" + (x * 23 - (y % 2) * 11) + " " + (y * 15.5 + 12) + "l6-7m-4.5.5l5.5 6.5m-1-4.5l.5-3m3.5-4.5v5h6q0 4-4 7";
      return o + S(d, "#d9b24a", 1.9) + K.R(16, 64, 84, 14, "#123f3f") + K.R(46, 16, 22, 50, "#123f3f") + K.p("M14 74H106Q100 98 82 100H38Q20 98 14 74z", "#f7ecd0") + K.p("M54 14H60V74H54zM51 20V68H16Q40 48 51 20zM63 24Q92 40 98 68H63z", "#f7ecd0") + K.p("M60 12L78 17 60 23z", "#f7ecd0");
    }
  };

  L[36] = {
    que: "Cinco caminos a una misma cima", tono: "#476f36",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#26428b"), c = "#fbeec6";
      o += K.rueda(1, 20, function (a) { return p("M60 32L" + (60 + Math.cos(a) * 80).toFixed(1) + " " + (32 + Math.sin(a) * 80).toFixed(1) + "L" + (60 + Math.cos(a + 0.15) * 80).toFixed(1) + " " + (32 + Math.sin(a + 0.15) * 80).toFixed(1) + "z", "#3d5cab"); });
      o += C(60, 31, 21, "#f0b93a") + C(60, 31, 15, "#fff3c4");
      o += p("M60 36C74 40 84 70 120 88V120H0V88C36 70 46 40 60 36z", "#3f7a3e") + p("M60 36C74 40 84 70 120 88V120H92C84 90 72 60 60 36z", "#2f6234");
      return o + p("M59 38Q40 74 0 92V101Q44 82 60 39zM59.5 39Q48 86 20 120H34Q56 86 60.5 39zM60 38L53 120H67zM60.5 39Q72 86 100 120H86Q64 86 59.5 39zM61 38Q80 74 120 92V101Q76 82 60 39z", c);
    }
  };

  L[37] = {
    que: "El escudo que detiene la espada", tono: "#74702a",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#8f2f28"), x, y;
      for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) o += p("M0-9L9 0 0 9-9 0z", "#a03c30", 'transform="translate(' + (x * 28 + (y % 2) * 14) + " " + (y * 28 + 4) + ')"');
      // el escudo, con el sol de Tomás en el pecho
      o += p("M14 42H78V72Q78 98 46 110 14 98 14 72z", "#fbf3e0") + p("M19 47H73V72Q73 94 46 104.5 19 94 19 72z", "#26428b");
      o += G("translate(46 73)", K.rueda(20, 12, function (a, u, v) { return S("M" + (u * 0.7).toFixed(1) + " " + (v * 0.7).toFixed(1) + "L" + u.toFixed(1) + " " + v.toFixed(1), "#f0c04e", 4); }) + C(0, 0, 11, "#f0c04e"));
      // la espada, que choca en el borde
      o += G("translate(68 48) rotate(48)", p("M-5.5-32H5.5V-8L0 1-5.5-8z", "#f3f5f4") + p("M0-32H5.5V-8L0 1z", "#aab5bc") + K.R(-14, -37, 28, 6, "#f0c04e") + K.R(-3, -48, 6, 12, "#2b1d14") + C(0, -50, 4.5, "#f0c04e"));
      return o + p("M66 50L50 40 61 38 54 22 67 32 72 18 76 34 M66 50", "#fff6d2") + p("M66 50L78 66 80 54 96 58 84 48 74 46z", "#fff6d2");
    }
  };

  L[38] = {
    que: "El asno entre dos montones iguales", tono: "#96671c",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#a9c4c0") + K.R(0, 84, 120, 36, "#6f8a45"), g = "#6d625c", l = "#f1e6d6";
      function heno(x) { return G("translate(" + x + " 90)", p("M-24 4Q-24-34 0-38 24-34 24 4z", "#e2a92f") + S("M-14-4Q-14-20-6-30M0-2V-24M14-4Q14-20 6-30M-20 0L-17-12M20 0L17-12", "#a8741a", 2.2) + p("M-22-10Q0-4 22-10V-5Q0 1-22-5z", "#8a4a22")); }
      o += heno(22) + heno(98);
      o += K.R(47, 80, 8, 26, "#4f4641") + K.R(65, 80, 8, 26, "#4f4641") + p("M42 88Q40 58 60 56T78 88Q60 96 42 88z", g);
      o += p("M52 42Q34 28 38 6 54 14 57 38z", g) + p("M68 42Q86 28 82 6 66 14 63 38z", g) + p("M50 36Q41 26 41 13 51 20 54 35zM70 36Q79 26 79 13 69 20 66 35z", "#d99f8c");
      o += p("M60 30Q76 32 74 48L70 70Q68 82 60 82T50 70L46 48Q44 32 60 30z", g) + p("M60 62Q71 62 70 72T60 84 50 72 60 62z", l) + p("M56 31L60 46 64 31Q60 22 56 31z", "#3a312d");
      return o + C(51.5, 50, 4, l) + C(68.5, 50, 4, l) + C(50.5, 50, 2.3, "#1c1613") + C(69.5, 50, 2.3, "#1c1613") + C(56, 72, 1.7, "#3a312d") + C(64, 72, 1.7, "#3a312d");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
