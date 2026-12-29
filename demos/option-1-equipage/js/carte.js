/* L'Équipage — la carte marine, dessinée en SVG à partir de FQ_GEO.
   Côtes stylisées, canevas de méridiens et de parallèles, cadre gradué,
   rose des vents, route en pointillé, escales, sillage, et le bateau.
   Chaque tronçon de route vaut une étape, quelle que soit sa longueur dessinée.
   Expose FQ_CARTE (global). */
(function (racine) {
  'use strict';
  var G = racine.FQ_GEO, D = racine.FQ_DATA, FQ = racine.FQ, V = racine.FQ_VUE;
  var esc = V.esc;

  /* Où poser le nom de chaque escale par rapport à sa marque (o : au large, e : à terre…). */
  var COTE = {
    saint_malo: 'e', ouessant: 'so', scilly: 'o', cork: 'o', hebrides: 'o', feroe: 'e', reykjavik: 'so',
    vestmann: 'e', rockall: 'o', porcupine: 'o', point_cachalot: 'o', flores: 'o', horta: 'e',
    ponta_delgada: 'e', funchal: 'o', las_palmas: 'o', dakhla: 'o', cap_blanc: 'o', dakar: 'o',
    mindelo: 'o', fernando: 'e', salvador: 'e', rio: 'e', mar_del_plata: 'e', cap_horn: 'e',
    malouines: 'e', tristan: 'e', sainte_helene: 'e', praia: 'o',
    '2:reykjavik': 'so', '2:vestmann': 'e', '3:horta': 'so', '4:dakar': 'so', '4:mindelo': 'o',
    '5:tristan': 'o', '5:sainte_helene': 'o', '5:horta': 'o', '5:saint_malo': 'o', '5:cap_horn': 'e'
  };

  /* Noms de mer que la route recouvrirait : déplacés au large (décision de dessin, notée au README). */
  var AILLEURS = {
    1: { 'mer Celtique': { lon: -14.5, lat: 49.3 } },
    3: { 'Açores': null },
    4: { 'océan Atlantique Sud': { lon: -27, lat: -31 } },
    5: { 'EUROPE': null, 'golfe de Guinée': null, 'golfe de Gascogne': null, 'AFRIQUE': { lon: -5.5, lat: 21 }, 'océan Atlantique Sud': { lon: -24, lat: -26 } }
  };

  function carteDe(traversee) {
    var c = G[traversee.carte] || G.detail_nord;
    var f = (c.fenetres && c.fenetres[traversee.numero]) || null;
    var lon0 = f ? f.lon[0] : c.lonMin, lon1 = f ? f.lon[1] : c.lonMin + c.largeur / c.kx;
    var lat1 = f ? f.lat[1] : c.latMax, lat0 = f ? f.lat[0] : c.latMax - c.hauteur / c.ky;
    return { c: c, f: f, lon0: lon0, lon1: lon1, lat0: lat0, lat1: lat1,
      x: (lon0 - c.lonMin) * c.kx, y: (c.latMax - lat1) * c.ky, w: (lon1 - lon0) * c.kx, h: (lat1 - lat0) * c.ky };
  }
  function P(c, lon, lat) { return [(lon - c.lonMin) * c.kx, (c.latMax - lat) * c.ky]; }
  function n1(x) { return Math.round(x * 10) / 10; }

  /* Les tronçons de la route : du point i−1 au point i, en passant par ses points de passage. */
  function troncons(traversee) {
    var def = D.routes[traversee.numero], c = (G[traversee.carte] || G.detail_nord), segs = [];
    for (var i = 1; i < def.points.length; i++) {
      var a = def.points[i - 1], b = def.points[i], pts = [P(c, a.lon, a.lat)];
      (b.via || []).forEach(function (v) { pts.push(P(c, v[0], v[1])); });
      pts.push(P(c, b.lon, b.lat));
      segs.push(pts);
    }
    return segs;
  }
  /* Le point de la route au paramètre t (0 = départ, 6 = arrivée), et le sens de la marche. */
  function pointSur(segs, t) {
    var n = segs.length;
    t = Math.max(0, Math.min(n, t));
    var i = Math.min(n - 1, Math.floor(t)), f = t - i, pts = segs[i];
    var longueurs = [], total = 0, k;
    for (k = 1; k < pts.length; k++) {
      var d = Math.sqrt(Math.pow(pts[k][0] - pts[k - 1][0], 2) + Math.pow(pts[k][1] - pts[k - 1][1], 2));
      longueurs.push(d); total += d;
    }
    var reste = f * total;
    for (k = 0; k < longueurs.length; k++) {
      if (reste <= longueurs[k] || k === longueurs.length - 1) {
        var r = longueurs[k] ? Math.min(1, reste / longueurs[k]) : 0;
        return { x: pts[k][0] + (pts[k + 1][0] - pts[k][0]) * r, y: pts[k][1] + (pts[k + 1][1] - pts[k][1]) * r,
          versLOuest: pts[k + 1][0] < pts[k][0] };
      }
      reste -= longueurs[k];
    }
    return { x: pts[0][0], y: pts[0][1], versLOuest: false };
  }

  /* Où est le bateau, en paramètre de route. Étape 5 : à l'estime, au point de la semaine. */
  function parametre(etat) {
    var v = FQ.vue(etat), n = etat.traversee.route.length - 1;
    if (etat.effacement >= 5 && v.semaineSurSix) { return Math.min(n, v.semaineSurSix); }
    if (v.arrivee) { return n; }
    return Math.min(n, v.segment + v.fraction);
  }

  /* ------------------------------------------------------------------ le bateau */
  /* Goélette à deux mâts, de profil, proue à droite ; 44 unités de long, origine à la flottaison. */
  function goelette(allure, breches, pavillons, miroir) {
    var s = '';
    s += '<path d="M-21 -1h37l7 -3.5l-5.5 10h-33.5z" fill="#16242e" stroke="#16242e" stroke-width="1" stroke-linejoin="round"/>';
    s += '<path d="M-8 -1V-31M7 -1V-28" stroke="#16242e" stroke-width="1.4" fill="none"/>';
    if (allure === 'mouillage') {
      s += '<path d="M-19 -7h11M-4 -7h11M8 -6l10 2" stroke="#16242e" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
      s += '<path d="M19 -2v14" stroke="#16242e" stroke-width="1" fill="none"/><path d="M15 9c0 3 2 4.5 4 4.5s4-1.5 4-4.5M16.5 6h5" stroke="#16242e" stroke-width="1.3" fill="none"/>';
    } else {
      var voile = 'fill="#fffdf7" stroke="#16242e" stroke-width="1" stroke-linejoin="round"';
      s += '<path d="M-8 -28l-12 5v17h12z" ' + voile + '/>';
      s += '<path d="M7 -25l-11.5 4.5v14.5H7z" ' + voile + '/>';
      s += allure === 'cape'
        ? '<path d="M8 -27L-2 -6h10z" fill="#e9e2d0" stroke="#16242e" stroke-width="1" stroke-linejoin="round" stroke-dasharray="2.5 1.5"/>'
        : '<path d="M8.5 -27l15 21h-15z" ' + voile + '/>';
    }
    for (var i = 0; i < Math.min(3, breches); i++) {
      var x = -13 + i * 10;
      s += '<path d="M' + x + ' -0.5l2.5 2.2l-3 2l3 2.3" stroke="#fffdf7" stroke-width="3.2" fill="none" stroke-linejoin="round"/>';
      s += '<path d="M' + x + ' -0.5l2.5 2.2l-3 2l3 2.3" stroke="#a8261d" stroke-width="1.6" fill="none" stroke-linejoin="round"/>';
    }
    (pavillons || []).forEach(function (initiale, k) {
      var y = -38 - k * 8;
      s += '<path d="M-8 -31V' + (y - 1) + '" stroke="#16242e" stroke-width="0.8"/>';
      s += '<rect x="-8" y="' + y + '" width="10" height="6.5" fill="#56616a" stroke="#16242e" stroke-width="0.6"/>';
      s += '<text x="-3" y="' + (y + 5.3) + '" font-size="5.6" text-anchor="middle" fill="#fffdf7" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace"' +
        (miroir ? ' transform="translate(-6 0) scale(-1 1)"' : '') + '>' + esc(initiale) + '</text>';
    });
    return s;
  }
  function transformBateau(p, k, gite) {
    return 'translate(' + n1(p.x) + ' ' + n1(p.y) + ') scale(' + (p.versLOuest ? -k : k) + ' ' + k + ') rotate(' + (gite || 0) + ')';
  }

  /* ------------------------------------------------------------------ la carte */
  function dessiner(etat, options) {
    var o = options || {}, t = etat.traversee, vue = FQ.vue(etat);
    var ca = carteDe(t), c = ca.c;
    var k = ca.w / 520;                       /* une unité d'écran, à peu près */
    var grand = !!o.grand, sansChiffres = etat.effacement >= 5;
    var segs = troncons(t), def = D.routes[t.numero];
    var id = o.id || 'carte';
    var s = '';
    s += '<svg class="carte-marine" id="' + id + '" viewBox="' + n1(ca.x) + ' ' + n1(ca.y) + ' ' + n1(ca.w) + ' ' + n1(ca.h) +
      '" style="--k:' + n1(k) + '" role="img" aria-label="' + esc('Carte marine : ' + def.de + ' → ' + def.a + '. ' + (o.legende || '')) + '" preserveAspectRatio="xMidYMid meet">';
    s += '<defs><clipPath id="' + id + '-cadre"><rect x="' + n1(ca.x) + '" y="' + n1(ca.y) + '" width="' + n1(ca.w) + '" height="' + n1(ca.h) + '"/></clipPath></defs>';
    s += '<g clip-path="url(#' + id + '-cadre)">';
    s += '<rect x="' + n1(ca.x) + '" y="' + n1(ca.y) + '" width="' + n1(ca.w) + '" height="' + n1(ca.h) + '" fill="#d7e6e6"/>';

    /* canevas */
    var lon, lat, p, q;
    s += '<g stroke="#16242e" stroke-opacity="0.15" stroke-width="' + n1(0.6 * k) + '" fill="none">';
    for (lon = Math.ceil(ca.lon0 / c.meridiens) * c.meridiens; lon <= ca.lon1; lon += c.meridiens) {
      p = P(c, lon, ca.lat1); q = P(c, lon, ca.lat0);
      s += '<path d="M' + n1(p[0]) + ' ' + n1(p[1]) + 'V' + n1(q[1]) + '"/>';
    }
    for (lat = Math.ceil(ca.lat0 / c.paralleles) * c.paralleles; lat <= ca.lat1; lat += c.paralleles) {
      p = P(c, ca.lon0, lat); q = P(c, ca.lon1, lat);
      s += '<path d="M' + n1(p[0]) + ' ' + n1(p[1]) + 'H' + n1(q[0]) + '"/>';
    }
    s += '</g>';

    /* terres : liseré de haut-fond, puis la terre */
    function chemin(points) {
      return 'M' + points.map(function (pt) { var z = P(c, pt[0], pt[1]); return n1(z[0]) + ' ' + n1(z[1]); }).join('L') + 'Z';
    }
    var terres = c.terres.map(function (tr) { return chemin(tr.points); });
    var tracesTerres = terres.map(function (d) { return '<path d="' + d + '"/>'; }).join('');
    /* la ligne de sonde : un filet bleu-gris au bord du haut-fond, comme sur une carte du large */
    s += '<g fill="none" stroke="#8fb4bb" stroke-width="' + n1(12.6 * k) + '" stroke-linejoin="round">' + tracesTerres + '</g>';
    s += '<g fill="#bfd8dc" stroke="#bfd8dc" stroke-width="' + n1(11 * k) + '" stroke-linejoin="round">' + tracesTerres + '</g>';
    s += '<g fill="#e6d5a4">' + tracesTerres + '</g>';
    /* l'estompe : une bande plus soutenue à l'intérieur du trait de côte, qui donne du corps aux terres */
    s += '<clipPath id="' + id + '-terres">' + tracesTerres + '</clipPath>';
    s += '<g clip-path="url(#' + id + '-terres)" fill="none" stroke="#d9c58c" stroke-width="' + n1(9 * k) + '" stroke-linejoin="round">' + tracesTerres + '</g>';
    s += '<g fill="none" stroke="#16242e" stroke-width="' + n1(1.1 * k) + '" stroke-linejoin="round" stroke-linecap="round">' + tracesTerres + '</g>';
    s += '<g fill="#e6d5a4" stroke="#16242e" stroke-width="' + n1(0.9 * k) + '">';
    (c.ilots || []).forEach(function (il) { var z = P(c, il[0], il[1]); s += '<circle cx="' + n1(z[0]) + '" cy="' + n1(z[1]) + '" r="' + n1(2.2 * k) + '"/>'; });
    s += '</g>';

    /* sondes et noms : les mers en italique, les terres en romain */
    s += '<g font-family="Source Serif 4, Iowan Old Style, Palatino, Georgia, serif" fill="#4a5a63">';
    (c.sondes || []).forEach(function (so) {
      var z = P(c, so.lon, so.lat);
      s += '<text x="' + n1(z[0]) + '" y="' + n1(z[1]) + '" class="sonde" font-size="' + n1(11 * k) + '" font-style="italic" text-anchor="middle">' + esc(so.texte) + '</text>';
    });
    var nomsDEscale = def.points.map(function (pt) { return pt.nom.toLowerCase(); }).join('|');
    (c.noms || []).forEach(function (nm) {
      if (nm.genre === 'ile' && nomsDEscale.indexOf(nm.texte.toLowerCase()) >= 0) { return; }     /* l'escale porte déjà ce nom */
      var ail = AILLEURS[t.numero] || {};
      if (ail[nm.texte] === null) { return; }
      var ou = ail[nm.texte] || nm;
      var z = P(c, ou.lon, ou.lat), mer = nm.genre === 'mer' || nm.genre === 'ocean';
      if (nm.genre === 'ile' && def.points.some(function (pt) { var q = P(c, pt.lon, pt.lat); return Math.abs(q[0] - z[0]) < 50 * k && Math.abs(q[1] - z[1]) < 26 * k; })) { return; }
      var taille = (nm.genre === 'ocean' ? 17 : (nm.genre === 'terre' ? 13 : 12)) * (nm.petit ? 0.85 : 1) * k;
      s += '<text class="nom-' + (nm.genre === 'ocean' ? 'ocean' : (nm.genre === 'terre' ? 'terre' : 'mer')) + (nm.petit ? ' nom-petit' : '') + '" x="' + n1(z[0]) + '" y="' + n1(z[1]) + '" font-size="' + n1(taille) + '" text-anchor="middle"' +
        (mer ? ' font-style="italic"' : '') + (nm.genre === 'terre' ? ' letter-spacing="' + n1(1.6 * k) + '" fill="#16242e" opacity="0.72"' : '') + '>' + esc(nm.texte) + '</text>';
    });
    s += '</g>';

    /* rose des vents */
    var rose = c.rose || { lon: ca.lon0 + (ca.lon1 - ca.lon0) * 0.17, lat: ca.lat0 + (ca.lat1 - ca.lat0) * 0.13, rayon: 46 };
    var rz = P(c, rose.lon, rose.lat), rr = Math.min(rose.rayon, 46) * k;
    if (!c.rose) { var fr = (ca.f && ca.f.rose) || [0.16, 0.86]; rz = [ca.x + ca.w * fr[0], ca.y + ca.h * fr[1]]; rr = 40 * k; }
    s += '<g transform="translate(' + n1(rz[0]) + ' ' + n1(rz[1]) + ')" stroke="#4a5a63" fill="none" stroke-width="' + n1(0.8 * k) + '">';
    s += '<circle r="' + n1(rr) + '"/><circle r="' + n1(rr * 0.72) + '" stroke-dasharray="' + n1(1.5 * k) + ' ' + n1(3 * k) + '"/>';
    for (var a = 0; a < 16; a++) {
      var long = a % 4 === 0 ? 1 : (a % 2 === 0 ? 0.6 : 0.32), an = a * Math.PI / 8;
      s += '<path d="M0 0L' + n1(Math.sin(an) * rr * long) + ' ' + n1(-Math.cos(an) * rr * long) + '"' + (a % 4 === 0 ? ' stroke="#16242e"' : '') + '/>';
    }
    s += '<path d="M0 ' + n1(-rr) + 'l' + n1(rr * 0.12) + ' ' + n1(rr * 0.75) + 'h' + n1(-rr * 0.24) + 'z" fill="#16242e" stroke="#16242e"/>';
    s += '<text y="' + n1(-rr - 5 * k) + '" font-size="' + n1(12 * k) + '" text-anchor="middle" fill="#16242e" stroke="none" font-family="Source Serif 4, Georgia, serif">N</text>';
    s += '</g>';

    /* sillage : la route déjà courue, en trait plein, et la route à venir, en pointillé */
    var toute = '';
    segs.forEach(function (pts, i) {
      pts.forEach(function (pt, j) { if (i === 0 || j > 0) { toute += (toute ? 'L' : 'M') + n1(pt[0]) + ' ' + n1(pt[1]); } });
    });
    s += '<path d="' + toute + '" fill="none" stroke="#fffdf7" stroke-opacity="0.7" stroke-width="' + n1(4.5 * k) + '" stroke-linejoin="round"/>';
    s += '<path d="' + toute + '" fill="none" stroke="#9c1a5b" stroke-width="' + n1(1.7 * k) + '" stroke-dasharray="' + n1(1.2 * k) + ' ' + n1(5.5 * k) + '" stroke-linecap="round" stroke-linejoin="round"/>';

    /* où est le bateau : les étiquettes s'écartent de lui */
    var tpB = parametre(etat), posB = pointSur(segs, tpB);
    function pres(x, y, d) { return Math.abs(x - posB.x) < d * k && Math.abs(y - posB.y) < d * k; }
    var reperes = def.points.map(function (pt) { return P(c, pt.lon, pt.lat); });

    /* points du dimanche */
    var points = etat.historique.filter(function (h) { return (h.traversee || 1) === t.numero; });
    s += '<g class="points-dimanche" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace" font-size="' + n1(10.5 * k) + '">';
    points.forEach(function (h, i) {
      var th = sansChiffres ? Math.min(segs.length, i + 1) : Math.max(0, Math.min(segs.length, (h.cumul - t.departCumul) / t.etape));
      var z = pointSur(segs, th), b = 4.2 * k;
      var croix = '<path d="M' + n1(z.x - b) + ' ' + n1(z.y - b) + 'l' + n1(2 * b) + ' ' + n1(2 * b) + 'M' + n1(z.x + b) + ' ' + n1(z.y - b) + 'l' + n1(-2 * b) + ' ' + n1(2 * b) +
        '" stroke="#16242e" stroke-width="' + n1(1.3 * k) + '" fill="none"/>';
      if (grand) {
        var dernier = i >= points.length - 4 && !pres(z.x, z.y, 46) &&
          !reperes.some(function (q) { return Math.abs(q[0] - z.x) < 60 * k && Math.abs(q[1] - z.y) < 20 * k; });
        s += '<g class="point-dimanche" data-action="sillage" data-arg="' + h.semaine + '" tabindex="0" role="button" aria-label="' +
          esc('Point du ' + FQ.dateCourte(h.date)) + '"><circle cx="' + n1(z.x) + '" cy="' + n1(z.y) + '" r="' + n1(22 * k) + '" fill="#fffdf7" fill-opacity="0.01"/>' + croix +
          (dernier ? '<text x="' + n1(z.x + 9 * k) + '" y="' + n1(z.y + 13 * k) + '" fill="#16242e" stroke="#f3eee1" stroke-opacity="0.85" stroke-width="' + n1(3 * k) + '" paint-order="stroke" stroke-linejoin="round">' +
            esc(FQ.dateCourte(h.date) + (sansChiffres ? '' : ' — ' + FQ.nombre(h.milles))) + '</text>' : '') + '</g>';
      } else { s += croix; }
    });
    s += '</g>';

    /* escales : ancre pleine (tenue), ancre au trait (en vue), cercle (à venir) */
    s += '<g class="noms-escales" font-family="Source Serif 4, Iowan Old Style, Palatino, Georgia, serif" font-size="' + n1(13.5 * k) + '">';
    def.points.forEach(function (pt, i) {
      var z = P(c, pt.lon, pt.lat), e = i > 0 ? etat.escales[i - 1] : null;
      var tenue = i === 0 || (e && e.tenueLe), enVue = e && e.atteinteLe && !e.tenueLe;
      if (tenue || enVue) {
        var g = 0.62 * k;
        s += '<g transform="translate(' + n1(z[0]) + ' ' + n1(z[1]) + ') scale(' + n1(g) + ') translate(-12 -12)" fill="none" stroke="' + (enVue ? '#9c1a5b' : '#16242e') +
          '" stroke-width="' + (tenue ? 2.6 : 1.8) + '" stroke-linecap="round"><circle cx="12" cy="12" r="13" fill="#fffdf7" stroke="none"/>' +
          '<circle cx="12" cy="4.3" r="1.9"/><path d="M12 6v14.5M8 10h8M4.5 13.5c0 4.5 3.7 7 7.5 7s7.5-2.5 7.5-7"/></g>';
      } else {
        s += '<circle cx="' + n1(z[0]) + '" cy="' + n1(z[1]) + '" r="' + n1(4.2 * k) + '" fill="#fffdf7" stroke="#9c1a5b" stroke-width="' + n1(1.5 * k) + '"/>';
      }
      var cote = COTE[t.numero + ':' + pt.id] || COTE[pt.id] || 'o', sousLeBateau = !o.sansBateau && pres(z[0], z[1], 20);
      /* un nom n'est pas grossi sur petit écran s'il devait sortir du cadre : trop long, ou trop près du bord */
      var larg = pt.nom.length * 8.6 * k, bordO = ca.x + 9 * k, bordE = ca.x + ca.w - 9 * k;
      var deborde = sousLeBateau ? (z[0] - larg / 2 < bordO || z[0] + larg / 2 > bordE)
        : (cote.indexOf('e') >= 0 ? z[0] + 11 * k + larg > bordE : z[0] - 11 * k - larg < bordO);
      var long = pt.nom.length >= 17 || deborde ? ' class="nom-long"' : '';
      if (sousLeBateau) {
        /* une autre escale toute proche : le nom s'écrit du côté opposé, pour que les deux ne se chevauchent pas */
        var voisinE = false, voisinO = false;
        reperes.forEach(function (q, j) {
          if (j === i || Math.abs(q[1] - z[1]) > 30 * k || Math.abs(q[0] - z[0]) > 90 * k) { return; }
          if (q[0] > z[0]) { voisinE = true; } else { voisinO = true; }
        });
        var ancreB = voisinE && !voisinO ? 'end' : (voisinO && !voisinE ? 'start' : 'middle');
        s += '<text' + long + ' x="' + n1(z[0] + (ancreB === 'end' ? 6 * k : (ancreB === 'start' ? -6 * k : 0))) + '" y="' + n1(z[1] + 24 * k) + '" text-anchor="' + ancreB + '" fill="#16242e" stroke="#f3eee1" stroke-opacity="0.85" stroke-width="' + n1(3.4 * k) +
          '" paint-order="stroke" stroke-linejoin="round"' + (i === vue.segment + 1 && !vue.arrivee ? ' font-weight="600"' : '') + '>' + esc(pt.nom) + '</text>';
        return;
      }
      var dx = (cote.indexOf('e') >= 0 ? 11 : -11) * k, dy = (cote.indexOf('s') >= 0 ? 17 : (cote.indexOf('n') >= 0 ? -9 : 4.5)) * k;
      if (!o.sansBateau) {      /* le bateau approche et masquerait le nom : le nom passe au-dessus des voiles, ou sous la coque */
        var lw = pt.nom.length * 6.8 * k, x0 = dx > 0 ? z[0] + dx : z[0] + dx - lw, y1 = z[1] + dy + 3 * k;
        if (x0 < posB.x + 27 * k && x0 + lw > posB.x - 27 * k && y1 - 13 * k < posB.y + 12 * k && y1 > posB.y - 35 * k) {
          dy = z[1] <= posB.y ? posB.y - 39 * k - z[1] : posB.y + 27 * k - z[1];
        }
      }
      s += '<text' + long + ' x="' + n1(z[0] + dx) + '" y="' + n1(z[1] + dy) + '" text-anchor="' + (dx > 0 ? 'start' : 'end') +
        '" fill="#16242e" stroke="#f3eee1" stroke-opacity="0.85" stroke-width="' + n1(3.4 * k) + '" paint-order="stroke" stroke-linejoin="round"' +
        (i === vue.segment + 1 && !vue.arrivee ? ' font-weight="600"' : '') + '>' + esc(pt.nom) + '</text>';
    });
    s += '</g>';

    /* le bateau */
    if (!o.sansBateau) {
      var tp = parametre(etat), pos = pointSur(segs, tp);
      var allure = (etat.mode === 'mouillage' || etat.mode === 'relache' || etat.mode === 'carenage' || etat.mode === 'desarme' || vue.arrivee)
        ? 'mouillage' : (etat.navire.aLaCape ? 'cape' : 'route');
      var initiales = etat.effacement <= 2 ? vue.pavillonsHisses.map(function (pid) { return FQ.membre(etat, pid).prenom.charAt(0); }) : [];
      var kb = k * (grand ? 0.9 : 1);
      s += '<g class="bateau" data-t="' + tp + '" data-k="' + n1(kb) + '" data-traversee="' + t.numero + '" transform="' + transformBateau(pos, kb, 0) + '">' +
        '<ellipse cx="0" cy="7" rx="30" ry="5" fill="#fffdf7" fill-opacity="0.55"/>' +
        goelette(allure, etat.effacement <= 4 ? vue.brechesOuvertes.length : 0, initiales, pos.versLOuest) + '</g>';
    }
    s += '</g>';

    /* cadre : le double filet gradué des cartes marines */
    var m = 7 * k, pas = c.meridiens >= 10 ? 5 : 1, pasLat = c.paralleles >= 10 ? 5 : 1, i2;
    s += '<g>';
    s += '<rect x="' + n1(ca.x) + '" y="' + n1(ca.y) + '" width="' + n1(ca.w) + '" height="' + n1(ca.h) + '" fill="none" stroke="#f3eee1" stroke-width="' + n1(2 * m) + '"/>';
    for (lon = Math.ceil(ca.lon0 / pas) * pas, i2 = 0; lon < ca.lon1; lon += pas, i2++) {
      if (Math.round(lon / pas) % 2 !== 0) { continue; }
      p = P(c, lon, 0); var lw = Math.min(pas, ca.lon1 - lon) * c.kx;
      s += '<rect x="' + n1(p[0]) + '" y="' + n1(ca.y) + '" width="' + n1(lw) + '" height="' + n1(m) + '" fill="#16242e"/>';
      s += '<rect x="' + n1(p[0]) + '" y="' + n1(ca.y + ca.h - m) + '" width="' + n1(lw) + '" height="' + n1(m) + '" fill="#16242e"/>';
    }
    for (lat = Math.ceil(ca.lat0 / pasLat) * pasLat; lat < ca.lat1; lat += pasLat) {
      if (Math.round(lat / pasLat) % 2 !== 0) { continue; }
      p = P(c, 0, lat + Math.min(pasLat, ca.lat1 - lat)); var lh = Math.min(pasLat, ca.lat1 - lat) * c.ky;
      s += '<rect x="' + n1(ca.x) + '" y="' + n1(p[1]) + '" width="' + n1(m) + '" height="' + n1(lh) + '" fill="#16242e"/>';
      s += '<rect x="' + n1(ca.x + ca.w - m) + '" y="' + n1(p[1]) + '" width="' + n1(m) + '" height="' + n1(lh) + '" fill="#16242e"/>';
    }
    s += '<rect x="' + n1(ca.x + m) + '" y="' + n1(ca.y + m) + '" width="' + n1(ca.w - 2 * m) + '" height="' + n1(ca.h - 2 * m) + '" fill="none" stroke="#16242e" stroke-width="' + n1(1 * k) + '"/>';
    s += '<rect x="' + n1(ca.x + 0.5 * k) + '" y="' + n1(ca.y + 0.5 * k) + '" width="' + n1(ca.w - k) + '" height="' + n1(ca.h - k) + '" fill="none" stroke="#16242e" stroke-width="' + n1(1 * k) + '"/>';
    s += '</g>';

    /* cartouche de titre */
    if (grand || o.cartouche) {
      var cz = c.cartouche ? P(c, c.cartouche.lon, c.cartouche.lat) : [ca.x + ca.w * 0.045, ca.y + ca.h * 0.045 + 12 * k];
      if (!c.cartouche || cz[0] < ca.x + 2 * m) { cz = [ca.x + 2.4 * m, ca.y + 2.4 * m + 6 * k]; }
      if (ca.f && ca.f.cartouche) { cz = [ca.x + ca.w * ca.f.cartouche[0], ca.y + ca.h * ca.f.cartouche[1]]; }
      var titre = 'De ' + def.de + ' à ' + def.a, l2 = 'Traversée ' + t.numero + ' — ' + def.nom,
        l3 = sansChiffres ? '' : 'une étape : ' + FQ.nombre(t.etape) + ' milles',
        lg = Math.max(titre.length * 7.7, l2.length * 6.1, 150) * k, ht = (l3 ? 68 : 50) * k;
      s += '<g class="cartouche-carte" font-family="Source Serif 4, Iowan Old Style, Palatino, Georgia, serif">' +
        '<rect x="' + n1(cz[0]) + '" y="' + n1(cz[1]) + '" width="' + n1(lg + 22 * k) + '" height="' + n1(ht) + '" fill="#f3eee1" stroke="#16242e" stroke-width="' + n1(1 * k) + '"/>' +
        '<rect x="' + n1(cz[0] + 3 * k) + '" y="' + n1(cz[1] + 3 * k) + '" width="' + n1(lg + 16 * k) + '" height="' + n1(ht - 6 * k) + '" fill="none" stroke="#16242e" stroke-width="' + n1(0.5 * k) + '"/>' +
        '<text x="' + n1(cz[0] + 11 * k) + '" y="' + n1(cz[1] + 22 * k) + '" font-size="' + n1(14 * k) + '" font-weight="600" fill="#16242e">' + esc(titre) + '</text>' +
        '<text x="' + n1(cz[0] + 11 * k) + '" y="' + n1(cz[1] + 40 * k) + '" font-size="' + n1(12 * k) + '" font-style="italic" fill="#4a5a63">' + esc(l2) + '</text>' +
        (l3 ? '<text x="' + n1(cz[0] + 11 * k) + '" y="' + n1(cz[1] + 57 * k) + '" font-size="' + n1(11 * k) + '" font-family="IBM Plex Mono, ui-monospace, Menlo, Consolas, monospace" fill="#4a5a63">' + esc(l3) + '</text>' : '') + '</g>';
    }
    s += '</svg>';
    return s;
  }

  /* Fait glisser le bateau de l'ancien paramètre au nouveau (600 ms, 4° de gîte). */
  var enCours = null;
  function glisser(svg, etat, depuis) {
    if (!svg) { return; }
    var b = svg.querySelector('.bateau');
    if (!b) { return; }
    var vers = parseFloat(b.getAttribute('data-t')), k = parseFloat(b.getAttribute('data-k'));
    if (enCours) { racine.cancelAnimationFrame(enCours); enCours = null; }
    var calme = racine.matchMedia && racine.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (depuis === null || depuis === undefined || calme || Math.abs(vers - depuis) < 0.001 || !racine.requestAnimationFrame) { return; }
    var segs = troncons(etat.traversee), debut = null, duree = 600;
    b.setAttribute('transform', transformBateau(pointSur(segs, depuis), k, 0));
    function pasAPas(h) {
      if (debut === null) { debut = h; }
      var u = Math.min(1, (h - debut) / duree), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      var pos = pointSur(segs, depuis + (vers - depuis) * e);
      if (vers < depuis) { pos.versLOuest = !pos.versLOuest; }
      b.setAttribute('transform', transformBateau(pos, k, u < 1 ? -4 * Math.sin(Math.PI * u) : 0));
      enCours = u < 1 ? racine.requestAnimationFrame(pasAPas) : null;
    }
    enCours = racine.requestAnimationFrame(pasAPas);
  }

  racine.FQ_CARTE = { dessiner: dessiner, glisser: glisser, parametre: parametre, troncons: troncons, pointSur: pointSur };
})(typeof window !== 'undefined' ? window : globalThis);
