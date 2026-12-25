/* Tests du moteur de l'option 3 — Le Conseil.
   Lancer : node --test tests/   (depuis demos/option-3-conseil)
   Ils rejouent tout le scénario du mode Récit (35 pas) et comparent les états attendus
   du dossier de réalisation (sections 3.2, 7.2, 8 et 11.1). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const D = require('../js/data.js');
const E = require('../js/engine.js');

const ORDRE = ['thomas', 'samia', 'ines', 'noe'];
const LETTRE = { thomas: 'T', samia: 'S', ines: 'I', noe: 'N' };

/* Notation du dossier (7.1) : « T 4/7·6 · S 1/4·3 · … » ; « ress. » au ressenti ; « phrase » sans encoches. */
function lignes(etat) {
  return ORDRE.map((id) => {
    const l = E.engagementsDe(etat, id).map((e) => {
      if (e.mode !== 'compte') return 'ress.';
      if (!E.gardeEncoches(etat, id)) return 'phrase';
      const x = E.ligne(etat, e);
      return `${x.encoches}/${x.occasions}·${x.seuil}`;
    });
    return `${LETTRE[id]} ${l.length ? l.join(' + ') : '—'}`;
  }).join(' · ');
}
function roles(etat) { const r = E.rolesDeLaSemaine(etat); return [r.presidence, r.temps, r.scribe, r.hote].join(' '); }
function charte(etat) { return `${etat.charte.socle.length}·${E.reglesActives(etat).length}·${etat.charte.accords.length}`; }
function defi(etat) { const d = etat.defi; return d ? `${d.id} ${d.compteur}/${d.cible}${d.tenu ? ' tenu' : ''}` : 'aucun'; }
function boite(etat) { return E.sujetsEnAttente(etat).length; }
function tenus(etat) { const r = {}; etat.engagements.filter((e) => e.statut === 'actif').forEach((e) => { r[e.id] = e.tenus; }); return r; }
function pages(etat, genre) { return etat.grandLivre.filter((p) => p.genre === genre).length; }
function eng(etat, id) { return etat.engagements.find((e) => e.id === id); }
function refusDe(etat, ev) { const r = E.appliquer(etat, ev); assert.equal(r.etat, etat, 'un refus ne change pas l\'état'); return r.refus; }
function jouer(etat, evs) { const r = E.rejouer(etat, evs); assert.deepEqual(r.refus.map((x) => x.message), [], 'aucun refus attendu'); return r.etat; }

/* ---------------------------------------------------------------------- */
test('1. plancher du seuil et repère du verdict', () => {
  assert.deepEqual([7, 4, 3, 1].map(E.plancherSeuil), [4, 2, 2, 1]);
  assert.equal(E.verdictRepere(6, 6), 'tenu');
  assert.equal(E.verdictRepere(6, 7), 'a_moitie');
  assert.equal(E.verdictRepere(3, 7), 'pas_tenu');
  assert.equal(E.verdictRepere(3, 3), 'tenu');
  assert.equal(E.verdictRepere(2, 3), 'a_moitie');
  assert.equal(E.verdictRepere(1, 3), 'pas_tenu');
  assert.equal(E.verdictRepere(2, 6), 'pas_tenu');
  assert.equal(E.verdictRepere(0, 1), 'pas_tenu', 'avec un seuil de 1, « à moitié » n\'existe pas');
  assert.equal(E.verdictRepere(3, 0), null);
});

test('2. « pas eu l\'occasion »', () => {
  assert.deepEqual(E.apresPasOccasion(4, 3), { occasions: 3, seuil: 2 });
  assert.deepEqual(E.apresPasOccasion(4, 2), { occasions: 3, seuil: 2 });
  assert.deepEqual(E.apresPasOccasion(7, 7), { occasions: 6, seuil: 6 });
  assert.deepEqual(E.apresPasOccasion(2, 1), { occasions: 1, seuil: 1 });
  assert.deepEqual(E.apresPasOccasion(1, 1), { occasions: 0, seuil: 0 });
  /* Dans l'état : Noé, lundi, « pas eu l'occasion » puis correction en « fait ». */
  let s = jouer(E.etatAuPas(6), [{ type: 'jour_passer' }, { type: 'encoche_marquer', membre: 'noe', engagement: 'n1', marque: 'pas_occasion' }]);
  let l = E.ligne(s, eng(s, 'n1'));
  assert.deepEqual([l.occasions, l.seuil, l.encoches], [3, 2, 0]);
  s = jouer(s, [{ type: 'encoche_marquer', membre: 'noe', engagement: 'n1', marque: 'fait' }]);
  l = E.ligne(s, eng(s, 'n1'));
  assert.deepEqual([l.occasions, l.seuil, l.encoches], [4, 3, 1], 'repasser à « fait » rétablit occasions et seuil');
});

test('3. la Roue : rôles à quatre, à cinq, à trois, à deux, avec un absent', () => {
  const s = E.etatAuPas(6);
  const pres = [0, 1, 2, 3].map((c) => { const x = E.clone(s); x.roue.cran = c; return E.rolesDeLaSemaine(x); });
  assert.deepEqual(pres.map((r) => r.presidence), ['thomas', 'noe', 'ines', 'samia']);
  assert.deepEqual(pres[0], { presidence: 'thomas', temps: 'noe', scribe: 'ines', hote: 'samia' });
  assert.deepEqual(pres[1], { presidence: 'noe', temps: 'ines', scribe: 'samia', hote: 'thomas' });
  assert.deepEqual(pres.map((r) => r.temps === 'noe' || r.hote === 'noe'), [true, false, true, false], 'Noé : un rôle à gestes une semaine sur deux');
  const fam = (nom) => D.FAMILLES_EXEMPLES.find((f) => f.nom === nom).membres;
  const cinq = E.apercuRoue(fam('Les Petit-Diallo, semaine pleine'), 5);
  cinq.forEach((r) => {
    assert.equal(new Set(Object.values(r)).size, 5, 'cinq rôles distincts');
    assert.ok(r.veilleur);
    assert.ok(r.temps === 'emma' || r.hote === 'emma', 'Emma, réglée sur « toujours », a toujours le Temps ou l\'Hôte');
  });
  const lefevre = E.apercuRoue(fam('Les Lefèvre'), 10);
  for (let i = 1; i < lefevre.length; i++) {
    const g = (r) => r.temps === 'zoe' || r.hote === 'zoe';
    assert.ok(g(lefevre[i]) || g(lefevre[i - 1]), 'Zoé : jamais deux semaines de suite sans rôle à gestes');
  }
  const trois = E.apercuRoue(fam('Les Petit-Diallo, semaine creuse'), 1)[0];
  assert.deepEqual(trois, { presidence: 'karim', temps: 'ilyes', hote: 'ilyes', scribe: 'sophie' });
  const deux = E.apercuRoue(fam('Élodie Garnier et Tom'), 2);
  assert.deepEqual(deux[0], { presidence: 'elodie', hote: 'elodie', temps: 'tom', scribe: 'tom' });
  assert.deepEqual(deux[1], { presidence: 'tom', hote: 'tom', temps: 'elodie', scribe: 'elodie' });
  /* Un absent : la Roue est lue sur les présents, dans son ordre (cran 1, sans Thomas). */
  let abs = E.clone(s); abs.roue.cran = 1;
  abs = jouer(abs, [{ type: 'presence_declarer', membre: 'thomas', du: '2027-01-10', au: '2027-01-10', motif: 'déplacement' }]);
  assert.deepEqual(E.rolesDeLaSemaine(abs, '2027-01-10'), { presidence: 'noe', temps: 'ines', hote: 'ines', scribe: 'samia' });
  assert.deepEqual(E.rolesDeLaSemaine(abs, '2027-01-17').presidence, 'noe', 'les autres dimanches, à quatre');
});

test('4. le tirage des Guetteurs', () => {
  const s = E.etatAuPas(6);
  for (let g = 0; g < 40; g++) {
    const x = E.clone(s); x.graine = g; x.tirages = g * 3;
    const t = E.guetteursTires(x, ORDRE).tirage;
    ORDRE.forEach((id) => { assert.notEqual(t[id], id); assert.notEqual(t[id], s.guetteurs[id], 'aucun couple de la semaine précédente'); });
    assert.deepEqual(Object.values(t).sort(), ORDRE.slice().sort(), 'chacun est guetté une fois');
    assert.deepEqual(E.guetteursTires(x, ORDRE), E.guetteursTires(E.clone(x), ORDRE), 'même graine, même tirage');
  }
  assert.deepEqual(E.guetteursTires(s, ['elodie', 'tom']).tirage, { elodie: 'tom', tom: 'elodie' });
  assert.deepEqual(E.guetteursTires(s, ['seul']).tirage, {});
  assert.match(refusDe(E.etatAuPas(19), { type: 'guetteurs_tirer', tirage: { thomas: 'thomas', samia: 'noe', noe: 'ines', ines: 'samia' } }), /Personne ne se guette soi-même/);
});

test('5. minutage des formats', () => {
  const somme = (f) => E.minutage(f, null).reduce((a, t) => a + t.minutes, 0);
  assert.deepEqual(['ordinaire', 'court', 'court_sujet', 'minimal', 'grand', 'fondateur', 'eclair'].map(somme), [25, 15, 15, 10, 45, 45, 10]);
  assert.equal(D.CINQ_PAS.reduce((a, p) => a + p.minutes, 0), 8);
  assert.equal(D.PAGES_SAISON.reduce((a, p) => a + p.minutes, 0), 28);
  assert.deepEqual(E.minutage('ordinaire', { bougeotte: true }).map((t) => t.minutes), [1, 4, 5, 2, 1, 8, 3, 2]);
  assert.deepEqual(E.minutage('minimal', { bougeotte: true }).map((t) => t.temps), ['ouverture', 'mercis', 'bilan', 'engagements']);
});

