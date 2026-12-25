/* FQ — Le Monde commun. Les mots de la Vallée : dates, nombres en lettres,
   phrases de constat, phrases du Journal, refus. La Vallée constate ; elle
   ne félicite pas. Aucun accès au DOM. */
(function (racine) {
  "use strict";

  var D = racine.FQDonnees, M = racine.FQMoteur;
  var X = {};

  var JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  X.JOURS = JOURS;
  X.MOIS = MOIS;
  X.maj = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
  X.jour = function (iso) { return JOURS[M.jourSemaine(iso) - 1]; };
  X.dateCourte = function (iso) { var p = iso.split("-"); return (+p[2] === 1 ? "1er" : +p[2]) + " " + MOIS[+p[1] - 1]; };
  X.dateLongue = function (iso) { return X.jour(iso) + " " + X.dateCourte(iso); };
  X.dateAn = function (iso) { return X.dateCourte(iso) + " " + iso.slice(0, 4); };
  X.dateComplete = function (iso) { return X.jour(iso) + " " + X.dateAn(iso); };
  X.mois = function (aaaaMm) { var p = aaaaMm.split("-"); return MOIS[+p[1] - 1] + " " + p[0]; };
  X.heure = function (hhmm) { var p = hhmm.split(":"); return +p[0] + " h" + (p[1] === "00" ? "" : " " + p[1]); };
  X.saisons = { hiver: "l'hiver", printemps: "le printemps", ete: "l'été", automne: "l'automne" };
  X.nomsSaisons = { hiver: "Hiver", printemps: "Printemps", ete: "Été", automne: "Automne" };
  X.grains = { geste: "du geste", jour: "du jour", semaine: "de la semaine", saison: "de la saison", eteint: "éteint" };
  X.zones = { rive: "la rive d'en face", colline: "la colline" };

  var UNITES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize",
    "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  var DIZAINES = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
  /* Nombres en toutes lettres dans les phrases dites (§ 9.10) ; au-delà de 69, en chiffres. */
  X.lettres = function (n) {
    if (n < 0 || n !== Math.round(n) || n > 69) return String(n);
    if (n < 20) return UNITES[n];
    var d = Math.floor(n / 10), u = n % 10;
    if (u === 0) return DIZAINES[d];
    if (u === 1) return DIZAINES[d] + " et un";
    return DIZAINES[d] + "-" + UNITES[u];
  };
  X.pluriel = function (n, mot, pl) { return n + " " + (n > 1 ? (pl || mot + "s") : mot); };
  var FEMININS = { "bûche": 1, pierre: 1, braise: 1, fleur: 1, goutte: 1, lanterne: 1, voix: 1, empreinte: 1, semaine: 1, pousse: 1, carte: 1 };
  X.enLettres = function (n, mot, pl, feminin) {
    var l = X.lettres(n);
    if ((feminin || FEMININS[mot]) && n % 10 === 1 && n !== 11) l = l.replace(/un$/, "une");
    return l + " " + (n > 1 ? (pl || mot + "s") : mot);
  };
  X.liste = function (noms) {
    if (noms.length <= 1) return noms[0] || "";
    return noms.slice(0, -1).join(", ") + " et " + noms[noms.length - 1];
  };
  X.prenom = function (e, id) { var h = M.habitant(e, id); return h ? h.prenom : "quelqu'un"; };
  X.prenoms = function (e, ids) { return X.liste(ids.map(function (id) { return X.prenom(e, id); })); };
  X.ruban = function (h) { return D.nomsRubans[h.ruban] || "de couleur"; };

  X.habitude = function (pousse) {
    if (!pousse) return "";
    if (pousse.libelle) return pousse.libelle;
    return D.habitudesParId[pousse.habitude] ? D.habitudesParId[pousse.habitude].libelle : pousse.habitude;
  };
  X.savoir = function (id) { return D.coupsParId[id].libelle; };
  X.nomValeur = function (choix, valeur, ouvrage) {
    if (valeur === null || valeur === undefined) return null;
    if (choix === "emplacement") return D.terrain.nomsEmplacements[valeur] || valeur;
    if (choix === "nom") return "« " + valeur + " »";
    if (choix === "forme") {
      var o = D.ouvragesParId[ouvrage], nom = valeur;
      o.formes.forEach(function (f) { if (f.id === valeur) nom = f.nom; });
      return nom;
    }
    var liste = D.valeursChoix[choix] || [], r = valeur;
    liste.forEach(function (x) { if (x.id === valeur) r = x.nom; });
    return r;
  };
  X.nomOuvrage = function (bati) {
    var s = null;
    bati.signatures.forEach(function (x) { if (x.choix === "nom") s = x.valeur; });
    return s;
  };

  /* ------------------------------------------------------------------ */
  /* Phrases de constat (§ 5.2, § 5.3, § 9.10)                           */
  /* ------------------------------------------------------------------ */
  X.phrases = {
    qui: "Qui l'a fait ? Touche un visage.",
    vallee_dort: "La Vallée dort.",
    vallee_reveil: "La Vallée se réveille. Rien n'a bougé.",
    veillee_deja: "La Veillée de cette semaine a eu lieu.",
    brume: "La Vallée est dans la brume. Elle attend.",
    brume_levee: "La brume se lève. Rien n'a bougé.",
    tas_grandi: "Le tas de bois a grandi.",
    a_plusieurs: "À plusieurs : une bûche de plus.",
    bras_pleins: "Tes bras sont pleins.",
    bras_pleins_deja: "Tes bras sont pleins. La Vallée le saura ; elle ne le compte pas.",
    bras_pleins_dit: "Trois coups de main comptés par jour, pour chacun. Au-delà, la Vallée a besoin d'autres mains.",
    premier_seul: "Première fois tout seul. Un cairn t'attend.",
    empreinte: "Une empreinte sur le sentier. On l'écoutera à la Veillée.",
    fleur: "Une fleur pousse dans la Prairie.",
    fleurs_pleines: "Deux fleurs offertes aujourd'hui. La suivante attendra demain.",
    fleur_a_soi: "Une fleur s'offre à quelqu'un d'autre.",
    goutte: "Une goutte pour ta pousse.",
    deja_bu: "Ta pousse a déjà bu aujourd'hui.",
    feu_pris: "Le Feu a pris.",
    feu_nourri: "Le Feu est bien nourri pour aujourd'hui.",
    feu_plein: "Le Feu est plein : une lanterne s'allume sur le sentier.",
    pierre: "Une pierre de plus.",
    pierre_deja_posee: "La pierre du jour est déjà posée. La réparation compte quand même.",
    retire: "La ligne est retirée. La journée est recomptée.",
    pas_de_chantier: "Pas de chantier. On choisit le prochain à la Veillée.",
    tour: "On habite ici, donc on choisit. Personne ne gagne sa place.",
    grain_jour: "Huit semaines. On peut voir plus large : une brassée par jour pour qui a mis la main à la pâte, au lieu de chaque geste. Les besoins du jour s'en vont.",
    grain_semaine: "Dix-sept semaines. La tablette peut quitter le plan de travail : le dimanche, une seule question — petite, bonne ou grande semaine ?",
    grain_saison: "Trente-cinq semaines. On ne compte plus : une page par mois, et un dernier chantier, un vrai.",
    grain_eteint: "Un an. L'Album est prêt. On éteint la tablette ; la Veillée continue sans elle.",
    grain_fait_jour: "À partir d'aujourd'hui : une brassée par jour.",
    grain_fait_semaine: "La tablette vit dans le tiroir. Elle sort le dimanche.",
    grain_fait_saison: "On ne compte plus. Le dernier chantier est un vrai.",
    grain_fait_eteint: "La Vallée est sur le mur.",
    grain_report: "Dans quatre semaines, alors.",
    chantier_reel: "Le dernier chantier ne se bâtit pas ici.",
    page_mois: "Une page pour ce mois : ce qu'on a fait, ce qu'on a appris.",
    ellipse: "Le temps passe.",
    simule: "simulé dans ce démonstrateur",
    lu: "lu à voix haute dans l'application — simulé ici",
    memo: "mémo vocal — simulé dans ce démonstrateur",
    memo_absent: "mémo vocal non reproduit dans ce démonstrateur",
    toutes_mains_dit: "Journée à toutes mains : tout le monde a mis la main à la pâte."
  };
  var REFUS = {
    vallee_dort: "La Vallée dort.",
    eteint: "La Vallée est sur le mur.",
    grain: "Ce geste ne se saisit plus à ce grain.",
    absent: "Un des visages n'est pas là aujourd'hui.",
    qui: "Qui l'a fait ? Touche un visage.",
    inconnu: "La Vallée ne connaît pas ce geste.",
    fleur_a_soi: "Une fleur s'offre à quelqu'un d'autre.",
    fleurs_pleines: "Deux fleurs offertes aujourd'hui. La suivante attendra demain.",
    deja_bu: "Ta pousse a déjà bu aujourd'hui.",
    pas_de_pousse: "Pas de pousse en ce moment.",
    deja_brassee: "La brassée du jour est déjà prise.",
    deux_visages: "Une réparation se fait à deux : touchez vos deux visages.",
    deja_seul: "C'est déjà noté : tout seul.",
    cairn_eau: "Un cairn se pose sur la terre, pas dans l'eau.",
    cairn_ferme: "Cette terre n'est pas encore ouverte.",
    pas_retirable: "Cette ligne ne se retire pas.",
    ligne_ancienne: "On ne retire que les lignes de la semaine en cours.",
    veillee_deja: "La Veillée de cette semaine a eu lieu.",
    pas_de_veillee: "Cela se décide à la Veillée.",
    deja_fait: "C'est déjà fait pour cette Veillée.",
    express: "La Veillée express saute ce temps.",
    recolte_pleine: "Trois coups de main oubliés au plus, pour chacun.",
    pas_pret: "Le chantier n'est pas prêt.",
    pas_en_attente: "Ce choix est déjà signé.",
    valeur_refusee: "Ce choix n'est pas possible ici.",
    nom_refuse: "Un nom tient en vingt-quatre lettres.",
    chantier_en_cours: "Un seul chantier à la fois.",
    deja_bati: "Chaque ouvrage se bâtit une seule fois.",
    grand_deja: "Un seul grand chantier par saison.",
    egalite: "Égalité. Le Gardien tranche.",
    pas_au_seuil: "Cette pousse n'a pas encore toutes ses gouttes.",
    pas_de_carte: "Pas de carte en cours.",
    carte_en_cours: "Une carte est déjà en cours.",
    carte_non_tirable: "Cette carte n'est plus au paquet.",
    refus_utilise: "On ne change de carte qu'une seule fois.",
    pas_du: "Ce n'est pas encore le moment.",
    a_reecrire: "Un accord est à réécrire avant de clore.",
    pas_a_reecrire: "Cet accord tient encore.",
    trop_accords: "La Charte tient en cinq accords au plus.",
    pas_assez_accords: "La Charte garde au moins trois accords.",
    besoins_bornes: "Entre six et dix besoins du jour.",
    fetes_bornes: "Au moins une fête par liste.",
    date_passee: "La Vallée ne revient pas en arrière.",
    recit_seulement: "Ce saut appartient au récit des Lefèvre."
  };
  X.refus = function (effet) { return REFUS[effet.cle] || "La Vallée ne peut pas faire cela."; };

  /* Petites mains : phrase dite à l'appui long sur le gain (§ 5.3). */
  X.petitesMains = function (e, id, age) {
    return X.prenom(e, id) + " a " + X.lettres(age) + " ans. Pour des petites mains, c'est un plus gros travail. À huit ans, ça s'arrête.";
  };

  /* Constat tiré des effets d'un événement accepté : rend { phrase, dit }. */
  X.constat = function (e, effets, evenement) {
    var cles = {}, vars = {}, gain = null;
    effets.forEach(function (x) {
      if (x.type === "message") { cles[x.cle] = true; vars[x.cle] = x.variables; }
      if (x.type === "gain" && x.matiere === "buches" && gain === null) gain = x.n;
    });
    var morceaux = [], dit = null;
    if (cles.brume_levee) morceaux.push(X.phrases.brume_levee);
    var t = evenement.t;
    if (t === "coup" || t === "vu" || t === "brassee" || t === "recolte") {
      if (cles.empreinte) morceaux.push(X.phrases.empreinte);
      if (cles.bras_pleins && !cles.tas_grandi) {
        morceaux.push(X.phrases.bras_pleins_deja); dit = X.phrases.bras_pleins_dit;
      } else if (cles.tas_grandi) {
        if (!cles.empreinte) morceaux.push(X.phrases.tas_grandi);
        if (cles.a_plusieurs) morceaux.push(X.phrases.a_plusieurs);
        if (cles.petites_mains) dit = X.petitesMains(e, vars.petites_mains.h, vars.petites_mains.age);
        if (cles.bras_pleins) { morceaux.push(X.phrases.bras_pleins); dit = dit || X.phrases.bras_pleins_dit; }
      }
      if (cles.premier_seul) morceaux.push(X.phrases.premier_seul);
      else if (cles.avec) morceaux.push("C'est noté dans ton carnet : avec " + X.prenom(e, vars.avec.par) + ".");
      effets.forEach(function (x) {
        if (x.type === "soleil") morceaux.push("Journée à toutes mains. " + X.maj(X.enLettres(x.n, "bûche")) + " de plus, une par habitant.");
      });
    } else if (t === "fleur") morceaux.push(X.phrases.fleur);
    else if (t === "goutte") {
      if (cles.seuil_atteint) morceaux.push(X.maj(X.lettres(vars.seuil_atteint.n)) + " gouttes. On en parle à la Veillée.");
      else morceaux.push(X.phrases.goutte);
    } else if (t === "braise") morceaux.push(cles.feu_nourri ? X.phrases.feu_nourri : (cles.feu_plein ? X.phrases.feu_plein : X.phrases.feu_pris));
    else if (t === "reparation") morceaux.push(cles.pierre_deja_posee ? X.phrases.pierre_deja_posee : X.phrases.pierre);
    else if (t === "premiere_fois") {
      if (cles.premier_seul) morceaux.push(X.phrases.premier_seul);
      else if (cles.avec) morceaux.push("C'est noté dans ton carnet : avec " + X.prenom(e, vars.avec.par) + ".");
    } else if (t === "annuler") morceaux.push(X.phrases.retire);
    else if (t === "pause") morceaux.push(cles.vallee_dort ? X.phrases.vallee_dort : X.phrases.vallee_reveil);
    else if (t === "invite") morceaux.push(X.prenom(e, vars.invite.h) + " est invité aujourd'hui. Ses coups de main comptent.");
    else if (t === "signer") morceaux.push(X.maj(D.choix[evenement.choix].nom) + ", c'est " + X.prenom(e, vars.signe.h) + ".");
    else if (t === "cairn_poser") morceaux.push("Le cairn est posé.");
    else if (t === "presence_reguliere") morceaux.push("C'est noté. Cela vaut à partir de demain.");
    else if (t === "absence") morceaux.push("C'est noté pour aujourd'hui.");
    else if (t === "reglage") morceaux.push("C'est réglé.");
    else if (t === "page_mois") morceaux.push("La page du mois est gardée.");
    else if (t === "reel_inaugurer") morceaux.push("L'ouvrage est sur la carte.");
    effets.forEach(function (x) {
      if (x.type === "deblocage") {
        morceaux.push({ vergerBanc: "Cinq arbres : un banc et des oiseaux au Verger.", preFleuri: "Vingt fleurs : le pré fleurit.",
          sentierEclaire: "Dix lanternes : le sentier s'éclaire. La lune s'allume au rail.", sentierPremieresFois: "Dix cairns : un sentier relie les premières fois." }[x.id]);
      }
    });
    return { phrase: morceaux.join(" "), dit: dit, gain: gain };
  };

  /* ------------------------------------------------------------------ */
  /* Phrases du Journal (§ 5.7)                                          */
  /* ------------------------------------------------------------------ */
  function verbe(phrase, pluriel) {
    if (!pluriel) return phrase;
    if (phrase.indexOf("s'est occupé") === 0) return "se sont occupés" + phrase.slice(12);
    return phrase.replace(/^a /, "ont ");
  }
  X.ligne = function (e, l) {
    var d = l.donnees, qui;
    switch (l.type) {
      case "installation": return "L'installation : la Vallée s'ouvre. Trois braises.";
      case "coup":
        qui = X.prenoms(e, d.h);
        return qui + " " + verbe(D.coupsParId[d.g].phrase, d.h.length > 1) + "." +
          (l.note === "bras_pleins" ? " Bras pleins : la Vallée le sait, elle ne le compte pas." : "");
      case "recolte":
        qui = X.prenoms(e, d.h);
        return qui + " " + (d.g ? verbe(D.coupsParId[d.g].phrase, d.h.length > 1) : (d.h.length > 1 ? "ont" : "a") + " donné un coup de main") + " (retrouvé à la Veillée).";
      case "toutes_mains": return "Journée à toutes mains : " + X.pluriel(l.gain.buches, "bûche") + ".";
      case "vu": return X.prenoms(e, d.h) + (d.h.length > 1 ? " ont vu que…" : " a vu que…") +
        (l.note === "bras_pleins" ? " Bras pleins : l'empreinte reste, sans bûche." : "");
      case "brassee": return X.prenoms(e, d.h) + " a pris sa brassée du jour.";
      case "fleur": return "Une fleur de " + X.prenom(e, d.de) + " à " + X.prenom(e, d.a) + ".";
      case "goutte": return "Une goutte pour la pousse de " + X.prenom(e, d.h) + ".";
      case "braise": return D.momentsParId[d.m].court + (l.gain.braises === 0 ? " Le Feu est bien nourri pour aujourd'hui." : "");
      case "reparation": return X.prenoms(e, d.h) + " ont réparé." + (l.gain.pierres === 0 ? " La pierre du jour était déjà posée." : "");
      case "premiere_fois":
        /* Un cairn : celui qui signe l'a fait seul, et l'a montré aux autres ; sinon il l'a fait avec quelqu'un. */
        if (l.carnet && l.carnet.cairn && d.avec && d.avec.length) return X.prenom(e, d.h) + " : " + X.savoir(d.s).toLowerCase() + ", tout seul ; montré à " + X.prenoms(e, d.avec) + ".";
        return X.prenom(e, d.h) + " : " + X.savoir(d.s).toLowerCase() + (d.avec && d.avec.length ? ", avec " + X.prenoms(e, d.avec) : ", tout seul") + ".";
      case "pause": return d.active ? "La Vallée dort." : "La Vallée se réveille. Rien n'a bougé.";
      case "signer": return X.maj(D.choix[d.choix].nom) + " " + D.ouvragesParId[d.ouvrage].de + ", c'est " + X.prenom(e, d.h) + " : " + X.nomValeur(d.choix, d.valeur, d.ouvrage) + ".";
      case "zone_nommer": return X.maj(X.zones[d.z]) + " s'appelle « " + d.nom + " », par " + X.prenom(e, d.h) + ".";
      case "page_mois": return "La page de " + X.mois(d.mois) + " : " + d.texte;
      case "reel_inaugurer": return "« " + d.nom + " » est inauguré. Un vrai.";
      case "fete_saison": return "Fête de saison : la Page " + (d.saison === "ete" || d.saison === "hiver" || d.saison === "automne" ? "d'" : "de ") + X.nomsSaisons[d.saison].toLowerCase() + " est gardée.";
      case "grain_decider": return d.accepte ? "On change de grain : " + X.grains[d.vers] + ", dès le " + X.dateCourte(d.effet) + "." : X.phrases.grain_report;
      case "ellipse": return X.phrases.ellipse;
      default: return null;
    }
  };
  /* Une Veillée se résume en une ligne : « La Veillée : 3 braises, 4 pierres, la ruche inaugurée, le pont choisi. » */
  X.veillee = function (e, lignes) {
    var braises = 0, pierres = 0, buches = 0, suite = [];
    lignes.forEach(function (l) {
      braises += l.gain.braises; pierres += l.gain.pierres; buches += l.gain.buches;
      var d = l.donnees;
      if (l.type === "inaugurer") suite.push(D.ouvragesParId[d.ouvrage].le + " " + (/^la |^l'e|^la$/.test(D.ouvragesParId[d.ouvrage].le) && D.ouvragesParId[d.ouvrage].le.indexOf("la ") === 0 ? "inaugurée" : "inauguré"));
      if (l.type === "voter" && d.gagnant) suite.push(D.ouvragesParId[d.gagnant].le + " " + (D.ouvragesParId[d.gagnant].le.indexOf("la ") === 0 ? "choisie" : "choisi"));
      if (l.type === "accord_reecrire") suite.push("un accord réécrit");
      if (l.type === "pousse_reponse" && d.tient) suite.push("un arbre planté pour " + X.prenom(e, d.h));
      if (l.type === "carte_bilan" && d.reussie) suite.push(D.cartesParId[d.carte].un.toLowerCase() + " installé" + (/^Une /.test(D.cartesParId[d.carte].un) ? "e" : (/^Des /.test(D.cartesParId[d.carte].un) ? "s" : "")));
      if (l.type === "fete_saison") suite.push("la Page de saison gardée");
      if (l.type === "grain_decider" && d.accepte) suite.push("le grain " + X.grains[d.vers] + " dès demain");
    });
    var debut = [];
    if (braises) debut.push(X.pluriel(braises, "braise"));
    if (pierres) debut.push(X.pluriel(pierres, "pierre"));
    if (buches) debut.push(X.pluriel(buches, "bûche"));
    var tout = debut.concat(suite);
    return "La Veillée" + (tout.length ? " : " + tout.join(", ") + "." : ".");
  };

  racine.FQTextes = X;
})(typeof window !== "undefined" ? window : globalThis);
