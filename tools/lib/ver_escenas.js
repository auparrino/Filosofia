/* Para mirar los paisajes (docs/escenas/eN.js): una imagen por época con el
 * paisaje y el camino, de día y de noche.
 *   NODE_PATH=$(npm root -g) node tools/lib/ver_escenas.js <carpeta> [N …] */
"use strict";
var fs = require("fs"), path = require("path"), pw = require("playwright");
var DOCS = path.join(__dirname, "..", "..", "docs"), out = process.argv[2], eras = process.argv.slice(3);
(async function () {
  if (!eras.length) eras = fs.readdirSync(path.join(DOCS, "escenas")).map(function (f) { return f.replace(/\D/g, ""); });
  fs.mkdirSync(out, { recursive: true });
  var b = await pw.chromium.launch();
  for (var e of eras) {
    var p = await b.newPage({ viewport: { width: 860, height: 1180 } });
    p.on("pageerror", function (x) { console.log("e" + e + ": " + x.message); process.exitCode = 1; });
    await p.setContent('<html data-era="' + e + '"><body></body></html>');
    for (var f of ["lang/es/theme.css", "css/app.css"]) await p.addStyleTag({ path: path.join(DOCS, f) });
    for (f of ["js/iconos.js", "js/camino.js", "escenas/e" + e + ".js"]) await p.addScriptTag({ path: path.join(DOCS, f) });
    await p.evaluate(function (e) {
      var K = [["esencial", "ya"], ["leccion", "ya"], ["texto", "ac"], ["argumento", ""], ["caso", ""], ["conceptos", ""], ["historia", ""]];
      document.body.style.cssText = "margin:0;display:flex";
      document.body.innerHTML = [false, true].map(function (n) {
        // the two copies share a page: the ids of the night one are its own
        var ids = function (h) { return n ? h.replace(/(id="|url\(#)/g, "$1n-") : h; };
        return '<div style="width:430px;height:1180px;overflow:hidden;' + (n ? "--tinta:#f1e9dc;--cinza:#b3a690;color:#f1e9dc;background:#15120f" : "background:var(--areia)") + '">' + ids(
          window.Camino.hero({ era: e, title: "Un título de dos renglones", kick: '<span class="kick">Semana 6 de 260</span>', night: n }) +
          window.Camino.sendero(e, K.map(function (k) { return { key: k[0], st: k[1], title: k[0], sub: "4 pantallas", href: "#", btn: k[1] === "ac" ? "Seguir" : "" }; }), { w: 430, night: n })) + "</div>";
      }).join("");
    }, e);
    await p.addStyleTag({ content: ".hero { height: 342px !important } .hero .tit { left: 20px !important; top: 70px !important }" });
    await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(out, "e" + e + ".png") });
    await p.close();
  }
  await b.close();
})();
