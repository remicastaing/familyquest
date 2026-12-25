/*
 * Tests du moteur du Comptoir : rejoue les 33 pas du mode Récit et compare
 * chaque état attendu du dossier de réalisation (sections 7, 8 et 11).
 * Lancer : node --test tests/
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const C = require(path.join(__dirname, '..', 'js', 'engine.js'));
const D = require(path.join(__dirname, '..', 'js', 'data.js'));

const QUI = ['emma', 'ilyes', 'jules', 'sophie', 'karim'];
const B = (e) => QUI.map((q) => e.bourses[q]).join('/');
const G = (e) => QUI.map((q) => e.semaine.galets[q]).join('/');
const BR = (e) => QUI.map((q) => C.briquesComptees(e, q)).join('/');
const R = (e, id) => C.routine(e, id);

/* Rejoue le récit ; pour chaque pas : l'état montré (après « evenements ») et l'état final (après « apres »). */
function jouerLeRecit() {
  const montres = {}, finaux = {};
  let e = C.etatInitial(D);
  for (const p of D.recit.pas) {
    if (p.depart) { e = C.etatDeSaut(D, p.depart); }
    e = C.rejouer(e, p.evenements);
    montres[p.n] = e;
    if (p.apres) { e = C.rejouer(e, p.apres); }
    finaux[p.n] = e;
  }
  return { montres, finaux };
}
const { montres, finaux } = jouerLeRecit();

test('le récit compte 33 pas et se rejoue sans refus', () => {
  assert.equal(D.recit.pas.length, 33);
  assert.equal(Object.keys(finaux).length, 33);
});

test('état initial : fin de J0', () => {
  const e = finaux[1];
  assert.equal(e.horloge.date, '2027-01-03');
  assert.equal(B(e), '0/0/0/0/0');
  assert.equal(C.soldeCaisse(e, 'grande'), 0);
  assert.equal(C.soldeCaisse(e, 'petite'), 0);
  assert.equal(C.objectif(e, 'grande'), 78);
  assert.equal(C.objectif(e, 'petite'), 58);
  assert.equal(e.semaine.caissier, 'emma');
  assert.equal(e.semaine.temoin, 'jules');
  assert.equal(e.comptoir.fermeture, '2028-01-02');
  assert.equal(C.dates.dateLongue(e.comptoir.fermeture), 'dimanche 2 janvier 2028');
  assert.equal(C.semainesAvantFermeture(e), 52);
  assert.equal(e.routines.length, 10);
  assert.equal(e.comptoir.etape, 1);
});

/* Critère 1 : B, G, Br et GC après chaque pas de la première semaine. */
const SEMAINE_1 = {
  3: { B: '4/4/0/0/0', G: '4/4/0/0/0', GC: 0 },
  4: { B: '3/8/0/8/8', G: '7/8/0/8/8', Br: '1/2/1/2/8', GC: 14 },
  5: { B: '10/14/0/15/12', G: '14/14/0/15/12', Br: '2/4/1/5/18', GC: 30 },
  6: { B: '9/16/0/15/16', G: '18/16/0/15/16', Br: '2/4/5/5/18', GC: 34 },
  7: { B: '11/20/0/19/16', G: '20/20/0/19/16', Br: '3/7/5/11/18', GC: 44 },
  8: { B: '14/24/0/19/16', G: '23/24/0/19/16', GC: 44 },
  9: { B: '14/24/0/23/20', GC: 44 },
  10: { B: '17/28/0/26/22', G: '26/28/0/26/22', Br: '4/9/5/14/28', GC: 60 },
  11: { B: '25/32/0/29/26', G: '34/32/0/29/26', Br: '5/9/6/14/28', GC: 62 },
  12: { B: '25/32/0/29/26', GC: 62 },
  13: { B: '15/32/0/29/26', Br: '9/10/9/26/28', GC: 82 },
  14: { B: '15/32/0/29/26', GC: 82 },
  15: { B: '15/32/32/29/26', G: '34/32/32/29/26', Br: '9/10/9/26/28', GC: 82 },
  16: { B: '15/32/32/29/26', GC: 57 },
  17: { B: '15/12/32/29/26', GC: 57 },
  18: { B: '15/12/32/29/26', GC: 57 },
  19: { B: '15/12/32/29/26', GC: 57 },
  20: { B: '15/12/32/29/26', GC: 57 }
};
for (const n of Object.keys(SEMAINE_1)) {
  test('première semaine — pas ' + n, () => {
    const e = finaux[n], a = SEMAINE_1[n];
    assert.equal(B(e), a.B, 'bourses');
    if (a.G) { assert.equal(G(e), a.G, 'galets gagnés'); }
    if (a.Br) { assert.equal(BR(e), a.Br, 'briques comptées'); }
    assert.equal(C.soldeCaisse(e, 'grande'), a.GC, 'Grande Caisse');
    assert.equal(C.soldeCaisse(e, 'petite'), 0, 'Petite Caisse');
  });
}

test('pas 4 : un bon « histoire » à remettre ; pas 5 : un point à voir dimanche ; Carnet', () => {
  assert.equal(finaux[4].bons.length, 1);
  assert.equal(finaux[4].bons[0].ligne, 'S2');
  assert.equal(finaux[4].bons[0].remisLe, null);
  assert.equal(finaux[5].aVoirDimanche.length, 1);
  assert.equal(finaux[7].carnet.length, 1);
  assert.equal(finaux[10].carnet.length, 2);
  assert.equal(finaux[11].carnet.length, 3);
});

test('critère 6 : Minutes — débit du dépassement, reports', () => {
  let m = C.minutesDuJour(finaux[9], 'jules');
  assert.equal(m.disponible, 60); assert.equal(m.utilise, 85); assert.equal(m.depassement, 25); assert.equal(m.resteDemain, 35);
  assert.equal(finaux[9].semaine.joursDebites.jules, 1);
  assert.equal(C.minutesDuJour(finaux[11], 'jules').disponible, 35);
  m = C.minutesDuJour(finaux[12], 'karim');
  assert.equal(m.disponible, 30); assert.equal(m.utilise, 42); assert.equal(m.depassement, 12); assert.equal(m.resteDemain, 18);
  assert.equal(finaux[12].semaine.joursDebites.karim, 1);
  const e = finaux[13];
  assert.equal(C.minutesDuJour(e, 'karim').disponible, 18);
  assert.deepEqual(['emma', 'ilyes', 'jules'].map((q) => C.minutesDuJour(e, q).alloue), [80, 100, 120]);
  assert.deepEqual(['emma', 'ilyes', 'jules'].map((q) => C.minutesDuJour(e, q).report), [30, 30, 30]);
});

