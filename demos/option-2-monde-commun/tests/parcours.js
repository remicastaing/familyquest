/* FQ — Le Monde commun. Test de parcours (Playwright).

   node tests/parcours.js            tablette 1180 × 820 puis téléphone 390 × 844
   node tests/parcours.js --vite     tablette seule, sans captures

   Ouvre index.html en file://, échoue à la moindre erreur de console ou
   exception de page, joue le Récit du premier au dernier pas, vérifie
   qu'aucun texte ne contient « undefined » ni « NaN », éprouve les gestes
   en mode Libre, la Veillée guidée, les grains, la seconde famille, la
   réinitialisation et la reprise, et prend des captures dans
   tests/captures/ (hors dépôt). */
"use strict";
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const RACINE = path.join(__dirname, "..");
const ADRESSE = "file://" + path.join(RACINE, "index.html");
const CAPTURES = path.join(__dirname, "captures");
const VITE = process.argv.includes("--vite");
const FORMATS = VITE ? [["tablette", 1180, 820]] : [["tablette", 1180, 820], ["telephone", 390, 844]];
const problemes = [];
let verifications = 0;

function note(p) { problemes.push(p); console.log("  ✗ " + p); }
function verifier(cond, message) { verifications++; if (!cond) note(message); }

/* Les sources ne doivent appeler aucune des interfaces interdites par le contrat. */
function sources() {
  const interdits = [/\balert\s*\(/, /\bconfirm\s*\(/, /\bprompt\s*\(/, /window\.print/, /window\.open/, /\bfetch\s*\(/, /\bimport\s+[\w{]/, /navigator\.(geolocation|mediaDevices|clipboard)/];
  ["js/app.js", "js/ecrans.js", "js/veillee.js", "js/carte.js", "js/pictos.js", "js/dessins.js", "js/textes.js", "js/engine.js", "js/data.js"].forEach(function (f) {
    const texte = fs.readFileSync(path.join(RACINE, f), "utf8");
    interdits.forEach(function (r) { verifier(!r.test(texte), f + " appelle une interface interdite : " + r); });
  });
  const html = fs.readFileSync(path.join(RACINE, "index.html"), "utf8");
  verifier(/^<!DOCTYPE html>/.test(html), "index.html ne commence pas par <!DOCTYPE html>");
  verifier(/<title>[^<]+<\/title>\s*<meta name="claude:search" content="[^"]{40,600}">/.test(html), "le <title> n'est pas suivi du meta claude:search");
  verifier(!/viewport-fit/.test(html), "le viewport ne doit pas porter viewport-fit");
}

async function parcours(navigateur, nom, largeur, hauteur) {
  console.log("\n— " + nom + " " + largeur + " × " + hauteur);
  const contexte = await navigateur.newContext({ viewport: { width: largeur, height: hauteur } });
  const page = await contexte.newPage();
  page.on("console", function (m) { if (m.type() === "error") note(nom + " — console : " + m.text()); });
  page.on("pageerror", function (e) { note(nom + " — exception : " + e.message); });
  page.on("dialog", function (d) { note(nom + " — boîte de dialogue native : " + d.type()); d.dismiss(); });

  const capture = async function (n) {
    if (VITE) return;
    await page.waitForTimeout(380);
    await page.screenshot({ path: path.join(CAPTURES, nom + "-" + n + ".png") });
  };
  const etat = function () {
    return page.evaluate(function () {
      var S = window.FQApp.S, M = window.FQMoteur;
      return { mode: S.mode, pas: S.pas, tableau: S.tableau, ecran: S.ecran, vue: S.v && S.v.t, constat: S.constat, feuille: S.feuille && S.feuille.type,
        date: S.etat.date, grain: M.grain(S.etat), matieres: S.etat.matieres, famille: S.etat.famille.id, journal: S.etat.journal.length,
        cairns: S.etat.cairns.length, fleurs: S.etat.fleurs.length, empreintes: S.etat.empreintes.length, ouvrages: S.etat.ouvrages.length,
        veillees: S.etat.veillee.tenues, enCours: !!S.etat.veillee.enCours, chantier: S.etat.chantier && S.etat.chantier.ouvrage,
        texte: document.body.innerText, regie: document.getElementById("regie").innerText, legende: document.getElementById("legende").innerText,
        deborde: document.documentElement.scrollWidth > window.innerWidth + 1 };
    });
  };
  const sain = async function (ou) {
    const e = await etat();
    const m = e.texte.match(/.{0,50}(undefined|NaN|\[object|null\b).{0,30}/);
    verifier(!m, nom + " — texte suspect (" + ou + ") : " + (m ? m[0].replace(/\s+/g, " ") : ""));
    verifier(!e.deborde, nom + " — la page déborde en largeur (" + ou + ")");
    return e;
  };
  const toucher = async function (selecteur, options) {
    try { await page.click(selecteur, Object.assign({ timeout: 3000 }, options || {})); }
    catch (err) { note(nom + " — geste impossible : " + selecteur + " (" + err.message.split("\n")[0] + ")"); }
    await page.waitForTimeout(60);
  };
  const present = async function (selecteur) { return !!(await page.$(selecteur)); };
  const ecran = function (id) { return toucher('.rail-bouton[data-ecran="' + id + '"]'); };
  const allerAuPas = async function (n) { await page.evaluate(function (k) { window.FQApp.allerAuPas(k, 0); }, n); await page.waitForTimeout(80); };
  const poserPlusTard = async function () { if (await present('[data-action="poser-plus-tard"]')) await toucher('[data-action="poser-plus-tard"]'); };
  const fermerFeuille = async function () { if (await present('#feuille:not([hidden]) [data-action="fermer-feuille"]')) await toucher('#feuille [data-action="fermer-feuille"]'); };

  await page.goto(ADRESSE, { waitUntil: "load" });
  await page.evaluate(function () { try { window.localStorage.clear(); } catch (err) { /* sans conservation */ } });
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(300);

  /* ---------- 1. Le Récit, du premier au dernier pas ---------- */
  let e = await sain("ouverture");
  verifier(e.mode === "recit" && e.pas === 1, nom + " — l'ouverture n'est pas au pas 1 du Récit");
  verifier(/Démonstrateur — famille fictive/.test(e.regie), nom + " — la régie ne porte pas son étiquette");
  /* petit écran : la légende se tient à quelques lignes et se déplie sans quitter le Récit */
  if (largeur < 700) {
    const hauteur0 = await page.evaluate(function () { return document.getElementById("legende").offsetHeight; });
    verifier(await present(".legende.est-repliable .legende-etendre"), nom + " — la légende du pas 1 devrait être repliable sur petit écran");
    await toucher(".legende-etendre");
    const hauteur1 = await page.evaluate(function () { return document.getElementById("legende").offsetHeight; });
    verifier(hauteur1 > hauteur0, nom + " — la légende ne se déplie pas (" + hauteur0 + " puis " + hauteur1 + " px)");
    verifier(await page.evaluate(function () { return document.querySelector(".legende-etendre").getAttribute("aria-expanded") === "true"; }), nom + " — la légende dépliée ne le dit pas (aria-expanded)");
    await toucher(".legende-etendre");
    e = await sain("légende repliée");
    verifier(e.mode === "recit" && e.pas === 1, nom + " — déplier la légende ne doit pas quitter le Récit");
  } else {
    verifier(!(await present(".legende.est-repliable")), nom + " — sur tablette la légende n'a pas à se replier");
  }
  const total = await page.evaluate(function () { return window.FQDonnees.recit.length; });
  const vus = {};
  for (let i = 0; i < 80; i++) {
    e = await sain("pas " + e.pas + (e.tableau ? " tableau " + e.tableau : ""));
    vus[e.pas] = true;
    verifier(e.regie.indexOf(e.pas + " / " + total) >= 0, nom + " — la régie n'affiche pas « " + e.pas + " / " + total + " »");
    verifier(e.legende.length > 20, nom + " — pas de légende au pas " + e.pas);
    const attendu = await page.evaluate(function (k) { var r = window.FQDonnees.recit[k - 1]; return r.ecran === "cueillette" ? "vallee" : r.ecran; }, e.pas);
    if (e.tableau === 0) verifier(e.ecran === attendu, nom + " — pas " + e.pas + " : écran « " + e.ecran + " » au lieu de « " + attendu + " »");
    await capture("recit-" + String(e.pas).padStart(2, "0") + (e.tableau ? "-" + e.tableau : ""));
    if (await page.evaluate(function () { var b = document.querySelector(".regie-suivant"); return !b || b.disabled; })) break;
    await toucher(".regie-suivant");
  }
  verifier(Object.keys(vus).length === total, nom + " — le Récit n'a pas montré ses " + total + " pas (" + Object.keys(vus).length + ")");
  e = await etat();
  verifier(e.grain === "eteint", nom + " — le dernier pas n'est pas au grain éteint");
  verifier(e.matieres.pierres === 46, nom + " — au dernier pas, les pierres devraient valoir 46 (" + e.matieres.pierres + ")");

  /* retour arrière par rejeu, puis sauts */
  await toucher('[data-action="precedent"]'); await toucher('[data-action="precedent"]');
  e = await sain("retour au pas 28");
  verifier(e.pas === 28 && e.grain === "semaine", nom + " — le retour arrière ne ramène pas au pas 28, grain de la semaine");
  const sauts = await page.evaluate(function () { return window.FQDonnees.sauts; });
  for (const saut of sauts) {
    await page.selectOption(".regie-aller select", String(saut.pas));
    await page.waitForTimeout(60);
    e = await sain("saut " + saut.nom);
    verifier(e.pas === saut.pas && e.mode === "recit", nom + " — « Aller à… " + saut.nom + " » n'arrive pas au pas " + saut.pas);
  }

  /* ---------- 2. Mode Libre : les gestes du quotidien ---------- */
  await page.selectOption(".regie-aller select", "3");
  await ecran("vallee");
  let avant = await etat();
  await toucher('.habitants [data-action="visage"][data-h="malo"]');
  await toucher('.besoins [data-action="besoin"] >> nth=2');
  e = await sain("coup de main, visage puis besoin");
  verifier(e.mode === "libre", nom + " — un geste ne fait pas passer en mode Libre");
  verifier(e.matieres.buches > avant.matieres.buches, nom + " — le coup de main n'a pas fait grandir le tas");
  verifier(/Jour suivant/.test(e.regie) && /Semaine suivante/.test(e.regie), nom + " — la régie Libre n'offre pas Jour suivant et Semaine suivante");
  await capture("libre-01-coup");
  avant = e;
  await toucher('.besoins [data-action="besoin"] >> nth=5');
  e = await etat();
  verifier(e.matieres.buches === avant.matieres.buches && /Qui/.test(e.constat || ""), nom + " — besoin sans visage : la Vallée devrait demander « Qui ? »");
  await toucher('.habitants [data-action="visage"][data-h="lena"]');
  e = await sain("coup de main, besoin puis visage");
  verifier(e.matieres.buches > avant.matieres.buches, nom + " — besoin puis visage : le tas n'a pas grandi");
  await capture("libre-02-cairn-a-poser");
  await poserPlusTard();

  await toucher('.pousse-bouton[data-h="zoe"]');
  e = await etat();
  verifier(/goutte/i.test(e.constat || ""), nom + " — la goutte n'est pas constatée");
  await toucher('.pousse-bouton[data-h="zoe"]');
  e = await etat();
  verifier(/déjà bu/.test(e.constat || ""), nom + " — la seconde goutte du jour devrait être refusée avec les mots de l'option");

  avant = await etat();
  await toucher('.habitants [data-action="visage"][data-h="david"]');
  await toucher('.gestes [data-action="oeil"]');
  await capture("libre-03-jai-vu-que");
  await toucher(".voix-phrase >> nth=0");
  await toucher('[data-action="vu-dire"]');
  e = await sain("j'ai vu que");
  verifier(e.empreintes === avant.empreintes + 1, nom + " — « j'ai vu que » n'a pas laissé d'empreinte");

  await toucher('.gestes [data-action="offrir"]');
  await toucher('.feuille [data-action="feuille-visage"][data-h="aurelie"] >> nth=0');
  await toucher('.feuille [data-action="feuille-visage"][data-h="zoe"] >> nth=-1');
  await capture("libre-04-fleur");
  await toucher('[data-action="fleur-offrir"]');
  e = await sain("fleur");
  verifier(e.fleurs === avant.fleurs + 1, nom + " — la fleur n'a pas poussé");

  await toucher('.carte [data-action="feu"]');
  await capture("libre-05-braise");
  await toucher(".moment-carte >> nth=0");
  e = await sain("braise");
  verifier(e.matieres.braises === avant.matieres.braises + 1, nom + " — le moment partagé n'a pas donné sa braise");

  /* la Cueillette, à deux, puis les bras pleins */
  avant = e;
  await toucher('.gestes [data-action="panier"]');
  await page.waitForTimeout(350);
  await capture("libre-06-cueillette");
  await toucher('.cueillette [data-action="visage"][data-h="zoe"]');
  await toucher('.cueillette [data-action="visage"][data-h="aurelie"]');
  await toucher(".cueillir >> nth=4");
  e = await sain("cueillette à deux");
  verifier(e.matieres.buches > avant.matieres.buches, nom + " — la Cueillette à deux n'a rien ajouté");
  await capture("libre-07-cueillette-resultat");
  await page.waitForTimeout(2500);
  await poserPlusTard();
  let pleins = false;
  for (let i = 0; i < 4; i++) {
    await toucher('.habitants [data-action="visage"][data-h="zoe"]');
    await toucher('.gestes [data-action="panier"]');
    await toucher(".cueillir >> nth=" + (i + 1));
    e = await etat();
    if (/bras sont pleins/.test(e.constat || "")) pleins = true;
    await page.waitForTimeout(2400);
    await poserPlusTard();
  }
  verifier(pleins, nom + " — le plafond n'a pas été dit avec les mots de l'option (« Tes bras sont pleins »)");
  await capture("libre-08-bras-pleins");

  avant = await etat();
  await toucher('.carte [data-action="pierres"]');
  await toucher('.feuille [data-action="feuille-visage"][data-h="malo"]');
  await toucher('.feuille [data-action="feuille-visage"][data-h="lena"]');
  if (await present('#feuille:not([hidden]) .bouton.principal')) await toucher("#feuille .bouton.principal");
  e = await sain("réparation");
  verifier(e.matieres.pierres === avant.matieres.pierres + 1, nom + " — la réparation n'a pas donné sa pierre");

  /* appui long : la Vallée dit le texte, étiqueté comme simulé */
  await toucher('[data-action="oreille"]');
  await toucher('.habitants [data-action="visage"][data-h="malo"]');
  const bulle = await page.evaluate(function () { var b = document.getElementById("bulle"); return b.hidden ? "" : b.innerText; });
  verifier(/simulé/.test(bulle), nom + " — la bulle « lu à voix haute » n'est pas étiquetée comme simulée");
  await capture("libre-09-oreille");
  await toucher('[data-action="oreille"]');

  /* ---------- 3. Chantier, Carnet, Journal, Atelier ---------- */
  await ecran("chantier");
  e = await sain("chantier");
  await capture("libre-10-chantier");

  await ecran("carnet");
  await toucher('[data-action="carnet-ouvrir"][data-h="zoe"]');
  await sain("carnet");
  await capture("libre-11-carnet");
  avant = await etat();
  await toucher(".tuile.tuile-rien >> nth=0");
  await capture("libre-12-savoir-faire");
  await toucher('[data-action="savoir-seul"]');
  await toucher(".carte .zone-poser", { position: { x: Math.round(largeur * 0.25), y: 120 } });
  await capture("libre-13-poser-le-cairn");
  await toucher('[data-action="poser-ici"]');
  e = await sain("cairn posé");
  verifier(e.cairns === avant.cairns + 1, nom + " — la première fois n'a pas donné de cairn");
  verifier(await page.evaluate(function () { var k = window.FQApp.S.etat.cairns; return k[k.length - 1].x !== null && k[k.length - 1].x !== undefined; }), nom + " — le cairn n'a pas de place sur la carte");

  await ecran("journal");
  await toucher('.onglet[data-onglet="journal"]');
  await sain("journal");
  await capture("libre-14-journal");
  avant = await etat();
  await toucher(".ligne-plus >> nth=0");
  await toucher('[data-action="retirer"]');
  e = await sain("ligne retirée");
  verifier(await page.evaluate(function () { return window.FQApp.S.etat.journal.some(function (l) { return l.annule; }); }), nom + " — « Retirer » n'a pas annulé la ligne");
  await toucher('.onglet[data-onglet="album"]');
  await sain("album");

  await ecran("atelier");
  await sain("atelier");
  await capture("libre-15-atelier");
  await page.fill('#at-presence input[type="text"]', "Mamie");
  await toucher('[data-action="inviter"]');
  e = await sain("invité");
  verifier(await page.evaluate(function () { return window.FQApp.S.etat.habitants.some(function (h) { return h.invite; }); }), nom + " — l'invitée n'est pas entrée dans la Vallée");
  await toucher('[data-action="pause"]');
  await ecran("vallee");
  e = await sain("pause");
  verifier(await page.evaluate(function () { return window.FQApp.S.etat.presence.pause; }), nom + " — la pause n'est pas prise");
  await capture("libre-16-pause");
  await toucher('[data-action="reveiller"]');

  /* ---------- 4. La Veillée guidée, en sept temps ---------- */
  await allerAuPas(14);
  await ecran("veillee");
  await sain("veillée, avant");
  await capture("veillee-00-avant");
  await toucher('[data-action="v-ouvrir"][data-express="0"]');
  await toucher('[data-action="v-allumer"]');
  e = await sain("veillée, le Feu");
  verifier(e.enCours && e.mode === "libre", nom + " — la Veillée ne s'est pas ouverte");
  await capture("veillee-01-feu");
  const temps = {};
  for (let i = 0; i < 20; i++) {
    e = await sain("veillée, " + (await etat()).vue);
    const t = e.vue;
    temps[t] = true;
    if (t === "recolte") {
      await toucher('[data-action="v-recolte-visage"][data-h="david"]');
      await toucher('[data-action="v-recolter"] >> nth=3');
    }
    if (t === "accords") {
      for (let k = 0; k < 5; k++) if (await present('[data-action="v-accord"]')) await toucher('[data-action="v-accord"][data-tenu="' + (k === 1 ? 0 : 1) + '"]');
    }
    if (t === "chantier" && await present('[data-action="v-inaugurer"]')) {
      await capture("veillee-05-chantier-pret");
      await toucher('[data-action="v-inaugurer"]');
      verifier((await etat()).ouvrages === 1, nom + " — l'inauguration n'a pas bâti l'ouvrage");
    }
    if (t === "signatures") {
      for (let k = 0; k < 6; k++) {
        if (!(await present('[data-action="v-signer"]'))) break;
        if (k === 0) await capture("veillee-05-signature-emplacement");
        if (await present('.veillee .carte [data-action="emplacement"]')) await toucher(".veillee .options-lieux .option >> nth=1");
        else if (await present('.veillee [data-action="option"]')) await toucher('.veillee [data-action="option"] >> nth=1');
        else await page.fill(".veillee .champ-nom input", "Le Bzzness");
        await toucher('[data-action="v-signer"]');
      }
      verifier(await page.evaluate(function () { return window.FQApp.S.etat.ouvrages[0].signatures.every(function (x) { return x.valeur !== null; }); }), nom + " — les signatures ne sont pas toutes posées");
    }
    if (t === "vote" && await present('[data-action="v-votant"]')) {
      await toucher('[data-action="v-votant"][data-h="zoe"]'); await toucher(".carte-ouvrage >> nth=0");
      await toucher('[data-action="v-votant"][data-h="malo"]'); await toucher(".carte-ouvrage >> nth=1");
      await capture("veillee-05-vote");
      await toucher('[data-action="v-compter"]');
      verifier(await present('[data-action="v-trancher"]'), nom + " — une égalité devrait revenir au Gardien");
      await toucher('[data-action="v-trancher"] >> nth=1');
      verifier(!!(await etat()).chantier, nom + " — le vote n'a pas ouvert de chantier");
    }
    if (t === "carte" && await present('[data-action="v-tirer"]')) { await toucher('[data-action="v-tirer"]'); await capture("veillee-07-carte"); }
    if (t === "cloture") { await capture("veillee-08-cloture"); await toucher('[data-action="v-clore"]'); break; }
    await capture("veillee-" + ({ feu: "01-feu", ecoute: "02-ecoute", recolte: "02-recolte", fleurs: "03-fleurs", accords: "04-accords", chantier: "05-chantier", signatures: "05-signe", vote: "05-vote-fait", pousses: "06-pousses", carte: "07-carte" }[t] || t));
    await toucher('[data-action="v-suite"]');
  }
  e = await sain("veillée close");
  ["feu", "ecoute", "fleurs", "accords", "chantier", "pousses", "carte", "cloture"].forEach(function (t) { verifier(temps[t], nom + " — la Veillée n'est pas passée par « " + t + " »"); });
  verifier(!e.enCours, nom + " — la Veillée n'est pas close");
  verifier(await page.evaluate(function () { return window.FQApp.S.etat.gardien === "malo"; }), nom + " — le Gardien n'a pas tourné");

  /* ---------- 5. Les grains ---------- */
  await allerAuPas(26);
  avant = await etat();
  verifier(avant.grain === "jour", nom + " — le pas 26 devrait être au grain du jour");
  verifier(!(await present(".besoins")), nom + " — au grain du jour, les besoins ne devraient plus être à l'écran");
  await toucher('.habitants [data-action="visage"][data-h="david"]');
  await toucher('.gestes [data-action="brassee"]');
  e = await sain("brassée");
  verifier(e.matieres.buches > avant.matieres.buches, nom + " — la brassée du jour n'a rien ajouté");
  if (await present('[data-action="lune"]')) { await toucher('[data-action="lune"]'); await capture("grain-jour-nuit"); await toucher('[data-action="lune"]'); }

  await allerAuPas(28);
  await ecran("vallee");
  e = await sain("grain de la semaine");
  verifier(e.grain === "semaine" && !(await present('.gestes [data-action="brassee"]')), nom + " — au grain de la semaine, plus de brassée à l'écran");
  await capture("grain-semaine");

  await allerAuPas(29);
  e = await sain("grain de la saison");
  verifier(e.grain === "saison" && !(await present('.rail-bouton[data-ecran="veillee"]')), nom + " — au grain de la saison, la Veillée quitte l'écran");
  await ecran("journal");
  await toucher('.onglet[data-onglet="album"]');
  await sain("album");
  await toucher('[data-action="imprimer"]');
  verifier(/simulée/.test((await etat()).texte), nom + " — l'aperçu d'impression n'est pas étiqueté comme simulé");
  await capture("grain-saison-impression");
  await fermerFeuille();

  await allerAuPas(30);
  e = await sain("éteint");
  verifier(/La Vallée est sur le mur/.test(e.texte), nom + " — au grain éteint, il manque « La Vallée est sur le mur. »");
  verifier((await page.$$(".rail-bouton")).length === 1, nom + " — au grain éteint, le rail ne devrait garder qu'un écran");
  await capture("grain-eteint");

  /* ---------- 6. La seconde famille (mode Libre) ---------- */
  await allerAuPas(1);
  await ecran("atelier");
  await toucher('[data-action="famille"]');
  e = await sain("seconde famille");
  verifier(e.famille === "benali_rousseau" && e.mode === "libre", nom + " — la seconde famille ne s'ouvre pas en mode Libre");
  await ecran("vallee");
  await capture("benali-vallee");
  avant = await etat();
  const premier = await page.evaluate(function () { var S = window.FQApp.S, M = window.FQMoteur; return M.presents(S.etat)[0]; });
  await toucher('.habitants [data-action="visage"][data-h="' + premier + '"]');
  await toucher('.besoins [data-action="besoin"] >> nth=0');
  e = await sain("seconde famille, coup de main");
  verifier(e.matieres.buches > avant.matieres.buches, nom + " — seconde famille : le coup de main n'a rien ajouté");
  await poserPlusTard();
  for (const id of ["chantier", "carnet", "journal", "atelier", "veillee"]) { await ecran(id); await sain("seconde famille, " + id); }
  await capture("benali-veillee");

  /* ---------- 7. Reprise et réinitialisation ---------- */
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(250);
  e = await sain("reprise");
  verifier(e.famille === "benali_rousseau" && e.matieres.buches > avant.matieres.buches, nom + " — la reprise après rechargement n'a pas retrouvé la partie");
  await toucher('[data-action="replier-regie"]');
  verifier(await present(".regie-pastille"), nom + " — la régie repliée ne laisse pas sa pastille");
  await toucher(".regie-pastille");
  await toucher('[data-action="reinitialiser"]');
  e = await sain("réinitialisation");
  verifier(e.mode === "recit" && e.pas === 1 && e.famille === "lefevre", nom + " — « Réinitialiser » ne revient pas au pas 1 du Récit");

  /* sans conservation : tout doit marcher quand même */
  const prive = await navigateur.newContext({ viewport: { width: largeur, height: hauteur } });
  const page2 = await prive.newPage();
  page2.on("console", function (m) { if (m.type() === "error") note(nom + " — sans conservation, console : " + m.text()); });
  page2.on("pageerror", function (err) { note(nom + " — sans conservation, exception : " + err.message); });
  await page2.addInitScript(function () {
    Object.defineProperty(window, "localStorage", { get: function () { throw new Error("conservation indisponible"); } });
  });
  await page2.goto(ADRESSE, { waitUntil: "load" });
  await page2.click(".regie-suivant");
  await page2.click(".regie-suivant");
  verifier(await page2.evaluate(function () { return window.FQApp.S.pas === 3; }), nom + " — sans conservation, le Récit n'avance pas");
  await prive.close();
  await contexte.close();
}

(async function () {
  if (!VITE) fs.mkdirSync(CAPTURES, { recursive: true });
  sources();
  const navigateur = await chromium.launch();
  try {
    for (const f of FORMATS) await parcours(navigateur, f[0], f[1], f[2]);
  } catch (err) {
    note("le parcours s'est interrompu : " + (err && err.stack ? err.stack.split("\n").slice(0, 4).join(" | ") : err));
  }
  await navigateur.close();
  console.log("\n" + verifications + " vérifications, " + problemes.length + " problème" + (problemes.length > 1 ? "s" : "") + ".");
  if (problemes.length) { console.log(problemes.map(function (p) { return " - " + p; }).join("\n")); process.exit(1); }
  console.log("Parcours réussi." + (VITE ? "" : " Captures dans tests/captures/."));
})();
