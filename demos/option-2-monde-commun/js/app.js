/* FQ — Le Monde commun. L'application : état de l'interface, mode Récit et
   mode Libre, régie, navigation, parole simulée, feuilles. Tout geste émet
   un événement traité par le moteur ; rien ne modifie l'état autrement. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees, M = racine.FQMoteur, X = racine.FQTextes, Q = racine.FQPictos;
  var A = { ecrans: {}, feuilles: {}, actions: {} };
  var ECRANS = ["vallee", "chantier", "carnet", "veillee", "journal", "atelier"];
  var NOMS_ECRANS = { vallee: "La Vallée", chantier: "Le Chantier", carnet: "Le Carnet", veillee: "La Veillée", journal: "Le Journal et l'Album", atelier: "L'Atelier" };

  /* Tableaux à l'intérieur d'un pas du récit (le numéro du pas ne change pas). */
  var TABLEAUX = {
    13: [{ ecran: "vallee" }, { ecran: "atelier", vue: "presence" }],
    24: [{ ecran: "vallee", vue: "brume", n: 1, constat: X.phrases.brume },
         { ecran: "vallee", n: 5, constat: X.phrases.brume_levee },
         { ecran: "veillee", vue: "recolte", n: 23 },
         { ecran: "veillee", vue: "grain" }]
  };

  var S = {
    famille: "lefevre", mode: "recit", pas: 1, tableau: 0, libres: [],
    etat: null, constat: "", dit: null, gain: null,
    ecran: "vallee", vue: null,
    sel: [], attente: null, feuille: null, poser: null, cueillette: null,
    carnet: null, onglet: "journal", v: {}, nuit: false, oreille: false,
    regieRepliee: false, legendeFermee: false, legendeEtendue: false, grainVu: "geste"
  };
  A.S = S;
  A.TABLEAUX = TABLEAUX;
  var minuteries = {};

  /* ------------------------------------------------------------------ */
  /* Petits outils de rendu                                              */
  /* ------------------------------------------------------------------ */
  function h(s) {
    /* les espaces devant ? ! : ; » et après « sont insécables, à la française */
    return String(s === null || s === undefined ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  }
  A.h = h;
  function attrs(o) {
    var s = "";
    Object.keys(o || {}).forEach(function (k) { if (o[k] !== null && o[k] !== undefined && o[k] !== false) s += " data-" + k + '="' + h(o[k]) + '"'; });
    return s;
  }
  /* Bouton rond à pictogramme, parlant. */
  A.rond = function (picto, action, dit, o) {
    o = o || {};
    return '<button type="button" class="rond' + (o.classe ? " " + o.classe : "") + '" data-action="' + action + '"' + attrs(o.data) +
      ' data-dit="' + h(dit) + '" aria-label="' + h(dit) + '"' + (o.presse !== undefined ? ' aria-pressed="' + (o.presse ? "true" : "false") + '"' : "") +
      (o.inactif ? ' aria-disabled="true"' : "") + ">" + (o.contenu || Q.picto(picto)) + (o.plus || "") + "</button>";
  };
  A.bouton = function (texte, action, o) {
    o = o || {};
    return '<button type="button" class="bouton' + (o.classe ? " " + o.classe : "") + '" data-action="' + action + '"' + attrs(o.data) +
      (o.dit ? ' data-dit="' + h(o.dit) + '"' : "") + (o.inactif ? " disabled" : "") + ">" + (o.picto ? Q.picto(o.picto) : "") + "<span>" + h(texte) + "</span></button>";
  };
  A.med = function (hab, etats, classe) { return Q.medaillon(hab, etats, classe); };
  /* Médaillon touchable. */
  A.visage = function (hab, action, o) {
    o = o || {};
    var dit = o.dit || hab.prenom;
    return '<button type="button" class="visage' + (o.classe ? " " + o.classe : "") + (o.choisi ? " est-choisi" : "") + '" data-action="' + action + '" data-h="' + hab.id + '"' + attrs(o.data) +
      ' data-dit="' + h(dit) + '" aria-label="' + h(dit) + '"' + (o.choisi !== undefined ? ' aria-pressed="' + (o.choisi ? "true" : "false") + '"' : "") +
      (o.inactif ? ' aria-disabled="true"' : "") + ">" + Q.medaillon(hab, { choisi: o.choisi, bras: o.bras, absent: o.absent, gardien: o.gardien }) +
      (o.sansNom ? "" : '<span class="prenom">' + h(hab.prenom) + "</span>") + "</button>";
  };
  A.simule = function (texte) { return '<p class="simule">' + h(texte || X.phrases.simule) + "</p>"; };
  A.gains = function (gain) {
    if (!gain) return "";
    var s = "";
    [["buches", "buche"], ["pierres", "pierre"], ["braises", "braise"]].forEach(function (q) {
      if (gain[q[0]]) s += '<span class="gain-un">' + Q.picto(q[1]) + '<b>' + gain[q[0]] + "</b></span>";
    });
    return s ? '<span class="gains">' + s + "</span>" : "";
  };
  A.entete = function (titre, phrase) {
    return '<header class="entete"><h1>' + h(titre) + '</h1><p class="constat-phrase" aria-live="polite">' + h(phrase || "") + "</p></header>";
  };
  A.hab = function (id) { return M.habitant(S.etat, id) || { id: id, prenom: "quelqu'un", ruban: D.RUBAN_INVITE, marque: "rond_ouvert" }; };
  A.ui = function () { return M.interface(S.etat); };

  /* ------------------------------------------------------------------ */
  /* Mode Récit : états rejoués depuis l'état initial                    */
  /* ------------------------------------------------------------------ */
  var etatsPas = [];
  function etatApresPas(k) {
    if (!etatsPas[0]) etatsPas[0] = M.etatInitial("lefevre");
    for (var i = 1; i <= k; i++) {
      if (!etatsPas[i]) etatsPas[i] = M.enchainer(etatsPas[i - 1], D.recit[i - 1].evenements).etat;
    }
    return etatsPas[k];
  }
  function tableauxDe(pas) {
    var r = D.recit[pas - 1];
    return TABLEAUX[pas] || [{ ecran: r.ecran, vue: r.vue }];
  }
  A.tableauxDe = tableauxDe;
  function calculRecit(pas, t) {
    var r = D.recit[pas - 1], tab = tableauxDe(pas)[t] || tableauxDe(pas)[0];
    var evts = tab.n ? r.evenements.slice(0, tab.n) : r.evenements;
    var e = etatApresPas(pas - 1), res = { etat: e, constat: "", dit: null, gain: null, dernier: null, tab: tab };
    if (evts.length) {
      e = M.enchainer(e, evts.slice(0, -1)).etat;
      var dernier = evts[evts.length - 1], x = M.appliquer(e, dernier);
      res.etat = x.etat;
      res.dernier = dernier;
      if (dernier.t !== "ellipse" && dernier.t !== "date" && x.effets[0] && x.effets[0].type !== "refus") {
        var k = X.constat(x.etat, x.effets, dernier);
        res.constat = k.phrase; res.dit = k.dit; res.gain = k.gain;
      }
    }
    if (tab.constat) { res.constat = tab.constat; res.dit = null; res.gain = null; }
    return res;
  }

  function viderGestes() {
    S.sel = []; S.attente = null; S.feuille = null; S.poser = null; S.cueillette = null;
    Object.keys(minuteries).forEach(function (k) { clearTimeout(minuteries[k]); delete minuteries[k]; });
    fermerBulle();
  }
  function installerVue(ecran, vue) {
    S.ecran = ecran === "cueillette" ? "vallee" : ecran;
    S.vue = vue || null;
    S.v = {};
    S.cueillette = null;
    if (ecran === "cueillette") S.cueillette = { resultat: { phrase: S.constat, dit: S.dit, gain: S.gain }, fixe: true };
    if (ecran === "carnet") S.carnet = vue || S.carnet || M.residents(S.etat)[0].id;
    if (ecran === "journal") S.onglet = vue === "album" ? "album" : "journal";
    if (ecran === "veillee") S.v = { t: vue || null, revoir: true };
    if (ecran === "chantier" && vue && vue.indexOf("cartel:") === 0) {
      var id = vue.slice(7), bati = null;
      S.etat.ouvrages.forEach(function (o) { if (o.ouvrage === id) bati = o; });
      if (bati) S.feuille = { type: "cartel", o: bati.id };
    }
  }
  A.allerAuPas = function (pas, tableau) {
    pas = Math.max(1, Math.min(D.recit.length, pas));
    var tabs = tableauxDe(pas);
    tableau = Math.max(0, Math.min(tabs.length - 1, tableau || 0));
    viderGestes();
    S.famille = "lefevre"; S.mode = "recit"; S.pas = pas; S.tableau = tableau; S.libres = [];
    var c = calculRecit(pas, tableau);
    S.etat = c.etat; S.constat = c.constat; S.dit = c.dit; S.gain = c.gain;
    S.legendeFermee = false;
    S.nuit = false;
    S.passage = null;
    if (c.dernier && (c.dernier.t === "coup" || c.dernier.t === "vu") && c.tab.ecran === "cueillette") S.sel = c.dernier.h.slice();
    installerVue(c.tab.ecran, c.tab.vue);
    grainNouveau(false);
    ecrireHash();
    sauver();
    A.rendre();
  };
  A.suivant = function () {
    if (S.mode !== "recit") return A.allerAuPas(S.pas, S.tableau);
    if (S.tableau < tableauxDe(S.pas).length - 1) return A.allerAuPas(S.pas, S.tableau + 1);
    if (S.pas < D.recit.length) A.allerAuPas(S.pas + 1, 0);
  };
  A.precedent = function () {
    if (S.mode !== "recit") return A.allerAuPas(S.pas, S.tableau);
    if (S.tableau > 0) return A.allerAuPas(S.pas, S.tableau - 1);
    if (S.pas > 1) A.allerAuPas(S.pas - 1, tableauxDe(S.pas - 1).length - 1);
  };
  /* Mode Libre : on continue depuis l'état du pas affiché. */
  A.passerEnLibre = function () {
    if (S.mode === "libre") return;
    S.mode = "libre"; S.libres = [];
    if (S.v) S.v.revoir = false;
  };
  A.changerFamille = function (id) {
    viderGestes();
    S.famille = id; S.mode = "libre"; S.libres = []; S.pas = 1; S.tableau = 0;
    S.etat = M.etatInitial(id);
    S.constat = ""; S.dit = null; S.gain = null; S.nuit = false; S.grainVu = "geste";
    installerVue("vallee", null);
    S.carnet = M.residents(S.etat)[0].id;
    ecrireHash(); sauver(); A.rendre();
  };

  /* ------------------------------------------------------------------ */
  /* Émettre un événement                                                */
  /* ------------------------------------------------------------------ */
  A.emettre = function (evt, o) {
    o = o || {};
    if (S.mode === "recit") A.passerEnLibre();
    var x = M.appliquer(S.etat, evt), premier = x.effets[0];
    if (premier && premier.type === "refus") {
      if (!o.muet) { S.constat = X.refus(premier); S.dit = null; S.gain = null; }
      return { ok: false, refus: premier };
    }
    S.etat = x.etat;
    S.libres.push(evt);
    if (!o.muet) {
      var k = X.constat(S.etat, x.effets, evt);
      if (k.phrase) { S.constat = k.phrase; S.dit = k.dit; S.gain = k.gain; }
    }
    x.effets.forEach(function (f) {
      if (f.type === "cairn" && evt.t !== "page_mois") S.cairnAttend = f.id;
    });
    grainNouveau(false);
    sauver();
    return { ok: true, effets: x.effets };
  };
  /* La feuille « grain_fait_* » s'affiche une fois à chaque passage. */
  function grainNouveau(discret) {
    var g = M.grain(S.etat), rangs = { geste: 0, jour: 1, semaine: 2, saison: 3, eteint: 4 };
    if (rangs[g] > rangs[S.grainVu] && !discret) {
      /* En Récit, le passage s'annonce sur un ruban qui ne masque rien ; en Libre, sur une feuille. */
      if (S.mode === "recit") S.passage = g;
      else if (!S.feuille) S.feuille = { type: "grain", grain: g };
    }
    S.grainVu = g;
  }

  /* ------------------------------------------------------------------ */
  /* Conservation (facultative : tout marche sans)                       */
  /* ------------------------------------------------------------------ */
  function sauver() {
    try {
      racine.localStorage.setItem(D.CLE_STOCKAGE, JSON.stringify({ famille: S.famille, mode: S.mode, pas: S.pas, tableau: S.tableau, libres: S.libres, ecran: S.ecran }));
    } catch (err) { /* sans conservation */ }
  }
  function relire() {
    try {
      var brut = racine.localStorage.getItem(D.CLE_STOCKAGE);
      if (!brut) return null;
      var o = JSON.parse(brut);
      if (!o || typeof o !== "object" || !Array.isArray(o.libres)) return null;
      return o;
    } catch (err) { return null; }
  }
  function effacer() { try { racine.localStorage.removeItem(D.CLE_STOCKAGE); } catch (err) { /* rien */ } }

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */
  function ecrireHash() {
    var cible = "#" + (S.cueillette ? "cueillette" : S.ecran);
    try { if (racine.location.hash !== cible) racine.history.replaceState(null, "", cible); } catch (err) { /* fichier local sans historique */ }
  }
  A.aller = function (ecran, vue) {
    fermerBulle();
    S.feuille = null; S.attente = null;
    if (ecran === "cueillette") { S.ecran = "vallee"; S.cueillette = S.cueillette || {}; }
    else {
      S.ecran = ecran; S.cueillette = null;
      S.vue = vue || null;
      if (ecran === "carnet") S.carnet = vue || S.carnet || M.residents(S.etat)[0].id;
      if (ecran === "journal" && vue) S.onglet = vue;
      if (ecran !== "vallee") S.poser = null;
    }
    ecrireHash(); sauver(); A.rendre();
    var scene = document.getElementById("scene");
    if (scene) scene.scrollTop = 0;
  };
  function lireHash() {
    var x = (racine.location.hash || "").replace(/^#/, "");
    if (x === "cueillette") { S.ecran = "vallee"; S.cueillette = S.cueillette || {}; return true; }
    if (ECRANS.indexOf(x) >= 0) { if (S.ecran !== x) { S.ecran = x; S.cueillette = null; S.feuille = null; } return true; }
    return false;
  }

  /* ------------------------------------------------------------------ */
  /* La parole (simulée) : bulle de papier                               */
  /* ------------------------------------------------------------------ */
  function fermerBulle() {
    var b = document.getElementById("bulle");
    if (b) { b.hidden = true; b.innerHTML = ""; }
  }
  A.fermerBulle = fermerBulle;
  A.dire = function (el, o) {
    o = o || {};
    var b = document.getElementById("bulle"), texte = o.texte || el.getAttribute("data-dit") || "";
    var voix = o.voix !== undefined ? o.voix : el.getAttribute("data-voix");
    if (!texte && !voix) return;
    var tete = "", de = el.getAttribute("data-de"), a = el.getAttribute("data-a");
    if (de) tete = '<span class="bulle-visages">' + Q.medaillon(A.hab(de)) + (a ? '<span class="vers">' + Q.picto("droite") + "</span>" + Q.medaillon(A.hab(a)) : "") + "</span>";
    b.innerHTML = tete + '<p class="bulle-phrase">' + h(texte) + "</p>" +
      (voix ? '<p class="bulle-voix">' + Q.picto("voix") + "<span>« " + h(voix.replace(/^« ?| ?»$/g, "")) + " »</span></p>" : "") +
      '<p class="simule">' + h(voix ? X.phrases.memo : X.phrases.lu) + "</p>";
    b.hidden = false;
    var r = el.getBoundingClientRect(), bw = Math.min(340, racine.innerWidth - 16);
    b.style.width = bw + "px";
    var x = Math.max(8, Math.min(racine.innerWidth - bw - 8, r.left + r.width / 2 - bw / 2));
    b.style.left = x + "px";
    var hb = b.offsetHeight, y = r.top - hb - 10;
    if (y < 8) y = Math.min(racine.innerHeight - hb - 8, r.bottom + 10);
    b.style.top = Math.max(8, y) + "px";
  };

  /* ------------------------------------------------------------------ */
  /* Rendu                                                               */
  /* ------------------------------------------------------------------ */
  function rail() {
    var ui = A.ui(), s = '<div class="rail-ecrans">';
    ui.rail.forEach(function (id) {
      var actif = S.ecran === id;
      s += '<button type="button" class="rail-bouton' + (actif ? " est-actif" : "") + '" data-action="aller" data-ecran="' + id + '" data-dit="' + h(NOMS_ECRANS[id]) + '" aria-label="' + h(NOMS_ECRANS[id]) + '"' +
        (actif ? ' aria-current="page"' : "") + ">" + Q.picto(id) + "</button>";
    });
    s += '</div><div class="rail-outils">';
    s += A.rond("oreille", "oreille", S.oreille ? "Mode écoute : touche une chose, elle dit son nom. Touche l'oreille pour en sortir." : "L'oreille : pour entendre ce que dit chaque chose.", { classe: "outil" + (S.oreille ? " est-actif" : ""), presse: S.oreille });
    if (S.etat.deblocages.sentierEclaire && ui.grain !== "eteint") s += A.rond("lune", "lune", "La lune : voir la Vallée de nuit.", { classe: "outil" + (S.nuit ? " est-actif" : ""), presse: S.nuit });
    if (ui.saisie) s += A.rond("sablier", "sablier", "Le sablier d'écran.", { classe: "outil" });
    return s + "</div>";
  }
  function legende() {
    var el = document.getElementById("legende");
    if (S.mode !== "recit" || S.legendeFermee) { el.hidden = true; el.innerHTML = ""; return; }
    var r = D.recit[S.pas - 1], tabs = tableauxDe(S.pas), points = "";
    if (tabs.length > 1) {
      points = '<span class="legende-tableaux" aria-label="Tableau ' + (S.tableau + 1) + " sur " + tabs.length + '">';
      tabs.forEach(function (t, i) { points += '<i class="' + (i === S.tableau ? "est-ici" : "") + '"></i>'; });
      points += "</span>";
    }
    el.hidden = false;
    var accueil = S.pas === 1 && S.tableau === 0 ? '<p class="legende-accueil"><b>Le Monde commun.</b> Une famille, une vallée dessinée : chaque coup de main, de qui que ce soit, y apporte du bois pour tous, et personne n\'a de score. ' +
      '<b>Suivant ▶</b> fait avancer le récit des Lefèvre, un an en trente pas ; toucher un visage ou un besoin du jour, c\'est jouer à leur place.</p>' : "";
    el.className = "legende";
    el.innerHTML = '<div class="legende-texte" id="legende-texte">' + accueil + '<p class="legende-quand">' + h(X.maj(r.quand)) + points + '</p><p class="legende-recit">' + h(r.legende) +
      (r.replique ? ' <span class="legende-replique">' + h(r.replique) + "</span>" : "") + "</p>" +
      (S.passage ? '<p class="legende-passage"><b>Un passage : la Vallée s\'efface d\'un cran.</b> <span>' + h(X.phrases["grain_fait_" + S.passage]) + "</span></p>" : "") + "</div>" +
      '<div class="legende-boutons"><button type="button" class="legende-fermer" data-action="fermer-legende" aria-label="Fermer la légende">×</button>' +
      '<button type="button" class="legende-etendre" data-action="etendre-legende" aria-controls="legende-texte" aria-expanded="' + !!S.legendeEtendue + '" aria-label="' +
      (S.legendeEtendue ? "Réduire la légende" : "Lire toute la légende") + '">' + (S.legendeEtendue ? "▴" : "▾") + "</button></div>";
    ajusterLegende();
  }
  /* Sur un petit écran la légende se tient à quelques lignes ; si le texte
     est coupé, un bouton la déplie. Rien ne se replie quand tout tient. */
  function ajusterLegende() {
    var el = document.getElementById("legende"), t = document.getElementById("legende-texte");
    if (!el || el.hidden || !t) return;
    el.classList.remove("est-etendue");
    var coupee = t.scrollHeight > t.clientHeight + 3;
    el.classList.toggle("est-repliable", coupee);
    el.classList.toggle("est-etendue", coupee && !!S.legendeEtendue);
  }
  function regie() {
    var el = document.getElementById("regie");
    el.className = "regie" + (S.regieRepliee ? " est-repliee" : "");
    document.body.classList.toggle("regie-repliee", S.regieRepliee);
    if (S.regieRepliee) {
      el.innerHTML = '<button type="button" class="regie-pastille" data-action="deplier-regie" aria-label="Déplier la régie">Régie</button>';
      return;
    }
    var recit = S.mode === "recit", s = "";
    s += '<span class="regie-etiquette">Démonstrateur — famille fictive</span>';
    s += '<span class="regie-date" title="Date simulée">' + h(X.dateComplete(S.etat.date)) + "</span>";
    s += '<span class="regie-modes" role="group" aria-label="Mode">' +
      '<button type="button" data-action="mode-recit" aria-pressed="' + recit + '">Récit</button>' +
      '<button type="button" data-action="mode-libre" aria-pressed="' + !recit + '">Libre</button></span>';
    if (recit) {
      var debut = S.pas === 1 && S.tableau === 0, fin = S.pas === D.recit.length && S.tableau === tableauxDe(S.pas).length - 1;
      s += '<button type="button" data-action="precedent"' + (debut ? " disabled" : "") + ">◀ Précédent</button>" +
        '<span class="regie-pas" aria-label="Pas ' + S.pas + " sur " + D.recit.length + '">' + S.pas + " / " + D.recit.length + "</span>" +
        '<button type="button" class="regie-suivant" data-action="suivant"' + (fin ? " disabled" : "") + ">Suivant ▶</button>";
    }
    s += '<label class="regie-aller"><span class="regie-cache">Aller à…</span><select data-change="aller-a" aria-label="Aller à…"><option value="">Aller à…</option>';
    D.sauts.forEach(function (x) { s += '<option value="' + x.pas + '">' + h(x.nom) + "</option>"; });
    s += "</select></label>";
    if (!recit) {
      s += '<button type="button" data-action="jour-suivant">Jour suivant</button><button type="button" data-action="semaine-suivante">Semaine suivante</button>';
    }
    s += '<button type="button" data-action="reinitialiser">Réinitialiser</button>';
    s += '<button type="button" class="regie-replier" data-action="replier-regie" aria-label="Replier la régie">▾</button>';
    el.innerHTML = s;
  }
  function feuille() {
    var el = document.getElementById("feuille");
    if (!S.feuille || !A.feuilles[S.feuille.type]) { el.hidden = true; el.innerHTML = ""; return; }
    var f = A.feuilles[S.feuille.type](S.feuille);
    if (!f) { S.feuille = null; el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.innerHTML = '<div class="feuille' + (f.classe ? " " + f.classe : "") + '" role="dialog" aria-modal="true" aria-label="' + h(f.titre) + '" tabindex="-1">' +
      '<button type="button" class="feuille-fermer" data-action="fermer-feuille" aria-label="Fermer">' + Q.picto("croix") + "</button>" +
      (f.sansTitre ? "" : '<h2 class="feuille-titre">' + h(f.titre) + "</h2>") + f.corps + "</div>";
  }
  /* La légende est dans le flux : sa hauteur est donnée aux panneaux fixes
     (Cueillette au téléphone, feuilles) pour qu'ils ne la recouvrent pas. */
  function mesurerLegende() {
    var el = document.getElementById("legende");
    document.body.style.setProperty("--legende", (el && !el.hidden ? el.offsetHeight : 0) + "px");
  }
  A.rendre = function () {
    var scene = document.getElementById("scene"), ui = A.ui();
    if (ui.rail.indexOf(S.ecran) < 0) { S.ecran = ui.rail[0]; S.cueillette = null; }
    /* mémoriser défilements et focus */
    var defile = {}, actif = document.activeElement, cle = actif && actif.getAttribute ? actif.getAttribute("data-cle") : null;
    Array.prototype.forEach.call(document.querySelectorAll("[data-defile]"), function (el) { defile[el.getAttribute("data-defile")] = [el.scrollLeft, el.scrollTop]; });
    var avantFeuille = !document.getElementById("feuille").hidden, avantCueillette = !!document.querySelector(".cueillette");
    document.getElementById("rail").innerHTML = rail();
    document.body.setAttribute("data-ecran", S.ecran);
    document.body.setAttribute("data-grain", ui.grain);
    document.body.classList.toggle("mode-oreille", S.oreille);
    scene.className = "scene scene-" + S.ecran;
    scene.innerHTML = (A.ecrans[S.ecran] || A.ecrans.vallee)(S);
    feuille(); legende(); regie();
    mesurerLegende();
    /* une feuille ou un panneau déjà ouverts ne rejouent pas leur entrée */
    var dejaF = document.querySelector("#feuille .feuille"), dejaC = document.querySelector(".cueillette");
    if (dejaF && avantFeuille) dejaF.classList.add("sans-entree");
    if (dejaC && avantCueillette) dejaC.classList.add("sans-entree");
    Array.prototype.forEach.call(document.querySelectorAll("[data-defile]"), function (el) {
      var q = defile[el.getAttribute("data-defile")];
      if (q) { el.scrollLeft = q[0]; el.scrollTop = q[1]; }
    });
    var f = document.querySelector("#feuille .feuille");
    if (f && !avantFeuille) { var auto = f.querySelector("[data-auto]"); (auto || f).focus(); }
    else if (cle) { var el = document.querySelector('[data-cle="' + cle + '"]'); if (el) el.focus(); }
    document.title = NOMS_ECRANS[S.ecran] + " — FQ, Le Monde commun (démonstrateur)";
  };
  /* Phrase de constat seule, sans tout redessiner. */
  A.constater = function (phrase, dit) { S.constat = phrase; S.dit = dit || null; S.gain = null; };

  /* ------------------------------------------------------------------ */
  /* Sélection des visages                                               */
  /* ------------------------------------------------------------------ */
  A.armerSelection = function () {
    clearTimeout(minuteries.sel);
    if (!S.sel.length && !S.attente) return;
    minuteries.sel = setTimeout(function () {
      if (S.cueillette || S.feuille) return A.armerSelection();
      S.sel = []; S.attente = null; A.rendre();
    }, 20000);
  };
  A.viderSelection = function () { S.sel = []; S.attente = null; clearTimeout(minuteries.sel); };
  A.minuterie = function (nom, ms, f) { clearTimeout(minuteries[nom]); minuteries[nom] = setTimeout(f, ms); };
  A.arreter = function (nom) { clearTimeout(minuteries[nom]); delete minuteries[nom]; };

  /* ------------------------------------------------------------------ */
  /* Actions de la régie et du rail                                      */
  /* ------------------------------------------------------------------ */
  var ACT = A.actions;
  ACT.aller = function (el) { A.aller(el.getAttribute("data-ecran"), el.getAttribute("data-vue")); };
  ACT.suivant = function () { A.suivant(); };
  ACT.precedent = function () { A.precedent(); };
  ACT["mode-recit"] = function () { if (S.mode !== "recit" || S.famille !== "lefevre") A.allerAuPas(S.pas, S.tableau); };
  ACT["mode-libre"] = function () { if (S.mode !== "libre") { A.passerEnLibre(); sauver(); A.rendre(); } };
  ACT["jour-suivant"] = function () {
    viderGestes();
    A.emettre({ t: "date", d: M.plusJours(S.etat.date, 1) }, { muet: true });
    S.constat = M.enBrume(S.etat) ? X.phrases.brume : ""; S.dit = null; S.gain = null;
    A.rendre();
  };
  ACT["semaine-suivante"] = function () {
    viderGestes();
    A.emettre({ t: "date", d: M.plusJours(M.lundiDe(S.etat.date), 7) }, { muet: true });
    S.constat = M.enBrume(S.etat) ? X.phrases.brume : ""; S.dit = null; S.gain = null;
    A.rendre();
  };
  ACT.reinitialiser = function () { effacer(); S.grainVu = "geste"; S.regieRepliee = false; S.legendeEtendue = false; S.oreille = false; A.allerAuPas(1, 0); };
  ACT["replier-regie"] = function () { S.regieRepliee = true; A.rendre(); };
  ACT["deplier-regie"] = function () { S.regieRepliee = false; A.rendre(); };
  ACT["fermer-legende"] = function () { S.legendeFermee = true; A.rendre(); };
  ACT["etendre-legende"] = function () {
    S.legendeEtendue = !S.legendeEtendue; legende(); mesurerLegende();
    var b = document.querySelector(".legende-etendre"); if (b) b.focus();
  };
  ACT["fermer-feuille"] = function () { S.feuille = null; A.arreter("sablier"); A.rendre(); };
  ACT.oreille = function () { S.oreille = !S.oreille; A.rendre(); };
  ACT.lune = function () { S.nuit = !S.nuit; if (S.ecran !== "vallee") return A.aller("vallee"); A.rendre(); };
  ACT.bulle = function (el) { A.dire(el); };
  ACT.rien = function () {};
  var CHANGEMENTS = A.changements = {};
  CHANGEMENTS["aller-a"] = function (el) { if (el.value) A.allerAuPas(parseInt(el.value, 10), 0); };

  /* ------------------------------------------------------------------ */
  /* Écoute des gestes                                                   */
  /* ------------------------------------------------------------------ */
  var appui = { minuterie: null, long: false, x: 0, y: 0 };
  function cible(e, attribut) {
    var el = e.target;
    while (el && el !== document) {
      if (el.getAttribute && el.getAttribute(attribut) !== null) return el;
      el = el.parentNode;
    }
    return null;
  }
  function surClic(e) {
    if (appui.long) { appui.long = false; e.preventDefault(); return; }
    var bulle = document.getElementById("bulle");
    var dansBulle = bulle.contains(e.target);
    if (!bulle.hidden) { fermerBulle(); if (dansBulle) return; }
    var el = cible(e, "data-action");
    if (!el) {
      if (S.oreille) { var d = cible(e, "data-dit"); if (d) A.dire(d); }
      if (e.target === document.getElementById("feuille")) { S.feuille = null; A.arreter("sablier"); A.rendre(); }
      return;
    }
    if (el.disabled) return;
    var nom = el.getAttribute("data-action");
    var regieOuOutil = !!cible(e, "data-regie") || el.closest("#regie") || nom === "oreille" || nom === "fermer-legende" || nom === "etendre-legende";
    if (S.oreille && !regieOuOutil && el.getAttribute("data-dit")) { A.dire(el); return; }
    if (ACT[nom]) ACT[nom](el, e);
  }
  function demarrerAppui(e) {
    var el = cible(e, "data-dit");
    clearTimeout(appui.minuterie);
    appui.long = false;
    if (!el) return;
    appui.x = e.clientX; appui.y = e.clientY;
    appui.minuterie = setTimeout(function () { appui.long = true; A.dire(el); }, 500);
  }
  function finAppui() { clearTimeout(appui.minuterie); setTimeout(function () { appui.long = false; }, 350); }

  A.demarrer = function () {
    document.addEventListener("click", surClic);
    document.addEventListener("pointerdown", demarrerAppui);
    document.addEventListener("pointerup", function () { clearTimeout(appui.minuterie); if (appui.long) setTimeout(function () { appui.long = false; }, 350); });
    document.addEventListener("pointercancel", finAppui);
    document.addEventListener("pointermove", function (e) {
      if (Math.abs(e.clientX - appui.x) + Math.abs(e.clientY - appui.y) > 14) clearTimeout(appui.minuterie);
    });
    document.addEventListener("contextmenu", function (e) { if (cible(e, "data-dit")) e.preventDefault(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var bulle = document.getElementById("bulle");
        if (!bulle.hidden) return fermerBulle();
        if (S.feuille) { S.feuille = null; A.arreter("sablier"); A.rendre(); }
        else if (S.cueillette) { S.cueillette = null; ecrireHash(); A.rendre(); }
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.getAttribute && e.target.getAttribute("data-action") && e.target.tagName !== "BUTTON" && e.target.tagName !== "A") {
        e.preventDefault();
        var nom = e.target.getAttribute("data-action");
        if (ACT[nom]) ACT[nom](e.target, e);
      }
    });
    document.addEventListener("change", function (e) {
      var el = cible(e, "data-change");
      if (el && CHANGEMENTS[el.getAttribute("data-change")]) CHANGEMENTS[el.getAttribute("data-change")](el, e);
    });
    document.addEventListener("input", function (e) {
      var el = cible(e, "data-saisie");
      if (el && S.feuille) S.feuille[el.getAttribute("data-saisie")] = el.value;
      else if (el) S.v[el.getAttribute("data-saisie")] = el.value;
    });
    racine.addEventListener("resize", function () { ajusterLegende(); mesurerLegende(); });
    racine.addEventListener("hashchange", function () { if (lireHash()) { sauver(); A.rendre(); } });

    var garde = relire();
    if (garde && D.familles[garde.famille]) {
      try {
        S.famille = garde.famille;
        var pas = Math.max(1, Math.min(D.recit.length, garde.pas || 1)), tab = garde.tableau || 0;
        if (garde.mode === "libre") {
          var base = S.famille === "lefevre" ? calculRecit(pas, Math.min(tab, tableauxDe(pas).length - 1)).etat : M.etatInitial(S.famille);
          S.mode = "libre"; S.pas = pas; S.tableau = tab; S.libres = garde.libres;
          S.etat = M.enchainer(base, garde.libres).etat;
          S.grainVu = M.grain(S.etat);
          S.ecran = ECRANS.indexOf(garde.ecran) >= 0 ? garde.ecran : "vallee";
          S.carnet = M.residents(S.etat)[0].id;
          lireHash();
          A.rendre();
          return;
        }
        S.grainVu = M.grain(calculRecit(pas, 0).etat);
        A.allerAuPas(pas, tab);
        return;
      } catch (err) { effacer(); }
    }
    A.allerAuPas(1, 0);
  };

  racine.FQApp = A;
})(window);