/* ---------------------------------------------------------------------- */
test('6a. le récit se rejoue sans autre refus que celui du pas 11', () => {
  for (let n = 1; n <= 35; n++) {
    const r = E.pasDuRecit(n);
    assert.deepEqual(r.refus.map((x) => x.message), n === 11 ? ['Une encoche, c\'est quand c\'est fait.'] : [], `pas ${n}`);
    assert.equal(r.etat.date, D.RECIT[n - 1].date, `date du pas ${n}`);
  }
});

test('6b. état initial : fin de J0 (pas 6, dossier 3.2)', () => {
  const s = E.etatAuPas(6);
  assert.deepEqual([s.date, s.semaine, s.conseilsTenus, s.prochainConseil], ['2027-01-03', 1, 0, '2027-01-10']);
  assert.deepEqual(s.membres.map((m) => [m.prenom, m.age, m.statut, m.couleur, m.embleme, m.coin]), [
    ['Thomas', 40, 'adulte', '#3F6C8F', 'de', 'le bureau'], ['Samia', 39, 'adulte', '#7A4E7E', 'fougere', 'le balcon'],
    ['Inès', 10, 'enfant', '#2F7A64', 'plume', 'son lit'], ['Noé', 7, 'enfant', '#B5562B', 'fusee', 'le fauteuil du salon']]);
  assert.deepEqual(E.membre(s, 'noe').planDeRoute, ['patere', 'chaussures', 'doigt']);
  assert.deepEqual(s.famille.nomDuConseil, 'Le Conseil des Quatre');
  assert.deepEqual([s.famille.objetDeParole, s.famille.motSignal], ['l\'ammonite', 'Camembert']);
  assert.deepEqual(s.roue.ordre, ['thomas', 'noe', 'ines', 'samia']);
  assert.equal(roles(s), 'thomas noe ines samia');
  const t1 = eng(s, 't1'), s1 = eng(s, 's1'), i1 = eng(s, 'i1'), n1 = eng(s, 'n1');
  assert.equal(E.phrase(t1), 'Quand je passe à table le soir, alors je pose mon téléphone dans le panier.');
  assert.deepEqual([t1.famille, t1.type, t1.mode, t1.jours.length, t1.seuil, t1.catalogue, t1.ligne.marques], ['nous', 'RG', 'compte', 7, 6, 'e37', { '2027-01-03': 'fait' }]);
  assert.equal(E.phrase(s1), 'Quand je rentre du collège, alors je m\'assois dix minutes avec un thé avant de toucher à quoi que ce soit.');
  assert.deepEqual([s1.famille, s1.type, s1.jours, s1.seuil, s1.catalogue, s1.ligne.marques], ['moi', 'RI', ['lundi', 'mardi', 'jeudi', 'vendredi'], 3, 'e08', {}]);
  assert.deepEqual([i1.famille, i1.type, i1.jours.length, i1.seuil, i1.dureeMin, i1.catalogue, i1.ligne.marques], ['nous', 'CC', 7, 7, 5, 'e10', { '2027-01-03': 'fait' }]);
  assert.deepEqual([n1.famille, n1.type, n1.jours, n1.seuil, n1.catalogue, n1.ligne.marques], ['moi', 'RI', ['lundi', 'mardi', 'jeudi', 'vendredi'], 3, 'e01', {}]);
  assert.equal(lignes(s), 'T 1/7·6 · S 0/4·3 · I 1/7·7 · N 0/4·3');
  assert.deepEqual([s.defi.id, s.defi.cible, s.defi.compteur, s.defi.joursAvances], ['d01', 5, 1, ['2027-01-03']]);
  assert.equal(s.boite.length, 0);
  assert.deepEqual(s.guetteurs, { ines: 'noe', noe: 'samia', samia: 'thomas', thomas: 'ines' });
  assert.deepEqual(s.charte.socle.map((k) => k.id), ['k1', 'k2', 'k3', 'k4', 'k6', 'k7']);
  s.charte.socle.forEach((k) => assert.deepEqual(k.signataires, ['samia', 'thomas']));
  assert.deepEqual([s.charte.regles.length, s.charte.accords.length], [0, 0]);
  assert.deepEqual([Object.keys(s.inventaire.cartes).length, s.inventaire.ecartees.length], [36, 12]);
  assert.deepEqual(s.inventaire.releves[0].comptes, { thomas: 12, samia: 19, ines: 4, noe: 1 });
  assert.deepEqual(E.comptesInventaire(s), { thomas: 12, samia: 19, ines: 3, noe: 2 });
  assert.deepEqual(s.tempsDoux, ['bataille corse', 'Uno', 'cache-cache dans le noir', 'Dobble', 'mime des animaux', 'mikado', 'dessin à quatre mains', 'billes dans le couloir', 'blind test de Papa', 'Qui est-ce ?']);
  assert.deepEqual(s.grandLivre.map((p) => p.genre), ['fondateur']);
  assert.equal(s.grandLivre[0].dureeMin, 45, 'conseil fondateur : 45 minutes');
  assert.equal(s.effacement.etape, 'amorcage');
  assert.deepEqual(s.questionsLues, ['2027-01-03']);
  assert.equal(s.conseil, null);
  assert.equal(E.joursAvantConseil(s), 7);
  assert.equal(E.etatInitial(), s);
});

test('6c. la première semaine, jour par jour (pas 1 à 13)', () => {
  let s = E.etatAuPas(1);
  assert.deepEqual([s.engagements.length, charte(s), s.grandLivre.length, s.famille.fondation.date], [0, '0·0·0', 0, '2027-01-03']);
  s = E.etatAuPas(2);
  assert.equal(charte(s), '6·0·0');
  s = E.etatAuPas(3);
  assert.deepEqual([s.conseil.format, E.tempsCourant(s), s.famille.nomDuConseil, E.heureDuConseil(s)], ['fondateur', 'socle', 'Le Conseil des Quatre', '17 h 38']);
  s = E.etatAuPas(4);
  assert.deepEqual([E.tempsCourant(s), E.heureDuConseil(s)], ['inventaire', '17 h 43']);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 12, samia: 19, ines: 3, noe: 2 });
  s = E.etatAuPas(5);
  assert.deepEqual([E.tempsCourant(s), E.heureDuConseil(s), s.engagements.length, s.tempsDoux.length], ['engagements', '18 h 02', 4, 10]);
  const attendu = {
    7: ['T 1/7·6 · S 0/4·3 · I 1/7·7 · N 1/4·3', 'd01 1/5', 0, 6],
    8: ['T 2/7·6 · S 0/4·3 · I 2/7·7 · N 1/4·3', 'd01 2/5', 0, 6],
    9: ['T 3/7·6 · S 1/4·3 · I 3/7·7 · N 1/4·3', 'd01 2/5', 1, 5],
    10: ['T 4/7·6 · S 1/4·3 · I 3/7·7 · N 1/4·3', 'd01 3/5', 1, 4],
    11: ['T 4/7·6 · S 2/4·3 · I 4/7·7 · N 2/4·3', 'd01 3/5', 1, 3],
    12: ['T 5/7·6 · S 3/4·3 · I 5/7·7 · N 3/4·3', 'd01 4/5', 2, 2],
    13: ['T 6/7·6 · S 3/4·3 · I 6/7·7 · N 3/4·3', 'd01 5/5 tenu', 3, 1]
  };
  Object.keys(attendu).forEach((n) => {
    s = E.etatAuPas(+n);
    assert.deepEqual([lignes(s), defi(s), boite(s), E.joursAvantConseil(s)], attendu[n], `pas ${n}`);
  });
  s = E.etatAuPas(8);
  assert.equal(eng(s, 's1').ligne.marques['2027-01-04'], 'pas_fait', 'pas 8 : cercle vide de Samia, case du lundi');
  s = E.etatAuPas(10);
  assert.equal(eng(s, 'i1').ligne.marques['2027-01-06'], undefined, 'pas 10 : case du mercredi d\'Inès vide');
  assert.equal(E.nomDuJour(s.date), 'mercredi');
  s = E.etatAuPas(11);
  assert.equal(eng(s, 'i1').ligne.marques['2027-01-06'], undefined, 'pas 11 : le mercredi reste vide');
  assert.equal(E.peutMarquer(s, 'ines', eng(s, 'i1'), '2027-01-06'), false);
  s = E.etatAuPas(12);
  assert.deepEqual([s.pause, s.pausesDeLaSemaine], [null, ['ines+noe']]);
  const pendant = E.etatDuPasAvant(12, 'pause_fermer');
  assert.deepEqual([pendant.pause.entre, pendant.pause.phrasesDites.length, pendant.pause.reparation.acceptee], [['ines', 'noe'], 2, true]);
  s = E.etatAuPas(13);
  assert.equal(E.notificationDuJour(s), 'Conseil demain, 3 sujets');
  assert.equal(E.questionDuJour('2027-01-04').id, 'q02');
  assert.equal(E.questionDuJour('2027-01-04').texte, 'Qu\'est-ce qui t\'a surpris aujourd\'hui ?');
  assert.equal(E.questionDuJour('2027-01-10').id, 'q08');
  assert.equal(E.questionDuJour('2027-02-14').id, 'q01', 'six semaines sans redite');
});

