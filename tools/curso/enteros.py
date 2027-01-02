# -*- coding: utf-8 -*-
"""Los textos completos: la obra o el capítulo entero, de dominio público.

Cada uno es un archivo de docs/lang/es/textos/<id>.json, que la app abre
aparte (no va con los datos de las semanas):
  {id, autor, obra, que, traductor, año, fuente, url, partes: [{h, t}]}
tools/curso/enteros/mN.py:
  ENTERO = {semana: [[id, parte]]}     # la parte (desde 1) del pasaje
  EXTRA = {semana: [[id, parte]]}      # otra obra del mismo autor, si la del pasaje no está
  FALTAN = {semana: "qué no hay en castellano libre, y dónde está el original"}
Solo entra lo que es libre entero: el autor y quien lo tradujo.
"""
import glob
import importlib.util
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(HERE, "..", "..", "docs", "lang", "es", "textos")


def cargar():
    de, faltan = {}, {}
    for f in sorted(glob.glob(os.path.join(HERE, "enteros", "m*.py"))):
        spec = importlib.util.spec_from_file_location("ent_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for d in (mod.ENTERO, getattr(mod, "EXTRA", {})):
            for n, xs in d.items():
                de.setdefault(n, []).extend(list(x) for x in xs)
        faltan.update(getattr(mod, "FALTAN", {}))
    textos = {}
    for f in sorted(glob.glob(os.path.join(DIR, "*.json"))):
        with open(f, encoding="utf-8") as fh:
            t = json.load(fh)
        textos[t["id"]] = t
    return de, faltan, textos


def palabras(t):
    return sum(len(p["t"].split()) for p in t["partes"])


def de_semana(de, textos, n):
    """[id, part, author, work, what, minutes of that part]"""
    out = []
    for i, k in de.get(n, []):
        t = textos.get(i)
        if t:
            out.append([i, k, t["autor"], t["obra"], t["que"], max(1, round(len(t["partes"][k - 1]["t"].split()) / 210))])
    return out


def indice(de, textos):
    """The list for the library: one line for each text, with its weeks."""
    return [{"id": i, "autor": t["autor"], "obra": t["obra"], "que": t["que"], "traductor": t.get("traductor", ""), "año": t.get("año"),
             "partes": len(t["partes"]), "min": max(1, round(palabras(t) / 210)),
             "semanas": sorted(n for n, xs in de.items() if any(x[0] == i for x in xs))}
            for i, t in sorted(textos.items(), key=lambda x: (x[1]["autor"].split()[-1], x[1]["obra"]))]


ROTO = re.compile(r"\{\{|\]\]|\[\[|</?\w+>|&\w+;|\w-\s\w|[�■¬|]")


def check(de, textos, err):
    for i, t in textos.items():
        tag = "texto «%s»" % i
        if not re.match(r"^[a-z0-9-]{3,60}$", i) or not all(t.get(k) for k in ("autor", "obra", "que", "fuente", "partes")):
            err(tag, "id, autor, obra, que, fuente y partes")
            continue
        for k, p in enumerate(t["partes"]):
            if not p.get("h") or len(p.get("t", "").split()) < 20:
                err(tag, "parte %d: título y texto" % (k + 1))
        todo = " ".join(p["t"] for p in t["partes"])
        rotos = ROTO.findall(todo)
        if len(rotos) * 400 > len(todo.split()):
            err(tag, "%d marcas raras en %d palabras: %s" % (len(rotos), len(todo.split()), rotos[:6]))
        if not any(x[0] == i for xs in de.values() for x in xs):
            err(tag, "ninguna semana lo usa")
    for n, xs in de.items():
        for i, k in xs:
            if i not in textos or not 1 <= k <= len(textos[i]["partes"]):
                err("textos semana %d" % n, "«%s», parte %s: no está" % (i, k))
