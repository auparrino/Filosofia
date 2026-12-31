/*
 * Época 15, la teología de hoy: una capilla de hormigón en la plaza de un
 * barrio, con un vitral que tiñe el suelo, y un jacarandá.  El camino son
 * losas con la luz del vitral encima y cada paso, un rosetón.
 */
(function (root) {
  "use strict";
  var VID = ["#7b3aa6", "#e0a51c", "#2269b8", "#c4304a", "#23895f", "#e9792f", "#4aa3cf", "#a24fb5"];
  (root.ESCENAS = root.ESCENAS || {})[15] = {
    borde: "M0 0H430V336q-50-10-110-6t-120 4-120-6T0 324z",
    desde: 0.66,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1965), luz = "#ffd37a", i, j, o,
        c = function (d, n) { return N ? n : d; },
        lin = function (d, f, w, e) { return p(d, "none", 'stroke="' + f + '" stroke-width="' + w + '" ' + (e || "")); };
      o = K.sky(N ? [[0, "#17122b"], [0.5, "#2a1f4a"], [0.8, "#4b3468"], [1, "#6d4a78"]] : [[0, "#d5e2f3"], [0.4, "#ece6f1"], [0.7, "#fbe3d3"], [1, "#f9d2b4"]]);
      if (N) o += K.estrellas(rnd) + C(186, 188, 11, "#fdf1cf");
      else [[150, 198, 0.62], [262, 190, 0.42]].forEach(function (n) { o += '<g transform="translate(' + n[0] + " " + n[1] + ") scale(" + n[2] + ')" fill="#fff" opacity=".85"><ellipse cy="10" rx="46" ry="10"/><circle cx="-14" cy="3" r="13"/><circle cx="8" cy="-4" r="17"/><circle cx="27" cy="5" r="10"/></g>'; });

      /* el cerro y las casas del barrio, unas sobre otras */
      o += p("M0 300V226q46-18 96-8t96 0 104-16 134-12V300z", c("#a9b7a0", "#2c2747")) + p("M0 300V244q60-14 130-6t140-8 160-20V300z", c("#8ba583", "#262240"));
      var cs = c(["#e8b48f", "#f3dfc0", "#c9785a", "#a9c4d8", "#efc76f", "#d99aa5", "#b7cba6", "#f7ece0"], ["#54425f", "#625672", "#4d3650", "#44496f", "#665668", "#5a4064", "#474a63", "#6a5f7c"]),
        ap = c("#33405c", "#231c3b"),
        casa = function (x, y, w, h, f) {
          var q = R(x, y - h, w, h, f) + R(x, y - h, w * 0.2, h, "#000", 'opacity=".09"'), a, b, n = Math.max(1, Math.floor((w - 4) / 11)), m = Math.max(1, Math.floor(h / 15));
          q += rnd() > 0.55 ? p("M" + (x - 2) + " " + (y - h) + "l3-6h" + (w - 2) + "l3 6z", c("#a9533a", "#40294a")) : R(x - 1, y - h - 2.5, w + 2, 3, c("#fff", "#7d7391"), 'opacity=".8"') + (rnd() > 0.45 ? R(x + w * 0.55, y - h - 10, 9, 7.5, c("#3f7fb5", "#3a4b74"), 'rx="2"') : lin("M" + (x + 4) + " " + (y - h - 2) + "v-6M" + (x + w - 5) + " " + (y - h - 2) + "v-6", c("#8b7b78", "#4d4362"), 1));
          for (a = 0; a < n; a++) for (b = 0; b < m; b++) q += R((x + 4 + a * (w - 5) / n).toFixed(1), y - h + 5 + b * 14, 5.5, 6.5, N ? (rnd() > 0.45 ? luz : ap) : rnd() > 0.2 ? ap : "#fff");
          return q;
        };
      [[232, 20, 12, 0], [250, 22, 14, 3], [269, 26, 17, 5], [291, 40, 26, 1]].forEach(function (f, r) {
        for (var x = -6 + r * 5, w; x < 300; x += w + 1 + rnd() * (r < 2 ? 5 : 2)) {
          w = f[1] + (rnd() * 8 | 0);
          o += casa(x, f[0] + 6 - x * 0.02, w, f[2] + (rnd() * 3 | 0) * 6, cs[(rnd() * 8) | 0]);
        }
        if (r === 1) [44, 118, 196, 236].forEach(function (x) { o += C(x, 244, 9, c("#5f8f63", "#2d4148")) + C(x + 8, 248, 7, c("#4d7d55", "#263840")); });
      });
      o += casa(404, 291, 36, 40, cs[4]);
      /* los cables y el farol de la calle */
      o += R(222, 200, 2.6, 92, c("#5f5266", "#2a2240")) + R(214, 206, 19, 2, c("#5f5266", "#2a2240")) + lin("M-4 214Q110 238 216 207M-4 220Q112 246 231 207M216 207Q256 224 300 214", c("#5f5266", "#1c1630"), 0.9);

      /* la plaza */
      o += R(0, 288, 430, 54, c("#ded6e2", "#4a3f63")) + R(0, 288, 430, 3, c("#b9adc2", "#332a4a"));
      for (i = 1; i < 6; i++) o += R(0, 288 + i * i * 1.3 + i * 3.4, 430, 1, c("#c4b8cc", "#3b3153"));
      for (i = -14; i < 15; i++) o += lin("M" + (320 + i * 22) + " 290L" + (320 + i * 46) + " 342", c("#c4b8cc", "#3b3153"), 1);

      /* el vitral: paños de vidrio con el plomo entre medio, los mismos en la pared y en el suelo */
      var X0 = 286, X1 = 398, Y0 = 138, Y1 = 280, nx = 7, ny = 9, G = [], vid = "", plomo = "";
      for (j = 0; j <= ny; j++) { G.push([]); for (i = 0; i <= nx; i++) G[j].push([X0 + (X1 - X0) * i / nx + (i % nx ? (rnd() - 0.5) * 11 : 0) + (j % 2 ? 4 : -4) * (i % nx ? 1 : 0), Y0 + (Y1 - Y0) * j / ny + (j % ny ? (rnd() - 0.5) * 11 : 0)]); }
      var tri = function (a, b, d, f) { var q = "M" + [a, b, d].map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join("L") + "z"; plomo += q; return p(q, f); };
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var a = G[j][i], b = G[j][i + 1], d = G[j + 1][i + 1], e = G[j + 1][i], z = (i * 3 + j * 5 + (rnd() * 3 | 0)) % 8;
        if ((i + j) % 2) vid += tri(a, b, d, VID[z]) + tri(a, d, e, VID[(z + 3) % 8]);
        else vid += tri(a, b, e, VID[z]) + tri(b, d, e, VID[(z + 5) % 8]);
      }
      var gota = "M342 146C350 196 366 244 392 280H290C318 246 336 200 342 146z";
      o += '<defs><clipPath id="e15-v"><path d="' + gota + '"/></clipPath><clipPath id="e15-s"><path d="M0 291H430V360H0z"/></clipPath><g id="e15-p" clip-path="url(#e15-v)">' + vid + "</g>" +
        '<radialGradient id="e15-l"><stop offset="0" stop-color="#ffe3b0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe3b0" stop-opacity="0"/></radialGradient></defs>';
      o += '<g transform="translate(72 41) scale(.86)">';
      if (N) o += C(341, 226, 100, "url(#e15-l)");
      /* la luz en el suelo: el mismo vitral, tendido hacia adelante */
      o += '<g clip-path="url(#e15-s)"><use href="#e15-p" transform="matrix(1.25 0 1.15 -.5 -407 434)" opacity="' + c(0.62, 0.72) + '"/></g>';

      /* la capilla: dos velas de hormigón que se juntan arriba */
      o += p("M342 104C338 176 306 246 262 292H290C322 250 340 200 344 120z", c("#fdfbf8", "#8b80a4")) + p("M342 104C346 176 378 246 422 292H392C362 250 346 200 341 120z", c("#d3cadb", "#5d527a")) + p("M342 104C338 176 306 246 262 292h7C312 246 338 180 342 104z", c("#e8e1ec", "#736890"));
      o += '<path d="M342 118C350 190 368 246 398 292H284C318 246 334 190 342 118z" fill="' + c("#2a2138", "#2a1c3a") + '"/><use href="#e15-p"/>';
      o += '<g clip-path="url(#e15-v)">' + lin(plomo, "#1b1724", 1.5, 'stroke-linejoin="round"') + (N ? "" : p("M342 146C336 200 318 246 290 280h20q26-60 32-134z", "#fff", 'opacity=".16"')) + "</g>";
      o += R(282, 279, 118, 4, c("#f3eef5", "#8b80a4")) + p("M326 292v-26a15 15 0 0 1 30 0v26z", c("#3a2b48", "#2a1c3a")) + p("M329 292v-25a12 12 0 0 1 24 0v25z", c("#7a4a2c", "#ffd992")) + R(340.4, 256, 1.4, 36, c("#4a2b1a", "#a8743a")) + R(341.4, 88, 2, 18, c("#54475f", "#d9cfe6")) + R(337, 93, 11, 2, c("#54475f", "#d9cfe6"));
      o += R(258, 290, 168, 4, c("#f3eef5", "#786c93")) + R(250, 294, 184, 4, c("#cfc5d6", "#5a4f75")) + "</g>";

      /* la gente del barrio */
      var ella = function (x, y, z, f, g, pelo, piel) { return '<g transform="translate(' + x + " " + y + ") scale(" + z + ')"><ellipse cy="0" rx="8" ry="1.8" fill="#1b1724" opacity=".22"/>' + R(-3, -9, 2.4, 9, g) + R(0.8, -9, 2.4, 9, g) + p("M-4.5-8q-.5-13 4.5-13t4.5 13z", f) + C(0, -24, 3.2, piel) + p("M-3.5-23.5q-.5-5 3.5-5t3.5 5q-3.5-2.5-7 0z", pelo) + "</g>"; };
      var p1 = c("#8a5638", "#5d4152"), p2 = c("#c98d66", "#806070");
      o += ella(236, 306, 0.95, c("#c4304a", "#7d2c4a"), c("#33405c", "#231c3b"), "#2a1c1c", p1) + ella(247, 307, 0.66, c("#e0a51c", "#8f7038"), c("#6a2c91", "#40255c"), "#2a1c1c", p1) + ella(312, 303, 0.8, c("#1f7d5c", "#2b5558"), c("#4a3b44", "#2a2038"), "#d9d4d6", p2) + ella(398, 306, 0.86, c("#1d5fa8", "#2f4676"), c("#33405c", "#231c3b"), "#4a2c1c", p2);

      /* el jacarandá, el banco y las flores caídas */
      o += '<ellipse cx="52" cy="322" rx="76" ry="9" fill="#1b1724" opacity=".14"/>';
      o += p("M42 324q8-26 2-50-12-12-24-20l3-4q12 6 22 14 0-14-4-28l5-1q6 14 6 28 10-12 24-18l2 4q-16 10-21 26-2 24 7 49z", c("#5b4148", "#251c38"));
      var fl = c(["#8d5cc0", "#a679d6", "#7446a8", "#c3a0e6"], ["#5a3f86", "#6b4d99", "#483070", "#8265ab"]);
      [[-6, 236, 24, 2], [96, 240, 20, 2], [44, 222, 34, 2], [14, 216, 27, 0], [76, 220, 26, 0], [44, 206, 26, 0], [22, 236, 20, 0], [66, 242, 17, 2], [100, 232, 13, 0]].forEach(function (b) { o += C(b[0], b[1], b[2], fl[b[3]]); });
      for (i = 0; i < 90; i++) { var t = rnd() * 6.283, u = Math.sqrt(rnd()); o += C((44 + Math.cos(t) * 66 * u).toFixed(1), (220 + Math.sin(t) * 34 * u).toFixed(1), (1.6 + rnd() * 2.6).toFixed(1), fl[i % 3 ? 1 : 3], 'opacity=".9"'); }
      for (i = 0; i < 26; i++) o += '<ellipse cx="' + (rnd() * 150 - 6).toFixed(0) + '" cy="' + (314 + rnd() * 18).toFixed(0) + '" rx="2.4" ry="1.1" fill="' + fl[i % 2] + '"/>';
      o += '<g transform="translate(118 318)">' + R(-24, -20, 48, 3.4, c("#a86a42", "#54394e"), 'rx="1"') + R(-24, -15, 48, 3.4, c("#a86a42", "#54394e"), 'rx="1"') + R(-27, -9, 54, 3.6, c("#c4845a", "#654660"), 'rx="1"') + lin("M-20-20V2M20-20V2M-24-6V3M24-6V3", c("#33293d", "#1c1630"), 2) + R(6, -13, 9, 4, c("#1d5fa8", "#3a5590"), 'rx=".6"') + "</g>";
      return o;
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 92 : 66, h = s / 2, on = st === "ya", ac = st === "ac", n = ac ? 12 : 10, r = ac ? 25 : 17.5, m = h - 6, o;
      o = K.C(0, 4, h - 1, "#1b1724", 'opacity=".25"') + K.C(0, 0, h - 1, on || ac ? "#1b1724" : "#e6e0ec", 'stroke="#1b1724" stroke-width="1.5"') + K.C(0, 0, m + 2, "#1b1724");
      /* los pétalos del rosetón */
      o += K.rueda(1, n, function (a, x, y, i) {
        var w = Math.PI / n * 0.86, q = function (g, l) { return (Math.cos(g) * l).toFixed(1) + " " + (Math.sin(g) * l).toFixed(1); };
        return K.p("M" + q(a - w * 0.8, r + 1) + "L" + q(a - w, m - 5) + "Q" + q(a - w * 0.7, m + 2.4) + " " + q(a, m + 1) + "Q" + q(a + w * 0.7, m + 2.4) + " " + q(a + w, m - 5) + "L" + q(a + w * 0.8, r + 1) + "z", on ? ["#7b3aa6", "#9a5cc4"][i % 2] : ac ? VID[i % 6] : ["#c9a6e2", "#f0d08a", "#a4c6ea", "#eda9b4", "#a6d6c1"][i % 5]);
      });
      o += K.C(0, 0, r, on ? "#6a2c91" : ac ? "#f3bd3e" : "#fff", 'stroke="#1b1724" stroke-width="2"');
      return { s: s, svg: o, color: on ? "#fff" : ac ? "#1b1724" : "#642988", ico: ac ? 34 : 23, dy: 0 };
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, hw = V.hw, rnd = K.azar(315), o, s, k, l, m, n, f,
        c = function (d, n) { return N ? n : d; }, u, v, u2, v2,
        q = function (a, f, x) { return '<path d="M' + J(a) + 'z" fill="' + f + '" ' + (x || "") + "/>"; };
      o = V.trazo(c("#b9adc2", "#2c2440"), hw * 2 + 5) + V.trazo(c("#f7f3f8", "#5b4f74"), hw * 2);
      /* cada losa, partida en vidrios de color */
      n = 0; u = 0; v = 0;
      for (s = 0, k = 0; s < V.len - 2; s += l, k++) {
        l = 21; m = Math.min(s + l, V.len);
        u2 = (rnd() - 0.5) * 20; v2 = (rnd() - 0.5) * 8;
        f = function () { n = (n + 1 + (rnd() * 3 | 0)) % 8; return VID[n]; };
        var x = 'opacity="' + c(0.6, 0.62) + '"', e = hw - 1.5;
        o += q([at(s + 1, -e), at(s + 1, u), at(m - 1, u2), at(m - 1 + v2 * 0, -e)], f(), x);
        o += q([at(s + 1, u), at(s + 1, e), at(s + l * 0.55 + v2, e)], f(), x) + q([at(s + 1, u), at(s + l * 0.55 + v2, e), at(m - 1, e), at(m - 1, u2)], f(), x);
        o += '<path d="M' + J([at(s, -hw), at(s, hw)]) + "M" + J([at(s, u), at(m, u2)]) + "M" + J([at(s, u), at(s + l * 0.55 + v2, hw)]) + '" stroke="' + c("#fff", "#2c2440") + '" stroke-width="2" fill="none"/>';
        u = u2;
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
