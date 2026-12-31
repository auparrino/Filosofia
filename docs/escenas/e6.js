/*
 * Época 6, el siglo XIX: la ciudad que trabaja.  La estación de hierro y
 * vidrio, el tren que sale por el puente, las chimeneas y los gasómetros del
 * otro lado del río y el muelle con sus faroles.  El camino es una vía, y
 * cada paso, una tuerca de hierro y bronce.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[6] = {
    borde: "M0 0H430V324Q350 330 262 327T118 332 0 326z",
    desde: 0.72,
    franja: 192,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1848), luz = "#ffd37a", i, j, o, x, y, w, h;
      var c = function (d, n) { return N ? n : d; }, f = function (v) { return v.toFixed(1); };
      var lad = c("#b4603f", "#5c3f4a"), ladS = c("#8f4730", "#43303e"), pie = c("#ecdcbd", "#8a8794"), pieS = c("#cbb48d", "#625f72"), hie = c("#2f5d46", "#2a4a48"), hieO = c("#22463a", "#1c3438"), hieL = c("#5d8a70", "#45696a"), osc = c("#4a4140", "#262a3c"), piz = c("#5b6673", "#333b50"), oro = c("#b08d57", "#d6b27a"), neg = c("#26282b", "#14171f");
      o = K.sky(N ? [[0, "#11182b"], [0.5, "#27324d"], [0.74, "#54536c"], [1, "#8b6b6c"]] : [[0, "#b7cedb"], [0.36, "#e2e6e0"], [0.62, "#faead0"], [1, "#f2c9a2"]]) + (N ? K.estrellas(rnd) + '<radialGradient id="e6-luz"><stop stop-color="#ffd37a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd37a" stop-opacity="0"/></radialGradient>' : "");
      o += N ? C(196, 204, 12, "#fdf1cf") : C(196, 214, 16, "#fff4da") + C(196, 214, 29, "#fff4da", 'opacity=".45"');
      // el humo, que se va con el viento
      var humo = function (x, y, s, op) { var q = '<g fill="' + c("#fffaf0", "#8d8ba0") + '" opacity="' + op + '">'; for (var i = 0; i < 9; i++) q += '<ellipse cx="' + f(x - i * 7.5 * s - i * i * 0.35 * s) + '" cy="' + f(y - Math.sqrt(i) * 5.5 * s + (i % 2) * 1.6) + '" rx="' + f((3 + i * 1.25) * s) + '" ry="' + f((2.6 + i * 0.7) * s) + '"/>'; return q + "</g>"; };
      // la ciudad del fondo
      o += p("M0 238Q70 222 160 230T330 226 430 224V270H0z", c("#b9b7b4", "#3a415c"));
      for (i = 0; i < 30; i++) { x = i * 11 - 4; h = 7 + rnd() * 10; o += R(x, f(240 - h), 11.5, 26, c("#a9a39e", "#343a54")) + p("M" + x + " " + f(240.5 - h) + "l5.7-4 5.8 4z", c("#98918d", "#2c3149")) + (N && rnd() > 0.5 ? R(x + 4, f(245 - h), 2, 2.5, luz) : ""); }
      o += p("M238 240V212L241 192 244 212V240z", c("#98918d", "#2c3149")) + p("M262 240V214L264.5 200 267 214V240z", c("#98918d", "#2c3149"));

      // las chimeneas y las fábricas
      [[20, 185, 77], [52, 192, 70], [122, 197, 65]].forEach(function (t, k) {
        o += humo(t[0] + 2, t[1] - 3, 0.72 - k * 0.1, c(0.75, 0.3)) + p("M" + (t[0] - 4) + " " + (t[1] + t[2]) + "L" + (t[0] - 2.5) + " " + t[1] + "H" + (t[0] + 2.5) + "L" + (t[0] + 4) + " " + (t[1] + t[2]) + "z", lad) + p("M" + (t[0] - 4) + " " + (t[1] + t[2]) + "L" + (t[0] - 2.5) + " " + t[1] + "h1.8l-.8 " + t[2] + "z", ladS) + R(t[0] - 3.6, t[1] - 1, 7.2, 3, ladS) + R(t[0] - 3.1, t[1] + 7, 6.2, 1.6, pie);
      });
      o += p("M-4 238l14-9v9l14-9v9l14-9v9l14-9v9l14-9v35H-4z", lad) + p("M10 229v9H-4zM24 229v9H10zM38 229v9H24zM52 229v9H38zM66 229v9H52z", c("#9fb4bf", N ? "#e0a860" : ""));
      for (i = 0; i < 6; i++) o += p("M" + (0 + i * 11) + " 256v-9q3-4 6 0v9z", N ? (i % 3 ? luz : osc) : osc);
      // los gasómetros
      [[96, 25, 214, 34], [150, 20, 222, 20]].forEach(function (g) {
        var x = g[0], r = g[1], t = g[2], b = 264, n = 7;
        o += '<ellipse cx="' + x + '" cy="' + b + '" rx="' + (r + 2) + '" ry="4" fill="' + osc + '" opacity=".4"/>' + p("M" + (x - r + 2) + " " + (b - g[3]) + "Q" + x + " " + (b - g[3] - 9) + " " + (x + r - 2) + " " + (b - g[3]) + "V" + b + "H" + (x - r + 2) + "z", c("#a9573c", "#563c48")) + p("M" + (x + r * 0.35) + " " + (b - g[3] - 3.5) + "L" + (x + r - 2) + " " + (b - g[3]) + "V" + b + "H" + (x + r * 0.35) + "z", c("#8d432e", "#432f3d")) + p("M" + (x - r + 2) + " " + (b - g[3]) + "Q" + x + " " + (b - g[3] + 5) + " " + (x + r - 2) + " " + (b - g[3]), "none", 'stroke="' + c("#c77a5a", "#74525c") + '" stroke-width="1.2"');
        for (i = 0; i < n; i++) { w = Math.cos(i / (n - 1) * Math.PI); y = Math.sin(i / (n - 1) * Math.PI) * 3; o += R(f(x - w * r - 0.9), f(t + y), 1.8, f(b - t), hie); }
        [0, 0.36, 0.7].forEach(function (k) { y = t + k * (b - t); o += p("M" + (x - r) + " " + y + "Q" + x + " " + (y + 7) + " " + (x + r) + " " + y, "none", 'stroke="' + hie + '" stroke-width="1.7"') + p("M" + (x - r) + " " + y + "Q" + x + " " + (y - 6) + " " + (x + r) + " " + y, "none", 'stroke="' + hieO + '" stroke-width="1" opacity=".6"'); });
      });

      // el río
      o += R(0, 262, 430, 80, c("#7fa3ad", "#2b3f5c")) + p("M0 262H300V268Q150 272 0 268z", c("#a5c0c3", "#4a5a78"), 'opacity=".8"') + R(0, 259, 300, 5, pieS);
      for (i = 0; i < 24; i++) o += R(f(rnd() * 260), f(270 + i * 2.1), f(12 + rnd() * 30), 1.5, c("#e4ede8", i % 3 ? "#7f90ae" : luz), 'opacity="' + c(0.6, 0.42) + '" rx="1"');

      // la estación: la nave de hierro y vidrio, y los pabellones de ladrillo
      var cx = 350, by = 268;
      o += p("M286 " + by + "V232A64 60 0 0 1 414 232V" + by + "z", c("#c4d6d3", N ? "#c98f4e" : "")) + p("M286 232A64 60 0 0 1 350 172V" + by + "H286z", c("#dbe7e1", "#dba55c"));
      if (N) o += C(cx, 236, 60, "url(#e6-luz)", 'opacity=".7"');
      for (i = 1; i < 12; i++) { x = 286 + i * 10.7; w = (x - cx) / 64; o += R(f(x - 0.6), f(232 - 60 * Math.sqrt(1 - w * w)), 1.3, f(60 * Math.sqrt(1 - w * w) + 14), hieL); }
      [50, 36, 22].forEach(function (r) { o += p("M" + (cx - r * 1.07) + " 232A" + f(r * 1.07) + " " + r + " 0 0 1 " + (cx + r * 1.07) + " 232", "none", 'stroke="' + hie + '" stroke-width="1.6"'); });
      o += p("M286 232A64 60 0 0 1 414 232", "none", 'stroke="' + hieO + '" stroke-width="6.5"') + p("M286 232A64 60 0 0 1 414 232", "none", 'stroke="' + hieL + '" stroke-width="1.4" stroke-dasharray="1.4 5"') + R(284, 230, 132, 4, hie);
      o += R(288, 234, 124, 34, c("#5a5f5c", N ? "#a06c3e" : ""));
      for (i = 0; i < 5; i++) o += R(300 + i * 24.5, 234, 3.4, 34, hie) + p("M" + (288 + i * 24.5 - 0.5) + " 234h27q-10 1-12 9h-3.4q-2-8-11.6-9z", hie);
      o += R(cx - 1, 158, 2, 14, hieO) + p("M351 158h13l-3 3.5 3 3.5h-13z", c("#a8412c", "#8c4a48"));
      // el reloj
      o += C(cx, 206, 12.5, hieO) + C(cx, 206, 10.3, c("#fffaf0", "#ffe7ae")) + K.rueda(8.4, 12, function (a, u, v) { return C(f(cx + u), f(206 + v), 0.8, "#26282b"); }) + p("M350 206V199M350 206L355 208.5", "none", 'stroke="#26282b" stroke-width="1.6" stroke-linecap="round"');
      [[268, 26], [408, 28]].forEach(function (t) {
        x = t[0]; w = t[1];
        o += R(x, 206, w, 64, lad) + R(x, 206, 6, 64, ladS) + p("M" + (x - 2) + " 206L" + (x + w / 2) + " 184 " + (x + w + 2) + " 206z", piz) + p("M" + (x - 2) + " 206L" + (x + w / 2) + " 184 " + (x + 6) + " 206z", c("#475260", "#282f42")) + R(x - 2, 204, w + 4, 4, pie) + R(x - 1, 230, w + 2, 2.5, pie) + C(x + w / 2, 183, 1.8, oro);
        [212, 236, 252].forEach(function (y, k) { for (j = 0; j < 2; j++) o += p("M" + (x + 7 + j * 9) + " " + (y + 13) + "v-9a3 3 0 0 1 6 0v9z", pie) + p("M" + (x + 8 + j * 9) + " " + (y + 12.5) + "v-8.5a2 2 0 0 1 4 0v8.5z", N && (k + j) % 3 ? luz : osc); });
      });

      // el puente de hierro, sobre pilares de piedra
      [8, 100, 192].forEach(function (x) { o += R(x, 274, 13, 36, pie) + R(x, 274, 4, 36, pieS) + R(x - 2, 271, 17, 5, pie) + p("M" + (x - 3) + " 310h19l-3-4h-13z", pieS) + p("M" + (x - 6) + " 311q12-4 26 0", "none", 'stroke="' + c("#e4ede8", "#7f90ae") + '" stroke-width="1.5"'); });
      o += p("M-6 264H284V274H-6z", hie) + R(-6, 262, 440, 3, hieO) + R(-6, 272.5, 290, 2.5, hieO);
      for (i = 0; i < 24; i++) o += p("M" + (i * 12 - 4) + " 265l6 8 6-8", "none", 'stroke="' + hieL + '" stroke-width="1.3"');
      for (i = 0; i < 3; i++) o += p("M" + (i * 92 - 71) + " 296Q" + (i * 92 - 31.5) + " 268 " + (i * 92 + 8) + " 296", "none", 'stroke="' + hie + '" stroke-width="3"');

      // el andén, que sigue al puente
      o += R(284, 265, 150, 12, pieS) + R(284, 265, 150, 2, pie);
      for (i = 0; i < 12; i++) o += R(290 + i * 12, 268, 0.9, 7, c("#a48c69", "#454459"));

      // el tren: la locomotora mira a la izquierda y echa vapor
      var ru = function (x, r) { return C(x, 262 - r, r, neg) + C(x, 262 - r, r * 0.62, c("#a8412c", "#8c4a48")) + C(x, 262 - r, r * 0.25, oro); };
      o += humo(143, 226, 1.05, c(0.92, 0.5));
      [212, 244, 276].forEach(function (x, k) {
        o += R(x, 243, 29, 14, k % 2 ? c("#8c3a2c", "#6b3d44") : hie) + R(x, 251.5, 29, 1.3, oro) + p("M" + (x - 1.5) + " 243.5q1-4 5-4h22q4 0 5 4z", c("#5f5a52", "#3a3b4b")) + R(x - 2, 256, 33, 2, neg) + ru(x + 6, 3) + ru(x + 23, 3);
        for (j = 0; j < 4; j++) o += R(x + 2.5 + j * 6.7, 245.5, 4.4, 4.8, c("#f6e7c4", luz), 'rx=".8"');
      });
      o += R(190, 246, 18, 12, hieO) + p("M190 246q9-5 18 0z", neg) + R(188, 256, 23, 2, neg) + ru(195, 3) + ru(204, 3);
      o += R(141, 243, 34, 12, hie, 'rx="3"') + R(146, 243, 1.5, 12, oro) + R(156, 243, 1.5, 12, oro) + R(166, 243, 1.5, 12, oro) + C(141.5, 249, 5.8, neg) + C(141.5, 249, 1.6, oro) + p("M144.5 243.5L143.5 230H141L140.5 227H149.5L149 230H147.5L147 243.5z", neg) + p("M158 243.5v-3q3-5 6 0v3z", oro) + R(172, 235, 15, 22, hieO) + R(170, 233, 19, 3, neg) + R(175, 238.5, 8, 7, c("#f6e7c4", luz)) + R(136, 255, 52, 2.5, neg) + p("M137 257.5l-7 4.5h9z", neg) + ru(144, 3.4) + ru(158, 5.2) + ru(171, 5.2) + R(157, 256, 15, 1.5, oro) + C(136.5, 245, 1.7, luz) + (N ? p("M136 245L96 234V254z", luz, 'opacity=".22"') : "");

      // una barcaza y un bote
      o += '<g transform="translate(66 300)">' + p("M-40-4H38Q36 6 28 7H-32Q-38 4-40-4z", c("#5a3b2e", "#2a2433")) + R(-40, -5.5, 79, 2.6, c("#c0693f", "#7a4c4a")) + p("M-28-5Q-22-13-14-12T0-12 12-10L18-5z", c("#3c3a3a", "#1a1c28")) + R(21, -14, 12, 9, c("#ecdcbd", "#8a8794")) + R(19.5, -16, 15, 2.5, piz) + R(24, -12, 5, 4, N ? luz : osc) + p("M-44 8q40 5 86 0", "none", 'stroke="' + c("#e4ede8", "#7f90ae") + '" stroke-width="1.6" stroke-linecap="round"') + "</g>";

      // el muelle, con su baranda
      o += p("M232 342Q226 304 262 288L286 274H430V342z", c("#dcc7a0", "#5f5d70")) + p("M232 342Q226 304 262 288L286 274H292L270 288Q238 306 243 342z", pieS) + p("M232 342Q226 304 262 288L286 274V282L264 298Q240 312 244 342z", c("#a48c69", "#454459"));
      for (i = 0; i < 6; i++) for (j = 0; j < 9; j++) { y = 284 + i * 9 + i * i * 0.5; x = 300 + j * 18 - i * 6 + (i % 2) * 9 - (i * 4); if (x > 272) o += R(x, f(y), 11 + i, 1.2, c("#bfa578", "#4a495d")); }
      // los faroles de gas y la gente
      var farol = function (x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + (N ? C(0, -45, 24, "url(#e6-luz)") + '<ellipse cx="0" cy="1" rx="22" ry="4" fill="#ffd37a" opacity=".2"/>' : "") + p("M-3.5 0Q-1-3-1-8L-.9-38H.9L1-8Q1-3 3.5 0z", hieO) + R(-5, -34, 10, 1.3, hieO) + p("M-3-39L-4.5-49H4.5L3-39z", c("#f6ecd2", luz)) + p("M-5.5-49L0-55 5.5-49z", hieO) + R(-3.2, -39.5, 6.4, 1.6, hieO) + C(0, -56, 1.3, oro) + "</g>"; };
      var piel = c("#d9a582", "#a98482"), som = function () { return '<ellipse cx="2" cy="0" rx="7" ry="1.3" fill="#15120f" opacity=".25"/>'; };
      var hom = function (x, y, s, a, g) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + som() + p("M-2.8 0L-2.4-8H2.4L2.8 0H.5L0-6-.5 0z", c("#4d4a48", "#262836")) + p("M-3.4-5L-2.8-14Q0-16 2.8-14L3.4-5z", a) + p("M-2.8-13L-5-7", "none", 'stroke="' + a + '" stroke-width="1.7" stroke-linecap="round"') + C(0, -17.2, 2.2, piel) + (g ? p("M-3.2-17.8Q-2.5-20.5.5-20.2 2.8-20 2.6-18.2z", c("#6b5a48", "#3d3a48")) : R(-2.2, -24, 4.4, 6, neg) + R(-3.7, -18.8, 7.4, 1.2, neg)) + "</g>"; };
      var muj = function (x, y, s, a, par) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + som() + p("M-6.5 0Q-5.5-7-1.7-9H1.7Q5.5-7 6.5 0z", a) + p("M-2.6-14.5H2.6L1.7-8.5H-1.7z", a) + p("M-3-13.5Q0-10 3-13.5L3.5-9Q0-7-3.5-9z", c("#ecdcbd", "#a5a2ae")) + C(0, -17, 2.2, piel) + p("M-2.6-15.5Q-4-20 0-20 2.8-20 2.4-18 0-18-1-15z", c("#5a3a2c", "#33283a")) + (par ? p("M4-11V-25", "none", 'stroke="' + neg + '" stroke-width=".9"') + p("M-4.5-23Q-3-30 4-30.5 11-30 12.5-23 8-25 4-23.5 0-25-4.5-23z", c("#a8412c", "#8c4a48")) : "") + "</g>"; };
      o += farol(302, 286, 0.62) + farol(338, 288, 0.62) + farol(376, 290, 0.62);
      o += hom(362, 291, 0.85, c("#7a5a3c", "#574658"), 1) + hom(392, 293, 0.85, c("#4d6b8a", "#46587a"), 1);
      o += muj(320, 318, 1.45, c("#2f5d46", "#33605a"), 1) + hom(338, 319, 1.4, c("#2c3e5c", "#2f3f63")) + hom(276, 306, 1.1, c("#8a5a3a", "#5f4854"), 1);
      // un carro con cajones
      o += '<g transform="translate(372 312)">' + R(-14, -16, 12, 9, c("#c99a5c", "#7d6458")) + R(-2, -13, 13, 6, c("#a8773f", "#63504e")) + p("M-14-11.5h12M-2-10H11", "none", 'stroke="' + c("#8a5f34", "#4b3d44") + '" stroke-width="1"') + R(-18, -7, 34, 2.6, c("#6b4a30", "#352c38")) + p("M16-6L28-10", "none", 'stroke="' + c("#6b4a30", "#352c38") + '" stroke-width="2" stroke-linecap="round"') + C(-2, -1, 6, "none", 'stroke="' + neg + '" stroke-width="1.8"') + p("M-8-1H4M-2-7V5M-6-5L2 3M2-5L-6 3", "none", 'stroke="' + neg + '" stroke-width=".9"') + "</g>" + hom(406, 312, 1.3, c("#7a3a2e", "#5f3c46"), 1);
      o += farol(414, 326, 1.35);
      return o;
    },

    // una tuerca: el hexágono de hierro, los remaches y el aro de bronce
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, bro = "#c9a263";
      var hx = function (r) { return "M" + K.rueda(r, 6, function (a, x, y, i) { return (i ? "L" : "") + x.toFixed(1) + " " + y.toFixed(1); }) + "z"; };
      var a = ya ? "#2f5d46" : ac ? "#23262b" : "#d9d2c2", b = ya ? "#1f4333" : ac ? "#0f1114" : "#8b8475";
      var o = K.p(hx(h + 1), "#0c0c0c", 'transform="translate(0 4)" opacity=".28" stroke="#0c0c0c" stroke-width="5" stroke-linejoin="round"') + K.p(hx(h), a, 'stroke="' + b + '" stroke-width="5" stroke-linejoin="round"') + K.p(hx(h - 2.5), "none", 'stroke="#fff" stroke-opacity="' + (st ? 0.22 : 0.7) + '" stroke-width="1.2" stroke-linejoin="round"');
      o += K.rueda(h - 7, 6, function (q, x, y) { return K.C(x.toFixed(1), y.toFixed(1), ac ? 3 : 2.1, bro, 'stroke="' + b + '" stroke-width=".8"'); });
      o += K.C(0, 0, h - (ac ? 14 : 11.5), ac ? "#e8c98e" : ya ? "#264a38" : "#fbf9f4", 'stroke="' + bro + '" stroke-width="' + (ac ? 4 : 2.6) + '"') + K.C(0, 0, h - (ac ? 17 : 13.5), "none", 'stroke="' + b + '" stroke-width=".8" opacity=".7"');
      return { s: s, svg: o, color: ya ? "#fff" : ac ? "#1a1a1a" : "#264a38", ico: ac ? 36 : 25, dy: 0 };
    },

    // la vía: el balasto, los durmientes y los dos rieles
    via: function (K, V, N) {
      var r = K.azar(1825), o = V.trazo(N ? "#3b3a3a" : "#cfc6b3", V.hw * 2 + 8) + V.trazo(N ? "#474544" : "#bdb29c", V.hw * 2 + 3), s, q, d = "", g = [N ? "#5d5a58" : "#a3977f", N ? "#2f2e2f" : "#e3dac6"];
      for (s = 0; s < V.len; s += 2.6) { q = V.at(s, (r() - 0.5) * 42); o += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="1.3" fill="' + g[r() > 0.5 ? 1 : 0] + '"/>'; }
      for (s = 4; s < V.len - 7; s += 13) o += '<path d="M' + V.linea([V.at(s, -17.5), V.at(s, 17.5), V.at(s + 6.5, 17.5), V.at(s + 6.5, -17.5)]) + 'z" fill="' + (N ? ["#5b4334", "#4f3a2e"] : ["#7a5539", "#6b4a32"])[Math.floor(r() * 2)] + '"/>';
      [-10.5, 10.5].forEach(function (u) {
        var a = []; for (s = 0; s <= V.len; s += 4) a.push(V.at(s, u)); d = V.linea(a);
        o += '<path d="M' + d + '" fill="none" stroke="' + (N ? "#1c1d20" : "#3a3c40") + '" stroke-width="4.6"/><path d="M' + d + '" fill="none" stroke="' + (N ? "#a9adb3" : "#d5d9dc") + '" stroke-width="1.7"/>';
      });
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
