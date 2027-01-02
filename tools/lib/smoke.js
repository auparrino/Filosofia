/* La prueba de humo: la app entera en Chromium, en un celular.
 *
 * Sirve docs/ bajo /Filosofia/ (como GitHub Pages) y, en paralelo:
 *   lector       hace la semana 1 paso por paso, deja uno a medias, juega el
 *                duelo, escribe en el cuaderno, repasa con el reloj adelantado,
 *                cambia los ajustes, exporta, borra, importa y lee sin red;
 *   biblioteca   la semana de corrido, el buscador, el índice, los recorridos,
 *                la línea de tiempo, el glosario, las historias y los hilos;
 *   semanas      el camino y la página de corrido de cada una de las semanas;
 *   épocas       los paisajes y los colores, en oscuro, a 360 px, en la raíz.
 *
 * Falla con cualquier error de la página o de la consola, con una respuesta
 * 404 (o peor), con «undefined» o «NaN» en pantalla, con scroll horizontal o
 * si se toca una clave que no empieza con «agora».
 *
 * Necesita Playwright (no lo instala):  npm run smoke
 * Con SMOKE_CAPTURAS=dir guarda capturas de las pantallas.
 */
"use strict";
var http = require("http"), fs = require("fs"), path = require("path");
var pw = require("playwright");
var DOCS = path.join(__dirname, "..", "..", "docs");
var VERSION = require("../../package.json").version.replace(/\.0$/, "");
var SHOTS = process.env.SMOKE_CAPTURAS || "";

var TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
              ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
              ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };
