/* Tests du moteur de L'Équipage : `node --test tests/`
   Ils rejouent tout le scénario du mode Récit (34 pas) et comparent chaque
   état attendu de la section 7 du dossier de réalisation, puis vérifient
   les critères d'acceptation 1 à 12 de la section 11. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const FQ = require(path.join(__dirname, '..', 'js', 'engine.js'));
const D = require(path.join(__dirname, '..', 'js', 'data.js'));

const ORDRE = ['sacha', 'hugo', 'claire', 'julien'];
function souffles(e) { return ORDRE.map(id => FQ.membre(e, id).souffle); }
function resume(e) {
  const v = FQ.vue(e);
  return {
    cumul: e.navire.cumul, semaine: e.semaine.milles,
    escale: v.prochaineEscale ? v.prochaineEscale.nom : 'arrivée', reste: v.resteAvantEscale,
    souffle: souffles(e), fanaux: v.fanaux, breches: v.brechesOuvertes.length,
    pavillons: Object.keys(e.semaine.pavillons), bosco: e.semaine.bosco, meteo: e.semaine.meteo.carte
  };
}
function jouer(etat, evenements) {
  const r = FQ.rejouer(etat, evenements);
  assert.equal(r.erreur, null, r.erreur ? r.erreur.code + ' — ' + r.erreur.message : '');
  return r.etat;
}
function refuse(etat, ev, code) {
  const r = FQ.appliquer(etat, ev);
  assert.ok(r.erreur, 'aurait dû être refusé : ' + JSON.stringify(ev));
  if (code) { assert.equal(r.erreur.code, code); }
  assert.equal(r.etat, etat, 'un refus rend l\u2019état inchangé');
  assert.ok(r.erreur.message && !/\[|undefined/.test(r.erreur.message), 'message prêt à afficher : ' + r.erreur.message);
  return r.erreur;
}
function invariants(e, ou) {
  const somme = e.journal.reduce((s, l) => s + (l.milles || 0), 0);
  assert.equal(somme, e.navire.cumul, ou + ' : cumul = somme des milles du journal');
  assert.ok(e.navire.position <= e.navire.cumul, ou + ' : position ≤ cumul');
  if (!e.navire.aLaCape) { assert.equal(e.navire.position, e.navire.cumul, ou + ' : position = cumul hors cape'); }
  e.membres.forEach(m => assert.ok(m.souffle >= 0 && m.souffle <= 10, ou + ' : Souffle de ' + m.id + ' entre 0 et 10'));
  e.journal.forEach(l => {
    assert.ok(!('total' in l) && !('totalParMarin' in l), 'aucune ligne ne porte de total par marin');
    const p = FQ.phraseLigne(e, l);
    assert.ok(typeof p.texte === 'string' && p.texte.length > 0, ou + ' : phrase pour la ligne ' + l.type);
    assert.ok(!/undefined|NaN|\[object/.test(p.texte + p.effet), ou + ' : phrase propre : ' + p.texte + ' ' + p.effet);
  });
}
const J = { type: 'passer_au_jour_suivant' };
const man = (par, manoeuvre, genre, texte) => ({ type: 'declarer_manoeuvre', par, manoeuvre, genre, texte });
const bloc = (par, b) => ({ type: 'declarer_bloc', par, bloc: b });
const pouvoir = (par, p, plus) => Object.assign({ type: 'lancer_pouvoir', par, pouvoir: p }, plus || {});
const lundi4 = () => jouer(FQ.creerEtat(D.familles.morel), [J]);

/* ------------------------------------------------------------------ Critère 1 */
test('1. calculerEtape : 210, 100, 220, 250, 220 pour les cinq familles', () => {
  const attendu = { morel: 210, garnier: 100, benali_rousseau: 220, lefevre: 250, petit_diallo: 220 };
  for (const nom of Object.keys(attendu)) {
    const f = D.modeles[nom];
    assert.equal(FQ.joursDeMarin(f.membres, f.presence, f.reglages), f.joursDeMarin, 'jours de marin — ' + nom);
    assert.equal(FQ.calculerEtape(f.membres, f.presence, f.reglages), attendu[nom], 'étape — ' + nom);
  }
});

/* ------------------------------------------------------------------ État initial */
test('État de fin de J0 des Morel', () => {
  const e = FQ.creerEtat(D.familles.morel);
  assert.equal(e.date, '2027-01-03');
  assert.equal(e.traversee.etape, 210);
  assert.deepEqual(e.traversee.route.map(p => p.seuil), [0, 210, 420, 630, 840, 1050, 1260]);
  assert.deepEqual(e.membres.map(m => m.taille), ['S', 'L', 'XL', 'XL']);
  assert.deepEqual(e.membres.map(m => m.role), ['gabier', 'navigateur', 'barreur', 'coq']);
  assert.deepEqual(e.membres.map(m => m.fond), ['M01', 'M06', 'M16', 'M14']);
  assert.equal(e.semaine.numero, 0); assert.equal(e.semaine.bosco, 'sacha'); assert.equal(e.semaine.roleVacant, 'vigie');
  assert.deepEqual(e.reglement.map(r => r.id), ['R1', 'R2', 'R3', 'R4', 'R5', 'R6']);
  assert.equal(e.escales[0].point, 'ouessant'); assert.equal(e.escales[0].choix, 'E01');
  assert.deepEqual(e.paquet.pioche.slice(0, 2), ['brume', 'calme_plat']);
  assert.equal(e.reglages.tableau.length, 19);
  assert.equal(JSON.stringify(e), JSON.stringify(JSON.parse(JSON.stringify(e))), 'état sérialisable');
});

