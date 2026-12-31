/*
 * Las láminas de la estación 6 (semanas 66-77): del último Kant a Nietzsche.
 * La manera es la del siglo del vapor: xilografía, afiche, lámina de
 * enciclopedia, plano de ingeniero.  Los tonos siguen las estaciones: la
 * tormenta violeta, el azul, los verdes del bosque, el otoño ocre y rojo, el
 * vino y, al final, la noche que anuncia el loco.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};

  function trazo(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function n1(x) { return x.toFixed(1); }

  L[66] = {
    que: "Alguien, a salvo, mira la tormenta", tono: "#66508f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#a99bc9");
      o += K.p("M0 74L20 44 30 54 56 14 78 48 90 36 120 72V120H0z", "#66508f") + K.p("M56 14L78 48 66 44 60 56 50 42 40 46 45 31z", "#efe9f7") + K.p("M90 36L104 53 94 50 88 56 82 45z", "#efe9f7");
      // las nubes y el rayo
      o += K.p("M0 0H120V26Q108 34 98 26 88 36 76 26 64 32 56 22 44 32 34 24 22 34 12 26 4 30 0 26z", "#3a2c5c") + K.p("M92 24L78 48 88 47 80 72 104 41 93 42 102 24z", "#ffe08a");
      o += K.p("M0 86Q20 74 40 84T80 82T120 84V120H0z", "#cfc6e4") + K.p("M0 96Q24 86 50 95T120 92V120H0z", "#e9e3f3");
      // la roca y el que mira
      return o + K.p("M8 120L18 100 30 95 48 95 60 104 72 120z", "#231a3a") + K.p("M32 96L33 84 31 74Q32 68 38 68T45 74L44 84 46 96H40L39 87 37 96z", "#231a3a") + K.C(38, 63, 4.800, "#231a3a") + trazo("M45 77L51 95", "#231a3a", 2.4);
    }
  };

  L[67] = {
    que: "La flor azul de Novalis", tono: "#2c5fae",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#14284f") + K.C(60, 50, 42, "#1f4480") + K.C(60, 50, 33, "#3a6fb4"), r = K.azar(1802), i;
      for (i = 0; i < 22; i++) o += K.C(n1(r() * 120), n1(r() * 100), n1(0.7 + r()), "#fdf0c8");
      o += trazo("M60 54Q56 86 62 120", "#5c9a6e", 4) + K.p("M60 100Q34 98 28 78Q52 76 60 100zM60 108Q82 104 92 84Q66 84 60 108z", "#5c9a6e") + trazo("M34 82Q50 88 59 100M88 88Q70 94 61 108", "#2f6148", 1.6);
      o += g("translate(60 48)", K.rueda(1, 6, function (a) { return '<path d="M0 0Q-17-14-10-29L0-35 10-29Q17-14 0 0z" fill="#8fc1f2" transform="rotate(' + n1(a * 57.3 + 30) + ')"/>'; }) + K.rueda(1, 6, function (a) { return '<path d="M0 0Q-9-12-5-22L0-26 5-22Q9-12 0 0z" fill="#4c86d6" transform="rotate(' + n1(a * 57.3) + ')"/>'; }) + K.C(0, 0, 8, "#fbe3a0") + K.C(0, 0, 4, "#d9963a"));
      return o;
    }
  };

  L[68] = {
    que: "El siervo y su sombra con corona", tono: "#1f6c70",
    dibujo: function (K) {
      var t = "#0e2226", o = K.R(0, 0, 120, 120, "#efd49c") + K.R(0, 96, 120, 24, "#1f6c70"), s;
      // la sombra en la pared, enorme y en jarras, con corona
      var so = "#ab7631";
      o += g("translate(84 100) scale(1.280)", K.p("M-10 0L-8-20-11-34Q-10-44 1-44T13-34L10-20 12 0H4L1-14-2 0z", so) + K.C(1, -51, 7, so) + trazo("M-7-38L-18-29-9-22M9-38L20-29 11-22", so, 5) + K.p("M-7-55L-10-68-4-62 1-70 6-62 12-68 9-55z", so));
      // el siervo con el martillo en alto
      s = "M-9 0L-7-18-10-32Q-10-42 0-42Q8-42 10-34L8-18 11 0H4L0-14-3 0z";
      o += g("translate(35 104) scale(1.050)", K.p(s, t) + K.C(2, -49, 6.500, t) + trazo("M7-36L18-44 14-58M-6-36L4-25 17-26", t, 5) + trazo("M14-54L20-66", t, 2.6) + K.p("M12-70L26-64 23-57 9-63z", t));
      // el yunque y las chispas
      o += K.p("M46 80H78Q74 88 66 88V95L72 104H50L56 95V88Q48 87 46 80z", t) + K.R(56, 76, 15, 4, "#e2572b") + trazo("M74 73L82 66M76 77H86M70 71L73 62", "#e2572b", 2.6);
      return o;
    }
  };

  L[69] = {
    que: "El búho de Minerva al anochecer", tono: "#3f6b45",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#28473a") + K.R(0, 44, 120, 20, "#4b7a55") + K.R(0, 64, 120, 16, "#a9b767") + K.R(0, 80, 120, 40, "#f0d27c"), i, c = "#1a2a22";
      o += K.C(60, 98, 15, "#f6ead0");
      // la ciudad, abajo: un frontón y chimeneas
      o += K.p("M0 120V104H14V94H18V104H26V108H36L60 97 84 108H94V98H99V108H106V90H110V108H120V120z", c);
      for (i = 0; i < 2; i++) {
        o += g("translate(60 52) scale(" + (i ? -1 : 1) + " 1)", K.p("M6-10Q26-34 52-30Q55-18 50-14Q50-4 43-2Q41 8 33 8Q28 17 18 16Q10 16 5 12z", "#7b5a34") + K.p("M8-6Q26-26 50-25Q48-19 40-17Q28-14 12 4z", "#c79a5c") + trazo("M46-13L30-5M41-1L26 3M32 9L19 8", "#4c351c", 2));
      }
      o += K.p("M60 88L46 76 50 64H70L74 76z", "#4c351c") + '<ellipse cx="60" cy="58" rx="15" ry="20" fill="#a87a45"/>' + K.p("M42 26L48 32Q60 24 72 32L78 26Q80 50 60 53Q40 50 42 26z", "#7b5a34") + K.C(51.500, 39, 8.500, "#f6ead0") + K.C(68.500, 39, 8.500, "#f6ead0") + K.C(52.500, 39, 4.600, c) + K.C(67.500, 39, 4.600, c) + K.p("M60 41l3.500 5-3.500 6-3.500-6z", "#f0b23c");
      return o + trazo("M53 60l3 3 3-3M61 60l3 3 3-3M57 68l3 3 3-3", "#f6ead0", 1.8) + trazo("M53 78v5M67 78v5", "#f0b23c", 3);
    }
  };

  L[70] = {
    que: "El péndulo entre dolor y aburrimiento", tono: "#746d24",
    dibujo: function (K) {
      var o = K.R(0, 0, 60, 120, "#c2492c") + K.R(60, 0, 60, 120, "#c9c5a4"), i, a, b = "#2a2712";
      // de un lado, las espinas; del otro, nada
      for (i = 0; i < 6; i++) o += K.p("M" + [0, 0, 0, 10, 24, 40][i] + " " + [40, 62, 82, 120, 120, 120][i] + "l" + [[24, 8], [22, 0], [22, -8], [12, -26], [6, -22], [3, -18]][i].join(" ") + "L" + [0, 0, 0, 20, 34, 49][i] + " " + [52, 72, 94, 120, 120, 120][i] + "z", "#7c2417");
      for (i = 0; i < 4; i++) o += K.R(72, 88 + i * 8, 48, 1.8, "#a9a582");
      o += K.p("M44 0H76V14L60 24 44 14z", b);
      for (i = 0; i < 5; i++) {
        a = [-36, -18, 0, 18, 36][i];
        o += '<g transform="rotate(' + -a + ' 60 14)" opacity="' + [0.28, 0.32, 0.38, 0.5, 1][4 - i] + '">' + K.R(58.500, 14, 3, 62, b) + K.C(60, 78, i ? 11 : 13, i ? b : "#e8b740") + (i ? "" : '<circle cx="60" cy="78" r="13" fill="none" stroke="' + b + '" stroke-width="3"/>' + K.C(56, 74, 3, "#fbe9b0")) + "</g>";
      }
      return o + K.C(60, 14, 5, "#e8b740");
    }
  };

  L[71] = {
    que: "Abraham e Isaac suben al monte Moria", tono: "#96641c",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f3dba4") + K.C(84, 32, 14, "#fff6d8"), t = "#2c1a0c", i;
      o += K.p("M0 120V96L70 44 84 36 100 48 120 74V120z", "#c98f3c") + K.p("M84 36L100 48 120 74V120H86L92 80 80 62z", "#96641c");
      for (i = 0; i < 7; i++) o += trazo("M" + (98 + i * 3) + " " + (58 + i * 8) + "l-8 10", "#6b4413", 2);
      // la cuesta y los dos: el viejo con el fuego y el cuchillo, el chico con la leña
      o += K.p("M0 120V108L112 62 120 74V120z", "#5f3a12");
      o += g("translate(40 95) scale(1.100)", K.p("M-9 2L-7-22Q-6-33 1-33T9-22L11-2z", t) + K.C(3, -38, 6, t) + K.p("M3-37H9L9-28 6-23z", "#f7ecd2") + trazo("M6-25L16-20", t, 4.600) + trazo("M16-34V-3", t, 2.6) + trazo("M-5-25L-12-15", t, 4.600) + g("translate(-13 -14) rotate(24)", K.p("M-3.500 2H4V22L-3.500 14z", "#fffaf0", 'stroke="' + t + '" stroke-width="1.400"') + K.R(-5.500, 0, 11, 3, "#a8431f")));
      o += g("translate(83 77) scale(1.050)", K.p("M-7 3L-5-16Q-4-24 1-24T7-16L9-4z", t) + K.C(3, -29, 5.500, t) + trazo("M-16-12L-1-23M-15-17L1-28M-13-7L2-18", "#a8431f", 4));
      return o;
    }
  };

  L[72] = {
    que: "Un hombre proyecta su figura, hecha Dios", tono: "#ab5718",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#7d4324"), t = "#1c0c06";
      o += K.p("M50 80L55 18 106 60 54 84z", "#d1893f") + K.C(76, 44, 34, "#ffd98a");
      o += g("translate(76 46)", K.rueda(1, 16, function (a, x, y, j) { return '<path d="M-2.200-16L0-' + (j % 2 ? 27 : 31) + ' 2.200-16z" fill="#c9701f" transform="translate(0 -10) rotate(' + n1(a * 57.3) + ')"/>'; }));
      var hombre = function (c) { return K.C(0, -11, 7, c) + K.p("M-13 20Q-13-2 0-2T13 20z", c); };
      o += K.C(76, 36, 14, "#ffd98a") + g("translate(76 48) scale(1.250)", hombre("#ab5718"));
      // la linterna mágica y el hombre
      o += K.p("M0 104H120V120H0z", t) + g("translate(26 94)", K.C(0, -13, 7, t) + K.p("M-13 20Q-13-4 0-4T13 20z", t));
      o += trazo("M31 95L39 92", t, 5) + g("translate(47 85) rotate(-36)", K.R(-9, -8, 18, 16, "#c9402a") + K.R(9, -5, 7, 10, "#e8b740") + K.R(-5, -14, 8, 6, "#8c2a1a")) + K.R(43, 92, 5, 14, "#8c2a1a");
      return o;
    }
  };

  L[73] = {
    que: "La mesa de la mercancía, que baila", tono: "#a8331f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f0dcb8"), t = "#2a1510", i;
      // la fábrica
      o += K.C(86, 34, 9, "#d9b98a") + K.C(98, 24, 12, "#d9b98a") + K.C(30, 30, 8, "#d9b98a") + K.C(20, 20, 11, "#d9b98a") + K.p("M0 120V78L14 68V78L28 68V78H34L36 38H42L44 78H76L78 42H84L86 78L100 68V78L120 66V120z", "#dd9a78");
      for (i = 0; i < 8; i++) o += K.R(6 + i * 14, 86, 6, 7, "#fbe6c0");
      o += K.R(0, 100, 120, 20, t);
      // la mesa, en puntas de pie, y su etiqueta
      o += g("translate(58 58) rotate(-12)", trazo("M-10 6L-18 22-10 40M8 6L16 20 6 38", "#6e2417", 5) + trazo("M-28 6L-38 26-26 42-32 47M27 6L38 24 28 40 36 44", "#a8331f", 6.500) + K.R(-38, -6, 76, 11, "#a8331f") + K.R(-38, -6, 76, 4, "#e0674a") + trazo("M34 4L38 12", t, 1.8) + K.p("M32 13L44 11 47 28 35 30z", "#fffaf0", 'stroke="' + t + '" stroke-width="1.800"') + trazo("M36.500 19l6-1M37.500 24l6-1", t, 1.8));
      return o + trazo("M14 56Q10 64 14 72M108 50Q113 58 109 66M22 60Q19 65 22 70M100 88Q104 92 100 97", t, 2.4);
    }
  };

  L[74] = {
    que: "El panóptico de Bentham, visto desde arriba", tono: "#8f2f3f",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#8f2f3f") + K.C(60, 60, 54, "#f3e2cf"), i, a, m = 14, f = function (r, b) { return n1(60 + r * Math.cos(b)) + " " + n1(60 + r * Math.sin(b)); }, d = Math.PI / m;
      // la mirada de la torre, sobre tres celdas
      for (i = 0; i < m; i++) { a = i * 2 * d; o += K.p("M" + f(50, a - d) + "A50 50 0 0 1 " + f(50, a + d) + "L" + f(33, a + d) + "A33 33 0 0 0 " + f(33, a - d) + "z", i > 9 && i < 13 ? "#f2b84a" : "#d3a59a", 'stroke="#4a1822" stroke-width="2.600"') + K.C(n1(60 + 42 * Math.cos(a)), n1(60 + 42 * Math.sin(a)), 3, "#4a1822"); }
      o += K.p("M60 60L" + f(33, 19 * d) + "A33 33 0 0 1 " + f(33, 25 * d) + "z", "#f2b84a");
      return o + K.C(60, 60, 13, "#4a1822") + K.p("M50 60Q60 50 70 60Q60 70 50 60z", "#f3e2cf") + K.C(60, 60, 4, "#8f2f3f");
    }
  };

  L[75] = {
    que: "Un ñandú y un tren pampeano", tono: "#9a3f62",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f6c9a8") + K.R(0, 0, 120, 30, "#e9a5a0") + K.C(28, 62, 15, "#fff0c8"), t = "#3a1a2c", i;
      o += K.C(66, 44, 5, "#fdeee0") + K.C(56, 39, 7, "#fdeee0") + K.C(43, 33, 9, "#fdeee0") + K.C(26, 27, 11, "#fdeee0");
      // el tren, lejos
      o += K.R(0, 62, 120, 3, "#9a3f62") + K.R(2, 52, 17, 9, "#9a3f62") + K.R(22, 52, 17, 9, "#9a3f62") + K.R(42, 50, 11, 11, "#9a3f62") + K.R(53, 54, 18, 7, "#9a3f62") + K.R(64, 47, 4, 8, "#9a3f62") + K.p("M71 61H77L71 55z", "#9a3f62");
      o += K.R(0, 65, 120, 55, "#c98a4e") + K.p("M0 92Q60 80 120 92V120H0z", "#8a5a34");
      for (i = 0; i < 9; i++) o += trazo("M" + (6 + i * 14) + " " + (96 + (i % 3) * 7) + "l-3-7m3 7l0-9m0 9l3-7", "#5c3a22", 1.6);
      // el ñandú
      o += trazo("M66 80L56 94 60 110 68 111M76 80L88 92 80 106 86 110", t, 4) + K.p("M46 66Q52 52 70 54Q84 56 88 66Q88 80 72 84Q56 84 50 78L38 80Q40 74 44 72L36 70z", t);
      return o + trazo("M80 64Q94 56 90 42Q88 32 94 28", t, 5) + K.p("M89 25Q93 19 99 23L109 28 98 31Q91 32 89 25z", t) + K.C(97, 25.500, 1.5, "#f6c9a8") + trazo("M54 66Q66 60 76 68M52 73Q64 70 72 77", "#b98a9a", 2.4);
    }
  };

  L[76] = {
    que: "Una máscara, mitad Apolo y mitad Dioniso", tono: "#702a60",
    dibujo: function (K) {
      var c = "M60 24Q88 24 88 52Q88 80 74 92Q66 99 60 99T46 92Q32 80 32 52Q32 24 60 24z", o = K.R(0, 0, 60, 120, "#f7dfa0") + K.R(60, 0, 60, 120, "#4a1c44"), i;
      // los rayos de un lado, las uvas y la hiedra del otro
      for (i = 0; i < 6; i++) o += K.p("M-4 0L0-24 4 0z", "#d9932b", 'transform="translate(60 58) rotate(' + (-8 - i * 19) + ') translate(0 -34)"');
      o += '<clipPath id="l76-a"><path d="M0 0H60V120H0z"/></clipPath><clipPath id="l76-b"><path d="M60 0H120V120H60z"/></clipPath><g clip-path="url(#l76-a)">' + K.p(c, "#fffaf0") + '</g><g clip-path="url(#l76-b)">' + K.p(c, "#c2456a") + "</g>";
      [[66, 21], [77, 19], [87, 25], [72, 28], [83, 32], [94, 35], [90, 44], [97, 50]].forEach(function (v) { o += K.C(v[0], v[1], 6, "#a06fc0") + K.C(v[0] - 1.8, v[1] - 1.8, 1.8, "#e0c6f0"); });
      o += K.p("M96 58Q108 56 110 66Q104 66 104 74Q94 72 96 58zM60 12Q66 6 74 10Q70 14 72 18Q62 20 60 12z", "#6f9a4c");
      // los ojos y la boca: serena de un lado, abierta del otro
      o += trazo("M39 46Q46 41 54 46", "#8a5612", 3) + K.p("M40 55Q47 49 54 55Q47 60 40 55z", "#3a1a2c") + trazo("M80 40L66 47", "#3a1a2c", 4) + K.p("M66 57Q70 48 82 50Q80 62 66 57z", "#2a0f26");
      return o + K.p("M60 48V72H53Q57 64 57 50z", "#e3bd72") + K.p("M60 48V72H68Q63 64 63 50z", "#8a2748") + trazo("M48 82Q54 85 60 83", "#8a5612", 3.4) + K.p("M60 78Q72 78 78 70Q78 90 60 92z", "#2a0f26") + trazo("M60 24V99", "#3a1a2c", 1.8);
    }
  };

  L[77] = {
    que: "El loco con la linterna, de día", tono: "#3d3450",
    dibujo: function (K) {
      var o = K.R(0, 0, 120, 120, "#f7e7b0"), t = "#231c33", i;
      o += K.rueda(1, 18, function (a) { return '<path d="M-3-24L0-90 3-24z" fill="#f0c95a" transform="translate(42 34) rotate(' + n1(a * 57.3) + ')"/>'; }) + K.C(42, 34, 21, "#fffbe8");
      // la plaza del mercado
      o += K.p("M0 74V62L10 54 20 62V58H34V74zM120 74V52H108L98 44 88 52V74z", "#c9a7a0") + K.p("M0 74H120V120H0z", "#3d3450");
      for (i = 0; i < 9; i++) o += trazo("M" + (i % 2 ? 14 : 4) + " " + (80 + i * 5) + "h112", "#54496b", 1.6, 'stroke-dasharray="12 8"');
      // el loco, que corre
      o += trazo("M50 84L38 96 27 94M56 82L66 96 62 110", t, 6.500) + K.p("M46 86Q40 90 34 84Q42 72 43 60Q45 50 55 50Q65 51 65 62L64 86z", t) + K.C(59, 42, 7.500, t) + K.p("M53 48Q46 44 48 36L44 33 51 33 51 28 57 32 62 29 63 34 67 36 60 38z", t) + trazo("M46 60L36 68 40 77", t, 5) + trazo("M62 58L76 56 84 46", t, 5);
      return o + K.C(88, 63, 17, "#ffd35a", 'opacity=".75"') + trazo("M84 46Q88 44 88 51", t, 2.4) + K.p("M80 55L88 49 96 55z", t) + K.R(81, 55, 14, 17, "#fff6cf", 'stroke="' + t + '" stroke-width="2.600"') + K.R(79, 71, 18, 4, t) + K.p("M88 59Q93 65 88 70Q83 65 88 59z", "#e2572b");
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
