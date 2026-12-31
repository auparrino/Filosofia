/*
 * Estación 18, el oficio de filosofar (semanas 222-233): lápices de color
 * sobre papel cuadriculado.  La primera se dibuja a la mañana, en azul de
 * plano; la última, de noche.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {}, T = "#1b2126";
  function l(d, s, w, e) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s, e) { return '<g transform="' + t + '" ' + (e || "") + ">" + s + "</g>"; }
  // el papel: el fondo y la cuadrícula
  function papel(K, f, r) {
    for (var d = "", i = 10; i < 120; i += 10) d += "M" + i + " 0V120M0 " + i + "H120";
    return K.R(0, 0, 120, 120, f) + '<path d="' + d + '" stroke="' + r + '" stroke-width=".7"/>';
  }
  // un lápiz con la punta en 0,0 y el cuerpo hacia arriba
  function lapiz(K, f, f2, largo) {
    return K.p("M-6 -16L0 0L6 -16z", "#f1d9b0") + K.p("M-2.2 -6L0 0L2.2 -6z", T) + K.R(-6, -largo, 12, largo - 15, f) + K.R(1.5, -largo, 4.5, largo - 15, f2);
  }

  // Hugo de San Víctor: la página con glosas, leída con lápiz
  L[222] = { que: "Una página glosada y un lápiz", tono: "#1f5fa6", dibujo: function (K, N) {
    var o = papel(K, N ? "#24466b" : "#a9cbe8", N ? "#325a85" : "#8db7da");
    o += K.R(20, 13, 76, 94, N ? "#15304d" : "#6f9fc9") + K.R(16, 9, 76, 94, N ? "#e6dfca" : "#fffdf4");
    // el texto, en el centro
    o += K.R(35, 27, 13, 13, "#a8372f") + l("M54 29H72M54 37H70M36 47H72M36 56H72M36 65H64", T, 4);
    // las glosas, alrededor
    o += l("M23 17H85M23 28H28M23 35H28M23 42H28M23 49H28M23 56H28M23 63H28M23 70H28M80 28H85M80 35H85M80 42H85M80 49H85M23 80H85M23 87H60M23 94H52", "#6f9fc9", 3);
    o += l("M36 61Q46 58.5 54 61T72 60", "#e0a313", 3.4);
    return o + g("translate(73 61) rotate(125)", lapiz(K, "#e0a313", "#b57f08", 62));
  } };

  // el hombre de paja y el de acero
  L[223] = { que: "El hombre de paja y el de acero", tono: "#1d7087", dibujo: function (K, N) {
    var o = '<defs><clipPath id="l223-a"><path d="M0 0H60V120H0z"/></clipPath></defs>' + papel(K, N ? "#1f5262" : "#a8d3dc", N ? "#2d6678" : "#8cc2ce"), i, d = "";
    o += K.R(57, 40, 6, 80, "#7a5230");
    // el de acero, a la derecha
    o += K.p("M60 24H80V44Q80 60 60 66z", "#8f9fab") + K.p("M60 24H80V30H60z", "#5d6d79") + K.R(60, 40, 16, 5, T) + l("M66 51V57M71 50V54", T, 2) + K.p("M60 24Q62 8 78 6Q72 14 72 24z", "#a8372f");
    o += K.p("M60 68H78L108 60L112 74L84 84L82 112H60z", "#8f9fab") + K.p("M60 68H78L74 90L60 96z", "#c4d0d8") + K.C(84, 72, 9, "#5d6d79") + l("M60 102H82", "#5d6d79", 3);
    // el de paja, a la izquierda
    o += '<g clip-path="url(#l223-a)">' + K.C(60, 44, 21, "#f0d48a") + K.p("M32 32Q60 38 88 32L76 28 70 10H50L45 28z", "#b0541a") + K.R(46, 25, 14, 5, "#7c3710") + l("M46 43L52 49M52 43L46 49M50 57L60 59", T, 2.6) + K.p("M60 66H42L12 60L10 74L36 84L38 104H60z", "#e0a313") + K.p("M44 82H56V94H44z", "#a8372f") + "</g>";
    for (i = 0; i < 5; i++) d += "M12 " + (62 + i * 2.6) + "L" + [0, -4, 1, -4, 1][i] + " " + (52 + i * 6) + "M" + (40 + i * 4.5) + " 102L" + (36 + i * 4.8) + " " + [114, 118, 113, 118, 114][i];
    return o + l(d, "#f6dd8f", 2.6);
  } };

  // Fitch y Gentzen: las cajas de una demostración
  L[224] = { que: "Las cajas de una demostración", tono: "#1f7868", dibujo: function (K, N) {
    var o = papel(K, N ? "#1e4f47" : "#b4ddd0", N ? "#2b6258" : "#99cebe");
    function caja(x, y, w, h, f, s) { return K.R(x + 3, y + 3, w, h, s) + K.R(x, y, w, h, f); }
    o += caja(20, 16, 80, 88, N ? "#e9e4d2" : "#fffdf4", "#5b9c8b") + caja(33, 31, 57, 50, "#1f7868", "#14564a") + caja(46, 43, 34, 24, "#f3c64e", "#14564a");
    // lo supuesto entra, y sale convertido en otra cosa
    o += K.C(63, 55, 6.5, "#a8372f") + l("M27 23.500H52", T, 3.6) + l("M40 37.500H58M40 74H58", "#d3ece4", 3.4);
    o += l("M63 62V88", "#a8372f", 3.6) + K.p("M56 84H70L63 94z", "#a8372f");
    return o + l("M28 92H46", T, 3.6) + K.R(80, 87, 11, 11, T);
  } };

  // todos y alguno
  L[225] = { que: "Los signos de todos y de alguno", tono: "#477640", dibujo: function (K, N) {
    var o = papel(K, N ? "#2b4a30" : "#cfe2b4", N ? "#385c3d" : "#b8d29a"), i, x, y;
    // el conjunto, y uno solo elegido
    for (i = 0; i < 9; i++) { x = 24 + (i % 3) * 36; y = 26 + (i / 3 | 0) * 34; o += K.C(x, y, 12.5, i === 5 ? "#e0a313" : N ? "#47704b" : "#a4c47f"); }
    o += l("M23 25L43 87L63 25M31 50H55", N ? "#16281a" : "#f7faee", 17) + l("M23 25L43 87L63 25M31 50H55", "#1f5fa6", 9.5);
    o += l("M70 38H96V96H70M75 67H96", N ? "#16281a" : "#f7faee", 17) + l("M70 38H96V96H70M75 67H96", "#a8372f", 9.5);
    return o;
  } };

  // Monty Hall: tres puertas y una cabra
  L[226] = { que: "Tres puertas y una cabra", tono: "#6d6f1a", dibujo: function (K, N) {
    var o = papel(K, N ? "#5a5a26" : "#ebe29a", N ? "#6b6b33" : "#d9cf7f") + K.R(0, 88, 120, 32, "#6d6f1a"), i;
    for (i = 0; i < 2; i++) o += K.R(9 + i * 76, 26, 28, 64, "#fffdf4") + K.R(12 + i * 76, 29, 22, 61, i ? "#a8372f" : "#1f5fa6") + K.R(16 + i * 76, 34, 14, 20, i ? "#8a2a23" : "#174b86") + K.R(16 + i * 76, 60, 14, 22, i ? "#8a2a23" : "#174b86") + K.C(i ? 91 : 30, 57, 2.4, "#f3c64e");
    // la del medio, abierta
    o += K.R(38, 14, 44, 76, "#fffdf4") + K.R(42, 18, 36, 72, "#2a2a14");
    // la cabra
    o += l("M54 44C52 32 46 28 42 26M66 44C68 32 74 28 78 26", "#c79a5b", 5) + K.p("M50 50L36 48Q38 58 50 58zM70 50L84 48Q82 58 70 58z", "#e2dccb") + K.p("M48 46Q60 38 72 46L68 74Q60 82 52 74z", "#fffdf4") + K.p("M44 104Q42 84 53 76H67Q78 84 76 104z", "#e2dccb") + K.p("M56 78H64L60 92z", "#c79a5b");
    return o + K.C(54, 54, 2.6, T) + K.C(66, 54, 2.6, T) + l("M57 71L60 73.500L63 71", T, 2.2);
  } };

  // Galileo: las dos piedras atadas
  L[227] = { que: "Dos bolas atadas que caen", tono: "#936708", dibujo: function (K, N) {
    var o = papel(K, N ? "#6b4d1a" : "#f6d98c", N ? "#7d5c26" : "#e8c56c"), i;
    o += K.p("M0 108H120V120H0z", "#936708");
    // la torre
    o += g("rotate(8 30 108)", K.R(14, 22, 32, 90, "#fffaf0") + K.R(18, 8, 24, 14, "#fffaf0") + K.R(36, 22, 10, 90, "#dcc9a4") + (function () {
      for (var q = "", k = 0; k < 5; k++) for (i = 0; i < 3; i++) q += K.p("M" + (17 + i * 9.5) + " " + (40 + k * 16) + "v-6a3.6 3.6 0 0 1 7.2 0v6z", "#7a5a2a");
      return q;
    })() + K.R(11, 20, 38, 4, "#c0a878") + l("M13 44H47M13 60H47M13 76H47M13 92H47", "#c0a878", 2.4));
    // las bolas, la cuerda y la caída
    o += l("M66 24V38M76 16V38M86 28V42M97 6V16M105 10V19", "#c08f2a", 2.8) + l("M78 62L99 32", "#a8372f", 3.4);
    return o + K.C(77, 66, 18, "#2b3a45") + K.p("M64 60Q68 50 78 51Q69 57 68 67z", "#6d8291") + K.C(100, 31, 8.5, "#2b3a45") + K.p("M94 29Q96 24 101 25Q97 27 96 32z", "#6d8291");
  } };

  // Laques: ¿qué es la valentía?
  L[228] = { que: "Un escudo griego con una pregunta", tono: "#ad5217", dibujo: function (K, N) {
    var o = papel(K, N ? "#7a3d17" : "#f3b583", N ? "#8b4b22" : "#e7a26c");
    // la lanza y el casco
    o += l("M99 120V24", T, 4.5) + K.p("M99 4L105 24 99 30 93 24z", T);
    o += K.p("M20 48C14 14 42 0 68 5C86 8 95 20 95 34L86 36C84 22 72 15 60 15C42 15 30 26 32 48z", "#a8372f");
    o += K.p("M36 66V40C36 24 46 16 59 16C74 16 82 26 82 40L85 62H70L69 48 64 62z", T) + K.p("M65 41Q73 33 81 41Q73 46 65 41z", "#fffaf0") + K.C(75, 40, 2.4, T);
    // el escudo
    o += K.C(56, 84, 34, "#fffaf0") + K.C(56, 84, 31, "#1f5fa6") + K.C(56, 84, 24, "#fffaf0");
    return o + l("M47 77C47 66 66 66 66 77C66 85 56 84 56 91", T, 6) + K.C(56, 100, 3.7, T);
  } };

  // Geertz: ¿un guiño o un tic?
  L[229] = { que: "Un guiño, ¿o un tic?", tono: "#b4452c", dibujo: function (K, N) {
    var o = papel(K, N ? "#7d3a2b" : "#f5a892", N ? "#904939" : "#ea927a");
    // el ojo abierto
    o += K.p("M12 62Q32 38 54 62Q32 84 12 62z", "#fffdf4", 'stroke="' + T + '" stroke-width="4" stroke-linejoin="round"') + K.C(33, 61, 10.5, "#1f5fa6") + K.C(33, 61, 5, T) + K.C(36, 57, 2.2, "#fff") + l("M14 40Q32 24 52 36", T, 6);
    // el que guiña
    o += l("M66 58Q87 76 108 56", T, 5.5) + l("M70 65L65 73M80 69L77 78M92 69L95 78M103 63L109 71", T, 4) + l("M68 46Q88 40 106 44", T, 6);
    // la sonrisa de un lado solo
    return o + l("M46 95Q68 102 82 88", T, 5) + l("M81 82Q87 86 86 92", T, 3.6);
  } };

  // Hume y el budismo: miran, y no hay un yo
  L[230] = { que: "Hume y el Buda ante un espejo vacío", tono: "#a3394a", dibujo: function (K, N) {
    var o = papel(K, N ? "#6b2836" : "#f0b7bd", N ? "#7c3644" : "#e4a1a9"), i;
    // el Buda
    o += K.p("M0 120V94Q12 92 13 82L8 76V42H43L43 48L48 57L44 59.5L45.5 63L43 66L44.5 70Q44 77 35 77L33 84Q34 94 44 100V120z", "#e0a313") + K.p("M8 56V42Q6 28 16 23Q18 13 26 13T36 22Q45 28 44 42Q32 38 25 46L23 56z", "#a87206");
    for (i = 0; i < 11; i++) o += K.C([13, 21, 29, 37, 12, 20, 28, 37, 13, 21, 26][i], [32, 29, 28, 31, 40, 37, 36, 37, 48, 45, 20][i], 2.7, "#7c5203");
    o += K.p("M14 52Q22 47 22 56V76Q18 82 15 75z", "#f1bd3c") + K.p("M17 57Q19.500 55 19.500 60V72Q18 75 17 71z", "#a87206") + l("M32 51Q37 54.500 41 51", "#7c5203", 2.4) + K.p("M0 108Q22 104 44 114V120H0z", "#a3394a");
    // Hume, con su gorro de casa
    o += g("translate(120 0) scale(-1 1)", K.p("M0 120V92Q12 92 13 82L8 70V44H43L44 48L48 57L44 59L45 63L43 65L44 69Q44 77 34 77L33 84Q36 92 44 100V120z", "#2f3f66") + K.p("M4 50Q-2 30 14 22Q34 14 44 28Q50 38 42 46Q24 42 14 54z", "#fffaf0") + K.p("M10 38Q26 28 46 36Q48 42 42 46Q24 42 14 54Q8 48 10 38z", "#a3394a") + K.p("M30 86L44 100V112Q34 104 26 92z", "#fffaf0"));
    // el espejo
    return o + K.R(57.5, 80, 5, 30, T) + K.R(48, 106, 24, 6, T, 'rx="3"') + '<ellipse cx="60" cy="58" rx="9" ry="25" fill="' + T + '"/><ellipse cx="60" cy="58" rx="5.5" ry="21" fill="#fffdf4"/>';
  } };

  // Montaigne: no pinto el ser, pinto el paso; y la pisada del ensayo
  L[231] = { que: "Un lápiz que deja pisadas", tono: "#8c3560", dibujo: function (K, N) {
    var o = papel(K, N ? "#5a2743" : "#ecc3d8", N ? "#6a3552" : "#dfadc8"), P = [[17, 70, 70], [36, 97, 74], [51, 70, 78]];
    P.forEach(function (p, i) { o += g("translate(" + p[0] + " " + p[1] + ") rotate(" + p[2] + ") scale(1.4)", '<ellipse cx="0" cy="-4" rx="4.5" ry="6.5" fill="' + (N ? "#d98bb3" : "#8c3560") + '"/><ellipse cx="' + (i % 2 ? -0.6 : 0.6) + '" cy="6" rx="3.2" ry="3.8" fill="' + (N ? "#d98bb3" : "#8c3560") + '"/>'); });
    return o + g("translate(72 88) rotate(26) scale(1.2)", lapiz(K, "#e0a313", "#b57f08", 58) + K.R(-6, -64, 12, 7, "#c9ced2") + K.p("M-6 -64V-71Q-6 -76 0 -76T6 -71V-64z", "#e58aa0"));
  } };

  // la ronda en la plaza
  L[232] = { que: "Una ronda de sillas en la plaza", tono: "#643a80", dibujo: function (K, N) {
    var o = papel(K, N ? "#3f2a55" : "#c9b2dc", N ? "#4d3666" : "#b89dcf"), F = ["#e0a313", "#1f5fa6", "#a8372f", "#3b7a57", "#fffdf4", "#1f5fa6", "#a8372f", "#3b7a57"];
    // las losas de la plaza
    o += K.C(60, 60, 58, N ? "#5a407a" : "#e4d5ee") + l("M60 2V118M2 60H118M19 19L101 101M101 19L19 101", N ? "#3f2a55" : "#c9b2dc", 2.4);
    [58, 26, 13].forEach(function (q) { o += K.C(60, 60, q, "none", 'stroke="' + (N ? "#3f2a55" : "#c9b2dc") + '" stroke-width="2.4"'); });
    return o + K.rueda(39, 8, function (a, x, y, i) {
      var t = "translate(" + (60 + x).toFixed(1) + " " + (60 + y).toFixed(1) + ") rotate(" + (a * 57.2958 + 90).toFixed(0) + ")";
      return '<g transform="translate(4 5)">' + g(t, K.R(-9, -9, 18, 18, "#2a1838", 'opacity=".45" rx="2"')) + "</g>" + g(t, K.R(-8, -6, 16, 15, F[i], 'rx="2"') + K.R(-10, -10, 20, 6, T, 'rx="2"'));
    });
  } };

  // Séneca y Marco Aurelio: el examen de la noche, y la pregunta con la que uno se queda
  L[233] = { que: "Una pregunta hecha de estrellas", tono: "#3a3a7c", dibujo: function (K, N) {
    var o = papel(K, "#1d2148", "#282d5c"), P = [[44, 32], [50, 18], [65, 12], [80, 20], [82, 36], [70, 47], [64, 61]], r = K.azar(233), i;
    for (i = 0; i < 26; i++) o += K.C((r() * 120).toFixed(0), (r() * 84).toFixed(0), (0.5 + r() * 0.8).toFixed(1), "#aeb6e6");
    o += l("M" + P.map(function (p) { return p.join(" "); }).join("L"), "#7f89cf", 1.8);
    P.concat([[63, 76]]).forEach(function (p, k) { o += K.C(p[0], p[1], k === 7 ? 4.2 : 3.4, "#ffe08a"); });
    // el mundo, y alguien sentado
    o += '<circle cx="60" cy="176" r="84" fill="#3b7a57"/><path d="M0 117Q60 72 120 117L120 125Q60 84 0 125z" fill="#5a9c76"/>';
    return o + K.p("M22 103C17 88 22 77 32 78C38 79 40 84 41 90L50 82Q54 80 56 84L62 98L68 99V103H57L51 92L43 101L38 104z", "#c9512f") + l("M34 85L42 93L53 89", "#f3dcb8", 4) + K.R(59, 97.5, 10, 5.5, "#f3dcb8", 'rx="2.5"') + K.C(36, 69, 7.5, "#f3dcb8") + K.p("M41 63C35 57 25 61 27 71Q29 77 33 77Q31 70 41 63z", "#0e1130");
  } };
})(typeof window !== "undefined" ? window : globalThis);
