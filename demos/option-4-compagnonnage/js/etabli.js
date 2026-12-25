/* Le Compagnonnage — l'Établi guidé : ouverture, cinq temps, clôture.
 * Plein écran : les onglets sont couverts, la régie reste. Un temps = un écran
 * qui défile ; on peut fermer et reprendre tant que l'Établi n'est pas clos.
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE, X = racine.FQ_DESSINS, A = racine.FQ_APP, esc = X.esc;
  var O = racine.FQ_ECRANS.outils, F = racine.FQ_FEUILLES;
  var st = A.st, ui = A.ui, P = A.P, act = A.actions;
  function S() { return st.etat; }
  function nb(n) { return E.enLettres(n); }
  function champ(id, defaut) { return ui.champs[id] !== undefined ? ui.champs[id] : (defaut || ""); }
  function val(id) { var el = document.getElementById(id); return el ? (el.value || "").trim() : ""; }
  var NOMS = ["", "Les mercis", "Le tour des postes", "Les envies", "Les postes", "L'ouvrage commun"];
  function lundiProchain() { return E.plus(E.lundiDe(S().date), 7); }
  function enReprise() { return S().etablis.ouvert && S().etablis.reprise; }
  function ordre() {                      // en reprise, l'adulte en premier
    var enf = E.ordreDuChoix(S()), ad = E.adultes(S());
    return enReprise() ? ad.concat(enf) : enf.concat(ad);
  }
  // Choix à l'Établi : gardé dans ui.et, puis redessin.
  function choix(liste, cle, courant, multiple, plus) {
    var h = '<div class="choix-personnes" role="group">';
    function est(v) { return multiple ? (courant || []).indexOf(v) >= 0 : courant === v; }
    liste.forEach(function (m) {
      h += '<button type="button" class="choix-personne' + (est(m) ? " actif" : "") + '" data-a="et-choix" data-cle="' + cle + '" data-val="' + m + '"' +
        (multiple ? ' data-multiple="1"' : "") + ' aria-pressed="' + est(m) + '">' + X.poincon(S(), m, { taille: 36, acteur: est(m) }) + "<span>" + esc(P(m)) + "</span></button>";
    });
    (plus || []).forEach(function (x) {
      h += '<button type="button" class="choix-personne choix-personne--autre' + (est(x[0]) ? " actif" : "") + '" data-a="et-choix" data-cle="' + cle + '" data-val="' + x[0] + '"' +
        (multiple ? ' data-multiple="1" data-seul="1"' : "") + ' aria-pressed="' + est(x[0]) + '"><span class="choix-rond" aria-hidden="true"></span><span>' + esc(x[1]) + "</span></button>";
    });
    return h + "</div>";
  }
  act["et-choix"] = function (el) {
    var k = el.getAttribute("data-cle"), v = el.getAttribute("data-val");
    if (el.getAttribute("data-multiple")) {
      var l = (ui.et[k] || []).slice(), i = l.indexOf(v);
      if (el.getAttribute("data-seul")) l = i >= 0 ? [] : [v];
      else { l = l.filter(function (x) { return x !== "seul"; }); if (i >= 0) l.splice(l.indexOf(v), 1); else l.push(v); }
      ui.et[k] = l;
    } else ui.et[k] = ui.et[k] === v && el.getAttribute("data-bascule") ? null : v;
    A.rendre();
  };

  // ------------------------------------------------------------ ouverture
  function ouverture() {
    var meneurs = E.tourDesMeneurs(S()), meneur = ui.et.meneur || E.meneurSuivant(S()), h = '<div class="et-ouverture">';
    if (S().etablis.sautes >= 2) {
      h += '<p class="et-grand">Deux Établis n\'ont pas eu lieu. On ne refait pas le compte.</p>' +
        '<p class="et-actes">' + A.bouton("Reprendre où on en était", "et-ouvrir", { meneur: meneur, reprise: "1" }, { cls: "btn--plein btn--grand" }) + "</p>";
      return h + "</div>";
    }
    h += '<p class="et-grand">C\'est ' + esc(P(meneur)) + " qui mène. Quinze à vingt minutes.</p>" +
      '<p class="et-sous">' + esc(A.maj(S().reglages.etabli_libelle || "")) + ". Le téléphone au milieu de la table, les carnets de papier à côté.</p>";
    h += '<h3 class="et-question">Qui mène ?</h3>' + choix(meneurs, "meneur", meneur) +
      '<p class="note">À tour de rôle, à partir de 9 ans. Celui qui mène lit les écrans à voix haute ; il ne décide pas plus que les autres.</p>';
    h += '<ol class="et-plan">' + NOMS.slice(1).map(function (n) { return "<li>" + n + "</li>"; }).join("") + "</ol>";
    h += '<p class="et-actes">' + A.bouton("Commencer", "et-ouvrir", { meneur: meneur }, { cls: "btn--plein btn--grand" }) + "</p>";
    return h + "</div>";
  }
  act["et-ouvrir"] = function (el) {
    if (A.emettre({ type: "etabli_ouvrir", meneur: el.getAttribute("data-meneur") }, { silencieux: true })) {
      ui.temps = el.getAttribute("data-reprise") ? 2 : 1; ui.et = {};
      A.rendre(true);
    }
  };

  // ---------------------------------------------------- temps 1 : les mercis
  function carteRemise(r) {
    var m = r.membre, b = r.brevet, x = E.brevetDe(S(), m, b), k = m + "-" + b, h = '<article class="et-carte et-remise">';
    h += '<h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + " : " + esc(E.nomBrevet(b)) + ".</span></h4>";
    h += '<p class="et-phrase">“' + esc(x.phrase || "") + "”<span> — " + esc(P(x.temoin)) + ", témoin</span></p>";
    D.CLES.filter(function (c) { return c.brevet === b; }).forEach(function (c) {
      var attend = c.age && E.age(S(), m) < c.age;
      h += '<p class="et-cle">' + X.cle(attend ? "attend_age" : "active", D.BREVET[b].niveau, 48) + "<span>" +
        (attend ? "La clé " + esc(c.nom) + " attend tes " + c.age + " ans." : "<strong>La clé " + esc(c.nom) + "</strong> : " + esc(c.droit) + ".") + "</span></p>";
    });
    var avec = [];
    E.gestesDuBrevet(b).forEach(function (g) { (E.geste(S(), m, g).avec || []).forEach(function (a) { if (avec.indexOf(a) < 0) avec.push(a); }); });
    h += '<h5 class="et-question">Qui t\'a montré ?</h5>' + choix(avec, "mp-" + k, ui.et["mp-" + k] || [], true, [["seul", "J'ai appris " + A.accord(m, "seul", "seule")]]);
    var annonce = ui.et["an-" + k] || "oui";
    h += '<h5 class="et-question">On l\'annonce aux autres ?</h5><div class="oui-non">' +
      '<button type="button" class="' + (annonce === "oui" ? "actif" : "") + '" data-a="et-choix" data-cle="an-' + k + '" data-val="oui" aria-pressed="' + (annonce === "oui") + '">Oui</button>' +
      '<button type="button" class="' + (annonce === "non" ? "actif" : "") + '" data-a="et-choix" data-cle="an-' + k + '" data-val="non" aria-pressed="' + (annonce === "non") + '">Non, entre nous</button></div>';
    h += '<p class="et-actes">' + A.bouton("Remettre la clé", "et-remettre", { membre: m, brevet: b }, { cls: "btn--plein" }) + "</p>";
    return h + "</article>";
  }
  function cartePasseur(r) {
    var m = r.membre, b = r.brevet, k = m + "-" + b, apprentis = [];
    ["A", "C", "P"].forEach(function (n) {
      E.gestesDuBrevet(b.slice(0, 3) + "-" + n).forEach(function (g) {
        (E.geste(S(), m, g).transmis_a || []).forEach(function (a) { if (apprentis.indexOf(a) < 0) apprentis.push(a); });
      });
    });
    var par = ui.et["pp-" + k] || apprentis[0];
    return '<article class="et-carte et-remise"><h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>Deux gestes transmis : " + esc(A.titrePasseur(m, b)) + ".</span></h4>" +
      '<p class="note">Sans chef-d\'œuvre. C\'est l\'apprenti qui dit ce qu\'il a vu.</p>' +
      (apprentis.length > 1 ? choix(apprentis, "pp-" + k, par) : "") +
      '<label class="et-question" for="e-pp-' + k + '">La phrase ' + esc(O.dePrenom(par)) + "</label>" +
      '<input class="champ" id="e-pp-' + k + '" data-champ="e-pp-' + k + '" type="text" maxlength="140" value="' + esc(champ("e-pp-" + k, "J'ai vu que ")) + '">' +
      '<p class="et-actes">' + A.bouton("Remettre le brevet", "et-remettre-passeur", { membre: m, brevet: b, par: par }, { cls: "btn--plein" }) + "</p></article>";
  }
  function temps1() {
    var mercis = S().livre.filter(function (x) { return x.genre === "merci" && !x.lu_le; }), o = E.ordreDuJour(S()), h = "";
    if (mercis.length) {
      h += '<p class="et-consigne">À lire à voix haute.</p>' + mercis.map(function (x) {
        return '<article class="merci merci--lire"><p class="merci-texte">« ' + esc(x.texte) + " »</p>" +
          '<p class="merci-signe">' + X.poincon(S(), x.de, { taille: 24 }) + "<span>" + esc(P(x.de)) + ", pour " + esc(P(x.pour)) + ", " + esc(A.jour(x.date)) + "</span></p></article>";
      }).join("") + '<p class="et-actes">' + A.bouton("Lus", "et-mercis-lus", {}, { cls: "btn--plein" }) + "</p>";
    } else h += '<p class="et-grand">Pas de merci cette semaine. On passe.</p>';
    if (o.remises.length || o.passeurs.length) {
      h += '<h3 class="et-titre">Les remises</h3>' + o.remises.map(carteRemise).join("") + o.passeurs.map(cartePasseur).join("");
    }
    return h;
  }
  act["et-mercis-lus"] = function () { A.emettre({ type: "etabli_mercis_lus" }); };
  act["et-remettre"] = function (el) {
    var m = el.getAttribute("data-membre"), b = el.getAttribute("data-brevet"), k = m + "-" + b;
    var mp = (ui.et["mp-" + k] || []).filter(function (x) { return x !== "seul"; });
    if (A.emettre({ type: "brevet_remettre", membre: m, brevet: b, montre_par: mp, annonce: ui.et["an-" + k] !== "non" })) {
      var cles = D.CLES.filter(function (c) { return c.brevet === b && E.etatCle(S(), m, c.id) === "active"; });
      A.avis(cles.length ? "Clé remise : " + A.liste(cles.map(function (c) { return "la clé " + c.nom; })) + "." : "Brevet remis.");
    }
  };
  act["et-remettre-passeur"] = function (el) {
    var m = el.getAttribute("data-membre"), b = el.getAttribute("data-brevet"), phrase = val("e-pp-" + m + "-" + b);
    if (!/^J['’]ai vu que\s+\S/.test(phrase)) { A.avis("Dis ce que tu as vu : “J'ai vu que…”"); return; }
    if (A.emettre({ type: "brevet_remettre", membre: m, brevet: b, voie: "transmission", par: el.getAttribute("data-par"), phrase: phrase })) A.avis(A.titrePasseur(m, b) + " : brevet remis.");
  };

  // ------------------------------------------- temps 2 : le tour des postes
  function carteTourEnfant(m) {
    var h = '<article class="et-carte"><h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + "</span></h4>";
    var postes = Object.keys(S().postes).filter(function (pid) { var p = S().postes[pid]; return p.titulaire === m && p.statut === "tableau" && S().semaine.occ[pid]; });
    if (!enReprise()) {
      if (!postes.length) h += '<p class="note">Aucun poste au tableau cette semaine.</p>';
      else h += '<ul class="et-comptes">' + postes.map(function (pid) {
        var c = E.compteSemaine(S(), pid), rel = [];
        Object.keys(S().semaine.releves).forEach(function (k) { if (k.split("|")[0] === pid) rel.push(S().semaine.releves[k]); });
        var suite = c.releve ? ", " + (c.releve === 1 ? "une relève" : nb(c.releve) + " relèves") + (rel.length ? " " + O.dePrenom(rel[0]) : "") : "";
        if (c.en_attente) suite += ", " + nb(c.en_attente) + " en attente";
        return "<li><span>" + esc(A.maj(A.nomDuPoste(pid, "court").replace(/^(la|le|les|l') ?/, ""))) + "</span><strong>" + c.tenu + " sur " + c.du + "</strong>" + (suite ? "<em>" + esc(suite.slice(2)) + "</em>" : "") + "</li>";
      }).join("") + "</ul>";
    }
    var tour = S().etablis.tours.filter(function (t) { return t.membre === m; })[0];
    if (tour && tour.besoin) h += '<p class="et-besoin">« ' + esc(tour.besoin) + " »</p>";
    h += '<label class="et-question" for="e-besoin-' + m + '">Ce dont j\'ai besoin</label><div class="champ-ligne">' +
      '<input class="champ" id="e-besoin-' + m + '" data-champ="e-besoin-' + m + '" type="text" maxlength="140" value="' + esc(champ("e-besoin-" + m)) + '">' +
      A.bouton("Noter", "et-tour", { membre: m }, { cls: "btn--petit" }) + "</div>";
    return h + "</article>";
  }
  function carteTourAdulte(m) {
    var pt = S().etablis.pas_tenu.filter(function (x) { return x.membre === m; });
    var h = '<article class="et-carte"><h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + "</span></h4>";
    h += pt.length ? '<ul class="pas-tenu">' + pt.map(function (x) { return "<li>« " + esc(x.texte) + " »</li>"; }).join("") + "</ul>"
      : '<p class="note">Ses postes sont réputés tenus. Rien à dire, ou alors à dire maintenant.</p>';
    h += '<label class="et-question" for="e-pt-' + m + '">Je n\'ai pas tenu…</label><div class="champ-ligne">' +
      '<input class="champ" id="e-pt-' + m + '" data-champ="e-pt-' + m + '" type="text" maxlength="200" value="' + esc(champ("e-pt-" + m)) + '">' +
      A.bouton("Noter", "et-pas-tenu", { membre: m }, { cls: "btn--petit" }) + "</div>";
    return h + "</article>";
  }
  function temps2() {
    var o = E.ordreDuJour(S()), h = "";
    if (!enReprise()) h += '<p class="et-consigne">Chacun dit où il en est. Aucun commentaire sur les chiffres.</p>';
    else h += '<p class="et-consigne">On reprend par les adultes. Pas de compte par poste cette fois.</p>';
    h += '<div class="et-cartes">' + ordre().map(function (m) { return S().membres[m].role === "adulte" ? carteTourAdulte(m) : carteTourEnfant(m); }).join("") + "</div>";
    var prop = "";
    o.usages.forEach(function (pid) {
      prop += '<div class="et-proposition"><p>Tenue huit semaines : ' + esc(O.nomUsage(pid)) + " devient un usage et quitte le tableau.</p>" +
        A.bouton("Constater l'usage", "et-usage", { poste: pid }, { cls: "btn--petit" }) + "</div>";
    });
    o.reprises.forEach(function (r) {
      prop += '<div class="et-proposition"><p>Clé ' + esc(D.CLE[r.cle].nom) + " (" + esc(P(r.membre)) + ") : trois oublis de tenue en quatorze jours.</p>" +
        A.bouton("Passer la clé en reprise", "et-reprise", { membre: r.membre, cle: r.cle }, { cls: "btn--petit" }) + "</div>";
    });
    o.a_changer.forEach(function (pid) {
      prop += '<div class="et-proposition"><p>' + esc(A.maj(O.nomUsage(pid))) + " : deux semaines de suite sans le tenir : on change quelque chose au temps 4.</p></div>";
    });
    if (prop) h += '<h3 class="et-titre">Ce que le tableau propose</h3>' + prop;
    return h;
  }
  act["et-tour"] = function (el) {
    var m = el.getAttribute("data-membre"), t = val("e-besoin-" + m);
    A.viderChamps("e-besoin-" + m);
    A.emettre({ type: "etabli_tour", membre: m, besoin: t || null });
  };
  act["et-pas-tenu"] = function (el) {
    var m = el.getAttribute("data-membre"), t = val("e-pt-" + m);
    if (!t) { A.avis("Dis ce que tu n'as pas tenu, en une phrase."); return; }
    A.viderChamps("e-pt-" + m);
    A.emettre({ type: "adulte_pas_tenu", membre: m, texte: /^je n/i.test(t) ? t : "Je n'ai pas tenu " + t });
  };
  act["et-usage"] = function (el) { if (A.emettre({ type: "usage_constater", poste: el.getAttribute("data-poste") })) A.avis("C'est un usage de la maison. La plaque quitte le tableau."); };
  act["et-reprise"] = function (el) {
    if (A.emettre({ type: "cle_reprise_constater", membre: el.getAttribute("data-membre"), cle: el.getAttribute("data-cle") })) A.avis("La clé est en reprise. Le brevet reste.");
  };

  // ------------------------------------------------- temps 3 : les envies
  function gestesPossibles(m) {             // ce qui n'est pas encore su, le métier d'élection en tête
    var mb = S().membres[m], l = D.GESTES.filter(function (g) { return E.geste(S(), m, g.id).q < 3; });
    var tete = mb.metier_election ? [mb.metier_election] : (mb.chantiers || []);
    return l.sort(function (a, b) {
      var ta = tete.indexOf(a.brevet.slice(0, 3)) >= 0 ? 0 : 1, tb = tete.indexOf(b.brevet.slice(0, 3)) >= 0 ? 0 : 1;
      return ta - tb || (a.id < b.id ? -1 : 1);
    });
  }
  function temps3() {
    var e = E.etape(S()), h = '<p class="et-consigne">Qui veut apprendre quoi ?</p>', tous = Object.keys(S().membres);
    if (!S().envies.length) h += '<p class="et-grand">Aucune envie cette semaine. Ça arrive.</p>';
    else {
      h += '<div class="et-cartes">' + S().envies.map(function (x, i) {
        var jours = [];
        for (var k = 1; k <= 7; k++) jours.push(E.plus(S().date, k));
        var c = '<article class="et-carte et-envie"><p class="et-envie-texte">' + X.poincon(S(), x.membre, { taille: 28 }) + "<span><strong>" + esc(P(x.membre)) + "</strong> : " + esc(D.GESTE[x.geste].libelle) +
          (x.passeur ? ", avec " + esc(P(x.passeur)) : "") + ".</span></p>";
        if (e <= 2 && x.passeur) {
          c += '<div class="champ-ligne"><select class="champ" id="e-jour-' + i + '" data-champ="e-jour-' + i + '" aria-label="Quel jour ?">' +
            jours.map(function (d) { return '<option value="' + d + '"' + (champ("e-jour-" + i) === d ? " selected" : "") + ">" + esc(A.maj(A.jour(d))) + "</option>"; }).join("") + "</select>" +
            A.bouton("Placer", "et-placer", { i: i }, { cls: "btn--petit" }) + "</div>";
        } else if (e > 2) c += '<p class="note">Les moments d\'atelier se prennent à la demande.</p>';
        return c + "</article>";
      }).join("") + "</div>";
    }
    var aVenir = S().moments.filter(function (x) { return x.date > S().date; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    if (aVenir.length) {
      h += '<h3 class="et-titre">Moments d\'atelier placés</h3><ul class="moments">' + aVenir.map(function (x) {
        return "<li>" + X.icone("calendrier", 18) + "<span>" + esc(A.maj(A.jour(x.date))) + " : " + esc(D.GESTE[x.geste].libelle) + ", " + esc(P(x.apprenti)) + " avec " + esc(P(x.passeur)) + ".</span></li>";
      }).join("") + "</ul>";
    }
    if (e <= 2) h += '<p class="note">Un moment d\'atelier se place sur une tâche qui aurait lieu de toute façon. Deux par enfant, pas plus.</p>';
    // dire une envie
    var qui = ui.et.envieDe || E.ordreDuChoix(S())[0] || tous[0], gp = gestesPossibles(qui), gid = champ("e-envie-geste", gp[0] ? gp[0].id : "");
    if (!gp.some(function (g) { return g.id === gid; })) gid = gp[0] ? gp[0].id : "";
    var passeurs = gid ? E.quiPeutMontrer(S(), gid).filter(function (x) { return x !== qui; }) : [];
    h += '<details class="et-ajout"' + A.ouvert("et-envie", !S().envies.length) + "><summary>Dire une envie</summary>" +
      '<h5 class="et-question">Qui ?</h5>' + choix(tous, "envieDe", qui) +
      '<label class="et-question" for="e-envie-geste">Quel geste ?</label><select class="champ" id="e-envie-geste" data-champ="e-envie-geste" data-rendre="1">' +
      gp.map(function (g) { return '<option value="' + g.id + '"' + (g.id === gid ? " selected" : "") + ">" + esc(A.maj(D.METIER[g.brevet.slice(0, 3)].court)) + " — " + esc(g.libelle) + "</option>"; }).join("") + "</select>" +
      '<h5 class="et-question">Avec qui ?</h5>' + (passeurs.length ? choix(passeurs, "enviePasseur", passeurs.indexOf(ui.et.enviePasseur) >= 0 ? ui.et.enviePasseur : null)
        : '<p class="note">Personne ici ne le fait encore seul : il s\'apprend ensemble, ou ailleurs.</p>') +
      '<p class="et-actes">' + A.bouton("Dire l'envie", "et-envie", { membre: qui }, { cls: "btn--plein" }) + "</p></details>";
    if (e >= 2) {
      h += '<h3 class="et-titre">Report des carnets</h3><p class="note">Les quarts ne se saisissent plus qu\'à l\'Établi : on ouvre les carnets de papier et on reporte.</p>';
      tous.forEach(function (m) {
        var gg = S().gestes[m] || {}, l = Object.keys(gg).sort().filter(function (g) { return gg[g].q === 1 || gg[g].q === 2; });
        if (!l.length) return;
        h += '<article class="et-carte"><h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + '</span></h4><div class="gestes">' +
          l.map(function (g) { return O.ligneGeste(m, g); }).join("") + "</div></article>";
      });
    }
    return h;
  }
  act["et-envie"] = function (el) {
    var m = el.getAttribute("data-membre"), g = val("e-envie-geste");
    if (!g) return;
    var p = ui.et.enviePasseur && E.quiPeutMontrer(S(), g).indexOf(ui.et.enviePasseur) >= 0 ? ui.et.enviePasseur : null;
    ui.et.enviePasseur = null;
    if (A.emettre({ type: "envie_dire", membre: m, geste: g, passeur: p })) A.avis("Envie dite. " + (p ? "On peut placer un moment d'atelier." : "Elle reste notée."));
  };
  act["et-placer"] = function (el) {
    var i = +el.getAttribute("data-i"), x = S().envies[i], d = val("e-jour-" + i);
    if (!x || !d) return;
    var deja = S().moments.filter(function (y) { return y.apprenti === x.membre && y.date > S().date; }).length;
    if (S().membres[x.membre].role === "enfant" && deja >= 2) { A.avis("Deux moments d'atelier par enfant et par semaine, pas plus."); return; }
    A.viderChamps("e-jour-");
    if (A.emettre({ type: "atelier_placer", apprenti: x.membre, passeur: x.passeur, geste: x.geste, jour: d })) A.avis("Moment d'atelier placé " + A.jour(d) + ".");
  };

  // -------------------------------------------------- temps 4 : les postes
  function lignePoste(pid, lundi) {
    var p = S().postes[pid], mod = D.POSTE[p.modele], k = "jours-" + pid;
    var jours = p.effet ? (p.jours_prochains || p.jours) : p.jours, dbl = E.enDoublure(S(), pid, lundi), part = p.jusqu && p.jusqu < lundi;
    var h = '<div class="et-poste' + (part ? " et-poste--laisse" : "") + '"><div class="et-poste-tete">' + X.picto(O.metierDuPoste(p.modele), 22) +
      '<span><strong>' + esc(A.nomDuPoste(pid, "nom")) + "</strong><span>" + (part ? "laissé à partir de lundi"
        : mod.duree + " min, " + esc(O.joursDits(jours)) + (dbl ? " — en doublure avec " + esc(P(p.doublure_par || p.cede_par)) : "") + (p.statut === "usage" ? " — usage" : "") +
          (E.debutPlaque(p) >= lundi ? " — à partir de lundi" : "") + (p.effet && p.jours_prochains ? " — jours changés" : "")) + "</span></span></div>";
    if (part) return h + "</div>";
    if (ui.et.editer === pid) {
      var sel = ui.et[k] || jours.slice().map(String);
      h += '<div class="jours-choix" role="group" aria-label="Jours">' + [1, 2, 3, 4, 5, 6, 7].map(function (j) {
        var on = sel.indexOf(String(j)) >= 0;
        return '<button type="button" class="' + (on ? "actif" : "") + '" data-a="et-choix" data-cle="' + k + '" data-val="' + j + '" data-multiple="1" aria-pressed="' + on + '">' + O.JOURS_COURTS[j] + "</button>";
      }).join("") + "</div>" + '<div class="et-poste-actes">' + A.bouton("Valider les jours", "et-jours", { poste: pid }, { cls: "btn--petit btn--plein" }) +
        A.lien("Annuler", "et-choix", { cle: "editer", val: "" }) + "</div>";
    } else if (p.statut === "tableau") {
      h += '<div class="et-poste-actes">' + A.lien("Changer les jours", "et-choix", { cle: "editer", val: pid }) +
        (dbl ? "" : A.lien("Passer en doublure", "et-doublure", { poste: pid })) + A.lien("Laisser", "et-laisser", { poste: pid }) + "</div>";
    } else {
      h += '<div class="et-poste-actes">' + A.lien("Remettre au tableau, quatre semaines", "et-remettre-tableau", { poste: pid }) + A.lien("Laisser", "et-laisser", { poste: pid }) + "</div>";
    }
    return h + "</div>";
  }
  function temps4() {
    var lundi = lundiProchain(), h = '<p class="et-consigne">Pour la semaine du ' + esc(A.jour(lundi)) + ". Le plus jeune choisit d'abord.</p>";
    h += '<div class="et-cartes et-cartes--colonnes">';
    E.ordreDuChoix(S()).forEach(function (m) {
      var miens = Object.keys(S().postes).filter(function (pid) { var p = S().postes[pid]; return p.titulaire === m && p.statut !== "laisse"; });
      h += '<article class="et-carte"><h4 class="et-carte-titre">' + X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + "</span></h4>";
      h += miens.length ? miens.map(function (pid) { return lignePoste(pid, lundi); }).join("") : '<p class="note">Aucun poste pour l\'instant.</p>';
      var libres = D.POSTES.filter(function (mod) {
        var ex = S().postes[mod.id];
        return (!ex || ex.statut === "laisse") && E.age(S(), m, lundi) >= mod.age_min;
      });
      if (libres.length) {
        h += '<div class="champ-ligne"><select class="champ" id="e-ajout-' + m + '" data-champ="e-ajout-' + m + '" aria-label="Ajouter un poste">' + libres.map(function (mod) {
          var ex = mod.exigence, sans = ex.cle ? E.etatCle(S(), m, ex.cle) === "active" : E.detient(S(), m, ex.brevet);
          return '<option value="' + mod.id + '"' + (champ("e-ajout-" + m) === mod.id ? " selected" : "") + ">" + esc(mod.nom) + " — " + (mod.duree * mod.jours.length) + " min" + (sans ? "" : ", en doublure") + "</option>";
        }).join("") + "</select>" + A.bouton("Ajouter un poste", "et-ajouter", { membre: m }, { cls: "btn--petit" }) + "</div>";
      }
      h += O.jaugeEnfant(m, lundi, false) + "</article>";
    });
    h += "</div>";
    var usages = Object.keys(S().postes).some(function (pid) { return S().postes[pid].statut === "usage"; });
    if (usages) h += '<p class="note">Un usage peut revenir au tableau, sans commentaire.</p>';
    h += '<h3 class="et-titre">Les adultes</h3><ul class="et-adultes">';
    E.adultes(S()).forEach(function (a) {
      var av = E.chargeAdulte(S(), a, S().date), ap = E.chargeAdulte(S(), a, lundi);
      var dbl = Object.keys(S().postes).some(function (pid) { var p = S().postes[pid]; return p.statut !== "laisse" && (p.doublure_par || p.cede_par) === a && E.enDoublure(S(), pid, lundi); });
      h += "<li>" + X.poincon(S(), a, { taille: 28 }) + "<span>" + esc(P(a)) + " : " + (av !== ap ? E.heuresMinutes(av) + " → " + E.heuresMinutes(ap) + "."
        : E.heuresMinutes(av) + ", inchangé" + (dbl ? " tant que les postes sont en doublure." : ".")) + "</span></li>";
    });
    return h + "</ul>";
  }
  act["et-jours"] = function (el) {
    var pid = el.getAttribute("data-poste"), j = (ui.et["jours-" + pid] || S().postes[pid].jours.map(String)).map(Number).sort();
    if (!j.length) { A.avis("Garde au moins un jour, ou laisse le poste."); return; }
    ui.et.editer = null;
    if (A.emettre({ type: "poste_modifier", poste: pid, jours: j, a_partir_du: lundiProchain() })) A.avis("À partir de lundi : " + O.joursDits(j) + ".");
  };
  act["et-doublure"] = function (el) {
    var pid = el.getAttribute("data-poste");
    if (A.emettre({ type: "poste_modifier", poste: pid, doublure_voulue: true, doublure_par: S().postes[pid].cede_par, a_partir_du: lundiProchain() })) A.avis("En doublure à partir de lundi.");
  };
  act["et-laisser"] = function (el) {
    if (A.emettre({ type: "poste_laisser", poste: el.getAttribute("data-poste"), a_partir_du: lundiProchain() })) A.avis("Poste laissé à partir de lundi. Il retourne à un adulte.");
  };
  act["et-remettre-tableau"] = function (el) {
    if (A.emettre({ type: "usage_remettre", poste: el.getAttribute("data-poste"), semaines: 4, a_partir_du: lundiProchain() })) A.avis("La plaque revient au tableau lundi, pour quatre semaines.");
  };
  act["et-ajouter"] = function (el) {
    var m = el.getAttribute("data-membre"), id = val("e-ajout-" + m);
    if (!id) return;
    A.viderChamps("e-ajout-" + m);
    if (A.emettre({ type: "poste_choisir", poste: id, modele: id, titulaire: m, a_partir_du: lundiProchain() })) A.avis(D.POSTE[id].nom + " : à partir de lundi.");
  };

  // ------------------------------------------ temps 5 : l'ouvrage commun
  function temps5() {
    var s = S().saison, ch = E.charpente(S()), h = "", derniere = S().saisons_closes[S().saisons_closes.length - 1];
    if (derniere && s.debut > S().date) {
      h += '<p class="et-grand">' + (derniere.atteint ? "La saison se ferme à " + derniere.charpente + " sur 16. C'était l'objectif."
        : "La saison se ferme à " + derniere.charpente + " sur 16. L'objectif était " + derniere.objectif + ". On en choisit un nouveau.") + "</p>";
    }
    h += '<article class="et-carte"><h4 class="et-carte-titre"><span>Saison ' + s.n + ", " + (s.debut > S().date ? "à partir du " : "jusqu'au ") + E.jourMois(s.debut > S().date ? s.debut : s.fin) + "</span></h4>" +
      "<p>Ouvrage commun : <strong>" + esc(O.nomOuvrage(s.ouvrage)) + "</strong>" + (s.realise ? ", fait le " + esc(A.jour(s.realise)) + "." : ".") + "</p>" +
      "<p>Objectif : " + s.objectif + " sur 16. La Charpente est à " + ch.n + " sur 16.</p></article>";
    h += '<div class="et-charpente">' + X.charpente(S(), { actif: false }) + "</div>";
    if (!s.realise && s.debut <= S().date) {
      h += '<details class="et-ajout"' + A.ouvert("et-ouvrage", false) + "><summary>C'est fait</summary>" +
        '<label class="et-question" for="e-ouv-titre">Titre</label><input class="champ" id="e-ouv-titre" data-champ="e-ouv-titre" type="text" maxlength="80" value="' + esc(champ("e-ouv-titre", A.maj(O.nomOuvrage(s.ouvrage)))) + '">' +
        '<label class="et-question" for="e-ouv-texte">Une phrase</label><input class="champ" id="e-ouv-texte" data-champ="e-ouv-texte" type="text" maxlength="200" value="' + esc(champ("e-ouv-texte")) + '">' +
        '<h5 class="et-question">La part de chacun</h5>' + Object.keys(S().membres).map(function (m) {
          return '<div class="champ-ligne champ-ligne--part">' + X.poincon(S(), m, { taille: 28 }) + '<input class="champ" id="e-part-' + m + '" data-champ="e-part-' + m + '" type="text" maxlength="80" aria-label="La part ' + esc(O.dePrenom(m)) + '" value="' + esc(champ("e-part-" + m)) + '"></div>';
        }).join("") + '<p class="et-actes">' + A.bouton("L'écrire au Livre d'or", "et-ouvrage", {}, { cls: "btn--plein" }) + "</p></details>";
    }
    if (s.debut <= S().date && E.ecart(S().date, s.fin) <= 6) {
      var proch = champ("e-prochain", D.OUVRAGES.filter(function (o) { return o.id !== s.ouvrage; })[0].id);
      h += '<article class="et-carte"><h4 class="et-carte-titre"><span>Treizième semaine : clore la saison</span></h4>' +
        '<label class="et-question" for="e-prochain">Le prochain ouvrage commun</label><select class="champ" id="e-prochain" data-champ="e-prochain">' +
        D.OUVRAGES.map(function (o) { return '<option value="' + o.id + '"' + (o.id === proch ? " selected" : "") + ">" + esc(o.nom) + "</option>"; }).join("") + "</select>" +
        '<p class="et-actes">' + A.bouton("Clore la saison", "et-saison", {}, { cls: "btn--plein" }) + "</p></article>";
    } else if (s.debut <= S().date) {
      h += '<p class="note">La saison se clôt à sa treizième semaine, celle du ' + E.jourMois(E.plus(s.fin, -6)) + ".</p>";
    }
    return h;
  }
  act["et-ouvrage"] = function () {
    var titre = val("e-ouv-titre"), parts = {};
    if (!titre) { A.avis("Donne un titre à l'ouvrage."); return; }
    Object.keys(S().membres).forEach(function (m) { var v = val("e-part-" + m); if (v) parts[m] = v; });
    var ev = { type: "ouvrage_realiser", titre: titre, texte: val("e-ouv-texte"), parts: parts };
    A.viderChamps("e-ouv"); A.viderChamps("e-part");
    if (A.emettre(ev)) A.avis("L'ouvrage est au Livre d'or.");
  };
  act["et-saison"] = function () {
    var o = val("e-prochain");
    A.viderChamps("e-prochain");
    A.emettre({ type: "saison_clore", ouvrage: o });
  };

  // --------------------------------------------------------------- clôture
  function cloture() {
    var o = E.ordreDuJour(S()), reste = [];
    if (o.mercis) reste.push("des mercis à lire");
    if (o.remises.length) reste.push("une clé à remettre");
    var h = '<div class="et-ouverture"><p class="et-grand">On a fait le tour.</p>';
    if (reste.length) h += '<p class="note">Il reste ' + reste.join(" et ") + ". Cela peut attendre le prochain Établi.</p>";
    return h + '<p class="et-actes">' + A.bouton("Clore", "et-clore", {}, { cls: "btn--plein btn--grand" }) + "</p></div>";
  }
  function tenu() {
    var pr = E.prochainEtabli(S());
    return '<div class="et-ouverture"><p class="et-grand">Établi tenu. Prochain : ' + esc(pr ? A.jour(pr) : "—") + ".</p>" +
      '<p class="et-sous">Ce qui a été décidé prend effet lundi.</p>' +
      '<p class="et-actes">' + A.bouton("Revenir à la Maison", "aller", { ecran: "maison" }, { cls: "btn--plein btn--grand", navigation: true }) + "</p></div>";
  }
  act["et-clore"] = function () {
    if (A.emettre({ type: "etabli_clore", duree_min: 15 }, { silencieux: true })) { ui.temps = 7; ui.et = {}; A.viderChamps("e-"); A.rendre(true); }
  };
  act["et-temps"] = function (el) { ui.temps = +el.getAttribute("data-temps"); ui.et.editer = null; A.rendre(true); };
  act["et-fermer"] = function () { A.aller("maison"); };

  function rendre() {
    var ouvert = S().etablis.ouvert, t = ui.temps, corps, titre;
    if (!ouvert) { t = t === 7 && S().etablis.dernier === S().date ? 7 : 0; ui.temps = t; }
    else if (t < 1 || t > 6) { t = 1; ui.temps = 1; }
    titre = enReprise() ? "Reprendre où on en était" : "L'Établi — " + A.jour(S().date);
    corps = t === 0 ? ouverture() : t === 1 ? temps1() : t === 2 ? temps2() : t === 3 ? temps3() : t === 4 ? temps4() : t === 5 ? temps5() : t === 6 ? cloture() : tenu();
    var h = '<header class="et-tete"><button type="button" class="et-fermer" data-a="et-fermer" aria-label="Fermer l\'Établi, pour y revenir plus tard">' + X.icone("retour", 22) + "</button>" +
      '<div class="et-tete-texte"><h2 class="et-nom">' + esc(titre) + "</h2>" +
      (ouvert ? '<p class="et-meneur">' + esc(P(S().etablis.meneur)) + " mène.</p>" : "") + "</div></header>";
    if (ouvert) {
      h += '<nav class="et-fil" aria-label="Les cinq temps">' + [1, 2, 3, 4, 5].map(function (i) {
        return '<button type="button" class="et-pas' + (i === t ? " actif" : i < t ? " passe" : "") + '" data-a="et-temps" data-temps="' + i + '"' + (i === t ? ' aria-current="step"' : "") +
          ' aria-label="Temps ' + i + " : " + NOMS[i] + '"><span>' + i + "</span></button>";
      }).join('<span class="et-fil-trait" aria-hidden="true"></span>') + "</nav>";
      if (t >= 1 && t <= 5) h += '<h3 class="et-temps-nom"><span>' + t + ".</span> " + NOMS[t] + "</h3>";
    }
    h += '<div class="et-corps et-corps--' + t + '">' + corps + "</div>";
    if (ouvert && t >= 1 && t <= 5) {
      h += '<footer class="et-pied">' + (t > 1 ? A.lien("Temps précédent", "et-temps", { temps: t - 1 }) : "<span></span>") +
        A.bouton(t === 5 ? "Vers la clôture" : "Temps suivant", "et-temps", { temps: t + 1 }, { cls: "btn--plein", navigation: true }) + "</footer>";
    }
    return h;
  }

  racine.FQ_ETABLI = { rendre: rendre };
})(window);