test('6d. le conseil du dimanche 10 janvier, temps par temps (pas 14 à 20)', () => {
  const heures = { 14: '18 h 00', 15: '18 h 01', 16: '18 h 05', 17: '18 h 10', 18: '18 h 13', 19: '18 h 21' };
  const temps = { 14: 'ouverture', 15: 'mercis', 16: 'bilan', 17: 'defi', 18: 'sujets', 19: 'engagements' };
  Object.keys(heures).forEach((n) => {
    const s = E.etatAuPas(+n);
    assert.deepEqual([E.heureDuConseil(s), E.tempsCourant(s), s.conseil.temps], [heures[n], temps[n], +n - 14], `pas ${n}`);
  });
  let s = E.etatAuPas(14);
  assert.deepEqual([s.conseil.numero, s.conseil.format, s.conseil.ordreDuJour, boite(s), E.joursAvantConseil(s)], [1, 'ordinaire', ['b4'], 2, 0]);
  assert.deepEqual(s.boite.map((b) => [b.id, b.statut]), [['b1', 'fusionne'], ['b2', 'fusionne'], ['b3', 'en_attente'], ['b4', 'en_attente']]);
  assert.equal(E.trouver(s.boite, 'b4').titre, 'La chambre partagée');
  assert.equal(lignes(s), 'T 6/7·6 · S 3/4·3 · I 6/7·7 · N 3/4·3');
  s = E.etatAuPas(15);
  assert.deepEqual(s.conseil.mercis.map((m) => [m.de, m.pour]), [['samia', 'thomas'], ['noe', 'samia'], ['ines', 'noe'], ['thomas', 'ines']]);
  assert.deepEqual([s.conseil.gardeMerci.de, s.conseil.gardeMerci.pour], ['ines', 'noe']);
  s = E.etatAuPas(16);
  assert.deepEqual(s.conseil.verdicts, { t1: 'tenu', s1: 'tenu', n1: 'tenu', i1: 'a_moitie' });
  assert.deepEqual(s.conseil.reperes, s.conseil.verdicts, 'repères identiques aux verdicts');
  assert.deepEqual(tenus(s), { t1: 1, s1: 1, i1: 0, n1: 1 });
  assert.equal(s.conseil.sorties.i1.sortie, 'deplacer');
  assert.deepEqual(E.ordreDeParole(s, 'bilan'), ['thomas', 'samia', 'noe', 'ines']);
  assert.deepEqual(E.ordreDeParole(s, 'mercis'), ['samia', 'noe', 'ines', 'thomas']);
  assert.deepEqual(E.ordreDeParole(s, 'besoins'), ['noe', 'ines', 'thomas', 'samia']);
  s = E.etatAuPas(17);
  assert.deepEqual([s.conseil.defiConstate.tenu, s.conseil.defiConstate.compteur], [true, 5]);
  s = E.etatAuPas(18);
  const r1 = s.charte.regles[0];
  assert.deepEqual([r1.id, r1.statut, r1.numero, E.dateDeRevue(s, r1), r1.pouces], ['r1', 'essai', null, '2027-01-24', { thomas: 'leve', samia: 'leve', noe: 'leve', ines: 'plat' }]);
  assert.deepEqual([charte(s), boite(s), E.trouver(s.boite, 'b4').statut], ['6·1·0', 1, 'traite']);
  s = E.etatAuPas(19);
  assert.equal(s.conseil.defiSuivant.id, 'd04');
  assert.deepEqual([s.conseil.sorties.i1.jours.length, s.conseil.sorties.i1.seuil], [6, 5]);
  s = E.etatAuPas(20);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s), s.conseil], [1, 2, 'noe ines samia thomas', null]);
  assert.equal(lignes(s), 'T 0/7·6 · S 0/4·3 · I 0/6·5 · N 0/4·3');
  assert.equal(eng(s, 'i1').jours.indexOf('mercredi'), -1, 'la ligne d\'Inès n\'a plus de mercredi');
  assert.deepEqual([defi(s), s.defi.mode, s.defi.titre, boite(s), E.joursAvantConseil(s), charte(s), s.grandLivre.length], ['d04 0/4', 'etapes', 'Fabriquer la planche-chantier', 1, 7, '6·1·0', 2]);
  const p = s.grandLivre[1];
  assert.deepEqual([p.genre, p.conseil, p.format, p.dureeMin, p.heureFin, p.tempsDoux], ['conseil', 1, 'ordinaire', 26, '18 h 26', { jeu: 'bataille corse', minutes: 20 }]);
  assert.deepEqual(p.roles, { presidence: 'thomas', temps: 'noe', scribe: 'ines', hote: 'samia' });
  assert.deepEqual(p.verdicts.find((v) => v.membre === 'ines'), { membre: 'ines', engagement: 'i1', phrase: 'Quand le dîner est fini, alors je débarrasse et j\'essuie la table.', mode: 'compte', encoches: 6, occasions: 7, seuil: 7, repere: 'a_moitie', verdict: 'a_moitie', sortie: 'deplacer', reformule: false, acquis: null });
  assert.deepEqual(p.signatures, ['thomas', 'samia', 'noe', 'ines']);
  assert.deepEqual(s.guetteurs, { thomas: 'samia', samia: 'noe', noe: 'ines', ines: 'thomas' });
  assert.equal(E.chargeHebdo(s, 'ines'), 30, 'Inès, semaine 2 : 5 × 6 = 30 min');
  assert.deepEqual(E.pointure(10), { parJour: 10, parSemaine: 70 });
  assert.deepEqual(E.pointure(7), { parJour: 7, parSemaine: 49 });
});

test('6e. la chronique, pas 21 à 35 (dossier 7.2)', () => {
  let s = E.etatAuPas(21);
  assert.deepEqual([s.conseil.numero, s.conseil.copilote, s.conseil.roles.presidence, E.aideAuPresident(s)], [2, 'thomas', 'noe', 'texte']);
  assert.deepEqual([lignes(s), defi(s), boite(s)], ['T 6/7·6 · S 3/4·3 · I 5/6·5 · N 3/4·3', 'd04 4/4 tenu', 1]);
  s = E.etatAuPas(22);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s)], [3, 4, 'samia thomas noe ines']);
  assert.deepEqual([lignes(s), defi(s), boite(s), charte(s)], ['T 0/7·6 · S 0/4·3 · I 0/6·5 · N 0/4·3', 'd03 0/4', 0, '6·2·1']);
  assert.deepEqual(tenus(s), { t1: 2, s1: 2, i1: 2, n1: 2 });
  assert.deepEqual(s.charte.regles.map((r) => [r.id, r.statut, r.numero]), [['r1', 'adoptee', 1], ['r2', 'essai', null]]);
  assert.match(s.charte.regles[0].texte, /câbles de Papa compris\.$/);
  assert.deepEqual(s.charte.questionsAuSocle.map((q) => [q.id, q.auteur, q.reponse]), [['q1', 'noe', null]]);
  assert.equal(s.grandLivre[2].dureeMin, 22, 'conseil n° 2 : levé en vingt-deux minutes');
  assert.equal(s.grandLivre[2].defi.nonConstate, true, 'Noé oublie le temps du Défi');
  assert.deepEqual(s.charte.usagesDuSocle.map((u) => [u.conseil, u.socle, u.par, u.idee]), [[2, 'k6', 'samia', 'Un film tous les soirs, comme ça chacun choisit']]);
  s = E.etatAuPas(24);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s)], [6, 7, 'ines samia thomas noe']);
  assert.deepEqual([lignes(s), defi(s), boite(s), charte(s), E.acquis(s).length], ['T 2/7·6 + 2/3·3 · S ress. · I 3/6·4 · N 2/5·3', 'd06 4/6', 3, '6·3·2', 2]);
  assert.equal(E.sujetsDe(s, 'ines').length, 3, '« 3 sujets sur 3 » pour Inès');
  s = E.etatAuPas(25);
  assert.deepEqual([s.conseil.numero, s.conseil.format, s.conseil.formatOuvert, s.conseil.tempsListe, s.conseil.partis, s.conseil.ordreDuJour, boite(s)],
    [7, 'minimal', 'ordinaire', ['ouverture', 'mercis', 'bilan', 'engagements'], ['noe'], [], 3]);
  s = E.etatAuPas(26);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s), E.synthese(s).minimaux], [8, 9, 'thomas noe ines samia', 1]);
  assert.deepEqual([lignes(s), defi(s), boite(s), charte(s)], ['T 0/7·5 + 0/3·3 · S ress. · I 0/6·4 · N 0/5·3', 'd08 0/4', 0, '6·4·2']);
  assert.deepEqual([eng(s, 't1').statut, eng(s, 't1b').issuDe, eng(s, 't1b').allie.membre, eng(s, 't1b').tenus], ['reformule', 't1', 'noe', 0]);
  const r4 = E.trouver(s.charte.regles, 'r4');
  assert.deepEqual([r4.statut, E.dateDeRevue(s, r4)], ['essai', '2027-03-14']);
  assert.deepEqual(s.membres.map((m) => m.presidences), [2, 2, 2, 2], 'chacun a présidé deux fois');
  assert.deepEqual(s.boite.filter((b) => ['b7', 'b8', 'b9'].includes(b.id)).map((b) => b.statut), ['retire', 'retire', 'retire']);
  const c7 = s.grandLivre.find((p) => p.conseil === 7);
  assert.deepEqual([c7.format, c7.verdicts.find((v) => v.engagement === 'n2').verdict, c7.signatures.length, c7.tempsDoux], ['minimal', 'non_dit', 3, null]);
  s = E.etatAuPas(27);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s)], [10, 11, 'ines samia thomas noe']);
  assert.deepEqual([lignes(s), boite(s), charte(s), E.acquis(s).length], ['T 0/7·5 + 0/3·3 · S ress. · I ress. · N 0/5·3 + 0/4·3', 0, '6·4·2', 3]);
  assert.ok(s.charte.regles.every((r) => r.statut === 'adoptee'), 'toutes adoptées');
  assert.match(eng(s, 'i2').alors, /une fois par jour$/);
  assert.equal(eng(s, 'i2').derniereSortie, 'reduire');
  s = E.etatAuPas(29);
  assert.deepEqual([s.effacement.etape, s.conseil.numero, s.conseil.mode, s.conseil.roles.presidence, s.conseil.copilote, E.aideAuPresident(s)], ['retournee', 14, 'retournee', 'noe', null, 'titres']);
  assert.deepEqual([lignes(s), defi(s), boite(s)], ['T phrase + phrase · S ress. · I ress. · N 4/5·3 + 2/4·3', 'd12 4/5', 1]);
  s = E.etatAuPas(30);
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s)], [18, 23, 'ines samia thomas noe']);
  assert.deepEqual([lignes(s).split(' · ')[3], E.acquis(s).length, charte(s), boite(s)], ['N 0/4·3 + 0/4·3', 4, '6·5·3', 0]);
  assert.deepEqual(E.engagementsDe(s, 'noe').map((e) => e.id), ['n3', 'n4']);
  assert.deepEqual(E.synthese(s), { tenus: 18, minimaux: 1, grands: 1, vacances: 2, sautes: 2, horsEcran: 0 });
  s = E.etatAuPas(31);
  assert.deepEqual([s.conseilsTenus, s.semaine, E.synthese(s).minimaux, lignes(s).split(' · ')[3], defi(s), boite(s), E.joursAvantConseil(s)], [19, 24, 2, 'N 2/4·3 + 1/4·3', 'd02 0/3', 0, 5]);
  /* Le geste d'Inès (la poésie) ne laisse aucune trace : rien dans le journal ne le porte. */
  const avant = E.etatAuPas(30).journal.length;
  assert.ok(s.journal.slice(avant).every((ev) => ev.membre !== 'ines' || ev.type !== 'encoche_marquer'));
  assert.equal(JSON.stringify(s).includes('poésie'), false, 'aucune trace du geste d\'Inès dans l\'état');
  s = E.etatAuPas(32);
  assert.deepEqual([s.conseilsTenus, s.semaine, boite(s)], [20, 25, 0]);
  const c20 = s.grandLivre.find((p) => p.conseil === 20);
  assert.deepEqual([c20.merci.de, c20.merci.pour], ['noe', 'ines']);
  assert.match(c20.merci.texte, /poésie/);
  assert.deepEqual(c20.verdicts.find((v) => v.engagement === 'n4'), { membre: 'noe', engagement: 'n4', phrase: 'Quand quelqu\'un cuisine, alors je fais mes devoirs à la table de la cuisine.', mode: 'compte', encoches: 3, occasions: 4, seuil: 3, repere: 'tenu', verdict: 'tenu', sortie: null, reformule: false, acquis: null });
  assert.equal(s.boite.some((b) => b.type === 'merci'), false, 'les mercis lus sont effacés');
  s = E.etatAuPas(34);
  assert.deepEqual([s.effacement.etape, s.conseilsTenus, s.grandLivre.length, s.grandLivre[27].genre, E.joursAvantConseil(s), s.defi, E.engagementsDe(s, 'noe').length], ['cahier', 23, 28, 'photo', 7, null, 0]);
});

