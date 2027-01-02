# -*- coding: utf-8 -*-
"""Textos completos de las semanas 209 a 259 (lote 4, sin las múltiplos de 13).

ENTERO: semana -> [[id en docs/lang/es/textos/, parte (desde 1) donde está el pasaje de la semana], ...]
EXTRA:  semana -> otra obra entera del mismo autor, que NO es la del pasaje de la semana.
FALTAN: semana -> lo que no hay en castellano libre y dónde está el original o una versión libre para traducir.
Una semana puede estar en ENTERO y en FALTAN: tiene una parte y le falta otra.
"(aprox.)" es una estimación; los números sin esa marca están contados.
"""

ENTERO = {
    215: [["constant-libertad-antiguos-modernos", 1]],
    228: [["platon-laques", 2]],
    232: [["mill-sobre-la-libertad", 3]],
    233: [["seneca-de-la-ira", 10], ["marco-aurelio-soliloquios", 11], ["marco-aurelio-soliloquios", 15]],
    236: [["darwin-origen-de-las-especies", 16], ["darwin-origen-de-las-especies", 19]],
    237: [["aristoteles-poetica", 5]],
    239: [["james-las-emociones", 2]],
    242: [["kant-la-paz-perpetua", 4]],
    254: [["roca-manifiesto-liminar", 1]],
    256: [["biblia-lucas", 1]],
    258: [["aristoteles-metafisica", 1]],
}

EXTRA = {
    213: [["emerson-el-hombre-pensador", 1]],
}

