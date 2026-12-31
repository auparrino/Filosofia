/* Estación 15, la teología antigua: oro de ícono, mosaico, miniatura y grabado. */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};

  // a stroke without fill
  function T(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function G(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  function rayos(K, n, r1, r2, c, w) {
    return K.rueda(1, n, function (a, x, y) { return T("M" + (x * r1).toFixed(1) + " " + (y * r1).toFixed(1) + "L" + (x * r2).toFixed(1) + " " + (y * r2).toFixed(1), c, w); });
  }

  L[183] = {
    que: "Moisés entra en la nube oscura",
    tono: "#2c3566",
    dibujo: function (K, N) {
      var p = K.p, C = K.C;
      return K.R(0, 0, 120, 120, N ? "#a8812c" : "#dcb44c") +
        // the mountain, in steps, as in the icons
        p("M0 120V96L16 82 24 86 34 66 46 68 56 40H78L84 58 94 60 102 80 112 82 120 94V120z", "#a5642f") +
        p("M56 40L46 68 54 74 48 92 62 100 58 120H120V94L112 82 102 80 94 60 84 58 78 40z", "#7d4522") +
        p("M16 82L24 86 20 100 30 108 28 120H0V96zM84 58L78 78 90 84 86 104 96 120H120V94L112 82 102 80 94 60z", "#c98a45") +
        // the darkness: the nearer, the darker
        K.R(16, 0, 90, 26, "#3d4c8c") + C(24, 34, 17, "#3d4c8c") + C(44, 20, 20, "#3d4c8c") + C(70, 16, 22, "#3d4c8c") + C(94, 28, 18, "#3d4c8c") + C(44, 42, 17, "#3d4c8c") + C(76, 38, 18, "#3d4c8c") +
        '<ellipse cx="57" cy="28" rx="30" ry="21" fill="#27305f"/><ellipse cx="55" cy="26" rx="18" ry="13" fill="#131736"/>' +
        // Moses, going up
        C(76, 52, 9.5, "#f8dc84") + T("M76 42.500a9.500 9.500 0 1 1-.1 0", "#8a1f1f", 1.200) +
        p("M71 60Q64 52 57 43L61 40Q69 48 77 57z", "#f3e6cc") +
        p("M70 60Q77 55 84 62L92 92 84 93 80 86 68 95 62 91 72 78z", "#8a1f1f") + p("M76 60Q82 60 84 66L92 92 84 93 79 78z", "#c2452f") +
        C(75, 52, 5, "#7a4a2c") + p("M70 51Q71 46 76 46.500 82 48 80 55 78 53 77 50 73 51 70 51zM71 54Q70 60 75 61 79 59 78 55z", "#efe3cd");
    }
  };

  L[184] = {
    que: "Job frente al torbellino",
    tono: "#3f5a7d",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 38, N ? "#24324f" : "#34507a") + K.R(0, 38, 120, 32, N ? "#8a6426" : "#e0a63a") + K.R(0, 70, 120, 24, N ? "#7a2c22" : "#b8432e") + K.R(0, 94, 120, 26, "#3a2a24");
      // the whirlwind: a funnel, and the wind that goes round it
      q += K.p("M20 14Q66-6 116 12 112 32 98 46 88 56 86 68 84 80 72 92 74 78 66 68 58 58 50 46 34 36 20 14z", "#f5efe0") + K.p("M116 12Q112 32 98 46 88 56 86 68 84 80 72 92 76 74 80 62 84 48 94 34 102 24 116 12z", "#b9c8d2") +
        '<ellipse cx="68" cy="13" rx="48" ry="9" fill="#dfe6e6"/><ellipse cx="68" cy="13" rx="34" ry="5" fill="#2b3b57"/>' +
        T("M29 25Q64 42 109 26M40 38Q70 54 101 42M52 50Q74 64 91 54M62 62Q76 72 86 65M69 74Q76 80 82 77", "#2b3b57", 3.600) + K.R(96, 60, 7, 4, "#f5efe0", 'transform="rotate(24 99 62)"') + K.R(30, 50, 7, 4, "#f5efe0", 'transform="rotate(-30 33 52)"') + K.R(101, 80, 5, 3.500, "#f5efe0", 'transform="rotate(-20 103 82)"');
      // Job, sitting on the ground
      return q + G("translate(-6 -22) scale(1.24)", K.p("M8 102Q18 92 36 93T56 102z", "#6b4a38") +
        T("M34 76L47 65M30 76L43 60", "#d8a47c", 3.800) +
        K.p("M20 97Q17 78 28 72 36 72 36 82L47 87 49 97z", "#f5efe0") + K.p("M36 84L47 87 49 97H32z", "#cdbfa6") +
        K.C(28, 67, 6, "#d8a47c") + K.p("M22 68Q20 59 28 59.500 34 60 33 65 28 63 26 70zM30 70Q36 70 35 77 31 77 29 72z", "#2b1d18"));
    }
  };

  L[185] = {
    que: "El samaritano, el herido y el burro",
    tono: "#7d5a24",
    dibujo: function (K, N) {
      var p = K.p, C = K.C;
      return K.R(0, 0, 120, 120, N ? "#b59f78" : "#f0dfbb") + p("M0 95Q60 86 120 95V120H0z", "#a8402a") + '<circle cx="60" cy="60" r="55" fill="none" stroke="#a8402a" stroke-width="3.500"/>' + T("M14 92q-2-8 2-13M14 92q2-6 7-7M106 92q0-6 6-10", "#5c6b30", 2.600) +
        // the donkey
        p("M36 60Q50 54 70 59L86 44 83 32 89 41 93 31 95 43 107 56 104 61 100 61 92 57 82 72 81 96H75L73 77H50L46 96H40L41 77Q32 71 36 60z", "#6b5a4c") +
        p("M39 60Q31 66 32 82L29 83Q27 66 35 58zM55 76L54 95H49L51 76zM71 76L70 95H65L67 76z", "#463930") + C(96, 48, 1.500, "#1d1612") + T("M103 58L93 53 88 62", "#a8402a", 1.800) +
        // the wounded man, fallen over its neck
        T("M58 62L61 80 66 82", "#b57a50", 5) + p("M50 63Q47 50 60 41 72 34 78 42 81 50 74 56L66 64 66 71 54 72z", "#fbf5e6") + p("M50 63Q47 50 60 41 56 54 66 64L66 71 54 72z", "#dccfb2") + T("M73 50L84 65", "#b57a50", 4.500) +
        C(82, 39, 7, "#b57a50") + T("M76.500 34.500L88 39.500", "#fbf5e6", 4) + C(85, 38.500, 1.700, "#a8402a") +
        // the Samaritan, holding him
        T("M27 92L23 102 28 103M35 92L39 102 44 103", "#7a4a2c", 4.500) + p("M20 46Q29 36 38 46L44 94Q31 98 16 94z", "#2f5a6b") + p("M20 46Q29 36 38 46L37 62 25 80 17 78z", "#cf9a35") +
        T("M34 49L43 56 54 51", "#7a4a2c", 4.800) + C(30, 33, 7.500, "#7a4a2c") + p("M22 35Q20 23 31 23.500 39 24 38 31 32 30 30 40 25 41 22 35zM32 38Q39 37 38 42 34 45 31 41z", "#2b1d18");
    }
  };

  L[186] = {
    que: "Tres velas y una sola llama",
    tono: "#9a6a14",
    dibujo: function (K, N) {
      var i, q = K.R(0, 0, 120, 120, N ? "#172853" : "#1f3b78"), r = K.azar(186);
      // mosaic: gold tesserae around the light
      for (i = 0; i < 4; i++) q += G("translate(60 40)", K.rueda(30 + i * 8, 22 + i * 6, function (a, x, y) { return r() < 0.2 ? "" : '<rect x="-2.400" y="-2.400" width="4.800" height="4.800" fill="' + ["#e9c65c", "#c9962b", "#4f74b8", "#35569c"][i] + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (a * 57.3).toFixed(0) + ')"/>'; }));
      q += K.C(60, 40, 25, "#f0cf6a");
      [[24, "#c5402e", "#9c2c20"], [96, "#2f8a78", "#1f6658"], [60, "#f8efd8", "#d8c79c"]].forEach(function (v) {
        q += K.p("M56 54H64L" + (v[0] + 7) + " 112H" + (v[0] - 7) + "z", v[1]) + K.p("M60 54H64L" + (v[0] + 7) + " 112H" + v[0] + "z", v[2]);
      });
      return q + K.p("M60 10Q78 32 76 44 74 57 60 58 46 57 44 44 42 32 60 10z", "#d9541e") + K.p("M60 22Q72 37 71 46 69 55 60 56 51 55 49 46 48 37 60 22z", "#f5a623") + K.p("M60 34Q66 43 66 48 65 54 60 55 55 54 54 48 54 43 60 34z", "#fff6d8");
    }
  };

  L[187] = {
    que: "Un ícono a medio borrar con cal",
    tono: "#a85a16",
    dibujo: function (K, N) {
      var p = K.p, C = K.C;
      return K.R(0, 0, 120, 120, N ? "#5a2018" : "#7c2a1e") + K.R(22, 8, 76, 104, "#5b3517") + K.R(27, 13, 66, 94, "#e2b33f") +
        // the face, with the cross in the halo
        C(60, 50, 29, "#f6d774") + K.R(56, 21, 8, 16, "#a83020") + K.R(31, 46, 14, 8, "#a83020") + K.R(75, 46, 14, 8, "#a83020") + '<circle cx="60" cy="50" r="29" fill="none" stroke="#a83020" stroke-width="1.800"/>' +
        p("M27 107V96Q34 82 52 80H68Q86 82 93 96V107z", "#24407f") + p("M50 80H70L64 107H56z", "#a83020") +
        p("M60 27Q80 27 79 52 79 70 84 80L70 82H50L36 80Q41 70 41 52 40 27 60 27z", "#4a2817") +
        p("M60 34Q72 35 72 52 71 70 60 78 49 70 48 52 48 35 60 34z", "#c98d57") + p("M50 60Q56 66 60 62 64 66 70 60 69 76 60 83 51 76 50 60z", "#4a2817") + T("M56.500 66.500H63.500", "#a83020", 2) +
        T("M51 47Q55 44 58 47V60H62V47Q65 44 69 47", "#4a2817", 1.700) + p("M51 51.500Q54.500 48 58 51.500 54.500 54 51 51.500zM62 51.500Q65.500 48 69 51.500 65.500 54 62 51.500z", "#fdf3da") + C(55, 51.200, 1.700, "#1d120c") + C(65, 51.200, 1.700, "#1d120c") +
        // the lime, in strokes, and the sponge on its pole
        K.R(0, 14, 34, 100, "#f7f1e4") + T("M0 24L50 19M0 37L58 32M0 50L52 46M0 63L59 58M0 76L51 72M0 89L57 85M0 103L46 99", "#f7f1e4", 13.500) + T("M6 31L46 27M8 57L42 54M6 83L48 79", "#ddd2bb", 2.200) +
        T("M10 118L44 98", "#2b1a10", 5) + G("translate(50 94) rotate(-32)", '<rect x="-8" y="-12" width="19" height="24" rx="6" fill="#d9a441"/><path d="M-2-5h.1M4 2h.1M-3 5h.1M5-6h.1" stroke="#8a5f1a" stroke-width="3" stroke-linecap="round"/>');
    }
  };

  L[188] = {
    que: "Un bebé en la pila del bautismo",
    tono: "#a8472c",
    dibujo: function (K, N) {
      var p = K.p, C = K.C, i, q = K.R(0, 0, 120, 120, N ? "#7a3524" : "#c4603c");
      // an apse behind
      q += C(60, 58, 46, N ? "#a8763a" : "#eebf6a") + G("translate(60 58)", rayos(K, 24, 39, 44, "#a8472c", 2.400));
      // the baby
      q += T("M50 58L38 45M70 58L82 45", "#b9764c", 7.500) + p("M47 78Q45 56 53 53H67Q75 56 73 78z", "#b9764c") + C(60, 42, 13.500, "#c98a5e") + p("M55 30Q60 25 64 31 60 29 60 34 58 31 55 30z", "#3a2016") +
        C(55, 42, 1.700, "#2b1610") + C(65, 42, 1.700, "#2b1610") + T("M56 47.500Q60 51 64 47.500", "#2b1610", 1.600) +
        // the water, from the shell
        T("M66 19Q70 25 67 31M72 20Q80 32 76 50M60 18Q52 24 46 34", "#e8f6f6", 3) +
        p("M52 8Q52 20 66 21 80 20 80 8Q66 2 52 8z", "#fdf6e6") + T("M58 8L64 19M66 6V19M74 8L68 19", "#c98a5e", 1.400);
      // the font
      q += '<ellipse cx="60" cy="76" rx="37" ry="8" fill="#f3e9d6"/><ellipse cx="60" cy="76" rx="31" ry="5.500" fill="#2f8c92"/>' + p("M48 76Q60 70 72 76 72 80 60 81 48 80 48 76z", "#e8f6f6", 'opacity=".7"') +
        p("M23 77Q60 91 97 77L92 96Q60 108 28 96z", "#e3d3b6") + p("M66 85Q86 83 97 77L92 96Q80 101 66 103z", "#c4ae8a") + p("M44 101H76L82 120H38z", "#c4ae8a");
      for (i = 0; i < 4; i++) q += K.p("M" + (34 + i * 14) + " " + (i % 3 ? 89 : 87) + "q5-3 9 0v" + 9 + "h-9z", "#8f3b26");
      return q;
    }
  };

  L[189] = {
    que: "Dos manos levantan la hostia",
    tono: "#8a1f1f",
    dibujo: function (K, N) {
      var i, r = K.azar(77), q = K.R(0, 0, 120, 120, N ? "#1b2a5e" : "#26428b");
      // a lapis ground with gold lozenges
      for (i = 0; i < 30; i++) q += '<path d="M0-3L3 0 0 3-3 0z" transform="translate(' + ((i % 6) * 21 + (Math.floor(i / 6) % 2) * 10) + " " + (12 + Math.floor(i / 6) * 22) + ')" fill="' + (r() < 0.5 ? "#d9ac3c" : "#5a74bb") + '"/>';
      q += G("translate(60 40)", K.rueda(1, 16, function (a, x, y, i) { return '<path d="M-4.500 24L0 ' + (i % 2 ? 41 : 34) + ' 4.500 24z" transform="rotate(' + i * 22.5 + ')" fill="#e6bd4c"/>'; })) +
        K.C(60, 40, 27, "#c99a2e") + K.C(60, 40, 24, "#fffaf0") + '<circle cx="60" cy="40" r="20" fill="none" stroke="#d8c79c" stroke-width="1.500"/>' + K.p("M57 26H63V36H73V42H63V56H57V42H47V36H57z", "#b22a1e");
      // the hands and the sleeves
      function mano(s) {
        return G("translate(60 0) scale(" + s + " 1)",
          K.p("M12 120L15 98 32 92 50 120z", "#b22a1e") + K.p("M16 120L15 98 23 95 30 120z", "#8a1f1f") + K.p("M13.500 99L12 92 31 85 33.500 93z", "#f3dfa8") +
          K.p("M14 92L10 76Q9 68 6 63 5 57 10 58 16 62 18 69L24 56Q28 51 30 56L28 68Q33 74 30 86z", "#e3b48c") + T("M24 56L20 74M28 68L23 78", "#a8704a", 1.500));
      }
      return q + mano(1) + mano(-1);
    }
  };

  L[190] = {
    que: "El castillo del alma en la noche",
    tono: "#54266b",
    dibujo: function (K, N) {
      var i, r = K.azar(515), q = K.R(0, 0, 120, 120, N ? "#141033" : "#1d1a4a");
      for (i = 0; i < 26; i++) q += K.C((r() * 120).toFixed(0), (r() * 70).toFixed(0), (0.7 + r()).toFixed(1), "#f3e6b8");
      q += K.p("M0 104Q60 88 120 104V120H0z", "#0e0b26");
      // the same castle, one inside the other, to the light in the middle
      ["#4b2a7a", "#7a3a8e", "#b04a7e", "#de7a58", "#f3b34a", "#fff3c4"].forEach(function (c, i) {
        q += G("translate(60 " + (106 - i * 3.6) + ") scale(" + [1, 0.82, 0.65, 0.49, 0.34, 0.2][i] + ")",
          K.p("M-46 0V-56H-40V-50H-35V-56H-29V-50H-24V-56H-18V-70H-19V-90H-12V-83H-6V-90H6V-83H12V-90H19V-70H18V-56H24V-50H29V-56H35V-50H40V-56H46V0z", c));
      });
      return q + K.p("M57 88V83Q60 78 63 83V88z", "#d9541e");
    }
  };

  L[191] = {
    que: "Las tesis en la puerta",
    tono: "#4d3a2e",
    dibujo: function (K, N) {
      var i, q = K.R(0, 0, 120, 120, N ? "#b8a888" : "#efe3c8"), t = "#1f1813";
      for (i = 0; i < 9; i++) q += K.R(0, 6 + i * 14, 120, 1.500, "#1f1813", 'opacity=".55"') + K.R(i % 2 ? 8 : 16, 7 + i * 14, 1.500, 13, t, 'opacity=".55"') + K.R(i % 2 ? 110 : 102, 7 + i * 14, 1.500, 13, t, 'opacity=".55"');
      // the pointed arch and the door
      q += K.p("M18 120V54Q22 18 60 4 98 18 102 54V120z", t) + K.p("M23 120V55Q27 23 60 10 93 23 97 55V120z", "#efe3c8") + K.p("M27 120V56Q31 27 60 15 89 27 93 56V120z", t) + K.p("M30 120V57Q34 30 60 19 86 30 90 57V120z", "#8c5a34");
      [40, 50, 70, 80].forEach(function (x) { q += K.R(x, 28, 1.800, 92, "#4a2c18"); });
      q += K.R(58.8, 20, 2.400, 100, t) + T("M30 46H48M90 46H72M30 102H48M90 102H72", t, 4);
      // the sheet, the nail and the hammer
      q += K.p("M41 40L77 37 79 88 43 91z", "#1f1813", 'opacity=".45"') + K.p("M39 37L76 35 78 85 41 88z", "#fffaf0") + T("M46 45L70 43.500", "#b22a1e", 4) + T("M46 53L71 51.500M46 59L71 57.500M47 65L72 63.500M47 71L72 69.500M47 77L65 76", t, 2);
      return q + G("translate(74 34) rotate(38)", K.R(-3, -4, 6, 40, "#c98a45", 'stroke="#1f1813" stroke-width="1.600"') + K.p("M-13-13H9L14-8V-2H-13z", "#5a5a5e", 'stroke="#1f1813" stroke-width="1.600"'));
    }
  };

  L[192] = {
    que: "La hoguera de Servet, con su libro",
    tono: "#b23c14",
    dibujo: function (K, N) {
      var p = K.p, i, q = K.R(0, 0, 120, 120, N ? "#22262e" : "#59606b");
      // engraved sky and the hills of Geneva
      for (i = 0; i < 12; i++) q += T("M" + (i % 2 ? 4 : 0) + " " + (8 + i * 6) + "Q30 " + (4 + i * 6) + " 60 " + (8 + i * 6) + "T120 " + (7 + i * 6), N ? "#3a404b" : "#737b87", 1.400);
      q += p("M0 76L24 58 44 72 70 54 98 72 120 60V120H0z", "#2c2a2e");
      q += K.C(60, 70, 40, "#e8762a", 'opacity=".28"');
      // the flames, the stake and the book on its chain
      q += p("M20 100Q14 78 28 62 28 72 34 74 32 50 48 36 46 52 52 56 54 34 66 20 66 40 74 48 80 42 80 32 92 48 86 62 94 62 96 52 108 76 100 100z", "#c4401a");
      q += K.R(55, 14, 10, 92, "#1d120d") + K.R(55, 14, 3.500, 92, "#54362a");
      q += G("translate(60 46) rotate(-8)", K.R(-17, -20, 34, 40, "#1d120d") + K.R(-15, -18, 27, 36, "#f6ead0") + K.R(-17, -20, 6, 40, "#7a1f16") + T("M-6-10H8M-6-4H8M-6 2H8M-6 8H4", "#54362a", 2)) +
        T("M42 52Q60 62 80 46", "#d5d9de", 3.400, 'stroke-dasharray="1 5.500"');
      q += p("M28 104Q22 86 36 74 36 84 42 86 44 70 54 64 54 78 60 82 64 68 74 60 74 76 80 82 86 78 86 70 98 88 92 104z", "#f08a24") + p("M38 106Q36 92 46 86 48 94 54 94 58 84 62 80 64 92 70 94 76 90 76 84 86 96 82 106z", "#fbd25a");
      return q + T("M22 106L74 97M98 106L44 98M30 112H92", "#1d120d", 7) + T("M24 105L72 97M34 111H88", "#6b4328", 2);
    }
  };

  L[193] = {
    que: "Una misión jesuita en la selva",
    tono: "#3f6b3a",
    dibujo: function (K, N) {
      var p = K.p, i, q = K.R(0, 0, 120, 120, N ? "#2c5a64" : "#f2d9a0"), r = "#b5482c", s = "#8a3220", o = "#4a1a12";
      q += K.C(60, 44, 32, N ? "#3d7078" : "#f8ecc8");
      q += p("M0 74Q10 56 24 64 34 50 46 60H76Q88 48 98 62 112 54 120 72V120H0z", "#2f5a34");
      // the red front: volutes, niche, door
      q += p("M28 104V62H34Q42 60 43 46L41 42 60 28 79 42 77 46Q78 60 86 62H92V104z", r) + p("M60 28L79 42 77 46Q78 60 86 62H92V104H60z", "#a23d25") +
        K.R(26, 60, 68, 4, s) + K.R(40, 43, 40, 3.500, s) + K.R(57.500, 14, 5, 16, s) + K.R(52, 18, 16, 4.500, s);
      [31, 41, 73, 83].forEach(function (x) { q += K.R(x, 66, 6, 36, "#d97a4e") + K.R(x - 1, 64, 8, 3.500, s) + K.R(x - 1, 100, 8, 4, s); });
      q += p("M52 104V82Q60 70 68 82V104z", o) + p("M55 58V51Q60 45 65 51V58z", o);
      q += p("M0 103H120V120H0z", "#c98a45") + p("M48 120L54 103H66L72 120z", "#e8bd7a");
      // the palms
      [[15, 40, 1], [106, 46, 0.9]].forEach(function (v) {
        q += T("M" + v[0] + " " + v[1] + "Q" + (v[0] + 3) + " 76 " + v[0] + " 108", "#4a3420", 4) + G("translate(" + v[0] + " " + v[1] + ") scale(" + v[2] + ")", ["M0 0Q-14-14-25 4-12-3 0 2z", "M0 0Q14-14 25 4 12-3 0 2z", "M0 0Q-18 2-18 20-9 8 0 3z", "M0 0Q18 2 18 20 9 8 0 3z", "M0 0Q-10-20-16-20-3-22 2 0z", "M0 0Q8-20 16-20 2-22-2 0z"].map(function (d, i) { return p(d, i % 2 ? "#3f8246" : "#1f5230"); }).join(""));
      });
      for (i = 0; i < 6; i++) q += p("M" + (4 + i * 20 + (i > 2 ? 10 : 0)) + " 122q-9-14 0-20 9 6 0 20z", i % 2 ? "#3f8246" : "#1f5230");
      return q;
    }
  };

  L[194] = {
    que: "Los tres anillos de Natán",
    tono: "#1f4f80",
    dibujo: function (K, N) {
      var q = K.R(0, 0, 120, 120, N ? "#16304f" : "#235082");
      // folds of a silk cushion
      q += K.p("M0 30Q40 46 60 20T120 24V0H0z", N ? "#1c3b60" : "#2f639c") + K.p("M0 96Q36 80 62 100T120 92V120H0z", N ? "#10253e" : "#1a3f69");
      function anillo(x, y, g) {
        return G("translate(" + x + " " + y + ") rotate(" + g + ")",
          '<circle r="20" fill="none" stroke="#7a4e10" stroke-width="8.500"/><circle r="20" fill="none" stroke="#e9b63a" stroke-width="6"/><path d="M-15.500-12A20 20 0 0 0-15 13" fill="none" stroke="#fdeba8" stroke-width="2" stroke-linecap="round"/>' +
          K.p("M-9-20L-6-29H6L9-20 0-13z", "#7a4e10") + K.p("M-7-20.500L-5-27H5L7-20.500 0-15z", "#d8f0ec") + K.p("M0-27H5L7-20.500 0-15z", "#e88aa0") + K.p("M-7-20.500H7L0-15z", "#6cc0c4"));
      }
      return q + anillo(39, 78, -28) + anillo(81, 78, 28) + anillo(60, 46, 0);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
