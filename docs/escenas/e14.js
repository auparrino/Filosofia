/*
 * Época 14, la teología antigua: un monasterio bizantino sobre el mar, contra
 * un fondo de oro de ícono.  El camino es un mosaico de teselas y cada paso, un
 * medallón de esmalte de cuatro lóbulos.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[14] = {
    borde: "M0 0H430V330q-60 12-128 2t-140-4-162 4z",
    desde: 0.6,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1453), luz = "#ffd37a", i, j, o,
        c = function (d, n) { return N ? n : d; },
        lin = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" ' + (e || "")); };
      o = K.sky(N ? [[0, "#0d1534"], [0.5, "#182451"], [0.8, "#33396c"], [1, "#5a4a6c"]] : [[0, "#f3e0a6"], [0.4, "#f4dc97"], [0.7, "#eac768"], [1, "#dcae48"]]);
      if (N) o += K.estrellas(rnd);
      /* el sol, como un nimbo */
      o += N ? C(197, 204, 14, "#fdf1cf") + C(197, 204, 26, "none", 'stroke="#e6c25c" stroke-opacity=".5" stroke-width="1.2"')
        : C(197, 208, 32, "#f9e9b4") + C(197, 208, 32, "none", 'stroke="#a5402a" stroke-width="1.6"') + C(197, 208, 26, "none", 'stroke="#c0902c" stroke-width="2.4" stroke-dasharray=".1 5.45" stroke-linecap="round"') + C(197, 208, 19, "#fdf6dc");

      /* el mar, con las olas en oro */
      o += p("M0 254l18-12 20 4 22-16 24 10 18-5 26 14 30 5v12H0z", c("#b98f63", "#2c3260")) + p("M60 230l24 10 18-5 26 14 30 5H78z", c("#9c7450", "#242a54"));
      o += R(0, 252, 430, 90, c("#24487f", "#101d44")) + R(0, 252, 430, 22, c("#3f6aa3", "#1d2c5c"), 'opacity=".8"');
      for (i = 0; i < 9; i++) {
        var d = "M" + (i % 2 ? -14 : 0) + " " + (262 + i * 8);
        for (j = 0; j < 13; j++) d += "q" + (7 + i * 0.4) + " " + (-3.2 - i * 0.3) + " " + (14 + i * 0.8) + " 0";
        o += lin(d, c("#dcb653", "#c9a658"), 1.1, 'opacity="' + (c(0.75, 0.42) - i * 0.03).toFixed(2) + '" stroke-linecap="round"');
      }
      o += R(178, 254, 32, 2.4, c("#fdf0c4", luz), 'opacity=".8" rx="1"') + R(184, 259, 20, 2, c("#fdf0c4", luz), 'opacity=".6" rx="1"');
      /* la barca */
      o += '<g transform="translate(150 282)">' + p("M-24 5q24 6 50 0l-6 5h-38z", "#0c1a3c", 'opacity=".4"') + R(-1, -38, 2, 40, c("#5a3a22", "#2b2438")) + p("M-15-35Q14-30 20-7 4-3-10-6-4-20-15-35z", c("#fbf1d4", "#b9b6c8")) + lin("M-17-37L21-6", c("#5a3a22", "#2b2438"), 1.6) + lin("M-11-21Q4-19 14-15M-10-13Q-2-13 5-11", c("#24487f", "#4c5a86"), 2.4) +
        p("M-25-5Q0 5 28-6q-3 13-14 14H-13Q-23 7-25-5z", c("#8a1f1f", "#5e2636")) + lin("M-24-2Q0 7 26-3", c("#e3b94e", "#b08f48"), 1.8) + "</g>";

      /* el peñasco, en escalones, como en los íconos */
      var a1 = c("#c99d64", "#4c4466"), a2 = c("#a87848", "#3a3557"), a3 = c("#e6c48c", "#6a5f7e"), a4 = c("#7f5633", "#2a2747");
      o += p("M206 342l4-26 12-8 2-14 14-6 3-14 13-5 4-9H440V342z", a2);
      [[224, 294, 34, 40], [212, 318, 30, 26], [254, 262, 40, 34], [262, 294, 36, 48], [300, 268, 40, 32], [304, 300, 42, 42], [344, 262, 38, 36], [350, 298, 38, 44], [388, 266, 46, 34], [392, 300, 46, 42]].forEach(function (g, z) {
        var x = g[0], y = g[1], w = g[2], h = g[3];
        o += p("M" + x + " " + y + "l" + w * 0.6 + "-4 " + w * 0.36 + " 6-" + w * 0.14 + " " + h + "H" + (x + 4) + "z", a1) + p("M" + x + " " + y + "l" + w * 0.6 + "-4 " + w * 0.36 + " 6-" + w * 0.42 + " 6z", a3) + p("M" + (x + w * 0.54) + " " + (y + 8) + "l" + w * 0.42 + "-6-" + w * 0.14 + " " + h + "h-" + w * 0.22 + "z", a4, 'opacity=".5"');
        if (z % 3 === 1) o += p("M" + (x + 6) + " " + y + "q2-9 5-1 3-8 5 0 4-4 4 1z", c("#6c7a36", "#34443c"));
      });
      /* la escalera que sube */
      var esc = function (x, y, n, dx) { for (var q = "", v = 0; v < n; v++) q += R((x + v * dx).toFixed(1), y - v * 4, 17, 4.4, v % 2 ? c("#f7e8c4", "#8a8199") : c("#dcc394", "#6d6683")); return q; };
      o += esc(262, 334, 9, 3.4) + esc(290, 298, 9, -2.4);

      /* los muros: piedra clara con hiladas de ladrillo */
      var pi = c("#f5e4bd", "#77718f"), la = c("#b9583a", "#59405a"), so = c("#d9bd8b", "#5b5678"), te = c("#b04a2c", "#5c3548"), t2 = c("#8a3420", "#472a40"), vz = c("#3a2418", "#1c1a38"),
        muro = function (x, y, w, h, n) { for (var q = R(x, y, w, h, pi) + R(x, y, w * 0.24, h, so), v = 1; v <= n; v++) q += R(x, (y + v * h / (n + 1)).toFixed(1), w, 1.8, la); return q; },
        arco = function (x, y, w, h, l) { return p("M" + (x - 1.4) + " " + y + "v" + -(h - w / 2) + "a" + (w / 2 + 1.4) + " " + (w / 2 + 1.4) + " 0 0 1 " + (w + 2.8) + " 0v" + (h - w / 2) + "z", la) + p("M" + x + " " + y + "v" + -(h - w / 2) + "a" + w / 2 + " " + w / 2 + " 0 0 1 " + w + " 0v" + (h - w / 2) + "z", N && l ? luz : vz); },
        cruz = function (x, y, z) { return R(x - 0.8, y - z, 1.7, z, c("#8a6414", "#e6c25c")) + R(x - z * 0.3, y - z * 0.74, z * 0.6, 1.7, c("#8a6414", "#e6c25c")); },
        /* tambor con ventanas y cúpula de tejas */
        cupula = function (x, y, r, h, n) {
          var q = R(x - r, y - h, 2 * r, h, pi) + R(x - r, y - h, r * 0.5, h, so), v, b = r + 3;
          for (v = 0; v < n; v++) q += arco(x - r + (v + 0.5) * 2 * r / n - r * 0.17, y - 2, r * 0.34, h * 0.74, 1);
          q += p("M" + (x - b) + " " + (y - h + 1) + "C" + (x - b) + " " + (y - h - r * 0.75) + " " + (x - r * 0.5) + " " + (y - h - r) + " " + x + " " + (y - h - r * 1.04) + "S" + (x + b) + " " + (y - h - r * 0.75) + " " + (x + b) + " " + (y - h + 1) + "z", te);
          for (v = -3; v < 4; v++) q += lin("M" + x + " " + (y - h - r * 1.02) + "Q" + (x + v * r * 0.27) + " " + (y - h - r * 0.8) + " " + (x + v * r * 0.31) + " " + (y - h), t2, 1, 'opacity=".75"');
          q += lin("M" + (x - r * 0.72) + " " + (y - h - r * 0.3) + "q" + r * 0.12 + " " + -r * 0.34 + " " + r * 0.4 + " " + -r * 0.5, c("#ec9a72", "#8d5a68"), 2, 'stroke-linecap="round"');
          return q + R(x - b - 1, y - h, 2 * b + 2, 2.6, c("#fff3d2", "#928ba8")) + C(x, y - h - r * 1.06, 2, c("#c9962a", "#e6c25c")) + cruz(x, y - h - r * 1.06, r * 0.32 + 5);
        },
        cipres = function (x, y, h) { return R(x - 1, y - 6, 2, 8, c("#5a3a22", "#2b2438")) + p("M" + x + " " + (y - h) + "C" + (x + h * 0.17) + " " + (y - h * 0.45) + " " + (x + h * 0.15) + " " + (y - 5) + " " + x + " " + (y - 3) + "S" + (x - h * 0.17) + " " + (y - h * 0.45) + " " + x + " " + (y - h) + "z", c("#47582a", "#26383c")) + p("M" + x + " " + (y - h) + "C" + (x + h * 0.17) + " " + (y - h * 0.45) + " " + (x + h * 0.15) + " " + (y - 5) + " " + x + " " + (y - 3) + "Q" + (x + h * 0.07) + " " + (y - h * 0.4) + " " + x + " " + (y - h) + "z", c("#32411d", "#1b2b31")); };
      o += cipres(332, 262, 66) + cipres(426, 262, 84);
      /* las celdas, con su balcón de madera sobre el mar */
      o += muro(252, 224, 52, 40, 2) + p("M247 225l8-11h44l9 11z", te) + lin("M255 219.5h47", t2, 1);
      o += R(246, 235, 38, 12, c("#8f5a34", "#40304a")) + R(244, 246, 42, 2.4, c("#5e3a20", "#2b2138")) + p("M244 234l3-4h36l3 4z", t2) + lin("M250 248l6 9M263 248l5 9M277 248l4 9", c("#5e3a20", "#2b2138"), 1.8);
      for (i = 0; i < 4; i++) o += R(249 + i * 9, 237, 5.4, 7, N ? (i % 3 ? luz : vz) : "#f3d9a4");
      o += arco(291, 240, 5, 9, 1) + arco(291, 258, 5, 9, 0) + arco(258, 263, 5, 9, 1) + arco(271, 263, 5, 9, 0);
      /* la iglesia */
      o += muro(306, 212, 116, 52, 3);
      o += cupula(322, 214, 11, 14, 3) + cupula(408, 214, 11, 14, 3);
      o += R(339, 180, 52, 24, pi) + R(339, 180, 13, 24, so) + R(337, 180, 56, 2.6, te);
      o += p("M332 216v-20l33-16 33 16v20z", pi) + p("M332 216v-20l9-4.4v24.4z", so) + p("M327 198l38-19 38 19-2 4-36-18-36 18z", te) + cupula(365, 182, 23, 25, 5);
      o += R(303, 211, 122, 3.4, te) + R(303, 214, 122, 1.2, t2);
      o += arco(354, 211, 6, 13, 1) + arco(362, 211, 6, 16, 1) + arco(370, 211, 6, 13, 1);
      /* los ábsides */
      [[322, 13], [408, 13], [365, 19]].forEach(function (b) {
        var x = b[0], w = b[1];
        o += p("M" + (x - w) + " 264V230h" + 2 * w + "V264z", c("#fbeecb", "#847e9b")) + R(x - w, 230, w * 0.55, 34, so) + R(x - w, 240, 2 * w, 1.6, la) + R(x - w, 254, 2 * w, 1.6, la) + p("M" + (x - w - 2.5) + " 231q" + (w * 0.5) + "-" + (w * 0.72) + " " + (w + 2.5) + "-" + (w * 0.8) + "t" + (w + 2.5) + " " + (w * 0.8) + "z", te);
        if (w > 15) o += arco(353, 254, 5, 14, 1) + arco(362, 254, 6, 17, 1) + arco(372, 254, 5, 14, 1);
        else o += arco(x - 3, 253, 6, 13, 1);
      });
      o += R(240, 262, 200, 4, c("#ecd3a0", "#6a6382"));
      o += cipres(246, 264, 42) + cipres(312, 270, 32);

      /* el olivo de adelante */
      o += p("M0 342V312q36-14 78-6t62 22l10 14z", c("#a87848", "#332f50")) + p("M0 342V318q40-12 74-4t52 20l6 8z", c("#c99d64", "#423c5c"));
      o += p("M34 330q10-20 4-38-10-10-18-18l4-3q8 6 16 12 2-12 0-22l5-1q3 12 3 24 10-10 20-14l2 4q-14 10-18 22 0 18 10 34z", c("#6e4c30", "#2c2540")) + lin("M42 326q6-18 2-34", c("#93704a", "#443a56"), 2);
      var hojas = c(["#6d7b3f", "#8a9858", "#a9b47c", "#55652f"], ["#33463f", "#41564a", "#546a5a", "#293a38"]);
      [[8, 268, 20], [30, 256, 21], [54, 258, 20], [70, 272, 15], [-2, 284, 14], [40, 272, 17]].forEach(function (b, z) { o += C(b[0], b[1], b[2], hojas[z % 2 ? 0 : 3], 'opacity=".92"'); });
      for (i = 0; i < 74; i++) { var t = rnd() * 6.283, u = Math.sqrt(rnd()); o += '<ellipse rx="5" ry="1.7" transform="translate(' + (34 + Math.cos(t) * 50 * u).toFixed(0) + " " + (266 + Math.sin(t) * 25 * u).toFixed(0) + ") rotate(" + (rnd() * 180 | 0) + ')" fill="' + hojas[i % 3] + '"/>'; }
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2 - 1, on = st === "ya", ac = st === "ac",
        lob = function (e, f, x) {
          var d = h * 0.45, r = h * 0.55 - e, q = d * 0.98, m;
          m = "M" + -r + " " + -q + "A" + r + " " + r + " 0 1 1 " + r + " " + -q + "L" + q + " " + -r + "A" + r + " " + r + " 0 1 1 " + q + " " + r + "L" + r + " " + q + "A" + r + " " + r + " 0 1 1 " + -r + " " + q + "L" + -q + " " + r + "A" + r + " " + r + " 0 1 1 " + -q + " " + -r + "z";
          return '<path d="' + m + '" fill="' + f + '" stroke-linejoin="round" ' + (x || "") + "/>";
        }, o;
      o = '<g transform="translate(0 4)" opacity=".28">' + lob(0, "#2b1a05") + "</g>" + lob(0, "#c0922a", 'stroke="#7f5c0f" stroke-width="1.5"') + lob(2.5, "#eccb6a") +
        lob(ac ? 6.5 : 5, on ? "#1f3b78" : ac ? "#8a1f1f" : "#fffaea", 'stroke="#7f5c0f" stroke-width="1.2"');
      o += K.rueda(h * 0.71, 4, function (a, x, y) { return K.C(x.toFixed(1), y.toFixed(1), ac ? 4 : 2.6, on ? "#e6c25c" : ac ? "#1f3b78" : "#8a1f1f", ac ? 'stroke="#eccb6a" stroke-width="1.8"' : ""); });
      if (ac) o += K.C(0, 0, 25, "#f3d682", 'stroke="#7f5c0f" stroke-width="1.2"') + K.C(0, 0, 22.5, "none", 'stroke="#a77c17" stroke-width="1.8" stroke-dasharray=".1 4.42" stroke-linecap="round"');
      return { s: s, svg: o, color: on ? "#fff" : ac ? "#3a1408" : "#7a1a1a", ico: ac ? 32 : 24, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, o, r, z, w = 2 * hw / 7,
        c = function (d, n) { return N ? n : d; }, L = [],
        oro = c(["#e2b849", "#f1d27c", "#cf9f33"], ["#b08c3c", "#c7a556", "#957430"]), azul = c(["#1f3b78", "#3f62a6", "#2b4d90"], ["#2a427c", "#41599a", "#22366a"]), rojo = c(["#8a1f1f", "#b04a35", "#8a1f1f"], ["#712a30", "#8a4038", "#712a30"]);
      /* las teselas: siete hiladas, cada una con tres tonos a trazos */
      for (r = 0; r < 7; r++) {
        for (var a = [], t = 0; t <= V.len; t += 8) a.push(at(t, -hw + w * (r + 0.5)));
        L.push("M" + V.linea(a));
      }
      o = V.trazo(c("#7f5c0f", "#4a3a1c"), hw * 2 + 6) + V.trazo(c("#f6edd4", "#3a3222"), hw * 2 + 2);
      for (r = 0; r < 7; r++) {
        var f = r === 0 || r === 6 ? azul : r === 1 || r === 5 ? [c("#fffaea", "#b9ae94"), c("#fffaea", "#b9ae94"), rojo[0]] : oro;
        for (z = 0; z < 3; z++) o += '<path d="' + L[r] + '" fill="none" stroke="' + f[z] + '" stroke-width="' + (w - 1).toFixed(1) + '" stroke-dasharray="4.7 13.3" stroke-dashoffset="' + (-z * 6 - (r % 2) * 3 - r * 0.7).toFixed(1) + '"/>';
      }
      /* y una cruz de teselas cada tanto */
      for (t = 14; t < V.len - 6; t += 36) {
        [[0, 0, 1], [6, 0, 0], [-6, 0, 0], [0, w, 0], [0, -w, 0]].forEach(function (q) {
          o += '<path d="M' + V.linea([at(t + q[0] - 2.5, q[1] - 2.2), at(t + q[0] + 2.5, q[1] - 2.2), at(t + q[0] + 2.5, q[1] + 2.2), at(t + q[0] - 2.5, q[1] + 2.2)]) + 'z" fill="' + (q[2] ? rojo[1] : azul[0]) + '"/>';
        });
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
