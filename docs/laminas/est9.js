/* Láminas de la estación 9 (semanas 105-116): la red.  Colores planos de
 * cartel; el tono da la vuelta al día, del violeta al violeta. */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {};
  // un trazo sin relleno
  function S(d, c, w, e) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (e || "") + "/>"; }
  function T(x, y, s, f, t) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + f + '" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="800">' + t + "</text>"; }

  L[105] = { que: "Un «¡hurra!» contra un «¡buu!»", tono: "#6d4aff", dibujo: function (K) {
    var q = "", i, a, r;
    for (i = 0; i < 28; i++) { a = i / 28 * 2 * Math.PI; r = i % 2 ? 0.78 : 1; q += (i ? "L" : "M") + (51 + Math.cos(a) * 41 * r).toFixed(1) + " " + (41 + Math.sin(a) * 28 * r).toFixed(1); }
    return K.R(0, 0, 120, 120, "#e6defc") + K.p("M0 120V84L120 34V120z", "#3b2a9c") +
      K.p("M34 60L24 78 50 64z", "#f5a524") + K.p(q + "z", "#f5a524") + T(51, 47, 19, "#2a1a5e", "¡hurra!") +
      K.p("M50 74H94Q104 74 104 84V88Q104 98 94 98H92L95 110 78 98H50Q40 98 40 88V84Q40 74 50 74z", "#35c4c0") + T(72, 92, 19, "#14204a", "¡buu!");
  } };

  L[106] = { que: "El tranvía ante el desvío", tono: "#5548d0", dibujo: function (K) {
    var iz = "M60 124V84C60 62 34 60 32 -4", de = "M60 124V84C60 62 86 60 88 -4", o = K.R(0, 0, 120, 120, "#cfd6f3");
    function via(d) { return S(d, "#8b84c9", 19, 'stroke-dasharray="3 6" style="stroke-linecap:butt"') + S(d, "#332b78", 13) + S(d, "#cfd6f3", 8.5) + S(d, "#8b84c9", 8.5, 'stroke-dasharray="3 6" style="stroke-linecap:butt"'); }
    function gente(x, y, f) { return K.C(x, y - 9, 4.6, f) + K.p("M" + (x - 6) + " " + (y + 8) + "V" + y + "Q" + (x - 6) + " " + (y - 4) + " " + x + " " + (y - 4) + "T" + (x + 6) + " " + y + "V" + (y + 8) + "z", f); }
    o += via(de) + via(iz);
    o += [[29, 22], [42, 22], [21, 42], [34, 42], [47, 42]].map(function (v) { return gente(v[0], v[1], "#1f1a52"); }).join("") + gente(87, 34, "#d2452f");
    o += K.p("M45 112V82Q45 70 60 70T75 82V112z", "#f5a524") + K.p("M49 90V83Q49 75 60 75T71 83V90z", "#1f1a52") + K.R(45, 95, 30, 4, "#fff4d6") + K.C(52, 105, 3, "#fff4d6") + K.C(68, 105, 3, "#fff4d6");
    return o + S("M88 84L98 66", "#1f1a52", 3.5) + K.C(98, 66, 4.5, "#d2452f") + K.R(82, 83, 13, 6, "#1f1a52");
  } };

  L[107] = { que: "Tres personas tras el velo de ignorancia", tono: "#3f5fc4", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#24316e");
    [[31, 57, "#f5a524"], [89, 57, "#e5604d"], [60, 47, "#35b8a6"]].forEach(function (v) {
      o += K.p("M" + (v[0] - 19) + " 124V" + (v[1] + 28) + "Q" + (v[0] - 18) + " " + (v[1] + 14) + " " + v[0] + " " + (v[1] + 14) + "T" + (v[0] + 19) + " " + (v[1] + 28) + "V124z", v[2]) + K.C(v[0], v[1], 11.5, v[2]);
    });
    o += K.p("M-2 14Q30 26 60 16T122 14V84Q112 94 102 85T82 86 60 88 39 86 19 86 -2 84z", "#e9edfb", 'opacity=".62"');
    o += S("M20 24Q24 56 19 85M44 21Q41 50 39 85M78 18Q80 52 82 85M101 20Q98 54 102 84", "#c3cbec", 2) + S("M-2 14Q30 26 60 16T122 14", "#f5c65a", 4);
    return o;
  } };

  L[108] = { que: "El funcionario en la cabina de vidrio", tono: "#3c6187", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#b58a5c") + K.R(0, 88, 120, 32, "#7d5a3b") + K.R(27, 18, 66, 82, "#dcebf2");
    o += K.p("M33 100Q34 72 52 69L60 74 68 69Q86 72 87 100z", "#26384d") + K.p("M52 69L60 86 68 69 60 73z", "#fff") + K.p("M58 74H62L63.500 86 60 91 56.500 86z", "#8c2f3a");
    o += K.p("M53 58H67V70L60 75 53 70z", "#50637a") + E(60, 47, 13, 16, "#50637a") + K.p("M46.500 44Q46 28 60 28T73.500 44Q70 36 60 36T46.500 44z", "#26384d");
    o += S("M44 46Q44 24 60 24T76 46", "#141d2b", 3) + K.R(41, 42, 7, 13, "#141d2b", 'rx="3"') + K.R(72, 42, 7, 13, "#141d2b", 'rx="3"');
    o += K.C(54, 47, 4.800, "#9fb4c4") + K.C(66, 47, 4.800, "#9fb4c4") + S("M58.500 47H61.500", "#141d2b", 2) + S("M54 42.200A4.800 4.800 0 1 1 53.900 42.200M66 42.200A4.800 4.800 0 1 1 65.900 42.200", "#141d2b", 1.800);
    o += K.p("M27 60L69 18H83L27 74z", "#fff", 'opacity=".35"') + K.p("M59 100L93 66V76L69 100z", "#fff", 'opacity=".3"');
    return o + S("M27 18H93V100H27z", "#1d3148", 5) + K.R(20, 98, 80, 8, "#1d3148");
  } };

  L[109] = { que: "El mar borra un rostro de arena", tono: "#19749f", dibujo: function (K) {
    var s = "#9c7440", o = K.R(0, 0, 120, 120, "#efd8a4") + E(56, 53, 31, 39, "#e3c488");
    o += S("M46 91Q25 78 25 50Q26 15 56 14T87 48Q87 66 78 79", s, 5) + S("M36 43Q42 37 49 42M63 42Q70 37 76 43", s, 4.500) + S("M57 44L52 63H60", s, 4.500) + S("M44 74Q56 81 68 73", s, 5);
    o += K.C(43, 49, 3.600, s) + K.C(70, 49, 3.600, s);
    o += K.p("M-2 100Q10 84 26 92T52 86 72 70 92 66 122 44V122H-2z", "#fff") + K.p("M-2 108Q12 92 27 100T56 94 76 78 96 73 122 54V122H-2z", "#55b7cf") + K.p("M-2 118Q20 104 36 110T70 100 98 86 122 72V122H-2z", "#19749f");
    return o;
  } };

  L[110] = { que: "Una mujer escribe en su cuarto propio", tono: "#0c7a80", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#123c47"), i, n = "#123c47";
    for (i = 0; i < 6; i++) o += S("M" + (i % 2 ? -4 : 8) + " " + (10 + i * 20) + "H18M" + (i % 2 ? 100 : 106) + " " + (10 + i * 20) + "H124", "#1f5661", 3);
    o += K.R(26, 18, 68, 78, "#ffce62") + K.p("M66 96L74 44H88L94 60V96z", "#ffe7a6");
    // la lámpara, la mesa y ella, de perfil
    o += K.R(80, 45, 3, 33, n) + K.p("M72 47L77 33H86L91 47z", "#d2553a");
    o += K.p("M29 96Q28 70 38 64L49 62Q56 68 57 76L68 74 70 79 56 84V96z", n) + K.p("M41 66L42 54H51V66z", n) + K.p("M38 45Q38 33 49 33Q58 33 58 42L61 48 58 49V53Q58 57 51 57H44Q38 54 38 45z", n) + K.C(37, 41, 6, n);
    o += K.R(46, 78, 48, 5, n) + K.p("M67 78Q63 62 73 51Q77 62 69 78z", "#fff") + S("M67 79L71 62", n, 1.200) + K.R(26, 83, 68, 13, "#0c7a80");
    o += K.p("M26 18H40Q37 42 26 54z", "#2c9a97");
    return o + S("M26 18H94V96H26z", "#f4ede1", 5) + K.R(19, 95, 82, 8, "#f4ede1");
  } };

  L[111] = { que: "Los árboles en fila frenan la bota", tono: "#1d7d57", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#f7cf83") + K.C(92, 34, 15, "#fff3cf") + K.R(0, 98, 120, 22, "#7a4a2b"), i, x;
    o += K.p("M22 -2H60V26Q62 38 80 40Q100 43 100 56H22z", "#2b2f4a") + K.p("M20 55H102V62H56L52 66H20z", "#12152b") + K.R(20, 6, 42, 8, "#c4493a") + S("M50 30L62 27M52 37L65 33", "#f7cf83", 2.500);
    for (i = 0; i < 6; i++) { x = 10 + i * 20; o += K.R(x - 2.500, 84, 5, 22, "#4c2d1a") + E(x, 82, 11.500, 13, i % 2 ? "#2f9a63" : "#14663f") + S("M" + (x - 5) + " 77Q" + (x - 3) + " 73 " + x + " 73", i % 2 ? "#8fd29a" : "#4fae78", 2.200); }
    return o + S("M4 106H116", "#4c2d1a", 3);
  } };

  L[112] = { que: "El gaucho que canta con su vigüela", tono: "#5d7420", dibujo: function (K) {
    var n = "#2a1d17", o = K.R(0, 0, 120, 120, "#f0a04b") + K.R(0, 0, 120, 34, "#d9713d") + K.C(60, 62, 40, "#ffdf94") + K.R(0, 86, 120, 34, "#5d7420");
    o += K.p("M20 110Q30 62 50 56H70Q90 62 100 110z", "#9c2f2a") + S("M42 62Q33 84 31 110M78 62Q87 84 89 110", "#f6e3bd", 4);
    o += K.p("M49 40H71V52Q69 64 60 66T49 52z", n) + K.p("M54 41H66V49Q60 53 54 49z", "#c98a5c") + K.p("M46 34Q46 18 60 20T74 34z", n) + E(60, 35, 25, 5, n) + K.R(47, 29, 26, 3.500, "#c4493a");
    o += '<g transform="rotate(-24 50 86)">' + K.R(60, 82, 48, 6, n) + K.R(104, 80, 11, 10, n) + K.C(38, 85, 16, "#d9913f") + K.C(57, 85, 11.500, "#d9913f") + K.C(50, 85, 5.500, n) + K.R(27, 80, 4, 10, n) + S("M30 85H106", "#ffe9bd", 1.400) + "</g>";
    return o + K.C(54, 87, 5, "#c98a5c") + K.C(87, 69, 5, "#c98a5c");
  } };

  L[113] = { que: "Dos perfiles en un solo cuerpo", tono: "#93650c", dibujo: function (K) {
    var d = "M-29 64Q-28 40-12 34L-13 23Q-26 12-26-8Q-25-33 0-34Q22-33 23-14Q23-9 22-6L28 5Q29 9 24 10L25 15Q24 17 23 18Q25 21 22 23Q22 32 8 30L9 35Q28 40 30 64z";
    var a = 'transform="translate(74 52)"', b = 'transform="translate(46 52) scale(-1 1)"';
    return '<defs><clipPath id="l113-a"><path d="' + d + '" ' + a + "/></clipPath></defs>" + K.R(0, 0, 120, 120, "#f6e6c2") + K.p(d, "#1f7a78", b) + K.p(d, "#d98a1c", a) +
      '<g clip-path="url(#l113-a)">' + K.p(d, "#2a1a2e", b) + "</g>" + K.C(28, 45, 2.600, "#f6e6c2") + K.C(92, 45, 2.600, "#f6e6c2");
  } };

  L[114] = { que: "Una serpiente mal agarrada", tono: "#ab4f1a", dibujo: function (K) {
    var n = "#1e2a2a", o = K.R(0, 0, 120, 120, "#f3e4c6");
    o += S("M45 94Q40 104 30 102", n, 5) + S("M48 78Q56 58 78 76T102 60Q100 36 78 42T50 42", n, 11) + S("M54 71Q62 64 78 76T102 60Q100 36 78 42T56 42", "#5f8f6a", 3.500, 'stroke-dasharray="1 7"');
    o += K.p("M56 34Q42 28 30 38Q28 42 31 45Q44 52 56 48z", n) + K.C(43, 38, 2.300, "#f5c04a") + S("M30 41H21M21 41L16 37M21 41L16 45", "#c8321f", 2.200);
    o += K.p("M-4 74L30 78 34 98 -4 104z", "#c8321f") + K.R(24, 74, 13, 25, "#f0b64a") + K.p("M36 76Q46 72 58 76Q63 80 61 86T58 96Q48 102 36 97z", "#a8653a");
    return o + S("M46 82H60M46 88.500H60M47 95H56", "#5e3018", 2) + S("M38 78Q46 72 54 74", "#c98a5c", 3);
  } };

  L[115] = { que: "Un niño se ahoga en el estanque", tono: "#a63550", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#a9bd62") + E(60, 50, 54, 42, "#1f6f86");
    o += E(60, 54, 38, 24, "none", 'stroke="#58a9b8" stroke-width="3"') + E(60, 54, 25, 14, "#8fd0d6");
    o += S("M72 52L77 26", "#e8b48a", 7) + S("M77 26L72 17M77 26L78 14M77 26L84 17", "#e8b48a", 3.400) + K.C(56, 44, 12, "#e8b48a") + K.p("M43 44Q42 29 57 30T69 42Q62 36 54 38T43 44z", "#3a2419") + E(56, 50, 3, 3.600, "#7a2a30") + S("M50 44H52M60 44H62", "#3a2419", 2.400);
    o += K.p("M34 56Q46 50 58 56T84 54V60Q60 70 34 60z", "#1f6f86");
    [47, 73].forEach(function (x) { o += K.p("M" + (x - 9) + " 90Q" + (x - 9) + " 78 " + x + " 78T" + (x + 9) + " 90L" + (x + 7) + " 112H" + (x - 7) + "z", "#5a2a24") + E(x, 105, 5.500, 7, "#1f1210") + S("M" + (x - 4) + " 92H" + (x + 4) + "M" + (x - 4) + " 96.500H" + (x + 4), "#f3dcb4", 1.800); });
    return o;
  } };

  L[116] = { que: "Nombrado caballero, sin pantalones", tono: "#7d3a94", dibujo: function (K) {
    var o = K.R(0, 0, 120, 120, "#ecd9f0") + K.p("M22 0H44V120H22zM76 0H98V120H76z", "#dcc0e4") + K.R(0, 98, 120, 22, "#b5324a");
    o += K.p("M46 72H54V98H46zM60 72H68V98H60z", "#e8b48a") + K.p("M42 103Q34 107 36 111H55V103zM72 103Q80 107 78 111H59V103z", "#1a1228") + K.p("M42 90Q50 94 56 91V96Q60 100 56 106Q46 109 39 105Q36 100 41 97Q38 93 42 90zM72 90Q64 94 58 91V96Q54 100 58 106Q68 109 75 105Q78 100 73 97Q76 93 72 90z", "#4a3a78") + S("M42 98Q48 101 54 98M72 98Q66 101 60 98", "#2b1f45", 1.800);
    o += K.p("M42 58H72L74 80H59L57 74 55 80H40z", "#fff") + [[47, 67], [57, 66], [67, 67], [46, 76], [68, 76]].map(function (v) { return K.C(v[0], v[1], 2.700, "#e0483e"); }).join("");
    o += K.p("M36 64Q35 38 50 36H64Q79 38 78 64z", "#2b1f45") + K.p("M51 36L57 50 63 36z", "#fff") + K.p("M53 39L57 41 61 39V45L57 43 53 45z", "#e0483e") + K.R(53, 30, 8, 8, "#e8b48a") + E(57, 24, 9, 10.500, "#e8b48a") + K.p("M47.500 23Q47 11 58 12T66.500 22Q60 17 47.500 23z", "#4a2a1c");
    o += S("M53 24H54M60 24H61", "#2b1f45", 2.400) + S("M54.500 30H59.500", "#2b1f45", 1.800);
    return o + K.p("M70 36L74 31 108 14 111 20 77 37z", "#8d99b8") + K.p("M72 34L110 16 111 20 77 37z", "#c9d2e6") + S("M95 11L103 27", "#d99a1c", 5) + S("M100 18L118 9", "#d99a1c", 6);
  } };
})(typeof window !== "undefined" ? window : globalThis);
