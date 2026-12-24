/* Tests du moteur — `node --test tests/` depuis le dossier du démonstrateur.
   Ils rejouent les trente pas du mode Récit et comparent chaque état aux
   lignes « État attendu » du dossier de réalisation (tests/attendus.js,
   extrait du § 7), puis vérifient les règles une à une. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const D = require("../js/data.js");
const M = require("../js/engine.js");
const attendus = require("./attendus.js");

const INITIALES = { Z: "zoe", M: "malo", L: "lena", A: "aurelie", D: "david" };
const PRENOMS = { "Zoé": "zoe", "Malo": "malo", "Léna": "lena", "Aurélie": "aurelie", "David": "david" };

function lire(ligne) {
  const r = { gouttes: {}, comptes: {} };
  for (const morceau of ligne.replace(/\.$/, "").split(" · ")) {
    let m;
    if ((m = morceau.match(/^bûches (\d+)$/))) r.buches = +m[1];
    else if ((m = morceau.match(/^pierres (\d+)$/))) r.pierres = +m[1];
    else if ((m = morceau.match(/^braises (\d+)$/))) r.braises = +m[1];
    else if ((m = morceau.match(/^lanternes (\d+)$/))) r.lanternes = +m[1];
    else if (morceau === "chantier aucun") { r.chantier = null; r.cout = null; }
    else if ((m = morceau.match(/^chantier (\w+) (\d+)\/(\d+), (\d+)\/(\d+), (\d+)\/(\d+)$/))) {
      r.chantier = m[1]; r.cout = [+m[3], +m[5], +m[7]]; r.stock = [+m[2], +m[4], +m[6]];
    } else if ((m = morceau.match(/^(gouttes|comptés) (.+)$/))) {
      const cible = m[1] === "gouttes" ? r.gouttes : r.comptes;
      for (const x of m[2].split(" ")) cible[INITIALES[x[0]]] = x.slice(1) === "—" ? null : +x.slice(1);
    } else if ((m = morceau.match(/^(fleurs|empreintes|cairns|arbres|ouvrages|animaux) (\d+)$/))) r[m[1]] = +m[2];
    else if ((m = morceau.match(/^soleil (oui|non)$/))) r.soleil = m[1] === "oui";
    else if ((m = morceau.match(/^Gardien (.+)$/))) r.gardien = PRENOMS[m[1]];
    else if ((m = morceau.match(/^tour → (.+)$/))) r.tour = PRENOMS[m[1]];
    else if ((m = morceau.match(/^carte (.+)$/))) r.carte = m[1] === "—" ? null : m[1];
    else if ((m = morceau.match(/^grain (\w+)/))) r.grain = m[1];
    else if ((m = morceau.match(/^brume (oui|non)$/))) r.brume = m[1] === "oui";
    else throw new Error("morceau illisible : " + morceau);
  }
  return r;
}

function etatsDuRecit() {
  const etats = [];
  let e = M.etatInitial("lefevre");
  for (const pas of D.recit) {
    for (const v of pas.evenements) {
      const r = M.appliquer(e, v);
      assert.notEqual(r.effets[0] && r.effets[0].type, "refus",
        "pas " + pas.n + " : " + JSON.stringify(v) + " refusé (" + (r.effets[0] && r.effets[0].cle) + ")");
      e = r.etat;
    }
    etats.push(e);
  }
  return etats;
}
const ETATS = etatsDuRecit();

test("le récit compte trente pas et autant d'états attendus", () => {
  assert.equal(D.recit.length, 30);
  assert.equal(attendus.length, 30);
});

for (const a of attendus) {
  test("pas " + a.n + " : état attendu du dossier", () => {
    const voulu = lire(a.ligne);
    const r = M.resume(ETATS[a.n - 1]);
    if (voulu.stock) {
      assert.deepEqual(voulu.stock, [r.buches, r.pierres, r.braises], "stock au chantier");
      delete voulu.stock;
    }
    assert.deepEqual(r, voulu);
  });
}

test("critère 1 : fin de semaine 1 — 46 bûches, 2 pierres, 13 braises, la ruche, le pont à 150, 10 et 6", () => {
  const e = ETATS[19];
  assert.deepEqual(e.matieres, { buches: 46, pierres: 2, braises: 13, lanternes: 0 });
  assert.equal(e.ouvrages.length, 1);
  assert.equal(e.ouvrages[0].ouvrage, "ruche");
  assert.deepEqual(e.ouvrages[0].signatures.map((s) => [s.choix, s.habitant, s.valeur]),
    [["emplacement", "zoe", "P2"], ["forme", "malo", "tronc"], ["nom", "lena", "Le Bzzness"]]);
  assert.equal(e.ouvrages[0].fete, "crepes");
  assert.deepEqual(e.chantier.cout, { buches: 150, pierres: 10, braises: 6 });
  assert.equal(e.chantier.ouvrage, "pont");
  assert.equal(e.carte.enCours, "herisson");
  assert.equal(e.gardien, "malo");
});

test("critère 2 : bûches du Journal, jour par jour, en semaine 1 — 13, 11, 13, 11, 18, 13, 17", () => {
  const e = ETATS[19];
  const totaux = [];
  for (let j = 0; j < 7; j++) {
    const date = M.plusJours("2027-01-11", j);
    totaux.push(e.journal.filter((l) => l.date === date && !l.annule).reduce((s, l) => s + l.gain.buches, 0));
  }
  assert.deepEqual(totaux, [13, 11, 13, 11, 18, 13, 17]);
});

test("critère 3 : au pas 30 — neuf ouvrages, quatorze arbres, vingt-trois cairns, 104 fleurs, grain éteint", () => {
  const e = ETATS[29];
  assert.equal(e.ouvrages.length, 9);
  assert.equal(e.arbres.length, 14);
  assert.equal(e.cairns.length, 23);
  assert.equal(e.fleurs.length, 104);
  assert.equal(M.grain(e), "eteint");
  assert.equal(e.pages.length, 4);
  assert.deepEqual(e.pages.map((p) => p.saison), ["hiver", "printemps", "ete", "automne"]);
  assert.equal(e.ouvrages[8].reel, true);
  assert.equal(e.ouvrages[8].signatures[0].valeur, "FEU");
});

test("critère 4 : aller directement à un mois donne le même état que d'y arriver pas à pas", () => {
  for (const pas of [21, 24, 27, 29, 30]) {
    const evts = [];
    D.recit.slice(0, pas).forEach((p) => p.evenements.forEach((v) => evts.push(v)));
    const direct = M.enchainer(M.etatInitial("lefevre"), evts);
    assert.deepEqual(direct.refuses, []);
    assert.deepEqual(direct.etat, ETATS[pas - 1]);
    assert.deepEqual(M.rejouer(D.familles.lefevre, evts), ETATS[pas - 1]);
  }
});

function geler(o) {
  if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(geler); }
  return o;
}
test("critère 5 : appliquer ne modifie jamais l'état reçu ; un refus rend le même état et un seul effet", () => {
  let e = geler(M.etatInitial("lefevre"));
  for (const pas of D.recit) for (const v of pas.evenements) e = geler(M.appliquer(e, geler(JSON.parse(JSON.stringify(v)))).etat);
  const depart = M.etatInitial("lefevre");
  const copie = JSON.stringify(depart);
  const r = M.appliquer(depart, { t: "fleur", de: "zoe", a: "zoe" });
  assert.equal(r.etat, depart);
  assert.deepEqual(r.effets, [{ type: "refus", cle: "fleur_a_soi", variables: {} }]);
  assert.equal(JSON.stringify(depart), copie);
  assert.equal(M.appliquer(depart, { t: "inconnu" }).effets[0].type, "refus");
});

test("critère 6 : aucun champ de l'état ne porte de total par habitant", () => {
  const ids = ["zoe", "malo", "lena", "aurelie", "david"];
  function fouiller(o, chemin) {
    if (!o || typeof o !== "object") return;
    for (const [k, v] of Object.entries(o)) {
      const c = chemin + "." + k;
      /* Seuls compteurs individuels admis : les gouttes de la pousse (bornées, § 3.5 de l'option)
         et, le temps d'une Veillée, les trois gestes de récolte et les jours déclarés. */
      const admis = /^\.pousses\.|^\.veillee\.(enCours|precedente)\.(recolte|gouttes)\./.test(c);
      if (ids.includes(k) && typeof v === "number" && !admis) assert.fail("total par habitant en " + c);
      if (/total|score|points|cumul/i.test(k)) assert.fail("champ suspect : " + c);
      fouiller(v, c);
    }
  }
  [4, 13, 19, 23, 26, 29].forEach((i) => fouiller(ETATS[i], ""));
  for (const h of ETATS[19].habitants) {
    assert.deepEqual(Object.keys(h).sort(), ["adulte", "id", "invite", "inviteLe", "marque", "naissance", "prenom", "quotite", "ruban"]);
  }
});

