# -*- coding: utf-8 -*-
"""Qué leer entero: las lecturas de las semanas del primer ciclo.

Las del segundo van en cada semana (WEEK["leer"]).  Las del primero, en
tools/curso/lecturas/*.py: LEER = {semana: [leer(...), …]}.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def cargar():
    out = {}
    for f in sorted(glob.glob(os.path.join(HERE, "lecturas", "*.py"))):
        spec = importlib.util.spec_from_file_location("lect_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for wk, xs in mod.LEER.items():
            out.setdefault(wk, []).extend(xs)
    return out
