/*
 * Época 1, Grecia: Atenas desde el ágora.  La roca de la Acrópolis con el
 * Partenón pintado, como estaba; abajo, la estoa donde se discutía, el tolos,
 * los olivos y la vía de las Panateneas.  El camino es una greca de cerámica
 * y cada paso, el fondo de un kílix.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[1] = {
    borde: "M0 0H430V326Q352 342 262 332T96 330Q40 326 0 336z",
    desde: 0.62,
    franja: 176,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1399), luz = "#ffd37a", i, t, o;
      var c = function (d, n) { return N ? n : d; };
      var mar = c("#fffaf0", "#a3a9c4"), marS = c("#e3cfae", "#6f7698"), teja = c("#c05a34", "#6e3f40"), rojo = c("#b5402c", "#7c3b40"), azul = c("#2b679c", "#2f5588"), luzV = c("#4a3526", luz);
      o = K.sky(N ? [[0, "#0d1734"], [0.55, "#22305f"], [0.8, "#4a4a78"], [1, "#6d5a78"]] : [[0, "#a6d0e8"], [0.4, "#dbeaea"], [0.68, "#fdeccb"], [1, "#f8d2a0"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? C(76, 204, 14, "#fdf1cf") : C(76, 214, 19, "#fff6dc") + C(76, 214, 33, "#fff6dc", 'opacity=".45"');
      // el Himeto y, más cerca, el Licabeto
      o += p("M0 240Q40 214 92 220T190 204T300 212T430 200V270H0z", c("#b9a6c4", "#33406f")) + p("M0 252Q50 236 96 240Q124 208 138 207Q152 209 176 244L230 290H0z", c("#98a98c", "#2b3a5c"));
      o += K.pajaro(150, 197, 0.7, c("#7c6a5a", "#8d9ac4")) + K.pajaro(168, 203, 0.5, c("#7c6a5a", "#8d9ac4"));

      // la roca
      o += '<g transform="translate(8 8)">' + p("M176 274L196 250 204 226 216 215 440 213V300H176z", c("#cda57a", "#4b4a6b"));
      o += p("M216 215L226 240 218 262 240 268 246 238 238 215zM268 215L262 236 274 262 292 256 284 232 292 215zM326 215L332 246 322 268 350 270 356 240 346 215zM386 215L380 238 392 262 412 256 404 215z", c("#b88a62", "#3c3c5c"));
      o += p("M238 215L246 238 256 225 252 215zM292 215L284 232 298 246 306 215zM346 215L356 240 368 226 366 215z", c("#e2c096", "#5d5b7c"));
      // el muro de arriba
      o += p("M206 222L212 209H440V221L330 223 210 224z", c("#ecd6b0", "#6d6c8c"));
      for (i = 0; i < 19; i++) o += R(214 + i * 12 - (i % 2) * 3, 212 + (i % 2) * 5, 9, 0.9, c("#c4a67c", "#4d4d6e"));

      // el Erecteion
      o += R(222, 192, 25, 17, c("#d9bf98", "#575b80")) + p("M219 192L234 185 250 192z", mar) + R(220, 191, 29, 3, azul);
      for (i = 0; i < 5; i++) o += R(222 + i * 5.6, 194, 2.4, 15, mar);
      // el Partenón: el costado en sombra y el frente
      o += p("M326 172L262 178V207L326 209z", c("#8c5a42", "#8f6a58"));
      o += p("M326 170L358 156 288 165 260 176z", teja);
      o += p("M326 170L260 176V181.500L326 177.500z", marS);
      for (i = 0; i < 13; i++) {
        t = i / 13; t = t * (1.28 - 0.28 * t);
        o += p("M" + (322 - t * 62).toFixed(1) + " " + (177.6 + t * 3.7).toFixed(1) + "h" + (3 - t).toFixed(1) + "V208h-" + (3.2 - t).toFixed(1) + "z", marS) + R((323 - t * 62).toFixed(1), (172 + t * 4.6).toFixed(1), 1.4, 4, azul);
      }
      o += R(326, 177, 65, 30, c("#7b4c39", "#e0a35c"));
      o += p("M351 207v-22h15v22z", c("#50301f", luz));
      for (i = 0; i < 8; i++) o += p("M" + (327 + i * 8.5) + " 207l.6-26h3.400l.6 26z", mar) + R(326.4 + i * 8.5, 178.6, 5.6, 2.6, mar) + R((330 + i * 8.5).toFixed(1), 181, 1, 26, marS);
      o += R(324, 170, 69, 8.500, mar);
      for (i = 0; i < 16; i++) o += R((325.4 + i * 4.3).toFixed(1), 171.600, 2, 4.400, i % 2 ? rojo : azul);
      o += p("M322 170L358.500 154 395 170z", mar) + p("M331 168.500L358.500 156.800 386 168.500z", azul);
      [[341, 3], [347, 5], [353, 7], [359, 9], [365, 7], [371, 5], [377, 3]].forEach(function (f) { o += p("M" + (f[0] - 1.6) + " 168.500v-" + f[1] + "q1.600-2.400 3.200 0v" + f[1] + "z", c("#fbe3bd", "#c9b89c")); });
      o += p("M356.500 154q2-7 4 0zM320.500 170q1.500-5 3 0zM393.500 170q1.500-5 3 0z", c("#d99a2e", "#c4a05a"));
      o += p("M258 207H326L396 206V209.500H258z", mar) + p("M256 209.500H398V212H256z", marS);
      // los Propileos y la estatua de Atenea
      o += R(408, 184, 40, 26, c("#8c5a42", "#c98f52")) + R(404, 178, 44, 7, mar) + p("M404 178L428 168 452 178z", mar) + R(405, 180, 26, 2, rojo);
      for (i = 0; i < 4; i++) o += R(406 + i * 8, 185, 3.600, 25, mar);
      o += "</g>";
      // la ladera, con casas y matas
      o += p("M150 290Q196 254 244 262T330 254T430 252V310H150z", c("#a9ae74", "#33475a"));
      [[214, 262, 17], [238, 256, 20], [262, 264, 18], [292, 258, 19], [368, 262, 20], [394, 256, 22], [416, 266, 20]].forEach(function (h, j) {
        o += R(h[0], h[1], h[2], 14, c(["#fbead0", "#f3d5ab", "#fff5e2"][j % 3], ["#5d6286", "#666a8c", "#565b80"][j % 3])) + p("M" + (h[0] - 2) + " " + (h[1] + 1) + "l" + (h[2] / 2 + 2) + "-6 " + (h[2] / 2 + 2) + " 6z", teja) + R(h[0] + 4, h[1] + 5, 3.2, 4, luzV) + R(h[0] + h[2] - 7, h[1] + 6, 3.6, 8, c("#7c5a3e", j % 2 ? luz : "#2f3454"));
      });
      for (i = 0; i < 22; i++) o += p("M0 0q-6-1-5-5 1-5 6-5 6 0 6 5 0 5-7 5z", c(["#7f9358", "#94a56c", "#6d824d"][i % 3], ["#2b4452", "#35505a", "#243b4a"][i % 3]), 'transform="translate(' + (200 + rnd() * 226).toFixed(0) + " " + (274 + rnd() * 12).toFixed(0) + ')"');

      // la plaza y la vía de las Panateneas
      o += p("M0 284Q90 274 200 281T430 286V342H0z", c("#efd3a0", "#5a546f")) + p("M0 304Q120 292 240 304T430 306V342H0z", c("#e6c288", "#4c4865"));
      o += p("M322 283Q286 296 250 342H300Q306 302 338 285z", c("#fbeccb", "#7e7690"));

      // la estoa
      o += R(8, 252, 168, 32, c("#a34a32", "#c07b48"));
      for (i = 0; i < 6; i++) o += R(16 + i * 27, 257, 21, 12, c(["#e9b65a", "#2b679c", "#f1dcb4"][i % 3], ["#f0be68", "#3f638c", "#e8c890"][i % 3])) + p("M" + (19 + i * 27) + " 269q2-9 5-5 3-7 6 0 2-4 4 5z", c("#7a2e20", "#6b3a34"));
      if (N) for (i = 0; i < 5; i++) o += C(30 + i * 32, 262, 7, luz, 'opacity=".22"') + C(30 + i * 32, 262, 2, "#fff0c4");
      for (i = 0; i < 12; i++) o += p("M" + (8 + i * 14.8) + " 284l.7-29h3.600l.7 29z", mar) + R(7 + i * 14.8, 253, 7, 2.600, mar) + R((12 + i * 14.8).toFixed(1), 256, 1.1, 28, marS);
      o += R(4, 246, 176, 7.500, mar) + p("M0 246L12 233H172L184 246z", teja);
      for (i = 0; i < 24; i++) o += p("M" + (5 + i * 7.4) + " 246L" + (14.5 + i * 6.6) + " 233.500", "none", 'stroke="' + c("#8f3d22", "#4f2f38") + '" stroke-width=".9"');
      for (i = 0; i < 20; i++) o += R(8 + i * 8.7, 248.500, 2.600, 3, i % 2 ? azul : rojo);
      o += R(2, 284, 180, 3, mar) + R(-2, 287, 188, 3.500, marS);
      // el tolos
      o += p("M203 290V268H239V290z", c("#fbead0", "#6b7094")) + R(203, 268, 9, 22, marS) + p("M199 269L221 253 243 269z", teja) + C(221, 252, 1.8, c("#d99a2e", luz)) + p("M217 290v-12h8v12z", luzV);

      // un hermes y la gente
      var gente = function (x, y, s, a, b, m) {
        return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="6" ry="1.300" fill="#2a1a10" opacity=".22"/>' + p("M-3.200 0L-2.600-9Q-2-12.500 0-12.500T2.800-9L3.400 0z", a) + p("M-2.700-9.500Q1-7 3.200-1.500L2.700-9Q1-13-1.500-12z", b) + C(0, -14.8, 2.2, c("#a86a45", "#75524f")) + p("M-2.300-15.200Q-1.600-17.700 1-17.200 2.600-16.500 2.200-14.700 0-16.300-2.300-15.200z", c("#3a2418", "#241c30")) + (m ? p("M2.500-9.500L6.500-11.500", "none", 'stroke="' + c("#a86a45", "#75524f") + '" stroke-width="1.400" stroke-linecap="round"') : "") + "</g>";
      };
      o += R(196, 296, 6, 19, mar) + R(200, 296, 2, 19, marS) + C(199, 293, 3.500, mar) + R(194, 314, 10, 3, marS);
      o += gente(66, 304, 1.05, c("#fffaf0", "#b9bdd4"), c("#b5402c", "#8c4a4e"), 1) + gente(80, 305, 1.05, c("#e9b65a", "#a88a68"), c("#fffaf0", "#b9bdd4")) + gente(91, 303, 0.95, c("#2b679c", "#47679c"), c("#fff1d2", "#a9aec8"));
      o += gente(268, 300, 0.8, c("#fffaf0", "#b9bdd4"), c("#5d7f4a", "#4c6a62")) + gente(277, 301, 0.8, c("#c9764a", "#8c5c58"), c("#fbe3bd", "#a99ab0")) + gente(150, 318, 1.25, c("#fffaf0", "#b9bdd4"), c("#2b679c", "#47679c"), 1) + gente(168, 319, 1.2, c("#fbe3bd", "#a99ab0"), c("#8c6b8c", "#6b5a86"));

      // los olivos
      var olivo = function (x, y, s, z) {
        var q = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="4" cy="1" rx="34" ry="4" fill="#2a1a10" opacity=".2"/>' + p("M-9 2C-5-8-9-14-5-22-9-30-18-32-22-42L-17-44C-12-36-6-36-1-31 2-38 8-42 14-50L19-47C14-38 8-32 6-24 9-16 5-8 11 2z", c("#7c6248", "#3a3448")) + p("M-2 1C0-8-3-14 0-23L3-23C2-14 4-8 5 1z", c("#5d4733", "#2b2838")), r = K.azar(z), j, a, d;
        [["#66804c", "#24403f"], ["#8aa06a", "#3a5a52"], ["#b3c193", "#5a7a70"]].forEach(function (v, k) {
          [[-22, -48, 15], [-6, -58, 17], [14, -56, 16], [27, -45, 12], [2, -45, 14]].forEach(function (b) {
            if (!k) q += C(b[0], b[1], b[2], c(v[0], v[1]));
            else for (j = 0; j < 9; j++) { a = r() * 6.28; d = Math.sqrt(r()) * b[2] * (k > 1 ? 0.95 : 1.1); q += '<ellipse cx="' + (b[0] + Math.cos(a) * d).toFixed(1) + '" cy="' + (b[1] + Math.sin(a) * d - k * 1.5).toFixed(1) + '" rx="4" ry="1.500" fill="' + c(v[0], v[1]) + '" transform="rotate(' + (r() * 90 - 45).toFixed(0) + " " + (b[0] + Math.cos(a) * d).toFixed(1) + " " + (b[1] + Math.sin(a) * d - k * 1.5).toFixed(1) + ')"/>'; }
          });
        });
        return q + "</g>";
      };
      o += olivo(350, 306, 0.72, 31) + olivo(396, 326, 1.12, 77) + olivo(26, 330, 0.8, 12);
      return o;
    },

    // el fondo de un kílix: la greca alrededor y el medallón
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, n = ac ? 14 : 10, neg = "#1c1a17", ter = "#c0633a";
      var fondo = ac ? "#e9a545" : ya ? neg : "#fff6e6", aro = ya ? ter : neg, dib = ya ? neg : "#e0885a";
      var o = K.C(0, 4, h + 1, "#1c0f06", 'opacity=".25"') + '<path d="M' + -h + " -5h-7q-4 5 0 10h7zM" + h + ' -5h7q4 5 0 10h-7z" fill="none" stroke="' + ter + '" stroke-width="6" stroke-linejoin="round"/>' + '<path d="M' + -h + " -5h-7q-4 5 0 10h7zM" + h + ' -5h7q4 5 0 10h-7z" fill="none" stroke="' + neg + '" stroke-width="3.200" stroke-linejoin="round"/>' + K.C(0, 0, h, aro) + K.C(0, 0, h - 2.5, "none", 'stroke="' + dib + '" stroke-width="1.200"');
      o += K.rueda(h - 8, n, function (a, x, y) { return '<path d="M-4.500 3.500H4V-3.500H-2V1H1" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3 + 90).toFixed(1) + ') scale(' + (ac ? 1.15 : 1) + ')" fill="none" stroke="' + dib + '" stroke-width="1.700"/>'; });
      o += K.C(0, 0, h - 14, fondo, 'stroke="' + (ya ? ter : "#b5532f") + '" stroke-width="2"');
      return { s: s, svg: o, color: ya ? "#ffdcb8" : ac ? neg : "#8a3a1e", ico: ac ? 36 : 25, dy: 0 };
    },

    // una greca de cerámica, seguida
    via: function (K, V, N) {
      var ter = N ? "#a0502f" : "#cb6d42", neg = N ? "#17120f" : "#241c17", o = V.trazo(neg, V.hw * 2 + 4) + V.trazo(ter, V.hw * 2 - 1) + V.trazo(neg, V.hw * 2 - 6) + V.trazo(ter, V.hw * 2 - 9), a = [], s, P = 24, j;
      var va = function (s0, u0, s1, u1) { for (j = 0; j <= 4; j++) a.push(V.at(s0 + (s1 - s0) * j / 4, u0 + (u1 - u0) * j / 4)); };
      for (s = 0; s < V.len - P; s += P) {
        va(s, 9.5, s, -9.5); va(s, -9.5, s + 18, -9.5); va(s + 18, -9.5, s + 18, 4); va(s + 18, 4, s + 7.5, 4); va(s + 7.5, 4, s + 7.5, -3); va(s + 7.5, -3, s + 12.5, -3);
        o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + neg + '" stroke-width="3.200" stroke-linejoin="miter"/>'; a = [];
        va(s, 9.5, s + P, 9.5);
        o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + neg + '" stroke-width="3.200" stroke-linecap="square"/>'; a = [];
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
