/*
 * Las láminas de la estación 20, las piezas que faltaban (semanas 248-259).
 * Cada una se lee lejos de las otras y toma la manera de la época donde cae:
 * el mosaico (248, 256), la miniatura (249), la carta de marear (250), la
 * estampa (251), la vanguardia (252, 253), el telar (254, 255), el vitral (257)
 * y los lápices de color (258, 259).
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  // una línea
  function l(d, f, w, e) { return '<path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s, e) { return '<g transform="' + t + '" ' + (e || "") + ">" + s + "</g>"; }
  function borde(c, w) { return 'stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"'; }
  // un punto a tantos grados y a tal distancia de x,y
  function polar(x, y, r, a) { a *= Math.PI / 180; return (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1); }

  // Bizancio: los que guardaron los libros
  L[248] = { que: "Un códice bajo la cúpula bizantina", tono: "#85600f", dibujo: function (K, N) {
    var T = "#271a10", o = K.R(0, 0, 120, 120, N ? "#122450" : "#1f3b78"), i;
    o += K.C(60, 60, 54, N ? "#a87a1a" : "#d9a92e") + K.C(60, 60, 54, "none", 'stroke="' + T + '" stroke-width="2"');
    // las ventanas que la hacen colgar del cielo, y los nervios
    o += K.rueda(1, 16, function (a, x, y, n) { return g("translate(60 60) rotate(" + n * 22.5 + ")", K.p("M-4.5 -38V-46Q0 -53 4.5 -46V-38z", N ? "#ffe9a8" : "#fffbe8", borde(T, 1.8)) + l("M0 -36V0", "#b58a1f", 2), ""); });
    o += K.C(60, 60, 34, "#f0cf6a");
    // el códice
    o += K.R(41, 34, 42, 54, T, 'rx="2"') + K.R(44, 37, 37, 48, "#f6ecd2") + K.R(38, 32, 40, 54, "#8a1f1f", 'rx="2" ' + borde(T, 2.5)) + K.R(42.5, 36.5, 31, 45, "none", borde("#f0cf6a", 2.5));
    o += l("M58 42V76M48 55H68", "#f0cf6a", 5);
    for (i = 0; i < 5; i++) o += K.C([58, 48, 68, 58, 58][i], [42, 55, 55, 55, 76][i], i === 3 ? 5 : 3.4, i === 3 ? "#1f3b78" : "#fffbe8", 'stroke="' + T + '" stroke-width="1.5"');
    return o;
  } };

  // Roger Bacon soñó las lentes; los anteojos llegaron enseguida
  L[249] = { que: "Los primeros anteojos sobre una página", tono: "#26428b", dibujo: function (K, N) {
    var T = "#2b1d14", o = K.R(0, 0, 120, 120, N ? "#1c3268" : "#26428b") + K.R(14, 6, 92, 108, N ? "#dccda2" : "#f3e6c2"), i, d = "";
    for (i = 0; i < 9; i++) if (i < 2 || i > 6) d += "M" + (i ? 24 : 42) + " " + (17 + i * 10.5) + "H" + (i === 8 ? 72 : 96);
    o += K.R(23, 12, 13, 19, "#b22a1e") + l(d, "#8d7448", 3.5, 'stroke-dasharray="9 5"');
    // lo que se lee a través: «lux»
    o += K.C(35, 66, 23, "#fffaf0") + K.C(85, 66, 23, "#fffaf0");
    o += l("M25 52V76L29 79", "#b22a1e", 6.5) + l("M36 60V74L41 79L47 73M47 59V79", T, 6) + l("M77 58L94 78M94 58L77 78M81 68H90", T, 6);
    // el armazón, con su remache
    o += l("M44 46L60 29L76 46", T, 11) + l("M44 46L60 29L76 46", "#b8902c", 6);
    for (i = 0; i < 2; i++) o += K.C(35 + i * 50, 66, 23, "none", 'stroke="' + T + '" stroke-width="9"') + K.C(35 + i * 50, 66, 23, "none", 'stroke="#b8902c" stroke-width="5"');
    return o + K.C(60, 29, 6, "#f0cf6a", borde(T, 2.5));
  } };

  // Grocio: el mar libre
  L[250] = { que: "Un barco cruza la raya del mar", tono: "#2f5a5a", dibujo: function (K, N) {
    var T = "#2a2420", P = N ? "#d9cba6" : "#f3e7c8", o = K.R(0, 0, 120, 120, N ? "#234444" : "#7fa6a2"), i, j, d = "", r = "";
    for (i = 0; i < 8; i++) for (j = 0; j < 6; j++) d += "M" + (j * 24 - (i % 2) * 12) + " " + (8 + i * 15) + "q4 -5 8 0t8 0";
    for (i = 0; i < 8; i++) r += "M60 60L" + polar(60, 60, 85, i * 45 + 22.5);
    o += l(r, N ? "#2f5a5a" : "#9dbdb6", 1.5) + l(d, N ? "#47716f" : "#5d8884", 2);
    // las dos costas
    o += K.p("M0 0H32Q20 14 26 26Q15 32 17 48Q6 54 9 68Q2 76 -4 78z", P, borde(T, 2.2)) + K.p("M124 124H82Q86 108 97 106Q95 92 106 88Q104 72 113 66Q112 54 124 50z", P, borde(T, 2.2));
    // la raya, cortada donde pasó
    o += l("M62 -4V23M62 104V124", "#fffaf0", 11) + l("M62 -4V21M62 106V124", "#c8321f", 6.5) + l("M56 106L50 101M68 106L74 101", "#c8321f", 4);
    // el barco
    o += '<g transform="translate(12 15) scale(.8)">' + l("M16 91Q28 84 38 89M12 99Q24 93 36 98", "#fffaf0", 3.5) + l("M44 78V34M65 78V22M86 78V38", T, 3.5);
    o += K.p("M34 40H54Q60 52 54 64H34Q40 52 34 40z", P, borde(T, 2.5)) + K.p("M53 28H77Q84 46 77 64H53Q60 46 53 28z", "#fffaf0", borde(T, 2.5)) + K.p("M80 44H95Q100 54 95 64H80Q85 54 80 44z", P, borde(T, 2.5)) + K.p("M65 24L84 18L65 12z", "#e3b45a", borde(T, 1.8));
    return o + K.p("M28 64H40V74H82L104 66Q102 92 88 98H44Q30 92 28 64z", "#8c5a2e", borde(T, 3)) + l("M34 82H96", "#e3b45a", 3.5) + l("M50 90H50.100M64 90H64.100M78 90H78.1", T, 5) + l("M30 101Q40 95 50 101T70 101T90 101", "#fffaf0", 3.5) + "</g>";
  } };

  // Vico: el primer trueno
  L[251] = { que: "Un gigante que oye el primer trueno", tono: "#7a1f3d", dibujo: function (K, N) {
    var T = "#1d1830", V = N ? "#1e3a30" : "#2e5a44", o = K.R(0, 0, 120, 120, N ? "#2c2447" : "#5b4a86"), i, x;
    o += K.p("M-4 -4H124V20Q112 32 98 24Q86 38 70 28Q54 38 42 26Q26 36 14 24Q4 30 -4 22z", N ? "#171230" : "#33275c");
    o += K.p("M88 14L66 46L80 47L68 74L104 38L89 37L104 14z", "#ffd76a", borde("#fff6d0", 2));
    // el gigante, que levanta la cara y los brazos
    o += l("M32 84Q12 76 16 50M62 84Q78 84 80 112", T, 19) + l("M32 84Q12 76 16 50M62 84Q78 84 80 112", "#c9774a", 14) + K.C(16, 47, 9.5, "#c9774a", borde(T, 2.5));
    o += K.p("M26 78Q46 68 68 78Q78 98 74 122H20Q16 98 26 78z", "#c9774a", borde(T, 2.5)) + K.p("M22 98Q46 88 75 98L74 122H20z", "#7a4a2a", borde(T, 2.5));
    o += g("translate(46 58) rotate(14)", K.p("M-20 4Q-24 -20 0 -22Q24 -20 20 4Q18 22 0 24Q-18 22 -20 4z", "#4a2418", borde(T, 2.5)) + K.p("M-13 -4Q0 -14 13 -4Q15 6 10 10H-10Q-15 6 -13 -4z", "#e09564") + K.C(-6, -2, 4, "#fff") + K.C(7, -2, 4, "#fff") + K.C(-5, -4, 2, T) + K.C(8, -4, 2, T) + '<ellipse cx="1" cy="11" rx="5" ry="6" fill="' + T + '"/>');
    // el bosque le llega a la cintura
    for (i = 0; i < 9; i++) { x = i * 15; o += K.p("M" + (x - 11) + " 124L" + x + " " + [88, 96, 102, 99, 104, 98, 92, 84, 78][i] + "L" + (x + 11) + " 124z", i % 2 ? V : "#3d6b4f", borde(T, 2)); }
    return o;
  } };

  // Cassirer y Heidegger, 1929
  L[252] = { que: "Dos ventanas encendidas en Davos", tono: "#33459a", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#0c1536" : "#1d3a86"), i, A = [[18, 30], [34, 14], [52, 24], [84, 12], [103, 30], [70, 34], [95, 20], [44, 36]];
    for (i = 0; i < 8; i++) o += K.C(A[i][0], A[i][1], i % 3 ? 1.5 : 2.3, "#fff");
    // los Alpes
    o += K.p("M-4 78L26 34L46 62L72 24L124 86V120H-4z", "#6184bc") + K.p("M26 34L46 62L38 84L24 62z", "#dfe8f5") + K.p("M26 34L-4 78V84L24 62z", "#fff") + K.p("M72 24L46 62L60 76L70 56z", "#fff") + K.p("M72 24L124 86L84 70L70 56z", "#dfe8f5");
    o += K.p("M0 96Q60 84 120 96V120H0z", "#fff");
    // el hotel, con uno de cada lado
    o += K.R(17, 54, 86, 50, "#d0281b") + K.R(12, 48, 96, 8, "#111") + K.R(13, 50, 94, 2, "#fff") + K.R(57, 56, 6, 48, "#111");
    for (i = 0; i < 2; i++) o += K.R(23 + i * 42, 61, 32, 36, "#111") + K.R(26 + i * 42, 64, 26, 33, "#f2c12e");
    o += K.p("M27 97Q28 86 36 86V82Q29 78 30 71Q32 64 40 65Q46 66 46 72L49 77L46 79V83Q46 86 42 86Q48 88 48 97z", "#111") + K.p("M36 80Q28 79 28.5 71Q31 62.5 40 64Q46 65 46 69Q38 70 36 80z", "#fff");
    o += K.p("M93 97Q92 86 84 86V82Q90 78 90 72Q88 65 80 66Q74 67 74 73L71 78L74 80V83Q74 86 78 86Q72 88 72 97z", "#111") + l("M73 81.500H77", "#f2c12e", 1.8);
    return o + K.R(0, 102, 120, 18, "#fff") + K.p("M49 104V103H71V104L78 120H42z", "#c9d6ea");
  } };

  // el mundo que se comparte
  L[253] = { que: "Un mate que cambia de mano", tono: "#2b7a3d", dibujo: function (K, N) {
    var T = "#111", o = K.R(0, 0, 120, 120, N ? "#1b5229" : "#8cc598") + K.p("M0 120L120 0V120z", N ? "#a98720" : "#f2c12e"), i;
    // los brazos
    o += l("M-8 100L30 82", T, 31) + l("M-8 100L26 84", "#1d4fa0", 25) + l("M128 62L92 66", T, 31) + l("M128 62L96 65.5", "#d0281b", 25);
    o += K.p("M24 72Q38 62 52 66V100Q38 104 28 96z", "#a9683f", borde(T, 3)) + K.p("M98 52Q84 46 70 54V86Q84 88 96 80z", "#f0c49a", borde(T, 3));
    // el mate
    o += l("M62 44L74 14L84 11", T, 7.5) + l("M62 44L74 14L84 11", "#e6e3db", 3.5);
    o += K.p("M42 46H78Q88 66 80 84Q74 98 60 98Q46 98 40 84Q32 66 42 46z", "#7a4a2a", borde(T, 3)) + K.p("M41 50H79L77 42H43z", "#e6e3db", borde(T, 3)) + K.p("M46 42Q60 33 74 42z", "#2b7a3d", borde(T, 3));
    // los dedos: uno lo da, el otro lo recibe
    for (i = 0; i < 3; i++) o += l("M36 " + (74 + i * 9) + "L" + [53, 54, 51][i] + " " + (73 + i * 9), T, 11.5) + l("M36 " + (74 + i * 9) + "L" + [53, 54, 51][i] + " " + (73 + i * 9), "#a9683f", 6.8);
    for (i = 0; i < 3; i++) o += l("M86 " + (59 + i * 9) + "L" + [68, 67, 69][i] + " " + (60 + i * 9), T, 11.5) + l("M86 " + (59 + i * 9) + "L" + [68, 67, 69][i] + " " + (60 + i * 9), "#f0c49a", 6.8);
    return o;
  } };

  // Córdoba, 1918
  L[254] = { que: "Estudiantes en el techo de la universidad", tono: "#a8401c", dibujo: function (K, N) {
    var T = "#251619", o = K.R(0, 0, 120, 120, N ? "#a04a5e" : "#f2a65a") + K.C(88, 42, 25, N ? "#e0a070" : "#ffd98a"), i, A = [[20, 0], [36, 1], [72, 1], [87, 0], [102, 1]];
    // la bandera
    o += l("M54 66V8", T, 4.5) + K.p("M55 9Q68 3 80 9T104 9V36Q92 42 80 36T55 36z", "#7db4d8", borde(T, 2.5)) + K.p("M55 18Q68 12 80 18T104 18V27Q92 33 80 27T55 27z", "#fffbf4");
    // los que se subieron
    o += A.map(function (p) { return K.C(p[0], 48, 5.5, T) + K.p("M" + (p[0] - 7) + " 72L" + (p[0] - 5.5) + " 56H" + (p[0] + 5.5) + "L" + (p[0] + 7) + " 72z", T) + (p[1] ? l("M" + (p[0] + 4) + " 58L" + (p[0] + 9) + " 46", T, 4.2) : l("M" + (p[0] - 4) + " 58L" + (p[0] - 9) + " 46", T, 4.2)); }).join("");
    o += K.C(54, 50, 5.5, T) + K.p("M47 72L48.5 57H59.500L61 72z", T) + l("M50 60L55 42", T, 4);
    // la fachada
    o += K.R(-4, 68, 128, 56, N ? "#d9b98a" : "#f8e8cb", borde(T, 3)) + K.R(-4, 68, 128, 8, "#a81f4e", borde(T, 2.5));
    for (i = 0; i < 4; i++) o += K.p("M" + [8, 29, 75, 96][i] + " 120V94Q" + ([8, 29, 75, 96][i] + 8) + " 82 " + ([8, 29, 75, 96][i] + 16) + " 94V120z", "#226a80", borde(T, 2.5));
    return o + K.p("M49 122V94Q60 78 71 94V122z", T);
  } };

  // Mendoza, 1949
  L[255] = { que: "Un micrófono antiguo frente a los Andes", tono: "#6b3f86", dibujo: function (K, N) {
    var T = "#251619", o = K.R(0, 0, 120, 120, N ? "#3d2356" : "#f3b08a") + K.C(24, 40, 13, N ? "#f0cf9a" : "#fff0c9"), i, d = "";
    // los Andes y los viñedos
    o += K.p("M-4 82L16 54L30 66L52 30L70 56L92 26L124 74V96H-4z", N ? "#5c4a86" : "#6b3f86") + K.p("M52 30L41 48L49 45L54 52L60 46L66 50zM92 26L79 44L87 41L93 49L99 42L107 48zM16 54L8 65L16 63L23 60z", "#fffbf4");
    o += K.R(0, 84, 120, 36, "#4c7a35");
    for (i = -5; i < 6; i++) d += "M" + (60 + i * 9) + " 85L" + (60 + i * 30) + " 122";
    o += l(d, "#2f4f22", 5);
    // el micrófono
    o += l("M60 84V122", T, 8) + K.R(37, 20, 46, 66, T, 'rx="22"') + K.R(41, 24, 38, 58, "#d9d3cb", 'rx="18"') + K.R(37, 48, 46, 9, "#db9a1e", borde(T, 3));
    o += l("M50 30V46M60 27V46M70 30V46M50 60V76M60 60V79M70 60V76", T, 4);
    return o + l("M30 52Q30 92 60 92T90 52", T, 5.5) + K.C(30, 52, 4.5, "#db9a1e", borde(T, 2)) + K.C(90, 52, 4.5, "#db9a1e", borde(T, 2));
  } };

  // el manto, y el hilo púrpura del Protoevangelio
  L[256] = { que: "Un manto estrellado y un hilo púrpura", tono: "#1f4a9a", dibujo: function (K, N) {
    var T = "#271a10", P = "#c2185b", o = K.R(0, 0, 120, 120, N ? "#7a5a16" : "#dcae3c"), i, A = [[60, 16], [30, 74], [92, 78], [24, 100], [97, 103]];
    function estrella(x, y, r) { for (var d = "", k = 0; k < 8; k++) d += (k ? "L" : "M") + polar(x, y, k % 2 ? r * 0.38 : r, k * 45 - 90); return K.p(d + "z", "#ffe08a"); }
    o += K.C(60, 38, 33, N ? "#c99a2c" : "#ffe08a", borde("#8a1f1f", 3));
    // el manto
    o += K.p("M60 8Q84 10 84 38Q86 54 100 62Q112 78 112 124H8Q8 78 20 62Q34 54 36 38Q36 10 60 8z", "#1f3b78", borde(T, 3)) + K.p("M60 22Q74 24 73 42Q72 56 60 62Q48 56 47 42Q46 24 60 22z", "#8a1f1f", borde("#ffe08a", 2.5)) + K.p("M60 28Q69 30 68 43Q67 53 60 57Q53 53 52 43Q51 30 60 28z", "#c58a5a");
    for (i = 0; i < 5; i++) o += estrella(A[i][0], A[i][1], i ? 7 : 6);
    o += K.p("M60 62L82 124H38z", "#8a1f1f", borde(T, 2.5));
    // las manos, el hilo y el huso
    o += l("M44 76Q60 70 76 88", "#f7a8c8", 7) + l("M44 76Q60 70 76 88", P, 4);
    o += l("M76 84V118", T, 5) + K.p("M76 88Q88 97 76 110Q64 97 76 88z", P, borde("#f7a8c8", 2.5)) + K.C(76, 112, 4.5, "#f0cf6a", borde(T, 2)) + K.C(43, 77, 6.5, "#c58a5a", borde(T, 2.2)) + K.C(76, 83, 6, "#c58a5a", borde(T, 2.2));
    return o;
  } };

  // viento y fuego
  L[257] = { que: "Una paloma con cola de llamas", tono: "#b02e2e", dibujo: function (K, N) {
    var T = "#1b1724", o = K.R(0, 0, 120, 120, N ? "#12305a" : "#2a6fbd"), F = N ? ["#12305a", "#1d4a80", "#163b6b"] : ["#2a6fbd", "#5f9ddb", "#3f84cc"], i;
    for (i = 0; i < 12; i++) o += K.p("M60 62L" + polar(60, 62, 90, i * 30) + "L" + polar(60, 62, 90, i * 30 + 30) + "z", F[i % 3], borde(T, 2.5));
    // las llamas
    o += K.p("M60 66Q34 52 42 28Q48 36 50 30Q48 14 60 4Q72 14 70 30Q72 36 78 28Q86 52 60 66z", "#d8321f", borde(T, 3)) + K.p("M60 64Q44 48 52 38Q56 40 60 22Q64 40 68 38Q76 48 60 64z", "#f5a31a", borde(T, 2.5)) + K.p("M60 62Q53 52 60 42Q67 52 60 62z", "#ffe27a");
    // la paloma que baja, con las alas de viento
    o += K.p("M52 66Q36 46 12 50Q20 56 22 60Q12 60 8 66Q18 68 22 72Q18 74 16 80Q38 90 54 80z", "#fff", borde(T, 3)) + K.p("M68 66Q84 46 108 50Q100 56 98 60Q108 60 112 66Q102 68 98 72Q102 74 104 80Q82 90 66 80z", "#fff", borde(T, 3));
    o += l("M24 60Q36 58 46 68M26 72Q36 72 46 76M96 60Q84 58 74 68M94 72Q84 72 74 76", "#6c97c6", 2.5);
    o += K.p("M60 52Q74 64 70 84Q68 92 66 96Q66 104 60 112Q54 104 54 96Q52 92 50 84Q46 64 60 52z", "#fff", borde(T, 3)) + K.p("M57 105H63L60 113z", "#f5a31a", borde(T, 1.5));
    return o + K.C(57, 98, 1.6, T) + K.C(63, 98, 1.6, T);
  } };

  // «Todos los hombres por naturaleza desean saber», como en una piedra
  L[258] = { que: "«Todos los hombres…», en letras griegas", tono: "#1f7868", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#1f4d46" : "#9fd0c0"), i, W = "ΠΑΝΤΕΣΑΝΘΡΩΠΟΙΤΟ", D = {
      "Π": "M1 17V1H13V17", "Α": "M0 17L7 1L14 17M3 12H11", "Ν": "M1 17V1L13 17V1", "Τ": "M0 1H14M7 1V17", "Ε": "M13 1H2V17H13M2 9H11",
      "Σ": "M13 1H1L8 9L1 17H13", "Θ": "M7 1A7 8 0 1 0 7.1 1zM5 9H9", "Ρ": "M2 17V1H7Q13 1 13 6T7 11H2", "Ω": "M0 17H5Q0 12 1 7Q2 1 7 1T13 7Q14 12 9 17H14", "Ο": "M7 1A7 8 0 1 0 7.1 1z", "Ι": "M7 1V17" };
    o += K.R(18, 17, 90, 92, N ? "#12312c" : "#5b9c8b") + K.R(13, 12, 90, 92, N ? "#e0d8c2" : "#fbf5e4");
    for (i = 0; i < 16; i++) o += g("translate(" + (22 + (i % 4) * 20) + " " + (18 + (i / 4 | 0) * 21.8) + ") scale(.88)", l(D[W.charAt(i)], i < 6 ? "#a8372f" : "#1b2126", 5));
    return o;
  } };

  // Descartes, regla V: como quien entra al laberinto con el hilo de Teseo
  L[259] = { que: "El hilo de Teseo en el laberinto", tono: "#9a6a0a", dibujo: function (K, N) {
    var T = "#1b2126", o = K.R(0, 0, 120, 120, N ? "#6b5212" : "#f3d47a"), w = "", h;
    function arco(r, a, b) { return "A" + r + " " + r + " 0 " + (Math.abs(b - a) > 180 ? 1 : 0) + " " + (b > a ? 1 : 0) + " " + polar(60, 52, r, b); }
    // los muros, cada uno con su puerta, y los que cortan el paso
    function muro(r, a, c) { return "M" + polar(60, 52, r, a + c) + arco(r, a + c, a + 360 - c); }
    w = muro(46, 90, 9) + muro(34, 290, 13) + muro(22, 130, 20) + "M" + polar(60, 52, 46, 60) + "L" + polar(60, 52, 34, 60) + "M" + polar(60, 52, 34, 262) + "L" + polar(60, 52, 22, 262);
    o += K.C(60, 52, 50, N ? "#3f310c" : "#fffaf0") + l(w, N ? "#7fb0e6" : "#1f5fa6", 5.5);
    h = "M60 106L" + polar(60, 52, 40, 90) + arco(40, 90, 290) + "L" + polar(60, 52, 28, 290) + arco(28, 290, 490) + "L60 52";
    o += l(h, N ? "#3f310c" : "#fffaf0", 7.5) + l(h, N ? "#ff6a50" : "#c8321f", 4.2);
    o += K.C(60, 52, 8, "#e0a313", borde(T, 2.5));
    // el ovillo
    return o + K.C(60, 106, 10, "#c8321f", borde(T, 2.5)) + l("M53 103Q60 97 67 103M52 108Q60 101 68 108M55 113Q61 107 65 112", "#ffb7a3", 2.2);
  } };
})(typeof window !== "undefined" ? window : globalThis);
