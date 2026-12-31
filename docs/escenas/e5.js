/*
 * Época 5, la Ilustración: un jardín de parterres y, detrás de la reja, la
 * ciudad con sus techos de pizarra y sus cúpulas.  Sube un globo de aire
 * caliente y la gente mira; en la terraza, un telescopio.  El camino es de
 * mármol a cuadros entre dos setos de boj, y cada paso, un reloj de bolsillo.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[5] = {
    borde: "M0 0H430V326Q400 336 350 330T238 326 118 332 0 324z",
    desde: 0.5,
    franja: 194,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1783), luz = "#ffd37a", i, o, x, y, w, h;
      var c = function (d, n) { return N ? n : d; }, f = function (v) { return v.toFixed(1); };
      var pie = c("#f6ead6", "#8288a6"), pieS = c("#ddcbae", "#5b6284"), piz = c("#6c7f9c", "#3a4668"), pizS = c("#55678a", "#2a3454"), osc = c("#5f6f8c", "#26304e"), oro = c("#c1963f", "#d9b45e"), boj = c("#3d6b4f", "#1e3f45"), bojL = c("#5c8d66", "#2f5a5a"), bojO = c("#2d5340", "#15303a"), are = c("#f3e2c0", "#6b6f88");
      o = K.sky(N ? [[0, "#101a38"], [0.5, "#243463"], [0.72, "#4b5284"], [1, "#7a6d8e"]] : [[0, "#a9cbea"], [0.38, "#dde9f1"], [0.62, "#fdeee0"], [1, "#fbdcc6"]]) + (N ? K.estrellas(rnd) : "");
      if (N) o += '<radialGradient id="e5-luz"><stop stop-color="#ffd37a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd37a" stop-opacity="0"/></radialGradient>' + C(60, 204, 13, "#fdf1cf");
      [[64, 206, 0.62], [214, 196, 0.42], [418, 190, 0.6]].forEach(function (n, k) { if (k || !N) o += '<g transform="translate(' + n[0] + " " + n[1] + ") scale(" + n[2] + ')" fill="' + c("#fff", "#8d92b8") + '" opacity="' + c(0.95, 0.35) + '"><ellipse cy="10" rx="46" ry="10"/><circle cx="-15" cy="3" r="13"/><circle cx="6" cy="-4" r="17"/><circle cx="25" cy="5" r="11"/></g>'; });

      // la ciudad: una cúpula con columnas, un observatorio y los techos de mansarda
      o += p("M0 240Q80 226 180 232T430 228V262H0z", c("#b7c4cf", "#39466f"));
      var casa = function (x, y, w, h, k) {
        var q = R(x, y, w, h, c(["#f6ead6", "#ecd9bb", "#f9f0e2"][k % 3], ["#6d7396", "#61678b", "#777da0"][k % 3])) + p("M" + (x - 1) + " " + y + "L" + (x + 2.5) + " " + (y - 9) + "H" + (x + w - 2.5) + "L" + (x + w + 1) + " " + y + "z", k % 2 ? piz : pizS) + R(x + w * 0.2, y - 14, 3, 7, c("#c98a6c", "#5f4d64")), n = Math.floor(w / 6.5), a, b;
        for (a = 0; a < n; a++) { q += R(f(x + 2.6 + a * 6.4), y - 6.5, 2.4, 3.6, N && rnd() > 0.5 ? luz : pie); for (b = 0; b < Math.floor(h / 8); b++) q += R(f(x + 2.4 + a * 6.4), y + 3 + b * 8, 2.8, 4.6, N ? (rnd() > 0.45 ? luz : osc) : osc); }
        return q;
      };
      [[-4, 228, 28], [26, 224, 34], [62, 230, 26], [90, 226, 36], [128, 231, 27], [262, 230, 28], [388, 226, 24], [413, 230, 24]].forEach(function (b, k) { o += casa(b[0], b[1], b[2], 30, k); });
      // el observatorio, con la cúpula abierta
      o += R(158, 218, 32, 40, pie) + R(158, 218, 9, 40, pieS) + R(156, 215, 36, 4, pie) + p("M160 215C160 200 168 196 174 196S188 200 188 215z", c("#6fa08c", "#3f6f72")) + p("M172 215L176 196.5 181 198 180 215z", c("#2c3f55", luz)) + p("M175 206L186 190 189 192 179 208z", oro) + p("M169 238v-9a4 4 0 0 1 8 0v9z", N ? luz : osc) + p("M181 238v-9a3 3 0 0 1 6 0v9z", N ? luz : osc);
      // la cúpula grande
      o += p("M306 222L314 208H366L374 222z", piz) + R(300, 222, 78, 40, pie) + R(300, 222, 12, 40, pieS) + p("M317 222L340 209 363 222z", pie) + p("M322 220.5L340 211 358 220.5z", pieS) + R(298, 220.5, 82, 3.5, pie);
      for (i = 0; i < 6; i++) o += R(f(318 + i * 8.3), 224, 3.4, 34, pie) + R(f(320.4 + i * 8.3), 224, 1.4, 34, pieS) + (i < 5 ? R(f(321.8 + i * 8.3), 224, 4.4, 34, c("#a99474", N ? "#d69e58" : "")) : "");
      [305, 367].forEach(function (g) { o += p("M" + g + " 243v-9a3 3 0 0 1 6 0v9z", N ? luz : osc); });
      o += R(320, 190, 40, 20, c("#b9a688", N ? "#d69e58" : "")) + R(318, 187, 44, 4, pie) + R(317, 208, 46, 4, pie);
      for (i = 0; i < 8; i++) o += R(f(319 + i * 5.5), 191, 2.6, 17, i < 2 ? pieS : pie);
      o += p("M321 187C321 170 330 163 340 163S359 170 359 187z", piz) + p("M321 187C321 170 330 163 340 163 331 168 328 176 328 187z", pizS) + p("M334 187Q334 170 340 163 346 170 346 187M353 187Q352 171 340 163", "none", 'stroke="' + c("#93a5bf", "#566390") + '" stroke-width="1.2"') + R(336, 153, 8, 10, pie) + R(338.6, 155, 2.8, 7, N ? luz : osc) + p("M335 153.5Q340 144 345 153.5z", pizS) + C(340, 147, 1.6, oro);

      // el globo
      var az = c("#2b5ba0", "#4468ac"), az2 = c("#1f4580", "#2f4f8c");
      o += '<g transform="translate(376 104)">' + (N ? C(0, 4, 62, "url(#e5-luz)", 'opacity=".55"') : "") + p("M-31-2C-31-20-17-33 0-33S31-20 31-2C31 14 14 26 8 37H-8C-14 26-31 14-31-2z", az) + p("M-31-2C-31-20-17-33 0-33-14-30-20-16-20-1-20 14-9 26-5 37H-8C-14 26-31 14-31-2z", az2) + p("M0-33C14-30 20-16 20-1 20 14 9 26 5 37H8C14 26 31 14 31-2 31-20 17-33 0-33z", c("#3f74bd", "#5f86c6"));
      o += p("M-30.5-7Q0 3 30.5-7L31-1Q0 9-31-1z", oro) + p("M-20 18Q0 24 20 18L17.5 21.5Q0 27-17.5 21.5z", oro) + p("M-21-24Q0-16 21-24", "none", 'stroke="' + oro + '" stroke-width="2.2"');
      // el sol con cara de los primeros globos, y las guirnaldas
      o += K.rueda(1, 12, function (a, u, v) { return p("M" + f(u * 11) + " " + f(v * 11 - 12) + "L" + f(Math.cos(a + 0.25) * 6) + " " + f(Math.sin(a + 0.25) * 6 - 12) + "L" + f(Math.cos(a - 0.25) * 6) + " " + f(Math.sin(a - 0.25) * 6 - 12) + "z", oro); }) + C(0, -12, 6, c("#e6c26a", "#f0cf80"));
      for (i = 0; i < 4; i++) { x = -24 + i * 12; o += p("M" + x + " " + [6, 9, 9, 6][i] + "q6 8 12 " + [3, 0, -3, 0][i], "none", 'stroke="' + c("#a8324f", "#c4677c") + '" stroke-width="2.6"') + C(x, [6, 9, 9, 6][i], 1.8, oro); }
      o += p("M-8 37h16l2 3h-20z", oro) + p("M-9 40L-7 49M9 40L7 49M0 40V49", "none", 'stroke="' + c("#7d612b", "#b99a5c") + '" stroke-width="1"') + (N ? p("M-3 43Q0 34 3 43z", "#ffe7a8") : "") + C(-4, 47, 1.7, c("#5a3a2a", "#2a2338")) + C(4, 47, 1.7, c("#5a3a2a", "#2a2338")) + p("M-10 49H10L8 57H-8z", c("#9c2f49", "#8c4058")) + R(-10.5, 48.5, 21, 2.2, oro) + "</g>";

      // la reja y las calles de tilos recortados, en fuga hacia el centro
      o += p("M0 262Q200 252 430 262V342H0z", c("#a9c07c", "#335560"));
      o += R(-2, 256, 434, 5, pieS);
      for (i = 0; i < 44; i++) o += R(i * 10, 246, 1.1, 11, c("#33475f", "#1c2742")) + C(i * 10 + 0.5, 245.5, 1.2, oro);
      o += R(0, 248.5, 430, 1, c("#33475f", "#1c2742"));
      [-1, 1].forEach(function (d) {
        for (i = 5; i >= 0; i--) {
          var z = 1 / (1 + i * 0.34); x = 215 + d * (60 + 178 * z); y = 257 + 38 * z; h = 74 * z; w = 38 * z;
          o += R(f(x - 1.8 * z), f(y - h * 0.4), f(3.6 * z), f(h * 0.4), c("#7a5a40", "#2c2c40")) + R(f(x - w / 2), f(y - h), f(w), f(h * 0.66), d < 0 ? boj : bojL, 'rx="' + f(5 * z) + '"') + R(f(x - w / 2), f(y - h), f(w), f(h * 0.13), d < 0 ? bojL : c("#79a878", "#40706a"), 'rx="' + f(4 * z) + '"') + R(f(d < 0 ? x + w * 0.22 : x - w / 2), f(y - h * 0.9), f(w * 0.28), f(h * 0.54), d < 0 ? bojO : boj);
        }
      });

      // el paseo de arena, la fuente y los parterres
      o += p("M203 262H227L292 342H138z", are) + p("M150 270H280L300 282H130z", are);
      o += p("M136 264H190L176 272H108zM240 264H294L322 272H254z", bojL) + p("M144 265.5H184L174 270.5H122zM246 265.5H286L308 270.5H256z", c("#dfe3b8", "#54737a"));
      [-1, 1].forEach(function (d) {
        var X = function (u, v) { return f(215 + d * (30 + v * 34 + u * (72 + v * 84))) + " " + f(284 + v * 48); }, pol = function (l) { return "M" + l.map(function (q) { return X(q[0], q[1]); }).join("L") + "z"; };
        o += p(pol([[0, 0], [1, 0], [1, 1], [0, 1]]), boj) + p(pol([[0.05, 0.07], [0.95, 0.07], [0.95, 0.93], [0.05, 0.93]]), c("#e9dfae", "#5a7078")) + p(pol([[0.13, 0.17], [0.87, 0.17], [0.87, 0.83], [0.13, 0.83]]), "none", 'stroke="' + c("#a8324f", "#a85a72") + '" stroke-width="2.6" stroke-dasharray="1 3" stroke-linecap="round"');
        // el bordado de boj
        [0.5].forEach(function (u) { [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (g) { o += p("M" + X(u, 0.5) + "Q" + X(u + g[0] * 0.08, 0.5 + g[1] * 0.34) + " " + X(u + g[0] * 0.2, 0.5 + g[1] * 0.26) + "T" + X(u + g[0] * 0.3, 0.5 + g[1] * 0.1) + "T" + X(u + g[0] * 0.2, 0.5 + g[1] * 0.08), "none", 'stroke="' + boj + '" stroke-width="3" stroke-linecap="round"'); }); });
        x = +X(0.5, 0.5).split(" ")[0]; y = +X(0.5, 0.5).split(" ")[1];
        o += '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="4.5" fill="' + c("#a8324f", "#a85a72") + '"/><ellipse cx="' + x + '" cy="' + (y - 1) + '" rx="5" ry="2.2" fill="' + c("#e58aa0", "#d08fa0") + '"/>';
        // los conos de tejo en las esquinas
        [[0, 0, 0.62], [1, 0, 0.62], [0, 1, 1]].forEach(function (g) { var q = X(g[0], g[1] * 0.9).split(" "), s = g[2]; o += '<ellipse cx="' + (+q[0] + 3) + '" cy="' + q[1] + '" rx="' + f(11 * s) + '" ry="' + f(2.4 * s) + '" fill="#101a20" opacity=".2"/>' + p("M" + q[0] + " " + f(q[1] - 34 * s) + "l" + f(9 * s) + " " + f(34 * s) + "h-" + f(18 * s) + "z", boj) + p("M" + q[0] + " " + f(q[1] - 34 * s) + "l" + f(9 * s) + " " + f(34 * s) + "h-" + f(9 * s) + "z", bojL); });
      });
      // la fuente
      o += '<ellipse cx="215" cy="277" rx="36" ry="7" fill="' + pieS + '"/><ellipse cx="215" cy="275" rx="36" ry="7" fill="' + pie + '"/><ellipse cx="215" cy="275.5" rx="31" ry="5" fill="' + c("#7fb4d6", "#3f669c") + '"/>' + p("M211 276L212.5 262H217.5L219 276z", pieS) + '<ellipse cx="215" cy="262" rx="10" ry="2.6" fill="' + pie + '"/>';
      o += p("M215 260V238M215 241Q207 236 203 260M215 241Q223 236 227 260M215 244Q198 244 193 273M215 244Q232 244 237 273", "none", 'stroke="' + c("#fff", "#c3d3ee") + '" stroke-width="1.8" stroke-linecap="round" opacity=".9"');

      // la gente que mira para arriba
      var gente = function (x, y, s, a, m, b) {
        var pl = c("#d9a582", "#a98482"), q = '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><ellipse cx="2" cy="0" rx="7" ry="1.3" fill="#101a20" opacity=".25"/>';
        q += m ? p("M-7 0Q-6-6-1.5-8.5H1.5Q6-6 7 0z", a) + p("M-2.5-14H2.5L1.5-8H-1.5z", b) + C(0.4, -16.6, 2.2, pl) + p("M-2.2-16Q-3-20 .5-20.2 3-20 2.6-17.5 0-18.5-2.2-16z", c("#efe6da", "#b4b6cc")) : p("M-2.6 0V-6H-.4V0zM.6 0V-6H2.8V0z", c("#f6ead6", "#9da2bc")) + p("M-3.5-3.5L-2.8-13Q0-15 2.8-13L3.5-3.5z", a) + p("M-.7-13.5H1.7L1-7H0z", b) + C(0.4, -16.4, 2.2, pl) + p("M-4.5-17.5Q0-19.5 5-18.5L1-20.5Q-2-21-4.5-17.5z", c("#2a2f45", "#1a2138")) + (b === "s" ? "" : p("M2.5-11.5L7-17.5", "none", 'stroke="' + a + '" stroke-width="1.7" stroke-linecap="round"'));
        return q + "</g>";
      };
      o += gente(196, 292, 0.85, c("#7a1f3d", "#7f4260"), 0, pie) + gente(206, 293, 0.85, c("#c78fa6", "#94799c"), 1, c("#7a1f3d", "#7f4260")) + gente(236, 296, 0.9, c("#1f3a68", "#36508a"), 0, pie) + gente(226, 318, 1.35, c("#3d6b4f", "#3c6a6c"), 0, c("#e6c26a", "#b99a5c")) + gente(212, 320, 1.35, c("#e3b765", "#a98f6a"), 1, c("#1f3a68", "#36508a")) + gente(201, 321, 0.9, c("#7a1f3d", "#7f4260"), 0, pie);
      if (N) [[176, 296, 1], [254, 296, 1], [160, 324, 1.4], [270, 324, 1.4]].forEach(function (l) { o += C(l[0], l[1] - 22 * l[2], 18 * l[2], "url(#e5-luz)") + R(l[0] - 0.8, l[1] - 18 * l[2], 1.6, 18 * l[2], "#141c34") + R(l[0] - 2 * l[2], l[1] - 25 * l[2], 4 * l[2], 7 * l[2], luz) + p("M" + (l[0] - 3 * l[2]) + " " + (l[1] - 25 * l[2]) + "l" + 3 * l[2] + "-" + 3 * l[2] + " " + 3 * l[2] + " " + 3 * l[2] + "z", "#141c34"); });
      // el telescopio
      o += '<g transform="translate(396 318)">' + p("M0-24L-10 6M0-24L10 6M0-24V8", "none", 'stroke="' + c("#6b4630", "#2e2a40") + '" stroke-width="2.4" stroke-linecap="round"') + '<g transform="translate(0 -26) rotate(-128)">' + R(-3.5, -22, 7, 32, oro, 'rx="1"') + R(-4.5, 8, 9, 12, c("#d9b25c", "#e6c57c"), 'rx="1"') + R(-2.5, -30, 5, 9, c("#7d612b", "#96793c")) + R(-3.5, -4, 7, 1.8, c("#7d612b", "#96793c")) + "</g></g>";
      return o;
    },

    // un reloj de bolsillo: la corona, los minutos y el esmalte
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2 - 2, n = ac ? 60 : 36, cam = ac ? "#7a1f3d" : ya ? "#1f3a68" : "#ffffff", oro = "#c89c45", osc = "#6d5220";
      var o = K.C(0, 4, h + 1, "#0c1322", 'opacity=".28"') + '<circle cy="' + (-h - 5) + '" r="' + (ac ? 6.5 : 5) + '" fill="none" stroke="' + osc + '" stroke-width="4"/><circle cy="' + (-h - 5) + '" r="' + (ac ? 6.5 : 5) + '" fill="none" stroke="' + oro + '" stroke-width="2"/>' + K.R(-4, -h - 4, 8, 6, oro, 'rx="1" stroke="' + osc + '" stroke-width="1"');
      o += K.C(0, 0, h, oro, 'stroke="' + osc + '" stroke-width="1.5"') + K.C(0, 0, h - 4, ya ? "#1f3a68" : "#fffaf0", 'stroke="' + osc + '" stroke-width="1"');
      o += K.rueda(1, n, function (a, x, y, i) { var g = i % (n / 12) === 0, r0 = h - 6, r1 = r0 - (g ? (ac ? 6 : 4.5) : 2); return '<path d="M' + (x * r0).toFixed(1) + " " + (y * r0).toFixed(1) + "L" + (x * r1).toFixed(1) + " " + (y * r1).toFixed(1) + '" stroke="' + (ya ? "#e6c57c" : "#1f3a68") + '" stroke-width="' + (g ? 2 : 0.8) + '"/>'; });
      o += K.C(0, 0, h - (ac ? 14 : 12), cam, 'stroke="' + oro + '" stroke-width="' + (ac ? 2.4 : 1.4) + '"');
      return { s: s, svg: o, color: ac || ya ? "#fff" : "#701d38", ico: ac ? 36 : 25, dy: 0 };
    },

    // mármol a cuadros, puesto en rombo, y los setos recortados
    via: function (K, V, N) {
      var o = V.trazo(N ? "#14262a" : "#2d5340", V.hw * 2 + 9) + V.trazo(N ? "#565c70" : "#f7f1e6", V.hw * 2 - 3), s, j, i, L = 8.6, neg = N ? "#1c2338" : "#5f6f8f", bl = N ? "#858ca4" : "#fffdf8", hoj = N ? ["#2b5550", "#356660"] : ["#4d8059", "#64996b"];
      for (s = 0, i = 0; s < V.len - L; s += L, i++) for (j = -2; j <= 2; j++) if ((i + j) % 2 === 0) {
        var u = j * L, a = Math.max(-17, u - L), b = Math.min(17, u + L);
        o += '<path d="M' + V.linea([V.at(s, a), V.at(s + L, u), V.at(s, b), V.at(s - L, u)]) + 'z" fill="' + (j % 2 ? bl : neg) + '"/>';
      }
      for (s = 0, i = 0; s < V.len; s += 7.5, i++) for (j = -1; j < 2; j += 2) { var q = V.at(s, j * (V.hw + 1)); o += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="4" fill="' + hoj[i % 2] + '"/>'; }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
