/*
 * Época 17, el oficio: el escritorio frente a la ventana, con la lámpara, el
 * cuaderno a medio escribir y la ciudad y el campo afuera.  El camino son
 * lápices puestos uno al lado del otro y cada paso, una libreta de anillos.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[17] = {
    borde: "M0 0H430V332q-108 9-215 6T0 332z",
    desde: 0.46,
    franja: 204,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(2017), luz = "#ffd37a", i, j, o,
        c = function (d, n) { return N ? n : d; },
        lin = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" ' + (e || "")); };
      o = K.sky(N ? [[0, "#101a2b"], [0.45, "#1c3049"], [0.7, "#3a4a66"], [1, "#6a5a68"]] : [[0, "#bfe0ef"], [0.35, "#e2eeec"], [0.6, "#fbeccb"], [1, "#fbd9a6"]]);
      if (N) o += K.estrellas(rnd) + C(262, 184, 12, "#fdf1cf");
      else [[238, 192, 0.6], [60, 200, 0.45]].forEach(function (n) { o += '<g transform="translate(' + n[0] + " " + n[1] + ") scale(" + n[2] + ')" fill="#fff" opacity=".9"><ellipse cy="10" rx="46" ry="10"/><circle cx="-14" cy="3" r="13"/><circle cx="8" cy="-4" r="17"/><circle cx="27" cy="5" r="10"/></g>'; });

      /* afuera: las sierras, la ciudad y los campos hasta la ventana */
      o += p("M0 262V222q40-20 84-8t78-6 74 6 70-12 62 8V262z", c("#a9c3c4", "#2b3d58")) + p("M0 262V234q60-14 120-4t120-6 130 2V262z", c("#8fb394", "#24374a"));
      var cs = c(["#f3dfc0", "#e6b48c", "#fbf1df", "#d98f6a", "#cfdbe0"], ["#46506a", "#4b4a62", "#525a74", "#4a4058", "#3e4b66"]), ap = c("#3e5a72", "#1a2538");
      for (i = 0; i < 25; i++) {
        var x = 8 + i * 7.6 + rnd() * 4, h = 12 + rnd() * 16 + (i > 8 && i < 17 ? 9 : 0), w = 10 + rnd() * 6, y = 246;
        o += R(x.toFixed(1), (y - h).toFixed(1), w.toFixed(1), h.toFixed(1), cs[i % 5]);
        if (i % 3 === 0) o += p("M" + (x - 1).toFixed(1) + " " + (y - h).toFixed(1) + "l" + (w / 2 + 1).toFixed(1) + "-5 " + (w / 2 + 1).toFixed(1) + " 5z", c("#b9573a", "#5a3a4a"));
        for (j = 0; j < Math.floor(h / 7); j++) o += R((x + 2).toFixed(1), (y - h + 3 + j * 6).toFixed(1), 2, 2.6, N && rnd() > 0.3 ? luz : ap) + R((x + w - 4.5).toFixed(1), (y - h + 3 + j * 6).toFixed(1), 2, 2.6, N && rnd() > 0.4 ? luz : ap);
      }
      /* el campanario y el tanque de agua */
      o += R(96, 200, 12, 46, c("#f6e6c8", "#59617c")) + p("M94 201l8-15 8 15z", c("#3b7a57", "#2c5550")) + p("M99 213v-5a3 3 0 0 1 6 0v5z", N ? luz : ap) + C(102, 221, 3, c("#fff", luz)) + lin("M186 246l3-24M198 246l-3-24M187 236h10", c("#8a6a52", "#38334a"), 1.5) + R(184, 210, 16, 13, c("#b9573a", "#5a3a4a"), 'rx="2"') + p("M183 211l9-6 9 6z", c("#94432c", "#46303f"));
      o += p("M0 266V244q50-6 110 0t130-3 140 3V266z", c("#9cbf74", "#2d4a48")) + p("M214 246q70-12 166-8V266H190z", c("#e9c765", "#5a5647")) + p("M0 266V254q70-8 140 0t70 12z", c("#7da65e", "#264240")) + lin("M204 264q24-18 90-22M236 264q30-14 100-19M282 264q30-9 80-11", c("#cba244", "#474539"), 1.6) + lin("M150 266q14-14 4-22", c("#f3e3bd", "#6a6a72"), 3);
      [[222, 247, 7], [231, 249, 5], [272, 243, 5], [24, 252, 7], [38, 254, 5], [126, 252, 5]].forEach(function (a) { o += R(a[0] - 0.7, a[1] - 2, 1.4, 6, c("#6b4a33", "#1f2434")) + C(a[0], a[1] - a[2], a[2], c("#4c8a5f", "#23423f")) + C(a[0] - a[2] * 0.3, a[1] - a[2] * 1.3, a[2] * 0.5, c("#74aa7a", "#33574f")); });

      /* la ventana: el parante, el alféizar y la cortina */
      var ma = c("#fffdf6", "#5d6473"), mb = c("#d8d3c2", "#3c4352"), pa = c("#f4d9b2", "#3a3f50"), pb = c("#e6c496", "#2f3443");
      o += R(364, 0, 66, 342, pa) + R(352, 0, 12, 268, ma) + R(361, 0, 3, 268, mb) + R(352, 0, 1.5, 268, mb);
      o += R(0, 260, 364, 5, mb) + R(-4, 263, 376, 10, ma) + R(-4, 272, 376, 3.5, mb) + R(0, 275.5, 430, 30, pa) + R(0, 275.5, 372, 4, pb);
      /* los estantes con libros, a la derecha */
      var lb = c(["#1f5fa6", "#a8372f", "#e0a313", "#3b7a57", "#1b2126", "#d97a3d", "#7f97ad"], ["#2f527f", "#73353a", "#94743a", "#345a4c", "#1b2126", "#85523f", "#53637a"]);
      [[150, 34], [204, 34]].forEach(function (e, z) {
        o += R(368, e[0], 70, 4, c("#a8683c", "#55404a")) + R(368, e[0] + 4, 70, 3, pb);
        for (var q = 373 + z * 3, k = z * 3; q < 420; k++) { var an = 6 + rnd() * 4, al = 24 + rnd() * 11; o += R(q.toFixed(1), (e[0] - al).toFixed(1), an.toFixed(1), al.toFixed(1), lb[k % 7]) + R(q.toFixed(1), (e[0] - al + 4).toFixed(1), an.toFixed(1), 2, "#fff", 'opacity="' + c(0.55, 0.25) + '"'); q += an + 0.8; }
      });

      /* la planta del alféizar */
      o += p("M20 246h26l-3 18H23z", c("#c4623c", "#6c4046")) + R(18, 243, 30, 5, c("#d97a52", "#7d4d50"), 'rx="1"');
      [[-46, 25], [-24, 31], [-4, 34], [18, 31], [40, 26], [64, 20], [-68, 19]].forEach(function (h, z) { o += '<path d="M0 0C-7-10-6-' + (h[1] * 0.7).toFixed(0) + " 0-" + h[1] + " 6-" + (h[1] * 0.7).toFixed(0) + ' 7-10 0 0z" transform="translate(33 245) rotate(' + h[0] + ')" fill="' + c(["#3b7a57", "#5c9c6c", "#2f6246"], ["#2b5148", "#38655a", "#22423d"])[z % 3] + '"/>'; });

      /* el escritorio */
      o += p("M-10 342V300L12 288H418l22 12V342z", c("#b97a48", "#4d3b48")) + p("M12 288H418l6 3.4H6z", c("#d79a63", "#66505a"));
      [[298, 40, 150], [306, 190, 300], [314, 0, 120], [321, 150, 420], [329, 20, 260], [303, 330, 420]].forEach(function (v) { o += lin("M" + v[1] + " " + v[0] + "q" + (v[2] - v[1]) / 2 + "-3 " + (v[2] - v[1]) + " 0", c("#a0653a", "#3f303d"), 1.3); });
      if (N) o += '<defs><radialGradient id="e17-l"><stop offset="0" stop-color="#ffdf9c" stop-opacity=".8"/><stop offset=".55" stop-color="#ffcf7d" stop-opacity=".3"/><stop offset="1" stop-color="#ffcf7d" stop-opacity="0"/></radialGradient></defs><ellipse cx="226" cy="312" rx="190" ry="38" fill="url(#e17-l)"/>';

      /* el cuaderno abierto, con lo escrito */
      var h1 = c("#fffef8", "#f3e3c0"), h2 = c("#f1ecdd", "#dcc8a4"), ti = c("#1f5fa6", "#2f4f86");
      o += p("M126 325L148 295H288L316 325z", c("#7a4a2a", "#2e2430"), 'opacity=".35" transform="translate(3 5)"') + p("M124 325L147 294H291L318 325z", c("#a8372f", "#73353a"));
      o += p("M130 322L151 293Q190 287 219 294L221 324Q176 315 130 322z", h1) + p("M219 294Q250 287 287 293L312 322Q266 315 221 324z", h2) + p("M219 294l2 30q10-4 22-5l-10-27q-8 0-14 2z", c("#d9d2bd", "#b9a583"), 'opacity=".6"');
      for (i = 0; i < 6; i++) { var f = i / 6, x0 = 153 - f * 17, y0 = 297.5 + f * 21; o += lin("M" + x0.toFixed(1) + " " + y0.toFixed(1) + "q" + (30 + f * 5).toFixed(1) + " " + (-5 - f * 1.5).toFixed(1) + " " + ((i === 5 ? 32 : 58) + f * 13 - (i === 2 ? 14 : 0)).toFixed(1) + " " + (i === 5 ? -4 : i === 2 ? -1.5 : 0.5), ti, 1.3, 'stroke-dasharray="' + (5 + i) + " 1.7 " + (9 - i) + ' 1.7" opacity=".85"'); }
      for (i = 0; i < 3; i++) o += lin("M" + (230 + i * 1.5) + " " + (298 + i * 4) + "q22-5 " + (46 + i * 4 - (i === 2 ? 20 : 0)) + " -1", ti, 1.3, 'stroke-dasharray="7 1.7 4 1.7" opacity=".85"');
      o += lin("M246 315l9-5 10 4M255 310l12-3", c("#a8372f", "#8f3d38"), 1.3) + C(245, 315, 2, c("#a8372f", "#8f3d38")) + C(255, 310, 2, c("#a8372f", "#8f3d38")) + C(268, 306.5, 2, c("#a8372f", "#8f3d38")) + C(266, 314.5, 2, c("#a8372f", "#8f3d38"));
      /* el lápiz, apoyado sobre la hoja */
      o += '<g transform="translate(262 322) rotate(-24)">' + R(2, 2.5, 56, 3, "#1b2126", 'opacity=".18"') + p("M0 0l10-3.5v7z", "#f1d9b0") + p("M0 0l4-1.4v2.8z", "#1b2126") + R(10, -3.5, 40, 7, c("#e0a313", "#c08d2a")) + R(10, -1, 40, 2, c("#f4c44b", "#d9a748")) + R(50, -3.5, 5, 7, "#aeb6bb") + R(55, -3.5, 6, 7, c("#d9776c", "#a85a56"), 'rx="1.5"') + "</g>";

      /* la taza con los lápices */
      [[76, -13, 44, 2], [82, -4, 52, 0], [89, 5, 47, 3], [95, 14, 42, 1]].forEach(function (l) { o += '<g transform="translate(' + l[0] + " 286) rotate(" + l[1] + ')">' + R(-2.5, -l[2], 5, l[2], lb[l[3]]) + R(-0.8, -l[2], 1.6, l[2], "#fff", 'opacity=".28"') + p("M-2.5 " + -l[2] + "L0 " + (-l[2] - 9) + " 2.5 " + -l[2] + "z", c("#f1d9b0", "#a8967c")) + p("M-0.9 " + (-l[2] - 5.8) + "L0 " + (-l[2] - 9) + " 0.9 " + (-l[2] - 5.8) + "z", lb[l[3]]) + "</g>"; });
      o += '<ellipse cx="88" cy="309" rx="24" ry="4" fill="#1b2126" opacity=".18"/>' + p("M70 270H101L99 308Q86 311 72 308z", c("#fdfcf6", "#8d93a2")) + p("M70 270h9l1 39q-5 0-8-1z", c("#dfe3e0", "#6b7282")) + p("M70.5 280h30l-.5 7H71z", c("#1f5fa6", "#2f527f"));
      /* los libros y la lámpara */
      o += '<ellipse cx="374" cy="318" rx="56" ry="5" fill="#1b2126" opacity=".18"/>';
      [[326, 306, 88, 12, 0], [332, 296, 76, 10, 2], [329, 285, 80, 11, 3]].forEach(function (b) { o += R(b[0], b[1], b[2], b[3], lb[b[4]], 'rx="2"') + R(b[0], b[1] + 2, 7, b[3] - 4, c("#fbf4e2", "#c9bda2")) + R(b[0] + b[2] - 16, b[1], 2.5, b[3], "#fff", 'opacity=".45"') + R(b[0] + b[2] - 11, b[1], 1.2, b[3], "#fff", 'opacity=".45"'); });
      var me = c("#a8372f", "#8c3a36"), mz = c("#7d2822", "#5f2a2c");
      o += '<ellipse cx="370" cy="284" rx="21" ry="4" fill="' + mz + '"/>' + p("M349 283q0-7 21-7t21 7z", me) + lin("M370 277L390 226L338 206", c("#4a5259", "#8b94a4"), 3.6, 'stroke-linecap="round" stroke-linejoin="round"') + lin("M374 274L393 228", c("#7e878d", "#aab2c0"), 1.2) + C(390, 226, 4.6, me) + C(390, 226, 1.8, "#fff", 'opacity=".6"');
      if (N) o += p("M296 236L334 222L300 322H176z", "#ffdf9c", 'opacity=".16"') + C(316, 230, 34, "url(#e17-l)");
      o += '<g transform="translate(334 208) rotate(24)">' + '<ellipse cx="-10" cy="23" rx="21" ry="5.5" fill="' + c("#fff3cf", "#fff0c4") + '"/>' + p("M-31 23Q-29 2-14-5H-5Q10 2 11 23-10 14-31 23z", me) + p("M-26 17Q-23 4-13-1", "none", 'stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"') + R(-15, -11, 11, 8, mz, 'rx="2"') + "</g>";
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, on = st === "ya", ac = st === "ac", z = s / 66, w = 50 * z, h = 56 * z, x = -w / 2, y = -h / 2 + 2 * z, o, i, n = 5,
        ta = on ? "#1f5fa6" : ac ? "#a8372f" : "#1b2126";
      o = K.R(x, y + 4, w, h, "#1b2126", 'rx="' + 6 * z + '" opacity=".25"') + K.R(x, y, w, h, ta, 'rx="' + 6 * z + '"');
      if (on) o += K.R(x + 7, y + 11, w - 14, h - 17, "none", 'rx="3" stroke="#a9c9ec" stroke-width="1.5"') + K.R(x + w - 10.5, y, 2.5, h, "#e0a313");
      else {
        o += K.R(x + 2.5 * z, y + 2.5 * z, w - 5 * z, h - 5 * z, ac ? "#f8cf5e" : "#fff", 'rx="' + 4 * z + '"');
        for (i = 1; i < 7; i++) o += K.R(x + 3.5 * z, (y + (5 + i * 7) * z).toFixed(1), w - 7 * z, 1, ac ? "#e0aa28" : "#cfe0ef");
        o += K.R(x + 8 * z, y + 3 * z, 1.2, h - 6 * z, ac ? "#a8372f" : "#e9a39c");
      }
      /* los anillos */
      for (i = 0; i < n; i++) { var u = x + w * (i + 0.5) / n; o += K.C(u.toFixed(1), (y + 5.5 * z).toFixed(1), 2 * z, "#1b2126") + '<rect x="' + (u - 1.5 * z).toFixed(1) + '" y="' + (y - 4 * z).toFixed(1) + '" width="' + 3 * z + '" height="' + 9 * z + '" rx="' + 1.5 * z + '" fill="#d5dade" stroke="#5d666d" stroke-width=".9"/>'; }
      return { s: s, svg: o, color: on ? "#fff" : ac ? "#1b2126" : "#1d599c", ico: ac ? 38 : 25, dy: ac ? 6 : 4 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, hw = V.hw, o, s, k, z, g = 10.5, m, a, b,
        c = function (d, n) { return N ? n : d; }, L = V.len,
        co = c(["#e0a313", "#1f5fa6", "#e0a313", "#a8372f", "#e0a313", "#3b7a57"], ["#ab8129", "#2f5688", "#ab8129", "#7d3a37", "#ab8129", "#37614d"]),
        cl = c(["#f4c750", "#5b91cd", "#f4c750", "#cf665c", "#f4c750", "#6aa583"], ["#c89c42", "#4a74a8", "#c89c42", "#9a534e", "#c89c42", "#4f7d67"]),
        q = function (s0, s1, u0, u1, f) { return '<path d="M' + J([at(s0, u0), at(s0, u1), at(s1, u1), at(s1, u0)]) + 'z" fill="' + f + '"/>'; };
      o = V.trazo(c("#c9b48e", "#2a2c30"), hw * 2 - 4);
      /* cada lápiz, atravesado; la punta va una vez a cada lado */
      for (s = 1, k = 0; s + g < L; s += g + 1.1, k++) {
        z = k % 2 ? 1 : -1; m = s + g / 2; a = s; b = s + g;
        o += q(a, b, -z * hw, z * (hw - 9), co[k % 6]) + q(a + 3.2, b - 3.2, -z * (hw - 7), z * (hw - 9), cl[k % 6]) + q(a, b, -z * (hw + 1), -z * (hw - 4), c("#dc8278", "#9a5a56")) + q(a, b, -z * (hw - 4), -z * (hw - 7.5), c("#b9c0c4", "#7d858c"));
        o += '<path d="M' + J([at(a, z * (hw - 9)), at(m, z * (hw + 3)), at(b, z * (hw - 9))]) + 'z" fill="' + c("#f1d9b0", "#b09a78") + '"/><path d="M' + J([at(m - 1.7, z * (hw - 0.8)), at(m, z * (hw + 3)), at(m + 1.7, z * (hw - 0.8))]) + 'z" fill="' + c("#1b2126", "#14181b") + '"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
