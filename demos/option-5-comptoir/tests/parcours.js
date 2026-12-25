/*
 * Test de parcours du démonstrateur « Le Comptoir » (option 5).
 *   node tests/parcours.js
 * Ouvre index.html en file://, échoue à la moindre erreur de console ou
 * exception de page, joue le Récit du premier au dernier pas, vérifie les
 * critères d'acceptation 13 à 33 du dossier (§ 11) et prend des captures
 * dans tests/captures/ (non suivies par git).
 */
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const RACINE = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(RACINE, 'index.html');
const CAPTURES = path.join(__dirname, 'captures');
const TOTAL = 33;

const echecs = [];
let verifs = 0;
function verifie(cond, message) {
  verifs += 1;
  if (!cond) { echecs.push(message); console.log('  ÉCHEC — ' + message); }
}
/* apostrophes et espaces typographiques ramenés à l'ordinaire, pour comparer des phrases */
function net(t) { return String(t || '').replace(/[\u2019\u2018]/g, "'").replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/[ \t]+/g, ' '); }

async function main() {
  fs.mkdirSync(CAPTURES, { recursive: true });
  const navigateur = await chromium.launch();
  const erreurs = [];

  async function ouvrir(viewport) {
    const contexte = await navigateur.newContext({ viewport });
    const page = await contexte.newPage();
    page.setDefaultTimeout(6000);
    page.on('console', (m) => { if (m.type() === 'error') { erreurs.push('console : ' + m.text()); } });
    page.on('pageerror', (e) => erreurs.push('exception : ' + e.message));
    page.on('dialog', (d) => { erreurs.push('boîte native : ' + d.type()); d.dismiss().catch(() => {}); });
    await page.goto(URL);
    await page.waitForSelector('.regie');
    return page;
  }
  const texte = async (page, sel) => net(await page.evaluate((s) => { const el = document.querySelector(s); return el ? el.innerText : ''; }, sel || 'body'));
  const compte = (page, sel) => page.locator(sel).count();
  const clic = async (page, sel) => { await page.locator(sel).first().click(); };
  const numero = async (page) => (await texte(page, '.regie__numero')).replace(/\s/g, '');
  const capture = (page, nom) => page.screenshot({ path: path.join(CAPTURES, nom + '.png') });
  const ecran = async (page, id) => {
    if (await page.locator('.dialogue').count()) { await page.keyboard.press('Escape'); }
    await clic(page, '.rail__lien[href="#' + id + '"]');
  };
  const cachet = async (page, id) => {
    const deja = await page.evaluate(() => CU.A.qui);
    if (deja === id) { return; }
    if (await page.locator('.qui__resume').isVisible()) { await clic(page, '.qui__resume'); }
    await clic(page, '.qui__liste [data-a="qui"][data-id="' + id + '"]');
  };
  const allerAuPas = async (page, n) => {
    /* par la régie : menu « Aller à… » pour les jalons, puis « Suivant » / « Précédent » */
    let cur = parseInt(await numero(page), 10);
    if (isNaN(cur)) { await clic(page, '[data-a="mode"][data-mode="recit"]'); cur = parseInt(await numero(page), 10); }
    while (cur < n) { await clic(page, '[data-a="pas-suivant"]'); cur += 1; }
    while (cur > n) { await clic(page, '[data-a="pas-precedent"]'); cur -= 1; }
    verifie((await numero(page)) === n + '/' + TOTAL, 'la régie devrait afficher ' + n + ' / ' + TOTAL);
  };
  const sain = async (page, ou) => {
    const t = await texte(page);
    verifie(!/undefined|NaN|\[object|null\b/.test(t), ou + ' : un texte « undefined », « NaN », « null » ou « [object » est affiché');
  };

  /* ================= tablette paysage ================= */
  const page = await ouvrir({ width: 1180, height: 820 });

  /* 13 — chargement, Récit de 1 à 33 puis retour */
  console.log('Critère 13 — Récit de 1 à ' + TOTAL + ', puis retour');
  verifie((await numero(page)) === '1/' + TOTAL, 'le Récit devrait s\u2019ouvrir au pas 1');
  verifie((await texte(page, '.regie__etiquette')) === 'Démonstrateur — famille fictive', 'étiquette de la régie');
  const vus = {};
  for (let n = 1; n <= TOTAL; n++) {
    if (n > 1) { await clic(page, '[data-a="pas-suivant"]'); }
    verifie((await numero(page)) === n + '/' + TOTAL, 'pas ' + n + ' : numéro de la régie');
    verifie((await compte(page, '.legende')) === 1, 'pas ' + n + ' : la légende devrait être affichée au-dessus de la régie');
    await sain(page, 'pas ' + n);
    vus[n] = { corps: await texte(page), ecran: await page.evaluate(() => CU.A.ecran) };

    /* 16 — jamais deux bourses à l'écran pendant la semaine 1 */
    if (n >= 3 && n <= 13) {
      const bourses = (await compte(page, '.colonne__bourse')) + (await compte(page, '.bourse__titre')) + (await compte(page, '.releve .compteur--galet'));
      verifie(bourses <= 1, 'pas ' + n + ' : ' + bourses + ' bourses visibles (critère 16)');
    }
    if (n === 2) {
      verifie((await texte(page, '.pied')).includes('Fermeture du comptoir : dimanche 2 janvier 2028'), 'pas 2 : pied « Fermeture du comptoir : dimanche 2 janvier 2028 » (critère 14)');
    }
    if (n === 3) { await capture(page, 'tablette-03-ardoise'); }
    if (n === 4) {
      const t = vus[n].corps;
      verifie(t.includes("Bourse d'Emma : 3 galets"), 'pas 4 : « Bourse d\u2019Emma : 3 galets » (critère 15)');
      verifie(/À remettre[^\n]*histoire/i.test(await texte(page, '.bons')), 'pas 4 : un bon « histoire du soir » à remettre (critère 15)');
      await capture(page, 'tablette-04-comptoir');
    }
    if (n === 9) {
      verifie((await texte(page, '.dialogue')).includes("25 de trop : demain, il t'en reste 35"), 'pas 9 : le sablier de Jules dit « 25 de trop : demain, il t\u2019en reste 35 » (critère 17)');
      verifie((await compte(page, '.dialogue .simule')) >= 1, 'pas 9 : le sablier est étiqueté « simulé »');
      await capture(page, 'tablette-09-sablier');
    }
    if (n === 10) {
      const c = await texte(page, '.carnet');
      verifie(/Emma/.test(c) && /Ilyès/.test(c) && c.includes('jeudi 7 janvier'), 'pas 10 : le merci d\u2019Emma à Ilyès daté du jeudi 7 janvier (critère 18)');
      verifie(!/\b\d+ (merci|mot)s?\b|total|classement/i.test(await texte(page, '#ecran')), 'pas 10 : le Carnet ne porte ni compteur ni total (critère 18)');
      await capture(page, 'tablette-10-carnet');
    }
    if (n === 15) {
      verifie((await compte(page, '.releve')) === 1, 'pas 15 : un seul relevé visible (critère 19)');
      const r = await texte(page, '.releve');
      verifie(r.includes('Relevé de Karim'), 'pas 15 : c\u2019est le relevé de Karim');
      const i = r.indexOf("Ce que je n'ai pas tenu");
      verifie(i >= 0 && i < r.indexOf('Galets gagnés'), 'pas 15 : le relevé de Karim commence par « Ce que je n\u2019ai pas tenu » (critère 19)');
      await capture(page, 'tablette-15-releve');
    }
    if (n === 16) {
      const t = vus[n].corps;
      verifie(t.includes('Grande Caisse : 82 briques pour un objectif de 78'), 'pas 16 : « Grande Caisse : 82 briques pour un objectif de 78 » (critère 20)');
      verifie(/Reste\s+57\s+briques/.test(t), 'pas 16 : reste 57 briques après le vote (critère 20)');
      await capture(page, 'tablette-16-caisse');
    }
    if (n === 18) {
      await capture(page, 'tablette-18-paliers');
      await ecran(page, 'escalier');
      const cartes = await page.$$eval('.marche-carte', (els) => els.map((x) => x.innerText));
      const dos = net(cartes.find((x) => /Dos de Karim/.test(x.replace(/\u2019/g, "'"))) || '');
      verifie(/pas à pas/.test(dos), 'pas 18 : le Dos de Karim est au palier 1, pas à pas (critère 21)');
      verifie(dos.includes('Un palier de moins pour deux semaines. Ta bourse ne bouge pas.'), 'pas 18 : la phrase du retour sur le Dos de Karim (critère 21)');
      verifie((await numero(page)) === '18/' + TOTAL, 'pas 18 : changer d\u2019écran ne quitte pas le Récit');
      await capture(page, 'tablette-18-escalier-karim');
    }
    if (n === 21) {
      verifie((await compte(page, '[data-colonne="emma"]')) === 0 && (await compte(page, '[data-colonne="jules"]')) === 0, 'pas 21 : pas de colonne pour Emma ni Jules, absents (critère 22)');
      verifie(/en sommeil/.test(await texte(page, '.bandeau')), 'pas 21 : les cachets des absents sont « en sommeil » (critère 22)');
    }
    if (n === 22) {
      verifie(/Jour de reprise/.test(await texte(page, '[data-colonne="emma"]')), 'pas 22 : la colonne d\u2019Emma porte « Jour de reprise » (critère 22)');
      verifie(/Jour de reprise/.test(await texte(page, '[data-colonne="jules"]')), 'pas 22 : la colonne de Jules porte « Jour de reprise » (critère 22)');
      verifie(!/Jour de reprise/.test(await texte(page, '[data-colonne="ilyes"]')), 'pas 22 : pas de reprise pour Ilyès');
      await capture(page, 'tablette-22-reprise');
    }
    if (n === 23) { await capture(page, 'tablette-23-escalier'); }
    if (n === 24) {
      /* une ligne par adulte ; les colonnes suivent l'ordre Emma, Ilyès, Jules, Sophie, Karim ; un zéro est un cercle vide */
      const lignes = await page.$$eval('.registre--rappels tbody tr', (els) => els.map((x) => x.querySelector('th').textContent.trim() + ' : ' +
        Array.from(x.querySelectorAll('td')).map((td) => td.querySelector('.zero') ? '0' : td.textContent.trim()).join(' ')));
      const karim = lignes.find((x) => /Karim :/.test(x)) || '';
      verifie(/Karim : 6 9 0 /.test(karim), 'pas 24 : rappels de Karim — 9 à Ilyès, 6 à Emma, 0 à Jules (critère 23) ; lu : « ' + karim + ' »');
      const m = await page.evaluate(() => CU.A.etat.cumul.rappels.karim);
      verifie(m && m.ilyes === 9 && m.emma === 6 && !m.jules, 'pas 24 : cumul des rappels de Karim dans l\u2019état (9, 6, 0)');
      await capture(page, 'tablette-24-journal');
    }
    if (n === 27) {
      const cartes = await page.$$eval('.marche-carte', (els) => els.map((x) => x.innerText));
      const matin = net(cartes.find((x) => /Matin d.Ilyès/.test(x)) || '');
      verifie(/ACQUIS/.test(matin) && /D02/.test(matin), 'pas 27 : le Matin d\u2019Ilyès porte le tampon « ACQUIS » et le droit D02 (critère 24)');
      await capture(page, 'tablette-27-acquis');
    }
    if (n === 28) {
      verifie((await compte(page, '[data-a="ligne-faite"]')) === 0, 'pas 28 : plus de bouton « Fait » sur les lignes (critère 25)');
      verifie((await compte(page, '[data-colonne="emma"] .moitie')) === 2, 'pas 28 : le Matin d\u2019Emma montre deux moitiés (critère 25)');
      await capture(page, 'tablette-28-demi-palier');
      await ecran(page, 'comptoir');
      verifie(!/Petit étal du soir/.test(await texte(page, '.onglets')), 'pas 28 : le petit étal a disparu (critère 25)');
    }
    if (n === 29) { await capture(page, 'tablette-29-mois6'); }
    if (n === 31) {
      await capture(page, 'tablette-31-escalier');
      await ecran(page, 'ardoise');
      const t = await texte(page, '#ecran');
      verifie(t.includes('Prochaine sortie : samedi 24 juillet'), 'pas 31 : « Prochaine sortie : samedi 24 juillet » remplace la Caisse (critère 26)');
      verifie(!/Grande Caisse : \d+ briques?/.test(t), 'pas 31 : la Caisse n\u2019est plus affichée sur l\u2019Ardoise (critère 26)');
      await capture(page, 'tablette-31-sortie');
    }
    if (n === 32) {
      verifie((await compte(page, '[data-a="routine-nouvelle"]')) === 0, 'pas 32 : plus de bouton « Nouvelle routine » (critère 26)');
      const fermes = await page.evaluate(() => CU.A.etat.membres.filter((m) => m.etal === 'ferme').map((m) => m.id));
      verifie(fermes.length === 4, 'pas 32 : quatre étals fermés (critère 26) — lu ' + fermes.length);
      await ecran(page, 'comptoir');
      for (const id of fermes) {
        await cachet(page, id);
        verifie(/fermé/i.test(await texte(page, '#ecran')), 'pas 32 : l\u2019étal de ' + id + ' se lit « fermé » au Comptoir (critère 26)');
      }
      verifie((await numero(page)) === '32/' + TOTAL, 'pas 32 : choisir un cachet ne quitte pas le Récit');
      await capture(page, 'tablette-32-etal-ferme');
    }
    if (n === 33) {
      verifie((await compte(page, '.regles-maison li')) === 5, 'pas 33 : cinq règles de maison (critère 27)');
      verifie((await compte(page, '.acquis-liste li')) >= 8, 'pas 33 : les droits acquis sont listés (critère 27)');
      verifie(/acquis le \d+ \w+ 2027/.test(await texte(page, '.acquis-liste')), 'pas 33 : les acquis sont datés (critère 27)');
      verifie((await compte(page, '.etal')) === 0 && (await compte(page, '.sablier-pastille')) === 0, 'pas 33 : ni étal ni sablier (critère 27)');
      verifie(await page.locator('[data-a="pas-suivant"]').isDisabled(), 'pas 33 : « Suivant » est inactif au dernier pas');
      await capture(page, 'tablette-33-ce-qui-reste');
      for (const id of ['comptoir', 'marche', 'escalier', 'journal', 'regles', 'carnet']) {
        await ecran(page, id); await sain(page, 'pas 33, écran ' + id);
        verifie((await compte(page, '.etal__ligne')) === 0, 'pas 33, écran ' + id + ' : aucun étal');
      }
    }
  }
  /* chaque écran, à chaque pas, sans texte cassé */
  for (let n = TOTAL; n >= 1; n--) {
    if (n < TOTAL) { await clic(page, '[data-a="pas-precedent"]'); }
    verifie((await numero(page)) === n + '/' + TOTAL, 'retour au pas ' + n);
    if (n % 4 === 1) {
      for (const id of ['ardoise', 'comptoir', 'carnet', 'marche', 'regles', 'journal', 'escalier']) { await ecran(page, id); await sain(page, 'pas ' + n + ', écran ' + id); }
    }
  }
  verifie(await page.locator('[data-a="pas-precedent"]').isDisabled(), 'pas 1 : « Précédent » est inactif');
  /* le retour rend le même écran qu'à l'aller */
  await allerAuPas(page, 7);
  verifie((await texte(page)) === vus[7].corps, 'revenir au pas 7 rend exactement l\u2019écran de l\u2019aller');

  /* menu « Aller à… » */
  console.log('Régie — Aller à…, replier, onglets des Règles');
  await clic(page, '[data-a="aller-menu"]');
  const entrees = await page.$$eval('.regie__menu button', (els) => els.map((x) => x.textContent));
  verifie(entrees.length >= 12 && /J0/.test(entrees[0]) && entrees.some((x) => /Mois 12/i.test(x)), 'le menu « Aller à… » liste J0, les jours de la semaine 1 et les mois 1, 3, 6, 12');
  await page.locator('.regie__menu button', { hasText: /Mois 3/i }).click();
  verifie((await numero(page)) === '25/' + TOTAL, '« Aller à… Mois 3 » mène au pas 25');
  await clic(page, '[data-a="regie-plier"]');
  verifie((await compte(page, '.regie-pastille')) === 1 && (await compte(page, '.regie')) === 0, 'la régie repliée laisse une pastille « Régie »');
  await clic(page, '.regie-pastille');
  verifie((await compte(page, '.regie')) === 1, 'la pastille rouvre la régie');
  const h = await page.evaluate(() => document.querySelector('.regie').getBoundingClientRect().height);
  verifie(Math.round(h) === 56, 'la régie dépliée fait 56 px de haut (lu ' + h + ')');

  /* 31 — les éléments simulés sont étiquetés */
  console.log('Critère 31 — étiquettes « simulé », aucune boîte native');
  await allerAuPas(page, 1);
  await ecran(page, 'regles');
  for (const o of ['bareme', 'reglages', 'equite', 'maison', 'ratio', 'calendrier']) {
    await clic(page, '.onglet[data-id="' + o + '"]'); await sain(page, 'Règles, onglet ' + o);
    if (o === 'bareme') {
      verifie(/simulé/i.test(await texte(page, '#ecran')), 'Règles, barème : le tableau de la cuisine est étiqueté « simulé »');
      await capture(page, 'tablette-01-bareme');
    }
  }
  await allerAuPas(page, 4);
  verifie(/simulé dans ce démonstrateur/i.test(await texte(page, '.bourse')), 'Comptoir : le bocal est étiqueté « simulé dans ce démonstrateur »');
  const sources = ['ui.js', 'ecrans.js', 'marche.js', 'dialogues.js', 'icones.js', 'demarrage.js', 'engine.js', 'data.js'].map((f) => fs.readFileSync(path.join(RACINE, 'js', f), 'utf8')).join('\n') + fs.readFileSync(path.join(RACINE, 'index.html'), 'utf8');
  verifie(!/\b(alert|confirm|prompt)\s*\(|window\.print|window\.open|\bfetch\s*\(|type="module"|\bimport\s/.test(sources), 'aucun alert, confirm, prompt, window.print, window.open, fetch ni module dans les sources');

  /* 28 — mode Libre : on ne touche pas la colonne d'un autre (un lundi, jour d'école) */
  console.log('Critères 28 et 29 — mode Libre');
  await allerAuPas(page, 3);
  await clic(page, '[data-a="mode"][data-mode="libre"]');
  await cachet(page, 'emma');
  const avantRefus = await page.evaluate(() => JSON.stringify(CU.A.etat.jour) + JSON.stringify(CU.A.etat.bourses));
  await clic(page, '[data-colonne="ilyes"] [data-a="bloc"]');
  verifie((await texte(page, '#avis')).includes("Ce n'est pas ta colonne."), 'Libre : Emma touche une routine d\u2019Ilyès — « Ce n\u2019est pas ta colonne. » (critère 28) ; lu : « ' + (await texte(page, '#avis')) + ' »');
  verifie(avantRefus === await page.evaluate(() => JSON.stringify(CU.A.etat.jour) + JSON.stringify(CU.A.etat.bourses)), 'Libre : le geste refusé ne change rien');
  await capture(page, 'tablette-libre-refus');
  /* un geste accepté : Emma pose une étape de son soir */
  await clic(page, '[data-colonne="emma"] [data-a="etape"]:not(.etape--heure):not(.etape--tard)');
  verifie(avantRefus !== await page.evaluate(() => JSON.stringify(CU.A.etat.jour) + JSON.stringify(CU.A.etat.bourses)), 'Libre : Emma pose une de ses étapes, un galet tombe');
  await allerAuPas(page, 13);
  await clic(page, '[data-a="mode"][data-mode="libre"]');
  verifie((await compte(page, '[data-a="jour-suivant"]')) === 1 && (await compte(page, '[data-a="semaine-suivante"]')) === 1, 'en mode Libre, la régie offre « Jour suivant » et « Semaine suivante »');
  await cachet(page, 'ilyes');
  await ecran(page, 'comptoir');
  await clic(page, '.onglet[data-id=\"personnel\"]');
  verifie((await texte(page, '.bourse')).includes("Bourse d'Ilyès : 32 galets"), 'Libre, pas 13 : la bourse d\u2019Ilyès est à 32');
  await clic(page, '[data-a="ouvrir"][data-d="echange"][data-ligne="P03"]');
  await clic(page, '.dialogue [data-a="echange-oui"]');
  verifie((await texte(page, '.bourse')).includes("Bourse d'Ilyès : 12 galets"), 'Libre, pas 13 : après l\u2019échange de P03, la bourse d\u2019Ilyès passe de 32 à 12 (critère 28)');
  verifie((await page.evaluate(() => CU.A.etat.bourses.ilyes)) === 12, 'Libre : l\u2019état porte 12 galets pour Ilyès');
  await capture(page, 'tablette-libre-echange');
  await cachet(page, 'emma');
  await ecran(page, 'ardoise');
  await clic(page, '[data-colonne="ilyes"] [data-a="ligne-faite"]');
  verifie(/Cette ligne est à Ilyès/.test(await texte(page, '#avis')), 'Libre : Emma ne valide pas une ligne d\u2019Ilyès — le refus dit pourquoi');

  /* 29 — ce qu'on ne peut pas faire */
  const boutons = async () => net((await page.$$eval('button, a.btn', (els) => els.map((x) => x.innerText + ' ' + (x.getAttribute('aria-label') || '')))).join(' | '));
  for (const id of ['ardoise', 'comptoir', 'journal', 'escalier', 'regles', 'carnet']) {
    await ecran(page, id);
    const b = await boutons();
    verifie(!/donner un galet|retirer|enlever un galet|amende|payer|pénalité|sanction/i.test(b), 'Libre, écran ' + id + ' : aucun bouton pour donner ou retirer un galet, ni payer une aide (critère 29)');
  }
  await cachet(page, 'emma');
  await clic(page, '[data-a="merci-ouvrir"]');
  const forme = await texte(page, '.merci-forme');
  verifie((await compte(page, '.merci-forme [data-a="merci-de"], .merci-forme select')) === 0, 'Carnet : on n\u2019écrit pas un merci au nom d\u2019un autre (critère 29)');
  verifie((await compte(page, '.merci-forme [data-a="merci-a"][data-id="emma"]')) === 0, 'Carnet : on ne s\u2019écrit pas un merci à soi-même');
  verifie(/simulé/i.test(forme), 'Carnet : la dictée est étiquetée « simulé »');
  await clic(page, '.merci-forme [data-a="merci-a"][data-id="karim"]');
  await page.fill('#merci-texte', 'Merci pour les crêpes.');
  await clic(page, '[data-a="merci-inscrire"]');
  verifie((await texte(page, '.carnet')).includes('Merci pour les crêpes.'), 'Carnet : le merci écrit par Emma s\u2019inscrit');

  /* 30 — le Marché de 1 à 7 en mode Libre */
  console.log('Critère 30 — le Marché se joue de l\u2019étape 1 à l\u2019étape 7 en mode Libre');
  await clic(page, '[data-a="jour-suivant"]');
  verifie((await texte(page, '.regie__date')).includes('dim. 10 janv.'), 'Libre : « Jour suivant » mène au dimanche 10 janvier');
  await ecran(page, 'marche');
  await cachet(page, 'emma');
  await clic(page, '[data-a="marche-ouvrir"]');
  const etapeMarche = () => page.evaluate(() => CU.A.etat.marche && CU.A.etat.marche.etape);
  verifie((await etapeMarche()) === 1, 'Marché : ouvert à l\u2019étape 1');
  while (await compte(page, '[data-a="merci-suivant"]')) { await clic(page, '[data-a="merci-suivant"]'); }
  await sain(page, 'Marché, étape 1');
  /* un enfant qui n'est pas Caissier ne mène pas le Marché */
  await cachet(page, 'ilyes');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 1 && (await texte(page, '#avis')).length > 0, 'Marché : Ilyès, ni Caissier ni adulte, ne fait pas avancer l\u2019étape — et on lui dit pourquoi');
  await cachet(page, 'emma');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 2, 'Marché : étape 2, les relevés');
  verifie((await compte(page, '.releve')) === 1, 'Marché, étape 2 : un seul relevé à la fois');
  /* relevé de Karim : le Témoin contresigne */
  await clic(page, '.releve [data-a="contresigner"]');
  verifie(/CONTRESIGNÉ/i.test(await texte(page, '.releve')), 'Marché, étape 2 : le Témoin contresigne le relevé de Karim');
  /* relevé de Jules : il déclare ses jours, un adulte cosigne */
  await clic(page, '.releves-ordre [data-a="releve"][data-id="jules"]');
  await clic(page, '[data-a="jours"][data-r="jules-depart"][data-n="4"]');
  await clic(page, '.declaration:has([data-r="jules-depart"]) [data-a="declarer"][data-id="karim"]');
  await clic(page, '[data-a="jours"][data-r="jules-travail"][data-n="4"]');
  await clic(page, '.declaration:has([data-r="jules-travail"]) [data-a="declarer"][data-id="sophie"]');
  verifie(((await texte(page, '.releve')).match(/Déclaré : 4 jours sur 5/g) || []).length === 2, 'Marché, étape 2 : Jules déclare ses deux routines, cosignées');
  await capture(page, 'tablette-marche-2-releve-jules');
  await cachet(page, 'emma');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 3, 'Marché : étape 3, la Caisse et le vote');
  verifie((await texte(page, '#ecran')).includes('Grande Caisse : 82 briques pour un objectif de 78'), 'Marché, étape 3 : la Caisse annonce 82 briques pour un objectif de 78');
  await clic(page, '[data-a="vote-ouvrir"][data-ligne="C1"]');
  for (const id of ['emma', 'ilyes', 'jules', 'sophie']) { await clic(page, '.vote [data-a="voix"][data-id="' + id + '"]'); }
  await clic(page, '.vote [data-a="voix"][data-id="karim"]'); await clic(page, '.vote [data-a="voix"][data-id="karim"]');
  await capture(page, 'tablette-marche-3-vote');
  await clic(page, '[data-a="vote-compter"]');
  verifie((await page.evaluate(() => CU.C.soldeCaisse(CU.A.etat))) === 57, 'Marché, étape 3 : quatre voix pour, une contre — les crêpes sont votées, il reste 57 briques');
  await clic(page, '[data-a="viser"][data-ligne="C4"]');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 4, 'Marché : étape 4, les échanges');
  await sain(page, 'Marché, étape 4');
  await capture(page, 'tablette-marche-4-echanges');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 5, 'Marché : étape 5, les paliers');
  await clic(page, '[data-a="paliers"]');
  verifie((await compte(page, '.verdict')) === 10, 'Marché, étape 5 : dix routines, dix verdicts');
  verifie((await compte(page, '.verdict--descend')) === 1, 'Marché, étape 5 : une seule descente, le Dos de Karim');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 6, 'Marché : étape 6, les règles et les propositions');
  await sain(page, 'Marché, étape 6');
  await capture(page, 'tablette-marche-6-regles');
  await clic(page, '[data-a="marche-etape"]');
  verifie((await etapeMarche()) === 7, 'Marché : étape 7, les lignes');
  await cachet(page, 'ilyes');
  const prises = await compte(page, '[data-a="ligne-prendre"]');
  verifie(prises > 0, 'Marché, étape 7 : des lignes sont à prendre');
  await clic(page, '[data-a="ligne-prendre"]');
  await capture(page, 'tablette-marche-7-lignes');
  await cachet(page, 'emma');
  await clic(page, '[data-a="marche-clore"]');
  verifie((await etapeMarche()) === null, 'Marché : clos');
  verifie(/Marché clos/.test(await texte(page, '#ecran')), 'Marché : l\u2019écran dit « Marché clos »');
  await sain(page, 'Marché clos');
  /* la semaine suivante s'ouvre, à trois */
  await clic(page, '[data-a="jour-suivant"]');
  await ecran(page, 'ardoise');
  verifie((await texte(page, '.bandeau')).includes('lundi 11 janvier 2027') && (await compte(page, '.colonne')) === 3, 'Libre : lundi 11 janvier, semaine à trois, trois colonnes');
  await sain(page, 'Libre, lundi 11 janvier');
  await clic(page, '[data-a="semaine-suivante"]');
  verifie((await texte(page, '.bandeau')).includes('lundi 18 janvier 2027'), 'Libre : « Semaine suivante » mène au lundi 18 janvier');
  await sain(page, 'Libre, lundi 18 janvier');
  await capture(page, 'tablette-libre-semaine-suivante');

  /* les gestes rares : Trêve, levée, à voir dimanche, sablier, correction */
  console.log('Mode Libre — Trêve, levées, à voir dimanche, sablier, correction');
  await allerAuPas(page, 6);
  await clic(page, '[data-a="mode"][data-mode="libre"]');
  await ecran(page, 'ardoise');
  const etat = (f) => page.evaluate(f);
  await cachet(page, 'ilyes');
  await clic(page, '[data-colonne="ilyes"] .sablier-pastille');
  for (let i = 0; i < 4; i++) { await clic(page, '[data-a="sablier-plus"][data-n="15"]'); }
  await clic(page, '[data-a="sablier-arreter"]');
  verifie((await texte(page, '.dialogue')).includes("60 minutes. 10 de trop : demain, il t'en reste 40."), 'sablier d\u2019Ilyès : 60 minutes sur 50, « 10 de trop : demain, il t\u2019en reste 40 » ; lu : ' + (await texte(page, '.sablier-zone')));
  await page.keyboard.press('Escape');
  await cachet(page, 'sophie');
  await clic(page, '[data-a="ouvrir"][data-d="treve"]');
  await clic(page, '[data-a="treve-qui"][data-id="emma"]'); await clic(page, '[data-a="treve-qui"][data-id="ilyes"]');
  await clic(page, '[data-a="treve-dire"]');
  verifie(/simulé/i.test(await texte(page, '.dialogue')), 'Trêve : les dix minutes sont étiquetées « simulé »');
  await clic(page, '[data-a="treve-passe"]');
  await clic(page, '[data-a="treve-par"][data-id="emma"]'); await clic(page, '[data-a="treve-clore"]');
  const treve = await etat(() => CU.A.etat.treves[0]);
  verifie(treve && treve.reparation && treve.reparation.par === 'emma', 'Trêve : dite, puis close par une réparation choisie par Emma');
  verifie((await etat(() => JSON.stringify(CU.A.etat.bourses))) === (await etat(() => JSON.stringify(CU.RECIT[6].montre.bourses))), 'Trêve : ni gain ni perte, les bourses ne bougent pas');
  for (let i = 1; i <= 3; i++) {
    await ecran(page, 'ardoise');
    await clic(page, '[data-a="ouvrir"][data-d="levee"]');
    await clic(page, '[data-a="levee-regle"]'); await clic(page, '[data-a="levee-pour"][data-id="emma"]');
    if (i === 3) { verifie(/hors quota/i.test(await texte(page, '.dialogue')), 'levée : la troisième du mois s\u2019annonce « hors quota »'); }
    await clic(page, '[data-a="levee-declarer"]');
  }
  const levees = await etat(() => CU.A.etat.levees.map((l) => l.horsQuota));
  verifie(levees.length === 3 && levees[2] === true && !levees[0] && !levees[1], 'levées : deux dans le quota, la troisième hors quota');
  verifie(/hors quota/i.test(await texte(page, '#ecran')), 'levées : le Journal l\u2019écrit « hors quota »');
  await capture(page, 'tablette-libre-levees');
  await ecran(page, 'ardoise');
  await cachet(page, 'jules');
  await clic(page, '[data-a="ouvrir"][data-d="avoir"]');
  await page.fill('.dialogue textarea, .dialogue input[type="text"]', 'Le lave-vaisselle vaut plus que deux briques.');
  await clic(page, '[data-a="avoir-noter"]');
  verifie((await etat(() => CU.A.etat.aVoirDimanche.length)) === 2, 'à voir dimanche : la proposition de Jules est notée');
  verifie((await compte(page, '[data-a="ouvrir"][data-d="levee"]')) === 0, 'un enfant n\u2019a pas le bouton « Levée »');
  await ecran(page, 'journal');
  await clic(page, '.onglet[data-id="registre"]');
  const nAvant = await etat(() => CU.A.etat.journal.length);
  await clic(page, '[data-a="ouvrir"][data-d="correction"]');
  await clic(page, '[data-a="signer-cachet"][data-id="sophie"]'); await clic(page, '[data-a="signer-cachet"][data-id="karim"]');
  await clic(page, '[data-a="signer-inscrire"]');
  if (await compte(page, '.dialogue')) {
    /* la correction exige la signature de la personne concernée : on lit le refus, puis on signe comme il faut */
    const refus = await texte(page, '#avis');
    verifie(/deux signatures, dont celle d/.test(refus), 'correction : le refus dit qui doit signer — lu « ' + refus + ' »');
    const quiDoit = await etat(() => { const l = CU.A.etat.journal.filter((x) => x.n === +CU.A.dialogue.n)[0]; return l && l.qui; });
    await clic(page, '[data-a="signer-cachet"][data-id="karim"]'); await clic(page, '[data-a="signer-cachet"][data-id="' + quiDoit + '"]');
    await clic(page, '[data-a="signer-inscrire"]');
  }
  verifie((await etat(() => CU.A.etat.journal.length)) === nAvant + 1 && (await etat(() => CU.A.etat.journal.some((l) => l.corrige))), 'correction : une ligne de plus au registre, rien n\u2019est effacé');
  await sain(page, 'Journal après correction');

  /* la fermeture, en mode Libre, depuis octobre */
  console.log('Mode Libre — fermeture du comptoir depuis le pas 32');
  await allerAuPas(page, 32);
  await clic(page, '[data-a="mode"][data-mode="libre"]');
  await clic(page, '[data-a="jour-suivant"]');
  verifie((await texte(page, '#avis')).includes('Le Marché est ouvert'), 'Libre : « Jour suivant » est refusé tant que le Marché est ouvert');
  await ecran(page, 'marche');
  await cachet(page, await etat(() => CU.A.etat.semaine.caissier));
  for (let i = 0; i < 7 && (await compte(page, '[data-a="marche-etape"]')); i++) {
    if (await compte(page, '[data-a="paliers"]')) { await clic(page, '[data-a="paliers"]'); }
    await clic(page, '[data-a="marche-etape"]');
  }
  await clic(page, '[data-a="marche-clore"]');
  for (let i = 0; i < 12 && (await etat(() => CU.A.etat.horloge.date)) < '2027-12-27'; i++) { await clic(page, '[data-a="semaine-suivante"]'); }
  for (let i = 0; i < 8 && (await etat(() => CU.A.etat.horloge.date)) < '2028-01-02'; i++) { await clic(page, '[data-a="jour-suivant"]'); }
  verifie((await etat(() => CU.A.etat.horloge.date)) === '2028-01-02', 'Libre : on arrive au dimanche 2 janvier 2028');
  await ecran(page, 'marche');
  await cachet(page, await etat(() => CU.A.etat.semaine.caissier));
  await clic(page, '[data-a="marche-ouvrir"]');
  for (let i = 0; i < 5; i++) {
    if (await compte(page, '[data-a="paliers"]')) { await clic(page, '[data-a="paliers"]'); }
    await clic(page, '[data-a="marche-etape"]');
  }
  await clic(page, '[data-a="fermer-comptoir"]');
  verifie(/une routine attend sa suite/.test(await texte(page, '#avis')), 'fermeture : refusée tant qu\u2019une routine non acquise n\u2019a pas de suite');
  while (await compte(page, '[data-a="prolonger"]')) { await clic(page, '[data-a="prolonger"]'); }
  await clic(page, '[data-a="fermer-comptoir"]');
  await clic(page, '[data-a="confirmer-oui"]');
  verifie(await etat(() => CU.A.etat.comptoir.ferme), 'fermeture : le comptoir est fermé');
  await ecran(page, 'ardoise');
  verifie((await texte(page, '.entete')).includes('Ce qui reste') && (await compte(page, '.regles-maison li')) === 5, 'fermeture : l\u2019Ardoise devient « Ce qui reste »');
  await clic(page, '[data-a="ouvrir"][data-d="cloture"]');
  verifie(/Comptoir ouvert le 3 janvier 2027, fermé le 2 janvier 2028/.test(await texte(page, '.dialogue')), 'fermeture : le relevé de clôture se lit');
  await sain(page, 'relevé de clôture');
  await capture(page, 'tablette-libre-cloture');
  await page.keyboard.press('Escape');

  /* mémoire locale : l'état survit au rechargement ; Réinitialiser efface */
  await allerAuPas(page, 13);
  await clic(page, '[data-a="mode"][data-mode="libre"]');
  for (let i = 0; i < 2; i++) { await clic(page, '[data-a="jour-suivant"]'); }
  await clic(page, '[data-a="semaine-suivante"]');
  console.log('Mémoire locale et réinitialisation');
  await page.reload(); await page.waitForSelector('.regie');
  verifie((await texte(page, '.bandeau')).includes('lundi 18 janvier 2027'), 'après rechargement, on retrouve le lundi 18 janvier (mémoire locale)');
  await clic(page, '[data-a="reinitialiser"]');
  verifie(/Tout effacer/.test(await texte(page, '[data-a="reinitialiser"]')), 'Réinitialiser demande une seconde touche en mode Libre');
  await clic(page, '[data-a="reinitialiser"]');
  verifie((await numero(page)) === '1/' + TOTAL, 'Réinitialiser ramène au pas 1 du Récit');

  /* 32 — cibles tactiles, focus visible */
  console.log('Critère 32 — cibles tactiles de 44 px, focus visible');
  const petites = async (pg) => pg.evaluate(() => {
    const r = [];
    document.querySelectorAll('button, a[href], select, textarea, input, summary').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height || getComputedStyle(el).visibility === 'hidden') { return; }
      if (el.classList.contains('evitement')) { return; }
      if (b.height < 43.5 || b.width < 43.5) { r.push((el.className || el.tagName) + ' « ' + (el.innerText || el.getAttribute('aria-label') || '').slice(0, 24) + ' » ' + Math.round(b.width) + '×' + Math.round(b.height)); }
    });
    return r;
  });
  for (const n of [3, 4, 14, 15, 16, 18, 24, 28, 29]) {
    await allerAuPas(page, n);
    const p = await petites(page);
    verifie(p.length === 0, 'pas ' + n + ' (tablette) : cibles de moins de 44 px — ' + p.slice(0, 4).join(' ; '));
  }
  await allerAuPas(page, 3);
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  const anneau = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle + ' ' + s.outlineWidth; });
  verifie(/solid 3px/.test(anneau), 'le focus clavier est visible (anneau de 3 px) — lu « ' + anneau + ' »');
  const css = fs.readFileSync(path.join(RACINE, 'css', 'comptoir.css'), 'utf8');
  verifie(/prefers-reduced-motion:\s*reduce/.test(css), 'la feuille de style respecte prefers-reduced-motion');

  /* 33 — priorité 2 : chez les Morel */
  console.log('Critère 33 — chez les Morel (mode Libre, état préchargé)');
  await clic(page, '[data-a="aller-menu"]');
  await page.locator('.regie__menu button', { hasText: /Morel/ }).click();
  await sain(page, 'Morel, Ardoise');
  verifie(/Caisse : 181 briques/.test(await texte(page, '#ecran')), 'Morel : la Caisse est à 181 briques');
  await capture(page, 'tablette-morel-ardoise');
  await ecran(page, 'journal');
  await clic(page, '.onglet[data-id=\"levees\"]');
  const leveesMorel = await texte(page, '#ecran');
  verifie((await page.$$eval('.levee', (els) => els.filter((x) => /Julien/.test(x.innerText)).length)) === 3, 'Morel : trois levées de Julien au Journal');
  verifie(/hors quota/i.test(leveesMorel), 'Morel : une levée « hors quota »');
  await cachet(page, 'claire');
  await clic(page, '.onglet[data-id=\"miroir\"]');
  const miroir = await page.$$eval('.miroir__colonne', (els) => els.map((x) => x.innerText.replace(/\s+/g, ' ')));
  const cl = miroir.find((x) => /Claire/.test(x)) || '', ju = miroir.find((x) => /Julien/.test(x)) || '';
  verifie(/Rappels donnés 14\b/i.test(cl) && /Rappels donnés 1\b/i.test(ju), 'Morel, Miroir : rappels 14 (Claire) et 1 (Julien) — lu « ' + cl + ' » / « ' + ju + ' »');
  verifie(/Levées[^\d]*0?\b/i.test(cl) && /Levées[^\d]*3\b/i.test(ju), 'Morel, Miroir : levées 0 (Claire) et 3 (Julien)');
  await capture(page, 'tablette-morel-miroir');
  for (const id of ['ardoise', 'comptoir', 'carnet', 'marche', 'regles', 'escalier']) { await ecran(page, id); await sain(page, 'Morel, écran ' + id); }
  await cachet(page, 'hugo');
  await ecran(page, 'marche');
  await clic(page, '[data-a="marche-ouvrir"]');
  verifie((await etapeMarche()) === 1, 'Morel : le Marché du dimanche 31 janvier s\u2019ouvre');
  await sain(page, 'Morel, Marché ouvert');
  await clic(page, '[data-a="reinitialiser"]'); await clic(page, '[data-a="reinitialiser"]');
  verifie((await numero(page)) === '1/' + TOTAL, 'retour aux Petit-Diallo par « Réinitialiser »');
  await page.context().close();

  /* ================= téléphone ================= */
  console.log('Téléphone 390 × 844');
  const tel = await ouvrir({ width: 390, height: 844 });
  await tel.evaluate(() => { try { localStorage.clear(); } catch (e) { /* sans mémoire */ } });
  await tel.reload(); await tel.waitForSelector('.regie');
  for (let n = 1; n <= TOTAL; n++) {
    if (n > 1) { await clic(tel, '[data-a="pas-suivant"]'); }
    await sain(tel, 'téléphone, pas ' + n);
    const deborde = await tel.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    verifie(deborde <= 1, 'téléphone, pas ' + n + ' : la page déborde en largeur de ' + deborde + ' px');
    if ([3, 4, 9, 10, 15, 16, 18, 23, 24, 27, 28, 33].includes(n)) { await capture(tel, 'telephone-' + String(n).padStart(2, '0')); }
    if (n === 3) {
      verifie((await tel.locator('.colonne:visible').count()) === 1, 'téléphone : une colonne de l\u2019Ardoise à la fois');
      await clic(tel, '.colonnes-points .point >> nth=2');
      verifie(/Jules/.test(await texte(tel, '.colonne.est-courante')), 'téléphone : les points changent de colonne');
      const p = await petites(tel);
      verifie(p.length === 0, 'téléphone, pas 3 : cibles de moins de 44 px — ' + p.slice(0, 4).join(' ; '));
    }
    if (n === 15 || n === 24 || n === 28) {
      const p = await petites(tel);
      verifie(p.length === 0, 'téléphone, pas ' + n + ' : cibles de moins de 44 px — ' + p.slice(0, 4).join(' ; '));
    }
  }
  await cachet(tel, 'emma');
  verifie((await tel.evaluate(() => CU.A.qui)) === 'emma', 'téléphone : la feuille « Qui touche ? » choisit un cachet');
  await tel.context().close();

  /* ================= sans mémoire locale ================= */
  console.log('Sans mémoire locale');
  const ctx = await navigateur.newContext({ viewport: { width: 1180, height: 820 } });
  await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('mémoire refusée'); } }); });
  const sans = await ctx.newPage();
  sans.on('console', (m) => { if (m.type() === 'error') { erreurs.push('console (sans mémoire) : ' + m.text()); } });
  sans.on('pageerror', (e) => erreurs.push('exception (sans mémoire) : ' + e.message));
  await sans.goto(URL); await sans.waitForSelector('.regie');
  await clic(sans, '[data-a="pas-suivant"]'); await clic(sans, '[data-a="pas-suivant"]');
  await clic(sans, '[data-a="mode"][data-mode="libre"]');
  await cachet(sans, 'ilyes');
  await clic(sans, '[data-colonne="ilyes"] [data-a="bloc"]');
  verifie((await sans.evaluate(() => CU.A.mode)) === 'libre' && (await numero(sans)) === '–/' + TOTAL, 'sans mémoire locale, le démonstrateur fonctionne (Récit puis Libre)');
  await ctx.close();

  await navigateur.close();

  verifie(erreurs.length === 0, 'erreurs de console ou exceptions : ' + erreurs.slice(0, 6).join(' | '));
  console.log('');
  if (echecs.length) {
    console.log(echecs.length + ' échec(s) sur ' + verifs + ' vérifications :');
    echecs.forEach((e) => console.log(' - ' + e));
    process.exit(1);
  }
  console.log('Parcours réussi : ' + verifs + ' vérifications, aucune erreur de console. Captures dans tests/captures/.');
}

main().catch((e) => { console.error('Le parcours a échoué :', e); process.exit(1); });
