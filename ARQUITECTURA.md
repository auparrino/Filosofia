# Cómo está hecha Ágora

Ágora es una app web estática para **leer** filosofía en el celular: sin
dependencias, sin servidor y sin compilar el código. Nació del motor de un
curso-juego de idiomas (La Via C1); desde la v0.3.0 ese motor ya no está
(la historia de git lo conserva) y la app es un lector chico en JavaScript
plano. El contenido sigue escrito en Python legible, una semana por
archivo, y un build lo convierte en los datos que lee la app.

```
docs/                     lo que publica GitHub Pages
  index.html              el caparazón: la cabecera, <main> y la barra de abajo
  js/arranque.js          antes de pintar: tema, letra y época guardados (sin parpadeo)
  js/nucleo.js            el estado, la agenda del repaso, el buscador y la copia (sin pantalla)
  js/iconos.js            los íconos
  js/camino.js            el dibujo: el paisaje de arriba, el sendero y las láminas
  js/pasos.js             las pantallas: el camino, los pasos de a una pantalla, las historias, las láminas
  js/explorar.js          las pantallas: la biblioteca (el buscador), hilos, línea de tiempo, recorridos, cuaderno
  js/lector.js            lo común y las pantallas: la semana de corrido, índice, repaso, glosario, ajustes
  escenas/eN.js           el paisaje, el camino y los pasos de la época N
  laminas/estN.js         las láminas de las semanas de la estación N, con su tono
  css/app.css             la estructura y la lectura (usa los tokens de la época)
  fonts/, icons/          Atkinson Hyperlegible y la lechuza
  sw.js                   el service worker: guarda todo para leer sin red
  manifest.webmanifest    la PWA
  lang/es/                la edición en castellano:
    theme.css             las diecisiete épocas (data-era), en claro y en oscuro
    data/course.json      el índice: estaciones, épocas, recorridos y, por semana, título, ramas y tema
    data/pensadores.json  la línea de tiempo
    data/hilos.json       los grandes problemas
    data/historias.json   las historias por entregas
    data/estacion-N.json  las semanas de la estación N, enteras, para leer
tools/
  curso/                  el contenido y sus herramientas:
    temario.py            las semanas 1-117: título, ramas, qué cubre, el texto del seminario
    temario_segundo.py    las semanas 118-234
    citas.py, citas/      las palabras del autor en las semanas resumidas
    lazos.py, lazos/      quién discutió con quién, para el mapa
    enteros.py, enteros/  qué texto completo abre cada semana (docs/lang/es/textos)
    temario_tercero.py    las semanas 235-260, y dónde se lee cada una (LUGAR, ERA)
    literatura.py         las obras de ficción de las semanas 1-117, con el porqué
    lecturas.py           qué leer entero en las semanas 1-117 (lecturas/*.py)
    pensadores.py         los pensadores de las semanas 1-117 (pensadores/*.py) y las tradiciones
    hilos.py              los hilos (hilos/hNN_id.py) y sus chequeos
    historias.py          las historias (historias/eNN.py), y en qué semana sale cada episodio
    laminas.py            el pie de cada lámina (laminas/est*.py)
    recorridos.py         los recorridos: listas ordenadas de semanas
    modelo_semana.py      el modelo de una semana del segundo ciclo (no se carga)
    curso.py              las estaciones, las épocas y la carga de las semanas
    ej.py                 las funciones del contenido (tramo, mapa, seminario, opcion, dilema…)
    semanas/wNN.py        una semana por archivo
    build_course.py       arma docs/lang/<edición>/data/ (solo lo que se lee)
    validar_semana.py     los chequeos de una semana (también sola: NN)
    check_curso.py        los chequeos del contenido y de los datos (en npm test)
  publicar_agora.sh       copia docs/ al repo que publica (auparrino/agora)
  lib/
    test_lector.js        el núcleo del lector y los datos (en npm test)
    test_version.js       una sola versión (en npm test)
    test_rutas.js         las rutas que citan los .md existen (en npm test)
    smoke.js              la app entera en Chromium, en un celular (npm run smoke)
    testkit.js            lo común de los tests
    ver_escenas.js        dibuja los paisajes en una imagen, para mirarlos
    ver_laminas.js        lo mismo con las láminas
```

**Las pantallas.** `lector.js` elige la pantalla por el hash de la URL, así
la app anda igual en la raíz de un dominio que en una carpeta
(`https://auparrino.github.io/Filosofia/`):
- `#inicio`: el camino de la semana que toca; `#semana/N`, el de la semana N:
  el paisaje de su época, su lámina y sus pasos;