FALTAN = {
    244: "Kant, Idea para una historia universal: la traducción de Ímaz es de 1941 y puede seguir protegida fuera de la Argentina. Original alemán libre (1784), unas 5.500 palabras.",
    209: "Conway, Principios de la filosofía más antigua, caps. VI y VII, y Astell, Reflexiones sobre el matrimonio: no encontré traducción libre. Inglés libre: Conway (versión de 1692), digital.library.upenn.edu/women/conway/principles/principles.html (caps. VI y VII: 15.800 palabras; el libro, 34.000); Astell (1730, con el prólogo), archive.org/details/somereflectionsu00aste.",
    210: "Freud, Una dificultad del psicoanálisis y El malestar en la cultura V y VII: la traducción de López-Ballesteros (murió en 1967) no es libre; la chilena de A. Novoa (1936) tampoco se puede usar: no sé cuándo murió. Alemán libre (Freud murió en 1939): gutenberg.org/ebooks/29097 (2.700 palabras, entero) y archive.org/details/Freud_1931_Unbehagen_2te_k (cada capítulo, 3.000, aprox.).",
    211: "Gramsci, Cuadernos de la cárcel 11, § 12: no hay traducción libre. Italiano (Gramsci murió en 1937): quadernidelcarcere.wordpress.com. El § 12 entero: 8.000 palabras (aprox.).",
    212: "Weil, La Ilíada o el poema de la fuerza y Reflexiones sobre el buen uso de los estudios escolares: no hay traducción libre. Francés (Weil murió en 1943): archive.org/details/WeilSimoneLIliadeOuLePomeDeLaForce; las Reflexiones están en Attente de Dieu (archive.org/details/simone-weil-attente-de-dieu-1942.docx-raccourci, copia sin comprobar). 9.000 y 3.500 palabras (aprox.).",
    213: "Emerson, Confianza en uno mismo, y Thoreau, Desobediencia civil: no encontré copia libre. Hay unos Siete ensayos de Emerson (Barcelona, Henrich, 1904) que traen «Confianza en sí mismo»: no los localicé en línea y el traductor (¿Pedro Umbert?) está sin confirmar. Inglés libre: gutenberg.org/ebooks/16643 (Self-Reliance, 10.100 palabras) y gutenberg.org/ebooks/71 (9.400). En EXTRA queda otro discurso de Emerson entero.",
    216: "Radbruch, Arbitrariedad legal y derecho supralegal, entero: no hay traducción libre. Alemán (Radbruch murió en 1949): Süddeutsche Juristen-Zeitung 1 (1946), pp. 105-108; no localicé una copia abierta. 4.000 palabras (aprox.).",
    218: "Weber, La ciencia como vocación y La política como vocación, enteras: no hay traducción libre. Alemán libre: de.wikisource.org/wiki/Wissenschaft_als_Beruf (11.300 palabras) y de.wikisource.org/wiki/Politik_als_Beruf (19.400).",
    222: "Hugo de San Víctor, Didascalicon III, y Schopenhauer, Sobre la lectura y los libros: sin traducción libre localizada. Edmundo González-Blanco (murió en 1938) tradujo varios tomos de los Parerga para La España Moderna (1906-1907); sus índices están sin revisar porque Wikimedia Commons no dejó bajar los PDF. Latín: thelatinlibrary.com/hugo/hugo3.html (libro III, 4.500 palabras). Alemán: Parerga II, archive.org/details/11172922 (cap. 24, 3.500, aprox.).",
    223: "Schopenhauer, El arte de tener razón, entero: no hay traducción libre. Inglés libre (Saunders): gutenberg.org/ebooks/10731 (el tratado, menos de 13.000 palabras).",
    224: "Gentzen, Investigaciones sobre el razonamiento lógico, secciones I y II: no hay traducción libre. Alemán (Gentzen murió en 1945): Mathematische Zeitschrift 39 (1935), pp. 176-210, en gdz.sub.uni-goettingen.de (sin comprobar). 6.000 palabras más las fórmulas (aprox.).",
    225: "Carroll, Lógica simbólica, introducción y libros VII y VIII: no hay traducción libre. Inglés libre: gutenberg.org/ebooks/28696 (libro VII, 3.100 palabras; el VIII son casi todo ejercicios y soluciones).",
    226: "Ramsey, Verdad y probabilidad, entero: no hay traducción libre. Inglés (Ramsey murió en 1930): archive.org/details/in.ernet.dli.2015.46352. 15.000 palabras (aprox.).",
    227: "Galileo, Discursos, jornada primera, y Mach, «Sobre los experimentos mentales»: las traducciones que conozco son de los años cuarenta y no pude fechar la muerte de los traductores. Alemán libre: Mach, archive.org/details/erkenntnisundirr00machuoft (el capítulo, 5.000 palabras, aprox.). Italiano de Galileo: Opere VIII, en it.wikisource.org (sin comprobar).",
    229: "Husserl, Ideas I, §§ 27-32: la traducción de Gaos (murió en 1969) no es libre. Alemán (Husserl murió en 1938): archive.org/details/hobbes00unse. §§ 27-32: 4.500 palabras (aprox.).",
    230: "Masson-Oursel, La filosofía comparada, primera parte, caps. I, III y IV: no hay traducción libre. Francés (murió en 1956): archive.org/details/laphilosophiecom00mass. Los tres capítulos: 9.000 palabras (aprox.).",
    231: "Montaigne, Ensayos I 50 y III 2: la traducción libre existe (Román y Salamero, 1898; murió en 1935), pero la Biblioteca Virtual Cervantes pide pasar un control antibots y no la bajé; se puede abrir a mano en un navegador. I 50, 1.200 palabras; III 2, 6.500 (aprox.). Schopenhauer, Sobre la profesión de escritor y el estilo (Parerga II, cap. 23): sin traducción libre localizada; alemán, archive.org/details/11172922 (20.000 palabras, aprox.).",
    233: "Confucio, Analectas: no encontré traducción castellana libre (la de Bergua no lo es). Inglés libre de Legge: archive.org, The Chinese Classics I. Libros I, II y IV: 1.500 palabras (aprox.).",
    236: "Copérnico, carta a Pablo III y libro I, cap. 10: no hay traducción libre. Latín: ediciones antiguas de De revolutionibus en archive.org (p. ej. ita-bnc-mag-00001350-001, 1617). 1.700 y 1.800 palabras (aprox.).",
    237: "Humboldt, Sobre la diversidad de la estructura del lenguaje humano, §§ 8-13: no hay traducción libre. Alemán libre: archive.org/details/ueberdieverschi05humbgoog. 12.000 palabras (aprox.).",
    238: "Reid, Investigación sobre la mente humana, cap. VI, § 20, y Ensayos II, 14: no hay traducción libre. Inglés libre: archive.org/details/humanmind00reiduoft. El § 20: 3.500 palabras (aprox.).",
    239: "Aristóteles, Retórica II 2: no encontré traducción libre en línea. Inglés: classics.mit.edu/Aristotle/rhetoric.2.ii.html (II 2, 1.800 palabras). James: lo que está entero es el capítulo de los Principios (1890), donde rehízo el artículo de 1884, no el artículo mismo.",
    241: "Hanslick, De lo bello en la música, caps. 2 y 3: no localicé una traducción libre (hubo una española en el siglo XIX, sin copia en línea que yo encontrara). Alemán libre: gutenberg.org/ebooks/26949 (cap. 2, 7.700 palabras; cap. 3, 7.300).",
    243: "Condorcet, Discurso preliminar del Ensayo sobre la probabilidad de las decisiones: no hay traducción libre ni localicé el francés fuera de Gallica (sin comprobar); el discurso tiene 190 páginas. Tocqueville, La democracia en América II, parte IV, cap. 6: está la de Carlos Cerrillo Escobar (1911), archive.org/details/1911lademoenamerias, pero no pude averiguar cuándo murió; si fue en 1956 o antes, se puede usar. Francés libre: gutenberg.org/ebooks/30516 (2.300 palabras).",
    245: "Agustín, Sobre la mentira, y Kant, Sobre un supuesto derecho a mentir: no hay traducción libre. Inglés libre de Agustín: newadvent.org/fathers/1312.htm (19.700 palabras, entero). Alemán de Kant: zeno.org (Kant, «Über ein vermeintes Recht aus Menschenliebe zu lügen»); 2.000 palabras (aprox.).",
    246: "Kant, Pedagogía, introducción: la traducción de Luzuriaga (murió en 1959) no es libre todavía. Inglés libre de Churton: archive.org/details/kantoneducationu00kantuoft. La introducción: 7.000 palabras (aprox.).",
    248: "Pselo, Cronografía VI, y Ana Comnena, Alexíada V: no hay traducción libre. Inglés libre de la Alexíada (Dawes, murió en 1926): sourcebooks.fordham.edu/basis/annacomnena-alexiad05.asp (libro V entero, 10.600 palabras). De Pselo la edición griega de Sathas es libre, pero no localicé una copia abierta; la inglesa de Sewter es moderna.",
    249: "Roger Bacon, Opus maius I y VI 1, y Oresme, Libro del cielo y del mundo II 25: no hay traducción libre. Latín de Bacon (edición de Bridges): archive.org/details/b24875545_0002. Oresme: el francés medieval está editado por Menut (moderno); habría que partir del manuscrito. Bacon I y VI 1: 8.000 palabras (aprox.).",
    250: "Grocio, El derecho de la guerra y de la paz, Prolegómenos: la de Torrubiano Ripoll (1925), archive.org/details/BINT0051, no es libre todavía si, como creo, murió en 1963 (sin confirmar). La versión inglesa de gutenberg.org/ebooks/46564 es abreviada. La Boétie, Discurso de la servidumbre voluntaria: no encontré traducción libre; francés, fr.wikisource.org/wiki/Discours_de_la_servitude_volontaire (11.000 palabras, aprox.).",
    251: "Vico, Ciencia nueva, y Herder, Otra filosofía de la historia: no hay traducción libre (la de Carner, 1941, no lo es: murió en 1970). Italiano: archive.org/details/lascienzanuovagi00vico. Alemán: archive.org/details/11260312bsb (1774). Herder, primera sección: 15.000 palabras (aprox.).",
    252: "Windelband, Historia y ciencia natural: no hay traducción libre; el discurso está en las ediciones tardías de Präludien: archive.org/details/prludienaufstzeu01wind (revisar en qué tomo); 7.000 palabras (aprox.). Cassirer, Antropología filosófica, cap. 2: autor y traductor murieron antes de 1956 (1945 y Eugenio Ímaz, 1951), pero la única copia que vi lleva aviso de derechos de Yale y del Fondo de Cultura Económica (1967) y no la tomé.",
    253: "Stein, Sobre el problema de la empatía, cap. II: no hay traducción libre. Alemán (Stein murió en 1942): archive.org/details/zum-problem-der-einfuhlung. El capítulo: 13.000 palabras (aprox.).",
    256: "Lutero, El Magníficat, y Corán 19: no encontré traducción castellana libre. Lutero en inglés (edición de 1930; falta confirmar al traductor): archive.org/details/worksofmartinlut03luth; 20.000 palabras (aprox.). Corán en inglés libre de Rodwell: gutenberg.org/ebooks/2800 (sura 19, 2.500 palabras con notas, aprox.).",
    257: "Basilio, Sobre el Espíritu Santo IX y XXVII, y Cirilo, Catequesis mistagógica V: no hay traducción libre. Inglés libre: newadvent.org/fathers/3203.htm (caps. IX, 800 palabras, y XXVII, 2.000; el libro, 37.000) y newadvent.org/fathers/310123.htm (2.800, entera).",
    258: "Cicerón, Cuestiones académicas: la de Menéndez Pelayo (murió en 1912) sería libre, pero no confirmé en qué tomo de sus Obras completas está; en Wikimedia Commons hay un escaneo de los 17 tomos (bdh0000167926) que no se dejó bajar. Latín: thelatinlibrary.com/cicero/acad.shtml (libro I, 5.000 palabras).",
    259: "Descartes, Reglas V, VII y X, y Bacon, «De los estudios»: no localicé una traducción libre en línea. Latín de Descartes: archive.org/details/regulaeaddirecti00desc; las tres reglas: 2.500 palabras (aprox.). Inglés de Bacon: gutenberg.org/ebooks/575 (500 palabras, entero).",
}
