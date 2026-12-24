/* FQ — Le Monde commun. Moteur de règles (dossier de réalisation, § 4).
   Fonctions pures : état + événement → nouvel état et effets. Aucun accès
   au DOM, à l'horloge ni au stockage. Aucun total par personne n'est
   calculé ni stocké : ce qui se compte par habitant (plafond du jour,
   fleurs du jour, goutte du jour) se dérive des lignes du Journal du jour. */
(function (racine) {
  "use strict";

  var D = (typeof module !== "undefined" && module.exports) ? require("./data.js") : racine.FQDonnees;
  var T = D.terrain;
  var M = {};

  /* ------------------------------------------------------------------ */
  /* Dates (chaînes ISO, calcul en UTC : l'horloge n'est jamais lue)     */
  /* ------------------------------------------------------------------ */
  function versJours(iso) {
    var p = iso.split("-");
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }
  function versIso(jours) {
    var d = new Date(jours * 86400000);
    function z(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getUTCFullYear() + "-" + z(d.getUTCMonth() + 1) + "-" + z(d.getUTCDate());
  }
  function plusJours(iso, n) { return versIso(versJours(iso) + n); }
  function ecart(a, b) { return versJours(a) - versJours(b); }
  /* 1 = lundi … 7 = dimanche */
  function jourSemaine(iso) { return ((versJours(iso) + 3) % 7 + 7) % 7 + 1; }
  function lundiDe(iso) { return plusJours(iso, 1 - jourSemaine(iso)); }
  function age(naissance, date) {
    if (!naissance) return null;
    var n = naissance.split("-"), d = date.split("-");
    var a = +d[0] - +n[0];
    if (d[1] + d[2] < n[1] + n[2]) a -= 1;
    return a;
  }
  function saison(date) {
    var md = date.slice(5);
    if (md >= "12-21" || md < "03-21") return "hiver";
    if (md < "06-21") return "printemps";
    if (md < "09-21") return "ete";
    return "automne";
  }
  /* Premier jour de la saison qui contient « date ». */
  function debutSaison(date) {
    var a = +date.slice(0, 4), md = date.slice(5);
    if (md >= "12-21") return a + "-12-21";
    if (md < "03-21") return (a - 1) + "-12-21";
    if (md < "06-21") return a + "-03-21";
    if (md < "09-21") return a + "-06-21";
    return a + "-09-21";
  }
  var ORDRE_SAISONS = ["hiver", "printemps", "ete", "automne"];
  function saisonPrecedente(date) {
    var veille = plusJours(debutSaison(date), -1);
    /* L'hiver porte l'année où il finit : « Hiver 2027 » se clôt en mars 2027. */
    var s = saison(veille), annee = +veille.slice(0, 4);
    if (s === "hiver" && veille.slice(5) >= "12-21") annee += 1;
    return { saison: s, annee: annee };
  }

  M.plusJours = plusJours;
  M.ecart = ecart;
  M.jourSemaine = jourSemaine;
  M.lundiDe = lundiDe;
  M.age = age;
  M.saison = saison;
  M.saisonPrecedente = saisonPrecedente;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* ------------------------------------------------------------------ */
  /* Valeurs dérivées                                                    */
  /* ------------------------------------------------------------------ */
  function habitantDe(e, id) {
    for (var i = 0; i < e.habitants.length; i++) if (e.habitants[i].id === id) return e.habitants[i];
    return null;
  }
  function residents(e) { return e.habitants.filter(function (h) { return !h.invite; }); }
  /* Habitants visibles ce jour : les résidents, et les invités du jour. */
  function duJour(e) {
    return e.habitants.filter(function (h) { return !h.invite || h.inviteLe === e.date; });
  }
  function estAbsent(e, id, date) {
    date = date || e.date;
    var js = jourSemaine(date), i;
    for (i = 0; i < e.presence.reguliere.length; i++) {
      var r = e.presence.reguliere[i];
      if (r.habitant === id && r.jour === js && r.depuis <= date) return true;
    }
    for (i = 0; i < e.presence.ponctuelle.length; i++) {
      if (e.presence.ponctuelle[i].habitant === id && e.presence.ponctuelle[i].date === date) return true;
    }
    return false;
  }
  function presents(e, date) {
    return residents(e).filter(function (h) { return !estAbsent(e, h.id, date); }).map(function (h) { return h.id; });
  }
  function semaine(e, date) { return Math.floor(ecart(date || e.date, e.famille.lundi1) / 7) + 1; }
  function grainA(e, date) {
    var g = "geste";
    e.grain.passages.forEach(function (p) { if (p.fait && p.fait <= date) g = p.vers; });
    return g;
  }
  function grain(e) { return grainA(e, e.date); }
  function effectif(e) {
    var s = 0;
    residents(e).forEach(function (h) { s += h.quotite; });
    return Math.ceil(s);
  }
  function lignesDuJour(e, date) {
    date = date || e.date;
    return e.journal.filter(function (l) { return l.date === date && !l.annule; });
  }
  var TYPES_MAINS = { coup: 1, vu: 1, brassee: 1 };
  function coupsComptes(e, id, date) {
    return lignesDuJour(e, date).filter(function (l) {
      return TYPES_MAINS[l.type] && l.comptes.indexOf(id) >= 0;
    }).length;
  }
  function aParticipe(e, id, date) {
    return lignesDuJour(e, date).some(function (l) {
      return TYPES_MAINS[l.type] && l.donnees.h.indexOf(id) >= 0;
    });
  }
  function brasPleins(e, id) {
    return grain(e) === "geste" && coupsComptes(e, id) >= e.reglages.plafondCoups;
  }
  function fleursOffertes(e, id) {
    return lignesDuJour(e).filter(function (l) { return l.type === "fleur" && l.donnees.de === id; }).length;
  }
  function aBuAujourdhui(e, id) {
    return lignesDuJour(e).some(function (l) { return l.type === "goutte" && l.donnees.h === id; });
  }
  function braisesDuJour(e) {
    var s = 0;
    lignesDuJour(e).forEach(function (l) { if (l.type === "braise") s += l.gain.braises; });
    return s;
  }
  function reparationFaite(e) {
    return lignesDuJour(e).some(function (l) { return l.type === "reparation" && l.gain.pierres > 0; });
  }
  function soleil(e) {
    return lignesDuJour(e).some(function (l) { return l.type === "toutes_mains"; });
  }
  function besoinsPris(e) {
    var pris = {};
    lignesDuJour(e).forEach(function (l) { if (l.type === "coup" && l.donnees.besoin) pris[l.donnees.besoin] = true; });
    return pris;
  }
  function enBrume(e) {
    var g = grain(e);
    return !!e.reglages.brume && !e.presence.pause && (g === "geste" || g === "jour") &&
      ecart(e.date, e.derniereSaisie) >= e.reglages.brumeJours;
  }
  function etatChantier(e) {
    var c = e.chantier;
    if (!c) return { etat: "aucun" };
    if (c.reel) return { etat: "reel", ouvrage: c.ouvrage };
    function m(cle) {
      return { a: e.matieres[cle], cout: c.cout[cle], manque: Math.max(0, c.cout[cle] - e.matieres[cle]) };
    }
    var r = { ouvrage: c.ouvrage, buches: m("buches"), pierres: m("pierres"), braises: m("braises") };
    if (r.buches.manque > 0 || r.pierres.manque > 0) r.etat = "en_cours";
    else if (r.braises.manque > 0) r.etat = "manque_braises";
    else r.etat = "pret";
    return r;
  }
  function veilleeTenueCetteSemaine(e) {
    return e.veillee.tenues > 0 && e.veillee.derniere >= lundiDe(e.date);
  }
  function passageDu(e) {
    var s = semaine(e) + 1;
    for (var i = 0; i < e.grain.passages.length; i++) {
      var p = e.grain.passages[i];
      if (!p.fait) return (p.semaine + 4 * p.reports <= s) ? p : null;
    }
    return null;
  }
  /* Dates d'effet des passages, prévues ou décidées (frise de l'Atelier). */
  function datesGrains(e) {
    return e.grain.passages.map(function (p) {
      return { vers: p.vers, date: p.fait || plusJours(e.famille.lundi1, 7 * (p.semaine - 1 + 4 * p.reports)), fait: !!p.fait };
    });
  }
  function saisonDue(e) {
    /* La saison qui vient de finir n'a pas encore sa page. */
    var prec = saisonPrecedente(e.date);
    if (debutSaison(e.date) <= e.famille.installeLe) return null;
    var faite = e.pages.some(function (p) { return p.saison === prec.saison && p.annee === prec.annee; });
    return faite ? null : prec;
  }

  M.habitant = habitantDe;
  M.residents = residents;
  M.duJour = duJour;
  M.estAbsent = estAbsent;
  M.presents = presents;
  M.semaine = semaine;
  M.grain = grain;
  M.effectif = effectif;
  M.lignesDuJour = lignesDuJour;
  M.coupsComptes = coupsComptes;
  M.brasPleins = brasPleins;
  M.fleursOffertes = fleursOffertes;
  M.aBuAujourdhui = aBuAujourdhui;
  M.braisesDuJour = braisesDuJour;
  M.reparationFaite = reparationFaite;
  M.soleil = soleil;
  M.besoinsPris = besoinsPris;
  M.enBrume = enBrume;
  M.etatChantier = etatChantier;
  M.veilleeTenueCetteSemaine = veilleeTenueCetteSemaine;
  M.passageDu = passageDu;
  M.datesGrains = datesGrains;
  M.saisonDue = saisonDue;

  /* ------------------------------------------------------------------ */
  /* R23 — interface(etat) : ce qui est visible à chaque grain (§ 5.10)  */
  /* ------------------------------------------------------------------ */
  M.interface = function (e) {
    var g = grain(e);
    var rang = { geste: 0, jour: 1, semaine: 2, saison: 3, eteint: 4 }[g];
    return {
      grain: g,
      besoins: rang === 0,
      pictogrammes: rang === 0,
      brassee: rang === 1,
      brasPleins: rang === 0,
      soleil: rang <= 1,
      vu: rang <= 2, vuTaille: rang === 0, vuBuches: rang <= 1,
      fleur: rang <= 2, braise: rang <= 2, reparation: rang <= 2,
      goutteDuJour: rang <= 1, gouttesVeillee: rang === 2,
      brume: rang <= 1,
      repos: ["complete", "sans_besoins", "carte", "carte", "affiche"][rang],
      veillee: rang <= 2 ? "guidee" : (rang === 3 ? "page" : "non"),
      recolte: rang <= 1, questionSemaine: rang === 2,
      cartes: rang <= 2,
      chantierReel: rang === 3,
      tas: rang <= 3, chiffres: rang <= 2,
      saisie: rang <= 2,
      premiereFois: rang <= 2,
      carnet: rang <= 2 ? "complet" : "lecture",
      journal: ["geste", "brassee", "semaine", "mois", "lecture"][rang],
      atelier: rang <= 3,
      atelierBesoins: rang === 0, atelierRegles: rang <= 1 ? "completes" : (rang === 2 ? "veillee" : "aucune"),
      rail: rang <= 2 ? ["vallee", "chantier", "carnet", "veillee", "journal", "atelier"]
        : (rang === 3 ? ["vallee", "chantier", "carnet", "journal", "atelier"] : ["journal"])
    };
  };

  /* ------------------------------------------------------------------ */
  /* Création de l'état (fin de J0)                                      */
  /* ------------------------------------------------------------------ */
  M.creerEtat = function (f) {
    f = clone(f);
    var e = {
      version: 1,
      famille: f.famille,
      date: f.famille.installeLe,
      habitants: f.habitants,
      reglages: {
        besoins: f.besoins,
        jourVeillee: 7, heureVeillee: "18:30",
        plafondCoups: 3, bonusPlusieurs: 1, agePetitesMains: 8,
        brume: true, brumeJours: 3,
        fetes: f.fetes,
        rangFete: { petit: 0, ouvrage: 0, saison: 0 }
      },
      presence: { reguliere: [], ponctuelle: [], pause: false },
      charte: f.charte,
      matieres: { buches: 0, pierres: 0, braises: 3, lanternes: 0 },
      chantier: null,
      ouvrages: [],
      zones: { rive: { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null },
               colline: { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null } },
      tour: { ordre: f.habitants.map(function (h) { return h.id; }), prochain: 0 },
      gardien: f.habitants[0].id,
      grandOuvertLe: null,
      pousses: f.pousses,
      arbres: [],
      savoirs: f.savoirs,
      cairns: [], empreintes: [], fleurs: [],
      carte: { enCours: null, tireeLe: null, refusUtilise: false, reussies: [] },
      animaux: [],
      deblocages: { vergerBanc: false, preFleuri: false, sentierEclaire: false, sentierPremieresFois: false },
      veillee: { tenues: 0, derniere: f.famille.installeLe, enCours: null, precedente: null },
      grain: { passages: [
        { vers: "jour", semaine: 9, reports: 0, fait: null }, { vers: "semaine", semaine: 18, reports: 0, fait: null },
        { vers: "saison", semaine: 36, reports: 0, fait: null }, { vers: "eteint", semaine: 53, reports: 0, fait: null }] },
      pages: [], pagesMois: [],
      derniereSaisie: f.famille.installeLe,
      journal: [{ id: "j1", date: f.famille.installeLe, type: "installation", donnees: { vote: f.vote },
                  gain: { buches: 0, pierres: 0, braises: 3 }, comptes: [], note: null, annule: false }],
      seq: 2
    };
    e.chantier = ouvrirChantier(e, f.chantier);
    return e;
  };
  M.etatInitial = function (idFamille) { return M.creerEtat(D.familles[idFamille || "lefevre"]); };

  function coutDe(e, idOuvrage) {
    var t = D.tailles[D.ouvragesParId[idOuvrage].taille];
    return { buches: t.taux * effectif(e), pierres: t.pierres, braises: t.braises };
  }
  function ouvrirChantier(e, idOuvrage) {
    return { ouvrage: idOuvrage, ouvertLe: e.date, reel: false, cout: coutDe(e, idOuvrage), etapes: [] };
  }
  M.coutDe = coutDe;

  /* ------------------------------------------------------------------ */
  /* Outils d'écriture                                                   */
  /* ------------------------------------------------------------------ */
  function refus(cle, variables) { return { refus: { type: "refus", cle: cle, variables: variables || {} } }; }
  function message(fx, cle, variables) { fx.push({ type: "message", cle: cle, variables: variables || {} }); }

  function toucher(e, fx) {
    if (enBrume(e)) message(fx, "brume_levee");
    e.derniereSaisie = e.date;
  }
  function ecrire(e, fx, type, donnees, gain, comptes, note) {
    var l = { id: "j" + e.seq, date: e.date, type: type, donnees: donnees || {},
              gain: { buches: (gain && gain.buches) || 0, pierres: (gain && gain.pierres) || 0, braises: (gain && gain.braises) || 0 },
              comptes: comptes || [], note: note || null, annule: false };
    if (e.veillee.enCours) l.v = true;
    e.seq += 1;
    if (type !== "ellipse" && type !== "pause" && type !== "toutes_mains") toucher(e, fx);
    e.journal.push(l);
    return l;
  }
  function ajouterBraises(e, fx, n) {
    var avant = e.matieres.braises;
    e.matieres.braises += n;
    var trop = 0;
    if (e.matieres.braises > D.FEU_PLEIN) {
      trop = e.matieres.braises - D.FEU_PLEIN;
      e.matieres.braises = D.FEU_PLEIN;
      e.matieres.lanternes += trop;
      fx.push({ type: "lanterne", n: trop });
    }
    if (e.matieres.braises > avant) fx.push({ type: "gain", matiere: "braises", n: e.matieres.braises - avant });
    return trop;
  }
  function deblocages(e, fx) {
    function d(cle, vrai) {
      if (vrai && !e.deblocages[cle]) { e.deblocages[cle] = true; fx.push({ type: "deblocage", id: cle }); }
    }
    d("vergerBanc", e.arbres.length >= 5);
    d("preFleuri", e.fleurs.length >= 20);
    d("sentierEclaire", e.matieres.lanternes >= 10);
    d("sentierPremieresFois", e.cairns.length >= 10);
  }
  function prochainNumero(liste, prefixe) {
    var max = 0;
    liste.forEach(function (x) { var n = parseInt(x.id.slice(prefixe.length), 10); if (n > max) max = n; });
    return prefixe + (max + 1);
  }
  function verifierHabitants(e, ids, pourCoup) {
    if (!Array.isArray(ids) || !ids.length) return "qui";
    var vus = {};
    for (var i = 0; i < ids.length; i++) {
      var h = habitantDe(e, ids[i]);
      if (!h || vus[ids[i]]) return "inconnu";
      vus[ids[i]] = true;
      if (h.invite && h.inviteLe !== e.date) return "inconnu";
      if (pourCoup && !h.invite && estAbsent(e, h.id)) return "absent";
    }
    return null;
  }

  /* ------------------------------------------------------------------ */
  /* R1 — valeur d'un coup de main                                       */
  /* ------------------------------------------------------------------ */
  function valeur(e, h, base, options) {
    options = options || {};
    var comptes = options.horsPlafond ? h.slice() : h.filter(function (id) {
      return coupsComptes(e, id) < e.reglages.plafondCoups;
    });
    if (!comptes.length) return { v: 0, comptes: [], note: "bras_pleins" };
    var v = base, note = null;
    if (!options.sansPetitesMains && h.length === 1) {
      var a = age(habitantDe(e, h[0]).naissance, e.date);
      if (a !== null && a < e.reglages.agePetitesMains && v < 3) { v += 1; note = "petites_mains"; }
    }
    if (comptes.length >= 2 && e.reglages.bonusPlusieurs > 0) { v += e.reglages.bonusPlusieurs; note = "a_plusieurs"; }
    return { v: v, comptes: comptes, note: note };
  }
  M.valeurCoup = function (e, h, g) { return valeur(e, h, D.coupsParId[g].buches); };

  /* R3 — la journée à toutes mains                                      */
  function toutesMains(e, fx, apresIndex) {
    var g = grainA(e, e.date);
    if (g !== "geste" && g !== "jour") return;
    if (soleil(e)) return;
    var p = presents(e);
    if (p.length < 2) return;
    for (var i = 0; i < p.length; i++) if (!aParticipe(e, p[i])) return;
    var l = { id: "j" + e.seq, date: e.date, type: "toutes_mains", donnees: { n: p.length },
              gain: { buches: p.length, pierres: 0, braises: 0 }, comptes: [], note: "toutes_mains", annule: false };
    e.seq += 1;
    if (typeof apresIndex === "number") e.journal.splice(apresIndex + 1, 0, l); else e.journal.push(l);
    e.matieres.buches += p.length;
    if (fx) { fx.push({ type: "soleil", n: p.length }); fx.push({ type: "gain", matiere: "buches", n: p.length }); }
  }

  /* R12 — carnet et cairns                                              */
  function savoirFaire(e, fx, h, s, libelle) {
    var avant = {}, cairnCree = null;
    h.forEach(function (id) {
      if (!e.savoirs[id]) e.savoirs[id] = {};
      avant[id] = e.savoirs[id][s] ? clone(e.savoirs[id][s]) : null;
    });
    var sachants = h.filter(function (id) { return e.savoirs[id][s] && e.savoirs[id][s].etat === "seul"; });
    function avec(id, par) {
      var c = e.savoirs[id][s];
      if (!c) e.savoirs[id][s] = { etat: "avec", montrePar: [par], depuis: e.date };
      else if (c.montrePar.indexOf(par) < 0) c.montrePar.push(par);
      if (fx) message(fx, "avec", { h: id, par: par });
    }
    if (sachants.length) {
      h.forEach(function (id) { if (sachants.indexOf(id) < 0) avec(id, sachants[0]); });
    } else {
      var premier = h[0];
      var montre = e.savoirs[premier][s] ? e.savoirs[premier][s].montrePar.slice() : [];
      e.savoirs[premier][s] = { etat: "seul", montrePar: montre, depuis: e.date };
      var c = { id: prochainNumero(e.cairns, "c"), habitant: premier, savoir: s, libelle: libelle || null,
                date: e.date, montrePar: montre, x: null, y: null };
      e.cairns.push(c);
      cairnCree = c.id;
      if (fx) { fx.push({ type: "cairn", id: c.id }); message(fx, "premier_seul", { h: premier }); }
      h.slice(1).forEach(function (id) { avec(id, premier); });
    }
    var change = cairnCree !== null || h.some(function (id) {
      return JSON.stringify(avant[id]) !== JSON.stringify(e.savoirs[id][s] || null);
    });
    return change ? { savoir: s, avant: avant, cairn: cairnCree } : null;
  }

  /* ------------------------------------------------------------------ */
  /* Les événements                                                      */
  /* ------------------------------------------------------------------ */
  var GELES_EN_PAUSE = { coup: 1, vu: 1, brassee: 1, fleur: 1, goutte: 1, braise: 1, reparation: 1,
                         premiere_fois: 1, veillee_ouvrir: 1, annuler: 1 };
  var H = {};

  H.date = function (e, v, fx) {
    if (typeof v.d !== "string" || v.d < e.date) return refus("date_passee");
    if (v.d === e.date) return;
    if (e.veillee.enCours) clore(e, fx);
    e.date = v.d;
  };

  /* R2 — coup de main */
  H.coup = function (e, v, fx) {
    if (grain(e) !== "geste") return refus("grain");
    var g = D.coupsParId[v.g];
    if (!g) return refus("inconnu");
    var k = verifierHabitants(e, v.h, true);
    if (k) return refus(k);
    var r = valeur(e, v.h, g.buches);
    var donnees = { h: v.h.slice(), g: v.g };
    if (v.besoin) donnees.besoin = v.besoin;
    var l = ecrire(e, fx, "coup", donnees, { buches: r.v }, r.comptes, r.note);
    apresMains(e, fx, v.h, r);
    var s = g.etoile ? savoirFaire(e, fx, v.h, v.g) : null;
    if (s) l.carnet = s;
    toutesMains(e, fx);
  };
  function apresMains(e, fx, h, r) {
    if (r.v > 0) {
      e.matieres.buches += r.v;
      fx.push({ type: "gain", matiere: "buches", n: r.v });
      message(fx, "tas_grandi");
    }
    if (r.note === "petites_mains") message(fx, "petites_mains", { h: h[0], age: age(habitantDe(e, h[0]).naissance, e.date) });
    if (r.note === "a_plusieurs") message(fx, "a_plusieurs");
    if (grain(e) === "geste") {
      h.forEach(function (id) {
        if (coupsComptes(e, id) >= e.reglages.plafondCoups) {
          message(fx, "bras_pleins", { h: id, deja: r.comptes.indexOf(id) < 0 });
        }
      });
    }
  }

  /* R4 — « J'ai vu que… » */
  H.vu = function (e, v, fx) {
    var g = grain(e);
    if (g === "saison" || g === "eteint") return refus("grain");
    var k = verifierHabitants(e, v.h, true);
    if (k) return refus(k);
    var taille = v.taille || 2;
    if (g === "geste" && [1, 2, 3].indexOf(taille) < 0) return refus("valeur_refusee");
    var r = { v: 0, comptes: [], note: null };
    if (g === "geste") {
      r = valeur(e, v.h, taille, { sansPetitesMains: true });
    } else if (g === "jour") {
      r.comptes = v.h.filter(function (id) { return coupsComptes(e, id) < 1; });
      r.v = D.BRASSEE * r.comptes.length;
    }
    var donnees = { h: v.h.slice(), voix: v.voix || null };
    if (g === "geste") donnees.taille = taille;
    var l = ecrire(e, fx, "vu", donnees, { buches: r.v }, r.comptes, r.note);
    e.empreintes.push({ id: "p" + l.id, habitants: v.h.slice(), date: e.date, taille: g === "geste" ? taille : 2,
                        voix: v.voix || null, ecoutee: false, journal: l.id });
    message(fx, "empreinte");
    apresMains(e, fx, v.h, r);
    if (g !== "semaine") toutesMains(e, fx);
  };

  /* R5 — brassée */
  H.brassee = function (e, v, fx) {
    if (grain(e) !== "jour") return refus("grain");
    var k = verifierHabitants(e, [v.h], true);
    if (k) return refus(k);
    if (coupsComptes(e, v.h) >= 1) return refus("deja_brassee");
    ecrire(e, fx, "brassee", { h: [v.h] }, { buches: D.BRASSEE }, [v.h], null);
    e.matieres.buches += D.BRASSEE;
    fx.push({ type: "gain", matiere: "buches", n: D.BRASSEE });
    message(fx, "tas_grandi");
    toutesMains(e, fx);
  };

  /* R6 — fleur */
  H.fleur = function (e, v, fx) {
    if (!M.interface(e).fleur) return refus("grain");
    if (verifierHabitants(e, [v.de]) || !habitantDe(e, v.a)) return refus("inconnu");
    if (v.de === v.a) return refus("fleur_a_soi");
    if (fleursOffertes(e, v.de) >= D.FLEURS_JOUR) return refus("fleurs_pleines");
    var l = ecrire(e, fx, "fleur", { de: v.de, a: v.a, voix: v.voix || null });
    e.fleurs.push({ id: "f" + l.id, de: v.de, a: v.a, date: e.date, voix: v.voix || null, ecoutee: false, journal: l.id });
    message(fx, "fleur");
  };

  /* R7 — goutte */
  H.goutte = function (e, v, fx) {
    if (!M.interface(e).goutteDuJour) return refus("grain");
    if (verifierHabitants(e, [v.h])) return refus("inconnu");
    var p = e.pousses[v.h];
    if (!p) return refus("pas_de_pousse");
    if (aBuAujourdhui(e, v.h)) return refus("deja_bu");
    var avant = p.gouttes;
    p.gouttes = Math.min(p.seuil, p.gouttes + 1);
    ecrire(e, fx, "goutte", { h: v.h, n: p.gouttes - avant });
    message(fx, "goutte", { h: v.h });
    if (p.gouttes >= p.seuil) message(fx, "seuil_atteint", { h: v.h, n: p.seuil });
  };

  /* R8 — braise */
  H.braise = function (e, v, fx) {
    if (!M.interface(e).braise) return refus("grain");
    var m = D.momentsParId[v.m];
    if (!m) return refus("inconnu");
    var g = Math.max(0, Math.min(m.braises, D.BRAISES_JOUR - braisesDuJour(e)));
    ecrire(e, fx, "braise", { m: v.m }, { braises: g });
    if (g === 0) { message(fx, "feu_nourri"); return; }
    var trop = ajouterBraises(e, fx, g);
    message(fx, trop > 0 ? "feu_plein" : "feu_pris", { n: trop });
  };

  /* R9 — réparation */
  H.reparation = function (e, v, fx) {
    if (!M.interface(e).reparation) return refus("grain");
    if (!Array.isArray(v.h) || v.h.length !== 2 || verifierHabitants(e, v.h)) return refus("deux_visages");
    var deja = reparationFaite(e);
    ecrire(e, fx, "reparation", { h: v.h.slice() }, { pierres: deja ? 0 : 1 });
    if (deja) { message(fx, "pierre_deja_posee"); return; }
    e.matieres.pierres += 1;
    fx.push({ type: "gain", matiere: "pierres", n: 1 });
    message(fx, "pierre");
  };

  /* Première fois, par le Carnet */
  H.premiere_fois = function (e, v, fx) {
    if (!M.interface(e).premiereFois) return refus("grain");
    if (D.savoirs.indexOf(v.s) < 0) return refus("inconnu");
    var h = [v.h].concat(v.avec || []);
    if (verifierHabitants(e, h)) return refus("inconnu");
    var c = e.savoirs[v.h] && e.savoirs[v.h][v.s];
    if (c && c.etat === "seul") return refus("deja_seul");
    var l = ecrire(e, fx, "premiere_fois", { h: v.h, s: v.s, avec: (v.avec || []).slice(), libelle: v.libelle || null });
    var s = savoirFaire(e, fx, h, v.s, v.libelle);
    if (s) l.carnet = s;
  };

  H.cairn_poser = function (e, v) {
    var c = null;
    e.cairns.forEach(function (x) { if (x.id === v.c) c = x; });
    if (!c) return refus("inconnu");
    var z = T.zoneDe(v.x, v.y);
    if (z === "eau" || z === "hors") return refus("cairn_eau");
    if ((z === "rive" || z === "colline") && !e.zones[z].ouverte) return refus("cairn_ferme");
    c.x = Math.round(v.x); c.y = Math.round(v.y);
  };

  /* R10 — annuler, recompter */
  var RETIRABLES = { coup: 1, vu: 1, brassee: 1, fleur: 1, goutte: 1, braise: 1, reparation: 1, premiere_fois: 1 };
  H.annuler = function (e, v, fx) {
    var l = null;
    e.journal.forEach(function (x) { if (x.id === v.j) l = x; });
    if (!l || l.annule) return refus("inconnu");
    if (!RETIRABLES[l.type]) return refus("pas_retirable");
    if (l.date < lundiDe(e.date)) return refus("ligne_ancienne");
    if (TYPES_MAINS[l.type]) {
      var ancien = totalMains(e, l.date);
      l.annule = true;
      recompter(e, l.date);
      var diff = totalMains(e, l.date) - ancien;
      e.matieres.buches = Math.max(0, e.matieres.buches + diff);
      if (l.type === "vu") e.empreintes = e.empreintes.filter(function (p) { return p.journal !== l.id; });
    } else if (l.type === "fleur") {
      l.annule = true;
      e.fleurs = e.fleurs.filter(function (f) { return f.journal !== l.id; });
    } else if (l.type === "goutte") {
      l.annule = true;
      var p = e.pousses[l.donnees.h];
      if (p) p.gouttes = Math.max(0, p.gouttes - (l.donnees.n === undefined ? 1 : l.donnees.n));
    } else if (l.type === "braise") {
      var avant = 0, apres = 0, reste = D.BRAISES_JOUR;
      e.journal.forEach(function (x) { if (x.date === l.date && x.type === "braise" && !x.annule) avant += x.gain.braises; });
      l.annule = true;
      e.journal.forEach(function (x) {
        if (x.date === l.date && x.type === "braise" && !x.annule) {
          x.gain.braises = Math.min(D.momentsParId[x.donnees.m].braises, reste);
          reste -= x.gain.braises; apres += x.gain.braises;
        }
      });
      e.matieres.braises = Math.max(0, Math.min(D.FEU_PLEIN, e.matieres.braises - (avant - apres)));
    } else if (l.type === "reparation") {
      l.annule = true;
      if (l.gain.pierres > 0) e.matieres.pierres = Math.max(0, e.matieres.pierres - 1);
    } else {
      l.annule = true;
    }
    if (l.carnet) defaireCarnet(e, l);
    message(fx, "retire");
  };
  function defaireCarnet(e, l) {
    var c = l.carnet;
    Object.keys(c.avant).forEach(function (id) {
      if (c.avant[id]) e.savoirs[id][c.savoir] = c.avant[id]; else delete e.savoirs[id][c.savoir];
    });
    if (c.cairn) e.cairns = e.cairns.filter(function (x) { return x.id !== c.cairn; });
    delete l.carnet;
  }
  function totalMains(e, date) {
    var s = 0;
    e.journal.forEach(function (l) {
      if (l.date === date && !l.annule && (TYPES_MAINS[l.type] || l.type === "toutes_mains")) s += l.gain.buches;
    });
    return s;
  }
  /* Rejoue la journée dans l'ordre, depuis des compteurs à zéro. */
  function recompter(e, date) {
    var vraie = e.date;
    e.journal = e.journal.filter(function (l) { return !(l.date === date && l.type === "toutes_mains"); });
    var lignes = e.journal.filter(function (l) { return l.date === date && !l.annule && TYPES_MAINS[l.type]; });
    lignes.forEach(function (l) { l.comptes = []; l.gain.buches = 0; l.note = null; l.attente = true; });
    e.date = date;
    var g = grainA(e, date);
    lignes.forEach(function (l) {
      var r;
      delete l.attente;
      if (l.type === "coup") r = valeur(e, l.donnees.h, D.coupsParId[l.donnees.g].buches);
      else if (l.type === "vu") {
        if (g === "geste") r = valeur(e, l.donnees.h, l.donnees.taille || 2, { sansPetitesMains: true });
        else {
          r = { comptes: g === "jour" ? l.donnees.h.filter(function (id) { return coupsComptes(e, id) < 1; }) : [], note: null };
          r.v = D.BRASSEE * r.comptes.length;
        }
      } else r = { v: D.BRASSEE, comptes: l.donnees.h.slice(), note: null };
      l.comptes = r.comptes; l.gain.buches = r.v; l.note = r.note;
      /* Le soleil se relève là où la condition redevient vraie. */
      var avantSoleil = e.matieres.buches;
      toutesMainsJusqua(e, l);
      e.matieres.buches = avantSoleil;
    });
    e.date = vraie;
  }
  function toutesMainsJusqua(e, ligne) {
    /* Ne regarde que les lignes déjà recomptées (les suivantes sont « en attente »). */
    var p = presents(e);
    if (p.length < 2 || soleil(e)) return;
    var g = grainA(e, e.date);
    if (g !== "geste" && g !== "jour") return;
    var faites = lignesDuJour(e).filter(function (l) { return TYPES_MAINS[l.type] && !l.attente; });
    for (var i = 0; i < p.length; i++) {
      var id = p[i];
      if (!faites.some(function (l) { return l.donnees.h.indexOf(id) >= 0; })) return;
    }
    toutesMains(e, null, e.journal.indexOf(ligne));
  }

  /* Présence, pause, invités, réglages */
  H.absence = function (e, v) {
    if (!habitantDe(e, v.h)) return refus("inconnu");
    var d = v.d || e.date;
    e.presence.ponctuelle = e.presence.ponctuelle.filter(function (a) { return !(a.habitant === v.h && a.date === d); });
    if (v.absent) e.presence.ponctuelle.push({ habitant: v.h, date: d });
  };
  H.presence_reguliere = function (e, v) {
    if (!habitantDe(e, v.h) || !(v.jour >= 1 && v.jour <= 7)) return refus("inconnu");
    e.presence.reguliere = e.presence.reguliere.filter(function (a) { return !(a.habitant === v.h && a.jour === v.jour); });
    if (v.absent) e.presence.reguliere.push({ habitant: v.h, jour: v.jour, depuis: plusJours(e.date, 1) });
  };
  H.pause = function (e, v, fx) {
    if (!!v.active === e.presence.pause) return;
    e.presence.pause = !!v.active;
    ecrire(e, fx, "pause", { active: !!v.active });
    if (!v.active) e.derniereSaisie = e.date;
    message(fx, v.active ? "vallee_dort" : "vallee_reveil");
  };
  H.invite = function (e, v, fx) {
    var prenom = (v.prenom || "").trim().slice(0, 16);
    if (!prenom) return refus("valeur_refusee");
    var id = "inv" + e.seq;
    e.seq += 1;
    e.habitants.push({ id: id, prenom: prenom, naissance: null, adulte: false, ruban: D.RUBAN_INVITE, marque: "rond_ouvert",
                       quotite: 0, invite: true, inviteLe: e.date });
    message(fx, "invite", { h: id });
  };
  H.reglage = function (e, v) {
    var r = e.reglages, x = v.valeur;
    function entier(min, max) { return typeof x === "number" && x === Math.round(x) && x >= min && x <= max; }
    switch (v.cle) {
      case "besoins":
        if (!Array.isArray(x) || x.length < 6 || x.length > 10) return refus("besoins_bornes");
        for (var i = 0; i < x.length; i++) if (!D.coupsParId[x[i].geste] || D.coupsParId[x[i].geste].parent) return refus("inconnu");
        r.besoins = clone(x); break;
      case "jourVeillee": if (!entier(1, 7)) return refus("valeur_refusee"); r.jourVeillee = x; break;
      case "heureVeillee": if (!/^\d\d:\d\d$/.test(x)) return refus("valeur_refusee"); r.heureVeillee = x; break;
      case "plafondCoups": if (!entier(1, 5)) return refus("valeur_refusee"); r.plafondCoups = x; break;
      case "bonusPlusieurs": if (!entier(0, 2)) return refus("valeur_refusee"); r.bonusPlusieurs = x; break;
      case "brume": r.brume = !!x; break;
      case "brumeJours": if (!entier(2, 7)) return refus("valeur_refusee"); r.brumeJours = x; break;
      case "fetes":
        var listes = ["petit", "ouvrage", "saison"];
        for (var j = 0; j < listes.length; j++) {
          var li = x && x[listes[j]];
          if (!Array.isArray(li) || !li.length) return refus("fetes_bornes");
          for (var k = 0; k < li.length; k++) if (!D.fetesParId[li[k]]) return refus("inconnu");
        }
        r.fetes = clone(x);
        listes.forEach(function (n) { r.rangFete[n] = r.rangFete[n] % r.fetes[n].length; });
        break;
      default: return refus("inconnu");
    }
  };

  /* ------------------------------------------------------------------ */
  /* R13 — la Veillée                                                    */
  /* ------------------------------------------------------------------ */
  function V(e) { return e.veillee.enCours; }
  H.veillee_ouvrir = function (e, v, fx) {
    if (V(e)) return refus("deja_fait");
    if (M.interface(e).veillee !== "guidee") return refus("grain");
    if (veilleeTenueCetteSemaine(e)) return refus("veillee_deja");
    e.veillee.enCours = {
      date: e.date, gardien: e.gardien, express: !!v.express,
      feu: null, ecoutes: null, recolte: {}, recolteBuches: 0, recolteGestes: 0,
      accords: [], accordsVus: [], reecrits: [],
      semaine: null, inauguration: null, paye: false,
      propositions: {}, vote: null,
      pousses: [], choisies: [], gouttes: {},
      bilan: null, tiree: null, refusee: null,
      grain: null, feteSaison: null, prochainGardien: null
    };
    ecrire(e, fx, "veillee_ouvrir", { express: !!v.express, gardien: e.gardien });
  };
  H.feu = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (V(e).feu) return refus("deja_fait");
    ecrire(e, fx, "feu", {}, { braises: D.BRAISES_VEILLEE });
    var trop = ajouterBraises(e, fx, D.BRAISES_VEILLEE);
    V(e).feu = { braises: e.matieres.braises, lanternes: trop };
  };
  H.ecoute = function (e) {
    if (!V(e)) return refus("pas_de_veillee");
    if (!V(e).ecoutes) V(e).ecoutes = { empreintes: [], fleurs: [] };
    var rec = V(e).ecoutes;
    function marquer(liste, max, sortie) {
      var n = 0;
      liste.forEach(function (x) {
        if (!x.ecoutee && n < max) { x.ecoutee = true; x.ecouteeLe = e.date; sortie.push(x.id); n += 1; }
      });
    }
    if (!rec.empreintes.length) marquer(e.empreintes, 5, rec.empreintes);
    if (!rec.fleurs.length) marquer(e.fleurs, 3, rec.fleurs);
  };
  H.recolte = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (V(e).express) return refus("express");
    var g = grain(e);
    if (g !== "geste" && g !== "jour") return refus("grain");
    var k = verifierHabitants(e, v.h);
    if (k) return refus(k);
    var rec = V(e).recolte;
    for (var i = 0; i < v.h.length; i++) if ((rec[v.h[i]] || 0) >= D.RECOLTE_MAX) return refus("recolte_pleine", { h: v.h[i] });
    var val;
    if (g === "jour") val = D.BRASSEE * v.h.length;
    else if (v.g) {
      if (!D.coupsParId[v.g]) return refus("inconnu");
      val = valeur(e, v.h, D.coupsParId[v.g].buches, { horsPlafond: true }).v;
    } else {
      if ([1, 2, 3].indexOf(v.taille) < 0) return refus("valeur_refusee");
      val = valeur(e, v.h, v.taille, { horsPlafond: true, sansPetitesMains: true }).v;
    }
    var donnees = { h: v.h.slice() };
    if (v.g) donnees.g = v.g; else if (v.taille) donnees.taille = v.taille;
    ecrire(e, fx, "recolte", donnees, { buches: val }, v.h.slice(), "recolte");
    v.h.forEach(function (id) { rec[id] = (rec[id] || 0) + 1; });
    V(e).recolteBuches += val;
    V(e).recolteGestes += 1;
    e.matieres.buches += val;
    fx.push({ type: "gain", matiere: "buches", n: val });
    message(fx, "tas_grandi");
  };

  /* R14 — accords */
  function accordDe(e, id) {
    for (var i = 0; i < e.charte.length; i++) if (e.charte[i].id === id) return e.charte[i];
    return null;
  }
  H.accord = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    var a = accordDe(e, v.a);
    if (!a) return refus("inconnu");
    if (V(e).accordsVus.indexOf(v.a) >= 0) return refus("deja_fait");
    var n = v.tenu ? 2 : 1;
    ecrire(e, fx, "accord", { a: v.a, tenu: !!v.tenu, texte: a.texte }, { pierres: n });
    e.matieres.pierres += n;
    fx.push({ type: "gain", matiere: "pierres", n: n });
    V(e).accordsVus.push(v.a);
    V(e).accords.push({ a: v.a, tenu: !!v.tenu, pierres: n });
    if (v.tenu) a.nonTenuDeSuite = 0;
    else {
      a.nonTenuDeSuite += 1;
      if (a.nonTenuDeSuite >= 2) { a.aReecrire = true; message(fx, "accord_a_reecrire", { a: a.id }); }
    }
  };
  H.accord_reecrire = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    var a = accordDe(e, v.a);
    if (!a || !a.aReecrire) return refus("pas_a_reecrire");
    var texte = (v.texte || "").trim(), consequence = (v.consequence || "").trim();
    if (!texte) return refus("valeur_refusee");
    ecrire(e, fx, "accord_reecrire", { a: v.a, texte: texte, consequence: consequence, ancien: a.texte });
    a.texte = texte; a.consequence = consequence;
    a.version += 1; a.nonTenuDeSuite = 0; a.aReecrire = false;
    V(e).reecrits.push(v.a);
    message(fx, "accord_reecrit");
  };
  H.accord_proposer = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (e.charte.length >= 5) return refus("trop_accords");
    var texte = (v.texte || "").trim();
    if (!texte) return refus("valeur_refusee");
    var a = { id: prochainNumero(e.charte, "a"), modele: v.modele || null, texte: texte, consequence: (v.consequence || "").trim(),
              version: 1, nonTenuDeSuite: 0, aReecrire: false };
    e.charte.push(a);
    ecrire(e, fx, "accord_proposer", { a: a.id, texte: texte });
  };
  H.accord_retirer = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (!accordDe(e, v.a)) return refus("inconnu");
    if (e.charte.length <= 3) return refus("pas_assez_accords");
    var texte = accordDe(e, v.a).texte;
    e.charte = e.charte.filter(function (a) { return a.id !== v.a; });
    ecrire(e, fx, "accord_retirer", { a: v.a, texte: texte });
  };

  /* R20 — la semaine (grain de la semaine) */
  H.semaine = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (grain(e) !== "semaine") return refus("grain");
    if (V(e).semaine) return refus("deja_fait");
    if (!D.SEMAINE[v.niveau]) return refus("valeur_refusee");
    var n = D.SEMAINE[v.niveau] * effectif(e);
    ecrire(e, fx, "semaine", { niveau: v.niveau }, { buches: n });
    e.matieres.buches += n;
    V(e).semaine = { niveau: v.niveau, buches: n };
    fx.push({ type: "gain", matiere: "buches", n: n });
  };

  /* R15, R16 — inaugurer, signer, nommer */
  function tourSuivant(e) {
    var id = e.tour.ordre[e.tour.prochain];
    e.tour.prochain = (e.tour.prochain + 1) % e.tour.ordre.length;
    return id;
  }
  /* Qui signera quoi si l'on inaugurait maintenant (lecture seule). */
  M.attributionPrevue = function (e, idOuvrage) {
    var o = D.ouvragesParId[idOuvrage || (e.chantier && e.chantier.ouvrage)];
    if (!o) return [];
    var n = e.tour.ordre.length;
    return D.tailles[o.taille].choix.map(function (c, i) {
      return { choix: c, habitant: e.tour.ordre[(e.tour.prochain + i) % n] };
    });
  };
  H.inaugurer = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (V(e).paye) return refus("deja_fait");
    var ec = etatChantier(e);
    if (ec.etat !== "pret") return refus("pas_pret");
    var c = e.chantier, o = D.ouvragesParId[c.ouvrage], t = D.tailles[o.taille];
    e.matieres.buches -= c.cout.buches;
    e.matieres.pierres -= c.cout.pierres;
    e.matieres.braises -= c.cout.braises;
    var liste = e.reglages.fetes[t.liste];
    var fete = liste[e.reglages.rangFete[t.liste] % liste.length];
    e.reglages.rangFete[t.liste] = (e.reglages.rangFete[t.liste] + 1) % liste.length;
    var bati = { id: prochainNumero(e.ouvrages, "o"), ouvrage: o.id, inaugureLe: e.date, fete: fete, reel: false,
                 signatures: t.choix.map(function (ch) { return { choix: ch, habitant: tourSuivant(e), valeur: null, signeLe: null }; }) };
    e.ouvrages.push(bati);
    var zone = null;
    if (o.id === "pont" && !e.zones.rive.ouverte) zone = "rive";
    else if (o.taille === "grand" && !e.zones.colline.ouverte) zone = "colline";
    if (zone) {
      e.zones[zone].ouverte = true;
      e.zones[zone].aNommerPar = tourSuivant(e);
      fx.push({ type: "zone", id: zone });
    }
    var cout = clone(c.cout);
    e.chantier = null;
    ecrire(e, fx, "inaugurer", { o: bati.id, ouvrage: o.id, cout: cout, fete: fete, zone: zone });
    V(e).paye = true;
    V(e).inauguration = { o: bati.id, ouvrage: o.id, fete: fete, zone: zone, cout: cout,
                          reste: { buches: e.matieres.buches, pierres: e.matieres.pierres, braises: e.matieres.braises } };
    fx.push({ type: "inauguration", id: bati.id });
  };
  function emplacementPris(e, cle, saufOuvrage) {
    return e.ouvrages.some(function (b) {
      return b.id !== saufOuvrage && b.signatures.some(function (s) { return s.choix === "emplacement" && s.valeur === cle; });
    });
  }
  M.emplacementsLibres = function (e, idOuvrage) {
    var o = D.ouvragesParId[idOuvrage];
    return Object.keys(T.emplacements).filter(function (cle) {
      var p = T.emplacements[cle];
      if (p.genre !== o.pose) return false;
      if (p.zone !== "natale" && !e.zones[p.zone].ouverte) return false;
      return !emplacementPris(e, cle, null);
    });
  };
  function batiDe(e, idOuvrage) {
    for (var i = 0; i < e.ouvrages.length; i++) if (e.ouvrages[i].ouvrage === idOuvrage) return e.ouvrages[i];
    return null;
  }
  H.signer = function (e, v, fx) {
    var b = batiDe(e, v.o);
    if (!b) return refus("inconnu");
    var s = null;
    b.signatures.forEach(function (x) { if (x.choix === v.choix) s = x; });
    if (!s || s.valeur !== null) return refus("pas_en_attente");
    var o = D.ouvragesParId[b.ouvrage], val = v.valeur;
    if (v.choix === "emplacement") {
      if (M.emplacementsLibres(e, o.id).indexOf(val) < 0) return refus("valeur_refusee");
    } else if (v.choix === "forme") {
      if (!o.formes.some(function (f) { return f.id === val; })) return refus("valeur_refusee");
    } else if (v.choix === "nom") {
      val = (typeof val === "string" ? val : "").trim();
      if (val.length < 1 || val.length > 24) return refus("nom_refuse");
    } else {
      var liste = D.valeursChoix[v.choix];
      if (!liste || !liste.some(function (x) { return x.id === val; })) return refus("valeur_refusee");
    }
    s.valeur = val; s.signeLe = e.date;
    ecrire(e, fx, "signer", { o: b.id, ouvrage: o.id, choix: v.choix, valeur: val, h: s.habitant });
    message(fx, "signe", { h: s.habitant, choix: v.choix });
  };
  H.zone_nommer = function (e, v, fx) {
    var z = e.zones[v.z];
    if (!z || !z.ouverte || z.nom) return refus("pas_en_attente");
    var nom = (v.nom || "").trim();
    if (nom.length < 1 || nom.length > 28) return refus("nom_refuse");
    z.nom = nom; z.nommeeLe = e.date;
    ecrire(e, fx, "zone_nommer", { z: v.z, nom: nom, h: z.aNommerPar });
  };

  /* R17 — propositions, proposer, voter */
  function dejaBati(e, id) { return !!batiDe(e, id); }
  function grandDejaOuvert(e) { return !!e.grandOuvertLe && e.grandOuvertLe >= debutSaison(e.date); }
  M.propositions = function (e) {
    var s = saison(e.date);
    var libres = D.ouvrages.filter(function (o) { return !dejaBati(e, o.id) && !(e.chantier && e.chantier.ouvrage === o.id); });
    var deSaison = libres.filter(function (o) { return o.saisons.indexOf(s) >= 0; });
    var choix = [];
    function premier(taille) {
      for (var i = 0; i < deSaison.length; i++) if (deSaison[i].taille === taille) return deSaison[i];
      return null;
    }
    var p = premier("petit"), o = premier("ouvrage"), g = grandDejaOuvert(e) ? null : premier("grand");
    [p, o, g].forEach(function (x) { if (x) choix.push(x.id); });
    function completer(liste) {
      liste.forEach(function (x) {
        if (choix.length < 3 && choix.indexOf(x.id) < 0 && !(x.taille === "grand" && grandDejaOuvert(e))) choix.push(x.id);
      });
    }
    completer(deSaison);
    completer(libres);
    return choix;
  };
  H.proposer = function (e, v) {
    if (!V(e)) return refus("pas_de_veillee");
    if (e.chantier) return refus("chantier_en_cours");
    if (verifierHabitants(e, [v.h]) || habitantDe(e, v.h).invite) return refus("inconnu");
    var o = D.ouvragesParId[v.o];
    if (!o) return refus("inconnu");
    if (dejaBati(e, v.o)) return refus("deja_bati");
    if (o.taille === "grand" && grandDejaOuvert(e)) return refus("grand_deja");
    V(e).propositions[v.h] = v.o;
  };
  H.voter = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (e.chantier) return refus("chantier_en_cours");
    var candidats = M.propositions(e);
    Object.keys(V(e).propositions).forEach(function (h) {
      var o = V(e).propositions[h];
      if (candidats.indexOf(o) < 0) candidats.push(o);
    });
    var votants = presents(e), decompte = {}, voix = {}, max = 0;
    for (var i = 0; i < votants.length; i++) {
      var o = v.voix ? v.voix[votants[i]] : null;
      if (o === undefined || o === null) continue;
      if (candidats.indexOf(o) < 0) return refus("valeur_refusee");
      voix[votants[i]] = o;
      decompte[o] = (decompte[o] || 0) + 1;
      if (decompte[o] > max) max = decompte[o];
    }
    if (max === 0) {
      ecrire(e, fx, "voter", { voix: {}, gagnant: null });
      message(fx, "pas_de_voix");
      return;
    }
    var tete = Object.keys(decompte).filter(function (o) { return decompte[o] === max; });
    var gagnant = tete[0];
    if (tete.length > 1) {
      if (tete.indexOf(v.departage) < 0) return refus("egalite", { ex: tete, gardien: e.gardien });
      gagnant = v.departage;
    }
    var og = D.ouvragesParId[gagnant];
    if (og.taille === "grand" && grandDejaOuvert(e)) return refus("grand_deja");
    e.chantier = ouvrirChantier(e, gagnant);
    if (og.taille === "grand") e.grandOuvertLe = e.date;
    ecrire(e, fx, "voter", { voix: voix, gagnant: gagnant, decompte: decompte, departage: tete.length > 1 ? e.gardien : null });
    V(e).vote = { voix: voix, decompte: decompte, gagnant: gagnant, cout: clone(e.chantier.cout), departage: tete.length > 1 ? e.gardien : null };
    message(fx, "chantier_choisi", { o: gagnant, n: max });
  };

  /* R18 — les pousses */
  M.suggestions = function (e, id) {
    var h = habitantDe(e, id);
    var a = age(h.naissance, e.date);
    var enracinees = e.arbres.filter(function (x) { return x.habitant === id; }).map(function (x) { return x.habitude; });
    var liste = D.habitudes.filter(function (x) {
      return !!x.parent === !!h.adulte && enracinees.indexOf(x.id) < 0 && !(e.pousses[id] && e.pousses[id].habitude === x.id);
    });
    if (h.adulte || a === null) return liste.slice(0, 3).map(function (x) { return x.id; });
    return liste.map(function (x, i) { return { id: x.id, d: Math.abs(x.age - a), i: i }; })
      .sort(function (x, y) { return x.d - y.d || x.i - y.i; }).slice(0, 3).map(function (x) { return x.id; });
  };
  H.pousse_reponse = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    var p = e.pousses[v.h];
    if (!p || p.gouttes < p.seuil) return refus("pas_au_seuil");
    if (v.tient) {
      var n = e.arbres.length;
      var a = { id: prochainNumero(e.arbres, "ar"), habitant: v.h, habitude: p.habitude, libelle: p.libelle,
                planteLe: e.date, essence: D.essences[n % D.essences.length].id, place: n };
      e.arbres.push(a);
      e.pousses[v.h] = null;
      ecrire(e, fx, "pousse_reponse", { h: v.h, tient: true, arbre: a.id, essence: a.essence });
      V(e).pousses.push({ h: v.h, tient: true, arbre: a.id, essence: a.essence, gouttes: p.gouttes });
      fx.push({ type: "arbre", id: a.id });
    } else {
      var avant = p.seuil;
      p.seuil += D.PAS_ENCORE;
      ecrire(e, fx, "pousse_reponse", { h: v.h, tient: false, seuil: p.seuil });
      V(e).pousses.push({ h: v.h, tient: false, gouttes: avant });
    }
  };
  H.pousse_choisir = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    var h = habitantDe(e, v.h);
    if (!h || h.invite) return refus("inconnu");
    var libelle = null;
    if (v.habitude === "libre") {
      libelle = (v.libelle || "").trim().slice(0, 60);
      if (!libelle) return refus("valeur_refusee");
    } else if (!D.habitudesParId[v.habitude]) return refus("inconnu");
    else if (v.libelle) libelle = v.libelle;
    e.pousses[v.h] = { habitude: v.habitude, libelle: libelle, gouttes: 0, seuil: D.SEUIL_POUSSE, depuis: e.date };
    ecrire(e, fx, "pousse_choisir", { h: v.h, habitude: v.habitude, libelle: libelle });
    V(e).choisies.push({ h: v.h, habitude: v.habitude, libelle: libelle });
  };
  H.gouttes_semaine = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (grain(e) !== "semaine") return refus("grain");
    var p = e.pousses[v.h];
    if (!p) return refus("pas_de_pousse");
    if (V(e).gouttes[v.h] !== undefined) return refus("deja_fait");
    if (!(v.n >= 0 && v.n <= 7) || v.n !== Math.round(v.n)) return refus("valeur_refusee");
    p.gouttes = Math.min(p.seuil, p.gouttes + v.n);
    V(e).gouttes[v.h] = v.n;
    ecrire(e, fx, "gouttes_semaine", { h: v.h, n: v.n });
    if (p.gouttes >= p.seuil) message(fx, "seuil_atteint", { h: v.h, n: p.seuil });
  };

  /* R19 — la carte de la semaine */
  M.cartesTirables = function (e) {
    var g = grain(e);
    if (g === "saison" || g === "eteint") return [];
    return D.cartes.filter(function (c) {
      if (e.carte.reussies.indexOf(c.id) >= 0 || e.carte.enCours === c.id) return false;
      if (c.limite === "geste" && g !== "geste") return false;
      return true;
    }).map(function (c) { return c.id; });
  };
  H.carte_bilan = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (!e.carte.enCours || V(e).tiree) return refus("pas_de_carte");
    var c = e.carte.enCours;
    if (v.reussie) {
      e.animaux.push({ carte: c, installeLe: e.date });
      e.carte.reussies.push(c);
      fx.push({ type: "animal", carte: c });
    }
    e.carte.enCours = null;
    ecrire(e, fx, "carte_bilan", { carte: c, reussie: !!v.reussie });
    V(e).bilan = { carte: c, reussie: !!v.reussie };
  };
  H.carte_tirer = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (V(e).express) return refus("express");
    if (e.carte.enCours) return refus("carte_en_cours");
    if (V(e).tiree) return refus("deja_fait");
    if (M.cartesTirables(e).indexOf(v.c) < 0) return refus("carte_non_tirable");
    e.carte.enCours = v.c; e.carte.tireeLe = e.date; e.carte.refusUtilise = false;
    ecrire(e, fx, "carte_tirer", { carte: v.c });
    V(e).tiree = v.c;
  };
  H.carte_refuser = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (!e.carte.enCours || !V(e).tiree) return refus("pas_de_carte");
    if (e.carte.refusUtilise) return refus("refus_utilise");
    if (M.cartesTirables(e).indexOf(v.c) < 0) return refus("carte_non_tirable");
    V(e).refusee = e.carte.enCours;
    e.carte.enCours = v.c; e.carte.refusUtilise = true;
    ecrire(e, fx, "carte_refuser", { carte: v.c, refusee: V(e).refusee });
    V(e).tiree = v.c;
  };

  /* R20 — les grains */
  H.grain_decider = function (e, v, fx) {
    var p = passageDu(e);
    if (!p || p.vers !== v.vers) return refus("pas_du");
    if (!V(e) && grain(e) !== "saison") return refus("pas_de_veillee");
    var applique = !!v.accepte || p.reports >= 1;
    if (applique) {
      p.fait = plusJours(e.date, 1);
      if (p.vers === "saison" && e.chantier) {
        e.chantier.reel = true; e.chantier.cout = null;
        e.chantier.etapes = [{ texte: "Le plan", fait: false }, { texte: "Les matériaux", fait: false },
                             { texte: "La construction", fait: false }, { texte: "Les finitions", fait: false }];
      }
    } else p.reports = 1;
    ecrire(e, fx, "grain_decider", { vers: v.vers, accepte: applique, effet: applique ? p.fait : null });
    if (V(e)) V(e).grain = { vers: v.vers, accepte: applique };
    message(fx, applique ? "grain_accepte" : "grain_report", { vers: v.vers });
  };

  /* R21 — saisons, pages, chantier réel */
  H.fete_saison = function (e, v, fx) {
    if (!V(e) && grain(e) !== "saison") return refus("pas_de_veillee");
    var due = saisonDue(e);
    if (!due || due.saison !== v.saison) return refus("pas_du");
    e.pages.push({ saison: due.saison, annee: due.annee, date: e.date });
    ecrire(e, fx, "fete_saison", { saison: due.saison, annee: due.annee });
    if (V(e)) V(e).feteSaison = due.saison;
  };
  function ajouterCairnDeTable(e, id) {
    if (e.cairns.some(function (c) { return c.id === id; })) return;
    var src = null;
    D.cairnsPoses.forEach(function (c) { if (c.id === id) src = c; });
    if (!src) return;
    var c = clone(src);
    e.cairns.push(c);
    if (!e.savoirs[c.habitant]) e.savoirs[c.habitant] = {};
    e.savoirs[c.habitant][c.savoir] = { etat: "seul", montrePar: c.montrePar.slice(), depuis: c.date };
  }
  H.page_mois = function (e, v, fx) {
    if (grain(e) !== "saison") return refus("grain");
    var texte = (v.texte || "").trim();
    if (!/^\d{4}-\d\d$/.test(v.mois || "") || !texte) return refus("valeur_refusee");
    if (e.pagesMois.some(function (p) { return p.mois === v.mois; })) return refus("deja_fait");
    var crees = [];
    (v.premieres || []).forEach(function (x) {
      if (typeof x === "string") { ajouterCairnDeTable(e, x); crees.push(x); return; }
      if (D.savoirs.indexOf(x.s) < 0 || !habitantDe(e, x.h)) return;
      var case_ = e.savoirs[x.h] && e.savoirs[x.h][x.s];
      if (case_ && case_.etat === "seul") return;
      var montre = x.montrePar ? [x.montrePar] : (case_ ? case_.montrePar.slice() : []);
      if (!e.savoirs[x.h]) e.savoirs[x.h] = {};
      e.savoirs[x.h][x.s] = { etat: "seul", montrePar: montre, depuis: e.date };
      var c = { id: prochainNumero(e.cairns, "c"), habitant: x.h, savoir: x.s, libelle: null, date: e.date, montrePar: montre, x: null, y: null };
      e.cairns.push(c);
      crees.push(c.id);
      fx.push({ type: "cairn", id: c.id });
    });
    e.pagesMois.push({ mois: v.mois, texte: texte.slice(0, 280), date: e.date, premieres: crees });
    ecrire(e, fx, "page_mois", { mois: v.mois, texte: texte.slice(0, 280), premieres: crees });
  };
  H.etape = function (e, v) {
    if (!e.chantier || !e.chantier.reel || !e.chantier.etapes[v.i]) return refus("inconnu");
    e.chantier.etapes[v.i].fait = !!v.fait;
  };
  H.reel_inaugurer = function (e, v, fx) {
    if (!e.chantier || !e.chantier.reel) return refus("pas_pret");
    if (v.o !== e.chantier.ouvrage) return refus("inconnu");
    var o = D.ouvragesParId[v.o];
    var nom = (v.nom || "").trim();
    if (nom.length < 1 || nom.length > 24) return refus("nom_refuse");
    var forme = o.formes.some(function (f) { return f.id === v.forme; }) ? v.forme : o.formes[0].id;
    var place = o.id === "banc" ? "FEU" : (M.emplacementsLibres(e, o.id)[0] || null);
    var bati = { id: prochainNumero(e.ouvrages, "o"), ouvrage: o.id, inaugureLe: e.date,
                 fete: D.fetesParId[v.fete] ? v.fete : null, reel: true, gestes: clone(v.gestes || []),
                 signatures: [{ choix: "emplacement", habitant: null, valeur: place, signeLe: e.date },
                              { choix: "forme", habitant: null, valeur: forme, signeLe: e.date },
                              { choix: "nom", habitant: null, valeur: nom, signeLe: e.date }] };
    e.ouvrages.push(bati);
    e.chantier = null;
    ecrire(e, fx, "reel_inaugurer", { o: bati.id, ouvrage: o.id, nom: nom });
    fx.push({ type: "inauguration", id: bati.id });
  };

  function clore(e, fx) {
    var rec = V(e), n = e.tour.ordre.length;
    e.veillee.tenues += 1;
    e.veillee.derniere = e.date;
    e.gardien = e.tour.ordre[(e.tour.ordre.indexOf(e.gardien) + 1) % n];
    rec.prochainGardien = e.gardien;
    e.veillee.precedente = rec;
    e.veillee.enCours = null;
    if (fx) message(fx, "veillee_close", { h: e.gardien });
  }
  H.veillee_clore = function (e, v, fx) {
    if (!V(e)) return refus("pas_de_veillee");
    if (e.charte.some(function (a) { return a.aReecrire; })) return refus("a_reecrire");
    clore(e, fx);
  };

  /* ------------------------------------------------------------------ */
  /* R24 — ellipse (mode Récit seulement) : § 8 du dossier               */
  /* ------------------------------------------------------------------ */
  H.ellipse = function (e, v, fx) {
    var x = D.ellipses[v.id];
    if (!x) return refus("inconnu");
    if (e.famille.id !== "lefevre") return refus("recit_seulement");
    var avant = e.date, i;
    if (e.veillee.enCours) clore(e, null);
    e.date = x.date;
    if (x.matieres) e.matieres = clone(x.matieres);
    if (x.chantier !== undefined) {
      e.chantier = clone(x.chantier);
      if (e.chantier && D.ouvragesParId[e.chantier.ouvrage].taille === "grand") e.grandOuvertLe = e.chantier.ouvertLe;
    }
    if (x.zones) Object.keys(x.zones).forEach(function (z) { e.zones[z] = clone(x.zones[z]); });
    if (x.tourProchain !== undefined) e.tour.prochain = x.tourProchain;
    if (x.gardien) e.gardien = x.gardien;
    if (x.pousses) Object.keys(x.pousses).forEach(function (h) { e.pousses[h] = clone(x.pousses[h]); });
    if (x.ouvrages) {
      for (i = 0; i < x.ouvrages; i++) {
        var src = D.ouvragesBatis[i];
        if (!e.ouvrages.some(function (b) { return b.id === src.id; })) e.ouvrages.push(clone(src));
      }
      e.ouvrages.sort(function (a, b) { return parseInt(a.id.slice(1), 10) - parseInt(b.id.slice(1), 10); });
      ["petit", "ouvrage", "saison"].forEach(function (liste) {
        var n = e.ouvrages.filter(function (b) { return !b.reel && D.tailles[D.ouvragesParId[b.ouvrage].taille].liste === liste; }).length;
        e.reglages.rangFete[liste] = n % e.reglages.fetes[liste].length;
      });
      if (e.ouvrages.some(function (b) { return b.ouvrage === "pont"; }) && !e.zones.rive.ouverte) {
        e.zones.rive = { ouverte: true, nom: "La Rive aux Noisetiers", aNommerPar: "aurelie", nommeeLe: "2027-01-31" };
      }
    }
    if (x.arbres) {
      for (i = 0; i < x.arbres; i++) {
        var a = D.arbresPlantes[i];
        if (!e.arbres.some(function (b) { return b.id === a.id; })) e.arbres.push(clone(a));
      }
    }
    if (x.cairns) for (i = 0; i < x.cairns; i++) ajouterCairnDeTable(e, D.cairnsPoses[i].id);
    function repartir(k, n) { return plusJours(avant, Math.round((k + 1) * ecart(x.date, avant) / (n + 1))); }
    if (x.fleurs !== undefined) {
      var nf = x.fleurs - e.fleurs.length;
      for (i = 0; i < nf; i++) {
        var kf = e.fleurs.length, paire = D.PAIRES[kf % D.PAIRES.length], df = repartir(i, nf);
        e.fleurs.push({ id: "fx" + kf, de: paire[0], a: paire[1], date: df, voix: null, ecoutee: true, ecouteeLe: df, journal: null });
      }
    }
    if (x.empreintes !== undefined) {
      var np = x.empreintes - e.empreintes.length;
      for (i = 0; i < np; i++) {
        var kp = e.empreintes.length, dp = repartir(i, np);
        e.empreintes.push({ id: "px" + kp, habitants: [D.AUTEURS[kp % D.AUTEURS.length]], date: dp, taille: 2, voix: null,
                            ecoutee: true, ecouteeLe: dp, journal: null });
      }
    }
    /* Ce qui restait à écouter l'a été pendant les semaines sautées. */
    e.fleurs.forEach(function (f) { if (!f.ecoutee) { f.ecoutee = true; f.ecouteeLe = x.date; } });
    e.empreintes.forEach(function (p) { if (!p.ecoutee) { p.ecoutee = true; p.ecouteeLe = x.date; } });
    if (x.animaux !== undefined) {
      e.animaux = clone(D.animauxInstalles.slice(0, x.animaux));
      e.carte.reussies = e.animaux.map(function (an) { return an.carte; });
    }
    if (x.carte !== undefined) { e.carte.enCours = x.carte; e.carte.refusUtilise = false; }
    if (x.nonTenu) e.charte.forEach(function (acc, k) { if (k < 3) { acc.nonTenuDeSuite = x.nonTenu[k]; acc.aReecrire = false; } });
    if (x.accords) Object.keys(x.accords).forEach(function (id) {
      var acc = accordDe(e, id);
      if (acc) Object.keys(x.accords[id]).forEach(function (c) { acc[c] = x.accords[id][c]; });
    });
    if (x.veillee) { e.veillee.tenues = x.veillee.tenues; e.veillee.derniere = x.veillee.derniere; e.veillee.precedente = null; }
    if (x.derniereSaisie) e.derniereSaisie = x.derniereSaisie;
    if (x.grain) e.grain.passages.forEach(function (p) { if (x.grain[p.vers]) p.fait = x.grain[p.vers]; });
    (x.pages || []).forEach(function (p) {
      if (!e.pages.some(function (q) { return q.saison === p.saison && q.annee === p.annee; })) e.pages.push(clone(p));
    });
    (x.pagesMois || []).forEach(function (p) {
      if (!e.pagesMois.some(function (q) { return q.mois === p.mois; })) e.pagesMois.push(clone(p));
    });
    ecrire(e, fx, "ellipse", { id: v.id, depuis: avant });
  };

  /* ------------------------------------------------------------------ */
  /* appliquer, rejouer                                                  */
  /* ------------------------------------------------------------------ */
  function muter(e, v, fx) {
    var h = H[v && v.t];
    if (!h) return refus("inconnu");
    if (e.presence.pause && GELES_EN_PAUSE[v.t]) return refus("vallee_dort");
    if (grain(e) === "eteint" && v.t !== "date" && v.t !== "ellipse") return refus("eteint");
    var r = h(e, v, fx);
    if (r && r.refus) return r;
    deblocages(e, fx);
    return null;
  }
  /* Fonction pure : ne modifie jamais l'état reçu. */
  M.appliquer = function (etat, evenement) {
    var e = clone(etat), fx = [];
    var r = muter(e, evenement, fx);
    if (r) return { etat: etat, effets: [r.refus] };
    return { etat: e, effets: fx };
  };
  M.rejouer = function (donneesFamille, evenements) {
    var e = M.creerEtat(donneesFamille);
    (evenements || []).forEach(function (v) {
      var copie = clone(e);
      var r = muter(copie, v, []);
      if (!r) e = copie;
    });
    return e;
  };
  /* Variante rapide pour une liste d'événements sûrs (le scénario du Récit). */
  M.enchainer = function (etat, evenements) {
    var e = clone(etat), refuses = [];
    (evenements || []).forEach(function (v) {
      var r = muter(e, clone(v), []);
      if (r) refuses.push({ evenement: v, cle: r.refus.cle });
    });
    return { etat: e, refuses: refuses };
  };

  /* Résumé comparable aux lignes « État attendu » du dossier (§ 7). */
  M.resume = function (e) {
    var ec = etatChantier(e), g = grain(e);
    var r = {
      buches: e.matieres.buches, pierres: e.matieres.pierres, braises: e.matieres.braises, lanternes: e.matieres.lanternes,
      chantier: ec.etat === "aucun" ? null : e.chantier.ouvrage,
      cout: (e.chantier && e.chantier.cout) ? [e.chantier.cout.buches, e.chantier.cout.pierres, e.chantier.cout.braises] : null,
      gouttes: {}, comptes: {},
      fleurs: e.fleurs.length, empreintes: e.empreintes.length, cairns: e.cairns.length, arbres: e.arbres.length,
      ouvrages: e.ouvrages.length, animaux: e.animaux.length,
      soleil: soleil(e), gardien: e.gardien, tour: e.tour.ordre[e.tour.prochain],
      carte: e.carte.enCours, grain: g, brume: enBrume(e)
    };
    residents(e).forEach(function (h) {
      r.gouttes[h.id] = e.pousses[h.id] ? e.pousses[h.id].gouttes : null;
      r.comptes[h.id] = (g === "geste" || g === "jour") ? coupsComptes(e, h.id) : 0;
    });
    return r;
  };

  racine.FQMoteur = M;
  if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : globalThis);
