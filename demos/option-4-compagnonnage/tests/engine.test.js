/* Tests du moteur du Compagnonnage : node --test tests/
 *
 * Le premier bloc rejoue les 35 pas du mode Récit et compare, chaîne pour
 * chaîne, resume(etat) aux « États attendus » de la section 7 du dossier.
 * Les blocs suivants vérifient ce que le script d'audit ne rejouait pas :
 * refus, récits confirmés, « Semaine suivante », Établis sautés, sommeil,
 * jeu de données des Lefèvre.
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const E = require("../js/engine.js");
const D = require("../js/data.js");
const ATTENDUS = require("./attendus.js");

function jouer(etat, evenements) {
  const r = E.appliquerTout(etat, evenements);
  assert.equal(r.refus, null, r.refus ? "refus inattendu « " + r.refus.code + " » sur " + JSON.stringify(r.evenement) : "");
  return r.etat;
}
function refus(etat, evenement, code) {
  const r = E.appliquer(etat, evenement);
  assert.ok(r.refus, "l'événement aurait dû être refusé : " + JSON.stringify(evenement));
  assert.equal(r.refus.code, code);
  assert.equal(r.etat, etat, "un refus rend l'état reçu, inchangé");
  return E.messageRefus(r.refus);
}
function jours(etat, n) {
  const ev = [];
  for (let i = 0; i < n; i++) ev.push({ type: "jour_suivant" });
  return jouer(etat, ev);
}
function geler(x) {
  if (x && typeof x === "object") { Object.values(x).forEach(geler); Object.freeze(x); }
  return x;
}
// État du pas n, moins les k derniers événements de ce pas.
function avantFinDuPas(n, k) {
  const ev = D.RECIT[n - 1].evenements;
  return jouer(E.etatAuPas(n - 1), ev.slice(0, ev.length - k));
}

// ------------------------------------------------------------------ données
test("catalogues : 8 métiers, 24 brevets, 96 gestes, 25 clés, 12 postes, 9 plis, 10 ouvrages", () => {
  assert.deepEqual([D.METIERS.length, D.BREVETS.length, D.GESTES.length, D.CLES.length, D.POSTES.length, D.PLIS.length, D.OUVRAGES.length],
    [8, 24, 96, 25, 12, 9, 10]);
  assert.equal(D.PORTEURS.length, 16);
  D.GESTES.forEach(g => { assert.ok(D.BREVET[g.brevet]); if (g.type === "routine") assert.ok(D.PLI[g.pli], g.id); });
  D.CLES.forEach(c => assert.ok(D.BREVET[c.brevet], c.id));
  D.POSTES.forEach(p => assert.ok(p.exigence.cle ? D.CLE[p.exigence.cle] : D.BREVET[p.exigence.brevet], p.id));
  D.PLIS.forEach(p => p.gestes.forEach(g => assert.equal(D.GESTE[g].pli, p.id)));
  assert.equal(D.GESTES.filter(g => g.type === "routine").length, 9, "neuf gestes de routine (D11)");
  assert.equal(D.GESTES.filter(g => g.type === "recit").length, 13, "treize gestes de récit (D12)");
});

// --------------------------------------------------------------- le Récit
test("Récit : 35 pas, aucun refus, resume(etat) égal à l'état attendu du dossier", () => {
  assert.equal(D.RECIT.length, 35);
  let S = geler(E.etatInitial("garnier"));
  D.RECIT.forEach((pas, i) => {
    S = geler(jouer(S, pas.evenements));          // l'état gelé prouve aussi que le moteur ne modifie rien
    const R = E.resume(S), A = ATTENDUS[i];
    assert.equal(R.date, pas.date_attendue, "date du pas " + (i + 1));
    assert.deepEqual(R, A, "état du pas " + (i + 1));
  });
});

test("Récit : etatAuPas recalcule depuis J0 (reculer d'un pas = rejouer)", () => {
  assert.deepEqual(E.resume(E.etatAuPas(15)), ATTENDUS[14]);
  assert.deepEqual(E.etatAuPas(0), E.etatInitial("garnier"));
  D.ALLER_A.forEach(a => assert.ok(D.RECIT[a.pas - 1].aller, "« Aller à… » " + a.nom + " tombe sur un pas prévu"));
});

test("état initial des Garnier (critère 6)", () => {
  const S = E.etatInitial("garnier");
  assert.equal(S.brevets.filter(b => b.membre === "elodie").length, 10);
  assert.equal(E.clesDe(S, "elodie", "active").length, 11);
  assert.equal(Object.values(S.gestes.elodie).filter(g => g.q === 3).length, 64);
  assert.equal(E.resume(S)["tom.quarts"], "◔ 0 · ◑ 1 · ◕ 6 · ● 0");
  assert.equal(E.clesDe(S, "tom", "active").length, 0);
  const ch = E.charpente(S);
  assert.equal(ch.n, 0); assert.equal(ch.seuil, 2);
  assert.equal(D.PORTEURS.filter(b => ch.porteurs[b].length === 1).length, 10, "dix brevets sur Élodie seule");
  assert.equal(D.PORTEURS.filter(b => ch.porteurs[b].length === 0).length, 6, "six sur personne");
  assert.equal(E.chargeAdulte(S, "elodie"), 660);
  const l1 = "2027-01-04";
  assert.deepEqual([E.joursPresents(S, "tom", l1), E.chargeSemaine(S, "tom", l1), E.minutesPrises(S, "tom", l1), E.plafond(S, "tom", l1)],
    [5, 75, 75, 112]);
  assert.deepEqual([E.chargeSemaine(S, "tom", "2027-01-11"), E.plafond(S, "tom", "2027-01-11")], [105, 157]);
});

test("calendrier : semaines, étapes, âge, garde alternée (§ 4.1)", () => {
  const S = E.etatInitial("garnier");
  assert.equal(E.lundiDe("2027-03-30"), "2027-03-29");
  assert.equal(E.numeroSemaine(S, "2027-03-30"), 13);
  assert.equal(E.numeroSemaine(S, "2027-09-21"), 38);
  assert.equal(E.numeroSemaine(S, "2027-01-02"), 0);
  assert.equal(E.etape(S, "2027-04-21"), 2);
  assert.deepEqual([4, 5, 13, 14, 26, 27, 39, 40].map(n => E.etape(S, E.lundiDeSemaine(S, n))), [0, 1, 1, 2, 2, 3, 3, 4]);
  assert.equal(E.age(S, "tom", "2027-09-20"), 9);
  assert.equal(E.age(S, "tom", "2027-09-21"), 10);
  assert.deepEqual(E.presence(S, "tom", "2027-01-08"), { type: "depart", heure: "18:00" });
  assert.equal(E.presence(S, "tom", "2027-01-09").type, "absent");
  assert.equal(E.presence(S, "tom", "2027-01-10").type, "retour");
  assert.equal(E.presence(S, "tom", "2027-01-16").type, "present", "semaine paire : présent sept jours");
  assert.equal(E.jourDePresence(S, "tom", "2027-01-08"), true);
  assert.equal(E.jourDePresence(S, "tom", "2027-01-10"), false);
  assert.equal(E.presentAu(S, "tom", "2027-01-08", "apres_ecole"), true);
  assert.equal(E.presentAu(S, "tom", "2027-01-08", "soir"), false);
  assert.equal(E.presentAu(S, "tom", "2027-01-10", "soir"), true);
  assert.equal(E.presence(S, "jo", "2027-01-06").type, "present");
  assert.equal(E.presence(S, "jo", "2027-01-07").type, "absent");
  assert.equal(E.dateFr("2027-04-01"), "jeudi 1er avril 2027");
});

test("semaine 1 (critère 7) : 65 minutes tenues, 10 en relève, plis 5, 3, 6 et 3", () => {
  const S = E.etatAuPas(15), R = E.resume(S);
  assert.match(R["tom.semaine"], /tenu au tableau 65 min · relève 10 min$/);
  assert.deepEqual(E.compteSemaine(S, "table"), { tenu: 4, en_attente: 0, releve: 0, a_tenir: 0, du: 4 });
  assert.deepEqual(E.compteSemaine(S, "debarras"), { tenu: 3, en_attente: 0, releve: 1, a_tenir: 0, du: 4 });
  assert.deepEqual(E.compteSemaine(S, "tri"), { tenu: 3, en_attente: 0, releve: 0, a_tenir: 0, du: 3 });
  assert.equal(S.semaine.releves["debarras|2027-01-07"], "elodie");
  assert.deepEqual([S.plis.tom.tenue.n, S.plis.tom.matin.n, S.plis.elodie.appareil.n, S.plis.elodie.refaire.n], [5, 3, 6, 3]);
  assert.equal(R["tom.quarts"], "◔ 1 · ◑ 3 · ◕ 7 · ● 0");
});

test("« pas encore » ne laisse aucune trace (critère 8, V1)", () => {
  const avant = avantFinDuPas(25, 1);                 // Tom n'a pas encore demandé TAB-C
  const demande = D.RECIT[24].evenements.slice(-1)[0];
  assert.equal(demande.type, "brevet_demander");
  const apres = jouer(avant, [demande, { type: "brevet_attester", membre: "tom", brevet: "TAB-C", issue: "pas_encore", manque: "le sel" }]);
  assert.deepEqual(apres, avant, "état identique, champ pour champ, à celui d'avant la demande");
  // Pas 21 : la première tentative d'Élodie n'apparaît nulle part dans l'état.
  const S = E.etatAuPas(21);
  assert.ok(!JSON.stringify(S).includes("bouchon"), "ce qui manquait n'est écrit nulle part");
  assert.equal(E.brevetDe(S, "elodie", "ATE-A").phrase, "J'ai vu que tu as vérifié avec le pouce.");
  assert.equal(S.demandes.length, 0);
});

test("Charpente et charge d'Élodie au fil du récit (critères 9 et 10)", () => {
  const charp = { 18: 1, 21: 2, 26: 3, 28: 4, 30: 6, 31: 7, 32: 9, 34: 11 };
  let S = E.etatInitial("garnier");
  D.RECIT.forEach((pas, i) => {
    S = jouer(S, pas.evenements);
    const n = i + 1;
    if (charp[n]) assert.equal(E.charpente(S).n, charp[n], "Charpente au pas " + n);
    const charge = n <= 17 ? 660 : n <= 19 ? 585 : n <= 29 ? 575 : n <= 33 ? 570 : 555;
    assert.equal(E.chargeAdulte(S, "elodie"), charge, "charge d'Élodie au pas " + n);
  });
  assert.deepEqual([660, 585, 575, 570, 555].map(E.heuresMinutes), ["11 h", "9 h 45", "9 h 35", "9 h 30", "9 h 15"]);
});

test("doublure : elle compte pour l'enfant et n'allège pas l'adulte", () => {
  const S = E.etatAuPas(15);
  assert.equal(E.enDoublure(S, "table"), true);
  assert.equal(E.doublurePar(S, "table"), "elodie");
  assert.equal(E.minutesPrises(S, "tom", "2027-01-04"), 75);
  assert.equal(E.chargeAdulte(S, "elodie"), 660);
  const T = E.etatAuPas(18);                          // TAB-A acquis : table et débarras sortent de doublure
  assert.equal(E.enDoublure(T, "table"), false);
  assert.equal(E.enDoublure(T, "tri"), true);
  // V2 : le tri, usage en doublure, n'allège Élodie que le jour du brevet du Logis.
  const U = E.etatAuPas(22);
  assert.equal(U.postes.tri.statut, "usage");
  assert.equal(E.enDoublure(U, "tri"), true);
  assert.equal(E.enDoublure(E.etatAuPas(30), "tri"), false);
});

// -------------------------------------------------------------- les refus
test("refus, un par un (critère 11)", () => {
  const J0 = E.etatInitial("garnier");
  const lundi = jours(J0, 2);
  // gestes
  const seul = jouer(lundi, [{ type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1" }]);
  assert.equal(refus(seul, { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1" }, "deja_aujourdhui"),
    "Déjà noté aujourd'hui. Un geste se confirme sur trois jours différents.");
  assert.equal(refus(lundi, { type: "quart_fait_seul", membre: "tom", geste: "TAB-P-1" }, "age"),
    "Ce geste s'ouvre à 11 ans : danger : four ; et un budget à tenir. D'ici là, tu peux le voir et le faire avec quelqu'un.");
  assert.equal(refus(lundi, { type: "quart_fait_seul", membre: "tom", geste: "CAP-A-1" }, "geste_routine"),
    "Ce geste est une habitude : il passe au troisième quart quand le pli “Routine du matin sans rappel” est pris.");
  refus(lundi, { type: "quart_fait_seul", membre: "tom", geste: "ENT-A-1" }, "geste_recit");
  refus(lundi, { type: "quart_fait_seul", membre: "tom", geste: "ATE-A-2" }, "deja_su");
  refus(lundi, { type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-A-1" }, "pas_su");
  refus(lundi, { type: "quart_transmis", apprenti: "tom", passeur: "jo", geste: "ATE-A-2" }, "pas_accompagne");
  // plis
  const p22 = E.etatAuPas(22);
  assert.equal(refus(p22, { type: "pli_choisir", membre: "tom", modele: "linge" }, "trois_plis"),
    "Trois plis à la fois, pas plus. Mets-en un de côté.");
  const coche = jouer(lundi, [{ type: "pli_cocher", membre: "tom", pli: "matin" }]);
  assert.equal(refus(coche, { type: "pli_cocher", membre: "tom", pli: "matin" }, "deja_aujourdhui"), "Déjà coché aujourd'hui.");
  refus(jours(lundi, 2), { type: "pli_cocher", membre: "tom", pli: "matin" }, "pas_prevu");       // mercredi : pas d'école
  refus(E.etatAuPas(14), { type: "pli_cocher", membre: "tom", pli: "tenue" }, "absent");           // vendredi soir, parti
  refus(jours(E.etatAuPas(14), 1), { type: "pli_cocher", membre: "elodie", pli: "refaire" }, "pas_d_enfant");
  refus(lundi, { type: "pli_choisir", membre: "tom", modele: "refaire" }, "pli_adulte");
  // plaques
  assert.equal(refus(E.etatAuPas(14), { type: "poste_tenir", poste: "table" }, "pas_du"), "Ce poste n'est pas dû aujourd'hui.");
  const enAttente = avantFinDuPas(10, 1);
  refus(enAttente, { type: "poste_releve", poste: "debarras", par: "tom" }, "releve_titulaire");
  refus(lundi, { type: "poste_releve", poste: "table", par: "elodie" }, "pas_en_attente");
  // choix des postes
  const etabli = jouer(E.etatAuPas(10), [{ type: "etabli_ouvrir", meneur: "elodie" }]);
  const plus = jouer(etabli, [{ type: "poste_choisir", poste: "plantes", modele: "plantes", titulaire: "tom", a_partir_du: "2027-01-11" }]);
  assert.equal(E.minutesPrises(plus, "tom", "2027-01-11"), 135);
  refus(plus, { type: "poste_choisir", poste: "etendre", modele: "etendre", titulaire: "tom", a_partir_du: "2027-01-11" }, "plafond");
  assert.equal(E.messageRefus({ code: "plafond", plafond: 157 }), "Au-delà de 157 minutes, c'est trop pour une semaine.");
  assert.equal(refus(etabli, { type: "poste_choisir", poste: "pain", modele: "pain", titulaire: "tom", a_partir_du: "2027-01-11" }, "age_poste"),
    "Ce poste se prend à partir de 10 ans.");
  refus(etabli, { type: "poste_choisir", poste: "gouter", modele: "gouter", titulaire: "tom", a_partir_du: "2027-01-12" }, "pas_lundi");
  refus(etabli, { type: "poste_modifier", poste: "tri", jours: [1, 2, 3, 4, 5, 6, 7], a_partir_du: "2027-01-12" }, "pas_lundi");
  // usage avant huit semaines
  const e19 = jouer(E.etatAuPas(19), [{ type: "etabli_ouvrir", meneur: "elodie" }]);
  assert.equal(refus(e19, { type: "usage_constater", poste: "table" }, "pas_huit_semaines"), "Ce poste n'a pas encore été tenu huit semaines.");
  refus(E.etatAuPas(19), { type: "usage_constater", poste: "table" }, "etabli_ferme");
  // brevets
  refus(lundi, { type: "brevet_demander", membre: "tom", brevet: "TAB-A", ouvrage: "x", prevu_le: "2027-01-06", temoin: "jo" }, "pas_pret");
  const p17 = E.etatAuPas(17);
  refus(p17, { type: "brevet_demander", membre: "tom", brevet: "TAB-A", ouvrage: "x", prevu_le: "2027-01-27", temoin: "jo" }, "deja_une_demande");
  assert.equal(refus(p17, { type: "brevet_attester", membre: "tom", brevet: "TAB-A", issue: "acquis", phrase: "Très bien." }, "phrase"),
    "Dis ce que tu as vu : “J'ai vu que…”");
  refus(lundi, { type: "brevet_attester", membre: "tom", brevet: "TAB-A", issue: "acquis", phrase: "J'ai vu que oui." }, "pas_de_demande");
  refus(E.etatAuPas(18), { type: "brevet_remettre", membre: "tom", brevet: "TAB-A", montre_par: [], annonce: true }, "etabli_ferme");
  // clés
  const p29 = E.etatAuPas(29);
  const deux = jouer(p29, [
    { type: "tenue_oubliee", membre: "tom", cle: "gouter", par: "elodie" }, { type: "jour_suivant" },
    { type: "tenue_oubliee", membre: "tom", cle: "gouter", par: "elodie" }, { type: "etabli_ouvrir", meneur: "tom" }]);
  assert.equal(refus(deux, { type: "cle_reprise_constater", membre: "tom", cle: "gouter" }, "moins_de_trois"),
    "Moins de trois oublis en quatorze jours : la clé reste active.");
  refus(deux, { type: "tenue_oubliee", membre: "tom", cle: "gouter", par: "elodie" }, "oubli_deja_note");
  refus(p29, { type: "incident_securite", membre: "tom", cle: "feux", constate_par: "tom", fait: "x" }, "constat");
  refus(p29, { type: "tenue_oubliee", membre: "tom", cle: "four", par: "elodie" }, "cle_inactive");
  refus(p29, { type: "reprise_faire", membre: "tom", cle: "feux", avec: "elodie" }, "pas_en_reprise");
  refus(p29, { type: "merci_ecrire", de: "tom", pour: "tom", texte: "Merci." }, "merci");
  refus(p29, { type: "evenement_inconnu" }, "inconnu");
});

test("refus chez les Lefèvre : témoin enfant d'un brevet ▲, incident constaté par un enfant", () => {
  const S = E.etatInitial("lefevre");
  assert.equal(refus(S, { type: "brevet_demander", membre: "lena", brevet: "TAB-P", voie: "ouvrage", ouvrage: "x", prevu_le: "2027-01-10", temoin: "malo" }, "temoin_adulte"),
    "Ce brevet demande un témoin adulte.");
  assert.equal(refus(S, { type: "incident_securite", membre: "lena", cle: "feux", constate_par: "malo", fait: "x" }, "constat"),
    "Un incident se constate par un adulte, ou par quelqu'un qui tient la même clé.");
  assert.equal(refus(S, { type: "quart_fait_seul", membre: "zoe", geste: "ATE-A-1" }, "age"),
    "Ce geste s'ouvre à 7 ans : force : visser, pomper ; outils sans lame. D'ici là, tu peux le voir et le faire avec quelqu'un.");
  refus(S, { type: "poste_choisir", poste: "aspirateur", modele: "aspirateur", titulaire: "zoe", a_partir_du: "2027-01-04" }, "age_poste");
});

// ------------------------------------------------------- brevets, témoins
test("témoins possibles (D19) et « l'ouvrage fait foi » (D18)", () => {
  assert.deepEqual(E.temoinsPossibles(E.etatAuPas(16), "tom", "TAB-A"), ["elodie", "jo"]);
  assert.deepEqual(E.temoinsPossibles(E.etatAuPas(20), "elodie", "ATE-A"), ["tom", "jo"]);
  assert.deepEqual(E.temoinsPossibles(E.etatAuPas(29), "elodie", "ECR-A"), ["jo"]);
  assert.deepEqual(E.temoinsPossibles(E.etatAuPas(24), "tom", "TAB-C"), ["elodie", "jo"], "brevet ▲ : adultes seulement");
  // Léna n'ouvre jamais son carnet : elle demande depuis la carte.
  let L = E.etatInitial("lefevre");
  assert.equal(E.pret(L, "lena", "LIN-C"), false);
  assert.equal(E.ouvragePossible(L, "lena", "LIN-C"), true);
  assert.equal(E.ouvragePossible(L, "malo", "TAB-C"), false, "l'ordre des brevets reste exigé");
  assert.equal(E.ouvragePossible(L, "zoe", "TAB-A"), false, "l'âge reste exigé");
  L = jouer(L, [
    { type: "brevet_demander", membre: "lena", brevet: "LIN-C", voie: "ouvrage", ouvrage: "Une lessive menée du panier à l'armoire", prevu_le: "2027-01-06", temoin: "aurelie" },
    { type: "brevet_attester", membre: "lena", brevet: "LIN-C", issue: "acquis", phrase: "J'ai vu que tu as lu l'étiquette du pull." }]);
  assert.deepEqual(E.gestesDuBrevet("LIN-C").map(g => E.geste(L, "lena", g).q), [3, 3, 3, 3]);
  assert.equal(E.etatCle(L, "lena", "machine"), "a_remettre");
  assert.equal(E.enDoublure(L, "machine"), false, "le brevet compte dès le mot « acquis »");
  assert.equal(E.chargeAdulte(L, "aurelie", "2027-01-04"), 770 - 20);
});

test("récits confirmés (D12) : trois récits, un par jour, confirmés par l'autre personne", () => {
  let S = E.etatAuPas(19);
  const raconter = { type: "recit_raconter", membre: "elodie", geste: "ENT-A-1", texte: "J'ai dit que j'étais fatiguée.", confirme_par: "tom" };
  refus(S, { type: "recit_raconter", membre: "elodie", geste: "TAB-A-1", texte: "x", confirme_par: "tom" }, "pas_recit");
  refus(S, Object.assign({}, raconter, { confirme_par: "elodie" }), "recit_a_soi");
  S = jouer(S, [raconter]);
  assert.equal(E.geste(S, "elodie", "ENT-A-1").q, 2, "un récit raconté vaut un deuxième quart");
  refus(S, raconter, "deja_aujourdhui");
  refus(S, { type: "recit_confirmer", membre: "elodie", geste: "ENT-A-1", par: "jo" }, "pas_de_recit");
  S = jouer(S, [{ type: "recit_confirmer", membre: "elodie", geste: "ENT-A-1", par: "tom" }]);
  S = jouer(S, [{ type: "jour_suivant" }, raconter, { type: "recit_confirmer", membre: "elodie", geste: "ENT-A-1", par: "tom" }]);
  assert.equal(E.geste(S, "elodie", "ENT-A-1").q, 2);
  S = jouer(S, [{ type: "jour_suivant" }, raconter]);
  assert.equal(E.geste(S, "elodie", "ENT-A-1").q, 2, "un récit non confirmé ne compte pas");
  S = jouer(S, [{ type: "recit_confirmer", membre: "elodie", geste: "ENT-A-1", par: "tom" }]);
  assert.equal(E.geste(S, "elodie", "ENT-A-1").q, 3);
  assert.deepEqual(E.temoinsPossibles(S, "elodie", "ENT-A"), ["jo", "tom"], "qui a confirmé les récits peut témoigner");
});

test("récits avant le seuil d'âge : deux quarts, puis le troisième à l'anniversaire (revue des seuils)", () => {
  let S = E.etatInitial("lefevre");
  for (let i = 0; i < 3; i++) {
    S = jouer(S, [{ type: "jour_suivant" },
      { type: "recit_raconter", membre: "zoe", geste: "SOI-A-3", texte: "J'ai dit que j'avais froid.", confirme_par: "aurelie" },
      { type: "recit_confirmer", membre: "zoe", geste: "SOI-A-3", par: "aurelie" }]);
  }
  assert.equal(E.geste(S, "zoe", "SOI-A-3").q, 2);
  S = jours(S, E.ecart(S.date, "2027-07-18"));
  assert.equal(E.geste(S, "zoe", "SOI-A-3").q, 2, "la veille des sept ans");
  S = jours(S, 1);
  assert.equal(E.age(S, "zoe"), 7);
  assert.equal(E.geste(S, "zoe", "SOI-A-3").q, 3);
});

test("mode Libre : trois « seul » sur trois jours, « Qui t'a montré ? », quatrième quart (critère 33)", () => {
  let S = jours(E.etatInitial("garnier"), 2);
  S = jouer(S, [
    { type: "pli_cocher", membre: "tom", pli: "matin" }, { type: "poste_tenir", poste: "table" },
    { type: "quart_vu", membre: "tom", geste: "TAB-A-3", par: "elodie" },
    { type: "quart_fait_avec", membre: "tom", geste: "TAB-A-3", avec: "elodie" },
    { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-3" }, { type: "jour_suivant" },
    { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-3" }, { type: "jour_suivant" }]);
  assert.equal(E.geste(S, "tom", "TAB-A-3").q, 2);
  S = jouer(S, [{ type: "quart_fait_seul", membre: "tom", geste: "TAB-A-3" }]);
  assert.equal(E.geste(S, "tom", "TAB-A-3").q, 3);
  assert.equal(E.geste(S, "elodie", "TAB-A-3").q, 3);
  S = jouer(S, [{ type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-A-3" }]);
  assert.equal(E.geste(S, "elodie", "TAB-A-3").q, 4);
  assert.deepEqual(E.geste(S, "elodie", "TAB-A-3").transmis_a, ["tom"]);
  assert.equal(E.geste(S, "tom", "TAB-A-3").montre_par, "elodie");
});

test("Passeur adulte par transmission (D24) : deux gestes transmis, remis à l'Établi sans chef-d'œuvre", () => {
  let S = E.etatAuPas(19);
  assert.equal(E.pret(S, "elodie", "TAB-P"), false);
  assert.deepEqual(E.manquePourBrevet(S, "elodie", "TAB-P"), ["deux gestes transmis"]);
  S = jouer(S, [{ type: "quart_fait_avec", membre: "tom", geste: "TAB-C-2", avec: "elodie" }]);
  for (let i = 0; i < 3; i++) {
    S = jouer(S, [{ type: "jour_suivant" }, { type: "quart_fait_seul", membre: "tom", geste: "TAB-C-2" }]);
  }
  S = jouer(S, [{ type: "quart_fait_seul", membre: "tom", geste: "TAB-C-1" },
    { type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-C-1" },
    { type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-C-2" }]);
  assert.equal(E.pret(S, "elodie", "TAB-P"), true);
  assert.deepEqual(E.ordreDuJour(S).passeurs, [{ membre: "elodie", brevet: "TAB-P" }]);
  refus(S, { type: "brevet_remettre", membre: "elodie", brevet: "TAB-P", voie: "transmission", par: "tom", phrase: "J'ai vu que tu as gardé les mains dans le dos." }, "etabli_ferme");
  S = jouer(S, [{ type: "etabli_ouvrir", meneur: "tom" },
    { type: "brevet_remettre", membre: "elodie", brevet: "TAB-P", voie: "transmission", par: "tom", phrase: "J'ai vu que tu as gardé les mains dans le dos." }]);
  const b = E.brevetDe(S, "elodie", "TAB-P");
  assert.equal(b.voie, "transmission"); assert.equal(b.temoin, "tom");
  assert.equal(E.etatCle(S, "elodie", "four"), "active");
  refus(S, { type: "brevet_remettre", membre: "tom", brevet: "TAB-P", voie: "transmission" }, "pas_acquis");
});

// ---------------------------------------------------------------- les clés
test("clé à seuil (critère 12) : la clé du pain attend l'âge, puis se remet le jour des dix ans", () => {
  const veille = E.etatAuPas(32);
  assert.equal(E.etatCle(veille, "tom", "pain"), "attend_age");
  assert.equal(E.formuleCalendrier(veille, "tom", "pain"),
    "Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. Le 21 septembre 2027.");
  assert.deepEqual(D.RECIT[32].evenements, [{ type: "jour_suivant" }]);
  const jour = E.etatAuPas(33);
  assert.equal(E.etatCle(jour, "tom", "pain"), "active");
  assert.equal(jour.remises["tom|pain"], "2027-09-21");
});

test("reprise (critère 13) : la clé passe en reprise, le brevet et la Charpente ne changent pas", () => {
  const avant = E.etatAuPas(27), S = E.etatAuPas(28), apres = E.etatAuPas(29);
  assert.equal(E.etatCle(S, "elodie", "feux"), "en_reprise");
  assert.equal(S.reprises["elodie|feux"].par, "tom");
  assert.ok(E.detient(S, "elodie", "TAB-C"));
  assert.ok(E.charpente(S).porteurs["TAB-C"].includes("elodie"));
  assert.ok(E.charpente(S).n >= E.charpente(avant).n);
  assert.equal(E.etatCle(apres, "elodie", "feux"), "active");
  // Oublis de tenue : fenêtre de quatorze jours, soldés au constat.
  const p30 = E.etatAuPas(30);
  assert.equal(E.etatCle(p30, "tom", "gouter"), "active");
  assert.ok(p30.oublis.every(o => o.solde));
  const constat = avantFinDuPas(30, 1);
  assert.equal(E.etatCle(constat, "tom", "gouter"), "en_reprise");
  assert.equal(E.enDoublure(constat, "table"), false, "D29 : la doublure ne change pas pendant la reprise");
  assert.equal(E.peutConstater(p30, "elodie", "feux", "tom"), true);
  assert.equal(E.peutConstater(p30, "tom", "feux", "jo"), true, "un adulte de passage constate pour un enfant");
  assert.equal(E.peutAccompagnerReprise(p30, "tom", "gouter", "tom"), false);
});

test("ce qui manque et phrase d'équité (§ 4.7)", () => {
  const G = E.etatAuPas(15), L = E.etatInitial("lefevre");
  assert.deepEqual(E.ceQuiManque(G, "tom", "gouter"), ["trois gestes sur quatre"]);
  assert.deepEqual(E.ceQuiManque(G, "tom", "feux"), ["le brevet d'Apprenti de la Table", "quatre gestes sur quatre"]);
  assert.deepEqual(E.ceQuiManque(G, "tom", "four"), ["le brevet de Compagnon de la Table", "quatre gestes sur quatre", "deux gestes transmis", "l'âge, 11 ans"]);
  assert.equal(E.phraseEquite(L, "malo", "lena", "pain"),
    "Léna a la clé du pain : brevet de Compagnon du Cap, et 10 ans. Tu auras l'âge dans dix mois ; le brevet, tu peux le préparer dès maintenant.");
  assert.equal(E.phraseEquite(L, "malo", "lena", "feux"),
    "Léna a la clé des feux : brevet de Compagnon de la Table, et 9 ans. Tu as l'âge. Il te manque le brevet : le brevet d'Apprenti de la Table, quatre gestes sur quatre.");
  assert.equal(E.phraseEquite(L, "zoe", "malo", "caisse"),
    "Malo a la clé de la caisse : brevet d'Apprenti de l'Atelier. Tu auras l'âge dans six mois ; le brevet, tu peux le préparer dès maintenant.");
  assert.equal(E.phraseEquite(L, "lena", "malo", "matin"), "Malo a la clé du matin : brevet d'Apprenti du Cap. Tu l'as aussi.");
});

// ------------------------------------------------------- postes et usages
test("décisions de l'Établi : elles prennent effet le lundi (D2)", () => {
  const S = E.etatAuPas(12);
  assert.deepEqual(S.postes.debarras.jours, [1, 2, 3, 4, 5], "la semaine en cours n'est pas réécrite");
  assert.equal(E.minutesPrises(S, "tom", "2027-01-04"), 75);
  assert.deepEqual([E.minutesPrises(S, "tom", "2027-01-11"), E.chargeSemaine(S, "tom", "2027-01-11"), E.plafond(S, "tom", "2027-01-11")],
    [100, 105, 157], "jauge de la semaine à venir (critère 20)");
  assert.equal(E.occurrenceDue(S, "debarras", "2027-01-14"), false, "plus de débarras le jeudi");
  assert.equal(E.occurrenceDue(S, "plantes", "2027-01-14"), true);
  assert.equal(E.occurrenceDue(S, "plantes", "2027-01-07"), false);
  const lundi = jouer(S, [{ type: "etabli_clore", duree_min: 18 }, { type: "jour_suivant" }, { type: "jour_suivant" }, { type: "jour_suivant" }, { type: "jour_suivant" }]);
  assert.equal(lundi.date, "2027-01-11");
  assert.deepEqual(lundi.postes.debarras.jours, [1, 2, 3, 5]);
  assert.equal(lundi.postes.debarras.effet, null);
  assert.deepEqual(Object.keys(lundi.semaine.occ.plantes), ["2027-01-11", "2027-01-14"]);
  assert.equal(lundi.postes.table.semaines_tenues, 1);
});

test("usage : huit semaines tenues, constat à l'Établi, retour au tableau, poste laissé", () => {
  let S = E.etatInitial("garnier");
  for (let i = 0; i < 8; i++) S = E.semaineSuivante(S).etat;        // dimanche 28 février, semaine 8
  assert.equal(S.date, "2027-02-27");
  S = jours(S, 2);
  assert.equal(S.postes.table.semaines_tenues, 8);
  assert.deepEqual(E.ordreDuJour(S).usages, ["table", "debarras", "tri"]);
  S = jouer(S, [{ type: "etabli_ouvrir", meneur: "elodie" }, { type: "usage_constater", poste: "table" }]);
  assert.equal(S.postes.table.statut, "usage");
  assert.equal(S.semaine.occ.table, undefined, "un usage n'a plus de plaque");
  assert.equal(E.minutesPrises(S, "tom", S.semaine.lundi), E.minutesPrises(S, "tom", S.semaine.lundi), "il reste dans la charge");
  refus(S, { type: "poste_tenir", poste: "table" }, "pas_du");
  S = jouer(S, [{ type: "usage_remettre", poste: "table", semaines: 4, a_partir_du: "2027-03-08" },
    { type: "poste_laisser", poste: "tri", a_partir_du: "2027-03-08" }, { type: "etabli_clore", duree_min: 15 }]);
  assert.equal(E.resume(S).tableau.includes("à partir de lundi : table"), true);
  S = jours(S, 7);
  assert.equal(S.date, "2027-03-08");
  assert.equal(S.postes.tri.statut, "laisse");
  assert.equal(Object.keys(S.semaine.occ.table).length, 7);
  assert.equal(S.semaine.occ.tri, undefined);
  for (let i = 0; i < 4; i++) S = E.semaineSuivante(S).etat;
  assert.equal(S.postes.table.retour_compte, 4);
  assert.equal(E.usageConstatable(S, "table"), true, "quatre semaines tenues : retour à l'usage proposé");
});

test("deux semaines non tenues de suite (D39) : le poste est à changer", () => {
  let S = jours(E.etatInitial("garnier"), 2);
  S = jours(S, 14);                                               // personne ne tient rien pendant deux semaines
  assert.equal(S.postes.table.non_tenues_suite, 2);
  assert.equal(S.postes.table.semaines_tenues, 0);
  assert.deepEqual(E.ordreDuJour(S).a_changer, ["table", "debarras", "tri"]);
  assert.equal(Object.values(E.etatAuPas(10).semaine.occ.debarras).includes("releve"), true);
});

// ------------------------------------------------ rythme, pause, sommeil
test("« Semaine suivante » depuis le pas 15 (critère 15)", () => {
  const avant = E.etatAuPas(15), r = E.semaineSuivante(avant), S = r.etat;
  assert.equal(S.date, "2027-01-17");
  assert.equal(S.etablis.tenus, avant.etablis.tenus + 1);
  assert.equal(S.etablis.dernier, "2027-01-14");
  Object.keys(S.semaine.occ).forEach(pid => {
    Object.keys(S.semaine.occ[pid]).forEach(d => assert.equal(S.semaine.occ[pid][d], d < S.date ? "tenu" : "a_tenir", pid + " " + d));
  });
  assert.equal(E.compteSemaine(S, "plantes").du, 2, "les plantes choisies à l'Établi sont au tableau");
  assert.equal(S.plis.tom.tenue.n, avant.plis.tom.tenue.n + 6, "lundi à samedi");
  assert.equal(S.plis.tom.matin.n, avant.plis.tom.matin.n + 4, "quatre matins d'école");
  assert.equal(S.plis.elodie.appareil.n, avant.plis.elodie.appareil.n + 6);
  assert.equal(S.plis.elodie.refaire.n, avant.plis.elodie.refaire.n + 6, "un enfant est présent chaque jour");
  assert.ok(r.evenements.length > 20);
  assert.equal(jouer(avant, r.evenements).date, S.date, "les événements joués se rejouent tels quels");
});

test("Établis sautés (D46, D47) : deux de suite, et l'ouverture passe en reprise", () => {
  let S = E.etatAuPas(15);                                         // dimanche 10 janvier, un Établi tenu
  S = jours(S, 1);
  assert.equal(S.etablis.sautes, 0, "l'Établi de la semaine 1 a eu lieu");
  S = jours(S, 7);
  assert.equal(S.etablis.sautes, 1);
  S = jours(S, 7);
  assert.equal(S.etablis.sautes, 2);
  S = jouer(S, [{ type: "etabli_ouvrir", meneur: "elodie" }]);
  assert.equal(S.etablis.reprise, true);
  assert.equal(E.resume(S).etablis, "tenus 1 · sautés de suite 2 · ouvert en reprise");
  S = jouer(S, [{ type: "etabli_clore", duree_min: 15 }]);
  assert.deepEqual([S.etablis.sautes, S.etablis.reprise, S.etablis.tenus], [0, false, 2]);
  // Pas 24 du récit : même mécanique, valeurs imposées par le saut.
  assert.equal(E.etatAuPas(24).etablis.reprise, true);
  assert.equal(E.etatAuPas(23).etablis.sautes, 2);
});

test("rythme de l'Établi : hebdomadaire, puis une semaine sur deux, puis mensuel", () => {
  const S = E.etatAuPas(32);                                       // lundi 20 septembre, semaine 38, étape 3
  assert.equal(E.etabliDuLaSemaine(S, "2027-09-20"), true);
  assert.equal(E.etabliDuLaSemaine(S, "2027-09-27"), false, "semaine 39, impaire");
  assert.equal(E.prochainEtabli(S), "2027-09-23");
  let T = jours(S, 7);                                             // lundi 27 septembre
  assert.equal(T.etablis.sautes, 1, "l'Établi de la semaine 38 n'a pas eu lieu");
  assert.equal(E.prochainEtabli(T), "2027-10-07");
  const etape3 = Object.assign({}, S, { date: "2027-08-03" });     // semaine 31, impaire
  assert.equal(E.etabliAujourdhui(etape3), false);
  assert.equal(E.dateFr(E.prochainEtabli(etape3), true), "jeudi 12 août");
  assert.equal(E.dateFr(E.prochainEtabli(E.etatAuPas(35)), true), "jeudi 6 janvier", "en sommeil : le premier jeudi du mois");
  assert.equal(E.etabliAujourdhui(E.etatAuPas(10)), true);
  assert.equal(E.etabliAujourdhui(E.etatAuPas(13)), false, "déjà tenu cette semaine");
  assert.equal(E.meneurSuivant(E.etatInitial("garnier")), "tom");
});

test("sommeil (D52) : à l'entrée dans la semaine 40, puis « Rouvrir pour une envie nouvelle »", () => {
  let S = E.etatAuPas(33);
  refus(S, { type: "app_reveiller" }, "pas_en_sommeil");
  S = jours(S, 12);
  assert.equal(S.date, "2027-10-03"); assert.equal(S.sommeil, false);
  S = jours(S, 1);
  assert.equal(E.numeroSemaine(S), 40); assert.equal(E.etape(S), 4); assert.equal(S.sommeil, true);
  const sautes = S.etablis.sautes;
  S = jours(S, 14);
  assert.equal(S.etablis.sautes, sautes, "en sommeil, l'Établi se tient sans téléphone : rien n'est compté");
  S = jouer(S, [{ type: "app_reveiller" }]);
  assert.equal(S.sommeil, false);
  assert.equal(jours(S, 7).sommeil, false, "une fois rouverte, l'app ne se rendort pas seule");
  assert.equal(E.etatAuPas(34).sommeil, true);
  assert.equal(E.etatAuPas(34).livre_imprime_le, "2027-10-07");
});

test("saison (D45) : objectif = Charpente + 3, plafonné à 16", () => {
  const S = E.etatAuPas(27);
  assert.deepEqual(S.saisons_closes, [{ n: 1, atteint: true, charpente: 3, objectif: 3 }]);
  assert.deepEqual(S.saison, { n: 2, debut: "2027-04-05", fin: "2027-07-04", depart: 3, objectif: 6, ouvrage: "o3", realise: null });
  assert.deepEqual(E.etatAuPas(31).saisons_closes[1], { n: 2, atteint: true, charpente: 7, objectif: 6 });
});

// ------------------------------------------------------------ les Lefèvre
test("Lefèvre, fin de J0 (critère 14, § 9.12)", () => {
  const S = E.etatInitial("lefevre"), l1 = "2027-01-04";
  const lire = m => [E.chargeSemaine(S, m, l1), E.minutesPrises(S, m, l1), E.plafond(S, m, l1)];
  assert.deepEqual(lire("zoe"), [35, 35, 52]);
  assert.deepEqual(lire("malo"), [105, 105, 157]);
  assert.deepEqual(lire("lena"), [140, 140, 210]);
  assert.equal(E.heuresMinutes(E.chargeAdulte(S, "aurelie", l1)), "12 h 50");
  assert.equal(E.heuresMinutes(E.chargeAdulte(S, "david", l1)), "8 h 35");
  const ch = E.charpente(S);
  assert.equal(ch.seuil, 3);
  assert.equal(ch.n, 5);
  assert.deepEqual(ch.tenus, ["TAB-A", "LOG-A", "CAP-A", "CAP-C", "SOI-A"]);
  assert.deepEqual(ch.porteurs["CAP-A"], ["aurelie", "david", "lena", "malo"]);
  const sur = n => D.PORTEURS.filter(b => ch.porteurs[b].length === n);
  assert.deepEqual(sur(2), ["TAB-C", "LIN-A", "LOG-C", "ATE-A", "SOI-C"]);
  assert.deepEqual(sur(1), ["LIN-C", "ATE-C"]);
  assert.deepEqual(sur(0), ["ENT-A", "ENT-C", "ECR-A", "ECR-C"]);
  const ouverts = m => D.BREVETS.filter(b => E.ageOuvert(S, m, b.id)).length;
  assert.deepEqual([ouverts("lena"), ouverts("malo"), ouverts("zoe")], [24, 16, 0]);
  assert.equal(E.anniversaire(S, "zoe", 7), "2027-07-19");
  assert.deepEqual(E.clesDe(S, "lena", "active"), ["gouter", "feux", "penderie", "chambre", "matin", "agenda", "pain", "bains"]);
  assert.deepEqual(E.clesDe(S, "malo", "active"), ["caisse", "matin"]);
  assert.equal(E.clesDe(S, "david", "active").length, 10);
  assert.equal(E.clesDe(S, "aurelie", "active").length, 11);
  assert.equal(E.pret(S, "lena", "CAP-P"), false);
  assert.deepEqual(E.manquePourBrevet(S, "lena", "CAP-P"), ["quatre gestes sur quatre", "deux gestes transmis"]);
  assert.equal(E.pret(S, "david", "ATE-P"), false, "tout l'Atelier, sauf le titre");
  assert.deepEqual(E.manquePourBrevet(S, "david", "ATE-P"), ["deux gestes transmis"]);
  assert.deepEqual([S.saison.objectif, S.saison.ouvrage, S.saison.vise], [8, "o7", ["LIN-C"]]);
  assert.equal(E.meneurSuivant(S), "malo");
  assert.deepEqual(E.tourDesMeneurs(S), ["malo", "lena", "aurelie", "david"]);
  assert.deepEqual(E.ordreDuChoix(S), ["zoe", "malo", "lena"]);
  assert.equal(E.doublurePar(S, "plantes"), "malo");
  assert.equal(E.resume(S).date, "dimanche 3 janvier 2027 · J0 · étape 0");
  assert.equal(E.resume(S).charpente, "5 sur 16 (TAB-A, LOG-A, CAP-A, CAP-C, SOI-A)");
});

test("Lefèvre : une semaine ordinaire, Établi du dimanche mené par Malo", () => {
  let S = jours(E.etatInitial("lefevre"), 1);
  assert.equal(Object.keys(S.semaine.occ).length, 8);
  S = E.semaineSuivante(S).etat;
  assert.equal(S.date, "2027-01-11");
  assert.equal(S.etablis.tenus, 1);
  assert.equal(S.etablis.meneur, "malo");
  assert.equal(S.etablis.dernier, "2027-01-10");
  assert.equal(S.postes.plantes.semaines_tenues, 1);
  assert.equal(E.resume(S)["zoe.semaine"], "7 jours de présence · charge 35 min · pris 35 min (plafond 52) · tenu au tableau 0 min · relève 0 min");
  assert.equal(S.plis.zoe.linge.n, 7, "l'âge d'un pli est un conseil, pas un verrou (D42)");
});
