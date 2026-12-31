/*
 * Estación 11, China, Corea, el Tíbet y Japón: las láminas, en tinta plana y
 * bermellón.  Los tonos dan la vuelta al día, del rojo del alba al carmesí.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  // a stroke of the brush, and a shape seen in a mirror
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function dos(s) { return s + G("translate(120 0) scale(-1 1)", s); }
  var tinta = "#1d1c1f", papel = "#f3ead6", rojo = "#b3261e";

  L[131] = { que: "El buey que el rey Xuan perdonó", tono: "#b04a3a", dibujo: function (K) {
    return K.R(0, 0, 120, 120, papel) + K.C(66, 46, 33, "#d9573f") + K.p("M0 91Q40 86 70 90T120 88V120H0z", "#e0cba6") +
      S("M100 55Q108 64 104 78", tinta, 2.6) + K.p("M102 76l5 1-3 9-4-4z", tinta) +
      S("M52 70L48 92M60 70L62 92M88 68L86 92M96 64L98 92", tinta, 7) +
      K.p("M34 50Q44 38 56 43 74 47 92 45 103 48 102 62 100 76 88 75 72 82 56 77 44 74 38 64z", tinta) +
      K.p("M40 48Q28 46 21 58L15 69Q14 77 23 76 34 73 42 66z", tinta) +
      S("M30 50Q18 46 21 34M36 47Q30 40 36 31", tinta, 4) + S("M39 51l8 3", tinta, 4.500) +
      K.C(27, 58, 1.8, papel) + S("M18 72Q10 84 20 90T34 98", rojo, 2.6);
  } };

  L[132] = { que: "El caballo blanco que no es caballo", tono: "#a9582a", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#b9622e") + K.p("M0 96Q50 88 120 96V120H0z", "#7c3a1c") +
      S("M32 54Q16 56 16 80", tinta, 6) +
      S("M40 66L34 80 38 97M44 66L52 82 48 97M78 66L76 82 78 97M82 62L97 70 92 83", "#fff8ea", 6.500) +
      K.p("M30 58Q32 46 46 48 58 51 66 46 74 38 78 26L82 18 86 25Q95 32 101 43 100 50 94 48L87 43Q87 56 86 64 80 74 66 71 52 69 44 74 30 72 30 58z", "#fff8ea") +
      K.p("M80 22Q66 28 62 47L70 45Q74 36 82 26z", tinta) + K.C(88, 33, 1.7, tinta) +
      S("M36 97h4M46 97h4M76 97h4M91 84l2 2", tinta, 4);
  } };

  L[133] = { que: "La rueda y el vacío del centro", tono: "#8f6a1e", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#e8c987") + K.C(60, 60, 43, "#f6e6bd") +
      G("translate(60 60)", K.rueda(42, 30, function (a, x, y) { return S("M" + (x * 0.36).toFixed(1) + " " + (y * 0.36).toFixed(1) + "L" + x.toFixed(1) + " " + y.toFixed(1), tinta, 1.9); })) +
      '<circle cx="60" cy="60" r="43" fill="none" stroke="' + tinta + '" stroke-width="7"/>' + K.C(60, 60, 19, tinta) + K.C(60, 60, 12, "#fffaf0");
  } };

  L[134] = { que: "La liebre que chocó contra el tocón", tono: "#7b7424", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#d9cd83") + K.C(88, 28, 11, "#f8f2cf") + K.p("M0 84Q40 76 120 84V120H0z", "#7d7a35") +
      S("M12 100h20M50 104h26M88 100h18", "#a29c4c", 2.500) +
      K.p("M72 90Q80 84 79 66L78 56Q92 50 106 56L104 68Q105 84 114 90z", "#4b3420") + '<ellipse cx="92" cy="55.500" rx="14" ry="4.600" fill="#c99b5f"/><ellipse cx="92" cy="55.500" rx="7" ry="2.200" fill="none" stroke="#4b3420" stroke-width="1.400"/>' +
      S("M32 74L16 86M36 76L24 91M58 74L70 84M54 76L64 90", tinta, 4.500) +
      K.p("M24 70Q26 56 42 58 52 60 58 58 66 54 72 62 76 68 70 71 60 76 48 77 30 82 24 70z", tinta) +
      K.p("M62 60Q48 54 40 42 54 44 66 57zM66 58Q58 48 56 36 66 44 71 59z", tinta) + K.C(23, 67, 4.500, papel) + K.C(68, 64, 1.7, papel);
  } };

  L[135] = { que: "El león de oro de Fazang", tono: "#66742c", dibujo: function (K) {
    var o = "#e9b53a", s = "#a86f16", q = "";
    [[60, 17], [45, 20], [33, 29], [26, 42], [26, 56], [32, 69]].forEach(function (c) { q += K.C(c[0], c[1], 9.500, s) + S("M" + (c[0] + 4) + " " + c[1] + "a4 4 0 1 0 -4 4", "#ffdf80", 2); });
    return K.R(0, 0, 120, 120, "#2c3517") + K.R(18, 101, 84, 19, rojo) + K.R(18, 101, 84, 3, "#e8705a") +
      K.p("M38 62H82L92 101H28z", s) + K.p("M46 74H74L78 101H42z", o) + dos(q + K.p("M30 101v-6q0-8 9-8t9 8v6z", o) + S("M36 95v5M42 95v5", s, 1.8)) +
      K.C(60, 46, 27, o) +
      dos(S("M37 38Q44 30 53 37", s, 4) + K.C(47, 44, 5, "#fff6d8") + K.C(48, 45, 2.6, tinta)) +
      K.p("M53 50Q60 44 67 50L64 56H56z", s) + K.p("M44 60Q60 56 76 60 74 74 60 74T44 60z", "#7c1d14") + K.p("M48 60.500l4 7 3-7.600zM72 60.500l-4 7-3-7.600z", "#fff6d8");
  } };

  L[136] = { que: "El perro de Zhaozhou en un círculo", tono: "#4c7a43", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#e9ead2") +
      K.p("M62 13A47 47 0 1 0 99 33L94 38A39 39 0 1 1 62 21z", tinta) + S("M68 14l13 5M69 18l10 4", tinta, 1.8) +
      K.p("M46 88Q42 70 52 60 58 54 60 46L58 34 65 39 70 37Q76 40 78 46L85 49Q85 54 79 54L73 55Q74 64 72 72L74 88H66L64 76 60 88z", "#4c7a43") +
      S("M47 85Q36 86 36 76", "#4c7a43", 4.500) + K.C(71, 45, 1.700, "#e9ead2");
  } };

  L[137] = { que: "El bambú que miró Wang Yangming", tono: "#2b7651", dibujo: function (K) {
    var q = "", v = ["#2f8a5b", "#1f6a48", "#4ea56f"];
    [[30, 11], [58, 13], [88, 11]].forEach(function (c, i) {
      for (var y = -8 + i * 7; y < 120; y += 27) q += K.R(c[0] - c[1] / 2, y, c[1], 25, v[i], 'rx="2.500"') + K.R(c[0] - c[1] / 2 + 2, y + 3, 2, 18, "#a9dba6");
    });
    function h(x, y, a) { return G("translate(" + x + " " + y + ") rotate(" + a + ")", K.p("M0 0Q12-7 28 0 12 6 0 0z", "#155239")); }
    return K.R(0, 0, 120, 120, "#dcebc9") + q + h(64, 33, 20) + h(64, 33, 60) + h(52, 40, 150) + h(35, 25, 40) + h(94, 48, 100) +
      K.p("M0 104Q60 96 120 104V120H0z", "#8fae6b") + K.p("M40 108Q38 98 48 95 50 80 60 80T72 95Q82 98 80 108 60 113 40 108z", tinta) + K.C(60, 72, 7.500, tinta) + K.C(60, 63, 3.500, tinta) + S("M50 92h20", rojo, 3);
  } };

  L[138] = { que: "La calavera de la que bebió Wonhyo", tono: "#1f7470", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#0f2b30") + K.C(60, 56, 46, "#1f6a69") + K.C(60, 56, 37, "#2d8c84") +
      K.p("M27 46Q27 74 40 80L42 95Q60 101 78 95L80 80Q93 74 93 46z", "#f5ecd3") +
      '<ellipse cx="60" cy="46" rx="33" ry="9.500" fill="#f5ecd3"/><ellipse cx="60" cy="46" rx="28.500" ry="7" fill="#0f3f55"/><ellipse cx="60" cy="47.500" rx="24" ry="5" fill="#6cc7d8"/><ellipse cx="66" cy="47" rx="8" ry="2" fill="#fffbe6"/>' +
      dos('<ellipse cx="46" cy="69" rx="9" ry="8" fill="#0f2b30"/>') + K.p("M60 76L55 85H65z", "#0f2b30") + S("M51 90v7M57 91v7M63 91v7M69 90v7", "#0f2b30", 1.8) +
      K.p("M60 12q6 9 0 13-6-4 0-13z", "#bdeaf0");
  } };

  L[139] = { que: "Dos monjes que debaten en el Tíbet", tono: "#2a6790", dibujo: function (K) {
    var m = "#7d1f2b", a = "#eeb02f", piel = "#8a5230";
    return K.R(0, 0, 120, 120, "#4d9cc9") + K.p("M-4 84L26 36 44 62 70 22 104 70 124 50V120H-4z", "#f7f7f2") + K.p("M70 22L104 70 124 50V120H76L82 64z", "#b9d3e2") + K.R(0, 90, 120, 30, "#d8b878") +
      K.p("M12 102Q14 88 24 84L28 70H40L46 84Q56 90 56 102z", m) + K.p("M28 72L40 70 46 86 40 88z", a) + K.C(35, 63, 7, piel) + S("M43 55Q36 47 29 55 26 60 28 67", a, 6)+K.p("M34 54Q38 44 50 46 47 52 44 57z", a) +
      S("M84 56L94 38 82 26", piel, 5) + S("M74 58L60 66 52 62", piel, 5) + S("M74 92L68 101H62", piel, 5) +
      K.p("M70 54Q80 48 90 54L98 104H78L70 94z", m) + K.p("M72 54L80 51 96 90 91 94z", a) + K.C(76, 44, 7.500, piel) + S("M68 37Q74 28 82 36 85 41 83 48", a, 6)+K.p("M77 35Q72 25 60 28 63 34 67 39z", a);
  } };

  L[140] = { que: "La luna en una gota de rocío", tono: "#3b5494", dibujo: function (K) {
    return '<defs><linearGradient id="l140-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9fe0"/><stop offset="1" stop-color="#24397c"/></linearGradient></defs>' + K.R(0, 0, 120, 120, "#141f45") + K.C(92, 26, 7, "#fff3c9") +
      K.p("M6 120Q10 44 66 26 30 56 24 120z", "#3f7a5c") + K.p("M20 120Q24 60 66 26 38 66 34 120z", "#255541") +
      K.p("M66 26Q76 46 87 59A28 28 0 1 1 45 59Q56 46 66 26z", "url(#l140-a)") + K.C(66, 79, 18, "#fff3c9") + S("M43 80Q43 68 51 61", "#fff", 3, 'opacity=".8"');
  } };

  L[141] = { que: "El abanico de Zeami y la flor", tono: "#684a88", dibujo: function (K) {
    var q = "", i, a, x = function (r, t) { return (60 + Math.cos(t) * r).toFixed(1) + " " + (98 - Math.sin(t) * r).toFixed(1); };
    for (i = 0; i < 12; i++) { a = 0.3 + i * 0.2118; q += K.p("M" + x(26, a) + "L" + x(76, a) + "L" + x(76, a + 0.2118) + "L" + x(26, a + 0.2118) + "z", i % 2 ? "#dba838" : "#f0c65c"); }
    for (i = 0; i < 13; i += 2) { a = 0.3 + i * 0.2118; q += S("M60 98L" + x(27, a), "#2a1a35", 2.6); }
    return K.R(0, 0, 120, 120, "#46305f") + q + K.C(60, 98, 4, rojo) + S("M22 66Q40 62 60 47", "#5a3320", 3.500) +
      G("translate(62 47)", K.rueda(11, 5, function (t, u, v) { return G("translate(" + u.toFixed(1) + " " + v.toFixed(1) + ") rotate(" + (t * 57.3).toFixed(0) + ")", K.p("M-9 0Q-4-8 5-7.500L9-4 6 0 9 4 5 7.500Q-4 8-9 0z", "#fff1f0") + S("M-6 0H1", "#e59aab", 1.600)); }) + K.C(0, 0, 4.500, "#c23b5e")) + K.C(36, 62, 5, "#fff1f0") + K.C(36, 62, 1.800, "#c23b5e");
  } };

  L[142] = { que: "El zapato de un pie desvendado", tono: "#a32746", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#a32036") + G("translate(60 74)", K.rueda(100, 16, function (a) { var b = a + 0.2; return K.p("M0 0L" + (Math.cos(a) * 100).toFixed(1) + " " + (Math.sin(a) * 100).toFixed(1) + "L" + (Math.cos(b) * 100).toFixed(1) + " " + (Math.sin(b) * 100).toFixed(1) + "z", "#d2433f"); })) +
      S("M72 50Q92 40 82 28T56 32 36 22 20 38", papel, 8) + S("M72 50Q92 40 82 28T56 32 36 22 20 38", "#d9c4a4", 1.500) +
      K.p("M8 76Q16 86 34 85 56 68 58 52L90 50Q98 72 94 94H34Q14 94 8 76z", "#1f4f7d") + K.p("M8 76Q14 94 34 94H94L93 101H36Q8 100 8 76z", papel) + K.p("M58 52L90 50 92 58 57 60z", "#e7b04a") +
      G("translate(72 77)", K.rueda(6.500, 5, function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), 4.500, "#f08a92"); }) + K.C(0, 0, 3, papel)) + S("M62 82Q50 90 38 88", "#8fc9a0", 2.600);
  } };
})(typeof window !== "undefined" ? window : globalThis);
