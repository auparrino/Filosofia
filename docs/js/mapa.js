/*
 * Ágora — el mapa: quién discutió con quién.
 *   #mapa            los más conectados, en orden de tiempo, y los arcos entre ellos
 *   #mapa/NOMBRE     una persona: arriba, a quiénes leyó; abajo, quiénes la leyeron
 *
 * Los lazos salen de data/lazos.json (tools/curso/lazos.py).  Dos colores y
 * dos trazos: azul y continuo, toma y continúa; naranja y cortado, discute;
 * los dos juntos, toma y da vuelta.  Todo lo dibujado está también en texto.
 */
window.Mapa = function (L) {
  "use strict";
  var N = L.N, esc = L.esc, md = L.md, MUCHOS = 36;
  var DICE = { sigue: "toma y continúa", discute: "discute", ambas: "toma y da vuelta" };
  function ERA() { return L.estado().era; }
  function href(n) { return "#mapa/" + encodeURIComponent(n); }

  /* {gente: {name: {n, desde, hasta, trad, a: [ties to those read], de: [ties from readers]}}, lista} */
  var listo = null;
  function lazos() {
    if (!listo) {
      listo = L.datos("lazos.json").then(function (d) {
        var g = {}, lista = d.gente.map(function (x) { return (g[x[0]] = { n: x[0], desde: x[1], hasta: x[2], trad: x[3], a: [], de: [] }); });
        d.lazos.forEach(function (x) {
          var z = { quien: g[x[0]], aQuien: g[x[1]], tipo: x[2], frase: x[3], semana: x[4] };
          z.quien.a.push(z);
          z.aQuien.de.push(z);
        });
        return { gente: g, lista: lista, lazos: d.lazos.length };
      }).catch(function (e) { listo = null; throw e; });
    }
    return listo;
  }
  function grado(p) { return p.a.length + p.de.length; }

  /* One tie, drawn along a path. */
  function trazo(d, tipo, extra) {
    var s = function (c) { return '<path class="' + c + '" d="' + d + '"/>'; };
    return '<g class="lazo"' + (extra || "") + ">" + (tipo === "ambas" ? s("t-sigue ancho") + s("t-discute") : s("t-" + tipo)) + "</g>";
  }
  function muestra(tipo) {
    return '<svg class="muestra" viewBox="0 0 34 10" aria-hidden="true" focusable="false">' + trazo("M1 5H33", tipo) + "</svg>";
  }
  function leyenda() {
    return '<ul class="leyenda"><li>' + muestra("sigue") + " toma y continúa</li><li>" + muestra("discute") + " discute</li><li>" + muestra("ambas") + " las dos cosas</li></ul>";
  }

  function elegir(d) {
    return '<div class="buscador"><label for="quien">Buscar a alguien</label><input id="quien" type="search" list="gente-mapa" autocomplete="off" spellcheck="false">' +
      '<datalist id="gente-mapa">' + d.lista.map(function (p) { return '<option value="' + esc(p.n) + '">'; }).join("") + '</datalist></div><p id="no-esta" class="muted" role="status"></p>';
  }
  function conectarElegir(d) {
    var i = document.getElementById("quien");
    function ir(seguro) {
      var q = N.llano(i.value.trim()), hay = d.lista.filter(function (p) { return N.llano(p.n) === q; })[0];
      if (!hay && seguro && q) hay = d.lista.filter(function (p) { return N.llano(p.n).indexOf(q) >= 0; }).sort(function (a, b) { return grado(b) - grado(a); })[0];
      if (hay) location.hash = href(hay.n);
      else if (seguro && q) document.getElementById("no-esta").textContent = "No está en el mapa. Probá en la línea de tiempo.";
    }
    i.addEventListener("input", function () { ir(false); });
    i.addEventListener("keydown", function (e) { if (e.key === "Enter") ir(true); });
  }

  // ------------------------------------------------------------------ todos juntos
  function verTodos(t) {
    return lazos().then(function (d) {
      var mas = function (a, b) { return grado(b) - grado(a) || a.desde - b.desde; };
      var ps = d.lista.slice().sort(mas).slice(0, MUCHOS);
      // whoever is left without an arc brings the one they talked to the most
      ps.slice().forEach(function (p) {
        var con = p.a.map(function (z) { return z.aQuien; }).concat(p.de.map(function (z) { return z.quien; }));
        if (!con.some(function (q) { return ps.indexOf(q) >= 0; })) ps.push(con.sort(mas)[0]);
      });
      ps.sort(function (a, b) { return a.desde - b.desde; });
      var fila = {};
      ps.forEach(function (p, i) { fila[p.n] = i; });
      var out = '<h1 tabindex="-1">Quién discutió con quién</h1><p class="lead">Casi nadie pensó solo. Acá están los que más conversaron con otros, del más antiguo al más nuevo; en total hay ' +
        d.lista.length + " personas y " + d.lazos + " lazos.</p>" + elegir(d) + leyenda() +
        '<p class="muted">Tocá un nombre para ver con quién se cruza; tocalo otra vez para abrir su mapa.</p>' +
        '<div class="arcos"><ol>' + ps.map(function (p) {
          return '<li><button type="button" data-p="' + esc(p.n) + '" aria-pressed="false"><span>' + esc(p.n) + "</span> <small>" + N.nombreSiglo(N.sigloDe(p)).replace("Siglo ", "s. ") + "</small></button></li>";
        }).join("") + '</ol><svg aria-hidden="true" focusable="false"></svg></div><div id="elegido" class="card elegido" role="status" hidden></div>';
      if (!L.mostrar(t, out, ERA())) return;
      var caja = L.app.querySelector(".arcos"), svg = caja.querySelector("svg"), bs = [].slice.call(caja.querySelectorAll("button"));
      var panel = document.getElementById("elegido"), cual = null;
      function pintar() {
        var r = caja.getBoundingClientRect(), x0 = Math.round(r.width * 0.6), w = r.width - x0 - 4;
        var y = bs.map(function (b) { var q = b.getBoundingClientRect(); return q.top - r.top + q.height / 2; });
        svg.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
        svg.innerHTML = ps.map(function (p) {
          return p.a.filter(function (z) { return fila[z.aQuien.n] != null; }).map(function (z) {
            var i = fila[z.aQuien.n], j = fila[p.n], lejos = Math.abs(j - i), b = (14 + (w - 14) * Math.sqrt(lejos / ps.length)) * 4 / 3;
            return trazo("M" + x0 + " " + y[i] + "C" + (x0 + b) + " " + y[i] + " " + (x0 + b) + " " + y[j] + " " + x0 + " " + y[j], z.tipo,
              ' data-a="' + i + '" data-b="' + j + '"');
          }).join("");
        }).join("") + ps.map(function (p, i) { return '<circle cx="' + x0 + '" cy="' + y[i] + '" r="4" data-i="' + i + '"/>'; }).join("");
        marcar();
      }
      function marcar() {
        var i = cual == null ? null : fila[cual], con = {};
        caja.classList.toggle("con-uno", i != null);
        svg.querySelectorAll(".lazo").forEach(function (g) {
          var a = +g.getAttribute("data-a"), b = +g.getAttribute("data-b"), si = a === i || b === i;
          g.classList.toggle("si", si);
          if (si) { con[a] = con[b] = 1; }
        });
        bs.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); b.classList.toggle("si", !!con[k] || k === i); });
        svg.querySelectorAll("circle").forEach(function (c) { c.classList.toggle("si", !!con[+c.getAttribute("data-i")]); });
        panel.hidden = i == null;
        if (i != null) {
          var p = d.gente[cual];
          panel.innerHTML = "<p><strong>" + esc(p.n) + '</strong> <span class="muted">' + esc(L.vida(p.desde, p.hasta)) + "</span><br>Leyó a " + p.a.length + ". Después, " +
            L.plural(p.de.length, "respuesta", "respuestas") + '.</p><p><a class="btn" href="' + href(p.n) + '">Abrir su mapa</a></p>';
        }
      }
      bs.forEach(function (b) {
        b.addEventListener("click", function () {
          var n = b.getAttribute("data-p");
          if (cual === n) { location.hash = href(n); return; }
          cual = n;
          marcar();
        });
      });
      conectarElegir(d);
      pintar();
      window.addEventListener("resize", pintar);
      L.alSalir(function () { window.removeEventListener("resize", pintar); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (caja.isConnected) pintar(); });
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ una persona
  /* Two columns of names and, between them, one lane for each tie, so no line
     crosses another: the nearest row takes the outer lane. */
  function dibujar(caja, p) {
    var W = caja.clientWidth, rem = parseFloat(window.getComputedStyle(document.documentElement).fontSize), H = Math.round(rem * 3.5);
    var col = Math.round(Math.min(W * 0.395, 260)), medio = W / 2, x1 = medio - (W / 2 - col), svg = "", html = "";
    function lado(zs, otro, arriba) {
      var filas = Math.ceil(zs.length / 2), paso = Math.min(7, (medio - x1 - 8) / Math.max(1, filas)), alto = filas * H;
      var y0 = arriba ? 0 : centro.y + centro.h + rem * 1.6;
      zs.forEach(function (z, k) {
        var r = Math.floor(k / 2), izq = k % 2 === 0, q = z[otro];
        var top = arriba ? (filas - 1 - r) * H : y0 + r * H, cy = top + (H - 8) / 2;
        var x = izq ? x1 + 6 + r * paso : W - x1 - 6 - r * paso, xn = izq ? x1 : W - x1, yc = arriba ? centro.y : centro.y + centro.h, rad = Math.min(8, Math.abs(x - xn) - 1), s = izq ? 1 : -1, v = arriba ? 1 : -1;
        svg += trazo("M" + xn + " " + cy + "H" + (x - s * rad) + "Q" + x + " " + cy + " " + x + " " + (cy + v * rad) + "V" + yc, z.tipo) + '<circle cx="' + xn + '" cy="' + cy + '" r="3.5"/>';
        html += '<a class="nodo" href="' + href(q.n) + '" style="left:' + (izq ? 0 : W - col) + "px;top:" + top + "px;width:" + col + "px;height:" + (H - 8) + 'px" aria-label="' +
          esc((arriba ? p.n + ", a " + q.n : q.n + ", a " + p.n) + ": " + DICE[z.tipo]) + '"><span>' + esc(q.n) + "</span></a>";
      });
      return alto;
    }
    var nA = Math.ceil(p.a.length / 2), centro = { y: nA * H + (nA ? rem * 1.2 : 0), h: Math.round(rem * 3.6) };
    lado(p.antes, "aQuien", true);
    lado(p.despues, "quien", false);
    var alto = centro.y + centro.h + (p.de.length ? rem * 1.6 + Math.ceil(p.de.length / 2) * H : 0);
    var ancho = Math.max(W * 0.5, W - 2 * x1 + 40);
    caja.style.height = alto + "px";
    caja.innerHTML = '<svg aria-hidden="true" focusable="false" width="' + W + '" height="' + alto + '" viewBox="0 0 ' + W + " " + alto + '">' + svg + "</svg>" + html +
      '<div class="yo" style="left:' + (W - ancho) / 2 + "px;top:" + centro.y + "px;width:" + ancho + "px;height:" + centro.h + 'px"><strong>' + esc(p.n) + "</strong></div>";
  }
  function listaHTML(zs, otro) {
    return '<ul class="lazos">' + zs.map(function (z) {
      var q = z[otro];
      return "<li>" + muestra(z.tipo) + '<div><p><a href="' + href(q.n) + '"><strong>' + esc(q.n) + '</strong></a> <span class="muted">' + esc(L.vida(q.desde, q.hasta)) + " · " +
        DICE[z.tipo] + "</span></p><p>" + md(z.frase) +
        ' <a class="sem" href="#semana/' + z.semana + '">Semana ' + z.semana + "</a></p></div></li>";
    }).join("") + "</ul>";
  }
  function verUno(r, t) {
    return Promise.all([lazos(), L.datos("pensadores.json"), L.cargarIndice()]).then(function (x) {
      var d = x[0], p = d.gente[r.id];
      if (!p) return verTodos(t);
      var f = x[1].pensadores.filter(function (q) { return q.nombre === p.n; })[0];
      var cerca = function (otro) { return function (a, b) { return Math.abs(a[otro].desde - p.desde) - Math.abs(b[otro].desde - p.desde); }; };
      p.antes = p.a.slice().sort(cerca("aQuien"));
      p.despues = p.de.slice().sort(cerca("quien"));
      var orden = function (otro) { return function (a, b) { return a[otro].desde - b[otro].desde; }; };
      var out = '<p class="sobre"><a href="#mapa">Quién discutió con quién</a></p><h1 tabindex="-1">' + esc(p.n) + "</h1>" +
        '<p class="muted">' + esc(L.vida(p.desde, p.hasta)) + (f ? " · " + esc(f.donde) : "") + "</p>" + (f ? "<p>" + md(f.linea) + "</p>" : "") + leyenda() +
        (p.a.length ? '<p class="banda">A quiénes leyó</p>' : "") + '<div class="ego"></div>' + (p.de.length ? '<p class="banda">Quiénes vinieron después</p>' : "") +
        (p.a.length ? "<h2>De dónde viene</h2>" + listaHTML(p.a.slice().sort(orden("aQuien")), "aQuien") : "") +
        (p.de.length ? "<h2>Qué le contestaron</h2>" + listaHTML(p.de.slice().sort(orden("quien")), "quien") : "") +
        (f && f.semanas.length ? "<h2>En qué semanas aparece</h2>" + L.semanasHTML(x[2], f.semanas) : "");
      if (!L.mostrar(t, out, ERA())) return;
      var caja = L.app.querySelector(".ego"), pintar = function () { dibujar(caja, p); };
      pintar();
      window.addEventListener("resize", pintar);
      L.alSalir(function () { window.removeEventListener("resize", pintar); });
      L.enfocar();
    });
  }

  return { mapa: function (r, t) { return r.id ? verUno(r, t) : verTodos(t); }, lazos: lazos };
};