function serve(prefix) {
  return new Promise(function (resolve) {
    var srv = http.createServer(function (req, res) {
      var u = decodeURIComponent(req.url.split("?")[0]);
      if (u.indexOf(prefix) !== 0) { res.writeHead(404); return res.end("fuera de la app"); }
      var rel = u.slice(prefix.length) || "index.html";
      if (rel.endsWith("/")) rel += "index.html";
      var f = path.join(DOCS, rel);
      if (f.indexOf(DOCS) !== 0 || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end("no está"); }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, "127.0.0.1", function () { resolve(srv); });
  });
}

var checks = 0, fails = 0;
function ok(cond, what) {
  checks++;
  if (!cond) { fails++; console.log("FAIL " + what); }
  return !!cond;
}
function step(what) { console.log("· " + what); }

var T0 = new Date("2026-10-21T12:00:00").getTime();
var DAY = 86400000;

function watch(page, label) {
  page.on("pageerror", function (e) { ok(false, label + ": error en la página: " + e.message); });
  page.on("console", function (m) { if ((m.type() === "error" || m.type() === "warning") && !/Service Worker registration blocked by Playwright/.test(m.text())) ok(false, label + ": consola (" + m.type() + "): " + m.text()); });
  page.on("response", function (r) { if (r.status() >= 400) ok(false, label + ": " + r.status() + " en " + r.url()); });
  page.on("requestfailed", function (r) {
    // offline, the page itself asks nothing from the network: the worker answers
    ok(false, label + ": falló el pedido " + r.url() + " (" + (r.failure() || {}).errorText + ")");
  });
}

async function clean(page, where) {
  var info = await page.evaluate(function () {
    return { text: document.body.innerText, sw: document.documentElement.scrollWidth, w: window.innerWidth };
  });
  ok(!/\bundefined\b|\bNaN\b|\[object /.test(info.text), where + ": no dice undefined, NaN ni [object …]");
  ok(!/No se pudo abrir/.test(info.text), where + ": se abre: " + (/No se pudo abrir/.test(info.text) ? info.text.slice(0, 200) : ""));
  ok(info.sw <= info.w, where + ": sin scroll horizontal (" + info.sw + " > " + info.w + ")");
}
async function h1(page) { return (await page.locator("h1").first().textContent()).trim(); }
// the text as written (innerText would follow text-transform: uppercase)
async function txt(page, sel) { return (await page.locator(sel).first().textContent()).replace(/\s+/g, " "); }
async function go(page, hash) {
  await page.evaluate(function (h) { location.hash = h; }, hash);
  await page.waitForTimeout(150);
}
async function waitH1(page, re, where) {
  try { await page.waitForFunction(function (src) {
    var h = document.querySelector("h1"); return h && new RegExp(src).test(h.textContent);
  }, re.source, { timeout: 8000 }); } catch (e) { /* the check below says it */ }
  var t = await h1(page);
  ok(re.test(t), where + ": el título es «" + t + "»");
}
async function shot(page, name) {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(500);       // the entrance animation
  await page.screenshot({ path: path.join(SHOTS, name + ".png") });
}
async function onlyAgora(page, where) {
  var keys = await page.evaluate(function () { return Object.keys(localStorage); });
  var foreign = keys.filter(function (k) { return !/^agora/.test(k) && k !== "c1.save.v1"; });
  ok(!foreign.length, where + ": solo claves agora en el almacenamiento: " + foreign);
  ok(await page.evaluate(function () { return localStorage.getItem("c1.save.v1"); }) === "{\"de\":\"otra app\"}",
    where + ": la clave de la otra app sigue intacta");
  var cs = await page.evaluate(function () { return caches.keys(); });
  ok(cs.indexOf("c1-v9") >= 0, where + ": la caché de la otra app sigue ahí");
  ok(cs.every(function (k) { return /^agora-/.test(k) || k === "c1-v9"; }), where + ": las cachés de la app empiezan con agora-: " + cs);
}

var PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, acceptDownloads: true, locale: "es-AR", colorScheme: "light" };
var data = function (f) { return JSON.parse(fs.readFileSync(path.join(DOCS, "lang/es/data", f), "utf8")); };
var IX = data("course.json"), NW = IX.nweeks;

/* The whole life of a reader: the path, the steps, the review with the clock
   moved, the settings and the app without network. */
async function lector(browser, base) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { serviceWorkers: "allow" }));
  var page = await ctx.newPage(), i;
  watch(page, "lector");
  await page.clock.install({ time: T0 });
  // another app lives on the same origin: its data must survive
  await page.goto(base + "manifest.webmanifest");
  await page.evaluate(function () {
    localStorage.setItem("c1.save.v1", "{\"de\":\"otra app\"}");
    return caches.open("c1-v9").then(function (c) { return c.put("/It/x", new Response("x")); });
  });

  step("el camino");
  await page.goto(base);
  await waitH1(page, /Qué es la filosofía/, "inicio");
  ok(await page.locator(".hero svg").count() >= 1 && await page.locator(".cam-aviso .lamina").count() === 1, "inicio: el paisaje y la lámina de la semana");
  var pasos = await page.locator(".paso .eti").evaluateAll(function (as) { return as.map(function (a) { return a.getAttribute("href").split("/").pop(); }); });
  ok(JSON.stringify(pasos) === JSON.stringify(["esencial", "l1", "l2", "l3", "texto", "argumento", "caso", "conceptos", "duelo", "alrededor", "cuaderno"]), "inicio: los pasos de la semana 1: " + pasos);
  ok(/8 pasos/.test(await txt(page, ".cam-aviso")), "inicio: dice cuántos pasos son");
  await clean(page, "inicio");
  await shot(page, "inicio");

  step("los pasos, de a una pantalla");
  for (i = 0; i < 8; i++) {
    await page.locator(".paso.ac .eti").click();
    await page.waitForSelector(".lectura");
    var key = pasos[i], n = await page.locator(".lec-barra").getAttribute("aria-valuemax");
    ok(!(await page.locator(".nav").isVisible()), key + ": sin la barra de abajo");
    if (i === 1) await shot(page, "paso");
    if (key === "caso") {
      await page.locator(".postura button").first().click();
      ok(/Lo que tenés que contestar/.test(await txt(page, ".postura.mia")) && await page.locator(".despues").isVisible(), "caso: al elegir, con quién quedás, la objeción y una vuelta más");
      await shot(page, "caso");
    }
    for (var k = 0; k < 60 && await page.locator("#lec-sigue").count(); k++) {
      if (k === 1) await clean(page, "paso " + key);
      await page.locator("#lec-sigue").click();
    }
    ok(await page.locator(".fin").count() === 1, key + ": llega al final (" + n + " pantallas)");
    var fin = await txt(page, ".fin");
    if (i < 7) {
      ok(/¿Cómo seguís\?|Buen lugar para cortar/.test(fin) && await page.locator(".sigue").count() === 1, key + ": dice qué sigue: " + fin.slice(0, 120));
      await page.locator('.fin a[href="#semana/1"]').click();
      await page.waitForSelector(".sendero");
      ok(await page.locator(".paso.ya").count() === i + 1, key + ": queda hecho en el camino");
    } else ok(/Terminaste la semana/.test(fin) && /Ver la semana 2/.test(fin), "al hacer el último, la semana queda leída: " + fin.slice(0, 160));
  }
  await clean(page, "fin de la semana");
  await shot(page, "fin");

  step("un paso a medias, el duelo y el cuaderno");
  await go(page, "#paso/2/l1");
  await page.waitForSelector("#lec-sigue");
  await page.locator("#lec-sigue").click();
  await page.locator(".lec-x").click();
  await waitH1(page, /milesios/, "semana 2");
  ok(/1 de \d+ ideas/.test(await txt(page, ".paso .eti[href='#paso/2/l1']")), "semana 2: el paso a medias dice por dónde iba");
  await page.locator('.paso .eti[href="#paso/2/l1"]').click();
  await page.waitForSelector("#lec-n");
  ok(/^2 de/.test(await txt(page, "#lec-n")), "y abre donde quedó");
  await go(page, "#paso/1/duelo");
  await page.waitForSelector(".postura");
  for (i = 0; i < 200 && !(await page.locator(".fin").count()); i++) {
    var b = page.locator(".postura button:not(:disabled)");
    await b.nth(Math.floor(Math.random() * 3)).click();      // in a fixed order, three pending ones never end
    ok(await page.locator(".postura.va").count() === 1 && /Eso es|Era/.test(await txt(page, "#fallo")), "duelo: dice cuál era y por qué");
    await page.locator("#lec-sigue").click();
  }
  ok(await page.locator(".fin").count() === 1, "duelo: termina, lo que falla vuelve al final");
  await go(page, "#paso/1/cuaderno");
  await page.locator("[data-anotar]").click();
  await page.locator(".nota textarea").fill("Me quedo con la ignorancia de Sócrates <b>.");
  await page.locator("[data-listo]").click();
  ok(/ignorancia de Sócrates <b>/.test(await txt(page, ".nota")), "cuaderno: la nota queda tal cual se escribió");
  await go(page, "#cuaderno");
  await waitH1(page, /cuaderno/, "cuaderno");
  await page.waitForTimeout(200);
  var cu = await txt(page, "main");
  ok(/Semana 1: ¿Qué es la filosofía/.test(cu) && /ignorancia de Sócrates/.test(cu) && /Tus posiciones/.test(cu), "cuaderno: junta las notas y las posiciones");
  await clean(page, "cuaderno");
  await shot(page, "cuaderno");
  await go(page, "#laminas");
  await waitH1(page, /láminas/, "láminas");
  ok(await page.locator("ul.laminas > li").count() === NW - NW / 13 && await page.locator("ul.laminas > li.ya").count() === 1, "láminas: todas, y la de la semana 1 en color");
  await clean(page, "láminas");

  step("repaso, al día siguiente");
  await page.clock.setSystemTime(T0 + DAY + 3600000);
  await go(page, "#inicio");
  await page.reload();
  await waitH1(page, /milesios/, "al otro día, la semana 2");
  // the first week's summary and its concepts
  var NT = 1 + JSON.parse(fs.readFileSync(path.join(__dirname, "..", "..", "docs", "lang", "es", "data", "estacion-1.json"), "utf8")).weeks[0].vocab.length;
  ok(new RegExp("(^|\\D)" + NT + " tarjetas").test(await txt(page, ".tira")), "inicio: " + NT + " tarjetas para hoy");
  ok((await page.locator(".nav .badge").innerText()).trim() === String(NT), "la barra de abajo avisa " + NT);
  await page.locator(".tira").click();
  await waitH1(page, /Repaso/, "repaso");
  ok(new RegExp("1 de " + NT + "\\b").test(await txt(page, "#quedan")) && /Lo esencial/.test(await txt(page, ".tarjeta")), "repaso: de a una, primero el resumen");
  await page.locator("[data-releido]").click();
  ok(await page.locator(".dorso").isHidden(), "repaso: el concepto, primero de frente");
  await shot(page, "repaso");
  await page.locator("[data-vuelta]").click();
  ok(await page.locator(".dorso").isVisible() && /No confundir/.test(await txt(page, ".dorso")), "repaso: se da vuelta");
  await clean(page, "repaso");
  await page.locator("[data-otra]").click();
  for (i = 0; i < NT - 2; i++) { await page.locator("[data-vuelta]").click(); await page.locator("[data-releido]").click(); }
  ok(/Nada más para hoy/.test(await txt(page, "#mazo")) && await page.locator(".nav .badge").count() === 0, "repaso: nada más para hoy");
  await page.clock.setSystemTime(T0 + 2 * DAY + 3600000);
  await page.reload();
  await waitH1(page, /Repaso/, "repaso, al otro día");
  ok(/1 de 1 /.test(await txt(page, "#quedan")), "repaso: la de «Mañana otra vez» vuelve al otro día");
  await page.locator(".tarjeta a", { hasText: "Releer la semana" }).evaluate(function (a) { a.click(); });
  await waitH1(page, /Qué es la filosofía/, "releer la semana");
  ok(await page.locator(".concepto.destino").count() === 1, "releer un concepto abre la semana en ese concepto");

  step("ajustes");
  await go(page, "#ajustes");
  await waitH1(page, /Ajustes/, "ajustes");
  var bg0 = await page.evaluate(function () { return getComputedStyle(document.body).backgroundColor; });
  await page.getByLabel("Oscuro").check();
  var dark = await page.evaluate(function () { return [document.documentElement.getAttribute("data-theme"), getComputedStyle(document.body).backgroundColor]; });
  ok(dark[0] === "dark" && dark[1] !== bg0, "ajustes: el tema oscuro cambia el fondo (" + bg0 + " → " + dark[1] + ")");
  await page.getByLabel("Muy grande").check();
  await page.reload();
  await waitH1(page, /Ajustes/, "ajustes recargados");
  ok(await page.evaluate(function () { return document.documentElement.getAttribute("data-theme") + " " + getComputedStyle(document.documentElement).fontSize; }) === "dark 22px",
    "ajustes: el tema y la letra quedan después de recargar");
  await clean(page, "ajustes (oscuro, letra grande)");
  await go(page, "#semana/2");
  await waitH1(page, /milesios/, "camino oscuro");
  await clean(page, "el camino (oscuro, letra muy grande)");
  await go(page, "#ajustes");
  await waitH1(page, /Ajustes/, "ajustes");
  await page.getByLabel("Automático").check();
  ok(await page.evaluate(function () { return document.documentElement.hasAttribute("data-theme"); }) === false, "ajustes: automático sigue al teléfono");
  await page.getByLabel("Normal").check();
  var dl = page.waitForEvent("download");
  await page.locator("#exportar").click();
  var file = await (await dl).path(), copy = JSON.parse(fs.readFileSync(file, "utf8"));
  ok(copy.app === "agora" && copy.estado.leidas[1] != null && copy.estado.notas.w1, "exportar: un JSON {app: agora} con la semana 1 y su nota");
  await page.locator("#reset").click();
  await page.locator("#reset-no").click();
  ok(await page.locator("#confirmar").isHidden(), "reiniciar: se puede cancelar");
  var guardado = function () { return page.evaluate(function () { return JSON.parse(localStorage.getItem("agora.lector.v1")); }); };
  await page.locator("#reset").click();
  await clean(page, "reiniciar, la confirmación");
  await page.locator("#reset-camino").click();
  await page.waitForTimeout(200);
  var g = await guardado();
  ok(/0 semanas leídas/.test(await txt(page, "main")) && !Object.keys(g.hechos).length && g.notas.w1, "reiniciar: el progreso a cero y la nota sigue");
  await page.locator("#reset").click();
  await page.locator("#reset-todo").click();
  await page.waitForTimeout(200);
  g = await guardado();
  ok(!Object.keys(g.notas).length && !Object.keys(g.posturas).length, "reiniciar todo: el cuaderno en blanco");
  await onlyAgora(page, "después de borrar");
  await page.locator("#archivo").setInputFiles(file);
  await page.waitForTimeout(400);
  ok(/se cargó la copia \(1 semana leída\)/.test(await txt(page, "main")), "importar: vuelve la semana leída");
  var bad = path.join(path.dirname(file), "otra.json");
  fs.writeFileSync(bad, JSON.stringify({ app: "c1", xp: 3 }));
  await page.locator("#archivo").setInputFiles(bad);
  await page.waitForTimeout(400);
  ok(/No se pudo importar: No es una copia de Ágora/.test(await txt(page, "main")), "importar: rechaza la copia de otra app");

  step("sin red");
  var CACHE = "agora-v" + VERSION, piezas = IX.seasons.length * 2 + IX.eras.length + IX.extra.length + 20;
  await page.waitForFunction(function (x) {
    return caches.open(x[0]).then(function (c) { return c.keys(); }).then(function (k) { return k.length >= x[1]; });
  }, [CACHE, piezas], { timeout: 40000 }).catch(function () { ok(false, "el service worker no guardó las " + piezas + " piezas"); });
  await onlyAgora(page, "con el service worker");
  await ctx.setOffline(true);
  for (var h of [["#inicio", /./], ["#paso/200/texto", /./], ["#semana/170", /náhuatl/], ["#glosario", /Glosario/], ["#linea", /línea/], ["#hilos", /hilos/], ["#historias", /Historias/], ["#laminas", /láminas/]]) {
    await page.goto(base + h[0]);
    await waitH1(page, h[1], "sin red: " + h[0]);
    ok(!/No se pudo abrir/.test(await txt(page, "main")), "sin red: " + h[0] + " se abre");
  }
  await page.goto(base + "#semana/170");
  await page.waitForSelector(".sendero", { timeout: 8000 }).catch(function () { ok(false, "sin red: la semana 170 sin su paisaje"); });
  await ctx.setOffline(false);
  await ctx.close();
}

