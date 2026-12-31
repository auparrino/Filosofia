/*
 * Época 3, el Medioevo: un monasterio sobre la colina, con la iglesia, el
 * claustro y las ventanas del scriptorium; las vides en la ladera, el molino
 * en el río y, arriba, una rama de vid como las del margen de un manuscrito.
 * El camino es un piso de baldosas esmaltadas y cada paso, una letra capital.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[3] = {
    borde: "M0 0H430V324Q372 336 300 328T150 334 0 324z",
    desde: 0.56,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1323), luz = "#ffd37a", i, j, o, x, y;
      var c = function (d, n) { return N ? n : d; }, f = function (v) { return v.toFixed(1); };
      var pie = c("#f0dfb8", "#7d7f9e"), pieS = c("#d2b883", "#565a7e"), pieO = c("#b39662", "#444868"), pi = c("#5f7291", "#343c62"), piO = c("#4a5b78", "#282f50"), oro = c("#c9962b", "#d6ac52"), osc = c("#4a3526", "#23263f");
      o = K.sky(N ? [[0, "#0d1638"], [0.5, "#1d2c62"], [0.76, "#3d4a80"], [1, "#6b6890"]] : [[0, "#9fc0e4"], [0.36, "#dbe6ee"], [0.62, "#fbf0d2"], [1, "#f5dfa8"]]) + (N ? K.estrellas(rnd) : "");
      // el sol o la luna, con rayos de miniatura
      o += '<g transform="translate(84 ' + c(212, 206) + ')">' + (N ? "" : K.rueda(1, 16, function (a, u, v, k) { var l = k % 2 ? 25 : 32; return p("M" + f(u * l) + " " + f(v * l) + "L" + f(Math.cos(a + 0.14) * 17) + " " + f(Math.sin(a + 0.14) * 17) + "L" + f(Math.cos(a - 0.14) * 17) + " " + f(Math.sin(a - 0.14) * 17) + "z", "#e9bb55", 'opacity=".75"'); })) + C(0, 0, 15, c("#f6d27c", "#fdf1cf")) + "</g>";
      // las colinas y un pueblo con su castillo
      o += p("M0 238Q46 214 104 226T214 214T330 220V280H0z", c("#a9b9c4", "#2f3d6b"));
      o += p("M150 238l2-14h5v-8h8v8h12v-13h7v13h7l3 14z", c("#d9c7a8", "#5a6088")) + p("M156 217l5-9 5 9zM176 212l4.500-9 4.500 9z", c("#b0523c", "#6d4152")) + R(160, 220, 1.6, 3, c("#6b5030", luz)) + R(179.500, 216, 1.6, 3, c("#6b5030", luz)) + R(168, 229, 2.500, 4, c("#6b5030", luz));
      for (i = 0; i < 5; i++) o += R(150 + i * 9, 234, 7, 6, c("#eddcb8", "#6a6e92")) + p("M" + (149 + i * 9) + " 234l4.500-4 4.500 4z", c("#b0523c", "#6d4152"));
      o += p("M0 254Q60 230 130 243T260 236L300 290H0z", c("#a7b980", "#2c4560"));
      // los campos en fajas
      o += p("M0 262Q70 246 150 256T290 262V342H0z", c("#c9bf73", "#3b5063"));
      [["#dcc877", "#46586a", "M0 268Q60 252 118 256L60 284 0 294z"], ["#9db06a", "#33505c", "M118 256Q150 255 172 259L128 286 60 284z"], ["#e6d38c", "#50606f", "M172 259Q210 262 240 262L210 290 128 286z"]].forEach(function (g) { o += p(g[2], c(g[0], g[1])); });
      for (i = 0; i < 6; i++) o += p("M" + (112 - i * 14) + " 258L" + (52 - i * 9) + " " + (285 + i), "none", 'stroke="' + c("#bfa552", "#384a5e") + '" stroke-width="1.200"');
      // el río
      o += p("M150 256Q120 266 142 274T118 294Q70 306 60 342H150Q136 314 164 298T166 276Q140 266 158 256z", c("#6fa3cf", "#2b4c86")) + p("M150 256Q124 266 146 274T122 295Q80 308 72 342H90Q92 312 130 298T154 275Q132 266 152 256z", c("#a5cbe6", "#4a6ea8"), 'opacity=".7"');
      if (N) for (i = 0; i < 7; i++) o += R(f(90 + rnd() * 34), 300 + i * 5, f(8 + rnd() * 12), 1.500, "#fdf1cf", 'opacity=".5" rx="1"');
      // el molino
      o += '<g transform="translate(64 300)"><ellipse cx="4" cy="1" rx="36" ry="4" fill="#1d1408" opacity=".18"/>' + R(-28, -26, 42, 27, c("#f3e2bd", "#6f7396")) + p("M-28-12H14M-14-26V1M2-26V1M-28 1L-14-12M2-12L14 1", "none", 'stroke="' + c("#7d5432", "#3b3550") + '" stroke-width="2"') + p("M-33-24L-24-43H10L19-24z", c("#a7713f", "#54415a")) + p("M-30-30H16M-27-36H13", "none", 'stroke="' + c("#8a5a30", "#41334b") + '" stroke-width="1"') + R(-10, -9, 8, 10, N ? luz : osc) + R(-23, -23, 6, 6, N ? luz : osc) + '<g transform="translate(26 -8)">' + C(0, 0, 13, "none", 'stroke="' + c("#6b4626", "#33293e") + '" stroke-width="3"') + K.rueda(16, 10, function (a, u, v) { return p("M0 0L" + f(u) + " " + f(v), "none", 'stroke="' + c("#8a5a30", "#4d3d55") + '" stroke-width="1.800"'); }) + C(0, 0, 3, c("#6b4626", "#33293e")) + p("M-14 8q7 4 28 0l2 5h-32z", c("#a5cbe6", "#4a6ea8")) + "</g></g>";
      // árboles redondos, de miniatura
      var arb = function (x, y, s, k) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + R(-1.500, -10, 3, 11, c("#6b4a2e", "#2b2438")) + p("M0-34C12-34 14-22 11-15 8-8-8-8-11-15-14-22-12-34 0-34z", c(["#5f7d42", "#4f6b3a", "#7f9650"][k], ["#28454f", "#223c49", "#345459"][k])) + p("M-3-31C-10-29-11-20-8-15-7-22-4-26-3-31z", c("#a3b670", "#4d6d6c"), 'opacity=".7"') + "</g>"; };
      [[14, 296, 0.9, 0], [26, 300, 0.75, 2], [184, 266, 0.5, 1], [193, 268, 0.6, 0], [203, 267, 0.45, 2], [112, 264, 0.5, 1], [8, 268, 0.55, 1], [40, 262, 0.45, 0]].forEach(function (a) { o += arb.apply(null, a); });

      // la colina
      o += p("M150 342Q196 326 214 288T262 240Q290 226 330 226H430V342z", c("#8fa556", "#2d4a55")) + p("M232 342Q262 322 268 286T320 238H430V342z", c("#a5b863", "#365862"));

      // el scriptorium y el claustro, a la derecha
      o += R(352, 188, 84, 48, pie) + R(352, 188, 84, 3, pieS) + p("M346 189L356 170H436V189z", pi) + p("M346 189L356 170H362L353 189z", piO);
      for (i = 0; i < 4; i++) o += p("M" + (348 + i * 1.8) + " " + (185 - i * 3.6) + "H436", "none", 'stroke="' + piO + '" stroke-width=".8"');
      for (i = 0; i < 4; i++) { x = 365 + i * 17; o += p("M" + (x - 1) + " 209v-10a5.500 5.500 0 0 1 11 0v10z", pieS) + p("M" + (x + 0.5) + " 208v-9a4 4 0 0 1 8 0v9z", N ? luz : "#3f5a86") + p("M" + (x + 4.5) + " 195v13M" + (x + 0.5) + " 201h8", "none", 'stroke="' + c("#e8d6ac", "#8a6430") + '" stroke-width="1"') + (N ? C(x + 4.5, 201, 9, luz, 'opacity=".13"') : ""); }
      // alguien que copia, en la primera ventana
      o += p("M383.500 208q0-5 2.500-5t2.500 5zM384.300 201.500a1.700 1.700 0 1 0 3.400 0 1.700 1.700 0 1 0-3.400 0z", c("#1f2c48", "#6b4526"));
      o += R(352, 212, 84, 2.500, pieS) + R(352, 214.500, 84, 22, c("#7d6a4c", N ? "#a8743f" : ""));
      for (i = 0; i < 9; i++) { x = 353 + i * 10; o += p("M" + x + " 214.500h10v7a4 4.500 0 0 0-8 0h-2zM" + (x - 0.6) + " 221h2.600v14h-2.600z", pie); }
      o += R(350, 234, 86, 4, pieS);

      // la iglesia: el ábside, la nave y la torre
      o += p("M272 236V206q0-3 3-3h15v33z", pieS) + p("M269 205Q276 192 290 190V205z", piO) + p("M277 226v-8a3 3 0 0 1 6 0v8z", N ? luz : osc);
      o += R(288, 194, 66, 43, pie) + p("M284 196L294 172H354V196z", pi) + p("M284 196L294 172H299L291 196z", piO);
      for (i = 0; i < 5; i++) o += p("M" + (287 + i * 1.7) + " " + (191 - i * 4) + "H354", "none", 'stroke="' + piO + '" stroke-width=".8"');
      for (i = 0; i < 9; i++) o += p("M" + (289 + i * 7) + " 196h7v5a2.700 2.700 0 0 0-5.400 0h-1.600z", pieS);
      for (i = 0; i < 4; i++) { x = 294 + i * 12; o += R(x - 3.5, 200, 2.200, 34, pieS) + p("M" + x + " 221v-9a3 3 0 0 1 6 0v9z", N ? luz : osc) + (N ? C(x + 3, 215, 7, luz, 'opacity=".13"') : ""); }
      o += R(286, 233, 52, 4, pieS);
      o += R(334, 146, 24, 91, pie) + R(334, 146, 7, 91, pieS) + p("M330 147L346 120 362 147z", pi) + p("M330 147L346 120 341 147z", piO) + R(345.200, 108, 1.700, 13, oro) + R(342.500, 111, 7, 1.700, oro);
      [[150, 11], [168, 11], [188, 8]].forEach(function (v, k) {
        o += R(333, v[0] - 4, 26, 2, pieO);
        for (j = 0; j < (k < 2 ? 2 : 1); j++) { x = (k < 2 ? 341 : 344.5) + j * 8; o += p("M" + x + " " + (v[0] + v[1] + 1) + "v-8a2.800 2.800 0 0 1 5.600 0v8z", N && !k ? luz : osc); }
      });
      o += R(333, 204, 26, 2, pieO) + p("M341 237v-14a5.500 5.500 0 0 1 11 0v14z", pieS) + p("M342.700 237v-13.500a3.800 3.800 0 0 1 7.600 0V237z", N ? luz : "#8e2218");

      // el muro, el portón y las vides en hileras
      o += p("M262 246Q280 236 306 236H430V246H306Q284 246 268 256z", c("#dcc598", "#5e6286")) + p("M262 246Q280 236 306 236H430V238.500H306Q282 238 264 249z", pie);
      for (i = 0; i < 11; i++) {
        var y0 = 254 + i * i * 0.35 + i * 4.6, x0 = 262 - i * 5.5 + (i > 6 ? 18 : 0), q = "M" + f(x0 + 6) + " " + f(y0 + 5) + "Q" + f(x0 + 60) + " " + f(y0 - 6) + " 436 " + f(y0 - 3);
        o += p(q, "none", 'stroke="' + c("#c7b272", "#48606c") + '" stroke-width="' + f(1.5 + i * 0.12) + '"');
        for (x = x0 + 6; x < 434; x += 7.5 + i * 0.5) {
          var t = (x - x0 - 6) / (430 - x0), u = 1 - t; y = u * u * (y0 + 5) + 2 * u * t * (y0 - 6) + t * t * (y0 - 3);
          var s = 0.62 + i * 0.075;
          o += '<g transform="translate(' + f(x + (rnd() - 0.5) * 2) + " " + f(y) + ") scale(" + f(s) + ')">' + p("M-.8 0V-9H.8V0z", c("#6b4a2e", "#231f33")) + p("M-5-3Q-6-9-1-10 5-11 5-5 5-1 1-2-3 0-5-3z", rnd() > 0.5 ? c("#5d7d3b", "#28474b") : c("#779447", "#355a58")) + (i > 3 && rnd() > 0.45 ? C(1, -2.5, 1.7, c("#5a2f5e", "#4b3767")) : "") + "</g>";
        }
      }
      // la senda y los monjes
      o += p("M288 247Q262 262 258 284T226 342H262Q264 312 272 286T300 247z", c("#efdcae", "#70748f")) + p("M288 247Q262 262 258 284T226 342H230Q256 312 262 285T291 247z", c("#d3ba80", "#565b7a"));
      var monje = function (x, y, s, b) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="6" ry="1.200" fill="#1d1408" opacity=".25"/>' + p("M-3.800 0Q-3.600-9-1.600-12H1.600Q3.600-9 3.800 0z", b) + p("M-2-5Q0-3.500 3-5.500V-8Q0-6-2-7.500z", c("#00000033", "#00000033")) + C(0, -13.6, 2.4, b) + C(0.8, -13.3, 1.5, c("#d9a27a", "#a87f74")) + p("M2-8l3.500-.5v3.500H2z", c("#b22a1e", "#a8483c")) + "</g>"; };
      o += monje(266, 284, 0.95, c("#5b4030", "#35304a")) + monje(247, 318, 1.35, c("#5b4030", "#35304a")) + monje(259, 322, 1.35, c("#f1e6cd", "#9a9cb8"));

      // la rama de vid del margen, con hojas de oro
      var hoja = function (x, y, r, s, k) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + s + ')">' + p("M0 0C-5-3-13-1-14-8-9-9-12-15-9-19-5-16-3-20 0-25 3-20 5-16 9-19 12-15 9-9 14-8 13-1 5-3 0 0z", [c("#4f6b3a", "#3b6350"), oro, c("#b22a1e", "#a8483c")][k], 'stroke="' + c("#2b1d14", "#0d1638") + '" stroke-width=".8"') + p("M0 0V-19M0-6L-9-9M0-6L9-9M0-12L-6-16M0-12L6-16", "none", 'stroke="' + c("#fff", "#fff") + '" stroke-opacity=".4" stroke-width="1"') + "</g>"; };
      var uvas = function (x, y, s) { var q = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">'; [[-6, 0], [0, 0], [6, 0], [-3, 5.2], [3, 5.2], [9, 4], [-6, 10], [0, 10.400], [6, 10], [-2, 15.600], [4, 15.400], [1, 20.800]].forEach(function (g) { q += C(g[0], g[1], 3.7, c("#26428b", "#4c66ae")) + C(g[0] - 1.1, g[1] - 1.2, 1, "#fff", 'opacity="' + c(0.6, 0.35) + '"'); }); return q + "</g>"; };
      o += p("M440 66C414 64 402 82 384 82S366 70 374 65 388 72 380 78M414 73C410 92 422 104 420 122 419 134 408 136 407 128S416 122 418 130", "none", 'stroke="' + c("#5b4326", "#8c8468") + '" stroke-width="2.600" stroke-linecap="round"');
      o += uvas(396, 94, 0.95) + uvas(428, 108, 0.8) + hoja(400, 78, -35, 0.95, 0) + hoja(418, 72, 175, 0.85, 1) + hoja(384, 82, 200, 0.75, 2) + hoja(426, 68, 30, 0.8, 0) + hoja(419, 116, -105, 0.7, 0) + hoja(422, 98, 60, 0.6, 2);
      [[362, 90], [370, 98], [402, 146], [394, 140]].forEach(function (g) { o += C(g[0], g[1], 1.9, oro) + p("M" + (g[0] - 5) + " " + g[1] + "h10M" + g[0] + " " + (g[1] - 5) + "v10", "none", 'stroke="' + c("#2b1d14", "#c9b98c") + '" stroke-width=".5"'); });
      return o;
    },

    // una letra capital: el recuadro de oro, el campo de color y las hojitas en las esquinas
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, e = ac ? 7 : 5, m = h - e, o;
      var campo = ac ? "#b22a1e" : ya ? "#26428b" : "#fbf5e6", tr = ac ? "#f1cf7c" : ya ? "#8fa8e8" : "#a9b6d8";
      o = K.R(-h, -h + 4, h * 2, h * 2, "#1d1006", 'rx="5" opacity=".28"') + K.R(-h, -h, h * 2, h * 2, "#d2a23c", 'rx="5" stroke="#5f430f" stroke-width="1.500"') + K.R(-m, -m, m * 2, m * 2, campo, 'rx="2" stroke="#5f430f" stroke-width="1.200"');
      o += K.rueda(1, 4, function (a) {
        return '<g transform="rotate(' + (a * 57.3).toFixed(0) + ')"><path d="M' + -m + " " + -m * 0.1 + "Q" + -m * 0.72 + " " + -m * 0.3 + " " + -m * 0.72 + " " + -m * 0.72 + "Q" + -m * 0.3 + " " + -m * 0.72 + " " + -m * 0.1 + " " + -m + '" fill="none" stroke="' + tr + '" stroke-width="1.500"/>' + K.p("M" + -m * 0.72 + " " + -m * 0.72 + "q-1-6-6-6 0 5 6 6z", tr) + K.C(-m * 0.93, -m * 0.93, ac ? 2 : 1.4, ya ? "#d2a23c" : ac ? "#fff3cf" : "#b22a1e") + K.C(0, -h, ac ? 4 : 3, "#d2a23c", 'stroke="#5f430f" stroke-width="1.200"') + "</g>";
      });
      return { s: s, svg: o, color: ac ? "#fff6dd" : ya ? "#fff" : "#8e2218", ico: ac ? 42 : 29, dy: 0 };
    },

    // baldosas esmaltadas, con una flor en una de cada dos
    via: function (K, V, N) {
      var o = V.trazo(N ? "#3a2417" : "#6d3f22", V.hw * 2 + 6) + V.trazo(N ? "#241710" : "#4b2a17", V.hw * 2 + 1), s, i, j, P = 18.5, roj = N ? "#7c3324" : "#a8412c", ocr = N ? "#a98644" : "#e3bd68";
      var pt = function (a, b) { return V.at(a, b); }, pol = function (l, col) { return '<path d="M' + V.linea(l) + 'z" fill="' + col + '"/>'; };
      for (s = 0, i = 0; s + P < V.len; s += P, i++) for (j = 0; j < 2; j++) {
        var u = j ? 0.6 : -V.hw + 0.6, l = V.hw - 1.2, on = (i + j) % 2, a = on ? roj : ocr, b = on ? ocr : roj, cs = s + P / 2, cu = u + l / 2, z = [], y;
        o += pol([pt(s + 0.6, u), pt(s + 0.6, u + l), pt(s + P - 0.6, u + l), pt(s + P - 0.6, u)], a);
        for (y = 0; y < 16; y++) { var g = y / 16 * 6.283, r = 3.4 + 2.7 * Math.cos(g * 4); z.push(pt(cs + Math.cos(g) * r * (on ? 1.15 : 1), cu + Math.sin(g) * r * (on ? 1.15 : 1))); }
        o += pol(z, b);
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