test('6f. états de saut : mois 1, 3, 6 et 12 (dossier 8)', () => {
  /* Mois 1 — pas 23 */
  let s = E.etatAuPas(23);
  assert.deepEqual([s.date, s.semaine, s.conseilsTenus, E.synthese(s).tenus], ['2027-02-07', 6, 5, 5]);
  assert.equal(s.effacement.etape, 'regime');
  assert.equal(E.aideAuPresident(s), 'texte');
  assert.deepEqual(s.membres.map((m) => m.presidences), [2, 1, 1, 1]);
  assert.equal(roles(s), 'noe ines samia thomas');
  assert.equal(lignes(s), 'T 0/7·6 + 0/3·3 · S 0/4·3 · I 0/6·5 · N 0/5·3');
  assert.deepEqual(tenus(s), { t1: 3, t2: 0, s1: 3, i1: 2, n2: 0 });
  assert.deepEqual(E.acquis(s).map((e) => [e.id, e.titre, e.acquisAuConseil, e.questionAuConseil]), [['n1', 'Le manteau de Noé', 5, 9]]);
  assert.deepEqual([defi(s), boite(s), charte(s)], ['d07 0/3', 0, '6·3·2']);
  assert.deepEqual(s.charte.regles.map((r) => [r.id, r.statut, r.numero]), [['r1', 'adoptee', 1], ['r2', 'adoptee', 2], ['r3', 'essai', null]]);
  assert.equal(E.dateDeRevue(s, s.charte.regles[2]), '2027-02-14');
  assert.deepEqual(s.charte.accords.map((a) => a.id), ['a1', 'a2']);
  assert.deepEqual(s.charte.articlesDesAges.map((g) => g.id), ['g1']);
  assert.ok(s.charte.questionsAuSocle[0].reponse, 'question au Socle répondue');
  assert.deepEqual([E.accordsDe(s, 'ines').length, E.accordsDe(s, 'noe').length], [2, 1]);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 12, samia: 19, ines: 3, noe: 2 });
  assert.ok(s.tempsDoux.includes('Lego à quatre') && !s.tempsDoux.includes('mikado'));
  assert.equal(s.saison.projet, null);
  assert.deepEqual([s.grandLivre.length, pages(s, 'fondateur'), pages(s, 'conseil'), pages(s, 'acquis')], [7, 1, 5, 1]);
  assert.equal(E.maxEngagements(s), 2, 'un second engagement est possible');
  /* Mois 3 — pas 28 */
  s = E.etatAuPas(28);
  assert.deepEqual([s.date, s.semaine, s.conseilsTenus], ['2027-04-04', 14, 13]);
  assert.deepEqual(E.synthese(s), { tenus: 13, minimaux: 1, grands: 1, vacances: 0, sautes: 0, horsEcran: 0 });
  assert.deepEqual([s.effacement.etape, s.effacement.etapeProposee, E.aideAuPresident(s)], ['regime', 'retournee', 'titres']);
  assert.deepEqual(s.membres.map((m) => m.presidences), [4, 3, 3, 3]);
  assert.equal(roles(s), 'noe ines samia thomas');
  assert.equal(lignes(s), 'T 0/7·5 + 0/3·3 · S ress. · I ress. · N 0/5·3 + 0/4·3');
  assert.deepEqual(tenus(s), { t1b: 2, t2: 2, s2: 3, i2: 1, n2: 3, n3: 2 });
  assert.equal(eng(s, 't1b').allie.membre, 'noe');
  assert.deepEqual(E.acquis(s).map((e) => [e.titre, e.acquisAuConseil]), [['Le thé de Samia', 6], ['La table d\'Inès', 10], ['Le manteau de Noé', 5]]);
  assert.deepEqual([defi(s), boite(s), charte(s)], ['d12 0/5', 0, '6·5·2']);
  assert.deepEqual(s.charte.regles.map((r) => [r.id, r.statut, r.numero]), [['r1', 'adoptee', 1], ['r2', 'adoptee', 2], ['r3', 'adoptee', 3], ['r4', 'adoptee', 4], ['r5', 'adoptee', 5]]);
  assert.deepEqual(s.charte.articlesDesAges.map((g) => g.id), ['g1', 'g2']);
  assert.deepEqual([E.accordsDe(s, 'ines').length, E.accordsDe(s, 'noe').length], [2, 1]);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 13, samia: 14, ines: 5, noe: 4 });
  assert.equal(s.saison.projet, 'un week-end à chercher des fossiles');
  assert.deepEqual([s.grandLivre.length, pages(s, 'fondateur'), pages(s, 'conseil'), pages(s, 'acquis')], [17, 1, 13, 3]);
  const gc = s.grandLivre.find((p) => p.conseil === 13);
  assert.deepEqual([gc.format, gc.dureeMin, gc.grand.inventaire.premier, gc.grand.inventaire.apres], ['grand', 45, { thomas: 12, samia: 19, ines: 4, noe: 1 }, { thomas: 13, samia: 14, ines: 5, noe: 4 }]);
  assert.deepEqual(gc.grand.charte, { socle: 6, regles: 5, accords: 2, acquis: 3 });
  assert.equal(Object.keys(gc.grand.fiertes).length, 4);
  /* Mois 6 — pas 33 */
  s = E.etatAuPas(33);
  assert.deepEqual([s.date, s.semaine, s.conseilsTenus], ['2027-07-04', 27, 22]);
  assert.deepEqual(E.synthese(s), { tenus: 22, minimaux: 2, grands: 2, vacances: 2, sautes: 2, horsEcran: 0 });
  assert.deepEqual([s.effacement.etape, s.effacement.etapeProposee], ['retournee', 'cahier']);
  assert.deepEqual(s.membres.map((m) => m.presidences), [6, 5, 5, 6]);
  assert.equal(roles(s), 'ines samia thomas noe');
  assert.equal(lignes(s), 'T phrase + phrase · S ress. · I ress. + phrase · N 0/4·3 + 0/4·3');
  assert.deepEqual(tenus(s), { t1b: 3, t2: 3, s2: 3, i2: 3, i4: 3, n3: 3, n4: 3 });
  assert.deepEqual([eng(s, 't1b').seuil, eng(s, 's2').allie.membre], [4, 'ines']);
  assert.deepEqual(s.membres.map((m) => m.gardeSesEncoches), [false, false, false, true], 'seul Noé garde ses encoches');
  assert.deepEqual(E.acquis(s).map((e) => e.titre).sort(), ['La table d\'Inès', 'Le manteau de Noé', 'Le thé de Samia', 'Les couverts de Noé']);
  assert.ok(E.acquis(s).every((e) => e.confirmation && e.confirmation.reponse === 'oui'), '« Ça tient toujours ? » : oui, quatre fois');
  assert.deepEqual([defi(s), s.defi.mode, boite(s), charte(s)], ['d16 0/5', 'etapes', 0, '6·5·3']);
  assert.deepEqual(s.charte.articlesDesAges.map((g) => g.id), ['g1', 'g2', 'g3']);
  assert.deepEqual([E.accordsDe(s, 'ines').length, E.accordsDe(s, 'noe').length], [3, 1]);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 14, samia: 13, ines: 5, noe: 4 });
  assert.equal(s.saison.projet, 'la voie verte à vélo');
  assert.deepEqual([s.grandLivre.length, pages(s, 'fondateur'), pages(s, 'conseil'), pages(s, 'acquis')], [27, 1, 22, 4]);
  /* Mois 12 — pas 35 */
  s = E.etatAuPas(35);
  assert.deepEqual([s.date, s.semaine, s.conseilsTenus], ['2028-01-02', 53, 31]);
  assert.deepEqual(E.synthese(s), { tenus: 31, minimaux: 2, grands: 4, vacances: 6, sautes: 3, horsEcran: 12 });
  assert.equal(s.dimanches.length, 52);
  assert.equal(s.effacement.etape, 'memoire');
  assert.equal(lignes(s), 'T — · S — · I — · N —');
  assert.deepEqual([E.acquis(s).length, s.defi, charte(s), s.guetteurs], [4, null, '6·5·3', {}]);
  assert.deepEqual([E.accordsDe(s, 'ines').length, E.accordsDe(s, 'noe').length], [3, 1]);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 13, samia: 12, ines: 6, noe: 5 });
  assert.equal(s.saison.projet, 'relire le Grand Livre imprimé');
  assert.deepEqual([s.grandLivre.length, pages(s, 'fondateur'), pages(s, 'conseil'), pages(s, 'photo'), pages(s, 'acquis')], [36, 1, 24, 7, 4]);
  assert.equal(s.grandLivre.filter((p) => p.genre === 'conseil' && p.format === 'grand').length, 4, 'dont quatre Grands Conseils, deux après le mois 6');
  assert.equal(s.effacement.livreCommande, true);
  assert.match(refusDe(s, { type: 'boite_deposer', auteur: 'ines', papier: 'probleme', texte: 'Il se passe que…' }), /La Boîte est en carton/);
  assert.match(refusDe(s, { type: 'conseil_ouvrir', format: 'ordinaire' }), /ne se rouvre que pour le Grand Conseil/);
  const invC30 = s.grandLivre.find((p) => p.conseil === 30).grand.inventaire.apres;
  assert.deepEqual(invC30, { thomas: 13, samia: 13, ines: 5, noe: 5 });
});

