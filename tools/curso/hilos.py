# -*- coding: utf-8 -*-
"""Los hilos: los grandes problemas seguidos por todo el recorrido.

Uno por archivo en tools/curso/hilos/hNN_<id>.py: HILO = {id, titulo, bajada,
intro, pasos: [{h, r, semanas}], tabla, desacuerdo, posicion}.  Van en el
orden del nombre del archivo.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def words(s):
    return len((s or "").split())


def cargar():
    out = []
    for f in sorted(glob.glob(os.path.join(HERE, "hilos", "h*.py"))):
        spec = importlib.util.spec_from_file_location("hilo_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        out.append(mod.HILO)
    return out


def check(h, err, nweeks):
    """Every rule for one thread."""
    tag = "hilo «%s»" % h.get("id")
    for k in ("id", "titulo", "bajada", "intro", "desacuerdo", "posicion"):
        if not h.get(k):
            err(tag, "falta %s" % k)
    if not 6 <= len(h.get("pasos") or []) <= 11:
        err(tag, "pasos: %d (de 6 a 11)" % len(h.get("pasos") or []))
    for p in h.get("pasos") or []:
        if words(p["r"]) < 60:
            err(tag, "paso «%s»: %d palabras" % (p["h"], words(p["r"])))
        if not p["semanas"] or any(not 1 <= n <= nweeks or n % 13 == 0 for n in p["semanas"]):
            err(tag, "paso «%s»: semanas %s" % (p["h"], p["semanas"]))
    t = h.get("tabla") or {}
    if not t.get("head") or not t.get("rows") or any(len(r) != len(t["head"]) for r in t["rows"]):
        err(tag, "la tabla: encabezado y filas del mismo largo")
