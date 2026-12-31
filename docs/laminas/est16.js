/* Estación 16, la teología de hoy: vitral, afiche, linóleo y pintura popular. */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {}, PLOMO = "#1b1724";

  // a stroke without fill, a piece of glass with its lead, a group
  function T(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function V(d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + PLOMO + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"/>'; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  // a ring of glass around 0,0, from r1 to r2, in n pieces
  function anillo(r1, r2, n, giro, col) {
    for (var q = "", i = 0; i < n; i++) {
      var P = [[r1, i], [r2, i], [r2, i + 1], [r1, i + 1]].map(function (v) { var a = (v[1] / n) * 2 * Math.PI + giro; return (Math.cos(a) * v[0]).toFixed(1) + " " + (Math.sin(a) * v[0]).toFixed(1); });
      q += V("M" + P[0] + "L" + P[1] + "A" + r2 + " " + r2 + " 0 0 1 " + P[2] + "L" + P[3] + "A" + r1 + " " + r1 + " 0 0 0 " + P[0] + "z", col[i % col.length]);
    }
    return q;
  }

  L[196] = {
    que: "Alguien solo ante el universo",
    tono: "#2b3f86",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 120, "#1a2352");
      // the sky, in glass
      q += G("translate(66 36)", anillo(58, 90, 18, 0.1, ["#1d2a66", "#24367c", "#1a2558"]) + anillo(38, 58, 14, 0.3, ["#2c4a9c", "#26408c", "#3a5cb0"]) + anillo(22, 38, 10, 0.2, ["#4a7cc8", "#6a4aa8", "#3f6cbc", "#8a5cb8"]) + anillo(9, 22, 8, 0, ["#f0c04a", "#e59a3a"]) + K.C(0, 0, 9.500, "#fff4cf", 'stroke="#1b1724" stroke-width="2"'));
      return q + V("M-2 84H122V100H-2z", "#16405c") + T("M52 90H82M58 95H76", "#f0c04a", 2) + V("M-2 104Q30 92 66 98T122 104V122H-2z", N ? "#b8ab98" : "#efe2c8") +
        K.p("M31 105Q30 86 37 79 34 67 41.500 64 49 67 46 79 53 86 52 105z", PLOMO) + T("M46 104L62 111", "#8a7c6c", 3);
    }
  };

  L[197] = {
    que: "Un caminante por el filo",
    tono: "#43505f",
    dibujo: function (K, N) {
      var a = "#14161c", b = N ? "#cdbd92" : "#ead9ab", r = "#c8321f";
      return K.R(0, 0, 60, 120, a) + K.R(60, 0, 60, 120, b) +
        // the ridge: light on the dark side, dark on the light one
        K.p("M60 46L0 116V120H60z", b) + K.p("M60 46L120 116V120H60z", a) +
        K.p("M60 46L42 84 48 90 34 120H60z", "#b9b3a6") + K.p("M60 46L76 82 70 92 88 120H60z", "#3a3f4a") +
        // the walker
        G("translate(60 47)", T("M-1-14L-7-1M1-14L6 3", r, 5) + K.p("M-6-30Q0-35 6-30L5-12H-5z", r) + K.C(1, -37, 5, r) + T("M4-26L13-18", r, 3.600) + T("M14-24L12 9", r, 2.200) + K.p("M-6-31H-11V-19H-5z", r));
    }
  };

  L[198] = {
    que: "Una radio con forma de capilla",
    tono: "#8f5a14",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 120, N ? "#173c40" : "#23595c"), i;
      for (i = 0; i < 4; i++) q += '<circle cx="60" cy="48" r="' + (44 + i * 12) + '" fill="none" stroke="' + (N ? "#23595c" : "#3a7c7c") + '" stroke-width="3"/>';
      q += K.R(0, 102, 120, 18, "#3a1f12") + K.p("M22 106V56Q24 26 60 9 96 26 98 56V106z", "#4a2410") + K.p("M27 102V57Q29 31 60 15 91 31 93 57V102z", "#b5702c") + K.R(20, 100, 80, 7, "#4a2410");
      // the loudspeaker, a church window
      q += V("M37 68V52Q40 34 60 24 80 34 83 52V68z", "#f4c04a", 2.600) + V("M37 68V52Q40 42 48 42 58 46 60 68z", "#e58a34") + V("M83 68V52Q80 42 72 42 62 46 60 68z", "#d9583a") + G("translate(60 40)", anillo(3.500, 12.500, 6, 0.52, ["#fbe08a", "#6fb0b0"]) + K.C(0, 0, 3.500, "#fff4cf", 'stroke="#1b1724" stroke-width="1.800"'));
      // the dial and the knobs
      return q + K.R(42, 74, 36, 11, "#fff0c0", 'stroke="#4a2410" stroke-width="2"') + T("M47 82V79M53 82V78M59 82V79M65 82V78M73 82V79", "#4a2410", 1.500) + T("M69 76V83", "#c8321f", 2.200) + [42, 60, 78].map(function (x) { return K.C(x, 93, 4.500, "#4a2410") + K.C(x - 1, 92, 1.600, "#e2a45c"); }).join("");
    }
  };

  L[199] = {
    que: "Un palo trabado en la rueda",
    tono: "#4c4a50",
    dibujo: function (K, N) {
      var t = "#17171b", q = K.R(0, 0, 120, 120, N ? "#77767a" : "#c9c6bf");
      q += K.p("M0 96H120V120H0z", "#4c4a50") + T("M8 104H34M14 112H60", "#8b888a", 2.400);
      function rueda(d) { return d + '<circle cx="54" cy="56" r="38" fill="none" stroke="' + t + '" stroke-width="10"/><circle cx="54" cy="56" r="38" fill="none" stroke="#8b888a" stroke-width="2"/>'; }
      q += rueda(G("translate(54 56)", K.rueda(1, 10, function (a, x, y) { return T("M" + (x * 8).toFixed(1) + " " + (y * 8).toFixed(1) + "L" + (x * 36).toFixed(1) + " " + (y * 36).toFixed(1), t, 5); })) + K.C(54, 56, 11, t) + K.C(54, 56, 4, "#c9c6bf"));
      // the stick: over the rim, through the spokes, against the axle
      return q + T("M112 118L58 26M101 99L94 82 103 73", t, 11.500) + T("M112 118L58 26M101 99L94 82 103 73", "#e0902c", 6.500) + T("M80 58L72 45M106 104L98 91", "#a85c18", 2) +
        // the blow
        T("M84 22L92 13M92 32L104 27M96 43L108 43", "#c8391f", 4);
    }
  };

  L[200] = {
    que: "Una ventana abierta sobre San Pedro",
    tono: "#1c7aa0",
    dibujo: function (K, N) {
      var p = K.p, i, q = K.R(0, 0, 120, 120, N ? "#3c1a30" : "#6d2f4e");
      q += K.R(30, 12, 60, 92, "#f3e3c0") + K.R(35, 17, 50, 82, N ? "#3d6c9c" : "#8fd0ea") + K.C(72, 34, 9, "#fff3c4");
      // the dome over the roofs
      q += K.R(59, 40, 2.400, 12, "#c99a2e") + K.R(56, 43, 8.400, 2.200, "#c99a2e") + K.R(56, 50, 8, 7, "#efe2c8") + p("M40 78Q40 57 60 56 80 57 80 78z", "#5f8fa8") + p("M60 56Q80 57 80 78H60z", "#3f6f8a") + T("M50 77Q51 62 58 57M70 77Q69 62 62 57", "#cfe2ea", 1.600) + K.R(38, 77, 44, 12, "#efe2c8");
      for (i = 0; i < 6; i++) q += K.R(41 + i * 7, 79, 3, 9, "#a98a5c");
      q += K.R(35, 88, 50, 11, "#c8703e") + p("M35 94L48 88 60 94 72 88 85 94V99H35z", "#a8502c");
      // the shutters, thrown open, and the curtain
      q += p("M30 12L8 4V112L30 104z", "#2f7f7a") + p("M90 12L112 4V112L90 104z", "#256660") + [22, 36, 50, 64, 78, 92].map(function (y) { return T("M12 " + (y - 3) + "L27 " + y + "M108 " + (y - 3) + "L93 " + y, "#7fc0b4", 3); }).join("");
      return q + p("M31 10H56Q48 28 44 44 38 62 22 74 26 80 14 92 6 78 14 66 30 48 31 10z", "#fffaf0") + T("M38 14Q38 44 22 66M47 14Q42 48 26 68", "#d8c9b4", 2) + K.R(26, 7, 68, 5, "#c99a2e") + K.R(24, 103, 72, 6, "#fff3d8");
    }
  };

  L[201] = {
    que: "Todo sube hacia el punto Omega",
    tono: "#1f7550",
    dibujo: function (K, N) {
      var i, q = K.R(0, 0, 120, 120, N ? "#0d2f2a" : "#14473c"), c = ["#1d5f4c", "#27785a", "#4a9a5c", "#8cb850", "#d9c648"];
      // the cone of evolution, turn by turn
      for (i = 0; i < 5; i++) q += '<ellipse cx="60" cy="' + (108 - i * 15) + '" rx="' + (56 - i * 10.500) + '" ry="' + (17 - i * 3) + '" fill="' + c[i] + '"/>';
      [-52, -34, -16, 2, 20, 38, 54].forEach(function (x, j) {
        q += T("M" + (60 + x) + " 112Q" + (60 + x * 0.55) + " 66 60 34", "#f7efc4", 2) + K.C((60 + x * 0.79).toFixed(1), 88 - (j % 3) * 3, 3.600, ["#e9792f", "#fff6d8", "#4aa3cf"][j % 3]) + K.C((60 + x * 0.4).toFixed(1), 60 + (j % 2) * 4, 2.400, ["#fff6d8", "#e9792f"][j % 2]);
      });
      return q + G("translate(60 32)", K.rueda(1, 20, function (a, x, y) { return y > 0.75 ? "" : T("M" + (x * 25).toFixed(1) + " " + (y * 25).toFixed(1) + "L" + (x * 30).toFixed(1) + " " + (y * 30).toFixed(1), "#f6d774", 2.200); })) + K.C(60, 32, 21, "#fbe9a4") +
        T("M49 43H56V39Q48 35 48 29 49 19 60 19 71 19 72 29 72 35 64 39V43H71", "#b3273c", 4.600);
    }
  };

  L[202] = {
    que: "Una cruz pintada en El Salvador",
    tono: "#a85a12",
    dibujo: function (K, N) {
      var p = K.p, C = K.C, o = "#1d1a20", w = 'stroke="#1d1a20" stroke-width="1.800"';
      function casa(x, y, c, t) { return K.R(x, y, 11, 10, c, w) + p("M" + (x - 2) + " " + y + "L" + (x + 5.5) + " " + (y - 7) + " " + (x + 13) + " " + y + "z", t, w) + K.R(x + 4, y + 4, 3.500, 6, o); }
      function ave(x, y, s, c) { return G("translate(" + x + " " + y + ") scale(" + s + " 1)", p("M-10 0Q-4-8 4-4L10-6 7-1Q5 6-3 5z", c, w) + p("M-4-1Q0-8-7-11-10-5-4-1z", "#f4c22e", w) + C(4, -2, 1.100, o)); }
      return K.R(0, 0, 120, 120, N ? "#8a4a14" : "#f0a33a") + G("translate(6 5) scale(.9)", p("M44 6H76V34H112V64H76V116H44V64H8V34H44z", "#fffaf0", 'stroke="#1d1a20" stroke-width="5" stroke-linejoin="round"') +
        K.R(46.500, 8.500, 27, 28, "#4ab0d0") + K.R(10.500, 36.500, 99, 25, "#4ab0d0") + K.R(46.500, 60, 27, 54, "#58a848") +
        // sun, birds, houses, maize
        C(60, 24, 8.500, "#f4c22e", w) + G("translate(60 24)", K.rueda(1, 10, function (a, x, y) { return T("M" + (x * 11).toFixed(1) + " " + (y * 11).toFixed(1) + "L" + (x * 13).toFixed(1) + " " + (y * 13).toFixed(1), "#d8391f", 2.400); })) +
        ave(26, 49, 1, "#d8391f") + ave(94, 49, -1, "#d8391f") + p("M46.500 62Q52 48 60 52T73.500 60V72H46.500z", "#2f7f3a", w) + casa(47, 70, "#fffaf0", "#d8391f") + casa(61, 70, "#f4c22e", "#8a3a9a") +
        p("M46.500 82Q60 78 73.500 82V90H46.500z", "#e9c05a", w) +
        [52, 60, 68].map(function (x) { return T("M" + x + " 113V94", "#1f5a2a", 2) + p("M" + x + " 108q-7-2-7-9 6 1 7 9zM" + x + " 104q7-2 7-9-6 1-7 9z", "#1f6a30") + K.R(x - 2.2, 92, 4.400, 8, "#f4c22e", 'rx="2" ' + 'stroke="#1d1a20" stroke-width="1.200"'); }).join(""));
    }
  };

  L[203] = {
    que: "El santuario del Gauchito Gil",
    tono: "#b3273c",
    dibujo: function (K, N) {
      var p = K.p, q = K.R(0, 0, 120, 78, N ? "#2c3f66" : "#a8d8e8") + K.R(0, 60, 120, 18, N ? "#5a4a5c" : "#f8e6c0") + K.R(0, 76, 120, 44, N ? "#6b6a34" : "#b8b04a") + p("M70 120L96 76H100L122 120z", "#55535c") + T("M93 118L97 96M98 88L98.400 82", "#f8e6c0", 2);
      // the red flags
      function bandera(x, y, h, s) {
        return T("M" + x + " " + y + "V" + h, "#4a2c1c", 2.600) + G("translate(" + x + " " + y + ") scale(" + s + ")", p("M0 0Q10-6 18 0T36-2L30 9 36 19Q26 24 18 19T0 20z", "#c4202c") + p("M18 0Q10-6 0 0V7Q9 1 18 6T32 5L36-2Q26 5 18 0z", "#e84a48"));
      }
      q += bandera(24, 40, 100, 0.8) + bandera(80, 40, 96, 0.8) + bandera(46, 14, 80, 1.15);
      // the little house on the roadside
      q += p("M22 66L48 46 74 66V70H22z", "#8a1420") + K.R(26, 68, 44, 38, "#d42a34") + p("M34 106V84Q34 74 48 74 62 74 62 84V106z", "#5a0f18") + K.R(20, 104, 56, 6, "#8a1420") +
        T("M48 79V96M42 85H54", "#f4c22e", 3.400) + [38, 45, 52, 59].map(function (x, i) { return K.R(x - 1.500, 99 - (i % 2) * 2, 3, 6, "#fff6e0") + p("M" + x + " " + (93 - (i % 2) * 2) + "q2.500 4 0 6-2.500-2 0-6z", "#f9a826"); }).join("");
      return q;
    }
  };

  L[204] = {
    que: "Un árbol que es una cruz",
    tono: "#7a2a1c",
    dibujo: function (K, N) {
      var t = "#170f10", q = K.R(0, 0, 120, 120, N ? "#5a1a14" : "#a83220") + K.C(60, 46, 36, N ? "#d9822e" : "#f2a03a") + K.C(60, 46, 27, N ? "#e8a850" : "#f9c764");
      q += K.p("M0 98Q60 86 120 98V120H0z", "#4a1712");
      // its shadow is a cross; so is the tree
      q += K.p("M56 98H64L70 120H50z", t) +
        K.p("M52 100Q56 84 55 54L16 50Q10 48 12 44L55 45 54 16Q56 9 61 12L64 45 106 41Q111 44 107 48L65 54Q65 86 70 100 60 95 52 100z", t) +
        T("M22 47L12 34M30 47L26 32 20 24M26 34L32 27M98 45L108 32M90 46L94 30 102 22M94 31L88 24M58 18L48 7M61 16L72 5M58 26L46 18M62 24L74 16", t, 2.800);
      return q + T("M58 92Q60 72 59 56", "#5a2a20", 2);
    }
  };

  L[205] = {
    que: "Una mujer derrama el perfume",
    tono: "#8b2f72",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 120, PLOMO), piel = "#a8683f";
      q += G("translate(42 46)", anillo(56, 100, 14, 0.2, N ? ["#5a2a6e", "#46205a", "#6e2f6a"] : ["#a24fb5", "#8a3a9a", "#b8579a"]) + anillo(34, 56, 12, 0, N ? ["#7a3a5a", "#8a4a3a"] : ["#d86a8c", "#e88a6a", "#c84a78"]) + anillo(1, 34, 9, 0.35, ["#f2b84a", "#f7cf6e", "#ec9f3a"]));
      // the perfume
      q += V("M22 57Q16 62 17 76L15 98Q4 102-2 110V122H52Q46 104 28 98L29 74Q29 62 33 58z", "#2f9a72", 2.400) + T("M22 70L21 100", "#a8e0c0", 2.600);
      // she, under her veil
      q += V("M82 12Q108 16 108 46 124 70 124 122H56Q56 92 72 70 62 40 68 22 74 12 82 12z", "#1d5fa8", 2.600) + V("M88 24Q98 36 92 52 104 80 92 122H74Q70 90 80 68z", "#2f7fd0", 2);
      q += V("M72 26Q82 20 88 30 92 46 84 58L76 62Q68 60 67 52L63 48 67 42Q66 32 72 26z", piel, 2) + T("M70 41H75M68 53H73", PLOMO, 2);
      // the arm and the jar of alabaster
      q += G("translate(39 52) rotate(-122) scale(.74)", V("M-7-31H7L5-22Q18-14 18 4 16 20 6 24H-6Q-16 20-18 4-18-14-5-22z", "#fbf4e6", 3) + V("M-9-37H9V-30H-9z", "#e0a51c", 3) + T("M-15-5Q0 2 15-5M-16 6Q0 13 16 6", "#d4a24a", 3));
      return q + V("M76 74L56 65Q50 58 44 60 40 64 44 68L50 76 74 92z", piel, 2) + V("M66 66L88 74 84 98 60 84z", "#2f7fd0", 2);
    }
  };

  L[206] = {
    que: "Un trono vacío bajo la luz",
    tono: "#5a2c91",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 120, N ? "#17102c" : "#271a48"), g = "#d9a02a", s = "#8a5f14";
      // light from a window that is not seen
      q += K.p("M2 0H64L112 106H20z", "#6b4aa8") + K.p("M8 0H26L52 106H24z", "#c4304a", 'opacity=".7"') + K.p("M44 0H60L108 106H80z", "#2f86c4", 'opacity=".75"') + K.p("M0 98H120V120H0z", "#120b22") + '<ellipse cx="62" cy="106" rx="46" ry="8" fill="#6a48a8"/>';
      // the throne
      q += K.p("M36 78V30Q38 20 46 24 48 10 60 6 72 10 74 24 82 20 84 30V78z", g) + K.p("M42 76V34Q44 28 50 31 52 18 60 14 68 18 70 31 76 28 78 34V76z", "#3a1240") + K.C(60, 6, 4, g) + K.C(38, 24, 3.500, g) + K.C(82, 24, 3.500, g) +
        T("M50 40L70 60M70 40L50 60M60 26L70 40M60 26L50 40", "#6a2a68", 2) + K.R(30, 56, 7, 48, g) + K.R(83, 56, 7, 48, s) + K.p("M26 58Q26 50 34 50 40 50 40 58zM80 58Q80 50 86 50 94 50 94 58z", g) +
        K.R(36, 76, 48, 12, s) + K.R(37, 88, 46, 16, "#3a1240") + K.p("M36 72Q36 66 44 66H76Q84 66 84 72 84 79 76 79H44Q36 79 36 72z", "#c4304a") + T("M42 70H70", "#ee7a86", 2.400);
      return q + K.R(24, 102, 72, 6, g) + K.R(18, 108, 84, 6, s);
    }
  };

  L[207] = {
    que: "Un arcoíris sobre la Tierra",
    tono: "#1d5fa8",
    dibujo: function (K, N) {
      var i, r = K.azar(207), q = K.R(0, 0, 120, 120, N ? "#0a0f26" : "#141b42");
      for (i = 0; i < 22; i++) q += K.C((r() * 120).toFixed(0), (r() * 80).toFixed(0), (0.7 + r()).toFixed(1), "#fff");
      ["#c4304a", "#e9792f", "#f2c12e", "#2f9a5c", "#2f86c4", "#7b3aa6"].forEach(function (c, i) { q += K.C(60, 84, 60 - i * 6, c); });
      q += K.C(60, 84, 24, N ? "#0a0f26" : "#141b42") + K.C(60, 108, 45, "#2a78c0");
      return q + '<defs><clipPath id="l207-a"><circle cx="60" cy="108" r="45"/></clipPath></defs><g clip-path="url(#l207-a)">' + K.p("M22 72Q34 60 48 64 58 66 52 74 46 78 48 84 56 88 54 98 48 112 42 122 36 112 34 98 24 92 22 72zM70 66Q82 62 92 74 104 84 104 100 94 96 90 104 88 116 80 114 74 106 76 96 66 94 66 84 68 78 74 76 68 72 70 66z", "#4fa85a") + T("M30 66Q48 58 62 62M60 100Q72 104 84 98M22 104Q32 100 40 104", "#eaf6fb", 3.600) + K.p("M96 60Q106 84 96 122H120V60z", "#0a1a40", 'opacity=".35"') + "</g>";
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
