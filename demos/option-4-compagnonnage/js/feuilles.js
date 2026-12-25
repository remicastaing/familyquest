/* Le Compagnonnage — les feuilles : elles montent du bas sur téléphone,
 * s'ouvrent en panneau à droite sur tablette. Un geste, « Qui t'a montré ? »,
 * la demande de chef-d'œuvre, l'attestation, une plaque, les plis, un merci…
 */
(function (racine) {
  "use strict";
  var D = racine.FQ_DATA, E = racine.FQ_ENGINE, X = racine.FQ_DESSINS, A = racine.FQ_APP, esc = X.esc;
  var O = racine.FQ_ECRANS.outils;
  var st = A.st, ui = A.ui, P = A.P, act = A.actions;
  function S() { return st.etat; }
  function nb(n) { return E.enLettres(n); }
  function champ(id, defaut) { return ui.champs[id] !== undefined ? ui.champs[id] : (defaut || ""); }

  function tete(titre, sous) {
    return '<header class="feuille-tete"><h2 id="feuille-titre">' + titre + "</h2>" +
      '<button type="button" class="feuille-fermer" data-a="fermer-feuille" aria-label="Fermer">' + X.icone("fermer", 22) + "</button>" +
      (sous ? '<p class="feuille-sous">' + sous + "</p>" : "") + "</header>";
  }
  // Un choix parmi des personnes : poinçon et prénom. « cle » est le champ de ui.feuille.
  function choixPersonnes(liste, cle, courant, plus) {
    var h = '<div class="choix-personnes" role="group">';
    liste.forEach(function (m) {
      h += '<button type="button" class="choix-personne' + (courant === m ? " actif" : "") + '" data-a="choix" data-cle="' + cle + '" data-val="' + m +
        '" aria-pressed="' + (courant === m) + '">' + X.poincon(S(), m, { taille: 40, acteur: courant === m }) + "<span>" + esc(P(m)) + "</span></button>";
    });
    (plus || []).forEach(function (x) {
      h += '<button type="button" class="choix-personne choix-personne--autre' + (courant === x[0] ? " actif" : "") + '" data-a="choix" data-cle="' + cle +
        '" data-val="' + x[0] + '" aria-pressed="' + (courant === x[0]) + '"><span class="choix-rond" aria-hidden="true"></span><span>' + esc(x[1]) + "</span></button>";
    });
    return h + "</div>";
  }
  function autres(m) { return Object.keys(S().membres).filter(function (x) { return x !== m; }); }
  function quartsOuverts() {            // D51 : dès la semaine 14, les quarts se reportent à l'Établi
    return E.etape(S()) < 2 || (S().etablis.ouvert && ui.ecran === "etabli");
  }

  // ------------------------------------------------------------ un geste
  function feuilleGeste(f) {
    var m = f.membre, gid = f.geste, def = D.GESTE[gid], g = E.geste(S(), m, gid), b = D.BREVET[def.brevet];
    var ouvertAge = E.ageOuvert(S(), m, def.brevet), toi = m === ui.acteur;
    var h = tete(esc(A.maj(def.libelle)), X.picto(b.metier, 18) + " " + esc(A.maj(A.nomBrevetCourt(def.brevet))) + " — dès " + E.seuilGeste(S(), gid) + " ans : " + esc(b.raison) + ".");
    h += '<div class="feuille-corps">';
    h += '<p class="geste-etat">' + X.quart(g.q, 44) + "<span>" + esc(A.maj(X.NOM_QUART[g.q])) + "." +
      (toi ? "" : " C'est le carnet " + esc(O.dePrenom(m)) + ".") + "</span></p>";
    var faits = [];
    if (g.vu_par) faits.push("Vu avec " + P(g.vu_par) + ".");
    else if (g.ailleurs) faits.push("Vu ailleurs.");
    if ((g.avec || []).length) faits.push("Fait avec " + A.prenoms(g.avec) + ".");
    if (def.type === "ordinaire" && g.q < 3 && g.seuls.length) faits.push("Fait " + A.accord(m, "seul", "seule") + " " + nb(g.seuls.length) + " fois, " + A.liste(g.seuls.map(function (d) { return A.jour(d); })) + ".");
    if (g.montre_par) faits.push("Montré par " + P(g.montre_par) + ".");
    if ((g.transmis_a || []).length) faits.push("Montré à " + A.prenoms(g.transmis_a) + ".");
    if (g.origine === "j0") faits.push("Reconnu à l'installation.");
    if (faits.length) h += '<p class="geste-faits">' + esc(faits.join(" ")) + "</p>";
    (g.recits || []).forEach(function (r) {
      h += '<p class="geste-recit">« ' + esc(r.texte) + " » <span>" + esc(A.jour(r.date)) + ", " + (r.confirme ? "confirmé par " : "à confirmer par ") + esc(P(r.confirme_par)) + "</span></p>";
    });
    if (!ouvertAge && g.q < 3) {
      h += '<p class="note note--age">Ce geste s\'ouvre à ' + E.seuilGeste(S(), gid) + " ans. D'ici là, " + (toi ? "tu peux" : esc(P(m)) + " peut") + " le voir et le faire avec quelqu'un. Ce n'est pas " + (toi ? "toi" : A.accord(m, "lui", "elle")) + ", c'est le calendrier.</p>";
    }
    if (g.q >= 3) {
      h += '<p class="geste-su">' + (toi ? "Tu sais le faire." : esc(P(m)) + " sait le faire.") + "</p>";
      if (g.q === 3 && !g.montre_par && (g.avec || []).length && g.origine !== "j0") {
        h += '<p class="feuille-actes">' + A.bouton("Qui t'a montré ?", "feuille", { type: "qui", membre: m, geste: gid }, { navigation: true }) + "</p>";
      }
    } else if (S().membres[m].role === "passage" && false) {
      h += "";
    } else if (!quartsOuverts()) {
      h += '<p class="note note--etabli">Les quarts ne se saisissent plus qu\'à l\'Établi. On y reporte les carnets, au troisième temps.</p>';
    } else if (f.etape === "vu") {
      h += '<h3 class="feuille-question">Qui te l\'a montré ?</h3>' + choixPersonnes(autres(m), "par", f.par, [["ailleurs", "Ailleurs"]]) +
        '<p class="feuille-actes">' + A.bouton("Noter « vu »", "geste-vu", {}, { cls: "btn--plein btn--grand", inactif: f.par ? null : "Choisis d'abord qui te l'a montré." }) +
        A.lien("Retour", "choix", { cle: "etape", val: "" }) + "</p>";
    } else if (f.etape === "avec") {
      h += '<h3 class="feuille-question">Avec qui ?</h3>' + choixPersonnes(autres(m), "avec", f.avec) +
        '<p class="feuille-actes">' + A.bouton("Noter « fait avec »", "geste-avec", {}, { cls: "btn--plein btn--grand", inactif: f.avec ? null : "Choisis d'abord avec qui." }) +
        A.lien("Retour", "choix", { cle: "etape", val: "" }) + "</p>";
    } else if (f.etape === "raconter") {
      h += '<h3 class="feuille-question">Raconte ce qui s\'est passé</h3>' +
        '<textarea class="champ" id="f-recit" data-champ="f-recit" rows="3" maxlength="280" placeholder="Une fois, en une ou deux phrases.">' + esc(champ("f-recit")) + "</textarea>" +
        '<h3 class="feuille-question">Qui était là ?</h3>' + choixPersonnes(autres(m), "temoin", f.temoin) +
        '<p class="note">Le récit compte quand cette personne l\'a confirmé.</p>' +
        '<p class="feuille-actes">' + A.bouton("Raconter", "geste-raconter", {}, { cls: "btn--plein btn--grand" }) + A.lien("Retour", "choix", { cle: "etape", val: "" }) + "</p>";
    } else {
      h += '<div class="trois-boutons">' +
        A.bouton(X.quart(1, 26) + "<span>Vu</span>", "choix", { cle: "etape", val: "vu" }, { cls: "btn--quart", navigation: true, inactif: g.q >= 1 ? "Déjà vu." : (st.mode === "recit" ? A.MSG_RECIT : null) }) +
        A.bouton(X.quart(2, 26) + "<span>Fait avec</span>", "choix", { cle: "etape", val: "avec" }, { cls: "btn--quart", navigation: true, inactif: st.mode === "recit" ? A.MSG_RECIT : null });
      if (def.type === "routine") {
        var pl = (S().plis[m] || {})[def.pli];
        h += '<div class="btn--quart quart-pli">' + X.quart(3, 26) + "<span>Par le pli" + (pl ? " : " + pl.n + " sur " + S().reglages.seuil_pli : "") + "</span></div>";
      } else if (def.type === "recit") {
        h += A.bouton(X.quart(3, 26) + "<span>Raconter</span>", "choix", { cle: "etape", val: "raconter" }, { cls: "btn--quart", navigation: true, inactif: st.mode === "recit" ? A.MSG_RECIT : null });
      } else {
        h += A.bouton(X.quart(3, 26) + "<span>Fait " + A.accord(m, "seul", "seule") + "</span>", "geste-seul", {}, { cls: "btn--quart" });
      }
      h += "</div>";
      if (def.type === "routine") {
        h += '<p class="note">Ce geste est une habitude : il passe au troisième quart quand le pli « ' + esc(D.PLI[def.pli].nom) + " » est pris, trente fois.</p>";
      } else if (def.type === "recit") {
        var c = E.recitsConfirmes(g);
        h += '<p class="note">Ce geste se raconte : trois récits, confirmés par l\'autre personne.' + (c ? " " + A.maj(nb(c)) + " sur trois." : "") + "</p>";
      } else {
        h += '<p class="note">Trois fois ' + A.accord(m, "seul", "seule") + ", à trois jours différents : c'est le troisième quart.</p>";
      }
    }
    var qui = E.quiPeutMontrer(S(), gid).filter(function (x) { return x !== m; });
    if (g.q < 3) {
      h += '<div class="geste-qui"><h3 class="feuille-question">Qui peut te le montrer</h3>' + (qui.length
        ? '<p class="geste-qui-liste">' + qui.map(function (x) { return X.poincon(S(), x, { taille: 28 }) + "<span>" + esc(P(x)) + "</span>"; }).join("") + "</p>"
        : '<p class="note">Personne ici ne le fait encore seul. Il s\'apprend ensemble, ou ailleurs.</p>') + "</div>";
    }
    h += '<p class="feuille-pied">' + A.lien("Voir ce brevet sur la carte", "aller", { ecran: "carte", carte: "metiers", metier: b.metier, brevet: def.brevet }) + "</p>";
    return h + "</div>";
  }
  act["geste-vu"] = function () {
    var f = ui.feuille, ev = { type: "quart_vu", membre: f.membre, geste: f.geste };
    if (f.par === "ailleurs") ev.ailleurs = true; else ev.par = f.par;
    f.etape = "";
    if (A.emettre(ev)) A.avis("Premier quart : vu.");
  };
  act["geste-avec"] = function () {
    var f = ui.feuille; f.etape = "";
    if (A.emettre({ type: "quart_fait_avec", membre: f.membre, geste: f.geste, avec: f.avec })) A.avis("Deuxième quart : fait avec " + P(f.avec) + ".");
  };
  act["geste-seul"] = function () {
    var f = ui.feuille;
    if (!A.emettre({ type: "quart_fait_seul", membre: f.membre, geste: f.geste })) return;
    var g = E.geste(S(), f.membre, f.geste);
    if (g.q >= 3) {
      A.avis("Troisième quart. Tu sais le faire.");
      if ((g.avec || []).length) A.ouvrirFeuille({ type: "qui", membre: f.membre, geste: f.geste });
    } else A.avis(g.seuls.length === 1 ? "Seul, une fois. Encore deux, à deux autres jours." : "Seul, deux fois. Encore une, un autre jour.");
  };
  act["geste-raconter"] = function () {
    var f = ui.feuille, t = (document.getElementById("f-recit") || {}).value || "";
    if (!t.trim()) { A.avis("Raconte d'abord ce qui s'est passé."); return; }
    if (!f.temoin) { A.avis("Dis qui était là : c'est cette personne qui confirme."); return; }
    var qui = f.temoin; f.etape = ""; ui.champs["f-recit"] = "";
    if (A.emettre({ type: "recit_raconter", membre: f.membre, geste: f.geste, texte: t.trim(), confirme_par: qui })) A.avis("Récit noté. Il compte quand " + P(qui) + " l'a confirmé.");
  };

  // ------------------------------------------------- « Qui t'a montré ? »
  function feuilleQui(f) {
    var g = E.geste(S(), f.membre, f.geste);
    return tete("Qui t'a montré ?", esc(A.maj(D.GESTE[f.geste].libelle)) + ".") + '<div class="feuille-corps">' +
      '<p>Tu sais le faire. Si quelqu\'un te l\'a montré, dis-le : c\'est son quatrième quart, pas le tien.</p>' +
      choixPersonnes(g.avec || [], "passeur", f.passeur, [["personne", "Personne"]]) +
      '<p class="feuille-actes">' + A.bouton("Valider", "qui-valider", {}, { cls: "btn--plein btn--grand" }) + "</p></div>";
  }
  act["qui-valider"] = function () {
    var f = ui.feuille;
    if (!f.passeur) { A.avis("Choisis une personne, ou « Personne »."); return; }
    if (f.passeur === "personne") { A.fermerFeuille(); return; }
    var p = f.passeur;
    if (A.emettre({ type: "quart_transmis", apprenti: f.membre, passeur: p, geste: f.geste }, { silencieux: true })) {
      ui.feuille = null; A.rendre(); A.avis("C'est noté dans le carnet " + O.dePrenom(p) + " : quatrième quart.");
    }
  };

  // ------------------------------------------------------------ la demande
  function feuilleDemande(f) {
    var b = D.BREVET[f.brevet], m = f.membre, temoins = E.temoinsPossibles(S(), m, f.brevet), jours = [];
    for (var i = 0; i < 14; i++) jours.push(E.plus(S().date, i));
    var jour = champ("f-jour", E.plus(S().date, 1));
    var h = tete("Je me sens " + A.accord(m, "prêt", "prête"), esc(A.maj(E.nomBrevet(f.brevet))) + "." + (f.voie === "ouvrage" ? " Sans le carnet : l'ouvrage fait foi." : "")) + '<div class="feuille-corps">';
    h += '<label class="feuille-question" for="f-ouvrage">Quel ouvrage ?</label>' +
      '<input class="champ" id="f-ouvrage" data-champ="f-ouvrage" type="text" maxlength="120" value="' + esc(champ("f-ouvrage", A.maj(b.chef_oeuvre))) + '">' +
      (b.duree ? '<p class="note">Ce chef-d\'œuvre se tient sur ' + b.duree + " jours.</p>" : "");
    h += '<label class="feuille-question" for="f-jour">Quel jour ?</label><select class="champ" id="f-jour" data-champ="f-jour">' +
      jours.map(function (d) { return '<option value="' + d + '"' + (d === jour ? " selected" : "") + ">" + esc(A.maj(A.jour(d))) + "</option>"; }).join("") + "</select>";
    h += '<h3 class="feuille-question">Quel témoin ?' + (b.adulte ? " " + X.TRIANGLE + ' <span class="question-note">un adulte</span>' : "") + "</h3>";
    h += temoins.length ? choixPersonnes(temoins, "temoin", f.temoin) : '<p class="note">Personne ne peut encore être témoin de ce brevet.</p>';
    h += '<p class="note">Un ouvrage réel, un jour ordinaire. Le témoin sera dans les parages, occupé à autre chose.</p>';
    h += '<p class="feuille-actes">' + A.bouton("Demander le chef-d'œuvre", "demande-valider", {}, { cls: "btn--plein btn--grand" }) + "</p>";
    return h + "</div>";
  }
  act["demande-valider"] = function () {
    var f = ui.feuille;
    if (!f.temoin) { A.avis("Choisis un témoin."); return; }
    var ev = { type: "brevet_demander", membre: f.membre, brevet: f.brevet, ouvrage: (document.getElementById("f-ouvrage").value || "").trim(),
               prevu_le: document.getElementById("f-jour").value, temoin: f.temoin };
    if (f.voie === "ouvrage") ev.voie = "ouvrage";
    if (A.emettre(ev, { silencieux: true })) { ui.feuille = null; A.rendre(); A.avis("Chef-d'œuvre prévu " + A.jour(ev.prevu_le) + ". Témoin : " + P(ev.temoin) + "."); }
  };

  // ---------------------------------------------------------- l'attestation
  function feuilleAttestation(f) {
    var dm = S().demandes.filter(function (d) { return d.membre === f.membre && d.brevet === f.brevet; })[0];
    if (!dm) return tete("Attester") + '<div class="feuille-corps"><p class="vide">Aucune demande en cours.</p></div>';
    var h = tete("Tu es témoin " + esc(O.dePrenom(f.membre)), esc(A.maj(dm.ouvrage)) + ", " + esc(A.jour(dm.prevu_le)) + ". " + esc(A.maj(E.nomBrevet(f.brevet))) + ".") + '<div class="feuille-corps">';
    h += '<ol class="trois-questions"><li>Cela a-t-il servi à quelqu\'un ?</li><li>L\'as-tu fait sans qu\'on te dise les étapes ?</li><li>Était-ce sûr ?</li></ol>' +
      '<p class="note">Trois questions, lues à voix haute. On dit ce qu\'on a vu, pas ce qu\'on en pense.</p>';
    if (f.issue === "acquis") {
      h += '<label class="feuille-question" for="f-phrase">Ce que tu as vu</label>' +
        '<input class="champ" id="f-phrase" data-champ="f-phrase" type="text" maxlength="140" value="' + esc(champ("f-phrase", "J'ai vu que ")) + '">' +
        '<p class="feuille-actes">' + A.bouton("Attester : acquis", "attester", { issue: "acquis" }, { cls: "btn--plein btn--grand" }) + A.lien("Retour", "choix", { cle: "issue", val: "" }) + "</p>";
    } else if (f.issue === "pas_encore") {
      h += '<label class="feuille-question" for="f-manque">Il manque…</label>' +
        '<input class="champ" id="f-manque" data-champ="f-manque" type="text" maxlength="80" placeholder="une seule chose" value="' + esc(champ("f-manque")) + '">' +
        '<p class="note">Cela se dit, et ne s\'écrit nulle part : ni compteur, ni date, ni trace au carnet.</p>' +
        '<p class="feuille-actes">' + A.bouton("Dire « pas encore »", "attester", { issue: "pas_encore" }, { cls: "btn--plein btn--grand" }) + A.lien("Retour", "choix", { cle: "issue", val: "" }) + "</p>";
    } else {
      h += '<div class="deux-boutons">' + A.bouton("Acquis", "choix", { cle: "issue", val: "acquis" }, { cls: "btn--plein btn--grand", navigation: true }) +
        A.bouton("Pas encore", "choix", { cle: "issue", val: "pas_encore" }, { cls: "btn--grand", navigation: true }) + "</div>";
    }
    return h + "</div>";
  }
  act["attester"] = function (el) {
    var f = ui.feuille, issue = el.getAttribute("data-issue"), ev = { type: "brevet_attester", membre: f.membre, brevet: f.brevet, issue: issue };
    if (issue === "acquis") ev.phrase = (document.getElementById("f-phrase").value || "").trim();
    else {
      ev.manque = (document.getElementById("f-manque").value || "").trim();
      if (!ev.manque) { A.avis("Dis ce qui manque : une seule chose."); return; }
    }
    if (!A.emettre(ev, { silencieux: true })) return;
    ui.feuille = null;
    if (issue === "acquis") { A.rendre(); A.avis("Acquis. La clé sera remise à l'Établi."); }
    else { ui.pasEncore = { membre: f.membre, manque: ev.manque }; A.rendre(); A.avis("Rien n'est gardé. " + P(f.membre) + " le lira une fois, dans son carnet."); }
  };

  // -------------------------------------------------------------- une plaque
  function feuillePlaque(f) {
    var pid = f.poste, p = S().postes[pid], mod = D.POSTE[p.modele], dbl = E.doublurePar(S(), pid), occ = S().semaine.occ[pid] || {};
    var h = tete(esc(A.nomDuPoste(pid, "nom")), X.picto(O.metierDuPoste(p.modele), 18) + " " + mod.duree + " min, " + esc(O.joursDits(p.jours)) + ".") + '<div class="feuille-corps">';
    h += '<p class="plaque-qui">' + X.poincon(S(), p.titulaire, { taille: 32 }) + "<span>" + esc(P(p.titulaire)) + " le tient" +
      (dbl ? ", en doublure avec " + esc(P(dbl)) + "." : ", sans doublure.") + "</span></p>";
    if (dbl) h += '<p class="note">En doublure tant que manque ' + esc(O.exigenceDite(p.modele)) + ". La doublure compte pour " + esc(P(p.titulaire)) + " et n'allège pas " + esc(P(dbl)) + ".</p>";
    h += '<p class="plaque-critere"><strong>Fait quand :</strong> ' + esc(mod.critere) + ".</p>";
    if (p.statut === "tableau") {
      h += '<div class="semainier" role="img" aria-label="La semaine de ce poste">' + E.joursDeLaSemaine(S().semaine.lundi).map(function (d, i) {
        var o = occ[d], rel = S().semaine.releves[pid + "|" + d];
        return '<span class="semainier-jour semainier-jour--' + (o || "rien") + (d === S().date ? " semainier-jour--auj" : "") + '"><span class="semainier-nom">' + O.JOURS_COURTS[i + 1] + "</span>" +
          '<span class="semainier-case">' + (o === "tenu" ? X.icone("coche", 18) : o === "releve" && rel ? esc(S().membres[rel].initiale) : "") + "</span></span>";
      }).join("") + "</div>";
      var c = E.compteSemaine(S(), pid);
      h += '<p class="note">Cette semaine : ' + c.tenu + " sur " + c.du + (c.releve ? ", " + nb(c.releve) + " relève" + (c.releve > 1 ? "s" : "") : "") + (c.en_attente ? ", " + nb(c.en_attente) + " en attente" : "") + "." +
        (p.semaines_tenues ? " Tenu " + nb(p.semaines_tenues) + " semaine" + (p.semaines_tenues > 1 ? "s" : "") + " ; à huit, il devient un usage." : "") + "</p>";
      if (p.effet) h += '<p class="note">À partir du ' + E.jourMois(p.effet) + " : " + esc(O.joursDits(p.jours_prochains || p.jours)) + ".</p>";
      if (p.jusqu) h += '<p class="note">Laissé à partir du ' + E.jourMois(E.plus(p.jusqu, 1)) + ".</p>";
      var o = occ[S().date];
      if (o === "a_tenir" || o === "en_attente") {
        h += '<p class="plaque-question">Tu le tiens, tu l\'échanges ou tu le laisses en attente ?</p><div class="deux-boutons">' +
          A.bouton("Tenu", "poste-tenir", { poste: pid }, { cls: "btn--plein btn--grand" }) +
          (o === "a_tenir" ? A.bouton("En attente", "poste-attente", { poste: pid }, { cls: "btn--grand" })
            : A.bouton("Je prends la relève", "poste-releve", { poste: pid }, { cls: "btn--grand" })) + "</div>" +
          '<p class="note">Un échange se décide à l\'Établi, pour la semaine suivante. En attente n\'est pas une faute : quelqu\'un peut prendre la relève.</p>';
      }
    } else h += '<p class="note">C\'est un usage de la maison : plus de plaque, plus de coche.</p>';
    return h + "</div>";
  }

  // ---------------------------------------------------------------- les plis
  function feuillePlis(f) {
    var m = f.membre, pl = S().plis[m] || {}, adulte = S().membres[m].role === "adulte";
    var h = tete("Prendre un pli", "Une habitude pour soi, trente fois. Trois à la fois, pas plus.") + '<div class="feuille-corps">';
    D.PLIS.forEach(function (p) {
      if (p.adulte && !adulte) return;
      var e = pl[p.id], etat = e ? e.etat : null;
      h += '<div class="pli-choix"><div><strong>' + esc(p.nom) + "</strong>" + '<span class="pli-choix-sous">' + esc(A.maj(D.MOMENTS[p.moment].nom)) + ", " + esc(O.joursDits(p.jours)) +
        (p.duree ? " — " + esc(p.duree) : "") + (p.adulte ? " — pli d'adulte" : " — conseillé dès " + p.age + " ans") + "</span></div>" +
        (etat === "pris" ? '<span class="pli-etat">Pris.</span>' : etat === "en_cours" ? '<span class="pli-etat">En cours, ' + e.n + " sur " + S().reglages.seuil_pli + ".</span>"
          : A.bouton(etat === "de_cote" ? "Reprendre" : "Prendre", "pli-choisir", { membre: m, modele: p.id }, { cls: "btn--petit" })) + "</div>";
    });
    return h + '<p class="note">Un pli ne se demande pas et ne se doit à personne. Il se coche soi-même, une fois par jour prévu.</p></div>';
  }

  // ------------------------------------------------------------ une occasion
  function feuilleOccasion(f) {
    var m = f.membre, gg = S().gestes[m] || {}, liste = Object.keys(gg).sort().filter(function (g) { return gg[g].q < 3; });
    S().envies.forEach(function (x) { if (x.membre === m && liste.indexOf(x.geste) < 0) liste.push(x.geste); });
    var gid = champ("f-occ-geste", liste[0] || ""), qui = gid ? E.quiPeutMontrer(S(), gid).filter(function (x) { return x !== m; }) : [];
    var h = tete("Une occasion", "Quelqu'un fait le geste maintenant : on en profite.") + '<div class="feuille-corps">';
    if (!liste.length) return h + '<p class="vide">Aucun geste en cours. Ajoute-en un depuis la carte.</p></div>';
    h += '<label class="feuille-question" for="f-occ-geste">Quel geste ?</label><select class="champ" id="f-occ-geste" data-champ="f-occ-geste" data-rendre="1">' +
      liste.map(function (g) { return '<option value="' + g + '"' + (g === gid ? " selected" : "") + ">" + esc(A.maj(D.GESTE[g].libelle)) + "</option>"; }).join("") + "</select>";
    h += '<h3 class="feuille-question">Avec qui ?</h3>' + (qui.length ? choixPersonnes(qui, "passeur", f.passeur) : '<p class="note">Personne ici ne le fait encore seul.</p>');
    h += '<p class="note">Une occasion n\'est qu\'un rappel au carnet : aucun quart n\'en découle seul.</p>' +
      '<p class="feuille-actes">' + A.bouton("Noter l'occasion", "occasion-valider", {}, { cls: "btn--plein btn--grand" }) + "</p>";
    return h + "</div>";
  }
  act["occasion-valider"] = function () {
    var f = ui.feuille, g = (document.getElementById("f-occ-geste") || {}).value;
    if (!g || !f.passeur) { A.avis("Choisis le geste et la personne."); return; }
    if (A.emettre({ type: "atelier_placer", occasion: true, apprenti: f.membre, passeur: f.passeur, geste: g }, { silencieux: true })) { ui.feuille = null; A.rendre(); A.avis("Occasion notée pour aujourd'hui."); }
  };

  // ------------------------------------------------------------ « pas tenu »
  function feuillePasTenu(f) {
    return tete("Je n'ai pas tenu…", "Un adulte dit ce qu'il n'a pas tenu. Cela se lit à l'Établi, au tour des postes.") + '<div class="feuille-corps">' +
      '<textarea class="champ" id="f-pas-tenu" data-champ="f-pas-tenu" rows="3" maxlength="280" placeholder="Je n\'ai pas tenu…">' + esc(champ("f-pas-tenu", "Je n'ai pas tenu ")) + "</textarea>" +
      '<p class="feuille-actes">' + A.bouton("Noter pour l'Établi", "pas-tenu-valider", { membre: f.membre }, { cls: "btn--plein btn--grand" }) + "</p></div>";
  }
  act["pas-tenu-valider"] = function (el) {
    var t = (document.getElementById("f-pas-tenu").value || "").trim();
    if (t.length < 20) { A.avis("Dis ce que tu n'as pas tenu, en une phrase."); return; }
    if (A.emettre({ type: "adulte_pas_tenu", membre: el.getAttribute("data-membre"), texte: t }, { silencieux: true })) { ui.feuille = null; A.rendre(); A.avis("Noté. Tu le diras à l'Établi."); }
  };

  // ---------------------------------------------------------------- un merci
  function feuilleMerci(f) {
    return tete("Écrire un merci", "De la part " + esc(O.dePrenom(ui.acteur)) + ".") + '<div class="feuille-corps">' +
      '<h3 class="feuille-question">Pour qui ?</h3>' + choixPersonnes(autres(ui.acteur), "pour", f.pour) +
      '<label class="feuille-question" for="f-merci">Merci pour…</label>' +
      '<textarea class="champ" id="f-merci" data-champ="f-merci" rows="3" maxlength="140" placeholder="140 caractères, pas plus.">' + esc(champ("f-merci")) + "</textarea>" +
      '<p class="note">Un merci se lit à l\'Établi.</p>' +
      '<p class="feuille-actes">' + A.bouton("Écrire au Livre d'or", "merci-valider", {}, { cls: "btn--plein btn--grand" }) + "</p></div>";
  }
  act["merci-valider"] = function () {
    var f = ui.feuille, t = (document.getElementById("f-merci").value || "").trim();
    if (!f.pour) { A.avis("Choisis pour qui."); return; }
    if (!t) { A.avis("Écris ton merci."); return; }
    if (A.emettre({ type: "merci_ecrire", de: ui.acteur, pour: f.pour, texte: t }, { silencieux: true })) { ui.feuille = null; A.rendre(); A.avis("Merci écrit. Il se lira à l'Établi."); }
  };

  // -------------------------------------------------------------- un incident
  function feuilleIncident(f) {
    var c = D.CLE[f.cle];
    return tete("Incident de sécurité", "La clé " + esc(c.nom) + ", " + esc(P(f.membre)) + ".") + '<div class="feuille-corps">' +
      '<label class="feuille-question" for="f-fait">Ce que tu as vu</label>' +
      '<input class="champ" id="f-fait" data-champ="f-fait" type="text" maxlength="140" placeholder="Un fait, sans commentaire." value="' + esc(champ("f-fait")) + '">' +
      '<p class="note">La clé passe en reprise tout de suite. Le brevet reste. La reprise : le geste, une fois, avec quelqu\'un.</p>' +
      '<p class="note">Un incident se constate par un adulte, ou par quelqu\'un qui tient la même clé.</p>' +
      '<p class="feuille-actes">' + A.bouton("Constater", "incident-valider", {}, { cls: "btn--plein btn--grand" }) + "</p></div>";
  }
  act["incident-valider"] = function () {
    var f = ui.feuille, t = (document.getElementById("f-fait").value || "").trim();
    if (!t) { A.avis("Dis ce que tu as vu."); return; }
    if (A.emettre({ type: "incident_securite", membre: f.membre, cle: f.cle, constate_par: ui.acteur, fait: t }, { silencieux: true })) { ui.feuille = null; A.rendre(); A.avis("La clé est en reprise. Le brevet reste."); }
  };

  // ------------------------------------------------ qui tient le téléphone ?
  function feuilleActeur() {
    var h = tete("Qui tient le téléphone ?", "Un seul téléphone pour la maison : on se le passe.") + '<div class="feuille-corps"><div class="acteurs">';
    Object.keys(S().membres).forEach(function (m) {
      var mb = S().membres[m];
      h += '<button type="button" class="acteur' + (m === ui.acteur ? " actif" : "") + '" data-a="acteur" data-membre="' + m + '" aria-pressed="' + (m === ui.acteur) + '">' +
        X.poincon(S(), m, { taille: 44, acteur: m === ui.acteur }) + '<span><strong>' + esc(mb.prenom) + "</strong><span>" + E.age(S(), m) + " ans" +
        (mb.role === "passage" ? ", de passage" : "") + (mb.support === "papier" ? ", carnet de papier" : "") + "</span></span></button>";
    });
    return h + '</div><p class="note">Un poinçon : l\'initiale dans un double cercle. Pas de portrait, pas de compte par personne.</p></div>';
  }
  act["feuille-acteur"] = function () { A.ouvrirFeuille({ type: "acteur" }); };
  act["acteur"] = function (el) {
    var m = el.getAttribute("data-membre");
    ui.acteur = m; ui.feuille = null; ui.pourquoi = null;
    if (S().membres[m].role !== "passage") ui.trousseauDe = m;
    A.rendre(true);
  };

  // ----------------------------------------------- un assemblage de Charpente
  function feuilleAssemblage(f) {
    var b = f.b, ch = E.charpente(S()), por = ch.porteurs[b], n = por.length, dit;
    if (n >= ch.seuil) dit = "Tient sur " + nb(n) + " épaules.";
    else if (n === 1) dit = "Repose sur " + P(por[0]) + " " + A.accord(por[0], "seul", "seule") + ".";
    else if (n === 0) dit = "Ne repose sur personne.";
    else dit = "Repose sur " + nb(n) + " épaules. Ici, il en faut " + nb(ch.seuil) + ".";
    var h = tete(esc(A.maj(E.nomBrevet(b))), "Un des seize brevets porteurs de la maison.") + '<div class="feuille-corps"><p class="assemblage-dit">' + esc(dit) + "</p>";
    if (n) h += '<p class="geste-qui-liste">' + por.map(function (m) { return X.poincon(S(), m, { taille: 32 }) + "<span>" + esc(P(m)) + "</span>"; }).join("") + "</p>";
    h += '<ul class="assemblage-gestes">' + E.gestesDuBrevet(b).map(function (g) { return "<li>" + esc(A.maj(D.GESTE[g].libelle)) + "</li>"; }).join("") + "</ul>";
    h += '<p class="note">Un brevet tient quand ' + nb(ch.seuil) + " personnes du foyer le détiennent. Rien ne repose sur un seul.</p>";
    h += '<p class="feuille-pied">' + A.lien("Voir ce brevet sur la carte", "aller", { ecran: "carte", carte: "metiers", metier: b.slice(0, 3), brevet: b }) + "</p>";
    return h + "</div>";
  }
  act["feuille-assemblage"] = function (el) { A.ouvrirFeuille({ type: "assemblage", b: el.getAttribute("data-b") }); };

  // Un choix dans une feuille : on le garde et on redessine.
  act["choix"] = function (el) {
    if (!ui.feuille) return;
    ui.feuille[el.getAttribute("data-cle")] = el.getAttribute("data-val");
    A.rendre();
  };

  var RENDU = { geste: feuilleGeste, qui: feuilleQui, demande: feuilleDemande, attestation: feuilleAttestation, plaque: feuillePlaque,
                plis: feuillePlis, occasion: feuilleOccasion, "pas-tenu": feuillePasTenu, merci: feuilleMerci, incident: feuilleIncident,
                acteur: feuilleActeur, assemblage: feuilleAssemblage };
  racine.FQ_FEUILLES = {
    rendre: function (f) { return (RENDU[f.type] || function () { return ""; })(f); },
    choixPersonnes: choixPersonnes, champ: champ, quartsOuverts: quartsOuverts
  };
})(window);
