/* Para mirar las láminas de las semanas (docs/laminas/estN.js): una hoja con
 * las de una estación, grandes y chicas, de día y de noche.
 *   NODE_PATH=$(npm root -g) node tools/lib/ver_laminas.js <carpeta> [estación …] */
"use strict";
var fs = require("fs"), path = require("path"), pw = require("playwright");
var DOCS = path.join(__dirname, "..", "..", "docs"), out = process.argv[2], est = process.argv.slice(3);
(async function () {
  if (!est.length) est = fs.readdirSync(path.join(DOCS, "laminas")).map(function (f) { return f.replace(/\D/g, ""); });
  fs.mkdirSync(out, { recursive: true });
  var b = await pw.chromium.launch();
  for (var e of est) {
    var p = await b.newPage({ viewport: { width: 1180, height: 1120 } });
    p.on("pageerror", function (x) { console.log("est" + e + ": " + x.message); process.exitCode = 1; });
    await p.setContent("<html><body></body></html>");
    for (var f of ["js/iconos.js", "js/camino.js", "laminas/est" + e + ".js"]) await p.addScriptTag({ path: path.join(DOCS, f) });
    var n = await p.evaluate(function () {
      document.body.style.cssText = "margin:0;padding:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#f4ede1;font:13px sans-serif";
      var ks = Object.keys(window.LAMINAS);
      document.body.innerHTML = ks.map(function (k) {
        var L = window.LAMINAS[k];
        function una(px, N) { return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 120 120" style="border-radius:50%;box-shadow:0 0 0 4px ' + L.tono + '">' + L.dibujo(window.Camino.kit, N) + "</svg>"; }
        return '<div><div style="display:flex;gap:12px;align-items:end;padding:6px">' + una(170, false) + una(44, false) + "</div><b>" + k + "</b> " + L.que + "</div>";
      }).join("");
      return ks.length;
    });
    await p.screenshot({ path: path.join(out, "est" + e + ".png"), fullPage: true });
    console.log("est" + e + ": " + n + " láminas");
    await p.close();
  }
  await b.close();
})();
