# -*- coding: utf-8 -*-
"""Los recorridos: maneras de caminar las 260 semanas.

Un recorrido es una lista ordenada de semanas.  El lector elige uno en la app
y «lo que sigue» sale de ahí; todas las semanas quedan abiertas siempre, y lo
leído cuenta para todos.  En los que tienen repasos=True, el build pone el
repaso de cada estación después de la última de sus semanas que aparezca, si
están las doce.

Las semanas del tercer ciclo (235-260) se leen donde les toca: LUGAR, en
temario_tercero.py.
"""
from temario_tercero import LUGAR, REPASOS


def r(a, b=None):
    return list(range(a, (b or a) + 1))


def lectura(a, b):
    """The weeks a..b without the reviews."""
    return [n for n in r(a, b) if n % 13]


def intercalar(ws, lugar):
    """ws with every week of the third cycle after the one it follows."""
    ws = list(ws)
    for n, tras in sorted(lugar.items()):
        ws.insert(ws.index(tras) + 1, n)
    return ws


# Las dos vueltas trenzadas: cada tradición, cuando le toca.
EPOCAS = (
    # los comienzos
    [1, 118, 157, 119, 184, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] +
    [131, 132, 133, 134, 120] +
    # Aristóteles, los helenísticos, Roma, la India clásica
    lectura(14, 25) + [121, 122, 123, 124, 125] +
    # la Antigüedad tardía
    [183, 185, 27, 186, 28, 29, 188, 30, 126, 135, 136] +
    # el Medioevo del mundo
    [144, 145, 33, 127, 139, 140, 31, 187, 32, 146, 34, 148, 147, 128, 35, 150, 151, 189, 36, 37, 137, 190, 38, 138, 149] +
    # 1400-1700
    [40, 170, 171, 172, 41, 191, 42, 192, 193, 43, 158, 44, 45, 46, 47, 48, 49, 50, 51, 173, 209, 141] +
    # las Luces
    lectura(53, 64) + [194, 167, 174] +
    # el siglo XIX
    lectura(66, 77) + [196, 152, 175, 129, 154] +
    # el siglo XX
    lectura(79, 90) + [210, 211, 212, 197, 198, 213, 162, 163, 176, 177, 199, 153, 142, 164, 200, 201] +
    # hoy: el conocimiento
    lectura(92, 103) + [214, 217, 218, 181] +
    # hoy: la política y el mundo
    lectura(105, 116) + [215, 216, 178, 202, 203, 179, 180, 159, 160, 161, 165, 166, 168, 155, 204, 205, 206, 207, 219, 220] +
    # el oficio
    lectura(222, 233)
)

