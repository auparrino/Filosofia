# -*- coding: utf-8 -*-
"""Los pensadores del primer ciclo, semanas 66 a 116."""
from ej import pensador

EU, US, AL, AF, DI = "Europa", "Estados Unidos y Canadá", "América Latina y el Caribe", "África", "Diáspora africana"

# ---- Los que aparecen en más de una semana: una sola ficha
KANT = pensador("Immanuel Kant", 1724, 1804, "Königsberg", EU, "La razón pone las formas con que conocemos y se da a sí misma la ley moral; en lo bello descubre un placer sin concepto que igual reclama el acuerdo de todos.")
HEGEL = pensador("G. W. F. Hegel", 1770, 1831, "Alemania", EU, "La verdad es el recorrido entero: cada posición, llevada hasta el final, muestra su límite y pasa a otra que la conserva superada.")
MARX = pensador("Karl Marx", 1818, 1883, "Alemania e Inglaterra", EU, "El modo en que una sociedad produce condiciona lo que piensa; en el capitalismo, el que trabaja produce una riqueza que se le vuelve ajena.")
MILL = pensador("John Stuart Mill", 1806, 1873, "Inglaterra", EU, "Solo se puede coaccionar a alguien para evitar que dañe a otros; la felicidad cuenta, pero hay placeres mejores que otros.")
NIETZSCHE = pensador("Friedrich Nietzsche", 1844, 1900, "Alemania", EU, "Preguntó de dónde vienen nuestros valores y para qué sirven, y qué hacer cuando el Dios que los sostenía ya no convence.")
RUSSELL = pensador("Bertrand Russell", 1872, 1970, "Inglaterra", EU, "Encontró la paradoja de los conjuntos que no se contienen a sí mismos y mostró que la gramática de una oración puede esconder su forma lógica.")
MOORE = pensador("G. E. Moore", 1873, 1958, "Inglaterra", EU, "Estar seguro de que esta es mi mano vale más que cualquier premisa del escéptico; y «bueno» no se puede definir por nada natural.")
WITTGENSTEIN = pensador("Ludwig Wittgenstein", 1889, 1951, "Austria e Inglaterra", EU, "Primero pensó que el lenguaje es una figura de los hechos; después, que las palabras significan por lo que hacemos con ellas en cada juego.")
AYER = pensador("A. J. Ayer", 1910, 1989, "Inglaterra", EU, "Llevó al inglés el principio de verificación y sacó la consecuencia moral: «robar está mal» no describe nada, expresa un rechazo.")
SOSA = pensador("Ernest Sosa", 1940, None, "Cuba y Estados Unidos", US, "Saber es acertar gracias a la propia habilidad, como el arquero que da en el blanco por destreza y no por un golpe de viento.")
PUTNAM = pensador("Hilary Putnam", 1926, 2016, "Estados Unidos", US, "Un dolor podría darse en un pulpo o en un marciano, porque importa su función y no su materia; y un cerebro en una cubeta no podría pensar con verdad que lo es.")
NOZICK = pensador("Robert Nozick", 1938, 2002, "Estados Unidos", US, "Si cada paso de una mano a otra fue libre, el resultado es justo por desigual que sea; el Estado no debe hacer más que proteger esos derechos.")
REID = pensador("Thomas Reid", 1710, 1796, "Escocia", EU, "Nacemos dispuestos a creer lo que otros nos dicen, y es razonable; y si ser el mismo fuera recordar, el viejo general sería y no sería el chico que fue.")
NAGEL = pensador("Thomas Nagel", 1937, None, "Estados Unidos", US, "Hay algo que se siente ser un murciélago y ninguna descripción objetiva lo atrapa; la vida es absurda porque la tomamos en serio y podemos mirarla desde afuera.")
WILLIAMS = pensador("Bernard Williams", 1929, 2003, "Inglaterra", EU, "Si una teoría moral me pide abandonar los proyectos que me hacen ser quien soy, el problema es de la teoría.")
MACKIE = pensador("J. L. Mackie", 1917, 1981, "Australia e Inglaterra", EU, "Un Dios bueno y todopoderoso no se deja juntar sin más con el mal que hay; y los valores objetivos que nuestros juicios suponen no existen.")
THOMSON = pensador("Judith Jarvis Thomson", 1929, 2020, "Estados Unidos", US, "Inventó al violinista enchufado a tu cuerpo y a quien, desde un puente, podría empujar a un hombre: casos que obligan a decir qué derechos tiene cada uno.")
SCHLEIERMACHER = pensador("Friedrich Schleiermacher", 1768, 1834, "Alemania", EU, "Convirtió las reglas para leer la Biblia y los clásicos en una teoría de cómo se comprende cualquier cosa que otro dice.")
HEIDEGGER = pensador("Martin Heidegger", 1889, 1976, "Alemania", EU, "Vivimos ocupados con las cosas antes de mirarlas, y saber que vamos a morir puede devolvernos la vida como propia; fue nazi, y eso también hay que leerlo.")
JONAS = pensador("Hans Jonas", 1903, 1993, "Alemania y Estados Unidos", EU, "La técnica nos dio poder sobre los que todavía no nacieron: por primera vez, el futuro de la vida en la Tierra es un deber.")
SINGER = pensador("Peter Singer", 1946, None, "Australia y Estados Unidos", US, "El sufrimiento cuenta igual si es de un vecino, de alguien a diez mil kilómetros o de un animal.")

