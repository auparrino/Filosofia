# -*- coding: utf-8 -*-
"""Qué leer en cada semana de la 1 a la 64: las obras y un par de libros de estudio.

Las traducciones y ediciones se nombran solo cuando hay seguridad de que existen.
"""
from ej import leer

LEER = {
    # 1 · ¿Qué es la filosofía?
    1: [
        leer("Platón", "Apología de Sócrates", "Entera: son unas treinta páginas y es el mejor comienzo posible. Fijate en cómo pasa de defenderse a acusar a la ciudad."),
        leer("Aristóteles", "Metafísica, libro I, capítulos 1 y 2", "Unas pocas páginas sobre por qué queremos saber aunque no sirva para nada; ahí está el pasaje del asombro."),
        leer("Adolfo P. Carpio", "Principios de filosofía", "El manual con el que empezaron miles de estudiantes argentinos. Leé los primeros capítulos ahora y volvé a él con cada autor grande."),
        leer("Thomas Nagel", "¿Qué significa todo esto?", "Nueve problemas (la mente, la libertad, la muerte, la justicia) explicados sin nombrar casi a ningún filósofo. Se lee en una tarde."),
    ],
    # 2 · Los milesios, Pitágoras y Jenófanes
    2: [
        leer("Alberto Bernabé (ed.)", "De Tales a Demócrito. Fragmentos presocráticos", "Los capítulos de los milesios, Pitágoras y Jenófanes. Trae los fragmentos traducidos con una introducción corta para cada uno."),
        leer("Aristóteles", "Metafísica, libro I, capítulos 3 a 5", "La primera historia de la filosofía. Leela sabiendo que Aristóteles busca en los otros sus propias cuatro causas."),
        leer("Jean-Pierre Vernant", "Los orígenes del pensamiento griego", "Un libro breve que explica por qué la filosofía nació en ciudades donde se discutía en la plaza. Los dos últimos capítulos tratan de los milesios."),
        leer("G. S. Kirk, J. E. Raven y M. Schofield", "Los filósofos presocráticos", "Para consultar más que para leer de corrido: cada fragmento en griego y en castellano, con la discusión de qué quiere decir."),
    ],
    # 3 · Heráclito, Parménides, Zenón y los atomistas
    3: [
        leer("Parménides", "Sobre la naturaleza (poema)", "Lo que queda entra en pocas páginas: leé el proemio y después los fragmentos 2 a 8 seguidos, sin saltear el viaje en carro."),
        leer("Heráclito", "Fragmentos", "Son poco más de cien frases. Leé diez por día en lugar de todas juntas; están en *De Tales a Demócrito*, de Bernabé."),
        leer("Aristóteles", "Física, libro VI, capítulo 9", "Dos páginas con las cuatro paradojas de Zenón sobre el movimiento y la primera respuesta que se conserva."),
        leer("Néstor Luis Cordero", "Siendo, se es. La tesis de Parménides", "Un especialista argentino reconstruye el poema paso a paso. Es más exigente que un manual, y muestra cuánto depende todo de una traducción."),
    ],
    # 4 · Lógica I
    4: [
        leer("Lewis Carroll", "«Lo que la tortuga le dijo a Aquiles» (1895)", "Entero: son tres páginas. Intentá decir en una frase qué hace mal Aquiles antes de leer a nadie más."),
        leer("Irving M. Copi y Carl Cohen", "Introducción a la lógica", "Los primeros capítulos (argumentos, deducción, inducción, falacias), con muchos ejercicios. Cualquier edición sirve."),
        leer("Anthony Weston", "Las claves de la argumentación", "Un librito de reglas prácticas para armar y revisar un argumento propio. Tenelo a mano cuando escribas."),
        leer("Lewis Carroll", "El juego de la lógica", "Silogismos disparatados sobre cocodrilos y tortas: practicás la forma sin que te distraiga el contenido."),
    ],
    # 5 · La India antigua
    5: [
        leer("Anónimo", "Upanishads", "Empezá por el libro 6 de la *Chāndogya* (el padre que le enseña «tú eres eso» a su hijo). *La ciencia del brahman*, de Ana Agud y Francisco Rubio, traduce once del sánscrito."),
        leer("Anónimo (tradición budista)", "Dhammapada", "Entero, de a un capítulo: versos breves sobre la mente, la ira y el deseo, la puerta más simple al budismo antiguo."),
        leer("Anónimo (tradición budista)", "Las preguntas de Milinda", "El libro II, con el carro y la llama de la lámpara. Es un diálogo de verdad: el rey repregunta y pide otro ejemplo."),
        leer("Walpola Rahula", "Lo que el Buda enseñó", "La introducción clásica, escrita por un monje de Sri Lanka. El capítulo sobre el no-yo aclara las confusiones más comunes."),
        leer("Fernando Tola y Carmen Dragonetti", "Filosofía de la India", "Dos investigadores que trabajaron muchos años en la Argentina explican los sistemas indios desde las fuentes."),
    ],
    # 6 · China antigua
    6: [
        leer("Confucio", "Analectas", "Los libros 1 a 4 y el 12. Parecen dichos sueltos: buscá las veces que alguien pregunta por el *ren* y Confucio contesta distinto a cada uno."),
        leer("Zhuangzi", "Zhuangzi, capítulos 1, 2 y 17", "El pez que se vuelve pájaro, la mariposa y la charla sobre la felicidad de los peces. Hay traducción del chino de Iñaki Preciado Idoeta."),
        leer("Laozi", "Dao De Jing", "Entero: son 81 poemas cortos. Leé dos traducciones distintas del primero y vas a ver cuánto decide el traductor."),
        leer("Anne Cheng", "Historia del pensamiento chino", "Los capítulos sobre los Reinos Combatientes: ubica a cada maestro en la discusión con los otros."),
        leer("A. C. Graham", "El Dao en disputa", "Para el que quiera más: la filosofía china antigua contada como una pelea de argumentos, con mucho espacio para Mozi y los lógicos."),
    ],
    # 7 · Los sofistas
    7: [
        leer("Gorgias", "Encomio de Helena", "Entero: es un discurso de pocas páginas. Leelo en voz alta, que para eso se escribió."),
        leer("Platón", "Protágoras", "Hasta el mito de Prometeo y el discurso que sigue (320c-328d) para escuchar a un sofista defenderse bien; después, si te enganchó, el resto."),
        leer("Platón", "Gorgias", "La parte de Calicles (desde 481b): la defensa más franca del derecho del más fuerte, y la que más trabajo le da a Sócrates."),
        leer("Jacqueline de Romilly", "Los grandes sofistas en la Atenas de Pericles", "Un libro claro y ameno que les devuelve su lugar sin convertirlos en héroes."),
    ],
    # 8 · Sócrates
    8: [
        leer("Platón", "Eutifrón, Apología y Critón", "Los tres seguidos, en ese orden: la víspera del juicio, el juicio y la cárcel. Entran en un fin de semana."),
        leer("Platón", "Laques", "Dos generales no logran decir qué es la valentía. Es el mejor ejemplo corto de refutación socrática."),
        leer("Jenofonte", "Recuerdos de Sócrates", "Los libros I y II alcanzan para comparar: otro testigo, otro Sócrates."),
        leer("Rodolfo Mondolfo", "Sócrates", "Una síntesis breve, escrita en la Argentina por un gran historiador de la filosofía antigua, con el problema de las fuentes bien explicado."),
    ],
    # 9 · Platón I
    9: [
        leer("Platón", "Menón", "Entero, con lápiz: hacé el dibujo del cuadrado al mismo tiempo que el esclavo."),
        leer("Platón", "Fedón", "El comienzo (hasta 69e), las objeciones de Simmias y Cebes (85e-88b) y el final. Conrado Eggers Lan lo tradujo y comentó para Eudeba."),
        leer("Alexandre Koyré", "Introducción a la lectura de Platón", "Un libro corto que enseña a leer los diálogos como teatro, atendiendo a quién habla y a qué se calla; empieza por el *Menón*."),
    ],
    # 10 · Platón II
    10: [
        leer("Platón", "República, libros I a IV", "En cuatro sentadas, un libro por vez. Si solo podés uno, que sea el II: el anillo de Giges y el desafío de Glaucón."),
        leer("G. M. A. Grube", "El pensamiento de Platón", "Ordena los diálogos por temas (las Ideas, el placer, el alma, el Estado): sirve para seguir uno a lo largo de toda la obra."),
        leer("Karl Popper", "La sociedad abierta y sus enemigos", "La primera parte, contra Platón: el ataque más famoso a la *República*. Leelo discutiendo, porque exagera y a la vez obliga a contestar."),
    ],
    # 11 · Platón III
    11: [
        leer("Platón", "República, libros V a VII", "El sol, la línea y la caverna están juntos entre 506b y 521b: leé esas páginas dos veces."),
        leer("Platón", "Banquete", "Entero y de un tirón, como una obra de teatro. No te saltees la entrada de Alcibíades borracho: contesta a Diotima."),
        leer("Martha Nussbaum", "La fragilidad del bien", "El capítulo sobre el *Banquete*, que lee a Alcibíades como una objeción seria a la escalera del amor."),
        leer("Iris Murdoch", "El fuego y el sol", "Una novelista y filósofa pregunta por qué Platón desterró a los artistas. Es breve y discute con él de igual a igual."),
    ],
    # 12 · Platón IV
    12: [
        leer("Platón", "Teeteto", "La primera mitad, hasta 187a, y después las dos definiciones finales. La página sobre la partera (149a-151d) se lee sola."),
        leer("Platón", "Parménides", "Solo la primera parte (hasta 135d): el viejo Parménides le desarma las Ideas a un Sócrates joven. La segunda es de las cosas más difíciles que hay."),
        leer("F. M. Cornford", "La teoría platónica del conocimiento", "El *Teeteto* y el *Sofista* con un comentario intercalado que te va guiando tramo por tramo."),
        leer("Pierre Vidal-Naquet", "La Atlántida. Pequeña historia de un mito platónico", "Cómo un cuento filosófico terminó en expediciones y delirios: buena vacuna contra los documentales."),
    ],
    # 14 · Aristóteles I
    14: [
        leer("Aristóteles", "Categorías, capítulos 1 a 5", "Quince páginas densas. Hacé una lista propia de ejemplos para «se dice de» y «está en»."),
        leer("Aristóteles", "Metafísica, libro I, capítulo 9", "La crítica a las Ideas de su maestro, objeción por objeción."),
        leer("Jonathan Barnes", "Aristóteles", "La introducción más corta y clara: vida, ciencia, lógica y ética en poco más de cien páginas."),
        leer("W. D. Ross", "Aristóteles", "El resumen clásico, obra por obra. Usalo como mapa en estas seis semanas."),
    ],
    # 15 · Aristóteles II
    15: [
        leer("Aristóteles", "Física, libro II", "Entero: qué es la naturaleza, las cuatro causas, el azar y los fines. Es el libro para empezar con Aristóteles."),
        leer("Aristóteles", "Partes de los animales, libro I, capítulo 5", "La defensa de estudiar hasta el bicho más feo, porque también ahí hay algo admirable. Dos páginas inolvidables."),
        leer("Jonathan Lear", "Aristóteles. El deseo de comprender", "Los capítulos sobre la naturaleza y el cambio: explica la forma y el fin sin volverlos ridículos ni modernos."),
        leer("Jacques Monod", "El azar y la necesidad", "El primer capítulo: un biólogo del siglo XX se pregunta qué hacer con la apariencia de propósito de los seres vivos."),
    ],
    # 16 · Aristóteles III
    16: [
        leer("Aristóteles", "Metafísica, libro IV, capítulos 1 a 4", "El ser que se dice de muchas maneras y la defensa del principio de no contradicción: el corazón del libro."),
        leer("Aristóteles", "Acerca del alma, libro II, capítulos 1 a 4", "El alma como forma del cuerpo. Es más claro de lo que su fama hace temer."),
        leer("Aristóteles", "Metafísica, libro XII, capítulos 6 a 9", "El motor inmóvil en pocas páginas: las que leyeron con más atención los teólogos del islam, del judaísmo y del cristianismo."),
        leer("Giovanni Reale", "Guía de lectura de la «Metafísica» de Aristóteles", "Libro por libro, qué pregunta cada uno y cómo se conectan. Tenela abierta al lado del texto."),
    ],
    # 17 · Lógica II
    17: [
        leer("Aristóteles", "Refutaciones sofísticas, capítulos 1 a 5", "El primer catálogo de falacias, con ejemplos que dependen del griego y otros que podrías oír hoy en la tele."),
        leer("Aristóteles", "Analíticos primeros, libro I, capítulos 1 a 7", "Para ver nacer una ciencia: las tres figuras armadas desde cero, con letras en lugar de nombres."),
        leer("Carlos Vaz Ferreira", "Lógica viva (1910)", "El filósofo uruguayo estudia los errores tal como aparecen en los diarios y las sobremesas. Empezá por la falacia de falsa oposición."),
        leer("Arthur Schopenhauer", "El arte de tener razón", "Treinta y ocho trampas para ganar una discusión sin razón. Leelo para reconocerlas, no para usarlas."),
    ],
    # 18 · Aristóteles IV
    18: [
        leer("Aristóteles", "Ética a Nicómaco, libros I, II y VI", "El bien, el hábito y la prudencia. Hay buenas traducciones; la de Eduardo Sinnott, hecha en la Argentina, trae notas muy útiles."),
        leer("Aristóteles", "Ética a Nicómaco, libros VIII y IX", "El mejor tratado sobre la amistad que se haya escrito: se entiende sin haber leído el resto."),
        leer("Pierre Aubenque", "La prudencia en Aristóteles", "Por qué hace falta la *phrónesis* en un mundo donde las cosas pueden salir mal. Es un estudio, pero se lee bien."),
        leer("Alasdair MacIntyre", "Tras la virtud", "El capítulo sobre Aristóteles, para ver por qué en el siglo XX volvió la ética de las virtudes."),
    ],
    # 19 · Aristóteles V
    19: [
        leer("Aristóteles", "Poética", "Entera: es corta. Leela con *Edipo rey* fresco, porque es el ejemplo que Aristóteles tiene en la cabeza."),
        leer("Aristóteles", "Política, libros I y III", "El animal político, la esclavitud y las seis constituciones. Discutile el libro I con sus propias premisas."),
        leer("Aristóteles", "Retórica, libro II, capítulos 1 a 11", "Un estudio de las emociones (la ira, el miedo, la vergüenza, la envidia) que todavía sirve para entender un discurso."),
        leer("Jean-Pierre Vernant y Pierre Vidal-Naquet", "Mito y tragedia en la Grecia antigua", "El ensayo sobre la ambigüedad en *Edipo rey*: qué hacía una tragedia con la ciudad que la miraba."),
    ],
    # 20 · Cínicos y cirenaicos
    20: [
        leer("Diógenes Laercio", "Vidas de los filósofos ilustres, libro VI", "Los cínicos en anécdotas, para leer salteado. La traducción de Carlos García Gual es muy llevadera."),
        leer("Diógenes Laercio", "Vidas de los filósofos ilustres, libro II, 65-104", "Aristipo y los cirenaicos: el placer defendido con tanta gracia como la pobreza en el libro VI."),
        leer("Carlos García Gual", "La secta del perro", "Un ensayo breve y divertido sobre quiénes fueron los cínicos y por qué molestaban tanto."),
        leer("Michel Foucault", "El coraje de la verdad", "Su último curso (1984). Las clases sobre los cínicos muestran la vida misma como una manera de decir la verdad."),
    ],
    # 21 · Epicuro
    21: [
        leer("Epicuro", "Carta a Meneceo y Máximas capitales", "Enteras: veinte páginas entre las dos. Son casi todo lo que queda de su ética en sus propias palabras."),
        leer("Lucrecio", "La naturaleza de las cosas, libro III, desde el verso 830", "El argumento contra el miedo a la muerte, vuelto poesía. Si te gusta, seguí con el comienzo del libro II."),
        leer("Carlos García Gual", "Epicuro", "La mejor introducción en castellano, con los textos traducidos y explicados."),
        leer("Martha Nussbaum", "La terapia del deseo", "Los capítulos sobre Epicuro y Lucrecio: se toma en serio la idea de que un argumento puede curar, y pregunta a qué costo."),
    ],
    # 22 · Los estoicos griegos
    22: [
        leer("Diógenes Laercio", "Vidas de los filósofos ilustres, libro VII", "La vida de Zenón y, desde el parágrafo 38, el resumen más completo que quedó de la doctrina estoica."),
        leer("Cicerón", "Sobre el destino", "Corto y mutilado, pero ahí están el argumento perezoso y la respuesta de Crisipo."),
        leer("Ángel J. Cappelletti (ed.)", "Los estoicos antiguos", "Los fragmentos de Zenón y sus discípulos inmediatos, traducidos y anotados por un filósofo argentino."),
        leer("A. A. Long", "La filosofía helenística", "Estoicos, epicúreos y escépticos en un solo libro claro. El capítulo sobre los estoicos muestra cómo se sostienen entre sí la lógica, la física y la ética."),
    ],
    # 23 · El estoicismo en Roma
    23: [
        leer("Epicteto", "Manual (Enquiridión)", "Entero: son unas treinta páginas. Después buscá en las *Disertaciones* el capítulo I 1, donde el que habla es un maestro y no una lista de máximas."),
        leer("Séneca", "Cartas a Lucilio", "La 1 (el tiempo), la 7 (la multitud) y la 47 (los esclavos). Si te atrapan, seguí en orden: están pensadas para leer una por día."),
        leer("Marco Aurelio", "Meditaciones, libros II a V", "Leelo como lo que es, un cuaderno privado: las repeticiones son ejercicios."),
        leer("Pierre Hadot", "La ciudadela interior", "Explica qué hacía Marco Aurelio cuando escribía. Cambia por completo la lectura de las *Meditaciones*."),
    ],
    # 24 · Los escépticos
    24: [
        leer("Sexto Empírico", "Esbozos pirrónicos, libro I", "Entero: es el manual de la escuela. Los diez modos se leen como una colección de rarezas sobre perros, enfermos y pueblos lejanos."),
        leer("Diógenes Laercio", "Vidas de los filósofos ilustres, libro IX, 61-116", "Pirrón y Timón: las anécdotas del que no se apartaba de los carros, y la duda sobre si son ciertas."),
        leer("Cicerón", "Cuestiones académicas", "El libro llamado *Lúculo*: un defensor de la certeza y un académico discuten si se puede vivir sin ella."),
        leer("Victor Brochard", "Los escépticos griegos", "El estudio clásico, de 1887, todavía muy legible, de Pirrón a Sexto."),
    ],
    # 25 · Plotino y el neoplatonismo
    25: [
        leer("Plotino", "Enéadas I 6 (Sobre lo bello)", "El tratado para empezar: corto, y termina con la estatua que tenés que esculpir en vos."),
        leer("Plotino", "Enéadas VI 9 (Sobre el Bien o lo Uno)", "El siguiente paso: qué se puede decir de lo que está más allá de todo, y cómo es la unión."),
        leer("Porfirio", "Vida de Plotino", "Un discípulo cuenta al maestro que tenía vergüenza de estar en un cuerpo, cuidaba huérfanos y escribía sin releer."),
        leer("Pierre Hadot", "Plotino o la simplicidad de la mirada", "Un librito hermoso que presenta a Plotino como una experiencia más que como un sistema."),
        leer("Maria Dzielska", "Hipatia de Alejandría", "Separa la historia de la leyenda: qué enseñaba, quiénes la seguían y por qué la mataron."),
    ],
    # 27 · Fe y razón: los primeros cristianos
    27: [
        leer("Nuevo Testamento", "Juan 1, 1-18; Hechos 17, 16-34; Primera carta a los Corintios 1-2", "Tres pasajes cortos donde se ve al cristianismo hablarle a Grecia y pelearse con ella."),
        leer("Justino", "Primera apología", "Los capítulos 1 a 12 y el 46: un filósofo converso le pide al emperador que juzgue a los cristianos por lo que hacen y no por el nombre."),
        leer("Tertuliano", "Prescripción contra los herejes, capítulos 1 a 14", "La página de Atenas y Jerusalén en su contexto: contra qué clase de curiosidad escribe."),
        leer("Orígenes", "Contra Celso, libro I", "Un pagano culto ataca y un cristiano culto contesta frase por frase: gracias a eso podés leer a los dos."),
        leer("Werner Jaeger", "Cristianismo primitivo y paideia griega", "Unas conferencias breves y claras sobre cómo los primeros cristianos se apropiaron de la educación griega."),
    ],
    # 28 · Agustín I
    28: [
        leer("Agustín de Hipona", "Confesiones, libros I a IX", "La historia de su vida, que se lee como una novela. Si tenés poco tiempo: el II (las peras) y el VIII (el jardín). Silvia Magnavacca las tradujo para Losada."),
        leer("Agustín de Hipona", "Confesiones, libro XI", "El tiempo. Leelo despacio, desde el capítulo 14, y pará cada vez que él se declara perdido."),
        leer("Peter Brown", "Agustín de Hipona", "Una de las grandes biografías de un filósofo: el África romana, los maniqueos, la vejez de un obispo que discute con todos."),
        leer("Paul Ricoeur", "Tiempo y narración, tomo I, capítulo 1", "Un comentario fino del libro XI: el tiempo que se nos escapa cuando lo pensamos y vuelve cuando contamos algo."),
    ],
    # 29 · Agustín II
    29: [
        leer("Agustín de Hipona", "La ciudad de Dios, libro XIX", "El libro sobre la paz y lo que se puede esperar de la política. Sumale el capítulo IV 4, el del pirata y Alejandro, que ocupa media página."),
        leer("Agustín de Hipona", "Sobre el maestro", "Un diálogo con su hijo Adeodato sobre si alguien puede enseñarle algo a otro con palabras. Corto y sorprendente."),
        leer("Karl Löwith", "Historia del mundo y salvación", "El capítulo sobre Agustín: de dónde sale la idea de que la historia va hacia alguna parte."),
        leer("Étienne Gilson", "La filosofía en la Edad Media", "Las páginas sobre Agustín. Es el libro de consulta para toda esta estación."),
    ],
    # 30 · Boecio, el Pseudo-Dionisio y Eriúgena
    30: [
        leer("Boecio", "Consolación de la filosofía", "Entera, si podés: alterna prosa y poemas y se lee rápido. Lo mínimo son el libro II (la Fortuna) y el V (la libertad)."),
        leer("Pseudo-Dionisio", "Teología mística", "Cinco capítulos en pocas páginas: la negación llevada hasta el silencio. De acá sale buena parte de la mística occidental."),
        leer("C. S. Lewis", "La imagen del mundo", "Cómo se veía el universo en la Edad Media. El capítulo sobre los autores de transición presenta muy bien a Boecio y a Dionisio."),
        leer("Étienne Gilson", "La filosofía en la Edad Media", "La sección sobre Juan Escoto Eriúgena: su *División de la naturaleza* es enorme, y conviene entrar con guía."),
    ],
    # 31 · Anselmo
    31: [
        leer("Anselmo de Canterbury", "Proslogion", "Los capítulos 1 a 4 y después la réplica de Gaunilo con la respuesta de Anselmo, que suelen venir juntas. La discusión entera ocupa unas treinta páginas."),
        leer("Anselmo de Canterbury", "Monologion, capítulos 1 a 4", "El intento anterior, por los grados del bien: sirve para entender por qué después buscó un único argumento."),
        leer("Immanuel Kant", "Crítica de la razón pura, A592-602 / B620-630", "La objeción más famosa, la de los cien táleros. Volvé a leerla en la semana 63."),
        leer("Frederick Copleston", "Historia de la filosofía, tomo II", "El capítulo sobre Anselmo: el argumento y sus críticos explicados paso a paso por un historiador muy ordenado."),
    ],
    # 32 · La querella de los universales
    32: [
        leer("Pedro Abelardo", "Historia de mis desventuras", "Su autobiografía: las peleas con los maestros, el amor, la castración, las condenas. Se lee de una sentada."),
        leer("Eloísa y Abelardo", "Cartas", "Las dos primeras de Eloísa: una de las voces más libres de la Edad Media discute qué es amar y qué es fingir."),
        leer("Porfirio", "Isagoge", "Una introducción de pocas páginas a los términos de la lógica, y en el primer párrafo, las tres preguntas que armaron el lío."),
        leer("Alain de Libera", "La cuestión de los universales", "El estudio de fondo, de Platón al siglo XIV, publicado en castellano en Buenos Aires. Es difícil: empezá por la introducción."),
    ],
    # 33 · La filosofía en el islam I
    33: [
        leer("Al-Farabi", "La ciudad ideal", "La segunda mitad, sobre la sociedad, el gobernante y las ciudades ignorantes: la *República* pensada desde Bagdad."),
        leer("Avicena", "Tres escritos esotéricos", "Textos simbólicos breves, traducidos por Miguel Cruz Hernández: el viaje del alma contado por el mismo que escribió el *Canon* de medicina."),
        leer("Miguel Cruz Hernández", "Historia del pensamiento en el mundo islámico", "Los capítulos sobre al-Kindi, al-Farabi y Avicena. Es la referencia en castellano."),
        leer("Rafael Ramón Guerrero", "Filosofías árabe y judía", "Un manual universitario claro, y sirve para esta semana y las dos que siguen."),
    ],
    # 34 · La filosofía en el islam II
    34: [
        leer("Al-Ghazali", "El salvador del error", "Es el libro que la lección llama *El que libra del error*; también se tradujo como *El liberador del error*. Es su autobiografía intelectual, muy corta: la duda, la crisis que lo dejó sin voz y la salida por el sufismo."),
        leer("Averroes", "El tratado decisivo", "Un dictamen de juez de pocas páginas: ¿la ley permite, prohíbe o manda filosofar? Hay traducción de Rafael Ramón Guerrero (Winograd, Buenos Aires)."),
        leer("Ibn Jaldún", "Introducción a la historia universal (al-Muqaddima)", "El prólogo, sobre los errores de los historiadores, y los capítulos sobre la *asabiyya* y la vida de las dinastías. Después picoteá: habla de todo."),
        leer("Dominique Urvoy", "Averroes. Las ambiciones de un intelectual musulmán", "Una biografía que lo pone en la Córdoba almohade, con lo que se sabe y lo que se inventó."),
    ],
    # 35 · La filosofía judía medieval
    35: [
        leer("Maimónides", "Guía de perplejos", "La introducción, donde explica por qué va a escribir con contradicciones, y los capítulos I 50 a 60 sobre los atributos. Hay traducción de David Gonzalo Maeso."),
        leer("Yehudá Halevi", "El Cuzarí, libro I", "Un rey pregunta y contestan un filósofo, un cristiano, un musulmán y un judío: teología en forma de diálogo."),
        leer("Ibn Gabirol", "La fuente de la vida", "El primer tratado alcanza para ver el proyecto: un maestro y un discípulo buscan la materia y la forma de todo lo creado. No cita ni una vez la Biblia, y por eso nadie sospechó que era de un judío."),
        leer("Rafael Ramón Guerrero", "Filosofías árabe y judía", "La parte sobre los judíos de Bagdad y al-Ándalus, que ordena nombres y fechas."),
        leer("Abraham Joshua Heschel", "Maimónides", "Una biografía escrita con calor por un rabino filósofo del siglo XX: el exilio, el consultorio, la *Guía*."),
    ],
    # 36 · Tomás de Aquino I
    36: [
        leer("Tomás de Aquino", "Suma teológica I, cuestiones 1, 2 y 13", "La teología como saber, las cinco vías y cómo hablar de Dios. Leé cada artículo en este orden: la pregunta, el «en contra», la respuesta y al final las objeciones."),
        leer("Tomás de Aquino", "Suma contra los gentiles, libro I, capítulos 1 a 8", "Qué puede la razón y qué no en asuntos de Dios, en prosa corrida, más fácil que la *Suma teológica*."),
        leer("Josef Pieper", "Introducción a Tomás de Aquino", "Doce lecciones para estudiantes de cualquier carrera: la universidad, los frailes, Aristóteles recién llegado."),
        leer("Frederick Copleston", "El pensamiento de Santo Tomás", "Explica las vías a un lector moderno que desconfía de ellas, sin dar por ganada la discusión."),
    ],
    # 37 · Tomás de Aquino II
    37: [
        leer("Tomás de Aquino", "Suma teológica I-II, cuestiones 90 a 97", "El llamado tratado de la ley. Con las cuestiones 90, 91, 94 y 95 ya tenés lo central."),
        leer("Tomás de Aquino", "Suma teológica II-II, cuestión 64, artículo 7, y cuestión 66, artículo 7", "Dos casos en dos páginas: matar en defensa propia y tomar lo ajeno cuando hay hambre."),
        leer("Tomás de Aquino", "Sobre la unidad del intelecto contra los averroístas", "Una polémica breve y enojada, rara en él: por qué el que piensa sos vos y no un intelecto de todos."),
        leer("John Finnis", "Ley natural y derechos naturales", "Un jurista contemporáneo rehace la teoría de la ley natural. Leé los capítulos sobre los bienes básicos y discutí la lista."),
    ],
    # 38 · Duns Escoto, Ockham y el fin de la escolástica
    38: [
        leer("Guillermo de Ockham", "Suma de lógica, parte I", "Los capítulos 14 a 17, contra los universales. Alfonso Flórez tradujo esta parte al castellano; está en bibliotecas."),
        leer("Maestro Eckhart", "El fruto de la nada", "Una selección de sermones y tratados preparada por Amador Vega. Empezá por el sermón sobre los pobres de espíritu."),
        leer("Christine de Pizan", "La ciudad de las damas, libro I", "Razón baja a contestarle, uno por uno, a los autores que hablaron mal de las mujeres."),
        leer("Étienne Gilson", "La filosofía en la Edad Media", "Los capítulos sobre Escoto, Ockham y el siglo XIV: cómo se separan de a poco la razón y la teología."),
    ],
    # 40 · El humanismo renacentista
    40: [
        leer("Giovanni Pico della Mirandola", "Discurso sobre la dignidad del hombre", "Entero, aunque la segunda parte sea erudita. Silvia Magnavacca hizo una edición argentina con estudio y notas."),
        leer("Tomás Moro", "Utopía", "Los dos libros: el primero, sobre los pobres a los que Inglaterra ahorca por robar, explica para qué sirve la isla del segundo."),
        leer("Erasmo de Rotterdam", "Elogio de la locura", "Entero y con humor. El tono cambia cuando la Locura llega a los teólogos y a los obispos."),
        leer("Nicolás de Cusa", "Acerca de la docta ignorancia, libro I", "Los primeros capítulos: figuras geométricas para pensar el infinito. Hay edición bilingüe argentina, de Biblos."),
        leer("Paul Oskar Kristeller", "Ocho filósofos del Renacimiento italiano", "Un capítulo por autor: Petrarca, Valla, Ficino, Pico y otros cuatro. Claro y sin adornos."),
    ],
    # 41 · Maquiavelo
    41: [
        leer("Nicolás Maquiavelo", "El príncipe", "Entero: se lee en dos tardes. Los capítulos 15 a 18 y el 25 son el centro; el último es un pedido."),
        leer("Nicolás Maquiavelo", "Discursos sobre la primera década de Tito Livio, libro I, capítulos 1 a 18", "El otro Maquiavelo, el republicano. Sin esto, *El príncipe* se entiende mal."),
        leer("Nicolás Maquiavelo", "Carta a Francesco Vettori del 10 de diciembre de 1513", "Dos páginas: de día caza y juega a las cartas; de noche se cambia de ropa para conversar con los antiguos."),
        leer("Quentin Skinner", "Maquiavelo", "Una introducción corta que lo ubica entre los humanistas de su tiempo y muestra a quién le estaba contestando."),
        leer("Isaiah Berlin", "«La originalidad de Maquiavelo» (Contra la corriente)", "La tesis: lo que escandaliza es que hay dos morales completas y no se pueden tener las dos."),
    ],
    # 42 · La conquista y la Escuela de Salamanca
    42: [
        leer("Francisco de Vitoria", "Relección sobre los indios", "Las dos primeras partes tiran abajo los títulos de la conquista; la tercera arma otros. Leelas juntas para ver el problema."),
        leer("Bartolomé de las Casas", "Brevísima relación de la destrucción de las Indias", "Entera, aunque cueste: es una denuncia al príncipe, escrita para que se hiciera algo."),
        leer("Felipe Guamán Poma de Ayala", "Nueva corónica y buen gobierno", "Miralo antes de leerlo: la Biblioteca Real de Dinamarca tiene el manuscrito completo en internet, con sus dibujos."),
        leer("Tzvetan Todorov", "La conquista de América. El problema del otro", "Colón, Cortés, Las Casas y Sahagún como cuatro maneras de ver, o no ver, a los otros."),
        leer("Lewis Hanke", "La lucha por la justicia en la conquista de América", "El relato clásico de la discusión, de Montesinos a Valladolid."),
    ],
    # 43 · Montaigne
    43: [
        leer("Michel de Montaigne", "«De los caníbales» (Ensayos, libro I)", "Entero: es corto. Va con el número 31 o el 30, según qué edición antigua siga tu libro."),
        leer("Michel de Montaigne", "«De la experiencia» (Ensayos III 13)", "El último ensayo: la comida, los riñones, el sueño y cómo vivir. Ahí está el Montaigne maduro."),
        leer("Michel de Montaigne", "«Apología de Raimundo Sebond» (Ensayos II 12)", "Larguísimo: leé las páginas sobre los animales y las finales, sobre los sentidos y la rueda del criterio."),
        leer("Sarah Bakewell", "Cómo vivir. Una vida con Montaigne", "Una biografía armada como veinte respuestas a una sola pregunta. Da ganas de volver a los *Ensayos*."),
        leer("Richard H. Popkin", "La historia del escepticismo desde Erasmo hasta Spinoza", "Qué pasó en Europa cuando se redescubrió a Sexto Empírico; prepara directamente la semana 46."),
    ],
    # 44 · La revolución científica
    44: [
        leer("Francis Bacon", "Novum Organum, libro I", "Los aforismos 1 a 68: frases cortas, llenas de imágenes, sobre todo lo que nos hace pensar mal."),
        leer("Galileo Galilei", "Carta a Cristina de Lorena", "Cómo leer la Biblia cuando el telescopio muestra otra cosa: un texto de teología escrito por un físico."),
        leer("Galileo Galilei", "Diálogo sobre los dos máximos sistemas del mundo", "La segunda jornada, con el barco y la piedra que cae del mástil. Es una comedia con argumentos."),
        leer("Thomas S. Kuhn", "La revolución copernicana", "Explica con dibujos qué se ve de verdad en el cielo y por qué el sistema antiguo era razonable."),
        leer("Alexandre Koyré", "Del mundo cerrado al universo infinito", "Lo que perdió la filosofía cuando el cosmos dejó de tener centro, borde y lugar para cada cosa."),
    ],
    # 45 · Hobbes
    45: [
        leer("Thomas Hobbes", "Leviatán", "La introducción y los capítulos 13 a 18 y 21: el miedo, el pacto, el soberano y lo que queda de libertad. La traducción de Manuel Sánchez Sarto circula mucho."),
        leer("Thomas Hobbes", "Leviatán, capítulos 1 a 6", "Los primeros: el pensamiento y las pasiones como movimientos del cuerpo. Sin ellos, el pacto parece salir de la nada."),
        leer("Quentin Skinner", "Hobbes y la libertad republicana", "Contra quién escribía: los que decían que vivir bajo un amo, aunque sea bueno, ya es no ser libre."),
        leer("Norberto Bobbio", "Thomas Hobbes", "Ensayos claros de un jurista italiano sobre el modelo del estado de naturaleza y el contrato."),
    ],
    # 46 · Descartes I
    46: [
        leer("René Descartes", "Discurso del método", "Entero: es una autobiografía intelectual, escrita en francés para que la leyera cualquiera. Las partes 1 a 4 son las de esta semana."),
        leer("René Descartes", "Meditaciones metafísicas, I y II", "Una por día, como él pide. Hacé la prueba de dudar en serio, con él, antes de pasar a la segunda."),
        leer("Bernard Williams", "Descartes. El proyecto de la investigación pura", "Un filósofo analítico reconstruye el argumento con toda su fuerza. Exigente: leé los capítulos sobre la duda y el cogito."),
        leer("Adolfo P. Carpio", "Principios de filosofía", "El capítulo sobre el racionalismo y Descartes, si querés una explicación ordenada antes de entrar al texto."),
    ],
    # 47 · Descartes II
    47: [
        leer("René Descartes", "Meditaciones metafísicas, III a VI", "La tercera es la más dura; la sexta trae la unión con el cuerpo, que desmiente bastantes caricaturas del dualismo."),
        leer("René Descartes e Isabel de Bohemia", "Correspondencia", "Las cartas de 1643 enteras y después las de 1645 sobre Séneca y la felicidad. Ella pregunta mejor de lo que él contesta."),
        leer("Antoine Arnauld", "Cuartas objeciones a las Meditaciones", "Con las respuestas de Descartes: el círculo y la separación de mente y cuerpo, discutidos por el lector más agudo de su tiempo."),
        leer("René Descartes", "Las pasiones del alma, primera parte", "La glándula pineal, sí, pero también una teoría de cómo entrenar lo que uno siente. Nació de las preguntas de Isabel."),
    ],
    # 48 · Pascal
    48: [
        leer("Blaise Pascal", "Pensamientos", "No hace falta seguir el orden: los fragmentos sobre la diversión, los dos infinitos, el junco y la apuesta. Buscalos con la numeración de tu edición."),
        leer("Blaise Pascal", "Del espíritu geométrico", "Un opúsculo sobre qué es demostrar y por qué no se puede definir ni probar todo. Muestra al matemático detrás del apologista."),
        leer("Romano Guardini", "Pascal o el drama de la conciencia cristiana", "Un teólogo lee la noche de fuego y la apuesta desde adentro de la fe, sin volverla un truco."),
        leer("Lucien Goldmann", "El hombre y lo absoluto", "La lectura opuesta, marxista: el Dios escondido de Pascal y de Racine, y la gente que lo necesitaba."),
    ],
    # 49 · Spinoza I
    49: [
        leer("Spinoza", "Ética, parte I", "Empezá por el apéndice, que está en prosa corrida, y después volvé a las definiciones y las proposiciones 1 a 15. La traducción de Vidal Peña es muy usada."),
        leer("Spinoza", "Carta 58, a Schuller", "Dos páginas con la piedra que cree volar porque quiere: el mejor resumen de lo que piensa sobre la libertad."),
        leer("Gilles Deleuze", "Spinoza: filosofía práctica", "Los primeros capítulos y el índice de conceptos, que funciona como diccionario para leer la *Ética*."),
        leer("Diego Tatián", "Spinoza. Una introducción", "Un libro breve de un filósofo cordobés que lo lee hace décadas: buena puerta para el que se asusta con las proposiciones."),
    ],
    # 50 · Spinoza II
    50: [
        leer("Spinoza", "Tratado teológico-político", "El prefacio, sobre el miedo y la superstición, el capítulo 7, sobre cómo leer la Biblia, y los capítulos 16 y 20."),
        leer("Spinoza", "Ética, partes III y IV", "Los prefacios, los escolios y las definiciones de los afectos al final de la III: un catálogo de las pasiones sin retos."),
        leer("Spinoza", "Ética, parte V, proposiciones 21 a 42", "El final más misterioso: el amor intelectual a Dios y la mente eterna. Leelo aunque no lo entiendas del todo; nadie está seguro."),
        leer("Diego Tatián", "La cautela del salvaje", "Pasiones y política en Spinoza: qué puede hacer una democracia con el miedo y la esperanza."),
    ],
    # 51 · Leibniz
    51: [
        leer("Leibniz", "Monadología", "Entera: noventa párrafos cortos. Leela dos veces, porque la primera desconcierta a todo el mundo."),
        leer("Leibniz", "Discurso de metafísica", "Escrito casi treinta años antes, explica con más calma qué es una sustancia y por qué César ya llevaba adentro el Rubicón."),
        leer("Leibniz y Samuel Clarke", "Correspondencia", "Las tres primeras cartas de cada uno: ¿el espacio es una cosa? Es una partida de ajedrez con Newton detrás de un jugador."),
        leer("Matthew Stewart", "El hereje y el cortesano", "La visita de Leibniz a Spinoza en 1676, contada como intriga. Toma partido, pero hace vivir la época."),
    ],
    # 53 · Locke I
    53: [
        leer("John Locke", "Ensayo sobre el entendimiento humano", "La epístola al lector y los capítulos II 1, II 8, II 23 y II 27. Es un libro enorme y repetitivo: así entrás por lo mejor. Hay traducción de Edmundo O'Gorman."),
        leer("Leibniz", "Nuevos ensayos sobre el entendimiento humano, prefacio", "La respuesta a Locke: la mente no es una tabla rasa sino un bloque de mármol con vetas. El libro discute el *Ensayo* capítulo por capítulo."),
        leer("J. L. Mackie", "Problemas en torno a Locke", "Los capítulos sobre las cualidades y la identidad personal, con lo que todavía se puede defender de cada tesis."),
    ],
    # 54 · Locke II
    54: [
        leer("John Locke", "Segundo tratado sobre el gobierno civil", "Los capítulos 2 a 5, el 9 y el último. Marcá qué dice de la tierra de América cada vez que aparece."),
        leer("John Locke", "Carta sobre la tolerancia", "Entera: es corta. Preguntate si sus argumentos alcanzan para excluir a quienes excluye."),
        leer("C. B. Macpherson", "La teoría política del individualismo posesivo", "El capítulo sobre Locke: la tesis de que su teoría justifica la acumulación sin límite. Muy discutida y muy útil."),
        leer("Domenico Losurdo", "Contrahistoria del liberalismo", "Los primeros capítulos, sobre cómo convivieron la libertad de unos y la esclavitud de otros en los mismos autores."),
    ],
    # 55 · Berkeley
    55: [
        leer("George Berkeley", "Tres diálogos entre Hylas y Filonús", "El primero entero: es el mejor modo de entrar, porque Hylas hace todas las objeciones que se te ocurren."),
        leer("George Berkeley", "Tratado sobre los principios del conocimiento humano", "La introducción, contra las ideas abstractas, y los parágrafos 1 a 33. Son unas cuarenta páginas."),
        leer("George Berkeley", "Ensayo sobre una nueva teoría de la visión", "Los primeros parágrafos: por qué la distancia no se ve, se aprende. Es la parte de su obra que más le interesó a la ciencia."),
        leer("J. O. Urmson", "Berkeley", "Una introducción breve que muestra que la tesis más rara de la filosofía moderna está hecha de pasos razonables."),
    ],
    # 56 · Hume I
    56: [
        leer("David Hume", "Investigación sobre el entendimiento humano, secciones II a VII", "En orden: de las impresiones a la conexión necesaria. Es Hume reescribiéndose para que lo entiendan."),
        leer("David Hume", "Resumen del Tratado de la naturaleza humana (Abstract)", "La reseña anónima de su propio libro, que nadie leía: todo el argumento sobre la causa en pocas páginas."),
        leer("Bertrand Russell", "Los problemas de la filosofía, capítulo 6", "El problema de la inducción explicado con el pollo al que le dan de comer todos los días, hasta que un día le retuercen el cuello."),
        leer("Barry Stroud", "Hume", "Los capítulos sobre la causalidad. Defiende a un Hume menos destructor y más interesado en cómo funciona la mente."),
    ],
    # 57 · Hume II
    57: [
        leer("David Hume", "Diálogos sobre la religión natural", "Enteros: tres amigos discuten si el mundo tiene un autor. Las partes 2 a 8 son sobre el diseño; la 10 y la 11, sobre el mal."),
        leer("David Hume", "Tratado de la naturaleza humana 1.4.6, 2.3.3 y 3.1.1", "Tres secciones cortas: el yo, la razón y las pasiones, el es y el debe. Ahí está lo más citado de Hume."),
        leer("David Hume", "Mi propia vida", "Cinco páginas escritas cuando ya sabía que se moría, con una serenidad que desconcertó a sus contemporáneos."),
        leer("J. L. Mackie", "El milagro del teísmo", "El primer capítulo discute el argumento contra los milagros; el resto pasa revista a las pruebas de Dios desde el ateísmo, con honestidad."),
    ],
    # 58 · La Ilustración francesa
    58: [
        leer("Voltaire", "Tratado sobre la tolerancia", "Los primeros capítulos, con el caso Calas contado como un expediente, y la oración final."),
        leer("Denis Diderot", "Carta sobre los ciegos para uso de los que ven", "Un ciego moribundo discute con un cura si el orden del mundo prueba algo. Le costó a Diderot unos meses de cárcel."),
        leer("Nicolas de Condorcet", "Bosquejo de un cuadro histórico de los progresos del espíritu humano", "La décima época, la del futuro: escrita por un perseguido, espera el fin de la desigualdad entre naciones y entre sexos."),
        leer("Émilie du Châtelet", "Discurso sobre la felicidad", "Un ensayo breve y nada solemne sobre el estudio, el juego, el amor y la gloria, escrito por una física."),
        leer("Philipp Blom", "Gente peligrosa", "La historia del salón de d'Holbach: el ala más radical de la Ilustración, la que quedó tapada por Voltaire y Rousseau."),
    ],
    # 59 · Montesquieu y Rousseau I
    59: [
        leer("Jean-Jacques Rousseau", "Discurso sobre el origen de la desigualdad entre los hombres", "Entero, con el prefacio. La segunda parte se lee como una historia de la caída, y la nota sobre el amor propio es clave."),
        leer("Montesquieu", "Del espíritu de las leyes", "Los libros I a III, el XI hasta el capítulo 6 y el capítulo XV 5, donde la ironía sobre la esclavitud es tan fina que hay que leerla dos veces."),
        leer("Montesquieu", "Cartas persas, 11 a 14", "La historia de los trogloditas: un pueblo que se destruye por egoísmo y otro que se cansa de ser virtuoso."),
        leer("Jean Starobinski", "Jean-Jacques Rousseau. La transparencia y el obstáculo", "El gran libro sobre Rousseau: toda su obra como el deseo de que entre las personas no haya velos."),
    ],
    # 60 · Rousseau II y la Ilustración escocesa
    60: [
        leer("Jean-Jacques Rousseau", "El contrato social, libros I y II", "Capítulos cortos y apretados. Anotá cada vez que aparece la voluntad general, porque no siempre dice lo mismo."),
        leer("Jean-Jacques Rousseau", "Emilio, libro I y la «Profesión de fe del vicario saboyano» (libro IV)", "La crianza y la religión natural. Por la segunda quemaron el libro en París y en Ginebra."),
        leer("Adam Smith", "La teoría de los sentimientos morales", "Los primeros capítulos de la parte I, sobre la simpatía, y los de la parte III sobre la conciencia. Cambia lo que creés saber del padre de la economía."),
        leer("Isaiah Berlin", "La traición de la libertad", "El capítulo sobre Rousseau: la acusación de que «obligar a ser libre» abre la puerta al despotismo. Contestásela con el texto en la mano."),
    ],
    # 61 · Los derechos y la revolución
    61: [
        leer("Mary Wollstonecraft", "Vindicación de los derechos de la mujer", "La introducción y los capítulos 1 a 5; en el quinto le contesta a Rousseau con nombre y apellido."),
        leer("Olympe de Gouges", "Declaración de los derechos de la mujer y de la ciudadana", "Entera, al lado de la de 1789, artículo por artículo: son pocas páginas."),
        leer("Edmund Burke y Thomas Paine", "Reflexiones sobre la Revolución en Francia; Los derechos del hombre", "Leé la primera mitad de Burke y la primera parte de Paine: es una discusión, y por separado se pierde."),
        leer("Olaudah Equiano", "Narración de la vida de Olaudah Equiano, el Africano", "Los primeros capítulos, con la infancia, el secuestro y el barco. Después, cómo compró su propia libertad."),
        leer("C. L. R. James", "Los jacobinos negros", "La revolución de Haití contada por un historiador de Trinidad: los derechos del hombre tomados en serio por los esclavos."),
    ],
    # 62 · Kant I
    62: [
        leer("Immanuel Kant", "Prolegómenos a toda metafísica futura", "El prólogo y las dos primeras partes. Kant lo escribió para los que no podían con la *Crítica*: aprovechalo."),
        leer("Immanuel Kant", "Crítica de la razón pura", "El prólogo a la segunda edición, la introducción y la estética trascendental. Mario Caimi la tradujo en la Argentina con muy buenas notas."),
        leer("Otfried Höffe", "Immanuel Kant", "Una presentación de todo Kant, ordenada y sobria. Sirve para estas tres semanas."),
        leer("Manuel García Morente", "La filosofía de Kant", "Una introducción en castellano claro, de alguien que además lo tradujo."),
    ],
    # 63 · Kant II
    63: [
        leer("Immanuel Kant", "Crítica de la razón pura, dialéctica trascendental", "Las antinomias (A426-461 / B454-489), con la tesis y la antítesis enfrentadas página a página, y la crítica a las pruebas de Dios."),
        leer("Immanuel Kant", "Prolegómenos, §§ 40 a 60", "El mismo recorrido (el alma, el mundo, Dios y los límites de la razón) en versión corta. Si te perdés en la *Crítica*, volvé acá."),
        leer("P. F. Strawson", "Los límites del sentido", "Separa lo que cree vivo en Kant de lo que cree muerto. Es difícil, pero enseña a discutir con un clásico."),
        leer("Heinrich Heine", "Sobre la historia de la religión y de la filosofía en Alemania", "El tercer libro: un poeta cuenta cómo el puntual profesor Kant le cortó la cabeza al deísmo y después le tuvo lástima a su sirviente."),
    ],
    # 64 · Kant III
    64: [
        leer("Immanuel Kant", "Fundamentación de la metafísica de las costumbres", "Las secciones I y II enteras: unas sesenta páginas que cambiaron la ética. La III es para la segunda lectura."),
        leer("Immanuel Kant", "«Respuesta a la pregunta: ¿qué es la Ilustración?» (1784)", "Entero: son diez páginas, y es el Kant más fácil de leer."),
        leer("Immanuel Kant", "«Sobre un presunto derecho a mentir por filantropía» (1797)", "El caso del asesino en la puerta, defendido por Kant hasta el final. Leelo y decidí si es el imperativo o su autor el que falla."),
        leer("Christine Korsgaard", "La creación del reino de los fines", "El ensayo sobre el derecho a mentir: una kantiana de hoy busca cómo contestarle al asesino sin abandonar a Kant."),
        leer("Michael Sandel", "Justicia. ¿Hacemos lo que debemos?", "El capítulo sobre Kant, con casos actuales. Es el más accesible de la lista."),
    ],
}
