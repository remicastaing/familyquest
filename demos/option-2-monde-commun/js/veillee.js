/* FQ — Le Monde commun. La Veillée guidée (§ 5.6, § 5.9) : sept temps,
   trois en version express. Le même écran sert à tenir la Veillée et à
   revoir la dernière. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees, M = racine.FQMoteur, X = racine.FQTextes, Q = racine.FQPictos, C = racine.FQCarte, G = racine.FQDessins;
  var A = racine.FQApp, S = A.S, h = A.h, ACT = A.actions;

  var PIERRES = ["Le Feu", "On écoute", "Les fleurs", "Les accords", "Le chantier", "Les pousses", "La carte"];
  var RANG = { feu: 0, ecoute: 1, recolte: 1, fleurs: 2, accords: 3, semaine: 4, chantier: 4, signatures: 4, zone: 4, vote: 4, saison: 4, pousses: 5, carte: 6, grain: 6, cloture: 6 };
  var RANG_EXPRESS = { feu: 0, accords: 1 };

  function etat() { return S.etat; }
  function prenom(id) { return A.hab(id).prenom; }
  function enr() { return etat().veillee.enCours; }
  function svg(contenu, boite, classe) { return '<svg class="' + classe + '" viewBox="' + boite + '" aria-hidden="true" focusable="false">' + contenu + "</svg>"; }
  function grande(texte) { return '<p class="grande" aria-live="polite">' + h(texte) + "</p>"; }
  function dite(texte) { return '<p class="dite">' + h(texte) + "</p>"; }
  function batiDe(id) {
    var b = null;
    etat().ouvrages.forEach(function (x) { if (x.id === id) b = x; });
    return b;
  }

  /* Le grand Feu de la Veillée. */
  function grandFeu(niveau) {
    var s = '<g fill="none" stroke="#1B1511" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">';
    if (niveau > 0) s += '<ellipse class="halo" cx="100" cy="104" rx="' + (56 + niveau * 12) + '" ry="' + (48 + niveau * 10) + '" fill="#F2B24A" opacity=".13" stroke="none"/>';
    s += '<ellipse cx="100" cy="158" rx="78" ry="16" fill="#3A2C22" stroke="none"/>';
    for (var i = 0; i < 9; i++) {
      var a = Math.PI * (i / 8);
      s += '<ellipse cx="' + Math.round(100 - Math.cos(a) * 70) + '" cy="' + Math.round(160 + Math.sin(a) * 10) + '" rx="11" ry="7" fill="' + (i % 2 ? "#C9C5BA" : "#A9A59A") + '"/>';
    }
    s += '<g transform="rotate(14 100 148)"><rect x="52" y="140" width="96" height="16" rx="8" fill="#8A5A2B"/><ellipse cx="148" cy="148" rx="5" ry="8" fill="#D2A56B"/></g>' +
      '<g transform="rotate(-16 100 148)"><rect x="52" y="140" width="96" height="16" rx="8" fill="#8A5A2B"/><ellipse cx="52" cy="148" rx="5" ry="8" fill="#D2A56B"/></g>';
    if (niveau > 0) {
      var k = [0, 0.74, 0.92, 1.1][niveau];
      s += '<g class="flammes" transform="translate(100 150) scale(' + k + ')"><path d="M0 0C-38-10-40-52-16-76C-16-58-4-56-2-92C22-70 42-44 28-18C22-6 10 0 0 0Z" fill="#C24A22"/>' +
        '<path d="M0-4C-18-10-18-34-6-46C-4-36 6-36 6-54C18-40 22-26 12-12C8-6 4-4 0-4Z" fill="#F2B24A" stroke="none"/></g>';
    } else {
      s += '<path d="M92 132c2-10-6-14-2-24M108 134c-2-8 4-12 2-20" stroke="#8C877C" stroke-width="2.4" opacity=".7"/>';
    }
    return svg(s + "</g>", "0 0 200 190", "grand-feu" + (niveau ? " est-allume" : ""));
  }

  /* ------------------------------------------------------------------ */
  /* Suite des tableaux                                                  */
  /* ------------------------------------------------------------------ */
  function sequence(R, vivant) {
    var e = etat(), ui = A.ui(), seq = ["feu"];
    var express = R ? R.express : !!(S.v.attente && S.v.attente.express);
    if (!express) { seq.push("ecoute"); if (ui.recolte && (vivant || R.recolteGestes)) seq.push("recolte"); seq.push("fleurs"); }
    seq.push("accords");
    if (ui.questionSemaine || (R && R.semaine)) seq.push("semaine");
    seq.push("chantier");
    if (R && R.inauguration) {
      var b = batiDe(R.inauguration.o);
      if (b && (vivant ? b.signatures.some(function (x) { return x.valeur === null; }) || S.v.t === "signatures" : true)) seq.push("signatures");
      if (R.inauguration.zone) seq.push("zone");
    }
    if (R && (R.vote || (vivant && !e.chantier))) seq.push("vote");
    if (R && (R.feteSaison || (vivant && M.saisonDue(e)))) seq.push("saison");
    if (!express) { seq.push("pousses"); seq.push("carte"); }
    if (R && (R.grain || (vivant && M.passageDu(e)))) seq.push("grain");
    seq.push("cloture");
    return seq;
  }
  function contexte() {
    var e = etat(), R = enr(), vivant = !!R;
    if (!R && S.v.attente) return { R: null, vivant: true, avant: true };
    if (!R && S.v.revoir && e.veillee.precedente && (S.mode === "recit" || M.veilleeTenueCetteSemaine(e))) return { R: e.veillee.precedente, vivant: false };
    if (!R) return null;
    return { R: R, vivant: vivant };
  }
  function allerA(t) { S.v.t = t; S.v.valeur = null; S.v.egalite = null; S.v.ajout = false; }

  ACT["v-ouvrir"] = function (el) { S.v = { attente: { express: el.getAttribute("data-express") === "1" }, t: "feu" }; A.rendre(); };
  ACT["v-revoir"] = function () { S.v = { revoir: true, t: "feu" }; A.rendre(); };
  ACT["v-quitter"] = function () { S.v = {}; A.rendre(); };
  ACT["v-allumer"] = function () {
    if (!S.v.attente) return;
    var r = A.emettre({ t: "veillee_ouvrir", express: S.v.attente.express });
    if (!r.ok) { S.v = {}; return A.rendre(); }
    A.emettre({ t: "feu" });
    S.v = { t: "feu" };
    A.rendre();
  };
  ACT["v-pierre"] = function (el) {
    var c = contexte();
    if (!c || c.avant) return;
    var seq = sequence(c.R, c.vivant), rang = parseInt(el.getAttribute("data-rang"), 10), ex = c.R.express;
    for (var i = 0; i < seq.length; i++) {
      var r = ex ? (RANG_EXPRESS[seq[i]] !== undefined ? RANG_EXPRESS[seq[i]] : 2) : RANG[seq[i]];
      if (r === rang) { quitter(c); allerA(seq[i]); return A.rendre(); }
    }
  };
  function quitter(c) {
    /* En quittant « On écoute », les traces sont marquées écoutées. */
    if (c.vivant && c.R && S.v.t === "ecoute" && !c.R.ecoutes) A.emettre({ t: "ecoute" }, { muet: true });
  }
  ACT["v-suite"] = function () {
    var c = contexte();
    if (!c || c.avant) return;
    var seq = sequence(c.R, c.vivant), i = seq.indexOf(S.v.t || "feu");
    quitter(c);
    c = contexte();
    seq = sequence(c.R, c.vivant);
    var suivant = seq[Math.min(seq.length - 1, (i < 0 ? 0 : i) + 1)];
    if (S.v.t === "signatures" && seq.indexOf("signatures") < 0) suivant = seq[seq.indexOf("chantier") + 1];
    allerA(suivant);
    A.rendre();
    var scene = document.getElementById("scene");
    if (scene) scene.scrollTop = 0;
  };

  /* ------------------------------------------------------------------ */
  /* Les tableaux                                                        */
  /* ------------------------------------------------------------------ */
  var TAB = {};

  TAB.feu = function (c) {
    var e = etat();
    if (c.avant) {
      return '<button type="button" class="feu-bouton" data-action="v-allumer" data-dit="' + h(prenom(e.gardien) + ", allume le Feu.") + '" aria-label="Allumer le Feu">' + grandFeu(0) + "</button>" +
        grande(prenom(e.gardien) + ", allume le Feu.") + dite("Touche le Feu.");
    }
    var f = c.R.feu;
    return '<div class="feu-centre">' + grandFeu(f ? Math.max(1, C.niveauFeu(f.braises)) : 0) + "</div>" + grande(prenom(c.R.gardien) + " a allumé le Feu.") +
      (f ? dite("Trois braises. Le Feu en a " + X.lettres(f.braises) + ".") + (f.lanternes ? dite("Le Feu est plein : " + X.enLettres(f.lanternes, "lanterne", null, true) + " de plus sur le sentier.") : "") : "");
  };

  function ecouter(texte, voix, de, a) {
    return '<button type="button" class="bouton ecouter" data-action="bulle" data-dit="' + h(texte) + '" data-voix="' + h(voix || "") + '"' + (de ? ' data-de="' + de + '"' : "") + (a ? ' data-a="' + a + '"' : "") + ">" + Q.picto("voix") + "<span>Écouter</span></button>";
  }
  TAB.ecoute = function (c) {
    var e = etat(), R = c.R, liste;
    if (R.ecoutes) liste = e.empreintes.filter(function (x) { return R.ecoutes.empreintes.indexOf(x.id) >= 0; });
    else liste = e.empreintes.filter(function (x) { return !x.ecoutee; }).slice(0, 5);
    var s = grande("Ce qu'on a vu cette semaine.");
    if (!liste.length) s += dite("Pas d'empreinte cette semaine.");
    else {
      s += '<ul class="ecoutes">';
      liste.forEach(function (x) {
        var qui = X.prenoms(e, x.habitants);
        s += '<li class="ecoute">' + x.habitants.map(function (id) { return A.med(A.hab(id), null, "moyen"); }).join("") + '<div><p class="ecoute-qui">' + h(qui + ", " + X.dateLongue(x.date)) + "</p>" +
          (x.voix ? '<p class="ecoute-voix">« ' + h(x.voix) + " »</p>" : '<p class="ecoute-voix sans">' + h(X.phrases.memo_absent) + "</p>") + "</div>" +
          ecouter("J'ai vu que… — " + qui + ", " + X.dateCourte(x.date) + ".", x.voix, x.habitants[0]) + "</li>";
      });
      s += "</ul>";
    }
    s += grande("Chacun dit une chose qu'il a vu quelqu'un d'autre faire.") + '<div class="tour-de-parole" aria-hidden="true">';
    M.presents(e).forEach(function (id, i) { s += '<span style="animation-delay:' + (i * 1.6) + 's">' + A.med(A.hab(id), null, "moyen") + "</span>"; });
    return s + "</div>" + dite("Rien à saisir : on se parle.");
  };

  function paniers(n) {
    var s = '<span class="paniers" aria-hidden="true">';
    for (var i = 0; i < D.RECOLTE_MAX; i++) s += '<i class="' + (i < n ? "est-plein" : "") + '">' + Q.picto(i < n ? "panier" : "panier_petit") + "</i>";
    return s + "</span>";
  }
  TAB.recolte = function (c) {
    var e = etat(), R = c.R, ui = A.ui(), s = grande("Un coup de main oublié ? Trois au plus chacun.");
    S.v.rsel = S.v.rsel || [];
    s += '<div class="recolte-visages">';
    M.presents(e).forEach(function (id) {
      var n = R.recolte[id] || 0;
      s += '<div class="recolte-visage">' + (c.vivant ? A.visage(A.hab(id), "v-recolte-visage", { classe: "moyen", choisi: S.v.rsel.indexOf(id) >= 0, data: { cle: "rv-" + id } }) : A.med(A.hab(id), null, "moyen")) + paniers(n) + "</div>";
    });
    s += "</div>";
    if (c.vivant) {
      if (ui.grain === "jour") s += '<div class="recolte-grille">' + A.rond("brassee", "v-recolter", "Une brassée oubliée.", { classe: "grand" }) + "</div>";
      else {
        var adulte = S.v.rsel.some(function (id) { return A.hab(id).adulte; });
        s += '<div class="recolte-grille" data-defile="recolte">';
        D.coups.filter(function (x) { return !x.parent || adulte; }).forEach(function (x) {
          s += A.rond(x.picto, "v-recolter", x.libelle + ".", { classe: "recolter", data: { geste: x.id, cle: "rc-" + x.id } });
        });
        s += "</div>";
      }
      s += dite(S.v.rsel.length ? X.prenoms(e, S.v.rsel) + " : qu'est-ce qui avait été oublié ?" : "Touche un visage, puis ce qui avait été fait. « Suite » : rien d'oublié.");
    }
    if (R.recolteGestes) s += dite(X.maj(X.enLettres(R.recolteGestes, "coup")) + " de main retrouvé" + (R.recolteGestes > 1 ? "s" : "") + " : " + X.pluriel(R.recolteBuches, "bûche") + ".");
    else if (!c.vivant) s += dite("Rien d'oublié.");
    return s;
  };
  ACT["v-recolte-visage"] = function (el) {
    var id = el.getAttribute("data-h"), i = (S.v.rsel = S.v.rsel || []).indexOf(id);
    if (i >= 0) S.v.rsel.splice(i, 1); else S.v.rsel.push(id);
    A.rendre();
  };
  ACT["v-recolter"] = function (el) {
    if (!S.v.rsel || !S.v.rsel.length) { S.v.message = X.phrases.qui; return A.rendre(); }
    var evt = { t: "recolte", h: S.v.rsel.slice() }, g = el.getAttribute("data-geste");
    if (g) evt.g = g;
    var r = A.emettre(evt);
    S.v.message = r.ok ? X.phrases.tas_grandi : X.refus(r.refus);
    if (r.ok) S.v.rsel = [];
    A.rendre();
  };

  TAB.fleurs = function (c) {
    var e = etat(), R = c.R, liste, reste = 0;
    if (R.ecoutes) liste = e.fleurs.filter(function (x) { return R.ecoutes.fleurs.indexOf(x.id) >= 0; });
    else liste = e.fleurs.filter(function (x) { return !x.ecoutee; }).slice(0, 3);
    reste = e.fleurs.filter(function (x) { return !x.ecoutee; }).length - (R.ecoutes ? 0 : liste.length);
    var s = grande("Les fleurs de la semaine.");
    if (!liste.length) return s + dite("Pas de fleur cette semaine.");
    s += '<ul class="ecoutes">';
    liste.forEach(function (x) {
      s += '<li class="ecoute">' + A.med(A.hab(x.de), null, "moyen") + '<span class="vers">' + Q.picto("droite") + "</span>" + A.med(A.hab(x.a), null, "moyen") +
        '<div><p class="ecoute-qui">' + h("De " + prenom(x.de) + " à " + prenom(x.a)) + "</p>" + (x.voix ? '<p class="ecoute-voix">« ' + h(x.voix) + " »</p>" : '<p class="ecoute-voix sans">' + h(X.phrases.memo_absent) + "</p>") + "</div>" +
        ecouter("De " + prenom(x.de) + " à " + prenom(x.a) + ", " + X.dateCourte(x.date) + ".", x.voix, x.de, x.a) + "</li>";
    });
    s += "</ul>";
    return s + (reste > 0 || e.fleurs.length > liste.length ? dite("Les autres restent dans la Prairie.") : "");
  };

  function accordDe(id) {
    var a = null;
    etat().charte.forEach(function (x) { if (x.id === id) a = x; });
    return a;
  }
  TAB.accords = function (c) {
    var e = etat(), R = c.R, s = "";
    var restants = c.vivant ? e.charte.filter(function (a) { return R.accordsVus.indexOf(a.id) < 0; }) : [];
    if (R.accords.length) {
      var d = R.accords[R.accords.length - 1];
      if (c.vivant && restants.length) s += dite(d.tenu ? "Deux pierres." : "Une pierre : on en a parlé.");
    }
    if (restants.length) {
      var a = restants[0];
      s += grande("Pouces levés ?") + '<blockquote class="accord-grand"><p>' + h(a.texte) + "</p><footer>Sinon : " + h(a.consequence) + ".</footer></blockquote>" +
        '<div class="pouces">' + A.rond("pouce_haut", "v-accord", "Tenu par tous.", { classe: "grand pouce", data: { a: a.id, tenu: "1" }, plus: "<span>Tenu par tous</span>" }) +
        A.rond("pouce_cote", "v-accord", "Pas cette semaine.", { classe: "grand pouce", data: { a: a.id, tenu: "0" }, plus: "<span>Pas cette semaine</span>" }) + "</div>" +
        dite("Deux pierres si l'accord a tenu ; une pierre si l'on en a parlé. Jamais zéro.");
      return s;
    }
    s += grande("Les accords de la semaine.") + '<ul class="accords-bilan">';
    var pierres = 0;
    R.accords.forEach(function (x) {
      var acc = accordDe(x.a);
      pierres += x.pierres;
      s += "<li>" + Q.picto(x.tenu ? "pouce_haut" : "pouce_cote") + "<span>" + h(acc ? acc.texte : "Un accord retiré depuis.") + "</span><b>" + h(x.tenu ? "Deux pierres." : "Une pierre : on en a parlé.") + "</b></li>";
    });
    s += "</ul>";
    if (!R.accords.length) s += dite("Pas d'accord regardé ce soir.");
    else s += dite(X.maj(X.enLettres(pierres, "pierre", null, true)) + " de plus au tas.");
    /* 4 bis : réécrire */
    var aRe = c.vivant ? e.charte.filter(function (x) { return x.aReecrire; }) : [];
    if (aRe.length) {
      var r = aRe[0];
      if (S.v.reTexte === undefined || S.v.reId !== r.id) { S.v.reId = r.id; S.v.reTexte = r.texte; S.v.reCons = r.consequence; }
      s += '<div class="reecrire">' + grande("Deux semaines de suite. Cet accord est à réécrire : un accord que personne ne tient est un mauvais accord.") +
        '<label class="champ"><span>L\'accord</span><textarea rows="2" maxlength="160" data-saisie="reTexte">' + h(S.v.reTexte) + "</textarea></label>" +
        '<label class="champ"><span>Sinon…</span><input type="text" maxlength="100" data-saisie="reCons" value="' + h(S.v.reCons) + '"></label>' +
        '<details class="accords-types"><summary>S\'aider d\'un accord-type</summary><ul>';
      D.accordsTypes.forEach(function (t, i) { s += '<li><button type="button" class="bouton petit" data-action="v-accord-type" data-i="' + i + '">' + h(t.texte) + "</button></li>"; });
      s += "</ul></details>" + A.bouton("C'est réécrit", "v-reecrire", { classe: "principal", data: { a: r.id } }) +
        dite("Si ce sont les parents qui ne sont pas d'accord : cinq minutes à deux avant la Veillée.") + "</div>";
    }
    R.reecrits.forEach(function (id) { var acc = accordDe(id); if (acc) s += dite("Réécrit : « " + acc.texte + " »"); });
    return s;
  };
  ACT["v-accord"] = function (el) { A.emettre({ t: "accord", a: el.getAttribute("data-a"), tenu: el.getAttribute("data-tenu") === "1" }); A.rendre(); };
  ACT["v-accord-type"] = function (el) {
    var t = D.accordsTypes[parseInt(el.getAttribute("data-i"), 10)];
    S.v.reTexte = t.texte; S.v.reCons = t.consequence;
    A.rendre();
  };
  ACT["v-reecrire"] = function (el) {
    var r = A.emettre({ t: "accord_reecrire", a: el.getAttribute("data-a"), texte: S.v.reTexte, consequence: S.v.reCons });
    if (r.ok) { S.v.reTexte = undefined; S.v.message = "C'est réécrit."; }
    A.rendre();
  };

  TAB.semaine = function (c) {
    var R = c.R, s = grande("Petite, bonne ou grande semaine ?");
    if (R.semaine) {
      return s + '<div class="paniers-semaine">' + Q.picto("panier_" + { petite: "petit", bonne: "bon", grande: "grand" }[R.semaine.niveau]) + "</div>" +
        dite("Une " + R.semaine.niveau + " semaine. " + X.maj(X.pluriel(R.semaine.buches, "bûche")) + ".");
    }
    if (!c.vivant) return s + dite("La question n'a pas été posée ce soir-là.");
    s += '<div class="paniers-semaine">';
    [["petite", "petit"], ["bonne", "bon"], ["grande", "grand"]].forEach(function (q) {
      s += A.rond("panier_" + q[1], "v-semaine", "Une " + q[0] + " semaine.", { classe: "grand", data: { niveau: q[0] }, plus: "<span>" + X.maj(q[0]) + "</span>" });
    });
    return s + "</div>" + dite("Une seule question pour le bois de la semaine. On s'accorde.");
  };
  ACT["v-semaine"] = function (el) { A.emettre({ t: "semaine", niveau: el.getAttribute("data-niveau") }); A.rendre(); };

  function lignesSignatures(b) {
    var s = '<ul class="signatures">';
    b.signatures.forEach(function (x) {
      var val = X.nomValeur(x.choix, x.valeur, b.ouvrage);
      if (!x.habitant) return;
      s += "<li>" + A.med(A.hab(x.habitant), null, "mini") + "<span>" + h(X.maj(D.choix[x.choix].nom) + ", c'est " + prenom(x.habitant) + (val ? " : " + val + "." : ". Son tour est gardé.")) + "</span></li>";
    });
    return s + "</ul>";
  }
  TAB.chantier = function (c) {
    var e = etat(), R = c.R, ui = A.ui(), s = "";
    if (R.inauguration) {
      var i = R.inauguration, o = D.ouvragesParId[i.ouvrage], b = batiDe(i.o), fem = o.le.indexOf("la ") === 0;
      s += grande(X.maj(o.le) + " est inauguré" + (fem ? "e" : "") + ".") + '<div class="veillee-ouvrage">' + (b ? G.vignette(b.ouvrage, A.choixDe(b)) : "") + "</div>" +
        dite("Il reste " + X.pluriel(i.reste.buches, "bûche") + ", " + X.pluriel(i.reste.pierres, "pierre") + ", " + X.pluriel(i.reste.braises, "braise") + ".") +
        (i.fete && D.fetesParId[i.fete] ? dite("La fête : " + D.fetesParId[i.fete].court + ".") : "");
      if (b && !c.vivant) s += lignesSignatures(b);
      return s;
    }
    var etc = M.etatChantier(e);
    if (!c.vivant) return grande("Le chantier.") + dite(etc.etat === "aucun" ? "Pas d'inauguration ce soir-là." : "Rien à inaugurer ce soir-là. Rien ne presse.");
    if (etc.etat === "aucun") return grande("Pas de chantier.") + dite("On choisit le prochain.");
    if (etc.etat === "reel") return grande(X.phrases.chantier_reel);
    var o2 = D.ouvragesParId[etc.ouvrage];
    if (etc.etat === "pret") {
      s += grande("Tout est là. On inaugure " + o2.le + " ?") + '<div class="veillee-ouvrage">' + A.figureChantier(etc, "vc") + "</div>" + A.jauges(etc, ui.chiffres) +
        '<div class="veillee-actions">' + A.bouton("Inaugurer", "v-inaugurer", { classe: "principal grand" }) + "</div>";
    } else {
      var m = [];
      if (etc.buches.manque) m.push(X.pluriel(etc.buches.manque, "bûche"));
      if (etc.pierres.manque) m.push(X.pluriel(etc.pierres.manque, "pierre"));
      s += grande(X.maj(o2.le) + " n'est pas fini" + (o2.le.indexOf("la ") === 0 ? "e" : "") + " : " +
        (m.length ? "il manque " + m.join(" et ") : "il manque du temps ensemble, " + X.pluriel(etc.braises.manque, "braise")) + ". Rien ne presse.") +
        '<div class="veillee-ouvrage">' + A.figureChantier(etc, "vc") + "</div>" + A.jauges(etc, ui.chiffres);
    }
    return s;
  };
  ACT["v-inaugurer"] = function () { var r = A.emettre({ t: "inaugurer" }); if (r.ok) S.v.plusTard = []; A.rendre(); };

  TAB.signatures = function (c) {
    var R = c.R, b = batiDe(R.inauguration.o);
    if (!b) return dite("L'ouvrage n'est plus là.");
    S.v.plusTard = S.v.plusTard || [];
    var x = null;
    if (c.vivant) b.signatures.forEach(function (q) { if (!x && q.valeur === null && S.v.plusTard.indexOf(q.choix) < 0) x = q; });
    if (!x) {
      var gardes = b.signatures.filter(function (q) { return q.valeur === null; });
      return grande(gardes.length ? "Le tour de " + X.prenoms(etat(), gardes.map(function (q) { return q.habitant; })) + " est gardé." : "Tout est signé.") +
        '<div class="veillee-ouvrage">' + G.vignette(b.ouvrage, A.choixDe(b)) + '</div><p class="nom-main clair">' + h(X.nomOuvrage(b) || "sans nom") + "</p>" + lignesSignatures(b);
    }
    if (S.v.choixEnCours !== x.choix) { S.v.choixEnCours = x.choix; S.v.valeur = null; }
    return grande(A.questionSignature(b, x)) + '<div class="veillee-papier">' + A.selecteur(b, x.choix, S.v) + "</div>" +
      '<div class="veillee-actions">' + A.bouton("C'est signé", "v-signer", { classe: "principal", picto: "plume", data: { choix: x.choix } }) + A.bouton("Plus tard", "v-plus-tard", { data: { choix: x.choix } }) + "</div>";
  };
  ACT["v-signer"] = function (el) {
    var R = enr(), b = batiDe(R.inauguration.o);
    var r = A.emettre({ t: "signer", o: b.ouvrage, choix: el.getAttribute("data-choix"), valeur: S.v.valeur });
    if (r.ok) { S.v.valeur = null; S.v.choixEnCours = null; S.v.message = null; }
    else S.v.message = S.v.valeur ? X.refus(r.refus) : "Choisis d'abord.";
    A.rendre();
  };
  ACT["v-plus-tard"] = function (el) { (S.v.plusTard = S.v.plusTard || []).push(el.getAttribute("data-choix")); S.v.valeur = null; A.rendre(); };

  TAB.zone = function (c) {
    var e = etat(), z = c.R.inauguration.zone, zone = e.zones[z];
    if (zone.nom) return grande(X.maj(X.zones[z]) + " s'appelle « " + zone.nom + " ».") + '<div class="veillee-papier carte-seule">' + C.dessiner(e, { id: "vz", sansVoile: true, affiche: true }) + "</div>";
    var s = grande(X.maj(X.zones[z]) + " s'ouvre. " + prenom(zone.aNommerPar) + ", comment s'appelle-t-elle ?") +
      '<div class="veillee-papier carte-seule">' + C.dessiner(e, { id: "vz", sansVoile: true, affiche: true }) + "</div>";
    if (c.vivant) {
      s += '<div class="veillee-actions"><label class="champ champ-nom clair"><span>Son nom</span><input type="text" maxlength="28" data-saisie="zoneNom" value="' + h(S.v.zoneNom || "") + '"></label>' +
        A.bouton("C'est son nom", "v-zone", { classe: "principal", data: { z: z } }) + "</div>";
    }
    return s;
  };
  ACT["v-zone"] = function (el) {
    var r = A.emettre({ t: "zone_nommer", z: el.getAttribute("data-z"), nom: S.v.zoneNom || "" });
    S.v.message = r.ok ? null : "Écris d'abord son nom.";
    if (r.ok) S.v.zoneNom = "";
    A.rendre();
  };

  function carteOuvrage(id, o) {
    var e = etat(), cat = D.ouvragesParId[id], cout = M.coutDe(e, id);
    o = o || {};
    return '<button type="button" class="carte-ouvrage' + (o.choisie ? " est-choisie" : "") + '" data-action="' + (o.action || "v-voix") + '" data-o="' + id + '" data-cle="co-' + id + '" data-dit="' +
      h(cat.nom + " : " + X.pluriel(cout.buches, "bûche") + ", " + X.pluriel(cout.pierres, "pierre") + ", " + X.pluriel(cout.braises, "braise") + ".") + '">' +
      G.vignette(id, {}) + '<span class="nom-main">' + h(cat.nom) + '</span><span class="couts">' +
      '<span>' + Q.picto("buche") + "<b>" + cout.buches + "</b></span><span>" + Q.picto("pierre") + "<b>" + cout.pierres + "</b></span><span>" + Q.picto("braise") + "<b>" + cout.braises + "</b></span></span>" +
      (o.voix ? '<span class="voix-posees">' + o.voix + "</span>" : "") + "</button>";
  }
  TAB.vote = function (c) {
    var e = etat(), R = c.R, s = "";
    if (R.vote) {
      var v = R.vote, cat = D.ouvragesParId[v.gagnant];
      s += grande(X.maj(cat.le) + " : " + X.enLettres(v.decompte[v.gagnant], "voix", "voix", true) + ".") + '<div class="veillee-ouvrage">' + G.vignette(v.gagnant, {}, { dash: true }) + "</div>";
      var autres = Object.keys(v.decompte).filter(function (k) { return k !== v.gagnant; });
      autres.forEach(function (k) { s += dite(X.maj(D.ouvragesParId[k].le) + " : " + X.enLettres(v.decompte[k], "voix", "voix", true) + "."); });
      if (v.departage) s += dite("Égalité. " + prenom(v.departage) + " a tranché.");
      s += dite("Il faudra " + X.pluriel(v.cout.buches, "bûche") + ", " + X.pluriel(v.cout.pierres, "pierre") + " et " + X.pluriel(v.cout.braises, "braise") + ".");
      return s;
    }
    if (!c.vivant) return grande("Pas de vote ce soir-là.");
    if (e.chantier) return grande("Le chantier continue.") + dite("Un seul chantier à la fois.");
    S.v.voix = S.v.voix || {};
    var candidats = M.propositions(e);
    Object.keys(R.propositions).forEach(function (k) { if (candidats.indexOf(R.propositions[k]) < 0) candidats.push(R.propositions[k]); });
    if (S.v.egalite) {
      s += grande("Égalité. " + prenom(e.gardien) + " tranche.") + '<div class="cartes-ouvrages">';
      S.v.egalite.forEach(function (id) { s += carteOuvrage(id, { action: "v-trancher" }); });
      return s + "</div>";
    }
    s += grande("Que bâtit-on ensuite ? Un habitant, une voix.") + '<div class="votants">';
    M.presents(e).forEach(function (id) {
      s += A.visage(A.hab(id), "v-votant", { classe: "moyen" + (S.v.voix[id] ? " a-vote" : ""), choisi: S.v.votant === id, data: { cle: "vo-" + id }, dit: prenom(id) + (S.v.voix[id] ? " a posé sa voix." : " n'a pas encore voté.") });
    });
    s += '</div><div class="cartes-ouvrages">';
    candidats.forEach(function (id) {
      var voix = "";
      Object.keys(S.v.voix).forEach(function (k) { if (S.v.voix[k] === id) voix += A.med(A.hab(k), null, "mini"); });
      s += carteOuvrage(id, { voix: voix });
    });
    s += "</div>";
    if (S.v.ajout) {
      s += '<div class="veillee-papier ajout"><p class="question">' + h((S.v.votant ? prenom(S.v.votant) : "Qui") + " propose quel ouvrage ?") + '</p><div class="options options-formes">';
      D.ouvrages.forEach(function (o) {
        if (candidats.indexOf(o.id) >= 0 || e.ouvrages.some(function (b) { return b.ouvrage === o.id; })) return;
        s += '<button type="button" class="option" data-action="v-proposer" data-o="' + o.id + '" data-dit="' + h(o.nom + ".") + '">' + G.vignette(o.id, {}) + '<span class="option-nom">' + h(o.nom) + "</span></button>";
      });
      s += "</div></div>";
    }
    s += '<div class="veillee-actions">' + A.bouton("Ajouter un ouvrage", "v-ajout") + A.bouton("Compter les voix", "v-compter", { classe: "principal", inactif: !Object.keys(S.v.voix).length }) + "</div>" +
      dite(S.v.votant ? prenom(S.v.votant) + ", touche un ouvrage." : "Chacun touche son visage, puis un ouvrage.");
    return s;
  };
  ACT["v-votant"] = function (el) { S.v.votant = el.getAttribute("data-h"); A.rendre(); };
  ACT["v-voix"] = function (el) {
    if (!S.v.votant) { S.v.message = "Touche d'abord ton visage."; return A.rendre(); }
    (S.v.voix = S.v.voix || {})[S.v.votant] = el.getAttribute("data-o");
    S.v.votant = null; S.v.message = null;
    A.rendre();
  };
  ACT["v-ajout"] = function () { S.v.ajout = !S.v.ajout; if (!S.v.votant) S.v.message = "Touche d'abord le visage de celui qui propose."; A.rendre(); };
  ACT["v-proposer"] = function (el) {
    if (!S.v.votant) { S.v.message = "Touche d'abord le visage de celui qui propose."; return A.rendre(); }
    var r = A.emettre({ t: "proposer", h: S.v.votant, o: el.getAttribute("data-o") });
    S.v.message = r.ok ? null : X.refus(r.refus);
    if (r.ok) { S.v.voix[S.v.votant] = el.getAttribute("data-o"); S.v.votant = null; S.v.ajout = false; }
    A.rendre();
  };
  function voter(departage) {
    var evt = { t: "voter", voix: S.v.voix || {} };
    if (departage) evt.departage = departage;
    var r = A.emettre(evt, { muet: true });
    if (!r.ok && r.refus.cle === "egalite") S.v.egalite = r.refus.variables.ex;
    else if (!r.ok) S.v.message = X.refus(r.refus);
    else { S.v.egalite = null; S.v.voix = {}; S.v.message = null; }
    A.rendre();
  }
  ACT["v-compter"] = function () { voter(null); };
  ACT["v-trancher"] = function (el) { voter(el.getAttribute("data-o")); };

  TAB.saison = function (c) {
    var e = etat(), R = c.R, due = M.saisonDue(e);
    if (R.feteSaison) {
      return grande("La Page " + (R.feteSaison === "printemps" ? "de " : "d'") + X.nomsSaisons[R.feteSaison].toLowerCase() + " est gardée.") +
        '<div class="veillee-actions">' + A.bouton("La voir dans l'Album", "aller", { data: { ecran: "journal", vue: "album" } }) + "</div>" +
        (e.reglages.fetes.saison.length ? dite("La fête de saison : " + D.fetesParId[e.reglages.fetes.saison[0]].court + ".") : "");
    }
    if (!due || !c.vivant) return grande("Pas de fête de saison ce soir.");
    return grande(X.maj(X.saisons[due.saison]) + " se termine. Voici sa page.") + '<div class="veillee-papier carte-seule">' + C.dessiner(e, { id: "vs", sansVoile: true, affiche: true, saison: due.saison }) + "</div>" +
      '<div class="veillee-actions">' + A.bouton("Garder la page", "v-saison", { classe: "principal", data: { saison: due.saison } }) + "</div>";
  };
  ACT["v-saison"] = function (el) { A.emettre({ t: "fete_saison", saison: el.getAttribute("data-saison") }); A.rendre(); };

  TAB.pousses = function (c) {
    var e = etat(), R = c.R, ui = A.ui(), s = "", pose = false;
    /* grain de la semaine : les gouttes se comptent ici */
    if (c.vivant && ui.gouttesVeillee) {
      var aCompter = M.residents(e).filter(function (x) { return e.pousses[x.id] && R.gouttes[x.id] === undefined && !M.estAbsent(e, x.id); });
      if (aCompter.length) {
        var hab = aCompter[0];
        s += grande(hab.prenom + ", combien de jours cette semaine ?") + dite(X.habitude(e.pousses[hab.id]) + ".") + '<div class="jours-gouttes">';
        for (var n = 0; n <= 7; n++) s += '<button type="button" class="jour-goutte" data-action="v-gouttes" data-h="' + hab.id + '" data-n="' + n + '" aria-label="' + n + ' jours">' + (n ? Q.picto("goutte") : "") + "<b>" + n + "</b></button>";
        return s + "</div>";
      }
    }
    Object.keys(R.gouttes).forEach(function (id) { s += dite(prenom(id) + " : " + X.enLettres(R.gouttes[id], "goutte", null, true) + " cette semaine."); });
    R.pousses.forEach(function (x) {
      if (x.tient) {
        var es = "arbre";
        D.essences.forEach(function (q) { if (q.id === x.essence) es = q.nom; });
        s += '<div class="pousse-reponse">' + A.med(A.hab(x.h), null, "moyen") + dite("Un " + es + " au ruban " + X.ruban(A.hab(x.h)) + " est planté au Verger.") + "</div>";
      } else s += '<div class="pousse-reponse">' + A.med(A.hab(x.h), null, "moyen") + dite("Pas encore. Cinq gouttes de plus.") + "</div>";
    });
    R.choisies.forEach(function (x) { s += dite(prenom(x.h) + " choisit : " + X.habitude(x).toLowerCase() + "."); });
    if (!c.vivant) return grande("Les pousses.") + (s || dite("Aucune pousse n'avait encore ses gouttes."));
    var seuil = M.residents(e).filter(function (x) { var p = e.pousses[x.id]; return p && p.gouttes >= p.seuil; });
    var sans = M.residents(e).filter(function (x) { return !e.pousses[x.id]; });
    if (seuil.length) {
      var q = seuil[0], p = e.pousses[q.id];
      s = grande(q.prenom + " : " + X.enLettres(p.gouttes, "goutte", null, true) + ". Est-ce que ça tient tout seul ?") + dite(X.habitude(p) + ".") +
        '<div class="veillee-actions">' + A.bouton("Oui, ça tient", "v-pousse", { classe: "principal grand", data: { h: q.id, tient: "1" } }) + A.bouton("Pas encore", "v-pousse", { classe: "grand", data: { h: q.id, tient: "0" } }) + "</div>" + s;
      pose = true;
    }
    var choisit = S.v.choisit && sans.some(function (x) { return x.id === S.v.choisit; }) ? S.v.choisit : null;
    if (!pose && !choisit) {
      var vient = R.pousses.filter(function (x) { return x.tient && !e.pousses[x.h]; });
      if (vient.length) choisit = vient[0].h;
    }
    if (!pose && choisit) {
      var avant = s;
      s = grande(prenom(choisit) + ", quelle habitude maintenant ?") + '<div class="habitudes">';
      M.suggestions(e, choisit).forEach(function (id) { s += A.bouton(D.habitudesParId[id].libelle, "v-habitude", { classe: "grand", data: { h: choisit, habitude: id } }); });
      s += '</div><div class="veillee-actions"><label class="champ clair"><span>Ou une autre</span><input type="text" maxlength="60" data-saisie="habitudeLibre" value="' + h(S.v.habitudeLibre || "") + '"></label>' +
        A.bouton("Choisir celle-ci", "v-habitude", { data: { h: choisit, habitude: "libre" } }) + A.bouton("Pas de pousse pour l'instant", "v-sans-pousse") + "</div>" + avant;
      pose = true;
    }
    if (!pose) {
      s = grande(R.pousses.length || Object.keys(R.gouttes).length ? "Les pousses." : "Aucune pousse n'a encore " + X.lettres(D.SEUIL_POUSSE) + " gouttes.") + s;
      if (sans.length) {
        s += '<div class="veillee-actions">';
        sans.forEach(function (x) { s += A.bouton("Une habitude pour " + x.prenom, "v-choisit", { data: { h: x.id } }); });
        s += "</div>";
      }
    }
    return s;
  };
  ACT["v-gouttes"] = function (el) { A.emettre({ t: "gouttes_semaine", h: el.getAttribute("data-h"), n: parseInt(el.getAttribute("data-n"), 10) }); A.rendre(); };
  ACT["v-pousse"] = function (el) { A.emettre({ t: "pousse_reponse", h: el.getAttribute("data-h"), tient: el.getAttribute("data-tient") === "1" }); A.rendre(); };
  ACT["v-choisit"] = function (el) { S.v.choisit = el.getAttribute("data-h"); A.rendre(); };
  ACT["v-sans-pousse"] = function () { S.v.choisit = null; var R = enr(); if (R) R.pousses.forEach(function () {}); S.v.sansPousse = true; ACT["v-suite"](); };
  ACT["v-habitude"] = function (el) {
    var evt = { t: "pousse_choisir", h: el.getAttribute("data-h"), habitude: el.getAttribute("data-habitude") };
    if (evt.habitude === "libre") evt.libelle = S.v.habitudeLibre || "";
    var r = A.emettre(evt);
    if (r.ok) { S.v.choisit = null; S.v.habitudeLibre = ""; S.v.message = null; }
    else S.v.message = "Écris d'abord l'habitude.";
    A.rendre();
  };

  function carteFace(id) {
    var cat = D.cartesParId[id];
    return '<div class="carte-semaine" data-dit="' + h(cat.nom + ". " + cat.invitation) + '">' + svg('<g transform="scale(6)">' + G.animal(id) + "</g>", "-70 -118 140 132", "carte-animal") +
      '<p class="nom-main">' + h(cat.nom) + "</p><p>" + h(cat.invitation) + "</p></div>";
  }
  function tirer() {
    var t = M.cartesTirables(etat());
    return t.length ? t[Math.floor(Math.random() * t.length)] : null;
  }
  TAB.carte = function (c) {
    var e = etat(), R = c.R, s = "";
    if (c.vivant && e.carte.enCours && !R.tiree && !R.bilan) {
      var cat = D.cartesParId[e.carte.enCours];
      return grande("La carte de la semaine : " + cat.nom.charAt(0).toLowerCase() + cat.nom.slice(1) + ". C'est fait ?") + carteFace(cat.id) +
        '<div class="veillee-actions">' + A.bouton("Oui", "v-bilan", { classe: "principal grand", data: { reussie: "1" } }) + A.bouton("Pas cette fois", "v-bilan", { classe: "grand", data: { reussie: "0" } }) + "</div>";
    }
    if (R.bilan) s += dite(R.bilan.reussie ? D.cartesParId[R.bilan.carte].un + " s'installe : " + D.cartesParId[R.bilan.carte].installe + "." : "La carte retourne au paquet.");
    if (R.tiree) {
      s = grande("La carte de la semaine qui vient.") + carteFace(R.tiree) + s;
      if (c.vivant) {
        s += '<div class="veillee-actions">' + A.bouton("On la garde", "v-suite", { classe: "principal" }) +
          (e.carte.refusUtilise ? "" : A.bouton("Une autre (une seule fois)", "v-autre")) + "</div>";
      }
      if (R.refusee) s += dite("Une première carte a été rendue au paquet.");
      return s;
    }
    if (!c.vivant) return grande("La carte.") + (s || dite("Pas de carte tirée ce soir-là."));
    if (R.express) return grande("La carte en cours reste jusqu'à la prochaine Veillée.") + s;
    if (!M.cartesTirables(e).length) return grande("Le paquet est vide : toutes les cartes sont installées.") + s;
    return grande(prenom(R.gardien) + ", tire la carte.") + '<button type="button" class="paquet" data-action="v-tirer" data-dit="Le paquet de cartes." aria-label="Tirer la carte">' + Q.picto("dos_carte") + "</button>" + s +
      A.simule("tirage au hasard — dans l'interface, hors du moteur");
  };
  ACT["v-bilan"] = function (el) { A.emettre({ t: "carte_bilan", reussie: el.getAttribute("data-reussie") === "1" }); A.rendre(); };
  ACT["v-tirer"] = function () { var id = tirer(); if (id) A.emettre({ t: "carte_tirer", c: id }); A.rendre(); };
  ACT["v-autre"] = function () { var id = tirer(); if (id) A.emettre({ t: "carte_refuser", c: id }); A.rendre(); };

  TAB.grain = function (c) {
    var e = etat(), R = c.R;
    if (R.grain) {
      return grande(R.grain.accepte ? X.phrases["grain_" + R.grain.vers] : X.phrases.grain_report) +
        dite(R.grain.accepte ? "C'est décidé : on y passe demain. " + X.phrases["grain_fait_" + R.grain.vers].replace("À partir d'aujourd'hui", "À partir de demain") : "On en reparle dans quatre semaines.");
    }
    var p = M.passageDu(e);
    if (!p || !c.vivant) return grande("Pas de passage ce soir.");
    return grande(X.phrases["grain_" + p.vers]) + '<div class="veillee-actions">' + A.bouton("On y passe demain", "v-grain", { classe: "principal grand", data: { vers: p.vers, accepte: "1" } }) +
      (p.reports >= 1 ? "" : A.bouton("Dans quatre semaines", "v-grain", { classe: "grand", data: { vers: p.vers, accepte: "0" } })) + "</div>" +
      dite("La Vallée s'efface par paliers. C'est la Veillée qui décide du moment.");
  };
  ACT["v-grain"] = function (el) { A.emettre({ t: "grain_decider", vers: el.getAttribute("data-vers"), accepte: el.getAttribute("data-accepte") === "1" }, { muet: true }); A.rendre(); };

  TAB.cloture = function (c) {
    var e = etat(), R = c.R;
    if (!c.vivant) {
      return '<div class="feu-centre">' + grandFeu(Math.max(1, C.niveauFeu(e.matieres.braises))) + "</div>" + grande("La Veillée est close.") +
        '<div class="prochain">' + A.med(A.hab(R.prochainGardien || e.gardien), { gardien: true }, "grand") + "</div>" + dite(prenom(R.prochainGardien || e.gardien) + " gardera le Feu la prochaine fois.");
    }
    var n = e.tour.ordre.length, prochain = e.tour.ordre[(e.tour.ordre.indexOf(e.gardien) + 1) % n];
    return '<div class="prochain">' + A.med(A.hab(prochain), { gardien: true }, "grand") + "</div>" + grande(prenom(prochain) + " gardera le Feu la prochaine fois.") +
      '<div class="veillee-actions">' + A.bouton("Clore la Veillée", "v-clore", { classe: "principal grand" }) + "</div>";
  };
  ACT["v-clore"] = function () {
    var r = A.emettre({ t: "veillee_clore" }, { muet: true });
    if (!r.ok) { allerA("accords"); S.v.message = X.refus(r.refus); return A.rendre(); }
    S.v = { t: "cloture", revoir: true };
    A.rendre();
  };

  /* ------------------------------------------------------------------ */
  /* L'écran                                                             */
  /* ------------------------------------------------------------------ */
  A.ecrans.veillee = function () {
    var e = etat(), c = contexte();
    if (!c) {
      var tenue = M.veilleeTenueCetteSemaine(e), s0 = '<section class="veillee hors"><div class="veillee-scene"><div class="feu-centre">' + grandFeu(0) + "</div>";
      if (tenue) {
        s0 += grande(X.phrases.veillee_deja) + (e.veillee.precedente ? '<div class="veillee-actions">' + A.bouton("Revoir la dernière Veillée", "v-revoir") + "</div>" : "");
      } else {
        s0 += grande("La Veillée, c'est " + X.JOURS[e.reglages.jourVeillee - 1] + " à " + X.heure(e.reglages.heureVeillee) + ". C'est " + prenom(e.gardien) + " qui ouvre.") +
          '<div class="veillee-actions">' + A.bouton("Ouvrir la Veillée", "v-ouvrir", { classe: "principal grand", data: { express: "0" } }) + A.bouton("Veillée express (5 minutes)", "v-ouvrir", { classe: "grand", data: { express: "1" } }) +
          (e.veillee.precedente ? A.bouton("Revoir la dernière Veillée", "v-revoir") : "") + "</div>" + dite("Si le dimanche est impossible, la Veillée express tient en trois temps : le Feu, les accords, le chantier.");
      }
      return s0 + "</div></section>";
    }
    var R = c.R, seq = c.avant ? ["feu"] : sequence(R, c.vivant);
    if (!S.v.t || seq.indexOf(S.v.t) < 0) S.v.t = S.v.t === "signatures" ? "chantier" : (seq.indexOf(S.v.t) < 0 && S.v.t === "recolte" ? "ecoute" : seq[0]);
    if (seq.indexOf(S.v.t) < 0) S.v.t = seq[0];
    var t = S.v.t, express = R ? R.express : S.v.attente.express;
    var rang = express ? (RANG_EXPRESS[t] !== undefined ? RANG_EXPRESS[t] : 2) : RANG[t];
    var noms = express ? ["Le Feu", "Les accords", "Le chantier"] : PIERRES;
    var s = '<section class="veillee' + (c.vivant ? "" : " revue") + '"><ol class="pierres" aria-label="Les temps de la Veillée">';
    noms.forEach(function (nom, i) {
      s += '<li><button type="button" class="pierre' + (i === rang ? " est-ici" : (i < rang ? " est-passee" : "")) + '" data-action="v-pierre" data-rang="' + i + '" data-dit="' + h(nom + ".") + '"' + (i === rang ? ' aria-current="step"' : "") + ">" +
        Q.picto("pierre") + "<span>" + h(nom) + "</span></button></li>";
    });
    s += "</ol>";
    if (!c.vivant) s += '<p class="revue-mention">La Veillée du ' + h(X.dateLongue(R.date)) + ", relue. Rien ne se saisit ici." + "</p>";
    s += '<div class="veillee-scene tableau-' + t + '" data-defile="veillee">' + TAB[t](c) + (S.v.message ? '<p class="dite message" aria-live="polite">' + h(S.v.message) + "</p>" : "") + "</div>";
    S.v.message = null;
    var gardien = R ? R.gardien : e.gardien;
    s += '<div class="veillee-bas"><span class="gardien" data-dit="' + h(prenom(gardien) + " garde le Feu ce soir.") + '">' + A.med(A.hab(gardien), { gardien: true }) + "<span>" + h(prenom(gardien)) + "<br><small>garde le Feu</small></span></span>";
    if (!c.vivant && S.mode !== "recit") s += A.bouton("Fermer", "v-quitter");
    if (!c.avant && t !== "cloture") s += A.bouton("Suite", "v-suite", { classe: "principal grand suite", data: { cle: "suite" } });
    return s + "</div></section>";
  };
})(window);
