/*
 * Ágora — el lector: la app entera, de lectura y relectura.
 *
 * Pantallas (por el hash de la URL, así todo anda bajo cualquier carpeta):
 *   #corrido/N[/sec]   la semana N entera, para leer de corrido (sec: una sección)
 *   #indice            las 20 estaciones, en tres ciclos, con sus semanas
 *   #repaso            las tarjetas que vencen hoy, para releer
 *   #glosario          todos los conceptos, con buscador
 *   #ajustes           tema, letra, copia del progreso
 * las de js/pasos.js: #inicio y #semana/N (el camino), #paso/N/clave,
 * #historias, #historia/ID y #laminas;
 * y las de js/explorar.js: #explorar (la biblioteca), #hilos, #hilo/ID, #linea, #recorridos,
 * #recorrido/ID y #cuaderno.
 *
 * Los datos salen de lang/es/data/ (los arma tools/curso/build_course.py):
 * course.json es el índice y estacion-N.json, las semanas de cada estación.
 * La lógica sin pantalla (el estado, la agenda, el buscador, la copia) está
 * en js/nucleo.js.  Todo se guarda en «agora.lector.v1».
 */
(function () {
  "use strict";
  var N = window.Nucleo;
  var APP_VERSION = "v1.2";
  var DATA = "lang/es/data/";
  var html = document.documentElement;
  var $app = document.getElementById("app");
  var $nav = document.getElementById("nav");
  var $donde = document.getElementById("donde");

  /* The storage: localStorage, or a stand-in in memory when it is blocked. */
  var store = (function () {
    try {
      var k = "agora.prueba";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return localStorage;
    } catch (e) {
      var mem = {};
      return { getItem: function (k) { return k in mem ? mem[k] : null; },
               setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } };
    }
  })();
  var S = N.cargar(store);
  function save() { N.guardar(store, S); }
  function hoy() { return N.dia(Date.now()); }

  var SECCIONES = [
    ["esencial", "Lo esencial"], ["leccion", "La lección"], ["texto", "El texto"], ["argumento", "El argumento"],
    ["lectura", "Una lectura posible"], ["caso", "Un caso"], ["conceptos", "Conceptos"], ["literatura", "Literatura"],
    ["leer", "Para seguir"], ["quienes", "Quién es quién"], ["cuaderno", "Tu cuaderno"],
    ["final", "Terminé de leer"]
  ];
  var LETRAS = ["Chica", "Normal", "Grande", "Muy grande"];

  // ------------------------------------------------------------------ texto
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  /* The content's marks: ***x***, **x** (bold) and *x* (italics). */
  function md(s) {
    return esc(s)
      .replace(/\*\*\*([^*]+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*((?:[^*]|\*[^*]+\*)+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+?)\*/g, "<em>$1</em>");
  }
  /* Three or more « / » after a punctuation mark or so: a poem, in lines; « // » parts the stanzas. */
  function verso(p) {
    return p.split(" // ").map(function (e) { return '<p class="verso">' + md(e).split(" / ").join("<br>") + "</p>"; }).join("");
  }
  function parrafos(s, cls) {
    return String(s || "").split(/\n+/).filter(function (p) { return p.trim(); }).map(function (p) {
      if ((p.match(/[,;:.!?»\wáéíóúñ] \/ [\wáéíóúñÁÉÍÓÚÑ¡¿«]/g) || []).length >= 3 && p.indexOf("** / ") < 0 && !/a priori/.test(p)) return verso(p);
      return "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + md(p) + "</p>";
    }).join("");
  }
  function anio(a) { return a < 0 ? -a + " a. C." : String(a); }
  function plural(n, uno, varios) { return n + " " + (n === 1 ? uno : varios); }

  // ------------------------------------------------------------------ datos
  var indice = null, estaciones = {};
  function getJSON(f) {
    return fetch(DATA + f).then(function (r) {
      if (!r.ok) throw new Error("No se pudo cargar " + f + " (" + r.status + ")");
      return r.json();
    });
  }
  var pedidos = {};
  function datos(f) {
    if (!pedidos[f]) pedidos[f] = getJSON(f).catch(function (e) { delete pedidos[f]; throw e; });
    return pedidos[f];
  }
  function cargarIndice() {
    if (!indice) indice = getJSON("course.json");
    return indice;
  }
  function estacion(n) {
    if (!estaciones[n]) {
      estaciones[n] = cargarIndice().then(function (ix) {
        var s = ix.seasons.filter(function (x) { return x.n === n; })[0];
        if (!s) throw new Error("No hay estación " + n);
        return getJSON(s.file);
      }).catch(function (e) { delete estaciones[n]; throw e; });
    }
    return estaciones[n];
  }
  function infoSemana(ix, n) { return ix.weeks.filter(function (w) { return w.week === n; })[0] || null; }
  function semana(n) {
    return cargarIndice().then(function (ix) {
      var w = infoSemana(ix, n);
      if (!w) return null;
      return estacion(w.season).then(function (st) {
        return st.weeks.filter(function (x) { return x.week === n; })[0] || null;
      });
    });
  }
  function todas() {
    return cargarIndice().then(function (ix) {
      return Promise.all(ix.seasons.map(function (s) { return estacion(s.n); }));
    });
  }
  function eraDe(ix, n) { return ix.eras.filter(function (e) { return e.n === n; })[0]; }
  function estacionDe(ix, n) { return ix.seasons.filter(function (s) { return s.n === n; })[0]; }

  /* The route the reader is on (the first one if theirs is gone). */
  function recorrido(ix) {
    return ix.recorridos.filter(function (x) { return x.id === S.ajustes.recorrido; })[0] || ix.recorridos[0];
  }
  function leidasDe(ws) { return ws.filter(function (n) { return S.leidas[n] != null; }).length; }

  // ------------------------------------------------------------------ época y ajustes
  var eraURL = (/[?&]era=([1-9]|1[0-7])\b/.exec(location.search) || [])[1];
  function pintarEra(n) { html.setAttribute("data-era", eraURL || String(n || 1)); }
  function aplicarAjustes() {
    var t = S.ajustes.tema;
    if (t === "claro") html.setAttribute("data-theme", "light");
    else if (t === "oscuro") html.setAttribute("data-theme", "dark");
    else html.removeAttribute("data-theme");
    html.setAttribute("data-letra", String(S.ajustes.letra));
  }
  function cuantasLeidas() { return Object.keys(S.leidas).length; }

  // ------------------------------------------------------------------ navegación
  var NAV = [["inicio", "Camino", "camino"], ["repaso", "Repaso", "repaso"], ["explorar", "Biblioteca", "biblio"], ["cuaderno", "Cuaderno", "cuaderno"]];
  // the button of the bar that each screen lights up
  var EN_NAV = { semana: "inicio", corrido: "inicio", paso: "inicio", indice: "explorar", textos: "explorar", entero: "explorar", mapa: "explorar", recorridos: "explorar", recorrido: "explorar", hilos: "explorar",
                 hilo: "explorar", linea: "explorar", glosario: "explorar", historias: "explorar", historia: "explorar", laminas: "explorar" };
  function pintarNav(actual) {
    var n = N.paraHoy(S, hoy()).length;
    $nav.innerHTML = "<ul>" + NAV.map(function (x) {
      var badge = x[0] === "repaso" && n ? '<span class="badge" aria-label="' + plural(n, "tarjeta", "tarjetas") + ' para hoy">' + n + "</span>" : "";
      return '<li><a href="#' + x[0] + '"' + (x[0] === actual ? ' aria-current="page"' : "") + ">" +
        window.Iconos.svg(x[2]) +
        "<span>" + x[1] + "</span>" + badge + "</a></li>";
    }).join("") + "</ul>";
  }

  function ruta() {
    var h = decodeURIComponent((location.hash || "").replace(/^#\/?/, ""));
    var p = h.split("/");
    return { pantalla: p[0] || "inicio", n: parseInt(p[1], 10), id: p[1] || "", sec: p[2] || "" };
  }

  var salir = null;          // what the current screen does when it is left
  function alSalir(f) { var g = salir; salir = function () { if (g) g(); f(); }; }
  var turno = 0;             // so a slow screen does not draw over a newer one
  function render() {
    if (salir) { salir(); salir = null; }
    var r = ruta(), t = ++turno;
    // a section or a concept of a week is in the week read straight through
    if (r.pantalla === "semana" && r.sec) r.pantalla = "corrido";
    var propias = { indice: verIndice, corrido: verSemana, repaso: verRepaso, glosario: verGlosario, ajustes: verAjustes };
    var pant = propias[r.pantalla] || pasos[r.pantalla] || otras[r.pantalla] || pasos.inicio;
    pintarNav(pant === pasos.inicio ? "inicio" : EN_NAV[r.pantalla] || r.pantalla);
    $donde.textContent = "";
    Promise.resolve().then(function () { return pant(r, t); }).catch(function (e) {
      if (t !== turno) return;
      $app.innerHTML = '<section class="card"><h1 tabindex="-1">No se pudo abrir</h1><p>' + esc(e.message) +
        '</p><p>Revisá la conexión y probá de nuevo. Lo que ya abriste una vez se puede leer sin internet.</p>' +
        '<p><a class="btn" href="#inicio">Volver al inicio</a></p></section>';
      enfocar();
    });
  }
  function enfocar() {
    var h = $app.querySelector("h1");
    if (h) h.focus({ preventScroll: true });
  }
  function mostrar(t, htmlStr, era) {
    if (t !== turno) return false;
    pintarEra(era);
    $app.innerHTML = htmlStr;
    window.scrollTo(0, 0);
    return true;
  }

  function barra(n, total, label) {
    return '<div class="progreso" role="progressbar" aria-label="' + label + '" aria-valuemin="0" aria-valuemax="' + total +
      '" aria-valuenow="' + n + '"><i style="width:' + Math.round(100 * n / total) + '%"></i></div>';
  }

  /* The week after (or before) one, on the reader's route. */
  function vecina(ix, n, lado) {
    var v = N.vecinas(recorrido(ix).semanas, n, ix.nweeks)[lado === -1 ? 0 : 1];
    return v && infoSemana(ix, v);
  }
  function noHay(ix, t) {
    mostrar(t, '<section class="card"><h1 tabindex="-1">Esa semana no está</h1><p>El curso tiene ' + ix.nweeks +
      ' semanas.</p><p><a class="btn" href="#indice">Ir al índice</a></p></section>', S.era);
    enfocar();
  }
  /* The home when the route is over. */
  function todoLeido(ix, t) {
    var rec = recorrido(ix), todo = leidasDe(ix.weeks.map(function (w) { return w.week; })) >= ix.nweeks;
    if (mostrar(t, '<h1 tabindex="-1" class="portada">' + (todo ? "Leíste todo" : "Terminaste este recorrido") + '</h1><section class="card destacada"><p>' +
      (todo ? "Las " + ix.nweeks + " semanas están leídas. Quedan el repaso, los hilos y las obras enteras que cada semana recomienda."
        : "Leíste todas las semanas de «" + esc(rec.nombre) + "». Hay otros recorridos, y lo que ya leíste cuenta en todos.") +
      '</p><p class="acciones"><a class="btn principal" href="' + (todo ? "#hilos" : "#recorridos") + '">' + (todo ? "Ver los hilos" : "Elegir otro recorrido") +
      '</a><a class="btn sec" href="#repaso">Repasar</a></p></section>', S.era)) enfocar();
  }
  // ------------------------------------------------------------------ índice
  function filaSemana(w, viene) {
    var ok = S.leidas[w.week] != null;
    return "<li" + (viene === true ? ' class="viene"' : "") + "><a class=\"fila" + (w.repaso ? " es-repaso" : "") + "\" href=\"#semana/" + w.week + "\">" +
      '<span class="num">' + w.week + "</span>" +
      '<span class="tit">' + md(w.title) + "<small>" + esc(w.rama.length ? w.rama.join(" · ") : w.tema) + "</small></span>" +
      (ok ? '<span class="ok" role="img" aria-label="leída">✓</span>' : '<span class="ok" aria-hidden="true"></span>') + "</a></li>";
  }
  function verIndice(r, t) {
    return cargarIndice().then(function (ix) {
      var rec = recorrido(ix);
      var foco = N.siguiente(rec.semanas, S.leidas, S.donde ? S.donde.semana : null) || 1;
      var abierta = (infoSemana(ix, foco) || ix.weeks[0]).season;
      var out = '<h1 tabindex="-1">Índice</h1><p class="lead">' + ix.nweeks + " semanas en " + ix.seasons.length +
        " estaciones. Podés abrir cualquiera." +
        (ix.weeks.some(function (w) { return w.tras; }) ? " Las que llevan una marca al costado son del tercer ciclo: se leen ahí." : "") + "</p>" +
        '<p class="muted">Vas por el recorrido <a href="#recorrido/' + rec.id + '">' + esc(rec.nombre) + '</a>. <a href="#recorridos">Ver los otros</a>.</p>' +
        '<nav class="saltos" aria-label="Ir a una estación"><ul>' + ix.seasons.map(function (s) {
          return '<li><button type="button" class="chip" data-ir="est-' + s.n + '" aria-label="Estación ' + s.n + '">' + s.n + "</button></li>";
        }).join("") + "</ul></nav>";
      var CICLOS = { 1: ["Primer ciclo", "La historia entera, con cada tradición en su momento."],
                     2: ["Segundo ciclo", "La vuelta despacio: Asia, el islam y el judaísmo, África, América Latina, la teología, lo que faltaba de Occidente y el oficio."],
                     3: ["Tercer ciclo", "Lo que faltaba. Cada una de estas semanas se lee en su lugar, entre las de los otros dos ciclos."] };
      // the weeks of the third cycle that are read after week n
      var entran = function (n) {
        return ix.weeks.filter(function (w) { return w.tras === n; }).map(function (w) { return filaSemana(w, true) + entran(w.week); }).join("");
      };
      out += ix.seasons.map(function (s, i) {
        var ws = ix.weeks.filter(function (w) { return w.season === s.n; });
        var leidas = leidasDe(ws.map(function (w) { return w.week; }));
        var ciclo = !i || ix.seasons[i - 1].ciclo !== s.ciclo ? '<header class="ciclo"><h2>' + CICLOS[s.ciclo][0] + '</h2><p class="muted">' +
          CICLOS[s.ciclo][1] + "</p></header>" : "";
        return ciclo + '<details class="estacion" id="est-' + s.n + '"' + (s.n === abierta ? " open" : "") + "><summary>" +
          '<h3 id="h-est-' + s.n + '"><span class="sobre">Estación ' + s.n + "</span> " + md(s.name) + "</h3>" +
          '<span class="muted">Semanas ' + s.weeks[0] + " a " + s.weeks[1] + " · leídas " + leidas + " de " + ws.length + "</span></summary>" +
          '<ol class="semanas">' + ws.map(function (w) { return filaSemana(w) + (s.ciclo < 3 ? entran(w.week) : ""); }).join("") + "</ol></details>";
      }).join("");
      if (!mostrar(t, out, S.era)) return;
      $app.querySelectorAll("[data-ir]").forEach(function (b) {
        b.addEventListener("click", function () {
          var el = document.getElementById(b.getAttribute("data-ir"));
          if (el) { el.open = true; el.scrollIntoView(); el.querySelector("summary").focus({ preventScroll: true }); }
        });
      });
      enfocar();
    });
  }

  // ------------------------------------------------------------------ una semana
  function bloque(b, tag) {
    var out = '<div class="bloque">' + (tag ? '<h1 tabindex="-1">' + md(b.h) + "</h1>" : "<h4>" + md(b.h) + "</h4>") + parrafos(b.r);
    if (b.table) {
      // a column of short cells doesn't ask for room: the table fits a phone better
      var filas = (b.table.head ? [b.table.head] : []).concat(b.table.rows);
      var breve = filas[0].map(function (_, k) { return filas.every(function (f) { return String(f[k] || "").length <= 12; }) ? ' class="breve"' : ""; });
      out += '<div class="tabla" role="region" tabindex="0" aria-label="Tabla: ' + esc(b.h.replace(/\*/g, "")) + '"><table>' +
        (b.table.head ? "<thead><tr>" + b.table.head.map(function (c, k) { return '<th scope="col"' + breve[k] + ">" + md(c) + "</th>"; }).join("") + "</tr></thead>" : "") +
        "<tbody>" + b.table.rows.map(function (row) {
          return "<tr>" + row.map(function (c, k) { return "<td" + breve[k] + ">" + md(c) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table></div>";
    }
    (b.ex || []).forEach(function (e) {
      var cita = /^\s*«/.test(e[0]);
      out += '<figure class="' + (cita ? "cita" : "ejemplo") + '">' +
        (cita ? "<blockquote><p>" + md(e[0]) + "</p></blockquote>" : '<p class="ej-t">' + md(e[0]) + "</p>") +
        (e[1] ? "<figcaption>" + md(e[1]) + "</figcaption>" : "") + "</figure>";
    });
    if (b.warn) out += '<aside class="ojo"><p><strong>Ojo.</strong> ' + md(b.warn) + "</p></aside>";
    if (b.tip) out += '<aside class="dato"><p><strong>Fijate.</strong> ' + md(b.tip) + "</p></aside>";
    if (b.more && b.more.length) out += '<aside class="mas">' + b.more.map(function (m) { return "<p>" + md(m) + "</p>"; }).join("") + "</aside>";
    return out + "</div>";
  }

  function seccion(id, titulo, cuerpo) {
    return '<section class="sec" id="sec-' + id + '" aria-labelledby="h-' + id + '"><h2 id="h-' + id + '">' + titulo + "</h2>" + cuerpo + "</section>";
  }

  function derechos(sm) {
    return sm.derechos === "dp"
      ? "Texto de dominio público, " + (sm.traduccion === "original" ? "en su castellano original, con la ortografía de hoy." : sm.traduccion === "resumen" ? "contado en nuestras palabras." : "en traducción propia, abreviada donde hace falta.")
      : "El texto no es de dominio público: va contado en nuestras palabras, con citas breves del autor, traducidas por nosotros cuando hace falta.";
  }
  function tramoHTML(tr) {
    return '<div class="texto-fuente">' + parrafos(tr.texto) + "</div>" +
      (tr.citas || []).map(function (c) {
        return '<figure class="cita palabras"><p class="etq">En sus palabras</p><blockquote><p>«' + md(c[0]) + "»</p></blockquote><figcaption>" + md(c[1]) + "</figcaption></figure>";
      }).join("") +
      (tr.glosas && tr.glosas.length ? '<aside class="glosas" aria-label="Notas"><h4>Notas</h4><dl>' +
        tr.glosas.map(function (g) { return "<div><dt>" + md(g[0]) + "</dt><dd>" + md(g[1]) + "</dd></div>"; }).join("") + "</dl></aside>" : "");
  }
  /* The way from a week to the whole text, at the part of its passage. */
  function enterosHTML(w) {
    return (w.enteros || []).map(function (x) {
      return '<p class="al-entero"><a class="btn" href="#entero/' + esc(x[0]) + "/" + x[1] + '">Leer el texto completo</a> <span class="muted">' +
        md(x[3]) + (x[4] && x[4] !== "entero" ? ", " + md(x[4]) : "") + " · " + x[5] + " min esta parte</span></p>";
    }).join("");
  }
  function literaturaHTML(w) {
    return '<p class="muted">Ficción, poesía, teatro y cine donde aparecen las ideas de la semana.</p><ul class="obras">' + w.literatura.map(function (o) {
      return "<li><p><strong>" + md(o.autor) + "</strong>, <cite>" + md(o.obra) + "</cite> <span class=\"muted\">(" + esc(anio(o.año)) + ", " + esc(o.tipo) + ")</span>" +
        (o.dp ? ' <span class="sello">dominio público</span>' : "") + "</p><p>" + md(o.por_que) + "</p></li>";
    }).join("") + "</ul>";
  }
  function leerHTML(w) {
    return (w.leer && w.leer.length ? '<p class="muted">Obras para leer enteras, o por dónde entrarles.</p><ul class="obras">' + w.leer.map(function (o) {
      return "<li><p><strong>" + md(o.autor) + "</strong>, <cite>" + md(o.obra) + "</cite></p><p>" + md(o.que) + "</p></li>";
    }).join("") + "</ul>" : "") +
      (w.hilos && w.hilos.length ? "<h3>Los hilos que pasan por acá</h3>" + '<ul class="chips">' + w.hilos.map(function (h) {
        return '<li><a class="chip" href="#hilo/' + esc(h[0]) + '">' + md(h[1]) + "</a></li>";
      }).join("") + "</ul>" : "");
  }
  function quienesHTML(w) {
    return '<ul class="quienes">' + w.quienes.map(function (p) {
      return "<li><strong>" + md(p[0]) + '</strong> <span class="muted">' + esc(vida(p[1], p[2])) + " · " + esc(p[3]) + "</span><p>" + md(p[4]) + "</p></li>";
    }).join("") + "</ul>" + '<p><a href="#linea">Verlos en la línea de tiempo</a></p>';
  }

  function cuerpoSemana(w) {
    var secs = [];
    secs.push(["esencial", '<p class="lead">' + md(w.focus) + '</p><ul class="claves">' +
      w.keys.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul>"]);
    secs.push(["leccion", parrafos(w.lesson.intro, "intro") + w.lesson.parts.map(function (p, i) {
      return '<div class="parte"><h3><span class="sobre">Parte ' + (i + 1) + "</span> " + md(p.h) + "</h3>" +
        p.blocks.map(function (b) { return bloque(b); }).join("") + "</div>";
    }).join("")]);
    var sm = w.seminario;
    if (sm) {
      secs.push(["texto",
        '<p class="fuente"><strong>' + md(sm.autor) + "</strong>, <cite>" + md(sm.obra) + "</cite>, " + md(sm.pasaje) + "</p>" +
        parrafos(sm.contexto, "contexto") + '<p class="aviso">' + esc(derechos(sm)) + "</p>" +
        sm.tramos.map(function (tr, i) {
          return '<div class="tramo"><h3><span class="sobre">Tramo ' + (i + 1) + " de " + sm.tramos.length + "</span></h3>" +
            tramoHTML(tr) + "</div>";
        }).join("") + enterosHTML(w)]);
      var mp = sm.mapa;
      secs.push(["argumento",
        '<p class="muted">El argumento central del texto, paso a paso: las premisas, en orden, llevan a la conclusión.</p>' +
        '<ol class="premisas">' + mp.premisas.map(function (p) { return "<li>" + md(p) + "</li>"; }).join("") + "</ol>" +
        (mp.implicita ? '<p class="implicita"><span class="etq">La premisa que no se dice</span> ' + md(mp.implicita) + "</p>" : "") +
        '<p class="conclusion"><span class="etq">Por lo tanto</span> ' + md(mp.conclusion) + "</p>" +
        '<div class="debate"><div class="objecion"><h3>La objeción</h3>' + parrafos(mp.objecion) + "</div>" +
        '<div class="replica"><h3>La réplica</h3>' + parrafos(mp.replica) + "</div></div>"]);
      if (sm.modelo) {
        secs.push(["lectura", '<p class="muted">Una manera de tomar posición frente al texto, con sus razones. Habla un lector inventado, y no es la única manera.</p>' +
          '<div class="modelo">' + parrafos(sm.modelo) + "</div>"]);
      }
    }
    if (w.dilemas && w.dilemas.length) {
      secs.push(["caso", w.dilemas.map(function (d, i) {
        return '<div class="caso">' + (w.dilemas.length > 1 ? '<h3><span class="sobre">Caso ' + (i + 1) + "</span></h3>" : "") +
          parrafos(d.caso) + (d.pregunta ? '<p class="la-pregunta"><strong>' + md(d.pregunta) + "</strong></p>" : "") +
          '<p class="muted">Las posiciones posibles, quién las sostendría y qué tienen que responder:</p>' +
          '<div class="posiciones">' + d.opciones.map(function (o) {
            return '<article class="posicion"><h4>' + md(o.texto) + "</h4>" +
              '<p><span class="etq">Quién</span> ' + md(o.escuela) + "</p>" +
              '<p><span class="etq">Por qué</span> ' + md(o.porque) + "</p>" +
              '<p><span class="etq">La objeción</span> ' + md(o.objecion) + "</p></article>";
          }).join("") + "</div>" +
          (d.despues ? '<p class="despues"><strong>Una vuelta más.</strong> ' + md(d.despues) + "</p>" : "") + "</div>";
      }).join("")]);
    }
    if (w.vocab && w.vocab.length) {
      secs.push(["conceptos", '<dl class="conceptos">' + w.vocab.map(function (v, i) {
        return '<div class="concepto" id="c-' + w.week + "-" + i + '"><dt>' + md(v[0]) + "</dt><dd>" +
          "<p>" + md(v[1]) + "</p>" + '<p class="ej">' + md(v[2]) + "</p>" +
          '<p class="nc"><span class="etq">No confundir</span> ' + md(v[3]) + "</p></dd></div>";
      }).join("") + "</dl>"]);
    }
    if (w.literatura && w.literatura.length) {
      secs.push(["literatura", literaturaHTML(w)]);
    }
    if ((w.leer && w.leer.length) || (w.hilos && w.hilos.length)) secs.push(["leer", leerHTML(w)]);
    if (w.quienes && w.quienes.length) secs.push(["quienes", quienesHTML(w)]);
    secs.push(["cuaderno", notaHTML("w" + w.week)]);
    return secs;
  }
  function vida(a, b) {
    if (b == null) return "n. " + anio(a);
    return a < 0 && b < 0 ? -a + "-" + -b + " a. C." : anio(a) + "-" + (a < 0 ? b + " d. C." : b);
  }

  /* The notebook inside a screen: the note, or a button to write one.  The
     box to write only shows up when asked for. */
  function notaHTML(id) {
    var n = S.notas[id];
    return '<div class="nota" data-nota="' + esc(id) + '">' +
      (n ? '<div class="nota-texto">' + parrafosLlanos(n.t) + '</div><p class="muted">Anotado el ' + N.fecha(n.d) + ".</p>"
         : '<p class="muted">Un lugar para lo que pensás vos: lo que te convenció, lo que no, lo que se te ocurrió. Queda en este teléfono.</p>') +
      '<p><button type="button" class="btn sec" data-anotar>' + (n ? "Seguir escribiendo" : "Anotar") + "</button></p></div>";
  }
  function parrafosLlanos(s) {
    return String(s).split(/\n+/).filter(function (p) { return p.trim(); }).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function conectarNotas(root) {
    root.querySelectorAll("[data-nota]").forEach(function (box) {
      var id = box.getAttribute("data-nota");
      box.querySelector("[data-anotar]").addEventListener("click", function () {
        box.innerHTML = '<label class="oculto" for="nota-' + esc(id) + '">Tu nota</label><textarea id="nota-' + esc(id) + '" rows="8"></textarea>' +
          '<p class="acciones"><button type="button" class="btn" data-listo>Listo</button><span class="muted" role="status"></span></p>';
        var ta = box.querySelector("textarea"), st = box.querySelector("[role=status]"), tm = null;
        ta.value = (S.notas[id] || {}).t || "";
        function alto() { ta.style.height = "auto"; ta.style.height = Math.max(180, ta.scrollHeight + 4) + "px"; }
        function guardarNota() {
          clearTimeout(tm);
          N.anotar(S, id, ta.value, hoy());
          st.textContent = N.guardar(store, S) ? "Guardado." : "No se pudo guardar: el teléfono no tiene lugar.";
        }
        ta.addEventListener("input", function () { alto(); clearTimeout(tm); tm = setTimeout(guardarNota, 400); });
        ta.addEventListener("blur", guardarNota);
        box.querySelector("[data-listo]").addEventListener("click", function () {
          guardarNota();
          var nuevo = document.createElement("div");
          nuevo.innerHTML = notaHTML(id);
          box.replaceWith(nuevo.firstChild);
          conectarNotas(root);
        });
        alto();
        ta.focus();
      });
    });
  }

  function cuerpoRepaso(w, st) {
    var secs = [["esencial", parrafos(w.intro, "lead")]];
    w.semanas.forEach(function (n) {
      var x = st.weeks.filter(function (y) { return y.week === n; })[0];
      if (!x) return;
      secs.push(["r" + n, '<p class="lead">' + md(x.focus) + '</p><ul class="claves">' +
        x.keys.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul>" +
        '<p><a class="btn sec" href="#semana/' + n + '">Abrir la semana ' + n + "</a></p>", "Semana " + n + " · " + x.title]);
    });
    return secs;
  }

  function finalHTML(w) {
    var d = S.leidas[w.week];
    if (d != null) {
      return '<p class="hecho" role="status">✓ La terminaste de leer el ' + N.fecha(d) + "." +
        (w.repaso ? "" : " Lo esencial y los conceptos vuelven a aparecer en Repaso para releerlos.") + "</p>";
    }
    return '<p><button type="button" class="btn principal" id="termine">Terminé de leer</button></p>' +
      '<p class="muted">' + (w.repaso ? "La marca como leída."
        : "La marca como leída y agenda su repaso: lo esencial y cada concepto vuelven a +1, +7, +30 y +90 días para releerlos.") + "</p>";
  }

  function verSemana(r, t) {
    var n = r.n;
    return cargarIndice().then(function (ix) {
      return semana(n).then(function (w) {
        if (!w) return noHay(ix, t);
        return (w.repaso ? estacion(w.season) : Promise.resolve(null)).then(function (st) {
          dibujarSemana(ix, w, st, r, t);
        });
      });
    });
  }

  function dibujarSemana(ix, w, st, r, t) {
    var est = estacionDe(ix, w.season), era = eraDe(ix, w.era);
    var secs = w.repaso ? cuerpoRepaso(w, st) : cuerpoSemana(w);
    var nombres = {};
    SECCIONES.forEach(function (s) { nombres[s[0]] = s[1]; });
    secs.push(["final", finalHTML(w)]);
    var titulo = function (s) { return s[2] ? md(s[2]) : (s[0] === "esencial" && w.repaso ? "Lo que repasa" : nombres[s[0]]); };
    var corto = function (s) {
      if (/^r\d+$/.test(s[0])) return "Semana " + s[0].slice(1);
      return s[0] === "esencial" && w.repaso ? "Lo que repasa" : nombres[s[0]];
    };
    var prev = vecina(ix, w.week, -1), next = vecina(ix, w.week);
    var out = '<article class="semana' + (w.repaso ? " repaso-estacion" : "") + '">' +
      '<header class="sem-cab"><p class="sobre">Semana ' + w.week + " de " + ix.nweeks + " · Estación " + est.n + "</p>" +
      '<h1 tabindex="-1">' + md(w.title) + "</h1>" +
      (w.rama.length ? '<p class="ramas">' + esc(w.rama.join(" · ")) + "</p>" : "") +
      '<p class="muted">' + md(est.name) + " · " + esc(era.name) + (w.min ? " · unos " + w.min + " minutos" : "") + '</p><p><a href="#semana/' + w.week + '">Leerla por pasos</a></p></header>' +
      '<nav class="toc" aria-label="Secciones de la semana"><ul>' + secs.map(function (s) {
        return '<li><button type="button" data-ir="' + s[0] + '">' + esc(corto(s)) + "</button></li>";
      }).join("") + "</ul></nav>" +
      secs.map(function (s) { return seccion(s[0], titulo(s), s[1]); }).join("") +
      '<nav class="vecinas" aria-label="Otras semanas">' +
      (prev ? '<a href="#corrido/' + prev.week + '" rel="prev">← Semana ' + prev.week + "</a>" : "<span></span>") +
      (next ? '<a href="#corrido/' + next.week + '" rel="next">Semana ' + next.week + " →</a>" : "<span></span>") +
      "</nav></article>";
    if (!mostrar(t, out, w.era)) return;
    $donde.textContent = "Semana " + w.week;
    conectarNotas($app);

    var ids = secs.map(function (s) { return s[0]; });
    var botones = $app.querySelectorAll(".toc button");
    function ir(id) {
      var el = document.getElementById("sec-" + id) || document.getElementById(id);
      if (!el) return;
      el.scrollIntoView();
      if (el.classList.contains("concepto")) el.classList.add("destino");
      var h = el.querySelector("h2") || el;
      if (h.tabIndex < 0 && !h.hasAttribute("tabindex")) h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
    botones.forEach(function (b) { b.addEventListener("click", function () { ir(b.getAttribute("data-ir")); }); });

    // where it was left: the section and the scroll
    function actual() {
      var cur = ids[0];
      ids.forEach(function (id) {
        var el = document.getElementById("sec-" + id);
        if (el && el.getBoundingClientRect().top < 160) cur = id;
      });
      return cur;
    }
    function marcarToc(cur) {
      botones.forEach(function (b) {
        if (b.getAttribute("data-ir") === cur) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      });
    }
    var timer = null;
    // the place is kept as the section and how far into it (dy), so it
    // survives a change of font or of letter size; y, as a fallback
    function recordar() {
      var cur = actual(), y = Math.round(window.scrollY);
      var el = document.getElementById("sec-" + cur);
      var dy = el ? Math.round(-el.getBoundingClientRect().top) : 0;
      marcarToc(cur);
      S.pos[w.week] = { sec: cur, dy: dy, y: y };
      S.donde = { semana: w.week, sec: cur, y: y };
      save();
    }
    function volver(p) {
      var el = p.sec && document.getElementById("sec-" + p.sec);
      if (el && p.dy != null) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY + p.dy));
      else window.scrollTo(0, p.y || 0);
    }
    var tocado = false;
    function toca() { tocado = true; }
    ["touchstart", "wheel", "keydown", "mousedown"].forEach(function (ev) { window.addEventListener(ev, toca, { passive: true }); });
    function onScroll() {
      if (timer) return;
      timer = setTimeout(function () { timer = null; recordar(); }, 200);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    alSalir(function () {
      window.removeEventListener("scroll", onScroll);
      ["touchstart", "wheel", "keydown", "mousedown"].forEach(function (ev) { window.removeEventListener(ev, toca); });
      if (timer) { clearTimeout(timer); timer = null; recordar(); }
    });

    var termine = document.getElementById("termine");
    if (termine) termine.addEventListener("click", function () { terminar(w, next); });

    // open where it was left (or at the section of the address)
    var pos = S.pos[w.week];
    if (r.sec) ir(r.sec);
    else if (pos && (pos.y || pos.dy)) {
      volver(pos);
      // the fonts may arrive later and move the text: once more, if the reader did not move
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { if (t === turno && !tocado) volver(pos); });
      }
    } else window.scrollTo(0, 0);
    if (!r.sec) enfocar();
    S.donde = { semana: w.week, sec: (pos && !r.sec && pos.sec) || r.sec || "esencial", y: Math.round(window.scrollY) };
    save();
    marcarToc(actual());
  }

  function leida(w) {
    N.marcarLeida(S, w.week, (w.vocab || []).map(function (v) { return v[0]; }), hoy(), !!w.repaso);
    S.era = w.era;
    delete S.en[w.week];
    save();
  }
  function terminar(w, next) {
    leida(w);
    var box = document.getElementById("sec-final");
    if (box) {
      box.innerHTML = '<h2 id="h-final" tabindex="-1">Terminé de leer</h2>' + finalHTML(w) + siguienteHTML(next);
      document.getElementById("h-final").focus({ preventScroll: true });
    }
    pintarNav("indice");
  }
  function siguienteHTML(next) {
    return "<p>" + (next ? '<a class="btn sec" href="#semana/' + next.week + '" data-sig>Leer la semana ' + next.week + ": " + md(next.title) + "</a> "
      : '<a class="btn sec" href="#recorridos">Elegir otro recorrido</a> ') + '<a class="btn sec" href="#inicio">Ir al inicio</a></p>';
  }

  // ------------------------------------------------------------------ repaso
  function verRepaso(r, t) {
    var lista = N.paraHoy(S, hoy());
    var semanas = {};
    lista.forEach(function (c) { semanas[c.w] = 1; });
    return cargarIndice().then(function (ix) {
      return Promise.all(Object.keys(semanas).map(function (n) { return semana(+n); })).then(function (ws) {
        var porN = {};
        ws.forEach(function (w) { if (w) porN[w.week] = w; });
        // cards whose week or concept is no longer in the course go
        var antes = Object.keys(S.tarjetas).length;
        N.limpiar(S, function (id, c) {
          if (!semanas[c.w]) return true;
          var w = porN[c.w];
          if (!w || w.repaso) return false;
          return c.t === "s" || w.vocab.some(function (v) { return v[0] === c.term; });
        });
        if (Object.keys(S.tarjetas).length !== antes) { save(); lista = N.paraHoy(S, hoy()); }
        var out = '<h1 tabindex="-1">Repaso</h1>' + (lista.length ? '<p class="muted" id="quedan" role="status"></p><div class="progreso" aria-hidden="true"><i id="rep-barra" style="width:0"></i></div>' : "") +
          '<div id="mazo"></div>';
        if (!mostrar(t, out, S.era)) return;
        mazo(lista, porN);
        enfocar();
      });
    });
  }
  /* One card at a time: the concept first, to remember it; then its back. */
  function mazo(lista, porN) {
    var box = document.getElementById("mazo"), i = 0, total = lista.length;
    function pintar(foco) {
      if (i >= total) {
        box.innerHTML = vacioHTML();
        if (total) { document.getElementById("quedan").textContent = ""; document.getElementById("rep-barra").style.width = "100%"; }
      } else {
        document.getElementById("quedan").textContent = (i + 1) + " de " + total + " para hoy";
        document.getElementById("rep-barra").style.width = 100 * i / total + "%";
        box.innerHTML = tarjetaHTML(lista[i], porN[lista[i].w]);
        var dar = box.querySelector("[data-vuelta]");
        if (dar) dar.addEventListener("click", function () {
          box.querySelector(".dorso").hidden = false;
          dar.remove();
          box.querySelector("[data-releido]").focus({ preventScroll: true });
        });
        box.querySelector("[data-releido]").addEventListener("click", function () { mover(N.releida); });
        box.querySelector("[data-otra]").addEventListener("click", function () { mover(N.otraVez); });
      }
      var h = foco && box.querySelector("h2");
      if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); window.scrollTo(0, 0); }
    }
    function mover(f) {
      f(S, lista[i].id, hoy());
      save();
      i++;
      pintar(true);
      pintarNav("repaso");
    }
    pintar(false);
  }
  function vacioHTML() {
    var prox = N.proxima(S, hoy());
    var hechas = S.hechas.dia === hoy() ? S.hechas.n : 0;
    var tope = hechas >= N.TOPE && N.vencidas(S, hoy()).length;
    return '<section class="card vacio"><h2>Nada más para hoy</h2><p>' +
      (tope ? "Ya releíste " + hechas + " tarjetas hoy, el máximo por día. Las que faltan siguen mañana."
        : !Object.keys(S.tarjetas).length ? "Todavía no hay tarjetas. Cuando termines una semana, lo esencial y sus conceptos vuelven acá: al otro día, a la semana, al mes y a los tres meses."
        : "Releíste todo lo que vencía." + (prox != null ? " Lo próximo vuelve el " + N.fecha(prox) + "." : "")) +
      '</p><p><a class="btn sec" href="#inicio">Volver al camino</a></p></section>';
  }
  function tarjetaHTML(c, w) {
    var v = c.t === "c" && w.vocab.filter(function (x) { return x[0] === c.term; })[0];
    return '<article class="card tarjeta" data-id="' + esc(c.id) + '"><p class="sobre">Semana ' + w.week + (v ? " · Concepto" : " · Lo esencial") + "</p>" +
      (v ? "<h2>" + md(v[0]) + '</h2><p class="ej">' + md(v[2]) + '</p><p><button type="button" class="btn sec" data-vuelta>Dar vuelta</button></p><div class="dorso" hidden><p>' + md(v[1]) +
        '</p><p class="nc"><span class="etq">No confundir</span> ' + md(v[3]) + "</p>"
        : "<h2>" + md(w.title) + '</h2><div class="dorso"><ul class="claves">' + w.keys.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul>") +
      '<div class="acciones"><button type="button" class="btn principal" data-releido>Releído</button><button type="button" class="btn sec" data-otra>Mañana otra vez</button></div>' +
      '<p><a href="#corrido/' + w.week + (v ? "/c-" + w.week + "-" + c.o : "") + '">Releer la semana</a></p></div></article>';
  }

  // ------------------------------------------------------------------ glosario
  var glosario = null;
  function entradas() {
    if (!glosario) {
      glosario = todas().then(function (sts) {
        var out = [];
        sts.forEach(function (st) {
          st.weeks.forEach(function (w) {
            (w.vocab || []).forEach(function (v, i) {
              out.push({ term: v[0], def: v[1], ex: v[2], nc: v[3], w: w.week, title: w.title, i: i,
                         k: N.norm(v[0].replace(/\*/g, "")), kd: N.norm(v[1]) });
            });
          });
        });
        out.sort(function (a, b) { return a.k < b.k ? -1 : a.k > b.k ? 1 : a.w - b.w; });
        return out;
      }).catch(function (e) { glosario = null; throw e; });
    }
    return glosario;
  }
  function verGlosario(r, t) {
    return entradas().then(function (all) {
      var out = '<h1 tabindex="-1">Glosario</h1>' +
        '<p class="lead">Los ' + all.length + " conceptos del curso, cada uno con su semana.</p>" +
        '<div class="buscador"><label for="buscar">Buscar un concepto</label>' +
        '<input type="search" id="buscar" autocomplete="off" spellcheck="false" placeholder="Por ejemplo: logos, virtud, a priori"></div>' +
        '<p class="muted" id="cuantos" role="status" aria-live="polite"></p><ul class="glosario" id="lista"></ul>';
      if (!mostrar(t, out, S.era)) return;
      var input = document.getElementById("buscar"), lista = document.getElementById("lista"), cuantos = document.getElementById("cuantos");
      function pintar() {
        var q = input.value, res = N.buscar(all, q);
        cuantos.textContent = q.trim() ? (res.length ? plural(res.length, "concepto", "conceptos") + " para «" + q.trim() + "»."
          : "Ningún concepto para «" + q.trim() + "».") : plural(all.length, "concepto", "conceptos") + ", de la A a la Z.";
        lista.innerHTML = res.map(function (e) {
          return "<li><details><summary><span class=\"t\">" + md(e.term) + '</span> <span class="w">semana ' + e.w + "</span></summary>" +
            "<p>" + md(e.def) + "</p>" + '<p class="ej">' + md(e.ex) + "</p>" +
            '<p class="nc"><span class="etq">No confundir</span> ' + md(e.nc) + "</p>" +
            '<p><a href="#corrido/' + e.w + "/c-" + e.w + "-" + e.i + '">Ir a la semana ' + e.w + ": " + md(e.title) + "</a></p></details></li>";
        }).join("");
      }
      var tm = null;
      input.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(pintar, 120); });
      pintar();
      enfocar();
    });
  }

  /* Downloads a text as a file, with today's date in its name. */
  function bajar(nombre, ext, tipo, texto) {
    var a = document.createElement("a"), d = new Date();
    a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
    a.download = nombre + "-" + d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) + ext;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  // ------------------------------------------------------------------ ajustes
  var aviso = null;          // [id, text]: what the settings say after redrawing
  function verAjustes(r, t) {
    var tema = S.ajustes.tema, letra = S.ajustes.letra;
    var radio = function (name, val, label, on) {
      return '<label class="opcion"><input type="radio" name="' + name + '" value="' + val + '"' + (on ? " checked" : "") + "> " + label + "</label>";
    };
    var leidas = cuantasLeidas(), tarjetas = Object.keys(S.tarjetas).length;
    var out = '<h1 tabindex="-1">Ajustes</h1>' +
      '<section class="card" aria-labelledby="h-prog"><h2 id="h-prog">Tu progreso</h2>' +
      "<p>" + plural(leidas, "semana leída", "semanas leídas") + ", " + plural(tarjetas, "tarjeta", "tarjetas") + " de repaso" + (Object.keys(S.notas).length ? " y " + plural(Object.keys(S.notas).length, "nota", "notas") + " en el cuaderno" : "") + ". Queda guardado en este teléfono.</p>" +
      '<p class="acciones"><button type="button" class="btn" id="exportar">Exportar el progreso</button>' +
      '<button type="button" class="btn sec" id="importar">Importar una copia</button></p>' +
      '<input type="file" id="archivo" accept="application/json,.json" hidden>' +
      '<p id="msg-prog" role="status"></p></section>' +
      '<section class="card peligro" aria-labelledby="h-reset"><h2 id="h-reset">Reiniciar</h2>' +
      "<p>Para volver a empezar desde la primera semana.</p>" +
      '<p><button type="button" class="btn alerta" id="reset">Reiniciar</button></p>' +
      '<div id="confirmar" role="group" aria-labelledby="h-reset" hidden><p><strong>¿Qué querés borrar?</strong> No se puede deshacer; si dudás, antes exportá una copia.</p>' +
      '<p class="acciones col"><button type="button" class="btn alerta" id="reset-camino">El progreso, y conservar el cuaderno</button>' +
      '<button type="button" class="btn alerta" id="reset-todo">Todo, también el cuaderno</button>' +
      '<button type="button" class="btn sec" id="reset-no">Cancelar</button></p></div>' +
      '<p id="msg-reset" role="status"></p></section>' +
      '<section class="card"><fieldset><legend><h2>Tema</h2></legend>' +
      radio("tema", "auto", "Automático (el del teléfono)", tema === "auto") + radio("tema", "claro", "Claro", tema === "claro") +
      radio("tema", "oscuro", "Oscuro", tema === "oscuro") + "</fieldset></section>" +
      '<section class="card"><fieldset><legend><h2>Tamaño de la letra</h2></legend>' +
      LETRAS.map(function (l, i) { return radio("letra", i, l, letra === i); }).join("") +
      '<p class="muestra">«Una vida sin examen no merece ser vivida.» (Platón, <cite>Apología</cite> 38a)</p></fieldset></section>' +
      '<p class="muted pie">Ágora ' + APP_VERSION + ". Funciona sin internet: lo que se abre una vez queda en el teléfono.</p>";
    if (!mostrar(t, out, S.era)) return;
    if (aviso) { document.getElementById(aviso[0]).textContent = aviso[1]; aviso = null; }
    $app.querySelectorAll('input[name="tema"]').forEach(function (i) {
      i.addEventListener("change", function () { S.ajustes.tema = i.value; save(); aplicarAjustes(); });
    });
    $app.querySelectorAll('input[name="letra"]').forEach(function (i) {
      i.addEventListener("change", function () { S.ajustes.letra = +i.value; save(); aplicarAjustes(); });
    });
    var msg = document.getElementById("msg-prog");
    document.getElementById("exportar").addEventListener("click", function () {
      bajar("agora-progreso", ".json", "application/json", JSON.stringify(N.exportar(S), null, 1));
      msg.textContent = "Listo: se descargó la copia. Guardala donde quieras; con «Importar una copia» la recuperás acá o en otro teléfono.";
    });
    var archivo = document.getElementById("archivo");
    document.getElementById("importar").addEventListener("click", function () { archivo.click(); });
    archivo.addEventListener("change", function () {
      var f = archivo.files && archivo.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          S = N.importar(String(fr.result));
          save();
          aplicarAjustes();
          aviso = ["msg-prog", "Listo: se cargó la copia (" + plural(cuantasLeidas(), "semana leída", "semanas leídas") + ")."];
          render();
        } catch (e) {
          msg.textContent = "No se pudo importar: " + e.message;
        }
        archivo.value = "";
      };
      fr.readAsText(f);
    });
    var conf = document.getElementById("confirmar");
    document.getElementById("reset").addEventListener("click", function () {
      conf.hidden = false;
      document.getElementById("reset-no").focus();
    });
    document.getElementById("reset-no").addEventListener("click", function () {
      conf.hidden = true;
      document.getElementById("reset").focus();
    });
    var reiniciar = function (conCuaderno) {
      S = N.reiniciar(S, conCuaderno);
      save();
      aviso = ["msg-reset", "Listo: empezás de nuevo desde la semana 1" + (conCuaderno ? "; el cuaderno sigue como estaba." : ", con el cuaderno en blanco.")];
      render();
    };
    document.getElementById("reset-camino").addEventListener("click", function () { reiniciar(true); });
    document.getElementById("reset-todo").addEventListener("click", function () { reiniciar(false); });
    enfocar();
  }

  // ------------------------------------------------------------------ las otras pantallas (js/pasos.js y js/explorar.js)
  var comun = {
    N: N, estado: function () { return S; }, save: save, hoy: hoy, esc: esc, md: md, parrafos: parrafos, plural: plural, vida: vida,
    datos: datos, cargarIndice: cargarIndice, semana: semana, estacion: estacion, todas: todas, entradas: entradas, infoSemana: infoSemana,
    recorrido: recorrido, leidasDe: leidasDe, vecina: vecina, noHay: noHay, todoLeido: todoLeido, terminar: leida, alSalir: alSalir,
    barra: barra, filaSemana: filaSemana, mostrar: mostrar, enfocar: enfocar, notaHTML: notaHTML, conectarNotas: conectarNotas,
    parrafosLlanos: parrafosLlanos, bloque: bloque, tramo: tramoHTML, enteros: enterosHTML, getJSON: getJSON, derechos: derechos, literatura: literaturaHTML, paraLeer: leerHTML,
    quienes: quienesHTML, app: $app, bajar: bajar
  };
  var pasos = window.Pasos(comun), otras = window.Explorar(comun);
  otras.mapa = window.Mapa(comun).mapa;

  // ------------------------------------------------------------------ arranque
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  aplicarAjustes();
  window.addEventListener("hashchange", render);
  render();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* sin service worker: anda igual, con red */ });
    });
  }
  window.Lector = { version: APP_VERSION };
})();
