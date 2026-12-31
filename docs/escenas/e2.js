/*
 * Época 2, Roma: el pórtico donde enseñan los estoicos, con la pared pintada,
 * y la campiña detrás: los pinos, la vía, el acueducto que entra en la ciudad
 * y los montes Albanos.  El camino es una calzada de basalto y cada paso, un
 * medallón de mármoles de colores.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[2] = {
    borde: "M0 0H430V334Q330 322 236 332T70 326Q30 324 0 332z",
    desde: 0.4,
    franja: 190,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1804), luz = "#ffd37a", i, j, o, x, w, y;
      var c = function (d, n) { return N ? n : d; }, f = function (v) { return v.toFixed(1); };
      var mar = c("#fdf6ea", "#a9a6bd"), marS = c("#dccbb2", "#716d8a"), teja = c("#bd5d3a", "#6b3b42"), tejaO = c("#99452a", "#4e2c38"), tra = c("#d8b98c", "#6d6680"), traS = c("#b08f66", "#4b4662");
      o = K.sky(N ? [[0, "#17122f"], [0.5, "#332653"], [0.72, "#5d3f66"], [1, "#8a5c6c"]] : [[0, "#bcd3e6"], [0.35, "#e9e3dd"], [0.62, "#fbdcc0"], [1, "#f3bd95"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? C(150, 204, 13, "#fdf1cf") : C(150, 218, 18, "#fff3d8") + C(150, 218, 32, "#fff3d8", 'opacity=".4"');
      // los montes Albanos y la ciudad, lejos
      o += p("M0 228Q36 214 70 217T126 204Q152 196 176 208T240 212T330 224V262H0z", c("#b39bb4", "#3f3560")) + p("M0 240Q60 226 130 234T330 236V270H0z", c("#a7a57e", "#3a3a56"));
      for (i = 0; i < 15; i++) { x = 168 + i * 8; y = 229 + rnd() * 5; o += R(f(x), f(y), 9, 14, c(["#f3dcbc", "#e6c39c", "#fbeedb"][i % 3], ["#5a5074", "#4f4668", "#665b7c"][i % 3])) + p("M" + f(x - 1) + " " + f(y) + "l5.500-3.500 5.500 3.500z", teja) + (N && i % 2 ? R(f(x + 3), f(y + 4), 2, 2.500, luz) : ""); }
      o += R(214, 220, 22, 14, marS) + p("M211 220l14-7 14 7z", mar) + R(214, 221, 2.500, 13, mar) + R(220, 221, 2.500, 13, mar) + R(226, 221, 2.500, 13, mar) + R(232, 221, 2.500, 13, mar);
      // el campo, con sus franjas
      o += p("M0 252Q80 240 170 246T430 244V342H0z", c("#cdb568", "#454058")) + p("M0 270Q70 254 176 254L120 276 0 296z", c("#a8a75e", "#38405a")) + p("M0 300L130 272 186 254 206 254 172 342H0z", c("#b9ad5c", "#3e4059"));

      // el acueducto: se achica hacia la ciudad
      var ax = function (t) { return 212 - 232 / (1 + 0.2 * t); }, arr = function (v) { return 238 - (212 - v) * 0.15; }, aba = function (v) { return 248 + (212 - v) * 0.155; };
      var A = -20, B = 200, alto = aba(A) - arr(A);
      o += p("M" + A + " " + f(arr(A)) + "L" + B + " " + f(arr(B)) + "V" + f(aba(B)) + "L" + A + " " + f(aba(A)) + "z", tra);
      for (i = -0.05; i < 32; i++) {
        var a = ax(i + 0.17), b = ax(i + 0.93), ta = arr(a) + (aba(a) - arr(a)) * 0.4, tb = arr(b) + (aba(b) - arr(b)) * 0.4, r = (b - a) / 2, h = r * 1.15;
        if (b > B) break;
        // se ve el campo a través, y el canto de la pila
        o += '<path d="M' + f(a) + " " + f(aba(a)) + "V" + f(ta) + "C" + f(a) + " " + f(ta - h) + " " + f(b) + " " + f(tb - h) + " " + f(b) + " " + f(tb) + "V" + f(aba(b)) + 'z" fill="' + c("#e2cf9a", "#4d4569") + '"/>';
        o += p("M" + f(a) + " " + f(aba(a) - (aba(a) - 246) * 0.9) + "L" + f(b) + " " + f(aba(b) - (aba(b) - 246) * 0.9) + "V" + f(aba(b)) + "L" + f(a) + " " + f(aba(a)) + "z", c("#b7ae66", "#3b3d57"));
        o += p("M" + f(a) + " " + f(aba(a)) + "V" + f(ta) + "Q" + f(a) + " " + f(ta - h * 0.6) + " " + f(a + r * 0.5) + " " + f(ta - h * 0.72) + "Q" + f(a + r * 0.3) + " " + f(ta - h * 0.3) + " " + f(a + r * 0.3) + " " + f(ta) + "V" + f(aba(a) - r * 0.25) + "z", traS);
      }
      o += p("M" + A + " " + f(arr(A) - 5) + "L" + B + " " + f(arr(B) - 1) + "V" + f(arr(B) + 1) + "L" + A + " " + f(arr(A) + 2) + "z", c("#efd9b0", "#8d86a0")) + p("M" + A + " " + f(arr(A) + alto * 0.28) + "L" + B + " " + f(arr(B) + 3) + "v1L" + A + " " + f(arr(A) + alto * 0.28 + 2) + "z", traS, 'opacity=".6"');

      // la vía hacia la ciudad, con cipreses y una tumba al borde
      o += p("M206 254L213 254Q220 292 204 342H132Q188 292 206 254z", c("#b3a596", "#5c5570")) + p("M206 254L213 254Q220 292 204 342H198Q212 290 208 254zM206 254Q184 292 132 342H138Q190 292 208 254z", c("#e5d6bd", "#7f7894"));
      for (i = 0; i < 26; i++) { var z = Math.pow(rnd(), 0.6); y = 260 + z * 80; w = 4 + z * 58; x = 208 - z * z * 34 + (rnd() - 0.5) * w; o += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(1 + z * 4) + '" ry="' + f(0.5 + z * 1.6) + '" fill="' + c("#8d8078", "#443f59") + '"/>'; }
      [[226, 256, 20], [234, 258, 24], [243, 260, 28]].forEach(function (q) { o += p("M" + q[0] + " " + (q[1] - q[2]) + "q" + q[2] * 0.2 + " " + q[2] * 0.6 + " " + q[2] * 0.13 + " " + q[2] + "h-" + q[2] * 0.26 + "q-" + q[2] * 0.07 + "-" + q[2] * 0.4 + " " + q[2] * 0.13 + "-" + q[2] + "z", c("#4d6340", "#1f2e40")); });
      o += R(150, 268, 20, 16, mar) + R(150, 268, 6, 16, marS) + p("M147 268l13-8 13 8z", mar) + R(148, 283, 24, 3, marS) + R(158, 272, 9, 7, c("#c9b394", "#5c5775"));

      // los pinos
      var pino = function (x, y, s) {
        var q = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="6" cy="0" rx="30" ry="3.500" fill="#2a1a10" opacity=".2"/>' + p("M-4 1Q-1-40-4-76L-22-96-19-98-2-84Q0-96 6-104L10-102Q4-90 4-80L24-98 27-95 4-72Q2-40 5 1z", c("#8a5c42", "#3d2f45"));
        [[c("#3f5f3a", "#1b3038"), 0], [c("#5d7f48", "#2b4847"), -5], [c("#86a25e", "#44645a"), -11]].forEach(function (v, k) {
          [[-36, -98, 15], [-20, -106, 17], [0, -110, 19], [20, -107, 17], [36, -99, 15], [-8, -99, 15], [12, -99, 15]].forEach(function (e, m) { if (k < 2 || m < 5) q += '<ellipse cx="' + (e[0] - k * 2) + '" cy="' + (e[1] + v[1]) + '" rx="' + e[2] * [1.25, 1, 0.6][k] + '" ry="' + e[2] * [0.68, 0.5, 0.26][k] + '" fill="' + v[0] + '"/>'; });
        });
        return q + "</g>";
      };
      o += pino(262, 270, 0.62) + pino(48, 316, 1.02) + pino(92, 300, 0.7);

      // el pórtico, en fuga hacia (206, 243)
      var fx = 206, fy = 243, en = function (y0, x) { return f(fy + (y0 - fy) * (x - fx) / 224); }, fin = 274, D = 446;
      var banda = function (y0, y1, x0, x1, col, e) { return p("M" + x0 + " " + en(y0, x0) + "L" + x1 + " " + en(y0, x1) + "V" + en(y1, x1) + "L" + x0 + " " + en(y1, x0) + "z", col, e); };
      o += banda(168, 300, fin, D, c("#8f3040", "#a9583f")) + banda(168, 186, fin, D, c("#6f2333", "#7a3c3c")) + banda(276, 300, fin, D, c("#4a2238", "#5a2f3f"));
      // los paneles pintados de la pared
      for (i = 0; i < 6; i++) { x = fx + 226 / (1 + 0.3 * i) - 4; w = x - (x - fx) * 0.17; o += banda(196, 266, w, x, c(["#e8b45c", "#3a4f6b", "#efe0c4"][i % 3], ["#f0b765", "#5b5672", "#f1cf98"][i % 3])) + banda(200, 262, w + 1, x - 1, "none", 'stroke="' + c("#6d2433", "#7a3c3c") + '" stroke-width=".8"') + banda(218, 260, w + (x - w) * 0.35, w + (x - w) * 0.6, c("#8c2f45", "#8a4646"), 'opacity=".7"'); }
      o += banda(300, 330, fin, D, c("#d9c6a8", "#8b7280")) + banda(322, 330, fin, D, c("#c9b18f", "#756279"));
      if (N) o += banda(168, 326, fin, D, luz, 'opacity=".14"');
      o += p("M" + fin + " " + en(330, fin) + "L" + D + " " + en(330, D) + "V342H380z", c("#c6ab85", "#4d4660")) + p("M" + fin + " " + en(326, fin) + "L" + D + " " + en(326, D) + "V" + en(334, D) + "L" + fin + " " + en(334, fin) + "z", mar) + p("M" + (fin - 8) + " " + en(334, fin) + "L" + D + " " + en(334, D) + "V" + en(343, D) + "L" + (fin - 8) + " " + en(343, fin) + "z", marS);
      // la gente que pasea adentro y la que llega
      var toga = function (x, y, s, a, b, m) {
        return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="6" ry="1.200" fill="#2a1a10" opacity=".22"/>' + p("M-3.500 0Q-4-8-2.600-11 0-13.500 2.600-11 4-7 3.600 0z", a) + p("M2.600-11Q-1-7-3.600-1.500L-3.400 0H-1Q3-5 3.200-9z", b) + C(0, -15, 2.200, c("#b57c56", "#8a5f56")) + p("M-2.300-15.200Q-2-17.700.6-17.500 2.500-17 2.300-15 0-16.200-2.300-15.200z", c("#4a3022", "#2a2032")) + (m ? p("M-2.500-9.500L-6.500-11.500", "none", 'stroke="' + c("#b57c56", "#8a5f56") + '" stroke-width="1.400" stroke-linecap="round"') : "") + "</g>";
      };
      o += toga(357.5, 296, 1.35, c("#fdf6ea", "#cfc3c8"), c("#8c2f45", "#8a4456")) + toga(367, 298, 1.35, c("#d9b36c", "#c39a68"), c("#fdf6ea", "#d9c9c4"), 1) + toga(403, 312, 1.8, c("#fdf6ea", "#d9ccce"), c("#3a4f6b", "#4c5376"));
      // las columnas, de atrás para adelante
      for (i = 9; i >= 0; i--) {
        x = fx + 218 / (1 + 0.27 * i); w = (x - fx) * 0.062; y = +en(326, x); var t = +en(172, x);
        if (x < fin + 2) continue;
        o += p("M" + f(x - w) + " " + f(y) + "L" + f(x - w * 0.8) + " " + f(t) + "H" + f(x + w * 0.8) + "L" + f(x + w) + " " + f(y) + "z", mar) + p("M" + f(x + w * 0.25) + " " + f(y) + "L" + f(x + w * 0.2) + " " + f(t) + "H" + f(x + w * 0.8) + "L" + f(x + w) + " " + f(y) + "z", marS) + p("M" + f(x - w * 1.02) + " " + f(y) + "L" + f(x - w * 0.95) + " " + f(y - (y - t) * 0.32) + "H" + f(x + w * 0.95) + "L" + f(x + w * 1.02) + " " + f(y) + "z", c("#a83c4c", "#74374a"));
        o += R(f(x - w * 1.3), f(t), f(w * 2.6), f(w * 0.7), mar) + R(f(x - w * 1.3), f(y - w * 0.6), f(w * 2.6), f(w * 0.7), mar);
        if (i && i < 7) { var u = fx + 218 / (1 + 0.27 * (i - 0.5)), v = +en(188, u), e = (u - fx) / 90; o += p("M" + f(u) + " " + en(168, u) + "V" + f(v), "none", 'stroke="' + c("#5b3a2c", "#c9a06a") + '" stroke-width=".8"') + p("M" + f(u - 3 * e) + " " + f(v) + "h" + f(6 * e) + "q-" + f(e) + " " + f(3 * e) + "-" + f(3 * e) + " " + f(3 * e) + "t-" + f(3 * e) + "-" + f(3 * e) + "z", c("#9c7a3c", "#c79a4e")) + (N ? C(f(u), f(v - 1.5 * e), f(6 * e), luz, 'opacity=".3"') + C(f(u), f(v - 1.5 * e), f(1.7 * e), "#fff0c4") : ""); }
      }
      // el entablamento y las tejas
      o += banda(158, 173, fin - 4, D, mar) + banda(166, 168, fin - 4, D, marS) + p("M" + (fin - 6) + " " + en(158, fin - 6) + "L" + D + " " + en(158, D) + "V" + en(122, D) + "L" + (fin + 10) + " " + en(118, fin + 4) + "z", teja);
      for (i = 0; i < 30; i++) { x = fx + 240 / (1 + 0.085 * i); if (x < fin - 4) break; o += "<path d=\"M" + f(x) + " " + en(158, x) + "L" + f(x + 8 * (x - fx) / 224 + (D - x) * 0.05) + " " + en(121, x) + '" fill="none" stroke="' + tejaO + '" stroke-width="' + f((x - fx) / 130) + '"/>' + C(f(x), f(+en(158, x) - 0.5), f((x - fx) / 100), c("#d5764f", "#87505a")); }
      o += toga(286, 312, 1.35, c("#e7d6bd", "#a99fb2"), c("#5d6b3a", "#4d5a56")) + toga(300, 314, 1.4, c("#fdf6ea", "#bdb6c8"), c("#9c7a3c", "#8d7264"), 1);
      // pasto y amapolas
      for (i = 0; i < 26; i++) { x = rnd() * 130; y = 306 + rnd() * 22; o += p("M" + f(x) + " " + f(y) + "l-1.500-5 2.500 3.500 1-5 .6 5 2.500-3-1.600 4.500z", c("#8b9146", "#3a4a56")) + (i % 3 ? "" : C(f(x + 5), f(y - 5), 1.5, c("#c0392f", "#8f4650"))); }
      return o;
    },

    // un medallón de mármoles: ocho lados, piedras alrededor y el disco
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, n = ac ? 24 : 16;
      var oc = function (r) { return "M" + K.rueda(r / Math.cos(Math.PI / 8), 8, function (a, x, y, i) { a += Math.PI / 8; return (i ? "L" : "") + (Math.cos(a) * r / Math.cos(Math.PI / 8)).toFixed(1) + " " + (Math.sin(a) * r / Math.cos(Math.PI / 8)).toFixed(1); }) + "z"; };
      var o = K.p(oc(h + 1), "#1d0d12", 'transform="translate(0 4)" opacity=".26"') + K.p(oc(h), ac ? "#f7ead2" : ya ? "#4a2238" : "#efe3cf", 'stroke="#4a2238" stroke-width="2.200" stroke-linejoin="round"');
      o += K.rueda(h - 6.5, n, function (a, x, y, i) { return '<rect x="-2.600" y="-2.600" width="5.200" height="5.200" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3).toFixed(1) + ')" fill="' + (ya ? ["#c79a4e", "#a94f66"] : ["#8c2f45", "#4f6a58", "#c79a4e", "#3a4f6b"])[i % (ya ? 2 : 4)] + '"/>'; });
      o += K.C(0, 0, h - 12, ya ? "#702637" : ac ? "#8c2f45" : "#fffaf0", 'stroke="' + (ya ? "#c79a4e" : ac ? "#e3b765" : "#9c7a3c") + '" stroke-width="' + (ac ? 3 : 2) + '"');
      return { s: s, svg: o, color: ya ? "#fdeed2" : ac ? "#fff8ea" : "#702637", ico: ac ? 38 : 27, dy: 0 };
    },

    // la calzada: losas de basalto que encajan y el cordón a los costados
    via: function (K, V, N) {
      var r = K.azar(312), o = V.trazo(N ? "#6f6470" : "#cdbda5", V.hw * 2 + 8) + V.trazo(N ? "#2a2228" : "#5b4f4c", V.hw * 2 + 1), s, i, j, P = 23, q = {}, col = N ? ["#6a606a", "#776c74", "#5d545f"] : ["#a3968e", "#b5a89d", "#94877f"];
      // los vértices, corridos de una hilera a la otra: cada losa tiene seis lados desparejos
      var v = function (m, b) {
        var k = m + "_" + b;
        if (!q[k]) q[k] = [m * P / 2 + (r() - 0.5) * 7, b === 0 ? 1 - V.hw : b === 3 ? V.hw - 1 : -V.hw + b * V.hw * 2 / 3 + ((m + b) % 2 ? 2.6 : -2.6) + (r() - 0.5) * 3];
        return q[k];
      };
      for (i = 0; (i + 1) * P < V.len; i++) for (j = 0; j < 3; j++) {
        var m = i * 2 + (j % 2 ? 0 : 1), e = [v(m, j), v(m + 1, j), v(m + 2, j), v(m + 2, j + 1), v(m + 1, j + 1), v(m, j + 1)], cx = 0, cy = 0, h = col[Math.floor(r() * 3)];
        e.forEach(function (g) { cx += g[0] / 6; cy += g[1] / 6; });
        o += '<path d="M' + V.linea(e.map(function (g) { return V.at(cx + (g[0] - cx) * 0.8, cy + (g[1] - cy) * 0.76); })) + 'z" fill="' + h + '" stroke="' + h + '" stroke-width="2" stroke-linejoin="round"/>';
      }
      for (s = 0; s < V.len; s += 22) for (i = -1; i < 2; i += 2) o += '<path d="M' + V.linea([V.at(s, i * (V.hw + 1)), V.at(s, i * (V.hw + 4.5)), V.at(s + 1.2, i * (V.hw + 4.5)), V.at(s + 1.2, i * (V.hw + 1))]) + 'z" fill="' + (N ? "#2a2228" : "#8f7f6c") + '"/>';
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
