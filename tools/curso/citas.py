# -*- coding: utf-8 -*-
"""Las palabras del autor, en las semanas cuyo texto va resumido.

Cuando la obra tiene derechos, el texto de la semana está contado en nuestras
palabras (derechos "breve").  Acá van dos a cuatro citas textuales por semana,
cortas y vistas en la obra, que la app muestra debajo del tramo que explican.

tools/curso/citas/cN.py:
  CITAS = {semana: [{"tramo": 1, "t": "la cita, traducida", "f": "*Obra*, lugar",
                     "visto": "dónde se cotejó"}]}      # tramo: desde 1
  SIN = {semana: "qué falta conseguir y qué páginas"}   # las que no se pudieron ver
"visto" no se muestra: es para poder volver a comprobar.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))
UNA, SEMANA = 60, 180          # words: one quotation, all those of a week


def cargar():
    citas, sin = {}, {}
    for f in sorted(glob.glob(os.path.join(HERE, "citas", "c*.py"))):
        spec = importlib.util.spec_from_file_location("citas_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        citas.update(mod.CITAS)
        sin.update(getattr(mod, "SIN", {}))
    return citas, sin


def check(citas, sin, weeks, err):
    """weeks: {n: the authored week}."""
    for n, cs in citas.items():
        tag = "citas semana %d" % n
        sm = (weeks.get(n) or {}).get("seminario")
        if not sm or sm["derechos"] != "breve":
            err(tag, "el texto de la semana no es «breve»")
            continue
        if not 1 <= len(cs) <= 4:
            err(tag, "%d citas (de 1 a 4)" % len(cs))
        for c in cs:
            if not all(c.get(k) for k in ("t", "f", "visto")) or not 1 <= c.get("tramo", 0) <= len(sm["tramos"]):
                err(tag, "cada cita lleva tramo (desde 1), t, f y visto")
            elif len(c["t"].split()) > UNA:
                err(tag, "una cita de %d palabras (hasta %d)" % (len(c["t"].split()), UNA))
            elif c["t"][:1] in "«\"" or c["t"].replace("**", "").count("*") % 2 or c["t"].count("«") != c["t"].count("»"):
                err(tag, "sin comillas alrededor, y las marcas cerradas: %s" % c["t"][:50])
        if sum(len(c["t"].split()) for c in cs) > SEMANA:
            err(tag, "más de %d palabras citadas" % SEMANA)
    for n, w in weeks.items():
        sm = w.get("seminario")
        if sm and sm["derechos"] == "breve" and n not in citas and n not in sin:
            err("citas semana %d" % n, "ni citas ni por qué faltan")
