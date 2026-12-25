/* FQ — Le Monde commun. Dessins de la carte : ouvrages et variantes signées,
   détails, plantations, enseignes, arbres, cairns, fleurs, empreintes,
   lanternes, animaux. Tout est tracé ici, en SVG, origine au pied et au
   centre de l'objet (y négatif vers le haut). Aucun accès au DOM. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees || (typeof require !== "undefined" ? require("./data.js") : null);
  var G = {};

  var BROU = "#3A332B", BOIS = "#8A5A2B", AUBIER = "#D2A56B", PIERRE = "#7C786F", LUM = "#C9C5BA",
      PAPIER = "#FBF7EE", SOMBRE = "#4A3F33", LUEUR = "#F2B24A", BRAISE = "#C24A22", VITRE = "#DCEBE6",
      VERT = "#6E9B6A", PAILLE = "#D9B65C", ENCRE = "#2B2620";
  G.couleurs = { BROU: BROU, BOIS: BOIS, AUBIER: AUBIER, PIERRE: PIERRE, LUM: LUM, PAPIER: PAPIER, LUEUR: LUEUR, BRAISE: BRAISE };

  function n(x) { return Math.round(x * 10) / 10; }
  function p(d, fill, plus) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (plus ? " " + plus : "") + "/>"; }
  function r(x, y, w, h, fill, rx, plus) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || "none") + '"' +
      (rx ? ' rx="' + rx + '"' : "") + (plus ? " " + plus : "") + "/>";
  }
  function c(cx, cy, ray, fill, plus) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + ray + '" fill="' + (fill || "none") + '"' + (plus ? " " + plus : "") + "/>";
  }
  function el(cx, cy, rx, ry, fill, plus) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || "none") + '"' + (plus ? " " + plus : "") + "/>";
  }
  function g(contenu, plus) { return "<g" + (plus ? " " + plus : "") + ">" + contenu + "</g>"; }
  function trait(contenu, epaisseur) {
    return '<g stroke="' + BROU + '" stroke-width="' + (epaisseur || 1.6) + '" stroke-linecap="round" stroke-linejoin="round" fill="none">' + contenu + "</g>";
  }
  G.p = p; G.r = r; G.c = c; G.el = el; G.g = g; G.trait = trait;
  function echapper(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  G.echapper = echapper;

  function fenetre(x, y, w, h) { return r(x, y, w, h, VITRE, 1.5, 'class="fenetre"') + p("M" + (x + w / 2) + " " + y + "v" + h); }
  function porte(x, w, h) { return p("M" + (x - w / 2) + " 0v" + (-h + w / 2) + "a" + w / 2 + " " + w / 2 + " 0 0 1 " + w + " 0V0z", SOMBRE); }
  function livres(x, y, w, h) {
    var s = "", teintes = ["#B9553F", "#5E8FB0", "#D9A441", "#6E9B6A", "#D98CA0"], k = Math.floor(w / 5);
    for (var i = 0; i < k; i++) s += r(n(x + i * (w / k)), y, n(w / k - 0.6), h, teintes[i % 5], 0, 'stroke-width="0.9"');
    return s;
  }
  function pierres(x, y, w, h) {
    var s = "", rang = 0;
    for (var yy = y + 9; yy < y + h - 2; yy += 10, rang++) {
      s += p("M" + (x + 4 + (rang % 2) * 9) + " " + yy + "h9 M" + (x + w - 18 - (rang % 2) * 7) + " " + (yy + 3) + "h8", null, 'stroke-width="1" opacity=".55"');
    }
    return s;
  }

  /* ------------------------------------------------------------------ */
  /* Ouvrages : une fonction par forme. Rend { svg, haut, porte, demi }. */
  /* T = teinte de la pièce peinte.                                      */
  /* ------------------------------------------------------------------ */
  var F = {};

  /* — la ruche — */
  F.ruche_tronc = function (T) {
    return { demi: 20, haut: [0, -53], svg:
      p("M-15 0C-17-14-16-30-13-41L13-41C16-30 17-14 15 0Z", AUBIER) +
      p("M-9-9v-10M5-5v-9M10-22v-9M-5-31v-6M-12-24v-5", null, 'stroke-width="1" opacity=".6"') +
      el(0, -20, 5, 6.5, SOMBRE) + p("M-8-11h16", null, 'stroke-width="2.4"') +
      p("M-21-40L0-53L21-40Z", T) + p("M-17 0h34") };
  };
  F.ruche_paille = function (T) {
    return { demi: 24, haut: [0, -47], svg:
      p("M-18-5C-18-31-8-47 0-47C8-47 18-31 18-5Z", PAILLE) +
      p("M-17-14h34M-15-23h30M-12-32h24M-7-40h14", null, 'stroke-width="1.1" opacity=".7"') +
      p("M-4-5v-4a4 4 0 0 1 8 0v4z", SOMBRE) + r(-23, -5, 46, 5, T, 1.5) + p("M-16 0v-1M16 0v-1") };
  };
  F.ruche_cadres = function (T) {
    return { demi: 20, haut: [0, -45], svg:
      p("M-11 0v-6M11 0v-6") + r(-14, -33, 28, 28, AUBIER, 1) + p("M-14-24h28M-14-15h28") +
      r(-5, -10, 10, 3, SOMBRE, 1) + p("M-19-33L0-45L19-33Z", T) };
  };

  /* — le banc — */
  F.banc_planches = function (T) {
    return { demi: 26, haut: [0, -17], svg:
      p("M-18-11v11M18-11v11M-18-5h36") + r(-25, -17, 50, 6, T, 2) + p("M-20-14h40", null, 'stroke-width="0.9" opacity=".5"') };
  };
  F.banc_rond = function (T) {
    return { demi: 30, haut: [0, -30], svg:
      p("M-27-13a27 9 0 0 1 54 0", null) + r(-5, -30, 10, 20, BOIS, 2) + el(0, -30, 5, 2, AUBIER) +
      p("M-27-13a27 9 0 0 0 54 0v5a27 9 0 0 1-54 0Z", T) + p("M-20-2v2M20-2v2M0 1v1") };
  };
  F.banc_dossier = function (T) {
    return { demi: 28, haut: [0, -36], svg:
      p("M-20-12v12M20-12v12M-22-18v-10M22-18v-10") + r(-25, -36, 50, 13, T, 4) +
      p("M0-27c-2-3-6-1-4 2l4 4 4-4c2-3-2-5-4-2z", PAPIER, 'stroke-width="1"') + r(-27, -19, 54, 6, AUBIER, 2) };
  };

  /* — la cabane à livres — */
  F.cabane_maisonnette = function (T) {
    return { demi: 22, haut: [0, -58], svg:
      r(-3, -22, 6, 22, BOIS, 1) + p("M-8 0h16") + r(-16, -46, 32, 24, PAPIER, 1) + p("M-16-34h32") +
      livres(-13, -45, 26, 10) + livres(-13, -33, 20, 10) + p("M-21-45L0-58L21-45Z", T) };
  };
  F.cabane_niches = function (T) {
    return { demi: 20, haut: [0, -55], svg:
      p("M-14 0C-16-16-15-34-12-46L12-46C15-34 16-16 14 0Z", AUBIER) +
      r(-9, -41, 18, 11, SOMBRE, 4) + livres(-7, -39, 14, 9) + r(-9, -26, 18, 11, SOMBRE, 4) + livres(-7, -24, 14, 9) +
      r(-9, -11, 18, 9, SOMBRE, 4) + livres(-7, -10, 10, 8) + p("M-18-45C-8-55 8-55 18-45Z", T) };
  };
  F.cabane_auvent = function (T) {
    return { demi: 26, haut: [-2, -50], svg:
      r(-20, -36, 40, 36, AUBIER, 1) + p("M-20-24h40M-20-12h40") + livres(-17, -35, 30, 10) + livres(-17, -23, 34, 10) +
      livres(-17, -11, 24, 10) + p("M-27-36L22-50L27-44L-25-29Z", T) };
  };

  /* — le pont (la ligne y = 0 est celle des berges) — */
  F.pont_arche = function (T) {
    var s = r(-61, -5, 13, 12, LUM, 2) + r(48, -5, 13, 12, LUM, 2) +
      p("M-55-2C-30-30 30-30 55-2L55 5C30-21-30-21-55 5Z", AUBIER);
    [-40, -24, -8, 8, 24, 40].forEach(function (x) {
      var y = -2 - 21 * (1 - (x * x) / 3025);
      s += p("M" + x + " " + n(y) + "v-14");
    });
    s += p("M-52-17C-28-45 28-45 52-17", null, 'stroke-width="6.2"') + p("M-52-17C-28-45 28-45 52-17", null, 'stroke="' + T + '" stroke-width="3.6"');
    s += p("M-38 0C-22-12 22-12 38 0", null, 'stroke-width="1" opacity=".5"');
    return { demi: 60, haut: [0, -38], svg: s, pont: true };
  };
  F.pont_cordes = function (T) {
    var s = r(-57, -32, 5, 36, BOIS, 1) + r(52, -32, 5, 36, BOIS, 1) + r(-49, -26, 4, 30, BOIS, 1) + r(45, -26, 4, 30, BOIS, 1) +
      p("M-50-4C-25 10 25 10 50-4L50 1C25 15-25 15-50 1Z", AUBIER);
    for (var x = -40; x <= 40; x += 10) { var y = -4 + 10.5 * (1 - (x * x) / 2500); s += p("M" + x + " " + n(y) + "v5", null, 'stroke-width="1"'); }
    s += p("M-54-30C-26-8 26-8 54-30", null, 'stroke-width="5.4"') + p("M-54-30C-26-8 26-8 54-30", null, 'stroke="' + T + '" stroke-width="3"');
    return { demi: 60, haut: [-54.5, -32], svg: s, pont: true };
  };
  F.pont_dalles = function (T) {
    var s = "";
    [-42, -21, 0, 21, 42].forEach(function (x, i) { s += el(x, i % 2 ? 1 : -2, 9.5, 4.8, LUM) + p("M" + (x - 4) + " " + (i % 2 ? 0 : -3) + "h6", null, 'stroke-width="0.9" opacity=".5"'); });
    s += r(-61, -24, 5, 26, BOIS, 1) + r(56, -24, 5, 26, BOIS, 1) + r(-63, -30, 9, 7, T, 2) + r(54, -30, 9, 7, T, 2);
    return { demi: 62, haut: [-58.5, -30], svg: s, pont: true };
  };

  /* — le moulin — */
  function roue(cx, cy, ray, pales) {
    var s = c(cx, cy, ray, "none", 'stroke-width="3.6" stroke="' + BOIS + '"') + c(cx, cy, ray + 1.8) + c(cx, cy, ray - 1.8);
    for (var i = 0; i < pales; i++) {
      var a = (Math.PI * 2 * i) / pales, x = Math.cos(a), y = Math.sin(a);
      s += p("M" + cx + " " + cy + "L" + n(cx + x * ray) + " " + n(cy + y * ray), null, 'stroke-width="1.2"');
      s += p("M" + n(cx + x * (ray - 2) - y * 3) + " " + n(cy + y * (ray - 2) + x * 3) + "L" + n(cx + x * (ray + 4) - y * 3) + " " + n(cy + y * (ray + 4) + x * 3), null, 'stroke-width="2.2"');
    }
    return s + c(cx, cy, 2.6, BOIS);
  }
  F.moulin_eau = function (T) {
    return { demi: 44, haut: [-10, -76], porte: [-18, -20], svg:
      r(4, -66, 8, 16, LUM, 1) + r(-34, -46, 48, 46, "#EDE3CF", 1) + pierres(-34, -46, 48, 46) +
      p("M-40-44L-10-76L20-44Z", T) + p("M-31-48L-10-70L11-48", null, 'stroke-width="0.9" opacity=".45"') +
      porte(-18, 12, 20) + fenetre(-4, -34, 10, 11) + c(-10, -54, 4, VITRE, 'class="fenetre"') +
      roue(34, -20, 19, 8) + p("M20 2c5-3 9 3 14 0s9 3 14 0", null, 'stroke="#5F8F9B" stroke-width="1.4"') };
  };
  F.moulin_vent = function (T) {
    var s = p("M-17 0L-11-54L11-54L17 0Z", "#EDE3CF") + pierres(-13, -50, 26, 50) + p("M-15-53L0-68L15-53Z", T) +
      porte(0, 11, 17) + fenetre(-4, -40, 8, 9);
    [25, 115, 205, 295].forEach(function (deg) {
      s += g(p("M0 0h36") + r(8, -7, 26, 7, PAPIER, 0, 'stroke-width="1.1"') + p("M16-7v7M25-7v7", null, 'stroke-width="0.9"'),
        'transform="translate(0 -52) rotate(' + deg + ')"');
    });
    return { demi: 30, haut: [0, -68], porte: [0, -17], svg: s + c(0, -52, 3, BOIS) };
  };
  F.moulin_tour = function (T) {
    return { demi: 40, haut: [-6, -86], porte: [-6, -19], svg:
      r(-22, -56, 32, 56, "#EDE3CF", 2) + pierres(-22, -56, 32, 56) + p("M-27-55L-6-86L15-55Z", T) +
      porte(-6, 11, 19) + fenetre(-10, -44, 8, 10) + roue(26, -15, 13, 6) };
  };

  /* — la serre — */
  function verdure(x, y) { return el(x, y, 6, 4, VERT, 'stroke-width="1"') + el(x + 7, y + 1, 5, 3.4, "#8FB27A", 'stroke-width="1"'); }
  F.serre_deux_pans = function (T) {
    var s = r(-44, -40, 88, 30, VITRE, 0, 'class="fenetre"') + p("M-49-40L0-67L49-40Z", VITRE, 'class="fenetre"') +
      verdure(-34, -15) + verdure(18, -16) + verdure(-12, -15);
    [-22, 0, 22].forEach(function (x) { s += p("M" + x + "-40v30", null, 'stroke-width="1.1"') + p("M" + x + "-40L0-67", null, 'stroke-width="0.9" opacity=".7"'); });
    s += p("M-44-26h88", null, 'stroke-width="1.1"') + r(-46, -11, 92, 11, T, 1.5) + r(-8, -32, 16, 32, VITRE, 1, 'class="fenetre"') + p("M0-32v32", null, 'stroke-width="1"');
    return { demi: 50, haut: [0, -67], porte: [0, -34], svg: s };
  };
  F.serre_dome = function (T) {
    return { demi: 48, haut: [0, -64], porte: [0, -28], svg:
      p("M-42-8C-42-80 42-80 42-8Z", VITRE, 'class="fenetre"') + verdure(-26, -14) + verdure(12, -14) +
      p("M0-62V-8M-22-56C-26-40-26-24-24-8M22-56C26-40 26-24 24-8M-40-28h80M-33-46h66", null, 'stroke-width="1" opacity=".8"') +
      r(-46, -9, 92, 9, T, 1.5) + r(-7, -27, 14, 27, VITRE, 6, 'class="fenetre"') };
  };
  F.serre_adossee = function (T) {
    return { demi: 46, haut: [-36, -74], porte: [8, -30], svg:
      r(-42, -72, 12, 72, "#EDE3CF", 1) + pierres(-42, -72, 12, 72) + p("M-30-62L38-32L38-10L-30-10Z", VITRE, 'class="fenetre"') +
      verdure(-20, -15) + verdure(14, -15) + p("M-8-52v42M14-42v32M-30-34h68", null, 'stroke-width="1"') +
      r(-30, -11, 70, 11, T, 1.5) + p("M-44-72h16", null, 'stroke-width="2.6"') };
  };

  /* — l'embarcadère : le ponton est tourné vers l'eau par la carte (o.angle) — */
  function ponton(longueur, T, couvert, barque) {
    var s = "";
    for (var x = 6; x < longueur; x += 16) s += p("M" + x + "-7v14", null, 'stroke-width="2.6" stroke="' + BOIS + '"') + c(x, -8, 2, BOIS) + c(x, 8, 2, BOIS);
    s += r(0, -5.5, longueur, 11, AUBIER, 1.5);
    for (var k = 7; k < longueur; k += 7) s += p("M" + k + "-5.5v11", null, 'stroke-width="0.8" opacity=".55"');
    if (barque) s += r(longueur - 12, 5.5, 12, 14, AUBIER, 1.5) + p("M" + (longueur - 12) + " 12h12", null, 'stroke-width="0.8" opacity=".55"');
    if (couvert) s += p("M" + (longueur - 30) + "-9h26l-4-10h-18z", T) + p("M" + (longueur - 28) + "-9v8M" + (longueur - 6) + "-9v8");
    return s;
  }
  function barque(T) {
    return p("M-13-3C-9 6 9 6 13-3Z", T) + p("M-9 0h18", null, 'stroke-width="1"') + p("M-13-3h26", null, 'stroke-width="1.8"');
  }
  F.embarcadere_droit = function (T) {
    return { demi: 30, haut: [0, -22], ponton: function (L) { return ponton(L, T); }, svg:
      r(-3, -22, 6, 22, BOIS, 1) + r(-6, -28, 12, 7, T, 2) + p("M-9 0h18") };
  };
  F.embarcadere_barque = function (T) {
    return { demi: 30, haut: [0, -24], ponton: function (L) { return ponton(L, T, false, true); }, barque: barque(T), svg:
      r(-3, -22, 6, 22, BOIS, 1) + r(-6, -28, 12, 7, T, 2) + p("M-9 0h18") + p("M3-12c8 2 12 8 14 14", null, 'stroke-width="1" stroke-dasharray="2 2"') };
  };
  F.embarcadere_couvert = function (T) {
    return { demi: 30, haut: [0, -22], ponton: function (L) { return ponton(L, T, true); }, svg:
      r(-3, -22, 6, 22, BOIS, 1) + r(-6, -28, 12, 7, T, 2) + p("M-9 0h18") };
  };

  /* — le kiosque à musique — */
  function socle(l) { return r(-l / 2, -8, l, 8, LUM, 1.5) + r(-l / 2 + 8, -3, l - 16, 3, "#B4B0A5", 0, 'stroke-width="1"'); }
  function colonnes(xs, haut) {
    var s = "";
    xs.forEach(function (x) { s += r(x - 1.6, -haut, 3.2, haut - 8, PAPIER, 0, 'stroke-width="1.2"'); });
    s += r(xs[0] - 2, -22, xs[xs.length - 1] - xs[0] + 4, 3.5, PAPIER, 1, 'stroke-width="1.2"');
    for (var x = xs[0] + 4; x < xs[xs.length - 1]; x += 6) s += p("M" + x + "-19v11", null, 'stroke-width="0.9"');
    return s;
  }
  F.kiosque_rond = function (T) {
    return { demi: 44, haut: [0, -84], svg: socle(72) + colonnes([-30, -15, 0, 15, 30], 46) +
      p("M-41-45C-28-50-9-66 0-80C9-66 28-50 41-45Z", T) + p("M-20-47C-12-56-4-68 0-80M20-47C12-56 4-68 0-80", null, 'stroke-width="0.9" opacity=".5"') +
      c(0, -81, 2.6, PAPIER) };
  };
  F.kiosque_carre = function (T) {
    return { demi: 46, haut: [0, -70], svg: socle(76) + colonnes([-32, -11, 11, 32], 46) +
      p("M-44-45L-22-68L22-68L44-45Z", T) + p("M-22-68L-12-45M22-68L12-45", null, 'stroke-width="0.9" opacity=".5"') + r(-5, -73, 10, 5, PAPIER, 1) };
  };
  F.kiosque_coquille = function (T) {
    var s = socle(80) + p("M-40-8C-46-70 46-70 40-8Z", T);
    [-28, -14, 0, 14, 28].forEach(function (x) { s += p("M0-8L" + x + " " + n(-54 + Math.abs(x) * 0.42), null, 'stroke-width="1" opacity=".55"'); });
    return { demi: 46, haut: [0, -56], svg: s + p("M-24-8C-24-34 24-34 24-8Z", SOMBRE, 'opacity=".85"') + socle(80) };
  };

  /* — le refuge — */
  F.refuge_chalet = function (T) {
    var s = r(22, -104, 12, 30, LUM, 1) + p("M22-98h12", null, 'stroke-width="1"') + p("M-48 0V-50L0-104L48-50V0Z", AUBIER);
    for (var y = -8; y > -50; y -= 8) s += p("M-48 " + y + "h96", null, 'stroke-width="0.9" opacity=".45"');
    s += p("M-62-43L0-118L62-43L53-36L0-101L-53-36Z", T) + porte(0, 20, 30) + fenetre(-38, -38, 15, 15) + fenetre(23, -38, 15, 15) +
      c(0, -70, 6.5, VITRE, 'class="fenetre"') + p("M-6.5-70h13M0-76.5v13", null, 'stroke-width="0.9"') + r(-16, -2, 32, 4, LUM, 1);
    return { demi: 64, haut: [0, -118], porte: [0, -30], svg: s };
  };
  F.refuge_pilotis = function (T) {
    return { demi: 56, haut: [0, -118], porte: [-8, -72], svg:
      p("M-32-44V0M32-44V0M-12-44V0M12-44V0M-32-20L-12-44M32-20L12-44", null, 'stroke-width="2.4" stroke="' + BOIS + '"') +
      p("M-32-44V0M32-44V0M-12-44V0M12-44V0", null, 'stroke-width="0.8"') +
      r(-40, -48, 80, 5, AUBIER, 1) + r(-36, -90, 72, 42, AUBIER, 1) + p("M-36-76h72M-36-62h72", null, 'stroke-width="0.9" opacity=".45"') +
      p("M-46-88L0-118L46-88Z", T) + r(-15, -72, 14, 24, SOMBRE, 1) + fenetre(8, -78, 14, 13) +
      p("M40-48L52 0M46-48L58 0M43-36h6M46-24h6M49-12h6", null, 'stroke-width="1.2"') };
  };
  F.refuge_lauzes = function (T) {
    return { demi: 64, haut: [0, -82], porte: [0, -26], svg:
      r(26, -84, 12, 22, LUM, 1) + r(-52, -46, 104, 46, LUM, 2) + pierres(-52, -46, 104, 46) +
      p("M-62-44L0-80L62-44L56-38L0-70L-56-38Z", T) + p("M-52-40L0-72L52-40Z", "#B4B0A5") +
      p("M-30-50L-22-44M-8-62L0-56M14-56L22-50M34-46L40-42", null, 'stroke-width="1" opacity=".6"') +
      porte(0, 18, 26) + fenetre(-36, -30, 13, 12) + fenetre(23, -30, 13, 12) };
  };

  /* — l'observatoire — */
  F.observatoire_coupole = function (T) {
    return { demi: 44, haut: [0, -116], porte: [0, -28], svg:
      p("M26-10h14v10H22z", LUM) + p("M30-20h10v10H26z", LUM) + r(-27, -80, 54, 80, "#EDE3CF", 1) + pierres(-27, -80, 54, 80) +
      r(-31, -84, 62, 6, LUM, 1.5) + p("M-29-84C-29-126 29-126 29-84Z", T) + p("M-3-114L7-113L11-84L-1-84Z", SOMBRE) +
      p("M-18-104C-22-98-24-92-25-84", null, 'stroke-width="0.9" opacity=".5"') +
      porte(0, 16, 28) + fenetre(-18, -62, 10, 13) + fenetre(8, -62, 10, 13) + fenetre(-5, -44, 10, 11) };
  };
  F.observatoire_arbre = function (T) {
    return { demi: 56, haut: [8, -124], porte: [0, -20], svg:
      p("M-9 0C-7-24-7-44-10-60L10-60C7-44 7-24 9 0Z", BOIS) + el(-26, -92, 30, 26, VERT) + el(24, -96, 32, 28, "#5F8A5C") + el(0, -108, 26, 18, VERT) +
      r(-40, -66, 80, 6, AUBIER, 1) + p("M-38-66v-16M38-66v-16M-38-82h76M-20-82v16M0-82v16M20-82v16", null, 'stroke-width="1.2"') +
      p("M-14-74L22-96", null, 'stroke-width="6.4"') + p("M-14-74L22-96", null, 'stroke="' + T + '" stroke-width="3.8"') + p("M-4-80v14", null, 'stroke-width="1.2"') +
      p("M-22 0L-16-60M-12 0L-8-60M-20-15h6M-18-30h6M-17-45h6", null, 'stroke-width="1.2"') };
  };
  F.observatoire_lunette = function (T) {
    return { demi: 60, haut: [-6, -62], porte: [0, -10], svg:
      p("M-56 0C-52-38-14-56 18-48C46-40 56-18 58 0Z", LUM) + p("M-34-22l14-8M6-30l16 4M-12-12l20-2", null, 'stroke-width="1" opacity=".5"') +
      p("M-6-50L-16-18M-6-50L6-20M-6-50v26", null, 'stroke-width="1.6"') +
      p("M-30-52L32-88", null, 'stroke-width="11"') + p("M-30-52L32-88", null, 'stroke="' + T + '" stroke-width="8"') +
      p("M28-94l8 14", null, 'stroke-width="2.6"') + c(-6, -50, 3.4, BOIS) };
  };

  /* — la grande roue — */
  F.grande_roue_nacelles = function (T) {
    var s = p("M-40 0L0-66L40 0M-26 0h52", null, 'stroke-width="3.2" stroke="' + BOIS + '"') + p("M-40 0L0-66L40 0", null, 'stroke-width="0.9"') +
      c(0, -66, 54, "none", 'stroke-width="2.6"') + c(0, -66, 44, "none", 'stroke-width="1"');
    for (var i = 0; i < 8; i++) {
      var a = (Math.PI * 2 * i) / 8 + 0.39, x = Math.cos(a) * 54, y = -66 + Math.sin(a) * 54;
      s += p("M0-66L" + n(x) + " " + n(y), null, 'stroke-width="1"') + p("M" + n(x) + " " + n(y) + "v4", null, 'stroke-width="1"') +
        r(n(x - 6), n(y + 4), 12, 9, i % 2 ? T : PAPIER, 3);
    }
    return { demi: 62, haut: [0, -122], svg: s + c(0, -66, 4, BOIS) + r(-10, -6, 20, 6, LUM, 1) };
  };
  F.grande_roue_godets = function (T) {
    var s = p("M-58-10h116v10h-116z", "#8DB4BC") + p("M-44 0L0-62L44 0", null, 'stroke-width="3.2" stroke="' + BOIS + '"') + c(0, -62, 50, "none", 'stroke-width="3"');
    for (var i = 0; i < 10; i++) {
      var a = (Math.PI * 2 * i) / 10, x = Math.cos(a) * 50, y = -62 + Math.sin(a) * 50;
      s += p("M0-62L" + n(x) + " " + n(y), null, 'stroke-width="1"') + g(p("M-6-4h12l-2 8h-8z", T), 'transform="translate(' + n(x) + " " + n(y) + ') rotate(' + n(a * 57.3 + 90) + ')"');
    }
    return { demi: 62, haut: [0, -114], svg: s + c(0, -62, 4, BOIS) };
  };
  F.grande_roue_manege = function (T) {
    var s = r(-52, -8, 104, 8, LUM, 2) + p("M-56-62L0-96L56-62Z", T) + p("M-28-62L0-96L28-62M0-96v34", null, 'stroke-width="1" opacity=".5"') +
      p("M-56-62c9 7 19 7 28 0c9 7 19 7 28 0c9 7 19 7 28 0c9 7 19 7 28 0", PAPIER);
    [-40, -14, 14, 40].forEach(function (x, i) { s += p("M" + x + "-58v50") + r(x - 6, i % 2 ? -34 : -28, 12, 9, i % 2 ? PAPIER : T, 3); });
    return { demi: 58, haut: [0, -96], svg: s };
  };

  /* — la halle — */
  F.halle_piliers = function (T) {
    var s = r(-66, -3, 132, 3, LUM, 1);
    [-58, -29, 0, 29, 58].forEach(function (x) { s += r(x - 3, -58, 6, 56, BOIS, 1) + p("M" + (x - 3) + "-46l-9-12M" + (x + 3) + "-46l9-12", null, 'stroke-width="1.2"'); });
    s += p("M-74-56L-42-102L42-102L74-56Z", T) + p("M-42-102L-26-56M42-102L26-56M0-102v46", null, 'stroke-width="0.9" opacity=".45"') +
      p("M-16-102L-10-114L10-114L16-102Z", T);
    return { demi: 76, haut: [0, -114], porte: [0, -52], svg: s };
  };
  F.halle_arcades = function (T) {
    var s = r(-66, -58, 132, 58, "#EDE3CF", 1) + pierres(-66, -58, 132, 10);
    [-44, -15, 14, 43].forEach(function (x) { s += p("M" + (x - 11) + " 0v-28a11 11 0 0 1 22 0V0z", SOMBRE, 'opacity=".88"'); });
    s += p("M-74-56L-56-88L56-88L74-56Z", T) + p("M-30-88L-36-56M30-88L36-56M0-88v32", null, 'stroke-width="0.9" opacity=".45"');
    return { demi: 76, haut: [0, -88], porte: [0, -44], svg: s };
  };
  F.halle_tente = function (T) {
    return { demi: 74, haut: [0, -112], porte: [0, -40], svg:
      p("M-70 0L-58-50C-30-60-10-90 0-110C10-90 30-60 58-50L70 0Z", T) +
      p("M-58-50C-36-44 36-44 58-50M-36-56L-44 0M36-56L44 0M-14-78L-20-47M14-78L20-47", null, 'stroke-width="1" opacity=".55"') +
      p("M-14 0L0-40L14 0Z", SOMBRE) + p("M-70 0l-8 4M70 0l8 4", null, 'stroke-width="1.1"') };
  };

  /* ------------------------------------------------------------------ */
  /* Détails (au point haut), plantations (au pied), enseignes           */
  /* ------------------------------------------------------------------ */
  var DETAILS = {
    girouette: p("M0 0v-13M-9-13h18M6-16l4 3-4 3") +
      p("M-5-14c-2-2-2-6 2-7l1-3c2-1 4 0 4 2l2 1-2 1c0 4-2 6-7 6z", BROU, 'stroke-width="0.8"'),
    fanion: p("M0 0v-17") + p("M0-17l12 4-12 4z", "#B9553F"),
    lanterne: p("M0 0v-5") + r(-4, -15, 8, 10, LUEUR, 2, 'class="lueur"') + p("M-5-15h10M-2-15v-2h4v2"),
    nichoir: p("M0 0v-4") + r(-5, -13, 10, 9, AUBIER, 1) + p("M-7-12L0-19L7-12Z", BOIS) + c(0, -9, 1.8, SOMBRE),
    cloche: p("M0 0v-3M-7-3h14M-7-3v-12h14v12") + p("M-4-6c0-5 1-7 4-7s4 2 4 7z", "#D9A441") + c(0, -5, 1, BROU),
    jardiniere: r(-8, -7, 16, 7, AUBIER, 1.5) + c(-4, -10, 2.6, "#D98CA0", 'stroke-width="1"') + c(1, -11, 2.6, VERT, 'stroke-width="1"') + c(5, -9.5, 2.6, "#D9A441", 'stroke-width="1"')
  };
  var PLANTATIONS = {
    fougeres: function () {
      return p("M0 0C-8-6-12-12-13-20M0 0C-3-9-3-16-1-24M0 0C5-8 10-12 14-18", null, 'stroke="#4F7B4A" stroke-width="3.2"') +
        p("M0 0C-8-6-12-12-13-20M0 0C-3-9-3-16-1-24M0 0C5-8 10-12 14-18", null, 'stroke-width="0.8"');
    },
    tournesols: function () {
      return p("M-6 0v-22M5 0v-30M-6-10c-4-1-6-4-6-6M5-14c4-1 6-4 7-7", null, 'stroke="#4F7B4A" stroke-width="1.6"') +
        c(-6, -24, 5.5, "#E0A526") + c(-6, -24, 2.2, BOIS, 'stroke-width="0.8"') + c(5, -32, 6, "#E0A526") + c(5, -32, 2.4, BOIS, 'stroke-width="0.8"');
    },
    roseaux: function () {
      return p("M-7 0C-7-10-8-18-10-26M0 0V-30M7 0C7-10 9-16 11-22", null, 'stroke="#6F8572" stroke-width="1.6"') +
        r(-12, -34, 4, 10, BOIS, 2) + r(-2, -40, 4, 11, BOIS, 2) + r(9.5, -31, 4, 10, BOIS, 2);
    }
  };
  var ENSEIGNES = {
    soleil: c(0, 0, 2.6, "#E0A526", 'stroke-width="0.9"') + p("M0-5v-1.4M0 5v1.4M-5 0h-1.4M5 0h1.4M-3.6-3.6l-1-1M3.6 3.6l1 1M-3.6 3.6l-1 1M3.6-3.6l1-1", null, 'stroke-width="0.9"'),
    lune: p("M2-5a5.4 5.4 0 1 0 3 8a4.4 4.4 0 0 1-3-8z", "#E0A526", 'stroke-width="0.9"'),
    etoile: p("M0-6l3.5 10.5L-5.6-2.2h11.2L-3.5 4.5z", null, 'stroke-width="1"'),
    poule: p("M-5 1c0-4 3-5 5-5l1-2c2 0 3 1 2 3l2 1-2 1c0 3-2 5-5 5s-3-1-3-3z", "#B9553F", 'stroke-width="0.9"'),
    feuille: p("M-5 5C-5-2 0-6 6-5C6 2 1 6-5 5ZM-5 5L2-2", VERT, 'stroke-width="0.9"'),
    vague: p("M-6 1c2-4 4-4 6 0s4 4 6 0", null, 'stroke="#2F6A8E" stroke-width="1.6"')
  };
  G.detail = function (id) { return trait(DETAILS[id] || "", 1.3); };
  G.plantation = function (id) { return trait(PLANTATIONS[id] ? PLANTATIONS[id]() : "", 1.2); };
  G.enseigne = function (id) { return trait(c(0, 0, 8, PAPIER, 'stroke-width="1.2"') + (ENSEIGNES[id] || ""), 1.2); };

  G.codeCouleur = function (id) {
    for (var i = 0; i < D.couleurs.length; i++) if (D.couleurs[i].id === id) return D.couleurs[i].code;
    return "#D9A441";
  };
  G.boite = { petit: [64, 56], ouvrage: [110, 90], grand: [150, 130] };

  /* Dessin d'un ouvrage complet. choix : { forme, couleur, detail, plantation, enseigne } (valeurs ou null). */
  G.ouvrage = function (idOuvrage, choix) {
    var o = D.ouvragesParId[idOuvrage];
    choix = choix || {};
    var forme = choix.forme || o.formes[0].id;
    var f = F[idOuvrage + "_" + forme] || F[idOuvrage + "_" + o.formes[0].id];
    var d = f(G.codeCouleur(choix.couleur || o.teinte));
    var s = trait(d.svg);
    if (choix.plantation) {
      s = g(G.plantation(choix.plantation), 'transform="translate(' + (-d.demi - 2) + ' 0)"') +
          g(G.plantation(choix.plantation), 'transform="translate(' + (d.demi + 2) + ' 0) scale(-1 1)"') + s;
    }
    if (choix.detail) s += g(G.detail(choix.detail), 'transform="translate(' + d.haut[0] + " " + d.haut[1] + ')"');
    if (choix.enseigne && d.porte) s += g(G.enseigne(choix.enseigne), 'transform="translate(' + d.porte[0] + " " + (d.porte[1] - 11) + ')"');
    return { svg: s, demi: d.demi, haut: d.haut, ponton: d.ponton || null, barque: d.barque || null, pont: !!d.pont, taille: o.taille };
  };
  G.formesConnues = Object.keys(F);

  /* Vignette autonome (cartel, Chantier, sélecteurs). */
  G.vignette = function (idOuvrage, choix, options) {
    options = options || {};
    var o = D.ouvragesParId[idOuvrage], b = G.boite[o.taille], d = G.ouvrage(idOuvrage, choix);
    var marge = 18, w = b[0] + 2 * marge, h = b[1] + marge + 14, extra = "";
    if (d.ponton) {
      extra = g(trait(p("M-6 6h70v16h-70z", "#8DB4BC", 'stroke="none"') + d.ponton(52)) + (d.barque ? g(trait(d.barque), 'transform="translate(40 26)"') : ""), 'transform="translate(8 -6)"');
      w = 110 + 2 * marge; h = 70;
    }
    if (d.pont) extra = p("M-22 14C-10 2 10 2 22 14L22 18L-22 18Z", "#8DB4BC", 'opacity=".9"');
    return '<svg class="vignette' + (options.classe ? " " + options.classe : "") + '" viewBox="' + (-w / 2) + " " + (-h + 14) + " " + w + " " + h +
      '" role="img" aria-label="' + echapper(options.label || o.nom) + '"' + (options.dash ? ' fill-opacity="0" stroke-dasharray="3 4"' : "") + ">" +
      (d.ponton ? extra + g(d.svg, 'transform="translate(-36 0)"') : extra + d.svg) + "</svg>";
  };

  /* ------------------------------------------------------------------ */
  /* Marques et médaillons miniatures pour la carte                      */
  /* ------------------------------------------------------------------ */
  function marqueClaire(ruban) { return D.rubansClairs.indexOf(ruban) < 0; }
  G.marque = function (h, taille, plus) {
    var m = D.marques[h.marque] || D.marques.rond_ouvert, k = taille / 48;
    var encre = marqueClaire(h.ruban) ? PAPIER : ENCRE;
    return '<g transform="scale(' + n(k) + ') translate(-24 -24)" fill="none" stroke="' + encre + '" stroke-width="' + (plus || 5) +
      '" stroke-linecap="round" stroke-linejoin="round"><path d="' + m.d + '"/>' +
      (m.point ? '<circle cx="' + m.point[0] + '" cy="' + m.point[1] + '" r="2.6" fill="' + encre + '" stroke="none"/>' : "") + "</g>";
  };
  /* Pastille à la couleur du ruban, cernée, portant la marque. */
  G.pastille = function (h, ray) {
    return c(0, 0, ray, h.ruban, 'stroke="' + BROU + '" stroke-width="' + (ray > 7 ? 1.5 : 1.1) + '"') + G.marque(h, ray * 1.55, ray > 7 ? 5 : 6.5);
  };

  /* ------------------------------------------------------------------ */
  /* Arbres du Verger, arbres du décor                                   */
  /* ------------------------------------------------------------------ */
  function houppier(forme, feuillage) {
    if (forme === "touffe") return c(-8, -34, 10, feuillage) + c(8, -34, 10, feuillage) + c(0, -44, 11, feuillage) + c(0, -30, 9, feuillage, 'stroke="none"');
    if (forme === "large") return el(0, -37, 20, 14, feuillage) + el(-9, -42, 10, 8, feuillage, 'stroke="none"') + p("M-14-45c4-6 14-8 22-3", null, 'stroke-width="1" opacity=".5"');
    return c(0, -38, 17, feuillage) + p("M-10-46c4-5 11-6 16-3", null, 'stroke-width="1" opacity=".5"');
  }
  function branches() {
    return p("M0-20C0-30-2-36-10-46M0-26C4-32 8-36 13-42M-4-34C-8-36-12-36-16-38M2-30C2-38 0-46 2-54M6-34C10-36 14-34 17-32", null, 'stroke-width="1.5" stroke="' + BOIS + '"');
  }
  G.arbre = function (arbre, habitant, saison) {
    var es = null;
    D.essences.forEach(function (x) { if (x.id === arbre.essence) es = x; });
    es = es || D.essences[0];
    var s = r(-4, -22, 8, 22, BOIS, 2), fruits = "";
    if (saison === "hiver") s += branches();
    else {
      s += houppier(es.houppier, "var(--feuillage)");
      var points = [[-8, -42], [6, -46], [10, -34], [-3, -32], [-11, -33], [2, -39]];
      if (saison === "printemps") points.forEach(function (q) { fruits += c(q[0], q[1], 2.3, "#E9B7C6", 'stroke-width="0.7"'); });
      else points.slice(0, saison === "automne" ? 3 : 5).forEach(function (q) {
        fruits += c(q[0], q[1], 2.4, es.fruit, 'stroke-width="0.7"') + (es.paires ? c(q[0] + 3.2, q[1] + 1.5, 2.2, es.fruit, 'stroke-width="0.7"') : "");
      });
      if (saison === "automne") fruits += c(-9, -1, 2.2, es.fruit, 'stroke-width="0.7"') + c(8, -2, 2.2, es.fruit, 'stroke-width="0.7"');
    }
    s = trait(s + fruits, 1.5);
    if (habitant) {
      s += trait(p("M-5-12c-4-3-8-1-9 2 4 2 7 1 9-2zM5-12c4-3 8-1 9 2-4 2-7 1-9-2z", habitant.ruban, 'stroke-width="1.1"'), 1.1) +
        g(G.pastille(habitant, 6.2), 'transform="translate(0 -12)"');
    }
    return s;
  };
  G.arbreDecor = function (genre, saison) {
    if (genre === "sapin") {
      return trait(r(-2.5, -8, 5, 8, BOIS, 1) + p("M0-52L-13-28h6L-16-12h32L7-28h6Z", saison === "hiver" ? "#6F8572" : "#4F7B4A") +
        (saison === "hiver" ? p("M-6-36l6-12 6 12c-4-2-8-2-12 0z", "#F4F7F6", 'stroke-width="0.8"') : ""), 1.5);
    }
    if (saison === "hiver") return trait(r(-3.5, -20, 7, 20, BOIS, 2) + branches(), 1.5);
    return trait(r(-3.5, -20, 7, 20, BOIS, 2) + houppier(genre === "large" ? "large" : "rond", "var(--feuillage)"), 1.5);
  };

  /* ------------------------------------------------------------------ */
  /* Cairn, fleur, empreinte, lanterne                                   */
  /* ------------------------------------------------------------------ */
  G.cairn = function (habitant, montres) {
    var s = trait(el(0, -4, 11, 5, LUM) + el(1, -12, 8.5, 4.5, "#B4B0A5") + el(-1, -19.5, 6.5, 4, LUM) + el(0, -26, 4.2, 3, "#B4B0A5") +
      p("M0-28v-20", null, 'stroke-width="1.3"'), 1.4);
    s += trait(p("M0-48l17 6.5-17 6.5z", habitant.ruban), 1.3) + g(G.marque(habitant, 9, 7), 'transform="translate(5.4 -41.5)"');
    (montres || []).forEach(function (m, i) {
      if (!m) return;
      s += trait(p("M0-" + (33 - i * 8) + "l-11 4 11 4z", m.ruban), 1.1) + g(G.marque(m, 6, 8), 'transform="translate(-3.8 -' + (29 - i * 8) + ')"');
    });
    return s;
  };
  var PETALES = [
    function (f) { return c(0, -4.6, 3, f); },
    function (f) { return el(0, -5, 2.1, 3.8, f); },
    function (f) { return p("M0-1.5C-4-3-4-8 0-8.6C4-8 4-3 0-1.5Z", f); },
    function (f) { return p("M0-1.5L-3-6.5C-2-9 2-9 3-6.5Z", f); },
    function (f) { return r(-2.4, -8, 4.8, 5.4, f, 1.4); }
  ];
  /* Cinq pétales à la couleur du donneur (leur forme change aussi d'un donneur à l'autre), cœur à la couleur du receveur. */
  G.fleur = function (de, a, rangDe) {
    var s = p("M0 0v10", null, 'stroke="#4F7B4A" stroke-width="1.6"') + p("M0 6c3-2 5-2 6-1", null, 'stroke="#4F7B4A" stroke-width="1.3"');
    for (var i = 0; i < 5; i++) s += g(PETALES[rangDe % 5](de.ruban), 'transform="rotate(' + i * 72 + ')"');
    return trait(s + c(0, 0, 2.5, a.ruban), 0.9);
  };
  G.empreinte = function (habitant, angle) {
    return g(trait(el(-3.2, 3, 2.6, 4.2, habitant.ruban) + el(3.2, -3.5, 2.6, 4.2, habitant.ruban), 1), 'transform="rotate(' + n(angle) + ')"');
  };
  G.lanterne = function () {
    return trait(p("M0 0v-11", null, 'stroke-width="1.6"') + c(0, -14, 3.6, LUEUR, 'class="lueur"') + p("M-2.6-17.2h5.2", null, 'stroke-width="1.2"'), 1.1);
  };

  /* ------------------------------------------------------------------ */
  /* Animaux (26 à 34 px), origine au pied                               */
  /* ------------------------------------------------------------------ */
  var oeil = function (x, y) { return c(x, y, 0.9, BROU, 'stroke="none"'); };
  var A = {
    herisson: function () {
      return p("M-12 0C-13-12 6-15 11-4L15-1L11 0Z", "#8A6B4A") + p("M-9-8l-2-4M-4-11l-1-4M1-12l1-4M6-9l3-3M-11-3l-3-2", null, 'stroke-width="1.1"') + oeil(9, -4);
    },
    cigogne: function () {
      return r(-2, -30, 4, 30, BOIS, 1) + p("M-11-30c2 5 20 5 22 0z", BOIS) + p("M-9-32l18 0M-7-34l4 3M3-34l5 3", null, 'stroke-width="1"') +
        p("M-3-34v-8M2-34v-8", null, 'stroke="#B9553F" stroke-width="1.3"') +
        p("M-7-44c0-6 6-8 10-6c3 2 3 6 0 8c-3 2-8 2-10-2z", PAPIER) + p("M-7-46c-3 0-4 2-3 4", BROU) +
        p("M2-49c2-5 2-9 5-10", null) + c(8, -60, 2.4, PAPIER) + p("M10-60l8 1-8 1z", "#B9553F", 'stroke-width="0.8"') + oeil(8.6, -60.5);
    },
    castor: function () {
      return p("M-18 2l10-6M-14-3l12 4M-6 3l14-7M2-4l12 5M8 3l10-6M-10 5h22", null, 'stroke="' + BOIS + '" stroke-width="2.6"') +
        p("M-18 2l10-6M-14-3l12 4M-6 3l14-7M2-4l12 5M8 3l10-6", null, 'stroke-width="0.7"') +
        p("M-6-6c0-6 10-6 11 0c-2 3-9 3-11 0z", "#7A5A3C") + oeil(2, -8) + c(-5, -9.5, 1.5, "#7A5A3C", 'stroke-width="0.8"');
    },
    chouette: function () {
      return p("M-7 0C-9-10-7-17 0-17S9-10 7 0Z", "#A98A64") + p("M-6-16l2 3M6-16l-2 3", null, 'stroke-width="1"') +
        c(-3, -10, 2.8, PAPIER, 'stroke-width="0.9"') + c(3, -10, 2.8, PAPIER, 'stroke-width="0.9"') + oeil(-3, -10) + oeil(3, -10) + p("M0-8l-1 2h2z", "#D9A441", 'stroke-width="0.6"');
    },
    hirondelles: function () {
      var une = "M0 0C-6-3-10-2-13 2C-8 1-5 2-2 4L-5 10L0 6L5 10L2 4C5 2 8 1 13 2C10-2 6-3 0 0Z";
      return p(une, "#33507E", 'stroke-width="0.8"') + g(p(une, "#33507E", 'stroke-width="0.9"'), 'transform="translate(30 10) scale(.8) rotate(-12)"') +
        g(p(une, "#33507E", 'stroke-width="0.9"'), 'transform="translate(-26 14) scale(.7) rotate(14)"');
    },
    renard: function () {
      return p("M8 0C16-2 18-10 12-14C14-8 10-5 6-5", "#C7772E") + p("M-8 0V-10C-8-16-2-18 2-15C7-12 8-6 8 0Z", "#C7772E") +
        p("M-11-13l-1-7 5 4 4-4 1 7c-1 5-8 5-9 0z", "#C7772E") + p("M-9-10c1 3 4 3 5 0", PAPIER, 'stroke-width="0.7"') + oeil(-8.5, -13) + oeil(-4.5, -13) + p("M-6-1v1M2-1v1");
    },
    lucioles: function () {
      var s = "";
      [[-12, -6], [0, -14], [10, -4], [-4, -2], [14, -16]].forEach(function (q) { s += c(q[0], q[1], 2, LUEUR, 'class="lueur" stroke-width="0.7"'); });
      return s;
    },
    tortue: function () {
      return p("M-11-2C-11-11 9-11 9-2Z", "#7E9A62") + p("M-6-8l3 6M0-9v7M5-8l-2 6", null, 'stroke-width="0.9" opacity=".7"') +
        p("M9-4c3-2 7-1 7 2c-2 1-5 1-7 0", "#B4BE72") + p("M-8-2v2M6-2v2M-11-3l-3 1") + oeil(14, -3);
    },
    rouge_gorge: function () {
      return p("M-7-3C-7-9-2-12 3-11C7-10 8-5 5-2C1 0-5 0-7-3Z", "#8A6B4A") + p("M1-10C5-9 6-5 4-3C1-2-1-4 1-10Z", "#C24A22", 'stroke-width="0.8"') +
        p("M6-8l4 1-4 1M-7-3l-5 2M-2 0v2M2 0v2", null, 'stroke-width="1"') + oeil(3, -8);
    },
    blaireau: function () {
      return p("M-16 0C-14-10 10-12 14 0Z", "#AE9A5E") + p("M-6 0C-6-7 6-7 6 0Z", SOMBRE) +
        p("M-4-1C-4-6 4-6 4-1Z", PAPIER, 'stroke-width="0.9"') + p("M-1.5-5v4M1.5-5v4", null, 'stroke-width="1.6"') + c(0, -1, 0.9, BROU, 'stroke="none"');
    },
    ecureuil: function () {
      return p("M5 0C14-2 15-14 8-17C4-18 3-14 6-12C9-9 7-5 3-5", "#B5632E") + p("M-5 0C-6-6-3-11 1-10C5-9 6-4 4 0Z", "#B5632E") +
        c(-3, -13, 3.6, "#B5632E") + p("M-5-16l0-3 2 2M-1-16l1-3", null, 'stroke-width="1"') + oeil(-4, -13.5);
    },
    abeilles: function () {
      var une = el(0, 0, 3, 2, "#E0A526", 'stroke-width="0.7"') + p("M-0.8-2v4M1-2v4", null, 'stroke-width="0.8"') + el(-0.5, -2.8, 1.8, 1.3, PAPIER, 'stroke-width="0.5"');
      return g(une, 'transform="translate(-10 -4)"') + g(une, 'transform="translate(2 -12) rotate(-20)"') + g(une, 'transform="translate(11 -2) rotate(15)"') + g(une, 'transform="translate(-2 2)"');
    },
    heron: function () {
      return p("M-2 0v-12M3 0v-12", null, 'stroke-width="1.1"') + p("M-8-14C-8-22 6-24 8-16C6-11-4-10-8-14Z", "#9AA7AE") +
        p("M6-20C9-26 3-28 5-33", null) + c(6, -35, 2.4, "#9AA7AE") + p("M8-35l8 2-8 0", "#D9A441", 'stroke-width="0.8"') + p("M4-36l-5-2", null, 'stroke-width="1"') + oeil(6.6, -35.4) +
        p("M-9 1c3-2 6 2 9 0s6 2 9 0", null, 'stroke="#5F8F9B" stroke-width="1.1"');
    },
    loutre: function () {
      return p("M-14 1C-12-5-4-5-2 1", "#7A5A3C") + p("M2 1C2-9 12-9 12 1Z", "#7A5A3C") + c(7, -5, 0.9, BROU, 'stroke="none"') + p("M5-2h4", null, 'stroke-width="0.8"') +
        p("M-18 3c3-2 6 2 9 0M-4 3c3-2 6 2 9 0M12 3c2-2 4 1 6 0", null, 'stroke="#5F8F9B" stroke-width="1.1"');
    },
    pic_vert: function () {
      return p("M-3 2C-5-6-3-13 1-14C5-13 5-5 3 2Z", "#6E9B3A") + c(1, -16, 3.4, "#6E9B3A") + p("M-1-19c2-2 4-2 5 0", "#B9382B", 'stroke-width="0.8"') +
        p("M4-16l6-1-6 2", BROU, 'stroke-width="0.7"') + oeil(2, -16.5) + p("M-2 2l-2 5", null, 'stroke-width="1.6"');
    },
    grenouilles: function () {
      var une = p("M-6 0C-6-6 6-6 6 0Z", "#6E9B3A") + c(-3, -5, 1.8, "#6E9B3A", 'stroke-width="0.8"') + c(3, -5, 1.8, "#6E9B3A", 'stroke-width="0.8"') + p("M-7 0l-3 1M7 0l3 1", null, 'stroke-width="1"');
      return une + g(une, 'transform="translate(15 4) scale(.8)"');
    },
    chevreuil: function () {
      return p("M-9 0v-10M-5 0v-10M5 0v-10M9 0v-10", null, 'stroke-width="1.3"') + p("M-11-11C-11-18 9-18 10-11C8-8-9-8-11-11Z", "#A9793F") +
        p("M8-14C10-20 10-22 12-25", null) + p("M9-25c0-4 6-5 8-2c0 3-4 5-8 2z", "#A9793F") + p("M12-28l-2-6M14-28l2-6", null, 'stroke-width="1"') + oeil(14, -26) + p("M-11-13l-3-2", null, 'stroke-width="1.6"');
    },
    mesange: function () {
      return p("M-6-2C-6-8-1-10 3-9C7-8 7-3 4-1C1 1-4 1-6-2Z", "#D9B441") + p("M-1-9C3-11 6-9 6-6C3-6 0-7-1-9Z", "#5E8FB0", 'stroke-width="0.8"') +
        p("M6-7l3 1-3 1M-6-2l-5-2M-1 1v2M2 1v2", null, 'stroke-width="1"') + oeil(3.4, -7.6);
    },
    lievre: function () {
      return p("M-9 0C-11-8-4-13 3-11C9-9 10-3 8 0Z", "#B89B74") + c(6, -13, 4, "#B89B74") + p("M4-16C2-24 4-28 6-28C8-26 7-20 7-17M8-16C9-23 12-26 13-24C13-20 11-17 9-15", "#B89B74") +
        oeil(7.4, -13.4) + c(-10, -3, 2.2, PAPIER, 'stroke-width="0.8"');
    },
    martin_pecheur: function () {
      return p("M-6-1C-7-7-2-10 3-9C6-8 7-4 5-2C2 0-4 1-6-1Z", "#2F8FA6") + p("M-2-2C0-5 4-5 5-2C3 0 0 0-2-2Z", "#DD8233", 'stroke-width="0.8"') +
        p("M5-8l9 1-9 1", BROU, 'stroke-width="0.7"') + oeil(3, -7.4) + p("M-6-2l-4 3M0 0v2", null, 'stroke-width="1"');
    }
  };
  G.animal = function (id) { return trait(A[id] ? A[id]() : "", 1.2); };
  G.animauxConnus = Object.keys(A);

  racine.FQDessins = G;
  if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : globalThis);
