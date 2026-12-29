/* L'Équipage — l'application : état d'interface, régie, navigation, gestes.
   Règle de la maison : tout geste émet un événement, et seul le moteur (js/engine.js)
   change l'état. Le mode Récit applique les événements du scénario par ce même moteur. */
(function (racine) {
  'use strict';
  var FQ = racine.FQ, D = racine.FQ_DATA, V = racine.FQ_VUE, C = racine.FQ_CARTE, E = racine.FQ_ECRANS, DG = racine.FQ_DIALOGUES;
  var H = E.outils, esc = V.esc, picto = V.picto, doc = racine.document;
  var CLE = 'fq-option-1-equipage';
  var ECRANS = [['pont', 'Le Pont'], ['poste', 'Mon poste'], ['manoeuvres', 'Manœuvres'], ['livre', 'Livre de bord'], ['carre', 'Le Carré'], ['carte', 'La Carte'], ['armement', 'L\u2019Armement']];
  var NOMS_ECRANS = ECRANS.map(function (e) { return e[0]; });

  var ui = {
    mode: 'recit', pas: 1, etat: null, acteur: null, ecran: 'pont',
    pointDuSoir: false, temps: 1, tempsDebut: 0, notes: {}, propositions: [], traverseeVue: null, adulteACote: false, voileLeve: false,
    dialog: null, bande: null, legende: true, legendeReduite: false, legendeAuto: false, regie: true, pile: [], treve: null, tAvant: null, ouvreur: null, accueil: false
  };
  var minuteries = { bande: null, seconde: null };

  /* ------------------------------------------------------------------ mémoire locale (facultative) */
  function sauver() {
    try {
      racine.localStorage.setItem(CLE, JSON.stringify({ v: 1, mode: ui.mode, pas: ui.pas, acteur: ui.acteur, ecran: ui.ecran,
        etat: ui.mode === 'libre' ? ui.etat : null }));
    } catch (x) { /* sans mémoire locale, tout marche quand même */ }
  }
  function charger() {
    try {
      var brut = racine.localStorage.getItem(CLE);
      if (!brut) { return null; }
      var s = JSON.parse(brut);
      return s && s.v === 1 ? s : null;
    } catch (x) { return null; }
  }
  function oublier() { try { racine.localStorage.removeItem(CLE); } catch (x) { /* rien */ } }

  /* ------------------------------------------------------------------ contexte et petits outils */
  function contexte() {
    return { etat: ui.etat, vue: FQ.vue(ui.etat), ui: ui, acteur: ui.acteur ? FQ.membre(ui.etat, ui.acteur) : null };
  }
  function dire(texte, genre) {
    ui.bande = { texte: texte, genre: genre || 'annonce' };
    racine.clearTimeout(minuteries.bande);
    minuteries.bande = racine.setTimeout(function () { ui.bande = null; rendreCouches(); }, genre === 'refus' ? 4000 : 5000);
    rendreCouches();
  }
  function refuser(texte) { dire(texte, 'refus'); }
  function parametreBateau() { return { t: C.parametre(ui.etat), traversee: ui.etat.traversee.numero, famille: ui.etat.famille }; }
  function allerA(ecran) {
    if (NOMS_ECRANS.indexOf(ecran) === -1) { ecran = 'pont'; }
    ui.ecran = ecran;
    if (racine.location.hash !== '#' + ecran) {
      try { racine.history.replaceState(null, '', '#' + ecran); } catch (x) { racine.location.hash = '#' + ecran; }
    }
  }
  function annoncesDe(avant, apres) {
    var n0 = avant ? avant.prochainNumero : apres.prochainNumero, texte = null;
    apres.journal.forEach(function (l) {
      if (l.n < n0) { return; }
      if (l.type === 'escale' && (l.action === 'en_vue' || l.action === 'arrivee')) { texte = FQ.phraseLigne(apres, l).texte; }
      if (l.type === 'taille') { texte = texte || FQ.phraseLigne(apres, l).texte; }
    });
    if (avant && avant.mode !== 'mouillage' && apres.mode === 'mouillage') {
      texte = apres.navire.mouillage && apres.navire.mouillage.motif === 'equipage_reduit'
        ? apres.bateau.nom + ' est au mouillage : l\u2019équipage n\u2019est pas au complet. Rien n\u2019est perdu.'
        : 'Trois soirs sans point du soir : ' + apres.bateau.nom + ' est au mouillage. Rien n\u2019est perdu.';
    }
    if (avant && !avant.navire.aLaCape && apres.navire.aLaCape) { texte = 'Trois brèches ouvertes : le bateau se met à la cape. Les milles attendent.'; }
    if (avant && avant.navire.aLaCape && !apres.navire.aLaCape) { texte = texte || 'Le bateau repart : les milles en attente sont crédités.'; }
    return texte;
  }

  /* ------------------------------------------------------------------ le moteur, seul à écrire */
  function emettre(evenements, options) {
    var o = options || {}, evs = Array.isArray(evenements) ? evenements : [evenements];
    var etat = ui.etat;
    for (var i = 0; i < evs.length; i++) {
      var r = FQ.appliquer(etat, evs[i]);
      if (r.erreur) { refuser(r.erreur.message); return false; }
      etat = r.etat;
    }
    var avant = ui.etat, etaitRecit = ui.mode === 'recit';
    if (etaitRecit) { ui.mode = 'libre'; ui.pile = []; }
    ui.pile.push({ etat: avant, acteur: ui.acteur });
    if (ui.pile.length > 60) { ui.pile.shift(); }
    ui.etat = etat;
    if (ui.acteur && !FQ.membre(etat, ui.acteur)) { ui.acteur = null; }
    var texte = o.annonce || annoncesDe(avant, etat);
    if (!texte) {       /* un pouvoir, une permission, un pavillon : on redit la ligne du Livre, pour que le geste se voie */
      etat.journal.forEach(function (l) {
        if (l.n >= avant.prochainNumero && !texte && (l.type === 'pouvoir' || l.type === 'permission' || l.type === 'pavillon' || l.type === 'reparation')) {
          var ph = FQ.phraseLigne(etat, l); texte = ph.texte + (ph.effet ? ' (' + ph.effet + ')' : '');
        }
      });
    }
    if (!texte && ui.bande && ui.bande.genre === 'refus') { ui.bande = null; }       /* un refus ne survit pas au geste réussi qui le suit */
    sauver();
    rendre();
    if (texte) { dire(texte); }
    else if (etaitRecit) { dire('Mode Libre : vous jouez à partir du pas ' + ui.pas + ' du récit. « Récit », dans la régie, y revient.'); }
    return true;
  }

  /* ------------------------------------------------------------------ Récit et Libre */
  function allerAuPas(n, sansAnnonce) {
    n = Math.max(1, Math.min(D.recit.length, n));
    var pas = D.recit[n - 1], avant = ui.mode === 'recit' && ui.etat && Math.abs(n - ui.pas) === 1 ? ui.etat : null;
    var r = FQ.etatDuPas(n);
    ui.mode = 'recit'; ui.pas = n; ui.etat = r.etat; ui.pile = [];
    ui.acteur = pas.acteur || null;
    ui.pointDuSoir = pas.sous === 'point_du_soir';
    ui.temps = pas.sous && pas.sous.indexOf('temps:') === 0 ? +pas.sous.slice(6) : 1;
    ui.tempsDebut = Date.now();
    ui.notes = {}; ui.propositions = []; ui.traverseeVue = null; ui.voileLeve = true; ui.dialog = null; ui.treve = null; ui.legende = true;
    if (ui.legendeAuto) { ui.legendeReduite = false; ui.legendeAuto = false; }      /* repliée d'elle-même au défilement : elle se rouvre au pas suivant */
    allerA(pas.ecran);
    sauver();
    rendre();
    var texte = !sansAnnonce && avant && n > 1 ? annoncesDe(FQ.etatAvantLePas(n), r.etat) : null;
    if (texte) { dire(texte); } else if (ui.bande) { ui.bande = null; rendreCouches(); }
    var ecran = doc.getElementById('ecran');
    if (ecran) { ecran.scrollTop = 0; }
    racine.scrollTo(0, 0);
  }
  function passerEnLibre() {
    if (ui.mode === 'libre') { return; }
    ui.mode = 'libre'; ui.pile = []; ui.voileLeve = false;
    sauver(); rendre();
    dire('Mode Libre : touchez un portrait et jouez. Les refus du moteur s\u2019expliquent ici même.');
  }
  function jourSuivant(nombre) {
    var etat = ui.etat, avant = ui.etat, n = 0;
    do {
      var r = FQ.appliquer(etat, { type: 'passer_au_jour_suivant' });
      if (r.erreur) { refuser(r.erreur.message); break; }
      etat = r.etat; n++;
    } while (nombre === 'semaine' && FQ.jourSemaine(etat.date) !== 0 && n < 7);
    if (etat === avant) { return; }
    ui.pile.push({ etat: avant, acteur: ui.acteur });
    ui.etat = etat; ui.pointDuSoir = false; ui.voileLeve = false; ui.temps = 1; ui.notes = {}; ui.propositions = [];
    var texte = annoncesDe(avant, etat);
    if (!texte && etat.mode === 'navigation' && etat.effacement <= 3 && etat.navire.joursSansPoint > 0) {
      texte = 'Journée passée sans point du soir : ' + etat.navire.joursSansPoint + ' sur 3 avant le mouillage.';
    }
    if (!texte && FQ.jourSemaine(etat.date) === 0 && etat.mode === 'navigation') { texte = 'Semaine ' + etat.semaine.numero + '. ' + H.prenom(etat, etat.semaine.bosco) + ' est Bosco.'; }
    sauver(); rendre();
    if (texte) { dire(texte); }
  }
  function defaire() {
    var p = ui.pile.pop();
    if (!p) { return; }
    ui.etat = p.etat; ui.acteur = p.acteur; ui.dialog = null;
    sauver(); rendre();
  }
  function reinitialiser() {
    oublier();
    ui.regie = true;
    allerAuPas(1, true);
  }
  function chargerFamille(nom) {
    var avant = ui.etat;
    ui.mode = 'libre'; ui.pile = [{ etat: avant, acteur: ui.acteur }];
    ui.etat = FQ.creerEtat(D.familles[nom]);
    ui.acteur = null; ui.pointDuSoir = false; ui.temps = 1; ui.adulteACote = false; ui.tAvant = null;
    allerA('pont');
    sauver(); rendre();
    dire(nom === 'garnier' ? 'Le Poulpe, au soir de son armement. Mode Libre : « Jour suivant » ouvre le premier lundi.' : 'Le Narval, au soir de son armement, en mode Libre.');
  }

  /* ------------------------------------------------------------------ rendu */
  function dateRegie(d) {
    return D.joursCourts[FQ.jourSemaine(d)] + ' ' + FQ.dateCourte(d) + ' ' + d.slice(0, 4);
  }
  function rendreBord(ctx) {
    var etat = ctx.etat, v = ctx.vue, t = etat.traversee, sous;
    if (etat.mode === 'desarme') { sous = 'désarmé — mode journal'; }
    else if (etat.effacement >= 5) { sous = 'semaine ' + v.semaineSurSix + ' sur ' + (t.route.length - 1); }
    else { sous = 'étape ' + v.etapeSurSix + ' sur ' + (t.route.length - 1); }
    var s = '<div class="bord-gauche"><p class="bord-bateau"><a href="#pont"><em>' + esc(etat.bateau.nom) + '</em></a></p><p class="bord-route">' + esc(t.route[0].nom) + ' → ' + esc(t.route[t.route.length - 1].nom) + ' · ' + sous + '</p></div>';
    s += '<p class="bord-date"><span class="bord-date-longue">' + esc(FQ.dateLongue(etat.date)) + '</span><span class="bord-date-courte">' + esc(D.joursCourts[FQ.jourSemaine(etat.date)] + ' ' + FQ.dateCourte(etat.date)) + '</span></p>';
    s += '<div class="bord-droite"><p class="bord-bosco">' + picto('sifflet', 18) + '<span>Bosco : ' + esc(H.prenom(etat, etat.semaine.bosco)) + '</span></p><div class="bord-portraits" role="group" aria-label="Qui tient la tablette">' +
      etat.membres.map(function (m) {
        var absent = !FQ.estPresent(etat, m.id), acteur = ui.acteur === m.id;
        return '<button type="button" class="portrait portrait--bord' + (acteur ? ' est-choisi' : '') + '" data-action="acteur" data-arg="' + m.id + '" data-arg2="poste" aria-pressed="' + acteur + '" title="' +
          esc(m.prenom + (absent ? ', en déplacement' : '')) + '">' + V.medaillon(m, 40, { absent: absent, acteur: acteur }) + '<span class="portrait-nom">' + esc(m.prenom) + '</span></button>';
      }).join('') + '</div></div>';
    doc.getElementById('bord').innerHTML = s;
  }
  function rendreRail(ctx) {
    var desarme = ctx.etat.mode === 'desarme';
    doc.getElementById('rail').innerHTML = '<ul>' + ECRANS.filter(function (e) { return !desarme || e[0] === 'livre' || e[0] === 'carte'; }).map(function (e) {
      var nom = e[1];
      return '<li><a href="#' + e[0] + '" class="rail-lien' + (ui.ecran === e[0] ? ' est-courant' : '') + '"' + (ui.ecran === e[0] ? ' aria-current="page"' : '') + '>' + picto(e[0], 26) + '<span>' + esc(nom) + '</span></a></li>';
    }).join('') + '</ul>';
    /* téléphone : le rail est une bande qui défile ; l'onglet courant doit rester en vue */
    var rail = doc.getElementById('rail'), courant = rail.querySelector('.est-courant');
    if (courant && rail.scrollWidth > rail.clientWidth + 1) { rail.scrollLeft = Math.max(0, courant.offsetLeft - (rail.clientWidth - courant.offsetWidth) / 2); }
  }
  function rendreEcran(ctx) {
    var etat = ctx.etat, zone = doc.getElementById('ecran');
    var html = (E[ui.ecran] || E.pont)(ctx);
    if (ctx.vue.tabletteDort && !ui.voileLeve && ui.ecran !== 'armement' && etat.mode === 'navigation') {
      html = '<div class="voile"><div class="voile-cadre">' + picto('lune', 44) + '<p class="voile-texte">La tablette dort. Tout se joue sur le liège et les cartons. À dimanche.</p>' +
        H.btn('Regarder quand même', 'voile_lever', null, { classe: 'btn--discret' }) + '<p class="simule">Ce bouton n\u2019existe que dans le démonstrateur.</p></div></div>';
    }
    zone.innerHTML = html;
    zone.className = 'ecran ecran--' + ui.ecran;
  }
  /* espaces insécables de la typographie française : pas de « : » ni de « ? » en début de ligne */
  function typo(t) {
    return String(t).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(^|\s)— /g, '$1—\u00a0')
      .replace(/(\d) (\d{3})(?!\d)/g, '$1\u202f$2').replace(/(\d) (h|min|ans|milles|Souffle)\b/g, '$1\u00a0$2').replace(/\bh (\d)/g, 'h\u00a0$1');
  }
  function rendreLegende() {
    var zone = doc.getElementById('legende'), pas = D.recit[ui.pas - 1];
    if (ui.mode !== 'recit' || !ui.legende || !pas) { zone.innerHTML = ''; zone.hidden = true; return; }
    zone.hidden = false;
    /* Sur un petit écran la légende se replie sur une ligne (son titre et le début du texte) : un bouton,
       ou le premier défilement de l'écran. Sur tablette, ce bouton n'est pas affiché. */
    var reduite = !!ui.legendeReduite;
    zone.className = 'legende' + (reduite ? ' legende--reduite' : '');
    zone.innerHTML = '<div class="legende-corps" data-action="legende_corps"><p class="legende-titre">' + esc(typo(pas.titre)) + '</p><p class="legende-texte">' + esc(typo(pas.legende)) + '</p>' +
      (pas.replique ? '<p class="legende-replique">' + esc(typo(pas.replique)) + '</p>' : '') + '</div>' +
      '<div class="legende-outils"><button type="button" class="legende-plier" data-action="legende_plier" aria-expanded="' + !reduite + '" aria-label="' +
      (reduite ? 'Déplier la légende' : 'Replier la légende') + '"><svg class="picto" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (reduite ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg></button>' +
      '<button type="button" class="legende-fermer" data-action="legende_fermer" aria-label="Fermer la légende">' + picto('croix', 18) + '</button></div>';
  }
  function petitEcran() { return !!(racine.matchMedia && racine.matchMedia('(max-width: 700px)').matches); }
  function replierLegendeAuDefilement() {
    if (ui.mode !== 'recit' || !ui.legende || ui.legendeReduite || !petitEcran()) { return; }
    ui.legendeReduite = true; ui.legendeAuto = true; rendreLegende(); mesurerBas();
  }
  function rendreRegie() {
    var zone = doc.getElementById('regie'), etat = ui.etat, recit = ui.mode === 'recit';
    if (!ui.regie) {
      zone.className = 'regie regie--repliee';
      zone.innerHTML = '<button type="button" class="regie-pastille" data-action="regie_plier" aria-expanded="false">Régie</button>';
      return;
    }
    zone.className = 'regie ' + (recit ? 'regie--recit' : 'regie--libre');
    var s = '<span class="regie-qui"><span class="regie-label">Démonstrateur — famille fictive</span><span class="regie-date">' + esc(dateRegie(etat.date)) + '</span></span>';
    s += '<span class="regie-groupe" role="group" aria-label="Mode"><button type="button" class="regie-btn" data-action="regie_mode" data-arg="recit" aria-pressed="' + recit + '">Récit</button>' +
      '<button type="button" class="regie-btn" data-action="regie_mode" data-arg="libre" aria-pressed="' + !recit + '">Libre</button></span>';
    if (recit) {
      s += '<button type="button" class="regie-btn" data-action="regie_prec"' + (ui.pas <= 1 ? ' disabled' : '') + '>◀ Précédent</button><span class="regie-pas" aria-live="polite">' + ui.pas + ' / ' + D.recit.length + '</span>' +
        '<button type="button" class="regie-btn regie-btn--suivant" data-action="regie_suiv"' + (ui.pas >= D.recit.length ? ' disabled' : '') + '>Suivant ▶</button>';
    }
    s += '<label class="hors-ecran" for="regie-aller">Aller à</label><select id="regie-aller" class="regie-select" data-action="regie_aller"><option value="">Aller à…</option>' +
      D.allerA.map(function (a) { return '<option value="' + a.pas + '">' + esc(a.libelle) + '</option>'; }).join('') + '</select>';
    if (!recit) {
      s += '<button type="button" class="regie-btn" data-action="regie_defaire"' + (ui.pile.length ? '' : ' disabled') + '>◀ Défaire</button>' +
        '<button type="button" class="regie-btn" data-action="regie_jour">Jour suivant</button><button type="button" class="regie-btn" data-action="regie_semaine">Semaine suivante</button>';
    } else if (!ui.legende) { s += '<button type="button" class="regie-btn" data-action="legende_ouvrir">Légende</button>'; }
    s += '<button type="button" class="regie-btn" data-action="dialogue" data-arg="reinitialiser">Réinitialiser</button>';
    s += '<button type="button" class="regie-btn regie-plier" data-action="regie_plier" aria-expanded="true" aria-label="Replier la régie">▾</button>';
    zone.innerHTML = s;
  }
  function rendreCouches() {
    var zone = doc.getElementById('couches'), s = '', ctx = contexte();
    if (ui.treve) {
      s += '<div class="treve" role="dialog" aria-modal="true" aria-label="Trêve"><div class="treve-cadre">' + picto('lune', 56) + '<p class="treve-titre">Trêve.</p>' +
        '<p class="treve-texte">Cinq minutes, chacun de son côté, parents compris.</p><p class="treve-reste" id="treve-reste">5:00</p>' +
        H.btn('Finir la trêve', 'treve_fin', null, { classe: 'btn--clair' }) + '<p class="treve-note">Rien n\u2019est écrit au Livre.</p></div></div>';
    }
    if (ui.dialog) {
      var d = ui.dialog, def = DG[d.type];
      var titre = typeof def.titre === 'function' ? def.titre(d, ctx) : def.titre;
      var libelle = typeof def.libelle === 'function' ? def.libelle(d, ctx) : def.libelle;
      s += '<div class="fond-dialogue" data-action="dialogue_fond"><div class="dialogue' + (def.large ? ' dialogue--large' : '') + '" role="dialog" aria-modal="true" aria-labelledby="dialogue-titre" tabindex="-1" id="dialogue">' +
        '<header class="dialogue-tete"><h2 id="dialogue-titre">' + esc(titre) + '</h2><button type="button" class="dialogue-fermer" data-action="fermer" aria-label="Fermer">' + picto('croix', 20) + '</button></header>' +
        '<div class="dialogue-corps">' + def.corps(d, ctx) + (d.manque ? '<p class="dialogue-manque" role="alert">' + esc(d.manque) + '</p>' : '') + '</div>' +
        '<footer class="dialogue-pied">' + H.btn(def.sansValider ? 'Fermer' : 'Annuler', 'fermer') + (def.sansValider ? '' : H.btn(esc(libelle || 'Valider'), 'valider', null, { classe: 'btn--principal' })) + '</footer></div></div>';
    }
    if (ui.accueil && !ui.dialog && !ui.treve) {
      s += '<div class="accueil-fond" data-action="accueil_fond"><div class="accueil" role="dialog" aria-modal="true" aria-labelledby="accueil-titre" tabindex="-1" id="accueil">' +
        '<p class="accueil-sur">Démonstrateur — famille fictive</p><h2 id="accueil-titre">L\u2019Équipage</h2>' +
        '<p class="accueil-pari">Une famille, un voilier, une carte marine. Chez les Morel, la maison devient <em>Le Narval</em>\u00a0: chacun, parent ou enfant, y tient un rôle dont les pouvoirs ne servent qu\u2019aux autres, et chaque coup de main fait avancer le bateau de tous vers une escale que l\u2019on fête ensemble. Aucun total par marin, aucun classement.</p>' +
        '<p class="accueil-qui">À bord\u00a0: Claire et Julien, les parents\u00a0; Hugo, 11\u00a0ans\u00a0; Sacha, 8\u00a0ans.</p>' +
        '<ul class="accueil-gestes"><li><strong>Suivant\u00a0▶</strong>, dans la barre sombre du bas, raconte leur année pas à pas\u00a0: l\u2019écran change tout seul, la légende dit ce qui se passe.</li>' +
        '<li><strong>Libre</strong> vous laisse jouer\u00a0: touchez un portrait, en haut à droite, pour agir à la place d\u2019un marin.</li></ul>' +
        '<div class="accueil-pied">' + H.btn('Jouer librement', 'accueil_libre') + H.btn('Suivre le récit', 'accueil_recit', null, { classe: 'btn--principal' }) + '</div></div></div>';
    }
    if (ui.bande) { s += '<div class="bande bande--' + ui.bande.genre + '" role="' + (ui.bande.genre === 'refus' ? 'alert' : 'status') + '">' + picto(ui.bande.genre === 'refus' ? 'croix' : 'point', 18) + '<p>' + esc(ui.bande.texte) + '</p></div>'; }
    zone.innerHTML = s;
    var app = doc.getElementById('app');
    if (app) { if (ui.dialog || ui.treve || ui.accueil) { app.setAttribute('inert', ''); } else { app.removeAttribute('inert'); } }
  }
  function cleFocus(el) {
    if (!el || !el.getAttribute) { return null; }
    if (el.id) { return '#' + el.id; }
    var a = el.getAttribute('data-action');
    if (!a) { return el.getAttribute('data-champ') ? '[data-champ="' + el.getAttribute('data-champ') + '"]' : null; }
    var sel = '[data-action="' + a + '"]';
    ['data-arg', 'data-arg2'].forEach(function (k) { if (el.getAttribute(k) !== null) { sel += '[' + k + '="' + String(el.getAttribute(k)).replace(/"/g, '\\"') + '"]'; } });
    return sel;
  }
  function mesurerBas() {
    var regie = doc.getElementById('regie'), legende = doc.getElementById('legende');
    var h = (ui.regie ? regie.offsetHeight : 0) + (legende.hidden ? 0 : legende.offsetHeight);
    doc.documentElement.style.setProperty('--bas', h + 'px');
    doc.documentElement.style.setProperty('--regie', (ui.regie ? regie.offsetHeight : 0) + 'px');
  }
  function rendre() {
    var cle = cleFocus(doc.activeElement), ctx = contexte();
    /* quel fanal vient de s'allumer (pour un seul fondu, sans clignotement des autres) */
    var sem = ui.etat.semaine, fa = ui.fanauxAvant;
    ui.fanalNeuf = null;
    if (fa && fa.numero === sem.numero && fa.famille === ui.etat.famille) {
      sem.fanaux.forEach(function (a, i) { if (a && !fa.fanaux[i]) { ui.fanalNeuf = i; } });
    }
    ui.fanauxAvant = { numero: sem.numero, famille: ui.etat.famille, fanaux: sem.fanaux.slice() };
    var zone = doc.getElementById('ecran'), defilement = zone ? zone.scrollTop : 0, memeEcran = zone && zone.getAttribute('data-ecran') === ui.ecran;
    doc.body.className = 'mode-' + ui.etat.mode + ' etape-' + ui.etat.effacement + (ui.mode === 'recit' ? ' en-recit' : ' en-libre');
    rendreBord(ctx); rendreRail(ctx); rendreEcran(ctx); rendreLegende(); rendreRegie(); rendreCouches();
    zone = doc.getElementById('ecran');
    zone.setAttribute('data-ecran', ui.ecran);
    if (memeEcran) { zone.scrollTop = defilement; } else { zone.scrollTop = 0; }
    mesurerBas();
    /* le bateau glisse de son ancienne position à la nouvelle */
    var maintenant = parametreBateau(), svgs = zone.querySelectorAll('svg.carte-marine');
    var depuis = ui.tAvant && ui.tAvant.traversee === maintenant.traversee && ui.tAvant.famille === maintenant.famille ? ui.tAvant.t : null;
    for (var i = 0; i < svgs.length; i++) { C.glisser(svgs[i], ui.etat, i === 0 ? depuis : null); }
    ui.tAvant = maintenant;
    if (ui.dialog) { var dlg = doc.getElementById('dialogue'), cible = cle && dlg ? dlg.querySelector(cle) : null; (cible || dlg).focus(); }
    else if (cle) { try { var el = doc.querySelector(cle); if (el && el.focus) { el.focus({ preventScroll: true }); } } catch (x) { /* sélecteur impossible : tant pis */ } }
    doc.title = 'L\u2019Équipage — ' + (ECRANS.filter(function (e) { return e[0] === ui.ecran; })[0] || ECRANS[0])[1] + ' — démonstrateur';
  }

  /* ------------------------------------------------------------------ dialogues */
  function ouvrirDialogue(type, arg, plus) {
    var def = DG[type];
    if (!def) { return; }
    var ctx = contexte();
    var sansActeur = { breche: 1, reparer: 1, sablier: 1, pourquoi: 1, sillage: 1, liege: 1, livre_imprime: 1, reinitialiser: 1, regle: 1, alleger: 1, desarmer: 1, carte_blanche: 1, merci: 1, ligne: 1 };
    if (!ctx.acteur && !sansActeur[type]) { refuser('Touche d\u2019abord ton portrait.'); return; }
    ui.dialog = { type: type, arg: arg, champs: {}, manque: null };
    for (var k in (plus || {})) { ui.dialog[k] = plus[k]; }
    if (def.ouvrir) { def.ouvrir(ui.dialog, ctx); }
    rendreCouches();
    var dlg = doc.getElementById('dialogue');
    if (dlg) { dlg.focus(); }
  }
  function fermerDialogue() {
    var ouvreur = ui.ouvreur;
    ui.dialog = null; ui.ouvreur = null;
    rendreCouches();
    if (ouvreur) { try { var el = doc.querySelector(ouvreur); if (el) { el.focus({ preventScroll: true }); } } catch (x) { /* rien */ } }
  }
  function validerDialogue() {
    var d = ui.dialog, def = DG[d.type], ctx = contexte();
    if (def.special === 'reinitialiser') { ui.dialog = null; reinitialiser(); return; }
    var r = def.valider(d, ctx);
    if (typeof r === 'string') { d.manque = r; rendreCouches(); doc.getElementById('dialogue').focus(); return; }
    var copie = d;
    ui.dialog = null;
    var ok = emettre(r, {});
    if (!ok) { ui.dialog = copie; copie.manque = ui.bande ? ui.bande.texte : null; ui.bande = null; rendreCouches(); doc.getElementById('dialogue').focus(); return; }
    if (def.apres) { var t = def.apres(copie, contexte()); if (t) { dire(t); } }
  }

  /* ------------------------------------------------------------------ gestes */
  function acteurRequis() {
    if (!ui.acteur) { refuser('Touche d\u2019abord ton portrait.'); return null; }
    return FQ.membre(ui.etat, ui.acteur);
  }
  function boscoRequis(quoi) {
    var etat = ui.etat, b = FQ.vue(etat).boscoDuSoir;
    if (ui.acteur !== b) { refuser('C\u2019est au Bosco ' + quoi + ' : ' + H.prenom(etat, b) + '. Touche son portrait.'); return false; }
    return true;
  }
  function focusRegie() {
    var b = doc.querySelector('[data-action="regie_suiv"]') || doc.querySelector('[data-action="regie_mode"][aria-pressed="true"]');
    if (b && b.focus) { try { b.focus({ preventScroll: true }); } catch (x) { /* rien */ } }
  }
  function agir(action, arg, arg2, el) {
    var etat = ui.etat, m, v;
    if (ui.accueil && (action !== 'accueil_fond' || el === racine.__cibleDirecte)) { ui.accueil = false; rendreCouches(); }       /* tout geste referme l'accueil */
    switch (action) {
      case 'accueil_fond': break;
      case 'accueil_recit': focusRegie(); break;
      case 'accueil_libre': passerEnLibre(); focusRegie(); break;
      /* --- régie */
      case 'regie_mode': if (arg === 'recit') { allerAuPas(ui.pas, true); } else { passerEnLibre(); } break;
      case 'regie_prec': allerAuPas(ui.pas - 1); break;
      case 'regie_suiv': allerAuPas(ui.pas + 1); break;
      case 'regie_jour': jourSuivant(1); break;
      case 'regie_semaine': jourSuivant('semaine'); break;
      case 'regie_defaire': defaire(); break;
      case 'regie_plier': ui.regie = !ui.regie; rendreRegie(); rendreLegende(); mesurerBas(); break;
      case 'legende_fermer': ui.legende = false; rendreLegende(); rendreRegie(); mesurerBas(); break;
      case 'legende_plier': ui.legendeReduite = !ui.legendeReduite; ui.legendeAuto = false; rendreLegende(); mesurerBas();
        var lp = doc.querySelector('.legende-plier'); if (lp) { lp.focus(); } break;
      case 'legende_corps': if (ui.legendeReduite) { ui.legendeReduite = false; ui.legendeAuto = false; rendreLegende(); mesurerBas(); } break;
      case 'legende_ouvrir': ui.legende = true; ui.legendeReduite = false; ui.legendeAuto = false; rendreLegende(); rendreRegie(); mesurerBas(); break;
      /* --- navigation, acteur */
      case 'acteur':
        ui.acteur = arg; ui.notes = {};
        if (arg2 === 'poste') { allerA('poste'); }
        sauver(); rendre(); break;
      case 'aller': allerA(arg); rendre(); break;
      case 'adulte_a_cote': ui.adulteACote = true; rendre(); break;
      case 'voile_lever': ui.voileLeve = true; rendre(); break;
      case 'traversee_vue': ui.traverseeVue = +arg; ui.tAvant = null; rendre(); break;
      case 'point_du_soir': ui.pointDuSoir = true; allerA('livre'); rendre(); doc.getElementById('ecran').scrollTop = 0; break;
      case 'fil': ui.pointDuSoir = false; rendre(); break;
      /* --- poste et quart */
      case 'bloc': if ((m = acteurRequis())) { emettre({ type: 'declarer_bloc', par: m.id, bloc: arg }); } break;
      case 'fond': if ((m = acteurRequis())) { emettre({ type: 'declarer_manoeuvre', par: m.id, genre: 'fond', manoeuvre: FQ.fondDuJour(etat, m.id) }); } break;
      case 'report': if ((m = acteurRequis())) { emettre({ type: 'declarer_manoeuvre', par: m.id, genre: 'report', manoeuvre: arg }); } break;
      case 'laisser_filer':
        if ((m = acteurRequis())) {
          var f = D.manoeuvres[FQ.fondDuJour(etat, m.id)];
          emettre({ type: 'laisser_filer', par: m.id }, { annonce: H.maj(f.court) + ' ' + (f.accord === 'f' ? 'est orpheline' : (f.accord === 'mp' ? 'sont orphelins' : (f.accord === 'fp' ? 'sont orphelines' : 'est orphelin'))) + '. Qui ' + (f.accord === 'f' || f.accord === 'fp' ? 'la' : 'le') + ' prend marque une initiative.' });
        }
        break;
      case 'manoeuvre':
        if (etat.effacement >= 3) { dire('Tableau lu, sans saisie : rien à toucher à cette étape.'); break; }
        if (!(m = acteurRequis())) { break; }
        if (arg2 === 'sous_ta_taille') { dire('Sous ta taille : laisse-la aux plus petits.'); break; }
        v = FQ.vue(etat);
        if (arg2 === 'libre' && !m.adulte && v.quart[m.id].jour.etat === 'faite') { ouvrirDialogue('initiative_tableau', arg); break; }
        if (arg2 === 'orpheline') { agir('orpheline', arg); break; }
        emettre({ type: 'declarer_manoeuvre', par: m.id, genre: 'jour', manoeuvre: arg });
        break;
      case 'orpheline':
        if ((m = acteurRequis())) {
          emettre({ type: 'declarer_manoeuvre', par: m.id, genre: 'initiative', manoeuvre: arg },
            m.adulte ? { annonce: 'Pris, sans mille : les initiatives des adultes ne font pas avancer le bateau.' } : {});
        }
        break;
      case 'devoir': if ((m = acteurRequis())) { emettre({ type: 'declarer_devoir', par: m.id, role: arg }); } break;
      case 'permission':
        if ((m = acteurRequis())) {
          var pdef = D.permissions[arg];
          if (pdef.grasseMatinee || pdef.volontaire) { ouvrirDialogue('permission', arg); }
          else { emettre({ type: 'prendre_permission', par: m.id, permission: arg }); }
        }
        break;
      case 'brevet': if ((m = acteurRequis())) { emettre({ type: 'remettre_brevet', a: arg, par: m.id }); } break;
      /* --- le Pont */
      case 'tirer_meteo':
        if (etat.effacement <= 3 && !boscoRequis('de tirer la carte')) { break; }
        emettre({ type: 'tirer_meteo' });
        break;
      case 'fixer_meteo': emettre({ type: 'fixer_jour_meteo', jour: arg }); break;
      case 'declencher_meteo': if (boscoRequis('de donner le signal')) { emettre({ type: 'declencher_meteo' }); } break;
      case 'tenir_escale': emettre({ type: 'tenir_escale', point: arg }); break;
      case 'lever_ancre': emettre({ type: 'lever_l_ancre' }); break;
      case 'treve':
        ui.treve = { fin: Date.now() + 5 * 60 * 1000 }; rendreCouches();
        var fin = doc.querySelector('[data-action="treve_fin"]'); if (fin) { fin.focus(); }
        break;
      case 'treve_fin': ui.treve = null; rendreCouches(); break;
      /* --- le Livre */
      case 'ligne': ui.ouvreur = cleFocus(el); ouvrirDialogue('ligne', arg); break;
      case 'ligne_geste':
        if (!(m = acteurRequis())) { break; }
        ui.dialog = null;
        if (arg === 'annuler') { emettre({ type: 'annuler_ligne', ligne: +arg2, par: m.id }); }
        else if (arg === 'a_reprendre') { emettre({ type: 'dire_a_reprendre', par: m.id, ligne: +arg2 }); }
        else if (arg === 'a_voir') { emettre({ type: 'marquer_a_voir', par: m.id, ligne: +arg2 }); }
        else if (arg === 'fausse') { emettre({ type: 'constater_fausse_declaration', par: m.id, ligne: +arg2 }); }
        else if (arg === 'contresigner') { emettre({ type: 'contresigner', par: m.id, ligne: +arg2 }); }
        rendreCouches();
        break;
      case 'clore': if ((m = acteurRequis())) { emettre({ type: 'clore_point_du_soir', par: m.id }); } break;
      case 'verdict': emettre({ type: 'juger_journee', verdict: arg }); break;
      case 'imprimer': if (emettre({ type: 'imprimer_livre' })) { ouvrirDialogue('livre_imprime'); } break;
      /* --- le Carré */
      case 'ouvrir_carre':
        if (emettre({ type: 'ouvrir_carre' })) { ui.temps = FQ.vue(ui.etat).questionMouillage ? 0 : 1; ui.tempsDebut = Date.now(); rendre(); }
        break;
      case 'temps': ui.temps = +arg; ui.tempsDebut = Date.now(); rendre(); doc.getElementById('ecran').scrollTop = 0; break;
      case 'mouillage': emettre({ type: 'repondre_mouillage', reponse: arg }); break;
      case 'reporter_position': if ((m = acteurRequis())) { emettre({ type: 'reporter_position', par: m.id }); } break;
      case 'note': ui.notes[+arg] = +arg2; rendre(); break;
      case 'evaluer_postes':
        if ((m = acteurRequis())) {
          if ([0, 1, 2].some(function (i) { return !ui.notes[i]; })) { refuser('Cote tes trois blocs : tenu, à moitié ou pas tenu.'); break; }
          if (emettre({ type: 'evaluer_postes', par: m.id, notes: [ui.notes[0], ui.notes[1], ui.notes[2]] })) { ui.notes = {}; }
        }
        break;
      case 'juger_etape': emettre({ type: 'juger_etape', tenue: arg === 'oui' }); break;
      case 'trancher': emettre({ type: 'trancher_a_voir', aVoir: arg, decision: arg2 }); break;
      case 'cocher_defi': emettre({ type: 'cocher_defi' }); break;
      case 'cocher_cap': emettre({ type: 'cocher_cap', par: arg }); break;
      case 'choisir_fond': emettre({ type: 'choisir_fond', par: arg2, manoeuvre: arg }); break;
      case 'proposition':
        var i = ui.propositions.indexOf(arg);
        if (i >= 0) { ui.propositions.splice(i, 1); } else if (ui.propositions.length < 3) { ui.propositions.push(arg); } else { dire('Trois propositions, pas plus : retires-en une d\u2019abord.'); break; }
        rendre(); break;
      case 'proposer_escales':
        if ((m = acteurRequis())) { if (emettre({ type: 'proposer_escales', par: m.id, point: arg, propositions: ui.propositions.slice() })) { ui.propositions = []; } }
        break;
      case 'choisir_escale': emettre({ type: 'choisir_escale', point: arg, choix: arg2 }); break;
      case 'passer_le_sifflet': emettre({ type: 'passer_le_sifflet' }); break;
      /* --- la Carte, l'Armement */
      case 'sillage': ui.ouvreur = cleFocus(el); ouvrirDialogue('sillage', arg); break;
      case 'absence':
        if (!el.checked) { if (!emettre({ type: 'declarer_absence', qui: arg, du: arg2, au: arg2 })) { el.checked = true; } }
        break;
      case 'tableau': if (!emettre({ type: 'regler_tableau', manoeuvre: arg, actif: !!el.checked })) { el.checked = !el.checked; } break;
      case 'famille': chargerFamille(arg); break;
      /* --- dialogues */
      case 'dialogue':
        ui.ouvreur = cleFocus(el);
        if (arg === 'offrir') { ouvrirDialogue('permission', arg2, { offrir: true }); }
        else { ouvrirDialogue(arg, arg2); }
        break;
      case 'dialogue_fond': if (el === racine.__cibleDirecte) { fermerDialogue(); } break;
      case 'fermer': fermerDialogue(); break;
      case 'valider': validerDialogue(); break;
      case 'choix':
        if (ui.dialog) {
          ui.dialog.champs[arg] = ui.dialog.champs[arg] === arg2 && (arg === 'levee' || arg === 'signer') ? null : arg2;
          ui.dialog.manque = null; rendreCouches(); focusDans('[data-action="choix"][data-arg="' + arg + '"][data-arg2="' + arg2 + '"]');
        }
        break;
      case 'choix_multi':
        if (ui.dialog) {
          var liste = ui.dialog.champs[arg] = ui.dialog.champs[arg] || [], k = liste.indexOf(arg2);
          if (k >= 0) { liste.splice(k, 1); } else if (arg === 'marins' && liste.length >= 2) { liste.shift(); liste.push(arg2); } else { liste.push(arg2); }
          ui.dialog.manque = null; rendreCouches(); focusDans('[data-action="choix_multi"][data-arg="' + arg + '"][data-arg2="' + arg2.replace(/"/g, '\\"') + '"]');
        }
        break;
      case 'dictee':
        if (ui.dialog) {
          var ex = DG.exemples[arg2] || [], courant = ui.dialog.champs[arg], idx = (ex.indexOf(courant) + 1) % Math.max(1, ex.length);
          ui.dialog.champs[arg] = ex[idx] || courant; rendreCouches(); focusDans('[data-champ="' + arg + '"]');
        }
        break;
      default: break;
    }
  }
  function focusDans(selecteur) {
    var dlg = doc.getElementById('dialogue');
    try { var el = dlg && dlg.querySelector(selecteur); (el || dlg).focus(); } catch (x) { if (dlg) { dlg.focus(); } }
  }

  /* ------------------------------------------------------------------ écoute */
  function surClic(ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el) { return; }
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') { return; }     /* traités par « change » */
    if (el.getAttribute('aria-disabled') === 'true' && el.getAttribute('data-action') !== 'manoeuvre') { return; }
    racine.__cibleDirecte = ev.target;
    agir(el.getAttribute('data-action'), el.getAttribute('data-arg'), el.getAttribute('data-arg2'), el);
  }
  function surChangement(ev) {
    var el = ev.target;
    if (el.id === 'regie-aller') {
      var n = +el.value;
      if (!n) { return; }
      if (ui.mode === 'recit') { allerAuPas(n, true); }
      else {
        var avant = ui.etat, pas = D.recit[n - 1];
        ui.pile.push({ etat: avant, acteur: ui.acteur });
        ui.etat = FQ.etatDuPas(n).etat; ui.acteur = pas.acteur || null; ui.pointDuSoir = false; ui.temps = 1; ui.voileLeve = false; ui.tAvant = null;
        allerA(pas.ecran); sauver(); rendre();
        dire('Mode Libre, à partir de : ' + pas.titre + '.');
      }
      return;
    }
    if (el.getAttribute('data-champ') && ui.dialog) { ui.dialog.champs[el.getAttribute('data-champ')] = el.value; return; }
    if (el.getAttribute('data-action')) { agir(el.getAttribute('data-action'), el.getAttribute('data-arg'), el.getAttribute('data-arg2'), el); }
  }
  function surSaisie(ev) {
    var el = ev.target, champ = el.getAttribute && el.getAttribute('data-champ');
    if (!champ || !ui.dialog) { return; }
    ui.dialog.champs[champ] = el.value;
    if (el.getAttribute('data-vivant')) { var lu = doc.getElementById('sablier-lu'); if (lu) { lu.textContent = el.value + ' min'; } }
  }
  function surTouche(ev) {
    if (ev.key === 'Escape') {
      if (ui.dialog) { fermerDialogue(); ev.preventDefault(); } else if (ui.treve) { ui.treve = null; rendreCouches(); }
      else if (ui.accueil) { ui.accueil = false; rendreCouches(); focusRegie(); }
      return;
    }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.getAttribute && ev.target.getAttribute('role') === 'button' && ev.target.tagName !== 'BUTTON') {
      ev.preventDefault();
      agir(ev.target.getAttribute('data-action'), ev.target.getAttribute('data-arg'), ev.target.getAttribute('data-arg2'), ev.target);
    }
    if (ev.key === 'Tab' && ui.dialog) {
      var dlg = doc.getElementById('dialogue'), f = dlg.querySelectorAll('button, textarea, input, select, [tabindex="0"]');
      if (!f.length) { return; }
      if (ev.shiftKey && (doc.activeElement === f[0] || doc.activeElement === dlg)) { f[f.length - 1].focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && doc.activeElement === f[f.length - 1]) { f[0].focus(); ev.preventDefault(); }
    }
  }
  function surAncre() {
    var h = racine.location.hash.replace('#', '');
    if (NOMS_ECRANS.indexOf(h) === -1 || h === ui.ecran) { return; }
    ui.ecran = h; ui.pointDuSoir = false;
    sauver(); rendre();
    var ecran = doc.getElementById('ecran');
    if (ecran) { ecran.scrollTop = 0; ecran.focus({ preventScroll: true }); }
  }
  function chaqueSeconde() {
    var m = doc.getElementById('minuteur');
    if (m && ui.tempsDebut) {
      var s = Math.max(0, Math.floor((Date.now() - ui.tempsDebut) / 1000));
      m.textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    }
    var t = doc.getElementById('treve-reste');
    if (t && ui.treve) {
      var r = Math.max(0, Math.ceil((ui.treve.fin - Date.now()) / 1000));
      t.textContent = r > 0 ? Math.floor(r / 60) + ':' + ('0' + (r % 60)).slice(-2) : 'La trêve est finie.';
    }
  }

  function demarrer() {
    doc.addEventListener('click', surClic);
    doc.addEventListener('change', surChangement);
    doc.addEventListener('input', surSaisie);
    doc.addEventListener('keydown', surTouche);
    racine.addEventListener('hashchange', surAncre);
    racine.addEventListener('resize', mesurerBas);
    var ecranEl = doc.getElementById('ecran');
    ['touchmove', 'wheel'].forEach(function (nom) { ecranEl.addEventListener(nom, replierLegendeAuDefilement, { passive: true }); });
    minuteries.seconde = racine.setInterval(chaqueSeconde, 1000);
    var memoire = charger(), ancre = racine.location.hash.replace('#', '');
    if (memoire && memoire.mode === 'libre' && memoire.etat && memoire.etat.version === 1) {
      ui.mode = 'libre'; ui.pas = memoire.pas || 1; ui.etat = memoire.etat; ui.acteur = memoire.acteur || null;
      ui.ecran = NOMS_ECRANS.indexOf(ancre) >= 0 ? ancre : (memoire.ecran || 'pont');
      try { rendre(); return; } catch (x) { oublier(); }
    }
    ui.accueil = !(memoire && memoire.pas > 1);          /* première ouverture : dire ce que c'est et quoi toucher */
    allerAuPas(memoire && memoire.pas ? memoire.pas : 1, true);
    if (ui.accueil) { var acc = doc.getElementById('accueil'), prem = acc && acc.querySelector('.btn--principal'); if (prem) { prem.focus(); } }
    if (NOMS_ECRANS.indexOf(ancre) >= 0 && ancre !== ui.ecran && memoire) { ui.ecran = ancre; rendre(); }
  }
  racine.FQ_APP = { ui: ui, emettre: emettre, allerAuPas: allerAuPas, rendre: rendre };
  if (doc.readyState === 'loading') { doc.addEventListener('DOMContentLoaded', demarrer); } else { demarrer(); }
})(window);
