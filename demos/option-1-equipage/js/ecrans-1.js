/* L'Équipage — écrans, première partie : outils communs, le Pont, Mon poste, les Manœuvres.
   Chaque écran est une fonction (contexte) → HTML. Aucun écran ne modifie l'état :
   les gestes portent un data-action, que js/app.js traduit en événements du moteur. */
(function (racine) {
  'use strict';
  var FQ = racine.FQ, D = racine.FQ_DATA, V = racine.FQ_VUE, C = racine.FQ_CARTE;
  var esc = V.esc, picto = V.picto;
  var E = racine.FQ_ECRANS = racine.FQ_ECRANS || {};

  /* ------------------------------------------------------------------ outils communs */
  var H = E.outils = {};
  H.min = function (s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : ''; };
  H.lundi = function (etat) { return etat.semaine.lundi || FQ.lundiDe(etat.date); };
  H.maj = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; };
  H.btn = function (libelle, action, arg, o) {
    o = o || {};
    return '<button type="button" class="btn' + (o.classe ? ' ' + o.classe : '') + '" data-action="' + action + '"' +
      (arg !== undefined && arg !== null ? ' data-arg="' + esc(arg) + '"' : '') + (o.arg2 !== undefined ? ' data-arg2="' + esc(o.arg2) + '"' : '') +
      (o.inerte ? ' aria-disabled="true"' : '') + (o.presse !== undefined ? ' aria-pressed="' + (o.presse ? 'true' : 'false') + '"' : '') + '>' +
      (o.picto ? picto(o.picto, 20) : '') + '<span>' + libelle + '</span></button>';
  };
  H.etat = function (mot, genre, nomPicto) {
    return '<span class="etat etat--' + (genre || 'neutre') + '">' + (nomPicto ? picto(nomPicto, 16) : '') + esc(mot) + '</span>';
  };
  H.prenom = function (etat, id) { var m = FQ.membre(etat, id); return m ? m.prenom : (id === 'passager' ? 'L\u2019invité' : ''); };
  H.roles = function (etat, id) {
    var m = FQ.membre(etat, id), tous = FQ.rolesDe(etat, id), propres = Array.isArray(m.role) ? m.role : (m.role ? [m.role] : []);
    if (!tous.length) { return m.statut === 'equipier_libre' ? 'Équipier libre' : (m.statut === 'mousse' ? 'Mousse' : 'Sans rôle'); }
    return tous.map(function (r) { return D.roles[r].nom + (propres.indexOf(r) === -1 ? ' (Bosco)' : ''); }).join(' · ');
  };
  H.jourDe = function (etat, date) {
    if (date === etat.date) { return 'aujourd\u2019hui'; }
    if (date === FQ.plusJours(etat.date, -1)) { return 'hier'; }
    var ecart = Math.abs((new Date(date) - new Date(etat.date)) / 86400000);
    return ecart < 7 ? D.joursLongs[FQ.jourSemaine(date)] : 'le ' + FQ.dateCourte(date);
  };
  H.escale = function (id) { return D.escales[id] ? H.min(D.escales[id]) : ''; };
  H.portraits = function (ctx, action, sauf, choisi) {
    return '<div class="choix-portraits">' + ctx.etat.membres.filter(function (m) { return (sauf || []).indexOf(m.id) === -1; }).map(function (m) {
      var absent = !FQ.estPresent(ctx.etat, m.id);
      return '<button type="button" class="portrait' + (choisi === m.id ? ' est-choisi' : '') + '" data-action="' + action + '" data-arg="' + m.id + '" aria-pressed="' + (choisi === m.id) + '">' +
        V.medaillon(m, 48, { absent: absent, acteur: choisi === m.id }) + '<span class="portrait-nom">' + esc(m.prenom) + '</span>' +
        (absent ? '<span class="portrait-note">en déplacement</span>' : '') + '</button>';
    }).join('') + '</div>';
  };
  H.sansActeur = function (ctx, phrase) {
    return '<div class="cartouche invite"><p class="invite-texte">' + (phrase || 'Touche d\u2019abord ton portrait.') + '</p>' + H.portraits(ctx, 'acteur', [], null) + '</div>';
  };
  H.vide = function (texte) { return '<p class="vide">' + esc(texte) + '</p>'; };
  H.titre = function (texte, note) { return '<h2 class="titre-zone">' + esc(texte) + (note ? ' <span class="titre-note">' + esc(note) + '</span>' : '') + '</h2>'; };

  /* « le samedi : le plat pour tous » : la manœuvre de fond propre à un jour de la semaine */
  function autresJours(m) {
    var ex = m.fondExceptions || {}, s = '';
    Object.keys(ex).sort().forEach(function (j) {
      var mj = D.manoeuvres[ex[j]];
      if (mj) { s += ' <span class="note">· le ' + esc(D.joursLongs[+j]) + ' : ' + esc(mj.court || H.min(mj.nom)) + '</span>'; }
    });
    return s;
  }
  /* « avant les îles Scilly », « avant le cap Horn » : l'article que le nom d'escale ne porte pas */
  function avecArticle(nom) {
    if (/^(îles|Hébrides|Féroé|Açores)/.test(nom)) { return 'les ' + nom; }
    if (/^(cap |banc |Cap-Vert)/.test(nom)) { return 'le ' + nom; }
    return nom;
  }

  /* ------------------------------------------------------------------ le Pont */
  function reglette(ctx) {
    var etat = ctx.etat, v = ctx.vue, t = etat.traversee;
    if (etat.effacement >= 5) {
      return '<div class="reglette reglette--estime"><p class="estime">Navigation sans instruments — semaine ' + v.semaineSurSix + ' sur ' + (t.route.length - 1) + '</p>' +
        '<p class="note">Position à l\u2019estime : ' + esc(v.positionEstimee ? v.positionEstimee.nom : '') + '. Plus de milles, plus de chiffre.</p></div>';
    }
    if (v.arrivee) {
      var derniere = etat.escales[etat.escales.length - 1], arr = t.route[t.route.length - 1];
      return '<div class="reglette"><p class="reglette-chiffre"><strong>' + esc(H.maj(arr.nom)) + '.</strong> ' + FQ.nombre(v.totalTraversee) + ' milles.</p>' +
        '<p class="note">' + (derniere && derniere.tenueLe ? 'Grande escale tenue ' + esc(H.jourDe(etat, derniere.tenueLe)) + '.'
          : (derniere && derniere.prevueLe ? 'Grande escale ' + esc(FQ.dateLongue(derniere.prevueLe)) + '.' : 'Traversée bouclée.')) + '</p></div>';
    }
    var fait = t.etape - v.resteAvantEscale, L = 440, x = function (m) { return 10 + m / t.etape * (L - 20); };
    var s = '<svg class="regle" viewBox="0 0 ' + L + ' 40" role="img" aria-label="' + esc(fait + ' milles faits sur ' + t.etape) + '">';
    s += '<rect x="10" y="6" width="' + (L - 20) + '" height="12" fill="#fffdf7" stroke="#16242e" stroke-width="1"/>';
    s += '<rect class="regle-fait" x="10" y="6" width="' + Math.max(0, x(fait) - 10) + '" height="12" fill="#9c1a5b"/>';
    for (var m = 0; m <= t.etape; m += 10) {
      var grand = m % 50 === 0;
      s += '<path d="M' + x(m) + ' 18v' + (grand ? 7 : 4) + '" stroke="#4a5a63" stroke-width="1"/>';
      if (grand) { s += '<text x="' + x(m) + '" y="37" font-size="10.5" text-anchor="middle" fill="#4a5a63" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace">' + m + '</text>'; }
    }
    s += '</svg>';
    return '<div class="reglette"><p class="reglette-chiffre"><strong>' + FQ.nombre(v.resteAvantEscale) + ' milles</strong> avant ' + esc(avecArticle(v.prochaineEscale.nom)) + '</p>' + s +
      (v.valeurDuJour > etat.reglages.milleParManoeuvre ? '<p class="note">Vent arrière aujourd\u2019hui : chaque manœuvre vaut ' + v.valeurDuJour + ' milles.</p>' : '') + '</div>';
  }
  function bandeauEtat(ctx) {
    var etat = ctx.etat, v = ctx.vue, nom = '<em>' + esc(etat.bateau.nom) + '</em>';
    if (etat.mode === 'carenage') { return '<div class="bandeau-carte">' + picto('armement', 22) + '<p>Grand carénage. Aucun jeu jusqu\u2019en septembre.</p></div>'; }
    if (etat.mode === 'mouillage' && etat.navire.mouillage) {
      var mo = etat.navire.mouillage;
      if (mo.motif === 'equipage_reduit') {
        return '<div class="bandeau-carte">' + picto('ancre', 22) + '<p>' + nom + ' est au mouillage : l\u2019équipage n\u2019est pas au complet. Rien n\u2019est perdu.</p></div>';
      }
      return '<div class="bandeau-carte">' + picto('ancre', 22) + '<p>' + nom + ' est au mouillage depuis ' + esc(D.joursLongs[FQ.jourSemaine(mo.depuis)]) +
        '. Rien n\u2019est perdu.</p>' + H.btn('Lever l\u2019ancre', 'lever_ancre', null, { classe: 'btn--principal' }) + '</div>';
    }
    if (etat.mode === 'relache' && !v.arrivee) {
      var fin = null;
      (etat.presence.relaches || []).forEach(function (r) { if (r.du <= etat.date && etat.date <= r.au) { fin = r.au; } });
      if (!fin && etat.date < etat.traversee.debut) { fin = FQ.plusJours(etat.traversee.debut, -1); }
      return '<div class="bandeau-carte">' + picto('ancre', 22) + '<p>Relâche' + (fin ? ' jusqu\u2019au ' + esc(FQ.dateLongue(fin, true)) : '') + '. Le bateau reste où il est.</p></div>';
    }
    if (etat.navire.aLaCape) {
      return '<div class="bandeau-carte bandeau-carte--alerte">' + picto('breche', 22) + '<p>À la cape : trois brèches ouvertes. ' +
        (v.enAttenteALaCape ? FQ.nombre(v.enAttenteALaCape) + ' milles attendent ; ' : '') + 'réparez-en une pour repartir.</p></div>';
    }
    return '';
  }
  function blocFanaux(ctx) {
    var s = ctx.etat.semaine, n = ctx.vue.fanaux;
    return '<section class="zone zone-fanaux" aria-label="Fanaux de la semaine">' + H.titre('Fanaux') + '<ol class="fanaux">' + s.fanaux.map(function (allume, i) {
      return '<li class="fanal' + (allume ? ' est-allume' : '') + (ctx.ui.fanalNeuf === i ? ' vient-de-s-allumer' : '') + '">' + picto('fanal', 34) + '<span class="fanal-jour" aria-hidden="true">' + 'LMMJVSD'.charAt(i) + '</span>' +
        '<span class="hors-ecran">' + D.joursLongs[i] + (allume ? ' : allumé' : ' : éteint') + '</span></li>';
    }).join('') + '</ol><p class="note">' + (n ? V.pluriel(n, 'fanal', 'fanaux') + ' cette semaine' : 'Aucun fanal encore. Un merci en allume un.') + '</p></section>';
  }
  function blocMeteo(ctx) {
    var etat = ctx.etat, me = etat.semaine.meteo, e = etat.effacement, s = '';
    if (etat.mode !== 'navigation' && !me.carte) { return ''; }
    s += '<section class="zone zone-meteo" aria-label="Carte Météo">' + H.titre('Météo');
    if (!me.carte) {
      s += '<div class="objet carte-meteo carte-meteo--dos">' + picto('barometre', 44) + '<p>' +
        (e >= 4 ? 'La carte de la semaine se tire au carré.' : 'Le Bosco tire la carte du lundi.') + '</p></div>';
      if (e <= 3 && FQ.jourSemaine(etat.date) === 0) { s += H.btn('Tirer la carte', 'tirer_meteo', null, { classe: 'btn--principal' }); }
      else if (e <= 3) { s += H.btn('Tirer la carte', 'tirer_meteo'); }
      if (me.ecartee) { s += '<p class="note">Route libre : «\u00a0' + esc(D.meteo[me.ecartee].nom) + '\u00a0» est écartée.</p>'; }
    } else {
      var def = D.meteo[me.carte], quand = '';
      if (me.jour) { quand = D.joursLongs[FQ.jourSemaine(me.jour)] + (def.moment === 'soir' ? ' soir' : ''); }
      else if (def.jour === 'semaine') { quand = 'toute la semaine'; }
      else if (def.jour === 'signal') { quand = me.declenchee ? 'signal donné' : 'au signal du Bosco'; }
      s += '<div class="objet carte-meteo"><p class="carte-meteo-nom">' + esc(def.nom) + '</p><p class="carte-meteo-texte">' + esc(me.texteLibre || def.texte) + '</p>' +
        (quand ? '<p class="carte-meteo-jour">' + esc(H.maj(quand)) + '</p>' : '') + '</div>';
      if (e <= 3 && def.jour === 'libre' && !me.jour) {
        s += '<p class="note">Quel jour ?</p><div class="rangee">';
        for (var j = FQ.jourSemaine(etat.date); j < 7; j++) { s += H.btn(D.joursCourts[j], 'fixer_meteo', FQ.plusJours(H.lundi(etat), j), { classe: 'btn--petit' }); }
        s += '</div>';
      }
      if (e <= 4 && def.signal && !me.declenchee) { s += H.btn('Donner le signal', 'declencher_meteo', null, { classe: 'btn--principal', picto: 'sifflet' }); }
      if (def.texteLibre && !me.declenchee) { s += H.btn('Écrire l\u2019événement', 'dialogue', 'carte_blanche'); }
      if (me.ecartee) { s += '<p class="note">Route libre : «\u00a0' + esc(D.meteo[me.ecartee].nom) + '\u00a0» a été écartée.</p>'; }
    }
    if (etat.semaine.meteoSuivante && etat.semaine.meteoSuivante.carte) {
      s += '<p class="note">Pour la semaine qui vient : ' + esc(D.meteo[etat.semaine.meteoSuivante.carte].nom) + '.</p>';
    }
    return s + '</section>';
  }
  function blocBreches(ctx) {
    var etat = ctx.etat, ouvertes = ctx.vue.brechesOuvertes, lecture = etat.effacement === 4 && FQ.jourSemaine(etat.date) !== 6;
    var s = '<section class="zone zone-breches" aria-label="Brèches">' + H.titre('Brèches');
    if (!ouvertes.length) { return s + '<p class="coque-saine">' + picto('coche', 18) + 'Coque saine.</p></section>'; }
    s += '<ul class="liste-breches">' + ouvertes.map(function (b) {
      var r = FQ.regle(etat, b.regle) || D.regles[b.regle] || { texte: 'Une règle du bord' };
      return '<li>' + picto('breche', 20, 'picto--rouge') + '<div><p>' + esc(r.texte) + '</p><p class="note">ouverte ' + esc(H.jourDe(etat, b.ouverteLe)) + '</p></div>' +
        (lecture ? '' : H.btn('Réparer', 'dialogue', 'reparer', { arg2: b.id, classe: 'btn--petit' })) + '</li>';
    }).join('') + '</ul>';
    return s + '</section>';
  }
  function blocEscale(ctx) {
    var etat = ctx.etat, v = ctx.vue, s = '<section class="zone zone-escale" aria-label="Escale">';
    var ce = v.escaleDuSoir;
    if (ce) {
      var nomCe = FQ.escaleDe(etat, ce.point) ? etat.traversee.route.filter(function (p) { return p.id === ce.point; })[0].nom : '';
      s += H.titre(ce.prevueLe === etat.date ? 'Escale ce soir' : 'Escale à tenir');
      s += '<p class="escale-nom">' + picto('ancre', 22) + '<span><strong>' + esc(H.maj(nomCe)) + '</strong>' + (ce.choix ? ' — ' + esc(H.escale(ce.choix)) : '') + '</span></p>';
      s += H.btn('L\u2019escale a eu lieu', 'tenir_escale', ce.point, { classe: 'btn--principal' });
      return s + '</section>';
    }
    var attendue = null;
    etat.escales.forEach(function (x) { if (!attendue && x.atteinteLe && !x.tenueLe && x.prevueLe > etat.date) { attendue = x; } });
    if (attendue) {
      var na = etat.traversee.route.filter(function (p) { return p.id === attendue.point; })[0].nom;
      return s + H.titre('Escale en vue') + '<p class="escale-nom">' + picto('ancre', 22) + '<span><strong>' + esc(H.maj(na)) + '</strong> — ' +
        esc(H.escale(attendue.choix) || 'escale à choisir') + '</span></p><p class="note">Prévue ' + esc(FQ.dateLongue(attendue.prevueLe)) + '.</p></section>';
    }
    if (etat.effacement >= 5 && v.positionEstimee) {      /* sans instruments : l'escale de la semaine, à l'estime */
      var ee = FQ.escaleDe(etat, v.positionEstimee.id);
      return s + H.titre('Escale de la semaine') + '<p class="escale-nom">' + picto('ancre', 22) + '<span><strong>' + esc(H.maj(v.positionEstimee.nom)) + '</strong> — ' +
        (ee && ee.choix ? esc(H.escale(ee.choix)) : 'à choisir au carré') + (ee && ee.tenueLe ? ' (tenue)' : '') + '</span></p></section>';
    }
    if (v.arrivee || !v.prochaineEscale) { return ''; }
    var pe = FQ.escaleDe(etat, v.prochaineEscale.id);
    s += H.titre('Prochaine escale') + '<p class="escale-nom">' + picto('ancre', 22) + '<span><strong>' + esc(H.maj(v.prochaineEscale.nom)) + '</strong> — ' +
      (pe && pe.choix ? esc(H.escale(pe.choix)) : 'à choisir au carré') + '</span></p>';
    return s + '</section>';
  }
  function blocEquipage(ctx) {
    var etat = ctx.etat, v = ctx.vue;
    return '<section class="zone zone-equipage" aria-label="Équipage">' + H.titre('Équipage') + '<div class="vignettes">' + etat.membres.map(function (m) {
      var absent = !FQ.estPresent(etat, m.id), acteur = ctx.ui.acteur === m.id, gris = etat.effacement <= 2 && v.pavillonsHisses.indexOf(m.id) >= 0;
      return '<button type="button" class="vignette' + (acteur ? ' est-acteur' : '') + '" data-action="acteur" data-arg="' + m.id + '" data-arg2="poste">' +
        V.medaillon(m, 48, { absent: absent, acteur: acteur }) + '<span class="vignette-texte"><span class="vignette-nom">' + esc(m.prenom) +
        (etat.semaine.bosco === m.id ? ' <span class="bosco">' + picto('sifflet', 15) + 'Bosco</span>' : '') + '</span>' +
        '<span class="vignette-role">' + esc(H.roles(etat, m.id)) + '</span>' +
        (absent ? '<span class="vignette-etat">en déplacement</span>' : '') +
        (gris ? '<span class="vignette-etat vignette-etat--gris">' + picto('pavillon', 15) + 'pavillon gris</span>' : '') + '</span></button>';
    }).join('') + '</div></section>';
  }
  function pageDeGarde(ctx) {
    var etat = ctx.etat, d = etat.desarmement || { garde: [], abandonne: [] };
    return '<section class="garde"><div class="garde-cadre">' + picto('ancre', 48) +
      '<h1><em>' + esc(etat.bateau.nom) + '</em> est désarmé.</h1>' +
      '<p class="garde-date">' + esc(H.maj(FQ.dateLongue(d.date || etat.date))) + ' — ' + FQ.nombre(etat.navire.cumul) + ' milles au compteur, que plus personne ne regarde.</p>' +
      '<div class="garde-colonnes"><div><h2>On garde</h2><ul>' + d.garde.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h2>On laisse</h2><ul>' + d.abandonne.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
      '<p class="garde-suite">Restent le <a href="#livre">Livre de bord</a>, pour lire et pour les mercis, et la <a href="#carte">Carte</a>, en souvenir. Les réglages dorment à l\u2019<a href="#armement">Armement</a>.</p></div></section>';
  }
  E.pont = function (ctx) {
    var etat = ctx.etat, e = etat.effacement;
    if (etat.mode === 'desarme') { return pageDeGarde(ctx); }
    var affiche = e === 4 || e === 5;
    var s = '<div class="pont' + (affiche ? ' pont--affiche' : '') + '">';
    s += '<div class="pont-carte">' + bandeauEtat(ctx) + '<div class="cadre-carte">' + C.dessiner(etat, { id: 'carte-pont', cartouche: false }) + '</div></div>';
    s += '<div class="pont-bord">' + (affiche ? '<p class="affiche-titre">Affiche de la semaine</p>' : '') + reglette(ctx) + blocEscale(ctx) + blocFanaux(ctx) + blocMeteo(ctx) + (e <= 5 ? blocBreches(ctx) : '') + '</div>';
    s += blocEquipage(ctx);
    if (e <= 3 && etat.mode !== 'carenage') {
      s += '<div class="barre-pont">' + H.btn('Point du soir', 'point_du_soir', null, { picto: 'livre', classe: 'btn--principal' }) +
        H.btn('Trêve', 'treve', null, { picto: 'lune' }) + H.btn('Sablier', 'dialogue', 'sablier', { picto: 'sablier' }) + '</div>';
    } else if (affiche) {
      s += '<p class="note pont-note">Du lundi au samedi, tout se joue sur le tableau de liège et les cartons. ' + H.btn('Trêve', 'treve', null, { picto: 'lune', classe: 'btn--petit' }) + '</p>';
    }
    return s + '</div>';
  };

  /* ------------------------------------------------------------------ Mon poste */
  var ETAT_BLOC = { a_tenir: ['à tenir', 'neutre', null], tenu: ['tenu, +1', 'vert', 'coche'], pas_du: ['pas dû aujourd\u2019hui', 'gris', null],
    tenu_plafond: ['plafond : tenu, +0', 'vert', 'coche'], evalue_au_carre: ['évalué au carré', 'gris', null] };
  function jaugeSouffle(n) {
    var s = '<div class="jauge" role="img" aria-label="Souffle : ' + n + ' sur 10">';
    for (var i = 0; i < 10; i++) { s += '<span class="cran' + (i < n ? ' est-plein' : '') + '">' + picto('souffle', 22) + '</span>'; }
    return s + '</div>';
  }
  function zoneQuart(ctx, m) {
    var etat = ctx.etat, q = ctx.vue.quart[m.id], e = etat.effacement, s = '';
    if (e >= 3) {
      var f3 = D.manoeuvres[q.fond.manoeuvre];
      return '<section class="zone">' + H.titre('Quart') + '<p class="ligne-lue">Ton quart : ' + esc(f3 ? f3.court : '—') + ', et une manœuvre du jour.</p>' +
        '<p class="note">' + (e === 3 ? 'Rien à toucher : le Bosco donne un verdict pour la journée, au point du soir.' : 'Rien à toucher : l\u2019étape se juge au carré.') + '</p></section>';
    }
    s += '<section class="zone">' + H.titre('Quart');
    if (!q.present) { return s + '<p class="ligne-lue">En déplacement : pas de quart aujourd\u2019hui. La liaison radio du soir compte.</p></section>'; }
    var mf = D.manoeuvres[q.fond.manoeuvre], ef = q.fond.etat;
    var motsFond = { a_faire: ['à faire', 'neutre'], faite: ['faite, +' + ctx.vue.valeurDuJour + ' milles pour le bateau', 'vert'], prise: ['prise par ' + H.prenom(etat, q.fond.par), 'gris'],
      main_forte: ['main-forte de ' + H.prenom(etat, q.fond.par) + ' : elle compte pour toi', 'vert'], reportee: ['reportée à demain', 'gris'],
      orpheline: ['orpheline', 'gris'], a_reprendre: ['à reprendre', 'rouge'], absent: ['en déplacement', 'gris'] }[ef];
    if (ef === 'faite') { motsFond[0] = 'faite, pour le bateau'; }
    s += '<button type="button" class="tache tache--' + ef + '" data-action="' + (ef === 'faite' ? 'ligne' : 'fond') + '" data-arg="' + (ef === 'faite' ? q.fond.ligne : m.id) + '">' +
      '<span class="tache-genre">Manœuvre de fond' + (q.fond.echangeAvec ? ' — échangée avec ' + esc(H.prenom(etat, q.fond.echangeAvec)) : '') + '</span>' +
      '<span class="tache-nom">' + esc(mf ? mf.nom : '—') + autresJours(m) + '</span>' + H.etat(motsFond[0], motsFond[1], ef === 'faite' || ef === 'main_forte' ? 'coche' : null) + '</button>';
    q.reports.forEach(function (r) {
      s += '<button type="button" class="tache tache--' + r.etat + '" data-action="' + (r.etat === 'faite' ? 'ligne' : 'report') + '" data-arg="' + (r.etat === 'faite' ? r.ligne : r.manoeuvre) + '">' +
        '<span class="tache-genre">Reportée d\u2019hier</span><span class="tache-nom">' + esc(D.manoeuvres[r.manoeuvre].nom) + '</span>' +
        H.etat(r.etat === 'faite' ? 'faite' : 'à faire', r.etat === 'faite' ? 'vert' : 'neutre', r.etat === 'faite' ? 'coche' : null) + '</button>';
    });
    var ej = q.jour.etat, mj = q.jour.manoeuvre ? D.manoeuvres[q.jour.manoeuvre] : null;
    var motsJour = { a_faire: ['choisir au tableau', 'neutre'], faite: ['faite, pour le bateau', 'vert'], pavillon: ['pavillon gris : pas due', 'gris'],
      a_reprendre: ['à reprendre', 'rouge'], absent: ['en déplacement', 'gris'] }[ej];
    s += '<button type="button" class="tache tache--' + ej + '" data-action="' + (ej === 'faite' ? 'ligne' : 'aller') + '" data-arg="' + (ej === 'faite' ? q.jour.ligne : 'manoeuvres') + '">' +
      '<span class="tache-genre">Manœuvre du jour</span><span class="tache-nom">' + esc(mj ? mj.nom : 'Au tableau') + '</span>' + H.etat(motsJour[0], motsJour[1], ej === 'faite' ? 'coche' : null) + '</button>';
    if (q.initiative.enfant) {
      s += '<button type="button" class="tache tache--discrete' + (q.initiative.faite ? ' tache--faite' : '') + '" data-action="' + (q.initiative.faite ? 'ligne' : 'dialogue') + '" data-arg="' +
        (q.initiative.faite ? q.initiative.ligne : 'initiative') + '"><span class="tache-genre">Initiative</span><span class="tache-nom">J\u2019ai vu que…</span>' +
        H.etat(q.initiative.faite ? 'comptée aujourd\u2019hui' : 'une par jour', q.initiative.faite ? 'vert' : 'neutre', q.initiative.faite ? 'coche' : 'initiative') + '</button>';
    }
    if (ef === 'a_faire') { s += '<p class="sous-lien"><button type="button" class="lien" data-action="laisser_filer">Je laisse filer</button></p>'; }
    return s + '</section>';
  }
  function cartePouvoir(ctx, m, id, role) {
    var etat = ctx.etat, p = D.pouvoirs[id], e = etat.effacement, manque = e <= 3 ? p.cout - m.souffle : 0;
    var pied = e <= 3 ? '<span class="cout">' + picto('souffle', 16) + p.cout + ' Souffle</span>' : (e === 4 ? '<span class="cout">' + picto('carton', 16) + 'un carton</span>' : '<span class="cout">sur parole</span>');
    var sansCarton = e === 4 && m.cartesPouvoir < 1;
    return '<div class="objet carte-pouvoir' + (manque > 0 || sansCarton ? ' est-grise' : '') + '"><p class="carte-pouvoir-role">' + picto(role, 18) + esc(D.roles[role].nom) + '</p>' +
      '<p class="carte-pouvoir-nom">' + esc(p.nom) + '</p><p class="carte-pouvoir-texte">' + esc(p.texte) + '</p>' +
      '<div class="carte-pouvoir-pied">' + pied + (manque > 0 ? '<span class="manque">Il te manque ' + manque + ' Souffle.</span>'
        : sansCarton ? '<span class="manque">Plus de carton cette semaine.</span>'
        : H.btn(e >= 5 ? 'Annoncer' : 'Lancer', 'dialogue', 'pouvoir', { arg2: id, classe: 'btn--petit btn--principal' })) + '</div></div>';
  }
  function carteDeMarin(ctx, m, lecture) {
    var etat = ctx.etat, a = FQ.age(m.naissance, etat.date), suite = '';
    if (!m.adulte) {
      if (m.taille === 'S') { suite = ' Passe en M à 9 ans.'; }
      else if (m.taille === 'M') { suite = ' Passe en L à 11 ans.'; }
      else if (m.taille === 'mousse') { suite = ' Marin à 7 ans.'; }
    }
    var s = '<div class="objet carte-marin">' + V.medaillon(m, 56) + '<div><p class="carte-marin-nom">' + esc(m.prenom) + ', ' + a + ' ans, taille ' + esc(m.taille) + '.' + suite + '</p>';
    s += '<p class="note">Les manœuvres se prennent à sa taille ou au-dessus : un quart demande le même effort à chacun.</p>';
    s += '<dl class="fiche">';
    s += '<dt>Galons</dt><dd>' + (m.galons.length ? m.galons.map(function (g) { return '<span class="galon">' + picto(g.role, 15) + esc(D.roles[g.role].nom) + ' (traversée ' + g.traversee + ')</span>'; }).join(' ') : 'aucun encore : un par traversée bouclée') + '</dd>';
    if (!m.adulte) { s += '<dt>Brevet d\u2019officier</dt><dd>' + (m.brevetOfficier ? 'obtenu' : (a >= 11 ? 'possible : un parent le remet' : 'à 11 ans')) + '</dd>'; }
    if (m.capPersonnel) { s += '<dt>Cap personnel</dt><dd>' + esc(D.caps[m.capPersonnel.id]) + ' — ' + (m.capPersonnel.tenu ? 'tenu' : 'en route') + '</dd>'; }
    s += '<dt>Tête-à-tête</dt><dd>' + (m.teteATeteUtilise ? 'déjà pris pour cette traversée' : 'disponible : trente minutes avec le marin de ton choix') + '</dd></dl>';
    if (!lecture && etat.mode !== 'desarme' && etat.mode !== 'carenage') {
      s += '<div class="rangee">' + (m.teteATeteUtilise ? '' : H.btn('Demander un tête-à-tête', 'dialogue', 'tete_a_tete', { classe: 'btn--petit' }));
      if (m.adulte) {
        etat.membres.forEach(function (x) {
          if (!x.adulte && !x.brevetOfficier && FQ.age(x.naissance, etat.date) >= 11) { s += H.btn('Remettre son brevet à ' + esc(x.prenom), 'brevet', x.id, { classe: 'btn--petit' }); }
        });
      }
      s += '</div>';
    }
    return s + '</div></div>';
  }
  E.poste = function (ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement, m = ctx.acteur;
    if (etat.mode === 'desarme') { return pageDeGarde(ctx); }
    if (!m) { return '<div class="poste">' + H.sansActeur(ctx) + '</div>'; }
    var roles = v.roles[m.id], present = FQ.estPresent(etat, m.id), s = '<div class="poste">';
    /* A. en-tête */
    s += '<header class="poste-tete">' + V.medaillon(m, 64, { absent: !present }) + '<div><h1>' + esc(m.prenom) + '</h1><p class="poste-roles">' +
      roles.map(function (r) { return '<span>' + picto(r, 18) + esc(D.roles[r].nom) + '</span>'; }).join('') + (roles.length ? '' : esc(H.roles(etat, m.id))) + '</p>' +
      (etat.semaine.bosco === m.id ? '<p class="bosco">' + picto('sifflet', 16) + 'Bosco cette semaine</p>' : '') +
      (!present ? '<p class="note">En déplacement aujourd\u2019hui.</p>' : '') +
      (m.navigationAVueJusquAu && m.navigationAVueJusquAu >= etat.date ? '<p class="note">Navigation à vue jusqu\u2019au ' + esc(FQ.dateCourte(m.navigationAVueJusquAu)) + ' : un adulte contresigne tes manœuvres.</p>' : '') +
      '</div></header>';
    if (etat.mode === 'carenage') { return s + '<p class="ligne-lue">Grand carénage. Aucun jeu jusqu\u2019en septembre.</p>' + carteDeMarin(ctx, m) + '</div>'; }
    s += '<div class="poste-colonnes"><div class="poste-colonne">';
    /* B. Souffle */
    if (e <= 4) {
      s += '<section class="zone">' + H.titre('Souffle') + jaugeSouffle(m.souffle) + '<p class="souffle-chiffre">Souffle : <strong>' + m.souffle + '</strong> sur 10' +
        (m.souffle >= 10 ? ' — <span class="plafond">Plafond atteint. Sers-t\u2019en.</span>' : '') + '</p>' +
        (e === 3 ? '<p class="note">+6 chaque lundi.</p>' : (e === 4 ? '<p class="note">+6 chaque lundi. Pour les permissions seulement.</p>' : (e === 2 ? '<p class="note">Le poste se cote au carré : 3 à 9 Souffle par semaine.</p>' : ''))) + '</section>';
    }
    /* C. poste */
    if (e === 1) {
      s += '<section class="zone">' + H.titre('Poste') + '<div class="blocs">' + v.blocsDus[m.id].map(function (b) {
        var eb = ETAT_BLOC[b.etat];
        return '<button type="button" class="tache tache--' + b.etat + '" data-action="bloc" data-arg="' + b.id + '"><span class="tache-nom">' + esc(b.nom) + '</span>' +
          '<span class="tache-gestes">' + esc(b.gestes.join(' · ')) + '</span>' + H.etat(eb[0], eb[1], eb[2]) + '</button>';
      }).join('') + '</div></section>';
    } else if (e <= 3) {
      s += '<section class="zone">' + H.titre('Poste', e === 2 ? 'évalué au carré, dimanche' : '') + '<div class="blocs blocs--lus">' + m.blocs.map(function (b) {
        return '<p class="ligne-lue"><strong>' + esc(b.nom) + '</strong> — ' + esc(b.gestes.join(', ')) + '</p>';
      }).join('') + '</div></section>';
    }
    /* D. quart, E. pavillon gris */
    if (e <= 4) { s += zoneQuart(ctx, m); }
    if (e <= 2) {
      var dispo = v.pavillonDisponible[m.id], hisse = v.pavillonsHisses.indexOf(m.id) >= 0;
      s += '<section class="zone zone-pavillon">' + H.titre('Pavillon gris') +
        (hisse ? '<p class="ligne-lue">' + picto('pavillon', 20, 'picto--gris') + 'Hissé aujourd\u2019hui. Ton quart n\u2019est pas dû ; ton poste, si.</p>'
          : (dispo ? H.btn('Hisser le pavillon gris', 'dialogue', 'pavillon', { picto: 'pavillon' }) + '<p class="note">Un par semaine. Il t\u2019en reste un.</p>'
            : '<p class="ligne-lue">Déjà hissé ' + esc(D.joursLongs[FQ.jourSemaine(etat.semaine.pavillons[m.id])]) + '. Le prochain lundi.</p>')) + '</section>';
    }
    if (e >= 5) { s += '<section class="zone">' + H.titre('Carte de marin') + carteDeMarin(ctx, m) + '</section>'; }      /* sans instruments : il reste la carte */
    s += '</div><div class="poste-colonne">';
    /* F. pouvoirs */
    if (roles.length) {
      s += '<section class="zone">' + H.titre('Pouvoirs', e === 4 ? 'trois cartons par semaine — ' + (m.cartesPouvoir > 0 ? 'il t\u2019en reste ' + V.enLettres(m.cartesPouvoir) : 'tous posés') : (e >= 5 ? 'sur parole' : ''));
      if (e === 4 && FQ.jourSemaine(etat.date) !== 6) { s += '<p class="note">Les cartons se posent sur la table ; on les reporte ici le dimanche.</p>'; }
      s += '<div class="pouvoirs">';
      roles.forEach(function (r) { D.roles[r].pouvoirs.forEach(function (id) { s += cartePouvoir(ctx, m, id, r); }); });
      s += '</div></section>';
      /* G. rôle */
      s += '<section class="zone">' + H.titre('Rôle');
      v.privileges[m.id].forEach(function (pr) {
        var r = D.roles[pr.role];
        s += '<div class="role"><p class="role-nom">' + picto(pr.role, 20) + esc(r.nom) + ' <span class="note">— ' + esc(r.service) + '</span></p>' +
          '<p class="role-ligne"><span class="etiq">Devoir</span> <span class="role-texte">' + esc(r.devoir) + '</span> ' + (pr.devoirFait ? H.etat('fait', 'vert', 'coche')
            : (r.rythme === 'semaine' ? H.etat('au carré', 'gris') : H.btn('Fait', 'devoir', pr.role, { classe: 'btn--petit' }))) + '</p>' +
          '<p class="role-ligne"><span class="etiq">Privilège</span> <span class="role-texte">' + esc(r.privilege) + ' — ' + (pr.enVigueur ? '<strong>en vigueur' + (r.rythme === 'semaine' ? '' : ' aujourd\u2019hui') + '</strong>' : 'en attente du devoir') + '</span></p></div>';
      });
      if (v.roleVacantAChoisir && etat.semaine.bosco === m.id) { s += H.btn('Choisir ton second rôle de Bosco', 'dialogue', 'role_vacant'); }
      s += '</section>';
    } else {
      s += '<section class="zone">' + H.titre('Rôle') + '<p class="ligne-lue">' + esc(H.roles(etat, m.id)) + ' : ni rôle ni pouvoir cette traversée. Les manœuvres et le carré restent les tiens.</p></section>';
    }
    /* H. permissions */
    if (e <= 4 && etat.reglages.permissionsActives) {
      s += '<section class="zone">' + H.titre('Permissions') + '<ul class="permissions">' + D.ordrePermissions.map(function (id) {
        var p = D.permissions[id];
        if ((p.adulte && !m.adulte)) { return ''; }
        return '<li><span class="permission-nom">' + esc(p.nom) + (p.contrainte ? ' <span class="note">(' + esc(p.contrainte) + ')</span>' : '') + '</span>' +
          '<span class="cout">' + picto('souffle', 16) + p.cout + '</span><span class="rangee">' +
          (p.enfant && m.adulte ? '' : H.btn('Prendre', 'permission', id, { classe: 'btn--petit' })) + H.btn('Offrir', 'dialogue', 'offrir', { arg2: id, classe: 'btn--petit' }) + '</span></li>';
      }).join('') + '</ul></section>';
    }
    s += '</div></div>';
    /* I. carte de marin */
    if (e <= 4) { s += '<section class="zone">' + H.titre('Carte de marin') + carteDeMarin(ctx, m) + '</section>'; }
    return s + '</div>';
  };
  E.carteDeMarin = carteDeMarin;
  E.pageDeGarde = pageDeGarde;

  /* ------------------------------------------------------------------ le tableau des manœuvres */
  E.manoeuvres = function (ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement, m = ctx.acteur;
    if (etat.mode === 'desarme') { return pageDeGarde(ctx); }
    var lecture = e >= 3, s = '<div class="manoeuvres">';
    if (lecture) { s += '<p class="ligne-lue bandeau-lecture">Tableau lu, sans saisie : ' + (e === 3 ? 'le Bosco donne un verdict par jour.' : 'l\u2019étape se juge au carré.') + '</p>'; }
    /* A. de fond */
    s += '<section class="zone">' + H.titre('De fond', 'une par marin, choisie au carré') + '<ul class="fonds">' + etat.membres.map(function (x) {
      var q = v.quart[x.id], mf = D.manoeuvres[q.fond.manoeuvre];
      var mot = lecture ? [mf ? mf.duree : '', 'gris'] : ({ a_faire: ['à faire', 'neutre'], faite: ['faite', 'vert'], prise: ['prise par ' + H.prenom(etat, q.fond.par), 'gris'],
        main_forte: ['main-forte de ' + H.prenom(etat, q.fond.par), 'vert'], reportee: ['reportée à demain', 'gris'],
        orpheline: [q.pavillon ? 'pavillon gris' : 'laissée filer', 'gris'], a_reprendre: ['à reprendre', 'rouge'], absent: ['en déplacement : libre aujourd\u2019hui', 'gris'] }[q.fond.etat]);
      return '<li>' + V.medaillon(x, 36, { absent: !q.present }) + '<span class="fond-qui">' + esc(x.prenom) + '</span><span class="fond-quoi">' + esc(mf ? mf.nom : '—') + autresJours(x) + '</span>' +
        H.etat(mot[0], mot[1], q.fond.etat === 'faite' && !lecture ? 'coche' : (q.pavillon && !lecture ? 'pavillon' : null)) + '</li>';
    }).join('') + '</ul></section>';
    /* C. orphelines */
    if (!lecture) {
      s += '<section class="zone">' + H.titre('Orphelines');
      if (!etat.jour.orphelines.length) { s += H.vide('Aucune manœuvre orpheline.'); }
      else {
        s += '<div class="tableau">' + etat.jour.orphelines.map(function (id) {
          var x = D.manoeuvres[id];
          return '<button type="button" class="manoeuvre manoeuvre--orpheline" data-action="orpheline" data-arg="' + id + '"><span class="manoeuvre-nom">' + esc(H.maj(x.court)) + ' — ' +
            (x.accord === 'f' ? 'orpheline' : (x.accord === 'mp' ? 'orphelins' : (x.accord === 'fp' ? 'orphelines' : 'orphelin'))) + '.</span><span class="note">Qui la prend marque une initiative.</span></button>';
        }).join('') + '</div>';
      }
      s += '</section>';
    }
    /* B. du jour */
    var liste = FQ.manoeuvresDuJour(etat, m ? m.id : null);
    s += '<section class="zone">' + H.titre('Du jour', m && !lecture ? 'pour ' + m.prenom + ', taille ' + m.taille : '');
    if (!m && !lecture) { s += '<p class="note">Touche d\u2019abord ton portrait pour prendre une manœuvre.</p>'; }
    D.tailles.forEach(function (taille) {
      var duTaille = liste.filter(function (x) { return D.manoeuvres[x.id].taille === taille; });
      if (!duTaille.length) { return; }
      s += '<div class="taille"><h3 class="taille-nom"><span class="taille-lettre">' + taille + '</span></h3><div class="tableau">' + duTaille.map(function (x) {
        var def = D.manoeuvres[x.id], mot, genre = 'neutre', classe = x.etat;
        if (lecture) { mot = ''; classe = 'lue'; }
        else if (x.etat === 'prise') { mot = 'faite par ' + H.prenom(etat, x.par); genre = 'vert'; }
        else if (x.etat === 'reservee') { mot = 'de fond : ' + H.prenom(etat, x.fondDe); genre = 'gris'; }
        else if (x.etat === 'sous_ta_taille') { mot = 'sous ta taille'; genre = 'gris'; }
        else if (x.etat === 'orpheline') { mot = 'orpheline'; genre = 'gris'; }
        else { mot = 'libre'; }
        return '<button type="button" class="manoeuvre manoeuvre--' + classe + '" data-action="manoeuvre" data-arg="' + x.id + '" data-arg2="' + x.etat + '"' + (lecture ? ' aria-disabled="true"' : '') + '>' +
          '<span class="manoeuvre-nom">' + esc(def.nom) + '</span><span class="manoeuvre-duree">' + esc(def.duree) + '</span>' + (mot ? H.etat(mot, genre, x.etat === 'prise' ? 'coche' : null) : '') + '</button>';
      }).join('') + '</div></div>';
    });
    s += '</section>';
    /* D. */
    if (!lecture) {
      s += '<div class="rangee rangee--pied">';
      if (m && !m.adulte) { s += H.btn('J\u2019ai vu que… alors j\u2019ai…', 'dialogue', 'initiative', { picto: 'initiative' }); }
      s += '<button type="button" class="lien" data-action="dialogue" data-arg="pourquoi">Pourquoi ce n\u2019est pas pareil ?</button></div>';
    }
    return s + '</div>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