test('critère 2 : relevés du premier Marché (pas 15)', () => {
  const e = finaux[15];
  assert.equal(G(e), '34/32/32/29/26');
  assert.equal(QUI.map((q) => e.semaine.depenses[q]).join('/'), '19/0/0/0/0');
  assert.equal(B(e), '15/32/32/29/26');
  assert.equal(BR(e), '9/10/9/26/28');
  assert.equal(C.apportSemaine(e), 82);
  assert.equal(QUI.map((q) => C.part(e, q)).join('/'), '8/10/12/24/24');
  assert.equal(C.objectif(e, 'grande'), 78);
  assert.equal(C.objectif(e, 'petite'), 58);
  assert.equal(e.carnet.filter((m) => m.luLe === '2027-01-10').length, 3);
  const nt = C.nonTenu(e, 'karim').map((x) => x.texte);
  assert.ok(nt.some((t) => /Dos : 3 jours sur 5/.test(t)), nt.join(' | '));
  assert.ok(nt.some((t) => /12 minutes de trop, vendredi/.test(t)), nt.join(' | '));
  assert.deepEqual(C.ordreDesReleves(e), ['karim', 'sophie', 'emma', 'ilyes', 'jules']);
});

test('critère 3 : Grande Caisse 57 après le vote, visée piscine ; bourse d\u2019Ilyès 12', () => {
  assert.equal(C.soldeCaisse(finaux[16], 'grande'), 57);
  assert.equal(finaux[16].caisses.grande.visee, 'C5');
  assert.equal(C.ilManque(finaux[16], { config: 'grande', ligne: 'C5' }), 63);
  assert.equal(finaux[17].bourses.ilyes, 12);
  assert.ok(!finaux[18].journal.some((l) => /Excédent éteint/.test(l.detail)));
});

test('critère 4 : paliers du premier Marché (pas 18)', () => {
  const avant = finaux[17], e = finaux[18];
  const taux = { 'emma-matin': [18, 20], 'emma-soir': [16, 20], 'ilyes-matin': [4, 5], 'ilyes-devoirs': [3, 5],
    'jules-depart': [5, 5], 'jules-travail': [3, 5], 'sophie-lendemain': [17, 20], 'sophie-marche': [3, 5],
    'karim-retour': [5, 5], 'karim-dos': [1, 5] };
  for (const id of Object.keys(taux)) {
    const t = C.tauxRoutine(avant, id);
    assert.deepEqual([t.reussi, t.possible], taux[id], id);
    assert.ok(t.comptee, id + ' comptée');
  }
  assert.equal(C.pourcent(C.tauxRoutine(avant, 'emma-matin').taux), '90 %');
  assert.equal(C.pourcent(C.tauxRoutine(avant, 'sophie-lendemain').taux), '85 %');
  assert.equal(C.pourcent(C.tauxRoutine(avant, 'karim-dos').taux), '20 %');
  const dos = R(e, 'karim-dos');
  assert.equal(dos.palier, 1); assert.equal(dos.retours, 1); assert.equal(dos.retourRestant, 2);
  for (const r of e.routines) {
    if (r.id === 'karim-dos') { continue; }
    assert.equal(r.palier, R(avant, r.id).palier, r.id + ' reste');
    assert.equal(r.semaines, 1, r.id + ' : une semaine comptée');
  }
});

test('critère 5 : ratios de la première semaine (pas 19)', () => {
  const e = finaux[19];
  const r = C.ratio(e, 'emma');
  assert.equal(r.positives, 42); assert.equal(r.negatives, 5); assert.equal(C.nombre(r.valeur), '8,4'); assert.equal(r.niveau, 'tenue');
  const i = C.ratio(e, 'ilyes');
  assert.equal(i.positives, 39); assert.equal(i.negatives, 4); assert.equal(C.nombre(i.valeur), '9,8');
  const j = C.ratio(e, 'jules');
  assert.equal(j.positives, 37); assert.equal(j.negatives, 1); assert.equal(C.nombre(j.valeur), '37');
  const s = C.ratio(e, 'sophie');
  assert.equal(s.positives, 35); assert.equal(s.negatives, 0); assert.equal(s.niveau, 'aucune');
  const k = C.ratio(e, 'karim');
  assert.equal(k.positives, 32); assert.equal(k.negatives, 2); assert.equal(C.nombre(k.valeur), '16');
  assert.ok(e.bareme.includes('L16'), 'le chantier entre au barème');
});

test('décompte de la semaine 1 et clôture du premier Marché (pas 20)', () => {
  const e = finaux[20], b = e.bilans[e.bilans.length - 1];
  assert.equal(e.bilans.length, 1);
  assert.equal(QUI.map((q) => b.lignesFaites[q]).join('/'), '7/6/5/6/5');
  assert.equal(QUI.map((q) => b.mercisRecus[q]).join('/'), '1/1/0/0/1');
  assert.equal(QUI.map((q) => b.rappelsRecus[q]).join('/'), '5/4/0/0/1');
  assert.equal(QUI.map((q) => b.joursDebites[q]).join('/'), '0/0/1/0/1');
  assert.deepEqual(e.cumul.rappels.sophie, { emma: 3, ilyes: 1, karim: 1 });
  assert.deepEqual(e.cumul.rappels.karim, { emma: 2, ilyes: 3 });
  assert.equal(e.cumul.resumesLus.sophie, 3);
  assert.equal(e.cumul.resumesLus.karim, 2);
  assert.equal(e.cumul.resumesDOffice, 1);
  assert.equal(e.caisses.grande.solde, 57);
  assert.equal(e.marche, null);
  assert.ok(/Prochain Marché : dimanche 17 janvier/.test(e.journal[e.journal.length - 1].detail));
  assert.deepEqual(e.semaine.choixAnticipes['2027-01-18'], { L06: 'emma', L11: 'emma', L10: 'jules', L04: 'jules' });
});