/* ---------------------------------------------------------------------- */
test('7. refus : un refus ne change pas l\'état', () => {
  let s = E.etatAuPas(11);
  assert.equal(refusDe(s, { type: 'encoche_marquer', membre: 'ines', engagement: 'i1', marque: 'fait', date: '2027-01-06' }), 'Une encoche, c\'est quand c\'est fait.');
  assert.equal(refusDe(s, { type: 'encoche_marquer', membre: 'samia', engagement: 'n1', marque: 'fait' }), 'Personne ne touche la page d\'un autre.');
  s = E.etatAuPas(10);
  assert.equal(refusDe(s, { type: 'encoche_marquer', membre: 'samia', engagement: 's1', marque: 'fait' }), 'Pas d\'occasion prévue aujourd\'hui.', 'R3 : le mercredi n\'est pas un jour de Samia');
  assert.equal(refusDe(s, { type: 'defi_avancer', par: 'noe' }), 'Le Défi a déjà avancé aujourd\'hui.');
  /* R5 : quatrième sujet */
  s = E.etatAuPas(24);
  assert.equal(refusDe(s, { type: 'boite_deposer', auteur: 'ines', papier: 'probleme', texte: 'Il se passe que la porte claque.' }), 'Tu as déjà trois sujets dans la Boîte. Retires-en un, ou attends le conseil.');
  assert.equal(E.appliquer(s, { type: 'boite_deposer', auteur: 'ines', papier: 'merci', pour: 'noe', texte: 'Merci pour le fou rire.' }).refus, null, 'les mercis ne sont pas comptés');
  /* R6 : seulement une fois r4 en vigueur */
  const sujet = { type: 'boite_deposer', auteur: 'ines', papier: 'probleme', texte: 'Il se passe que quelqu\'un chante.', concerne: ['noe'] };
  assert.equal(E.appliquer(E.etatAuPas(20), sujet).refus, null, 'avant r4 : accepté');
  s = E.etatAuPas(27);
  assert.equal(refusDe(s, sujet), 'Avant de le déposer, parle-lui-en une fois. C\'est notre règle.');
  assert.equal(E.appliquer(s, Object.assign({ aParleAvant: true }, sujet)).refus, null);
  /* R7 */
  assert.equal(refusDe(s, { type: 'boite_deposer', auteur: 'ines', papier: 'merci', pour: 'ines', texte: 'Merci à moi.' }), 'Un merci s\'adresse à quelqu\'un d\'autre.');
  /* R8 */
  assert.equal(refusDe(E.etatAuPas(14), { type: 'conseil_ouvrir', format: 'ordinaire' }), 'Le conseil est déjà ouvert.');
  let seul = jouer(E.etatAuPas(6), ['samia', 'ines', 'noe'].map((m) => ({ type: 'presence_declarer', membre: m, du: '2027-01-03', au: '2027-01-05' })));
  assert.equal(refusDe(seul, { type: 'conseil_ouvrir', format: 'minimal' }), 'Il faut être au moins deux pour tenir conseil.');
  /* R10 : clôture sans sortie après un « pas tenu », puis sans signature */
  s = jouer(E.etatAuPas(15), [{ type: 'conseil_avancer' },
    { type: 'verdict_prononcer', membre: 'thomas', engagement: 't1', verdict: 'pas_tenu' },
    { type: 'verdict_prononcer', membre: 'samia', engagement: 's1', verdict: 'tenu' },
    { type: 'verdict_prononcer', membre: 'noe', engagement: 'n1', verdict: 'tenu' },
    { type: 'verdict_prononcer', membre: 'ines', engagement: 'i1', verdict: 'a_moitie' },
    { type: 'conseil_avancer' }, { type: 'conseil_avancer' }, { type: 'conseil_avancer' }]);
  assert.equal(E.tempsCourant(s), 'engagements');
  assert.equal(refusDe(s, { type: 'conseil_avancer' }), 'Il manque une sortie pour l\'engagement de Thomas.');
  assert.equal(refusDe(s, { type: 'sortie_choisir', engagement: 't1', sortie: 'garder' }), 'Après un « pas tenu », on choisit une sortie : réduire, déplacer ou demander un allié.');
  assert.equal(refusDe(s, { type: 'sortie_choisir', engagement: 't1', sortie: 'reduire', seuil: 3 }), 'Le seuil va de la moitié des occasions à toutes.');
  s = jouer(s, [{ type: 'sortie_choisir', engagement: 'i1', sortie: 'garder' }, { type: 'sortie_choisir', engagement: 't1', sortie: 'reduire', seuil: 5 }, { type: 'conseil_avancer' }]);
  assert.equal(refusDe(s, { type: 'conseil_clore' }), 'Il manque la signature de Thomas.');
  s = jouer(s, ['thomas', 'samia', 'noe'].map((m) => ({ type: 'signer', membre: m })));
  assert.equal(refusDe(s, { type: 'conseil_clore' }), 'Il manque la signature d\'Inès.');
  s = jouer(s, [{ type: 'signer', membre: 'ines' }, { type: 'conseil_clore' }]);
  assert.equal(eng(s, 't1').seuil, 5, 'la sortie s\'applique à la ligne de la semaine suivante');
  assert.equal(eng(s, 'i1').seuil, 7, '« garder tel quel » après un « à moitié »');
  /* R11 : treizième règle */
  s = E.clone(E.etatDuPasAvant(18, 'regle_essayer'));
  const modele = E.etatAuPas(18).charte.regles[0];
  for (let i = 1; i <= 12; i++) s.charte.regles.push(Object.assign({}, modele, { id: 'x' + i }));
  assert.equal(refusDe(s, { type: 'regle_essayer', texte: 'Une treizième règle.' }), 'La charte a déjà douze règles : pour ajouter, on retire.');
  /* R12 : quatrième accord */
  s = jouer(E.etatAuPas(32), [{ type: 'aller_au', date: '2027-06-27' }, { type: 'conseil_ouvrir', format: 'ordinaire' }, { type: 'conseil_avancer' }]);
  assert.equal(refusDe(s, { type: 'accord_conclure', enfants: ['ines'], droit: 'cuisiner le dîner une fois par mois', responsabilite: 'cuisine rangée', signe: 'le plan de travail est propre' }), 'Inès a déjà trois accords : pour ajouter, on retire.');
  /* R13 : second engagement avant le conseil de la semaine 4 */
  s = jouer(E.etatAuPas(18), [{ type: 'tic', secondes: 480 }, { type: 'conseil_avancer' }]);
  const second = { type: 'engagement_formuler', membre: 'noe', quand: 'le minuteur de 19 h sonne', alors: 'je prépare mon cartable', famille: 'moi', nature: 'RI', mode: 'compte', jours: ['lundi', 'mardi'], seuil: 1 };
  assert.equal(refusDe(s, second), 'Un seul engagement pour l\'instant. Le deuxième viendra après quatre semaines.');
  assert.equal(E.maxEngagements(E.etatAuPas(14)), 1);
  s = jouer(E.etatAuPas(22), [{ type: 'aller_au', date: '2027-01-31' }, { type: 'conseil_ouvrir', format: 'ordinaire' }]);
  assert.equal(E.maxEngagements(s), 2, 'au conseil de la semaine 4, deux engagements');
  assert.equal(E.appliquer(s, second).refus, null);
  /* R14 */
  const moi = { type: 'engagement_formuler', membre: 'samia', quand: 'je me lève', alors: 'je marche dix minutes', famille: 'moi', nature: 'RI', mode: 'ressenti' };
  assert.equal(refusDe(s, moi), 'À deux engagements, un parent en prend un pour nous.');
  /* R15 */
  assert.equal(refusDe(s, Object.assign({}, second, { jours: ['lundi', 'mardi', 'jeudi', 'vendredi'], seuil: 1 })), 'Le seuil va de la moitié des occasions à toutes.');
  assert.equal(refusDe(s, { type: 'engagement_formuler', membre: 'ines', quand: 'mon frère bloque', alors: 'je demande « tu veux un coup de main ? »', famille: 'nous', nature: 'PS', mode: 'compte', jours: ['lundi'], seuil: 1 }), 'L\'entraide se juge au ressenti, sans encoche.');
  /* Hors conseil */
  assert.equal(refusDe(E.etatAuPas(6), second), 'Un engagement se formule au conseil.');
  /* R9 : conseil éclair */
  s = E.etatAuPas(12);
  assert.equal(refusDe(s, { type: 'conseil_ouvrir', format: 'eclair', minutesApresLesFaits: 20 }), 'Pas à chaud : attendez une heure.');
  s = jouer(s, [{ type: 'conseil_ouvrir', format: 'eclair', minutesApresLesFaits: 90 }]);
  assert.deepEqual([s.conseil.numero, s.conseil.tempsListe, s.conseil.ordreDuJour], [null, ['ouverture', 'sujets', 'cloture'], ['b1']]);
  s = jouer(s, [{ type: 'bougie_allumer' }, { type: 'conseil_avancer' }, { type: 'decision_noter', sujet: 'b1', texte: 'Les Lego restent du côté de Noé jusqu\'à dimanche.' }, { type: 'conseil_avancer' }]
    .concat(ORDRE.map((m) => ({ type: 'signer', membre: m })), [{ type: 'conseil_clore' }]));
  assert.deepEqual([s.conseilsTenus, s.semaine, s.eclairCetteSemaine, s.grandLivre.length, s.conseilsASujets], [0, 1, true, 2, 1]);
  assert.equal(refusDe(s, { type: 'conseil_ouvrir', format: 'eclair', minutesApresLesFaits: 90 }), 'Un conseil éclair par semaine.');
});

