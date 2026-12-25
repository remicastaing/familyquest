/* Parcours de bout en bout : node tests/parcours.js
 *
 * Ouvre index.html en file://, échoue à la moindre erreur de console ou
 * exception de page, joue le Récit du premier au dernier pas, vérifie qu'aucun
 * texte « undefined » ou « NaN » n'apparaît, puis agit en mode Libre (gestes,
 * plaques, Établi complet, Lefèvre). Les captures vont dans tests/captures/.
 */
"use strict";
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");
const D = require("../js/data.js");
const E = require("../js/engine.js");

const URL_PAGE = "file://" + path.resolve(__dirname, "..", "index.html");
const CAPTURES = path.join(__dirname, "captures");
const FORMATS = { tel: { width: 390, height: 844 }, tab: { width: 1180, height: 820 } };
const erreurs = [];
let verifications = 0;

function verifier(cond, message) {
  verifications++;
  if (!cond) { erreurs.push(message); console.log("  ÉCHEC : " + message); }
}

async function ouvrir(navigateur, format) {
  const contexte = await navigateur.newContext({ viewport: FORMATS[format], deviceScaleFactor: 2, hasTouch: format === "tel" });
  // Les polices distantes sont facultatives : hors ligne, la page doit tenir avec ses polices de repli.
  await contexte.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ status: 200, contentType: "text/css", body: "" }));
  const page = await contexte.newPage();
  page.on("console", m => { if (m.type() === "error") erreurs.push("[" + format + "] console : " + m.text()); });
  page.on("pageerror", e => erreurs.push("[" + format + "] exception : " + e.message));
  page.on("dialog", d => { erreurs.push("[" + format + "] boîte de dialogue interdite : " + d.message()); d.dismiss(); });
  await page.goto(URL_PAGE);
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* rien */ } });
  await page.reload();
  await page.waitForSelector(".regie-pas");
  // la typographie pose des espaces insécables : les comparaisons de texte n'en tiennent pas compte
  const lire = page.textContent.bind(page);
  page.textContent = async (...a) => ((await lire(...a)) || "").replace(/\u00a0/g, " ");
  // le premier regard : l'accueil présente l'option et la famille, puis laisse la place à la légende du pas 1
  const accueil = await page.textContent("#legende");
  verifier(accueil.includes("Le Compagnonnage") && accueil.includes("Élodie Garnier") && accueil.includes("Suivant"), "[" + format + "] l'accueil présente l'option, la famille et quoi toucher");
  await capture(page, format + "-accueil");
  await page.click('.regie [data-r="pas"][data-delta="1"]');
  verifier((await page.textContent(".regie-pas")).trim() === "1 / 35" && (await page.textContent("#legende")).includes("Pas 1"), "[" + format + "] « Suivant » referme l'accueil et montre le pas 1");
  return page;
}
async function capture(page, nom) {
  await page.waitForTimeout(220);
  await page.screenshot({ path: path.join(CAPTURES, nom + ".png") });
}
// Rien d'indéfini à l'écran, pas de débordement horizontal.
async function sain(page, ou) {
  const r = await page.evaluate(() => {
    const t = document.body.innerText;
    const m = t.match(/.{0,30}(undefined|NaN|\[object|null\b).{0,30}/);
    const html = document.getElementById("cadre").innerHTML.match(/.{0,40}(undefined|NaN|\[object).{0,20}/);
    const ecran = document.getElementById("ecran");
    // cibles tactiles : 44 px au moins, pour tout ce qui se touche et se voit
    const petits = [];
    document.querySelectorAll("#cadre button, #cadre select, #cadre summary, #cadre input, #cadre textarea, #cadre [role=button]").forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || getComputedStyle(el).visibility === "hidden") return;
      if (r.height < 43.5 || r.width < 43.5) petits.push((el.className.baseVal !== undefined ? el.className.baseVal : el.className) + " " + Math.round(r.width) + "×" + Math.round(r.height));
    });
    return { texte: m ? m[0] : null, html: html ? html[0] : null, petits: petits.slice(0, 3),
             large: document.documentElement.scrollWidth - window.innerWidth,
             ecran: ecran.scrollWidth - ecran.clientWidth,
             regie: (() => { const r = document.getElementById("regie"); return r.hidden ? 0 : r.scrollWidth - r.clientWidth; })() };
  });
  verifier(!r.texte, ou + " : texte suspect « " + r.texte + " »");
  verifier(!r.html, ou + " : HTML suspect « " + r.html + " »");
  verifier(!r.petits.length, ou + " : cible de moins de 44 px : " + r.petits.join(" ; "));
  verifier(r.large <= 0, ou + " : la page déborde de " + r.large + " px");
  verifier(r.ecran <= 0, ou + " : l'écran déborde de " + r.ecran + " px");
  verifier(r.regie <= 0, ou + " : la régie déborde de " + r.regie + " px");
}
async function onglet(page, nom) { await page.click('.onglet[data-ecran="' + nom + '"]'); }
async function avisContient(page, texte, ou) {
  await page.waitForTimeout(120);
  const t = await page.textContent("#avis");
  verifier(t.includes(texte), ou + " : avis attendu « " + texte + " », lu « " + t + " »");
}
async function etat(page) { return page.evaluate(() => window.FQ_APP.st.etat); }

