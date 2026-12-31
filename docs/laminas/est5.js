/*
 * Las láminas de la estación 5 (semanas 53-64): la Ilustración, de Locke a
 * la ética de Kant.  La manera es la del siglo: papel recortado, porcelana,
 * lámina botánica, jaspe de Wedgwood.  Los tonos hacen un día entero: el
 * alba rosada, la mañana verde, el mediodía azul, el ocaso rojo, la noche.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};

  function trazo(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[53] = {
    que: "La corona sobre el zapato del zapatero", tono: "#a8485f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f2c9c4") + K.C(60, 56, 45, "#fbe6d8") + K.R(0, 92, 120, 28, "#a8485f"), i;
      // el zapato, con hebilla
      o += K.p("M29 60L55 60Q57 70 72 74Q95 78 97 92H29Q26 76 29 60z", "#33202b") + K.R(26, 92, 73, 5, "#6e3a30") + K.R(26, 92, 19, 10, "#6e3a30");
      o += K.p("M46 60Q50 72 66 76L73 66Q60 60 57 54z", "#4d3140") + '<rect x="57" y="65" width="13" height="10" rx="2" transform="rotate(24 63 70)" fill="none" stroke="#e0a93a" stroke-width="3.200"/>';
      // la corona
      o += K.p("M23 50L18 24 31 36 42 17 53 36 66 24 61 50z", "#e0a93a") + K.R(23, 48, 38, 8, "#b8791f");
      for (i = 0; i < 3; i++) o += K.C([18, 42, 66][i], [22, 15, 22][i], 4, "#a8485f") + K.C(31 + i * 11, 52, 2.2, "#fbe6d8");
      return o;
    }
  };

  L[54] = {
    que: "Las bellotas juntadas bajo el roble", tono: "#a35a1e",
    dibujo: function (K) {
      var hoja = "M0 0Q-9-3-6-10Q-15-12-9-20Q-16-25-8-30Q-8-40 0-42Q8-40 8-30Q16-25 9-20Q15-12 6-10Q9-3 0 0z";
      var bellota = function (x, y, a, s) {
        return g("translate(" + x + " " + y + ") rotate(" + a + ") scale(" + s + ")", trazo("M0-14V-22", "#5b3517", 3) + K.p("M-10-6Q-11 12 0 21Q11 12 10-6z", "#d18a34") + K.p("M-6-4Q-7 8-2 14Q-3 4-2-4z", "#eebd70") + K.p("M-13-4Q-13-16 0-16T13-4Q0 0-13-4z", "#6f4320") + trazo("M-9-9L-4-4M-2-14L5-5M-5-13L-9-9M5-14L10-8", "#a0703c", 1.6));
      };
      var o = K.R(0, 0, 120, 120, "#f7e6c0") + K.C(60, 60, 60, "#f2d9a4") + K.C(60, 58, 47, "#fbf0d6");
      o += g("translate(56 44) rotate(-62)", K.p(hoja, "#7c8f3c") + trazo("M0 0V-34", "#55662a", 1.8)) + g("translate(64 44) rotate(58)", K.p(hoja, "#94a54a") + trazo("M0 0V-34", "#55662a", 1.8)) + g("translate(60 44) rotate(-4) scale(.82)", K.p(hoja, "#5f7430") + trazo("M0 0V-34", "#44521f", 2));
      return o + bellota(41, 67, 24, 1.35) + bellota(79, 72, -16, 1.35);
    }
  };

  L[55] = {
    que: "El árbol dentro del ojo que mira", tono: "#66752a",
    dibujo: function (K) {
      var ojo = "M8 62Q32 26 60 26T112 62Q88 96 60 96T8 62z";
      var o = K.R(0, 0, 120, 120, "#dfe3b4") + K.p("M14 50Q34 16 62 16T106 48Q84 26 60 26T14 50z", "#66752a");
      o += '<clipPath id="l55-a"><path d="' + ojo + '"/></clipPath>' + K.p(ojo, "#fffdf2") + '<g clip-path="url(#l55-a)">' + K.C(60, 61, 35, "#33501f") + K.C(60, 61, 31, "#bfe0e4") + K.p("M29 72Q60 62 91 72L84 86 60 93 36 86z", "#8fae45") + "</g>";
      o += K.p("M56 82Q59 68 57 58H64Q62 68 66 82z", "#5b3b24") + K.C(48, 53, 10, "#3f6b2c") + K.C(73, 53, 10, "#3f6b2c") + K.C(60, 46, 14, "#3f6b2c") + K.C(56, 42, 7, "#6f9a3c") + K.C(70, 49, 5, "#6f9a3c") + K.C(44, 50, 4, "#6f9a3c");
      return o + trazo(ojo, "#2e3414", 4) + trazo("M24 86L18 95M42 96L39 106M60 99V110M78 96L81 106M96 86L102 95", "#66752a", 3.4);
    }
  };

  L[56] = {
    que: "Una bola de billar golpea a otra", tono: "#23744a",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#2f8a58") + K.p("M0 0H120V24H0z", "#6b3a1e") + K.R(0, 24, 120, 5, "#1c5a39") + K.R(0, 20, 120, 4, "#c98d4a"), i;
      for (i = 0; i < 3; i++) o += K.p("M" + (24 + i * 36) + " 7l4 4-4 4-4-4z", "#f3dfb6");
      // el taco y la estela
      o += K.p("M-4 98L20 84 22 88-2 106z", "#e9c489") + K.p("M20 84L25 81 27 85 22 88z", "#3d6fa5");
      o += '<ellipse cx="46" cy="87" rx="20" ry="5" fill="#1c5a39"/><ellipse cx="88" cy="70" rx="20" ry="5" fill="#1c5a39"/>';
      o += K.C(43, 70, 18, "#fff8e6") + K.p("M28 80A18 18 0 0 0 61 71Q48 84 28 80z", "#dcccab") + K.C(37, 63, 4, "#fff");
      o += K.C(85, 53, 18, "#c2302c") + K.p("M70 63A18 18 0 0 0 103 54Q90 67 70 63z", "#8c1d22") + K.C(79, 46, 4, "#f3a79a");
      return o + trazo("M65 82L78 77M69 88L79 84", "#bfe3c4", 2.6);
    }
  };

  L[57] = {
    que: "Un perfil hecho de percepciones sueltas", tono: "#1c7270",
    dibujo: function (K) {
      var cara = "M34 106Q47 100 46 87Q31 78 31 55Q31 21 62 20Q83 21 85 39Q83 45 86 50L98 64Q99 68 91 69Q89 72 94 74L89 77 92 80Q88 83 89 86Q88 93 74 91Q71 97 76 106z";
      var c = ["#d9573f", "#f0b23c", "#fdf3df", "#4aa39a", "#7a3f63", "#e98a5a", "#2d5f8a", "#f0d38a", "#b33a4e"], o, i;
      o = K.R(0, 0, 120, 120, "#1c7270") + K.C(60, 60, 50, "#cfe6dc") + '<clipPath id="l57-a"><path d="' + cara + '"/></clipPath><g clip-path="url(#l57-a)">' + K.R(20, 10, 90, 100, "#14383f");
      for (i = 0; i < 9; i++) o += K.p("M" + (20 + i * 2) + " " + (16 + i * 10.4) + "L104 " + (8 + i * 11) + "V" + (16.500 + i * 11) + "L" + (20 + i) + " " + (25 + i * 10.4) + "z", c[i]);
      o += "</g>" + trazo(cara, "#14383f", 2.6);
      // la coleta, atada con una cinta, y las tiras que entran y salen
      o += K.p("M35 66Q17 68 19 90Q32 90 38 76z", "#14383f") + K.p("M37 64L25 59 26 74z", "#d9573f");
      o += '<g transform="rotate(-8 60 60)">' + K.R(88, 26, 15, 7, "#f0b23c") + K.R(97, 39, 8, 6, "#d9573f") + K.R(17, 31, 12, 7, "#7a3f63") + K.R(18, 44, 7, 6, "#2d5f8a") + "</g>";
      return o;
    }
  };

  L[58] = {
    que: "La regadera en el jardín de Cándido", tono: "#24789c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#bfe1ea") + K.C(92, 28, 11, "#fff3c4") + K.p("M0 78Q30 66 60 74T120 72V120H0z", "#8db255") + K.p("M0 94Q60 84 120 94V120H0z", "#7a4a2c"), i;
      o += trazo("M4 106Q60 96 116 106", "#5b3420", 3);
      // la regadera
      o += g("rotate(14 54 48)", trazo("M30 40Q10 40 18 62 22 70 32 66", "#a55a28", 5) + trazo("M36 32Q50 14 64 32", "#a55a28", 5) + K.p("M66 58L88 32 93 36 68 70z", "#a55a28") + K.p("M83 28L99 41 95 46 79 33z", "#7a3d1a") + K.p("M32 32H68L70 72H30z", "#d9813c") + K.p("M37 36H43L42 68H35z", "#f2b678") + K.R(30, 48, 40, 4, "#a55a28"));
      for (i = 0; i < 4; i++) o += trazo("M" + (94 - i * 4) + " " + (58 + (i % 2) * 3) + "v7m0 7v6", "#24789c", 2.8);
      // los brotes
      [[34, 1], [60, 0.85], [88, 1.15]].forEach(function (b) {
        o += g("translate(" + b[0] + " 102) scale(" + b[1] + ")", trazo("M0 0V-12", "#2f6b34", 3.4) + K.p("M0-9Q-14-8-15-20Q-2-20 0-9zM0-9Q14-8 15-20Q2-20 0-9z", "#3f8a3e"));
      });
      return o;
    }
  };

  L[59] = {
    que: "El primer cerco: «esto es mío»", tono: "#35679e",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#a9cbe6") + K.p("M0 52Q26 34 54 46T120 40V120H0z", "#7fa36b") + K.p("M0 62Q60 48 120 60V120H0z", "#e2b94e"), i, x, h;
      // el trigo de adentro
      for (i = 0; i < 15; i++) o += trazo("M" + (8 + i * 7.6) + " " + (70 + (i % 3) * 4) + "l1.500-7", "#a87a22", 2.4);
      o += K.p("M0 90Q60 80 120 90V120H0z", "#5d8a4c");
      // el cerco
      o += K.R(0, 66, 120, 6, "#8a5a34") + K.R(0, 84, 120, 6, "#8a5a34");
      for (i = 0; i < 6; i++) { x = 9 + i * 19; h = 52 + (i % 2) * 3; o += K.p("M" + x + " 102V" + h + "l5-8 5 8V102z", "#5a3520") + K.R(x, h, 3, 102 - h, "#7b4d2c"); }
      // el cartel
      o += '<g transform="rotate(-4 60 48)">' + K.R(33, 33, 54, 25, "#fbf0d4", 'stroke="#3a2115" stroke-width="3"') + '<text x="60" y="51" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17" fill="#3a2115">MÍO</text></g>';
      return o + trazo("M20 22q4-4 7 0 3-4 7 0M88 20q3-3 6 0 3-3 6 0", "#35679e", 2);
    }
  };

  L[60] = {
    que: "El grillete abierto y la cadena rota", tono: "#74528f",
    dibujo: function (K) {
      // jaspe: relieve blanco sobre lila, en un óvalo de perlas
      var bl = "#fdf8f2", o = K.R(0, 0, 120, 120, "#74528f") + K.C(60, 60, 53, "#8d6cab") + K.rueda(51, 40, function (a, x, y) { return K.C((60 + x).toFixed(1), (60 + y).toFixed(1), 1.7, bl); });
      var es = function (x, y, a) { return '<rect x="-10" y="-6" width="20" height="12" rx="6" transform="translate(' + x + " " + y + ") rotate(" + a + ')" fill="none" stroke="' + bl + '" stroke-width="4.600"/>'; };
      // el grillete abierto y la cadena, rota en el último eslabón
      o += g("translate(46 74) rotate(35)", trazo("M-7-17A19 19 0 1 0 17-7", "#5c3f75", 9, 'transform="translate(2.500 1)"') + trazo("M-7-17A19 19 0 1 0 17-7", bl, 9) + K.C(-6, -18, 6.500, bl) + K.C(-6, -18, 2.2, "#74528f") + K.C(18, -6, 6.500, bl) + K.C(18, -6, 2.2, "#74528f"));
      o += trazo("M65 71L72 66", bl, 4) + es(74, 63, -25) + es(85, 50, -72) + trazo("M80 38Q79 30 85 28M91 40Q95 37 94 33", bl, 4.600);
      return o + trazo("M88 22L89 15M96 25L101 19M99 32H106", "#f6d98a", 3);
    }
  };

  L[61] = {
    que: "Una mujer habla desde la tribuna", tono: "#a32f40",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f7ead6"), t = "#1d2445";
      o += K.rueda(1, 12, function (a, x, y, i) { var b = a + 0.262; return K.p("M62 46L" + (62 + Math.cos(a) * 110).toFixed(0) + " " + (46 + Math.sin(a) * 110).toFixed(0) + "L" + (62 + Math.cos(b) * 110).toFixed(0) + " " + (46 + Math.sin(b) * 110).toFixed(0) + "z", i % 2 ? "#a32f40" : "#e2959a"); });
      // la figura: cofia, pañuelo, el brazo en alto
      o += K.C(60, 48, 32, "#f7ead6") + trazo("M68 56Q83 49 87 26", t, 8) + K.C(88, 22, 5, t) + trazo("M46 58Q33 66 42 77", t, 8);
      o += K.p("M42 80Q45 66 41 58Q46 49 57 49Q69 49 73 58Q68 66 73 80z", t) + K.p("M44 56Q57 46 70 56L58 70z", "#fdf6ea", 'stroke="' + t + '" stroke-width="1.600"');
      o += K.p("M50 24H64L66 31 71 38 67 40 67 45Q65 49 60 48V54H50z", t);
      o += K.p("M62 21Q56 12 46 17Q35 22 38 36Q40 46 50 47Q55 40 54 33Q58 27 66 26Q66 22 62 21z", "#fdf6ea", 'stroke="' + t + '" stroke-width="1.600"') + trazo("M61 22Q51 24 48 44", "#a32f40", 3.4);
      // la tribuna, con la escarapela
      o += K.R(28, 76, 64, 8, "#8a5a34") + K.p("M33 84H87L83 120H37z", "#5a3520") + K.p("M40 89H80L78 120H42z", "#74472a");
      return o + K.C(60, 100, 10, "#2f4f9a") + K.C(60, 100, 6.800, "#fdf6ea") + K.C(60, 100, 3.600, "#c2303c");
    }
  };

  L[62] = {
    que: "Gira el espectador, no las estrellas", tono: "#5d3a7c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#4a3585"), r = K.azar(62), i, a, b, R, x0 = 72, y0 = 40, q = function (n) { return n.toFixed(1); };
      for (i = 0; i < 13; i++) {
        R = 9 + i * 7; a = r() * 6.28; b = a + 1.5 + r() * 2;
        o += trazo("M" + q(x0 + R * Math.cos(a)) + " " + q(y0 + R * Math.sin(a)) + "A" + R + " " + R + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + q(x0 + R * Math.cos(b)) + " " + q(y0 + R * Math.sin(b)), ["#f6d98a", "#b79be0", "#fff4da", "#e58fa0"][i % 4], 2.4);
      }
      o += K.C(x0, y0, 3.600, "#fff4da");
      // la Tierra y el espectador, con tricornio y catalejo
      o += K.p("M0 98Q60 78 120 98V120H0z", "#120c2b") + trazo("M22 108Q60 95 96 107M96 107l-9-6M96 107l-10 4", "#f6d98a", 3);
      o += K.p("M34 90L37 66Q38 58 45 58T53 66L58 90z", "#120c2b") + K.C(46, 51, 6.500, "#120c2b") + K.p("M35 48Q40 38 49 40Q56 41 58 47Q46 45 35 48z", "#120c2b") + trazo("M50 66L60 56", "#120c2b", 5) + trazo("M53 53L70 42", "#120c2b", 5.500) + trazo("M61 48L70 42", "#e0a93a", 5.500);
      return o;
    }
  };

  L[63] = {
    que: "Táleros reales y táleros solo pensados", tono: "#36427f",
    dibujo: function (K) {
      var o = K.R(0, 0, 60, 120, "#36427f") + K.R(60, 0, 60, 120, "#e6e0ee"), i, y;
      var e = function (x, y2, f, s) { return '<ellipse cx="' + x + '" cy="' + y2 + '" rx="19" ry="7" fill="' + f + '" ' + s + "/>"; };
      for (i = 0; i < 5; i++) {
        y = 92 - i * 9;
        o += K.p("M16 " + (y - 6) + "V" + y + "A19 7 0 0 0 54 " + y + "V" + (y - 6) + "z", "#b57a1c") + e(35, y - 6, "#f0bd4a", 'stroke="#8a5612" stroke-width="1.200"');
        o += trazo("M66 " + (y - 5) + "V" + y + "A19 7 0 0 0 104 " + y + "V" + (y - 5), "#36427f", 1.8, 'stroke-dasharray="3.500 4"');
      }
      o += '<ellipse cx="85" cy="50" rx="19" ry="7" fill="none" stroke="#36427f" stroke-width="1.800" stroke-dasharray="3.500 4"/>';
      // la moneda de canto, igual en los dos lados
      o += K.C(37, 29, 15, "#f0bd4a") + '<circle cx="37" cy="29" r="11" fill="none" stroke="#b57a1c" stroke-width="2"/>' + K.p("M30 34L28.500 24 33 28 37 21 41 28 45.500 24 44 34z", "#8a5612");
      o += '<circle cx="83" cy="29" r="15" fill="none" stroke="#36427f" stroke-width="2.400" stroke-dasharray="4 4"/>' + trazo("M76 34L74.500 24 79 28 83 21 87 28 91.500 24 90 34z", "#36427f", 1.8, 'stroke-dasharray="3 3.500"');
      return o;
    }
  };

  L[64] = {
    que: "La sombra del asesino a la puerta", tono: "#1f2a52",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#1f2a52"), i;
      for (i = 0; i < 7; i++) o += K.p("M" + [18, 30, 14, 100, 108, 92, 22][i] + " " + [40, 24, 62, 36, 58, 20, 80][i] + "l1.500 3.500 3.500 1.500-3.500 1.500-1.500 3.500-1.500-3.500-3.500-1.500 3.500-1.500z", "#f6e3a8");
      // la puerta entornada y la luz que sale
      o += K.p("M36 100V38Q36 16 60 16T84 38V100z", "#0f1530") + K.p("M42 100V40Q42 22 60 22T78 40V100z", "#f7c65a") + K.p("M42 100H78L104 120H16z", "#e8a63c");
      o += K.p("M78 40Q78 22 60 22L58 24V106L78 100z", "#7a2f34") + K.p("M62 34Q72 32 74 42V60L62 62zM62 68L74 66V94L62 98z", "#99434a") + K.C(62.500, 65, 2.4, "#f7c65a");
      // la sombra, con el puñal a la espalda
      o += K.p("M30 120Q28 88 38 80Q35 78 36 72L31 70 38 66Q40 57 48 57T57 66L64 70 58 72Q59 78 56 80Q68 86 68 120z", "#0a0e22");
      return o + trazo("M66 98L76 92", "#0a0e22", 7) + K.p("M74 88L79 96 96 78z", "#e9edf6") + trazo("M72 86L80 99", "#c9973a", 3.4);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
