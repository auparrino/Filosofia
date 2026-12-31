/*
 * El paisaje de la época 8, hoy: una avenida de Buenos Aires con los
 * jacarandás en flor, las cúpulas, los tanques de agua, las antenas y la red que
 * las une.  El camino es la vereda, de baldosas vainilla con flores caídas; cada
 * paso, un nodo de la red.  (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[8] = {
    borde: "M0 0H430V329q-52 13-118 6t-150 1T0 331z",
    desde: 0.5,
    franja: 206,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1983), i, o = "", luz = "#ffd88a",
        c = function (d, n) { return N ? n : d; },
        vent = function (d) { return N ? (rnd() > 0.45 ? (rnd() > 0.8 ? "#ffb870" : luz) : "#2a2752") : d; };
      o += K.sky(N ? [[0, "#100f2b"], [0.45, "#292458"], [0.66, "#6d3f7c"], [0.84, "#e07f63"], [1, "#f4ad6c"]] : [[0, "#dbe6fa"], [0.45, "#ebeafb"], [0.72, "#fbe9e4"], [1, "#fddcc4"]]) + (N ? K.estrellas(rnd) : "");
      if (!N) o += C(96, 226, 19, "#fff6e0") + C(96, 226, 33, "#fff6e0", 'opacity=".45"');
      // el río y la ciudad de atrás
      o += R(0, 250, 430, 60, c("#b9c9e6", "#6a4678"));
      [[0, 226, 24], [26, 236, 18], [46, 214, 13], [61, 230, 26], [120, 232, 20], [142, 216, 16], [160, 226, 30], [192, 206, 14], [208, 222, 24], [234, 200, 18], [254, 214, 26], [300, 206, 20], [322, 218, 30], [402, 178, 30]].forEach(function (b, k) {
        o += R(b[0], b[1], b[2], 100, c(k % 2 ? "#c3c6e6" : "#cfd3ee", k % 2 ? "#4f376f" : "#5a3d76")) + (k % 3 ? "" : R(b[0] + b[2] / 2, b[1] - 13, 1.2, 13, c("#a9acd4", "#4f376f")));
        for (i = 0; N && i < 6; i++) if (rnd() > 0.4) o += R((b[0] + 3 + rnd() * (b[2] - 7)).toFixed(1), (b[1] + 6 + rnd() * 50).toFixed(1), 2, 2.4, luz, 'opacity=".75"');
      });
      // un edificio: el frente, la sombra del costado, las ventanas y lo que hay en la terraza
      var edif = function (x, y, w, f, s, v, t) {
        var q = R(x, y, w, 330 - y, f) + R(x + w * 0.8, y, w * 0.2, 330 - y, s) + R(x - 1.5, y - 3, w + 3, 4, s), n = Math.floor((w * 0.8 - 4) / 9), a, b;
        for (a = 0; a < n; a++) for (b = 0; b < (310 - y) / 13 - 1; b++) q += R((x + 4 + a * 9).toFixed(1), y + 7 + b * 13, 5.5, 7.500, vent(v)) + (t === 2 ? R((x + 3 + a * 9).toFixed(1), y + 14.500 + b * 13, 7.500, 1.600, s) : "");
        return q;
      }, tanque = function (x, y) {
        return R(x, y - 7, 1.6, 7, c("#8a86a8", "#2b2750")) + R(x + 10, y - 7, 1.6, 7, c("#8a86a8", "#2b2750")) + R(x - 1.500, y - 18, 15, 12, c("#e9e4e0", "#57507f"), 'rx="2"') + R(x + 9, y - 18, 4.500, 12, c("#c9c2c8", "#443d6c"), 'rx="2"') + p("M" + (x - 2) + " " + (y - 17.500) + "q8-6 16 0z", c("#b9b2bc", "#3a345f"));
      }, antena = function (x, y, h) {
        var q = '<g stroke="' + c("#565b7a", "#1d1a3d") + '" stroke-width="1.200" fill="none">' + '<path d="M' + x + " " + y + "V" + (y - h) + "M" + (x - 3) + " " + y + "L" + x + " " + (y - h * 0.6) + "L" + (x + 3) + " " + y;
        for (var a = 0; a < 3; a++) q += "M" + (x - 5 + a) + " " + (y - h * 0.7 - a * 4) + "h" + (10 - 2 * a);
        return q + '"/></g>' + C(x, y - h, 1.9, c("#e5484d", "#ff6b6b")) + (N ? C(x, y - h, 6, "#ff6b6b", 'opacity=".3"') : "");
      };
      o += edif(8, 246, 38, c("#f3e6d8", "#4b4179"), c("#dccbbd", "#3a3263"), "#7f95b8", 2) + tanque(16, 243) +
        edif(50, 232, 32, c("#dfe3f0", "#403a72"), c("#c4cade", "#312c5c"), "#6f86ad") + antena(66, 229, 27) +
        edif(86, 256, 44, c("#f7d9cc", "#5a4076"), c("#e3bdae", "#46315f"), "#8aa0bf", 2) + tanque(108, 253) +
        edif(134, 240, 30, c("#e8e4f3", "#453e76"), c("#cdc7e0", "#353060"), "#7f95b8");
      // la medianera pintada: una red, que también es un árbol
      o += R(168, 226, 50, 104, c("#fbf3ea", "#4d4580")) + R(166.500, 223, 53, 4, c("#dccfc4", "#373164"));
      var red = [[193, 312], [193, 282], [180, 270], [206, 266], [174, 254], [189, 250], [200, 247], [212, 252], [182, 237], [204, 235]];
      o += '<path d="M193 312V282L180 270 174 254 182 237M180 270L189 250 182 237M193 282L206 266 212 252 204 235M206 266L200 247 204 235M189 250L200 247" fill="none" stroke="' + c("#0f8b8d", "#5fd0cf") + '" stroke-width="1.800"/>';
      red.forEach(function (q, k) { if (k) o += C(q[0], q[1], k > 3 ? 3.6 : 3, c(["#6d4aff", "#0f8b8d", "#f5a524"][k % 3], ["#a994ff", "#5fd0cf", "#ffc65c"][k % 3])); });
      o += antena(212, 223, 24);
      // la torre escalonada
      o += edif(236, 214, 58, c("#ece7e4", "#4a4279"), c("#d0c9cd", "#393262"), "#8296b6") + edif(243, 200, 42, c("#f3efec", "#524985"), c("#d8d1d4", "#3f386d"), "#8296b6") + edif(250, 187, 26, c("#f8f5f2", "#5a5190"), c("#dfd9db", "#453d76"), "#8296b6") + antena(262, 184, 13);
      o += edif(298, 238, 40, c("#f6cfc0", "#64437a"), c("#dfb0a0", "#4c3163"), "#7088ad", 2) + tanque(306, 235);
      // la cúpula con su faro
      o += edif(346, 184, 50, c("#efe3d3", "#574a80"), c("#d3c2b0", "#42386a"), "#7f8fae", 2) + R(342, 180, 58, 5, c("#cbb9a6", "#3b3261"));
      [345, 389].forEach(function (x) { o += R(x, 168, 9, 13, c("#efe3d3", "#574a80")) + p("M" + (x - 1) + " 168q5.500-11 11 0z", c("#7fb1ad", "#3c6a7d")) + R(x + 4, 157, 1, 6, c("#7fb1ad", "#3c6a7d")); });
      o += R(358, 158, 26, 23, c("#f5ebde", "#63558e")) + R(378, 158, 6, 23, c("#d3c2b0", "#42386a")) + [361, 367.500, 374].map(function (x) { return p("M" + x + " 178v-11a2.200 2.200 0 0 1 4.400 0v11z", vent("#7f8fae")); }).join("") +
        R(355, 155, 32, 4, c("#cbb9a6", "#3b3261")) + p("M358 155c0-17 7-25 13-25s13 8 13 25z", c("#7fb1ad", "#3c6a7d")) + p("M364 155c0-14 3-22 7-25 4 3 7 11 7 25", "none", 'stroke="' + c("#5b9490", "#2d5367") + '" stroke-width="1.300"') + p("M371 130c6 0 13 8 13 25h-6c0-14-3-22-7-25z", c("#5b9490", "#2d5367"), 'opacity=".6"') +
        R(367.500, 119, 7, 11, c("#fff8e6", "#ffeab0")) + R(366, 117, 10, 2.500, c("#cbb9a6", "#3b3261")) + p("M367 117q4-7 8 0z", c("#7fb1ad", "#3c6a7d")) + R(370.500, 105, 1, 9, c("#7fb1ad", "#3c6a7d"));
      if (N) o += p("M374 124L430 104V136z", "#ffeab0", 'opacity=".28"') + C(371, 124, 9, "#ffeab0", 'opacity=".35"');
      o += edif(402, 216, 34, c("#dfe3f0", "#403a72"), c("#c4cade", "#312c5c"), "#6f86ad") + antena(414, 213, 22);
      // la red: de antena en antena, por encima de los techos
      var hilo = [[-6, 214], [66, 202], [212, 199], [262, 171]], d = "";
      hilo.forEach(function (q, k) { if (k) { var a = hilo[k - 1]; d += "M" + a.join(" ") + "Q" + (a[0] + q[0]) / 2 + " " + (Math.max(a[1], q[1]) + 9) + " " + q.join(" "); } });
      d += "M66 202Q130 234 134 240M262 171Q340 214 414 191M212 199Q300 232 414 191M371 105Q404 150 414 191";
      o += p(d, "none", 'stroke="' + c("#6d4aff", "#b9a8ff") + '" stroke-width="1.100" stroke-dasharray="1 3.500" stroke-linecap="round" opacity="' + c(0.75, 0.95) + '"');
      [[139, 206], [237, 196.5], [339, 197.5], [306.5, 213.5], [30, 215.5], [115, 227.5], [398, 149]].forEach(function (q, k) { var f = c(k % 2 ? "#0f8b8d" : "#6d4aff", k % 2 ? "#7fe3e0" : "#c9bcff"); o += C(q[0], q[1], 2.1, f) + C(q[0], q[1], 5, f, 'opacity=".25"'); });
      // la vereda, la calle y el colectivo
      o += R(0, 306, 430, 40, c("#d9d5df", "#3a3360")) + R(0, 318, 430, 26, c("#8d8ea6", "#25214a"));
      for (i = 0; i < 9; i++) o += R(i * 52 + 6, 329, 26, 2, c("#f5f2ee", "#8d84b8"), 'rx="1"');
      o += '<g transform="translate(150 292)">' + p("M4 32h70l3 3H1z", "#000", 'opacity=".25"') + R(0, 0, 76, 29, c("#0f8b8d", "#0d6d78"), 'rx="4"') + R(0, 0, 76, 5, c("#fdfcfa", "#c9c2dd"), 'rx="3"') + R(0, 17, 76, 3, c("#f5a524", "#d18e2f"));
      for (i = 0; i < 5; i++) o += R(4 + i * 12, 6, 10, 9, c("#2a3550", luz), 'rx="1"');
      o += R(65, 6, 11, 15, c("#2a3550", "#ffe9b8"), 'rx="2"') + R(52, 6, 9, 22, c("#17616b", "#f3c878"), 'rx="1"') + C(16, 29, 5, "#17182b") + C(16, 29, 2, "#a9a9bd") + C(60, 29, 5, "#17182b") + C(60, 29, 2, "#a9a9bd") + C(75, 24, 1.8, "#fff2c4") + (N ? p("M76 23l34-3q9 7 5 14z", "#fff2c4", 'opacity=".28"') : "") + "</g>";
      // los jacarandás
      var ja = function (x, y, r) {
        var q = p("M" + (x - 3) + " " + y + "q2-" + r + " -" + r * 0.4 + "-" + r * 1.5 + "l3-1q" + r * 0.25 + " " + r * 0.4 + " " + (r * 0.4 + 1) + " " + r * 0.8 + "q2-" + r * 0.5 + " " + r * 0.5 + "-" + r + "l3 2q-" + r * 0.4 + " " + r * 0.6 + "-" + (r * 0.5 - 1) + " " + (r * 1.2 + 0) + "V" + y + "z", c("#5b4656", "#1d1836")), t = [c("#8a63c9", "#4a3584"), c("#a07ddb", "#6146a3"), c("#bd9eec", "#7c5cbf")], k, a, d2;
        for (k = 0; k < 26; k++) { a = rnd() * 6.283; d2 = Math.sqrt(rnd()); q += C((x + Math.cos(a) * d2 * r * 1.15).toFixed(1), (y - r * 1.75 + Math.sin(a) * d2 * r * 0.6 - (k > 17 ? r * 0.18 : 0)).toFixed(1), (r * (0.36 - k * 0.006)).toFixed(1), t[k < 9 ? 0 : k < 18 ? 1 : 2]); }
        for (k = 0; k < 16; k++) q += C((x + (rnd() - 0.5) * r * 2.3).toFixed(1), (y - r * 1.8 + (rnd() - 0.5) * r * 1.1).toFixed(1), 1.4, c("#d9c4f8", "#a88be0"));
        for (k = 0; k < 14; k++) q += R((x + (rnd() - 0.5) * r * 2.6).toFixed(1), (y - 2 + rnd() * 9).toFixed(1), 2.6, 1.500, t[2], 'rx=".7"');
        return q;
      }, farol = function (x) { return R(x, 276, 1.8, 38, c("#4b4e68", "#17142e")) + p("M" + (x + 1) + " 277q2-6 10-5v1.800q-7-1-8.500 4z", c("#4b4e68", "#17142e")) + (N ? C(x + 11, 274, 11, luz, 'opacity=".3"') + p("M" + (x + 7) + " 275h8l10 38h-28z", luz, 'opacity=".14"') : "") + C(x + 11, 273.500, 2.6, c("#fff8e2", "#fff0c4")); };
      return o + ja(26, 315, 27) + farol(72) + ja(108, 313, 19) + ja(262, 313, 20) + farol(300) + ja(344, 315, 24) + ja(410, 317, 31);
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2, f = st === "ya" ? "#0b7476" : st === "ac" ? "#6444eb" : "#ffffff", g = st === "ya" ? "#0f8b8d" : "#6d4aff", n = st === "ac" ? 8 : 6;
      var o = K.C(0, 3, h - 5, "#121826", 'opacity=".22"') + K.C(0, 0, h - 5, st ? "#ffffff" : "#e6e1fb") + K.C(0, 0, h - 5, "none", 'stroke="' + g + '" stroke-width="1.800"' + (st === "ya" ? "" : ' stroke-dasharray="3 3"')) +
        K.rueda(h - 5, n, function (a, x, y) { return '<path d="M' + x * 0.6 + " " + y * 0.6 + "L" + x + " " + y + '" stroke="' + g + '" stroke-width="1.800"/>'; }) +
        K.C(0, 0, h * 0.62, f, 'stroke="' + g + '" stroke-width="2"') +
        K.rueda(h - 5, n, function (a, x, y, i) { return K.C(x.toFixed(1), y.toFixed(1), st === "ac" ? 5 : 3.6, st ? (i % 2 ? "#f5a524" : g) : "#ffffff", 'stroke="' + (st ? "#ffffff" : g) + '" stroke-width="1.500"'); });
      return { s: s, svg: o, color: st ? "#fff" : "#4a2fd0", ico: st === "ac" ? 36 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var J = V.linea, at = V.at, rnd = K.azar(48), o = V.trazo(N ? "#2a264d" : "#b9b6c6", V.hw * 2 + 6) + V.trazo(N ? "#6f6a94" : "#f0ebe0", V.hw * 2), s, k, u, d = "", e = "";
      // baldosas vainilla: dos por fila, con sus acanaladuras cruzadas de a una
      for (s = 0, k = 0; s < V.len; s += 19, k++) {
        d += "M" + J([at(s, -19), at(s, 19)]);
        for (var m = 0; m < 2; m++) for (u = 1; u < 5; u++) e += "M" + ((k + m) % 2 ? J([at(s + 2, (m ? 0 : -19) + u * 3.8), at(s + 17, (m ? 0 : -19) + u * 3.8)]) : J([at(s + u * 3.8, m ? 2 : -17), at(s + u * 3.8, m ? 17 : -2)]));
      }
      for (var c0 = [], t = 0; t <= V.len; t += 6) c0.push(at(t, 0));
      o += '<path d="' + e + '" stroke="' + (N ? "#8b86b3" : "#d3cbb9") + '" stroke-width="1.500" fill="none"/><path d="' + d + "M" + J(c0) + '" stroke="' + (N ? "#3e3963" : "#aaa5ae") + '" stroke-width="1.300" fill="none"/>';
      // las flores que cayeron
      for (s = 8; s < V.len; s += 9 + rnd() * 16) {
        var q = at(s, (rnd() - 0.5) * 44), f = ["#8a63c9", "#a07ddb", "#6d4aff"][Math.floor(rnd() * 3)];
        o += '<g transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + (rnd() * 360).toFixed(0) + ')"><path d="M0 3.500C-3-1-3-4 0-4.500 3-4 3-1 0 3.500z" fill="' + f + '"/><circle cy="-3.800" r="2.300" fill="' + f + '"/></g>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