// ---------------------------------------------------------------- le Récit
async function recit(page, format) {
  console.log("Récit, " + format);
  const aCapturer = { 1: "carnet-elodie-j0", 2: "carnet-tom-j0", 3: "trousseau-tom-j0", 4: "maison-j0", 5: "carnet-tom-lundi", 10: "maison-jeudi",
                      11: "etabli-temps2", 12: "etabli-temps4", 13: "livre", 15: "carnet-tom-dimanche", 17: "carnet-tom-pret", 19: "trousseau-tom-mois1",
                      22: "maison-usages", 24: "etabli-reprise", 27: "trousseau-mois3", 28: "trousseau-reprise", 31: "maison-mois6",
                      32: "trousseau-attend-age", 34: "livre-de-la-maison", 35: "maison-sommeil" };
  for (let n = 1; n <= D.RECIT.length; n++) {
    const pas = D.RECIT[n - 1], ou = "[" + format + "] pas " + n;
    verifier((await page.textContent(".regie-pas")).trim() === n + " / " + D.RECIT.length, ou + " : numéro du pas");
    verifier((await page.textContent(".regie-date")).trim() === E.dateFr(E.etatAuPas(n).date), ou + " : date simulée");
    verifier((await page.textContent("#legende")).includes(pas.legende.slice(0, 40)), ou + " : légende affichée");
    const visible = await page.evaluate(() => document.getElementById("etabli").hidden ? document.getElementById("ecran").className : "etabli");
    verifier(visible.includes(pas.ecran), ou + " : écran attendu « " + pas.ecran + " », affiché « " + visible + " »");
    await sain(page, ou);
    if (aCapturer[n]) await capture(page, format + "-" + String(n).padStart(2, "0") + "-" + aCapturer[n]);
    if (n < D.RECIT.length) await page.click('.regie [data-r="pas"][data-delta="1"]');
  }
  // un pas en arrière : l'état est rejoué depuis le début
  await page.click('.regie [data-r="pas"][data-delta="-1"]');
  verifier((await page.textContent(".regie-pas")).trim() === "34 / 35", "[" + format + "] retour d'un pas");
  verifier(JSON.stringify(await etat(page)) === JSON.stringify(E.etatAuPas(34)), "[" + format + "] l'état du pas 34 est celui du moteur");
  // en Récit, un geste n'émet rien et l'explique
  await page.evaluate(() => window.FQ_APP.allerAuPas(5, "recit"));
  await page.click(".bloc--plis .btn", { force: true });      // bouton marqué inactif : le clic doit expliquer pourquoi
  await avisContient(page, "Mode Récit", "[" + format + "] geste en mode Récit");
  verifier(JSON.stringify(await etat(page)) === JSON.stringify(E.etatAuPas(5)), "[" + format + "] le mode Récit ne modifie pas l'état");
}