test('8. le verdict est prononcé, jamais calculé', () => {
  let s = jouer(E.etatAuPas(15), [{ type: 'conseil_avancer' }]);
  assert.equal(E.ligne(s, eng(s, 't1')).repere, 'tenu');
  s = jouer(s, [{ type: 'verdict_prononcer', membre: 'thomas', engagement: 't1', verdict: 'a_moitie' }]);
  assert.deepEqual([s.conseil.verdicts.t1, s.conseil.reperes.t1, eng(s, 't1').tenus], ['a_moitie', 'tenu', 0]);
  assert.equal(refusDe(s, { type: 'verdict_prononcer', membre: 'samia', engagement: 'n1', verdict: 'tenu' }), 'Le verdict, c\'est le sien : personne ne le prononce pour un autre.');
  assert.equal(refusDe(s, { type: 'verdict_prononcer', membre: 'thomas', engagement: 't1', verdict: 'tenu' }), 'Ce verdict est déjà prononcé.');
  assert.equal(refusDe(s, { type: 'conseil_avancer' }), 'Il manque le verdict de Samia.');
  s = jouer(s, [{ type: 'verdict_prononcer', membre: 'samia', engagement: 's1', verdict: 'tenu' }, { type: 'verdict_prononcer', membre: 'noe', engagement: 'n1', verdict: 'pas_tenu' },
    { type: 'verdict_prononcer', membre: 'ines', engagement: 'i1', verdict: 'tenu' }, { type: 'sortie_choisir', engagement: 'n1', sortie: 'allie', allie: { membre: 'thomas', forme: 'il montre le dessin du doigt' } },
    { type: 'conseil_avancer' }, { type: 'conseil_avancer' }, { type: 'conseil_avancer' }, { type: 'conseil_avancer' }]
    .concat(ORDRE.map((m) => ({ type: 'signer', membre: m })), [{ type: 'conseil_clore' }]));
  const h = eng(s, 't1').historique[0];
  assert.deepEqual([h.encoches, h.seuil, h.repere, h.verdict], [6, 6, 'tenu', 'a_moitie'], 'archivé tel que prononcé');
  assert.deepEqual([eng(s, 'i1').historique[0].repere, eng(s, 'i1').historique[0].verdict, eng(s, 'i1').tenus], ['a_moitie', 'tenu', 1]);
  assert.deepEqual(eng(s, 'n1').allie, { membre: 'thomas', forme: 'il montre le dessin du doigt' });
  assert.equal(s.defi, null, 'aucun Défi choisi : pas de Défi cette semaine');
  assert.equal(Object.keys(s.guetteurs).length, 4, 'Guetteurs tirés d\'office à la clôture');
});

test('9. l\'acquis : au quatrième « tenu », jamais avant', () => {
  assert.deepEqual(E.etatAuPas(23).engagements.find((e) => e.id === 'n1').historique.map((h) => h.verdict), ['tenu', 'tenu', 'a_moitie', 'tenu', 'tenu'], 'un « à moitié » intercalé ne remet rien à zéro');
  assert.equal(eng(E.etatAuPas(22), 'n1').tenus, 2);
  let s = jouer(E.etatAuPas(22), [{ type: 'semaine_vivre', fiche: 'S4' }, { type: 'conseil_ouvrir', format: 'ordinaire' }, { type: 'bougie_allumer' }, { type: 'conseil_avancer' },
    { type: 'merci_garder', aucun: true }, { type: 'conseil_avancer' }, { type: 'verdict_prononcer', membre: 'noe', engagement: 'n1', verdict: 'tenu' }]);
  assert.equal(eng(s, 'n1').tenus, 3);
  assert.equal(refusDe(s, { type: 'acquis_declarer', engagement: 'n1', titre: 'Trop tôt' }), 'Un acquis se déclare au quatrième « tenu ».');
  /* Thomas : la reformulation remet le compteur à zéro. */
  const avant = E.etatAuPas(25), apres = E.etatAuPas(26);
  assert.equal(eng(avant, 't1').tenus, 3);
  assert.deepEqual(eng(apres, 't1').historique.slice(-2).map((h) => h.verdict), ['pas_tenu', 'pas_tenu']);
  assert.deepEqual([eng(apres, 't1b').tenus, eng(apres, 't1b').seuil, eng(apres, 't1b').jours.length], [0, 5, 7]);
  assert.equal(E.acquis(E.etatAuPas(33)).some((e) => e.membre === 'thomas'), false, 'Thomas n\'a toujours pas d\'acquis');
  /* « Ça tient toujours ? » : une fois, quatre conseils plus tard. */
  s = jouer(E.etatAuPas(26), [{ type: 'semaine_vivre', fiche: 'S9' }, { type: 'conseil_ouvrir', format: 'ordinaire' }]);
  assert.deepEqual(E.confirmationsDues(s).map((e) => e.id), ['n1']);
  assert.deepEqual(E.confirmationsDues(E.etatAuPas(27)).map((e) => e.id), [], 'posée une seule fois');
});

test('10. l\'accord écrans : le dépassement se rend minute pour minute', () => {
  assert.deepEqual(E.sessionEcran({ dette: 0 }, { dureeMin: 45 }, 70), { permise: 45, depassement: 25, dette: 25 });
  assert.deepEqual(E.sessionEcran({ dette: 25 }, { dureeMin: 45 }, 20), { permise: 20, depassement: 0, dette: 0 });
  let s = E.etatAuPas(23);
  s = jouer(s, [{ type: 'aller_au', date: '2027-02-10' }]);
  assert.equal(refusDe(s, { type: 'ecran_session', accord: 'a2', enfant: 'ines', minutes: 45 }), 'Les écrans, c\'est le week-end : c\'est au Socle.');
  s = jouer(s, [{ type: 'aller_au', date: '2027-02-13' }, { type: 'ecran_session', accord: 'a2', enfant: 'ines', minutes: 55 }]);
  const a2 = (x) => E.trouver(x.charte.accords, 'a2').etats;
  assert.deepEqual(a2(s).ines, { statut: 'actif', dette: 10, depassements: 1, sessions: 1 });
  assert.equal(E.sessionEcran(a2(s).ines, s.charte.cadreEcrans, 0).permise, 35, 'session suivante permise : 35 minutes');
  assert.deepEqual(a2(s).noe, { statut: 'actif', dette: 0, depassements: 0, sessions: 0 }, 'la dette d\'un enfant ne touche pas l\'autre');
  s = jouer(s, [{ type: 'ecran_session', accord: 'a2', enfant: 'ines', minutes: 40 }]);
  assert.deepEqual(a2(s).ines, { statut: 'revision', dette: 5, depassements: 2, sessions: 2 });
  assert.equal(s.charte.cadreEcrans.defautMin, 30, 'en révision : cadre de 30 minutes');
  assert.equal(refusDe(s, { type: 'ecran_session', accord: 'a2', enfant: 'ines', minutes: 10 }), 'Ton accord est en révision : cadre du Socle jusqu\'au conseil.');
  s = jouer(s, [{ type: 'ecran_session', accord: 'a2', enfant: 'noe', minutes: 45 }, { type: 'ecran_session', accord: 'a2', enfant: 'noe', minutes: 45 }]);
  assert.equal(refusDe(s, { type: 'ecran_session', accord: 'a2', enfant: 'noe', minutes: 45 }), 'Deux sessions par week-end : c\'est le plafond du Socle.');
  s = jouer(s, [{ type: 'accord_suspendre', accord: 'a1', enfant: 'ines', par: 'thomas' }]);
  assert.equal(E.trouver(s.charte.accords, 'a1').etats.ines.statut, 'suspendu');
});