/* ---------------------------------------------------------------------- */
/* Règles, une à une (mode Libre)                                           */
/* ---------------------------------------------------------------------- */
function jouer(e, evts) {
  const sorties = [];
  for (const v of evts) { const r = M.appliquer(e, v); e = r.etat; sorties.push(r.effets); }
  return { etat: e, effets: sorties };
}
function cles(effets) { return effets.filter((x) => x.type === "message" || x.type === "refus").map((x) => x.cle); }
const LUNDI = { t: "date", d: "2027-01-11" };

test("R1 : petites mains, à plusieurs, bras pleins", () => {
  let e = jouer(M.etatInitial(), [LUNDI]).etat;
  assert.equal(M.valeurCoup(e, ["zoe"], "poules").v, 2);
  assert.equal(M.valeurCoup(e, ["malo"], "poules").v, 1);
  assert.equal(M.valeurCoup(e, ["zoe", "aurelie"], "lave_vaisselle").v, 3);
  assert.equal(M.valeurCoup(e, ["david", "lena"], "reparer").v, 4);
  assert.equal(M.valeurCoup(e, ["zoe"], "cuisiner").v, 3, "petites mains plafonnées à 3");
  const r = jouer(e, [
    { t: "coup", h: ["zoe"], g: "poules" }, { t: "coup", h: ["zoe"], g: "table" }, { t: "coup", h: ["zoe"], g: "debarrasser" },
    { t: "coup", h: ["zoe"], g: "aspirateur" }, { t: "coup", h: ["zoe", "malo"], g: "bois" }]);
  assert.equal(r.etat.matieres.buches, 2 + 2 + 2 + 0 + 2, "Zoé aux bras pleins n'apporte ni bûche ni +1");
  assert.ok(cles(r.effets[2]).includes("bras_pleins"), "dit au troisième coup compté");
  assert.deepEqual(r.effets[2].find((x) => x.cle === "bras_pleins").variables, { h: "zoe", deja: false });
  assert.deepEqual(r.effets[3].find((x) => x.cle === "bras_pleins").variables, { h: "zoe", deja: true });
  assert.equal(r.etat.journal.at(-2).note, "bras_pleins");
  assert.equal(r.etat.journal.at(-2).gain.buches, 0);
  assert.deepEqual(r.etat.journal.at(-1).comptes, ["malo"]);
  assert.ok(M.brasPleins(r.etat, "zoe"));
  assert.ok(!M.brasPleins(M.appliquer(r.etat, { t: "date", d: "2027-01-12" }).etat, "zoe"), "les bras se vident le lendemain");
});