- `#paso/N/clave`: un paso (`esencial`, `l1`, `l2`, `l3`, `texto`,
  `argumento`, `caso`, `conceptos`; opcionales, `historia`, `duelo`,
  `alrededor`, `cuaderno`), de a una pantalla. Al terminar dice cómo seguir;
  al hacer el último obligatorio, la semana queda leída. Las semanas 13, 26,
  …, 260 son el repaso de su estación, con un paso por semana;
- `#corrido/N`: la semana entera en una página, con un índice de secciones y
  «Terminé de leer». `#semana/N/sec` y `#corrido/N/c-N-i` abren ahí en una
  sección o en un concepto;
- `#historias`, `#historia/ID` y `#laminas`;
- `#indice`: las veinte estaciones, en tres ciclos, con las del tercero también en su lugar; se despliega la que toca;
- `#repaso`: las tarjetas que vencen hoy, para releer;
- `#glosario`: todos los conceptos, con buscador;
- `#explorar`: la biblioteca, con el buscador de todo (semanas, pensadores, hilos, conceptos y
  el texto entero de cada semana, que arma en memoria la primera vez);
- `#hilos` y `#hilo/ID`; `#linea`, con filtro por tradición; `#recorridos` y
  `#recorrido/ID`; `#cuaderno`, con lo anotado, para releer y descargar;
- `#textos`, los textos completos, y `#entero/ID/parte`, uno de ellos;
- `#mapa`, quién discutió con quién, y `#mapa/NOMBRE`, una persona (`js/mapa.js`);
- `#ajustes`: tema, tamaño de letra, exportar, importar y reiniciar el
  progreso (con o sin el cuaderno).

**Los datos.** `build_course.py` arma, por edición, el índice
(`course.json`, unos 90 KB: lo único que hace falta para la primera
pantalla) y un archivo por estación (`estacion-N.json`, de 400 a 600 KB),
que la app pide cuando abre una semana de esa estación. Llevan solo lo que
se lee: ni los ejercicios ni los chequeos ni las preguntas, la consigna, la
rúbrica o las socráticas del seminario, que siguen en la fuente.
`check_curso.py` controla que estén al día con la fuente y que no lleven
nada de eso.

**Una sola fuente para todas las ediciones.** Cada texto de
`tools/curso/semanas/wNN.py` es un `str` en castellano o un
`{"es": …, "it": …, "pt": …, "de": …}`. `build_course.py` arma las
ediciones de `EDITIONS` y se niega a armar una a la que le falte algún
texto. Hoy está solo la castellana.

**Los números no se mueven.** El progreso guardado y las referencias del
texto («semana 22») dependen del número de cada semana. Por eso el segundo
ciclo va a continuación del primero, y leer las dos vueltas trenzadas por
época es un **recorrido**: una lista ordenada de semanas en
`recorridos.py`. «Lo que sigue» y las flechas de una semana salen del
recorrido elegido (`ajustes.recorrido`; de fábrica, «todo»).

**El dibujo.** `camino.js` viene de la 4.0 de La Via: un paisaje de 430 × 342
en SVG y un sendero con sus pasos sobre una curva. Allá hay un paisaje por
idioma; acá, uno por época (`escenas/eN.js`, que se baja cuando hace falta).
Encima van la luz (del amanecer al atardecer, según cuánto avanzó la época) y
el tono de la semana, que sale de su lámina y tiñe también la barra de
lectura (`--tono`). De noche, la escena es la misma con otra luz. Para mirarlas
todas: `node tools/lib/ver_escenas.js carpeta` y `ver_laminas.js carpeta`.

**El duelo** (`N.duelo`) se arma solo con los conceptos y los pensadores de la
semana, tres opciones por vuelta; una definición que nombra su propia palabra
queda afuera. No guarda puntaje.

**El cuaderno** guarda en `notas` un texto por semana (`w12`), por hilo
(`h-yo`) y uno suelto (`suelta`). En la semana hay solo un botón: el lugar
para escribir aparece si se lo pide.

**El repaso** (`nucleo.js`) es de relectura, sin preguntas ni puntaje. Al
marcar una semana como leída se agenda una tarjeta de resumen (sus claves)
y una por concepto, que vencen al día siguiente. Cada «Releído» la pasa al
intervalo siguiente, contado desde ese día: +1, +7, +30, +90 y después cada
180. Por día se muestran como mucho 20, primero las que vencieron antes
(después, las de la semana leída antes, y en el orden de la semana). Las
tarjetas están atadas a la semana y al término del concepto; si un concepto
cambia de nombre, su tarjeta vieja se borra sola.

