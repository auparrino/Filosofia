/*
 * El paisaje de la época 10, Asia oriental: montañas de tinta que se pierden en
 * la niebla, una cascada, un pabellón sobre el lago y un pino viejo; en un
 * rincón, el sello rojo.  El camino es de arena rastrillada con piedras para
 * pisar; cada paso, un círculo de un solo trazo de pincel, y el que toca, un
 * sello.  (docs/js/camino.js: qué trae.)
 */
(function (root) {
  "use strict";
  (root.ESCENAS = root.ESCENAS || {})[10] = {
    borde: "M0 0H430V322C384 338 350 316 300 325S214 342 150 331 58 322 0 335z",
    desde: 0.56,
    franja: 200,
    hero: function (K, N) {
      var p = K.p, C = K.C, R = K.R, rnd = K.azar(888), i, o = "",
        c = function (d, n) { return N ? n : d; },
        nie = c("#f1ede1", "#46565f"), tin = c("#23282b", "#0c1115"), rojo = c("#b3261e", "#b8443a"), luz = "#ffd48a";
      o += K.sky(N ? [[0, "#10161c"], [0.5, "#23303a"], [0.8, "#46565f"], [1, "#46565f"]] : [[0, "#f6f3ea"], [0.5, "#f3efe4"], [0.8, "#ece7d8"], [1, "#e4dfce"]]) + (N ? K.estrellas(rnd) : "");
      // cada capa nace oscura en la cresta y abajo se hace niebla
      o += "<defs>" + [["a", c("#b9c1c0", "#35454f"), 0.75], ["b", c("#8f9c9e", "#2a3943"), 0.9], ["c", c("#5e6d71", "#1b272f"), 0.95], ["d", c("#363f43", "#111a20"), 1]].map(function (g) {
        return '<linearGradient id="e10-' + g[0] + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + g[1] + '" stop-opacity="' + g[2] + '"/><stop offset=".45" stop-color="' + g[1] + '" stop-opacity="' + g[2] * 0.72 + '"/><stop offset="1" stop-color="' + g[1] + '" stop-opacity="0"/></linearGradient>';
      }).join("") + "</defs>";
      o += N ? C(354, 100, 19, "#f6efd8") + C(354, 100, 32, "#f6efd8", 'opacity=".14"') : C(354, 100, 17, "#c23a2e", 'opacity=".92"');
      // pinceladas que bajan de la cresta
      var trazos = function (P, n, f, w) {
        var q = "", k, t, a, b, x, y, m;
        for (k = 0; k < n; k++) {
          t = rnd() * (P.length - 1.01); a = P[Math.floor(t)]; b = P[Math.floor(t) + 1]; t -= Math.floor(t); x = a[0] + (b[0] - a[0]) * t; y = a[1] + (b[1] - a[1]) * t + 2 + rnd() * 26; m = b[1] > a[1] ? 1 : -1;
          q += "M" + x.toFixed(1) + " " + y.toFixed(1) + "q" + (m * (1 + rnd() * 2)).toFixed(1) + " " + (6 + rnd() * 6).toFixed(1) + " " + (m * (2 + rnd() * 5)).toFixed(1) + " " + (14 + rnd() * 20).toFixed(1);
        }
        return p(q, "none", 'stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" opacity=".45"');
      };
      o += p("M-4 270V236c12-10 20-24 32-26 14 0 16 16 26 18 12 0 16-22 30-26 16 2 18 24 32 28 10 0 14-10 22-10 16 4 22 26 40 50z", "url(#e10-a)");
      o += p("M150 272c10-26 22-28 30-46 6-14 12-26 22-28 12 2 14 18 20 26 6 4 10-4 14-14 5-12 10-22 18-22 12 2 14 20 20 32 8 14 22 24 34 52z", "url(#e10-b)");
      o += p("M386 282c4-50 10-110 20-140 6-26 14-46 30-50v190z", "url(#e10-b)") + p("M288 278c8-20 14-26 20-44 4-18 14-20 18-32 4-20 12-22 16-40 4-22 12-36 24-42 12-2 18 12 22 28 4 18 14 20 18 38 6 20 18 26 28 52v40z", "url(#e10-c)");
      o += trazos([[310, 232], [326, 204], [342, 164], [364, 122], [386, 146], [404, 184], [428, 226]], 42, tin, 1.300) + trazos([[158, 254], [180, 226], [202, 200], [222, 224], [252, 190], [272, 218], [300, 254]], 26, c("#5e6d71", "#16222a"), 1.100);
      // la cascada
      o += p("M356 176q-3 26 2 46t-2 48h13q4-26-1-48t0-46z", c("#fbf9f2", "#8fa3ac"), 'opacity=".95"') + p("M360 180q-2 24 2 44t-1 42M365 184q-1 22 1 40", "none", 'stroke="' + c("#a9b5b5", "#46565f") + '" stroke-width="1"');
      // el lago y la niebla
      o += R(0, 262, 430, 80, c("#dfe0d6", "#2c3b45")) + '<defs><linearGradient id="e10-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + nie + '" stop-opacity="0"/><stop offset=".5" stop-color="' + nie + '"/><stop offset="1" stop-color="' + nie + '" stop-opacity="0"/></linearGradient></defs>' + R(0, 232, 430, 58, "url(#e10-n)");
      [[40, 236, 74], [178, 246, 60], [310, 248, 58], [398, 238, 52], [120, 226, 40]].forEach(function (q) { o += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="5" fill="' + nie + '" opacity=".75"/>'; });
      for (i = 0; i < 22; i++) o += R((rnd() * 410).toFixed(0), (276 + rnd() * 54).toFixed(1), (12 + rnd() * 34).toFixed(0), 1.200, c("#8f9c9e", "#6d828d"), 'rx=".6" opacity="' + (0.25 + rnd() * 0.35).toFixed(2) + '"');
      if (N) for (i = 0; i < 7; i++) o += R(346 - i * 1.500 + rnd() * 4, 288 + i * 5, 16 + rnd() * 10, 1.600, "#f6efd8", 'rx=".8" opacity=".45"');
      // la orilla de la derecha y el puente
      o += p("M330 296c6-12 16-10 22-16 10-8 22-4 32-10 14-6 30-8 50-6v36c-30 6-74 6-104-4z", c("#4a5558", "#121b21")) + p("M330 296c6-12 16-10 22-16 10-8 22-4 32-10 14-6 30-8 50-6v7c-40 0-72 12-104 25z", c("#6e7a74", "#1f2c33"));
      o += p("M276 283q32-22 66 1v4q-34-20-66 0z", c("#6a4334", "#2a2324")) + p("M278 274q31-20 62 2M282 281v-9M294 275v-9M308 272v-9M322 274v-9M336 281v-9", "none", 'stroke="' + rojo + '" stroke-width="1.600"') + p("M282 291q26-9 54 1", "none", 'stroke="' + c("#8f9c9e", "#1b272f") + '" stroke-width="1.500" opacity=".6"');
      // quien cruza, con su bastón
      o += p("M312 272l1.500-10q2-2 4 0l1.800 10z", c("#36545f", "#7d97a3")) + C(315.500, 259.500, 2, c("#6b4a38", "#8f7263")) + p("M310.500 259.500q5-5 10 0z", c("#a68a4c", "#a68a4c")) + p("M309.500 272l1-13", "none", 'stroke="#4a3527" stroke-width="1"');
      // la roca del pabellón
      o += p("M190 298c4-10 14-10 18-18 8-6 18-4 26-6h34c10 0 16 6 20 14 4 4 4 6 4 10-30 8-74 8-102 0z", c("#3b4447", "#0f171c")) + p("M206 283c8-9 18-7 28-9h34c8 0 14 4 18 9-26-5-56-5-80 0z", c("#7b8779", "#2a3a3c")) + trazos([[204, 286], [222, 282], [250, 282], [276, 284]], 12, c("#1a1b1c", "#33444b"), 1.200) +
        '<ellipse cx="240" cy="303" rx="54" ry="2.500" fill="' + c("#8f9c9e", "#16222a") + '" opacity=".55"/>';
      // el pabellón
      var teja = c("#39464a", "#1c282f"), teja2 = c("#5f6f73", "#32444d");
      if (N) o += C(248, 258, 30, luz, 'opacity=".18"');
      o += R(224, 270, 50, 5, c("#cfc9b8", "#5d6668")) + R(229, 246, 40, 24, c("#efe9da", luz), 'opacity="' + c(0.55, 0.75) + '"');
      [228, 240, 255, 267].forEach(function (x) { o += R(x, 245, 2.800, 25, rojo); });
      o += R(228, 262, 14, 1.500, rojo) + R(256, 262, 13, 1.500, rojo) + R(228, 266, 14, 1.500, rojo) + R(256, 266, 13, 1.500, rojo) + R(227, 244, 44, 3, c("#7d2a22", "#5a2723"));
      o += p("M214 243c10-1 16-5 20-12h30c4 7 10 11 20 12-2 2-5 3-8 3h-54c-3 0-6-1-8-3z", teja) + R(236, 224, 26, 8, rojo) + p("M226 225c8-1 14-6 21-15h4c7 9 13 14 21 15-2 2-4 2.500-6 2.500h-34c-2 0-4-.5-6-2.500z", teja) + p("M242 212L236 226M247 210v16M251 210v16M256 212l6 14M236 232l-9 12M243 232l-4 12M255 232l4 12M262 232l9 12", "none", 'stroke="' + teja2 + '" stroke-width="1.100"') + C(249, 208, 2.600, c("#a68a4c", "#c9a75c"));
      o += p("M221 245v4M277 245v4", "none", 'stroke="' + teja + '"') + [221, 277].map(function (x) { return (N ? C(x, 252, 8, "#ff9d5c", 'opacity=".35"') : "") + '<ellipse cx="' + x + '" cy="252" rx="2.600" ry="3.300" fill="' + c("#b3261e", "#ffb46b") + '"/>'; }).join("");
      // un bote, y las grullas
      o += '<g transform="translate(150 308)">' + p("M-26-2q26 9 54-3-6 9-14 10h-26q-9-1-14-7z", tin) + p("M-8 1v-7q8-7 17 0v6z", c("#a68a4c", "#5d5236")) + p("M18 0l1-9q1.500-2 3.500 0l1.500 8z", c("#626260", "#7d8b90")) + C(20.800, -11, 1.900, c("#6b4a38", "#8f7263")) + p("M16-11q5-5 10 0z", c("#a68a4c", "#8a7340")) + p("M27-24L22 8", "none", 'stroke="' + tin + '" stroke-width="1.100"') + "</g>" + R(128, 316, 46, 1.500, tin, 'opacity=".25" rx=".7"');
      o += K.pajaro(292, 192, 0.7, c("#4b5558", "#9fb0b8")) + K.pajaro(306, 199, 0.55, c("#4b5558", "#9fb0b8")) + K.pajaro(280, 200, 0.5, c("#4b5558", "#9fb0b8"));
      // el pino en su peña
      o += p("M-4 342V288c10-6 18-4 28 0 14 0 24 8 36 10 14 2 22 10 34 16 8 6 16 10 22 28z", c("#2b3235", "#0a1014")) + p("M-4 288c10-6 18-4 28 0 14 0 24 8 36 10 14 2 22 10 34 16-34-10-66-16-98-18z", c("#66745c", "#23332f")) + trazos([[2, 300], [30, 302], [60, 310], [90, 322]], 16, c("#6d7a7c", "#2b3a42"), 1.300);
      o += p("M22 296c10-16 0-28 6-42 4-12 16-14 26-22 8-8 18-10 30-10l1 3c-12 2-20 6-26 13-8 8-20 12-22 22-2 12 8 22 0 38z", c("#4a3a30", "#171517")) + p("M36 246c-8-8-18-8-28-8v-2.500c12-2 24 0 32 8zM62 232c10 4 22 4 34 10l-1 2.500c-14-4-26-3-36-8zM32 268c12-6 24-6 36-4v2.500c-12-1-22 2-34 7z", c("#4a3a30", "#171517"));
      var copa = function (x, y, w) {
        var q = "", k, a = c(["#3b4a3c", "#5c7350", "#7d9069"], ["#13201f", "#22342f", "#355048"]);
        q += p("M" + (x - w) + " " + y + "q" + w * 0.1 + "-9 " + w * 0.5 + "-8 " + w * 0.2 + "-7 " + w * 0.6 + "-5 " + w * 0.5 + "-1 " + w * 0.6 + " 6 " + w * 0.3 + " 1 " + w * 0.3 + " 7q-" + w + " 5-" + w * 2 + " 0z", a[0]) + p("M" + (x - w * 0.8) + " " + (y - 2) + "q" + w * 0.2 + "-7 " + w * 0.5 + "-6 " + w * 0.3 + "-6 " + w * 0.6 + "-3 " + w * 0.3 + " 0 " + w * 0.5 + " 6-" + w * 0.8 + " 2-" + w * 1.600 + " 3z", a[1]);
        for (k = 0; k < w * 1.100; k++) { var u = x + (rnd() - 0.5) * w * 1.700, v = y - 1 - rnd() * 9 * (1 - Math.abs(u - x) / w); q += "<path d=\"M" + u.toFixed(1) + " " + v.toFixed(1) + "l-2.500-4M" + u.toFixed(1) + " " + v.toFixed(1) + "v-5M" + u.toFixed(1) + " " + v.toFixed(1) + 'l2.500-4" stroke="' + a[k % 3 ? 2 : 0] + '" stroke-width=".9"/>'; }
        return q;
      };
      o += copa(6, 240, 20) + copa(84, 226, 26) + copa(50, 217, 22) + copa(98, 246, 19) + copa(68, 267, 17);
      // el sello
      return o + '<g transform="translate(400 304)">' + R(-9, -9, 18, 18, rojo, 'rx="2"') + p("M0-5.500V4.500M-5.500-1V4.500H5.500V-1", "none", 'stroke="#fbf6ea" stroke-width="1.900"') + "</g>";
    },
    nodo: function (K, k, st) {
      var s = st === "ac" ? 90 : 66, h = s / 2, o, a = [], b = [], i, t, r = h - 8, g, w;
      if (st === "ac") {   // el sello, de bordes un poco gastados
        o = p("M-37-40q18-3 38-1t37-1q4 1 4 6-2 18 0 36t0 36q0 5-6 5-18-2-36 0t-35 0q-6 0-6-6 2-18 0-36t-1-34q0-5 5-5z", "#1a1b1c", 'opacity=".22" transform="translate(0 4)"') + p("M-37-40q18-3 38-1t37-1q4 1 4 6-2 18 0 36t0 36q0 5-6 5-18-2-36 0t-35 0q-6 0-6-6 2-18 0-36t-1-34q0-5 5-5z", "#a8241c") +
          p("M-33-34q33-2 67 0-2 34 0 67-34 2-68 0 2-34 1-67z", "none", 'stroke="#fbf3e2" stroke-width="2.200"') + p("M-26-27h9M-26-27v9M26-27h-9M26-27v9M-26 27h9M-26 27v-9M26 27h-9M26 27v-9", "none", 'stroke="#fbf3e2" stroke-width="2.200" stroke-linecap="round"');
        return { s: s, svg: o, color: "#ffffff", ico: 36, dy: 0 };
      }
      // el círculo: un trazo que se afina
      for (i = 0; i <= 40; i++) { t = i / 40; g = 2.1 + t * 5.85; w = (st ? 3.4 : 2.700) * Math.sin(Math.PI * Math.min(1, t * 1.150 + 0.12)) + 0.6 + (i % 3) * 0.12; a.push(((r + w) * Math.cos(g)).toFixed(1) + " " + ((r + w * 0.8) * Math.sin(g)).toFixed(1)); b.push(((r - w) * Math.cos(g)).toFixed(1) + " " + ((r - w) * Math.sin(g)).toFixed(1)); }
      o = K.C(0, 3, h - 2, "#1a1b1c", 'opacity=".2"') + K.C(0, 0, h - 2, st ? "#2b3235" : "#fcfbf7") + (st ? "" : K.C(0, 0, h - 2, "none", 'stroke="#c9c4b4" stroke-width="1.200"')) + '<path d="M' + a.join("L") + "L" + b.reverse().join("L") + 'z" fill="' + (st ? "#e9e2cf" : "#4a5558") + '"/>';
      return { s: s, svg: o, color: st ? "#fff" : "#1a1b1c", ico: 25, dy: 0 };
      function p(d, f, e) { return K.p(d, f, e); }
    },
    via: function (K, V, N) {
      var at = V.at, J = V.linea, rnd = K.azar(17), o = V.trazo(N ? "#1b262d" : "#a9a493", V.hw * 2 + 5) + V.trazo(N ? "#4c5a61" : "#ebe6d7", V.hw * 2), d = "", s, u, l, k, q, z, g, r, t, m;
      // la arena, rastrillada a lo largo
      for (u = -15; u <= 15; u += 5) { l = []; for (s = 0; s <= V.len; s += 5) l.push(at(s, u)); d += "M" + J(l); }
      o += '<path d="' + d + '" fill="none" stroke="' + (N ? "#36444b" : "#cdc6b2") + '" stroke-width="1.300"/>';
      // las piedras, una a cada lado, con su onda alrededor
      for (s = 12, k = 0; s < V.len - 6; s += 25 + rnd() * 5, k++) {
        m = at(s, (k % 2 ? 6 : -6) + rnd() * 2 - 1); z = at(s + 2, (k % 2 ? 6 : -6)); g = Math.atan2(z[1] - at(s - 2, k % 2 ? 6 : -6)[1], z[0] - at(s - 2, k % 2 ? 6 : -6)[0]) * 57.3; q = "";
        for (t = 0; t < 8; t++) { r = 9.500 + rnd() * 2; l = t * 0.785; q += (t ? "L" : "M") + (Math.cos(l) * r * 1.080).toFixed(1) + " " + (Math.sin(l) * r * 0.86).toFixed(1); }
        l = (N ? ["#7d8b90", "#6d7b80", "#8a9698"] : ["#7b8587", "#8f9896", "#6b7678"])[k % 3];
        o += '<g transform="translate(' + m[0].toFixed(1) + " " + m[1].toFixed(1) + ") rotate(" + g.toFixed(0) + ')"><ellipse rx="14" ry="11.500" fill="' + (N ? "#4c5a61" : "#ebe6d7") + '" stroke="' + (N ? "#36444b" : "#cdc6b2") + '" stroke-width="1.300"/><path d="' + q + 'z" fill="' + (N ? "#1b262d" : "#4a5558") + '" stroke="' + (N ? "#1b262d" : "#4a5558") + '" stroke-width="3" stroke-linejoin="round" transform="translate(0 1.500)"/><path d="' + q + 'z" fill="' + l + '" stroke="' + l + '" stroke-width="3" stroke-linejoin="round"/><path d="M-6-3q4-3 9-2M-3 3q4 1 7-1" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.300" stroke-linecap="round"/></g>';
      }
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
