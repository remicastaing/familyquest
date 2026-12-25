/* FQ — Le Monde commun. La carte de la Vallée : un seul SVG, en couches,
   entièrement tiré de l'état (§ 6.4). Rien n'est mémorisé ici : la même
   fonction redessine tout à chaque événement. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees, M = racine.FQMoteur, G = racine.FQDessins, X = racine.FQTextes;
  var T = D.terrain;
  var C = {};

  var BROU = "#3A332B", TERRE = "#D9C39A", BOIS = "#8A5A2B", AUBIER = "#D2A56B", LUM = "#C9C5BA",
      PAPIER = "#FBF7EE", LUEUR = "#F2B24A", BRAISE = "#C24A22", BRUME = "#E6EAE7", NUIT = "#22304A";
  var p = G.p, c = G.c, r = G.r, el = G.el, g = G.g, trait = G.trait;

  function n(x) { return Math.round(x * 10) / 10; }
  function ech(s) {
    return String(s === null || s === undefined ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hasard(graine) {
    var s = graine >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function en(x, y, contenu, plus) { return '<g transform="translate(' + n(x) + " " + n(y) + ")" + (plus ? " " + plus : "") + '">' + contenu + "</g>"; }

  /* ------------------------------------------------------------------ */
  /* Sentiers                                                            */
  /* ------------------------------------------------------------------ */
  var S = {
    maison: [[400, 600], [390, 520], [370, 430], [352, 365]],
    verger: [[338, 335], [300, 290], [270, 240], [235, 215]],
    riviere: { sans: [[368, 345], [440, 340], [520, 350], [560, 362]],
               G1: [[360, 330], [380, 260], [400, 200], [428, 157]],
               G2: [[368, 345], [440, 340], [520, 350], [578, 365]],
               G3: [[365, 360], [480, 430], [660, 500], [800, 517]] },
    enface: { G1: [[428, 157], [560, 150], [720, 240], [820, 330]],
              G2: [[578, 365], [660, 350], [750, 335], [820, 330]],
              G3: [[800, 517], [830, 450], [830, 390], [820, 330]] },
    colline: [[820, 330], [880, 280], [950, 230], [1010, 180]]
  };
  function d4(b) { return "M" + b[0] + "C" + b[1] + " " + b[2] + " " + b[3]; }
  function points(b, inverse) {
    var pts = [];
    for (var i = 0; i <= 40; i++) pts.push(T.bezier(b, i / 40));
    return inverse ? pts.reverse() : pts;
  }
  function longueur(pts) {
    var l = 0;
    for (var i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return l;
  }
  /* Point à la distance d le long d'une ligne brisée : [x, y, angle en degrés]. */
  function pointA(pts, d) {
    for (var i = 1; i < pts.length; i++) {
      var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d <= l || i === pts.length - 1) {
        var k = Math.min(1, d / (l || 1)), a = pts[i - 1], b = pts[i];
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI];
      }
      d -= l;
    }
    return [pts[0][0], pts[0][1], 0];
  }
  function gueDuPont(v) {
    var gue = null;
    v.ouvrages.forEach(function (o) { if (o.ouvrage === "pont" && o.place && T.emplacements[o.place] && T.emplacements[o.place].genre === "gue") gue = o.place; });
    return gue;
  }
  function sentiers(v) {
    var gue = gueDuPont(v), liste = [];
    liste.push({ id: "maison", b: S.maison, depuisFeu: true });
    liste.push({ id: "riviere", b: gue ? S.riviere[gue] : S.riviere.sans });
    liste.push({ id: "verger", b: S.verger });
    if (v.rive && gue) liste.push({ id: "enface", b: S.enface[gue] });
    if (v.colline && v.rive && gue) liste.push({ id: "colline", b: S.colline });
    liste.forEach(function (s) { s.pts = points(s.b, s.depuisFeu); s.l = longueur(s.pts); });
    return liste;
  }

  /* ------------------------------------------------------------------ */
  /* Vue : ce qui est sur la carte à une date donnée                     */
  /* ------------------------------------------------------------------ */
  function valeurSignee(o, choix) {
    for (var i = 0; i < o.signatures.length; i++) if (o.signatures[i].choix === choix) return o.signatures[i].valeur;
    return null;
  }
  function vue(e, jusqua) {
    var avant = function (d) { return !jusqua || !d || d <= jusqua; };
    var v = {};
    v.ouvrages = e.ouvrages.filter(function (o) { return avant(o.inaugureLe); }).map(function (o) {
      return { o: o, id: o.id, ouvrage: o.ouvrage, place: valeurSignee(o, "emplacement"), nom: valeurSignee(o, "nom"),
               choix: { forme: valeurSignee(o, "forme"), couleur: valeurSignee(o, "couleur"), detail: valeurSignee(o, "detail"),
                        plantation: valeurSignee(o, "plantation"), enseigne: valeurSignee(o, "enseigne") } };
    });
    v.rive = e.zones.rive.ouverte && avant(e.zones.rive.nommeeLe || null) && v.ouvrages.some(function (o) { return o.ouvrage === "pont"; }) || (e.zones.rive.ouverte && !jusqua);
    v.colline = e.zones.colline.ouverte && (!jusqua || (e.zones.colline.nommeeLe && e.zones.colline.nommeeLe <= jusqua));
    v.arbres = e.arbres.filter(function (a) { return avant(a.planteLe); });
    v.cairns = e.cairns.filter(function (k) { return avant(k.date); });
    v.fleurs = e.fleurs.filter(function (f) { return avant(f.date); });
    v.empreintes = e.empreintes.filter(function (f) { return avant(f.date); });
    v.animaux = e.animaux.filter(function (a) { return avant(a.installeLe); });
    return v;
  }
  C.positionOuvrage = function (o) {
    /* autour du Feu : l'ouvrage se tient juste derrière, le Feu reste visible */
    if (o.place === "FEU") return { x: 350, y: 322, k: 1, pose: true, feu: true };
    if (o.place && T.emplacements[o.place]) return { x: T.emplacements[o.place].x, y: T.emplacements[o.place].y, k: 1, pose: true };
    return { x: T.attente[0], y: T.attente[1], k: 0.7, pose: false };
  };

  /* Position de la fleur de rang i (spirale), repoussée loin des ouvrages. */
  function placeFleur(i, v) {
    var a = i * 137.5 * Math.PI / 180, ray = 9 * Math.sqrt(i);
    var x = T.prairie.cx + 2 * ray * Math.cos(a), y = T.prairie.cy + ray * Math.sin(a);
    v.ouvrages.forEach(function (o) {
      var q = C.positionOuvrage(o), dx = x - q.x, dy = y - (q.y - 14), d = Math.hypot(dx, dy);
      if (d < 34) {
        var ux = d ? dx / d : 0, uy = d ? dy / d : 1;
        x += ux * 34; y += uy * 34;
      }
    });
    return [x, y];
  }
  C.placeFleur = placeFleur;

  /* ------------------------------------------------------------------ */
  /* Attributs d'un élément touchable et parlant                         */
  /* ------------------------------------------------------------------ */
  function touche(o, action, dit, plus) {
    if (o.affiche) return ' aria-hidden="true"';
    return ' class="touche"' + (action ? ' data-action="' + action + '" tabindex="0" role="button"' : ' tabindex="0" role="img"') +
      ' data-dit="' + ech(dit) + '" aria-label="' + ech(dit) + '"' + (plus || "");
  }
  function etiquette(x, y, texte, classe, plus) {
    return '<text x="' + n(x) + '" y="' + n(y) + '" text-anchor="middle" class="' + classe + '"' + (plus || "") + ">" + ech(texte) + "</text>";
  }
  function chiffre(x, y, nombre, picto) {
    var t = String(nombre), w = 20 + t.length * 10.5;
    return en(x, y, '<rect x="' + n(-w / 2) + '" y="-12" width="' + n(w) + '" height="23" rx="11.5" fill="' + PAPIER + '" stroke="' + BROU + '" stroke-width="1.2"/>' +
      (picto || "") + '<text x="' + (picto ? 6 : 0) + '" y="5.5" text-anchor="middle" class="c-chiffre">' + t + "</text>");
  }
  function ruban(x, y, texte, vide) {
    var w = Math.max(44, texte.length * 6.6 + 18);
    return en(x, y, p("M" + n(-w / 2 - 5) + " -9l5 9l-5 9h" + n(w + 10) + "l-5 -9l5 -9z", PAPIER, 'stroke="' + BROU + '" stroke-width="1.1" stroke-linejoin="round"') +
      '<text x="0" y="5" text-anchor="middle" class="c-nom' + (vide ? " c-sans-nom" : "") + '">' + ech(texte) + "</text>");
  }

  /* ------------------------------------------------------------------ */
  /* Terrain                                                             */
  /* ------------------------------------------------------------------ */
  var dRiviere = "M300,40 C360,140 500,180 540,255 C580,335 560,400 660,460 C740,510 860,515 940,600";
  function regionEnFace() {
    var d = "M" + n(T.xRiviere(58)) + " 58";
    T.pointsRiviere.forEach(function (q) { if (q[1] >= 58) d += "L" + n(q[0]) + " " + n(q[1]); });
    return d + "L1260 600L1260 58Z";
  }
  var dColline = "M872 266C880 150 962 82 1036 80C1112 82 1184 146 1192 266C1100 282 960 282 872 266Z";

  var DECOR = [
    [-34, 300, "sapin"], [-22, 352, "rond"], [-40, 420, "large"], [-30, 520, "sapin"], [-18, 590, "rond"], [16, 250, "rond"], [-36, 190, "sapin"],
    [-12, 150, "large"], [22, 108, "rond"], [-38, 110, "rond"], [330, 108, "sapin"], [452, 96, "rond"], [486, 122, "sapin"], [20, 598, "large"],
    [470, 560, "rond"], [520, 590, "sapin"], [585, 568, "rond"], [352, 232, "rond"], [470, 505, "large"]
  ];
  var DECOR_ENFACE = [
    [600, 96, "sapin"], [690, 84, "rond"], [760, 110, "sapin"], [820, 96, "rond"], [640, 200, "rond"], [700, 330, "large"], [760, 420, "rond"],
    [860, 300, "sapin"], [960, 330, "rond"], [1010, 390, "large"], [1100, 400, "sapin"], [1150, 520, "rond"], [1012, 590, "sapin"], [1070, 570, "rond"],
    [1215, 330, "sapin"], [1228, 440, "rond"], [1210, 560, "large"], [1236, 250, "rond"], [880, 560, "rond"]
  ];
  function herbe(saison) {
    var h = hasard(7), s = "", i, x, y;
    for (i = 0; i < 150; i++) {
      x = -50 + h() * 1300; y = 84 + h() * 506;
      if (T.distanceRiviere(x, y) < 34) continue;
      if (Math.hypot(x - 350, y - 345) < 56) continue;
      s += "M" + n(x) + " " + n(y) + "l-2 -5m4 5l0 -6m2 6l2 -4";
    }
    var t = p(s, null, 'stroke="var(--sol-ombre)" stroke-width="1.3" stroke-linecap="round"');
    var taches = "";
    for (i = 0; i < 16; i++) {
      x = -40 + h() * 1280; y = 110 + h() * 470;
      if (T.distanceRiviere(x, y) < 60) continue;
      taches += el(x, y, 34 + h() * 40, 9 + h() * 10, "var(--sol-ombre)", 'opacity=".28" stroke="none"');
    }
    return taches + t;
  }
  function marquesSaison(saison, o) {
    var s = "", h = hasard(23), i, x, y;
    if (saison === "hiver") {
      [[120, 330], [470, 420], [200, 590], [700, 200], [1000, 520], [560, 110]].forEach(function (q) {
        s += p("M" + (q[0] - 40) + " " + q[1] + "c8-12 26-14 38-8c10-8 30-6 38 6c-18 8-58 10-76 2z", "#F6F8F6", 'stroke="' + BROU + '" stroke-width="0.9" stroke-opacity=".35"');
      });
    }
    if (saison === "ete") {
      var ble = "";
      for (i = 0; i < 6; i++) for (var j = 0; j < 4; j++) ble += "M" + (36 + i * 9) + " " + (398 - j * 9) + "v-8m-2 2l2-3l2 3";
      s += r(28, 356, 60, 46, "#E2C766", 3, 'stroke="' + BROU + '" stroke-width="1.1"') + p(ble, null, 'stroke="#A8862E" stroke-width="1.2" stroke-linecap="round"');
    }
    if (saison === "automne") {
      for (i = 0; i < 26; i++) {
        x = 40 + h() * 1100; y = 110 + h() * 470;
        if (T.distanceRiviere(x, y) < 30) continue;
        s += '<g transform="translate(' + n(x) + " " + n(y) + ") rotate(" + Math.round(h() * 180) + ')">' +
          p("M0 0c3-4 7-4 9 0c-2 4-6 4-9 0z", ["#C7772E", "#B8502E", "#D9A441"][i % 3], 'stroke="' + BROU + '" stroke-width="0.7"') + "</g>";
      }
    }
    return s;
  }
  function terrain(v, saison, o) {
    var s = "";
    /* ciel et lointains */
    s += r(-60, -6, 1320, 100, "var(--ciel)", 0, 'stroke="none"');
    s += p("M-60 66C20 34 110 60 200 46C290 30 360 56 450 40C540 22 620 52 720 38C820 22 900 50 990 36C1080 22 1170 48 1260 34L1260 96L-60 96Z", "var(--sol-ombre)", 'opacity=".42" stroke="none"');
    s += p("M-60 74C40 52 120 70 230 58C330 46 420 70 520 60C640 48 720 70 830 58C940 46 1050 70 1260 54L1260 100L-60 100Z", "var(--sol-ombre)", 'opacity=".6" stroke="none"');
    /* sol */
    s += p("M-60 78C100 66 260 74 420 68C600 62 800 74 960 68C1080 64 1180 70 1260 66L1260 610L-60 610Z", "var(--sol)", 'stroke="' + BROU + '" stroke-width="1.2" stroke-opacity=".5"');
    s += herbe(saison);
    /* la Prairie */
    var pr = T.prairie, kx = o.e.deblocages.preFleuri && !o.sansDeblocage ? 190 : pr.rx, ky = o.e.deblocages.preFleuri && !o.sansDeblocage ? 95 : pr.ry;
    s += el(pr.cx, pr.cy, kx, ky, "var(--sol-clair)", 'opacity=".55" stroke="none"');
    var h = hasard(41), piq = "", i, a, q;
    for (i = 0; i < 90; i++) {
      a = h() * 6.283; q = Math.sqrt(h());
      piq += "M" + n(pr.cx + Math.cos(a) * q * kx * 0.96) + " " + n(pr.cy + Math.sin(a) * q * ky * 0.94) + "l0 -4";
    }
    s += p(piq, null, 'stroke="var(--feuillage)" stroke-width="1.4" stroke-linecap="round" opacity=".55"');
    s += el(pr.cx, pr.cy, kx, ky, "none", 'stroke="' + BROU + '" stroke-width="1" stroke-dasharray="1 9" stroke-linecap="round" opacity=".55"');
    /* le Verger : herbe claire, clôture basse */
    s += p("M44 98C110 92 200 92 266 100L270 282C200 290 110 290 42 282Z", "var(--sol-clair)", 'opacity=".5" stroke="none"');
    var cl = "";
    for (i = 0; i <= 9; i++) cl += "M" + (44 + i * 25) + " " + (279 + (i === 0 || i === 9 ? 3 : 7 - Math.abs(i - 4.5) * 0.4)) + "v-11";
    for (i = 0; i <= 7; i++) cl += "M43 " + (104 + i * 25) + "v-9M269 " + (104 + i * 25) + "v-9";
    s += trait(p("M43 99v176M269 101v60M269 232v44M44 279C110 287 200 287 268 279M44 273C110 281 200 281 268 273", null, 'stroke-width="1"') + p(cl, null, 'stroke-width="2.4" stroke="' + BOIS + '"'), 1);
    return s;
  }
  function riviere(saison) {
    var s = "";
    s += p(dRiviere, null, 'stroke="' + BROU + '" stroke-width="47" stroke-linecap="butt" opacity=".85"');
    s += p(dRiviere, null, 'stroke="var(--eau)" stroke-width="44"');
    if (saison === "hiver") {
      s += p(dRiviere, null, 'stroke="#F4F7F6" stroke-width="43" stroke-dasharray="26 34 12 40" opacity=".8"');
      s += p(dRiviere, null, 'stroke="var(--eau)" stroke-width="33"');
    }
    s += p("M318 96C366 164 488 196 526 262M552 300C574 356 566 398 648 452M694 486C760 518 846 524 908 578", null, 'stroke="#5F8F9B" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="18 22" opacity=".75"');
    s += p("M338 132C392 174 470 196 512 240M566 380C572 410 612 438 668 472", null, 'stroke="#FBF7EE" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="10 26" opacity=".7"');
    return s;
  }
  function zones(v, saison) {
    var s = "";
    DECOR_ENFACE.forEach(function (q) { s += en(q[0], q[1], G.arbreDecor(q[2], saison)); });
    /* la colline */
    if (v.colline) {
      s += p(dColline, "var(--sol)", 'stroke="' + BROU + '" stroke-width="1.4"');
      s += p("M1036 80C1112 82 1184 146 1192 266C1160 272 1120 276 1080 278C1130 220 1120 130 1036 80Z", "var(--sol-ombre)", 'stroke="none" opacity=".7"');
      s += p("M912 236C930 170 980 122 1036 118C1094 122 1140 170 1156 236M956 214C972 176 1002 152 1036 150C1072 152 1100 176 1114 214", null,
        'stroke="' + BROU + '" stroke-width="0.9" stroke-dasharray="5 7" opacity=".45"');
    } else {
      s += p(dColline, "#D4D3CA", 'opacity=".55" stroke="none"') + p(dColline, null, 'stroke="#6E6A61" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"');
    }
    if (!v.rive) {
      var d = regionEnFace();
      s += p(d, "#F3ECDD", 'opacity=".62" stroke="none"');
      s += p(d, "url(#" + v.pre + "hach)", 'stroke="none"');
      s += '<path d="' + dRiviere + '" fill="none" stroke="' + BROU + '" stroke-width="1.6" stroke-dasharray="2 8" stroke-linecap="round" transform="translate(34 -8)" opacity=".8"/>';
    }
    return s;
  }
  function traceSentiers(liste) {
    var s = "";
    liste.forEach(function (x) { s += p(d4(x.b), null, 'stroke="' + BROU + '" stroke-width="14.5" stroke-linecap="round" opacity=".6"'); });
    liste.forEach(function (x) {
      s += p(d4(x.b), null, 'stroke="' + TERRE + '" stroke-width="12" stroke-linecap="round"') +
        p(d4(x.b), null, 'stroke="#B9A377" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 13" opacity=".9"');
    });
    return s;
  }

  /* ------------------------------------------------------------------ */
  /* Le Feu, les tas, le Chantier                                        */
  /* ------------------------------------------------------------------ */
  function niveauFeu(b) { return b <= 0 ? 0 : (b <= 6 ? 1 : (b <= 13 ? 2 : 3)); }
  C.niveauFeu = niveauFeu;
  function flammes(niveau) {
    if (!niveau) return p("M-4-6c1-4-2-6 0-10M4-5c-1-3 2-5 1-8", null, 'stroke="#8C877C" stroke-width="1.2" stroke-linecap="round" opacity=".7"');
    var k = [0, 0.9, 1.2, 1.5][niveau];
    return '<g class="flammes" transform="scale(' + k + ')">' +
      p("M0-4C-13-8-13-22-5-29C-5-23-1-22 0-34C7-27 14-18 9-8C7-5 3-4 0-4Z", BRAISE, 'stroke="' + BROU + '" stroke-width="1.4" stroke-linejoin="round"') +
      p("M0-5C-6-8-6-15-2-19C-1-15 2-15 2-21C6-16 7-11 4-7C3-6 1-5 0-5Z", LUEUR, 'class="lueur" stroke="none"') + "</g>";
  }
  function feu(e, o) {
    var b = e.matieres.braises, niv = niveauFeu(b);
    var s = el(0, 0, 46, 30, TERRE, 'stroke="' + BROU + '" stroke-width="1.3"');
    var pierres = "";
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      pierres += el(Math.cos(a) * 19, Math.sin(a) * 11 + 1, 3.6, 2.6, i % 2 ? LUM : "#B4B0A5");
    }
    s += trait(pierres, 1);
    s += trait(r(-13, -3, 26, 5.5, BOIS, 2.5, 'transform="rotate(18)"') + r(-13, -3, 26, 5.5, BOIS, 2.5, 'transform="rotate(-20)"') + r(-2.8, -8, 5.6, 14, AUBIER, 2.5), 1.3);
    s += flammes(niv);
    return s;
  }
  function niveauBois(nb) { return nb <= 0 ? 0 : (nb < 25 ? 1 : (nb < 75 ? 2 : (nb < 150 ? 3 : 4))); }
  function niveauPierres(nb) { return nb <= 0 ? 0 : (nb < 5 ? 1 : (nb < 13 ? 2 : 3)); }
  C.niveauBois = niveauBois; C.niveauPierres = niveauPierres;
  function buche(x, y) { return c(x, y, 5.6, AUBIER) + c(x, y, 2.6, "none", 'stroke-width="0.8" opacity=".6"'); }
  function tasBois(niveau) {
    var s = p("M-24 0h48", null, 'stroke-width="2.6" stroke="' + BOIS + '"') + p("M-22 0v-" + (niveau ? 8 + niveau * 9 : 8) + "M22 0v-" + (niveau ? 8 + niveau * 9 : 8), null, 'stroke-width="2" stroke="' + BOIS + '"');
    var rangs = [[], [3], [3, 2], [3, 3, 2], [3, 3, 3, 2]][niveau];
    rangs.forEach(function (nb, j) {
      for (var i = 0; i < nb; i++) s += buche(-11 * (nb - 1) / 2 + i * 11 + (j % 2 ? 0.5 : 0), -6.5 - j * 10);
    });
    if (niveau === 4) s += p("M-28-" + 44 + "L0-56L28-44", "none", 'stroke-width="2.2" stroke="' + BOIS + '"');
    return trait(s, 1.3);
  }
  function tasPierres(niveau) {
    var s = "";
    var galets = [[], [[-6, -3, 8, 4.5], [7, -3, 7, 4]], [[-12, -3, 8, 4.5], [3, -3, 9, 5], [16, -2.5, 6, 3.6], [-4, -10, 8, 4.4], [9, -10, 6.5, 4]],
      [[-16, -3, 8, 4.5], [0, -3, 9, 5], [15, -3, 7.5, 4.4], [-9, -10.5, 8, 4.4], [7, -10.5, 8.5, 4.6], [-1, -18, 7.5, 4.2], [20, -9, 5, 3.2], [1, -25, 5, 3.2]]][niveau];
    galets.forEach(function (q, i) { s += el(q[0], q[1], q[2], q[3], i % 2 ? "#B4B0A5" : LUM); });
    if (!niveau) s += el(0, -1, 13, 4, "none", 'stroke-dasharray="2 4" opacity=".6"');
    return trait(s, 1.3);
  }
  function piquets() {
    return trait(p("M-30 8L26 12L34-12L-22-16Z", null, 'stroke-width="1" stroke-dasharray="5 3" stroke="#8C6A3F"') +
      p("M-30 8v-13M26 12v-13M34-12v-12M-22-16v-12", null, 'stroke-width="2.6" stroke="' + BOIS + '"'), 1.2);
  }
  /* Échafaudage autour de la silhouette en pointillé, qui se remplit par paliers. */
  C.echafaudage = function (idOuvrage, part, pret, pre) {
    var o = D.ouvragesParId[idOuvrage], b = G.boite[o.taille], d = G.ouvrage(idOuvrage, {});
    var k = Math.min(1, 100 / b[0], 92 / b[1]), w = b[0] * k / 2 + 10, h = b[1] * k + 8;
    var palier = part >= 1 ? 1 : (part >= 0.75 ? 0.75 : (part >= 0.5 ? 0.5 : (part >= 0.25 ? 0.25 : 0)));
    var s = "", hc = (h - 8) * palier, idc = pre + "clip-" + idOuvrage;
    var forme = d.ponton ? d.svg + g(trait(d.ponton(40)), 'transform="translate(6 -4)"') : d.svg;
    s += '<g transform="scale(' + n(k) + ')" fill-opacity="0" stroke-dasharray="3 4" opacity=".75">' + forme + "</g>";
    if (palier > 0) {
      s += '<clipPath id="' + idc + '"><rect x="' + n(-w - 20) + '" y="' + n(-hc) + '" width="' + n(2 * w + 40) + '" height="' + n(hc + 14) + '"/></clipPath>' +
        '<g clip-path="url(#' + idc + ')"><g transform="scale(' + n(k) + ')">' + forme + "</g></g>";
    }
    var perches = "M" + n(-w) + " 4V" + n(-h - 8) + "M" + n(w) + " 4V" + n(-h - 8) + "M" + n(-w + 9) + " 9V" + n(-h - 2) + "M" + n(w - 9) + " 9V" + n(-h - 2);
    var planches = r(-w - 4, -h * 0.45, 2 * w + 8, 4.5, AUBIER, 1) + r(-w - 4, -h * 0.82, 2 * w + 8, 4.5, AUBIER, 1);
    var echelle = "M" + n(w + 8) + " 8L" + n(w + 2) + " " + n(-h * 0.45) + "M" + n(w + 15) + " 8L" + n(w + 9) + " " + n(-h * 0.45);
    for (var i = 1; i <= 4; i++) echelle += "M" + n(w + 8 - i * 1.1) + " " + n(8 - i * h * 0.1) + "h7";
    s += trait(p(perches, null, 'stroke-width="2.4" stroke="' + BOIS + '"') + planches + p(echelle, null, 'stroke-width="1.5" stroke="' + BOIS + '"'), 1.2);
    if (pret) s += trait(p("M" + n(-w) + " " + n(-h - 8) + "v-16", null, 'stroke-width="1.4"') + p("M" + n(-w) + " " + n(-h - 24) + "l17 5l-17 6z", PAPIER), 1.3);
    return { svg: s, haut: h + 26, demi: w + 16 };
  };

  /* ------------------------------------------------------------------ */
  /* Dessin complet                                                      */
  /* ------------------------------------------------------------------ */
  var NOMS_ESSENCES = {};
  D.essences.forEach(function (x) { NOMS_ESSENCES[x.id] = x.nom; });

  C.ditOuvrage = function (e, bati) {
    var o = D.ouvragesParId[bati.ouvrage], nom = X.nomOuvrage(bati), morceaux = [];
    bati.signatures.forEach(function (s) {
      if (s.choix === "nom") return;
      morceaux.push(D.choix[s.choix].nom + ", c'est " + X.prenom(e, s.habitant) + (s.valeur === null ? " (à signer)" : ""));
    });
    bati.signatures.forEach(function (s) { if (s.choix === "nom") morceaux.push("le nom, c'est " + X.prenom(e, s.habitant) + (s.valeur === null ? " (à signer)" : "")); });
    return (nom || X.maj(o.le) + ", sans nom") + ". " + X.maj(morceaux.join(" ; ")) + ".";
  };
  C.ditCairn = function (e, k) {
    var s = "Première fois tout seul : " + (k.libelle || X.savoir(k.savoir)).toLowerCase() + " — " + X.prenom(e, k.habitant) + ", " + X.dateCourte(k.date) + ".";
    if (k.montrePar && k.montrePar.length) s += " Montré par " + X.prenoms(e, k.montrePar) + ".";
    return s;
  };
  C.ditArbre = function (e, a) {
    return X.maj(NOMS_ESSENCES[a.essence] || a.essence) + " de " + X.prenom(e, a.habitant) + " : " + X.habitude(a).toLowerCase() + ". Planté le " + X.dateCourte(a.planteLe) + ".";
  };

  C.dessiner = function (e, o) {
    o = o || {};
    o.e = e;
    var pre = o.id || "c", ui = M.interface(e), saison = o.saison || M.saison(o.jusqua || e.date);
    var v = vue(e, o.jusqua || null);
    v.pre = pre;
    var liste = sentiers(v), rang = {};
    e.habitants.forEach(function (h, i) { rang[h.id] = i; });
    var H = function (id) { return M.habitant(e, id) || { prenom: "quelqu'un", ruban: D.RUBAN_INVITE, marque: "rond_ouvert" }; };
    var etc = M.etatChantier(e), brume = !o.affiche && !o.jusqua && !o.sansVoile && M.enBrume(e), pause = !o.affiche && !o.jusqua && e.presence.pause;
    var objets = [], labels = "", dessus = "";
    function poser(y, svg) { objets.push({ y: y, svg: svg }); }

    /* — fond — */
    var fond = terrain(v, saison, o);
    DECOR.forEach(function (q) { poser(q[1], en(q[0], q[1], G.arbreDecor(q[2], saison))); });
    var enface = zones(v, saison);
    var eau = '<g clip-path="url(#' + pre + 'sol)">' + riviere(saison) + "</g>";
    var chemins = traceSentiers(liste);
    if (v.colline) chemins += "";
    var saisonnier = marquesSaison(saison, o);

    /* — noms des zones — */
    if (v.rive && e.zones.rive.nom) labels += etiquette(960, 505, e.zones.rive.nom, "c-zone", ' transform="rotate(-5 960 505)"');
    if (v.colline && e.zones.colline.nom) labels += etiquette(1090, 312, e.zones.colline.nom, "c-zone", ' transform="rotate(-4 1090 312)"');

    /* — Verger — */
    v.arbres.forEach(function (a) {
      var i = a.place % 5, j = Math.floor(a.place / 5), x = 70 + 42 * i, y = 130 + 44 * j;
      poser(y, "<g" + touche(o, "bulle", C.ditArbre(e, a)) + ' transform="translate(' + x + " " + y + ')">' +
        '<rect x="-18" y="-58" width="36" height="60" fill="transparent" stroke="none"/>' + G.arbre(a, H(a.habitant), saison) + "</g>");
    });
    if (e.deblocages.vergerBanc && !o.jusqua || (o.jusqua && v.arbres.length >= 5)) {
      poser(300, en(150, 300, trait(r(-15, -9, 30, 4.5, AUBIER, 1.5) + p("M-12-5v6M12-5v6M-15-15h30M-13-15v6M13-15v6", null, 'stroke="' + BOIS + '" stroke-width="2"'), 1.2)));
      [[94, 272], [168, 274], [226, 270]].forEach(function (q, i) {
        poser(q[1], en(q[0], q[1], trait(p("M-5 0c0-5 4-7 7-5l3-1l-2 3c1 3-1 5-4 5z", ["#8E6B4A", "#B5654A", "#6F7F8E"][i]) + c(2.4, -4, 0.7, BROU, 'stroke="none"'), 1)));
      });
    }

    /* — pré fleuri — */
    if (e.deblocages.preFleuri && (!o.jusqua || v.fleurs.length >= 20)) {
      var hf = hasard(97), semis = "";
      for (var z = 0; z < 46; z++) {
        var az = hf() * 6.283, qz = 0.55 + 0.45 * Math.sqrt(hf());
        semis += c(T.prairie.cx + Math.cos(az) * qz * 186, T.prairie.cy + Math.sin(az) * qz * 91, 1.7, "#FFFFFF", 'stroke="' + BROU + '" stroke-width="0.5"');
      }
      fond += semis;
      [[70, 452], [296, 448], [214, 556]].forEach(function (q) {
        dessus += en(q[0], q[1], trait(p("M0 0c-6-7-10-2-6 3c-3 4 2 6 6 0c4 6 9 4 6 0c4-5 0-10-6-3z", "#F4E7B8") + p("M0-3v6", null), 0.9));
      });
    }

    /* — fleurs — */
    var fleursSvg = "";
    v.fleurs.forEach(function (f, i) {
      var q = placeFleur(i, v), de = H(f.de), a = H(f.a);
      var dit = "De " + de.prenom + " à " + a.prenom + ", " + X.dateCourte(f.date) + ".";
      fleursSvg += "<g" + touche(o, "bulle", dit, ' data-voix="' + ech(f.voix || "") + '" data-de="' + f.de + '" data-a="' + f.a + '"') +
        ' transform="translate(' + n(q[0]) + " " + n(q[1]) + ')">' + '<circle r="9" fill="transparent" stroke="none"/>' + G.fleur(de, a, rang[f.de] || 0) +
        (f.ecoutee ? "" : c(6, -7, 2.2, PAPIER, 'stroke="' + BROU + '" stroke-width="0.8"')) + "</g>";
    });

    /* — empreintes : les trente dernières, le long des sentiers — */
    var parcours = [];
    liste.forEach(function (x) { if (x.id === "maison" || x.id === "riviere" || x.id === "enface") parcours.push(x); });
    var ordre = { maison: 0, riviere: 1, enface: 2 };
    parcours.sort(function (a, b) { return ordre[a.id] - ordre[b.id]; });
    var total = 0;
    parcours.forEach(function (x) { total += x.l; });
    var pas = "";
    v.empreintes.forEach(function (f, i) {
      if (i < v.empreintes.length - 30) return;
      var dist = 60 + 24 * i, tours = Math.floor(dist / total), reste = dist % total, k, q = null;
      for (k = 0; k < parcours.length; k++) {
        if (reste <= parcours[k].l) { q = pointA(parcours[k].pts, reste); break; }
        reste -= parcours[k].l;
      }
      if (!q) return;
      var perp = (q[2] + 90) * Math.PI / 180, dec = 8 * (tours % 3) * (tours % 2 ? -1 : 1);
      var x = q[0] + Math.cos(perp) * dec, y = q[1] + Math.sin(perp) * dec, h = H(f.habitants[0]);
      var dit = "J'ai vu que… — " + X.prenoms(e, f.habitants) + ", " + X.dateCourte(f.date) + ".";
      pas += "<g" + touche(o, "bulle", dit, ' data-voix="' + ech(f.voix || "") + '" data-de="' + f.habitants[0] + '"') + ' transform="translate(' + n(x) + " " + n(y) + ')">' +
        '<circle r="10" fill="transparent" stroke="none"/>' + G.empreinte(h, q[2] + 90) +
        en(Math.cos(perp) * 10.5, Math.sin(perp) * 10.5, G.pastille(h, 4.6)) + "</g>";
    });

    /* — lanternes : tous les 36 px le long des sentiers visibles — */
    var lanternes = "", lueurs = "", nbL = Math.min(D.LANTERNES_DESSINEES, o.jusqua ? 0 : e.matieres.lanternes), places = [];
    ["maison", "riviere", "verger", "enface", "colline"].forEach(function (id) {
      liste.forEach(function (x) {
        if (x.id !== id) return;
        for (var d = 30, k = 0; d < x.l - 8; d += 36, k++) {
          var q = pointA(x.pts, d), perp = (q[2] + 90) * Math.PI / 180, cote = k % 2 ? 11 : -11;
          places.push([q[0] + Math.cos(perp) * cote, q[1] + Math.sin(perp) * cote]);
        }
      });
    });
    places.slice(0, nbL).forEach(function (q) {
      if (Math.hypot(q[0] - 350, q[1] - 345) < 40) return;
      poser(q[1], en(q[0], q[1], G.lanterne()));
      lueurs += c(q[0], q[1] - 14, 9, LUEUR, 'opacity=".35" stroke="none"') + c(q[0], q[1] - 14, 3.4, "#FFE9B0", 'stroke="none"');
    });

    /* — Feu, tas — */
    var feuSvg = "<g" + touche(o, ui.braise ? "feu" : "", "Le Feu a " + X.enLettres(e.matieres.braises, "braise") + ". Elles viennent du temps passé ensemble.") +
      ' transform="translate(350 345)"><circle r="40" fill="transparent" stroke="none"/>' + feu(e, o) + "</g>";
    var tas = "";
    if (ui.tas || o.jusqua || o.affiche) {
      tas += "<g" + touche(o, "", X.maj(X.enLettres(e.matieres.buches, "bûche")) + ".") + ' transform="translate(410 385)"><rect x="-28" y="-50" width="56" height="56" fill="transparent" stroke="none"/>' +
        tasBois(niveauBois(e.matieres.buches)) + "</g>";
      tas += "<g" + touche(o, ui.reparation ? "pierres" : "", X.maj(X.enLettres(e.matieres.pierres, "pierre")) + ".") + ' transform="translate(290 390)"><rect x="-26" y="-32" width="52" height="40" fill="transparent" stroke="none"/>' +
        tasPierres(niveauPierres(e.matieres.pierres)) + "</g>";
      if (ui.chiffres && !o.affiche && !o.jusqua) {
        labels += chiffre(410, 404, e.matieres.buches) + chiffre(290, 409, e.matieres.pierres) + chiffre(350, 392, e.matieres.braises);
      }
    }

    /* — Chantier — */
    var ch = T.chantier;
    if (!o.jusqua) {
      if (etc.etat === "aucun") {
        poser(ch[1], "<g" + touche(o, "aller-chantier", X.phrases.pas_de_chantier) + ' transform="translate(' + ch[0] + " " + ch[1] + ')"><rect x="-36" y="-30" width="76" height="46" fill="transparent" stroke="none"/>' + piquets() + "</g>");
      } else if (etc.etat === "reel") {
        poser(ch[1], "<g" + touche(o, "aller-chantier", X.phrases.chantier_reel) + ' transform="translate(' + ch[0] + " " + ch[1] + ')"><rect x="-36" y="-40" width="76" height="56" fill="transparent" stroke="none"/>' + piquets() +
          trait(p("M0 4v-26", null, 'stroke-width="2" stroke="' + BOIS + '"') + r(-15, -40, 30, 19, PAPIER, 2) + p("M-9-34h18M-9-29h12", null, 'stroke-width="1"'), 1.2) + "</g>");
      } else {
        var part = etc.buches.cout ? etc.buches.a / etc.buches.cout : 1;
        var ef = C.echafaudage(etc.ouvrage, part, etc.etat === "pret", pre);
        poser(ch[1] + 6, "<g" + touche(o, "aller-chantier", "Le chantier : " + D.ouvragesParId[etc.ouvrage].le + ".") + ' transform="translate(' + ch[0] + " " + ch[1] + ')">' +
          '<rect x="' + n(-ef.demi) + '" y="' + n(-ef.haut) + '" width="' + n(ef.demi * 2) + '" height="' + n(ef.haut + 12) + '" fill="transparent" stroke="none"/>' + ef.svg + "</g>");
      }
    }

    /* — ouvrages — */
    var places2 = {}, lueursFen = "";
    v.ouvrages.forEach(function (b) {
      var q = C.positionOuvrage(b), dd = G.ouvrage(b.ouvrage, b.choix), cat = D.ouvragesParId[b.ouvrage], s = dd.svg, tr = "";
      places2[b.ouvrage] = q;
      if (q.pose && dd.pont) {
        /* le pont se tourne un peu pour enjamber la rivière */
        var best = 0, bd = Infinity;
        T.pointsRiviere.forEach(function (pt, i) { var d = Math.hypot(pt[0] - q.x, pt[1] - q.y); if (d < bd) { bd = d; best = i; } });
        var a1 = T.pointsRiviere[Math.max(0, best - 2)], a2 = T.pointsRiviere[Math.min(T.pointsRiviere.length - 1, best + 2)];
        var ang = Math.atan2(a2[1] - a1[1], a2[0] - a1[0]) * 180 / Math.PI - 90;
        ang = Math.max(-24, Math.min(24, ang));
        tr = " rotate(" + n(ang) + ")";
      }
      if (q.pose && dd.ponton) {
        var cible = null, dm = Infinity;
        T.pointsRiviere.forEach(function (pt) { var d = Math.hypot(pt[0] - q.x, pt[1] - q.y); if (d < dm) { dm = d; cible = pt; } });
        var angle = Math.atan2(cible[1] - q.y, cible[0] - q.x) * 180 / Math.PI, L = Math.max(34, dm + 8);
        s = g(trait(dd.ponton(L)), 'transform="rotate(' + n(angle) + ')"') + s;
        if (dd.barque) s += en(cible[0] - q.x + Math.cos(angle * Math.PI / 180) * 4, cible[1] - q.y + Math.sin(angle * Math.PI / 180) * 4 + 10, trait(dd.barque));
      } else if (dd.ponton) {
        s = g(trait(dd.ponton(40)), 'transform="translate(6 -4)"') + s;
      }
      if (!q.pose) s = trait(p("M-" + (dd.demi + 8) + " 3h" + (2 * dd.demi + 16) + "M-" + dd.demi + " 3l-5 11M" + dd.demi + " 3l5 11M-" + (dd.demi - 8) + " 3l5 11M" + (dd.demi - 8) + " 3l-5 11", null, 'stroke="' + BOIS + '" stroke-width="2.2"'), 1.2) + s;
      var b2 = G.boite[cat.taille], aSigner = b.o.signatures.some(function (x) { return x.valeur === null; });
      poser(q.y + (dd.pont ? -30 : 0), "<g" + touche(o, "cartel", C.ditOuvrage(e, b.o), ' data-id="' + b.id + '"') + ' transform="translate(' + q.x + " " + q.y + ") scale(" + q.k + ")" + tr + '">' +
        '<rect x="' + (-b2[0] / 2) + '" y="' + (-b2[1]) + '" width="' + b2[0] + '" height="' + (b2[1] + 8) + '" fill="transparent" stroke="none"/>' + s + "</g>");
      if (!o.sansNoms) labels += ruban(q.x, q.feu ? (ui.chiffres ? 404 : 384) : q.y + (q.pose ? 17 : 22), b.nom || "sans nom", !b.nom);
      if (aSigner && !o.affiche && !o.jusqua) labels += en(q.x + (b2[0] / 2) * q.k - 2, q.y - b2[1] * q.k * 0.9, c(0, 0, 8, "#F1DFC2", 'stroke="' + BROU + '" stroke-width="1.2"') + p("M-3 3l5-6l2 2l-5 6l-3 1z", BROU, 'stroke="none"'));
      lueursFen += '<g transform="translate(' + q.x + " " + q.y + ") scale(" + q.k + ")" + tr + '">' + dd.svg + "</g>";
    });

    /* — cairns — */
    var attente = 0, cairnsSvg = [];
    v.cairns.forEach(function (k) {
      var h = H(k.habitant), montres = (k.montrePar || []).map(H), x = k.x, y = k.y, action = "bulle";
      if (x === null || x === undefined) { x = T.cairnAttente[0] + attente * 22; y = T.cairnAttente[1] - (attente % 2) * 6; attente++; action = "cairn-prendre"; }
      var svg = "<g" + touche(o, action, C.ditCairn(e, k), ' data-id="' + k.id + '"') + ' transform="translate(' + n(x) + " " + n(y) + ')">' +
        '<rect x="-14" y="-50" width="34" height="54" fill="transparent" stroke="none"/>' + G.cairn(h, montres) + "</g>";
      poser(y, svg);
      cairnsSvg.push({ k: k, x: x, y: y });
    });
    var ligneCairns = "";
    if (e.deblocages.sentierPremieresFois && (!o.jusqua || v.cairns.length >= 10)) {
      var poses = cairnsSvg.filter(function (q) { return q.k.x !== null && q.k.x !== undefined; }).sort(function (a, b) { return a.k.date < b.k.date ? -1 : 1; });
      if (poses.length > 1) {
        ligneCairns = p("M" + poses.map(function (q) { return n(q.x) + " " + n(q.y - 2); }).join("L"), null,
          'stroke="' + BROU + '" stroke-width="1.1" stroke-dasharray="1 7" stroke-linecap="round" opacity=".42"');
      }
    }

    /* — animaux — */
    v.animaux.forEach(function (a) {
      var cat = D.cartesParId[a.carte], pl = cat.place, x, y;
      if (Array.isArray(pl)) { x = pl[0]; y = pl[1]; }
      else if (pl.sur && places2[pl.sur] && places2[pl.sur].pose) { x = places2[pl.sur].x + pl.dx; y = places2[pl.sur].y + pl.dy; }
      else if (pl.arbre !== undefined && v.arbres[pl.arbre]) { var ar = v.arbres[pl.arbre]; x = 70 + 42 * (ar.place % 5) + 9; y = 130 + 44 * Math.floor(ar.place / 5) - 38; }
      else if (pl.banc && e.deblocages.vergerBanc) { x = 158; y = 285; }
      else { x = cat.repli[0]; y = cat.repli[1]; }
      var dit = X.maj(cat.nom) + " s'est installé le " + X.dateCourte(a.installeLe) + ".";
      poser(y + 40, "<g" + touche(o, "bulle", dit, ' data-voix="' + ech("La carte : " + cat.invitation) + '"') + ' transform="translate(' + n(x) + " " + n(y) + ')">' +
        '<circle cy="-10" r="17" fill="transparent" stroke="none"/>' + G.animal(a.carte) + "</g>");
    });

    /* — emplacements libres, pendant une signature — */
    var empl = "";
    if (o.emplacements) {
      o.emplacements.libres.forEach(function (id) {
        var q = T.emplacements[id], choisi = o.emplacements.choisi === id;
        empl += '<g class="touche emplacement' + (choisi ? " est-choisi" : "") + '" data-action="emplacement" data-id="' + id + '" tabindex="0" role="button" aria-pressed="' + (choisi ? "true" : "false") +
          '" data-dit="' + ech(X.maj(T.nomsEmplacements[id])) + '." aria-label="' + ech(X.maj(T.nomsEmplacements[id])) + '" transform="translate(' + q.x + " " + q.y + ')">' +
          el(0, 0, 30, 19, TERRE, 'stroke="' + BROU + '" stroke-width="' + (choisi ? 3 : 1.6) + '" stroke-dasharray="' + (choisi ? "none" : "4 5") + '"') +
          (choisi ? p("M-9 0l6 6l12-13", null, 'stroke="' + BROU + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"') : "") + "</g>";
      });
    }

    /* — soleil — */
    var soleilSvg = "";
    if (ui.soleil && !o.jusqua && !o.nuit && M.soleil(e)) {
      var rayons = "";
      for (var q8 = 0; q8 < 8; q8++) rayons += "M" + n(Math.cos(q8 * Math.PI / 4) * 19) + " " + n(Math.sin(q8 * Math.PI / 4) * 19) + "L" + n(Math.cos(q8 * Math.PI / 4) * 25) + " " + n(Math.sin(q8 * Math.PI / 4) * 25);
      soleilSvg = "<g" + touche(o, "", X.phrases.toutes_mains_dit) + ' transform="translate(120 34)"><g class="soleil">' +
        c(0, 0, 14, LUEUR, 'stroke="' + BROU + '" stroke-width="1.4"') + p(rayons, null, 'stroke="' + BROU + '" stroke-width="1.6" stroke-linecap="round"') + "</g></g>";
    }

    if (!brume) objets.push({ y: 345, svg: feuSvg });
    objets.sort(function (a, b) { return a.y - b.y; });
    var monde = fond + enface + eau + chemins + saisonnier + ligneCairns + tas + fleursSvg + pas +
      objets.map(function (x) { return x.svg; }).join("") + dessus;

    /* — voiles — */
    var voile = "", apres = "";
    if (brume) {
      voile = el(300, 190, 430, 70, BRUME, 'opacity=".85" stroke="none"') + el(820, 330, 470, 80, BRUME, 'opacity=".7" stroke="none"') + el(430, 500, 520, 66, BRUME, 'opacity=".55" stroke="none"');
      apres = feuSvg;
    }
    if (pause) {
      voile += r(-60, -6, 1320, 620, BRUME, 0, 'opacity=".5" stroke="none"') +
        en(1150, 60, p("M6-20a21 21 0 1 0 14 31a17 17 0 0 1-14-31z", "#F4EFD9", 'stroke="' + BROU + '" stroke-width="1.5" stroke-linejoin="round"'));
    }
    if (o.nuit) {
      voile += r(-60, -6, 1320, 620, NUIT, 0, 'opacity=".72" stroke="none"');
      apres += '<g class="nuit-lueurs" aria-hidden="true">' + lueursFen + "</g>" + lueurs +
        en(350, 345, el(0, -6, 34, 26, LUEUR, 'opacity=".28" stroke="none"') + flammes(Math.max(1, niveauFeu(e.matieres.braises)))) +
        en(1150, 60, p("M6-20a21 21 0 1 0 14 31a17 17 0 0 1-14-31z", "#F4EFD9", 'stroke="none"'));
    }
    if (o.poser) {
      voile += r(-60, -6, 1320, 620, PAPIER, 0, 'opacity=".34" stroke="none" data-action="carte-poser" class="zone-poser"');
      if (o.poser.x !== undefined && o.poser.x !== null) {
        apres += '<g class="cairn-provisoire">' + en(o.poser.x, o.poser.y, G.cairn(H(o.poser.h), (o.poser.montres || []).map(H))) + "</g>";
      }
    }

    var defs = '<defs><clipPath id="' + pre + 'sol"><path d="M-60 66H1260V610H-60Z"/></clipPath>' +
      '<pattern id="' + pre + 'hach" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V11" stroke="' + BROU + '" stroke-width="1" opacity=".16"/></pattern>' +
      '<filter id="' + pre + 'main" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="b"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="b" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';

    var titre = o.titre || "La carte de la Vallée";
    return '<svg class="carte' + (o.classe ? " " + o.classe : "") + (brume ? " est-brume" : "") + (pause ? " est-pause" : "") + (o.nuit ? " est-nuit" : "") + (o.poser ? " est-pose" : "") +
      '" viewBox="' + (o.viewBox || "-54 0 1308 600") + '" data-saison="' + saison + '" preserveAspectRatio="' + (o.aspect || "xMidYMid meet") + '" role="group" aria-label="' + ech(titre) + '">' + defs +
      '<g class="monde"' + (brume ? ' style="filter:saturate(.4)"' : "") + '><g filter="url(#' + pre + 'main)">' + monde + "</g>" + soleilSvg + "</g>" +
      '<g class="voile" pointer-events="' + (o.poser ? "auto" : "none") + '">' + voile + "</g>" + apres + empl +
      '<g class="etiquettes"' + (brume ? ' opacity=".8"' : "") + ">" + labels + "</g></svg>";
  };

  racine.FQCarte = C;
})(typeof window !== "undefined" ? window : globalThis);
