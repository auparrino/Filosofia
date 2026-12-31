# -*- coding: utf-8 -*-
"""Las historias por entregas: una por estación, en seis episodios.

tools/curso/historias/eNN.py: HISTORIA = {id, estacion, titulo, bajada,
episodios: [{t, r, idea}], fuentes}.  El episodio k sale en la semana 2k de
su estación (la 2, la 4… la 12), como un paso opcional del camino.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def cargar():
    out = []
    for f in sorted(glob.glob(os.path.join(HERE, "historias", "e*.py"))):
        spec = importlib.util.spec_from_file_location("hist_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        out.append(mod.HISTORIA)
    return sorted(out, key=lambda h: h["estacion"])


def de_semana(hs, n):
    """[id, episode] of week n, or None."""
    est, k = (n - 1) // 13 + 1, (n - 1) % 13 + 1
    for h in hs:
        if h["estacion"] == est and k % 2 == 0 and k // 2 <= len(h["episodios"]):
            return [h["id"], k // 2 - 1]
    return None


def check(h, err):
    tag = "historia «%s»" % h.get("id")
    for k in ("id", "titulo", "bajada", "fuentes"):
        if not h.get(k):
            err(tag, "falta %s" % k)
    if len(h.get("episodios") or []) != 6:
        err(tag, "episodios: %d (tienen que ser 6)" % len(h.get("episodios") or []))
    for i, e in enumerate(h.get("episodios") or []):
        n = len(e["r"].split())
        if not 250 <= n <= 560:
            err(tag, "episodio %d: %d palabras" % (i + 1, n))
        if not e.get("t") or not e.get("idea"):
            err(tag, "episodio %d: título e idea" % (i + 1))