test("R3 : journée à toutes mains, une fois par jour, sans rétroactivité des absences (D14)", () => {
  let r = jouer(M.etatInitial(), [LUNDI,
    { t: "coup", h: ["zoe"], g: "poules" }, { t: "coup", h: ["malo"], g: "table" }, { t: "coup", h: ["lena"], g: "table" },
    { t: "coup", h: ["aurelie"], g: "repas" }]);
  assert.ok(!M.soleil(r.etat));
  const sansDavid = jouer(r.etat, [{ t: "presence_reguliere", h: "david", jour: 1, absent: true }, { t: "coup", h: ["malo"], g: "compost" }]);
  assert.ok(!M.soleil(sansDavid.etat), "une absence régulière ne vaut qu'à partir du lendemain");
  const absentDuJour = jouer(r.etat, [{ t: "absence", h: "david", absent: true }, { t: "coup", h: ["malo"], g: "compost" }]);
  assert.ok(M.soleil(absentDuJour.etat), "une absence du jour vaut tout de suite");
  assert.equal(absentDuJour.etat.journal.at(-1).gain.buches, 4);
  r = jouer(r.etat, [{ t: "coup", h: ["david"], g: "bois" }, { t: "coup", h: ["david"], g: "linge" }]);
  assert.ok(M.soleil(r.etat));
  assert.equal(r.etat.journal.filter((l) => l.type === "toutes_mains").length, 1);
  assert.equal(r.etat.matieres.buches, 2 + 1 + 1 + 3 + 2 + 5 + 2);
});

test("R4 : « J'ai vu que… » — taille choisie, pas de petites mains, empreinte même bras pleins", () => {
  const r = jouer(M.etatInitial(), [LUNDI, { t: "vu", h: ["zoe"], taille: 1, voix: "J'ai vu que…" },
    { t: "coup", h: ["zoe"], g: "poules" }, { t: "coup", h: ["zoe"], g: "table" }, { t: "vu", h: ["zoe"], taille: 3 }]);
  assert.equal(r.etat.journal[1].gain.buches, 1);
  assert.equal(r.etat.empreintes.length, 2);
  assert.equal(r.etat.journal.at(-1).gain.buches, 0);
  assert.equal(r.etat.matieres.buches, 1 + 2 + 2);
});

test("R6, R7, R8, R9 : plafonds des fleurs, gouttes, braises, réparations (critère 11)", () => {
  let r = jouer(M.etatInitial(), [LUNDI,
    { t: "fleur", de: "zoe", a: "malo" }, { t: "fleur", de: "zoe", a: "lena" }, { t: "fleur", de: "zoe", a: "david" },
    { t: "goutte", h: "zoe" }, { t: "goutte", h: "zoe" },
    { t: "braise", m: "jeu" }, { t: "braise", m: "jeu" }, { t: "braise", m: "repas" },
    { t: "reparation", h: ["malo", "zoe"] }, { t: "reparation", h: ["lena", "zoe"] }, { t: "reparation", h: ["zoe", "zoe"] }]);
  assert.deepEqual(cles(r.effets[3]), ["fleurs_pleines"]);
  assert.equal(r.etat.fleurs.length, 2);
  assert.deepEqual(cles(r.effets[5]), ["deja_bu"]);
  assert.equal(r.etat.pousses.zoe.gouttes, 1);
  assert.equal(r.etat.matieres.braises, 3 + 3, "2 + 1 (tronquée) + 0");
  assert.equal(r.etat.journal.filter((l) => l.type === "braise")[1].gain.braises, 1);
  assert.deepEqual(cles(r.effets[8]), ["feu_nourri"]);
  assert.equal(r.etat.matieres.pierres, 1);
  assert.deepEqual(cles(r.effets[10]), ["pierre_deja_posee"]);
  assert.equal(r.effets[11][0].type, "refus");
  assert.equal(r.etat.journal.filter((l) => l.type === "reparation").length, 2);
});

test("D18 : le Feu garde 20 braises, le surplus devient des lanternes ; déblocage à 10", () => {
  let e = M.etatInitial();
  e = JSON.parse(JSON.stringify(e)); e.matieres.braises = 19; e.matieres.lanternes = 8;
  const r = jouer(e, [LUNDI, { t: "braise", m: "jeu" }, { t: "braise", m: "repas" }]);
  assert.equal(r.etat.matieres.braises, 20);
  assert.equal(r.etat.matieres.lanternes, 10);
  assert.ok(cles(r.effets[1]).includes("feu_plein"));
  assert.ok(r.etat.deblocages.sentierEclaire);
  assert.ok(r.effets[2].some((x) => x.type === "deblocage" && x.id === "sentierEclaire"));
});

test("R10 (S4) : retirer une ligne recompte la journée — 2, puis 0, puis 2 (critère 12)", () => {
  let r = jouer(M.etatInitial(), [LUNDI, { t: "coup", h: ["zoe"], g: "poules" }]);
  assert.equal(r.etat.matieres.buches, 2);
  const ligne = r.etat.journal.at(-1).id;
  r = jouer(r.etat, [{ t: "annuler", j: ligne }]);
  assert.equal(r.etat.matieres.buches, 0);
  assert.ok(r.etat.journal.find((l) => l.id === ligne).annule, "la ligne reste, barrée");
  r = jouer(r.etat, [{ t: "coup", h: ["zoe", "david"], g: "poules" }]);
  assert.equal(r.etat.matieres.buches, 2);
  assert.equal(M.appliquer(r.etat, { t: "annuler", j: ligne }).effets[0].type, "refus");
});

