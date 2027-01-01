# -*- coding: utf-8 -*-
"""Los pensadores de las semanas 1 a 64 (primer ciclo).

Un autor que trabaja varias semanas es una constante: la misma ficha en todas.
Los años con dudas llevan el número aproximado, y la duda se dice en la línea.
"""
from ej import pensador

GR = "Grecia y Roma"
EU = "Europa"
TE = "Teología cristiana"
IS = "Islam"
JU = "Judaísmo"
CH = "China"
IN = "India"
AL = "América Latina y el Caribe"

# ---------------------------------------------------------------- los que vuelven
SOCRATES = pensador("Sócrates", -470, -399, "Atenas", GR,
                    "No escribió nada: preguntaba en la calle «¿qué es?» hasta que el otro descubría que no sabía, y Atenas lo condenó a muerte por eso.")
PLATON = pensador("Platón", -428, -348, "Atenas", GR,
                  "Lo que vemos cambia y engaña; lo que se puede saber de verdad son las Ideas, y el que las vio tiene que volver a la caverna.")
ARISTOTELES = pensador("Aristóteles", -384, -322, "Estagira y Atenas", GR,
                       "Bajó las Ideas a las cosas: para entender algo hay que decir de qué está hecho, qué es, qué lo produjo y para qué es.")
PORFIRIO = pensador("Porfirio", 234, 305, "Tiro y Roma", GR,
                    "Ordenó los escritos de Plotino y dejó sin contestar tres preguntas sobre géneros y especies que la Edad Media discutió durante siglos.")
AGUSTIN = pensador("Agustín de Hipona", 354, 430, "Tagaste e Hipona (hoy Argelia)", TE,
                   "Buscó a Dios adentro de sí mismo y ahí encontró también el tiempo, la memoria y una voluntad que no logra querer del todo lo que quiere.")
TOMAS = pensador("Tomás de Aquino", 1225, 1274, "Italia y París", TE,
                 "Leyó a Aristóteles como aliado de la fe: la razón llega sola hasta que Dios existe y hasta la ley natural; el resto lo da la revelación.")
DESCARTES = pensador("René Descartes", 1596, 1650, "Francia y Holanda", EU,
                     "Dudó de todo a propósito para encontrar algo firme, y lo encontró en el acto mismo de dudar: si pienso, existo.")
ARNAULD = pensador("Antoine Arnauld", 1612, 1694, "Francia", EU,
                   "Le marcó a Descartes el círculo (Dios garantiza la evidencia que prueba a Dios) y escribió con Nicole la *Lógica de Port-Royal*.")
SPINOZA = pensador("Baruch Spinoza", 1632, 1677, "Ámsterdam y La Haya", EU,
                   "Hay una sola sustancia, Dios o la naturaleza, y ser libre no es escapar de la necesidad: es entenderla.")
LOCKE = pensador("John Locke", 1632, 1704, "Inglaterra", EU,
                 "La mente empieza en blanco y se llena de experiencia; el gobierno empieza por consentimiento y se pierde si traiciona la confianza.")
HUME = pensador("David Hume", 1711, 1776, "Escocia", EU,
                "Buscó la impresión de la causa, del yo y del deber, y en su lugar encontró costumbre, un haz de percepciones y sentimientos.")
ROUSSEAU = pensador("Jean-Jacques Rousseau", 1712, 1778, "Ginebra y Francia", EU,
                    "La desigualdad entre los hombres se hizo en la historia y no está en la naturaleza; solo es legítima la ley que un pueblo se da a sí mismo.")
KANT = pensador("Immanuel Kant", 1724, 1804, "Königsberg", EU,
                "Conocemos las cosas según las formas que nuestra mente les pone, y obramos bien cuando nos damos una ley que valdría para todos.")