/* The week read straight through, the library and the routes. */
async function biblioteca(browser, base) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { serviceWorkers: "block" })), page = await ctx.newPage(), i;
  watch(page, "biblioteca");
  step("de corrido");
  await page.goto(base + "#corrido/1");
  await waitH1(page, /Qué es la filosofía/, "semana 1 de corrido");
  var secs = await page.locator(".toc button").evaluateAll(function (bs) { return bs.map(function (b) { return b.getAttribute("data-ir"); }); });
  ok(JSON.stringify(secs) === JSON.stringify(["esencial", "leccion", "texto", "argumento", "lectura", "caso", "conceptos", "literatura", "leer", "quienes", "cuaderno", "final"]),
    "de corrido: el índice interno tiene todas las secciones: " + secs);
  for (i = 0; i < 7; i++) {
    await page.locator('.toc button[data-ir="' + secs[i] + '"]').click();
    await page.waitForTimeout(250);
    var top = await page.evaluate(function (id) { return document.getElementById("sec-" + id).getBoundingClientRect().top; }, secs[i]);
    ok(top >= 0 && top < 300, "de corrido: «" + secs[i] + "» lleva a su sección (top " + Math.round(top) + ")");
  }
  await clean(page, "de corrido");
  await page.locator('.toc button[data-ir="texto"]').click();
  await page.waitForTimeout(600);
  var y = await page.evaluate(function () { return window.scrollY; });
  await page.reload();
  await waitH1(page, /Qué es la filosofía/, "recargada");
  await page.waitForTimeout(300);
  ok(Math.abs(await page.evaluate(function () { return window.scrollY; }) - y) < 40, "de corrido: al volver, el mismo lugar");
  await page.locator("#termine").click();
  ok(/La terminaste de leer/.test(await txt(page, "#sec-final")), "de corrido: «Terminé de leer» la marca");
  await go(page, "#semana/1");
  await page.waitForSelector(".sendero");
  ok(await page.locator(".paso.ya").count() === 8, "y en el camino los pasos quedan hechos");

  step("biblioteca y buscador");
  await page.getByRole("link", { name: /Biblioteca/ }).first().click();
  await waitH1(page, /Biblioteca/, "biblioteca");
  ok(await page.locator(".puerta").count() === 7, "biblioteca: siete puertas");
  await shot(page, "biblioteca");
  await page.locator("#buscar-todo").fill("nagarjuna");
  await page.waitForSelector("#en-texto mark", { timeout: 15000 });
  var hallado = await txt(page, "#hallado");
  ok(/Pensadores/.test(hallado) && /N[āa]g[āa]rjuna/i.test(hallado), "el buscador encuentra pensadores y en el texto");
  await clean(page, "biblioteca, buscando");
  for (var s of [["#indice", /Índice/], ["#hilos", /hilos/], ["#linea", /línea/], ["#recorridos", /recorridos/], ["#historias", /Historias/], ["#glosario", /Glosario/]]) {
    await go(page, s[0]);
    await waitH1(page, s[1], s[0]);
    await clean(page, s[0]);
    await shot(page, s[0].slice(1));
  }
  await go(page, "#indice");
  await waitH1(page, /Índice/, "índice");
  ok(await page.locator(".estacion").count() === NW / 13 && await page.locator("li:not(.viene) > a.fila").count() === NW, "índice: todas las estaciones y semanas");
  ok(await page.locator("li.viene > a.fila").count() === 24, "índice: las del tercer ciclo, también en su lugar");
  ok(await page.locator('li:has(> a[href="#semana/30"]) + li.viene a').getAttribute("href") === "#semana/248", "índice: después de la 30 se lee la 248");
  await go(page, "#semana/30");
  await waitH1(page, /./, "la 30");
  ok(await page.locator('.vecinas a[rel="next"]').getAttribute("href") === "#semana/248", "entero: después de la 30 viene la 248");
  await go(page, "#indice");
  await waitH1(page, /Índice/, "índice");
  await page.locator('[data-ir="est-13"]').click();
  ok(await page.locator('a.fila[href="#semana/157"]').isVisible(), "índice: el botón de una estación la abre");
  await go(page, "#textos");
  await waitH1(page, /Textos completos/, "textos completos");
  await clean(page, "textos completos");
  await shot(page, "textos");
  await page.locator("#buscar-texto").fill("platon");
  ok(await page.locator(".de-autor:visible").count() === 1, "textos: se busca un autor");
  await page.locator(".de-autor:visible li a").first().click();
  await page.waitForSelector(".texto-fuente.entero");
  await clean(page, "un texto completo");
  ok((await txt(page, ".texto-fuente.entero")).length > 2000, "textos: la parte entera");
  if (await page.locator('.partes [rel="next"]').count()) {
    await page.locator('.partes [rel="next"]').click();
    await page.waitForFunction(function () { return /\/2$/.test(location.hash) && document.querySelector("#ir-parte").value === "2"; });
  }
  await shot(page, "texto");
  await go(page, "#mapa");
  await waitH1(page, /discutió/, "el mapa");
  ok(await page.locator(".arcos button").count() >= 30 && await page.locator(".arcos .lazo").count() > 40, "mapa: los más conectados y sus arcos");
  await clean(page, "el mapa");
  await shot(page, "mapa");
  await page.locator('.arcos button[data-p="Immanuel Kant"]').click();
  ok(await page.locator("#elegido").isVisible() && await page.locator(".arcos .lazo.si").count() > 1, "mapa: al tocar, se ven los lazos de uno");
  await page.locator("#elegido a").click();
  await waitH1(page, /Kant/, "el mapa de Kant");
  ok(await page.locator(".ego .nodo").count() === await page.locator("ul.lazos > li").count() && await page.locator(".ego .lazo").count() > 3, "mapa de uno: cada nombre, con su línea y su frase");
  await clean(page, "el mapa de Kant");
  await shot(page, "mapa-uno");
  await page.locator(".ego .nodo").first().click();
  await page.waitForFunction(function () { return !/Kant/.test(document.querySelector("h1").textContent); });
  await go(page, "#linea");
  await waitH1(page, /línea/, "línea de tiempo");
  var todos = await page.locator("ul.linea > li").count();
  await page.locator("#trad").selectOption("Corea");
  var corea = await page.locator("ul.linea > li").count();
  ok(todos > 500 && corea >= 5 && corea < todos, "línea de tiempo: " + todos + ", y solo Corea, " + corea);
  await go(page, "#recorrido/epocas");
  await waitH1(page, /por épocas/, "recorrido por épocas");
  ok(await page.locator("a.fila").count() === NW, "recorrido por épocas: todas");
  await page.locator("#seguir").click();
  await page.waitForSelector("text=Es tu recorrido");
  await go(page, "#semana/1");
  await page.waitForSelector(".sendero");
  ok(await page.locator('.vecinas a[rel="next"]').getAttribute("href") === "#semana/118", "por épocas, después de la 1 viene la 118");

  step("glosario");
  await go(page, "#glosario");
  await waitH1(page, /Glosario/, "glosario");
  ok(await page.locator("ul.glosario > li").count() > 3000, "glosario: todos los conceptos");
  var q = async function (x) { await page.locator("#buscar").fill(x); await page.waitForTimeout(400); return page.locator("ul.glosario > li .t").allInnerTexts(); };
  var sin = await q("etica"), con = await q("ÉTICA");
  ok(sin[0] === "ética" && JSON.stringify(sin) === JSON.stringify(con), "glosario: sin tilde o en mayúsculas da lo mismo");
  await q("asombro");
  await page.locator("ul.glosario summary").first().click();
  await page.locator("ul.glosario details[open] a").first().click();
  await waitH1(page, /Qué es la filosofía/, "del glosario a la semana");
  ok(await page.locator(".concepto.destino").count() === 1, "glosario: el enlace lleva al concepto en su semana");

  step("historias e hilos");
  var hs = data("historias.json").historias, hilos = data("hilos.json").hilos;
  for (i = 0; i < hs.length; i++) {
    await go(page, "#historia/" + hs[i].id);
    await page.waitForSelector(".relato");
    await clean(page, "historia " + hs[i].id);
  }
  await go(page, "#historia/" + hs[0].id);
  await page.waitForSelector(".relato");
  await shot(page, "historia");
  for (i = 0; i < hs[0].episodios.length; i++) await page.locator("#lec-sigue").click();
  ok(/Fin/.test(await txt(page, ".fin")), "historia: se lee de punta a punta");
  for (i = 0; i < hilos.length; i++) {
    await go(page, "#hilo/" + hilos[i].id);
    await page.waitForSelector("ol.pasos");
    ok(await page.locator("ol.pasos a.semana-chip").count() >= 6, "hilo " + hilos[i].id + ": pasos con sus semanas");
    await clean(page, "hilo " + hilos[i].id);
  }
  await ctx.close();
}

