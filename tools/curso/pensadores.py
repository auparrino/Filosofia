# -*- coding: utf-8 -*-
"""Los pensadores de la línea de tiempo.

Cada semana del segundo ciclo trae los suyos (WEEK["pensadores"], con
pensador(...) de ej.py); los del primero están en tools/curso/pensadores/*.py
(PENSADORES = {semana: [pensador(...), …]}).  Un pensador que aparece en
varias semanas se junta por el nombre: vale la ficha de la primera, y la app
enlaza todas sus semanas.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))

TRADICIONES = [
    "Grecia y Roma", "Europa", "Estados Unidos y Canadá", "América Latina y el Caribe", "Abya Yala",
    "África", "Diáspora africana", "Islam", "Judaísmo", "India", "China", "Corea", "Tíbet", "Japón", "Teología cristiana",
]


# One person, one name: the other ways the weeks write it.
ALIAS = {
    "Abraham J. Heschel": "Abraham Joshua Heschel", "Al-Ghazali": "al-Ghazali", "Charles S. Peirce": "Charles Sanders Peirce",
    "Dogen": "Dōgen", "Buda": "Buda (Siddhartha Gautama)", "Hui Shi": "Huizi (Hui Shi)", "G. E. M. Anscombe": "Elizabeth Anscombe", "Flora Tristan": "Flora Tristán",
    "Harriet Taylor": "Harriet Taylor Mill", "Peter Strawson": "P. F. Strawson", "Vine Deloria": "Vine Deloria Jr.",
    "Condorcet": "Nicolas de Condorcet", "Efrén el Sirio": "Efrén de Siria", "Susanne K. Langer": "Susanne Langer",
}


def nombre(p):
    return ALIAS.get(p["nombre"], p["nombre"])


def cargar():
    """{week: [pensador]} of the first cycle."""
    out = {}
    for f in sorted(glob.glob(os.path.join(HERE, "pensadores", "*.py"))):
        spec = importlib.util.spec_from_file_location("pens_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for wk, xs in mod.PENSADORES.items():
            out.setdefault(wk, []).extend(xs)
    return out
