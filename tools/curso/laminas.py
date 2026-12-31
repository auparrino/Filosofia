# -*- coding: utf-8 -*-
"""El pie de cada lámina: qué se ve y qué tiene que ver con la semana.

Los dibujos están en docs/laminas/estN.js.  tools/curso/laminas/estN.py:
PIES = {semana: "una o dos oraciones"}.
"""
import glob
import importlib.util
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def cargar():
    out = {}
    for f in sorted(glob.glob(os.path.join(HERE, "laminas", "est*.py"))):
        spec = importlib.util.spec_from_file_location("lam_" + os.path.basename(f)[:-3], f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        out.update(mod.PIES)
    return out
