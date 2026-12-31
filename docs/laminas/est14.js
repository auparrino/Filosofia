/*
 * Láminas de la estación 14, Abya Yala y América Latina (semanas 170-181).  El
 * color sale de la cochinilla, pasa por el maíz y las hojas y llega al agua.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};

  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  // a line without filling
  function l(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }

  L[170] = {
    que: "La palabra que florece: flor y canto", tono: "#a81f4e",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#efd9a8"), n = "#2d1512", b = 'stroke="' + n + '" stroke-width="2.2" stroke-linejoin="round"';
      function flor(x, y, s, c) { return g("translate(" + x + " " + y + ") scale(" + s + ")", K.rueda(6, 5, function (a, u, w) { return K.C(u.toFixed(1), w.toFixed(1), 5, c, 'stroke="' + n + '" stroke-width="1.8"'); }) + K.C(0, 0, 4, "#f0b429", 'stroke="' + n + '" stroke-width="1.6"')); }
      // the speech scroll of the codices
      o += l("M50 74C66 72 74 62 72 48 70 34 80 24 92 28 104 33 104 50 92 52 84 52 82 42 89 41", n, 13) + l("M50 74C66 72 74 62 72 48 70 34 80 24 92 28 104 33 104 50 92 52 84 52 82 42 89 41", "#1f8a8c", 8);
      o += l("M64 82C74 84 82 78 86 70", n, 10) + l("M64 82C74 84 82 78 86 70", "#1f8a8c", 5.5);
      o += flor(64, 36, 1.05, "#c8264f") + flor(90, 68, 1.05, "#d9542f") + flor(80, 16, 0.8, "#c8264f") + flor(104, 56, 0.7, "#fffaf0");
      // the singer
      o += K.p("M26 46C38 45 45 50 45 57 45 61 51 64 51 68 51 71 46 71 46 72 50 74 49 77 46 78 48 81 47 84 44 85 43 90 40 92 34 92L34 100 48 108V120H4V60z", "#b5653a", b);
      o += K.p("M45 55C40 52 32 56 30 64L29 92 10 96C2 80 4 46 26 42 38 41 45 48 45 55z", n) + K.R(6, 50, 40, 6, "#c8264f", 'transform="rotate(-8 26 53)" ' + b) + K.C(28, 74, 4.5, "#1f8a8c", b) + l("M37 63q3-2 6 0", n, 2.2);
      return o + K.p("M34 100L48 108V120H4V104z", "#fffaf0", b) + l("M8 111l5-4 5 4 5-4 5 4 5-4 5 4 5-4", "#c8264f", 2);
    }
  };

  L[171] = {
    que: "El mundo al revés de Guamán Poma", tono: "#b5303a",
    dibujo: function (K) {
      var n = "#33180f", b = 'stroke="' + n + '" stroke-width="2.4" stroke-linejoin="round"', o = K.R(0, 0, 120, 120, "#f1e2c0"), q;
      q = K.C(60, 30, 13, "#e9ab22", b) + K.rueda(1, 12, function (a) { return g("translate(60 30) rotate(" + (a * 180 / Math.PI) + ")", l("M17 0H23", n, 2.4)); });
      q += K.p("M-4 92L14 62 30 80 56 58 78 82 104 60 126 88z", "#b5303a", b);
      q += K.p("M-4 82Q60 70 124 82V124H-4z", "#7a8f3a", b) + l("M0 96Q60 86 120 96M0 108Q60 98 120 108", n, 1.6);
      // the house and the llama
      q += K.p("M18 90V68h26v22z", "#fffaf0", b) + K.p("M13 70L31 52 49 70z", "#c98a3a", b) + K.R(27, 76, 8, 14, n);
      q += g("translate(-14 -19) scale(1.2)", K.p("M66 90V73q-4-2-4-6l3-1q3 2 8 2h11V52l-1-7 4 4h5q7 1 7 5-1 3-7 2v14q0 5-4 7v13h-5V79H71v11z", "#fffaf0", b) + K.C(90, 52, 1.6, n));
      return o + g("rotate(180 60 60)", q);
    }
  };

  L[172] = {
    que: "La gente de maíz, de ojos empañados", tono: "#b34a22",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#1d4a3a") + K.C(60, 58, 47, "#2a6148"), i, j, x, d = "#3a1c0c";
      o += '<clipPath id="l172-a"><path d="M60 12C80 12 86 34 85 60 84 88 76 106 60 106S36 88 35 60C34 34 40 12 60 12z"/></clipPath><g clip-path="url(#l172-a)">' + K.R(30, 8, 60, 104, "#c97f12");
      for (i = 0; i < 12; i++) for (j = 0; j < 7; j++) { x = 60 + (j - 3) * 8.4; o += K.R((x - 3.7).toFixed(1), 10 + i * 8.2, 7.4, 7.2, (i + j * 2) % 5 ? "#f6c53a" : "#fbdc78", 'rx="2.6"'); }
      o += "</g>" + K.p("M60 28C74 28 78 40 77 52 76 66 70 76 60 76S44 66 43 52C42 40 46 28 60 28z", "#e39a24");
      // the eyes, and the breath that clouds them
      o += K.p("M45 49q7-8 13 0-6 7-13 0zM62 49q6-8 13 0-7 7-13 0z", "#fffaf0") + K.C(52, 49, 3.4, d) + K.C(68, 49, 3.4, d) + l("M44 41q7-5 13 0M63 41q6-5 13 0", d, 2.2) + K.p("M58 50h4l3 9q-5 3-10 0z", "#b96c10") + K.p("M52 66q8-4 16 0-8 6-16 0z", "#8a3413");
      o += K.p("M-6 36Q14 46 24 40q10-7 19-2 8-6 16 0 9-5 15 2 10 1 8 10-1 9-12 8-7 6-15 1-8 4-14-1Q22 64-6 56z", "#e6f1f2", 'opacity=".58"') + l("M8 48Q24 54 36 48 44 42 38 38 32 37 33 43M4 40Q14 45 20 42", "#ffffff", 2.4);
      return o + K.p("M60 116C36 114 22 96 24 66 32 84 44 92 60 100 76 92 88 84 96 66 98 96 84 114 60 116z", "#6fa043") + K.p("M60 116C44 108 36 98 24 66 44 80 56 92 60 116z", "#8fbb55") + l("M60 114Q58 90 34 76M60 114Q64 92 86 76", "#3f7030", 1.8);
    }
  };

  L[173] = {
    que: "La sombra piramidal de Sor Juana", tono: "#a8621a",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#1b2150"), r = K.azar(173), i, x, y;
      o += K.C(60, 128, 96, "#2a3270") + K.C(60, 128, 76, "#3a4488") + K.C(60, 128, 56, "#5460a4");
      for (i = 0; i < 26; i++) { x = 12 + r() * 96; y = 8 + r() * 74; o += K.C(x.toFixed(0), y.toFixed(0), (0.9 + r() * 1.3).toFixed(1), "#fbe9b0"); }
      o += K.p("M60 39L91 100H29z", "#0a0c22") + K.p("M60 39L72 100H91z", "#161a3c");
      // the moon's sphere, which the shadow does not reach
      o += l("M0 53A96 96 0 0 1 120 53", "#d79a35", 2) + K.C(92, 39, 9, "#fff3cf") + K.C(96, 36, 7.5, "#1b2150");
      [[60, 11, 6], [36, 20, 4.5], [22, 36, 4]].forEach(function (e) { o += K.p("M" + e[0] + " " + (e[1] - e[2]) + "l" + e[2] * 0.28 + " " + e[2] * 0.72 + " " + e[2] * 0.72 + " " + e[2] * 0.28 + " " + -e[2] * 0.72 + " " + e[2] * 0.28 + " " + -e[2] * 0.28 + " " + e[2] * 0.72 + " " + -e[2] * 0.28 + " " + -e[2] * 0.72 + " " + -e[2] * 0.72 + " " + -e[2] * 0.28 + " " + e[2] * 0.72 + " " + -e[2] * 0.28 + "z", "#ffd76a"); });
      return o + K.C(60, 134, 48, "#a8621a") + K.C(60, 137, 46, "#d79a35") + K.p("M26 106q12-8 22-6l6 7-10 5 2 8H18zM72 99q14 0 22 8l-4 6-12-2-8-6z", "#5d7a35");
    }
  };

  L[174] = {
    que: "El gorro frigio y el sol", tono: "#94700f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#7fb4d6") + K.R(0, 38, 120, 44, "#fffaf0"), n = "#3a2208", i;
      o += g("translate(60 60)", K.rueda(1, 16, function (a, x, y, k) { return g("rotate(" + (k * 22.5 + 11.25) + ")", k % 2 ? K.p("M20-5Q28 1 33-3 38-6 46 0 38 0 34 3 28 7 20 5z", "#e0a21c") : K.p("M20-5L48 0 20 5z", "#c98412")); }) + K.C(0, 0, 25, "#f2bd35", 'stroke="#c98412" stroke-width="2.5"'));
      o += K.R(57, 60, 6, 62, n) + K.R(58.5, 60, 2, 62, "#8a5a24");
      o += K.p("M37 70C34 46 42 30 58 28 74 26 86 34 84 45 83 51 76 51 75 46 74 43 71 42 70 44 78 52 82 62 82 70z", "#c3262f", 'stroke="' + n + '" stroke-width="2.5" stroke-linejoin="round"') + K.p("M70 44C66 40 60 40 56 44", "none", 'stroke="' + n + '" stroke-width="2" stroke-linecap="round"') + l("M45 58Q46 46 54 38", "#e8685f", 3);
      o += K.p("M34 68Q60 61 86 68V76Q60 69 34 76z", "#8f1820", 'stroke="' + n + '" stroke-width="2.5" stroke-linejoin="round"');
      for (i = 0; i < 4; i++) o += g("translate(" + (47 - i * 7) + " " + (102 - i * 7) + ") rotate(" + (38 + i * 10) + ")", K.p("M0 6Q-7-2 0-10 7-2 0 6z", "#3d622a")) + g("translate(" + (73 + i * 7) + " " + (102 - i * 7) + ") rotate(" + -(38 + i * 10) + ")", K.p("M0 6Q-7-2 0-10 7-2 0 6z", "#3d622a"));
      return o + l("M60 108Q36 104 22 80M60 108Q84 104 98 80", "#3d622a", 2.2);
    }
  };

  L[175] = {
    que: "La ciencia, un témpano en el océano", tono: "#7a7420",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f1dfae") + K.C(90, 34, 9, "#fff8e0"), n = "#1c2a30", i, q;
      o += K.R(0, 60, 120, 60, "#1f5f73") + K.R(0, 80, 120, 40, "#174a5c") + K.R(0, 100, 120, 20, "#0e3442");
      o += K.p("M18 61H102L92 80 76 86 66 107 52 94 40 90 28 76z", "#5f9fae") + K.p("M18 61H102L92 80 76 86 62 74 40 78z", "#86bcc6");
      o += K.p("M12 62L20 50 40 46 52 50 78 45 98 51 108 62z", "#ffffff") + K.p("M12 62L22 56 48 58 74 54 108 62z", "#c3dde3");
      for (i = 0; i < 4; i++) o += l("M" + [6, 100, 14, 92][i] + " " + [68, 70, 92, 94][i] + "q4-3 8 0t8 0", "#86bcc6", 1.8);
      // the one who measures, sure of the floor
      q = K.p("M35 45L38 26q1-5 6-5t6 5l2 20h-5l-2-10-3 10z", n) + K.C(44, 15, 5.2, n) + K.R(36, 8.5, 16, 3, n) + K.R(39, 3, 10, 7, n) + l("M47 26L60 23", n, 3);
      q += g("translate(68 20) rotate(-16)", K.R(-12, -3, 22, 6, "#a8791a") + K.R(9, -4.2, 6, 8.4, "#7a7420")) + l("M68 22L60 43M68 22L69 42M68 22L77 41", n, 2.2);
      return o + g("translate(9 11) scale(.86)", q);
    }
  };

  L[176] = {
    que: "Un labrador clava su chaquitaclla", tono: "#5c7a2c",
    dibujo: function (K) {
      var n = "#1d120d", c = "#f3e2bd", b = 'stroke="' + c + '" stroke-width="1.8" stroke-linejoin="round"', o = K.R(0, 0, 120, 120, c) + K.C(74, 46, 34, "#cf3222"), i;
      o += K.p("M0 74L14 56 26 70 40 62 60 78 88 60 104 70 120 60V96H0z", n) + l("M14 60L6 71M17 63L13 71M88 64L78 74M91 66L88 76", c, 1.6);
      o += K.p("M0 86Q60 76 120 86V120H0z", "#5c7a2c");
      for (i = 0; i < 6; i++) o += K.p("M" + (-34 + i * 34) + " 122L" + (22 + i * 15) + " 82l2.5 0L" + (-22 + i * 34) + " 122z", n);
      // the foot plough: the long pole, the handle, the peg and the blade in the earth
      o += l("M56 30Q70 60 84 98", c, 9) + l("M56 30Q70 60 84 98", "#7a4521", 5.5) + K.p("M79 92l10-4 7 24-8-5z", n, b) + l("M69 84L84 78", c, 8) + l("M69 84L84 78", "#7a4521", 5);
      // legs, poncho, arms, hat
      o += K.p("M32 74h11l1 32h7v5H33z", n, b) + K.p("M42 74l12-3 11 9 10 1v5l-13 1-14-7z", n, b);
      o += K.p("M33 38q9-4 18 2l5 34q-14 8-31 2 0-24 8-38z", "#cf3222", b) + l("M29 56q13 4 24 1M27 66q15 5 28 1", "#f0b429", 3.4);
      return o + l("M46 43L62 52 65 48", c, 8) + l("M46 43L62 52 65 48", n, 5) + K.C(42, 30, 7.5, n) + K.p("M24 26q18-6 36 1l-1 4q-18-6-34 0z", n, b) + K.p("M32 26q0-13 10-13t10 13q-10-3-20 0z", n);
    }
  };

  L[177] = {
    que: "Una carabela servida en el plato", tono: "#3f7a3a",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f2b42c"), n = "#22301f", i;
      for (i = 0; i < 7; i++) o += K.p("M" + (i * 24 - 24) + " 0h12L" + (i * 24 - 12) + " 120h-12z", "#3f7a3a");
      o += K.C(60, 63, 42, "#1f3f28", 'opacity=".35"') + K.C(60, 60, 41, "#fffaf0") + K.C(60, 60, 31, "none", 'stroke="#2f7d95" stroke-width="2.2"');
      // the ship, on a sea of sauce
      o += K.p("M33 75q27-7 54 0-6 13-27 13T33 75z", "#c8391f");
      o += K.p("M33 63l9 1v5h32l2-10h11q-1 17-11 21H46q-11-4-13-17z", "#7a4521", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + l("M43 74H78", "#e9ab22", 2);
      o += K.R(58.5, 28, 2.6, 42, n) + K.R(43, 42, 2.2, 24, n) + K.R(76, 40, 2.2, 22, n);
      o += K.p("M46 34q14 4 28 0 5 13 0 26-14-4-28 0 5-13 0-26z", "#fffdf6", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + K.R(57.5, 37, 5, 19, "#c3262f") + K.R(50, 44, 20, 5, "#c3262f") + K.p("M61 28l10-3-10-4z", "#c3262f");
      o += K.p("M44 42l-10 17h10zM77 40l10 16H77z", "#fffdf6", 'stroke="' + n + '" stroke-width="1.8" stroke-linejoin="round"');
      function cubierto(d) { return K.p(d, "#e9eef0", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"'); }
      return o + cubierto("M8 28h2.500v14h2V28h3v14h2V28H20v18q0 6-3.5 7V94h-5V53Q8 52 8 46z") + cubierto("M103 94V28q9 6 9 32h-4V94z");
    }
  };

  L[178] = {
    que: "El que quedó afuera del círculo", tono: "#2f7758",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f0dcae") + K.p("M0 120V70L70 0H120V50L50 120z", "#e8c988");
      function gente(x, y, s, c, t) { return g("translate(" + x + " " + y + ") rotate(" + (t || 0) + ") scale(" + s + ")", K.C(0, -9, 6, c) + K.p("M-9 10Q-9-2 0-2T9 10z", c)); }
      o += K.C(48, 52, 33, "#2f7758") + K.C(48, 52, 33, "none", 'stroke="#173d2d" stroke-width="6"');
      o += K.rueda(19, 7, function (a, x, y) { return gente((48 + x).toFixed(1), (52 + y).toFixed(1), 0.62, "#a9cdb8"); });
      // the voice that comes in from outside opens the ring
      o += K.p("M62 72L74 60 84 74 76 82z", "#f0dcae") + l("M63 73q5-1 7-7M69 80q8-3 11-11", "#c8391f", 3.4);
      return o + gente(91, 92, 1.350, "#c8391f");
    }
  };

  L[179] = {
    que: "Serpiente ch'ixi, tejida en blanco y negro", tono: "#22706e",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#22706e"), i, j, q = "", n = "#1a1214", d = "M100 26H34V56H88V86H40";
      for (i = 0; i < 24; i++) o += K.R(0, i * 5, 120, 1.2, "#195654");
      o += K.R(0, 0, 120, 8, "#a81f4e") + K.R(0, 112, 120, 8, "#a81f4e");
      for (i = 0; i < 12; i++) o += K.p("M" + (i * 12 - 6) + " 41l5 5-5 5-5-5zM" + i * 12 + " 71l5-5 5 5-5 5z", "#2f8a86");
      for (i = 0; i < 27; i++) for (j = 0; j < 27; j++) if ((i + j) % 2) q += "M" + i * 4.5 + " " + (j * 4.5 - 1) + "h4.500v4.500h-4.500z";
      function via(w, s) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '"/>'; }
      o += via(24, n) + via(21, "#e9ab22") + '<mask id="l179-a">' + via(15.5, "#fff") + '</mask><g mask="url(#l179-a)">' + K.R(0, 0, 120, 120, "#fffaf0") + K.p(q, n) + "</g>" + K.p("M98 14L114 26 98 38z", "#e9ab22", 'stroke="' + n + '" stroke-width="1.5"');
      return o + l("M22 86H12M12 86l-5-4M12 86l-5 4", "#d9476f", 3) + K.p("M46 72H32L18 80V92L32 100H46z", "#e9ab22", 'stroke="' + n + '" stroke-width="2"') + K.R(27, 79, 6, 6, n) + K.R(29, 80, 2, 2, "#fffaf0") + K.R(40, 76, 3, 20, n);
    }
  };

  L[180] = {
    que: "América y África, otra vez juntas", tono: "#226a80",
    dibujo: function (K) {
      var am = "M19 18L30 20 41 26 44 32 51 35 60 38 60 42 56 48 55 56 46 61 45 65 39 72 35 72 36 75 31 77 28 81 27 86 24 90 25 94 19 91 17 86 19 78 21 67 22 54 15 49 10 40 11 37 14 32 14 26z";
      var af = "M35 13L46 12 56 11 58 16 66 21 69 18 81 20 85 25 92 41 98 48 107 46 104 53 100 58 93 65 92 69 93 76 93 81 87 86 87 91 84 95 82 100 78 104 71 105 66 105 64 99 62 93 59 85 60 77 59 70 55 63 55 57 50 53 44 54 33 55 25 51 21 45 20 41 22 34 27 25 31 20z";
      var o = K.R(0, 0, 120, 120, "#226a80"), i, q = "", w = "";
      for (i = 0; i < 6; i++) o += l("M0 " + (10 + i * 20) + "q7.5-5 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0", "#2f7f96", 2);
      for (i = 0; i < 16; i++) { q += K.R(0, i * 9, 120, 4, i % 3 ? "#a81f4e" : "#fff3d6"); w += "M" + (i * 14 - 60) + " 0l60 120h5l-60-120z"; }
      o += '<clipPath id="l180-a"><path d="' + am + '"/></clipPath><clipPath id="l180-b"><path d="' + af + '"/></clipPath>';
      function tela(t, id, fondo, m, d) { return g(t, '<g clip-path="url(#' + id + ')">' + K.R(0, 0, 120, 120, fondo) + m + "</g>" + l(d, "#fff3d6", 2.5)); }
      return o + tela("translate(17 6) scale(.82)", "l180-b", "#e9ab22", K.p(w, "#a63d17"), af + "z") + tela("translate(56 53) rotate(-17) scale(.92) translate(-60 -40)", "l180-a", "#d9476f", q, am + "z");
    }
  };

  L[181] = {
    que: "Una célula que dibuja su propio borde", tono: "#2a5a8c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#dbe9ee"), n = "#17365a", az = "#2a5a8c";
      o += K.C(60, 64, 37, "#a9d4d6") + K.C(66, 70, 14, "#e9ab22") + K.C(70, 66, 5, "#a8691a");
      o += K.C(42, 60, 5, "#5fa3ae") + K.C(50, 84, 4, "#5fa3ae") + K.C(78, 48, 3.5, "#5fa3ae") + l("M34 74q4-4 7 0t7 0", "#c8391f", 3) + l("M56 48q4-4 7 0t7 0", "#c8391f", 3);
      // the border: a line that thickens into an arm, and its hand draws the beginning
      o += K.p("M84 36A37 37 0 1 1 30 42L24 36A44 44 0 1 0 86 34z", az) + l("M84.5 36L86 34", az, 2);
      o += K.p("M20 36L32 21 41 31 29 44z", "#fffaf0", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"');
      o += g("translate(60 27) rotate(18)", K.p("M-14-2.500H18L27 0 18 2.500H-14z", "#c8391f", 'stroke="' + n + '" stroke-width="1.6" stroke-linejoin="round"') + K.p("M21-1.500L27 0 21 1.500z", n));
      return o + K.p("M34 21Q42 10 54 14L66 20Q71 24 66 27L56 25 64 32Q65 37 59 36L50 32Q46 37 40 34z", "#c98a5a", 'stroke="' + n + '" stroke-width="2" stroke-linejoin="round"') + l("M50 32q-3-3-2-7", n, 1.8);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
