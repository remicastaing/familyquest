/* Le Compagnonnage — cœur de l'interface.
 * Un seul état (celui du moteur), un petit état d'écran, et une règle : chaque
 * geste émet un événement, le moteur répond, l'affichage se redessine.
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE, X = racine.FQ_DESSINS, esc = X.esc;
  var STOCKAGE = "fq-compagnonnage-v1";
  var MSG_RECIT = "Mode Récit : passe en mode Libre pour agir.";
  var ECRANS = ["maison", "carnet", "carte", "trousseau", "livre"];

  // Ce que la régie conserve : mode, pas du récit, famille, état, journal du mode Libre.
  var st = { mode: "recit", pas: 1, famille: "garnier", etat: null, journal: [] };
  // L'état d'écran : rien de ce qui suit n'est une règle.
  var ui = {
    ecran: "carnet", acteur: "elodie", carte: "metiers", metier: null, brevet: null, trousseauDe: "elodie",
    feuille: null, temps: 0, feuillet: false, ouverts: {}, annonces: [], pasEncore: null,
    legendeFermee: false, accueil: false, regieRepliee: false, panneau: null, defilement: {}, champs: {}, et: {}, pourquoi: null
  };
  var actions = {};
  var cacheRecit = [];

  // ------------------------------------------------------------ stockage
  function sauver() {
    try {
      racine.localStorage.setItem(STOCKAGE, JSON.stringify({
        mode: st.mode, pas: st.pas, famille: st.famille,
        etat: st.mode === "libre" ? st.etat : null, journal: st.journal
      }));
    } catch (x) { /* sans stockage, le démonstrateur fonctionne en mémoire */ }
  }
  function charger() {
    try {
      var v = JSON.parse(racine.localStorage.getItem(STOCKAGE) || "null");
      if (v && v.mode && D.FAMILLES[v.famille]) return v;
    } catch (x) { /* stockage absent ou illisible */ }
    return null;
  }
  function oublier() {
    try { racine.localStorage.removeItem(STOCKAGE); } catch (x) { /* rien */ }
  }

  // --------------------------------------------------------------- récit
  function etatDuPas(n) {
    if (n <= 0) return E.etatInitial("garnier");
    if (!cacheRecit[n]) {
      var r = E.appliquerTout(etatDuPas(n - 1), D.RECIT[n - 1].evenements);
      if (r.refus) throw new Error("Récit, pas " + n + " : refus « " + r.refus.code + " »");
      cacheRecit[n] = r.etat;
    }
    return cacheRecit[n];
  }
  function nouvellesTransmissions(avant, apres) {
    var r = [];
    Object.keys(apres.gestes).forEach(function (m) {
      Object.keys(apres.gestes[m]).forEach(function (g) {
        var anciens = ((avant.gestes[m] || {})[g] || {}).transmis_a || [];
        (apres.gestes[m][g].transmis_a || []).forEach(function (a) {
          if (anciens.indexOf(a) < 0) r.push({ passeur: m, geste: g, apprenti: a });
        });
      });
    });
    return r;
  }
  function vueDuPas(n) {                    // la dernière « vue » indiquée jusqu'à ce pas
    for (var i = n; i >= 1; i--) if (D.RECIT[i - 1].vue) return D.RECIT[i - 1].vue;
    return "elodie";
  }
  // Ce que le pas raconte doit être sous les yeux : le bloc à montrer, et ce qu'il faut déplier.
  var SCENE = {
    5: { vers: ".bloc--gestes" }, 6: { vers: ".bloc--plis" }, 7: { vers: ".bloc--gestes" }, 8: { vers: ".bloc--gestes" },
    9: { vers: ".bloc--gestes" }, 10: { vers: ".bloc--postes" }, 14: { vers: ".bloc--postes" }, 15: { vers: ".bloc--gestes" },
    16: { vers: ".bloc--gestes" }, 17: { vers: ".bloc--pret" }, 18: { vers: ".bloc--sais", ouvre: ["sais-tom-TAB"] },
    21: { vers: ".bloc--sais", ouvre: ["sais-elodie-ATE"] }, 22: { vers: ".bloc--usages", ouvre: ["usages"] },
    23: { vers: ".bloc--postes" }, 26: { vers: ".bloc--sais", ouvre: ["sais-tom-TAB"] }
  };
  function montrer(selecteur) {
    var ecran = document.getElementById("ecran"), el = ecran.querySelector(selecteur);
    if (!el) return;
    var r = el.getBoundingClientRect(), c = ecran.getBoundingClientRect();
    if (r.top >= c.top && r.bottom <= c.bottom) return;          // déjà sous les yeux (tablette)
    ecran.scrollTop += r.top - c.top - 12;
  }
  function montrerAuEtabli(mot) {           // à l'Établi : la ligne de poste dont parle la légende
    var z = document.getElementById("etabli"), l = z.querySelectorAll(".et-poste");
    for (var i = 0; i < l.length; i++) if (l[i].textContent.replace(/\u00A0/g, " ").indexOf(mot) >= 0) {
      z.scrollTop += l[i].getBoundingClientRect().top - z.getBoundingClientRect().top - 190;
      return;
    }
  }
  function mettreEnScene(n) {
    var p = D.RECIT[n - 1];
    ui.ecran = p.ecran;
    ui.acteur = vueDuPas(n);
    if (p.vue) ui.trousseauDe = p.vue;
    ui.temps = p.ecran === "etabli" ? (p.temps || 1) : 0;
    ui.feuillet = !!p.feuillet;
    ui.feuille = null; ui.pasEncore = null; ui.panneau = null;
    ui.carte = "metiers"; ui.metier = null; ui.brevet = null; ui.pourquoi = null;
    ui.defilement = {}; ui.champs = {}; ui.et = {}; ui.ouverts = {};
    ((SCENE[n] || {}).ouvre || []).forEach(function (k) { ui.ouverts[k] = true; });
  }
  function allerAuPas(n, mode) {
    n = Math.max(1, Math.min(D.RECIT.length, n));
    st.famille = "garnier"; st.pas = n; st.journal = [];
    st.etat = etatDuPas(n);
    st.mode = mode || "recit";
    ui.annonces = nouvellesTransmissions(etatDuPas(n - 1), st.etat);
    ui.legendeFermee = false;
    if (n !== 1 || st.mode !== "recit") ui.accueil = false;
    racine.clearTimeout(minuterie); document.getElementById("avis").classList.remove("visible");
    mettreEnScene(n);
    sauver(); rendre(true);
    if (SCENE[n] && ui.ecran !== "etabli") montrer(SCENE[n].vers);
    if (n === 12) montrerAuEtabli("à partir de lundi");      // les plantes, et la jauge de la semaine à venir
  }
  function chargerFamille(famille) {
    if (famille === "garnier") { allerAuPas(1, "recit"); return; }
    st.famille = famille; st.mode = "libre"; st.pas = 1; st.journal = [];
    racine.clearTimeout(minuterie); document.getElementById("avis").classList.remove("visible");
    st.etat = E.etatInitial(famille);
    ui.acteur = E.adultes(st.etat)[0]; ui.trousseauDe = ui.acteur;
    ui.ecran = "maison"; ui.temps = 0; ui.feuille = null; ui.annonces = []; ui.pasEncore = null; ui.panneau = null;
    ui.feuillet = false; ui.metier = null; ui.brevet = null; ui.defilement = {}; ui.champs = {}; ui.et = {}; ui.pourquoi = null;
    sauver(); rendre(true);
  }
  function changerMode(mode) {
    if (mode === st.mode) return;
    if (mode === "libre") { st.mode = "libre"; st.journal = []; ui.panneau = null; sauver(); rendre(); avis("Mode Libre : tu agis à la place de la personne qui tient le téléphone."); }
    else allerAuPas(st.famille === "garnier" ? st.pas : 1, "recit");
  }

  // ----------------------------------------------------------- événements
  // Tout geste passe par ici : en Récit, rien ne s'émet ; en Libre, le moteur
  // accepte ou refuse, et le refus s'explique avec les mots de l'option.
  function emettre(ev, options) {
    var o = options || {};
    if (st.mode === "recit") { avis(MSG_RECIT); return false; }
    var avant = st.etat, r = E.appliquer(st.etat, ev);
    if (r.refus) { avis(E.messageRefus(r.refus)); return false; }
    st.etat = r.etat;
    if (ev.type === "brevet_attester" && ev.issue !== "acquis") {
      // V1 : « pas encore » ne laisse aucune trace, journal compris.
      for (var i = st.journal.length - 1; i >= 0; i--) {
        var j = st.journal[i];
        if (j.type === "brevet_demander" && j.membre === ev.membre && j.brevet === ev.brevet) { st.journal.splice(i, 1); break; }
      }
    } else st.journal.push(ev);
    ui.annonces = ui.annonces.concat(nouvellesTransmissions(avant, st.etat));
    sauver();
    if (!o.silencieux) rendre();
    return true;
  }
  function emettreTout(evs) {
    for (var i = 0; i < evs.length; i++) if (!emettre(evs[i], { silencieux: true })) { rendre(); return false; }
    rendre();
    return true;
  }
  function semaineSuivante() {
    if (st.mode !== "libre") return;
    var r = E.semaineSuivante(st.etat);
    st.etat = r.etat; st.journal = st.journal.concat(r.evenements);
    sauver(); rendre();
    avis("Une semaine ordinaire est passée : postes tenus, plis cochés" + (r.evenements.some(function (e) { return e.type === "etabli_clore"; }) ? ", Établi tenu." : "."));
  }

  // ------------------------------------------------------------- mots
  function P(m) { return st.etat.membres[m] ? st.etat.membres[m].prenom : ""; }
  function liste(l) {
    if (!l.length) return "";
    if (l.length === 1) return l[0];
    return l.slice(0, -1).join(", ") + " et " + l[l.length - 1];
  }
  function prenoms(l) { return liste(l.map(P)); }
  function accord(m, masculin, feminin) { return st.etat.membres[m] && st.etat.membres[m].f ? feminin : masculin; }
  function maj(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function jour(d) { return E.dateFr(d, true); }               // « jeudi 7 janvier »
  function nomDuPoste(pid, forme) {                             // forme : "court" | "plaque" | "nom"
    var p = st.etat.postes[pid], mod = D.POSTE[p ? p.modele : pid];
    if (forme === "court") return (p && p.court) || mod.court;
    if (forme === "plaque") return (p && p.libelle) || mod.plaque;
    return (p && p.libelle) || mod.nom;
  }
  function nomBrevetCourt(b) {                                  // « la Table, Apprenti »
    return D.METIER[D.BREVET[b].metier].nom + ", " + D.NIVEAUX[D.BREVET[b].niveau].nom;
  }
  function titrePasseur(m, b) {                                 // « Passeuse de la Table »
    var def = D.BREVET[b], n = D.NIVEAUX[def.niveau].nom;
    if (def.niveau === "P") n = accord(m, "Passeur", "Passeuse");
    if (def.niveau === "A") n = accord(m, "Apprenti", "Apprentie");
    if (def.niveau === "C") n = accord(m, "Compagnon", "Compagnon");
    return n + " " + D.METIER[def.metier].de;
  }
  function refDate() {                       // avant la semaine 1, on regarde la semaine 1
    return st.etat.date < st.etat.reglages.semaine1 ? st.etat.reglages.semaine1 : st.etat.date;
  }

  // Typographie française : pas de guillemet, de deux-points ni de « h » orphelin en bout de ligne.
  function typo(s) {
    return String(s).replace(/« /g, "«\u00A0").replace(/ »/g, "\u00A0»").replace(/ ([:;?!])/g, "\u00A0$1").replace(/(\d) h\b/g, "$1\u00A0h");
  }
  function typographier(zone) {            // sur le texte affiché seulement : ni les attributs ni les champs
    if (!zone || !document.createTreeWalker) return;
    var w = document.createTreeWalker(zone, 4, null), n, t;
    while ((n = w.nextNode())) {
      if (n.parentNode && n.parentNode.nodeName === "TEXTAREA") continue;
      t = typo(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  }

  // ---------------------------------------------------------- petit HTML
  function attrs(d) {
    var s = "";
    Object.keys(d || {}).forEach(function (k) {
      if (d[k] !== undefined && d[k] !== null) s += " data-" + k + '="' + esc(d[k]) + '"';
    });
    return s;
  }
  // Bouton qui émet un événement : inactif en mode Récit (D58), ou pour la raison donnée.
  function bouton(texte, action, donnees, options) {
    var o = options || {}, pourquoi = o.inactif || (o.navigation || st.mode !== "recit" ? null : MSG_RECIT);
    return '<button type="button" class="btn ' + (o.cls || "") + (pourquoi === MSG_RECIT ? " btn--recit" : "") + '" data-a="' + action + '"' + attrs(donnees) +
      (pourquoi ? ' aria-disabled="true" title="' + esc(pourquoi) + '"' : "") +
      (o.aria ? ' aria-label="' + esc(o.aria) + '"' : "") + ">" + texte + "</button>";
  }
  function lien(texte, action, donnees, cls) {                  // navigation : toujours actif
    return '<button type="button" class="lien ' + (cls || "") + '" data-a="' + action + '"' + attrs(donnees) + ">" + texte + "</button>";
  }
  function ouvert(k, defaut) {
    var v = ui.ouverts[k];
    return ' data-k="' + esc(k) + '"' + ((v === undefined ? defaut : v) ? " open" : "");
  }
  function simule(texte) {
    return '<p class="simule"><span class="simule-marque">simulé dans ce démonstrateur</span> ' + texte + "</p>";
  }

  // ------------------------------------------------------------- l'avis
  var minuterie = null;
  function avis(message) {
    var el = document.getElementById("avis");
    el.textContent = "";
    el.classList.remove("visible");
    racine.clearTimeout(minuterie);
    racine.setTimeout(function () {
      el.textContent = typo(message); el.classList.add("visible");
      minuterie = racine.setTimeout(function () { el.classList.remove("visible"); }, 4000);
    }, 30);
  }

  // --------------------------------------------------------- navigation
  function aller(ecran, plus) {
    if (ecran === "etabli") { ui.ecran = "etabli"; if (!ui.temps && st.etat.etablis.ouvert) ui.temps = 1; }
    else { ui.ecran = ecran; }
    for (var k in (plus || {})) ui[k] = plus[k];
    ui.feuille = null; viderChamps("f-");
    if (ui.pasEncore && ui.pasEncore.vu) ui.pasEncore = null;       // dit une fois, puis plus rien
    try { if (racine.location.hash !== "#" + ecran) racine.location.hash = "#" + ecran; } catch (x) { /* cadre hébergé */ }
    rendre(true);
  }
  function viderChamps(prefixe) {
    Object.keys(ui.champs).forEach(function (k) { if (k.indexOf(prefixe) === 0) delete ui.champs[k]; });
    var l = document.querySelectorAll("[data-champ]");
    for (var i = 0; i < l.length; i++) if (l[i].getAttribute("data-champ").indexOf(prefixe) === 0) l[i].removeAttribute("data-champ");
  }
  function capterChamps() {                 // ce qui est saisi survit à un redessin
    var l = document.querySelectorAll("[data-champ]");
    for (var i = 0; i < l.length; i++) ui.champs[l[i].getAttribute("data-champ")] = l[i].value;
  }
  function ouvrirFeuille(f) { viderChamps("f-"); ui.feuille = f; rendre(); focusFeuille(); }
  function fermerFeuille() { if (ui.feuille) { viderChamps("f-"); ui.feuille = null; rendre(); } }
  function focusFeuille() {
    var t = document.getElementById("feuille-titre");
    if (t) { t.setAttribute("tabindex", "-1"); try { t.focus({ preventScroll: true }); } catch (x) { t.focus(); } }
  }

  // --------------------------------------------------------------- rendu
  function rendreEntete() {
    var fam = D.FAMILLES[st.famille];
    document.getElementById("entete-maison").textContent = fam.nom;
    document.getElementById("entete-acteur").innerHTML =
      '<span class="entete-acteur-mot">' + esc(P(ui.acteur)) + "</span>" + X.poincon(st.etat, ui.acteur, { acteur: true, taille: 36 });
    document.getElementById("entete-acteur").setAttribute("aria-label", "Qui tient le téléphone ? " + P(ui.acteur));
  }
  var NOM_ONGLET = { maison: "Maison", carnet: "Carnet", carte: "Carte", trousseau: "Trousseau", livre: "Livre" };
  function rendreOnglets() {
    document.getElementById("onglets").innerHTML = ECRANS.map(function (e) {
      return '<button type="button" class="onglet' + (ui.ecran === e ? " actif" : "") + '" data-a="aller" data-ecran="' + e + '"' +
        (ui.ecran === e ? ' aria-current="page"' : "") + ">" + X.icone(e) + "<span>" + NOM_ONGLET[e] + "</span></button>";
    }).join("");
  }
  function rendre(haut) {
    var S = st.etat;
    capterChamps();
    if (!S.membres[ui.acteur]) ui.acteur = E.adultes(S)[0];
    if (!S.membres[ui.trousseauDe] || S.membres[ui.trousseauDe].role === "passage") ui.trousseauDe = E.duFoyer(S)[0];
    var ecran = document.getElementById("ecran"), etabli = document.getElementById("etabli");
    var cleEcran = ui.ecran + (ui.ecran === "etabli" ? ui.temps : "");
    var zone = ui.ecran === "etabli" ? etabli : ecran;
    if (!haut) ui.defilement[cleEcran] = zone.scrollTop;
    document.body.setAttribute("data-mode", st.mode);
    document.body.setAttribute("data-etape", E.etape(S));
    document.body.setAttribute("data-famille", st.famille);
    rendreEntete(); rendreOnglets();
    var fond = ui.ecran === "etabli" ? "maison" : ui.ecran;
    ecran.className = "ecran ecran--" + fond + (S.sommeil && fond === "maison" ? " ecran--sommeil" : "");
    ecran.innerHTML = racine.FQ_ECRANS[fond]();
    if (ui.ecran === "etabli") { etabli.hidden = false; etabli.innerHTML = racine.FQ_ETABLI.rendre(); }
    else { etabli.hidden = true; etabli.innerHTML = ""; }
    zone.scrollTop = haut ? 0 : (ui.defilement[cleEcran] || 0);
    var f = document.getElementById("feuille"), v = document.getElementById("voile");
    if (ui.feuille) {
      var anc = f.scrollTop, meme = f.getAttribute("data-type") === ui.feuille.type;
      f.innerHTML = racine.FQ_FEUILLES.rendre(ui.feuille);
      f.setAttribute("data-type", ui.feuille.type);
      f.hidden = false; v.hidden = false;
      f.scrollTop = meme ? anc : 0;
    } else { f.hidden = true; v.hidden = true; f.innerHTML = ""; f.removeAttribute("data-type"); }
    typographier(ecran); typographier(etabli); typographier(f);
    racine.FQ_REGIE.rendre();
  }

  // ------------------------------------------------------------ écoute
  function surClic(ev) {
    var el = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!el) return;
    if (el.getAttribute("aria-disabled") === "true") { avis(el.getAttribute("title") || MSG_RECIT); return; }
    var f = actions[el.getAttribute("data-a")];
    if (f) f(el, ev);
  }
  function surTouche(ev) {
    if (ev.key === "Escape") {
      if (ui.feuille) { fermerFeuille(); return; }
      if (ui.panneau) { ui.panneau = null; racine.FQ_REGIE.rendre(); }
      return;
    }
    if ((ev.key === "Enter" || ev.key === " ") && ev.target.getAttribute && ev.target.getAttribute("role") === "button" &&
        ev.target.tagName !== "BUTTON") {
      ev.preventDefault(); surClic(ev);
    }
  }
  function surBascule(ev) {                       // mémorise les blocs dépliés
    var k = ev.target.getAttribute && ev.target.getAttribute("data-k");
    if (k) ui.ouverts[k] = ev.target.open;
  }

  actions["aller"] = function (el) {
    var plus = {};
    ["carte", "metier", "brevet"].forEach(function (k) { if (el.getAttribute("data-" + k)) plus[k] = el.getAttribute("data-" + k); });
    if (el.getAttribute("data-de")) plus.trousseauDe = el.getAttribute("data-de");
    if (el.getAttribute("data-feuillet")) plus.feuillet = el.getAttribute("data-feuillet") === "1";
    aller(el.getAttribute("data-ecran"), plus);
  };
  actions["fermer-feuille"] = function () { fermerFeuille(); };
  actions["feuille"] = function (el) {
    var f = {};
    for (var i = 0; i < el.attributes.length; i++) {
      var a = el.attributes[i];
      if (a.name.indexOf("data-") === 0 && a.name !== "data-a") f[a.name.slice(5)] = a.value;
    }
    ouvrirFeuille(f);
  };

  function demarrer() {
    var v = charger(), ancre = "";
    try { ancre = (racine.location.hash || "").replace("#", ""); } catch (x) { /* rien */ }
    document.addEventListener("click", surClic);
    document.addEventListener("keydown", surTouche);
    document.addEventListener("toggle", surBascule, true);
    document.addEventListener("change", function (ev) {     // un choix de liste qui change la suite du formulaire
      if (ev.target.getAttribute && ev.target.getAttribute("data-rendre")) rendre();
    });
    racine.addEventListener("hashchange", function () {
      var h = "";
      try { h = racine.location.hash.replace("#", ""); } catch (x) { return; }
      if (h !== ui.ecran && (ECRANS.indexOf(h) >= 0 || h === "etabli")) aller(h);
    });
    if (v && v.mode === "libre" && v.etat && v.etat.version === 1) {
      st.mode = "libre"; st.pas = v.pas || 1; st.famille = v.famille; st.etat = v.etat; st.journal = v.journal || [];
      ui.acteur = E.adultes(st.etat)[0]; ui.trousseauDe = ui.acteur; ui.ecran = "maison";
      rendre(true);
    } else { ui.accueil = !v; allerAuPas(v ? v.pas : 1, "recit"); }
    if (ECRANS.indexOf(ancre) >= 0 && ancre !== ui.ecran && st.mode === "libre") aller(ancre);
  }

  racine.FQ_APP = {
    st: st, ui: ui, actions: actions, MSG_RECIT: MSG_RECIT,
    demarrer: demarrer, rendre: rendre, emettre: emettre, emettreTout: emettreTout, avis: avis,
    aller: aller, ouvrirFeuille: ouvrirFeuille, fermerFeuille: fermerFeuille, viderChamps: viderChamps,
    allerAuPas: allerAuPas, chargerFamille: chargerFamille, changerMode: changerMode, semaineSuivante: semaineSuivante,
    oublier: oublier, sauver: sauver,
    P: P, liste: liste, prenoms: prenoms, accord: accord, maj: maj, jour: jour, nomDuPoste: nomDuPoste,
    nomBrevetCourt: nomBrevetCourt, titrePasseur: titrePasseur, refDate: refDate,
    bouton: bouton, lien: lien, ouvert: ouvert, simule: simule, attrs: attrs, typo: typo
  };
})(window);
