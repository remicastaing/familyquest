/* Parcours de bout en bout dans un vrai navigateur (Playwright, Chromium).
   node tests/parcours.js            → tout le parcours, aux deux formats
   node tests/parcours.js --vite     → sans les captures intermédiaires
   Échoue à la moindre erreur de console, exception de page, « undefined » ou « NaN » affiché. */
'use strict';
const path = require('path');
const fs = require('fs');
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { chromium = require('/opt/node-tools/node_modules/playwright').chromium; }

const RACINE = path.resolve(__dirname, '..');
const URL_PAGE = 'file://' + path.join(RACINE, 'index.html');
const CAPTURES = path.join(__dirname, 'captures');
const VITE = process.argv.includes('--vite');
const FORMATS = [{ nom: 'tablette', width: 1180, height: 820 }, { nom: 'telephone', width: 390, height: 844 }];
const fautes = [];
function faute(t) { fautes.push(t); console.log('  ✗ ' + t); }

async function texteVisible(page) { return page.evaluate(() => document.body.innerText); }
async function verifier(page, ou) {
  const t = await texteVisible(page);
  const m = t.match(/.{0,50}(undefined|NaN|\[object Object\]).{0,30}/);
  if (m) faute(ou + ' : texte fautif « ' + m[0].replace(/\s+/g, ' ') + ' »');
  const deborde = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  if (deborde) faute(ou + ' : la page déborde en largeur');
}
async function capture(page, nom) { await page.screenshot({ path: path.join(CAPTURES, nom + '.png') }); }
async function clic(page, selecteur, ou) {
  const el = page.locator(selecteur).first();
  if (!(await el.count())) { faute(ou + ' : introuvable ' + selecteur); return false; }
  await el.click();
  return true;
}
async function billet(page) { return page.evaluate(() => (document.getElementById('billets').innerText || '').trim()); }

async function recit(page, f) {
  const total = await page.evaluate(() => window.FQ3Data.RECIT.length);
  for (let n = 1; n <= total; n++) {
    const etat = await page.evaluate(() => ({ pas: window.FQ3App.pas, mode: window.FQ3App.mode, ecran: window.FQ3App.ecran, attendu: window.FQ3Data.RECIT[window.FQ3App.pas - 1].ecran }));
    if (etat.pas !== n) faute(`Récit ${f.nom} : au pas ${n}, la régie indique ${etat.pas}`);
    if (etat.ecran !== etat.attendu) faute(`Récit ${f.nom}, pas ${n} : écran ${etat.ecran} au lieu de ${etat.attendu}`);
    const legende = await page.locator('#legende').innerText();
    if (legende.trim().length < 20) faute(`Récit ${f.nom}, pas ${n} : légende absente`);
    const compteur = await page.locator('.regie-pas').innerText();
    if (compteur.replace(/\s/g, '') !== n + '/' + total) faute(`Récit ${f.nom}, pas ${n} : compteur « ${compteur} »`);
    await verifier(page, `Récit ${f.nom}, pas ${n}`);
    if (!VITE || [1, 6, 12, 16, 20, 23, 28, 33, 35].includes(n)) await capture(page, `${f.nom}-recit-${String(n).padStart(2, '0')}`);
    if (n < total) await page.locator('.regie-suivant').click();
  }
  /* On sait revenir en arrière : trois pas, puis retour au dernier. */
  for (let i = 0; i < 3; i++) await page.locator('.regie-barre button[data-d="-1"]').click();
  if ((await page.evaluate(() => window.FQ3App.pas)) !== total - 3) faute(`Récit ${f.nom} : « Précédent » ne recule pas`);
  await verifier(page, `Récit ${f.nom}, retour en arrière`);
}