// tous les écrans, à plusieurs moments de l'année
async function ecrans(page, format) {
  console.log("Écrans, " + format);
  for (const n of [1, 9, 15, 19, 22, 27, 30, 31, 33, 35]) {
    await page.evaluate(k => window.FQ_APP.allerAuPas(k, "recit"), n);
    for (const vue of ["elodie", "tom", "jo"]) {
      await page.evaluate(v => { window.FQ_APP.ui.acteur = v; window.FQ_APP.rendre(); }, vue);
      for (const e of ["maison", "carnet", "carte", "trousseau", "livre"]) {
        await onglet(page, e);
        await sain(page, "[" + format + "] pas " + n + ", " + vue + ", " + e);
      }
    }
    // la carte : chaque métier, et l'onglet des postes
    await onglet(page, "carte");
    for (const m of D.METIERS) { await page.click('.metier-tete[data-metier="' + m.id + '"]'); await sain(page, "[" + format + "] pas " + n + ", carte " + m.id); }
    if (n === 15) await capture(page, format + "-carte-metier-ouvert");
    await page.click('.sous-onglet[data-carte="postes"]');
    await sain(page, "[" + format + "] pas " + n + ", carte des postes");
    if (n === 15) await capture(page, format + "-carte-postes");
    // les cinq temps de l'Établi, en lecture
    await page.evaluate(() => { window.FQ_APP.ui.temps = 0; window.FQ_APP.aller("etabli"); });
    await sain(page, "[" + format + "] pas " + n + ", Établi");
  }
  for (const n of [11, 12, 24]) {
    await page.evaluate(k => window.FQ_APP.allerAuPas(k, "recit"), n);
    for (let t = 1; t <= 6; t++) {
      await page.evaluate(k => { window.FQ_APP.ui.temps = k; window.FQ_APP.rendre(true); }, t);
      await sain(page, "[" + format + "] pas " + n + ", Établi temps " + t);
      if (n === 11 || (n === 12 && (t === 3 || t === 5))) await capture(page, format + "-etabli-pas" + n + "-temps" + t);
    }
  }
  // quelques feuilles
  await page.evaluate(() => window.FQ_APP.allerAuPas(9, "recit"));
  await page.click(".bloc--gestes .geste");
  await sain(page, "[" + format + "] feuille d'un geste");
  await capture(page, format + "-feuille-geste");
  await page.keyboard.press("Escape");
  verifier(await page.evaluate(() => document.getElementById("feuille").hidden), "[" + format + "] Échap ferme la feuille");
  await page.click("#entete-acteur");
  await capture(page, format + "-feuille-acteur");
  await page.click('.acteur[data-membre="elodie"]');
  await onglet(page, "maison");
  await page.click('.ch-ass[data-b="TAB-A"]');
  await sain(page, "[" + format + "] feuille d'un assemblage");
  await page.click(".feuille-fermer");
}