test("R10 : le recomptage rend sa place à un geste « bras pleins » et retire le soleil", () => {
  let r = jouer(M.etatInitial(), [LUNDI,
    { t: "coup", h: ["zoe"], g: "poules" }, { t: "coup", h: ["zoe"], g: "table" }, { t: "coup", h: ["zoe"], g: "debarrasser" },
    { t: "coup", h: ["zoe"], g: "ranger" },
    { t: "coup", h: ["malo"], g: "table" }, { t: "coup", h: ["lena"], g: "table" }, { t: "coup", h: ["aurelie"], g: "repas" },
    { t: "coup", h: ["david"], g: "bois" }]);
  assert.equal(r.etat.matieres.buches, 6 + 0 + 1 + 1 + 3 + 2 + 5);
  const poules = r.etat.journal.find((l) => l.type === "coup" && l.donnees.g === "poules").id;
  r = jouer(r.etat, [{ t: "annuler", j: poules }]);
  const ranger = r.etat.journal.find((l) => l.type === "coup" && l.donnees.g === "ranger");
  assert.equal(ranger.gain.buches, 3, "ranger (2) redevient compté, petites mains");
  assert.equal(r.etat.matieres.buches, 18 - 2 + 3);
  const bois = r.etat.journal.find((l) => l.type === "coup" && l.donnees.g === "bois").id;
  r = jouer(r.etat, [{ t: "annuler", j: bois }]);
  assert.ok(!M.soleil(r.etat));
  assert.equal(r.etat.matieres.buches, 19 - 2 - 5);
  r = jouer(r.etat, [{ t: "fleur", de: "zoe", a: "malo" }]);
  const fleur = r.etat.journal.at(-1).id;
  r = jouer(r.etat, [{ t: "annuler", j: fleur }]);
  assert.equal(r.etat.fleurs.length, 0);
});

test("R11 : brume au troisième jour, levée à la première saisie ; rien ne se perd ; pause", () => {
  let r = jouer(M.etatInitial(), [LUNDI, { t: "coup", h: ["zoe"], g: "poules" }, { t: "date", d: "2027-01-13" }]);
  assert.ok(!M.enBrume(r.etat));
  r = jouer(r.etat, [{ t: "date", d: "2027-01-14" }]);
  assert.ok(M.enBrume(r.etat));
  assert.equal(r.etat.matieres.buches, 2);
  const pause = jouer(r.etat, [{ t: "pause", active: true }, { t: "coup", h: ["zoe"], g: "poules" }]);
  assert.ok(!M.enBrume(pause.etat));
  assert.deepEqual(cles(pause.effets[1]), ["vallee_dort"]);
  const reveil = jouer(pause.etat, [{ t: "date", d: "2027-01-30" }, { t: "pause", active: false }]);
  assert.ok(!M.enBrume(reveil.etat), "au réveil, pas de brume");
  assert.equal(reveil.etat.matieres.buches, 2);
  r = jouer(r.etat, [{ t: "coup", h: ["zoe"], g: "poules" }]);
  assert.ok(cles(r.effets[0]).includes("brume_levee"));
  assert.ok(!M.enBrume(r.etat));
  const sans = jouer(M.etatInitial(), [{ t: "reglage", cle: "brume", valeur: false }, { t: "date", d: "2027-02-01" }]);
  assert.ok(!M.enBrume(sans.etat));
  assert.equal(M.appliquer(r.etat, { t: "date", d: "2027-01-01" }).effets[0].cle, "date_passee");
});

test("R12 : carnet et cairns — avec quelqu'un, tout seul, montré par", () => {
  let r = jouer(M.etatInitial(), [LUNDI, { t: "coup", h: ["david", "lena"], g: "reparer" }]);
  assert.deepEqual(r.etat.savoirs.lena.reparer, { etat: "avec", montrePar: ["david"], depuis: "2027-01-11" });
  assert.equal(r.etat.cairns.length, 0);
  r = jouer(r.etat, [{ t: "coup", h: ["david"], g: "linge" }]);
  assert.equal(r.etat.cairns.length, 0, "ce que l'on sait déjà ne donne pas de cairn (D50)");
  r = jouer(r.etat, [{ t: "date", d: "2027-01-12" }, { t: "coup", h: ["lena"], g: "reparer" }]);
  assert.equal(r.etat.cairns.length, 1);
  assert.deepEqual(r.etat.cairns[0].montrePar, ["david"]);
  assert.equal(r.etat.cairns[0].x, null, "le cairn naît sans position");
  assert.ok(cles(r.effets[1]).includes("premier_seul"));
  const cairn = r.etat.cairns[0].id;
  assert.equal(M.appliquer(r.etat, { t: "cairn_poser", c: cairn, x: 578, y: 365 }).effets[0].cle, "cairn_eau");
  assert.equal(M.appliquer(r.etat, { t: "cairn_poser", c: cairn, x: 900, y: 420 }).effets[0].cle, "cairn_ferme");
  r = jouer(r.etat, [{ t: "cairn_poser", c: cairn, x: 200, y: 300 }]);
  assert.deepEqual([r.etat.cairns[0].x, r.etat.cairns[0].y], [200, 300]);
  /* personne ne sait : le premier visage a le cairn */
  r = jouer(r.etat, [{ t: "premiere_fois", h: "malo", s: "gateau", avec: ["zoe"] }]);
  assert.equal(r.etat.savoirs.malo.gateau.etat, "seul");
  assert.deepEqual(r.etat.savoirs.zoe.gateau.montrePar, ["malo"]);
  assert.equal(r.etat.cairns.length, 2);
  assert.equal(M.appliquer(r.etat, { t: "premiere_fois", h: "malo", s: "gateau" }).effets[0].cle, "deja_seul");
  /* retirer la ligne défait le cairn et la case */
  const ligne = r.etat.journal.at(-1).id;
  r = jouer(r.etat, [{ t: "annuler", j: ligne }]);
  assert.equal(r.etat.cairns.length, 1);
  assert.equal(r.etat.savoirs.malo.gateau, undefined);
});