async function ecrans(page, f, prefixe) {
  for (const e of ['table', 'mapage', 'boite', 'conseil', 'charte', 'livre', 'adultes']) {
    await page.evaluate((x) => { window.FQ3App.actions.ecran({ e: x }); }, e);
    if (e === 'adultes') { for (const c of '1234') await clic(page, `.pave [data-n="${c}"]`, `${prefixe} code`); }
    await verifier(page, `${prefixe} ${f.nom}, écran ${e}`);
    await capture(page, `${f.nom}-${prefixe}-${e}`);
    if (e === 'adultes') {
      const volets = await page.locator('.volets button').count();
      for (let i = 0; i < volets; i++) { await page.locator('.volets button').nth(i).click(); await verifier(page, `${prefixe} ${f.nom}, coin des adultes, volet ${i + 1}`); if (!VITE) await capture(page, `${f.nom}-${prefixe}-adultes-${i + 1}`); }
    }
  }
}

async function sauts(page, f) {
  const options = await page.locator('.regie-aller select option').evaluateAll((os) => os.map((o) => ({ v: o.value, t: o.textContent })).filter((o) => o.v));
  if (options.length < 10) faute(`Aller à… ${f.nom} : ${options.length} destinations seulement`);
  for (const o of options) {
    await page.locator('.regie-aller select').selectOption(o.v);
    await verifier(page, `Aller à « ${o.t} » ${f.nom}`);
    if (/Mois/.test(o.t)) await ecrans(page, f, 'mois' + o.t.replace(/\D/g, ''));
  }
}

async function libre(page, f) {
  await page.locator('.regie-barre button[data-a="reinitialiser"]').click();
  let s = await page.evaluate(() => ({ mode: window.FQ3App.mode, date: window.FQ3App.etat.date, ecran: window.FQ3App.ecran }));
  if (s.mode !== 'libre' || s.ecran !== 'table') faute(`Libre ${f.nom} : la réinitialisation ne mène pas à la Table en mode Libre`);
  await verifier(page, `Libre ${f.nom}, état initial`);
  await capture(page, `${f.nom}-libre-table`);

  /* Geste 1 : Noé pose une encoche depuis sa page (lundi). */
  await page.locator('.regie-barre button[data-a="jour-suivant"]').click();
  await page.evaluate(() => { window.FQ3App.actions.acteur({ m: 'noe' }); window.FQ3App.actions.mapage({ m: 'noe' }); });
  await clic(page, '.mon-eng .trois [data-q="fait"], .mon-eng .trois button', `Libre ${f.nom} encoche`);
  const b1 = await billet(page);
  if (!/Encoche posée/.test(b1)) faute(`Libre ${f.nom} : billet d'encoche inattendu « ${b1} »`);
  /* Geste 2 : un refus s'explique à l'écran — Noé touche la page d'Inès. */
  await page.evaluate(() => { window.FQ3App.actions.mapage({ m: 'ines' }); });
  await capture(page, `${f.nom}-libre-mapage`);
  /* Geste 3 : le Défi avance, puis refuse d'avancer deux fois le même jour. */
  await page.evaluate(() => { window.FQ3App.actions.ecran({ e: 'table' }); window.FQ3App.actions['defi-plus']({}); window.FQ3App.actions['defi-plus']({}); });
  const b3 = await billet(page);
  if (!/déjà avancé/.test(b3)) faute(`Libre ${f.nom} : refus R4 attendu, billet « ${b3} »`);
  /* Geste 4 : un dépôt à la Boîte, en trois temps. */
  await page.evaluate(() => { window.FQ3App.actions.ecran({ e: 'boite' }); });
  await clic(page, '.depot .bt.gros', `Libre ${f.nom} dépôt`);
  await verifier(page, `Libre ${f.nom}, dépôt étape 1`);
  await capture(page, `${f.nom}-libre-depot`);
  await page.evaluate(() => { window.FQ3App.actions['depot-fermer']({}); });
  /* Geste 5 : la Pause. */
  await clic(page, '.bt-pause', `Libre ${f.nom} pause`);
  await verifier(page, `Libre ${f.nom}, Pause demandée`);
  await capture(page, `${f.nom}-libre-pause`);
  await page.keyboard.press('Escape');

  /* Un conseil ordinaire de bout en bout, par les boutons de l'écran. */
  await conseil(page, f, 'ordinaire');
  /* Puis, la semaine suivante, un conseil minimal. */
  await conseil(page, f, 'minimal');
  await ecrans(page, f, 'libre');
}

