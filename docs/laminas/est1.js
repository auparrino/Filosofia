/*
 * Estación 1, Grecia (semanas 1-12): cerámica, con la India y China en el
 * medio.  Los tonos van del final de una noche a la noche siguiente.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  var NE = "#1b1613", TE = "#c8673a", CR = "#f3e3c3";

  // a line with round ends
  function l(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  // the same drawing moved, turned or mirrored
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function noche(K, N) { return N ? K.R(0, 0, 120, 120, "#0b1026", 'opacity=".2"') : ""; }

  L[1] = {
    que: "El trípode del oráculo de Delfos", tono: "#4f5f8f",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#26305a") + K.p("M0 72Q30 58 60 66T120 60V120H0z", "#3a4778") + K.R(0, 99, 120, 21, NE), i;
      // el vapor
      o += l("M52 34Q40 27 50 18T44 2", "#c9d0e6", 4.5) + l("M64 34Q78 24 65 14T72 -2", CR, 6);
      // las ramas de laurel
      [-1, 1].forEach(function (z) {
        o += g("translate(60 0) scale(" + z + " 1)", l("M46 96Q50 68 38 46", "#8fae86", 2) + K.p("M46 86Q34 84 34 74 44 76 46 86zM47 82Q56 78 56 68 48 72 47 82zM46 70Q34 68 34 58 44 60 46 70zM46 66Q54 62 52 52 45 57 46 66zM42 54Q32 53 30 44 39 45 42 54z", "#8fae86"));
      });
      // las patas, los aros y el caldero
      o += l("M46 46L38 94M74 46L82 94M60 54V94", TE, 4.5) + l("M42 72H78M48 84L60 72 72 84", TE, 2.6) + K.p("M33 99L36 92H42L43 99zM77 99L78 92H84L87 99zM55 99L57 92H63L65 99z", TE);
      o += K.C(48, 29, 5.5, "none", 'stroke="' + TE + '" stroke-width="3.2"') + K.C(72, 29, 5.5, "none", 'stroke="' + TE + '" stroke-width="3.2"');
      o += K.p("M39 38H81Q80 58 60 59T39 38z", TE) + K.R(36, 34, 48, 6, "#e58a55", 'rx="2"') + l("M44 46H76", NE, 1.6);
      for (i = 0; i < 9; i++) o += l("M" + (18 + i * 12) + " 112v-7h7v4h-3", TE, 1.6);
      return o + noche(K, N);
    }
  };

  L[2] = {
    que: "La tierra flota sobre el agua", tono: "#2b6f8a",
    dibujo: function (K, N) {
      function ola(y, c, dx) { for (var q = "M-20 120V" + y, i = 0; i < 9; i++) q += "q9 " + -7 + " 18 0"; return g("translate(" + dx + " 0)", K.p(q + "V120z", c)); }
      var o = K.R(0, 0, 120, 120, "#f3dcb4") + K.C(84, 34, 12, "#e79a5a") + ola(66, "#7fb4bd", 0);
      // la tierra: una tabla con un templo y un olivo
      o += K.p("M16 62H104L96 80Q60 90 24 80z", "#8a4b2a") + K.p("M14 62Q60 48 106 62Q60 70 14 62z", "#8a9a4c");
      o += K.R(30, 40, 28, 4, CR) + K.p("M27 40L44 29 61 40z", "#b5532f") + K.R(28, 58, 32, 4, CR);
      [31, 38.5, 46, 53.5].forEach(function (x) { o += K.R(x, 44, 3.6, 14, CR); });
      o += l("M79 61Q82 54 78 47", "#5a3a22", 3.5) + K.C(74, 44, 7, "#4f6b36") + K.C(83, 41, 8, "#5d7b40") + K.C(78, 36, 6, "#5d7b40");
      o += ola(80, "#3b8299", -8) + ola(94, "#22617b", 1) + ola(108, "#174a62", -7);
      return o + noche(K, N);
    }
  };

  L[3] = {
    que: "Aquiles detrás de la tortuga", tono: "#3f7a5e",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#d9824c") + K.R(0, 92, 120, 28, "#2f5c48") + K.R(0, 92, 120, 3, CR);
      // Aquiles: piernas, brazo, escudo y casco
      o += l("M40 62L55 72 50 90 56 90", NE, 6.5) + l("M37 62L27 77 12 74 10 79", NE, 6.5);
      o += K.p("M32 42L48 42 46 66 32 66z", NE) + l("M46 45L62 48 68 38", NE, 4.5) + l("M30 26L104 50", NE, 1.8) + K.p("M102 46L113 53 101 54z", NE);
      o += K.C(36, 52, 13, NE, 'stroke="#d9824c" stroke-width="1.5"') + K.C(36, 52, 9.5, "none", 'stroke="' + CR + '" stroke-width="1.6"') + K.rueda(5, 3, function (a, x, y) { return l("M36 52L" + (36 + x).toFixed(1) + " " + (52 + y).toFixed(1), CR, 2.2); });
      o += K.p("M39 38Q36 24 47 23 56 23 56 31L51 32 54 39 49 39 47 34 45 40z", NE) + l("M57 17Q42 9 32 21T24 38", "#8c2f2a", 5.5) + l("M46 23L45 16", NE, 2);
      // la tortuga, adelante
      o += K.p("M68 86Q70 66 86 66T104 86z", NE) + K.p("M101 86Q102 73 109 73 116 74 114 79 111 83 107 88z", NE) + l("M74 86L72 91M97 86L99 91", NE, 5) + K.C(110.5, 77, 1, CR);
      o += K.p("M81 72H91L95 80 86 84 77 80z", "#f0a878") + l("M77 80L72 82M95 80L100 82M81 72L79 69M91 72L93 69", "#f0a878", 1.6);
      return o + noche(K, N);
    }
  };

  L[4] = {
    que: "Un cisne negro entre los blancos", tono: "#5a7a3a",
    dibujo: function (K, N) {
      function cisne(t, c, pi, al) {
        return g(t, K.p("M-24 6Q-34-6-30-10-10-16 6-8 14-4 15-12L14-26Q12-34 4-33-4-32-3-26L-9-27Q-10-40 4-41 20-41 22-26L24-6Q24 14 0 14-16 14-24 6z", c) + K.p("M-3-26L-14-23-9-31-4-32z", pi) + K.p("M-22-4Q-6-10 8 0-4 8-16 5z", al) + K.C(1, -35, 1.3, pi));
      }
      var o = K.R(0, 0, 120, 120, "#cfdca6") + K.R(0, 44, 120, 76, "#7fa06a") + K.R(0, 78, 120, 42, "#56804f");
      o += cisne("translate(88 46) scale(.62)", "#fffaf0", "#e08a3c", "#e4e0cc") + cisne("translate(30 50) scale(-.62 .62)", "#fffaf0", "#e08a3c", "#e4e0cc");
      o += l("M66 57H112M6 61H50", "#dbe6bc", 2);
      o += cisne("translate(60 88) scale(1.25)", NE, "#c8372a", "#41382f");
      return o + l("M20 107H98M38 113H82", "#dbe6bc", 2.4) + noche(K, N);
    }
  };

  L[5] = {
    que: "El carro de Nagasena, desarmado", tono: "#8a7424",
    dibujo: function (K, N) {
      var RO = "#8f2f22", o = K.R(0, 0, 120, 120, "#e9b949") + K.C(60, 60, 53, "none", 'stroke="#f7dc8d" stroke-width="3"');
      // el quitasol, la caja y la lanza con su yugo
      o += K.p("M24 32Q28 14 46 13T68 32z", RO) + l("M46 34V44", RO, 3) + K.C(46, 12, 3, RO);
      [30, 41, 52, 62].forEach(function (x) { o += K.C(x, 35, 2, RO); });
      o += K.p("M26 48H62Q64 58 76 60V66H26z", "#24485a") + l("M32 54H56", "#f7dc8d", 2);
      o += l("M80 64L104 48", "#5a3218", 5) + l("M98 36L110 58", "#5a3218", 5);
      // la rueda y, aparte, el eje
      o += g("translate(46 87)", K.C(0, 0, 17, "none", 'stroke="' + RO + '" stroke-width="5"') + K.rueda(16, 10, function (a, x, y) { return l("M0 0L" + x.toFixed(1) + " " + y.toFixed(1), RO, 2.4); }) + K.C(0, 0, 5, "#24485a"));
      return o + l("M74 87H98", "#5a3218", 5) + l("M74 81V93M98 81V93", "#24485a", 4) + noche(K, N);
    }
  };

  L[6] = {
    que: "La mariposa que soñó Zhuangzi", tono: "#a8651f",
    dibujo: function (K, N) {
      var TI = "#26211f", o = K.R(0, 0, 120, 120, "#ecd9ae") + K.C(66, 44, 33, "#f8ecd0");
      function ala(s) {
        return g("translate(66 46) rotate(16) scale(" + s + " 1)", K.p("M2-2Q8-30 32-31 40-26 32-10 24 2 2 2z", TI) + K.p("M2 2Q24 2 28 12 28 26 18 25 8 22 2 5z", "#6d625a") + l("M7-6Q14-22 28-25M9-3Q22-8 30-17", "#ecd9ae", 1.8) + K.C(18, 14, 3.6, "#ecd9ae"));
      }
      o += ala(1) + ala(-1) + g("translate(66 46) rotate(16)", K.p("M0-8Q3-4 2 6L0 17-2 6Q-3-4 0-8z", TI) + l("M0-7Q3-17 9-19M0-7Q-3-17-9-19", TI, 1.5));
      // Zhuangzi dormido, de una pincelada
      o += K.R(14, 102, 88, 4, TI, 'rx="2"') + K.R(18, 94, 16, 8, "#b98b57", 'rx="4"') + K.p("M32 102Q34 88 48 88 60 87 68 92L80 82Q85 80 88 86L96 102z", "#57504a") + K.C(27, 88, 7, "#d9b98a") + K.p("M20 90Q18 80 27 80 34 80 34 85L26 86 24 93z", TI) + K.C(19, 81, 3.4, TI) + l("M40 98Q54 90 66 98M72 98L84 88", "#ecd9ae", 1.6) + l("M29 89H32", TI, 1.2);
      o += K.R(92, 70, 11, 11, "#b8321f", 'rx="1.5"') + l("M95 73h5v5h-5zM97.5 73v5", "#f8ecd0", 1.2);
      return o + noche(K, N);
    }
  };

  L[7] = {
    que: "Dos caras o una copa", tono: "#b5532f",
    dibujo: function (K, N) {
      function cara(s) {
        return g("translate(60 0) scale(" + s + " 1)", K.p("M70-2H26Q32 8 32 20 31 30 24 38L13 53Q14 57 20 57L17 63 20 66 17 70Q19 73 21 74 17 86 27 90 40 93 40 102L36 122H70z", NE) +
          l("M27 36Q34 32 40 35M29 41Q34 37 40 41 34 45 29 41z", TE, 1.7) + l("M30 21Q46 15 66 22M31 26Q46 20 66 28", "#e9a878", 2) +
          l("M24 84Q36 85 42 74", TE, 1.4));
      }
      return K.R(0, 0, 120, 120, "#b5532f") + K.R(20, 9, 80, 102, "#f6d9a8") + l("M36 15H84M40 104H80", TE, 2.4) + l("M42 21H78", TE, 1.4) + cara(1) + cara(-1) + noche(K, N);
    }
  };

  L[8] = {
    que: "La copa de Sócrates al atardecer", tono: "#a8402f",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#c4513a") + K.R(0, 0, 120, 34, "#a23a34") + K.C(60, 62, 36, "#f4b45c") + K.R(0, 80, 120, 40, "#6b2430");
      o += l("M34 87H86M44 94H76", "#f4b45c", 2.4);
      // el brazo y la mano que sostiene el pie
      o += K.p("M57 78Q66 70 78 78L118 118 96 128 60 90z", "#e9a878") + K.p("M88 92L78 102 108 130 124 116z", "#f6e2bd");
      // el kílix
      o += l("M30 46Q14 38 12 48T32 56M90 46Q106 38 108 48T88 56", NE, 4.5);
      o += K.p("M26 41H94Q92 66 66 69L64 84H56L54 69Q28 66 26 41z", NE) + K.p("M42 98Q44 90 56 88L56 82H64V88Q76 90 78 98z", NE);
      o += K.p("M30 47H90Q89 53 86 57H34Q31 53 30 47z", TE) + l("M36 55l4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5", NE, 1.8);
      o += l("M54 74H68M53 80H68M55 86H68", "#e9a878", 5.4) + l("M55 77H65M55 83H65", "#a8603c", 1);
      return o + noche(K, N);
    }
  };

  L[9] = {
    que: "El cuadrado doble dibujado en la arena", tono: "#8f3f4a",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#e3bd8a") + K.p("M0 92Q40 84 120 98V120H0z", "#d3a570"), T = "#6b4426";
      o += K.p("M58 22L94 58 58 94 22 58z", "#a8434f") + K.R(22, 22, 36, 36, "#f6e2bd") + K.p("M58 22V58H22z", "#7a2c3b");
      o += l("M22 22H94V94H22zM58 22V94M22 58H94", T, 2.6) + l("M58 22L94 58 58 94 22 58z", "#fff3d9", 3.6);
      // la vara
      return o + l("M61 95L99 112", "#b98b57", 5) + l("M58 93L112 76", "#3b2417", 5) + noche(K, N);
    }
  };

  L[10] = {
    que: "El anillo de Giges", tono: "#7a3f6a",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#3f2145") + K.C(60, 66, 26, "#6a3a66");
      // el pastor, que se borra de un lado
      var d = "M60 50Q52 50 52 57T60 64Q46 65 44 92H76Q74 65 60 64 68 64 68 57T60 50z";
      o += '<defs><clipPath id="l10-a"><rect x="30" y="40" width="30" height="60"/></clipPath></defs><path d="' + d + '" fill="' + CR + '" clip-path="url(#l10-a)"/>' + '<path d="' + d + '" fill="none" stroke="' + CR + '" stroke-width="1.8" stroke-dasharray="3 3.4"/>';
      o += l("M46 92V56Q46 50 41 52", CR, 2.4) + K.C(60, 66, 32, "none", 'stroke="#d99a2e" stroke-width="10"') + K.p("M34 47A32 32 0 0 0 34 85", "none", 'stroke="#f7d584" stroke-width="3" stroke-linecap="round"');
      // el engaste
      o += K.p("M42 34L48 40H72L78 34 72 38z", "#a86f1c") + '<ellipse cx="60" cy="27" rx="20" ry="13" fill="#f0bd4e"/><ellipse cx="60" cy="26" rx="14" ry="8.5" fill="#8c2f45"/>' + l("M51 24Q55 20 60 20", "#e6a0a8", 2.4);
      return o + noche(K, N);
    }
  };

  L[11] = {
    que: "La salida de la caverna", tono: "#4f3f72",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#2a2145");
      // el muro iluminado y las sombras
      o += K.p("M0 26Q26 18 46 34 54 54 44 82L0 92z", "#b8653a") + K.p("M16 42H26L24 47Q31 54 27 62L25 68H17L15 62Q11 54 18 47z", "#4a2530") + K.C(38, 46, 3.6, "#4a2530") + K.p("M34 51H42L45 68H31z", "#4a2530") + l("M41 53L46 46", "#4a2530", 2.6);
      // la boca, el sol y la cuesta
      o += K.p("M70 48Q66 22 84 14 104 8 114 24 120 44 112 58L92 54z", "#fdeebf") + K.C(94, 29, 9, "#f2a93c");
      o += K.p("M56 120Q74 100 72 84 70 66 78 52L112 56Q120 80 120 120z", "#5d4f86") + K.p("M78 52L112 56 110 62 77 58z", "#8f80b8");
      // el que sale
      o += K.C(89, 37, 4, "#2a2145") + K.p("M86 42H93L95 56 90 60H84z", "#2a2145") + l("M87 58L84 65M92 58L95 64", "#2a2145", 3);
      // los que se quedan mirando la sombra
      [[18, 100], [40, 97], [62, 102]].forEach(function (v) { o += g("translate(" + v.join(" ") + ")", K.C(0, -8, 7, "#120d22") + K.p("M-11 24Q-12 0 0 0T11 24z", "#120d22") + l("M-6-12Q-8-7-6-4", "#e58a55", 1.8) + l("M-9 4Q-11 10-11 18", "#e58a55", 1.8)); });
      return o + noche(K, N);
    }
  };

  L[12] = {
    que: "La pajarera del Teeteto", tono: "#2f4470",
    dibujo: function (K, N) {
      function pajaro(t, c) { return g(t, K.p("M-12-1L-20 3-11 5Q0 10 7 1 8-3 13-4 10-9 5-8 0-7-1-2-6-4-12-1z", c) + K.C(6, -4.5, 1, "#1a2444")); }
      var o = K.R(0, 0, 120, 120, "#1f2c55") + K.C(98, 24, 6, CR), OR = "#e0a94a", i;
      o += K.p("M26 94V48Q28 18 60 16 92 18 94 48V94z", "#34487c");
      o += pajaro("translate(47 47)", "#8fa3cf") + pajaro("translate(76 62) scale(-1 1)", "#8fa3cf") + pajaro("translate(48 80) scale(1.15)", "#f6e7c4");
      // los barrotes
      for (i = 0; i < 7; i++) o += l("M" + (26 + i * 11.33).toFixed(1) + " 94V48Q" + (28 + i * 10.66).toFixed(1) + " 22 60 16", OR, i % 6 ? 1.7 : 3.4);
      o += l("M26 48H94", OR, 2.6) + K.R(20, 92, 80, 7, OR, 'rx="2"') + K.C(60, 12, 4, "none", 'stroke="' + OR + '" stroke-width="2.6"');
      // la mano que entra a buscar
      o += K.p("M120 72L92 74Q86 74 82 78L80 88 90 91 120 92z", TE) + l("M84 78L72 76M82 82L67 81M82 87L69 87", TE, 4.4) + l("M90 74Q86 69 79 70", TE, 4.6) + K.p("M104 72L124 71V93L104 92z", CR);
      return o + noche(K, N);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