test('critère 7 : le mois 1', () => {
  let e = finaux[21];
  assert.equal(e.semaine.config, 'petite');
  assert.equal(e.semaine.caissier, 'ilyes'); assert.equal(e.semaine.temoin, 'ilyes');
  assert.equal(B(e), '15/46/32/48/60');
  assert.equal(['ilyes', 'sophie', 'karim'].map((q) => e.semaine.galets[q]).join('/'), '34/34/34');
  assert.equal(['ilyes', 'sophie', 'karim'].map((q) => C.briquesComptees(e, q)).join('/'), '13/24/30');
  assert.equal(C.soldeCaisse(montres[21], 'petite'), 27);
  assert.equal(C.apportSemaine(montres[21]), 67);
  assert.equal(C.soldeCaisse(e, 'petite'), 27);
  assert.equal(C.soldeCaisse(e, 'grande'), 57);
  assert.equal(R(e, 'sophie-lendemain').palier, 2);
  assert.equal(R(e, 'sophie-lendemain').depuis, '2027-01-18');
  assert.equal(R(e, 'karim-dos').palier, 1);
  assert.equal(R(e, 'karim-dos').retourRestant, 1);
  const ri = e.bilans[1].ratios.ilyes;
  assert.equal(ri.positives, 42); assert.equal(ri.negatives, 3); assert.equal(C.nombre(ri.valeur), '14');
  assert.deepEqual(C.presents(e), ['ilyes', 'sophie', 'karim']);

  e = finaux[22];
  assert.equal(e.semaine.caissier, 'ilyes'); assert.equal(e.semaine.temoin, 'emma');
  assert.equal(B(e), '18/46/32/48/60');
  assert.ok(C.estJourDeReprise(e, 'emma')); assert.ok(C.estJourDeReprise(e, 'jules')); assert.ok(!C.estJourDeReprise(e, 'ilyes'));
  assert.deepEqual([C.tauxRoutine(e, 'emma-matin').reussi, C.tauxRoutine(e, 'emma-matin').possible], [0, 0]);
  assert.deepEqual([C.tauxRoutine(e, 'emma-soir').reussi, C.tauxRoutine(e, 'emma-soir').possible], [0, 0]);
  assert.deepEqual(e.semaine.titulaires, { L06: 'emma', L11: 'emma', L10: 'jules', L04: 'jules', L03: 'ilyes', L12: 'sophie', L01: 'sophie', L14: 'karim', L02: 'karim', L05: 'karim', L08: 'karim' });

  const m = montres[23];
  assert.deepEqual(m.semaine.parRoutine['emma-matin'].brut, [13, 20]);
  assert.deepEqual(m.semaine.parRoutine['emma-matin'].critere, [12, 16]);
  assert.deepEqual(m.semaine.parRoutine['emma-soir'].brut, [14, 20]);
  assert.deepEqual(m.semaine.parRoutine['emma-soir'].critere, [12, 16]);
  assert.equal(C.pourcent(C.tauxRoutine(m, 'emma-matin').taux), '75 %');
  assert.equal(C.pourcent(C.tauxRoutine(m, 'emma-soir').taux), '75 %');
  assert.equal(C.soldeCaisse(m, 'grande'), 17);
  assert.equal(m.semaine.soldeReporte + C.apportSemaine(m), 137);
  e = finaux[23];
  assert.equal(B(e), '32/38/54/55/51');
  assert.equal(G(e), '27/32/32/32/36');
  assert.equal(BR(e), '8/10/12/25/25');
  assert.equal(C.soldeCaisse(e, 'grande'), 17); assert.equal(C.soldeCaisse(e, 'petite'), 27);
  for (const id of ['emma-matin', 'emma-soir']) {
    assert.equal(R(e, id).palier, 1); assert.equal(R(e, id).semaines, 2); assert.equal(R(e, id).suite, 0);
  }
  for (const id of ['ilyes-matin', 'karim-retour', 'sophie-marche']) {
    assert.equal(R(e, id).palier, 3, id); assert.equal(R(e, id).depuis, '2027-01-25', id);
  }
  assert.equal(R(e, 'karim-dos').palier, 2); assert.equal(R(e, 'karim-dos').demi, true);
  const re = e.bilans[e.bilans.length - 1].ratios.emma;
  assert.equal(re.positives, 31); assert.equal(re.negatives, 6); assert.equal(C.nombre(re.valeur), '5,2'); assert.equal(re.niveau, 'sous');

  e = finaux[24];
  assert.equal(e.horloge.date, '2027-02-01');
  assert.equal(e.semaine.caissier, 'jules'); assert.equal(e.semaine.temoin, 'ilyes');
  assert.equal(B(e), '32/56/54/46/27');
  assert.equal(C.soldeCaisse(e, 'petite'), 87); assert.equal(C.soldeCaisse(e, 'grande'), 17);
  assert.deepEqual(e.cumul.rappels.karim, { emma: 6, ilyes: 9 });
  assert.deepEqual(e.cumul.rappels.sophie, { emma: 5, ilyes: 2, karim: 1 });
  const mi = C.miroir(e);
  assert.equal(mi.adultes.karim.rappels.parDestinataire.ilyes, 9);
  assert.equal(mi.adultes.karim.rappels.parDestinataire.emma, 6);
  assert.equal(mi.adultes.karim.rappels.parDestinataire.jules, undefined);
});

test('rôles tournants : semaines citées par le dossier', () => {
  const e = C.etatInitial(D);
  const attendu = { '2027-01-04': ['emma', 'jules'], '2027-01-11': ['ilyes', 'ilyes'], '2027-01-18': ['ilyes', 'emma'],
    '2027-01-25': ['sophie', 'ilyes'], '2027-02-01': ['jules', 'ilyes'], '2027-03-01': ['karim', 'emma'],
    '2027-03-08': ['sophie', 'ilyes'], '2027-04-12': ['jules', 'emma'], '2027-05-10': ['karim', 'jules'],
    '2027-06-07': ['ilyes', 'jules'], '2027-07-05': ['sophie', 'emma'], '2027-10-11': ['emma', 'ilyes'],
    /* corrigé dans le dossier : la règle A48 donne Ilyès caissier, non Emma, pour la semaine du 27 décembre */
    '2027-12-27': ['ilyes', 'jules'] };
  for (const l of Object.keys(attendu)) {
    const r = C.roles(e, l);
    assert.deepEqual([r.caissier, r.temoin], attendu[l], l);
  }
  assert.equal(C.configuration(e, '2027-01-11'), 'petite');
  assert.equal(C.configuration(e, '2027-12-20'), 'grande');
  assert.equal(C.configuration(e, '2027-12-27'), 'grande', 'exception de calendrier');
  assert.deepEqual(C.presents(e, '2027-01-12'), ['ilyes', 'sophie', 'karim']);
  assert.ok(!C.estJourDeReprise(e, 'emma', '2027-01-04'));
  assert.ok(C.estJourDeReprise(e, 'emma', '2027-01-18'));
  assert.ok(!C.estJourDeReprise(e, 'emma', '2027-12-27'));
});