/* Tient un conseil en ne touchant que l'écran : chaque temps est joué par ses boutons. */
async function conseil(page, f, format) {
  const ou = `Conseil ${format} ${f.nom}`;
  await page.evaluate(() => { const A = window.FQ3App; if (A.etat.conseil) return; const j = window.FQ3Engine.joursAvantConseil(A.etat); if (j > 0) A.envoyer({ type: 'aller_au', date: A.etat.prochainConseil }, { silencieux: true }); A.actions.ecran({ e: 'conseil' }); });
  await verifier(page, ou + ', antichambre');
  await capture(page, `${f.nom}-conseil-${format}-0-antichambre`);
  if (format !== 'ordinaire') await clic(page, `.format [data-v="${format}"]`, ou);
  await clic(page, '[data-a="conseil-ouvrir"]', ou);
  let garde = 0;
  for (;;) {
    if (++garde > 60) { faute(ou + ' : le conseil ne se termine pas'); break; }
    const c = await page.evaluate(() => { const c = window.FQ3App.etat.conseil; return c ? { t: c.tempsListe[c.temps], i: c.temps, n: c.tempsListe.length } : null; });
    if (!c) break;
    await jouerTemps(page, c.t, ou);
    await verifier(page, `${ou}, temps ${c.t}`);
    await capture(page, `${f.nom}-conseil-${format}-${c.i + 1}-${c.t}`);
    const dernier = c.i === c.n - 1;
    if (dernier) { await signerTous(page, ou); }
    await clic(page, dernier ? '[data-a="clore"]' : '[data-a="avancer"]', ou);
    const apres = await page.evaluate(() => { const c = window.FQ3App.etat.conseil; return c ? c.temps : -1; });
    if (apres === c.i) { faute(`${ou} : bloqué au temps ${c.t} — « ${await billet(page)} »`); break; }
  }
  const fin = await page.evaluate(() => ({ ecran: window.FQ3App.ecran, pages: window.FQ3App.etat.grandLivre.length, conseil: !!window.FQ3App.etat.conseil }));
  if (fin.conseil) faute(ou + ' : le conseil est resté ouvert');
  else if (fin.ecran !== 'livre') faute(ou + ' : après la levée, on attend la page du Grand Livre');
  const b = await billet(page);
  if (!/Levé à/.test(b)) faute(`${ou} : billet de levée inattendu « ${b} »`);
  await verifier(page, ou + ', page du Grand Livre');
  await capture(page, `${f.nom}-conseil-${format}-9-livre`);
}
/* Les conseils des étapes d'effacement : tablette retournée (dictée du Scribe) puis cahier (photo de la page). */
async function conseilsEffaces(page, f) {
  for (const cas of [{ saut: 'Mois 6', mode: 'retournee' }, { saut: 'Mois 7 (cahier)', mode: 'cahier' }]) {
    const ou = `Conseil ${cas.mode} ${f.nom}`;
    await page.locator('.regie-aller select').selectOption({ label: cas.saut });
    await page.evaluate(() => { const A = window.FQ3App; if (A.mode !== 'libre') A.actions.mode({ m: 'libre' }); A.envoyer({ type: 'aller_au', date: A.etat.prochainConseil }, { silencieux: true }); A.actions.ecran({ e: 'conseil' }); });
    const avant = await page.evaluate(() => window.FQ3App.etat.grandLivre.length);
    await clic(page, '[data-a="conseil-ouvrir"]', ou);
    const mode = await page.evaluate(() => (window.FQ3App.etat.conseil || {}).mode);
    if (mode !== cas.mode) faute(`${ou} : mode ${mode} au lieu de ${cas.mode}`);
    await verifier(page, ou + ', ouverture');
    await capture(page, `${f.nom}-conseil-${cas.mode}-1`);
    if (cas.mode === 'retournee') {
      await clic(page, '[data-a="avancer"]', ou);
      const lignes = await page.locator('.dictee-verdicts li').count();
      for (let i = 0; i < lignes; i++) await page.locator('.dictee-verdicts li').nth(i).locator('.bt').first().click();
      await page.locator('textarea[data-f="di.decisions"]').fill('On garde le minuteur de la cuisine.');
      await verifier(page, ou + ', dictée');
      await capture(page, `${f.nom}-conseil-${cas.mode}-2-dictee`);
      await clic(page, '[data-a="dictee"]', ou);
    }
    await clic(page, '[data-a="clore"]', ou);
    const fin = await page.evaluate(() => ({ ouvert: !!window.FQ3App.etat.conseil, pages: window.FQ3App.etat.grandLivre.length, ecran: window.FQ3App.ecran }));
    if (fin.ouvert || fin.pages <= avant || fin.ecran !== 'livre') faute(`${ou} : le conseil ne se clôt pas (« ${await billet(page)} »)`);
    await verifier(page, ou + ', page du Grand Livre');
    await capture(page, `${f.nom}-conseil-${cas.mode}-9-livre`);
  }
}
async function tantQue(page, selecteur, max, apres) {
  for (let i = 0; i < max; i++) {
    const el = page.locator(selecteur).first();
    if (!(await el.count())) return;
    await el.click();
    if (apres) await apres();
  }
}
async function signerTous(page, ou) { await tantQue(page, '.signature:not(.signee)', 6); }
async function jouerTemps(page, t, ou) {
  if (t === 'ouverture') { await clic(page, '[data-a="bougie"]', ou); await clic(page, '[data-a="panier"]', ou); if (await page.locator('.geste-objet[data-a="fantaisie"]').count()) await clic(page, '.geste-objet[data-a="fantaisie"]', ou); }
  if (t === 'mercis') {
    for (let i = 0; i < 6; i++) {
      const r = page.locator('.scene .rabat').first();
      if (!(await r.count())) break;
      await r.click();
      await page.locator('.dire-merci textarea').fill('Merci pour ton aide de mardi');
      await clic(page, '[data-a="merci-dire"]', ou);
    }
    await tantQue(page, '[data-a="merci-lire"]', 6);
    await clic(page, '[data-a="merci-garder"]', ou);
  }
  if (t === 'bilan') {
    for (let i = 0; i < 8; i++) {
      const v = page.locator('.trois-verdicts .verdict-bt');
      if (!(await v.count())) break;
      await v.nth(i === 1 ? 2 : 0).click();           /* le deuxième dit « pas tenu » : une sortie est due */
      if (await page.locator('.sorties').count() && i === 1) { await clic(page, '.sorties [data-s="allie"]', ou); await clic(page, '.form-sortie .choix .bt', ou); await clic(page, '[data-a="sortie-choisir"]', ou); }
      await clic(page, '[data-a="bilan-suivant"]', ou);
    }
    await tantQue(page, '[data-a="nouvelle"]', 6);
  }
  if (t === 'defi') { if (await page.locator('[data-a="defi-constater"]').count()) await clic(page, '[data-a="defi-constater"]', ou); }
  if (t === 'sujets') {
    for (let tour = 0; tour < 4; tour++) {
      if (await page.locator('[data-a="revoir"]').count()) { await clic(page, '[data-a="revoir"][data-i="adoptee"]', ou); continue; }
      if (await page.locator('[data-a="faits"]').count()) {
        await clic(page, '[data-a="faits"]', ou);
        await page.locator('.scene input[data-f="sj.besoin"]').fill('Ce qui compte pour moi, c\'est de finir mon jeu');
        await clic(page, '[data-a="besoin"]', ou);
        await clic(page, '[data-a="pas-suivant"]', ou);
        for (const idee of ['Un minuteur sur la table', 'Chacun son jour', 'On range avant le dîner']) { await page.locator('.scene input[data-f="sj.idee"]').fill(idee); await clic(page, '[data-a="idee"]', ou); }
        await clic(page, '[data-a="pas-suivant"]', ou);
        await clic(page, '.idees [data-k="pz.idee"]', ou);
        await clic(page, '[data-a="pouces"]', ou);
        await clic(page, '[data-a="pas-suivant"]', ou);
        await page.locator('.scene input[data-f="rg.rappel"]').fill('Le minuteur sonne');
        await clic(page, '[data-a="regle-essayer"]', ou);
        continue;
      }
      if (await page.locator('[data-a="decision-sujet"]').count()) { const ch = page.locator('.scene input[data-f="dc.texte"]'); if (await ch.count()) await ch.first().fill('On essaie samedi prochain.'); await clic(page, '[data-a="decision-sujet"]', ou); continue; }
      if (await page.locator('[data-a="question-inscrire"]').count()) { await clic(page, '[data-a="question-inscrire"]', ou); continue; }
      if (await page.locator('[data-a="pesee"]').count()) { await clic(page, '[data-a="pesee"][data-i="ajuster"]', ou); continue; }
      break;
    }
  }
  if (t === 'engagements') {
    await tantQue(page, '[data-a="eng-form"][data-g="reformuler"]', 4, async () => { await page.locator('.form-eng input[data-f="en.alors"]').fill('range trois choses'); await clic(page, '[data-a="eng-valider"]', ou); });
    await tantQue(page, '[data-a="eng-garder"]:not(.pris)', 8);
    if (await page.locator('.proposer select').count()) { await page.locator('.proposer select').selectOption({ index: 2 }); await clic(page, '[data-a="defi-proposer"]', ou); }
    if (await page.locator('[data-a="guetteurs"]').count()) await clic(page, '[data-a="guetteurs"]', ou);
  }
  if (t === 'cloture') { await clic(page, '.jeux .bt', ou); }
}