PENSADORES = {
    # 1 · ¿Qué es la filosofía?
    1: [SOCRATES, PLATON, ARISTOTELES],
    # 2 · Los milesios, Pitágoras y Jenófanes
    2: [
        pensador("Tales de Mileto", -624, -546, "Mileto", GR,
                 "Dijo que todo viene del agua: más que la respuesta, importa que buscara el principio en la naturaleza y no en un relato de dioses."),
        pensador("Anaximandro", -610, -546, "Mileto", GR,
                 "Si todo saliera del agua, el fuego no existiría: el principio tiene que ser algo sin límite ni cualidad propia, el *ápeiron*."),
        pensador("Anaxímenes", -585, -525, "Mileto", GR,
                 "Propuso el aire y, sobre todo, un mecanismo: al condensarse y enrarecerse, una sola cosa puede volverse todas."),
        pensador("Pitágoras", -570, -495, "Samos y Crotona", GR,
                 "Fundó una comunidad que buscaba en los números la armonía del mundo y del alma; como no quedó nada escrito por él, cuesta separarlo de sus discípulos."),
        pensador("Jenófanes de Colofón", -570, -475, "Colofón y el sur de Italia", GR,
                 "Si los bueyes pudieran dibujar, sus dioses serían bueyes: el primero que criticó a los dioses hechos a imagen de sus fieles."),
    ],
    # 3 · Heráclito, Parménides, Zenón y los atomistas
    3: [
        pensador("Heráclito", -535, -475, "Éfeso", GR,
                 "El río sigue siendo el mismo porque sus aguas cambian: hay una medida, el *lógos*, en la tensión de los contrarios."),
        pensador("Parménides", -515, -450, "Elea, sur de Italia", GR,
                 "De lo que no es no se puede ni hablar; por eso lo que es no nace, no muere ni cambia, digan lo que digan los ojos."),
        pensador("Zenón de Elea", -490, -430, "Elea, sur de Italia", GR,
                 "Defendió a Parménides aceptando por un momento lo que decían los otros: si hay movimiento, Aquiles nunca alcanza a la tortuga."),
        pensador("Empédocles", -495, -435, "Agrigento, Sicilia", GR,
                 "Cuatro raíces (fuego, aire, agua y tierra) que el Amor junta y el Odio separa: nada nace ni muere del todo, solo se mezcla."),
        pensador("Anaxágoras", -500, -428, "Clazómenas y Atenas", GR,
                 "En cada cosa hay una porción de todas, y una inteligencia, el *noûs*, puso la mezcla en movimiento."),
        pensador("Demócrito", -460, -370, "Abdera", GR,
                 "Lo dulce y lo amargo existen por convención; en realidad hay átomos y vacío."),
    ],
    # 4 · Lógica I
    4: [
        pensador("Lewis Carroll", 1832, 1898, "Oxford", EU,
                 "El autor de *Alicia* enseñaba lógica, y mostró con una tortuga terca que una regla de inferencia no es una premisa más."),
        pensador("Charles Sanders Peirce", 1839, 1914, "Estados Unidos", "Estados Unidos y Canadá",
                 "Le puso nombre a la abducción, el salto de un hecho raro a la hipótesis que lo volvería normal, y fundó el pragmatismo."),
    ],
    # 5 · La India antigua
    5: [
        pensador("Buda (Siddhartha Gautama)", -563, -483, "Nepal y norte de la India", IN,
                 "Buscó debajo de los cambios un yo que durara y no lo encontró: soltar esa ilusión es soltar el sufrimiento. Las fechas son las tradicionales; muchos estudiosos lo ubican casi un siglo después."),
        pensador("Mahavira", -599, -527, "Norte de la India", IN,
                 "Llevó la no violencia hasta el insecto y la discusión hasta el otro: cada punto de vista ve un lado de la cosa. Las fechas son las de la tradición jainista; pudo vivir un siglo más tarde."),
    ],
    # 6 · China antigua
    6: [
        pensador("Confucio", -551, -479, "Lu (Shandong)", CH,
                 "Uno se hace humano practicando con los otros, en los gestos y ritos de todos los días; la nobleza es de conducta y no de cuna."),
        pensador("Laozi", -571, -471, "Zhou", CH,
                 "Lo blando le gana a lo duro, y gobierna mejor el que menos fuerza las cosas. Es una figura legendaria: las fechas son de la tradición y el libro que lleva su nombre es posterior."),
        pensador("Mozi", -470, -391, "Lu o Song", CH,
                 "Querer solo a los propios es la raíz de las guerras: hay que cuidar a todos por igual y medir cada costumbre por el bien que hace. Fechas aproximadas."),
        pensador("Mencio", -372, -289, "Zou (Shandong)", CH,
                 "Cualquiera que vea a un nene a punto de caer en un pozo se sobresalta: en ese brote de compasión está la bondad humana."),
        pensador("Zhuangzi", -369, -286, "Song", CH,
                 "Soñó que era una mariposa y al despertar no supo quién soñaba a quién: ningún punto de vista es el centro. Fechas aproximadas."),
        pensador("Huizi (Hui Shi)", -370, -310, "Song y Wei", CH,
                 "El amigo lógico con el que Zhuangzi discutía: ¿cómo sabés que los peces son felices, si no sos un pez? Sus escritos se perdieron y las fechas son aproximadas."),
        pensador("Xunzi", -310, -235, "Zhao, Qi y Chu", CH,
                 "Contra Mencio: nacemos torcidos, como la madera curva, y nos enderezan los ritos, los maestros y el esfuerzo. Fechas inciertas."),
        pensador("Han Feizi", -280, -233, "Han", CH,
                 "Un Estado no puede esperar a tener gobernantes virtuosos: necesita leyes públicas, premios, castigos y control de los funcionarios."),
    ],
    # 7 · Los sofistas
    7: [
        pensador("Protágoras", -490, -420, "Abdera y Atenas", GR,
                 "El hombre es medida de todas las cosas: el viento es frío para el que tiene frío, y sobre cada asunto se puede argumentar a favor y en contra."),
        pensador("Gorgias", -483, -375, "Leontinos, Sicilia", GR,
                 "La palabra actúa sobre el alma como una droga sobre el cuerpo: por eso Helena, si la persuadieron, no tuvo la culpa."),
        pensador("Trasímaco", -459, -400, "Calcedonia y Atenas", GR,
                 "Lo justo es lo que le conviene al que manda: el desafío que Platón necesita diez libros para contestar. Fechas aproximadas."),
        PLATON,
    ],
    # 8 · Sócrates
    8: [
        SOCRATES,
        PLATON,
        pensador("Jenofonte", -430, -354, "Atenas", GR,
                 "Soldado y escritor, dejó otro Sócrates, más consejero y menos inquietante que el de Platón: por eso existe el problema socrático."),
    ],
    # 9-12 · Platón
    9: [PLATON],
    10: [PLATON],
    11: [PLATON],
    12: [PLATON],
    # 14-19 · Aristóteles
    14: [ARISTOTELES],
    15: [ARISTOTELES],
    16: [ARISTOTELES],
    17: [ARISTOTELES],
    18: [ARISTOTELES],
    19: [ARISTOTELES],
    # 20 · Cínicos y cirenaicos
    20: [
        pensador("Antístenes", -445, -365, "Atenas", GR,
                 "Aprendió de Sócrates que la virtud alcanza para ser feliz, y agregó que se consigue con esfuerzo y no con discursos."),
        pensador("Diógenes de Sinope", -412, -323, "Sinope, Atenas y Corinto", GR,
                 "Vivió en una tinaja para probar cuánto de lo que creemos necesario es pura costumbre, y se declaró ciudadano del mundo."),
        pensador("Crates de Tebas", -365, -285, "Tebas y Atenas", GR,
                 "Regaló su fortuna y se hizo cínico; entraba en cualquier casa a reconciliar familias, y fue maestro de Zenón, el primer estoico."),
        pensador("Hiparquia", -350, -280, "Maronea y Atenas", GR,
                 "Eligió la vida cínica contra su familia y defendió en un banquete el tiempo que le dedicaba a la filosofía en vez de al telar. Fechas aproximadas."),
        pensador("Aristipo de Cirene", -435, -355, "Cirene (hoy Libia) y Atenas", GR,
                 "El bien es el placer de ahora, siempre que lo tengas vos a él y no él a vos."),
        pensador("Diógenes Laercio", 180, 240, "Lugar desconocido", GR,
                 "No fue un gran filósofo, sino el que juntó vidas, dichos y listas de libros: sin él sabríamos muy poco de los cínicos y de Epicuro. De su vida no se sabe casi nada, y las fechas son aproximadas."),
    ],
    # 21 · Epicuro
    21: [
        pensador("Epicuro", -341, -270, "Samos y Atenas", GR,
                 "El placer más alto es que no duela el cuerpo ni se inquiete el alma, y para eso alcanza con poco: pan, agua y amigos."),
        pensador("Lucrecio", -99, -55, "Roma", GR,
                 "Puso los átomos de Epicuro en un poema latino para curar a sus lectores del miedo a los dioses y a la muerte."),
    ],
    # 22 · Los estoicos griegos
    22: [
        pensador("Zenón de Citio", -334, -262, "Chipre y Atenas", GR,
                 "Un comerciante que, según la tradición, llegó a la filosofía por un naufragio; enseñó bajo un pórtico a vivir de acuerdo con la naturaleza."),
        pensador("Cleantes", -330, -230, "Aso y Atenas", GR,
                 "Regaba jardines de noche para poder estudiar de día, y le escribió a Zeus un himno que es también una física: todo obedece a la razón del mundo."),
        pensador("Crisipo", -280, -206, "Solos y Atenas", GR,
                 "Hizo de la Estoa un sistema: inventó una lógica de proposiciones y mostró que el destino no vuelve inútil llamar al médico."),
    ],
    # 23 · El estoicismo en Roma
    23: [
        pensador("Panecio", -185, -109, "Rodas y Roma", GR,
                 "Llevó la Estoa a los romanos y cambió la pregunta: menos el sabio perfecto y más lo que debe hacer cualquiera que está en camino."),
        pensador("Posidonio", -135, -51, "Apamea y Rodas", GR,
                 "Midió la Tierra, estudió las mareas y corrigió a Crisipo: las pasiones no son solo juicios, hay en el alma una parte que no razona."),
        pensador("Cicerón", -106, -43, "Roma", GR,
                 "Le dio a la filosofía sus palabras latinas y sostuvo que hay una ley anterior a las leyes escritas, igual en Roma y en Atenas."),
        pensador("Séneca", -4, 65, "Córdoba y Roma", GR,
                 "La vida no es corta: la gastamos. Lo escribió uno de los hombres más ricos de Roma, consejero de Nerón, que terminó ordenándole morir."),
        pensador("Epicteto", 50, 135, "Hierápolis, Roma y Nicópolis", GR,
                 "Fue esclavo y enseñó a separar lo que depende de vos de lo que no: ahí empieza la libertad."),
        pensador("Marco Aurelio", 121, 180, "Roma", GR,
                 "Emperador en campaña, se escribía de noche recordatorios para no creerse más que los demás ni perder el tiempo."),
    ],
    # 24 · Los escépticos
    24: [
        pensador("Pirrón", -360, -270, "Elis", GR,
                 "Viajó a la India con Alejandro y volvió sin opiniones: si las cosas no se dejan decidir, soltá el juicio y viene la calma."),
        pensador("Arcesilao", -316, -241, "Pitane y Atenas", GR,
                 "Hizo escéptica a la Academia de Platón: ninguna impresión trae una marca que la distinga de una falsa."),
        pensador("Carnéades", -214, -129, "Cirene y Atenas", GR,
                 "Defendió la justicia un día y la atacó al siguiente ante los romanos; para vivir, decía, alcanza con lo probable."),
        pensador("Enesidemo", -80, -10, "Cnoso y Alejandría", GR,
                 "Rompió con una Academia que le parecía demasiado segura y ordenó los diez modos de suspender el juicio. Fechas muy inciertas, del siglo I a. C."),
        pensador("Sexto Empírico", 160, 210, "Lugar incierto", GR,
                 "Médico que guardó todo el arsenal escéptico: a cada argumento se le opone otro igual de fuerte. Fechas aproximadas."),
    ],
    # 25 · Plotino y el neoplatonismo
    25: [
        pensador("Plotino", 205, 270, "Egipto y Roma", GR,
                 "Todo rebosa de lo Uno como la luz del sol, y pensar es el camino de vuelta: hay que esculpir la propia alma hasta verlo."),
        PORFIRIO,
        pensador("Jámblico", 245, 325, "Calcis de Siria", GR,
                 "Contra Porfirio, pensó que la razón sola no llega a lo divino: hacen falta también los ritos."),
        pensador("Hipatia", 360, 415, "Alejandría", GR,
                 "Enseñó matemática y filosofía a paganos y cristianos, y la mató una turba de cristianos en medio de una pelea por el poder en la ciudad. No se sabe bien cuándo nació."),
        pensador("Proclo", 412, 485, "Constantinopla y Atenas", GR,
                 "Le dio al neoplatonismo forma de teoremas: todo efecto permanece en su causa, sale de ella y vuelve a ella."),
    ],
    # 27 · Fe y razón: los primeros cristianos
    27: [
        pensador("Filón de Alejandría", -20, 50, "Alejandría", JU,
                 "Leyó la Torá con Platón en la mano: Dios crea por medio de su Logos, y el relato sagrado esconde una filosofía."),
        pensador("Pablo de Tarso", 5, 65, "Tarso y el Mediterráneo", TE,
                 "Predicó un Dios crucificado, locura para los griegos, y dijo que en Cristo ya no hay judío ni griego, esclavo ni libre. Fechas aproximadas."),
        pensador("Justino", 100, 165, "Nablus y Roma", TE,
                 "Siguió vestido de filósofo después de convertirse: quien vivió según la razón, como Sócrates, ya tenía una semilla del Logos."),
        pensador("Celso", 130, 200, "Quizás Alejandría o Roma", GR,
                 "El primer pagano que estudió a los cristianos para refutarlos. Su libro solo se conoce por la respuesta de Orígenes, y sus fechas se suponen por ella."),
        pensador("Clemente de Alejandría", 150, 215, "Alejandría", TE,
                 "La filosofía fue para los griegos lo que la Ley para los judíos: una maestra que los preparaba para Cristo."),
        pensador("Tertuliano", 160, 220, "Cartago (hoy Túnez)", TE,
                 "Preguntó qué tenía que ver Atenas con Jerusalén con toda la retórica que había aprendido de los paganos."),
        pensador("Orígenes", 185, 254, "Alejandría y Cesarea", TE,
                 "Armó el primer gran sistema de teología cristiana y esperaba que al final todas las almas volvieran a Dios; después de muerto lo condenaron."),
    ],
    # 28 · Agustín I
    28: [
        AGUSTIN,
        pensador("Pelagio", 354, 420, "Britania, Roma y el Mediterráneo", TE,
                 "Si Dios manda ser bueno, es que podemos serlo: su confianza en la voluntad obligó a Agustín a pensar la gracia. Fechas aproximadas."),
    ],
    # 29 · Agustín II
    29: [AGUSTIN],
    # 30 · Boecio, el Pseudo-Dionisio y Eriúgena
    30: [
        pensador("Boecio", 480, 524, "Roma y Pavía", GR,
                 "Condenado a muerte, imaginó que la Filosofía lo visitaba en la celda, y pensó allí cómo Dios puede verlo todo sin obligar a nadie."),
        pensador("Pseudo-Dionisio", 470, 530, "Quizás Siria", TE,
                 "Firmó con el nombre de un discípulo de Pablo y enseñó a hablar de Dios negando: ni siquiera «ser» le queda bien. No se sabe quién fue; escribió hacia el año 500."),
        pensador("Juan Escoto Eriúgena", 815, 877, "Irlanda y la corte franca", TE,
                 "Tradujo a Dionisio del griego y pensó la naturaleza como un viaje completo: todo sale de Dios y todo vuelve a él."),
    ],
    # 31 · Anselmo
    31: [
        pensador("Anselmo de Canterbury", 1033, 1109, "Aosta, Bec y Canterbury", TE,
                 "Quiso probar que Dios existe con una sola idea: si es lo mayor que se puede pensar, no puede estar solo en la cabeza."),
        pensador("Gaunilo", 1000, 1083, "Marmoutier, Francia", TE,
                 "Monje y creyente, defendió al ateo: con ese argumento también existiría la isla perdida más perfecta de todas. Las fechas son conjeturas; le contestó a Anselmo hacia 1078."),
        TOMAS,
        DESCARTES,
        KANT,
    ],
    # 32 · La querella de los universales
    32: [
        PORFIRIO,
        pensador("Roscelino de Compiègne", 1050, 1120, "Francia", EU,
                 "Solo hay cosas singulares, y los universales son sonidos. Lo sabemos por sus enemigos: de él quedó apenas una carta."),
        pensador("Guillermo de Champeaux", 1070, 1121, "París", EU,
                 "Sostuvo que una misma humanidad está entera en cada hombre, hasta que un alumno, Abelardo, le hizo cambiar la teoría a fuerza de objeciones."),
        pensador("Pedro Abelardo", 1079, 1142, "Bretaña y París", EU,
                 "El universal no es una cosa: es una palabra que significa, y se apoya en que Sócrates y Platón coinciden en ser hombres."),
        pensador("Eloísa", 1100, 1164, "París y el Paracleto", EU,
                 "Prefería ser amante antes que esposa, porque el amor no se compra con un contrato, y sostuvo que a una acción la juzga la intención."),
    ],
    # 33 · La filosofía en el islam I
    33: [
        pensador("Hunayn ibn Ishaq", 809, 873, "Hira y Bagdad", IS,
                 "Médico cristiano que tradujo a Galeno y a los griegos por el sentido y no palabra por palabra: sin su taller no habría filosofía en árabe."),
        pensador("al-Kindi", 801, 870, "Kufa y Bagdad", IS,
                 "No hay que avergonzarse de tomar la verdad de donde venga, aunque venga de pueblos lejanos: así presentó a los griegos en árabe."),
        pensador("al-Farabi", 870, 950, "Asia central, Bagdad y Damasco", IS,
                 "La religión dice con imágenes lo que la filosofía demuestra, y la mejor ciudad la gobierna quien domina las dos lenguas."),
        pensador("Avicena", 980, 1037, "Bujará e Irán", IS,
                 "Imaginó a un hombre flotando sin sentir nada que igual sabe que existe, y separó lo que una cosa es de que exista."),
    ],
    # 34 · La filosofía en el islam II
    34: [
        pensador("al-Ghazali", 1058, 1111, "Tus y Bagdad", IS,
                 "Vemos que el algodón arde con el fuego, no que arda por el fuego: refutó a los filósofos con sus propias armas."),
        pensador("Averroes", 1126, 1198, "Córdoba y Marrakech", IS,
                 "Juez y comentador de Aristóteles, defendió que la ley misma manda filosofar, porque la verdad no contradice a la verdad."),
        pensador("Ibn Jaldún", 1332, 1406, "Túnez y El Cairo", IS,
                 "Buscó las leyes de la historia: la cohesión del grupo levanta una dinastía y la comodidad del palacio la gasta en pocas generaciones."),
    ],
    # 35 · La filosofía judía medieval
    35: [
        pensador("Saadia Gaón", 882, 942, "Egipto y Bagdad", JU,
                 "La razón puede llegar a lo que enseña la Torá, pero tarda; la revelación se lo da desde el principio también al que no filosofa."),
        pensador("Ibn Gabirol", 1021, 1058, "Málaga y Zaragoza", JU,
                 "Poeta en hebreo y filósofo en árabe: hasta los ángeles tienen materia. Los latinos lo leyeron como Avicebrón sin saber que era judío."),
        pensador("Yehudá Halevi", 1075, 1141, "Al-Ándalus y Egipto", JU,
                 "Al rey de los jázaros no lo convence el Dios de los filósofos, que no conoce a nadie, sino el que sacó a un pueblo de Egipto."),
        pensador("Maimónides", 1138, 1204, "Córdoba y El Cairo", JU,
                 "De Dios solo podés decir lo que no es: cada negación acerca un poco más que un elogio."),
    ],
    # 36 · Tomás de Aquino I
    36: [
        TOMAS,
        pensador("Alberto Magno", 1200, 1280, "Colonia y París", TE,
                 "Maestro de Tomás: quiso explicarles a los latinos todo Aristóteles y miró plantas y animales por su cuenta."),
        pensador("Siger de Brabante", 1240, 1284, "París", EU,
                 "Enseñó a Aristóteles hasta donde la razón lo llevara, aunque chocara con la fe, y por eso lo acusaron de averroísta. Fechas aproximadas."),
    ],
    # 37 · Tomás de Aquino II
    37: [TOMAS],
    # 38 · Duns Escoto, Ockham y el fin de la escolástica
    38: [
        pensador("Juan Duns Escoto", 1266, 1308, "Escocia, Oxford, París y Colonia", TE,
                 "Cada cosa tiene algo que la hace esta y no otra; y la voluntad es libre incluso frente a lo que el intelecto le muestra."),
        pensador("Guillermo de Ockham", 1287, 1347, "Oxford, Aviñón y Múnich", EU,
                 "Solo hay cosas singulares: el universal es un signo en la mente, y no hay que suponer más entidades que las necesarias."),
        pensador("Juan Buridán", 1300, 1360, "París", EU,
                 "La piedra sigue volando por el ímpetu que le dio la mano; el burro que lleva su nombre no aparece en sus libros."),
        pensador("Maestro Eckhart", 1260, 1328, "Turingia, Estrasburgo y Colonia", TE,
                 "Hay que soltar todo, hasta la idea que tenés de Dios, para que Dios nazca en el fondo del alma."),
        pensador("Christine de Pizan", 1364, 1430, "Venecia y París", EU,
                 "Viuda que vivió de su pluma: si las mujeres saben menos, escribió, es porque no las mandan a la escuela."),
    ],
    # 40 · El humanismo renacentista
    40: [
        pensador("Francesco Petrarca", 1304, 1374, "Arezzo, Aviñón y Padua", EU,
                 "¿Para qué saber todo sobre los animales si no sabés vivir? Buscó la respuesta en Cicerón y en Agustín y no en las escuelas."),
        pensador("Nicolás de Cusa", 1401, 1464, "Cusa y Roma", TE,
                 "El saber se acerca a la verdad como el polígono al círculo, sin llegar nunca: saber eso ya es una forma de saber."),
        pensador("Lorenzo Valla", 1407, 1457, "Roma y Nápoles", EU,
                 "Probó por el latín que usaba que la *Donación de Constantino*, base del poder terrenal del papa, era falsa."),
        pensador("Marsilio Ficino", 1433, 1499, "Florencia", EU,
                 "Puso a Platón entero en latín y vio en el alma humana el nudo que ata el mundo de los cuerpos con el de Dios."),
        pensador("Giovanni Pico della Mirandola", 1463, 1494, "Mirandola y Florencia", EU,
                 "Todas las criaturas recibieron un lugar fijo menos nosotros: ser humano es tener que elegir qué ser."),
        pensador("Erasmo de Rotterdam", 1466, 1536, "Países Bajos y Basilea", EU,
                 "Le dio la palabra a la Locura para reírse de teólogos y príncipes, y defendió contra Lutero que la voluntad algo puede."),
        pensador("Tomás Moro", 1478, 1535, "Londres", EU,
                 "Imaginó una isla sin propiedad privada para que se viera la injusticia de Inglaterra, y murió por no jurar contra su conciencia."),
        pensador("Martín Lutero", 1483, 1546, "Wittenberg", TE,
                 "Nadie se salva por lo que hace, sino por la fe; y la voluntad, frente a Dios, no es libre: ahí rompió con Erasmo."),
    ],
    # 41 · Maquiavelo
    41: [
        pensador("Nicolás Maquiavelo", 1469, 1527, "Florencia", EU,
                 "Miró cómo se gana y se pierde el poder de hecho y no como debería ser, y prefirió las repúblicas donde el pueblo se pelea con los nobles."),
    ],
    # 42 · La conquista y la Escuela de Salamanca
    42: [
        pensador("Antonio de Montesinos", 1475, 1540, "La Española (Santo Domingo)", AL,
                 "En 1511 les preguntó desde el púlpito a los encomenderos: «¿Estos no son hombres?». La fecha de nacimiento es aproximada."),
        pensador("Bartolomé de las Casas", 1484, 1566, "Sevilla, el Caribe y Chiapas", AL,
                 "Tuvo indios en encomienda, renunció a ellos y pasó medio siglo probando que la conquista era injusta y que la fe solo se propone."),
        pensador("Francisco de Vitoria", 1483, 1546, "Salamanca", TE,
                 "Los indios eran dueños de sus tierras y el descubrimiento no da ningún derecho; aun así, dejó títulos que servían para justificar la guerra."),
        pensador("Juan Ginés de Sepúlveda", 1490, 1573, "Córdoba y Valladolid", EU,
                 "Usó la esclavitud natural de Aristóteles para defender la guerra contra los indios: el ejemplo de para qué puede servir un clásico."),
        pensador("Domingo de Soto", 1494, 1560, "Segovia y Salamanca", TE,
                 "Resumió para los jueces la disputa de Valladolid y negó que el emperador fuera dueño del mundo."),
        pensador("Francisco Suárez", 1548, 1617, "Granada, Salamanca y Coímbra", TE,
                 "Dios le da el poder a la comunidad entera, y esta se lo pasa al rey: ningún rey lo recibe directo del cielo."),
        pensador("Felipe Guamán Poma de Ayala", 1535, 1616, "Ayacucho, Perú", "Abya Yala",
                 "Le escribió al rey más de mil páginas con dibujos para contarle la conquista desde los Andes y proponerle otro gobierno. Fechas aproximadas."),
    ],
    # 43 · Montaigne
    43: [
        pensador("Michel de Montaigne", 1533, 1592, "Burdeos", EU,
                 "Se tomó a sí mismo como tema, probó cada certeza en la balanza y preguntó quiénes eran los bárbaros, si los caníbales o nosotros."),
        pensador("Francisco Sanches", 1550, 1623, "Galicia o Portugal, y Toulouse", EU,
                 "Médico que tituló su libro *Que nada se sabe*: saber sería conocer una sola cosa a la perfección, y no podemos. Se discute dónde nació."),
        pensador("Pierre Charron", 1541, 1603, "París, Burdeos y Condom", EU,
                 "Puso en orden las dudas de su amigo Montaigne y separó dos cosas que iban juntas: se puede ser honrado sin que lo mande la religión."),
    ],
    # 44 · La revolución científica
    44: [
        pensador("Nicolás Copérnico", 1473, 1543, "Frombork, Polonia", EU,
                 "Puso el Sol en el centro para que las cuentas del cielo formaran un sistema, y sacó de ahí a la Tierra."),
        pensador("Francis Bacon", 1561, 1626, "Londres", EU,
                 "Antes de preguntarle a la naturaleza hay que limpiar la mente de sus ídolos: el deseo, la costumbre, las palabras, los sistemas."),
        pensador("Galileo Galilei", 1564, 1642, "Pisa, Padua y Florencia", EU,
                 "El libro de la naturaleza está escrito en matemática; los colores y los sabores los ponemos nosotros."),
        pensador("Johannes Kepler", 1571, 1630, "Praga y Linz", EU,
                 "Por no perdonarse un error de ocho minutos de arco en la órbita de Marte, abandonó los círculos y encontró la elipse."),
        pensador("Isaac Newton", 1642, 1727, "Cambridge y Londres", EU,
                 "La misma ley mueve la piedra que cae y la Luna que no cae; por qué hay gravedad, no lo sabía, y lo dijo."),
    ],
    # 45 · Hobbes
    45: [
        pensador("Thomas Hobbes", 1588, 1679, "Inglaterra y París", EU,
                 "Sin un poder que asuste a todos, todos se asustan entre sí: de ese miedo sale el pacto que crea al soberano."),
    ],
    # 46-47 · Descartes
    46: [DESCARTES],
    47: [
        DESCARTES,
        pensador("Isabel de Bohemia", 1618, 1680, "La Haya y Herford", EU,
                 "Le preguntó a Descartes cómo un alma sin extensión puede mover un cuerpo, y no se conformó con sus respuestas."),
        ARNAULD,
    ],
    # 48 · Pascal
    48: [
        pensador("Blaise Pascal", 1623, 1662, "Clermont y París", EU,
                 "Somos un junco, lo más débil que hay, pero un junco que piensa; y sobre Dios, donde la razón no decide, hay que apostar."),
        ARNAULD,
    ],
    # 49-50 · Spinoza
    49: [SPINOZA],
    50: [SPINOZA],
    # 51 · Leibniz
    51: [
        pensador("Gottfried Wilhelm Leibniz", 1646, 1716, "Leipzig y Hannover", EU,
                 "El mundo está hecho de puntos de vista sin ventanas que Dios afinó de antemano, y nada pasa sin una razón."),
        pensador("Samuel Clarke", 1675, 1729, "Londres", EU,
                 "Defendió por carta el espacio absoluto de Newton y la libertad de Dios de elegir sin motivo contra Leibniz, que murió en plena discusión."),
    ],
    # 53-54 · Locke
    53: [
        LOCKE,
        pensador("William Molyneux", 1656, 1698, "Dublín", EU,
                 "Le hizo a Locke una pregunta que todavía se investiga: ¿un ciego que recupera la vista distingue al mirar un cubo de una esfera?"),
    ],
    54: [
        LOCKE,
        pensador("Robert Filmer", 1588, 1653, "Kent, Inglaterra", EU,
                 "Los reyes heredan el poder de padre que Dios le dio a Adán: Locke dedicó un tratado entero a refutarlo."),
    ],
    # 55 · Berkeley
    55: [
        pensador("George Berkeley", 1685, 1753, "Irlanda", EU,
                 "La mesa existe, pero no hay una materia escondida detrás de lo que ves y tocás: ser es ser percibido, y Dios nunca cierra los ojos."),
    ],
    # 56-57 · Hume
    56: [HUME],
    57: [HUME],
    # 58 · La Ilustración francesa
    58: [
        pensador("Voltaire", 1694, 1778, "París y Ferney", EU,
                 "Usó la risa y la fama contra el fanatismo, y logró que se rehabilitara a Jean Calas, ejecutado por un crimen que no había cometido."),
        pensador("Émilie du Châtelet", 1706, 1749, "París, Cirey y Lunéville", EU,
                 "Buscó en Leibniz los fundamentos que le faltaban a la física de Newton, y su traducción de los *Principia* sigue siendo la francesa clásica."),
        pensador("Julien Offray de La Mettrie", 1709, 1751, "Francia, Leiden y Berlín", EU,
                 "Médico que notó con fiebre que el pensamiento se le enfermaba con el cuerpo, y concluyó que somos máquinas que sienten."),
        pensador("Denis Diderot", 1713, 1784, "Langres y París", EU,
                 "Dirigió la *Enciclopedia* durante más de veinte años y se preguntó si la materia misma no será capaz de sentir."),
        pensador("Jean le Rond d'Alembert", 1717, 1783, "París", EU,
                 "Matemático que presentó la *Enciclopedia* como un mapa de todo lo que sabemos, con sus caminos de una ciencia a otra."),
        pensador("Paul-Henri Thiry d'Holbach", 1723, 1789, "París", EU,
                 "En su mesa se comía bien y se negaba a Dios sin rodeos: solo hay materia en movimiento, y la moral no necesita un cielo."),
        pensador("Nicolas de Condorcet", 1743, 1794, "París", EU,
                 "Pidió el voto para las mujeres y el fin de la esclavitud, y escribió escondido de la guillotina que el progreso no tiene límite."),
    ],
    # 59 · Montesquieu y Rousseau I
    59: [
        pensador("Montesquieu", 1689, 1755, "Burdeos", EU,
                 "Para que nadie abuse del poder, hay que disponer las cosas de modo que un poder frene a otro."),
        ROUSSEAU,
    ],
    # 60 · Rousseau II y la Ilustración escocesa
    60: [
        ROUSSEAU,
        pensador("Francis Hutcheson", 1694, 1746, "Irlanda y Glasgow", EU,
                 "Así como la vista capta el color, un sentido moral aprueba la bondad aunque no ganemos nada con ella."),
        pensador("Adam Smith", 1723, 1790, "Escocia", EU,
                 "Antes que economista fue moralista: nos juzgamos con los ojos de un espectador imparcial que llevamos adentro."),
    ],
    # 61 · Los derechos y la revolución
    61: [
        pensador("Edmund Burke", 1729, 1797, "Dublín y Londres", EU,
                 "Una sociedad es una sociedad entre los vivos, los muertos y los que van a nacer: no se rehace de cero con una declaración."),
        pensador("Thomas Paine", 1737, 1809, "Inglaterra, Estados Unidos y Francia", "Estados Unidos y Canadá",
                 "Le contestó a Burke que los muertos no pueden gobernar a los vivos: cada generación tiene los mismos derechos que la primera."),
        pensador("Olaudah Equiano", 1745, 1797, "África occidental, el Atlántico y Londres", "Diáspora africana",
                 "Compró su libertad y contó la esclavitud en primera persona, para que Inglaterra la oyera de quien la había vivido. Se discute si nació en África o en Carolina."),
        pensador("Olympe de Gouges", 1748, 1793, "Montauban y París", EU,
                 "Reescribió en femenino la Declaración de los derechos del hombre para mostrar a quiénes dejaba afuera; murió en la guillotina."),
        pensador("Mary Wollstonecraft", 1759, 1797, "Londres", EU,
                 "La razón y la virtud no tienen sexo: si educás a alguien para gustar, no te quejes de que no sepa pensar."),
    ],
    # 62-64 · Kant
    62: [KANT, HUME],
    63: [KANT],
    64: [
        KANT,
        pensador("Benjamin Constant", 1767, 1830, "Lausana y París", EU,
                 "Le discutió a Kant que haya que decirle la verdad a un asesino: nadie tiene derecho a una verdad que daña a otro."),
    ],
}
