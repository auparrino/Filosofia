/*
 * Época 16, Occidente, lo que faltaba: un café de esquina con sus mesas en la
 * vereda, los libros arriba de la mesa y la ciudad detrás.  El camino es el
 * damero del piso y cada paso, un pocillo visto desde arriba.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[16] = {
    borde: "M0 0H430V326q-40 12-104 10t-124-6-112 4T0 330z",
    desde: 0.5,
    franja: 200,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1689), luz = "#ffd37a", i, o,
        c = function (d, n) { return N ? n : d; },
        lin = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" ' + (e || "")); };
      o = K.sky(N ? [[0, "#141a2e"], [0.5, "#24304c"], [0.8, "#4a4660"], [1, "#7a5a5a"]] : [[0, "#cfe0e6"], [0.4, "#ede8da"], [0.7, "#f8dfbd"], [1, "#f1c795"]]);
      if (N) o += K.estrellas(rnd) + C(196, 192, 11, "#fdf1cf");

      /* la ciudad: primero las siluetas, después las casas con mansarda */
      var l1 = c("#c9bfb8", "#2d3450"), l2 = c("#b3a59c", "#262c47");
      o += p("M0 290V214h14v-8h20v10h16v-14h4l4-22 4 22h4v18h20v-10q14-18 28 0v10h22v-8h26v12h18v-18h22v18h30v-10h26v14h60V290z", l1) + R(103.2, 184, 1.6, 12, l1) + p("M0 290V228h20v-6h26v10h24v-8h30v12h34v-10h28v8h32v-12h30v14h90V290z", l2);
      if (N) for (i = 0; i < 26; i++) o += R((rnd() * 240).toFixed(0), (234 + rnd() * 20).toFixed(0), 2, 2.6, luz, 'opacity=".6"');
      var pa = c(["#f1e3c8", "#e7cfa9", "#f6ecd9", "#dfbf9a"], ["#4d4a5e", "#47425a", "#56526a", "#443c54"]), tj = c("#6f7f88", "#2a3148"), vz = c("#4a5a66", "#1e2338");
      var casona = function (x, y, w, f) {
        var q = R(x, y, w, 292 - y, f) + p("M" + (x - 1) + " " + y + "l4-14h" + (w - 6) + "l4 14z", tj) + R(x - 2, y - 1, w + 4, 2.4, c("#fff8ea", "#6b667e")), a, b, n = Math.floor(w / 13);
        q += R(x + w * 0.7, y - 22, 5, 10, c("#b5694a", "#443044"));
        for (a = 0; a < n; a++) {
          var wx = x + (a + 0.5) * w / n - 3;
          q += p("M" + wx + " " + (y - 3) + "v-6a3 3 0 0 1 6 0v6z", N && rnd() > 0.6 ? luz : c("#e9eef0", "#1e2338"));
          for (b = 0; b < 3; b++) q += R(wx.toFixed(1), y + 6 + b * 15, 6, 9, N && rnd() > 0.5 ? luz : vz) + R((wx - 1).toFixed(1), y + 15 + b * 15, 8, 1.2, c("#fff8ea", "#6b667e"));
        }
        return q;
      };
      o += casona(-8, 232, 42, pa[1]) + casona(34, 240, 38, pa[0]) + casona(72, 234, 44, pa[3]) + casona(116, 244, 34, pa[2]) + casona(204, 242, 44, pa[1]);
      /* la calle que se va, con sus plátanos */
      o += p("M150 292L166 262H184L206 292z", c("#c8bcae", "#3a3850")) + p("M150 262h54v-8q-26-10-54 0z", c("#d9cdbd", "#353650"));
      var arbol = function (x, y, z) { return '<g transform="translate(' + x + " " + y + ") scale(" + z + ')">' + R(-1.8, -26, 3.6, 27, c("#7a5a42", "#2a2438")) + C(-8, -32, 11, c("#5d7c55", "#2b4242")) + C(8, -31, 12, c("#4e6e4a", "#263a3c")) + C(0, -42, 13, c("#6d8c60", "#34504a")) + C(-4, -45, 6, c("#88a474", "#40605a"), 'opacity=".7"') + "</g>"; };
      o += arbol(160, 278, 0.6) + arbol(194, 278, 0.62) + arbol(144, 292, 0.95) + arbol(216, 292, 1);

      /* la vereda */
      o += R(0, 290, 430, 52, c("#ddd0bd", "#46415a")) + R(0, 290, 430, 3, c("#b7a893", "#2e2b44")) + p("M150 293H206L212 290H146z", c("#b7a893", "#2e2b44"));
      for (i = 0; i < 4; i++) o += R(0, 299 + i * 6 + i * i * 1.8, 430, 1, c("#c6b7a1", "#393450"));
      for (i = -9; i < 10; i++) o += lin("M" + (215 + i * 26) + " 293L" + (215 + i * 48) + " 342", c("#c6b7a1", "#393450"), 1);

      /* la esquina: tres paños en perspectiva, cada uno [x0, x1, arriba0, arriba1, abajo0, abajo1] */
      var A = [244, 340, 186, 160, 295, 303], B = [340, 386, 160, 160, 303, 303], D = [386, 440, 160, 177, 303, 297],
        pt = function (f, u, v) { return [f[0] + (f[1] - f[0]) * u, (f[2] + (f[3] - f[2]) * u) * (1 - v) + (f[4] + (f[5] - f[4]) * u) * v]; },
        cu = function (f, u0, v0, u1, v1, col, e) { return p("M" + [pt(f, u0, v0), pt(f, u1, v0), pt(f, u1, v1), pt(f, u0, v1)].map(function (z) { return z[0].toFixed(1) + " " + z[1].toFixed(1); }).join("L") + "z", col, e); },
        w1 = c("#f0dcb8", "#6d6072"), w2 = c("#f8ebd0", "#7f7082"), w3 = c("#dcc096", "#574c62"), mo = c("#fffaf0", "#968799"), md = c("#6b3a1c", "#40283a");
      if (N) o += '<defs><radialGradient id="e16-l"><stop offset="0" stop-color="#ffcf7d" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7d" stop-opacity="0"/></radialGradient></defs><ellipse cx="318" cy="306" rx="170" ry="52" fill="url(#e16-l)"/>';
      [[A, w1, 4], [B, w2, 2], [D, w3, 2]].forEach(function (g, z) {
        var f = g[0], n = g[2], u, r;
        o += cu(f, 0, 0, 1, 1, g[1]);
        for (r = 0; r < 2; r++) for (i = 0; i < n; i++) {
          u = (i + 0.5) / n; var a = 0.2 / n, v = 0.09 + r * 0.225;
          o += cu(f, u - a * 1.35, v - 0.015, u + a * 1.35, v + 0.15, mo) + cu(f, u - a, v, u + a, v + 0.14, N && rnd() > 0.35 ? luz : vz) + cu(f, u - a * 0.1, v, u + a * 0.1, v + 0.14, mo);
          o += cu(f, u - a * 1.8, v + 0.095, u + a * 1.8, v + 0.145, c("#3a2a1f", "#1d1730"), 'opacity=".8"') + cu(f, u - a * 1.9, v + 0.145, u + a * 1.9, v + 0.16, mo);
        }
        o += cu(f, 0, 0.5, 1, 0.53, mo) + cu(f, 0, -0.035, 1, 0.015, mo);
        /* la planta baja, de madera y vidrio */
        o += cu(f, 0, 0.55, 1, 1, md) + cu(f, 0.02, 0.555, 0.98, 0.625, c("#4e2812", "#2c1a2a"));
        if (z !== 1) for (i = 0; i < n; i++) o += cu(f, (i + 0.1) / n, 0.65, (i + 0.9) / n, 0.9, c("#f3d9a0", "#ffd992")) + cu(f, (i + 0.1) / n, 0.65, (i + 0.9) / n, 0.7, c("#cfa964", "#e8b765")) + cu(f, (i + 0.48) / n, 0.65, (i + 0.52) / n, 0.9, md);
      });
      /* la puerta, el cartel y la cúpula de la esquina */
      o += R(349, 245, 28, 58, c("#3f2010", "#26172a")) + R(351.5, 248, 11, 40, c("#f3d9a0", "#ffd992")) + R(363.5, 248, 11, 40, c("#f3d9a0", "#ffd992")) + C(361, 274, 1.2, "#e8b765") + C(365, 274, 1.2, "#e8b765") + R(345, 300, 36, 5, mo);
      o += '<text x="363" y="241" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" font-weight="700" letter-spacing="2" fill="' + c("#f6dfae", "#ffd992") + '">CAFÉ</text>';
      o += p("M244 182L340 156V148L256 172z", tj) + p("M386 156L440 173V163L386 146z", c("#5c6b75", "#232940")) + p("M340 156h46v-14h-46z", w2) + R(337, 153, 52, 4, mo) + R(338, 139, 50, 4, mo);
      for (i = 0; i < 3; i++) o += p("M" + (346 + i * 13) + " 153v-6a4 4 0 0 1 8 0v6z", N ? luz : vz);
      o += p("M340 139C340 118 352 108 363 106 374 108 386 118 386 139z", tj) + p("M363 106C374 108 386 118 386 139H372Q374 118 363 106z", c("#5c6b75", "#232940")) + lin("M348 138Q349 118 361 108", c("#a9b8be", "#4c5878"), 1.8, 'stroke-linecap="round"') + R(359, 97, 8, 10, mo) + p("M357.5 98q5.5-9 11 0z", tj) + R(362.4, 84, 1.3, 9, c("#8f6a2a", "#dfbd74"));

      /* los toldos, a rayas */
      var toldo = function (f, u0, u1, v0, v1, sale, n) {
        var q = "", a, b, d, e, j;
        for (j = 0; j < n; j++) {
          a = pt(f, u0 + (u1 - u0) * j / n, v0); b = pt(f, u0 + (u1 - u0) * (j + 1) / n, v0); d = pt(f, u0 + (u1 - u0) * (j + 1) / n, v1); e = pt(f, u0 + (u1 - u0) * j / n, v1);
          var col = j % 2 ? c("#fbf3e2", "#a99aa0") : c("#8f4a1d", "#6a3630"), g = (d[0] - e[0]) / 2;
          q += p("M" + a.map(Math.round).join(" ") + "L" + b.map(Math.round).join(" ") + "L" + (d[0] + sale).toFixed(1) + " " + d[1].toFixed(1) + "v3.5a" + g.toFixed(1) + " 4 0 0 1 " + (-g * 2).toFixed(1) + " " + (e[1] - d[1]).toFixed(1) + "V" + e[1].toFixed(1) + "z", col);
        }
        return q;
      };
      o += toldo(A, 0.02, 0.98, 0.62, 0.755, -9, 12) + toldo(D, 0.02, 0.98, 0.62, 0.755, 6, 7);

      /* el farol */
      o += R(228.5, 212, 2.6, 88, c("#3a2a1f", "#1a1628")) + R(225, 296, 9.5, 5, c("#3a2a1f", "#1a1628")) + p("M225 212l-2-12h13.5l-2 12z", c("#fdf0c8", "#ffe3a3")) + p("M221.5 200l8.2-8 8.2 8z", c("#3a2a1f", "#1a1628"));
      if (N) o += C(230, 206, 26, "url(#e16-l)");

      /* las mesas de la vereda y quienes leen */
      var hi = c("#3a2a1f", "#1a1628"),
        silla = function (x, y, d) { return lin("M" + x + " " + y + "v-9h" + 8 * d + "v9M" + x + " " + (y - 9) + "l" + -1.5 * d + "-11", hi, 1.3, 'stroke-linecap="round"') + R(d > 0 ? x : x - 8, y - 10, 8, 1.8, c("#c39a45", "#8a6f45")); },
        mesa = function (x, y) { return R(x - 9, y - 15, 18, 2.2, c("#fffaf0", "#b3a5ae"), 'rx="1"') + R(x - 0.7, y - 13, 1.4, 12, hi) + lin("M" + (x - 5) + " " + y + "l5-2 5 2", hi, 1.3); },
        lee = function (x, y, d, f, pe, pi) { return '<g transform="translate(' + x + " " + y + ") scale(" + d + ' 1)">' + p("M0-10h7v3l1 7h-2.5L4-6H0z", c("#4a4450", "#272438")) + p("M-2-9Q-3-20 1-20.5 5-20 4.5-9z", f) + lin("M2-17l3 4 4-1", f, 2, 'stroke-linecap="round"') + p("M7-17l4-1v5l-4 1z", c("#fffaf0", "#cfc3c8")) + C(1.8, -23.5, 2.9, pi) + p("M-1.5-23q-.5-4 3-4 3 0 3.2 2-3 0-3.5 3z", pe) + "</g>"; };
      o += silla(262, 310, 1) + mesa(278, 311) + silla(294, 310, -1) + lee(264, 310, 1, c("#2c5870", "#2f4663"), "#3b241a", c("#d6a07c", "#8f7078")) + R(276, 293.5, 5, 2.6, c("#8f4a1d", "#6a3630"));
      o += silla(308, 318, 1) + mesa(325, 319) + silla(342, 318, -1) + lee(340, 318, -1, c("#8a3d3d", "#653244"), "#241713", c("#8a5a3c", "#614a52")) + R(320, 301.6, 6, 2.2, c("#4e6e4a", "#34504a")) + R(321, 299.6, 5, 2, c("#c39a45", "#8a6f45"));
      o += R(392, 296, 16, 12, c("#a8603a", "#553440"), 'rx="1"') + C(396, 291, 6, c("#5d7c55", "#2b4242")) + C(404, 290, 7, c("#4e6e4a", "#263a3c")) + C(400, 285, 6, c("#6d8c60", "#34504a"));

      /* la mesa de adelante */
      o += '<ellipse cx="74" cy="338" rx="70" ry="8" fill="#1a1210" opacity=".16"/>' + R(68, 288, 7, 60, hi) + p("M52 342q20-10 40 0z", hi);
      o += '<ellipse cx="72" cy="289" rx="67" ry="12.5" fill="' + c("#8a7a6a", "#3a3350") + '"/><ellipse cx="72" cy="286" rx="67" ry="12.5" fill="' + c("#fffaf2", "#a598a6") + '"/>' + lin("M22 284q22-6 34-2t30 4M70 293q22-3 44-6", c("#e0d6c8", "#8b7f92"), 1);
      var libro = function (x, y, w, h, f, g) { return R(x, y - h, w, h, f, 'rx="1.5"') + R(x + w - 5, y - h + 1.5, 5, h - 3, c("#f7ecd2", "#c8bcae")) + R(x + 6, y - h, 2, h, g) + R(x + 12, y - h, 1.2, h, g); };
      o += libro(20, 288, 48, 9, c("#2c5870", "#2b4260"), c("#c39a45", "#a38a55")) + libro(24, 279, 42, 7, c("#8f4a1d", "#6a3630"), c("#f0dcb8", "#a99aa0")) + libro(21, 272, 44, 10, c("#4e6e4a", "#34504a"), c("#e6cf97", "#a99a78")) + libro(27, 262, 36, 6, c("#c39a45", "#8a6f45"), c("#6b3a1c", "#40283a"));
      o += '<ellipse cx="101" cy="288" rx="19" ry="4.6" fill="' + c("#e2d6c4", "#8b7f92") + '"/><ellipse cx="101" cy="286.8" rx="19" ry="4.6" fill="' + c("#fff", "#c9bfc9") + '"/>' + lin("M112 275q9-1 7 5t-9 4", c("#fff", "#c9bfc9"), 2.6) + p("M89 272h24q0 14-8 15h-8q-8-1-8-15z", c("#fff", "#c9bfc9")) + p("M89 272h7q0 12 4 15h-3q-8-1-8-15z", c("#e2d6c4", "#a497a8")) + '<ellipse cx="101" cy="272" rx="12" ry="3" fill="' + c("#efe5d6", "#ddd3da") + '"/><ellipse cx="101" cy="272.3" rx="10" ry="2.2" fill="#5a3018"/>';
      o += lin("M97 266q-5-6 0-11t0-11M105 266q-5-6 0-11t0-10", "#fff", 1.8, 'stroke-linecap="round" opacity="' + c(0.85, 0.4) + '"');
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2, on = st === "ya", ac = st === "ac", t = h * 0.62, o,
        pl = ac ? "#8f4a1d" : "#fffdf8";
      /* el plato, el asa, el pocillo y lo que tiene adentro */
      o = K.C(0, 4, h - 1, "#2a1a10", 'opacity=".24"') + K.C(0, 0, h - 1.5, pl, 'stroke="#8f4a1d" stroke-width="1.8"') + K.C(0, 0, h - 5.5, "none", 'stroke="' + (ac ? "#f0dcb8" : "#c39a45") + '" stroke-width="' + (ac ? 2.2 : 1.6) + '"' + (ac ? ' stroke-dasharray="7 3.8"' : ""));
      o += '<g transform="rotate(38)"><rect x="' + (t - 2) + '" y="-4" width="' + (h * 0.28).toFixed(1) + '" height="8" rx="4" fill="#fffdf8" stroke="#8a7660" stroke-width="1.5"/></g>';
      if (ac) o += '<g transform="rotate(-62) translate(-2 -35)"><rect x="-17" y="-1.3" width="27" height="2.6" rx="1.3" fill="#e9e2d6" stroke="#5c3a20" stroke-width=".8"/><ellipse cx="14" rx="6.5" ry="4" fill="#e9e2d6" stroke="#5c3a20" stroke-width=".8"/></g>';
      o += K.C(1, 2, t, "#2a1a10", 'opacity=".2"') + K.C(0, 0, t, "#fffdf8", 'stroke="#8a7660" stroke-width="1.5"') + K.C(0, 0, t - 3.5, on ? "#5a3018" : ac ? "#e8bd79" : "#f6ead4", 'stroke="' + (on ? "#3d1f0e" : ac ? "#b27a3a" : "#d9c39c") + '" stroke-width="1.5"');
      if (ac) o += '<path d="M-17-9Q-9-22 6-19M18 6Q12 19-3 20" fill="none" stroke="#fff6e2" stroke-width="2.6" stroke-linecap="round"/>';
      return { s: s, svg: o, color: on ? "#fff" : ac ? "#33190b" : "#7a3d16", ico: ac ? 29 : 21, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, hw = V.hw, o, r, w = 2 * hw / 4, a, t,
        c = function (d, n) { return N ? n : d; };
      /* el damero: cuatro hiladas a trazos, corridas una baldosa */
      o = V.trazo(c("#6b3a1c", "#3a2630"), hw * 2 + 7) + V.trazo(c("#c39a45", "#8a6f45"), hw * 2 + 3) + V.trazo(c("#fbf3e2", "#a99c98"), hw * 2);
      for (r = 0; r < 4; r++) {
        for (a = [], t = 0; t <= V.len; t += 6) a.push(at(t, -hw + w * (r + 0.5)));
        /* cada hilada mide distinto en las curvas: el trazo se reparte por su largo */
        for (var l = 0, i = 1; i < a.length; i++) l += Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]);
        t = w * l / V.len;
        o += '<path d="M' + V.linea(a) + '" fill="none" stroke="' + c("#8f4a1d", "#5a3230") + '" stroke-width="' + w + '" stroke-dasharray="' + t.toFixed(3) + '" stroke-dashoffset="' + (r % 2 ? t.toFixed(3) : 0) + '"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
