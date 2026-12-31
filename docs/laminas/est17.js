/*
 * Estación 17, Occidente, lo que faltaba (semanas 209-220): afiches de café,
 * de papel recortado.  El tono va del vino al violeta, como la tarde que cae.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function l(d, s, w, e) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s, e) { return '<g transform="' + t + '" ' + (e || "") + ">" + s + "</g>"; }

  // O'Neill: la tinta que desaparece
  L[209] = { que: "Una firma cuya tinta desaparece", tono: "#7c2f3a", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#cdb591" : "#efdcb8");
    o += K.p("M0 94L120 82V120H0z", "#7c2f3a") + K.p("M0 94L120 82V86L0 98z", "#5a1f29");
    // la rúbrica: cada vuelta, más pálida
    o += l("M36 66C34 82 46 80 43 66C40 50 24 52 12 74", N ? "#bfa483" : "#e2c9a6", 5.5) + l("M48 62C46 82 59 81 57 63C55 42 38 42 36 66", N ? "#a98a72" : "#cda58f", 6) + l("M61 59C59 81 72 80 71 61C69 38 49 38 48 62", N ? "#7d5450" : "#96666a", 6) + l("M81 69C78 34 62 36 61 59", "#2a1a1c", 6.5);
    // la pluma
    o += K.p("M79 71L83 57 89 61z", "#2a1a1c") + K.p("M85 60C74 44 78 22 98 8C116 22 110 48 89 62z", "#fffaf0") + K.p("M87 61C90 42 94 24 99 9C116 22 110 48 89 62z", "#c9677a") + l("M85 61C88 42 93 24 98 10", "#2a1a1c", 2);
    return o;
  } };

  // Freud: el diván de Berggasse 19, con su tapiz
  L[210] = { que: "El diván de Freud con su tapiz", tono: "#9b3327", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#2b3b3c" : "#48625f") + K.R(0, 86, 120, 34, "#2a1b16"), i;
    // el tapiz de la pared
    o += K.R(18, 6, 72, 44, "#c98a3b") + K.R(22, 10, 64, 36, "#6f2219") + K.p("M54 13L78 28 54 43 30 28z", "#c98a3b") + K.p("M54 20L67 28 54 36 41 28z", "#1f3742");
    // el diván
    o += K.R(20, 88, 6, 12, "#120b09") + K.R(98, 88, 6, 12, "#120b09");
    o += K.p("M14 90V52Q14 42 25 43Q36 45 42 60L108 62Q112 63 112 68V90z", "#a83526");
    o += K.p("M42 60L108 62Q112 63 112 68V71L38 70z", "#d4573a");
    for (i = 0; i < 5; i++) o += K.p("M" + (44 + i * 14) + " 73l6 6-6 6-6-6z", i % 2 ? "#1f3742" : "#efc36a");
    o += K.R(14, 87, 98, 4, "#efc36a");
    // los almohadones
    o += '<rect x="13" y="38" width="29" height="17" rx="7" fill="#f3e6cf" transform="rotate(24 27 46)"/>' + '<rect x="28" y="50" width="26" height="13" rx="6" fill="#efc36a" transform="rotate(12 40 56)"/>';
    return o;
  } };

  // Gramsci: los Cuadernos de la cárcel
  L[211] = { que: "Un cuaderno detrás de los barrotes", tono: "#b23a1e", dibujo: function (K, N) {
    var o = K.p("M0 0H120L0 120z", N ? "#a83220" : "#cf3f24") + K.p("M120 0V120H0z", "#1d1715"), i;
    o += g("rotate(-10 60 62)", K.R(35, 27, 54, 70, "#120d0c") + K.R(31, 23, 54, 70, "#f2dfb6") + K.R(31, 23, 9, 70, "#2c5870") + K.R(47, 35, 31, 21, "#fffdf6", 'stroke="#2c5870" stroke-width="2"') + l("M52 42H73M52 49H66", "#1d1715", 2.6));
    for (i = 0; i < 4; i++) o += K.R(15 + i * 27, 0, 8, 120, "#6d6862") + K.R(15 + i * 27, 0, 2.6, 120, "#aba49b");
    return o + K.R(0, 76, 120, 7, "#6d6862") + K.R(0, 76, 120, 2.4, "#aba49b");
  } };

  // Zambrano: el claro del bosque; Weil: la gracia que baja
  L[212] = { que: "Un claro en el bosque", tono: "#a0560f", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, "#26352a"), i, T = [[-2, 15], [19, 9], [36, 6], [79, 6], [91, 10], [109, 14]];
    o += K.C(60, 52, 43, "#b7842c") + K.C(60, 50, 33, "#ecbd4e") + K.C(60, 48, 21, N ? "#f7dc92" : "#fdefbf");
    o += K.p("M0 84Q60 70 120 84V120H0z", "#4e6e4a") + '<ellipse cx="60" cy="90" rx="35" ry="9" fill="#ecd07a"/>';
    for (i = 0; i < 6; i++) o += K.p("M" + T[i][0] + " 0h" + T[i][1] + "l2 " + (88 + (i % 5 ? 2 : 14)) + "h-" + (T[i][1] + 4) + "z", i % 5 ? "#16211b" : "#0c1410");
    o += K.p("M0 0H120V14Q104 30 92 16T66 14T38 17T14 24T0 18z", "#16211b");
    // la paloma que baja
    return o + K.p("M60 72C54 66 54 60 57 55C48 54 42 48 40 40C50 40 57 44 60 51C63 44 70 40 80 40C78 48 72 54 63 55C66 60 66 66 60 72z", "#fff") + K.C(60, 70, 4.2, "#fff") + K.p("M58 73h4l-2 5z", "#a0560f");
  } };

  // Thoreau: la cabaña de Walden
  L[213] = { que: "La cabaña de Thoreau en Walden", tono: "#806510", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#c08d3a" : "#f0c766") + K.C(88, 30, 12, "#fff3cf");
    o += K.p("M0 58L14 34 24 52 34 26 48 58zM80 60L94 38 104 52 116 28 130 60z", "#7d7a2c") + K.R(0, 56, 120, 22, "#59601f");
    o += K.R(0, 78, 120, 42, "#2c5870") + K.p("M36 78H84V90L60 108 36 90z", "#1c3d50") + l("M20 88H40M82 92H104M30 102H50M74 106H96", "#8db3bd", 2.4);
    // la cabaña, con su puerta y la silla
    o += K.R(74, 28, 8, 20, "#7a3420") + K.R(37, 50, 46, 28, "#a8643a") + l("M37 57H83M37 64H83M37 71H83", "#7f4526", 1.4) + K.p("M60 22L92 53H28z", "#4b2a1c") + K.p("M60 31L79 50H41z", "#c17e4b");
    return o + K.R(46, 57, 13, 21, "#2b1810") + K.R(66, 57, 11, 11, "#ffe9a6") + l("M71.5 57V68M66 62.500H77", "#4b2a1c", 1.6);
  } };

  // Davidson: el hombre del pantano
  L[214] = { que: "El rayo y el hombre del pantano", tono: "#52692a", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#1d2a24" : "#2e4238") + K.p("M0 0H120V18Q104 34 88 24T54 26T22 24T0 30z", "#131d19");
    o += K.p("M0 78Q30 70 60 76T120 74V120H0z", "#6f8a35") + K.p("M0 90Q30 84 60 90T120 88V120H0z", "#495f22");
    // el árbol seco, partido
    o += K.p("M20 94L27 58 15 40 19 38 29 52 33 30 37 31 35 54 47 42 50 45 37 64 40 94z", "#0f1613");
    o += K.p("M64 0L40 44H53L42 70 72 36H58L78 0z", "#ffe680");
    // la silueta que sale del agua
    o += K.p("M76 39C76 28 92 28 92 39C92 45 90 48 88 50V54C98 55 104 60 105 68L110 90 103 92 97 74 96 102H72L71 74 65 92 58 90 63 68C64 60 70 55 80 54V50C78 48 76 45 76 39z", "#f4efdc");
    return o + '<ellipse cx="84" cy="102" rx="28" ry="6" fill="#a9bf5c"/><ellipse cx="84" cy="101" rx="16" ry="3" fill="#495f22"/>' + l("M12 104H34M40 112H62", "#8ba348", 2.6);
  } };

  // Pettit y Skinner: no lo tocan, y no es libre
  L[215] = { que: "Un pájaro que vuela con hilo", tono: "#2d7257", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#4d8a7c" : "#a5d0bf") + K.C(92, 26, 15, "#f6e3ad") + K.p("M0 58Q20 46 36 56T72 58Q60 72 36 70T0 74z", N ? "#6ba191" : "#d6ebdf");
    // el hilo, que cuelga flojo
    o += l("M63 45C70 74 92 64 88 88", "#8e2a1c", 2.6);
    // el pájaro
    o += K.p("M16 40L34 38C46 32 56 34 66 38L78 34C82 32 88 35 88 39L98 42 87 44C82 52 66 56 50 50L20 52L30 45z", "#1f3a4a");
    o += K.p("M42 40C36 24 40 12 52 4C62 14 68 26 66 40z", "#2f5f78") + K.p("M52 40C52 28 56 18 62 12C70 20 72 30 68 41z", "#1f3a4a") + K.C(83, 38, 1.7, "#fff");
    // la mano que lo tiene
    return o + K.p("M120 88L104 86 92 82C84 80 80 86 83 91L78 96C76 101 82 104 85 101L88 107C96 114 108 112 120 116z", "#f0c9a0") + K.p("M108 80H120V120H106z", "#8e2a1c") + l("M85 101L95 95M83 91L92 90", "#a56a43", 2);
  } };

  // Radbruch: la ley insoportablemente injusta
  L[216] = { que: "El signo de la ley, quebrado", tono: "#1c6a70", dibujo: function (K, N) {
    var S = "M77 30C74 12 45 13 45 31C45 48 82 51 82 69C82 79 74 84 67 84M53 38C46 38 38 43 38 53C38 71 75 74 75 91C75 109 46 110 43 92", a = N ? "#d8c9a6" : "#f7ecd2";
    function s() { return l(S, "#0b3236", 10, 'transform="translate(3 4)"') + l(S, a, 10); }
    return '<defs><clipPath id="l216-a"><path d="M0 0H120V46L88 52 76 62 60 56 46 68 30 64 0 76z"/></clipPath><clipPath id="l216-b"><path d="M120 46L88 52 76 62 60 56 46 68 30 64 0 76V130H120z"/></clipPath></defs>' +
      K.R(0, 0, 120, 120, "#1c6a70") + K.p("M0 78L30 66 46 70 60 58 76 64 88 54 120 48V120H0z", "#124b50") +
      g("translate(-3 -2) rotate(-2 60 60)", '<g clip-path="url(#l216-a)">' + s() + "</g>") + g("translate(3 2) rotate(3 60 60)", '<g clip-path="url(#l216-b)">' + s() + "</g>") +
      l("M10 73L30 65 46 69 60 57 76 63 88 53 110 48", "#ef6a3c", 4);
  } };

  // Schrödinger: el gato en la caja
  L[217] = { que: "El gato de Schrödinger en su caja", tono: "#1f5f86", dibujo: function (K, N) {
    var G = "M36 78C32 62 34 50 38 44L35 24 50 34C56 32 64 32 70 34L85 24 82 44C86 50 88 62 84 78z", o;
    o = '<defs><clipPath id="l217-a"><path d="M0 0H60V120H0z"/></clipPath><clipPath id="l217-b"><path d="M60 0H120V120H60z"/></clipPath></defs>';
    o += K.R(0, 0, 60, 120, N ? "#c9973c" : "#f0c260") + K.R(60, 0, 60, 120, "#173a55");
    o += '<g clip-path="url(#l217-a)">' + K.p(G, "#1b1613") + "</g>" + '<g clip-path="url(#l217-b)">' + K.p(G, "#8fb9d2", 'stroke="#e6f2f8" stroke-width="2.6"') + "</g>";
    // un ojo abierto, el otro no
    o += '<ellipse cx="48" cy="51" rx="6.5" ry="7" fill="#c9e265"/><ellipse cx="48" cy="51" rx="2" ry="6" fill="#1b1613"/>' + l("M67 47L77 56M77 47L67 56", "#173a55", 3.4) + K.p("M56 60H64L60 65z", "#e08a78");
    o += l("M44 63L26 60M44 67L27 70", "#fff6df", 1.6) + l("M76 63L94 60M76 67L93 70", "#e6f2f8", 1.6);
    return o + K.p("M20 74H100V120H20z", "#a8703c") + K.p("M20 74H100V80H20z", "#7f5026") + K.p("M20 74L4 88 10 96 26 82zM100 74L116 88 110 96 94 82z", "#c98d54") + K.R(55, 80, 10, 40, "#d9a970");
  } };

  // Weber: el caparazón duro como el acero
  L[218] = { que: "Un oficinista en la jaula de hierro", tono: "#3a5089", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#6d7da8" : "#b9c4de"), i;
    // el engranaje
    o += g("translate(60 56)", K.rueda(47, 12, function (a, x, y) { return K.R(-7, -7, 14, 14, "#8090bb", 'transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3).toFixed(0) + ')"'); }) + K.C(0, 0, 45, "#8090bb") + K.C(0, 0, 36, N ? "#e2d3ad" : "#f5e6bf"));
    // el hombre del sombrero
    o += K.p("M41 100V76Q41 65 54 64H66Q79 65 79 76V100z", "#1f2740") + K.p("M54 64L60 78 66 64z", "#fff") + K.p("M58.5 66h3l2 10-3.5 4-3.5-4z", "#b23a1e") + K.C(60, 51, 10.5, "#e8b88f") + K.p("M48 46V38C48 25 72 25 72 38V46z", "#1f2740") + K.R(48, 40, 24, 4, "#b23a1e") + K.p("M38 43Q60 50 82 43Q82 49 72 49H48Q38 49 38 43z", "#1f2740");
    // la jaula
    for (i = 0; i < 5; i++) o += l("M" + (30 + i * 15) + " 100V" + [46, 34, 24, 34, 46][i], "#3b3f4d", 3.6);
    o += l("M30 100V46C30 16 90 16 90 46V100", "#3b3f4d", 5) + l("M30 72H90", "#3b3f4d", 3.6) + K.R(24, 97, 72, 9, "#262a36", 'rx="2"') + l("M60 23V8", "#3b3f4d", 5);
    return o;
  } };

  // Rancière: el maestro ignorante
  L[219] = { que: "La silla vacía del maestro", tono: "#5d4488", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#7a6696" : "#cdbfe0") + K.R(10, 12, 100, 56, "#8a5a34") + K.R(14, 16, 92, 48, "#22302e");
    // el Telémaco de Jacotot, en dos lenguas
    o += l("M22 26H50M22 36H38M22 46H36M22 56H37", "#f3efe2", 3.6) + l("M70 26H98M82 36H98M84 46H94M83 56H98", "#f3c64e", 3.6);
    // la tarima
    o += K.R(0, 98, 120, 22, "#43306a") + K.R(18, 93, 84, 11, "#7b5fa8");
    // la silla, con el libro
    o += l("M46 36V92M74 36V92", "#e2572f", 6) + K.R(44, 35, 32, 9, "#e2572f", 'rx="2"') + K.R(44, 50, 32, 5, "#e2572f") + K.R(40, 73, 40, 7, "#e2572f", 'rx="1.5"') + l("M46 86H74", "#a83a1b", 3);
    return o + K.R(47, 65, 28, 7, "#fffaf0") + K.p("M43 62.500H76V65.500H47.500V70.500H76V73.500H46Q43 73.5 43 70z", "#f3c64e");
  } };

  // Haraway: la Tierra en un juego de hilos
  L[220] = { que: "La Tierra en un juego de hilos", tono: "#7c3370", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#241a33" : "#352548"), m, h = "#ff9a6b";
    o += K.C(60, 60, 25, "#2f7fa6") + K.p("M42 45C50 36 62 35 67 40C66 48 58 48 55 54C52 60 45 58 42 60C36 58 36 52 42 45zM66 58C74 54 82 58 84 63C82 72 76 80 69 82C66 74 62 66 66 58zM48 70C54 70 56 76 54 83C48 81 44 77 42 74z", "#8dbb5a");
    o += l("M26 38L94 80M26 80L94 38M28 56L60 34 92 56M28 64L60 86 92 64", h, 2.6);
    // una mano; la otra, en espejo
    m = K.p("M0 34C10 34 14 32 22 33C28 34 29 40 23 41L14 42L27 50C32 53 30 59 24 58L16 56 28 63C32 67 28 72 23 70L14 66 25 77C28 82 24 86 19 83L8 78C4 84 2 90 0 92z", N ? "#d9a987" : "#f2c7a3") + l("M14 42L10 44M16 56L10 54M14 66L9 63", "#a8664b", 2);
    o += m + g("translate(120 0) scale(-1 1)", K.p("M0 34C10 34 14 32 22 33C28 34 29 40 23 41L14 42L27 50C32 53 30 59 24 58L16 56 28 63C32 67 28 72 23 70L14 66 25 77C28 82 24 86 19 83L8 78C4 84 2 90 0 92z", "#8a5540") + l("M14 42L10 44M16 56L10 54M14 66L9 63", "#54301f", 2));
    return o;
  } };
})(typeof window !== "undefined" ? window : globalThis);