test('11. la carte Fantaisie : conseils n° 4, 9, 14 et 18, jamais au minimal ni au Grand Conseil', () => {
  const avec = E.etatAuPas(35).grandLivre.filter((p) => p.fantaisie).map((p) => [p.conseil, p.fantaisie]);
  assert.deepEqual(avec, [[4, 'f01'], [9, 'f06'], [14, 'f02'], [18, 'f11']]);
  /* Due exactement à ces conseils : on l'observe à l'ouverture de chaque conseil de la chronique. */
  const dues = [];
  let s = E.etatAuPas(20);
  for (let n = 2; n <= 26; n++) {
    const f = D.CHRONIQUE['S' + n];
    if (f.genre !== 'conseil') { s = jouer(s, [{ type: 'semaine_resumer', fiche: f.id }]); continue; }
    if (n === 14) s = jouer(s, [{ type: 'etape_passer', etape: 'retournee' }]);
    s = jouer(s, [{ type: 'semaine_vivre', fiche: f.id }]);
    if (E.fantaisieDue(Object.assign({}, s, { conseil: { format: f.format } }))) dues.push(f.conseil);
    s = jouer(s, [{ type: 'conseil_resumer', fiche: f.id }]);
  }
  assert.deepEqual(dues, [4, 9, 14, 18]);
  assert.match(refusDe(E.etatAuPas(14), { type: 'carte_fantaisie_retourner', carte: 'f01' }), /Pas de carte Fantaisie/);
});

test('12. la chronique après la semaine 26', () => {
  const s = E.etatAuPas(33), y = E.synthese(s);
  assert.deepEqual([y.tenus, y.minimaux, y.vacances, y.sautes], [22, 2, 2, 2]);
  assert.ok(s.engagements.filter((e) => e.statut === 'actif').every((e) => e.tenus === 3), '« tenus » = 3 pour chaque engagement actif');
  assert.equal(E.acquis(s).length, 4);
  assert.deepEqual(E.comptesInventaire(s), { thomas: 14, samia: 13, ines: 5, noe: 4 });
  /* Les présidences suivent la Roue des seuls conseils tenus : Inès préside le 7e, Samia le 8e. */
  const pres = s.grandLivre.filter((p) => p.genre === 'conseil').map((p) => p.roles.presidence);
  assert.deepEqual(pres.slice(0, 8), ['thomas', 'noe', 'ines', 'samia', 'thomas', 'noe', 'ines', 'samia']);
  /* Verdicts de la fiche : chaque verdict compté est égal à son repère. */
  s.grandLivre.filter((p) => p.genre === 'conseil').forEach((p) => p.verdicts.forEach((v) => {
    if (v.mode === 'compte' && v.verdict !== 'non_dit') assert.equal(v.verdict, v.repere, `conseil ${p.conseil}, ${v.engagement}`);
  }));
  /* Temps doux : vingt minutes quand le Défi de la semaine est tenu, dix sinon. */
  s.grandLivre.filter((p) => p.genre === 'conseil' && p.tempsDoux).forEach((p) => {
    assert.equal(p.tempsDoux.minutes, p.defi && p.defi.tenu ? 20 : 10, `conseil ${p.conseil}`);
  });
});

test('13. pureté : ni horloge, ni hasard du système ; le journal redonne l\'état', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'engine.js'), 'utf8');
  assert.equal(/Math\.random|Date\.now|new Date\(\s*\)|localStorage|document\.|window\./.test(src.replace(/typeof window !== 'undefined' \? window : globalThis/g, '')), false);
  [6, 13, 20, 23, 28].forEach((n) => {
    const s = E.etatAuPas(n);
    assert.deepEqual(E.rejouer(E.clone(D.ETAT_AVANT_J0), s.journal).etat, s, `rejouer(journal) redonne l'état du pas ${n}`);
  });
  const s = E.etatAuPas(13), gel = JSON.stringify(s);
  E.appliquer(s, { type: 'jour_passer' }); E.appliquer(s, { type: 'conseil_ouvrir' });
  assert.equal(JSON.stringify(s), gel, 'appliquer ne modifie jamais l\'état reçu');
});

/* ---------------------------------------------------------------------- */
test('règles diverses : Boîte, plafond, vacances, absences, étapes', () => {
  /* Sujet non traité sous trois conseils : « dernier conseil », puis retiré. */
  let s = E.etatAuPas(20);
  assert.equal(E.trouver(s.boite, 'b3').conseilsAttendus, 1);
  assert.deepEqual(E.ordreDuJourPropose(E.etatAuPas(13), 'ordinaire'), ['b1']);
  assert.deepEqual(E.ordreDuJourPropose(E.etatAuPas(13), 'court'), [], 'en court, un seul sujet, de genre demande');
  /* Épingle : une par personne. */
  s = jouer(E.etatAuPas(24), [{ type: 'boite_epingler', id: 'b8', par: 'ines' }, { type: 'boite_epingler', id: 'b9', par: 'ines' }]);
  assert.deepEqual(s.boite.filter((b) => b.prioritaire).map((b) => b.id), ['b9']);
  assert.equal(refusDe(s, { type: 'boite_retirer', id: 'b9', par: 'noe' }), 'Seul son auteur retire un papier de la Boîte.');
  /* Plafond : trente minutes pour un conseil ordinaire → saut à la clôture. */
  let r = E.appliquer(E.etatAuPas(16), { type: 'tic', secondes: 1800 });
  assert.deepEqual([r.effets.map((e) => e.type), E.tempsCourant(r.etat), r.etat.conseil.plafondAtteint], [['plafond'], 'cloture', true]);
  /* Trois dimanches sautés : la question, une seule fois. */
  r = E.appliquer(E.etatAuPas(20), { type: 'aller_au', date: '2027-02-01' });
  assert.deepEqual([r.effets.map((e) => e.type), r.etat.effacement.questionEnAttente, E.synthese(r.etat).sautes, r.etat.semaine], [['question_reprise'], true, 3, 5]);
  assert.deepEqual(eng(r.etat, 't1').historique.slice(-3).map((h) => h.verdict), ['non_dit', 'non_dit', 'non_dit']);
  let q = jouer(r.etat, [{ type: 'reprise_repondre', reponse: 'reprendre' }]);
  r = E.appliquer(q, { type: 'aller_au', date: '2027-02-08' });
  assert.deepEqual(r.effets, [], 'la question n\'est posée qu\'une fois');
  q = jouer(E.appliquer(E.etatAuPas(20), { type: 'aller_au', date: '2027-02-01' }).etat, [{ type: 'reprise_repondre', reponse: 'arreter' }]);
  assert.equal(q.effacement.etape, 'memoire');
  /* Vacances : engagements en sommeil, reprise avec « les nouvelles ». */
  s = jouer(E.etatAuPas(20), [{ type: 'vacances_declarer', jusquAu: '2027-01-24' }]);
  assert.equal(refusDe(s, { type: 'encoche_marquer', membre: 'thomas', engagement: 't1', marque: 'fait' }), 'Le conseil est en vacances : les engagements dorment.');
  s = jouer(s, [{ type: 'aller_au', date: '2027-01-24' }]);
  assert.deepEqual([E.synthese(s).vacances, E.synthese(s).sautes, s.effacement.sautesDeSuite], [1, 0, 0]);
  s = jouer(s, [{ type: 'conseil_ouvrir', format: 'ordinaire' }, { type: 'bougie_allumer' }, { type: 'conseil_avancer' }, { type: 'merci_garder', aucun: true }, { type: 'conseil_avancer' }]);
  assert.equal(s.conseil.reprise, true);
  assert.equal(refusDe(s, { type: 'conseil_avancer' }), 'Il manque les nouvelles de Thomas.');
  /* Absences : l'occasion du jour devient « pas eu l'occasion ». */
  s = jouer(E.etatAuPas(6), [{ type: 'presence_declarer', membre: 'noe', du: '2027-01-04', au: '2027-01-05', motif: 'chez Mamie' }, { type: 'jour_passer' }]);
  let l = E.ligne(s, eng(s, 'n1'));
  assert.deepEqual([l.cases[0].marque, l.occasions, l.seuil], ['pas_occasion', 3, 2]);
  s = jouer(s, [{ type: 'presence_declarer', membre: 'noe', du: '2027-01-05', au: '2027-01-05', present: true }, { type: 'jour_passer' }]);
  assert.equal(E.estAbsent(s, 'noe', '2027-01-05'), false);
  /* Étapes : vers « Cahier », les engagements quittent l'écran ; retour : ils reviennent, lignes neuves. */
  s = jouer(E.etatAuPas(13), [{ type: 'etape_passer', etape: 'cahier' }]);
  assert.deepEqual([E.engagementsDe(s, 'thomas').length, s.defi, s.guetteurs], [0, null, {}]);
  s = jouer(s, [{ type: 'etape_passer', etape: 'regime' }]);
  assert.equal(lignes(s), 'T 0/7·6 · S 0/4·3 · I 0/7·7 · N 0/4·3');
  assert.equal(E.etapeProposee(E.etatAuPas(22)), null, 'après trois conseils, la fenêtre du Régime n\'est pas ouverte');
  /* La pesée : « raison manquante » tant qu'aucun article des âges ne couvre la différence. */
  let p = E.pesee(E.etatAuPas(6), 'ines', 'noe');
  assert.deepEqual(p.colonnes.map((c) => [c.age, c.pointure.parJour, c.pointure.parSemaine]), [[10, 10, 70], [7, 7, 49]]);
  assert.deepEqual(p.differences.map((d) => [d.source, d.raison]), [['k2', null]]);
  p = E.pesee(E.etatAuPas(33), 'ines', 'noe');
  assert.deepEqual(p.differences.map((d) => [d.source, !!d.raison]), [['k2', true], ['a1', true], ['a3', true]]);
  /* Défi : on peut annuler l'avance du jour, pas un Défi tenu. */
  s = jouer(E.etatAuPas(7), [{ type: 'defi_avancer', par: 'noe' }, { type: 'defi_reculer', par: 'noe' }]);
  assert.equal(s.defi.compteur, 1);
  assert.equal(refusDe(E.etatAuPas(13), { type: 'defi_reculer' }), 'Le Défi est tenu : il ne se retire plus.');
  /* Pause : la deuxième de la semaine entre les mêmes. */
  r = E.appliquer(E.etatAuPas(12), { type: 'pause_lancer', par: 'samia', entre: ['noe', 'ines'] });
  assert.deepEqual([r.effets.map((e) => e.type), r.etat.pause.caRevient], [['ca_revient'], true]);
  assert.equal(refusDe(r.etat, { type: 'trois_phrases_dire', membre: 'noe' }), 'Pas encore : le sablier de cinq minutes n\'est pas vide.');
  /* Pouce baissé : il porte une autre proposition, et l'idée n'est pas retenue. */
  s = E.etatDuPasAvant(18, 'pouces_lever');
  const pouces = { thomas: 'leve', samia: 'leve', noe: 'leve', ines: 'baisse' };
  assert.equal(refusDe(s, { type: 'pouces_lever', idee: 2, pouces }), 'Un pouce baissé porte une autre proposition.');
  s = jouer(s, [{ type: 'pouces_lever', idee: 2, pouces, contrePropositions: { ines: 'La planche, mais sur l\'étagère' } }]);
  assert.deepEqual([s.conseil.idees[1].retenue, s.conseil.idees.length], [false, 5]);
  assert.equal(refusDe(s, { type: 'regle_essayer', texte: 'x' }), 'Aucune idée n\'est retenue : il faut un tour de pouces sans pouce baissé.');
  assert.equal(refusDe(s, { type: 'socle_opposer', idee: 1, socle: 'k4', motif: 'x', par: 'ines' }), 'Seul un adulte oppose le Socle.');
});