test('étapes du calendrier de fermeture', () => {
  const e = C.etatInitial(D);
  assert.equal(C.etapeCalendrier(e, '2027-04-04'), 1);
  assert.equal(C.etapeCalendrier(e, '2027-04-05'), 2);
  assert.equal(C.etapeCalendrier(e, '2027-04-12'), 2);
  assert.equal(C.etapeCalendrier(e, '2027-07-04'), 2);
  assert.equal(C.etapeCalendrier(e, '2027-07-05'), 3);
  assert.equal(C.etapeCalendrier(e, '2027-10-03'), 3);
  assert.equal(C.etapeCalendrier(e, '2027-10-04'), 4);
  assert.equal(C.etapeCalendrier(e, '2028-01-02'), 4);
  assert.equal(C.debutEtape(e, 2), '2027-04-05');
  assert.equal(C.debutEtape(e, 3), '2027-07-05');
  assert.equal(C.debutEtape(e, 4), '2027-10-04');
});

test('états de saut : valeurs du dossier (§ 8.3)', () => {
  const att = {
    'ES-M3': { date: '2027-03-04', etape: 1, roles: ['karim', 'emma'], B: '30/50/48/40/33', GC: 37, PC: 5 },
    'ES-M4': { date: '2027-04-12', etape: 2, roles: ['jules', 'emma'], B: '38/48/60/39/52', GC: 42, PC: 184 },
    'ES-M5': { date: '2027-05-16', etape: 2, roles: ['karim', 'jules'], B: '34/36/52/15/28', GC: 178, PC: 100 },
    'ES-M6': { date: '2027-06-13', etape: 2, roles: ['ilyes', 'jules'], B: '46/16/0/0/17', GC: 334, PC: 96 },
    'ES-M7': { date: '2027-07-11', etape: 3, roles: ['sophie', 'emma'], B: '30/16/0/0/20', GC: 10, PC: 12 },
    'ES-M10': { date: '2027-10-17', etape: 4, roles: ['emma', 'ilyes'], B: '26/0/0/0/0', GC: 10, PC: 12 },
    'ES-M12': { date: '2028-01-02', etape: 4, roles: ['ilyes', 'jules'], B: '14/0/0/0/0', GC: 10, PC: 12 }
  };
  for (const id of Object.keys(att)) {
    const e = C.etatDeSaut(D, id), a = att[id];
    assert.equal(e.horloge.date, a.date, id);
    assert.equal(e.comptoir.etape, a.etape, id + ' étape');
    assert.equal(e.semaine.config, 'grande', id);
    assert.deepEqual([e.semaine.caissier, e.semaine.temoin], a.roles, id + ' rôles');
    assert.equal(B(e), a.B, id + ' bourses');
    assert.equal(C.soldeCaisse(e, 'grande'), a.GC, id + ' GC');
    assert.equal(C.soldeCaisse(e, 'petite'), a.PC, id + ' PC');
  }
  /* routines en cours : paliers reconstitués depuis la chronologie (§ 8.2) */
  const p = (id, es) => { const r = R(C.etatDeSaut(D, es), id); return r ? [r.palier, r.demi, r.semaines, r.suite] : null; };
  assert.deepEqual(p('emma-matin', 'ES-M3'), [2, false, 0, 0]);
  assert.deepEqual(p('ilyes-matin', 'ES-M3'), [4, false, 2, 2]);
  assert.deepEqual(p('karim-dos', 'ES-M3'), [2, false, 3, 0]);
  assert.equal(p('ilyes-sac', 'ES-M3'), null);
  assert.deepEqual(p('emma-matin', 'ES-M4'), [2, true, 0, 0]);
  assert.deepEqual(p('emma-soir', 'ES-M4'), [3, false, 0, 0]);
  assert.deepEqual(p('ilyes-sac', 'ES-M4'), [3, false, 1, 1]);
  assert.deepEqual(p('jules-depart', 'ES-M4'), [5, false, 0, 0]);
  assert.deepEqual(p('emma-soir', 'ES-M5'), [3, false, 2, 1]);
  assert.deepEqual(p('emma-soir', 'ES-M7'), [4, false, 3, 3]);
  assert.deepEqual(p('emma-matin', 'ES-M10'), [2, false, 11, 1]);
  assert.deepEqual(p('emma-matin', 'ES-M12'), [4, false, 2, 1]);
  const e3 = C.etatDeSaut(D, 'ES-M3');
  assert.equal(R(e3, 'karim-dos').retours, 1);
  assert.deepEqual([C.tauxRoutine(e3, 'emma-matin').brut, C.tauxRoutine(e3, 'emma-matin').reussi, C.tauxRoutine(e3, 'emma-matin').possible], [[0, 4], 0, 3]);
  assert.deepEqual([C.tauxRoutine(e3, 'emma-soir').brut, C.tauxRoutine(e3, 'emma-soir').reussi, C.tauxRoutine(e3, 'emma-soir').possible], [[2, 3], 2, 2]);
  const e10 = C.etatDeSaut(D, 'ES-M10');
  assert.equal(e10.membres.filter((m) => m.etal === 'ferme').length, 4);
  assert.equal(C.routinesEnCours(e10, 'emma').length, 1);
  assert.equal(e10.routines.filter((r) => r.palier < 5).length, 1);
  assert.equal(C.prochaineSortie(e10).ligne, 'C5');
  assert.equal(C.prochaineSortie(e10).date, '2027-10-30');
});

