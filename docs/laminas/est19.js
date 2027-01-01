/*
 * Las láminas de la estación 19, los problemas abiertos (semanas 235-246), que
 * se leen repartidas entre las de la estación 8: la misma ilustración plana,
 * con la luz de una pantalla, y la 241 con los rojos y negros de la vanguardia.
 */
(function (root) {
  "use strict";
  var L = root.LAMINAS = root.LAMINAS || {}, INK = "#121826", LUZ = "#fbf7ee";
  // una línea
  function l(d, f, w, e) { return '<path d="' + d + '" fill="none" stroke="' + f + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (e || "") + "/>"; }
  function g(t, s) { return '<g transform="' + t + '">' + s + "</g>"; }

  // el asta explica la sombra, y la sombra no explica el asta
  L[235] = { que: "El asta y su larga sombra", tono: "#4a52b4", dibujo: function (K, N) {
    return K.R(0, 0, 120, 120, N ? "#343b86" : "#a9b6f2") + K.p("M0 78Q60 72 120 78V120H0z", N ? "#b98f45" : "#f4cf84") +
      K.C(28, 18, 11, "#ffe9a8") + l("M28 18L101 91", "#ffe9a8", 3, 'stroke-dasharray="1 7"') +
      K.p("M50 88H102L95 104H72L77 93H50z", N ? "#3a2f4a" : "#7c6a86") +
      K.p("M50 37Q40 31 32 37T14 38V62Q24 56 32 61T50 61z", "#f0523d") + l("M50 35V90", INK, 5) + K.C(50, 33, 4.5, INK);
  } };

  // de las esferas de Copérnico a la doble hélice
  L[236] = { que: "Las órbitas que se vuelven una hélice", tono: "#3a5ab2", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#141d47" : "#22307a"), a = "", b = "", r = "", i, t, A, x, y;
    function e(rx, ry, c, w) { return '<ellipse cx="60" cy="32" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>'; }
    for (i = 0; i <= 60; i++) {
      t = i / 60; A = 15 + 29 * Math.pow(1 - t, 3); x = A * Math.cos(t * 3.1 * Math.PI); y = 32 + 92 * t;
      a += (i ? "L" : "M") + (60 - x).toFixed(1) + " " + y.toFixed(1); b += (i ? "L" : "M") + (60 + x).toFixed(1) + " " + y.toFixed(1);
      if (i > 12 && i % 5 === 3 && Math.abs(x) > 5) r += "M" + (60 - x).toFixed(1) + " " + y.toFixed(1) + "H" + (60 + x).toFixed(1);
    }
    o += l(r, "#7f95ea", 3.5) + l(a, "#ffb84a", 5.5) + l(b, "#6fe0cf", 5.5) + e(44, 17, LUZ, 3) + e(28, 10.5, "#9fb0f2", 2.5);
    return o + K.C(60, 32, 7.5, "#ffd25e") + K.C(36, 26.5, 3.5, "#f0705a") + K.C(91, 44, 5, LUZ);
  } };

  // Perry: el del azúcar era él
  L[237] = { que: "El rastro de azúcar del propio carrito", tono: "#26709f", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#1d5475" : "#8ccbe8"), i, F = ["#f0705a", "#ffb35c", LUZ, "#1f9d55", "#ffb35c", "#f0705a", LUZ, "#6d4aff"];
    // la góndola, y el azúcar que le da la vuelta
    o += l("M76 92H88Q104 92 104 74V36Q104 18 86 18H34Q16 18 16 36V74Q16 88 24 92", N ? "#3d7ea3" : "#5fa9cd", 15) + l("M76 92H88Q104 92 104 74V36Q104 18 86 18H34Q16 18 16 36V74Q16 88 22 92", "#fff", 6, 'stroke-dasharray="1 8"') + l("M76 92H88Q104 92 104 74V36Q104 18 86 18H34Q16 18 16 36V74Q16 88 22 92", "#fff", 3);
    o += K.R(32, 27, 56, 27, INK);
    for (i = 0; i < 8; i++) o += K.R(35 + (i % 4) * 13, 29.5 + (i / 4 | 0) * 12, 11, 10, F[i]);
    // el carrito, con la bolsa pinchada
    o += K.p("M48 52H70L74 74H46z", LUZ) + K.p("M50 59H69.500L71 66H49z", "#f0523d") + K.p("M70 70L80 92H70z", "#fff");
    o += K.p("M32 66H84L77 88H40z", "#f5a524") + l("M45 67L49 87M58 67V87M71 67L68 87M36 77H80", "#a8660a", 2.5) + l("M23 58H30L41 95H78", INK, 5) + K.C(46, 103, 5.5, INK) + K.C(73, 103, 5.5, INK);
    return o + l("M72 62L78 82", "#fff", 4, 'stroke-dasharray="1 6"');
  } };

  // el argumento de la ilusión
  L[238] = { que: "Un lápiz quebrado por el agua", tono: "#1b7c70", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#125a52" : "#a6e3d2") + K.p("M0 96H120V120H0z", N ? "#0d3f3a" : "#1b7c70");
    o += K.p("M33 26H87L82 106H38z", "#fff", 'opacity="' + (N ? 0.18 : 0.45) + '"') + K.p("M35.5 58H84.500L81.5 104H38.500z", N ? "#2aa8bd" : "#4fc0d6");
    // arriba del agua, derecho; abajo, corrido
    o += K.p("M76.5 58L98 10L88.5 6L65 58z", "#f5a524") + K.p("M72 58L93 8L88.5 6L65 58z", "#ffc861") + K.p("M93.8 19.500L98 10L88.5 6L84.3 15.400z", "#f0523d");
    o += K.p("M62 58H48L42.5 82L45 97L56 86z", "#e08c10") + K.p("M55 58H48L42.5 82L49 84z", "#f5b444") + K.p("M42.5 82L45 97L56 86z", "#f6dfb8") + K.p("M43.8 90L45 97L50.3 91.700z", INK);
    return o + l("M35.5 58H84.5", "#e9fbff", 4) + l("M32 24L38 106H82L88 24", N ? "#d8f4ee" : INK, 4.5) + l("M77 68L75.5 92", "#d6f6fb", 3.5);
  } };

  // James: no corremos porque tenemos miedo
  L[239] = { que: "Alguien que corre de un oso", tono: "#7a6a16", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#5b5117" : "#f0da7c"), i, B = "#4a2c1d", P = "#f0523d";
    for (i = 0; i < 4; i++) o += K.p("M" + [2, 18, 92, 108][i] + " 96L" + [14, 30, 104, 120][i] + " " + [34, 52, 46, 28][i] + "L" + [26, 42, 116, 132][i] + " 96z", N ? "#453f12" : "#b5a63d");
    o += K.p("M0 94Q60 86 120 94V120H0z", N ? "#2c2a10" : "#7a6a16");
    // el oso, parado
    o += K.C(36, 21, 8, B) + K.C(66, 21, 8, B) + K.C(36, 21, 3.5, "#a06a42") + K.C(66, 21, 3.5, "#a06a42");
    o += l("M30 62Q14 54 13 36M72 62Q88 54 89 36", B, 15) + K.p("M51 12Q72 12 72 34Q72 42 76 54Q84 72 80 98H22Q18 72 26 54Q30 42 30 34Q30 12 51 12z", B) + K.p("M51 62Q66 62 66 82Q66 98 51 98Q36 98 36 82Q36 62 51 62z", "#7d4f31");
    o += K.p("M18 102Q18 90 32 90T46 102zM56 102Q56 90 70 90T84 102z", B);
    o += l("M8 29V24M13 27V22M18 29V24M84 29V24M89 27V22M94 29V24", LUZ, 3) + K.C(42, 29, 2.8, LUZ) + K.C(60, 29, 2.8, LUZ) + K.p("M43 38Q51 32 59 38L57 50Q51 55 45 50z", "#7d4f31") + K.p("M46 44H56L54 50H48z", LUZ) + K.p("M47 35H55L51 39z", INK);
    // el que corre
    return o + l("M80 79L73 92L62 90M73 92L86 99L82 111M73 92L64 101L52 100M79 79L90 86L97 80M79 79L70 76L64 83", INK, 10) + l("M73 92L86 99L82 111M73 92L64 101L52 100", "#2f66ad", 5.5) + l("M79 79L90 86L97 80M79 79L70 76L64 83", P, 5) + l("M80 79L73 92", P, 8.5) + K.C(85, 68, 8.5, INK) + K.C(85, 68, 6, "#f6cfa0");
  } };

  // Nagel: los dos conductores
  L[240] = { que: "Dos autos iguales y una pelota", tono: "#a8492f", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#7c3524" : "#f4a67c"), i;
    function auto(x) {
      return g("translate(" + x + " 78)", K.R(-13, -24, 26, 48, INK, 'rx="7" opacity=".3" transform="translate(3 3)"') + K.R(-15.5, -17, 31, 9, INK, 'rx="2"') + K.R(-15.5, 9, 31, 9, INK, 'rx="2"') + K.R(-13, -25, 26, 50, LUZ, 'rx="7"') + K.p("M-10 -9Q0 -14 10 -9L8 0H-8z", "#2f66ad") + K.p("M-8 15H8L9 20H-9z", "#2f66ad") + K.R(-10, -25, 6, 4, "#ffd25e") + K.R(4, -25, 6, 4, "#ffd25e"));
    }
    for (i = 0; i < 2; i++) o += K.R(12 + i * 52, 0, 44, 120, N ? "#2a2c3c" : "#4b4f66") + l("M" + (34 + i * 52) + " 4V120", "#f4cf84", 3, 'stroke-dasharray="9 11"') + auto(34 + i * 52);
    // solo de este lado
    return o + l("M113 22L101 27M115 32L102 34", LUZ, 3.5) + K.C(86, 32, 11, "#f0523d") + K.p("M77 25.500Q86 32 95 25.500A11 11 0 0 0 77 25.500z", LUZ) + K.p("M77 38.500Q86 32 95 38.500A11 11 0 0 1 77 38.500z", LUZ);
  } };

  // Münsterberg y el primer plano; y la música, en la sala
  L[241] = { que: "Un pianista bajo la pantalla muda", tono: "#7d3a93", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#3c1a49" : "#7d3a93") + K.p("M17 16H103L120 120H0z", N ? "#582668" : "#9d56b3") + K.R(13, 12, 94, 56, "#111") + K.R(18, 17, 84, 46, LUZ);
    // el primer plano
    o += K.p("M28 45Q60 16 92 45Q60 66 28 45z", "#fff", 'stroke="#111" stroke-width="4.5" stroke-linejoin="round"') + K.C(60, 42, 12.5, "#1d4fa0") + K.C(60, 42, 6, "#111") + K.C(64.5, 37.5, 2.8, "#fff") + l("M30 29Q56 15 88 25", "#111", 5);
    // el piano y quien toca
    o += K.p("M66 76H96V112H66z", "#111") + K.R(63, 72, 36, 6, "#111") + K.R(52, 92, 18, 6, "#111") + l("M55 97V112", "#111", 4) + K.R(50, 89, 16, 3.5, LUZ) + K.p("M60 76L66 73V88H62z", "#f2c12e");
    o += K.C(39, 73, 7.5, "#111") + K.p("M30 82Q40 78 44 86L43 104H27Q25 90 30 82z", "#d0281b") + l("M37 87L46 92L55 88", "#d0281b", 5.5) + K.C(56.5, 87, 3, LUZ) + l("M34 104H49V113", "#111", 7) + K.R(24, 105, 18, 4, "#f2c12e") + l("M28 108V114M39 108V114", "#f2c12e", 3);
    return o + K.R(0, 113, 120, 7, "#111");
  } };

  // para quién se pensó la entrada
  L[242] = { que: "Una rampa al lado de la escalera", tono: "#5a4cc8", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#3a3188" : "#b9b0fa"), i;
    o += K.R(0, 102, 120, 18, N ? "#221c58" : "#4a3fa6") + K.R(63, 20, 28, 52, INK) + K.R(67, 24, 20, 48, "#ffd25e") + K.C(71.5, 48, 2.2, INK);
    // la escalera, de un lado, y la rampa, del otro
    for (i = 0; i < 4; i++) o += K.R(58, 94 - i * 8, 62 - i * 9, 9 + i * 8, LUZ) + K.R(58, 94 - i * 8, 62 - i * 9, 2.8, "#8b7df0");
    o += K.p("M-6 102L60 70V102z", "#1f9d55") + l("M-6 102L60 70H92", "#8fe3b0", 4.5);
    return o + g("translate(31 69) rotate(-26)", K.C(0, 0, 12, "none", 'stroke="' + INK + '" stroke-width="4.5"') + K.C(0, 0, 2.5, INK) + K.C(19, 8, 3.5, INK) + l("M-5 -21L-9 -7H11L16 8H21", INK, 4) + l("M8 -23L-1 -9L13 -7L16 3", "#f0523d", 9) + l("M8 -20L13 -8", "#f6cfa0", 4.5) + K.C(16, -34, 8, INK));
  } };

  // la paradoja de Condorcet
  L[243] = { que: "Tres urnas que se ganan en ronda", tono: "#35659a", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#21466e" : "#b3d2ee"), F = ["#f0523d", "#f5a524", "#1f9d55"], S = ["#b8321f", "#b8740c", "#14713c"];
    // una flecha que va de cada una a la que le sigue
    o += K.rueda(1, 3, function (a, x, y, i) {
      return '<g transform="rotate(' + (i * 120) + ' 60 62)">' + l("M84 31A39 39 0 0 1 97.7 51", N ? LUZ : INK, 6.5) + K.p("M88 52L108 47L101 66z", N ? LUZ : INK) + "</g>";
    });
    return o + K.rueda(36, 3, function (a, x, y, i) {
      var b = (i * 120 - 90) * Math.PI / 180;
      return g("translate(" + (60 + Math.cos(b) * 36).toFixed(1) + " " + (64 + Math.sin(b) * 36).toFixed(1) + ")", K.R(-8, -21, 16, 18, LUZ) + l("M-4 -14L-1 -11L5 -17", INK, 2.8) + K.R(-16, -7, 32, 23, F[i]) + K.R(-18, -9, 36, 7, S[i]) + K.R(-10, -7, 20, 2.8, INK));
    });
  } };

  // Trouillot: lo que el archivo no guarda
  L[244] = { que: "Un archivo con un cajón vacío", tono: "#1f6f9a", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#123f59" : "#9ad0e6") + K.R(18, 0, 84, 120, N ? "#0c2c40" : "#155172"), i, y;
    for (i = 0; i < 4; i++) {
      y = [-17, 15, 47, 101][i];
      o += K.R(22, y, 76, 29, N ? "#1f6f9a" : "#3f97c4") + K.R(45, y + 6, 30, 8, LUZ) + l("M52 " + (y + 21) + "H68", INK, 4);
    }
    // el que está abierto, sin nada: la forma de lo que falta
    o += K.R(22, 47, 76, 20, "#071a26") + K.p("M24 62H96L106 82H14z", "#071a26") + K.p("M24 50V62L16 80H10V76L22 50zM96 50V62L104 80H110V76L98 50z", "#ffb35c");
    o += l("M33 76V57H44L48 61H64V76M58 61V55H69L73 59H87V76", "#9ad0e6", 2.5, 'stroke-dasharray="3.5 4.5"');
    return o + K.R(8, 76, 104, 31, "#f5a524") + K.R(8, 103, 104, 4, "#a8660a") + K.R(42, 81, 36, 9, LUZ) + l("M51 97.5H69", INK, 4.5);
  } };

  // las palabras que lastiman
  L[245] = { que: "Un megáfono que echa espinas", tono: "#0f7a74", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#0c4f4b" : "#a8e0d8"), V = N ? "#9fd8cf" : "#14403d", C = [[[62, 48], [82, 46], [84, 18], [108, 24]], [[62, 60], [80, 74], [92, 46], [114, 60]], [[62, 72], [80, 74], [82, 104], [104, 96]]];
    o += C.map(function (c) {
      var q = l("M" + c[0].join(" ") + "C" + c[1].join(" ") + " " + c[2].join(" ") + " " + c[3].join(" "), V, 5), i, t, u, x, y, dx, dy, h, s;
      for (i = 1; i < 7; i++) {
        t = i / 6; u = 1 - t; s = i % 2 ? 1 : -1;
        x = u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0];
        y = u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1];
        dx = 3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]);
        dy = 3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]);
        h = Math.hypot(dx, dy); dx /= h; dy /= h;
        q += K.p("M" + (x - dx * 4).toFixed(1) + " " + (y - dy * 4).toFixed(1) + "L" + (x + dx * 4).toFixed(1) + " " + (y + dy * 4).toFixed(1) + "L" + (x + dx * 3 - dy * 11 * s).toFixed(1) + " " + (y + dy * 3 + dx * 11 * s).toFixed(1) + "z", V);
      }
      return q;
    }).join("");
    // el megáfono
    return o + l("M30 72L35 94H43L40 72", INK, 6) + K.p("M24 48L58 30V90L24 72z", "#f0523d") + K.p("M24 62L58 66V90L24 72z", "#b8321f") + K.R(12, 48, 14, 24, LUZ, 'rx="3"') + '<ellipse cx="59" cy="60" rx="8" ry="32" fill="' + LUZ + '"/><ellipse cx="60" cy="60" rx="4.5" ry="25" fill="' + INK + '"/>';
  } };

  // el Menón, en la escuela pública
  L[246] = { que: "Una chica de guardapolvo ante el pizarrón", tono: "#2f7a45", dibujo: function (K, N) {
    var o = K.R(0, 0, 120, 120, N ? "#143d27" : "#246b42") + K.R(0, 98, 120, 7, "#c98d4a") + K.R(0, 105, 120, 15, N ? "#5b4a2c" : "#f4cf84");
    // el cuadrado y el que se hace sobre la diagonal
    o += K.p("M54 50L78 26L102 50L78 74z", "#3f8f5c") + l("M54 50V26H78V50z", LUZ, 3.5) + l("M54 50L78 26L102 50L78 74z", "#ffd25e", 4.5);
    o += l("M42 82L53 54", LUZ, 9) + K.C(54, 50, 4.5, "#c98a5c") + l("M56 47L59 43", "#fff", 3.5);
    o += K.p("M22 82Q34 72 46 82L54 120H14z", LUZ) + l("M22 84L15 102", LUZ, 9) + l("M34 84V120", "#cfc8b8", 2) + K.p("M25 97H43L41 101H27z", "#cfc8b8");
    return o + K.C(34, 64, 13, "#3a2018") + l("M24 70Q18 76 21 86M44 70Q49 77 46 88", "#3a2018", 6) + K.C(21, 84, 3.5, "#f0523d") + K.C(46, 86, 3.5, "#f0523d") + l("M34 52V68", "#7a4a35", 2);
  } };
})(typeof window !== "undefined" ? window : globalThis);