/* ------------------------------------------------------------------ Critères 2 et 3 : le Récit, pas à pas */
const ATTENDU = {
  1: [0, 0, 'Ouessant', 210, [5, 5, 5, 5], 0, 0, [], 'sacha', null],
  2: [0, 0, 'Ouessant', 210, [5, 5, 5, 5], 0, 0, [], 'sacha', null],
  3: [0, 0, 'Ouessant', 210, [5, 1, 5, 5], 0, 0, [], 'sacha', 'calme_plat'],
  4: [45, 45, 'Ouessant', 165, [5, 1, 5, 5], 0, 0, [], 'sacha', 'calme_plat'],
  5: [45, 45, 'Ouessant', 165, [8, 3, 8, 7], 1, 0, [], 'sacha', 'calme_plat'],
  6: [70, 70, 'Ouessant', 140, [8, 3, 8, 7], 1, 0, ['sacha'], 'sacha', 'calme_plat'],
  7: [70, 70, 'Ouessant', 140, [10, 6, 10, 8], 2, 0, ['sacha'], 'sacha', 'calme_plat'],
  8: [85, 85, 'Ouessant', 125, [7, 6, 10, 8], 2, 0, ['sacha'], 'sacha', 'calme_plat'],
  9: [110, 110, 'Ouessant', 100, [10, 9, 7, 9], 2, 0, ['sacha'], 'sacha', 'calme_plat'],
  10: [140, 140, 'Ouessant', 70, [10, 9, 7, 9], 2, 0, ['sacha'], 'sacha', 'calme_plat'],
  11: [140, 140, 'Ouessant', 70, [10, 10, 8, 10], 2, 1, ['sacha'], 'sacha', 'calme_plat'],
  12: [180, 180, 'Ouessant', 30, [10, 10, 10, 8], 3, 1, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  13: [180, 180, 'Ouessant', 30, [10, 10, 10, 10], 3, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  14: [195, 195, 'Ouessant', 15, [10, 10, 10, 10], 3, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  15: [210, 210, 'îles Scilly', 210, [6, 10, 10, 10], 4, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  16: [225, 225, 'îles Scilly', 195, [8, 7, 10, 8], 4, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  17: [255, 255, 'îles Scilly', 165, [8, 7, 10, 8], 4, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  18: [255, 255, 'îles Scilly', 165, [8, 7, 10, 8], 4, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  19: [255, 255, 'îles Scilly', 165, [10, 9, 10, 10], 4, 0, ['sacha', 'claire'], 'sacha', 'calme_plat'],
  20: [255, 0, 'îles Scilly', 165, [10, 9, 10, 10], 0, 0, [], 'hugo', 'vent_arriere'],
  21: [620, 140, 'Cork', 10, [6, 8, 7, 4], 2, 0, [], 'claire', 'courrier_du_bord'],
  22: [620, 140, 'Cork', 10, [6, 8, 7, 4], 2, 0, [], 'claire', 'courrier_du_bord'],
  23: [810, 190, 'Hébrides', 30, [9, 7, 10, 6], 4, 0, [], 'julien', 'homme_a_la_mer'],
  24: [1260, 235, 'arrivée', 0, [5, 6, 5, 8], 5, 0, ['claire'], 'hugo', 'silence_radio'],
  25: [1260, 0, 'îles Vestmann', 210, [7, 6, 7, 9], 0, 0, [], 'sacha', null],
  26: [1300, 40, 'îles Vestmann', 170, [7, 6, 7, 9], 1, 0, [], 'hugo', 'banc_de_cachalots'],
  27: [2010, 100, 'Point Cachalot', 90, [6, 6, 9, 4], 1, 0, [], 'hugo', 'vent_debout'],
  28: [2010, 100, 'Point Cachalot', 90, [6, 6, 9, 4], 2, 0, [], 'hugo', 'vent_debout'],
  29: [3780, 0, 'arrivée', 0, [10, 4, 8, 6], 2, 0, [], 'sacha', null],
  30: [3780, 0, 'arrivée', 0, [10, 4, 8, 6], 2, 0, [], 'sacha', null],
  31: [4830, 210, 'cap Horn', 210, [10, 10, 6, 8], 1, 0, [], 'julien', null]
};
test('2. Le Récit se rejoue sans aucun refus, et chaque état attendu des pas 1 à 31 est retrouvé', () => {
  for (let n = 1; n <= 34; n++) {
    const r = FQ.etatDuPas(n);
    assert.equal(r.erreur, null, 'pas ' + n + ' : ' + JSON.stringify(r.erreur));
    assert.equal(r.etat.date, D.recit[n - 1].date, 'date du pas ' + n);
    invariants(r.etat, 'pas ' + n);
    if (ATTENDU[n]) {
      const a = ATTENDU[n], o = resume(r.etat);
      assert.deepEqual([o.cumul, o.semaine, o.escale, o.reste, o.souffle, o.fanaux, o.breches, o.pavillons, o.bosco, o.meteo], a, 'état attendu du pas ' + n);
    }
  }
  assert.equal(D.recit.length, 34);
});
test('2 bis. Détails des pas 3 à 20 donnés par le dossier', () => {
  const p = n => FQ.etatDuPas(n).etat;
  /* pas 3 */
  assert.deepEqual(p(3).paquet.jouees, ['calme_plat']);
  assert.equal(p(3).paquet.pioche[p(3).paquet.pioche.length - 1], 'brume');
  assert.equal(p(3).semaine.meteo.jour, '2027-01-05');
  /* pas 5 : fanal du lundi */
  assert.deepEqual(p(5).semaine.fanaux, [true, false, false, false, false, false, false]);
  /* pas 6 : Julien en déplacement, le couvert orphelin puis pris */
  assert.equal(FQ.estPresent(p(6), 'julien'), false);
  assert.deepEqual(p(6).jour.orphelines, []);
  const pris = p(6).journal.filter(l => l.manoeuvre === 'M01' && l.date === '2027-01-05')[0];
  assert.ok(pris.marques.includes('orpheline') && pris.par === 'hugo');
  /* pas 7 : gains au plafond écrits à 0 */
  const plafond = p(7).journal.filter(l => l.type === 'bloc' && l.date === '2027-01-05' && l.marques.includes('plafond'));
  assert.equal(plafond.length, 2, 'Sacha et Claire perdent chacun un bloc au plafond');
  plafond.forEach(l => assert.equal(l.souffle[l.par], 0));
  /* pas 8 : le cumul repasse par 70 ; bien vu */
  let e = FQ.etatAvantLePas(8);
  const evs = D.recit[7].evenements;
  e = jouer(e, [evs[0], evs[1]]); assert.equal(e.navire.cumul, 75);
  e = jouer(e, [FQ.resoudre(e, evs[2])]); assert.equal(e.navire.cumul, 70);
  const lavabo = p(8).journal.filter(l => l.type === 'manoeuvre' && l.manoeuvre === 'M12');
  assert.deepEqual(lavabo.map(l => l.statut), ['a_reprendre', 'faite']);
  const lv = p(8).journal.filter(l => l.manoeuvre === 'M06' && l.date === '2027-01-06')[0];
  assert.equal(lv.milles, 10); assert.ok(lv.marques.includes('bien_vu'));
  assert.match(FQ.phraseLigne(p(8), lv).effet, /bien vu, 10 milles/);
  /* pas 9 : Claire à 4 juste après la permission */
  e = jouer(FQ.etatAvantLePas(9), [D.recit[8].evenements[0]]);
  assert.equal(FQ.membre(e, 'claire').souffle, 4);
  /* pas 10 : sablier dépassé de 20 minutes */
  assert.equal(FQ.vue(p(10)).sabliers.hugo.depassement, 20);
  /* pas 11 : brèche sans nom, dîner pas fait */
  const breche = p(11).journal.filter(l => l.type === 'breche')[0];
  assert.equal(breche.par, undefined);
  assert.equal(p(11).breches[0].regle, 'R3');
  assert.ok(!/Sacha|Hugo|Claire|Julien/.test(FQ.phraseLigne(p(11), breche).texte));
  const pasFaites = p(11).journal.filter(l => l.type === 'pas_faite');
  assert.equal(pasFaites.length, 1); assert.equal(pasFaites[0].manoeuvre, 'M14'); assert.equal(pasFaites[0].par, undefined);
  assert.equal(FQ.phraseLigne(p(11), pasFaites[0]).texte, 'Le dîner n\u2019a pas été préparé.');
  /* pas 13 : réparation signée, point à voir */
  assert.equal(p(13).breches[0].signeePar, 'julien'); assert.equal(p(13).breches[0].reparation, 'R6');
  assert.equal(p(13).aVoir.length, 1); assert.equal(p(13).aVoir[0].decision, null);
  /* pas 15 : 205 après le premier événement, Ouessant atteinte et prévue le 9 */
  e = jouer(FQ.etatAvantLePas(15), [D.recit[14].evenements[0]]); assert.equal(e.navire.cumul, 205);
  assert.equal(p(15).escales[0].atteinteLe, '2027-01-09'); assert.equal(p(15).escales[0].prevueLe, '2027-01-09');
  const pos = FQ.positionSurRoute(p(15).traversee, p(15).navire.position);
  assert.equal(pos.segment, 1); assert.equal(pos.fraction, 0);
  assert.equal(FQ.vue(p(15)).escaleDuSoir.point, 'ouessant');
  /* pas 16 */
  assert.equal(p(16).escales[0].tenueLe, '2027-01-09');
  /* pas 17 : un point d'historique */
  assert.deepEqual(p(17).historique.map(h => [h.semaine, h.milles, h.cumul, h.fanaux, h.bosco, h.meteo]), [[1, 255, 255, 4, 'sacha', 'calme_plat']]);
  assert.equal(p(17).journal.filter(l => l.type === 'merci').length, 4);
  /* pas 18 */
  const r3 = FQ.regle(p(18), 'R3');
  assert.equal(r3.amendements.length, 1); assert.equal(r3.amendements[0].date, '2027-01-10');
  assert.equal(p(18).aVoir.filter(v => !v.decision).length, 0);
  /* pas 19 */
  assert.equal(p(19).escales[1].choix, 'E03'); assert.equal(p(19).semaine.carreTenu, true);
  /* pas 20 */
  assert.deepEqual(FQ.rolesDe(p(20), 'hugo'), ['navigateur', 'vigie']);
  assert.equal(p(20).semaine.meteo.jour, '2027-01-13');
  assert.equal(p(20).historique.length, 1, 'le lundi ne double pas le point du carré');
});
test('2 ter. Tableau de contrôle de la semaine 1 : 45, 25, 40, 30, 40, 45, 30 (par marin : pour les tests seulement)', () => {
  const e = FQ.etatDuPas(19).etat;
  const attendu = {
    '2027-01-04': [15, 10, 10, 10, 0, 45], '2027-01-05': [0, 15, 10, 0, 0, 25], '2027-01-06': [15, 15, 10, 0, 0, 40],
    '2027-01-07': [10, 5, 10, 5, 0, 30], '2027-01-08': [15, 15, 0, 10, 0, 40], '2027-01-09': [10, 10, 5, 10, 10, 45],
    '2027-01-10': [10, 10, 5, 5, 0, 30]
  };
  let cumul = 0;
  for (const date of Object.keys(attendu)) {
    const lignes = e.journal.filter(l => l.date === date);
    const parMarin = ORDRE.map(id => lignes.filter(l => l.type === 'manoeuvre' && l.par === id).reduce((s, l) => s + l.milles, 0));
    const commun = lignes.filter(l => l.type !== 'manoeuvre').reduce((s, l) => s + l.milles, 0);
    const jour = parMarin.reduce((a, b) => a + b, 0) + commun;
    assert.deepEqual(parMarin.concat([commun, jour]), attendu[date], date);
    cumul += jour;
  }
  assert.equal(cumul, 255);
});
test('3. Fin du pas 19 : 255 milles, Souffle 10, 9, 10, 10, quatre fanaux, aucune brèche, deux pavillons', () => {
  const e = FQ.etatDuPas(19).etat, v = FQ.vue(e);
  assert.equal(e.navire.cumul, 255); assert.deepEqual(souffles(e), [10, 9, 10, 10]);
  assert.equal(v.fanaux, 4); assert.equal(v.brechesOuvertes.length, 0);
  assert.equal(Object.keys(e.semaine.pavillons).length, 2);
});

/* ------------------------------------------------------------------ Critère 4 */
test('4. Bosco : sacha, hugo, claire, julien pour les semaines 1 à 4 ; hugo en semaine 10', () => {
  const e = FQ.creerEtat(D.familles.morel);
  assert.deepEqual([1, 2, 3, 4].map(n => FQ.bosco(e, n)), ['sacha', 'hugo', 'claire', 'julien']);
  assert.equal(FQ.bosco(e, 10), 'hugo');
  assert.deepEqual([9, 14, 25, 40, 47, 50].map(n => FQ.bosco(e, n)), ['sacha', 'hugo', 'sacha', 'julien', 'claire', 'hugo']);
  assert.equal(FQ.numeroSemaine(e, '2027-03-14'), 10);
});

/* ------------------------------------------------------------------ Critère 5 */
test('5. Le Souffle reste entre 0 et 10 ; un gain au plafond écrit une ligne à 0 ; l\u2019ordre compte', () => {
  let e = lundi4();
  FQ.membre(e, 'sacha').souffle = 10;
  const r = FQ.appliquer(e, bloc('sacha', 'matin'));
  assert.equal(r.erreur, null);
  assert.equal(FQ.membre(r.etat, 'sacha').souffle, 10);
  assert.equal(r.ligne.souffle.sacha, 0); assert.ok(r.ligne.marques.includes('plafond'));
  assert.equal(FQ.vue(r.etat).blocsDus.sacha[0].etat, 'tenu_plafond');
  /* ordre : dépenser d'abord puis gagner ≠ gagner d'abord puis dépenser */
  let a = lundi4(); FQ.membre(a, 'claire').souffle = 10;
  a = jouer(a, [{ type: 'prendre_permission', par: 'claire', permission: 'premier_servi' }, bloc('claire', 'journee')]);
  let b = lundi4(); FQ.membre(b, 'claire').souffle = 10;
  b = jouer(b, [bloc('claire', 'journee'), { type: 'prendre_permission', par: 'claire', permission: 'premier_servi' }]);
  assert.equal(FQ.membre(a, 'claire').souffle, 10); assert.equal(FQ.membre(b, 'claire').souffle, 9);
  /* jamais sous 0 */
  let c = lundi4(); FQ.membre(c, 'hugo').souffle = 1;
  refuse(c, pouvoir('hugo', 'route_libre'), 'ERR_PAS_DE_CARTE');
  c = jouer(c, [{ type: 'tirer_meteo' }]);
  assert.equal(refuse(c, pouvoir('hugo', 'route_libre'), 'ERR_SOUFFLE').message, 'Il te manque 3 Souffle.');
});

/* ------------------------------------------------------------------ Critère 6 */
test('6. Pouvoirs : jamais pour soi, jamais ceux d\u2019un autre rôle ; le Bosco tient le rôle vacant', () => {
  let e = lundi4();
  refuse(e, pouvoir('julien', 'ration_chaude', { cible: 'julien' }), 'ERR_POUR_SOI');
  refuse(e, pouvoir('claire', 'ration_chaude', { cible: 'hugo' }), 'ERR_PAS_TON_POUVOIR');
  e = jouer(e, [man('hugo', 'M06', 'fond'), man('sacha', 'M01', 'fond')]);
  const ligneHugo = e.journal.filter(l => l.manoeuvre === 'M06')[0].n, ligneSacha = e.journal.filter(l => l.manoeuvre === 'M01')[0].n;
  refuse(e, pouvoir('sacha', 'bien_vu', { ligne: ligneSacha }), 'ERR_POUR_SOI');
  refuse(e, pouvoir('hugo', 'bien_vu', { ligne: ligneSacha }), 'ERR_PAS_TON_POUVOIR');
  const ok = FQ.appliquer(e, pouvoir('sacha', 'bien_vu', { ligne: ligneHugo }));
  assert.equal(ok.erreur, null); assert.equal(ok.etat.navire.cumul, 15);
  refuse(ok.etat, pouvoir('sacha', 'bien_vu', { ligne: ligneHugo }), 'ERR_DEJA_FAIT');
  refuse(ok.etat, { type: 'dire_a_reprendre', par: 'claire', ligne: ligneHugo }, 'ERR_BIEN_VU');
  /* semaine 2 : Sacha n'est plus Vigie, Hugo l'est */
  let s2 = FQ.etatDuPas(20).etat;
  s2 = jouer(s2, [man('hugo', 'M06', 'fond'), man('sacha', 'M01', 'fond')]);
  const l2 = s2.journal.filter(l => l.manoeuvre === 'M06' && l.date === s2.date)[0].n;
  const l3 = s2.journal.filter(l => l.manoeuvre === 'M01' && l.date === s2.date)[0].n;
  refuse(s2, pouvoir('sacha', 'bien_vu', { ligne: l2 }), 'ERR_PAS_TON_POUVOIR');
  assert.equal(FQ.appliquer(s2, pouvoir('hugo', 'bien_vu', { ligne: l3 })).erreur, null);
});
test('6 bis. Les dix pouvoirs, leurs coûts et leurs limites (A16 à A20)', () => {
  /* Ration chaude : une fois par bénéficiaire et par jour */
  let e = lundi4();
  e = jouer(e, [pouvoir('julien', 'ration_chaude', { cible: 'claire' })]);
  assert.deepEqual(souffles(e), [5, 5, 7, 3]);
  refuse(e, pouvoir('julien', 'ration_chaude', { cible: 'claire' }), 'ERR_DEJA_SERVI');
  /* Tous sur le pont : une fois par jour, +10 */
  e = jouer(e, [pouvoir('sacha', 'tous_sur_le_pont')]);
  assert.equal(e.navire.cumul, 10); assert.equal(FQ.membre(e, 'sacha').souffle, 1);
  FQ.membre(e, 'sacha').souffle = 10;
  refuse(e, pouvoir('sacha', 'tous_sur_le_pont'), 'ERR_DEJA_FAIT');
  /* Veille prolongée : vendredi ou samedi */
  refuse(e, pouvoir('claire', 'veille_prolongee', { cible: 'hugo' }), 'ERR_PAS_LE_JOUR');
  let v = jouer(lundi4(), [J, J, J, J]);        /* vendredi 8 */
  v.semaine.pointsDuSoir = [true, true, true, true, false, false, false]; v.mode = 'navigation'; v.navire.mouillage = null;
  v = jouer(v, [pouvoir('claire', 'veille_prolongee', { cible: 'hugo' })]);
  FQ.membre(v, 'hugo').souffle = 10;
  refuse(v, { type: 'prendre_permission', par: 'hugo', permission: 'quart_d_heure_de_rab' }, 'ERR_COUCHER');
  /* Changement d'amure : la manœuvre s'ajoute au quart du lendemain */
  let c = lundi4();
  c = jouer(c, [pouvoir('claire', 'changement_d_amure', { cible: 'hugo', manoeuvre: 'M06' })]);
  assert.equal(FQ.membre(c, 'claire').souffle, 3);
  assert.equal(FQ.vue(c).quart.hugo.fond.etat, 'reportee');
  refuse(c, man('hugo', 'M06', 'fond'), 'ERR_PAS_DUE');
  c = jouer(c, [bloc('sacha', 'matin'), { type: 'clore_point_du_soir', par: 'sacha' }]);
  assert.ok(!c.journal.some(l => l.type === 'pas_faite' && l.manoeuvre === 'M06'), 'reportée : ni due ni orpheline');
  c = jouer(c, [J]);
  assert.deepEqual(c.jour.reports, [{ qui: 'hugo', manoeuvre: 'M06' }]);
  c = jouer(c, [man('hugo', 'M06', 'report'), man('hugo', 'M06', 'fond')]);
  assert.equal(c.navire.cumul, 10);
  refuse(c, man('hugo', 'M06', 'report'), 'ERR_DEJA_FAIT');
  /* Échange de quarts : chacun doit la manœuvre de l'autre, taille levée */
  let x = lundi4();
  x = jouer(x, [pouvoir('hugo', 'echange_de_quarts', { marins: ['hugo', 'claire'], manoeuvres: ['M06', 'M16'] })]);
  assert.equal(FQ.fondDuJour(x, 'hugo'), 'M16'); assert.equal(FQ.fondDuJour(x, 'claire'), 'M06');
  assert.equal(FQ.vue(x).quart.hugo.fond.echangeAvec, 'claire');
  refuse(x, man('hugo', 'M06', 'fond'), 'ERR_PAS_TA_MANOEUVRE');
  x = jouer(x, [man('hugo', 'M16', 'fond'), man('claire', 'M06', 'fond')]);
  assert.equal(x.navire.cumul, 10);
  /* Main-forte : à la mesure du Gabier */
  let m = lundi4();
  refuse(m, pouvoir('sacha', 'main_forte', { cible: 'hugo', manoeuvre: 'M06' }), 'ERR_MAIN_FORTE');
  refuse(m, pouvoir('sacha', 'main_forte', { cible: 'hugo', manoeuvre: 'M06', aLaPlace: 'M10' }), 'ERR_MAIN_FORTE');
  m = jouer(m, [pouvoir('sacha', 'main_forte', { cible: 'hugo', manoeuvre: 'M06', aLaPlace: 'M02' })]);
  assert.equal(m.navire.cumul, 5); assert.equal(FQ.membre(m, 'sacha').souffle, 2);
  assert.equal(FQ.vue(m).quart.hugo.fond.etat, 'main_forte');
  refuse(m, man('hugo', 'M06', 'fond'), 'ERR_DEJA_FAIT');
  assert.equal(FQ.appliquer(m, man('sacha', 'M04', 'initiative')).erreur, null, 'Main-forte ne consomme pas l\u2019initiative');
  /* Route libre : une fois par semaine, le lundi */
  let r = jouer(lundi4(), [{ type: 'tirer_meteo' }, pouvoir('hugo', 'route_libre'), { type: 'tirer_meteo' }]);
  assert.equal(r.semaine.meteo.carte, 'calme_plat'); assert.equal(r.semaine.meteo.ecartee, 'brume');
  FQ.membre(r, 'hugo').souffle = 10;
  refuse(r, pouvoir('hugo', 'route_libre'), 'ERR_ROUTE_LIBRE');
  /* Dernier appel et Table du coq : une ligne, un coût */
  let d = jouer(lundi4(), [pouvoir('sacha', 'dernier_appel', { cible: 'hugo' }), pouvoir('julien', 'table_du_coq')]);
  assert.deepEqual(souffles(d), [4, 5, 5, 1]); assert.equal(d.jour.tableDuCoq, true);
  refuse(d, pouvoir('julien', 'table_du_coq'), 'ERR_DEJA_FAIT');
});

/* ------------------------------------------------------------------ Critère 7 */
test('7. Initiatives : une par enfant et par jour ; celle d\u2019un adulte vaut 0 mille', () => {
  let e = jouer(lundi4(), [man('sacha', 'M04', 'initiative')]);
  assert.equal(e.navire.cumul, 5);
  refuse(e, man('sacha', 'M02', 'initiative'), 'ERR_UNE_PAR_JOUR');
  refuse(e, man('sacha', null, 'initiative', 'J\u2019ai vu que…'), 'ERR_UNE_PAR_JOUR');
  const r = FQ.appliquer(e, man('claire', 'M02', 'initiative'));
  assert.equal(r.erreur, null); assert.equal(r.ligne.milles, 0); assert.equal(r.etat.navire.cumul, 5);
  e = jouer(e, [J]);
  assert.equal(FQ.appliquer(e, man('sacha', null, 'initiative', 'J\u2019ai vu que le vélo était dehors, alors je l\u2019ai rentré.')).erreur, null);
});

/* ------------------------------------------------------------------ Tailles, réservations, une fois par jour */
test('Manœuvres : à sa taille ou au-dessus, une seule fois par jour, fond réservé', () => {
  let e = lundi4();
  refuse(e, man('claire', 'M10', 'jour'), 'ERR_SOUS_TA_TAILLE');
  refuse(e, man('hugo', 'M02', 'jour'), 'ERR_SOUS_TA_TAILLE');
  refuse(e, man('claire', 'M14', 'jour'), 'ERR_RESERVEE');
  assert.equal(refuse(e, man('claire', 'M14', 'jour')).message, 'C\u2019est la manœuvre de fond de Julien.');
  e = jouer(e, [man('sacha', 'M10', 'jour')]);            /* un enfant S prend une L */
  refuse(e, man('hugo', 'M10', 'jour'), 'ERR_DEJA_FAIT');
  refuse(e, man('sacha', 'M03', 'jour'), 'ERR_UNE_DU_JOUR');
  refuse(e, man('sacha', 'M06', 'fond'), 'ERR_PAS_TA_MANOEUVRE');
  const etats = {};
  FQ.manoeuvresDuJour(e, 'hugo').forEach(x => { etats[x.id] = x.etat; });
  assert.equal(etats.M10, 'prise'); assert.equal(etats.M02, 'sous_ta_taille'); assert.equal(etats.M14, 'reservee'); assert.equal(etats.M09, 'libre');
  /* annulation par l'auteur, le jour même */
  const n = e.journal.filter(l => l.manoeuvre === 'M10')[0].n;
  refuse(e, { type: 'annuler_ligne', par: 'hugo', ligne: n }, 'ERR_PAS_TA_LIGNE');
  e = jouer(e, [{ type: 'annuler_ligne', par: 'sacha', ligne: n }]);
  assert.equal(e.navire.cumul, 0); assert.equal(e.navire.position, 0);
  assert.equal(FQ.appliquer(e, man('hugo', 'M10', 'jour')).erreur, null);
  /* le mardi, Julien absent : son dîner est libre comme manœuvre du jour */
  e = jouer(e, [bloc('sacha', 'soir'), { type: 'clore_point_du_soir', par: 'sacha' }, J]);
  assert.equal(FQ.appliquer(e, man('claire', 'M14', 'jour')).erreur, null);
  refuse(e, man('julien', 'M14', 'fond'), 'ERR_ABSENT');
  refuse(e, bloc('julien', 'journee'), 'ERR_ABSENT');
  assert.equal(FQ.appliquer(e, bloc('julien', 'soir')).erreur, null);
  /* le samedi, le bloc du retour n'est pas dû */
  let s = FQ.etatDuPas(14).etat;
  refuse(s, bloc('sacha', 'retour'), 'ERR_PAS_DU');
  /* laisser filer : orpheline, et la ligne « pas faite » sans nom au point du soir */
  let f = jouer(lundi4(), [{ type: 'laisser_filer', par: 'hugo' }]);
  assert.deepEqual(f.jour.orphelines, ['M06']);
  refuse(f, man('hugo', 'M06', 'fond'), 'ERR_LAISSEE');
  refuse(f, man('claire', 'M06', 'jour'), 'ERR_ORPHELINE');
  const adulte = FQ.appliquer(f, man('claire', 'M06', 'initiative'));
  assert.equal(adulte.ligne.milles, 0);
});

/* ------------------------------------------------------------------ Critère 8 */
test('8. Pavillon gris : un par semaine, rendu le lundi ; les blocs restent', () => {
  let e = FQ.etatDuPas(6).etat;
  assert.deepEqual(FQ.vue(e).pavillonsHisses, ['sacha']);
  refuse(e, man('sacha', 'M01', 'fond'), 'ERR_PAVILLON_HISSE');
  refuse(e, man('sacha', 'M03', 'jour'), 'ERR_PAVILLON_HISSE');
  assert.equal(FQ.appliquer(e, bloc('sacha', 'matin')).erreur, null);
  let mer = FQ.etatDuPas(8).etat;
  refuse(mer, { type: 'hisser_pavillon', par: 'sacha' }, 'ERR_PAVILLON_DEJA');
  assert.equal(FQ.vue(mer).pavillonDisponible.sacha, false);
  assert.equal(FQ.appliquer(mer, { type: 'hisser_pavillon', par: 'sacha', infirmerie: true }).erreur, null, 'l\u2019infirmerie ne consomme pas le droit');
  const lundi = FQ.etatDuPas(20).etat;
  assert.equal(FQ.vue(lundi).pavillonDisponible.sacha, true);
  assert.equal(FQ.appliquer(lundi, { type: 'hisser_pavillon', par: 'sacha' }).erreur, null);
});

/* ------------------------------------------------------------------ Critère 9 */
test('9. Trois brèches : à la cape, la position se fige ; une réparation crédite tout et déclenche l\u2019escale franchie', () => {
  let e = FQ.etatDuPas(14).etat;                                  /* samedi 9, 195 milles */
  e = jouer(e, [{ type: 'signaler_breche', regle: 'R1' }, { type: 'signaler_breche', regle: 'R2' }]);
  assert.equal(e.navire.aLaCape, false);
  e = jouer(e, [{ type: 'signaler_breche', regle: 'R4' }]);
  assert.equal(e.navire.aLaCape, true);
  e = jouer(e, [pouvoir('sacha', 'tous_sur_le_pont'), man('hugo', 'M10', 'jour'), man('sacha', 'M03', 'jour')]);
  assert.equal(e.navire.cumul, 215); assert.equal(e.navire.position, 195);
  assert.equal(FQ.vue(e).enAttenteALaCape, 20);
  assert.equal(e.escales[0].atteinteLe, null, 'Ouessant attend');
  invariants(e, 'à la cape');
  const b = FQ.brechesOuvertes(e)[0].id;
  e = jouer(e, [{ type: 'reparer_breche', breche: b }]);
  assert.equal(e.navire.aLaCape, false); assert.equal(e.navire.position, 215);
  assert.equal(e.escales[0].atteinteLe, '2027-01-09'); assert.equal(e.escales[0].prevueLe, '2027-01-09');
  refuse(e, { type: 'reparer_breche', breche: b }, 'ERR_BRECHE');
  refuse(e, { type: 'reparer_breche', breche: FQ.brechesOuvertes(e)[0].id, reparation: 'R6' }, 'ERR_PROPOSITION');
  refuse(e, { type: 'signaler_breche', regle: 'R9' }, 'ERR_REGLE');
});

/* ------------------------------------------------------------------ Critère 10 */
test('10. Trois jours sans point du soir : mouillage daté du premier ; tout est refusé sauf le merci ; lever l\u2019ancre rétablit', () => {
  let e = jouer(FQ.creerEtat(D.familles.morel), [J, J, J]);       /* mercredi 6 */
  assert.equal(e.mode, 'navigation');
  e = jouer(e, [J]);                                               /* jeudi 7 */
  assert.equal(e.mode, 'mouillage');
  assert.deepEqual(e.navire.mouillage, { depuis: '2027-01-04', motif: 'automatique' });
  refuse(e, man('sacha', 'M01', 'fond'), 'ERR_MOUILLAGE');
  refuse(e, bloc('sacha', 'matin'), 'ERR_MOUILLAGE');
  refuse(e, pouvoir('julien', 'table_du_coq'), 'ERR_MOUILLAGE');
  assert.equal(FQ.appliquer(e, { type: 'ecrire_merci', de: 'sacha', a: 'hugo', texte: 'Pour rien, comme ça.' }).erreur, null);
  let l = jouer(e, [J, J, J, J]);                                  /* lundi 11 : le Bosco tourne quand même */
  assert.equal(l.semaine.bosco, 'hugo'); assert.equal(l.mode, 'mouillage');
  e = jouer(e, [{ type: 'lever_l_ancre', par: 'claire', rattrapage: true }]);
  assert.equal(e.mode, 'navigation'); assert.equal(e.navire.mouillage, null);
  /* rattrapage des deux derniers jours */
  e = jouer(e, [Object.assign(man('sacha', 'M01', 'fond'), { jour: '2027-01-06' }), man('sacha', 'M01', 'fond'), Object.assign(bloc('hugo', 'soir'), { jour: '2027-01-05' })]);
  assert.equal(e.navire.cumul, 10);
  refuse(e, Object.assign(man('sacha', 'M01', 'fond'), { jour: '2027-01-04' }), 'ERR_JOUR');
  refuse(e, Object.assign(man('sacha', 'M01', 'fond'), { jour: '2027-01-06' }), 'ERR_DEJA_FAIT');
  refuse(e, { type: 'lever_l_ancre', par: 'claire' }, 'ERR_PAS_AU_MOUILLAGE');
  /* le carré qui suit un mouillage automatique pose la seule question */
  let c = jouer(FQ.creerEtat(D.familles.morel), [J, J, J, J, { type: 'ouvrir_carre' }]);
  assert.equal(FQ.vue(c).questionMouillage, true);
  c = jouer(c, [{ type: 'repondre_mouillage', reponse: 'rester' }]);
  assert.equal(c.mode, 'mouillage'); assert.equal(FQ.vue(c).questionMouillage, false);
});

/* ------------------------------------------------------------------ Critère 11 : états de saut */
test('11. États de saut : chargés tels quels, puis leurs événements', () => {
  const saut = nom => FQ.etatDeSaut(nom);
  for (const c of D.correctifs) { invariants(saut(c.nom), c.nom); }
  /* M1_CRISE */
  let e = saut('M1_CRISE');
  assert.equal(e.navire.cumul, 620); assert.equal(e.semaine.numero, 3); assert.equal(e.historique.length, 2);
  assert.equal(FQ.membre(e, 'hugo').brevetOfficier, false);
  assert.equal(e.journal[0].type, 'solde');
  assert.deepEqual(e.escales.filter(x => x.tenueLe).map(x => x.point), ['ouessant', 'scilly']);
  e = FQ.etatDuPas(21).etat;
  assert.deepEqual(e.historique.map(h => h.cumul), [255, 480, 620]);
  assert.equal(FQ.vue(e).escaleDuSoir, null, 'pas d\u2019escale ce week-end');
  /* pas 22 */
  e = FQ.etatDuPas(22).etat;
  assert.equal(FQ.membre(e, 'hugo').brevetOfficier, true);
  assert.equal(FQ.membre(e, 'julien').teteATeteUtilise, true);
  assert.equal(FQ.fondOrdinaire(FQ.membre(e, 'hugo'), '2027-01-30'), 'M13');
  assert.equal(FQ.fondOrdinaire(FQ.membre(e, 'hugo'), '2027-01-29'), 'M06');
  refuse(e, { type: 'tete_a_tete', par: 'julien', avec: 'sacha' }, 'ERR_TETE_A_TETE');
  /* M1_CORK */
  e = FQ.etatDuPas(23).etat;
  assert.deepEqual(e.historique.map(h => h.cumul), [255, 480, 620, 810]);
  assert.deepEqual(e.escales.filter(x => x.tenueLe).map(x => [x.point, x.tenueLe]), [['ouessant', '2027-01-09'], ['scilly', '2027-01-16'], ['cork', '2027-01-30']]);
  /* T1_FIN */
  e = saut('T1_FIN');
  assert.equal(e.navire.cumul, 1245); assert.deepEqual(e.jour.orphelines, ['M16']);
  e = jouer(e, [D.recit[23].evenements[0]]); assert.equal(e.navire.cumul, 1255);
  e = FQ.etatDuPas(24).etat;
  assert.equal(e.traversee.arriveeLe, '2027-02-14');
  assert.equal(e.escales[5].atteinteLe, '2027-02-14'); assert.equal(e.escales[5].prevueLe, '2027-02-20');
  assert.deepEqual(e.membres.map(m => m.galons.map(g => g.role)), [['gabier'], ['navigateur'], ['barreur'], ['coq']]);
  assert.equal(jouer(e, [J]).mode, 'relache');
  refuse(jouer(e, [J]), man('sacha', 'M01', 'fond'), 'ERR_RELACHE');
  /* M3_EMBARQUEMENT */
  e = FQ.etatDuPas(25).etat;
  assert.equal(e.effacement, 2); assert.equal(e.mode, 'relache'); assert.equal(e.traversee.numero, 2);
  assert.equal(e.traversee.departCumul, 1260); assert.equal(e.traversee.etape, 210);
  assert.equal(FQ.vue(e).cumulTraversee, 0);
  assert.deepEqual(e.traversee.ordreChoix, ['julien', 'claire', 'sacha', 'hugo']);
  assert.deepEqual(e.membres.map(m => m.role), ['navigateur', 'coq', 'gabier', 'barreur']);
  assert.deepEqual(e.membres.map(m => m.galons.length), [1, 1, 1, 1]);
  assert.equal(e.historique.length, 6); assert.equal(e.paquet.pioche[0], 'banc_de_cachalots');
  const lundi8 = jouer(e, [J]);
  assert.equal(lundi8.mode, 'navigation'); assert.equal(lundi8.semaine.bosco, 'hugo');
  refuse(lundi8, bloc('sacha', 'matin'), 'ERR_ETAPE');
  assert.equal(FQ.vue(lundi8).blocsDus.sacha[0].etat, 'evalue_au_carre');
  /* M3_MOUILLAGE */
  e = saut('M3_MOUILLAGE');
  assert.equal(e.mode, 'mouillage'); assert.equal(e.navire.mouillage.depuis, '2027-03-09');
  e = jouer(e, [{ type: 'ouvrir_carre' }]);
  assert.equal(FQ.vue(e).questionMouillage, true);
  e = FQ.etatDuPas(26).etat;
  assert.equal(e.effacement, 3); assert.equal(e.mode, 'navigation'); assert.equal(e.navire.mouillage, null);
  assert.equal(FQ.vue(e).cumulTraversee, 40);
  refuse(e, man('sacha', 'M01', 'fond'), 'ERR_ETAPE');
  /* M3_AVRIL */
  e = saut('M3_AVRIL');
  assert.equal(e.navire.cumul, 1980); assert.equal(FQ.membre(e, 'sacha').souffle, 8); assert.equal(FQ.vue(e).resteAvantEscale, 120);
  assert.deepEqual(FQ.presents(e), ['sacha', 'hugo', 'claire']);
  refuse(e, { type: 'clore_point_du_soir', par: 'hugo' }, 'ERR_VERDICT');
  e = FQ.etatDuPas(27).etat;
  assert.equal(FQ.vue(e).cumulTraversee, 750);
  assert.equal(e.journal[e.journal.length - 1].milles, 30, 'belle journée à trois présents : +30');
  refuse(e, { type: 'juger_journee', verdict: 'belle' }, 'ERR_DEJA_FAIT');
  assert.deepEqual(FQ.etatDuPas(28).etat.semaine.fanaux, [false, true, false, true, false, false, false]);
  /* M6 */
  e = FQ.etatDuPas(29).etat;
  assert.equal(e.traversee.numero, 3); assert.equal(e.traversee.departCumul, 2520); assert.equal(FQ.vue(e).cumulTraversee, 1260);
  assert.equal(e.reglement.filter(r => r.id !== 'R6').length, 6);
  assert.deepEqual(e.membres.map(m => m.galons.length), [3, 3, 3, 3]);
  refuse(e, { type: 'modifier_reglement', action: 'ajouter', regle: { texte: 'Une septième' } }, 'ERR_SIX_REGLES');
  refuse(e, { type: 'modifier_reglement', action: 'retirer', regle: 'R6' }, 'ERR_R6');
  e = FQ.etatDuPas(30).etat;
  assert.equal(e.mode, 'carenage');
  refuse(e, { type: 'modifier_reglement', action: 'amender', regle: 'R1', texte: 'x' }, 'ERR_HORS_CARRE');
  assert.equal(jouer(e, [J, J]).mode, 'carenage');
  /* M12_T4 */
  e = saut('M12_T4');
  assert.equal(e.navire.cumul, 4620); assert.equal(e.effacement, 4);
  assert.equal(FQ.membre(e, 'sacha').taille, 'M'); assert.equal(FQ.age(FQ.membre(e, 'sacha').naissance, e.date), 9);
  assert.deepEqual(e.membres.map(m => m.cartesPouvoir), [1, 3, 2, 0]);
  refuse(e, pouvoir('julien', 'echange_de_quarts', { marins: ['sacha', 'hugo'] }), 'ERR_CARTONS');
  e = FQ.etatDuPas(31).etat;
  assert.equal(FQ.vue(e).cumulTraversee, 1050);
  assert.equal(e.escales[4].point, 'mar_del_plata'); assert.equal(e.escales[4].prevueLe, '2027-10-16');
  assert.deepEqual(e.semaine.fanaux, [false, false, false, true, false, false, false]);
  refuse(e, { type: 'juger_etape', tenue: true }, 'ERR_DEJA_FAIT');
  const lundi = jouer(e, [J]);
  assert.equal(FQ.vue(lundi).tabletteDort, true);
  refuse(lundi, { type: 'ecrire_merci', de: 'sacha', a: 'hugo', texte: 'Merci.' }, 'ERR_DIMANCHE');
  assert.deepEqual(lundi.membres.map(m => m.cartesPouvoir), [3, 3, 3, 3]);
  assert.deepEqual(souffles(lundi), [10, 10, 10, 10], '+6 le lundi, plafond 10');
  /* M12_T5 */
  e = FQ.etatDuPas(32).etat;
  assert.equal(e.effacement, 5);
  const v = FQ.vue(e);
  assert.equal(v.semaineSurSix, 3); assert.equal(v.positionEstimee.id, 'sainte_helene');
  assert.deepEqual(e.semaine.fanaux, [false, false, false, false, false, true, false]);
  assert.equal(FQ.membre(e, 'hugo').statut, 'equipier_libre'); assert.deepEqual(FQ.rolesDe(e, 'hugo'), []);
  assert.deepEqual(FQ.rolesDe(e, 'claire'), ['gabier', 'barreur']);
  assert.deepEqual(e.membres.map(m => m.galons.length), [4, 4, 4, 4]);
  refuse(e, { type: 'prendre_permission', par: 'claire', permission: 'premier_servi' }, 'ERR_ETAPE');
  const parole = FQ.appliquer(e, pouvoir('claire', 'tous_sur_le_pont'));
  assert.equal(parole.erreur, null); assert.equal(parole.etat.navire.cumul, 5040, 'étape 5 : sur parole, sans mille');
  /* M12_FIN */
  e = saut('M12_FIN');
  assert.equal(FQ.vue(e).semaineSurSix, 6); assert.equal(FQ.vue(e).positionEstimee.id, 'saint_malo');
  assert.deepEqual(FQ.rolesDe(e, 'hugo'), []);
  e = FQ.etatDuPas(33).etat;
  assert.equal(e.effacement, 6); assert.equal(e.mode, 'desarme'); assert.equal(e.desarmement.garde.length, 6); assert.equal(e.desarmement.abandonne.length, 4);
  refuse(e, man('sacha', 'M01', 'fond'), 'ERR_DESARME');
  assert.equal(FQ.appliquer(e, { type: 'ecrire_merci', de: 'sacha', a: 'hugo', texte: 'Pour le sapin.' }).erreur, null, 'le mode journal garde les mercis');
  e = FQ.etatDuPas(34).etat;
  assert.equal(e.livreImprime, true); assert.equal(e.livreImprimeLe, '2027-12-19');
});

/* ------------------------------------------------------------------ Critère 12 */
test('12. Aucune fonction du moteur ne rend de total de milles par marin', () => {
  const e = FQ.etatDuPas(19).etat;
  const v = FQ.vue(e);
  const cles = [];
  (function parcourir(o) { if (o && typeof o === 'object') { for (const k of Object.keys(o)) { cles.push(k); parcourir(o[k]); } } })(v);
  assert.ok(!cles.some(k => /millesPar|parMarin|classement|^rang$|^total$/i.test(k)), 'aucune clé de total, de rang ni de classement');
  for (const cle of Object.keys(v)) {
    const x = v[cle];
    if (x && typeof x === 'object' && !Array.isArray(x) && 'sacha' in x) {
      for (const id of ORDRE) { assert.ok(typeof x[id] !== 'number', 'vue.' + cle + ' ne porte pas de nombre par marin'); }
    }
  }
  e.membres.forEach(m => assert.ok(!('milles' in m)));
});

/* ------------------------------------------------------------------ Autres règles */
test('Mercis : jamais à soi, un fanal par jour au plus', () => {
  let e = lundi4();
  refuse(e, { type: 'ecrire_merci', de: 'sacha', a: 'sacha', texte: 'Bravo moi.' }, 'ERR_MERCI_A_SOI');
  refuse(e, { type: 'ecrire_merci', de: 'sacha', a: 'hugo', texte: '' }, 'ERR_TEXTE');
  e = jouer(e, [{ type: 'ecrire_merci', de: 'sacha', a: 'hugo', texte: 'Un.' }, { type: 'ecrire_merci', de: 'claire', a: 'hugo', texte: 'Deux.' }]);
  assert.equal(FQ.vue(e).fanaux, 1); assert.equal(e.navire.cumul, 0); assert.deepEqual(souffles(e), [5, 5, 5, 5]);
});
test('Fausse déclaration : seuls les milles de la ligne sont retirés ; navigation à vue trois jours, contresignée', () => {
  let e = jouer(lundi4(), [man('hugo', 'M06', 'fond'), man('sacha', 'M01', 'fond')]);
  const n = e.journal.filter(l => l.manoeuvre === 'M06')[0].n, ns = e.journal.filter(l => l.manoeuvre === 'M01')[0].n;
  refuse(e, { type: 'constater_fausse_declaration', par: 'claire', ligne: n }, 'ERR_PAS_LE_BOSCO');
  refuse(e, { type: 'constater_fausse_declaration', par: 'sacha', ligne: ns }, 'ERR_PAS_LE_BOSCO');   /* le Bosco est partie : au suivant */
  e = jouer(e, [{ type: 'constater_fausse_declaration', par: 'sacha', ligne: n }]);
  assert.equal(e.navire.cumul, 5); assert.equal(FQ.membre(e, 'hugo').navigationAVueJusquAu, '2027-01-07');
  assert.deepEqual(souffles(e), [5, 5, 5, 5]);
  const r = FQ.appliquer(e, man('hugo', 'M09', 'jour'));
  assert.equal(r.ligne.statut, 'en_attente'); assert.equal(r.etat.navire.cumul, 5);
  refuse(r.etat, { type: 'contresigner', par: 'sacha', ligne: r.ligne.n }, 'ERR_CONTRESIGNE');
  e = jouer(r.etat, [{ type: 'contresigner', par: 'claire', ligne: r.ligne.n }]);
  assert.equal(e.navire.cumul, 10);
  invariants(e, 'navigation à vue');
});
test('Météo : Vent arrière double le jour dit ; Pétole dérive de 20 milles et suspend le quart ; Homme à la mer +10', () => {
  let e = FQ.etatDuPas(20).etat;                                   /* lundi 11, Vent arrière mercredi 13 */
  e = jouer(e, [man('sacha', 'M01', 'fond'), bloc('sacha', 'matin'), { type: 'clore_point_du_soir', par: 'hugo' }, J,
    man('sacha', 'M01', 'fond'), bloc('julien', 'soir'), { type: 'clore_point_du_soir', par: 'hugo' }, J]);
  assert.equal(FQ.vue(e).valeurDuJour, 10);
  e = jouer(e, [man('sacha', 'M01', 'fond'), man('sacha', 'M04', 'initiative'), pouvoir('sacha', 'tous_sur_le_pont')]);
  assert.equal(e.navire.cumul, 255 + 5 + 5 + 10 + 10 + 10);
  let p = lundi4();
  p = jouer(p, [{ type: 'tirer_meteo', carte: 'petole' }]);
  assert.equal(p.semaine.meteo.jour, '2027-01-06');
  p = jouer(p, [bloc('sacha', 'matin'), { type: 'clore_point_du_soir', par: 'sacha' }, J, bloc('sacha', 'matin'), { type: 'clore_point_du_soir', par: 'sacha' }, J]);
  assert.equal(p.navire.cumul, 20);
  refuse(p, man('sacha', 'M01', 'fond'), 'ERR_PETOLE');
  let h = jouer(lundi4(), [{ type: 'tirer_meteo', carte: 'homme_a_la_mer' }, { type: 'declencher_meteo' }]);
  assert.equal(h.navire.cumul, 10);
  refuse(h, { type: 'declencher_meteo' }, 'ERR_DEJA_FAIT');
  refuse(h, { type: 'tirer_meteo' }, 'ERR_CARTE_DEJA');
});
test('Permissions : coûts, jours, offrir', () => {
  let e = lundi4();
  refuse(e, { type: 'prendre_permission', par: 'hugo', permission: 'quart_d_heure_de_rab' }, 'ERR_PAS_LE_JOUR');
  refuse(e, { type: 'prendre_permission', par: 'hugo', permission: 'soiree_libre' }, 'ERR_PARENT');
  refuse(e, { type: 'prendre_permission', par: 'claire', permission: 'copain_a_dormir' }, 'ERR_ENFANT');
  refuse(e, { type: 'prendre_permission', par: 'hugo', permission: 'heure_tranquille' }, 'ERR_SOUFFLE');
  e = jouer(e, [{ type: 'prendre_permission', par: 'claire', permission: 'film', pour: 'sacha' }]);
  assert.deepEqual(souffles(e), [5, 5, 0, 5]);
  assert.match(FQ.phraseLigne(e, e.journal[e.journal.length - 1]).texte, /Claire offre à Sacha/);
  let g = FQ.etatDuPas(13).etat;                                   /* vendredi soir, tous à 10 */
  g.jour.clos = false;
  g = jouer(g, [{ type: 'prendre_permission', par: 'hugo', permission: 'grasse_matinee', le: '2027-01-09' }, J]);
  assert.equal(FQ.vue(g).blocsDus.hugo[0].etat, 'pas_du');
  refuse(g, bloc('hugo', 'matin'), 'ERR_PAS_DU');
});
test('Carré : le Règlement ne se change qu\u2019au carré ; fonds jamais en double ; propositions du Navigateur', () => {
  let e = FQ.etatDuPas(16).etat;
  refuse(e, { type: 'modifier_reglement', action: 'amender', regle: 'R3', texte: 'x' }, 'ERR_HORS_CARRE');
  refuse(e, { type: 'trancher_a_voir', aVoir: 'V1', decision: 'adopte' }, 'ERR_CARRE_FERME');
  e = jouer(e, [J, { type: 'ouvrir_carre' }]);
  refuse(e, { type: 'proposer_escales', par: 'hugo', point: 'scilly', propositions: ['E02', 'E03', 'E04'] }, 'ERR_DEVOIR');
  refuse(e, { type: 'reporter_position', par: 'claire' }, 'ERR_PAS_LE_NAVIGATEUR');
  e = jouer(e, [{ type: 'reporter_position', par: 'hugo' }]);
  assert.ok(FQ.vue(e).privileges.hugo[0].enVigueur, 'le report de position vaut devoir du Navigateur');
  refuse(e, { type: 'choisir_fond', par: 'hugo', manoeuvre: 'M01' }, 'ERR_FOND_PRIS');
  refuse(e, { type: 'choisir_fond', par: 'claire', manoeuvre: 'M02' }, 'ERR_TAILLE_FOND');   /* une taille en dessous passe, deux non */
  refuse(e, { type: 'proposer_escales', par: 'hugo', point: 'scilly', propositions: ['E02', 'E02', 'E04'] }, 'ERR_TROIS_PROPOSITIONS');
  e = jouer(e, [{ type: 'choisir_fond', par: 'hugo', manoeuvre: 'M09' }, { type: 'cocher_cap', par: 'sacha' }, { type: 'cocher_defi' }]);
  assert.equal(FQ.membre(e, 'hugo').fond, 'M09'); assert.equal(e.traversee.defi.tenu, true);
});
test('Étape 2 : les postes se cotent au carré, de 3 à 9 Souffle, une fois', () => {
  let e = jouer(FQ.etatDuPas(25).etat, [J, { type: 'ouvrir_carre' }]);
  e.membres.forEach(m => { m.souffle = 0; });
  e = jouer(e, [{ type: 'evaluer_postes', par: 'sacha', notes: [3, 3, 3] }, { type: 'evaluer_postes', par: 'hugo', notes: [1, 1, 1] }]);
  assert.deepEqual(souffles(e), [9, 3, 0, 0]);
  refuse(e, { type: 'evaluer_postes', par: 'sacha', notes: [3, 2, 1] }, 'ERR_DEJA_FAIT');
  refuse(e, { type: 'evaluer_postes', par: 'claire', notes: [4, 2, 1] }, 'ERR_INCONNU');
});
test('Âge : Sacha passe en taille M le 12 septembre ; brevet à 11 ans', () => {
  let e = FQ.creerEtat(D.familles.morel);
  e.date = '2027-09-11'; e.mode = 'carenage';
  e = jouer(e, [J]);
  assert.equal(FQ.membre(e, 'sacha').taille, 'M');
  const l = e.journal.filter(x => x.type === 'taille')[0];
  assert.equal(FQ.phraseLigne(e, l).texte, 'Sacha a 9 ans : taille M.');
  refuse(e, { type: 'remettre_brevet', par: 'claire', a: 'sacha' }, 'ERR_BREVET');
});
test('Répartition des rôles selon l\u2019effectif (R03)', () => {
  const r2 = FQ.repartirRoles(['tom', 'elodie'], { tom: ['gabier', 'navigateur'], elodie: ['coq', 'barreur'] }, 'tom');
  assert.equal(r2.roleVacant, 'vigie'); assert.equal(r2.navigationEnDouble, true);
  const r3 = FQ.repartirRoles(['a', 'b', 'c'], { a: 'gabier', b: 'coq', c: 'navigateur' }, 'a');
  assert.equal(r3.roleVacant, null); assert.equal(r3.aChoisir, true); assert.deepEqual(r3.vacants, ['vigie', 'barreur']);
  const r5 = FQ.repartirRoles(['a', 'b', 'c', 'd', 'e'], { a: 'vigie', b: 'gabier', c: 'coq', d: 'barreur', e: 'navigateur' }, 'a');
  assert.equal(r5.roleVacant, null); assert.deepEqual(r5.vacants, []);
  assert.throws(() => FQ.repartirRoles(['a', 'b', 'c', 'd', 'e', 'f'], {}, 'a'));
  /* à trois porteurs, le Bosco choisit le lundi */
  let e = jouer(FQ.etatDuPas(32).etat, [J]);
  assert.equal(e.semaine.bosco, 'julien'); assert.equal(e.semaine.roleVacant, null); assert.equal(FQ.vue(e).roleVacantAChoisir, true);
});
test('Lot 2 — Le Poulpe : étape 100, trois rôles pour le Bosco, postes cotés au carré, mouillage quand Tom est absent', () => {
  let e = FQ.creerEtat(D.familles.garnier);
  assert.equal(e.traversee.etape, 100);
  assert.deepEqual(e.traversee.route.map(p => p.seuil), [0, 100, 200, 300, 400, 500, 600]);
  assert.equal(e.effacement, 2);
  assert.deepEqual(e.membres.map(m => m.taille), ['M', 'XL']);
  e = jouer(e, [J]);
  assert.equal(e.semaine.bosco, 'tom');
  assert.deepEqual(FQ.rolesDe(e, 'tom'), ['gabier', 'navigateur', 'vigie']);
  assert.deepEqual(FQ.rolesDe(e, 'elodie'), ['coq', 'barreur']);
  refuse(e, bloc('tom', 'matin'), 'ERR_ETAPE');
  refuse(e, pouvoir('elodie', 'changement_d_amure', { cible: 'elodie', manoeuvre: 'M14' }), 'ERR_POUR_SOI');
  assert.equal(FQ.appliquer(e, pouvoir('elodie', 'changement_d_amure', { cible: 'tom', manoeuvre: 'M01' })).erreur, null);
  refuse(e, pouvoir('tom', 'main_forte', { cible: 'elodie', manoeuvre: 'M14' }), 'ERR_MAIN_FORTE');
  assert.equal(FQ.appliquer(e, pouvoir('tom', 'main_forte', { cible: 'elodie', manoeuvre: 'M14', aLaPlace: 'M06' })).erreur, null);
  e = jouer(e, [J, J, J, J, J, J]);                                /* dimanche 10 */
  e = jouer(e, [{ type: 'ouvrir_carre' }, { type: 'evaluer_postes', par: 'tom', notes: [3, 2, 1] }]);
  assert.equal(FQ.membre(e, 'tom').souffle, 10);
  e = jouer(e, [J]);
  assert.equal(e.semaine.bosco, 'elodie'); assert.deepEqual(FQ.rolesDe(e, 'elodie'), ['coq', 'barreur', 'vigie']);
  e.navire.mouillage = null; e.mode = 'navigation'; e.navire.joursSansPoint = 0;
  e = jouer(e, [J, J, J, J]);                                      /* vendredi 15 */
  e.navire.mouillage = null; e.mode = 'navigation'; e.navire.joursSansPoint = 0;
  e = jouer(e, [J]);                                               /* samedi 16 : Tom absent */
  assert.equal(e.mode, 'mouillage'); assert.equal(e.navire.mouillage.motif, 'equipage_reduit');
  e = jouer(e, [{ type: 'ouvrir_carre' }]);
  assert.equal(FQ.vue(e).questionMouillage, false, 'sans question au carré');
  e = jouer(e, [J, J]);                                            /* lundi 18 */
  assert.equal(e.mode, 'navigation');
});
test('Le moteur ne modifie jamais l\u2019état qu\u2019on lui donne', () => {
  const e = lundi4(), avant = JSON.stringify(e);
  FQ.appliquer(e, man('sacha', 'M01', 'fond'));
  FQ.appliquer(e, { type: 'inconnu' });
  FQ.vue(e); FQ.manoeuvresDuJour(e, 'hugo');
  assert.equal(JSON.stringify(e), avant);
  assert.equal(FQ.peut(e, man('sacha', 'M01', 'fond')), null);
  assert.equal(FQ.peut(e, man('sacha', 'M06', 'fond')).code, 'ERR_PAS_TA_MANOEUVRE');
});

/* Recette : le jour de l'armement précède la semaine 1 ; la semaine type des absences ne s'y applique pas. */
test('Lot 2 — Tom est à bord le jour de l’armement et s’absente à partir des 16 et 17 janvier', () => {
  const e = FQ.creerEtat(D.familles.garnier);
  assert.equal(FQ.estPresent(e, 'tom', '2027-01-03'), true);
  assert.equal(FQ.estPresent(e, 'tom', '2027-01-09'), true);
  assert.equal(FQ.estPresent(e, 'tom', '2027-01-16'), false);
  assert.equal(FQ.estPresent(e, 'tom', '2027-01-17'), false);
  assert.equal(FQ.estPresent(e, 'tom', '2027-01-23'), true);
});