RECORRIDOS = [
    {"id": "todo", "nombre": "Entero, en orden", "repasos": False,
     "bajada": "Las 260 semanas: primero la historia completa, con cada tradición en su momento; después, la vuelta despacio por el mundo, la teología y el oficio. Las del tercer ciclo van intercaladas donde les toca.",
     "semanas": intercalar(r(1, 234), {**LUGAR, **REPASOS})},
    {"id": "epocas", "nombre": "Entero, por épocas", "repasos": True,
     "bajada": "También las 260, con las vueltas trenzadas: Egipto y los Vedas antes que Sócrates, Shankara y al-Kindi al lado de Anselmo, Haití al lado de Kant.",
     "semanas": intercalar(EPOCAS, LUGAR)},
    {"id": "primera", "nombre": "Para empezar: veinte semanas", "repasos": False,
     "bajada": "Una muestra de todo el mapa, para quien nunca leyó filosofía o quiere ver de qué se trata antes de largarse.",
     "semanas": [1, 8, 11, 5, 6, 18, 23, 28, 34, 46, 56, 64, 73, 77, 87, 111, 113, 202, 116, 233]},
    {"id": "asia", "nombre": "Asia", "repasos": True,
     "bajada": "De los Vedas a Ambedkar, y de Confucio a la Escuela de Kioto, con Corea y el Tíbet.",
     "semanas": [118, 5] + lectura(119, 129) + [6] + lectura(131, 141) + [114, 142]},
    {"id": "islam-judaismo", "nombre": "El islam y el judaísmo", "repasos": True,
     "bajada": "La razón y la revelación en árabe, en persa y en hebreo: del kalam a Said y de Maimónides a Levinas.",
     "semanas": [144, 33, 145, 34, 146, 148, 147, 149, 150, 184, 35, 151, 152, 153, 154, 155]},
    {"id": "africa", "nombre": "África y su diáspora", "repasos": True,
     "bajada": "De Ptahhotep a Mbembe, y de los barcos negreros a la filosofía del Caribe y de los Estados Unidos.",
     "semanas": [157, 158, 113, 159, 160, 161, 167, 162, 163, 164, 165, 166, 168, 204]},
    {"id": "america", "nombre": "América Latina y Abya Yala", "repasos": True,
     "bajada": "Del pensamiento náhuatl y andino a las filosofías de la liberación, con un buen tramo argentino.",
     "semanas": [170, 171, 172, 42, 173, 174, 75, 175, 111, 176, 177, 254, 255, 112, 178, 179, 180, 181, 202, 203]},
    {"id": "teologia", "nombre": "Teología", "repasos": True,
     "bajada": "Dios pensado, de la Biblia hebrea a hoy, con el islam, el judaísmo y la India de Ramanuja en el camino.",
     "semanas": [183, 184, 185, 27, 186, 28, 188, 30, 248, 187, 31, 144, 35, 128, 189, 36, 146, 190, 256, 151, 191, 192, 193, 48, 194, 71] +
                [196, 197, 198, 199, 153, 200, 257, 201, 202, 203, 204, 205, 206, 101, 207]},
    {"id": "etica-politica", "nombre": "Ética y política", "repasos": False,
     "bajada": "Cómo vivir y cómo vivir juntos: la virtud, el deber, la justicia, el poder y la emancipación, sin fronteras.",
     "semanas": [7, 8, 10, 157, 120, 131, 132, 18, 19, 21, 23, 134, 37, 150, 41, 42, 45, 250, 54, 59, 60, 61, 64, 74, 72, 73, 211, 77, 87] +
                [105, 106, 240, 107, 242, 108, 243, 215, 216, 160, 163, 164, 129, 153, 178, 110, 245, 180, 246, 115, 218]},
    {"id": "conocer-ser", "nombre": "Conocimiento, mente y realidad", "repasos": False,
     "bajada": "Qué hay, qué se puede saber y quién es el que sabe, de Parménides y Nagarjuna a la conciencia y los cuantos.",
     "semanas": [3, 9, 12, 14, 16, 24, 121, 122, 125, 126, 127, 33, 34, 145, 149, 44, 46, 47, 49, 51, 53, 55, 56, 62, 63, 68, 252, 83, 84, 253] +
                [114, 92, 93, 235, 94, 237, 95, 96, 238, 97, 98, 239, 99, 100, 240, 214, 217, 159, 161, 220]},
    {"id": "filosofas", "nombre": "Las filósofas", "repasos": False,
     "bajada": "Las que el canon dejó afuera y las que lo cambiaron: de Hiparquia y Gargi a Butler, Gonzalez y Oyěwùmí.",
     "semanas": [20, 119, 32, 190, 47, 209, 173, 61, 74, 87, 108, 212, 110, 129, 166, 180, 205, 155]},
    {"id": "oficio", "nombre": "Lógica y oficio", "repasos": True,
     "bajada": "Las herramientas: argumentar, demostrar, leer, escribir y discutir. Sirve en cualquier momento del recorrido.",
     "semanas": [1, 4, 17, 121, 132, 79, 80, 102] + [222, 258] + lectura(223, 232) + [259, 233]},
    {"id": "ciencia", "nombre": "La ciencia por dentro", "repasos": False,
     "bajada": "De los átomos de Demócrito a la doble hélice: qué busca la ciencia, cómo cambia, qué puede explicar y qué le queda grande.",
     "semanas": [2, 3, 15, 132, 145, 249, 44, 46, 51, 56, 75, 252, 79, 81, 92, 93, 235, 236, 226, 217, 218, 181, 102, 97, 220, 227]},
    {"id": "historia", "nombre": "La historia y la memoria", "repasos": False,
     "bajada": "¿Va a alguna parte? ¿Quién la cuenta? De Agustín e Ibn Jaldún a los archivos, los monumentos y el Nunca más.",
     "semanas": [29, 34, 59, 251, 69, 73, 89, 90, 92, 109, 244, 118, 129, 165, 199, 176, 177, 254, 255, 203, 230]},
]


def armar(nweeks):
    """[{id, nombre, bajada, semanas}] with the reviews in their place."""
    out = []
    for x in RECORRIDOS:
        ws = list(x["semanas"])
        assert len(set(ws)) == len(ws), "%s: semanas repetidas %s" % (x["id"], sorted(n for n in set(ws) if ws.count(n) > 1))
        if x["repasos"]:
            for rep in range(13, nweeks + 1, 13):
                twelve = set(range(rep - 12, rep))
                if twelve <= set(ws):
                    i = max(k for k, n in enumerate(ws) if n in twelve)
                    ws.insert(i + 1, rep)
        assert all(1 <= n <= nweeks for n in ws), x["id"]
        out.append({"id": x["id"], "nombre": x["nombre"], "bajada": x["bajada"], "semanas": ws})
    assert sorted(out[1]["semanas"]) == list(range(1, nweeks + 1)), "«por épocas» tiene que tener las %d: faltan %s" % (
        nweeks, sorted(set(range(1, nweeks + 1)) - set(out[1]["semanas"])))
    return out
