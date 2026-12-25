/* L'Équipage — moteur de règles.
   Fonctions pures : état + événement → nouvel état. Aucun accès au DOM, à
   l'horloge ni au hasard. Spécification : dossier de réalisation, section 4.
   Exposé comme variable globale FQ (navigateur) et par module.exports (Node). */
(function (racine) {
  'use strict';

  var D = (typeof module !== 'undefined' && module.exports) ? require('./data.js') : racine.FQ_DATA;
  var TAILLES = ['mousse', 'S', 'M', 'L', 'XL'];

  /* ================================================================== Outils */
  function cloner(o) { return JSON.parse(JSON.stringify(o)); }
  function Refus(code, vars) { this.code = code; this.vars = vars || {}; }
  function refuser(code, vars) { throw new Refus(code, vars); }
  function messageDe(code, vars) {
    var gabarit = D.erreurs[code] || D.erreurs.ERR_INCONNU;
    vars = vars || {};
    return gabarit.replace('[n]', vars.n).replace('[Prénom]', vars.prenom).replace('[contrainte]', vars.contrainte);
  }
  function versJour(d) { var p = d.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function depuisJour(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function plusJours(d, n) { return depuisJour(versJour(d) + n); }
  function jourSemaine(d) { return ((versJour(d) + 3) % 7 + 7) % 7; }   /* lundi = 0 … dimanche = 6 */
  function lundiDe(d) { return plusJours(d, -jourSemaine(d)); }
  function age(naissance, date) {
    var a = naissance.split('-'), b = date.split('-');
    var ans = +b[0] - +a[0];
    if (b[1] + b[2] < a[1] + a[2]) { ans -= 1; }
    return ans;
  }
  function tailleSelonAge(membre, date) {
    if (membre.adulte) { return 'XL'; }
    var a = age(membre.naissance, date);
    if (a < 7) { return 'mousse'; }
    if (a <= 8) { return 'S'; }
    if (a <= 10) { return 'M'; }
    return 'L';
  }
  function rangTaille(t) { return TAILLES.indexOf(t); }
  function arrondi10(x) { return Math.floor((x + 5) / 10) * 10; }
  function nombre(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
  function contient(liste, x) { return (liste || []).indexOf(x) !== -1; }
  function retirer(liste, x) { var i = liste.indexOf(x); if (i !== -1) { liste.splice(i, 1); } }

  /* ================================================================== Accès à l'état */
  function membre(etat, id) {
    for (var i = 0; i < etat.membres.length; i++) { if (etat.membres[i].id === id) { return etat.membres[i]; } }
    return null;
  }
  function exigerMembre(etat, id) {
    var m = membre(etat, id);
    if (!m) { refuser('ERR_CIBLE'); }
    return m;
  }
  function numeroSemaine(etat, date) {
    return Math.floor((versJour(date || etat.date) - versJour(etat.premierLundi)) / 7) + 1;
  }
  function semaineTypeDe(presence, id) { return presence && presence.semaineType ? presence.semaineType[id] : null; }
  function estPresent(etat, id, date) {
    date = date || etat.date;
    var type = semaineTypeDe(etat.presence, id);
    if (type && numeroSemaine(etat, date) >= 1) {      /* le jour de l'armement précède la semaine 1 : tout l'équipage est à bord */
      var j = jourSemaine(date);
      if (type.length === 14) {
        var parite = ((numeroSemaine(etat, date) - 1) % 2 + 2) % 2;
        if (type[parite * 7 + j] === false) { return false; }
      } else if (type[j] === false) { return false; }
    }
    var ex = (etat.presence && etat.presence.exceptions) || [];
    for (var i = 0; i < ex.length; i++) {
      if (ex[i].qui === id && ex[i].du <= date && date <= ex[i].au) { return false; }
    }
    return true;
  }
  function presents(etat, date) {
    return etat.membres.filter(function (m) { return estPresent(etat, m.id, date); }).map(function (m) { return m.id; });
  }
  function ordreBosco(etat) {
    return etat.membres.filter(function (m) { return m.statut !== 'mousse'; })
      .slice().sort(function (a, b) { return a.naissance < b.naissance ? 1 : (a.naissance > b.naissance ? -1 : 0); })
      .map(function (m) { return m.id; });
  }
  function bosco(etat, n) {
    var ordre = ordreBosco(etat);
    if (n === undefined || n === null) { n = numeroSemaine(etat); }
    if (n < 1) { return ordre[0]; }
    return ordre[(n - 1) % ordre.length];
  }
  function suivantDansLOrdre(etat, id) {
    var ordre = ordreBosco(etat);
    return ordre[(ordre.indexOf(id) + 1) % ordre.length];
  }
  /* Au point du soir, un Bosco absent est remplacé par le suivant présent (A22). */
  function boscoDuSoir(etat) {
    var ordre = ordreBosco(etat), i0 = Math.max(0, ordre.indexOf(etat.semaine.bosco));
    for (var k = 0; k < ordre.length; k++) {
      var id = ordre[(i0 + k) % ordre.length];
      if (estPresent(etat, id)) { return id; }
    }
    return etat.semaine.bosco;
  }
  function rolesChoisis(m) {
    if (!m.role) { return []; }
    return Array.isArray(m.role) ? m.role.slice() : [m.role];
  }
  function porteurs(etat) {
    return etat.membres.filter(function (m) { return rolesChoisis(m).length > 0 && m.statut === 'marin'; });
  }
  function rolesVacants(etat) {
    var tenus = [];
    porteurs(etat).forEach(function (m) { tenus = tenus.concat(rolesChoisis(m)); });
    return D.ordreRoles.filter(function (r) { return tenus.indexOf(r) === -1; });
  }
  function roleVacantPourLeBosco(etat, idBosco) {
    var b = membre(etat, idBosco);
    if (!b || b.statut !== 'marin' || rolesChoisis(b).length === 0) { return null; }
    var vacants = rolesVacants(etat);
    return vacants.length === 1 ? vacants[0] : null;       /* à trois porteurs : le Bosco choisit (R03) */
  }
  function rolesDe(etat, id) {
    var m = membre(etat, id);
    if (!m || m.statut !== 'marin') { return []; }
    var r = rolesChoisis(m);
    if (etat.semaine.bosco === id && etat.semaine.roleVacant && r.indexOf(etat.semaine.roleVacant) === -1) {
      r.push(etat.semaine.roleVacant);
    }
    return r;
  }
  function repartirRoles(idsPorteurs, choix, idBosco) {
    var p = idsPorteurs.length;
    if (p > 5) { refuser('ERR_EFFECTIF'); }
    var attribution = {}, tenus = [];
    idsPorteurs.forEach(function (id) {
      var r = choix[id];
      attribution[id] = r ? (Array.isArray(r) ? r.slice() : [r]) : [];
      tenus = tenus.concat(attribution[id]);
    });
    var vacants = D.ordreRoles.filter(function (r) { return tenus.indexOf(r) === -1; });
    var boscoPorteur = idsPorteurs.indexOf(idBosco) !== -1;
    return { attribution: attribution, vacants: vacants,
      roleVacant: (boscoPorteur && vacants.length === 1) ? vacants[0] : null,
      aChoisir: boscoPorteur && vacants.length > 1,
      navigationEnDouble: p === 2 };
  }

  /* ================================================================== Étape, route, position */
  function joursDeMarin(membres, presence, reglages) {
    var cycle = 7;
    membres.forEach(function (m) { var t = semaineTypeDe(presence, m.id); if (t && t.length === 14) { cycle = 14; } });
    var bloquants = (reglages && reglages.mouillageSiAbsent) || [];
    function la(id, k) { var t = semaineTypeDe(presence, id); if (!t) { return true; } return t[k % t.length] !== false; }
    var total = 0;
    for (var k = 0; k < cycle; k++) {
      var auPort = bloquants.some(function (id) { return !la(id, k); });
      if (auPort) { continue; }
      for (var i = 0; i < membres.length; i++) {
        if (la(membres[i].id, k)) { total += membres[i].statut === 'mousse' ? 0.5 : 1; }
      }
    }
    return total / (cycle / 7);
  }
  function calculerEtape(membres, presence, reglages) {
    var parJour = (reglages && reglages.milleParJourDeMarin) || 8;
    return arrondi10(parJour * joursDeMarin(membres, presence, reglages));
  }
  function construireTraversee(numero, etape, departCumul, debut, ordreChoix, defi) {
    var r = D.routes[numero];
    return { numero: numero, nom: r.nom, carte: r.carte,
      route: r.points.map(function (p, i) { return { id: p.id, nom: p.nom, seuil: i * etape }; }),
      etape: etape, departCumul: departCumul, debut: debut, arriveeLe: null,
      ordreChoix: ordreChoix, defi: defi ? { id: defi, tenu: false } : null };
  }
  function positionSurRoute(traversee, position) {
    var n = traversee.route.length - 1;
    var p = Math.max(0, position - traversee.departCumul);
    var segment = Math.min(n - 1, Math.floor(p / traversee.etape));
    var fraction = Math.min(1, (p - segment * traversee.etape) / traversee.etape);
    var arrive = p >= n * traversee.etape;
    return { segment: segment, fraction: fraction,
      prochaine: arrive ? null : traversee.route[segment + 1],
      resteAvant: arrive ? 0 : (segment + 1) * traversee.etape - p };
  }

  /* ================================================================== État initial */
  function jourNeuf() {
    return { blocs: {}, devoirs: [], initiatives: [], orphelines: [], laissees: [], reports: [], reportsDemain: [],
      echanges: [], tousSurLePont: false, tableDuCoq: false, rations: [], veilles: [], infirmerie: [],
      verdict: null, sabliers: {}, rattrapage: false, clos: false };
  }
  function meteoVide() { return { carte: null, jour: null, ecartee: null, routeLibre: false, declenchee: false, texteLibre: null }; }
  function semaineNeuve(numero, lundi, idBosco, vacant) {
    return { numero: numero, lundi: lundi, bosco: idBosco, roleVacant: vacant, milles: 0,
      fanaux: [false, false, false, false, false, false, false], pavillons: {}, meteo: meteoVide(), meteoSuivante: null,
      pointsDuSoir: [false, false, false, false, false, false, false], carreTenu: false, carre: null,
      permissionsPrises: [], grassesMatinees: [], aNavigue: false };
  }
  function creerEtat(f) {
    var membres = cloner(f.membres);
    membres.forEach(function (m) { m.taille = tailleSelonAge(m, f.date); m.souffle = f.reglages.souffleDepart; });
    var etape = calculerEtape(membres, f.presence, f.reglages);
    var traversee = construireTraversee(f.traversee.numero, etape, 0, f.traversee.debut, f.traversee.ordreChoix.slice(), f.traversee.defi);
    var escales = traversee.route.slice(1).map(function (p, i) {
      return { point: p.id, propositions: i === 0 ? f.premiereEscale.propositions.slice() : [],
        choix: i === 0 ? f.premiereEscale.choix : (i === traversee.route.length - 2 ? 'E10' : null),
        atteinteLe: null, prevueLe: null, tenueLe: null };
    });
    var etat = {
      version: 1, famille: f.id, bateau: cloner(f.bateau), date: f.date, premierLundi: f.premierLundi,
      mode: 'navigation', effacement: f.effacement,
      membres: membres, reglages: cloner(f.reglages), presence: cloner(f.presence), traversee: traversee,
      navire: { cumul: 0, position: 0, aLaCape: false, mouillage: null, joursSansPoint: 0 },
      semaine: semaineNeuve(0, null, f.bosco, f.roleVacant),
      jour: jourNeuf(),
      reglement: f.reglement.map(function (id) { return cloner(D.regles[id]); }),
      breches: [], aVoir: [], escales: escales, defisPasses: [],
      paquet: { pioche: f.paquet.slice(), jouees: [] },
      historique: [], journal: [], livreImprime: false, desarmement: null, prochainNumero: 1
    };
    return etat;
  }

  /* ================================================================== Journal */
  function ecrire(etat, ligne) {
    ligne.n = etat.prochainNumero++;
    if (!ligne.date) { ligne.date = etat.date; }
    if (ligne.milles === undefined) { ligne.milles = 0; }
    if (!ligne.statut) { ligne.statut = 'faite'; }
    if (!ligne.marques) { ligne.marques = []; }
    etat.journal.push(ligne);
    return ligne;
  }
  function ligneN(etat, n) {
    for (var i = etat.journal.length - 1; i >= 0; i--) { if (etat.journal[i].n === n) { return etat.journal[i]; } }
    return null;
  }
  function lignesDu(etat, date) {
    return etat.journal.filter(function (l) { return l.date === date; });
  }
  function compte(l) { return l.statut === 'faite' || l.statut === 'en_attente'; }
  /* La manœuvre est-elle faite ce jour-là ? Un report (Changement d'amure) se compte à part du quart ordinaire. */
  function ligneFaite(etat, date, manoeuvre, report) {
    var lignes = lignesDu(etat, date);
    for (var i = lignes.length - 1; i >= 0; i--) {
      var l = lignes[i];
      if (l.type !== 'manoeuvre' || !compte(l)) { continue; }
      var estReport = l.genre === 'report' || (l.couvre && l.couvre.genre === 'report');
      if (!!report !== !!estReport) { continue; }
      if (l.manoeuvre === manoeuvre || (l.couvre && l.couvre.manoeuvre === manoeuvre)) { return l; }
    }
    return null;
  }
  function ligneDuJourDe(etat, date, id) {
    var lignes = lignesDu(etat, date);
    for (var i = lignes.length - 1; i >= 0; i--) {
      var l = lignes[i];
      if (l.type !== 'manoeuvre' || !compte(l)) { continue; }
      if ((l.genre === 'jour' && l.par === id) || (l.couvre && l.couvre.genre === 'jour' && l.couvre.qui === id)) { return l; }
    }
    return null;
  }

  /* ================================================================== Quart */
  function fondOrdinaire(m, date) {
    var ex = m.fondExceptions || {};
    var j = jourSemaine(date);
    return ex[j] || ex[String(j)] || m.fond;
  }
  /* Ce que chacun doit aujourd'hui comme manœuvre de fond, échanges compris. */
  function fondDuJour(etat, id, date) {
    date = date || etat.date;
    var m = membre(etat, id);
    var f = fondOrdinaire(m, date);
    if (date !== etat.date) { return f; }
    var echange = null;
    etat.jour.echanges.forEach(function (e) {
      if (e.a === id && e.ma === f) { echange = { manoeuvre: e.mb, avec: e.b }; }
      if (e.b === id && e.mb === f) { echange = { manoeuvre: e.ma, avec: e.a }; }
    });
    return echange ? echange.manoeuvre : f;
  }
  function echangeDe(etat, id) {
    var f = fondOrdinaire(membre(etat, id), etat.date), trouve = null;
    etat.jour.echanges.forEach(function (e) {
      if (e.a === id && e.ma === f) { trouve = e.b; }
      if (e.b === id && e.mb === f) { trouve = e.a; }
    });
    return trouve;
  }
  function reporteeDemain(etat, id, manoeuvre) {
    return etat.jour.reportsDemain.some(function (r) { return r.qui === id && r.manoeuvre === manoeuvre; });
  }
  function pavillonAujourdhui(etat, id) {
    return etat.semaine.pavillons[id] === etat.date || contient(etat.jour.infirmerie, id);
  }
  function valeurDuJour(etat, date) {
    var me = etat.semaine.meteo;
    if (me.carte === 'vent_arriere' && me.jour === (date || etat.date)) { return 2 * etat.reglages.milleParManoeuvre; }
    return etat.reglages.milleParManoeuvre;
  }
  function tailleManoeuvre(id) { return rangTaille(D.manoeuvres[id].taille); }
  /* À qui la manœuvre est-elle réservée comme manœuvre de fond aujourd'hui ? */
  function reserveePar(etat, manoeuvre, sauf) {
    for (var i = 0; i < etat.membres.length; i++) {
      var m = etat.membres[i];
      if (m.id === sauf || m.statut === 'mousse') { continue; }
      if (!estPresent(etat, m.id)) { continue; }
      if (fondDuJour(etat, m.id) === manoeuvre) { return m.id; }
    }
    return null;
  }
  /* Cartes Météo qui lèvent, pour un jour, la taille et la réservation (9.8). */
  function leveeParMeteo(etat, id, manoeuvre) {
    var me = etat.semaine.meteo, m = membre(etat, id);
    if (me.jour !== etat.date) { return false; }
    if (me.carte === 'avarie_de_cambuse') { return manoeuvre === 'M14' && !m.adulte; }
    if (me.carte === 'quart_inverse') {
      var proprietaire = null;
      etat.membres.forEach(function (x) { if (x.id !== id && fondOrdinaire(x, etat.date) === manoeuvre) { proprietaire = x; } });
      return !!proprietaire && proprietaire.adulte !== m.adulte;
    }
    return false;
  }
  function manoeuvresDuJour(etat, id) {
    var m = membre(etat, id);
    return etat.reglages.tableau.map(function (mid) {
      var faite = ligneFaite(etat, etat.date, mid, false);
      var reserve = reserveePar(etat, mid, null);
      var e = { id: mid, etat: 'libre', par: null, fondDe: null };
      if (faite) { e.etat = 'prise'; e.par = faite.par; }
      else if (contient(etat.jour.orphelines, mid)) { e.etat = 'orpheline'; }
      else if (reserve && !(m && leveeParMeteo(etat, id, mid))) { e.etat = 'reservee'; e.fondDe = reserve; }
      else if (m && tailleManoeuvre(mid) < rangTaille(m.taille) && !leveeParMeteo(etat, id, mid)) { e.etat = 'sous_ta_taille'; }
      return e;
    });
  }

  /* ================================================================== Milles, position, escales */
  function brechesOuvertes(etat) { return etat.breches.filter(function (b) { return !b.refermeeLe; }); }
  function weekEndLibre(etat, samedi) {
    var dimanche = plusJours(samedi, 1);
    return !etat.escales.some(function (e) {
      return e.prevueLe === samedi || e.prevueLe === dimanche || e.tenueLe === samedi || e.tenueLe === dimanche;
    });
  }
  function premierSoirDEscale(etat, date) {
    var d = date;
    for (var garde = 0; garde < 400; garde++) {
      var j = jourSemaine(d);
      if (j >= 5) {
        var samedi = j === 5 ? d : plusJours(d, -1);
        if (weekEndLibre(etat, samedi)) { return d; }
        d = plusJours(samedi, 7);
      } else { d = plusJours(d, 5 - j); }
    }
    return d;
  }
  function avancer(etat) {
    if (etat.navire.aLaCape) { return; }
    var ancienne = etat.navire.position;
    etat.navire.position = etat.navire.cumul;
    if (etat.navire.position <= ancienne || etat.effacement >= 5) { return; }
    var t = etat.traversee;
    for (var i = 1; i < t.route.length; i++) {
      var seuil = t.departCumul + t.route[i].seuil;
      if (seuil > ancienne && seuil <= etat.navire.position) {
        var e = etat.escales[i - 1];
        if (e && !e.atteinteLe) {
          e.atteinteLe = etat.date;
          e.prevueLe = premierSoirDEscale(etat, etat.date);
          var derniere = i === t.route.length - 1;
          if (derniere && !t.arriveeLe) {
            t.arriveeLe = etat.date;
            porteurs(etat).forEach(function (m) {
              rolesChoisis(m).forEach(function (r) { m.galons.push({ role: r, traversee: t.numero }); });
            });
            ecrire(etat, { type: 'escale', action: 'arrivee', point: t.route[i].id, prevueLe: e.prevueLe, traversee: t.numero });
          } else {
            ecrire(etat, { type: 'escale', action: 'en_vue', point: t.route[i].id, prevueLe: e.prevueLe });
          }
        }
      }
    }
  }
  function crediter(etat, n) {
    etat.navire.cumul += n;
    etat.semaine.milles += n;
    avancer(etat);
  }
  function debiter(etat, ligne) {
    etat.navire.cumul -= ligne.milles;
    if (ligne.date >= (etat.semaine.lundi || ligne.date)) { etat.semaine.milles -= ligne.milles; }
    ligne.milles = 0;
    if (!etat.navire.aLaCape) { etat.navire.position = etat.navire.cumul; }
    else if (etat.navire.position > etat.navire.cumul) { etat.navire.position = etat.navire.cumul; }
  }
  function gagner(etat, id, n) {
    var m = membre(etat, id), avant = m.souffle;
    m.souffle = Math.min(etat.reglages.soufflePlafond, avant + n);
    return m.souffle - avant;
  }
  function payer(etat, id, cout) {
    var m = membre(etat, id);
    if (m.souffle < cout) { refuser('ERR_SOUFFLE', { n: cout - m.souffle }); }
    m.souffle -= cout;
  }

  /* ================================================================== Gardes communes */
  function exigerNavigation(etat) {
    if (etat.mode === 'mouillage') { refuser('ERR_MOUILLAGE'); }
    if (etat.mode === 'relache') { refuser('ERR_RELACHE'); }
    if (etat.mode === 'carenage') { refuser('ERR_CARENAGE'); }
    if (etat.mode === 'desarme') { refuser('ERR_DESARME'); }
  }
  function exigerVivant(etat) {
    if (etat.mode === 'carenage') { refuser('ERR_CARENAGE'); }
    if (etat.mode === 'desarme') { refuser('ERR_DESARME'); }
  }
  function exigerDimanche(etat) {
    if ((etat.effacement === 4 || etat.effacement === 5) && jourSemaine(etat.date) !== 6) { refuser('ERR_DIMANCHE'); }
  }
  function exigerPresent(etat, id) {
    var m = exigerMembre(etat, id);
    if (!estPresent(etat, id)) { refuser('ERR_ABSENT', { prenom: m.prenom }); }
    return m;
  }
  function carreOuvert(etat) { return !!(etat.semaine.carre && etat.semaine.carre.ouvert); }
  function exigerCarre(etat, code) { if (!carreOuvert(etat)) { refuser(code || 'ERR_CARRE_FERME'); } }
  function jourDeRattrapage(etat, ev) {
    if (!ev.jour || ev.jour === etat.date) { return null; }
    if (!etat.jour.rattrapage || (ev.jour !== plusJours(etat.date, -1) && ev.jour !== plusJours(etat.date, -2))) { refuser('ERR_JOUR'); }
    return ev.jour;
  }

  /* ================================================================== Les événements */
  var regles = {};

  /* ---- R20, R21, R22 : changement de jour, de semaine, mouillage automatique */
  regles.passer_au_jour_suivant = function (etat) {
    var veille = etat.date, jv = jourSemaine(veille), nav = etat.navire;
    if (etat.mode === 'navigation' || etat.mode === 'mouillage') { etat.semaine.aNavigue = true; }
    if (etat.mode === 'navigation' && etat.effacement <= 3 && veille >= etat.traversee.debut && etat.traversee.arriveeLe !== veille) {
      nav.joursSansPoint = etat.semaine.pointsDuSoir[jv] ? 0 : nav.joursSansPoint + 1;
    } else if (etat.mode !== 'mouillage') { nav.joursSansPoint = 0; }

    var reports = etat.jour.reportsDemain;
    etat.date = plusJours(veille, 1);
    etat.jour = jourNeuf();
    etat.jour.reports = reports;

    /* Le mode du jour : relâche, mouillage ou navigation. */
    if (etat.mode !== 'carenage' && etat.mode !== 'desarme') {
      var t = etat.traversee, d = etat.date;
      var relache = (etat.presence.relaches || []).some(function (r) { return r.du <= d && d <= r.au; }) ||
        (t.arriveeLe && d > t.arriveeLe) || d < t.debut;
      if (nav.mouillage && nav.mouillage.motif === 'equipage_reduit') { nav.mouillage = null; }
      if (relache) { etat.mode = 'relache'; }
      else {
        var manque = (etat.reglages.mouillageSiAbsent || []).some(function (id) { return !estPresent(etat, id); });
        if (manque && !nav.mouillage) { nav.mouillage = { depuis: d, motif: 'equipage_reduit' }; }
        etat.mode = nav.mouillage ? 'mouillage' : 'navigation';
      }
    }

    if (jourSemaine(etat.date) === 0) { changerDeSemaine(etat); }

    etat.membres.forEach(function (m) {
      var t2 = tailleSelonAge(m, etat.date);
      if (t2 !== m.taille) {
        if (m.taille === 'mousse') { m.statut = 'marin'; }
        m.taille = t2;
        ecrire(etat, { type: 'taille', par: m.id, age: age(m.naissance, etat.date), taille: t2 });
      }
    });

    if (etat.mode === 'navigation' && nav.joursSansPoint >= 3) {
      nav.mouillage = { depuis: plusJours(etat.date, -3), motif: 'automatique' };
      etat.mode = 'mouillage';
      ecrire(etat, { type: 'mouillage', action: 'automatique', depuis: nav.mouillage.depuis });
    }

    var me = etat.semaine.meteo;
    if (me.carte === 'petole' && jourSemaine(etat.date) === 2 && etat.mode === 'navigation' && !me.declenchee && etat.effacement <= 4) {
      me.declenchee = true;
      var l = ecrire(etat, { type: 'meteo', action: 'derive', carte: 'petole', milles: 20 });
      crediter(etat, 20);
      return l;
    }
    return null;
  };
  function changerDeSemaine(etat) {
    var s = etat.semaine;
    if (s.numero >= 1 && s.aNavigue && !etat.historique.some(function (h) { return h.semaine === s.numero; })) {
      etat.historique.push(pointDeLaSemaine(etat, plusJours(etat.date, -1)));
    }
    var n = numeroSemaine(etat), b = bosco(etat, n);
    var suivante = s.meteoSuivante;
    etat.semaine = semaineNeuve(n, etat.date, b, roleVacantPourLeBosco(etat, b));
    if (suivante) { etat.semaine.meteo = suivante; }
    ecrire(etat, { type: 'semaine', numero: n, bosco: b });
    if ((etat.effacement === 3 || etat.effacement === 4) && etat.mode === 'navigation') {
      etat.membres.forEach(function (m) {
        var la = false;
        for (var k = 0; k < 7; k++) { if (estPresent(etat, m.id, plusJours(etat.date, k))) { la = true; } }
        if (la) { gagner(etat, m.id, 6); }
      });
    }
    if (etat.effacement === 4) { porteurs(etat).forEach(function (m) { m.cartesPouvoir = 3; }); }
  }
  function pointDeLaSemaine(etat, date) {
    var s = etat.semaine;
    return { semaine: s.numero, date: date, milles: s.milles, cumul: etat.navire.cumul,
      fanaux: s.fanaux.filter(Boolean).length, bosco: s.bosco, meteo: s.meteo.carte, traversee: etat.traversee.numero };
  }

  /* ---- R17 : Météo */
  function dansLaSemaine(etat, date) {
    var lundi = etat.semaine.lundi || lundiDe(etat.date);
    return date >= lundi && date <= plusJours(lundi, 6);
  }
  regles.tirer_meteo = function (etat, ev) {
    exigerNavigation(etat);
    if (etat.effacement > 5) { refuser('ERR_ETAPE'); }
    var differee = etat.effacement >= 4;          /* étapes 4 et 5 : tirée au carré pour la semaine suivante */
    if (differee) { exigerDimanche(etat); }
    if (differee ? etat.semaine.meteoSuivante : etat.semaine.meteo.carte) { refuser('ERR_CARTE_DEJA'); }
    var p = etat.paquet;
    if (p.pioche.length === 0) { p.pioche = p.jouees; p.jouees = []; }
    var carte = ev.carte;
    if (!carte) {
      carte = p.pioche[0];
      if (etat.effacement === 5) {
        carte = p.pioche.filter(function (c) { return !D.meteo[c].milles; })[0] || p.pioche[0];
      }
    }
    if (p.pioche.indexOf(carte) === -1 || !D.meteo[carte]) { refuser('ERR_INCONNU'); }
    retirer(p.pioche, carte);
    p.jouees.push(carte);
    var def = D.meteo[carte], me = meteoVide();
    var lundi = differee ? plusJours(lundiDe(etat.date), 7) : (etat.semaine.lundi || lundiDe(etat.date));
    me.carte = carte;
    me.routeLibre = differee ? false : etat.semaine.meteo.routeLibre;
    me.ecartee = differee ? null : etat.semaine.meteo.ecartee;
    if (typeof def.jour === 'number') { me.jour = plusJours(lundi, def.jour); }
    else if (def.jour === 'libre' && ev.jour) {
      if (ev.jour < lundi || ev.jour > plusJours(lundi, 6) || (!differee && ev.jour < etat.date)) { refuser('ERR_JOUR'); }
      me.jour = ev.jour;
    }
    if (differee) { etat.semaine.meteoSuivante = me; } else { etat.semaine.meteo = me; }
    return ecrire(etat, { type: 'meteo', action: 'tiree', carte: carte, jour: me.jour, pourLaSemaineSuivante: differee });
  };
  regles.fixer_jour_meteo = function (etat, ev) {
    var me = etat.semaine.meteo;
    if (!me.carte || D.meteo[me.carte].jour !== 'libre') { refuser('ERR_PAS_DE_CARTE'); }
    if (!ev.jour || !dansLaSemaine(etat, ev.jour) || ev.jour < etat.date) { refuser('ERR_JOUR'); }
    me.jour = ev.jour;
    return null;
  };
  regles.declencher_meteo = function (etat, ev) {
    exigerNavigation(etat);
    var me = etat.semaine.meteo, def = me.carte ? D.meteo[me.carte] : null;
    if (!def || me.declenchee) { refuser('ERR_DEJA_FAIT'); }
    if (def.signal) {
      if (etat.effacement >= 5) { refuser('ERR_ETAPE'); }
      if (typeof def.jour === 'number' && jourSemaine(etat.date) !== def.jour) {
        refuser('ERR_PAS_LE_JOUR', { contrainte: D.joursLongs[def.jour] + ' seulement' });
      }
      me.declenchee = true;
      var l = ecrire(etat, { type: 'meteo', action: 'signal', carte: me.carte, milles: def.signal });
      crediter(etat, def.signal);
      return l;
    }
    if (def.texteLibre) {
      var texte = (ev.texte || '').trim();
      if (!texte || texte.length > 140) { refuser('ERR_TEXTE'); }
      me.declenchee = true; me.texteLibre = texte;
      return ecrire(etat, { type: 'meteo', action: 'carte_blanche', carte: me.carte, texte: texte });
    }
    refuser('ERR_PAS_DE_CARTE');
  };

  /* ---- R04 : bloc de poste */
  function blocDe(m, id) {
    for (var i = 0; i < m.blocs.length; i++) { if (m.blocs[i].id === id) { return m.blocs[i]; } }
    return null;
  }
  function grasseMatinee(etat, id, date) {
    return (etat.semaine.grassesMatinees || []).some(function (g) { return g.qui === id && g.le === date; });
  }
  function blocDeclare(etat, id, bloc, date) {
    if (date === etat.date) { return contient(etat.jour.blocs[id], bloc); }
    return lignesDu(etat, date).some(function (l) { return l.type === 'bloc' && l.par === id && l.bloc === bloc && l.statut === 'faite'; });
  }
  function blocDu(etat, m, b, date) {
    if (jourSemaine(date) >= 5 && !b.weekend) { return false; }
    if (!estPresent(etat, m.id, date) && !b.absence) { return false; }
    if (b.id === 'matin' && grasseMatinee(etat, m.id, date)) { return false; }
    return true;
  }
  regles.declarer_bloc = function (etat, ev) {
    var m = exigerMembre(etat, ev.par);
    exigerNavigation(etat);
    if (etat.effacement >= 2) { refuser('ERR_ETAPE'); }
    var date = jourDeRattrapage(etat, ev) || etat.date;
    if (date === etat.date && etat.jour.clos) { refuser('ERR_CLOS'); }
    var b = blocDe(m, ev.bloc);
    if (!b) { refuser('ERR_INCONNU'); }
    if (blocDeclare(etat, m.id, b.id, date)) { refuser('ERR_DEJA_FAIT'); }
    if (!estPresent(etat, m.id, date) && !b.absence) { refuser('ERR_ABSENT', { prenom: m.prenom }); }
    if (!blocDu(etat, m, b, date)) { refuser('ERR_PAS_DU'); }
    if (date === etat.date) { (etat.jour.blocs[m.id] = etat.jour.blocs[m.id] || []).push(b.id); }
    var gain = gagner(etat, m.id, 1);
    var souffle = {}; souffle[m.id] = gain;
    return ecrire(etat, { type: 'bloc', date: date, par: m.id, bloc: b.id, souffle: souffle, marques: gain === 0 ? ['plafond'] : [] });
  };

  /* ---- R05, R06 : manœuvres et initiatives */
  regles.declarer_manoeuvre = function (etat, ev) {
    var m = exigerMembre(etat, ev.par);
    exigerNavigation(etat);
    if (etat.effacement >= 3) { refuser('ERR_ETAPE'); }
    var date = jourDeRattrapage(etat, ev) || etat.date, aujourdhui = date === etat.date;
    if (aujourdhui && etat.jour.clos) { refuser('ERR_CLOS'); }
    if (!estPresent(etat, m.id, date)) { refuser('ERR_ABSENT', { prenom: m.prenom }); }
    if (m.statut === 'mousse' && ev.genre !== 'fond') { refuser('ERR_INCONNU'); }
    var me = etat.semaine.meteo;
    if (me.carte === 'petole' && jourSemaine(date) === 2) { refuser('ERR_PETOLE'); }
    var genre = ev.genre, mid = ev.manoeuvre || null, marques = [], texte = null;
    var valeur = valeurDuJour(etat, date);

    if (genre === 'fond') {
      var du = fondDuJour(etat, m.id, date);
      if (!mid) { mid = du; }
      if (aujourdhui && pavillonAujourdhui(etat, m.id)) { refuser('ERR_PAVILLON_HISSE'); }
      if (aujourdhui && contient(etat.jour.laissees, m.id)) { refuser('ERR_LAISSEE'); }
      if (mid !== du) { refuser('ERR_PAS_TA_MANOEUVRE'); }
      if (aujourdhui && reporteeDemain(etat, m.id, mid)) { refuser('ERR_PAS_DUE'); }
      if (ligneFaite(etat, date, mid, false)) { refuser('ERR_DEJA_FAIT'); }
    } else if (genre === 'report') {
      var attendu = etat.jour.reports.some(function (r) { return r.qui === m.id && r.manoeuvre === mid; });
      if (!attendu || !aujourdhui) { refuser('ERR_PAS_DUE'); }
      if (ligneFaite(etat, date, mid, true)) { refuser('ERR_DEJA_FAIT'); }
    } else if (genre === 'jour') {
      if (!mid || !contient(etat.reglages.tableau, mid)) { refuser('ERR_HORS_TABLEAU'); }
      if (aujourdhui && pavillonAujourdhui(etat, m.id)) { refuser('ERR_PAVILLON_HISSE'); }
      if (ligneFaite(etat, date, mid, false)) { refuser('ERR_DEJA_FAIT'); }
      if (aujourdhui && contient(etat.jour.orphelines, mid)) { refuser('ERR_ORPHELINE'); }
      var levee = aujourdhui && leveeParMeteo(etat, m.id, mid);
      if (mid === fondDuJour(etat, m.id, date)) { refuser('ERR_PAS_TA_MANOEUVRE'); }
      var res = aujourdhui ? reserveePar(etat, mid, m.id) : null;
      if (res && !levee) { refuser('ERR_RESERVEE', { prenom: membre(etat, res).prenom }); }
      if (tailleManoeuvre(mid) < rangTaille(m.taille) && !levee) { refuser('ERR_SOUS_TA_TAILLE'); }
      if (ligneDuJourDe(etat, date, m.id)) { refuser('ERR_UNE_DU_JOUR'); }
    } else if (genre === 'initiative') {
      if (!m.adulte && aujourdhui && contient(etat.jour.initiatives, m.id)) { refuser('ERR_UNE_PAR_JOUR'); }
      if (mid) {
        if (!contient(etat.reglages.tableau, mid)) { refuser('ERR_HORS_TABLEAU'); }
        if (ligneFaite(etat, date, mid, false)) { refuser('ERR_DEJA_FAIT'); }
        var orpheline = aujourdhui && contient(etat.jour.orphelines, mid);
        if (!orpheline) {
          var res2 = aujourdhui ? reserveePar(etat, mid, null) : null;
          if (res2) { refuser('ERR_RESERVEE', { prenom: membre(etat, res2).prenom }); }
        } else { marques.push('orpheline'); retirer(etat.jour.orphelines, mid); }
      } else {
        texte = (ev.texte || '').trim();
        if (!texte || texte.length > 140) { refuser('ERR_TEXTE'); }
      }
      if (!m.adulte && aujourdhui) { etat.jour.initiatives.push(m.id); }
      if (m.adulte) { valeur = 0; marques.push('sans_mille'); }
    } else { refuser('ERR_INCONNU'); }

    var ligne = { type: 'manoeuvre', date: date, par: m.id, manoeuvre: mid, genre: genre, marques: marques };
    if (texte) { ligne.texte = texte; }
    if (m.navigationAVueJusquAu && etat.date <= m.navigationAVueJusquAu) {
      ligne.statut = 'en_attente'; ligne.milles = 0; ligne.millesEnAttente = valeur;
      return ecrire(etat, ligne);
    }
    ligne.milles = valeur;
    ecrire(etat, ligne);
    crediter(etat, valeur);
    return ligne;
  };
  regles.annuler_ligne = function (etat, ev) {
    var l = ligneN(etat, ev.ligne);
    if (!l || (l.type !== 'manoeuvre' && l.type !== 'bloc') || !compte(l)) { refuser('ERR_LIGNE'); }
    if (l.par !== ev.par || l.date !== etat.date) { refuser('ERR_PAS_TA_LIGNE'); }
    if (etat.jour.clos) { refuser('ERR_CLOS'); }
    if (contient(l.marques, 'bien_vu')) { refuser('ERR_BIEN_VU'); }
    if (l.type === 'bloc') {
      var m = membre(etat, l.par), gain = (l.souffle && l.souffle[l.par]) || 0;
      m.souffle = Math.max(0, m.souffle - gain);
      retirer(etat.jour.blocs[l.par] || [], l.bloc);
    } else {
      debiter(etat, l);
      if (l.genre === 'initiative') { retirer(etat.jour.initiatives, l.par); }
      if (contient(l.marques, 'orpheline')) { etat.jour.orphelines.push(l.manoeuvre); }
      if (l.couvre) { membre(etat, l.par).souffle = Math.min(etat.reglages.soufflePlafond, membre(etat, l.par).souffle + 3); }
    }
    l.statut = 'annulee';
    return l;
  };

  /* ---- R07, R08 : laisser filer, pavillon gris */
  regles.laisser_filer = function (etat, ev) {
    var m = exigerPresent(etat, ev.par);
    exigerNavigation(etat);
    if (etat.effacement >= 3) { refuser('ERR_ETAPE'); }
    if (etat.jour.clos) { refuser('ERR_CLOS'); }
    var f = fondDuJour(etat, m.id);
    if (pavillonAujourdhui(etat, m.id)) { refuser('ERR_PAVILLON_HISSE'); }
    if (contient(etat.jour.laissees, m.id) || ligneFaite(etat, etat.date, f, false) || reporteeDemain(etat, m.id, f)) { refuser('ERR_PAS_DUE'); }
    etat.jour.laissees.push(m.id);
    if (!contient(etat.jour.orphelines, f)) { etat.jour.orphelines.push(f); }
    return null;
  };
  regles.hisser_pavillon = function (etat, ev) {
    var m = exigerPresent(etat, ev.par);
    exigerNavigation(etat);
    if (etat.effacement >= 3) { refuser('ERR_ETAPE'); }
    if (etat.jour.clos) { refuser('ERR_CLOS'); }
    if (pavillonAujourdhui(etat, m.id)) { refuser('ERR_PAVILLON_DEJA'); }
    if (!ev.infirmerie && etat.semaine.pavillons[m.id]) { refuser('ERR_PAVILLON_DEJA'); }
    if (ev.infirmerie) { etat.jour.infirmerie.push(m.id); } else { etat.semaine.pavillons[m.id] = etat.date; }
    var f = fondDuJour(etat, m.id);
    if (!ligneFaite(etat, etat.date, f, false) && !reporteeDemain(etat, m.id, f) && !contient(etat.jour.orphelines, f)) {
      etat.jour.orphelines.push(f);
    }
    return ecrire(etat, { type: 'pavillon', par: m.id, infirmerie: !!ev.infirmerie });
  };

  /* ---- R03 : devoir du rôle */
  regles.declarer_devoir = function (etat, ev) {
    var m = exigerPresent(etat, ev.par);
    exigerNavigation(etat);
    if (!contient(rolesDe(etat, m.id), ev.role)) { refuser('ERR_PAS_TON_POUVOIR'); }
    var cle = m.id + ':' + ev.role;
    if (contient(etat.jour.devoirs, cle)) { refuser('ERR_DEJA_FAIT'); }
    if (D.roles[ev.role].rythme === 'semaine') { refuser('ERR_CARRE_FERME'); }
    etat.jour.devoirs.push(cle);
    return ecrire(etat, { type: 'devoir', par: m.id, role: ev.role });
  };

  /* ---- R09 : pouvoirs */
  function roleDuPouvoir(etat, id, pouvoir) {
    var r = rolesDe(etat, id);
    for (var i = 0; i < r.length; i++) { if (contient(D.roles[r[i]].pouvoirs, pouvoir)) { return r[i]; } }
    return null;
  }
  function cibleValide(etat, par, cible) {
    if (!cible) { refuser('ERR_CIBLE'); }
    if (cible === par) { refuser('ERR_POUR_SOI'); }
    return exigerPresent(etat, cible);
  }
  /* Ce qu'un marin doit encore aujourd'hui, nommément : fond et reports non faits. */
  function manoeuvresDues(etat, id) {
    var dues = [];
    if (!estPresent(etat, id)) { return dues; }
    var f = fondDuJour(etat, id);
    if (!pavillonAujourdhui(etat, id) && !contient(etat.jour.laissees, id) && !reporteeDemain(etat, id, f) &&
        !ligneFaite(etat, etat.date, f, false)) { dues.push({ manoeuvre: f, genre: 'fond' }); }
    etat.jour.reports.forEach(function (r) {
      if (r.qui === id && !ligneFaite(etat, etat.date, r.manoeuvre, true)) { dues.push({ manoeuvre: r.manoeuvre, genre: 'report' }); }
    });
    return dues;
  }
  function libreAuTableau(etat, mid) {
    return contient(etat.reglages.tableau, mid) && !ligneFaite(etat, etat.date, mid, false) &&
      !contient(etat.jour.orphelines, mid) && !reserveePar(etat, mid, null);
  }
  regles.lancer_pouvoir = function (etat, ev) {
    var id = ev.pouvoir, def = D.pouvoirs[id];
    if (!def) { refuser('ERR_INCONNU'); }
    exigerNavigation(etat);
    exigerDimanche(etat);
    var passager = ev.par === 'passager';
    var me = etat.semaine.meteo;
    if (passager) {
      if (id !== 'bien_vu' || me.carte !== 'visite_au_port' || me.jour !== etat.date || me.declenchee) { refuser('ERR_PAS_TON_POUVOIR'); }
    }
    var m = passager ? null : exigerPresent(etat, ev.par);
    var role = passager ? 'vigie' : roleDuPouvoir(etat, ev.par, id);
    if (!role) { refuser('ERR_PAS_TON_POUVOIR'); }
    if (ev.cible && ev.cible === ev.par) { refuser('ERR_POUR_SOI'); }
    var e = etat.effacement, compte12 = e <= 2;
    if (etat.jour.clos && e <= 3) { refuser('ERR_CLOS'); }
    var j = jourSemaine(etat.date), cout = def.cout;
    var ligne = { type: 'pouvoir', par: ev.par, pouvoir: id, role: role, souffle: {} };
    var gain = 0, cible = null;

    /* Vérifications, avant tout débit. */
    if (id === 'dernier_appel' || id === 'ration_chaude' || id === 'veille_prolongee') { cible = cibleValide(etat, ev.par, ev.cible); }
    if (id === 'ration_chaude' && contient(etat.jour.rations, cible.id)) { refuser('ERR_DEJA_SERVI', { prenom: cible.prenom }); }
    if (id === 'veille_prolongee') {
      if (j !== 4 && j !== 5) { refuser('ERR_PAS_LE_JOUR', { contrainte: 'vendredi ou samedi seulement' }); }
      if (contient(etat.jour.veilles, cible.id)) { refuser('ERR_COUCHER'); }
    }
    if (id === 'tous_sur_le_pont') {
      if (etat.jour.tousSurLePont) { refuser('ERR_DEJA_FAIT'); }
      if (presents(etat).length < 2) { refuser('ERR_SEUL_A_BORD'); }
    }
    if (id === 'table_du_coq' && etat.jour.tableDuCoq) { refuser('ERR_DEJA_FAIT'); }
    if (id === 'route_libre') {
      if (e >= 4 || j !== 0 || etat.jour.clos || me.routeLibre) { refuser('ERR_ROUTE_LIBRE'); }
      if (!me.carte) { refuser('ERR_PAS_DE_CARTE'); }
    }
    var cibleLigne = null;
    if (id === 'bien_vu') {
      if (compte12) {
        cibleLigne = ligneN(etat, ev.ligne);
        if (!cibleLigne || cibleLigne.type !== 'manoeuvre' || cibleLigne.statut !== 'faite' || cibleLigne.date !== etat.date) { refuser('ERR_LIGNE'); }
        if (cibleLigne.par === ev.par) { refuser('ERR_POUR_SOI'); }
        if (contient(cibleLigne.marques, 'bien_vu')) { refuser('ERR_DEJA_FAIT'); }
      } else { cible = cibleValide(etat, ev.par, ev.cible); }
    }
    var due = null, aLaPlace = null;
    if (id === 'main_forte') {
      cible = cibleValide(etat, ev.par, ev.cible);
      if (compte12) {
        var dues = manoeuvresDues(etat, cible.id);
        for (var i = 0; i < dues.length; i++) { if (dues[i].manoeuvre === ev.manoeuvre) { due = dues[i]; } }
        if (!due && ev.manoeuvre && !ligneDuJourDe(etat, etat.date, cible.id) && !pavillonAujourdhui(etat, cible.id) &&
            libreAuTableau(etat, ev.manoeuvre) && tailleManoeuvre(ev.manoeuvre) >= rangTaille(cible.taille)) {
          due = { manoeuvre: ev.manoeuvre, genre: 'jour' };
        }
        if (!due) { refuser('ERR_PAS_DUE'); }
        if (tailleManoeuvre(due.manoeuvre) > rangTaille(m.taille)) {
          aLaPlace = ev.aLaPlace;
          if (!aLaPlace || !libreAuTableau(etat, aLaPlace) || tailleManoeuvre(aLaPlace) > rangTaille(m.taille)) { refuser('ERR_MAIN_FORTE'); }
        }
      }
    }
    if (id === 'changement_d_amure') {
      cible = cibleValide(etat, ev.par, ev.cible);
      if (compte12) {
        if (etat.jour.reports.some(function (r) { return r.qui === cible.id && r.manoeuvre === ev.manoeuvre; })) { refuser('ERR_DEJA_REPORTEE'); }
        if (fondDuJour(etat, cible.id) !== ev.manoeuvre || !manoeuvresDues(etat, cible.id).some(function (x) { return x.manoeuvre === ev.manoeuvre && x.genre === 'fond'; })) {
          refuser('ERR_PAS_DUE');
        }
      }
    }
    var echange = null;
    if (id === 'echange_de_quarts') {
      var duo = ev.marins || [], ms = ev.manoeuvres || [];
      if (duo.length !== 2 || duo[0] === duo[1]) { refuser('ERR_CIBLE'); }
      exigerPresent(etat, duo[0]); exigerPresent(etat, duo[1]);
      if (compte12) {
        var f0 = manoeuvresDues(etat, duo[0]).filter(function (x) { return x.genre === 'fond'; })[0];
        var f1 = manoeuvresDues(etat, duo[1]).filter(function (x) { return x.genre === 'fond'; })[0];
        if (!f0 || !f1) { refuser('ERR_PAS_DUE'); }
        if (ms.length === 2 && !((ms[0] === f0.manoeuvre && ms[1] === f1.manoeuvre) || (ms[0] === f1.manoeuvre && ms[1] === f0.manoeuvre))) { refuser('ERR_PAS_DUE'); }
        if (echangeDe(etat, duo[0]) || echangeDe(etat, duo[1])) { refuser('ERR_DEJA_FAIT'); }
        echange = { a: duo[0], b: duo[1], ma: fondOrdinaire(membre(etat, duo[0]), etat.date), mb: fondOrdinaire(membre(etat, duo[1]), etat.date) };
      } else {
        echange = { a: duo[0], b: duo[1], ma: ms[0] || fondOrdinaire(membre(etat, duo[0]), etat.date), mb: ms[1] || fondOrdinaire(membre(etat, duo[1]), etat.date) };
      }
    }

    /* Le coût d'abord (étapes 1 à 3 : Souffle ; étape 4 : un carton ; étape 5 : sur parole). */
    if (!passager) {
      if (e <= 3) { payer(etat, ev.par, cout); ligne.souffle[ev.par] = -cout; }
      else if (e === 4) {
        if (m.cartesPouvoir < 1) { refuser('ERR_CARTONS'); }
        m.cartesPouvoir -= 1; ligne.carton = true;
      } else { ligne.surParole = true; }
    } else { me.declenchee = true; }

    /* Puis l'effet. */
    if (cible) { ligne.cible = cible.id; }
    if (id === 'bien_vu') {
      if (cibleLigne) {
        gain = cibleLigne.milles;
        cibleLigne.milles += gain;
        cibleLigne.marques.push('bien_vu');
        ligne.cible = cibleLigne.par; ligne.ligne = cibleLigne.n; ligne.manoeuvre = cibleLigne.manoeuvre;
        ecrire(etat, ligne);
        crediter(etat, gain);
        return ligne;
      }
      if (e <= 4) { ligne.milles = 5; ecrire(etat, ligne); crediter(etat, 5); return ligne; }
    }
    if (id === 'main_forte' && compte12) {
      var v = valeurDuJour(etat);
      var l2 = { type: 'manoeuvre', par: ev.par, manoeuvre: aLaPlace || due.manoeuvre, genre: 'main_forte', pouvoir: 'main_forte',
        role: role, cible: cible.id, couvre: { qui: cible.id, manoeuvre: due.manoeuvre, genre: due.genre },
        milles: v, souffle: ligne.souffle, marques: ['main_forte_pour:' + cible.id] };
      ecrire(etat, l2);
      crediter(etat, v);
      return l2;
    }
    if (id === 'tous_sur_le_pont') {
      etat.jour.tousSurLePont = true;
      if (e <= 4) { ligne.milles = 10; ecrire(etat, ligne); crediter(etat, 10); return ligne; }
    }
    if (id === 'ration_chaude') {
      etat.jour.rations.push(cible.id);
      if (e <= 4) { ligne.souffle[cible.id] = gagner(etat, cible.id, 2); }
    }
    if (id === 'table_du_coq') { etat.jour.tableDuCoq = true; }
    if (id === 'veille_prolongee') { etat.jour.veilles.push(cible.id); }
    if (id === 'changement_d_amure') {
      ligne.manoeuvre = ev.manoeuvre;
      if (compte12) { etat.jour.reportsDemain.push({ qui: cible.id, manoeuvre: ev.manoeuvre }); }
    }
    if (id === 'echange_de_quarts') {
      etat.jour.echanges.push(echange);
      ligne.marins = [echange.a, echange.b]; ligne.manoeuvres = [echange.ma, echange.mb];
    }
    if (id === 'route_libre') {
      var carte = me.carte;
      retirer(etat.paquet.jouees, carte);
      etat.paquet.pioche.push(carte);
      me.ecartee = carte; me.carte = null; me.jour = null; me.routeLibre = true; me.declenchee = false; me.texteLibre = null;
      ligne.carte = carte;
    }
    return ecrire(etat, ligne);
  };

  /* ---- R10 : permissions, tête-à-tête */
  regles.prendre_permission = function (etat, ev) {
    var def = D.permissions[ev.permission];
    if (!def) { refuser('ERR_INCONNU'); }
    var m = exigerMembre(etat, ev.par);
    exigerNavigation(etat);
    exigerDimanche(etat);
    if (!etat.reglages.permissionsActives) { refuser('ERR_PERMISSIONS'); }
    if (etat.effacement >= 5) { refuser('ERR_ETAPE'); }
    var b = ev.pour ? exigerMembre(etat, ev.pour) : m;
    var j = jourSemaine(etat.date);
    if (def.jours && !contient(def.jours, j)) { refuser('ERR_PAS_LE_JOUR', { contrainte: def.contrainte }); }
    if (def.adulte && !b.adulte) { refuser('ERR_PARENT'); }
    if (def.enfant && b.adulte) { refuser('ERR_ENFANT'); }
    if (def.uneParSemaine && etat.semaine.permissionsPrises.some(function (p) { return p.qui === b.id && p.permission === ev.permission; })) {
      refuser('ERR_UNE_PAR_SEMAINE');
    }
    if (def.coucher && contient(etat.jour.veilles, b.id)) { refuser('ERR_COUCHER'); }
    var le = null;
    if (def.grasseMatinee) {
      le = ev.le || (j === 6 ? etat.date : plusJours(etat.date, 5 - j < 0 ? 0 : 5 - j));
      var jl = jourSemaine(le);
      if ((jl !== 5 && jl !== 6) || !dansLaSemaine(etat, le) || le < etat.date) { refuser('ERR_PAS_LE_JOUR', { contrainte: def.contrainte }); }
      if (blocDeclare(etat, b.id, 'matin', le) || grasseMatinee(etat, b.id, le)) { refuser('ERR_DEJA_FAIT'); }
    }
    if (def.volontaire && (!ev.volontaire || ev.volontaire === b.id || !membre(etat, ev.volontaire))) { refuser('ERR_CIBLE'); }
    payer(etat, m.id, def.cout);
    if (def.coucher) { etat.jour.veilles.push(b.id); }
    if (def.grasseMatinee) { etat.semaine.grassesMatinees.push({ qui: b.id, le: le }); }
    etat.semaine.permissionsPrises.push({ qui: b.id, permission: ev.permission });
    var souffle = {}; souffle[m.id] = -def.cout;
    var l = ecrire(etat, { type: 'permission', par: m.id, permission: ev.permission, pour: ev.pour && ev.pour !== m.id ? ev.pour : null,
      le: le, volontaire: ev.volontaire || null, souffle: souffle });
    if (def.aVoir) { ajouterAVoir(etat, def.aVoir, null); }
    return l;
  };
  regles.tete_a_tete = function (etat, ev) {
    var m = exigerMembre(etat, ev.par), avec = exigerMembre(etat, ev.avec);
    exigerVivant(etat);
    if (m.id === avec.id) { refuser('ERR_CIBLE'); }
    if (m.teteATeteUtilise) { refuser('ERR_TETE_A_TETE'); }
    m.teteATeteUtilise = true;
    return ecrire(etat, { type: 'tete_a_tete', par: m.id, avec: avec.id });
  };

  /* ---- R11 : merci et fanal */
  regles.ecrire_merci = function (etat, ev) {
    var de = exigerMembre(etat, ev.de), a = exigerMembre(etat, ev.a);
    if (de.id === a.id) { refuser('ERR_MERCI_A_SOI'); }
    var texte = (ev.texte || '').trim();
    if (!texte || texte.length > 140) { refuser('ERR_TEXTE'); }
    if (etat.mode === 'carenage') { refuser('ERR_CARENAGE'); }
    if (etat.effacement === 4 || etat.effacement === 5) { exigerDimanche(etat); }
    var jour = ev.jour || etat.date;
    if (jour > etat.date || !dansLaSemaine(etat, jour)) { refuser('ERR_JOUR'); }
    etat.semaine.fanaux[jourSemaine(jour)] = true;
    return ecrire(etat, { type: 'merci', date: jour, par: de.id, a: a.id, texte: texte });
  };

  /* ---- R12 : brèche et réparation */
  function regle(etat, id) {
    for (var i = 0; i < etat.reglement.length; i++) { if (etat.reglement[i].id === id) { return etat.reglement[i]; } }
    return null;
  }
  regles.signaler_breche = function (etat, ev) {
    exigerVivant(etat);
    if (!regle(etat, ev.regle)) { refuser('ERR_REGLE'); }
    var b = { id: 'B' + (etat.breches.length + 1), regle: ev.regle, ouverteLe: etat.date, refermeeLe: null, reparation: null, signeePar: null };
    etat.breches.push(b);
    if (brechesOuvertes(etat).length >= 3) { etat.navire.aLaCape = true; }
    return ecrire(etat, { type: 'breche', breche: b.id, regle: ev.regle });   /* aucun nom : ni auteur, ni signaleur */
  };
  function ajouterAVoir(etat, texte, ligne, plus) {
    var v = { id: 'V' + (etat.aVoir.length + 1), texte: texte, ligne: ligne, ouvertLe: etat.date, decision: null };
    for (var k in (plus || {})) { v[k] = plus[k]; }
    etat.aVoir.push(v);
    return v;
  }
  regles.reparer_breche = function (etat, ev) {
    exigerVivant(etat);
    var b = null;
    etat.breches.forEach(function (x) { if (x.id === ev.breche && !x.refermeeLe) { b = x; } });
    if (!b) { refuser('ERR_BRECHE'); }
    var rep = ev.reparation || b.regle, v = null;
    if (!regle(etat, rep) && rep !== b.regle) { refuser('ERR_REGLE'); }
    if (rep === 'R6' && b.regle !== 'R6') {
      var prop = (ev.proposition || '').trim();
      if (!prop) { refuser('ERR_PROPOSITION'); }
      v = ajouterAVoir(etat, prop, null, { regle: b.regle });
    }
    if (ev.signeePar) { exigerMembre(etat, ev.signeePar); }
    b.refermeeLe = etat.date; b.reparation = rep; b.signeePar = ev.signeePar || null;
    var l = ecrire(etat, { type: 'reparation', breche: b.id, regle: b.regle, reparation: rep, signeePar: b.signeePar, aVoir: v ? v.id : null });
    if (brechesOuvertes(etat).length < 3 && etat.navire.aLaCape) {
      etat.navire.aLaCape = false;
      avancer(etat);
    }
    return l;
  };

  /* ---- R14, R15, R16 : à reprendre, à voir, fausse déclaration */
  regles.dire_a_reprendre = function (etat, ev) {
    exigerMembre(etat, ev.par);
    exigerNavigation(etat);
    var l = ligneN(etat, ev.ligne);
    if (!l || l.type !== 'manoeuvre' || l.statut !== 'faite' || l.date !== etat.date) { refuser('ERR_LIGNE'); }
    if (l.par === ev.par) { refuser('ERR_TA_LIGNE'); }
    if (contient(l.marques, 'bien_vu')) { refuser('ERR_BIEN_VU'); }
    if (etat.jour.clos) { refuser('ERR_CLOS'); }
    debiter(etat, l);
    l.statut = 'a_reprendre';
    if (l.genre === 'initiative') { retirer(etat.jour.initiatives, l.par); }
    return ecrire(etat, { type: 'a_reprendre', par: ev.par, ligne: l.n, manoeuvre: l.manoeuvre });
  };
  regles.marquer_a_voir = function (etat, ev) {
    exigerVivant(etat);
    exigerMembre(etat, ev.par);
    var texte = (ev.texte || '').trim(), l = null;
    if (ev.ligne) {
      l = ligneN(etat, ev.ligne);
      if (!l || contient(l.marques, 'a_voir')) { refuser('ERR_LIGNE'); }
      l.marques.push('a_voir');
      if (!texte) { texte = phraseLigne(etat, l).texte; }
    }
    if (!texte || texte.length > 200) { refuser('ERR_TEXTE'); }
    var v = ajouterAVoir(etat, texte, l ? l.n : null);
    return ecrire(etat, { type: 'a_voir', action: 'marque', par: ev.par, aVoir: v.id, texte: texte });
  };
  function retirerLigne(etat, l, fautif) {
    debiter(etat, l);
    l.statut = 'retiree';
    var m = membre(etat, fautif);
    if (m) { m.navigationAVueJusquAu = plusJours(etat.date, 3); }
  }
  regles.trancher_a_voir = function (etat, ev) {
    exigerCarre(etat);
    var v = null;
    etat.aVoir.forEach(function (x) { if (x.id === ev.aVoir && !x.decision) { v = x; } });
    if (!v || ['maintenu', 'retire', 'adopte', 'rejete'].indexOf(ev.decision) === -1) { refuser('ERR_LIGNE'); }
    v.decision = ev.decision;
    if (ev.decision === 'retire' && v.ligne) {
      var l = ligneN(etat, v.ligne);
      if (l && l.type === 'manoeuvre' && l.statut === 'faite') { retirerLigne(etat, l, l.par); }
    }
    return ecrire(etat, { type: 'a_voir', action: 'tranche', aVoir: v.id, texte: v.texte, decision: ev.decision });
  };
  regles.constater_fausse_declaration = function (etat, ev) {
    exigerNavigation(etat);
    var l = ligneN(etat, ev.ligne);
    if (!l || l.type !== 'manoeuvre' || l.statut !== 'faite') { refuser('ERR_LIGNE'); }
    var juge = etat.semaine.bosco === l.par ? suivantDansLOrdre(etat, l.par) : etat.semaine.bosco;
    if (ev.par !== juge) { refuser('ERR_PAS_LE_BOSCO'); }
    retirerLigne(etat, l, l.par);
    return ecrire(etat, { type: 'fausse', ligne: l.n, manoeuvre: l.manoeuvre, jusquAu: plusJours(etat.date, 3) });
  };
  regles.contresigner = function (etat, ev) {
    exigerNavigation(etat);
    var l = ligneN(etat, ev.ligne);
    if (!l || l.statut !== 'en_attente' || !contient(etat.reglages.contresignataires, ev.par) || l.par === ev.par) { refuser('ERR_CONTRESIGNE'); }
    l.statut = 'faite';
    l.milles = l.millesEnAttente || 0;
    l.contresignePar = ev.par;
    crediter(etat, l.milles);
    return l;
  };

  /* ---- R19, R24 : point du soir, verdict du jour */
  regles.clore_point_du_soir = function (etat, ev) {
    exigerNavigation(etat);
    if (etat.effacement >= 4) { refuser('ERR_ETAPE'); }
    if (etat.jour.clos) { refuser('ERR_CLOS'); }
    if (ev.par !== boscoDuSoir(etat)) { refuser('ERR_PAS_LE_BOSCO'); }
    if (etat.effacement === 3 && !etat.jour.verdict) { refuser('ERR_VERDICT'); }
    var premiere = null;
    if (etat.effacement <= 2) {
      etat.membres.forEach(function (m) {
        if (m.statut === 'mousse' || !estPresent(etat, m.id) || pavillonAujourdhui(etat, m.id)) { return; }
        var f = fondDuJour(etat, m.id);
        if (reporteeDemain(etat, m.id, f) || ligneFaite(etat, etat.date, f, false)) { return; }
        var l = ecrire(etat, { type: 'pas_faite', manoeuvre: f });    /* sans nom de fautif (A14) */
        premiere = premiere || l;
      });
    }
    etat.semaine.pointsDuSoir[jourSemaine(etat.date)] = true;
    etat.jour.clos = true;
    etat.jour.rattrapage = false;
    etat.navire.joursSansPoint = 0;
    return premiere;
  };
  regles.juger_journee = function (etat, ev) {
    exigerNavigation(etat);
    if (etat.effacement !== 3) { refuser('ERR_ETAPE'); }
    if (etat.jour.verdict) { refuser('ERR_DEJA_FAIT'); }
    var bareme = { belle: 10, moyenne: 5, en_panne: 0 };
    if (bareme[ev.verdict] === undefined) { refuser('ERR_INCONNU'); }
    var poids = 0;
    etat.membres.forEach(function (m) { if (estPresent(etat, m.id)) { poids += m.statut === 'mousse' ? 0.5 : 1; } });
    var milles = Math.ceil(bareme[ev.verdict] * poids / 5) * 5;
    if (valeurDuJour(etat) > etat.reglages.milleParManoeuvre) { milles *= 2; }
    etat.jour.verdict = ev.verdict;
    var l = ecrire(etat, { type: 'verdict', verdict: ev.verdict, milles: milles });
    crediter(etat, milles);
    return l;
  };

  /* ---- R18 : escale tenue */
  function escaleDe(etat, point) {
    for (var i = 0; i < etat.escales.length; i++) { if (etat.escales[i].point === point) { return etat.escales[i]; } }
    return null;
  }
  regles.tenir_escale = function (etat, ev) {
    exigerVivant(etat);
    var e = escaleDe(etat, ev.point);
    if (!e || e.tenueLe || !e.prevueLe || etat.date < e.prevueLe) { refuser('ERR_ESCALE'); }
    e.tenueLe = etat.date;
    return ecrire(etat, { type: 'escale', action: 'tenue', point: e.point, choix: e.choix });
  };

  /* ---- R22 : mouillage */
  function leverLAncre(etat, rattrapage) {
    etat.navire.mouillage = null;
    etat.navire.joursSansPoint = 0;
    var d = etat.date, t = etat.traversee;
    var relache = (etat.presence.relaches || []).some(function (r) { return r.du <= d && d <= r.au; }) || (t.arriveeLe && d > t.arriveeLe) || d < t.debut;
    etat.mode = relache ? 'relache' : 'navigation';
    etat.jour.rattrapage = !!rattrapage;
    if (etat.semaine.carre) { etat.semaine.carre.question = false; }
    return ecrire(etat, { type: 'mouillage', action: 'leve', par: null, rattrapage: !!rattrapage });
  }
  regles.lever_l_ancre = function (etat, ev) {
    if (etat.mode !== 'mouillage') { refuser('ERR_PAS_AU_MOUILLAGE'); }
    if (etat.navire.mouillage && etat.navire.mouillage.motif === 'equipage_reduit') { refuser('ERR_MOUILLAGE'); }
    return leverLAncre(etat, ev.rattrapage);
  };
  regles.mettre_au_mouillage = function (etat, ev) {
    exigerNavigation(etat);
    etat.navire.mouillage = { depuis: etat.date, motif: 'volontaire' };
    etat.mode = 'mouillage';
    return ecrire(etat, { type: 'mouillage', action: 'volontaire', par: ev.par || null, depuis: etat.date });
  };
  function alleger(etat) {
    etat.effacement = Math.min(6, etat.effacement + 1);
    if (etat.effacement === 4) { porteurs(etat).forEach(function (m) { m.cartesPouvoir = 3; }); }
    if (etat.effacement === 6) { etat.mode = 'desarme'; }
    return ecrire(etat, { type: 'effacement', etape: etat.effacement });
  }
  regles.repondre_mouillage = function (etat, ev) {
    if (!carreOuvert(etat) || !etat.semaine.carre.question) { refuser('ERR_CARRE_FERME'); }
    if (ev.reponse === 'lever') { return leverLAncre(etat, false); }
    if (ev.reponse === 'alleger') { var l = alleger(etat); if (etat.mode === 'mouillage') { leverLAncre(etat, false); } return l; }
    if (ev.reponse === 'rester') { etat.semaine.carre.question = false; return ecrire(etat, { type: 'mouillage', action: 'rester' }); }
    refuser('ERR_INCONNU');
  };

  /* ---- R23 : le carré */
  regles.ouvrir_carre = function (etat) {
    if (etat.mode === 'desarme' || etat.mode === 'carenage') { exigerVivant(etat); }
    if (carreOuvert(etat)) { return null; }
    var ancien = etat.semaine.carre || {};
    etat.semaine.carre = { ouvert: true, position: !!ancien.position, fonds: ancien.fonds || [], postes: ancien.postes || [],
      etapeJugee: !!ancien.etapeJugee,
      question: etat.mode === 'mouillage' && !!etat.navire.mouillage && etat.navire.mouillage.motif === 'automatique' };
    return null;
  };
  function navigateursPresents(etat) {
    return etat.membres.filter(function (m) { return contient(rolesDe(etat, m.id), 'navigateur') && estPresent(etat, m.id); });
  }
  regles.reporter_position = function (etat, ev) {
    exigerCarre(etat);
    var c = etat.semaine.carre;
    if (c.position) { refuser('ERR_DEJA_FAIT'); }
    var nav = navigateursPresents(etat);
    var autorise = nav.length ? nav.some(function (m) { return m.id === ev.par; }) : ev.par === boscoDuSoir(etat);
    if (!autorise) { refuser('ERR_PAS_LE_NAVIGATEUR'); }
    var p = pointDeLaSemaine(etat, etat.date);
    etat.historique = etat.historique.filter(function (h) { return h.semaine !== p.semaine; });
    etat.historique.push(p);
    c.position = true;
    if (contient(rolesDe(etat, ev.par), 'navigateur')) { etat.jour.devoirs.push(ev.par + ':navigateur'); }
    return ecrire(etat, { type: 'carre', action: 'point', par: ev.par, semaineMilles: p.milles, fanaux: p.fanaux });
  };
  regles.evaluer_postes = function (etat, ev) {
    exigerCarre(etat);
    if (etat.effacement !== 2) { refuser('ERR_ETAPE'); }
    var m = exigerMembre(etat, ev.par), c = etat.semaine.carre, notes = ev.notes || [];
    if (contient(c.postes, m.id)) { refuser('ERR_DEJA_FAIT'); }
    if (notes.length !== 3 || notes.some(function (x) { return [1, 2, 3].indexOf(x) === -1; })) { refuser('ERR_INCONNU'); }
    c.postes.push(m.id);
    var souffle = {}; souffle[m.id] = gagner(etat, m.id, notes[0] + notes[1] + notes[2]);
    return ecrire(etat, { type: 'carre', action: 'postes', par: m.id, notes: notes, souffle: souffle });
  };
  regles.juger_etape = function (etat, ev) {
    exigerCarre(etat);
    if (etat.effacement !== 4) { refuser('ERR_ETAPE'); }
    var c = etat.semaine.carre;
    if (c.etapeJugee) { refuser('ERR_DEJA_FAIT'); }
    c.etapeJugee = true;
    var milles = ev.tenue ? etat.traversee.etape : 0;
    var l = ecrire(etat, { type: 'etape', tenue: !!ev.tenue, milles: milles });
    if (milles) { crediter(etat, milles); }
    return l;
  };
  regles.choisir_fond = function (etat, ev) {
    exigerVivant(etat);
    var m = exigerMembre(etat, ev.par);
    if (!carreOuvert(etat) && jourSemaine(etat.date) !== 0) { refuser('ERR_CARRE_FERME'); }
    var mid = ev.manoeuvre;
    if (!contient(etat.reglages.tableau, mid)) { refuser('ERR_HORS_TABLEAU'); }
    var j = (ev.jour === undefined || ev.jour === null) ? null : +ev.jour;
    for (var i = 0; i < etat.membres.length; i++) {
      var x = etat.membres[i];
      if (x.id === m.id) { continue; }
      var sien = j === null ? x.fond : ((x.fondExceptions || {})[j] || x.fond);
      if (sien === mid) { refuser('ERR_FOND_PRIS', { prenom: x.prenom }); }
    }
    if (tailleManoeuvre(mid) < rangTaille(m.taille) - 1) { refuser('ERR_TAILLE_FOND'); }
    if (j === null) { m.fond = mid; } else { m.fondExceptions[j] = mid; }
    if (etat.semaine.carre && j === null && !contient(etat.semaine.carre.fonds, m.id)) { etat.semaine.carre.fonds.push(m.id); }
    return ecrire(etat, { type: 'carre', action: 'fond', par: m.id, manoeuvre: mid, jour: j });
  };
  regles.proposer_escales = function (etat, ev) {
    exigerCarre(etat);
    var m = exigerMembre(etat, ev.par), c = etat.semaine.carre;
    var estNavigateur = contient(rolesDe(etat, m.id), 'navigateur');
    if (estNavigateur && !c.position && etat.effacement <= 4) { refuser('ERR_DEVOIR'); }
    if (!estNavigateur && m.id !== boscoDuSoir(etat)) { refuser('ERR_PAS_LE_NAVIGATEUR'); }
    var e = escaleDe(etat, ev.point);
    if (!e || e.tenueLe) { refuser('ERR_ESCALE'); }
    var p = ev.propositions || [];
    if (p.length !== 3 || p[0] === p[1] || p[0] === p[2] || p[1] === p[2] || p.some(function (x) { return !D.escales[x]; })) { refuser('ERR_TROIS_PROPOSITIONS'); }
    e.propositions = p.slice();
    return ecrire(etat, { type: 'escale', action: 'propositions', par: m.id, point: e.point, propositions: p.slice() });
  };
  regles.choisir_escale = function (etat, ev) {
    exigerCarre(etat);
    var e = escaleDe(etat, ev.point);
    if (!e || e.tenueLe || !contient(e.propositions, ev.choix)) { refuser('ERR_ESCALE'); }
    e.choix = ev.choix;
    return ecrire(etat, { type: 'escale', action: 'choix', point: e.point, choix: e.choix });
  };
  regles.modifier_reglement = function (etat, ev) {
    exigerCarre(etat, 'ERR_HORS_CARRE');
    var horsR6 = etat.reglement.filter(function (r) { return r.id !== 'R6'; });
    if (ev.action === 'ajouter') {
      var r = ev.regle || {};
      var texte = (r.texte || '').trim();
      if (!texte) { refuser('ERR_TEXTE'); }
      if (horsR6.length >= 6) { refuser('ERR_SIX_REGLES'); }
      var id = r.id, k = 7;
      while (!id || regle(etat, id)) { id = 'R' + (k++); }
      etat.reglement.push({ id: id, texte: texte, qui: r.qui || 'tous', reparation: r.reparation || 'à convenir au carré',
        origine: 'carre', amendements: [], ajouteeLe: etat.date });
      return ecrire(etat, { type: 'reglement', action: 'ajouter', regle: id, texte: texte });
    }
    var cible = regle(etat, typeof ev.regle === 'string' ? ev.regle : (ev.regle || {}).id);
    if (!cible) { refuser('ERR_REGLE'); }
    if (cible.id === 'R6') { refuser('ERR_R6'); }
    if (ev.action === 'amender') {
      var t = (ev.texte || '').trim();
      if (!t) { refuser('ERR_TEXTE'); }
      cible.amendements.push({ date: etat.date, texte: t });
      return ecrire(etat, { type: 'reglement', action: 'amender', regle: cible.id, texte: t });
    }
    if (ev.action === 'retirer') {
      etat.reglement = etat.reglement.filter(function (x) { return x.id !== cible.id; });
      return ecrire(etat, { type: 'reglement', action: 'retirer', regle: cible.id, texte: cible.texte });
    }
    refuser('ERR_INCONNU');
  };
  regles.cocher_defi = function (etat) {
    exigerCarre(etat);
    if (!etat.traversee.defi || etat.traversee.defi.tenu) { refuser('ERR_DEJA_FAIT'); }
    etat.traversee.defi.tenu = true;
    return ecrire(etat, { type: 'carre', action: 'defi', defi: etat.traversee.defi.id });
  };
  regles.cocher_cap = function (etat, ev) {
    exigerCarre(etat);
    var m = exigerMembre(etat, ev.par);
    if (!m.capPersonnel || m.capPersonnel.tenu) { refuser('ERR_DEJA_FAIT'); }
    m.capPersonnel.tenu = true;
    return ecrire(etat, { type: 'carre', action: 'cap', par: m.id, cap: m.capPersonnel.id });
  };
  regles.passer_le_sifflet = function (etat) {
    exigerCarre(etat);
    etat.semaine.carreTenu = true;
    etat.semaine.carre.ouvert = false;
    return ecrire(etat, { type: 'carre', action: 'sifflet', par: etat.semaine.bosco, a: bosco(etat, numeroSemaine(etat) + 1) });
  };
  regles.alleger = function (etat) {
    exigerCarre(etat);
    if (etat.effacement >= 5) { refuser('ERR_ETAPE'); }
    return alleger(etat);
  };

  /* ---- R25 : brevet ; R02 : absence ; sablier simulé ; rôle vacant */
  regles.remettre_brevet = function (etat, ev) {
    var a = exigerMembre(etat, ev.a), par = ev.par ? exigerMembre(etat, ev.par) : null;
    if (a.adulte || age(a.naissance, etat.date) < 11 || (par && !par.adulte)) { refuser('ERR_BREVET'); }
    if (a.brevetOfficier) { refuser('ERR_DEJA_FAIT'); }
    a.brevetOfficier = true;
    return ecrire(etat, { type: 'brevet', par: ev.par || null, a: a.id });
  };
  regles.declarer_absence = function (etat, ev) {
    exigerMembre(etat, ev.qui);
    if (!ev.du || !ev.au || ev.au < ev.du) { refuser('ERR_JOUR'); }
    etat.presence.exceptions.push({ qui: ev.qui, du: ev.du, au: ev.au });
    return ecrire(etat, { type: 'absence', par: ev.qui, du: ev.du, au: ev.au });
  };
  /* Le tableau des manœuvres se règle à l'Armement (5.8). Une manœuvre de fond en cours ne se retire pas. */
  regles.regler_tableau = function (etat, ev) {
    exigerVivant(etat);
    var mid = ev.manoeuvre;
    if (!D.manoeuvres[mid]) { refuser('ERR_INCONNU'); }
    var dedans = contient(etat.reglages.tableau, mid);
    if (ev.actif && !dedans) {
      etat.reglages.tableau.push(mid);
      etat.reglages.tableau.sort();
    } else if (!ev.actif && dedans) {
      etat.membres.forEach(function (m) { if (m.fond === mid) { refuser('ERR_FOND_TENU', { prenom: m.prenom }); } });
      retirer(etat.reglages.tableau, mid);
    }
    return null;
  };
  regles.lancer_sablier = function (etat, ev) {
    exigerMembre(etat, ev.par);
    var weekend = jourSemaine(etat.date) >= 5;
    etat.jour.sabliers[ev.par] = { ecoule: 0, du: ev.minutes || (weekend ? etat.reglages.console.weekend : etat.reglages.console.semaine), enCours: true };
    return null;
  };
  regles.arreter_sablier = function (etat, ev) {
    var s = etat.jour.sabliers[ev.par];
    if (!s) { refuser('ERR_LIGNE'); }
    s.ecoule = Math.max(0, +ev.minutes || 0);
    s.enCours = false;
    return null;
  };
  regles.choisir_role_vacant = function (etat, ev) {
    if (ev.par !== etat.semaine.bosco) { refuser('ERR_PAS_LE_BOSCO'); }
    var b = membre(etat, ev.par);
    if (!b || b.statut !== 'marin' || !contient(rolesVacants(etat), ev.role)) { refuser('ERR_PAS_TON_POUVOIR'); }
    etat.semaine.roleVacant = ev.role;
    return ecrire(etat, { type: 'role_vacant', par: ev.par, role: ev.role });
  };

  /* ---- R26, R27 : effacement, embarquement, fin de saison */
  function embarquerInterne(etat, ev, sansControle) {
    var precedente = etat.traversee;
    var ids = [], choix = ev.roles || {};
    etat.membres.forEach(function (m) { if (choix[m.id]) { ids.push(m.id); } });
    repartirRoles(ids, choix, null);
    if (!sansControle) {
      etat.membres.forEach(function (m) {
        var nouveaux = choix[m.id] ? (Array.isArray(choix[m.id]) ? choix[m.id] : [choix[m.id]]) : [];
        if (ids.length > 2 && nouveaux.some(function (r) { return contient(rolesChoisis(m), r); })) { refuser('ERR_ROLE'); }
      });
    }
    if (ev.galonsAvant) {
      porteurs(etat).forEach(function (m) {
        rolesChoisis(m).forEach(function (r) {
          if (!m.galons.some(function (g) { return g.traversee === precedente.numero; })) { m.galons.push({ role: r, traversee: precedente.numero }); }
        });
      });
    }
    if (precedente.defi) {
      etat.defisPasses = (etat.defisPasses || []).filter(function (d) { return d.traversee !== precedente.numero; });
      etat.defisPasses.push({ id: precedente.defi.id, traversee: precedente.numero, tenu: precedente.defi.tenu });
    }
    etat.membres.forEach(function (m) {
      m.role = choix[m.id] || null;
      m.teteATeteUtilise = false;
      if (ev.caps && ev.caps[m.id]) { m.capPersonnel = { id: ev.caps[m.id], tenu: false }; }
    });
    var etape = calculerEtape(etat.membres, etat.presence, etat.reglages);
    var debut = ev.debut || plusJours(lundiDe(etat.date), 7);
    etat.traversee = construireTraversee(ev.traversee, etape, etat.navire.cumul, debut, precedente.ordreChoix.slice().reverse(), ev.defi || null);
    etat.escales = etat.traversee.route.slice(1).map(function (p, i, tous) {
      return { point: p.id, propositions: [], choix: i === tous.length - 1 ? 'E10' : null, atteinteLe: null, prevueLe: null, tenueLe: null };
    });
    var pioche = ev.pioche ? ev.pioche.slice() : D.paquetDefaut.slice();
    (ev.cartesEcrites || []).slice(0, 4).forEach(function (c, i) { pioche[i] = c; });
    etat.paquet = { pioche: pioche, jouees: [] };
    etat.effacement = Math.max(etat.effacement, Math.min(5, ev.traversee));
    if (etat.mode === 'carenage' || etat.date < debut) { etat.mode = 'relache'; }
    etat.navire.mouillage = null; etat.navire.aLaCape = brechesOuvertes(etat).length >= 3; etat.navire.position = etat.navire.cumul;
    etat.navire.joursSansPoint = 0;
    etat.semaine.roleVacant = roleVacantPourLeBosco(etat, etat.semaine.bosco);
    return ecrire(etat, { type: 'embarquement', traversee: ev.traversee });
  }
  regles.embarquer = function (etat, ev) {
    if (etat.mode === 'desarme') { refuser('ERR_DESARME'); }
    if (!D.routes[ev.traversee]) { refuser('ERR_INCONNU'); }
    return embarquerInterne(etat, ev, false);
  };
  regles.ouvrir_carenage = function (etat) {
    if (etat.mode === 'desarme') { refuser('ERR_DESARME'); }
    etat.mode = 'carenage';
    return ecrire(etat, { type: 'carenage' });
  };
  regles.desarmer = function (etat, ev) {
    exigerCarre(etat);
    etat.effacement = 6;
    etat.mode = 'desarme';
    etat.desarmement = { date: etat.date, garde: (ev.garde || []).slice(), abandonne: (ev.abandonne || []).slice() };
    etat.semaine.carre.ouvert = false;
    etat.semaine.carreTenu = true;
    return ecrire(etat, { type: 'desarmement' });
  };
  regles.imprimer_livre = function (etat) {
    etat.livreImprime = true;
    etat.livreImprimeLe = etat.date;
    return ecrire(etat, { type: 'imprime' });
  };

  /* ================================================================== Interface du moteur */
  function appliquer(etat, evenement) {
    var regleDuType = regles[evenement && evenement.type];
    if (!regleDuType) {
      return { etat: etat, ligne: null, erreur: { code: 'ERR_INCONNU', message: messageDe('ERR_INCONNU') } };
    }
    var copie = cloner(etat);
    try {
      var ligne = regleDuType(copie, evenement) || null;
      return { etat: copie, ligne: ligne, erreur: null };
    } catch (x) {
      if (x instanceof Refus) {
        return { etat: etat, ligne: null, erreur: { code: x.code, message: messageDe(x.code, x.vars) } };
      }
      throw x;
    }
  }
  function rejouer(etat, evenements) {
    for (var i = 0; i < evenements.length; i++) {
      var r = appliquer(etat, evenements[i]);
      if (r.erreur) { return { etat: etat, erreur: r.erreur, index: i }; }
      etat = r.etat;
    }
    return { etat: etat, erreur: null, index: evenements.length };
  }
  function peut(etat, evenement) { return appliquer(etat, evenement).erreur; }

  /* ================================================================== 4.4 Ce que l'on affiche */
  function vue(etat) {
    var t = etat.traversee, nav = etat.navire, e = etat.effacement;
    var pos = positionSurRoute(t, nav.position);
    var ouvertes = brechesOuvertes(etat);
    var v = {
      cumulTraversee: nav.position - t.departCumul,
      totalTraversee: (t.route.length - 1) * t.etape,
      resteAvantEscale: pos.resteAvant,
      prochaineEscale: pos.prochaine,
      segment: pos.segment, fraction: pos.fraction,
      enAttenteALaCape: nav.cumul - nav.position,
      etapeSurSix: Math.min(t.route.length - 1, pos.segment + 1),
      arrivee: !!t.arriveeLe,
      fanaux: etat.semaine.fanaux.filter(Boolean).length,
      brechesOuvertes: ouvertes,
      pavillonsHisses: etat.membres.filter(function (m) { return pavillonAujourdhui(etat, m.id); }).map(function (m) { return m.id; }),
      pavillonDisponible: {}, blocsDus: {}, quart: {}, privileges: {}, roles: {}, presents: presents(etat),
      escaleDuSoir: null, questionMouillage: !!(etat.semaine.carre && etat.semaine.carre.ouvert && etat.semaine.carre.question),
      carreOuvert: carreOuvert(etat), pointDuSoirClos: !!etat.jour.clos,
      bosco: etat.semaine.bosco, boscoDuSoir: boscoDuSoir(etat), prochainBosco: bosco(etat, numeroSemaine(etat) + 1),
      roleVacantAChoisir: false, valeurDuJour: valeurDuJour(etat), tabletteDort: (e === 4 || e === 5) && jourSemaine(etat.date) !== 6 && etat.mode !== 'carenage',
      sabliers: {}, semaineSurSix: null, positionEstimee: null
    };
    etat.escales.forEach(function (x) { if (!v.escaleDuSoir && x.prevueLe && !x.tenueLe && x.prevueLe <= etat.date) { v.escaleDuSoir = x; } });
    var bo = membre(etat, etat.semaine.bosco);
    v.roleVacantAChoisir = !etat.semaine.roleVacant && !!bo && bo.statut === 'marin' && rolesChoisis(bo).length > 0 && rolesVacants(etat).length > 1;
    if (e >= 5) {
      var k = Math.floor((versJour(etat.date) - versJour(t.debut)) / 7) + 1;
      v.semaineSurSix = Math.max(1, Math.min(t.route.length - 1, k));
      v.positionEstimee = t.route[v.semaineSurSix];
    }
    etat.membres.forEach(function (m) {
      var id = m.id, la = estPresent(etat, id);
      v.roles[id] = rolesDe(etat, id);
      v.pavillonDisponible[id] = !etat.semaine.pavillons[id];
      v.privileges[id] = v.roles[id].map(function (r) {
        var fait = contient(etat.jour.devoirs, id + ':' + r);
        return { role: r, devoirFait: fait, enVigueur: fait, rythme: D.roles[r].rythme };
      });
      /* Les blocs de poste */
      v.blocsDus[id] = e >= 3 ? [] : m.blocs.map(function (b) {
        var etatBloc = 'a_tenir';
        if (e === 2) { etatBloc = 'evalue_au_carre'; }
        else if (contient(etat.jour.blocs[id], b.id)) {
          var plafond = lignesDu(etat, etat.date).some(function (l) { return l.type === 'bloc' && l.par === id && l.bloc === b.id && l.statut === 'faite' && contient(l.marques, 'plafond'); });
          etatBloc = plafond ? 'tenu_plafond' : 'tenu';
        } else if (!blocDu(etat, m, b, etat.date)) { etatBloc = 'pas_du'; }
        return { id: b.id, nom: b.nom, gestes: b.gestes, etat: etatBloc };
      });
      /* Le quart */
      var q = { present: la, pavillon: pavillonAujourdhui(etat, id), fond: null, jour: null, reports: [], initiative: null, compte: e <= 2 };
      var f = fondDuJour(etat, id), lf = ligneFaite(etat, etat.date, f, false), avec = echangeDe(etat, id);
      var ef = 'a_faire';
      if (!la) { ef = 'absent'; }
      else if (lf) { ef = lf.par === id ? 'faite' : (lf.couvre && lf.couvre.qui === id ? 'main_forte' : 'prise'); }
      else if (reporteeDemain(etat, id, f)) { ef = 'reportee'; }
      else if (q.pavillon || contient(etat.jour.laissees, id)) { ef = 'orpheline'; }
      else if (lignesDu(etat, etat.date).some(function (l) { return l.type === 'manoeuvre' && l.manoeuvre === f && l.statut === 'a_reprendre' && l.par === id; })) { ef = 'a_reprendre'; }
      q.fond = { manoeuvre: f, etat: ef, ligne: lf ? lf.n : null, par: lf ? lf.par : null, echangeAvec: avec, laissee: contient(etat.jour.laissees, id) };
      var lj = ligneDuJourDe(etat, etat.date, id);
      var repris = lignesDu(etat, etat.date).filter(function (l) { return l.type === 'manoeuvre' && l.genre === 'jour' && l.par === id && l.statut === 'a_reprendre'; });
      q.jour = { manoeuvre: lj ? (lj.couvre ? lj.couvre.manoeuvre : lj.manoeuvre) : (repris.length ? repris[repris.length - 1].manoeuvre : null),
        etat: !la ? 'absent' : (lj ? 'faite' : (q.pavillon ? 'pavillon' : (repris.length ? 'a_reprendre' : 'a_faire'))), ligne: lj ? lj.n : null };
      etat.jour.reports.forEach(function (r) {
        if (r.qui !== id) { return; }
        var lr = ligneFaite(etat, etat.date, r.manoeuvre, true);
        q.reports.push({ manoeuvre: r.manoeuvre, etat: lr ? 'faite' : 'a_faire', ligne: lr ? lr.n : null });
      });
      var li = null;
      lignesDu(etat, etat.date).forEach(function (l) { if (l.type === 'manoeuvre' && l.genre === 'initiative' && l.par === id && compte(l)) { li = l; } });
      q.initiative = { enfant: !m.adulte, faite: !!li && !m.adulte, ligne: li ? li.n : null };
      v.quart[id] = q;
      var s = etat.jour.sabliers[id];
      if (s) { v.sabliers[id] = { ecoule: s.ecoule, du: s.du, enCours: !!s.enCours, depassement: Math.max(0, s.ecoule - s.du) }; }
    });
    return v;
  }

  /* ================================================================== 9.13 Les phrases du Livre */
  function prenom(etat, id) {
    if (id === 'passager') { return 'Le passager'; }
    var m = membre(etat, id);
    return m ? m.prenom : '—';
  }
  function minuscule(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function majuscule(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function accorder(mot, accord) {
    if (accord === 'f') { return mot + 'e'; }
    if (accord === 'mp') { return mot + 's'; }
    if (accord === 'fp') { return mot + 'es'; }
    return mot;
  }
  function dateCourte(d) { var p = d.split('-'); return (+p[2] === 1 ? '1er' : +p[2]) + ' ' + D.moisCourts[+p[1] - 1]; }
  function dateLongue(d, sansJour) {
    var p = d.split('-');
    return (sansJour ? '' : D.joursLongs[jourSemaine(d)] + ' ') + (+p[2] === 1 ? '1er' : +p[2]) + ' ' + D.moisLongs[+p[1] - 1];
  }
  function nomDuPoint(etat, id) {
    var nom = null;
    for (var k in D.routes) { D.routes[k].points.forEach(function (p) { if (p.id === id && !nom) { nom = p.nom; } }); }
    etat.traversee.route.forEach(function (p) { if (p.id === id) { nom = p.nom; } });
    return nom || id;
  }
  function effetSouffle(etat, l, pour) {
    var morceaux = [];
    for (var id in (l.souffle || {})) {
      var n = l.souffle[id];
      if (id === l.par || id === pour) {
        if (n < 0) { morceaux.push('\u2212' + (-n) + ' Souffle'); }
        else if (n > 0 && id === l.par) { morceaux.push('+' + n + ' Souffle'); }
      } else if (n > 0) { morceaux.push('+' + n + ' Souffle pour ' + prenom(etat, id)); }
      else if (n === 0) { morceaux.push('Souffle de ' + prenom(etat, id) + ' au plafond'); }
    }
    return morceaux;
  }
  function phraseLigne(etat, l) {
    var P = function (id) { return prenom(etat, id); };
    var M = l.manoeuvre ? D.manoeuvres[l.manoeuvre] : null;
    var texte = '', effet = [], picto = l.type;
    switch (l.type) {
      case 'bloc':
        var m = membre(etat, l.par), b = m ? blocDe(m, l.bloc) : null;
        texte = P(l.par) + ' a tenu son ' + (b ? minuscule(b.nom) : 'poste') + '.';
        effet.push(contient(l.marques, 'plafond') ? 'Souffle au plafond.' : '+1 Souffle');
        picto = 'souffle';
        break;
      case 'manoeuvre':
        if (l.genre === 'main_forte') {
          texte = P(l.par) + ', Gabier, prête main-forte à ' + P(l.cible) + ' : ' + D.manoeuvres[l.couvre.manoeuvre].court + '.';
          if (l.couvre.manoeuvre !== l.manoeuvre) { texte += ' À sa mesure, ' + P(l.par) + ' ' + M.phrase + ' ; cela compte pour ' + P(l.cible) + '.'; }
          effet = effetSouffle(etat, l);
        } else if (contient(l.marques, 'orpheline')) {
          texte = P(l.par) + ' a pris ' + M.court + ' ' + accorder('orphelin', M.accord) + '.';
        } else if (!M) { texte = P(l.par) + ' : «\u00a0' + l.texte + '\u00a0»'; }
        else {
          texte = P(l.par) + ' ' + M.phrase + (l.genre === 'initiative' ? ' — une initiative.' : (l.genre === 'report' ? ' — reporté d\u2019hier.' : '.'));
        }
        if (l.statut === 'a_reprendre') { effet = ['à reprendre']; }
        else if (l.statut === 'annulee') { effet = ['annulée']; }
        else if (l.statut === 'retiree') { effet = ['retirée : ce n\u2019était pas fait']; }
        else if (l.statut === 'en_attente') { effet = ['en attente de contresignature']; }
        else if (contient(l.marques, 'bien_vu')) { effet.push('bien vu, ' + l.milles + ' milles'); }
        else if (contient(l.marques, 'sans_mille')) { effet.push('sans mille'); }
        else if (l.milles) { effet.push('+' + l.milles + ' milles' + (l.genre === 'fond' || l.genre === 'jour' ? ' pour le bateau' : '')); }
        if (l.contresignePar) { effet.push('contresigné par ' + P(l.contresignePar)); }
        picto = l.genre === 'initiative' ? 'initiative' : 'mille';
        break;
      case 'pas_faite': texte = M.pasFaite; break;
      case 'pavillon':
        texte = l.infirmerie ? P(l.par) + ' est à l\u2019infirmerie : pavillon gris, sans le compter.' : P(l.par) + ' hisse le pavillon gris. Aucun reproche.';
        break;
      case 'pouvoir':
        var pv = D.pouvoirs[l.pouvoir];
        texte = P(l.par) + (l.par === 'passager' ? '' : ', ' + D.roles[l.role].nom + ',') + ' lance ' + pv.nom;
        if (l.pouvoir === 'echange_de_quarts' && l.marins) {
          texte += ' : ' + P(l.marins[0]) + ' et ' + P(l.marins[1]) + ' permutent ' + D.manoeuvres[l.manoeuvres[0]].court + ' et ' + D.manoeuvres[l.manoeuvres[1]].court;
        } else if (l.cible) { texte += ' pour ' + P(l.cible); }
        if (l.pouvoir === 'changement_d_amure' && M) { texte += ' : ' + M.court + ', à demain'; }
        if (l.pouvoir === 'route_libre' && l.carte) { texte += ' : ' + D.meteo[l.carte].nom + ' est écartée'; }
        texte += '.';
        effet = effetSouffle(etat, l, l.cible);
        if (l.carton) { effet.push('un carton'); }
        if (l.surParole) { effet.push('sur parole'); }
        if (l.milles) { effet.push('+' + l.milles + ' milles'); }
        break;
      case 'permission':
        var pm = D.permissions[l.permission];
        texte = l.pour ? P(l.par) + ' offre à ' + P(l.pour) + ' : ' + minuscule(pm.nom) + '.' : P(l.par) + ' prend : ' + minuscule(pm.nom) + '.';
        if (l.le) { texte += ' Pour ' + dateLongue(l.le) + '.'; }
        effet = effetSouffle(etat, l);
        break;
      case 'merci': texte = 'Merci à ' + P(l.a) + ' : «\u00a0' + l.texte + '\u00a0» — ' + P(l.par); break;
      case 'breche':
        var rg = regle(etat, l.regle) || D.regles[l.regle];
        texte = 'Une brèche : ' + minuscule(rg ? rg.texte : 'une règle du bord') + '.';
        break;
      case 'reparation':
        var rr = regle(etat, l.reparation) || D.regles[l.reparation];
        texte = 'Brèche refermée : ' + (rr ? rr.reparation : 'réparée') + '.' + (l.signeePar ? ' — ' + P(l.signeePar) : '');
        break;
      case 'a_reprendre': texte = 'À reprendre : ' + (M ? M.court : 'une manœuvre') + '.'; break;
      case 'a_voir':
        if (l.action === 'tranche') {
          texte = 'Au carré — ' + { maintenu: 'maintenu', retire: 'retiré', adopte: 'adopté', rejete: 'rejeté' }[l.decision] + ' : ' + l.texte;
        } else { texte = 'À voir au carré : ' + l.texte; }
        break;
      case 'meteo':
        var c = D.meteo[l.carte];
        if (l.action === 'tiree') { texte = (l.pourLaSemaineSuivante ? 'Carte Météo de la semaine qui vient : ' : 'Carte Météo : ') + c.nom + '. ' + c.texte; }
        else if (l.action === 'ecartee') { texte = 'Carte écartée : ' + c.nom + '.'; }
        else if (l.action === 'signal') { texte = c.nom + ' : tous sur un chantier, cinq minutes.'; effet.push('+' + l.milles + ' milles'); }
        else if (l.action === 'derive') { texte = 'Pétole : pas de quart, le bateau dérive seul.'; effet.push('+' + l.milles + ' milles'); }
        else { texte = 'Carte blanche : ' + l.texte; }
        break;
      case 'escale':
        var lieu = nomDuPoint(etat, l.point);
        if (l.action === 'en_vue') {
          texte = majuscule(lieu) + (/^îles|^Hébrides|^Féroé/.test(lieu) ? ' sont en vue. ' : ' est en vue. ') +
            (l.prevueLe === l.date ? 'Escale ce soir.' : 'Escale ' + D.joursLongs[jourSemaine(l.prevueLe)] + '.');
        } else if (l.action === 'arrivee') {
          texte = majuscule(lieu) + '. Traversée bouclée.' + (l.prevueLe ? ' Grande escale ' + dateLongue(l.prevueLe) + '.' : '');
        } else if (l.action === 'tenue') { texte = 'Escale tenue' + (l.choix && D.escales[l.choix] ? ' : ' + minuscule(D.escales[l.choix]) + '.' : ' : ' + lieu + '.'); }
        else if (l.action === 'propositions') {
          texte = 'Pour ' + lieu + ', ' + P(l.par) + ' propose : ' + l.propositions.map(function (x) { return minuscule(D.escales[x]); }).join(' ; ') + '.';
        } else { texte = 'Escale de ' + lieu + ' : ' + minuscule(D.escales[l.choix]) + '.'; }
        break;
      case 'carre':
        if (l.action === 'point') { texte = 'Le point : ' + nombre(l.semaineMilles) + ' milles cette semaine, ' + l.fanaux + (l.fanaux > 1 ? ' fanaux.' : ' fanal.'); }
        else if (l.action === 'sifflet') { texte = P(l.par) + ' passe le sifflet à ' + P(l.a) + '.'; }
        else if (l.action === 'fond') {
          texte = 'Manœuvre de fond de ' + P(l.par) + (l.jour !== null && l.jour !== undefined ? ', le ' + D.joursLongs[l.jour] : '') + ' : ' + minuscule(M.nom) + '.';
        } else if (l.action === 'postes') {
          texte = P(l.par) + ' cote son poste : ' + l.notes.map(function (x) { return { 3: 'tenu', 2: 'à moitié', 1: 'pas tenu' }[x]; }).join(', ') + '.';
          effet = effetSouffle(etat, l);
        } else if (l.action === 'defi') { texte = 'Défi de traversée tenu : ' + minuscule(D.defis[l.defi]) + '.'; }
        else if (l.action === 'cap') { texte = 'Cap personnel de ' + P(l.par) + ' tenu : ' + minuscule(D.caps[l.cap]) + '.'; }
        break;
      case 'mouillage':
        if (l.action === 'leve') { texte = 'On lève l\u2019ancre.'; }
        else if (l.action === 'rester') { texte = 'On reste au port. La question reviendra dimanche.'; }
        else { texte = 'Au mouillage. Rien n\u2019est perdu.'; }
        break;
      case 'taille': texte = P(l.par) + ' a ' + l.age + ' ans : taille ' + l.taille + '.'; break;
      case 'verdict':
        texte = l.verdict === 'belle' ? 'Belle journée.' : (l.verdict === 'moyenne' ? 'Journée moyenne.' : 'En panne aujourd\u2019hui. Demain est un autre jour.');
        if (l.milles) { effet.push('+' + l.milles + ' milles'); }
        break;
      case 'solde': texte = 'Milles acquis auparavant : ' + nombre(l.milles) + '.'; break;
      case 'etape': texte = l.tenue ? 'Étape tenue.' : 'Étape pas encore tenue. Rien n\u2019est retiré.'; if (l.milles) { effet.push('+' + nombre(l.milles) + ' milles'); } break;
      case 'semaine': texte = 'Semaine ' + l.numero + '. ' + P(l.bosco) + ' est Bosco.'; break;
      case 'devoir': texte = P(l.par) + ', ' + D.roles[l.role].nom + ', a fait son devoir : ' + D.roles[l.role].devoir + '.'; break;
      case 'brevet': texte = P(l.a) + ' reçoit son brevet d\u2019officier.'; break;
      case 'tete_a_tete': texte = 'Tête-à-tête : ' + P(l.par) + ' et ' + P(l.avec) + ', trente minutes.'; break;
      case 'absence': texte = P(l.par) + ' sera en déplacement du ' + dateCourte(l.du) + ' au ' + dateCourte(l.au) + '.'; break;
      case 'reglement':
        texte = { ajouter: 'Règle votée : ', amender: 'Règle amendée : ', retirer: 'Règle retirée : ' }[l.action] + minuscule(l.texte) + (/[.!?]$/.test(l.texte) ? '' : '.');
        break;
      case 'fausse': texte = 'Ce n\u2019était pas fait : ' + (M ? M.court : 'une manœuvre') + '. Ses milles sont retirés ; navigation à vue jusqu\u2019au ' + dateCourte(l.jusquAu) + '.'; break;
      case 'effacement': texte = 'On allège : étape ' + l.etape + ' — ' + minuscule(D.effacement[l.etape].nom) + '.'; break;
      case 'embarquement': texte = 'Embarquement : traversée ' + l.traversee + ', «\u00a0' + D.routes[l.traversee].nom + '\u00a0», de ' + D.routes[l.traversee].de + ' à ' + D.routes[l.traversee].a + '.'; break;
      case 'carenage': texte = 'Grand carénage. Aucun jeu jusqu\u2019en septembre.'; break;
      case 'desarmement': texte = etat.bateau.nom + ' est désarmé.'; break;
      case 'imprime': texte = 'Le Livre de bord est imprimé.'; break;
      case 'role_vacant': texte = P(l.par) + ', Bosco, tient aussi le rôle de ' + D.roles[l.role].nom + ' cette semaine.'; break;
      default: texte = '';
    }
    return { texte: texte, effet: effet.join(' · '), picto: picto };
  }

  /* ================================================================== États de saut et mode Récit */
  function fusionner(base, correctif) {
    if (correctif === null || typeof correctif !== 'object' || Array.isArray(correctif)) { return cloner(correctif); }
    var r = (base && typeof base === 'object' && !Array.isArray(base)) ? base : {};
    for (var k in correctif) { r[k] = fusionner(r[k], correctif[k]); }
    return r;
  }
  function appliquerCorrectif(etat, c) {
    if (c.embarque) { embarquerInterne(etat, c.embarque, true); }
    var corps = cloner(c.etat);
    var parMarin = corps.membres || {}, journal = corps.journal || null, semaine = corps.semaine || null, jour = corps.jour || null;
    delete corps.membres; delete corps.journal; delete corps.semaine; delete corps.jour;
    fusionner(etat, corps);
    /* La semaine et le jour d'un correctif remplacent les précédents : rien ne traîne d'un saut à l'autre. */
    if (semaine) { etat.semaine = fusionner(semaineNeuve(semaine.numero, semaine.lundi, semaine.bosco, semaine.roleVacant), semaine); }
    if (jour) { etat.jour = fusionner(jourNeuf(), jour); }
    etat.membres.forEach(function (m) { if (parMarin[m.id]) { fusionner(m, parMarin[m.id]); } m.taille = tailleSelonAge(m, etat.date); });
    if (journal) {
      var detail = 0, premiere = etat.date;
      journal.forEach(function (l) { detail += l.milles || 0; if (l.date < premiere) { premiere = l.date; } });
      etat.journal = [];
      etat.prochainNumero = 1;
      ecrire(etat, { type: 'solde', date: premiere, milles: etat.navire.cumul - detail });
      journal.slice().sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : 0); })
        .forEach(function (l) { ecrire(etat, cloner(l)); });
    }
    return etat;
  }
  function resoudre(etat, ev) {
    var e = cloner(ev);
    if (typeof e.ligne === 'string' && e.ligne.charAt(0) === '@') {
      var mid = e.ligne.slice(1), trouve = null;
      lignesDu(etat, etat.date).forEach(function (l) { if (l.type === 'manoeuvre' && l.manoeuvre === mid) { trouve = l; } });
      e.ligne = trouve ? trouve.n : -1;
    }
    return e;
  }
  function jouerPas(etat, pas) {
    for (var i = 0; i < pas.evenements.length; i++) {
      var r = appliquer(etat, resoudre(etat, pas.evenements[i]));
      if (r.erreur) { return { etat: etat, erreur: { pas: pas.n, index: i, evenement: pas.evenements[i], code: r.erreur.code, message: r.erreur.message } }; }
      etat = r.etat;
    }
    return { etat: etat, erreur: null };
  }
  var memoire = { pas: {}, sauts: {} };
  function etatDeSaut(nom) {
    if (!memoire.sauts[nom]) {
      var etat = cloner(etatDuPas(20).etat);
      var trouve = false;
      for (var i = 0; i < D.correctifs.length && !trouve; i++) {
        appliquerCorrectif(etat, D.correctifs[i]);
        trouve = D.correctifs[i].nom === nom;
      }
      if (!trouve) { throw new Error('État de saut inconnu : ' + nom); }
      memoire.sauts[nom] = etat;
    }
    return cloner(memoire.sauts[nom]);
  }
  /* L'état à la fin du pas n du Récit (les événements du pas appliqués). */
  function etatDuPas(n) {
    if (memoire.pas[n]) { return { etat: cloner(memoire.pas[n].etat), erreur: memoire.pas[n].erreur }; }
    var pas = D.recit[n - 1], base;
    if (!pas) { throw new Error('Pas inconnu : ' + n); }
    if (pas.charge) { base = etatDeSaut(pas.charge); }
    else if (n === 1) { base = creerEtat(D.familles.morel); }
    else { base = etatDuPas(n - 1).etat; }
    var r = jouerPas(base, pas);
    memoire.pas[n] = { etat: r.etat, erreur: r.erreur };
    return { etat: cloner(r.etat), erreur: r.erreur };
  }
  /* L'état juste avant les événements du pas n (pour « Avant les événements : … »). */
  function etatAvantLePas(n) {
    var pas = D.recit[n - 1];
    if (pas.charge) { return etatDeSaut(pas.charge); }
    return n === 1 ? creerEtat(D.familles.morel) : etatDuPas(n - 1).etat;
  }

  var FQ = {
    creerEtat: creerEtat, appliquer: appliquer, rejouer: rejouer, peut: peut, vue: vue,
    calculerEtape: calculerEtape, joursDeMarin: joursDeMarin, bosco: bosco, rolesDe: rolesDe,
    repartirRoles: repartirRoles, positionSurRoute: positionSurRoute, manoeuvresDuJour: manoeuvresDuJour,
    /* lecture */
    membre: membre, estPresent: estPresent, presents: presents, ordreBosco: ordreBosco, boscoDuSoir: boscoDuSoir,
    numeroSemaine: numeroSemaine, fondDuJour: fondDuJour, fondOrdinaire: fondOrdinaire, manoeuvresDues: manoeuvresDues,
    valeurDuJour: valeurDuJour, rolesVacants: rolesVacants, lignesDu: lignesDu, ligneN: ligneN, phraseLigne: phraseLigne,
    brechesOuvertes: brechesOuvertes, regle: regle, escaleDe: escaleDe, age: age, tailleSelonAge: tailleSelonAge,
    libreAuTableau: libreAuTableau, message: messageDe,
    /* dates et nombres */
    plusJours: plusJours, jourSemaine: jourSemaine, lundiDe: lundiDe, dateCourte: dateCourte, dateLongue: dateLongue, nombre: nombre,
    /* récit et états de saut */
    fusionner: fusionner, etatDeSaut: etatDeSaut, etatDuPas: etatDuPas, etatAvantLePas: etatAvantLePas, jouerPas: jouerPas, resoudre: resoudre,
    cloner: cloner
  };

  racine.FQ = FQ;
  if (typeof module !== 'undefined' && module.exports) { module.exports = FQ; }
})(typeof window !== 'undefined' ? window : globalThis);
