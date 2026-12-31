/*
 * Estación 4, el Renacimiento y el Barroco (semanas 40-51): bestiario,
 * emblema, grabado y azulejo holandés.  El tono va del verdín al siena, del
 * siena al vino y del vino al azul de Delft.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  L[40] = {
    que: "El camaleón de Pico", tono: "#55752f",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#f0dfb8"), i, c = ["#2f7d6b", "#4f9a55", "#a9b53c", "#e8b53a", "#e2803a", "#c4483a"];
      var d = "M32 76Q28 44 58 40 74 38 82 34 92 22 96 38L108 52Q110 62 98 64 88 68 84 76z";
      o += S("M4 92Q50 80 116 90", "#6b4a2c", 7) + p("M20 88Q10 104 26 110 32 98 20 88zM100 90Q98 106 112 106 114 94 100 90z", "#7f9a4a");
      o += '<defs><clipPath id="l40-a"><path d="' + d + '"/></clipPath></defs>';
      o += S("M37 70Q12 66 14 50 17 36 30 40 38 46 31 53 25 54 25 49", c[0], 7);
      o += S("M46 72L42 86M74 72L80 86", "#2f7d6b", 7) + S("M36 87H47M75 87H86", "#2f7d6b", 5);
      o += '<g clip-path="url(#l40-a)">' + K.R(20, 20, 100, 70, c[5]);
      for (i = 4; i >= 0; i--) o += p("M0 0H" + (43 + i * 11) + "Q" + (53 + i * 11) + " 60 " + (40 + i * 11) + " 100H0z", c[i]);
      o += "</g>" + S("M84 60Q96 60 106 53", "#7a2a22", 2) + C(93, 45, 7.5, "#f6d98c") + C(95, 44.5, 3.2, "#231914");
      return o;
    }
  };

  L[41] = {
    que: "Mitad león, mitad zorro, una corona", tono: "#7d6a26",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#2f4a44"), n = "#2a1c16";
      // el león
      o += p("M60 26L46 28 40 22 34 33 24 33 25 45 14 51 20 62 13 72 23 79 22 91 34 92 38 104 50 101 60 110z", "#a8582a");
      o += C(37, 42, 7.5, "#e0a23a") + p("M60 34Q38 34 36 56 36 72 45 80L50 94 60 98z", "#e8b04a");
      // el zorro
      o += p("M60 34L70 38 92 18Q98 40 90 56L100 70Q84 78 76 88L60 100z", "#d9612c") + p("M75 41L89 28Q92 42 86 52z", n) + p("M60 100L76 88Q86 76 100 70 82 66 72 76L60 78z", "#fbf0dc");
      // la cara
      o += p("M60 78L48 80Q46 90 52 95L60 98z", "#fbe9c0") + p("M49 76H60V88Q52 85 49 76z", n) + p("M60 86H67Q66 95 60 96z", n) + S("M60 89V97", n, 2);
      o += p("M42 58Q48 52 55 60 48 64 42 58z", "#fbf3e0") + C(49.5, 59, 2.8, n) + p("M66 62Q72 53 81 54 76 64 66 62z", "#fbf3e0") + C(74, 58, 2.8, n);
      return o + p("M41 34L37 12 50 21 60 7 70 21 83 12 79 34Q60 28 41 34z", "#f4cd5a") + C(60, 25, 3, "#a8352a") + C(48, 27, 2.2, "#2f6a8a") + C(72, 27, 2.2, "#2f6a8a");
    }
  };

  L[42] = {
    que: "La carabela vista desde el maizal", tono: "#a05a26",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#f2b45e") + C(60, 56, 27, "#f8d58c") + K.R(0, 72, 120, 48, "#2f6f74");
      o += S("M36 80H52M66 84H86M44 90H64M74 76H84", "#7fb0a6", 2);
      // la carabela
      o += p("M38 64H46V69H72V60H84Q82 78 74 80H46Q40 76 38 64z", "#4a2a1c") + S("M49 68V32M66 68V26M78 62V38", "#4a2a1c", 2.2);
      o += p("M41 38H56Q60 50 56 60H41Q45 50 41 38zM58 31H76Q80 45 76 58H58Q62 45 58 31z", "#fff6e2") + p("M66 34H70V42H76V46H70V55H66V46H61V42H66z", "#b8352a") + p("M66 26L56 23 66 20z", "#b8352a");
      // el maizal, de este lado
      function maiz(x, s) {
        return G("translate(" + x + " 122) scale(" + s + " 1)", S("M0 0Q3-50-1-96", "#3f6b34", 5) + p("M0-34Q22-60 34-40 18-44 0-24zM0-62Q18-88 32-70 16-72 0-52zM0-20Q-20-44-28-22-14-28 0-8z", "#4f8a3e") + p("M0-96Q-8-108-6-114 0-108 0-100 4-112 9-112 8-102 0-94z", "#d99a3a") +
          p("M2-54Q0-72 9-80 17-70 13-52z", "#f7cf4a") + S("M6-70V-56M10-70V-56", "#d99a3a", 1.5) + p("M1-44Q0-58 4-64 6-54 14-50L15-60Q18-48 8-42z", "#6fa550"));
      }
      return o + maiz(15, 1) + maiz(105, -1) + p("M0 106Q60 96 120 106V120H0z", "#5a3a22");
    }
  };

  L[43] = {
    que: "La gata que juega con Montaigne", tono: "#a34a2a",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#d98a52"), g = "#2a1f1c";
      // la ventana de la torre
      o += p("M22 120V54Q22 14 60 14T98 54V120z", "#f6e3b8") + p("M60 14Q22 14 22 54V96H28V54Q28 20 60 20T92 54V96H98V54Q98 14 60 14z", "#8a4a30") + K.R(0, 94, 120, 26, "#8a4a30") + K.R(0, 94, 120, 5, "#a9613f");
      // la gata
      o += S("M34 90Q16 92 18 76 20 66 28 68", g, 6);
      o += p("M32 95Q28 66 44 56 50 50 50 42L46 24 56 31Q62 28 68 31L76 23 77 42Q76 52 68 56 72 66 70 95z", g) + S("M64 64Q80 66 84 52", g, 8) + S("M62 74V92", "#f6e3b8", 1.5);
      o += C(57, 41, 3.2, "#e8c23a") + C(69, 41, 3.2, "#e8c23a") + S("M57 39.5V42.5M69 39.5V42.5", g, 1.5) + p("M61 46H66L63.5 49z", "#e08a7a");
      // la cinta, que alguien mueve
      return o + S("M90 4Q78 18 86 28 94 36 86 46", "#b8352a", 3) + p("M86 45L78 54 86 52 92 58 94 48z", "#b8352a");
    }
  };

  L[44] = {
    que: "La Luna con montañas, por el telescopio", tono: "#93392e",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#241d2b"), m = "#8f7f68", l = "#f3e4c0";
      o += C(18, 40, 1.6, l) + C(30, 18, 1.2, l) + C(104, 84, 1.6, l) + C(22, 62, 1, l) + C(92, 100, 1.2, l);
      o += C(66, 48, 36, l) + p("M66 12A36 36 0 0 0 66 84Q58 78 62 72 54 68 60 60 50 56 58 48 52 42 60 36 54 28 62 24 58 18 66 12z", "#4a3f4c");
      [[82, 34, 7], [78, 58, 9], [92, 50, 4], [70, 26, 4], [84, 72, 4.5], [68, 44, 3.5]].forEach(function (v) { o += C(v[0], v[1], v[2], m) + C(v[0] + v[2] * 0.25, v[1] + v[2] * 0.15, v[2] * 0.76, "#d8c49a"); });
      o += C(52, 40, 2.6, l) + C(48, 58, 2, l) + C(54, 72, 2, l);
      // el telescopio
      return o + G("translate(44 84) rotate(-38)", K.R(-46, -8, 34, 16, "#8a3a28") + K.R(-14, -10, 34, 20, "#b8502f") + K.R(-16, -11, 5, 22, "#e8b53a") + K.R(16, -12, 6, 24, "#e8b53a") + K.R(-14, -10, 34, 5, "#d9774a") + K.R(-46, -8, 32, 4, "#a94c34"));
    }
  };

  L[45] = {
    que: "El Leviatán hecho de gente", tono: "#7c3448",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#ead9b4"), x, y, t = "#3a2a2c", d = "M24 92Q22 58 48 50H72Q98 58 96 92z";
      o += S("M8 24H34M14 32H30M88 22H112M92 30H108", "#cdb78a", 2);
      // la espada y el báculo
      o += S("M22 70V22", "#7f8f98", 5) + S("M14 68H30", t, 4) + S("M98 78V28Q98 16 90 17 83 19 86 26 90 29 92 25", "#b8862c", 4);
      o += S("M36 66Q26 82 22 76M84 66Q94 84 98 78", "#7c3448", 11);
      o += '<defs><clipPath id="l45-a"><path d="' + d + '"/></clipPath></defs>' + p(d, "#7c3448") + '<g clip-path="url(#l45-a)">';
      for (y = 0; y < 6; y++) for (x = 0; x < 10; x++) o += G("translate(" + (20 + x * 9 + (y % 2) * 4.5) + " " + (55 + y * 8.5) + ")", p("M-4 6Q-4 1 0 1T4 6z", "#4a1f30") + C(0, -1, 2.5, "#f0cfa4"));
      o += "</g>";
      // la cabeza
      o += p("M46 30Q42 56 60 62 78 56 74 30z", t) + p("M50 30H70V42Q69 52 60 53 51 52 50 42z", "#f0cfa4") + p("M53 45Q60 42 67 45 64 48 60 48T53 45z", t) + C(56, 38, 1.5, t) + C(64, 38, 1.5, t);
      o += p("M45 32L42 14 52 21 60 9 68 21 78 14 75 32Q60 27 45 32z", "#e8b53a");
      // las colinas y la ciudad
      return o + p("M0 92Q30 78 62 90T120 86V120H0z", "#6f7f4a") + p("M0 104Q40 92 80 102T120 100V120H0z", "#4f5f3a") + p("M44 104V95L49 90 54 95V88H58V80L61 74 64 80V88L70 93V104z", "#fbf0d8") + p("M44 95L49 90 54 95zM58 80L61 72 64 80z", "#b8452f");
    }
  };

  L[46] = {
    que: "El pedazo de cera junto al fuego", tono: "#6b3a5e",
    dibujo: function (K) {
      var p = K.p, o = K.R(0, 0, 120, 120, "#3a2430"), x, y;
      // la chimenea
      o += p("M56 120V46Q56 20 88 20T120 46V120z", "#1c1015") + p("M56 88V46Q56 20 88 20T122 46", "none", 'stroke="#7a5560" stroke-width="7"') + K.R(0, 86, 120, 34, "#7a5560") + K.R(0, 86, 120, 5, "#a27a7c");
      o += p("M88 34C92 50 106 54 106 70 106 82 98 87 88 87S70 82 70 70C70 60 77 56 79 46 83 50 84 53 85 57 89 50 91 42 88 34z", "#e2502a") + p("M88 56C91 64 98 66 98 75 98 83 94 87 88 87S78 83 78 75C78 69 82 67 83 62 85 64 85 65 86 68 88 64 89 61 88 56z", "#f9b03a");
      // la cera, que pierde la forma
      o += p("M16 84V50Q16 44 22 44H48Q54 44 54 50V62Q60 72 58 82 64 88 72 90 80 98 66 100 56 100 54 106 50 114 44 106 42 98 34 99 10 100 12 90z", "#f5c84a") + p("M48 44Q54 44 54 50V62Q60 72 58 82 64 88 72 90 80 98 66 100 74 96 66 93 52 90 50 80 52 72 47 64z", "#fce79a");
      for (y = 0; y < 3; y++) for (x = 0; x < 3 - (y % 2); x++) o += p("M0-5.5L4.8-2.8V2.8L0 5.5-4.8 2.8V-2.8z", "#c98a24", 'transform="translate(' + (23 + x * 11 + (y % 2) * 5.5) + " " + (53 + y * 10) + ')"');
      return o;
    }
  };

  L[47] = {
    que: "El ojo, la flecha y la glándula pineal", tono: "#51437a",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#e9dcc0"), t = "#2c2540";
      // la cabeza, de perfil
      o += p("M112 120V92Q116 76 116 58 114 16 74 16 46 16 42 42L41 52 33 66Q32 70 40 71L39 78 42 81 40 86Q40 96 52 95L64 94 66 120z", "#51437a");
      o += p("M54 48Q54 26 78 26T106 52Q106 70 90 72 84 78 74 72 54 70 54 48z", "#cbb9dc");
      o += S("M62 40Q70 32 78 38M88 34Q98 40 96 50M62 62Q70 68 78 64M92 64Q100 62 100 56", "#8a78ac", 2.5);
      // el ojo y la flecha
      o += S("M11 24L11 74", t, 4) + p("M4 28L11 13 18 28z", "#b8402c") + p("M5 78L11 70 17 78V86L11 79 5 86z", "#b8402c");
      o += S("M12 18L49 54 80 52M12 72L49 54", "#c8842a", 2, 'stroke-dasharray="1 4"');
      o += p("M40 54Q47 46 56 54 48 61 40 54z", "#fffaf0") + C(47, 54, 3, t);
      // la glándula, donde el alma toca el cuerpo
      return o + C(82, 52, 13, "#fff3c4", 'opacity=".7"') + p("M82 40Q90 50 89 55 88 62 82 62T75 55Q74 50 82 40z", "#d9482e");
    }
  };

  L[48] = {
    que: "El junco pensante bajo la noche inmensa", tono: "#3b4684",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#141c44") + p("M0 30Q50 40 120 0V40Q60 74 0 62z", "#26326a"), r = K.azar(77), i;
      for (i = 0; i < 46; i++) o += C((r() * 120).toFixed(0), (r() * 92).toFixed(0), (0.6 + r() * 1.3).toFixed(1), "#e6ecff");
      o += p("M26 18L28.5 25.5 36 28 28.5 30.5 26 38 23.5 30.5 16 28 23.5 25.5zM92 14L93.5 19.5 99 21 93.5 22.5 92 28 90.5 22.5 85 21 90.5 19.5z", "#fff");
      o += p("M0 98Q60 90 120 98V120H0z", "#0c1230") + S("M14 106H40M70 104H104M36 112H76", "#3b4684", 2);
      // el junco, doblado y entero
      o += p("M41 100Q20 78 8 72 30 70 44 92zM45 84Q66 82 96 82 72 94 44 96zM47 66Q34 50 20 46 40 44 52 60z", "#a8963e") + S("M42 110Q40 66 56 46 68 32 84 32", "#e8c25a", 4.5);
      o += p("M72 32Q92 20 104 38 112 52 106 74 102 70 100 64 98 70 94 72 93 64 91 58 87 62 83 62 85 54 82 47 78 48 74 46 77 38 72 32z", "#f7e2a0") + S("M78 34Q94 34 98 56M88 36Q90 44 88 52M98 40Q104 50 104 62", "#c99a3a", 1.8);
      return o;
    }
  };

  L[49] = {
    que: "Todo en la lente que pulía Spinoza", tono: "#2f5583",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#d3c3a2"), i;
      for (i = 0; i < 12; i++) o += S("M0 " + (6 + i * 10) + "Q30 " + (1 + i * 10) + " 60 " + (6 + i * 10) + "T120 " + (6 + i * 10), "#b9a680", 1.5);
      o += S("M80 82L104 106", "#6e5a3e", 13) + S("M78 78L102 102", "#8a3f2a", 11) + S("M77 77L83 83", "#e8b53a", 12);
      o += C(55, 57, 37, "#6e5a3e", 'opacity=".45"') + C(53, 53, 37, "#e8b53a") + C(53, 53, 33, "#a9dbe4");
      o += '<defs><clipPath id="l49-a"><circle cx="53" cy="53" r="33"/></clipPath></defs><g clip-path="url(#l49-a)">';
      o += C(42, 38, 8.5, "#fff0a8") + p("M34 62L58 34 70 48 78 42 96 62z", "#6f86a8") + p("M58 34L64.5 41.5 60 45 56 41 51.5 42z", "#fff") + K.R(16, 58, 80, 14, "#2f6f94") + S("M30 63H46M64 65H78", "#a9dbe4", 2);
      o += p("M16 68Q44 62 58 74T92 78V92H16z", "#5f9a4e") + K.R(34, 58, 4, 18, "#5a3a22") + C(36, 55, 9, "#2f6b3e") + "</g>";
      return o + S("M71 29Q79 37 81 47", "#fff", 4.5) + S("M81 56V56.5", "#fff", 4.5);
    }
  };

  L[50] = {
    que: "Ámsterdam, la ciudad libre", tono: "#256382",
    dibujo: function (K) {
      var p = K.p, R = K.R, a = "#1f4e8c", b = "#f6f4ea", m = "#7fa3cc", o, i, j, q = "";
      function casa(x, w, h, f, t) {
        var s = p(t === 0 ? "M" + x + " 78V" + h + "h4v-6h4v-6h" + (w - 16) + "v6h4v6h4V78z" : t === 1 ? "M" + x + " 78V" + h + "Q" + (x + w * 0.3) + " " + (h - 2) + " " + (x + w * 0.3) + " " + (h - 12) + "H" + (x + w * 0.7) + "Q" + (x + w * 0.7) + " " + (h - 2) + " " + (x + w) + " " + h + "V78z" : "M" + x + " 78V" + h + "L" + (x + w / 2) + " " + (h - 14) + " " + (x + w) + " " + h + "V78z", f);
        for (i = 0; i < 2; i++) for (j = h + 4; j < 64; j += 11) s += R(x + 3.5 + i * (w / 2 - 1), j, w / 2 - 6, 7, f === b ? a : b);
        return s + R(x + w / 2 - 3, 68, 6, 10, f === b ? a : b);
      }
      o = R(0, 0, 120, 120, "#dfe9ee") + p("M14 24q6-8 13-3 8-4 11 4zM84 20q5-7 11-3 7-3 10 4z", "#fff");
      q = casa(8, 21, 42, m, 2) + casa(29, 21, 34, a, 0) + casa(50, 21, 30, b, 1) + casa(71, 21, 38, a, 2) + casa(92, 21, 44, m, 0);
      o += p("M49 78V30Q56 28 56 17H65Q65 28 72 30V78z", a) + q + R(0, 78, 120, 5, "#143a6b") + R(0, 83, 120, 40, "#5d8bbd");
      o += '<g opacity=".35">' + G("matrix(1 0 0 -.6 0 130)", q) + "</g>" + S("M12 90H34M60 88H84M30 98H58M78 100H102M46 108H74", b, 2);
      // una barca, que entra y sale cuando quiere
      return o + p("M40 92H78Q74 103 66 103H50Q43 102 40 92z", "#143a6b") + S("M58 92V66", "#143a6b", 2.5) + p("M60 66L76 88H60z", "#e2803a");
    }
  };

  L[51] = {
    que: "El molino de Leibniz, por dentro", tono: "#2a6a60",
    dibujo: function (K) {
      var p = K.p, C = K.C, o = K.R(0, 0, 120, 120, "#f3c98a") + p("M0 94Q60 84 120 94V120H0z", "#3f6f52"), t = "#3a2a24";
      function rueda(x, y, r, n, f) { return G("translate(" + x + " " + y + ")", K.rueda(r, n, function (a, u, v) { return S("M" + (u * 0.8).toFixed(1) + " " + (v * 0.8).toFixed(1) + "L" + (u * 1.15).toFixed(1) + " " + (v * 1.15).toFixed(1), f, r * 0.3); }) + C(0, 0, r * 0.95, f) + C(0, 0, r * 0.55, "#f8e6b8") + K.rueda(r * 0.6, 4, function (a, u, v) { return S("M0 0L" + u.toFixed(1) + " " + v.toFixed(1), f, r * 0.16); }) + C(0, 0, r * 0.2, f)); }
      // la torre, abierta para entrar
      o += p("M34 106L43 44H77L86 106z", "#8a4a34") + p("M40 46Q42 26 60 24T80 46z", t) + p("M42 100L48 52H72L78 100z", "#f8e6b8");
      o += rueda(60, 88, 11, 10, "#2a6a60") + rueda(51.5, 67, 7, 8, "#c4562f") + rueda(68, 68, 6.5, 8, "#c9962b");
      // las aspas
      o += G("translate(60 40) rotate(22)", [0, 90, 180, 270].map(function (g) { return '<g transform="rotate(' + g + ')">' + K.R(-1.8, -42, 3.6, 42, t) + K.R(1.8, -41, 10, 29, "#fffaf0") + S("M1.8-31H11.8M1.8-22H11.8M6.8-41V-12", t, 1.2) + "</g>"; }).join("")) + C(60, 40, 4.5, "#c9962b");
      return o;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
