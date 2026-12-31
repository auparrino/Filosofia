/*
 * Estación 2, Aristóteles, los helenísticos y Roma (semanas 14-25): mosaico,
 * mármol y bronce.  Los tonos van del pórfido, por el mar y el jardín, al oro.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  var NE = "#241c1a", MA = "#f3eadb", OR = "#e0ab45";

  // a line with round ends
  function l(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  // the same drawing moved, turned or mirrored
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  // the joints of a mosaic, over everything
  function teselas(n, c, op) {
    return '<defs><pattern id="l' + n + '-t" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0H5M0 0V5" stroke="' + c + '" stroke-width=".9" fill="none"/></pattern></defs><rect width="120" height="120" fill="url(#l' + n + '-t)" opacity="' + op + '"/>';
  }
  function noche(K, N) { return N ? K.R(0, 0, 120, 120, "#0b1026", 'opacity=".2"') : ""; }

  L[14] = {
    que: "Este caballo, no la Idea de caballo", tono: "#8c2f45",
    dibujo: function (K, N) {
      var P = "#8a4a2c", S = "#5e2f1f", o = K.R(0, 0, 120, 120, "#ecdcc0") + K.C(60, 60, 54, "none", 'stroke="#8c2f45" stroke-width="5"') + K.R(8, 98, 104, 22, "#8c2f45");
      // las patas de atrás, la cola
      o += K.p("M42 66L36 80 41 98H35L30 80 32 64zM76 66L86 78 80 90 76 87 79 79 70 70z", S) + l("M30 52Q17 54 18 74T14 86", NE, 6);
      // el cuerpo, el cuello y la cabeza
      o += K.p("M28 58Q28 46 42 46 56 50 68 44 74 34 82 24L84 17 88 23Q94 25 102 37 103 42 97 42 91 41 88 38 85 42 85 54 84 66 74 72 58 76 44 70 40 78 32 82 26 72 28 58z", P);
      o += K.p("M32 74L42 72 32 84 27 98H21L26 82zM68 70L78 66 76 82V98H70V82z", P);
      // lo que tiene este y no otro
      o += K.p("M29 60Q29 50 37 49 47 50 43 57 50 60 45 66 39 63 36 70 28 68 29 60zM62 58Q68 54 71 59 70 66 64 66 58 64 62 58z", MA) + K.p("M88 25L93 28 100 38 96 38 90 33z", MA) + K.p("M70 86H76V95H70z", MA);
      o += l("M83 21Q72 28 66 43", NE, 5) + K.C(89, 31, 1.3, NE) + K.p("M69 95H77V99H69zM20 95H28V99H20z", NE);
      return o + teselas(14, "#f8efdc", 0.45) + noche(K, N);
    }
  };

  L[15] = {
    que: "La cama enterrada que echa un brote", tono: "#7d3a66",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#f0d9c4") + K.R(0, 58, 120, 62, "#5b2f4b") + K.R(0, 58, 120, 5, "#7d8f45"), M = "#d99a5e";
      o += K.p("M8 84l6 3-4 4zM100 72l7 1-3 5zM54 108l7-1-3 6zM24 70l4 2-4 3zM104 100l5-2v6z", "#7d4a68");
      // la cama
      o += K.R(22, 82, 74, 7, M) + K.R(28, 76, 62, 7, MA, 'rx="3"') + K.R(22, 70, 14, 9, "#c4576a", 'rx="4"');
      o += K.p("M20 72H26V104H20zM92 72H98V104H92z", M) + K.R(18, 84, 10, 4, "#a86a3a") + K.R(90, 84, 10, 4, "#a86a3a");
      // el brote
      function hoja(x, y, a, s) { return g("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", K.p("M0 0Q4-12 20-12 18 2 0 0z", "#4f7a3f") + l("M1-1L14-9", "#a9bf6a", 1.4)); }
      o += l("M60 82Q54 62 61 48T59 22", "#4f7a3f", 5) + hoja(59, 52, 0, 1.2) + hoja(59, 44, -72, 1.15) + hoja(61, 33, 12, 1) + hoja(59, 24, -80, 0.95) + hoja(59, 24, -20, 0.95);
      return o + noche(K, N);
    }
  };

  L[16] = {
    que: "Las esferas y el motor inmóvil", tono: "#5f4684",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, OR) + K.C(60, 60, 53, "#241b45"), F = ["#33285c", "#43366f", "#554688", "#6a5a9e"];
      [44, 35, 26, 17].forEach(function (r, i) { o += K.C(60, 60, r, F[i], 'stroke="#b9a9dc" stroke-width="1.5"'); });
      o += K.rueda(48.5, 16, function (a, x, y, i) { return K.C((60 + x).toFixed(1), (60 + y).toFixed(1), i % 3 ? 1.1 : 2, "#fbeecb"); });
      // los planetas, cada uno en su esfera
      [[44, 205, 5, "#e8794a"], [35, 318, 7.5, OR], [26, 120, 4.5, "#8fc4cf"], [17, 235, 5, "#f3eadb"], [44, 62, 4, "#d6627a"]].forEach(function (v) {
        var a = v[1] * Math.PI / 180;
        o += K.C((60 + Math.cos(a) * v[0]).toFixed(1), (60 + Math.sin(a) * v[0]).toFixed(1), v[2], v[3]);
      });
      return o + K.C(60, 60, 8, "#3f8a86") + K.p("M54 57Q58 52 63 55 60 60 62 64 56 65 54 57z", "#c9d08a") + noche(K, N);
    }
  };

  L[17] = {
    que: "El cuadrado de oposición", tono: "#45548c",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#2f3d73") + K.R(30, 30, 60, 60, "#f1e4c6");
      o += l("M30 30H90V90H30z", OR, 4) + l("M34 34L86 86M86 34L34 86", "#b22a35", 5.5);
      [[30, 30, "A"], [90, 30, "E"], [30, 90, "I"], [90, 90, "O"]].forEach(function (v, i) {
        o += K.C(v[0], v[1], 14, i % 3 ? "#f1e4c6" : OR, 'stroke="#241c1a" stroke-width="2"') + '<text x="' + v[0] + '" y="' + (v[1] + 7) + '" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#241c1a">' + v[2] + "</text>";
      });
      return o + noche(K, N);
    }
  };

  L[18] = {
    que: "Una golondrina que no hace verano", tono: "#316490",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#a9cbdc") + K.C(84, 40, 19, "#f7edcf") + K.p("M0 96Q30 84 62 94T120 90V120H0z", MA);
      // la rama, todavía sin hojas
      o += l("M-2 98Q30 108 58 98T98 92M22 102L14 88M48 101L58 110M74 95L84 82M90 93L102 99", "#4a3a3f", 3.6);
      // la golondrina
      o += g("translate(56 45) rotate(-14) scale(.96)", K.p("M-6 3Q-20-20-46-24-30-8-16 9L-42 30-18 20-26 38-4 18Q10 18 18 10L29 5 19 1Q22-20 46-30 14-28 4-2z", "#1f2f52") + K.p("M-10 16Q4 20 15 9 8 5 2 8-6 10-10 16z", MA) + K.p("M29 5L19 1 13 4 15 10z", "#a8402f") + K.C(18, 3.5, 1.2, MA));
      return o + noche(K, N);
    }
  };

  L[19] = {
    que: "La máscara de la tragedia", tono: "#226d82",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#1d5b6e") + K.p("M0 0H26Q32 60 14 120H0zM120 0H94Q88 60 106 120H120z", "#8c2f45") + K.p("M10 0H17Q22 60 5 120H-2zM110 0H103Q98 60 115 120H122z", "#ab4a5c"), i;
      o += l("M34 62Q26 84 32 104M86 62Q94 84 88 104", OR, 3.6);
      // el pelo
      for (i = 0; i < 7; i++) o += K.C((60 + Math.cos(Math.PI * (1 + i / 6)) * 28).toFixed(1), (46 + Math.sin(Math.PI * (1 + i / 6)) * 26).toFixed(1), 9.5, "#7a3b24");
      o += K.p("M31 44Q32 24 60 24T89 44Q90 72 82 88 74 104 60 104T38 88Q30 72 31 44z", MA) + K.p("M60 24Q89 24 89 44 90 72 82 88 74 104 60 104z", "#dccbb0");
      // las cejas, los ojos, la nariz y la boca
      o += l("M37 50Q46 38 55 42M83 50Q74 38 65 42", NE, 4) + K.p("M38 58Q46 49 54 55 48 64 38 58zM82 58Q74 49 66 55 72 64 82 58z", NE) + l("M60 48L56 69H63", "#a98f73", 3);
      return o + K.p("M43 90Q44 74 60 74T77 90Q70 83 60 83T43 90z", NE) + K.p("M50 78Q60 73 70 78L68 80Q60 77 52 80z", "#b5402c") + noche(K, N);
    }
  };

  L[20] = {
    que: "Diógenes en su tinaja", tono: "#1f7168",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#a5d0c0") + K.C(97, 28, 11, "#f9e3a0") + K.R(0, 90, 120, 30, "#e6cf9c") + K.p("M12 92H112L120 98H8z", "#b99a63"), P = "#e2b088";
      // la tinaja, acostada
      o += K.p("M10 62Q8 40 34 32 58 26 72 36H80V92H70Q50 100 28 92 11 86 10 62z", "#b5532f") + K.p("M12 74Q18 92 36 94 56 97 70 92H80V84Q46 92 12 74z", "#8a3a22");
      o += l("M36 33Q28 60 38 93M52 31Q46 60 53 95", "#e08a5a", 2.6) + '<ellipse cx="80" cy="64" rx="13" ry="30" fill="#e08a5a"/><ellipse cx="81" cy="64" rx="9.5" ry="25" fill="#3a1d18"/>';
      // Diógenes, sentado en la boca
      o += K.p("M74 90Q72 66 82 64 92 66 94 78L106 84V91H78z", "#4a6b8a") + l("M92 88H108", P, 5) + l("M84 70L99 74", P, 4.5) + l("M100 46V91", "#5a3a22", 3);
      o += K.C(85, 53, 8, P) + K.p("M77 52Q78 43 87 44 92 46 91 49L83 50 82 58 92 57Q95 68 87 72 77 68 77 52z", MA) + K.C(88.5, 53, 1.1, NE);
      return o + noche(K, N);
    }
  };

  L[21] = {
    que: "El átomo que se desvía", tono: "#3f7547",
    dibujo: function (K, N) {
      // cada átomo cae con su estela, todos derecho hacia abajo
      function cae(x, y, r, c, t) { return K.p("M" + (x - r) + " " + y + "L" + (x - 0.6) + " " + (y - r * 6) + "h1.2L" + (x + r) + " " + y + "z", t) + K.C(x, y, r, c); }
      var o = K.R(0, 0, 120, 120, "#1e4230");
      [[14, 74], [31, 40], [31, 100], [46, 70], [88, 38], [88, 104], [105, 72], [60, 24]].forEach(function (v) { o += cae(v[0], v[1], 6, "#b9d19a", "#3d6e49"); });
      // el que se desvía y choca
      o += l("M60 40Q60 60 66 67", "#e0a03a", 5) + cae(80, 66, 6, "#b9d19a", "#3d6e49") + K.C(68, 71, 9, "#f4c04f") + l("M60 84V114", "#5f8f62", 2.2, 'stroke-dasharray="1 6"');
      return o + l("M83 78L88 84M76 82L78 89M88 70L94 72", "#f7e2a0", 2.8) + noche(K, N);
    }
  };

  L[22] = {
    que: "El perro de Crisipo en el cruce", tono: "#6a7330",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#8f9a4c"), CA = "#f0e0b8";
      // un camino que se abre en tres
      o += '<g stroke-linecap="butt">' + l("M60 124V66L4 18M60 66V-4M60 66L116 18", CA, 19) + "</g>" + l("M14 40L24 28M24 48L34 37", "#b5532f", 3.6) + l("M53 14L67 26M67 14L53 26", "#b5532f", 3.6);
      // el perro
      o += K.p("M24 76Q30 66 48 69 62 72 72 65 76 54 86 53L88 47 93 54Q101 57 108 62 107 67 99 67 92 67 89 71 86 82 76 85L90 90 98 88 100 92 90 97 72 90Q60 88 50 86L38 92 28 104 22 102 30 88 24 84 12 94 7 91 19 80z", NE);
      o += K.p("M46 86L38 98 44 106 39 109 31 98 40 84zM74 84L84 100 80 104 68 90z", NE) + l("M26 74Q14 70 12 58", NE, 4) + l("M77 58L84 68", "#c8372a", 4) + K.C(95, 58.5, 1.3, MA);
      return o + teselas(22, "#fbf3dc", 0.32) + noche(K, N);
    }
  };

  L[23] = {
    que: "La roca que aguanta las olas", tono: "#8a6c20",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#e9c76c") + K.C(86, 30, 12, "#f8ebbd") + K.R(0, 74, 120, 46, "#2f6b78");
      // la ola que rompe
      o += K.p("M-4 100V56Q8 30 34 32 52 36 50 52 44 44 36 47 28 54 38 66L52 100z", "#3f8792") + K.p("M-4 56Q8 30 34 32 52 36 50 52 44 42 34 42 14 42 -4 70z", MA);
      o += K.p("M42 104L46 60 56 42 64 26 76 22 84 38 88 60 98 104z", "#5d4a3c") + K.p("M64 26L76 22 84 38 88 60 98 104H78L74 66 66 48z", "#43342c") + l("M56 48L62 58 58 72", "#8a7460", 2.4);
      o += [[42, 40, 4], [50, 28, 3], [40, 22, 2.4], [56, 18, 2]].map(function (v) { return K.C(v[0], v[1], v[2], MA); }).join("");
      o += K.p("M-4 92Q14 82 30 92T62 92 94 92 124 88V124H-4z", "#24545f") + l("M34 92Q46 84 60 91T92 91T108 88", MA, 4) + l("M10 104Q20 99 30 104T50 104M66 108Q76 103 86 108T106 107", "#6fa9ae", 2.6);
      return o + teselas(23, "#fbf3dc", 0.28) + noche(K, N);
    }
  };

  L[24] = {
    que: "La esponja de Apeles en el cuadro", tono: "#a5601f",
    dibujo: function (K, N) {
      var P = "#6b3a26", o = K.R(0, 0, 120, 120, "#cf8440") + l("M34 90L22 124M78 90L90 124", "#5a3218", 5) + K.R(16, 18, 76, 76, "#5a3218") + K.R(20, 22, 68, 68, "#f4e6c8");
      // el caballo del cuadro
      o += K.p("M20 90V58Q26 40 42 34L45 25 50 33Q60 38 68 56 71 64 65 67 57 69 52 62 47 60 45 66 44 80 50 90z", P) + K.p("M20 62Q24 42 40 34L43 25 47 34Q34 44 32 64L28 90H20z", NE) + K.C(53, 45, 2.2, MA) + l("M58 63L66 60", NE, 2);
      // la mancha que salió como espuma
      o += K.p("M62 62Q58 72 66 74 64 82 73 79 80 84 81 75 88 70 80 66 80 58 72 61 66 56 62 62z", "#fffdf6") + K.C(60, 80, 2.6, "#fffdf6") + K.C(83, 58, 2.4, "#fffdf6") + K.C(70, 69, 2, "#d9e0dc") + K.C(76, 73, 1.6, "#d9e0dc");
      // la esponja
      o += l("M90 60L95 55M92 72L98 70", "#fffdf6", 3) + g("translate(101 42) rotate(20)", K.p("M-12 2Q-14-8-4-9 4-14 10-7 16 0 10 7 2 13-6 9-12 9-12 2z", OR) + K.C(-4, -2, 2, "#a8701f") + K.C(4, -4, 1.6, "#a8701f") + K.C(3, 4, 2.2, "#a8701f") + K.C(-5, 5, 1.4, "#a8701f"));
      return o + noche(K, N);
    }
  };

  L[25] = {
    que: "La estatua que se esculpe sola", tono: "#a06c10",
    dibujo: function (K, N) {
      var o = K.R(0, 0, 120, 120, "#d99a2b") + K.C(60, 42, 46, "#eab64c") + K.C(60, 42, 34, "#f6d27a") + K.C(60, 42, 23, "#fdeeb8"), S = "#cbbda6";
      // el bloque sin tallar
      o += K.p("M26 120L30 84 44 78 78 80 92 88 96 120z", "#9c8c78") + K.p("M26 120L30 84 44 78 52 96 46 120z", "#b8a993");
      // el cuerpo
      o += K.p("M54 50H66V58Q84 60 86 72L78 84 72 92 48 88 42 80 34 72Q36 60 54 58z", MA) + K.p("M66 58Q84 60 86 72L78 84 72 92 62 90Q70 74 66 58z", S);
      o += K.p("M49 34Q49 22 60 22T71 34Q71 50 60 53 49 50 49 34z", MA) + K.p("M60 22Q71 22 71 34 71 50 60 53 65 40 60 22z", S) + K.p("M48 36Q44 18 60 17T72 36Q70 28 60 28T48 36z", "#a8987f") + l("M54 37H57M63 37H66M58 46H62", "#8a7a64", 1.6);
      // los brazos, el cincel y el mazo
      o += l("M38 70L30 88 48 92", MA, 9) + l("M83 70L98 60 90 44", S, 9) + l("M48 92L64 98", "#4a4a55", 4) + l("M96 42L78 48", "#5a3218", 4) + g("translate(77 48) rotate(-18)", K.R(-6, -9, 11, 18, "#7a4a24", 'rx="2"'));
      return o + l("M68 104L73 109M72 98L79 99M62 106L63 112", MA, 2.6) + noche(K, N);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
