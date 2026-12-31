/*
 * El paisaje de la época 11, el islam y el judaísmo: una ciudad de cúpulas
 * turquesa entre cipreses; adelante, un patio de azulejos con su estanque y la
 * biblioteca abierta, con los códices, los rollos y el candelabro de siete
 * brazos.  Sin personas.  El camino es de azulejos de estrellas y cruces; cada
 * paso, una estrella de ocho puntas.  (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  // la estrella de ocho puntas: dos cuadrados cruzados
  function estrella(r, g) {
    for (var d = "", i = 0; i < 16; i++) { var a = (i * 22.5 + (g || 0)) * Math.PI / 180, q = i % 2 ? r * 0.765 : r; d += (i ? "L" : "M") + (Math.cos(a) * q).toFixed(1) + " " + (Math.sin(a) * q).toFixed(1); }
    return d + "z";
  }
  (root.ESCENAS = root.ESCENAS || {})[11] = {
    borde: "M0 0H430V326H368q-10 0-14 6t-14 6H90q-10 0-14-6t-14-6H0z",
    desde: 0.5,
    franja: 196,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1204), i, j, x, y, o = "", luz = "#ffd487",
        c = function (d, n) { return N ? n : d; },
        la = c("#e6c391", "#5a5a72"), la2 = c("#c99f6b", "#40415c"), la3 = c("#f4dcb4", "#74728a"), tu = c("#1f9a97", "#23757c"), tu2 = c("#0f7371", "#17545f"), tu3 = c("#5cc3ba", "#4a9c9e"), az = c("#1f3f7d", "#20356e"), oro = c("#b98a2b", "#d8ac52"), bl = c("#f8f3e4", "#a5a9bd");
      o += K.sky(N ? [[0, "#081f33"], [0.5, "#123a4e"], [0.8, "#2d5a68"], [1, "#4a6f74"]] : [[0, "#dff0ec"], [0.42, "#eef4ea"], [0.7, "#fbecd2"], [1, "#f6d6a8"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? p("M106 199a14 14 0 1 0 12 20 11.5 11.5 0 1 1-12-20z", "#fbeecb") : C(104, 226, 17, "#fff7e0") + C(104, 226, 27, "#fff7e0", 'opacity=".5"');
      // las montañas y la ciudad de atrás
      o += p("M0 252l26-16 20 8 30-20 24 12 26-8 34 18 40-12 40 14 60-20 60 10 70-16v60H0z", c("#d9c3a4", "#2a4c5c"), 'opacity=".8"');
      var arco = function (x, y, w, h, f) { return p("M" + x + " " + y + "V" + (y - h * 0.62) + "Q" + x + " " + (y - h * 0.86) + " " + (x + w / 2) + " " + (y - h) + "Q" + (x + w) + " " + (y - h * 0.86) + " " + (x + w) + " " + (y - h * 0.62) + "V" + y + "z", f); };
      for (i = 0, x = -4; x < 262; i++) {
        var w = 18 + rnd() * 18, h = 14 + rnd() * 20; y = 276 - h;
        o += R(x.toFixed(1), y.toFixed(1), w.toFixed(1), 60, c(["#eccfa2", "#dfbb8a", "#f2dcb6"][i % 3], ["#4b5570", "#404a66", "#566079"][i % 3])) + R((x + w * 0.78).toFixed(1), y.toFixed(1), (w * 0.22).toFixed(1), 60, "#000", 'opacity=".09"');
        if (i % 3 === 1) o += p("M" + (x + 2).toFixed(1) + " " + y.toFixed(1) + "q" + (w / 2 - 2).toFixed(1) + "-" + (w * 0.7).toFixed(1) + " " + (w - 4).toFixed(1) + " 0z", c(["#e0bf8f", "#3aa39e"][i % 2], ["#4b5570", "#2c6d75"][i % 2]));
        for (j = 0; j < w / 9 - 1; j++) o += arco(+(x + 4 + j * 9).toFixed(1), +(y + 13).toFixed(1), 3.6, 7.5, N ? (rnd() > 0.35 ? luz : "#26324c") : "#8a6a48");
        x += w;
      }
      // un ciprés
      var cip = function (x, y, h) { return R(x - 1, y - 6, 2, 7, c("#6b4a33", "#1a2a30")) + p("M" + x + " " + (y - h) + "c" + h * 0.11 + " " + h * 0.25 + " " + h * 0.15 + " " + h * 0.5 + " " + h * 0.13 + " " + h * 0.78 + "q-1 " + h * 0.17 + "-" + h * 0.13 + " " + h * 0.17 + "t-" + h * 0.13 + "-" + h * 0.17 + "c-" + h * 0.02 + "-" + h * 0.28 + " " + h * 0.02 + "-" + h * 0.53 + " " + h * 0.13 + "-" + h * 0.78 + "z", c("#3f6238", "#15353a")) + p("M" + x + " " + (y - h) + "c" + h * 0.11 + " " + h * 0.25 + " " + h * 0.15 + " " + h * 0.5 + " " + h * 0.13 + " " + h * 0.78 + "q-1 " + h * 0.17 + "-" + h * 0.13 + " " + h * 0.17 + "q" + h * 0.08 + "-" + h * 0.5 + " 0-" + h * 0.95 + "z", c("#2f4c2c", "#0f282e")); };
      // una cúpula bulbosa sobre su tambor
      var cup = function (x, y, r, k) {
        var d = "M" + (x - r * 0.88) + " " + y + "C" + (x - r * 1.2) + " " + (y - r * 0.8) + " " + (x - r * 0.7) + " " + (y - r * 1.3) + " " + x + " " + (y - r * 1.72) + "C" + (x + r * 0.7) + " " + (y - r * 1.3) + " " + (x + r * 1.2) + " " + (y - r * 0.8) + " " + (x + r * 0.88) + " " + y + "z", q = R(x - r * 0.84, y, r * 1.68, r * 0.62, la3) + R(x + r * 0.42, y, r * 0.42, r * 0.62, la2) + R(x - r * 0.84, y + r * 0.08, r * 1.68, r * 0.2, az) + R(x - r * 0.92, y - 1.5, r * 1.84, 3, bl), a, id = "e11-c" + k;
        for (a = 0; a < 9; a++) q += C((x - r * 0.72 + a * r * 0.18).toFixed(1), (y + r * 0.18).toFixed(1), r * 0.045, bl);
        q += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + p(d, tu) + '<g clip-path="url(#' + id + ')">';
        // la red de rombos, que se cierra hacia la punta
        for (a = -4; a <= 4; a++) q += p("M" + (x + a * r * 0.28) + " " + y + "Q" + (x + a * r * 0.42) + " " + (y - r * 0.9) + " " + x + " " + (y - r * 1.72), "none", 'stroke="' + (a % 2 ? tu3 : bl) + '" stroke-width="' + r * 0.035 + '" opacity=".75"');
        for (a = 1; a < 5; a++) q += p("M" + (x - r * 1.2) + " " + (y - a * r * 0.28) + "q" + r * 0.15 + " " + r * 0.2 + " " + r * 0.3 + " 0" + new Array(8).join("t" + r * 0.3 + " 0"), "none", 'stroke="' + (a % 2 ? oro : bl) + '" stroke-width="' + r * 0.04 + '" opacity=".8"');
        return q + p("M" + (x + r * 0.35) + " " + y + "C" + (x + r * 0.7) + " " + (y - r * 0.8) + " " + (x + r * 0.4) + " " + (y - r * 1.2) + " " + x + " " + (y - r * 1.72) + "H" + (x + r * 1.2) + "V" + y + "z", tu2, 'opacity=".5"') + "</g>" + p("M" + (x - r * 0.62) + " " + (y - r * 0.45) + "q-.1-" + r * 0.35 + " " + r * 0.24 + "-" + r * 0.6, "none", 'stroke="#fff" stroke-opacity="' + c(0.55, 0.25) + '" stroke-width="' + r * 0.08 + '" stroke-linecap="round"') +
          R(x - 0.7, y - r * 1.72 - r * 0.42, 1.4, r * 0.46, oro) + C(x, y - r * 1.8, r * 0.07, oro) + C(x, y - r * 1.97, r * 0.05, oro);
      };
      // un alminar, con su balcón
      var alm = function (x, y, h, w) {
        var q = R(x - w / 2, y - h, w, h, la) + R(x + w * 0.18, y - h, w * 0.32, h, la2), a;
        for (a = 0; a < h / 9 - 2; a++) q += p("M" + (x - w / 2) + " " + (y - h + 14 + a * 9) + "l" + w / 2 + "-4 " + w / 2 + " 4v2.2l-" + w / 2 + "-4-" + w / 2 + " 4z", a % 2 ? az : tu);
        return q + p("M" + (x - w * 0.5) + " " + (y - h + 3) + "l-" + w * 0.35 + "-6h" + w * 1.7 + "l-" + w * 0.35 + " 6z", la2) + R(x - w * 0.85, y - h - 6, w * 1.7, 3, bl) + R(x - w * 0.32, y - h - 15, w * 0.64, 10, la3) + R(x - w * 0.12, y - h - 13, w * 0.24, 7, c("#8a6a48", luz)) + p("M" + (x - w * 0.42) + " " + (y - h - 14) + "q0-" + w * 0.6 + " " + w * 0.42 + "-" + w * 0.9 + "q" + w * 0.42 + " " + w * 0.3 + " " + w * 0.42 + " " + w * 0.9 + "z", tu) + R(x - 0.5, y - h - 14 - w * 1.3, 1, w * 0.5, oro);
      };
      o += cup(58, 254, 12, 1) + alm(33, 276, 54, 5) + cup(206, 246, 14, 2) + alm(181, 276, 60, 5.5) + alm(232, 276, 60, 5.5);
      o += cip(134, 278, 44) + cip(146, 280, 34) + cip(4, 280, 40) + cip(86, 280, 36);
      // la gran cúpula y sus dos alminares, detrás del pórtico
      o += alm(343, 270, 116, 9) + alm(424, 270, 116, 9) + cup(384, 178, 34, 3) + R(352, 197, 64, 60, la) + R(352, 197, 64, 4, az);
      // el muro del patio: arcos con azulejos
      o += R(0, 262, 430, 48, la) + R(0, 258, 430, 6, az) + R(0, 257, 430, 1.5, bl);
      for (i = 0; i < 54; i++) o += p("M" + (i * 8 + 2) + " 261l2-2 2 2-2 2z", i % 2 ? tu3 : oro);
      for (i = 0; i < 9; i++) { x = 6 + i * 27.5; o += R(x - 2, 268, 24, 42, i % 2 ? tu2 : az) + arco(x, 310, 20, 39, la3) + arco(x + 2.5, 310, 15, 33, c("#a87c4e", i % 3 ? "#d99a4c" : "#33405c")) + C(x + 1, 271, 1.2, oro) + C(x + 19, 271, 1.2, oro); }
      // la biblioteca: un gran arco abierto
      o += R(254, 202, 176, 108, la) + R(254, 202, 176, 5, bl) + R(254, 207, 176, 3, oro);
      o += R(262, 214, 112, 96, az) + R(265, 217, 106, 93, tu2);
      for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) if (j < 1 || i < 1 || i > 7) o += '<path d="' + estrella(4.2) + '" fill="' + ((i + j) % 2 ? oro : bl) + '" transform="translate(' + (272 + i * 11.5) + " " + (224 + j * 11) + ')"/>';
      o += arco(270, 310, 96, 90, la3) + arco(275, 310, 86, 83, c("#7a4a2e", "#c98a45")) + p("M275 310V258.5Q275 238.6 318 227Q361 238.6 361 258.5V310z", c("#5f3823", "#e0a558"), 'opacity=".55"');
      // los estantes: códices de canto, y rollos en la fila de arriba
      var lo = c(["#a6392e", "#1f7f7c", "#d9a441", "#2d4f94", "#efe0bd", "#6b8a4a"], ["#93402f", "#1d6b6c", "#c98f36", "#2c4682", "#dcc492", "#5d7440"]);
      [[256, 279, 356], [272, 279, 356], [288, 279, 356]].forEach(function (f, r) {
        o += R(277, f[0], 82, 2.2, c("#c08a55", "#7a4a26"));
        for (x = f[1] + (r ? 0 : 3); x < f[2] - 3;) {
          if (x > 303 && x < 332 && r) { x = 333; continue; }
          if (r === 0) { o += '<ellipse cx="' + (x + 2.5) + '" cy="' + (f[0] - 2.5) + '" rx="2.5" ry="2.5" fill="' + c("#f3e4c2", "#ecd3a0") + '"/>' + C(x + 2.5, f[0] - 2.5, 0.9, "#a87c4e") + (x > 288 && x < 346 ? '<ellipse cx="' + (x + 5) + '" cy="' + (f[0] - 6.8) + '" rx="2.5" ry="2.5" fill="' + c("#e9d6ac", "#dcbd84") + '"/>' + C(x + 5, f[0] - 6.8, 0.9, "#a87c4e") : ""); x += 5.4; continue; }
          var g = 2.6 + rnd() * 2.2, hh = 8.5 + rnd() * 4;
          o += R(x.toFixed(1), (f[0] - hh).toFixed(1), g.toFixed(1), hh.toFixed(1), lo[Math.floor(rnd() * 6)]) + R(x.toFixed(1), (f[0] - hh + 2).toFixed(1), g.toFixed(1), 0.9, oro); x += g + 0.5;
        }
      });
      // la lámpara, el atril con el libro abierto y el candelabro de siete brazos
      o += R(317.5, 229, 1, 9, oro) + (N ? C(318, 243, 13, "#fff0c0", 'opacity=".45"') : "") + p("M313.5 238h9l-1.5 3q3 5-3 8-6-3-3-8z", c("#d7efe9", "#fff3cf"), 'stroke="' + oro + '" stroke-width=".8"');
      o += R(308, 291, 20, 1.8, c("#c08a55", "#7a4a26")) + p("M308 310l7-17h1.8l-5 17zM328 310l-7-17h-1.8l5 17z", c("#8a5a34", "#5a3820")) + p("M306 289q6-4 12-1 6-3 12 1v2.5q-6-3-12-.5-6-2.5-12 .5z", c("#fffaf0", "#fff3d6")) + p("M318 288v3", "none", 'stroke="#a87c4e" stroke-width=".8"');
      o += '<g transform="translate(346 286)" fill="none" stroke="' + c("#e0b34c", "#ffe09a") + '" stroke-width="1.2">' + p("M0 0V-10M-6-10a6 6 0 0 0 12 0M-4-10a4 4 0 0 0 8 0M-2-10a2 2 0 0 0 4 0M-3 .5h6", "none") + "</g>";
      for (i = -3; i < 4; i++) o += C(346 + i * 2, 274.5, 0.9, c("#fff3cf", "#ffffff")) + (N && i % 3 === 0 ? C(346 + i * 2, 274.5, 3.5, luz, 'opacity=".35"') : "");
      // el pabellón de al lado, con su celosía
      o += R(380, 214, 50, 96, tu2) + R(383, 217, 47, 93, la3) + R(386, 220, 44, 34, az);
      for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) o += '<path d="' + estrella(5.4, 22.5) + '" fill="' + (N ? luz : (i + j) % 2 ? "#5cc3ba" : "#f8f3e4") + '" transform="translate(' + (392.5 + i * 11.5) + " " + (226 + j * 11) + ')"/>';
      o += arco(390, 310, 34, 50, tu) + arco(393, 310, 28, 45, c("#6b4630", "#e0a558")) + R(406, 270, 1.2, 40, la2) + (N ? "" : R(393, 288, 28, 1.2, la2));
      // el piso del patio, en perspectiva, y el estanque
      o += R(0, 308, 430, 34, c("#f1dfbd", "#4c5a70"));
      for (i = -12; i < 24; i++) o += p("M" + (215 + (i - 5) * 22) + " 308L" + (215 + (i - 5) * 32) + " 342", "none", 'stroke="' + c("#d3b482", "#38465e") + '" stroke-width="1"');
      o += R(0, 314.5, 430, 1, c("#d3b482", "#38465e")) + R(0, 323, 430, 1.2, c("#d3b482", "#38465e"));
      o += p("M96 311h150l22 20H68z", bl) + p("M100 313h142l17 15.5H76z", tu) + p("M100 313h142l3 2.7H97z", az) + p("M150 315.7h28l-3 12.8h-32z", c("#bfe6df", "#5f9fa3"), 'opacity=".55"');
      for (i = 0; i < 9; i++) o += R((92 + rnd() * 130).toFixed(0), (318 + i * 1.1).toFixed(1), (10 + rnd() * 18).toFixed(0), 1, c("#fff", luz), 'opacity=".5" rx=".5"');
      o += p("M166 320h12l-3 3h-6z", bl) + p("M172 320q-1-9-7-7M172 320q1-9 7-7M172 320v-11", "none", 'stroke="' + c("#fff", "#cfe6ea") + '" stroke-width="1.1" stroke-linecap="round"');
      // los naranjos en sus macetas
      [[34, 323, 1], [286, 329, 1], [400, 323, 1]].forEach(function (q) {
        var s = "", k; for (k = 0; k < 12; k++) s += C(((rnd() - 0.5) * 17).toFixed(1), (-27 + (rnd() - 0.5) * 13).toFixed(1), (6 - k * 0.2).toFixed(1), c(["#3f6238", "#54773a", "#6f9250"], ["#15353a", "#1f474a", "#2c5a56"])[Math.floor(k / 4)]);
        for (k = 0; k < 7; k++) s += C(((rnd() - 0.5) * 19).toFixed(1), (-26 + (rnd() - 0.5) * 14).toFixed(1), 1.9, c("#ee8a1f", "#c9782c"));
        o += '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')">' + '<ellipse cy="1" rx="13" ry="2.5" fill="#000" opacity=".15"/>' + R(-1, -20, 2, 12, c("#6b4a33", "#2a2a30")) + s + p("M-8-10H8L6 1H-6z", tu) + R(-9, -11.5, 18, 3, az) + p("M-3-4l3-3 3 3-3 3z", oro) + "</g>";
      });
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 94 : 70, h = s / 2, f = st === "ya" ? "#0f7371" : st === "ac" ? "#1f3f7d" : "#f8f3e4", b = st === "ya" ? "#0b4a50" : st === "ac" ? "#b98a2b" : "#0f7371", g = st === "ya" ? "#b98a2b" : st === "ac" ? "#5cc3ba" : "#b98a2b";
      var o = K.p(estrella(h - 1), "#13231f", 'opacity=".22" transform="translate(0 3.5)"') + K.p(estrella(h - 1), b) + K.p(estrella(h - 4), st === "ac" ? "#fbe3a4" : st === "ya" ? "#5cc3ba" : "#e6efe6") + K.p(estrella(h * 0.8, 22.5), g) + K.p(estrella(h * 0.74, 22.5), f) +
        K.rueda(h * 0.83, 8, function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), st === "ac" ? 2.6 : 1.9, b); });
      return { s: s, svg: o, color: st ? "#fff" : "#0c5e5d", ico: st === "ac" ? 36 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, o = V.trazo(N ? "#16323b" : "#8a6a35", V.hw * 2 + 6) + V.trazo(N ? "#a5a9bd" : "#f8f3e4", V.hw * 2 + 2), s, k, q, z, a, t = "", l = [], m = [], n = Math.floor(V.len / 25), P = V.len / n;
      // cruces turquesa (el fondo) y, encima, una estrella por baldosa
      o += V.trazo(N ? "#23757c" : "#1f9a97", 34);
      for (s = 0; s <= V.len; s += 5) { l.push(at(s, -17.5)); m.push(at(s, 17.5)); }
      for (k = 0; k <= n; k++) {
        s = k * P; q = at(s, 0); z = at(s + 1, 0); a = Math.atan2(z[1] - q[1], z[0] - q[0]) * 57.3;
        t = '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + a.toFixed(1) + ')">';
        o += t + '<path d="' + estrella(12.8) + '" fill="' + (N ? ["#20356e", "#a5a9bd"] : ["#1f3f7d", "#f8f3e4"])[k % 2] + '" stroke="' + (N ? "#c3c6d6" : "#f8f3e4") + '" stroke-width="1.4"/><path d="' + estrella(6.8, 22.5) + '" fill="' + (k % 2 ? (N ? "#23757c" : "#1f9a97") : (N ? "#d8ac52" : "#d9a441")) + '"/><circle r="2.2" fill="' + (N ? "#c3c6d6" : "#fffaf0") + '"/></g>';
        if (k < n) for (z = -1; z < 2; z += 2) { q = at(s + P / 2, z * 13); o += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2" fill="' + (N ? "#d8ac52" : "#d9a441") + '"/>'; }
      }
      return o + '<path d="M' + J(l) + "M" + J(m) + '" fill="none" stroke="' + (N ? "#d8ac52" : "#b98a2b") + '" stroke-width="2"/>';
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