(async () => {
  fs.mkdirSync(CAPTURES, { recursive: true });
  const navigateur = await chromium.launch();
  for (const f of FORMATS) {
    console.log('Format ' + f.nom + ' (' + f.width + '×' + f.height + ')');
    const contexte = await navigateur.newContext({ viewport: { width: f.width, height: f.height } });
    const page = await contexte.newPage();
    page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|net::ERR/.test(m.text())) faute(`console (${f.nom}) : ${m.text()}`); });
    page.on('pageerror', (e) => faute(`exception (${f.nom}) : ${e.message}`));
    page.on('dialog', (d) => { faute(`boîte de dialogue native (${f.nom}) : ${d.message()}`); d.dismiss(); });
    await page.goto(URL_PAGE);
    await page.waitForSelector('.regie-barre');
    console.log('  le Récit, du premier au dernier pas');
    await recit(page, f);
    console.log('  « Aller à… » et les quatre étapes d\'effacement');
    await sauts(page, f);
    console.log('  le mode Libre : gestes, refus, conseil ordinaire puis minimal');
    await libre(page, f);
    console.log('  les conseils des étapes « tablette retournée » et « cahier »');
    await conseilsEffaces(page, f);
    await contexte.close();
  }
  await navigateur.close();
  if (fautes.length) { console.log('\nÉCHEC : ' + fautes.length + ' faute(s).'); process.exit(1); }
  console.log('\nParcours réussi : Récit complet, sauts, mode Libre et quatre conseils (ordinaire, minimal, tablette retournée, cahier), aux deux formats. Captures dans tests/captures/.');
})().catch((e) => { console.error(e); process.exit(1); });
