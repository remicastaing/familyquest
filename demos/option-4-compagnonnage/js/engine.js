/* Le Compagnonnage — moteur de règles.
 *
 * Fonctions pures : des lectures f(etat, …) → valeur, et une transition
 * appliquer(etat, evenement) → { etat, refus }. Aucun accès au DOM, à
 * l'horloge ni au stockage : la date est dans l'état.
 * Référence : docs/conception/realisation/option-4-dossier.md, section 4.
 */
(function (racine) {
  "use strict";

  var D = (typeof module !== "undefined" && module.exports && typeof require === "function")
    ? require("./data.js") : racine.FQ_DATA;

  // ------------------------------------------------------------------ dates
  var JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
              "septembre", "octobre", "novembre", "décembre"];
  var NOMBRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
                 "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept"];

  function num(iso) {                       // jours depuis le 1er janvier 1970
    var p = iso.split("-");
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }
  function iso(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function plus(d, n) { return iso(num(d) + n); }
  function ecart(a, b) { return num(b) - num(a); }           // b − a, en jours
  function jourISO(d) { return ((num(d) + 3) % 7 + 7) % 7 + 1; }   // 1 = lundi … 7 = dimanche
  function lundiDe(d) { return plus(d, 1 - jourISO(d)); }
  function joursDeLaSemaine(lundi) {
    var r = [];
    for (var i = 0; i < 7; i++) r.push(plus(lundi, i));
    return r;
  }
  function dateFr(d, sansAnnee) {
    var p = d.split("-");
    return JOURS[jourISO(d) - 1] + " " + (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[+p[1] - 1] +
      (sansAnnee ? "" : " " + p[0]);
  }
  function jourMois(d, avecAnnee) {         // « 21 septembre », « 21 septembre 2027 »
    var p = d.split("-");
    return (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[+p[1] - 1] + (avecAnnee ? " " + p[0] : "");
  }
  function enLettres(n) { return n >= 0 && n < NOMBRES.length ? NOMBRES[n] : String(n); }
  function heuresMinutes(min) {
    return Math.floor(min / 60) + " h" + (min % 60 ? " " + (min % 60 < 10 ? "0" : "") + (min % 60) : "");
  }

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function Refus(code, detail) {
    this.code = code;
    for (var k in (detail || {})) this[k] = detail[k];
  }
  function refuser(code, detail) { throw new Refus(code, detail); }

  // ------------------------------------------------------- 4.1 calendrier
  function numeroSemaine(etat, date) {
    var n = Math.floor(ecart(etat.reglages.semaine1, lundiDe(date || etat.date)) / 7) + 1;
    return n < 1 ? 0 : n;
  }
  function etapeDeSemaine(s) { return s <= 4 ? 0 : s <= 13 ? 1 : s <= 26 ? 2 : s <= 39 ? 3 : 4; }
  function etape(etat, date) { return etapeDeSemaine(numeroSemaine(etat, date)); }
  function lundiDeSemaine(etat, n) { return plus(etat.reglages.semaine1, 7 * (n - 1)); }

  function age(etat, membre, date) {
    var d = (date || etat.date).split("-"), n = etat.membres[membre].ne.split("-");
    return +d[0] - +n[0] - ((d[1] + d[2]) < (n[1] + n[2]) ? 1 : 0);
  }
  function anniversaire(etat, membre, ans) {            // date des « ans » ans
    var n = etat.membres[membre].ne.split("-");
    return (+n[0] + ans) + "-" + n[1] + "-" + n[2];
  }
  function estAdulte(etat, membre) { return etat.membres[membre].role !== "enfant"; }
  function duFoyer(etat) {
    return Object.keys(etat.membres).filter(function (m) { return etat.membres[m].role !== "passage"; });
  }
  function enfants(etat) {
    return Object.keys(etat.membres).filter(function (m) { return etat.membres[m].role === "enfant"; });
  }
  function adultes(etat) {
    return Object.keys(etat.membres).filter(function (m) { return etat.membres[m].role === "adulte"; });
  }

  // Renvoie { type: "present" | "absent" | "depart" | "retour", heure? }.
  function presence(etat, membre, date) {
    var p = etat.membres[membre].presence || { type: "toujours" }, j = jourISO(date);
    if (p.type === "toujours") return { type: "present" };
    if (p.type === "jours") return { type: p.jours.indexOf(j) >= 0 ? "present" : "absent" };
    var s = numeroSemaine(etat, date), impaire = s % 2 === 1;
    if (s >= 1 && (p.parite === "impaire") === impaire) {
      if (j === p.depart.jour) return { type: "depart", heure: p.depart.heure };
      if (p.absent.indexOf(j) >= 0) return { type: "absent" };
      if (j === p.retour.jour) return { type: "retour", heure: p.retour.heure };
    }
    return { type: "present" };
  }
  function jourDePresence(etat, membre, date) {
    var t = presence(etat, membre, date).type;
    return t === "present" || t === "depart";
  }
  function presentAu(etat, membre, date, moment) {
    var p = presence(etat, membre, date), h = etat.reglages.moments[moment];
    if (p.type === "present") return true;
    if (p.type === "absent") return false;
    return p.type === "depart" ? h < p.heure : h >= p.heure;
  }

  // ------------------------------------------------------------ 4.2 charge
  function chargeJour(etat, ans) {
    var t = etat.reglages.charge_par_jour;
    for (var i = 0; i < t.length; i++) if (ans <= t[i][0]) return t[i][1];
    return t[t.length - 1][1];
  }
  function joursPresents(etat, membre, lundi) {
    return joursDeLaSemaine(lundi).filter(function (d) { return jourDePresence(etat, membre, d); }).length;
  }
  function chargeSemaine(etat, enfant, lundi) {
    return joursPresents(etat, enfant, lundi) * chargeJour(etat, age(etat, enfant, lundi));
  }
  function plafond(etat, enfant, lundi) {
    return Math.floor(etat.reglages.plafond * chargeSemaine(etat, enfant, lundi));
  }
  function joursPour(poste, date) {           // les jours prévus, changement daté compris
    return poste.jours_prochains && poste.effet && date >= poste.effet ? poste.jours_prochains : poste.jours;
  }
  function occurrenceDue(etat, pid, date) {
    var P = etat.postes[pid];
    if (!P || P.statut === "laisse" || date < P.depuis) return false;
    if (P.jusqu && date > P.jusqu) return false;
    return joursPour(P, date).indexOf(jourISO(date)) >= 0 &&
      jourDePresence(etat, P.titulaire, date) &&
      presentAu(etat, P.titulaire, date, D.POSTE[P.modele].moment);
  }
  function detient(etat, membre, brevet) {
    return etat.brevets.some(function (b) { return b.membre === membre && b.brevet === brevet; });
  }
  function brevetDe(etat, membre, brevet) {
    for (var i = 0; i < etat.brevets.length; i++) {
      if (etat.brevets[i].membre === membre && etat.brevets[i].brevet === brevet) return etat.brevets[i];
    }
    return null;
  }
  function exigenceTenue(etat, membre, modele) {
    var ex = D.POSTE[modele].exigence;
    return ex.cle ? etatCle(etat, membre, ex.cle) === "active" : detient(etat, membre, ex.brevet);
  }
  function doublureProchaine(P, date) {
    return P.doublure_prochaine && P.effet && date >= P.effet ? P.doublure_prochaine : null;
  }
  function enDoublure(etat, pid, date) {
    var P = etat.postes[pid], dp = doublureProchaine(P, date || etat.date);
    var voulue = dp ? dp.voulue : P.doublure_voulue;
    return !exigenceTenue(etat, P.titulaire, P.modele) || !!voulue;
  }
  // Qui accompagne un poste en doublure : la personne désignée, à défaut celui qui l'a cédé.
  function doublurePar(etat, pid) {
    var P = etat.postes[pid];
    return enDoublure(etat, pid) ? (P.doublure_par || P.cede_par) : null;
  }
  // D34 : la doublure est tenue par un enfant qui détient le brevet exigé.
  function doublureEnfant(etat, pid, date) {
    var P = etat.postes[pid], a = P.doublure_par;
    return enDoublure(etat, pid, date) && a && etat.membres[a] && etat.membres[a].role === "enfant" &&
      exigenceTenue(etat, a, P.modele) ? a : null;
  }
  function minutesPleines(etat, pid, date) {
    var P = etat.postes[pid];
    return D.POSTE[P.modele].duree * joursPour(P, date || etat.date).length;
  }
  function minutesPrises(etat, enfant, lundi) {
    var total = 0, jours = joursDeLaSemaine(lundi);
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut !== "tableau" && P.statut !== "usage") return;
      if (P.titulaire !== enfant && doublureEnfant(etat, pid, lundi) !== enfant) return;
      total += D.POSTE[P.modele].duree * jours.filter(function (d) { return occurrenceDue(etat, pid, d); }).length;
    });
    return total;
  }
  function chargeAdulte(etat, adulte, date) {
    var d = date || etat.date, total = etat.membres[adulte].base_min || 0;
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut !== "tableau" && P.statut !== "usage") return;
      if (P.cede_par !== adulte || P.depuis > d || (P.jusqu && d > P.jusqu)) return;
      if (etat.membres[P.titulaire].role !== "enfant") return;
      if (enDoublure(etat, pid, d) && !doublureEnfant(etat, pid, d)) return;
      total -= minutesPleines(etat, pid, d);
    });
    return total;
  }

  // ------------------------------------------------------ 4.3 gestes, quarts
  var VIDE = Object.freeze({ q: 0, seuls: Object.freeze([]), avec: Object.freeze([]), vu_par: null,
                             ailleurs: false, recits: Object.freeze([]), montre_par: null,
                             transmis_a: Object.freeze([]), origine: null });
  function G(etat, membre, geste) {                 // lecture : ne crée rien
    return (etat.gestes[membre] && etat.gestes[membre][geste]) || VIDE;
  }
  function Gw(etat, membre, geste) {                // écriture : crée le geste s'il manque
    if (!etat.gestes[membre]) etat.gestes[membre] = {};
    var g = etat.gestes[membre][geste];
    if (!g) g = etat.gestes[membre][geste] = D.geste(0, { origine: null });
    ["seuls", "avec", "recits", "transmis_a"].forEach(function (k) { if (!g[k]) g[k] = []; });
    return g;
  }
  function seuilBrevet(etat, brevet) { return etat.reglages.seuils_brevet[D.BREVET[brevet].niveau]; }
  function seuilGeste(etat, geste) { return seuilBrevet(etat, D.GESTE[geste].brevet); }
  function ageOuvert(etat, membre, brevet, date) {
    return estAdulte(etat, membre) || age(etat, membre, date) >= seuilBrevet(etat, brevet);
  }
  function poserTroisieme(etat, membre, geste) {
    var g = Gw(etat, membre, geste);
    if (g.q < 3 && ageOuvert(etat, membre, D.GESTE[geste].brevet)) { g.q = 3; g.q3_le = etat.date; }
  }
  function recitsConfirmes(g) {
    return (g.recits || []).filter(function (r) { return r.confirme; }).length;
  }
  function chantierOuvert(etat, adulte) {
    var ch = etat.membres[adulte].chantiers || [], gg = etat.gestes[adulte] || {}, pl = etat.plis[adulte] || {};
    var geste = Object.keys(gg).some(function (g) {
      return (gg[g].q === 1 || gg[g].q === 2) && ch.indexOf(g.slice(0, 3)) >= 0;
    });
    var pli = Object.keys(pl).some(function (p) {
      return pl[p].etat === "en_cours" && D.PLI[p].gestes.some(function (g) { return ch.indexOf(g.slice(0, 3)) >= 0; });
    });
    return geste || pli;
  }
  function quiPeutMontrer(etat, geste) {
    return Object.keys(etat.membres).filter(function (m) { return G(etat, m, geste).q >= 3; });
  }

  // ---------------------------------------------------------- 4.4 plaques
  function compteSemaine(etat, pid) {
    var o = etat.semaine.occ[pid] || {}, k = Object.keys(o), r = { tenu: 0, en_attente: 0, releve: 0, a_tenir: 0, du: k.length };
    k.forEach(function (d) { r[o[d]]++; });
    return r;
  }
  function semaineTenue(etat, pid) {
    var c = compteSemaine(etat, pid);
    return c.du > 0 && 2 * c.tenu >= c.du;
  }
  function semainesTenues(etat, pid) {
    return etat.postes[pid].semaines_tenues + (semaineTenue(etat, pid) ? 1 : 0);
  }
  function debutPlaque(P) { return P.plaque_depuis || P.depuis; }
  function engendrerSemaine(etat, lundi) {
    etat.semaine = { lundi: lundi, occ: {}, releves: {} };
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut !== "tableau") return;
      var o = {};
      joursDeLaSemaine(lundi).forEach(function (d) {
        if (d >= debutPlaque(P) && occurrenceDue(etat, pid, d)) o[d] = "a_tenir";
      });
      etat.semaine.occ[pid] = o;
    });
  }
  function usageConstatable(etat, pid) {
    var P = etat.postes[pid];
    if (!P || P.statut !== "tableau") return false;
    var vive = semaineTenue(etat, pid) ? 1 : 0;
    var ok = P.retour_apres ? P.retour_compte + vive >= P.retour_apres
                            : P.semaines_tenues + vive >= etat.reglages.seuil_usage;
    var ex = D.POSTE[P.modele].exigence;
    if (ex.brevet && D.BREVET[ex.brevet].adulte && enDoublure(etat, pid)) return false;
    return ok;
  }

  // ------------------------------------------------- 4.6 brevets, Charpente
  function precedent(brevet) {
    var n = D.BREVET[brevet].niveau;
    return n === "A" ? null : brevet.slice(0, 4) + (n === "C" ? "A" : "C");
  }
  function gestesDuBrevet(brevet) { return [1, 2, 3, 4].map(function (i) { return brevet + "-" + i; }); }
  function transmisDuMetier(etat, membre, metier) {   // gestes C ou P du métier au quatrième quart
    var gg = etat.gestes[membre] || {};
    return Object.keys(gg).filter(function (g) {
      return g.slice(0, 3) === metier && g.charAt(4) !== "A" && gg[g].q === 4;
    }).length;
  }
  function nomBrevet(brevet) {                 // « brevet d'Apprenti de la Table »
    var b = D.BREVET[brevet], n = D.NIVEAUX[b.niveau].nom;
    return "brevet " + (b.niveau === "A" ? "d'" : "de ") + n + " " + D.METIER[b.metier].de;
  }
  // Ce qui manque à un membre pour ce brevet : liste de groupes nominaux.
  function manquePourBrevet(etat, membre, brevet, sansGestes) {
    var m = [], b = D.BREVET[brevet], p = precedent(brevet);
    if (detient(etat, membre, brevet)) return m;
    if (p && !detient(etat, membre, p)) m.push("le " + nomBrevet(p));
    if (!sansGestes) {
      var k = gestesDuBrevet(brevet).filter(function (g) { return G(etat, membre, g).q < 3; }).length;
      if (k) m.push(enLettres(k) + " geste" + (k > 1 ? "s" : "") + " sur quatre");
      if (b.niveau === "P") {
        var t = 2 - transmisDuMetier(etat, membre, b.metier);
        if (t > 0) m.push(enLettres(t) + " geste" + (t > 1 ? "s" : "") + " transmis");
      }
    }
    if (!ageOuvert(etat, membre, brevet)) m.push("l'âge, " + seuilBrevet(etat, brevet) + " ans");
    return m;
  }
  function pret(etat, membre, brevet) {
    return !detient(etat, membre, brevet) && manquePourBrevet(etat, membre, brevet).length === 0;
  }
  function ouvragePossible(etat, membre, brevet) {    // « l'ouvrage fait foi » (D18)
    return !detient(etat, membre, brevet) && manquePourBrevet(etat, membre, brevet, true).length === 0;
  }
  function pretsDe(etat, membre) {
    return D.BREVETS.map(function (b) { return b.id; }).filter(function (b) { return pret(etat, membre, b); });
  }
  function temoinsPossibles(etat, membre, brevet) {
    var b = D.BREVET[brevet], tous = Object.keys(etat.membres), r = [];
    function ajouter(m) { if (m !== membre && r.indexOf(m) < 0) r.push(m); }
    if (b.adulte) {
      tous.forEach(function (m) { if (estAdulte(etat, m)) ajouter(m); });
      return r;
    }
    tous.forEach(function (m) { if (detient(etat, m, brevet)) ajouter(m); });
    tous.forEach(function (m) { if (estAdulte(etat, m)) ajouter(m); });
    if (!r.length) tous.forEach(function (m) { if (age(etat, m) >= 9) ajouter(m); });
    if (b.attestation.indexOf("recits") >= 0) {
      gestesDuBrevet(brevet).forEach(function (g) {
        G(etat, membre, g).recits.forEach(function (x) { if (x.confirme && x.confirme_par) ajouter(x.confirme_par); });
      });
    }
    return r;
  }
  function charpente(etat) {
    var foyer = duFoyer(etat), seuil = foyer.length >= 4 ? 3 : 2, porteurs = {}, n = 0, tenus = [];
    D.PORTEURS.forEach(function (b) {
      porteurs[b] = foyer.filter(function (m) { return detient(etat, m, b); });
      if (porteurs[b].length >= seuil) { n++; tenus.push(b); }
    });
    return { n: n, seuil: seuil, porteurs: porteurs, tenus: tenus };
  }

  // ------------------------------------------------------------- 4.7 clés
  function etatCle(etat, membre, cle) {
    var c = D.CLE[cle], k = membre + "|" + cle;
    if (!detient(etat, membre, c.brevet)) return "a_venir";
    if (c.age && age(etat, membre) < c.age) return "attend_age";
    if (!etat.remises[k]) return "a_remettre";
    if (etat.reprises[k]) return "en_reprise";
    return "active";
  }
  function clesDe(etat, membre, etatVoulu) {
    return D.CLES.map(function (c) { return c.id; }).filter(function (c) { return etatCle(etat, membre, c) === etatVoulu; });
  }
  function ceQuiManque(etat, membre, cle) {
    var c = D.CLE[cle], m = manquePourBrevet(etat, membre, c.brevet);
    if (c.age && age(etat, membre) < c.age) {
      m = m.filter(function (x) { return x.indexOf("l'âge") !== 0; });
      m.push("l'âge, " + c.age + " ans");
    }
    return m;
  }
  function oublisRecents(etat, membre, cle) {
    return etat.oublis.filter(function (o) {
      var e = ecart(o.date, etat.date);
      return o.membre === membre && o.cle === cle && !o.solde && e >= 0 && e <= 13;
    });
  }
  function peutConstater(etat, membre, cle, par) {       // D28
    if (par === membre) return false;
    if (etat.membres[membre].role === "enfant") return estAdulte(etat, par);
    return etatCle(etat, par, cle) === "active";
  }
  function peutAccompagnerReprise(etat, membre, cle, avec) {   // D29
    return avec !== membre && (estAdulte(etat, avec) || etatCle(etat, avec, cle) === "active");
  }
  function dureeAvant(etat, date) {               // « dans dix mois », « dans deux ans »
    var a = etat.date.split("-"), b = date.split("-");
    var mois = (+b[0] - +a[0]) * 12 + (+b[1] - +a[1]) - (+b[2] < +a[2] ? 1 : 0);
    if (mois >= 18) return "dans " + enLettres(Math.round(mois / 12)) + " ans";
    if (mois >= 12) return "dans un an";
    if (mois < 1) return "dans moins d'un mois";
    return "dans " + enLettres(mois) + " mois";
  }
  function formuleCalendrier(etat, membre, cle) {
    return "Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. Le " +
      jourMois(anniversaire(etat, membre, D.CLE[cle].age), true) + ".";
  }
  function phraseEquite(etat, demandeur, titulaire, cle) {
    var c = D.CLE[cle], b = D.BREVET[c.brevet], niv = D.NIVEAUX[b.niveau].nom;
    var s = etat.membres[titulaire].prenom + " a la clé " + c.nom + " : brevet " +
      (b.niveau === "A" ? "d'" : "de ") + niv + " " + D.METIER[b.metier].de + (c.age ? ", et " + c.age + " ans" : "") + ".";
    if (demandeur === titulaire) return s;
    var ec = etatCle(etat, demandeur, cle);
    if (ec === "active") return s + " Tu l'as aussi.";
    if (ec === "en_reprise") return s + " La tienne est en reprise : le geste, une fois, avec quelqu'un.";
    if (ec === "a_remettre") return s + " Ton brevet est acquis : la clé te sera remise à l'Établi.";
    if (ec === "attend_age") return s + " " + formuleCalendrier(etat, demandeur, cle);
    var requis = Math.max(estAdulte(etat, demandeur) ? 0 : seuilBrevet(etat, c.brevet), c.age || 0);
    if (!estAdulte(etat, demandeur) && age(etat, demandeur) < requis) {
      return s + " Tu auras l'âge " + dureeAvant(etat, anniversaire(etat, demandeur, requis)) +
        " ; le brevet, tu peux le préparer dès maintenant.";
    }
    return s + " Tu as l'âge. Il te manque le brevet : " + manquePourBrevet(etat, demandeur, c.brevet).join(", ") + ".";
  }

  // ------------------------------------------------------------ 4.8 Établi
  function etabliDuLaSemaine(etat, lundi) {           // D46
    var s = numeroSemaine(etat, lundi);
    if (s < 1 || etat.sommeil) return false;
    var e = etapeDeSemaine(s);
    if (e <= 2) return true;
    if (e === 3) return s % 2 === 0;
    return +plus(lundi, etat.reglages.jour_etabli - 1).slice(8) <= 7;
  }
  function etabliTenuLaSemaine(etat, lundi) {
    return !!etat.etablis.dernier && lundiDe(etat.etablis.dernier) === lundi;
  }
  function jourEtabli(etat, lundi) { return plus(lundi, etat.reglages.jour_etabli - 1); }
  // Le rythme seul (étape 4 : premier jour d'Établi du mois, même en sommeil).
  function rythmeEtabli(etat, lundi) {
    var s = numeroSemaine(etat, lundi), e = etapeDeSemaine(s);
    if (s < 1) return false;
    if (e <= 2) return true;
    if (e === 3) return s % 2 === 0;
    return +jourEtabli(etat, lundi).slice(8) <= 7;
  }
  function prochainEtabli(etat) {                    // date du prochain Établi au rythme prévu
    var l = lundiDe(etat.date);
    if (l < etat.reglages.semaine1) l = etat.reglages.semaine1;
    for (var i = 0; i < 12; i++, l = plus(l, 7)) {
      var j = jourEtabli(etat, l);
      if (j < etat.date || !rythmeEtabli(etat, l)) continue;
      if (etabliTenuLaSemaine(etat, l)) continue;
      return j;
    }
    return null;
  }
  function etabliAujourdhui(etat) {
    return prochainEtabli(etat) === etat.date && !etat.sommeil;
  }
  function tourDesMeneurs(etat) {                   // D48 : dès 9 ans, le plus jeune d'abord
    return duFoyer(etat).filter(function (m) { return age(etat, m) >= 9; })
      .sort(function (a, b) { return etat.membres[a].ne < etat.membres[b].ne ? 1 : -1; });
  }
  function meneurSuivant(etat) {
    var t = tourDesMeneurs(etat), i = t.indexOf(etat.etablis.meneur);
    return t.length ? t[(i + 1) % t.length] : adultes(etat)[0];
  }
  function ordreDuChoix(etat) {                      // D40 : le plus jeune d'abord
    return enfants(etat).sort(function (a, b) { return etat.membres[a].ne < etat.membres[b].ne ? 1 : -1; });
  }
  // Ce que l'Établi a à traiter : remises, usages, reprises, postes à changer.
  function ordreDuJour(etat) {
    var r = { remises: [], passeurs: [], usages: [], reprises: [], a_changer: [], mercis: 0 };
    etat.brevets.forEach(function (b) { if (!b.remis_le) r.remises.push({ membre: b.membre, brevet: b.brevet }); });
    adultes(etat).forEach(function (a) {
      D.BREVETS.forEach(function (b) { if (b.niveau === "P" && pret(etat, a, b.id)) r.passeurs.push({ membre: a, brevet: b.id }); });
    });
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut !== "tableau") return;
      if (usageConstatable(etat, pid)) r.usages.push(pid);
      if (P.non_tenues_suite >= 2) r.a_changer.push(pid);
    });
    duFoyer(etat).forEach(function (m) {
      clesDe(etat, m, "active").forEach(function (c) {
        if (oublisRecents(etat, m, c).length >= 3) r.reprises.push({ membre: m, cle: c });
      });
    });
    r.mercis = etat.livre.filter(function (x) { return x.genre === "merci" && !x.lu_le; }).length;
    return r;
  }

  // -------------------------------------------------- 4.10 passage d'un jour
  function cloreLaSemaine(etat) {
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut !== "tableau") return;
      var c = compteSemaine(etat, pid);
      if (!c.du) return;
      if (2 * c.tenu >= c.du) {
        P.semaines_tenues++; P.non_tenues_suite = 0;
        if (P.retour_apres) P.retour_compte++;
      } else P.non_tenues_suite++;
    });
    var l = etat.semaine.lundi;
    if (etabliDuLaSemaine(etat, l) && !etabliTenuLaSemaine(etat, l)) etat.etablis.sautes++;
  }
  function revueDesSeuils(etat, membre) {
    D.CLES.forEach(function (c) {
      var b = brevetDe(etat, membre, c.brevet), k = membre + "|" + c.id;
      if (c.age && b && b.remis_le && age(etat, membre) >= c.age && !etat.remises[k]) etat.remises[k] = etat.date;
    });
    var pl = etat.plis[membre] || {};
    Object.keys(pl).forEach(function (p) {
      if (pl[p].etat === "pris") D.PLI[p].gestes.forEach(function (g) { poserTroisieme(etat, membre, g); });
    });
    var gg = etat.gestes[membre] || {};
    Object.keys(gg).forEach(function (g) {
      if (D.GESTE[g].type === "recit" && recitsConfirmes(gg[g]) >= 3) poserTroisieme(etat, membre, g);
    });
  }
  function jourSuivant(etat) {
    var d = etat.date;
    Object.keys(etat.semaine.occ).forEach(function (pid) {
      if (etat.semaine.occ[pid][d] === "a_tenir") etat.semaine.occ[pid][d] = "en_attente";
    });
    var nd = plus(d, 1);
    if (jourISO(nd) === 1) {
      if (numeroSemaine(etat, d) >= 1) cloreLaSemaine(etat);
      etat.date = nd;
      Object.keys(etat.postes).forEach(function (pid) {
        var P = etat.postes[pid];
        if (P.effet && P.effet <= nd) {
          if (P.jours_prochains) P.jours = P.jours_prochains;
          if (P.doublure_prochaine) {
            P.doublure_voulue = !!P.doublure_prochaine.voulue;
            if (P.doublure_prochaine.par) P.doublure_par = P.doublure_prochaine.par;
          }
          P.jours_prochains = null; P.effet = null; delete P.doublure_prochaine;
        }
        if (P.jusqu && P.jusqu < nd && P.statut !== "laisse") P.statut = "laisse";
      });
      engendrerSemaine(etat, nd);
      if (numeroSemaine(etat, nd) === 40) etat.sommeil = true;
    } else etat.date = nd;
    Object.keys(etat.membres).forEach(function (m) {
      if (etat.membres[m].ne.slice(5) === nd.slice(5)) revueDesSeuils(etat, m);
    });
  }

  // ------------------------------------------------------------ plafond
  function verifierPlafond(etat, lundi) {
    [lundi, plus(lundi, 7)].forEach(function (l) {
      enfants(etat).forEach(function (e) {
        var p = plafond(etat, e, l);
        if (minutesPrises(etat, e, l) > p) refuser("plafond", { plafond: p, membre: e });
      });
    });
  }

  // ------------------------------------------------------ les transitions
  var T = {};

  T.jour_suivant = function (S) { jourSuivant(S); };

  // --- gestes
  T.quart_vu = function (S, e) {
    var g = Gw(S, e.membre, e.geste);
    g.q = Math.max(g.q, 1);
    if (e.ailleurs) g.ailleurs = true;
    if (e.par && !g.vu_par) g.vu_par = e.par;
  };
  T.quart_fait_avec = function (S, e) {
    var g = Gw(S, e.membre, e.geste);
    g.q = Math.max(g.q, 2);
    if (g.avec.indexOf(e.avec) < 0) g.avec.push(e.avec);
  };
  T.quart_fait_seul = function (S, e) {
    var def = D.GESTE[e.geste], lu = G(S, e.membre, e.geste);
    if (def.type === "routine") refuser("geste_routine", { pli: D.PLI[def.pli].nom });
    if (def.type === "recit") refuser("geste_recit");
    if (!ageOuvert(S, e.membre, def.brevet)) {
      refuser("age", { seuil: seuilGeste(S, e.geste), raison: D.BREVET[def.brevet].raison });
    }
    if (lu.q >= 3) refuser("deja_su");
    if (lu.seuls.indexOf(S.date) >= 0) refuser("deja_aujourdhui");
    var g = Gw(S, e.membre, e.geste);
    g.seuls.push(S.date);
    g.q = Math.max(g.q, 2);
    if (g.seuls.length >= 3) { g.q = 3; g.q3_le = S.date; }
  };
  T.recit_raconter = function (S, e) {
    var def = D.GESTE[e.geste], lu = G(S, e.membre, e.geste);
    if (def.type !== "recit") refuser("pas_recit");
    if (e.confirme_par === e.membre || !S.membres[e.confirme_par]) refuser("recit_a_soi");
    if (lu.recits.some(function (r) { return r.date === S.date; })) refuser("deja_aujourdhui");
    var g = Gw(S, e.membre, e.geste);
    g.recits.push({ date: S.date, texte: String(e.texte || "").slice(0, 280), confirme_par: e.confirme_par, confirme: false });
    g.q = Math.max(g.q, 2);
  };
  T.recit_confirmer = function (S, e) {
    var lu = G(S, e.membre, e.geste), i = -1;
    lu.recits.forEach(function (r, k) { if (i < 0 && !r.confirme && r.confirme_par === e.par) i = k; });
    if (i < 0) refuser("pas_de_recit");
    var g = Gw(S, e.membre, e.geste);
    g.recits[i].confirme = true;
    if (recitsConfirmes(g) >= 3) poserTroisieme(S, e.membre, e.geste);
  };
  T.quart_transmis = function (S, e) {
    var a = G(S, e.apprenti, e.geste), p = G(S, e.passeur, e.geste);
    if (a.q < 3) refuser("pas_su");
    if (a.avec.indexOf(e.passeur) < 0) refuser("pas_accompagne");
    if (S.membres[e.passeur].role !== "passage" && p.q < 3) refuser("passeur_ne_sait_pas");
    Gw(S, e.apprenti, e.geste).montre_par = e.passeur;
    var gp = Gw(S, e.passeur, e.geste);
    gp.q = 4;
    if (gp.transmis_a.indexOf(e.apprenti) < 0) gp.transmis_a.push(e.apprenti);
  };
  T.envie_dire = function (S, e) {
    S.envies.push({ membre: e.membre, geste: e.geste, passeur: e.passeur || null });
  };
  T.atelier_placer = function (S, e) {
    var m = { date: e.occasion ? S.date : e.jour, apprenti: e.apprenti, passeur: e.passeur, geste: e.geste };
    if (e.occasion) m.occasion = true;
    S.moments.push(m);
    S.envies = S.envies.filter(function (x) { return !(x.membre === e.apprenti && x.geste === e.geste); });
  };

  // --- postes
  function occDuJour(S, pid) { return (S.semaine.occ[pid] || {})[S.date]; }
  T.poste_tenir = function (S, e) {
    var o = occDuJour(S, e.poste);
    if (o !== "a_tenir" && o !== "en_attente") refuser("pas_du");
    S.semaine.occ[e.poste][S.date] = "tenu";
  };
  T.poste_attente = function (S, e) {
    if (occDuJour(S, e.poste) !== "a_tenir") refuser("pas_du");
    S.semaine.occ[e.poste][S.date] = "en_attente";
  };
  T.poste_releve = function (S, e) {
    if (!S.postes[e.poste]) refuser("pas_du");
    if (e.par === S.postes[e.poste].titulaire) refuser("releve_titulaire");
    if (occDuJour(S, e.poste) !== "en_attente") refuser("pas_en_attente");
    S.semaine.occ[e.poste][S.date] = "releve";
    S.semaine.releves[e.poste + "|" + S.date] = e.par;
  };
  T.poste_choisir = function (S, e) {
    var mod = D.POSTE[e.modele], pid = e.poste || e.modele;
    if (jourISO(e.a_partir_du) !== 1) refuser("pas_lundi");
    if (S.postes[pid] && S.postes[pid].statut !== "laisse") refuser("poste_existe");
    if (age(S, e.titulaire, e.a_partir_du) < mod.age_min) refuser("age_poste", { age: mod.age_min });
    var fam = D.FAMILLES[S.famille] || {};
    var cede = e.cede_par || (fam.postes_adultes || {})[e.modele] || fam.adulte_defaut || adultes(S)[0];
    S.postes[pid] = D.poste(e.modele, e.titulaire, cede, e.doublure_par || null,
                            (e.jours || mod.jours).slice(), e.a_partir_du);
    verifierPlafond(S, e.a_partir_du);
  };
  T.poste_modifier = function (S, e) {
    var P = S.postes[e.poste];
    if (!P || P.statut === "laisse") refuser("pas_du");
    if (jourISO(e.a_partir_du) !== 1) refuser("pas_lundi");
    P.effet = e.a_partir_du;
    if (e.jours) P.jours_prochains = e.jours.slice();
    if (e.doublure_voulue !== undefined || e.doublure_par) {
      P.doublure_prochaine = { voulue: e.doublure_voulue !== undefined ? !!e.doublure_voulue : P.doublure_voulue,
                               par: e.doublure_par || null };
    }
    verifierPlafond(S, e.a_partir_du);
  };
  T.poste_laisser = function (S, e) {
    var P = S.postes[e.poste];
    if (!P || P.statut === "laisse") refuser("pas_du");
    if (jourISO(e.a_partir_du) !== 1) refuser("pas_lundi");
    P.jusqu = plus(e.a_partir_du, -1);
    P.laisse_le = S.date;
  };
  T.usage_constater = function (S, e) {
    var P = S.postes[e.poste];
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    if (!P || P.statut !== "tableau") refuser("pas_du");
    var vive = semaineTenue(S, e.poste) ? 1 : 0;
    var assez = P.retour_apres ? P.retour_compte + vive >= P.retour_apres
                               : P.semaines_tenues + vive >= S.reglages.seuil_usage;
    if (!assez) refuser("pas_huit_semaines");
    var ex = D.POSTE[P.modele].exigence;
    if (ex.brevet && D.BREVET[ex.brevet].adulte && enDoublure(S, e.poste)) refuser("temoin_adulte", { poste: true });
    if (vive) P.semaines_tenues++;
    P.statut = "usage"; P.usage_le = S.date; P.retour_apres = null; P.retour_compte = 0; P.plaque_depuis = null;
    delete S.semaine.occ[e.poste];
  };
  T.usage_remettre = function (S, e) {
    var P = S.postes[e.poste];
    if (!P || P.statut !== "usage") refuser("pas_usage");
    if (jourISO(e.a_partir_du) !== 1) refuser("pas_lundi");
    P.statut = "tableau"; P.retour_apres = e.semaines || 4; P.retour_compte = 0; P.plaque_depuis = e.a_partir_du;
  };
  T.adulte_pas_tenu = function (S, e) {
    if (S.membres[e.membre].role !== "adulte") refuser("pas_adulte");
    S.etablis.pas_tenu.push({ date: S.date, membre: e.membre, texte: String(e.texte || "").slice(0, 280) });
  };

  // --- plis
  T.pli_choisir = function (S, e) {
    var mod = D.PLI[e.modele], pl = S.plis[e.membre] || (S.plis[e.membre] = {});
    if (mod.adulte && !estAdulte(S, e.membre)) refuser("pli_adulte");
    var p = pl[e.modele];
    if (p && p.etat === "pris") refuser("pli_pris");
    if (p && p.etat === "en_cours") return;
    var n = Object.keys(pl).filter(function (k) { return pl[k].etat === "en_cours"; }).length;
    if (n >= 3) refuser("trois_plis");
    if (p) { p.etat = "en_cours"; if (e.jours) p.jours = e.jours.slice(); }
    else {
      pl[e.modele] = D.pliModele(e.modele);
      if (e.jours) pl[e.modele].jours = e.jours.slice();
    }
  };
  function pliCochable(S, membre, pli) {          // null, ou le code du refus
    var p = (S.plis[membre] || {})[pli], mod = D.PLI[pli];
    if (!p || p.etat !== "en_cours") return "pli_pris";
    if (p.dernier === S.date) return "deja_coche";
    if (p.jours.indexOf(jourISO(S.date)) < 0) return "pas_prevu";
    if (!presentAu(S, membre, S.date, mod.moment)) return "absent";
    if (mod.enfant_present && !enfants(S).some(function (k) { return jourDePresence(S, k, S.date); })) return "pas_d_enfant";
    return null;
  }
  T.pli_cocher = function (S, e) {
    var code = pliCochable(S, e.membre, e.pli);
    if (code) refuser(code === "deja_coche" ? "deja_aujourdhui" : code, { objet: "pli" });
    var p = S.plis[e.membre][e.pli];
    p.n++; p.dernier = S.date;
    if (p.n >= S.reglages.seuil_pli) {
      p.etat = "pris"; p.pris_le = S.date;
      D.PLI[e.pli].gestes.forEach(function (g) { poserTroisieme(S, e.membre, g); });
    }
  };
  T.pli_mettre_de_cote = function (S, e) {
    var p = (S.plis[e.membre] || {})[e.pli];
    if (!p || p.etat !== "en_cours") refuser("pli_pris");
    p.etat = "de_cote";
  };

  // --- brevets
  T.brevet_demander = function (S, e) {
    var b = D.BREVET[e.brevet], voie = e.voie || "chef_oeuvre";
    if (detient(S, e.membre, e.brevet)) refuser("deja_acquis");
    if (S.demandes.some(function (x) { return x.membre === e.membre; })) refuser("deja_une_demande");
    var manque = manquePourBrevet(S, e.membre, e.brevet, voie === "ouvrage");
    if (manque.length) refuser("pas_pret", { manque: manque.join(", ") });
    if (temoinsPossibles(S, e.membre, e.brevet).indexOf(e.temoin) < 0) {
      refuser(b.adulte && S.membres[e.temoin] && !estAdulte(S, e.temoin) ? "temoin_adulte" : "temoin");
    }
    S.demandes.push({ membre: e.membre, brevet: e.brevet, voie: voie, ouvrage: e.ouvrage || b.chef_oeuvre,
                      prevu_le: e.prevu_le || S.date, temoin: e.temoin, date: S.date });
  };
  T.brevet_attester = function (S, e) {
    var i = -1;
    S.demandes.forEach(function (x, k) { if (x.membre === e.membre && x.brevet === e.brevet) i = k; });
    if (i < 0) refuser("pas_de_demande");
    var dm = S.demandes[i];
    if (e.issue === "acquis") {
      if (!/^J'ai vu que\s+\S/.test(String(e.phrase || "").replace(/’/g, "'"))) refuser("phrase");
      S.demandes.splice(i, 1);
      S.brevets.push({ membre: e.membre, brevet: e.brevet, voie: dm.voie || "chef_oeuvre", acquis_le: S.date,
                       temoin: dm.temoin, phrase: e.phrase, ouvrage: dm.ouvrage, remis_le: null,
                       montre_par: [], annonce: true });
      gestesDuBrevet(e.brevet).forEach(function (g) { poserTroisieme(S, e.membre, g); });
    } else {
      // D20 : « pas encore » ne laisse aucune trace. Ce qui manque se dit, et ne s'écrit pas.
      S.demandes.splice(i, 1);
    }
  };
  T.brevet_remettre = function (S, e) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    var b = brevetDe(S, e.membre, e.brevet);
    if (!b) {
      var transmission = e.voie === "transmission" && S.membres[e.membre].role === "adulte" &&
        D.BREVET[e.brevet].niveau === "P" && pret(S, e.membre, e.brevet);
      if (!transmission) refuser("pas_acquis");
      b = { membre: e.membre, brevet: e.brevet, voie: "transmission", acquis_le: S.date, temoin: e.par || null,
            phrase: e.phrase || null, ouvrage: null, remis_le: null, montre_par: [], annonce: true };
      S.brevets.push(b);
    } else if (b.remis_le) refuser("pas_acquis");
    b.remis_le = S.date;
    b.montre_par = (e.montre_par || []).slice();
    b.annonce = e.annonce !== false;
    D.CLES.forEach(function (c) {
      if (c.brevet === e.brevet && (!c.age || age(S, e.membre) >= c.age)) S.remises[e.membre + "|" + c.id] = S.date;
    });
  };

  // --- clés
  T.tenue_oubliee = function (S, e) {
    if (etatCle(S, e.membre, e.cle) !== "active") refuser("cle_inactive");
    if (S.oublis.some(function (o) { return o.membre === e.membre && o.cle === e.cle && o.date === S.date; })) {
      refuser("oubli_deja_note");
    }
    S.oublis.push({ membre: e.membre, cle: e.cle, date: S.date, par: e.par || null, solde: false });
  };
  T.cle_reprise_constater = function (S, e) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    if (etatCle(S, e.membre, e.cle) !== "active") refuser("cle_inactive");
    var n = 0;
    S.oublis.forEach(function (o) {
      var j = ecart(o.date, S.date);
      if (o.membre === e.membre && o.cle === e.cle && !o.solde && j >= 0 && j <= 13) n++;
    });
    if (n < 3) refuser("moins_de_trois");
    S.oublis.forEach(function (o) {
      var j = ecart(o.date, S.date);
      if (o.membre === e.membre && o.cle === e.cle && !o.solde && j >= 0 && j <= 13) o.solde = true;
    });
    S.reprises[e.membre + "|" + e.cle] = { motif: "oublis", depuis: S.date, par: null, fait: null };
  };
  T.incident_securite = function (S, e) {
    if (etatCle(S, e.membre, e.cle) !== "active") refuser("cle_inactive");
    if (!peutConstater(S, e.membre, e.cle, e.constate_par)) refuser("constat");
    S.reprises[e.membre + "|" + e.cle] = { motif: "securite", depuis: S.date, par: e.constate_par,
                                           fait: String(e.fait || "").slice(0, 280) };
  };
  T.reprise_faire = function (S, e) {
    var k = e.membre + "|" + e.cle;
    if (!S.reprises[k]) refuser("pas_en_reprise");
    if (!peutAccompagnerReprise(S, e.membre, e.cle, e.avec)) refuser("reprise_avec");
    delete S.reprises[k];
  };

  // --- Établi, Livre d'or, saison
  T.etabli_ouvrir = function (S, e) {
    if (S.etablis.ouvert) refuser("etabli_ouvert");
    S.etablis.ouvert = true;
    S.etablis.meneur = e.meneur || meneurSuivant(S);
    S.etablis.reprise = S.etablis.sautes >= 2;
  };
  T.etabli_mercis_lus = function (S) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    S.livre.forEach(function (x) { if (x.genre === "merci" && !x.lu_le) x.lu_le = S.date; });
  };
  T.etabli_tour = function (S, e) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    S.etablis.tours = S.etablis.tours.filter(function (t) { return t.membre !== e.membre; });
    S.etablis.tours.push({ membre: e.membre, besoin: e.besoin ? String(e.besoin).slice(0, 280) : null });
  };
  T.etabli_clore = function (S, e) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    S.etablis.ouvert = false; S.etablis.reprise = false;
    S.etablis.tenus++; S.etablis.sautes = 0; S.etablis.dernier = S.date;
    S.etablis.duree_min = e.duree_min || 15;
    S.etablis.tours = []; S.etablis.pas_tenu = [];
  };
  T.merci_ecrire = function (S, e) {
    var t = String(e.texte || "").trim();
    if (e.de === e.pour || !S.membres[e.pour] || t.length < 1 || t.length > 140) refuser("merci");
    S.livre.push({ genre: "merci", date: S.date, de: e.de, pour: e.pour, texte: t, lu_le: null });
  };
  T.ouvrage_realiser = function (S, e) {
    S.saison.realise = S.date;
    S.livre.push({ genre: "ouvrage", date: S.date, titre: e.titre, texte: e.texte || "", parts: e.parts || {}, lu_le: S.date });
  };
  T.saison_clore = function (S, e) {
    if (!S.etablis.ouvert) refuser("etabli_ferme");
    var n = charpente(S).n, s = S.saison;
    S.saisons_closes.push({ n: s.n, atteint: n >= s.objectif, charpente: n, objectif: s.objectif });
    S.saison = { n: s.n + 1, debut: plus(s.fin, 1), fin: plus(s.fin, 91), depart: n,
                 objectif: Math.min(16, n + 3), ouvrage: e.ouvrage, realise: null };
  };
  T.app_reveiller = function (S) {
    if (!S.sommeil) refuser("pas_en_sommeil");
    S.sommeil = false;
  };

  // --- 4.11 le saut du mode Récit : valeurs absolues, vers l'avant seulement
  T.saut = function (S, e) {
    var c = e.correctif || {}, nd = e.date;
    function faux(pourquoi) { refuser("saut_invalide", { pourquoi: pourquoi }); }
    if (nd < S.date) faux("saut en arrière");
    S.date = nd;
    Object.keys(c.plis || {}).forEach(function (m) {
      Object.keys(c.plis[m]).forEach(function (k) {
        var v = c.plis[m][k], pl = S.plis[m] || (S.plis[m] = {});
        var p = pl[k] || (pl[k] = D.pliModele(k));
        if (typeof v === "string") { p.n = S.reglages.seuil_pli; p.etat = "pris"; p.pris_le = v; }
        else {
          if (v < p.n || p.etat !== "en_cours") faux("pli " + m + " " + k);
          p.n = v;
        }
      });
    });
    (c.brevets || []).forEach(function (b) {
      S.brevets.push({ membre: b.membre, brevet: b.brevet, voie: b.voie || "chef_oeuvre", acquis_le: b.acquis_le,
                       temoin: b.temoin || null, phrase: b.phrase || null, ouvrage: b.ouvrage || null,
                       remis_le: b.remis_le || null, montre_par: b.montre_par || [], annonce: true });
    });
    (c.remis || []).forEach(function (r) {            // [membre, brevet, date, montré par]
      var b = brevetDe(S, r[0], r[1]);
      if (!b) faux("remise d'un brevet absent " + r[1]);
      b.remis_le = r[2]; b.montre_par = r[3] || [];
    });
    Object.keys(c.gestes || {}).forEach(function (m) {
      Object.keys(c.gestes[m]).forEach(function (gid) {
        var v = c.gestes[m][gid], g = Gw(S, m, gid);
        if (v.q < g.q) faux("quart qui recule " + m + " " + gid);
        if (v.q >= 3 && !ageOuvert(S, m, D.GESTE[gid].brevet)) faux("âge " + gid);
        g.q = v.q;
        if ("seuls" in v && v.q < 3) { g.seuls = []; for (var i = 0; i < v.seuls; i++) g.seuls.push(null); }
        if ("recits" in v) {
          g.recits = [];
          for (var j = 0; j < v.recits; j++) g.recits.push({ date: null, texte: null, confirme_par: v.recits_par || null, confirme: true });
        }
        ["avec", "vu_par", "montre_par", "transmis_a", "ailleurs"].forEach(function (k) { if (k in v) g[k] = clone(v[k]); });
      });
    });
    Object.keys(c.postes || {}).forEach(function (pid) {
      var v = c.postes[pid];
      if (!S.postes[pid]) {
        S.postes[pid] = D.poste(v.modele || pid, v.titulaire || "tom", v.cede_par || "elodie",
                                v.doublure_par || null, v.jours, v.depuis);
      }
      Object.keys(v).forEach(function (k) { S.postes[pid][k] = clone(v[k]); });
    });
    (c.remises || []).forEach(function (r) { S.remises[r[0] + "|" + r[1]] = r[2]; });
    (c.oublis || []).forEach(function (r) { S.oublis.push({ membre: r[0], cle: r[1], date: r[2], par: null, solde: false }); });
    (c.livre || []).forEach(function (x) { S.livre.push(clone(x)); });
    if (c.mercis_lus_le) {
      S.livre.forEach(function (x) {
        if (x.genre === "merci" && !x.lu_le && x.date <= c.mercis_lus_le) x.lu_le = c.mercis_lus_le;
      });
    }
    if (c.etablis) Object.keys(c.etablis).forEach(function (k) { S.etablis[k] = c.etablis[k]; });
    if (c.saison) S.saison = clone(c.saison);
    (c.saisons_closes || []).forEach(function (x) { S.saisons_closes.push(clone(x)); });
    if (c.demandes) {
      S.demandes = c.demandes.map(function (x) {
        return { membre: x.membre, brevet: x.brevet, voie: x.voie || "chef_oeuvre", ouvrage: x.ouvrage,
                 prevu_le: x.prevu_le, temoin: x.temoin, date: x.date || nd };
      });
    }
    if ("sommeil" in c) S.sommeil = !!c.sommeil;
    if ("livre_imprime_le" in c) S.livre_imprime_le = c.livre_imprime_le;
    // Deux dérivations : un brevet détenu vaut ses quatre gestes ; un pli pris, ses gestes liés.
    S.brevets.forEach(function (b) {
      gestesDuBrevet(b.brevet).forEach(function (gid) { var g = Gw(S, b.membre, gid); if (g.q < 3) g.q = 3; });
    });
    Object.keys(S.plis).forEach(function (m) {
      Object.keys(S.plis[m]).forEach(function (k) {
        if (S.plis[m][k].etat === "pris") D.PLI[k].gestes.forEach(function (gid) { poserTroisieme(S, m, gid); });
      });
    });
    // La semaine en cours, reconstruite à partir des sept caractères par poste.
    var lundi = lundiDe(nd), code = { T: "tenu", A: "en_attente", R: "releve", "?": "a_tenir" }, sem = c.semaine || {};
    S.semaine = { lundi: lundi, occ: {}, releves: {} };
    Object.keys(S.postes).forEach(function (pid) {
      var P = S.postes[pid];
      if (P.statut !== "tableau") return;
      var dus = joursDeLaSemaine(lundi).filter(function (d) { return d >= debutPlaque(P) && occurrenceDue(S, pid, d); });
      if (!sem[pid]) {
        if (dus.length && debutPlaque(P) <= nd) faux("semaine manquante pour " + pid);
        if (dus.length) { S.semaine.occ[pid] = {}; dus.forEach(function (d) { S.semaine.occ[pid][d] = "a_tenir"; }); }
        return;
      }
      S.semaine.occ[pid] = {};
      joursDeLaSemaine(lundi).forEach(function (d, i) {
        var ch = sem[pid].charAt(i), du = dus.indexOf(d) >= 0;
        if ((ch === "-") === du) faux(pid + " " + d + " noté « " + ch + " »");
        if (ch === "-") return;
        if ((ch !== "?" && d > nd) || (ch === "?" && d < nd)) faux(pid + " " + d + " : temps incohérent");
        S.semaine.occ[pid][d] = code[ch];
      });
    });
    Object.keys(sem).forEach(function (pid) { if (!S.semaine.occ[pid]) faux("semaine pour un poste hors tableau : " + pid); });
  };

  // appliquer(etat, evenement) → { etat, refus } ; l'état reçu n'est jamais modifié.
  function appliquer(etat, evenement) {
    var f = T[evenement.type];
    if (!f) return { etat: etat, refus: new Refus("inconnu", { type: evenement.type }) };
    var S = clone(etat);
    try { f(S, evenement); }
    catch (x) {
      if (x instanceof Refus) return { etat: etat, refus: x };
      throw x;
    }
    return { etat: S, refus: null };
  }
  // Applique une liste ; s'arrête au premier refus (renvoyé avec l'événement fautif).
  function appliquerTout(etat, evenements) {
    var S = etat;
    for (var i = 0; i < evenements.length; i++) {
      var r = appliquer(S, evenements[i]);
      if (r.refus) return { etat: S, refus: r.refus, evenement: evenements[i] };
      S = r.etat;
    }
    return { etat: S, refus: null };
  }
  function messageRefus(refus) {
    var code = refus.code;
    if (code === "deja_aujourdhui" && refus.objet === "pli") code = "deja_coche";
    if (code === "temoin_adulte" && refus.poste) {
      return "Ce poste demande un adulte tant que le brevet manque : il reste au tableau.";
    }
    return (D.REFUS[code] || D.REFUS.inconnu).replace(/\{(\w+)\}/g, function (_, k) {
      return refus[k] !== undefined ? refus[k] : "";
    });
  }

  function etatInitial(famille) { return D.FAMILLES[famille || "garnier"].etatInitial(); }
  function etatAuPas(n) {
    var S = etatInitial("garnier");
    for (var i = 0; i < n && i < D.RECIT.length; i++) {
      var r = appliquerTout(S, D.RECIT[i].evenements);
      if (r.refus) throw new Error("Récit, pas " + (i + 1) + " : refus « " + r.refus.code + " » sur " + JSON.stringify(r.evenement));
      S = r.etat;
    }
    return S;
  }

  // « Semaine suivante » (D59) : sept jours ordinaires. Renvoie l'état et les événements joués.
  function semaineSuivante(etat) {
    var S = etat, joues = [];
    function jouer(ev) {
      var r = appliquer(S, ev);
      if (!r.refus) { S = r.etat; joues.push(ev); }
      return !r.refus;
    }
    for (var i = 0; i < 7; i++) {
      Object.keys(S.semaine.occ).forEach(function (pid) {
        var o = S.semaine.occ[pid][S.date];
        if (o === "a_tenir" || o === "en_attente") jouer({ type: "poste_tenir", poste: pid });
      });
      Object.keys(S.plis).forEach(function (m) {
        Object.keys(S.plis[m]).forEach(function (p) {
          if (pliCochable(S, m, p) === null) jouer({ type: "pli_cocher", membre: m, pli: p });
        });
      });
      var l = lundiDe(S.date);
      if (S.etablis.ouvert) jouer({ type: "etabli_clore", duree_min: 15 });
      else if (S.date === jourEtabli(S, l) && etabliDuLaSemaine(S, l) && !etabliTenuLaSemaine(S, l)) {
        jouer({ type: "etabli_ouvrir", meneur: meneurSuivant(S) });
        jouer({ type: "etabli_mercis_lus" });
        jouer({ type: "etabli_clore", duree_min: 15 });
      }
      jouer({ type: "jour_suivant" });
    }
    return { etat: S, evenements: joues };
  }

  // ------------------------------------------------ 4.9 lecture de contrôle
  var SYM = ["○", "◔", "◑", "◕", "●"];
  function resume(etat) {
    var R = {}, d = etat.date, s1 = etat.reglages.semaine1, avant = d < s1;
    R.date = dateFr(d) + (avant ? " · J0 · étape 0" : " · semaine " + numeroSemaine(etat) + " · étape " + etape(etat));
    var lundi = avant ? s1 : lundiDe(d);
    duFoyer(etat).forEach(function (m) {
      var gg = etat.gestes[m] || {}, n = [0, 0, 0, 0, 0], enfant = etat.membres[m].role === "enfant";
      Object.keys(gg).forEach(function (g) { n[gg[g].q]++; });
      R[m + ".quarts"] = "◔ " + n[1] + " · ◑ " + n[2] + " · ◕ " + n[3] + " · ● " + n[4];
      R[m + ".en_cours"] = Object.keys(gg).sort().filter(function (g) { return gg[g].q === 1 || gg[g].q === 2; })
        .map(function (g) { return g + " " + SYM[gg[g].q] + (gg[g].seuls.length ? " seul " + gg[g].seuls.length + "/3" : ""); })
        .join(", ") || "—";
      var pl = etat.plis[m] || {}, k = Object.keys(pl);
      R[m + ".plis"] = (k.filter(function (p) { return pl[p].etat === "en_cours"; })
        .map(function (p) { return p + " " + pl[p].n + "/" + etat.reglages.seuil_pli; }).join(", ") || "aucun en cours") +
        " ; pris : " + k.filter(function (p) { return pl[p].etat === "pris"; }).length;
      var bs = etat.brevets.filter(function (b) { return b.membre === m; }).map(function (b) { return b.brevet; });
      R[m + ".brevets"] = enfant ? bs.length + (bs.length ? " : " + bs.join(", ") : "")
        : bs.length + " (" + bs.filter(function (b) { return b.slice(-1) !== "P"; }).length + " porteurs, " +
          bs.filter(function (b) { return b.slice(-1) === "P"; }).length + " Passeur)";
      var actives = clesDe(etat, m, "active");
      R[m + ".cles"] = "actives " + actives.length + (enfant && actives.length ? " (" + actives.join(", ") + ")" : "");
      [["en_reprise", "en reprise"], ["a_remettre", "à remettre"], ["attend_age", "attend l'âge"]].forEach(function (x) {
        var l = clesDe(etat, m, x[0]);
        if (l.length) R[m + ".cles"] += " · " + x[1] + " : " + l.join(", ");
      });
      if (enfant) {
        var tenu = 0, releve = 0;
        Object.keys(etat.semaine.occ).forEach(function (pid) {
          if (etat.postes[pid].titulaire !== m) return;
          var c = compteSemaine(etat, pid), duree = D.POSTE[etat.postes[pid].modele].duree;
          tenu += duree * c.tenu; releve += duree * c.releve;
        });
        R[m + ".semaine"] = joursPresents(etat, m, lundi) + " jours de présence · charge " + chargeSemaine(etat, m, lundi) +
          " min · pris " + minutesPrises(etat, m, lundi) + " min (plafond " + plafond(etat, m, lundi) + ") · tenu au tableau " +
          tenu + " min · relève " + releve + " min";
      } else R[m + ".charge"] = heuresMinutes(chargeAdulte(etat, m, avant ? s1 : d));
    });
    var dimanche = plus(lundiDe(d), 6), tableau = [], aVenir = [], usages = [];
    Object.keys(etat.postes).forEach(function (pid) {
      var P = etat.postes[pid];
      if (P.statut === "usage") usages.push(pid + (enDoublure(etat, pid) ? " (doublure)" : ""));
      if (P.statut !== "tableau") return;
      if (debutPlaque(P) > dimanche) { aVenir.push(pid); return; }
      if (P.jusqu && d > P.jusqu) return;
      var c = compteSemaine(etat, pid);
      tableau.push(pid + " " + c.tenu + "/" + c.du + (enDoublure(etat, pid) ? " (doublure)" : "") +
        (c.en_attente ? " [" + c.en_attente + " en attente]" : "") +
        (c.releve ? " [" + c.releve + " relève" + (c.releve > 1 ? "s" : "") + "]" : "") +
        " — " + semainesTenues(etat, pid) + " sem. tenues");
    });
    R.tableau = (tableau.join(" ; ") || "vide") + (aVenir.length ? " ; à partir de lundi : " + aVenir.join(", ") : "");
    R.usages = usages.join(", ") || "aucun";
    var ch = charpente(etat);
    R.charpente = ch.n + " sur 16" + (ch.n ? " (" + ch.tenus.join(", ") + ")" : "");
    var mercis = etat.livre.filter(function (x) { return x.genre === "merci"; });
    R.livre = mercis.length + " merci(s) dont " + mercis.filter(function (x) { return !x.lu_le; }).length + " à lire · " +
      etat.livre.filter(function (x) { return x.genre === "ouvrage"; }).length + " ouvrage(s)";
    R.etablis = "tenus " + etat.etablis.tenus + " · sautés de suite " + etat.etablis.sautes +
      (etat.etablis.ouvert ? " · ouvert" + (etat.etablis.reprise ? " en reprise" : "") : "");
    R.saison = "n° " + etat.saison.n + " · objectif " + etat.saison.objectif + " sur 16 · ouvrage " + etat.saison.ouvrage +
      (etat.saison.realise ? " (réalisé)" : "") + " · saisons closes : " + etat.saisons_closes.length;
    if (etat.demandes.length) {
      R.demandes = etat.demandes.map(function (x) {
        return x.membre + " " + x.brevet + " (témoin " + x.temoin + ", le " + x.prevu_le + ")";
      }).join(", ");
    }
    return R;
  }

  var FQ_ENGINE = {
    // dates
    plus: plus, ecart: ecart, jourISO: jourISO, lundiDe: lundiDe, joursDeLaSemaine: joursDeLaSemaine,
    dateFr: dateFr, jourMois: jourMois, enLettres: enLettres, heuresMinutes: heuresMinutes, JOURS: JOURS,
    // calendrier, présence
    numeroSemaine: numeroSemaine, etape: etape, lundiDeSemaine: lundiDeSemaine, age: age, anniversaire: anniversaire,
    estAdulte: estAdulte, duFoyer: duFoyer, enfants: enfants, adultes: adultes,
    presence: presence, jourDePresence: jourDePresence, presentAu: presentAu,
    // charge
    chargeJour: chargeJour, joursPresents: joursPresents, chargeSemaine: chargeSemaine, plafond: plafond,
    joursPour: joursPour, occurrenceDue: occurrenceDue, minutesPrises: minutesPrises, enDoublure: enDoublure,
    doublurePar: doublurePar, minutesPleines: minutesPleines, chargeAdulte: chargeAdulte,
    // gestes
    geste: G, seuilBrevet: seuilBrevet, seuilGeste: seuilGeste, ageOuvert: ageOuvert, recitsConfirmes: recitsConfirmes,
    chantierOuvert: chantierOuvert, quiPeutMontrer: quiPeutMontrer,
    // postes
    compteSemaine: compteSemaine, semaineTenue: semaineTenue, semainesTenues: semainesTenues,
    usageConstatable: usageConstatable, debutPlaque: debutPlaque,
    // plis
    pliCochable: pliCochable,
    // brevets, Charpente
    detient: detient, brevetDe: brevetDe, precedent: precedent, gestesDuBrevet: gestesDuBrevet, nomBrevet: nomBrevet,
    manquePourBrevet: manquePourBrevet, pret: pret, pretsDe: pretsDe, ouvragePossible: ouvragePossible,
    temoinsPossibles: temoinsPossibles, charpente: charpente, transmisDuMetier: transmisDuMetier,
    // clés
    etatCle: etatCle, clesDe: clesDe, ceQuiManque: ceQuiManque, oublisRecents: oublisRecents,
    peutConstater: peutConstater, peutAccompagnerReprise: peutAccompagnerReprise,
    phraseEquite: phraseEquite, formuleCalendrier: formuleCalendrier, dureeAvant: dureeAvant,
    // Établi
    etabliDuLaSemaine: etabliDuLaSemaine, etabliTenuLaSemaine: etabliTenuLaSemaine, jourEtabli: jourEtabli,
    prochainEtabli: prochainEtabli, etabliAujourdhui: etabliAujourdhui, tourDesMeneurs: tourDesMeneurs,
    meneurSuivant: meneurSuivant, ordreDuChoix: ordreDuChoix, ordreDuJour: ordreDuJour,
    // transitions
    appliquer: appliquer, appliquerTout: appliquerTout, messageRefus: messageRefus,
    etatInitial: etatInitial, etatAuPas: etatAuPas, semaineSuivante: semaineSuivante, resume: resume
  };

  racine.FQ_ENGINE = FQ_ENGINE;
  if (typeof module !== "undefined" && module.exports) module.exports = FQ_ENGINE;
})(typeof window !== "undefined" ? window : globalThis);
