/*
 * Ágora — la semana en pasos: el camino con su paisaje y cada paso de a una
 * pantalla.  La misma semana, entera y de corrido, está en #corrido/N.
 *
 *   #inicio            el camino de la semana que toca
 *   #semana/N          el camino de la semana N
 *   #paso/N/clave      un paso, de a una pantalla
 *   #historias, #historia/ID   las historias por entregas
 *   #laminas           las láminas de las semanas: las leídas, en color
 *
 * Los pasos obligatorios son lo que se lee; al hacer el último, la semana
 * queda leída.  Los opcionales (la historia, el duelo, alrededor y el
 * cuaderno) están en el camino y lo dicen.  Nada tiene puntaje.
 *
 * js/lector.js le pasa lo que comparten y recibe {pantalla: función}.
 */
window.Pasos = function (L) {
  "use strict";
  var N = L.N, esc = L.esc, md = L.md, C = window.Camino, Ic = window.Iconos;
  function S() { return L.estado(); }

  // ------------------------------------------------------------------ los pasos de una semana
  function cab(sobre, titulo) { return '<p class="sobre">' + sobre + '</p><h1 tabindex="-1">' + md(titulo) + "</h1>"; }

  /* [{key, ico, title, uno, varios, opt, pant: [html | {html, on}]}]: every
     step of the week with its screens.  on(box, i): wires a screen. */
  function deSemana(w, hist) {
    var out = [];
    function paso(key, ico, title, uno, varios, pant, opt) {
      if (pant.length) out.push({ key: key, ico: ico, title: title, uno: uno, varios: varios, pant: pant, opt: !!opt });
    }
    if (w.repaso) {
      (w.fichas || []).forEach(function (x) {
        paso("r" + x.week, "esencial", md(x.title), "pantalla", "pantallas", [
          cab("Semana " + x.week, x.title) + '<p class="lead">' + md(x.focus) + "</p>" + claves(x) +
          '<p><a class="btn sec" href="#semana/' + x.week + '">Volver a la semana ' + x.week + "</a></p>"]);
      });
      return out;
    }
    paso("esencial", "esencial", "Lo esencial", "pantalla", "pantallas", [
      '<div class="con-lamina">' + C.lamina(w.week, { night: noche() }) + (w.lamina ? '<p class="pie-l">' + md(w.lamina) + "</p>" : "") + "</div>" + cab("De qué se trata", w.title) + '<p class="lead">' + md(w.focus) + "</p>" + L.parrafos(w.lesson.intro),
      cab("Lo esencial", "Las claves de la semana") + claves(w)]);
    w.lesson.parts.forEach(function (x, i) {
      paso("l" + (i + 1), "leccion", md(x.h), "idea", "ideas", x.blocks.map(function (b) {
        return '<p class="sobre">' + md(x.h) + "</p>" + L.bloque(b, "h1");
      }));
    });
    var sm = w.seminario;
    if (sm) {
      paso("texto", "texto", "El texto: " + md(sm.autor), "pantalla", "pantallas", [
        cab("El texto", sm.obra) + '<p class="fuente"><strong>' + md(sm.autor) + "</strong>, " + md(sm.pasaje) + "</p>" + L.parrafos(sm.contexto) +
        '<p class="aviso">' + esc(L.derechos(sm)) + "</p>"].concat(sm.tramos.map(function (t, i) {
        return '<p class="sobre">' + md(sm.autor) + " · tramo " + (i + 1) + " de " + sm.tramos.length + '</p><h1 tabindex="-1" class="oculto">Tramo ' + (i + 1) + "</h1>" + L.tramo(t) + (i === sm.tramos.length - 1 ? L.enteros(w) : "");
      })));
      paso("argumento", "argumento", "El argumento, paso a paso", "pantalla", "pantallas", [
        { html: argumentoHTML(sm.mapa), on: destapar },
        cab("El argumento", "La objeción y la réplica") + '<div class="objecion"><h3>La objeción</h3>' + L.parrafos(sm.mapa.objecion) +
        '</div><div class="replica"><h3>La réplica</h3>' + L.parrafos(sm.mapa.replica) + "</div>"].concat(sm.modelo ? [
        cab("Una lectura posible", "Alguien toma posición") + '<p class="muted">Habla un lector inventado. Es una manera de contestarle al texto, no la única.</p>' + '<div class="modelo">' + L.parrafos(sm.modelo) + "</div>"] : []));
    }
    paso("caso", "caso", w.dilemas.length > 1 ? "Los casos" : "Un caso", "caso", "casos", w.dilemas.map(function (d, i) {
      return { html: casoHTML(w, d, i), on: function (box) { conectarCaso(box, w, d, i); } };
    }));
    paso("conceptos", "conceptos", "Los conceptos", "ficha", "fichas", w.vocab.map(function (v) {
      return { html: '<div class="ficha-c"><p class="sobre">Un concepto</p><h1 tabindex="-1">' + md(v[0]) + '</h1><p class="ej">' + md(v[2]) + "</p>" +
        '<div class="dorso" hidden><p class="lead">' + md(v[1]) + '</p><p class="nc"><span class="etq">No confundir</span> ' + md(v[3]) + "</p></div>" +
        '<p><button type="button" class="btn sec" data-vuelta>Dar vuelta</button></p></div>', on: darVuelta };
    }));
    if (w.historia && hist) {
      var h = hist.filter(function (x) { return x.id === w.historia[0]; })[0], e = h && h.episodios[w.historia[1]];
      if (e) paso("historia", "historia", "La historia: " + md(h.titulo), "episodio", "episodios", [episodioHTML(h, w.historia[1])], true);
    }
    var du = N.duelo(w, null);
    if (du.length >= 5) paso("duelo", "duelo", "Duelo de ideas", "vuelta", "vueltas", du.map(function () { return ""; }), true);
    var al = [];
    if (w.literatura && w.literatura.length) al.push(cab("Alrededor", "En la literatura") + L.literatura(w));
    if (w.leer && w.leer.length) al.push(cab("Alrededor", "Para leer entero") + L.paraLeer(w));
    if (w.quienes && w.quienes.length) al.push(cab("Alrededor", "Quién es quién") + L.quienes(w));
    paso("alrededor", "alrededor", "Alrededor", "pantalla", "pantallas", al, true);
    paso("cuaderno", "cuaderno", "Tu cuaderno", "página", "páginas", [
      { html: cab("Tu cuaderno", "¿Y vos qué pensás?") + L.notaHTML("w" + w.week), on: function (box) { L.conectarNotas(box); } }], true);
    return out;
  }
  function claves(x) { return '<ul class="claves">' + x.keys.map(function (k) { return "<li>" + md(k) + "</li>"; }).join("") + "</ul>"; }

  /* The argument shows up one premise at a time, to think the next one. */
  function argumentoHTML(m) {
    var filas = m.premisas.map(function (x, i) { return '<li class="tapada"><span class="etq">Premisa ' + (i + 1) + "</span><p>" + md(x) + "</p></li>"; });
    if (m.implicita) filas.push('<li class="tapada implicita"><span class="etq">La premisa que no se dice</span><p>' + md(m.implicita) + "</p></li>");
    filas.push('<li class="tapada conclusion"><span class="etq">Por lo tanto</span><p>' + md(m.conclusion) + "</p></li>");
    return cab("El argumento", "Cómo está armado") + '<ol class="destape">' + filas.join("") + "</ol>" +
      '<p><button type="button" class="btn sec" data-destapar>Mostrar la que sigue</button></p>';
  }
  function destapar(box) {
    var filas = [].slice.call(box.querySelectorAll(".tapada")), b = box.querySelector("[data-destapar]");
    function una() {
      var f = filas.shift();
      if (f) f.classList.remove("tapada");
      if (!filas.length) b.remove();
      else b.textContent = filas.length === 1 ? "Ver la conclusión" : "Mostrar la que sigue";
      return !!f;
    }
    una();
    b.addEventListener("click", una);
    // «Seguir» uncovers what is left before going on
    return function () { return filas.length ? una() : false; };
  }
  function darVuelta(box) {
    var d = box.querySelector(".dorso"), b = box.querySelector("[data-vuelta]");
    function ver() { if (!d.hidden) return false; d.hidden = false; b.parentNode.remove(); return true; }
    b.addEventListener("click", ver);
    return ver;
  }

  // ------------------------------------------------------------------ el caso: tomar posición
  function casoHTML(w, d, i) {
    return cab(w.dilemas.length > 1 ? "Caso " + (i + 1) + " de " + w.dilemas.length : "Un caso", "Para tomar posición") + L.parrafos(d.caso) +
      '<p class="la-pregunta"><strong>' + md(d.pregunta || "¿Qué harías?") + "</strong></p>" +
      '<p class="muted">No hay una respuesta correcta. Elegí la que defenderías y mirá con quién quedás.</p>' +
      '<div class="posturas">' + d.opciones.map(function (o, k) {
        return '<div class="postura" data-k="' + k + '"><button type="button" aria-expanded="false">' + md(o.texto) + '</button><div class="con-quien" hidden>' +
          '<p><span class="etq">Con vos</span> ' + md(o.escuela) + '</p><p><span class="etq">Por qué</span> ' + md(o.porque) + "</p>" +
          '<p class="contra"><span class="etq">Lo que tenés que contestar</span> ' + md(o.objecion) + "</p></div></div>";
      }).join("") + "</div>" + (d.despues ? '<p class="despues" hidden><strong>Una vuelta más.</strong> ' + md(d.despues) + "</p>" : "");
  }
  function conectarCaso(box, w, d, i) {
    var id = w.week + "-" + i, ps = [].slice.call(box.querySelectorAll(".postura")), desp = box.querySelector(".despues");
    function pintar(abrir) {
      var mia = (S().posturas[id] || {}).k;
      ps.forEach(function (x, k) {
        var on = k === mia, ver = on || k === abrir;
        x.classList.toggle("mia", on);
        x.querySelector(".con-quien").hidden = !ver;
        x.querySelector("button").setAttribute("aria-expanded", String(ver));
      });
      if (desp) desp.hidden = mia == null;
    }
    ps.forEach(function (x, k) {
      x.querySelector("button").addEventListener("click", function () {
        S().posturas[id] = { k: k, d: L.hoy() };
        L.save();
        pintar(k);
      });
    });
    pintar();
  }

  // ------------------------------------------------------------------ las historias
  function historias() { return L.datos("historias.json").then(function (x) { return x.historias; }); }
  function episodioHTML(h, k) {
    var e = h.episodios[k], ult = k === h.episodios.length - 1;
    return cab(esc(h.titulo.replace(/\*/g, "")) + " · episodio " + (k + 1) + " de " + h.episodios.length, e.t) + '<div class="relato">' + L.parrafos(e.r) + "</div>" +
      '<aside class="dato"><p><strong>Para pensar.</strong> ' + md(e.idea) + "</p></aside>" +
      (ult ? '<p class="muted"><strong>De dónde sale.</strong> ' + h.fuentes.map(md).join("; ") + ".</p>" : "");
  }
  function verHistorias(r, t) {
    return Promise.all([L.cargarIndice(), historias()]).then(function (d) {
      var out = '<h1 tabindex="-1">Historias por entregas</h1><p class="lead">Una por estación, en seis episodios de tres minutos. Son verdaderas; lo que es leyenda, lo dice.</p>' +
        '<ul class="recorridos">' + d[1].map(function (h) {
          var n = (S().episodios[h.id] || 0);
          return '<li><a class="card puerta" href="#historia/' + esc(h.id) + '"><span class="sobre">Estación ' + h.estacion + "</span><strong>" + md(h.titulo) + "</strong><span>" + md(h.bajada) +
            '</span><span class="muted">' + (n >= h.episodios.length ? "✓ Leída" : n ? "Vas por el episodio " + (n + 1) + " de " + h.episodios.length : h.episodios.length + " episodios") + "</span></a></li>";
        }).join("") + "</ul>";
      if (L.mostrar(t, out, S().era)) L.enfocar();
    });
  }
  function verHistoria(r, t) {
    return Promise.all([L.cargarIndice(), historias()]).then(function (d) {
      var h = d[1].filter(function (x) { return x.id === r.id; })[0];
      if (!h) return verHistorias(r, t);
      var desde = Math.min(S().episodios[h.id] || 0, h.episodios.length) % h.episodios.length;
      lector(t, { era: d[0].weeks[13 * (h.estacion - 1)].era, salir: "#historias", desde: desde,
                  paso: { title: md(h.titulo), uno: "episodio", varios: "episodios", pant: h.episodios.map(function (e, k) { return episodioHTML(h, k); }) },
                  avanza: function (k) { S().episodios[h.id] = Math.max(S().episodios[h.id] || 0, k); L.save(); },
                  fin: function () {
                    return '<h1 tabindex="-1">Fin</h1><p class="lead">Terminaste «' + md(h.titulo) + '».</p><p class="acciones"><a class="btn principal" href="#historias">Otra historia</a>' +
                      '<a class="btn sec" href="#inicio">Volver al camino</a></p>';
                  } });
    });
  }

  // ------------------------------------------------------------------ las láminas
  function verLaminas(r, t) {
    return L.cargarIndice().then(function (ix) {
      return Promise.all(ix.seasons.map(function (s) { return C.laminas(s.n); })).then(function () {
        var tengo = 0, total = 0;
        var cuerpo = ix.seasons.map(function (s) {
          var ws = ix.weeks.filter(function (w) { return w.season === s.n && !w.repaso; });
          return '<section class="sec"><h2><span class="sobre">Estación ' + s.n + "</span> " + md(s.name) + '</h2><ul class="laminas">' + ws.map(function (w) {
            var La = C.deLamina(w.week), ya = S().leidas[w.week] != null;
            total++;
            if (ya) tengo++;
            return '<li class="' + (ya ? "ya" : "") + '"><a href="#semana/' + w.week + '">' + C.lamina(w.week, { muda: true, night: noche() }) +
              "<span>" + (ya && La ? esc(La.que) : "Semana " + w.week) + "</span></a></li>";
          }).join("") + "</ul></section>";
        }).join("");
        var out = '<h1 tabindex="-1">Tus láminas</h1><p class="lead">Cada semana tiene la suya: una imagen del autor o de la idea. Al terminarla, toma color.</p>' +
          '<p class="muted">Tenés ' + tengo + " de " + total + ".</p>" + cuerpo;
        if (L.mostrar(t, out, S().era)) L.enfocar();
      });
    });
  }

  // ------------------------------------------------------------------ de a una pantalla
  /* o: {era, salir (the address of ✕), desde, paso, avanza(k), fin() → html,
     mitad: html to offer a stop, turno: {arma, juega}} */
  function lector(t, o) {
    var pant = o.paso.pant, n = pant.length, k = Math.min(o.desde || 0, n - 1), antes = null;
    if (!L.mostrar(t, '<div class="lectura"><header class="lec-cab"><a class="lec-x" href="' + o.salir + '" aria-label="Cerrar">' + Ic.svg("x") + "</a>" +
      '<div class="lec-barra" role="progressbar" aria-label="' + esc(o.paso.title.replace(/<[^>]+>/g, "")) + '" aria-valuemin="0" aria-valuemax="' + n + '">' +
      (n <= 24 ? new Array(n + 1).join("<i></i>") : '<i class="una"></i>') + '</div><span class="lec-n" id="lec-n"></span></header>' +
      '<article class="lec-cuerpo" id="lec"></article><footer class="lec-pie"><button type="button" class="btn sec" id="lec-atras">Atrás</button>' +
      '<button type="button" class="btn principal" id="lec-sigue">Seguir</button></footer></div>', o.era)) return;
    document.body.classList.add("leyendo");
    var box = document.getElementById("lec"), at = document.getElementById("lec-atras"), sg = document.getElementById("lec-sigue");
    var barra = L.app.querySelector(".lec-barra"), cuenta = document.getElementById("lec-n");
    function progreso(hechas) {
      barra.setAttribute("aria-valuenow", hechas);
      [].forEach.call(barra.children, function (i, j) {
        if (i.className === "una") i.style.width = 100 * hechas / n + "%";
        else i.classList.toggle("on", j < hechas);
      });
    }
    function pintar(sentido) {
      var x = pant[k];
      box.innerHTML = '<div class="pantalla ' + (sentido < 0 ? "viene-atras" : "viene") + '">' + (x.html || x) + "</div>";
      antes = x.on ? x.on(box) || null : null;
      cuenta.textContent = (k + 1) + " de " + n;
      progreso(k + 1);
      at.disabled = k === 0;
      sg.textContent = k === n - 1 ? "Listo" : "Seguir";
      window.scrollTo(0, 0);
      var h = box.querySelector("h1");
      if (h) h.focus({ preventScroll: true });
    }
    function seguir() {
      if (antes && antes()) return;           // there was something covered: it shows it first
      if (o.avanza) o.avanza(k + 1);
      if (k < n - 1) { k++; pintar(1); } else terminar();
    }
    function atras() { if (k > 0) { k--; pintar(-1); } }
    function terminar() {
      progreso(n);
      cuenta.textContent = "";
      L.app.querySelector(".lec-pie").remove();
      L.app.querySelector(".lectura").classList.add("terminada");
      box.innerHTML = '<div class="pantalla viene fin">' + o.fin() + "</div>";
      window.scrollTo(0, 0);
      var h = box.querySelector("h1");
      if (h) h.focus({ preventScroll: true });
      desconectar();
    }
    function tecla(e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") seguir();
      else if (e.key === "ArrowLeft") atras();
    }
    var x0 = null, y0 = 0;
    function baja(e) {
      var el = e.target.closest(".tabla, textarea");
      x0 = el && (el.tagName === "TEXTAREA" || el.scrollWidth > el.clientWidth) ? null : e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    }
    function sube(e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > 2.5 * Math.abs(dy)) { if (dx < 0) seguir(); else atras(); }
    }
    function desconectar() {
      document.removeEventListener("keydown", tecla);
      box.removeEventListener("touchstart", baja);
      box.removeEventListener("touchend", sube);
    }
    document.addEventListener("keydown", tecla);
    box.addEventListener("touchstart", baja, { passive: true });
    box.addEventListener("touchend", sube, { passive: true });
    at.addEventListener("click", atras);
    sg.addEventListener("click", seguir);
    L.alSalir(function () { desconectar(); document.body.classList.remove("leyendo"); });
    if (o.juego) { o.juego({ box: box, at: at, sg: sg, cuenta: cuenta, progreso: progreso, terminar: terminar }); sg.removeEventListener("click", seguir); desconectar(); }
    else pintar(1);
  }

  /* The duel: a definition (or what someone thought) and three names.  What
     is missed comes back at the end; nothing is kept but that it was done. */
  function juegoDuelo(w, rondas) {
    return function (u) {
      var cola = rondas.slice(), hechas = 0, total = rondas.length;
      u.at.hidden = true;
      function ronda() {
        var r = cola[0];
        u.cuenta.textContent = Math.min(hechas + 1, total) + " de " + total;
        u.sg.hidden = true;
        u.box.innerHTML = '<div class="pantalla viene"><p class="sobre">' + (r.t === "c" ? "¿De qué concepto se habla?" : "¿Quién pensó esto?") + '</p><h1 tabindex="-1" class="oculto">Duelo de ideas</h1>' +
          '<p class="lead">' + md(r.stem) + '</p><div class="posturas">' + r.opciones.map(function (x) {
            return '<div class="postura"><button type="button">' + md(x) + "</button></div>";
          }).join("") + '</div><div id="fallo" role="status"></div></div>';
        window.scrollTo(0, 0);
        [].forEach.call(u.box.querySelectorAll(".postura"), function (el, i) {
          el.querySelector("button").addEventListener("click", function () { contestar(r, r.opciones[i]); });
        });
      }
      function contestar(r, dicho) {
        var bien = dicho === r.va;
        [].forEach.call(u.box.querySelectorAll(".postura"), function (el, i) {
          el.querySelector("button").disabled = true;
          if (r.opciones[i] === r.va) el.classList.add("va");
          else if (r.opciones[i] === dicho) el.classList.add("no-va");
        });
        document.getElementById("fallo").innerHTML = '<p class="despues"><strong>' + (bien ? "Eso es." : "Era " + md(r.va) + ".") + "</strong> " + md(r.porque) +
          (!bien && r.otras[dicho] ? "</p><p class=\"muted\"><strong>" + md(dicho) + ":</strong> " + md(r.otras[dicho]) : "") + "</p>";
        cola.shift();
        if (bien) hechas++; else cola.push(r);
        u.progreso(hechas);
        u.sg.hidden = false;
        u.sg.textContent = cola.length ? "Seguir" : "Listo";
        u.sg.focus({ preventScroll: true });
      }
      u.sg.addEventListener("click", function () { if (cola.length) ronda(); else u.terminar(); });
      u.progreso(0);
      ronda();
    };
  }

  // ------------------------------------------------------------------ hacer un paso
  function hecho(w, key) { return S().leidas[w] != null && !/^(historia|duelo|alrededor|cuaderno)$/.test(key) || !!(S().hechos[w] || {})[key]; }
  function minutos(paso) {
    var n = 0;
    paso.pant.forEach(function (x) { n += (x.html || x || "").replace(/<[^>]+>/g, " ").split(/\s+/).length; });
    return Math.max(1, Math.round(n / 210));
  }
  function cuanto(paso) {
    var n = paso.pant.length;
    return paso.key === "cuaderno" ? "" : L.plural(n, paso.uno, paso.varios) + (paso.key === "duelo" ? "" : " · " + minutos(paso) + " min");
  }
  function cargar(n) {
    return Promise.all([L.cargarIndice(), L.semana(n), historias()]).then(function (d) {
      var ix = d[0], w = d[1];
      if (!w) return { ix: ix, w: null };
      return (w.repaso ? L.estacion(w.season) : Promise.resolve(null)).then(function (st) {
        if (st) w.fichas = w.semanas.map(function (k) { return st.weeks.filter(function (x) { return x.week === k; })[0]; }).filter(Boolean);
        return C.trae(w.era, w.season).then(function () {
          tono(w.week); return { ix: ix, w: w, pasos: deSemana(w, d[2]) }; });
      });
    });
  }
  /* The colour of the week, for the reading bar and the path. */
  function tono(n) {
    var La = C.deLamina(n), st = document.documentElement.style;
    if (La) st.setProperty("--tono", La.tono); else st.removeProperty("--tono");
  }
  /* How far into its era a week is, 0 to 1: the light goes with it. */
  function avance(ix, w) {
    var era = {};
    ix.weeks.forEach(function (x) { era[x.week] = x.era; });
    var ws = ix.recorridos[0].semanas.filter(function (n) { return era[n] === w.era; });
    return ws.indexOf(w.week) / Math.max(1, ws.length - 1);
  }
  function noche() {
    var t = document.documentElement.getAttribute("data-theme");
    return t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  var seguidas = 0;          // screens read in a row since the last stop
  function verPaso(r, t) {
    return cargar(r.n).then(function (d) {
      if (!d.w) return L.noHay(d.ix, t);
      var w = d.w, i = d.pasos.findIndex(function (x) { return x.key === r.sec; }), paso = d.pasos[i];
      if (!paso) { location.replace("#semana/" + w.week); return; }
      var s = S(), en = s.en[w.week] = s.en[w.week] || {};
      s.donde = { semana: w.week, sec: paso.key, y: 0 };
      L.save();
      lector(t, {
        era: w.era, salir: "#semana/" + w.week, paso: paso, desde: hecho(w.week, paso.key) ? 0 : en[paso.key] || 0,
        juego: paso.key === "duelo" ? juegoDuelo(w, N.duelo(w, Math.random)) : null,
        avanza: function (k) { seguidas++; if (k < paso.pant.length) en[paso.key] = k; L.save(); },
        fin: function () {
          (s.hechos[w.week] = s.hechos[w.week] || {})[paso.key] = L.hoy();
          delete en[paso.key];
          if (!Object.keys(en).length) delete s.en[w.week];
          if (w.historia && paso.key === "historia") s.episodios[w.historia[0]] = Math.max(s.episodios[w.historia[0]] || 0, w.historia[1] + 1);
          var falta = d.pasos.filter(function (x) { return !x.opt && !hecho(w.week, x.key); });
          var recien = !falta.length && s.leidas[w.week] == null;
          if (recien) L.terminar(w);
          L.save();
          return finHTML(d, i, falta, recien);
        }
      });
    });
  }

  /* «¿Cómo seguís?»: what comes next, how long it takes, and the way back. */
  function finHTML(d, i, falta, recien) {
    var w = d.w, ix = d.ix, next = L.vecina(ix, w.week);
    if (recien) {
      seguidas = 0;
      return C.franja({ era: w.era, week: w.week, av: avance(ix, w), night: noche() }) +
        '<div class="con-lamina ganada">' + C.lamina(w.week, { night: noche() }) + "</div>" + '<p class="sobre">Semana ' + w.week + '</p><h1 tabindex="-1">Terminaste la semana</h1><p class="lead">' + md(w.title) + "</p>" +
        (w.repaso ? "" : '<p>Lo esencial y sus conceptos vuelven mañana, a la semana, al mes y a los tres meses, para que no se vayan.</p>') +
        '<p class="acciones">' + (next ? '<a class="btn principal" href="#semana/' + next.week + '">Ver la semana ' + next.week + ": " + md(next.title) + "</a>" : "") +
        '<a class="btn sec" href="#semana/' + w.week + '">Lo que queda de esta</a></p>';
    }
    // the next one to do after this; if it is all read, the optional ones
    var libres = d.pasos.filter(function (x, k) { return k !== i && !hecho(w.week, x.key); });
    var sig = falta.filter(function (x) { return d.pasos.indexOf(x) > i; })[0] || falta[0] || libres[0];
    var corte = seguidas >= 14;
    var out = '<p class="hecho">✓ ' + d.pasos[i].title + '</p><h1 tabindex="-1">' + (corte ? "Buen lugar para cortar" : "¿Cómo seguís?") + "</h1>";
    if (corte) { out += "<p>Leíste " + seguidas + " pantallas seguidas. Queda guardado por dónde vas.</p>"; seguidas = 0; }
    if (sig) {
      out += '<a class="card sigue" href="#paso/' + w.week + "/" + sig.key + '"><span class="ico-c">' + Ic.svg(sig.ico) + '</span><span><span class="sobre">Lo que sigue' + (sig.opt ? " · opcional" : "") +
        "</span><strong>" + sig.title + '</strong><span class="muted">' + cuanto(sig) + "</span></span></a>";
    }
    return out + '<p class="acciones">' + (corte ? '<a class="btn principal" href="#semana/' + w.week + '">Listo por hoy</a>' : "") +
      (sig ? '<a class="btn' + (corte ? " sec" : " principal") + '" href="#paso/' + w.week + "/" + sig.key + '">Seguir</a>' : "") +
      (corte ? "" : '<a class="btn sec" href="#semana/' + w.week + '">Volver al camino</a>') + "</p>";
  }

  // ------------------------------------------------------------------ el camino
  function verCamino(r, t) {
    return L.cargarIndice().then(function (ix) {
      var n = r.n;
      if (r.pantalla !== "semana") {
        var d = S().donde;
        n = d && L.infoSemana(ix, d.semana) && S().leidas[d.semana] == null ? d.semana
          : N.siguiente(L.recorrido(ix).semanas, S().leidas, d ? d.semana : null);
        if (!n) return L.todoLeido(ix, t);
      }
      return cargar(n).then(function (d) {
        if (!d.w) return L.noHay(ix, t);
        dibujar(d, t, r.pantalla !== "semana");
      });
    });
  }
  function dibujar(d, t, deInicio) {
    var w = d.w, ix = d.ix, s = S(), en = s.en[w.week] || {}, W = Math.min(430, L.app.parentNode.clientWidth || 390);
    var req = d.pasos.filter(function (x) { return !x.opt; }), listos = req.filter(function (x) { return hecho(w.week, x.key); }).length;
    var toca = d.pasos.filter(function (x) { return !x.opt && !hecho(w.week, x.key); })[0];
    var nodos = d.pasos.map(function (x) {
      var ya = hecho(w.week, x.key), ac = x === toca, por = en[x.key];
      return { key: x.ico, st: ya ? "ya" : ac ? "ac" : "", title: x.title, href: "#paso/" + w.week + "/" + x.key,
               sub: (por && !ya ? por + " de " + L.plural(x.pant.length, x.uno, x.varios) : cuanto(x)) + (x.opt ? (cuanto(x) ? " · " : "") + "opcional" : ""),
               btn: ac ? (por ? "Seguir" : listos ? "Leer" : "Empezar") : "" };
    });
    var rec = L.recorrido(ix), donde = rec.semanas.indexOf(w.week), nHoy = N.paraHoy(s, L.hoy()).length;
    var kick = '<a class="kick" href="#indice">Semana ' + w.week + " de " + ix.nweeks + " ▾</a>";
    var prev = L.vecina(ix, w.week, -1), next = L.vecina(ix, w.week);
    var out = '<div class="camino">' + C.hero({ era: w.era, week: w.week, av: avance(ix, w), title: md(w.title), kick: kick, night: noche() }) +
      '<div class="cam-aviso' + (C.deLamina(w.week) ? " con-l" : "") + '">' + C.lamina(w.week, { night: noche() }) + "<div>" +
      (nHoy && deInicio ? '<a class="card tira" href="#repaso"><span class="ico-c">' + Ic.svg("repaso") + '</span><span><strong>Para repasar hoy</strong><span class="muted">' +
        L.plural(nHoy, "tarjeta", "tarjetas") + "</span></span></a>" : "") +
      (s.leidas[w.week] != null ? '<p class="hecho">✓ La leíste el ' + N.fecha(s.leidas[w.week]) + ".</p>"
        : '<p class="muted">' + (listos ? listos + " de " + req.length + " pasos" : req.length + " pasos · " + w.min + " min") + "</p>") + "</div></div>" +
      C.sendero(w.era, nodos, { w: W, night: noche() }) +
      '<div class="cam-pie">' + (s.leidas[w.week] != null && next ? '<p><a class="btn principal" href="#semana/' + next.week + '">Seguir por la semana ' + next.week + "</a></p>" : "") +
      '<ul class="enlaces"><li><a href="#corrido/' + w.week + '">Leer la semana de corrido</a><span class="muted">Todo en una página, para el que prefiere no cortar.</span></li>' +
      '<li><a href="#recorrido/' + rec.id + '">Tu recorrido: ' + esc(rec.nombre) + '</a><span class="muted">' + (donde >= 0 ? "Vas por la " + (donde + 1) + " de " + rec.semanas.length : "Esta semana no está en él") +
      ". Leíste " + L.leidasDe(rec.semanas) + ".</span></li></ul>" +
      '<nav class="vecinas" aria-label="Otras semanas">' + (prev ? '<a rel="prev" href="#semana/' + prev.week + '">← Semana ' + prev.week + "</a>" : "<span></span>") +
      (next ? '<a rel="next" href="#semana/' + next.week + '">Semana ' + next.week + " →</a>" : "<span></span>") + "</nav></div></div>";
    if (!L.mostrar(t, out, w.era)) return;
    document.body.classList.add("con-hero");
    L.alSalir(function () { document.body.classList.remove("con-hero"); });
    seguidas = 0;
    // back from a step: the place on the path where one was
    var ac = L.app.querySelector(".paso.ac");
    if (ac && listos && !deInicio) ac.scrollIntoView({ block: "center" });
    L.enfocar();
  }

  return { inicio: verCamino, semana: verCamino, paso: verPaso, historias: verHistorias, historia: verHistoria, laminas: verLaminas, deSemana: deSemana };
};