function veilleePrete() {
  /* État de dimanche 17 janvier avant la Veillée (pas 14 du récit). */
  return ETATS[13];
}
test("R13 : la Veillée — une par semaine, express, récolte de mémoire, Gardien", () => {
  let r = jouer(veilleePrete(), [{ t: "veillee_ouvrir", express: true }, { t: "feu" }, { t: "feu" },
    { t: "recolte", h: ["zoe"], g: "poules" }, { t: "carte_tirer", c: "herisson" },
    { t: "accord", a: "a1", tenu: true }, { t: "accord", a: "a1", tenu: true }, { t: "veillee_clore" }, { t: "veillee_ouvrir", express: false }]);
  assert.equal(r.etat.matieres.braises, 16);
  assert.deepEqual(cles(r.effets[2]), ["deja_fait"]);
  assert.deepEqual(cles(r.effets[3]), ["express"]);
  assert.deepEqual(cles(r.effets[4]), ["express"]);
  assert.deepEqual(cles(r.effets[6]), ["deja_fait"]);
  assert.deepEqual(cles(r.effets[8]), ["veillee_deja"], "critère 28 : une seconde Veillée la même semaine est refusée");
  assert.equal(r.etat.gardien, "malo");
  assert.equal(r.etat.veillee.tenues, 1);
  const lundi = jouer(r.etat, [{ t: "date", d: "2027-01-18" }, { t: "veillee_ouvrir", express: false }]);
  assert.ok(lundi.etat.veillee.enCours);
  /* récolte : trois par habitant, hors plafond du jour, sans soleil */
  r = jouer(veilleePrete(), [{ t: "veillee_ouvrir", express: false },
    { t: "recolte", h: ["malo"], g: "poules" }, { t: "recolte", h: ["malo"], g: "bois" }, { t: "recolte", h: ["malo", "zoe"], g: "table" },
    { t: "recolte", h: ["malo"], g: "table" }]);
  assert.equal(r.etat.matieres.buches, 96 + 1 + 2 + 2);
  assert.deepEqual(cles(r.effets[4]), ["recolte_pleine"]);
  assert.equal(M.coupsComptes(r.etat, "malo"), 3, "la récolte ne touche pas au plafond du jour");
});

test("R14 : un accord non tenu deux Veillées de suite doit être réécrit avant de clore (critère 25)", () => {
  let r = jouer(veilleePrete(), [{ t: "veillee_ouvrir", express: false }, { t: "accord", a: "a3", tenu: false }, { t: "veillee_clore" },
    { t: "date", d: "2027-01-24" }, { t: "veillee_ouvrir", express: false }, { t: "accord", a: "a3", tenu: false }, { t: "veillee_clore" }]);
  assert.ok(cles(r.effets[5]).includes("accord_a_reecrire"));
  assert.deepEqual(cles(r.effets[6]), ["a_reecrire"]);
  assert.equal(r.etat.matieres.pierres, 1 + 1 + 1);
  r = jouer(r.etat, [{ t: "accord_reecrire", a: "a3", texte: "À 21 h 30, les téléphones dorment au panier.", consequence: "panier à 21 h" }, { t: "veillee_clore" }]);
  const a3 = r.etat.charte[2];
  assert.equal(a3.version, 2); assert.equal(a3.nonTenuDeSuite, 0); assert.equal(a3.aReecrire, false);
  assert.equal(r.etat.matieres.pierres, 3, "réécrire ne donne aucune pierre");
  assert.equal(r.etat.veillee.enCours, null);
  /* 3 à 5 accords */
  r = jouer(veilleePrete(), [{ t: "veillee_ouvrir", express: false }, { t: "accord_retirer", a: "a1" },
    { t: "accord_proposer", texte: "On frappe avant d'entrer dans une chambre.", consequence: "on ressort et on recommence" },
    { t: "accord_proposer", texte: "x" }, { t: "accord_proposer", texte: "y" }]);
  assert.deepEqual(cles(r.effets[1]), ["pas_assez_accords"]);
  assert.equal(r.etat.charte.length, 5);
  assert.deepEqual(cles(r.effets[4]), ["trop_accords"]);
});

test("R15, R16 : état du chantier, inauguration, tour de signature, choix en attente", () => {
  assert.equal(M.etatChantier(ETATS[9]).etat, "en_cours");
  assert.equal(M.etatChantier(ETATS[10]).etat, "en_cours");
  assert.deepEqual(M.etatChantier(ETATS[10]).buches, { a: 50, cout: 50, manque: 0 });
  assert.equal(M.etatChantier(ETATS[16]).etat, "pret");
  assert.equal(M.appliquer(ETATS[13], { t: "inaugurer" }).effets[0].cle, "pas_de_veillee");
  assert.equal(M.appliquer(ETATS[14], { t: "inaugurer" }).effets[0].cle, "pas_pret");
  const sansBraises = JSON.parse(JSON.stringify(ETATS[16])); sansBraises.matieres.braises = 2;
  assert.equal(M.etatChantier(sansBraises).etat, "manque_braises");
  let r = jouer(ETATS[16], [{ t: "inaugurer" }, { t: "inaugurer" },
    { t: "signer", o: "ruche", choix: "emplacement", valeur: "G2" }, { t: "signer", o: "ruche", choix: "emplacement", valeur: "R1" },
    { t: "signer", o: "ruche", choix: "forme", valeur: "arche" }, { t: "signer", o: "ruche", choix: "couleur", valeur: "rose" },
    { t: "signer", o: "ruche", choix: "nom", valeur: "   " }, { t: "signer", o: "ruche", choix: "emplacement", valeur: "P2" },
    { t: "signer", o: "ruche", choix: "emplacement", valeur: "P1" }]);
  assert.deepEqual(cles(r.effets[1]), ["deja_fait"], "une inauguration par Veillée");
  assert.deepEqual(cles(r.effets[2]), ["valeur_refusee"], "un gué n'est pas une terre");
  assert.deepEqual(cles(r.effets[3]), ["valeur_refusee"], "la rive d'en face est fermée");
  assert.deepEqual(cles(r.effets[4]), ["valeur_refusee"]);
  assert.deepEqual(cles(r.effets[5]), ["pas_en_attente"], "un petit ouvrage n'a pas de couleur à signer");
  assert.deepEqual(cles(r.effets[6]), ["nom_refuse"]);
  assert.deepEqual(cles(r.effets[8]), ["pas_en_attente"]);
  assert.equal(r.etat.tour.ordre[r.etat.tour.prochain], "aurelie");
  assert.ok(!M.emplacementsLibres(r.etat, "cabane").includes("P2"), "un emplacement pris ne se propose plus");
  assert.deepEqual(M.attributionPrevue(ETATS[19]).map((x) => x.habitant), ["aurelie", "david", "zoe", "malo", "lena"]);
  /* pas 21 : le nom du pont attend, la rive est ouverte et nommée par Aurélie */
  const pont = ETATS[20].ouvrages[1];
  assert.equal(pont.signatures[4].valeur, null);
  assert.equal(pont.signatures[4].habitant, "lena");
  assert.deepEqual(ETATS[20].zones.rive, { ouverte: true, nom: "La Rive aux Noisetiers", aNommerPar: "aurelie", nommeeLe: "2027-01-31" });
  assert.equal(ETATS[21].ouvrages[1].signatures[4].valeur, "Pont Malo");
  assert.equal(ETATS[21].ouvrages[1].signatures[4].signeLe, "2027-02-03");
  assert.ok(M.emplacementsLibres(ETATS[20], "kiosque").includes("R1"), "la rive ouverte offre ses emplacements");
});