test('un conseil ordinaire et un conseil minimal se tiennent de bout en bout en mode Libre', () => {
  /* Ordinaire, le dimanche 10 janvier, sans rien emprunter aux macros. */
  let s = jouer(E.etatAuPas(13), [{ type: 'jour_passer' }, { type: 'conseil_ouvrir', format: 'ordinaire' }]);
  assert.equal(refusDe(s, { type: 'conseil_avancer' }), 'La bougie n\'est pas encore allumée : c\'est à Samia.');
  s = jouer(s, [{ type: 'bougie_allumer' }, { type: 'telephones_au_panier' }, { type: 'conseil_avancer' }]);
  assert.equal(refusDe(s, { type: 'conseil_avancer' }), 'Le Scribe n\'a pas encore choisi le merci du Grand Livre.');
  s = jouer(s, E.ordreDeParole(s, 'mercis').map((g) => ({ type: 'merci_reveler', guetteur: g, texte: 'Merci pour mardi.' })).concat([
    { type: 'merci_garder', id: 'm1' }, { type: 'conseil_avancer' }],
    [['thomas', 't1'], ['samia', 's1'], ['noe', 'n1'], ['ines', 'i1']].map((x) => ({ type: 'verdict_prononcer', membre: x[0], engagement: x[1], verdict: 'tenu' })),
    [{ type: 'conseil_avancer' }, { type: 'defi_constater' }, { type: 'conseil_avancer' },
      { type: 'fait_noter', texte: 'Des Lego passent d\'un côté à l\'autre.' }, { type: 'pas_avancer' },
      { type: 'besoin_noter', membre: 'noe', texte: 'Ce qui compte pour moi, c\'est de finir.' }, { type: 'pas_avancer' },
      { type: 'idee_noter', de: 'noe', texte: 'Une ligne de scotch' }, { type: 'idee_noter', de: 'ines', texte: 'Une étagère' }, { type: 'idee_noter', de: 'thomas', texte: 'Une planche' }, { type: 'pas_avancer' },
      { type: 'pouces_lever', idee: 3, pouces: { thomas: 'leve', samia: 'leve', noe: 'leve', ines: 'leve' } }, { type: 'pas_avancer' },
      { type: 'regle_essayer', texte: 'Ce qui est sur la planche reste sept jours.', rappel: 'On montre la planche.', signe: 'aucun Lego sous un pied' },
      { type: 'conseil_avancer' }, { type: 'engagement_garder', engagement: 't1' }, { type: 'engagement_ajuster', engagement: 'i1', seuil: 6 },
      { type: 'engagement_changer', engagement: 'n1', quand: 'je me lève', alors: 'je fais mon lit', famille: 'moi', nature: 'RI', mode: 'compte', jours: ['lundi', 'mardi', 'jeudi', 'vendredi'], seuil: 2 },
      { type: 'defi_proposer', par: 'noe', id: 'd02' }, { type: 'defi_proposer', par: 'ines', texte: 'Trois soirs sans dispute dans la chambre', mode: 'cible', cible: 3 }, { type: 'defi_tirer' },
      { type: 'guetteurs_tirer' }, { type: 'conseil_avancer' }],
    ORDRE.map((m) => ({ type: 'signer', membre: m })), [{ type: 'temps_doux_choisir', jeu: 'Uno' }, { type: 'conseil_clore' }]));
  assert.deepEqual([s.conseilsTenus, s.semaine, roles(s), s.grandLivre.length, charte(s), boite(s)], [1, 2, 'noe ines samia thomas', 2, '6·1·0', 2]);
  assert.deepEqual(tenus(s), { t1: 1, s1: 1, i1: 1 , g1: 0 });
  assert.deepEqual([eng(s, 'n1').statut, eng(s, 'i1').seuil, E.engagementsDe(s, 'noe')[0].alors], ['clos', 6, 'je fais mon lit']);
  assert.ok(s.defi && s.defi.compteur === 0);
  assert.equal(s.grandLivre[1].tempsDoux.minutes, 20);
  assert.equal(E.ordreDuJourPropose(s, 'ordinaire')[0], 'b2', 'b1 a été traité ; b2 et b3 attendent, avec un conseil de plus');
  /* Minimal, le dimanche suivant : quatre temps, pas de sujet, pas de vieillissement. */
  s = jouer(s, [{ type: 'aller_au', date: '2027-01-17' }, { type: 'conseil_ouvrir', format: 'minimal' }, { type: 'bougie_allumer' }, { type: 'conseil_avancer' },
    { type: 'merci_garder', aucun: true }, { type: 'conseil_avancer' }]);
  const bilan = E.engagementsAuBilan(s);
  assert.equal(bilan.length, 4);
  s = jouer(s, bilan.map((e) => ({ type: 'verdict_prononcer', membre: e.membre, engagement: e.id, verdict: 'a_moitie' })).concat([{ type: 'conseil_avancer' }],
    ORDRE.map((m) => ({ type: 'signer', membre: m })), [{ type: 'conseil_clore' }]));
  assert.deepEqual([s.conseilsTenus, s.conseilsASujets, s.grandLivre[2].format, s.grandLivre[2].dureeMin, E.trouver(s.boite, 'b3').conseilsAttendus, roles(s)], [2, 1, 'minimal', 0, 1, 'ines samia thomas noe']);
  /* Quelqu'un quitte la table avant le temps 5 : conseil minimal. */
  s = jouer(E.etatAuPas(16), [{ type: 'table_quitter', membre: 'ines' }]);
  assert.deepEqual([s.conseil.format, E.tempsCourant(s), s.conseil.ordreDuJour, s.conseil.presents.length], ['minimal', 'bilan', [], 3]);
  s = jouer(E.etatAuPas(17), [{ type: 'table_quitter', membre: 'ines' }]);
  assert.equal(E.tempsCourant(s), 'engagements', 'depuis le temps du Défi, on passe aux engagements');
  /* Grand Conseil imposé à la semaine 13. */
  assert.equal(E.formatDuJour(jouer(E.etatAuPas(27), [{ type: 'semaine_resumer', fiche: 'S11' }, { type: 'semaine_resumer', fiche: 'S12' }])), 'grand');
});
