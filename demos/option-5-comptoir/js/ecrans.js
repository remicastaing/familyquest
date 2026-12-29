/*
 * Le Comptoir — les écrans : Ardoise, Comptoir, Carnet, Règles, Journal, Escalier.
 * Chaque écran est une fonction qui lit l'état et rend du HTML ; chaque geste
 * est une action qui émet un événement vers le moteur.
 */
(function (racine) {
  'use strict';
  var CU = racine.CU, A = CU.A, C = CU.C, D = CU.D, I = CU.I, CAT = CU.CAT, dt = CU.dt;
  var h = CU.h, M = CU.M, prenom = CU.prenom, de = CU.de, pluriel = CU.pluriel, btn = CU.btn, E = CU.ecrans, X = CU.actions;

  function entete(titre, sous) {
    return '<header class="entete"><h1 class="entete__titre">' + h(titre) + '</h1>' + (sous ? '<p class="entete__sous">' + sous + '</p>' : '') + '</header>';
  }
  function alerte(texte, boutons, classe) {
    return '<div class="annonce' + (classe ? ' annonce--' + classe : '') + '"><p>' + texte + '</p>' + (boutons ? '<div class="annonce__gestes">' + boutons + '</div>' : '') + '</div>';
  }
  function lien(ecran, texte, onglet, classe) {
    return '<a class="' + (classe || 'btn') + '" href="#' + ecran + '" data-a="aller" data-ecran="' + ecran + '"' + (onglet ? ' data-onglet="' + onglet + '"' : '') + '>' + texte + '</a>';
  }
  function reglageDe(r) {
    if (r.palier === 5) { return 'acquis'; }
    return C.nomPalier(r.palier, r.demi);
  }
  function droitDe(r) { return r.droit ? CAT.droits[r.droit.id].nom : ''; }
  function texteMinutes(m) {
    if (!m) { return ''; }
    if (m.utilise > 0) {
      return m.depassement > 0 ? m.utilise + ' min, ' + m.depassement + ' de trop' : 'reste ' + m.reste + ' min';
    }
    var s = m.disponible + ' min';
    if (m.debit > 0) { s += ' (' + pluriel(m.debit, 'retirée') + ' hier)'; }
    if (m.report > 0) { s += ' + ' + m.report + ' de report'; }
    return s;
  }
  function niveauSablier(m) {
    if (!m || m.total <= 0) { return 4; }
    var f = Math.min(1, m.utilise / m.total);
    return f >= 1 ? 4 : (f >= 0.66 ? 3 : (f >= 0.33 ? 2 : (f > 0 ? 1 : 0)));
  }
  CU.texteMinutes = texteMinutes; CU.niveauSablier = niveauSablier; CU.entete = entete; CU.lien = lien; CU.droitDe = droitDe; CU.alerte = alerte;

  /* ================================================================ */
  /* L'ARDOISE DU JOUR                                                */
  /* ================================================================ */
  function routineArdoise(r) {
    var e = A.etat, j = e.jour.routines[r.id] || null, attendue = C.attendueCeJour(e, r), qui = r.personne;
    var peutRappeler = A.qui && A.qui !== qui && (CU.estAdulte(A.qui) || A.qui === e.semaine.temoin);
    var tard = !!(A.ui.tard && A.ui.tard[r.id]);
    var s = '<div class="routine routine--p' + r.palier + '">';
    s += '<p class="routine__nom"><span>' + h(r.nom) + '</span><span class="routine__reglage">' + h(reglageDe(r)) +
      (r.palier <= 2 && r.heureFin ? ', avant ' + h(dt.heureFr(r.heureFin)) : '') + '</span></p>';
    if (r.palier === 5) {
      s += '<a class="routine__acquis" href="#escalier" data-a="aller" data-ecran="escalier">' + CU.tampon('Acquis · ' + dt.dateJourMois(r.acquisLe), 'vert') +
        (r.droit ? '<span class="routine__droit">' + h(droitDe(r)) + '</span>' : '') + '</a>';
      return s + '</div>';
    }
    if (r.depuis > e.horloge.date) { return s + '<p class="routine__dit">Commence le ' + h(dt.dateJourMois(r.depuis)) + '.</p></div>'; }
    if (r.palier === 3) { return s + '<p class="routine__dit">Tu déclares dimanche.</p></div>'; }
    if (r.palier === 4) {
      return s + '<p class="routine__dit">Palier Relais — rien à toucher.</p>' +
        (r.droit ? '<p class="routine__droit">Droit ' + h(r.droit.statut) + ' : ' + h(droitDe(r)) + '</p>' : '') + '</div>';
    }
    if (!attendue) { return s + '<p class="routine__dit">Pas aujourd\u2019hui.</p></div>'; }
    var bas = '';
    if (r.palier === 1) {
      s += '<div class="etapes">';
      r.etapes.forEach(function (id) {
        var et = null;
        CAT.modeles[r.modele].etapes.forEach(function (x) { if (x.id === id) { et = x; } });
        var etat = j && j.etapes[id], nom = CU.accorde(et.libelle, qui);
        s += '<button type="button" class="etape' + (etat ? ' etape--' + etat : '') + (A.ui.frais === r.id + ':' + id ? ' est-frais' : '') + '" data-a="etape" data-r="' + r.id + '" data-e="' + id + '" aria-label="' +
          h(nom + (etat === 'heure' ? ' : fait à l\u2019heure, un galet' : (etat === 'tard' ? ' : après l\u2019heure, pas de galet' : ' : à faire'))) + '">' +
          I.picto(et.picto, 28) + '<span class="etape__nom">' + h(nom) + '</span><span class="etape__marque">' +
          (etat === 'heure' ? I.galet(18) : (etat === 'tard' ? CU.zero() : '')) + '</span></button>';
      });
      s += '</div>';
      if (j && Object.keys(j.etapes).length >= r.etapes.length) { bas = ''; }
      else { bas += btn('tard', 'après l\u2019heure', { r: r.id }, 'btn--mini' + (tard ? ' est-arme' : ''), { 'aria-pressed': String(tard) }); }
    } else if (r.demi) {
      var noms = r.etapes.map(function (id) {
        var l = '';
        CAT.modeles[r.modele].etapes.forEach(function (x) { if (x.id === id) { l = CU.accorde(x.libelle, qui); } });
        return l.split(' ')[0].toLowerCase();
      });
      var mi = Math.ceil(noms.length / 2);
      [1, 2].forEach(function (k) {
        var n = j ? j.moities[k - 1] : null;
        var heure = k === 1 ? dt.ajouterMinutes(r.heureFin, -20) : r.heureFin;
        var quoi = (k === 1 ? noms.slice(0, mi) : noms.slice(mi)).join(', ');
        if (n === null) {
          s += btn('moitie', 'Avant ' + h(dt.heureFr(heure)) + ' — ' + h(quoi), { r: r.id, k: k }, 'btn--moitie moitie');
        } else {
          s += '<p class="routine__resultat moitie"><span>Avant ' + h(dt.heureFr(heure)) + ' — ' + h(quoi) + '</span>' + (n > 0 ? I.galets(n, 2, 15) : CU.zero()) + '</p>';
        }
      });
      if (!j || j.moities[0] === null || j.moities[1] === null) {
        bas += btn('tard', 'après l\u2019heure', { r: r.id }, 'btn--mini' + (tard ? ' est-arme' : ''), { 'aria-pressed': String(tard) });
      }
    } else if (j && j.bloc !== null) {
      s += '<p class="routine__resultat"><span>' + (j.tard ? 'Bloc après l\u2019heure' : (j.bloc === 4 ? 'Bloc fait, sans rappel' : (j.bloc === 2 ? 'Bloc fait, avec un rappel' : 'Bloc fait, deux rappels'))) + '</span>' +
        (j.bloc > 0 ? I.galets(j.bloc, 4, 15) : CU.zero()) + '</p>';
    } else {
      s += '<div class="routine__bloc">' + btn('bloc', 'Bloc fait', { r: r.id }, 'btn--plein btn--bloc') +
        btn('tard', 'après l\u2019heure', { r: r.id }, 'btn--mini' + (tard ? ' est-arme' : ''), { 'aria-pressed': String(tard) }) + '</div>';
    }
    var fini = j && ((r.palier === 1 && Object.keys(j.etapes).length >= r.etapes.length) || (r.palier === 2 && !r.demi && j.bloc !== null) ||
      (r.demi && j.moities[0] !== null && j.moities[1] !== null));
    if (j && j.rappels.length) { bas += '<span class="pastille pastille--rappel">' + pluriel(j.rappels.length, 'rappel') + '</span>'; }
    if (peutRappeler && !fini) { bas += btn('rappel', 'Rappel', { r: r.id }, 'btn--mini btn--rappel'); }
    if (bas) { s += '<div class="routine__bas">' + bas + '</div>'; }
    if (peutRappeler && !fini) { s += '<p class="routine__note">Un seul.' + (r.palier === 1 ? ' Muet au pas à pas : montre le pictogramme.' : '') + '</p>'; }
    return s + '</div>';
  }
  function lignesDe(qui) {
    var e = A.etat;
    return e.bareme.filter(function (l) { return C.titulairesDe(e, l).indexOf(qui) >= 0; });
  }
  function ligneArdoise(l, qui) {
    var e = A.etat, c = CAT.lignes[l], fait = e.jour.lignes[l], s;
    var faite = c.chantier ? false : !!fait;
    s = '<div class="ligne' + (faite ? ' ligne--faite' : '') + '"><p class="ligne__nom"><span>' + h(c.nom) + '</span>';
    if (e.comptoir.etape < 2) { s += '<span class="ligne__valeur" aria-label="' + pluriel(c.valeur, 'brique') + '">' + I.brique(16) + '<span class="chiffre">' + c.valeur + '</span></span>'; }
    s += '</p>';
    if (e.comptoir.etape >= 2) { return s + '</div>'; }
    if (faite) { return s + '<p class="ligne__etat">Fait aujourd\u2019hui' + (fait !== qui ? '' : '') + '.</p></div>'; }
    s += '<p class="ligne__fini">Fini quand : ' + h(c.fini) + '</p><div class="ligne__gestes">' +
      btn('ligne-faite', c.chantier ? 'Une tranche faite' : 'Fait', { l: l }, 'btn--mini btn--brique') +
      btn('ligne-decaler', 'Décaler', { l: l }, 'btn--mini') +
      btn('ouvrir', 'Relais', { d: 'ligne', l: l, t: qui }, 'btn--mini', { 'aria-label': 'Relais de ligne', title: 'Relais de ligne' }) + '</div></div>';
    return s;
  }
  function pastilleSablier(qui) {
    var e = A.etat, m = C.minutesDuJour(e, qui);
    if (!m) { return ''; }
    return '<button type="button" class="sablier-pastille" data-a="ouvrir" data-d="sablier" data-qui="' + qui + '" aria-label="Sablier ' + h(de(qui)) + ' : ' + h(texteMinutes(m)) + '">' +
      I.picto('sablier', 22) + '<span class="chiffre">' + h(texteMinutes(m)) + '</span>' + (m.facultatif ? '<span class="sablier-pastille__note">facultatif</span>' : '') + '</button>';
  }
  function bourseColonne(qui) {
    var e = A.etat, m = M(qui), b = e.bourses[qui], s;
    if (m.etal === 'ferme') {
      return '<p class="colonne__bourse colonne__bourse--ferme">Étal fermé le ' + h(dt.dateJourMois(m.etalFermeLe)) + '.</p>';
    }
    s = '<p class="colonne__bourse"><span class="colonne__bourse-n">' + I.galet(18) + '<b class="chiffre">' + b + '</b> ' + (b >= 2 ? 'galets' : 'galet') + ' dans ta bourse</span>';
    var cible = null;
    (e.etals.personnel[qui] || []).forEach(function (id) {
      var p = CAT.etals[id].prix;
      if (p > b && (!cible || p < CAT.etals[cible].prix)) { cible = id; }
    });
    if (cible) { s += '<span class="colonne__manque">Il te manque ' + pluriel(CAT.etals[cible].prix - b, 'galet') + ' pour ' + h(CAT.etals[cible].court || CAT.etals[cible].nom) + '.</span>'; }
    return s + '</p>';
  }
  function colonne(qui, courante) {
    var e = A.etat, m = M(qui), js = dt.jourSemaine(e.horloge.date), choisie = A.qui === qui, s;
    var rs = e.routines.filter(function (r) { return r.personne === qui; });
    s = '<section class="colonne' + (choisie ? ' est-choisie' : '') + (courante ? ' est-courante' : '') + '" data-colonne="' + qui + '" aria-label="Colonne ' + h(de(qui)) + '">';
    s += '<button type="button" class="colonne__tete" data-a="qui" data-id="' + qui + '" aria-pressed="' + choisie + '">' + CU.cachetDe(qui, { taille: 44, choisi: choisie }) +
      '<span class="colonne__prenom">' + h(m.prenom) + '</span><span class="colonne__insignes">' +
      (e.semaine.caissier === qui ? '<span class="insigne">' + (m.genre === 'f' ? 'Caissière' : 'Caissier') + '</span>' : '') +
      (e.semaine.temoin === qui ? '<span class="insigne">Témoin</span>' : '') + '</span></button>';
    if (C.estJourDeReprise(e, qui)) { s += '<p class="colonne__reprise">Jour de reprise — ne compte pas pour l\u2019Escalier</p>'; }
    if (choisie) { s += bourseColonne(qui); }
    s += '<div class="colonne__corps">';
    var enCours = rs.filter(function (r) { return r.palier < 5; });
    if (js >= 6) {
      s += '<p class="colonne__dit">Pas de routine aujourd\u2019hui.</p>';
    } else if (!enCours.length && e.comptoir.etape >= 4) {
      s += '<p class="colonne__dit">Rien à toucher.</p>';
      rs.forEach(function (r) { s += routineArdoise(r); });
    } else {
      rs.forEach(function (r) { s += routineArdoise(r); });
    }
    var ls = lignesDe(qui);
    s += '<div class="lignes"><p class="colonne__section">Lignes' + (e.comptoir.etape >= 2 ? '<span> la part se dit au Marché</span>' : '') + '</p>';
    if (!ls.length) { s += '<p class="colonne__dit">Pas de ligne cette semaine.</p>'; }
    ls.forEach(function (l) { s += ligneArdoise(l, qui); });
    s += '</div></div>';
    s += '<div class="colonne__pied">' + pastilleSablier(qui) + '</div>';
    return s + '</section>';
  }
  function caisseBas() {
    var e = A.etat, config = e.semaine.config, solde = C.soldeCaisse(e), apport = C.apportSemaine(e), obj = C.objectif(e), visee = e.caisses[config].visee, s;
    if (e.comptoir.etape >= 3) {
      var ps = C.prochaineSortie(e);
      return '<a class="caisse-bas caisse-bas--sortie" href="#comptoir" data-a="aller" data-ecran="comptoir" data-onglet="commun">' + I.picto('calendrier', 26) +
        '<span class="caisse-bas__texte"><b>' + (ps ? 'Prochaine sortie : ' + h(dt.dateLongue(ps.date, true)) : 'Prochaine sortie : à choisir au Marché') + '</b>' +
        (ps ? '<span>' + h(CU.majuscule(CAT.etals[ps.ligne].court || CAT.etals[ps.ligne].nom)) + '</span>' : '') + '</span></a>';
    }
    s = '<a class="caisse-bas" href="#comptoir" data-a="aller" data-ecran="comptoir" data-onglet="commun">' +
      '<span class="caisse-bas__muret">' + I.muret(apport, obj, { largeur: 150 }) + '</span>' +
      '<span class="caisse-bas__texte"><b>' + h(CU.nomCaisse(e)) + ' : ' + CU.chiffre(solde) + ' ' + (solde >= 2 ? 'briques' : 'brique') + '</b>' +
      '<span>cette semaine : <span class="chiffre">' + apport + '</span> sur <span class="chiffre">' + obj + '</span></span>';
    if (visee) {
      var manque = C.ilManque(e, { config: config, ligne: visee });
      s += '<span>' + (manque > 0 ? 'il manque ' + pluriel(manque, 'brique') + ' pour ' + h(CAT.etals[visee].court) : 'de quoi s\u2019offrir ' + h(CAT.etals[visee].court)) + '</span>';
    }
    return s + '</span></a>';
  }
  function ceQuiReste() {
    var e = A.etat, cl = e.cloture || { acquis: [], prolongees: [], eteints: { galets: {}, reserves: {} } }, s;
    var js = dt.jourSemaine(e.horloge.date), prochain = dt.ajouterJours(e.horloge.date, js === 7 ? 7 : 7 - js);
    s = entete('Ce qui reste', 'Le comptoir a fermé le ' + h(dt.dateLongue(e.comptoir.fermeture)) + '. Plus de galets, plus de briques, plus de sablier.');
    s += '<div class="reste">';
    s += '<section class="fiche reste__regles"><h2 class="fiche__titre">Les règles de maison</h2><ol class="regles-maison">';
    e.reglesMaison.forEach(function (r) { s += '<li>' + h(r.texte) + '</li>'; });
    s += '</ol><p class="fiche__note">Valables pour les adultes.</p></section>';
    s += '<section class="fiche reste__acquis"><h2 class="fiche__titre">Les droits acquis</h2><ul class="acquis-liste">';
    e.membres.forEach(function (m) {
      cl.acquis.filter(function (a) { return a.qui === m.id; }).forEach(function (a) {
        s += '<li>' + CU.cachetDe(m.id, { taille: 30 }) + '<span><b>' + h(a.nom) + ' ' + h(m.de) + '</b> — acquis le <span class="chiffre">' + h(dt.dateMoyenne(a.le)) + '</span>' +
          (a.droit ? '<br><span class="acquis-liste__droit">' + h(CAT.droits[a.droit].nom) + '</span>' : '') + '</span></li>';
      });
    });
    s += '</ul>';
    cl.prolongees.forEach(function (p) {
      s += '<p class="fiche__note"><b>' + h(p.nom) + ' ' + h(de(p.qui)) + '</b> continue ' + (p.mode === 'aide-papier' ? 'avec une aide sur papier, sans galets' : 'trois mois de plus') + '.</p>';
    });
    s += '</section>';
    s += '<section class="fiche reste__marche"><h2 class="fiche__titre">Le Marché continue</h2>' +
      '<p class="reste__date">Prochain Marché : <b>' + h(dt.dateLongue(prochain)) + '</b></p>' +
      '<p>Quatre temps : le Carnet, ce que je n\u2019ai pas tenu, la sortie, les règles. Le Carnet continue sur papier.</p>';
    var g = Object.keys(cl.eteints.galets || {}).map(function (id) { return pluriel(cl.eteints.galets[id], 'galet') + ' ' + de(id); });
    var rsv = Object.keys(cl.eteints.reserves || {}).map(function (c) { return pluriel(cl.eteints.reserves[c], 'brique'); });
    if (g.length || rsv.length) {
      s += '<p class="fiche__note">Éteints à la fermeture : ' + h(CU.liste(g.concat(rsv.length ? ['les réserves (' + rsv.join(' et ') + ')'] : []))) + '.</p>';
    }
    s += '<div class="fiche__gestes">' + btn('ouvrir', 'Relevé de clôture', { d: 'cloture' }, 'btn--plein') + '</div></section>';
    return s + '</div>';
  }
  E.ardoise = function () {
    var e = A.etat, s, js = dt.jourSemaine(e.horloge.date);
    if (e.comptoir.ferme) { return ceQuiReste(); }
    var ids = C.presents(e);
    var courante = (A.ui.colonne && ids.indexOf(A.ui.colonne) >= 0) ? A.ui.colonne : ((A.qui && ids.indexOf(A.qui) >= 0) ? A.qui : ids[0]);
    var momentTexte = { matin: 'le matin', journee: 'dans la journée', soir: 'le soir' }[e.horloge.moment] || '';
    s = entete('L\u2019Ardoise du jour', h(CU.majuscule(dt.JOURS[js])) + (momentTexte ? ', ' + momentTexte : '') + '. ' +
      (A.qui ? 'C\u2019est ' + h(prenom(A.qui)) + ' qui touche.' : 'Touche ton cachet d\u2019abord.'));
    if (e.marchesManques >= 2) {
      s += alerte((e.marchesManques === 2 ? 'Deux' : e.marchesManques) + ' Marchés manqués. On le tient, on le déplace, ou on met le comptoir en sommeil ?',
        lien('marche', 'Aller au Marché') + btn('ouvrir', 'Mettre en sommeil', { d: 'sommeil' }), 'forte');
    }
    if (e.joursBlancs >= 5) {
      s += alerte(pluriel(e.joursBlancs, 'jour') + ' sans un geste. Ces jours ne comptent pas pour l\u2019Escalier.', btn('ouvrir', 'Rattrapage', { d: 'rattrapage' }, 'btn--plein'));
    }
    if (e.marche) { s += alerte('Le Marché est ouvert.', lien('marche', 'Aller au Marché', null, 'btn btn--plein')); }
    else if (e.semaine.close) { s += alerte('Marché clos : la semaine est close. La suite lundi.'); }
    else if (js === 7) { s += alerte('C\u2019est dimanche : le Marché se tient aujourd\u2019hui.', lien('marche', 'Aller au Marché', null, 'btn btn--plein')); }
    if (e.treves.some(function (t) { return !t.reparation; })) { s += alerte('Une Trêve est en cours : dix minutes, puis une phrase chacun.', btn('ouvrir', 'Reprendre la Trêve', { d: 'treve' })); }
    if (!ids.length) { return s + CU.vide('Tout le monde est en sommeil aujourd\u2019hui.'); }
    s += '<div class="colonnes-points" role="group" aria-label="Colonnes">';
    ids.forEach(function (id) {
      s += '<button type="button" class="point" data-a="colonne" data-id="' + id + '" aria-pressed="' + (id === courante) + '" aria-label="Colonne ' + h(de(id)) + '">' +
        CU.cachetDe(id, { taille: 28, choisi: id === courante }) + '<span class="point__nom" aria-hidden="true">' + h(prenom(id)) + '</span></button>';
    });
    s += '</div>';
    s += '<div class="colonnes colonnes--' + ids.length + '">';
    ids.forEach(function (id) { s += colonne(id, id === courante); });
    s += '</div>';
    /* lignes du barème sans titulaire cette semaine */
    if (e.comptoir.etape < 2) {
      var libres = e.bareme.filter(function (l) { return C.titulairesDe(e, l).length === 0 && !CAT.lignes[l].chantier; });
      if (libres.length && Object.keys(e.semaine.titulaires).length < e.bareme.length) {
        s += '<section class="libres"><h2 class="libres__titre">Lignes sans titulaire cette semaine</h2><div class="libres__liste">';
        libres.forEach(function (l) {
          var c = CAT.lignes[l], fait = e.jour.lignes[l];
          s += '<div class="libre"><span class="libre__nom">' + h(c.nom) + '</span><span class="ligne__valeur" aria-label="' + pluriel(c.valeur, 'brique') + '">' + I.brique(16) + '<span class="chiffre">' + c.valeur + '</span></span>' +
            (fait ? '<span class="ligne__etat">fait par ' + h(prenom(fait)) + '</span>' : btn('ligne-faite', 'Fait', { l: l }, 'btn--mini btn--brique')) + '</div>';
        });
        s += '</div></section>';
      }
    }
    s += '<div class="ardoise-bas">' + caisseBas() + '<div class="ardoise-bas__gestes">' +
      btn('ouvrir', I.picto('cloche', 22) + '<span>Trêve</span>', { d: 'treve' }, 'btn--icone') +
      btn('ouvrir', 'À voir dimanche', { d: 'avoir' }) +
      (CU.estAdulte(A.qui) ? btn('ouvrir', 'Levée', { d: 'levee' }) + btn('ouvrir', 'Résumé du jour', { d: 'resume' }) : '') +
      '</div></div>';
    return s;
  };
  X['colonne'] = function (d) { A.ui.colonne = d.id; CU.rendre(); };
  X['tard'] = function (d) { A.ui.tard = A.ui.tard || {}; A.ui.tard[d.r] = !A.ui.tard[d.r]; CU.rendre(); };
  function aLHeure(r) { return !(A.ui.tard && A.ui.tard[r]); }
  function desarmer(r) { if (A.ui.tard) { A.ui.tard[r] = false; } }
  X['etape'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'ETAPE_FAITE', routine: d.r, etape: d.e, par: par, aLHeure: aLHeure(d.r) }, { ensuite: function () { desarmer(d.r); A.ui.frais = d.r + ':' + d.e; } });
  };
  X['bloc'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'BLOC_DECLARE', routine: d.r, par: par, aLHeure: aLHeure(d.r) }, { ensuite: function () { desarmer(d.r); } });
  };
  X['moitie'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'MOITIE_DECLAREE', routine: d.r, moitie: +d.k, par: par, aLHeure: aLHeure(d.r) }, { ensuite: function () { desarmer(d.r); } });
  };
  X['rappel'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'RAPPEL_DONNE', routine: d.r, par: par });
  };
  X['ligne-faite'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    var ev = { type: 'LIGNE_FAITE', ligne: d.l, par: par };
    if (CAT.lignes[d.l].chantier) { ev.tranches = 1; }
    CU.emettre(ev);
  };
  X['ligne-decaler'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    if (CU.emettre({ type: 'LIGNE_DECALEE', ligne: d.l, par: par }, { silencieux: true })) { CU.dire(CAT.lignes[d.l].nom + ' : décalée à demain. Rien n\u2019est retiré.', 'note'); }
    CU.rendre();
  };

  /* ================================================================ */
  /* LE COMPTOIR                                                      */
  /* ================================================================ */
  var MOTS_ETAL = { PETIT_ETAL: 'Réservé aux routines pas à pas', DEJA_SOIR: 'Déjà un échange ce soir', ETAL_SOIR_JOURS: 'Ouvert du lundi au vendredi', ETAL_SEMAINE: 'Ouvre samedi.' };
  function etatLigneEtal(etal, id) {
    var e = A.etat, p;
    if (!A.qui) { return '<span class="etal__etat">Touche ton cachet d\u2019abord.</span>'; }
    p = C.peut(e, { type: 'ECHANGE', qui: A.qui, etal: etal, ligne: id, par: A.qui });
    if (p.ok) { return btn('ouvrir', 'Échanger', { d: 'echange', etal: etal, ligne: id }, 'btn--plein btn--galet'); }
    if (p.raison === 'BOURSE') { return '<span class="etal__etat">Il te manque ' + pluriel(p.donnees.manque, 'galet') + '</span>'; }
    return '<span class="etal__etat">' + h(MOTS_ETAL[p.raison] || C.texteRefus(e, p)) + '</span>';
  }
  function ligneEtal(etal, id) {
    var l = CAT.etals[id];
    return '<li class="etal__ligne"><span class="etal__nom">' + h(CU.nomEtal(id, A.qui)) + '<small>' + h(l.nature) + '</small></span>' +
      '<span class="etal__prix" aria-label="' + pluriel(l.prix, 'galet') + '">' + I.galet(18) + '<span class="chiffre">' + l.prix + '</span></span>' +
      '<span class="etal__geste">' + etatLigneEtal(etal, id) + '</span></li>';
  }
  CU.ligneEtal = ligneEtal;
  function bonsComptoir() {
    var e = A.etat, s = '<section class="fiche bons"><h2 class="fiche__titre">Bons</h2>';
    var a = e.bons.filter(function (b) { return !b.remisLe; }), remis = e.bons.filter(function (b) { return b.remisLe; }).slice(-3).reverse();
    if (!a.length) { s += CU.vide('Rien à remettre.'); }
    else {
      s += '<ul class="bons__liste">';
      a.forEach(function (b) {
        s += '<li class="bon"><span class="bon__texte">À remettre : <b>' + h(CU.nomBon(b)) + '</b> <span class="bon__qui">(' + (b.qui === 'tous' ? 'tous' : h(prenom(b.qui))) + ', ' +
          h(dt.JOURS[dt.jourSemaine(b.date)]) + ' <span class="chiffre">' + (+b.date.slice(8)) + '</span>' + (b.prevuLe ? ' — prévu le ' + h(dt.dateJourMois(b.prevuLe)) : '') + ')</span></span>' +
          btn('bon-remis', 'Remis', { bon: b.id }, 'btn--mini') + '</li>';
      });
      s += '</ul>';
    }
    if (remis.length) {
      s += '<ul class="bons__liste bons__liste--remis">';
      remis.forEach(function (b) {
        s += '<li class="bon bon--remis"><span class="bon__texte">' + h(CU.majuscule(CU.nomBon(b))) + ' <span class="bon__qui">(' + (b.qui === 'tous' ? 'tous' : h(prenom(b.qui))) + ', ' + h(dt.dateJourMois(b.remisLe)) + ')</span></span>' +
          CU.tampon('Remis', 'encre') + '</li>';
      });
      s += '</ul>';
    }
    return s + '</section>';
  }
  function etalCommun() {
    var e = A.etat, config = e.semaine.config, solde = C.soldeCaisse(e), s = '', autre;
    if (e.comptoir.etape >= 3) {
      s += '<h2 class="fiche__titre">Calendrier des sorties</h2>';
      var sorties = e.sorties.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      if (!sorties.length) { s += CU.vide('Aucune sortie inscrite. La prochaine se choisit au Marché, un dimanche sur deux.'); }
      else {
        s += '<ul class="sorties">';
        sorties.forEach(function (x) {
          s += '<li class="' + (x.date < e.horloge.date ? 'sortie sortie--passee' : 'sortie') + '"><span class="chiffre">' + h(dt.dateLongue(x.date, true)) + '</span><span>' + h(CU.majuscule(CAT.etals[x.ligne].court || CAT.etals[x.ligne].nom)) + '</span></li>';
        });
        s += '</ul>';
      }
      s += '<p class="reserve">Réserve : <span class="chiffre">' + solde + '</span> ' + (solde >= 2 ? 'briques' : 'brique') + '</p>' +
        '<p class="fiche__note">La sortie de la quinzaine est de droit quand la maison tourne : au moins quatre parts sur cinq dites « tenues ».</p>';
      return s;
    }
    s += '<div class="caisse"><div class="caisse__muret">' + I.muret(C.apportSemaine(e), C.objectif(e), { largeur: 230 }) + '<p class="caisse__legende">' + CU.simule('le muret remplace ici la boîte de briques de bois — simulé dans ce démonstrateur') + '</p></div>' +
      '<div class="caisse__texte"><h2 class="fiche__titre">' + h(CU.nomCaisse(e)) + '</h2>' +
      '<p class="caisse__solde"><span class="compteur compteur--brique">' + solde + '</span> ' + (solde >= 2 ? 'briques' : 'brique') + '</p>' +
      '<p>Cette semaine : <span class="chiffre">' + C.apportSemaine(e) + '</span> sur un objectif de <span class="chiffre">' + C.objectif(e) + '</span>.</p>';
    if (e.caisses[config].visee) {
      var v = e.caisses[config].visee, manque = C.ilManque(e, { config: config, ligne: v });
      s += '<p>On vise ' + h(CAT.etals[v].court) + ' : ' + (manque > 0 ? 'il manque ' + pluriel(manque, 'brique') + '.' : 'c\u2019est possible.') + '</p>';
    }
    Object.keys(e.caisses).forEach(function (c) {
      if (c !== config) { autre = c; }
    });
    if (autre) { s += '<p class="fiche__note">' + h(CU.nomCaisse(e, autre)) + ' (' + h(e.calendrier.configurations[autre].libelle) + ') : <span class="chiffre">' + e.caisses[autre].solde + '</span> briques, en sommeil cette semaine.</p>'; }
    s += '</div></div><ul class="etal">';
    e.etals.commun.forEach(function (id) {
      var l = CAT.etals[id], manque = l.prix - solde;
      s += '<li class="etal__ligne"><span class="etal__nom">' + h(l.nom) + '<small>' + h(l.nature) + '</small></span>' +
        '<span class="etal__prix" aria-label="' + pluriel(l.prix, 'brique') + '">' + I.brique(18) + '<span class="chiffre">' + l.prix + '</span></span>' +
        '<span class="etal__geste"><span class="etal__etat' + (manque <= 0 ? ' etal__etat--oui' : '') + '">' + (manque > 0 ? 'Il manque ' + pluriel(manque, 'brique') : 'Possible — se vote au Marché') + '</span></span></li>';
    });
    return s + '</ul>';
  }
  E.comptoir = function () {
    var e = A.etat, s, m = A.qui ? M(A.qui) : null, og = A.onglet.comptoir, liste;
    if (e.comptoir.ferme) {
      return entete('Le Comptoir') + '<div class="fiche ferme">' + CU.tampon('Fermé', 'encre') + '<p class="ferme__texte">Le comptoir est fermé.</p>' +
        '<p>Depuis le ' + h(dt.dateLongue(e.comptoir.fermeture)) + ', plus rien ne s\u2019échange ici. Les droits acquis restent.</p>' + lien('ardoise', 'Voir ce qui reste', null, 'btn btn--plein') + '</div>';
    }
    s = entete('Le Comptoir');
    s += '<section class="bourse">';
    if (!m) { s += '<p class="bourse__vide">Touche ton cachet d\u2019abord : ta bourse ne se montre qu\u2019à toi.</p>'; }
    else if (m.etal === 'ferme') {
      s += '<div class="bourse__texte"><h2 class="bourse__titre">Étal ' + h(m.de) + ' : fermé</h2><p>' +
        (m.etalMotif === 'acquis' ? 'Fermé : toutes tes routines sont acquises.' : 'Tu es sorti' + (m.genre === 'f' ? 'e' : '') + ' de l\u2019étal le ' + h(dt.dateJourMois(m.etalFermeLe)) + '. Ta part, les règles et le Marché restent.') + '</p></div>';
    } else {
      var b = e.bourses[m.id];
      s += '<div class="bourse__bocal">' + I.bocal(b, { largeur: 104 }) + '</div><div class="bourse__texte"><h2 class="bourse__titre">Bourse ' + h(m.de) + ' : <span class="compteur compteur--galet">' + b + '</span> ' + (b >= 2 ? 'galets' : 'galet') + '</h2>' +
        '<p class="bourse__note">À la maison, un vrai bocal. ' + CU.simule() + '</p>' +
        (b > 60 ? '<p class="bourse__plafond">Au-delà de 60, l\u2019excédent s\u2019éteint au Marché. Échange au moins ' + pluriel(b - 60, 'galet') + ' d\u2019ici là.</p>' : '') + '</div>';
    }
    s += '</section>';
    liste = [];
    if (C.petitEtalVisible(e)) { liste.push({ id: 'soir', nom: 'Petit étal du soir' }); }
    liste.push({ id: 'personnel', nom: 'Étal personnel' });
    liste.push({ id: 'commun', nom: e.comptoir.etape >= 3 ? 'Calendrier des sorties' : 'Étal commun' });
    if (!liste.some(function (o) { return o.id === og; })) { og = 'personnel'; }
    s += CU.onglets('comptoir', liste, og);
    s += '<section class="fiche etal-fiche" role="tabpanel">';
    if (og === 'soir') {
      s += '<p class="fiche__chapeau">Du lundi au vendredi, un échange par soir, pour qui a une routine pas à pas.</p><ul class="etal">';
      e.etals.soir.forEach(function (id) { s += ligneEtal('soir', id); });
      s += '</ul>';
    } else if (og === 'personnel') {
      if (!m) { s += CU.vide('Touche ton cachet d\u2019abord : chacun a son étal.'); }
      else if (m.etal === 'ferme') {
        s += CU.vide(m.etalMotif === 'acquis' ? 'Fermé : toutes tes routines sont acquises.' : 'Tu es sorti' + (m.genre === 'f' ? 'e' : '') + ' de l\u2019étal le ' + dt.dateJourMois(m.etalFermeLe) + '. Ta part, les règles et le Marché restent.');
      } else {
        s += '<p class="fiche__chapeau">L\u2019étal ' + h(m.de) + ' ouvre le samedi et au Marché. Même prix pour tous ; le privilège grandit avec l\u2019âge.</p><ul class="etal">';
        (e.etals.personnel[m.id] || []).forEach(function (id) { s += ligneEtal('personnel', id); });
        s += '</ul>';
      }
    } else { s += etalCommun(); }
    s += '</section>';
    if (!C.petitEtalVisible(e)) { s += '<p class="note-etape">Petit étal du soir : fermé depuis avril, faute de routine pas à pas.</p>'; }
    s += bonsComptoir();
    return s;
  };
  X['bon-remis'] = function (d) {
    var par = CU.exiger(); if (!par) { return; }
    CU.emettre({ type: 'BON_REMIS', bon: d.bon, par: par });
  };

  /* ================================================================ */
  /* LE CARNET DES MERCIS                                             */
  /* ================================================================ */
  E.carnet = function () {
    var e = A.etat, s = entete('Le Carnet des mercis', 'Un merci s\u2019écrit par celui qui a été aidé. Il ne vaut rien, et il compte.');
    var ferme = e.comptoir.ferme, f = A.ui.merci;
    if (ferme) { s += alerte('Lecture seule. Le Carnet continue sur papier.'); }
    else if (f) {
      s += '<section class="fiche merci-forme"><h2 class="fiche__titre">Écrire un merci</h2>';
      if (!A.qui) { s += CU.vide('Touche ton cachet d\u2019abord : un merci porte le nom de celui qui l\u2019écrit.'); }
      else {
        s += '<p class="champ__titre">De ' + h(prenom(A.qui)) + ', pour :</p><div class="cachets">';
        e.membres.forEach(function (m) {
          if (m.id !== A.qui) { s += CU.cachetBtn(m.id, 'merci-a', {}, { presse: f.a === m.id }); }
        });
        s += '</div><label class="champ__titre" for="merci-texte">Le mot (140 caractères au plus)</label>' +
          '<textarea id="merci-texte" class="champ" rows="3" maxlength="140" data-champ="merci">' + h(CU.valeur('merci')) + '</textarea>' +
          '<div class="fiche__gestes">' + btn('merci-dicter', I.picto('micro', 20) + '<span>Dicter — simulé</span>', {}, 'btn--icone') + CU.simule() +
          btn('merci-inscrire', 'Inscrire au Carnet', {}, 'btn--plein btn--prune') + btn('merci-annuler', 'Annuler') + '</div>';
      }
      s += '</section>';
    } else {
      s += '<div class="carnet-gestes">' + btn('merci-ouvrir', I.picto('plume', 22) + '<span>Écrire un merci</span>', {}, 'btn--plein btn--prune btn--icone') + '</div>';
    }
    if (!e.carnet.length) { return s + CU.vide('Rien encore. Un merci s\u2019écrit par celui qui a été aidé.'); }
    s += '<ol class="carnet">';
    e.carnet.slice().reverse().forEach(function (m) {
      s += '<li class="mot"><p class="mot__tete"><span class="chiffre">' + h(dt.dateLongue(m.date, true)) + '</span> — ' + h(prenom(m.de)) + ' à ' + h(prenom(m.a)) + '</p>' +
        '<p class="mot__texte">' + h(m.texte) + '</p><p class="mot__lu">' + (m.luLe ? 'lu au Marché du ' + h(dt.dateJourMois(m.luLe)) : 'à relire dimanche') + '</p></li>';
    });
    return s + '</ol>';
  };
  X['merci-ouvrir'] = function () { A.ui.merci = { a: null }; CU.rendre(); };
  X['merci-annuler'] = function () { A.ui.merci = null; CU.champ('merci', ''); CU.rendre(); };
  X['merci-a'] = function (d) { A.ui.merci = A.ui.merci || {}; A.ui.merci.a = d.id; CU.rendre(); };
  X['merci-dicter'] = function () {
    var ex = CAT.mercisExemples, i = (A.ui.dictee || 0) % ex.length;
    A.ui.dictee = i + 1;
    CU.champ('merci', ex[i]); CU.rendre();
  };
  X['merci-inscrire'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    var f = A.ui.merci || {};
    if (!f.a) { CU.dire('Pour qui ? Touche un cachet.'); CU.rendre(); return; }
    CU.emettre({ type: 'MERCI_ECRIT', de: par, a: f.a, texte: CU.valeur('merci'), par: par }, { ensuite: function () { A.ui.merci = null; CU.champ('merci', ''); } });
  };

  /* ================================================================ */
  /* LES RÈGLES                                                       */
  /* ================================================================ */
  function signatures(ids, quand) {
    return '<div class="signatures"><span class="signatures__titre">Signé' + (quand ? ' le ' + h(quand) : '') + '</span>' +
      ids.map(function (id) { return '<span class="signature">' + CU.cachetDe(id, { taille: 30 }) + '<span>' + h(prenom(id)) + '</span></span>'; }).join('') + '</div>';
  }
  function reglesBareme() {
    var e = A.etat, s = '', tous = e.membres.map(function (m) { return m.id; });
    s += '<p class="fiche__chapeau">Tout ce qui a une valeur est écrit ici. Le reste se demande comme avant.</p>';
    s += '<h2 class="fiche__titre">Routines — en galets</h2><div class="table-zone"><table class="registre"><thead><tr><th>Routine</th><th>Pour</th><th>Réglage</th><th>Valeur</th></tr></thead><tbody>';
    e.routines.forEach(function (r) {
      s += '<tr><td data-t="Routine">' + h(r.nom) + '</td><td data-t="Pour">' + h(prenom(r.personne)) + '</td><td data-t="Réglage">' + h(reglageDe(r)) + '</td><td data-t="Valeur">' +
        (r.palier >= 4 ? 'plus de galets : un droit' : I.galet(15) + ' <span class="chiffre">4</span> par jour au plus') + '</td></tr>';
    });
    s += '</tbody></table></div>';
    s += '<h2 class="fiche__titre">Lignes — en briques</h2>';
    if (e.comptoir.etape >= 2) { s += '<p class="note-etape">Depuis avril, les lignes ne se saisissent plus une à une : chacun dit « part tenue » au Marché.</p>'; }
    s += '<div class="table-zone"><table class="registre"><thead><tr><th>Ligne</th><th>Âge</th>' + (e.comptoir.etape < 2 ? '<th>Valeur</th>' : '') + '<th>Fini quand</th></tr></thead><tbody>';
    e.bareme.forEach(function (l) {
      var c = CAT.lignes[l];
      s += '<tr><td data-t="Ligne">' + h(c.nom) + '</td><td data-t="Âge">' + h(c.adulte ? 'adulte' : c.age) + '</td>' +
        (e.comptoir.etape < 2 ? '<td data-t="Valeur">' + I.brique(15) + ' <span class="chiffre">' + c.valeur + '</span></td>' : '') + '<td data-t="Fini quand">' + h(c.fini) + '</td></tr>';
    });
    s += '</tbody></table></div>';
    (e.notesBareme || []).forEach(function (n) { s += '<p class="fiche__note fiche__note--signee">' + h(n) + '</p>'; });
    s += '<p class="fiche__note">' + h(CAT.horsBareme) + ' ' + h(CAT.avertissementObjet) + '</p>';
    s += signatures(tous, dt.dateMoyenne(e.comptoir.installation));
    s += '<div class="fiche__gestes">' + btn('ouvrir', I.picto('imprimante', 20) + '<span>Imprimer — simulé</span>', { d: 'imprimer', quoi: 'bareme' }, 'btn--icone') + CU.simule() + '</div>';
    s += '<aside class="encart"><div class="encart__dessin">' + I.tableauCuisine() + '</div><div><h3 class="encart__titre">Le tableau de la cuisine</h3>' +
      '<p>Trois colonnes de post-it : à faire, fait, acquis. C\u2019est lui que l\u2019on regarde en passant ; l\u2019écran ne sert qu\u2019à tenir le registre.</p>' +
      '<div class="fiche__gestes">' + btn('ouvrir', I.picto('appareil', 20) + '<span>Photographier le tableau — simulé</span>', { d: 'photo' }, 'btn--icone') + CU.simule() + '</div></div></aside>';
    s += '<details class="hors"><summary>Ce qui n\u2019a pas de valeur</summary><ul>';
    CAT.horsComptoir.forEach(function (x) { s += '<li>' + h(x.ligne) + ' <span class="hors__dit">— ' + h(x.dit) + '</span></li>'; });
    return s + '</ul></details>';
  }
  function reglesReglages() {
    var e = A.etat, s = '<p class="fiche__chapeau">Trois réglages, un même maximum : quatre galets par routine et par jour.</p>';
    var J = { 1: 'J01', 2: 'J02', 3: 'J03' };
    e.membres.forEach(function (m) {
      var rs = e.routines.filter(function (r) { return r.personne === m.id; });
      s += '<div class="reglage"><div class="reglage__qui">' + CU.cachetDe(m.id, { taille: 36 }) + '<span>' + h(m.prenom) + '<small>' + m.age + ' ans</small></span></div><ul class="reglage__liste">';
      rs.forEach(function (r) {
        s += '<li><b>' + h(r.nom) + '</b> <span class="pastille">' + h(reglageDe(r)) + '</span><span class="reglage__phrase">' +
          h(r.palier === 5 ? 'Acquise : plus rien à payer, le droit reste.' : (r.palier === 4 ? 'Relais : plus de galets, un droit provisoire.' : CAT.justifications[J[r.palier]].phrase)) + '</span></li>';
      });
      s += '</ul></div>';
    });
    return s + '<p class="fiche__note">' + h(CAT.justifications.J04.phrase) + ' ' + h(CAT.justifications.J10.phrase) + '</p>';
  }
  function reglesEquite() {
    var e = A.etat, s = '<p class="fiche__chapeau">Cinq minutes par année d\u2019âge. Une brique vaut une brique à tout âge : c\u2019est la part qui change.</p>';
    s += '<div class="table-zone"><table class="registre registre--equite"><thead><tr><th>Qui</th><th>Âge</th><th>Part de la semaine</th><th>Soit</th><th>Minutes d\u2019écran, jour d\u2019école</th></tr></thead><tbody>';
    e.membres.forEach(function (m) {
      s += '<tr><td data-t="Qui"><span class="qui-ligne">' + CU.cachetDe(m.id, { taille: 28 }) + h(m.prenom) + '</span></td><td data-t="Âge"><span class="chiffre">' + m.age + '</span> ans</td>' +
        '<td data-t="Part">' + I.brique(15) + ' <span class="chiffre">' + m.part + '</span>' + (m.joursParSemaine ? ' <small>(' + m.joursParSemaine + ' jours sur 7 : ' + C.part(e, m.id) + ')</small>' : '') + '</td>' +
        '<td data-t="Soit"><span class="chiffre">' + (m.part * 5) + '</span> min de maison</td>' +
        '<td data-t="Minutes">' + I.picto('sablier', 16) + ' <span class="chiffre">' + m.minutes + '</span> min' + (m.role === 'adulte' ? ' <small>entre 18 h et 21 h</small>' : '') + '</td></tr>';
    });
    s += '</tbody></table></div><ul class="phrases">';
    ['J05', 'J06', 'J07', 'J08', 'J09'].forEach(function (k) { s += '<li>' + h(CAT.justifications[k].phrase) + '</li>'; });
    return s + '</ul>';
  }
  function reglesMaison() {
    var e = A.etat, s = '<p class="fiche__chapeau">Cinq règles, valables pour les adultes. Elles ne se paient pas et ne s\u2019achètent pas.</p><ol class="regles-maison">';
    e.reglesMaison.forEach(function (r) { s += '<li>' + h(r.texte) + '</li>'; });
    s += '</ol>' + signatures(e.membres.map(function (m) { return m.id; }), dt.dateMoyenne(e.comptoir.installation));
    s += '<h2 class="fiche__titre">Les phrases du comptoir</h2><dl class="phrases-comptoir">';
    Object.keys(CAT.phrases).forEach(function (k) { s += '<div><dt>' + h(CAT.phrases[k].situation) + '</dt><dd>' + h(CAT.phrases[k].phrase) + '</dd></div>'; });
    return s + '</dl>';
  }
  function phraseRatio(r, avecNiveau) {
    var neg = [];
    if (r.detail.rappels) { neg.push(pluriel(r.detail.rappels, 'rappel')); }
    if (r.detail.joursDebites) { neg.push(pluriel(r.detail.joursDebites, 'retrait') + ' de Minutes'); }
    if (!r.positives && !neg.length) { return 'Rien d\u2019inscrit cette semaine.'; }
    var s = pluriel(r.positives, 'inscription positive', 'inscriptions positives') + ' pour ' + (neg.length ? neg.join(' et ') : 'aucun rappel');
    if (r.valeur != null) { s += ' : ' + C.nombre(r.valeur) + ' pour 1'; }
    if (avecNiveau) { s += ' — ' + ({ tenue: 'cible tenue', sous: 'sous la cible de 8 pour 1', alerte: 'moins de 5 pour 1', aucune: 'aucune inscription négative' })[r.niveau]; }
    return s;
  }
  CU.phraseRatio = phraseRatio;
  function reglesRatio() {
    var e = A.etat, s = '<p class="fiche__chapeau">Pour un rappel, au moins huit inscriptions positives. Le ratio se lit au Marché ; il règle le comptoir, pas les personnes.</p>';
    var dernier = null;
    for (var i = e.bilans.length - 1; i >= 0 && !dernier; i--) { if (e.bilans[i].marche) { dernier = e.bilans[i]; } }
    s += '<ul class="ratios">';
    C.membresDeLaSemaine(e, e.semaine.lundi).forEach(function (id) {
      var r = C.ratio(e, id), rb = null;
      if (dernier && dernier.ratios[id]) { rb = C.ratio(e, id, dernier); }
      s += '<li class="ratio"><div class="ratio__qui">' + CU.cachetDe(id, { taille: 32 }) + '<b>' + h(prenom(id)) + '</b></div><div>';
      if (rb) {
        s += '<p>Semaine du ' + h(dt.dateJourMois(dernier.lundi)) + ' : ' + h(phraseRatio(rb, true)) + '.</p>';
        if (rb.niveau === 'alerte') {
          var rr = e.routines.filter(function (x) { return x.personne === id && x.palier <= 2; })[0];
          s += '<p class="ratio__alerte">Moins de 5 pour 1 cette semaine. Proposition : alléger ' + (rr ? 'le ' + h(rr.nom) : 'la routine') + ' — une étape de moins, ou dix minutes de plus. On ne monte jamais le prix.</p>';
        }
      }
      s += '<p class="ratio__cours">Semaine en cours : <span class="chiffre">' + r.positives + '</span> positives, <span class="chiffre">' + r.negatives + '</span> négatives.</p></div></li>';
    });
    return s + '</ul>';
  }
  function reglesCalendrier() {
    var e = A.etat, s = '<p class="fiche__chapeau">Le comptoir a une date de fermeture. Il se retire en cinq étapes.</p><ol class="etapes-fermeture">';
    CAT.calendrierFermeture.forEach(function (x) {
      var debut = x.etape === 1 ? dt.ajouterJours(e.comptoir.installation, 1) : (x.etape <= 4 ? C.debutEtape(e, x.etape) : dt.ajouterJours(e.comptoir.fermeture, 1));
      var courante = e.comptoir.etape === x.etape;
      s += '<li class="etape-f' + (courante ? ' etape-f--courante' : '') + (x.etape < e.comptoir.etape ? ' etape-f--passee' : '') + '"' + (courante ? ' aria-current="step"' : '') + '>' +
        '<span class="etape-f__n chiffre">' + x.etape + '</span><span class="etape-f__texte"><b>' + (x.etape === 5 ? 'Après le ' + h(dt.dateMoyenne(e.comptoir.fermeture)) : 'À partir du ' + h(dt.dateMoyenne(debut))) +
        '</b> <small>' + h(x.periode) + '</small><br>' + h(CU.majuscule(x.change)) + '.</span>' + (courante ? CU.tampon('En cours', 'encre') : '') + '</li>';
    });
    s += '</ol>';
    s += '<h2 class="fiche__titre">Les semaines qui viennent</h2><div class="table-zone"><table class="registre"><thead><tr><th>Semaine du</th><th>Présents</th><th>Caissier</th><th>Témoin</th></tr></thead><tbody>';
    for (var i = 0; i < 5; i++) {
      var l = dt.ajouterJours(e.semaine.lundi, 7 * i), c = C.configuration(e, l), r = C.roles(e, l);
      if (l > e.comptoir.fermeture) { break; }
      s += '<tr><td data-t="Semaine du"><span class="chiffre">' + h(dt.dateJourMois(l)) + '</span>' + (e.calendrier.exceptions && e.calendrier.exceptions[l] ? ' <small>exception</small>' : '') + '</td><td data-t="Présents">' + h(e.calendrier.configurations[c].libelle) + '</td>' +
        '<td data-t="Caissier">' + h(prenom(r.caissier)) + '</td><td data-t="Témoin">' + h(prenom(r.temoin)) + '</td></tr>';
    }
    s += '</tbody></table></div>';
    s += '<h2 class="fiche__titre">Sommeil</h2><p>Un absent n\u2019a ni gain ni perte : son compte dort. Le jour du retour ne compte pas pour l\u2019Escalier.</p>';
    if (e.calendrier.sommeils.length) {
      s += '<ul class="sommeils">';
      e.calendrier.sommeils.forEach(function (x) {
        s += '<li>' + (x.qui === 'tous' ? 'Tout le comptoir' : h(prenom(x.qui))) + ' : du <span class="chiffre">' + h(dt.dateJourMois(x.du)) + '</span> au <span class="chiffre">' + h(dt.dateJourMois(x.au)) + '</span>' + (x.motif ? ' — ' + h(x.motif) : '') + '</li>';
      });
      s += '</ul>';
    }
    s += '<div class="fiche__gestes">' + (e.comptoir.ferme ? '' : btn('ouvrir', I.picto('lune', 20) + '<span>Mettre en sommeil</span>', { d: 'sommeil' }, 'btn--icone')) +
      btn('ouvrir', I.picto('imprimante', 20) + '<span>Feuille de passage — simulé</span>', { d: 'imprimer', quoi: 'passage' }, 'btn--icone') + CU.simule() + '</div>';
    return s;
  }
  E.regles = function () {
    var e = A.etat, og = A.onglet.regles, s = entete('Les Règles', e.marche ? 'Le Marché est ouvert : c\u2019est le seul moment où une règle change.' : 'En lecture. Rien ne se décide hors du Marché.');
    var liste = [{ id: 'bareme', nom: 'Barème' }, { id: 'reglages', nom: 'Réglages' }, { id: 'equite', nom: 'Équité' }, { id: 'maison', nom: 'Règles de maison' }, { id: 'ratio', nom: 'Ratio' }, { id: 'calendrier', nom: 'Calendrier' }];
    if (e.comptoir.ferme) {
      liste = [{ id: 'maison', nom: 'Règles de maison' }, { id: 'calendrier', nom: 'Calendrier' }];
      if (og !== 'maison' && og !== 'calendrier') { og = 'maison'; }
    }
    s += CU.onglets('regles', liste, og) + '<section class="fiche regles regles--' + og + '" role="tabpanel">';
    s += ({ bareme: reglesBareme, reglages: reglesReglages, equite: reglesEquite, maison: reglesMaison, ratio: reglesRatio, calendrier: reglesCalendrier }[og] || reglesBareme)();
    if (e.comptoir.ferme && og === 'maison') { s += '<div class="fiche__gestes">' + btn('ouvrir', 'Relevé de clôture', { d: 'cloture' }, 'btn--plein') + '</div>'; }
    if (e.comptoir.etape >= 3 && !e.comptoir.ferme && og === 'equite') { s += '<p class="note-etape">Depuis juillet, le budget d\u2019écran est écrit, sans sablier obligatoire.</p>'; }
    return s + '</section>';
  };

  /* ================================================================ */
  /* LE JOURNAL                                                       */
  /* ================================================================ */
  var TYPES = { galets: 'Galets', briques: 'Briques', minutes: 'Minutes', rappel: 'Rappel', echange: 'Échange', merci: 'Merci', treve: 'Trêve', levee: 'Levée',
    marche: 'Marché', palier: 'Palier', resume: 'Résumé', correction: 'Correction', sommeil: 'Sommeil', note: 'Note' };
  function valideTexte(l) {
    if (l.valide === 'declare') { return 'déclaré, à valider ce soir'; }
    if (l.valide === 'office') { return 'validé d\u2019office à 21 h'; }
    if (l.valide === 'marche') { return 'inscrit au Marché'; }
    if (l.valide === 'repris') { return 'repris'; }
    return M(l.valide) ? 'validé par ' + prenom(l.valide) : '';
  }
  function montantTexte(l) {
    if (l.montant == null) { return ''; }
    var ic = l.monnaie === 'galet' ? I.galet(15) : (l.monnaie === 'brique' ? I.brique(15) : (l.monnaie === 'minute' ? I.picto('sablier', 15) : ''));
    if (l.montant === 0) { return '<span class="montant">' + CU.zero() + ic + '</span>'; }
    return '<span class="montant montant--' + (l.monnaie || '') + '"><span class="chiffre">' + (l.montant > 0 && l.signe === '+' ? '+' : '') + l.montant + '</span>' + ic + '</span>';
  }
  function select(nom, options, courant, titre) {
    return '<label class="filtre"><span>' + titre + '</span><select data-filtre="' + nom + '">' + options.map(function (o) {
      return '<option value="' + h(o[0]) + '"' + (o[0] === (courant || '') ? ' selected' : '') + '>' + h(o[1]) + '</option>';
    }).join('') + '</select></label>';
  }
  function journalRegistre() {
    var e = A.etat, f = A.ui.filtre || {}, s = '', personnes = [['', 'tout le monde']].concat(e.membres.map(function (m) { return [m.id, m.prenom]; }));
    s += '<div class="filtres">' + select('qui', personnes, f.qui, 'Personne') +
      select('type', [['', 'tous les types']].concat(Object.keys(TYPES).map(function (k) { return [k, TYPES[k]]; })), f.type, 'Type') +
      select('par', personnes, f.par, 'Auteur') + '</div>';
    var lignes = e.journal.filter(function (l) {
      return (!f.qui || l.qui === f.qui) && (!f.type || l.type === f.type) && (!f.par || l.par === f.par);
    });
    if (!e.journal.length) { return s + CU.vide('Registre ouvert le ' + dt.dateMoyenne(e.comptoir.installation) + '. Aucune inscription.'); }
    if (!lignes.length) { return s + CU.vide('Aucune inscription pour ce filtre.'); }
    var total = lignes.length, montre = A.ui.journalTout ? lignes : lignes.slice(-60);
    s += '<ol class="inscriptions">';
    montre.slice().reverse().forEach(function (l) {
      var corrigeable = l.effet && !l.corrige && l.date >= e.semaine.lundi && !e.comptoir.ferme;
      s += '<li class="inscription' + (l.corrige ? ' inscription--corrigee' : '') + (l.horsQuota ? ' inscription--hors' : '') + '">' +
        '<span class="inscription__n chiffre">n°\u00a0' + l.n + '</span><span class="inscription__date chiffre">' + h(dt.dateCourte(l.date)) + '</span>' +
        '<span class="inscription__type">' + h(TYPES[l.type] || l.type) + '</span>' +
        '<span class="inscription__detail"><span class="inscription__texte">' + h(l.detail) + '</span> <span class="inscription__noms">' +
        (l.qui && M(l.qui) && l.type !== 'levee' && l.type !== 'resume' ? h(prenom(l.qui)) : '') +
        (l.par && l.par !== l.qui && M(l.par) ? ' — par ' + h(prenom(l.par)) : '') + (valideTexte(l) ? ' — ' + h(valideTexte(l)) : '') +
        (l.corrige ? ' — corrigé par ' + h(CU.liste(l.corrige.par.map(prenom))) : '') + '</span>' + (l.horsQuota ? ' ' + CU.tampon('Hors quota', 'rouge') : '') + '</span>' +
        '<span class="inscription__montant">' + montantTexte(l) + '</span>' +
        '<span class="inscription__geste">' + (corrigeable ? btn('ouvrir', 'Corriger', { d: 'correction', n: l.n }, 'btn--mini') : '') + '</span></li>';
    });
    s += '</ol>';
    if (total > montre.length) { s += '<div class="fiche__gestes">' + btn('journal-tout', 'Voir les ' + total + ' inscriptions') + '</div>'; }
    return s;
  }
  function journalRappels() {
    var e = A.etat, s = '', donneurs = CU.C.adultes(e).slice(), dest = e.membres.map(function (m) { return m.id; });
    Object.keys(e.cumul.rappels).forEach(function (id) { if (donneurs.indexOf(id) < 0) { donneurs.push(id); } });
    s += '<p class="fiche__chapeau">Rappels donnés, depuis le ' + h(dt.dateMoyenne(e.cumul.depuis)) + '. Un rappel porte le nom de celui qui le donne.</p>';
    s += '<div class="table-zone"><table class="registre registre--rappels"><thead><tr><th>Donnés par</th>' + dest.map(function (id) { return '<th>à ' + h(prenom(id)) + '</th>'; }).join('') + '<th>dont de trop</th></tr></thead><tbody>';
    donneurs.forEach(function (a) {
      var t = e.cumul.rappels[a] || {};
      s += '<tr><th scope="row"><span class="qui-ligne">' + CU.cachetDe(a, { taille: 28 }) + h(prenom(a)) + '</span></th>' +
        dest.map(function (id) { return '<td data-t="à ' + h(prenom(id)) + '">' + (id === a ? '<span class="sans">—</span>' : CU.chiffre(t[id] || 0)) + '</td>'; }).join('') +
        '<td data-t="dont de trop">' + CU.chiffre(e.cumul.deTrop[a] || 0) + '</td></tr>';
    });
    s += '</tbody></table></div><p class="fiche__note">Un seul rappel par routine et par jour. Le second s\u2019inscrit « de trop », au nom de l\u2019adulte.</p>';
    return s;
  }
  function journalLevees() {
    var e = A.etat, s = '<p class="fiche__chapeau">Une règle de maison levée se déclare, au nom de l\u2019adulte. Deux par mois ; la troisième est inscrite « hors quota ».</p><ul class="quotas">';
    C.adultes(e).forEach(function (a) {
      var q = C.quotaLevees(e, a);
      s += '<li>' + CU.cachetDe(a, { taille: 30 }) + '<span><b>' + h(prenom(a)) + '</b> — ' + h(q.mois) + ' : <span class="chiffre">' + Math.min(q.faites, q.quota) + '</span> sur <span class="chiffre">' + q.quota + '</span>' +
        (q.horsQuota ? ', et <span class="chiffre">' + q.horsQuota + '</span> hors quota' : '') + '</span></li>';
    });
    s += '</ul>';
    if (!e.levees.length) { s += CU.vide('Aucune levée déclarée.'); }
    else {
      s += '<ol class="levees">';
      e.levees.slice().reverse().forEach(function (l) {
        var regle = e.reglesMaison.filter(function (r) { return r.id === l.regle; })[0];
        s += '<li class="levee"><span class="chiffre">' + h(dt.dateCourte(l.date)) + '</span><span>' + h(prenom(l.adulte)) + ' a levé la règle « ' + h(regle ? regle.court : l.regle) + ' », ' + h(dt.JOURS[dt.jourSemaine(l.date)]) +
          (l.pour.length ? ', pour ' + h(CU.liste(l.pour.map(prenom))) : '') + '.</span>' + (l.horsQuota ? CU.tampon('Hors quota', 'rouge') : '') + '</li>';
      });
      s += '</ol>';
    }
    if (!e.comptoir.ferme) { s += '<div class="fiche__gestes">' + btn('ouvrir', 'Déclarer une levée', { d: 'levee' }, 'btn--plein') + '</div>'; }
    return s;
  }
  function journalMiroir() {
    var e = A.etat, s = '', mi;
    if (!CU.estAdulte(A.qui)) { return CU.vide('Le Miroir se lit au Point des adultes.'); }
    mi = C.miroir(e);
    s += '<p class="fiche__chapeau">Depuis le ' + h(dt.dateMoyenne(mi.depuis)) + '. Deux colonnes, les mêmes lignes : le Miroir ne classe pas, il montre.</p><div class="miroir">';
    Object.keys(mi.adultes).forEach(function (a) {
      var x = mi.adultes[a];
      s += '<section class="miroir__colonne"><h2 class="miroir__qui">' + CU.cachetDe(a, { taille: 36 }) + h(prenom(a)) + '</h2><dl>' +
        '<div><dt>Rappels donnés</dt><dd>' + CU.chiffre(x.rappels.total) + '</dd></div>' +
        '<div><dt>dont de trop</dt><dd>' + CU.chiffre(x.rappels.deTrop) + '</dd></div>' +
        '<div><dt>Résumés du jour lus</dt><dd>' + CU.chiffre(x.resumesLus) + '</dd></div>' +
        '<div><dt>Levées</dt><dd>' + CU.chiffre(x.levees.total) + '</dd></div>' +
        '<div><dt>dont hors quota</dt><dd>' + CU.chiffre(x.levees.horsQuota) + '</dd></div>' +
        '<div><dt>Corrections signées</dt><dd>' + CU.chiffre(x.corrections) + '</dd></div></dl></section>';
    });
    s += '</div><p class="fiche__note">Résumés validés d\u2019office à 21 h, faute de lecture : <span class="chiffre">' + mi.resumesDOffice + '</span>.</p>';
    return s;
  }
  E.journal = function () {
    var e = A.etat, og = A.onglet.journal, s = entete('Le Journal', e.comptoir.ferme ? 'Lecture seule : le registre est clos.' : 'Le registre complet. Chaque inscription porte un nom.');
    s += CU.onglets('journal', [{ id: 'registre', nom: 'Registre' }, { id: 'rappels', nom: 'Rappels donnés' }, { id: 'levees', nom: 'Levées' }, { id: 'miroir', nom: 'Miroir des adultes' }], og);
    s += '<section class="fiche journal journal--' + og + '" role="tabpanel">';
    s += ({ registre: journalRegistre, rappels: journalRappels, levees: journalLevees, miroir: journalMiroir }[og] || journalRegistre)();
    return s + '</section>';
  };
  X['journal-tout'] = function () { A.ui.journalTout = true; CU.rendre(); };

  /* ================================================================ */
  /* L'ESCALIER                                                       */
  /* ================================================================ */
  function critere(r) {
    var e = A.etat, t = C.tauxRoutine(e, r.id), s = '';
    if (r.palier === 5) { return ''; }
    if (r.retourRestant > 0) {
      s += '<p class="marche-carte__retour">' + h(CAT.phrases.PH07.phrase) + '</p><p>' + h(CU.majuscule(C.nomPalier(r.palier, r.demi))) + ' pour deux semaines (' + (2 - r.retourRestant) + ' sur 2 faites).</p>';
    } else if (r.demi) {
      s += '<p>Pour passer au bloc entier : 80 % deux semaines de présence de suite.</p>';
    } else if (r.palier === 4) {
      s += '<p>Pour l\u2019acquis : 4 jours sur 5, quatre semaines de présence, les deux dernières de suite. Plus de galets : le droit est provisoire.</p>';
    } else {
      s += '<p>Pour monter : 80 % deux semaines de présence de suite, après ' + C.constantes.DUREE[r.palier] + ' semaines au moins.</p>';
    }
    if (r.depuis > e.horloge.date) { return s; }
    if (t.possible > 0) {
      s += '<p>Cette semaine : <span class="chiffre">' + t.reussi + '</span> ' + h(t.reussi >= 2 ? t.unite : t.unite.replace(/s$/, '')) + ' sur <span class="chiffre">' + t.possible + '</span>, <span class="chiffre">' + CU.pct(t.taux) + '</span>.' +
        (C.repriseDansLaSemaine(e, r, e.semaine.lundi) ? ' Le jour de reprise ne compte pas.' : '') + '</p>';
    } else if (r.palier >= 3) {
      s += '<p>Cette semaine : ' + (t.declaree && t.possible > 0 ? '' : 'se déclare dimanche, au Marché.') + '</p>';
    } else {
      s += '<p>Cette semaine : rien de compté encore.</p>';
    }
    return s;
  }
  function carteEscalier(r) {
    var e = A.etat, m = M(r.personne), s, n;
    s = '<article class="marche-carte' + (r.palier === 5 ? ' marche-carte--acquise' : '') + '"><header class="marche-carte__tete"><h3 class="marche-carte__nom">' + h(C.nomRoutine(e, r)) + '</h3>';
    if (r.palier === 5) { s += CU.tampon('Acquis', 'vert') + '<span class="marche-carte__date">le <span class="chiffre">' + h(dt.dateMoyenne(r.acquisLe)) + '</span></span>'; }
    else {
      n = Math.min(r.semaines + 1, 99);
      s += '<span class="marche-carte__date">' + h(C.nomPalier(r.palier, r.demi)) + ' ' + (r.depuis > e.horloge.date ? 'à partir du ' : 'depuis le ') + '<span class="chiffre">' + h(dt.dateJourMois(r.depuis)) + '</span>' +
        (r.depuis <= e.horloge.date && !r.demi && !r.retourRestant ? ' — semaine <span class="chiffre">' + n + '</span> sur <span class="chiffre">' + C.constantes.DUREE[r.palier] + '</span> au moins' : '') + '</span>';
    }
    s += '</header><div class="marche-carte__corps"><div class="marche-carte__dessin">' + I.escalier(r, m) + '</div><div class="marche-carte__texte">' + critere(r);
    if (r.droit) {
      s += '<p class="marche-carte__droit' + (r.droit.statut === 'definitif' ? ' marche-carte__droit--acquis' : '') + '"><b>Droit ' + h(r.droit.statut === 'definitif' ? 'définitif' : r.droit.statut) + '</b> (' + h(r.droit.id) + ') : ' + h(droitDe(r)) + '</p>';
    }
    if (r.controles && r.controles.length) {
      s += '<p>Contrôles : ' + r.controles.map(function (c) {
        return '<span class="chiffre">' + h(dt.dateJourMois(c.le)) + '</span>' + (c.resultat ? ' (' + (c.resultat === 'tenu' ? 'tenu' : 'à voir') + ')' : '');
      }).join(', ') + '. Ensuite, plus rien.</p>';
    }
    if (r.prolongation) { s += '<p>Après la fermeture : ' + (r.prolongation === 'aide-papier' ? 'une aide sur papier, sans galets.' : 'trois mois de plus.') + '</p>'; }
    s += '<p class="marche-carte__retours">Retours : <span class="chiffre">' + r.retours + '</span> sur <span class="chiffre">2</span></p>';
    if (r.historique && r.historique.length) {
      s += '<p class="marche-carte__histo"><span>Semaines : </span>' + r.historique.slice(-8).map(function (x) {
        var compte = x.code !== 'non-comptee' && x.code !== 'non-declaree' && x.code !== 'pas-commence' && x.taux != null;
        return '<span class="pastille pastille--pct' + (compte && x.taux >= 0.8 ? ' pastille--tenu' : '') + '" title="semaine du ' + h(dt.dateJourMois(x.lundi)) + '">' + (compte ? CU.pct(x.taux) : '—') + '</span>';
      }).join('') + '</p>';
    }
    if (r.parcours && r.parcours.length > 1) {
      s += '<p class="marche-carte__parcours">Parcours : ' + r.parcours.map(function (j) {
        return h(j.palier === 5 ? 'acquis' : C.nomPalier(j.palier, j.demi)) + (j.retour ? ' (retour)' : '') + ' <span class="chiffre">' + h(dt.dateCourte(j.le).replace(/^[a-z]+\. /, '')) + '</span>';
      }).join(' › ') + '</p>';
    }
    return s + '</div></div></article>';
  }
  function escalierDe(id) {
    var e = A.etat, rs = e.routines.filter(function (r) { return r.personne === id; }), s = '';
    rs.forEach(function (r) { s += carteEscalier(r); });
    if (e.releveInitial && e.releveInitial[id]) { s += '<p class="marche-zero">Marche 0 — relevé initial, avant l\u2019installation : ' + h(e.releveInitial[id]) + '.</p>'; }
    return s;
  }
  E.escalier = function () {
    var e = A.etat, s, autres;
    if (e.comptoir.ferme) {
      s = entete('L\u2019Escalier', 'Les acquis, datés. Rien ne se retire.');
      s += '<section class="fiche"><ul class="acquis-liste">';
      e.routines.forEach(function (r) {
        s += '<li>' + CU.cachetDe(r.personne, { taille: 30 }) + '<span><b>' + h(C.nomRoutine(e, r)) + '</b> — ' +
          (r.palier === 5 ? 'acquis le <span class="chiffre">' + h(dt.dateMoyenne(r.acquisLe)) + '</span>' : 'continue ' + (r.prolongation === 'aide-papier' ? 'avec une aide sur papier' : 'trois mois de plus')) +
          (r.droit ? '<br><span class="acquis-liste__droit">' + h(droitDe(r)) + '</span>' : '') + '</span></li>';
      });
      return s + '</ul></section>';
    }
    s = entete('L\u2019Escalier', 'Six marches par routine : on y monte, on peut en redescendre une, on finit par ne plus rien compter.');
    if (A.qui) {
      s += '<section class="escalier-moi"><h2 class="escalier__qui">' + CU.cachetDe(A.qui, { taille: 36 }) + 'Les routines ' + h(de(A.qui)) + '</h2>' + escalierDe(A.qui) + '</section>';
    } else {
      s += alerte('Touche ton cachet : ton escalier s\u2019ouvre. Ceux des autres se déplient.');
    }
    if (e.comptoir.etape < 4) {
      s += '<div class="fiche__gestes escalier__nouvelle">' + btn('routine-nouvelle', I.picto('plus', 20) + '<span>Nouvelle routine</span>', {}, 'btn--icone') + '<span class="fiche__note">Trois routines en cours au plus ; elle se décide au Marché.</span></div>';
    } else {
      s += '<p class="note-etape">Depuis octobre, plus de nouvelle routine : on finit celles qui sont en cours.</p>';
    }
    autres = e.membres.filter(function (m) { return m.id !== A.qui; });
    autres.forEach(function (m) {
      var ouvert = !!(A.ui.deplie && A.ui.deplie[m.id]);
      var rs = e.routines.filter(function (r) { return r.personne === m.id; });
      s += '<section class="escalier-autre"><button type="button" class="escalier-autre__tete" data-a="deplier" data-id="' + m.id + '" aria-expanded="' + ouvert + '">' +
        CU.cachetDe(m.id, { taille: 32, sommeil: !C.estPresent(e, m.id) }) + '<span>Les routines ' + h(m.de) + '</span><span class="escalier-autre__resume">' +
        rs.map(function (r) { return h(r.nom) + ' : ' + h(reglageDe(r)); }).join(' ; ') + '</span><span class="escalier-autre__fleche" aria-hidden="true">' + (ouvert ? '–' : '+') + '</span></button>' +
        (ouvert ? escalierDe(m.id) : '') + '</section>';
    });
    return s;
  };
  X['deplier'] = function (d) { A.ui.deplie = A.ui.deplie || {}; A.ui.deplie[d.id] = !A.ui.deplie[d.id]; CU.rendre(); };
  X['routine-nouvelle'] = function () {
    var par = CU.exiger(); if (!par) { return; }
    if (!A.etat.marche) { CU.dire(C.texteRefus(A.etat, { raison: 'AU_MARCHE' })); CU.rendre(); return; }
    CU.ouvrir('routine', {});
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
