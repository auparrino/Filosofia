/*
 * Ágora — el camino de la semana: el paisaje de arriba y el sendero con sus
 * pasos.  Viene de la 4.0 de La Via (docs/js/camino.js de ese repo), con un
 * paisaje por época en vez de uno por idioma.
 *
 *   Camino.trae(era, estación)        baja docs/escenas/eN.js y docs/laminas/estN.js (una promesa)
 *   Camino.lamina(semana, {night, muda})   la lámina redonda de la semana (html)
 *   Camino.hero({era, week, av, title, kick, night, extra})   el paisaje con el título (html)
 *   Camino.franja({era, night})       el mismo paisaje en una tira (html)
 *   Camino.sendero(era, nodos, {w, night})   el camino con sus pasos (html)
 *
 * Una escena (ESCENAS[N]) trae: borde (el recorte de abajo del paisaje),
 * desde (de dónde sale el camino, 0 a 1), franja (la altura de la tira),
 * hero(K, noche), nodo(K, clave, estado) y via(K, V, noche).
 */
(function (root) {
  "use strict";
  root.ESCENAS = root.ESCENAS || {};
  root.LAMINAS = root.LAMINAS || {};

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }

  // What the landscapes share.
  var kit = {
    R: function (x, y, w, h, f, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (e || "") + "/>"; },
    p: function (d, f, e) { return '<path d="' + d + '" fill="' + f + '" ' + (e || "") + "/>"; },
    C: function (x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (e || "") + "/>"; },
    // the same numbers every time: a landscape does not change from one visit to the next
    azar: function (z) { return function () { z = (z * 16807) % 2147483647; return z / 2147483647; }; },
    sky: function (a) {
      return '<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">' + a.map(function (v) { return '<stop offset="' + v[0] + '" stop-color="' + v[1] + '"/>'; }).join("") +
        '</linearGradient></defs><rect width="430" height="342" fill="url(#cielo)"/>';
    },
    estrellas: function (rnd) {
      for (var q = "", i = 0; i < 46; i++) q += kit.C((rnd() * 430).toFixed(0), (14 + rnd() * 170).toFixed(0), (0.6 + rnd() * 1.1).toFixed(1), "#fff", 'opacity="' + (0.35 + rnd() * 0.6).toFixed(2) + '"');
      return q;
    },
    // seagulls, storks or parrots, far away
    pajaro: function (x, y, s, f) {
      return '<path d="M' + -8 * s + " " + -3 * s + "Q" + -3 * s + " " + -6 * s + " 0 0Q" + 3 * s + " " + -6 * s + " " + 8 * s + " " + -3 * s + '" transform="translate(' + x + " " + y + ')" fill="none" stroke="' + f + '" stroke-width="' + 1.8 * s + '" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    // a string with something hanging from it (lights, pennants), from a to b, sagging
    cuerda: function (a, b, cae, n, hilo, f) {
      var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + cae * 2], q = '<path d="M' + a.join(" ") + "Q" + m.join(" ") + " " + b.join(" ") + '" fill="none" stroke="' + hilo + '" stroke-width="1.4"/>';
      for (var i = 1; i < n; i++) {
        var t = i / n, u = 1 - t;
        q += '<g transform="translate(' + (u * u * a[0] + 2 * u * t * m[0] + t * t * b[0]).toFixed(1) + " " + (u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]).toFixed(1) + ')">' + f(i) + "</g>";
      }
      return q;
    },
    rueda: function (r, n, f) {
      for (var q = "", i = 0; i < n; i++) { var a = (i / n) * 2 * Math.PI; q += f(a, Math.cos(a) * r, Math.sin(a) * r, i); }
      return q;
    }
  };

  /* A curve through the steps, as points every couple of pixels: the paving
     of each scene is laid along it (no DOM: it is also tested in node). */
  function curva(P, W, desde) {
    var pts = [], seg = [], d, sx = W * (desde == null ? 0.5 : desde), i, a, b, m, e;
    seg.push([[sx, -120], [sx, 30], [P[0][0], -10], P[0]]);   // from under the landscape
    for (i = 1; i < P.length; i++) {
      a = P[i - 1]; b = P[i]; m = (a[1] + b[1]) / 2; e = (b[1] - a[1]) * 0.2;
      seg.push([a, [a[0], m + e], [b[0], m - e], b]);
    }
    d = "M" + seg[0][0].join(" ") + seg.map(function (s) { return "C" + s[1].join(" ") + " " + s[2].join(" ") + " " + s[3].join(" "); }).join("");
    seg.forEach(function (s, k) {
      for (var j = k ? 1 : 0; j <= 90; j++) {
        var t = j / 90, u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
        pts.push([0, 1].map(function (x) { return c[0] * s[0][x] + c[1] * s[1][x] + c[2] * s[2][x] + c[3] * s[3][x]; }));
      }
    });
    var acc = [0];
    for (i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var len = acc[acc.length - 1], hint = 0;
    return {
      d: d, len: len, hw: 19,
      // the point at a distance along the path, moved «off» to its side
      at: function (s, off) {
        s = Math.max(0, Math.min(len, s));
        if (acc[hint] > s) hint = 0;
        while (hint < acc.length - 2 && acc[hint + 1] < s) hint++;
        var p0 = pts[hint], p1 = pts[hint + 1], l = acc[hint + 1] - acc[hint] || 1, t = (s - acc[hint]) / l;
        var x = p1[0] - p0[0], y = p1[1] - p0[1], h = Math.hypot(x, y) || 1;
        return [p0[0] + x * t - (y / h) * off, p0[1] + y * t + (x / h) * off];
      },
      linea: function (a) { return a.map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join("L"); },
      trazo: function (c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" ' + (x || "") + "/>"; }
    };
  }

  function nodo(Es, k, st) {
    var n = Es.nodo(kit, k, st), h = n.s / 2, ico = root.Iconos.dibujo(st === "ya" ? "ok" : k);
    return '<svg width="' + n.s + '" height="' + n.s + '" viewBox="' + -h + " " + -h + " " + n.s + " " + n.s + '" aria-hidden="true">' + n.svg +
      '<g style="color:' + n.color + '" transform="translate(' + -n.ico / 2 + " " + (-n.ico / 2 + (n.dy || 0)) + ") scale(" + n.ico / 24 + ')"><g class="ico">' + ico + "</g></g></svg>";
  }

  /* nodos: [{key, st: "ya" | "ac" | "", title, sub, href, btn, opt}]; the
     current one is bigger and brings its button. */
  function sendero(era, nodos, o) {
    var W = o.w || 390, G = 122, Es = root.ESCENAS[era], Y;
    var ac = nodos.map(function (n) { return n.st; }).indexOf("ac");
    Y = ac === 0 ? 96 : 62;
    var P = nodos.map(function (n, i) {
      if (i) Y += i === ac ? G + 44 : ac >= 0 && i === ac + 1 ? G + 74 : G;
      return [i % 2 ? W - 78 : 78, Y];
    });
    if (!P.length || !Es) return "";
    var H = Y + (nodos[nodos.length - 1].st === "ac" ? 110 : 74), V = curva(P, W, Es.desde);
    var html = '<div class="sendero" style="width:' + W + "px;height:" + H + 'px"><svg class="via" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" aria-hidden="true">' +
      V.trazo("#1b1410", V.hw * 2 + 10, 'opacity="' + (o.night ? 0.35 : 0.1) + '" transform="translate(0 5)"') + Es.via(kit, V, o.night) + "</svg><ol>";
    nodos.forEach(function (n, i) {
      var side = i % 2 ? "right" : "left";
      html += '<li class="paso ' + (n.st || "luego") + (i % 2 ? " der" : "") + '" style="top:' + P[i][1].toFixed(1) + 'px">' +
        '<a class="dot" href="' + n.href + '" style="' + side + ':78px" tabindex="-1" aria-hidden="true">' + nodo(Es, n.key, n.st) + "</a>" +
        '<a class="eti" href="' + n.href + '" style="' + side + ":" + (n.st === "ac" ? 140 : 132) + 'px"' + (n.st === "ac" ? ' aria-current="step"' : "") + "><b>" + n.title + "</b>" +
        (n.sub ? "<span>" + n.sub + "</span>" : "") + (n.st === "ya" ? '<span class="oculto">Hecho</span>' : "") +
        (n.btn ? '<span class="btn principal ir">' + n.btn + "</span>" : "") + "</a></li>";
    });
    return html + "</ol></div>";
  }

  /* The light goes with the week: an era starts at dawn and ends at dusk.
     av: how far into the era the week is, 0 to 1. */
  function luz(av) { return av < 0.25 ? "alba" : av > 0.72 ? "tarde" : ""; }
  var LUZ = { alba: ["#e6def6", "#ffdbe4", "#ffcfd0", "#f3dbe0"], tarde: ["#cfc3ec", "#ffc9b4", "#ffb98a", "#f2c3a4"] };
  function paisaje(o) {
    var N = !!o.night, l = N || o.av == null ? "" : luz(o.av), La = (root.LAMINAS || {})[o.week];
    return root.ESCENAS[o.era].hero(kit, N) +
      (l ? '<defs><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1">' + LUZ[l].map(function (c, i) { return '<stop offset="' + [0, 0.5, 0.72, 1][i] + '" stop-color="' + c + '"/>'; }).join("") +
        '</linearGradient></defs><rect class="luz" width="430" height="342" fill="url(#luz)"/>' : "") +
      // the colour of the week, over the sky and the land
      (La ? '<rect class="tono" width="430" height="342" fill="' + La.tono + '" opacity="' + (N ? 0.28 : 0.1) + '"/>' : "");
  }
  function franja(o) {
    var Es = root.ESCENAS[o.era];
    return Es ? '<svg class="franja" viewBox="0 ' + (Es.franja || 190) + ' 430 116" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + paisaje(o) + "</svg>" : "";
  }
  /* The picture of a week, round (docs/laminas/estN.js); "" without it. */
  function lamina(week, o) {
    var La = (root.LAMINAS || {})[week];
    return La ? '<svg class="lamina" viewBox="0 0 120 120" style="--tono:' + La.tono + '"' + (o && o.muda ? ' aria-hidden="true"' : ' role="img" aria-label="' + esc(La.que) + '"') + ">" +
      La.dibujo(kit, !!(o && o.night)) + "</svg>" : "";
  }
  function deLamina(week) { return (root.LAMINAS || {})[week] || null; }

  /* title and kick are html already. */
  function hero(o) {
    var Es = root.ESCENAS[o.era], n = o.title.replace(/<[^>]+>/g, "").length;
    return '<section class="hero' + (Es ? "" : " liso") + '">' +
      (Es ? '<svg viewBox="0 0 430 342" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><clipPath id="borde"><path d="' + Es.borde + '"/></clipPath></defs><g clip-path="url(#borde)">' + paisaje(o) + "</g></svg>" : "") +
      '<div class="tit">' + (o.kick || "") + '<h1 tabindex="-1" class="' + (n > 44 ? "xs" : n > 26 ? "sm" : "") + '">' + o.title + "</h1>" + (o.extra || "") + "</div></section>";
  }

  /* A script of docs/, once: the scene of an era, the pictures of a season.
     Without it (no network the first time) the screen goes on without it. */
  var pedidos = {};
  function guion(src) {
    if (!pedidos[src]) {
      pedidos[src] = new Promise(function (ok) {
        var s = root.document.createElement("script");
        s.src = src;
        s.onload = ok;
        s.onerror = function () { delete pedidos[src]; ok(); };
        root.document.head.appendChild(s);
      });
    }
    return pedidos[src];
  }
  function trae(era, est) { return Promise.all([guion("escenas/e" + era + ".js"), laminas(est)]); }
  function laminas(est) { return guion("laminas/est" + est + ".js"); }

  var api = { curva: curva, sendero: sendero, hero: hero, franja: franja, luz: luz, kit: kit, trae: trae, laminas: laminas, lamina: lamina, deLamina: deLamina };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Camino = api;
})(typeof window !== "undefined" ? window : globalThis);