/* The path of every week from..to, and one of its steps. */
async function semanas(browser, base, desde, hasta) {
  var ctx = await browser.newContext(Object.assign({}, PHONE, { serviceWorkers: "block" })), page = await ctx.newPage();
  watch(page, "semanas " + desde + "-" + hasta);
  await page.goto(base + "#recorridos");
  for (var n = desde; n <= hasta; n++) {
    await go(page, "#semana/" + n);
    await page.waitForFunction(function (n) { var a = document.querySelector(".paso .eti"); return a && a.getAttribute("href").indexOf("#paso/" + n + "/") === 0; }, n, { timeout: 8000 })
      .catch(function () { ok(false, "semana " + n + ": no abre su camino"); });
    ok(await page.locator(".paso").count() >= 11 && await page.locator(".hero > svg").count() === 1, "semana " + n + ": pasos y paisaje");
    ok(n % 13 === 0 || await page.locator(".cam-aviso .lamina").count() === 1, "semana " + n + ": su lámina");
    await clean(page, "semana " + n);
    await go(page, "#corrido/" + n);
    await page.waitForFunction(function (n) { return document.getElementById("donde").textContent === "Semana " + n; }, n, { timeout: 8000 })
      .catch(function () { ok(false, "semana " + n + ": no abre de corrido"); });
    await clean(page, "semana " + n + " de corrido");
  }
  await ctx.close();
}

