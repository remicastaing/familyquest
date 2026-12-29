/*
 * Le Comptoir — cœur de l'interface.
 * L'état affiché vient toujours du moteur : chaque geste émet un événement
 * (emettre), le moteur l'accepte ou le refuse, puis tout l'écran est redessiné.
 * Les écrans, le Marché et les dialogues s'inscrivent dans CU.ecrans,
 * CU.dialogues et CU.actions (fichiers ecrans.js, marche.js, dialogues.js).
 */
(function (racine) {
  'use strict';
  var C = racine.Comptoir, D = racine.ComptoirDonnees, I = racine.ComptoirIcones, dt = C.dates, CAT = D.catalogues;
  var CLE = 'fq.demo.option5.comptoir.v1';
  var ECRANS = [
    { id: 'ardoise', nom: 'Ardoise', picto: 'ardoise' }, { id: 'comptoir', nom: 'Comptoir', picto: 'comptoir' },
    { id: 'carnet', nom: 'Carnet', picto: 'carnet' }, { id: 'marche', nom: 'Marché', picto: 'marche' },
    { id: 'regles', nom: 'Règles', picto: 'regles' }, { id: 'journal', nom: 'Journal', picto: 'journal' },
    { id: 'escalier', nom: 'Escalier', picto: 'escalier' }];
  var NOMBRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept'];

  var A = {
    mode: 'recit', pas: 1, famille: 'petit-diallo', etat: null,
    ecran: 'ardoise', qui: null,
    onglet: { comptoir: 'soir', regles: 'bareme', journal: 'registre' },
    dialogue: null, avis: null,
    legendeOuverte: true, regiePliee: false, menuAller: false, confirmeReinit: false,
    libreDepuis: null,
    ui: {}
  };
  var RECIT = [];
  var CU = { A: A, C: C, D: D, I: I, CAT: CAT, dt: dt, ecrans: {}, dialogues: {}, actions: {}, ECRANS: ECRANS };

  /* ---------------------------------------------------------------- */
  /* Petits outils de texte                                           */
  /* ---------------------------------------------------------------- */
  function h(s) {
    /* les guillemets et la ponctuation haute ne se détachent pas de leur mot en fin de ligne */
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
      .replace(/« /g, '«\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1');
  }
  function M(id) { return C.membre(A.etat, id); }
  function prenom(id) { var m = M(id); return m ? m.prenom : ''; }
  function de(id) { var m = M(id); return m ? m.de : ''; }
  function pluriel(n, mot, motPluriel) { return n + '\u00a0' + (Math.abs(n) >= 2 ? (motPluriel || mot + 's') : mot); }
  function accorde(texte, id) {           /* « Habillé(e) » selon la personne */
    var m = M(id);
    return String(texte).replace(/\(e\)/g, m && m.genre === 'f' ? 'e' : '');
  }
  function majuscule(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function liste(noms) {
    if (noms.length <= 1) { return noms.join(''); }
    return noms.slice(0, -1).join(', ') + ' et ' + noms[noms.length - 1];
  }
  function attrs(o) {
    var s = '';
    Object.keys(o || {}).forEach(function (k) { if (o[k] != null && o[k] !== false) { s += ' ' + k + '="' + h(o[k]) + '"'; } });
    return s;
  }
  /* un bouton : action, libellé (HTML déjà sûr), données, classes */
  function btn(action, libelle, donnees, classes, extra) {
    var d = {};
    Object.keys(donnees || {}).forEach(function (k) { d['data-' + k] = donnees[k]; });
    return '<button type="button" class="btn' + (classes ? ' ' + classes : '') + '" data-a="' + action + '"' + attrs(d) + attrs(extra) + '>' + libelle + '</button>';
  }
  function simule(texte) { return '<span class="simule">' + h(texte || 'simulé dans ce démonstrateur') + '</span>'; }
  function tampon(texte, classe) { return '<span class="tampon' + (classe ? ' tampon--' + classe : '') + '">' + h(String(texte).toUpperCase()) + '</span>'; }
  function zero() { return '<span class="zero" aria-label="zéro"></span>'; }
  function chiffre(n) { return n === 0 ? zero() : '<span class="chiffre">' + h(n) + '</span>'; }
  function pct(t) { return '<span class="pct"><span class="chiffre">' + h(C.pourcent(t).replace(/\s*%/, '')) + '</span>\u00a0%</span>'; }
  function vide(texte) { return '<p class="vide">' + h(texte) + '</p>'; }
  function cachetDe(id, o) { return I.cachet(M(id), o); }
  /* un bouton-cachet : la signature, le vote, le choix d'une personne */
  function cachetBtn(id, action, donnees, o) {
    o = o || {};
    var d = { 'data-id': id };
    Object.keys(donnees || {}).forEach(function (k) { d['data-' + k] = donnees[k]; });
    return '<button type="button" class="cachet-btn' + (o.classe ? ' ' + o.classe : '') + '" data-a="' + action + '"' + attrs(d) +
      attrs({ 'aria-pressed': o.presse == null ? null : String(!!o.presse), 'aria-label': o.label || null }) + '>' +
      cachetDe(id, { taille: o.taille || 44, choisi: !!o.presse }) + '<span class="cachet-btn__nom">' + h(o.texte || prenom(id)) + '</span></button>';
  }
  function onglets(groupe, liste, courant) {
    return '<div class="onglets" role="tablist">' + liste.map(function (o) {
      return '<button type="button" role="tab" class="onglet" data-a="onglet" data-groupe="' + groupe + '" data-id="' + o.id + '" aria-selected="' + (o.id === courant) + '">' + h(o.nom) + '</button>';
    }).join('') + '</div>';
  }
  function nomConfig(e) {
    var n = C.membresDeLaSemaine(e, e.semaine.lundi).length;
    return 'semaine à ' + (NOMBRES[n] || n);
  }
  function nomCaisse(e, config) { return e.calendrier.configurations[config || e.semaine.config].nom; }
  function nomEtal(id, qui) {
    var l = CAT.etals[id], m = qui && qui !== 'tous' ? M(qui) : null, s = l.nom;
    if (l.selonAge && m) {
      for (var i = 0; i < l.selonAge.length; i++) { if (m.age <= l.selonAge[i].max) { s += ' — ' + l.selonAge[i].texte; break; } }
    }
    return s;
  }
  function nomBon(b) {
    var l = CAT.etals[b.ligne], m = b.qui !== 'tous' ? M(b.qui) : null;
    if (l.selonAge && m) {
      for (var i = 0; i < l.selonAge.length; i++) { if (m.age <= l.selonAge[i].max) { return 'coucher retardé de ' + l.selonAge[i].texte; } }
    }
    return l.bon || l.court || l.nom;
  }
  function estAdulte(id) { return !!id && C.estAdulte(A.etat, id); }

  /* ---------------------------------------------------------------- */
  /* Le Récit                                                         */
  /* ---------------------------------------------------------------- */
  function preparerRecit() {
    var e = C.etatInitial(D);
    D.recit.pas.forEach(function (p) {
      if (p.depart) { e = C.etatDeSaut(D, p.depart); }
      e = C.rejouer(e, p.evenements);
      var montre = e;
      if (p.apres) { e = C.rejouer(e, p.apres); }
      RECIT[p.n] = { montre: montre, fin: e };
    });
  }
  function pasCourant() { return D.recit.pas[A.pas - 1]; }
  function allerAuPas(n) {
    n = Math.max(1, Math.min(D.recit.pas.length, n));
    var p = D.recit.pas[n - 1], v = p.vue || {};
    A.mode = 'recit'; A.pas = n; A.famille = 'petit-diallo';
    A.etat = RECIT[n].montre;
    A.ecran = v.ecran || 'ardoise';
    A.qui = v.qui || null;
    A.ui = {};
    if (v.onglet) { A.onglet[A.ecran] = v.onglet; }
    if (v.releve) { A.ui.releve = v.releve; }
    A.dialogue = v.dialogue ? JSON.parse(JSON.stringify(v.dialogue)) : null;
    A.avis = null; A.legendeOuverte = true; A.menuAller = false; A.confirmeReinit = false; A.libreDepuis = null;
    poserAncre();
    sauver();
    rendre(true);
  }
  function passerEnLibre() {
    if (A.mode === 'libre') { return; }
    A.mode = 'libre'; A.libreDepuis = A.pas; A.legendeOuverte = true;
  }
  function chezLesMorel() {
    A.mode = 'libre'; A.famille = 'morel'; A.libreDepuis = null;
    A.etat = C.etatPrecharge(D, 'morel');
    A.ecran = 'ardoise'; A.qui = null; A.ui = {}; A.dialogue = null; A.avis = null; A.legendeOuverte = true; A.menuAller = false;
    poserAncre(); sauver(); rendre(true);
  }

  /* ---------------------------------------------------------------- */
  /* Émettre un événement, refuser en clair                           */
  /* ---------------------------------------------------------------- */
  var minuterieAvis = null;
  function dire(texte, genre) {
    A.avis = { texte: texte, genre: genre || 'refus' };
    if (minuterieAvis) { clearTimeout(minuterieAvis); }
    minuterieAvis = setTimeout(function () { if (A.avis) { A.avis = null; rendreAvis(); } }, 9000);
  }
  function exiger() {                      /* sans cachet choisi, rien ne se touche */
    if (!A.qui) { dire('Touche ton cachet d\u2019abord.'); rendre(); return null; }
    return A.qui;
  }
  function emettre(ev, o) {
    o = o || {};
    var p = C.peut(A.etat, ev);
    if (!p.ok) {
      dire(C.texteRefus(A.etat, p));
      if (!o.silencieux) { rendre(); }
      return false;
    }
    passerEnLibre();
    try {
      A.etat = C.appliquer(A.etat, ev);
    } catch (err) {
      dire(err && err.refus ? C.texteRefus(A.etat, err.refus) : 'Ce geste n\u2019existe pas au comptoir.');
      rendre();
      return false;
    }
    A.avis = null;
    if (o.ensuite) { o.ensuite(); }
    sauver();
    if (!o.silencieux) { rendre(); }
    return true;
  }

  /* ---------------------------------------------------------------- */
  /* Mémoire facultative                                              */
  /* ---------------------------------------------------------------- */
  function sauver() {
    try {
      var s = { v: 1, mode: A.mode, pas: A.pas, famille: A.famille, ecran: A.ecran, qui: A.qui, onglet: A.onglet, libreDepuis: A.libreDepuis,
        etat: A.mode === 'libre' ? A.etat : null };
      racine.localStorage.setItem(CLE, JSON.stringify(s));
    } catch (err) { /* sans mémoire, tout marche quand même */ }
  }
  function relire() {
    try {
      var brut = racine.localStorage.getItem(CLE);
      if (!brut) { return null; }
      var s = JSON.parse(brut);
      if (!s || s.v !== 1) { return null; }
      return s;
    } catch (err) { return null; }
  }
  function oublier() {
    try { racine.localStorage.removeItem(CLE); } catch (err) { /* rien */ }
  }

  /* ---------------------------------------------------------------- */
  /* Ancres                                                           */
  /* ---------------------------------------------------------------- */
  function poserAncre() {
    var cible = '#' + A.ecran;
    if (racine.location.hash === cible) { return; }
    try { racine.history.replaceState(null, '', cible); }
    catch (err) { try { racine.location.hash = cible; } catch (e2) { /* rien */ } }
  }
  function lireAncre() {
    var id = (racine.location.hash || '').replace('#', '');
    for (var i = 0; i < ECRANS.length; i++) { if (ECRANS[i].id === id) { return id; } }
    return null;
  }

  /* ---------------------------------------------------------------- */
  /* Le cadre : bandeau, rail, pied                                   */
  /* ---------------------------------------------------------------- */
  function rendreBandeau() {
    var e = A.etat, ids = e.membres.map(function (m) { return m.id; });
    var s = '<div class="bandeau__titre"><span class="bandeau__nom">Le Comptoir</span></div>';
    /* l'année se détache : au téléphone, elle ne se lit que dans la régie */
    var jour = dt.dateLongue(e.horloge.date), coupe = jour.lastIndexOf(' ');
    s += '<p class="bandeau__date"><span class="bandeau__jour">' + h(jour.slice(0, coupe)) + '<span class="bandeau__an">' + h(jour.slice(coupe)) + '</span></span> <span class="bandeau__config">' +
      (e.comptoir.ferme ? 'comptoir fermé' : h(nomConfig(e))) + '</span></p>';
    var courant = A.qui ? cachetDe(A.qui, { taille: 40, choisi: true, filet: '#F4EFE3' }) + '<span>' + h(prenom(A.qui)) + '</span>'
      : '<span class="qui__personne">?</span><span>Qui touche\u00a0?</span>';
    s += '<div class="qui' + (A.ui.feuilleQui ? ' qui--ouverte' : '') + '">';
    s += '<button type="button" class="qui__resume" data-a="qui-feuille" aria-expanded="' + (!!A.ui.feuilleQui) + '">' + courant + '</button>';
    s += '<div class="qui__liste" role="group" aria-label="Qui touche ?"><span class="qui__titre">Qui touche ?</span>';
    ids.forEach(function (id) {
      var la = C.estPresent(e, id);
      s += '<button type="button" class="qui__btn' + (la ? '' : ' qui__btn--sommeil') + '" data-a="qui" data-id="' + id + '" aria-pressed="' + (A.qui === id) + '"' +
        (la ? '' : ' aria-disabled="true"') + '>' + cachetDe(id, { taille: 44, choisi: A.qui === id, sommeil: !la, filet: '#F4EFE3' }) +
        '<span class="qui__nom">' + h(prenom(id)) + (la ? '' : '<small>en sommeil</small>') + '</span></button>';
    });
    s += '</div></div>';
    return s;
  }
  function rendreRail() {
    return ECRANS.map(function (x) {
      return '<a class="rail__lien" href="#' + x.id + '" data-a="aller" data-ecran="' + x.id + '"' + (A.ecran === x.id ? ' aria-current="page"' : '') + '>' +
        I.picto(x.picto, 26) + '<span>' + x.nom + '</span></a>';
    }).join('');
  }
  function rendrePied() {
    var e = A.etat, n;
    if (e.comptoir.ferme) { return '<p>Le comptoir a fermé le ' + h(dt.dateLongue(e.comptoir.fermeture)) + '. Restent le Marché, le Carnet, les règles de maison et les droits acquis.</p>'; }
    n = C.semainesAvantFermeture(e);
    return '<p>Fermeture du comptoir : ' + h(dt.dateLongue(e.comptoir.fermeture)) + ' <span class="pied__reste">— ' +
      (n <= 0 ? 'cette semaine' : 'dans ' + pluriel(n, 'semaine')) + '</span></p>';
  }
  function rendreAvis() {
    var z = document.getElementById('avis');
    if (!z) { return; }
    z.innerHTML = A.avis ? '<div class="avis avis--' + A.avis.genre + '"><p>' + h(A.avis.texte) + '</p>' +
      '<button type="button" class="avis__fermer" data-a="avis-fermer" aria-label="Fermer ce message">' + I.picto('croix', 20) + '</button></div>' : '';
  }

  /* ---------------------------------------------------------------- */
  /* La légende et la régie                                           */
  /* ---------------------------------------------------------------- */
  function rendreLegende() {
    var s = '', p = pasCourant();
    if (!A.legendeOuverte) {
      return '<button type="button" class="legende-rappel" data-a="legende-ouvrir">Légende</button>';
    }
    /* au téléphone, la légende tient en deux lignes ; un chevron la déplie (au pas 1, elle s'ouvre entière : c'est l'accueil) */
    var entiere = A.legendeEntiere === null || A.legendeEntiere === undefined ? (A.mode === 'recit' && A.pas === 1) : A.legendeEntiere;
    s += '<aside class="legende' + (entiere ? '' : ' legende--courte') + '" aria-label="Légende du pas en cours"><div class="legende__corps">';
    if (A.mode === 'recit') {
      s += '<p class="legende__titre"><span class="legende__pas">Pas ' + A.pas + ' sur ' + D.recit.pas.length + '</span> ' + h(p.titre) + '</p>';
      s += '<p class="legende__texte">' + h(p.legende) + (p.replique ? ' <span class="legende__replique">' + h(p.replique) + '</span>' : '') + '</p>';
      if (A.pas === 1) {
        s += '<p class="legende__accueil">Les Petit-Diallo sont une famille fictive : Sophie, Karim, Emma (8 ans), Ilyès (10 ans) et Jules (12 ans). ' +
          '<strong>Suivant\u00a0▶</strong> raconte leur année au comptoir, pas à pas ; <strong>Libre</strong> laisse toucher à tout.</p>';
      }
    } else if (A.famille === 'morel') {
      s += '<p class="legende__titre"><span class="legende__pas">Mode Libre</span> Chez les Morel, dimanche 31 janvier 2027</p>';
      s += '<p class="legende__texte">Claire, Julien, Hugo et Sacha, après quatre semaines : une seule Caisse, Julien présent cinq jours sur sept. Touche un cachet d\u2019adulte, puis le Journal : le Miroir.</p>';
    } else {
      s += '<p class="legende__titre"><span class="legende__pas">Mode Libre</span> ' + (A.libreDepuis ? 'à partir du pas ' + A.libreDepuis + ' — ' + h(D.recit.pas[A.libreDepuis - 1].titre) : '') + '</p>';
      s += '<p class="legende__texte">Touche un cachet, puis ce que tu veux : le comptoir accepte ou refuse, avec ses mots.<span class="legende__plus"> « Jour suivant » fait passer la validation de 21 h. « Récit » reprend l\u2019histoire.</span></p>';
    }
    s += '</div><button type="button" class="legende__suite" data-a="legende-suite" aria-expanded="' + entiere + '" aria-label="' + (entiere ? 'Réduire la légende' : 'Lire toute la légende') + '">' + I.picto('chevron', 20) + '</button>';
    s += '<button type="button" class="legende__fermer" data-a="legende-fermer" aria-label="Fermer la légende">' + I.picto('croix', 20) + '</button></aside>';
    return s;
  }
  function rendreRegie() {
    var e = A.etat, s = '', recit = A.mode === 'recit', total = D.recit.pas.length;
    if (A.regiePliee) {
      return '<button type="button" class="regie-pastille" data-a="regie-plier" aria-expanded="false">Régie</button>';
    }
    s += '<div class="regie" role="region" aria-label="Régie du démonstrateur">';
    s += '<div class="regie__identite"><span class="regie__etiquette">Démonstrateur — famille fictive</span>' +
      '<span class="regie__date">' + h(dt.dateCourte(e.horloge.date) + ' ' + e.horloge.date.slice(0, 4)) + '</span></div>';
    s += '<div class="regie__mode" role="group" aria-label="Mode">' +
      '<button type="button" data-a="mode" data-mode="recit" aria-pressed="' + recit + '">Récit</button>' +
      '<button type="button" data-a="mode" data-mode="libre" aria-pressed="' + (!recit) + '">Libre</button></div>';
    s += '<div class="regie__pas">' +
      '<button type="button" data-a="pas-precedent" aria-label="Précédent"' + ((!recit || A.pas <= 1) ? ' disabled' : '') + '><span aria-hidden="true">◀</span> <span class="regie__mot">Précédent</span></button>' +
      '<span class="regie__numero" aria-label="Pas ' + A.pas + ' sur ' + total + '">' + (recit ? A.pas : '–') + ' / ' + total + '</span>' +
      '<button type="button" data-a="pas-suivant" aria-label="Suivant"' + ((!recit || A.pas >= total) ? ' disabled' : '') + '><span class="regie__mot">Suivant</span> <span aria-hidden="true">▶</span></button></div>';
    s += '<div class="regie__aller"><button type="button" data-a="aller-menu" aria-haspopup="true" aria-expanded="' + (!!A.menuAller) + '">Aller à…</button></div>';
    if (!recit) {
      s += '<button type="button" data-a="jour-suivant">Jour suivant</button><button type="button" data-a="semaine-suivante">Semaine suivante</button>';
    }
    s += '<button type="button" data-a="reinitialiser" class="' + (A.confirmeReinit ? 'regie__confirme' : '') + '">' + (A.confirmeReinit ? 'Tout effacer\u00a0? Oui' : '<span class="regie__long">Réinitialiser</span><span class="regie__court" aria-hidden="true">Réinit.</span>') + '</button>';
    s += '<button type="button" class="regie__plier" data-a="regie-plier" aria-expanded="true" aria-label="Replier la régie"><span aria-hidden="true">▾</span></button>';
    s += '</div>';
    if (A.menuAller) {
      s += '<div class="regie__menu" role="menu" aria-label="Aller à">';
      D.recit.allerA.forEach(function (x, i) {
        s += '<button type="button" role="menuitem" data-a="aller-a" data-i="' + i + '">' + h(x.libelle) + '</button>';
      });
      s += '</div>';
    }
    return s;
  }

  /* ---------------------------------------------------------------- */
  /* Rendre                                                           */
  /* ---------------------------------------------------------------- */
  function cleFocus(el) {
    if (!el || !el.getAttribute) { return null; }
    if (el.id) { return '#' + el.id; }
    if (!el.dataset || !el.dataset.a) { return null; }
    return JSON.stringify(el.dataset);
  }
  /* la hauteur prise en bas par la légende, la régie (et la barre d'onglets sur téléphone) : le contenu et les dialogues s'arrêtent au-dessus */
  function mesurerLeBas() {
    var bas = 0, H = racine.innerHeight || document.documentElement.clientHeight;
    ['.legende', '.regie', '.rail'].forEach(function (sel) {
      var el = document.querySelector(sel), r;
      if (!el) { return; }
      if (sel === '.rail' && racine.getComputedStyle(el).position !== 'fixed') { return; }
      r = el.getBoundingClientRect();
      if (r.height) { bas = Math.max(bas, H - r.top); }
    });
    document.documentElement.style.setProperty('--bas', Math.round(bas) + 'px');
  }
  /* le chevron de la légende ne s'affiche que s'il y a quelque chose à déplier (la feuille de style ne le montre qu'au téléphone) */
  function mesurerLaLegende() {
    var l = document.querySelector('.legende'), c, courte;
    if (!l) { return; }
    c = l.querySelector('.legende__corps');
    courte = l.classList.contains('legende--courte');
    if (!courte || l.querySelector('.legende__accueil') || (c && c.scrollHeight > c.clientHeight + 2)) { l.classList.add('legende--depliable'); }
  }
  function rendre(enHaut) {
    var actif = cleFocus(document.activeElement), y = racine.pageYOffset;
    var ecran = CU.ecrans[A.ecran] || CU.ecrans.ardoise;
    document.body.className = 'ecran-' + A.ecran + ' mode-' + A.mode + (A.regiePliee ? ' regie-pliee' : '') + (A.legendeOuverte ? ' legende-ouverte' : '') +
      (A.etat.comptoir.ferme ? ' comptoir-ferme' : '') + (A.dialogue ? ' dialogue-ouvert' : '');
    document.getElementById('bandeau').innerHTML = rendreBandeau();
    document.getElementById('rail').innerHTML = rendreRail();
    document.getElementById('ecran').innerHTML = ecran ? ecran() : '';
    document.getElementById('pied').innerHTML = rendrePied();
    document.getElementById('legende').innerHTML = rendreLegende();
    document.getElementById('regie').innerHTML = rendreRegie();
    mesurerLaLegende();
    mesurerLeBas();
    var dz = document.getElementById('dialogue'), dia = A.dialogue && CU.dialogues[A.dialogue.type];
    dz.innerHTML = dia ? '<div class="dialogue-fond" data-a="dialogue-fond"><div class="dialogue dialogue--' + A.dialogue.type + '" role="dialog" aria-modal="true" aria-labelledby="dialogue-titre" tabindex="-1">' +
      dia(A.dialogue) + '<button type="button" class="dialogue__fermer" data-a="fermer" aria-label="Fermer">' + I.picto('croix', 22) + '</button></div></div>' : '';
    rendreAvis();
    document.title = 'Le Comptoir — ' + (ECRANS.filter(function (x) { return x.id === A.ecran; })[0] || ECRANS[0]).nom;
    if (enHaut) { racine.scrollTo(0, 0); } else { racine.scrollTo(0, y); }
    /* le focus revient où il était */
    if (actif) {
      var cible = null;
      if (actif.charAt(0) === '#') { cible = document.getElementById(actif.slice(1)); }
      else {
        var tous = document.querySelectorAll('[data-a]');
        for (var i = 0; i < tous.length; i++) { if (JSON.stringify(tous[i].dataset) === actif) { cible = tous[i]; break; } }
      }
      if (cible && cible.focus) { try { cible.focus({ preventScroll: true }); } catch (err) { cible.focus(); } }
      else if (A.dialogue) { var dd = document.querySelector('.dialogue'); if (dd) { dd.focus(); } }
    } else if (A.dialogue && A.dialogue.neuf) {
      var d2 = document.querySelector('.dialogue'); if (d2) { d2.focus(); }
    }
    if (A.dialogue) { A.dialogue.neuf = false; }
    A.ui.frais = null;
  }
  function ouvrir(type, donnees) {
    A.dialogue = { type: type, neuf: true };
    Object.keys(donnees || {}).forEach(function (k) { A.dialogue[k] = donnees[k]; });
    A.avis = null;
    rendre();
  }
  function fermer() { A.dialogue = null; rendre(); }
  function allerEcran(id, onglet) {
    A.ecran = id;
    if (onglet) { A.onglet[id] = onglet; }
    A.ui.feuilleQui = false;
    poserAncre(); sauver(); rendre(true);
  }

  /* ---------------------------------------------------------------- */
  /* Actions du cadre et de la régie                                  */
  /* ---------------------------------------------------------------- */
  var X = CU.actions;
  X['aller'] = function (d) { allerEcran(d.ecran, d.onglet); };
  X['onglet'] = function (d) { A.onglet[d.groupe] = d.id; sauver(); rendre(); };
  X['qui'] = function (d) {
    if (!C.estPresent(A.etat, d.id)) { dire(prenom(d.id) + ' n\u2019est pas là : son compte est en sommeil.'); rendre(); return; }
    A.qui = (A.qui === d.id) ? null : d.id;
    A.ui.feuilleQui = false; A.ui.colonne = d.id; A.avis = null;
    sauver(); rendre();
  };
  X['qui-feuille'] = function () { A.ui.feuilleQui = !A.ui.feuilleQui; rendre(); };
  X['avis-fermer'] = function () { A.avis = null; rendreAvis(); };
  X['legende-fermer'] = function () { A.legendeOuverte = false; rendre(); };
  X['legende-ouvrir'] = function () { A.legendeOuverte = true; rendre(); };
  X['legende-suite'] = function () {
    var l = document.querySelector('.legende');
    A.legendeEntiere = !!(l && l.classList.contains('legende--courte'));
    rendre();
  };
  X['regie-plier'] = function () { A.regiePliee = !A.regiePliee; A.menuAller = false; rendre(); };
  X['mode'] = function (d) {
    A.menuAller = false;
    if (d.mode === 'recit') { allerAuPas(A.pas); return; }
    passerEnLibre(); sauver(); rendre();
  };
  X['pas-precedent'] = function () { if (A.mode === 'recit') { allerAuPas(A.pas - 1); } };
  X['pas-suivant'] = function () { if (A.mode === 'recit') { allerAuPas(A.pas + 1); } };
  X['aller-menu'] = function () { A.menuAller = !A.menuAller; rendre(); };
  X['aller-a'] = function (d) {
    var x = D.recit.allerA[+d.i];
    A.menuAller = false;
    if (x.famille) { chezLesMorel(); } else { allerAuPas(x.pas); }
  };
  X['reinitialiser'] = function () {
    if (A.mode === 'libre' && !A.confirmeReinit) { A.confirmeReinit = true; rendre(); return; }
    oublier();
    A.regiePliee = false;
    A.onglet = { comptoir: 'soir', regles: 'bareme', journal: 'registre' };
    allerAuPas(1);
  };
  function avancerDUnJour() {
    var p = C.peut(A.etat, { type: 'JOUR_SUIVANT' });
    if (!p.ok) { dire(C.texteRefus(A.etat, p)); return false; }
    A.etat = C.appliquer(A.etat, { type: 'JOUR_SUIVANT' });
    return true;
  }
  X['jour-suivant'] = function () {
    if (avancerDUnJour()) { A.avis = null; A.ui = { colonne: A.ui.colonne }; A.dialogue = null; if (A.qui && !C.estPresent(A.etat, A.qui)) { A.qui = null; } }
    sauver(); rendre();
  };
  X['semaine-suivante'] = function () {
    var n = 0;
    do { if (!avancerDUnJour()) { break; } n++; } while (dt.jourSemaine(A.etat.horloge.date) !== 1 && n < 8);
    if (n) { A.avis = null; A.ui = {}; A.dialogue = null; if (A.qui && !C.estPresent(A.etat, A.qui)) { A.qui = null; } }
    sauver(); rendre();
  };
  X['fermer'] = function () { fermer(); };
  X['dialogue-fond'] = function (d, el, ev) { if (ev.target === el) { fermer(); } };
  X['ouvrir'] = function (d) {
    var donnees = {};
    Object.keys(d).forEach(function (k) { if (k !== 'a' && k !== 'd') { donnees[k] = d[k]; } });
    ouvrir(d.d, donnees);
  };

  /* ---------------------------------------------------------------- */
  /* Démarrage                                                        */
  /* ---------------------------------------------------------------- */
  function demarrer() {
    preparerRecit();
    var s = relire(), ancre = lireAncre();
    A.etat = RECIT[1].montre;
    if (s) {
      A.mode = s.mode === 'libre' && s.etat ? 'libre' : 'recit';
      A.pas = Math.max(1, Math.min(D.recit.pas.length, s.pas || 1));
      A.famille = s.famille || 'petit-diallo';
      A.onglet = s.onglet || A.onglet;
      A.libreDepuis = s.libreDepuis || null;
      if (A.mode === 'libre') { A.etat = s.etat; A.ecran = s.ecran || 'ardoise'; A.qui = s.qui || null; }
      else { A.etat = RECIT[A.pas].montre; A.ecran = s.ecran || 'ardoise'; A.qui = s.qui || null; }
      if (A.qui && !C.estPresent(A.etat, A.qui)) { A.qui = null; }
      if (ancre) { A.ecran = ancre; }
      poserAncre();
      rendre(true);
    } else {
      allerAuPas(1);
      if (ancre && ancre !== A.ecran) { allerEcran(ancre); }
    }
    document.addEventListener('click', function (ev) {
      var el = ev.target.closest ? ev.target.closest('[data-a]') : null;
      if (!el) { if (A.menuAller) { A.menuAller = false; rendre(); } return; }
      var f = X[el.dataset.a];
      if (!f) { return; }
      if (el.tagName === 'A') { ev.preventDefault(); }
      if (el.getAttribute('aria-disabled') === 'true' && el.dataset.a !== 'qui') { return; }
      if (el.dataset.a !== 'reinitialiser') { A.confirmeReinit = false; }
      if (el.dataset.a !== 'aller-menu' && el.dataset.a !== 'aller-a') { A.menuAller = false; }
      f(el.dataset, el, ev);
    });
    document.addEventListener('input', function (ev) {
      var el = ev.target;
      if (el && el.dataset && el.dataset.champ) { CU.champ(el.dataset.champ, el.value, el); }
    });
    document.addEventListener('change', function (ev) {
      var el = ev.target;
      if (el && el.dataset && el.dataset.filtre) { A.ui.filtre = A.ui.filtre || {}; A.ui.filtre[el.dataset.filtre] = el.value; rendre(); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') { return; }
      if (A.dialogue) { fermer(); } else if (A.menuAller) { A.menuAller = false; rendre(); } else if (A.ui.feuilleQui) { A.ui.feuilleQui = false; rendre(); }
    });
    racine.addEventListener('resize', mesurerLeBas);
    racine.addEventListener('hashchange', function () {
      var id = lireAncre();
      if (id && id !== A.ecran) { A.ecran = id; sauver(); rendre(true); }
    });
  }
  /* les champs de texte gardent leur valeur sans redessiner l'écran */
  CU.champs = {};
  CU.champ = function (nom, valeur) { A.ui.champs = A.ui.champs || {}; A.ui.champs[nom] = valeur; };
  CU.valeur = function (nom) { return (A.ui.champs && A.ui.champs[nom]) || ''; };

  CU.h = h; CU.M = M; CU.prenom = prenom; CU.de = de; CU.pluriel = pluriel; CU.accorde = accorde; CU.majuscule = majuscule; CU.liste = liste;
  CU.btn = btn; CU.simule = simule; CU.tampon = tampon; CU.zero = zero; CU.chiffre = chiffre; CU.vide = vide; CU.pct = pct; CU.cachetDe = cachetDe; CU.cachetBtn = cachetBtn;
  CU.onglets = onglets; CU.nomConfig = nomConfig; CU.nomCaisse = nomCaisse; CU.nomEtal = nomEtal; CU.nomBon = nomBon; CU.estAdulte = estAdulte;
  CU.emettre = emettre; CU.exiger = exiger; CU.dire = dire; CU.rendre = rendre; CU.ouvrir = ouvrir; CU.fermer = fermer; CU.allerEcran = allerEcran;
  CU.allerAuPas = allerAuPas; CU.demarrer = demarrer; CU.sauver = sauver; CU.RECIT = RECIT; CU.attrs = attrs;
  racine.CU = CU;
})(typeof globalThis !== 'undefined' ? globalThis : this);
