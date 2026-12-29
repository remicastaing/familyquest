/*
 * Le Comptoir — dessins en SVG en ligne.
 * Trait de 1,5 px, deux couleurs au plus par dessin, grille de 24 px.
 * Aucun visage, aucun personnage : des cachets, des objets à compter.
 */
(function (racine) {
  'use strict';

  var TRAITS = {
    /* pictogrammes d'étapes */
    vetement: 'M8 4 3 8l3 4 2-1.5V20h8v-9.5l2 1.5 3-4-5-4c-1 1.5-2.5 2-4 2s-3-.5-4-2z',
    bol: 'M3 11h18c0 5-4 8-9 8s-9-3-9-8z M8 21.5h8 M9 8c0-1.5 1.2-1.5 1.2-3 M14 8c0-1.5 1.2-1.5 1.2-3',
    brosse: 'M2.5 15h19v3h-19z M13 15v-5h8v5 M15.7 10v5 M18.3 10v5',
    cartable: 'M5 9h14v11H5z M8 9V6.5a4 4 0 0 1 8 0V9 M5 14h14 M10 12.5v3h4v-3',
    agenda: 'M6 3h12v18H6z M9.5 3v18 M12.5 8h3 M12.5 12h3',
    douche: 'M5 21V7a4 4 0 0 1 8 0 M10 9.5h6a3 3 0 0 0-6 0z M11 13v2 M13 12.5v2 M15 13v2 M12 17.5v2 M14 17v2',
    pyjama: 'M16.5 3.5a8.5 8.5 0 1 0 4 12.5 7 7 0 0 1-4-12.5z M6 5v3 M4.5 6.5h3',
    lit: 'M3 19V6 M3 15h18v4 M21 15v-1.5a3 3 0 0 0-3-3h-7V15 M7 12.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z',
    repas: 'M15 19a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M15 15.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M5 3v18 M3 3v4a2 2 0 0 0 4 0V3',
    cles: 'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M11 11l9.5 9.5 M16 16l2.2-2.2 M18.6 18.6l2-2',
    ecran: 'M4.5 6h15v10h-15z M2 19h20 M9 10l6 3 M15 10l-6 3',
    tapis: 'M3 8h13v9H3z M16 8a4.5 4.5 0 0 1 0 9 M16 10.7a1.8 1.8 0 0 1 0 3.6',
    /* rail */
    ardoise: 'M4 4h16v13H4z M5.5 17l-1.5 3.5 M18.5 17l1.5 3.5 M8 9h8 M8 13h5',
    comptoir: 'M3 9l2-5h14l2 5 M3 9c0 2.2 3.6 2.2 3.6 0 0 2.2 3.6 2.2 3.6 0 0 2.2 3.6 2.2 3.6 0 0 2.2 3.6 2.2 3.6 0 0 2.2 3.6 2.2 3.6 0 M5 11.5V20h14v-8.5 M5 16h14',
    carnet: 'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z M4 7h3.5 M4 12h3.5 M4 17h3.5 M10.5 8h4.5 M10.5 12h4.5',
    marche: 'M12 4v16 M7.5 20h9 M5 7h14 M5 7l-3 7a3 3 0 0 0 6 0z M19 7l-3 7a3 3 0 0 0 6 0z',
    regles: 'M2 8h20v8H2z M6 8v3 M10 8v4.5 M14 8v3 M18 8v4.5',
    journal: 'M4 4h16v16H4z M8 4v16 M11 9h6 M11 13h6 M11 17h3.5',
    escalier: 'M3 20h4.5v-4H12v-4h4.5V8H21V4',
    /* divers */
    cloche: 'M3.5 18h17 M6 18a6 6 0 0 1 12 0 M12 12V9 M9.5 9h5 M10 21h4',
    sablier: 'M7 3h10 M7 21h10 M8 3c0 5 8 6 8 9s-8 4-8 9 M16 3c0 5-8 6-8 9s8 4 8 9',
    coche: 'M5 12.5l4.5 4.5L19 7',
    horloge: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5.5l3.5 2',
    main: 'M12 3v10 M12 3l-3.5 3.5 M12 3l3.5 3.5 M5 14v4a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-4',
    plume: 'M4 20l1.5-5.5L16 4l4 4L9.5 18.5z M13.5 6.5l4 4 M4 20l5.5-1.5',
    croix: 'M6 6l12 12 M18 6L6 18',
    chevron: 'M6 9l6 6 6-6',
    fleche: 'M5 12h14 M13 6l6 6-6 6',
    retourFleche: 'M19 12H5 M11 6l-6 6 6 6',
    imprimante: 'M7 8V3h10v5 M5 8h14a2 2 0 0 1 2 2v7h-4 M7 17H3v-7a2 2 0 0 1 2-2 M7 14h10v7H7z',
    appareil: 'M3 7h4l2-3h6l2 3h4v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    micro: 'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z M6 11.5a6 6 0 0 0 12 0 M12 17.5V21 M9 21h6',
    lune: 'M16.5 3.5a8.5 8.5 0 1 0 4 12.5 7 7 0 0 1-4-12.5z',
    cadenas: 'M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
    calendrier: 'M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5',
    plus: 'M12 5v14 M5 12h14'
  };

  function picto(nom, taille, classe) {
    var d = TRAITS[nom] || TRAITS.coche;
    return '<svg class="picto' + (classe ? ' ' + classe : '') + '" width="' + (taille || 24) + '" height="' + (taille || 24) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }

  /* ---- Cachets : une initiale dans une forme pleine ; double filet si la personne touche ; hachuré si en sommeil ---- */
  var FORMES = {
    rond: function (a) { return '<circle cx="24" cy="24" r="' + (19 + a) + '"/>'; },
    hexagone: function (a) {
      var r = 21 + a, pts = [];
      for (var i = 0; i < 6; i++) {
        var t = Math.PI / 180 * (60 * i - 90);
        pts.push((24 + r * Math.cos(t)).toFixed(1) + ',' + (24 + r * Math.sin(t)).toFixed(1));
      }
      return '<polygon points="' + pts.join(' ') + '"/>';
    },
    carre: function (a) { var c = 6 - a; return '<rect x="' + c + '" y="' + c + '" width="' + (48 - 2 * c) + '" height="' + (48 - 2 * c) + '" rx="3"/>'; },
    ovale: function (a) { return '<ellipse cx="24" cy="24" rx="' + (21.5 + a) + '" ry="' + (16 + a) + '"/>'; },
    ecusson: function (a) {
      var g = 6 - a, d = 42 + a, h = 5 - a, b = 44 + a * 1.2;
      return '<path d="M' + g + ' ' + h + 'H' + d + 'V' + (26) + 'C' + d + ' ' + (36 + a) + ' ' + 33 + ' ' + (41 + a) + ' 24 ' + b + 'C15 ' + (41 + a) + ' ' + g + ' ' + (36 + a) + ' ' + g + ' 26Z"/>';
    }
  };
  var compteur = 0;
  function cachet(m, o) {
    o = o || {};
    var t = o.taille || 44, forme = FORMES[m.cachet.forme] || FORMES.rond, c = m.cachet.couleur;
    var id = 'h' + (++compteur);
    var s = '<svg class="cachet' + (o.choisi ? ' cachet--choisi' : '') + (o.sommeil ? ' cachet--sommeil' : '') + '" width="' + t + '" height="' + t +
      '" viewBox="-5 -5 58 58" aria-hidden="true" focusable="false">';
    if (o.sommeil) {
      s += '<defs><pattern id="' + id + '" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#EFE9DB"/><line x1="0" y1="0" x2="0" y2="5" stroke="#8C8371" stroke-width="1.6"/></pattern></defs>';
      s += '<g fill="url(#' + id + ')" stroke="#8C8371" stroke-width="1.2">' + forme(0) + '</g>';
      s += '<text x="24" y="31.5" text-anchor="middle" font-family="Spectral, Georgia, serif" font-weight="600" font-size="22" fill="#55606B" stroke="#F4EFE3" stroke-width="3" paint-order="stroke">' + m.prenom.charAt(0) + '</text>';
    } else {
      if (o.choisi) { s += '<g fill="none" stroke="' + (o.filet || '#1F2A33') + '" stroke-width="1.6">' + forme(4.2) + '</g>'; }
      s += '<g fill="' + c + '">' + forme(0) + '</g>';
      s += '<text x="24" y="31.5" text-anchor="middle" font-family="Spectral, Georgia, serif" font-weight="600" font-size="22" fill="#FFFFFF">' + m.prenom.charAt(0) + '</text>';
    }
    return s + '</svg>';
  }

  /* ---- Galet : ovale irrégulier, bleu, un reflet clair ---- */
  function formeGalet(cx, cy, i, vide) {
    var rot = [-14, 9, -4, 17, -9, 5][i % 6], rx = [6.6, 6.1, 6.9, 6.3][i % 4], ry = [4.5, 4.9, 4.3, 4.7][i % 4];
    if (vide) {
      return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')" fill="none" stroke="#8C8371" stroke-width="1" stroke-dasharray="2 2"/>';
    }
    return '<g transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#1F6F8B"/>' +
      '<path d="M' + (cx - rx * 0.55) + ' ' + (cy - ry * 0.25) + 'q' + (rx * 0.45) + ' ' + (-ry * 0.7) + ' ' + (rx * 0.95) + ' ' + (-ry * 0.35) + '" fill="none" stroke="#D6E8EE" stroke-width="1.1" stroke-linecap="round"/></g>';
  }
  function galet(taille) {
    var t = taille || 18;
    return '<svg class="jeton jeton--galet" width="' + t + '" height="' + Math.round(t * 0.8) + '" viewBox="0 0 16 12" aria-hidden="true" focusable="false">' + formeGalet(8, 6, 2, false) + '</svg>';
  }
  /* une rangée de galets : n pleins, puis des emplacements vides jusqu'à max */
  function galets(n, max, taille) {
    var t = taille || 16, total = Math.max(n, max || 0), w = total * 15 + 2;
    var s = '<svg class="rangee-galets" width="' + Math.round(w * t / 12) + '" height="' + t + '" viewBox="0 0 ' + w + ' 12" aria-hidden="true" focusable="false">';
    for (var i = 0; i < total; i++) { s += formeGalet(8 + i * 15, 6, i, i >= n); }
    return s + '</svg>';
  }
  /* ---- Bocal : verre au trait ; les galets s'empilent par rangs de six (60 au plus) ---- */
  function bocal(n, o) {
    o = o || {};
    var largeur = o.largeur || 132, k = Math.min(n, 60);
    var s = '<svg class="bocal" width="' + largeur + '" height="' + Math.round(largeur * 1.28) + '" viewBox="0 0 120 154" role="img" aria-label="Bocal : ' + n + ' galet' + (n > 1 ? 's' : '') + '">';
    for (var i = 0; i < k; i++) {
      var rang = Math.floor(i / 6), col = i % 6;
      var cx = 23 + col * 14.8 + (rang % 2 ? 3.5 : 0), cy = 139 - rang * 10.4;
      s += formeGalet(cx, cy, i + rang, false);
    }
    s += '<g fill="none" stroke="#1F2A33" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M26 8h68v10c0 4 14 8 14 20v98c0 6-4 10-10 10H22c-6 0-10-4-10-10V38c0-12 14-16 14-20z"/>' +
      '<path d="M26 18h68"/><path d="M22 8h76" stroke-width="2.2"/></g>' +
      '<path d="M19 46v70" stroke="#C9BFA8" stroke-width="1.5" stroke-linecap="round" fill="none"/>';
    if (o.plafond) { s += '<path d="M14 37h92" stroke="#8C8371" stroke-width="1" stroke-dasharray="3 3"/>'; }
    return s + '</svg>';
  }

  /* ---- Brique : pavé de bois à trois faces, terre cuite ---- */
  function brique(taille) {
    var t = taille || 18;
    return '<svg class="jeton jeton--brique" width="' + t + '" height="' + Math.round(t * 0.78) + '" viewBox="0 0 18 14" aria-hidden="true" focusable="false">' +
      '<path d="M1 5l4-4h12v7l-4 4H1z" fill="#A4492C"/><path d="M1 5h12v7 M13 5l4-4" fill="none" stroke="#F0DDD3" stroke-width="1"/></svg>';
  }
  /* Le muret de la Caisse : dix briques par rang, une ligne repère à l'objectif. */
  function muret(apport, objectif, o) {
    o = o || {};
    var bw = 17, bh = 8, pas = 18, ph = 9.5;
    var rangs = Math.max(Math.ceil(Math.max(apport, objectif) / 10), 3) + 1;
    var montre = Math.min(apport, rangs * 10);
    var W = 10 * pas + 12, H = rangs * ph + 20, base = H - 8;
    var s = '<svg class="muret" viewBox="0 0 ' + W + ' ' + H + '" width="' + (o.largeur || W) + '" role="img" aria-label="' +
      apport + ' briques cette semaine pour un objectif de ' + objectif + '">';
    for (var i = 0; i < rangs * 10; i++) {
      var r = Math.floor(i / 10), c = i % 10;
      var x = 2 + c * pas + (r % 2 ? 4 : 0), y = base - (r + 1) * ph;
      if (i < montre) {
        s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="1" fill="' + (i < objectif ? '#A4492C' : '#C26A4C') + '"/>' +
          '<path d="M' + (x + 1.5) + ' ' + (y + 1.6) + 'h' + (bw - 3) + '" stroke="#F0DDD3" stroke-width="0.8" opacity="0.75"/>';
      } else if (i < objectif) {
        s += '<rect x="' + (x + 0.5) + '" y="' + (y + 0.5) + '" width="' + (bw - 1) + '" height="' + (bh - 1) + '" rx="1" fill="none" stroke="#C9BFA8" stroke-width="0.8" stroke-dasharray="2 2"/>';
      }
    }
    if (objectif > 0) {
      var yo = base - (objectif / 10) * ph;
      s += '<path d="M0 ' + yo.toFixed(1) + 'H' + W + '" stroke="#1F2A33" stroke-width="1" stroke-dasharray="4 3"/>';
    }
    s += '<path d="M0 ' + base + 'H' + W + '" stroke="#1F2A33" stroke-width="1.5"/>';
    return s + '</svg>';
  }

  /* ---- Sablier : deux ampoules, sable ocre ; cinq niveaux (0 = tout en haut, 4 = tout écoulé) ---- */
  function sablier(niveau, o) {
    o = o || {};
    var h = o.hauteur || 150, n = Math.max(0, Math.min(4, niveau));
    var haut = [38, 28, 19, 9, 0][n], bas = [0, 10, 19, 29, 38][n];
    var id = 's' + (++compteur);
    var s = '<svg class="sablier" width="' + Math.round(h * 0.6) + '" height="' + h + '" viewBox="0 0 72 120" role="img" aria-label="Sablier">' +
      '<defs><clipPath id="' + id + 'a"><path d="M14 10c0 26 22 32 22 50C36 42 58 36 58 10z"/></clipPath>' +
      '<clipPath id="' + id + 'b"><path d="M36 60c0 18-22 24-22 50h44c0-26-22-32-22-50z"/></clipPath></defs>';
    if (haut > 0) { s += '<rect x="10" y="' + (58 - haut) + '" width="52" height="' + (haut + 4) + '" fill="#E8B93C" clip-path="url(#' + id + 'a)"/>'; }
    if (bas > 0) { s += '<rect x="10" y="' + (110 - bas) + '" width="52" height="' + bas + '" fill="#E8B93C" clip-path="url(#' + id + 'b)"/>'; }
    if (n > 0 && n < 4) { s += '<path d="M36 58v' + (50 - bas) + '" stroke="#E8B93C" stroke-width="1.6"/>'; }
    s += '<g fill="none" stroke="#1F2A33" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M10 6h52 M10 114h52" stroke-width="2.4"/>' +
      '<path d="M14 10c0 26 22 32 22 50s-22 24-22 50 M58 10c0 26-22 32-22 50s22 24 22 50"/></g>';
    return s + '</svg>';
  }

  /* ---- Escalier : six marches en coupe, numérotées ; le cachet sur la marche en cours ---- */
  function escalier(r, m, o) {
    o = o || {};
    var L = 56, Hm = 19, x0 = 2, yBase = 174, W = x0 * 2 + L * 6, s;
    var noms = ['Relevé', 'Pas à pas', 'Par bloc', 'À la semaine', 'Relais', 'Acquis'];
    /* les noms des marches, en 12 px lisibles au téléphone : sur deux lignes quand ils ne tiennent pas en une */
    var lignes = [['Relevé'], ['Pas', 'à pas'], ['Par', 'bloc'], ['À la', 'semaine'], ['Relais'], ['Acquis']];
    function dessus(i) { return yBase - 38 - i * Hm; }
    var d = 'M' + x0 + ' ' + yBase;
    for (var i = 0; i < 6; i++) { d += 'V' + dessus(i) + 'H' + (x0 + (i + 1) * L); }
    d += 'V' + yBase + 'Z';
    s = '<svg class="escalier-dessin" viewBox="0 0 ' + W + ' ' + (yBase + 4) + '" role="img" aria-label="Escalier : marche ' + r.palier + ' sur 5, ' + noms[r.palier] + (r.demi ? ', demi-palier' : '') + '">';
    s += '<path d="' + d + '" fill="#FBF8F1" stroke="#1F2A33" stroke-width="1.5" stroke-linejoin="round"/>';
    /* marches franchies : hachure légère */
    for (var k = 0; k < 6; k++) {
      var xa = x0 + k * L, courant = k === r.palier;
      if (courant) {
        s += '<rect x="' + (xa + 0.75) + '" y="' + (dessus(k) + 0.75) + '" width="' + (L - 1.5) + '" height="' + (yBase - dessus(k) - 1.5) + '" fill="' + (r.palier === 5 ? '#DCE8DF' : '#EFE9DB') + '"/>';
      }
      s += '<text x="' + (xa + L / 2) + '" y="' + (yBase - 6) + '" text-anchor="middle" font-family="\'IBM Plex Mono\', ui-monospace, Consolas, monospace" font-weight="500" font-size="13" fill="' + (courant ? '#1F2A33' : '#55606B') + '">' + k + '</text>';
      for (var q = 0; q < lignes[k].length; q++) {
        s += '<text x="' + (xa + L / 2) + '" y="' + (dessus(k) + 15 + q * 13) + '" text-anchor="middle" font-family="\'IBM Plex Sans\', system-ui, sans-serif" font-weight="' + (courant ? 600 : 400) + '" font-size="12" fill="' + (courant ? '#1F2A33' : '#55606B') + '">' + lignes[k][q] + '</text>';
      }
    }
    s += '<path d="' + d + '" fill="none" stroke="#1F2A33" stroke-width="1.5" stroke-linejoin="round"/>';
    /* le cachet posé sur la marche */
    var cx = x0 + r.palier * L + L / 2 + (r.demi ? -L / 4 : 0), cy = dessus(r.palier) - 15;
    var f = FORMES[m.cachet.forme] || FORMES.rond;
    s += '<g transform="translate(' + (cx - 13) + ' ' + (cy - 13) + ') scale(0.54)"><g fill="' + (r.palier === 5 ? '#2F6B4A' : m.cachet.couleur) + '">' + f(0) + '</g>' +
      '<text x="24" y="31.5" text-anchor="middle" font-family="Spectral, Georgia, serif" font-weight="600" font-size="22" fill="#fff">' + m.prenom.charAt(0) + '</text></g>';
    if (r.demi) {
      s += '<text x="' + (cx + 17) + '" y="' + (cy + 4) + '" font-family="\'IBM Plex Mono\', ui-monospace, monospace" font-size="13" font-weight="500" fill="#1F2A33">½</text>';
    }
    /* un retour : flèche descendante fine depuis la marche du dessus */
    if (r.retourRestant > 0 && r.palier < 5) {
      var xd = x0 + (r.palier + 1) * L + L / 2, yd = dessus(r.palier + 1) - 8;
      s += '<path d="M' + xd + ' ' + yd + 'C' + (xd - 10) + ' ' + (yd - 16) + ' ' + (cx + 26) + ' ' + (cy - 14) + ' ' + (cx + 17) + ' ' + (cy - 3) +
        '" fill="none" stroke="#1F2A33" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M' + (cx + 23) + ' ' + (cy - 5) + 'l-6 2.5 0.5-6.5" fill="none" stroke="#1F2A33" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return s + '</svg>';
  }

  /* Le tableau de la cuisine (second temps) : trois colonnes de post-it. */
  function tableauCuisine() {
    var s = '<svg class="tableau-cuisine" viewBox="0 0 300 150" role="img" aria-label="Le tableau de la cuisine : à faire, fait, acquis">' +
      '<rect x="1" y="1" width="298" height="148" rx="3" fill="#FBF8F1" stroke="#1F2A33" stroke-width="1.5"/>' +
      '<path d="M100 1v148 M200 1v148 M1 26h298" stroke="#8C8371" stroke-width="1"/>';
    ['à faire', 'fait', 'acquis'].forEach(function (t, i) {
      s += '<text x="' + (50 + i * 100) + '" y="18" text-anchor="middle" font-family="\'IBM Plex Sans\', system-ui, sans-serif" font-size="11" font-weight="600" fill="#1F2A33">' + t + '</text>';
    });
    var pos = [[12, 36, 0], [54, 40, 0], [14, 84, 0], [112, 36, 1], [154, 42, 1], [114, 86, 1], [156, 92, 1], [212, 38, 2], [254, 44, 2]];
    pos.forEach(function (p, i) {
      var c = ['#F6E7B8', '#D6E8EE', '#F0DDD3'][p[2]];
      s += '<g transform="rotate(' + ([-3, 2, 1, -2, 3, -1, 2, -2, 1][i]) + ' ' + (p[0] + 17) + ' ' + (p[1] + 17) + ')"><rect x="' + p[0] + '" y="' + p[1] + '" width="34" height="34" fill="' + c + '" stroke="#8C8371" stroke-width="0.8"/>' +
        '<path d="M' + (p[0] + 6) + ' ' + (p[1] + 6) + 'h9v9h-9z M' + (p[0] + 19) + ' ' + (p[1] + 6) + 'h9v9h-9z M' + (p[0] + 6) + ' ' + (p[1] + 19) + 'h9v9h-9z M' + (p[0] + 21) + ' ' + (p[1] + 21) + 'h5v5h-5z" fill="none" stroke="#1F2A33" stroke-width="1"/></g>';
    });
    return s + '</svg>';
  }

  racine.ComptoirIcones = {
    picto: picto, cachet: cachet, galet: galet, galets: galets, bocal: bocal, brique: brique, muret: muret,
    sablier: sablier, escalier: escalier, tableauCuisine: tableauCuisine
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
