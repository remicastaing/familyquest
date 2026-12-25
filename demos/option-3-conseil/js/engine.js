/* Option 3 — Le Conseil. Moteur de règles.
   Fonctions pures : état + événement → nouvel état. Aucun accès au DOM, à l'horloge
   réelle, au hasard du système ni au stockage. Tout tirage passe par un générateur à graine.
   Spécification : docs/conception/realisation/option-3-dossier.md, section 4.
   Script classique : expose `FQ3Engine` dans le navigateur et `module.exports` sous Node. */
(function (racine) {
  'use strict';

  var D = (typeof module !== 'undefined' && module.exports) ? require('./data.js') : racine.FQ3Data;

  /* ------------------------------------------------------------------ */
  /* Outils                                                               */
  /* ------------------------------------------------------------------ */
  function clone(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
  /* Copie de travail : tout est cloné sauf le journal, traité comme une liste immuable. */
  function copie(etat) {
    var c = {};
    Object.keys(etat).forEach(function (k) { c[k] = k === 'journal' ? etat[k] : clone(etat[k]); });
    return c;
  }
  function versJour(iso) { var p = iso.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; }
  function versIso(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function plusJours(iso, n) { return versIso(versJour(iso) + n); }
  function ecart(a, b) { return versJour(b) - versJour(a); }
  function nomDuJour(iso) { return D.JOURS[new Date(versJour(iso) * 86400000).getUTCDay()]; }
  function membre(etat, id) { for (var i = 0; i < etat.membres.length; i++) if (etat.membres[i].id === id) return etat.membres[i]; return null; }
  function prenom(etat, id) { var m = membre(etat, id); return m ? m.prenom : id; }
  function de(nom) { return (/^[AEÉÈIÎOUYH]/i.test(nom) ? 'd\'' : 'de ') + nom; }
  function trouver(liste, id) { for (var i = 0; i < liste.length; i++) if (liste[i].id === id) return liste[i]; return null; }
  function vide(s) { return !s || !String(s).trim(); }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  /* Tirage rejouable : mulberry32 sur graine + tirages. Rend la valeur et le nouveau compteur. */
  function tirer(etat, n) {
    var r = mulberry32(etat.graine + etat.tirages)();
    return { valeur: Math.floor(r * n), tirages: etat.tirages + 1 };
  }
  function tirage(etat, n) { var t = tirer(etat, n); etat.tirages = t.tirages; return t.valeur; }

  /* ------------------------------------------------------------------ */
  /* Fonctions de lecture (dossier 4.2)                                   */
  /* ------------------------------------------------------------------ */
  function plancherSeuil(occasions) { return occasions <= 0 ? 0 : Math.max(1, Math.ceil(occasions / 2)); }
  function verdictRepere(encoches, seuil) {
    if (!seuil) return null;
    if (encoches >= seuil) return 'tenu';
    if (seuil > 1 && encoches >= Math.ceil(seuil / 2)) return 'a_moitie';
    return 'pas_tenu';
  }
  function apresPasOccasion(occasions, seuil) {
    var o = Math.max(0, occasions - 1);
    return { occasions: o, seuil: o === 0 ? 0 : Math.max(plancherSeuil(o), seuil - 1) };
  }
  function estAbsent(etat, id, date) {
    return etat.presence.absences.some(function (a) { return a.membre === id && a.du <= date && date <= a.au; });
  }
  function absence(etat, id, date) {
    return etat.presence.absences.filter(function (a) { return a.membre === id && a.du <= date && date <= a.au; })[0] || null;
  }
  function presents(etat, date) {
    return etat.membres.filter(function (m) { return !estAbsent(etat, m.id, date); }).map(function (m) { return m.id; });
  }
  function etapeIndex(etat) { return D.ORDRE_ETAPES.indexOf(etat.effacement.etape); }
  /* À partir de « Tablette retournée », seuls ceux qui le veulent gardent leurs encoches (A55). */
  function gardeEncoches(etat, id) {
    var i = etapeIndex(etat), m = membre(etat, id);
    if (i < 2) return true;
    if (i === 2) return !!(m && m.gardeSesEncoches);
    return false;
  }
  function phrase(eng) { return 'Quand ' + eng.quand + ', alors ' + eng.alors + '.'; }
  function engagementsDe(etat, id) {
    return etat.engagements.filter(function (e) { return e.membre === id && (e.statut === 'actif' || e.statut === 'sommeil'); });
  }
  /* La ligne d'encoches de la semaine : une case par jour nommé, à partir du jour de la clôture (A2). */
  function ligne(etat, eng) {
    var r = { cases: [], encoches: 0, occasions: 0, seuil: 0, repere: null };
    if (!eng || eng.mode !== 'compte' || !eng.ligne) return r;
    var occ = eng.jours.length, seuil = eng.seuil, i, d, m;
    for (i = 0; i < 7; i++) {
      d = plusJours(eng.ligne.debut, i);
      if (eng.jours.indexOf(nomDuJour(d)) === -1) continue;
      m = eng.ligne.marques[d] || null;
      r.cases.push({ date: d, jour: nomDuJour(d), marque: m, aujourdhui: d === etat.date, passe: d < etat.date });
      if (m === 'fait') r.encoches++;
      if (m === 'pas_occasion') { var ap = apresPasOccasion(occ, seuil); occ = ap.occasions; seuil = ap.seuil; }
    }
    r.occasions = occ; r.seuil = seuil; r.repere = verdictRepere(r.encoches, seuil);
    return r;
  }
  function peutMarquer(etat, id, eng, date) {
    if (!eng || eng.membre !== id || eng.statut !== 'actif' || eng.mode !== 'compte' || !eng.ligne) return false;
    if (date !== etat.date || !gardeEncoches(etat, id)) return false;
    return ligne(etat, eng).cases.some(function (c) { return c.date === date; });
  }
  function maxEngagements(etat) { return (etat.semaine >= 5 || (etat.semaine === 4 && !!etat.conseil)) ? 2 : 1; }

  /* Rôles selon l'effectif (A18), puis rôle à gestes (A19). */
  function distribuer(ordre, membres, sansGeste) {
    var n = ordre.length, roles = {};
    if (n < 2 || n > 5) return roles;
    if (n === 2) { roles = { presidence: ordre[0], hote: ordre[0], temps: ordre[1], scribe: ordre[1] }; }
    else if (n === 3) { roles = { presidence: ordre[0], temps: ordre[1], hote: ordre[1], scribe: ordre[2] }; }
    else { roles = { presidence: ordre[0], temps: ordre[1], scribe: ordre[2], hote: ordre[3] }; if (n === 5) roles.veilleur = ordre[4]; }
    ordre.forEach(function (id) {
      var m = trouver(membres, id);
      if (!m) return;
      var veut = m.gestes === 'toujours' || (m.gestes === 'garanti' && (sansGeste || []).indexOf(id) !== -1);
      if (!veut || roles.temps === id || roles.hote === id) return;
      var autre = roles.hote;
      Object.keys(roles).forEach(function (r) { if (roles[r] === id) roles[r] = '\u0000'; });
      Object.keys(roles).forEach(function (r) { if (roles[r] === autre) roles[r] = id; });
      Object.keys(roles).forEach(function (r) { if (roles[r] === '\u0000') roles[r] = autre; });
    });
    return roles;
  }
  function tourner(ordre, cran) {
    if (!ordre.length) return [];
    var k = ((cran % ordre.length) + ordre.length) % ordre.length;
    return ordre.slice(k).concat(ordre.slice(0, k));
  }
  function rolesDeLaSemaine(etat, date) {
    var jour = date || etat.prochainConseil || etat.date;
    var ordre = tourner(etat.roue.ordre, etat.roue.cran).filter(function (id) { return !estAbsent(etat, id, jour); });
    return distribuer(ordre, etat.membres, etat.roue.sansGesteLaSemaineDerniere);
  }
  function rolesDuMembre(roles, id) { return D.ORDRE_ROLES.filter(function (r) { return roles[r] === id; }); }
  function sansGeste(roles, ordre) { return ordre.filter(function (id) { return roles.temps !== id && roles.hote !== id; }); }
  /* Aperçu de la Roue sur plusieurs semaines, pour une famille quelconque (coin des adultes, tests). */
  function apercuRoue(membres, semaines, absents) {
    var ordre = membres.map(function (m) { return m.id; }), sg = [], res = [];
    for (var c = 0; c < semaines; c++) {
      var o = tourner(ordre, c).filter(function (id) { return (absents || []).indexOf(id) === -1; });
      var roles = distribuer(o, membres, sg);
      res.push(roles); sg = sansGeste(roles, o);
    }
    return res;
  }
  function aideAuPresident(etat) {
    var r = etat.reglages.aideAuPresident;
    if (r === 'toujours') return 'texte';
    if (r === 'jamais') return 'titres';
    if (etapeIndex(etat) > 1) return 'titres';
    return etat.membres.some(function (m) { return m.presidences < 2; }) ? 'texte' : 'titres';
  }
  function minutage(format, reglages) {
    var f = D.FORMATS[format], res = [];
    if (!f) return res;
    f.temps.forEach(function (t) {
      res.push({ temps: t[0], minutes: t[1] });
      if (t[0] === 'defi' && reglages && reglages.bougeotte && (format === 'ordinaire' || format === 'court')) res.push({ temps: 'bougeotte', minutes: 1, hors: true });
    });
    return res;
  }
  function dureeFormat(format) {
    return minutage(format, null).reduce(function (s, t) { return s + t.minutes; }, 0);
  }
  function aUnTempsSujets(format) { return format === 'ordinaire' || format === 'court'; }
  function formatDuJour(etat) {
    if ((etat.semaine > 0 && etat.semaine % 13 === 0) || etat.grandConseilDu) return 'grand';
    if (etat.effacement.etape === 'memoire') return null;
    return etat.reglages.formatParDefaut;
  }
  function joursAvantConseil(etat) { return etat.prochainConseil ? ecart(etat.date, etat.prochainConseil) : null; }
  function sujetsEnAttente(etat) { return etat.boite.filter(function (b) { return b.statut === 'en_attente' && b.type !== 'merci'; }); }
  function sujetsDe(etat, id) { return sujetsEnAttente(etat).filter(function (b) { return b.auteur === id; }); }
  function mercisEnAttente(etat) { return etat.boite.filter(function (b) { return b.statut === 'en_attente' && b.type === 'merci'; }); }
  function touche(papier, id) {
    return papier.auteur === id || (papier.auteurs || []).indexOf(id) !== -1 || (papier.concerne || []).indexOf(id) !== -1;
  }
  function ordreDuJourPropose(etat, format, presentsListe) {
    var f = format || etat.reglages.formatParDefaut;
    var pres = presentsListe || presents(etat, etat.date);
    var absents = etat.membres.map(function (m) { return m.id; }).filter(function (id) { return pres.indexOf(id) === -1; });
    var c = sujetsEnAttente(etat).filter(function (b) { return !absents.some(function (a) { return touche(b, a); }); });
    c = c.map(function (b, i) { return { b: b, i: i }; }).sort(function (x, y) {
      var a = x.b, b = y.b;
      if ((a.conseilsAttendus >= 2) !== (b.conseilsAttendus >= 2)) return a.conseilsAttendus >= 2 ? -1 : 1;
      if (!!a.prioritaire !== !!b.prioritaire) return a.prioritaire ? -1 : 1;
      if (a.deposeLe !== b.deposeLe) return a.deposeLe < b.deposeLe ? -1 : 1;
      return x.i - y.i;
    }).map(function (x) { return x.b; });
    if (f === 'eclair' || f === 'court_sujet') { c = c.filter(function (b) { return b.type === 'probleme'; }); return c.slice(0, 1).map(function (b) { return b.id; }); }
    if (!aUnTempsSujets(f)) return [];
    if (f === 'court') c = c.filter(function (b) { return b.type === 'demande'; });
    if (!c.length) return [];
    if (c[0].type === 'probleme') return [c[0].id];
    return c.filter(function (b) { return b.type === 'demande'; }).slice(0, f === 'court' ? 1 : 2).map(function (b) { return b.id; });
  }
  /* Toutes les permutations sans point fixe, dans un ordre stable. */
  function derangements(ids) {
    var res = [];
    (function rec(reste, acc) {
      if (acc.length === ids.length) { res.push(acc.slice()); return; }
      reste.forEach(function (x, i) {
        if (x === ids[acc.length]) return;
        acc.push(x); rec(reste.slice(0, i).concat(reste.slice(i + 1)), acc); acc.pop();
      });
    })(ids, []);
    return res;
  }
  /* Tirage des Guetteurs (A37). Rend le tirage et le nouveau compteur du générateur. */
  function guetteursTires(etat, liste) {
    var ids = liste || presents(etat, etat.date), res = {}, n = ids.length;
    if (n < 2) return { tirage: res, tirages: etat.tirages };
    if (n === 2) { res[ids[0]] = ids[1]; res[ids[1]] = ids[0]; return { tirage: res, tirages: etat.tirages }; }
    var tous = derangements(ids), avant = etat.guetteurs || {};
    var neufs = n >= 4 ? tous.filter(function (p) { return !p.some(function (cible, i) { return avant[ids[i]] === cible; }); }) : tous;
    if (!neufs.length) neufs = tous;
    var t = tirer(etat, neufs.length), choisi = neufs[t.valeur];
    ids.forEach(function (id, i) { res[id] = choisi[i]; });
    return { tirage: res, tirages: t.tirages };
  }
  function fantaisieDue(etat) {
    var f = etat.conseil ? etat.conseil.format : formatDuJour(etat);
    return etat.conseilsDepuisFantaisie >= 3 && aUnTempsSujets(f) && etapeIndex(etat) < 3;
  }
  function questionDuJour(date) {
    var n = ((ecart(D.J0, date) % 42) + 42) % 42;
    return { id: 'q' + (n < 9 ? '0' : '') + (n + 1), texte: D.QUESTIONS[n] };
  }
  function pointure(age) { return { parJour: age, parSemaine: 7 * age }; }
  function chargeHebdo(etat, id) {
    return etat.engagements.filter(function (e) { return e.membre === id && e.statut === 'actif' && e.famille === 'nous' && e.mode === 'compte'; })
      .reduce(function (s, e) { return s + (e.dureeMin || 0) * e.jours.length; }, 0);
  }
  function accordsDe(etat, id) {
    return etat.charte.accords.filter(function (a) { return a.enfants.indexOf(id) !== -1 && a.etats[id] && a.etats[id].statut !== 'clos'; });
  }
  /* La pesée (A57, dossier 5.5) : deux enfants côte à côte, et pour chaque différence sa raison écrite. */
  function pesee(etat, a, b) {
    function colonne(id) {
      var m = membre(etat, id);
      return {
        membre: id, age: m.age, pointure: pointure(m.age), charge: chargeHebdo(etat, id),
        engagements: engagementsDe(etat, id).map(function (e) { return { id: e.id, phrase: phrase(e), famille: e.famille }; }),
        accords: accordsDe(etat, id).map(function (x) { return { id: x.id, droit: x.droit }; })
      };
    }
    var differences = [];
    function raison(source) {
      var art = etat.charte.articlesDesAges.filter(function (g) { return g.couvre === source; })[0];
      return art ? { raison: art.raison, echeance: art.echeance, article: art.id } : { raison: null, echeance: null, article: null };
    }
    etat.charte.socle.forEach(function (k) {
      if (!k.differencie) return;
      var r = raison(k.id);
      differences.push({ source: k.id, texte: k.texte, pour: null, raison: r.raison, echeance: r.echeance });
    });
    etat.charte.accords.forEach(function (x) {
      var ea = x.enfants.indexOf(a) !== -1 && x.etats[a].statut !== 'clos', eb = x.enfants.indexOf(b) !== -1 && x.etats[b].statut !== 'clos';
      if (ea === eb) return;
      var r = raison(x.id), qui = ea ? a : b;
      differences.push({ source: x.id, texte: prenom(etat, qui) + ' : ' + x.droit, pour: qui, raison: r.raison, echeance: r.echeance });
    });
    return { colonnes: [colonne(a), colonne(b)], differences: differences };
  }
  /* Accord écrans (A47) : tout dépassement se rend minute pour minute. */
  function sessionEcran(accordEtat, cadre, minutes) {
    var dette = accordEtat.dette || 0;
    var permise = Math.max(0, cadre.dureeMin - dette);
    var depassement = Math.max(0, Math.floor(minutes) - permise);
    return { permise: permise, depassement: depassement, dette: Math.max(0, dette - cadre.dureeMin) + depassement };
  }
  function comptesInventaire(etat) {
    var c = {};
    etat.membres.forEach(function (m) { c[m.id] = 0; });
    Object.keys(etat.inventaire.cartes).forEach(function (k) { var t = etat.inventaire.cartes[k]; if (c[t] !== undefined) c[t]++; });
    return c;
  }
  function etapeProposee(etat) {
    var suivante = D.ORDRE_ETAPES[etapeIndex(etat) + 1];
    if (!suivante || etat.effacement.conseilsDeSuite < 3) return null;
    if (etat.semaine < D.ETAPES[suivante].semaine) return null;
    if (suivante === 'retournee' && etat.membres.some(function (m) { return m.presidences < 2; })) return null;
    return suivante;
  }
  function notificationDuJour(etat) {
    if (!etat.reglages.notification || joursAvantConseil(etat) !== 1 || etat.presence.vacances || etapeIndex(etat) > 2) return null;
    var n = sujetsEnAttente(etat).length;
    return 'Conseil demain' + (n ? ', ' + n + ' sujet' + (n > 1 ? 's' : '') : '');
  }
  function reglesActives(etat) {
    return etat.charte.regles.filter(function (r) { return r.statut === 'essai' || r.statut === 'adoptee' || r.statut === 'provisoire'; });
  }
  function parlerDabord(etat) { return reglesActives(etat).some(function (r) { return r.effet === 'parler_dabord'; }); }
  /* Date du conseil où une règle à l'essai sera revue. */
  function dateDeRevue(etat, regle) {
    var n = regle.revueAuConseilASujets - etat.conseilsASujets - 1;
    var base = etat.conseil ? etat.date : (etat.prochainConseil || etat.date);
    return plusJours(base, 7 * Math.max(0, n));
  }
  function revuesDues(etat) {
    return etat.charte.regles.filter(function (r) { return r.statut === 'essai' && r.revueAuConseilASujets <= etat.conseilsASujets + 1; });
  }
  function acquis(etat) { return etat.engagements.filter(function (e) { return e.statut === 'acquis'; }); }
  function confirmationsDues(etat) {
    var num = etat.conseil ? etat.conseil.numero : etat.conseilsTenus + 1;
    return acquis(etat).filter(function (e) { return !e.confirmation && e.questionAuConseil <= num; });
  }
  function heureEnSecondes(hhmm) { var p = hhmm.split(':'); return (+p[0]) * 3600 + (+p[1]) * 60; }
  function heureLisible(secondes) {
    var m = Math.floor(secondes / 60), h = Math.floor(m / 60) % 24, mm = m % 60;
    return h + ' h ' + (mm < 10 ? '0' : '') + mm;
  }
  function heureDuConseil(etat) { return etat.conseil ? heureLisible(etat.conseil.debutS + etat.conseil.ecouleS) : null; }
  function tempsCourant(etat) { return etat.conseil ? etat.conseil.tempsListe[etat.conseil.temps] : null; }
  function sujetCourant(etat) {
    var c = etat.conseil;
    if (!c) return null;
    for (var i = 0; i < c.ordreDuJour.length; i++) { var b = trouver(etat.boite, c.ordreDuJour[i]); if (b && b.statut === 'en_attente') return b; }
    return null;
  }
  /* Ordre de parole (A61). */
  function ordreDeParole(etat, genre) {
    var c = etat.conseil, places = etat.famille.places.filter(function (id) { return !c || c.presents.indexOf(id) !== -1; });
    if (!places.length) return [];
    var pres = c && c.roles.presidence, i0 = Math.max(0, places.indexOf(pres)), tour = places.slice(i0).concat(places.slice(0, i0));
    if (genre === 'mercis') return tour.slice(1).concat(tour.slice(0, 1));
    if (genre === 'besoins') {
      var enfants = places.filter(function (id) { return membre(etat, id).statut === 'enfant'; }).sort(function (a, b) { return membre(etat, a).age - membre(etat, b).age; });
      return enfants.concat(places.filter(function (id) { return membre(etat, id).statut !== 'enfant'; }));
    }
    for (var k = 0; k < tour.length; k++) if (membre(etat, tour[k]).statut === 'adulte') return tour.slice(k).concat(tour.slice(0, k));
    return tour;
  }
  /* Engagements dont le conseil ouvert attend un verdict : ceux qui avaient une ligne cette semaine. */
  function engagementsAuBilan(etat) {
    var c = etat.conseil;
    if (!c) return [];
    return etat.engagements.filter(function (e) {
      return e.statut === 'actif' && !!e.ligne && c.presents.indexOf(e.membre) !== -1;
    });
  }
  function sortieDue(etat, e) {
    var c = etat.conseil;
    return !!c && c.verdicts[e.id] === 'pas_tenu' && !c.sorties[e.id];
  }
  function cadet(etat) {
    return etat.membres.slice().sort(function (a, b) { return a.age - b.age; })[0];
  }
  function synthese(etat) {
    var d = etat.dimanches, n = function (s) { return d.filter(function (x) { return x.statut === s; }).length; };
    var tenus = d.filter(function (x) { return x.statut === 'tenu'; });
    return {
      tenus: tenus.length, minimaux: tenus.filter(function (x) { return x.format === 'minimal'; }).length,
      grands: tenus.filter(function (x) { return x.format === 'grand'; }).length,
      vacances: n('vacances'), sautes: n('saute'), horsEcran: n('hors_ecran')
    };
  }

  var M = {
    clone: clone, copie: copie, versJour: versJour, versIso: versIso, plusJours: plusJours, ecart: ecart, nomDuJour: nomDuJour,
    membre: membre, prenom: prenom, de: de, trouver: trouver, vide: vide, tirer: tirer, tirage: tirage,
    plancherSeuil: plancherSeuil, verdictRepere: verdictRepere, apresPasOccasion: apresPasOccasion,
    estAbsent: estAbsent, absence: absence, presents: presents, etapeIndex: etapeIndex, gardeEncoches: gardeEncoches,
    phrase: phrase, engagementsDe: engagementsDe, ligne: ligne, peutMarquer: peutMarquer, maxEngagements: maxEngagements,
    distribuer: distribuer, tourner: tourner, rolesDeLaSemaine: rolesDeLaSemaine, rolesDuMembre: rolesDuMembre, sansGeste: sansGeste,
    apercuRoue: apercuRoue, aideAuPresident: aideAuPresident, minutage: minutage, dureeFormat: dureeFormat, aUnTempsSujets: aUnTempsSujets,
    formatDuJour: formatDuJour, joursAvantConseil: joursAvantConseil, sujetsEnAttente: sujetsEnAttente, sujetsDe: sujetsDe,
    mercisEnAttente: mercisEnAttente, touche: touche, ordreDuJourPropose: ordreDuJourPropose, derangements: derangements,
    guetteursTires: guetteursTires, fantaisieDue: fantaisieDue, questionDuJour: questionDuJour, pointure: pointure,
    chargeHebdo: chargeHebdo, accordsDe: accordsDe, pesee: pesee, sessionEcran: sessionEcran, comptesInventaire: comptesInventaire,
    etapeProposee: etapeProposee, notificationDuJour: notificationDuJour, reglesActives: reglesActives, parlerDabord: parlerDabord,
    dateDeRevue: dateDeRevue, revuesDues: revuesDues, acquis: acquis, confirmationsDues: confirmationsDues,
    heureEnSecondes: heureEnSecondes, heureLisible: heureLisible, heureDuConseil: heureDuConseil, tempsCourant: tempsCourant,
    sujetCourant: sujetCourant, ordreDeParole: ordreDeParole, engagementsAuBilan: engagementsAuBilan, sortieDue: sortieDue,
    cadet: cadet, synthese: synthese
  };
  racine.FQ3Engine = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);

/* ====================================================================== */
/* Seconde partie : les événements (dossier 4.3), la clôture, les macros   */
/* du récit (4.4). Chaque gestionnaire vérifie toutes ses gardes avant de   */
/* toucher à l'état : un refus laisse l'état inchangé.                      */
/* ====================================================================== */
(function (racine) {
  'use strict';
  var D = (typeof module !== 'undefined' && module.exports) ? require('./data.js') : racine.FQ3Data;
  var M = racine.FQ3Engine;
  var H = {};

  var membre = M.membre, prenom = M.prenom, trouver = M.trouver, vide = M.vide, clone = M.clone;
  function adulte(etat, id) { var m = membre(etat, id); return !!m && m.statut === 'adulte'; }
  function eng(etat, id) { return trouver(etat.engagements, id); }
  function effet(ctx, type, plus) { var e = { type: type }; for (var k in (plus || {})) e[k] = plus[k]; ctx.effets.push(e); }
  function numeroLibre(etat, cle, prefixe, demande, liste) {
    if (demande) {
      var m = new RegExp('^' + prefixe + '(\\d+)$').exec(demande);
      if (m) etat.compteurs[cle] = Math.max(etat.compteurs[cle], +m[1]);
      return demande;
    }
    var id;
    do { etat.compteurs[cle]++; id = prefixe + etat.compteurs[cle]; } while (trouver(liste, id));
    return id;
  }
  function ouvrirLigne(etat, e, debut, semaine) {
    e.ligne = { semaine: semaine === undefined ? etat.semaine : semaine, debut: debut, occasions: e.mode === 'compte' ? e.jours.length : 0, seuil: e.mode === 'compte' ? e.seuil : 0, marques: {} };
  }
  function majLigne(etat, e) { var l = M.ligne(etat, e); e.ligne.occasions = l.occasions; e.ligne.seuil = l.seuil; }
  function marquerAbsences(etat) {
    etat.engagements.forEach(function (e) {
      if (e.statut !== 'actif' || e.mode !== 'compte' || !e.ligne || !M.estAbsent(etat, e.membre, etat.date)) return;
      var aCase = M.ligne(etat, e).cases.some(function (c) { return c.date === etat.date; });
      if (aCase && !e.ligne.marques[etat.date]) { e.ligne.marques[etat.date] = 'pas_occasion'; majLigne(etat, e); }
    });
  }
  function archiverLigne(etat, e, conseil, verdict, sortie) {
    var l = M.ligne(etat, e);
    e.historique.push({
      semaine: e.ligne.semaine, conseil: conseil, encoches: l.encoches, occasions: l.occasions, seuil: l.seuil,
      repere: e.mode === 'compte' && M.gardeEncoches(etat, e.membre) ? l.repere : null, verdict: verdict || 'non_dit', sortie: sortie || null
    });
  }
  function prochainCreneau(etat, apres, ecartMin) {
    for (var i = ecartMin; i < ecartMin + 8; i++) {
      var d = M.plusJours(apres, i);
      if (M.nomDuJour(d) === etat.famille.creneau.jour) return d;
    }
    return M.plusJours(apres, 7);
  }
  function creerDefi(spec) {
    var modele = spec.id ? trouver(D.DEFIS, spec.id) : null;
    var d = {
      id: spec.id || null, texte: spec.texte || (modele && modele.texte) || '', titre: spec.titre || null,
      mode: spec.mode || (modele && modele.mode) || 'cible', cible: 0, parJour: 1, compteur: 0, etapes: null,
      unite: (modele && modele.unite) || null, joursAvances: [], etapesAvancees: [], tenu: false, propositions: []
    };
    var etapes = spec.etapes || (modele && modele.etapes);
    if (d.mode === 'etapes') { d.etapes = etapes.map(function (t) { return { texte: t, faite: false }; }); d.cible = d.etapes.length; d.parJour = null; }
    else { d.cible = spec.cible || (modele && modele.cible); d.parJour = spec.parJour || (modele && modele.parJour) || 1; }
    return d;
  }
  function defiValide(spec) {
    if (spec.id) return trouver(D.DEFIS, spec.id) ? null : 'Ce Défi n\'est pas dans le catalogue.';
    if (vide(spec.texte)) return 'Un Défi se dit en une phrase.';
    if (spec.mode === 'etapes') return (spec.etapes && spec.etapes.length >= 3 && spec.etapes.length <= 5) ? null : 'Un Défi à étapes en compte trois à cinq.';
    return (spec.cible >= 3 && spec.cible <= 30) ? null : 'La cible d\'un Défi va de 3 à 30.';
  }
  function traiterSujet(etat, id, issue) {
    var b = id && trouver(etat.boite, id), c = etat.conseil;
    if (!b || b.statut !== 'en_attente') return;
    b.statut = 'traite'; b.issue = issue || null; b.traiteLe = etat.date;
    if (c) {
      b.traiteAuConseil = c.numero;
      c.traites.push({ sujet: b.id, titre: b.titre || b.texte, type: b.type, issue: issue, faits: c.faits, besoins: c.besoins, idees: c.idees });
      c.faits = null; c.besoins = []; c.idees = []; c.pas = 1;
    }
  }
  function decision(etat, texte) { if (etat.conseil && !vide(texte)) etat.conseil.decisions.push(texte); }

  /* ------------------------------------------------------------------ */
  /* Fondation et réglages                                                */
  /* ------------------------------------------------------------------ */
  H.socle_signer = function (etat, ev) {
    if (etat.charte.socle.length >= 7) return 'Le Socle a déjà sept règles : pour ajouter, on retire.';
    if (vide(ev.raison)) return 'Chaque règle du Socle porte sa raison.';
    var adultes = etat.membres.filter(function (m) { return m.statut === 'adulte'; });
    if (adultes.some(function (a) { return (ev.signataires || []).indexOf(a.id) === -1; })) return 'Une règle que tous les adultes ne signent pas n\'entre pas au Socle.';
    if (vide(ev.texte)) return 'Une règle du Socle s\'écrit en une phrase.';
    var id = ev.id || ('k' + (etat.charte.socle.length + 1) + 'x');
    if (trouver(etat.charte.socle, id)) return 'Cette règle est déjà au Socle.';
    etat.charte.socle.push({ id: id, modele: ev.modele || null, domaine: ev.domaine || 'autre', texte: ev.texte, raison: ev.raison, differencie: !!ev.differencie, signataires: ev.signataires.slice(), signeLe: etat.date });
  };
  H.socle_retirer = function (etat, ev) {
    if (!trouver(etat.charte.socle, ev.id)) return 'Cette règle n\'est pas au Socle.';
    etat.charte.socle = etat.charte.socle.filter(function (k) { return k.id !== ev.id; });
  };
  H.reglage_changer = function (etat, ev) {
    if (ev.membre) {
      var m = membre(etat, ev.membre);
      if (!m || ['gestes', 'gardeSesEncoches'].indexOf(ev.cle) === -1) return 'Ce réglage n\'existe pas.';
      m[ev.cle] = ev.valeur; return;
    }
    if (ev.cle === 'creneau') {
      etat.famille.creneau = { jour: ev.valeur.jour, heure: ev.valeur.heure };
      if (etat.prochainConseil) etat.prochainConseil = prochainCreneau(etat, etat.date, 1);
      return;
    }
    if (!(ev.cle in etat.reglages)) return 'Ce réglage n\'existe pas.';
    etat.reglages[ev.cle] = ev.valeur;
  };
  H.presence_declarer = function (etat, ev) {
    var du = ev.du, au = ev.au || ev.du;
    if (!membre(etat, ev.membre) || !du || au < du) return 'Cette absence est mal écrite.';
    if (ev.present) {
      var restes = [];
      etat.presence.absences.forEach(function (a) {
        if (a.membre !== ev.membre || a.au < du || a.du > au) { restes.push(a); return; }
        if (a.du < du) restes.push({ membre: a.membre, du: a.du, au: M.plusJours(du, -1), motif: a.motif });
        if (a.au > au) restes.push({ membre: a.membre, du: M.plusJours(au, 1), au: a.au, motif: a.motif });
      });
      etat.presence.absences = restes; return;
    }
    etat.presence.absences.push({ membre: ev.membre, du: du, au: au, motif: ev.motif || null });
    marquerAbsences(etat);
  };
  H.vacances_declarer = function (etat, ev) {
    if (!ev.jusquAu || ev.jusquAu <= etat.date) return 'La date de reprise doit être à venir.';
    etat.presence.vacances = { jusquAu: ev.jusquAu, depuis: etat.date };
    etat.engagements.forEach(function (e) { if (e.statut === 'actif') e.statut = 'sommeil'; });
    etat.effacement.questionEnAttente = false;
  };
  H.fondation_regler = function (etat, ev) {
    if (!etat.conseil || etat.conseil.format !== 'fondateur') return 'Cela se règle au conseil fondateur.';
    ['nomDuConseil', 'objetDeParole', 'motSignal'].forEach(function (k) { if (ev[k] !== undefined) etat.famille[k] = ev[k]; });
    if (ev.creneau) etat.famille.creneau = { jour: ev.creneau.jour, heure: ev.creneau.heure };
    Object.keys(ev.coins || {}).forEach(function (id) { var m = membre(etat, id); if (m) m.coin = ev.coins[id]; });
  };
  H.roue_tirer = function (etat, ev) {
    var ids = etat.membres.map(function (m) { return m.id; }), ordre = ev.ordre;
    if (ordre) { if (ordre.length !== ids.length || ids.some(function (i) { return ordre.indexOf(i) === -1; })) return 'La Roue porte chaque membre une fois.'; }
    else { ordre = []; var reste = ids.slice(); while (reste.length) ordre.push(reste.splice(M.tirage(etat, reste.length), 1)[0]); }
    etat.roue = { ordre: ordre.slice(), cran: 0, sansGesteLaSemaineDerniere: [] };
  };
  H.temps_doux_lister = function (etat, ev) {
    if (!ev.liste || ev.liste.length !== 10) return 'Il faut exactement dix temps doux.';
    etat.tempsDoux = ev.liste.slice();
  };
  H.temps_doux_remplacer = function (etat, ev) {
    var i = etat.tempsDoux.indexOf(ev.sort);
    if (i === -1) return 'Pour ajouter, on retire : choisis le jeu qui sort.';
    if (vide(ev.entre)) return 'Quel jeu entre dans la liste ?';
    etat.tempsDoux[i] = ev.entre;
  };
  H.inventaire_trier = function (etat, ev) {
    var manque = D.INVENTAIRE.some(function (c) { return !(ev.cartes || {})[c.id] && (ev.ecartees || []).indexOf(c.id) === -1; });
    if (manque) return 'Chaque carte gardée va à quelqu\'un : il en reste sans personne.';
    etat.inventaire.cartes = clone(ev.cartes); etat.inventaire.ecartees = ev.ecartees.slice();
    etat.inventaire.releves.push({ conseil: etat.conseil ? (etat.conseil.numero || 0) : etat.conseilsTenus, date: etat.date, comptes: M.comptesInventaire(etat) });
  };
  H.inventaire_deplacer = function (etat, ev) {
    if (!etat.inventaire.cartes[ev.carte]) return 'Cette carte n\'est pas dans le jeu de la famille.';
    if (!membre(etat, ev.vers)) return 'À qui va cette carte ?';
    etat.inventaire.cartes[ev.carte] = ev.vers;
  };
  H.inventaire_relever = function (etat) {
    etat.inventaire.releves.push({ conseil: etat.conseil ? etat.conseil.numero : etat.conseilsTenus, date: etat.date, comptes: M.comptesInventaire(etat) });
    if (etat.conseil) etat.conseil.saison.releve = true;
  };
  H.plan_de_route_dessiner = function (etat, ev) {
    var m = membre(etat, ev.membre), p = ev.pictos || [];
    if (!m) return 'Qui dessine son plan de route ?';
    if (p.length !== 0 && (p.length < 3 || p.length > 5)) return 'Un plan de route a trois à cinq étapes.';
    m.planDeRoute = p.slice();
  };
  function versCahier(etat) {
    etat.engagements.forEach(function (e) { if (e.statut === 'actif' || e.statut === 'sommeil') { e.statut = 'au_cahier'; e.ligne = null; } });
    etat.defi = null; etat.guetteurs = {};
  }
  H.etape_passer = function (etat, ev) {
    var i = D.ORDRE_ETAPES.indexOf(ev.etape), avant = M.etapeIndex(etat);
    if (i === -1) return 'Cette étape n\'existe pas.';
    if (etat.conseil) return 'On ne change pas d\'étape pendant un conseil.';
    etat.effacement.etape = ev.etape; etat.effacement.conseilsDeSuite = 0; etat.effacement.etapeProposee = null;
    if (i >= 3) versCahier(etat);
    else if (avant >= 3) {
      var debut = etat.debutSemaine || etat.date;
      etat.engagements.forEach(function (e) { if (e.statut === 'au_cahier') { e.statut = 'actif'; ouvrirLigne(etat, e, debut); } });
    }
  };
  H.reprise_repondre = function (etat, ev, ctx) {
    if (!etat.effacement.questionEnAttente) return 'La question n\'est pas posée.';
    if (['reprendre', 'vacances', 'arreter'].indexOf(ev.reponse) === -1) return 'Trois réponses : on reprend, on met le conseil en vacances, ou on arrête.';
    etat.effacement.questionEnAttente = false;
    if (ev.reponse === 'vacances') effet(ctx, 'choisir_vacances');
    if (ev.reponse === 'arreter') { etat.effacement.etape = 'memoire'; etat.effacement.conseilsDeSuite = 0; versCahier(etat); }
  };
  H.livre_commander = function (etat) { etat.effacement.livreCommande = true; };

  /* ------------------------------------------------------------------ */
  /* La semaine                                                           */
  /* ------------------------------------------------------------------ */
  H.jour_passer = function (etat, ev, ctx) {
    if (etat.conseil) return 'Le conseil est en cours : on le lève d\'abord.';
    if (etat.pause) return 'Une Pause est en cours.';
    var hier = etat.date, ef = etat.effacement;
    etat.date = M.plusJours(hier, 1);
    if (etat.prochainConseil && hier === etat.prochainConseil) {
      var memoire = ef.etape === 'memoire';
      var vac = !memoire && etat.presence.vacances && hier < etat.presence.vacances.jusquAu;
      var statut = memoire ? 'hors_ecran' : (vac ? 'vacances' : 'saute');
      etat.dimanches.push({ semaine: etat.semaine, date: hier, statut: statut, conseil: null, format: null });
      if (etat.semaine % 13 === 0) etat.grandConseilDu = true;
      etat.engagements.forEach(function (e) {
        if ((e.statut !== 'actif' && e.statut !== 'sommeil') || !e.ligne) return;
        archiverLigne(etat, e, null, 'non_dit', null);
        if (e.statut === 'actif') ouvrirLigne(etat, e, hier, etat.semaine + 1); else e.ligne = null;
      });
      etat.semaine++; etat.debutSemaine = hier; etat.prochainConseil = M.plusJours(hier, 7);
      etat.pausesDeLaSemaine = []; etat.eclairCetteSemaine = false;
      etat.charte.accords.forEach(function (a) { Object.keys(a.etats).forEach(function (k) { a.etats[k].sessions = 0; a.etats[k].depassements = 0; }); });
      if (statut === 'saute') {
        ef.sautesDeSuite++; ef.conseilsDeSuite = 0;
        if (ef.sautesDeSuite >= 3 && !ef.questionPosee) { ef.questionPosee = true; ef.questionEnAttente = true; effet(ctx, 'question_reprise'); }
      }
    }
    marquerAbsences(etat);
  };
  H.aller_au = function (etat, ev, ctx) {
    if (!ev.date || ev.date < etat.date) return 'On ne remonte pas le temps.';
    if (etat.conseil) return 'Le conseil est en cours : on le lève d\'abord.';
    if (etat.pause) return 'Une Pause est en cours.';
    while (etat.date < ev.date) H.jour_passer(etat, {}, ctx);
  };
  H.encoche_marquer = function (etat, ev) {
    var e = eng(etat, ev.engagement), date = ev.date || etat.date;
    if (!e) return 'Cet engagement n\'existe pas.';
    if (e.membre !== ev.membre) return 'Personne ne touche la page d\'un autre.';
    if (e.statut === 'sommeil') return 'Le conseil est en vacances : les engagements dorment.';
    if (e.statut !== 'actif') return 'Cet engagement n\'est plus sur la Table.';
    if (e.mode !== 'compte') return 'L\'entraide et le ressenti se jugent sans encoche : tu donneras ton verdict au conseil.';
    if (!M.gardeEncoches(etat, e.membre)) return 'Tes encoches sont rangées : tu donneras ton verdict de mémoire.';
    if (['fait', 'pas_fait', 'pas_occasion'].indexOf(ev.marque) === -1) return 'Trois marques : fait, pas fait, pas eu l\'occasion.';
    if (date < etat.date) return 'Une encoche, c\'est quand c\'est fait.';
    if (date > etat.date || !e.ligne || !M.ligne(etat, e).cases.some(function (c) { return c.date === date; })) return 'Pas d\'occasion prévue aujourd\'hui.';
    e.ligne.marques[date] = ev.marque; majLigne(etat, e);
  };
  H.defi_avancer = function (etat, ev, ctx) {
    var d = etat.defi;
    if (!d) return 'Pas de Défi cette semaine.';
    if (d.tenu) return 'Le Défi est déjà tenu.';
    if (d.mode === 'etapes') {
      var i = ev.etape;
      if (i === undefined || i === null) { for (i = 0; i < d.etapes.length && d.etapes[i].faite; i++); }
      if (!d.etapes[i]) return 'Cette étape n\'existe pas.';
      if (d.etapes[i].faite) return 'Cette étape est déjà cochée.';
      d.etapes[i].faite = true; d.etapesAvancees.push(i);
    } else {
      var auj = d.joursAvances.filter(function (j) { return j === etat.date; }).length;
      if (auj >= (d.parJour || 1)) return 'Le Défi a déjà avancé aujourd\'hui.';
    }
    d.compteur++; d.joursAvances.push(etat.date);
    if (d.compteur >= d.cible) { d.tenu = true; d.tenuLe = etat.date; effet(ctx, 'defi_tenu'); }
  };
  H.defi_reculer = function (etat) {
    var d = etat.defi;
    if (!d) return 'Pas de Défi cette semaine.';
    if (d.tenu) return 'Le Défi est tenu : il ne se retire plus.';
    if (d.joursAvances[d.joursAvances.length - 1] !== etat.date) return 'Rien à annuler aujourd\'hui.';
    d.joursAvances.pop(); d.compteur--;
    if (d.mode === 'etapes') d.etapes[d.etapesAvancees.pop()].faite = false;
  };
  H.boite_deposer = function (etat, ev) {
    var type = ev.papier, auteur = membre(etat, ev.auteur);
    if (!auteur) return 'C\'est qui ?';
    if (M.etapeIndex(etat) >= 3) return 'La Boîte est en carton, sur l\'étagère de l\'entrée.';
    if (['probleme', 'demande', 'merci'].indexOf(type) === -1) return 'Un problème, une demande ou un merci ?';
    if (type === 'merci') { if (!ev.pour || ev.pour === ev.auteur || !membre(etat, ev.pour)) return 'Un merci s\'adresse à quelqu\'un d\'autre.'; }
    else if (M.sujetsDe(etat, ev.auteur).length >= 3) return 'Tu as déjà trois sujets dans la Boîte. Retires-en un, ou attends le conseil.';
    var concerne = (ev.concerne || []).filter(function (id) { return id !== ev.auteur; });
    if (type !== 'merci' && concerne.length && M.parlerDabord(etat) && !ev.aParleAvant) return 'Avant de le déposer, parle-lui-en une fois. C\'est notre règle.';
    if (vide(ev.texte) && !ev.dessin) return 'Un papier vide ne dit rien : parle, dessine ou écris.';
    if (ev.id && trouver(etat.boite, ev.id)) return 'Ce papier est déjà dans la Boîte.';
    if (ev.prioritaire) etat.boite.forEach(function (b) { if (b.auteur === ev.auteur) b.prioritaire = false; });
    etat.boite.push({
      id: numeroLibre(etat, 'boite', 'b', ev.id, etat.boite), auteur: ev.auteur, type: type,
      genre: type === 'demande' ? (ev.genre || 'autre') : null, support: ev.support || 'texte', texte: ev.texte || '', dessin: ev.dessin || null,
      pour: type === 'merci' ? ev.pour : null, concerne: concerne, avec: ev.avec || null, socle: ev.socle || null,
      aParleAvant: !!ev.aParleAvant, prioritaire: type !== 'merci' && !!ev.prioritaire,
      deposeLe: etat.date, conseilsAttendus: 0, statut: 'en_attente'
    });
  };
  H.boite_retirer = function (etat, ev) {
    var b = trouver(etat.boite, ev.id);
    if (!b || b.statut !== 'en_attente') return 'Ce papier n\'est plus dans la Boîte.';
    if (b.auteur !== ev.par) return 'Seul son auteur retire un papier de la Boîte.';
    b.statut = 'retire'; b.retireLe = etat.date;
    if (etat.conseil) etat.conseil.ordreDuJour = etat.conseil.ordreDuJour.filter(function (id) { return id !== b.id; });
  };
  H.boite_epingler = function (etat, ev) {
    var b = trouver(etat.boite, ev.id);
    if (!b || b.statut !== 'en_attente' || b.type === 'merci') return 'Ce papier n\'est plus dans la Boîte.';
    if (b.auteur !== ev.par) return 'Seul son auteur épingle un papier.';
    var etait = b.prioritaire;
    etat.boite.forEach(function (x) { if (x.auteur === ev.par) x.prioritaire = false; });
    b.prioritaire = !etait;
  };
  H.question_lire = function (etat) { if (etat.questionsLues.indexOf(etat.date) === -1) etat.questionsLues.push(etat.date); };
  function cle(entre) { return entre.slice().sort().join('+'); }
  H.pause_lancer = function (etat, ev, ctx) {
    if (etat.pause) return 'Une Pause est déjà en cours.';
    if (etat.conseil) return 'Au conseil, c\'est le gong qui coupe : pas de Pause pendant la séance.';
    var entre = (ev.entre || []).filter(function (id) { return membre(etat, id); });
    if (entre.length < 1) return 'Qui est pris dans la dispute ?';
    var revient = etat.pausesDeLaSemaine.indexOf(cle(entre)) !== -1;
    etat.pause = { lancePar: ev.par || null, entre: entre, ecouleS: 0, phrasesDites: [], reparation: null, caRevient: revient };
    if (revient) effet(ctx, 'ca_revient');
  };
  H.tic = function (etat, ev, ctx) {
    var s = Math.max(0, +ev.secondes || 0), c = etat.conseil;
    if (etat.pause) { etat.pause.ecouleS += s; return; }
    if (!c) return 'IGNORER';
    c.ecouleS += s;
    var plafond = D.FORMATS[c.format].plafond * 60;
    if (c.mode === 'guide' && !c.plafondAtteint && c.ecouleS >= plafond) {
      c.plafondAtteint = true;
      while (c.temps < c.tempsListe.length - 1) { c.temps++; c.heures.push(c.ecouleS); }
      effet(ctx, 'plafond');
    }
  };
  H.trois_phrases_dire = function (etat, ev) {
    var p = etat.pause;
    if (!p) return 'Aucune Pause en cours.';
    if (p.ecouleS < 300) return 'Pas encore : le sablier de cinq minutes n\'est pas vide.';
    if (p.entre.indexOf(ev.membre) === -1) return 'Les trois phrases sont à ceux qui étaient pris dans la dispute.';
    if (p.phrasesDites.indexOf(ev.membre) === -1) p.phrasesDites.push(ev.membre);
  };
  H.reparation_proposer = function (etat, ev) {
    if (!trouver(D.REPARATIONS, ev.reparation)) return 'Cette réparation n\'est pas dans la liste.';
    if (!membre(etat, ev.par) || !membre(etat, ev.a) || ev.par === ev.a) return 'Une réparation se propose à quelqu\'un d\'autre.';
    var r = { par: ev.par, a: ev.a, reparation: ev.reparation, precision: ev.precision || null, acceptee: false };
    if (etat.pause) etat.pause.reparation = r;
    else if (etat.conseil) etat.conseil.reparations.push(r);
    else return 'Une réparation se propose après une Pause, ou au conseil.';
  };
  H.reparation_accepter = function (etat) {
    var r = etat.pause ? etat.pause.reparation : (etat.conseil ? etat.conseil.reparations[etat.conseil.reparations.length - 1] : null);
    if (!r) return 'Aucune réparation n\'est proposée.';
    r.acceptee = true;
  };
  H.pause_fermer = function (etat) {
    if (!etat.pause) return 'Aucune Pause en cours.';
    var k = cle(etat.pause.entre);
    if (etat.pausesDeLaSemaine.indexOf(k) === -1) etat.pausesDeLaSemaine.push(k);
    etat.pause = null;
  };
  H.ecran_session = function (etat, ev, ctx) {
    var a = trouver(etat.charte.accords, ev.accord), st = a && a.etats[ev.enfant];
    if (!a || !a.ecrans || !st) return 'Cet accord n\'est pas un accord écrans.';
    if (st.statut === 'suspendu') return 'Ton accord est suspendu jusqu\'au conseil.';
    if (st.statut === 'revision') return 'Ton accord est en révision : cadre du Socle jusqu\'au conseil.';
    if (st.statut !== 'actif') return 'Cet accord est clos.';
    var jour = M.nomDuJour(etat.date);
    if (jour !== 'samedi' && jour !== 'dimanche') return 'Les écrans, c\'est le week-end : c\'est au Socle.';
    if (st.sessions >= etat.charte.cadreEcrans.sessionsParWeekEnd) return 'Deux sessions par week-end : c\'est le plafond du Socle.';
    if (!(ev.minutes >= 0)) return 'Combien de minutes en vrai ?';
    var r = M.sessionEcran(st, etat.charte.cadreEcrans, ev.minutes);
    st.sessions++; st.dette = r.dette;
    if (r.depassement > 0) { st.depassements++; if (st.depassements >= 2) st.statut = 'revision'; }
    effet(ctx, 'session_ecran', { permise: r.permise, depassement: r.depassement, dette: r.dette, revision: st.statut === 'revision' });
  };
  H.accord_suspendre = function (etat, ev) {
    var a = trouver(etat.charte.accords, ev.accord), st = a && a.etats[ev.enfant];
    if (!st || st.statut === 'clos') return 'Cet accord n\'existe plus.';
    st.statut = 'suspendu'; st.suspenduPar = ev.par || null;
  };

  /* ------------------------------------------------------------------ */
  /* Le conseil                                                           */
  /* ------------------------------------------------------------------ */
  H.conseil_ouvrir = function (etat, ev) {
    if (etat.conseil) return 'Le conseil est déjà ouvert.';
    if (etat.pause) return 'Une Pause est en cours.';
    var fondateur = ev.format === 'fondateur', etape = etat.effacement.etape;
    if (fondateur) { if (etat.semaine !== 0 || etat.grandLivre.length) return 'Le conseil fondateur a déjà eu lieu.'; }
    else if (etat.semaine === 0) return 'Le conseil fondateur n\'a pas encore eu lieu.';
    var pres = M.presents(etat, etat.date);
    if (pres.length < 2) return 'Il faut être au moins deux pour tenir conseil.';
    var format = ev.format || M.formatDuJour(etat) || 'ordinaire';
    if (!D.FORMATS[format]) return 'Ce format de conseil n\'existe pas.';
    var principal = ['ordinaire', 'court', 'minimal', 'grand'].indexOf(format) !== -1;
    if (principal && M.formatDuJour(etat) === 'grand') format = 'grand';
    if (etape === 'memoire' && format !== 'grand') return 'L\'application est en Mémoire : elle ne se rouvre que pour le Grand Conseil.';
    if (format === 'eclair') {
      if (etat.eclairCetteSemaine) return 'Un conseil éclair par semaine.';
      if ((ev.minutesApresLesFaits === undefined ? 60 : ev.minutesApresLesFaits) < 60) return 'Pas à chaud : attendez une heure.';
    }
    var roles = fondateur ? {} : M.rolesDeLaSemaine(etat, etat.date);
    if (ev.copilote) {
      var p = membre(etat, roles.presidence);
      if (!p || p.age >= 8) return 'Un copilote, c\'est pour un Président de moins de huit ans.';
      if (ev.copilote === roles.presidence || pres.indexOf(ev.copilote) === -1) return 'Le copilote est un autre membre présent.';
    }
    var mode = 'guide';
    if (!fondateur && format !== 'grand') { if (etape === 'retournee') mode = 'retournee'; if (etape === 'cahier') mode = 'cahier'; }
    var liste = mode === 'retournee' ? ['retournee', 'dictee'] : (mode === 'cahier' ? ['cahier'] : D.FORMATS[format].temps.map(function (t) { return t[0]; }));
    var enSommeil = etat.engagements.some(function (e) { return e.statut === 'sommeil'; });
    var debut = fondateur ? etat.famille.fondation.heure : etat.famille.creneau.heure;
    etat.conseil = {
      numero: fondateur ? 0 : (principal ? etat.conseilsTenus + 1 : null),
      format: format, formatOuvert: format, mode: mode, temps: 0, tempsListe: liste, pas: 1,
      ecouleS: 0, debutS: M.heureEnSecondes(debut), heures: [0], plafondAtteint: false,
      copilote: ev.copilote || null, reprise: !!ev.reprise || (principal && enSommeil),
      presents: pres, absents: etat.membres.map(function (m) { return m.id; }).filter(function (id) { return pres.indexOf(id) === -1; }), partis: [],
      roles: roles, ordreDuJour: mode === 'guide' ? M.ordreDuJourPropose(etat, format, pres) : [], ecartes: [],
      bougie: false, panier: false, fantaisie: etat.carteFantaisie || null,
      mercis: [], gardeMerci: null, verdicts: {}, reperes: {}, sorties: {}, reformulations: {}, ajustements: {}, operations: {},
      nouvelles: [], confirmations: [], defiConstate: null, faits: null, besoins: [], idees: [], traites: [], echecs: [],
      decisions: [], reparations: [], signatures: [], tempsDoux: null, defiPropositions: [], defiSuivant: null, guetteursSuivants: null,
      saison: { relue: false, releve: false, adoptees: [], retirees: [] }, usages: [], dicte: false, acquis: []
    };
  };
  function auConseil(etat) { return etat.conseil ? null : 'Cela se fait au conseil.'; }
  H.bougie_allumer = function (etat) { var r = auConseil(etat); if (r) return r; etat.conseil.bougie = true; };
  H.telephones_au_panier = function (etat) { var r = auConseil(etat); if (r) return r; etat.conseil.panier = true; };
  H.carte_fantaisie_retourner = function (etat, ev) {
    if (!M.fantaisieDue(etat)) return 'Pas de carte Fantaisie à ce conseil : il y en a une tous les quatre conseils.';
    if (ev.carte && !trouver(D.FANTAISIES, ev.carte)) return 'Cette carte n\'est pas dans le jeu.';
    var carte = ev.carte || D.FANTAISIES[M.tirage(etat, D.FANTAISIES.length)].id;
    etat.carteFantaisie = carte;
    if (etat.conseil) etat.conseil.fantaisie = carte;
  };
  H.ordre_du_jour_fixer = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Cela se fait au conseil.';
    var types = [], manque = false;
    (ev.sujets || []).forEach(function (s) {
      var ids = typeof s === 'string' ? [s] : s.fusion;
      ids.forEach(function (id) { var b = trouver(etat.boite, id); if (!b || b.statut !== 'en_attente' || b.type === 'merci') manque = true; });
      if (!manque) types.push(trouver(etat.boite, ids[0]).type);
    });
    if (manque) return 'Ce sujet n\'est plus dans la Boîte.';
    var nbP = types.filter(function (t) { return t === 'probleme'; }).length, nbD = types.length - nbP;
    if (nbP > 1 || (nbP === 1 && nbD > 0)) return 'Un problème occupe seul le conseil.';
    if (nbD > (c.format === 'court' ? 1 : 2)) return c.format === 'court' ? 'En conseil court, une seule demande.' : 'Deux demandes au plus par conseil.';
    var ordre = [];
    ev.sujets.forEach(function (s) {
      if (typeof s === 'string') { ordre.push(s); return; }
      var sources = s.fusion.map(function (id) { return trouver(etat.boite, id); });
      var id = numeroLibre(etat, 'boite', 'b', null, etat.boite);
      etat.boite.push({
        id: id, auteur: null, auteurs: sources.map(function (b) { return b.auteur; }), type: sources[0].type, genre: sources[0].genre,
        support: 'texte', texte: s.titre || 'Deux sujets réunis', titre: s.titre || 'Deux sujets réunis', dessin: null, pour: null,
        concerne: [], aParleAvant: true, prioritaire: sources.some(function (b) { return b.prioritaire; }), fusionDe: s.fusion.slice(),
        deposeLe: sources.map(function (b) { return b.deposeLe; }).sort()[0],
        conseilsAttendus: Math.max.apply(null, sources.map(function (b) { return b.conseilsAttendus; })), statut: 'en_attente'
      });
      sources.forEach(function (b) { b.statut = 'fusionne'; b.fusionDans = id; });
      ordre.push(id);
    });
    c.ordreDuJour = ordre;
  };
  function sortiesManquantes(etat) {
    var c = etat.conseil, e, i;
    for (i = 0; i < etat.engagements.length; i++) {
      e = etat.engagements[i];
      if (c.verdicts[e.id] === 'pas_tenu' && !c.sorties[e.id]) return 'Il manque une sortie pour l\'engagement ' + M.de(prenom(etat, e.membre)) + '.';
      if (c.reformulations[e.id] === 'due') return 'Cet engagement doit être reformulé avant de lever le conseil.';
    }
    return null;
  }
  H.conseil_avancer = function (etat) {
    var c = etat.conseil;
    if (!c) return 'Aucun conseil n\'est ouvert.';
    if (c.temps >= c.tempsListe.length - 1) return 'C\'est le dernier temps : le conseil se lève.';
    var t = c.tempsListe[c.temps], suivant = c.tempsListe[c.temps + 1], i, r;
    if (c.mode === 'guide' && c.format !== 'fondateur') {
      if (t === 'ouverture' && !c.bougie) return 'La bougie n\'est pas encore allumée : c\'est à ' + (c.roles.hote ? prenom(etat, c.roles.hote) : 'l\'Hôte') + '.';
      if (t === 'mercis' && c.gardeMerci === null) return 'Le Scribe n\'a pas encore choisi le merci du Grand Livre.';
      if (t === 'bilan') {
        if (c.reprise) { for (i = 0; i < c.presents.length; i++) if (c.nouvelles.indexOf(c.presents[i]) === -1) return 'Il manque les nouvelles ' + M.de(prenom(etat, c.presents[i])) + '.'; }
        else { var l = M.engagementsAuBilan(etat); for (i = 0; i < l.length; i++) if (!c.verdicts[l[i].id]) return 'Il manque le verdict ' + M.de(prenom(etat, l[i].membre)) + '.'; }
      }
      if (suivant === 'cloture') { r = sortiesManquantes(etat); if (r) return r; }
    }
    c.temps++; c.heures.push(c.ecouleS); c.pas = 1;
  };
  H.pas_avancer = function (etat) {
    var c = etat.conseil, t = M.tempsCourant(etat);
    if (!c || (t !== 'sujets' && t !== 'saison')) return 'Pas de pas à avancer ici.';
    if (c.pas >= (t === 'saison' ? 4 : 5)) return t === 'saison' ? 'Les quatre pages de la saison sont tournées.' : 'Les cinq pas sont faits.';
    c.pas++;
  };
  H.table_quitter = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Aucun conseil n\'est ouvert.';
    if (c.presents.indexOf(ev.membre) === -1) return prenom(etat, ev.membre) + ' n\'est pas à la table.';
    c.presents = c.presents.filter(function (id) { return id !== ev.membre; });
    c.absents.push(ev.membre); c.partis.push(ev.membre);
    var iSujets = Math.max(c.tempsListe.indexOf('sujets'), c.tempsListe.indexOf('saison'));
    if (c.mode === 'guide' && iSujets !== -1 && c.temps < iSujets) {
      var t = c.tempsListe[c.temps];
      c.format = 'minimal'; c.tempsListe = D.FORMATS.minimal.temps.map(function (x) { return x[0]; });
      c.temps = Math.max(0, c.tempsListe.indexOf(t === 'defi' ? 'engagements' : t));
      c.ordreDuJour = [];
    } else {
      c.ordreDuJour = c.ordreDuJour.filter(function (id) {
        var b = trouver(etat.boite, id);
        if (b && b.statut === 'en_attente' && M.touche(b, ev.membre)) { c.ecartes.push(id); return false; }
        return true;
      });
    }
  };
  H.merci_reveler = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Les mercis se disent au conseil.';
    var pour = etat.guetteurs[ev.guetteur];
    if (!pour || c.presents.indexOf(ev.guetteur) === -1) return prenom(etat, ev.guetteur) + ' ne guettait personne cette semaine.';
    if (c.mercis.some(function (m) { return m.source === 'guetteur' && m.de === ev.guetteur; })) return prenom(etat, ev.guetteur) + ' a déjà dit son merci.';
    if (vide(ev.texte)) return 'Un merci précis : dis pour quoi.';
    c.mercis.push({ id: 'm' + (c.mercis.length + 1), de: ev.guetteur, pour: pour, texte: ev.texte, source: 'guetteur', dessin: ev.dessin || null });
  };
  H.merci_lire = function (etat, ev) {
    var c = etat.conseil, b = trouver(etat.boite, ev.id);
    if (!c) return 'Les mercis s\'ouvrent au conseil.';
    if (!b || b.type !== 'merci' || b.statut !== 'en_attente') return 'Ce merci n\'est plus dans la Boîte.';
    b.statut = 'lu';
    c.mercis.push({ id: 'm' + (c.mercis.length + 1), de: b.auteur, pour: b.pour, texte: b.texte, source: 'boite', papier: b.id, dessin: b.dessin || null });
  };
  H.merci_garder = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Cela se fait au conseil.';
    if (c.gardeMerci) return 'Un merci est déjà gardé pour le Grand Livre.';
    if (ev.aucun) { c.gardeMerci = false; return; }
    var m = ev.id ? trouver(c.mercis, ev.id) : null;
    if (ev.id && !m) return 'Ce merci n\'a pas été dit à ce conseil.';
    if (!m && (vide(ev.texte) || !ev.de || !ev.pour)) return 'Quel merci le Scribe garde-t-il ?';
    c.gardeMerci = m ? { de: m.de, pour: m.pour, texte: m.texte, dessin: m.dessin || null } : { de: ev.de, pour: ev.pour, texte: ev.texte, dessin: ev.dessin || null };
  };
  H.nouvelle_dire = function (etat, ev) {
    var c = etat.conseil;
    if (!c || !c.reprise) return 'Les nouvelles se disent au conseil de reprise.';
    if (c.nouvelles.indexOf(ev.membre) === -1) c.nouvelles.push(ev.membre);
  };
  function verdictPossible(etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c) return 'Le verdict se prononce au conseil.';
    if (!e || e.statut !== 'actif' || !e.ligne) return 'Cet engagement n\'attend pas de verdict.';
    if (e.membre !== ev.membre) return 'Le verdict, c\'est le sien : personne ne le prononce pour un autre.';
    if (c.verdicts[e.id]) return 'Ce verdict est déjà prononcé.';
    if (['tenu', 'a_moitie', 'pas_tenu'].indexOf(ev.verdict) === -1) return 'Trois verdicts : tenu, à moitié, pas tenu.';
    return null;
  }
  function prononcer(etat, ev, ctx) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    c.verdicts[e.id] = ev.verdict;
    c.reperes[e.id] = (e.mode === 'compte' && M.gardeEncoches(etat, e.membre)) ? M.ligne(etat, e).repere : null;
    if (ev.verdict === 'tenu') { e.tenus++; e.pasTenusDeSuite = 0; if (e.tenus >= 4) effet(ctx, 'acquis_possible', { engagement: e.id }); }
    else if (ev.verdict === 'a_moitie') { e.pasTenusDeSuite = 0; effet(ctx, 'sortie_proposee', { engagement: e.id }); }
    else {
      e.pasTenusDeSuite++; effet(ctx, 'sortie_due', { engagement: e.id });
      if (e.pasTenusDeSuite >= 2) { c.reformulations[e.id] = 'due'; effet(ctx, 'reformulation_due', { engagement: e.id }); }
    }
  }
  H.verdict_prononcer = function (etat, ev, ctx) {
    var r = verdictPossible(etat, ev); if (r) return r;
    prononcer(etat, ev, ctx);
  };
  function seuilValide(jours, seuil) { return seuil >= M.plancherSeuil(jours.length) && seuil <= jours.length; }
  H.sortie_choisir = function (etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c || !e) return 'Une sortie se choisit au conseil.';
    var v = c.verdicts[e.id];
    if (v !== 'a_moitie' && v !== 'pas_tenu') return 'Une sortie se choisit après un « à moitié » ou un « pas tenu ».';
    if (!D.SORTIES[ev.sortie]) return 'Trois sorties : réduire, déplacer, demander un allié.';
    var s = { sortie: ev.sortie };
    if (ev.sortie === 'garder') { if (v === 'pas_tenu') return 'Après un « pas tenu », on choisit une sortie : réduire, déplacer ou demander un allié.'; }
    else if (ev.sortie === 'allie') {
      if (!ev.allie || !membre(etat, ev.allie.membre) || ev.allie.membre === e.membre || vide(ev.allie.forme)) return 'Un allié, c\'est quelqu\'un d\'autre, et un seul rappel sous la forme convenue.';
      s.allie = { membre: ev.allie.membre, forme: ev.allie.forme };
    } else {
      var jours = ev.jours ? D.JOURS.filter(function (j) { return ev.jours.indexOf(j) !== -1; }) : e.jours.slice();
      var seuil = ev.seuil !== undefined ? ev.seuil : Math.max(M.plancherSeuil(jours.length), Math.min(e.seuil, jours.length));
      if (e.mode === 'compte') {
        if (!jours.length || !seuilValide(jours, seuil)) return 'Le seuil va de la moitié des occasions à toutes.';
        if (ev.sortie === 'reduire' && !(seuil < e.seuil || jours.length < e.jours.length || (ev.alors && ev.alors !== e.alors)))
          return 'Réduire, c\'est enlever quelque chose : un jour, un cran de seuil, ou un bout du geste.';
        s.jours = jours; s.seuil = seuil;
      } else if (ev.sortie === 'reduire' && (vide(ev.alors) || ev.alors === e.alors)) return 'Réduire, c\'est enlever quelque chose : dis ta phrase en plus petit.';
      if (ev.quand) s.quand = ev.quand;
      if (ev.alors) s.alors = ev.alors;
    }
    c.sorties[e.id] = s;
  };
  function nbEngagements(etat, id) {
    return etat.engagements.filter(function (e) { return e.membre === id && (e.statut === 'actif' || e.statut === 'sommeil') && !e.sortant; }).length;
  }
  function engagementValide(etat, n, sauf) {
    var m = membre(etat, n.membre);
    if (!m) return 'À qui est cet engagement ?';
    if (vide(n.quand) || vide(n.alors)) return 'Un engagement dit quand, et ce que je fais : « Quand…, alors je… ».';
    if (n.type === 'PS' && n.mode === 'compte') return 'L\'entraide se juge au ressenti, sans encoche.';
    if (n.mode === 'compte' && (!n.jours || !n.jours.length || !seuilValide(n.jours, n.seuil))) return 'Le seuil va de la moitié des occasions à toutes.';
    var autres = etat.engagements.filter(function (e) { return e.membre === n.membre && (e.statut === 'actif' || e.statut === 'sommeil') && !e.sortant && e.id !== sauf; });
    var max = M.maxEngagements(etat);
    if (autres.length >= max) return max === 1 ? 'Un seul engagement pour l\'instant. Le deuxième viendra après quatre semaines.' : 'Deux engagements, pas plus.';
    if (m.statut === 'adulte' && autres.length === 1 && autres[0].famille !== 'nous' && n.famille !== 'nous') return 'À deux engagements, un parent en prend un pour nous.';
    return null;
  }
  function nouvelEngagement(etat, n, plus) {
    var c = etat.conseil, compte = n.mode !== 'ressenti';
    var e = {
      id: numeroLibre(etat, 'engagement', 'g', n.id, etat.engagements), membre: n.membre, issuDe: null,
      quand: n.quand, alors: n.alors, famille: n.famille || 'moi', type: n.type || 'RI', mode: compte ? 'compte' : 'ressenti',
      jours: compte ? D.JOURS.filter(function (j) { return n.jours.indexOf(j) !== -1; }) : [], seuil: compte ? n.seuil : 0,
      critere: n.critere || null, dureeMin: n.dureeMin || null, catalogue: n.catalogue || null,
      statut: 'actif', depuisConseil: c.numero === null ? etat.conseilsTenus : c.numero, tenus: 0, pasTenusDeSuite: 0, allie: null, ligne: null, historique: []
    };
    for (var k in (plus || {})) e[k] = plus[k];
    /* Un engagement reformulé prend la place de celui dont il est issu. */
    var source = e.issuDe ? etat.engagements.indexOf(trouver(etat.engagements, e.issuDe)) : -1;
    if (source === -1) etat.engagements.push(e); else etat.engagements.splice(source + 1, 0, e);
    return e;
  }
  H.engagement_formuler = function (etat, ev) {
    if (!etat.conseil) return 'Un engagement se formule au conseil.';
    if (etat.conseil.presents.indexOf(ev.membre) === -1) return 'On ne formule pas l\'engagement d\'un absent.';
    var n = clone(ev); n.mode = n.mode || 'compte'; n.type = ev.nature || 'RI';
    var r = engagementValide(etat, n, null); if (r) return r;
    nouvelEngagement(etat, n);
    if (ev.sujet) { decision(etat, prenom(etat, ev.membre) + ' en fait son engagement : « ' + M.phrase(n) + ' »'); traiterSujet(etat, ev.sujet, 'engagement'); }
  };
  H.engagement_garder = function (etat, ev) {
    var e = eng(etat, ev.engagement);
    if (!etat.conseil || !e) return 'Cela se fait au conseil.';
    etat.conseil.operations[e.id] = 'garder';
  };
  H.engagement_ajuster = function (etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c || !e || (e.statut !== 'actif' && e.statut !== 'sommeil')) return 'Cela se fait au conseil.';
    var n = { membre: e.membre, quand: ev.quand || e.quand, alors: ev.alors || e.alors, famille: ev.famille || e.famille, type: e.type, mode: ev.mode || e.mode,
      jours: ev.jours || e.jours, seuil: ev.seuil !== undefined ? ev.seuil : e.seuil, critere: ev.critere !== undefined ? ev.critere : e.critere, dureeMin: e.dureeMin };
    if (n.mode === 'compte' && n.seuil > n.jours.length && ev.seuil === undefined) n.seuil = n.jours.length;
    if (n.mode === 'compte' && n.seuil < M.plancherSeuil(n.jours.length) && ev.seuil === undefined) n.seuil = M.plancherSeuil(n.jours.length);
    var r = engagementValide(etat, n, e.id); if (r) return r;
    c.ajustements[e.id] = n; c.operations[e.id] = 'ajuster';
  };
  H.engagement_changer = function (etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c || !e || (e.statut !== 'actif' && e.statut !== 'sommeil')) return 'Cela se fait au conseil.';
    if (c.reformulations[e.id] === 'due') return 'Cet engagement doit être reformulé, pas seulement changé.';
    var n = clone(ev); n.membre = e.membre; n.mode = n.mode || 'compte'; n.type = ev.nature || 'RI'; delete n.id;
    var r = engagementValide(etat, n, e.id); if (r) return r;
    e.sortant = 'clos'; c.operations[e.id] = 'changer';
    n.id = ev.id; nouvelEngagement(etat, n);
  };
  H.engagement_reformuler = function (etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c || !e || c.reformulations[e.id] !== 'due') return 'Pas de reformulation due pour cet engagement.';
    var s = c.sorties[e.id] || {};
    var n = { membre: e.membre, quand: ev.quand || s.quand || e.quand, alors: ev.alors || s.alors || e.alors, famille: ev.famille || e.famille, type: ev.nature || e.type,
      mode: ev.mode || e.mode, jours: ev.jours || s.jours || e.jours, seuil: ev.seuil !== undefined ? ev.seuil : (s.seuil !== undefined ? s.seuil : e.seuil),
      critere: ev.critere || e.critere, dureeMin: e.dureeMin, catalogue: e.catalogue };
    if (n.quand === e.quand && n.alors === e.alors) return 'Reformuler, c\'est dire autrement : change le moment ou le geste.';
    var r = engagementValide(etat, n, e.id); if (r) return r;
    e.sortant = 'reformule'; c.reformulations[e.id] = 'faite'; c.operations[e.id] = 'reformuler';
    n.id = ev.id; nouvelEngagement(etat, n, { issuDe: e.id, allie: s.allie || e.allie || null });
  };
  H.acquis_declarer = function (etat, ev) {
    var c = etat.conseil, e = eng(etat, ev.engagement);
    if (!c || !e || e.statut !== 'actif') return 'Un acquis se déclare au conseil.';
    if (e.tenus < 4) return 'Un acquis se déclare au quatrième « tenu ».';
    e.sortant = 'acquis'; e.titre = vide(ev.titre) ? ('L\'acquis ' + M.de(prenom(etat, e.membre))) : ev.titre;
    c.acquis.push(e.id);
  };
  H.acquis_confirmer = function (etat, ev) {
    var e = eng(etat, ev.engagement);
    if (!e || e.statut !== 'acquis') return 'Cet engagement n\'est pas un acquis.';
    e.confirmation = { reponse: ev.reponse || 'oui', date: etat.date, conseil: etat.conseil ? etat.conseil.numero : null };
    if (etat.conseil) etat.conseil.confirmations.push({ engagement: e.id, reponse: e.confirmation.reponse });
  };
  H.defi_constater = function (etat) {
    var c = etat.conseil, d = etat.defi;
    if (!c) return 'Le Défi se constate au conseil.';
    c.defiConstate = d ? { id: d.id, texte: d.titre || d.texte, compteur: d.compteur, cible: d.cible, tenu: d.tenu, mode: d.mode } : { aucun: true };
  };
  function prochainNumero(etat) { return etat.charte.regles.reduce(function (m, r) { return Math.max(m, r.numero || 0); }, 0) + 1; }
  function adopter(etat, r, texte) {
    r.statut = 'adoptee'; r.numero = prochainNumero(etat); r.adopteeLe = etat.date; r.adopteeAuConseil = etat.conseil ? etat.conseil.numero : null;
    if (!vide(texte) && texte !== r.texte) { r.texte = texte; r.reecrite = true; }
  }
  H.regle_revoir = function (etat, ev) {
    var c = etat.conseil, r = trouver(etat.charte.regles, ev.regle);
    if (!c) return 'Une règle se revoit au conseil.';
    if (!r || (r.statut !== 'essai' && r.statut !== 'provisoire')) return 'Cette règle n\'est pas à l\'essai.';
    if (ev.issue === 'adoptee') { adopter(etat, r, ev.texte); decision(etat, 'La règle à l\'essai est adoptée, n° ' + r.numero + (r.reecrite ? ', réécrite' : '') + ' : « ' + r.texte + ' »'); }
    else if (ev.issue === 'modifiee') {
      if (r.essais >= 2) return 'Un essai ne se renouvelle qu\'une fois.';
      if (!vide(ev.texte)) r.texte = ev.texte;
      r.essais = 2; r.revueAuConseilASujets = etat.conseilsASujets + 3;
      decision(etat, 'Règle modifiée, nouvel essai de deux conseils : « ' + r.texte + ' »');
    } else if (ev.issue === 'abandonnee') { r.statut = 'abandonnee'; r.abandonneeLe = etat.date; decision(etat, 'Règle abandonnée après essai : « ' + r.texte + ' »'); }
    else return 'Trois issues : adoptée, modifiée, abandonnée.';
  };
  H.fait_noter = function (etat, ev) { var r = auConseil(etat); if (r) return r; if (vide(ev.texte)) return 'Les faits : une situation, pas une personne.'; etat.conseil.faits = ev.texte; };
  H.besoin_noter = function (etat, ev) {
    var r = auConseil(etat); if (r) return r;
    if (vide(ev.texte) || !membre(etat, ev.membre)) return 'Un besoin se dit en une phrase : « Ce qui compte pour moi, c\'est… »';
    etat.conseil.besoins = etat.conseil.besoins.filter(function (b) { return b.membre !== ev.membre; });
    etat.conseil.besoins.push({ membre: ev.membre, texte: ev.texte });
  };
  H.idee_noter = function (etat, ev) {
    var r = auConseil(etat); if (r) return r;
    if (vide(ev.texte)) return 'Une idée se note en quelques mots.';
    etat.conseil.idees.push({ texte: ev.texte, de: ev.de || null, ecartee: null, pouces: null, retenue: false });
  };
  H.socle_opposer = function (etat, ev) {
    var c = etat.conseil, idee = c && c.idees[ev.idee - 1], k = trouver(etat.charte.socle, ev.socle);
    if (!idee) return 'Cette idée n\'est pas sur la liste.';
    if (!adulte(etat, ev.par)) return 'Seul un adulte oppose le Socle.';
    if (!k) return 'Quelle règle du Socle est touchée ?';
    if (vide(ev.motif)) return 'Le Socle doit sa raison : écris le motif.';
    idee.ecartee = { socle: ev.socle, motif: ev.motif, par: ev.par }; idee.retenue = false;
    var u = { conseil: c.numero, date: etat.date, idee: idee.texte, de: idee.de, socle: ev.socle, motif: ev.motif, par: ev.par };
    etat.charte.usagesDuSocle.push(u); c.usages.push(u);
  };
  H.pouces_lever = function (etat, ev) {
    var c = etat.conseil, idee = c && c.idees[ev.idee - 1], i;
    if (!idee) return 'Cette idée n\'est pas sur la liste.';
    if (idee.ecartee) return 'Cette idée touche au Socle : elle est écartée.';
    for (i = 0; i < c.presents.length; i++) if (!D.POUCES[(ev.pouces || {})[c.presents[i]]]) return 'Il manque le pouce ' + M.de(prenom(etat, c.presents[i])) + '.';
    var baisses = c.presents.filter(function (id) { return ev.pouces[id] === 'baisse'; });
    for (i = 0; i < baisses.length; i++) if (vide((ev.contrePropositions || {})[baisses[i]])) return 'Un pouce baissé porte une autre proposition.';
    idee.pouces = {}; c.presents.forEach(function (id) { idee.pouces[id] = ev.pouces[id]; });
    idee.retenue = baisses.length === 0;
    baisses.forEach(function (id) { c.idees.push({ texte: ev.contrePropositions[id], de: id, ecartee: null, pouces: null, retenue: false }); });
    if (!idee.retenue) { var s = M.sujetCourant(etat); if (s && c.echecs.indexOf(s.id) === -1) c.echecs.push(s.id); }
  };
  function ideeRetenue(c) { return c.idees.filter(function (i) { return i.retenue; })[0] || null; }
  H.regle_essayer = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Une règle naît au conseil, d\'un sujet de la Boîte.';
    var idee = ideeRetenue(c);
    if (!idee) return 'Aucune idée n\'est retenue : il faut un tour de pouces sans pouce baissé.';
    if (M.reglesActives(etat).length >= 12) return 'La charte a déjà douze règles : pour ajouter, on retire.';
    if (vide(ev.texte)) return 'La règle s\'écrit en une phrase : qui fait quoi, dès quand.';
    var sujet = ev.sujet || (M.sujetCourant(etat) || {}).id || null;
    etat.charte.regles.push({
      id: numeroLibre(etat, 'regle', 'r', ev.id, etat.charte.regles), numero: null, texte: ev.texte, rappel: ev.rappel || null, signe: ev.signe || null,
      sujet: sujet, statut: 'essai', essais: 1, neeAuConseil: c.numero, neeLe: etat.date, revueAuConseilASujets: etat.conseilsASujets + 3,
      pouces: clone(idee.pouces), effet: ev.effet || null
    });
    decision(etat, 'Règle à l\'essai pour deux conseils : « ' + ev.texte + ' »');
    traiterSujet(etat, sujet, 'regle_essai');
  };
  H.decision_noter = function (etat, ev) {
    var r = auConseil(etat); if (r) return r;
    if (vide(ev.texte)) return 'Une décision se dicte en une phrase.';
    if (!ev.silencieux) etat.conseil.decisions.push(ev.texte);
    if (ev.sujet) traiterSujet(etat, ev.sujet, 'decision');
  };
  H.decision_provisoire = function (etat, ev) {
    var c = etat.conseil, b = trouver(etat.boite, ev.sujet || (M.sujetCourant(etat) || {}).id);
    if (!c) return 'Cela se fait au conseil.';
    if (!adulte(etat, ev.par)) return 'Une décision provisoire est prise par les adultes.';
    if (!b || (b.echecsConsentement || 0) + (c.echecs.indexOf(b.id) !== -1 ? 1 : 0) < 2) return 'Une décision provisoire vient après deux conseils sans consentement sur le même sujet.';
    if (M.reglesActives(etat).length >= 12) return 'La charte a déjà douze règles : pour ajouter, on retire.';
    if (vide(ev.texte)) return 'La décision s\'écrit en une phrase.';
    etat.charte.regles.push({
      id: numeroLibre(etat, 'regle', 'r', ev.id, etat.charte.regles), numero: null, texte: ev.texte, rappel: ev.rappel || null, signe: null, sujet: b.id,
      statut: 'provisoire', essais: 1, neeAuConseil: c.numero, neeLe: etat.date, revueAuConseilASujets: etat.conseilsASujets + 5, pouces: null, effet: null, par: ev.par
    });
    decision(etat, 'Décision provisoire des adultes, rediscutée dans quatre conseils : « ' + ev.texte + ' »');
    traiterSujet(etat, b.id, 'decision_provisoire');
  };
  H.accord_conclure = function (etat, ev) {
    var c = etat.conseil, enfants = ev.enfants || [], i;
    if (!c) return 'Un accord se conclut au conseil.';
    if (!enfants.length || enfants.some(function (id) { var m = membre(etat, id); return !m || m.statut !== 'enfant'; })) return 'Un accord, c\'est un droit qu\'un enfant demande.';
    if (vide(ev.droit) || vide(ev.responsabilite) || vide(ev.signe)) return 'Un accord dit le droit, la responsabilité, et le signe visible par tous.';
    for (i = 0; i < enfants.length; i++) if (M.accordsDe(etat, enfants[i]).length >= 3) return prenom(etat, enfants[i]) + ' a déjà trois accords : pour ajouter, on retire.';
    var etats = {};
    enfants.forEach(function (id) { etats[id] = { statut: 'actif', dette: 0, depassements: 0, sessions: 0 }; });
    etat.charte.accords.push({
      id: numeroLibre(etat, 'accord', 'a', ev.id, etat.charte.accords), enfants: enfants.slice(), droit: ev.droit, responsabilite: ev.responsabilite,
      signe: ev.signe, clause: ev.clause || 'Sinon, suspendu jusqu\'au conseil.', ecrans: !!ev.ecrans, conclusAuConseil: c.numero, conclusLe: etat.date, etats: etats
    });
    decision(etat, 'Accord conclu avec ' + enfants.map(function (id) { return prenom(etat, id); }).join(' et ') + ' : ' + ev.droit + ', contre : ' + ev.responsabilite + '.');
    if (ev.sujet) traiterSujet(etat, ev.sujet, 'accord');
  };
  H.accord_rediscuter = function (etat, ev) {
    var a = trouver(etat.charte.accords, ev.accord), st = a && a.etats[ev.enfant];
    if (!etat.conseil) return 'Un accord se rediscute au conseil.';
    if (!st) return 'Cet accord n\'existe pas.';
    if (ev.issue === 'clos') st.statut = 'clos';
    else if (ev.issue === 'retabli' || ev.issue === 'modifie') {
      st.statut = 'actif'; st.depassements = 0;
      if (ev.issue === 'modifie') ['droit', 'responsabilite', 'signe', 'clause'].forEach(function (k) { if (!vide(ev[k])) a[k] = ev[k]; });
    } else return 'Trois issues : rétabli, modifié, clos.';
    decision(etat, 'Accord ' + M.de(prenom(etat, ev.enfant)) + ' (' + a.droit + ') : ' + { retabli: 'rétabli', modifie: 'modifié', clos: 'clos' }[ev.issue] + '.');
  };
  H.question_socle_inscrire = function (etat, ev) {
    var b = trouver(etat.boite, ev.sujet);
    if (!etat.conseil) return 'Une question au Socle se pose au conseil.';
    if (!b && vide(ev.texte)) return 'Quelle est la question ?';
    etat.charte.questionsAuSocle.push({
      id: numeroLibre(etat, 'question', 'q', ev.id, etat.charte.questionsAuSocle), auteur: b ? b.auteur : ev.auteur, socle: ev.socle || (b && b.socle) || null,
      texte: b ? b.texte : ev.texte, poseeAuConseil: etat.conseil.numero, poseeLe: etat.date, reponse: null
    });
    decision(etat, 'Question au Socle ' + M.de(prenom(etat, b ? b.auteur : ev.auteur)) + ' : les adultes doivent une raison au prochain conseil.');
    if (b) traiterSujet(etat, b.id, 'reponse_due');
  };
  H.question_socle_repondre = function (etat, ev) {
    var q = trouver(etat.charte.questionsAuSocle, ev.question);
    if (!q) return 'Cette question n\'a pas été posée.';
    if (!adulte(etat, ev.par)) return 'Ce sont les adultes qui doivent la raison.';
    if (vide(ev.reponse)) return 'Une question au Socle reçoit une raison, pas un silence.';
    q.reponse = ev.reponse; q.reponduLe = etat.date; q.reponduPar = ev.par; q.reponduAuConseil = etat.conseil ? etat.conseil.numero : null;
    decision(etat, 'Réponse à la question au Socle ' + M.de(prenom(etat, q.auteur)) + ' : « ' + ev.reponse + ' »');
  };
  H.article_des_ages_ecrire = function (etat, ev) {
    if (vide(ev.raison)) return 'Une différence entre enfants s\'écrit avec sa raison.';
    if (vide(ev.texte)) return 'Quelle est la différence ?';
    etat.charte.articlesDesAges.push({
      id: numeroLibre(etat, 'article', 'g', ev.id, etat.charte.articlesDesAges), texte: ev.texte, raison: ev.raison, ageDuCadet: ev.ageDuCadet || null,
      echeance: ev.echeance || (ev.ageDuCadet ? 'à ' + ev.ageDuCadet + ' ans' : null), couvre: ev.couvre || null,
      conseil: etat.conseil ? etat.conseil.numero : null, date: etat.date
    });
    if (etat.conseil) etat.conseil.articleDu = false;
  };
  H.pesee_conclure = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'La pesée se fait au conseil.';
    if (['expliquer', 'ajuster', 'compenser'].indexOf(ev.issue) === -1) return 'Trois issues : expliquer, ajuster, compenser.';
    decision(etat, 'Pesée (' + ev.issue + ') : ' + (vide(ev.texte) ? 'la différence est examinée.' : ev.texte));
    if (ev.issue === 'expliquer') c.articleDu = true;
    if (ev.sujet) traiterSujet(etat, ev.sujet, 'pesee_' + ev.issue);
  };
  H.defi_proposer = function (etat, ev) {
    var c = etat.conseil, r = defiValide(ev);
    if (!c) return 'Un Défi se propose au conseil.';
    if (M.etapeIndex(etat) >= 3) return 'Plus de Défi à l\'écran : le cahier s\'en charge.';
    if (r) return r;
    c.defiPropositions.push({ par: ev.par || null, id: ev.id || null, texte: ev.texte || null, titre: ev.titre || null, mode: ev.mode || null, cible: ev.cible || null, etapes: ev.etapes || null });
    c.defiSuivant = c.defiPropositions.length === 1 ? c.defiPropositions[0] : null;
  };
  H.defi_tirer = function (etat, ev) {
    var c = etat.conseil;
    if (!c || !c.defiPropositions.length) return 'Aucun Défi n\'est proposé.';
    var p = c.defiPropositions, choisi = null;
    if (ev.resultat !== undefined && ev.resultat !== null) {
      choisi = typeof ev.resultat === 'number' ? p[ev.resultat] : p.filter(function (x) { return x.id === ev.resultat; })[0];
      if (!choisi) return 'Ce Défi n\'est pas dans le chapeau.';
    } else choisi = p[M.tirage(etat, p.length)];
    c.defiSuivant = choisi;
  };
  H.defi_choisir = function (etat, ev) {
    var c = etat.conseil, r = defiValide(ev);
    if (!c) return 'Un Défi se choisit au conseil.';
    if (M.etapeIndex(etat) >= 3) return 'Plus de Défi à l\'écran : le cahier s\'en charge.';
    if (r) return r;
    c.defiSuivant = { par: ev.par || null, id: ev.id || null, texte: ev.texte || null, titre: ev.titre || null, mode: ev.mode || null, cible: ev.cible || null, etapes: ev.etapes || null };
  };
  function eligiblesGuetteurs(etat) {
    var c = etat.conseil;
    return etat.famille.places.filter(function (id) { return c ? (c.presents.indexOf(id) !== -1 || c.partis.indexOf(id) !== -1) : !M.estAbsent(etat, id, etat.date); });
  }
  H.guetteurs_tirer = function (etat, ev) {
    if (!etat.conseil) return 'Les Guetteurs se tirent au conseil.';
    if (M.etapeIndex(etat) >= 3) return 'Plus de Guetteurs à l\'écran : le cahier s\'en charge.';
    var ids = eligiblesGuetteurs(etat), t = ev.tirage;
    if (t) {
      var cles = Object.keys(t);
      var ok = cles.length === ids.length && ids.every(function (id) { return t[id] && t[id] !== id && ids.indexOf(t[id]) !== -1; }) &&
        ids.every(function (id) { return cles.some(function (k) { return t[k] === id; }); });
      if (!ok) return 'Personne ne se guette soi-même, et chacun est guetté une fois.';
      etat.conseil.guetteursSuivants = clone(t); return;
    }
    var r = M.guetteursTires(etat, ids);
    etat.tirages = r.tirages; etat.conseil.guetteursSuivants = r.tirage;
  };
  function auGrand(etat) { return (etat.conseil && etat.conseil.format === 'grand') ? null : 'Cela se fait au Grand Conseil.'; }
  H.charte_relire = function (etat, ev) {
    var r = auGrand(etat), c = etat.conseil; if (r) return r;
    (ev.adoptees || []).forEach(function (id) { var x = trouver(etat.charte.regles, id); if (x && x.statut === 'essai') { adopter(etat, x); c.saison.adoptees.push(id); } });
    (ev.retirees || []).forEach(function (id) { var x = trouver(etat.charte.regles, id); if (x && x.statut !== 'retiree') { x.statut = 'retiree'; x.retireeLe = etat.date; c.saison.retirees.push(id); } });
    c.saison.relue = true;
  };
  H.fierte_dire = function (etat, ev) {
    var r = auGrand(etat); if (r) return r;
    if (vide(ev.texte) || !membre(etat, ev.membre)) return 'Une fierté se dit en une phrase.';
    etat.saison.fiertes[ev.membre] = ev.texte;
  };
  H.projet_choisir = function (etat, ev) {
    var r = auGrand(etat); if (r) return r;
    if (vide(ev.texte)) return 'Quel projet pour la saison ?';
    etat.saison.projet = ev.texte; etat.conseil.projetChoisi = true;
  };
  H.dictee_enregistrer = function (etat, ev, ctx) {
    var c = etat.conseil, v = ev.verdicts || {}, ids = Object.keys(v), i, r;
    if (!c || c.mode !== 'retournee') return 'La dictée du Scribe, c\'est à l\'étape « Tablette retournée ».';
    for (i = 0; i < ids.length; i++) {
      var e = eng(etat, ids[i]);
      r = verdictPossible(etat, { membre: e ? e.membre : null, engagement: ids[i], verdict: v[ids[i]] });
      if (r) return r;
    }
    ids.forEach(function (id) { prononcer(etat, { engagement: id, verdict: v[id] }, ctx); });
    (ev.decisions || []).forEach(function (t) { decision(etat, t); });
    etat.boite.forEach(function (b) { if (b.type === 'merci' && b.statut === 'en_attente') b.statut = 'lu'; });
    var m = ev.merci;
    if (m && m.boite) { var b = trouver(etat.boite, m.boite); if (b) m = { de: b.auteur, pour: b.pour, texte: b.texte }; }
    if (m && m.de && !c.gardeMerci) c.gardeMerci = { de: m.de, pour: m.pour, texte: m.texte, dessin: null };
    else if (c.gardeMerci === null) c.gardeMerci = false;
    if (ev.nouvelles) c.nouvelles = c.presents.slice();
    c.dicte = true;
  };
  H.signer = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'On signe au conseil.';
    if (c.presents.indexOf(ev.membre) === -1) return prenom(etat, ev.membre) + ' n\'est pas à la table.';
    if (c.signatures.indexOf(ev.membre) === -1) c.signatures.push(ev.membre);
  };
  H.temps_doux_choisir = function (etat, ev) {
    var c = etat.conseil;
    if (!c) return 'Le temps doux se choisit à la clôture du conseil.';
    if (etat.tempsDoux.indexOf(ev.jeu) === -1) return 'Ce jeu n\'est pas dans nos dix temps doux.';
    c.tempsDoux = { jeu: ev.jeu, minutes: (etat.defi && etat.defi.tenu) ? 20 : 10 };
  };

  /* ------------------------------------------------------------------ */
  /* La clôture (dossier 4.3, « Effet de conseil_clore »)                 */
  /* ------------------------------------------------------------------ */
  function pageDuConseil(etat) {
    var c = etat.conseil, d = etat.defi;
    var page = {
      genre: c.format === 'fondateur' ? 'fondateur' : 'conseil', conseil: c.numero, semaine: etat.semaine, date: etat.date,
      format: c.format, mode: c.mode, dureeMin: Math.round(c.ecouleS / 60), heureDebut: M.heureLisible(c.debutS), heureFin: M.heureLisible(c.debutS + c.ecouleS),
      roles: clone(c.roles), copilote: c.copilote, fantaisie: c.fantaisie, partis: c.partis.slice(), reprise: c.reprise,
      merci: c.gardeMerci || null,
      verdicts: etat.engagements.filter(function (e) { return e.statut === 'actif' && e.ligne && c.presents.concat(c.partis).indexOf(e.membre) !== -1; }).map(function (e) {
        var l = M.ligne(etat, e), compte = e.mode === 'compte' && M.gardeEncoches(etat, e.membre);
        return {
          membre: e.membre, engagement: e.id, phrase: M.phrase(e), mode: compte ? 'compte' : 'ressenti',
          encoches: compte ? l.encoches : null, occasions: compte ? l.occasions : null, seuil: compte ? l.seuil : null,
          repere: c.reperes[e.id] || null, verdict: c.verdicts[e.id] || 'non_dit', sortie: (c.sorties[e.id] || {}).sortie || null,
          reformule: c.reformulations[e.id] === 'faite', acquis: e.sortant === 'acquis' ? e.titre : null
        };
      }),
      defi: c.defiConstate && !c.defiConstate.aucun ? c.defiConstate : (d ? { id: d.id, texte: d.titre || d.texte, compteur: d.compteur, cible: d.cible, tenu: d.tenu, mode: d.mode, nonConstate: true } : null),
      sujets: c.traites.map(function (t) { return { sujet: t.sujet, titre: t.titre, type: t.type, issue: t.issue }; }),
      usages: clone(c.usages), decisions: c.decisions.slice(), confirmations: clone(c.confirmations),
      signatures: c.signatures.slice(), tempsDoux: c.tempsDoux
    };
    if (c.format === 'grand') {
      var rel = etat.inventaire.releves;
      page.grand = {
        inventaire: rel.length ? { apres: rel[rel.length - 1].comptes, avant: rel.length > 1 ? rel[rel.length - 2].comptes : null, premier: rel[0].comptes } : null,
        fiertes: clone(etat.saison.fiertes), projet: etat.saison.projet, saison: etat.saison.numero,
        adoptees: c.saison.adoptees.slice(), retirees: c.saison.retirees.slice(),
        charte: { socle: etat.charte.socle.length, regles: M.reglesActives(etat).length, accords: etat.charte.accords.length, acquis: M.acquis(etat).length + c.acquis.length }
      };
    }
    if (c.format === 'fondateur') {
      page.fondation = {
        nomDuConseil: etat.famille.nomDuConseil, objetDeParole: etat.famille.objetDeParole, motSignal: etat.famille.motSignal,
        coins: etat.membres.map(function (m) { return { membre: m.id, coin: m.coin }; }), roue: etat.roue.ordre.slice(),
        releve: etat.inventaire.releves.length ? etat.inventaire.releves[0].comptes : null,
        engagements: etat.engagements.map(function (e) { return { membre: e.membre, phrase: M.phrase(e), jours: e.jours.length, seuil: e.seuil, mode: e.mode }; }),
        tempsDoux: etat.tempsDoux.slice(), socle: etat.charte.socle.length
      };
    }
    return page;
  }
  function tournerLesEngagements(etat) {
    var c = etat.conseil, pagesAcquis = [];
    etat.engagements.forEach(function (e) {
      if (e.statut === 'sommeil') { e.statut = 'actif'; }
      if (e.statut !== 'actif') return;
      var s = c.sorties[e.id] || null;
      if (e.ligne) archiverLigne(etat, e, c.numero, c.verdicts[e.id], s && s.sortie);
      if (s) {
        if (s.jours) e.jours = s.jours.slice();
        if (s.seuil !== undefined) e.seuil = s.seuil;
        if (s.quand) e.quand = s.quand;
        if (s.alors) e.alors = s.alors;
        if (s.allie) e.allie = s.allie;
        e.derniereSortie = s.sortie;
      }
      var a = c.ajustements[e.id];
      if (a) ['quand', 'alors', 'famille', 'mode', 'jours', 'seuil', 'critere'].forEach(function (k) { e[k] = clone(a[k]); });
      if (e.sortant === 'acquis') {
        e.statut = 'acquis'; e.acquisAuConseil = c.numero; e.acquisLe = etat.date; e.questionAuConseil = (c.numero || etat.conseilsTenus) + 4; e.ligne = null;
        pagesAcquis.push({ genre: 'acquis', engagement: e.id, membre: e.membre, titre: e.titre, phrase: M.phrase(e), date: etat.date, conseil: c.numero });
      } else if (e.sortant === 'clos' || e.sortant === 'reformule') { e.statut = e.sortant; e.ligne = null; }
      else ouvrirLigne(etat, e, etat.date, etat.semaine + 1);
      delete e.sortant;
    });
    return pagesAcquis;
  }
  function installerDefiEtGuetteurs(etat) {
    var c = etat.conseil;
    if (M.etapeIndex(etat) >= 3) { etat.defi = null; etat.guetteurs = {}; return; }
    etat.defi = c.defiSuivant ? creerDefi(c.defiSuivant) : null;
    if (c.guetteursSuivants) etat.guetteurs = c.guetteursSuivants;
    else { var r = M.guetteursTires(etat, eligiblesGuetteurs(etat)); etat.tirages = r.tirages; etat.guetteurs = r.tirage; }
  }
  function clore(etat, ctx, genrePage) {
    var c = etat.conseil, format = c.format, page = pageDuConseil(etat), fondateur = format === 'fondateur';
    var principal = c.numero !== null && !fondateur;
    if (genrePage) page.genre = genrePage;
    etat.grandLivre.push(page);
    if (!principal && !fondateur) {            /* conseil éclair, court à sujet : la page, le sujet, le compte des conseils à sujets */
      etat.conseilsASujets++;
      if (format === 'eclair') etat.eclairCetteSemaine = true;
      etat.conseil = null;
      effet(ctx, 'conseil_leve', { heure: page.heureFin });
      return;
    }
    tournerLesEngagements(etat).forEach(function (p) { etat.grandLivre.push(p); });
    installerDefiEtGuetteurs(etat);
    if (fondateur) {
      etat.semaine = 1; etat.debutSemaine = etat.date; etat.prochainConseil = prochainCreneau(etat, etat.date, 4);
      etat.conseil = null;
      effet(ctx, 'conseil_leve', { heure: page.heureFin });
      return;
    }
    etat.conseilsTenus++;
    if (c.mode !== 'cahier' && M.aUnTempsSujets(format)) {
      etat.conseilsASujets++;
      etat.boite.forEach(function (b) {
        if (b.statut !== 'en_attente' || b.type === 'merci' || c.ecartes.indexOf(b.id) !== -1) return;
        if (c.echecs.indexOf(b.id) !== -1) b.echecsConsentement = (b.echecsConsentement || 0) + 1;
        b.conseilsAttendus++;
        if (b.conseilsAttendus >= 3) { b.statut = 'retire'; b.retireLe = etat.date; b.motRetrait = 'Tu peux le redéposer.'; }
      });
    }
    etat.boite = etat.boite.filter(function (b) { return !(b.type === 'merci' && b.statut === 'lu'); });
    if (etat.roue.ordre.length) {
      etat.roue.sansGesteLaSemaineDerniere = M.sansGeste(c.roles, c.presents.concat(c.partis));
      etat.roue.cran++;
    }
    var pres = membre(etat, c.roles.presidence); if (pres) pres.presidences++;
    etat.dimanches.push({ semaine: etat.semaine, date: etat.date, statut: 'tenu', conseil: c.numero, format: c.mode === 'cahier' ? 'cahier' : format });
    if (format === 'grand') { etat.grandConseilDu = false; etat.saison = { numero: etat.saison.numero + 1, projet: etat.saison.projet, fiertes: {} }; }
    else if (etat.semaine % 13 === 0) etat.grandConseilDu = true;
    etat.semaine++; etat.debutSemaine = etat.date; etat.prochainConseil = prochainCreneau(etat, etat.date, 4);
    etat.charte.accords.forEach(function (a) { Object.keys(a.etats).forEach(function (k) { a.etats[k].sessions = 0; a.etats[k].depassements = 0; }); });
    etat.effacement.conseilsDeSuite++; etat.effacement.sautesDeSuite = 0; etat.effacement.questionEnAttente = false;
    etat.pausesDeLaSemaine = []; etat.eclairCetteSemaine = false; etat.presence.vacances = null;
    if (c.mode !== 'cahier' && M.aUnTempsSujets(format)) etat.conseilsDepuisFantaisie = c.fantaisie ? 0 : etat.conseilsDepuisFantaisie + 1;
    etat.carteFantaisie = null;
    etat.conseil = null;
    etat.effacement.etapeProposee = M.etapeProposee(etat);
    if (etat.effacement.etapeProposee) effet(ctx, 'etape_proposee', { etape: etat.effacement.etapeProposee });
    effet(ctx, 'conseil_leve', { heure: page.heureFin, tempsDoux: page.tempsDoux });
  }
  H.conseil_clore = function (etat, ev, ctx) {
    var c = etat.conseil, i, r;
    if (!c) return 'Aucun conseil n\'est ouvert.';
    if (c.mode === 'cahier') return 'À l\'étape Cahier, le conseil se clôt en photographiant la page.';
    if (c.temps < c.tempsListe.length - 1) return 'Le conseil n\'est pas fini : il reste des temps.';
    if (c.mode === 'retournee' && !c.dicte) return 'Le Scribe n\'a pas encore dicté.';
    r = sortiesManquantes(etat); if (r) return r;
    if (c.mode === 'guide') for (i = 0; i < c.presents.length; i++) if (c.signatures.indexOf(c.presents[i]) === -1) return 'Il manque la signature ' + M.de(prenom(etat, c.presents[i])) + '.';
    clore(etat, ctx, null);
  };
  H.page_photographier = function (etat, ev, ctx) {
    var c = etat.conseil;
    if (!c || c.mode !== 'cahier') return 'On photographie la page du cahier à l\'étape « Cahier », le conseil ouvert.';
    clore(etat, ctx, 'photo');
  };

  /* ------------------------------------------------------------------ */
  /* Macros du récit (dossier 4.4)                                        */
  /* ------------------------------------------------------------------ */
  function Refus(message) { this.refus = message; }
  function journalPlus(journal, ev, surPlace) {
    var dernier = journal[journal.length - 1];
    if (ev.type === 'tic' && dernier && dernier.type === 'tic') {
      var fusion = { type: 'tic', secondes: dernier.secondes + ev.secondes };
      if (surPlace) { journal[journal.length - 1] = fusion; return journal; }
      return journal.slice(0, -1).concat([fusion]);
    }
    if (surPlace) { journal.push(ev); return journal; }
    return journal.concat([ev]);
  }
  /* Joue un événement élémentaire à l'intérieur d'une macro : un refus arrête tout. */
  function jouer(etat, ev, ctx) {
    var r = H[ev.type](etat, ev, ctx);
    if (r === 'IGNORER') return;
    if (r) throw new Refus('Récit : « ' + ev.type + ' » refusé — ' + r);
    journalPlus(etat.journal, clone(ev), true);
  }
  function fiche(ev) { return typeof ev.fiche === 'string' ? D.CHRONIQUE[ev.fiche] : ev.fiche; }
  function vivre(etat, f, ctx) {
    var depots = (f.depots || []).map(function (id) { return D.deposer(id); });
    for (;;) {
      var jour = etat.date;
      depots.forEach(function (d) { if (d.le === jour && !trouver(etat.boite, d.id)) jouer(etat, d, ctx); });
      etat.engagements.forEach(function (e) {
        var cible = (f.encoches || {})[e.id];
        if (cible === undefined || !M.peutMarquer(etat, e.membre, e, jour) || e.ligne.marques[jour]) return;
        var faits = M.ligne(etat, e).encoches;
        jouer(etat, { type: 'encoche_marquer', membre: e.membre, engagement: e.id, marque: faits < cible ? 'fait' : 'pas_fait' }, ctx);
      });
      var d = etat.defi;
      if (d && f.defi && !d.tenu && d.compteur < f.defi && jour > etat.debutSemaine) {
        var reste = M.ecart(jour, f.date) + 1, besoin = f.defi - d.compteur, n = Math.ceil(besoin / Math.max(1, reste));
        if (d.mode !== 'etapes') n = Math.min(n, d.parJour || 1);
        for (var i = 0; i < n; i++) jouer(etat, { type: 'defi_avancer', par: etat.roue.ordre[0] || null }, ctx);
        if (n > 0 && etat.questionsLues.indexOf(jour) === -1) jouer(etat, { type: 'question_lire' }, ctx);
      }
      if (jour >= f.date) break;
      jouer(etat, { type: 'jour_passer' }, ctx);
    }
  }
  function resumer(etat, f, ctx) {
    function j(ev) { jouer(etat, ev, ctx); }
    if (!etat.conseil) j({ type: 'conseil_ouvrir', format: f.format, copilote: f.copilote || undefined, reprise: !!f.reprise });
    var c = etat.conseil;
    if (c.mode === 'cahier') { j({ type: 'page_photographier' }); return; }
    if (f.quitte && c.presents.indexOf(f.quitte) !== -1 && c.temps === 0) {      /* quelqu'un quitte la table dès l'ouverture */
      if (!c.bougie) j({ type: 'bougie_allumer' });
      if (!c.panier) j({ type: 'telephones_au_panier' });
      j({ type: 'table_quitter', membre: f.quitte });
    }
    function merciDuScribe() {
      var m = f.merci;
      if (!m) { j({ type: 'merci_garder', aucun: true }); return; }
      if (m.boite) { j({ type: 'merci_lire', id: m.boite }); j({ type: 'merci_garder', id: etat.conseil.mercis[etat.conseil.mercis.length - 1].id }); return; }
      j({ type: 'merci_garder', de: m.de, pour: m.pour, texte: m.texte });
    }
    function verdicts() {
      var res = {};
      M.engagementsAuBilan(etat).forEach(function (e) {
        var v = (f.verdicts || {})[e.id] || ((e.mode === 'compte' && M.gardeEncoches(etat, e.membre)) ? M.ligne(etat, e).repere : null);
        if (!v) throw new Refus('Récit : la fiche ' + f.id + ' ne donne pas de verdict pour ' + e.id + '.');
        res[e.id] = v;
      });
      return res;
    }
    function apresVerdicts() {
      (f.sorties || []).forEach(function (s) { var ev = clone(s); ev.type = 'sortie_choisir'; j(ev); });
      (f.acquis || []).forEach(function (a) { j({ type: 'acquis_declarer', engagement: a.engagement, titre: a.titre }); });
    }
    function engagements() {
      (f.operations || []).forEach(j);
      etat.engagements.forEach(function (e) {
        if ((e.statut === 'actif' || e.statut === 'sommeil') && !e.sortant && e.ligne !== null && !etat.conseil.operations[e.id] && etat.conseil.presents.indexOf(e.membre) !== -1)
          j({ type: 'engagement_garder', engagement: e.id });
      });
      if (M.etapeIndex(etat) < 3) {
        if (f.defiSuivant) j(typeof f.defiSuivant === 'string' ? { type: 'defi_choisir', id: f.defiSuivant } : (function () { var x = clone(f.defiSuivant); x.type = 'defi_choisir'; return x; })());
        j({ type: 'guetteurs_tirer' });
      }
    }
    function lever() {
      var cible = (f.dureeMin || (M.dureeFormat(etat.conseil.format) + (etat.reglages.bougeotte && M.aUnTempsSujets(etat.conseil.format) ? 1 : 0))) * 60;
      if (f.tempsDoux) j({ type: 'temps_doux_choisir', jeu: f.tempsDoux });
      if (cible > etat.conseil.ecouleS) j({ type: 'tic', secondes: cible - etat.conseil.ecouleS });
      j({ type: 'conseil_clore' });
    }
    if (c.mode === 'retournee') {
      j({ type: 'conseil_avancer' });
      if (f.fantaisie) j({ type: 'carte_fantaisie_retourner', carte: f.fantaisie });
      (f.confirmations || []).forEach(function (x) { j({ type: 'acquis_confirmer', engagement: x.engagement, reponse: x.reponse }); });
      j({ type: 'dictee_enregistrer', verdicts: c.reprise ? {} : verdicts(), decisions: f.decisions || [], merci: f.merci || null, nouvelles: c.reprise });
      apresVerdicts();
      (f.sujets || []).forEach(j);
      engagements(); lever();
    } else {
      for (;;) {
        c = etat.conseil;
        var t = c.tempsListe[c.temps];
        if (t === 'ouverture') {
          if (!c.bougie) j({ type: 'bougie_allumer' });
          if (!c.panier) j({ type: 'telephones_au_panier' });
          if (f.fantaisie) j({ type: 'carte_fantaisie_retourner', carte: f.fantaisie });
        } else if (t === 'mercis') merciDuScribe();
        else if (t === 'bilan') {
          (f.confirmations || []).forEach(function (x) { j({ type: 'acquis_confirmer', engagement: x.engagement, reponse: x.reponse }); });
          if (c.reprise) c.presents.forEach(function (id) { j({ type: 'nouvelle_dire', membre: id }); });
          else { var v = verdicts(); Object.keys(v).forEach(function (id) { j({ type: 'verdict_prononcer', membre: trouver(etat.engagements, id).membre, engagement: id, verdict: v[id] }); }); }
          apresVerdicts();
        } else if (t === 'defi') { if (!f.sansDefi) j({ type: 'defi_constater' }); }
        else if (t === 'sujets' || t === 'saison') (f.sujets || []).forEach(j);
        else if (t === 'engagements') engagements();
        if (c.temps >= c.tempsListe.length - 1) {
          c.presents.forEach(function (id) { j({ type: 'signer', membre: id }); });
          lever(); break;
        }
        j({ type: 'conseil_avancer' });
      }
    }
    (f.apres || []).forEach(j);
  }
  var MACROS = {
    semaine_vivre: function (etat, ev, ctx) { vivre(etat, fiche(ev), ctx); },
    conseil_resumer: function (etat, ev, ctx) { resumer(etat, fiche(ev), ctx); },
    semaine_resumer: function (etat, ev, ctx) {
      var f = fiche(ev), lundi = M.plusJours(f.date, 1);
      if (f.genre === 'vacances') {
        if (!etat.presence.vacances) jouer(etat, { type: 'vacances_declarer', jusquAu: f.vacances.jusquAu }, ctx);
        jouer(etat, { type: 'aller_au', date: lundi }, ctx);
      } else if (f.genre === 'saute' || f.genre === 'hors_ecran') jouer(etat, { type: 'aller_au', date: lundi }, ctx);
      else if (f.genre === 'cahier') {
        jouer(etat, { type: 'aller_au', date: f.date }, ctx);
        jouer(etat, { type: 'conseil_ouvrir' }, ctx);
        jouer(etat, { type: 'page_photographier' }, ctx);
      } else { vivre(etat, f, ctx); resumer(etat, f, ctx); }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Interface publique                                                   */
  /* ------------------------------------------------------------------ */
  function appliquer(etat, ev) {
    var travail = M.copie(etat), ctx = { effets: [] }, r;
    if (MACROS[ev.type]) {
      travail.journal = etat.journal.slice();
      try { MACROS[ev.type](travail, ev, ctx); }
      catch (x) { if (x instanceof Refus) return { etat: etat, refus: x.refus, effets: [] }; throw x; }
      return { etat: travail, refus: null, effets: ctx.effets };
    }
    if (!H[ev.type]) return { etat: etat, refus: 'Événement inconnu : ' + ev.type, effets: [] };
    r = H[ev.type](travail, ev, ctx);
    if (r === 'IGNORER') return { etat: etat, refus: null, effets: [] };
    if (r) return { etat: etat, refus: r, effets: [] };
    travail.journal = journalPlus(etat.journal, clone(ev), false);
    return { etat: travail, refus: null, effets: ctx.effets };
  }
  function rejouer(etat, evenements) {
    var refus = [], effets = [];
    evenements.forEach(function (ev, i) {
      var r = appliquer(etat, ev);
      etat = r.etat;
      if (r.refus) refus.push({ index: i, evenement: ev, message: r.refus });
      effets = effets.concat(r.effets);
    });
    return { etat: etat, refus: refus, effets: effets };
  }
  var cachePas = {};
  /* Le pas n du récit : rejeu des pas 1 à n depuis ETAT_AVANT_J0 (résultats gardés en mémoire). */
  function pasDuRecit(n) {
    n = Math.max(1, Math.min(D.RECIT.length, n));
    if (cachePas[n]) return cachePas[n];
    var base = n === 1 ? clone(D.ETAT_AVANT_J0) : pasDuRecit(n - 1).etat;
    cachePas[n] = rejouer(base, D.RECIT[n - 1].evenements);
    return cachePas[n];
  }
  function etatAuPas(n) { return pasDuRecit(n).etat; }
  /* État intermédiaire d'un pas : avant le premier événement du type donné (pour montrer une Pause déjà refermée). */
  function etatDuPasAvant(n, type) {
    var evs = D.RECIT[n - 1].evenements, i = 0;
    while (i < evs.length && evs[i].type !== type) i++;
    return rejouer(n === 1 ? clone(D.ETAT_AVANT_J0) : etatAuPas(n - 1), evs.slice(0, i)).etat;
  }

  M.appliquer = appliquer; M.rejouer = rejouer; M.pasDuRecit = pasDuRecit; M.etatAuPas = etatAuPas; M.etatDuPasAvant = etatDuPasAvant;
  M.etatInitial = function () { return etatAuPas(D.PAS_INITIAL); };
  M.TYPES_EVENEMENTS = Object.keys(H).concat(Object.keys(MACROS));
  M.creerDefi = creerDefi; M.prochainCreneau = prochainCreneau;
})(typeof window !== 'undefined' ? window : globalThis);
