/*
 * El paisaje de la época 9, la India: los ghats, las escalinatas que bajan al
 * río, con sus templos arriba y un baniano que echa raíces desde las ramas; de
 * noche, las lamparitas que se dejan ir en el agua.  El camino son los
 * escalones de piedra con guirnaldas de caléndulas; cada paso, un loto.
 * (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[9] = {
    borde: "M0 0H430V326q-27 11-54 0t-54 0-54 0-54 0-54 0-54 0-54 0-52 2z",
    desde: 0.6,
    franja: 200,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1008), i, j, o = "", luz = "#ffcf73",
        c = function (d, n) { return N ? n : d; },
        halo = function (x, y, r) { return N ? C(x, y, r * 4, luz, 'opacity=".16"') + C(x, y, r * 2.2, luz, 'opacity=".3"') : ""; };
      o += K.sky(N ? [[0, "#0f1438"], [0.55, "#232c62"], [0.8, "#584a7c"], [1, "#7a5a80"]] : [[0, "#fbeacb"], [0.42, "#fdf2de"], [0.68, "#fcd9ae"], [1, "#f7bd86"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? C(70, 219, 14, "#fdf0cd") + C(70, 219, 24, "#fdf0cd", 'opacity=".16"') : C(70, 229, 24, "#f2843c") + C(70, 229, 34, "#f9a65e", 'opacity=".3"');
      // la otra orilla
      o += p("M0 250q30-12 62-7t70-3 90 4v20H0z", c("#dba679", "#3a3a6c")) + p("M0 254q60-7 130-3t120-2v14H0z", c("#b98d6c", "#2d3060"));
      // el río
      o += R(0, 256, 430, 86, c("#86b3b3", "#1e2a5c")) + R(0, 256, 430, 16, c("#e9c59c", "#54508a"), 'opacity=".55"');
      for (i = 0; i < 14; i++) { j = 16 + rnd() * 26; o += R((70 - j / 2 + rnd() * 8 - 4).toFixed(1), 258 + i * 5, j.toFixed(1), 2.4, c("#f9b06a", "#f3e3bd"), 'rx="1.200" opacity="' + c(0.75, 0.42) + '"'); }
      for (i = 0; i < 26; i++) o += R((rnd() * 170 - 8).toFixed(0), (260 + i * 2.7).toFixed(1), (10 + rnd() * 26).toFixed(0), 1.500, c(i % 3 ? "#fdeed6" : "#5e9194", i % 3 ? "#8f93c8" : "#141d47"), 'rx=".7" opacity=".6"');
      // un templo: la base con su puerta, la torre que se curva hacia adentro, el disco y el remate
      var torre = function (x, y, w, h, f, f2, f3) {
        var a = w / 2, t = y - h, q = "M" + (x - a) + " " + y + "C" + (x - a) + " " + (y - h * 0.5) + " " + (x - a * 0.62) + " " + (y - h * 0.86) + " " + (x - a * 0.3) + " " + t + "H" + (x + a * 0.3) + "C" + (x + a * 0.62) + " " + (y - h * 0.86) + " " + (x + a) + " " + (y - h * 0.5) + " " + (x + a) + " " + y + "z", k, s = p(q, f), v, m;
        s += p("M" + (x + a * 0.42) + " " + y + "C" + (x + a * 0.42) + " " + (y - h * 0.5) + " " + (x + a * 0.3) + " " + (y - h * 0.86) + " " + (x + a * 0.14) + " " + t + "H" + (x + a * 0.3) + "C" + (x + a * 0.62) + " " + (y - h * 0.86) + " " + (x + a) + " " + (y - h * 0.5) + " " + (x + a) + " " + y + "z", f2);
        for (k = 1; k < h / 6; k++) { v = k * 6 / h; m = a * (v < 0.5 ? 1 - v * 0.3 : 0.85 - (v - 0.5) * 1.05); s += R((x - m).toFixed(1), y - k * 6, (m * 2).toFixed(1), 1.300, f2, 'opacity=".75"'); }
        s += p("M" + (x - a * 0.26) + " " + y + "C" + (x - a * 0.26) + " " + (y - h * 0.5) + " " + (x - a * 0.2) + " " + (y - h * 0.86) + " " + (x - a * 0.1) + " " + t + "h" + a * 0.2 + "C" + (x + a * 0.2) + " " + (y - h * 0.86) + " " + (x + a * 0.26) + " " + (y - h * 0.5) + " " + (x + a * 0.26) + " " + y + "z", f3);
        return s + R(x - a * 0.3, t - 3, a * 0.6, 3, f2) + '<ellipse cx="' + x + '" cy="' + (t - 5) + '" rx="' + a * 0.44 + '" ry="' + Math.max(2.6, a * 0.16) + '" fill="' + f3 + '" stroke="' + f2 + '" stroke-dasharray="1.500 1.500"/>' + C(x, t - 5 - a * 0.26, a * 0.13, c("#d99a1c", "#e5b550")) + p("M" + (x - 1) + " " + (t - 5 - a * 0.3) + "l1-" + a * 0.4 + " 1 " + a * 0.4 + "z", c("#d99a1c", "#e5b550"));
      };
      var P = c(["#e5a477", "#c57c54", "#f3c199"], ["#7c5574", "#5a3d62", "#96688a"]), Q = c(["#f3dcb8", "#d5b48a", "#fff0d6"], ["#75688f", "#544b76", "#8f82a8"]), T = c(["#c9694a", "#a14d36", "#dd8a66"], ["#6b3f5e", "#4c2d4d", "#855272"]);
      var puerta = function (x, y, w, h) { return p("M" + (x - w / 2) + " " + y + "v" + -h * 0.6 + "q0-" + h * 0.25 + " " + w * 0.5 + "-" + h * 0.4 + "q" + w * 0.5 + " " + h * 0.15 + " " + w * 0.5 + " " + h * 0.4 + "v" + h * 0.6 + "z", c("#6b3a2a", luz)); };
      // las casas y los pabellones, atrás de todo
      o += R(262, 214, 40, 40, c("#f6d3ab", "#5c4d7c")) + R(262, 211, 40, 4, c("#d9a97b", "#453a66")) + R(300, 204, 26, 50, c("#eebf9a", "#65507d")) + R(299, 201, 28, 4, c("#c98f68", "#483a66"));
      for (i = 0; i < 4; i++) o += puerta(268 + i * 9.500, 230, 5, 10) + (i < 2 ? puerta(308 + i * 11, 222, 5.500, 11) : "");
      o += torre(284, 212, 15, 18, Q[0], Q[1], Q[2]);
      // el templo grande, con sus torres menores
      o += torre(340, 214, 26, 46, T[0], T[1], T[2]) + torre(424, 212, 34, 68, Q[0], Q[1], Q[2]) + torre(382, 212, 52, 96, P[0], P[1], P[2]) + torre(361, 214, 20, 42, P[0], P[1], P[2]) + torre(403, 214, 20, 42, P[0], P[1], P[2]) + torre(382, 214, 24, 50, P[2], P[1], c("#fbdcbd", "#ad7f9c"));
      o += p("M386 108V94M386 95l20 4-20 6z", c("#c4570c", "#d9793a"), 'stroke="' + c("#8a5a2c", "#c9a27a") + '" stroke-width="1.200"');
      o += R(322, 212, 108, 42, c("#edb58a", "#6e4c6c")) + R(319, 210, 111, 4, P[1]) + R(322, 238, 108, 3, P[1]);
      for (i = 0; i < 6; i++) o += R(324 + i * 19, 214, 4, 26, P[2]) + (i < 5 || 1 ? puerta(335.500 + i * 19, 238, 11, 21) : "");
      // la escalinata
      for (i = 0; i < 12; i++) { var x = i < 3 ? 256 - i * 7 : 132 - (i - 3) * 10, y = 244 + i * 7; o += R(x, y, 430 - x, 4, c(i % 2 ? "#f6dcb6" : "#f2d3a8", i % 2 ? "#6b5b86" : "#64557f")) + R(x, y + 4, 430 - x, 3.200, c("#d1a173", "#453b68")); }
      [[300, 244], [404, 244]].forEach(function (q) { o += p("M" + (q[0] - 5) + " 244h10l8 84h-26z", c("#e6bd8c", "#574a74")) + p("M" + (q[0] + 2) + " 244h3l8 84h-6z", c("#c9986a", "#3e3560")); });
      // las plataformas sobre el agua
      o += p("M206 302h58l8 8v20h-74v-20z", c("#f3d6ac", "#66577f")) + R(198, 310, 74, 20, c("#c99a6c", "#42385f")) + p("M330 308h50l7 7v18h-64v-18z", c("#f3d6ac", "#66577f")) + R(323, 315, 64, 18, c("#c99a6c", "#42385f"));
      // el baniano, en su ruedo de piedra
      o += p("M146 268h94l5 5v9H141v-9z", c("#f8e2c0", "#72628c")) + R(141, 273, 104, 9, c("#cfa074", "#493e6b"));
      var tr = c("#7a5640", "#2c2444"), tr2 = c("#5f4131", "#211b38");
      o += p("M176 270c8-8 8-26 2-44l8-4 6 18 8-20 8 4c-6 16-6 36 4 46z", tr) + p("M192 270c0-14 0-24 4-34 0 14 2 26 6 34z", tr2);
      [[152, 1.4], [159, 2.4], [168, 1.2], [216, 1.6], [224, 2.6], [231, 1.3], [238, 1.8]].forEach(function (q, k) { o += p("M" + q[0] + " 226q" + (k % 2 ? 2 : -2) + " 20 0 " + (k % 3 ? 43 : 28), "none", 'stroke="' + tr + '" stroke-width="' + q[1] + '" stroke-linecap="round"'); });
      var ve = c(["#3e6237", "#4d7a45", "#6b9658"], ["#1b3340", "#254550", "#346060"]);
      for (i = 0; i < 46; i++) { var g = rnd() * 6.283, d = Math.sqrt(rnd()); o += '<ellipse cx="' + (194 + Math.cos(g) * d * 52).toFixed(1) + '" cy="' + (216 + Math.sin(g) * d * 13 - (i > 28 ? 6 : 0)).toFixed(1) + '" rx="' + (13 - i * 0.12).toFixed(1) + '" ry="' + (9 - i * 0.1).toFixed(1) + '" fill="' + ve[i < 16 ? 0 : i < 32 ? 1 : 2] + '"/>'; }
      o += p("M182 252q12 5 25 0M181 256q14 5 27 0", "none", 'stroke="' + c("#d0281b", "#d96a4a") + '" stroke-width="1.500"');
      // las sombrillas de caña
      [[232, 303, 1], [350, 309, 1.05], [282, 281, 0.7], [370, 282, 0.72]].forEach(function (q, k) {
        o += '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')">' + p("M1 0L-3-26", "none", 'stroke="' + tr + '" stroke-width="1.800"') + p("M-23-16Q-8-38 17-24 0-16-23-16z", c(k % 2 ? "#d99a1c" : "#c98a4a", k % 2 ? "#8f6a4a" : "#7a5a5a")) + p("M-23-16Q-8-38-4-32-8-24-10-16.500zM-4-32Q2-24 4-18.500L17-24Q6-32-4-32z", "#000", 'opacity=".12"') + "</g>";
      });
      // la gente: sentada en los escalones, o bajando al río
      var gente = function (x, y, f, de) { return de ? p("M" + (x - 3) + " " + y + "l1.200-9q1.800-2 3.600 0l1.200 9z", f) + C(x, y - 11.500, 1.900, c("#5b3626", "#3b2436")) : p("M" + (x - 5) + " " + y + "q0-3 3-3.500l.5-4q1.500-1.500 3 0l.5 4q3 .5 3 3.500z", f) + C(x, y - 9.500, 1.900, c("#5b3626", "#3b2436")); };
      o += gente(222, 303, c("#fffaf0", "#b9b0cc")) + gente(243, 303, c("#c4570c", "#a65a3c")) + gente(342, 309, c("#2d3f8f", "#5666b8")) + gente(168, 268, c("#c4570c", "#a65a3c")) + gente(214, 268, c("#fffaf0", "#b9b0cc")) + gente(316, 279, c("#a81f4e", "#93406a"), 1) + gente(324, 279, c("#d99a1c", "#a98040"), 1) + gente(150, 310, c("#4d7a45", "#4d7a6a"), 1) + gente(390, 293, c("#fffaf0", "#b9b0cc"), 1);
      // el agua que lame el último escalón, y los botes
      o += p("M0 322q40-5 80 1t90 1 90 1 90 0 80-1v20H0z", c("#6fa1a3", "#18234f")) + p("M40 324q40-3 70 1t90 1 90 1 140-1", "none", 'stroke="' + c("#fdf2de", "#7c80b8") + '" stroke-width="1.300" opacity=".7"');
      var bote = function (x, y, s, f) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + p("M-26 7q26 5 54-1l-4 4q-22 5-46 0z", "#000", 'opacity=".18"') + p("M-32-6q8 5 32 5T32-8q-4 14-14 16h-36q-9-3-14-14z", f) + p("M-32-6q8 5 32 5T32-8l-1.500 4Q20 2 0 2T-30-2z", c("#fbe3bd", "#8a78a6")) + p("M-14 0v-11q14-7 28 0V0z", c("#d8b07c", "#7a6084")) + p("M-14-11q14-7 28 0l2 1.500q-16-6-32 0z", c("#a97643", "#574266")) + "</g>"; };
      o += bote(112, 298, 0.62, c("#2d3f8f", "#26316e")) + bote(38, 312, 1, c("#8a4a2b", "#3b2745"));
      // las lámparas: en los escalones y, de noche, las que se van con el río
      if (N) {
        [[262, 250], [290, 250], [338, 250], [366, 250], [146, 272], [240, 272], [270, 292], [312, 306], [204, 309], [268, 309], [328, 314], [382, 314], [414, 285]].forEach(function (q) { o += halo(q[0], q[1], 1.900) + C(q[0], q[1], 1.800, "#fff1c4"); });
        for (i = 0; i < 15; i++) { y = 266 + rnd() * 56; x = 6 + rnd() * (y > 288 ? 62 : 104 - (y - 265) * 1.4); if (y > 292) y = 322 + rnd() * 3; if (i > 11) x = 90 + (i - 12) * 74 + rnd() * 20, y = 325; o += halo(x.toFixed(1), y.toFixed(1), 1.900) + p("M" + (x - 3.500).toFixed(1) + " " + y.toFixed(1) + "h7q-3.500 4-7 0z", "#c4703c") + C(x.toFixed(1), (y - 1.500).toFixed(1), 1.500, "#fff1c4"); }
      } else o += K.pajaro(262, 192, 0.6, "#a87b57") + K.pajaro(244, 197, 0.45, "#a87b57") + K.pajaro(128, 206, 0.55, "#a87b57");
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 94 : 68, h = s / 2, n = 12, a = st === "ya" ? ["#4a5cb0", "#7f8dd0", "#1f2c64"] : st === "ac" ? ["#e0742a", "#f7b25a", "#8f3c06"] : ["#f3c9b0", "#fdeadd", "#c98a66"], o = K.C(0, 4, h - 4, "#2a1a12", 'opacity=".2"');
      var petalo = function (r, w, f, g) { return '<path d="M0 ' + -r * 0.45 + "C" + -w + " " + -r * 0.62 + " " + -w * 0.8 + " " + -r * 0.86 + " 0 " + -r + "C" + w * 0.8 + " " + -r * 0.86 + " " + w + " " + -r * 0.62 + " 0 " + -r * 0.45 + 'z" fill="' + f + '" stroke="' + a[2] + '" stroke-width="1.200" transform="rotate(' + g + ')"/>'; };
      for (var i = 0; i < n; i++) o += petalo(h, h * 0.27, a[0], i * 30 + 15);
      for (i = 0; i < n; i++) o += petalo(h * 0.9, h * 0.25, a[1], i * 30);
      o += K.C(0, 0, h * 0.58, st === "ya" ? "#2d3f8f" : st === "ac" ? "#fff3d6" : "#fffaf0", 'stroke="' + a[2] + '" stroke-width="1.500"') + K.rueda(h * 0.5, st === "ac" ? 24 : 18, function (q, x, y) { return K.C(x.toFixed(1), y.toFixed(1), 0.9, st === "ya" ? "#d99a1c" : a[0]); });
      return { s: s, svg: o, color: st === "ya" ? "#fff" : st === "ac" ? "#7a3203" : "#8a3c06", ico: st === "ac" ? 36 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var J = V.linea, at = V.at, o = V.trazo(N ? "#332a50" : "#b98a5e", V.hw * 2 + 5), s, k, q, m;
      // los escalones: la huella clara y el canto en sombra
      for (s = 0, k = 0; s < V.len; s += 15, k++) {
        o += '<path d="M' + J([at(s, -19), at(s, 19), at(s + 11.500, 19), at(s + 11.500, -19)]) + 'z" fill="' + (N ? ["#76678f", "#6d5f88", "#7e6f97"] : ["#f8e2bf", "#f3d7ac", "#fbeacd"])[k % 3] + '"/><path d="M' + J([at(s + 11, -19), at(s + 11, 19), at(s + 15.300, 19), at(s + 15.300, -19)]) + 'z" fill="' + (N ? "#463b66" : "#cb9c6d") + '"/>';
        m = at(s + 5.500, 0);
        if (k % 4 === 2) o += '<g transform="translate(' + m[0].toFixed(1) + " " + m[1].toFixed(1) + ')">' + K.rueda(3.2, 6, function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), 1.900, N ? "#b98ab0" : "#d98a86"); }) + K.C(0, 0, 1.600, N ? "#e5b550" : "#d99a1c") + "</g>";
      }
      // las guirnaldas
      for (k = 0, s = 2; s < V.len; s += 5.800, k++) for (m = -1; m < 2; m += 2) {
        q = at(s, m * 18.500);
        o += K.C(q[0].toFixed(1), q[1].toFixed(1), 3.500, (N ? ["#c9672c", "#d99f3a"] : ["#d9620f", "#f0a81e"])[Math.floor(k / 3) % 2]) + K.C(q[0].toFixed(1), q[1].toFixed(1), 1.300, N ? "#8a431c" : "#a8480a");
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