// ------------------------------------------------------------- mode Libre
async function libre(page, format) {
  console.log("Libre, " + format);
  const ou = "[" + format + "] Libre";
  // lundi 4 janvier, dans le carnet de Tom
  await page.evaluate(() => window.FQ_APP.allerAuPas(4, "recit"));
  await page.click('.regie [data-r="mode"][data-mode="libre"]');
  await page.click('.regie [data-r="jour"]'); await page.click('.regie [data-r="jour"]');
  verifier((await page.textContent(".regie-date")).trim() === "lundi 4 janvier 2027", ou + " : « Jour suivant » mène au lundi 4 janvier");
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("carnet"); });
  // un pli
  await page.click('.bloc--plis [data-a="pli-cocher"][data-pli="matin"]');
  verifier((await etat(page)).plis.tom.matin.n === 1, ou + " : le pli du matin est coché");
  // un geste : vu, fait avec, puis seul trois jours de suite, puis « Qui t'a montré ? »
  await page.click('.bloc--gestes .geste[data-geste="TAB-A-1"]');
  await page.click('.trois-boutons [data-cle="etape"][data-val="avec"]');
  await page.click('.choix-personne[data-val="elodie"]');
  await page.click('[data-a="geste-avec"]');
  await avisContient(page, "Deuxième quart : fait avec Élodie.", ou);
  await page.click('[data-a="geste-seul"]');
  await avisContient(page, "Seul, une fois. Encore deux, à deux autres jours.", ou);
  await page.click('[data-a="geste-seul"]');
  await avisContient(page, "Déjà noté aujourd'hui. Un geste se confirme sur trois jours différents.", ou + " (refus)");
  await capture(page, format + "-libre-refus");
  await page.click(".feuille-fermer");
  await page.click('.regie [data-r="jour"]');
  await page.click('.bloc--gestes .geste[data-geste="TAB-A-1"]');
  await page.click('[data-a="geste-seul"]');
  await avisContient(page, "Seul, deux fois. Encore une, un autre jour.", ou);
  await page.click(".feuille-fermer");
  await page.click('.regie [data-r="jour"]');
  await page.click('.bloc--gestes .geste[data-geste="TAB-A-1"]');
  await page.click('[data-a="geste-seul"]');
  await avisContient(page, "Troisième quart. Tu sais le faire.", ou);
  verifier((await page.textContent("#feuille-titre")).includes("Qui t'a montré"), ou + " : la feuille « Qui t'a montré ? » s'ouvre");
  await page.click('.choix-personne[data-val="elodie"]');
  await capture(page, format + "-libre-qui-ta-montre");
  await page.click('[data-a="qui-valider"]');
  let S = await etat(page);
  verifier(S.gestes.tom["TAB-A-1"].q === 3 && S.gestes.elodie["TAB-A-1"].q === 4, ou + " : troisième quart pour Tom, quatrième pour Élodie");
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "elodie"; window.FQ_APP.aller("carnet"); });
  verifier((await page.textContent("#ecran")).includes("Tom dit que c'est toi qui lui as montré : quatrième quart."), ou + " : l'annonce au carnet d'Élodie");
  // un geste fermé par l'âge
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("carte", { metier: "TAB" }); });
  await page.click('.carte .geste[data-geste="TAB-P-1"]:visible');
  await page.click('[data-a="geste-seul"]');
  await avisContient(page, "Ce geste s'ouvre à 11 ans", ou + " (refus d'âge)");
  await page.click(".feuille-fermer");
  // les plaques du mercredi : tenir, laisser en attente, relève
  await onglet(page, "maison");
  await page.click('.plaque-actes [data-a="poste-tenir"][data-poste="table"]');
  await page.click('.plaque-actes [data-a="poste-attente"][data-poste="debarras"]');
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "elodie"; window.FQ_APP.rendre(); });
  await capture(page, format + "-libre-tableau");
  await page.click('.plaque-actes [data-a="poste-releve"][data-poste="debarras"]');
  S = await etat(page);
  verifier(S.semaine.occ.table[S.date] === "tenu" && S.semaine.occ.debarras[S.date] === "releve" && S.semaine.releves["debarras|" + S.date] === "elodie", ou + " : tenu, en attente, relève");
  // un merci
  await onglet(page, "livre");
  await page.click('.livre-ecrire .btn');
  await page.click('.choix-personne[data-val="tom"]');
  await page.fill("#f-merci", "Merci pour la table mise sans qu'on le demande.");
  await page.click('[data-a="merci-valider"]');
  verifier((await etat(page)).livre.length === 1, ou + " : un merci au Livre d'or");
  // jeudi : l'Établi, d'un bout à l'autre
  await page.click('.regie [data-r="jour"]');
  await onglet(page, "maison");
  await page.click('[data-a="ouvrir-etabli"]');
  await capture(page, format + "-libre-etabli-ouverture");
  await page.click('[data-a="et-ouvrir"]');
  verifier((await etat(page)).etablis.ouvert === true, ou + " : l'Établi est ouvert");
  await page.click('[data-a="et-mercis-lus"]');
  await page.click('.et-pied [data-a="et-temps"].btn');
  await page.fill("#e-besoin-tom", "Pas le lave-vaisselle le jeudi.");
  await page.click('[data-a="et-tour"][data-membre="tom"]');
  await page.fill("#e-pt-elodie", "Je n'ai pas tenu « ne pas refaire derrière ».");
  await page.click('[data-a="et-pas-tenu"][data-membre="elodie"]');
  await sain(page, ou + ", Établi temps 2");
  await page.click('.et-pied [data-a="et-temps"].btn');
  const momentsAvant = (await etat(page)).moments.length;
  await page.selectOption("#e-envie-geste", "TAB-A-2");
  await page.click('.et-ajout .choix-personne[data-cle="enviePasseur"][data-val="elodie"]');
  await page.click('[data-a="et-envie"]');
  await page.click('[data-a="et-placer"]');
  S = await etat(page);
  verifier(S.moments.length === momentsAvant + 1 && S.envies.length === 0, ou + " : une envie dite, un moment d'atelier placé");
  await page.click('.et-pied [data-a="et-temps"].btn');
  await page.selectOption("#e-ajout-tom", "plantes");
  await page.click('[data-a="et-ajouter"][data-membre="tom"]');
  await page.selectOption("#e-ajout-tom", "etendre");
  await page.click('[data-a="et-ajouter"][data-membre="tom"]');
  await avisContient(page, "Au-delà de 157 minutes, c'est trop pour une semaine.", ou + " (refus du plafond)");
  await capture(page, format + "-libre-etabli-temps4");
  S = await etat(page);
  verifier(S.postes.plantes && !S.postes.etendre, ou + " : les plantes ajoutées, l'étendage refusé");
  await page.click('.et-pied [data-a="et-temps"].btn');
  await sain(page, ou + ", Établi temps 5");
  await page.click('.et-pied [data-a="et-temps"].btn');
  await page.click('[data-a="et-clore"]');
  S = await etat(page);
  verifier(S.etablis.ouvert === false && S.etablis.tenus === 1, ou + " : Établi clos, compté une fois");
  verifier((await page.textContent("#etabli")).includes("Établi tenu. Prochain : jeudi 14 janvier."), ou + " : « Établi tenu. Prochain : jeudi 14 janvier. »");
  await capture(page, format + "-libre-etabli-tenu");
  await page.click('#etabli [data-a="aller"]');
  // la semaine suivante, puis la sauvegarde
  await page.click('.regie [data-r="semaine"]');
  S = await etat(page);
  verifier(S.date === "2027-01-14", ou + " : « Semaine suivante » avance de sept jours");
  await sain(page, ou + ", après une semaine");
  await page.reload();
  await page.waitForSelector(".regie-date");
  verifier((await etat(page)).date === "2027-01-14", ou + " : l'état est retrouvé après rechargement");
  // demande et attestation : « pas encore » ne laisse rien
  // (au pas 17, Tom a déjà demandé : Mamie Jo dit d'abord « pas encore », et l'on retrouve l'état d'avant la demande)
  await page.evaluate(() => window.FQ_APP.allerAuPas(17, "libre"));
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "jo"; window.FQ_APP.aller("maison"); });
  await page.click(".constat .btn");
  await page.click('.deux-boutons [data-val="pas_encore"]');
  await page.fill("#f-manque", "la table rangée");
  await page.click('[data-a="attester"]');
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("carnet"); });
  const avant = JSON.stringify(await etat(page));
  verifier(JSON.parse(avant).demandes.length === 0, ou + " : la première demande a disparu");
  await capture(page, format + "-libre-pas-encore");
  await onglet(page, "maison"); await onglet(page, "carnet");
  await page.click(".btn--pret");
  await page.click('.choix-personne[data-val="jo"]');
  await capture(page, format + "-libre-demande");
  await page.click('[data-a="demande-valider"]');
  verifier((await etat(page)).demandes.length === 1, ou + " : la demande est posée");
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "jo"; window.FQ_APP.aller("maison"); });
  await page.click(".constat .btn");
  await capture(page, format + "-libre-attestation");
  await page.click('.deux-boutons [data-val="pas_encore"]');
  await page.fill("#f-manque", "le sel");
  await page.click('[data-a="attester"]');
  verifier(JSON.stringify(await etat(page)) === avant, ou + " : après « pas encore », l'état est celui d'avant la demande");
  verifier((await page.evaluate(() => window.FQ_APP.st.journal)).length === 0, ou + " : le journal ne garde ni la demande ni l'attestation");
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("carnet"); });
  verifier((await page.textContent("#ecran")).includes("Pas encore. Il manque : le sel. Tu recommences quand tu veux."), ou + " : le « pas encore » se lit une fois");
  await onglet(page, "maison"); await onglet(page, "carnet");
  verifier(!(await page.textContent("#ecran")).includes("Pas encore."), ou + " : puis il disparaît");
  // puis « acquis », et la clé remise à l'Établi (critère 35)
  await page.click(".btn--pret");
  await page.click('.choix-personne[data-val="jo"]');
  await page.click('[data-a="demande-valider"]');
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "jo"; window.FQ_APP.aller("maison"); });
  await page.click(".constat .btn");
  await page.click('.deux-boutons [data-val="acquis"]');
  await page.click('[data-a="attester"]');
  await avisContient(page, "Dis ce que tu as vu", ou + " (phrase du témoin exigée)");
  await page.fill("#f-phrase", "J'ai vu que tu as lavé le couteau avant de le ranger.");
  await page.click('[data-a="attester"]');
  S = await etat(page);
  verifier(S.brevets.some(b => b.membre === "tom" && b.brevet === "TAB-A" && !b.remis_le), ou + " : brevet acquis, clé à remettre");
  verifier((await page.textContent(".charpente-compte")).replace(/\s+/g, " ").trim() === "1 sur 16", ou + " : la Charpente passe à 1 sur 16 dès le mot « acquis »");
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "elodie"; window.FQ_APP.ui.temps = 0; window.FQ_APP.aller("etabli"); });
  await page.click('[data-a="et-ouvrir"]');
  await capture(page, format + "-libre-etabli-remise");
  await page.click('.et-remise .choix-personne[data-val="jo"]');
  await page.click('[data-a="et-remettre"]');
  S = await etat(page);
  verifier(S.remises["tom|gouter"] === S.date && E.etatCle(S, "tom", "gouter") === "active", ou + " : la clé du goûter est remise à l'Établi");
  for (let t = 1; t <= 5; t++) await page.click('.et-pied [data-a="et-temps"].btn');
  await page.click('[data-a="et-clore"]');
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("trousseau", { trousseauDe: "tom" }); });
  await capture(page, format + "-libre-cle-remise");
  // étape 2 : les quarts ne se notent plus qu'à l'Établi
  await page.evaluate(() => window.FQ_APP.allerAuPas(28, "libre"));
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "tom"; window.FQ_APP.aller("carnet"); });
  await page.click(".bloc--gestes .geste");
  verifier((await page.textContent("#feuille")).includes("Les quarts ne se saisissent plus qu'à l'Établi."), ou + " : étape 2, quarts réservés à l'Établi");
  await page.click(".feuille-fermer");
  // sommeil : rouvrir
  await page.evaluate(() => window.FQ_APP.allerAuPas(35, "libre"));
  verifier((await page.textContent("#ecran")).includes("La maison tourne sans l'app."), ou + " : page de sommeil");
  await page.click('[data-a="reveiller"]');
  verifier((await etat(page)).sommeil === false, ou + " : « Rouvrir pour une envie nouvelle »");
  await sain(page, ou + ", après le réveil");
}