test('critère 8 : le mois 3', () => {
  let e = finaux[25];
  assert.equal(B(e), '30/50/48/40/33');
  assert.equal(C.soldeCaisse(e, 'grande'), 37); assert.equal(C.soldeCaisse(e, 'petite'), 5);

  e = finaux[26];
  assert.equal(B(e), '42/52/60/52/49');
  assert.equal(BR(e), '8/10/12/24/23');
  assert.equal(C.soldeCaisse(e, 'grande'), 83);
  const avant = montres[26].bilans.length ? montres[26] : montres[26];
  assert.deepEqual(avant.semaine.parRoutine['emma-matin'].brut, [1, 5]);
  assert.deepEqual(avant.semaine.parRoutine['emma-matin'].critere, [1, 4]);
  assert.deepEqual(avant.semaine.parRoutine['emma-soir'].brut, [4, 5]);
  assert.deepEqual(avant.semaine.parRoutine['emma-soir'].critere, [4, 4]);
  const em = R(e, 'emma-matin');
  assert.equal(em.palier, 1); assert.equal(em.depuis, '2027-03-15'); assert.equal(em.retours, 1); assert.equal(em.retourRestant, 2);
  const es = R(e, 'emma-soir');
  assert.equal(es.palier, 2); assert.equal(es.semaines, 1); assert.equal(es.suite, 1);
  assert.equal(e.bourses.emma, 42);

  e = finaux[27];
  assert.equal(B(e), '42/44/60/43/50');
  assert.equal(C.soldeCaisse(e, 'petite'), 66); assert.equal(C.soldeCaisse(e, 'grande'), 83);
  const im = R(e, 'ilyes-matin');
  assert.equal(im.palier, 5); assert.equal(im.acquisLe, '2027-03-14');
  assert.deepEqual(im.droit, { id: 'D02', statut: 'definitif' });
  assert.deepEqual(im.controles.map((c) => c.le), ['2027-04-18', '2027-05-16']);
  assert.equal(R(e, 'ilyes-sac').palier, 2); assert.equal(R(e, 'ilyes-sac').depuis, '2027-03-15');
  assert.deepEqual(R(e, 'ilyes-sac').jours, [2, 4]);
  assert.equal(R(e, 'karim-dos').palier, 3); assert.equal(R(e, 'karim-dos').depuis, '2027-03-15');

  e = finaux[28];
  assert.equal(B(e), '42/48/60/39/52');
  assert.equal(e.comptoir.etape, 2);
  assert.equal(R(e, 'emma-matin').palier, 2); assert.equal(R(e, 'emma-matin').demi, true);
  assert.equal(R(e, 'emma-soir').palier, 3);
  assert.equal(C.soldeCaisse(e, 'grande'), 42); assert.equal(C.soldeCaisse(e, 'petite'), 184);
  assert.ok(!C.petitEtalVisible(e), 'petit étal fermé depuis avril');
  assert.equal(C.peut(e, { type: 'LIGNE_FAITE', ligne: 'L06', par: 'emma' }).raison, 'PART_AU_MARCHE');
});

test('critère 9 : mois 6 et mois 12', () => {
  let e = finaux[29];
  assert.equal(B(e), '54/36/0/15/40');
  assert.equal(C.soldeCaisse(montres[29], 'grande'), 256);
  assert.equal(montres[29].semaine.soldeReporte, 178);
  assert.equal(montres[29].bourses.jules, 12);
  assert.equal(C.membre(e, 'jules').etal, 'ferme');
  assert.equal(C.membre(e, 'jules').etalFermeLe, '2027-05-16');
  assert.ok(e.journal.some((l) => /12 galets éteints à la sortie/.test(l.detail)));
  for (const id of ['emma-soir', 'jules-travail']) {
    assert.equal(R(e, id).palier, 4, id); assert.equal(R(e, id).depuis, '2027-05-24', id);
    assert.equal(R(e, id).droit.statut, 'provisoire', id);
  }
  assert.equal(R(e, 'emma-soir').droit.id, 'D01'); assert.equal(R(e, 'jules-travail').droit.id, 'D05');
  assert.equal(R(e, 'ilyes-matin').controles[1].resultat, 'tenu');

  e = finaux[30];
  assert.equal(montres[30].semaine.soldeReporte, 334);
  assert.equal(montres[30].semaine.soldeReporte + C.apportSemaine(montres[30]), 412);
  assert.equal(C.soldeCaisse(e, 'grande'), 12);
  assert.equal(B(e), '46/16/0/0/29');
  assert.equal(e.carnet[e.carnet.length - 1].luLe, '2027-06-13');
  assert.equal(R(e, 'emma-matin').palier, 2); assert.equal(R(e, 'emma-matin').demi, false);
  assert.deepEqual(e.bilans[e.bilans.length - 1].routines['emma-matin'].brut, [4, 5]);
  assert.ok(e.bilans[e.bilans.length - 1].verdicts.every((v) => v.avant.palier === v.apres.palier), 'aucun changement de palier');

  e = finaux[31];
  assert.equal(e.comptoir.etape, 3);
  assert.equal(R(e, 'emma-soir').palier, 5); assert.equal(R(e, 'emma-soir').acquisLe, '2027-07-11');
  assert.deepEqual(R(e, 'emma-soir').droit, { id: 'D01', statut: 'definitif' });
  assert.equal(C.prochaineSortie(e).ligne, 'C4'); assert.equal(C.prochaineSortie(e).date, '2027-07-24');
  assert.equal(C.dates.dateLongue(C.prochaineSortie(e).date, true), 'samedi 24 juillet');
  assert.equal(C.soldeCaisse(e, 'grande'), 10); assert.equal(C.soldeCaisse(e, 'petite'), 12);
  assert.equal(B(e), '30/16/0/0/32');

  e = finaux[32];
  assert.equal(e.comptoir.etape, 4);
  assert.equal(B(e), '26/0/0/0/0');
  assert.equal(e.membres.filter((m) => m.etal === 'ferme').length, 4);
  assert.equal(R(e, 'emma-matin').palier, 3); assert.equal(R(e, 'emma-matin').depuis, '2027-10-25');
  assert.deepEqual(montres[32].semaine.parRoutine['emma-matin'].brut, [4, 5]);
  assert.equal(C.peut(montres[32], { type: 'ROUTINE_AJOUTEE', qui: 'emma', modele: 'R06', palier: 1 }).raison, 'PLUS_DE_ROUTINE');
  assert.equal(C.peut(montres[32], { type: 'SORTIE_QUINZAINE', ligne: 'C4', date: '2027-10-30' }).raison, 'SORTIE_UN_SUR_DEUX');

  e = finaux[33];
  assert.equal(e.comptoir.ferme, true); assert.equal(e.comptoir.etape, 5);
  assert.equal(B(e), '0/0/0/0/0');
  assert.deepEqual(e.cloture.eteints, { galets: { emma: 4 }, reserves: { grande: 10, petite: 12 } });
  const parPersonne = (q) => e.cloture.acquis.filter((a) => a.qui === q).length;
  assert.deepEqual(QUI.map(parPersonne), [1, 3, 2, 2, 2]);
  assert.deepEqual(e.cloture.prolongees.map((p) => [p.routine, p.mode]), [['emma-matin', 'aide-papier']]);
  assert.equal(C.peut(e, { type: 'ECHANGE', qui: 'emma', etal: 'personnel', ligne: 'P01' }).raison, 'FERME');
  assert.equal(C.texteRefus(e, { raison: 'FERME' }), 'Le comptoir a fermé le 2 janvier 2028.');
});

