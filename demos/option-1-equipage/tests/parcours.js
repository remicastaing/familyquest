/* Test de parcours de L'Équipage : `node tests/parcours.js`
   Ouvre index.html en file://, échoue à la moindre erreur de console ou exception
   de page, joue le Récit du premier au dernier pas, vérifie qu'aucun texte
   « undefined » ou « NaN » n'apparaît, puis joue quelques gestes en mode Libre.
   Les captures vont dans tests/captures/ (hors git).
   Seule tolérance : l'échec de chargement de la feuille Google Fonts quand la
   machine n'a pas de réseau (les polices de repli prennent alors le relais). */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const RACINE = path.join(__dirname, '..');
const URL = 'file://' + path.join(RACINE, 'index.html');
const CAPTURES = path.join(__dirname, 'captures');
const FORMATS = { tablette: { width: 1180, height: 820 }, telephone: { width: 390, height: 844 } };
const sauf = process.argv.includes('--sans-captures');
const vite = process.argv.includes('--vite');          /* saute le Récit et la revue des écrans (mise au point) */
const problemes = [];
let etape = 'ouverture';

function noter(quoi) { problemes.push('[' + etape + '] ' + quoi); }
async function verifier(page, nom) {
  const texte = await page.evaluate(() => document.body.innerText);
  if (/undefined|NaN|\[object|null\b/.test(texte)) {
    const m = texte.match(/.{0,60}(undefined|NaN|\[object|null\b).{0,60}/);
    noter('texte suspect : « ' + (m ? m[0].replace(/\n/g, ' ') : '') + ' »');
  }
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  if (deborde) { noter('débordement horizontal de la page'); }
  if (!sauf && nom) { await page.screenshot({ path: path.join(CAPTURES, nom + '.png') }); }
}
async function clic(page, selecteur) {
  const el = page.locator(selecteur).first();
  if (!(await el.count())) { noter('introuvable : ' + selecteur); return false; }
  try { await el.click({ timeout: 3000 }); } catch (e) { noter('clic impossible : ' + selecteur + ' — ' + String(e.message).split('\n')[0]); return false; }
  return true;
}
async function parcourir(navigateur, format) {
  const contexte = await navigateur.newContext({ viewport: FORMATS[format], reducedMotion: 'reduce' });
  const page = await contexte.newPage();
  page.on('console', m => {
    if (m.type() !== 'error') { return; }
    const lieu = (m.location() && m.location().url) || '';
    if (/fonts\.(googleapis|gstatic)\.com/.test(lieu + m.text())) { return; }
    noter('console : ' + m.text());
  });
  page.on('pageerror', e => noter('exception : ' + e.message));
  page.on('dialog', d => { noter('fenêtre du système : ' + d.type()); d.dismiss(); });
  await page.goto(URL);
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* rien */ } });
  await page.reload();
  await page.waitForSelector('.regie-pas');

  /* 0. l'accueil : présent à la première ouverture, refermé d'un geste */
  etape = format + ' accueil';
  if (!(await page.locator('.accueil').count())) { noter('pas de cartouche d\u2019accueil à l\u2019ouverture'); }
  else {
    await verifier(page, format + '-accueil');
    await clic(page, '[data-action="accueil_recit"]');
    if (await page.locator('.accueil').count()) { noter('le cartouche d\u2019accueil ne se referme pas'); }
  }

  if (!vite) {
  /* 1. le Récit, du premier au dernier pas */
  const total = await page.evaluate(() => FQ_DATA.recit.length);
  for (let n = 1; n <= total; n++) {
    etape = format + ' récit ' + n;
    const lu = (await page.locator('.regie-pas').innerText()).replace(/\s/g, '');
    if (lu !== n + '/' + total) { noter('compteur de pas : ' + lu); }
    const attendu = await page.evaluate(i => FQ_DATA.recit[i - 1].ecran, n);
    const ancre = await page.evaluate(() => location.hash.replace('#', ''));
    if (ancre !== attendu) { noter('écran ' + ancre + ' au lieu de ' + attendu); }
    if (!(await page.locator('.legende-titre').count())) { noter('pas de légende'); }
    await verifier(page, format + '-recit-' + String(n).padStart(2, '0'));
    if (n < total) { await clic(page, '[data-action="regie_suiv"]'); }
  }
  /* on peut revenir en arrière */
  etape = format + ' retour';
  await clic(page, '[data-action="regie_prec"]');
  if ((await page.locator('.regie-pas').innerText()).replace(/\s/g, '') !== (total - 1) + '/' + total) { noter('Précédent ne recule pas'); }

  /* 2. chaque écran, à trois moments */
  for (const pas of [12, 19, 27, 31, 32, 33]) {
    await page.evaluate(n => FQ_APP.allerAuPas(n, true), pas);
    for (const ecran of ['pont', 'poste', 'manoeuvres', 'livre', 'carre', 'carte', 'armement']) {
      etape = format + ' pas ' + pas + ' écran ' + ecran;
      await page.evaluate(e => { location.hash = '#' + e; }, ecran);
      await page.waitForTimeout(30);
      if (ecran === 'armement') { await page.evaluate(() => { FQ_APP.ui.acteur = FQ_APP.ui.etat.membres.filter(m => m.adulte)[0].id; FQ_APP.rendre(); }); }
      await verifier(page, format + '-pas' + pas + '-' + ecran);
    }
  }

  }

  /* 3. mode Libre : une journée jouée à la main, depuis le lundi 4 janvier */
  etape = format + ' libre';
  await page.evaluate(() => FQ_APP.allerAuPas(3, true));
  await clic(page, '[data-action="regie_mode"][data-arg="libre"]');
  await clic(page, '.bord-portraits [data-arg="sacha"]');
  await clic(page, '[data-action="bloc"][data-arg="matin"]');
  await clic(page, '[data-action="fond"]');
  let cumul = await page.evaluate(() => FQ_APP.ui.etat.navire.cumul);
  if (cumul !== 5) { noter('après le couvert de Sacha, cumul = ' + cumul); }
  /* un refus du moteur s'affiche dans la page, avec ses mots */
  etape = format + ' libre refus';
  await page.evaluate(() => { location.hash = '#manoeuvres'; });
  await page.waitForTimeout(30);
  await clic(page, '[data-action="manoeuvre"][data-arg="M14"]');
  const refus = await page.locator('.bande--refus').innerText().catch(() => '');
  if (!/manœuvre de fond de Julien/.test(refus)) { noter('refus attendu (réservée), lu : « ' + refus + ' »'); }
  await verifier(page, format + '-libre-refus');
  /* pouvoir : Tous sur le pont (Sacha, Gabier) */
  etape = format + ' libre pouvoir';
  await page.evaluate(() => { location.hash = '#poste'; });
  await page.waitForTimeout(30);
  await clic(page, '[data-action="dialogue"][data-arg="pouvoir"][data-arg2="tous_sur_le_pont"]');
  await verifier(page, format + '-libre-dialogue-pouvoir');
  await clic(page, '[data-action="valider"]');
  cumul = await page.evaluate(() => FQ_APP.ui.etat.navire.cumul);
  if (cumul !== 15) { noter('après Tous sur le pont, cumul = ' + cumul); }
  /* merci, brèche, point du soir */
  etape = format + ' libre merci';
  await page.evaluate(() => { location.hash = '#livre'; });
  await page.waitForTimeout(30);
  await clic(page, '.barre-livre [data-arg="merci"]');
  await clic(page, '#dialogue [data-action="choix"][data-arg2="hugo"]');
  await clic(page, '#dialogue [data-action="dictee"]');
  await clic(page, '[data-action="valider"]');
  const fanaux = await page.evaluate(() => FQ.vue(FQ_APP.ui.etat).fanaux);
  if (fanaux !== 1) { noter('après un merci, fanaux = ' + fanaux); }
  await clic(page, '.barre-livre [data-arg="breche"]');
  await clic(page, '#dialogue [data-action="choix"][data-arg2="R3"]');
  await clic(page, '[data-action="valider"]');
  await clic(page, '[data-action="point_du_soir"]');
  await verifier(page, format + '-libre-point-du-soir');
  await clic(page, '[data-action="clore"]');
  if (!(await page.evaluate(() => FQ_APP.ui.etat.jour.clos))) { noter('le point du soir ne se clôt pas'); }
  await page.evaluate(() => { location.hash = '#pont'; });
  await page.waitForTimeout(30);
  await verifier(page, format + '-libre-pont');
  /* trêve, puis jour et semaine suivants */
  etape = format + ' libre trêve';
  await clic(page, '[data-action="treve"]');
  await verifier(page, format + '-libre-treve');
  await clic(page, '[data-action="treve_fin"]');
  await clic(page, '[data-action="regie_jour"]');
  if ((await page.evaluate(() => FQ_APP.ui.etat.date)) !== '2027-01-05') { noter('Jour suivant n\u2019avance pas'); }
  await clic(page, '[data-action="regie_semaine"]');
  if ((await page.evaluate(() => FQ_APP.ui.etat.date)) !== '2027-01-11') { noter('Semaine suivante n\u2019arrive pas au lundi'); }
  await verifier(page, format + '-libre-lundi-suivant');
  /* défaire, puis la mémoire locale au rechargement */
  await clic(page, '[data-action="regie_defaire"]');
  if ((await page.evaluate(() => FQ_APP.ui.etat.date)) !== '2027-01-05') { noter('Défaire ne revient pas au mardi'); }
  await page.reload();
  await page.waitForSelector('.regie');
  if ((await page.evaluate(() => FQ_APP.ui.mode + ' ' + FQ_APP.ui.etat.date)) !== 'libre 2027-01-05') { noter('la partie libre n\u2019est pas retrouvée au rechargement'); }

  /* 4. le carré du dimanche, guidé, en Libre */
  etape = format + ' libre carré';
  await page.evaluate(() => FQ_APP.allerAuPas(16, true));
  await clic(page, '[data-action="regie_mode"][data-arg="libre"]');
  await clic(page, '[data-action="regie_jour"]');
  await page.evaluate(() => { location.hash = '#carre'; });
  await page.waitForTimeout(30);
  await clic(page, '[data-action="ouvrir_carre"]');
  await clic(page, '.bord-portraits [data-arg="hugo"]');
  await page.evaluate(() => { location.hash = '#carre'; });
  await page.waitForTimeout(30);
  await clic(page, '[data-action="reporter_position"]');
  for (let t = 2; t <= 6; t++) {
    await clic(page, '.carre-pied [data-action="temps"][data-arg="' + t + '"]');
    await verifier(page, format + '-libre-carre-temps' + t);
    if (t === 3) { await clic(page, '[data-action="trancher"][data-arg2="adopte"]'); }
    if (t === 4) { for (let k = 0; k < 4; k++) { await clic(page, '.rangee [data-action="choisir_fond"]'); } }
    if (t === 5) {
      for (const e of ['E02', 'E03', 'E04']) { await clic(page, '[data-action="proposition"][data-arg="' + e + '"]'); }
      await clic(page, '[data-action="proposer_escales"]');
      await clic(page, '[data-action="choisir_escale"][data-arg2="E03"]');
    }
    if (t === 6) { await clic(page, '[data-action="passer_le_sifflet"]'); }
  }
  const tenu = await page.evaluate(() => FQ_APP.ui.etat.semaine.carreTenu && FQ_APP.ui.etat.escales[1].choix);
  if (tenu !== 'E03') { noter('le carré guidé n\u2019aboutit pas (escale : ' + tenu + ')'); }

  /* 4 bis. gestes moins courants, chacun vérifié dans l'état du moteur */
  const libre = async (pas, qui, ecran) => {
    await page.evaluate(n => FQ_APP.allerAuPas(n, true), pas);
    await clic(page, '[data-action="regie_mode"][data-arg="libre"]');
    await page.evaluate(([q, e]) => { FQ_APP.ui.acteur = q; FQ_APP.ui.legende = false; location.hash = '#' + e; FQ_APP.rendre(); }, [qui, ecran]);
    await page.waitForTimeout(40);
  };
  const lire = f => page.evaluate(f);
  etape = format + ' geste pavillon';
  await libre(3, 'claire', 'poste');
  await clic(page, '[data-action="dialogue"][data-arg="pavillon"]');
  await clic(page, '[data-action="valider"]');
  if (!(await lire(() => FQ.vue(FQ_APP.ui.etat).pavillonsHisses.indexOf('claire') >= 0))) { noter('le pavillon gris de Claire n\u2019est pas hissé'); }
  await verifier(page, format + '-geste-pavillon');
  etape = format + ' geste permission';
  await libre(8, 'claire', 'poste');
  const avantPermission = await lire(() => FQ.membre(FQ_APP.ui.etat, 'claire').souffle);
  await clic(page, '[data-action="permission"][data-arg="heure_tranquille"]');
  if ((await lire(() => FQ.membre(FQ_APP.ui.etat, 'claire').souffle)) !== avantPermission - 6) { noter('Une heure tranquille ne coûte pas 6 Souffle'); }
  await clic(page, '[data-action="permission"][data-arg="soiree_libre"]');
  if (!/Souffle/.test(await page.locator('.bande--refus').innerText().catch(() => ''))) { noter('refus attendu : pas assez de Souffle'); }
  await clic(page, '[data-action="dialogue"][data-arg="offrir"][data-arg2="premier_servi"]');
  await clic(page, '#dialogue [data-action="choix"][data-arg2="sacha"]');
  await verifier(page, format + '-geste-offrir');
  await clic(page, '[data-action="valider"]');
  if ((await lire(() => FQ.membre(FQ_APP.ui.etat, 'claire').souffle)) !== avantPermission - 7) { noter('offrir « Premier servi » ne coûte pas 1 Souffle'); }
  etape = format + ' geste escale';
  await libre(15, 'sacha', 'pont');
  await clic(page, '[data-action="tenir_escale"]');
  if ((await lire(() => FQ_APP.ui.etat.escales[0].tenueLe)) !== '2027-01-09') { noter('l\u2019escale d\u2019Ouessant n\u2019est pas tenue'); }
  await verifier(page, format + '-geste-escale-tenue');
  etape = format + ' geste à reprendre';
  await libre(4, 'claire', 'livre');
  await clic(page, 'button.ligne');
  await verifier(page, format + '-geste-ligne');
  await clic(page, '[data-action="ligne_geste"][data-arg="a_reprendre"]');
  if (!(await lire(() => FQ_APP.ui.etat.journal.some(l => l.statut === 'a_reprendre')))) { noter('« à reprendre » ne marque aucune ligne'); }
  etape = format + ' geste mouillage';
  await libre(3, 'sacha', 'pont');
  for (let k = 0; k < 3; k++) { await clic(page, '[data-action="regie_jour"]'); }
  if ((await lire(() => FQ_APP.ui.etat.mode)) !== 'mouillage') { noter('trois jours sans point du soir : pas de mouillage'); }
  await verifier(page, format + '-geste-mouillage');
  await clic(page, '[data-action="lever_ancre"]');
  if ((await lire(() => FQ_APP.ui.etat.mode)) !== 'navigation') { noter('lever l\u2019ancre ne remet pas en route'); }
  etape = format + ' geste verdict';
  await libre(28, 'claire', 'livre');
  await clic(page, '.barre-livre [data-action="point_du_soir"]');
  await verifier(page, format + '-geste-verdict');
  await clic(page, '[data-action="verdict"][data-arg="belle"]');
  if ((await lire(() => FQ_APP.ui.etat.jour.verdict)) !== 'belle') { noter('étape 3 : le verdict du soir ne s\u2019enregistre pas'); }
  etape = format + ' geste voile';
  await libre(31, 'julien', 'pont');
  await clic(page, '[data-action="regie_jour"]');
  if (!(await page.locator('.voile').count())) { noter('étape 4 : la tablette ne dort pas le lundi'); }
  await verifier(page, format + '-geste-voile');
  await clic(page, '[data-action="voile_lever"]');
  if (await page.locator('.voile').count()) { noter('le voile ne se lève pas'); }
  etape = format + ' geste désarmement';
  await libre(32, 'claire', 'carre');
  await clic(page, '[data-action="ouvrir_carre"]');
  await page.evaluate(() => { FQ_APP.ui.temps = 6; FQ_APP.rendre(); });
  await clic(page, '[data-action="dialogue"][data-arg="desarmer"]');
  await verifier(page, format + '-geste-desarmer');
  await clic(page, '[data-action="valider"]');
  if ((await lire(() => FQ_APP.ui.etat.mode)) !== 'desarme') { noter('le désarmement n\u2019aboutit pas'); }
  if ((await page.locator('.rail-lien').count()) !== 2) { noter('désarmé : le rail devrait ne garder que le Livre et la Carte'); }
  etape = format + ' Le Poulpe';
  await libre(1, 'claire', 'armement');
  await clic(page, '[data-action="famille"][data-arg="garnier"]');
  if ((await lire(() => FQ_APP.ui.etat.bateau.nom)) !== 'Le Poulpe') { noter('Le Poulpe ne se charge pas'); }
  await clic(page, '[data-action="regie_jour"]');
  await clic(page, '.bord-portraits [data-arg="tom"]');
  await page.evaluate(() => { location.hash = '#poste'; });
  await page.waitForTimeout(40);
  await clic(page, '[data-action="fond"]');
  if ((await lire(() => FQ_APP.ui.etat.navire.cumul)) !== 5) { noter('Le Poulpe n\u2019avance pas de 5 milles'); }
  await verifier(page, format + '-poulpe-poste');
  for (const ecran of ['pont', 'manoeuvres', 'livre', 'carre', 'carte', 'armement']) {
    await page.evaluate(e => { location.hash = '#' + e; }, ecran);
    await page.waitForTimeout(40);
    await verifier(page, format + '-poulpe-' + ecran);
  }

  /* 5. régie : « Aller à… », repli, réinitialisation */
  etape = format + ' aller à';
  await page.evaluate(() => FQ_APP.allerAuPas(1, true));
  const cibles = await page.locator('#regie-aller option').evaluateAll(os => os.map(o => o.value).filter(Boolean));
  if (cibles.length !== 12) { noter('« Aller à… » devrait offrir 12 destinations, il en offre ' + cibles.length); }
  for (const c of cibles) {
    await page.selectOption('#regie-aller', c);
    await page.waitForTimeout(30);
    if ((await page.locator('.regie-pas').innerText()).replace(/\s/g, '') !== c + '/34') { noter('« Aller à… » ' + c + ' n\u2019arrive pas au bon pas'); }
    await verifier(page, null);
  }
  await clic(page, '[data-action="regie_mode"][data-arg="libre"]');
  await page.selectOption('#regie-aller', '25');
  await page.waitForTimeout(30);
  if ((await lire(() => FQ_APP.ui.mode + ' ' + FQ_APP.ui.etat.date)) !== 'libre 2027-03-07') { noter('« Aller à… Mois 3 » en mode Libre ne charge pas le 7 mars'); }
  await verifier(page, format + '-libre-mois-3');
  etape = format + ' régie';
  await clic(page, '.regie-plier');
  if (!(await page.locator('.regie-pastille').count())) { noter('la régie ne se replie pas en pastille'); }
  await verifier(page, format + '-regie-repliee');
  await clic(page, '.regie-pastille');
  await clic(page, '[data-action="dialogue"][data-arg="reinitialiser"]');
  await clic(page, '[data-action="valider"]');
  if ((await page.evaluate(() => FQ_APP.ui.mode + ' ' + FQ_APP.ui.pas)) !== 'recit 1') { noter('Réinitialiser ne revient pas au pas 1'); }
  await contexte.close();
}

(async () => {
  if (!sauf) { fs.mkdirSync(CAPTURES, { recursive: true }); }
  const navigateur = await chromium.launch();
  try {
    for (const format of Object.keys(FORMATS)) { await parcourir(navigateur, format); }
  } catch (e) {
    noter('arrêt : ' + e.message);
  } finally {
    await navigateur.close();
  }
  if (problemes.length) {
    console.error('Parcours : ' + problemes.length + ' problème(s)');
    problemes.slice(0, 60).forEach(p => console.error(' - ' + p));
    process.exit(1);
  }
  console.log('Parcours : tout passe (Récit de 1 à 34, écrans, mode Libre, carré guidé, gestes moins courants, Le Poulpe, régie), en 1180 × 820 et en 390 × 844.');
})();
