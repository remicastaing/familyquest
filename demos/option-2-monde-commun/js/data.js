/* FQ — Le Monde commun. Données du démonstrateur : familles fictives,
   catalogues (§ 9 du dossier de réalisation), tables des ellipses (§ 8)
   et scénario du mode Récit (§ 7). Aucune logique de règle ici : voir
   js/engine.js. Les identifiants sont propres à chaque catalogue
   (« repas » est un coup de main ET un moment ; « sortie » un moment ET
   une fête). */
(function (racine) {
  "use strict";

  var D = {};

  D.CLE_STOCKAGE = "fq-monde-commun-v1";

  /* ------------------------------------------------------------------ */
  /* § 9.1 — Coups de main (27) et savoir-faire ★ (12)                   */
  /* ------------------------------------------------------------------ */
  function coup(id, libelle, phrase, age, duree, buches, etoile, parent, picto) {
    return { id: id, libelle: libelle, phrase: phrase, age: age, duree: duree,
             buches: buches, etoile: !!etoile, parent: !!parent, picto: picto || id };
  }
  D.coups = [
    coup("poules", "Nourrir les poules", "a nourri les poules", 5, 5, 1),
    coup("table", "Mettre la table", "a mis la table", 5, 5, 1),
    coup("debarrasser", "Débarrasser la table", "a débarrassé", 5, 5, 1),
    coup("compost", "Sortir le compost, les poubelles", "a sorti le compost", 7, 5, 1),
    coup("lave_vaisselle", "Vider le lave-vaisselle", "a vidé le lave-vaisselle", 7, 10, 2),
    coup("linge", "Étendre ou plier le linge", "a étendu ou plié le linge", 7, 15, 2, true),
    coup("bois", "Rentrer le bois", "a rentré le bois", 8, 10, 2),
    coup("arroser", "Arroser le potager, les plantes", "a arrosé", 8, 10, 2),
    coup("ranger", "Ranger une pièce commune", "a rangé une pièce commune", 6, 10, 2),
    coup("aspirateur", "Passer l'aspirateur ou le balai", "a passé le balai", 8, 15, 2),
    coup("gouter", "Préparer le goûter pour tous", "a préparé le goûter", 7, 10, 2, true),
    coup("machine", "Lancer une machine", "a lancé une machine", 9, 10, 2, true),
    coup("salle_de_bains", "Nettoyer le lavabo, la salle de bains", "a nettoyé la salle de bains", 9, 15, 2),
    coup("cuisiner", "Cuisiner un plat chaud", "a cuisiné un plat chaud", 10, 30, 3, true),
    coup("reparer", "Réparer, bricoler, visser", "a réparé", 9, 20, 3, true),
    coup("courses", "Faire les courses, aller à la déchetterie", "a fait les courses", 6, 45, 3),
    coup("repas", "Préparer le repas du soir", "a préparé le repas", 18, 30, 3, false, true, "marmite"),
    coup("lessive", "Faire une lessive complète", "a fait une lessive", 18, 20, 3, false, true),
    coup("conduire", "Conduire aux activités", "a conduit", 18, 30, 3, false, true),
    coup("papiers", "Papiers, rendez-vous, inscriptions", "s'est occupé des papiers", 18, 10, 2, false, true),
    coup("draps", "Changer les draps", "a changé les draps", 8, 15, 2, true),
    coup("gateau", "Faire un gâteau", "a fait un gâteau", 8, 30, 3, true),
    coup("poulailler", "Nettoyer le poulailler ou la litière", "a nettoyé le poulailler", 8, 20, 3, true),
    coup("poele", "Allumer le poêle ou le feu", "a allumé le poêle", 11, 10, 2, true),
    coup("recoudre", "Recoudre un bouton", "a recousu un bouton", 9, 10, 2, true),
    coup("ampoule", "Changer une ampoule ou une pile", "a changé une ampoule", 9, 5, 1, true),
    coup("repasser", "Repasser un vêtement", "a repassé", 11, 15, 2, true)
  ];
  D.coupsParId = {};
  D.coups.forEach(function (c) { D.coupsParId[c.id] = c; });
  D.savoirs = D.coups.filter(function (c) { return c.etoile; }).map(function (c) { return c.id; });

  /* ------------------------------------------------------------------ */
  /* § 9.2 — Habitudes pour les pousses                                  */
  /* ------------------------------------------------------------------ */
  D.habitudes = [
    { id: "pyjama", libelle: "Mettre son pyjama seul", age: 5, parent: false },
    { id: "dents", libelle: "Se brosser les dents sans rappel", age: 6, parent: false },
    { id: "linge_sale", libelle: "Mettre son linge sale au panier", age: 5, parent: false },
    { id: "gourde", libelle: "Remplir sa gourde le matin", age: 6, parent: false },
    { id: "cartable", libelle: "Préparer son cartable la veille", age: 7, parent: false },
    { id: "devoirs", libelle: "Commencer ses devoirs à l'heure choisie", age: 7, parent: false },
    { id: "telephone", libelle: "Poser son téléphone au panier à 21 h", age: 11, parent: false },
    { id: "asseoir", libelle: "S'asseoir dix minutes en rentrant du travail", age: 18, parent: true },
    { id: "coucher", libelle: "Se coucher avant 23 h", age: 18, parent: true },
    { id: "etabli", libelle: "Ranger l'établi ou le bureau chaque soir", age: 18, parent: true }
  ];
  D.habitudesParId = {};
  D.habitudes.forEach(function (h) { D.habitudesParId[h.id] = h; });

  /* § 9.3 — Essences du Verger, dans l'ordre de plantation.             */
  D.essences = [
    { id: "pommier", nom: "pommier", houppier: "rond", fruit: "#B9382B" },
    { id: "poirier", nom: "poirier", houppier: "rond", fruit: "#D9B441" },
    { id: "cerisier", nom: "cerisier", houppier: "rond", fruit: "#C4213A", paires: true },
    { id: "prunier", nom: "prunier", houppier: "rond", fruit: "#6C4A8A" },
    { id: "noisetier", nom: "noisetier", houppier: "touffe", fruit: "#A9793F" },
    { id: "noyer", nom: "noyer", houppier: "large", fruit: "#8FA35A" },
    { id: "figuier", nom: "figuier", houppier: "large", fruit: "#7A4E7E" },
    { id: "cognassier", nom: "cognassier", houppier: "rond", fruit: "#E0B43A" },
    { id: "pecher", nom: "pêcher", houppier: "rond", fruit: "#E79A86" },
    { id: "amandier", nom: "amandier", houppier: "touffe", fruit: "#CBB98A" },
    { id: "chataignier", nom: "châtaignier", houppier: "large", fruit: "#7D6A2E" },
    { id: "sureau", nom: "sureau", houppier: "touffe", fruit: "#2E2A3A" },
    { id: "mirabellier", nom: "mirabellier", houppier: "rond", fruit: "#E6C23C" },
    { id: "neflier", nom: "néflier", houppier: "touffe", fruit: "#B98A4A" },
    { id: "abricotier", nom: "abricotier", houppier: "rond", fruit: "#E59A3C" },
    { id: "tilleul", nom: "tilleul", houppier: "large", fruit: "#C9C56A" }
  ];

  /* ------------------------------------------------------------------ */
  /* § 9.4 — Ouvrages (12), tailles, choix à signer                      */
  /* ------------------------------------------------------------------ */
  function ouvrage(id, nom, le, de, taille, saisons, pose, teinte, formes, echo) {
    return { id: id, nom: nom, le: le, de: de, taille: taille, saisons: saisons, pose: pose,
             teinte: teinte, formes: formes, echo: echo || null };
  }
  var TOUTES = ["hiver", "printemps", "ete", "automne"];
  D.ouvrages = [
    ouvrage("banc", "Le banc près du Feu", "le banc", "du banc", "petit", TOUTES, "terre", "ocre",
      [{ id: "planches", nom: "banc droit" }, { id: "rond", nom: "banc circulaire" }, { id: "dossier", nom: "banc à dossier sculpté" }]),
    ouvrage("ruche", "La ruche", "la ruche", "de la ruche", "petit", TOUTES, "terre", "ocre",
      [{ id: "tronc", nom: "tronc creux" }, { id: "paille", nom: "dôme tressé" }, { id: "cadres", nom: "caisse à toit" }], "planter des fleurs à abeilles"),
    ouvrage("cabane", "La cabane à livres", "la cabane à livres", "de la cabane à livres", "petit", TOUTES, "terre", "bleu",
      [{ id: "maisonnette", nom: "maisonnette sur pied" }, { id: "niches", nom: "tronc à niches" }, { id: "auvent", nom: "étagère sous auvent" }], "une étagère commune"),
    ouvrage("pont", "Le pont", "le pont", "du pont", "ouvrage", TOUTES, "gue", "ocre",
      [{ id: "arche", nom: "arche en bois" }, { id: "cordes", nom: "passerelle à cordes" }, { id: "dalles", nom: "pierres plates" }]),
    ouvrage("moulin", "Le moulin", "le moulin", "du moulin", "ouvrage", ["hiver", "automne"], "rive", "rouge",
      [{ id: "eau", nom: "roue à aubes" }, { id: "vent", nom: "moulin à ailes" }, { id: "tour", nom: "tour ronde" }], "faire du pain"),
    ouvrage("serre", "La serre", "la serre", "de la serre", "ouvrage", ["printemps"], "terre", "blanc",
      [{ id: "deux_pans", nom: "serre à deux pans" }, { id: "dome", nom: "serre en dôme" }, { id: "adossee", nom: "serre adossée" }], "des semis"),
    ouvrage("embarcadere", "L'embarcadère", "l'embarcadère", "de l'embarcadère", "ouvrage", ["printemps", "ete"], "rive", "ocre",
      [{ id: "droit", nom: "ponton droit" }, { id: "barque", nom: "ponton en L et barque" }, { id: "couvert", nom: "ponton à auvent" }]),
    ouvrage("kiosque", "Le kiosque à musique", "le kiosque", "du kiosque", "ouvrage", ["ete"], "terre", "rose",
      [{ id: "rond", nom: "kiosque rond à toit pointu" }, { id: "carre", nom: "kiosque carré" }, { id: "coquille", nom: "kiosque en coquille" }], "une soirée musique"),
    ouvrage("refuge", "Le refuge", "le refuge", "du refuge", "grand", ["hiver"], "terre", "rouge",
      [{ id: "chalet", nom: "chalet à toit pentu" }, { id: "pilotis", nom: "cabane sur pilotis" }, { id: "lauzes", nom: "refuge de pierre" }]),
    ouvrage("observatoire", "L'observatoire", "l'observatoire", "de l'observatoire", "grand", ["printemps"], "terre", "bleu",
      [{ id: "coupole", nom: "tour à coupole" }, { id: "arbre", nom: "plateforme dans un arbre" }, { id: "lunette", nom: "lunette sur un rocher" }], "une nuit des étoiles"),
    ouvrage("grande_roue", "La grande roue", "la grande roue", "de la grande roue", "grand", ["ete"], "terre", "rose",
      [{ id: "nacelles", nom: "roue à nacelles" }, { id: "godets", nom: "roue à eau" }, { id: "manege", nom: "roue basse" }]),
    ouvrage("halle", "La halle", "la halle", "de la halle", "grand", ["automne"], "terre", "vert",
      [{ id: "piliers", nom: "halle à piliers de bois" }, { id: "arcades", nom: "halle à arcades" }, { id: "tente", nom: "grande tente" }], "un repas avec invités")
  ];
  D.ouvragesParId = {};
  D.ouvrages.forEach(function (o) { D.ouvragesParId[o.id] = o; });

  D.tailles = {
    petit:   { nom: "petit ouvrage", taux: 10, pierres: 3,  braises: 3,  choix: ["emplacement", "forme", "nom"], liste: "petit" },
    ouvrage: { nom: "ouvrage",       taux: 30, pierres: 10, braises: 6,  choix: ["emplacement", "forme", "couleur", "detail", "nom"], liste: "ouvrage" },
    grand:   { nom: "grand ouvrage", taux: 60, pierres: 20, braises: 12, choix: ["emplacement", "forme", "couleur", "detail", "plantation", "enseigne", "nom"], liste: "saison" }
  };

  D.choix = {
    emplacement: { nom: "l'emplacement", question: "où la poses-tu ?" },
    forme:       { nom: "la forme", question: "quelle forme ?" },
    couleur:     { nom: "la couleur", question: "quelle couleur ?" },
    detail:      { nom: "le détail", question: "quel détail ?" },
    plantation:  { nom: "la plantation", question: "que plante-t-on au pied ?" },
    enseigne:    { nom: "l'enseigne", question: "quelle enseigne ?" },
    nom:         { nom: "le nom", question: "quel nom ?" }
  };
  D.couleurs = [
    { id: "rose", nom: "rose", code: "#D98CA0" }, { id: "ocre", nom: "ocre", code: "#D9A441" },
    { id: "bleu", nom: "bleu", code: "#5E8FB0" }, { id: "vert", nom: "vert", code: "#6E9B6A" },
    { id: "rouge", nom: "rouge", code: "#B9553F" }, { id: "blanc", nom: "blanc cassé", code: "#EFE8D8" }
  ];
  D.details = [
    { id: "girouette", nom: "une girouette en forme de poule" }, { id: "fanion", nom: "un fanion" },
    { id: "lanterne", nom: "une lanterne" }, { id: "nichoir", nom: "un nichoir" },
    { id: "cloche", nom: "une cloche" }, { id: "jardiniere", nom: "une jardinière" }
  ];
  D.plantations = [
    { id: "fougeres", nom: "des fougères" }, { id: "tournesols", nom: "des tournesols" }, { id: "roseaux", nom: "des roseaux" }
  ];
  D.enseignes = [
    { id: "soleil", nom: "un soleil" }, { id: "lune", nom: "une lune" }, { id: "etoile", nom: "une étoile" },
    { id: "poule", nom: "une poule" }, { id: "feuille", nom: "une feuille" }, { id: "vague", nom: "une vague" }
  ];
  D.valeursChoix = { couleur: D.couleurs, detail: D.details, plantation: D.plantations, enseigne: D.enseignes };

  /* ------------------------------------------------------------------ */
  /* § 9.5 — Fêtes (catalogue « fetes », distinct des moments)           */
  /* ------------------------------------------------------------------ */
  D.fetes = [
    { id: "crepes", nom: "Crêpes d'inauguration", court: "crêpes", liste: "petit" },
    { id: "chocolat", nom: "Chocolat chaud et histoire lue à tous", court: "chocolat chaud et histoire", liste: "petit" },
    { id: "dessert_vote", nom: "Dessert choisi par vote", court: "dessert choisi par vote", liste: "petit" },
    { id: "lecture", nom: "Lecture à voix haute", court: "lecture à voix haute", liste: "petit" },
    { id: "film_matelas", nom: "Soirée film sur matelas au salon", court: "soirée film sur matelas", liste: "ouvrage" },
    { id: "feu_jardin", nom: "Feu au jardin", court: "feu au jardin", liste: "ouvrage" },
    { id: "diner_envers", nom: "Dîner à l'envers (dessert d'abord)", court: "dîner à l'envers", liste: "ouvrage" },
    { id: "promenade_nuit", nom: "Promenade de nuit", court: "promenade de nuit", liste: "ouvrage" },
    { id: "sortie", nom: "Sortie choisie ensemble", court: "sortie choisie ensemble", liste: "saison" },
    { id: "visite", nom: "Inviter grands-parents ou cousins à visiter la Vallée", court: "visite des grands-parents ou des cousins", liste: "saison" }
  ];
  D.fetesParId = {};
  D.fetes.forEach(function (f) { D.fetesParId[f.id] = f; });

  /* ------------------------------------------------------------------ */
  /* § 9.6 — Cartes de la semaine (20)                                   */
  /* place : { sur: id d'ouvrage, dx, dy } avec repli [x, y], ou [x, y]  */
  /* ------------------------------------------------------------------ */
  function carte(id, nom, un, invitation, installe, place, repli, limite) {
    return { id: id, nom: nom, un: un, invitation: invitation, installe: installe,
             place: place, repli: repli || null, limite: limite || "semaine" };
  }
  D.cartes = [
    carte("herisson", "Le hérisson", "Un hérisson", "Quelqu'un apprend quelque chose de nouveau à quelqu'un.", "un hérisson sous la ruche", { sur: "ruche", dx: 30, dy: 6 }, [90, 455]),
    carte("cigogne", "La cigogne", "Une cigogne", "Trois repas pris à table tous ensemble.", "un nid sur son poteau", [265, 170]),
    carte("castor", "Le castor", "Un castor", "Deux coups de main faits à trois ou plus.", "un barrage sur la rivière", [500, 205]),
    carte("chouette", "La chouette", "Une chouette", "Une soirée sans aucun écran pour tous.", "une chouette au moulin", { sur: "moulin", dx: -14, dy: -78 }, [238, 130]),
    carte("hirondelles", "Les hirondelles", "Un vol d'hirondelles", "Cinq « J'ai vu que… » dans la semaine.", "un vol d'hirondelles", [700, 50]),
    carte("renard", "Le renard", "Un renard", "Chacun essaie un besoin du jour qu'il n'a jamais pris.", "un renard à la lisière", [30, 350], null, "geste"),
    carte("lucioles", "Les lucioles", "Des lucioles", "Une promenade tous ensemble à la nuit tombée.", "des lucioles sur la Prairie", [150, 440]),
    carte("tortue", "La tortue", "Une tortue", "Une semaine sans dire « dépêche-toi » le matin (les parents).", "une tortue près de l'eau", [650, 520]),
    carte("rouge_gorge", "Le rouge-gorge", "Un rouge-gorge", "Chacun offre une fleur à quelqu'un qui n'en a jamais reçu de lui.", "un rouge-gorge sur le tas de bois", [410, 368]),
    carte("blaireau", "Le blaireau", "Un blaireau", "Un accord de la Charte est réécrit.", "un terrier", [60, 565]),
    carte("ecureuil", "L'écureuil", "Un écureuil", "On range ensemble un coin commun, dix minutes au minuteur.", "un écureuil dans le premier arbre du Verger", { arbre: 0 }, [238, 262]),
    carte("abeilles", "Les abeilles", "Un essaim", "Une recette faite à trois ou plus, de l'épluchage à la vaisselle.", "un essaim autour de la ruche", { sur: "ruche", dx: -26, dy: -44 }, [220, 470]),
    carte("heron", "Le héron", "Un héron", "Un quart d'heure dehors tous ensemble, sans rien faire d'utile.", "un héron dans la rivière", [340, 95]),
    carte("loutre", "La loutre", "Une loutre", "Un jeu choisi par le plus jeune, joué par tous.", "une loutre dans la rivière", [605, 420]),
    carte("pic_vert", "Le pic-vert", "Un pic-vert", "Quelqu'un répare un objet au lieu de le jeter, et montre comment.", "un pic-vert sur le deuxième arbre du Verger", { arbre: 1 }, [455, 280]),
    carte("grenouilles", "Les grenouilles", "Des grenouilles", "Une soirée où l'on chante ou écoute de la musique ensemble.", "des grenouilles sur l'embarcadère", { sur: "embarcadere", dx: 30, dy: 4 }, [815, 545]),
    carte("chevreuil", "Le chevreuil", "Un chevreuil", "Chacun se joint une fois à ce qu'un autre est en train de faire.", "un chevreuil à la lisière", [30, 210]),
    carte("mesange", "La mésange", "Une mésange", "Un parent demande à un enfant de lui apprendre quelque chose.", "une mésange sur le banc du Verger", { banc: true }, [70, 120]),
    carte("lievre", "Le lièvre", "Un lièvre", "Une lettre ou un dessin fait à plusieurs pour quelqu'un de la famille qui habite loin.", "un lièvre dans la Prairie", [60, 500]),
    carte("martin_pecheur", "Le martin-pêcheur", "Un martin-pêcheur", "On invite quelqu'un à manger, et tout le monde prépare.", "un martin-pêcheur sur le garde-corps du pont", { sur: "pont", dx: 20, dy: -30 }, [560, 250])
  ];
  D.cartesParId = {};
  D.cartes.forEach(function (c) { D.cartesParId[c.id] = c; });

  /* ------------------------------------------------------------------ */
  /* § 9.7 — Moments partagés (catalogue « moments »)                    */
  /* ------------------------------------------------------------------ */
  D.moments = [
    { id: "repas", libelle: "Un repas pris ensemble, sans écran", court: "Un repas ensemble.", braises: 1, picto: "m_repas" },
    { id: "histoire", libelle: "Une histoire du soir, un moment à deux", court: "Une histoire du soir.", braises: 1, picto: "m_histoire" },
    { id: "jeu", libelle: "Un jeu de société, une cuisine à plusieurs", court: "Un jeu ensemble.", braises: 2, picto: "m_jeu" },
    { id: "sortie", libelle: "Une sortie, une promenade", court: "Une sortie ensemble.", braises: 2, picto: "m_sortie" }
  ];
  D.momentsParId = {};
  D.moments.forEach(function (m) { D.momentsParId[m.id] = m; });
  D.BRAISES_VEILLEE = 3;
  D.BRAISES_JOUR = 3;
  D.FEU_PLEIN = 20;
  D.FLEURS_JOUR = 2;
  D.RECOLTE_MAX = 3;
  D.BRASSEE = 2;
  D.SEMAINE = { petite: 6, bonne: 9, grande: 12 };
  D.SEUIL_POUSSE = 15;
  D.PAS_ENCORE = 5;
  D.LANTERNES_DESSINEES = 40;

  D.gestesDeFleur = [
    "aider un plus petit à s'habiller ou à lacer", "consoler quelqu'un", "expliquer un devoir",
    "prêter ou partager sans qu'on le demande", "montrer un savoir-faire", "écouter celui qui a eu une mauvaise journée"
  ];

  /* § 9.8 — Accords-types pour la Charte (10)                           */
  D.accordsTypes = [
    { id: "at1", texte: "À table, pas d'écran — pour tous.", consequence: "l'écran sort de la pièce" },
    { id: "at2", texte: "Quand ça chauffe, on se sépare, puis on répare.", consequence: "la réparation est un acte" },
    { id: "at3", texte: "À 21 h, les téléphones dorment au panier, parents compris.", consequence: "le lendemain, panier à 20 h 30" },
    { id: "at4", texte: "Écrans : chacun retourne son sablier (30 min en semaine).", consequence: "les minutes dépassées sont rendues le lendemain" },
    { id: "at5", texte: "On frappe avant d'entrer dans une chambre.", consequence: "on ressort et on recommence" },
    { id: "at6", texte: "Dans la chambre partagée, on demande avant de toucher.", consequence: "on remet comme c'était" },
    { id: "at7", texte: "Le matin, personne ne crie : un minuteur sonne à l'heure du départ.", consequence: "on en parle à la Veillée" },
    { id: "at8", texte: "On ne se moque pas de ce que quelqu'un a mal fait.", consequence: "on refait ensemble" },
    { id: "at9", texte: "Ce qui est sorti dans une pièce commune est rangé avant le dîner.", consequence: "l'objet attend au panier jusqu'au lendemain" },
    { id: "at10", texte: "Chacun peut dire « pas maintenant » une fois par jour, et dire quand.", consequence: "on tient l'heure annoncée" }
  ];

  /* § 9.10 — Voix proposées (mémo vocal simulé)                         */
  D.voixVu = [
    "J'ai vu que le panier à bois était vide, alors je l'ai rempli.",
    "J'ai vu que les chaussures traînaient dans l'entrée, alors je les ai rangées.",
    "J'ai vu que la table était collante, alors j'ai passé l'éponge."
  ];
  D.voixFleur = ["Merci de m'avoir aidé.", "Merci, tu m'as bien dépanné.", "Merci d'avoir pensé à moi."];

  /* ------------------------------------------------------------------ */
  /* § 6.4 — Terrain de la carte (géométrie partagée moteur / dessin)    */
  /* ------------------------------------------------------------------ */
  var T = {};
  T.riviere = [
    [[300, 40], [360, 140], [500, 180], [540, 255]],
    [[540, 255], [580, 335], [560, 400], [660, 460]],
    [[660, 460], [740, 510], [860, 515], [940, 600]]
  ];
  T.riviereLargeur = 44;
  T.feu = [350, 345];
  T.tasBois = [410, 385];
  T.tasPierres = [290, 390];
  T.chantier = [455, 300];
  T.attente = [510, 290];
  T.cairnAttente = [380, 320];
  T.prairie = { cx: 190, cy: 485, rx: 160, ry: 80 };
  T.colline = { cx: 1030, cy: 170, rx: 150, ry: 100 };
  T.emplacements = {
    G1: { x: 428, y: 157, genre: "gue", zone: "natale" },
    G2: { x: 578, y: 365, genre: "gue", zone: "natale" },
    G3: { x: 800, y: 517, genre: "gue", zone: "natale" },
    B1: { x: 385, y: 175, genre: "rive", zone: "natale" },
    B2: { x: 520, y: 300, genre: "rive", zone: "natale" },
    B3: { x: 615, y: 475, genre: "rive", zone: "natale" },
    B4: { x: 740, y: 560, genre: "rive", zone: "natale" },
    P1: { x: 90, y: 430, genre: "terre", zone: "natale" },
    P2: { x: 250, y: 440, genre: "terre", zone: "natale" },
    P3: { x: 140, y: 540, genre: "terre", zone: "natale" },
    P4: { x: 300, y: 545, genre: "terre", zone: "natale" },
    C1: { x: 255, y: 330, genre: "terre", zone: "natale" },
    C2: { x: 440, y: 450, genre: "terre", zone: "natale" },
    C3: { x: 300, y: 265, genre: "terre", zone: "natale" },
    R1: { x: 640, y: 120, genre: "terre", zone: "rive" },
    R2: { x: 720, y: 260, genre: "terre", zone: "rive" },
    R3: { x: 900, y: 420, genre: "terre", zone: "rive" },
    R4: { x: 1040, y: 470, genre: "terre", zone: "rive" },
    K1: { x: 1010, y: 160, genre: "terre", zone: "colline" },
    K2: { x: 1110, y: 250, genre: "terre", zone: "colline" },
    K3: { x: 930, y: 215, genre: "terre", zone: "colline" },
    FEU: { x: 350, y: 345, genre: "feu", zone: "natale" }
  };
  T.nomsEmplacements = {
    G1: "le gué du haut", G2: "le gué du milieu", G3: "le gué du bas",
    B1: "la berge du haut", B2: "la berge du coude", B3: "la berge du bas", B4: "la berge de l'aval",
    P1: "le bord de la Prairie", P2: "la Prairie", P3: "le bas de la Prairie", P4: "le pré du sentier",
    C1: "la clairière", C2: "la clairière du bas", C3: "la clairière du Verger",
    R1: "le haut de la rive d'en face", R2: "la rive d'en face", R3: "le pré d'en face", R4: "le bout du pré d'en face",
    K1: "le sommet de la colline", K2: "le versant de la colline", K3: "le pied de la colline",
    FEU: "le tour du Feu"
  };
  function bezier(c, t) {
    var u = 1 - t;
    return [
      u * u * u * c[0][0] + 3 * u * u * t * c[1][0] + 3 * u * t * t * c[2][0] + t * t * t * c[3][0],
      u * u * u * c[0][1] + 3 * u * u * t * c[1][1] + 3 * u * t * t * c[2][1] + t * t * t * c[3][1]
    ];
  }
  T.bezier = bezier;
  T.pointsRiviere = [];
  T.riviere.forEach(function (c) {
    for (var i = 0; i <= 24; i++) T.pointsRiviere.push(bezier(c, i / 24));
  });
  /* x de la rivière à la hauteur y (la rivière descend de gauche à droite). */
  T.xRiviere = function (y) {
    var p = T.pointsRiviere, i;
    if (y <= p[0][1]) return p[0][0] - (p[0][1] - y) * 0.6;
    for (i = 1; i < p.length; i++) {
      if (p[i][1] >= y) {
        var a = p[i - 1], b = p[i], k = (y - a[1]) / ((b[1] - a[1]) || 1);
        return a[0] + (b[0] - a[0]) * k;
      }
    }
    return p[p.length - 1][0];
  };
  T.distanceRiviere = function (x, y) {
    var d = Infinity;
    T.pointsRiviere.forEach(function (p) {
      var e = Math.sqrt((p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y));
      if (e < d) d = e;
    });
    return d;
  };
  /* Zone d'un point : "eau", "colline", "rive" (d'en face) ou "natale". */
  T.zoneDe = function (x, y) {
    if (x < 8 || x > 1192 || y < 72 || y > 592) return "hors";
    if (T.distanceRiviere(x, y) < T.riviereLargeur / 2 + 6) return "eau";
    if (x > T.xRiviere(y)) {
      var c = T.colline, dx = (x - c.cx) / c.rx, dy = (y - c.cy) / c.ry;
      if (dx * dx + dy * dy <= 1) return "colline";
      return "rive";
    }
    return "natale";
  };
  D.terrain = T;

  /* ------------------------------------------------------------------ */
  /* Familles (état de fin de J0 : § 3 et § 9.11)                        */
  /* ------------------------------------------------------------------ */
  function tousSauf(sauf) {
    var s = {};
    D.savoirs.forEach(function (id) {
      if (sauf.indexOf(id) < 0) s[id] = { etat: "seul", montrePar: [], depuis: null };
    });
    return s;
  }
  function habitant(id, prenom, naissance, adulte, ruban, marque) {
    return { id: id, prenom: prenom, naissance: naissance, adulte: adulte, ruban: ruban, marque: marque,
             quotite: 1, invite: false, inviteLe: null };
  }
  function pousse(habitude, libelle) {
    return { habitude: habitude, libelle: libelle || null, gouttes: 0, seuil: 15, depuis: "2027-01-10" };
  }
  function accord(id, modele, texte, consequence) {
    return { id: id, modele: modele, texte: texte, consequence: consequence, version: 1, nonTenuDeSuite: 0, aReecrire: false };
  }

  D.familles = {
    lefevre: {
      famille: { id: "lefevre", nom: "Lefèvre", installeLe: "2027-01-10", lundi1: "2027-01-11" },
      habitants: [
        habitant("zoe", "Zoé", "2020-05-14", false, "#E0A526", "spirale"),
        habitant("malo", "Malo", "2017-09-03", false, "#B5432E", "eclair"),
        habitant("lena", "Léna", "2014-03-22", false, "#75508F", "croissant"),
        habitant("aurelie", "Aurélie", "1988-06-30", true, "#1F7772", "feuille"),
        habitant("david", "David", "1984-11-08", true, "#33507E", "equerre")
      ],
      besoins: [
        { id: "poules_matin", geste: "poules", moment: "matin" },
        { id: "poules_soir", geste: "poules", moment: "soir" },
        { id: "table", geste: "table", moment: null },
        { id: "debarrasser", geste: "debarrasser", moment: null },
        { id: "lave_vaisselle", geste: "lave_vaisselle", moment: null },
        { id: "linge", geste: "linge", moment: null },
        { id: "bois", geste: "bois", moment: null },
        { id: "compost", geste: "compost", moment: null }
      ],
      fetes: { petit: ["crepes", "chocolat"], ouvrage: ["film_matelas", "feu_jardin"], saison: ["sortie"] },
      charte: [
        accord("a1", "at1", "À table, pas d'écran, pour les cinq.", "l'écran sort de la pièce"),
        accord("a2", "at2", "Quand ça chauffe, on se sépare, puis on répare.", "la réparation est un acte"),
        accord("a3", "at3", "À 21 h, les téléphones dorment au panier, parents compris.", "le lendemain, panier à 20 h 30")
      ],
      chantier: "ruche",
      pousses: { zoe: pousse("pyjama"), malo: pousse("cartable"), lena: pousse("gourde"), aurelie: pousse("asseoir"), david: pousse("coucher") },
      savoirs: {
        zoe: {}, malo: {},
        lena: { gouter: { etat: "seul", montrePar: [], depuis: null } },
        aurelie: tousSauf(["reparer"]),
        david: tousSauf(["recoudre", "repasser"])
      },
      vote: { zoe: "ruche", malo: "ruche", david: "banc", aurelie: "cabane", lena: null }
    },
    benali_rousseau: {
      famille: { id: "benali_rousseau", nom: "Benali-Rousseau", installeLe: "2027-01-10", lundi1: "2027-01-11" },
      habitants: [
        habitant("noe", "Noé", "2019-10-02", false, "#DD8233", "etoile"),
        habitant("ines", "Inès", "2016-04-18", false, "#1F7772", "noeud"),
        habitant("samia", "Samia", "1987-08-11", true, "#75508F", "feuille"),
        habitant("thomas", "Thomas", "1986-02-25", true, "#33507E", "chevrons")
      ],
      besoins: [
        { id: "table", geste: "table", moment: null },
        { id: "debarrasser", geste: "debarrasser", moment: null },
        { id: "lave_vaisselle", geste: "lave_vaisselle", moment: null },
        { id: "linge", geste: "linge", moment: null },
        { id: "ranger", geste: "ranger", moment: null },
        { id: "arroser", geste: "arroser", moment: null }
      ],
      fetes: { petit: ["lecture", "dessert_vote"], ouvrage: ["promenade_nuit", "diner_envers"], saison: ["sortie"] },
      charte: [
        accord("a1", "at6", "Dans la chambre partagée, on demande avant de toucher.", "on remet comme c'était"),
        accord("a2", "at1", "À table, pas d'écran — pour tous.", "l'écran sort de la pièce"),
        accord("a3", "at8", "On ne se moque pas de ce que quelqu'un a mal fait.", "on refait ensemble")
      ],
      chantier: "cabane",
      pousses: {
        noe: pousse("devoirs"),
        ines: pousse("libre", "Lire dix minutes avant d'éteindre"),
        samia: pousse("libre", "Ne plus corriger de copies après 21 h"),
        thomas: pousse("libre", "Fermer l'ordinateur à 18 h les jours de télétravail")
      },
      savoirs: {
        noe: {},
        ines: { gouter: { etat: "seul", montrePar: [], depuis: null }, linge: { etat: "seul", montrePar: [], depuis: null } },
        samia: tousSauf(["reparer"]),
        thomas: tousSauf(["recoudre"])
      },
      vote: { noe: "cabane", ines: "cabane", samia: "ruche", thomas: "banc" }
    }
  };

  /* Marques des habitants (§ 6.5 et § 9.11), viewBox 0 0 48 48.         */
  D.marques = {
    spirale: { d: "M24 25 c0-3 5-3 5 1 c0 6-10 6-10-1 c0-9 15-9 15 1 c0 12-20 12-20-2 c0-13 24-13 25 2", nom: "une spirale" },
    eclair: { d: "M30 6 L16 26 L27 26 L18 42", nom: "un éclair" },
    croissant: { d: "M31 8 a16 16 0 1 0 8 26 a12 12 0 1 1 -8 -26", point: [35, 14], nom: "un croissant et un point" },
    feuille: { d: "M10 38 C10 18 26 8 40 10 C40 28 28 40 10 38 M10 38 L30 20", nom: "une feuille" },
    equerre: { d: "M12 10 L12 38 L40 38 M12 28 L22 38", nom: "une équerre" },
    rond_ouvert: { d: "M34 14 a14 14 0 1 0 4 10", nom: "un rond ouvert" },
    etoile: { d: "M24 6 L24 42 M8 16 L40 32 M40 16 L8 32", nom: "une étoile" },
    noeud: { d: "M10 24 C10 10 24 10 24 24 C24 38 38 38 38 24 C38 10 24 10 24 24 C24 38 10 38 10 24", nom: "un nœud" },
    chevrons: { d: "M18 12 L8 24 L18 36 M30 12 L40 24 L30 36", nom: "deux chevrons" }
  };
  D.RUBAN_INVITE = "#A8A398";
  /* Rubans clairs : la marque s'y trace à l'encre (§ 6.2, § 9.11).      */
  D.rubansClairs = ["#E0A526", "#DD8233", "#A8A398"];
  D.nomsRubans = { "#E0A526": "jaune", "#B5432E": "brique", "#75508F": "prune", "#1F7772": "sarcelle",
                   "#33507E": "bleu", "#DD8233": "orange", "#A8A398": "gris" };

  /* ------------------------------------------------------------------ */
  /* § 8 — États de saut : tables des ellipses (compléments de démo)     */
  /* ------------------------------------------------------------------ */
  function sig(choix, habitant, valeur, signeLe) { return { choix: choix, habitant: habitant, valeur: valeur, signeLe: signeLe }; }
  D.ouvragesBatis = [
    { id: "o1", ouvrage: "ruche", inaugureLe: "2027-01-17", fete: "crepes", reel: false, signatures: [
      sig("emplacement", "zoe", "P2", "2027-01-17"), sig("forme", "malo", "tronc", "2027-01-17"), sig("nom", "lena", "Le Bzzness", "2027-01-17")] },
    { id: "o2", ouvrage: "pont", inaugureLe: "2027-01-31", fete: "film_matelas", reel: false, signatures: [
      sig("emplacement", "aurelie", "G2", "2027-01-31"), sig("forme", "david", "arche", "2027-01-31"), sig("couleur", "zoe", "rose", "2027-01-31"),
      sig("detail", "malo", "girouette", "2027-01-31"), sig("nom", "lena", "Pont Malo", "2027-02-03")] },
    { id: "o3", ouvrage: "moulin", inaugureLe: "2027-02-21", fete: "feu_jardin", reel: false, signatures: [
      sig("emplacement", "david", "B2", "2027-02-21"), sig("forme", "zoe", "eau", "2027-02-21"), sig("couleur", "malo", "rouge", "2027-02-21"),
      sig("detail", "lena", "lanterne", "2027-02-21"), sig("nom", "aurelie", "Le Moulin du Loquet", "2027-02-21")] },
    { id: "o4", ouvrage: "refuge", inaugureLe: "2027-04-04", fete: "sortie", reel: false, signatures: [
      sig("emplacement", "david", "K1", "2027-04-04"), sig("forme", "zoe", "chalet", "2027-04-04"), sig("couleur", "malo", "bleu", "2027-04-04"),
      sig("detail", "lena", "cloche", "2027-04-04"), sig("plantation", "aurelie", "fougeres", "2027-04-04"),
      sig("enseigne", "david", "etoile", "2027-04-04"), sig("nom", "zoe", "La Maison des Nuages", "2027-04-04")] },
    { id: "o5", ouvrage: "serre", inaugureLe: "2027-04-25", fete: "film_matelas", reel: false, signatures: [
      sig("emplacement", "lena", "C1", "2027-04-25"), sig("forme", "aurelie", "deux_pans", "2027-04-25"), sig("couleur", "david", "blanc", "2027-04-25"),
      sig("detail", "zoe", "jardiniere", "2027-04-25"), sig("nom", "malo", "La Tomaterie", "2027-04-25")] },
    { id: "o6", ouvrage: "embarcadere", inaugureLe: "2027-05-23", fete: "feu_jardin", reel: false, signatures: [
      sig("emplacement", "lena", "B4", "2027-05-23"), sig("forme", "aurelie", "barque", "2027-05-23"), sig("couleur", "david", "ocre", "2027-05-23"),
      sig("detail", "zoe", "fanion", "2027-05-23"), sig("nom", "malo", "Le Port des Poules", "2027-05-23")] },
    { id: "o7", ouvrage: "observatoire", inaugureLe: "2027-07-25", fete: "sortie", reel: false, signatures: [
      sig("emplacement", "lena", "K3", "2027-07-25"), sig("forme", "aurelie", "coupole", "2027-07-25"), sig("couleur", "david", "vert", "2027-07-25"),
      sig("detail", "zoe", "girouette", "2027-07-25"), sig("plantation", "malo", "tournesols", "2027-07-25"),
      sig("enseigne", "lena", "lune", "2027-07-25"), sig("nom", "aurelie", "L'Œil de la Nuit", "2027-07-25")] },
    { id: "o8", ouvrage: "kiosque", inaugureLe: "2027-09-05", fete: "film_matelas", reel: false, signatures: [
      sig("emplacement", "david", "R2", "2027-09-05"), sig("forme", "zoe", "rond", "2027-09-05"), sig("couleur", "malo", "rouge", "2027-09-05"),
      sig("detail", "lena", "lanterne", "2027-09-05"), sig("nom", "aurelie", "Le Kiosque de Léna", "2027-09-05")] }
  ];
  function arbre(n, planteLe, habitant, habitude, essence, libelle) {
    return { id: "ar" + n, habitant: habitant, habitude: habitude, libelle: libelle || null, planteLe: planteLe, essence: essence, place: n - 1 };
  }
  D.arbresPlantes = [
    arbre(1, "2027-02-07", "zoe", "pyjama", "pommier"),
    arbre(2, "2027-02-14", "malo", "cartable", "poirier"),
    arbre(3, "2027-03-14", "zoe", "dents", "cerisier"),
    arbre(4, "2027-03-28", "aurelie", "asseoir", "prunier"),
    arbre(5, "2027-04-11", "malo", "devoirs", "noisetier"),
    arbre(6, "2027-04-25", "zoe", "linge_sale", "noyer"),
    arbre(7, "2027-05-09", "lena", "gourde", "figuier"),
    arbre(8, "2027-05-30", "aurelie", "libre", "cognassier", "Marcher dix minutes après le dîner"),
    arbre(9, "2027-06-06", "malo", "dents", "pecher"),
    arbre(10, "2027-06-20", "zoe", "gourde", "amandier"),
    arbre(11, "2027-06-27", "david", "etabli", "chataignier"),
    arbre(12, "2027-08-01", "malo", "linge_sale", "sureau"),
    arbre(13, "2027-08-29", "zoe", "cartable", "mirabellier"),
    arbre(14, "2027-09-12", "aurelie", "etabli", "neflier", "Ranger le bureau chaque soir")
  ];
  function cairn(n, date, habitant, savoir, montrePar, x, y, libelle) {
    return { id: "c" + n, habitant: habitant, savoir: savoir, libelle: libelle || null, date: date,
             montrePar: montrePar ? [montrePar] : [], x: x, y: y };
  }
  D.cairnsPoses = [
    cairn(1, "2027-02-10", "malo", "linge", "david", 300, 430),
    cairn(2, "2027-03-13", "lena", "reparer", "david", 470, 250),
    cairn(3, "2027-03-24", "zoe", "gouter", "lena", 120, 380),
    cairn(4, "2027-04-10", "lena", "cuisiner", null, 395, 300, "Premier repas sans adulte"),
    cairn(5, "2027-04-28", "lena", "machine", "aurelie", 700, 180),
    cairn(6, "2027-05-12", "aurelie", "reparer", "david", 520, 430),
    cairn(7, "2027-05-29", "malo", "gouter", null, 215, 365),
    cairn(8, "2027-06-09", "david", "recoudre", "aurelie", 860, 300),
    cairn(9, "2027-06-19", "malo", "cuisiner", "lena", 330, 280),
    cairn(10, "2027-07-03", "zoe", "linge", "malo", 60, 330),
    cairn(11, "2027-07-21", "lena", "gateau", null, 960, 130),
    cairn(12, "2027-08-04", "malo", "reparer", "david", 760, 400),
    cairn(13, "2027-08-25", "zoe", "draps", "aurelie", 160, 300),
    cairn(14, "2027-09-01", "malo", "machine", "lena", 980, 380),
    cairn(15, "2027-09-08", "lena", "repasser", "aurelie", 1090, 190),
    cairn(16, "2027-09-11", "david", "repasser", "aurelie", 640, 540),
    cairn(17, "2027-10-09", "malo", "poulailler", null, 380, 520),
    cairn(18, "2027-10-23", "lena", "ampoule", "david", 880, 480),
    cairn(19, "2027-11-06", "zoe", "gateau", "lena", 270, 300),
    cairn(20, "2027-11-13", "malo", "draps", null, 1120, 420),
    cairn(21, "2027-11-20", "lena", "poele", "david", 250, 385),
    cairn(22, "2027-12-11", "zoe", "machine", "malo", 760, 300),
    cairn(23, "2027-12-18", "malo", "gateau", "lena", 1050, 330)
  ];
  D.animauxInstalles = [
    ["herisson", "2027-01-24"], ["cigogne", "2027-01-31"], ["blaireau", "2027-02-07"], ["rouge_gorge", "2027-02-14"],
    ["renard", "2027-02-21"], ["lucioles", "2027-03-14"], ["hirondelles", "2027-03-21"], ["chouette", "2027-04-04"],
    ["ecureuil", "2027-04-11"], ["heron", "2027-04-18"], ["abeilles", "2027-04-25"], ["loutre", "2027-05-02"],
    ["chevreuil", "2027-05-16"], ["grenouilles", "2027-05-23"], ["lievre", "2027-06-06"], ["martin_pecheur", "2027-06-20"],
    ["castor", "2027-06-27"], ["pic_vert", "2027-07-11"], ["mesange", "2027-07-18"]
  ].map(function (a) { return { carte: a[0], installeLe: a[1] }; });

  D.PAIRES = [["zoe", "malo"], ["malo", "lena"], ["aurelie", "zoe"], ["david", "malo"], ["lena", "aurelie"],
    ["zoe", "david"], ["malo", "zoe"], ["aurelie", "lena"], ["david", "aurelie"], ["zoe", "lena"],
    ["malo", "david"], ["lena", "malo"], ["aurelie", "malo"], ["david", "zoe"], ["zoe", "aurelie"],
    ["malo", "aurelie"], ["lena", "zoe"], ["david", "lena"], ["aurelie", "david"], ["lena", "david"]];
  D.AUTEURS = ["malo", "zoe", "malo", "lena", "aurelie", "malo", "david", "zoe", "malo", "lena"];

  function p(habitude, gouttes, seuil, depuis, libelle) {
    return { habitude: habitude, libelle: libelle || null, gouttes: gouttes, seuil: seuil || 15, depuis: depuis || "2027-01-10" };
  }
  var REFUGE = { ouvrage: "refuge", ouvertLe: "2027-02-21", reel: false, cout: { buches: 300, pierres: 20, braises: 12 }, etapes: [] };
  var SERRE = { ouvrage: "serre", ouvertLe: "2027-04-04", reel: false, cout: { buches: 150, pierres: 10, braises: 6 }, etapes: [] };
  var OBSERVATOIRE = { ouvrage: "observatoire", ouvertLe: "2027-05-23", reel: false, cout: { buches: 300, pierres: 20, braises: 12 }, etapes: [] };
  var BANC_REEL = { ouvrage: "banc", ouvertLe: "2027-09-13", reel: true, cout: null, etapes: [
    { texte: "Le plan, dessiné par Léna", fait: true }, { texte: "La découpe, avec David", fait: true },
    { texte: "Le ponçage", fait: true }, { texte: "Le vernis", fait: true }] };
  var A3_V2 = "À 21 h, les téléphones dorment au panier, parents compris ; le vendredi et le samedi, à 22 h.";

  /* Chaque ellipse remplace les champs cités ; un champ absent est inchangé (« = »). */
  D.ellipses = {
    e1: { date: "2027-01-31", matieres: { buches: 176, pierres: 7, braises: 20, lanternes: 16 }, ouvrages: 1,
          tourProchain: 3, gardien: "lena",
          pousses: { zoe: p("pyjama", 15), malo: p("cartable", 11), lena: p("gourde", 5), aurelie: p("asseoir", 8), david: p("coucher", 4) },
          fleurs: 7, empreintes: 4, animaux: 1, carte: "cigogne", nonTenu: [0, 1, 0],
          accords: { a3: { version: 2, texte: A3_V2 } },
          veillee: { tenues: 2, derniere: "2027-01-24" }, derniereSaisie: "2027-01-31" },
    e2: { date: "2027-02-03", matieres: { buches: 53, pierres: 1, braises: 19, lanternes: 19 },
          pousses: { zoe: p("pyjama", 18, 20), malo: p("cartable", 12), lena: p("gourde", 5), aurelie: p("asseoir", 9), david: p("coucher", 4) },
          fleurs: 8, empreintes: 5, nonTenu: [1, 0, 1], derniereSaisie: "2027-02-03" },
    e3: { date: "2027-02-07", matieres: { buches: 88, pierres: 1, braises: 20, lanternes: 23 },
          pousses: { zoe: p("pyjama", 20, 20), malo: p("cartable", 14), lena: p("gourde", 6), aurelie: p("asseoir", 11), david: p("coucher", 5) },
          fleurs: 10, empreintes: 6, derniereSaisie: "2027-02-07" },
    e4: { date: "2027-03-07", matieres: { buches: 94, pierres: 4, braises: 20, lanternes: 52 }, ouvrages: 3,
          chantier: REFUGE, tourProchain: 4, gardien: "malo",
          pousses: { zoe: p("dents", 13, 15, "2027-02-07"), malo: p("devoirs", 8, 15, "2027-02-14"), lena: p("gourde", 9), aurelie: p("asseoir", 13), david: p("coucher", 6) },
          arbres: 2, cairns: 1, fleurs: 17, empreintes: 12, animaux: 5, carte: "tortue", nonTenu: [0, 1, 0],
          accords: { a3: { version: 3 } },
          veillee: { tenues: 6, derniere: "2027-02-21" }, derniereSaisie: "2027-02-25" },
    e5: { date: "2027-03-21", matieres: { buches: 212, pierres: 13, braises: 20, lanternes: 77 }, gardien: "aurelie",
          pousses: { zoe: p("linge_sale", 6, 15, "2027-03-14"), malo: p("devoirs", 12, 15, "2027-02-14"), lena: p("gourde", 10), aurelie: p("asseoir", 14), david: p("coucher", 6) },
          arbres: 3, cairns: 2, fleurs: 21, empreintes: 16, animaux: 6, carte: "hirondelles", nonTenu: [0, 1, 0],
          veillee: { tenues: 8, derniere: "2027-03-14" }, derniereSaisie: "2027-03-21", grain: { jour: "2027-03-08" } },
    e6: { date: "2027-04-10", matieres: { buches: 34, pierres: 6, braises: 14, lanternes: 104 }, ouvrages: 4,
          chantier: SERRE, tourProchain: 2, gardien: "malo",
          zones: { colline: { ouverte: true, nom: "Le Mont Poulet", aNommerPar: "malo", nommeeLe: "2027-04-04" } },
          pousses: { zoe: p("linge_sale", 12, 15, "2027-03-14"), malo: p("devoirs", 14, 15, "2027-02-14"), lena: p("gourde", 12),
                     aurelie: p("libre", 5, 15, "2027-03-28", "Marcher dix minutes après le dîner"), david: p("coucher", 7) },
          arbres: 4, cairns: 3, fleurs: 27, empreintes: 21, animaux: 8, carte: "ecureuil", nonTenu: [1, 0, 1],
          veillee: { tenues: 11, derniere: "2027-04-04" }, derniereSaisie: "2027-04-09" },
    e7: { date: "2027-07-11", matieres: { buches: 191, pierres: 40, braises: 20, lanternes: 182 }, ouvrages: 6,
          chantier: OBSERVATOIRE, tourProchain: 2, gardien: "aurelie",
          pousses: { zoe: p("cartable", 4, 15, "2027-06-20"), malo: p("linge_sale", 9, 15, "2027-06-06"), lena: null,
                     aurelie: p("etabli", 7, 15, "2027-05-30", "Ranger le bureau chaque soir"), david: p("asseoir", 3, 15, "2027-06-27") },
          arbres: 11, cairns: 10, fleurs: 58, empreintes: 49, animaux: 17, carte: "pic_vert", nonTenu: [1, 0, 1],
          veillee: { tenues: 23, derniere: "2027-07-04" }, derniereSaisie: "2027-07-04", grain: { semaine: "2027-05-10" },
          pages: [{ saison: "printemps", annee: 2027, date: "2027-06-27" }] },
    e8: { date: "2027-11-28", matieres: { buches: 86, pierres: 46, braises: 20, lanternes: 212 }, ouvrages: 8,
          chantier: BANC_REEL, tourProchain: 4, gardien: "malo",
          pousses: { zoe: p("devoirs", 6, 15, "2027-08-29"), malo: p("gourde", 9, 15, "2027-08-01"), lena: null, aurelie: null, david: p("asseoir", 11, 15, "2027-06-27") },
          arbres: 14, cairns: 18, fleurs: 104, empreintes: 62, animaux: 19, carte: null,
          veillee: { tenues: 31, derniere: "2027-09-12" }, derniereSaisie: "2027-10-31", grain: { saison: "2027-09-13" },
          pages: [{ saison: "ete", annee: 2027, date: "2027-09-26" }],
          pagesMois: [{ mois: "2027-10", texte: "Les noix ramassées, le poulailler nettoyé par Malo tout seul. On a tracé le banc au cordeau.", date: "2027-10-31" }] },
    e9: { date: "2028-01-10", chantier: null, cairns: 23, derniereSaisie: "2027-12-26", grain: { eteint: "2028-01-10" },
          pages: [{ saison: "automne", annee: 2027, date: "2027-12-26" }],
          pagesMois: [{ mois: "2027-12", texte: "Zoé a lancé une machine, Malo a fait le gâteau de Noël. L'Album part chez l'imprimeur.", date: "2027-12-26" }] }
  };

  /* ------------------------------------------------------------------ */
  /* § 7 — Scénario du mode Récit : trente pas                           */
  /* ecran : identifiant d'écran ; vue : précision pour l'interface      */
  /* ------------------------------------------------------------------ */
  D.recit = [
    { n: 1, quand: "dimanche 10 janvier 2027 (J0)", ecran: "atelier", vue: null,
      legende: "Trente minutes après le déjeuner : chacun dessine sa marque au doigt. Léna trace la sienne en vingt secondes, puis refait celles des quatre autres.",
      replique: null,
      evenements: [] },
    { n: 2, quand: "dimanche 10 janvier (J0)", ecran: "vallee", vue: null,
      legende: "Cinq habitants, huit besoins du jour, trois accords, une pousse chacun. Premier chantier, au vote : la ruche ; Zoé, la plus jeune, est Gardienne.",
      replique: null,
      evenements: [] },
    { n: 3, quand: "lundi 11 janvier, 7 h 20", ecran: "vallee", vue: null,
      legende: "Zoé, en pyjama et en bottes, revient du poulailler, touche son visage, puis la poule. Appui long : « Zoé a six ans. Pour des petites mains, c'est un plus gros travail. À huit ans, ça s'arrête. »",
      replique: "— Deux bûches ! Pourquoi deux ? demande Malo. Moi j'en aurais une.",
      evenements: [
        {t: "date", d: "2027-01-11"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}
      ] },
    { n: 4, quand: "lundi 11 janvier, le soir", ecran: "cueillette", vue: null,
      legende: "Malo met la table, Zoé débarrasse, puis vide le lave-vaisselle avec sa mère : c'est son troisième coup de main. Elle veut encore balayer : « Tes bras sont pleins. »",
      replique: "— Balaie si tu veux, dit Aurélie. La Vallée le saura. Elle ne le compte pas, c'est tout.",
      evenements: [
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "coup", h: ["zoe", "aurelie"], g: "lave_vaisselle", besoin: "lave_vaisselle"},
        {t: "coup", h: ["zoe"], g: "aspirateur"}
      ] },
    { n: 5, quand: "lundi 11 janvier, après le dîner", ecran: "vallee", vue: null,
      legende: "David a rentré le bois ; Zoé saisit le repas pour sa mère. Le dîner pris ensemble nourrit le Feu, et quatre pousses reçoivent leur goutte.",
      replique: null,
      evenements: [
        {t: "coup", h: ["david"], g: "bois", besoin: "bois"},
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "braise", m: "repas"},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "malo"},
        {t: "goutte", h: "aurelie"},
        {t: "goutte", h: "lena"}
      ] },
    { n: 6, quand: "mardi 12 janvier", ecran: "vallee", vue: null,
      legende: "Six coups de main, dont le linge étendu par David. Au dîner, son téléphone sonne ; il répond, puis sort finir son appel.",
      replique: "— Papa, l'accord.",
      evenements: [
        {t: "date", d: "2027-01-12"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "coup", h: ["david"], g: "linge", besoin: "linge"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "coup", h: ["malo"], g: "compost", besoin: "compost"},
        {t: "braise", m: "repas"}
      ] },
    { n: 7, quand: "mardi 12 janvier, le soir", ecran: "vallee", vue: null,
      legende: "Zoé touche la fleur, puis le visage de Malo, qui a décoincé pour elle le loquet gelé du poulailler. La fleur pousse dans la Prairie.",
      replique: "— T'as dit quoi dedans ? — C'est secret jusqu'à dimanche.",
      evenements: [
        {t: "fleur", de: "zoe", a: "malo", voix: "Merci Malo pour le loquet qui était tout gelé."},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "malo"},
        {t: "goutte", h: "david"}
      ] },
    { n: 8, quand: "mercredi 13 janvier", ecran: "vallee", vue: null,
      legende: "Personne n'a rien demandé à Malo. Il touche l'œil, parle, choisit la taille moyenne : une empreinte apparaît sur le sentier.",
      replique: "« J'ai vu que l'eau des poules était gelée, alors j'ai cassé la glace et j'ai mis de l'eau tiède. »",
      evenements: [
        {t: "date", d: "2027-01-13"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "vu", h: ["malo"], taille: 2, voix: "J'ai vu que l'eau des poules était gelée, alors j'ai cassé la glace et j'ai mis de l'eau tiède."}
      ] },
    { n: 9, quand: "mercredi 13 janvier, le soir", ecran: "vallee", vue: null,
      legende: "Malo rentre le bois avec David : deux bûches, plus une parce qu'ils sont deux. Puis la table, le repas, et une histoire du soir.",
      replique: null,
      evenements: [
        {t: "coup", h: ["malo", "david"], g: "bois", besoin: "bois"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "braise", m: "repas"},
        {t: "braise", m: "histoire"},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "malo"},
        {t: "goutte", h: "aurelie"}
      ] },
    { n: 10, quand: "jeudi 14 janvier, 18 h 40", ecran: "vallee", vue: null,
      legende: "Malo fait tomber la tour en Kapla de Zoé. On se sépare ; dix minutes plus tard il l'aide à la refaire, plus haute, et ils touchent la pierre, leurs deux visages.",
      replique: "— L'accord. On se sépare.",
      evenements: [
        {t: "date", d: "2027-01-14"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "coup", h: ["david"], g: "bois", besoin: "bois"},
        {t: "coup", h: ["malo"], g: "compost", besoin: "compost"},
        {t: "reparation", h: ["malo", "zoe"]},
        {t: "braise", m: "repas"},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "malo"},
        {t: "goutte", h: "lena"}
      ] },
    { n: 11, quand: "vendredi 15 janvier, 7 h 40", ecran: "chantier", vue: null,
      legende: "Les poules de Zoé font passer le tas à 50 : le bois de la ruche est complet.",
      replique: "— Il manque des pierres, dit Malo. Une sur trois. — Je peux me disputer avec toi ? — Non, dit David.",
      evenements: [
        {t: "date", d: "2027-01-15"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}
      ] },
    { n: 12, quand: "vendredi 15 janvier, le soir", ecran: "vallee", vue: null,
      legende: "David répare la porte du poulailler ; vingt minutes plus tard, c'est Léna qui visse la charnière, et Zoé tape : deux visages, l'outil. Chacun des cinq a fait un coup de main : journée à toutes mains.",
      replique: "— T'es obligée de le mettre ? — Oui. T'as tenu la porte.",
      evenements: [
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "coup", h: ["malo"], g: "compost", besoin: "compost"},
        {t: "coup", h: ["david", "lena"], g: "reparer"},
        {t: "braise", m: "repas"},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "malo"},
        {t: "goutte", h: "aurelie"}
      ] },
    { n: 13, quand: "samedi 16 janvier", ecran: "vallee", vue: null,
      legende: "Aurélie travaille jusqu'à 19 h 45. David et Malo vont à la déchetterie, Malo saisit le lave-vaisselle pour Léna, Aurélie laisse une fleur à David ; à l'Atelier, elle sera « absente » le samedi, à partir du suivant.",
      replique: "— On n'a pas le soleil, dit Malo. Maman a rien fait. — Maman a travaillé toute la journée.",
      evenements: [
        {t: "date", d: "2027-01-16"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "coup", h: ["david", "malo"], g: "courses"},
        {t: "coup", h: ["lena"], g: "lave_vaisselle", besoin: "lave_vaisselle"},
        {t: "coup", h: ["zoe"], g: "table", besoin: "table"},
        {t: "coup", h: ["david"], g: "repas"},
        {t: "braise", m: "repas"},
        {t: "fleur", de: "aurelie", a: "david", voix: "Merci pour la soupe qui m'attendait."},
        {t: "goutte", h: "zoe"},
        {t: "goutte", h: "david"},
        {t: "presence_reguliere", h: "aurelie", jour: 6, absent: true}
      ] },
    { n: 14, quand: "dimanche 17 janvier", ecran: "vallee", vue: null,
      legende: "Aurélie plie le linge sur le canapé ; Léna s'assoit et plie en parlant de son amie Jade. Journée à toutes mains, un repas, un jeu de société.",
      replique: null,
      evenements: [
        {t: "date", d: "2027-01-17"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["aurelie", "lena"], g: "linge", besoin: "linge"},
        {t: "coup", h: ["david"], g: "bois", besoin: "bois"},
        {t: "braise", m: "repas"},
        {t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"},
        {t: "coup", h: ["malo"], g: "compost", besoin: "compost"},
        {t: "braise", m: "jeu"},
        {t: "coup", h: ["malo"], g: "poules", besoin: "poules_soir"}
      ] },
    { n: 15, quand: "dimanche 17 janvier, 18 h 30", ecran: "veillee", vue: "feu",
      legende: "La première Veillée. Zoé, Gardienne, allume le Feu.",
      replique: null,
      evenements: [
        {t: "veillee_ouvrir", express: false},
        {t: "feu"}
      ] },
    { n: 16, quand: "dimanche 17 janvier", ecran: "veillee", vue: "ecoute",
      legende: "On écoute Malo et son eau gelée, puis les fleurs de la semaine. Malo rougit.",
      replique: "« Merci Malo pour le loquet qui était tout gelé. »",
      evenements: [
        {t: "ecoute"}
      ] },
    { n: 17, quand: "dimanche 17 janvier", ecran: "veillee", vue: "accords",
      legende: "Les accords, pouces levés : la table sans écran vaut une pierre, « on se sépare, puis on répare » deux, le panier une. Avec celle de jeudi, cinq pierres.",
      replique: "— Papa a répondu au téléphone mardi. — C'est vrai.",
      evenements: [
        {t: "accord", a: "a1", tenu: false},
        {t: "accord", a: "a2", tenu: true},
        {t: "accord", a: "a3", tenu: false}
      ] },
    { n: 18, quand: "dimanche 17 janvier", ecran: "veillee", vue: "chantier",
      legende: "La ruche est payée : il reste 46 bûches, 2 pierres, 13 braises. Zoé la pose dans la Prairie, Malo choisit un tronc creux, Léna soupire et donne le nom.",
      replique: "— … Le Bzzness.",
      evenements: [
        {t: "inaugurer"},
        {t: "signer", o: "ruche", choix: "emplacement", valeur: "P2"},
        {t: "signer", o: "ruche", choix: "forme", valeur: "tronc"},
        {t: "signer", o: "ruche", choix: "nom", valeur: "Le Bzzness"}
      ] },
    { n: 19, quand: "dimanche 17 janvier", ecran: "veillee", vue: "vote",
      legende: "Crêpes. Prochain chantier : le pont, quatre voix contre une — celle de Léna, pour le kiosque.",
      replique: null,
      evenements: [
        {t: "proposer", h: "lena", o: "kiosque"},
        {t: "voter", voix: {zoe: "pont", malo: "pont", lena: "kiosque", aurelie: "pont", david: "pont"}}
      ] },
    { n: 20, quand: "dimanche 17 janvier", ecran: "veillee", vue: "carte",
      legende: "Aucune pousse n'a encore quinze gouttes. Zoé tire la carte : le hérisson ; Malo sera Gardien.",
      replique: null,
      evenements: [
        {t: "carte_tirer", c: "herisson"},
        {t: "veillee_clore"}
      ] },
    { n: 21, quand: "dimanche 31 janvier (mois 1)", ecran: "veillee", vue: "chantier",
      legende: "Le pont est payé : le tour donne l'emplacement à Aurélie, la forme à David, la couleur à Zoé, le détail à Malo et le nom à Léna. La porte claque, le pont reste sans nom ; appui long sur le tour : « On habite ici, donc on choisit. Personne ne gagne sa place. »",
      replique: "— Elle a presque rien fait ! Moi je nourris les poules tous les soirs et c'est ELLE qui donne le nom ? Encore ?",
      evenements: [
        {t: "ellipse", id: "e1"},
        {t: "veillee_ouvrir", express: false},
        {t: "feu"},
        {t: "ecoute"},
        {t: "accord", a: "a1", tenu: false},
        {t: "accord", a: "a2", tenu: true},
        {t: "accord", a: "a3", tenu: false},
        {t: "inaugurer"},
        {t: "signer", o: "pont", choix: "emplacement", valeur: "G2"},
        {t: "signer", o: "pont", choix: "forme", valeur: "arche"},
        {t: "signer", o: "pont", choix: "couleur", valeur: "rose"},
        {t: "signer", o: "pont", choix: "detail", valeur: "girouette"},
        {t: "zone_nommer", z: "rive", nom: "La Rive aux Noisetiers"},
        {t: "voter", voix: {zoe: "moulin", malo: "moulin", aurelie: "moulin", david: "refuge"}},
        {t: "pousse_reponse", h: "zoe", tient: false},
        {t: "carte_bilan", reussie: true},
        {t: "carte_tirer", c: "blaireau"},
        {t: "veillee_clore"}
      ] },
    { n: 22, quand: "mercredi 3 février", ecran: "chantier", vue: "cartel:pont",
      legende: "Le tour de Léna était gardé. Elle descend chercher un yaourt, regarde la tablette, touche son visage et dit au micro : « Pont Malo. »",
      replique: "— Comme ça t'arrêtes de râler.",
      evenements: [
        {t: "ellipse", id: "e2"},
        {t: "signer", o: "pont", choix: "nom", valeur: "Pont Malo"}
      ] },
    { n: 23, quand: "dimanche 7 février", ecran: "veillee", vue: "pousses",
      legende: "À quinze gouttes, la Veillée avait répondu « pas encore » : cinq de plus. Ce soir, la pousse de Zoé est enracinée : un pommier à ruban jaune, premier arbre du Verger ; et l'accord du panier, non tenu deux semaines de suite, est réécrit.",
      replique: null,
      evenements: [
        {t: "ellipse", id: "e3"},
        {t: "veillee_ouvrir", express: false},
        {t: "feu"},
        {t: "ecoute"},
        {t: "accord", a: "a1", tenu: true},
        {t: "accord", a: "a2", tenu: false},
        {t: "accord", a: "a3", tenu: false},
        {t: "accord_reecrire", a: "a3", texte: "Les soirs d'école, à 21 h, les téléphones dorment au panier, parents compris.", consequence: "le lendemain, panier à 20 h 30"},
        {t: "pousse_reponse", h: "zoe", tient: true},
        {t: "pousse_choisir", h: "zoe", habitude: "dents"},
        {t: "carte_bilan", reussie: true},
        {t: "carte_tirer", c: "rouge_gorge"},
        {t: "veillee_clore"}
      ] },
    { n: 24, quand: "dimanche 7 mars (mois 3)", ecran: "vallee", vue: "brume",
      legende: "Inventaire au magasin, cuisine à livrer : neuf jours sans une saisie, pas de Veillée le 28. Zoé touche la tablette ; à la Veillée, chacun ajoute ses trois coups de main oubliés — 22 bûches — et l'on décide de passer au grain du jour.",
      replique: "« La brume se lève. Rien n'a bougé. »",
      evenements: [
        {t: "ellipse", id: "e4"},
        {t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"},
        {t: "coup", h: ["malo"], g: "table", besoin: "table"},
        {t: "coup", h: ["aurelie"], g: "repas"},
        {t: "braise", m: "repas"},
        {t: "veillee_ouvrir", express: false},
        {t: "feu"},
        {t: "ecoute"},
        {t: "recolte", h: ["zoe"], g: "poules"},
        {t: "recolte", h: ["zoe"], g: "table"},
        {t: "recolte", h: ["zoe"], g: "debarrasser"},
        {t: "recolte", h: ["malo"], g: "poules"},
        {t: "recolte", h: ["malo"], g: "compost"},
        {t: "recolte", h: ["malo"], g: "bois"},
        {t: "recolte", h: ["lena"], g: "lave_vaisselle"},
        {t: "recolte", h: ["lena"], g: "table"},
        {t: "recolte", h: ["lena"], g: "compost"},
        {t: "recolte", h: ["aurelie"], g: "linge"},
        {t: "recolte", h: ["aurelie"], g: "table"},
        {t: "recolte", h: ["aurelie"], g: "poules"},
        {t: "recolte", h: ["david"], g: "bois"},
        {t: "recolte", h: ["david"], g: "compost"},
        {t: "recolte", h: ["david"], g: "debarrasser"},
        {t: "accord", a: "a1", tenu: false},
        {t: "accord", a: "a2", tenu: true},
        {t: "accord", a: "a3", tenu: false},
        {t: "carte_bilan", reussie: false},
        {t: "carte_tirer", c: "lucioles"},
        {t: "grain_decider", vers: "jour", accepte: true},
        {t: "veillee_clore"}
      ] },
    { n: 25, quand: "dimanche 21 mars", ecran: "journal", vue: "album",
      legende: "Fête d'hiver. Le refuge n'est pas fini — 212 bûches sur 300, 17 pierres sur 20 : il passe la saison sans rien perdre, et l'on imprime la Page d'hiver.",
      replique: null,
      evenements: [
        {t: "ellipse", id: "e5"},
        {t: "veillee_ouvrir", express: false},
        {t: "feu"},
        {t: "ecoute"},
        {t: "accord", a: "a1", tenu: false},
        {t: "accord", a: "a2", tenu: true},
        {t: "accord", a: "a3", tenu: false},
        {t: "fete_saison", saison: "hiver"},
        {t: "carte_bilan", reussie: true},
        {t: "carte_tirer", c: "castor"},
        {t: "veillee_clore"}
      ] },
    { n: 26, quand: "samedi 10 avril", ecran: "vallee", vue: null,
      legende: "Aurélie rentre à 20 h : le couvert est mis, il y a des pâtes au pesto, et personne n'avait rien demandé. Sur la tablette, une empreinte, un cairn — premier repas sans adulte, Léna — et, dans le carnet de Malo, « avec quelqu'un, montré par Léna ».",
      replique: "« J'ai vu qu'il était sept heures et que Papa était encore à l'atelier, alors on a fait des pâtes avec Malo. Zoé a mis la table. C'est Malo qui a égoutté. »",
      evenements: [
        {t: "ellipse", id: "e6"},
        {t: "vu", h: ["lena", "malo"], voix: "J'ai vu qu'il était sept heures et que Papa était encore à l'atelier, alors on a fait des pâtes avec Malo. Zoé a mis la table. C'est Malo qui a égoutté."},
        {t: "brassee", h: "zoe"},
        {t: "premiere_fois", h: "lena", s: "cuisiner", avec: ["malo"], libelle: "Premier repas sans adulte"},
        {t: "cairn_poser", c: "c4", x: 395, y: 300},
        {t: "braise", m: "repas"},
        {t: "fleur", de: "aurelie", a: "lena", voix: "Merci pour les pâtes. Je n'avais rien demandé."},
        {t: "fleur", de: "aurelie", a: "malo", voix: "Merci d'avoir égoutté sans te brûler."},
        {t: "fleur", de: "david", a: "zoe", voix: "Merci pour la table, elle était belle."}
      ] },
    { n: 27, quand: "dimanche 11 juillet (mois 6)", ecran: "veillee", vue: "semaine",
      legende: "La tablette vit dans un tiroir et sort le dimanche. Pour le bois, une seule question : petite, bonne ou grande semaine ?",
      replique: "— Grande, dit Zoé. — Bonne, dit Malo. On s'accorde sur « bonne » : 45 bûches.",
      evenements: [
        {t: "ellipse", id: "e7"},
        {t: "braise", m: "repas"},
        {t: "braise", m: "jeu"},
        {t: "veillee_ouvrir", express: false},
        {t: "feu"},
        {t: "ecoute"},
        {t: "accord", a: "a1", tenu: true},
        {t: "accord", a: "a2", tenu: false},
        {t: "accord", a: "a3", tenu: true},
        {t: "semaine", niveau: "bonne"},
        {t: "gouttes_semaine", h: "zoe", n: 5},
        {t: "gouttes_semaine", h: "malo", n: 4},
        {t: "gouttes_semaine", h: "aurelie", n: 3},
        {t: "gouttes_semaine", h: "david", n: 4},
        {t: "carte_bilan", reussie: true},
        {t: "carte_tirer", c: "mesange"},
        {t: "veillee_clore"}
      ] },
    { n: 28, quand: "dimanche 11 juillet", ecran: "carnet", vue: "malo",
      legende: "Six ouvrages, onze arbres, l'observatoire en cours ; en juin, Malo a fait des pâtes seul, et son cairn porte « montré par Léna ». Léna n'a plus de pousse et ne touche plus la tablette, mais elle vient à la Veillée.",
      replique: "— Parce que c'est là qu'on décide.",
      evenements: [] },
    { n: 29, quand: "dimanche 28 novembre (mois 12)", ecran: "chantier", vue: null,
      legende: "Depuis la mi-septembre, plus rien ne se compte. Le dernier chantier n'était pas sur l'écran : quatre week-ends pour bâtir, avec David, un vrai banc circulaire autour du foyer du jardin, inauguré avec un feu.",
      replique: null,
      evenements: [
        {t: "ellipse", id: "e8"},
        {t: "reel_inaugurer", o: "banc", nom: "Le Banc du Feu", forme: "rond", fete: "feu_jardin", gestes: [{h: "lena", geste: "a dessiné le plan"}, {h: "malo", geste: "a poncé"}, {h: "zoe", geste: "a verni ce qui était à sa hauteur"}, {h: "david", geste: "a montré"}]},
        {t: "page_mois", mois: "2027-11", texte: "Quatre week-ends pour un banc. On l'a inauguré avec un feu.", premieres: ["c19", "c20", "c21"]}
      ] },
    { n: 30, quand: "lundi 10 janvier 2028", ecran: "journal", vue: "album",
      legende: "L'Album est imprimé : quatre pages, et la carte en affiche dans le couloir — neuf ouvrages, quatorze arbres, vingt-trois cairns, plus de cent fleurs. La tablette est éteinte ; restent la Veillée du dimanche, sans écran, et une expression de famille : « j'ai vu que ».",
      replique: null,
      evenements: [
        {t: "ellipse", id: "e9"}
      ] }
  ];

  /* Menu « Aller à… » de la régie (§ 7).                                */
  D.sauts = [
    { nom: "J0", pas: 1 }, { nom: "Lundi", pas: 3 }, { nom: "Mardi", pas: 6 }, { nom: "Mercredi", pas: 8 },
    { nom: "Jeudi", pas: 10 }, { nom: "Vendredi", pas: 11 }, { nom: "Samedi", pas: 13 }, { nom: "Dimanche", pas: 14 },
    { nom: "La Veillée", pas: 15 }, { nom: "Mois 1", pas: 21 }, { nom: "Mois 3", pas: 24 }, { nom: "Mois 6", pas: 27 },
    { nom: "Mois 12", pas: 29 }
  ];

  racine.FQDonnees = D;
  if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : globalThis);