test("R17 : propositions, vote, égalité tranchée par le Gardien, un grand par saison", () => {
  assert.deepEqual(M.propositions(ETATS[17]), ["banc", "pont", "refuge"]);
  let e = jouer(ETATS[17], [{ t: "proposer", h: "lena", o: "kiosque" }]).etat;
  let r = jouer(e, [{ t: "voter", voix: { zoe: "pont", malo: "pont", lena: "kiosque", aurelie: "kiosque", david: null } }]);
  assert.deepEqual(cles(r.effets[0]), ["egalite"]);
  r = jouer(e, [{ t: "voter", voix: { zoe: "pont", malo: "pont", lena: "kiosque", aurelie: "kiosque" }, departage: "kiosque" }]);
  assert.equal(r.etat.chantier.ouvrage, "kiosque");
  assert.equal(M.appliquer(e, { t: "voter", voix: { zoe: "halle" } }).effets[0].cle, "valeur_refusee");
  r = jouer(e, [{ t: "voter", voix: {} }]);
  assert.equal(r.etat.chantier, null, "aucune voix : pas de chantier");
  r = jouer(e, [{ t: "voter", voix: { zoe: "refuge", malo: "refuge" } }]);
  assert.deepEqual(r.etat.chantier.cout, { buches: 300, pierres: 20, braises: 12 });
  /* refuge ouvert en hiver : plus de grand proposé cet hiver, mais l'observatoire au printemps */
  assert.equal(ETATS[20].veillee.precedente.vote.gagnant, "moulin");
  assert.deepEqual(ETATS[20].veillee.precedente.vote.decompte, { moulin: 3, refuge: 1 });
  const hiver = JSON.parse(JSON.stringify(ETATS[23])); hiver.chantier = null; hiver.veillee.enCours = { propositions: {} };
  assert.ok(!M.propositions(hiver).includes("refuge") && M.propositions(hiver).every((o) => D.ouvragesParId[o].taille !== "grand"),
    "un grand a déjà été ouvert cet hiver");
  assert.equal(M.appliquer(hiver, { t: "proposer", h: "lena", o: "halle" }).effets[0].cle, "grand_deja");
  const e4 = ETATS[23];
  assert.equal(e4.grandOuvertLe, "2027-02-21");
  assert.equal(M.etatChantier(ETATS[24]).etat, "en_cours", "le refuge inachevé passe la saison (212 sur 300)");
  assert.equal(ETATS[24].matieres.buches, 212);
  /* effectif : quotités arrondies à l'entier supérieur (D31) */
  const pd = JSON.parse(JSON.stringify(M.etatInitial()));
  pd.habitants[0].quotite = 0.5; pd.habitants[1].quotite = 0.5;
  assert.equal(M.effectif(pd), 4);
});

test("R18 : pousses — « pas encore » ajoute cinq gouttes au seuil, « oui » plante un arbre ; suggestions (D26)", () => {
  assert.deepEqual(M.suggestions(M.etatInitial(), "zoe"), ["dents", "gourde", "linge_sale"], "l'habitude en cours n'est pas reproposée");
  const e0 = JSON.parse(JSON.stringify(M.etatInitial())); e0.pousses.zoe = null;
  assert.deepEqual(M.suggestions(e0, "zoe"), ["dents", "gourde", "pyjama"]);
  assert.deepEqual(M.suggestions(e0, "david"), ["asseoir", "etabli"]);
  assert.equal(ETATS[20].pousses.zoe.seuil, 20);
  assert.equal(ETATS[22].arbres[0].essence, "pommier");
  assert.equal(ETATS[22].arbres[0].habitant, "zoe");
  assert.equal(ETATS[22].arbres[0].place, 0);
  assert.deepEqual(ETATS[22].pousses.zoe, { habitude: "dents", libelle: null, gouttes: 0, seuil: 15, depuis: "2027-02-07" });
  assert.equal(M.appliquer(ETATS[14], { t: "pousse_reponse", h: "zoe", tient: true }).effets[0].cle, "pas_au_seuil");
});

test("R19 : la carte — tirage, refus une seule fois, le renard ne se tire qu'au grain du geste", () => {
  let r = jouer(ETATS[18], [{ t: "carte_tirer", c: "herisson" }, { t: "carte_refuser", c: "cigogne" }, { t: "carte_refuser", c: "castor" }]);
  assert.equal(r.etat.carte.enCours, "cigogne");
  assert.deepEqual(cles(r.effets[2]), ["refus_utilise"]);
  assert.ok(M.cartesTirables(ETATS[18]).includes("renard"));
  assert.ok(!M.cartesTirables(ETATS[24]).includes("renard"));
  assert.ok(!M.cartesTirables(ETATS[24]).includes("herisson"), "une carte réussie ne revient pas");
  assert.deepEqual(M.cartesTirables(ETATS[28]), []);
});

