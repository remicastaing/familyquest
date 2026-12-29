/* FQ — Le Monde commun. Les écrans : Vallée et Cueillette, Chantier, Carnet,
   Journal et Album, Atelier, et leurs feuilles. Chaque geste passe par
   FQApp.emettre, donc par le moteur. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees, M = racine.FQMoteur, X = racine.FQTextes, Q = racine.FQPictos, C = racine.FQCarte, G = racine.FQDessins;
  var A = racine.FQApp, S = A.S, h = A.h, ACT = A.actions, F = A.feuilles, T = D.terrain;

  function etat() { return S.etat; }
  function prenom(id) { return A.hab(id).prenom; }
  function svg(contenu, boite, classe) {
    return '<svg class="' + (classe || "dessin") + '" viewBox="' + boite + '" aria-hidden="true" focusable="false">' + contenu + "</svg>";
  }
  function resultatCueillette() { return { phrase: S.constat, dit: S.dit, gain: S.gain }; }

  /* ------------------------------------------------------------------ */
  /* Gestes communs                                                      */
  /* ------------------------------------------------------------------ */
  function apresGeste(r) {
    A.viderSelection();
    if (S.cueillette) {
      S.cueillette.resultat = resultatCueillette();
      S.cueillette.fixe = false;
      A.minuterie("cueillette", 2200, function () {
        if (!S.cueillette) return;
        S.cueillette = null;
        if (S.cairnAttend) { S.poser = { c: S.cairnAttend }; S.cairnAttend = null; }
        A.aller("vallee");
      });
    } else if (r && r.ok && S.cairnAttend && S.ecran === "vallee") {
      S.poser = { c: S.cairnAttend }; S.cairnAttend = null;
    }
    A.rendre();
  }
  function coup(hs, geste, besoin) {
    var evt = { t: "coup", h: hs.slice(), g: geste };
    if (besoin) evt.besoin = besoin;
    apresGeste(A.emettre(evt));
  }
  function besoinDe(id) {
    var b = null;
    etat().reglages.besoins.forEach(function (x) { if (x.id === id) b = x; });
    return b;
  }
  function ouvrirVu() { S.feuille = { type: "vu", h: S.sel.slice(), taille: 2, voix: null, texte: "" }; S.attente = null; }

  ACT.visage = function (el) {
    var id = el.getAttribute("data-h"), e = etat();
    if (e.presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    if (M.estAbsent(e, id)) { A.constater(prenom(id) + " n'est pas là aujourd'hui."); return A.rendre(); }
    var att = S.attente;
    if (att && att.besoin) { var b = besoinDe(att.besoin); S.attente = null; return coup([id], b.geste, b.id); }
    if (att && att.geste) { S.attente = null; return coup([id], att.geste); }
    if (att && att.type === "vu") { S.sel = [id]; ouvrirVu(); return A.rendre(); }
    if (att && att.type === "brassee") { S.attente = null; return apresGeste(A.emettre({ t: "brassee", h: id })); }
    if (att && att.type === "goutte") { S.attente = null; return apresGeste(A.emettre({ t: "goutte", h: id })); }
    var i = S.sel.indexOf(id);
    if (i >= 0) S.sel.splice(i, 1); else S.sel.push(id);
    if (S.cueillette) { S.cueillette.resultat = null; A.arreter("cueillette"); }
    A.armerSelection();
    A.rendre();
  };
  ACT.besoin = function (el) {
    var b = besoinDe(el.getAttribute("data-besoin"));
    if (!b) return;
    if (etat().presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    if (S.sel.length) return coup(S.sel, b.geste, b.id);
    S.attente = { besoin: b.id };
    A.constater(X.phrases.qui);
    A.armerSelection();
    A.rendre();
  };
  ACT.cueillir = function (el) {
    var g = el.getAttribute("data-geste");
    if (S.sel.length) return coup(S.sel, g);
    S.attente = { geste: g };
    A.constater(X.phrases.qui);
    if (S.cueillette) S.cueillette.resultat = null;
    A.armerSelection();
    A.rendre();
  };
  ACT.goutte = function (el) {
    var id = el.getAttribute("data-h");
    if (!id) {
      if (S.sel.length === 1) id = S.sel[0];
      else { S.attente = { type: "goutte" }; A.constater("La pousse de qui ? Touche un visage."); return A.rendre(); }
    }
    apresGeste(A.emettre({ t: "goutte", h: id }));
  };
  ACT.brassee = function () {
    if (!S.sel.length) { S.attente = { type: "brassee" }; A.constater(X.phrases.qui); A.armerSelection(); return A.rendre(); }
    var r = null;
    S.sel.slice().forEach(function (id) { r = A.emettre({ t: "brassee", h: id }); });
    apresGeste(r);
  };
  ACT.oeil = function () {
    if (etat().presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    if (!S.sel.length) { S.attente = { type: "vu" }; A.constater("Qui l'a vu ? Touche un visage."); A.armerSelection(); return A.rendre(); }
    ouvrirVu();
    A.rendre();
  };
  ACT.offrir = function () {
    if (etat().presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    S.feuille = { type: "fleur", de: S.sel.length === 1 ? S.sel[0] : null, a: null, voix: null, texte: "" };
    A.rendre();
  };
  ACT.feu = function () {
    if (etat().presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    S.feuille = { type: "braise" };
    A.rendre();
  };
  ACT.pierres = function () {
    if (etat().presence.pause) { A.constater(X.phrases.vallee_dort); return A.rendre(); }
    S.feuille = { type: "reparation", h: [] };
    A.rendre();
  };
  ACT.panier = function () { S.cueillette = {}; A.aller("cueillette"); };
  ACT["fermer-cueillette"] = function () { A.arreter("cueillette"); S.cueillette = null; S.attente = null; A.aller("vallee"); };
  ACT["aller-chantier"] = function () { A.aller("chantier"); };
  ACT.reveiller = function () { A.emettre({ t: "pause", active: false }); A.rendre(); };

  /* — cairn à poser — */
  ACT["cairn-prendre"] = function (el) {
    if (!A.ui().saisie) return A.dire(el);
    S.poser = { c: el.getAttribute("data-id") };
    if (S.ecran !== "vallee") return A.aller("vallee");
    A.rendre();
  };
  ACT["carte-poser"] = function (el, evt) {
    var s = el.ownerSVGElement || el.closest("svg");
    if (!s || !S.poser || !evt || evt.clientX === undefined) return;
    var pt = s.createSVGPoint();
    pt.x = evt.clientX; pt.y = evt.clientY;
    var q = pt.matrixTransform(s.getScreenCTM().inverse());
    S.poser.x = Math.round(q.x); S.poser.y = Math.round(q.y);
    var z = T.zoneDe(S.poser.x, S.poser.y);
    if (z === "eau" || z === "hors") A.constater(X.refus({ cle: "cairn_eau" }));
    else if ((z === "rive" || z === "colline") && !etat().zones[z].ouverte) A.constater(X.refus({ cle: "cairn_ferme" }));
    else A.constater("Ici ?");
    A.rendre();
  };
  ACT["poser-ici"] = function () {
    if (!S.poser) return;
    if (S.poser.x === undefined) { S.poser.x = 300 + Math.round(Math.random() * 60); S.poser.y = 300 - Math.round(Math.random() * 30); }
    var r = A.emettre({ t: "cairn_poser", c: S.poser.c, x: S.poser.x, y: S.poser.y });
    if (r.ok) { S.poser = null; A.constater("Le cairn est posé."); }
    A.rendre();
  };
  ACT["poser-plus-tard"] = function () { S.poser = null; A.constater("Le cairn attend près du Feu."); A.rendre(); };

  /* ------------------------------------------------------------------ */
  /* La Vallée                                                           */
  /* ------------------------------------------------------------------ */
  function besoinsHtml(sansPris) {
    var e = etat(), pris = M.besoinsPris(e), s = "";
    e.reglages.besoins.forEach(function (b) {
      var g = D.coupsParId[b.geste], fait = !!pris[b.id];
      if (sansPris && fait) return;
      var dit = g.libelle + (b.moment ? (b.moment === "matin" ? ", le matin" : ", le soir") : "") + "." + (fait ? " C'est fait aujourd'hui." : "");
      s += A.rond(g.picto, "besoin", dit, {
        classe: "besoin" + (fait ? " est-pris" : "") + (S.attente && S.attente.besoin === b.id ? " est-attendu" : ""), data: { besoin: b.id, cle: "besoin-" + b.id },
        plus: (b.moment ? '<span class="moment">' + Q.picto(b.moment) + "</span>" : "") + (fait ? '<span class="fait">' + Q.picto("coche") + "</span>" : "")
      });
    });
    return s;
  }
  function constatHtml(phrase) {
    var e = etat(), saison = M.saison(e.date);
    var gain = "";
    if (S.gain) {
      gain = '<span class="gains gains-constat"' + (S.dit ? ' data-dit="' + h(S.dit) + '" tabindex="0"' : "") + ">";
      for (var i = 0; i < Math.min(S.gain, 8); i++) gain += Q.picto("buche");
      gain += "</span>";
    }
    return '<div class="constat"><p class="constat-phrase' + (phrase.length > 96 ? " est-longue" : "") + '" aria-live="polite"' + (S.dit && !S.gain ? ' data-dit="' + h(S.dit) + '"' : "") + ">" + h(phrase) + "</p>" + gain +
      '<p class="constat-jour" data-dit="' + h(X.maj(X.dateComplete(e.date)) + ". C'est " + X.saisons[saison] + ".") + '">' + h(X.dateLongue(e.date)) + Q.picto(saison) + "</p></div>";
  }
  function pousseMini(p, bu) {
    var k = p.seuil ? Math.min(3, Math.floor(4 * p.gouttes / p.seuil)) : 0;
    return svg(pousseTrace(k), "0 0 60 70", "pousse-mini") + '<span class="pousse-goutte' + (bu ? " est-bue" : "") + '">' + Q.picto("goutte") + "</span>";
  }
  /* La pousse, à quatre stades. */
  function pousseTrace(stade) {
    var vert = "#9DB57A", s = '<g fill="none" stroke="#3A332B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">';
    s += '<path d="M10 64c6-7 34-7 40 0z" fill="#D9C39A"/>';
    var haut = [18, 28, 38, 48][stade];
    s += '<path d="M30 60V' + (60 - haut) + '"/>';
    s += '<path d="M30 ' + (62 - haut) + "c-9 0-13-5-13-11c8 0 13 4 13 11zM30 " + (62 - haut) + 'c0-7 4-12 13-12c0 7-4 12-13 12z" fill="' + vert + '"/>';
    if (stade >= 1) s += '<path d="M30 ' + (72 - haut) + 'c-8 1-12-3-13-8c7-1 12 2 13 8z" fill="' + vert + '"/>';
    if (stade >= 2) s += '<path d="M30 ' + (80 - haut) + 'c8 1 12-3 13-8c-7-1-12 2-13 8z" fill="' + vert + '"/>';
    if (stade >= 3) s += '<path d="M30 ' + (90 - haut) + 'c-8 1-12-3-13-8c7-1 12 2 13 8z" fill="' + vert + '"/><circle cx="30" cy="' + (55 - haut) + '" r="4" fill="#F2B24A"/>';
    return s + "</g>";
  }
  function habitantsHtml() {
    var e = etat(), ui = A.ui(), s = '<div class="habitants-liste" data-defile="habitants">';
    M.duJour(e).forEach(function (hab) {
      var absent = M.estAbsent(e, hab.id), bras = ui.brasPleins && M.brasPleins(e, hab.id);
      var dit = absent ? hab.prenom + " n'est pas là aujourd'hui." : (bras ? hab.prenom + ". " + X.phrases.bras_pleins : hab.prenom + (hab.invite ? ", invité aujourd'hui" : "") + ".");
      s += '<div class="habitant">' + A.visage(hab, "visage", { choisi: S.sel.indexOf(hab.id) >= 0, absent: absent, bras: bras, gardien: e.gardien === hab.id, dit: dit, data: { cle: "visage-" + hab.id } });
      var p = e.pousses[hab.id];
      if (ui.goutteDuJour && p && !hab.invite) {
        var bu = M.aBuAujourdhui(e, hab.id);
        s += '<button type="button" class="pousse-bouton" data-action="goutte" data-h="' + hab.id + '" data-cle="pousse-' + hab.id + '" data-dit="' +
          h("La pousse de " + hab.prenom + " : " + X.habitude(p).toLowerCase() + ". " + X.maj(X.enLettres(p.gouttes, "goutte", null, true)) + " sur " + X.lettres(p.seuil) + "." + (bu ? " Elle a bu aujourd'hui." : "")) +
          '" aria-label="' + h("Une goutte pour la pousse de " + hab.prenom) + '">' + pousseMini(p, bu) + "</button>";
      }
      s += "</div>";
    });
    s += '</div><div class="gestes" role="group" aria-label="Gestes">';
    if (ui.brassee) s += A.rond("brassee", "brassee", "Une brassée : pour qui a mis la main à la pâte aujourd'hui.", { classe: "geste" });
    if (ui.vu) s += A.rond("oeil", "oeil", "J'ai vu que…", { classe: "geste" });
    if (ui.fleur) s += A.rond("offrir", "offrir", "Offrir une fleur.", { classe: "geste" });
    if (ui.pictogrammes) s += A.rond("panier", "panier", "La Cueillette : tous les coups de main.", { classe: "geste" });
    return s + "</div>";
  }
  function affiche() {
    var e = etat();
    return '<section class="affiche" aria-label="La Vallée en affiche"><div class="affiche-cadre">' + C.dessiner(e, { id: "f", affiche: true, titre: "La Vallée en affiche" }) + "</div>" +
      '<div class="affiche-bas"><p class="phrase-vallee">' + h(X.phrases.grain_fait_eteint) + "</p>" + A.bouton("Feuilleter l'Album", "album-ouvrir", { classe: "principal" }) + "</div></section>";
  }
  A.ecrans.vallee = function () {
    var e = etat(), ui = A.ui(), s = '<section class="vallee" aria-label="La Vallée">';
    var phrase = S.constat;
    if (e.presence.pause) phrase = X.phrases.vallee_dort;
    else if (S.poser) phrase = S.constat === "Ici ?" || /cairn|terre/.test(S.constat) && S.poser.x !== undefined ? S.constat : prenom(cairnDe(S.poser.c).habitant) + ", pose ton cairn où tu veux.";
    else if (!phrase && M.enBrume(e)) phrase = X.phrases.brume;
    if (ui.besoins && !e.presence.pause) s += '<div class="besoins" role="group" aria-label="Besoins du jour" data-defile="besoins">' + besoinsHtml(false) + "</div>";
    else if (ui.repos === "carte" && ui.grain === "semaine") s += '<p class="mot-repos">' + h(X.phrases.grain_fait_semaine) + "</p>";
    else if (ui.grain === "saison") s += '<p class="mot-repos">' + h(X.phrases.grain_fait_saison) + "</p>";
    s += constatHtml(phrase);
    var o = { id: "v", nuit: S.nuit };
    if (S.poser) {
      var k = cairnDe(S.poser.c);
      o.poser = { h: k.habitant, montres: k.montrePar, x: S.poser.x, y: S.poser.y };
    }
    s += '<div class="carte-cadre" data-defile="carte">' + C.dessiner(e, o) + "</div>";
    if (S.poser) {
      s += '<div class="habitants pose-barre">' + A.bouton("Le poser ici", "poser-ici", { classe: "principal", inactif: S.poser.x === undefined }) + A.bouton("Plus tard", "poser-plus-tard") +
        '<p class="aide">Touche la carte, là où tu veux ton cairn.</p></div>';
    } else if (e.presence.pause) {
      s += '<div class="habitants pose-barre">' + A.bouton("Réveiller la Vallée", "reveiller", { classe: "principal" }) + "</div>";
    } else if (ui.grain === "saison") {
      s += '<div class="habitants pose-barre">' + A.bouton("La page du mois", "aller", { data: { ecran: "journal", vue: "album" }, classe: "principal" }) +
        '<p class="aide">' + h(X.phrases.page_mois) + "</p></div>";
    } else {
      s += '<div class="habitants">' + habitantsHtml() + "</div>";
    }
    if (S.cueillette) s += cueilletteHtml();
    return s + "</section>";
  };
  function cairnDe(id) {
    var k = null;
    etat().cairns.forEach(function (x) { if (x.id === id) k = x; });
    return k || { habitant: etat().habitants[0].id, montrePar: [] };
  }

  /* ------------------------------------------------------------------ */
  /* La Cueillette                                                       */
  /* ------------------------------------------------------------------ */
  function buchettes(n) {
    var s = '<span class="buchettes" aria-hidden="true">';
    for (var i = 0; i < n; i++) s += "<i></i>";
    return s + "</span>";
  }
  function cueilletteHtml() {
    var e = etat(), ui = A.ui(), c = S.cueillette;
    var s = '<div class="cueillette" role="dialog" aria-label="La Cueillette"><div class="cueillette-tete"><div class="cueillette-visages">';
    M.duJour(e).forEach(function (hab) {
      var absent = M.estAbsent(e, hab.id);
      s += A.visage(hab, "visage", { choisi: S.sel.indexOf(hab.id) >= 0, absent: absent, classe: "petit", sansNom: true,
        dit: absent ? hab.prenom + " n'est pas là aujourd'hui." : hab.prenom + ".", data: { cle: "cv-" + hab.id } });
    });
    s += '</div><p class="cueillette-phrase" aria-live="polite">' + h(c.resultat ? "" : (S.attente ? X.phrases.qui : (S.sel.length ? X.prenoms(e, S.sel) + " : qu'est-ce qui a été fait ?" : "Touche un visage, puis ce qui a été fait."))) + "</p>" +
      A.rond("croix", "fermer-cueillette", "Fermer la Cueillette.", { classe: "petit fermer" }) + "</div>";
    if (c.resultat) {
      var g = "";
      if (c.resultat.gain) {
        g = '<div class="resultat-gain"' + (c.resultat.dit ? ' data-dit="' + h(c.resultat.dit) + '" tabindex="0"' : "") + ">";
        for (var i = 0; i < Math.min(8, c.resultat.gain); i++) g += '<span class="glisse" style="animation-delay:' + (i * 90) + 'ms">' + Q.picto("buche") + "</span>";
        g += "</div>";
      }
      s += '<div class="cueillette-resultat">' + g + '<p class="phrase-vallee"' + (c.resultat.dit ? ' data-dit="' + h(c.resultat.dit) + '"' : "") + ">" + h(c.resultat.phrase || "") + "</p>" +
        (c.resultat.dit ? '<p class="aide">Appui long sur la phrase : la Vallée explique.</p>' : "") + "</div></div>";
      return s;
    }
    s += '<div class="cueillette-corps" data-defile="cueillette">';
    if (ui.besoins) {
      var b = besoinsHtml(true);
      if (b) s += '<div class="cueillette-rang besoins-restants" role="group" aria-label="Besoins du jour encore à prendre">' + b + "</div>";
    }
    if (ui.pictogrammes) {
      var adulte = S.sel.some(function (id) { return A.hab(id).adulte; });
      var liste = D.coups.filter(function (x) { return !x.parent || adulte; }).slice().sort(function (a, b2) { return a.duree - b2.duree; });
      s += '<div class="cueillette-grille" role="group" aria-label="Tous les coups de main">';
      liste.forEach(function (x) {
        s += '<button type="button" class="cueillir' + (S.attente && S.attente.geste === x.id ? " est-attendu" : "") + '" data-action="cueillir" data-geste="' + x.id + '" data-cle="g-' + x.id + '" data-dit="' + h(x.libelle + ".") +
          '" aria-label="' + h(x.libelle) + '">' + Q.picto(x.picto) + (x.etoile ? '<span class="tacheron">' + Q.picto("etoile") + "</span>" : "") + buchettes(x.buches) + "</button>";
      });
      s += "</div>";
    } else if (ui.brassee) {
      s += '<div class="cueillette-rang">' + A.rond("brassee", "brassee", "Une brassée : pour qui a mis la main à la pâte aujourd'hui.", { classe: "grand" }) +
        '<p class="aide">Au grain du jour : une brassée par jour, pour chacun.</p></div>';
    }
    s += '<div class="cueillette-rang autres" role="group" aria-label="Autres gestes">';
    if (ui.vu) s += A.rond("oeil", "oeil", "J'ai vu que…");
    if (ui.fleur) s += A.rond("offrir", "offrir", "Offrir une fleur.");
    if (ui.braise) s += A.rond("braise", "feu", "Un moment partagé nourrit le Feu.");
    if (ui.reparation) s += A.rond("reparation", "pierres", "Une réparation : une pierre.");
    if (ui.goutteDuJour) s += A.rond("pousse", "goutte", "Une goutte pour ma pousse.");
    return s + "</div></div></div>";
  }

  /* ------------------------------------------------------------------ */
  /* Feuilles de la Vallée : voix, vu, fleur, braise, réparation         */
  /* ------------------------------------------------------------------ */
  function voixHtml(f, propositions) {
    var s = '<div class="voix"><p class="voix-titre">' + Q.picto("voix") + "<span>Dix secondes de voix</span></p>" + A.simule(X.phrases.memo) + '<div class="voix-choix">';
    propositions.forEach(function (p, i) {
      s += '<button type="button" class="voix-phrase" data-action="voix-choisir" data-i="' + i + '" aria-pressed="' + (f.voix === p ? "true" : "false") + '">« ' + h(p) + " »</button>";
    });
    s += '</div><label class="champ"><span>Ou avec tes mots</span><input type="text" maxlength="140" data-saisie="texte" value="' + h(f.texte || "") + '" placeholder="' + h(propositions === D.voixFleur ? "Merci pour…" : "J'ai vu que…") + '"></label>' +
      '<button type="button" class="voix-phrase sans" data-action="voix-choisir" data-i="-1" aria-pressed="' + (!f.voix && !f.texte ? "true" : "false") + '">Sans voix</button></div>';
    return s;
  }
  function voixDe(f) { return (f.texte || "").trim() || f.voix || null; }
  ACT["voix-choisir"] = function (el) {
    var f = S.feuille, i = parseInt(el.getAttribute("data-i"), 10);
    if (!f) return;
    var liste = f.type === "fleur" ? D.voixFleur : D.voixVu;
    f.voix = i < 0 ? null : liste[i];
    f.texte = "";
    A.rendre();
  };
  ACT["feuille-visage"] = function (el) {
    var f = S.feuille, id = el.getAttribute("data-h"), role = el.getAttribute("data-role") || "h";
    if (!f) return;
    if (M.estAbsent(etat(), id) && role !== "a") return;
    if (role === "h") {
      var i = f.h.indexOf(id);
      if (i >= 0) f.h.splice(i, 1); else f.h.push(id);
      if (f.type === "reparation" && f.h.length === 2) {
        var r = A.emettre({ t: "reparation", h: f.h.slice() });
        S.feuille = null;
        return apresGeste(r);
      }
    } else f[role] = f[role] === id ? null : id;
    A.rendre();
  };
  function visagesFeuille(f, role, exclus) {
    var e = etat(), s = '<div class="visages-rang">';
    M.duJour(e).forEach(function (hab) {
      if (role === "a" && hab.invite) return;
      var choisi = role === "h" ? f.h.indexOf(hab.id) >= 0 : f[role] === hab.id;
      var absent = role !== "a" && M.estAbsent(e, hab.id);
      s += A.visage(hab, "feuille-visage", { choisi: choisi, absent: absent, inactif: hab.id === exclus, classe: "moyen" + (hab.id === exclus ? " est-exclu" : ""), data: { role: role } });
    });
    return s + "</div>";
  }
  F.vu = function (f) {
    var ui = A.ui(), s = '<p class="question">Qui l\'a vu ?</p>' + visagesFeuille(f, "h");
    if (ui.vuTaille) {
      s += '<p class="question">C\'était gros comment ?</p><div class="tailles" role="group" aria-label="Taille">';
      ["petite", "moyenne", "grande"].forEach(function (nom, i) {
        s += A.rond("buche_" + nom, "vu-taille", "Une " + nom + " bûche.", { classe: "taille", presse: f.taille === i + 1, data: { taille: i + 1 } });
      });
      s += "</div>";
    }
    s += voixHtml(f, D.voixVu) + '<div class="feuille-actions">' + A.bouton("C'est dit", "vu-dire", { classe: "principal", inactif: !f.h.length }) + "</div>";
    return { titre: "J'ai vu que…", corps: s };
  };
  ACT["vu-taille"] = function (el) { S.feuille.taille = parseInt(el.getAttribute("data-taille"), 10); A.rendre(); };
  ACT["vu-dire"] = function () {
    var f = S.feuille, evt = { t: "vu", h: f.h.slice(), voix: voixDe(f) };
    if (A.ui().vuTaille) evt.taille = f.taille;
    var r = A.emettre(evt);
    S.feuille = null;
    apresGeste(r);
  };
  F.fleur = function (f) {
    var s = '<p class="question">De qui ?</p>' + visagesFeuille(f, "de") + '<p class="question">Pour qui ?</p>' + visagesFeuille(f, "a", f.de) +
      voixHtml(f, D.voixFleur) + '<div class="feuille-actions">' + A.bouton("Offrir la fleur", "fleur-offrir", { classe: "principal", picto: "fleur", inactif: !f.de || !f.a }) + "</div>";
    return { titre: "Une fleur", corps: s };
  };
  ACT["fleur-offrir"] = function () {
    var f = S.feuille, r = A.emettre({ t: "fleur", de: f.de, a: f.a, voix: voixDe(f) });
    S.feuille = null;
    apresGeste(r);
  };
  F.braise = function () {
    var e = etat(), s = '<p class="question">Quel moment avez-vous partagé ?</p><div class="moments">';
    D.moments.forEach(function (m) {
      var flammes = "";
      for (var i = 0; i < m.braises; i++) flammes += Q.picto("braise");
      s += '<button type="button" class="moment-carte" data-action="braise" data-m="' + m.id + '" data-dit="' + h(m.libelle + ". " + X.maj(X.enLettres(m.braises, "braise")) + ".") + '">' +
        Q.picto(m.picto) + '<span class="moment-nom">' + h(m.libelle) + '</span><span class="moment-braises">' + flammes + "</span></button>";
    });
    s += '</div><p class="aide">Le Feu a ' + h(X.enLettres(e.matieres.braises, "braise")) + ". Trois braises au plus par jour ; au-delà de vingt, elles deviennent des lanternes.</p>";
    return { titre: "Le Feu", corps: s };
  };
  ACT.braise = function (el) {
    var r = A.emettre({ t: "braise", m: el.getAttribute("data-m") });
    S.feuille = null;
    apresGeste(r);
  };
  F.reparation = function (f) {
    return { titre: "Réparer", corps: '<p class="phrase-vallee">Touchez vos deux visages.</p>' + visagesFeuille(f, "h") +
      '<p class="aide">Une réparation est un acte : on refait, on aide, on dit. Une pierre par jour au plus ; la réparation compte quand même.</p>' };
  };
  F.grain = function (f) {
    var s = '<p class="phrase-vallee">' + h(X.phrases["grain_fait_" + f.grain]) + "</p>" +
      '<p class="aide">La Vallée passe au grain ' + h(X.grains[f.grain]) + ". Elle s'efface un peu : c'est prévu depuis le premier jour.</p>" +
      '<div class="feuille-actions">' + A.bouton("D'accord", "fermer-feuille", { classe: "principal", data: { auto: "1" } }) + "</div>";
    return { titre: "Un passage", corps: s, classe: "feuille-grain" };
  };

  /* — le sablier d'écran (trente minutes ; trente secondes ici) — */
  ACT.sablier = function () { S.feuille = { type: "sablier", h: null, parti: false, vide: false }; A.rendre(); };
  F.sablier = function (f) {
    var e = etat(), s = "";
    if (!f.h) {
      s += '<p class="question">Le sablier de qui ?</p><div class="visages-rang">';
      M.duJour(e).forEach(function (hab) { s += A.visage(hab, "sablier-partir", { classe: "moyen" }); });
      s += "</div>";
    } else {
      s += '<div class="sablier' + (f.vide ? " est-vide" : " coule") + '">' + svg('<g fill="none" stroke="#3A332B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M22 10c0 30 28 34 28 50c0 16-28 20-28 50M78 10c0 30-28 34-28 50c0 16 28 20 28 50" fill="#FBF7EE"/>' +
        '<rect class="sable-haut" x="24" y="14" width="52" height="42" fill="#F2B24A" stroke="none" clip-path="url(#sab-h)"/>' +
        '<rect class="sable-bas" x="24" y="64" width="52" height="44" fill="#F2B24A" stroke="none" clip-path="url(#sab-b)"/>' +
        '<path d="M22 10c0 30 28 34 28 50c0 16-28 20-28 50M78 10c0 30-28 34-28 50c0 16 28 20 28 50"/><path d="M14 10h72M14 110h72"/></g>' +
        '<defs><clipPath id="sab-h"><path d="M24 14h52c-2 26-26 30-26 46c0-16-24-20-26-46z"/></clipPath><clipPath id="sab-b"><path d="M50 62c0 16 24 20 26 46H24c2-26 26-30 26-46z"/></clipPath></defs>', "0 0 100 120", "sablier-dessin") + "</div>";
      s += '<p class="phrase-vallee" aria-live="polite">' + h(f.vide ? "Le sablier de " + prenom(f.h) + " est vide." : "Le sablier de " + prenom(f.h) + " coule.") + "</p>" +
        A.simule("trente minutes dans l'application — accéléré pour la démonstration : trente secondes");
    }
    return { titre: "Le sablier", corps: s, classe: "feuille-sablier" };
  };
  ACT["sablier-partir"] = function (el) {
    var f = S.feuille;
    f.h = el.getAttribute("data-h"); f.parti = true;
    A.minuterie("sablier", 30000, function () {
      if (S.feuille && S.feuille.type === "sablier") { S.feuille.vide = true; A.constater("Le sablier de " + prenom(S.feuille.h) + " est vide."); A.rendre(); }
    });
    A.rendre();
  };

  /* ------------------------------------------------------------------ */
  /* Le Chantier                                                         */
  /* ------------------------------------------------------------------ */
  function phraseChantier(etc) {
    var e = etat();
    if (etc.etat === "aucun") return A.ui().grain === "saison" ? "On ne compte plus. Le dernier chantier était un vrai." : X.phrases.pas_de_chantier;
    if (etc.etat === "reel") return X.phrases.chantier_reel;
    var o = D.ouvragesParId[etc.ouvrage];
    if (etc.etat === "pret") return "Tout est là. On inaugure à la Veillée.";
    if (etc.etat === "manque_braises") return "Il manque du temps ensemble : " + X.pluriel(etc.braises.manque, "braise") + ".";
    var m = [];
    if (etc.buches.manque) m.push(X.pluriel(etc.buches.manque, "bûche"));
    if (etc.pierres.manque) m.push(X.pluriel(etc.pierres.manque, "pierre"));
    return (etc.buches.manque ? "" : "Le bois " + o.de + " est complet. ") + "Il manque " + m.join(" et ") + ".";
  }
  A.phraseChantier = phraseChantier;
  function jauge(picto, nom, q, chiffres) {
    var part = q.cout ? Math.min(1, q.a / q.cout) : 1;
    return '<div class="jauge" data-dit="' + h(X.maj(nom) + " : " + Math.min(q.a, q.cout) + " sur " + q.cout + ".") + '">' + Q.picto(picto) +
      '<div class="jauge-barre" role="img" aria-label="' + h(nom + " : " + q.a + " sur " + q.cout) + '"><i style="width:' + Math.round(part * 100) + '%"></i></div>' +
      (chiffres ? '<b class="jauge-chiffre">' + Math.min(q.a, q.cout) + " / " + q.cout + "</b>" : "") + "</div>";
  }
  A.jauges = function (etc, chiffres) {
    return '<div class="jauges">' + jauge("buche", "bûches", etc.buches, chiffres) + jauge("pierre", "pierres", etc.pierres, chiffres) + jauge("braise", "braises", etc.braises, chiffres) + "</div>";
  };
  A.figureChantier = function (etc, id) {
    if (etc.etat === "aucun" || etc.etat === "reel") {
      return svg('<g transform="translate(0 0) scale(2.2)">' + G.trait(G.p("M-30 8L26 12L34-12L-22-16Z", null, 'stroke-width="1" stroke-dasharray="5 3" stroke="#8C6A3F"') +
        G.p("M-30 8v-13M26 12v-13M34-12v-12M-22-16v-12", null, 'stroke-width="2.6" stroke="#8A5A2B"'), 1.2) + "</g>", "-90 -80 180 120", "figure-chantier");
    }
    var part = etc.buches.cout ? etc.buches.a / etc.buches.cout : 1, ef = C.echafaudage(etc.ouvrage, part, etc.etat === "pret", id || "ch");
    return svg(ef.svg, (-ef.demi - 6) + " " + (-ef.haut - 4) + " " + (2 * ef.demi + 12) + " " + (ef.haut + 20), "figure-chantier");
  };
  function aSigner(bati) { return bati.signatures.filter(function (x) { return x.valeur === null; }); }
  A.ecrans.chantier = function () {
    var e = etat(), ui = A.ui(), etc = M.etatChantier(e), phrase = phraseChantier(etc);
    var s = '<section class="chantier">' + A.entete("Le Chantier", phrase) + '<div class="chantier-grille"><div class="chantier-ouvrage carte-papier">';
    if (etc.etat === "aucun") {
      s += A.figureChantier(etc) + (ui.grain === "saison" ? '<p class="nom-main">Plus de chantier sur l\'écran</p><p class="aide">Le prochain se décide à table, et se bâtit pour de vrai.</p>' :
        '<p class="nom-main">Pas de chantier</p><p class="aide">On choisit le prochain à la Veillée.</p>');
    } else if (etc.etat === "reel") {
      var o = D.ouvragesParId[etc.ouvrage];
      s += A.figureChantier(etc) + '<p class="nom-main">' + h(o.nom) + ' — un vrai</p><ul class="etapes">';
      e.chantier.etapes.forEach(function (x, i) {
        s += '<li><button type="button" class="etape' + (x.fait ? " est-faite" : "") + '" data-action="etape" data-i="' + i + '" aria-pressed="' + (x.fait ? "true" : "false") + '">' + Q.picto(x.fait ? "coche" : "plus") + "<span>" + h(x.texte) + "</span></button></li>";
      });
      s += "</ul>" + A.simule("le chantier réel se fait dehors ; ici, quatre étapes cochées à la main") +
        '<div class="feuille-actions">' + A.bouton("Il est bâti : l'inaugurer", "reel-ouvrir", { classe: "principal" }) + "</div>";
    } else {
      var o2 = D.ouvragesParId[etc.ouvrage];
      s += '<div data-dit="' + h("Le chantier : " + o2.le + ".") + '">' + A.figureChantier(etc) + '</div><p class="nom-main">' + h(o2.nom) + "</p>" + A.jauges(etc, ui.chiffres) +
        (o2.echo ? '<p class="aide">Dans la vraie vie, pourquoi pas : ' + h(o2.echo) + ".</p>" : "");
    }
    s += '</div><div class="chantier-droite"><div class="tour carte-papier" data-dit="' + h(X.phrases.tour) + '"><h2>Le tour de signature</h2><div class="tour-rang">';
    e.tour.ordre.forEach(function (id, i) {
      var prochain = i === e.tour.prochain;
      s += '<span class="tour-place' + (prochain ? " est-prochain" : "") + '">' + A.med(A.hab(id)) + (prochain ? '<span class="tour-plume">' + Q.picto("plume") + "</span>" : "") +
        '<span class="prenom">' + h(prenom(id)) + "</span></span>";
    });
    s += "</div>";
    if (e.chantier && !e.chantier.reel) {
      s += '<ul class="attribution">';
      M.attributionPrevue(e).forEach(function (x) {
        s += "<li><span>" + h(X.maj(D.choix[x.choix].nom.replace(/^l'|^le |^la /, ""))) + '</span><b class="prenom">' + h(prenom(x.habitant)) + "</b></li>";
      });
      s += "</ul>";
    }
    s += '<p class="aide">' + h(X.phrases.tour) + "</p></div>";
    /* zones à nommer */
    ["rive", "colline"].forEach(function (z) {
      var zone = e.zones[z];
      if (zone.ouverte && !zone.nom && ui.saisie) {
        s += '<div class="carte-papier zone-a-nommer"><p class="phrase-vallee">' + h(X.maj(X.zones[z]) + " s'ouvre. " + prenom(zone.aNommerPar) + ", comment s'appelle-t-elle ?") + "</p>" +
          A.bouton("Lui donner un nom", "zone-ouvrir", { data: { z: z }, classe: "principal" }) + "</div>";
      }
    });
    s += '<div class="batis carte-papier"><h2>Les ouvrages bâtis</h2>';
    if (!e.ouvrages.length) s += '<p class="aide">Rien encore. Le premier se bâtit en ce moment.</p>';
    else {
      s += '<div class="batis-rang" data-defile="batis">';
      e.ouvrages.forEach(function (b) {
        var nom = X.nomOuvrage(b), attente = aSigner(b);
        s += '<button type="button" class="bati" data-action="cartel" data-id="' + b.id + '" data-cle="bati-' + b.id + '" data-dit="' + h(C.ditOuvrage(e, b)) + '">' +
          G.vignette(b.ouvrage, choixDe(b)) + '<span class="nom-main' + (nom ? "" : " sans-nom") + '">' + h(nom || "sans nom") + "</span>" +
          (attente.length ? '<span class="a-signer">' + Q.picto("plume") + "à signer</span>" : "") + "</button>";
      });
      s += "</div>";
      var gardes = [];
      e.ouvrages.forEach(function (b) { aSigner(b).forEach(function (x) { if (x.habitant && gardes.indexOf(x.habitant) < 0) gardes.push(x.habitant); }); });
      gardes.forEach(function (id) { s += '<p class="aide">Le tour de ' + h(prenom(id)) + " est gardé.</p>"; });
    }
    return s + "</div></div></div></section>";
  };
  function choixDe(b) {
    var c = {};
    b.signatures.forEach(function (x) { c[x.choix] = x.valeur; });
    return { forme: c.forme, couleur: c.couleur, detail: c.detail, plantation: c.plantation, enseigne: c.enseigne };
  }
  A.choixDe = choixDe;
  function batiDe(id) {
    var b = null;
    etat().ouvrages.forEach(function (x) { if (x.id === id) b = x; });
    return b;
  }
  ACT.cartel = function (el) { S.feuille = { type: "cartel", o: el.getAttribute("data-id") }; A.rendre(); };
  ACT.etape = function (el) {
    var i = parseInt(el.getAttribute("data-i"), 10), c = etat().chantier;
    A.emettre({ t: "etape", i: i, fait: !c.etapes[i].fait }, { muet: true });
    A.rendre();
  };
  F.cartel = function (f) {
    var e = etat(), b = batiDe(f.o);
    if (!b) return null;
    var o = D.ouvragesParId[b.ouvrage], nom = X.nomOuvrage(b), ui = A.ui();
    var s = '<div class="cartel-dessin">' + G.vignette(b.ouvrage, choixDe(b)) + '</div><p class="cartel-nom nom-main' + (nom ? "" : " sans-nom") + '">' + h(nom || "sans nom") + "</p>" +
      '<p class="cartel-date">' + h(o.nom + ", inauguré" + (o.le.indexOf("la ") === 0 ? "e" : "") + " le " + X.dateAn(b.inaugureLe) + ".") +
      (b.fete && D.fetesParId[b.fete] ? " " + h("La fête : " + D.fetesParId[b.fete].court + ".") : "") + "</p>";
    if (b.reel) {
      s += '<ul class="signatures">';
      (b.gestes || []).forEach(function (x) { s += "<li>" + A.med(A.hab(x.h)) + "<span>" + h(prenom(x.h) + " " + x.geste + ".") + "</span></li>"; });
      s += "</ul>" + '<p class="aide">Un vrai, bâti dehors. Personne n\'a signé : tout le monde y a mis la main.</p>';
    } else {
      s += '<ul class="signatures">';
      b.signatures.forEach(function (x) {
        var val = X.nomValeur(x.choix, x.valeur, b.ouvrage);
        s += "<li>" + A.med(A.hab(x.habitant)) + "<span>" + h(X.maj(D.choix[x.choix].nom) + ", c'est " + prenom(x.habitant) + (val ? " : " + val + "." : ".")) + "</span>" +
          (x.valeur === null ? (ui.saisie ? A.bouton("Signer", "signer-ouvrir", { data: { o: b.id, choix: x.choix }, classe: "principal petit", picto: "plume" }) : "") : "") + "</li>";
      });
      s += "</ul>";
      var att = aSigner(b);
      if (att.length) s += '<p class="aide">Le tour de ' + h(X.prenoms(e, att.map(function (x) { return x.habitant; }).filter(function (v, i, a) { return a.indexOf(v) === i; }))) + " est gardé.</p>";
    }
    return { titre: o.nom, corps: s, classe: "feuille-cartel" };
  };

  /* — sélecteurs de signature (feuille du Chantier et temps 5 c de la Veillée) — */
  var QUESTIONS = { emplacement: "où la poses-tu ?", forme: "quelle forme ?", couleur: "quelle couleur ?", detail: "quel détail ?", plantation: "que plante-t-on au pied ?", enseigne: "quelle enseigne ?", nom: "quel nom ?" };
  A.questionSignature = function (b, x) {
    var o = D.ouvragesParId[b.ouvrage], q = QUESTIONS[x.choix];
    if (x.choix === "emplacement" && o.le.indexOf("la ") !== 0 && o.le.indexOf("l'") !== 0) q = "où le poses-tu ?";
    return prenom(x.habitant) + ", " + q;
  };
  A.selecteur = function (b, choix, f) {
    var e = etat(), o = D.ouvragesParId[b.ouvrage], c = choixDe(b), s = "";
    function option(id, nom, dessin) {
      return '<button type="button" class="option' + (f.valeur === id ? " est-choisie" : "") + '" data-action="option" data-valeur="' + h(id) + '" aria-pressed="' + (f.valeur === id ? "true" : "false") + '" data-dit="' + h(X.maj(nom) + ".") + '">' +
        dessin + '<span class="option-nom">' + h(X.maj(nom)) + "</span></button>";
    }
    if (choix === "emplacement") {
      var libres = M.emplacementsLibres(e, o.id);
      s += '<div class="selecteur-carte">' + C.dessiner(e, { id: "s", emplacements: { libres: libres, choisi: f.valeur }, sansVoile: true, titre: "La carte : les emplacements libres" }) + '</div><div class="options options-lieux">';
      libres.forEach(function (id) { s += option(id, T.nomsEmplacements[id], ""); });
      s += "</div>";
      if (!libres.length) s += '<p class="aide">Aucun emplacement libre pour cet ouvrage en ce moment.</p>';
    } else if (choix === "forme") {
      s += '<div class="options options-formes">';
      o.formes.forEach(function (x) { s += option(x.id, x.nom, G.vignette(o.id, { forme: x.id, couleur: c.couleur, detail: c.detail })); });
      s += "</div>";
    } else if (choix === "couleur") {
      s += '<div class="options options-formes">';
      D.couleurs.forEach(function (x) { s += option(x.id, x.nom, G.vignette(o.id, { forme: c.forme, couleur: x.id })); });
      s += "</div>";
    } else if (choix === "nom") {
      s += '<label class="champ champ-nom"><span>Le nom (vingt-quatre lettres au plus)</span><input type="text" maxlength="24" data-saisie="valeur" data-auto="1" value="' + h(f.valeur || "") + '"></label>' +
        A.simule("nom dit au micro dans l'application — simulé dans ce démonstrateur : on l'écrit");
    } else {
      s += '<div class="options options-details">';
      D.valeursChoix[choix].forEach(function (x) {
        var d = choix === "detail" ? svg('<g transform="translate(0 0)">' + G.detail(x.id) + "</g>", "-22 -34 44 40") :
          (choix === "plantation" ? svg(G.plantation(x.id), "-22 -44 44 48") : svg('<g transform="scale(2.2)">' + G.enseigne(x.id) + "</g>", "-22 -22 44 44"));
        s += option(x.id, x.nom, d);
      });
      s += "</div>";
    }
    return s;
  };
  ACT.option = function (el) {
    var cible = S.feuille && (S.feuille.type === "signer") ? S.feuille : S.v;
    cible.valeur = el.getAttribute("data-valeur");
    A.rendre();
  };
  ACT.emplacement = function (el) {
    var cible = S.feuille && (S.feuille.type === "signer") ? S.feuille : S.v;
    cible.valeur = el.getAttribute("data-id");
    A.rendre();
  };
  ACT["signer-ouvrir"] = function (el) { S.feuille = { type: "signer", o: el.getAttribute("data-o"), choix: el.getAttribute("data-choix"), valeur: null }; A.rendre(); };
  F.signer = function (f) {
    var b = batiDe(f.o);
    if (!b) return null;
    var x = null;
    b.signatures.forEach(function (q) { if (q.choix === f.choix) x = q; });
    if (!x || x.valeur !== null) return null;
    var s = '<p class="phrase-vallee">' + h(A.questionSignature(b, x)) + "</p>" + A.selecteur(b, f.choix, f) +
      '<div class="feuille-actions">' + A.bouton("C'est signé", "signer", { classe: "principal", picto: "plume", inactif: !f.valeur && f.choix !== "nom" }) + A.bouton("Plus tard", "fermer-feuille") + "</div>";
    return { titre: D.ouvragesParId[b.ouvrage].nom, corps: s, classe: f.choix === "emplacement" ? "feuille-large" : "" };
  };
  ACT.signer = function () {
    var f = S.feuille, b = batiDe(f.o);
    var r = A.emettre({ t: "signer", o: b.ouvrage, choix: f.choix, valeur: f.valeur });
    if (r.ok) S.feuille = { type: "cartel", o: f.o };
    else f.erreur = X.refus(r.refus);
    A.rendre();
  };
  ACT["zone-ouvrir"] = function (el) { S.feuille = { type: "zone", z: el.getAttribute("data-z"), valeur: "" }; A.rendre(); };
  F.zone = function (f) {
    var z = etat().zones[f.z];
    if (!z || z.nom) return null;
    return { titre: X.maj(X.zones[f.z]), corps: '<p class="phrase-vallee">' + h(X.maj(X.zones[f.z]) + " s'ouvre. " + prenom(z.aNommerPar) + ", comment s'appelle-t-elle ?") + "</p>" +
      '<label class="champ champ-nom"><span>Son nom (vingt-huit lettres au plus)</span><input type="text" maxlength="28" data-saisie="valeur" data-auto="1" value="' + h(f.valeur || "") + '"></label>' +
      '<div class="feuille-actions">' + A.bouton("C'est son nom", "zone-nommer", { classe: "principal" }) + "</div>" };
  };
  ACT["zone-nommer"] = function () {
    var f = S.feuille, r = A.emettre({ t: "zone_nommer", z: f.z, nom: f.valeur });
    if (r.ok) { S.feuille = null; A.constater(X.maj(X.zones[f.z]) + " s'appelle « " + etat().zones[f.z].nom + " »."); }
    A.rendre();
  };
  ACT["reel-ouvrir"] = function () {
    var c = etat().chantier;
    S.feuille = { type: "reel", valeur: "", forme: D.ouvragesParId[c.ouvrage].formes[0].id };
    A.rendre();
  };
  F.reel = function (f) {
    var c = etat().chantier;
    if (!c || !c.reel) return null;
    var o = D.ouvragesParId[c.ouvrage], s = '<p class="phrase-vallee">Il est bâti, pour de vrai. Quel nom lui donne-t-on ?</p>' +
      '<label class="champ champ-nom"><span>Son nom</span><input type="text" maxlength="24" data-saisie="valeur" data-auto="1" value="' + h(f.valeur || "") + '"></label><div class="options options-formes">';
    o.formes.forEach(function (x) {
      s += '<button type="button" class="option' + (f.forme === x.id ? " est-choisie" : "") + '" data-action="reel-forme" data-valeur="' + x.id + '" aria-pressed="' + (f.forme === x.id) + '">' + G.vignette(o.id, { forme: x.id }) + '<span class="option-nom">' + h(X.maj(x.nom)) + "</span></button>";
    });
    s += '</div><div class="feuille-actions">' + A.bouton("L'inaugurer", "reel-inaugurer", { classe: "principal" }) + "</div>";
    return { titre: o.nom, corps: s };
  };
  ACT["reel-forme"] = function (el) { S.feuille.forme = el.getAttribute("data-valeur"); A.rendre(); };
  ACT["reel-inaugurer"] = function () {
    var f = S.feuille, e = etat(), c = e.chantier;
    var r = A.emettre({ t: "reel_inaugurer", o: c.ouvrage, nom: f.valeur, forme: f.forme, fete: e.reglages.fetes.ouvrage[0], gestes: [] });
    if (r.ok) S.feuille = null;
    A.rendre();
  };

  /* ------------------------------------------------------------------ */
  /* Le Carnet d'habitant                                                */
  /* ------------------------------------------------------------------ */
  ACT["carnet-ouvrir"] = function (el) { S.carnet = el.getAttribute("data-h"); A.rendre(); };
  A.ecrans.carnet = function () {
    var e = etat(), ui = A.ui(), res = M.residents(e);
    if (!M.habitant(e, S.carnet) || M.habitant(e, S.carnet).invite) S.carnet = res[0].id;
    var hab = M.habitant(e, S.carnet), id = hab.id;
    var s = '<section class="carnet">' + A.entete("Le Carnet", "") + '<div class="carnet-choix" role="group" aria-label="Choisir un carnet">';
    res.forEach(function (x) {
      s += A.visage(x, "carnet-ouvrir", { classe: x.id === id ? "est-ouvert" : "petit", choisi: x.id === id, dit: "Le carnet de " + x.prenom + ".", data: { cle: "carnet-" + x.id } });
    });
    s += '</div><div class="carnet-pages"><div class="carnet-colonne">';
    /* sa pousse */
    var p = e.pousses[id];
    s += '<div class="carte-papier carnet-pousse"><h2>Sa pousse</h2>';
    if (p) {
      var stade = Math.min(3, Math.floor(4 * p.gouttes / p.seuil)), bu = M.aBuAujourdhui(e, id), gouttes = "";
      for (var i = 0; i < p.seuil; i++) gouttes += '<span class="goutte' + (i < p.gouttes ? " est-pleine" : "") + '">' + Q.picto("goutte") + "</span>";
      s += '<div class="pousse-rang">' + svg(pousseTrace(stade), "0 0 60 70", "pousse-grande") + '<div><p class="nom-main">' + h(X.habitude(p)) + "</p>" +
        '<div class="gouttes" role="img" aria-label="' + h(X.enLettres(p.gouttes, "goutte", null, true) + " sur " + X.lettres(p.seuil)) + '" data-dit="' + h(X.maj(X.enLettres(p.gouttes, "goutte", null, true)) + " sur " + X.lettres(p.seuil) + ".") + '">' + gouttes + "</div>" +
        '<p class="aide">Depuis le ' + h(X.dateCourte(p.depuis)) + "." + (p.gouttes >= p.seuil ? " On en parle à la Veillée." : "") + "</p>" +
        (ui.goutteDuJour ? A.bouton(bu ? "Elle a bu aujourd'hui" : "Une goutte aujourd'hui", "goutte", { data: { h: id }, picto: "goutte", inactif: bu }) :
          (ui.gouttesVeillee ? '<p class="aide">Les gouttes se comptent à la Veillée.</p>' : "")) + "</div></div>";
    } else {
      s += '<p class="vide">Pas de pousse en ce moment.</p>' + (e.veillee.enCours ? A.bouton("Choisir une habitude", "aller", { data: { ecran: "veillee" } }) : '<p class="aide">On choisit son habitude à la Veillée.</p>');
    }
    s += "</div>";
    /* ses arbres */
    var saison = M.saison(e.date);
    s += '<div class="carte-papier carnet-arbres" data-saison="' + saison + '"><h2>Ses arbres</h2>';
    var arbres = e.arbres.filter(function (a) { return a.habitant === id; });
    if (!arbres.length) s += '<p class="vide">Pas encore d\'arbre.</p>';
    else {
      s += '<ul class="rang-objets">';
      arbres.forEach(function (a) {
        s += '<li data-dit="' + h(C.ditArbre(e, a)) + '">' + svg(G.arbre(a, hab, saison), "-24 -62 48 66", "objet-dessin carte") + '<span class="objet-nom">' + h(X.habitude(a)) + '</span><span class="objet-date">' + h(X.dateCourte(a.planteLe)) + "</span></li>";
      });
      s += "</ul>";
    }
    s += "</div>";
    /* ses cairns */
    s += '<div class="carte-papier carnet-cairns"><h2>Ses cairns</h2>';
    var cairns = e.cairns.filter(function (k) { return k.habitant === id; });
    if (!cairns.length) s += '<p class="vide">Pas encore de cairn.</p>';
    else {
      s += '<ul class="rang-objets">';
      cairns.forEach(function (k) {
        var enAttente = k.x === null || k.x === undefined;
        s += '<li data-dit="' + h(C.ditCairn(e, k)) + '">' + svg(G.cairn(hab, (k.montrePar || []).map(A.hab)), "-18 -54 40 60", "objet-dessin") +
          '<span class="objet-nom">' + h(k.libelle || X.savoir(k.savoir)) + '</span><span class="objet-date">' + h(X.dateCourte(k.date)) +
          (k.montrePar && k.montrePar.length ? ", montré par " + h(X.prenoms(e, k.montrePar)) : "") + "</span>" +
          (enAttente && ui.saisie ? A.bouton("Le poser sur la carte", "cairn-prendre", { data: { id: k.id }, classe: "petit" }) : "") + "</li>";
      });
      s += "</ul>";
    }
    s += '</div></div><div class="carnet-colonne"><div class="carte-papier carnet-savoirs"><h2>Ses savoir-faire <span class="tacheron">' + Q.picto("etoile") + "</span></h2>" +
      '<div class="tuiles">';
    D.savoirs.forEach(function (sid) {
      var g = D.coupsParId[sid], c = (e.savoirs[id] || {})[sid], et = c ? c.etat : "rien";
      var dit = g.libelle + " : " + (et === "seul" ? "tout seul" + (c.depuis ? ", depuis le " + X.dateCourte(c.depuis) : "") : (et === "avec" ? "avec " + X.prenoms(e, c.montrePar) : "pas encore")) + ".";
      var marques = "";
      if (c && c.montrePar && c.montrePar.length) c.montrePar.slice(0, 2).forEach(function (m) { marques += A.med(A.hab(m), null, "mini"); });
      s += '<button type="button" class="tuile tuile-' + et + '" data-action="tuile" data-s="' + sid + '" data-cle="tuile-' + sid + '" data-dit="' + h(dit) + '" aria-label="' + h(dit) + '">' + Q.picto(g.picto) +
        (marques ? '<span class="tuile-marques">' + marques + "</span>" : "") + (et === "seul" ? '<span class="tuile-cairn">' + Q.picto("cairn") + "</span>" : "") + "</button>";
    });
    s += '</div><p class="aide legende-tuiles"><span class="tuile-ex tuile-rien"></span>pas encore <span class="tuile-ex tuile-avec"></span>avec quelqu\'un <span class="tuile-ex tuile-seul"></span>tout seul</p></div></div></div></section>';
    return s;
  };
  ACT.tuile = function (el) {
    if (!A.ui().premiereFois) return A.dire(el);
    S.feuille = { type: "savoir", h: S.carnet, s: el.getAttribute("data-s"), avec: false };
    A.rendre();
  };
  F.savoir = function (f) {
    var e = etat(), g = D.coupsParId[f.s], c = (e.savoirs[f.h] || {})[f.s];
    var s = '<div class="savoir-tete">' + Q.picto(g.picto) + A.med(A.hab(f.h)) + "</div>";
    if (c && c.etat === "seul") {
      s += '<p class="phrase-vallee">' + h(prenom(f.h) + " le fait tout seul" + (c.depuis ? ", depuis le " + X.dateCourte(c.depuis) : "") + ".") + "</p>" +
        (c.montrePar.length ? '<p class="aide">Montré par ' + h(X.prenoms(e, c.montrePar)) + ".</p>" : "");
      return { titre: g.libelle, corps: s };
    }
    var sachants = M.duJour(e).filter(function (x) { return x.id !== f.h && e.savoirs[x.id] && e.savoirs[x.id][f.s] && e.savoirs[x.id][f.s].etat === "seul"; });
    if (f.avec) {
      s += '<p class="question">Avec qui ?</p><div class="visages-rang">';
      sachants.forEach(function (x) { s += A.visage(x, "savoir-avec", { classe: "moyen" }); });
      s += "</div>";
    } else {
      s += '<div class="feuille-actions colonne">' + (sachants.length ? A.bouton("Je l'ai fait avec quelqu'un", "savoir-avec-qui") : "") +
        A.bouton("Je l'ai fait tout seul", "savoir-seul", { classe: "principal" }) + "</div>" +
        (c && c.etat === "avec" ? '<p class="aide">Déjà fait avec ' + h(X.prenoms(e, c.montrePar)) + ".</p>" : "") +
        (sachants.length ? "" : '<p class="aide">Personne ici ne le fait encore tout seul.</p>');
    }
    return { titre: g.libelle, corps: s };
  };
  ACT["savoir-avec-qui"] = function () { S.feuille.avec = true; A.rendre(); };
  ACT["savoir-avec"] = function (el) {
    var f = S.feuille, r = A.emettre({ t: "premiere_fois", h: f.h, s: f.s, avec: [el.getAttribute("data-h")] });
    S.feuille = null; S.cairnAttend = null;
    A.rendre();
    return r;
  };
  ACT["savoir-seul"] = function () {
    var f = S.feuille, r = A.emettre({ t: "premiere_fois", h: f.h, s: f.s, avec: [] });
    S.feuille = null;
    if (r.ok && S.cairnAttend) { S.poser = { c: S.cairnAttend }; S.cairnAttend = null; return A.aller("vallee"); }
    A.rendre();
  };

  /* ------------------------------------------------------------------ */
  /* Le Journal et l'Album                                               */
  /* ------------------------------------------------------------------ */
  var RETIRABLES = { coup: 1, vu: 1, brassee: 1, fleur: 1, goutte: 1, braise: 1, reparation: 1, premiere_fois: 1 };
  function pictoLigne(l) {
    var d = l.donnees;
    switch (l.type) {
      case "coup": return D.coupsParId[d.g].picto;
      case "recolte": return d.g ? D.coupsParId[d.g].picto : "brassee";
      case "vu": return "oeil";
      case "brassee": return "brassee";
      case "fleur": return "fleur";
      case "goutte": return "goutte";
      case "braise": return D.momentsParId[d.m].picto;
      case "reparation": return "reparation";
      case "premiere_fois": return D.coupsParId[d.s].picto;
      case "toutes_mains": return "ete";
      case "pause": return "lune";
      case "signer": return "plume";
      case "zone_nommer": return "plume";
      case "page_mois": return "page";
      case "installation": return "vallee";
      case "reel_inaugurer": return "chantier";
      case "ellipse": return "sablier";
      default: return "veillee";
    }
  }
  function visagesLigne(l) {
    var d = l.donnees, ids = [];
    if (Array.isArray(d.h)) ids = d.h; else if (typeof d.h === "string") ids = [d.h];
    if (l.type === "fleur") ids = [d.de, d.a];
    return ids.map(function (id) { return A.med(A.hab(id), null, "mini"); }).join("");
  }
  function journalHtml() {
    var e = etat(), ui = A.ui(), semaineDepuis = null;
    M.datesGrains(e).forEach(function (g) { if (g.vers === "semaine" && g.fait) semaineDepuis = g.date; });
    var groupes = [], parCle = {}, lundi = M.lundiDe(e.date);
    e.journal.forEach(function (l) {
      var cle = semaineDepuis && l.date >= semaineDepuis ? "s" + M.lundiDe(l.date) : "j" + l.date;
      if (!parCle[cle]) { parCle[cle] = { cle: cle, date: cle.slice(1), semaine: cle.charAt(0) === "s", lignes: [] }; groupes.push(parCle[cle]); }
      parCle[cle].lignes.push(l);
    });
    groupes.reverse();
    var s = "";
    if (!M.lignesDuJour(e).length && ui.saisie) s += '<p class="vide">Rien encore aujourd\'hui.</p>';
    groupes.slice(0, 60).forEach(function (gr) {
      var tot = { buches: 0, pierres: 0, braises: 0 }, lignes = "", veillees = {}, ordreV = [];
      gr.lignes.forEach(function (l) {
        if (!l.annule) { tot.buches += l.gain.buches || 0; tot.pierres += l.gain.pierres || 0; tot.braises += l.gain.braises || 0; }
        if (l.v || l.type === "veillee_ouvrir" || l.type === "feu") {
          if (!veillees[l.date]) { veillees[l.date] = []; ordreV.push(l.date); }
          veillees[l.date].push(l);
          return;
        }
        var phrase = X.ligne(e, l);
        if (!phrase) return;
        var voix = l.donnees.voix, retirable = RETIRABLES[l.type] && !l.annule && l.date >= lundi && ui.saisie;
        lignes += '<li class="ligne' + (l.annule ? " est-retiree" : "") + '"><span class="ligne-visages">' + visagesLigne(l) + '</span><span class="ligne-picto">' + Q.picto(pictoLigne(l)) + "</span>" +
          '<span class="ligne-phrase"' + (voix ? ' data-action="bulle" tabindex="0" role="button" data-dit="' + h(phrase) + '" data-voix="' + h(voix) + '"' : "") + ">" + h(phrase) +
          (voix ? ' <span class="ligne-voix">' + Q.picto("voix") + "</span>" : "") + (l.annule ? ' <span class="aide">(retirée)</span>' : "") + "</span>" + (l.annule ? "" : A.gains(l.gain)) +
          (retirable ? '<button type="button" class="ligne-plus" data-action="ligne-retirer" data-j="' + l.id + '" aria-label="Retirer cette ligne">…</button>' : "") + "</li>";
      });
      ordreV.forEach(function (d) {
        var gain = { buches: 0, pierres: 0, braises: 0 };
        veillees[d].forEach(function (l) { gain.buches += l.gain.buches || 0; gain.pierres += l.gain.pierres || 0; gain.braises += l.gain.braises || 0; });
        lignes += '<li class="ligne ligne-veillee"><span class="ligne-visages"></span><span class="ligne-picto">' + Q.picto("veillee") + '</span><span class="ligne-phrase">' + h(X.veillee(e, veillees[d])) + "</span>" + A.gains(gain) + "</li>";
      });
      if (!lignes) return;
      var totaux = [];
      if (tot.buches) totaux.push(X.pluriel(tot.buches, "bûche"));
      if (tot.pierres) totaux.push(X.pluriel(tot.pierres, "pierre"));
      if (tot.braises) totaux.push(X.pluriel(tot.braises, "braise"));
      s += '<article class="jour"><h2>' + h(gr.semaine ? "Semaine du " + X.dateCourte(gr.date) : X.maj(X.dateLongue(gr.date))) + (totaux.length ? " — " + h(totaux.join(", ")) : "") + '</h2><ul class="lignes">' + lignes + "</ul></article>";
    });
    return s;
  }
  ACT["ligne-retirer"] = function (el) { S.feuille = { type: "retirer", j: el.getAttribute("data-j") }; A.rendre(); };
  F.retirer = function (f) {
    var l = null;
    etat().journal.forEach(function (x) { if (x.id === f.j) l = x; });
    if (!l) return null;
    return { titre: "Retirer cette ligne ?", corps: '<p class="citation">' + h(X.ligne(etat(), l)) + '</p><p class="phrase-vallee">Une bûche qui n\'existe pas ne tient pas le pont.</p>' +
      '<div class="feuille-actions">' + A.bouton("Retirer", "retirer", { classe: "principal" }) + A.bouton("Laisser", "fermer-feuille") + "</div>" };
  };
  ACT.retirer = function () {
    A.emettre({ t: "annuler", j: S.feuille.j });
    S.feuille = null;
    A.rendre();
  };
  ACT.onglet = function (el) { S.onglet = el.getAttribute("data-onglet"); A.rendre(); document.getElementById("scene").scrollTop = 0; };
  ACT["album-ouvrir"] = function () { S.onglet = "album"; S.v.albumOuvert = true; A.rendre(); };
  ACT["album-fermer"] = function () { S.v.albumOuvert = false; A.rendre(); };

  function bornesPage(e, i) {
    var avant = i > 0 ? e.pages[i - 1].date : "0000-00-00";
    return function (d) { return d > avant && d <= e.pages[i].date; };
  }
  function pageSaison(e, page, i, apercu) {
    var dans = bornesPage(e, i), nomS = X.nomsSaisons[page.saison] + " " + page.annee;
    var s = '<article class="page-saison carte-papier"><h2>' + h(nomS) + "</h2>" +
      '<div class="page-carte">' + C.dessiner(e, { id: (apercu ? "p" : "a") + i, jusqua: page.date, saison: page.saison, affiche: true, titre: "La Vallée, " + nomS }) + "</div>";
    var ouvrages = e.ouvrages.filter(function (b) { return dans(b.inaugureLe); });
    s += '<div class="page-colonnes"><div><h3>Bâti cette saison</h3>';
    if (!ouvrages.length) s += '<p class="aide">Rien d\'inauguré cette saison. Le chantier passe la saison sans rien perdre.</p>';
    ouvrages.forEach(function (b) {
      var sig = [];
      b.signatures.forEach(function (x) { if (x.habitant) sig.push(D.choix[x.choix].nom + ", c'est " + prenom(x.habitant)); });
      s += '<div class="page-ouvrage">' + G.vignette(b.ouvrage, choixDe(b)) + '<p><b class="nom-main">' + h(X.nomOuvrage(b) || "sans nom") + "</b><br>" + h(X.maj(sig.join(" ; ")) + (sig.length ? "." : "Bâti pour de vrai.")) + "</p></div>";
    });
    s += "</div><div><h3>Premières fois</h3>";
    var cairns = e.cairns.filter(function (k) { return dans(k.date); });
    if (!cairns.length) s += '<p class="aide">Pas de cairn cette saison.</p>';
    else {
      s += '<ul class="page-cairns">';
      cairns.forEach(function (k) { s += "<li>" + A.med(A.hab(k.habitant), null, "mini") + "<span>" + h((k.libelle || X.savoir(k.savoir)) + ", " + X.dateCourte(k.date)) + "</span></li>"; });
      s += "</ul>";
    }
    var fleurs = e.fleurs.filter(function (f) { return dans(f.date) && f.voix; }).slice(0, 3);
    if (fleurs.length < 3) fleurs = fleurs.concat(e.fleurs.filter(function (f) { return dans(f.date) && !f.voix; }).slice(0, 3 - fleurs.length));
    s += "<h3>Trois fleurs</h3>";
    if (!fleurs.length) s += '<p class="aide">Pas de fleur cette saison.</p>';
    else {
      s += '<ul class="page-cairns">';
      fleurs.forEach(function (f) {
        s += "<li>" + A.med(A.hab(f.de), null, "mini") + '<span class="vers">' + Q.picto("droite") + "</span>" + A.med(A.hab(f.a), null, "mini") + "<span>" + h(f.voix ? "« " + f.voix + " »" : "De " + prenom(f.de) + " à " + prenom(f.a) + ".") + "</span></li>";
      });
      s += "</ul>";
    }
    s += '</div><div class="photo-simulee" role="img" aria-label="Cadre de photo vide"><span>photo — simulée</span></div></div></article>';
    return s;
  }
  function pageMois(e, pm) {
    var s = '<article class="page-mois carte-papier"><h2>' + h(X.maj(X.mois(pm.mois))) + '</h2><p class="citation">' + h(pm.texte) + "</p>";
    var ks = e.cairns.filter(function (k) { return (pm.premieres || []).indexOf(k.id) >= 0; });
    if (ks.length) {
      s += '<ul class="page-cairns">';
      ks.forEach(function (k) { s += "<li>" + A.med(A.hab(k.habitant), null, "mini") + "<span>" + h("Première fois tout seul : " + (k.libelle || X.savoir(k.savoir)).toLowerCase() + ".") + "</span></li>"; });
      s += "</ul>";
    }
    return s + "</article>";
  }
  function albumHtml(apercu) {
    var e = etat(), ui = A.ui(), s = "";
    if (!apercu && ui.grain === "saison") {
      var due = M.saisonDue(e), mois = e.date.slice(0, 7);
      if (due) {
        s += '<div class="carte-papier a-faire"><p class="phrase-vallee">' + h(X.maj(X.saisons[due.saison]) + " se termine. Voici sa page.") + "</p>" +
          A.bouton("Garder la page", "garder-page", { classe: "principal", data: { saison: due.saison } }) + "</div>";
      }
      if (!e.pagesMois.some(function (p) { return p.mois === mois; })) {
        s += '<div class="carte-papier a-faire"><p class="phrase-vallee">' + h(X.phrases.page_mois) + "</p>" +
          '<label class="champ"><span>' + h(X.maj(X.mois(mois))) + '</span><textarea maxlength="280" rows="3" data-saisie="pageMois" placeholder="Ce qu\'on a fait, ce qu\'on a appris.">' + h(S.v.pageMois || "") + "</textarea></label>" +
          '<div class="premiere-mois"><span class="aide">Une première fois tout seul ce mois-ci ?</span>' +
          '<select data-change="pm-h" aria-label="Qui"><option value="">Personne</option>' + M.residents(e).map(function (x) { return '<option value="' + x.id + '"' + (S.v.pmH === x.id ? " selected" : "") + ">" + h(x.prenom) + "</option>"; }).join("") + "</select>" +
          '<select data-change="pm-s" aria-label="Quel savoir-faire">' + D.savoirs.map(function (id) { return '<option value="' + id + '"' + (S.v.pmS === id ? " selected" : "") + ">" + h(D.coupsParId[id].libelle) + "</option>"; }).join("") + "</select></div>" +
          A.bouton("Garder la page du mois", "garder-mois", { classe: "principal" }) + "</div>";
      }
    }
    if (!e.pages.length && !e.pagesMois.length) return s + '<p class="vide">La première page viendra à la fin de la saison.</p>';
    s += '<div class="album-pages" data-defile="album">';
    e.pages.forEach(function (page, i) { s += pageSaison(e, page, i, apercu); });
    e.pagesMois.forEach(function (pm) { s += pageMois(e, pm); });
    return s + "</div>";
  }
  A.changements["pm-h"] = function (el) { S.v.pmH = el.value; };
  A.changements["pm-s"] = function (el) { S.v.pmS = el.value; };
  ACT["garder-page"] = function (el) { A.emettre({ t: "fete_saison", saison: el.getAttribute("data-saison") }); A.rendre(); };
  ACT["garder-mois"] = function () {
    var e = etat(), evt = { t: "page_mois", mois: e.date.slice(0, 7), texte: S.v.pageMois || "", premieres: [] };
    if (S.v.pmH) evt.premieres.push({ h: S.v.pmH, s: S.v.pmS || D.savoirs[0] });
    var r = A.emettre(evt);
    if (r.ok) { S.v.pageMois = ""; S.v.pmH = ""; }
    else A.constater("Écris d'abord quelques mots pour ce mois.");
    A.rendre();
  };
  ACT.imprimer = function () { S.feuille = { type: "impression" }; A.rendre(); };
  F.impression = function () {
    var e = etat();
    var s = '<p class="tampon">aperçu — l\'impression est simulée</p><div class="apercu" data-defile="apercu"><div class="a4 a3"><h3>La Vallée des ' + h(e.famille.nom) + '</h3><div class="page-carte">' +
      C.dessiner(e, { id: "i", affiche: true, titre: "L'affiche de la carte" }) + '</div><p class="aide">L\'affiche, format A3.</p></div>';
    e.pages.forEach(function (page, i) { s += '<div class="a4">' + pageSaison(e, page, i, true) + "</div>"; });
    e.pagesMois.forEach(function (pm) { s += '<div class="a4">' + pageMois(e, pm) + "</div>"; });
    return { titre: "Imprimer l'Album", corps: s + "</div>", classe: "feuille-large feuille-impression" };
  };
  A.ecrans.journal = function () {
    var e = etat(), ui = A.ui();
    if (ui.grain === "eteint" && !S.v.albumOuvert) return affiche();
    var album = S.onglet === "album" || ui.grain === "eteint";
    var s = '<section class="journal">' + A.entete(album ? "L'Album" : "Le Journal", ui.grain === "eteint" ? X.phrases.grain_fait_eteint : (album ? "Une page par saison." : S.constat && /retir/.test(S.constat) ? S.constat : "Ce qui s'est fait, jour après jour.")) +
      '<div class="onglets" role="tablist">';
    if (ui.grain !== "eteint") {
      s += '<button type="button" role="tab" class="onglet" data-action="onglet" data-onglet="journal" aria-selected="' + !album + '">' + Q.picto("journal") + "<span>Journal</span></button>" +
        '<button type="button" role="tab" class="onglet" data-action="onglet" data-onglet="album" aria-selected="' + album + '">' + Q.picto("page") + "<span>Album</span></button>";
    } else s += A.bouton("Revenir à l'affiche", "album-fermer");
    if (album) s += A.bouton("Imprimer l'Album", "imprimer", { classe: "imprimer", picto: "page" });
    s += '</div><div class="journal-corps">' + (album ? albumHtml(false) : journalHtml()) + "</div></section>";
    return s;
  };

  /* ------------------------------------------------------------------ */
  /* L'Atelier                                                           */
  /* ------------------------------------------------------------------ */
  var JOURS1 = ["L", "M", "M", "J", "V", "S", "D"];
  function pas(nom, cle, valeur, min, max, suffixe) {
    return '<div class="reglage"><span class="reglage-nom">' + h(nom) + '</span><span class="pas-a-pas">' +
      '<button type="button" data-action="regler" data-cle="' + cle + '" data-valeur="' + (valeur - 1) + '"' + (valeur <= min ? " disabled" : "") + ' aria-label="Moins">−</button>' +
      '<b aria-live="polite">' + valeur + (suffixe || "") + "</b>" +
      '<button type="button" data-action="regler" data-cle="' + cle + '" data-valeur="' + (valeur + 1) + '"' + (valeur >= max ? " disabled" : "") + ' aria-label="Plus">+</button></span></div>';
  }
  function qr(graine) {
    var s = "", x, y, g = graine * 7919 + 13;
    for (y = 0; y < 7; y++) for (x = 0; x < 7; x++) {
      g = (g * 1103515245 + 12345) >>> 0;
      var coin = (x < 2 && y < 2) || (x > 4 && y < 2) || (x < 2 && y > 4);
      if (coin || (g >> 16) % 2) s += '<rect x="' + x * 4 + '" y="' + y * 4 + '" width="4" height="4"/>';
    }
    return svg('<g fill="#3A332B">' + s + "</g>", "-1 -1 30 30", "faux-qr");
  }
  A.ecrans.atelier = function () {
    var e = etat(), ui = A.ui(), res = M.residents(e);
    var phrase = S.constat && /noté|réglé|invité|dort|réveille|Entre|moins|scann|étiquette/i.test(S.constat) ? S.constat : "L'Atelier s'ouvre ensemble.";
    var s = '<section class="atelier">' + A.entete("L'Atelier", phrase) + '<div class="atelier-sections">';
    /* habitants */
    s += '<section class="carte-papier at-accueil" id="at-habitants"><figure class="at-vignette">' +
      C.dessiner(e, { id: "at", affiche: true, sansNoms: true, titre: "La Vallée des " + e.famille.nom + ", aujourd'hui" }) +
      '<figcaption class="nom-main">' + h("La Vallée des " + e.famille.nom) + '</figcaption></figure><div class="at-accueil-texte"><h2>Les habitants</h2><div class="at-habitants">';
    res.forEach(function (x) {
      var age = M.age(x.naissance, e.date);
      s += '<div class="at-habitant">' + A.med(x, { gardien: e.gardien === x.id }) + '<p class="prenom">' + h(x.prenom) + '</p><p class="aide">' + h(x.adulte ? "adulte" : X.lettres(age) + " ans") + "<br>" + h("ruban " + X.ruban(x)) + "</p></div>";
    });
    s += "</div>" + A.simule("chacun dessine sa marque au doigt — ici, les marques sont fournies") + '<p class="aide">Ni visage ni photo : un ruban et une marque. La couleur seule ne suffit jamais.</p></div></section>';
    /* présence */
    s += '<section class="carte-papier' + (S.vue === "presence" ? " est-montree" : "") + '" id="at-presence"><h2>La présence</h2><div class="presence-cadre"><table class="presence"><thead><tr><th></th>';
    JOURS1.forEach(function (j, i) { s += '<th scope="col"><abbr title="' + X.JOURS[i] + '">' + j + "</abbr></th>"; });
    s += '<th scope="col">aujourd\'hui</th></tr></thead><tbody>';
    res.forEach(function (x) {
      s += '<tr><th scope="row">' + A.med(x, null, "mini") + "<span>" + h(x.prenom) + "</span></th>";
      for (var j = 1; j <= 7; j++) {
        var abs = e.presence.reguliere.some(function (r) { return r.habitant === x.id && r.jour === j; });
        s += '<td><button type="button" class="case' + (abs ? "" : " est-la") + '" data-action="presence" data-h="' + x.id + '" data-jour="' + j + '" data-cle="pr-' + x.id + j + '" aria-pressed="' + !abs + '" aria-label="' + h(x.prenom + ", le " + X.JOURS[j - 1] + " : " + (abs ? "absent" : "là")) + '">' + (abs ? "" : Q.picto("coche")) + "</button></td>";
      }
      var absJ = e.presence.ponctuelle.some(function (r) { return r.habitant === x.id && r.date === e.date; });
      s += '<td><button type="button" class="bouton petit' + (absJ ? " est-actif" : "") + '" data-action="absence" data-h="' + x.id + '" aria-pressed="' + absJ + '">' + (absJ ? "absent" : "là") + "</button></td></tr>";
    });
    s += '</tbody></table></div><p class="aide">Une case vide : absent ce jour-là, chaque semaine. Cela vaut à partir de demain. L\'absent ne manque à personne : le soleil des toutes mains ne l\'attend pas.</p>' +
      '<div class="at-rang"><label class="champ en-ligne"><span>Un invité aujourd\'hui</span><input type="text" maxlength="16" data-saisie="invite" value="' + h(S.v.invite || "") + '" placeholder="Son prénom"></label>' + A.bouton("L'inviter", "inviter") +
      A.bouton(e.presence.pause ? "Réveiller la Vallée" : "Mettre la Vallée en pause", "pause", { picto: "lune" }) + "</div></section>";
    /* besoins */
    if (ui.atelierBesoins) {
      s += '<section class="carte-papier" id="at-besoins"><h2>Les besoins du jour</h2><div class="pastilles">';
      D.coups.filter(function (x) { return !x.parent; }).forEach(function (x) {
        var pris = e.reglages.besoins.some(function (b) { return b.geste === x.id; });
        s += A.rond(x.picto, "besoin-regler", x.libelle + (pris ? " : besoin du jour." : "."), { classe: "pastille" + (pris ? " est-prise" : ""), presse: pris, data: { geste: x.id, cle: "bs-" + x.id } });
      });
      s += '</div><p class="aide">Entre six et dix besoins du jour. Ils s\'en iront au grain du jour.</p></section>';
    }
    /* charte */
    s += '<section class="carte-papier" id="at-charte"><h2>La Charte</h2><ol class="charte">';
    e.charte.forEach(function (a) { s += "<li><p>" + h(a.texte) + '</p><p class="aide">Sinon : ' + h(a.consequence) + "." + (a.aReecrire ? " À réécrire à la Veillée." : "") + "</p></li>"; });
    s += '</ol><p class="aide">La Charte se change à la Veillée.</p></section>';
    /* fêtes */
    s += '<section class="carte-papier" id="at-fetes"><h2>Les fêtes</h2>';
    [["petit", "Après un petit ouvrage"], ["ouvrage", "Après un ouvrage"], ["saison", "À la fin d'une saison"]].forEach(function (q) {
      s += '<p class="reglage-nom">' + q[1] + '</p><div class="choix-fetes">';
      D.fetes.filter(function (f) { return f.liste === q[0]; }).forEach(function (f) {
        var pris = e.reglages.fetes[q[0]].indexOf(f.id) >= 0;
        s += '<button type="button" class="bouton petit' + (pris ? " est-actif" : "") + '" data-action="fete-regler" data-liste="' + q[0] + '" data-fete="' + f.id + '" aria-pressed="' + pris + '">' + h(f.nom) + "</button>";
      });
      s += "</div>";
    });
    s += "</section>";
    /* veillée, règles */
    s += '<section class="carte-papier" id="at-veillee"><h2>La Veillée</h2><div class="reglage"><span class="reglage-nom">Le jour</span><select data-change="jour-veillee" aria-label="Jour de la Veillée">';
    X.JOURS.forEach(function (j, i) { s += '<option value="' + (i + 1) + '"' + (e.reglages.jourVeillee === i + 1 ? " selected" : "") + ">" + j + "</option>"; });
    s += '</select></div><div class="reglage"><span class="reglage-nom">L\'heure</span><select data-change="heure-veillee" aria-label="Heure de la Veillée">';
    ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"].forEach(function (x) { s += '<option value="' + x + '"' + (e.reglages.heureVeillee === x ? " selected" : "") + ">" + X.heure(x) + "</option>"; });
    s += "</select></div>";
    if (ui.atelierRegles === "completes") {
      s += "<h2>Les règles</h2>" + pas("Coups de main comptés par jour, pour chacun", "plafondCoups", e.reglages.plafondCoups, 1, 5) + pas("Bûches en plus quand on est plusieurs", "bonusPlusieurs", e.reglages.bonusPlusieurs, 0, 2) +
        '<div class="reglage"><span class="reglage-nom">La brume</span><button type="button" class="bouton petit' + (e.reglages.brume ? " est-actif" : "") + '" data-action="regler-brume" aria-pressed="' + e.reglages.brume + '">' + (e.reglages.brume ? "oui" : "non") + "</button></div>" +
        (e.reglages.brume ? pas("La brume vient après", "brumeJours", e.reglages.brumeJours, 2, 7, " jours") : "");
    }
    s += '<p class="aide">Aucune notification, jamais.</p></section>';
    /* effacement */
    s += '<section class="carte-papier" id="at-grains"><h2>L\'effacement</h2><ol class="frise">';
    var courant = ui.grain, dates = M.datesGrains(e);
    [["geste", "Le geste", e.famille.lundi1, "chaque coup de main", "buche"]].concat(dates.map(function (g) {
      return [g.vers, { jour: "Le jour", semaine: "La semaine", saison: "La saison", eteint: "Éteint" }[g.vers], g.date,
        { jour: "une brassée par jour", semaine: "une question le dimanche", saison: "une page par mois", eteint: "l'Album et l'affiche" }[g.vers],
        { jour: "brassee", semaine: "tiroir", saison: "page", eteint: "mur" }[g.vers]];
    })).forEach(function (g) {
      s += '<li class="' + (g[0] === courant ? "est-courant" : "") + '">' + Q.picto(g[4]) + "<b>" + g[1] + "</b><span>" + h(X.dateAn(g[2])) + '</span><span class="aide">' + g[3] + "</span></li>";
    });
    s += '</ol><p class="aide">Les passages se décident à la Veillée : « On y passe demain » ou « Dans quatre semaines ».</p></section>';
    /* tableau physique */
    if (ui.besoins) {
      s += '<section class="carte-papier" id="at-tableau"><h2>Le tableau aimanté</h2>' + A.simule("tableau physique à étiquettes QR — simulé dans ce démonstrateur") + '<div class="liege">';
      e.reglages.besoins.forEach(function (b, i) {
        var g = D.coupsParId[b.geste];
        s += '<button type="button" class="etiquette' + (S.v.etiquette === b.id ? " est-choisie" : "") + '" data-action="etiquette" data-besoin="' + b.id + '" data-cle="et-' + b.id + '" aria-pressed="' + (S.v.etiquette === b.id) + '" data-dit="' + h(g.libelle + ".") + '">' + Q.picto(g.picto) + qr(i + 1) + "</button>";
      });
      s += "</div>";
      if (S.v.etiquette && !S.v.scanne) s += '<div class="at-rang">' + A.bouton("Scanner (simulé)", "scanner", { classe: "principal" }) + "</div>";
      if (S.v.etiquette && S.v.scanne) {
        s += '<p class="question">Qui l\'a fait ?</p><div class="visages-rang">';
        M.duJour(e).forEach(function (x) { if (!M.estAbsent(e, x.id)) s += A.visage(x, "scan-visage", { classe: "moyen" }); });
        s += "</div>";
      }
      s += "</section>";
    }
    /* démonstrateur */
    s += '<section class="carte-papier" id="at-demo"><h2>Le démonstrateur</h2>' + A.simule("familles fictives ; un seul appareil, un seul état") + '<div class="at-rang">' +
      (S.famille === "lefevre" ? A.bouton("Voir une autre famille : les Benali-Rousseau", "famille", { data: { f: "benali_rousseau" } }) : A.bouton("Revenir aux Lefèvre", "famille", { data: { f: "lefevre" } })) +
      '</div><p class="aide">Les Benali-Rousseau : quatre habitants, Noé, Inès, Samia et Thomas. Mode Libre seulement, depuis leur premier jour.</p></section>';
    return s + "</div></section>";
  };
  ACT.presence = function (el) {
    var e = etat(), id = el.getAttribute("data-h"), j = parseInt(el.getAttribute("data-jour"), 10);
    var abs = e.presence.reguliere.some(function (r) { return r.habitant === id && r.jour === j; });
    A.emettre({ t: "presence_reguliere", h: id, jour: j, absent: !abs });
    A.rendre();
  };
  ACT.absence = function (el) {
    var e = etat(), id = el.getAttribute("data-h");
    var abs = e.presence.ponctuelle.some(function (r) { return r.habitant === id && r.date === e.date; });
    A.emettre({ t: "absence", h: id, d: e.date, absent: !abs });
    A.rendre();
  };
  ACT.inviter = function () {
    var r = A.emettre({ t: "invite", prenom: S.v.invite || "" });
    if (r.ok) S.v.invite = "";
    else A.constater("Écris d'abord son prénom.");
    A.rendre();
  };
  ACT.pause = function () { A.emettre({ t: "pause", active: !etat().presence.pause }); A.rendre(); };
  ACT["besoin-regler"] = function (el) {
    var e = etat(), g = el.getAttribute("data-geste"), liste = e.reglages.besoins.slice();
    if (liste.some(function (b) { return b.geste === g; })) liste = liste.filter(function (b) { return b.geste !== g; });
    else liste.push({ id: g, geste: g, moment: null });
    A.emettre({ t: "reglage", cle: "besoins", valeur: liste });
    A.rendre();
  };
  ACT["fete-regler"] = function (el) {
    var e = etat(), liste = el.getAttribute("data-liste"), f = el.getAttribute("data-fete"), v = JSON.parse(JSON.stringify(e.reglages.fetes));
    var i = v[liste].indexOf(f);
    if (i >= 0) v[liste].splice(i, 1); else v[liste].push(f);
    A.emettre({ t: "reglage", cle: "fetes", valeur: v });
    A.rendre();
  };
  ACT.regler = function (el) { A.emettre({ t: "reglage", cle: el.getAttribute("data-cle"), valeur: parseInt(el.getAttribute("data-valeur"), 10) }); A.rendre(); };
  ACT["regler-brume"] = function () { A.emettre({ t: "reglage", cle: "brume", valeur: !etat().reglages.brume }); A.rendre(); };
  A.changements["jour-veillee"] = function (el) { A.emettre({ t: "reglage", cle: "jourVeillee", valeur: parseInt(el.value, 10) }); A.rendre(); };
  A.changements["heure-veillee"] = function (el) { A.emettre({ t: "reglage", cle: "heureVeillee", valeur: el.value }); A.rendre(); };
  ACT.etiquette = function (el) { S.v.etiquette = el.getAttribute("data-besoin"); S.v.scanne = false; A.rendre(); };
  ACT.scanner = function () { S.v.scanne = true; A.constater("Étiquette scannée. Qui l'a fait ?"); A.rendre(); };
  ACT["scan-visage"] = function (el) {
    var b = besoinDe(S.v.etiquette);
    S.v.etiquette = null; S.v.scanne = false;
    if (b) A.emettre({ t: "coup", h: [el.getAttribute("data-h")], g: b.geste, besoin: b.id });
    A.rendre();
  };
  ACT.famille = function (el) {
    var f = el.getAttribute("data-f");
    if (f === "lefevre") { S.grainVu = "geste"; return A.allerAuPas(1, 0); }
    A.changerFamille(f);
  };
})(window);
