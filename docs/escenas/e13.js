/*
 * Época 13, Abya Yala: los Andes.  Arriba, el nevado, el lago con una balsa de
 * totora, los andenes sembrados y el maíz en primer plano; el camino es una
 * faja tejida y cada paso, una cruz escalonada.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[13] = {
    borde: "M0 0H430V326q-52-10-112 2t-122 4-108-4T0 334z",
    desde: 0.42,
    franja: 184,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1313), luz = "#ffd37a", i, o,
        c = function (d, n) { return N ? n : d; };
      o = K.sky(N ? [[0, "#14152f"], [0.45, "#26284f"], [0.7, "#4d3f6a"], [1, "#7d5470"]] : [[0, "#c3e2ea"], [0.36, "#eeeadb"], [0.62, "#fbdcba"], [1, "#f5b993"]]);
      if (N) o += K.estrellas(rnd);
      o += N ? C(228, 184, 12, "#fdf1cf") : C(120, 208, 34, "#fff3d0", 'opacity=".4"') + C(120, 208, 20, "#fff6dc");

      /* la cordillera: cada pico con su cara de sol, su cara de sombra y la nieve */
      var pico = function (x, y, w, h, a, b, s) {
        var n = h * s, k = w / h, q = p("M" + (x - w) + " " + (y + h) + "L" + (x - w * 0.42) + " " + (y + h * 0.46) + " " + (x - w * 0.3) + " " + (y + h * 0.36) + " " + x + " " + y + " " + (x + w * 0.34) + " " + (y + h * 0.3) + " " + (x + w * 0.5) + " " + (y + h * 0.52) + " " + (x + w) + " " + (y + h) + "z", a);
        q += p("M" + x + " " + y + "L" + (x + w * 0.34) + " " + (y + h * 0.3) + " " + (x + w * 0.5) + " " + (y + h * 0.52) + " " + (x + w) + " " + (y + h) + "H" + (x + w * 0.2) + "L" + (x + w * 0.02) + " " + (y + h * 0.62) + " " + (x + w * 0.14) + " " + (y + h * 0.34) + "z", b);
        q += p("M" + x + " " + y + "L" + (x - n * k * 0.84) + " " + (y + n) + "l" + n * 0.24 + " " + -n * 0.16 + " " + n * 0.12 + " " + n * 0.34 + " " + n * 0.26 + " " + -n * 0.38 + "L" + (x + n * 0.04) + " " + (y + n * 0.98) + " " + (x + w * 0.1) + " " + (y + n * 0.6) + "z", c("#fffdf8", "#c9cfe6"));
        return q + p("M" + x + " " + y + "L" + (x + w * 0.1) + " " + (y + n * 0.6) + " " + (x + n * 0.04) + " " + (y + n * 0.98) + "l" + n * 0.2 + " " + -n * 0.12 + " " + n * 0.16 + " " + n * 0.3 + "L" + (x + w * 0.34) + " " + (y + h * 0.3) + "z", c("#cfdbe8", "#8f9ac0"));
      };
      var m1 = c("#b9a9bd", "#3d3c66"), m2 = c("#a08fab", "#33325a");
      o += pico(28, 202, 62, 48, m1, m2, 0.34) + pico(184, 196, 66, 54, m1, m2, 0.36) + pico(104, 216, 52, 34, m1, m2, 0.3) + pico(262, 184, 76, 70, m1, m2, 0.36);
      o += pico(378, 108, 122, 150, c("#9c86a4", "#36335f"), c("#7f6c90", "#2a2950"), 0.4);
      o += p("M0 250V234q34-10 74-4t82-4 92 0 70-10V262H0z", c("#b98d6c", "#3b2f4c")) + p("M0 250v-6q60-9 120-3t130-2 80-7V262H0z", c("#a27a55", "#322a45"));

      /* el lago */
      o += R(0, 246, 300, 96, c("#3b8fa8", "#1f3a66")) + R(0, 246, 300, 20, c("#74b8c6", "#3a4f80"), 'opacity=".75"');
      o += N ? R(220, 248, 16, 3, luz, 'opacity=".7" rx="1.5"') + R(214, 254, 27, 2, luz, 'opacity=".5" rx="1"') : R(104, 248, 32, 3, "#fff6dc", 'opacity=".8" rx="1.5"');
      for (i = 0; i < 17; i++) o += R((70 + rnd() * 150).toFixed(0), 252 + i * 3.6, (12 + rnd() * 28).toFixed(0), 1.7, c("#fff", i < 6 ? luz : "#8fa6d8"), 'opacity="' + c(0.45, 0.3) + '" rx="1"');
      /* la balsa de totora, con quien la lleva */
      o += '<g transform="translate(170 272)">' + p("M-24 3q24 7 48 0l-3 4q-21 5-42 0z", c("#1d5b70", "#122548"), 'opacity=".5"') +
        p("M-29-10Q-22-1-10-1H12Q23-1 29-11 27 5 13 6H-12Q-26 5-29-10z", c("#dcae52", "#8d7347")) + p("M-25-3q25 9 50 0M-16-1v7M-7 0v6M3 0v6M13-1v6", "none", 'stroke="' + c("#9a6d24", "#4f4030") + '" stroke-width="1.3"') +
        p("M-3 0l1.5-13q3-3 6 0L6 0z", c("#a81f4e", "#8a3557")) + C(1.5, -17, 2.9, c("#9a6040", "#5d3f42")) + p("M-3.5-18h10q-2-5-5-5t-5 5z", c("#4a2b20", "#2a2030")) + p("M9-26L13 9", "none", 'stroke="' + c("#6b4a2c", "#3b3146") + '" stroke-width="1.5"') + p("M4-11l6 0", "none", 'stroke="' + c("#a81f4e", "#8a3557") + '" stroke-width="2.2"') + "</g>";

      /* los andenes: la siembra arriba, el muro de piedra abajo, uno tras otro */
      var siembra = c(["#8fae4e", "#d9b04a", "#6f9a45", "#b9bf5c", "#c98a4b", "#7ea64a"], ["#3c5648", "#6b5c48", "#2f4b41", "#4f5f4a", "#61474c", "#365142"]),
        muro = c("#a58c78", "#4a4159"), junta = c("#7d6656", "#342e47"),
        anden = function (x, y, f) { return p("M440 " + (y - 9) + "Q" + (x + 70) + " " + (y + 5) + " " + (x + 16) + " " + y + "Q" + (x - 2) + " " + (y - 1) + " " + (x - 9) + " " + (y + 16) + "L" + (x - 46) + " 342H440z", f); },
        casa = function (x, y, w, h, f) {
          return R(x, y - h, w, h, f) + R(x, y - h, w * 0.25, h, "#000", 'opacity=".1"') + p("M" + (x - 4) + " " + (y - h + 1) + "l5-9h" + (w - 2) + "l5 9z", c("#b4552f", "#5d3444")) + p("M" + (x + 1) + " " + (y - h - 8) + "h" + (w - 2), "none", 'stroke="' + c("#d98a58", "#7b4b54") + '" stroke-width="1.6"') +
            R(x + w * 0.2, y - 9, 5, 9, c("#5a3524", "#2b2136")) + R(x + w * 0.6, y - h + 4, 5, 5, c("#5a3524", luz));
        };
      for (i = 0; i < 10; i++) {
        var y = 184 + i * 13 + i * i * 0.35, x = 352 - i * 15.5, s, q;
        o += anden(x, y, siembra[i % 6]);
        /* los surcos sembrados */
        for (s = x + 14; s < 432; s += 7) { q = (s - x) / (440 - x); o += C(s.toFixed(1), (y + 2.6 + Math.sin(q * 3.1) * 2.6 - q * q * 8.5).toFixed(1), 1.9, c(["#5f8a36", "#b98a2a", "#4c7a35", "#8f9a3c", "#a5652f", "#5a8436"], ["#2c4339", "#54483c", "#243c35", "#3e4c3c", "#4d383f", "#2a4236"])[i % 6]); }
        o += anden(x - 1, y + 7, muro);
        for (s = x + 6 + (i % 2) * 5; s < 432; s += 11) { q = (s - x) / (440 - x); o += R(s.toFixed(1), (y + 9 + Math.sin(q * 3.1) * 2.6 - q * q * 8.5).toFixed(1), 1.2, 5, junta, 'opacity=".7"'); }
        if (i === 3) o += casa(352, 242, 24, 15, c("#e2b183", "#7a5c62")) + casa(384, 239, 30, 17, c("#f0d3a6", "#83686a"));
        if (i === 4) o += casa(322, 257, 24, 15, c("#d99f74", "#6f5360"));
      }
      /* dos que suben por el sendero */
      [[282, 292, "#226a80", "#2c5470"], [294, 289, "#a81f4e", "#7d2f52"]].forEach(function (g) {
        o += '<g transform="translate(' + g[0] + " " + g[1] + ')">' + p("M-4 0L-2.5-11q2.5-3 5 0L4 0z", c(g[2], g[3])) + R(-2.5, 0, 1.8, 4, c("#4a2b20", "#221a2c")) + R(0.7, 0, 1.8, 4, c("#4a2b20", "#221a2c")) + p("M-3.6-6l7-3", "none", 'stroke="' + c("#f0b84a", "#b08c4a") + '" stroke-width="1.6"') + C(0, -14.5, 2.5, c("#9a6040", "#5d3f42")) + p("M-4.5-15.5h9q-1.5-4-4.5-4t-4.5 4z", c("#3d2418", "#1f1828")) + "</g>";
      });

      /* la chacra de adelante */
      o += p("M0 342V306q70-10 140 0t150 4 140-8V342z", c("#8a5a3a", "#33263a"));
      for (i = 0; i < 5; i++) o += p("M0 " + (312 + i * 7) + "q70-10 140 0t150 4 140-8", "none", 'stroke="' + c(i % 2 ? "#a87148" : "#6f4529", i % 2 ? "#443249" : "#271d2f") + '" stroke-width="2.4"');
      /* el maíz */
      var hj = c(["#4c7a35", "#6b9a42", "#3d6a2e"], ["#2b4a3c", "#365a46", "#223f35"]);
      var maiz = function (x, y, h, s, z) {
        var q = "", k, d, l, yy;
        q += p("M0 0Q" + 2 * z + " " + -h / 2 + " 0 " + -h, "none", 'stroke="' + hj[2] + '" stroke-width="4" stroke-linecap="round"');
        [-34, -17, 0, 17, 34].forEach(function (a) { q += '<path d="M0 ' + (-h + 2) + "q" + a * 0.1 + " -10 " + a * 0.5 + " " + (-20 + Math.abs(a) * 0.25) + '" fill="none" stroke="' + c("#d59a35", "#8d7550") + '" stroke-width="2.2" stroke-linecap="round"/>'; });
        for (k = 0; k < 7; k++) {
          d = k % 2 ? 1 : -1; l = 34 - Math.abs(k - 2.5) * 3; yy = -h * (0.14 + k * 0.125);
          q += p("M0 " + yy + "q" + d * l * 0.35 + " " + -l * 0.75 + " " + d * l * 0.8 + " " + -l * 0.42 + "q" + d * l * 0.3 + " " + l * 0.2 + " " + d * l * 0.42 + " " + l * 0.7 + "q" + -d * l * 0.32 + " " + -l * 0.42 + " " + -d * l * 0.62 + " " + -l * 0.44 + "q" + -d * l * 0.32 + " " + l * 0.02 + " " + -d * l * 0.6 + " " + l * 0.36 + "z", hj[(k + (z > 0 ? 0 : 1)) % 3]);
        }
        [[1, 0.42, 0], [-1, 0.56, 1]].forEach(function (m) {
          q += '<g transform="translate(' + m[0] * 3 + " " + -h * m[1] + ") rotate(" + m[0] * 24 + ')">' + p("M0-25q-6 5-6 14 0 9 6 12 6-3 6-12 0-9-6-14z", (m[2] + (z > 0 ? 0 : 1)) % 2 ? c("#8c2f55", "#6a3352") : c("#f2bd3d", "#b08c45")) +
            p("M-3.5-18v14M0-22V-2M3.5-18v14M-6-12H6M-5-17H5M-6-7H6", "none", 'stroke="#fff" stroke-opacity="' + c(0.4, 0.18) + '" stroke-width=".9"') + p("M0 3q-9-4-7-16 2 8 7 9 5-1 7-9 2 12-7 16z", hj[1]) + "</g>";
        });
        return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + q + "</g>";
      };
      o += maiz(112, 326, 78, 0.8, 1) + maiz(4, 330, 124, 0.95, -1) + maiz(78, 334, 104, 0.95, -1) + maiz(38, 340, 128, 1.05, 1);
      o += maiz(414, 340, 86, 0.8, 1) + maiz(386, 344, 66, 0.72, -1);
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2 - 2, on = st === "ya", ac = st === "ac",
        cruz = function (e, f, x) {
          var a = h - e, b = h * 0.72 - e, d = h * 0.44 - e * 0.5, q = "M" + -d + " " + -a;
          [[d, -a], [d, -b], [b, -b], [b, -d], [a, -d], [a, d], [b, d], [b, b], [d, b], [d, a], [-d, a], [-d, b], [-b, b], [-b, d], [-a, d], [-a, -d], [-b, -d], [-b, -b], [-d, -b]].forEach(function (v) { q += "L" + v[0].toFixed(1) + " " + v[1].toFixed(1); });
          return '<path d="' + q + 'z" fill="' + f + '" stroke-linejoin="round" ' + (x || "") + "/>";
        },
        borde = on ? "#7a1439" : "#a81f4e", o;
      o = '<g transform="translate(0 4)" opacity=".25">' + cruz(0, "#2a0d18", 'stroke="#2a0d18" stroke-width="4"') + "</g>" +
        cruz(0, ac ? "#a81f4e" : on ? "#a81f4e" : "#fffaf0", 'stroke="' + borde + '" stroke-width="4"') +
        cruz(ac ? 6 : 4.5, "none", 'stroke="' + (on ? "#f0bb52" : ac ? "#f7ecd6" : "#db9a1e") + '" stroke-width="' + (ac ? 2.4 : 1.8) + '" stroke-dasharray="' + (ac ? "5 3" : "4 2.5") + '"');
      if (ac) o += cruz(11, "#f3b63c", 'stroke="#226a80" stroke-width="2.5"');
      return { s: s, svg: o, color: on ? "#fff" : ac ? "#3a0f1f" : "#9e1d49", ico: ac ? 38 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, hw = V.hw, o, s, k,
        c = function (d, n) { return N ? n : d; },
        hilo = function (off, w, f, x) { for (var a = [], t = 0; t <= V.len; t += 7) a.push(at(t, off)); return '<path d="M' + J(a) + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" ' + (x || "") + "/>"; },
        rombo = function (s, l, w, f) { return '<path d="M' + J([at(s - l, 0), at(s, -w), at(s + l, 0), at(s, w)]) + 'z" fill="' + f + '"/>'; };
      o = V.trazo(c("#5c1431", "#3a1226"), hw * 2 + 5) + V.trazo(c("#a81f4e", "#7d2347"), hw * 2);
      [-1, 1].forEach(function (z) {
        o += hilo(z * 16.5, 3.4, c("#f0b84a", "#b98d3f")) + hilo(z * 16.5, 3.4, c("#5c1431", "#3a1226"), 'stroke-dasharray="3 5"') + hilo(z * 12.8, 2.4, c("#226a80", "#2a6075")) + hilo(z * 10.9, 1.2, c("#f7efe3", "#c9b9ab"));
      });
      for (s = 6, k = 0; s < V.len - 4; s += 24, k++) {
        o += rombo(s, 11, 9.6, c(k % 2 ? "#f0b84a" : "#f7efe3", k % 2 ? "#b98d3f" : "#c9b9ab")) + rombo(s, 7.4, 6.3, c(k % 2 ? "#226a80" : "#4c7a35", k % 2 ? "#20505f" : "#3d5f36")) + rombo(s, 3.6, 3, c("#f7efe3", "#d8c9ba"));
        [-1, 1].forEach(function (z) { o += '<path d="M' + J([at(s + 8, z * 10), at(s + 16, z * 10), at(s + 12, z * 4.5)]) + 'z" fill="' + c("#e8788f", "#a34a68") + '"/>'; });
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