test("R20 : les grains — passage dû, report unique de quatre semaines, dates de la frise (critère 30)", () => {
  assert.equal(M.passageDu(ETATS[19]), null);
  assert.deepEqual(M.datesGrains(M.etatInitial()).map((g) => g.date), ["2027-03-08", "2027-05-10", "2027-09-13", "2028-01-10"]);
  let e = jouer(ETATS[22], [{ t: "date", d: "2027-03-07" }, { t: "veillee_ouvrir", express: false }]).etat;
  assert.equal(M.passageDu(e).vers, "jour");
  assert.equal(M.appliquer(e, { t: "grain_decider", vers: "semaine", accepte: true }).effets[0].cle, "pas_du");
  let r = jouer(e, [{ t: "grain_decider", vers: "jour", accepte: false }, { t: "veillee_clore" }, { t: "date", d: "2027-03-14" },
    { t: "veillee_ouvrir", express: false }]);
  assert.equal(M.grain(r.etat), "geste");
  assert.equal(M.passageDu(r.etat), null, "reporté de quatre semaines");
  assert.equal(M.datesGrains(r.etat)[0].date, "2027-04-05");
  assert.equal(M.datesGrains(r.etat)[1].date, "2027-05-10", "les passages suivants gardent leur date");
  r = jouer(r.etat, [{ t: "veillee_clore" }, { t: "date", d: "2027-04-04" }, { t: "veillee_ouvrir", express: false },
    { t: "grain_decider", vers: "jour", accepte: false }, { t: "date", d: "2027-04-05" }]);
  assert.equal(M.grain(r.etat), "jour", "un second report est impossible");
  /* récit : jour dès le 8 mars */
  assert.equal(M.grain(ETATS[23]), "geste");
  assert.equal(M.grain(M.appliquer(ETATS[23], { t: "date", d: "2027-03-08" }).etat), "jour");
});

test("grain du jour : une brassée par habitant, soleil maintenu, plus de pictogrammes", () => {
  let e = M.appliquer(ETATS[23], { t: "date", d: "2027-03-08" }).etat;
  const i = M.interface(e);
  assert.ok(!i.besoins && !i.pictogrammes && i.brassee && i.soleil && !i.brasPleins);
  let r = jouer(e, [{ t: "coup", h: ["zoe"], g: "poules" }, { t: "brassee", h: "zoe" }, { t: "brassee", h: "zoe" },
    { t: "vu", h: ["zoe", "malo"] }, { t: "brassee", h: "lena" }, { t: "brassee", h: "aurelie" }, { t: "brassee", h: "david" }]);
  assert.deepEqual(cles(r.effets[0]), ["grain"]);
  assert.deepEqual(cles(r.effets[2]), ["deja_brassee"]);
  assert.equal(r.etat.matieres.buches, 122 + 2 + 2 + 2 + 2 + 2 + 5);
  assert.ok(M.soleil(r.etat));
  /* récolte au grain du jour : des brassées de 2 */
  r = jouer(M.appliquer(e, { t: "date", d: "2027-03-14" }).etat, [{ t: "veillee_ouvrir", express: false }, { t: "recolte", h: ["malo"], g: "poules" }]);
  assert.equal(r.etat.matieres.buches, 124);
});

test("grain de la semaine, de la saison, éteint : ce que le moteur refuse", () => {
  const sem = ETATS[26];
  let i = M.interface(sem);
  assert.ok(i.fleur && i.braise && i.reparation && i.vu && !i.vuBuches && !i.goutteDuJour && i.gouttesVeillee && !i.brume && !i.soleil);
  assert.equal(i.repos, "carte");
  assert.equal(M.appliquer(sem, { t: "goutte", h: "zoe" }).effets[0].cle, "grain");
  assert.equal(M.appliquer(sem, { t: "brassee", h: "zoe" }).effets[0].cle, "grain");
  let r = jouer(sem, [{ t: "date", d: "2027-07-12" }, { t: "vu", h: ["malo"] }]);
  assert.equal(r.etat.matieres.buches, 236, "au grain de la semaine, « J'ai vu que… » laisse une empreinte sans bûche");
  assert.equal(r.etat.empreintes.length, 50);
  const sai = ETATS[28];
  i = M.interface(sai);
  assert.ok(!i.fleur && !i.vu && !i.chiffres && i.tas && i.chantierReel);
  assert.deepEqual(i.rail, ["vallee", "chantier", "carnet", "journal", "atelier"]);
  for (const v of [{ t: "fleur", de: "zoe", a: "malo" }, { t: "braise", m: "repas" }, { t: "vu", h: ["zoe"] },
    { t: "reparation", h: ["zoe", "malo"] }, { t: "veillee_ouvrir", express: false }, { t: "premiere_fois", h: "zoe", s: "poele" }]) {
    assert.equal(M.appliquer(sai, v).effets[0].cle, "grain", JSON.stringify(v));
  }
  assert.deepEqual(M.interface(ETATS[29]).rail, ["journal"]);
  assert.equal(M.appliquer(ETATS[29], { t: "fleur", de: "zoe", a: "malo" }).effets[0].cle, "eteint");
});

test("D65 : un invité compte ses coups de main, sans soleil, ni vote, ni tour", () => {
  let r = jouer(M.etatInitial(), [LUNDI, { t: "invite", prenom: "Jade" }]);
  const jade = r.etat.habitants.at(-1);
  assert.equal(jade.invite, true);
  r = jouer(r.etat, [{ t: "coup", h: [jade.id, "lena"], g: "table" }]);
  assert.equal(r.etat.matieres.buches, 2);
  assert.ok(!M.presents(r.etat).includes(jade.id));
  assert.equal(M.effectif(r.etat), 5);
  assert.equal(r.etat.tour.ordre.length, 5);
  r = jouer(r.etat, [{ t: "date", d: "2027-01-12" }, { t: "coup", h: [jade.id], g: "table" }]);
  assert.deepEqual(cles(r.effets[1]), ["inconnu"], "l'invitation ne vaut que le jour même");
  assert.equal(M.duJour(r.etat).length, 5);
});