test('chronologie des paliers : les dates jouées concordent avec § 8.2', () => {
  /* ce que le moteur calcule à partir des pas joués doit retomber sur la chronologie posée à la main */
  const jalon = (e, id) => { const p = R(e, id).parcours; return p[p.length - 1]; };
  assert.deepEqual(jalon(finaux[18], 'karim-dos'), { palier: 1, demi: false, le: '2027-01-11', retour: true });
  assert.deepEqual(jalon(finaux[21], 'sophie-lendemain'), { palier: 2, demi: false, le: '2027-01-18' });
  assert.deepEqual(jalon(finaux[23], 'karim-dos'), { palier: 2, demi: true, le: '2027-01-25' });
  assert.deepEqual(jalon(finaux[26], 'emma-matin'), { palier: 1, demi: false, le: '2027-03-15', retour: true });
  assert.deepEqual(jalon(finaux[27], 'karim-dos'), { palier: 3, demi: false, le: '2027-03-15' });
  assert.deepEqual(jalon(finaux[32], 'emma-matin'), { palier: 3, demi: false, le: '2027-10-25' });
});

test('critère 10 : refus du moteur', () => {
  /* un échange à l'étal personnel un mardi */
  let p = C.peut(finaux[5], { type: 'ECHANGE', qui: 'ilyes', etal: 'personnel', ligne: 'P01' });
  assert.equal(p.ok, false); assert.equal(p.raison, 'ETAL_SEMAINE');
  assert.equal(C.texteRefus(finaux[5], p), 'L\u2019étal personnel ouvre samedi.');
  /* le petit étal est réservé aux routines pas à pas */
  assert.equal(C.peut(finaux[5], { type: 'ECHANGE', qui: 'ilyes', etal: 'soir', ligne: 'S1' }).raison, 'PETIT_ETAL');
  /* bourse insuffisante */
  p = C.peut(finaux[13], { type: 'ECHANGE', qui: 'emma', etal: 'personnel', ligne: 'P05' });
  assert.equal(p.raison, 'BOURSE'); assert.equal(C.texteRefus(finaux[13], p), 'Il te manque 15 galets.');
  /* ce n'est pas ta colonne */
  p = C.peut(finaux[13], { type: 'BLOC_DECLARE', routine: 'ilyes-matin', par: 'emma' });
  assert.equal(p.raison, 'PAS_TA_COLONNE');
  p = C.peut(finaux[5], { type: 'ETAPE_FAITE', routine: 'emma-soir', etape: 'agenda', par: 'ilyes' });
  assert.equal(p.raison, 'PAS_TA_COLONNE'); assert.equal(C.texteRefus(finaux[5], p), 'Ce n\u2019est pas ta colonne.');
  /* une ligne tenue par un autre, une ligne avant l'âge */
  p = C.peut(finaux[5], { type: 'LIGNE_FAITE', ligne: 'L10', par: 'ilyes' });
  assert.equal(p.raison, 'LIGNE_TENUE');
  assert.equal(C.texteRefus(finaux[5], p), 'Cette ligne est à Jules cette semaine. Il peut te demander un relais de ligne.');
  let e = finaux[5]; e = JSON.parse(JSON.stringify(e)); delete e.semaine.titulaires.L04;
  p = C.peut(e, { type: 'LIGNE_FAITE', ligne: 'L04', par: 'emma' });
  assert.equal(p.raison, 'LIGNE_AGE'); assert.equal(C.texteRefus(e, p), 'Cette ligne se prend à partir de 9 ans.');
  /* un troisième relais de ligne */
  e = C.rejouer(finaux[3], [
    { type: 'RELAIS_DE_LIGNE', ligne: 'L01', par: 'ilyes', pour: 'emma' },
    { type: 'JOUR_SUIVANT' }, { type: 'RELAIS_DE_LIGNE', ligne: 'L01', par: 'ilyes', pour: 'emma' }, { type: 'JOUR_SUIVANT' }]);
  assert.equal(e.semaine.briques.emma, 2); assert.equal(e.semaine.briques.ilyes, 0);
  assert.equal(e.semaine.lignesFaites.emma, 0, 'aucune inscription positive pour un relais');
  p = C.peut(e, { type: 'RELAIS_DE_LIGNE', ligne: 'L01', par: 'ilyes', pour: 'emma' });
  assert.equal(p.raison, 'RELAIS_MAX');
  /* une troisième semaine de suite sur la même ligne */
  p = C.peut(montres[21], { type: 'LIGNES_CHOISIES', semaine: '2027-01-18', titulaires: { L12: 'karim' } });
  assert.equal(p.raison, 'ROTATION');
  assert.ok(C.peut(montres[21], { type: 'LIGNES_CHOISIES', semaine: '2027-01-18', titulaires: { L12: 'sophie' } }).ok);
  /* une déclaration sans cosignataire */
  p = C.peut(finaux[14], { type: 'JOURS_DECLARES', routine: 'jules-depart', jours: 5 });
  assert.equal(p.raison, 'COSIGNATURE');
  assert.equal(C.peut(finaux[14], { type: 'JOURS_DECLARES', routine: 'jules-depart', jours: 5, cosignePar: 'ilyes' }).raison, 'COSIGNATURE_ADULTE');
  /* un vote au-delà du solde */
  p = C.peut(finaux[15], { type: 'VOTE_CAISSE', ligne: 'C5', pour: QUI, contre: [] });
  assert.equal(p.raison, 'CAISSE'); assert.equal(C.texteRefus(finaux[15], p), 'Il manque 38 briques.');
  /* un seul achat par Marché ; égalité : rien n'est dépensé */
  assert.equal(C.peut(finaux[16], { type: 'VOTE_CAISSE', ligne: 'C1', pour: QUI, contre: [] }).raison, 'UN_ACHAT');
  e = C.appliquer(finaux[15], { type: 'VOTE_CAISSE', ligne: 'C1', pour: ['emma', 'ilyes'], contre: ['sophie', 'karim'] });
  assert.equal(C.soldeCaisse(e, 'grande'), 82);
  /* rien hors barème, rien hors Marché */
  assert.equal(C.peut(finaux[5], { type: 'LIGNE_FAITE', ligne: 'L16', par: 'ilyes', tranches: 3 }).raison, 'PAS_DE_PRIX');
  assert.equal(C.peut(finaux[5], { type: 'VOTE_CAISSE', ligne: 'C1', pour: QUI, contre: [] }).raison, 'AU_MARCHE');
  assert.equal(C.peut(finaux[5], { type: 'MARCHE_OUVERT' }).raison, 'PAS_DIMANCHE');
  assert.equal(C.peut(finaux[5], { type: 'RAPPEL_DONNE', routine: 'jules-depart', par: 'karim' }).raison, 'PAS_DE_RAPPEL');
  assert.equal(C.peut(finaux[5], { type: 'RAPPEL_DONNE', routine: 'emma-matin', par: 'ilyes' }).raison, 'RAPPEL_QUI');
  assert.equal(C.peut(finaux[5], { type: 'MERCI_ECRIT', de: 'emma', a: 'emma', texte: 'Merci moi.' }).raison, 'MERCI_SOI');
  assert.equal(C.peut(finaux[5], { type: 'MERCI_ECRIT', de: 'emma', a: 'ilyes', texte: 'Merci.', par: 'ilyes' }).raison, 'MERCI_AUTEUR');
  /* on ne clôt pas le Marché sans les paliers ni sans le droit du palier Relais */
  assert.equal(C.peut(finaux[17], { type: 'MARCHE_CLOS' }).raison, 'PALIERS_A_LIRE');
  const sansDroit = D.recit.pas[28].evenements.filter((ev) => ev.type !== 'DROIT_CHOISI');
  e = C.rejouer(C.etatDeSaut(D, 'ES-M5'), sansDroit);
  assert.equal(C.peut(e, { type: 'MARCHE_CLOS' }).raison, 'DROIT_A_CHOISIR');
  assert.deepEqual(C.droitsPossibles(e, 'emma-soir'), ['D01', 'D06']);
});

