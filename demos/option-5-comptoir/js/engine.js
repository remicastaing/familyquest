/*
 * Le Comptoir — moteur de règles.
 * Fonctions pures : état + événement → nouvel état. Aucun accès au DOM,
 * à l'heure réelle ni au stockage ; aucun aléa.
 * Exposé comme variable globale (Comptoir) et par module.exports.
 * Les catalogues viennent de data.js (ComptoirDonnees), référencés par identifiant.
 */
(function (racine) {
  'use strict';

  var D = (typeof module !== 'undefined' && module.exports && typeof require === 'function')
    ? require('./data.js')
    : racine.ComptoirDonnees;
  var CAT = D.catalogues;

  var DUREE = { 1: 2, 2: 3, 3: 3, 4: 4 };
  var PLAFOND_BOURSE = 60;
  var REPORT_MAX = 30;
  var CHANTIER_MAX = 12;
  var QUOTA_LEVEES = 2;
  var PRIX_SORTIE_MAX = 120;

  /* ------------------------------------------------------------------ */
  /* Dates (calcul pur sur des chaînes AAAA-MM-JJ)                       */
  /* ------------------------------------------------------------------ */

  var JOURS = ['', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
  var JOURS_COURTS = ['', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

  function deux(n) { return n < 10 ? '0' + n : '' + n; }
  function versJours(iso) {
    var p = iso.split('-');
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }
  function versIso(j) {
    var d = new Date(j * 86400000);
    return d.getUTCFullYear() + '-' + deux(d.getUTCMonth() + 1) + '-' + deux(d.getUTCDate());
  }
  function ajouterJours(iso, n) { return versIso(versJours(iso) + n); }
  function jourSemaine(iso) { return ((versJours(iso) + 3) % 7) + 1; }     /* 1 = lundi … 7 = dimanche */
  function lundiDe(iso) { return ajouterJours(iso, 1 - jourSemaine(iso)); }
  function dimancheDe(iso) { return ajouterJours(lundiDe(iso), 6); }
  function quantieme(iso) { var j = +iso.split('-')[2]; return j === 1 ? '1ᵉʳ' : '' + j; }
  function dateLongue(iso, sansAnnee) {
    var p = iso.split('-');
    return JOURS[jourSemaine(iso)] + ' ' + quantieme(iso) + ' ' + MOIS[+p[1] - 1] + (sansAnnee ? '' : ' ' + p[0]);
  }
  function dateMoyenne(iso) {          /* « 14 mars 2027 » */
    var p = iso.split('-');
    return quantieme(iso) + ' ' + MOIS[+p[1] - 1] + ' ' + p[0];
  }
  function dateJourMois(iso) {         /* « 14 mars » */
    var p = iso.split('-');
    return quantieme(iso) + ' ' + MOIS[+p[1] - 1];
  }
  function dateCourte(iso) {           /* « dim. 10 janv. » */
    var p = iso.split('-');
    return JOURS_COURTS[jourSemaine(iso)] + ' ' + quantieme(iso) + ' ' + MOIS_COURTS[+p[1] - 1];
  }
  function nomDuMois(iso) { return MOIS[+iso.split('-')[1] - 1]; }
  function heureFr(hhmm) {
    var p = hhmm.split(':');
    return (+p[0]) + ' h ' + p[1];
  }
  function ajouterMinutes(hhmm, n) {
    var p = hhmm.split(':');
    var t = (+p[0]) * 60 + (+p[1]) + n;
    return deux(Math.floor(t / 60)) + ':' + deux(t % 60);
  }
  function nombre(x) {                 /* une décimale, virgule française */
    var a = Math.round(x * 10) / 10;
    var s = (a % 1 === 0) ? String(a) : a.toFixed(1);
    return s.replace('.', ',');
  }
  function pourcent(x) { return Math.round(x * 100) + ' %'; }

  /* ------------------------------------------------------------------ */
  /* Outils                                                              */
  /* ------------------------------------------------------------------ */

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function membre(e, id) {
    for (var i = 0; i < e.membres.length; i++) { if (e.membres[i].id === id) { return e.membres[i]; } }
    return null;
  }
  function routine(e, id) {
    for (var i = 0; i < e.routines.length; i++) { if (e.routines[i].id === id) { return e.routines[i]; } }
    return null;
  }
  function estAdulte(e, id) { var m = membre(e, id); return !!m && m.role === 'adulte'; }
  function adultes(e) { return e.membres.filter(function (m) { return m.role === 'adulte'; }).map(function (m) { return m.id; }); }
  function zeros(e) { var o = {}; e.membres.forEach(function (m) { o[m.id] = 0; }); return o; }
  function tableau(x) { return x == null ? [] : (Array.isArray(x) ? x : [x]); }
  function modeleDe(r) { return CAT.modeles[r.modele]; }
  function etapeDuModele(r, id) {
    var es = modeleDe(r).etapes;
    for (var i = 0; i < es.length; i++) { if (es[i].id === id) { return es[i]; } }
    return null;
  }
  function nomRoutine(e, r) {          /* « Devoirs d'Ilyès » */
    return r.nom + ' ' + membre(e, r.personne).de;
  }
  function refus(raison, donnees) { return { ok: false, raison: raison, donnees: donnees || {} }; }
  var OUI = { ok: true };

  /* ------------------------------------------------------------------ */
  /* Calendrier, présence, rôles                                         */
  /* ------------------------------------------------------------------ */

  function configuration(e, lundi) {
    var cal = e.calendrier;
    if (cal.exceptions && cal.exceptions[lundi]) { return cal.exceptions[lundi]; }
    var i = Math.floor((versJours(lundi) - versJours(cal.reference)) / 7);
    if (i < 0) { return cal.alternance[0]; }
    return cal.alternance[i % cal.alternance.length];
  }
  function membresDeLaSemaine(e, lundi) {
    return e.calendrier.configurations[configuration(e, lundi)].membres.slice();
  }
  function enSommeil(e, qui, date) {
    return e.calendrier.sommeils.some(function (s) {
      return (s.qui === 'tous' || s.qui === qui) && s.du <= date && date <= s.au;
    });
  }
  function estPresent(e, qui, date) {
    date = date || e.horloge.date;
    return membresDeLaSemaine(e, lundiDe(date)).indexOf(qui) >= 0 && !enSommeil(e, qui, date);
  }
  function presents(e, date) {
    date = date || e.horloge.date;
    var ids = membresDeLaSemaine(e, lundiDe(date));
    return e.membres.filter(function (m) { return ids.indexOf(m.id) >= 0 && !enSommeil(e, m.id, date); })
      .map(function (m) { return m.id; });
  }
  function estJourDeReprise(e, qui, date) {
    date = date || e.horloge.date;
    return estPresent(e, qui, date) && !estPresent(e, qui, ajouterJours(date, -1));
  }
  function rangDansConfiguration(e, lundi) {
    var config = configuration(e, lundi), n = 0, l = e.calendrier.reference;
    while (l <= lundi) { if (configuration(e, l) === config) { n++; } l = ajouterJours(l, 7); }
    return Math.max(0, n - 1);
  }
  function roles(e, lundi) {
    lundi = lundi || e.semaine.lundi;
    var cal = e.calendrier, ids = membresDeLaSemaine(e, lundi), rang = rangDansConfiguration(e, lundi);
    var ordre = (cal.ordreCaissier || e.membres.slice().sort(function (a, b) { return a.age - b.age; }).map(function (m) { return m.id; }))
      .filter(function (id) { return ids.indexOf(id) >= 0; });
    var enfants = (cal.ordreTemoin || []).filter(function (id) { return ids.indexOf(id) >= 0; });
    var caissier = ordre.length ? ordre[rang % ordre.length] : null;
    var temoin = null;
    if (enfants.length) {
      var i = rang % enfants.length;
      temoin = enfants[i];
      if (temoin === caissier && enfants.length > 1) { temoin = enfants[(i + 1) % enfants.length]; }
    }
    return { caissier: caissier, temoin: temoin };
  }
  function prochainLundiDePresence(e, qui, apres) {
    var l = ajouterJours(lundiDe(apres), 7), garde = 0;
    while (membresDeLaSemaine(e, l).indexOf(qui) < 0 && garde < 60) { l = ajouterJours(l, 7); garde++; }
    return l;
  }
  function semainesDePresenceApres(e, qui, apres, n) {   /* lundi de la n-ième semaine de présence après une date */
    var l = lundiDe(apres), k = 0, garde = 0;
    while (k < n && garde < 120) {
      l = ajouterJours(l, 7); garde++;
      if (membresDeLaSemaine(e, l).indexOf(qui) >= 0) { k++; }
    }
    return l;
  }
  function etapeCalendrier(e, date) {
    if (e.comptoir.ferme) { return 5; }
    var depart = versJours(ajouterJours(e.comptoir.installation, 1));   /* le lundi qui suit l'installation */
    var semaines = Math.floor((versJours(date) - depart) / 7);
    if (semaines < 13) { return 1; }
    if (semaines < 26) { return 2; }
    if (semaines < 39) { return 3; }
    return 4;
  }
  function debutEtape(e, etape) {      /* lundi où commence une étape du calendrier */
    return ajouterJours(e.comptoir.installation, 1 + 91 * (etape - 1));
  }
  function semainesAvantFermeture(e) {
    return Math.max(0, Math.round((versJours(e.comptoir.fermeture) - versJours(e.horloge.date)) / 7));
  }

  /* ------------------------------------------------------------------ */
  /* Parts, Caisses                                                      */
  /* ------------------------------------------------------------------ */

  function joursDePresence(e, qui, lundi) {
    var m = membre(e, qui);
    if (membresDeLaSemaine(e, lundi).indexOf(qui) < 0) { return 0; }
    var n = 0;
    for (var i = 0; i < 7; i++) { if (!enSommeil(e, qui, ajouterJours(lundi, i))) { n++; } }
    if (m.joursParSemaine) { n = Math.min(n, m.joursParSemaine); }
    return n;
  }
  function part(e, qui, lundi) {
    lundi = lundi || e.semaine.lundi;
    return Math.ceil(membre(e, qui).part * joursDePresence(e, qui, lundi) / 7);
  }
  function plafondBriques(p) { return Math.floor(1.5 * p); }
  function briquesComptees(e, qui) {
    return Math.min(e.semaine.briques[qui] || 0, plafondBriques(part(e, qui)));
  }
  function apportSemaine(e) {
    var s = 0;
    e.membres.forEach(function (m) { s += briquesComptees(e, m.id); });
    return s;
  }
  function objectif(e, config) {
    config = config || e.semaine.config;
    var s = 0;
    if (config === e.semaine.config) {
      membresDeLaSemaine(e, e.semaine.lundi).forEach(function (id) { s += part(e, id); });
    } else {
      e.calendrier.configurations[config].membres.forEach(function (id) {
        var m = membre(e, id);
        s += Math.ceil(m.part * (m.joursParSemaine || 7) / 7);
      });
    }
    return s;
  }
  function soldeCaisse(e, config) {
    config = config || e.semaine.config;
    if (config !== e.semaine.config) { return e.caisses[config].solde; }
    return e.semaine.soldeReporte + apportSemaine(e) - e.semaine.depenseCaisse;
  }
  function ilManque(e, demande) {      /* { qui, ligne } pour la bourse ; { config, ligne } pour une Caisse */
    var prix = CAT.etals[demande.ligne].prix;
    if (demande.qui) { return Math.max(0, prix - e.bourses[demande.qui]); }
    return Math.max(0, prix - soldeCaisse(e, demande.config));
  }

  /* ------------------------------------------------------------------ */
  /* Construction des états                                              */
  /* ------------------------------------------------------------------ */

  function developperRoutine(def, lundi) {
    var mod = CAT.modeles[def.modele];
    return {
      id: def.id, personne: def.personne, modele: def.modele, nom: def.nom,
      jours: (def.jours || mod.jours).slice(), heureFin: def.heureFin,
      etapes: (def.etapes || mod.etapes.map(function (x) { return x.id; })).slice(),
      palier: def.palier, demi: !!def.demi, depuis: def.depuis || lundi,
      semaines: 0, suite: 0, retours: 0, retourRestant: 0,
      droit: null, acquisLe: null, controles: [], conjointeJusquAu: null, prolongation: null,
      parcours: [{ palier: def.palier, demi: !!def.demi, le: def.depuis || lundi }],
      historique: []
    };
  }
  function jourVide() {
    return { routines: {}, lignes: {}, echangeSoir: {}, geste: false, resumeLuPar: null };
  }
  function semaineVide(e, lundi) {
    var config = configuration(e, lundi), r = roles(e, lundi);
    return {
      lundi: lundi, config: config, caissier: r.caissier, temoin: r.temoin,
      titulaires: {}, choixAnticipes: {},
      galets: zeros(e), depenses: zeros(e), briques: zeros(e), lignesFaites: zeros(e), faitesParLigne: {},
      mercisRecus: zeros(e), rappelsRecus: zeros(e), joursDebites: zeros(e), relaisRecus: zeros(e),
      parRoutine: {}, partsDeclarees: {}, depassements: [],
      depenseCaisse: 0, soldeReporte: e.caisses[config].solde, report: zeros(e),
      marcheTenu: false, close: false
    };
  }

  function etatInitial(donnees, familleId) {
    donnees = donnees || D;
    var f = donnees.familles[familleId || 'petit-diallo'];
    var lundi = ajouterJours(f.installation, 1);
    var e = {
      version: 1,
      famille: { id: f.id, nom: f.nom },
      horloge: { date: f.installation, moment: 'soir' },
      comptoir: { installation: f.installation, fermeture: ajouterJours(f.installation, 364), etape: 1, ferme: false },
      membres: clone(f.membres).map(function (m) { m.etal = 'ouvert'; m.etalFermeLe = null; m.etalMotif = null; m.sortieDemandee = false; return m; }),
      calendrier: clone(f.calendrier),
      reglesMaison: clone(f.reglesMaison),
      routines: f.routines.map(function (r) { return developperRoutine(r, lundi); }),
      bareme: f.bareme.slice(),
      notesBareme: clone(f.notesBareme || []),
      etals: clone(f.etals),
      bourses: {}, caisses: {},
      semaine: null,
      jour: jourVide(),
      minutes: {}, debitsEnAttente: {},
      carnet: [], journal: [], aVoirDimanche: [], levees: [], treves: [], bons: [], bilans: [], sorties: [],
      marche: null, marchesManques: 0, joursBlancs: 0,
      cumul: { depuis: f.installation, rappels: {}, deTrop: {}, resumesLus: {}, resumesDOffice: 0 },
      compteurs: { journal: 0, bons: 0, mercis: 0, points: 0 },
      cloture: null,
      releveInitial: clone(f.releveInitial || {})
    };
    e.membres.forEach(function (m) { e.bourses[m.id] = 0; });
    Object.keys(e.calendrier.configurations).forEach(function (c) { e.caisses[c] = { solde: 0, visee: null }; });
    e.semaine = semaineVide(e, lundi);
    e.semaine.titulaires = clone(f.titulaires || {});
    calculerMinutes(e);
    return e;
  }

  /* Applique à un état une description partielle (états de saut, état préchargé). */
  function chargerPatch(e, p) {
    if (p.date) { e.horloge.date = p.date; e.horloge.moment = p.moment || 'matin'; }
    e.comptoir.etape = etapeCalendrier(e, e.horloge.date);
    if (p.caisses) { Object.keys(p.caisses).forEach(function (c) { e.caisses[c] = clone(p.caisses[c]); }); }
    if (p.bourses) { Object.keys(p.bourses).forEach(function (id) { e.bourses[id] = p.bourses[id]; }); }
    (p.routinesAjoutees || []).forEach(function (def) {
      if (!routine(e, def.id)) { e.routines.push(developperRoutine(def, def.depuis || lundiDe(e.horloge.date))); }
    });
    e.semaine = semaineVide(e, lundiDe(e.horloge.date));
    if (p.semaine) {
      Object.keys(p.semaine).forEach(function (k) {
        var v = p.semaine[k];
        if (v && typeof v === 'object' && !Array.isArray(v) && e.semaine[k] && typeof e.semaine[k] === 'object' && k !== 'titulaires' && k !== 'parRoutine') {
          Object.keys(v).forEach(function (id) { e.semaine[k][id] = v[id]; });
        } else {
          e.semaine[k] = clone(v);
        }
      });
    }
    Object.keys(e.semaine.parRoutine).forEach(function (id) {
      var c = e.semaine.parRoutine[id];
      if (c.zeros == null) { c.zeros = 0; }
    });
    e.jour = jourVide();
    if (p.jour) {
      e.jour.geste = !!p.jour.geste;
      Object.keys(p.jour.routines || {}).forEach(function (id) {
        var j = jourRoutine(e, id);
        Object.keys(p.jour.routines[id]).forEach(function (k) { j[k] = clone(p.jour.routines[id][k]); });
      });
    }
    if (p.routines) {
      Object.keys(p.routines).forEach(function (id) {
        var r = routine(e, id);
        if (r) { Object.keys(p.routines[id]).forEach(function (k) { r[k] = clone(p.routines[id][k]); }); }
      });
    }
    if (p.etalsFermes) {
      Object.keys(p.etalsFermes).forEach(function (id) {
        var m = membre(e, id);
        m.etal = 'ferme'; m.etalFermeLe = p.etalsFermes[id].le; m.etalMotif = p.etalsFermes[id].motif;
      });
    }
    ['carnet', 'levees', 'treves', 'aVoirDimanche', 'sorties', 'bons'].forEach(function (k) {
      if (p[k]) { e[k] = clone(p[k]); }
    });
    if (p.cumul) { Object.keys(p.cumul).forEach(function (k) { e.cumul[k] = clone(p.cumul[k]); }); }
    e.compteurs.mercis = e.carnet.length;
    e.compteurs.points = e.aVoirDimanche.length;
    e.journal = [];
    e.compteurs.journal = 0;
    (p.journal || [{ type: 'note', date: e.comptoir.installation, detail: 'Inscriptions antérieures : non reprises dans ce démonstrateur.' }])
      .forEach(function (l) {
        e.compteurs.journal++;
        e.journal.push({ n: e.compteurs.journal, date: l.date, moment: l.moment || '', type: l.type, qui: l.qui || null, par: l.par || null,
          valide: l.valide || 'repris', detail: l.detail, montant: l.montant == null ? null : l.montant, monnaie: l.monnaie || null,
          horsQuota: !!l.horsQuota, signe: l.signe || '' });
      });
    calculerMinutes(e);
    return e;
  }

  /* Reconstitue les routines à une date d'après la chronologie des paliers (dossier, § 8.2). */
  function appliquerChronologie(e, chronologie, date) {
    var lundi = lundiDe(date);
    Object.keys(chronologie).forEach(function (id) {
      var r = routine(e, id), jalons = chronologie[id];
      if (!r) { return; }
      var parcours = [], retours = 0, courant = null;
      jalons.forEach(function (j) {
        var enVigueur = (j.palier === 5) ? (j.le < date) : (j.le <= lundi);
        if (!enVigueur) { return; }
        parcours.push({ palier: j.palier, demi: !!j.demi, le: j.le, retour: !!j.retour, sortie: !!j.sortie });
        if (j.retour) { retours++; }
        courant = j;
        if (j.droit) { r.droit = { id: j.droit, statut: 'provisoire' }; }
      });
      if (!courant) { return; }
      r.palier = courant.palier; r.demi = !!courant.demi; r.retours = retours;
      r.parcours = parcours;
      if (courant.palier === 5) {
        r.acquisLe = courant.le; r.depuis = courant.le;
        if (r.droit) { r.droit.statut = 'definitif'; }
        var c1 = dimancheDe(semainesDePresenceApres(e, r.personne, courant.le, 5));
        var c2 = dimancheDe(semainesDePresenceApres(e, r.personne, courant.le, 9));
        r.controles = [{ le: c1, resultat: c1 < date ? 'tenu' : null }, { le: c2, resultat: c2 < date ? 'tenu' : null }];
      } else {
        r.depuis = courant.le;
        if (courant.retour) {
          var faites = 0, l = courant.le;
          while (l < lundi) { if (membresDeLaSemaine(e, l).indexOf(r.personne) >= 0) { faites++; } l = ajouterJours(l, 7); }
          r.retourRestant = Math.max(1, 2 - faites);
        }
      }
    });
  }

  function etatDeSaut(donnees, id, familleId) {
    donnees = donnees || D;
    var p = donnees.sauts[id];
    var e = etatInitial(donnees, familleId || 'petit-diallo');
    e.horloge.date = p.date;
    (p.routinesAjoutees || []).forEach(function (def) {
      var premier = donnees.chronologie[def.id] ? donnees.chronologie[def.id][0].le : lundiDe(p.date);
      if (premier <= lundiDe(p.date) && !routine(e, def.id)) {
        var d = clone(def); d.depuis = premier;
        e.routines.push(developperRoutine(d, premier));
      }
    });
    appliquerChronologie(e, donnees.chronologie, p.date);
    chargerPatch(e, p);
    e.cumul.depuis = lundiDe(p.date);
    e.saut = { id: id, libelle: p.libelle };
    return e;
  }

  function etatPrecharge(donnees, familleId) {
    donnees = donnees || D;
    var f = donnees.familles[familleId];
    var e = etatInitial(donnees, familleId);
    chargerPatch(e, f.precharge);
    e.saut = { id: familleId, libelle: dateLongue(f.precharge.date) };
    return e;
  }

  /* ------------------------------------------------------------------ */
  /* Journal                                                             */
  /* ------------------------------------------------------------------ */

  function inscrire(e, l) {
    e.compteurs.journal++;
    var ligne = {
      n: e.compteurs.journal, date: e.horloge.date, moment: e.horloge.moment,
      type: l.type, qui: l.qui || null, par: l.par || l.qui || null,
      valide: l.valide || (e.marche ? 'marche' : 'declare'),
      detail: l.detail, montant: l.montant == null ? null : l.montant, monnaie: l.monnaie || null,
      signe: l.signe || '', nombre: l.nombre || 1
    };
    if (l.routine) { ligne.routine = l.routine; }
    if (l.effet) { ligne.effet = l.effet; }
    if (l.horsQuota) { ligne.horsQuota = true; }
    if (l.deTrop) { ligne.deTrop = true; }
    e.journal.push(ligne);
    return ligne;
  }

  /* ------------------------------------------------------------------ */
  /* Routines : le jour                                                  */
  /* ------------------------------------------------------------------ */

  function jourRoutine(e, id) {
    if (!e.jour.routines[id]) {
      e.jour.routines[id] = { etapes: {}, rappels: [], enAttente: 0, bloc: null, tard: false, moities: [null, null], touche: false, galets: 0 };
    }
    return e.jour.routines[id];
  }
  function compteurs(e, id) {
    if (!e.semaine.parRoutine[id]) { e.semaine.parRoutine[id] = { brut: [0, 0], critere: [0, 0], zeros: 0 }; }
    return e.semaine.parRoutine[id];
  }
  function attendueCeJour(e, r, date) {
    date = date || e.horloge.date;
    return r.palier >= 1 && r.palier <= 4 && r.depuis <= date && r.jours.indexOf(jourSemaine(date)) >= 0 && estPresent(e, r.personne, date);
  }
  function unitesParJour(r) {
    if (r.palier === 1) { return r.etapes.length; }
    if (r.palier === 2) { return r.demi ? 2 : 1; }
    return 1;
  }
  function crediterGalets(e, r, n, reussites) {
    var qui = r.personne, c = compteurs(e, r.id), j = jourRoutine(e, r.id);
    e.bourses[qui] += n;
    e.semaine.galets[qui] += n;
    j.galets += n;
    c.brut[0] += reussites;
    if (!estJourDeReprise(e, qui)) { c.critere[0] += reussites; }
  }
  function gesteCommun(e, qui, par) {  /* contrôles communs à tout geste de la journée */
    if (e.comptoir.ferme) { return refus('FERME'); }
    if (e.semaine.close) { return refus('SEMAINE_CLOSE'); }
    if (qui && !estPresent(e, qui)) { return refus('ABSENT', { qui: qui }); }
    if (par && !estPresent(e, par)) { return refus('ABSENT', { qui: par }); }
    return OUI;
  }
  function peutToucherRoutine(e, ev, palierVoulu, demiVoulu) {
    var r = routine(e, ev.routine);
    if (!r) { return refus('INCONNU'); }
    var g = gesteCommun(e, r.personne, ev.par);
    if (!g.ok) { return g; }
    if (ev.par && ev.par !== r.personne) { return refus('PAS_TA_COLONNE'); }
    if (r.palier !== palierVoulu || (palierVoulu === 2 && r.demi !== demiVoulu)) { return refus('MAUVAIS_REGLAGE', { routine: r.id }); }
    if (!attendueCeJour(e, r)) { return refus('PAS_AUJOURDHUI'); }
    return OUI;
  }

  /* ------------------------------------------------------------------ */
  /* Minutes                                                             */
  /* ------------------------------------------------------------------ */

  function budgetMinutes(e, qui, date) {
    var m = membre(e, qui), js = jourSemaine(date);
    if (m.role === 'adulte') {
      var enfantLa = presents(e, date).some(function (id) { return !estAdulte(e, id); });
      return enfantLa ? m.minutes : null;
    }
    return (js >= 6) ? m.minutes * 2 : m.minutes;
  }
  function calculerMinutes(e) {
    var date = e.horloge.date, js = jourSemaine(date);
    e.minutes = {};
    presents(e, date).forEach(function (qui) {
      var alloue = budgetMinutes(e, qui, date);
      if (alloue == null) { return; }
      var debit = Math.min(e.debitsEnAttente[qui] || 0, alloue);
      delete e.debitsEnAttente[qui];
      e.minutes[qui] = {
        alloue: alloue, debit: debit, disponible: alloue - debit,
        report: (js >= 6 && !estAdulte(e, qui)) ? (e.semaine.report[qui] || 0) : 0,
        utilise: 0, depassement: 0, leve: false
      };
    });
  }
  function minutesDuJour(e, qui) {
    var m = e.minutes[qui];
    if (!m) { return null; }
    var r = clone(m);
    r.total = m.disponible + m.report;
    r.reste = Math.max(0, r.total - m.utilise);
    var demain = ajouterJours(e.horloge.date, 1);
    var budgetDemain = estPresent(e, qui, demain) ? budgetMinutes(e, qui, demain) : null;
    r.budgetDemain = budgetDemain;
    r.resteDemain = (budgetDemain == null) ? null : budgetDemain - Math.min(m.leve ? 0 : m.depassement, budgetDemain);
    r.facultatif = e.comptoir.etape >= 3;
    return r;
  }
  function leveePour(e, qui, regle) {
    return e.levees.some(function (l) { return l.date === e.horloge.date && l.regle === regle && l.pour.indexOf(qui) >= 0; });
  }

  /* ------------------------------------------------------------------ */
  /* Ratio, taux, verdicts                                               */
  /* ------------------------------------------------------------------ */

  function niveauRatio(pos, neg) {
    if (neg === 0) { return 'aucune'; }
    var v = pos / neg;
    if (v >= 8) { return 'tenue'; }
    if (v >= 5) { return 'sous'; }
    return 'alerte';
  }
  function ratio(e, qui, bilan) {
    var s = bilan || e.semaine;
    var pos = (s.galets[qui] || 0) + (s.lignesFaites[qui] || 0) + (s.mercisRecus[qui] || 0);
    var neg = (s.rappelsRecus[qui] || 0) + (s.joursDebites[qui] || 0);
    return {
      positives: pos, negatives: neg, valeur: neg === 0 ? null : pos / neg, niveau: niveauRatio(pos, neg),
      detail: { galets: s.galets[qui] || 0, lignes: s.lignesFaites[qui] || 0, mercis: s.mercisRecus[qui] || 0,
        rappels: s.rappelsRecus[qui] || 0, joursDebites: s.joursDebites[qui] || 0 }
    };
  }
  function joursAttendus(e, r, lundi) {     /* jours de la routine où la personne est présente cette semaine */
    var n = 0;
    r.jours.forEach(function (j) { if (estPresent(e, r.personne, ajouterJours(lundi, j - 1))) { n++; } });
    return n;
  }
  function repriseDansLaSemaine(e, r, lundi) {
    return r.jours.some(function (j) { return estJourDeReprise(e, r.personne, ajouterJours(lundi, j - 1)); });
  }
  function tauxRoutine(e, id) {
    var r = routine(e, id), c = e.semaine.parRoutine[id] || { brut: [0, 0], critere: [0, 0], zeros: 0 };
    var brut = c.brut.slice(), crit = c.critere.slice();
    var j = e.jour.routines[id];
    if (r.palier <= 2 && j && j.touche && attendueCeJour(e, r)) {     /* le jour en cours, s'il a été touché */
      var u = unitesParJour(r);
      brut[1] += u;
      if (!estJourDeReprise(e, r.personne)) { crit[1] += u; }
    }
    var parJour = (r.palier <= 2) ? unitesParJour(r) : 1;
    var joursComptables = crit[1] / parJour;
    var declaree = (r.palier >= 3) ? !!c.declare : true;
    var comptee = declaree && crit[1] > 0 && joursComptables >= 0.6 * r.jours.length;
    return {
      routine: id, reussi: crit[0], possible: crit[1], taux: crit[1] > 0 ? crit[0] / crit[1] : null,
      brut: brut, comptee: comptee, declaree: declaree, zeros: c.zeros || 0,
      unite: r.palier === 1 ? 'étapes' : (r.palier === 2 ? (r.demi ? 'moitiés' : 'blocs') : 'jours')
    };
  }
  /* Le verdict d'une routine pour la semaine en cours, sans rien modifier. */
  function verdictPalier(e, id) {
    var r = routine(e, id), t = tauxRoutine(e, id);
    var v = { routine: id, personne: r.personne, reussi: t.reussi, possible: t.possible, taux: t.taux,
      avant: { palier: r.palier, demi: r.demi }, apres: { palier: r.palier, demi: r.demi }, code: 'reste' };
    if (r.palier < 1 || r.palier > 4) { v.code = 'hors'; return v; }
    if (r.depuis > e.semaine.lundi) { v.code = 'pas-commence'; return v; }
    if (!t.declaree) { v.code = 'non-declaree'; return v; }
    if (!t.comptee) { v.code = 'non-comptee'; return v; }
    var semaines = r.semaines + 1, suite = t.taux >= 0.8 ? r.suite + 1 : 0;
    v.semaines = semaines; v.suite = suite;
    if (r.retourRestant > 0) {
      if (t.taux < 0.5) { v.code = (r.retours >= 2) ? 'a-redefinir' : 'retour-relance'; return v; }
      if (r.retourRestant - 1 === 0) {
        v.code = 'remonte';
        v.apres = { palier: r.palier + 1, demi: r.palier + 1 === 2 };
      } else { v.code = 'retour-continue'; }
      return v;
    }
    if (t.taux < 0.5) {
      if (r.palier === 1) { v.code = 'alleger'; return v; }
      if (r.retours >= 2) { v.code = 'a-redefinir'; return v; }
      v.code = 'descend'; v.apres = { palier: r.palier - 1, demi: false };
      return v;
    }
    if (r.demi && suite >= 2) { v.code = 'entier'; v.apres = { palier: 2, demi: false }; return v; }
    if (!r.demi && semaines >= DUREE[r.palier] && suite >= 2) {
      v.code = (r.palier === 4) ? 'acquis' : 'monte';
      v.apres = { palier: r.palier + 1, demi: false };
      return v;
    }
    v.code = 'reste';
    return v;
  }
  function appliquerVerdict(e, v) {
    var r = routine(e, v.routine), date = e.horloge.date;
    var lundiSuivant = prochainLundiDePresence(e, r.personne, date);
    r.historique.push({ lundi: e.semaine.lundi, reussi: v.reussi, possible: v.possible, taux: v.taux, palier: r.palier, demi: r.demi, code: v.code });
    if (v.code === 'hors' || v.code === 'pas-commence' || v.code === 'non-declaree' || v.code === 'non-comptee') { return; }
    r.semaines = v.semaines; r.suite = v.suite;
    function changer(palier, demi, marque) {
      r.palier = palier; r.demi = demi; r.depuis = (palier === 5) ? date : lundiSuivant;
      r.semaines = 0; r.suite = 0;
      var jalon = { palier: palier, demi: demi, le: r.depuis };
      if (marque) { jalon[marque] = true; }
      r.parcours.push(jalon);
    }
    switch (v.code) {
      case 'retour-relance':
        r.retours += 1; r.retourRestant = 2; r.semaines = 0; r.suite = 0;
        break;
      case 'retour-continue':
        r.retourRestant -= 1;
        break;
      case 'remonte':
        r.retourRestant = 0;
        changer(v.apres.palier, v.apres.demi);
        if (r.droit && r.droit.statut === 'suspendu') { r.droit.statut = 'provisoire'; }
        break;
      case 'descend':
        r.retours += 1; r.retourRestant = 2;
        changer(v.apres.palier, false, 'retour');
        if (r.droit && r.droit.statut === 'provisoire') { r.droit.statut = 'suspendu'; }
        break;
      case 'entier':
        changer(2, false);
        break;
      case 'monte':
        changer(v.apres.palier, false);
        break;
      case 'acquis':
        changer(5, false);
        r.acquisLe = date;
        if (r.droit) { r.droit.statut = 'definitif'; }
        r.controles = [
          { le: dimancheDe(semainesDePresenceApres(e, r.personne, date, 5)), resultat: null },
          { le: dimancheDe(semainesDePresenceApres(e, r.personne, date, 9)), resultat: null }];
        break;
      default: break;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Étals                                                               */
  /* ------------------------------------------------------------------ */

  function aUneRoutinePasAPas(e, qui) {
    return e.routines.some(function (r) { return r.personne === qui && r.palier === 1; });
  }
  function petitEtalVisible(e) {
    if (e.comptoir.etape < 2) { return true; }
    return e.routines.some(function (r) { return r.palier === 1; });
  }
  function etalOuvert(e, qui, etal) {
    var js = jourSemaine(e.horloge.date), m = membre(e, qui);
    if (e.comptoir.ferme) { return refus('FERME'); }
    if (etal === 'soir') {
      if (!aUneRoutinePasAPas(e, qui)) { return refus('PETIT_ETAL'); }
      if (js > 5) { return refus('ETAL_SOIR_JOURS'); }
      if (e.jour.echangeSoir[qui]) { return refus('DEJA_SOIR'); }
      return OUI;
    }
    if (etal === 'personnel') {
      if (m.etal === 'ferme') { return refus('ETAL_FERME', { qui: qui }); }
      if (js < 6) { return refus('ETAL_SEMAINE'); }
      return OUI;
    }
    if (etal === 'commun') {
      if (!e.marche) { return refus('AU_MARCHE'); }
      return OUI;
    }
    return refus('INCONNU');
  }
  function toutesAcquises(e, qui) {
    var rs = e.routines.filter(function (r) { return r.personne === qui; });
    return rs.length > 0 && rs.every(function (r) { return r.palier === 5; });
  }
  function fermerEtalsAcquis(e, le) {
    if (e.comptoir.etape < 4) { return; }
    e.membres.forEach(function (m) {
      if (m.etal === 'ouvert' && toutesAcquises(e, m.id)) {
        m.etal = 'ferme'; m.etalFermeLe = le; m.etalMotif = 'acquis';
        var reste = e.bourses[m.id];
        e.bourses[m.id] = 0;
        inscrire(e, { type: 'echange', qui: m.id, valide: 'office',
          detail: 'Étal personnel fermé : toutes les routines sont acquises' + (reste ? ' ; ' + reste + ' galets éteints' : '') + '.' });
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Levées, Miroir                                                      */
  /* ------------------------------------------------------------------ */

  function quotaLevees(e, adulte, date) {
    date = date || e.horloge.date;
    var mois = date.slice(0, 7);
    var faites = e.levees.filter(function (l) { return l.adulte === adulte && l.date.slice(0, 7) === mois; });
    return { faites: faites.length, quota: QUOTA_LEVEES, prochaineHorsQuota: faites.length >= QUOTA_LEVEES,
      horsQuota: faites.filter(function (l) { return l.horsQuota; }).length, mois: nomDuMois(date) };
  }
  function miroir(e) {
    var date = e.horloge.date, debut = ajouterJours(date, -13), res = {};
    adultes(e).forEach(function (a) {
      var donnes = e.cumul.rappels[a] || {}, total = 0;
      Object.keys(donnes).forEach(function (k) { total += donnes[k]; });
      var q = { rappels: 0, resumes: 0, levees: 0, corrections: 0 };
      e.journal.forEach(function (l) {
        if (l.date < debut || l.date > date || l.corrige) { return; }
        if (l.type === 'rappel' && l.par === a) { q.rappels += l.nombre || 1; }
        if (l.type === 'resume' && l.par === a) { q.resumes += l.nombre || 1; }
        if (l.type === 'levee' && l.par === a) { q.levees += 1; }
        if (l.type === 'correction' && l.signatures && l.signatures.indexOf(a) >= 0) { q.corrections += 1; }
      });
      var lv = e.levees.filter(function (l) { return l.adulte === a; });
      res[a] = {
        rappels: { parDestinataire: clone(donnes), total: total, deTrop: e.cumul.deTrop[a] || 0 },
        resumesLus: e.cumul.resumesLus[a] || 0,
        levees: { total: lv.length, horsQuota: lv.filter(function (l) { return l.horsQuota; }).length },
        corrections: e.journal.filter(function (l) { return l.type === 'correction' && l.signatures && l.signatures.indexOf(a) >= 0; }).length,
        quatorzeJours: q
      };
    });
    return { depuis: e.cumul.depuis, adultes: res, resumesDOffice: e.cumul.resumesDOffice };
  }

  /* ------------------------------------------------------------------ */
  /* Lignes                                                              */
  /* ------------------------------------------------------------------ */

  function titulairesDe(e, ligne) { return tableau(e.semaine.titulaires[ligne]); }
  function aLAge(e, qui, ligne) {
    var l = CAT.lignes[ligne], m = membre(e, qui);
    if (m.role === 'adulte') { return true; }
    if (l.adulte) { return false; }
    return m.age >= (l.ageMin || 0);
  }
  function peutFaireLigne(e, ligne, par, relaisPour) {
    var l = CAT.lignes[ligne];
    if (!l || e.bareme.indexOf(ligne) < 0) { return refus('PAS_DE_PRIX'); }
    if (e.comptoir.etape >= 2 && !e.comptoir.ferme) { return refus('PART_AU_MARCHE'); }
    var g = gesteCommun(e, par, null);
    if (!g.ok) { return g; }
    if (!aLAge(e, par, ligne)) { return refus(l.adulte ? 'LIGNE_ADULTE' : 'LIGNE_AGE', { age: l.ageMin }); }
    var tit = titulairesDe(e, ligne);
    if (!relaisPour && tit.length && tit.indexOf(par) < 0) { return refus('LIGNE_TENUE', { titulaire: tit[0], titulaires: tit }); }
    var faitesAuj = tableau(e.jour.lignes[ligne]);
    if (l.chantier) {
      if (faitesAuj.indexOf(relaisPour || par) >= 0) { return refus('DEJA_FAIT'); }
    } else {
      if (faitesAuj.length) { return refus('DEJA_FAIT'); }
      if ((e.semaine.faitesParLigne[ligne] || 0) >= l.max) { return refus('LIGNE_MAX', { max: l.max }); }
    }
    return OUI;
  }
  function rotationRefusee(e, qui, ligne, lundiCible) {
    /* la même ligne aux deux dernières semaines de présence → refus à la troisième */
    var semaines = [], l = ajouterJours(lundiCible, -7), garde = 0;
    while (semaines.length < 2 && l >= e.calendrier.reference && garde < 30) {
      if (membresDeLaSemaine(e, l).indexOf(qui) >= 0) { semaines.push(l); }
      l = ajouterJours(l, -7); garde++;
    }
    if (semaines.length < 2) { return false; }
    return semaines.every(function (lu) {
      var tit = null;
      if (lu === e.semaine.lundi) { tit = e.semaine.titulaires; }
      else { e.bilans.forEach(function (b) { if (b.lundi === lu) { tit = b.titulaires; } }); }
      return !!tit && tableau(tit[ligne]).indexOf(qui) >= 0;
    });
  }

  /* ------------------------------------------------------------------ */
  /* Le Marché                                                           */
  /* ------------------------------------------------------------------ */

  function plafonnerBourses(e) {
    presents(e).forEach(function (qui) {
      var ex = Math.max(0, e.bourses[qui] - PLAFOND_BOURSE);
      if (ex > 0) {
        e.bourses[qui] = PLAFOND_BOURSE;
        inscrire(e, { type: 'echange', qui: qui, valide: 'office', detail: 'Excédent éteint : au-delà de 60 galets, rien ne s\u2019accumule.', montant: -ex, monnaie: 'galet' });
      }
    });
    if (e.marche) { e.marche.plafonne = true; }
  }
  function ecrireBilan(e, avecMarche) {
    var s = e.semaine, b = {
      lundi: s.lundi, config: s.config, caissier: s.caissier, temoin: s.temoin, marche: !!avecMarche, date: e.horloge.date,
      galets: clone(s.galets), depenses: clone(s.depenses), briques: clone(s.briques), comptees: {}, parts: {},
      lignesFaites: clone(s.lignesFaites), mercisRecus: clone(s.mercisRecus), rappelsRecus: clone(s.rappelsRecus),
      joursDebites: clone(s.joursDebites), ratios: {}, routines: {}, titulaires: clone(s.titulaires),
      partsDeclarees: clone(s.partsDeclarees),
      caisse: { reporte: s.soldeReporte, apport: apportSemaine(e), depense: s.depenseCaisse, solde: soldeCaisse(e), objectif: objectif(e),
        achat: e.marche ? e.marche.achat : null }
    };
    membresDeLaSemaine(e, s.lundi).forEach(function (id) {
      b.comptees[id] = briquesComptees(e, id);
      b.parts[id] = part(e, id);
      var r = ratio(e, id);
      b.ratios[id] = { positives: r.positives, negatives: r.negatives, valeur: r.valeur, niveau: r.niveau };
    });
    Object.keys(s.parRoutine).forEach(function (id) { b.routines[id] = clone(s.parRoutine[id]); });
    if (e.marche && e.marche.verdicts) { b.verdicts = clone(e.marche.verdicts); }
    var mouvement = 0;
    Object.keys(s.galets).forEach(function (id) { mouvement += s.galets[id] + s.briques[id]; });
    b.blanche = !avecMarche && mouvement === 0;        /* semaine sans aucun geste : hors moyenne du Rattrapage */
    e.bilans.push(b);
    e.caisses[s.config].solde = b.caisse.solde;
  }
  function maisonTourne(e) {
    /* étape 3 : au moins 80 % des parts des deux dernières semaines de présence dites « tenues » */
    var s = e.semaine, lots = [s.partsDeclarees];
    for (var i = e.bilans.length - 1; i >= 0; i--) {
      if (e.bilans[i].config === s.config && e.bilans[i].lundi < s.lundi) { lots.push(e.bilans[i].partsDeclarees || {}); break; }
    }
    var tenues = 0, total = 0;
    lots.forEach(function (lot) { Object.keys(lot).forEach(function (id) { total++; if (lot[id]) { tenues++; } }); });
    var attendues = membresDeLaSemaine(e, s.lundi).length;
    return { tenues: tenues, total: total, attendues: attendues, taux: total ? tenues / total : 0,
      ok: Object.keys(s.partsDeclarees).length >= attendues && total > 0 && tenues / total >= 0.8 };
  }
  function marcheDeSortie(e) {
    /* un Marché de présence sur deux, par configuration, à commencer par le premier de l'étape 3 */
    if (e.comptoir.etape < 3 || e.comptoir.ferme) { return false; }
    var debut = debutEtape(e, 3), l = debut, n = 0;
    while (l <= e.semaine.lundi) { if (configuration(e, l) === e.semaine.config) { n++; } l = ajouterJours(l, 7); }
    return n >= 1 && (n - 1) % 2 === 0;
  }
  function prochaineSortie(e) {
    var date = e.horloge.date, meilleure = null;
    e.sorties.forEach(function (s) { if (s.date >= date && (!meilleure || s.date < meilleure.date)) { meilleure = s; } });
    return meilleure;
  }
  function droitsPossibles(e, idRoutine) {
    var r = routine(e, idRoutine), m = membre(e, r.personne);
    var pris = e.routines.filter(function (x) { return x.personne === r.personne && x.droit && x.id !== r.id; }).map(function (x) { return x.droit.id; });
    return Object.keys(CAT.droits).filter(function (id) {
      var d = CAT.droits[id];
      if (pris.indexOf(id) >= 0 || d.horsEscalier) { return false; }
      if (m.role === 'adulte') { return !!d.adulte; }
      if (d.adulte) { return false; }
      return d.modeles.indexOf(r.modele) >= 0 && m.age >= d.ageMin && m.age <= d.ageMax;
    });
  }
  function routinesEnCours(e, qui) {
    return e.routines.filter(function (r) { return r.personne === qui && r.palier < 5; });
  }
  function controleDu(e, r) {          /* le contrôle d'un acquis dû au Marché d'aujourd'hui */
    for (var i = 0; i < r.controles.length; i++) {
      if (r.controles[i].le === e.horloge.date && r.controles[i].resultat == null) { return i; }
    }
    return -1;
  }
  function ordreDesReleves(e) {        /* adultes d'abord (le plus âgé d'abord), puis les enfants, le plus jeune d'abord */
    var ids = presents(e);
    var ad = ids.filter(function (id) { return estAdulte(e, id); }).sort(function (a, b) { return membre(e, b).age - membre(e, a).age; });
    var en = ids.filter(function (id) { return !estAdulte(e, id); }).sort(function (a, b) { return membre(e, a).age - membre(e, b).age; });
    return ad.concat(en);
  }
  function nonTenu(e, qui) {           /* « ce que je n'ai pas tenu » : routines et minutes */
    var res = [];
    e.routines.forEach(function (r) {
      if (r.personne !== qui || r.palier > 2) { return; }
      var c = e.semaine.parRoutine[r.id];
      if (!c || c.brut[1] === 0) { return; }
      var manque = c.brut[1] - c.brut[0];
      if (manque <= 0) { return; }
      if (r.palier === 1) {
        res.push({ routine: r.id, texte: r.nom + ' : ' + manque + ' étape' + (manque > 1 ? 's' : '') + ' sur ' + c.brut[1] + ' pas à l\u2019heure' });
      } else if (r.demi) {
        res.push({ routine: r.id, texte: r.nom + ' : ' + manque + ' moitié' + (manque > 1 ? 's' : '') + ' sur ' + c.brut[1] });
      } else if (c.zeros > 0) {
        var avecRappel = manque - c.zeros;
        res.push({ routine: r.id, texte: r.nom + ' : ' + c.zeros + ' jour' + (c.zeros > 1 ? 's' : '') + ' sur ' + c.brut[1] + ' à zéro' +
          (avecRappel > 0 ? ', ' + avecRappel + ' avec rappel' : '') });
      } else {
        res.push({ routine: r.id, texte: r.nom + ' : ' + manque + ' jour' + (manque > 1 ? 's' : '') + ' sur ' + c.brut[1] + ' sans les quatre galets' });
      }
    });
    e.semaine.depassements.forEach(function (d) {
      if (d.qui === qui) { res.push({ minutes: d.minutes, texte: d.minutes + ' minutes de trop, ' + JOURS[jourSemaine(d.date)] }); }
    });
    return res;
  }

  /* ------------------------------------------------------------------ */
  /* peut(etat, evenement)                                               */
  /* ------------------------------------------------------------------ */

  function peut(e, ev) {
    var r, m, g, l, js = jourSemaine(e.horloge.date);
    switch (ev.type) {
      case 'MOMENT':
        return OUI;

      case 'ETAPE_FAITE':
        g = peutToucherRoutine(e, ev, 1, false);
        if (!g.ok) { return g; }
        r = routine(e, ev.routine);
        if (r.etapes.indexOf(ev.etape) < 0) { return refus('INCONNU'); }
        if (e.jour.routines[r.id] && e.jour.routines[r.id].etapes[ev.etape]) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'BLOC_DECLARE':
        g = peutToucherRoutine(e, ev, 2, false);
        if (!g.ok) { return g; }
        if (e.jour.routines[ev.routine] && e.jour.routines[ev.routine].bloc !== null) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'MOITIE_DECLAREE':
        g = peutToucherRoutine(e, ev, 2, true);
        if (!g.ok) { return g; }
        if (ev.moitie !== 1 && ev.moitie !== 2) { return refus('INCONNU'); }
        if (e.jour.routines[ev.routine] && e.jour.routines[ev.routine].moities[ev.moitie - 1] !== null) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'RAPPEL_DONNE':
        r = routine(e, ev.routine);
        if (!r) { return refus('INCONNU'); }
        g = gesteCommun(e, r.personne, ev.par);
        if (!g.ok) { return g; }
        if (!ev.par || ev.par === r.personne) { return refus('RAPPEL_SOI'); }
        if (!estAdulte(e, ev.par) && ev.par !== e.semaine.temoin) { return refus('RAPPEL_QUI'); }
        if (r.palier >= 3) { return refus('PAS_DE_RAPPEL'); }
        if (!attendueCeJour(e, r)) { return refus('PAS_AUJOURDHUI'); }
        var jr = e.jour.routines[r.id];
        if (jr) {
          if (r.palier === 2 && !r.demi && jr.bloc !== null) { return refus('DEJA_DECLARE'); }
          if (r.palier === 2 && r.demi && jr.moities[0] !== null && jr.moities[1] !== null) { return refus('DEJA_DECLARE'); }
          if (r.palier === 1 && Object.keys(jr.etapes).length >= r.etapes.length) { return refus('DEJA_DECLARE'); }
        }
        return OUI;

      case 'JOURS_DECLARES':
        r = routine(e, ev.routine);
        if (!r) { return refus('INCONNU'); }
        if (!e.marche) { return refus('HORS_MARCHE'); }
        if (ev.par && ev.par !== r.personne) { return refus('PAS_TA_COLONNE'); }
        if (membresDeLaSemaine(e, e.semaine.lundi).indexOf(r.personne) < 0) { return refus('ABSENT', { qui: r.personne }); }
        var estControle = r.palier === 5;
        if (estControle) {
          if (controleDu(e, r) < 0) { return refus('MAUVAIS_REGLAGE', { routine: r.id }); }
        } else if (r.palier !== 3 && r.palier !== 4) {
          return refus('MAUVAIS_REGLAGE', { routine: r.id });
        } else if (r.depuis > e.semaine.lundi) {
          return refus('PAS_AUJOURDHUI');
        }
        if ((e.semaine.parRoutine[r.id] || {}).declare) { return refus('DEJA_FAIT'); }
        if (!ev.cosignePar || ev.cosignePar === r.personne) { return refus('COSIGNATURE'); }
        if (!estPresent(e, ev.cosignePar)) { return refus('ABSENT', { qui: ev.cosignePar }); }
        if (estControle || ev.controle) {
          if (!estAdulte(e, ev.cosignePar)) { return refus('COSIGNATURE_ADULTE'); }
        } else if (estAdulte(e, r.personne)) {
          if (ev.cosignePar !== e.semaine.temoin) { return refus('COSIGNATURE_TEMOIN', { temoin: e.semaine.temoin }); }
        } else if (!estAdulte(e, ev.cosignePar)) {
          return refus('COSIGNATURE_ADULTE');
        }
        var att = estControle ? r.jours.filter(function (j) { return estPresent(e, r.personne, ajouterJours(e.semaine.lundi, j - 1)); }).length
          : joursAttendus(e, r, e.semaine.lundi);
        if (!(ev.jours >= 0 && ev.jours <= att) || ev.jours % 1 !== 0) { return refus('JOURS_BORNES', { max: att }); }
        return OUI;

      case 'LIGNE_FAITE':
        g = peutFaireLigne(e, ev.ligne, ev.par, null);
        if (!g.ok) { return g; }
        if (CAT.lignes[ev.ligne].chantier) {
          var t = ev.tranches || 0;
          if (!(t >= 1)) { return refus('INCONNU'); }
          if ((e.semaine.faitesParLigne[ev.ligne] || 0) + t > CHANTIER_MAX) { return refus('CHANTIER_MAX', { reste: CHANTIER_MAX - (e.semaine.faitesParLigne[ev.ligne] || 0) }); }
        }
        return OUI;

      case 'RELAIS_DE_LIGNE':
        if (!ev.pour || ev.par === ev.pour) { return refus('RELAIS_TITULAIRE'); }
        if (titulairesDe(e, ev.ligne).indexOf(ev.pour) < 0) { return refus('RELAIS_TITULAIRE'); }
        if (!estPresent(e, ev.pour)) { return refus('ABSENT', { qui: ev.pour }); }
        g = peutFaireLigne(e, ev.ligne, ev.par, ev.pour);
        if (!g.ok) { return g; }
        if ((e.semaine.relaisRecus[ev.pour] || 0) >= 2) { return refus('RELAIS_MAX'); }
        return OUI;

      case 'LIGNE_DECALEE':
        g = gesteCommun(e, ev.par, null);
        if (!g.ok) { return g; }
        if (titulairesDe(e, ev.ligne).indexOf(ev.par) < 0) { return refus('LIGNE_TENUE', { titulaire: titulairesDe(e, ev.ligne)[0] }); }
        return OUI;

      case 'PART_DECLAREE':
        if (e.comptoir.etape < 2) { return refus('PAS_ENCORE_PART'); }
        if (!e.marche) { return refus('HORS_MARCHE'); }
        if (ev.par && ev.par !== ev.qui) { return refus('PAS_TA_COLONNE'); }
        if (membresDeLaSemaine(e, e.semaine.lundi).indexOf(ev.qui) < 0) { return refus('ABSENT', { qui: ev.qui }); }
        if (e.semaine.partsDeclarees[ev.qui] != null) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'ECHANGE':
        l = CAT.etals[ev.ligne];
        if (!l) { return refus('PAS_DE_PRIX'); }
        if (ev.par && ev.par !== ev.qui) { return refus('PAS_TA_COLONNE'); }
        if (!estPresent(e, ev.qui)) { return refus('ABSENT', { qui: ev.qui }); }
        if (ev.etal === 'soir' && e.etals.soir.indexOf(ev.ligne) < 0) { return refus('PAS_DE_PRIX'); }
        if (ev.etal === 'personnel' && (e.etals.personnel[ev.qui] || []).indexOf(ev.ligne) < 0) { return refus('PAS_DE_PRIX'); }
        if (ev.etal !== 'soir' && ev.etal !== 'personnel') { return refus('AU_MARCHE'); }
        g = etalOuvert(e, ev.qui, ev.etal);
        if (!g.ok) { return g; }
        if (e.bourses[ev.qui] < l.prix) { return refus('BOURSE', { manque: l.prix - e.bourses[ev.qui] }); }
        return OUI;

      case 'BON_REMIS':
        var bon = null;
        e.bons.forEach(function (b) { if (b.id === ev.bon) { bon = b; } });
        if (!bon) { return refus('INCONNU'); }
        if (bon.remisLe) { return refus('DEJA_FAIT'); }
        if (!ev.par || (!estAdulte(e, ev.par) && ev.par !== e.semaine.caissier)) { return refus('BON_QUI'); }
        return OUI;

      case 'ECRAN_UTILISE':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!estPresent(e, ev.qui)) { return refus('ABSENT', { qui: ev.qui }); }
        if (!e.minutes[ev.qui]) { return refus('PAS_DE_BUDGET'); }
        if (!(ev.minutes > 0)) { return refus('INCONNU'); }
        var lp = ev.lancePar || ev.qui;
        if (lp !== ev.qui) {
          if (estAdulte(e, ev.qui)) { if (lp !== e.semaine.temoin && !estAdulte(e, lp)) { return refus('SABLIER_QUI'); } }
          else if (!estAdulte(e, lp)) { return refus('PAS_TA_COLONNE'); }
        }
        return OUI;

      case 'MERCI_ECRIT':
        if (e.comptoir.ferme) { return refus('CARNET_PAPIER'); }
        if (ev.par && ev.par !== ev.de) { return refus('MERCI_AUTEUR'); }
        if (!ev.a || ev.a === ev.de || !membre(e, ev.a) || !membre(e, ev.de)) { return refus('MERCI_SOI'); }
        if (!ev.texte || !ev.texte.trim()) { return refus('MERCI_VIDE'); }
        if (ev.texte.length > 140) { return refus('MERCI_LONG'); }
        return OUI;

      case 'TREVE_DITE':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!ev.par || !estPresent(e, ev.par)) { return refus('ABSENT', { qui: ev.par }); }
        if (!ev.entre || ev.entre.length !== 2 || ev.entre[0] === ev.entre[1]) { return refus('TREVE_DEUX'); }
        if (e.treves.some(function (t) { return !t.reparation; })) { return refus('TREVE_EN_COURS'); }
        return OUI;

      case 'TREVE_CLOSE':
        var ouverte = null;
        e.treves.forEach(function (t) { if (!t.reparation) { ouverte = t; } });
        if (!ouverte) { return refus('INCONNU'); }
        if (!CAT.reparations[ev.reparation]) { return refus('INCONNU'); }
        if (ouverte.entre.indexOf(ev.reparationPar) < 0) { return refus('TREVE_DEUX'); }
        if (ev.reparation === 'RP10' && !estAdulte(e, ev.reparationPar)) { return refus('REPARATION_ADULTE'); }
        return OUI;

      case 'LEVEE_DECLAREE':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!estAdulte(e, ev.adulte)) { return refus('LEVEE_ADULTE'); }
        if (ev.par && ev.par !== ev.adulte) { return refus('PAS_TA_COLONNE'); }
        if (!e.reglesMaison.some(function (x) { return x.id === ev.regle; })) { return refus('INCONNU'); }
        return OUI;

      case 'A_VOIR_DIMANCHE':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!ev.sujet || !ev.sujet.trim()) { return refus('MERCI_VIDE'); }
        return OUI;

      case 'RESUME_LU':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!estAdulte(e, ev.par)) { return refus('RESUME_ADULTE'); }
        if (!estPresent(e, ev.par)) { return refus('ABSENT', { qui: ev.par }); }
        if (e.jour.resumeLuPar) { return refus('DEJA_LU', { par: e.jour.resumeLuPar }); }
        return OUI;

      case 'CORRECTION':
        l = null;
        e.journal.forEach(function (x) { if (x.n === ev.inscription) { l = x; } });
        if (!l || !l.effet) { return refus('CORRECTION_IMPOSSIBLE'); }
        if (l.corrige) { return refus('DEJA_FAIT'); }
        if (l.date < e.semaine.lundi) { return refus('CORRECTION_CLOSE'); }
        var sig = ev.signatures || [];
        if (sig.length !== 2 || sig[0] === sig[1]) { return refus('COSIGNATURE'); }
        if (sig.indexOf(l.qui) < 0) { return refus('CORRECTION_INTERESSE', { qui: l.qui }); }
        return OUI;

      case 'SOMMEIL':
        if (!(ev.du && ev.au && ev.du <= ev.au)) { return refus('INCONNU'); }
        if (ev.qui !== 'tous' && !membre(e, ev.qui)) { return refus('INCONNU'); }
        return OUI;

      case 'JOUR_SUIVANT':
        if (e.marche) { return refus('MARCHE_EN_COURS'); }
        return OUI;

      case 'SEMAINE_RESUMEE':
        if (e.marche) { return refus('MARCHE_EN_COURS'); }
        if (e.comptoir.ferme) { return refus('FERME'); }
        return OUI;

      case 'MARCHE_OUVERT':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (e.marche) { return refus('DEJA_FAIT'); }
        if (js !== 7) { return refus('PAS_DIMANCHE'); }
        if (e.semaine.marcheTenu) { return refus('MARCHE_TENU'); }
        return OUI;

      case 'MARCHE_ETAPE':
        if (!e.marche) { return refus('HORS_MARCHE'); }
        if (!(ev.etape >= 2 && ev.etape <= 7) || ev.etape < e.marche.etape) { return refus('INCONNU'); }
        return OUI;

      case 'RELEVE_CONTRESIGNE':
        if (!e.marche) { return refus('HORS_MARCHE'); }
        if (!estAdulte(e, ev.adulte)) { return refus('INCONNU'); }
        if (ev.par !== e.semaine.temoin) { return refus('COSIGNATURE_TEMOIN', { temoin: e.semaine.temoin }); }
        if (e.marche.contresignes[ev.adulte]) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'VOTE_CAISSE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        l = CAT.etals[ev.ligne];
        if (!l || e.etals.commun.indexOf(ev.ligne) < 0) { return refus('PAS_DE_PRIX'); }
        if (e.marche.achat) { return refus('UN_ACHAT'); }
        if (soldeCaisse(e) < l.prix) { return refus('CAISSE', { manque: l.prix - soldeCaisse(e) }); }
        var votants = (ev.pour || []).concat(ev.contre || []);
        var mem = membresDeLaSemaine(e, e.semaine.lundi);
        var uniques = votants.filter(function (v, i) { return votants.indexOf(v) === i; });
        if (uniques.length !== votants.length || votants.some(function (v) { return mem.indexOf(v) < 0; })) { return refus('VOTE_VOIX'); }
        if (!votants.length) { return refus('VOTE_VOIX'); }
        return OUI;

      case 'VISEE_CHOISIE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (ev.ligne !== null && e.etals.commun.indexOf(ev.ligne) < 0) { return refus('PAS_DE_PRIX'); }
        return OUI;

      case 'SORTIE_QUINZAINE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (e.comptoir.etape < 3) { return refus('PAS_ENCORE_SORTIE'); }
        l = CAT.etals[ev.ligne];
        if (!l || e.etals.commun.indexOf(ev.ligne) < 0) { return refus('PAS_DE_PRIX'); }
        if (!marcheDeSortie(e)) { return refus('SORTIE_UN_SUR_DEUX'); }
        if (e.marche.sortie) { return refus('DEJA_FAIT'); }
        if (l.prix > PRIX_SORTIE_MAX) { return refus('SORTIE_PRIX'); }
        if (!maisonTourne(e).ok) { return refus('MAISON_NE_TOURNE_PAS'); }
        return OUI;

      case 'PALIERS_APPLIQUES':
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (e.marche.verdicts) { return refus('DEJA_FAIT'); }
        return OUI;

      case 'DROIT_CHOISI':
        r = routine(e, ev.routine);
        if (!r) { return refus('INCONNU'); }
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (ev.par && ev.par !== r.personne) { return refus('PAS_TA_COLONNE'); }
        if (r.palier !== 4 || r.droit) { return refus('MAUVAIS_REGLAGE', { routine: r.id }); }
        if (droitsPossibles(e, r.id).indexOf(ev.droit) < 0) { return refus('DROIT_PRIS'); }
        return OUI;

      case 'PROPOSITION_TRANCHEE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        var point = null;
        e.aVoirDimanche.forEach(function (p) { if (p.id === ev.id) { point = p; } });
        if (!point || point.tranche) { return refus('INCONNU'); }
        if (['acceptee', 'refusee', 'reportee'].indexOf(ev.decision) < 0) { return refus('INCONNU'); }
        if (ev.decision === 'acceptee' && ev.ajoute) {
          var s2 = ev.signatures || [];
          if (s2.length < 2 || s2[0] === s2[1] || !s2.every(function (x) { return estAdulte(e, x); })) { return refus('COSIGNATURE'); }
          if (!CAT.lignes[ev.ajoute.ligne]) { return refus('PAS_DE_PRIX'); }
        }
        return OUI;

      case 'ROUTINE_AJOUTEE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (e.comptoir.etape >= 4) { return refus('PLUS_DE_ROUTINE'); }
        m = membre(e, ev.qui);
        if (!m || !CAT.modeles[ev.modele]) { return refus('INCONNU'); }
        if (routinesEnCours(e, ev.qui).length >= 3) { return refus('ROUTINES_MAX'); }
        if (e.routines.filter(function (x) { return x.personne === ev.qui; }).length >= 6) { return refus('ROUTINES_SIX'); }
        if (routine(e, ev.qui + '-' + CAT.modeles[ev.modele].court)) { return refus('DEJA_FAIT'); }
        if ([1, 2, 3].indexOf(ev.palier) < 0) { return refus('INCONNU'); }
        return OUI;

      case 'ROUTINE_ALLEGEE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        r = routine(e, ev.routine);
        if (!r || r.palier > 2) { return refus('MAUVAIS_REGLAGE', { routine: ev.routine }); }
        var s3 = ev.signatures || [];
        if (s3.length < 2 || s3[0] === s3[1] || !s3.every(function (x) { return estAdulte(e, x); })) { return refus('COSIGNATURE'); }
        if (ev.mode === 'etape' && r.etapes.length <= 3) { return refus('DEJA_ALLEGEE'); }
        if (ev.mode !== 'etape' && ev.mode !== 'heure') { return refus('INCONNU'); }
        return OUI;

      case 'SORTIE_ANTICIPEE':
        if (!e.marche) { return refus('AU_MARCHE'); }
        m = membre(e, ev.qui);
        if (!m) { return refus('INCONNU'); }
        if (ev.par && ev.par !== ev.qui) { return refus('PAS_TA_COLONNE'); }
        if (m.etal === 'ferme' || m.sortieDemandee) { return refus('ETAL_FERME', { qui: ev.qui }); }
        return OUI;

      case 'LIGNES_CHOISIES':
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (!ev.semaine || jourSemaine(ev.semaine) !== 1 || ev.semaine <= e.semaine.lundi) { return refus('INCONNU'); }
        var mems = membresDeLaSemaine(e, ev.semaine), probleme = null;
        var deja = (e.semaine.choixAnticipes[ev.semaine] || {});
        Object.keys(ev.titulaires || {}).forEach(function (li) {
          if (probleme) { return; }
          var lc = CAT.lignes[li], ids = tableau(ev.titulaires[li]);
          if (!lc || e.bareme.indexOf(li) < 0) { probleme = refus('PAS_DE_PRIX'); return; }
          if (!lc.chantier && (ids.length > 1 || (deja[li] && tableau(deja[li]).length && tableau(deja[li])[0] !== ids[0]))) { probleme = refus('LIGNE_PRISE', { ligne: li }); return; }
          ids.forEach(function (id) {
            if (probleme) { return; }
            if (mems.indexOf(id) < 0) { probleme = refus('ABSENT_SEMAINE', { qui: id }); return; }
            if (!aLAge(e, id, li)) { probleme = refus(lc.adulte ? 'LIGNE_ADULTE' : 'LIGNE_AGE', { age: lc.ageMin, ligne: li }); return; }
            if (!lc.chantier && rotationRefusee(e, id, li, ev.semaine)) { probleme = refus('ROTATION', { qui: id, ligne: li }); }
          });
        });
        return probleme || OUI;

      case 'MARCHE_CLOS':
        if (!e.marche) { return refus('HORS_MARCHE'); }
        if (!e.marche.verdicts) { return refus('PALIERS_A_LIRE'); }
        var sansDroit = null;
        e.routines.forEach(function (x) { if (x.palier === 4 && !x.droit && !sansDroit) { sansDroit = x; } });
        if (sansDroit) { return refus('DROIT_A_CHOISIR', { routine: sansDroit.id }); }
        return OUI;

      case 'PROLONGATION':
        if (!e.marche) { return refus('AU_MARCHE'); }
        r = routine(e, ev.routine);
        if (!r || r.palier === 5) { return refus('MAUVAIS_REGLAGE', { routine: ev.routine }); }
        if (e.horloge.date < e.comptoir.fermeture) { return refus('PAS_ENCORE_FERMETURE'); }
        if (ev.mode !== 'trois-mois' && ev.mode !== 'aide-papier') { return refus('INCONNU'); }
        return OUI;

      case 'FERMETURE':
        if (e.comptoir.ferme) { return refus('FERME'); }
        if (!e.marche) { return refus('AU_MARCHE'); }
        if (e.horloge.date < e.comptoir.fermeture) { return refus('PAS_ENCORE_FERMETURE'); }
        var sansSuite = null;
        e.routines.forEach(function (x) { if (x.palier < 5 && !x.prolongation && !sansSuite) { sansSuite = x; } });
        if (sansSuite) { return refus('PROLONGATION_REQUISE', { routine: sansSuite.id }); }
        return OUI;

      default:
        return refus('INCONNU');
    }
  }

  /* ------------------------------------------------------------------ */
  /* Clôture d'un jour, ouverture d'une semaine                          */
  /* ------------------------------------------------------------------ */

  function cloreLeJour(e, seulementTouchees) {
    var date = e.horloge.date, js = jourSemaine(date);
    var blanc = !e.jour.geste;
    /* validation d'office */
    var declares = 0;
    e.journal.forEach(function (l) { if (l.valide === 'declare') { l.valide = 'office'; declares++; } });
    if (declares > 0 && !e.jour.resumeLuPar) { e.cumul.resumesDOffice++; }
    /* les possibles du jour */
    e.routines.forEach(function (r) {
      if (r.palier > 2 || !attendueCeJour(e, r, date)) { return; }
      var j = e.jour.routines[r.id], touche = !!(j && j.touche);
      if (seulementTouchees ? !touche : blanc) { return; }
      var c = compteurs(e, r.id), u = unitesParJour(r);
      c.brut[1] += u;
      if (!estJourDeReprise(e, r.personne, date)) { c.critere[1] += u; }
      if (!j || j.galets === 0) { c.zeros = (c.zeros || 0) + 1; }
    });
    /* les Minutes */
    Object.keys(e.minutes).forEach(function (qui) {
      var m = e.minutes[qui];
      if (!estAdulte(e, qui)) {
        if (js <= 5) {
          e.semaine.report[qui] = Math.min(REPORT_MAX, (e.semaine.report[qui] || 0) + Math.max(0, m.disponible - m.utilise));
        } else {
          e.semaine.report[qui] = Math.max(0, (e.semaine.report[qui] || 0) - Math.max(0, m.utilise - m.disponible));
        }
      }
      if (m.depassement > 0 && !m.leve) { e.debitsEnAttente[qui] = m.depassement; }
    });
    if (!seulementTouchees) {
      /* Un jour blanc suppose qu'il y avait quelque chose à toucher : une ligne à valider (étape 1 du calendrier)
         ou une routine pas à pas ou par bloc attendue ce jour-là. Quand tout se déclare le dimanche, un jour
         sans geste est un jour ordinaire. */
      var aToucher = e.comptoir.etape < 2 || e.routines.some(function (r) { return r.palier <= 2 && attendueCeJour(e, r, date); });
      if (blanc && presents(e, date).length && !e.comptoir.ferme) { if (aToucher) { e.joursBlancs++; } } else { e.joursBlancs = 0; }
    }
  }
  function ouvrirSemaine(e, lundi) {
    var anticipes = e.semaine.choixAnticipes || {};
    var s = semaineVide(e, lundi);
    s.titulaires = clone(anticipes[lundi] || {});
    Object.keys(anticipes).forEach(function (l) { if (l > lundi) { s.choixAnticipes[l] = anticipes[l]; } });
    e.semaine = s;
  }
  function passerAuJourSuivant(e) {
    var date = e.horloge.date, js = jourSemaine(date);
    var avantOuverture = date < e.semaine.lundi;      /* le soir de l'installation : la semaine n'a pas commencé */
    if (!avantOuverture) { cloreLeJour(e, false); }
    if (js === 7 && !avantOuverture && !e.semaine.marcheTenu && !e.comptoir.ferme) {
      e.marchesManques++;
      plafonnerBourses(e);
      ecrireBilan(e, false);
    }
    var demain = ajouterJours(date, 1);
    e.horloge.date = demain; e.horloge.moment = 'matin';
    var avant = e.comptoir.etape;
    e.comptoir.etape = etapeCalendrier(e, demain);
    if (js === 7 && !avantOuverture) { ouvrirSemaine(e, demain); }
    e.jour = jourVide();
    if (e.comptoir.etape !== avant && !e.comptoir.ferme) {
      inscrire(e, { type: 'marche', valide: 'office', detail: 'Calendrier de fermeture : étape ' + e.comptoir.etape + ' — ' + CAT.calendrierFermeture[e.comptoir.etape - 1].change + '.' });
      fermerEtalsAcquis(e, demain);
    }
    calculerMinutes(e);
  }

  /* ------------------------------------------------------------------ */
  /* appliquer(etat, evenement)                                          */
  /* ------------------------------------------------------------------ */

  function appliquer(etat, ev) {
    var p = peut(etat, ev);
    if (!p.ok) {
      var err = new Error('Événement refusé (' + ev.type + ') : ' + p.raison + ' — ' + texteRefus(etat, p));
      err.refus = p;
      throw err;
    }
    var e = clone(etat);
    var r, j, n, m, l, c, qui, prix, bon;
    var gestes = { ETAPE_FAITE: 1, BLOC_DECLARE: 1, MOITIE_DECLAREE: 1, RAPPEL_DONNE: 1, LIGNE_FAITE: 1, RELAIS_DE_LIGNE: 1, LIGNE_DECALEE: 1,
      ECHANGE: 1, ECRAN_UTILISE: 1, MERCI_ECRIT: 1, TREVE_DITE: 1, TREVE_CLOSE: 1, LEVEE_DECLAREE: 1, A_VOIR_DIMANCHE: 1, RESUME_LU: 1,
      BON_REMIS: 1, MARCHE_OUVERT: 1, CORRECTION: 1 };
    if (gestes[ev.type]) { e.jour.geste = true; }

    switch (ev.type) {
      case 'MOMENT':
        e.horloge.moment = ev.moment;
        break;

      case 'ETAPE_FAITE':
        r = routine(e, ev.routine); j = jourRoutine(e, r.id); j.touche = true;
        var aLHeure = ev.aLHeure !== false, et = etapeDuModele(r, ev.etape);
        j.etapes[ev.etape] = aLHeure ? 'heure' : 'tard';
        if (aLHeure) {
          var repriseE = estJourDeReprise(e, r.personne);
          crediterGalets(e, r, 1, 1);
          inscrire(e, { type: 'galets', qui: r.personne, routine: r.id, detail: r.nom + ' — ' + et.libelle, montant: 1, monnaie: 'galet', signe: '+',
            effet: { genre: 'galets', qui: r.personne, routine: r.id, n: 1, reussites: 1, critere: repriseE ? 0 : 1 } });
        } else {
          inscrire(e, { type: 'galets', qui: r.personne, routine: r.id, detail: r.nom + ' — ' + et.libelle + ' : après l\u2019heure', montant: 0, monnaie: 'galet' });
        }
        break;

      case 'RAPPEL_DONNE':
        r = routine(e, ev.routine); j = jourRoutine(e, r.id); j.touche = true;
        j.rappels.push(ev.par); j.enAttente += 1;
        var deTrop = j.rappels.length > 1;
        e.semaine.rappelsRecus[r.personne] += 1;
        if (!e.cumul.rappels[ev.par]) { e.cumul.rappels[ev.par] = {}; }
        e.cumul.rappels[ev.par][r.personne] = (e.cumul.rappels[ev.par][r.personne] || 0) + 1;
        if (deTrop) { e.cumul.deTrop[ev.par] = (e.cumul.deTrop[ev.par] || 0) + 1; }
        inscrire(e, { type: 'rappel', qui: r.personne, par: ev.par, routine: r.id, signe: '−', deTrop: deTrop,
          detail: nomRoutine(e, r) + (deTrop ? ' — rappel de trop' : ''),
          effet: { genre: 'rappel', qui: r.personne, par: ev.par, routine: r.id, deTrop: deTrop } });
        break;

      case 'BLOC_DECLARE':
        r = routine(e, ev.routine); j = jourRoutine(e, r.id); j.touche = true;
        var tardB = ev.aLHeure === false;
        n = tardB ? 0 : (j.rappels.length === 0 ? 4 : (j.rappels.length === 1 ? 2 : 0));
        j.bloc = n; j.tard = tardB;
        var repriseB = estJourDeReprise(e, r.personne);
        crediterGalets(e, r, n, n === 4 ? 1 : 0);
        inscrire(e, { type: 'galets', qui: r.personne, routine: r.id, montant: n, monnaie: 'galet', signe: n > 0 ? '+' : '',
          detail: r.nom + ' — bloc ' + (tardB ? 'après l\u2019heure' : (j.rappels.length === 0 ? 'fait à l\u2019heure, sans rappel' : (j.rappels.length === 1 ? 'fait avec un rappel' : 'fait avec deux rappels'))),
          effet: n > 0 ? { genre: 'galets', qui: r.personne, routine: r.id, n: n, reussites: n === 4 ? 1 : 0, critere: (n === 4 && !repriseB) ? 1 : 0 } : null });
        break;

      case 'MOITIE_DECLAREE':
        r = routine(e, ev.routine); j = jourRoutine(e, r.id); j.touche = true;
        var tardM = ev.aLHeure === false;
        n = tardM ? 0 : (j.enAttente === 0 ? 2 : (j.enAttente === 1 ? 1 : 0));
        j.enAttente = 0;
        j.moities[ev.moitie - 1] = n;
        var repriseM = estJourDeReprise(e, r.personne);
        crediterGalets(e, r, n, n === 2 ? 1 : 0);
        var heureM = ev.moitie === 1 ? ajouterMinutes(r.heureFin, -20) : r.heureFin;
        inscrire(e, { type: 'galets', qui: r.personne, routine: r.id, montant: n, monnaie: 'galet', signe: n > 0 ? '+' : '',
          detail: r.nom + ' — moitié avant ' + heureFr(heureM) + (tardM ? ' : après l\u2019heure' : (n === 1 ? ' : avec le rappel' : '')),
          effet: n > 0 ? { genre: 'galets', qui: r.personne, routine: r.id, n: n, reussites: n === 2 ? 1 : 0, critere: (n === 2 && !repriseM) ? 1 : 0 } : null });
        break;

      case 'JOURS_DECLARES':
        r = routine(e, ev.routine);
        if (r.palier === 5) {
          var ic = controleDu(e, r);
          var attC = r.jours.filter(function (x) { return estPresent(e, r.personne, ajouterJours(e.semaine.lundi, x - 1)); }).length;
          var tenu = attC > 0 && ev.jours / attC >= 0.8;
          r.controles[ic].resultat = tenu ? 'tenu' : 'a-voir';
          compteurs(e, r.id).declare = true;
          inscrire(e, { type: 'palier', qui: r.personne, par: ev.cosignePar, routine: r.id,
            detail: 'Contrôle d\u2019un acquis — ' + nomRoutine(e, r) + ' : ' + ev.jours + ' jours sur ' + attC + ', compté par ' + membre(e, ev.cosignePar).prenom + (tenu ? '. Tenu.' : '. À voir dimanche.') });
          if (!tenu) {
            e.compteurs.points++;
            e.aVoirDimanche.push({ id: 'AV' + e.compteurs.points, date: e.horloge.date, sujet: 'Contrôle : ' + nomRoutine(e, r) + ' à revoir', par: ev.cosignePar, tranche: null });
          }
          break;
        }
        var attendus = joursAttendus(e, r, e.semaine.lundi);
        var b = repriseDansLaSemaine(e, r, e.semaine.lundi) ? 1 : 0;
        var a = (b && (ev.repriseTenue || ev.jours === attendus)) ? 1 : 0;
        c = compteurs(e, r.id);
        c.brut = [ev.jours, attendus];
        c.critere = [Math.min(ev.jours - a, attendus - b), attendus - b];
        c.declare = true; c.cosignePar = ev.cosignePar; c.controle = !!ev.controle;
        n = (r.palier === 3) ? 4 * ev.jours : 0;
        e.bourses[r.personne] += n;
        e.semaine.galets[r.personne] += n;
        inscrire(e, { type: 'galets', qui: r.personne, par: r.personne, routine: r.id, valide: ev.cosignePar, montant: n, monnaie: 'galet', signe: n > 0 ? '+' : '',
          detail: nomRoutine(e, r) + ' : ' + ev.jours + ' jour' + (ev.jours > 1 ? 's' : '') + ' sur ' + attendus + ' déclaré' + (ev.jours > 1 ? 's' : '') +
            (r.palier === 4 ? ' (palier Relais, sans galets)' : '') +
            (ev.controle ? ' — semaine de contrôle, comptée par ' : ' — cosigné par ') + membre(e, ev.cosignePar).prenom });
        break;

      case 'LIGNE_FAITE':
        l = CAT.lignes[ev.ligne];
        n = l.chantier ? ev.tranches : l.valeur;
        var plafondL = plafondBriques(part(e, ev.par)), avantL = e.semaine.briques[ev.par];
        e.semaine.briques[ev.par] += n;
        e.semaine.lignesFaites[ev.par] += 1;
        e.semaine.faitesParLigne[ev.ligne] = (e.semaine.faitesParLigne[ev.ligne] || 0) + (l.chantier ? n : 1);
        if (l.chantier) { e.jour.lignes[ev.ligne] = tableau(e.jour.lignes[ev.ligne]).concat([ev.par]); } else { e.jour.lignes[ev.ligne] = ev.par; }
        inscrire(e, { type: 'briques', qui: ev.par, montant: n, monnaie: 'brique', signe: '+',
          detail: l.nom + (avantL + n > plafondL ? ' — au-delà de ' + plafondL + ' briques, rien ne s\u2019ajoute à la Caisse' : ''),
          effet: { genre: 'briques', qui: ev.par, ligne: ev.ligne, n: n, lignes: 1, parLigne: l.chantier ? n : 1 } });
        break;

      case 'RELAIS_DE_LIGNE':
        l = CAT.lignes[ev.ligne];
        n = l.chantier ? (ev.tranches || 1) : l.valeur;
        e.semaine.briques[ev.pour] += n;
        e.semaine.relaisRecus[ev.pour] += 1;
        e.semaine.faitesParLigne[ev.ligne] = (e.semaine.faitesParLigne[ev.ligne] || 0) + (l.chantier ? n : 1);
        if (l.chantier) { e.jour.lignes[ev.ligne] = tableau(e.jour.lignes[ev.ligne]).concat([ev.pour]); } else { e.jour.lignes[ev.ligne] = ev.pour; }
        inscrire(e, { type: 'briques', qui: ev.pour, par: ev.par, montant: n, monnaie: 'brique',
          detail: 'Relais de ligne — ' + l.nom + ', faite par ' + membre(e, ev.par).prenom + ' à la demande ' + membre(e, ev.pour).de + ' : les briques vont à sa part',
          effet: { genre: 'briques', qui: ev.pour, ligne: ev.ligne, n: n, lignes: 0, parLigne: l.chantier ? n : 1, relais: true } });
        break;

      case 'LIGNE_DECALEE':
        inscrire(e, { type: 'briques', qui: ev.par, detail: CAT.lignes[ev.ligne].nom + ' — décalée à demain', montant: 0, monnaie: 'brique' });
        break;

      case 'PART_DECLAREE':
        e.semaine.partsDeclarees[ev.qui] = !!ev.tenue;
        if (e.comptoir.etape === 2) { e.semaine.briques[ev.qui] = ev.tenue ? part(e, ev.qui) : 0; }
        inscrire(e, { type: 'briques', qui: ev.qui, montant: (e.comptoir.etape === 2 && ev.tenue) ? part(e, ev.qui) : null, monnaie: 'brique',
          detail: ev.tenue ? 'Part tenue' : 'Part pas tenue' });
        break;

      case 'ECHANGE':
        l = CAT.etals[ev.ligne]; prix = l.prix;
        e.bourses[ev.qui] -= prix;
        e.semaine.depenses[ev.qui] += prix;
        if (ev.etal === 'soir') { e.jour.echangeSoir[ev.qui] = true; }
        e.compteurs.bons++;
        bon = { id: 'B' + e.compteurs.bons, qui: ev.qui, ligne: ev.ligne, etal: ev.etal, date: e.horloge.date, remisLe: null, remisPar: null };
        e.bons.push(bon);
        inscrire(e, { type: 'echange', qui: ev.qui, montant: -prix, monnaie: 'galet',
          detail: (ev.etal === 'soir' ? 'Petit étal du soir — ' : 'Étal personnel — ') + l.nom });
        break;

      case 'BON_REMIS':
        e.bons.forEach(function (x) { if (x.id === ev.bon) { x.remisLe = e.horloge.date; x.remisPar = ev.par; bon = x; } });
        inscrire(e, { type: 'echange', qui: bon.qui === 'tous' ? null : bon.qui, par: ev.par, detail: 'Remis — ' + CAT.etals[bon.ligne].nom });
        break;

      case 'ECRAN_UTILISE':
        m = e.minutes[ev.qui];
        var avantDep = m.depassement;
        m.utilise += ev.minutes;
        m.leve = leveePour(e, ev.qui, 'RM3');
        m.depassement = Math.max(0, m.utilise - m.disponible - m.report);
        var premier = avantDep === 0 && m.depassement > 0 && !m.leve;
        if (premier) { e.semaine.joursDebites[ev.qui] += 1; }
        if (m.depassement > 0 && !m.leve) {
          var trouve = false;
          e.semaine.depassements.forEach(function (d) { if (d.qui === ev.qui && d.date === e.horloge.date) { d.minutes = m.depassement; trouve = true; } });
          if (!trouve) { e.semaine.depassements.push({ qui: ev.qui, date: e.horloge.date, minutes: m.depassement }); }
        }
        var lance = (ev.lancePar && ev.lancePar !== ev.qui) ? ' (sablier lancé par ' + membre(e, ev.lancePar).prenom + ')' : '';
        inscrire(e, { type: 'minutes', qui: ev.qui, par: ev.lancePar || ev.qui, montant: ev.minutes, monnaie: 'minute', signe: premier ? '−' : '',
          detail: 'Sablier : ' + m.utilise + ' minutes' + (m.depassement > 0 ? (m.leve ? ', ' + m.depassement + ' de trop — règle levée ce jour, pas de retrait' : ', ' + m.depassement + ' de trop : retirées demain') : '') + lance });
        break;

      case 'MERCI_ECRIT':
        e.compteurs.mercis++;
        e.carnet.push({ id: 'M' + e.compteurs.mercis, date: e.horloge.date, de: ev.de, a: ev.a, texte: ev.texte.trim(), luLe: null });
        if (e.semaine.mercisRecus[ev.a] != null) { e.semaine.mercisRecus[ev.a] += 1; }
        inscrire(e, { type: 'merci', qui: ev.a, par: ev.de, signe: '+', detail: 'Un merci dans le Carnet : ' + membre(e, ev.de).prenom + ' à ' + membre(e, ev.a).prenom });
        break;

      case 'TREVE_DITE':
        e.treves.push({ date: e.horloge.date, ditePar: ev.par, entre: ev.entre.slice(), objet: ev.objet || '', reparation: null });
        inscrire(e, { type: 'treve', qui: ev.par, detail: 'Trêve dite par ' + membre(e, ev.par).prenom + ', entre ' + membre(e, ev.entre[0]).prenom + ' et ' + membre(e, ev.entre[1]).prenom +
          (ev.objet ? '. Objet posé : ' + ev.objet : '') + '. Dix minutes.' });
        break;

      case 'TREVE_CLOSE':
        e.treves.forEach(function (t) { if (!t.reparation) { t.reparation = { par: ev.reparationPar, id: ev.reparation }; } });
        inscrire(e, { type: 'treve', qui: ev.reparationPar, detail: 'Réparation choisie par ' + membre(e, ev.reparationPar).prenom + ' : ' + CAT.reparations[ev.reparation].toLowerCase() + '. Ni gain ni perte.' });
        break;

      case 'LEVEE_DECLAREE':
        var q = quotaLevees(e, ev.adulte), rang = q.faites + 1, hq = rang > QUOTA_LEVEES;
        var regleL = null;
        e.reglesMaison.forEach(function (x) { if (x.id === ev.regle) { regleL = x; } });
        e.levees.push({ date: e.horloge.date, adulte: ev.adulte, regle: ev.regle, pour: (ev.pour || []).slice(), horsQuota: hq });
        (ev.pour || []).forEach(function (id) { if (ev.regle === 'RM3' && e.minutes[id]) { e.minutes[id].leve = true; } });
        inscrire(e, { type: 'levee', qui: ev.adulte, horsQuota: hq,
          detail: membre(e, ev.adulte).prenom + ' a levé la règle « ' + regleL.court + ' », ' + JOURS[jourSemaine(e.horloge.date)] +
            (hq ? ' — levée hors quota.' : ' (' + (rang === 1 ? '1ʳᵉ' : rang + 'ᵉ') + ' levée de ' + q.mois + ' sur ' + QUOTA_LEVEES + ').') });
        break;

      case 'A_VOIR_DIMANCHE':
        e.compteurs.points++;
        e.aVoirDimanche.push({ id: 'AV' + e.compteurs.points, date: e.horloge.date, sujet: ev.sujet.trim(), par: ev.par || null, tranche: null });
        inscrire(e, { type: 'marche', qui: ev.par || null, detail: 'À voir dimanche : ' + ev.sujet.trim() });
        break;

      case 'RESUME_LU':
        n = 0;
        e.journal.forEach(function (x) { if (x.valide === 'declare') { x.valide = ev.par; n++; } });
        e.jour.resumeLuPar = ev.par;
        e.cumul.resumesLus[ev.par] = (e.cumul.resumesLus[ev.par] || 0) + 1;
        inscrire(e, { type: 'resume', qui: ev.par, valide: ev.par, detail: 'Résumé du jour lu par ' + membre(e, ev.par).prenom + ' : ' + n + ' inscription' + (n > 1 ? 's' : '') + ' validée' + (n > 1 ? 's' : '') + '.' });
        break;

      case 'CORRECTION':
        e.journal.forEach(function (x) { if (x.n === ev.inscription) { l = x; } });
        var ef = l.effet;
        l.corrige = { par: ev.signatures.slice(), le: e.horloge.date };
        if (ef.genre === 'galets') {
          e.bourses[ef.qui] = Math.max(0, e.bourses[ef.qui] - ef.n);
          e.semaine.galets[ef.qui] = Math.max(0, e.semaine.galets[ef.qui] - ef.n);
          c = compteurs(e, ef.routine);
          c.brut[0] = Math.max(0, c.brut[0] - ef.reussites);
          c.critere[0] = Math.max(0, c.critere[0] - ef.critere);
          if (l.date === e.horloge.date && e.jour.routines[ef.routine]) { e.jour.routines[ef.routine].galets = Math.max(0, e.jour.routines[ef.routine].galets - ef.n); }
        } else if (ef.genre === 'briques') {
          e.semaine.briques[ef.qui] = Math.max(0, e.semaine.briques[ef.qui] - ef.n);
          e.semaine.lignesFaites[ef.qui] = Math.max(0, e.semaine.lignesFaites[ef.qui] - ef.lignes);
          e.semaine.faitesParLigne[ef.ligne] = Math.max(0, (e.semaine.faitesParLigne[ef.ligne] || 0) - ef.parLigne);
          if (ef.relais) { e.semaine.relaisRecus[ef.qui] = Math.max(0, e.semaine.relaisRecus[ef.qui] - 1); }
        } else if (ef.genre === 'rappel') {
          e.semaine.rappelsRecus[ef.qui] = Math.max(0, e.semaine.rappelsRecus[ef.qui] - 1);
          if (e.cumul.rappels[ef.par]) { e.cumul.rappels[ef.par][ef.qui] = Math.max(0, (e.cumul.rappels[ef.par][ef.qui] || 0) - 1); }
          if (ef.deTrop) { e.cumul.deTrop[ef.par] = Math.max(0, (e.cumul.deTrop[ef.par] || 0) - 1); }
        }
        var lc2 = inscrire(e, { type: 'correction', qui: l.qui, par: ev.signatures[0], routine: l.routine || null,
          detail: 'Correction de l\u2019inscription n° ' + l.n + ' — signée ' + membre(e, ev.signatures[0]).prenom + ' et ' + membre(e, ev.signatures[1]).prenom + '. L\u2019effet est annulé, rien de plus.' });
        lc2.signatures = ev.signatures.slice();
        if (l.routine) {
          var debut14 = ajouterJours(e.horloge.date, -13);
          var nbc = e.journal.filter(function (x) { return x.type === 'correction' && x.routine === l.routine && x.date >= debut14; }).length;
          if (nbc >= 3) {
            r = routine(e, l.routine);
            r.conjointeJusquAu = ajouterJours(e.horloge.date, 7);
            inscrire(e, { type: 'correction', qui: r.personne, valide: 'office', detail: 'Trois corrections en quatorze jours sur ' + nomRoutine(e, r) + ' : validation à deux jusqu\u2019au ' + dateJourMois(r.conjointeJusquAu) + ' (inscrite seulement : simulé dans ce démonstrateur).' });
          }
        }
        break;

      case 'SOMMEIL':
        e.calendrier.sommeils.push({ qui: ev.qui, du: ev.du, au: ev.au, motif: ev.motif || '' });
        inscrire(e, { type: 'sommeil', qui: ev.qui === 'tous' ? null : ev.qui, valide: 'office',
          detail: (ev.qui === 'tous' ? 'Le comptoir' : 'Le compte ' + membre(e, ev.qui).de) + ' est mis en sommeil du ' + dateJourMois(ev.du) + ' au ' + dateJourMois(ev.au) + (ev.motif ? ' (' + ev.motif + ')' : '') + '. Ces jours ne comptent pas.' });
        calculerMinutesGarde(e);
        break;

      case 'JOUR_SUIVANT':
        passerAuJourSuivant(e);
        break;

      case 'SEMAINE_RESUMEE':
        cloreLeJour(e, true);
        e.jour = jourVide();
        e.horloge.date = dimancheDe(e.horloge.date); e.horloge.moment = 'soir';
        Object.keys(ev.routines || {}).forEach(function (id) {
          var x = ev.routines[id], rr = routine(e, id), cc = compteurs(e, id);
          e.bourses[rr.personne] += x.galets;
          e.semaine.galets[rr.personne] += x.galets;
          cc.brut[0] += x.brut[0]; cc.brut[1] += x.brut[1];
          cc.critere[0] += x.critere[0]; cc.critere[1] += x.critere[1];
          cc.resume = true;
          inscrire(e, { type: 'galets', qui: rr.personne, routine: id, valide: 'office', montant: x.galets, monnaie: 'galet', signe: x.galets > 0 ? '+' : '',
            detail: 'Relevé de la semaine — ' + rr.nom + ' : ' + x.brut[0] + ' sur ' + x.brut[1] + (ev.rattrapage ? ' (rattrapage : ces jours ne comptent pas pour l\u2019Escalier)' : '') });
        });
        Object.keys(ev.briques || {}).forEach(function (id) {
          var x = ev.briques[id];
          e.semaine.briques[id] += x.brutes;
          e.semaine.lignesFaites[id] += x.lignes;
          inscrire(e, { type: 'briques', qui: id, valide: 'office', montant: x.brutes, monnaie: 'brique', signe: '+',
            detail: 'Relevé de la semaine — ' + x.lignes + ' ligne' + (x.lignes > 1 ? 's' : '') + ' faite' + (x.lignes > 1 ? 's' : '') });
        });
        Object.keys(ev.parLigne || {}).forEach(function (li) { e.semaine.faitesParLigne[li] = (e.semaine.faitesParLigne[li] || 0) + ev.parLigne[li]; });
        (ev.rappels || []).forEach(function (x) {
          var rr = routine(e, x.routine);
          e.semaine.rappelsRecus[x.a] += x.n;
          if (!e.cumul.rappels[x.par]) { e.cumul.rappels[x.par] = {}; }
          e.cumul.rappels[x.par][x.a] = (e.cumul.rappels[x.par][x.a] || 0) + x.n;
          inscrire(e, { type: 'rappel', qui: x.a, par: x.par, routine: x.routine, valide: 'office', signe: '−', nombre: x.n,
            detail: 'Relevé de la semaine — ' + nomRoutine(e, rr) + ' : ' + x.n + ' rappel' + (x.n > 1 ? 's' : '') });
        });
        Object.keys(ev.joursDebites || {}).forEach(function (id) { e.semaine.joursDebites[id] += ev.joursDebites[id]; });
        (ev.mercis || []).forEach(function (x) {
          e.compteurs.mercis++;
          e.carnet.push({ id: 'M' + e.compteurs.mercis, date: e.horloge.date, de: x.de, a: x.a, texte: x.texte, luLe: null });
          e.semaine.mercisRecus[x.a] += 1;
        });
        (ev.echanges || []).forEach(function (x) {
          var le = CAT.etals[x.ligne];
          e.bourses[x.qui] -= le.prix;
          e.semaine.depenses[x.qui] += le.prix;
          e.compteurs.bons++;
          e.bons.push({ id: 'B' + e.compteurs.bons, qui: x.qui, ligne: x.ligne, etal: x.etal, date: e.horloge.date, remisLe: e.horloge.date, remisPar: null });
          inscrire(e, { type: 'echange', qui: x.qui, valide: 'office', montant: -le.prix, monnaie: 'galet',
            detail: 'Relevé de la semaine — ' + (x.etal === 'soir' ? 'petit étal du soir' : 'étal personnel') + ' : ' + le.nom });
        });
        Object.keys(ev.resumesLus || {}).forEach(function (id) {
          e.cumul.resumesLus[id] = (e.cumul.resumesLus[id] || 0) + ev.resumesLus[id];
          inscrire(e, { type: 'resume', qui: id, valide: id, nombre: ev.resumesLus[id],
            detail: 'Relevé de la semaine — ' + ev.resumesLus[id] + ' résumés du jour lus par ' + membre(e, id).prenom });
        });
        e.joursBlancs = 0;
        e.jour.geste = true;
        calculerMinutes(e);
        break;

      case 'MARCHE_OUVERT':
        e.horloge.moment = 'soir';
        e.marche = { etape: 1, contresignes: {}, achat: null, voteNul: false, sortie: null, plafonne: false, verdicts: null };
        n = 0;
        e.carnet.forEach(function (x) { if (!x.luLe) { x.luLe = e.horloge.date; n++; } });
        inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Marché ouvert. Lecture du Carnet : ' + n + ' merci' + (n > 1 ? 's' : '') + '.' });
        break;

      case 'MARCHE_ETAPE':
        if (e.marche.etape <= 4 && ev.etape >= 5 && !e.marche.plafonne) { plafonnerBourses(e); }
        e.marche.etape = ev.etape;
        break;

      case 'RELEVE_CONTRESIGNE':
        e.marche.contresignes[ev.adulte] = ev.par;
        inscrire(e, { type: 'marche', qui: ev.adulte, par: ev.par, detail: 'Relevé ' + membre(e, ev.adulte).de + ' contresigné par ' + membre(e, ev.par).prenom + ', Témoin.' });
        break;

      case 'VOTE_CAISSE':
        l = CAT.etals[ev.ligne];
        var pour = (ev.pour || []).length, contre = (ev.contre || []).length;
        var nomC = e.calendrier.configurations[e.semaine.config].nom;
        if (pour > contre) {
          e.semaine.depenseCaisse += l.prix;
          e.marche.achat = ev.ligne;
          e.compteurs.bons++;
          e.bons.push({ id: 'B' + e.compteurs.bons, qui: 'tous', ligne: ev.ligne, etal: 'commun', date: e.horloge.date, prevuLe: ev.date || null, remisLe: null, remisPar: null });
          if (e.caisses[e.semaine.config].visee === ev.ligne) { e.caisses[e.semaine.config].visee = null; }
          inscrire(e, { type: 'marche', qui: e.semaine.caissier, montant: -l.prix, monnaie: 'brique',
            detail: 'Vote de la ' + nomC + ' : ' + l.nom + ' — ' + pour + ' voix pour, ' + contre + ' contre. Reste ' + soldeCaisse(e) + ' briques.' });
        } else {
          e.marche.voteNul = true;
          inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Vote de la ' + nomC + ' : ' + l.nom + ' — ' + pour + ' voix pour, ' + contre + ' contre. ' + (pour === contre ? 'Égalité : ' : '') + 'rien n\u2019est dépensé.' });
        }
        break;

      case 'VISEE_CHOISIE':
        e.caisses[e.semaine.config].visee = ev.ligne;
        if (ev.ligne) {
          inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Visée de la ' + e.calendrier.configurations[e.semaine.config].nom + ' : ' + CAT.etals[ev.ligne].nom + ' (' + CAT.etals[ev.ligne].prix + ' briques).' });
        }
        break;

      case 'SORTIE_QUINZAINE':
        e.sorties.push({ date: ev.date || ajouterJours(e.horloge.date, 13), config: e.semaine.config, ligne: ev.ligne, choisieLe: e.horloge.date });
        e.marche.sortie = ev.ligne;
        inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'La maison tourne : sortie de la quinzaine — ' + CAT.etals[ev.ligne].nom + ', ' + dateLongue(ev.date || ajouterJours(e.horloge.date, 13), true) + '.' });
        break;

      case 'PALIERS_APPLIQUES':
        if (!e.marche.plafonne) { plafonnerBourses(e); }
        var mems = membresDeLaSemaine(e, e.semaine.lundi), verdicts = [];
        e.routines.forEach(function (x) {
          if (mems.indexOf(x.personne) < 0 || x.palier < 1 || x.palier > 4) { return; }
          verdicts.push(verdictPalier(e, x.id));
        });
        verdicts.forEach(function (v) {
          appliquerVerdict(e, v);
          var rr = routine(e, v.routine);
          v.depuis = rr.depuis;
          if (v.code !== 'reste' && v.code !== 'pas-commence' && v.code !== 'hors') {
            inscrire(e, { type: 'palier', qui: rr.personne, routine: rr.id, detail: nomRoutine(e, rr) + ' — ' + texteVerdict(e, v) });
          }
        });
        e.marche.verdicts = verdicts;
        break;

      case 'DROIT_CHOISI':
        r = routine(e, ev.routine);
        r.droit = { id: ev.droit, statut: 'provisoire' };
        inscrire(e, { type: 'palier', qui: r.personne, routine: r.id, detail: nomRoutine(e, r) + ' — droit choisi, provisoire : ' + CAT.droits[ev.droit].nom + '.' });
        break;

      case 'PROPOSITION_TRANCHEE':
        e.aVoirDimanche.forEach(function (x) {
          if (x.id !== ev.id) { return; }
          if (ev.decision === 'reportee') { x.reportee = (x.reportee || 0) + 1; x.reporteeLe = e.horloge.date; }
          else { x.tranche = { decision: ev.decision, le: e.horloge.date, signatures: (ev.signatures || []).slice() }; }
          l = x;
        });
        if (ev.decision === 'acceptee' && ev.ajoute) {
          if (e.bareme.indexOf(ev.ajoute.ligne) < 0) { e.bareme.push(ev.ajoute.ligne); }
          if (ev.ajoute.note) { e.notesBareme.push(ev.ajoute.note); l.tranche.note = ev.ajoute.note; }
        }
        inscrire(e, { type: 'marche', qui: l.par, par: (ev.signatures || [])[0] || e.semaine.caissier,
          detail: 'Proposition « ' + l.sujet + ' » : ' + ({ acceptee: 'acceptée', refusee: 'refusée', reportee: 'reportée à dimanche prochain' })[ev.decision] +
            (ev.decision === 'acceptee' && ev.ajoute ? ' — entre au barème dès lundi (' + (ev.ajoute.note || CAT.lignes[ev.ajoute.ligne].nom) + '), signé ' + ev.signatures.map(function (s) { return membre(e, s).prenom; }).join(' et ') : '') + '.' });
        break;

      case 'ROUTINE_AJOUTEE':
        var modA = CAT.modeles[ev.modele];
        var nomsCourts = { R07: 'Sac de sport', R06: 'Chambre', R10: 'Marche de midi' };
        var defA = { id: ev.qui + '-' + modA.court, personne: ev.qui, modele: ev.modele, nom: ev.nom || nomsCourts[ev.modele] || modA.nom, palier: ev.palier,
          heureFin: ev.heureFin || '20:00', jours: ev.jours || modA.jours, depuis: prochainLundiDePresence(e, ev.qui, e.horloge.date) };
        e.routines.push(developperRoutine(defA, defA.depuis));
        inscrire(e, { type: 'palier', qui: ev.qui, routine: defA.id, detail: 'Nouvelle routine ' + membre(e, ev.qui).de + ' : ' + defA.nom + ', ' + CAT.paliers[ev.palier].nom.toLowerCase() + ' dès le ' + dateJourMois(defA.depuis) + '.' });
        break;

      case 'ROUTINE_ALLEGEE':
        r = routine(e, ev.routine);
        if (ev.mode === 'etape') {
          var retiree = ev.etape && r.etapes.indexOf(ev.etape) >= 0 ? ev.etape : r.etapes[r.etapes.length - 2];
          r.etapes = r.etapes.filter(function (x) { return x !== retiree; });
          inscrire(e, { type: 'palier', qui: r.personne, routine: r.id, detail: 'Routine allégée, ' + nomRoutine(e, r) + ' : une étape de moins (' + etapeDuModele(r, retiree).libelle + '). On ne monte jamais le prix.' });
        } else {
          r.heureFin = ajouterMinutes(r.heureFin, 10);
          inscrire(e, { type: 'palier', qui: r.personne, routine: r.id, detail: 'Routine allégée, ' + nomRoutine(e, r) + ' : dix minutes de plus, fin à ' + heureFr(r.heureFin) + '. On ne monte jamais le prix.' });
        }
        break;

      case 'SORTIE_ANTICIPEE':
        m = membre(e, ev.qui);
        m.sortieDemandee = true;
        var lundiS = prochainLundiDePresence(e, ev.qui, e.horloge.date);
        e.routines.forEach(function (x) {
          if (x.personne !== ev.qui || x.palier >= 4) { return; }
          x.palier = 4; x.demi = false; x.depuis = lundiS; x.semaines = 0; x.suite = 0; x.retourRestant = 0;
          x.parcours.push({ palier: 4, demi: false, le: lundiS, sortie: true });
        });
        inscrire(e, { type: 'echange', qui: ev.qui, detail: membre(e, ev.qui).prenom + ' sort de l\u2019étal : un dernier échange est possible aujourd\u2019hui, le reste s\u2019éteindra. Sa part, les règles et le Marché restent.' });
        break;

      case 'LIGNES_CHOISIES':
        if (!e.semaine.choixAnticipes[ev.semaine]) { e.semaine.choixAnticipes[ev.semaine] = {}; }
        var noms = [];
        Object.keys(ev.titulaires).forEach(function (li) {
          var ids = tableau(ev.titulaires[li]);
          if (CAT.lignes[li].chantier) {
            e.semaine.choixAnticipes[ev.semaine][li] = tableau(e.semaine.choixAnticipes[ev.semaine][li]).concat(ids).filter(function (v, i, t) { return t.indexOf(v) === i; });
          } else {
            e.semaine.choixAnticipes[ev.semaine][li] = ids[0];
          }
          noms.push(CAT.lignes[li].nom.toLowerCase() + ' (' + ids.map(function (id) { return membre(e, id).prenom; }).join(' et ') + ')');
        });
        inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Lignes de la semaine du ' + dateJourMois(ev.semaine) + ' : ' + noms.join(' ; ') + '.' });
        break;

      case 'MARCHE_CLOS':
        if (!e.marche.plafonne) { plafonnerBourses(e); }
        ecrireBilan(e, true);
        e.membres.forEach(function (x) {
          if (!x.sortieDemandee) { return; }
          var reste = e.bourses[x.id];
          e.bourses[x.id] = 0;
          x.etal = 'ferme'; x.etalFermeLe = e.horloge.date; x.etalMotif = 'sortie'; x.sortieDemandee = false;
          inscrire(e, { type: 'echange', qui: x.id, montant: reste ? -reste : null, monnaie: 'galet', detail: 'Étal ' + x.de + ' fermé à sa demande' + (reste ? ' : ' + reste + ' galets éteints à la sortie' : '') + '.' });
        });
        fermerEtalsAcquis(e, e.horloge.date);
        e.marchesManques = 0;
        e.semaine.marcheTenu = true; e.semaine.close = true;
        inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Marché clos. Prochain Marché : ' + dateLongue(ajouterJours(e.horloge.date, 7), true) + '.' });
        e.marche = null;
        break;

      case 'PROLONGATION':
        r = routine(e, ev.routine);
        r.prolongation = ev.mode;
        inscrire(e, { type: 'palier', qui: r.personne, routine: r.id,
          detail: nomRoutine(e, r) + (ev.mode === 'aide-papier' ? ' : continue sur papier, comme une aide et non comme un jeu.' : ' : prolongée une fois, de trois mois.') });
        break;

      case 'FERMETURE':
        ecrireBilan(e, true);
        var cl = { date: e.horloge.date, acquis: [], prolongees: [], eteints: { galets: {}, reserves: {} } };
        e.routines.forEach(function (x) {
          if (x.palier === 5) { cl.acquis.push({ qui: x.personne, routine: x.id, nom: x.nom, le: x.acquisLe, droit: x.droit ? x.droit.id : null }); }
          else { cl.prolongees.push({ qui: x.personne, routine: x.id, nom: x.nom, mode: x.prolongation, palier: x.palier, droit: x.droit ? x.droit.id : null }); }
        });
        e.membres.forEach(function (x) {
          if (e.bourses[x.id] > 0) {
            cl.eteints.galets[x.id] = e.bourses[x.id];
            inscrire(e, { type: 'echange', qui: x.id, montant: -e.bourses[x.id], monnaie: 'galet', detail: e.bourses[x.id] + ' galets ' + x.de + ' éteints à la fermeture.' });
            e.bourses[x.id] = 0;
          }
          x.etal = 'ferme';
          if (!x.etalFermeLe) { x.etalFermeLe = e.horloge.date; x.etalMotif = 'fermeture'; }
        });
        Object.keys(e.caisses).forEach(function (cfg) {
          var s = e.caisses[cfg].solde;
          if (s > 0) {
            cl.eteints.reserves[cfg] = s;
            inscrire(e, { type: 'marche', montant: -s, monnaie: 'brique', detail: 'Réserve de la ' + e.calendrier.configurations[cfg].nom + ' : ' + s + ' briques éteintes à la fermeture.' });
          }
          e.caisses[cfg].solde = 0; e.caisses[cfg].visee = null;
        });
        e.semaine.soldeReporte = 0; e.semaine.depenseCaisse = 0;
        Object.keys(e.semaine.briques).forEach(function (id) { e.semaine.briques[id] = 0; });
        e.cloture = cl;
        e.comptoir.ferme = true; e.comptoir.etape = 5;
        e.semaine.marcheTenu = true; e.semaine.close = true;
        inscrire(e, { type: 'marche', qui: e.semaine.caissier, detail: 'Le comptoir est fermé. Restent le Marché, le Carnet sur papier, les règles de maison et les droits acquis.' });
        e.marche = null;
        break;

      default: break;
    }
    return e;
  }
  function calculerMinutesGarde(e) {   /* après un Sommeil : retire les budgets de ceux qui ne sont plus là, sans toucher aux autres */
    Object.keys(e.minutes).forEach(function (qui) { if (!estPresent(e, qui)) { delete e.minutes[qui]; } });
  }
  function rejouer(etat, evenements) {
    var e = etat;
    for (var i = 0; i < evenements.length; i++) { e = appliquer(e, evenements[i]); }
    return e;
  }

  /* Le Rattrapage : « Semaine comme d'habitude ? » — moyenne des deux dernières semaines de présence. */
  function rattrapage(e, qui) {
    var derniers = [];
    for (var i = e.bilans.length - 1; i >= 0 && derniers.length < 2; i--) {
      if (!e.bilans[i].blanche && e.bilans[i].galets[qui] != null && membresDeLaSemaine(e, e.bilans[i].lundi).indexOf(qui) >= 0) { derniers.push(e.bilans[i]); }
    }
    if (!derniers.length) { return { galets: 0, briques: 0, lignes: 0, semaines: 0 }; }
    var g = 0, b = 0, li = 0;
    derniers.forEach(function (x) { g += x.galets[qui] || 0; b += x.briques[qui] || 0; li += x.lignesFaites[qui] || 0; });
    return { galets: Math.floor(g / derniers.length), briques: Math.floor(b / derniers.length), lignes: Math.floor(li / derniers.length), semaines: derniers.length };
  }
  function evenementRattrapage(e, quiOui) {
    var ev = { type: 'SEMAINE_RESUMEE', rattrapage: true, routines: {}, briques: {} };
    quiOui.forEach(function (qui) {
      var x = rattrapage(e, qui);
      var rs = e.routines.filter(function (r) { return r.personne === qui && r.palier <= 2; });
      if (rs.length && x.galets > 0) { ev.routines[rs[0].id] = { galets: x.galets, brut: [0, 0], critere: [0, 0] }; }
      if (e.comptoir.etape < 2 && x.briques > 0) { ev.briques[qui] = { brutes: x.briques, lignes: x.lignes }; }
    });
    return ev;
  }

  /* ------------------------------------------------------------------ */
  /* Les mots du comptoir                                                */
  /* ------------------------------------------------------------------ */

  function texteRefus(e, p) {
    var d = p.donnees || {}, n;
    function prenom(id) { var m = membre(e, id); return m ? m.prenom : ''; }
    switch (p.raison) {
      case 'PAS_TA_COLONNE': return 'Ce n\u2019est pas ta colonne.';
      case 'ETAL_SEMAINE': return 'L\u2019étal personnel ouvre samedi.';
      case 'ETAL_SOIR_JOURS': return 'Le petit étal du soir ouvre du lundi au vendredi.';
      case 'DEJA_SOIR': return 'Déjà un échange ce soir.';
      case 'BOURSE': return 'Il te manque ' + d.manque + ' galet' + (d.manque > 1 ? 's' : '') + '.';
      case 'PETIT_ETAL': return 'Le petit étal est réservé aux routines pas à pas.';
      case 'ETAL_FERME': n = membre(e, d.qui); return n && n.etalMotif === 'acquis' ? 'Fermé : toutes tes routines sont acquises.' : 'Ton étal est fermé. Ta part, les règles et le Marché restent.';
      case 'LIGNE_TENUE': return 'Cette ligne est à ' + prenom(d.titulaire) + ' cette semaine. ' + (membre(e, d.titulaire) && membre(e, d.titulaire).genre === 'f' ? 'Elle' : 'Il') + ' peut te demander un relais de ligne.';
      case 'LIGNE_AGE': return 'Cette ligne se prend à partir de ' + d.age + ' ans.';
      case 'LIGNE_ADULTE': return 'Cette ligne est tenue par un adulte.';
      case 'LIGNE_MAX': return 'Cette ligne se fait ' + d.max + ' fois par semaine au plus.';
      case 'LIGNE_PRISE': return 'Cette ligne a déjà un titulaire pour cette semaine-là.';
      case 'CHANTIER_MAX': return 'Un chantier compte 12 briques au plus pour tous' + (d.reste > 0 ? ' : il en reste ' + d.reste + '.' : '.');
      case 'RELAIS_MAX': return 'Deux relais de ligne reçus cette semaine : c\u2019est le maximum.';
      case 'RELAIS_TITULAIRE': return 'Un relais de ligne se fait à la demande du titulaire, par quelqu\u2019un d\u2019autre.';
      case 'ROTATION': return (d.qui ? prenom(d.qui) + ' a' : 'Tu as') + ' eu cette ligne deux semaines de suite. Choisis-en une autre.';
      case 'CAISSE': return 'Il manque ' + d.manque + ' brique' + (d.manque > 1 ? 's' : '') + '.';
      case 'COSIGNATURE': return 'Il faut une seconde signature.';
      case 'COSIGNATURE_ADULTE': return 'Il faut la signature d\u2019un adulte.';
      case 'COSIGNATURE_TEMOIN': return 'Un adulte est contresigné par le Témoin' + (d.temoin ? ' : ' + prenom(d.temoin) + '.' : '.');
      case 'AU_MARCHE': return 'Cela se décide au Marché. Touche « À voir dimanche ».';
      case 'HORS_MARCHE': return 'Cela se dit au Marché du dimanche.';
      case 'ROUTINES_MAX': return 'Trois routines en cours au plus.';
      case 'ROUTINES_SIX': return 'Six routines ouvertes sur l\u2019année : c\u2019est le maximum.';
      case 'PLUS_DE_ROUTINE': return 'Plus de nouvelle routine depuis octobre.';
      case 'PAS_DE_PRIX': return 'Rien ne se négocie ici. Propose-le dimanche.';
      case 'FERME': return 'Le comptoir a fermé le ' + dateMoyenne(e.comptoir.fermeture) + '.';
      case 'CARNET_PAPIER': return 'Le Carnet continue sur papier.';
      case 'SEMAINE_CLOSE': return 'Le Marché a clos la semaine. La suite lundi.';
      case 'ABSENT': return prenom(d.qui) + ' n\u2019est pas là : son compte est en sommeil.';
      case 'ABSENT_SEMAINE': return prenom(d.qui) + ' ne sera pas là cette semaine-là.';
      case 'MAUVAIS_REGLAGE': return 'Ce geste ne correspond pas au réglage de cette routine.';
      case 'PAS_AUJOURDHUI': return 'Pas de routine aujourd\u2019hui.';
      case 'DEJA_FAIT': return 'C\u2019est déjà inscrit.';
      case 'DEJA_DECLARE': return 'C\u2019est déjà déclaré pour aujourd\u2019hui.';
      case 'DEJA_LU': return 'Le résumé du jour a déjà été lu par ' + prenom(d.par) + '.';
      case 'RAPPEL_SOI': return 'Un rappel se donne à quelqu\u2019un d\u2019autre.';
      case 'RAPPEL_QUI': return 'Un rappel se donne par un adulte ou par le Témoin.';
      case 'PAS_DE_RAPPEL': return 'À la semaine, aucun rappel : personne ne coche rien pour toi.';
      case 'PART_AU_MARCHE': return 'Depuis avril, les briques ne se saisissent plus ligne à ligne : la part se dit au Marché.';
      case 'PAS_ENCORE_PART': return 'La part se déclare d\u2019un geste à partir d\u2019avril. D\u2019ici là, chaque ligne se touche.';
      case 'PAS_DE_BUDGET': return 'Pas de budget d\u2019écran à gérer aujourd\u2019hui.';
      case 'SABLIER_QUI': return 'Le sablier d\u2019un adulte se lance par lui-même ou par le Témoin.';
      case 'BON_QUI': return 'Un bon se remet par le Caissier ou par un adulte.';
      case 'MERCI_AUTEUR': return 'Un merci s\u2019écrit par celui qui a été aidé.';
      case 'MERCI_SOI': return 'Un merci s\u2019écrit pour quelqu\u2019un d\u2019autre.';
      case 'MERCI_VIDE': return 'Il manque le texte.';
      case 'MERCI_LONG': return '140 caractères au plus.';
      case 'TREVE_DEUX': return 'Une Trêve se pose entre deux personnes.';
      case 'TREVE_EN_COURS': return 'Une Trêve est déjà en cours.';
      case 'REPARATION_ADULTE': return 'Cette réparation est celle d\u2019un adulte.';
      case 'LEVEE_ADULTE': return 'Une levée se déclare par un adulte.';
      case 'RESUME_ADULTE': return 'Le résumé du jour se lit par un adulte.';
      case 'CORRECTION_IMPOSSIBLE': return 'Cette inscription ne porte aucun effet à corriger.';
      case 'CORRECTION_CLOSE': return 'Cette inscription est d\u2019une semaine close.';
      case 'CORRECTION_INTERESSE': return 'Une correction porte deux signatures, dont celle ' + (membre(e, d.qui) ? membre(e, d.qui).de : 'de l\u2019intéressé') + '.';
      case 'MARCHE_EN_COURS': return 'Le Marché est ouvert : on le clôt d\u2019abord.';
      case 'PAS_DIMANCHE': return 'Le Marché se tient dimanche.';
      case 'MARCHE_TENU': return 'Le Marché de cette semaine est clos.';
      case 'UN_ACHAT': return 'Un seul achat par Marché.';
      case 'VOTE_VOIX': return 'Une voix par membre de la semaine.';
      case 'PAS_ENCORE_SORTIE': return 'La Caisse devient un calendrier de sorties à partir de juillet.';
      case 'SORTIE_UN_SUR_DEUX': return 'Une sortie par quinzaine : le choix se fait un Marché sur deux.';
      case 'SORTIE_PRIX': return 'La sortie de la quinzaine se choisit parmi les lignes de 120 briques au plus.';
      case 'MAISON_NE_TOURNE_PAS': return 'La sortie est de droit quand au moins quatre parts sur cinq ont été dites « tenues ».';
      case 'DROIT_PRIS': return 'Ce droit ne se prend pas ici, ou il est déjà pris.';
      case 'DROIT_A_CHOISIR': n = routine(e, d.routine); return 'Avant de clore : ' + (n ? nomRoutine(e, n) : 'une routine') + ' passe au palier Relais. Quel droit ?';
      case 'PALIERS_A_LIRE': return 'Les paliers d\u2019abord : la règle s\u2019applique avant de clore.';
      case 'DEJA_ALLEGEE': return 'Cette routine a déjà une étape de moins.';
      case 'PAS_ENCORE_FERMETURE': return 'Le comptoir ferme le ' + dateLongue(e.comptoir.fermeture) + '.';
      case 'PROLONGATION_REQUISE': n = routine(e, d.routine); return 'Avant de fermer, une routine attend sa suite : ' + (n ? nomRoutine(e, n) : 'la routine en cours') + '. Aide sur papier, ou trois mois de plus ?';
      case 'JOURS_BORNES': return 'Entre 0 et ' + d.max + ' jours.';
      default: return 'Ce geste n\u2019existe pas au comptoir.';
    }
  }

  function nomPalier(palier, demi) {
    if (palier === 2 && demi) { return 'demi-palier'; }
    return CAT.paliers[palier].nom.toLowerCase();
  }
  function texteVerdict(e, v) {
    var r = routine(e, v.routine), quand = v.depuis ? ' dès le ' + dateJourMois(v.depuis) : '';
    switch (v.code) {
      case 'non-declaree': return 'non déclarée : la semaine ne compte pas.';
      case 'non-comptee': return 'semaine non comptée : trop peu de jours. Rien ne change.';
      case 'pas-commence': return 'commence' + (r ? ' le ' + dateJourMois(r.depuis) : ' lundi') + '.';
      case 'monte': return 'monte : ' + nomPalier(v.apres.palier, false) + quand + '.';
      case 'acquis': return 'acquise. Le droit devient définitif.';
      case 'descend': return 'un palier de moins pour deux semaines (' + nomPalier(v.apres.palier, false) + quand + '). La bourse ne bouge pas.';
      case 'retour-continue': return 'retour : une semaine faite sur deux.';
      case 'retour-relance': return 'moins de 50 % pendant le retour : deux semaines de plus, sans descendre davantage.';
      case 'remonte': return 'retour terminé : ' + nomPalier(v.apres.palier, v.apres.demi) + quand + '.';
      case 'entier': return 'demi-palier tenu deux semaines : palier entier' + quand + '.';
      case 'alleger': return 'moins de 50 % au pas à pas : on ne descend pas. Proposition : alléger la routine.';
      case 'a-redefinir': return 'troisième retour : le Marché redéfinit la routine au lieu de la repayer.';
      default: return 'reste.';
    }
  }

  /* ------------------------------------------------------------------ */

  var api = {
    etatInitial: etatInitial, etatDeSaut: etatDeSaut, etatPrecharge: etatPrecharge,
    peut: peut, appliquer: appliquer, rejouer: rejouer,
    /* sélecteurs */
    presents: presents, estPresent: estPresent, configuration: configuration, membresDeLaSemaine: membresDeLaSemaine,
    estJourDeReprise: estJourDeReprise, part: part, plafondBriques: plafondBriques, briquesComptees: briquesComptees,
    apportSemaine: apportSemaine, objectif: objectif, soldeCaisse: soldeCaisse, minutesDuJour: minutesDuJour,
    ratio: ratio, tauxRoutine: tauxRoutine, verdictPalier: verdictPalier, ilManque: ilManque, etalOuvert: etalOuvert,
    quotaLevees: quotaLevees, miroir: miroir, roles: roles, etapeCalendrier: etapeCalendrier, debutEtape: debutEtape,
    semainesAvantFermeture: semainesAvantFermeture, petitEtalVisible: petitEtalVisible, aUneRoutinePasAPas: aUneRoutinePasAPas,
    titulairesDe: titulairesDe, aLAge: aLAge, attendueCeJour: attendueCeJour, joursAttendus: joursAttendus,
    repriseDansLaSemaine: repriseDansLaSemaine, droitsPossibles: droitsPossibles, routinesEnCours: routinesEnCours,
    toutesAcquises: toutesAcquises, maisonTourne: maisonTourne, marcheDeSortie: marcheDeSortie, prochaineSortie: prochaineSortie,
    ordreDesReleves: ordreDesReleves, nonTenu: nonTenu, controleDu: controleDu, prochainLundiDePresence: prochainLundiDePresence,
    rattrapage: rattrapage, evenementRattrapage: evenementRattrapage, enSommeil: enSommeil,
    membre: membre, routine: routine, estAdulte: estAdulte, adultes: adultes, nomRoutine: nomRoutine,
    texteRefus: texteRefus, texteVerdict: texteVerdict, nomPalier: nomPalier,
    constantes: { DUREE: DUREE, PLAFOND_BOURSE: PLAFOND_BOURSE, REPORT_MAX: REPORT_MAX, CHANTIER_MAX: CHANTIER_MAX, QUOTA_LEVEES: QUOTA_LEVEES, PRIX_SORTIE_MAX: PRIX_SORTIE_MAX },
    dates: { ajouterJours: ajouterJours, jourSemaine: jourSemaine, lundiDe: lundiDe, dimancheDe: dimancheDe, dateLongue: dateLongue,
      dateMoyenne: dateMoyenne, dateJourMois: dateJourMois, dateCourte: dateCourte, nomDuMois: nomDuMois, heureFr: heureFr,
      ajouterMinutes: ajouterMinutes, JOURS: JOURS, JOURS_COURTS: JOURS_COURTS },
    nombre: nombre, pourcent: pourcent
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  racine.Comptoir = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