// ------------------------------------------------------------ les Lefèvre
async function lefevre(page, format) {
  console.log("Lefèvre, " + format);
  const ou = "[" + format + "] Lefèvre";
  if (format === "tel") await page.click('.regie [data-r="panneau"][data-panneau="plus"]');
  await page.click('[data-r="panneau"][data-panneau="reinit"]');
  await capture(page, format + "-reinitialiser");
  await page.click('[data-r="famille"][data-famille="lefevre"]');
  verifier((await page.textContent("#entete-maison")).includes("Lefèvre"), ou + " : la maison Lefèvre est chargée");
  verifier((await page.textContent(".charpente-compte")).replace(/\s+/g, " ").trim() === "5 sur 16", ou + " : Charpente à 5 sur 16");
  await capture(page, format + "-lefevre-maison");
  for (const m of Object.keys(E.etatInitial("lefevre").membres)) {
    await page.evaluate(v => { window.FQ_APP.ui.acteur = v; window.FQ_APP.rendre(); }, m);
    for (const e of ["maison", "carnet", "carte", "trousseau", "livre"]) { await onglet(page, e); await sain(page, ou + ", " + m + ", " + e); }
    if (m === "zoe") { await onglet(page, "carnet"); await capture(page, format + "-lefevre-carnet-zoe"); }
  }
  // l'équité entre frère et sœur
  await page.evaluate(() => { window.FQ_APP.ui.acteur = "malo"; window.FQ_APP.aller("trousseau", { trousseauDe: "lena" }); });
  await page.click('[data-a="pourquoi"][data-cle="lena|pain"]');
  verifier((await page.textContent("#ecran")).includes("Léna a la clé du pain : brevet de Compagnon du Cap, et 10 ans. Tu auras l'âge dans dix mois ; le brevet, tu peux le préparer dès maintenant."), ou + " : phrase d'équité");
  await capture(page, format + "-lefevre-equite");
  // une semaine, l'Établi du dimanche
  await page.click('.regie [data-r="jour"]');
  await page.click('.regie [data-r="semaine"]');
  await sain(page, ou + ", après une semaine");
  await onglet(page, "maison");
  await page.evaluate(() => { window.FQ_APP.ui.temps = 0; window.FQ_APP.aller("etabli"); });
  await sain(page, ou + ", ouverture de l'Établi");
  if (await page.$('[data-a="et-ouvrir"]:not([aria-disabled])')) {
    await page.click('[data-a="et-ouvrir"]');
    for (let t = 1; t <= 5; t++) {
      await sain(page, ou + ", Établi temps " + t);
      if (t === 4) await capture(page, format + "-lefevre-etabli-temps4");
      await page.click('.et-pied [data-a="et-temps"].btn');
    }
    await page.click('[data-a="et-clore"]');
  }
  // retour aux Garnier
  await page.evaluate(() => window.FQ_APP.aller("maison"));
  if (format === "tel") await page.click('.regie [data-r="panneau"][data-panneau="plus"]');
  await page.click('[data-r="panneau"][data-panneau="reinit"]');
  await page.click('[data-r="famille"][data-famille="garnier"]');
  verifier((await page.textContent(".regie-pas")).trim() === "1 / 35", ou + " : « Les Garnier, depuis J0 » revient au pas 1");
  // la régie se replie en pastille
  if (format === "tel") await page.click('.regie [data-r="panneau"][data-panneau="plus"]');
  await page.click('[data-r="replier"]');
  verifier(await page.isVisible("#regie-pastille"), ou + " : la régie repliée laisse une pastille");
  await capture(page, format + "-regie-repliee");
  await page.click("#regie-pastille");
  verifier(await page.isVisible("#regie"), ou + " : la pastille rouvre la régie");
}

(async () => {
  fs.mkdirSync(CAPTURES, { recursive: true });
  const navigateur = await chromium.launch();
  try {
    for (const format of Object.keys(FORMATS)) {
      const page = await ouvrir(navigateur, format);
      await recit(page, format);
      await ecrans(page, format);
      await libre(page, format);
      await lefevre(page, format);
      await page.context().close();
    }
  } catch (e) {
    erreurs.push("parcours interrompu : " + e.message.split("\n").slice(0, 6).join(" | "));
  }
  await navigateur.close();
  console.log(verifications + " vérifications, " + erreurs.length + " échec(s).");
  if (erreurs.length) { erreurs.slice(0, 40).forEach(e => console.log(" - " + e)); process.exit(1); }
  console.log("Parcours conforme. Captures : " + CAPTURES);
})();
