/* Option 3 — Le Conseil. L'antichambre et le mode guidé plein écran, un temps par page. */
(function () {
  'use strict';
  var A = window.FQ3App, D = A.D, E = A.E, I = A.I, X = A.actions;
  var esc = A.esc, bouton = A.bouton, marque = A.marque, prenom = A.prenom, insigne = A.insigne, f = A.f, champ = A.champ;
  var SC = {};

  function c0() { return A.etat.conseil; }
  function dernier(c) { return c.temps >= c.tempsListe.length - 1; }
  function minSec(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ' min ' + ('0' + (sec % 60)).slice(-2); }
  function nettoyer(prefixe) { Object.keys(A.ui.f).forEach(function (k) { if (k.indexOf(prefixe) === 0) delete A.ui.f[k]; }); }
  function libre() { return A.mode === 'libre'; }
  function comme(n) { return libre() ? '<p class="comme">' + bouton('Faire comme les Benali-Rousseau', 'fondateur-comme', { n: n }) + '</p>' : ''; }
  function dureeTemps(c) {
    var id = c.tempsListe[c.temps], t = D.FORMATS[c.format].temps.filter(function (x) { return x[0] === id; })[0];
    return t ? t[1] : 0;
  }

  /* ------------------------------------------------------------------ */
  /* L'antichambre                                                        */
  /* ------------------------------------------------------------------ */
  function rolesListe(roles) {
    return '<ul class="roles-semaine">' + D.ORDRE_ROLES.filter(function (k) { return roles[k]; }).map(function (k) { return '<li>' + insigne(k) + marque(roles[k], 34) + '<b>' + esc(prenom(roles[k])) + '</b></li>'; }).join('') + '</ul>';
  }
  function antichambre(s) {
    var et = E.etapeIndex(s), corps;
    if (s.semaine === 0) {
      var pret = s.charte.socle.length > 0, jourJ = s.date === s.famille.fondation.date;
      corps = '<h1>Conseil fondateur — 45 minutes</h1><p class="quand">' + esc(A.jourLong(s.famille.fondation.date)) + ', 17 h 30</p>' +
        '<ol class="neuf-pages">' + D.FORMATS.fondateur.temps.map(function (t) { return '<li>' + D.NOMS_TEMPS[t[0]] + ' <span>' + t[1] + ' min</span></li>'; }).join('') + '</ol>' +
        (pret ? '' : '<p class="note">Le Socle n\'est pas encore écrit : les adultes l\'écrivent avant, dans le coin des adultes.</p>' + (libre() ? '<p>' + bouton('Écrire le Socle comme les Benali-Rousseau', 'socle-comme', {}) + '</p>' : '')) +
        '<p>' + bouton(jourJ ? 'Ouvrir le conseil fondateur' : 'Aller au dimanche 3 janvier et ouvrir le conseil fondateur', 'conseil-fonder', {}, 'plein grand') + '</p>';
    } else if (et === 4 && E.formatDuJour(s) !== 'grand') {
      corps = '<h1>Le conseil se tient sans écran</h1><p class="quand">' + esc(A.texteConseil(s)) + '</p><p class="note">L\'application est en Mémoire : elle ne se rouvre que pour le Grand Conseil.</p>';
    } else {
      var impose = E.formatDuJour(s) === 'grand', format = impose ? 'grand' : f('c.format', s.reglages.formatParDefaut), roles = E.rolesDeLaSemaine(s, s.date);
      var odj = E.ordreDuJourPropose(s, format), pres = A.m(roles.presidence), jour = E.joursAvantConseil(s) === 0;
      var fant = s.carteFantaisie ? E.trouver(D.FANTAISIES, s.carteFantaisie) : null;
      var eclair = libre() && et < 3 && !s.eclairCetteSemaine && E.sujetsEnAttente(s).some(function (b) { return b.type === 'probleme'; });
      corps = '<h1>' + D.FORMATS[format].nom + ' — ' + D.FORMATS[format].minutes + ' minutes</h1>' +
        '<p class="quand">' + (jour ? 'Ce soir, ' : 'Prévu le ' + esc(A.jourLong(s.prochainConseil)) + ' ; tenu aujourd\'hui, ') + esc(A.jourLong(s.date)) + '</p>' +
        (et === 2 && !impose ? '<p class="note">Étape « Tablette retournée » : pendant le conseil, l\'écran reste retourné. Le Scribe dictera à la fin, en deux minutes.</p>' : '') +
        (et >= 3 && !impose ? '<p class="note">Étape « Cahier » : le conseil s\'écrit dans le cahier. Ici, on photographie seulement la page.</p>' : '') +
        '<div class="deux"><section><h2>Les rôles de la semaine</h2>' + rolesListe(roles) +
        (pres && pres.age < 8 ? '<h3>Un copilote pour ' + esc(pres.prenom) + ' ?</h3>' + A.choixMembres('c.copilote', E.presents(s, s.date).filter(function (id) { return id !== roles.presidence && A.m(id).statut === 'adulte'; }), null) : '') + '</section>' +
        '<section><h2>L\'ordre du jour proposé</h2>' + (et >= 2 && !impose ? '<p class="note">Il se dit de vive voix.</p>' : '<ol class="odj"><li>Les mercis</li><li>Le bilan</li>' + (format !== 'minimal' ? '<li>Le Défi</li>' : '') +
          (format === 'grand' ? '<li>La saison : la charte, l\'Inventaire, les fiertés, le projet</li>' : format === 'minimal' ? '' : odj.length ? odj.map(function (id) { var b = E.trouver(s.boite, id); return '<li class="sujet">' + (b.type === 'probleme' ? 'Un problème' : 'Une demande') + ' : <span class="main">' + esc(b.titre || b.texte) + '</span>' + (b.conseilsAttendus >= 2 ? ' <span class="dernier">dernier conseil</span>' : '') + '</li>'; }).join('') : '<li class="note">Pas de sujet : la Boîte est vide.</li>') +
          '<li>Les engagements</li></ol>') +
        (fant ? '<p class="note">Carte Fantaisie : <b>' + esc(fant.titre) + '</b>. ' + esc(fant.texte) + '</p>' : '') + '</section></div>' +
        (impose ? '<p class="note">Treizième semaine : c\'est le Grand Conseil de la saison.</p>' : et < 3 ? '<p class="format"><span>Format</span>' + A.choix('c.format', [['ordinaire', 'ordinaire, 25 min'], ['court', 'court, 15 min'], ['minimal', 'minimal, 10 min']], s.reglages.formatParDefaut) + '</p>' : '') +
        (libre() ? '<label class="case-a-cocher"><input type="checkbox" data-inverse' + (A.ui.reel ? '' : ' checked') + '> Sabliers accélérés (simulé dans ce démonstrateur)</label>' : '') +
        '<p>' + bouton('Ouvrir le conseil', 'conseil-ouvrir', { f: format }, 'plein grand') + (eclair ? bouton('Conseil éclair : un seul sujet, dix minutes', 'conseil-ouvrir', { f: 'eclair' }) : '') + '</p>';
    }
    return '<div class="antichambre defile"><div class="porte">' + I.bougie(false) + corps + '<p><a class="lien" href="#table" data-a="ecran" data-e="table">Revenir à la Table</a></p></div></div>';
  }
  X['conseil-ouvrir'] = function (d) {
    var ev = { type: 'conseil_ouvrir', format: d.f };
    if (f('c.copilote')) ev.copilote = f('c.copilote');
    if (d.f === 'eclair') ev.minutesApresLesFaits = 60;
    if (A.envoyer(ev, { silencieux: true })) { nettoyer('c.'); A.ui.sablier = null; A.garder(); A.rendre(); }
  };
  X['conseil-fonder'] = function () {
    var s = A.etat, evs = [];
    if (s.date < s.famille.fondation.date) evs.push({ type: 'aller_au', date: s.famille.fondation.date });
    evs.push({ type: 'conseil_ouvrir', format: 'fondateur' });
    A.envoyerTous(evs);
  };
  X['socle-comme'] = function () { A.envoyerTous(D.RECIT[1].evenements.filter(function (e) { return e.type === 'socle_signer'; }), 'Le Socle est écrit et signé : six règles.'); };

  /* ------------------------------------------------------------------ */
  /* Les zones fixes : chapelet, pupitre, sablier, pied                   */
  /* ------------------------------------------------------------------ */
  function horloge(s) {
    var c = s.conseil, fmt = D.FORMATS[c.format], ecoule = Math.floor(c.ecouleS / 60);
    return '<b>' + E.heureDuConseil(s) + '</b><span>' + ecoule + ' min sur ' + fmt.minutes + '</span>' +
      '<i class="fil"><i style="width:' + Math.min(100, 100 * c.ecouleS / (fmt.plafond * 60)).toFixed(1) + '%"></i><u style="left:' + (100 * fmt.minutes / fmt.plafond).toFixed(1) + '%" title="durée prévue"></u></i>';
  }
  function chapelet(s) {
    var c = s.conseil;
    var COURTS = { nom: 'Le nom', objet: 'L\'objet', socle: 'Le Socle', roue: 'La Roue', tempsdoux: 'Temps doux', engagements: 'Engagements', saison: 'La saison' };
    return '<header class="chapelet"><ol>' + c.tempsListe.map(function (t, i) {
      return '<li class="' + (i < c.temps ? 'passee' : i === c.temps ? 'en-cours' : '') + '"' + (i === c.temps ? ' aria-current="step"' : '') + '><i></i><span>' + (c.tempsListe.length > 7 && COURTS[t] || D.NOMS_TEMPS[t]) + '</span></li>';
    }).join('') + '</ol><p class="chapelet-tel">Temps ' + (c.temps + 1) + ' sur ' + c.tempsListe.length + ' — ' + D.NOMS_TEMPS[c.tempsListe[c.temps]] + '</p><div class="horloge" id="horloge">' + horloge(s) + '</div></header>';
  }
  function sujetEnCours(s) {
    var rev = E.revuesDues(s);
    if (rev.length) return { revue: rev[0] };
    var b = E.sujetCourant(s);
    return b ? { sujet: b } : {};
  }
  function texteDuPresident(s) {
    var c = s.conseil, t = c.tempsListe[c.temps], cle = t, r = c.roles, d = s.defi, sc = sujetEnCours(s);
    if (t === 'ouverture') cle = c.format === 'minimal' ? 'minimal_ouverture' : c.format === 'eclair' ? 'eclair_ouverture' : 'ouverture';
    if (t === 'bilan' && c.reprise) cle = 'nouvelles';
    if (t === 'sujets' && !sc.revue && !sc.sujet && c.traites.length) sc = { sujet: E.trouver(s.boite, c.traites[c.traites.length - 1].sujet) || null };
    if (t === 'sujets') cle = sc.revue ? 'sujets_revue' : sc.sujet ? (sc.sujet.type === 'probleme' ? 'sujets_probleme' : 'sujets_demandes') : 'sujets_aucun';
    if (t === 'engagements' && dernier(c)) cle = 'minimal_engagements';
    var odj = c.ordreDuJour.map(function (id) { return E.trouver(s.boite, id); }).filter(Boolean);
    var v = {
      hote: prenom(r.hote), scribe: prenom(r.scribe), objet: s.famille.objetDeParole, premier: prenom(E.ordreDeParole(s, 'mercis')[0]), premierBilan: prenom(E.ordreDeParole(s, 'bilan')[0]),
      sujets: !odj.length ? 'pas de sujet ce soir' : odj[0].type === 'probleme' ? 'le sujet de la Boîte' : odj.length > 1 ? 'deux demandes' : 'une demande',
      mercisBoite: E.mercisEnAttente(s).length ? 'Il y a aussi des mercis dans la Boîte : je les ouvre un par un.' : '',
      compteur: d ? d.compteur + ' sur ' + d.cible : 'pas de Défi cette semaine', bougeotte: s.reglages.bougeotte && E.aUnTempsSujets(c.format) ? '*Puis :* « Minute de bougeotte : tout le monde fait le tour de la table. »' : '',
      sujet: sc.sujet ? String(sc.sujet.titre || sc.sujet.texte || '').replace(/[\s.…]+$/, '') : '', auteur: sc.sujet ? prenom(sc.sujet.auteur) : '', regle: sc.revue ? sc.revue.texte : '', cadet: E.cadet(s).prenom
    };
    var texte = D.TEXTES_PRESIDENT[cle] || '';
    return texte.replace(/\[(\w+)\]/g, function (m0, k) { return v[k] === undefined ? '' : v[k]; });
  }
  function mettreEnPage(texte) {
    return texte.split('*').map(function (bout, i) { return bout.trim() ? (i % 2 ? '<i class="geste">' + esc(bout.trim()) + '</i>' : '<span>' + esc(bout.trim()) + '</span>') : ''; }).join(' ');
  }
  var FONDATEUR = {
    nom: 'Chacun propose un nom pour l\'assemblée. On en garde un.', objet: 'Un objet de parole, un mot-signal pour la Pause, un coin pour chacun.', socle: 'Les adultes lisent le Socle, règle par règle, avec sa raison. Les enfants peuvent poser une question.',
    inventaire: 'Quarante-huit cartes : on écarte celles qui ne nous concernent pas, on pose chaque carte devant celui qui y pense. Puis un seul échange.', roue: 'On tire l\'ordre de la Roue : il donne les rôles, semaine après semaine.',
    tempsdoux: 'Dix jeux courts que tout le monde aime : la liste des temps doux.', engagements: 'Un seul engagement chacun : « Quand…, alors je… ». Les autres demandent seulement : « C\'est quand, exactement ? »',
    defi: 'Un premier Défi commun, puis on tire les Guetteurs.', cloture: 'Chacun signe du doigt. Le conseil fondateur est levé.'
  };
  function pupitre(s) {
    var c = s.conseil, t = c.tempsListe[c.temps], fond = c.format === 'fondateur', aide = E.aideAuPresident(s), duree = dureeTemps(c);
    /* Un texte long (le temps des engagements) est composé un cran plus petit, pour tenir dans son carton sans défiler. */
    var dit = aide === 'texte' && !fond ? texteDuPresident(s) : '';
    var carton = fond ? '<p class="rappel">' + FONDATEUR[t] + '</p>'
      : aide === 'texte' ? '<p class="a-dire">À dire :</p><p class="texte-president' + (dit.length > 190 ? ' long' : '') + '">' + mettreEnPage(dit) + '</p>'
        : '<p class="rappel">' + (D.RAPPELS_TITRES[c.reprise && t === 'bilan' ? 'nouvelles' : t] || '') + '</p>';
    return '<aside class="pupitre"><h1><span>Temps ' + (c.temps + 1) + '</span> ' + (c.reprise && t === 'bilan' ? 'Les nouvelles' : D.NOMS_TEMPS[t]) + '</h1><p class="duree">' + duree + ' min' + (c.fantaisie ? ' — carte Fantaisie : ' + esc(E.trouver(D.FANTAISIES, c.fantaisie).titre) : '') + '</p>' +
      '<div class="carton' + (aide !== 'texte' || fond ? ' court' : '') + '">' + carton + '</div>' +
      (c.copilote ? '<p class="copilote">Copilote : ' + esc(prenom(c.copilote)) + '</p>' : '') +
      (fond ? '' : '<ul class="roles-pupitre">' + D.ORDRE_ROLES.filter(function (k) { return c.roles[k]; }).map(function (k) { return '<li>' + insigne(k, true) + '<b>' + esc(prenom(c.roles[k])) + '</b></li>'; }).join('') + '</ul>') + '</aside>';
  }
  function orateur(s) {
    var c = s.conseil, t = c.tempsListe[c.temps];
    if (t === 'mercis') { var g = guetteurCourant(s); if (g) return g; }
    if (t === 'bilan') { var e = engagementCourant(s); if (e) return e.membre; }
    return c.roles.presidence || null;
  }
  function zoneSablier(s) {
    var c = s.conseil, sab = A.ui.sablier, t = c.tempsListe[c.temps], reste = dureeTemps(c) * 60 - (c.ecouleS - (c.heures[c.temps] || 0)), qui = orateur(s);
    var vide = sab && sab.reste <= 0, corps;
    if (c.format === 'fondateur') corps = '<p class="note">Au conseil fondateur, pas de sablier de parole : on prend le temps.</p>';
    else if (vide) corps = I.gong('fremit') + '<p class="vide-sablier">Le sablier est vide.</p>' + bouton('Gong', 'gong', {}, 'plein');
    else corps = I.sablier(sab ? sab.reste / sab.total : 1) + '<p class="decompte">' + minSec(sab ? sab.reste : 60) + '</p>' + (qui ? '<p class="orateur">' + marque(qui, 28) + esc(prenom(qui)) + '</p>' : '') +
      (libre() ? (sab && sab.court ? '<p class="note">une minute par prise de parole</p>' : bouton('Retourner le sablier', 'sablier', {}, 'petit')) : '<p class="note">sabliers figés en mode Récit</p>');
    return corps + '<p class="reste-temps">' + D.NOMS_TEMPS[t].replace(/^(?:Les |Le |La |L['’])/, '').replace(/^./, function (x) { return x.toUpperCase(); }) + ' : ' + (reste > 0 ? 'encore ' + minSec(reste) : 'terminé') + '</p>' +
      (libre() ? '<p class="simul">' + bouton('+ 5 min', 'plus-cinq', {}, 'petit') + '<label class="case-a-cocher"><input type="checkbox" data-inverse' + (A.ui.reel ? '' : ' checked') + '> accélérés</label><span>simulé dans ce démonstrateur</span></p>' : '');
  }
  function pied(s) {
    var c = s.conseil, fin = dernier(c), premier = c.temps === 0 && c.format !== 'fondateur';
    var quitte = A.ui.quitte ? '<div class="qui-quitte" role="dialog" aria-label="Qui quitte la table ?"><span>Qui quitte la table ?</span>' + c.presents.map(function (id) { return '<button type="button" class="bt ch qui" data-a="quitter" data-m="' + id + '">' + marque(id, 30) + '<span>' + esc(prenom(id)) + '</span></button>'; }).join('') + bouton('Personne', 'ui', { k: 'quitte', v: 'null' }, 'petit') + '</div>' : '';
    return '<footer class="pied">' + quitte + (c.format === 'fondateur' ? '<span></span>' : bouton('Quelqu\'un quitte la table', 'ui', { k: 'quitte' }, 'discret')) +
      bouton('Revenir à la Table', 'ecran', { e: 'table' }, 'discret') +
      (fin ? bouton('Le conseil est levé.', 'clore', {}, 'president') : bouton(premier ? 'Le conseil est ouvert.' : 'Temps suivant', 'avancer', {}, 'president')) + '</footer>';
  }
  X.sablier = function () { A.ui.sablier = { reste: 60, total: 60, court: true }; A.rendre(); };
  X.gong = function () { A.ui.sablier = null; A.rendre(); A.billet('Gong. Merci : la parole passe.'); };
  X['plus-cinq'] = function () { if (A.envoyer({ type: 'tic', secondes: 300 }, { silencieux: true })) { A.garder(); A.rendre(); if (c0() && c0().plafondAtteint) A.billet('Le plafond est atteint : le Gardien du temps lève la séance.'); } };
  /* Simulé dans ce démonstrateur : en quittant un temps, on lui compte sa durée prévue
     (moins ce que les sabliers ont déjà compté), sans jamais déclencher le plafond. */
  function tempsPrevu(ev) {
    var s = A.etat, c = s.conseil, essai = E.appliquer(s, ev);
    if (essai.refus) { A.billet(essai.refus); return null; }
    var passe = c.ecouleS - (c.heures[c.temps] || 0), manque = dureeTemps(c) * 60 - passe;
    manque = Math.min(manque, D.FORMATS[c.format].plafond * 60 - 60 - c.ecouleS);
    return c.mode === 'guide' && manque > 0 ? [{ type: 'tic', secondes: manque }, ev] : [ev];
  }
  X.avancer = function () {
    var c = c0(), t = c.tempsListe[c.temps], evs = tempsPrevu({ type: 'conseil_avancer' });
    if (evs && A.envoyerTous(evs)) {
      A.ui.sablier = null; A.ui.bilan = null; A.ui.bougeotte = false; A.ui.engForm = null; A.ui.sortie = null;
      A.garder(); A.rendre();
      var z = document.querySelector('.scene'); if (z) z.scrollTop = 0;
      if (t === 'ouverture') A.billet('Le conseil est ouvert.');
    }
  };
  X.quitter = function (d) {
    A.ui.quitte = false;
    if (A.envoyer({ type: 'table_quitter', membre: d.m }, { silencieux: true })) { A.garder(); A.rendre(); A.billet(prenom(d.m) + ' a quitté la table.'); } else A.rendre();
  };
  X.clore = function () {
    var c = c0(), mode = c.mode, evs = tempsPrevu({ type: mode === 'cahier' ? 'page_photographier' : 'conseil_clore' });
    if (evs && A.envoyerTous(evs)) {
      var e = (A.effets || []).filter(function (x) { return x.type === 'conseil_leve'; })[0] || {}, td = e.tempsDoux;
      A.ui.sablier = null; A.ecran = 'livre';
      var g = A.etat.grandLivre, i = g.length - 1;
      while (i > 0 && g[i].genre === 'acquis') i--;
      A.ui.page = i; A.ui.pageOuverte = true;
      A.garder(); A.rendre();
      A.billet(mode === 'cahier' ? 'Page photographiée (simulé). Bon dimanche.' : 'Levé à ' + e.heure + '.' + (td ? ' Temps doux : ' + td.jeu + ', ' + (td.minutes === 20 ? 'vingt' : 'dix') + ' minutes.' : ''));
    }
  };
  A.battementConseil = function () {
    var s = A.etat; if (!s.conseil || A.ecran !== 'conseil' || s.conseil.mode !== 'guide') return;
    var z = document.getElementById('zone-sablier'), h = document.getElementById('horloge');
    if (z) z.innerHTML = A.typo(zoneSablier(s));
    if (h) h.innerHTML = A.typo(horloge(s));
  };

  /* ------------------------------------------------------------------ */
  /* Temps 1 — Ouverture                                                  */
  /* ------------------------------------------------------------------ */
  SC.ouverture = function (s) {
    var c = s.conseil, attente = E.sujetsEnAttente(s).filter(function (b) { return c.ecartes.indexOf(b.id) === -1; });
    var fant = c.fantaisie ? E.trouver(D.FANTAISIES, c.fantaisie) : null, due = !fant && E.fantaisieDue(s);
    var odj = c.ordreDuJour.map(function (id) { return E.trouver(s.boite, id); }).filter(Boolean), sel = f('o.sujets', c.ordreDuJour);
    var sansSujet = c.tempsListe.indexOf('sujets') === -1;
    return '<div class="objets-ouverture"><button type="button" class="geste-objet' + (c.bougie ? ' fait' : '') + '" data-a="bougie">' + I.bougie(c.bougie) + '<span>' + (c.bougie ? 'La bougie est allumée' : 'Allumer la bougie') + '</span><small>' + esc(prenom(c.roles.hote)) + ', Hôte</small></button>' +
      '<button type="button" class="geste-objet' + (c.panier ? ' fait' : '') + '" data-a="panier">' + I.panier(c.panier) + '<span>' + (c.panier ? 'Les téléphones sont au panier' : 'Téléphones au panier') + '</span></button>' +
      (fant ? '<div class="geste-objet fait carte-f"><b>' + esc(fant.titre) + '</b><span>' + esc(fant.texte) + '</span><small>' + esc(fant.precision || '') + '</small></div>' : due ? '<button type="button" class="geste-objet" data-a="fantaisie">' + I.dosDeCarte() + '<span>Retourner la carte Fantaisie</span></button>' : '') + '</div>' +
      '<h2>L\'ordre du jour</h2><ol class="odj grand">' + (c.tempsListe.indexOf('mercis') !== -1 ? '<li>Les mercis</li>' : '') + (c.tempsListe.indexOf('bilan') !== -1 || c.tempsListe.indexOf('nouvelles') !== -1 ? '<li>' + (c.reprise ? 'Les nouvelles' : 'Le bilan') + '</li>' : '') + (c.tempsListe.indexOf('defi') !== -1 ? '<li>Le Défi</li>' : '') +
      (c.format === 'grand' ? '<li>La saison : la charte relue, l\'Inventaire, les fiertés, le projet</li>' : sansSujet ? '' : odj.length ? odj.map(function (b) {
        return '<li class="sujet"><span class="papier-deplie"><span class="genre">' + (b.type === 'probleme' ? 'Un problème' : D.GENRES_DEMANDE[b.genre] || 'Une demande') + (b.prioritaire ? ' ' + I.epingle() : '') + (b.conseilsAttendus >= 2 ? ' <span class="dernier">dernier conseil</span>' : '') + '</span><span class="main">' + esc(b.titre || b.texte) + '</span></span></li>';
      }).join('') : '<li class="note">Pas de sujet ce soir. La Boîte est vide : c\'est une bonne nouvelle.</li>') + (c.tempsListe.indexOf('engagements') !== -1 ? '<li>Les engagements</li>' : '') + '</ol>' +
      (libre() && !sansSujet && c.format !== 'grand' && attente.length > 1 ? '<details class="changer-sujet"><summary>Changer de sujet, ou en réunir deux</summary><div class="liste-sujets">' + attente.map(function (b) {
        var pris = sel.indexOf(b.id) !== -1;
        return '<button type="button" class="bt ch' + (pris ? ' pris' : '') + '" data-a="odj-basculer" data-id="' + b.id + '" aria-pressed="' + pris + '">' + (b.auteur ? marque(b.auteur, 24) : '') + '<span class="main">' + esc(b.titre || b.texte) + '</span></button>';
      }).join('') + '</div><label class="etiquette">Pour réunir deux problèmes : un titre commun' + champ('o.titre', '') + '</label><p>' + bouton('Fixer l\'ordre du jour', 'odj-fixer', {}, 'plein') + '</p></details>' : '');
  };
  X.bougie = function () { if (!c0().bougie) A.envoyer({ type: 'bougie_allumer', par: A.acteur }); };
  X.panier = function () { if (!c0().panier) A.envoyer({ type: 'telephones_au_panier' }); };
  X['odj-basculer'] = function (d) {
    var l = f('o.sujets', c0().ordreDuJour).slice(), i = l.indexOf(d.id);
    if (i === -1) l.push(d.id); else l.splice(i, 1);
    A.ui.f['o.sujets'] = l; A.rendre();
    var det = document.querySelector('.changer-sujet'); if (det) det.open = true;
  };
  X['odj-fixer'] = function () {
    var s = A.etat, l = f('o.sujets', c0().ordreDuJour), pb = l.filter(function (id) { return E.trouver(s.boite, id).type === 'probleme'; });
    var sujets = pb.length === 2 && l.length === 2 ? [{ fusion: l, titre: (f('o.titre', '') || '').trim() || 'Deux sujets réunis' }] : l;
    if (A.envoyer({ type: 'ordre_du_jour_fixer', sujets: sujets }, { billet: 'Ordre du jour fixé.' })) nettoyer('o.');
  };

  /* ------------------------------------------------------------------ */
  /* Temps 2 — Les mercis                                                 */
  /* ------------------------------------------------------------------ */
  function guetteurCourant(s) {
    var c = s.conseil;
    return E.ordreDeParole(s, 'mercis').filter(function (id) { return s.guetteurs[id] && !c.mercis.some(function (x) { return x.source === 'guetteur' && x.de === id; }); })[0] || null;
  }
  SC.mercis = function (s) {
    var c = s.conseil, g = guetteurCourant(s), boite = E.mercisEnAttente(s), haut;
    if (g && libre()) {
      var leve = A.ui.rabatMerci === g, cible = s.guetteurs[g];
      haut = '<div class="tient-objet">' + I.ammonite() + '<p>' + esc(prenom(g)) + '</p></div>' +
        '<button type="button" class="rabat' + (leve ? ' leve' : '') + '" data-a="ui" data-k="rabatMerci" data-v="' + g + '">' + (leve ? I.longuevue() + '<span>Je guettais ' + esc(prenom(cible)) + '.</span>' : '<span class="dessus">Je guettais…</span>') + '</button>' +
        (leve ? '<div class="dire-merci"><p class="amorces">' + ['Merci pour ', 'Merci d\'avoir ', 'J\'ai vu que tu '].map(function (a) { return bouton(a + '…', 'amorce', { t: a }, 'petit'); }).join('') + '</p>' +
          A.zone('me.texte', 'Merci pour ', 'rows="2" aria-label="Le merci de ' + esc(prenom(g)) + '"') + '<p>' + bouton('Merci dit', 'merci-dire', { g: g }, 'plein') + '<span class="simule">la dictée est simulée dans ce démonstrateur</span></p></div>' : '');
    } else if (g) haut = '<div class="tient-objet">' + I.ammonite() + '<p>' + esc(prenom(g)) + '</p></div>';
    else haut = '<p class="consigne">' + (c.mercis.length ? 'L\'objet a fait le tour.' : 'Pas de Guetteurs cette semaine : on passe aux mercis de la Boîte.') + '</p>' +
      (boite.length && libre() ? '<p>' + bouton('Ouvrir un merci de la Boîte', 'merci-lire', { id: boite[0].id }, 'plein') + ' <span class="note">' + A.pluriel(boite.length, 'papier') + '</span></p>' : '');
    var dits = c.mercis.length ? '<ul class="mercis-dits">' + c.mercis.map(function (x) {
      var garde = c.gardeMerci && c.gardeMerci.de === x.de && c.gardeMerci.texte === x.texte;
      return '<li class="' + (garde ? 'garde' : '') + '">' + marque(x.de, 30) + '<p><span class="note">' + esc(prenom(x.de)) + (x.source === 'guetteur' ? ' guettait ' : ' dit merci à ') + esc(prenom(x.pour)) + '</span><span class="main">' + esc(x.texte) + '</span></p>' +
        (garde ? '<span class="gardé">' + I.plume() + 'gardé pour le Grand Livre</span>' : (!g && c.gardeMerci === null && libre() ? bouton('Garder celui-ci', 'merci-garder', { id: x.id }, 'petit') : '')) + '</li>';
    }).join('') + '</ul>' : '';
    var scribe = !g && c.gardeMerci === null ? '<p class="consigne">' + esc(prenom(c.roles.scribe)) + ', lequel gardes-tu pour le Grand Livre ?</p>' + (libre() ? '<p>' + bouton('Aucun merci aujourd\'hui', 'merci-garder', { aucun: 1 }, 'petit') + '</p>' : '') : (c.gardeMerci === false ? '<p class="note">Aucun merci gardé aujourd\'hui.</p>' : '');
    return haut + dits + scribe;
  };
  X.amorce = function (d) { A.ui.f['me.texte'] = d.t; A.rendre(); };
  X['merci-dire'] = function (d) { if (A.envoyer({ type: 'merci_reveler', guetteur: d.g, texte: (f('me.texte', '') || '').trim().replace(/^Merci pour$/, '') })) { nettoyer('me.'); A.ui.rabatMerci = null; A.ui.sablier = null; A.rendre(); } };
  X['merci-lire'] = function (d) { A.envoyer({ type: 'merci_lire', id: d.id }); };
  X['merci-garder'] = function (d) { A.envoyer(d.aucun ? { type: 'merci_garder', aucun: true } : { type: 'merci_garder', id: d.id }); };

  /* ------------------------------------------------------------------ */
  /* Temps 3 — Le bilan                                                   */
  /* ------------------------------------------------------------------ */
  function auBilan(s) {
    var ordre = E.ordreDeParole(s, 'bilan');
    return E.engagementsAuBilan(s).slice().sort(function (a, b) { return ordre.indexOf(a.membre) - ordre.indexOf(b.membre); });
  }
  function engagementCourant(s) {
    var c = s.conseil, l = auBilan(s);
    if (A.ui.bilan && E.trouver(l, A.ui.bilan)) return E.trouver(l, A.ui.bilan);
    return l.filter(function (e) { return !c.verdicts[e.id]; })[0] || null;
  }
  function formSortie(s, e) {
    var c = s.conseil, v = c.verdicts[e.id], so = A.ui.sortie && A.ui.sortie.e === e.id ? A.ui.sortie.s : null;
    var cartes = '<div class="sorties">' + ['reduire', 'deplacer', 'allie'].concat(v === 'a_moitie' ? ['garder'] : []).map(function (k) {
      return '<button type="button" class="bt sortie' + (so === k ? ' pris' : '') + '" data-a="sortie-ouvrir" data-e="' + e.id + '" data-s="' + k + '"><b>' + D.SORTIES[k].nom + '</b><span>' + D.SORTIES[k].aide + '</span></button>';
    }).join('') + '</div>';
    if (!so) return cartes;
    var corps = '';
    if (so === 'allie') corps = '<p class="etiquette">Qui sera ton allié ?</p>' + A.choixMembres('so.allie', c.presents.filter(function (id) { return id !== e.membre; }), null) + '<label class="etiquette">Un seul rappel, sous quelle forme ?' + champ('so.forme', 'un geste, une fois') + '</label>';
    else if (e.mode !== 'compte') corps = '<label class="etiquette">' + (so === 'reduire' ? 'Ta phrase, en plus petit : alors je…' : 'À quel autre moment : quand…') + champ(so === 'reduire' ? 'so.alors' : 'so.quand', so === 'reduire' ? e.alors : e.quand) + '</label>';
    else corps = joursEtSeuil('so', e) + (so === 'deplacer' ? '<label class="etiquette">Un autre moment (facultatif) : quand…' + champ('so.quand', e.quand) + '</label>' : '');
    return cartes + '<div class="form-sortie">' + corps + '<p>' + bouton('Choisir cette sortie', 'sortie-choisir', { e: e.id }, 'plein') + '</p></div>';
  }
  function joursEtSeuil(p, def) {
    if (A.ui.f[p + '.jours'] === undefined) A.ui.f[p + '.jours'] = (def.jours && def.jours.length ? def.jours : ['lundi', 'mardi', 'jeudi', 'vendredi']).slice();
    var jours = A.ui.f[p + '.jours'], n = jours.length, bas = E.plancherSeuil(n), seuil = Math.max(bas, Math.min(n, +f(p + '.seuil', def.seuil || bas)));
    A.ui.f[p + '.seuil'] = seuil;
    return '<p class="jours-choix"><span class="etiquette">Les jours</span>' + D.JOURS.map(function (j) {
      var pris = jours.indexOf(j) !== -1;
      return '<button type="button" class="bt ch jour' + (pris ? ' pris' : '') + '" aria-pressed="' + pris + '" data-a="basculer" data-k="' + p + '.jours" data-v="' + j + '" aria-label="' + j + '">' + j.charAt(0).toUpperCase() + '</button>';
    }).join('') + '</p><p class="seuil-choix"><span class="etiquette">Le seuil</span>' + bouton('−', 'pas-de', { k: p + '.seuil', d: -1, min: bas, max: n }, 'petit rond', ' aria-label="Baisser le seuil"') + '<b>' + seuil + ' sur ' + n + '</b>' +
      bouton('+', 'pas-de', { k: p + '.seuil', d: 1, min: bas, max: n }, 'petit rond', ' aria-label="Monter le seuil"') + '<span class="note">de la moitié des occasions (' + bas + ') à toutes (' + n + ')</span></p>';
  }
  X['pas-de'] = function (d) { A.ui.f[d.k] = Math.max(+d.min, Math.min(+d.max, +f(d.k, d.min) + (+d.d))); A.rendre(); };
  function recapVerdicts(s) {
    var c = s.conseil;
    return '<ul class="verdicts-dits">' + auBilan(s).map(function (e) {
      var v = c.verdicts[e.id], so = c.sorties[e.id], l = e.mode === 'compte' && e.ligne ? E.ligne(s, e) : null;
      /* Ce que comptaient les encoches reste lisible à côté du verdict dit : un fait, en petit, pas un jugement. */
      var compte = l && l.occasions ? '<span class="compte-encoches">' + l.encoches + (l.encoches > 1 ? ' encoches' : ' encoche') + ' sur ' + l.occasions + ', seuil ' + l.seuil + '</span>' : '';
      return '<li>' + marque(e.membre, 34) + '<p class="main">' + esc(E.phrase(e)) + '</p><p class="leverdict">' + (v ? I.verdict(v) + D.VERDICTS[v] + (so ? ' — ' + D.SORTIES[so.sortie].nom.toLowerCase() : '') + (e.sortant === 'acquis' ? ' — déclaré acquis : ' + esc(e.titre) : '') + (c.reformulations[e.id] === 'due' ? ' — à reformuler tout à l\'heure' : '') : 'pas encore dit') + compte + '</p></li>';
    }).join('') + '</ul>';
  }
  SC.bilan = function (s) {
    var c = s.conseil, conf = E.confirmationsDues(s), tete = '';
    if (conf.length) tete = conf.map(function (e) {
      return '<div class="confirmation"><p>' + marque(e.membre, 34) + '<b>' + esc(e.titre) + '</b> — ça tient toujours ?</p>' + (libre() ? bouton('Oui', 'confirmer', { e: e.id, r: 'oui' }, 'petit') + bouton('Plus vraiment', 'confirmer', { e: e.id, r: 'plus vraiment' }, 'petit') : '') + '</div>';
    }).join('');
    else if (c.confirmations.length) tete = '<p class="note">« Ça tient toujours ? » — ' + c.confirmations.map(function (x) { return esc(E.trouver(s.engagements, x.engagement).titre) + ' : ' + esc(x.reponse); }).join(' ; ') + '.</p>';
    if (c.reprise) {
      return tete + '<p class="consigne">Pas de verdict aujourd\'hui : chacun dit ses nouvelles, en une minute.</p><ul class="nouvelles">' + c.presents.map(function (id) {
        var dit = c.nouvelles.indexOf(id) !== -1;
        return '<li>' + marque(id, 40) + '<b>' + esc(prenom(id)) + '</b>' + (dit ? '<span class="note">' + I.coche() + ' a dit ses nouvelles</span>' : (libre() ? bouton('Nouvelles dites', 'nouvelle', { m: id }, 'petit') : '')) + '</li>';
      }).join('') + '</ul>';
    }
    var e = libre() ? engagementCourant(s) : null, liste = auBilan(s);
    if (!liste.length) return tete + '<p class="consigne">Aucun engagement à relire ce soir.</p>';
    if (!e) return tete + '<p class="merci-dit">« Merci de l\'avoir dit. »</p>' + recapVerdicts(s);
    var v = c.verdicts[e.id], l = E.ligne(s, e), compte = e.mode === 'compte' && E.gardeEncoches(s, e.membre), fait = liste.filter(function (x) { return c.verdicts[x.id]; }).length;
    var tetePersonne = '<div class="bilan-personne">' + marque(e.membre, 56) + '<div><p class="note">' + 'Au tour de ' + esc(prenom(e.membre)) + ' — engagement ' + (fait + (v ? 0 : 1)) + ' sur ' + liste.length + '</p><p class="main grande">' + esc(E.phrase(e)) + '</p></div></div>' + (compte ? A.ligneEncoches(e, true) : '<p class="ressenti">' + (e.mode === 'compte' ? 'verdict de mémoire' : 'au ressenti') + '</p>');
    if (!v) {
      return tete + tetePersonne + '<div class="trois-verdicts">' + ['tenu', 'a_moitie', 'pas_tenu'].map(function (k) {
        return '<button type="button" class="bt verdict-bt" data-a="verdict" data-e="' + e.id + '" data-v="' + k + '">' + I.verdict(k) + '<span>' + D.VERDICTS[k] + '</span>' + (compte && l.repere === k ? '<i class="repere" title="repère des encoches"></i>' : '<i class="repere vide"></i>') + '</button>';
      }).join('') + '</div><p class="note">Le verdict, c\'est ' + esc(prenom(e.membre)) + ' qui le dit.' + (compte ? ' Le point indique seulement ce que comptent les encoches : ' + l.encoches + ' sur ' + l.occasions + ', seuil ' + l.seuil + '.' : '') + '</p>';
    }
    var apres = '<p class="merci-dit">« Merci de l\'avoir dit. »</p><p class="leverdict grand">' + I.verdict(v) + D.VERDICTS[v] + '</p>';
    if (c.reformulations[e.id] === 'due') apres += '<p class="consigne">Deux fois de suite : c\'est l\'engagement qui est mal taillé, pas toi. On le reformule tout à l\'heure.</p>';
    if (v === 'tenu' && e.tenus >= 4 && !e.sortant) apres += '<div class="acquis-propose"><p class="consigne">Quatrième « tenu ». Veux-tu le déclarer acquis ?</p><label class="etiquette">Le titre de sa page au Grand Livre' + champ('aq.titre', 'L\'acquis ' + E.de(prenom(e.membre))) + '</label>' + bouton('Le déclarer acquis', 'acquis', { e: e.id }, 'plein') + '</div>';
    if (e.sortant === 'acquis') apres += '<p class="consigne">Déclaré acquis : « ' + esc(e.titre) + ' ». Il quitte la Table et entre au Grand Livre.</p>';
    if ((v === 'a_moitie' || v === 'pas_tenu') && !c.sorties[e.id]) apres += '<p class="consigne">' + (v === 'pas_tenu' ? 'Une sortie, pour la semaine prochaine :' : 'Si tu veux, une sortie :') + '</p>' + formSortie(s, e);
    if (c.sorties[e.id]) apres += '<p class="consigne">Sortie choisie : ' + D.SORTIES[c.sorties[e.id].sortie].nom.toLowerCase() + '.</p>';
    apres += '<details class="a-ta-place"><summary>Quelqu\'un a-t-il dû faire à ta place ?</summary><p class="etiquette">Qui ?</p>' + A.choixMembres('rp.a', c.presents.filter(function (id) { return id !== e.membre; }), null) + '<div class="reparations">' + D.REPARATIONS.slice(0, 6).map(function (x) {
      return '<button type="button" class="bt reparation" data-a="reparer" data-r="' + x.id + '" data-par="' + e.membre + '"><b>' + esc(x.texte) + '</b></button>';
    }).join('') + '</div></details>';
    return tete + tetePersonne + '<div class="apres-verdict">' + apres + '<p>' + bouton(liste.some(function (x) { return !c.verdicts[x.id]; }) ? 'Au suivant' : 'Le tour est fait', 'bilan-suivant', {}, 'plein') + '</p></div>';
  };
  X.verdict = function (d) {
    var e = E.trouver(A.etat.engagements, d.e);
    if (A.envoyer({ type: 'verdict_prononcer', membre: e.membre, engagement: d.e, verdict: d.v }, { silencieux: true })) { A.ui.bilan = d.e; A.ui.sablier = null; A.ui.sortie = null; nettoyer('so.'); A.garder(); A.rendre(); }
  };
  X['bilan-suivant'] = function () {
    var e = engagementCourant(A.etat);
    if (e && E.sortieDue(A.etat, e)) { A.billet('Il manque une sortie pour l\'engagement ' + E.de(prenom(e.membre)) + '.'); return; }
    A.ui.bilan = null; A.ui.sortie = null; nettoyer('so.'); nettoyer('aq.'); A.rendre();
  };
  X['sortie-ouvrir'] = function (d) {
    var e = E.trouver(A.etat.engagements, d.e);
    if (d.s === 'garder') { A.envoyer({ type: 'sortie_choisir', engagement: d.e, sortie: 'garder' }); return; }
    nettoyer('so.'); A.ui.sortie = { e: d.e, s: d.s };
    if (e.mode === 'compte') { A.ui.f['so.jours'] = e.jours.slice(); A.ui.f['so.seuil'] = d.s === 'reduire' ? Math.max(E.plancherSeuil(e.jours.length), e.seuil - 1) : e.seuil; }
    A.rendre();
  };
  X['sortie-choisir'] = function (d) {
    var e = E.trouver(A.etat.engagements, d.e), so = A.ui.sortie.s, ev = { type: 'sortie_choisir', engagement: d.e, sortie: so };
    if (so === 'allie') ev.allie = { membre: f('so.allie'), forme: (f('so.forme', 'un geste, une fois') || '').trim() };
    else if (e.mode === 'compte') { ev.jours = f('so.jours', e.jours); ev.seuil = +f('so.seuil', e.seuil); if (so === 'deplacer' && f('so.quand') && f('so.quand') !== e.quand) ev.quand = f('so.quand').trim(); }
    else if (so === 'reduire') ev.alors = (f('so.alors', e.alors) || '').trim(); else ev.quand = (f('so.quand', e.quand) || '').trim();
    if (A.envoyer(ev, { billet: 'Sortie notée : elle vaudra dès la semaine prochaine.' })) { A.ui.sortie = null; nettoyer('so.'); }
  };
  X.acquis = function (d) { if (A.envoyer({ type: 'acquis_declarer', engagement: d.e, titre: (f('aq.titre', '') || '').trim() }, { billet: 'Acquis : il aura sa page au Grand Livre.' })) nettoyer('aq.'); };
  X.confirmer = function (d) { A.envoyer({ type: 'acquis_confirmer', engagement: d.e, reponse: d.r }); };
  X.nouvelle = function (d) { A.envoyer({ type: 'nouvelle_dire', membre: d.m }); };
  X.reparer = function (d) {
    if (!f('rp.a')) { A.billet('Qui a dû faire à ta place ?'); return; }
    if (A.envoyerTous([{ type: 'reparation_proposer', par: d.par, a: f('rp.a'), reparation: d.r }, { type: 'reparation_accepter' }], 'Réparation proposée et acceptée.')) nettoyer('rp.');
  };

  /* ------------------------------------------------------------------ */
  /* Temps 4 — Le Défi                                                    */
  /* ------------------------------------------------------------------ */
  SC.defi = function (s) {
    var c = s.conseil, d = s.defi, k = c.defiConstate;
    if (c.format === 'fondateur') return SC.fondDefi(s);
    if (A.ui.bougeotte) return '<div class="bougeotte"><h2>Minute de bougeotte</h2><p class="consigne">Tout le monde fait le tour de la table.</p>' + I.petitSablier('grand') + '<p class="note">une minute, hors du compte du conseil</p><p>' + bouton('C\'est fait', 'ui', { k: 'bougeotte', v: 'null' }, 'plein') + '</p></div>';
    if (!d) return '<p class="consigne">Pas de Défi cette semaine.</p>' + (libre() && !k ? '<p>' + bouton('Constaté', 'defi-constater', {}, 'petit') + '</p>' : '');
    return '<div class="defi-grand"><p class="texte">' + esc(d.titre || d.texte) + '</p><p class="compteur">' + d.compteur + ' <span>sur</span> ' + d.cible + '</p>' +
      '<p class="resultat">' + (d.tenu ? 'Défi tenu.' : 'Défi non tenu : ' + d.compteur + ' sur ' + d.cible + '.') + '</p>' + (d.tenu ? '<p class="note">Le temps doux durera vingt minutes.</p>' : '') +
      (k ? '<p class="note">' + I.coche() + ' constaté</p>' : (libre() ? '<p>' + bouton('Constaté', 'defi-constater', {}, 'plein') + '</p>' : '')) +
      (s.reglages.bougeotte && E.aUnTempsSujets(c.format) ? '<p>' + bouton('Minute de bougeotte', 'ui', { k: 'bougeotte' }, 'petit') + '</p>' : '') + '</div>';
  };
  X['defi-constater'] = function () { A.envoyer({ type: 'defi_constater' }); };

  /* ------------------------------------------------------------------ */
  /* Temps 5 — Les sujets                                                 */
  /* ------------------------------------------------------------------ */
  function recapTraites(s) {
    var c = s.conseil, ISSUES = { regle_essai: 'une règle à l\'essai', decision: 'une décision', accord: 'un accord', engagement: 'un engagement', reponse_due: 'une réponse due au prochain conseil', decision_provisoire: 'une décision provisoire des adultes', pesee_expliquer: 'une pesée : expliquer', pesee_ajuster: 'une pesée : ajuster', pesee_compenser: 'une pesée : compenser' };
    return c.traites.map(function (t) {
      return '<article class="traite"><h3>' + esc(t.titre) + ' <span class="note">— ' + (ISSUES[t.issue] || t.issue) + '</span></h3>' +
        (t.faits ? '<p><b>Les faits.</b> <span class="main">' + esc(t.faits) + '</span></p>' : '') +
        (t.besoins && t.besoins.length ? '<p><b>Les besoins.</b></p><ul class="besoins">' + t.besoins.map(function (b) { return '<li>' + marque(b.membre, 24) + '<span class="main">' + esc(b.texte) + '</span></li>'; }).join('') + '</ul>' : '') +
        (t.idees && t.idees.length ? '<p><b>Les idées.</b></p>' + listeIdees(t.idees) : '') + '</article>';
    }).join('') + (c.usages.length ? '<p class="note">Socle opposé : ' + c.usages.map(function (u) { return '« ' + esc(u.idee) + ' » — ' + esc(u.motif); }).join(' ; ') + '</p>' : '') +
      (c.decisions.length ? '<h3>Décisions notées</h3><ul class="decisions">' + c.decisions.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '');
  }
  function listeIdees(idees, gestes) {
    return '<ol class="idees">' + idees.map(function (x, i) {
      return '<li class="' + (x.retenue ? 'retenue' : x.ecartee ? 'ecartee' : '') + '">' + (x.de ? marque(x.de, 24) : '') + '<span class="main">' + esc(x.texte) + '</span>' +
        (x.retenue ? '<b class="note">Retenue</b>' : '') + (x.ecartee ? '<span class="note">écartée : touche au Socle — ' + esc(x.ecartee.motif) + '</span>' : '') +
        (x.pouces ? '<span class="pouces">' + Object.keys(x.pouces).map(function (id) { return '<span>' + marque(id, 20) + I.pouce(x.pouces[id]) + '</span>'; }).join('') + '</span>' : '') +
        (gestes && !x.ecartee && !x.pouces ? bouton('Pouces', 'choisir', { k: 'pz.idee', v: i + 1 }, 'petit') + bouton('Touche au Socle ?', 'choisir', { k: 'sk.idee', v: i + 1 }, 'petit') : '') + '</li>';
    }).join('') + '</ol>';
  }
  function scProbleme(s, b) {
    var c = s.conseil, pas = c.pas, P = D.CINQ_PAS, cadet = E.cadet(s), corps = '';
    var fil = '<ol class="cinq-pas">' + P.map(function (x, i) { return '<li class="' + (i + 1 < pas ? 'passee' : i + 1 === pas ? 'en-cours' : '') + '">' + x.nom + ' <span>' + x.minutes + ' min</span></li>'; }).join('') + '</ol>';
    var consigne = '<p class="consigne">' + esc(P[pas - 1].consigne.replace('[cadet]', cadet.prenom)) + '</p>';
    var papier = '<div class="papier-deplie">' + (b.auteurs || [b.auteur]).map(function (x) { return marque(x, 26); }).join('') + '<span class="main">' + esc(b.titre || b.texte) + '</span></div>';
    if (pas === 1) {
      var saisi = f('sj.faits', b.fusionDe ? '' : b.texte), alerte = /toujours|jamais/i.test(saisi || '');
      corps = papier + (b.fusionDe ? '<ul class="fusion">' + b.fusionDe.map(function (id) { var x = E.trouver(s.boite, id); return '<li>' + marque(x.auteur, 22) + '<span class="main">' + esc(x.texte) + '</span></li>'; }).join('') + '</ul>' : '') +
        (libre() ? '<label class="etiquette">Le Scribe reformule les faits' + A.zone('sj.faits', b.fusionDe ? 'Il se passe que ' : b.texte, 'rows="2" data-rr') + '</label>' + (alerte ? '<p class="note"><u>« toujours »</u> et <u>« jamais »</u> décrivent une personne, pas une situation : dis-le autrement.</p>' : '') +
          '<p>' + bouton('Les faits sont notés', 'faits', {}, 'plein') + '</p>' : (c.faits ? '<p class="main">' + esc(c.faits) + '</p>' : ''));
    } else if (pas === 2) {
      var ordre = E.ordreDeParole(s, 'besoins'), qui = f('sj.qui', ordre.filter(function (id) { return !c.besoins.some(function (x) { return x.membre === id; }); })[0] || ordre[0]);
      corps = (c.faits ? '<p class="rappel-faits"><b>Les faits :</b> <span class="main">' + esc(c.faits) + '</span></p>' : '') +
        '<ul class="besoins">' + c.besoins.map(function (x) { return '<li>' + marque(x.membre, 26) + '<span class="main">' + esc(x.texte) + '</span></li>'; }).join('') + '</ul>' +
        (libre() ? A.choixMembres('sj.qui', ordre, qui) + '<label class="etiquette">Ce qui compte pour ' + esc(prenom(qui)) + champ('sj.besoin', 'Ce qui compte pour moi, c\'est ') + '</label><p>' + bouton('Noter ce besoin', 'besoin', { m: qui }, 'petit') + bouton('Pas suivant : les idées', 'pas-suivant', {}, 'plein') + '</p>' : '');
    } else if (pas === 3) {
      var n = c.idees.length, duCadet = c.idees.some(function (x) { return x.de === cadet.id; });
      corps = listeIdees(c.idees) + '<p class="note">' + n + ' idée' + (n > 1 ? 's' : '') + ' — repère : 3 au moins, dont une ' + E.de(cadet.prenom) + (n >= 3 && duCadet ? '. C\'est bon.' : '.') + '</p>' +
        (libre() ? A.choixMembres('sj.de', c.presents, A.acteur) + '<label class="etiquette">Une idée' + champ('sj.idee', '') + '</label><p>' + bouton('Noter cette idée', 'idee', {}, 'petit') + bouton('Pas suivant : le choix', 'pas-suivant', {}, 'plein') + '</p>' : '');
    } else if (pas === 4) {
      var iv = +f('pz.idee', 0), isk = +f('sk.idee', 0), idee = c.idees[iv - 1], form = '';
      if (libre() && isk && c.idees[isk - 1] && !c.idees[isk - 1].ecartee) {
        form = '<div class="form-socle"><p class="etiquette">« ' + esc(c.idees[isk - 1].texte) + ' » touche à quelle règle du Socle ?</p>' + A.choix('sk.socle', s.charte.socle.map(function (k) { return [k.id, esc(k.domaine)]; }), s.charte.socle[0].id, 'serre') +
          '<p class="note">' + esc((E.trouver(s.charte.socle, f('sk.socle', s.charte.socle[0].id)) || {}).texte) + '</p><label class="etiquette">Le motif (le Socle doit sa raison)' + champ('sk.motif', '') + '</label><p>' + bouton('Écarter cette idée', 'socle-opposer', {}, 'plein') + bouton('Annuler', 'choisir', { k: 'sk.idee', v: 0 }, 'petit') + '</p></div>';
      } else if (libre() && idee && !idee.ecartee && !idee.pouces) {
        form = '<div class="grille-pouces"><p class="etiquette">Pouces pour : « ' + esc(idee.texte) + ' »</p>' + c.presents.map(function (id) {
          var v = f('pz.' + id, 'leve');
          return '<p class="pz">' + marque(id, 30) + '<b>' + esc(prenom(id)) + '</b>' + A.choix('pz.' + id, [['leve', I.pouce('leve') + 'D\'accord'], ['plat', I.pouce('plat') + 'Je peux vivre avec'], ['baisse', I.pouce('baisse') + 'Non, autre chose']], 'leve', 'serre') +
            (v === 'baisse' ? champ('pz.contre.' + id, '', 'placeholder="son autre proposition" aria-label="Autre proposition de ' + esc(prenom(id)) + '"') : '') + '</p>';
        }).join('') + '<p>' + bouton('Lever les pouces', 'pouces', { i: iv }, 'plein') + '</p></div>';
      }
      corps = listeIdees(c.idees, libre()) + form + (libre() ? '<p>' + bouton('Pas suivant : l\'essai', 'pas-suivant', {}, 'plein') + '</p>' : '');
    } else {
      var ret = c.idees.filter(function (x) { return x.retenue; })[0];
      corps = (ret ? '<p class="rappel-faits"><b>Idée retenue :</b> <span class="main">' + esc(ret.texte) + '</span></p>' : '<p class="note">Aucune idée retenue : pas de règle ce soir. Le sujet reviendra, ou une décision est notée.</p>') +
        (libre() ? (ret ? '<div class="fiche-essai"><label class="etiquette">La règle : qui fait quoi, dès quand' + A.zone('rg.texte', ret.texte, 'rows="2"') + '</label><label class="etiquette">Le rappel convenu' + champ('rg.rappel', '') + '</label><label class="etiquette">À quel signe on saura que ça marche' + champ('rg.signe', '') + '</label>' +
          '<p class="note">Revue dans deux conseils : la règle sera adoptée, modifiée ou abandonnée.</p><p>' + bouton('Mettre à l\'essai', 'regle-essayer', {}, 'plein') + '</p></div>' : '') +
          '<details' + (ret ? '' : ' open') + '><summary>Ou noter une simple décision</summary><label class="etiquette">La décision' + champ('dc.texte', '') + '</label><p>' + bouton('Noter la décision', 'decision-sujet', { id: b.id }, 'petit') + '</p></details>' : '');
    }
    return fil + consigne + corps;
  }
  function scPesee(s, b) {
    var enf = s.membres.filter(function (x) { return x.statut === 'enfant'; });
    if (enf.length < 2) return '';
    var p = E.pesee(s, enf[0].id, enf[1].id);
    return '<div class="pesee"><h3>La pesée</h3><div class="colonnes">' + p.colonnes.map(function (col) {
      return '<section>' + marque(col.membre, 36) + '<h4>' + esc(prenom(col.membre)) + ', ' + col.age + ' ans</h4><dl><dt>Pointure</dt><dd>' + col.pointure.parJour + ' min par jour, ' + col.pointure.parSemaine + ' par semaine</dd>' +
        '<dt>Pour nous, cette semaine</dt><dd>' + col.charge + ' min</dd><dt>Ses engagements</dt><dd>' + (col.engagements.length ? col.engagements.map(function (e) { return '<span class="main">' + esc(e.phrase) + '</span>'; }).join('<br>') : 'aucun') + '</dd>' +
        '<dt>Ses droits</dt><dd>' + (col.accords.length ? col.accords.map(function (a) { return esc(a.droit); }).join(' ; ') : 'aucun accord') + '</dd></dl></section>';
    }).join('') + '</div><h4>Les différences</h4><ul class="differences">' + (p.differences.length ? p.differences.map(function (d) {
      return '<li>' + esc(d.texte) + ' — ' + (d.raison ? '<span class="raison">' + esc(d.raison) + (d.echeance ? ' (' + esc(d.echeance) + ')' : '') + '</span>' : '<b>raison manquante</b>') + '</li>';
    }).join('') : '<li class="note">Aucune différence écrite.</li>') + '</ul>' +
      (libre() ? '<label class="etiquette">Ce qu\'on décide' + champ('pe.texte', '') + '</label><p>' + bouton('Expliquer', 'pesee', { i: 'expliquer', id: b.id }) + bouton('Ajuster', 'pesee', { i: 'ajuster', id: b.id }) + bouton('Compenser', 'pesee', { i: 'compenser', id: b.id }) + '</p>' : '') + '</div>';
  }
  function scDemande(s, b) {
    var c = s.conseil, corps = '<div class="papier-deplie">' + marque(b.auteur, 30) + '<span class="genre">' + (D.GENRES_DEMANDE[b.genre] || 'Une demande') + '</span><span class="main">' + esc(b.texte) + '</span></div><p class="note">' + esc(prenom(b.auteur)) + ' présente sa demande ; quatre minutes.</p>';
    if (!libre()) return corps;
    if (b.genre === 'pas_juste') return corps + scPesee(s, b);
    if (b.genre === 'question_socle') return corps + '<p class="consigne">Les adultes doivent une raison, au plus tard au prochain conseil.</p><p>' + bouton('Inscrire la question : réponse due', 'question-inscrire', { id: b.id }, 'plein') + '</p>';
    if (b.genre === 'accord') {
      var enfant = A.m(b.auteur).statut === 'enfant' ? b.auteur : s.membres.filter(function (x) { return x.statut === 'enfant'; })[0].id;
      return corps + '<div class="fiche-essai"><p class="note">Un accord : un droit contre une responsabilité, et un signe visible par tous. Accord pour ' + esc(prenom(enfant)) + '.</p><label class="etiquette">Le droit' + champ('ac.droit', '') + '</label><label class="etiquette">contre la responsabilité' + champ('ac.resp', '') + '</label><label class="etiquette">Le signe' + champ('ac.signe', '') + '</label>' +
        '<p>' + bouton('Conclure l\'accord', 'accord-conclure', { id: b.id, m: enfant }, 'plein') + bouton('Pas d\'accord ce soir : noter la décision', 'decision-sujet', { id: b.id, t: 'Pas d\'accord conclu ce soir ; ' + prenom(b.auteur) + ' peut le redéposer.' }, 'petit') + '</p></div>';
    }
    return corps + '<label class="etiquette">La décision, dictée par le Scribe' + champ('dc.texte', '') + '</label><p>' + bouton('Noter la décision', 'decision-sujet', { id: b.id }, 'plein') + '</p>' + (c.format !== 'court' ? '' : '');
  }
  SC.sujets = function (s) {
    var c = s.conseil, sc = sujetEnCours(s), attente = s.charte.questionsAuSocle.filter(function (q) { return !q.reponse; }), tete = '';
    if (attente.length) tete = attente.map(function (q) {
      return '<div class="question-socle"><p>' + marque(q.auteur, 26) + '<span class="main">' + esc(q.texte) + '</span></p>' + (libre() ? '<label class="etiquette">La raison des adultes' + champ('qs.' + q.id, '') + '</label><p>' + bouton('Donner la raison', 'question-repondre', { q: q.id }, 'petit') + '</p>' : '<p class="note">Réponse due par les adultes.</p>') + '</div>';
    }).join('');
    if (c.articleDu && libre()) tete += '<div class="fiche-essai"><p class="consigne">Expliquer : la différence s\'écrit à l\'article des âges, avec sa raison.</p><label class="etiquette">La différence' + champ('ag.texte', '') + '</label><label class="etiquette">Sa raison' + champ('ag.raison', '') + '</label><p>' + bouton('Écrire l\'article des âges', 'article', {}, 'plein') + '</p></div>';
    if (sc.revue) {
      var r = sc.revue;
      return tete + '<div class="revue"><p class="consigne">À l\'essai depuis deux conseils :</p><p class="regle-lue">' + esc(r.texte) + '</p>' + (r.rappel ? '<p class="note">Rappel : ' + esc(r.rappel) + '</p>' : '') +
        (libre() ? '<label class="etiquette">Si on la réécrit' + A.zone('rv.texte', r.texte, 'rows="2"') + '</label><p>' + bouton('Adoptée', 'revoir', { r: r.id, i: 'adoptee' }, 'plein') + bouton('Modifiée : nouvel essai', 'revoir', { r: r.id, i: 'modifiee' }) + bouton('Abandonnée', 'revoir', { r: r.id, i: 'abandonnee' }) + '</p>' : '<p class="note">Pouces ?</p>') + '</div>';
    }
    if (sc.sujet) return tete + (sc.sujet.type === 'probleme' ? scProbleme(s, sc.sujet) : scDemande(s, sc.sujet)) + (c.traites.length ? '<details class="deja"><summary>Déjà traité ce soir (' + c.traites.length + ')</summary>' + recapTraites(s) + '</details>' : '');
    return tete + (c.traites.length || c.decisions.length ? recapTraites(s) : '<p class="consigne">Pas de sujet ce soir. La Boîte est vide : c\'est une bonne nouvelle.</p>');
  };
  X.faits = function () { if (A.envoyerTous([{ type: 'fait_noter', texte: (f('sj.faits', (E.sujetCourant(A.etat) || {}).texte) || '').trim() }, { type: 'pas_avancer' }])) { nettoyer('sj.'); A.ui.sablier = null; } };
  X.besoin = function (d) { if (A.envoyer({ type: 'besoin_noter', membre: d.m, texte: (f('sj.besoin', '') || '').trim().replace(/^Ce qui compte pour moi, c'est$/, '') })) { nettoyer('sj.'); A.ui.sablier = null; A.rendre(); } };
  X.idee = function () { if (A.envoyer({ type: 'idee_noter', de: f('sj.de', A.acteur), texte: (f('sj.idee', '') || '').trim() })) { delete A.ui.f['sj.idee']; A.rendre(); } };
  X['pas-suivant'] = function () { if (A.envoyer({ type: 'pas_avancer' })) { nettoyer('sj.'); A.ui.sablier = null; } };
  X['socle-opposer'] = function () {
    var s = A.etat;
    if (A.envoyer({ type: 'socle_opposer', idee: +f('sk.idee'), socle: f('sk.socle', s.charte.socle[0].id), motif: (f('sk.motif', '') || '').trim(), par: A.acteur }, { billet: 'Idée écartée : le motif est noté aux usages du Socle.' })) nettoyer('sk.');
  };
  X.pouces = function (d) {
    var c = c0(), p = {}, contre = {};
    c.presents.forEach(function (id) { p[id] = f('pz.' + id, 'leve'); if (p[id] === 'baisse') contre[id] = (f('pz.contre.' + id, '') || '').trim(); });
    if (A.envoyer({ type: 'pouces_lever', idee: +d.i, pouces: p, contrePropositions: contre }, { silencieux: true })) { nettoyer('pz.'); A.garder(); A.rendre(); A.billet(c0().idees[+d.i - 1].retenue ? 'Retenue : aucun pouce baissé.' : 'Pas retenue : un pouce baissé porte une autre proposition.'); }
  };
  X['regle-essayer'] = function () {
    if (A.envoyer({ type: 'regle_essayer', texte: (f('rg.texte', '') || (c0().idees.filter(function (x) { return x.retenue; })[0] || {}).texte || '').trim(), rappel: (f('rg.rappel', '') || '').trim() || null, signe: (f('rg.signe', '') || '').trim() || null }, { billet: 'Règle à l\'essai pour deux conseils.' })) nettoyer('rg.');
  };
  X['decision-sujet'] = function (d) { if (A.envoyer({ type: 'decision_noter', sujet: d.id, texte: d.t || (f('dc.texte', '') || '').trim() }, { billet: 'Décision notée.' })) nettoyer('dc.'); };
  X.revoir = function (d) { if (A.envoyer({ type: 'regle_revoir', regle: d.r, issue: d.i, texte: (f('rv.texte', '') || '').trim() || undefined }, { billet: { adoptee: 'Règle adoptée.', modifiee: 'Règle modifiée : nouvel essai.', abandonnee: 'Règle abandonnée.' }[d.i] })) nettoyer('rv.'); };
  X['question-inscrire'] = function (d) { A.envoyer({ type: 'question_socle_inscrire', sujet: d.id }, { billet: 'Question inscrite : les adultes doivent une raison.' }); };
  X['question-repondre'] = function (d) { if (A.envoyer({ type: 'question_socle_repondre', question: d.q, par: A.acteur, reponse: (f('qs.' + d.q, '') || '').trim() })) nettoyer('qs.'); };
  X['accord-conclure'] = function (d) { if (A.envoyer({ type: 'accord_conclure', sujet: d.id, enfants: [d.m], droit: (f('ac.droit', '') || '').trim(), responsabilite: (f('ac.resp', '') || '').trim(), signe: (f('ac.signe', '') || '').trim() }, { billet: 'Accord conclu.' })) nettoyer('ac.'); };
  X.pesee = function (d) { if (A.envoyer({ type: 'pesee_conclure', sujet: d.id, issue: d.i, texte: (f('pe.texte', '') || '').trim() }, { billet: 'Pesée conclue.' })) nettoyer('pe.'); };
  X.article = function () { if (A.envoyer({ type: 'article_des_ages_ecrire', texte: (f('ag.texte', '') || '').trim(), raison: (f('ag.raison', '') || '').trim() }, { billet: 'Écrit à l\'article des âges.' })) nettoyer('ag.'); };

  /* Grand Conseil — La saison, quatre pages */
  function pilesInventaire(s, gestes) {
    var par = {}; s.membres.forEach(function (x) { par[x.id] = []; });
    D.INVENTAIRE.forEach(function (carte) { var a = s.inventaire.cartes[carte.id]; if (a && par[a]) par[a].push(carte); });
    var sel = A.ui.carte;
    return '<div class="piles">' + s.membres.map(function (x) {
      return '<section>' + (gestes && sel && s.inventaire.cartes[sel] !== x.id ? '<button type="button" class="bt petit poser" data-a="carte-poser" data-m="' + x.id + '">Poser ici</button>' : '') + '<h4>' + marque(x.id, 30) + esc(x.prenom) + ' <b>' + par[x.id].length + '</b></h4><div class="cartes-inv">' + par[x.id].map(function (carte) {
        return '<button type="button" class="carte-inv d' + D.DOMAINES_INVENTAIRE.indexOf(carte.domaine) + (sel === carte.id ? ' pris' : '') + '" title="' + esc(carte.domaine) + '"' + (gestes ? ' data-a="ui" data-k="carte" data-v="' + (sel === carte.id ? 'null' : carte.id) + '"' : ' disabled') + '>' + esc(carte.titre) + '</button>';
      }).join('') + '</div></section>';
    }).join('') + '</div><p class="note">' + s.inventaire.ecartees.length + ' cartes écartées : elles ne concernent pas cette famille.</p>';
  }
  function releves(s) {
    var r = s.inventaire.releves; if (!r.length) return '';
    function ligne(x) { return s.membres.map(function (o) { return '<span>' + marque(o.id, 22) + x.comptes[o.id] + '</span>'; }).join(''); }
    return '<p class="releve"><span class="note">J0 :</span>' + ligne(r[0]) + (r.length > 1 ? '<span class="note">dernier relevé :</span>' + ligne(r[r.length - 1]) : '') + '</p>';
  }
  SC.saison = function (s) {
    var c = s.conseil, pas = c.pas, P = D.PAGES_SAISON, corps;
    var fil = '<ol class="cinq-pas">' + P.map(function (x, i) { return '<li class="' + (i + 1 < pas ? 'passee' : i + 1 === pas ? 'en-cours' : '') + '">' + x.nom + ' <span>' + x.minutes + ' min</span></li>'; }).join('') + '</ol>';
    if (pas === 1) {
      var regles = E.reglesActives(s), ret = f('sa.retirees', []);
      corps = '<p class="consigne">Je lis chaque règle ; nous disons « on garde » ou « on retire ».</p><ul class="relecture">' + regles.map(function (r) {
        var out = ret.indexOf(r.id) !== -1;
        return '<li class="' + (out ? 'retiree' : '') + '"><span>' + (r.numero ? 'n° ' + r.numero : 'à l\'essai') + '</span><p>' + esc(r.texte) + '</p>' + (libre() && !c.saison.relue ? '<button type="button" class="bt petit ch' + (out ? ' pris' : '') + '" data-a="basculer" data-k="sa.retirees" data-v="' + r.id + '">' + (out ? 'on retire' : 'on garde') + '</button>' : '') + '</li>';
      }).join('') + '</ul>' + (c.saison.relue ? '<p class="note">' + I.coche() + ' La charte est relue.' + (c.saison.adoptees.length ? ' ' + A.pluriel(c.saison.adoptees.length, 'règle') + ' adoptée(s).' : '') + '</p>' : libre() ? '<p>' + bouton('La charte est relue', 'charte-relire', {}, 'plein') + '</p>' : '');
    } else if (pas === 2) {
      corps = '<p class="consigne">Qui y pense, aujourd\'hui ? Touche une carte, puis la place où la poser.</p>' + pilesInventaire(s, libre()) + releves(s) + (c.saison.releve ? '<p class="note">' + I.coche() + ' Relevé fait.</p>' : libre() ? '<p>' + bouton('Faire le relevé', 'inventaire-relever', {}, 'plein') + '</p>' : '');
    } else if (pas === 3) {
      corps = '<p class="consigne">Une fierté chacun, en une phrase.</p><ul class="fiertes">' + c.presents.map(function (id) {
        var t = s.saison.fiertes[id];
        return '<li>' + marque(id, 34) + (t ? '<span class="main">' + esc(t) + '</span>' : libre() ? champ('fi.' + id, '', 'aria-label="Fierté de ' + esc(prenom(id)) + '"') + bouton('Dire', 'fierte', { m: id }, 'petit') : '<span class="note">à dire</span>') + '</li>';
      }).join('') + '</ul>';
    } else {
      corps = '<p class="consigne">Un projet pour la saison qui vient.</p>' + (c.projetChoisi ? '<p class="main grande">' + esc(s.saison.projet) + '</p>' : libre() ? '<label class="etiquette">Le projet retenu' + champ('pj.texte', '') + '</label><p>' + bouton('Choisir ce projet', 'projet', {}, 'plein') + '</p>' : '');
    }
    return fil + corps + (libre() && pas < 4 ? '<p>' + bouton('Page suivante : ' + P[pas].nom.charAt(0).toLowerCase() + P[pas].nom.slice(1), 'pas-suivant', {}, 'petit') + '</p>' : '');
  };
  X['charte-relire'] = function () {
    var s = A.etat, ret = f('sa.retirees', []);
    if (A.envoyer({ type: 'charte_relire', retirees: ret, adoptees: E.reglesActives(s).filter(function (r) { return r.statut === 'essai' && ret.indexOf(r.id) === -1; }).map(function (r) { return r.id; }) }, { billet: 'La charte est relue.' })) nettoyer('sa.');
  };
  X['carte-poser'] = function (d) { if (A.envoyer({ type: 'inventaire_deplacer', carte: A.ui.carte, vers: d.m }, { silencieux: true })) { A.ui.carte = null; A.garder(); A.rendre(); } };
  X['inventaire-relever'] = function () { A.envoyer({ type: 'inventaire_relever' }, { billet: 'Relevé noté au Grand Livre.' }); };
  X.fierte = function (d) { if (A.envoyer({ type: 'fierte_dire', membre: d.m, texte: (f('fi.' + d.m, '') || '').trim() })) nettoyer('fi.' + d.m); };
  X.projet = function () { if (A.envoyer({ type: 'projet_choisir', texte: (f('pj.texte', '') || '').trim() })) nettoyer('pj.'); };

  /* ------------------------------------------------------------------ */
  /* Temps 6 — Les engagements                                            */
  /* ------------------------------------------------------------------ */
  function formEngagement(s, id, def, genre) {
    var x = A.m(id), mode = f('en.mode', def.mode || 'compte'), pt = E.pointure(x.age);
    return '<div class="form-eng"><label class="etiquette">Piocher dans les exemples<select class="champ" data-a-change="eng-modele"><option value="">— un exemple du catalogue —</option>' + D.ENGAGEMENTS_TYPES.filter(function (t) { return t.quand && t.alors; }).map(function (t) { return '<option value="' + t.id + '">' + esc('Quand ' + t.quand + ', alors ' + t.alors) + '</option>'; }).join('') + '</select></label>' +
      '<p class="gabarit"><span>Quand</span>' + champ('en.quand', def.quand || '', 'aria-label="Quand…"') + '<span>, alors je</span>' + champ('en.alors', (def.alors || '').replace(/^j['e] ?/, ''), 'aria-label="alors je…"') + '</p>' +
      '<p>' + A.choix('en.famille', [['moi', 'pour moi'], ['nous', 'pour nous']], def.famille || 'moi', 'serre') + A.choix('en.mode', [['compte', 'compté'], ['ressenti', 'au ressenti']], def.mode || 'compte', 'serre') + '</p>' +
      (mode === 'compte' ? joursEtSeuil('en', def) : '<p class="note">Au ressenti : pas d\'encoches, tu donneras ton verdict dimanche.</p>') +
      '<label class="etiquette">Fini, c\'est…' + champ('en.critere', def.critere || '') + '</label>' +
      (x.statut === 'enfant' ? '<p class="note">Repère de pointure pour ' + esc(x.prenom) + ' : ' + pt.parJour + ' min par jour, ' + pt.parSemaine + ' par semaine, pour ce qu\'on fait pour nous.</p>' : '') +
      '<p>' + bouton({ formuler: 'Formuler cet engagement', ajuster: 'Ajuster', changer: 'Changer pour celui-ci', reformuler: 'Reformuler ainsi' }[genre], 'eng-valider', {}, 'plein') + bouton('Annuler', 'eng-form', {}, 'petit') + '</p></div>';
  }
  function carteEngagements(s, id) {
    var c = s.conseil, fo = A.ui.engForm, max = E.maxEngagements(s);
    var engs = s.engagements.filter(function (e) { return e.membre === id && (e.statut === 'actif' || e.statut === 'sommeil') && !e.sortant; });
    var sortants = s.engagements.filter(function (e) { return e.membre === id && e.sortant; });
    var lignes = engs.map(function (e) {
      var op = c.operations[e.id], nouveau = !e.ligne && c.format !== 'fondateur', due = c.reformulations[e.id] === 'due', ouvert = fo && fo.e === e.id;
      return '<div class="eng-carte"><p class="main">' + esc(E.phrase(e)) + '</p><p class="note">' + (e.mode === 'compte' ? 'seuil ' + (c.ajustements[e.id] ? c.ajustements[e.id].seuil : (c.sorties[e.id] && c.sorties[e.id].seuil) || e.seuil) + ' sur ' + (c.ajustements[e.id] ? c.ajustements[e.id].jours.length : (c.sorties[e.id] && c.sorties[e.id].jours ? c.sorties[e.id].jours.length : e.jours.length)) : 'au ressenti') + ', ' + D.FAMILLES_ENGAGEMENT[e.famille] +
        (nouveau || c.format === 'fondateur' ? ' — nouveau' : op ? ' — ' + { garder: 'gardé', ajuster: 'ajusté', changer: 'changé', reformuler: 'reformulé' }[op] : '') + (due ? ' — à reformuler' : '') + '</p>' +
        (libre() && !nouveau && c.format !== 'fondateur' ? '<p class="gac">' + (due ? bouton('Reformuler', 'eng-form', { e: e.id, g: 'reformuler' }, 'petit plein') : bouton('Garder', 'eng-garder', { e: e.id }, 'petit' + (op === 'garder' ? ' pris' : '')) + bouton('Ajuster', 'eng-form', { e: e.id, g: 'ajuster' }, 'petit') + bouton('Changer', 'eng-form', { e: e.id, g: 'changer' }, 'petit')) + '</p>' : '') +
        (ouvert ? formEngagement(s, id, fo.g === 'changer' ? {} : e, fo.g) : '') + '</div>';
    }).join('');
    return '<article class="carte-personne">' + '<header>' + marque(id, 36) + '<h3>' + esc(prenom(id)) + '</h3></header>' + (lignes || '<p class="note">Pas d\'engagement.</p>') +
      sortants.map(function (e) { return '<p class="note">' + (e.sortant === 'acquis' ? 'Acquis : ' + esc(e.titre) : 'Quitte la Table : ') + (e.sortant === 'acquis' ? '' : '« ' + esc(E.phrase(e)) + ' »') + '</p>'; }).join('') +
      (libre() && engs.length < max ? (fo && fo.m === id && !fo.e ? formEngagement(s, id, {}, 'formuler') : '<p>' + bouton(engs.length ? 'Formuler un second engagement' : 'Formuler un engagement', 'eng-form', { m: id, g: 'formuler' }, 'petit') + '</p>') : '') + '</article>';
  }
  function blocDefiEtGuetteurs(s) {
    var c = s.conseil, ds = c.defiSuivant, modele = ds && ds.id ? E.trouver(D.DEFIS, ds.id) : null, g = c.guetteursSuivants;
    if (E.etapeIndex(s) >= 3) return '';
    return '<section class="bloc-defi"><h2>Le Défi de la semaine</h2>' + (c.defiPropositions.length > 1 ? '<ul class="propositions">' + c.defiPropositions.map(function (p) { var mo = p.id ? E.trouver(D.DEFIS, p.id) : null; return '<li>' + (p.par ? marque(p.par, 22) : '') + esc(p.titre || p.texte || (mo && mo.texte)) + '</li>'; }).join('') + '</ul>' : '') +
      (ds ? '<p class="defi-choisi">' + I.coche() + '<span class="main">' + esc(ds.titre || ds.texte || (modele && modele.texte)) + '</span></p>' : '<p class="note">Qui propose un Défi ? Sans proposition, pas de Défi cette semaine.</p>') +
      (libre() ? '<p class="proposer"><select class="champ" data-f="df.id"><option value="">— un Défi du catalogue —</option>' + D.DEFIS.map(function (d) { return '<option value="' + d.id + '"' + (f('df.id') === d.id ? ' selected' : '') + '>' + esc(d.texte) + '</option>'; }).join('') + '</select>' + bouton('Proposer', 'defi-proposer', {}, 'petit') +
        (c.defiPropositions.length > 1 ? bouton('Tirer au chapeau', 'defi-tirer', {}, 'petit plein') : '') + '</p>' : '') + '</section>' +
      '<section class="bloc-guetteurs"><h2>Les Guetteurs</h2>' + (g ? '<div class="cartes-guetteurs">' + Object.keys(g).map(function (id) { return '<span class="carte-g">' + I.dosDeCarte() + marque(id, 28) + '</span>'; }).join('') + '</div><p class="note">Chacun regarde sa carte, seul : elle est sous le rabat de sa page.</p>'
        : '<p class="note">Une carte retournée glissera vers chaque place.</p>' + (libre() ? '<p>' + bouton('Tirer les Guetteurs', 'guetteurs', {}, 'plein') + '</p>' : '')) + '</section>';
  }
  SC.engagements = function (s) {
    var c = s.conseil;
    return '<p class="deux-questions"><span>« C\'est quand, exactement ? »</span><span>« Tu es sûr de ton seuil ? »</span><small>les deux seules questions permises</small></p>' +
      (c.format === 'fondateur' ? comme(c.temps) : '') +
      '<div class="cartes-personnes">' + E.ordreDeParole(s, 'bilan').map(function (id) { return carteEngagements(s, id); }).join('') + '</div>' +
      (c.format === 'fondateur' ? '' : blocDefiEtGuetteurs(s)) + (dernier(c) ? blocSignatures(s) : '');
  };
  X['eng-form'] = function (d) { nettoyer('en.'); A.ui.engForm = d.g ? { e: d.e || null, m: d.m || null, g: d.g } : null; A.rendre(); };
  X['eng-garder'] = function (d) { A.envoyer({ type: 'engagement_garder', engagement: d.e }); };
  A.changements['eng-modele'] = function (v) {
    var t = E.trouver(D.ENGAGEMENTS_TYPES, v); if (!t) return;
    A.ui.f['en.quand'] = t.quand; A.ui.f['en.alors'] = t.alors.replace(/^j['e] ?/, ''); A.ui.f['en.nature'] = t.type; A.ui.f['en.catalogue'] = t.id;
    A.ui.f['en.mode'] = t.type === 'PS' ? 'ressenti' : 'compte'; A.ui.f['en.seuil'] = t.seuil;
    if (t.occasions === 7) A.ui.f['en.jours'] = D.JOURS.slice();
    A.rendre();
  };
  X['eng-valider'] = function () {
    var fo = A.ui.engForm, alors = (f('en.alors', '') || '').trim(), mode = f('en.mode', 'compte');
    var e = fo.e ? E.trouver(A.etat.engagements, fo.e) : null;
    var ev = { quand: (f('en.quand', e && fo.g !== 'changer' ? e.quand : '') || '').trim(), alors: alors ? (/^[aeiouyhéèê]/i.test(alors) ? 'j\'' : 'je ') + alors : (e && fo.g !== 'changer' ? e.alors : ''), famille: f('en.famille', e && fo.g !== 'changer' ? e.famille : 'moi'), mode: mode, critere: (f('en.critere', '') || '').trim() || null };
    if (e && fo.g !== 'changer' && !A.ui.f['en.mode']) ev.mode = e.mode;
    if (ev.mode === 'compte') { ev.jours = f('en.jours', e ? e.jours : ['lundi', 'mardi', 'jeudi', 'vendredi']); ev.seuil = +f('en.seuil', e ? e.seuil : E.plancherSeuil(ev.jours.length)); }
    if (f('en.nature')) ev.nature = f('en.nature');
    if (f('en.catalogue')) ev.catalogue = f('en.catalogue');
    if (fo.g === 'formuler') { ev.type = 'engagement_formuler'; ev.membre = fo.m; }
    else { ev.type = 'engagement_' + fo.g; ev.engagement = fo.e; }
    if (A.envoyer(ev, { billet: { formuler: 'Engagement formulé.', ajuster: 'Engagement ajusté.', changer: 'Engagement changé.', reformuler: 'Engagement reformulé : le compteur repart de zéro.' }[fo.g] })) { A.ui.engForm = null; nettoyer('en.'); A.rendre(); }
  };
  X['defi-proposer'] = function () { if (!f('df.id')) { A.billet('Choisis un Défi dans la liste.'); return; } if (A.envoyer({ type: 'defi_proposer', par: A.acteur, id: f('df.id') })) nettoyer('df.'); };
  X['defi-tirer'] = function () { A.envoyer({ type: 'defi_tirer' }, { billet: 'Le chapeau a choisi.' }); };
  X.guetteurs = function () { A.envoyer({ type: 'guetteurs_tirer' }, { billet: 'Les Guetteurs sont tirés : chacun regarde sa carte, seul.' }); };

  /* ------------------------------------------------------------------ */
  /* Temps 7 — Clôture                                                    */
  /* ------------------------------------------------------------------ */
  function blocSignatures(s) {
    var c = s.conseil;
    return '<section class="signer"><h2>Chacun signe du doigt</h2><div class="signatures-zone">' + c.presents.map(function (id) {
      var signe = c.signatures.indexOf(id) !== -1;
      return '<button type="button" class="signature' + (signe ? ' signee' : '') + '" data-a="signer" data-m="' + id + '"' + (signe ? ' disabled' : '') + '>' + marque(id, 44) + (signe ? '<span class="paraphe">' + esc(prenom(id)) + '</span>' : '<span class="note">' + esc(prenom(id)) + '</span>') + '</button>';
    }).join('') + '</div></section>';
  }
  SC.cloture = function (s) {
    var c = s.conseil, vingt = s.defi && s.defi.tenu, td = c.tempsDoux;
    if (c.format === 'fondateur') return SC.fondCloture(s);
    return (c.plafondAtteint ? '<p class="consigne">Le Gardien du temps lève la séance : le plafond est atteint.</p>' : '') +
      '<section class="page-a-venir"><h2>' + I.registre() + 'La page du Grand Livre</h2>' + (c.gardeMerci ? '<p class="merci-page"><span class="note">Le merci gardé :</span> <span class="main">' + esc(c.gardeMerci.texte) + '</span></p>' : '') +
      (c.decisions.length ? '<ul class="decisions">' + c.decisions.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '<p class="note">Aucune décision ce soir.</p>') +
      (libre() ? '<p class="dicter">' + champ('cl.decision', '', 'placeholder="une décision de plus, dictée par le Scribe" aria-label="Décision à dicter"') + bouton('Dicter', 'dicter', {}, 'petit') + '<span class="simule">dictée simulée dans ce démonstrateur</span></p>' : '') + '</section>' +
      blocSignatures(s) +
      '<section class="temps-doux"><h2>' + esc(prenom(c.roles.hote)) + ', quel temps doux ? <span class="note">' + (vingt ? 'vingt' : 'dix') + ' minutes</span></h2><div class="jeux">' + s.tempsDoux.map(function (j) {
        return '<button type="button" class="bt ch' + (td && td.jeu === j ? ' pris' : '') + '" data-a="temps-doux" data-j="' + esc(j) + '">' + esc(j) + '</button>';
      }).join('') + '</div></section>';
  };
  X.signer = function (d) { A.envoyer({ type: 'signer', membre: d.m }); };
  X.dicter = function () { if (A.envoyer({ type: 'decision_noter', texte: (f('cl.decision', '') || '').trim() })) nettoyer('cl.'); };
  X['temps-doux'] = function (d) { A.envoyer({ type: 'temps_doux_choisir', jeu: d.j }); };

  /* ------------------------------------------------------------------ */
  /* Le conseil fondateur : neuf pages                                    */
  /* ------------------------------------------------------------------ */
  function morceauxFondateur() {
    var evs = [], morceaux = [[]], i;
    for (i = 2; i <= 5; i++) evs = evs.concat(D.RECIT[i].evenements);
    var debut = evs.map(function (e) { return e.type; }).indexOf('conseil_ouvrir');
    evs.slice(debut + 1).forEach(function (e) {
      if (e.type === 'conseil_avancer') morceaux.push([]);
      else if (e.type !== 'tic' && e.type !== 'conseil_clore' && morceaux.length <= 9) morceaux[morceaux.length - 1].push(e);
    });
    return morceaux;
  }
  X['fondateur-comme'] = function (d) {
    var evs = (morceauxFondateur()[+d.n] || []).filter(function (e) { return ['question_lire', 'defi_avancer', 'encoche_marquer', 'jour_passer'].indexOf(e.type) === -1; });
    if (!evs.length) { A.billet('Rien à faire à cette page.'); return; }
    A.envoyerTous(evs, 'Fait, comme les Benali-Rousseau.');
  };
  SC.nom = function (s) {
    return '<div class="fond-page"><p class="grand-nom main">' + esc(s.famille.nomDuConseil || '…') + '</p>' + (libre() ? '<label class="etiquette">Le nom de l\'assemblée' + champ('fd.nom', s.famille.nomDuConseil || '') + '</label><p>' + bouton('Garder ce nom', 'fonder', { k: 'nom' }, 'plein') + '</p>' + comme(0) : '') + '</div>';
  };
  SC.objet = function (s) {
    var fa = s.famille;
    return '<div class="fond-page"><dl class="fondation"><dt>' + I.ammonite() + 'L\'objet de parole</dt><dd class="main">' + esc(fa.objetDeParole || '…') + '</dd><dt>Le mot-signal de la Pause</dt><dd class="main">' + esc(fa.motSignal ? fa.motSignal + ' !' : '…') + '</dd>' +
      '<dt>Les coins</dt><dd>' + s.membres.map(function (x) { return marque(x.id, 26) + ' ' + esc(x.coin || '…'); }).join(' &nbsp; ') + '</dd></dl>' +
      (libre() ? '<label class="etiquette">L\'objet de parole' + champ('fd.objet', fa.objetDeParole || '') + '</label><label class="etiquette">Le mot-signal' + champ('fd.signal', fa.motSignal || '') + '</label><p>' + bouton('Noter', 'fonder', { k: 'objet' }, 'plein') + '</p>' + comme(1) : '') + '</div>';
  };
  SC.socle = function (s) {
    return '<div class="fond-page"><ol class="regles-socle">' + s.charte.socle.map(function (k) { return '<li><p>' + esc(k.texte) + '</p><p class="raison">' + esc(k.raison) + '</p></li>'; }).join('') + '</ol><p class="note">' + I.sceau() + ' Signé par ' + s.membres.filter(function (x) { return x.statut === 'adulte'; }).map(function (x) { return esc(x.prenom); }).join(' et ') + '. Tout le reste se décide ensemble.</p></div>';
  };
  SC.inventaire = function (s) {
    var vide = !Object.keys(s.inventaire.cartes).length;
    return '<div class="fond-page">' + (vide ? '<p class="consigne">Les quarante-huit cartes sont encore en tas.</p>' : (libre() ? pilesInventaire(s, true) + releves(s) : releves(s) + pilesInventaire(s, false))) + comme(3) + '</div>';
  };
  SC.roue = function (s) {
    var o = s.roue.ordre;
    return '<div class="fond-page">' + (o.length ? '<ol class="roue-ordre">' + o.map(function (id) { return '<li>' + marque(id, 48) + '<b>' + esc(prenom(id)) + '</b></li>'; }).join('') + '</ol><h3>Les rôles de la première semaine</h3>' + rolesListe(E.rolesDeLaSemaine(s, s.date)) : '<p class="consigne">La Roue n\'est pas encore tirée.</p>') +
      (libre() ? '<p>' + bouton('Tirer la Roue au sort', 'roue-tirer', {}, 'petit') + '</p>' + comme(4) : '') + '</div>';
  };
  SC.tempsdoux = function (s) {
    return '<div class="fond-page">' + (s.tempsDoux.length ? '<ol class="dix-jeux">' + s.tempsDoux.map(function (j) { return '<li class="main">' + esc(j) + '</li>'; }).join('') + '</ol>' : '<p class="consigne">La liste est encore vide.</p>') + comme(5) + '</div>';
  };
  SC.fondDefi = function (s) {
    var c = s.conseil, ds = c.defiSuivant, mo = ds && ds.id ? E.trouver(D.DEFIS, ds.id) : null;
    return '<div class="fond-page">' + (ds ? '<p class="defi-choisi">' + I.coche() + '<span class="main">' + esc(ds.titre || ds.texte || (mo && mo.texte)) + '</span></p>' : '<p class="consigne">Quel premier Défi ?</p>') +
      (c.guetteursSuivants ? '<div class="cartes-guetteurs">' + Object.keys(c.guetteursSuivants).map(function (id) { return '<span class="carte-g">' + I.dosDeCarte() + marque(id, 28) + '</span>'; }).join('') + '</div><p class="note">Chacun regarde sa carte, seul.</p>' : '') + comme(7) + '</div>';
  };
  SC.fondCloture = function (s) { return '<div class="fond-page">' + blocSignatures(s) + '<p class="note">La première page du Grand Livre s\'écrit à la levée du conseil.</p>' + comme(8) + '</div>'; };
  X.fonder = function (d) {
    var ev = { type: 'fondation_regler' };
    if (d.k === 'nom') ev.nomDuConseil = (f('fd.nom', '') || '').trim(); else { ev.objetDeParole = (f('fd.objet', '') || '').trim(); ev.motSignal = (f('fd.signal', '') || '').trim(); }
    A.envoyer(ev, { billet: 'Noté.' });
  };
  X['roue-tirer'] = function () { A.envoyer({ type: 'roue_tirer' }, { billet: 'La Roue est tirée.' }); };

  /* ------------------------------------------------------------------ */
  /* Tablette retournée et cahier                                         */
  /* ------------------------------------------------------------------ */
  function retournee(s) {
    var c = s.conseil, corps;
    if (c.temps === 0) {
      corps = '<div class="retournee-page">' + I.bougie(true) + '<h1>La tablette est retournée. Bon conseil.</h1><p class="quand">' + D.FORMATS[c.format].nom + ' n° ' + c.numero + ' — ' + esc(A.jourLong(s.date)) + '</p>' + rolesListe(c.roles) +
        (c.fantaisie ? '<p class="note">Carte Fantaisie : ' + esc(E.trouver(D.FANTAISIES, c.fantaisie).titre) + '.</p>' : '') + '<p>' + bouton('Le conseil est fini : dictée du Scribe', 'avancer', {}, 'president') + '</p><p><a class="lien" href="#table" data-a="ecran" data-e="table">Revenir à la Table</a></p></div>';
    } else {
      var liste = auBilan(s);
      corps = '<div class="dictee-page"><h1>Dictée du Scribe — 2 minutes</h1><p class="quand">' + esc(prenom(c.roles.scribe)) + ' dicte ; l\'écran n\'a rien vu du conseil.</p>' +
        (c.dicte ? recapVerdicts(s) + liste.filter(function (e) { return E.sortieDue(s, e) || (c.verdicts[e.id] === 'a_moitie' && !c.sorties[e.id] && libre()); }).map(function (e) { return '<div class="apres-verdict"><p class="consigne">' + esc(prenom(e.membre)) + ' : une sortie ?</p>' + formSortie(s, e) + '</div>'; }).join('') +
          (c.decisions.length ? '<ul class="decisions">' + c.decisions.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + (c.gardeMerci ? '<p><span class="note">Le merci gardé :</span> <span class="main">' + esc(c.gardeMerci.texte) + '</span></p>' : '') +
          '<p>' + bouton('Le conseil est levé.', 'clore', {}, 'president') + '</p>'
          : (libre() ? (c.reprise ? '<p class="note">Conseil de reprise : les nouvelles, pas de verdict.</p>' : '<ul class="dictee-verdicts">' + liste.map(function (e) {
            return '<li>' + marque(e.membre, 30) + '<span class="main">' + esc(E.phrase(e)) + '</span>' + A.choix('di.' + e.id, [['tenu', I.verdict('tenu') + 'Tenu'], ['a_moitie', I.verdict('a_moitie') + 'À moitié'], ['pas_tenu', I.verdict('pas_tenu') + 'Pas tenu']], null, 'serre') + '</li>';
          }).join('') + '</ul>') + '<label class="etiquette">Les décisions, une par ligne' + A.zone('di.decisions', '', 'rows="2"') + '</label><label class="etiquette">Le merci gardé (facultatif)' + champ('di.merci', '') + '</label>' +
            '<p class="simule">dictée simulée dans ce démonstrateur</p><p>' + bouton('Enregistrer la dictée', 'dictee', {}, 'plein') + '</p>' : '<p class="note">La dictée n\'est pas encore faite.</p>')) + '</div>';
    }
    return '<div class="antichambre defile"><div class="porte large">' + corps + '</div></div>';
  }
  X.dictee = function () {
    var s = A.etat, c = s.conseil, v = {}, manque = null;
    if (!c.reprise) auBilan(s).forEach(function (e) { var x = f('di.' + e.id); if (x) v[e.id] = x; else manque = manque || e; });
    if (manque) { A.billet('Il manque le verdict ' + E.de(prenom(manque.membre)) + '.'); return; }
    var merci = (f('di.merci', '') || '').trim();
    var ev = { type: 'dictee_enregistrer', verdicts: v, decisions: (f('di.decisions', '') || '').split('\n').map(function (t) { return t.trim(); }).filter(Boolean), nouvelles: c.reprise,
      merci: merci ? { de: c.roles.scribe, pour: c.presents.filter(function (id) { return id !== c.roles.scribe; })[0], texte: merci } : null };
    if (A.envoyer(ev, { billet: 'Dictée enregistrée.' })) nettoyer('di.');
  };
  function cahier(s) {
    var c = s.conseil;
    return '<div class="antichambre defile"><div class="porte large"><div class="retournee-page">' + I.cahier() + '<h1>Le conseil s\'écrit dans le cahier</h1><p class="quand">Conseil n° ' + c.numero + ' — ' + esc(A.jourLong(s.date)) + '</p>' +
      '<p>' + bouton(I.appareil() + 'Photographier la page du cahier (simulé)', 'clore', {}, 'president') + '</p><p class="simule">La photo est simulée dans ce démonstrateur : la page entre telle quelle au Grand Livre.</p><p><a class="lien" href="#table" data-a="ecran" data-e="table">Revenir à la Table</a></p></div></div></div>';
  }

  /* ------------------------------------------------------------------ */
  /* L'écran                                                              */
  /* ------------------------------------------------------------------ */
  A.ecrans.conseil = function (s) {
    var c = s.conseil;
    if (!c) return antichambre(s);
    if (c.mode === 'retournee') return retournee(s);
    if (c.mode === 'cahier') return cahier(s);
    var t = c.tempsListe[c.temps], scene = (SC[t] || function () { return ''; })(s);
    var bandeau = c.partis.length ? '<p class="bandeau-minimal">' + (c.format === 'minimal' ? 'Conseil minimal : ' : '') + c.partis.map(prenom).join(', ') + ' a quitté la table. Aucun sujet le concernant ne sera traité.</p>' : '';
    return '<div class="conseil-guide format-' + c.format + '">' + chapelet(s) + bandeau + '<div class="trois-zones">' + pupitre(s) +
      '<section class="scene temps-' + t + '" aria-live="polite">' + scene + '</section><aside class="colonne-sablier" id="zone-sablier">' + zoneSablier(s) + '</aside></div>' + pied(s) + '</div>';
  };
  /* La case « accélérés » est l'inverse du réglage « temps réel ». */
  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el && el.hasAttribute && el.hasAttribute('data-inverse')) { A.ui.reel = !el.checked; A.rendre(); }
  });
})();
