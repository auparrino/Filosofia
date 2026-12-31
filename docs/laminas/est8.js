/*
 * Las láminas de la estación 8, hoy: conocimiento, ciencia, mente y ser (semanas
 * 92-103).  Ilustración plana de ahora, con luz de pantalla: del violeta al
 * verde azulado y, por el sol de la siesta, al magenta.  (docs/js/camino.js: lamina.)
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {}, INK = "#121826", LUZ = "#fbf7ee";
  // una línea
  function l(d, f, w, e) { return '<path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[92] = { que: "Un cisne negro entre los blancos", tono: "#5d42a0", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    function cisne(t, f, s) { return g(t, p("M-26 4Q-30 -10 -14 -9Q0 -14 16 2L28 -8Q26 14 8 16H-12Q-24 14 -26 4z", f) + p("M-8 -4Q6 -12 22 -4Q14 10 -2 8z", s) + l("M-21 4Q-26 -8 -18 -18T-20 -34", f, 7) + C(-22, -35, 5.500, f) + p("M-26 -38L-37 -31 -25 -31z", "#f0523d")); }
    return R(0, 0, 120, 120, N ? "#4b3785" : "#a592e6") + C(38, 38, 21, "#ffe3a3") + R(0, 56, 120, 64, N ? "#2f2560" : "#5d42a0") + cisne("translate(76 48) scale(.56)", LUZ, "#d9d2ee") + cisne("translate(99 58) scale(.56)", LUZ, "#d9d2ee") +
      cisne("translate(62 82) scale(1.2)", INK, "#343c56") + l("M20 104H58M72 104H98M36 111H80", "#a592e6", 2.500);
  } };

  L[93] = { que: "El pato que es un conejo", tono: "#4550a8", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#39438c" : "#5b68cc") + p("M60 0H120V120H60z", N ? "#2c356f" : "#4550a8") +
      p("M52 106Q58 92 50 80Q44 72 45 62Q30 62 14 56Q8 52 14 48Q28 48 40 47Q24 42 11 33Q8 27 15 27Q36 30 54 38Q64 28 80 32Q100 38 101 58Q101 72 92 82Q86 92 90 106z", LUZ) +
      p("M101 54l-7 4 7 5z", "#4550a8") + l("M18 52.500Q32 53 44 53M18 31Q34 35 47 42", "#ff9e5e", 3.500) + C(70, 52, 5.500, INK) + C(71.500, 50, 1.700, "#fff");
  } };

  L[94] = { que: "Gavagai: un conejo por partes", tono: "#2f66ad", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#2a5690" : "#a9d3ee") + C(24, 28, 11, "#ffd25e") + p("M0 92Q60 78 120 92V120H0z", "#1d4a80"), i, F = [LUZ, "#ffb35c", "#f0705a", LUZ, "#ffb35c", "#f0705a", LUZ];
    o += '<defs><clipPath id="l94-a"><path d="M22 82Q14 80 17 72Q24 48 50 48Q62 48 72 54Q74 46 82 43Q68 32 64 16Q64 9 71 13Q82 22 89 38Q88 24 93 13Q99 9 100 17Q101 32 95 43Q108 48 107 57Q104 64 94 65Q90 74 84 78L92 88Q90 93 80 91L66 80 46 82 58 88Q58 94 46 94H30Q22 92 22 82z"/><circle cx="17" cy="72" r="7"/></clipPath></defs><g clip-path="url(#l94-a)">' + R(0, 0, 120, 120, INK);
    for (i = 0; i < 7; i++) o += R(5 + i * 15.500, 6, 13.500, 92, F[i]);
    return o + "</g>" + C(95, 53, 3, INK) + l("M14 104l4-10 4 10M54 108l4-10 4 10M94 104l4-10 4 10", "#6fb1dc", 3);
  } };

  L[95] = { que: "Un granero que es pura fachada", tono: "#1f7492", dibujo: function (K, N) {
    var R = K.R, p = K.p;
    return R(0, 0, 120, 120, N ? "#1c6680" : "#8fd3e0") + p("M0 90Q50 80 120 88V120H0z", "#e6b84a") + p("M74 94L108 94 76 40z", "none", 'stroke="' + (N ? "#c58a55" : "#7a4a2a") + '" stroke-width="5" stroke-linejoin="round"') + l("M75 68L92 94", N ? "#c58a55" : "#7a4a2a", 4) +
      p("M70 94V46L62 24 66 22 78 46V94z", "#7a2a22") + p("M16 94V46L26 26 44 14 62 26 72 46V94z", "#d94632") + l("M14 48L25 25 44 13 63 25 74 48", LUZ, 5) + R(36, 32, 16, 14, LUZ) + R(39, 35, 10, 8, INK) +
      R(27, 58, 34, 36, LUZ) + R(30.500, 61.500, 27, 32.500, "#b03324") + l("M31 62L57 93M57 62L31 93", LUZ, 3.500);
  } };

  L[96] = { que: "Un cerebro en una cubeta", tono: "#0f7f80", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#0c5557" : "#0f7f80") + l("M52 44Q46 14 20 18M60 42Q60 10 60 4M68 44Q74 14 100 18", "#ffc04d", 3) + C(52, 45, 3, "#ffc04d") + C(60, 42, 3, "#ffc04d") + C(68, 45, 3, "#ffc04d") +
      p("M24 40H96V94Q96 104 86 104H34Q24 104 24 94z", "#bdf0e6") + R(24, 40, 72, 9, N ? "#0c5557" : "#0f7f80", 'opacity=".55"') + l("M52 50V44M60 46V40M68 50V44", "#ffc04d", 3) +
      p("M60 52Q50 46 43 54Q33 57 36 67Q31 76 40 82Q45 91 56 87Q60 90 64 87Q75 91 80 82Q89 76 84 67Q87 57 77 54Q70 46 60 52z", "#f58aa5") + l("M60 54V87M45 62Q52 60 52 67M42 76Q50 71 53 78M75 62Q68 60 68 67M78 76Q70 71 67 78", "#b8446a", 3) +
      l("M24 38V94Q24 104 34 104H86Q96 104 96 94V38", LUZ, 5) + C(32, 92, 2.500, LUZ) + C(86, 58, 2.500, LUZ) + C(89, 88, 2, LUZ);
  } };

  L[97] = { que: "El fantasma en la máquina", tono: "#1b7a58", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#145a42" : "#4fbf8d"), i;
    o += R(56, 8, 4, 16, INK) + C(58, 9, 5, "#f0523d") + R(8, 52, 14, 24, INK) + R(98, 52, 14, 24, INK) + R(30, 98, 18, 14, INK) + R(72, 98, 18, 14, INK) + R(18, 22, 84, 78, INK, 'rx="10"') + R(24, 28, 72, 54, "#1b7a58", 'rx="6"');
    for (i = 0; i < 4; i++) o += C(32 + i * 11, 91, 3.500, ["#f0523d", "#ffc04d", "#7be0b4", "#7be0b4"][i]);
    return o + R(76, 88, 18, 6, "#7be0b4") + p("M40 82V52Q40 33 60 33T80 52V82L73 75 66.500 82 60 75 53.500 82 47 75z", LUZ) + p("M49 48h6v9h-6zM65 48h6v9h-6z", INK) + C(60, 66, 3.500, INK);
  } };

  L[98] = { que: "El murciélago de Nagel", tono: "#4d7430", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#1f3322" : "#2f4d2c") + C(60, 56, 41, "#f2e27a") + C(44, 40, 6, "#dcc95a") + C(76, 78, 8, "#dcc95a") + C(82, 38, 4, "#dcc95a") +
      p("M60 74Q55 80 50 72Q44 66 38 74Q32 64 24 72Q20 60 8 62Q10 40 26 34Q32 48 50 50L51 38 57 44H63L69 38 70 50Q88 48 94 34Q110 40 112 62Q100 60 96 72Q88 64 82 74Q76 66 70 72Q65 80 60 74z", INK) +
      C(56, 52, 2, "#f2e27a") + C(64, 52, 2, "#f2e27a") + l("M50 92Q60 98 70 92M44 101Q60 110 76 101", "#a9c96a", 3);
  } };

  L[99] = { que: "El barco de Teseo, tabla por tabla", tono: "#8a6a14", dibujo: function (K, N) {
    var R = K.R, p = K.p, o = R(0, 0, 120, 120, N ? "#9c7a22" : "#f3cf63"), i, V = "#7a4a22", U = "#fff3cf";
    o += R(58, 14, 5, 60, V) + p("M24 22H97Q90 40 97 58H24Q31 40 24 22z", LUZ) + p("M36 22H48Q54 40 48 58H36Q42 40 36 22zM61 22H73Q79 40 73 58H61Q67 40 61 22zM86 22H97Q90 40 97 58H86Q92 40 86 22z", "#d9482f") + R(20, 19, 81, 4, V);
    o += '<defs><clipPath id="l99-a"><path d="M10 58Q20 60 24 70H94Q102 66 104 48Q114 50 112 60Q110 98 86 100H36Q14 98 10 58z"/></clipPath></defs><g clip-path="url(#l99-a)">' + R(0, 40, 120, 70, V);
    [[24, 71, 26], [66, 71, 22], [40, 81, 30], [84, 81, 30], [14, 81, 12], [30, 91, 20], [66, 91, 26]].forEach(function (a) { o += R(a[0], a[1], a[2], 8, U); });
    for (i = 0; i < 3; i++) o += R(0, 69 + i * 10, 120, 1.800, INK);
    return o + "</g>" + p("M0 98Q10 92 20 98T40 98 60 98 80 98 100 98 120 98V120H0z", "#17697a") + p("M0 109Q10 103 20 109T40 109 60 109 80 109 100 109 120 109V120H0z", "#0f4d5c");
  } };

  L[100] = { que: "El jardín de senderos que se bifurcan", tono: "#a05a1c", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#1f4634" : "#2f7a55"), S = N ? "#4f8a63" : "#7dbb86", V = "#ffd98f", W = [[20, 42, "#e2593b"], [46, 26, "#f7b733"], [74, 26, "#4aa3c7"], [100, 42, "#8f5bb5"]];
    // los setos
    [[60, 52, 13], [18, 74, 11], [102, 74, 11], [32, 100, 14], [90, 100, 14], [60, 16, 7]].forEach(function (a) { o += C(a[0], a[1], a[2], "#1c5238") + C(a[0] - 2, a[1] - 3, a[2] * 0.6, "#286a49"); });
    o += l("M60 84L34 66V56L20 42M34 56L46 44V26M86 56L100 42", S, 7) + l("M60 124V84L86 66V56L74 44V26", V, 11);
    W.forEach(function (w, i) { o += C(w[0], w[1], i === 2 ? 14 : 10, i === 2 ? V : S) + C(w[0], w[1], i === 2 ? 10 : 7, w[2]); });
    return o + p("M67 20q6 2 7 8t-6 5q-5-8-1-13zM76 18q6 1 7 7-5 2-7-7z", "#e9f3c4") + C(60, 84, 6, INK) + p("M51 109Q51 92 60 92T69 109z", "#d9482f");
  } };

  L[101] = { que: "El cervatillo en el bosque quemado", tono: "#b0452f", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#7a2a22" : "#ee7a4a") + C(60, 54, 36, "#ffc46b") + R(14, 0, 8, 100, INK) + R(98, 0, 7, 100, INK) + R(34, 0, 5, 96, "#7d2f24") + R(84, 0, 5, 96, "#7d2f24") + l("M18 40L6 26M18 56L30 44M101 48L112 34M101 30L90 20", INK, 4) +
      p("M0 96Q60 86 120 96V120H0z", INK) + p("M6 98Q0 84 10 74Q10 84 16 82Q18 72 14 64Q30 76 26 98zM94 98Q90 80 104 66Q102 78 108 80Q112 76 112 70Q120 86 114 98z", "#f0382b") + p("M12 98Q10 88 16 84Q22 90 20 98zM100 98Q98 88 106 82Q110 90 107 98z", "#ffd25e") +
      p("M40 66Q42 58 54 59L66 58 70 42 62 34Q66 31 72 36L74 29Q79 32 78 38L87 46Q86 51 78 50L76 66Q74 72 70 73L71 98H67L64 75H52L49 98H45L45 78Q38 76 40 66z", "#7a3b1c") + C(47, 64, 1.900, LUZ) + C(54, 66, 1.900, LUZ) + C(60, 63, 1.900, LUZ) + C(50, 70, 1.900, LUZ) + C(76, 42.500, 1.700, LUZ);
  } };

  L[102] = { que: "La frase que dice que miente", tono: "#ab3558", dibujo: function (K, N) {
    var R = K.R, p = K.p;
    return R(0, 0, 120, 120, N ? "#8a2a47" : "#e8698c") + p("M20 24H100V84H64L48 104V84H20z", INK, 'stroke="' + INK + '" stroke-width="8" stroke-linejoin="round"') + p("M20 24H100L20 84z", LUZ) +
      l("M31 34L40 54 49 34", "#ab3558", 7) + l("M76 78V58H91M76 67H87", "#ffd25e", 6.500) + l("M62 32Q84 30 88 44M83 40L88 46 93 39", "#ab3558", 3.500) + l("M62 78Q46 80 38 72M38 79V71H46", "#ffd25e", 3.500);
  } };

  L[103] = { que: "Cajas de supermercado en un pedestal", tono: "#8f3a87", dibujo: function (K, N) {
    var R = K.R, p = K.p;
    function caja(x, y) { return g("translate(" + x + " " + y + ")", R(0, 0, 32, 26, LUZ) + p("M0 0l6-6h32l-6 6z", "#fff") + p("M32 0l6-6v26l-6 6z", "#d5cbe0") + p("M0 5Q8 0 16 5T32 5V12Q24 17 16 12T0 12z", "#e0322b") + R(5, 18, 22, 4, "#1d4fa0")); }
    return R(0, 0, 120, 120, N ? "#5e2a5c" : "#c274bb") + p("M46 0H74L112 100H8z", N ? "#7a3d77" : "#dca2d6") + R(0, 100, 120, 20, "#4a1f4a") + R(24, 86, 72, 24, LUZ) + R(24, 86, 72, 5, "#d5cbe0") + R(48, 96, 24, 6, INK) + caja(25, 60) + caja(59, 60) + caja(42, 34);
  } };
})(typeof window !== "undefined" ? window : globalThis);
