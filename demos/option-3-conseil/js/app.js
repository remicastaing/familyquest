/* Option 3 — Le Conseil. Cœur de l'interface : l'état, les gestes, la régie.
   Tout geste produit un événement confié au moteur ; l'affichage se déduit de l'état. */
(function () {
  'use strict';
  var D = window.FQ3Data, E = window.FQ3Engine, I = window.FQ3Icons;
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var ECRANS = { table: 'La Table', mapage: 'Ma page', boite: 'La Boîte', conseil: 'Le Conseil', charte: 'La Charte', livre: 'Le Grand Livre', adultes: 'Le coin des adultes' };
  var CLE = 'fq-option3-conseil';

  var A = window.FQ3App = {
    D: D, E: E, I: I, ECRANS: ECRANS,
    mode: 'recit', pas: 1, etat: null, ecran: 'table', acteur: 'samia',
    ui: { f: {} }, ecrans: {}, voiles: [], actions: {}, legendeFermee: false, legendeRepliee: false, regieRepliee: false
  };

  /* ------------------------------ outils ------------------------------ */
  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* Typographie française, posée sur le texte rendu : apostrophes courbes, puis espaces insécables.
     L'apostrophe n'est changée que dans le texte affiché : ni dans les balises (attributs, valeurs des champs),
     ni dans le contenu des zones de saisie, pour que rien de ce qui est écrit ou enregistré ne soit modifié. */
  function typo(html) {
    return html.replace(/(<textarea\b[^>]*>[\s\S]*?<\/textarea>)|(<[^>]*>)|'/g, function (tout, zone, balise) { return zone || balise || '\u2019'; })
      .replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) h (\d)/g, '$1\u00a0h\u00a0$2').replace(/(\d) h\b/g, '$1\u00a0h')
      .replace(/n° /g, 'n°\u00a0').replace(/(\d) (min|ans|sur|minutes|jours|sujets?|conseils)\b/g, '$1\u00a0$2');
  }
  function jourCourt(date) { var p = date.split('-'); return (+p[2] === 1 ? '1er' : +p[2]) + ' ' + MOIS[+p[1] - 1]; }
  function jourLong(date) { return E.nomDuJour(date) + ' ' + jourCourt(date); }
  function jourAvecAn(date) { return jourLong(date) + ' ' + date.slice(0, 4); }
  function maj(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pluriel(n, mot, mots) { return n + ' ' + (n > 1 ? (mots || mot + 's') : mot); }
  function m(id) { return E.membre(A.etat, id); }
  function prenom(id) { var x = m(id); return x ? x.prenom : ''; }
  function marque(id, taille) { return I.marque(m(id), taille || 40); }
  function insigne(role, petit) {
    return '<span class="insigne' + (petit ? ' petit' : '') + '"><i class="oeillet"></i>' + I.role(role) + '<span>' + D.ROLES[role].nom + '</span></span>';
  }
  function rolesDe(id) {
    var c = A.etat.conseil, r = c && c.format !== 'fondateur' ? c.roles : (A.etat.roue.ordre.length ? E.rolesDeLaSemaine(A.etat, A.etat.prochainConseil || A.etat.date) : {});
    return D.ORDRE_ROLES.filter(function (k) { return r[k] === id; });
  }
  function bouton(texte, action, donnees, classe, plus) {
    var d = '';
    for (var k in (donnees || {})) d += ' data-' + k + '="' + esc(donnees[k]) + '"';
    return '<button type="button" class="bt ' + (classe || '') + '" data-a="' + action + '"' + d + (plus || '') + '>' + texte + '</button>';
  }
  /* Champs : la valeur vit dans A.ui.f, sans rien redessiner tant qu'on écrit. */
  function f(cle, defaut) { return A.ui.f[cle] === undefined ? defaut : A.ui.f[cle]; }
  function champ(cle, defaut, attrs) { return '<input type="text" class="champ" data-f="' + cle + '" value="' + esc(f(cle, defaut || '')) + '" ' + (attrs || '') + '>'; }
  function zone(cle, defaut, attrs) { return '<textarea class="champ" data-f="' + cle + '" ' + (attrs || '') + '>' + esc(f(cle, defaut || '')) + '</textarea>'; }
  function choix(cle, options, defaut, classe) {
    var v = f(cle, defaut);
    return '<span class="choix ' + (classe || '') + '" role="group">' + options.map(function (o) {
      return '<button type="button" class="bt ch' + (String(v) === String(o[0]) ? ' pris' : '') + '" aria-pressed="' + (String(v) === String(o[0])) + '" data-a="choisir" data-k="' + cle + '" data-v="' + esc(o[0]) + '">' + o[1] + '</button>';
    }).join('') + '</span>';
  }
  function choixMembres(cle, ids, defaut, multiple) {
    var v = f(cle, defaut);
    return '<span class="choix membres" role="group">' + ids.map(function (id) {
      var pris = multiple ? (v || []).indexOf(id) !== -1 : v === id;
      return '<button type="button" class="bt ch qui' + (pris ? ' pris' : '') + '" aria-pressed="' + pris + '" data-a="' + (multiple ? 'basculer' : 'choisir') + '" data-k="' + cle + '" data-v="' + id + '">' + marque(id, 36) + '<span>' + esc(prenom(id)) + '</span></button>';
    }).join('') + '</span>';
  }
  function ligneEncoches(e, grand) {
    var s = A.etat;
    if (e.mode !== 'compte') return '<p class="ressenti">au ressenti</p>';
    if (!E.gardeEncoches(s, e.membre)) return '';
    var l = E.ligne(s, e), n = 0;
    var cases = l.cases.map(function (c) {
      var g = c.marque === 'fait' ? '<i class="entaille"></i>' : c.marque === 'pas_fait' ? '<i class="rond"></i>' : '';
      if (c.marque !== 'pas_occasion') n++;
      var seuil = c.marque !== 'pas_occasion' && n === l.seuil;
      return '<span class="case' + (c.marque === 'pas_occasion' ? ' hachure' : '') + (c.aujourdhui ? ' auj' : '') + (seuil ? ' seuil' : '') + '" title="' + esc(c.jour + (c.marque ? ' : ' + D.MARQUES[c.marque].toLowerCase() : '')) + '">' + g + '<b>' + c.jour.charAt(0).toUpperCase() + '</b></span>';
    }).join('');
    return '<div class="encoches' + (grand ? ' grand' : '') + '">' + cases + '<span class="leseuil">seuil ' + l.seuil + '</span></div>';
  }
  function phraseHtml(e) { return '<span class="main">Quand ' + esc(e.quand) + ', alors ' + esc(e.alors) + '.</span>'; }

  /* ------------------------------ billets ----------------------------- */
  var minuterieBillet = null;
  function billet(texte) {
    var z = document.getElementById('billets');
    if (!z || !texte) return;
    z.innerHTML = '<p class="billet">' + typo(esc(texte)) + '</p>';
    clearTimeout(minuterieBillet);
    minuterieBillet = setTimeout(function () { z.innerHTML = ''; }, 4000);
  }

  /* ------------------------------ gestes ------------------------------ */
  /* Confie un événement au moteur. En mode Récit, on regarde sans agir. */
  function envoyer(ev, options) {
    options = options || {};
    if (A.mode === 'recit') { billet('Mode Récit : pour agir, passez en mode Libre.'); return false; }
    var r = E.appliquer(A.etat, ev);
    if (r.refus) { billet(r.refus); return false; }
    A.etat = r.etat; A.effets = r.effets;
    if (options.billet) billet(options.billet);
    (A.apresEffets || function () {})(r.effets, ev);
    if (!options.silencieux) { garder(); rendre(); }
    return true;
  }
  function envoyerTous(evs, texte) {
    if (A.mode === 'recit') { billet('Mode Récit : pour agir, passez en mode Libre.'); return false; }
    var r = E.rejouer(A.etat, evs);
    if (r.refus.length) { billet(r.refus[0].message); if (r.refus.length === evs.length) return false; }
    A.etat = r.etat; A.effets = r.effets;
    if (texte && !r.refus.length) billet(texte);
    garder(); rendre();
    return !r.refus.length;
  }
  function aller(ecran, plus) {
    if (!ECRANS[ecran]) ecran = 'table';
    A.ecran = ecran;
    for (var k in (plus || {})) A.ui[k] = plus[k];
    A.ui.menu = false;
    try { if (window.location.hash !== '#' + ecran) window.history.replaceState(null, '', '#' + ecran); } catch (x) { /* sans historique, rien */ }
    garder(); rendre();
    var d = document.querySelector('.defile'); if (d) d.scrollTop = 0;
  }

  /* ------------------------------ récit ------------------------------- */
  function pasCourant() { return D.RECIT[A.pas - 1]; }
  function allerAuPas(n, garderMode) {
    n = Math.max(1, Math.min(D.RECIT.length, n));
    var p = D.RECIT[n - 1];
    A.pas = n;
    A.etat = p.voile === 'pause' ? E.etatDuPasAvant(n, 'pause_fermer') : E.etatAuPas(n);
    A.ui = { f: {} }; A.legendeFermee = false;
    A.ecran = p.ecran || 'table';
    if (p.membre) A.acteur = p.membre;
    else if (!E.membre(A.etat, A.acteur)) A.acteur = 'samia';
    if (p.page) A.ui.page = pageDuLivre(p.page);
    if (A.ecran === 'adultes') A.ui.code = true;
    try { window.history.replaceState(null, '', '#' + A.ecran); } catch (x) { /* rien */ }
    garder(); rendre();
    var z = document.getElementById('billets'); if (z) z.innerHTML = '';
    if (p.billet && !garderMode) billet(p.billet);
  }
  function pageDuLivre(cle) {
    var g = A.etat.grandLivre, x = String(cle).split(':'), i;
    if (cle === 'sommaire') return g.length - 1;
    for (i = 0; i < g.length; i++) {
      if (x[0] === 'acquis' && g[i].genre === 'acquis' && g[i].engagement === x[1]) return i;
      if (x[0] === 'conseil' && g[i].genre !== 'acquis' && String(g[i].conseil) === x[1]) return i;
    }
    return g.length - 1;
  }
  function changerMode(mode) {
    if (mode === A.mode) return;
    A.mode = mode;
    if (mode === 'recit') { allerAuPas(A.pas); return; }
    A.legendeFermee = true;
    garder(); rendre();
    billet('Mode Libre : vous agissez pour ' + prenom(A.acteur) + '. Touchez une place pour changer.');
  }
  function reinitialiser() {
    A.mode = 'libre'; A.pas = D.PAS_INITIAL; A.etat = E.etatInitial(); A.ui = { f: {} }; A.ecran = 'table'; A.acteur = 'samia'; A.legendeFermee = true;
    try { window.localStorage.removeItem(CLE); } catch (x) { /* rien */ }
    try { window.history.replaceState(null, '', '#table'); } catch (x2) { /* rien */ }
    rendre();
    billet('Réinitialisé : dimanche 3 janvier au soir, fin du conseil fondateur.');
  }

  /* ---------------------------- sauvegarde ---------------------------- */
  function garder() {
    try {
      var s = { mode: A.mode, pas: A.pas, ecran: A.ecran, acteur: A.acteur };
      if (A.mode === 'libre' && A.etat.journal.length < 1500) s.journal = A.etat.journal;
      window.localStorage.setItem(CLE, JSON.stringify(s));
    } catch (x) { /* sans stockage, tout fonctionne quand même */ }
  }
  function reprendre() {
    try {
      var s = JSON.parse(window.localStorage.getItem(CLE) || 'null');
      if (!s || !s.pas) return false;
      A.mode = s.mode === 'libre' ? 'libre' : 'recit'; A.pas = Math.max(1, Math.min(D.RECIT.length, +s.pas || 1));
      if (A.mode === 'libre' && s.journal) {
        var r = E.rejouer(E.clone(D.ETAT_AVANT_J0), s.journal);
        if (r.refus.length) return false;
        A.etat = r.etat; A.legendeFermee = true;
      } else { A.mode = 'recit'; A.etat = E.etatAuPas(A.pas); if (D.RECIT[A.pas - 1].voile === 'pause') A.etat = E.etatDuPasAvant(A.pas, 'pause_fermer'); }
      A.ecran = ECRANS[s.ecran] ? s.ecran : 'table';
      A.acteur = E.membre(A.etat, s.acteur) ? s.acteur : 'samia';
      return true;
    } catch (x) { return false; }
  }

  /* ------------------------------ rendu ------------------------------- */
  function bandeau() {
    var s = A.etat, onglets = [['table', 'La Table'], ['boite', 'La Boîte'], ['charte', 'La Charte'], ['livre', 'Le Grand Livre']];
    var qui = A.mode === 'libre' ? '<button type="button" class="acteur" data-a="qui" aria-label="Vous agissez pour ' + esc(prenom(A.acteur)) + '. Changer.">' + marque(A.acteur, 32) + '<span>' + esc(prenom(A.acteur)) + '</span></button>' : '';
    return '<header class="bandeau">' +
      '<div class="enseigne"><strong>' + esc(s.famille.nomDuConseil || 'Le conseil de famille') + '</strong><span>' + esc(jourLong(s.date)) + '</span></div>' +
      '<nav class="onglets" aria-label="Écrans">' + onglets.map(function (o) {
        return '<a href="#' + o[0] + '" data-a="ecran" data-e="' + o[0] + '"' + (A.ecran === o[0] ? ' aria-current="page"' : '') + '>' + o[1] + '</a>';
      }).join('') + '</nav>' +
      '<div class="outils">' + qui +
      '<button type="button" class="bt-ecrans" data-a="menu" aria-expanded="' + !!A.ui.menu + '">Écrans</button>' +
      '<button type="button" class="bt-pause" data-a="pause-demander" aria-label="Lancer une Pause — mot-signal : ' + esc(s.famille.motSignal || 'à choisir') + '">Pause</button>' +
      '<a class="bt-cadenas" href="#adultes" data-a="ecran" data-e="adultes" aria-label="Coin des adultes"' + (A.ecran === 'adultes' ? ' aria-current="page"' : '') + '>' + I.cadenas() + '</a>' +
      '</div></header>' +
      (A.ui.menu ? '<nav class="menu-ecrans" aria-label="Tous les écrans">' + Object.keys(ECRANS).map(function (k) {
        return '<a href="#' + k + '" data-a="ecran" data-e="' + k + '"' + (A.ecran === k ? ' aria-current="page"' : '') + '>' + ECRANS[k] + '</a>';
      }).join('') + '</nav>' : '') +
      (A.ui.qui ? '<div class="volet-qui" role="dialog" aria-label="C\'est qui ?"><p>C\'est qui ?</p>' + s.membres.map(function (x) {
        return '<button type="button" class="bt ch qui' + (x.id === A.acteur ? ' pris' : '') + '" data-a="acteur" data-m="' + x.id + '">' + marque(x.id, 40) + '<span>' + esc(x.prenom) + '</span></button>';
      }).join('') + '</div>' : '');
  }
  function regie() {
    var s = A.etat, recit = A.mode === 'recit';
    if (A.regieRepliee) return '<button type="button" class="regie-pastille" data-a="regie-deplier" aria-label="Déplier la régie">Régie</button>';
    return '<div class="regie-barre" role="toolbar" aria-label="Régie du démonstrateur">' +
      '<span class="regie-titre">Démonstrateur — famille fictive</span>' +
      '<span class="regie-date">' + esc(jourAvecAn(s.date)) + '</span>' +
      '<span class="regie-mode" role="group" aria-label="Mode">' +
      '<button type="button" data-a="mode" data-m="recit" aria-pressed="' + recit + '">Récit</button>' +
      '<button type="button" data-a="mode" data-m="libre" aria-pressed="' + !recit + '">Libre</button></span>' +
      (recit ? '<button type="button" data-a="pas" data-d="-1"' + (A.pas <= 1 ? ' disabled' : '') + ' aria-label="Pas précédent">◀<span class="lib"> Précédent</span></button>' +
        '<span class="regie-pas">' + A.pas + ' / ' + D.RECIT.length + '</span>' +
        '<button type="button" class="regie-suivant" data-a="pas" data-d="1"' + (A.pas >= D.RECIT.length ? ' disabled' : '') + ' aria-label="Pas suivant"><span class="lib">Suivant </span>▶</button>' : '') +
      '<label class="regie-aller"><span class="hors-vue">Aller à…</span><select data-a-change="aller-a"><option value="">Aller à…</option>' +
      D.SAUTS.map(function (x) { return '<option value="' + x.pas + '">' + esc(x.nom) + '</option>'; }).join('') + '</select></label>' +
      (!recit ? '<button type="button" data-a="jour-suivant">Jour suivant</button><button type="button" data-a="semaine-suivante">Semaine suivante</button>' : '') +
      '<button type="button" data-a="reinitialiser">Réinitialiser</button>' +
      '<button type="button" class="regie-replier" data-a="regie-replier" aria-label="Replier la régie">' + I.chevron('b') + '</button></div>';
  }
  function legende() {
    if (A.mode !== 'recit' || A.legendeFermee) return '';
    var p = pasCourant(), jour = jourCourt(p.date) + (p.date.slice(0, 4) === '2027' ? '' : ' ' + p.date.slice(0, 4));
    /* Au premier pas, trois phrases disent ce que l'on regarde et quoi toucher. */
    var accueil = A.pas === 1 ? '<div class="accueil-demo"><p><b>Le Conseil — option 3.</b> Chaque dimanche, un conseil de famille : une bougie, un objet de parole, un registre. Ni points ni étoiles : chacun dit lui-même s\'il a tenu son engagement. Voici un an chez les Benali-Rousseau, famille fictive : Samia, Thomas, Inès (10 ans) et Noé (7 ans).</p>' +
      '<p class="accueil-geste">Touchez <b>Suivant ▶</b> pour suivre le récit pas à pas, ou <b>Libre</b> pour essayer chaque geste vous-même.</p></div>' : '';
    /* Dans une légende, [[…]] marque une réplique : elle garde sa place dans la phrase. */
    var texte = esc(p.legende).replace(/\[\[/g, '<em>').replace(/\]\]/g, '</em>');
    /* Au téléphone, la légende se replie en une ligne (et le reste, d'un pas à l'autre) : le chevron remplace la croix. */
    var pli = A.legendeRepliee;
    return (pli ? '' : accueil) + '<div class="legende-pas' + (pli ? ' repliee' : '') + '"><p' + (pli ? ' data-a="legende-plier"' : '') + '><b>' + esc(p.heure ? jour + ', ' + p.heure : jour) + '.</b> ' + texte +
      (p.replique ? ' <em>' + esc(p.replique) + '</em>' : '') + '</p>' +
      '<button type="button" class="legende-plier" data-a="legende-plier" aria-expanded="' + !pli + '" aria-label="' + (pli ? 'Déplier la légende' : 'Replier la légende en une ligne') + '">' + I.chevron(pli ? 'h' : 'b') + '</button>' +
      '<button type="button" class="legende-fermer" data-a="legende-fermer" aria-label="Refermer la légende">' + I.croix() + '</button></div>';
  }
  function rendre() {
    var s = A.etat, app = document.getElementById('app');
    var defile = app.querySelector('.defile'), haut = defile ? defile.scrollTop : 0, avant = app.getAttribute('data-ecran');
    var plein = A.ecran === 'conseil' && s.conseil;
    var corps = (A.ecrans[A.ecran] || A.ecrans.table)(s);
    app.className = 'app ecran-' + A.ecran + (plein ? ' plein' : '') + ' etape-' + s.effacement.etape + ' mode-' + A.mode;
    app.setAttribute('data-ecran', A.ecran);
    app.innerHTML = typo((plein ? '' : bandeau()) + '<main id="contenu" class="scene-' + A.ecran + '">' + corps + '</main>');
    document.getElementById('voile').innerHTML = typo(A.voiles.map(function (v) { return v(s) || ''; }).join(''));
    document.getElementById('legende').innerHTML = typo(legende());
    document.getElementById('regie').innerHTML = typo(regie());
    document.title = ECRANS[A.ecran] + ' — Le Conseil (démonstrateur)';
    var bas = document.getElementById('bas');
    document.documentElement.style.setProperty('--bas', bas.offsetHeight + 'px');
    defile = app.querySelector('.defile');
    if (defile && avant === A.ecran) defile.scrollTop = haut;
    (A.apresRendu || function () {})();
  }

  /* ------------------------------ actions ----------------------------- */
  var X = A.actions;
  X.ecran = function (d) { aller(d.e); };
  X.menu = function () { A.ui.menu = !A.ui.menu; A.ui.qui = false; rendre(); };
  X.qui = function () { A.ui.qui = !A.ui.qui; A.ui.menu = false; rendre(); };
  X.acteur = function (d) { A.acteur = d.m; A.ui.qui = false; garder(); rendre(); };
  X.choisir = function (d) { A.ui.f[d.k] = d.v; rendre(); };
  X.basculer = function (d) {
    var l = (A.ui.f[d.k] || []).slice(), i = l.indexOf(d.v);
    if (i === -1) l.push(d.v); else l.splice(i, 1);
    A.ui.f[d.k] = l; rendre();
  };
  X.ui = function (d) { A.ui[d.k] = d.v === undefined ? !A.ui[d.k] : (d.v === 'null' ? null : d.v); rendre(); };
  X.mode = function (d) { changerMode(d.m); };
  X.pas = function (d) { if (A.mode === 'recit') allerAuPas(A.pas + (+d.d)); };
  X['legende-fermer'] = function () { A.legendeFermee = true; rendre(); };
  X['legende-plier'] = function () { A.legendeRepliee = !A.legendeRepliee; rendre(); };
  X['regie-replier'] = function () { A.regieRepliee = true; rendre(); };
  X['regie-deplier'] = function () { A.regieRepliee = false; rendre(); };
  X.reinitialiser = reinitialiser;
  X['jour-suivant'] = function () {
    if (envoyer({ type: 'jour_passer' }, { silencieux: true })) { garder(); rendre(); billet(maj(jourLong(A.etat.date)) + '.'); }
  };
  X['semaine-suivante'] = function () {
    if (envoyer({ type: 'aller_au', date: E.plusJours(A.etat.date, 7) }, { silencieux: true })) { garder(); rendre(); billet('Une semaine a passé : ' + jourLong(A.etat.date) + '.'); }
  };
  A.changements = {
    'aller-a': function (v) {
      if (!v) return;
      var mode = A.mode; allerAuPas(+v, true);
      if (mode === 'libre') { A.mode = 'libre'; A.legendeFermee = true; garder(); rendre(); }
    }
  };

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-a]') : null;
    if (!el || el.disabled) return;
    if (el.tagName === 'A') ev.preventDefault();
    var fn = X[el.getAttribute('data-a')];
    if (fn) fn(el.dataset, el, ev);
  });
  function saisir(ev) {
    var el = ev.target, k = el.getAttribute && el.getAttribute('data-f');
    if (k) A.ui.f[k] = el.type === 'checkbox' ? el.checked : el.value;
    if (ev.type === 'change') {
      var c = el.getAttribute && el.getAttribute('data-a-change');
      if (c && A.changements[c]) A.changements[c](el.value, el);
      else if (k && el.hasAttribute('data-rr')) { rrAttente = true; setTimeout(rrFaire, 60); }
    }
  }
  /* Un champ « data-rr » redessine l'écran quand on le quitte. Le quitter en touchant un bouton ne doit pas
     faire perdre ce toucher : on attend que le doigt soit levé (le clic est alors parti) pour redessiner. */
  var rrAttente = false, pointeurBas = false;
  function rrFaire() { if (rrAttente && !pointeurBas) { rrAttente = false; rendre(); } }
  document.addEventListener('pointerdown', function () { pointeurBas = true; }, true);
  function pointeurLeve() { pointeurBas = false; setTimeout(rrFaire, 60); }
  document.addEventListener('pointerup', pointeurLeve, true);
  document.addEventListener('pointercancel', pointeurLeve, true);
  document.addEventListener('input', saisir);
  document.addEventListener('change', saisir);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && (A.ui.qui || A.ui.menu || A.ui.depot || A.ui.pauseDemande)) { A.ui.qui = A.ui.menu = false; A.ui.depot = null; A.ui.pauseDemande = false; rendre(); }
  });
  window.addEventListener('hashchange', function () {
    var h = window.location.hash.replace('#', '');
    if (ECRANS[h] && h !== A.ecran) { A.ecran = h; rendre(); }
  });
  window.addEventListener('resize', function () {
    var bas = document.getElementById('bas');
    if (bas) document.documentElement.style.setProperty('--bas', bas.offsetHeight + 'px');
  });

  /* ------------------------------ horloge ----------------------------- */
  /* Les sabliers du mode Libre. Simulé dans ce démonstrateur : par défaut, vingt fois plus vite. */
  A.vitesse = function () { return A.ui.reel ? 1 : (A.etat.reglages.vitesseSabliers || 20); };
  window.setInterval(function () {
    if (A.mode !== 'libre' || !A.etat) return;
    var s = A.etat, v = A.vitesse(), sab = A.ui.sablier;
    if (s.pause && s.pause.ecouleS < 300) {
      var r = E.appliquer(s, { type: 'tic', secondes: Math.min(v, 300 - s.pause.ecouleS) });
      A.etat = r.etat;
      if (A.etat.pause.ecouleS >= 300) { garder(); rendre(); } else if (A.battement) A.battement();
    } else if (s.conseil && sab && sab.court && sab.reste > 0) {
      sab.reste = Math.max(0, sab.reste - v);
      var r2 = E.appliquer(s, { type: 'tic', secondes: v });
      A.etat = r2.etat;
      if (sab.reste <= 0) sab.court = false;
      if (r2.effets.length || sab.reste <= 0) { garder(); rendre(); if (r2.effets.length) billet('Le plafond est atteint : le Gardien du temps lève la séance.'); }
      else if (A.battement) A.battement();
    }
  }, 1000);

  /* ----------------------------- démarrage ---------------------------- */
  A.esc = esc; A.typo = typo; A.jourCourt = jourCourt; A.jourLong = jourLong; A.maj = maj; A.pluriel = pluriel; A.m = m; A.prenom = prenom; A.marque = marque;
  A.insigne = insigne; A.rolesDe = rolesDe; A.bouton = bouton; A.f = f; A.champ = champ; A.zone = zone; A.choix = choix; A.choixMembres = choixMembres;
  A.ligneEncoches = ligneEncoches; A.phraseHtml = phraseHtml; A.billet = billet; A.envoyer = envoyer; A.envoyerTous = envoyerTous; A.aller = aller;
  A.allerAuPas = allerAuPas; A.rendre = rendre; A.garder = garder; A.pasCourant = pasCourant; A.pageDuLivre = pageDuLivre; A.MOIS = MOIS;

  A.demarrer = function () {
    if (!reprendre()) { A.mode = 'recit'; A.pas = 1; A.etat = E.etatAuPas(1); A.ecran = D.RECIT[0].ecran; }
    var h = window.location.hash.replace('#', '');
    if (ECRANS[h] && A.mode === 'libre') A.ecran = h;
    if (A.mode === 'recit') allerAuPas(A.pas); else rendre();
  };
})();
