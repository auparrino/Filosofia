# -*- coding: utf-8 -*-
"""Quién discutió con quién: los lazos del mapa.

tools/curso/lazos/lN.py:
  LAZOS = [("Aristóteles", "Platón", "discute", "una frase", 12), …]
El primero es el que vino después (o el que contesta); el segundo, aquel a
quien lee.  Los nombres, como en pensadores.py.  Tipos:
  "sigue"    toma algo suyo y lo continúa
  "discute"  lo critica o le contesta
  "ambas"    parte de él y lo da vuelta
La frase dice qué pasó entre los dos, en 10 a 35 palabras; la semana es donde
se lo cuenta.
"""
import glob
import importlib.util
import os

from pensadores import ALIAS

HERE = os.path.dirname(os.path.abspath(__file__))
TIPOS = ("sigue", "discute", "ambas")


def cargar():
    out = []
    for f in sorted(glob.glob(os.path.join(HERE, "lazos", "l*.py"))):
        spec = importlib.util.spec_from_file_location("lazos_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        out.extend((ALIAS.get(x[0], x[0]), ALIAS.get(x[1], x[1])) + tuple(x[2:]) for x in mod.LAZOS)
    return out


def check(lazos, gente, nweeks, err):
    """gente: {name: (from, to)}."""
    vistos = set()
    for x in lazos:
        if len(x) != 5:
            err("lazos", "cinco datos por lazo: %r" % (x,))
            continue
        a, b, tipo, frase, n = x
        tag = "lazo %s → %s" % (a, b)
        for p in (a, b):
            if p not in gente:
                err(tag, "«%s» no está entre los pensadores" % p)
        if tipo not in TIPOS:
            err(tag, "tipo %r" % tipo)
        if not 8 <= len(frase.split()) <= 40:
            err(tag, "la frase tiene %d palabras" % len(frase.split()))
        if frase.replace("**", "").count("*") % 2 or frase.count("«") != frase.count("»"):
            err(tag, "marcas sin cerrar")
        if not 1 <= n <= nweeks or n % 13 == 0:
            err(tag, "semana %s" % n)
        if a == b or (a, b) in vistos:
            err(tag, "repetido")
        vistos.add((a, b))
        if a in gente and b in gente and gente[b][0] - gente[a][0] > 60:
            err(tag, "el que lee nació %d años antes" % (gente[b][0] - gente[a][0]))


def json_(lazos, gente, trad):
    """{gente: {name: [from, to, tradition]}, lazos: [[a, b, type, line, week]]}"""
    quienes = sorted({p for x in lazos for p in x[:2]}, key=lambda p: (gente[p][0], p))
    return {"gente": [[p, gente[p][0], gente[p][1], trad[p]] for p in quienes], "lazos": [list(x) for x in lazos]}
