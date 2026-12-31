/*
 * Las láminas de la estación 7, el siglo XX (semanas 79-90): papel recortado,
 * regla y compás.  El color da la vuelta del día: de la noche del lucero al
 * violeta del último horizonte.  (docs/js/camino.js: lamina.)
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {}, INK = "#15161c", CREMA = "#f6ecd6";
  // una línea
  function l(d, f, w, e) { return '<path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }
  var RED = 'stroke-linecap="round" stroke-linejoin="round"';

  L[79] = { que: "El lucero del alba y la tarde", tono: "#26407a", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 60, 120, N ? "#c0584a" : "#e8745a") + R(0, 62, 60, 30, N ? "#d99a4a" : "#f6b65a") + R(60, 0, 60, 120, "#1b2a5e") + R(60, 62, 60, 30, "#55407f") +
      C(27, 92, 17, "#fff0bd") + C(93, 92, 17, "#d0382b") +
      R(0, 92, 60, 28, "#2c5f9e") + R(60, 92, 60, 28, "#0f1738") + R(14, 98, 26, 3, "#fff0bd") + R(19, 105, 16, 3, "#fff0bd") + R(80, 98, 26, 3, "#d0382b") + R(85, 105, 16, 3, "#d0382b") +
      p("M60 10L66.500 37.500 82 28 72.500 43.500 100 50 72.500 56.500 82 72 66.500 62.500 60 90 53.500 62.500 38 72 47.500 56.500 20 50 47.500 43.500 38 28 53.500 37.500z", "#fffaf0") +
      p("M60 10L66.500 37.500 82 28 72.500 43.500 100 50 72.500 56.500 82 72 66.500 62.500 60 90z", "#ffd84d");
  } };

  L[80] = { que: "El rey de Francia, que no existe", tono: "#1f5a9c", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#1b4a82" : "#2a6db5") + p("M120 0V120L0 120z", N ? "#163c6b" : "#1f5a9c"), i;
    o += p("M14 120Q16 90 44 84L60 96 76 84Q104 90 106 120z", "#c8321f") + p("M38 85Q60 108 82 85L90 92Q60 124 30 92z", "#fffaf0");
    for (i = 0; i < 5; i++) o += p("M" + (39 + i * 10.500) + " " + [95, 101.500, 104, 101.500, 95][i] + "l2 5h-4z", INK);
    o += l("M41 46Q38 82 60 86T79 46", CREMA, 3.6, 'stroke-dasharray="1 7" stroke-linecap="round"');
    return o + g("rotate(-5 60 34)", p("M34 46L29 17 45 31 60 9 75 31 91 17 86 46z", "#ffcf33") + p("M60 9L75 31 91 17 86 46H60z", "#eaa91c") + R(33, 45, 54, 7, "#fff0bd") + C(29, 16, 4, "#fff0bd") + C(60, 9, 4.500, "#fff0bd") + C(91, 16, 4, "#fff0bd") + C(60, 36, 4, "#c8321f"));
  } };

  L[81] = { que: "La escalera que se tira al subir", tono: "#1a6d84", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#155a6e" : "#1f8198") + p("M0 120V96L70 120z", INK), i, e = "";
    o += p("M62 58H120V120H76z", INK) + p("M62 58H120V51H59z", CREMA);
    // quien ya subió
    o += C(86, 17, 6.500, CREMA) + l("M86 27V36", CREMA, 10, RED) + l("M84 28L72 34M88 28L99 20", CREMA, 4.500, RED) + l("M84 38L80 50M88 38L93 50", CREMA, 5, RED);
    for (i = 0; i < 7; i++) e += R(-9, 6 + i * 11.500, 18, 4, "#ffcf33");
    e += R(-12, 0, 5, 86, "#ffcf33") + R(7, 0, 5, 86, "#ffcf33");
    return o + g("translate(24 26) rotate(-24)", e) + l("M56 34Q46 22 32 21M55 44Q48 35 41 32", "#8fd0dc", 3, RED);
  } };

  L[82] = { que: "La ardilla que da vueltas al árbol", tono: "#2f7050", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#6f9a86" : "#bfe0c4") + C(30, 14, 26, "#2f7050") + C(62, 6, 32, "#24583f") + C(96, 16, 26, "#2f7050") +
      R(0, 98, 120, 22, "#e2b23e") + l("M60 98m-46 4a46 10 0 1 0 92 0a46 10 0 1 0 -92 0", CREMA, 2.500, 'stroke-dasharray="6 5"') +
      p("M42 104L46 20H74L78 104z", "#6b4128") + p("M60 20H74L78 104H64z", "#4f2e1c") +
      // el hombre, del otro lado
      C(27, 66, 6.500, INK) + p("M18 63h18v-3h-4v-7H22v7h-4z", INK) + p("M20 74H34L36 104H29L27 90 25 104H18z", INK) +
      // la ardilla
      p("M84 82Q100 86 100 68Q99 56 106 50Q110 38 98 35Q86 35 88 50Q92 60 84 70z", "#b8431c") +
      p("M74 80Q72 60 76 50H88Q94 64 92 76Q88 86 74 80z", "#e0632a") + p("M66 47Q70 38 78 37L81 29 86 38Q92 46 86 53Q76 56 66 47z", "#e0632a") + p("M76 78Q74 64 78 54Q82 66 80 79z", "#f7d9b0") +
      l("M76 60L67 57M77 80L67 83", "#e0632a", 5, RED) + C(78, 43.500, 2, INK) + C(66.500, 47, 1.700, INK);
  } };

  L[83] = { que: "Un árbol en flor entre paréntesis", tono: "#66701f", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#c9c08e" : "#f3ebc8"), f = [[60, 34, 17], [44, 46, 13], [76, 46, 13], [54, 56, 11], [68, 57, 11]];
    o += p("M57 100L58 62H62L63 100z", INK) + l("M60 74L48 60M60 70L73 58", INK, 3, RED);
    f.forEach(function (a, i) { o += C(a[0], a[1], a[2], ["#e8879a", "#f3aeb4", "#d8607c", "#f3aeb4", "#e8879a"][i]); });
    [[60, 27], [44, 44], [77, 44], [66, 40], [54, 57], [70, 57], [51, 33]].forEach(function (a) { o += C(a[0], a[1], 3, "#fffaf0"); });
    return o + R(42, 98, 36, 4, "#66701f") + p("M34 14Q-2 60 34 106L28 109Q-22 60 28 11z", INK, 'transform="translate(4 0)"') + p("M86 14Q122 60 86 106L92 109Q142 60 92 11z", INK, 'transform="translate(-4 0)"');
  } };

  L[84] = { que: "El martillo a la mano", tono: "#8d6110", dibujo: function (K, N) {
    var R = K.R, p = K.p;
    return R(0, 0, 120, 120, N ? "#c98f24" : "#efb73a") + p("M0 0H60L0 74z", N ? "#b3761a" : "#e09c22") + R(0, 88, 120, 32, "#6e3a1e") + R(0, 88, 120, 5, "#9a5a30") +
      R(22, 66, 5, 24, INK) + R(15, 61, 19, 6, INK) + l("M11 54L5 47M24 50V39", "#c8321f", 4, RED) +
      g("translate(66 42) rotate(30) scale(1.18)", R(-4.500, 8, 10, 58, "#c8321f") + R(.5, 8, 5, 58, "#9c2415") + p("M-26 -9H-18V-6H12Q24 -6 32 8Q18 3 10 9H-18V12H-26z", INK) + R(-26, -9, 6, 21, "#4b4e5c"));
  } };

  L[85] = { que: "El azúcar que tarda en disolverse", tono: "#ad5419", dibujo: function (K, N) {
    var R = K.R, p = K.p, o = R(0, 0, 120, 120, N ? "#b85a24" : "#ee8434") + R(0, 96, 120, 24, "#7a2f16");
    o += l("M88 8L66 78", "#fffaf0", 5, RED) + p("M30 40H90L84 104H36z", "#bfe3e6") + p("M60 40H90L84 104H60z", "#9fd0d8") + p("M27 22H33L39 104H81L87 22H93L86 110H34z", "#fffaf0") + l("M78 41L67 78", "#6fa9b5", 5, RED);
    o += g("rotate(-14 56 84)", R(44, 74, 21, 21, "#fffaf0") + p("M44 74l5-5h21l-5 5z", "#ffffff") + p("M65 74l5-5v21l-5 5z", "#e2d3bd"));
    return o + l("M52 66Q44 58 53 52T52 44", "#fffaf0", 3, RED) + l("M64 64Q72 57 64 51", "#fffaf0", 3, RED);
  } };

  L[86] = { que: "Sísifo y su piedra", tono: "#b23a22", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#a8321f" : "#d9432b") + C(34, 36, 20, "#ffcf33") + p("M0 116L120 44V120H0z", INK) +
      C(80, 43, 25, CREMA) + p("M80 18A25 25 0 0 1 80 68Q94 44 80 18z", "#d9c29a") + C(72, 34, 4.500, "#d9c29a") + C(70, 51, 3, "#d9c29a") + C(92, 36, 4, "#b89c70") + C(88, 53, 5, "#b89c70") +
      // el que empuja
      C(47, 56, 6, INK) + l("M43 63L32 81", INK, 9, RED) + l("M44 63L58 52M43 67L59 60", INK, 4.500, RED) + l("M32 81L42 87L37 95M31 81L23 92L14 104", INK, 5.500, RED);
  } };

  L[87] = { que: "Un vestido de papel para recortar", tono: "#a32a49", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, d = "M46 24L52 30H68L74 24 80 30 74 54 94 96H26L46 54 40 30z";
    return R(0, 0, 120, 120, N ? "#a32a49" : "#cf4566") + p("M40 26L36 12H48L49 24zM80 26L84 12H72L71 24zM39 62L23 57 19 69 33 75zM81 62L97 57 101 69 87 75zM50 95H70V108H50z", CREMA) +
      p(d, CREMA, 'stroke="' + CREMA + '" stroke-width="9" stroke-linejoin="round"') + p(d, "#1d4fa0") + p("M60 30H68L74 24 80 30 74 54 94 96H60z", "#163b78") + R(45, 50, 30, 7, "#ffcf33") +
      C(48, 72, 4, CREMA) + C(66, 70, 4, CREMA) + C(40, 87, 4, CREMA) + C(57, 87, 4, CREMA) + C(77, 86, 4, CREMA) +
      l("M24 60L38 65M96 60L82 65M52 101H68", INK, 1.600, 'stroke-dasharray="3 2"');
  } };

  L[88] = { que: "El escarabajo en la caja", tono: "#7b2d59", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return R(0, 0, 120, 120, N ? "#7b2d59" : "#a5487b") + g("rotate(-12 60 60)", R(12, 32, 100, 58, "#5a1c40") +
      R(34, 28, 74, 56, "#e8cf9a") + R(39, 33, 64, 46, CREMA) + R(8, 25, 34, 62, "#ffcf33") + R(8, 25, 34, 9, "#c8321f") + R(8, 78, 34, 9, "#c8321f") + R(36, 25, 6, 62, "#d9a21c") +
      l("M60 44L55 38M71 43V36M83 45L89 39M60 68L55 74M71 69V76M83 67L89 73M91 52L98 47M91 60L98 65", INK, 3, RED) +
      p("M54 56Q54 42 71 42H84V70H71Q54 70 54 56z", "#167a5b") + p("M54 56H84V70H71Q54 70 54 56z", "#0e5a43") + p("M84 43Q95 46 95 56T84 69z", INK) + R(54, 55, 30, 2, INK) + C(66, 49, 2.500, "#7fd6a8"));
  } };

  L[89] = { que: "El ángel de la historia", tono: "#573a70", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C, o = R(0, 0, 120, 120, N ? "#5a4478" : "#8a72aa") + l("M20 0L44 40M44 0L56 24M100 0L76 40M76 0L64 24", "#b7a3cf", 4);
    // las ruinas
    o += p("M0 120V104L14 96 22 104 34 92 46 104 58 97 70 106 84 93 96 103 108 96 120 106V120z", INK) + p("M20 100l12-14 8 7-10 12zM82 101l4-16 11 3-3 15z", "#c8321f") + R(52, 97, 12, 9, "#573a70");
    // las alas
    o += p("M52 60Q34 62 12 26L22 30 20 18 31 27 32 15 41 27 45 18Q48 36 54 46zM68 60Q86 62 108 26L98 30 100 18 89 27 88 15 79 27 75 18Q72 36 66 46z", "#ffcf33") + l("M24 34L48 54M96 34L72 54M36 32L51 49M84 32L69 49", "#c98516", 2.500, RED);
    o += p("M52 50H68L76 84H44z", CREMA) + p("M60 50H68L76 84H60z", "#e0cda6") + l("M53 84V94H49M67 84V94H71", CREMA, 4, RED);
    [[43, 27, 5.500], [48, 18, 6], [58, 13, 6.500], [69, 15, 6], [76, 23, 6]].forEach(function (a) { o += C(a[0], a[1], a[2], "#c8321f") + l("M" + (a[0] - 2) + " " + a[1] + "a2.200 2.200 0 1 1 2 2.200", CREMA, 1.600); });
    return o + p("M43 30Q44 18 60 18T77 30Q77 52 60 54Q43 52 43 30z", CREMA) + p("M60 18Q77 18 77 30Q77 52 60 54z", "#efdfbd") + C(52, 32, 4, "#fff") + C(68, 32, 4, "#fff") + C(54, 32, 2.500, INK) + C(70, 32, 2.500, INK) + l("M60 31L58 41H62", "#573a70", 2, RED) + p("M54 45H66Q60 52 54 45z", INK);
  } };

  L[90] = { que: "Dos horizontes que se funden", tono: "#36386a", dibujo: function (K, N) {
    var R = K.R, p = K.p, C = K.C;
    return '<defs><clipPath id="l90-a"><circle cx="42" cy="60" r="35"/></clipPath><clipPath id="l90-b"><circle cx="78" cy="60" r="35"/></clipPath></defs>' + R(0, 0, 120, 120, N ? "#22244a" : "#36386a") +
      '<g clip-path="url(#l90-a)">' + R(0, 20, 80, 80, "#f2a03d") + C(26, 58, 11, "#fff0bd") + R(0, 58, 80, 42, "#a63a22") + "</g>" +
      '<g clip-path="url(#l90-b)">' + R(40, 20, 80, 80, "#6fc0d6") + p("M84 70L97 44 116 70z", CREMA) + R(40, 70, 80, 30, "#1d5f8f") +
      '<g clip-path="url(#l90-a)">' + R(40, 20, 40, 80, "#ffd84d") + R(40, 64, 40, 40, "#4c2f6b") + "</g></g>";
  } };
})(typeof window !== "undefined" ? window : globalThis);
