/* L'Équipage — écrans, seconde partie : le Livre de bord, le Carré, la Carte, l'Armement. */
(function (racine) {
  'use strict';
  var FQ = racine.FQ, D = racine.FQ_DATA, V = racine.FQ_VUE, C = racine.FQ_CARTE;
  var esc = V.esc, picto = V.picto;
  var E = racine.FQ_ECRANS, H = E.outils;

  /* ------------------------------------------------------------------ le Livre de bord */
  function ligneHtml(ctx, l, grand) {
    var etat = ctx.etat, p = FQ.phraseLigne(etat, l);
    if (!p.texte) { return ''; }
    var barree = l.statut === 'annulee' || l.statut === 'retiree' || l.statut === 'a_reprendre';
    var touchable = !grand && l.type === 'manoeuvre' && (l.statut === 'faite' || l.statut === 'en_attente') && etat.effacement <= 2 && etat.mode === 'navigation';
    var corps = '<span class="ligne-picto">' + picto(V.pictoLigne(l), grand ? 24 : 20) + '</span><span class="ligne-texte">' + esc(p.texte) +
      (l.marques && l.marques.indexOf('a_voir') >= 0 ? ' <span class="note">(à voir au carré)</span>' : '') + '</span>' +
      (p.effet ? '<span class="ligne-effet">' + esc(p.effet) + '</span>' : '');
    var classes = 'ligne ligne--' + l.type + (barree ? ' est-barree' : '') + (grand ? ' ligne--grande' : '');
    return touchable ? '<li><button type="button" class="' + classes + '" data-action="ligne" data-arg="' + l.n + '">' + corps + '</button></li>'
      : '<li><div class="' + classes + '">' + corps + '</div></li>';
  }
  function pointDuSoir(ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement;
    var lignes = FQ.lignesDu(etat, etat.date).filter(function (l) { return l.type !== 'semaine' && l.type !== 'solde'; });
    var s = '<div class="livre livre--soir"><header class="soir-tete"><p class="etiq">Point du soir</p><h1>' + esc(H.maj(FQ.dateLongue(etat.date))) + '</h1>' +
      '<p class="note">À lire à voix haute, en fin de dîner. ' + esc(H.prenom(etat, v.boscoDuSoir)) + ' tient le Livre.</p>' +
      '<button type="button" class="lien" data-action="fil">Revenir au fil du Livre</button></header>';
    s += lignes.length ? '<ol class="fil fil--soir">' + lignes.map(function (l) { return ligneHtml(ctx, l, true); }).join('') + '</ol>' : H.vide('Livre ouvert. Rien encore aujourd\u2019hui.');
    if (e <= 2 && etat.mode === 'navigation') {
      var manques = [];
      etat.membres.forEach(function (m) {
        var morceaux = [];
        (v.blocsDus[m.id] || []).forEach(function (b) { if (b.etat === 'a_tenir') { morceaux.push(H.min(b.nom)); } });
        var q = v.quart[m.id];
        if (q.fond.etat === 'a_faire' || q.fond.etat === 'a_reprendre') { morceaux.push(D.manoeuvres[q.fond.manoeuvre].court); }
        q.reports.forEach(function (r) { if (r.etat === 'a_faire') { morceaux.push(D.manoeuvres[r.manoeuvre].court + ' (d\u2019hier)'); } });
        if (q.jour.etat === 'a_faire' || q.jour.etat === 'a_reprendre') { morceaux.push('une manœuvre du jour'); }
        if (morceaux.length) { manques.push('<li>' + V.medaillon(m, 30) + '<span><strong>' + esc(m.prenom) + '</strong> : ' + esc(morceaux.join(', ')) + '</span></li>'); }
      });
      s += '<section class="zone">' + H.titre('Ce qui n\u2019a pas été dit') + (manques.length ? '<ul class="non-dits">' + manques.join('') + '</ul>' +
        '<p class="note">Rien n\u2019est reproché : ce qui n\u2019est pas déclaré n\u2019est simplement pas compté.</p>' : H.vide('Tout a été dit.')) + '</section>';
    }
    s += '<section class="zone">' + H.titre('Mercis ?') + '<div class="rangee">' + H.btn('Écrire un merci', 'dialogue', 'merci', { picto: 'fanal' }) +
      H.btn('Signaler une brèche', 'dialogue', 'breche', { picto: 'breche' }) + '</div></section>';
    if (e === 3 && etat.mode === 'navigation') {
      s += '<section class="zone">' + H.titre('La journée') + (etat.jour.verdict
        ? '<p class="ligne-lue">' + esc({ belle: 'Belle journée.', moyenne: 'Journée moyenne.', en_panne: 'En panne aujourd\u2019hui. Demain est un autre jour.' }[etat.jour.verdict]) + '</p>'
        : '<p class="note">Une seule touche pour toute la journée.</p><div class="rangee">' + H.btn('Belle journée', 'verdict', 'belle') + H.btn('Journée moyenne', 'verdict', 'moyenne') + H.btn('En panne', 'verdict', 'en_panne') + '</div>') + '</section>';
    }
    if (e <= 3 && etat.mode === 'navigation') {
      s += '<div class="soir-pied">' + (v.pointDuSoirClos ? '<p class="clos">' + picto('coche', 20) + 'Le point du soir est clos. À demain.</p>'
        : H.btn('Clore le point du soir', 'clore', null, { classe: 'btn--principal' }) + '<p class="note">C\u2019est ' + esc(H.prenom(etat, v.boscoDuSoir)) + ', Bosco' +
          (v.boscoDuSoir !== v.bosco ? ' de remplacement' : '') + ', qui clôt.</p>') + '</div>';
    } else if (etat.mode === 'mouillage') { s += '<p class="ligne-lue">Au mouillage : pas de point du soir. Les mercis restent ouverts.</p>'; }
    return s + '</div>';
  }
  E.livre = function (ctx) {
    var etat = ctx.etat, e = etat.effacement;
    if (ctx.ui.pointDuSoir && etat.mode !== 'desarme') { return pointDuSoir(ctx); }
    var s = '<div class="livre"><div class="barre-livre">' + H.btn('Merci', 'dialogue', 'merci', { picto: 'fanal', classe: 'btn--principal' });
    if (etat.mode !== 'desarme') {
      s += H.btn('Brèche', 'dialogue', 'breche', { picto: 'breche' }) + H.btn('À voir au carré', 'dialogue', 'a_voir', { picto: 'plume' });
      if (e <= 3 && etat.mode === 'navigation') { s += H.btn('Point du soir', 'point_du_soir', null, { picto: 'livre' }); }
    } else {
      s += H.btn(etat.livreImprime ? 'Revoir le Livre imprimé' : 'Imprimer le Livre de bord', etat.livreImprime ? 'dialogue' : 'imprimer', etat.livreImprime ? 'livre_imprime' : null, { picto: 'livre' });
    }
    s += '</div>';
    if (etat.mode === 'desarme') { s += '<p class="ligne-lue">Mode journal : on lit, on écrit des mercis. Plus rien ne se compte.</p>'; }
    if (etat.livreImprime) { s += '<p class="simule">Imprimé le ' + esc(FQ.dateLongue(etat.livreImprimeLe || etat.date)) + ' ' + String(etat.livreImprimeLe || etat.date).slice(0, 4) + ' — simulé dans ce démonstrateur.</p>'; }
    else if (e === 4 || e === 5) { s += '<p class="ligne-lue">Les mercis de la semaine se saisissent le dimanche, avec leur jour.</p>'; }
    var parJour = {}, jours = [];
    etat.journal.forEach(function (l) {
      if (l.type === 'semaine') { return; }
      if (!parJour[l.date]) { parJour[l.date] = []; jours.push(l.date); }
      parJour[l.date].push(l);
    });
    jours.sort().reverse();
    if (jours.indexOf(etat.date) === -1) { s += '<section class="jour"><h2 class="jour-date">' + esc(H.maj(FQ.dateLongue(etat.date))) + '</h2>' + H.vide('Livre ouvert. Rien encore aujourd\u2019hui.') + '</section>'; }
    jours.slice(0, 21).forEach(function (d) {
      s += '<section class="jour"><h2 class="jour-date">' + esc(H.maj(FQ.dateLongue(d))) + (d === etat.date ? ' <span class="titre-note">aujourd\u2019hui</span>' : '') + '</h2><ol class="fil">' +
        parJour[d].slice().reverse().map(function (l) { return ligneHtml(ctx, l, false); }).join('') + '</ol></section>';
    });
    if (jours.length > 21) { s += '<p class="note">Les pages plus anciennes sont dans le Livre imprimé.</p>'; }
    return s + '</div>';
  };

  /* ------------------------------------------------------------------ le Carré */
  var TEMPS = [null, ['La position', 2], ['Les mercis', 2], ['À voir', 4], ['Les manœuvres de fond', 3], ['L\u2019escale à venir', 3], ['La passation', 1]];
  function ordreDuJour(ctx) {
    var etat = ctx.etat, ouverts = etat.aVoir.filter(function (x) { return !x.decision; });
    var aChoisir = etat.escales.filter(function (x) { return !x.choix && !x.tenueLe; })[0];
    var s = '<section class="zone">' + H.titre('Ordre du jour en préparation');
    s += '<ul class="ordre-du-jour">';
    ouverts.forEach(function (x) { s += '<li>' + picto('plume', 18) + '<span>À voir : ' + esc(x.texte) + '</span></li>'; });
    if (aChoisir) { s += '<li>' + picto('ancre', 18) + '<span>Escale à choisir : ' + esc(etat.traversee.route.filter(function (p) { return p.id === aChoisir.point; })[0].nom) + '</span></li>'; }
    if (!ouverts.length && !aChoisir) { s += '<li>' + picto('point', 18) + '<span>Rien d\u2019inscrit pour l\u2019instant.</span></li>'; }
    return s + '</ul></section>';
  }
  function tempsQuestion(ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement;
    var s = '<section class="temps temps--question"><h2>Trois soirs sans point du soir. On lève l\u2019ancre, on allège, ou on reste au port ?</h2>';
    if (v.questionMouillage) {
      var suiv = D.effacement[Math.min(6, e + 1)];
      s += '<div class="rangee rangee--reponses">' + H.btn('Lever l\u2019ancre', 'mouillage', 'lever', { classe: 'btn--principal' }) + H.btn('Alléger', 'mouillage', 'alleger') + H.btn('Rester au port', 'mouillage', 'rester') + '</div>';
      s += '<div class="cartouche"><p class="etiq">Ce qu\u2019« alléger » change</p><p><strong>Étape ' + suiv.etape + ' — ' + esc(suiv.nom) + '.</strong></p><dl class="fiche">' +
        '<dt>Poste</dt><dd>' + esc(suiv.poste) + '</dd><dt>Quart</dt><dd>' + esc(suiv.quart) + '</dd><dt>Souffle</dt><dd>' + esc(suiv.souffle) + '</dd><dt>Tablette</dt><dd>' + esc(suiv.tablette) + '</dd></dl></div>';
    } else {
      var rep = FQ.lignesDu(etat, etat.date).filter(function (l) { return l.type === 'effacement' || l.type === 'mouillage'; });
      s += rep.length ? '<p class="etiq">Réponse du carré</p><ol class="fil fil--soir">' + rep.map(function (l) { return ligneHtml(ctx, l, true); }).join('') + '</ol>' : '<p class="ligne-lue">Pas de question ce dimanche : le bateau navigue.</p>';
      if (rep.some(function (l) { return l.type === 'effacement'; })) {
        var cur = D.effacement[e];
        s += '<div class="cartouche"><p class="etiq">Ce qui change</p><p><strong>Étape ' + cur.etape + ' — ' + esc(cur.nom) + '.</strong></p><dl class="fiche">' +
          '<dt>Poste</dt><dd>' + esc(cur.poste) + '</dd><dt>Quart</dt><dd>' + esc(cur.quart) + '</dd><dt>Souffle</dt><dd>' + esc(cur.souffle) + '</dd><dt>Tablette</dt><dd>' + esc(cur.tablette) + '</dd></dl></div>';
      }
    }
    return s + '</section>';
  }
  function navigateurs(etat) {
    return etat.membres.filter(function (m) { return FQ.rolesDe(etat, m.id).indexOf('navigateur') >= 0 && FQ.estPresent(etat, m.id); });
  }
  function temps1(ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement, c = etat.semaine.carre || {}, t = etat.traversee;
    var s = '<div class="temps-deux"><div class="cadre-carte cadre-carte--mini">' + C.dessiner(etat, { id: 'carte-carre' }) + '</div><div>';
    var nav = navigateurs(etat), qui = nav.length ? nav[0] : FQ.membre(etat, v.boscoDuSoir);
    if (e <= 4) {
      s += '<p class="carre-chiffre"><strong>' + FQ.nombre(etat.semaine.milles) + ' milles</strong> cette semaine ; ' + FQ.nombre(v.cumulTraversee) + ' depuis ' + esc(t.route[0].nom) + '.</p>';
      var franchies = etat.escales.filter(function (x) { return x.atteinteLe && x.atteinteLe >= H.lundi(etat); });
      franchies.forEach(function (x) {
        var nom = t.route.filter(function (p) { return p.id === x.point; })[0].nom;
        s += '<p class="ligne-lue">' + picto('ancre', 18) + esc(H.maj(nom)) + ' ' + (x.tenueLe ? (/^îles|^Hébrides|^Féroé/.test(nom) ? 'franchies ' : 'franchie ') : 'en vue depuis ') + esc(D.joursLongs[FQ.jourSemaine(x.atteinteLe)]) +
          (x.tenueLe ? '' : (x.prevueLe ? ' ; escale prévue ' + esc(FQ.dateLongue(x.prevueLe)) : '')) + '.</p>';
      });
      if (!franchies.length && v.prochaineEscale) { s += '<p class="ligne-lue">' + esc(H.maj(v.prochaineEscale.nom)) + ' à ' + FQ.nombre(v.resteAvantEscale) + ' milles.</p>'; }
    } else {
      s += '<p class="carre-chiffre">Où en est-on ?</p><p class="ligne-lue">Tour de parole, sans chiffre. Semaine ' + v.semaineSurSix + ' sur ' + (t.route.length - 1) + ' : à l\u2019estime, ' + esc(v.positionEstimee ? v.positionEstimee.nom : '') + '.</p>';
    }
    s += '<p class="ligne-lue">' + (qui ? esc(qui.prenom) + (nav.length ? ', Navigateur,' : ', Bosco,') + ' fait le point.' : '') + '</p>';
    s += c.position ? '<p class="clos">' + picto('coche', 20) + 'Position reportée : une croix datée sur la route.</p>'
      : H.btn('Reporter la position', 'reporter_position', null, { classe: 'btn--principal', picto: 'navigateur' });
    if (e === 4) {
      s += '<div class="cartouche"><p><strong>L\u2019étape est-elle tenue ?</strong></p>' + (c.etapeJugee
        ? '<p class="clos">' + picto('coche', 20) + 'Jugé pour cette semaine.</p>'
        : '<div class="rangee">' + H.btn('Oui', 'juger_etape', 'oui', { classe: 'btn--principal' }) + H.btn('Pas encore', 'juger_etape', 'non') + '</div><p class="note">Tenue : le bateau avance d\u2019une étape entière. Pas encore : rien n\u2019est retiré.</p>') + '</div>';
    }
    s += '</div></div>';
    if (e === 2) {
      var m = ctx.acteur, fait = c.postes || [];
      s += '<section class="zone">' + H.titre('Les postes de la semaine', 'chacun cote les siens');
      s += '<p class="note">Ont coté : ' + (fait.length ? esc(fait.map(function (id) { return H.prenom(etat, id); }).join(', ')) : 'personne encore') + '.</p>';
      if (!m) { s += '<p class="note">Touche d\u2019abord ton portrait.</p>'; }
      else if (fait.indexOf(m.id) >= 0) { s += '<p class="clos">' + picto('coche', 20) + esc(m.prenom) + ' a coté son poste.</p>'; }
      else {
        var notes = ctx.ui.notes || {};
        s += '<div class="cotation">' + m.blocs.map(function (b, i) {
          return '<div class="cotation-ligne"><span><strong>' + esc(b.nom) + '</strong> <span class="note">' + esc(b.gestes.join(', ')) + '</span></span><span class="rangee">' +
            [[3, 'tenu'], [2, 'à moitié'], [1, 'pas tenu']].map(function (n) { return H.btn(n[1], 'note', i, { arg2: n[0], classe: 'btn--petit', presse: notes[i] === n[0] }); }).join('') + '</span></div>';
        }).join('') + '</div>' + H.btn('Coter mon poste', 'evaluer_postes', null, { classe: 'btn--principal' });
      }
      s += '</section>';
    }
    return s;
  }
  function temps2(ctx) {
    var etat = ctx.etat, v = ctx.vue;
    var mercis = etat.journal.filter(function (l) { return l.type === 'merci' && l.date >= H.lundi(etat); });
    var s = '<ol class="fanaux fanaux--carre">' + etat.semaine.fanaux.map(function (a, i) {
      return '<li class="fanal' + (a ? ' est-allume' : '') + '">' + picto('fanal', 30) + '<span class="fanal-jour">' + 'LMMJVSD'.charAt(i) + '</span></li>';
    }).join('') + '</ol>';
    s += '<p class="carre-chiffre">' + (v.fanaux ? V.enLettres(v.fanaux) + ' ' + (v.fanaux > 1 ? 'fanaux' : 'fanal') + ' sur sept.' : 'Pas de merci cette semaine. Cela arrive.') + '</p>';
    if (mercis.length) {
      s += '<div class="mercis">' + mercis.map(function (l) {
        return '<div class="objet merci">' + V.medaillon(FQ.membre(etat, l.a), 40) + '<div><p class="merci-a">À ' + esc(H.prenom(etat, l.a)) + '</p><p class="merci-texte">«\u00a0' + esc(l.texte) + '\u00a0»</p>' +
          '<p class="note">' + esc(H.prenom(etat, l.par)) + ', ' + esc(D.joursLongs[FQ.jourSemaine(l.date)]) + '</p></div></div>';
      }).join('') + '</div>';
    }
    if (etat.effacement >= 4) { s += '<div class="rangee">' + H.btn('Écrire un merci de la semaine', 'dialogue', 'merci', { picto: 'fanal' }) + '</div>'; }
    return s;
  }
  function temps3(ctx) {
    var etat = ctx.etat, e = etat.effacement, ouverts = etat.aVoir.filter(function (x) { return !x.decision; });
    var s = '<p class="note">Chacun parle une minute. À défaut d\u2019accord, le Bosco décide, pour une semaine.</p>';
    var tranches = etat.journal.filter(function (l) { return l.type === 'a_voir' && l.action === 'tranche' && l.date === etat.date; });
    tranches.forEach(function (l) {
      s += '<div class="cartouche a-voir a-voir--tranche"><p class="a-voir-texte">' + esc(l.texte) + '</p><p class="clos">' + picto('coche', 20) +
        { maintenu: 'Maintenu', retire: 'Retiré', adopte: 'Adopté', rejete: 'Rejeté' }[l.decision] + ' au carré, ce dimanche.</p></div>';
    });
    if (!ouverts.length) { s += H.vide(tranches.length ? 'Plus rien à voir.' : 'Rien à voir.'); }
    ouverts.forEach(function (x) {
      s += '<div class="cartouche a-voir"><p class="a-voir-texte">' + esc(x.texte) + '</p><p class="note">Ouvert ' + esc(H.jourDe(etat, x.ouvertLe)) +
        (x.regle ? ' — touche la règle : «\u00a0' + esc((FQ.regle(etat, x.regle) || {}).texte || '') + '\u00a0»' : '') + '</p><div class="rangee">' +
        (x.ligne ? H.btn('Maintenu', 'trancher', x.id, { arg2: 'maintenu', classe: 'btn--petit' }) + H.btn('Retiré', 'trancher', x.id, { arg2: 'retire', classe: 'btn--petit' })
          : H.btn('Adopté', 'trancher', x.id, { arg2: 'adopte', classe: 'btn--petit' }) + H.btn('Rejeté', 'trancher', x.id, { arg2: 'rejete', classe: 'btn--petit' })) +
        '</div></div>';
    });
    s += '<section class="zone">' + H.titre('Le Règlement de bord', 'il ne se change qu\u2019ici') + '<ol class="reglement">' + etat.reglement.map(function (r) {
      return '<li><span class="regle-texte">' + esc(r.texte) + '.</span> <span class="note">Réparation : ' + esc(r.reparation) + '.</span>' +
        r.amendements.map(function (a) { return '<span class="amendement">Amendement du ' + esc(FQ.dateCourte(a.date)) + ' : ' + esc(a.texte) + '</span>'; }).join('') + '</li>';
    }).join('') + '</ol>' + H.btn('Écrire la règle', 'dialogue', 'regle', { picto: 'plume' }) + '</section>';
    if (e <= 4) {
      s += '<section class="zone">' + H.titre('Défi et caps');
      var defi = etat.traversee.defi;
      if (defi) { s += '<p class="ligne-cap"><span>Défi : ' + esc(H.min(D.defis[defi.id])) + '</span>' + (defi.tenu ? H.etat('tenu', 'vert', 'coche') : H.btn('Tenu', 'cocher_defi', null, { classe: 'btn--petit' })) + '</p>'; }
      etat.membres.forEach(function (m) {
        if (!m.capPersonnel) { return; }
        s += '<p class="ligne-cap"><span>' + esc(m.prenom) + ' : ' + esc(H.min(D.caps[m.capPersonnel.id])) + '</span>' +
          (m.capPersonnel.tenu ? H.etat('tenu', 'vert', 'coche') : H.btn('Tenu', 'cocher_cap', m.id, { classe: 'btn--petit' })) + '</p>';
      });
      s += '</section>';
      s += '<p class="sous-lien"><button type="button" class="lien" data-action="dialogue" data-arg="alleger">Le jeu pèse ? Alléger : passer à l\u2019étape ' + (e + 1) + '</button></p>';
    }
    return s;
  }
  function ordreDesFonds(etat, v) {
    var ordre = FQ.ordreBosco(etat), k = ordre.indexOf(v.prochainBosco);
    return k < 0 ? ordre : ordre.slice(k).concat(ordre.slice(0, k));
  }
  function temps4(ctx) {
    var etat = ctx.etat, v = ctx.vue, c = etat.semaine.carre || { fonds: [] };
    var ordre = ordreDesFonds(etat, v), tour = null, s = '<ul class="tours">';
    ordre.forEach(function (id) {
      var m = FQ.membre(etat, id), fait = (c.fonds || []).indexOf(id) >= 0, absent = !FQ.estPresent(etat, id);
      if (!tour && !fait && !absent) { tour = m; }
      s += '<li class="' + (tour && tour.id === id ? 'est-au-tour' : '') + '">' + V.medaillon(m, 36, { absent: absent }) + '<span><strong>' + esc(m.prenom) + '</strong> — ' + esc(H.min(D.manoeuvres[m.fond].nom)) + '</span>' +
        (fait ? H.etat('choisi', 'vert', 'coche') : (absent ? H.etat('choisira en rentrant', 'gris') : (tour && tour.id === id ? H.etat('à son tour', 'neutre') : ''))) + '</li>';
    });
    s += '</ul>';
    if (!tour) { return s + '<p class="clos">' + picto('coche', 20) + 'Chacun a sa manœuvre de fond pour la semaine.</p>'; }
    s += '<p class="carre-chiffre">À ' + esc(tour.prenom) + ' de choisir.</p>';
    s += '<div class="rangee">' + H.btn('Je garde la mienne : ' + esc(H.min(D.manoeuvres[tour.fond].nom)), 'choisir_fond', tour.fond, { arg2: tour.id, classe: 'btn--principal' }) + '</div>';
    var rang = D.tailles.indexOf(tour.taille);
    s += '<div class="tableau">' + etat.reglages.tableau.filter(function (id) {
      var prise = etat.membres.some(function (x) { return x.id !== tour.id && x.fond === id; });
      return !prise && id !== tour.fond && D.tailles.indexOf(D.manoeuvres[id].taille) >= rang - 1;
    }).map(function (id) {
      var d = D.manoeuvres[id];
      return '<button type="button" class="manoeuvre manoeuvre--libre" data-action="choisir_fond" data-arg="' + id + '" data-arg2="' + tour.id + '"><span class="manoeuvre-nom">' + esc(d.nom) + '</span>' +
        '<span class="manoeuvre-duree">' + esc(d.taille + ' · ' + d.duree) + '</span></button>';
    }).join('') + '</div>';
    return s;
  }
  function temps5(ctx) {
    var etat = ctx.etat, c = etat.semaine.carre || {}, t = etat.traversee;
    var x = etat.escales.filter(function (y) { return !y.choix && !y.tenueLe; })[0];
    if (!x) { return H.vide('Toutes les escales à venir sont choisies.') + listeEscales(ctx); }
    var nom = t.route.filter(function (p) { return p.id === x.point; })[0].nom, nav = navigateurs(etat);
    var s = '<p class="carre-chiffre">' + esc(H.maj(nom)) + ' : que fera-t-on à l\u2019escale ?</p>';
    if (x.propositions && x.propositions.length === 3) {
      s += '<p class="note">Vote à main levée, puis une touche.</p><div class="propositions">' + x.propositions.map(function (id) {
        return '<button type="button" class="objet proposition" data-action="choisir_escale" data-arg="' + x.point + '" data-arg2="' + id + '">' + picto('ancre', 22) + '<span>' + esc(D.escales[id]) + '</span></button>';
      }).join('') + '</div>';
      return s;
    }
    if (nav.length && !c.position && etat.effacement <= 4) { s += '<p class="ligne-lue">Pas de position reportée, pas de propositions : le Bosco propose.</p>'; }
    else { s += '<p class="ligne-lue">' + (nav.length ? esc(nav[0].prenom) + ', Navigateur, compose trois propositions.' : 'Le Bosco compose trois propositions.') + '</p>'; }
    var choisies = ctx.ui.propositions || [];
    s += '<div class="tableau tableau--escales">' + Object.keys(D.escales).filter(function (id) { return id !== 'E10'; }).map(function (id) {
      var on = choisies.indexOf(id) >= 0;
      return '<button type="button" class="manoeuvre' + (on ? ' est-choisie' : '') + '" data-action="proposition" data-arg="' + id + '" aria-pressed="' + on + '"><span class="manoeuvre-nom">' + esc(D.escales[id]) + '</span>' +
        (on ? H.etat('proposée', 'vert', 'coche') : '') + '</button>';
    }).join('') + '</div>';
    s += '<div class="rangee">' + H.btn('Proposer ces trois escales', 'proposer_escales', x.point, { classe: 'btn--principal' }) + '<span class="note">' + choisies.length + ' sur 3</span></div>';
    return s;
  }
  function temps6(ctx) {
    var etat = ctx.etat, v = ctx.vue, e = etat.effacement, s = '';
    var ancien = FQ.membre(etat, v.bosco), nouveau = FQ.membre(etat, v.prochainBosco);
    s += '<div class="passation">' + V.medaillon(ancien, 64) + '<span class="passation-fleche">' + picto('sifflet', 40) + '</span>' + V.medaillon(nouveau, 64) + '</div>';
    s += '<p class="carre-chiffre">' + esc(ancien.prenom) + ' passe le sifflet à ' + esc(nouveau.prenom) + '.</p>';
    var vacants = FQ.rolesVacants(etat);
    if (nouveau.statut === 'marin' && vacants.length === 1) { s += '<p class="ligne-lue">' + esc(nouveau.prenom) + ' tiendra aussi le rôle vacant : ' + esc(D.roles[vacants[0]].nom) + ', avec ses deux pouvoirs.</p>'; }
    else if (nouveau.statut === 'marin' && vacants.length > 1) { s += '<p class="ligne-lue">' + esc(nouveau.prenom) + ' choisira lundi son second rôle parmi les rôles vacants.</p>'; }
    if (etat.semaine.carreTenu && !v.carreOuvert) { s += '<p class="clos">' + picto('coche', 20) + 'Bon vent. À dimanche.</p>'; }
    else {
      if (e === 4 || e === 5) {
        var ms = etat.semaine.meteoSuivante;
        s += ms && ms.carte ? '<div class="objet carte-meteo"><p class="carte-meteo-nom">' + esc(D.meteo[ms.carte].nom) + '</p><p class="carte-meteo-texte">' + esc(D.meteo[ms.carte].texte) + '</p><p class="carte-meteo-jour">La semaine qui vient</p></div>'
          : '<div class="rangee">' + H.btn('Tirer la carte de la semaine qui vient', 'tirer_meteo', null, { picto: 'barometre' }) + '</div>';
      }
      s += '<div class="rangee">' + H.btn('Passer le sifflet', 'passer_le_sifflet', null, { classe: 'btn--principal', picto: 'sifflet' }) + '</div>';
      if (e === 5) { s += '<p class="sous-lien"><button type="button" class="lien" data-action="dialogue" data-arg="desarmer">Dernier carré de l\u2019année : voter ce que l\u2019on garde</button></p>'; }
    }
    return s;
  }
  function listeEscales(ctx) {
    var etat = ctx.etat, t = etat.traversee, v = ctx.vue, sans = etat.effacement >= 5;
    return '<ul class="escales">' + etat.escales.map(function (x, i) {
      var p = t.route[i + 1], etatTxt;
      if (x.tenueLe) { etatTxt = 'tenue le ' + FQ.dateLongue(x.tenueLe, true) + (x.choix ? ' : ' + H.escale(x.choix) : ''); }
      else if (x.prevueLe) { etatTxt = 'prévue ' + (Math.abs((new Date(x.prevueLe) - new Date(etat.date)) / 86400000) < 7 ? D.joursLongs[FQ.jourSemaine(x.prevueLe)] : 'le ' + FQ.dateLongue(x.prevueLe, true)) + (x.choix ? ' : ' + H.escale(x.choix) : ''); }
      else { etatTxt = (sans ? 'à venir' : 'à ' + FQ.nombre(Math.max(0, p.seuil - v.cumulTraversee)) + ' milles') + (x.choix ? ' — ' + H.escale(x.choix) : ' — à choisir au carré'); }
      return '<li class="' + (x.tenueLe ? 'est-tenue' : '') + '">' + picto(x.tenueLe ? 'ancre_pleine' : 'ancre', 20) + '<span><strong>' + esc(H.maj(p.nom)) + '</strong>' +
        (sans ? '' : ' <span class="seuil">' + FQ.nombre(p.seuil) + '</span>') + '<br><span class="note">' + esc(etatTxt) + '</span></span></li>';
    }).join('') + '</ul>';
  }
  E.carre = function (ctx) {
    var etat = ctx.etat, v = ctx.vue, ui = ctx.ui, e = etat.effacement;
    if (etat.mode === 'desarme') {
      var d = etat.desarmement || { garde: [], abandonne: [] };
      return '<div class="carre"><header class="carre-tete"><p class="etiq">Le dernier carré</p><h1>Ce que l\u2019on garde</h1><p class="note">Voté ' + esc(FQ.dateLongue(d.date || etat.date)) + '.</p></header>' +
        '<div class="garde-colonnes garde-colonnes--clair"><div><h2>On garde</h2><ul>' + d.garde.map(function (x) { return '<li>' + picto('coche', 18) + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div><h2>On laisse</h2><ul>' + d.abandonne.map(function (x) { return '<li>' + picto('croix', 18) + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
        '<p class="ligne-lue">Le carré continue, deux dimanches par mois, sans tablette.</p></div>';
    }
    if (etat.mode === 'carenage') { return '<div class="carre"><p class="ligne-lue">Grand carénage : pas de carré avant septembre.</p></div>'; }
    var dimanche = FQ.jourSemaine(etat.date) === 6;
    if (!v.carreOuvert && !etat.semaine.carreTenu) {
      var s0 = '<div class="carre carre--porte"><header class="carre-tete">' + picto('carre', 40) + '<h1>' + (dimanche ? 'C\u2019est dimanche : le carré se tient à 18 heures.' : 'Le carré se tient dimanche à 18 heures.') + '</h1>' +
        '<p class="note">Six temps, quinze minutes, tout l\u2019équipage autour de la table.</p></header>' + ordreDuJour(ctx);
      s0 += dimanche ? '<div class="rangee">' + H.btn('Ouvrir le carré', 'ouvrir_carre', null, { classe: 'btn--principal', picto: 'carre' }) + '</div>'
        : '<p class="sous-lien"><button type="button" class="lien" data-action="ouvrir_carre">Tenir le carré maintenant</button></p>';
      return s0 + '</div>';
    }
    var n = ui.temps === undefined || ui.temps === null ? 1 : ui.temps;
    if (v.questionMouillage) { n = 0; }
    var s = '<div class="carre"><ol class="frise" aria-label="Les six temps du carré">';
    for (var i = 1; i <= 6; i++) {
      s += '<li class="' + (i === n ? 'est-courant' : (i < n ? 'est-passe' : '')) + '"><button type="button" data-action="temps" data-arg="' + i + '"' + (i === n ? ' aria-current="step"' : '') + '>' +
        '<span class="frise-n">' + i + '</span><span class="frise-nom">' + esc(TEMPS[i][0]) + '</span><span class="frise-duree">' + TEMPS[i][1] + ' min</span></button></li>';
    }
    s += '</ol>';
    s += '<p class="frise-courte">' + (n ? 'Temps ' + n + ' sur 6' : 'Avant le temps 1') + '</p>';
    if (n === 0) { s += tempsQuestion(ctx); }
    else {
      s += '<section class="temps"><header class="temps-tete"><h1>' + esc(TEMPS[n][0]) + '</h1><p class="minuteur" aria-live="off">' + picto('sablier', 18) +
        '<span id="minuteur">0:00</span> sur ' + TEMPS[n][1] + ' min<span class="note"> — simple repère</span></p></header>';
      s += [null, temps1, temps2, temps3, temps4, temps5, temps6][n](ctx);
      s += '</section>';
    }
    s += '<div class="carre-pied">' + (n > 1 ? H.btn('Temps précédent', 'temps', n - 1) : '') + (n < 6 ? H.btn('Temps suivant', 'temps', n + 1, { classe: n === 0 && v.questionMouillage ? '' : 'btn--principal' }) : '') + '</div>';
    return s + '</div>';
  };

  /* ------------------------------------------------------------------ la Carte */
  function etatSouvenir(etat, n) {
    var s = FQ.cloner(etat), r = D.routes[n];
    s.traversee = { numero: n, nom: r.nom, carte: r.carte, etape: etat.traversee.etape, departCumul: 0, debut: etat.date, arriveeLe: etat.date, ordreChoix: [],
      route: r.points.map(function (p, i) { return { id: p.id, nom: p.nom, seuil: i * etat.traversee.etape }; }) };
    s.escales = r.points.slice(1).map(function (p) { return { point: p.id, propositions: [], choix: null, atteinteLe: etat.date, prevueLe: etat.date, tenueLe: etat.date }; });
    s.historique = [];
    return s;
  }
  E.carte = function (ctx) {
    var etat = ctx.etat, t = etat.traversee, desarme = etat.mode === 'desarme', vueN = desarme ? (ctx.ui.traverseeVue || t.numero) : t.numero;
    var s = '<div class="page-carte"><div class="carte-grande"><div class="cadre-carte">' +
      (desarme ? C.dessiner(etatSouvenir(etat, vueN), { id: 'carte-grande', grand: true, sansBateau: true }) : C.dessiner(etat, { id: 'carte-grande', grand: true })) + '</div>';
    if (desarme) {
      s += '<div class="rangee rangee--routes">' + [1, 2, 3, 4, 5].map(function (n) { return H.btn(n + ' — ' + esc(D.routes[n].nom), 'traversee_vue', n, { classe: 'btn--petit', presse: n === vueN }); }).join('') + '</div>' +
        '<p class="note">Les cinq routes de l\u2019année, en souvenir.</p>';
    } else if (etat.historique.some(function (h) { return (h.traversee || 1) === t.numero; })) {
      var croix = etat.historique.filter(function (h) { return (h.traversee || 1) === t.numero; }), der = croix[croix.length - 1];
      s += '<p class="note">Une croix par dimanche. Touche une croix pour relire le point de la semaine. Dernière croix : ' + esc(FQ.dateCourte(der.date)) +
        (etat.effacement >= 5 ? '' : ' — ' + FQ.nombre(der.milles) + ' milles cette semaine-là') + '.</p>';
    }
    s += '</div><div class="carte-cote">';
    if (!desarme) {
      s += '<section class="zone">' + H.titre('Escales') + listeEscales(ctx) + '</section>';
      s += '<section class="zone">' + H.titre('Défi et caps');
      if (t.defi) { s += '<p class="ligne-cap"><span>Défi : ' + esc(H.min(D.defis[t.defi.id])) + '</span>' + H.etat(t.defi.tenu ? 'tenu' : 'en route', t.defi.tenu ? 'vert' : 'neutre', t.defi.tenu ? 'coche' : null) + '</p>'; }
      etat.membres.forEach(function (m) {
        if (m.capPersonnel) { s += '<p class="ligne-cap"><span>' + esc(m.prenom) + ' : ' + esc(H.min(D.caps[m.capPersonnel.id])) + '</span>' + H.etat(m.capPersonnel.tenu ? 'tenu' : 'en route', m.capPersonnel.tenu ? 'vert' : 'neutre', m.capPersonnel.tenu ? 'coche' : null) + '</p>'; }
      });
      s += '</section>';
    }
    s += '<section class="zone">' + H.titre('Les traversées de l\u2019année') + '<ol class="traversees">' + D.calendrier.map(function (c) {
      var courante = c.traversee === t.numero && !desarme;
      return '<li class="' + (courante ? 'est-courante' : '') + (c.traversee ? '' : ' est-pause') + '"><span class="traversee-nom">' + esc(c.periode) + '</span><span class="note">' + esc(c.dates) +
        (c.etape ? ' — étape d\u2019effacement ' + c.etape : '') + (c.note ? ' (' + esc(c.note) + ')' : '') + '</span>' +
        (c.traversee ? '<span class="note">' + esc(D.routes[c.traversee].de + ' → ' + D.routes[c.traversee].a) + '</span>' : '') + '</li>';
    }).join('') + '</ol>';
    s += '<p class="etiq">Galons</p><ul class="galons">' + etat.membres.map(function (m) {
      return '<li>' + V.medaillon(m, 30) + '<span>' + esc(m.prenom) + ' : ' + (m.galons.length ? m.galons.map(function (g) { return '<span class="galon">' + picto(g.role, 15) + esc(D.roles[g.role].nom) + '</span>'; }).join(' ') : '<span class="note">aucun encore</span>') + '</span></li>';
    }).join('') + '</ul></section>';
    return s + '</div></div>';
  };
  E.listeEscales = listeEscales;

  /* ------------------------------------------------------------------ l'Armement */
  E.armement = function (ctx) {
    var etat = ctx.etat, m = ctx.acteur, ui = ctx.ui, e = etat.effacement, t = etat.traversee;
    var ouvert = (m && m.adulte) || ui.adulteACote;
    if (!ouvert) {
      var s0 = '<div class="armement"><div class="cartouche invite">' + picto('armement', 36) + '<p class="invite-texte">L\u2019Armement s\u2019ouvre avec un adulte.</p>' +
        H.portraits(ctx, 'acteur', etat.membres.filter(function (x) { return !x.adulte; }).map(function (x) { return x.id; }), null);
      if (m && !m.adulte) { s0 += '<p class="sous-lien"><button type="button" class="lien" data-action="adulte_a_cote">Un adulte est à côté de moi</button></p>'; }
      return s0 + '</div></div>';
    }
    var jm = FQ.joursDeMarin(etat.membres, etat.presence, etat.reglages), jmTxt = String(Math.round(jm * 10) / 10).replace('.', ',');
    var brut = Math.round(jm * etat.reglages.milleParJourDeMarin * 10) / 10;
    var s = '<div class="armement">';
    s += '<section class="zone">' + H.titre('Le bateau') + '<dl class="fiche fiche--large"><dt>Nom</dt><dd><em>' + esc(etat.bateau.nom) + '</em></dd><dt>Port d\u2019attache</dt><dd>' + esc(etat.bateau.portAttache) + '</dd>' +
      '<dt>Traversée</dt><dd>' + t.numero + ' — ' + esc(t.nom) + ' : ' + esc(t.route[0].nom) + ' → ' + esc(t.route[t.route.length - 1].nom) + '</dd>' +
      '<dt>Étape</dt><dd>' + t.etape + ' milles <span class="note">(' + jmTxt + ' jours de marin × ' + etat.reglages.milleParJourDeMarin + ' = ' + String(brut).replace('.', ',') + ', soit ' + FQ.calculerEtape(etat.membres, etat.presence, etat.reglages) + ' milles ; une manœuvre vaut ' + etat.reglages.milleParManoeuvre + ' milles)</span></dd></dl></section>';
    /* équipage et présence */
    s += '<section class="zone">' + H.titre('L\u2019équipage', 'présence de la semaine : décocher déclare une absence') + '<div class="defile"><table class="presence"><thead><tr><th scope="col">Marin</th><th scope="col">Âge, taille</th><th scope="col">Rôle</th>' +
      D.joursCourts.map(function (j) { return '<th scope="col">' + esc(j) + '</th>'; }).join('') + '</tr></thead><tbody>' + etat.membres.map(function (x) {
        var cases = '';
        for (var j = 0; j < 7; j++) {
          var d = FQ.plusJours(H.lundi(etat), j), la = FQ.estPresent(etat, x.id, d), passe = d < etat.date;
          cases += '<td><input type="checkbox" class="case" data-action="absence" data-arg="' + x.id + '" data-arg2="' + d + '"' + (la ? ' checked' : '') + (passe || !la ? ' disabled' : '') +
            ' aria-label="' + esc(x.prenom + ', ' + D.joursLongs[j] + (la ? ' : à bord' : ' : en déplacement')) + '"></td>';
        }
        return '<tr><th scope="row">' + V.medaillon(x, 28) + ' ' + esc(x.prenom) + '</th><td>' + FQ.age(x.naissance, etat.date) + ' ans, ' + esc(x.taille) + '</td><td>' + esc(H.roles(etat, x.id)) + '</td>' + cases + '</tr>';
      }).join('') + '</tbody></table></div></section>';
    /* postes */
    s += '<section class="zone">' + H.titre('Les postes', 'trois blocs par marin') + '<div class="postes-tous">' + etat.membres.map(function (x) {
      return '<div><p><strong>' + esc(x.prenom) + '</strong></p><ul>' + x.blocs.map(function (b) { return '<li><span class="etiq">' + esc(b.nom.replace('Poste ', '')) + '</span> ' + esc(b.gestes.join(', ')) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div></section>';
    /* tableau */
    s += '<section class="zone">' + H.titre('Le tableau', 'les manœuvres que la maison compte') + '<ul class="cases-tableau">' + Object.keys(D.manoeuvres).map(function (id) {
      var d = D.manoeuvres[id], on = etat.reglages.tableau.indexOf(id) >= 0;
      return '<li><label><input type="checkbox" class="case" data-action="tableau" data-arg="' + id + '"' + (on ? ' checked' : '') + '> <span>' + esc(d.nom) + ' <span class="note">' + esc(d.taille + ', ' + d.duree) + '</span></span></label></li>';
    }).join('') + '</ul></section>';
    /* règlement */
    s += '<section class="zone">' + H.titre('Le Règlement') + '<p class="note">Le Règlement ne se change qu\u2019au carré.</p><ol class="reglement">' + etat.reglement.map(function (r) {
      return '<li><span class="regle-texte">' + esc(r.texte) + '.</span> <span class="note">Pour : ' + esc(r.qui) + '. Réparation : ' + esc(r.reparation) + '.</span>' +
        r.amendements.map(function (a) { return '<span class="amendement">Amendement du ' + esc(FQ.dateCourte(a.date)) + ' : ' + esc(a.texte) + '</span>'; }).join('') + '</li>';
    }).join('') + '</ol></section>';
    /* console, rythme */
    s += '<section class="zone">' + H.titre('La console et le rythme') + '<dl class="fiche fiche--large"><dt>Console</dt><dd>' + etat.reglages.console.semaine + ' minutes en semaine, ' + etat.reglages.console.weekend + ' le week-end, au sablier</dd>' +
      '<dt>Carré</dt><dd>le dimanche à 18 heures</dd><dt>Point du soir</dt><dd>en ' + esc(etat.reglages.pointDuSoir) + '</dd>' +
      '<dt>Notifications</dt><dd>aucune : le bord ne sonne pas et ne rappelle rien</dd></dl></section>';
    /* paquet météo */
    var cartes = etat.paquet.pioche.concat(etat.paquet.jouees);
    s += '<section class="zone">' + H.titre('Le paquet Météo', V.pluriel(cartes.length, 'carte', 'cartes')) + '<div class="paquet">' + cartes.map(function (id) {
      var d = D.meteo[id], jouee = etat.paquet.jouees.indexOf(id) >= 0;
      return '<div class="objet carte-meteo carte-meteo--petite' + (jouee ? ' est-jouee' : '') + '"><p class="carte-meteo-nom">' + esc(d.nom) + '</p><p class="carte-meteo-texte">' + esc(d.texte) + '</p>' +
        (jouee ? '<p class="carte-meteo-jour">déjà jouée</p>' : '') + '</div>';
    }).join('') + '</div></section>';
    /* effacement */
    s += '<section class="zone">' + H.titre(etat.mode === 'desarme' ? 'L\u2019effacement — mode journal' : 'L\u2019effacement', 'le jeu est fait pour disparaître') +
      '<div class="defile"><table class="effacement"><thead><tr><th scope="col">Étape</th><th scope="col">Prévue</th><th scope="col">Poste</th><th scope="col">Quart</th><th scope="col">Souffle</th><th scope="col">Tablette</th></tr></thead><tbody>' +
      D.effacement.slice(1).map(function (x) {
        return '<tr class="' + (x.etape === e ? 'est-courante' : '') + '"><th scope="row">' + x.etape + ' — ' + esc(x.nom) + (x.etape === e ? ' <span class="etat etat--vert">en cours</span>' : '') + '</th><td>' + esc(x.prevue) + '</td><td>' +
          esc(x.poste) + '</td><td>' + esc(x.quart) + '</td><td>' + esc(x.souffle) + '</td><td>' + esc(x.tablette) + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="note">L\u2019allègement se décide au carré.</p></section>';
    /* variantes */
    s += '<section class="zone">' + H.titre('Hors de la tablette') + '<div class="rangee">' + H.btn('Voir le tableau de liège', 'dialogue', 'liege', { picto: 'manoeuvres' }) +
      H.btn(etat.livreImprime ? 'Revoir le Livre imprimé' : 'Imprimer le Livre de bord', etat.livreImprime ? 'dialogue' : 'imprimer', etat.livreImprime ? 'livre_imprime' : null, { picto: 'livre' }) + '</div>' +
      '<p class="note">Tous deux sont simulés dans ce démonstrateur.</p></section>';
    s += '<section class="zone">' + H.titre('Un autre équipage') + '<div class="rangee">' + (etat.famille === 'garnier'
      ? H.btn('Revenir au <em>Narval</em> (les Morel)', 'famille', 'morel')
      : H.btn('Voir <em>Le Poulpe</em> (Élodie et Tom)', 'famille', 'garnier')) + '</div><p class="note">Charge l\u2019autre famille en mode Libre, au soir de son armement.</p></section>';
    return s + '</div>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