test('critère 11 : plafond de 150 % et part au prorata', () => {
  assert.deepEqual([8, 10, 12, 24, 11].map(C.plafondBriques), [12, 15, 18, 36, 16]);
  const m = C.etatPrecharge(D, 'morel');
  assert.equal(C.part(m, 'julien'), 18);
  assert.equal(C.objectif(m), 61);
  /* au-delà du plafond, la ligne est inscrite mais n'ajoute rien à la Caisse */
  let e = JSON.parse(JSON.stringify(finaux[13]));
  e.semaine.briques.emma = 14;
  assert.equal(C.briquesComptees(e, 'emma'), 12);
  /* Sommeil : la part suit les jours de présence */
  e = C.appliquer(finaux[3], { type: 'SOMMEIL', qui: 'karim', du: '2027-01-05', au: '2027-01-06', motif: 'maladie' });
  assert.equal(C.part(e, 'karim'), 18);
  assert.equal(C.objectif(e), 72);
});

test('critère 12 : la troisième levée du mois est hors quota', () => {
  let e = finaux[3];
  e = C.appliquer(e, { type: 'LEVEE_DECLAREE', adulte: 'karim', regle: 'RM3', pour: ['jules'] });
  assert.equal(e.levees[0].horsQuota, false);
  /* règle levée : pas de débit ce jour-là pour la personne nommée */
  e = C.appliquer(e, { type: 'ECRAN_UTILISE', qui: 'jules', minutes: 90 });
  assert.equal(e.semaine.joursDebites.jules, 0);
  e = C.appliquer(e, { type: 'JOUR_SUIVANT' });
  assert.equal(C.minutesDuJour(e, 'jules').disponible, 60);
  e = C.appliquer(e, { type: 'LEVEE_DECLAREE', adulte: 'karim', regle: 'RM2', pour: [] });
  assert.equal(e.levees[1].horsQuota, false);
  assert.equal(C.quotaLevees(e, 'karim').prochaineHorsQuota, true);
  e = C.appliquer(e, { type: 'LEVEE_DECLAREE', adulte: 'karim', regle: 'RM2', pour: [] });
  assert.equal(e.levees[2].horsQuota, true);
  assert.equal(C.quotaLevees(e, 'sophie').faites, 0);
  assert.equal(C.miroir(e).adultes.karim.levees.horsQuota, 1);
});

