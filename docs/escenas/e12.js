/*
 * El paisaje de la época 12, África: a la orilla del Níger, una mezquita de
 * adobe con sus vigas a la vista y, bajo un baobab, el árbol de la palabra: la
 * ronda sentada a conversar; de noche, alrededor del fuego.  El camino es una
 * tela de barro (bogolan); cada paso, una calabaza labrada.
 * (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[12] = {
    borde: "M0 0H430V324q-64 20-150 12T112 326 0 334z",
    desde: 0.62,
    franja: 204,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1235), i, j, o = "", luz = "#ffcb6b",
        c = function (d, n) { return N ? n : d; },
        ad = c("#d9925a", "#6f4a5e"), ad2 = c("#b66f3e", "#4d3450"), ad3 = c("#edb581", "#8d6272"), osc = c("#5a2f1c", "#241a33"), ve = c(["#2f6b39", "#4d8a45", "#7fae55"], ["#1b3a42", "#2a5350", "#3f6d5c"]), tr = c("#8c6a55", "#3a2c42"), tr2 = c("#6d4f3f", "#2a2036"), tr3 = c("#ab8a72", "#544058");
      o += K.sky(N ? [[0, "#101335"], [0.5, "#2a2757"], [0.76, "#6d4163"], [0.9, "#b5654f"], [1, "#b5654f"]] : [[0, "#fdf0d3"], [0.45, "#fdf4e0"], [0.7, "#fbdca8"], [1, "#f5b973"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? C(262, 206, 11, "#fdf0cd") + C(262, 206, 19, "#fdf0cd", 'opacity=".16"') : C(262, 224, 23, "#fbc02d") + C(262, 224, 35, "#fbc02d", 'opacity=".25"');
      // la meseta
      o += p("M0 262V238l28-4 8-8h40l10 8 30 2 12 8h60l14-8h46l8-10h60l12 10h102v30z", c("#efc594", "#5d3e60")) + p("M0 266v-14l60 2 20-6 80 6 60-4 70 6 140-6v20z", c("#d99b63", "#4a3150"), 'opacity=".8"');
      // el Níger
      o += R(0, 262, 430, 50, c("#5e9fb0", "#2b2f5e")) + R(0, 262, 430, 10, c("#f0c48d", "#a35f58"), 'opacity=".55"');
      for (i = 0; i < 20; i++) o += R((rnd() * 330 - 10).toFixed(0), (280 + rnd() * 20).toFixed(1), (10 + rnd() * 30).toFixed(0), 1.3, c("#fff3da", "#c98a72"), 'rx=".6" opacity=".55"');
      // la orilla de enfrente, con las casas y las palmeras
      o += p("M-4 262q60-6 130-4t130 4q-30 12-90 14-90 6-170 8z", c("#e6ad70", "#5d3f58")) + p("M-4 284q80-2 170-8 60-2 90-14 4 6-4 9-40 12-120 13-70 3-136 5z", c("#c98a50", "#432e4c"));
      var palma = function (x, y, h) {
        var q = p("M" + (x - 1.4) + " " + y + "q1.5-" + h * 0.5 + " .4-" + h + "h2q0 " + h * 0.5 + " 1 " + h + "z", tr2), a;
        for (a = 0; a < 9; a++) { var g = Math.PI * (1.06 + a * 0.11) + (a > 7 ? 0 : 0), u = Math.cos(g) * 11, v = Math.sin(g) * 9; q += p("M" + x + " " + (y - h) + "Q" + (x + u * 0.7).toFixed(1) + " " + (y - h + v * 1.2).toFixed(1) + " " + (x + u).toFixed(1) + " " + (y - h + v + 5).toFixed(1) + "Q" + (x + u * 0.6).toFixed(1) + " " + (y - h + v * 0.7).toFixed(1) + " " + x + " " + (y - h) + "z", ve[a % 2]); }
        return q + C(x, y - h, 2.2, ve[0]);
      };
      o += palma(16, 264, 46) + palma(30, 266, 34) + palma(238, 264, 38) + palma(250, 263, 28);
      [[-4, 246, 24], [18, 252, 18], [36, 244, 20], [206, 248, 20], [224, 254, 17]].forEach(function (q, k) {
        o += R(q[0], q[1], q[2], 270 - q[1] - (k > 2 ? 6 : 0), k % 2 ? ad3 : ad) + R(q[0] + q[2] * 0.75, q[1], q[2] * 0.25, 270 - q[1] - (k > 2 ? 6 : 0), ad2) + R(q[0] + 4, q[1] + 9, 5, 11 - (k > 2 ? 3 : 0), N && k % 2 ? luz : osc) + R(q[0] + 12, q[1] + 6, 2.5, 3, N ? luz : osc);
        for (j = 0; j < 4; j++) o += R(q[0] + 2 + j * q[2] / 4, q[1] + 2.5, 2.4, 1, osc);
      });
      // la mezquita: el muro con sus pilares, las tres torres, las vigas
      var torre = function (x, y, w, h, n) {
        var q = p("M" + (x - w) + " " + y + "L" + (x - w * 0.78) + " " + (y - h + 8) + "Q" + (x - w * 0.6) + " " + (y - h + 1) + " " + x + " " + (y - h - w * 0.5) + "Q" + (x + w * 0.6) + " " + (y - h + 1) + " " + (x + w * 0.78) + " " + (y - h + 8) + "L" + (x + w) + " " + y + "z", ad) + p("M" + (x + w * 0.35) + " " + y + "L" + (x + w * 0.3) + " " + (y - h + 8) + "Q" + (x + w * 0.24) + " " + (y - h) + " " + x + " " + (y - h - w * 0.5) + "Q" + (x + w * 0.6) + " " + (y - h + 1) + " " + (x + w * 0.78) + " " + (y - h + 8) + "L" + (x + w) + " " + y + "z", ad2) + p("M" + (x - w * 0.8) + " " + y + "L" + (x - w * 0.62) + " " + (y - h + 10) + "h" + w * 0.24 + "L" + (x - w * 0.5) + " " + y + "z", ad3), a, b;
        for (a = 0; a < n; a++) for (b = 0; b < 4; b++) q += R((x - w * 0.62 + b * w * 0.36).toFixed(1), y - h + 13 + a * 10, 1.3, 1.3, osc) + (b % 3 ? "" : R((b ? x + w * 0.72 : x - w * 0.72 - 3).toFixed(1), y - h + 13 + a * 10, 3.4, 1.2, osc));
        return q + (n > 3 ? '<ellipse cx="' + x + '" cy="' + (y - h - w * 0.5 - 1.5) + '" rx="1.7" ry="2.4" fill="' + c("#fff6e2", "#e6d6d0") + '"/>' : "");
      };
      o += p("M54 272l6-5h140l6 5v4H54z", ad3) + R(54, 275, 152, 3, ad2) + R(62, 234, 136, 34, ad) + R(62, 234, 136, 3, ad3);
      for (i = 0; i < 11; i++) o += torre(66 + i * 12.8, 268, 3.4, 37, 2);
      [[78, 1], [100, 0], [117.5, 1], [143, 1], [159.5, 0], [181.5, 1]].forEach(function (q) { o += p("M" + (q[0] - 2.4) + " 268v-13q2.4-5 4.8 0v13z", N && q[1] ? luz : osc); });
      o += torre(90, 268, 10, 58, 4) + torre(170, 268, 10, 58, 4) + torre(130, 268, 12, 67, 5) + p("M126 268v-12q4-7 8 0v12z", c("#4a2616", luz)) + p("M128 238q2-3 4 0v7h-4z", c("#4a2616", luz));
      if (N) for (i = 0; i < 6; i++) o += R(116 + i * 3, 280 + i * 3, 26 - i * 3, 1.3, luz, 'opacity=".5" rx=".6"');
      // las pinazas
      var pin = function (x, y, s, f) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + R(-30, 7, 62, 1.6, "#000", 'opacity=".18" rx=".8"') + p("M-40-7q14 9 40 8.5T42-9q-10 15-24 16h-36q-13-2-22-14z", f) + p("M-40-7q14 9 40 8.5T42-9l-3 4.5Q24 4 0 4.2T-37-3z", c("#f3d08a", "#a8786a")) + p("M-18 1v-9q15-7 30 0v9z", c("#e9c58c", "#7a5862")) + p("M-19-8q16-7.5 32 0v2q-16-6-32 0z", c("#a6703c", "#4c3448")) + "</g>"; };
      o += pin(214, 286, 0.6, c("#2f7a3f", "#24504a")) + pin(52, 295, 0.95, c("#23365f", "#1d2147")) + p("M88 296l-1.5-10q1.8-2 3.6 0l1.4 10z", c("#a63d17", "#8a4334")) + C(88.5, 283.5, 1.9, c("#4a2b1e", "#2b1c26")) + p("M94 276L90 304", "none", 'stroke="' + tr2 + '" stroke-width="1.1"');
      // la tierra de este lado
      o += p("M0 312q50-10 110-7t120-7 200-12v60H0z", c("#cf7f42", "#4d3047")) + p("M0 318q70-9 150-5t280-17v50H0z", c("#dd9455", "#5c394f")) + '<ellipse cx="326" cy="318" rx="104" ry="13" fill="' + c("#a65a2c", "#38233a") + '" opacity=".6"/>';
      // el baobab
      o += '<g transform="translate(380 319)">';
      var hojas = function (a, b, r, n) { var q = "", k; for (k = 0; k < n; k++) q += '<ellipse cx="' + (a + (rnd() - 0.5) * r * 2).toFixed(1) + '" cy="' + (b + (rnd() - 0.5) * r * 0.9 - (k > n * 0.6 ? 3 : 0)).toFixed(1) + '" rx="' + (r * 0.42 - k * 0.15).toFixed(1) + '" ry="' + (r * 0.27 - k * 0.1).toFixed(1) + '" fill="' + ve[k < n * 0.35 ? 0 : k < n * 0.7 ? 1 : 2] + '"/>'; return q; };
      o += hojas(-44, -186, 17, 12) + hojas(8, -204, 19, 13) + hojas(48, -192, 17, 11);
      o += '<g fill="none" stroke="' + tr + '" stroke-linecap="round">' + [["M-8-104C-14-132-34-142-52-150", 11], ["M-34-142C-46-154-48-168-46-182", 5], ["M-50-149C-62-153-70-148-80-140", 5], ["M-62-151C-70-160-74-164-82-166", 3], ["M0-106C0-136-10-158-14-186", 12], ["M-8-158C2-170 8-180 10-198", 5], ["M12-104C20-134 36-144 60-152", 11], ["M36-142C38-158 44-168 48-186", 5], ["M-14-186C-18-192-22-196-28-198", 3]].map(function (q) { return '<path d="' + q[0] + '" stroke-width="' + q[1] + '"/>'; }).join("") + "</g>";
      o += p("M-50 3C-32-3-27-16-28-42-31-72-26-94-16-116 0-110 6-110 20-116 29-94 32-72 29-42 28-16 34-3 54 3Q0 11-50 3z", tr) + p("M12-112L20-116C29-94 32-72 29-42 28-16 34-3 54 3 40 7 26 8 14 7 20-10 16-30 18-54 18-78 18-94 12-112z", tr2) +
        p("M-18-106C-26-80-24-60-23-40-22-18-26-6-36 0M-8-104C-13-76-11-50-12-30-12-14-14-4-18 3M2-104C3-78-1-54 1-32 2-16 0-4 0 5", "none", 'stroke="' + tr3 + '" stroke-width="1.6" stroke-linecap="round" opacity=".8"') + p("M-3-60q3-7 6 0t-3 13q-5-4-3-13z", tr2);
      o += hojas(-80, -148, 15, 12) + hojas(-60, -166, 14, 11) + hojas(-24, -198, 18, 14) + hojas(20, -184, 14, 9) + hojas(54, -166, 18, 13) + hojas(-10, -172, 10, 6);
      [[-70, -140, 13], [-48, -148, 17], [-24, -138, 12], [30, -140, 15]].forEach(function (q) { o += R(q[0], q[1], 0.9, q[2], tr2) + '<ellipse cx="' + (q[0] + 0.4) + '" cy="' + (q[1] + q[2] + 4) + '" rx="2.5" ry="4.6" fill="' + c("#b8a06a", "#6b5a5c") + '"/>'; });
      o += "</g>";
      // la ronda: sentados en esteras y banquitos
      var gente = function (x, y, f, k, s) {
        var h = c(["#3f2417", "#5b3522"][k % 2], "#24161f");
        return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + p("M-7.5 0q-1-4 3.5-5l1-6q3-2.5 6 0l1 6q4.5 1 3.5 5z", f) + p("M1.5-12l1.5 1 1 6q4.5 1 3.5 5h-5z", "#000", 'opacity=".14"') + C(0, -14.6, 2.7, h) + (k % 3 === 0 ? p("M-3-15q0-4 3-4t3 4z", c("#fbf3e0", "#cbb8bd")) : k % 3 === 1 ? p("M-3.3-15q-.5-4.5 3.6-4.5t3 4.5q-3-1.5-6.6 0z", c("#dea012", "#b07c34")) : "") + "</g>";
      };
      var te = c(["#23365f", "#dea012", "#2f7a3f", "#fbf3e0", "#a63d17", "#6b8fb8", "#8a2f4a"], ["#2e3a72", "#b5803a", "#2f6350", "#bda9b6", "#94472f", "#566c9c", "#7a3450"]);
      o += p("M238 317l10-7h66l8 7-10 9h-62z", c("#ecc98c", "#6d4a56")) + p("M242 317l8-5.5h62l6 5.5-8 7h-58z", "none", 'stroke="' + c("#a63d17", "#94472f") + '" stroke-width="1.2" stroke-dasharray="3 2"');
      o += gente(262, 309, te[0], 0) + gente(281, 307, te[1], 2) + gente(300, 309, te[3], 1);
      if (N) o += C(281, 314, 34, "#ff9d3c", 'opacity=".12"') + C(281, 314, 19, "#ffb347", 'opacity=".22"') + p("M272 320l18-3M272 317l18 3", "none", 'stroke="#4a2a22" stroke-width="2.2" stroke-linecap="round"') + p("M275.5 317q-2-7 3-11 0 3 2 4 1-5 1-8 6 5 5 15z", "#ff8a2b") + p("M278.5 317q-1-4 2.5-7 3 3 2.5 7z", "#ffe08a");
      else o += p("M274.5 315q6.5 7 13 0z", c("#b8742f", "#b8742f")) + '<ellipse cx="281" cy="315" rx="6.5" ry="1.7" fill="#f6e3b8"/>';
      o += gente(243, 320, te[2], 1, 1.05) + gente(320, 319, te[4], 0, 1.05) + gente(258, 326, te[6], 2, 1.1) + gente(306, 325, te[5], 1, 1.1);
      // quien tiene la palabra, de pie con su bastón
      o += p("M334 317l1.5-17q3.5-3.5 7 0l2 17q-5 2-10.5 0z", te[3]) + p("M340 299l2.5 1 2 17-4 1.2z", "#000", 'opacity=".12"') + p("M336.5 299h4.5l-2 9z", c("#dea012", "#b5803a")) + C(339, 295, 2.9, c("#3f2417", "#24161f")) + p("M335.7 294.5q0-4.5 3.3-4.5t3.3 4.5z", c("#a63d17", "#94472f")) + p("M331.5 318V297M333.5 304l4-1", "none", 'stroke="' + tr2 + '" stroke-width="1.3" stroke-linecap="round"');
      // los pastos y las vasijas
      [[8, 330], [36, 327], [70, 326], [176, 322], [200, 325], [420, 322], [130, 327]].forEach(function (q) { for (j = 0; j < 7; j++) o += p("M" + (q[0] + j * 1.6) + " " + q[1] + "q" + (j - 3) * 0.5 + "-5 " + (j - 3) * 1.7 + "-" + (8 + (j * 5) % 4), "none", 'stroke="' + c(["#b98a2f", "#8a8a3c"][j % 2], ["#6d5a55", "#4f5a55"][j % 2]) + '" stroke-width="1.1" stroke-linecap="round"'); });
      [[104, 326, 1], [118, 329, 0.75]].forEach(function (q) { o += '<g transform="translate(' + q[0] + " " + q[1] + ") scale(" + q[2] + ')"><ellipse rx="10" ry="2" fill="#000" opacity=".18"/>' + p("M-4-17H4l-1 3q8 3 6 10-2 4-5 4h-8q-3 0-5-4-2-7 6-10z", c("#a63d17", "#6d3440")) + p("M-8.5-8l2.1-2 2.1 2 2.1-2 2.2 2 2.1-2 2.1 2 2.1-2 2.1 2", "none", 'stroke="' + c("#fbe3b8", "#b99a94") + '" stroke-width="1"') + "</g>"; });
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2, n = st === "ac" ? 18 : 14, f = st === "ya" ? "#2a6b39" : st === "ac" ? "#dea012" : "#f9e6bf", b = st === "ya" ? "#1d4a28" : st === "ac" ? "#7a2c10" : "#a8713a", g = st === "ya" ? "#f0c75a" : st === "ac" ? "#fff0c8" : "#8a4a1e", a = Math.PI / n;
      var o = K.C(0, 4, h - 1, "#21160f", 'opacity=".25"') + K.C(0, 0, h - 1, b) + K.C(0, 0, h - 3, st === "ac" ? "#a63d17" : st === "ya" ? "#2f7a3f" : "#e2b673") +
        K.rueda(h - 5, n, function (t, x, y, i) { var q = h * 0.68, r = h - 5; return i % 2 ? K.C((Math.cos(t) * (q + r) / 2).toFixed(1), (Math.sin(t) * (q + r) / 2).toFixed(1), h * 0.045, g) : K.p("M" + [[q, -a], [q, a], [r, 0]].map(function (v) { return (Math.cos(t + v[1]) * v[0]).toFixed(1) + " " + (Math.sin(t + v[1]) * v[0]).toFixed(1); }).join("L") + "z", g); }) +
        K.C(0, 0, h * 0.62, f, 'stroke="' + b + '" stroke-width="2"') + K.C(0, 0, h * 0.54, "none", 'stroke="' + b + '" stroke-width="1" stroke-dasharray="1.5 2.5" opacity=".7"');
      return { s: s, svg: o, color: st === "ya" ? "#fff" : st === "ac" ? "#21160f" : "#6d3412", ico: st === "ac" ? 36 : 25, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, cl = N ? "#c9aea0" : "#f6e6c6", os = N ? "#2a1a24" : "#3a2114", o = V.trazo(N ? "#160d14" : "#21160f", V.hw * 2 + 6) + V.trazo(cl, V.hw * 2 + 2) + V.trazo(os, V.hw * 2 - 2), s, k = 0, m, u, d = "", e = "", t,
        l = function (a) { return "M" + J(a.map(function (v) { return at(s + v[0], v[1]); })); };
      // los paños: cada uno con su dibujo, y una franja entre uno y otro
      for (s = 0; s < V.len - 6; s += 34, k++) {
        d += l([[0, -18], [0, 18]]) + l([[4, -18], [4, 18]]);
        t = s; m = k % 4;
        if (m === 0) for (u = -14; u < 14; u += 7) d += l([[9, u], [15, u + 3.5], [9, u + 7]]) + l([[16, u], [22, u + 3.5], [16, u + 7]]) + l([[23, u], [29, u + 3.5], [23, u + 7]]);
        else if (m === 1) { d += l([[19, -14], [28, 0], [19, 14], [10, 0], [19, -14]]) + l([[19, -7], [23.5, 0], [19, 7], [14.5, 0], [19, -7]]); [[10, -11], [28, -11], [10, 11], [28, 11]].forEach(function (v) { u = at(s + v[0], v[1]); e += K.C(u[0].toFixed(1), u[1].toFixed(1), 1.7, cl); }); }
        else if (m === 2) for (u = -13; u < 14; u += 6.5) d += l([[9, u], [13, u - 2.5], [17, u], [21, u + 2.5], [25, u], [29, u - 2.5]]);
        else for (u = -12; u < 13; u += 12) d += l([[10, u - 4], [18, u + 4]]) + l([[18, u - 4], [10, u + 4]]) + l([[20, u - 4], [28, u + 4]]) + l([[28, u - 4], [20, u + 4]]);
        s = t;
      }
      return o + '<path d="' + d + '" fill="none" stroke="' + cl + '" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' + e;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
