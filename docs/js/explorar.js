/*
 * Ágora — las pantallas para andar por el curso de otras maneras:
 *   #explorar          la biblioteca: el buscador de todo y la puerta a lo demás
 *   #hilos, #hilo/ID   los grandes problemas, seguidos por todas las semanas
 *   #linea             la línea de tiempo de los pensadores, por siglo
 *   #recorridos        los recorridos; #recorrido/ID, uno con sus semanas
 *   #cuaderno          lo que escribió el lector, para releer y descargar
 *
 * js/lector.js le pasa lo que comparten (el estado, los datos, el texto) y
 * recibe {pantalla: función(ruta, turno)}.
 */
window.Explorar = function (L) {
  "use strict";
  var N = L.N, esc = L.esc, md = L.md;
  function S() { return L.estado(); }

  // ------------------------------------------------------------------ datos
  var datos = L.datos;
  function pensadores() { return datos("pensadores.json"); }
  function hilos() { return datos("hilos.json").then(function (x) { return x.hilos; }); }

  function enteros() { return datos("textos.json").then(function (x) { return x.textos; }); }

  /* The links to some weeks, as chips with their number and title. */
  function semanasHTML(ix, ns) {
    return '<ul class="chips">' + ns.map(function (n) {
      var w = L.infoSemana(ix, n);
      return w ? '<li><a class="chip semana-chip" href="#semana/' + n + '"><span class="num">' + n + "</span> " + md(w.title) +
        (S().leidas[n] != null ? ' <span class="ok" role="img" aria-label="leída">✓</span>' : "") + "</a></li>" : "";
    }).join("") + "</ul>";
  }
  L.semanasHTML = semanasHTML;
  function noEsta(t, que, href) {
    L.mostrar(t, '<section class="card"><h1 tabindex="-1">Eso no está</h1><p><a class="btn" href="' + href + '">' + que + "</a></p></section>", S().era);
    L.enfocar();
  }

  // ------------------------------------------------------------------ el buscador
  /* All the text of each week, to search inside (built once, when asked). */
  var textos = null;
  function plano(x, out) {
    if (typeof x === "string") out.push(x);
    else if (Array.isArray(x)) x.forEach(function (v) { plano(v, out); });
    else if (x && typeof x === "object") Object.keys(x).forEach(function (k) {
      if (k !== "hilos" && k !== "derechos" && k !== "traduccion" && k !== "tipo") plano(x[k], out);
    });
    return out;
  }
  function textoSemanas() {
    if (!textos) {
      textos = L.todas().then(function (sts) {
        var out = [];
        sts.forEach(function (st) {
          st.weeks.forEach(function (w) {
            if (w.repaso) return;
            var x = plano([w.focus, w.keys, w.lesson, w.seminario, w.dilemas, w.vocab, w.literatura, w.leer, w.quienes], [])
              .join(" · ").replace(/\*/g, "").normalize("NFC");
            out.push({ week: w.week, title: w.title, t: x, k: N.llano(x) });
          });
        });
        return out;
      }).catch(function (e) { textos = null; throw e; });
    }
    return textos;
  }

  function verExplorar(r, t) {
    return Promise.all([L.cargarIndice(), pensadores(), hilos(), L.entradas(), enteros()]).then(function (d) {
      var ix = d[0], pens = d[1].pensadores, hs = d[2], conc = d[3];
      var out = '<h1 tabindex="-1">Biblioteca</h1>' +
        '<div class="buscador"><label for="buscar-todo">Buscar en todo el curso</label>' +
        '<input type="search" id="buscar-todo" autocomplete="off" spellcheck="false" placeholder="Por ejemplo: Nagarjuna, gracia, el barco de Teseo"></div>' +
        '<div id="hallado" role="status" aria-live="polite"></div><div id="puertas" class="puertas">' +
        puerta("#indice", "camino", "El curso entero", ix.nweeks + " semanas en " + ix.seasons.length + " estaciones") +
        (d[4].length ? puerta("#textos", "leer", "Textos completos", d[4].length + " obras y capítulos enteros, de dominio público") : "") +
        puerta("#recorridos", "alrededor", "Recorridos", ix.recorridos.length + " órdenes: por épocas, por región, por tema") +
        puerta("#hilos", "hilo", "Los hilos", hs.length + " grandes problemas, de punta a punta") +
        puerta("#historias", "historia", "Historias", "Verdaderas y por entregas, de tres minutos") +
        puerta("#laminas", "lamina", "Láminas", "Una por semana: toman color al leerla") +
        puerta("#mapa", "charla", "Quién discutió con quién", "El mapa de las ideas: de quién viene cada una y qué le contestaron") +
        puerta("#linea", "calendario", "Línea de tiempo", pens.length + " pensadores, siglo por siglo") +
        puerta("#glosario", "conceptos", "Glosario", conc.length + " conceptos, y con qué no confundirlos") + "</div>";
      if (!L.mostrar(t, out, S().era)) return;
      L.enfocar();
      var input = document.getElementById("buscar-todo"), res = document.getElementById("hallado"), puertas = document.getElementById("puertas");
      var ws = ix.weeks.filter(function (w) { return !w.repaso; }).map(function (w) {
        return { w: w, k: N.norm(w.title.replace(/\*/g, "")), kd: N.norm(w.tema.replace(/\*/g, "")) };
      });
      var ps = pens.map(function (p) { return { p: p, k: N.norm(p.nombre), kd: N.norm(p.linea) }; });
      var hk = hs.map(function (h) { return { h: h, k: N.norm(h.titulo), kd: N.norm(h.bajada) }; });
      function lista(titulo, items) {
        return items.length ? "<section><h2>" + titulo + "</h2><ul class=\"resultados\">" + items.join("") + "</ul></section>" : "";
      }
      var vez = 0;
      function buscar() {
        var q = N.norm(input.value), yo = ++vez;
        puertas.hidden = !!q;
        if (q.length < 2) { res.innerHTML = q ? '<p class="muted">Escribí un poco más.</p>' : ""; return; }
        var html = lista("Semanas", N.buscar(ws, q).slice(0, 12).map(function (x) {
          return '<li><a href="#semana/' + x.w.week + '"><strong>' + x.w.week + ". " + md(x.w.title) + '</strong></a><p class="muted">' + md(x.w.tema) + "</p></li>";
        })) + lista("Pensadores", N.buscar(ps, q).slice(0, 12).map(function (x) { return "<li>" + fichaHTML(x.p) + "</li>"; })) +
          lista("Hilos", N.buscar(hk, q).slice(0, 6).map(function (x) {
            return '<li><a href="#hilo/' + esc(x.h.id) + '"><strong>' + md(x.h.titulo) + '</strong></a><p class="muted">' + md(x.h.bajada) + "</p></li>";
          })) + lista("Conceptos", N.buscar(conc, q).slice(0, 12).map(function (e) {
            return '<li><a href="#corrido/' + e.w + "/c-" + e.w + "-" + e.i + '"><strong>' + md(e.term) + "</strong></a><p>" + md(e.def) + "</p></li>";
          }));
        res.innerHTML = html + '<section id="en-texto"><h2>En el texto</h2><p class="muted">Buscando…</p></section>';
        textoSemanas().then(function (tx) {
          var box = document.getElementById("en-texto");
          if (yo !== vez || !box) return;
          var hits = tx.map(function (x) { var h = N.trozo(x.t, x.k, q); return h ? { x: x, h: h } : null; }).filter(Boolean);
          hits.sort(function (a, b) { return b.h.n - a.h.n || a.x.week - b.x.week; });
          box.innerHTML = "<h2>En el texto</h2>" + (hits.length ? '<p class="muted">Aparece en ' + L.plural(hits.length, "semana", "semanas") +
            (hits.length > 25 ? "; van las 25 que más lo nombran" : "") + '.</p><ul class="resultados">' + hits.slice(0, 25).map(function (y) {
              return '<li><a href="#semana/' + y.x.week + '"><strong>' + y.x.week + ". " + md(y.x.title) + '</strong></a> <span class="muted">' + L.plural(y.h.n, "vez", "veces") +
                "</span><p>" + esc(y.h.antes) + "<mark>" + esc(y.h.hit) + "</mark>" + esc(y.h.despues) + "</p></li>";
            }).join("") + "</ul>" : '<p class="muted">' + (html ? "No está escrito así en ninguna semana." : "No aparece en ningún lado. Probá con menos letras o con otra grafía.") + "</p>");
        });
      }
      var tm = null;
      input.addEventListener("input", function () {
        clearTimeout(tm);
        tm = setTimeout(function () { ultima = input.value; buscar(); }, 200);
      });
      if (ultima) { input.value = ultima; buscar(); }
    });
  }
  var ultima = "";           // the last search, to come back to it
  function puerta(href, ico, titulo, texto) {
    return '<a class="card puerta" href="' + href + '">' + window.Iconos.svg(ico) + "<strong>" + titulo + "</strong><span>" + texto + "</span></a>";
  }

  // ------------------------------------------------------------------ los hilos
  function verHilos(r, t) {
    return hilos().then(function (hs) {
      var out = '<h1 tabindex="-1">Los hilos</h1><p class="lead">Un problema por vez, de punta a punta: qué contestaron en la India, en Atenas, en Bagdad, ' +
        "en Tombuctú o en Buenos Aires, con qué razones, y dónde está el desacuerdo de verdad.</p>" +
        '<ol class="hilos">' + hs.map(function (h) {
          return '<li><a class="card puerta" href="#hilo/' + esc(h.id) + '"><strong>' + md(h.titulo) + "</strong><span>" + md(h.bajada) + "</span>" +
            (S().notas["h-" + h.id] ? '<span class="muted">Escribiste sobre esto.</span>' : "") + "</a></li>";
        }).join("") + "</ol>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verHilo(r, t) {
    return Promise.all([L.cargarIndice(), hilos()]).then(function (d) {
      var ix = d[0], hs = d[1], i = hs.findIndex(function (h) { return h.id === r.id; }), h = hs[i];
      if (!h) return noEsta(t, "Ver los hilos", "#hilos");
      var out = '<article class="hilo"><header class="sem-cab"><p class="sobre">Hilo ' + (i + 1) + " de " + hs.length + "</p>" +
        '<h1 tabindex="-1">' + md(h.titulo) + '</h1><p class="lead">' + md(h.bajada) + "</p></header>" + L.parrafos(h.intro) +
        '<ol class="pasos">' + h.pasos.map(function (p) {
          return "<li><h2>" + md(p.h) + "</h2>" + L.parrafos(p.r) + semanasHTML(ix, p.semanas) + "</li>";
        }).join("") + "</ol>" +
        '<section class="sec"><h2>Las posiciones, lado a lado</h2><div class="tabla" role="region" tabindex="0" aria-label="Tabla de las posiciones"><table><thead><tr>' +
        h.tabla.head.map(function (c) { return '<th scope="col">' + md(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + h.tabla.rows.map(function (row) {
          return "<tr>" + row.map(function (c) { return "<td>" + md(c) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table></div></section>" +
        '<section class="sec"><h2>Dónde chocan de verdad</h2>' + L.parrafos(h.desacuerdo) + "</section>" +
        '<section class="sec"><h2>Para armar tu posición</h2><div class="modelo">' + L.parrafos(h.posicion) + "</div></section>" +
        '<section class="sec"><h2>Tu cuaderno</h2>' + L.notaHTML("h-" + h.id) + "</section>" +
        '<nav class="vecinas" aria-label="Otros hilos">' +
        (hs[i - 1] ? '<a rel="prev" href="#hilo/' + esc(hs[i - 1].id) + '">← ' + md(hs[i - 1].titulo) + "</a>" : "<span></span>") +
        (hs[i + 1] ? '<a rel="next" href="#hilo/' + esc(hs[i + 1].id) + '">' + md(hs[i + 1].titulo) + " →</a>" : "<span></span>") + "</nav></article>";
      if (!L.mostrar(t, out, S().era)) return;
      L.conectarNotas(L.app);
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ los textos completos
  function horas(m) { return m < 60 ? m + " min" : Math.round(m / 60) + " h"; }
  function verTextos(r, t) {
    return enteros().then(function (ts) {
      var autores = [];
      ts.forEach(function (x) {
        var a = autores[autores.length - 1];
        if (!a || a.n !== x.autor) autores.push(a = { n: x.autor, ts: [] });
        a.ts.push(x);
      });
      var out = '<h1 tabindex="-1">Textos completos</h1><p class="lead">' + ts.length + " obras y capítulos enteros de los autores, para leer sin recortes ni comentarios.</p>" +
        '<p class="muted">Son de dominio público, también la traducción: por eso algunas son antiguas y se nota. Cada uno se guarda en el teléfono al abrirlo.</p>' +
        '<div class="buscador"><label for="buscar-texto">Buscar un autor o una obra</label><input id="buscar-texto" type="search" autocomplete="off" spellcheck="false"></div>' +
        '<div id="lista-textos">' + autores.map(function (a) {
          return '<section class="card de-autor"><h2>' + md(a.n) + '</h2><ul class="obras">' + a.ts.map(function (x) {
            var k = S().lectura[x.id];
            return '<li><p><a href="#entero/' + x.id + "/" + (k || 1) + '"><strong>' + md(x.obra) + "</strong></a>" + (x.que && x.que !== "entero" ? ", " + md(x.que) : "") + '</p><p class="muted">' +
              (x.traductor ? "Trad. de " + esc(x.traductor) + (x.año ? " (" + x.año + ")" : "") + " · " : "") + L.plural(x.partes, "parte", "partes") + " · " + horas(x.min) +
              (k ? " · vas por la " + k : "") + "</p>" + (x.semanas.length ? '<p class="en-semanas">' + (x.semanas.length === 1 ? "Semana " : "Semanas ") + x.semanas.map(function (n) {
                return '<a href="#semana/' + n + '">' + n + "</a>";
              }).join(", ") + "</p>" : "") + "</li>";
          }).join("") + "</ul></section>";
        }).join("") + "</div>";
      if (!L.mostrar(t, out, S().era)) return;
      var input = document.getElementById("buscar-texto");
      input.addEventListener("input", function () {
        var q = N.llano(input.value.trim());
        L.app.querySelectorAll(".de-autor").forEach(function (c) {
          var todo = !q || N.llano(c.querySelector("h2").textContent).indexOf(q) >= 0, hay = 0;
          c.querySelectorAll("li").forEach(function (li) { li.hidden = !(todo || N.llano(li.textContent).indexOf(q) >= 0); if (!li.hidden) hay++; });
          c.hidden = !hay;
        });
      });
      L.enfocar();
    });
  }
  var abiertos = {};
  function entero(id) {
    if (!abiertos[id]) abiertos[id] = L.getJSON("../textos/" + id + ".json").catch(function (e) { delete abiertos[id]; throw e; });
    return abiertos[id];
  }
  function verEntero(r, t) {
    return enteros().then(function (ts) {
      var x = ts.filter(function (y) { return y.id === r.id; })[0];
      if (!x) return noEsta(t, "Ver los textos completos", "#textos");
      return entero(x.id).then(function (d) {
        var k = Math.min(Math.max(parseInt(r.sec, 10) || 1, 1), d.partes.length), p = d.partes[k - 1];
        var ir = function (n, rel, que) { return '<a rel="' + rel + '" class="btn sec" href="#entero/' + x.id + "/" + n + '">' + que + "</a>"; };
        var out = '<p class="sobre"><a href="#textos">Textos completos</a></p><h1 tabindex="-1">' + md(d.obra) + "</h1>" +
          '<p class="fuente"><strong>' + md(d.autor) + "</strong>" + (d.que ? " · " + md(d.que === "entero" ? "obra completa" : d.que) : "") + "</p>" +
          (k === 1 ? '<p class="aviso">' + (d.traductor ? "Traducción de " + esc(d.traductor) + (d.año ? ", " + d.año : "") + ". " : "") + "Texto de dominio público" +
            (d.fuente ? ", tomado de " + (/^https:\/\//.test(d.url || "") ? '<a href="' + esc(d.url) + '" rel="noopener">' + esc(d.fuente) + "</a>" : esc(d.fuente)) : "") + ".</p>" : "") +
          (d.partes.length > 1 ? '<div class="buscador"><label for="ir-parte">Parte ' + k + " de " + d.partes.length + '</label><select id="ir-parte">' +
            d.partes.map(function (q, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === k ? " selected" : "") + ">" + esc(q.h.replace(/\*/g, "")) + "</option>"; }).join("") + "</select></div>" : "") +
          "<h2>" + md(p.h) + '</h2><div class="texto-fuente entero">' + L.parrafos(p.t) + "</div>" +
          '<nav class="partes" aria-label="Las partes del texto">' + (k > 1 ? ir(k - 1, "prev", "Anterior") : "") + (k < d.partes.length ? ir(k + 1, "next", "Seguir leyendo") : "") + "</nav>" +
          (x.semanas.length ? "<h3>Las semanas que lo leen</h3>" : "");
        return L.cargarIndice().then(function (ix) {
          if (!L.mostrar(t, out + (x.semanas.length ? semanasHTML(ix, x.semanas) : ""), S().era)) return;
          S().lectura[x.id] = k;
          L.save();
          var sel = document.getElementById("ir-parte");
          if (sel) sel.addEventListener("change", function () { location.hash = "#entero/" + x.id + "/" + sel.value; });
          L.enfocar();
        });
      });
    });
  }

  // ------------------------------------------------------------------ la línea de tiempo
  function fichaHTML(p, trads) {
    return '<p class="ficha"><strong>' + md(p.nombre) + '</strong> <span class="muted">' + esc(L.vida(p.desde, p.hasta)) + " · " + esc(p.donde) + "</span></p>" +
      '<p class="trad"' + (trads ? ' style="--t:' + trads.indexOf(p.tradicion) + '"' : "") + ">" + esc(p.tradicion) + "</p><p>" + md(p.linea) + "</p>" +
      '<p class="en-semanas">' + (p.semanas.length === 1 ? "Semana " : "Semanas ") + p.semanas.map(function (n) {
        return '<a href="#semana/' + n + '">' + n + "</a>";
      }).join(", ") + "</p>";
  }
  var filtro = "";           // the tradition shown; empty: all of them
  function verLinea(r, t) {
    return pensadores().then(function (d) {
      var out = '<h1 tabindex="-1">La línea de tiempo</h1>' +
        '<p class="lead">' + d.pensadores.length + " pensadores, cada uno en el siglo de su madurez. Mirá quiénes coinciden: casi nadie pensó solo.</p>" +
        '<div class="buscador"><label for="trad">Mostrar</label><select id="trad"><option value="">Todas las tradiciones</option>' +
        d.tradiciones.map(function (x) { return "<option" + (x === filtro ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div>" +
        '<p class="muted" id="cuantos" role="status"></p><div id="siglos"></div>';
      if (!L.mostrar(t, out, S().era)) return;
      var sel = document.getElementById("trad");
      function pintar() {
        var xs = d.pensadores.filter(function (p) { return !filtro || p.tradicion === filtro; });
        var por = {}, orden = [];
        xs.forEach(function (p) {
          var s = N.sigloDe(p);
          if (!por[s]) { por[s] = []; orden.push(s); }
          por[s].push(p);
        });
        orden.sort(function (a, b) { return a - b; });
        document.getElementById("cuantos").textContent = L.plural(xs.length, "pensador", "pensadores") + ".";
        document.getElementById("siglos").innerHTML = orden.map(function (s) {
          return '<section class="siglo"><h2>' + N.nombreSiglo(s) + '</h2><ul class="linea">' + por[s].map(function (p) {
            return "<li>" + fichaHTML(p, d.tradiciones) + "</li>";
          }).join("") + "</ul></section>";
        }).join("");
      }
      sel.addEventListener("change", function () { filtro = sel.selectedIndex ? sel.value : ""; pintar(); });
      pintar();
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ los recorridos
  function verRecorridos(r, t) {
    return L.cargarIndice().then(function (ix) {
      var actual = L.recorrido(ix).id;
      var out = '<h1 tabindex="-1">Los recorridos</h1><p class="lead">Las mismas semanas, en distinto orden o recortadas por tema. ' +
        "Lo que leíste cuenta en todos, y podés cambiar cuando quieras.</p>" +
        '<ul class="recorridos">' + ix.recorridos.map(function (x) {
          var n = L.leidasDe(x.semanas), on = x.id === actual;
          return '<li><a class="card puerta' + (on ? " destacada" : "") + '" href="#recorrido/' + x.id + '">' + (on ? '<span class="sobre">El tuyo</span>' : "") +
            "<strong>" + esc(x.nombre) + "</strong><span>" + esc(x.bajada) + '</span><span class="muted">' + L.plural(x.semanas.length, "semana", "semanas") +
            (n ? " · leídas " + n : "") + "</span></a></li>";
        }).join("") + "</ul>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verRecorrido(r, t) {
    return L.cargarIndice().then(function (ix) {
      var x = ix.recorridos.filter(function (y) { return y.id === r.id; })[0];
      if (!x) return noEsta(t, "Ver los recorridos", "#recorridos");
      var on = L.recorrido(ix).id === x.id, n = L.leidasDe(x.semanas), sig = N.siguiente(x.semanas, S().leidas, null);
      var out = '<h1 tabindex="-1">' + esc(x.nombre) + '</h1><p class="lead">' + esc(x.bajada) + "</p>" +
        L.barra(n, x.semanas.length, "Semanas leídas del recorrido") + "<p>Leíste " + n + " de " + x.semanas.length + ".</p>" +
        '<p class="acciones">' + (on ? '<span class="hecho" role="status">✓ Es tu recorrido.</span>' : '<button type="button" class="btn principal" id="seguir">Seguir este recorrido</button>') +
        (sig ? '<a class="btn' + (on ? " principal" : " sec") + '" href="#semana/' + sig + '">' + (n ? "Seguir por" : "Empezar por") + " la semana " + sig + "</a>" : "") + "</p>" +
        '<ol class="semanas">' + x.semanas.map(function (w) { return L.filaSemana(L.infoSemana(ix, w)); }).join("") + "</ol>";
      if (!L.mostrar(t, out, S().era)) return;
      var b = document.getElementById("seguir");
      if (b) b.addEventListener("click", function () {
        S().ajustes.recorrido = x.id;
        L.save();
        verRecorrido(r, t);
      });
      L.enfocar();
    });
  }

  // ------------------------------------------------------------------ el cuaderno
  function verCuaderno(r, t) {
    // the cases one took a side on: their weeks, to say which
    var pos = Object.keys(S().posturas).map(function (id) { var p = id.split("-"); return { w: +p[0], i: +p[1], k: S().posturas[id].k }; })
      .sort(function (a, b) { return a.w - b.w || a.i - b.i; });
    return Promise.all([L.cargarIndice(), hilos(), Promise.all(pos.map(function (p) { return L.semana(p.w); }))]).then(function (d) {
      var ix = d[0], hs = d[1], notas = S().notas;
      var lados = pos.map(function (p, j) {
        var w = d[2][j], c = w && w.dilemas && w.dilemas[p.i], o = c && c.opciones[p.k];
        return o ? '<li><a href="#paso/' + p.w + '/caso"><strong>' + md(o.texto) + '</strong></a><p class="muted">Semana ' + p.w + " · " + md(w.title) + "</p><p>" + md(o.objecion) + "</p></li>" : "";
      }).join("");
      function titulo(id) {
        if (id.charAt(0) === "w") {
          var w = L.infoSemana(ix, +id.slice(1));
          return w && { t: "Semana " + w.week + ": " + w.title.replace(/\*/g, ""), href: "#semana/" + w.week, o: w.week };
        }
        var i = hs.findIndex(function (h) { return "h-" + h.id === id; });
        return i >= 0 ? { t: "Hilo: " + hs[i].titulo.replace(/\*/g, ""), href: "#hilo/" + hs[i].id, o: 1000 + i } : null;
      }
      var lista = Object.keys(notas).filter(function (id) { return id !== "suelta"; }).map(function (id) {
        return { id: id, x: titulo(id) || { t: id, href: "#indice", o: 5000 } };
      }).sort(function (a, b) { return a.x.o - b.x.o; });
      var out = '<h1 tabindex="-1">Tu cuaderno</h1><p class="lead">Lo que vas pensando mientras leés. Cada semana y cada hilo tienen su página; acá están todas juntas.</p>' +
        '<section class="card"><h2>Notas sueltas</h2>' + L.notaHTML("suelta") + "</section>" +
        (lados ? '<section class="card"><h2>Tus posiciones</h2><p class="muted">Lo que elegiste en los casos, y la objeción que cada una tiene que contestar. Miralas juntas: ¿se llevan bien entre ellas?</p>' +
          '<ul class="resultados">' + lados + "</ul></section>" : "") +
        lista.map(function (n) {
          return '<section class="card"><h2><a href="' + n.x.href + '">' + esc(n.x.t) + "</a></h2>" + L.notaHTML(n.id) + "</section>";
        }).join("") +
        (Object.keys(notas).length ? '<p class="acciones"><button type="button" class="btn sec" id="bajar-cuaderno">Descargar el cuaderno</button></p>'
          : '<p class="muted">Todavía no escribiste nada. En el camino de cada semana, el último paso es una página para vos.</p>');
      if (!L.mostrar(t, out, S().era)) return;
      L.conectarNotas(L.app);
      var b = document.getElementById("bajar-cuaderno");
      if (b) b.addEventListener("click", function () {
        var partes = (notas.suelta ? [{ t: "Notas sueltas", n: notas.suelta }] : []).concat(lista.map(function (n) { return { t: n.x.t, n: S().notas[n.id] }; }));
        L.bajar("agora-cuaderno", ".txt", "text/plain;charset=utf-8", "Cuaderno de Ágora\n\n" + partes.filter(function (p) { return p.n; }).map(function (p) {
          return p.t + "\n" + N.fecha(p.n.d) + "\n\n" + p.n.t.trim() + "\n";
        }).join("\n----------------------------------------\n\n"));
      });
      L.enfocar();
    });
  }

  return { explorar: verExplorar, hilos: verHilos, hilo: verHilo, linea: verLinea, recorridos: verRecorridos, recorrido: verRecorrido,
           cuaderno: verCuaderno, textos: verTextos, entero: verEntero };
};