async function epocas(browser, base) {
  var ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, colorScheme: "dark", serviceWorkers: "block" }), page = await ctx.newPage(), looks = {}, paisajes = {};
  watch(page, "épocas (raíz, oscuro, 360px)");
  for (var e of IX.eras) {
    await page.goto(base + "?x=" + e.n + "#semana/" + (e.weeks[0] % 13 ? e.weeks[0] : e.weeks[0] + 1));
    await page.waitForSelector(".sendero", { timeout: 8000 }).catch(function () { ok(false, "época " + e.n + ": sin camino"); });
    var era = await page.evaluate(function () {
      var cs = getComputedStyle(document.documentElement);
      return { attr: document.documentElement.getAttribute("data-era"), look: cs.getPropertyValue("--coral") + cs.getPropertyValue("--areia"), svg: document.querySelector(".hero > svg").innerHTML.length };
    });
    ok(era.attr === String(e.n), "época " + e.n + ": data-era=" + era.attr);
    looks[era.look] = paisajes[era.svg] = 1;
    await clean(page, "época " + e.n);
    await shot(page, "epoca-" + e.n);
  }
  ok(Object.keys(looks).length === IX.eras.length && Object.keys(paisajes).length === IX.eras.length, "las " + IX.eras.length + " épocas, con colores y paisaje distintos");
  await ctx.close();
}

