/*
 * Le Comptoir — le Marché du dimanche, guidé en sept temps.
 * L'étape affichée est celle du moteur (etat.marche.etape) ; chaque geste
 * émet un événement du Marché.
 */
(function (racine) {
  'use strict';
  var CU = racine.CU, A = CU.A, C = CU.C, I = CU.I, CAT = CU.CAT, dt = CU.dt;
  var h = CU.h, M = CU.M, prenom = CU.prenom, de = CU.de, pluriel = CU.pluriel, btn = CU.btn, E = CU.ecrans, X = CU.actions;

  var TEMPS = [null,
    { nom: 'Le Carnet', duree: '2 min', dit: 'On lit le Carnet.' },
    { nom: 'Les relevés', duree: '5 min', dit: '' },
    { nom: 'La Caisse et le vote', duree: '3 min', dit: 'Qu\u2019est-ce qu\u2019on s\u2019offre, ou qu\u2019est-ce qu\u2019on vise ?' },
    { nom: 'Les échanges', duree: '3 min', dit: 'L\u2019étal est ouvert.' },
    { nom: 'Les paliers', duree: '3 min', dit: '' },
    { nom: 'Les règles et les propositions', duree: '3 min', dit: 'Une brique, c\u2019est cinq minutes. Pour tout le monde.' },
    { nom: 'Les lignes', duree: '2 min', dit: '' }];
  var MOTS_VERDICT = { monte: 'monte', acquis: 'acquise', reste: 'reste', descend: 'un palier de moins', alleger: 'à alléger', 'non-comptee': 'non comptée',
    'non-declaree': 'non déclarée', 'retour-continue': 'retour en cours', 'retour-relance': 'retour prolongé', remonte: 'remonte', entier: 'palier entier',
    'a-redefinir': 'à redéfinir', 'pas-commence': 'pas commencée', hors: '' };

  function semaineDe(e) { return C.membresDeLaSemaine(e, e.semaine.lundi); }
  function pointsOuverts(e) { return e.aVoirDimanche.filter(function (p) { return !p.tranche; }); }
  function listePoints(e, avecGestes) {
    var pts = pointsOuverts(e), s;
    if (!pts.length) { return CU.vide('Rien à voir dimanche pour l\u2019instant.'); }
    s = '<ul class="points">';
    pts.forEach(function (p) {
      var reportee = p.reporteeLe === e.horloge.date;
      s += '<li class="point-a-voir"><p><b>' + h(p.sujet) + '</b> <span class="point-a-voir__de">' + (p.par && M(p.par) ? 'noté par ' + h(prenom(p.par)) + ', ' : '') + h(dt.dateCourte(p.date)) + '</span></p>';
      if (avecGestes && !reportee) {
        s += '<div class="point-a-voir__gestes">' + btn('trancher', 'Acceptée', { id: p.id, decision: 'acceptee' }, 'btn--mini') +
          (e.bareme.indexOf('L16') < 0 ? btn('trancher-bareme', 'Acceptée, comme chantier au barème', { id: p.id }, 'btn--mini') : '') +
          btn('trancher', 'Refusée', { id: p.id, decision: 'refusee' }, 'btn--mini') + btn('trancher', 'Reportée', { id: p.id, decision: 'reportee' }, 'btn--mini') + '</div>';
      } else if (reportee) { s += '<p class="point-a-voir__etat">Reportée à dimanche prochain.</p>'; }
      s += '</li>';
    });
    return s + '</ul>';
  }
  function tranchesDuJour(e) {
    var t = e.aVoirDimanche.filter(function (p) { return p.tranche && p.tranche.le === e.horloge.date; });
    if (!t.length) { return ''; }
    return '<ul class="points points--tranches">' + t.map(function (p) {
      return '<li class="point-a-voir"><p><b>' + h(p.sujet) + '</b> — ' + (p.tranche.decision === 'acceptee' ? 'acceptée' : 'refusée') +
        (p.tranche.note ? ' : ' + h(p.tranche.note) : '') + (p.tranche.signatures && p.tranche.signatures.length ? ' <span class="point-a-voir__de">signé ' + h(CU.liste(p.tranche.signatures.map(prenom))) + '</span>' : '') + '</p></li>';
    }).join('') + '</ul>';
  }

  /* ---------------------------------------------------------------- */
  /* Hors Marché                                                      */
  /* ---------------------------------------------------------------- */
  function horsMarche() {
    var e = A.etat, js = dt.jourSemaine(e.horloge.date), s, dernier = e.journal.length ? e.journal[e.journal.length - 1] : null;
    var m = M(e.semaine.caissier);
    s = CU.entete('Le Marché du dimanche', 'Quinze à vingt minutes, à table, les cinq cachets autour de l\u2019écran.');
    s += '<section class="fiche marche-porte">';
    if (e.semaine.marcheTenu) {
      s += CU.tampon('Clos', 'encre') + '<p class="marche-porte__dit">Marché clos. Prochain Marché : ' + h(dt.dateLongue(dt.ajouterJours(dt.dimancheDe(e.horloge.date), 7), true)) + '.</p>';
    } else if (js === 7) {
      s += '<p class="marche-porte__dit">C\u2019est dimanche. ' + h(m.prenom) + ' tient la Caisse, ' + h(prenom(e.semaine.temoin)) + ' est Témoin.</p>' +
        '<div class="fiche__gestes">' + btn('marche-ouvrir', I.picto('marche', 22) + '<span>Ouvrir le Marché</span>', {}, 'btn--plein btn--icone') + '</div>';
    } else {
      s += '<p class="marche-porte__dit">Le Marché se tient dimanche.</p><p>Cette semaine : ' + h(m.prenom) + ' ' + (m.genre === 'f' ? 'caissière' : 'caissier') + ', ' + h(prenom(e.semaine.temoin)) + ' Témoin.</p>';
    }
    s += '</section>';
    s += '<section class="fiche"><h2 class="fiche__titre">À voir dimanche</h2>' + listePoints(e, false) +
      '<div class="fiche__gestes">' + btn('ouvrir', 'Noter un point', { d: 'avoir' }) + '</div></section>';
    s += '<section class="fiche"><h2 class="fiche__titre">Les sept temps</h2><ol class="sept-temps">';
    for (var i = 1; i <= 7; i++) { s += '<li><b>' + TEMPS[i].nom + '</b> <span class="chiffre">' + TEMPS[i].duree + '</span></li>'; }
    s += '</ol><p class="fiche__note">Durée indicative. Aucun chronomètre.</p></section>';
    return s;
  }
  X['marche-ouvrir'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'MARCHE_OUVERT' }, { ensuite: function () { A.ui = {}; } });
  };

  /* ---------------------------------------------------------------- */
  /* 1. Le Carnet                                                     */
  /* ---------------------------------------------------------------- */
  function tempsCarnet() {
    var e = A.etat, mots = e.carnet.filter(function (m) { return m.luLe === e.horloge.date; }), i = Math.min(A.ui.merciLu || 0, mots.length), s = '';
    if (!mots.length) { return CU.vide('Pas de merci cette semaine. On passe aux relevés.'); }
    if (i >= mots.length) {
      return '<div class="lecture lecture--fin"><p class="lecture__fin">Le Carnet de la semaine est lu.</p>' + btn('merci-relire', 'Relire depuis le début') + '</div>';
    }
    s += '<div class="lecture"><p class="mot__tete"><span class="chiffre">' + h(dt.dateLongue(mots[i].date, true)) + '</span> — ' + h(prenom(mots[i].de)) + ' à ' + h(prenom(mots[i].a)) + '</p>' +
      '<p class="lecture__texte">' + h(mots[i].texte) + '</p>' + btn('merci-suivant', i === mots.length - 1 ? 'Fin du Carnet' : 'Suivant', {}, 'btn--prune') + '</div>';
    return s;
  }
  X['merci-suivant'] = function () { A.ui.merciLu = (A.ui.merciLu || 0) + 1; CU.rendre(); };
  X['merci-relire'] = function () { A.ui.merciLu = 0; CU.rendre(); };

  /* ---------------------------------------------------------------- */
  /* 2. Les relevés — un seul à la fois, adultes d'abord               */
  /* ---------------------------------------------------------------- */
  function declarations(qui) {
    var e = A.etat, s = '', lundi = e.semaine.lundi;
    e.routines.filter(function (r) { return r.personne === qui; }).forEach(function (r) {
      var controle = r.palier === 5 && C.controleDu(e, r) >= 0;
      if (!controle && (r.palier < 3 || r.palier > 4 || r.depuis > lundi)) { return; }
      var c = e.semaine.parRoutine[r.id] || {}, att = controle ? r.jours.filter(function (j) { return C.estPresent(e, qui, dt.ajouterJours(lundi, j - 1)); }).length : C.joursAttendus(e, r, lundi);
      s += '<div class="declaration"><p class="declaration__nom"><b>' + h(r.nom) + '</b> <span class="pastille">' + (controle ? 'contrôle d\u2019un acquis' : h(C.nomPalier(r.palier, false))) + '</span></p>';
      if (c.declare) {
        s += '<p class="declaration__fait">' + (controle ? 'Contrôle fait' : 'Déclaré : <span class="chiffre">' + (c.brut ? c.brut[0] : 0) + '</span> ' + ((c.brut ? c.brut[0] : 0) >= 2 ? 'jours' : 'jour') + ' sur <span class="chiffre">' + (c.brut ? c.brut[1] : att) + '</span>') +
          (c.cosignePar && M(c.cosignePar) ? ', cosigné par ' + h(prenom(c.cosignePar)) : '') + '.</p>';
      } else {
        var choisi = A.ui.jours ? A.ui.jours[r.id] : null, cos;
        s += '<p class="declaration__question">' + (controle ? 'Compté par un adulte : combien de jours tenus ?' : 'Combien de jours tenus, seul' + (M(qui).genre === 'f' ? 'e' : '') + ' ?') + '</p><div class="jours" role="group" aria-label="Jours tenus">';
        for (var n = 0; n <= att; n++) {
          s += '<button type="button" class="jour-btn" data-a="jours" data-r="' + r.id + '" data-n="' + n + '" aria-pressed="' + (choisi === n) + '"><span class="chiffre">' + n + '</span></button>';
        }
        s += '</div>';
        if (controle || !CU.estAdulte(qui)) { cos = C.adultes(e).filter(function (a) { return C.estPresent(e, a) && a !== qui; }); }
        else { cos = [e.semaine.temoin]; }
        s += '<p class="declaration__question">Cosigné par' + (CU.estAdulte(qui) && !controle ? ' le Témoin' : ' un adulte') + ' :</p><div class="cachets">' +
          cos.map(function (id) { return CU.cachetBtn(id, 'declarer', { r: r.id }, { taille: 40 }); }).join('') + '</div>';
      }
      s += '</div>';
    });
    return s;
  }
  function releve(qui) {
    var e = A.etat, m = M(qui), nt = C.nonTenu(e, qui), s, brutes = e.semaine.briques[qui] || 0, comptees = C.briquesComptees(e, qui), p = C.part(e, qui);
    s = '<article class="releve"><header class="releve__tete">' + CU.cachetDe(qui, { taille: 48 }) + '<h2 class="releve__titre">Relevé ' + h(m.de) + '</h2>' +
      '<span class="releve__semaine">semaine du <span class="chiffre">' + h(dt.dateJourMois(e.semaine.lundi)) + '</span></span></header>';
    s += '<section class="releve__nontenu"><h3>Ce que je n\u2019ai pas tenu</h3>';
    if (nt.length) { s += '<ul>' + nt.map(function (x) { return '<li>' + h(x.texte) + '</li>'; }).join('') + '</ul>'; }
    else { s += '<p>Rien à dire cette semaine.</p>'; }
    s += '</section>';
    s += '<div class="releve__comptes"><table class="registre registre--releve"><tbody>';
    if (m.etal !== 'ferme') {
      s += '<tr><th scope="row">Galets gagnés</th><td>' + CU.chiffre(e.semaine.galets[qui] || 0) + '</td></tr>' +
        '<tr><th scope="row">Galets échangés</th><td>' + CU.chiffre(e.semaine.depenses[qui] || 0) + '</td></tr>' +
        '<tr class="registre__total"><th scope="row">Bourse</th><td><span class="compteur compteur--galet">' + e.bourses[qui] + '</span></td></tr>';
    } else {
      s += '<tr><th scope="row">Galets</th><td>étal fermé le ' + h(dt.dateJourMois(m.etalFermeLe)) + '</td></tr>';
    }
    if (e.comptoir.etape < 2) {
      s += '<tr><th scope="row">Briques</th><td><span class="compteur compteur--brique">' + comptees + '</span> sur une part de <span class="chiffre">' + p + '</span>' +
        (brutes > comptees ? '<br><small>' + brutes + ' faites ; au-delà de ' + C.plafondBriques(p) + ', rien ne s\u2019ajoute à la Caisse</small>' : '') + '</td></tr>';
    } else {
      var dite = e.semaine.partsDeclarees[qui];
      s += '<tr><th scope="row">Part de <span class="chiffre">' + p + '</span> briques</th><td>' + (dite == null ? 'à dire' : (dite ? 'tenue' : 'pas tenue')) + '</td></tr>';
    }
    s += '</tbody></table></div>';
    if (e.comptoir.etape >= 2 && e.semaine.partsDeclarees[qui] == null) {
      s += '<div class="releve__part"><p class="declaration__question">Ta part de la semaine :</p>' + btn('part', 'Part tenue', { qui: qui, tenue: '1' }, 'btn--plein btn--brique') + btn('part', 'Part pas tenue', { qui: qui, tenue: '0' }) + '</div>';
    }
    s += declarations(qui);
    if (CU.estAdulte(qui)) {
      s += '<div class="releve__contresigne">';
      if (e.marche.contresignes[qui]) { s += '<p>' + CU.tampon('Contresigné', 'encre') + ' par ' + h(prenom(e.marche.contresignes[qui])) + ', Témoin.</p>'; }
      else { s += '<p class="declaration__question">Le Témoin contresigne le relevé d\u2019un adulte :</p>' + CU.cachetBtn(e.semaine.temoin, 'contresigner', { adulte: qui }, { taille: 40, texte: prenom(e.semaine.temoin) + ', Témoin' }); }
      s += '</div>';
    }
    return s + '</article>';
  }
  function tempsReleves() {
    var e = A.etat, ordre = C.ordreDesReleves(e), cur = (A.ui.releve && ordre.indexOf(A.ui.releve) >= 0) ? A.ui.releve : ordre[0], i = ordre.indexOf(cur), s;
    s = '<div class="releves-ordre" role="group" aria-label="Un relevé à la fois, adultes d\u2019abord">';
    ordre.forEach(function (id) { s += CU.cachetBtn(id, 'releve', {}, { presse: id === cur, taille: 40 }); });
    s += '</div><p class="dit">« ' + h(prenom(cur)) + ', ton relevé. Tu commences par ce que tu n\u2019as pas tenu. »</p>';
    s += releve(cur);
    if (i < ordre.length - 1) { s += '<div class="fiche__gestes">' + btn('releve', 'Relevé suivant : ' + h(prenom(ordre[i + 1])), { id: ordre[i + 1] }) + '</div>'; }
    return s;
  }
  X['releve'] = function (d) { A.ui.releve = d.id; A.qui = d.id; A.avis = null; CU.rendre(); };
  X['jours'] = function (d) { A.ui.jours = A.ui.jours || {}; A.ui.jours[d.r] = +d.n; CU.rendre(); };
  X['declarer'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    var n = A.ui.jours ? A.ui.jours[d.r] : null, r = C.routine(A.etat, d.r);
    if (n == null) { CU.dire('Combien de jours ? Touche un chiffre d\u2019abord.'); CU.rendre(); return; }
    var ev = { type: 'JOURS_DECLARES', routine: d.r, jours: n, cosignePar: d.id };
    if (r.palier === 5) { ev.controle = true; } else { ev.par = par; }
    CU.emettre(ev);
  };
  X['part'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'PART_DECLAREE', qui: d.qui, tenue: d.tenue === '1', par: par });
  };
  X['contresigner'] = function (d) { CU.emettre({ type: 'RELEVE_CONTRESIGNE', adulte: d.adulte, par: d.id }); };

  /* ---------------------------------------------------------------- */
  /* 3. La Caisse et le vote                                          */
  /* ---------------------------------------------------------------- */
  function tempsCaisse() {
    var e = A.etat, config = e.semaine.config, solde = C.soldeCaisse(e), apport = C.apportSemaine(e), obj = C.objectif(e), rep = e.semaine.soldeReporte, s = '', avant = rep + apport;
    var nom = CU.nomCaisse(e), achat = e.marche.achat, vote = A.ui.vote;
    if (e.comptoir.etape >= 3) { return tempsSortie(); }
    s += '<div class="caisse caisse--marche"><div class="caisse__muret">' + I.muret(apport, obj, { largeur: 250 }) + '</div><div class="caisse__texte">' +
      '<p class="caisse__annonce">' + h(nom) + ' : <span class="compteur compteur--brique">' + avant + '</span> briques ' +
      (rep > 0 ? '— <span class="chiffre">' + rep + '</span> reportées et <span class="chiffre">' + apport + '</span> cette semaine, ' : '') + 'pour un objectif de <span class="chiffre">' + obj + '</span></p>' +
      '<p>' + (apport >= obj ? 'Objectif tenu.' : 'Il manque ' + pluriel(obj - apport, 'brique') + ' à l\u2019objectif de la semaine. Personne n\u2019est nommé : c\u2019est la Caisse qui est courte.') + '</p>';
    if (achat) {
      s += '<p class="caisse__vote">' + CU.tampon('Voté', 'encre') + ' ' + h(CU.majuscule(CAT.etals[achat].court || CAT.etals[achat].nom)) + ', <span class="chiffre">' + CAT.etals[achat].prix + '</span> briques. Reste <span class="compteur compteur--brique">' + solde + '</span> briques.</p>';
    } else if (e.marche.voteNul) {
      s += '<p class="caisse__vote">Le vote n\u2019a pas donné de majorité : rien n\u2019est dépensé.</p>';
    }
    if (e.caisses[config].visee) {
      var v = e.caisses[config].visee, manque = C.ilManque(e, { config: config, ligne: v });
      s += '<p class="caisse__visee">On vise ' + h(CAT.etals[v].court) + ' : ' + (manque > 0 ? 'il manque ' + pluriel(manque, 'brique') + '.' : 'c\u2019est possible.') + '</p>';
    }
    s += '</div></div>';
    if (vote && !achat) {
      var l = CAT.etals[vote.ligne];
      s += '<section class="vote"><h3 class="vote__titre">Au vote : ' + h(l.nom) + ' — ' + I.brique(16) + ' <span class="chiffre">' + l.prix + '</span></h3><p>Chacun touche son cachet : une fois pour, deux fois contre. Égalité : rien n\u2019est dépensé.</p><div class="cachets">';
      semaineDe(e).forEach(function (id) {
        var x = vote.voix[id];
        s += '<button type="button" class="cachet-btn vote__voix' + (x ? ' vote__voix--' + x : '') + '" data-a="voix" data-id="' + id + '" aria-label="' + h(prenom(id)) + ' : ' + (x || 'pas encore voté') + '">' +
          CU.cachetDe(id, { taille: 44, choisi: !!x }) + '<span class="cachet-btn__nom">' + h(prenom(id)) + '</span><span class="vote__etat">' + (x || '—') + '</span></button>';
      });
      s += '</div><div class="fiche__gestes">' + btn('vote-compter', 'Compter les voix', {}, 'btn--plein btn--brique') + btn('vote-annuler', 'Retirer du vote') + '</div></section>';
    }
    s += '<ul class="etal">';
    e.etals.commun.forEach(function (id) {
      var li = CAT.etals[id], manque = li.prix - solde, gestes = '';
      if (achat === id) { gestes = CU.tampon('Voté', 'encre'); }
      else {
        if (manque > 0) { gestes += '<span class="etal__etat">Il manque ' + pluriel(manque, 'brique') + '</span>'; }
        else if (!achat) { gestes += btn('vote-ouvrir', 'Mettre au vote', { ligne: id }, 'btn--mini btn--brique'); }
        else { gestes += '<span class="etal__etat">Un seul achat par Marché</span>'; }
        gestes += e.caisses[config].visee === id ? '<span class="pastille pastille--brique">visée</span>' : btn('viser', 'Viser', { ligne: id }, 'btn--mini');
      }
      s += '<li class="etal__ligne"><span class="etal__nom">' + h(li.nom) + '<small>' + h(li.nature) + '</small></span>' +
        '<span class="etal__prix" aria-label="' + pluriel(li.prix, 'brique') + '">' + I.brique(18) + '<span class="chiffre">' + li.prix + '</span></span><span class="etal__geste">' + gestes + '</span></li>';
    });
    return s + '</ul>';
  }
  function tempsSortie() {
    var e = A.etat, mt = C.maisonTourne(e), s = '', solde = C.soldeCaisse(e), ps = C.prochaineSortie(e), quinzaine = C.marcheDeSortie(e);
    s += '<div class="constat' + (mt.ok ? ' constat--oui' : '') + '"><p class="constat__titre">' + (mt.ok ? 'La maison tourne.' : 'Le constat : la maison tourne-t-elle ?') + '</p>' +
      '<p>Parts dites « tenues » sur les deux dernières semaines de présence : <span class="chiffre">' + mt.tenues + '</span> sur <span class="chiffre">' + mt.total + '</span>. La sortie est de droit à quatre sur cinq.</p></div>';
    if (e.marche.sortie) {
      s += '<p class="caisse__vote">' + CU.tampon('Choisie', 'encre') + ' ' + h(CU.majuscule(CAT.etals[e.marche.sortie].court)) + (ps ? ', ' + h(dt.dateLongue(ps.date, true)) : '') + '.</p>';
    } else if (ps) {
      s += '<p class="caisse__vote">Prochaine sortie : ' + h(dt.dateLongue(ps.date, true)) + ' — ' + h(CAT.etals[ps.ligne].court) + '.</p>';
    }
    s += '<p class="reserve">Réserve : <span class="chiffre">' + solde + '</span> ' + (solde >= 2 ? 'briques' : 'brique') + '</p>';
    if (!quinzaine) { return s + '<p class="fiche__note">Pas de choix ce dimanche : une sortie par quinzaine, un Marché sur deux.</p>'; }
    if (e.marche.sortie) { return s; }
    s += '<h3 class="vote__titre">La sortie de la quinzaine</h3><ul class="etal">';
    e.etals.commun.forEach(function (id) {
      var li = CAT.etals[id];
      if (li.prix > C.constantes.PRIX_SORTIE_MAX) { return; }
      s += '<li class="etal__ligne"><span class="etal__nom">' + h(li.nom) + '<small>' + h(li.nature) + '</small></span><span class="etal__prix"></span><span class="etal__geste">' +
        btn('sortie', 'Choisir', { ligne: id }, 'btn--mini btn--plein') + '</span></li>';
    });
    return s + '</ul>';
  }
  X['vote-ouvrir'] = function (d) { A.ui.vote = { ligne: d.ligne, voix: {} }; CU.rendre(); };
  X['vote-annuler'] = function () { A.ui.vote = null; CU.rendre(); };
  X['voix'] = function (d) {
    var v = A.ui.vote; if (!v) { return; }
    v.voix[d.id] = v.voix[d.id] === 'pour' ? 'contre' : (v.voix[d.id] === 'contre' ? null : 'pour');
    CU.rendre();
  };
  X['vote-compter'] = function () {
    var v = A.ui.vote, e = A.etat, pour = [], contre = [];
    if (!v || !CU.exiger()) { return; }
    Object.keys(v.voix).forEach(function (id) { if (v.voix[id] === 'pour') { pour.push(id); } else if (v.voix[id] === 'contre') { contre.push(id); } });
    CU.emettre({ type: 'VOTE_CAISSE', ligne: v.ligne, pour: pour, contre: contre, date: dt.ajouterJours(e.horloge.date, 6) }, { ensuite: function () { A.ui.vote = null; } });
  };
  X['viser'] = function (d) { if (CU.exiger()) { CU.emettre({ type: 'VISEE_CHOISIE', ligne: d.ligne }); } };
  X['sortie'] = function (d) { if (CU.exiger()) { CU.emettre({ type: 'SORTIE_QUINZAINE', ligne: d.ligne, date: dt.ajouterJours(A.etat.horloge.date, 13) }); } };

  /* ---------------------------------------------------------------- */
  /* 4. Les échanges                                                  */
  /* ---------------------------------------------------------------- */
  function tempsEchanges() {
    var e = A.etat, m = A.qui ? M(A.qui) : null, s = '', b;
    if (!m) { return CU.vide('Touche ton cachet : ton étal s\u2019ouvre. Un étal à la fois, une bourse à la fois.'); }
    if (m.etal === 'ferme') { return CU.vide('L\u2019étal ' + m.de + ' est fermé depuis le ' + dt.dateJourMois(m.etalFermeLe) + '. Sa part, les règles et le Marché restent.'); }
    b = e.bourses[m.id];
    s += '<section class="bourse bourse--marche"><div class="bourse__bocal">' + I.bocal(b, { largeur: 92, plafond: true }) + '</div><div class="bourse__texte"><h3 class="bourse__titre">Bourse ' + h(m.de) + ' : <span class="compteur compteur--galet">' + b + '</span> ' + (b >= 2 ? 'galets' : 'galet') + '</h3>';
    if (b > C.constantes.PLAFOND_BOURSE && !e.marche.plafonne) {
      s += '<p class="bourse__plafond">Tu as ' + b + ' galets : au-delà de 60, l\u2019excédent s\u2019éteint. Échange au moins ' + (b - 60) + '.</p>';
    }
    if (m.sortieDemandee) { s += '<p class="bourse__plafond">Tu sors de l\u2019étal : un dernier échange aujourd\u2019hui, le reste s\u2019éteindra à la clôture.</p>'; }
    s += '</div></section><ul class="etal">';
    (e.etals.personnel[m.id] || []).forEach(function (id) { s += CU.ligneEtal('personnel', id); });
    return s + '</ul>';
  }

  /* ---------------------------------------------------------------- */
  /* 5. Les paliers                                                   */
  /* ---------------------------------------------------------------- */
  function ligneVerdict(v, applique) {
    var e = A.etat, r = C.routine(e, v.routine), s, unite = v.avant.palier === 1 ? 'étape' : (v.avant.palier === 2 ? (v.avant.demi ? 'moitié' : 'bloc') : 'jour'), phrase;
    if (v.reussi >= 2) { unite += 's'; }
    if (v.code === 'reste') { phrase = ''; }
    else if (v.code === 'descend') { phrase = '« ' + CAT.phrases.PH07.phrase + ' » ' + CU.majuscule(C.nomPalier(v.apres.palier, false)) + (v.depuis ? ' dès le ' + dt.dateJourMois(v.depuis) : ' dès lundi') + '.'; }
    else { phrase = CU.majuscule(C.texteVerdict(e, v)); }
    var classe = { monte: 'monte', acquis: 'monte', entier: 'monte', remonte: 'monte', descend: 'descend', alleger: 'descend', 'retour-relance': 'descend', 'a-redefinir': 'descend' }[v.code] || 'reste';
    s = '<li class="verdict verdict--' + classe + '"><span class="verdict__nom">' + h(r.nom) + '<small>' + h(C.nomPalier(v.avant.palier, v.avant.demi)) + '</small></span>' +
      '<span class="verdict__taux">' + (v.possible > 0 && v.code !== 'non-declaree' ? '<span class="chiffre">' + v.reussi + '</span> ' + unite + ' sur <span class="chiffre">' + v.possible + '</span> — <span class="chiffre">' + CU.pct(v.taux) + '</span>' : '<span class="sans">—</span>') + '</span>' +
      '<span class="verdict__mot">' + h(MOTS_VERDICT[v.code] || 'reste') + '</span>' +
      '<span class="verdict__phrase">' + h(phrase) + '</span>';
    if (applique && r.palier === 4 && !r.droit) {
      s += '<div class="verdict__droit"><p class="dit">« ' + h(CAT.phrases.PH08.phrase) + ' »</p>' + C.droitsPossibles(e, r.id).map(function (id) {
        return btn('droit', '<span class="chiffre">' + id + '</span> ' + h(CAT.droits[id].nom), { r: r.id, droit: id }, 'btn--droit');
      }).join('') + '</div>';
    } else if (applique && r.droit && (v.code === 'monte' || v.code === 'acquis')) {
      s += '<div class="verdict__droit"><p>Droit ' + h(r.droit.statut === 'definitif' ? 'définitif' : r.droit.statut) + ' : ' + h(CAT.droits[r.droit.id].nom) + '</p></div>';
    }
    return s + '</li>';
  }
  function tempsPaliers() {
    var e = A.etat, applique = !!e.marche.verdicts, vs, s = '', parPersonne = {};
    if (applique) { vs = e.marche.verdicts; }
    else {
      vs = [];
      e.routines.forEach(function (r) {
        if (semaineDe(e).indexOf(r.personne) < 0 || r.palier < 1 || r.palier > 4) { return; }
        vs.push(C.verdictPalier(e, r.id));
      });
    }
    vs.forEach(function (v) { (parPersonne[v.personne] = parPersonne[v.personne] || []).push(v); });
    s += '<p class="fiche__chapeau">' + (applique ? 'La règle est appliquée. Elle ne se discute pas : elle se lit.' : 'Par routine, le taux de la semaine et ce que dit la règle. Personne ne décide : on lit.') + '</p>';
    if (!vs.length) { s += CU.vide('Aucune routine en cours cette semaine.'); }
    e.membres.forEach(function (m) {
      if (!parPersonne[m.id]) { return; }
      s += '<section class="verdicts"><h3 class="verdicts__qui">' + CU.cachetDe(m.id, { taille: 32 }) + h(m.prenom) + '</h3><ul>' +
        parPersonne[m.id].map(function (v) { return ligneVerdict(v, applique); }).join('') + '</ul></section>';
    });
    if (!applique) { s += '<div class="fiche__gestes">' + btn('paliers', 'Appliquer la règle', {}, 'btn--plein') + '</div>'; }
    return s;
  }
  X['paliers'] = function () { if (CU.exiger()) { CU.emettre({ type: 'PALIERS_APPLIQUES' }); } };
  X['droit'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'DROIT_CHOISI', routine: d.r, droit: d.droit, par: par });
  };

  /* ---------------------------------------------------------------- */
  /* 6. Les règles et les propositions                                */
  /* ---------------------------------------------------------------- */
  function tempsRegles() {
    var e = A.etat, s = '<h3 class="vote__titre">Le ratio de chacun</h3><ul class="ratios">', alerteQui = null, aLaFermeture = e.horloge.date >= e.comptoir.fermeture;
    semaineDe(e).forEach(function (id) {
      var r = C.ratio(e, id);
      if (r.niveau === 'alerte' && !alerteQui) { alerteQui = id; }
      s += '<li class="ratio ratio--' + r.niveau + '"><div class="ratio__qui">' + CU.cachetDe(id, { taille: 30 }) + '<b>' + h(prenom(id)) + '</b></div><p>' + h(CU.majuscule(CU.phraseRatio(r, true))) + '.</p></li>';
    });
    s += '</ul>';
    if (alerteQui) {
      var rr = e.routines.filter(function (x) { return x.personne === alerteQui && x.palier <= 2; })[0];
      s += '<p class="ratio__alerte">Moins de 5 pour 1 cette semaine. Proposition : alléger ' + (rr ? 'le ' + h(rr.nom) : 'la routine') + ' — une étape de moins, ou dix minutes de plus. On ne monte jamais le prix.</p>';
    }
    s += '<h3 class="vote__titre">À voir dimanche</h3>' + tranchesDuJour(e) + listePoints(e, true);
    s += '<div class="fiche__gestes">' + btn('ouvrir', 'Alléger une routine', { d: 'alleger' }) +
      (e.comptoir.etape < 4 ? btn('routine-nouvelle', 'Nouvelle routine') : '') + btn('sortir-etal', 'Sortir de l\u2019étal') + '</div>';
    if (e.comptoir.etape >= 4) { s += '<p class="note-etape">Depuis octobre, plus de nouvelle routine.</p>'; }
    if (aLaFermeture) {
      var reste = e.routines.filter(function (r) { return r.palier < 5; });
      s += '<section class="fermeture"><h3 class="vote__titre">La fermeture</h3><p>Le comptoir ferme aujourd\u2019hui, comme annoncé il y a un an. Ce qui n\u2019est pas acquis ne s\u2019achète pas : on dit ce que l\u2019on en fait.</p>';
      reste.forEach(function (r) {
        s += '<div class="declaration"><p class="declaration__nom"><b>' + h(C.nomRoutine(e, r)) + '</b> <span class="pastille">' + h(C.nomPalier(r.palier, r.demi)) + '</span></p>' +
          (r.prolongation ? '<p class="declaration__fait">' + (r.prolongation === 'aide-papier' ? 'Continue sur papier, comme une aide et non comme un jeu.' : 'Prolongée une fois, de trois mois.') + '</p>'
            : btn('prolonger', 'Aide sur papier', { r: r.id, mode: 'aide-papier' }, 'btn--mini') + btn('prolonger', 'Trois mois de plus', { r: r.id, mode: 'trois-mois' }, 'btn--mini')) + '</div>';
      });
      s += '<div class="fiche__gestes">' + btn('fermer-comptoir', 'Fermer le comptoir', {}, 'btn--plein') + '</div></section>';
    }
    return s;
  }
  X['trancher'] = function (d) { if (CU.exiger()) { CU.emettre({ type: 'PROPOSITION_TRANCHEE', id: d.id, decision: d.decision }); } };
  X['trancher-bareme'] = function (d) {
    var e = A.etat, p = e.aVoirDimanche.filter(function (x) { return x.id === d.id; })[0];
    if (!CU.exiger()) { return; }
    CU.ouvrir('signer', { titre: 'Entrer au barème', texte: 'Toucher au barème demande les signatures de deux adultes. « ' + p.sujet + ' » entre comme chantier : une brique par tranche de cinq minutes, 12 au plus pour tous.',
      candidats: C.adultes(e), besoin: 2, signes: [], champ: 'signatures',
      ev: { type: 'PROPOSITION_TRANCHEE', id: d.id, decision: 'acceptee', ajoute: { ligne: 'L16', note: 'Chantier : ' + p.sujet + ' — une brique par tranche de cinq minutes' } } });
  };
  X['sortir-etal'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    CU.ouvrir('confirmer', { titre: 'Sortir de l\u2019étal', texte: prenom(par) + ' sort de l\u2019étal avant la fermeture. Ses routines passent au palier Relais, sans galets ; un dernier échange est possible aujourd\u2019hui, le reste de sa bourse s\u2019éteint. Sa part, les règles et le Marché restent.',
      bouton: 'Sortir de l\u2019étal', ev: { type: 'SORTIE_ANTICIPEE', qui: par, par: par } });
  };
  X['prolonger'] = function (d) { if (CU.exiger()) { CU.emettre({ type: 'PROLONGATION', routine: d.r, mode: d.mode }); } };
  X['fermer-comptoir'] = function () {
    if (!CU.exiger()) { return; }
    var p = C.peut(A.etat, { type: 'FERMETURE' });
    if (!p.ok) { CU.dire(C.texteRefus(A.etat, p)); CU.rendre(); return; }
    CU.ouvrir('confirmer', { titre: 'Fermer le comptoir', texte: 'Les galets et les réserves qui restent s\u2019éteignent. Les droits acquis, les règles de maison, le Marché et le Carnet restent.',
      bouton: 'Fermer le comptoir', ev: { type: 'FERMETURE' }, ensuite: 'ardoise' });
  };

  /* ---------------------------------------------------------------- */
  /* 7. Les lignes                                                    */
  /* ---------------------------------------------------------------- */
  function lundiCible(qui) {
    var e = A.etat, l1 = dt.ajouterJours(e.semaine.lundi, 7);
    if (C.membresDeLaSemaine(e, l1).indexOf(qui) >= 0) { return l1; }
    return C.prochainLundiDePresence(e, qui, e.horloge.date);
  }
  function tempsLignes() {
    var e = A.etat, s = '', l1 = dt.ajouterJours(e.semaine.lundi, 7), cible = A.qui ? lundiCible(A.qui) : l1, choix = e.semaine.choixAnticipes[cible] || {};
    if (e.comptoir.etape >= 2) {
      return '<p class="fiche__chapeau">Depuis avril, les lignes ne se saisissent plus une à une : chacun tient sa part, et le dit au Marché.</p>' + cloture();
    }
    var ordre = e.membres.slice().sort(function (a, b) { return a.age - b.age; }).map(function (m) { return m.prenom; });
    s += '<p class="fiche__chapeau">Tour de rôle, le plus jeune d\u2019abord : ' + h(CU.liste(ordre)) + '. Jamais la même ligne trois semaines de suite.</p>';
    if (A.qui && cible !== l1) { s += '<p class="dit">« ' + h(prenom(A.qui)) + ', tu choisis pour ton retour, le ' + h(dt.dateJourMois(cible)) + '. »</p>'; }
    else if (A.qui) { s += '<p class="dit">« ' + h(prenom(A.qui)) + ', tu choisis pour la semaine du ' + h(dt.dateJourMois(cible)) + '. »</p>'; }
    s += '<div class="table-zone"><table class="registre registre--lignes"><thead><tr><th>Ligne</th><th>Valeur</th><th>Semaine du ' + h(dt.dateJourMois(cible)) + '</th><th></th></tr></thead><tbody>';
    e.bareme.forEach(function (l) {
      var c = CAT.lignes[l], t = choix[l] ? [].concat(choix[l]) : [], libre = c.chantier ? (A.qui && t.indexOf(A.qui) < 0) : !t.length;
      s += '<tr><td data-t="Ligne">' + h(c.nom) + '</td><td data-t="Valeur">' + I.brique(15) + ' <span class="chiffre">' + c.valeur + '</span></td>' +
        '<td data-t="Titulaire">' + (t.length ? t.map(function (id) { return '<span class="qui-ligne">' + CU.cachetDe(id, { taille: 24 }) + h(prenom(id)) + '</span>'; }).join(' ') : '<span class="sans">libre</span>') + '</td>' +
        '<td>' + (libre && A.qui ? btn('ligne-prendre', 'Je prends', { l: l }, 'btn--mini btn--brique') : '') + '</td></tr>';
    });
    s += '</tbody></table></div>';
    Object.keys(e.semaine.choixAnticipes).sort().forEach(function (sem) {
      if (sem === cible) { return; }
      var ch = e.semaine.choixAnticipes[sem];
      s += '<p class="fiche__note">Déjà choisi pour la semaine du ' + h(dt.dateJourMois(sem)) + ' : ' + h(Object.keys(ch).map(function (l) { return CAT.lignes[l].nom.toLowerCase() + ' (' + [].concat(ch[l]).map(prenom).join(', ') + ')'; }).join(' ; ')) + '.</p>';
    });
    return s + cloture();
  }
  function cloture() {
    return '<div class="fiche__gestes marche-clore">' + btn('marche-clore', 'Clore le Marché', {}, 'btn--plein') + '</div>';
  }
  X['ligne-prendre'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    var t = {}; t[d.l] = par;
    CU.emettre({ type: 'LIGNES_CHOISIES', semaine: lundiCible(par), titulaires: t });
  };
  function peutMener() {
    var e = A.etat, par = CU.exiger();
    if (!par) { return false; }
    if (par !== e.semaine.caissier && !CU.estAdulte(par)) { CU.dire('L\u2019étape suivante se touche par le Caissier, ' + prenom(e.semaine.caissier) + ', ou par un adulte.'); CU.rendre(); return false; }
    return true;
  }
  X['marche-clore'] = function () { if (peutMener()) { CU.emettre({ type: 'MARCHE_CLOS' }, { ensuite: function () { A.ui = {}; } }); } };
  X['marche-etape'] = function () {
    if (!peutMener()) { return; }
    CU.emettre({ type: 'MARCHE_ETAPE', etape: A.etat.marche.etape + 1 }, { ensuite: function () { A.ui = {}; racine.scrollTo(0, 0); } });
  };

  /* ---------------------------------------------------------------- */
  /* L'écran                                                          */
  /* ---------------------------------------------------------------- */
  E.marche = function () {
    var e = A.etat, s, n, t, dit;
    if (e.comptoir.ferme) {
      return CU.entete('Le Marché', 'Le comptoir est fermé ; le Marché continue.') + '<section class="fiche"><ol class="sept-temps">' +
        '<li><b>Le Carnet</b>, sur papier</li><li><b>Ce que je n\u2019ai pas tenu</b>, chacun son tour, adultes d\u2019abord</li><li><b>La sortie</b> de la quinzaine</li><li><b>Les règles</b> de maison</li></ol>' +
        '<p class="fiche__note">Quatre temps, sans écran. Plus rien ne se compte.</p></section>';
    }
    if (!e.marche) { return horsMarche(); }
    n = e.marche.etape; t = TEMPS[n];
    s = CU.entete('Le Marché du dimanche', h(prenom(e.semaine.caissier)) + ' tient la Caisse ; ' + h(prenom(e.semaine.temoin)) + ' est Témoin.');
    s += '<ol class="temps" aria-label="Les sept temps du Marché">';
    for (var i = 1; i <= 7; i++) {
      s += '<li class="temps__pas' + (i < n ? ' est-fait' : (i === n ? ' est-courant' : '')) + '"' + (i === n ? ' aria-current="step"' : '') + '><span class="temps__n chiffre">' + i + '</span><span class="temps__nom">' + TEMPS[i].nom + '</span>' + (i < n ? '<span class="hors-ecran"> — fait</span>' : '') + '</li>';
    }
    s += '</ol>';
    dit = t.dit;
    if (n === 7 && e.comptoir.etape < 2) { dit = prenom(e.membres.slice().sort(function (a, b) { return a.age - b.age; })[0].id) + ', tu commences.'; }
    s += '<section class="fiche temps-fiche temps-fiche--' + n + '"><header class="temps-fiche__tete"><h2 class="fiche__titre">' + h(t.nom) + '</h2><span class="temps-fiche__duree chiffre">' + t.duree + '</span>' +
      (dit ? '<p class="dit">« ' + h(dit) + ' »</p>' : '') + '</header>';
    s += [null, tempsCarnet, tempsReleves, tempsCaisse, tempsEchanges, tempsPaliers, tempsRegles, tempsLignes][n]();
    s += '</section>';
    if (n < 7) { s += '<div class="temps-suite">' + btn('marche-etape', 'Étape suivante : ' + TEMPS[n + 1].nom.toLowerCase(), {}, 'btn--plein') + '<span class="fiche__note">Se touche par le Caissier ou par un adulte.</span></div>'; }
    return s;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