**Guardado y origen compartido.** Todo lo que se guarda va en una sola
clave, `agora.lector.v1`: las semanas leídas, dónde quedaste en cada una
(la sección y cuánto adentro), los pasos hechos y a medias, las posiciones, las historias, las tarjetas, el cuaderno, el tema, la letra, el recorrido y la
última época. La app vive en el mismo origen que La Via C1 (`auparrino.github.io`)
y nunca lee ni borra una clave que no empiece con `agora`; «Reiniciar»
vacía solo la suya. Las copias exportadas son
`{app: "agora", tipo: "lector", version: 1, exportado, estado}`. El
guardado del curso-juego (`agora-es.save.v1`) no se lee ni se borra.

**El service worker** (`sw.js`) guarda, al instalarse, el caparazón, el
código, los estilos, las letras, los íconos, el índice y las estaciones que
el índice lista: después de abrir la app una vez con internet, se lee
entera sin red. Responde desde la caché y actualiza por detrás. Su caché se
llama `agora-v<versión>` y al activarse borra solo las cachés viejas que
empiezan con `agora-`. Se registra con ruta relativa (`sw.js`).

**Las épocas.** La estética avanza con la historia. `tools/curso/curso.py`
define diecisiete épocas (`ERAS`: ocho en el primer ciclo y una por
estación en el segundo) y cada semana lleva la suya. La app pone
`<html data-era="N">`: en una semana, la de esa semana; en las otras
pantallas, la de la última semana leída. `?era=N` en la URL la fija, para
mirarlas. `theme.css` redefine para cada época, en claro y en oscuro, los
mismos tokens de color, la letra de los títulos (`--serif`) y el filete de
la cabecera (`--calcadao`: la greca, las bandas de un códice, el rayado de
un grabado…). Las letras de los títulos son las del sistema; el texto
corrido va en Atkinson Hyperlegible, para que se lea bien en cualquier
época.

**La lectura.** Primero el celular: una columna de unos 65 caracteres, letra
base de 18px (Ajustes la cambia a 16, 20 o 22px con `data-letra`),
interlineado 1,6 y márgenes de 16px. Las tablas y la barra de secciones
tienen su propio scroll; la página nunca se mueve a lo ancho. El tema
oscuro sigue al teléfono, salvo que en Ajustes se elija claro u oscuro
(`data-theme`).

**Versión.** Hay una sola: la de `package.json` (X.Y.Z). Tiene que coincidir
con `APP_VERSION` de `docs/js/lector.js` y con `VERSION = "agora-v…"` de
`docs/sw.js`; lo controla `tools/lib/test_version.js`.

**Tests.**
- `npm test` corre:
  - `tools/curso/check_curso.py`: el contenido (lección, conceptos que no se
    repiten, seminario, dilemas, literatura, fuentes de las citas), los
    datos al día y sin lo que ya no se muestra, y la marca limpia en lo que
    se ve (nada dice La Via, C1, italiano…);
  - `tools/lib/test_lector.js`: la agenda del repaso (intervalos, tope,
    orden), el buscador, exportar e importar, que solo se tocan claves
    `agora`, y que cada semana de los datos tiene lo que la pantalla
    necesita;
  - `tools/lib/test_version.js` y `tools/lib/test_rutas.js`.
- `npm run lint`: eslint sobre `docs/` y `tools/lib/` (`eslint.config.cjs`).
- `npm run smoke`: `tools/lib/smoke.js` abre la app en Chromium (con
  Playwright, que no instala) en un celular, servida bajo `/Filosofia/`
  como en GitHub Pages. En paralelo: un lector que hace la semana 1 paso por
  paso, repasa con el reloj adelantado, cambia los ajustes, exporta, borra,
  importa y lee sin red; la biblioteca con todas sus puertas, los hilos y las
  historias; las 260 semanas, por el camino y de corrido; y las diecisiete
  épocas en oscuro y a 360 px. Falla con cualquier error de consola, respuesta
  404, «undefined» o «NaN» en pantalla o scroll horizontal.
- El CI (`.github/workflows/test.yml`) corre todo eso y controla que
  `npm run build` reproduzca `docs/` exacto.