(async function () {
  var t0 = Date.now();
  var sub = await serve("/Filosofia/"), top = await serve("/");
  var browser = await pw.chromium.launch();
  var a = "http://127.0.0.1:" + sub.address().port + "/Filosofia/", b = "http://127.0.0.1:" + top.address().port + "/";
  // node smoke.js lector biblioteca epocas semanas 190-205: only those parts
  var pide = process.argv.slice(2), todo = !pide.length, partes = [], r = /(\d+)-(\d+)/.exec(pide.join(" "));
  if (todo || pide.indexOf("lector") >= 0) partes.push(lector(browser, a));
  if (todo || pide.indexOf("biblioteca") >= 0) partes.push(biblioteca(browser, a));
  if (todo || pide.indexOf("epocas") >= 0) partes.push(epocas(browser, b));
  if (r) partes.push(semanas(browser, a, +r[1], +r[2]));
  else if (todo || pide.indexOf("semanas") >= 0) for (var i = 0; i < 4; i++) partes.push(semanas(browser, a, Math.floor(NW * i / 4) + 1, Math.floor(NW * (i + 1) / 4)));
  // side by side: each part has its own browser context
  (await Promise.allSettled(partes)).forEach(function (r) { if (r.status === "rejected") ok(false, "se cortó: " + (r.reason.stack || r.reason)); });
  await browser.close();
  sub.close();
  top.close();
  console.log("smoke: controles: " + checks + "   errores: " + fails + "   (" + ((Date.now() - t0) / 1000).toFixed(1).replace(".", ",") + " s)");
  process.exit(fails ? 1 : 0);
})();