test("réglages : bornes de l'Atelier", () => {
  const e = M.etatInitial();
  assert.equal(M.appliquer(e, { t: "reglage", cle: "plafondCoups", valeur: 6 }).effets[0].type, "refus");
  assert.equal(M.appliquer(e, { t: "reglage", cle: "bonusPlusieurs", valeur: 3 }).effets[0].type, "refus");
  assert.equal(M.appliquer(e, { t: "reglage", cle: "brumeJours", valeur: 1 }).effets[0].type, "refus");
  assert.equal(M.appliquer(e, { t: "reglage", cle: "besoins", valeur: e.reglages.besoins.slice(0, 5) }).effets[0].cle, "besoins_bornes");
  let r = jouer(e, [LUNDI, { t: "reglage", cle: "plafondCoups", valeur: 1 }, { t: "reglage", cle: "bonusPlusieurs", valeur: 0 },
    { t: "coup", h: ["malo"], g: "table" }, { t: "coup", h: ["malo", "lena"], g: "table" }]);
  assert.equal(r.etat.matieres.buches, 1 + 1);
});

test("§ 9.11 : les Benali-Rousseau — état J0 et les quatre scènes (critère 31)", () => {
  const e0 = M.etatInitial("benali_rousseau");
  assert.equal(e0.habitants.length, 4);
  assert.equal(e0.reglages.besoins.length, 6);
  assert.deepEqual(e0.chantier.cout, { buches: 40, pierres: 3, braises: 3 });
  assert.equal(e0.chantier.ouvrage, "cabane");
  assert.equal(e0.gardien, "noe");
  assert.deepEqual(e0.matieres, { buches: 0, pierres: 0, braises: 3, lanternes: 0 });
  assert.equal(M.coutDe(e0, "pont").buches, 120);
  assert.equal(M.coutDe(e0, "halle").buches, 240);
  let r = jouer(e0, [LUNDI, { t: "coup", h: ["ines"], g: "table", besoin: "table" }, { t: "coup", h: ["ines"], g: "lave_vaisselle", besoin: "lave_vaisselle" },
    { t: "coup", h: ["ines"], g: "ranger", besoin: "ranger" }, { t: "coup", h: ["ines"], g: "arroser", besoin: "arroser" }]);
  assert.deepEqual(r.etat.journal.slice(1).map((l) => l.gain.buches), [1, 2, 2, 0]);
  assert.ok(cles(r.effets[4]).includes("bras_pleins"));
  r = jouer(r.etat, [{ t: "vu", h: ["noe"], taille: 1 }]);
  assert.equal(r.etat.journal.at(-1).gain.buches, 1, "Noé, 7 ans : pas de petites mains sur « J'ai vu que… »");
  r = jouer(r.etat, [{ t: "date", d: "2027-01-12" }, { t: "coup", h: ["ines", "noe"], g: "linge", besoin: "linge" }]);
  assert.equal(r.etat.journal.at(-1).gain.buches, 3);
  assert.deepEqual(r.etat.savoirs.noe.linge, { etat: "avec", montrePar: ["ines"], depuis: "2027-01-12" });
  r = jouer(r.etat, [{ t: "date", d: "2027-01-13" }, { t: "coup", h: ["noe"], g: "linge", besoin: "linge" }]);
  assert.equal(r.etat.journal.at(-1).gain.buches, 3, "Noé seul : petites mains");
  assert.equal(r.etat.cairns.length, 1);
  assert.deepEqual(r.etat.cairns[0].montrePar, ["ines"], "cairn à deux fanions");
  assert.equal(M.appliquer(r.etat, { t: "ellipse", id: "e1" }).effets[0].type, "refus", "aucun récit pour la seconde famille");
});

test("ellipses : traces de complément (§ 8.6) et carnets qui suivent les cairns", () => {
  const e = ETATS[26];
  assert.equal(e.fleurs.filter((f) => f.voix).length, 5, "fleurs nommées : pas 7, 13 et 26");
  assert.equal(e.empreintes.filter((p) => p.voix).length, 2, "empreintes nommées : pas 8 et 26");
  assert.deepEqual(e.savoirs.malo.cuisiner, { etat: "seul", montrePar: ["lena"], depuis: "2027-06-19" });
  assert.deepEqual(e.savoirs.lena.linge.etat, "avec");
  assert.equal(e.zones.colline.nom, "Le Mont Poulet");
  assert.deepEqual(Object.values(e.deblocages), [true, true, true, true]);
  assert.equal(e.arbres.filter((a) => a.habitant === "zoe").length, 4);
  assert.deepEqual(e.ouvrages.map((o) => o.ouvrage), ["ruche", "pont", "moulin", "refuge", "serre", "embarcadere"]);
  assert.deepEqual(ETATS[25].savoirs.malo.cuisiner, { etat: "avec", montrePar: ["lena"], depuis: "2027-04-10" }, "critère 20");
  assert.deepEqual([ETATS[25].cairns[3].x, ETATS[25].cairns[3].y, ETATS[25].cairns[3].habitant], [395, 300, "lena"]);
  const dates = e.fleurs.map((f) => f.date);
  assert.deepEqual(dates, dates.slice().sort(), "les fleurs restent dans l'ordre des dates");
});

test("catalogues : identifiants propres à chaque catalogue, phrases et pictogrammes présents", () => {
  assert.equal(D.coups.length, 27);
  assert.equal(D.savoirs.length, 12);
  assert.equal(D.habitudes.length, 10);
  assert.equal(D.ouvrages.length, 12);
  assert.equal(D.cartes.length, 20);
  assert.equal(D.accordsTypes.length, 10);
  assert.ok(D.coupsParId.repas && D.momentsParId.repas && D.coupsParId.repas !== D.momentsParId.repas);
  assert.ok(D.momentsParId.sortie && D.fetesParId.sortie);
  for (const o of D.ouvrages) assert.equal(o.formes.length, 3);
  for (const pas of D.recit) {
    assert.ok(pas.legende && pas.ecran, "pas " + pas.n);
    assert.ok(pas.legende.length < 420, "légende courte au pas " + pas.n);
  }
});