test('règles de détail : demi-palier, bloc, plafond de bourse, correction, jours blancs', () => {
  /* bloc : 4, 2 avec un rappel, 0 avec deux ; après l'heure : 0 */
  let e = finaux[2];
  e = C.rejouer(e, [{ type: 'JOUR_SUIVANT' }, { type: 'BLOC_DECLARE', routine: 'ilyes-matin', aLHeure: false }]);
  assert.equal(e.bourses.ilyes, 0);
  /* demi-palier : le rappel unique ne pénalise qu'une moitié */
  e = C.etatDeSaut(D, 'ES-M4');
  e = C.rejouer(e, [
    { type: 'RAPPEL_DONNE', routine: 'emma-matin', par: 'sophie' },
    { type: 'MOITIE_DECLAREE', routine: 'emma-matin', moitie: 1 },
    { type: 'MOITIE_DECLAREE', routine: 'emma-matin', moitie: 2 }]);
  assert.equal(e.bourses.emma, 38 + 1 + 2);
  /* plafond de 60 : constaté au Marché seulement, après les échanges */
  e = JSON.parse(JSON.stringify(finaux[13]));
  e.bourses.karim = 74;
  e = C.rejouer(e, [{ type: 'JOUR_SUIVANT' }]);
  assert.equal(e.bourses.karim, 74, 'jamais de coupe en semaine');
  e = C.rejouer(e, [{ type: 'MARCHE_OUVERT' }, { type: 'MARCHE_ETAPE', etape: 4 }, { type: 'ECHANGE', qui: 'karim', etal: 'personnel', ligne: 'A1' }, { type: 'MARCHE_ETAPE', etape: 5 }]);
  assert.equal(e.bourses.karim, 59);
  e.bourses.sophie = 61;
  e = JSON.parse(JSON.stringify(finaux[13])); e.bourses.karim = 74;
  e = C.rejouer(e, [{ type: 'JOUR_SUIVANT' }, { type: 'MARCHE_OUVERT' }, { type: 'PALIERS_APPLIQUES' }]);
  assert.equal(e.bourses.karim, 60);
  assert.ok(e.journal.some((l) => /Excédent éteint/.test(l.detail) && l.montant === -14));
  /* correction : deux signatures dont l'intéressé ; l'effet est annulé, rien de plus */
  e = finaux[3];
  const n = e.journal.filter((l) => l.qui === 'emma' && l.type === 'galets')[0].n;
  assert.equal(C.peut(e, { type: 'CORRECTION', inscription: n, signatures: ['sophie', 'karim'] }).raison, 'CORRECTION_INTERESSE');
  assert.equal(C.peut(e, { type: 'CORRECTION', inscription: n, signatures: ['emma'] }).raison, 'COSIGNATURE');
  e = C.appliquer(e, { type: 'CORRECTION', inscription: n, signatures: ['emma', 'sophie'] });
  assert.equal(e.bourses.emma, 3); assert.equal(e.semaine.galets.emma, 3);
  assert.equal(e.semaine.parRoutine['emma-matin'].brut[0], 3);
  /* cinq jours blancs de suite ; deux Marchés manqués */
  e = finaux[20];
  for (let i = 0; i < 8; i++) { e = C.appliquer(e, { type: 'JOUR_SUIVANT' }); }
  assert.ok(e.joursBlancs >= 5);
  assert.equal(e.marchesManques, 1);
  assert.equal(C.rattrapage(e, 'ilyes').galets, 32);
  const ev = C.evenementRattrapage(e, ['ilyes']);
  const apres = C.appliquer(e, ev);
  assert.equal(apres.bourses.ilyes, e.bourses.ilyes + 32);
  assert.equal(apres.joursBlancs, 0);
  /* semaine sans geste : non comptée, aucun palier ne bouge */
  for (let i = 0; i < 7; i++) { e = C.appliquer(e, { type: 'JOUR_SUIVANT' }); }
  assert.equal(e.marchesManques, 2);
  assert.equal(R(e, 'ilyes-matin').palier, 2);
});

test('Trêve : ni gain ni perte ; réparation choisie dans la liste', () => {
  let e = finaux[5];
  const avant = B(e);
  e = C.appliquer(e, { type: 'TREVE_DITE', par: 'emma', entre: ['emma', 'ilyes'], objet: 'la télécommande' });
  assert.equal(C.peut(e, { type: 'TREVE_CLOSE', reparationPar: 'ilyes', reparation: 'RP10' }).raison, 'REPARATION_ADULTE');
  e = C.appliquer(e, { type: 'TREVE_CLOSE', reparationPar: 'ilyes', reparation: 'RP04' });
  assert.equal(B(e), avant);
  assert.equal(C.ratio(e, 'ilyes').negatives, C.ratio(finaux[5], 'ilyes').negatives);
  assert.deepEqual(e.treves[0].reparation, { par: 'ilyes', id: 'RP04' });
});

test('le Marché se joue de l\u2019étape 1 à l\u2019étape 7 à partir du samedi (critère 30)', () => {
  let e = C.rejouer(finaux[13], [
    { type: 'JOUR_SUIVANT' }, { type: 'MARCHE_OUVERT' }, { type: 'MARCHE_ETAPE', etape: 2 },
    { type: 'JOURS_DECLARES', routine: 'jules-depart', jours: 4, cosignePar: 'karim', par: 'jules' },
    { type: 'JOURS_DECLARES', routine: 'jules-travail', jours: 2, cosignePar: 'karim', par: 'jules' },
    { type: 'MARCHE_ETAPE', etape: 3 }, { type: 'VISEE_CHOISIE', ligne: 'C4' },
    { type: 'MARCHE_ETAPE', etape: 4 }, { type: 'MARCHE_ETAPE', etape: 5 }, { type: 'PALIERS_APPLIQUES' },
    { type: 'MARCHE_ETAPE', etape: 6 }, { type: 'MARCHE_ETAPE', etape: 7 },
    { type: 'LIGNES_CHOISIES', semaine: '2027-01-11', titulaires: { L01: 'ilyes' } },
    { type: 'MARCHE_CLOS' }]);
  assert.equal(e.marche, null);
  assert.equal(e.caisses.grande.solde, 82);
  assert.equal(R(e, 'jules-depart').semaines, 1);
  /* 2 jours sur 5 au palier 3 : moins de 50 %, retour au palier précédent pour deux semaines (A34) */
  assert.equal(R(e, 'jules-travail').palier, 2);
  assert.equal(R(e, 'jules-travail').retourRestant, 2);
  assert.equal(e.bourses.jules, 16 + 8, 'la bourse ne bouge pas');
});

test('priorité 2 : les Morel, état préchargé (critère 33)', () => {
  const e = C.etatPrecharge(D, 'morel');
  assert.equal(e.horloge.date, '2027-01-31');
  assert.equal(C.soldeCaisse(e), 181);
  assert.equal(e.semaine.caissier, 'hugo'); assert.equal(e.semaine.temoin, 'sacha');
  assert.equal(e.levees.filter((l) => l.adulte === 'julien').length, 3);
  assert.equal(e.levees.filter((l) => l.horsQuota).length, 1);
  const mi = C.miroir(e).adultes;
  assert.equal(mi.claire.rappels.total, 14); assert.equal(mi.julien.rappels.total, 1);
  assert.equal(mi.claire.levees.total, 0); assert.equal(mi.julien.levees.total, 3);
  assert.equal(e.treves.length, 1);
  assert.equal(e.aVoirDimanche.length, 1);
  assert.deepEqual(C.roles(e, '2027-01-25'), { caissier: 'hugo', temoin: 'sacha' });
});
