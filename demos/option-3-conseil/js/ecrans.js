/* Option 3 — Le Conseil. Écrans du quotidien : la Table, Ma page, la Boîte, la Pause. */
(function () {
  'use strict';
  var A = window.FQ3App, D = A.D, E = A.E, I = A.I, X = A.actions;
  var esc = A.esc, bouton = A.bouton, marque = A.marque, prenom = A.prenom, insigne = A.insigne, f = A.f;

  function etape() { return E.etapeIndex(A.etat); }
  function hote(s) { return s.roue.ordre.length ? E.rolesDeLaSemaine(s, s.prochainConseil || s.date).hote : null; }
  function texteConseil(s) {
    if (s.semaine === 0) return 'Conseil fondateur ' + A.jourLong(s.famille.fondation.date) + ', ' + s.famille.fondation.heure.replace(':', ' h ');
    if (s.conseil) return 'Le conseil est ouvert';
    if (s.presence.vacances) return 'Le conseil est en vacances jusqu\'au ' + A.jourCourt(s.presence.vacances.jusquAu) + '.';
    var j = E.joursAvantConseil(s), h = s.famille.creneau.heure.replace(':00', ' h').replace(':', ' h ');
    if (etape() === 4) return 'Prochain Grand Conseil : ' + A.jourCourt(prochainGrand(s));
    return j === 0 ? 'Conseil ce soir, ' + h : j === 1 ? 'Conseil demain' : 'Conseil dans ' + j + ' jours';
  }
  function prochainGrand(s) {
    var d = s.prochainConseil || s.date, sem = s.semaine;
    while (sem % 13 !== 0 && !s.grandConseilDu) { sem++; d = E.plusJours(d, 7); }
    return d;
  }
  function texteBoite(s) { var n = E.sujetsEnAttente(s).length; return n === 0 ? 'Boîte vide' : A.pluriel(n, 'sujet'); }

  /* ------------------------------------------------------------------ */
  /* La Table                                                             */
  /* ------------------------------------------------------------------ */
  function place(id) {
    var s = A.etat, x = A.m(id), roles = A.rolesDe(id), absent = s.semaine > 0 && E.estAbsent(s, id, s.date), abs = absent ? E.absence(s, id, s.date) : null;
    var engs = E.engagementsDe(s, id), corps = '';
    if (s.semaine === 0) corps = '';
    else if (absent) corps = '<p class="note">absence' + (abs && abs.au ? ' jusqu\'au ' + A.jourCourt(abs.au) : '') + '</p>';
    else if (etape() >= 3) corps = '';
    else if (!engs.length) corps = '<p class="note">pas d\'engagement cette semaine</p>';
    else corps = engs.map(function (e, i) {
      return '<div class="eng' + (i ? ' second' : '') + '"><p class="phrase">' + A.phraseHtml(e) + '</p>' +
        (s.reglages.encochesSurLaTable ? A.ligneEncoches(e) : '') + '</div>';
    }).join('');
    return '<article class="place' + (absent ? ' absent' : '') + (A.mode === 'libre' && A.acteur === id ? ' acteur-ici' : '') + '" role="button" tabindex="0" data-a="place" data-m="' + id + '" aria-label="Place de ' + esc(x.prenom) + '">' +
      '<header>' + marque(id, 48) + '<h2>' + esc(x.prenom) + '</h2>' + roles.map(function (r) { return insigne(r, true); }).join('') + '</header>' + corps + '</article>';
  }
  function carteDefi(s) {
    var d = s.defi;
    if (s.semaine === 0) return '';
    if (etape() >= 3) {
      var photo = s.grandLivre.filter(function (p) { return p.genre === 'photo'; }).pop();
      return '<section class="objet defi cahier-vignette"><h3>Le cahier</h3>' + I.cahier() + '<p class="note">' + (photo ? 'Dernière page : ' + A.jourCourt(photo.date) : 'Pas encore de page photographiée.') + '</p></section>';
    }
    if (!d) return '<section class="objet defi"><h3>Le Défi</h3><p class="note">Pas de Défi cette semaine.</p></section>';
    var corps;
    if (d.mode === 'etapes') {
      corps = '<ol class="etapes">' + d.etapes.map(function (e, i) {
        return '<li><button type="button" class="coche' + (e.faite ? ' faite' : '') + '" data-a="defi-plus" data-etape="' + i + '" aria-pressed="' + e.faite + '"' + (e.faite || d.tenu ? ' disabled' : '') + '>' + (e.faite ? I.coche() : '') + '</button><span>' + esc(e.texte) + '</span></li>';
      }).join('') + '</ol>';
    } else if (d.cible <= 10) {
      corps = '<p class="pions" aria-label="' + d.compteur + ' sur ' + d.cible + '">';
      for (var i = 0; i < d.cible; i++) corps += '<i class="pion' + (i < d.compteur ? ' plein' : '') + '"></i>';
      corps += '</p>';
    } else corps = '<p class="reglette" aria-hidden="true"><i style="width:' + Math.round(100 * d.compteur / d.cible) + '%"></i></p><p class="note">' + d.compteur + ' sur ' + d.cible + '</p>';
    return '<section class="objet defi"><h3>Le Défi</h3><p class="texte">' + esc(d.titre || d.texte) + '</p>' + corps +
      (d.tenu ? '<p class="tenu">Défi tenu</p><p class="note">Dimanche, le temps doux durera vingt minutes.</p>'
        : (d.mode === 'etapes' ? '' : '<p class="compte">' + d.compteur + ' sur ' + d.cible + '</p>' + bouton('Un de plus', 'defi-plus', {}, 'petit'))) + '</section>';
  }
  function carteBougie(s) {
    var jour = s.conseil || (s.semaine > 0 && E.joursAvantConseil(s) === 0 && !s.presence.vacances) || (s.semaine === 0 && s.date === s.famille.fondation.date);
    var action = '';
    if (s.conseil) action = bouton('Reprendre le conseil', 'ecran', { e: 'conseil' }, 'plein');
    else if (jour && etape() < 4) action = bouton(s.semaine === 0 ? 'Ouvrir le conseil fondateur' : 'Ouvrir le conseil', 'ecran', { e: 'conseil' }, 'plein');
    else if (A.mode === 'libre' && s.semaine > 0 && etape() < 4) action = '<a class="lien" href="#conseil" data-a="ecran" data-e="conseil">Tenir conseil aujourd\'hui</a>';
    return '<section class="objet bougie-zone"><button type="button" class="la-bougie" data-a="ecran" data-e="conseil" aria-label="Le Conseil">' + I.bougie(!!jour) + '<span class="objet-parole">' + I.ammonite() + '</span></button>' +
      '<p class="plaque">' + esc(texteConseil(s)) + '</p>' + action + '</section>';
  }
  function carteBoite(s) {
    if (s.semaine === 0) return '';
    return '<section class="objet boite-zone"><button type="button" class="la-boite" data-a="ecran" data-e="boite" aria-label="La Boîte : ' + esc(texteBoite(s)) + '">' + I.boite() + '</button>' +
      '<p class="plaque claire">' + (etape() >= 3 ? 'La Boîte est en carton' : esc(texteBoite(s))) + '</p></section>';
  }
  function carteQuestion(s) {
    if (s.semaine === 0 || etape() >= 3) return '';
    var q = E.questionDuJour(s.date), h = hote(s), lue = s.questionsLues.indexOf(s.date) !== -1, plus = '';
    if (s.carteFantaisie) {
      var c = E.trouver(D.FANTAISIES, s.carteFantaisie);
      plus = '<div class="fantaisie retournee"><h3>Carte Fantaisie : ' + esc(c.titre) + '</h3><p>' + esc(c.texte) + '</p></div>';
    } else if (E.fantaisieDue(s) && E.joursAvantConseil(s) <= 3 && !s.conseil) {
      plus = '<button type="button" class="fantaisie" data-a="fantaisie">' + I.dosDeCarte() + '<span>Carte Fantaisie — à retourner par l\'Hôte</span></button>';
    }
    var notif = E.notificationDuJour(s);
    return '<section class="question"><div class="carte-question"><h3>Question du jour' + (h ? ' — lue par ' + esc(prenom(h)) + ', Hôte' : '') + '</h3>' +
      '<p class="laquestion">' + esc(q.texte) + '</p>' +
      '<button type="button" class="lue' + (lue ? ' faite' : '') + '" data-a="question-lue" aria-pressed="' + lue + '"><i class="coche">' + (lue ? I.coche() : '') + '</i>lue</button></div>' +
      (E.nomDuJour(s.date) === 'mercredi' ? '<p class="mercredi">Ce soir à table : le point de trois minutes. Un pouce chacun.</p>' : '') + plus +
      (notif ? '<div class="notif" role="note">' + I.telephone() + '<p><b>' + esc(notif) + '</b><span>notification — simulé dans ce démonstrateur</span></p></div>' : '') + '</section>';
  }
  function voletAujourdhui(s) {
    var id = A.ui.place; if (!id) return '';
    var engs = E.engagementsDe(s, id), lignes = '';
    engs.forEach(function (e) {
      if (E.peutMarquer(s, id, e, s.date)) lignes += '<div class="auj"><p class="phrase">' + A.phraseHtml(e) + '</p>' + troisBoutons(e) + '</div>';
    });
    if (!lignes) lignes = '<p class="note">' + (engs.some(function (e) { return e.mode !== 'compte'; }) && engs.length === 1 ? 'Au ressenti : tu donneras ton verdict dimanche.' : 'Pas d\'occasion prévue aujourd\'hui.') + '</p>';
    return '<div class="volet-fond" data-a="ui" data-k="place" data-v="null"></div><aside class="volet-auj" role="dialog" aria-label="Aujourd\'hui, ' + esc(prenom(id)) + '">' +
      '<header>' + marque(id, 44) + '<h2>Aujourd\'hui, ' + esc(prenom(id)) + '</h2><button type="button" class="fermer" data-a="ui" data-k="place" data-v="null" aria-label="Fermer">' + I.croix() + '</button></header>' +
      lignes + '<p class="pied">' + bouton('Ouvrir ma page', 'mapage', { m: id }, 'plein') + '</p></aside>';
  }
  function troisBoutons(e, grand) {
    var l = E.ligne(A.etat, e), auj = l.cases.filter(function (c) { return c.aujourdhui; })[0], v = auj && auj.marque;
    return '<div class="trois' + (grand ? ' grand' : '') + '">' + ['fait', 'pas_fait', 'pas_occasion'].map(function (k) {
      return '<button type="button" class="bt marque-' + k + (v === k ? ' pris' : '') + '" aria-pressed="' + (v === k) + '" data-a="encoche" data-e="' + e.id + '" data-v="' + k + '">' +
        '<i class="glyphe ' + k + '">' + (k === 'fait' ? '<i class="entaille"></i>' : k === 'pas_fait' ? '<i class="rond"></i>' : '') + '</i>' + D.MARQUES[k] + '</button>';
    }).join('') + '</div>';
  }
  function couverture(s) {
    return '<div class="defile"><div class="couverture"><div class="reliure">' + I.registre() + '<h1>' + esc(s.famille.nomDuConseil) + ' — archive</h1>' +
      '<p>' + esc(texteConseil(s)) + '</p><p class="note">L\'application est en Mémoire : le dimanche 18 h, la Boîte en carton, la planche et le cahier vivent sans écran.</p>' +
      bouton('Ouvrir le Grand Livre', 'ecran', { e: 'livre' }, 'plein') + '</div></div></div>';
  }
  function questionReprise(s) {
    if (!s.effacement.questionEnAttente) return '';
    return '<div class="reprise" role="dialog" aria-label="Trois dimanches sans conseil"><h2>Trois dimanches sans conseil.</h2><p>Ce n\'est pas grave. On fait quoi ?</p><p>' +
      bouton('On reprend dimanche', 'reprise', { r: 'reprendre' }, 'plein') + bouton('On met le conseil en vacances', 'reprise', { r: 'vacances' }) + bouton('On arrête là', 'reprise', { r: 'arreter' }) + '</p></div>';
  }
  A.ecrans.table = function (s) {
    if (etape() === 4) return couverture(s);
    var p = s.famille.places, n = Math.ceil(p.length / 2), haut = p.slice(0, n), bas = p.slice(n).reverse();
    var d = s.defi, tuiles = s.semaine === 0 ? '' : '<div class="tuiles">' +
      '<span>' + (d ? 'Défi : ' + (d.tenu ? 'tenu' : d.compteur + ' sur ' + d.cible) : 'Pas de Défi') + '</span>' +
      '<a href="#conseil" data-a="ecran" data-e="conseil">' + esc(texteConseil(s)) + '</a>' +
      '<a href="#boite" data-a="ecran" data-e="boite">Boîte : ' + esc(texteBoite(s).replace('Boîte ', '')) + '</a></div>';
    return '<div class="table defile-tel"><div class="plateau" aria-hidden="true"></div>' + tuiles +
      '<div class="rang haut">' + haut.map(place).join('') + '</div>' +
      '<div class="centre"><div class="objets">' + carteDefi(s) + carteBougie(s) + carteBoite(s) + '</div>' + carteQuestion(s) + '</div>' +
      '<div class="rang bas">' + bas.map(place).join('') + '</div>' + questionReprise(s) + voletAujourdhui(s) + '</div>';
  };
  X.place = function (d) {
    if (A.etat.semaine === 0 || etape() >= 3) { A.acteur = d.m; A.aller('mapage'); return; }
    A.acteur = d.m; A.ui.place = d.m; A.garder(); A.rendre();
  };
  X.mapage = function (d) { A.acteur = d.m; A.aller('mapage', { place: null }); };
  X.encoche = function (d) {
    var e = E.trouver(A.etat.engagements, d.e);
    if (!e) return;
    if (A.envoyer({ type: 'encoche_marquer', membre: A.acteur, engagement: d.e, marque: d.v }, { silencieux: true })) {
      var l = E.ligne(A.etat, E.trouver(A.etat.engagements, d.e));
      A.garder(); A.rendre();
      A.billet(d.v === 'fait' ? 'Encoche posée.' : d.v === 'pas_fait' ? 'Noté : pas fait.' : 'Noté : pas d\'occasion aujourd\'hui. Ton seuil passe à ' + l.seuil + ' sur ' + l.occasions + '.');
    }
  };
  X['defi-plus'] = function (d) {
    var ev = { type: 'defi_avancer', par: A.acteur };
    if (d.etape !== undefined) ev.etape = +d.etape;
    if (A.envoyer(ev, { silencieux: true })) { A.garder(); A.rendre(); A.billet(A.etat.defi.tenu ? 'Défi tenu.' : 'Un de plus : ' + A.etat.defi.compteur + ' sur ' + A.etat.defi.cible + '.'); }
  };
  X['question-lue'] = function () { A.envoyer({ type: 'question_lire', par: A.acteur }, { billet: 'Question lue.' }); };
  X.fantaisie = function () {
    if (A.envoyer({ type: 'carte_fantaisie_retourner' }, { silencieux: true })) { A.garder(); A.rendre(); A.billet('Carte Fantaisie retournée : ' + E.trouver(D.FANTAISIES, A.etat.carteFantaisie).titre + '.'); }
  };
  X.reprise = function (d) {
    if (A.envoyer({ type: 'reprise_repondre', reponse: d.r }, { silencieux: true })) {
      if (d.r === 'vacances') A.aller('adultes', { code: true, volet: 'presence' }); else { A.garder(); A.rendre(); }
      A.billet(d.r === 'reprendre' ? 'On reprend dimanche.' : d.r === 'vacances' ? 'Choisissez la date de reprise.' : 'L\'application passe en Mémoire. Le Grand Livre reste ouvert.');
    }
  };

  /* ------------------------------------------------------------------ */
  /* Ma page                                                              */
  /* ------------------------------------------------------------------ */
  function carteAccord(a, id) {
    var s = A.etat, st = a.etats[id], cadre = s.charte.cadreEcrans, etat = { actif: 'actif', suspendu: 'suspendu jusqu\'au conseil', revision: 'en révision : cadre du Socle jusqu\'au conseil', clos: 'clos' }[st.statut];
    var plus = '';
    if (a.ecrans && st.statut === 'actif') {
      var permise = E.sessionEcran(st, cadre, 0).permise;
      plus = (st.dette ? '<p class="note">Tu rends ' + st.dette + ' minutes : cette session dure ' + permise + ' minutes.</p>' : '') +
        (A.ui.minuteur === a.id ? '<p class="minuteur"><label>Combien de minutes en vrai ? <input type="number" class="champ court" min="0" max="180" data-f="minutes" value="' + esc(f('minutes', permise)) + '"></label>' +
          bouton('Le minuteur a sonné', 'session', { a: a.id }, 'plein') + '<span class="simule">simulé dans ce démonstrateur</span></p>'
          : bouton('Lancer mon minuteur — ' + permise + ' min', 'ui', { k: 'minuteur', v: a.id }, 'plein'));
    }
    return '<article class="accord"><p class="droit">' + esc(a.droit) + '</p><p class="contre">contre</p><p class="resp">' + esc(a.responsabilite) + '</p>' +
      '<p class="note">Le signe : ' + esc(a.signe) + '</p><p class="etat">' + etat + '</p>' + plus + '</article>';
  }
  function papierSujet(b, avecGestes) {
    var s = A.etat, ouvert = A.ui.papier === b.id, auteurs = b.auteurs || [b.auteur];
    return '<article class="papier' + (ouvert ? ' ouvert' : '') + '"><button type="button" class="pli" data-a="ui" data-k="papier" data-v="' + (ouvert ? 'null' : b.id) + '" aria-expanded="' + ouvert + '">' +
      auteurs.map(function (x) { return marque(x, 30); }).join('') +
      '<span class="genre">' + (b.type === 'probleme' ? 'Un problème' : D.GENRES_DEMANDE[b.genre] || 'Une demande') + '</span><span class="date">' + A.jourCourt(b.deposeLe) + '</span>' +
      (b.prioritaire ? '<span class="epingle" title="prioritaire">' + I.epingle() + '</span>' : '') + (b.conseilsAttendus >= 2 ? '<span class="dernier">dernier conseil</span>' : '') + '</button>' +
      (ouvert ? '<div class="deplie"><p class="main">' + esc(b.texte) + '</p>' + (b.dessin ? '<p class="note">' + I.crayon() + ' avec un dessin (gardé le temps de la séance)</p>' : '') +
        (avecGestes && b.statut === 'en_attente' && b.auteur ? '<p>' + bouton(b.prioritaire ? 'Retirer l\'épingle' : 'Épingler « prioritaire »', 'epingler', { id: b.id, par: b.auteur }, 'petit') + bouton('Retirer de la Boîte', 'retirer', { id: b.id, par: b.auteur }, 'petit') + '</p>' : '') + '</div>' : '') + '</article>';
  }
  A.papierSujet = papierSujet;
  A.ecrans.mapage = function (s) {
    var id = A.acteur, x = A.m(id), et = etape(), roles = A.rolesDe(id), engs = E.engagementsDe(s, id);
    if (et === 4) return '<div class="defile"><div class="feuille etroite"><h1>Ma page</h1><p class="vide">À l\'étape Mémoire, il n\'y a plus de page personnelle : les engagements se disent de vive voix, le dimanche.</p></div></div>';
    var tete = '<header class="tete-page">' + marque(id, 72) + '<div><h1>' + esc(x.prenom) + '</h1>' +
      (roles.length ? roles.map(function (r) { return '<p class="role">' + insigne(r) + '<span>' + D.ROLES[r].phrase + '</span></p>'; }).join('') : (s.semaine > 0 ? '<p class="note">Pas de rôle cette semaine.</p>' : '')) + '</div>' +
      (A.mode === 'libre' ? '<div class="autres">' + s.membres.filter(function (o) { return o.id !== id; }).map(function (o) { return '<button type="button" class="bt ch qui" data-a="acteur" data-m="' + o.id + '" aria-label="Page de ' + esc(o.prenom) + '">' + marque(o.id, 32) + '</button>'; }).join('') + '</div>' : '') + '</header>';
    var auj = '';
    if (et < 3 && s.semaine > 0) {
      auj = '<section class="bloc"><h2>Aujourd\'hui</h2>' + (engs.length ? engs.map(function (e) {
        var garde = E.gardeEncoches(s, id), peut = E.peutMarquer(s, id, e, s.date);
        return '<article class="mon-eng"><p class="phrase grand">' + A.phraseHtml(e) + '</p>' + (e.critere ? '<p class="note">Fini, c\'est : ' + esc(e.critere) + '</p>' : '') +
          (e.mode !== 'compte' ? '<p class="note">Au ressenti : tu donneras ton verdict dimanche.</p>' : garde ? A.ligneEncoches(e, true) + (peut ? troisBoutons(e, true) : '<p class="note">Pas d\'occasion prévue aujourd\'hui.</p>') : '<p class="note">Tes encoches sont rangées : tu donneras ton verdict de mémoire.</p>') +
          (e.tenus > 0 ? '<p class="note">Déjà tenu ' + e.tenus + ' fois.</p>' : '') +
          (e.allie ? '<p class="note">Ton allié : ' + esc(prenom(e.allie.membre)) + ' — ' + esc(e.allie.forme) + ', une fois.</p>' : '') + '</article>';
      }).join('') : '<p class="vide">Pas d\'engagement cette semaine. Tu pourras en formuler un au conseil.</p>') + '</section>';
    }
    var plan = x.planDeRoute && x.planDeRoute.length ? '<section class="bloc"><h2>Plan de route</h2><ol class="plan">' + x.planDeRoute.map(function (p, i) {
      return '<li><b>' + (i + 1) + '</b>' + I.picto(p) + '<span>' + D.PICTOS[p] + '</span></li>';
    }).join('') + '</ol></section>' : '';
    var accords = '';
    if (x.statut === 'enfant') {
      var l = s.charte.accords.filter(function (a) { return a.etats[id] && a.etats[id].statut !== 'clos'; });
      accords = '<section class="bloc"><h2>Mes accords</h2>' + (l.length ? '<div class="accords">' + l.map(function (a) { return carteAccord(a, id); }).join('') + '</div>'
        : '<p class="vide">Aucun accord pour l\'instant. Un accord, c\'est un droit que tu demandes contre une responsabilité.</p>') + '</section>';
    }
    var rabat = '';
    if (s.guetteurs[id] && et < 3) {
      rabat = '<section class="bloc"><button type="button" class="rabat' + (A.ui.rabat ? ' leve' : '') + '" data-a="rabat" aria-expanded="' + !!A.ui.rabat + '">' +
        (A.ui.rabat ? I.longuevue() + '<span>Cette semaine, tu guettes ' + esc(prenom(s.guetteurs[id])) + '. Dimanche, tu lui diras un merci précis.</span>' : '<span class="dessus">Sous le rabat</span>') + '</button></section>';
    }
    var sujets = E.sujetsDe(s, id), mes = et < 3 && s.semaine > 0 ? '<section class="bloc"><h2>Mes sujets</h2>' +
      (sujets.length ? '<p class="note">' + A.pluriel(sujets.length, 'sujet') + ' sur 3</p>' + sujets.map(function (b) { return papierSujet(b, true); }).join('') : '<p class="vide">Aucun sujet dans la Boîte.</p>') + '</section>' : '';
    return '<div class="defile"><div class="feuille page-membre">' + tete + auj + plan + accords + rabat + mes + '</div></div>';
  };
  var minuterieRabat = null;
  X.rabat = function () {
    A.ui.rabat = !A.ui.rabat; A.rendre();
    clearTimeout(minuterieRabat);
    if (A.ui.rabat) minuterieRabat = setTimeout(function () { A.ui.rabat = false; if (A.ecran === 'mapage') A.rendre(); }, 4000);
  };
  X.session = function (d) {
    if (A.envoyer({ type: 'ecran_session', accord: d.a, enfant: A.acteur, minutes: +f('minutes', 45) }, { silencieux: true })) {
      var e = (A.effets || []).filter(function (x) { return x.type === 'session_ecran'; })[0] || {};
      A.ui.minuteur = null; delete A.ui.f.minutes; A.garder(); A.rendre();
      A.billet(e.revision ? 'Deuxième dépassement : ton accord est en révision jusqu\'au conseil.' : e.depassement ? 'Dépassement de ' + e.depassement + ' minutes : tu les rendras à la prochaine session.' : 'Session terminée dans les temps.');
    }
  };
  X.epingler = function (d) { A.envoyer({ type: 'boite_epingler', id: d.id, par: d.par }); };
  X.retirer = function (d) { A.envoyer({ type: 'boite_retirer', id: d.id, par: d.par }, { billet: 'Retiré de la Boîte.' }); };

  /* ------------------------------------------------------------------ */
  /* La Boîte                                                             */
  /* ------------------------------------------------------------------ */
  A.ecrans.boite = function (s) {
    var et = etape(), attente = s.boite.filter(function (b) { return b.statut === 'en_attente'; });
    var sujets = attente.filter(function (b) { return b.type !== 'merci'; }), mercis = attente.filter(function (b) { return b.type === 'merci'; });
    if (s.semaine === 0) return '<div class="defile"><div class="feuille etroite"><h1>La Boîte</h1><p class="vide">La Boîte s\'ouvrira après le conseil fondateur.</p></div></div>';
    var anciens = s.boite.filter(function (b) { return b.statut === 'traite'; });
    if (et >= 3) {
      return '<div class="defile"><div class="feuille etroite"><h1>La Boîte</h1><div class="boite-carton">' + I.boite() + '<p class="vide">La Boîte est en carton, sur l\'étagère de l\'entrée.</p></div>' +
        '<h2>Anciens sujets</h2>' + (anciens.length ? anciens.slice().reverse().map(function (b) { return papierSujet(b, false); }).join('') : '<p class="vide">Aucun.</p>') + '</div></div>';
    }
    var parAuteur = s.membres.map(function (x) { var n = E.sujetsDe(s, x.id).length; return n ? '<span class="compteur">' + marque(x.id, 26) + n + ' sur 3</span>' : ''; }).join('');
    return '<div class="defile"><div class="boite-ecran">' +
      '<section class="depot"><div class="boite-dessin">' + I.boite() + '</div><h1>La Boîte</h1><p class="note">Quand quelque chose coince : mets-le à la Boîte.</p>' +
      bouton('Un problème', 'depot', { p: 'probleme' }, 'gros') + bouton('Une demande', 'depot', { p: 'demande' }, 'gros') + bouton('Un merci', 'depot', { p: 'merci' }, 'gros') + '</section>' +
      '<section class="papiers"><h2>En attente du conseil</h2>' + (parAuteur ? '<p class="compteurs">' + parAuteur + '</p>' : '') +
      (sujets.length || mercis.length ? sujets.map(function (b) { return papierSujet(b, true); }).join('') +
        mercis.map(function () { return '<article class="papier merci"><span class="pli">' + I.papier() + '<span class="genre">Un merci</span><span class="date">Les mercis s\'ouvrent au conseil.</span></span></article>'; }).join('')
        : '<p class="vide">La Boîte est vide. Quand quelque chose coince : mets-le à la Boîte.</p>') +
      (anciens.length ? '<details class="anciens"><summary>Sujets déjà traités (' + anciens.length + ')</summary>' + anciens.slice().reverse().map(function (b) { return papierSujet(b, false); }).join('') + '</details>' : '') +
      '</section></div></div>';
  };
  var TOUT_PRET = { probleme: 'Il se passe que la porte de la salle de bains reste fermée longtemps le matin.', demande: 'J\'aimerais qu\'on mange des crêpes un dimanche sur deux.', merci: 'Merci pour le coup de main d\'hier soir.' };
  var AMORCE = { probleme: 'Il se passe que ', demande: 'J\'aimerais que ', merci: 'Merci pour ' };
  X.depot = function (d) {
    if (A.mode === 'recit') { A.billet('Mode Récit : pour agir, passez en mode Libre.'); return; }
    A.ui.depot = { papier: d.p, etape: 1 }; A.ui.traits = [];
    ['d.genre', 'd.support', 'd.texte', 'd.pour', 'd.concerne', 'd.parle', 'd.prio'].forEach(function (k) { delete A.ui.f[k]; });
    A.ui.f['d.auteur'] = A.acteur; A.ui.f['d.texte'] = AMORCE[d.p];
    A.rendre();
  };
  X['depot-etape'] = function (d) {
    var dep = A.ui.depot, n = +d.n;
    if (n === 2 && dep.papier === 'merci' && !f('d.pour')) { A.billet('À qui dis-tu merci ?'); return; }
    dep.etape = n; A.rendre();
  };
  X['depot-fermer'] = function () { A.ui.depot = null; A.rendre(); };
  X['depot-voix'] = function () { A.ui.f['d.support'] = 'voix'; A.ui.f['d.texte'] = TOUT_PRET[A.ui.depot.papier]; A.rendre(); };
  X['depot-support'] = function (d) { A.ui.f['d.support'] = d.v; A.rendre(); };
  X['ardoise-effacer'] = function () { A.ui.traits = []; A.rendre(); };
  X['depot-glisser'] = function () {
    var dep = A.ui.depot, auteur = f('d.auteur', A.acteur), dessin = (A.ui.traits || []).length > 0;
    var ev = { type: 'boite_deposer', auteur: auteur, papier: dep.papier, texte: (f('d.texte', '') || '').trim(), support: f('d.support', 'texte'), dessin: dessin ? 'ardoise' : null,
      concerne: f('d.concerne', []), aParleAvant: !!f('d.parle', false), prioritaire: !!f('d.prio', false) };
    if (ev.texte === AMORCE[dep.papier].trim()) ev.texte = '';
    if (dep.papier === 'demande') ev.genre = f('d.genre', 'idee');
    if (dep.papier === 'merci') ev.pour = f('d.pour');
    if (A.envoyer(ev, { silencieux: true })) { A.acteur = auteur; A.ui.depot = null; A.garder(); A.rendre(); A.billet('C\'est dans la Boîte. On en parle dimanche.'); }
  };
  A.voiles.push(function (s) {
    var dep = A.ui.depot; if (!dep) return '';
    var auteur = f('d.auteur', A.acteur), titre = { probleme: 'Un problème', demande: 'Une demande', merci: 'Un merci' }[dep.papier], corps = '', ids = s.membres.map(function (x) { return x.id; });
    var support = f('d.support', 'texte');
    if (dep.etape === 1) {
      corps = '<h3>C\'est qui ?</h3>' + A.choixMembres('d.auteur', ids, auteur) +
        (dep.papier === 'demande' ? '<h3>Quel genre de demande ?</h3>' + A.choix('d.genre', Object.keys(D.GENRES_DEMANDE).map(function (k) { return [k, D.GENRES_DEMANDE[k]]; }), 'idee', 'pile') : '') +
        (dep.papier === 'merci' ? '<h3>Merci à…</h3>' + A.choixMembres('d.pour', ids.filter(function (i) { return i !== auteur; }), null) : '') +
        '<p class="suite">' + bouton('Continuer', 'depot-etape', { n: 2 }, 'plein') + '</p>';
    } else if (dep.etape === 2) {
      corps = '<p class="supports">' + bouton(I.micro() + 'Parler', 'depot-voix', {}, support === 'voix' ? 'pris' : '') + bouton(I.crayon() + 'Dessiner', 'depot-support', { v: 'dessin' }, support === 'dessin' ? 'pris' : '') + bouton(I.clavier() + 'Écrire', 'depot-support', { v: 'texte' }, support === 'texte' ? 'pris' : '') + '</p>' +
        (support === 'voix' ? '<p class="voix">' + I.onde() + '<span class="simule">mémo vocal — simulé dans ce démonstrateur : voici un texte tout prêt</span></p>' : '') +
        (support === 'dessin' ? '<div class="ardoise-zone"><canvas class="ardoise" width="560" height="260" aria-label="Ardoise : dessine avec le doigt"></canvas><p>' + bouton('Effacer', 'ardoise-effacer', {}, 'petit') + '<span class="simule">le dessin n\'est gardé que le temps de la séance</span></p></div>' : '') +
        '<label class="etiquette">' + (dep.papier === 'merci' ? 'Merci à ' + esc(prenom(f('d.pour'))) + ' pour…' : dep.papier === 'probleme' ? 'Une situation, pas une personne' : 'Ta demande') +
        A.zone('d.texte', AMORCE[dep.papier], 'rows="3"') + '</label>' +
        '<p class="suite">' + bouton('Revenir', 'depot-etape', { n: 1 }) + (dep.papier === 'merci' ? bouton('Glisser dans la Boîte', 'depot-glisser', {}, 'plein') : bouton('Continuer', 'depot-etape', { n: 3 }, 'plein')) + '</p>';
    } else {
      var concerne = f('d.concerne', []);
      corps = '<h3>Ça touche quelqu\'un ? <small>(facultatif)</small></h3>' + A.choixMembres('d.concerne', ids.filter(function (i) { return i !== auteur; }), [], true) +
        (E.parlerDabord(s) && concerne.length ? '<label class="case-a-cocher"><input type="checkbox" data-f="d.parle"' + (f('d.parle') ? ' checked' : '') + '> Je lui en ai parlé une fois</label>' : '') +
        '<label class="case-a-cocher"><input type="checkbox" data-f="d.prio"' + (f('d.prio') ? ' checked' : '') + '> ' + I.epingle() + ' Prioritaire (une seule épingle par personne)</label>' +
        '<p class="apercu main">' + esc(f('d.texte', '')) + '</p>' +
        '<p class="suite">' + bouton('Revenir', 'depot-etape', { n: 2 }) + bouton('Glisser dans la Boîte', 'depot-glisser', {}, 'plein') + '</p>';
    }
    return '<div class="voile-fond"></div><div class="dialogue depot-dialogue" role="dialog" aria-modal="true" aria-label="' + titre + '"><header><h2>' + titre + '</h2><span class="note">étape ' + dep.etape + ' sur ' + (dep.papier === 'merci' ? 2 : 3) + '</span>' +
      '<button type="button" class="fermer" data-a="depot-fermer" aria-label="Fermer">' + I.croix() + '</button></header>' + corps + '</div>';
  });
  /* L'ardoise : quelques traits au doigt, gardés en mémoire le temps de la séance. */
  function tracer() {
    var c = document.querySelector('canvas.ardoise'); if (!c) return;
    var g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1F2A37';
    (A.ui.traits || []).forEach(function (t) { g.beginPath(); t.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); });
  }
  var trait = null;
  function point(ev, c) { var r = c.getBoundingClientRect(); return [(ev.clientX - r.left) * c.width / r.width, (ev.clientY - r.top) * c.height / r.height]; }
  document.addEventListener('pointerdown', function (ev) { if (ev.target.classList && ev.target.classList.contains('ardoise')) { trait = [point(ev, ev.target)]; (A.ui.traits = A.ui.traits || []).push(trait); ev.preventDefault(); } });
  document.addEventListener('pointermove', function (ev) { if (trait && ev.target.classList && ev.target.classList.contains('ardoise')) { trait.push(point(ev, ev.target)); tracer(); } });
  document.addEventListener('pointerup', function () { trait = null; });
  A.apresRendu = function () { tracer(); if (A.apresRenduConseil) A.apresRenduConseil(); };

  /* ------------------------------------------------------------------ */
  /* La Pause                                                             */
  /* ------------------------------------------------------------------ */
  X['pause-demander'] = function () {
    if (A.etat.pause) return;
    if (A.mode === 'recit') { A.billet('Mode Récit : pour agir, passez en mode Libre.'); return; }
    if (A.etat.semaine === 0) { A.billet('Le mot-signal se choisit au conseil fondateur.'); return; }
    A.ui.pauseDemande = true; A.ui.f['p.entre'] = []; A.rendre();
  };
  X['pause-lancer'] = function () {
    if (A.envoyer({ type: 'pause_lancer', par: A.acteur, entre: f('p.entre', []) }, { silencieux: true })) { A.ui.pauseDemande = false; A.ui.pausePage = null; A.garder(); A.rendre(); }
  };
  X['pause-annuler'] = function () { A.ui.pauseDemande = false; A.rendre(); };
  X['pause-passer'] = function () { A.envoyer({ type: 'tic', secondes: Math.max(0, 300 - A.etat.pause.ecouleS) }); };
  X['pause-dit'] = function (d) { A.envoyer({ type: 'trois_phrases_dire', membre: d.m }); };
  X['pause-page'] = function (d) { A.ui.pausePage = +d.n; A.rendre(); };
  X['pause-reparer'] = function (d) {
    var p = A.etat.pause, par = f('p.par', p.entre[0]), a = p.entre.filter(function (x) { return x !== par; })[0] || A.etat.membres.filter(function (x) { return x.id !== par; })[0].id;
    A.envoyer({ type: 'reparation_proposer', par: par, a: a, reparation: d.r, precision: (f('p.precision', '') || '').trim() || null });
  };
  X['pause-accepter'] = function () { A.envoyer({ type: 'reparation_accepter' }, { billet: 'Réparation acceptée.' }); };
  X['pause-fermer'] = function () { if (A.mode === 'recit') { A.etat = E.etatAuPas(A.pas); A.ui.pausePage = null; A.rendre(); return; } if (A.envoyer({ type: 'pause_fermer' }, { silencieux: true })) { A.ui.pausePage = null; A.garder(); A.rendre(); } };
  X['pause-boite'] = function () { if (A.mode === 'recit') { X['pause-fermer'](); return; } if (A.envoyer({ type: 'pause_fermer' }, { silencieux: true })) { A.ui.pausePage = null; A.ecran = 'boite'; X.depot({ p: 'probleme' }); } };
  function sablierPause(p) {
    var reste = Math.max(0, 300 - p.ecouleS);
    return '<div class="sablier-pause" id="sablier-pause">' + I.sablier(reste / 300) + '<p class="decompte">' + Math.floor(reste / 60) + ' min ' + ('0' + (reste % 60)).slice(-2) + '</p></div>';
  }
  A.voiles.push(function (s) {
    if (A.ui.pauseDemande && !s.pause) {
      return '<div class="voile-fond"></div><div class="dialogue" role="dialog" aria-modal="true" aria-label="Lancer une Pause"><header><h2>Qui est pris dans la dispute ?</h2>' +
        '<button type="button" class="fermer" data-a="pause-annuler" aria-label="Fermer">' + I.croix() + '</button></header>' +
        A.choixMembres('p.entre', s.membres.map(function (x) { return x.id; }), [], true) + '<p class="suite">' + bouton('Pause', 'pause-lancer', {}, 'plein') + '</p></div>';
    }
    var p = s.pause; if (!p) return '';
    /* En Récit, la Pause est déjà jouée : on la feuillette depuis sa première page. */
    var recit = A.mode === 'recit', page = A.ui.pausePage || (recit ? 1 : (p.ecouleS < 300 ? 1 : (p.phrasesDites.length < p.entre.length ? 2 : 3))), corps;
    var fil = recit ? '<nav class="pause-fil" aria-label="Les quatre pages de la Pause">' + ['Pause', 'Les trois phrases', 'La réparation', 'Et après'].map(function (t, i) {
      return '<button type="button" class="bt petit' + (page === i + 1 ? ' pris" aria-current="step' : '') + '" data-a="pause-page" data-n="' + (i + 1) + '">' + (i + 1) + '. ' + t + '</button>';
    }).join('') + '</nav>' : '';
    if (page === 1) {
      corps = '<h1 class="mot-pause">Pause.</h1><p class="signal main">' + esc(s.famille.motSignal) + ' !</p>' + sablierPause(p) +
        '<p class="coins">Chacun dans son coin : ' + p.entre.map(function (id) { return esc(prenom(id)) + ', ' + esc(A.m(id).coin); }).join(' ; ') + '.</p>' +
        (recit ? '<p>' + bouton('Continuer', 'pause-page', { n: 2 }, 'plein') + '</p>' : '<p>' + bouton('Vider le sablier (simulé dans ce démonstrateur)', 'pause-passer', {}, 'petit') + '</p>');
    } else if (page === 2) {
      corps = '<h2>Les trois phrases, à un adulte qui écoute sans trancher.</h2><div class="trois-phrases">' + p.entre.map(function (id) {
        var dit = p.phrasesDites.indexOf(id) !== -1;
        return '<article>' + marque(id, 44) + '<h3>' + esc(prenom(id)) + '</h3><ul>' + D.TROIS_PHRASES.map(function (t) { return '<li class="main">' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (dit ? '<p class="note">' + I.coche() + ' C\'est dit.</p>' : bouton('C\'est dit', 'pause-dit', { m: id }, 'plein')) + '</article>';
      }).join('') + '</div><p class="note">L\'écran n\'enregistre aucune parole.</p>' + (p.phrasesDites.length >= p.entre.length ? '<p>' + bouton('Continuer', 'pause-page', { n: 3 }, 'plein') + '</p>' : '');
    } else if (page === 3) {
      var r = p.reparation;
      corps = '<h2>Quelque chose est cassé, quelqu\'un est blessé ?</h2>' + (r ? '<div class="reparation-choisie"><p>' + marque(r.par, 36) + ' <b>' + esc(prenom(r.par)) + '</b> propose à ' + esc(prenom(r.a)) + ' :</p><p class="main">' + esc(E.trouver(D.REPARATIONS, r.reparation).texte) + (r.precision ? ' — ' + esc(r.precision) : '') + '</p>' +
        (r.acceptee ? '<p class="note">' + I.coche() + ' ' + esc(prenom(r.a)) + ' a accepté.</p><p>' + bouton('Continuer', 'pause-page', { n: 4 }, 'plein') + '</p>' : '<p>' + bouton('J\'accepte', 'pause-accepter', {}, 'plein') + '</p>') + '</div>'
        : '<p>' + bouton('Non', 'pause-page', { n: 4 }) + '</p><p class="etiquette">Qui répare ?</p>' + A.choixMembres('p.par', p.entre, p.entre[0]) +
          '<label class="etiquette">Une précision (facultatif)' + A.champ('p.precision', '') + '</label><div class="reparations">' + D.REPARATIONS.map(function (x) {
            return '<button type="button" class="bt reparation" data-a="pause-reparer" data-r="' + x.id + '"><b>' + esc(x.texte) + '</b><span>' + esc(x.quand) + '</span></button>';
          }).join('') + '</div>');
    } else {
      corps = '<h2>' + (p.caRevient ? 'Ça revient : mettez-le à la Boîte.' : 'Si ça revient : mets-le à la Boîte.') + '</h2>' +
        (p.caRevient ? '<p class="note">Deuxième Pause de la semaine entre les mêmes. Dans une heure, un conseil éclair est possible.</p>' : '') +
        '<p class="suite centre">' + bouton('Mettre à la Boîte', 'pause-boite', {}) + bouton('Fermer', 'pause-fermer', {}, 'plein') + '</p>';
    }
    return '<div class="voile-pause" role="dialog" aria-modal="true" aria-label="Pause">' + fil + '<div class="pause-page page-' + page + '">' + corps + '</div></div>';
  });
  A.battement = function () {
    var z = document.getElementById('sablier-pause');
    if (z && A.etat.pause) z.outerHTML = sablierPause(A.etat.pause);
    if (A.battementConseil) A.battementConseil();
  };
  A.troisBoutons = troisBoutons; A.texteConseil = texteConseil; A.etapeNum = etape;
})();
