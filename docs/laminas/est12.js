/*
 * Estación 12, el islam y el pensamiento judío: las láminas, en colores de
 * azulejo.  En las del islam no hay personas.  Los tonos van del azul de antes
 * del alba a la noche, pasando por el turquesa, el oro y la granada.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  // a star of n points, r outside and s inside
  function E(K, x, y, n, r, s, f) {
    return K.p("M" + K.rueda(1, n * 2, function (a, u, v, i) { var q = i % 2 ? s : r; return (x + v * q).toFixed(1) + " " + (y - u * q).toFixed(1) + (i < n * 2 - 1 ? "L" : "z"); }), f);
  }
  var oro = "#e5ae3f", crema = "#fbf2dc";

  L[144] = { que: "Una palmera hecha de átomos", tono: "#2f4a8a", dibujo: function (K) {
    var q = "", rnd = K.azar(144), i, k, t, a, f = ["#4fc0b0", "#2b958b", "#a5e0cf"];
    for (i = 0; i < 9; i++) q += K.C((54 + Math.sin(i / 3) * 4).toFixed(1), 102 - i * 7, 4.200, i % 2 ? "#d99a4a" : "#f0bd6a");
    [[-46, 20, 26], [-42, -6, 22], [-20, -22, 10], [18, -24, 10], [42, -8, 20], [46, 20, 26]].forEach(function (g, j) {
      for (k = 1; k < 7; k++) {
        t = k / 6; a = j > 2 && k > 3 ? (k - 3) * 2.600 : 0;
        q += K.C((55 + g[0] * t + a * rnd()).toFixed(1), (40 + g[1] * t - g[2] * 4 * t * (1 - t) * 0.6 - a * rnd()).toFixed(1), (5 - t * 1.800).toFixed(1), f[(k + j) % 3]);
      }
    });
    for (i = 0; i < 9; i++) q += K.C((86 + rnd() * 20).toFixed(1), (36 + rnd() * 44).toFixed(1), 1.900, f[2]);
    return K.R(0, 0, 120, 120, "#1d2f63") + K.p("M0 104Q60 92 120 104V120H0z", "#e0b56e") + q + K.C(49, 48, 4.200, "#e2603f") + K.C(61, 49, 4.200, "#e2603f") + K.C(55, 41, 4.200, "#4fc0b0");
  } };

  L[145] = { que: "El ciprés invertido en la cámara oscura", tono: "#1f6585", dibujo: function (K) {
    var c = "M0-27Q14-2 9 12 7 20 0 20-7 20-9 12-14-2 0-27z";
    return K.R(0, 0, 120, 120, "#a9d8de") + K.R(0, 88, 60, 32, "#dbb06a") + K.R(58, 0, 62, 120, "#14283f") + K.p("M27 34L60 60 27 88z", "#fbe9b0") + K.p("M60 60L88 86V34z", "#f5c04a") + K.R(88, 0, 32, 120, "#2f5a80") +
      K.R(56, 0, 8, 56, crema) + K.R(56, 64, 8, 56, crema) +
      G("translate(27 61)", K.R(-2, 18, 4, 9, "#6a4326") + K.p(c, "#1e6b4c")) + G("translate(99 58) scale(1 -1)", K.R(-2, 18, 4, 11, "#e0a566") + K.p(c, "#49bd84"));
  } };

  L[146] = { que: "Treinta pájaros que forman el Simorg", tono: "#0f7371", dibujo: function (K) {
    var q = "", ala = "M60 30Q50 50 38 40 24 28 8 26 8 44 18 50 14 54 22 60 20 66 32 68 40 76 48 76L38 104 52 96 60 108";
    function v(x, y, s, a, f) { q += G("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", K.p("M0 4Q-3-3-11-4-3-8 0-1 3-8 11-4 3-3 0 4z", f)); }
    // twelve to each side and six down the middle: thirty
    [[17, 33], [27, 37], [37, 46], [23, 46], [33, 55], [46, 53], [27, 57], [38, 65], [48, 63], [49, 72], [51, 86], [45, 97]].forEach(function (b, i) {
      var f = i < 5 ? "#ffe08a" : i < 9 ? "#ffb950" : "#ff8f5a";
      v(b[0], b[1], 0.56, 24, f); v(120 - b[0], b[1], 0.56, -24, f);
    });
    v(60, 45, 0.7, 0, "#ffe08a"); v(60, 56, 0.7, 0, "#ffe08a"); v(60, 67, 0.7, 0, "#ffb950"); v(60, 78, 0.65, 0, "#ff8f5a"); v(60, 90, 0.6, 0, "#ff8f5a"); v(60, 101, 0.5, 0, "#ff8f5a");
    return K.R(0, 0, 120, 120, "#f3d58c") + K.p(ala + "z", "#0d5a5e") + G("translate(120 0) scale(-1 1)", K.p(ala + "z", "#0d5a5e")) + K.p("M50 40Q50 20 60 20 66 20 74 27 68 28 68 40z", "#0d5a5e") + S("M58 20Q56 12 49 12M62 20Q62 11 57 7", "#0d5a5e", 2.600) + K.C(63, 26, 1.800, "#ffe08a") + q;
  } };

  L[147] = { que: "El anillo con su engaste", tono: "#28724f", dibujo: function (K) {
    return K.R(0, 0, 120, 120, "#1b5a40") + E(K, 60, 60, 8, 57, 44, "#2a7a56") +
      '<circle cx="60" cy="74" r="27" fill="none" stroke="#a8731d" stroke-width="10"/><circle cx="60" cy="73" r="27" fill="none" stroke="' + oro + '" stroke-width="7"/>' +
      K.p("M34 38L46 54H74L86 38 74 16H46z", "#a8731d") + K.p("M38 36L48 18H72L82 36 72 51H48z", oro) + E(K, 60, 34.500, 8, 16, 12, "#b32636") + E(K, 60, 34.500, 8, 9, 4.500, "#ffd9c4");
  } };

  L[148] = { que: "La gacela en la isla de Hayy", tono: "#56722b", dibujo: function (K) {
    var g = "#a85a24";
    return K.R(0, 0, 120, 120, "#f4dc92") + K.C(34, 34, 12, "#fff6d6") + K.R(0, 84, 120, 36, "#2c8f93") + S("M8 100h20M44 108h32M92 98h20", "#8fd3cc", 2.600) + K.p("M16 92Q24 76 60 76T106 92Q60 100 16 92z", "#6d8a35") +
      G("translate(9 2)", S("M88 80Q88 56 82 36", "#6b4426", 5) + K.p("M82 36Q66 26 58 42 70 36 82 38 72 42 70 54 78 42 84 38 96 42 98 56 102 38 84 35 96 26 108 34 98 16 83 33 80 16 64 20 76 24 82 36z", "#3f6a2a")) +
      G("translate(-9 0)", S("M36 64L34 84M42 66L42 84M62 64L62 84M66 62L70 84", g, 3.400) + K.p("M32 58Q34 52 44 53L58 52Q62 44 60 36L57 32 63 32Q70 32 75 40L70 43Q70 56 66 66 48 68 36 67 31 64 32 58z", g) + K.p("M38 66Q50 60 64 64 62 69 50 69z", crema) +
      S("M62 32Q56 24 60 14M65 32Q62 24 67 15", "#3a2414", 2.600) + K.C(67, 38, 1.600, "#3a2414") + S("M32 58l-4 5", g, 3));
  } };

  L[149] = { que: "Una sola luz, cada vez más tenue", tono: "#8c6a16", dibujo: function (K) {
    var c = ["#3c2c4e", "#6a3f55", "#a2583f", "#cf8230", "#ecb23f", "#f9dc84"], q = "";
    c.forEach(function (f, i) { q += E(K, 60, 60, 16, 68 - i * 10.500, 55 - i * 8.600, f); });
    return K.R(0, 0, 120, 120, "#231d3d") + q + K.C(60, 60, 8, "#fffdf2");
  } };

  L[150] = { que: "El camino que lleva al agua", tono: "#a35c26", dibujo: function (K) {
    function pal(x, y, s) { return G("translate(" + x + " " + y + ") scale(" + s + ")", S("M0 0Q-2-14 1-26", "#6b3d1c", 4) + K.p("M1-26Q-12-36-20-20-10-26 0-24-8-20-9-10 0-18 2-24 10-18 11-8 14-22 3-25 14-28 22-18 16-36 2-27 0-38-8-36 0-34 1-26z", "#2f6a48")); }
    return K.R(0, 0, 120, 120, "#f3cf96") + K.C(90, 22, 9, "#fff4d4") + K.p("M0 50Q30 34 60 46T120 42V120H0z", "#dd9a52") + K.p("M0 66Q30 60 50 68T120 62V120H0z", "#c67a37") +
      K.p("M34 120Q44 100 74 96T84 78 60 66L66 64Q98 72 96 86T66 106Q58 110 58 120z", "#fbe6bd") +
      '<ellipse cx="54" cy="58" rx="29" ry="10" fill="#2f6a48"/><ellipse cx="54" cy="58" rx="24" ry="7" fill="#2aa1ad"/>' + S("M42 57h12M54 61h12", "#c4f0ea", 2) + pal(28, 58, 1.050) + pal(80, 55, 0.850);
  } };

  L[151] = { que: "El vaso roto y las chispas", tono: "#a4422f", dibujo: function (K) {
    var q = "", b = "#c8683a", s = "#8f3d22";
    [[42, 20, 9], [20, 62, 5], [104, 62, 6], [16, 40, 4]].forEach(function (c) { q += E(K, c[0], c[1], 4, c[2], c[2] * 0.3, "#ffe39a"); });
    return K.R(0, 0, 120, 120, "#331a2c") + K.C(60, 54, 40, "#55263a") + E(K, 62, 56, 9, 34, 17, "#f7c558") + K.C(62, 56, 13, "#fff0bd") + q +
      K.p("M28 74Q28 60 38 52L46 62 54 50 62 64 72 52 80 62 84 53Q92 62 92 74 92 94 72 102H48Q28 94 28 74z", b) + K.p("M80 62L84 53Q92 62 92 74 92 94 72 102H62Q80 92 80 62z", s) + K.R(44, 101, 32, 6, s) + S("M62 64L57 76 65 84 60 97", "#331a2c", 2.600) +
      G("translate(78 26) rotate(32) scale(.95)", S("M9-6Q24-6 17 13M-9-6Q-24-6-17 13", s, 4) + K.p("M-9-7H-13V-14H13V-7H9L11 14 5 8 0 16-6 8-11 14z", b)) + K.p("M24 44L36 38 34 52z", b) + K.p("M96 44L106 42 101 54z", s);
  } };

  L[152] = { que: "La estrella de la redención", tono: "#96355a", dibujo: function (K) {
    var a = "#fbeede", b = "#7cc0c4", f = "#74264b", x = "M40.500 38.500H55M88.300 53.900L81.300 66.100M44.100 75.400L51.100 87.600", q;
    q = K.rueda(43, 6, function (t, u, v, i) { return K.C((60 + v).toFixed(1), (60 - u).toFixed(1), 7.500, i % 2 ? b : a); });
    function l(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>'; }
    return K.R(0, 0, 120, 120, f) + K.C(60, 60, 50, "#8c3159") + l("M60 103L22.800 38.500H97.200z", b, 7) + l("M60 17L97.200 81.500H22.800z", "#8c3159", 11) + l("M60 17L97.200 81.500H22.800z", a, 7) + l(x, "#8c3159", 11) + l("M39 38.500H56.500M89 52.700L80.600 67.300M43.400 74.200L51.800 88.800", b, 7) + q;
  } };

  L[153] = { que: "El rostro del otro, que te mira", tono: "#75506f", dibujo: function (K) {
    var n = "#33243a";
    return K.R(0, 0, 120, 120, "#8d6a87") + K.p("M8 124Q12 96 28 88 22 12 60 12T92 88Q108 96 112 124z", n) + K.p("M60 12Q98 12 92 88 108 96 112 124H60z", "#4b3553") +
      K.p("M36 50Q36 26 60 26T84 50Q84 72 72 84 60 93 48 84 36 72 36 50z", "#f4dfc6") + K.p("M60 26Q84 26 84 50 84 72 72 84 66 89 60 89V69L66 66 60 48z", "#d9a98c") +
      S("M42 45Q48 41 54 44M66 44Q72 41 78 45", n, 2.400) + K.p("M40 54Q48 45 56 54 48 61 40 54zM64 54Q72 45 80 54 72 61 64 54z", "#fffaf2") + K.C(48, 53.500, 4, n) + K.C(72, 53.500, 4, n) + S("M60 50L66 66 59 67", n, 2) + S("M53 77Q60 79 67 77", "#9c4a48", 3.400);
  } };

  L[154] = { que: "El halcón de Iqbal sobre las montañas", tono: "#5c4f9c", dibujo: function (K) {
    var h = "#2a2148";
    return K.R(0, 0, 120, 120, "#f0a07a") + K.R(0, 0, 120, 44, "#f6c08e") + K.C(60, 50, 27, "#fff0cf") + K.p("M0 104L24 78 38 92 62 70 84 94 98 80 120 100V120H0z", "#6b57a8") + K.p("M0 120V108L30 96 60 108 92 98 120 110V120z", "#43367a") +
      K.p("M56 44Q58 34 64 36L70 42 65 44Q66 50 65 52 86 38 108 36L98 44 104 45 92 51 97 53 84 58 87 61 68 66 70 84 62 79 56 86 53 80 46 84 52 66 32 61 36 58 24 53 29 51 16 45 22 44 12 36Q36 38 56 52z", h) + K.C(62, 40, 1.500, "#f6c08e");
  } };

  L[155] = { que: "El Oriente pintado y la ciudad real", tono: "#34508c", dibujo: function (K) {
    var q = "", rnd = K.azar(155), i, j;
    [[4, 40, 20], [24, 26, 18], [42, 34, 22], [64, 20, 20], [84, 36, 18], [102, 28, 20]].forEach(function (e, k) {
      q += K.R(e[0], e[1], e[2], 100, k % 2 ? "#2f4a80" : "#3d5c96");
      for (i = 0; i < 3; i++) for (j = 0; j < 12; j++) if (rnd() > 0.4) q += K.R(e[0] + 3 + i * 5.500, e[1] + 5 + j * 8, 3, 4, "#ffd98a");
    });
    q += S("M72 20V6M66 9h12M68 13h8M70 17h4M33 26V20", "#8fa9d8", 1.800) + K.p("M25 14Q26 24 38 23z", "#c9d6ee");
    return K.R(0, 0, 120, 120, "#16244a") + q + G("translate(60 66) rotate(-5) scale(1.180) translate(-60 -69)", K.R(26, 42, 68, 54, "#7d541a") + K.R(28, 44, 64, 50, oro) + K.R(34, 50, 52, 38, "#f6b56a") + K.C(70, 62, 7, "#fff0c4") + K.p("M34 76Q48 66 62 76T86 74V88H34z", "#c9713a") +
      K.R(50, 60, 5, 18, crema) + K.p("M49 60q3.500-8 7 0z", crema) + K.p("M54 78V72q7-10 14 0v6z", crema) + S("M42 78V66", "#5a3520", 2.400) + K.p("M42 66q-8-5-9 3 5-3 9-2 4-1 9 2-1-8-9-3z", "#4e6b2e"));
  } };
})(typeof window !== "undefined" ? window : globalThis);
