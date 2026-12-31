/*
 * El paisaje de la época 7, la vanguardia: una ciudad nueva hecha con regla y
 * compás.  Un bloque de vidrio, una torre roja, una esquina redonda, la antena
 * de radio y el tren elevado; el camino es una tira de franjas de color, y cada
 * paso, una baldosa con sus cuatro esquinas.  (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[7] = {
    borde: "M0 0H430V314L0 340z",
    desde: 0.4,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1919), i, j, o = "",
        c = function (d, n) { return N ? n : d; },
        ne = c("#161616", "#070d1c"), ro = c("#d0281b", "#a32a25"), ro2 = c("#9c1e14", "#6d1d24"), am = c("#f2c12e", "#c79a2c"), am2 = c("#c4951a", "#7d6426"),
        az = c("#1d4fa0", "#1f4a92"), bl = c("#fdfcf8", "#7f8bab"), bl2 = c("#cfcabd", "#4b5780"), luz = "#ffd98a",
        vent = function (d) { return N ? (rnd() > 0.42 ? luz : "#1b2a50") : d; };
      // una caja: el frente y el costado, que se va hacia atrás
      var caja = function (x, y, w, h, d, f, s, t) {
        return p("M" + (x + w) + " " + y + "l" + d + " " + -d * 0.5 + "v" + h + "l" + -d + " " + d * 0.5 + "z", s) +
          p("M" + x + " " + y + "l" + d + " " + -d * 0.5 + "h" + w + "l" + -d + " " + d * 0.5 + "z", t || f) + R(x, y, w, h, f);
      };
      o += K.sky(N ? [[0, "#0a1230"], [0.6, "#152251"], [1, "#33407a"]] : [[0, "#f4f1e9"], [0.5, "#efe9db"], [1, "#e6dcc4"]]) + (N ? K.estrellas(rnd) : "");
      // el sol rojo, o la luna
      o += N ? p("M398 85a38 38 0 1 0 28 40 30 30 0 1 1-28-40z", "#f3e3b0") : C(388, 122, 38, "#d0281b");
      // la ciudad del fondo
      [[0, 226, 26], [30, 212, 18], [52, 232, 30], [86, 206, 16], [106, 222, 26], [136, 204, 20], [160, 216, 30], [194, 204, 22], [220, 200, 16], [240, 212, 40], [300, 206, 22]].forEach(function (b, k) {
        o += R(b[0], b[1], b[2], 100, c(k % 2 ? "#c9ccd3" : "#d8d6d2", k % 2 ? "#26346a" : "#1f2c5c"));
        for (i = 0; i < 5; i++) if (rnd() > 0.35) o += R(b[0] + 4, b[1] + 6 + i * 8, b[2] - 8, 2, c("#f4f1e9", rnd() > 0.5 ? luz : "#31417c"), 'opacity=".8"');
      });
      // la grúa
      o += '<g transform="translate(0 24)">' + R(63, 176, 4, 66, am) + p("M36 184h84v-3.500H65l0-9-29 9z", am) + p("M65 172L118 181", "none", 'stroke="' + am2 + '" stroke-width="1"') +
        R(38, 184, 9, 9, ne) + R(100, 184, 1, 9, ne) + p("M94 193h13v5h-13z", bl2) + "</g>";
      // el suelo: planos
      o += R(0, 284, 430, 58, c("#ddd3bd", "#1a2550")) + p("M0 342V300L430 284V342z", c("#ece5d6", "#27336a")) +
        p("M0 342L150 294H262L176 342z", c("#fbf8f0", "#3a4781")) + p("M262 294L430 324V342H176z", c("#c9bfa9", "#1c2756"));
      // el tren elevado
      for (i = 0; i < 6; i++) o += p("M" + (4 + i * 38) + " 266h10l-3 " + (34 - i) + "h-4z", c("#4b4b4b", "#0c1433"));
      o += R(0, 258, 214, 8, ne) + R(0, 258, 214, 2, c("#7c7c7c", "#33407a"));
      [[14, 52], [68, 52], [122, 58]].forEach(function (v, k) {
        o += k < 2 ? R(v[0], 236, v[1], 20, ro, 'rx="2"') : p("M122 236h40q16 2 20 20h-60z", ro);
        o += R(v[0], 250, k < 2 ? v[1] : 58, 2.5, bl) + (k < 2 ? R(v[0] + v[1], 246, 3, 6, ne) : p("M163 240q9 1 13 8h-13z", c("#1b2a45", luz)));
        for (j = 0; j < 4 - (k > 1 ? 1 : 0); j++) o += R(v[0] + 5 + j * 11.5, 240, 8, 7, c("#1b2a45", luz));
        o += C(v[0] + 10, 256, 2.6, ne) + C(v[0] + 40, 256, 2.6, ne);
      });
      // la esquina redonda, amarilla, con ventanas corridas
      o += p("M312 304V226q0-20 24-20h94v98z", am) + p("M312 304V226q0-20 24-20-11 5-12 22v76z", am2, 'opacity=".55"');
      for (i = 0; i < 4; i++) {
        o += p("M312 " + (229 + i * 19) + "q1-6 13-7h105v10h-105q-12 0-13 5z", c("#1b2a45", "#16224a"));
        for (j = 0; j < 10; j++) o += N ? (rnd() > 0.4 ? R(327 + j * 10, 223.500 + i * 19, 8, 7, luz) : "") : R(326 + j * 10, 222 + i * 19, 1.2, 10, am);
      }
      o += R(312, 296, 118, 8, ne) + R(342, 286, 14, 18, c("#fdfcf8", luz)) + R(348.4, 286, 1.2, 18, ne) + R(335, 282, 28, 3.500, ro);
      // la torre roja, con la antena de radio
      o += '<g stroke="' + c("#161616", "#93a2d0") + '" fill="none" stroke-width="1.300">';
      for (i = 0; i < 5; i++) { var y = 130 - i * 12, a = 11 - i * 2, b = 9 - i * 2; o += '<path d="M' + (396 - a) + " " + y + "L" + (396 + b) + " " + (y - 12) + "M" + (396 + a) + " " + y + "L" + (396 - b) + " " + (y - 12) + "M" + (396 - b) + " " + (y - 12) + "H" + (396 + b) + '"/>'; }
      o += '<path d="M396 70V54"/></g>' + C(396, 53, 2.6, N ? "#ff6a57" : ro) + (N ? C(396, 53, 8, "#ff6a57", 'opacity=".25"') : "");
      o += caja(368, 134, 38, 174, 18, ro, ro2, c("#e4574c", "#bf4a42"));
      for (i = 0; i < 12; i++) o += R(373, 142 + i * 13, 14, 7, vent("#fdfcf8")) + R(390, 145 + i * 13, 19, 2.2, i % 3 ? ro2 : bl) + (i % 3 ? "" : R(390, 138 + i * 13, 19, 7.500, vent("#161616")) + R(390, 145 + i * 13, 21, 3.500, bl));
      o += R(368, 298, 38, 10, ne) + R(376, 298, 9, 10, c("#fdfcf8", luz));
      // el bloque de vidrio
      o += caja(192, 226, 96, 78, 20, bl, bl2, c("#e9e5da", "#97a2c0")) + R(198, 234, 84, 56, c("#254a7c", "#14204a"));
      for (i = 0; i < 7; i++) for (j = 0; j < 4; j++) o += R(199 + i * 12, 235 + j * 14, 10.6, 12.4, N ? vent("") : (i + j) % 5 === 0 ? "#a9c6e4" : (i * 3 + j) % 4 === 1 ? "#5f8fc4" : "#3a68a6");
      for (i = 0; i < 4; i++) o += p("M" + (291 + i * 4.4) + " " + (238 - i * 2.2) + "l3-1.500v50l-3 1.500z", vent("#6f7f98"));
      o += R(192, 294, 96, 10, c("#e2ddd0", "#5a6690")) + R(230, 291, 20, 13, ro) + R(232.500, 294, 7, 10, vent("#fdfcf8")) + R(240.500, 294, 7, 10, vent("#fdfcf8")) + R(224, 288, 34, 3.500, ne);
      // la casa blanca, con su ojo de buey y la escalera
      o += caja(112, 272, 54, 36, 14, bl, bl2, c("#e9e5da", "#97a2c0")) + R(112, 272, 54, 5, az) + C(124, 290, 6, ne) + C(124, 290, 4.4, vent("#a9c6e4")) + R(137, 283, 23, 8, ne) + R(138.500, 284.500, 9, 5, vent("#a9c6e4")) + R(149, 284.500, 9, 5, vent("#a9c6e4")) + R(146, 295, 8, 13, ro);
      // árboles de compás, un banco y la gente que pasa
      [[92, 312, 13, 0], [70, 316, 10, 1], [276, 318, 11, 0], [300, 322, 9, 1], [414, 324, 11, 0]].forEach(function (t) {
        var x = t[0], y = t[1], r = t[2];
        o += p("M" + x + " " + y + "l" + -r * 2.2 + " 7h-7l" + (r * 2.2 + 7) + "-7z", "#000", 'opacity=".16"') + R(x - 1, y - r * 2, 2, r * 2, ne) +
          (t[3] ? p("M" + x + " " + (y - r * 3.6) + "l" + r + " " + r * 2.5 + "h" + -r * 2 + "z", c("#205c2e", "#1b4a36")) : C(x, y - r * 2, r, c("#2b7a3d", "#1f5a3f")) + p("M" + x + " " + (y - r * 3) + "a" + r + " " + r + " 0 0 1 0 " + r * 2 + "z", c("#205c2e", "#163f32")));
      });
      [[182, 316, ne], [190, 317, ro], [338, 316, az], [30, 320, ne], [234, 314, ne]].forEach(function (g) {
        o += p("M" + g[0] + " " + g[1] + "l-9 3h-3l11-3z", "#000", 'opacity=".2"') + p("M" + (g[0] - 2.6) + " " + g[1] + "l1-10h3.200l1 10z", g[2]) + C(g[0], g[1] - 12, 1.9, c("#6b4a38", "#8f7263"));
      });
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 88 : 62, h = s / 2, q = h - 3, r = h * 0.66, f = st === "ya" ? "#1d4fa0" : st === "ac" ? "#f2c12e" : "#ffffff",
        e = st === "ya" ? ["#f2c12e", "#ffffff", "#d0281b", "#ffffff"] : st === "ac" ? ["#d0281b", "#ffffff", "#1d4fa0", "#ffffff"] : ["#d9d5ca", "#f7f5ef", "#d9d5ca", "#f7f5ef"], o;
      o = K.R(-h, -h + 4, s, s, "#111", 'rx="5" opacity=".25"') + K.R(-h, -h, s, s, "#111", 'rx="5"');
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (v, i) { o += K.R(v[0] < 0 ? -q : 0.8, v[1] < 0 ? -q : 0.8, q - 0.8, q - 0.8, e[i], 'rx="1.500"'); });
      o += K.C(0, 0, r + 2.2, "#111") + K.C(0, 0, r, f);
      return { s: s, svg: o, color: st === "ya" ? "#fff" : "#111", ico: st === "ac" ? 38 : 26, dy: 0 };
    },
    via: function (K, V, N) {
      var J = V.linea, o = V.trazo(N ? "#070d1c" : "#161616", V.hw * 2 + 5) + V.trazo(N ? "#8a93ad" : "#fdfcf8", V.hw * 2),
        col = N ? ["#a32a25", "#7f8bab", "#1f4a92", "#c79a2c", "#7f8bab", "#0b132c"] : ["#d0281b", "#fdfcf8", "#1d4fa0", "#f2c12e", "#fdfcf8", "#161616"], an = [20, 9, 13, 24, 7, 5], s = 0, k = 0, w, b,
        pz = function (a, z, u, v, f) { var l = [], m = [], t; for (t = a; t < z; t += 4) { l.push(V.at(t, u)); m.push(V.at(t, v)); } l.push(V.at(z, u)); m.push(V.at(z, v)); return '<path d="M' + J(l.concat(m.reverse())) + 'z" fill="' + f + '"/>'; };
      // franjas de distinto ancho; las anchas, partidas en dos
      for (; s < V.len; k++) {
        w = an[k % 6]; b = Math.min(V.len, s + w);
        if (w > 15) { o += pz(s, b, -19, k % 4 ? 5 : -5, col[k % 6]) + pz(s, b, k % 4 ? 5 : -5, 19, col[(k + 2) % 6]); }
        else o += pz(s, b, -19, 19, col[k % 6]);
        s = b;
        if (s < V.len) o += '<path d="M' + J([V.at(s, -19), V.at(s, 19)]) + '" stroke="' + (N ? "#070d1c" : "#161616") + '" stroke-width="2"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
