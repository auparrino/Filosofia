/*
 * Época 4, el Renacimiento: Florencia desde una terraza de Fiesole.  La
 * cúpula sobre los techos, las torres, San Miniato en la colina de enfrente,
 * los cipreses y, en el parapeto, una esfera armilar y alguien que dibuja la
 * ciudad en perspectiva.  El camino es de ladrillo en espina de pez, como la
 * cúpula por dentro; cada paso, un tondo de cerámica con su guirnalda.
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[4] = {
    borde: "M0 0H430V330Q380 320 318 328T190 332 60 326Q24 324 0 334z",
    desde: 0.44,
    franja: 178,
    hero: function (K, N) {
      var R = K.R, p = K.p, C = K.C, rnd = K.azar(1436), luz = "#ffd37a", i, j, o, x, y, w;
      var c = function (d, n) { return N ? n : d; }, f = function (v) { return v.toFixed(1); };
      var teja = c("#c0603c", "#6d3d48"), tejaS = c("#994428", "#4d2c3c"), mar = c("#fbf3e4", "#9ba3b8"), marS = c("#e2d2b6", "#6c7590"), verde = c("#5f8272", "#3f5f6b"), osc = c("#5a4031", "#232c42"), pie = c("#d9b98a", "#6f6880"), pieS = c("#b99565", "#4f4c66"), ser = c("#a9a294", "#5b6275"), serS = c("#837c70", "#3f4559");
      o = K.sky(N ? [[0, "#0c1c30"], [0.5, "#1c3a50"], [0.75, "#3f5a6c"], [1, "#7c7078"]] : [[0, "#aacfd8"], [0.38, "#e2ebe2"], [0.64, "#fcecc9"], [1, "#f7cfa0"]]) + (N ? K.estrellas(rnd) : "");
      o += N ? C(120, 200, 13, "#fdf1cf") : C(120, 208, 17, "#fff5da") + C(120, 208, 30, "#fff5da", 'opacity=".45"');
      // las colinas del otro lado del Arno, con San Miniato
      o += p("M0 226Q50 206 100 214T200 204T310 210T430 198V262H0z", c("#a9bcc0", "#2f4d63")) + p("M0 238Q40 218 88 222T186 230T300 222T430 226V270H0z", c("#94a886", "#2b4a56"));
      o += R(62, 212, 13, 10, mar) + p("M60.5 212.5l8-5.5 8 5.5z", mar) + R(65, 216, 2, 6, verde) + R(70, 216, 2, 6, verde) + R(78, 208, 5, 15, pie);
      for (i = 0; i < 14; i++) { x = [38, 44, 50, 56, 88, 94, 150, 157, 206, 214, 222, 384, 392, 414][i]; o += p("M" + x + " " + (i > 10 ? 216 : 214) + "q3 8 1 14h-2.6q-1.4-7 1.6-14z", c("#56704c", "#1f3a44")); }
      // las casas, de atrás para adelante; el río se ve entre medio
      var casas = function (y0, x0, x1, s, n) {
        var q = "", h, k, g; x = x0;
        while (x < x1) {
          w = (9 + rnd() * 8) * s; h = (7 + rnd() * 6) * s; y = y0 - h + rnd() * 2; k = Math.floor(rnd() * 5); g = rnd();
          q += R(f(x), f(y), f(w), f(h + 9 * s), c(["#f3dcb4", "#e8c491", "#fbeed6", "#eed0a4", "#dfb684"][k], ["#5d6078", "#54566f", "#6a6d84", "#5a5a74", "#4b4e68"][k]));
          q += g < 0.6 ? p("M" + f(x - s) + " " + f(y + 0.6) + "L" + f(x + s * 1.4) + " " + f(y - 3.6 * s) + "H" + f(x + w - s * 1.4) + "L" + f(x + w + s) + " " + f(y + 0.6) + "z", g < 0.3 ? teja : c("#cc6f48", "#784652")) : p("M" + f(x - s) + " " + f(y + 0.6) + "L" + f(x + w / 2) + " " + f(y - 4 * s) + "L" + f(x + w + s) + " " + f(y + 0.6) + "z", tejaS);
          for (j = 0; j < n; j++) q += R(f(x + w * (0.18 + j * 0.62 / n)), f(y + 3 * s), f(1.9 * s), f(2.6 * s), N ? (rnd() > 0.45 ? luz : "#2a334b") : "#8a6547");
          x += w - 0.5;
        }
        return q;
      };
      o += p("M0 240Q90 232 200 237T430 233V250H0z", c("#8fbccb", "#3d6480")) + p("M0 243Q90 236 200 240T430 236V238.5Q300 242 200 242.5T0 246z", c("#cfe4e6", "#7d9fb4"), 'opacity=".8"');
      o += casas(245, -4, 432, 0.72, 2);
      // el puente viejo, a la izquierda
      o += '<g transform="translate(112 232)">' + R(-16, 0, 40, 9, c("#efd2a2", "#6a6580")) + p("M-18 .5L-15-3H23L26 .5z", teja) + p("M-14 9a5 4 0 0 1 10 0zM-1 9a5 4 0 0 1 10 0zM12 9a5 4 0 0 1 10 0z", c("#8fbccb", "#3d6480")) + "</g>";
      for (i = 0; i < 9; i++) if (N) o += R(-15 + i * 4.4 + 112, 235, 1.6, 2, luz);

      // el Palazzo Vecchio
      o += '<g transform="translate(-6 7)">';
      o += R(176, 220, 36, 34, pie) + R(174, 217, 40, 7, pieS) + R(174, 215, 40, 3, pie);
      for (i = 0; i < 8; i++) o += R(174.5 + i * 5.1, 212, 3.2, 3.5, pie) + p("M" + (175 + i * 5) + " 224v-3a1.9 1.9 0 0 1 3.8 0v3z", c("#7d5c3c", "#33324a"));
      for (i = 0; i < 5; i++) o += p("M" + (179.5 + i * 6.6) + " 234v-3.5a1.6 1.6 0 0 1 3.2 0v3.5z", N ? luz : osc);
      o += R(186, 188, 8, 27, pie) + R(186, 188, 2.5, 27, pieS) + R(184, 185, 12, 5, pieS) + R(186.5, 177, 7, 8, pie) + R(188.8, 179, 2.4, 5, N ? luz : osc) + p("M185.5 177.5L190 168 194.5 177.5z", tejaS) + R(184, 182.5, 2.4, 3, pie) + R(188.8, 182.5, 2.4, 3, pie) + R(193.6, 182.5, 2.4, 3, pie);
      // el Bargello y una iglesia
      o += R(142, 208, 7, 44, pieS) + R(140.5, 205, 10, 5, pie) + R(144.5, 212, 2, 5, N ? luz : osc) + R(222, 222, 8, 30, pie) + p("M220.5 222.5L226 211 231.5 222.5z", tejaS) + R(225, 225, 2.2, 5, N ? luz : osc);
      o += "</g>" + casas(253, 60, 290, 0.9, 2);

      // Santa Maria del Fiore: el campanile, la nave, la cúpula y las tribunas
      o += '<g transform="translate(80 33) scale(.86)">';
      o += '<g transform="translate(-6 0)">';
      o += R(368, 180, 15, 76, mar) + R(368, 180, 4.5, 76, marS) + R(366.5, 177, 18, 4, mar) + R(366.5, 180.5, 18, 1.3, marS);
      for (i = 0; i < 4; i++) o += R(368, 198 + i * 15, 15, 1.6, i % 2 ? c("#c58a78", "#7d5f6e") : verde) + p("M" + (i ? 371.5 : 372.5) + " " + (195.5 + i * 15) + "v-" + (i ? 7 : 10) + "q1.7-2.8 3.4 0v" + (i ? 7 : 10) + "zM" + (i ? 377 : 375.9) + " " + (195.5 + i * 15) + "v-" + (i ? 7 : 10) + "q1.7-2.8 3.4 0v" + (i ? 7 : 10) + "z", N && !i ? luz : osc);
      o += "</g>";
      o += p("M318 226H376V256H318z", mar) + p("M318 227L324 213H372L378 227z", teja) + R(318, 229, 60, 1.8, verde) + R(318, 238, 60, 1.3, verde);
      for (i = 0; i < 4; i++) o += C(338 + i * 10, 234, 2.3, N ? luz : osc, 'stroke="' + verde + '" stroke-width="1"');
      // el tambor
      o += p("M264 208H332V230H264z", mar) + p("M264 208H277V230H264z", marS) + p("M320 208H332V230H320z", c("#eee0c8", "#7f88a0")) + R(262, 205, 72, 4, mar) + R(264, 210.5, 68, 1.5, verde) + R(264, 226, 68, 1.5, verde);
      [270.5, 298.5, 326].forEach(function (g, k) { o += '<ellipse cx="' + g + '" cy="218.5" rx="' + (k === 1 ? 4.6 : 2.6) + '" ry="4.6" fill="' + (N ? luz : osc) + '" stroke="' + verde + '" stroke-width="1.6"/>'; });
      // la cúpula, con sus nervios
      o += p("M264 205C265 180 280 162 294.5 156H302.5C317 162 331 180 332 205z", teja) + p("M264 205C265 180 280 162 294.5 156H296C286 165 278 184 277 205z", tejaS) + p("M320 205C319 184 311 165 301 156H302.5C317 162 331 180 332 205z", c("#d17850", "#7e4a56"));
      for (i = 0; i < 6; i++) o += p("M" + f(279 + i * 1.4) + " " + (198 - i * 7) + "H" + f(318.5 - i * 1.6), "none", 'stroke="' + tejaS + '" stroke-width=".7" stroke-dasharray="3 1.5" opacity=".7"');
      o += p("M277 205C278 184 286 165 296 156M320 205C319 184 311 165 301 156", "none", 'stroke="' + mar + '" stroke-width="2.2"') + p("M264.8 205C266 180 281 162 294.5 156.5M331.2 205C330 180 316 162 302.5 156.5", "none", 'stroke="' + mar + '" stroke-width="1.5"');
      o += R(293, 153, 11, 3.5, mar) + R(295, 143, 7, 10, mar) + R(296, 145, 1.5, 7, N ? luz : osc) + R(299.3, 145, 1.5, 7, N ? luz : osc) + p("M294 143.5L298.5 134 303 143.5z", mar) + C(298.5, 132.5, 1.9, c("#d9a336", luz)) + R(298, 127, 1, 4, c("#d9a336", luz));
      // las tribunas, con sus medias cúpulas
      [[252, 26], [320, 26], [283, 32]].forEach(function (t) {
        x = t[0]; w = t[1];
        o += R(x, 236, w, 22, mar) + R(x, 236, w * 0.28, 22, marS) + p("M" + (x - 1) + " 236.5Q" + (x + w * 0.14) + " 223 " + (x + w / 2) + " 222 " + (x + w * 0.86) + " 223 " + (x + w + 1) + " 236.5z", teja) + p("M" + (x - 1) + " 236.5Q" + (x + w * 0.14) + " 223 " + (x + w / 2) + " 222 " + (x + w * 0.3) + " 226 " + (x + w * 0.28) + " 236.5z", tejaS) + R(x - 1, 236, w + 2, 1.8, verde);
        for (i = 0; i < 3; i++) o += p("M" + f(x + w * (0.12 + i * 0.3)) + " 250v-6q1.5-2.5 3 0v6z", N ? luz : osc);
      });
      // San Lorenzo
      o += '</g><g transform="translate(-152 4)">' + R(400, 232, 26, 20, pie) + p("M402 232C403 221 408 217 413 217S423 221 424 232z", teja) + R(411.5, 212, 3, 6, mar) + "</g>";
      o += casas(263, 128, 434, 1.05, 2) + casas(270, -6, 180, 1.05, 2) + casas(275, 170, 436, 1.25, 3);

      // la muralla y la ladera de Fiesole
      o += p("M0 272Q110 266 220 274T430 270V278Q320 284 220 280T0 279z", c("#d6b385", "#5c5872"));
      for (i = 0; i < 4; i++) { x = [30, 118, 214, 312][i]; o += R(x, 262, 9, 19, c("#dfc095", "#68647e")) + R(x - 1, 260, 11, 3.5, pieS) + R(x + 3.5, 267, 2, 4, N ? luz : osc); }
      o += p("M0 279Q110 274 220 281T430 277V342H0z", c("#a9b26a", "#33505a")) + p("M0 296Q90 276 190 296T330 312V342H0z", c("#8b9c55", "#2a454f")) + p("M120 342Q210 306 330 296T430 290V342z", c("#c0b872", "#3d5a5f"));
      for (i = 0; i < 26; i++) { x = 100 + rnd() * 250; y = 284 + rnd() * 12; o += C(f(x), f(y), f(2.6 + rnd() * 2), c(["#8d9f6b", "#a4b385", "#74895a"][i % 3], ["#3a5b5c", "#4a6b68", "#2d4b50"][i % 3])) + R(f(x - 0.5), f(y + 2), 1, 4, c("#75583c", "#262f3e")); }
      // la senda
      o += p("M262 285Q214 292 222 304T166 342H206Q250 316 238 304T268 287z", c("#f0dbb0", "#747b88"));

      // los cipreses
      var cip = function (x, y, h) { w = h * 0.115; return '<ellipse cx="' + (x + 4) + '" cy="' + y + '" rx="' + f(w * 1.6) + '" ry="2.5" fill="#1d160c" opacity=".2"/>' + R(x - 1.5, y - 8, 3, 9, c("#6b4a32", "#262838")) + p("M" + x + " " + (y - h) + "C" + f(x + w * 0.8) + " " + f(y - h * 0.7) + " " + f(x + w * 1.4) + " " + f(y - h * 0.25) + " " + f(x + w * 0.6) + " " + (y - 5) + "Q" + x + " " + (y - 2) + " " + f(x - w * 0.6) + " " + (y - 5) + "C" + f(x - w * 1.4) + " " + f(y - h * 0.25) + " " + f(x - w * 0.8) + " " + f(y - h * 0.7) + " " + x + " " + (y - h) + "z", c("#3f5a38", "#17303a")) + p("M" + x + " " + (y - h) + "C" + f(x + w * 0.8) + " " + f(y - h * 0.7) + " " + f(x + w * 1.4) + " " + f(y - h * 0.25) + " " + f(x + w * 0.6) + " " + (y - 5) + "Q" + f(x + w * 0.5) + " " + f(y - h * 0.5) + " " + x + " " + (y - h) + "z", c("#5d7a48", "#29484c")) + p("M" + f(x - w * 0.5) + " " + (y - 12) + "q-1.5-" + f(h * 0.2) + " 1-" + f(h * 0.4) + "M" + f(x + w * 0.1) + " " + (y - 18) + "q0-" + f(h * 0.2) + " 1-" + f(h * 0.35), "none", 'stroke="' + c("#2f4729", "#10242e") + '" stroke-width="1.2" stroke-linecap="round"'); };
      o += cip(66, 302, 70) + cip(18, 316, 112) + cip(45, 322, 98) + cip(88, 312, 56) + cip(110, 306, 42);

      // la terraza: el parapeto de piedra serena
      o += '<g transform="translate(0 -8)">' + p("M280 352V320L430 312V352z", c("#cdbb98", "#5f6578"));
      o += p("M272 322L430 314V320L272 329z", serS);
      for (i = 0; i < 12; i++) { x = 284 + i * 13; y = 321 - i * 0.6; o += p("M" + x + " " + y + "h6q-2.6 4 1 9-3 3-1 6h-6q2-3-1-6 3.6-5 1-9z", c("#d8cfbd", "#7b8296")) + p("M" + (x + 4) + " " + y + "h2q-2.6 4 1 9-3 3-1 6h-2q1-3 0-6 2-5 0-9z", ser); }
      o += p("M270 312L430 304V312L270 321z", c("#e6dfd0", "#8e95a8")) + p("M270 318L430 309V312L270 321z", ser);
      o += R(271, 319, 13, 26, c("#d8cfbd", "#7b8296")) + R(271, 319, 4, 26, ser);
      // la esfera armilar
      var or = c("#b5862c", "#d9b664"), orS = c("#7d5a1a", "#96793c");
      o += '<g transform="translate(398 278)">' + p("M-10 31Q-3 28-2 20H2Q3 28 10 31z", orS) + C(0, 0, 19, "none", 'stroke="' + or + '" stroke-width="2.6"') + '<g transform="rotate(-24)"><ellipse rx="19" ry="6" fill="none" stroke="' + or + '" stroke-width="2.6"/><ellipse rx="16.5" ry="4" cy="-8" fill="none" stroke="' + orS + '" stroke-width="1.3"/><ellipse rx="16.5" ry="4" cy="8" fill="none" stroke="' + orS + '" stroke-width="1.3"/><ellipse rx="7" ry="19" fill="none" stroke="' + orS + '" stroke-width="1.6"/>' + R(-0.7, -25, 1.4, 50, or) + "</g>" + C(0, 0, 4, c("#2f6a72", "#6fb0b4")) + p("M-19 0h38", "none", 'stroke="' + orS + '" stroke-width="1.2"') + "</g>";
      // un libro abierto y un farol
      o += p("M352 311L354 306Q361 303 366 306.5 372 302.5 379 304.5L380 309.5z", mar) + p("M366 306.5L366 310.3", "none", 'stroke="' + serS + '" stroke-width="1"');
      if (N) o += '<radialGradient id="e4-luz"><stop stop-color="#ffd37a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd37a" stop-opacity="0"/></radialGradient>' + C(340, 298, 26, "url(#e4-luz)") + R(335.5, 292, 9, 14, "#3b2f26") + R(337, 294, 6, 10, luz) + p("M335 292l5-5 5 5z", "#3b2f26");
      // quien dibuja, y quien mira
      o += '<g transform="translate(306 316)">' + p("M-6 0Q-7-14-4-19Q0-22 4-19 7-12 6 0z", c("#8c3b2e", "#7c4148")) + p("M3-17L15-15.5 14-13 2-12z", c("#8c3b2e", "#7c4148")) + C(15, -14.5, 1.5, c("#d79f77", "#a98074")) + C(0, -24.5, 3.9, c("#d79f77", "#a98074")) + p("M-4.2-24Q-5-30 0-29.6 5-29.5 4-26 0-27-1.5-22-3.5-21-4.2-24z", c("#2f5a5a", "#3f6e74")) + p("M14-24L27-26 29-6 16-5z", c("#fffaf0", "#c3c0c8")) + p("M16-8L22-19 28-9M22-19V-7M16-14.5L28-16", "none", 'stroke="' + c("#a88532", "#6b6258") + '" stroke-width=".9"') + p("M18-5L14 2M25-6L30 1", "none", 'stroke="#5a4031" stroke-width="1.5"') + "</g>";
      o += '<g transform="translate(286 319)">' + p("M-6 0Q-7-12-4-19 0-22 4-19 7-12 7 0z", c("#2f5a5a", "#3b666e")) + p("M-5-14Q0-10 5-15L6-9Q0-6-6-9z", c("#d9b25a", "#b3945a")) + C(0.5, -24, 3.8, c("#d79f77", "#a98074")) + p("M-3.8-22Q-5-29 .5-28.6 4.5-28.4 4-25.5 0-26.5-1-20.5-3-19-3.8-22z", c("#5a3524", "#33283a")) + "</g></g>";
      return o;
    },

    // un tondo de cerámica: la guirnalda de hojas y frutas y el esmalte azul
    nodo: function (K, k, st) {
      var ac = st === "ac", ya = st === "ya", s = ac ? 92 : 66, h = s / 2, n = ac ? 18 : 14, r = h - 6;
      var o = K.C(0, 4, h + 1, "#1d140c", 'opacity=".26"') + K.C(0, 0, h, ya ? "#234444" : "#e9e0cf", 'stroke="' + (ya ? "#8fb0a8" : "#8c3b2e") + '" stroke-width="1.5"') + K.C(0, 0, r, "none", 'stroke="' + (ya ? "#2f6a5a" : "#6f8a42") + '" stroke-width="9"');
      o += K.rueda(r, n, function (a, x, y, i) {
        var q = '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3).toFixed(1) + ')">' + K.p("M-5 4Q-6-3 0-7 0 1-5 4zM5 4Q6-3 0-7 0 1 5 4z", ya ? "#4f8f78" : "#405f28");
        return q + (i % 2 ? "" : K.C(0, 1, ac ? 3.6 : 2.8, ya ? "#cfe0d0" : ["#d9a336", "#b2442f", "#e8c25a"][(i / 2) % 3])) + "</g>";
      });
      o += K.C(0, 0, h - 13, ac ? "#2b5f86" : ya ? "#2f5a5a" : "#fffaf0", 'stroke="' + (ac ? "#fffaf0" : ya ? "#cfe0d0" : "#2f5a5a") + '" stroke-width="' + (ac ? 2.6 : 1.8) + '"');
      return { s: s, svg: o, color: ac || ya ? "#fff" : "#702f25", ico: ac ? 37 : 26, dy: 0 };
    },

    // ladrillos en espina de pez, entre dos cordones de piedra serena
    via: function (K, V, N) {
      var r = K.azar(1420), o = V.trazo(N ? "#4e5566" : "#a39b8c", V.hw * 2 + 7) + V.trazo(N ? "#7a8194" : "#cfc6b4", V.hw * 2 + 4) + V.trazo(N ? "#3a211c" : "#efd9b8", V.hw * 2 - 1), s, j, P = 8.6, col = N ? ["#8e4c38", "#7d4131", "#9b5a42"] : ["#c0633f", "#b25535", "#cd7650"];
      // cuatro calles de ladrillos inclinados, una para cada lado
      for (s = -10; s < V.len; s += P) for (j = 0; j < 4; j++) {
        var u0 = -V.hw + 1 + j * 9, u1 = u0 + 8.2, d = j % 2 ? 9 : 0, e = 9 - d;
        if (s < 0 || s + 18 > V.len) continue;
        o += '<path d="M' + V.linea([V.at(s + d, u0), V.at(s + e, u1), V.at(s + e + P - 1.3, u1), V.at(s + d + P - 1.3, u0)]) + 'z" fill="' + col[Math.floor(r() * 3)] + '"/>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