PENSADORES = {
    66: [
        KANT,
        pensador("Friedrich Schiller", 1759, 1805, "Alemania", EU, "Ni puro instinto ni pura ley: el ser humano está entero cuando juega, y la belleza lo educa para ser libre."),
    ],
    67: [
        pensador("Friedrich Heinrich Jacobi", 1743, 1819, "Alemania", EU, "Vio la grieta de Kant: sin la cosa en sí no se entra en su sistema, y con ella no se puede quedar adentro."),
        pensador("Johann Gottlieb Fichte", 1762, 1814, "Alemania", EU, "Todo empieza con un acto: el yo se pone a sí mismo, y el mundo es la resistencia contra la que ejerce su libertad."),
        pensador("Friedrich Hölderlin", 1770, 1843, "Alemania", EU, "Al decir «yo soy yo» ya nos partimos en dos: la unidad que buscamos es anterior a la conciencia, y a ella se acerca la poesía."),
        pensador("Friedrich Schlegel", 1772, 1829, "Alemania", EU, "Hizo del fragmento y de la ironía una forma de pensar: decir algo en serio sabiendo que siempre queda corto."),
        pensador("Novalis", 1772, 1801, "Alemania", EU, "Romantizar el mundo: darle a lo común un aire de misterio y a lo conocido, la dignidad de lo desconocido."),
        pensador("F. W. J. Schelling", 1775, 1854, "Alemania", EU, "La naturaleza es espíritu que todavía no se sabe espíritu, y en la obra de arte los dos se ven juntos."),
    ],
    68: [HEGEL],
    69: [HEGEL],
    70: [
        pensador("Arthur Schopenhauer", 1788, 1860, "Alemania", EU, "Debajo de lo que vemos hay una voluntad ciega que nunca se sacia; el arte la calla un rato y la compasión la reconoce en el otro."),
    ],
    71: [
        pensador("Søren Kierkegaard", 1813, 1855, "Dinamarca", EU, "Ningún sistema elige por vos: existir es decidir sin garantías, y la angustia es el vértigo de poder hacerlo."),
    ],
    72: [
        pensador("Ludwig Feuerbach", 1804, 1872, "Alemania", EU, "Lo que adoramos en Dios es lo mejor de la humanidad, puesto afuera y mirado como si fuera de otro."),
        MARX,
    ],
    73: [
        MARX,
        pensador("Friedrich Engels", 1820, 1895, "Alemania e Inglaterra", EU, "Conoció la fábrica por dentro, sostuvo a Marx y armó los tomos II y III de *El capital*; pidió no reducir toda la historia a la economía."),
        pensador("Rosa Luxemburgo", 1871, 1919, "Polonia y Alemania", EU, "Las reformas no reemplazan la revolución, y la revolución se pudre si calla a los que piensan distinto."),
    ],
    74: [
        pensador("Jeremy Bentham", 1748, 1832, "Inglaterra", EU, "Una ley se juzga por el placer y el dolor que causa a todos los afectados, animales incluidos, y cada uno cuenta por uno."),
        pensador("Harriet Taylor Mill", 1807, 1858, "Inglaterra", EU, "Pidió para las mujeres el voto, la educación y cualquier trabajo; Mill contó que muchas de las ideas que él firmaba eran también de ella."),
        MILL,
    ],
    75: [
        pensador("Auguste Comte", 1798, 1857, "Francia", EU, "La humanidad deja de preguntar por qué y aprende a preguntar cómo: del dios a la abstracción y de la abstracción a la ley científica."),
        MILL,
        pensador("Charles Darwin", 1809, 1882, "Inglaterra", EU, "Con variación, herencia, tiempo y muerte alcanza para que aparezca un ojo: hay adaptación sin nadie que la haya diseñado."),
        pensador("Herbert Spencer", 1820, 1903, "Inglaterra", EU, "Extendió la evolución al cosmos y a la sociedad, y acuñó «la supervivencia del más apto», que otros usaron para justificar la miseria."),
        pensador("Juan Bautista Alberdi", 1810, 1884, "Argentina", AL, "La filosofía de América tiene que salir de los problemas de América: por eso la quiso política y social."),
        pensador("Domingo Faustino Sarmiento", 1811, 1888, "Argentina", AL, "Leyó el país como una guerra entre la ciudad y el campo, civilización y barbarie, y esa fórmula todavía divide a los argentinos."),
        pensador("José Ingenieros", 1877, 1925, "Argentina", AL, "Quiso una filosofía hecha desde la psicología y la biología, y terminó escribiéndoles a los jóvenes de la Reforma sobre ideales y mediocridad."),
    ],
    76: [NIETZSCHE],
    77: [NIETZSCHE],
    79: [
        pensador("Gottlob Frege", 1848, 1925, "Alemania", EU, "Rehízo la lógica con funciones y cuantificadores, y separó lo que una expresión nombra del modo en que lo presenta."),
    ],
    80: [RUSSELL, MOORE],
    81: [
        WITTGENSTEIN,
        pensador("Moritz Schlick", 1882, 1936, "Alemania y Austria", EU, "Reunió al Círculo de Viena los jueves: el significado de una proposición es el modo de verificarla. Lo mató un exalumno en la escalera de la universidad."),
        pensador("Otto Neurath", 1882, 1945, "Austria", EU, "Somos marineros que tienen que arreglar el barco en alta mar: el conocimiento se corrige por partes, sin dique seco."),
        pensador("Rudolf Carnap", 1891, 1970, "Alemania y Estados Unidos", EU, "Pasó la metafísica por el análisis lógico y encontró frases con buena gramática que no dicen nada verdadero ni falso."),
        AYER,
    ],
    82: [
        pensador("Charles Sanders Peirce", 1839, 1914, "Estados Unidos", US, "Para saber qué quiere decir una idea, pensá qué efectos tendría; y la verdad es adonde llegaría una comunidad que nunca deja de investigar."),
        pensador("William James", 1842, 1910, "Estados Unidos", US, "Si que algo sea cierto o no lo sea no cambia nada en la experiencia, la discusión es ociosa; cuando la prueba no decide, creer puede ser legítimo."),
        pensador("John Dewey", 1859, 1952, "Estados Unidos", US, "Pensamos cuando algo se traba, y la democracia es ese mismo modo de resolver problemas juntos; se aprende practicándola, desde la escuela."),
    ],
    83: [
        pensador("Franz Brentano", 1838, 1917, "Alemania y Austria", EU, "Recuperó de la escolástica la idea que distingue a la mente: pensar, desear o temer es siempre pensar, desear o temer algo."),
        pensador("Edmund Husserl", 1859, 1938, "Moravia y Alemania", EU, "Suspendé por un momento la creencia en el mundo y describí cómo se te aparece: ahí empieza la filosofía."),
        pensador("Edith Stein", 1891, 1942, "Alemania", EU, "La empatía me da la alegría del otro como suya, sin que sea mía. Judía, fenomenóloga y carmelita, la asesinaron en Auschwitz."),
    ],
    84: [HEIDEGGER],
    85: [
        pensador("Henri Bergson", 1859, 1941, "Francia", EU, "El tiempo que vivimos dura como una melodía; el del reloj es ese tiempo convertido en puntos sobre una línea."),
        pensador("Max Scheler", 1874, 1928, "Alemania", EU, "El animal vive atado a su medio; el ser humano puede decirle que no a su impulso y por eso tiene mundo."),
        pensador("Helmuth Plessner", 1892, 1985, "Alemania", EU, "Somos un cuerpo y a la vez nos miramos desde afuera de él: por eso podemos reír, llorar y actuar un papel."),
        pensador("Arnold Gehlen", 1904, 1976, "Alemania", EU, "Nacemos mal equipados, sin garras ni instintos seguros, y las instituciones nos alivian de decidir todo a cada rato. Se afilió al partido nazi en 1933."),
        pensador("José Ortega y Gasset", 1883, 1955, "España", EU, "Yo soy yo y mi circunstancia; la frase sigue, y pide salvar esa circunstancia para salvarse uno."),
    ],
    86: [
        pensador("Jean-Paul Sartre", 1905, 1980, "Francia", EU, "No hay naturaleza humana que nos excuse: somos lo que hacemos, y decir «no tuve opción» casi siempre es mala fe."),
        pensador("Albert Camus", 1913, 1960, "Argelia y Francia", EU, "El mundo no contesta cuando le pedimos sentido; se puede vivir sin mentirse sobre eso, y rebelarse sin volverse verdugo."),
        pensador("Maurice Merleau-Ponty", 1908, 1961, "Francia", EU, "El cuerpo sabe antes que yo: el ciego siente en la punta del bastón, no en la mano que lo sostiene."),
    ],
    87: [
        pensador("Simone de Beauvoir", 1908, 1986, "Francia", EU, "La humanidad se contó como masculina y puso a la mujer en el lugar de lo Otro; ese lugar se aprende, y se puede dejar."),
    ],
    88: [
        WITTGENSTEIN,
        pensador("J. L. Austin", 1911, 1960, "Inglaterra", EU, "Decir «prometo» o «los declaro casados» no describe nada: hace algo, y puede salir mal de muchas maneras."),
        pensador("Paul Grice", 1913, 1988, "Inglaterra y Estados Unidos", EU, "Entendemos mucho más de lo que se dice porque suponemos que el otro coopera; de ahí salen la ironía y la indirecta."),
    ],
    89: [
        pensador("Max Horkheimer", 1895, 1973, "Alemania", EU, "Una razón que solo calcula medios puede servir a cualquier fin, también al peor; la teoría tiene que preguntarse a quién sirve."),
        pensador("Theodor W. Adorno", 1903, 1969, "Alemania", EU, "La industria cultural vende como elección propia lo que ya eligió por vos; desconfió de toda reconciliación que tape el sufrimiento."),
        pensador("Walter Benjamin", 1892, 1940, "Alemania", EU, "La historia la cuentan los vencedores: hay que cepillarla a contrapelo. Se mató en la frontera de España cuando escapaba de los nazis."),
        pensador("Herbert Marcuse", 1898, 1979, "Alemania y Estados Unidos", EU, "Una sociedad cómoda puede dominar mejor que una dura, porque fabrica las necesidades que después satisface."),
        pensador("Jürgen Habermas", 1929, 2026, "Alemania", EU, "Hablar en serio con otro ya es comprometerse a dar razones: en esa práctica corriente está la base de la democracia."),
    ],
    90: [
        SCHLEIERMACHER,
        pensador("Wilhelm Dilthey", 1833, 1911, "Alemania", EU, "La caída de una piedra se explica por leyes; una carta de amor o una revolución se comprenden desde la vida que expresan."),
        pensador("Hans-Georg Gadamer", 1900, 2002, "Alemania", EU, "Nadie lee desde ningún lado: comprender es poner en juego los propios prejuicios y dejar que el texto los corrija."),
        pensador("Paul Ricoeur", 1913, 2005, "Francia", EU, "Hay que escuchar los textos y también sospechar de ellos; y somos, en buena parte, la historia que podemos contar de nosotros."),
    ],
    92: [
        pensador("Karl Popper", 1902, 1994, "Austria e Inglaterra", EU, "Lo que hace científica a una teoría es que se juega: dice qué hecho la derribaría. Con los gobiernos, lo que importa es poder echarlos sin sangre."),
    ],
    93: [
        pensador("Thomas S. Kuhn", 1922, 1996, "Estados Unidos", US, "La ciencia pasa largas temporadas resolviendo enigmas dentro de un paradigma, hasta que uno no se deja resolver y cambia hasta lo que se ve."),
        pensador("Imre Lakatos", 1922, 1974, "Hungría e Inglaterra", EU, "No se juzga una teoría suelta, sino un programa entero, y por si todavía predice cosas nuevas o solo se defiende."),
        pensador("Paul Feyerabend", 1924, 1994, "Austria y Estados Unidos", EU, "Buscó una regla del método que ningún gran científico hubiera roto con provecho, y no la encontró."),
        pensador("Helen Longino", 1944, None, "Estados Unidos", US, "La objetividad no está en la cabeza de cada científico, sino en una comunidad donde se puede criticar desde lugares distintos."),
    ],
    94: [
        pensador("W. V. O. Quine", 1908, 2000, "Estados Unidos", US, "Nuestras creencias enfrentan la experiencia juntas, como una red: cualquiera puede revisarse, incluso las de la lógica."),
        pensador("Saul Kripke", 1940, 2022, "Estados Unidos", US, "Un nombre apunta a la misma persona en todos los mundos posibles, aunque todo lo que creemos de ella sea falso."),
    ],
    95: [
        pensador("Edmund Gettier", 1927, 2021, "Estados Unidos", US, "En tres páginas mostró que se puede creer algo verdadero, con buenas razones, y acertar de casualidad: eso no es saber."),
        pensador("Alvin Goldman", 1938, 2024, "Estados Unidos", US, "Una creencia está justificada si la produjo un proceso confiable, aunque quien la tiene no sepa explicar por qué."),
        SOSA,
        pensador("Laurence BonJour", 1943, None, "Estados Unidos", US, "Contra el confiabilismo imaginó a un vidente que acierta siempre y no tiene ninguna razón para creerse: ¿de verdad sabe?"),
    ],
    96: [
        PUTNAM, MOORE, REID, NOZICK, SOSA,
        pensador("Miranda Fricker", 1966, None, "Inglaterra", EU, "A alguien se le hace una injusticia como persona que sabe cuando no le creen por prejuicio, o cuando faltan palabras para lo que le pasa."),
    ],
    97: [
        pensador("Gilbert Ryle", 1900, 1976, "Inglaterra", EU, "Buscar la mente además de lo que alguien hace y puede hacer es como recorrer todas las facultades y preguntar dónde está la universidad."),
        pensador("U. T. Place", 1924, 2000, "Inglaterra y Australia", EU, "Propuso en 1956 que la conciencia es un proceso del cerebro, como el rayo es una descarga eléctrica: una hipótesis científica."),
        pensador("J. J. C. Smart", 1920, 2012, "Inglaterra y Australia", EU, "Las sensaciones son procesos cerebrales y nada más: agregar algo aparte complica el mundo sin explicar mejor nada."),
        PUTNAM,
        pensador("Alan Turing", 1912, 1954, "Inglaterra", EU, "Cambió «¿pueden pensar las máquinas?» por una prueba: conversar sin verla y tratar de darse cuenta."),
    ],
    98: [
        NAGEL,
        pensador("Frank Jackson", 1943, None, "Australia", EU, "Mary sabe toda la física del color y nunca vio el rojo; si al verlo aprende algo, la física no lo dice todo. Después él mismo cambió de idea."),
        pensador("John Searle", 1932, 2025, "Estados Unidos", US, "Encerrado en una pieza con un manual, podría contestar en chino sin entender una palabra: mover símbolos no es comprender."),
        pensador("David Chalmers", 1966, None, "Australia y Estados Unidos", US, "Explicar qué hace el cerebro es lo fácil; lo difícil es por qué todo eso, además, se siente."),
        pensador("Andy Clark", 1957, None, "Reino Unido", EU, "Si el cuaderno de Otto cumple el papel de su memoria, la mente no termina en el cráneo."),
    ],
    99: [
        REID,
        WILLIAMS,
        pensador("Sydney Shoemaker", 1931, 2022, "Estados Unidos", US, "Imaginó un cerebro trasplantado a otro cuerpo para mostrar que seguimos a la mente, y reparó el criterio de la memoria de Locke."),
        pensador("Derek Parfit", 1942, 2017, "Inglaterra", EU, "Si me copian en Marte o me parten en dos, la pregunta «¿soy yo?» puede no tener respuesta, y descubrirlo lo hizo sentir menos solo."),
        pensador("Eric Olson", 1963, None, "Estados Unidos e Inglaterra", US, "Somos animales: fuimos un feto sin recuerdos y podríamos seguir vivos sin ninguna vida mental."),
    ],
    100: [
        pensador("Pierre-Simon Laplace", 1749, 1827, "Francia", EU, "Una inteligencia que conociera todas las fuerzas y posiciones de hoy vería el futuro igual que el pasado."),
        pensador("J. M. E. McTaggart", 1866, 1925, "Inglaterra", EU, "Todo suceso tiene que ser futuro, presente y pasado, y eso se contradice: concluyó que el tiempo no existe."),
        pensador("P. F. Strawson", 1919, 2006, "Inglaterra", EU, "Tratar a alguien como responsable es resentirse, agradecer, indignarse; ningún teorema sobre el determinismo nos haría dejar de hacerlo."),
        pensador("Harry Frankfurt", 1929, 2023, "Estados Unidos", US, "Se puede ser responsable sin haber podido hacer otra cosa; libre es quien quiere tener los deseos que lo mueven."),
        pensador("Peter van Inwagen", 1942, None, "Estados Unidos", US, "Si no dependen de mí ni el pasado ni las leyes de la naturaleza, y mis actos salen de ellos, tampoco dependen de mí mis actos."),
        pensador("David Lewis", 1941, 2001, "Estados Unidos", US, "Los otros mundos posibles son tan reales como este; «actual» es una palabra como «acá»."),
    ],
    101: [
        MACKIE,
        pensador("Alvin Plantinga", 1932, 2026, "Estados Unidos", US, "Quizás ni Dios pueda crear seres libres que siempre elijan el bien; y creer en Él puede ser tan básico como creer que hay otras mentes."),
        pensador("William Rowe", 1931, 2015, "Estados Unidos", US, "Un cervatillo agoniza días en un bosque quemado y nadie se entera: ese dolor, que no parece servir para nada, hace improbable a Dios."),
        pensador("William Lane Craig", 1949, None, "Estados Unidos", US, "Retomó un argumento de la teología islámica: si el universo empezó, algo tuvo que hacerlo empezar."),
        pensador("Nicholas Wolterstorff", 1932, None, "Estados Unidos", US, "Con Plantinga y Alston defendió que el creyente no le debe pruebas a nadie antes de tener derecho a creer."),
        WITTGENSTEIN,
    ],
    102: [
        pensador("David Hilbert", 1862, 1943, "Alemania", EU, "Quiso probar, con medios que nadie discutiera, que la matemática nunca se va a contradecir; Gödel mostró que así no se podía."),
        pensador("L. E. J. Brouwer", 1881, 1966, "Países Bajos", EU, "Un número existe si puedo construirlo: con lo infinito no alcanza decir «o es así o no lo es»."),
        RUSSELL,
        pensador("Alfred Tarski", 1901, 1983, "Polonia y Estados Unidos", EU, "Para hablar de la verdad de un lenguaje sin caer en el mentiroso hay que subirse a otro lenguaje."),
        pensador("Kurt Gödel", 1906, 1978, "Austria y Estados Unidos", EU, "En toda teoría consistente que incluya la aritmética, y cuyos axiomas se puedan listar, hay enunciados que no puede probar ni refutar."),
        pensador("Newton da Costa", 1929, 2024, "Brasil", AL, "Construyó lógicas en las que una contradicción no hace estallar todo: se puede razonar con información que choca."),
    ],
    103: [
        pensador("David Hume", 1711, 1776, "Escocia", EU, "Lo que llamamos causa es la costumbre de ver una cosa después de otra; y también el gusto, siendo sentimiento, tiene buenos y malos jueces."),
        pensador("R. G. Collingwood", 1889, 1943, "Inglaterra", EU, "El artista no sabe qué siente hasta que lo expresa: hacer la obra es averiguarlo, y en eso se distingue del artesano."),
        pensador("Clive Bell", 1881, 1964, "Inglaterra", EU, "Lo que hace arte a un cuadro son sus líneas y colores, la «forma significante», y no lo que cuenta."),
        pensador("Morris Weitz", 1916, 1981, "Estados Unidos", US, "Dejen de buscar la definición de arte: es un concepto abierto, y cada obra nueva puede obligar a estirarlo."),
        pensador("Arthur Danto", 1924, 2013, "Estados Unidos", US, "Dos cajas iguales, una en el supermercado y otra en la galería: la diferencia no se ve, está en la teoría que la rodea."),
        pensador("George Dickie", 1926, 2020, "Estados Unidos", US, "Algo es arte porque alguien, en nombre de una institución, lo propone para que lo apreciemos."),
        pensador("Nelson Goodman", 1906, 1998, "Estados Unidos", US, "Cambió la pregunta: una piedra puede ser arte en el museo y no en la ruta, así que hay que preguntar cuándo."),
    ],
    105: [
        MOORE, AYER,
        pensador("Charles L. Stevenson", 1908, 1979, "Estados Unidos", US, "Decir «esto está bien» es decir que lo apruebo e invitarte a que también lo apruebes: por eso discutimos aunque estemos de acuerdo en los hechos."),
        pensador("R. M. Hare", 1919, 2002, "Inglaterra", EU, "Si digo que debés hacerlo, me comprometo a que valga para cualquiera en tu lugar, también para mí."),
        MACKIE,
        pensador("T. M. Scanlon", 1940, None, "Estados Unidos", US, "Está mal lo que no podría justificarles a los demás con principios que ellos no tengan razones para rechazar."),
        pensador("Christine Korsgaard", 1952, None, "Estados Unidos", US, "Al actuar me doy una identidad, y de ella salen mis obligaciones: la moral se construye desde quien tiene que decidir."),
    ],
    106: [
        pensador("Philippa Foot", 1920, 2010, "Inglaterra", EU, "Inventó el tranvía sin frenos para pensar una diferencia que usamos a diario: no dañar pesa más que ayudar."),
        THOMSON,
        WILLIAMS,
        pensador("G. E. M. Anscombe", 1919, 2001, "Inglaterra", EU, "Hablar de «deber moral» sin un Dios que mande es guardar una cáscara; mejor volver a preguntar qué es ser justo o valiente."),
        pensador("Alasdair MacIntyre", 1929, 2025, "Escocia y Estados Unidos", EU, "Discutimos de moral con pedazos de tradiciones rotas; las virtudes solo se entienden dentro de prácticas y de una vida contada entera."),
        pensador("Carol Gilligan", 1936, None, "Estados Unidos", US, "Escuchó a chicas que la psicología daba por inmaduras y oyó otra moral: la que pregunta quién va a quedar solo."),
        pensador("Nel Noddings", 1929, 2022, "Estados Unidos", US, "Antes que el principio está la relación: ser cuidado y querer cuidar, prestándole atención a esta persona y no a una regla."),
        pensador("Jonathan Dancy", 1946, None, "Inglaterra", EU, "Una misma razón puede pesar a favor en un caso y en contra en otro: hay que mirar cada situación."),
    ],
    107: [
        pensador("John Rawls", 1921, 2002, "Estados Unidos", US, "Elegí las reglas de la sociedad sin saber qué lugar te va a tocar: así se ve cuáles son justas."),
        NOZICK,
        pensador("Michael Sandel", 1953, None, "Estados Unidos", US, "Nadie elige sus fines desde la nada: la familia, el país o la fe nos hacen antes de que elijamos."),
        pensador("Charles Taylor", 1931, None, "Canadá", US, "Me entiendo con un lenguaje y unos valores que recibí de otros; por eso ser reconocido es una necesidad humana."),
        pensador("Michael Walzer", 1935, None, "Estados Unidos", US, "Cada bien tiene su propio criterio: la injusticia empieza cuando el dinero compra también los votos, la salud y los honores."),
        pensador("Amartya Sen", 1933, None, "India, Inglaterra y Estados Unidos", "India", "Con la misma bicicleta no todos pueden andar: importa lo que cada uno puede de verdad hacer y ser."),
        pensador("Martha Nussbaum", 1947, None, "Estados Unidos", US, "Se animó a hacer la lista: diez capacidades sin las que una vida no es digna, desde la salud hasta el juego."),
    ],
    108: [
        pensador("Hannah Arendt", 1906, 1975, "Alemania y Estados Unidos", EU, "El mal enorme puede hacerlo alguien que no piensa; la política, en cambio, es empezar algo nuevo con otros."),
    ],
    109: [
        pensador("Ferdinand de Saussure", 1857, 1913, "Suiza", EU, "Un signo vale por lo que lo distingue de los otros: en la lengua no hay más que diferencias."),
        pensador("Claude Lévi-Strauss", 1908, 2009, "Francia", EU, "Estudió mitos y parentescos como si fueran idiomas, y encontró en los pueblos llamados salvajes un pensamiento tan riguroso como el nuestro."),
        pensador("Michel Foucault", 1926, 1984, "Francia", EU, "El poder no solo prohíbe: examina, clasifica y produce personas que se vigilan solas."),
        pensador("Jacques Derrida", 1930, 2004, "Argelia y Francia", EU, "En cada par de opuestos hay uno que manda; leer despacio muestra que necesita del que deja afuera."),
        pensador("Gilles Deleuze", 1925, 1995, "Francia", EU, "Pensó la diferencia sin medirla contra un modelo, y vio venir un control sin muros, hecho de claves y deudas."),
        pensador("Jean-François Lyotard", 1924, 1998, "Francia", EU, "Llamó posmoderna a la época que ya no cree en los grandes relatos: el progreso, la emancipación, el saber total."),
    ],
    110: [
        pensador("Virginia Woolf", 1882, 1941, "Inglaterra", EU, "Para escribir hacen falta plata y un cuarto con llave: con una hermana inventada de Shakespeare contó por qué no hubo una."),
        pensador("Gayle Rubin", 1949, None, "Estados Unidos", US, "Le puso nombre al sistema que toma el sexo biológico y fabrica con él varones, mujeres y obligaciones."),
        pensador("Judith Butler", 1956, None, "Estados Unidos", US, "El género se hace al repetirlo, y como toda repetición puede salir distinta, también se puede deshacer."),
        pensador("Nancy Fraser", 1947, None, "Estados Unidos", US, "La plata y el respeto son dos justicias distintas y hacen falta las dos para que todos participen como pares."),
        pensador("bell hooks", 1952, 2021, "Estados Unidos", DI, "Desde el margen se ve lo que el centro no ve: un feminismo que solo piensa en las mujeres blancas con carrera no libera a todas."),
        pensador("Kimberlé Crenshaw", 1959, None, "Estados Unidos", DI, "La mujer negra puede quedar afuera de la ley contra el racismo y de la ley contra el sexismo: está justo en el cruce."),
        pensador("Donna Haraway", 1944, None, "Estados Unidos", US, "Toda mirada sale de un cuerpo y de un lugar; la que dice verlo todo desde ninguna parte hace un truco."),
        pensador("María Lugones", 1944, 2020, "Argentina y Estados Unidos", AL, "La conquista trajo también su manera de ser varón y mujer, y se la impuso a pueblos que vivían de otras."),
    ],
    111: [
        pensador("José Martí", 1853, 1895, "Cuba", AL, "Gobernar bien un país es conocerlo: la universidad europea tiene que ceder ante la universidad americana."),
        pensador("José Enrique Rodó", 1871, 1917, "Uruguay", AL, "Les pidió a los jóvenes de América no imitar a los Estados Unidos y cuidar lo que vale aunque no sea útil."),
        pensador("José Vasconcelos", 1882, 1959, "México", AL, "Soñó una raza hecha de todas las mezclas; en ese elogio del mestizaje, lo indígena y lo negro tenían que desaparecer."),
        pensador("José Carlos Mariátegui", 1894, 1930, "Perú", AL, "El problema del indio no es de educación ni de moral, es de quién tiene la tierra; el socialismo de América no puede ser copia."),
        pensador("Augusto Salazar Bondy", 1925, 1974, "Perú", AL, "Una cultura dominada produce una filosofía prestada: para pensar con voz propia hay que dejar de depender."),
        pensador("Leopoldo Zea", 1912, 2004, "México", AL, "No hay que pedir permiso para filosofar: pensando a fondo los problemas de acá se hace filosofía, sin más."),
        pensador("Paulo Freire", 1921, 1997, "Brasil", AL, "Enseñar no es depositar datos en una cabeza vacía: se aprende leyendo el mundo con otros para cambiarlo."),
        pensador("Aníbal Quijano", 1928, 2018, "Perú", AL, "Las colonias terminaron, pero la idea de raza que las ordenaba sigue repartiendo el trabajo, el saber y el poder (otras fuentes dan 1930 como año de nacimiento)."),
    ],
    112: [
        pensador("Alejandro Korn", 1860, 1936, "Argentina", AL, "Médico y decano en los años de la Reforma, separó la ciencia, que mide, de la libertad, que se conquista y crea valores."),
        pensador("Carlos Astrada", 1894, 1970, "Argentina", AL, "Volvió de estudiar con Heidegger y leyó el *Martín Fierro* como la tarea pendiente de un pueblo."),
        pensador("Rodolfo Kusch", 1922, 1979, "Argentina", AL, "Encontró en el altiplano y en el mercado otro modo de vivir: el «estar», que aguanta y arraiga, frente al «ser alguien» de la ciudad."),
        pensador("Arturo Andrés Roig", 1922, 2012, "Argentina", AL, "Para filosofar, un sujeto tiene que empezar por tenerse a sí mismo como valioso, y a su propia palabra también."),
        pensador("Enrique Dussel", 1934, 2023, "Argentina y México", AL, "Antes del «yo pienso» estuvo el «yo conquisto»: hay que pensar desde el que quedó afuera."),
        pensador("Mario Bunge", 1919, 2020, "Argentina y Canadá", AL, "Físico y filósofo, exigió claridad y pruebas: una filosofía que ignora la ciencia no tiene derecho a hablar del mundo."),
    ],
    113: [
        pensador("John Mbiti", 1931, 2019, "Kenia", AF, "Resumió en una frase lo que oyó en muchos pueblos africanos: «soy porque somos, y porque somos, soy»."),
        pensador("Ifeanyi Menkiti", 1940, 2019, "Nigeria y Estados Unidos", AF, "Persona no se nace: se llega a serlo a medida que uno cumple con su comunidad, y se puede fracasar."),
        pensador("Kwame Gyekye", 1939, 2019, "Ghana", AF, "La comunidad nos forma, pero no nos agota: cada uno tiene una dignidad y unos derechos que ella no le dio."),
        pensador("Kwasi Wiredu", 1931, 2022, "Ghana", AF, "Descolonizar los conceptos: probar en la propia lengua si un problema es de todos o heredado."),
        pensador("Paulin Hountondji", 1942, 2024, "Benín", AF, "Filosofía africana es la que africanos escriben, firman y discuten, no la que se le atribuye a un pueblo entero."),
        pensador("Henry Odera Oruka", 1944, 1995, "Kenia", AF, "Salió a entrevistar a ancianos sin escuela y encontró pensadores que discutían su propia tradición."),
        pensador("W. E. B. Du Bois", 1868, 1963, "Estados Unidos y Ghana", DI, "La doble conciencia: verse siempre con los ojos de un mundo que te desprecia."),
        pensador("Frantz Fanon", 1925, 1961, "Martinica y Argelia", DI, "El racismo se mete en el cuerpo y en la lengua; salir de ahí es crear un ser humano nuevo."),
    ],
    114: [
        pensador("Nagarjuna", 150, 250, "India", "India", "Nada tiene un ser propio, porque todo depende de otra cosa, y la vacuidad tampoco es una excepción (las fechas son aproximadas)."),
        pensador("Zhu Xi", 1130, 1200, "China", "China", "Cada cosa tiene su principio: estudialas con paciencia, una por una, y un día se ve cómo encajan todas."),
        pensador("Dōgen", 1200, 1253, "Japón", "Japón", "Sentarse a meditar ya es el despertar, no el medio para llegar a él; estudiarse a uno mismo termina en olvidarse de uno."),
        pensador("Wang Yangming", 1472, 1529, "China", "China", "El que dice saber qué es ser buen hijo y no lo hace, todavía no lo sabe: conocer y actuar son lo mismo."),
        pensador("Rabindranath Tagore", 1861, 1941, "India", "India", "Contra el imperio y también contra el nacionalismo: la nación vuelta máquina aplasta a la persona, aunque sea la nuestra."),
        pensador("Mohandas K. Gandhi", 1869, 1948, "India", "India", "La no violencia es una fuerza: negarse a obedecer la injusticia y cargar uno mismo con el costo."),
        pensador("Nishida Kitarō", 1870, 1945, "Japón", "Japón", "Antes de que haya un yo que oye y un sonido oído está la pura experiencia; buscó el lugar, una nada, donde los dos aparecen."),
        pensador("Watsuji Tetsurō", 1889, 1960, "Japón", "Japón", "La palabra japonesa para ser humano incluye el «entre»: somos las relaciones y el clima en que vivimos."),
    ],
    115: [
        THOMSON,
        pensador("James Rachels", 1941, 2003, "Estados Unidos", US, "Si dejar morir y matar tienen el mismo motivo y el mismo resultado, no puede ser que uno esté permitido y el otro nunca."),
        SINGER,
        pensador("Tom Regan", 1938, 2017, "Estados Unidos", US, "Un animal que siente, recuerda y prefiere es el sujeto de una vida, y eso le da derechos que ningún cálculo puede pasar por arriba."),
        pensador("Aldo Leopold", 1887, 1948, "Estados Unidos", US, "Forestal y cazador, amplió la comunidad moral al suelo, el agua, las plantas y los animales."),
        pensador("Arne Naess", 1912, 2009, "Noruega", EU, "Cuidar la naturaleza solo porque nos sirve es quedarse en la superficie: toda forma de vida vale por sí misma."),
        JONAS,
    ],
    116: [
        HEIDEGGER,
        JONAS,
        pensador("Langdon Winner", 1944, None, "Estados Unidos", US, "Los artefactos ordenan la vida en común igual que las leyes, y casi nunca los votamos."),
        pensador("Shoshana Zuboff", 1951, None, "Estados Unidos", US, "Las plataformas toman lo que hacemos como materia prima gratis para predecir, y vender, lo que vamos a hacer."),
        pensador("Stuart Russell", 1962, None, "Inglaterra y Estados Unidos", US, "Una máquina que cumple al pie de la letra un objetivo mal puesto es peligrosa: conviene que dude de lo que queremos."),
        NAGEL,
        pensador("Richard Taylor", 1919, 2003, "Estados Unidos", US, "Si a Sísifo le inyectaran las ganas de empujar piedras, su vida tendría sentido para él: el sentido viene de querer lo que se hace."),
        pensador("Susan Wolf", 1952, None, "Estados Unidos", US, "Una vida tiene sentido cuando amás algo que merece ser amado y hacés algo por eso."),
    ],
}
