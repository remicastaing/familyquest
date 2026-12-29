/*
 * Le Comptoir — les dialogues, dans la page (jamais alert, confirm ni prompt).
 * Un dialogue lit A.dialogue (son état provisoire) et l'état du moteur.
 */
(function (racine) {
  'use strict';
  var CU = racine.CU, A = CU.A, C = CU.C, I = CU.I, CAT = CU.CAT, dt = CU.dt;
  var h = CU.h, M = CU.M, prenom = CU.prenom, de = CU.de, pluriel = CU.pluriel, btn = CU.btn, G = CU.dialogues, X = CU.actions;

  function titre(t, sous) { return '<h2 id="dialogue-titre" class="dialogue__titre">' + h(t) + '</h2>' + (sous ? '<p class="dialogue__sous">' + sous + '</p>' : ''); }
  function gestes(s) { return '<div class="dialogue__gestes">' + s + '</div>'; }
  function fermerBtn(texte) { return btn('fermer', texte || 'Fermer'); }
  function bascule(tab, id, max) {
    var i = tab.indexOf(id);
    if (i >= 0) { tab.splice(i, 1); } else { if (max && tab.length >= max) { tab.shift(); } tab.push(id); }
  }
  function D() { return A.dialogue || {}; }

  /* ---------------------------------------------------------------- */
  /* Le sablier                                                       */
  /* ---------------------------------------------------------------- */
  G.sablier = function (d) {
    var e = A.etat, qui = d.qui, m = C.minutesDuJour(e, qui), session = d.session || 0, s;
    s = titre('Sablier ' + de(qui));
    if (!m) { return s + '<p>Pas de budget d\u2019écran à gérer aujourd\u2019hui.</p>' + gestes(fermerBtn()); }
    var utilise = m.utilise + session, niveau = m.total <= 0 ? 4 : (utilise >= m.total ? 4 : (utilise / m.total >= 0.66 ? 3 : (utilise / m.total >= 0.33 ? 2 : (utilise > 0 ? 1 : 0))));
    s += '<div class="sablier-zone"><div class="sablier-zone__dessin">' + I.sablier(niveau, { hauteur: 170 }) + '</div><div class="sablier-zone__texte">' +
      '<p class="sablier-zone__budget"><span class="compteur compteur--sable">' + m.disponible + '</span> min' +
      (m.debit > 0 ? ' <small>(' + m.debit + ' retirées hier)</small>' : '') + (m.report > 0 ? ' <small>+ ' + m.report + ' de report</small>' : '') + '</p>';
    if (session > 0) {
      s += '<p class="sablier-zone__cours">Le sablier tourne : <span class="chiffre">' + session + '</span> min' + (m.utilise ? ' (déjà <span class="chiffre">' + m.utilise + '</span> aujourd\u2019hui)' : '') + '.</p>';
      if (utilise >= m.total) { s += '<p class="sablier-zone__sonne">Il sonne.</p>'; }
    } else if (m.utilise > 0) {
      s += '<p class="sablier-zone__resultat">' + m.utilise + ' minutes. ' + (m.depassement > 0
        ? (m.leve ? 'Règle levée aujourd\u2019hui\u00a0: rien n\u2019est retiré.' : m.depassement + ' de trop' + (m.resteDemain != null ? '\u00a0: demain, il t\u2019en reste ' + m.resteDemain + '.' : '.'))
        : 'Il t\u2019en reste ' + m.reste + ' aujourd\u2019hui.') + '</p>';
    } else {
      s += '<p>Pas encore lancé aujourd\u2019hui.</p>';
    }
    if (m.facultatif) { s += '<p class="dialogue__note">Depuis juillet, le sablier est facultatif : le budget est écrit.</p>'; }
    s += '<p class="dialogue__note">' + CU.simule('simulé dans ce démonstrateur : le temps avance quand on touche') + '</p></div></div>';
    s += gestes(btn('sablier-plus', '+ 5 min', { n: 5 }, 'btn--sable') + btn('sablier-plus', '+ 15 min', { n: 15 }, 'btn--sable') +
      btn('sablier-sonne', 'Il sonne', {}, 'btn--sable') + btn('sablier-arreter', 'Arrêter', {}, 'btn--plein') + fermerBtn());
    return s;
  };
  X['sablier-plus'] = function (d) {
    if (!CU.exiger()) { return; }
    D().session = (D().session || 0) + (+d.n); CU.rendre();
  };
  X['sablier-sonne'] = function () {
    if (!CU.exiger()) { return; }
    var m = C.minutesDuJour(A.etat, D().qui);
    if (m) { D().session = Math.max(D().session || 0, m.total - m.utilise, 1); }
    CU.rendre();
  };
  X['sablier-arreter'] = function () {
    var par = CU.exiger(), d = D(); if (!par) { return; }
    if (!d.session) { CU.dire('Le sablier n\u2019a pas tourné : « + 5 min » le fait avancer.', 'note'); CU.rendre(); return; }
    CU.emettre({ type: 'ECRAN_UTILISE', qui: d.qui, minutes: d.session, lancePar: par }, { ensuite: function () { d.session = 0; } });
  };

  /* ---------------------------------------------------------------- */
  /* La Trêve                                                         */
  /* ---------------------------------------------------------------- */
  G.treve = function (d) {
    var e = A.etat, ouverte = null, s;
    e.treves.forEach(function (t) { if (!t.reparation) { ouverte = t; } });
    if (!ouverte) {
      d.entre = d.entre || [];
      s = titre('Trêve', 'On ne tape pas et on n\u2019insulte pas : on dit « Trêve ». N\u2019importe qui peut la dire, pour soi ou pour deux autres.');
      s += '<p class="champ__titre">Qui ? Deux cachets.</p><div class="cachets">' + C.presents(e).map(function (id) {
        return CU.cachetBtn(id, 'treve-qui', {}, { presse: d.entre.indexOf(id) >= 0 });
      }).join('') + '</div>';
      s += '<label class="champ__titre" for="treve-objet">L\u2019objet posé (s\u2019il y en a un)</label><input id="treve-objet" class="champ" type="text" maxlength="60" data-champ="treve-objet" value="' + h(CU.valeur('treve-objet')) + '">';
      return s + gestes(btn('treve-dire', I.picto('cloche', 22) + '<span>Trêve</span>', {}, 'btn--plein btn--icone') + fermerBtn('Annuler'));
    }
    s = titre('Trêve entre ' + prenom(ouverte.entre[0]) + ' et ' + prenom(ouverte.entre[1]), ouverte.objet ? 'Objet posé : ' + h(ouverte.objet) + '.' : '');
    if (!d.passe) {
      s += '<div class="sablier-zone"><div class="sablier-zone__dessin">' + I.sablier(1, { hauteur: 130 }) + '</div><div class="sablier-zone__texte"><p>Dix minutes, chacun de son côté. Personne ne gagne ni ne perd rien.</p>' +
        '<p class="dialogue__note">' + CU.simule() + '</p></div></div>';
      return s + gestes(btn('treve-passe', 'Dix minutes passées — simulé', {}, 'btn--plein') + fermerBtn('Plus tard'));
    }
    s += '<p><b>Une phrase chacun.</b> Puis une réparation, choisie dans la liste par celui qui répare.</p><p class="champ__titre">Qui répare ?</p><div class="cachets">' +
      ouverte.entre.map(function (id) { return CU.cachetBtn(id, 'treve-par', {}, { presse: d.par === id }); }).join('') + '</div><ol class="reparations">';
    Object.keys(CAT.reparations).forEach(function (id) {
      s += '<li>' + btn('treve-clore', h(CAT.reparations[id]), { r: id }, 'btn--ligne') + '</li>';
    });
    return s + '</ol>' + gestes(fermerBtn('Plus tard'));
  };
  X['treve-qui'] = function (d) { var x = D(); x.entre = x.entre || []; bascule(x.entre, d.id, 2); CU.rendre(); };
  X['treve-dire'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'TREVE_DITE', par: par, entre: (D().entre || []).slice(), objet: CU.valeur('treve-objet') }, { ensuite: function () { CU.champ('treve-objet', ''); } });
  };
  X['treve-passe'] = function () { D().passe = true; CU.rendre(); };
  X['treve-par'] = function (d) { D().par = d.id; CU.rendre(); };
  X['treve-clore'] = function (d) {
    var x = D();
    if (!x.par) { CU.dire('Qui répare ? Touche un des deux cachets.'); CU.rendre(); return; }
    if (CU.emettre({ type: 'TREVE_CLOSE', reparationPar: x.par, reparation: d.r }, { silencieux: true })) {
      A.dialogue = null; CU.dire('Réparation inscrite au Journal. Ni gain ni perte.', 'note');
    }
    CU.rendre();
  };

  /* ---------------------------------------------------------------- */
  /* La levée, « à voir dimanche », le résumé du jour                 */
  /* ---------------------------------------------------------------- */
  G.levee = function (d) {
    var e = A.etat, s = titre('Déclarer une levée', 'Lever une règle de maison, cela arrive. Cela se déclare, au nom de l\u2019adulte.'), q, rang;
    if (!CU.estAdulte(A.qui)) { return s + '<p>' + h(C.texteRefus(e, { raison: 'LEVEE_ADULTE' })) + ' Touche un cachet d\u2019adulte.</p>' + gestes(fermerBtn()); }
    d.pour = d.pour || [];
    q = C.quotaLevees(e, A.qui); rang = q.faites + 1;
    s += '<p class="champ__titre">Quelle règle ?</p><div class="choix">' + e.reglesMaison.map(function (r) {
      return '<button type="button" class="btn btn--ligne" data-a="levee-regle" data-id="' + r.id + '" aria-pressed="' + (d.regle === r.id) + '">' + h(r.texte) + '</button>';
    }).join('') + '</div><p class="champ__titre">Pour qui ?</p><div class="cachets">' + C.presents(e).map(function (id) {
      return CU.cachetBtn(id, 'levee-pour', {}, { presse: d.pour.indexOf(id) >= 0, taille: 40 });
    }).join('') + '</div>';
    s += '<p class="levee-quota' + (q.prochaineHorsQuota ? ' levee-quota--hors' : '') + '">' + (q.prochaineHorsQuota ? CU.tampon('Hors quota', 'rouge') + ' Elle sera inscrite au nom ' + h(de(A.qui)) + '.'
      : (rang === 1 ? '1ʳᵉ' : rang + 'ᵉ') + ' levée de ' + h(q.mois) + ' sur ' + q.quota + '.') + '</p>';
    return s + gestes(btn('levee-declarer', 'Déclarer la levée', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['levee-regle'] = function (d) { D().regle = d.id; CU.rendre(); };
  X['levee-pour'] = function (d) { var x = D(); x.pour = x.pour || []; bascule(x.pour, d.id); CU.rendre(); };
  X['levee-declarer'] = function () {
    var par = CU.exiger(), x = D(); if (!par) { return; }
    if (!x.regle) { CU.dire('Quelle règle ? Touche-la d\u2019abord.'); CU.rendre(); return; }
    CU.emettre({ type: 'LEVEE_DECLAREE', adulte: par, regle: x.regle, pour: (x.pour || []).slice(), par: par }, { ensuite: function () { A.dialogue = null; A.ecran = 'journal'; A.onglet.journal = 'levees'; } });
  };

  G.avoir = function () {
    var s = titre('À voir dimanche', '« ' + h(CAT.phrases.PH01.phrase) + ' » Une ligne suffit ; elle sera lue au Marché.');
    s += '<label class="champ__titre" for="avoir-texte">Le point à voir</label><input id="avoir-texte" class="champ" type="text" maxlength="100" data-champ="avoir" value="' + h(CU.valeur('avoir')) + '">';
    return s + gestes(btn('avoir-noter', 'Noter pour dimanche', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['avoir-noter'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'A_VOIR_DIMANCHE', sujet: CU.valeur('avoir'), par: par }, { ensuite: function () { CU.champ('avoir', ''); A.dialogue = null; CU.dire('Noté. Ce sera lu dimanche, au sixième temps du Marché.', 'note'); } });
  };

  G.resume = function () {
    var e = A.etat, s = titre('Résumé du jour', h(CU.majuscule(dt.dateLongue(e.horloge.date, true))) + '. Un adulte lit et valide d\u2019un geste ; à 21 h, tout est validé d\u2019office.');
    var lignes = e.journal.filter(function (l) { return l.date === e.horloge.date && l.type !== 'resume'; });
    if (!lignes.length) { s += CU.vide('Aucune inscription aujourd\u2019hui.'); }
    else {
      s += '<ol class="resume">';
      lignes.forEach(function (l) {
        s += '<li><span class="chiffre">n°\u00a0' + l.n + '</span><span>' + h(l.detail) + (l.qui && M(l.qui) ? ' <small>' + h(prenom(l.qui)) + (l.par && l.par !== l.qui && M(l.par) ? ', par ' + h(prenom(l.par)) : '') + '</small>' : '') + '</span></li>';
      });
      s += '</ol>';
    }
    if (e.jour.resumeLuPar) { return s + '<p>' + CU.tampon('Lu', 'encre') + ' par ' + h(prenom(e.jour.resumeLuPar)) + '.</p>' + gestes(fermerBtn()); }
    return s + gestes(btn('resume-lu', 'Tout est juste', {}, 'btn--plein') + fermerBtn());
  };
  X['resume-lu'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'RESUME_LU', par: par });
  };

  /* ---------------------------------------------------------------- */
  /* Une ligne : la faire, la décaler, demander un relais             */
  /* ---------------------------------------------------------------- */
  G.ligne = function (d) {
    var e = A.etat, c = CAT.lignes[d.l], s = titre(c.nom, '« ' + h(CAT.phrases.PH06.phrase) + ' »');
    s += '<p>Cette ligne est à ' + h(prenom(d.t)) + ' cette semaine. Fini quand : ' + h(c.fini) + '.</p>';
    s += '<p class="champ__titre">Relais de ligne : qui la fait, à la demande ' + h(de(d.t)) + ' ?</p><div class="cachets">' +
      C.presents(e).filter(function (id) { return id !== d.t; }).map(function (id) { return CU.cachetBtn(id, 'relais', { l: d.l, t: d.t }, { taille: 40 }); }).join('') + '</div>' +
      '<p class="dialogue__note">Rien pour celui qui relaie ; les briques vont à la part ' + h(de(d.t)) + '. Deux relais reçus au plus par semaine. Un merci est possible.</p>';
    return s + gestes(btn('ligne-faite-d', 'Je la fais', { l: d.l }, 'btn--plein btn--brique') + btn('ligne-decaler-d', 'Décaler à demain', { l: d.l }) + fermerBtn('Annuler'));
  };
  X['relais'] = function (d) { CU.emettre({ type: 'RELAIS_DE_LIGNE', ligne: d.l, par: d.id, pour: d.t }, { ensuite: function () { A.dialogue = null; } }); };
  X['ligne-faite-d'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    var ev = { type: 'LIGNE_FAITE', ligne: d.l, par: par };
    if (CAT.lignes[d.l].chantier) { ev.tranches = 1; }
    CU.emettre(ev, { ensuite: function () { A.dialogue = null; } });
  };
  X['ligne-decaler-d'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    if (CU.emettre({ type: 'LIGNE_DECALEE', ligne: d.l, par: par }, { silencieux: true })) { A.dialogue = null; CU.dire(CAT.lignes[d.l].nom + ' : décalée à demain. Rien n\u2019est retiré.', 'note'); }
    CU.rendre();
  };

  /* ---------------------------------------------------------------- */
  /* L'échange, la signature à deux, la confirmation                  */
  /* ---------------------------------------------------------------- */
  G.echange = function (d) {
    var l = CAT.etals[d.ligne], s = titre('Échanger', '');
    s += '<p class="echange__question"><span class="echange__prix">' + I.galets(Math.min(l.prix, 10), 0, 16) + '</span>' + pluriel(l.prix, 'galet') + ' contre ' + h(l.court || l.nom) + ' ?</p>';
    if (l.nature === 'objet') { s += '<p class="dialogue__note">' + h(CAT.avertissementObjet) + '</p>'; }
    return s + gestes(btn('echange-oui', 'Échanger', {}, 'btn--plein btn--galet') + fermerBtn('Annuler'));
  };
  X['echange-oui'] = function () {
    var par = CU.exiger(), d = D(); if (!par) { return; }
    if (CU.emettre({ type: 'ECHANGE', qui: par, etal: d.etal, ligne: d.ligne, par: par }, { silencieux: true })) {
      A.dialogue = null; CU.dire('Échange inscrit. Le bon est à remettre : ' + CU.nomBon({ ligne: d.ligne, qui: par }) + '.', 'note');
    } else { A.dialogue = null; }
    CU.rendre();
  };

  G.signer = function (d) {
    var s = titre(d.titre, h(d.texte));
    s += '<p class="champ__titre">' + (d.besoin === 2 ? 'Deux cachets à toucher' : 'Un cachet à toucher') + ' : la signature.</p><div class="cachets">' +
      d.candidats.map(function (id) { return CU.cachetBtn(id, 'signer-cachet', {}, { presse: d.signes.indexOf(id) >= 0 }); }).join('') + '</div>';
    return s + gestes(btn('signer-inscrire', d.bouton || 'Inscrire', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['signer-cachet'] = function (d) { bascule(D().signes, d.id, D().besoin); CU.rendre(); };
  X['signer-inscrire'] = function () {
    var d = D(), ev = JSON.parse(JSON.stringify(d.ev));
    ev[d.champ || 'signatures'] = d.signes.slice();
    CU.emettre(ev, { ensuite: function () { A.dialogue = null; } });
  };
  G.correction = function (d) {
    var e = A.etat, l = null;
    e.journal.forEach(function (x) { if (x.n === +d.n) { l = x; } });
    if (!d.signes) {
      d.signes = []; d.besoin = 2; d.champ = 'signatures'; d.candidats = C.presents(e);
      d.ev = { type: 'CORRECTION', inscription: +d.n }; d.bouton = 'Corriger';
      d.titre = 'Corriger l\u2019inscription n° ' + d.n;
      d.texte = (l ? '« ' + l.detail + ' ». ' : '') + 'Une correction porte deux signatures, dont celle ' + (l && l.qui && M(l.qui) ? de(l.qui) : 'de l\u2019intéressé') + '. Elle annule l\u2019effet, rien de plus.';
    }
    return G.signer(d);
  };
  G.confirmer = function (d) {
    return titre(d.titre, '') + '<p>' + h(d.texte) + '</p>' + gestes(btn('confirmer-oui', h(d.bouton || 'Confirmer'), {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['confirmer-oui'] = function () {
    var d = D();
    CU.emettre(d.ev, { ensuite: function () { A.dialogue = null; if (d.ensuite) { A.ecran = d.ensuite; } } });
  };

  /* ---------------------------------------------------------------- */
  /* Le Rattrapage, le Sommeil                                        */
  /* ---------------------------------------------------------------- */
  G.rattrapage = function (d) {
    var e = A.etat, s = titre('Rattrapage', 'Plusieurs jours sans un geste. Pour chacun : « Semaine comme d\u2019habitude ? »');
    d.oui = d.oui || {};
    s += '<ul class="rattrapage">';
    C.presents(e).forEach(function (id) {
      var x = C.rattrapage(e, id), oui = d.oui[id] !== false;
      s += '<li>' + CU.cachetDe(id, { taille: 36 }) + '<span class="rattrapage__nom">' + h(prenom(id)) + '<small>' + (x.semaines ? 'la moyenne de ses deux dernières semaines de présence' : 'pas encore de semaine de référence') + '</small></span>' +
        '<span class="rattrapage__choix" role="group" aria-label="Semaine comme d\u2019habitude pour ' + h(prenom(id)) + ' ?">' +
        '<button type="button" class="btn btn--mini" data-a="rattrapage-choix" data-id="' + id + '" data-v="1" aria-pressed="' + oui + '">Oui</button>' +
        '<button type="button" class="btn btn--mini" data-a="rattrapage-choix" data-id="' + id + '" data-v="0" aria-pressed="' + (!oui) + '">Non</button></span></li>';
    });
    s += '</ul><p class="dialogue__note">Ces jours ne comptent pas pour l\u2019Escalier. Le registre passe au dimanche de la semaine.</p>';
    return s + gestes(btn('rattrapage-inscrire', 'Inscrire', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['rattrapage-choix'] = function (d) { var x = D(); x.oui = x.oui || {}; x.oui[d.id] = d.v === '1'; CU.rendre(); };
  X['rattrapage-inscrire'] = function () {
    var e = A.etat, x = D(), qui = C.presents(e).filter(function (id) { return !x.oui || x.oui[id] !== false; });
    if (!CU.exiger()) { return; }
    CU.emettre(C.evenementRattrapage(e, qui), { ensuite: function () { A.dialogue = null; } });
  };

  G.sommeil = function (d) {
    var e = A.etat, demain = dt.ajouterJours(e.horloge.date, 1), s = titre('Mettre en sommeil', 'Vacances, maladie, voyage : le compte dort. Ni gain ni perte ; la part suit les jours de présence.');
    d.qui = d.qui || 'tous'; d.jours = d.jours || 7; d.motif = d.motif || 'vacances';
    s += '<p class="champ__titre">Qui ?</p><div class="choix choix--ligne"><button type="button" class="btn btn--mini" data-a="sommeil-qui" data-id="tous" aria-pressed="' + (d.qui === 'tous') + '">Tout le comptoir</button>' +
      e.membres.map(function (m) { return '<button type="button" class="btn btn--mini" data-a="sommeil-qui" data-id="' + m.id + '" aria-pressed="' + (d.qui === m.id) + '">' + h(m.prenom) + '</button>'; }).join('') + '</div>';
    s += '<p class="champ__titre">Combien de temps, à partir de demain ?</p><div class="choix choix--ligne">' + [[2, 'deux jours'], [7, 'une semaine'], [14, 'deux semaines']].map(function (x) {
      return '<button type="button" class="btn btn--mini" data-a="sommeil-jours" data-n="' + x[0] + '" aria-pressed="' + (d.jours === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
    s += '<p class="champ__titre">Motif</p><div class="choix choix--ligne">' + ['vacances', 'maladie', 'voyage scolaire'].map(function (x) {
      return '<button type="button" class="btn btn--mini" data-a="sommeil-motif" data-m="' + x + '" aria-pressed="' + (d.motif === x) + '">' + x + '</button>';
    }).join('') + '</div>';
    s += '<p class="dialogue__note">Du <span class="chiffre">' + h(dt.dateJourMois(demain)) + '</span> au <span class="chiffre">' + h(dt.dateJourMois(dt.ajouterJours(demain, d.jours - 1))) + '</span>. Au retour, le premier jour ne compte pas pour l\u2019Escalier.</p>';
    return s + gestes(btn('sommeil-inscrire', 'Mettre en sommeil', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['sommeil-qui'] = function (d) { D().qui = d.id; CU.rendre(); };
  X['sommeil-jours'] = function (d) { D().jours = +d.n; CU.rendre(); };
  X['sommeil-motif'] = function (d) { D().motif = d.m; CU.rendre(); };
  X['sommeil-inscrire'] = function () {
    var e = A.etat, x = D(), demain = dt.ajouterJours(e.horloge.date, 1);
    if (!CU.exiger()) { return; }
    CU.emettre({ type: 'SOMMEIL', qui: x.qui, du: demain, au: dt.ajouterJours(demain, x.jours - 1), motif: x.motif }, { ensuite: function () { A.dialogue = null; } });
  };

  /* ---------------------------------------------------------------- */
  /* Nouvelle routine, routine allégée                                */
  /* ---------------------------------------------------------------- */
  G.routine = function (d) {
    var e = A.etat, qui = A.qui, s = titre('Nouvelle routine ' + de(qui), 'Trois routines en cours au plus. Elle commence lundi.');
    d.palier = d.palier || 1;
    s += '<p class="champ__titre">Quelle routine ?</p><div class="choix">';
    Object.keys(CAT.modeles).forEach(function (id) {
      var mo = CAT.modeles[id];
      if (C.routine(e, qui + '-' + mo.court) || (mo.age === 'adulte') !== CU.estAdulte(qui)) { return; }
      s += '<button type="button" class="btn btn--ligne" data-a="routine-modele" data-id="' + id + '" aria-pressed="' + (d.modele === id) + '">' + h(mo.nom) + ' <small>' + h(mo.age) + ', ' + h(mo.duree) + '</small></button>';
    });
    s += '</div><p class="champ__titre">Quel réglage ?</p><div class="choix choix--ligne">' + [1, 2, 3].map(function (p) {
      return '<button type="button" class="btn btn--mini" data-a="routine-palier" data-p="' + p + '" aria-pressed="' + (d.palier === p) + '">' + h(C.nomPalier(p, false)) + '</button>';
    }).join('') + '</div><p class="dialogue__note">' + h(CAT.justifications[{ 1: 'J01', 2: 'J02', 3: 'J03' }[d.palier]].phrase) + '</p>';
    return s + gestes(btn('routine-inscrire', 'Inscrire la routine', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['routine-modele'] = function (d) { D().modele = d.id; CU.rendre(); };
  X['routine-palier'] = function (d) { D().palier = +d.p; CU.rendre(); };
  X['routine-inscrire'] = function () {
    var par = CU.exiger(), x = D(); if (!par) { return; }
    if (!x.modele) { CU.dire('Quelle routine ? Touche-la d\u2019abord.'); CU.rendre(); return; }
    CU.emettre({ type: 'ROUTINE_AJOUTEE', qui: par, modele: x.modele, palier: x.palier }, { ensuite: function () { A.dialogue = null; } });
  };

  G.alleger = function (d) {
    var e = A.etat, s = titre('Alléger une routine', 'Quand le ratio passe sous 5 pour 1, on allège. On ne monte jamais le prix.');
    var rs = e.routines.filter(function (r) { return r.palier <= 2 && r.palier >= 1 && C.membresDeLaSemaine(e, e.semaine.lundi).indexOf(r.personne) >= 0; });
    d.mode = d.mode || 'etape'; d.signes = d.signes || [];
    if (!rs.length) { return s + CU.vide('Aucune routine au pas à pas ou par bloc.') + gestes(fermerBtn()); }
    s += '<p class="champ__titre">Quelle routine ?</p><div class="choix choix--ligne">' + rs.map(function (r) {
      return '<button type="button" class="btn btn--mini" data-a="alleger-routine" data-id="' + r.id + '" aria-pressed="' + (d.routine === r.id) + '">' + h(C.nomRoutine(e, r)) + '</button>';
    }).join('') + '</div><p class="champ__titre">Comment ?</p><div class="choix choix--ligne">' +
      '<button type="button" class="btn btn--mini" data-a="alleger-mode" data-m="etape" aria-pressed="' + (d.mode === 'etape') + '">Une étape de moins</button>' +
      '<button type="button" class="btn btn--mini" data-a="alleger-mode" data-m="heure" aria-pressed="' + (d.mode === 'heure') + '">Dix minutes de plus</button></div>' +
      '<p class="champ__titre">Signé des deux adultes :</p><div class="cachets">' + C.adultes(e).map(function (id) {
        return CU.cachetBtn(id, 'alleger-signe', {}, { presse: d.signes.indexOf(id) >= 0, taille: 40 });
      }).join('') + '</div>';
    return s + gestes(btn('alleger-inscrire', 'Alléger', {}, 'btn--plein') + fermerBtn('Annuler'));
  };
  X['alleger-routine'] = function (d) { D().routine = d.id; CU.rendre(); };
  X['alleger-mode'] = function (d) { D().mode = d.m; CU.rendre(); };
  X['alleger-signe'] = function (d) { bascule(D().signes, d.id, 2); CU.rendre(); };
  X['alleger-inscrire'] = function () {
    var x = D();
    if (!x.routine) { CU.dire('Quelle routine ? Touche-la d\u2019abord.'); CU.rendre(); return; }
    CU.emettre({ type: 'ROUTINE_ALLEGEE', routine: x.routine, mode: x.mode, signatures: x.signes.slice() }, { ensuite: function () { A.dialogue = null; } });
  };

  /* ---------------------------------------------------------------- */
  /* Relevé de clôture, impression simulée, photo simulée              */
  /* ---------------------------------------------------------------- */
  function releveCloture() {
    var e = A.etat, cl = e.cloture, s = '';
    if (!cl) { return '<p>Le relevé de clôture s\u2019écrit à la fermeture, le ' + h(dt.dateLongue(e.comptoir.fermeture)) + '.</p>'; }
    s += '<p class="feuille__date">Comptoir ouvert le <span class="chiffre">' + h(dt.dateMoyenne(e.comptoir.installation)) + '</span>, fermé le <span class="chiffre">' + h(dt.dateMoyenne(cl.date)) + '</span>.</p>';
    e.membres.forEach(function (m) {
      var acquis = cl.acquis.filter(function (a) { return a.qui === m.id; }), pro = cl.prolongees.filter(function (a) { return a.qui === m.id; });
      s += '<div class="feuille__personne"><p class="feuille__nom">' + CU.cachetDe(m.id, { taille: 26 }) + h(m.prenom) + '</p><ul>';
      acquis.forEach(function (a) { s += '<li><b>' + h(a.nom) + '</b>, acquis le <span class="chiffre">' + h(dt.dateMoyenne(a.le)) + '</span>' + (a.droit ? ' — ' + h(CAT.droits[a.droit].nom) : '') + '</li>'; });
      pro.forEach(function (a) { s += '<li><b>' + h(a.nom) + '</b>, ' + h(C.nomPalier(a.palier, false)) + ' : ' + (a.mode === 'aide-papier' ? 'continue sur papier, comme une aide' : 'trois mois de plus') + '</li>'; });
      s += '</ul></div>';
    });
    s += '<p><b>Ce qui reste :</b> le Marché du dimanche, le Carnet sur papier, les cinq règles de maison, les droits acquis.</p>';
    return s;
  }
  G.cloture = function () {
    return titre('Relevé de clôture') + '<div class="feuille">' + releveCloture() + '</div>' +
      gestes(btn('ouvrir', I.picto('imprimante', 20) + '<span>Imprimer — simulé</span>', { d: 'imprimer', quoi: 'cloture' }, 'btn--icone') + CU.simule() + fermerBtn());
  };
  G.imprimer = function (d) {
    var e = A.etat, s = titre('Page à imprimer', CU.simule('simulé dans ce démonstrateur : voici la page qui partirait à l\u2019impression ; rien n\u2019est envoyé')), corps = '';
    if (d.quoi === 'cloture') { corps = '<h3 class="feuille__titre">Le Comptoir — relevé de clôture</h3>' + releveCloture(); }
    else if (d.quoi === 'passage') {
      var tous = Object.keys(e.calendrier.configurations).map(function (c) { return e.calendrier.configurations[c].membres; });
      var alternants = e.membres.filter(function (m) { return tous.some(function (t) { return t.indexOf(m.id) < 0; }); });
      corps = '<h3 class="feuille__titre">Feuille de passage</h3><p>Pour l\u2019autre foyer : les routines, sans aucun galet. Rien n\u2019est à compter là-bas.</p>';
      if (!alternants.length) { corps += '<p>Personne ne change de foyer dans cette famille.</p>'; }
      alternants.forEach(function (m) {
        corps += '<div class="feuille__personne"><p class="feuille__nom">' + CU.cachetDe(m.id, { taille: 26 }) + h(m.prenom) + '</p><ul>';
        e.routines.filter(function (r) { return r.personne === m.id; }).forEach(function (r) {
          var noms = r.etapes.map(function (id) { var l = ''; CAT.modeles[r.modele].etapes.forEach(function (x) { if (x.id === id) { l = CU.accorde(x.libelle, m.id); } }); return l.toLowerCase(); });
          corps += '<li><b>' + h(r.nom) + '</b>' + (r.palier === 5 ? ' (acquise)' : '') + ' : ' + h(noms.join(', ')) + '</li>';
        });
        corps += '</ul></div>';
      });
    } else {
      corps = '<h3 class="feuille__titre">Le Comptoir — barème</h3><table class="registre"><tbody>';
      e.bareme.forEach(function (l) { var c = CAT.lignes[l]; corps += '<tr><td>' + h(c.nom) + '</td><td><span class="chiffre">' + c.valeur + '</span> ' + (c.valeur >= 2 ? 'briques' : 'brique') + '</td><td>' + h(c.fini) + '</td></tr>'; });
      corps += '</tbody></table><p>' + h(CAT.horsBareme) + '</p>';
    }
    return s + '<div class="feuille feuille--page">' + corps + '</div>' + gestes(fermerBtn());
  };
  G.photo = function () {
    return titre('Photographier le tableau', CU.simule()) + '<div class="photo">' + I.tableauCuisine() + '</div>' +
      '<p>Le dimanche, le Caissier photographie le tableau et le registre se met à jour. Ici, rien n\u2019est lu.</p>' + gestes(fermerBtn());
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
