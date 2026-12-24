---
type: conception
titre: Option 3 — Le Conseil — dossier de réalisation
cree_le: 2026-12-24
statut: 🟡 BROUILLON — à valider
tags: [conception, realisation, option, conseil, demonstrateur, phase-2]
---

# Option 3 — Le Conseil : dossier de réalisation

> 🟡 BROUILLON — à valider. Dossier de construction du démonstrateur de
> [[option-3-conseil]], selon le contrat commun de `demos/README.md`. Les
> familles sont **fictives** ([[personas]]). Ce dossier ne change aucun choix
> de conception : il tranche les ambiguïtés, formalise les règles et fixe les
> données. Ce qui a été ajouté pour que le démonstrateur soit complet (détail
> des conseils 2 à 22, catalogues allongés) est compatible avec le récit et
> signalé comme tel. Tous les chiffres ont été vérifiés par un script de rejeu.

## 1. Périmètre du démonstrateur

**Ce qu'il montre.** La famille Benali-Rousseau (Samia, Thomas, Inès 10 ans, Noé 7 ans), installée à la fin du jour J0, dimanche 3 janvier 2027, et les sept écrans de l'option : la Table, Ma page, la Boîte, le Conseil, la Charte, le Grand Livre, le coin des adultes, plus le voile de la Pause. Tout geste passe par le moteur (`js/engine.js`) ; aucun compteur n'est écrit en dur.

**Les deux pièces maîtresses.** (1) **La Table vue de dessus**, accueil permanent : les quatre places, la phrase d'engagement et la ligne d'encoches de chacun, et au centre le Défi, la Boîte, la bougie et « Conseil dans N jours ». (2) **Le mode Conseil guidé en plein écran** : un temps par page, sept temps, sablier de la prise de parole, minuteur du temps, texte du Président mot à mot, rôles de la semaine, dans les formats ordinaire (25 min), court (15), minimal (10) et Grand Conseil (45), plus le conseil fondateur de J0. Le conseil du dimanche 10 janvier se joue temps par temps dans le récit et se rejoue librement en mode Libre.

**Les deux modes.** Récit : 35 pas, de l'« avant » au mois 12 (section 7). Libre : on touche une place pour agir à la place de n'importe quel membre ; « Jour suivant » et « Semaine suivante » font avancer le calendrier ; on peut tenir un conseil complet n'importe quel jour.

**L'effacement.** Les cinq étapes (Amorçage, Régime, Tablette retournée, Cahier, Mémoire) sont visibles aux sauts Mois 1, 3, 6 et 12 et se changent à la main dans le coin des adultes.

**Ce qu'il laisse de côté.**

- **La famille secondaire n'est pas jouable.** Les Petit-Diallo demandent trois conseils par semaine, cinq rôles, une présence alternée et un Socle à deux niveaux de signature : ce n'est pas « un autre jeu de données ». En échange : le moteur calcule et teste les rôles à 2, 3 et 5 personnes, les absences et la Roue des seuls présents ; le coin des adultes contient un aperçu « La Roue à deux, à trois, à cinq » et un calendrier de présence qui fonctionne sur la famille principale.
- Le son (gong, voix), la dictée réelle, l'appareil photo, l'impression et la lecture des post-it à QR code sont simulés (section 10).
- Aucune persistance n'est requise : `localStorage`, s'il est disponible, ne garde que le pas du récit et le mode.
- Les Morel, les Lefèvre et les Garnier n'apparaissent que comme exemples dans les tests du moteur (pesée, accord écrans, Roue à cinq et à deux).

## 2. Décisions d'arbitrage

Chaque ligne est une ambiguïté du document, tranchée. « Doc » : le point a aussi été retouché dans [[option-3-conseil]] (section 12).

| # | Question | Décision | Raison |
|---|---|---|---|
| A1 | Dates du récit | J0 = dimanche 3 janvier 2027, 17 h 30. « Avant » = jeudi 17 décembre 2026. Conseil n° 1 = dimanche 10 janvier, 18 h. Mois 1, 3, 6, 12 = dimanches 7 février, 4 avril, 4 juillet 2027 et 2 janvier 2028. | Même J0 que les options 1 et 5 ; 13, 26 et 52 semaines après J0. |
| A2 | Où commence la semaine d'un engagement ? | À la clôture d'un conseil, jusqu'à la clôture du suivant. La case d'un jour nommé est la première date de cette semaine qui tombe ce jour-là : le jour du conseil compte donc pour la semaine qui s'ouvre, et se marque après le conseil. Le dîner de J0 compte pour la semaine 1. | Seule lecture qui donne 6 encoches à Thomas et à Inès. |
| A3 | Les occasions sont-elles des jours ? | Oui : un engagement compté nomme ses jours ; occasions = nombre de jours. | « Les soirs sans danse, six soirs. » |
| A4 | Peut-on marquer un jour passé ? | Non. On ne marque que la date du jour ; la marque du jour se corrige jusqu'à minuit. | « Une encoche, c'est quand c'est fait. » |
| A5 | Ligne laissée vide | Elle vaut « pas fait » au moment du verdict ; l'affichage reste distinct (case vide). | Mercredi d'Inès. |
| A6 | Bornes du seuil | plancher = ⌈occasions ÷ 2⌉, minimum 1 ; plafond = occasions. | § 3.1. |
| A7 | « Pas eu l'occasion » | occasions − 1 ; seuil = max(plancher des occasions restantes, seuil − 1). À 0 occasion : aucun verdict attendu cette semaine. | Doc. |
| A8 | Verdict calculé ou prononcé ? | Prononcé, librement ; le calcul n'est qu'un repère (un point sous le bouton). L'acquis compte les verdicts prononcés. | Doc ; S4. |
| A9 | Seuils du calcul | tenu si encoches ≥ seuil ; à moitié si encoches ≥ ⌈seuil ÷ 2⌉ ; sinon pas tenu. Avec un seuil de 1, « à moitié » n'existe pas. | § 3.1. |
| A10 | Sortie après « à moitié » | Proposée, avec un quatrième choix « garder tel quel ». Obligatoire après « pas tenu » : le conseil ne se clôt pas sans elle. | Doc. |
| A11 | Contenu des trois sorties | Réduire : seuil ou jours en moins (au ressenti : phrase plus petite). Déplacer : autre moment ou autres jours, seuil ramené dans ses bornes. Allié : un membre, une forme de rappel, un rappel par jour. | Inès : 7/7 devient 6/5 par « déplacer ». |
| A12 | Deux « pas tenu » de suite | La reformulation s'ajoute à la sortie : l'ancien engagement est clos, un nouveau naît, compteur de « tenu » à zéro. | « C'est lui qui est mal taillé. » |
| A13 | Le compteur de « tenu » survit-il à un changement ? | Oui pour garder, ajuster, réduire, déplacer, allié. Non pour changer et reformuler. | Inès atteint l'acquis sur la table après deux ajustements. |
| A14 | Acquis | Déclaration facultative, dès quatre « tenu ». L'engagement quitte la Table ; « Ça tient toujours ? » est posé une fois, au quatrième conseil tenu suivant. | § 3.3. |
| A15 | Nombre d'engagements | 0 à 1 jusqu'au conseil de la semaine 4 exclu ; 0 à 2 ensuite. Un adulte qui en a deux en a au moins un « pour nous ». | § 3.1 ; S8 admet zéro. |
| A16 | Engagement au ressenti | Pas de jours, pas de ligne, pas de repère ; verdict libre ; compte pour l'acquis. Tout engagement prosocial est au ressenti. | Doc. |
| A17 | Quand tourne la Roue ? | D'un cran à la clôture de chaque conseil principal tenu, minimal compris ; pas les dimanches sautés ou en vacances ; pas au conseil fondateur ni au conseil éclair. | Inès préside le 7e conseil, Samia le 8e. |
| A18 | Rôles selon l'effectif | 2 : Présidence + Hôte, Temps + Scribe. 3 : Présidence, Temps + Hôte, Scribe. 4 : les quatre rôles. 5 : + Veilleur. Au-delà de 5 : pas de rôle cette semaine. | Doc. |
| A19 | Rôle à gestes | Réglage par membre : « roue », « garanti » (jamais deux semaines de suite sans Temps ni Hôte : échange avec l'Hôte) ou « toujours » (même échange, chaque semaine où la Roue ne donne ni l'un ni l'autre). À quatre, la Roue seule alterne déjà. | Doc ; Emma, Zoé. |
| A20 | Absents et Roue | La Roue est lue sur les seuls présents le jour du conseil, dans son ordre ; le cran avance quand même. | § 3.5. |
| A21 | Copilote | Offert à tout Président de moins de 8 ans, choisi à l'ouverture parmi les autres membres ; facultatif. | § 3.2. |
| A22 | Texte du Président | Affiché tant qu'un membre a présidé moins de deux fois et que l'étape est Amorçage ou Régime. Chez les Benali-Rousseau : jusqu'au conseil n° 8 compris. | § 3.2, § 3.15. |
| A23 | Minutage des formats | Ordinaire 1-4-5-2-8-3-2 ; court 1-3-4-1-4-1-1 ; minimal 1-3-4-2 (la formule de clôture se dit à la fin du temps Engagements) ; Grand Conseil 1-4-5-2-28-3-2, le temps 5 devenant « La saison » (charte 10, Inventaire 10, fiertés 4, projet 4). | § 3.2 ; 45 minutes à répartir. |
| A24 | Second conseil court de la semaine | Format « court à sujet » : 1-3-8-1-2 (ouverture, mercis, un problème, engagements liés, clôture) = 15. | Mercredi des Petit-Diallo et des Lefèvre. |
| A25 | Conseil fondateur | 3-5-5-12-3-4-8-3-2 = 45 : nom ; objet de parole, mot-signal, coins ; lecture du Socle ; Inventaire ; Roue ; dix temps doux ; engagements ; Défi et Guetteurs ; clôture. | § 3.14. |
| A26 | Plafond de durée | Ordinaire 30, court 18, minimal 12, Grand Conseil 50, fondateur 50, éclair 12. Au plafond : gong, saut direct à la clôture, les sujets non traités attendent. | Doc (30 pour l'ordinaire). |
| A27 | Minute de bougeotte | Réglage (activé ici), après le temps 4 des formats ordinaire et court ; hors des 25 minutes, comptée dans le plafond. | 18 h 12 – 18 h 13 dans le récit. |
| A28 | Quelqu'un quitte la table | Le conseil passe en minimal : restent mercis, bilan, engagements ; le verdict de l'absent est « non dit » ; ses sujets et ceux qui le concernent sont écartés sans vieillir. | § 3.2 ; mois 2. |
| A29 | Rythme du Grand Conseil | Le conseil du 13e dimanche de chaque saison (semaines 13, 26, 39, 52). Sauté, il se tient au premier conseil suivant. Il ne traite aucun sujet de la Boîte. | Doc. |
| A30 | Types de sujets | « Problème » (cinq pas, 8 min) ou « demande » (4 min), cette dernière avec un genre : idée, accord, question au Socle, « pas juste », autre. Le merci n'est pas un sujet. | § 3.1. |
| A31 | Issues d'un sujet | Problème : règle à l'essai, décision datée, ou engagement d'une personne. Demande : décision ; accord ; réponse due (Socle) ; pesée. | Mois 6 : l'idée de Noé devient son engagement. |
| A32 | Plafonds de la Boîte | 3 sujets en attente par personne, mercis non comptés. Une épingle « prioritaire » par personne ; une nouvelle épingle retire l'ancienne. | § 3.1. |
| A33 | Ordre du jour | Proposé : sujets au dernier conseil possible, puis épinglés, puis les plus anciens. Le Président valide ou change. Un problème occupe seul le conseil ; sinon deux demandes ; en court, une. Deux sujets voisins se fusionnent en un. | Thomas réunit les deux dessins. |
| A34 | « Traité sous trois conseils » | Seuls comptent les conseils qui ont un temps Sujets (ordinaire, court). Au troisième, le sujet est marqué « dernier conseil » ; non traité, il est retiré avec le mot « Tu peux le redéposer ». | § 3.1. |
| A35 | Secret de la Boîte | Les papiers sont pliés : type, marque de l'auteur, date. Un sujet se déplie au toucher ; un merci ne se déplie qu'au conseil. | Urne ; « tout reste lisible ». |
| A36 | Mercis | Aucun plafond, aucun compte affiché par personne. Lus au temps 2 ; le Scribe en garde un pour le Grand Livre ; les autres sont effacés à la clôture. | § 3.2, § 3.6.3. |
| A37 | Tirage des Guetteurs | Permutation sans point fixe des présents ; à partir de quatre, aucun couple repris de la semaine précédente. À deux, pas de secret. Générateur à graine, donc rejouable. | § 3.10. |
| A38 | Compteur du Défi | Tout membre l'avance. Mode « cible » : + 1, une fois par jour sauf réglage `parJour`. Mode « étapes » : on coche une étape, sans limite par jour. « Défi tenu » s'affiche dès la cible atteinte et ne se retire plus. | Samedi : « le compteur affiche “Défi tenu” ». |
| A39 | Défi tenu | Temps doux doublé (20 min) au conseil suivant et vignette au Grand Livre. Non tenu : rien, on en choisit un autre. | § 4.2 n° 13. |
| A40 | Choix du Défi | Chacun peut proposer (catalogue ou texte libre) ; une proposition : adoptée ; plusieurs : tirage au chapeau. | § 3.10. |
| A41 | Consentement | Tous les présents lèvent un pouce. Retenue si aucun pouce baissé. Un pouce baissé doit porter une autre proposition. | § 3.4. |
| A42 | Essai d'une règle | Revue au 2e conseil à temps Sujets suivant, au début du temps 5, en un tour de pouces pris sur les huit minutes. Issues : adoptée (elle reçoit son numéro), modifiée (nouvel essai, une seule fois), abandonnée. | La planche devient « la règle n° 1 » au 3e conseil. |
| A43 | Plafond de la charte | 7 au Socle ; 12 règles en comptant essais, adoptées et provisoires ; 3 accords actifs par enfant, un accord signé à plusieurs comptant pour chacun. | § 3.1. |
| A44 | Décision provisoire | Proposée aux adultes quand un même sujet a échoué au consentement à deux conseils ; revue quatre conseils plus tard. | § 3.4. |
| A45 | Socle des Benali-Rousseau | Six règles : modèles 1, 2, 3, 4, 6 et 7. Le modèle 5 (argent, travail, logement, garde) n'est pas retenu à J0. Plafond d'écrans : deux sessions de 45 min par week-end et par enfant ; cadre par défaut : sessions de 30 min, minuteur lancé par un adulte. | « Six règles » ; écrans limités au week-end. |
| A46 | Accord écrans : signataires | Inès et Noé signent le même accord ; un dépassement ne touche que son auteur. | Le récit ne l'attribue à personne. |
| A47 | Accord écrans : calcul | Session permise = max(0, durée − dette). Dépassement = minutes entières au-delà. Dette = reste de l'ancienne + dépassement. Deux dépassements dans la semaine : accord « en révision », cadre par défaut jusqu'au conseil. | § 3.6.5 ; S10. |
| A48 | Suspension d'un accord | Tout membre peut constater que le signe manque ; le droit est suspendu jusqu'au conseil, qui rétablit, modifie ou clôt. | § 3.4. |
| A49 | Pause | N'importe qui la lance. Sablier de 5 min, coins de J0, trois phrases dites à voix haute (l'écran les affiche, n'enregistre rien), réparation proposée puis acceptée. Deuxième Pause de la semaine entre les mêmes : « Ça revient : mettez-le à la Boîte. » | § 3.6.5. |
| A50 | Conseil éclair | 10 min : ouverture 1, cinq pas 8, clôture 1. Un par semaine ; refusé moins de 60 min après la Pause. | § 3.6.5. |
| A51 | Dimanche sans conseil | Vacances déclarées : semaine « en vacances », engagements en sommeil. Sinon : « sauté ». Dans les deux cas la ligne est archivée « non dit ». Trois sautés de suite : la question du § 3.15, une seule fois. | § 3.15 ; S9. |
| A52 | Reprise après vacances | Au premier conseil, le temps 3 devient « Les nouvelles » : pas de verdict ; au temps 6, chacun reformule ou garde, lignes neuves. | S9. |
| A53 | Absence d'un membre | Jour d'absence : ses occasions du jour deviennent « pas eu l'occasion ». Absent le jour du conseil ou quatre jours et plus dans la semaine : ligne grise, aucun verdict. | § 3.5. |
| A54 | Passage d'étape | Proposé à la clôture quand la fenêtre de dates est ouverte et que trois conseils de suite ont été tenus à l'étape ; accepté ou non ; retour libre. Dans le récit : Régime à la clôture du conseil n° 4, Tablette retournée à l'ouverture du n° 14, Cahier le 11 juillet, Mémoire le 10 octobre. | § 3.15. |
| A55 | Encoches à l'étape « Tablette retournée » | Réglage par membre. Ici, seul Noé les garde. | « Pour qui le veut. » |
| A56 | Carte Fantaisie | Un conseil ordinaire ou court sur quatre ; minimal et Grand Conseil ne comptent pas. La carte apparaît retournée sur la Table trois jours avant ; l'Hôte la retourne. | À quatre, un compte strict donnerait toujours le même Hôte ; les conseils minimaux et les Grands Conseils décalent le tour. |
| A57 | Pointure | 1 min × âge par jour, soit × 7 par semaine. Elle se compare à la somme (durée × occasions) des engagements « pour nous » de l'enfant. Elle s'affiche dans la pesée et, comme repère, en formulant un engagement « pour nous ». Elle ne bloque rien. | « Repère haut, pas quota. » |
| A58 | Question du jour | Une par date, dans l'ordre du catalogue à partir de J0 ; lue par l'Hôte. La coche « lue » est facultative. | Lundi : q02. |
| A59 | Point du mercredi | Hors écran. La Table affiche ce jour-là une ligne de rappel ; les pouces ne sont pas saisis. | L'application « se tait ». |
| A60 | Notification | Une par semaine, la veille du conseil à 18 h, aux adultes : « Conseil demain, N sujets ». Simulée. | § 3.14. |
| A61 | Ordre de parole | Bilan : premier adulte rencontré en partant du Président, puis dans le sens des places. Mercis : à partir du voisin du Président. Besoins : enfants d'abord, du plus jeune au plus âgé. | Récit : Thomas, Samia, Noé, Inès. |
| A62 | Inventaire | Jeu de 48 cartes ; la famille écarte celles qui n'existent pas chez elle (ici 12) ; chaque carte gardée va à une seule personne. | 36 cartes chez les Benali-Rousseau, 33 chez les Garnier. |
| A63 | Sortie de Thomas au mois 2 | Premier « pas tenu » (conseil n° 7) : il réduit son seuil de 6 à 5. Second (n° 8) : reformulation et allié, Noé. | Le récit ne dit que la seconde. |
| A64 | Qui touche quoi | Personne ne marque pour un autre : le moteur refuse une encoche dont l'auteur n'est pas le titulaire. Le code des adultes (1234 dans le démonstrateur, affiché) protège Socle, réglages et calendrier. | § 2, § 3.3. |

## 3. Modèle de données

L'état est un seul objet JSON sérialisable. Le moteur ne le modifie jamais en place : `appliquer(etat, evenement)` rend un nouvel état. Les dates sont des chaînes `AAAA-MM-JJ` ; aucune heure n'entre dans les règles, sauf le temps écoulé d'un conseil et d'une Pause, compté en secondes par des événements `tic`.

### 3.1 Structure commentée

```js
{
  version: 1,
  graine: 3, tirages: 0,            // générateur pseudo-aléatoire (mulberry32) : tirages rejouables
  date: "2027-01-03",               // date simulée
  semaine: 1,                       // semaine de conseil en cours ; 0 avant la clôture du conseil fondateur
  conseilsTenus: 0,                 // conseils principaux clos, minimal compris (numéro du prochain = + 1)
  conseilsASujets: 0,               // parmi eux, ceux qui avaient un temps « Sujets » (essais, attente de la Boîte)
  conseilsDepuisFantaisie: 0,       // conseils ordinaires ou courts depuis la dernière carte Fantaisie
  prochainConseil: "2027-01-10",    // premier jour de créneau situé plus de trois jours après la dernière clôture

  famille: {
    id: "benali-rousseau", nomDuConseil: "Le Conseil des Quatre",
    objetDeParole: "l'ammonite", motSignal: "Camembert",
    creneau: { jour: "dimanche", heure: "18:00" },
    places: ["thomas", "samia", "noe", "ines"],   // sens de la parole autour de la Table
    codeAdultes: "1234"
  },

  membres: [{
    id: "noe", prenom: "Noé", age: 7, statut: "enfant",      // "adulte" | "enfant"
    couleur: "#B5562B", embleme: "fusee",
    coin: "le fauteuil du salon",                              // coin de Pause choisi à J0
    gestes: "roue",                                            // "roue" | "garanti" | "toujours" (A19)
    presidences: 0,                                            // conseils présidés
    gardeSesEncoches: true,                                    // lu à partir de l'étape « Tablette retournée »
    planDeRoute: ["patere", "chaussures", "doigt"]             // 0 ou 3 à 5 pictogrammes
  }],

  reglages: {
    formatParDefaut: "ordinaire",      // "ordinaire" | "court" | "minimal"
    bougeotte: true, encochesSurLaTable: true,
    aideAuPresident: "auto",           // "auto" (A22) | "toujours" | "jamais"
    notification: true, vitesseSabliers: 20   // 1 = temps réel ; 20 = accéléré (propre au démonstrateur)
  },

  roue: { ordre: ["thomas", "noe", "ines", "samia"], cran: 0, sansGesteLaSemaineDerniere: [] },

  engagements: [{
    id: "n1", membre: "noe", issuDe: null,
    quand: "je rentre de l'école", alors: "j'accroche mon manteau et je range mes chaussures",
    famille: "moi",                    // "moi" | "nous"
    type: "RI",                        // RI | CC | PS | RT | RG
    mode: "compte",                    // "compte" | "ressenti"
    jours: ["lundi", "mardi", "jeudi", "vendredi"], seuil: 3,   // occasions = jours.length
    critere: "manteau à la patère, chaussures dans le meuble",
    dureeMin: 1, catalogue: "e01",
    statut: "actif",                   // "actif" | "sommeil" | "acquis" | "clos" | "reformule" | "au_cahier"
    depuisConseil: 0, tenus: 0, pasTenusDeSuite: 0,
    allie: null,                       // { membre, forme }
    ligne: { semaine: 1, occasions: 4, seuil: 3, marques: {} },   // marques : date → "fait" | "pas_fait" | "pas_occasion"
    historique: []                     // { semaine, conseil, encoches, occasions, seuil, repere, verdict, sortie }
  }],

  defi: { id: "d01", texte: "…", mode: "cible", cible: 5, parJour: 1, compteur: 1,
          etapes: null,                // en mode "etapes" : [{ texte, faite }]
          joursAvances: ["2027-01-03"], tenu: false, propositions: [] },

  boite: [{
    id: "b1", auteur: "ines", type: "probleme",   // "probleme" | "demande" | "merci"
    genre: null,                                  // demande : "idee" | "accord" | "question_socle" | "pas_juste" | "autre"
    support: "dessin",                            // "voix" | "dessin" | "texte"
    texte: "Il se passe que des Lego sont de mon côté de la chambre.",
    pour: null,                                   // merci : destinataire
    concerne: [], aParleAvant: false, prioritaire: false,
    deposeLe: "2027-01-05", conseilsAttendus: 0,
    statut: "en_attente"                          // "en_attente" | "traite" | "fusionne" | "retire" | "lu"
  }],

  guetteurs: { ines: "noe", noe: "samia", samia: "thomas", thomas: "ines" },   // qui guette qui, cette semaine

  charte: {
    socle:   [{ id: "k1", modele: "s1", domaine: "securite", texte: "…", raison: "…", signataires: ["samia", "thomas"] }],
    cadreEcrans: { sessionsParWeekEnd: 2, dureeMin: 45, defautMin: 30 },
    regles:  [{ id: "r1", numero: null, texte: "…", rappel: "…", signe: "…", sujet: "b1",
                statut: "essai",                  // "essai" | "adoptee" | "provisoire" | "abandonnee" | "retiree"
                essais: 1, neeAuConseil: 1, revueAuConseilASujets: 3, pouces: {} }],
    accords: [{ id: "a2", enfants: ["ines", "noe"], droit: "…", responsabilite: "…", signe: "…", clause: "…",
                ecrans: true, conclusAuConseil: 5,
                etats: { ines: { statut: "actif", dette: 0, depassements: 0, sessions: 0 } } }],   // "actif" | "suspendu" | "revision" | "clos"
    articlesDesAges: [{ id: "g1", texte: "…", raison: "…", ageDuCadet: 9, conseil: 4 }],
    questionsAuSocle: [{ id: "q1", auteur: "noe", socle: "k2", texte: "…", poseeAuConseil: 3, reponse: null }],
    usagesDuSocle: []                             // { conseil, idee, motif, par }
  },

  inventaire: {
    cartes: { c01: "samia" /* … 36 cartes */ }, ecartees: ["c09" /* … 12 */],
    releves: [{ conseil: 0, date: "2027-01-03", comptes: { samia: 19, thomas: 12, ines: 4, noe: 1 } }]
  },

  tempsDoux: ["bataille corse" /* … dix */],
  saison: { numero: 1, projet: null, fiertes: {} },

  grandLivre: [{                                  // une page par conseil, plus les pages d'acquis
    genre: "conseil",                             // "fondateur" | "conseil" | "acquis" | "photo"
    conseil: 1, semaine: 1, date: "2027-01-10", format: "ordinaire", dureeMin: 26,
    roles: { presidence: "thomas", temps: "noe", scribe: "ines", hote: "samia" }, copilote: null,
    fantaisie: null, merci: { de: "ines", pour: "noe", texte: "…" },
    verdicts: [{ membre: "ines", engagement: "i1", encoches: 6, occasions: 7, seuil: 7, repere: "a_moitie", verdict: "a_moitie", sortie: "deplacer" }],
    defi: { id: "d01", compteur: 5, cible: 5, tenu: true },
    decisions: ["…"], signatures: ["thomas", "samia", "noe", "ines"], tempsDoux: { jeu: "bataille corse", minutes: 20 }
  }],

  dimanches: [],                                  // { semaine, date, statut: "tenu" | "vacances" | "saute" | "hors_ecran", conseil, format }
  presence: { absences: [], vacances: null },     // absences : { membre, du, au, motif } ; vacances : { jusquAu }
  effacement: { etape: "amorcage",                // "amorcage" | "regime" | "retournee" | "cahier" | "memoire"
                conseilsDeSuite: 0, sautesDeSuite: 0, questionPosee: false, livreCommande: false },

  conseil: null,   // conseil en cours : { numero, format, temps, pas, ecouleS, copilote, reprise, absents, ordreDuJour,
                   //   mercis, gardeMerci, verdicts, sorties, idees, pouces, decisions, signatures, tempsDoux, bougie, panier }
  pause: null,     // { lancePar, entre, ecouleS, phrasesDites, reparation }
  pausesDeLaSemaine: [],                          // paires déjà passées par une Pause cette semaine
  questionsLues: [],                              // dates où l'Hôte a coché « lue »
  journal: []                                     // tous les événements appliqués, dans l'ordre
}
```

### 3.2 État initial : fin de J0, dimanche 3 janvier 2027 au soir

C'est l'état du mode Libre après « Réinitialiser », et celui du récit après le pas 6. Il s'obtient en rejouant les pas 1 à 6 à partir de `ETAT_AVANT_J0` (les quatre membres, rien d'autre) ; les valeurs ci-dessous servent de test.

| Champ | Valeur |
|---|---|
| `date`, `semaine`, `conseilsTenus`, `prochainConseil` | `2027-01-03`, 1, 0, `2027-01-10` |
| Membres | Thomas, 40, adulte, `#3F6C8F`, emblème `de`, coin « le bureau » · Samia, 39, adulte, `#7A4E7E`, `fougere`, « le balcon » · Inès, 10, enfant, `#2F7A64`, `plume`, « son lit » · Noé, 7, enfant, `#B5562B`, `fusee`, « le fauteuil du salon », plan de route `patere`, `chaussures`, `doigt` |
| Roue | ordre Thomas, Noé, Inès, Samia ; cran 0 : Présidence Thomas, Temps Noé, Scribe Inès, Hôte Samia |
| Engagement `t1` | Thomas · « Quand je passe à table le soir, alors je pose mon téléphone dans le panier. » · nous · RG · compté · dim., lun., mar., mer., jeu., ven., sam. · seuil 6 · critère « téléphone dans le panier avant de m'asseoir » · `e37` · marques : `2027-01-03` fait |
| Engagement `s1` | Samia · « Quand je rentre du collège, alors je m'assois dix minutes avec un thé avant de toucher à quoi que ce soit. » · moi · RI · lun., mar., jeu., ven. · seuil 3 · critère « assise, thé servi, dix minutes au minuteur » · `e08` · aucune marque |
| Engagement `i1` | Inès · « Quand le dîner est fini, alors je débarrasse et j'essuie la table. » · nous · CC · les sept soirs · seuil 7 · critère « plus rien sur la table, éponge passée » · 5 min · `e10` · marques : `2027-01-03` fait |
| Engagement `n1` | Noé · « Quand je rentre de l'école, alors j'accroche mon manteau et je range mes chaussures. » · moi · RI · lun., mar., jeu., ven. · seuil 3 · `e01` · aucune marque |
| Défi | `d01` « Cinq dîners à quatre avec la question du jour » · cible 5 · compteur 1 · `joursAvances` : `2027-01-03` |
| Boîte | vide |
| Guetteurs (secrets) | Inès guette Noé · Noé guette Samia · Samia guette Thomas · Thomas guette Inès |
| Socle | 6 règles `k1`, `k2`, `k3`, `k4`, `k6`, `k7` (section 9.5), signées Samia et Thomas |
| Règles, accords | aucune, aucun |
| Inventaire | 36 cartes gardées, 12 écartées (section 9.8) ; relevé de J0 : Samia 19, Thomas 12, Inès 4, Noé 1 ; puis `c25` déplacée d'Inès à Noé : comptes courants 19, 12, 3, 2 |
| Temps doux | bataille corse, Uno, cache-cache dans le noir, Dobble, mime des animaux, mikado, dessin à quatre mains, billes dans le couloir, blind test de Papa, Qui est-ce ? |
| Grand Livre | 1 page, genre `fondateur` |
| Effacement | `amorcage` |
| `questionsLues` | `2027-01-03` |

## 4. Règles formalisées

### 4.1 Principes du moteur

- `appliquer(etat, evenement)` rend `{ etat, refus, effets }`. Si une garde échoue, `etat` est rendu inchangé et `refus` porte le message à afficher (section 4.5) ; rien n'est écrit au journal. `effets` liste ce que l'interface doit signaler (par exemple `defi_tenu`, `acquis_possible`, `sortie_due`, `question_reprise`).
- `rejouer(etat, evenements)` applique une liste ; `etatAuPas(n)` rejoue les pas 1 à n du récit depuis `ETAT_AVANT_J0`. Les sauts de la régie utilisent `etatAuPas`.
- Tout tirage passe par `tirer(etat, n)` (mulberry32 sur `graine + tirages`, puis `tirages + 1`) ou par un paramètre explicite de l'événement, que le récit fournit toujours.
- Un événement est un objet `{ type, ...parametres }`. Les événements sont le vocabulaire commun du récit et du mode Libre.

### 4.2 Fonctions de lecture

| Fonction | Entrées | Résultat, formule | Cas limites | Exemple |
|---|---|---|---|---|
| `plancherSeuil(occasions)` | entier | ⌈occasions ÷ 2⌉, au moins 1 ; 0 si 0 occasion | — | 7 → 4 ; 4 → 2 ; 1 → 1 |
| `verdictRepere(encoches, seuil)` | entiers | `tenu` si e ≥ s ; `a_moitie` si e ≥ ⌈s ÷ 2⌉ ; sinon `pas_tenu` ; `null` si s = 0 ou mode ressenti | seuil 1 : jamais `a_moitie` | (6, 7) → à moitié ; (2, 6) → pas tenu ; (2, 3) → à moitié |
| `ligne(etat, engagement)` | — | `{ cases: [{ date, jour, marque }], encoches, occasions, seuil, repere }` ; une case par jour nommé de la semaine en cours, dans l'ordre des dates à partir du jour de la clôture (A2) | jour d'absence : `pas_occasion` | Thomas, jeudi 7 : 4 encoches, 7 occasions, seuil 6 |
| `apresPasOccasion(occasions, seuil)` | entiers | `{ occasions − 1, max(plancherSeuil(occasions − 1), seuil − 1) }` | 1 occasion → `{ 0, 0 }` | (4, 3) → (3, 2) ; (4, 2) → (3, 2) ; (7, 7) → (6, 6) |
| `peutMarquer(etat, membre, engagement, date)` | — | vrai si le membre est le titulaire, l'engagement actif et compté, `date` = `etat.date`, et cette date est la case d'un jour nommé (A2) | — | Inès, jeudi 7, pour le mercredi 6 → faux |
| `maxEngagements(etat)` | — | 2 si `semaine ≥ 5`, ou si `semaine = 4` et un conseil est ouvert ; sinon 1 | — | conseil n° 1 → 1 ; conseil n° 4 → 2 |
| `rolesDeLaSemaine(etat, date)` | — | prend `roue.ordre` tourné de `cran`, retire les absents, distribue selon l'effectif (A18), puis applique `gestes` (A19) | effectif 1 : aucun conseil | cran 0 → Thomas P, Noé T, Inès S, Samia H ; cran 1 → Noé P, Inès T, Samia S, Thomas H |
| `aideAuPresident(etat)` | — | `texte` si réglage `toujours`, ou `auto` avec étape ∈ {amorçage, régime} et un membre à moins de 2 présidences ; sinon `titres` | — | conseil n° 8 → texte ; n° 9 → titres |
| `minutage(format, reglages)` | — | liste `{ temps, minutes }` (A23 à A25) ; bougeotte : 1 min après « Défi » | plafond : A26 | ordinaire → 1, 4, 5, 2, (1), 8, 3, 2 |
| `formatDuJour(etat)` | — | `grand` si `semaine % 13 = 0` ou si un Grand Conseil est dû ; sinon `reglages.formatParDefaut` | reprise après vacances : drapeau `reprise` | semaine 13 → grand |
| `joursAvantConseil(etat)` | — | `prochainConseil − date`, en jours | 0 : « Conseil ce soir, 18 h » ; 1 : « Conseil demain » | jeudi 7 janvier → 3 |
| `sujetsEnAttente(etat)` | — | papiers `en_attente` dont le type n'est pas `merci` | — | samedi 9 janvier → 3 |
| `ordreDuJourPropose(etat)` | — | tri : `conseilsAttendus = 2` d'abord, puis épinglés, puis `deposeLe` ; un problème seul, sinon deux demandes (une en court) | sujets concernant un absent : exclus | conseil n° 1 → `b1` |
| `guetteursTires(etat, presents)` | — | permutation sans point fixe ; à partir de 4, aucun couple de la semaine précédente | 2 présents : échange simple ; 1 : aucun | — |
| `fantaisieDue(etat)` | — | vrai si `conseilsDepuisFantaisie = 3` et format ordinaire ou court | — | vrai aux conseils n° 4, 9, 14, 18 du récit |
| `questionDuJour(date)` | date | `QUESTIONS[(date − J0) mod 42]` | — | 4 janvier → `q02` |
| `pointure(age)` | années | `{ parJour: age, parSemaine: 7 × age }` minutes | — | Noé : 7 et 49 ; Inès : 10 et 70 |
| `chargeHebdo(etat, membre)` | — | somme de `dureeMin × occasions` sur ses engagements « nous » actifs | ressenti : 0 | Inès, semaine 2 : 5 × 6 = 30 min, pointure 70 |
| `pesee(etat, a, b)` | deux enfants | pour chacun : âge, pointure, charge hebdomadaire, engagements, accords, articles des âges qui le citent | — | section 5.5 |
| `sessionEcran(accordEtat, cadre, minutes)` | — | `permise = max(0, duree − dette)` ; `depassement = max(0, minutes − permise)` ; `dette = max(0, dette − duree) + depassement` | 3e session du week-end : refusée | dette 0, 70 min → dépassement 25, dette 25 ; puis permise = 20 |
| `comptesInventaire(etat)` | — | nombre de cartes par membre | — | fin de J0 : 19, 12, 3, 2 |
| `etapeProposee(etat)` | — | étape suivante si `conseilsDeSuite ≥ 3` et fenêtre ouverte : régime à partir de la semaine 5, retournée 14, cahier 27, mémoire 40 ; retournée exige en plus deux présidences par membre | — | clôture du conseil n° 4 → régime |
| `notificationDuJour(etat)` | — | la veille du conseil : « Conseil demain, N sujets » ; sinon `null` | N = 0 : « Conseil demain » | samedi 9 janvier → « Conseil demain, 3 sujets » |

### 4.3 Types d'événements

**Fondation et réglages** (code des adultes pour les cinq premiers) :

| Type | Paramètres | Refus | Effet |
|---|---|---|---|
| `socle_signer` | `id, modele, domaine, texte, raison, signataires` | huitième règle ; raison vide ; un adulte manque à la signature | ajoute au Socle |
| `socle_retirer` | `id` | — | retire la règle |
| `reglage_changer` | `cle, valeur` | — | modifie `reglages` ou un membre (`gestes`, `gardeSesEncoches`) |
| `presence_declarer` | `membre, du, au, motif` | — | ajoute une absence |
| `vacances_declarer` | `jusquAu` (date de reprise) | date passée | `presence.vacances` ; engagements en `sommeil` |
| `fondation_regler` | `nomDuConseil, objetDeParole, motSignal, coins, creneau` | hors conseil fondateur | remplit `famille` et les coins |
| `roue_tirer` | `ordre` (facultatif) | — | fixe `roue.ordre`, cran 0 |
| `temps_doux_lister` | `liste` | pas exactement dix | fixe la liste |
| `temps_doux_remplacer` | `entre, sort` | `sort` absent de la liste | « pour ajouter, on retire » |
| `inventaire_trier` | `cartes, ecartees` | une carte sans personne | fixe les cartes, ajoute un relevé |
| `inventaire_deplacer` | `carte, vers` | — | change le titulaire d'une carte |
| `etape_passer` | `etape` | — | change `effacement.etape` ; `conseilsDeSuite = 0`. Vers `cahier` ou `memoire` : les engagements actifs passent au statut `au_cahier` (plus de ligne, plus d'affichage), le Défi et les Guetteurs sont retirés ; retour vers une étape antérieure : ils reviennent `actif`, lignes neuves |
| `reprise_repondre` | `reponse` : `reprendre`, `vacances`, `arreter` | question non posée | `reprendre` : rien ; `vacances` : ouvre le choix de la date ; `arreter` : étape `memoire` |
| `livre_commander` | — | — | `effacement.livreCommande = true` (simulé) |

**La semaine** :

| Type | Paramètres | Refus | Effet |
|---|---|---|---|
| `jour_passer` | — | conseil ou Pause en cours | date + 1 ; occasions du jour des absents en `pas_occasion` ; si l'on quitte `prochainConseil` sans conseil clos : dimanche `vacances` ou `saute`, lignes archivées « non dit », lignes neuves, `semaine + 1`, `prochainConseil + 7`, et pour un sauté `sautesDeSuite + 1`, `conseilsDeSuite = 0` ; à 3 sautés, effet `question_reprise` une seule fois ; à l'étape Mémoire, le dimanche est noté `hors_ecran`, sans rien compter |
| `aller_au` | `date` | date passée | répète `jour_passer` |
| `encoche_marquer` | `membre, engagement, marque, date` (défaut : aujourd'hui) | R1, R2, R3 | écrit la marque du jour ; `pas_occasion` applique `apresPasOccasion` ; repasser à `fait` ou `pas_fait` rétablit occasions et seuil |
| `defi_avancer` | `par, etape` (mode étapes) | R4 ; aucun Défi | compteur + 1 ou étape cochée ; `tenu` dès la cible ; effet `defi_tenu` |
| `defi_reculer` | `par` | Défi déjà tenu un autre jour ; rien à annuler aujourd'hui | annule l'avance du jour |
| `boite_deposer` | `auteur, type, genre, support, texte, pour, concerne, aParleAvant, prioritaire` | R5, R6, R7 | ajoute un papier plié ; une épingle retire l'ancienne du même auteur |
| `boite_retirer` | `id, par` | `par` n'est pas l'auteur | statut `retire` |
| `boite_epingler` | `id, par` | `par` n'est pas l'auteur | bascule l'épingle ; retire celle d'un autre papier du même auteur |
| `question_lire` | — | — | ajoute la date à `questionsLues` |
| `pause_lancer` | `par, entre` | Pause déjà en cours | ouvre `pause` (300 s) ; si la paire est déjà dans `pausesDeLaSemaine` : effet `ca_revient` |
| `tic` | `secondes` | — | ajoute au temps écoulé du conseil ou de la Pause ; au plafond du conseil : effet `plafond`, saut au dernier temps |
| `trois_phrases_dire` | `membre` | avant la fin du sablier | note que le membre a dit ses trois phrases |
| `reparation_proposer` | `par, a, reparation, precision` | — | propose ; `reparation_accepter` la scelle |
| `pause_fermer` | — | — | range la paire dans `pausesDeLaSemaine`, `pause = null` |
| `ecran_session` | `accord, enfant, minutes` | accord suspendu ou en révision ; troisième session | applique `sessionEcran` ; au 2e dépassement de la semaine : statut `revision` |
| `accord_suspendre` | `accord, enfant, par` | — | statut `suspendu` jusqu'au conseil |

**Le conseil** :

| Type | Paramètres | Refus | Effet |
|---|---|---|---|
| `conseil_ouvrir` | `format, copilote, reprise, minutesApresLesFaits` (éclair) | R8 ; copilote pour un Président de 8 ans ou plus ; éclair : R9 | crée `conseil` au premier temps, avec rôles, absents, ordre du jour proposé |
| `bougie_allumer`, `telephones_au_panier` | — | — | drapeaux d'ambiance du temps 1 |
| `carte_fantaisie_retourner` | `carte` (facultatif) | carte non due | fixe la carte du conseil |
| `ordre_du_jour_fixer` | `sujets` : identifiants ou `{ fusion, titre }` | deux problèmes ; plus de deux demandes | fixe l'ordre du jour ; une fusion crée un sujet et marque les anciens `fusionne` |
| `conseil_avancer` | — | R10 au passage du dernier temps | temps suivant ; note l'heure |
| `pas_avancer` | — | hors des cinq pas | pas suivant du problème |
| `table_quitter` | `membre` | — | format `minimal` ; membre dans `absents` ; ses sujets et ceux qui le concernent quittent l'ordre du jour sans vieillir |
| `merci_reveler` | `guetteur, texte` | il ne guette personne | ajoute le merci du Guetteur |
| `merci_lire` | `id` | — | papier `lu` |
| `merci_garder` | `de, pour, texte` | un merci est déjà gardé | merci du Grand Livre |
| `nouvelle_dire` | `membre` | conseil sans `reprise` | remplace le verdict |
| `verdict_prononcer` | `membre, engagement, verdict` | pas le titulaire ; déjà prononcé | note verdict et repère ; `tenu` : `tenus + 1`, `pasTenusDeSuite = 0` ; `pas_tenu` : `pasTenusDeSuite + 1` ; `a_moitie` : `pasTenusDeSuite = 0` ; effets `sortie_due`, `sortie_proposee`, `reformulation_due` (2 de suite), `acquis_possible` (`tenus ≥ 4`) |
| `sortie_choisir` | `engagement, sortie` (`reduire`, `deplacer`, `allie`, `garder`) et selon le cas `seuil, jours, quand, alors, allie` | `garder` après `pas_tenu` ; seuil hors bornes ; réduire sans rien réduire | enregistre la sortie ; elle s'applique à la ligne de la semaine suivante |
| `engagement_reformuler` | `engagement` + champs du nouveau | pas de reformulation due | ancien `reformule` ; nouveau avec `issuDe`, `tenus = 0` |
| `acquis_declarer` | `engagement, titre` | `tenus < 4` | statut `acquis` ; page d'acquis ; question à poser quatre conseils plus tard (au conseil n° `conseilsTenus + 5`, le conseil en cours n'étant pas encore compté) |
| `acquis_confirmer` | `engagement, reponse` | — | note la réponse à « Ça tient toujours ? » |
| `defi_constater` | — | — | note le résultat au conseil |
| `regle_revoir` | `regle, issue, texte` | second renouvellement d'essai | `adoptee` : numéro = plus grand numéro + 1 ; `modifiee` : `essais = 2`, revue deux conseils plus loin ; `abandonnee` |
| `fait_noter`, `besoin_noter`, `idee_noter` | `texte` ; `membre` ou `de` | — | remplissent les pas 1 à 3 |
| `socle_opposer` | `idee, socle, motif, par` | `par` n'est pas adulte ; motif vide | écarte l'idée ; ligne dans `usagesDuSocle` |
| `pouces_lever` | `idee, pouces, contrePropositions` | un présent n'a pas levé de pouce ; pouce baissé sans autre proposition | idée retenue si aucun pouce baissé |
| `regle_essayer` | `texte, rappel, signe` | aucune idée retenue ; R11 | règle à l'essai, revue au deuxième conseil à sujets suivant (`conseilsASujets + 3`, le conseil en cours n'étant pas encore compté) ; sujet `traite` |
| `decision_noter` | `texte` | — | décision au Grand Livre ; sujet `traite` |
| `decision_provisoire` | `texte, par` | `par` n'est pas adulte ; moins de deux échecs du consentement | règle `provisoire`, revue quatre conseils plus loin |
| `accord_conclure` | `enfants, droit, responsabilite, signe, clause, ecrans` | R12 | ajoute l'accord |
| `accord_rediscuter` | `accord, enfant, issue` (`retabli`, `modifie`, `clos`) | — | remet l'accord en état |
| `question_socle_repondre` | `question, reponse` | pas un adulte | réponse inscrite |
| `article_des_ages_ecrire` | `texte, raison, ageDuCadet` | raison vide | ajoute l'article |
| `pesee_conclure` | `sujet, issue` (`expliquer`, `ajuster`, `compenser`), `texte` | — | décision ; `expliquer` exige ensuite un article des âges |
| `engagement_formuler` | `membre, quand, alors, famille, type, mode, jours, seuil, critere, dureeMin, catalogue` | R13, R14, R15 | nouvel engagement actif, ligne ouverte à la clôture |
| `engagement_garder` | `engagement` | — | rien, sinon la trace |
| `engagement_ajuster` | `engagement` + champs modifiés | seuil hors bornes | même identifiant, `tenus` conservé |
| `engagement_changer` | `engagement` + champs du nouveau | — | ancien `clos` ; nouveau, `tenus = 0` |
| `defi_proposer`, `defi_tirer`, `defi_choisir` | `id` ou `texte, mode, cible, etapes` ; `resultat` | cible hors 3–30 ; étapes hors 3–5 | fixe le Défi de la semaine suivante |
| `guetteurs_tirer` | `tirage` (facultatif) | tirage avec point fixe | fixe les Guetteurs de la semaine suivante |
| `charte_relire`, `fierte_dire`, `projet_choisir` | `adoptees, retirees` ; `membre, texte` ; `texte` | hors Grand Conseil | temps « La saison » ; une règle encore à l'essai peut y être adoptée sans attendre sa revue |
| `dictee_enregistrer` | `verdicts, decisions, merci` | étape autre que `retournee` | applique en bloc verdicts, décisions et merci gardé |
| `page_photographier` | — | étape autre que `cahier` | page `photo` au Grand Livre ; clôt le conseil |
| `signer` | `membre` | — | ajoute la signature |
| `temps_doux_choisir` | `jeu` | hors de la liste | 20 min si le Défi de la semaine est tenu, sinon 10 |
| `conseil_clore` | — | R10 | voir ci-dessous |

**Effet de `conseil_clore`**, dans l'ordre : (1) écrit la page du Grand Livre ; (2) pour chaque engagement actif, archive la ligne dans `historique` avec son verdict (« non dit » s'il manque), applique la sortie ou l'ajustement, ouvre la ligne de la semaine suivante ; (3) `conseilsTenus + 1` ; si le format a un temps Sujets, `conseilsASujets + 1` et `conseilsAttendus + 1` pour chaque sujet resté en attente, retiré s'il atteint 3 ; (4) efface les mercis lus, sauf celui du Grand Livre ; (5) `roue.cran + 1` et `presidences + 1` pour le Président ; (6) remplace le Défi et les Guetteurs (tirage automatique s'il n'a pas été fait) ; (7) `semaine + 1`, calcule `prochainConseil`, ajoute le dimanche à `dimanches` ; (8) remet à zéro `depassements` et `sessions` des accords écrans, garde la dette ; (9) `conseilsDeSuite + 1`, `sautesDeSuite = 0`, `pausesDeLaSemaine = []` ; (10) met à jour `conseilsDepuisFantaisie` ; (11) émet `etape_proposee` si `etapeProposee` répond. Le conseil fondateur ne fait que (1), (2), (6) et (7), avec `semaine = 1`. Le conseil éclair et le court à sujet ne font que (1), le traitement de leur sujet et (3) pour `conseilsASujets`.

### 4.4 Macros du récit

Les pas 21 à 35 résument des semaines entières par des **fiches de semaine** (section 7.3). Trois événements composés, que le moteur développe en événements élémentaires :

| Macro | Développement |
|---|---|
| `semaine_vivre { fiche }` | avance la date jusqu'au jour du conseil ; applique les dépôts de la fiche à leur date ; pour chaque engagement compté, garde les marques déjà posées, puis pose `fait` sur les premiers jours nommés encore libres jusqu'au nombre d'encoches de la fiche, `pas_fait` sur les autres (le jour du conseil, case du début de semaine, est marqué en premier) ; porte le compteur du Défi à sa valeur, un pas par jour à partir du lendemain du conseil ; coche « lue » la question de ces jours-là |
| `conseil_resumer { fiche }` | ouvre le conseil s'il ne l'est pas (à l'étape `retournee` : un seul `dictee_enregistrer` remplace mercis, verdicts et décisions), puis joue : carte Fantaisie, merci gardé, verdicts (égaux au repère ; lettre de la fiche pour le ressenti), sorties, acquis, revues, sujets et décisions, opérations sur les engagements, Défi suivant, Guetteurs (tirage du générateur), signatures de tous les présents, temps doux, clôture |
| `semaine_resumer { fiche }` | `semaine_vivre` puis `conseil_resumer` ; fiche `vacances` : `vacances_declarer` si aucune n'est en cours, puis `aller_au` le lundi suivant ; fiche `saute` ou `hors_ecran` : `aller_au` le lundi suivant ; fiche `cahier` : `aller_au` le dimanche, `conseil_ouvrir`, `page_photographier` ; fiche `Grand` : conseil guidé complet, à toute étape |

### 4.5 Messages de refus

| Code | Garde | Message |
|---|---|---|
| R1 | la marque vise un jour passé | « Une encoche, c'est quand c'est fait. » |
| R2 | l'auteur n'est pas le titulaire | « Personne ne touche la page d'un autre. » |
| R3 | ce jour n'est pas un jour de l'engagement | « Pas d'occasion prévue aujourd'hui. » |
| R4 | Défi déjà avancé ce jour | « Le Défi a déjà avancé aujourd'hui. » |
| R5 | trois sujets en attente pour l'auteur | « Tu as déjà trois sujets dans la Boîte. Retires-en un, ou attends le conseil. » |
| R6 | règle « en parler d'abord » en vigueur, sujet qui concerne quelqu'un, case non cochée | « Avant de le déposer, parle-lui-en une fois. C'est notre règle. » |
| R7 | merci sans destinataire, ou adressé à soi | « Un merci s'adresse à quelqu'un d'autre. » |
| R8 | un conseil est déjà ouvert, ou un seul membre présent | « Le conseil est déjà ouvert. » / « Il faut être au moins deux pour tenir conseil. » |
| R9 | conseil éclair déjà tenu cette semaine, ou moins de 60 minutes après les faits | « Un conseil éclair par semaine. » / « Pas à chaud : attendez une heure. » |
| R10 | clôture avec une sortie manquante, une reformulation due ou une signature manquante | « Il manque une sortie pour l'engagement de Thomas. » / « Cet engagement doit être reformulé avant de lever le conseil. » / « Il manque la signature de Noé. » |
| R11 | treizième règle | « La charte a déjà douze règles : pour ajouter, on retire. » |
| R12 | quatrième accord actif d'un enfant | « Inès a déjà trois accords : pour ajouter, on retire. » |
| R13 | engagement au-delà du maximum | « Un seul engagement pour l'instant. Le deuxième viendra après quatre semaines. » / « Deux engagements, pas plus. » |
| R14 | second engagement d'un adulte sans aucun « pour nous » | « À deux engagements, un parent en prend un pour nous. » |
| R15 | seuil hors bornes, ou prosocial compté | « Le seuil va de la moitié des occasions à toutes. » / « L'entraide se juge au ressenti, sans encoche. » |

## 5. Écrans

Format de référence : tablette en paysage, 1180 × 820, dont 56 px pris en bas par la régie (plus le bandeau de légende en mode Récit) : le produit dispose d'environ 1180 × 700 et ne doit jamais défiler à l'écran de la Table ni en mode Conseil. Version téléphone : 390 × 844, une colonne.

### 5.1 Cadre commun

- **Bandeau du haut** (56 px, fond papier, filet d'encre dessous). À gauche : le nom du conseil (`famille.nomDuConseil`) et la date simulée en toutes lettres (« jeudi 7 janvier »). Au centre, quatre onglets en texte : « La Table », « La Boîte », « La Charte », « Le Grand Livre ». À droite : le bouton rond **« Pause »** (48 px, laiton, toujours visible, étiquette accessible « Lancer une Pause — mot-signal : Camembert »), puis le cadenas « Coin des adultes ».
- « Ma page » s'ouvre en touchant une place de la Table ; « Le Conseil » en touchant la bougie ou la plaque du centre. Ancres : `#table`, `#mapage`, `#boite`, `#conseil`, `#charte`, `#livre`, `#adultes`.
- **Qui agit ?** En mode Libre, une pastille du bandeau montre le membre pour qui l'on agit (marque et prénom) ; toucher une place le change ; la Boîte et la Charte offrent la même rangée de quatre marques (« C'est qui ? »). Tout événement porte ce membre.
- **Billets.** Les confirmations et les refus s'affichent sur un billet de papier en bas à gauche, au-dessus de la régie, quatre secondes, `aria-live="polite"`. Jamais de fenêtre du navigateur.
- **Ce que l'on ne voit nulle part** : un total par personne, un classement, un pourcentage, une couleur d'alerte, une étoile, une série.
- **Téléphone.** Le bandeau garde le nom du conseil, le bouton « Pause » et un bouton « Écrans » qui ouvre la liste des sept écrans en pleine page.

### 5.2 La Table

**But.** Le cadre posé dans la cuisine : on y lit en trois secondes où en est chacun et quand est le conseil. On n'y lit aucun jugement.

**Zones.** Un plateau de bois vu de dessus (rectangle aux coins très arrondis, veinage discret) occupe toute la surface sous le bandeau. Les places sont des sets de papier posés à cheval sur le bord : à quatre, deux en haut et deux en bas, dans l'ordre de `famille.places` en tournant (Thomas en haut à gauche, Samia en haut à droite, Noé en bas à droite, Inès en bas à gauche) ; à trois, deux en haut et une en bas ; à cinq, trois et deux ; à deux, face à face à gauche et à droite. Le texte n'est jamais tourné. Le centre du plateau porte trois objets alignés et, dessous, la carte de la question du jour.

| Composant | Ce qu'il affiche | Source | Geste → événement |
|---|---|---|---|
| Place : en-tête | marque du membre (disque de 48 px à sa couleur, emblème), prénom, insigne en carton du rôle (« Présidence », « Gardien du temps », « Scribe », « Hôte », « Veilleur ») | `membres`, `rolesDeLaSemaine` | toucher la place → volet « Aujourd'hui » de ce membre (ses trois boutons du jour et « Ouvrir ma page ») |
| Place : phrase | « Quand…, alors je… » en écriture manuscrite, trois lignes au plus ; second engagement dessous, plus petit | `engagements` actifs du membre | — |
| Place : ligne d'encoches | une case par jour nommé, initiale du jour dessous (D L M M J V S, dans l'ordre de la semaine de conseil) ; **fait** : une entaille (trait épais légèrement incliné) ; **pas fait** : un petit cercle vide ; **pas eu l'occasion** : case hachurée ; jour passé sans marque : case vide ; **aujourd'hui** : case cernée d'un trait couleur flamme ; à droite « seuil 6 » et une encoche fine au-dessus de la case du seuil | `ligne(etat, engagement)` | — |
| Place : variantes | au ressenti : « au ressenti » à la place de la ligne ; absent : place grisée, « absent jusqu'au 12 » ; réglage `encochesSurLaTable` à faux : phrase seule ; aucun engagement : « pas d'engagement cette semaine » | — | — |
| Centre gauche : le Défi | titre « Le Défi », texte, pions (un par unité jusqu'à 10 ; au-delà une réglette et « 12 sur 30 ») ou liste d'étapes à cocher ; bouton « Un de plus » ; tenu : « Défi tenu », pions pleins, « Dimanche, le temps doux durera vingt minutes. » | `defi` | « Un de plus » → `defi_avancer` ; coche → `defi_avancer { etape }` |
| Centre : la bougie | bougie éteinte, objet de parole posé à côté, plaque « Conseil dans 3 jours » / « Conseil demain » / « Conseil ce soir, 18 h » ; le jour du conseil la bougie est allumée et la plaque porte le bouton « Ouvrir le conseil » ; en mode Libre, les autres jours, un lien « Tenir conseil aujourd'hui » | `joursAvantConseil`, `presence.vacances` | → écran Conseil (antichambre) |
| Centre droit : la Boîte | une boîte en carton à fente, « 3 sujets », « 1 sujet » ou « Boîte vide » ; jamais le nombre de mercis | `sujetsEnAttente` | toucher → écran Boîte |
| Question du jour | « Question du jour — lue par Samia, Hôte », la question, case « lue » | `questionDuJour(date)`, rôle Hôte | case → `question_lire` |
| Carte Fantaisie | dos de carte, « Carte Fantaisie — à retourner par l'Hôte », trois jours avant un conseil qui en comporte une | `fantaisieDue` | toucher → `carte_fantaisie_retourner` |
| Ligne du mercredi | « Ce soir à table : le point de trois minutes. Un pouce chacun. » | jour = mercredi | — |

**États vides.** Avant J0 : quatre places portant seulement prénom et marque ; au centre, « Conseil fondateur dimanche 3 janvier, 17 h 30 ». Conseil en vacances : plaque « Le conseil est en vacances jusqu'au 2 mai. », lignes grisées. Pas de Défi : « Pas de Défi cette semaine. »

**Volet « Aujourd'hui »** (ouvert sur la place touchée) : pour chaque engagement compté qui a une occasion ce jour, la phrase et trois boutons égaux « Fait », « Pas fait », « Pas eu l'occasion » → `encoche_marquer`. Billets : « Encoche posée. » ; « Noté : pas fait. » ; « Noté : pas d'occasion aujourd'hui. Ton seuil passe à 2 sur 3. » Sans occasion : « Pas d'occasion prévue aujourd'hui. »

**Téléphone.** D'abord une bande de trois tuiles (Défi « 3 sur 5 », « Conseil dans 4 jours », « Boîte : 1 sujet »), puis les places empilées en cartes pleine largeur, puis la question du jour. Le plateau de bois devient le fond de la bande du centre.

### 5.3 Ma page

**But.** Le seul endroit où l'on agit pour soi : sa marque du jour, son plan de route, ses accords, son secret de Guetteur.

| Zone | Contenu | Source | Geste → événement |
|---|---|---|---|
| En-tête | marque, prénom, insigne du rôle et sa phrase : Présidence « Dimanche, tu mènes le conseil. » ; Gardien du temps « Dimanche, tu tiens le sablier et le gong. » ; Scribe « Dimanche, tu dictes les décisions et tu choisis le merci du Grand Livre. » ; Hôte « Cette semaine, tu lis la question du jour ; dimanche, la bougie et le temps doux. » ; Veilleur « Dimanche, tu vérifies que chacun a parlé. » | `rolesDeLaSemaine` | — |
| Aujourd'hui | par engagement : phrase en grand, critère de fini (« Fini, c'est : … »), ligne d'encoches, trois boutons de 72 px, « Déjà tenu 2 fois. » si `tenus > 0`, « Ton allié : Noé — il te tend le panier, une fois. » | `engagements`, `ligne` | boutons → `encoche_marquer` |
| Plan de route | trois à cinq pictogrammes numérotés, sur une bande de carton | `membres[].planDeRoute` | — |
| Mes accords | une carte par accord : le droit, « contre », la responsabilité, le signe ; état « actif », « suspendu jusqu'au conseil », « en révision : cadre du Socle jusqu'au conseil » ; accord écrans : « Lancer mon minuteur — 45 min » et, s'il y a une dette, « Tu rends 25 minutes : cette session dure 20 minutes. » | `charte.accords` | minuteur → dialogue simulé « Combien de minutes en vrai ? » → `ecran_session` |
| Sous le rabat | un rabat de carton « Sous le rabat » ; levé : « Cette semaine, tu guettes Noé. Dimanche, tu lui diras un merci précis. » ; il se referme seul après quatre secondes | `guetteurs[membre]` | toucher → lever (aucun événement) |
| Mes sujets | zéro à trois papiers, épingle, mention « dernier conseil », « Retirer » | `boite` | « Retirer » → `boite_retirer` ; épingle → `boite_epingler` |

**États vides.** « Pas d'engagement cette semaine. Tu pourras en formuler un au conseil. » ; au ressenti : « Au ressenti : tu donneras ton verdict dimanche. » ; « Aucun accord pour l'instant. Un accord, c'est un droit que tu demandes contre une responsabilité. » ; pour un adulte, la zone « Mes accords » n'existe pas.

**Téléphone.** Même ordre, une colonne ; les trois boutons restent sur une ligne.

### 5.4 La Boîte

**But.** Différer sans enterrer : déposer en vingt secondes un problème, une demande ou un merci.

**Zones.** À gauche (40 %), la boîte en carton dessinée de face, fente en haut, et dessous trois grands boutons : « Un problème », « Une demande », « Un merci ». À droite (60 %), les papiers pliés en attente, du plus ancien au plus récent.

| Composant | Contenu | Geste → événement |
|---|---|---|
| Dépôt, étape 1 | « C'est qui ? » (quatre marques) ; le type ; pour une demande, son genre : « Une idée », « Un accord (un droit contre une responsabilité) », « Une question au Socle », « C'est pas juste », « Autre » | — |
| Dépôt, étape 2 | le support : « Parler » (simulé : une onde et un texte tout prêt), « Dessiner » (une petite ardoise au doigt, facultative ; le dessin n'est pas conservé au-delà de la séance) ou « Écrire » ; l'amorce déjà écrite : « Il se passe que… » (problème), « J'aimerais que… » (demande), « Merci à … pour… » (merci, avec le choix du destinataire) | — |
| Dépôt, étape 3 | « Ça touche quelqu'un ? » (marques, facultatif) ; si la règle « en parler d'abord » est en vigueur : case « Je lui en ai parlé une fois » ; épingle « prioritaire » ; bouton « Glisser dans la Boîte » | `boite_deposer` |
| Papier plié (sujet) | type, marque de l'auteur, date, épingle, « dernier conseil » ; au toucher il se déplie et montre le texte ou le dessin | — |
| Papier plié (merci) | un papier sans marque ni nom : « Les mercis s'ouvrent au conseil. » | — |
| Compteur de l'auteur | sous son nom : « 2 sujets sur 3 » | `sujetsEnAttente` |

**États vides.** « La Boîte est vide. Quand quelque chose coince : mets-le à la Boîte. » **Refus** : R5, R6, R7. **Billet après dépôt** : « C'est dans la Boîte. On en parle dimanche. »

**Téléphone.** Les trois boutons d'abord, la liste des papiers dessous ; le dépôt est un dialogue pleine page.

### 5.5 Le Conseil

**But.** Tenir le conseil : préparer, minuter, garder la mémoire, et se taire le reste du temps.

**Antichambre** (aucun conseil ouvert) : sur fond de nuit, le format du prochain conseil et sa durée (« Conseil ordinaire — 25 minutes »), la date, les rôles de la semaine avec leurs insignes, l'ordre du jour proposé, la carte Fantaisie s'il y en a une, un sélecteur de format (« ordinaire », « court », « minimal » ; « Grand Conseil » imposé quand il est dû), le choix du copilote si le Président a moins de 8 ans, et le bouton « Ouvrir le conseil » → `conseil_ouvrir`. En mode Libre, un interrupteur « Sabliers accélérés (simulé dans ce démonstrateur) » règle `vitesseSabliers`.

**Mode guidé, plein écran** (le bandeau du haut disparaît ; seule la régie reste). Fond `nuit`, texte `lueur` : la pièce est tamisée, la tablette éclaire comme la bougie. Une page par temps. Zones fixes, identiques d'un temps à l'autre :

| Zone | Place | Contenu | Source |
|---|---|---|---|
| Le chapelet | bandeau haut, 64 px | les temps du format, sept perles reliées par un fil, chacune avec son nom ; passées : pleines ; en cours : flamme, plus grande ; à venir : creuses. À droite : l'heure, « 5 min sur 25 », un fil qui se remplit, un repère au plafond | `conseil.temps`, `minutage`, `conseil.ecouleS` |
| Le pupitre | colonne gauche, 34 % | « Temps 3 — Le bilan », la durée du temps ; puis, sur un carton clair, **le texte du Président**, en serif de 26 px, précédé de « À dire : », les gestes en italique plus petit (« Tu donnes l'ammonite à ta gauche. ») ; dessous, « Copilote : Thomas » le cas échéant ; en bas, les quatre insignes avec les prénoms | `TEXTES_PRESIDENT` (section 9.10), `aideAuPresident`, rôles |
| La scène | centre, 46 % | le contenu propre au temps (section 5.10) | `conseil` |
| Le sablier | colonne droite, 20 % | un grand sablier dessiné (220 px), **une minute par prise de parole**, le prénom de celui qui parle dessous ; bouton « Retourner le sablier » (au Gardien du temps) ; sablier vide : le gong dessiné frémit une fois, « Le sablier est vide. », bouton « Gong » ; dessous, le temps restant du temps en cours (« Bilan : encore 3 min 20 ») | `conseil.ecouleS`, événements `tic` |
| Le pied | bas, 64 px | à gauche « Quelqu'un quitte la table » ; au centre « Revenir » ; à droite le grand bouton du Président : « Temps suivant » (au dernier temps : « Le conseil est levé. ») | `conseil_avancer`, `table_quitter`, `conseil_clore` |

Règles d'affichage : quand `aideAuPresident` rend `titres`, le carton du pupitre ne porte que le nom du temps et une ligne de rappel (« Chacun lit son engagement et dit son verdict. ») ; le sablier ne fait aucun bruit ; quand le temps est dépassé, sa durée restante affiche « terminé » sans changer de couleur ; au plafond, une page « Le Gardien du temps lève la séance. » conduit à la clôture. En mode Récit, les sabliers sont figés et l'heure affichée est celle du pas.

**Bandeau de conseil minimal** (après `table_quitter`) : sous le chapelet, « Conseil minimal : Noé a quitté la table. Aucun sujet le concernant ne sera traité. » Le chapelet n'affiche plus que les temps restants.

**La pesée** (demande « pas juste ») : deux colonnes côte à côte, une par enfant, lignes alignées : âge ; pointure (« 7 min par jour, 49 par semaine ») ; ce qu'il fait pour nous cette semaine, en minutes ; ses engagements ; ses droits (accords) ; pour chaque différence, sa raison écrite ou « raison manquante ». Dessous, trois boutons : « Expliquer » (ouvre l'article des âges à écrire), « Ajuster », « Compenser » → `pesee_conclure`.

**Téléphone.** Le chapelet devient « Temps 3 sur 7 — Le bilan » ; le pupitre, la scène et le sablier s'empilent ; le bouton du Président reste collé en bas, au-dessus de la régie.

### 5.6 La Charte

**But.** Dire qui décide quoi, et où en est chaque règle.

**Zones**, de haut en bas : une ligne de compte « Socle 6 sur 7 · Règles communes 1 sur 12 · Accords : Inès 0 sur 3, Noé 0 sur 3 » ; puis trois étages, chacun sur une étagère.

| Étage | Contenu | Geste → événement |
|---|---|---|
| Le Socle | encadré sous un cadenas et un sceau de cire ; chaque règle avec sa raison en italique ; signatures des adultes en bas ; « Poser une question au Socle » ; lien « Les usages du Socle » (liste datée : idée écartée, motif) ; questions posées et leurs réponses | question → `boite_deposer` (demande, genre `question_socle`) ; modification : coin des adultes seulement |
| Les règles communes | une carte par règle : numéro (ou « à l'essai »), texte, « Rappel : … », état : « À l'essai — revue au conseil du 24 janvier », « Adoptée le 24 janvier », « Décision provisoire des adultes — on en reparle le … » ; pouces du vote d'origine (trois marques) | hors conseil : lecture seule |
| Les accords | par enfant : le droit, « contre », la responsabilité, le signe, la clause ; état ; pour les écrans : dette en cours | « Le signe manque » → `accord_suspendre` |
| L'article des âges | liste : la différence, sa raison, « Noé l'aura à 9 ans » | — |

**États vides.** Règles : « Aucune règle commune pour l'instant. Une règle naît d'un sujet de la Boîte. » Accords : « Aucun accord. » Article des âges : « Aucune différence écrite. »

**Téléphone.** Trois volets repliables, le Socle ouvert par défaut.

### 5.7 Le Grand Livre

**But.** La mémoire : sur ce qui a été décidé, le Grand Livre fait foi.

**Zones.** Un registre ouvert, deux pages. Page de gauche : le sommaire (une ligne par page : « Conseil fondateur — 3 janvier », « Conseil n° 1 — 10 janvier », « Acquis — Le manteau de Noé », marque du Président) et, en tête, la phrase de synthèse « 22 conseils tenus, dont 2 minimaux · 2 dimanches en vacances · 2 dimanches sautés » (`dimanches`). Page de droite : la page choisie.

| Page | Contenu |
|---|---|
| Conseil | date, numéro, format, durée ; rôles avec insignes ; carte Fantaisie ; le merci gardé, dans un cadre « dessiné par le Scribe » (illustration simulée) ; les verdicts : marque, phrase, glyphe du verdict (plein, à demi, creux) et sortie choisie ; le Défi et son résultat ; les décisions ; les signatures (paraphes) ; le temps doux |
| Fondateur | nom du conseil, objet de parole, mot-signal, coins, ordre de la Roue, relevé de l'Inventaire, premiers engagements |
| Grand Conseil | en plus : relevé de l'Inventaire comparé au précédent (« J0 : 19 · 12 · 4 · 1 → aujourd'hui : 14 · 13 · 5 · 4 »), fiertés de la saison, projet de saison |
| Acquis | titre choisi, phrase de l'engagement, date, cadre de photo (simulé), « Ça tient toujours ? — oui, le 7 mars » |
| Photo | page de cahier dessinée, date manuscrite, « page photographiée (simulé) » |

**États vides.** Avant J0 : « Le Grand Livre s'ouvrira au conseil fondateur. » **Mémoire** : bouton « Commander le Grand Livre imprimé (simulé) » → `livre_commander`, puis « Commandé. Il sera rangé avec les albums photo. »

**Téléphone.** Le sommaire d'abord ; toucher une ligne ouvre la page en plein écran.

### 5.8 Le coin des adultes

**But.** Ce que seuls les adultes modifient ; tout reste lisible par les enfants. À l'entrée, un pavé de quatre chiffres et la mention « Code du démonstrateur : 1234 ».

| Volet | Contenu | Événement |
|---|---|---|
| Réglages | jour et heure du conseil ; format par défaut ; minute de bougeotte ; encoches sur la Table ; aide au Président ; rôle à gestes par membre ; notification (aperçu simulé d'un écran de téléphone : « Conseil demain, 3 sujets ») | `reglage_changer` |
| Présence | grille membres × 28 jours ; toucher une case bascule l'absence ; « Mettre le conseil en vacances jusqu'au… » | `presence_declarer`, `vacances_declarer` |
| Le Socle | écriture à partir des sept modèles ; raison obligatoire ; signature de chaque adulte | `socle_signer`, `socle_retirer` |
| Comment le dire | les douze fiches (section 9.11) | — |
| L'effacement | l'étape en cours, ce qu'elle retire, le critère de passage, « Passer à l'étape suivante », « Revenir à l'étape précédente » | `etape_passer` |
| La Roue à deux, à trois, à cinq | aperçu calculé par `rolesDeLaSemaine` pour quatre semaines, avec les familles d'exemple | — |
| Le tableau de liège | dessin du panneau à quatre zones (Boîte, À l'essai, Adopté, Classé) et de ses post-it à QR code, « simulé dans ce démonstrateur » | — |

**Téléphone.** Les volets en liste.

### 5.9 La Pause

Un voile plein écran, déclenché par le bouton du bandeau → dialogue « Qui est pris dans la dispute ? » (marques) → `pause_lancer`. Quatre pages calmes, fond papier, aucun rouge :

1. « Pause. » en très grand, le mot-signal dessous (« Camembert ! »), un sablier de cinq minutes, et « Chacun dans son coin : Inès, son lit · Noé, le fauteuil du salon. »
2. Sablier vide : « Les trois phrases, à un adulte qui écoute sans trancher. » Une carte par personne : « Il s'est passé… », « Ça m'a fait… », « J'aurais besoin de… ». Bouton « C'est dit » par personne → `trois_phrases_dire`. L'écran n'enregistre aucune parole.
3. « Quelque chose est cassé, quelqu'un est blessé ? » : « Non » ou les dix réparations ; l'auteur choisit, précise, l'autre touche « J'accepte » → `reparation_proposer`, `reparation_accepter`.
4. « Si ça revient : mets-le à la Boîte. » avec le raccourci de dépôt, et « Fermer » → `pause_fermer`. À la deuxième Pause de la semaine entre les mêmes : « Ça revient : mettez-le à la Boîte. » et, une heure plus tard, la possibilité d'un conseil éclair.

### 5.10 Le parcours guidé du conseil, temps par temps

Format ordinaire. « Texte » renvoie à la section 9.10.

| Temps | Durée | La scène affiche | Gestes → événements | Pour passer |
|---|---|---|---|---|
| 1. Ouverture | 1 min | la bougie à allumer (Hôte), le panier à téléphones, la carte Fantaisie retournée s'il y en a une, **l'ordre du jour** : mercis, bilan, Défi, le ou les sujets choisis (papiers dépliés, avec « dernier conseil » et épingle), engagements. Le Président peut changer de sujet ou en réunir deux (« Réunir ces deux sujets », titre à donner) | `bougie_allumer`, `telephones_au_panier`, `ordre_du_jour_fixer`, `carte_fantaisie_retourner` | bougie allumée ; le Président touche « Le conseil est ouvert. » |
| 2. Mercis | 4 min | au centre, le prénom de qui tient l'objet de parole, en très grand. Pour chaque Guetteur, à son tour : un rabat « Je guettais… » qui se lève sur le prénom guetté, puis le merci (dicté : simulé ; en Libre, à écrire ou à choisir parmi trois amorces). Ensuite les mercis de la Boîte, un papier à la fois. Enfin, au Scribe : « Lequel gardes-tu pour le Grand Livre ? » | `merci_reveler`, `merci_lire`, `merci_garder` | un merci gardé (ou « aucun merci aujourd'hui ») |
| 3. Bilan | 5 min | une personne à la fois (ordre A61) : sa marque, sa phrase en manuscrit, sa ligne d'encoches en grand, puis **trois boutons de même poids** : « Tenu » (disque plein), « À moitié » (demi-disque), « Pas tenu » (cercle), un point discret sous celui du repère. Après le verdict : « Merci de l'avoir dit. » en grand, à dire par les autres. Selon le cas : les cartes de sortie « Réduire », « Déplacer », « Demander un allié » (et « Garder tel quel » après un « à moitié ») ; « Deux fois de suite : c'est l'engagement qui est mal taillé, pas toi. On le reformule tout à l'heure. » ; « Quatrième “tenu”. Veux-tu le déclarer acquis ? » avec le titre à choisir ; « Quelqu'un a-t-il dû faire à ta place ? » ouvrant les réparations. À la reprise après vacances : « Les nouvelles » à la place des boutons. « Ça tient toujours ? » s'affiche d'abord, pour les acquis qui y arrivent | `verdict_prononcer`, `sortie_choisir`, `acquis_declarer`, `acquis_confirmer`, `reparation_proposer`, `nouvelle_dire` | un verdict par engagement des présents |
| 4. Défi | 2 min | le Défi et son compteur en grand : « Défi tenu. » ou « Défi non tenu : 2 sur 3. », sans autre effet. Tenu : « Le temps doux durera vingt minutes. » Puis la page « Minute de bougeotte : tout le monde fait le tour de la table. » avec son sablier d'une minute | `defi_constater` | — |
| 5. Sujets | 8 min | d'abord les revues : « À l'essai depuis deux conseils : … Pouces ? » et trois issues. Puis le sujet. **Problème** : cinq pas, chacun son sablier (1, 2, 2, 2, 1) et sa consigne. Pas 1 : le papier déplié, la reformulation du Scribe ; les mots « toujours » et « jamais » sont soulignés s'ils sont saisis. Pas 2 : tour des besoins, enfants d'abord, amorce « Ce qui compte pour moi, c'est… ». Pas 3 : la liste des idées et le repère « 3 au moins, dont une de Noé ». Pas 4 : pour chaque idée, « Touche au Socle ? » (adultes, motif obligatoire), puis la grille des pouces : par membre, levé, à plat, baissé ; « Retenue » si aucun pouce baissé. Pas 5 : la fiche d'essai — qui fait quoi, dès quand, à quel signe, rappel convenu, date de revue calculée. **Demande** : le papier, quatre minutes, et les issues de son genre | `regle_revoir`, `fait_noter`, `besoin_noter`, `idee_noter`, `socle_opposer`, `pouces_lever`, `regle_essayer`, `decision_noter`, `accord_conclure`, `question_socle_repondre`, `pesee_conclure`, `pas_avancer` | une issue par sujet, ou le gong |
| 6. Engagements | 3 min | une carte par personne : « Garder », « Ajuster », « Changer » ; le gabarit « Quand [ … ], alors je [ … ] », les sept jours à cocher, le seuil (réglette bornée par `plancherSeuil`), le critère de fini, « pour moi » ou « pour nous », « compté » ou « au ressenti », et pour un enfant le repère de pointure. En marge, les deux seules questions permises : « C'est quand, exactement ? » et « Tu es sûr de ton seuil ? ». Puis le Défi : propositions, « Tirer au chapeau ». Puis « Tirer les Guetteurs » : une carte retournée glisse vers chaque place | `engagement_garder`, `engagement_ajuster`, `engagement_changer`, `engagement_formuler`, `engagement_reformuler`, `defi_proposer`, `defi_tirer`, `guetteurs_tirer` | — |
| 7. Clôture | 2 min | la page du Grand Livre telle qu'elle sera : décisions (dictée du Scribe, simulée), merci gardé ; puis « Chacun signe du doigt » : toucher sa marque trace un paraphe ; puis, à l'Hôte : la liste des dix temps doux et la durée, 10 ou 20 minutes | `signer`, `temps_doux_choisir`, `conseil_clore` | toutes les signatures ; le Président touche « Le conseil est levé. » |

Après la clôture, l'écran montre la page du Grand Livre, et un billet : « Levé à 18 h 26. Temps doux : bataille corse, vingt minutes. »

**Autres formats.** Court : mêmes pages, durées 1-3-4-1-4-1-1, un seul sujet, de genre demande. Minimal : quatre perles au chapelet (ouverture, mercis, bilan, engagements) ; « Le conseil est levé. » se dit au bout du temps Engagements. Grand Conseil : le temps 5 s'appelle « La saison » et a quatre pages — la charte relue règle par règle (garder, retirer), l'Inventaire (les cartes gardées à glisser vers les places, puis le relevé comparé au précédent), les fiertés (une phrase chacun), le projet de saison (propositions, pouces). Fondateur : neuf pages (A25), sans rôles ni sablier de parole.

### 5.11 Ce que chaque étape d'effacement retire

| Écran | Amorçage (sem. 1–4) | Régime (sem. 5–13) | Tablette retournée (sem. 14–26) | Cahier (sem. 27–39) | Mémoire (sem. 40–52) |
|---|---|---|---|---|---|
| La Table | complète ; un engagement par personne | complète ; deux engagements possibles | ligne d'encoches seulement pour qui les garde ; les autres : phrase seule | plus de phrases ni de Défi : prénoms, rôles, « Conseil dans N jours », vignette de la dernière page de cahier | remplacée par la couverture du Grand Livre : « Le Conseil des Quatre — archive », « Prochain Grand Conseil : 2 janvier » |
| Ma page | complète | complète | les trois boutons seulement pour qui garde ses encoches | plan de route et accords seulement | absente |
| La Boîte | complète | complète | complète | « La Boîte est en carton, sur l'étagère de l'entrée. » ; anciens sujets en lecture | archive en lecture |
| Le Conseil | guidé, texte du Président mot à mot | guidé ; le texte disparaît dès que chacun a présidé deux fois | une seule page : « La tablette est retournée. Bon conseil. », rôles et format ; puis « Dictée du Scribe — 2 minutes » : un verdict par personne, les décisions, le merci gardé | une seule page : « Photographier la page du cahier (simulé) » ; le Grand Conseil reste guidé | guidé seulement pour le Grand Conseil |
| La Charte | complète | complète | complète | lecture ; mise à jour au Grand Conseil | lecture ; « Imprimer la charte pour le frigo (simulé) » |
| Le Grand Livre | une page par conseil | idem | pages dictées, plus courtes | pages « photo » | archive ; commande du livre imprimé |
| Le coin des adultes | complet | complet | complet | complet | présence et réglages retirés ; « Reprendre l'application » ramène à l'étape Cahier |

## 6. Direction visuelle

**Intention.** Ni jeu ni tableau de bord : une table de bois, une bougie et un registre, c'est-à-dire le cérémonial d'une petite assemblée qui se prend au sérieux avec le sourire. Le jour, l'écran est clair et presque immobile, comme un cadre posé dans la cuisine ; pendant le conseil, il s'assombrit et n'éclaire plus que ce qu'il faut dire. Tout ce qui vient d'une personne (sa phrase, sa signature, son merci) est écrit à la main ; tout ce qui vient de l'assemblée (titres, règles, formules) est composé comme dans un registre.

**Palette.** Rapports de contraste calculés (WCAG 2).

| Nom | Code | Rôle | Contraste |
|---|---|---|---|
| `papier` | `#F6F1E7` | fond du jour, pages, sets de table | — |
| `papier-ombre` | `#EAE2D2` | cartes, rabats, papiers pliés | — |
| `encre` | `#1F2A37` | texte, entailles, traits | 12,9 sur `papier` ; 11,3 sur `papier-ombre` ; 5,6 sur `bois` |
| `encre-douce` | `#55606E` | texte secondaire, initiales des jours | 5,7 sur `papier` ; 5,0 sur `papier-ombre` |
| `bois` | `#C19A6B` | plateau de la Table, étagères de la Charte | décor ; texte en `encre` seulement |
| `bois-fonce` | `#7A5230` | bord du plateau, veines, liège | 6,1 sur `papier` |
| `nuit` | `#17212B` | fond du mode Conseil | — |
| `nuit-claire` | `#243240` | panneaux du mode Conseil | — |
| `lueur` | `#FBEFD5` | texte du mode Conseil, carton du pupitre | 14,3 sur `nuit` ; 11,5 sur `nuit-claire` |
| `flamme` | `#E8A33D` | bougie, sable du sablier, perle du temps en cours, cerne du jour | 7,6 sur `nuit` ; `encre` sur `flamme` : 6,7 |
| `cire` | `#9E3B2E` | sceau du Socle, paraphes, rien d'autre | blanc sur `cire` : 6,7 ; `cire` sur `papier` : 6,0 |
| `laiton` | `#8A6420` | gong, bouton « Pause », œillets des insignes | 4,8 sur `papier` |
| Marques des membres | Thomas `#3F6C8F`, Samia `#7A4E7E`, Inès `#2F7A64`, Noé `#B5562B`, cinquième membre `#5C5FA8` | disque de la marque, texte blanc dessus | blanc dessus : 5,6 ; 6,5 ; 5,1 ; 4,9 ; 5,7. Jamais employées comme couleur de texte sur `papier` |

Ni vert ni rouge de résultat : un verdict se lit par sa **forme** (disque plein, demi-disque, cercle), toujours en `encre`. La `cire` n'est pas un rouge d'alerte : elle ne sert qu'au sceau et aux signatures.

**Typographie** (Google Fonts permises, avec replis).

| Usage | Famille | Repli | Corps |
|---|---|---|---|
| Titres, formules, texte du Président, règles | Fraunces (graisses 400 et 600, italique) | Georgia, « Iowan Old Style », « Palatino Linotype », serif | 20 à 44 px ; texte du Président 26 px |
| Texte courant, boutons, étiquettes | Atkinson Hyperlegible | « Segoe UI », « Helvetica Neue », Arial, sans-serif | 16 à 18 px ; jamais sous 14 px |
| Ce qu'une personne a écrit : phrases d'engagement, mercis, sujets, signatures | Caveat (500) | « Segoe Print », « Bradley Hand », cursive | 22 à 30 px |

**Formes, textures, mouvement.** Papier à grain léger (bruit en CSS, très faible) ; bois en dégradés, sans photographie ; coins de 6 px pour le papier, 28 px pour le plateau ; ombres courtes et chaudes, comme sous une lampe ; filets d'encre de 1,5 px. Insignes de rôle : étiquettes de carton percées d'un œillet de laiton. Mouvement rare et lent : le sable qui s'écoule, la flamme qui respire (4 s), le rabat qui se lève, la carte de Guetteur qui glisse vers sa place, le paraphe qui se trace (600 ms). Aucun rebond, aucune pluie de confettis, aucune vibration ; « Défi tenu » n'a aucune animation. Avec `prefers-reduced-motion`, flamme et sable sont fixes et le sablier devient un décompte chiffré.

**À dessiner en SVG en ligne**, au trait d'encre de 2 px, aplats de deux tons au plus, sans dégradé :

- **Marques des membres** : disque de couleur portant un emblème blanc — Thomas un dé, Samia une fougère, Inès une plume, Noé une fusée. Pas de visages, pas de photos, **jamais d'étoile** (c'est la condition de Samia).
- **Objets du centre** : bougie (éteinte et allumée), ammonite (l'objet de parole), boîte en carton à fente, plaque du conseil, pions du Défi, dos de carte Fantaisie.
- **Objets du conseil** : grand sablier (deux bulbes, sable `flamme`), gong et mailloche, panier à téléphones, registre ouvert, sceau et cadenas du Socle, cahier d'écolier.
- **Insignes** : Présidence (ammonite), Gardien du temps (sablier), Scribe (plume d'oie), Hôte (bougie), Veilleur (cercle de cinq points), Guetteur (longue-vue, visible seulement sous le rabat).
- **Glyphes** : entaille, cercle vide, case hachurée ; les trois verdicts ; les trois pouces (levé, à plat, baissé) ; épingle ; papier plié.
- **Pictogrammes du plan de route** (douze) : patère, chaussures, doigt sur la tablette, cartable, brosse à dents, lit, pyjama, livre, assiette, goûter, cahier, minuteur.
- **Cartes de l'Inventaire** : petites cartes de papier, un mot-titre et un filet de couleur par domaine ; pas d'illustration.

Sobriété : un seul objet animé à la fois ; pas plus de trois couleurs hors encre et papier dans un même écran ; aucun personnage, aucune mascotte, aucun fond illustré.

## 7. Scénario du mode Récit

### 7.1 Conventions

- 35 pas. Le pas n s'obtient par `etatAuPas(n)` : rejeu des événements des pas 1 à n. La régie affiche « n / 35 », la date et l'heure du pas.
- « Aller à… » : J0 → pas 3 ; lundi → 7 ; mardi → 9 ; mercredi → 10 ; jeudi → 11 ; vendredi → 12 ; samedi → 13 ; dimanche → 14 ; mois 1 → 23 ; mois 3 → 28 ; mois 6 → 33 ; mois 12 → 35.
- Notation des états : `T 4/7·6` = Thomas, 4 encoches sur 7 occasions, seuil 6 ; `S`, `I`, `N` = Samia, Inès, Noé ; `ress.` = au ressenti ; `Défi 3/5` ; `Boîte 1` = un sujet en attente ; `J−3` = « Conseil dans 3 jours » ; `Charte 6·1·0` = règles au Socle · règles communes (essais compris) · accords ; `P/T/S/H` = Présidence, Temps, Scribe, Hôte.
- Les marques s'écrivent `enc(membre, engagement, marque)` pour `encoche_marquer` ; `jour` pour `jour_passer`.
- Un événement suivi de ⛔ est **refusé** par le moteur : le pas le joue pour montrer le message.

### 7.2 Les pas

| N° | Date et heure | Écran | Légende | Événements, dans l'ordre | État attendu après le pas |
|---|---|---|---|---|---|
| 1 | jeu. 17 déc. 2026, 18 h 40 | Table (avant J0) | Avant. Inès a préparé le cartable de son frère ; Thomas met la table lui-même, c'est plus rapide. « De toute façon je suis nul. » | — (`ETAT_AVANT_J0`) | quatre places sans engagement ; plaque « Conseil fondateur dimanche 3 janvier, 17 h 30 » ; Charte 0·0·0 ; Grand Livre vide |
| 2 | sam. 2 janv. 2027, 21 h | Charte (Socle) | Les parents écrivent le Socle en vingt minutes : six règles, chacune avec sa raison. « Si je vois une seule étoile, on désinstalle. » | `aller_au 2027-01-02` ; `socle_signer` × 6 (`k1, k2, k3, k4, k6, k7`) | Charte 6·0·0 ; « Socle 6 sur 7 » ; signatures Samia, Thomas |
| 3 | dim. 3 janv., 17 h 30 | Conseil (fondateur, pages 1 à 3) | Conseil fondateur. Noé baptise l'assemblée « le Conseil des Quatre » ; l'objet de parole sera l'ammonite, le mot-signal « Camembert ! ». | `jour` ; `conseil_ouvrir { format: "fondateur" }` ; `fondation_regler { … }` ; `conseil_avancer` × 2 | conseil fondateur ouvert, page « Lecture du Socle » ; nom, objet, mot-signal et quatre coins fixés |
| 4 | dim. 3 janv., 17 h 43 | Conseil (fondateur, Inventaire) | L'Inventaire : trente-six cartes triées selon qui fait quoi. Samia 19, Thomas 12, Inès 4, Noé 1. « Celle-là n'a jamais été à toi, ma grande. » | `conseil_avancer` ; `inventaire_trier { … }` ; `inventaire_deplacer { carte: "c25", vers: "noe" }` | relevé J0 : 19, 12, 4, 1 ; comptes courants : Samia 19, Thomas 12, Inès 3, Noé 2 ; 12 cartes écartées |
| 5 | dim. 3 janv., 17 h 55 | Conseil (fondateur, Roue puis engagements) | La Roue donne les rôles : Thomas préside, Noé garde le temps, Inès est Scribe, Samia Hôte. Chacun formule un engagement. « C'est quand, exactement ? » | `conseil_avancer` ; `roue_tirer { ordre }` ; `conseil_avancer` ; `temps_doux_lister` ; `conseil_avancer` ; `engagement_formuler` × 4 (`t1, s1, i1, n1`) | rôles P Thomas, T Noé, S Inès, H Samia ; quatre engagements : T 7 jours·6, S 4·3, I 7·7, N 4·3 ; dix temps doux |
| 6 | dim. 3 janv., 18 h 10 puis 19 h 30 | Table | Défi : cinq dîners à quatre avec la question du jour. Les Guetteurs sont tirés, sous le rabat. Le dîner du soir compte déjà. | `conseil_avancer` ; `defi_choisir { id: "d01" }` ; `guetteurs_tirer { tirage }` ; `conseil_avancer` ; `signer` × 4 ; `conseil_clore` ; `question_lire` ; `defi_avancer` ; `enc(thomas, t1, fait)` ; `enc(ines, i1, fait)` | **état initial** : T 1/7·6 · S 0/4·3 · I 1/7·7 · N 0/4·3 · Défi 1/5 · Boîte 0 · J−7 · semaine 1 · conseils 0 · Charte 6·0·0 · Grand Livre 1 page |
| 7 | lun. 4 janv., 16 h 45 | Ma page (Noé) | Noé laisse tomber son manteau, croise son dessin, revient. « J'ai fait une encoche ! » — « Tu l'as vu tout seul, ton dessin. » | `jour` ; `enc(noe, n1, fait)` | T 1/7·6 · S 0/4·3 · I 1/7·7 · N 1/4·3 · Défi 1/5 · Boîte 0 · J−6 |
| 8 | lun. 4 janv., 19 h 30 | Table | Samia lit la question du jour : « Qu'est-ce qui t'a surpris aujourd'hui ? » Elle a lancé une lessive au lieu du thé : elle touche « pas fait », sous les yeux d'Inès. | `question_lire` ; `defi_avancer` ; `enc(thomas, t1, fait)` ; `enc(ines, i1, fait)` ; `enc(samia, s1, pas_fait)` | T 2/7·6 · S 0/4·3 (un cercle vide) · I 2/7·7 · N 1/4·3 · Défi 2/5 · Boîte 0 · J−6 |
| 9 | mar. 5 janv., 19 h 30 | Boîte | Le manteau finit sur une chaise ; Noé touche « pas fait ». Inès dépose un dessin : « Il se passe que des Lego sont de mon côté de la chambre. » | `jour` ; `enc(noe, n1, pas_fait)` ; `boite_deposer { b1 }` ; `enc(samia, s1, fait)` ; `enc(thomas, t1, fait)` ; `enc(ines, i1, fait)` | T 3/7·6 · S 1/4·3 · I 3/7·7 · N 1/4·3 · Défi 2/5 (question oubliée) · Boîte 1 · J−5 |
| 10 | mer. 6 janv., 19 h 30 | Table | Point de trois minutes : pouce levé pour Thomas et Inès, à plat pour Samia et Noé. Inès file lire ; Thomas débarrasse sans un mot. | `jour` ; `question_lire` ; `defi_avancer` ; `enc(thomas, t1, fait)` | T 4/7·6 · S 1/4·3 · I 3/7·7 (case du mercredi vide) · N 1/4·3 · Défi 3/5 · Boîte 1 · J−4 ; ligne du mercredi affichée |
| 11 | jeu. 7 janv., 19 h | Ma page (Inès) | Inès découvre le trou dans sa ligne. « Je peux la mettre maintenant ? » — « Une encoche, c'est quand c'est fait. Tu le diras dimanche. Le verdict, c'est toi. » | `jour` ; `enc(ines, i1, fait, date: 2027-01-06)` ⛔ R1 ; `enc(noe, n1, fait)` ; `enc(samia, s1, fait)` ; `enc(thomas, t1, pas_fait)` ; `enc(ines, i1, fait)` | T 4/7·6 · S 2/4·3 · I 4/7·7 · N 2/4·3 · Défi 3/5 (Thomas a dîné seul) · Boîte 1 · J−3 |
| 12 | ven. 8 janv., 17 h 30 | Pause, puis Table | La fusée est cassée. Noé hurle : « CAMEMBERT ! » Cinq minutes chacun dans son coin, trois phrases, et Inès propose de reconstruire avec lui. | `jour` ; `enc(noe, n1, fait)` ; `pause_lancer { par: "thomas", entre: ["ines", "noe"] }` ; `tic { secondes: 300 }` ; `trois_phrases_dire` × 2 ; `reparation_proposer { par: "ines", a: "noe", reparation: "p01", precision: "dix minutes à reconstruire la fusée avec lui" }` ; `reparation_accepter` ; `pause_fermer` ; `boite_deposer { b2 }` ; `question_lire` ; `defi_avancer` ; `enc(samia, s1, fait)` ; `enc(thomas, t1, fait)` ; `enc(ines, i1, fait)` | T 5/7·6 · S 3/4·3 · I 5/7·7 · N 3/4·3 · Défi 4/5 · Boîte 2 · J−2 ; une Pause Inès–Noé cette semaine |
| 13 | sam. 9 janv., 19 h 30 | Table | Cinquième dîner : le compteur affiche « Défi tenu », sans confettis. « On gagne quoi ? » — « Demain, le jeu d'après-conseil dure vingt minutes. » — « C'est tout ? » — « C'est tout. » | `jour` ; `boite_deposer { b3 }` ; `question_lire` ; `defi_avancer` ; `enc(thomas, t1, fait)` ; `enc(ines, i1, fait)` | T 6/7·6 · S 3/4·3 · I 6/7·7 · N 3/4·3 · Défi 5/5 tenu · Boîte 3 · « Conseil demain » ; notification simulée « Conseil demain, 3 sujets » |
| 14 | dim. 10 janv., 18 h 00 | Conseil, temps 1 | Samia allume la bougie ; les téléphones vont au panier. Thomas lit son texte : « Le conseil est ouvert. » | `jour` ; `conseil_ouvrir { format: "ordinaire" }` ; `bougie_allumer` ; `telephones_au_panier` ; `ordre_du_jour_fixer { sujets: [{ fusion: ["b1", "b2"], titre: "La chambre partagée" }] }` | conseil n° 1 ouvert, temps 1 ; ordre du jour : un problème, « La chambre partagée » (`b4`, né de la fusion) ; `b3` attend ; Boîte 2 ; lignes inchangées ; « Conseil ce soir, 18 h » |
| 15 | 18 h 01 | Conseil, temps 2 | Inès révèle qu'elle guettait Noé. « Merci pour ta lampe de poche dans la cabane, c'était une bonne idée. » Noé rosit. | `conseil_avancer` ; `merci_reveler` × 4 (`m1` Samia, `m2` Noé, `m3` Inès, `m4` Thomas) ; `merci_garder { m3 }` | quatre mercis dits, un par personne ; merci gardé : Inès → Noé |
| 16 | 18 h 05 | Conseil, temps 3 | Thomas : « Tenu. Jeudi, j'ai mangé seul avec mon téléphone. » Inès : six, seuil sept. « À moitié. » — « Merci de l'avoir dit. » Elle choisit de déplacer. | `conseil_avancer` ; `verdict_prononcer` : thomas `t1` tenu, samia `s1` tenu, noe `n1` tenu, ines `i1` a_moitie ; `sortie_choisir { engagement: "i1", sortie: "deplacer", jours: [dim., lun., mar., jeu., ven., sam.], seuil: 5 }` | repères : tenu, tenu, tenu, à moitié — identiques aux verdicts ; `tenus` : T 1, S 1, N 1, I 0 ; sortie d'Inès : déplacer |
| 17 | 18 h 10 | Conseil, temps 4 | Le Défi est tenu : cinq dîners sur cinq. Puis une minute de bougeotte autour de la table. | `conseil_avancer` ; `defi_constater` | « Défi tenu. » ; temps doux prévu : 20 min ; 18 h 12, page de la bougeotte |
| 18 | 18 h 13 | Conseil, temps 5 | « La chambre partagée ». Noé : « Que mes constructions restent plusieurs jours. Sinon ça sert à rien de commencer. » Quatre idées ; la planche est retenue, à l'essai. | `conseil_avancer` ; `fait_noter` ; `pas_avancer` ; `besoin_noter` × 2 ; `pas_avancer` ; `idee_noter` × 4 ; `pas_avancer` ; `pouces_lever { idee: 2, pouces: { thomas: "leve", samia: "leve", noe: "leve", ines: "plat" } }` ; `pas_avancer` ; `regle_essayer { r1 }` | règle `r1` à l'essai, revue au conseil du 24 janvier ; Charte 6·1·0 ; Boîte 1 (`b3`) ; `b1`, `b2` fusionnés puis traités |
| 19 | 18 h 21 | Conseil, temps 6 | Le sujet de Thomas attendra : Noé a frappé le gong. Les trois autres gardent leur engagement. Défi tiré au chapeau : fabriquer la planche. Nouveaux Guetteurs. | `conseil_avancer` ; `engagement_garder` × 3 ; `defi_proposer { id: "d04" }` ; `defi_proposer { id: "d02" }` ; `defi_tirer { resultat: "d04" }` ; `guetteurs_tirer { tirage: { thomas: "samia", samia: "noe", noe: "ines", ines: "thomas" } }` | Défi suivant : `d04`, quatre étapes ; engagement d'Inès pour la semaine 2 : six soirs, seuil 5 |
| 20 | 18 h 24 → 18 h 26 | Conseil, temps 7, puis Grand Livre | Inès relit la page, quatre doigts signent. Levé à 18 h 26 ; Samia choisit une bataille corse, vingt minutes. | `conseil_avancer` ; `signer` × 4 ; `temps_doux_choisir { jeu: "bataille corse" }` ; `conseil_clore` | conseils 1 · semaine 2 · rôles P Noé, T Inès, S Samia, H Thomas · T 0/7·6 · S 0/4·3 · I 0/6·5 · N 0/4·3 · Défi 0/4 étapes · Boîte 1 · J−7 · Charte 6·1·0 · Grand Livre 2 pages · durée 26 min |
| 21 | dim. 17 janv., 18 h 00 | Conseil, temps 1 | Mois 1. Au deuxième conseil, Noé préside, Thomas pour copilote. Il répète trois fois « Le conseil est ouvert », « pour être sûr ». | `semaine_vivre S2` ; `conseil_ouvrir { format: "ordinaire", copilote: "thomas" }` | conseil n° 2 ouvert ; pupitre : texte mot à mot, « Copilote : Thomas » ; T 6/7·6 · S 3/4·3 · I 5/6·5 · N 3/4·3 · Défi 4/4 tenu · Boîte 1 |
| 22 | dim. 24 janv., 18 h 30 | Charte | Au troisième conseil, la planche devient la règle n° 1. Inès demande si les câbles de Papa sont aussi « par terre à 19 h » : la règle est réécrite pour tous. | `conseil_resumer S2` ; `semaine_resumer S3` | conseils 3 · semaine 4 · rôles P Samia, T Thomas, S Noé, H Inès · T 0/7·6 · S 0/4·3 · I 0/6·5 · N 0/4·3 · `tenus` 2 chacun · Défi `d03` 0/4 · Boîte 0 · Charte 6·2·1 (`r1` adoptée n° 1, `r2` à l'essai ; `a1`) · une question au Socle en attente |
| 23 | dim. 7 févr., 18 h 30 | Grand Livre (page d'acquis) | Noé enchaîne tenu, tenu, à moitié, tenu, tenu : quatre « tenu » au cinquième conseil. Personne ne lui parle de série rompue : il n'y a pas de série. Sa page s'intitule « Le manteau de Noé ». | `semaine_resumer S4` ; `semaine_resumer S5` | **Mois 1** (section 8) |
| 24 | dim. 21 févr., 17 h | Boîte | Mois 2. Inès préside ce soir et a préparé son conseil : trois sujets, le maximum. Aucun ne nomme Noé ; tous le visent. | `semaine_resumer S6` ; `semaine_vivre S7` | conseils 6 · semaine 7 · rôles P Inès, T Samia, S Thomas, H Noé · T 2/7·6 + 2/3·3 · S ress. · I 3/6·4 · N 2/5·3 · Défi `d06` 4/6 · Boîte 3 (« 3 sujets sur 3 » pour Inès) · Charte 6·3·2 · 2 acquis |
| 25 | dim. 21 févr., 18 h 01 | Conseil (bandeau minimal) | À la lecture de l'ordre du jour, Noé repousse sa chaise : « Votre conseil, c'est le tribunal de Noé. » La règle s'applique : conseil minimal, aucun sujet le concernant. | `conseil_ouvrir { format: "ordinaire" }` ; `table_quitter { membre: "noe" }` | conseil n° 7 ouvert, format minimal, quatre perles ; Noé absent de la table ; ordre du jour vide ; Boîte toujours 3 |
| 26 | dim. 28 févr., 18 h 30 | Charte | Samia a déposé son sujet : « Il se passe que la Boîte parle surtout d'une seule personne. » Règle à l'essai : en parler une fois avant. Thomas dit « pas tenu » pour la deuxième fois : il reformule, et Noé devient son allié. | `conseil_resumer S7` ; `semaine_resumer S8` | conseils 8 (dont 1 minimal) · semaine 9 · rôles P Thomas, T Noé, S Inès, H Samia · T 0/7·5 (`t1b`, allié Noé) + 0/3·3 · S ress. · I 0/6·4 · N 0/5·3 · Défi `d08` 0/4 · Boîte 0 · Charte 6·4·2 (`r4` à l'essai, revue le 14 mars) · chacun a présidé deux fois |
| 27 | dim. 14 mars, 18 h 30 | Ma page (Inès) | Inès a formulé seule un second engagement : compter jusqu'à dix avant de reprendre Noé. Une semaine après : « Pas tenu. C'est trop dur. » Elle réduit : une fois par jour. | `semaine_resumer S9` ; `semaine_resumer S10` | conseils 10 · semaine 11 · rôles P Inès, T Samia, S Thomas, H Noé · I : `i2` ress., réduit, seul engagement à l'écran (la table est acquise) · T 0/7·5 + 0/3·3 · S ress. · N 0/5·3 + 0/4·3 · 3 acquis · Charte 6·4·2, toutes adoptées · Boîte 0 |
| 28 | dim. 4 avr., 18 h 50 | Grand Livre (page du Grand Conseil) | Mois 3, Grand Conseil. Six règles au Socle, cinq règles communes, deux accords, trois acquis. Nouvel Inventaire : Samia 14, Thomas 13, Inès 5, Noé 4. | `semaine_resumer S11` ; `S12` ; `S13` | **Mois 3** (section 8) |
| 29 | dim. 11 avr., 18 h 00 | Conseil (tablette retournée) | Mois 4. La tablette reste retournée pendant le conseil ; Noé préside sans texte ni copilote. Le Scribe dictera à la fin, deux minutes. | `etape_passer { etape: "retournee" }` ; `reglage_changer` (`gardeSesEncoches` : faux pour Thomas, Samia, Inès) ; `semaine_vivre S14` ; `conseil_ouvrir { format: "ordinaire" }` | étape Tablette retournée ; conseil n° 14 ouvert, page « La tablette est retournée. Bon conseil. » ; P Noé ; N 4/5·3 + 2/4·3 ; les autres : phrase seule ; Défi `d12` 4/5 ; Boîte 1 |
| 30 | dim. 6 juin, 18 h 30 | Ma page (Noé) | Mois 6. Noé a déposé : « Il se passe que je fais mes devoirs tout seul dans la chambre et que je pense à autre chose. » Son idée est retenue : les faire dans la cuisine pendant que quelqu'un cuisine. | `conseil_resumer S14` ; `semaine_resumer S15` à `S22` | conseils 18 · semaine 23 · rôles P Inès, T Samia, S Thomas, H Noé · N 0/4·3 (`n3`) + 0/4·3 (`n4`, nouveau) · 4 acquis · Charte 6·5·3 · Boîte 0 · dimanches : 18 tenus, 2 en vacances, 2 sautés |
| 31 | mar. 15 juin, 18 h | Table | Inès trouve son frère en larmes devant une poésie. « Tu veux un coup de main ? » Elle s'assoit, ne récite pas à sa place. Rien ne s'affiche nulle part. | `semaine_resumer S23` ; `enc(noe, n3, fait)` ; `jour` ; `enc(noe, n3, fait)` ; `enc(noe, n4, fait)` ; `jour` ; `enc(noe, n4, pas_fait)` | conseils 19 (dont 2 minimaux) · semaine 24 · N 2/4·3 + 1/4·3 · Défi `d02` 0/3 · Boîte 0 · J−5 ; **aucune trace du geste d'Inès dans l'état** |
| 32 | dim. 20 juin, 18 h 30 | Grand Livre (conseil n° 20) | Le dimanche, le merci vient de Noé : « Merci d'être restée à côté de moi pour la poésie. Tu ne l'as pas dite à ma place. » | `jour` ; `boite_deposer { b20 }` (merci de Noé à Inès, voix) ; `semaine_resumer S24` | conseils 20 · semaine 25 · page n° 20 : merci gardé Noé → Inès · N : `n4` 3/4·3 tenu à ce conseil · Boîte 0 · aucun compte de mercis nulle part |
| 33 | dim. 4 juil., 18 h 50 | Grand Livre (sommaire) | Bilan honnête : vingt-deux conseils tenus sur vingt-six dimanches, dont deux minimaux. Les devoirs de Noé restent irréguliers ; Thomas n'a toujours pas d'acquis. | `semaine_resumer S25` ; `S26` | **Mois 6** (section 8) |
| 34 | dim. 11 juil., 18 h 30 | Conseil (cahier) | Mois 7. On n'écrit plus à l'écran : le conseil se tient dans un cahier, dont on photographie la page. | `etape_passer { etape: "cahier" }` ; `semaine_resumer S27` | étape Cahier · conseils 23 · Grand Livre 28 pages, la dernière de genre photo · Table : prénoms, rôles, « Conseil dans 7 jours », vignette du cahier |
| 35 | dim. 2 janv. 2028, 19 h | Table (Mémoire), puis Grand Livre | Mois 12. Restent, hors écran : le dimanche 18 h, l'ammonite, « Camembert », la boîte à chaussures. « On a installé une application pour apprendre à s'en passer. » — « C'est bien la première. » | `semaine_resumer S28` à `S39` ; `etape_passer { etape: "memoire" }` ; `semaine_resumer S40` à `S52` ; `livre_commander` | **Mois 12** (section 8) |


### 7.3 Les fiches de semaine

Les macros des pas 21 à 35 lisent ces fiches (`CHRONIQUE` dans `js/data.js`). Les semaines 2 à 26 sont **ajoutées pour le démonstrateur** : elles respectent tout ce que le récit affirme (verdicts de Noé, crise de la semaine 7, deux « pas tenu » de Thomas, trois acquis et cinq règles au mois 3, 22 conseils sur 26 dimanches) et inventent le reste avec retenue. Lecture d'une cellule : `5/6·5 T` = 5 encoches sur 6 occasions, seuil 5, verdict tenu (T), à moitié (M), pas tenu (P) ; une lettre seule : verdict au ressenti ou dicté de mémoire ; « acquis » : déclaré acquis à ce conseil ; deux valeurs séparées par `+` : deux engagements, dans l'ordre de la section 7.4. Formats : `ord.`, `min.`, `Grand` ; `+ f01` : carte Fantaisie. Sujets : `P` problème, `D` demande.

| Sem. | Dimanche | Conseil | Format | Rôles P T S H | Thomas | Samia | Inès | Noé | Défi de la semaine · sujets et décisions · temps doux |
|---|---|---|---|---|---|---|---|---|---|
| S1 | 10 janv. | C1 | ord. | T N I S | 6/7·6 T | 3/4·3 T | 6/7·7 M | 3/4·3 T | Défi d01 5/5 tenu · P « La chambre partagée » (Inès + Noé, fusionnés) → règle r1 à l'essai · temps doux : bataille corse (20 min) |
| S2 | 17 janv. | C2 | ord. | N I S T | 6/7·6 T | 3/4·3 T | 5/6·5 T | 3/4·3 T | Défi d04 4/4 tenu · P « Le film du samedi » (Thomas) → règle r2 à l'essai · temps doux : Uno (20 min) |
| S3 | 24 janv. | C3 | ord. | I S T N | 4/7·6 M | 2/4·3 M | 6/6·5 T | 2/4·3 M | Défi d02 2/3 non · revue r1 : adoptée n° 1, réécrite pour tous · D accord a1 (lecture d'Inès) · D question au Socle de Noé (coucher) · temps doux : cache-cache dans le noir (10 min) |
| S4 | 31 janv. | C4 | ord. + f01 | S T N I | 5/7·6 M | 3/4·3 T | 4/6·5 M | 3/4·3 T | Défi d03 4/4 tenu · revue r2 : adoptée n° 2 · réponse à la question au Socle → article des âges g1 · P « On s'appelle d'une pièce à l'autre » (Samia) → règle r3 à l'essai · temps doux : Dobble (20 min) |
| S5 | 7 févr. | C5 | ord. | T N I S | 6/7·6 T | 2/4·3 M | 4/6·5 M | 4/4·3 T · acquis | Défi d05 6/6 tenu · D accord a2 (écrans du week-end, Inès et Noé) · D idée de Noé : « Lego à quatre » entre dans les temps doux, le mikado en sort · temps doux : mime des animaux (20 min) |
| S6 | 14 févr. | C6 | ord. | N I S T | 3/7·6 M + 2/3·3 M | 3/4·3 T · acquis | 3/6·5 M | 3/5·3 T | Défi d07 3/3 tenu · revue r3 : adoptée n° 3 · D demande de Thomas (conseil à 17 h 30) → décision : on garde 18 h · temps doux : Lego à quatre (20 min) |
| S7 | 21 févr. | C7 | min. | I S T N | 2/7·6 P + 2/3·3 M | M | 3/6·4 M | 2/5·3, non dit | Défi d06 4/6 non · aucun sujet : Noé a quitté la table (conseil minimal) · temps doux : — |
| S8 | 28 févr. | C8 | ord. | S T N I | 1/7·5 P + 2/3·3 M | T | 4/6·4 T | 3/5·3 T | Défi d02 3/3 tenu · P « La Boîte parle surtout d'une seule personne » (Samia, prioritaire) → règle r4 à l'essai · Inès retire ses trois sujets · temps doux : Uno (20 min) |
| S9 | 7 mars | C9 | ord. + f06 | T N I S | 5/7·5 T + 3/3·3 T | M | 3/6·4 M | 2/5·3 M | Défi d08 3/4 non · « Ça tient toujours ? » manteau de Noé : oui · D « pas juste » de Noé (lecture d'Inès) → pesée, issue « expliquer » → article des âges g2 · temps doux : billes dans le couloir (10 min) |
| S10 | 14 mars | C10 | ord. | N I S T | 4/7·5 M + 2/3·3 M | T | 5/6·4 T · acquis + P | 4/5·3 T + 2/4·3 M | Défi d09 3/3 tenu · revue r4 : adoptée n° 4 · « Ça tient toujours ? » thé de Samia : oui · D demande de Thomas (dîner à 19 h 15 les jours de piscine) → oui · temps doux : blind test de Papa (20 min) |
| S11 | 21 mars | C11 | ord. | I S T N | 6/7·5 T + 2/3·3 M | T | M | 2/5·3 M + 3/4·3 T | Défi d10 4/4 tenu · P « Quelqu'un chante pendant mes devoirs » (Inès, après en avoir parlé à Noé) → règle r5 à l'essai · temps doux : Qui est-ce ? (20 min) |
| S12 | 28 mars | C12 | ord. | S T N I | 3/7·5 M + 3/3·3 T | M | T | 2/5·3 M + 2/4·3 M | Défi d01 5/5 tenu · D idées pour le projet de saison (fossiles, voie verte) → renvoyées au Grand Conseil · temps doux : bataille corse (20 min) |
| S13 | 4 avr. | C13 | Grand | T N I S | 4/7·5 M + 2/3·3 M | M | M | 2/5·3 M + 3/4·3 T | Défi d11 10/10 tenu · Grand Conseil : charte relue, r5 adoptée n° 5 · Inventaire 14/13/5/4 · fiertés · projet de saison : week-end fossiles · passage à « Tablette retournée » · temps doux : Lego à quatre (20 min) |
| S14 | 11 avr. | C14 | ord. + f02 | N I S T | M + T | M | T | 4/5·3 T · acquis + 2/4·3 M | Défi d12 4/5 non · « Ça tient toujours ? » table d'Inès : oui · D accord a3 (boulangerie du dimanche, Inès) + article des âges g3 · temps doux : cache-cache dans le noir (10 min) |
| S15 | 18 avr. | — | vacances | — | — | — | — | — | le conseil est déclaré en vacances jusqu'au 2 mai |
| S16 | 25 avr. | — | vacances | — | — | — | — | — | le conseil est déclaré en vacances jusqu'au 2 mai |
| S17 | 2 mai | C15 | ord. | I S T N | nouvelles | nouvelles | nouvelles | nouvelles | Défi aucun · reprise : les nouvelles remplacent le bilan ; engagements reformulés à neuf · aucun sujet · temps doux : Dobble (10 min) |
| S18 | 9 mai | — | sauté | — | — | — | — | — | ni conseil ni vacances déclarées |
| S19 | 16 mai | C16 | ord. | S T N I | T + M | P | M + T | 3/4·3 T | Défi d17 7/7 tenu · D idée d'Inès : un tome 2 illustré → oui · temps doux : Uno (20 min) |
| S20 | 23 mai | C17 | ord. | T N I S | M + M | M | T + M | 2/4·3 M | Défi d09 2/3 non · P « Pas de place pour mes affaires de danse » (Inès) → décision : un crochet dans l'entrée, posé par Thomas et Inès samedi · temps doux : mime des animaux (10 min) |
| S21 | 30 mai | — | sauté | — | — | — | — | — | ni conseil ni vacances déclarées |
| S22 | 6 juin | C18 | ord. + f11 | N I S T | M + M | M | M + T | 2/4·3 M | Défi d13 3/3 tenu · « Ça tient toujours ? » couverts de Noé : oui · P « Je fais mes devoirs seul et je pense à autre chose » (Noé) → son idée : devoirs dans la cuisine → engagement n4 · temps doux : billes dans le couloir (20 min) |
| S23 | 13 juin | C19 | min. | I S T N | P + M | M | M + M | 2/4·3 M + 3/4·3 T | Défi d15 4/4 tenu · aucun sujet (conseil minimal, Samia malade) · temps doux : — |
| S24 | 20 juin | C20 | ord. | S T N I | M + M | M | M + T | 2/4·3 M + 3/4·3 T | Défi d02 2/3 non · merci de Noé à Inès (poésie) lu et gardé · aucun sujet · temps doux : dessin à quatre mains (10 min) |
| S25 | 27 juin | C21 | ord. | T N I S | M + M | M | M + M | 2/4·3 M + 2/4·3 M | Défi d18 3/3 tenu · D préparation du Grand Conseil : chacun apporte sa fierté · temps doux : Qui est-ce ? (20 min) |
| S26 | 4 juil. | C22 | Grand | N I S T | M + M | M | M + M | 2/4·3 M + 3/4·3 T | Défi d05 6/6 tenu · Grand Conseil : charte relue · Inventaire 13/14/5/4 · fiertés · projet de saison : traversée à vélo de la voie verte · temps doux : blind test de Papa (20 min) |
| S27 | 11 juil. | C23 | cahier | I S T N | — | — | — | — | passage à l'étape Cahier ; page photographiée |
| S28 | 18 juil. | C24 | cahier | S T N I | — | — | — | — | page photographiée |
| S29–S32 | 25 juil. – 15 août | — | vacances | — | — | — | — | — | le conseil est déclaré en vacances jusqu'au 22 août |
| S33–S35 | 22, 29 août, 5 sept. | C25–C27 | cahier | — | — | — | — | — | trois pages photographiées |
| S36 | 12 sept. | — | sauté | — | — | — | — | — | ni conseil ni vacances déclarées |
| S37–S38 | 19, 26 sept. | C28–C29 | cahier | — | — | — | — | — | deux pages photographiées |
| S39 | 3 oct. | C30 | Grand | — | — | — | — | — | Grand Conseil, guidé : charte relue · Inventaire 13/13/5/5 (`c08` de Thomas à Noé) · projet de saison : un herbier d'automne · passage à « Mémoire » le 10 octobre |
| S40–S51 | 10 oct. – 26 déc. | — | hors écran | — | — | — | — | — | le conseil se tient au cahier, trois dimanches sur quatre ; l'application n'enregistre rien |
| S52 | 2 janv. 2028 | C31 | Grand | — | — | — | — | — | Grand Conseil, guidé : charte relue · Inventaire 12/13/6/5 (`c15` de Samia à Inès) · Grand Livre commandé |

Compléments des fiches :

- **Semaine 2** : Noé préside avec Thomas pour copilote, oublie le temps 4 (`conseil_avancer` sans `defi_constater`) ; durée 22 min. Idée écartée par le Socle : « un film tous les soirs » (Noé), `k6`, motif « Les écrans sont au week-end. Lequel des deux jours, on peut en parler. », par Samia.
- **Semaine 3** : sortie de chacun après son « à moitié » : `garder`.
- **Semaine 4** : `etape_passer { etape: "regime" }` à la clôture.
- **Semaine 5** : nouveaux engagements `n2` (Noé) et `t2` (Thomas) ; acquis `n1`, titre « Le manteau de Noé ».
- **Semaine 6** : Inès, après son « à moitié », choisit `reduire` (seuil 5 → 4) ; acquis `s1`, « Le thé de Samia » ; nouvel engagement `s2`.
- **Semaine 7** : conseil ouvert en ordinaire, passé en minimal par `table_quitter` ; Thomas, « pas tenu », choisit `reduire` (seuil 6 → 5).
- **Semaine 8** : Thomas, second « pas tenu », `engagement_reformuler` (`t1` → `t1b`) et sortie `allie` (Noé, « il tend le panier, sans un mot ») ; Inès retire `b7`, `b8`, `b9`.
- **Semaine 9** : nouveaux engagements `i2` (Inès) et `n3` (Noé).
- **Semaine 10** : Inès, « pas tenu » sur `i2`, choisit `reduire` (« …, une fois par jour ») ; acquis `i1`, « La table d'Inès ».
- **Semaine 13** : `charte_relire { adoptees: ["r5"] }` ; relevé de l'Inventaire : `c06`, `c04` de Samia à Inès ; `c40` de Samia à Noé ; `c05` de Thomas à Noé ; `c31`, `c36` de Samia à Thomas. Fiertés : Thomas « Avoir dit “pas tenu” deux fois sans m'excuser. » ; Samia « Mon thé. » ; Inès « Ne pas avoir tout dit. » ; Noé « Mon manteau, et d'avoir présidé. »
- **Semaine 14** : acquis `n2`, « Les couverts de Noé » ; verdicts dictés par le Scribe (`dictee_enregistrer`).
- **Semaine 17** : conseil ouvert avec `reprise: true` ; chacun `engagement_garder`, sauf Inès qui formule `i4`.
- **Semaine 19** : Samia, « pas tenu », choisit `allie` (Inès, « Maman, c'était fait. »).
- **Semaine 22** : nouvel engagement `n4` (Noé), issue du problème qu'il a déposé.
- **Semaine 23** : Thomas, « pas tenu », choisit `reduire` (seuil 5 → 4).
- **Semaine 26** : relevé de l'Inventaire : `c01` de Samia à Thomas. Fiertés : Thomas « Les menus affichés. » ; Samia « Ne plus refaire les lits. » ; Inès « Quatre sur cinq, et ça me va. » ; Noé « Mes devoirs dans la cuisine. »

### 7.4 Les engagements de la chronique

| Id | Titulaire | « Quand…, alors je… » | Famille · type · mode | Jours · seuil | Vie |
|---|---|---|---|---|---|
| `t1` | Thomas | je passe à table le soir → je pose mon téléphone dans le panier | nous · RG · compté | 7 jours · 6 | J0 ; seuil 5 après le conseil n° 7 ; reformulé au n° 8 |
| `t1b` | Thomas | Noé me tend le panier → j'y pose mon téléphone jusqu'au dessert | nous · RG · compté | 7 jours · 5 | conseil n° 8, allié Noé ; seuil 4 après le n° 19 ; actif (3 « tenu » au mois 6) |
| `t2` | Thomas | je finis de télétravailler → je range mon poste avant 19 h | nous · CC · compté | lun., mer., ven. · 3 | conseil n° 5 ; actif (3 « tenu ») |
| `s1` | Samia | je rentre du collège → je m'assois dix minutes avec un thé avant de toucher à quoi que ce soit | moi · RI · compté | lun., mar., jeu., ven. · 3 | J0 ; acquis au n° 6 |
| `s2` | Samia | un enfant a fait → je ne refais pas derrière lui | nous · CC · ressenti | — | conseil n° 6 ; alliée Inès après le n° 16 ; actif (3 « tenu ») |
| `i1` | Inès | le dîner est fini → je débarrasse et j'essuie la table | nous · CC · compté | 7 jours · 7, puis 6 jours (sans le mercredi) · 5, puis · 4 | J0 ; déplacé au n° 1 ; réduit au n° 6 ; acquis au n° 10 |
| `i2` | Inès | je vois Noé faire quelque chose de travers → je compte jusqu'à dix et je ne dis rien, sauf danger (réduit : « …, une fois par jour ») | nous · RG · ressenti | — | conseil n° 9 ; réduit au n° 10 ; actif (3 « tenu ») |
| `i4` | Inès | j'ai fini mes devoirs → je lis vingt minutes pour moi, sans rien ranger avant | moi · RI · compté | lun., mar., mer., jeu., ven. · 4 | conseil n° 15 ; actif (3 « tenu ») |
| `n1` | Noé | je rentre de l'école → j'accroche mon manteau et je range mes chaussures | moi · RI · compté | lun., mar., jeu., ven. · 3 | J0 ; acquis au n° 5 |
| `n2` | Noé | on appelle pour le dîner → je mets les couverts et les verres (fini : couverts, verres, eau, pain) | nous · CC · compté | lun., mar., jeu., ven., sam. · 3 | conseil n° 5 ; acquis au n° 14 |
| `n3` | Noé | le minuteur de 19 h sonne → je prépare mon cartable avec mon plan de route | moi · RI · compté | dim., lun., mer., jeu. · 3 | conseil n° 9 ; actif (3 « tenu ») |
| `n4` | Noé | quelqu'un cuisine → je fais mes devoirs à la table de la cuisine | moi · RI · compté | lun., mar., jeu., ven. · 3 | conseil n° 18 ; actif (3 « tenu ») |

### 7.5 Les dépôts et les mercis de la chronique

| Id | Date | Auteur | Type (genre), support | Texte | Traité au |
|---|---|---|---|---|---|
| `b1` | mar. 5 janv. | Inès | problème, dessin | Il se passe que des Lego sont de mon côté de la chambre. | n° 1 (réuni) |
| `b2` | ven. 8 janv. | Noé | problème, dessin | Il se passe qu'on touche à mes constructions pas finies. | n° 1 (réuni) |
| `b3` | sam. 9 janv. | Thomas | problème, texte | Il se passe que le choix du film du samedi dure plus longtemps que le film. | n° 2 |
| `b5` | mer. 20 janv. | Inès | demande (accord), texte | J'aimerais lire au lit jusqu'à 21 h 30 le vendredi et le samedi. | n° 3 |
| `b6` | jeu. 21 janv. | Noé | demande (question au Socle), voix | Pourquoi j'éteins à 20 h 30 et Inès à 21 h ? | n° 3, réponse au n° 4 |
| `b7a` | mar. 26 janv. | Samia | problème, texte | Il se passe qu'on s'appelle d'un bout à l'autre de l'appartement. | n° 4 |
| `b7b` | mer. 3 févr. | Inès | demande (accord), texte | J'aimerais lancer moi-même le minuteur des écrans du week-end. Noé aussi. | n° 5 |
| `b7c` | sam. 6 févr. | Noé | demande (idée), dessin | J'aimerais qu'on joue aux Lego à quatre après le conseil. | n° 5 |
| `b7d` | mer. 10 févr. | Thomas | demande (autre), texte | J'aimerais avancer le conseil à 17 h 30. | n° 6 |
| `b7` | lun. 15 févr. | Inès | problème, texte | Il se passe que le dentifrice reste ouvert. | retiré au n° 8 |
| `b8` | mer. 17 févr. | Inès | problème, texte | Il se passe que quelqu'un chante pendant mes devoirs. | retiré au n° 8 |
| `b9` | ven. 19 févr. | Inès | problème, texte | Il se passe que des chaussettes sont sous mon lit. | retiré au n° 8 |
| `b10` | jeu. 25 févr. | Samia | problème, texte, épinglé | Il se passe que la Boîte parle surtout d'une seule personne. | n° 8 |
| `b11` | mar. 2 mars | Noé | demande (pas juste), voix | C'est pas juste : Inès lit jusqu'à 21 h 30 et pas moi. | n° 9 |
| `b12` | mer. 10 mars | Thomas | demande (autre), texte | J'aimerais qu'on dîne à 19 h 15 les jours de piscine. | n° 10 |
| `b13` | mer. 17 mars | Inès | problème, texte, concerne Noé, « je lui en ai parlé » | Il se passe que quelqu'un chante pendant mes devoirs. | n° 11 |
| `b14` | mar. 23 mars | Noé | demande (idée), dessin | J'aimerais qu'on aille chercher des fossiles. | n° 12, puis n° 13 |
| `b15` | jeu. 25 mars | Inès | demande (idée), texte | J'aimerais qu'on fasse la voie verte à vélo. | n° 12, puis n° 22 |
| `b16` | mer. 7 avr. | Inès | demande (accord), texte | J'aimerais aller seule à la boulangerie le dimanche. | n° 14 |
| `b17` | mer. 12 mai | Inès | demande (idée), texte | J'aimerais un tome 2 du Grand Livre, illustré par chacun. | n° 16 |
| `b18` | mar. 18 mai | Inès | problème, texte | Il se passe que je n'ai pas de place pour mes affaires de danse. | n° 17 |
| `b19` | mer. 2 juin | Noé | problème, voix | Il se passe que je fais mes devoirs tout seul dans la chambre et que je pense à autre chose. | n° 18 |
| `b20` | mer. 16 juin | Noé | merci à Inès, voix | Merci d'être restée à côté de moi pour la poésie. Tu ne l'as pas dite à ma place. | lu et gardé au n° 20 |
| `b21` | jeu. 24 juin | Samia | demande (autre), texte | J'aimerais que chacun prépare sa fierté de la saison. | n° 21 |

**Mercis du conseil n° 1** (Guetteurs, dans l'ordre de parole) : `m1` Samia → Thomas : « Merci d'avoir débarrassé mercredi sans rien dire. Je t'ai vu. » · `m2` Noé → Samia : « Merci pour la question de lundi : j'ai bien aimé raconter l'escargot. » · `m3` Inès → Noé : « Merci pour ta lampe de poche dans la cabane, c'était une bonne idée. Et jeudi tu m'as fait rire quand j'étais énervée. » (gardé) · `m4` Thomas → Inès : « Merci d'avoir proposé toi-même de reconstruire la fusée, vendredi. »

**Merci gardé au Grand Livre, conseils n° 2 à 22** (auteur → destinataire) : 2 Noé → Thomas « Merci d'avoir tenu la planche pendant que je vissais. » · 3 Samia → Inès « Merci d'avoir lu à voix haute pour Noé qui avait le rhume. » · 4 Noé → Inès « Merci de m'avoir appris le nœud des lacets sans le faire à ma place. » · 5 Inès → Thomas « Merci d'avoir lu deux chapitres de suite jeudi, même fatigué. » · 6 Thomas → Noé « Merci d'avoir mis la table mardi sans qu'on t'appelle. » · 7 Thomas → Samia « Merci d'avoir pris le dentiste pour tout le monde. » · 8 Noé → Thomas « Merci de m'avoir attendu pour finir la fusée. » · 9 Inès → Samia « Merci de m'avoir montré la carte de l'Inventaire. » · 10 Samia → Noé « Merci de tendre le panier à Papa chaque soir, sans rien dire. » · 11 Noé → Inès « Merci d'être venue me parler avant de mettre un sujet à la Boîte. » · 12 Thomas → Inès « Merci d'avoir ri quand la sauce a brûlé. » · 13 Samia → Thomas « Merci d'avoir pris tous les rendez-vous médicaux ce trimestre. » · 14 Inès → Noé « Merci pour ta présidence : tu as coupé Papa pile à l'heure. » · 15 Thomas → Samia « Merci pour les vacances, organisées de bout en bout. » · 16 Noé → Samia « Merci de ne pas avoir refait mon lit. » · 17 Samia → Inès « Merci d'avoir attendu que Noé trouve tout seul. » · 18 Inès → Thomas « Merci d'avoir posé le crochet avec moi samedi. » · 19 Thomas → Noé « Merci d'avoir fait le thé de Maman quand elle était malade. » · 20 Noé → Inès (`b20`) · 21 Samia → Thomas « Merci pour les menus affichés dimanche. » · 22 Inès → Samia « Merci d'avoir mis trois sur quatre : maintenant je fais pareil. »

## 8. États de saut

Chaque saut charge `etatAuPas(n)`. Le tableau donne ce que l'état doit contenir ; la recette le compare champ à champ.

| | Mois 1 — pas 23 | Mois 3 — pas 28 | Mois 6 — pas 33 | Mois 12 — pas 35 |
|---|---|---|---|---|
| Date | dim. 7 févr. 2027 | dim. 4 avr. 2027 | dim. 4 juil. 2027 | dim. 2 janv. 2028 |
| Semaine en cours · conseils tenus | 6 · 5 | 14 · 13 (1 minimal, 1 Grand) | 27 · 22 (2 minimaux, 2 Grands) | 53 · 31 au Grand Livre |
| Dimanches | 5 tenus | 13 tenus | 22 tenus, 2 en vacances, 2 sautés | 31 tenus, 6 en vacances, 3 sautés, 12 hors écran |
| Étape | Régime (depuis la clôture du n° 4) | Régime ; passage à « Tablette retournée » décidé pour le n° 14 | Tablette retournée ; passage à « Cahier » proposé | Mémoire (depuis le 10 octobre) |
| Aide au Président | texte mot à mot (présidences : Thomas 2, Noé 1, Inès 1, Samia 1) | titres seuls (4, 3, 3, 3) | sans objet (6, 6, 5, 5) | sans objet |
| Rôles de la semaine (P, T, S, H) | Noé, Inès, Samia, Thomas | Noé, Inès, Samia, Thomas | Inès, Samia, Thomas, Noé | non affichés |
| Thomas | `t1` 0/7·6 (3 « tenu ») + `t2` 0/3·3 (nouveau) | `t1b` 0/7·5, allié Noé (2) + `t2` 0/3·3 (2) | `t1b` phrase seule, seuil 4 (3) + `t2` phrase seule (3) | rien à l'écran |
| Samia | `s1` 0/4·3 (3) | `s2` ress. (3) | `s2` ress., alliée Inès (3) | rien |
| Inès | `i1` 0/6·5 (2) | `i2` ress., réduit (1) | `i2` ress. (3) + `i4` phrase seule (3) | rien |
| Noé | `n2` 0/5·3 (nouveau) | `n2` 0/5·3 (3) + `n3` 0/4·3 (2) | `n3` 0/4·3 (3) + `n4` 0/4·3 (3) ; lui seul garde ses encoches | rien |
| Acquis | 1 : « Le manteau de Noé » (n° 5) | 3 : + « Le thé de Samia » (n° 6), « La table d'Inès » (n° 10) | 4 : + « Les couverts de Noé » (n° 14) | 4 |
| Défi | `d07`, 0/3 | `d12`, 0/5 | `d16`, 0/5 étapes | aucun |
| Boîte | 0 sujet | 0 sujet | 0 sujet | archive |
| Charte | 6·3·2 : `r1` n° 1, `r2` n° 2, `r3` à l'essai (revue le 14 février) ; `a1`, `a2` ; article `g1` ; question au Socle répondue | 6·5·2 : `r1` à `r5`, n° 1 à 5 ; `a1`, `a2` ; articles `g1`, `g2` | 6·5·3 : + `a3` ; articles `g1` à `g3` | 6·5·3, lecture seule |
| Accords par enfant | Inès 2 sur 3, Noé 1 sur 3 | Inès 2, Noé 1 | Inès 3, Noé 1 | Inès 3, Noé 1 |
| Inventaire | 19, 12, 3, 2 (relevé de J0 : 19, 12, 4, 1) | 14, 13, 5, 4 | 13, 14, 5, 4 | 12, 13, 6, 5 |
| Temps doux | « Lego à quatre » a remplacé le mikado | inchangé | inchangé | inchangé |
| Projet de saison | — | un week-end à chercher des fossiles | la voie verte à vélo | relire le Grand Livre imprimé |
| Grand Livre | 7 pages (fondateur, 5 conseils, 1 acquis) | 17 (fondateur, 13, 3) | 27 (fondateur, 22, 4) | 36 (fondateur, 22 conseils, 7 photos, 2 Grands Conseils, 4 acquis) ; livre commandé |
| Ce qui a disparu de l'interface | rien ; un second engagement est possible | le texte du Président | l'écran pendant le conseil ; les encoches de Thomas, Samia et Inès | la Table (couverture du Grand Livre), Ma page, le dépôt dans la Boîte, le mode guidé hors Grand Conseil, les réglages |

## 9. Catalogues complets

Tous les catalogues vivent dans `js/data.js`. Les identifiants sont stables : le moteur, le récit et les tests s'y réfèrent. Ce qui vient du document de l'option est repris tel quel ; ce qui est **ajouté pour le démonstrateur** est signalé en tête de chaque catalogue.

### 9.1 Engagements, règles et rituels (`ENGAGEMENTS_TYPES`, 40 lignes)

Repris du § 4.1 de l'option. Il n'y a pas de barème : la « valeur » d'une ligne est sa forme. `E 4/3` : engagement compté, 4 occasions conseillées, seuil 3 ; `E ressenti` : sans encoche ; `R` règle commune ; `A` accord ; `L` geste libre, jamais mesuré. Dans le gabarit du temps 6, l'enfant ne voit que les lignes de forme `E` de son âge, comme suggestions à réécrire dans ses mots.

| Id | Qui | Quand… → alors je… | Type | Forme | Durée |
|---|---|---|---|---|---|
| `e01` | 7+ | je rentre de l'école → j'accroche mon manteau et je range mes chaussures | RI | E 4/3 | 1 min |
| `e02` | 7+ | le minuteur de 19 h sonne → je prépare mon cartable avec mon plan de route | RI | E 4/3 | 5 min |
| `e03` | 7+ | je sors de table le matin → je me brosse les dents sans qu'on me le dise | RI | E 5/4 | 3 min |
| `e04` | 8+ | j'ai fini mon goûter → je sors mon cahier de textes et je fais le premier exercice | RI | E 4/3 | 15 min |
| `e05` | 9+ | mon réveil sonne → je me lève et je m'habille avant le petit-déjeuner | RI | E 5/4 | 10 min |
| `e06` | 10+ | c'est dimanche soir → je prépare mes affaires de sport et de musique | RI | E 1/1 | 10 min |
| `e07` | 11+ | je sors de la douche → je mets mon linge au panier et j'étends ma serviette | RI | E 7/5 | 2 min |
| `e08` | Parent | je rentre du travail → je m'assois dix minutes avant de toucher à quoi que ce soit | RI | E 4/3 | 10 min |
| `e09` | 7+ | on appelle pour le dîner → je mets les couverts et les verres | CC | E 7/5 | 4 min |
| `e10` | 7+ | le dîner est fini → je débarrasse et j'essuie la table | CC | E 6/5 | 5 min |
| `e11` | 7+ | je me lève → je nourris le chat ou les poules | CC | E 7/6 | 3 min |
| `e12` | 8+ | c'est mercredi → je trie le linge propre par personne et je porte ma pile | CC | E 1/1 | 10 min |
| `e13` | 9+ | le lave-vaisselle a fini → je le vide | CC | E 4/3 | 6 min |
| `e14` | 10+ | c'est dimanche → je prépare l'entrée ou le dessert | CC | E 1/1 | 20 min |
| `e15` | 11+ | c'est jeudi → je lance une machine et je l'étends | CC | E 1/1 | 15 min |
| `e16` | 12 | c'est vendredi → je fais la liste de courses en ouvrant les placards | CC | E 1/1 | 15 min |
| `e17` | Parent | c'est dimanche → je cuisine trois dîners d'avance et j'affiche les menus | CC | E 1/1 | 60 min |
| `e18` | Parent | je finis de télétravailler → je range mon poste avant 19 h | CC | E 3/3 | 5 min |
| `e19` | Parent | ce mois-ci → je prends tous les rendez-vous médicaux et les papiers d'école | CC | E ressenti | — |
| `e20` | Parent | mon enfant a fait → je ne refais pas derrière lui | CC | E ressenti | — |
| `e21` | Tous | Chacun porte son assiette et ses couverts au lave-vaisselle | CC | R | 30 s |
| `e22` | Tous | Ce qui traîne par terre dans une pièce commune à 19 h retourne à sa place | CC | R | 3 min |
| `e23` | Tous | Déposer un merci précis dans la Boîte | PS | L | 20 s |
| `e24` | Tous | Guetter les bons coups de la personne tirée au sort | PS | rituel | — |
| `e25` | 7+ | mon frère ou ma sœur bloque → je demande « tu veux un coup de main ? » avant d'aider | PS | E ressenti | — |
| `e26` | 9+ | c'est mardi soir → je lis une histoire au plus jeune | PS | E ressenti | 10 min |
| `e27` | Tous | Être l'allié de quelqu'un : un seul rappel, sous la forme convenue | PS | L | 10 s |
| `e28` | Parent | un enfant me parle → je pose ce que j'ai en main et je le regarde | PS | E ressenti | — |
| `e29` | Parent | je vois un geste d'entraide → je le décris au lieu de le noter (« tu as vu que…, alors tu as… ») | PS | E ressenti | — |
| `e30` | Tous | Tenir son rôle au conseil | RT | Roue | 25 min/sem. |
| `e31` | Hôte | Lire la question du jour au dîner | RT | rôle | 30 s |
| `e32` | Parent | il est dimanche 18 h → je suis à table, quoi qu'il me reste à faire | RT | E 1/1 | 25 min |
| `e33` | Tous | Dire le mot-signal et aller cinq minutes dans son coin quand le ton monte | RG | R | 5 min |
| `e34` | 7+ | je sens la colère monter → je vais serrer le coussin de mon coin au lieu de pousser | RG | E ressenti | — |
| `e35` | 8+ | mon minuteur d'écran sonne → j'éteins moi-même dans la minute | RG | A | — |
| `e36` | 10+ | je veux emprunter quelque chose → je demande et j'attends le oui | RG | R | — |
| `e37` | Parent | je passe à table le soir → je pose mon téléphone dans le panier | RG | E 7/6 | — |
| `e38` | Parent | je sens que je vais crier → je dis le mot-signal et je sors deux minutes | RG | E ressenti | 2 min |
| `e39` | Parent | j'ai fait une remarque → je n'en fais pas une seconde : je montre le plan de route | RG | E ressenti | — |
| `e40` | Parents | Aparté des parents : relire le Socle à deux | RG | rituel mensuel | 10 min |

### 9.2 Ce que l'on obtient (`POUVOIRS`, 20 lignes)

Repris du § 4.2. Aucune ligne ne s'achète. Affiché dans la Charte, sous le lien « Ce que l'on obtient ici ».

| Id | Pouvoir, droit ou reconnaissance | Condition | Genre |
|---|---|---|---|
| `o01` | Ouvrir et lever le conseil, donner la parole, choisir l'ordre des sujets | tenir la Présidence (1 semaine sur 4 à quatre) | rôle |
| `o02` | Frapper le gong et couper quiconque, parent compris, quand le sablier est vide | être Gardien du temps | rôle |
| `o03` | Choisir et illustrer le merci qui entre au Grand Livre | être Scribe | rôle |
| `o04` | Choisir le temps doux et la boisson du conseil | être Hôte | rôle |
| `o05` | Lire la question du jour et désigner qui répond le premier | être Hôte | rôle |
| `o06` | Se choisir un copilote | présider avant 8 ans | rôle |
| `o07` | Déposer un sujet que le conseil doit traiter sous trois conseils | être membre | membre |
| `o08` | Poser une question au Socle et recevoir une raison | être membre | membre |
| `o09` | Lancer une Pause, y compris face à un adulte | être membre | membre |
| `o10` | Convoquer un conseil éclair | 1 par semaine pour la famille | membre |
| `o11` | Bloquer une règle d'un pouce baissé | proposer autre chose | membre |
| `o12` | Recevoir un merci précis | chaque semaine, par le Guetteur | reconnaissance |
| `o13` | Temps doux doublé (20 min) et vignette au Grand Livre | Défi tenu | reconnaissance |
| `o14` | Tirer la carte Fantaisie | être Hôte un conseil sur quatre | rôle |
| `o15` | Page d'acquis au Grand Livre, avec photo et titre choisi | 4 verdicts « tenu » | reconnaissance |
| `o16` | Proposer le projet de saison | Grand Conseil, par consentement | membre |
| `o17` | Lire au lit jusqu'à 21 h 30 le vendredi et le samedi | accord : j'éteins seul | accord |
| `o18` | Aller seul à la boulangerie le dimanche (dès 10 ans) | accord : trajet convenu, retour en 15 min | accord |
| `o19` | Gérer seul son minuteur d'écran le week-end | accord écrans | accord |
| `o20` | Cuisiner le dîner de son choix une fois par mois | accord : liste donnée le mercredi, cuisine rangée | accord |

### 9.3 Réparations (`REPARATIONS`, 10 lignes)

Repris du § 4.4. Une réparation est proposée par l'auteur et acceptée par la personne lésée ; le conseil n'en impose jamais.

| Id | Réparation | Quand |
|---|---|---|
| `p01` | Refaire avec l'autre ce qui a été défait | construction cassée, rangement saccagé |
| `p02` | Rattraper le soir même | poste « pour nous » oublié |
| `p03` | Faire le poste de l'autre le lendemain | quelqu'un a fait à ma place |
| `p04` | Recoller, recoudre ou nettoyer | objet abîmé |
| `p05` | Un mot écrit ou dessiné | parole blessante |
| `p06` | Dire en une phrase ce qu'on fera autrement | récidive |
| `p07` | Offrir un service choisi par l'autre parmi trois que je propose | tort sans objet à réparer |
| `p08` | Céder son tour (film, place, rôle d'Hôte) | tour pris de force |
| `p09` | Rendre le lendemain, minuté, le temps promis et non donné | adulte |
| `p10` | S'excuser avant le coucher, sans « mais » | adulte qui a crié |

### 9.4 Défis types (`DEFIS`, 18 lignes)

`d01` à `d06` viennent du § 3.6.2 ; `d07` à `d18` sont ajoutés. Un Défi est collectif et ne compte jamais des gestes d'entraide. Mode `cible` : compteur de 3 à 30, un pas par jour sauf `parJour`. Mode `etapes` : trois à cinq étapes à cocher.

| Id | Défi | Mode | Cible ou étapes | `parJour` |
|---|---|---|---|---|
| `d01` | Cinq dîners tous ensemble avec la question du jour | cible | 5 | 1 |
| `d02` | Trois soirées jeu sans écran | cible | 3 | 1 |
| `d03` | Quatre départs à l'école sans courir | cible | 4 | 1 |
| `d04` | Un objet utile fabriqué ensemble | étapes | mesurer · préparer · assembler · installer | — |
| `d05` | Six chapitres d'un roman lu à voix haute | cible | 6 | 2 |
| `d06` | Six soirées téléphones au panier | cible | 6 | 1 |
| `d07` | Trois petits-déjeuners pris assis, tous ensemble | cible | 3 | 1 |
| `d08` | Quatre soirs où le salon est rangé à 19 h | cible | 4 | 1 |
| `d09` | Trois promenades d'une demi-heure, à pied ou à vélo | cible | 3 | 1 |
| `d10` | Un gâteau fait à quatre mains | étapes | choisir la recette · faire les courses · préparer · partager | — |
| `d11` | Dix objets donnés, réparés ou recyclés | cible | 10 | 10 |
| `d12` | Cinq soirs où toutes les lumières sont éteintes à l'heure, adultes compris | cible | 5 | 1 |
| `d13` | Un repas cuisiné par les enfants | étapes | choisir le menu · cuisiner · servir | — |
| `d14` | Trente minutes de musique jouée ou chantée ensemble | cible | 30 (minutes) | 30 |
| `d15` | Quatre recettes nouvelles goûtées par tout le monde | cible | 4 | 1 |
| `d16` | Une pièce triée de fond en comble | étapes | vider · trier · donner · nettoyer · ranger | — |
| `d17` | Sept questions du jour, sept réponses de chacun | cible | 7 | 1 |
| `d18` | Trois soirées « histoire de famille » : un adulte raconte un souvenir d'enfance | cible | 3 | 1 |

Dans le récit, `d04` est renommé par la famille « Fabriquer la planche-chantier » (`defi.titre`), sans changer ses étapes.

### 9.5 La charte

**Les sept modèles du Socle** (`SOCLE_MODELES`, repris du § 4.3) — proposés aux adultes dans le coin des adultes ; chaque texte se réécrit, la raison est obligatoire.

| Id | Domaine | Texte | Raison écrite |
|---|---|---|---|
| `s1` | sécurité | On s'attache en voiture, on porte un casque à vélo, on dit où l'on va. | La sécurité ne se vote pas. |
| `s2` | santé | Soirs d'école, lumière éteinte à 20 h 30 (7-8 ans), 21 h (9-10), 21 h 30 (11-12). | Le sommeil ; l'heure où l'on se prépare se négocie. |
| `s3` | scolarité | On va à l'école et les devoirs sont faits. | Où, quand et avec qui se négocie. |
| `s4` | intégrité | Ni coups, ni insultes, ni moqueries qui blessent, adultes compris ; le conseil ne punit personne. | Chacun doit être en sûreté chez lui. |
| `s5` | charges d'adulte | Argent, travail, logement, calendrier de garde : les adultes décident, après avoir écouté. | Ce sont des charges d'adulte. |
| `s6` | écrans | Écrans : pas avant l'école, pas la nuit dans les chambres, contenus de son âge, plafond fixé par les adultes. | Santé et loi ; la répartition se négocie. |
| `s7` | conseil | On vient au conseil ; on a le droit de s'y taire. | Comme au dîner : la présence, pas la parole. |

**Le Socle des Benali-Rousseau** (`charte.socle`, six règles signées de Samia et de Thomas le 2 janvier).

| Id | Modèle | Texte signé | Raison |
|---|---|---|---|
| `k1` | `s1` | On s'attache en voiture, on porte un casque à vélo, on dit où l'on va. | La sécurité ne se vote pas. |
| `k2` | `s2` | Soirs d'école, lumière éteinte à 20 h 30 pour Noé, à 21 h pour Inès. | Le sommeil ; l'heure où l'on se prépare se négocie. |
| `k3` | `s3` | On va à l'école et les devoirs sont faits. | Où, quand et avec qui se négocie. |
| `k4` | `s4` | Ni coups, ni insultes, ni moqueries qui blessent, adultes compris ; le conseil ne punit personne. | Chacun doit être en sûreté chez lui. |
| `k6` | `s6` | Écrans des enfants : le week-end seulement, jamais la nuit dans la chambre, contenus de leur âge ; au plus deux sessions de 45 minutes par week-end et par enfant. | Santé et loi ; la répartition se négocie. |
| `k7` | `s7` | On vient au conseil ; on a le droit de s'y taire. | Comme au dîner : la présence, pas la parole. |

Cadre par défaut des écrans (`charte.cadreEcrans`) : sessions de 30 minutes, minuteur lancé par un adulte.

**Usages et questions du Socle dans la chronique.**

| Id | Conseil | Quoi | Texte |
|---|---|---|---|
| `u1` | n° 2 | idée écartée (`k6`), par Samia | Idée de Noé : « un film tous les soirs ». Motif : « Les écrans sont au week-end. Lequel des deux jours, on peut en parler. » |
| `u2` | n° 3 → n° 4 | question au Socle (`k2`), de Noé | « Pourquoi j'éteins à 20 h 30 et Inès à 21 h ? » Réponse, au conseil suivant : « À sept ans on a besoin de plus de sommeil qu'à dix. Tu éteindras à 21 h à neuf ans. L'heure où tu te prépares, c'est toi qui la proposes. » → article `g1` |

**Les règles communes des Benali-Rousseau** (`charte.regles`).

| Id | N° | Texte | Rappel convenu | À l'essai | Adoptée | Pouces à l'essai (Thomas, Samia, Inès, Noé) |
|---|---|---|---|---|---|---|
| `r1` | 1 | Ce qui est sur la planche-chantier reste sept jours et personne n'y touche ; ce qui est par terre à 19 h retourne à sa place, par celui à qui c'est. — Version adoptée : « …, par celui à qui c'est, câbles de Papa compris. » | On montre la planche du doigt. | n° 1 (10 janv.) | n° 3 (24 janv.), réécrite pour tous | levé, levé, à plat, levé |
| `r2` | 2 | Le film du samedi se choisit à tour de rôle, dans l'ordre de la Roue ; celui dont c'est le tour propose trois films, les autres en écartent un. | On montre la Roue. | n° 2 (17 janv.) | n° 4 (31 janv.) | levé, levé, levé, à plat |
| `r3` | 3 | On ne s'appelle pas d'une pièce à l'autre : on va voir la personne. | On répond : « Viens me le dire. » | n° 4 (31 janv.) | n° 6 (14 févr.) | à plat, levé, levé, levé |
| `r4` | 4 | Avant de mettre à la Boîte un sujet qui touche quelqu'un, on lui en parle une fois. | « Tu lui en as parlé ? » | n° 8 (28 févr.) | n° 10 (14 mars) | levé, levé, à plat, levé |
| `r5` | 5 | De 17 h à 18 h, la chambre est au calme pour les devoirs : on chante et on joue au salon. | On pose la main sur la porte. | n° 11 (21 mars) | n° 13 (4 avr., Grand Conseil) | levé, levé, levé, à plat |

Les deux règles-types du § 4.3 restent proposées comme modèles (`REGLES_MODELES`) : `rm1` « Ni téléphone ni tablette à table, pour personne ; panier dans l'entrée. » (rappel : on tend le panier) ; `rm2` « Avant de mettre à la Boîte un sujet qui touche quelqu'un, on lui en parle une fois. » (raison : la Boîte n'est pas un tribunal) — c'est le texte de `r4`.

**Les accords** (`charte.accords`).

| Id | Signataires | Le droit | Contre | Le signe, visible par tous | Clause | Conclu |
|---|---|---|---|---|---|---|
| `a1` | Inès | lire au lit jusqu'à 21 h 30 le vendredi et le samedi | j'éteins seule | à 21 h 30, la lumière est éteinte sans qu'on me le dise | Sinon, suspendu jusqu'au conseil. | n° 3 |
| `a2` | Inès, Noé | écrans du week-end : 2 × 45 min, minuteur lancé par l'enfant | j'éteins moi-même dans la minute où il sonne | le minuteur a sonné, l'écran est noir | Dépassement rendu minute pour minute. Deux dépassements dans la semaine : révision, cadre du Socle jusqu'au conseil. | n° 5 |
| `a3` | Inès | aller seule à la boulangerie le dimanche | trajet convenu, retour en 15 min | je suis rentrée avant que le minuteur sonne | Sinon, suspendu jusqu'au conseil. | n° 14 |

**L'article des âges** (`charte.articlesDesAges`).

| Id | La différence | Sa raison | Le plus jeune l'aura | Écrit au |
|---|---|---|---|---|
| `g1` | Les soirs d'école, Inès éteint à 21 h, Noé à 20 h 30. | Le besoin de sommeil change avec l'âge. | à 9 ans | n° 4 |
| `g2` | Inès lit jusqu'à 21 h 30 le vendredi et le samedi ; Noé non. | C'est un accord : elle l'a demandé et le tient en éteignant seule. | Noé pourra demander le sien à 8 ans, jusqu'à 21 h | n° 9 (pesée) |
| `g3` | Inès va seule à la boulangerie ; Noé non. | Traverser seul deux rues demande dix ans : c'est l'âge fixé par les adultes. | à 10 ans | n° 14 |

### 9.6 Cartes Fantaisie (`FANTAISIES`, 12 cartes)

`f01` à `f06` viennent du § 3.10 ; `f07` à `f12` sont ajoutées. Une carte change la forme du conseil, jamais ses décisions ni ses durées.

| Id | Titre | Ce que dit la carte | Précision |
|---|---|---|---|
| `f01` | Pique-nique | Ce conseil se tient par terre, sur une couverture, en pique-nique. | la bougie reste sur la table basse |
| `f02` | À voix basse | Ce conseil se chuchote, gong compris. | le Gardien du temps effleure le gong |
| `f03` | En marche | On tient conseil en marchant jusqu'au parc et retour. | le Scribe dicte au retour ; pas de bougie |
| `f04` | Chapeaux | Chacun vient coiffé d'un chapeau, et le garde. | — |
| `f05` | Invité d'honneur | On invite un grand-parent ou une peluche : il écoute, reçoit un merci, ne vote pas. | l'invité s'assoit à côté de l'Hôte |
| `f06` | Aux chandelles | On éteint les lampes : séance aux chandelles. | la tablette passe en luminosité basse (simulé) |
| `f07` | Cabane | Le conseil se tient sous une cabane de draps. | à monter avant 18 h, par l'Hôte et un aide |
| `f08` | Temps doux d'abord | Aujourd'hui, on joue avant de siéger. | la durée du temps doux ne change pas |
| `f09` | Debout | Personne ne s'assoit : conseil debout autour de la table. | — |
| `f10` | En chantant | L'ouverture et la clôture se chantent, sur l'air que choisit le Président. | les formules restent les mêmes |
| `f11` | Dehors | Balcon, cour ou jardin : on siège dehors. | repli à l'intérieur s'il pleut |
| `f12` | Chaises musicales | Chacun change de place : personne ne s'assoit à sa place habituelle. | la Table affiche les places du jour |

Chez les Benali-Rousseau : `f01` au conseil n° 4, `f06` au n° 9, `f02` au n° 14, `f11` au n° 18.

### 9.7 Questions du jour (`QUESTIONS`, 42 questions)

Catalogue créé pour le démonstrateur : six semaines sans redite. Question du jour = `QUESTIONS[(date − J0) mod 42]` : `q01` le dimanche 3 janvier, `q02` le lundi 4, `q08` le dimanche 10. Tout le monde peut répondre, adultes compris ; aucune ne demande de se juger ni de se comparer.

| Id | Question | Id | Question |
|---|---|---|---|
| `q01` | Quel est ton moment préféré d'un dimanche ? | `q22` | Qu'est-ce que tu aimerais que l'on fasse plus souvent, nous quatre ? |
| `q02` | Qu'est-ce qui t'a surpris aujourd'hui ? | `q23` | Quel est le plus beau cadeau que tu aies fait à quelqu'un ? |
| `q03` | Qu'est-ce qui t'a fait rire aujourd'hui ? | `q24` | Quelle chanson te met de bonne humeur ? |
| `q04` | Si tu pouvais apprendre une chose en une nuit, laquelle ? | `q25` | À quoi as-tu pensé sur le chemin, ce matin ? |
| `q05` | Qu'as-tu trouvé difficile aujourd'hui, et qu'as-tu fait ? | `q26` | Qu'est-ce que tu as vu de beau aujourd'hui ? |
| `q06` | Quel endroit de la maison préfères-tu, et pourquoi ? | `q27` | Si la famille avait une devise, laquelle ? |
| `q07` | Avec qui aimerais-tu passer une journée entière ? | `q28` | Quel est ton plus vieux souvenir ? |
| `q08` | Qu'est-ce que tu attends de la semaine qui vient ? | `q29` | Si l'on pouvait inviter n'importe qui à dîner, qui ? |
| `q09` | Quelle question aimerais-tu poser à un animal ? | `q30` | Qu'est-ce que tu as changé d'avis récemment ? |
| `q10` | Quel plat aimerais-tu apprendre à cuisiner ? | `q31` | Quel bruit de la maison aimes-tu ? Lequel t'agace ? |
| `q11` | Qu'est-ce qui était mieux aujourd'hui qu'hier ? | `q32` | Qu'est-ce que tu faisais à mon âge ? (les enfants interrogent les adultes) |
| `q12` | Qu'est-ce que tu sais faire que personne ici ne sait ? | `q33` | Quel livre ou quel film voudrais-tu que tout le monde connaisse ? |
| `q13` | Qu'est-ce que tu aimerais savoir sur l'enfance de tes parents ? | `q34` | De quoi as-tu eu peur, petit, qui ne te fait plus peur ? |
| `q14` | Quel est le meilleur moment de ta journée ? | `q35` | Qu'est-ce qui te donne du courage ? |
| `q15` | Si tu étais invisible une heure, que ferais-tu ? | `q36` | Si tu dessinais la journée d'aujourd'hui, que mettrais-tu au milieu ? |
| `q16` | Qu'est-ce qui te repose vraiment ? | `q37` | Quelle question aimerais-tu qu'on te pose plus souvent ? |
| `q17` | Quelle règle changerais-tu à l'école ou au travail ? | `q38` | Qu'est-ce qui t'a demandé de la patience aujourd'hui ? |
| `q18` | Quel objet garderais-tu toute ta vie ? | `q39` | Où aimerais-tu te réveiller demain matin ? |
| `q19` | Qu'est-ce que quelqu'un a fait pour toi aujourd'hui ? | `q40` | Quel métier aimerais-tu essayer une seule journée ? |
| `q20` | Quelle invention manque au monde ? | `q41` | Qu'est-ce que tu as appris d'une erreur ? |
| `q21` | Quel est ton mot préféré, et pourquoi ? | `q42` | De quoi es-tu content cette semaine ? |

### 9.8 Les cartes de l'Inventaire (`INVENTAIRE`, 48 cartes)

Jeu créé pour le démonstrateur : huit domaines de six cartes. La colonne « J0 » donne la répartition des Benali-Rousseau au relevé du conseil fondateur (S Samia, T Thomas, I Inès, N Noé, — carte écartée : elle n'existe pas chez eux).

| Id | Domaine | Carte | J0 | Id | Domaine | Carte | J0 |
|---|---|---|---|---|---|---|---|
| `c01` | Repas | Décider des menus | S | `c25` | Enfants et école | Préparer le cartable du plus jeune | I |
| `c02` | Repas | Faire les courses | T | `c26` | Enfants et école | Suivre les devoirs et les cahiers | S |
| `c03` | Repas | Cuisiner le dîner | S | `c27` | Enfants et école | Trajets d'école | T |
| `c04` | Repas | Petit-déjeuner et goûters | S | `c28` | Enfants et école | Trajets d'activités | S |
| `c05` | Repas | Mettre la table | T | `c29` | Enfants et école | Affaires de sport et de musique | I |
| `c06` | Repas | Débarrasser et essuyer la table | S | `c30` | Enfants et école | Coucher : histoire et lumière | S |
| `c07` | Cuisine | Remplir et lancer le lave-vaisselle | T | `c31` | Papiers et agenda | Rendez-vous médicaux | S |
| `c08` | Cuisine | Vider le lave-vaisselle | T | `c32` | Papiers et agenda | Papiers d'école et de cantine | S |
| `c09` | Cuisine | Laver les casseroles à la main | — | `c33` | Papiers et agenda | Factures et comptes | T |
| `c10` | Cuisine | Plan de travail et plaques | S | `c34` | Papiers et agenda | Anniversaires et cadeaux | S |
| `c11` | Cuisine | Descendre les poubelles | T | `c35` | Papiers et agenda | Vacances et week-ends | T |
| `c12` | Cuisine | Tri et verre | T | `c36` | Papiers et agenda | Messages de l'école et des parents | S |
| `c13` | Linge | Lancer les machines | S | `c37` | Entretenir | Ampoules, piles, petites réparations | T |
| `c14` | Linge | Étendre et dépendre | S | `c38` | Entretenir | Tablette, ordinateur, box | T |
| `c15` | Linge | Plier et trier par personne | S | `c39` | Entretenir | Vêtements et chaussures à racheter | S |
| `c16` | Linge | Porter les piles dans les chambres | I | `c40` | Entretenir | Trier jouets et vêtements trop petits | S |
| `c17` | Linge | Changer les draps | S | `c41` | Entretenir | Pharmacie de la maison | — |
| `c18` | Linge | Repasser ou recoudre | — | `c42` | Entretenir | Vélos et trottinettes | — |
| `c19` | Maison | Aspirateur et sols | T | `c43` | Dehors et vivant | Nourrir l'animal | — |
| `c20` | Maison | Poussière et vitres | — | `c44` | Dehors et vivant | Litière, cage ou poulailler | — |
| `c21` | Maison | Salle de bains et toilettes | S | `c45` | Dehors et vivant | Sortir le chien | — |
| `c22` | Maison | Ranger le salon le soir | I | `c46` | Dehors et vivant | Jardin | — |
| `c23` | Maison | Aérer et faire les lits | — | `c47` | Dehors et vivant | Voiture : plein, lavage, contrôle | — |
| `c24` | Maison | Arroser les plantes | N | `c48` | Dehors et vivant | Bois, neige, entrée | — |

Comptes du relevé de J0 : Samia 19, Thomas 12, Inès 4, Noé 1 ; 12 écartées ; 36 gardées. Mouvements ensuite :

| Quand | Carte | De → vers | Comptes après (Samia, Thomas, Inès, Noé) |
|---|---|---|---|
| J0, après le relevé | `c25` | Inès → Noé | 19, 12, 3, 2 |
| Grand Conseil n° 13 | `c06`, `c04` | Samia → Inès | |
| | `c40` | Samia → Noé | |
| | `c05` | Thomas → Noé | |
| | `c31`, `c36` | Samia → Thomas | 14, 13, 5, 4 |
| Grand Conseil n° 22 | `c01` | Samia → Thomas | 13, 14, 5, 4 |
| Grand Conseil n° 30 | `c08` | Thomas → Noé | 13, 13, 5, 5 |
| Grand Conseil n° 31 | `c15` | Samia → Inès | 12, 13, 6, 5 |

### 9.9 Temps doux (`TEMPS_DOUX`)

La liste de la famille compte toujours dix jeux ; une idée adoptée en remplace un. Dix suggestions aident à la composer au conseil fondateur.

| Id | Les dix des Benali-Rousseau | Id | Suggestions |
|---|---|---|---|
| `t01` | bataille corse | `t12` | les sept familles |
| `t02` | Uno | `t13` | le jeu du dictionnaire |
| `t03` | cache-cache dans le noir | `t14` | un puzzle à continuer |
| `t04` | Dobble | `t15` | dessiner c'est gagné |
| `t05` | mime des animaux | `t16` | ni oui ni non |
| `t06` | mikado (remplacé au conseil n° 5 par `t11`, Lego à quatre) | `t17` | la danse des statues |
| `t07` | dessin à quatre mains | `t18` | le pendu |
| `t08` | billes dans le couloir | `t19` | origami |
| `t09` | blind test de Papa | `t20` | une histoire à la ronde, une phrase chacun |
| `t10` | Qui est-ce ? | `t21` | pétanque dans le couloir avec des chaussettes |

### 9.10 Textes du Président (`TEXTES_PRESIDENT`)

Affichés mot à mot au pupitre tant que `aideAuPresident` rend `texte`. Entre crochets : ce que le moteur remplit. En italique : un geste, non lu.

| Format, temps | À dire |
|---|---|
| Ordinaire et court, 1 | « [Samia], tu peux allumer la bougie. Les téléphones vont au panier. » *Tu attends la flamme.* « Ce soir : les mercis, le bilan, le Défi, puis [un sujet : La chambre partagée], et nos engagements. Le conseil est ouvert. » |
| 2 | « Les mercis. Je donne [l'ammonite] à [Samia]. Tu dis qui tu guettais, puis ton merci. On écoute, on ne répond pas. » *Quand l'objet a fait le tour :* « Il y a [2] mercis dans la Boîte. [Inès], lequel gardes-tu pour le Grand Livre ? » |
| 3 | « Le bilan. Chacun lit son engagement et dit son verdict : tenu, à moitié, ou pas tenu. [Thomas] commence. Nous répondons seulement : “Merci de l'avoir dit.” » |
| 4 | « Le Défi. Le compteur dit : [5 sur 5]. » *Tu lis ce qui s'affiche : “Défi tenu” ou “Défi non tenu”.* « Minute de bougeotte : tout le monde fait le tour de la table. » |
| 5, problème | « Le sujet : [La chambre partagée]. [Inès], tu relis les faits. Ensuite, les besoins, les enfants d'abord ; puis les idées, trois au moins ; puis les pouces ; puis l'essai. » |
| 5, demandes | « Les demandes. [Inès] présente la sienne ; nous avons quatre minutes. » |
| 5, revue | « La règle à l'essai : [texte]. Pouces ? » |
| 6 | « Nos engagements. Chacun garde, ajuste ou change. Deux questions seulement sont permises : “C'est quand, exactement ?” et “Tu es sûr de ton seuil ?” » *Puis :* « Qui propose un Défi ? » *Puis :* « On tire les Guetteurs. Chacun regarde sa carte, seul. » |
| 7 | « [Inès], tu relis les décisions. » *Après la lecture :* « Chacun signe du doigt. [Samia], quel temps doux ? » *Enfin :* « Le conseil est levé. » |
| Minimal, 1 | « [Hôte], la bougie. Les téléphones au panier. Ce soir, conseil minimal : les mercis, le bilan, nos engagements. Le conseil est ouvert. » |
| Minimal, 4 (engagements) | « Nos engagements : chacun garde, ajuste ou change. » *Puis :* « Chacun signe. Le conseil est levé. » |
| Grand Conseil, 5 | « La saison. D'abord la charte : je lis chaque règle, nous disons “on garde” ou “on retire”. Ensuite l'Inventaire, puis la fierté de chacun, puis le projet de saison. » |
| Reprise, 3 | « Les nouvelles. Chacun dit en une minute ce qui s'est passé pour lui depuis le dernier conseil. Pas de verdict aujourd'hui. » |
| Éclair, 1 | « Conseil éclair : un seul sujet, dix minutes. Le conseil est ouvert. » |
| Quelqu'un quitte la table | « [Noé] a quitté la table. Nous passons en conseil minimal. Rien de ce qui le concerne ne sera décidé sans lui. » |
| Le sablier est vide | *Au Gardien du temps :* « Gong. » *Au Président :* « Merci. La parole passe à [Samia]. » |
| Idée qui touche au Socle | *À l'adulte :* « Ceci touche au Socle : [règle]. Voici pourquoi : … » — *le motif est noté au Grand Livre.* |

Consignes des cinq pas (affichées à tous, sur la scène) : 1 « Il se passe que… — une situation, pas une personne ; ni “toujours” ni “jamais”. » · 2 « Ce qui compte pour moi, c'est… — les enfants d'abord. » · 3 « Trois idées au moins, dont une de [Noé]. Le Scribe note tout ; personne ne commente. » · 4 « On écarte ce qui touche au Socle, puis pouces : levé, à plat, baissé. » · 5 « Qui fait quoi, dès quand, à quel signe on saura que ça marche, date de revue. »

### 9.11 Fiches « comment le dire » (`FICHES`, 12 fiches)

Dans le coin des adultes. Les phrases viennent du récit et des situations-tests de l'option ; la colonne de droite dit ce que la fiche remplace.

| Id | Quand | À dire | Plutôt que |
|---|---|---|---|
| `h01` | Il y a pensé seul | « Tu l'as vu tout seul, ton dessin. » | « Bravo, tu es un champion ! » |
| `h02` | Il refuse ce soir (engagement) | « C'est le tien. Tu notes “pas fait”, ou tu le fais plus tard ? » | insister, menacer, faire à sa place |
| `h03` | Il refuse ce soir (Socle) | « Ils seront faits. Avant ou après le bain ? » | rouvrir la discussion sur le quoi |
| `h04` | Une encoche de trop | « Une encoche, c'est quand c'est fait. Tu le diras dimanche. Le verdict, c'est toi. » | vérifier, corriger sa ligne |
| `h05` | Un verdict qui vous étonne | « Merci de l'avoir dit. » | « Tu es sûr ? Moi j'ai vu que… » |
| `h06` | « C'est pas juste » | « Mets-le à la Boîte : on fera la pesée dimanche. » | trancher sur-le-champ |
| `h07` | Le ton monte | le mot-signal, puis : « Cinq minutes, chacun dans son coin. » | chercher qui a commencé |
| `h08` | Après la Pause | écouter les trois phrases sans trancher : « J'ai entendu. » | donner raison à l'un |
| `h09` | L'aîné fait à la place du cadet | « C'est le sien. » | « Laisse-le se débrouiller ! » |
| `h10` | Le signe d'un accord manque | « C'est ton accord. Il est suspendu jusqu'à dimanche ; on en reparle au conseil. » | inventer une punition |
| `h11` | Il fixe son seuil | « Une marge, ce n'est pas tricher, c'est se connaître. » | « Tu peux faire mieux que ça. » |
| `h12` | Un geste d'entraide | le décrire : « Tu as vu qu'il bloquait, alors tu t'es assise à côté. » — ou ne rien dire | le noter, le compter, le récompenser |

### 9.12 Petits vocabulaires

| Catalogue | Valeurs (identifiant → libellé) |
|---|---|
| `MARQUES` | `fait` → « Fait » (entaille) · `pas_fait` → « Pas fait » (cercle vide) · `pas_occasion` → « Pas eu l'occasion » (case hachurée) |
| `VERDICTS` | `tenu` → « Tenu » (disque plein) · `a_moitie` → « À moitié » (demi-disque) · `pas_tenu` → « Pas tenu » (cercle) · `non_dit` → « non dit » (tiret ; archive seulement) |
| `SORTIES` | `reduire` → « Réduire » (seuil ou geste plus petit) · `deplacer` → « Déplacer » (autres jours, autre moment) · `allie` → « Demander un allié » (un seul rappel, sous la forme convenue) · `garder` → « Garder tel quel » (après un « à moitié » seulement) |
| `POUCES` | `leve` → « D'accord » · `plat` → « Je peux vivre avec » · `baisse` → « Non, et je propose autre chose » |
| `TYPES_SUJET` | `probleme` (amorce « Il se passe que… », cinq pas, 8 min) · `demande` (amorce « J'aimerais que… », 4 min ; genres `idee`, `accord`, `question_socle`, `pas_juste`, `autre`) · `merci` (amorce « Merci à … pour… » ; n'est pas un sujet) |
| `ISSUES` | problème : `regle_essai`, `decision`, `engagement` · demande : `decision`, `accord`, `reponse_due`, `pesee` (`expliquer`, `ajuster`, `compenser`) · revue : `adoptee`, `modifiee`, `abandonnee` |
| `ROLES` | `presidence` → « Présidence » (ammonite) · `temps` → « Gardien du temps » (sablier) · `scribe` → « Scribe » (plume) · `hote` → « Hôte » (bougie) · `veilleur` → « Veilleur » (cercle de points) |
| `FORMATS` | `fondateur` 45 · `ordinaire` 25 · `court` 15 · `court_sujet` 15 · `minimal` 10 · `grand` 45 · `eclair` 10 |
| `TEMPS` | 1 Ouverture · 2 Mercis · 3 Bilan (ou « Les nouvelles ») · 4 Défi · 5 Sujets (ou « La saison ») · 6 Engagements · 7 Clôture |
| `CINQ_PAS` | 1 Les faits (1 min) · 2 Les besoins (2) · 3 Les idées (2) · 4 Le choix (2) · 5 L'essai (1) |
| `ETAPES` | `amorcage` → « Amorçage » · `regime` → « Régime » · `retournee` → « Tablette retournée » · `cahier` → « Cahier » · `memoire` → « Mémoire » |
| `FAMILLES_ENGAGEMENT` | `moi` → « pour moi » · `nous` → « pour nous » |
| `TYPES` | `RI` routine individuelle · `CC` contribution au collectif · `PS` prosocial · `RT` rituel · `RG` régulation |
| `PICTOS` (plan de route) | `patere`, `chaussures`, `doigt`, `cartable`, `dents`, `lit`, `pyjama`, `livre`, `assiette`, `gouter`, `cahier`, `minuteur` |
| `TROIS_PHRASES` | « Il s'est passé… » · « Ça m'a fait… » · « J'aurais besoin de… » |
| `PHRASES_CLES` | « Le conseil est ouvert. » · « Merci de l'avoir dit. » · « Mets-le à la Boîte. » · « C'est quand, exactement ? » · « Tu es sûr de ton seuil ? » · « Ça tient toujours ? » · « Le conseil est levé. » |

### 9.13 Familles d'exemple pour l'aperçu de la Roue (`FAMILLES_EXEMPLES`)

Lecture seule, dans le coin des adultes. `rolesDeLaSemaine` est appelé pour quatre crans successifs.

| Famille | Membres, dans l'ordre de leur Roue | Effectif | Ce que l'aperçu montre |
|---|---|---|---|
| Élodie Garnier et Tom | Élodie (36), Tom (9) | 2 | deux paires, Présidence + Hôte et Temps + Scribe, échangées chaque semaine ; pas de Guetteur secret |
| Les Benali-Rousseau sans Thomas | Noé, Inès, Samia | 3 | Présidence, Temps + Hôte, Scribe : c'est ce que donne la Roue un dimanche où Thomas est absent |
| Les Petit-Diallo, semaine creuse | Karim (44), Ilyès (10), Sophie (40) | 3 | « petit conseil » du lundi : Présidence, Temps + Hôte, Scribe |
| Les Petit-Diallo, semaine pleine | Jules (12), Emma (8), Karim, Ilyès, Sophie | 5 | cinq rôles, avec Veilleur ; Emma, réglée sur « toujours », échange son rôle avec l'Hôte de la semaine chaque fois que la Roue ne lui donne ni le Temps ni l'Hôte |
| Les Lefèvre | Léna (12), Malo (9), Zoé (6), Aurélie (38), David (42) | 5 | Zoé, réglée sur « garanti » : jamais deux semaines de suite sans rôle à gestes ; Malo préside une semaine sur cinq |

## 10. Ce qui est simulé

Chaque simulation porte à l'écran la mention « simulé dans ce démonstrateur », en `encre-douce`, 14 px. Rien ne déclenche le micro, l'appareil photo, l'impression ni une fenêtre du navigateur.

| Dans le produit | Dans le démonstrateur |
|---|---|
| **Mémo vocal** : dépôt à la voix, merci dicté, dictée du Scribe | Le bouton « Parler » montre une onde pendant deux secondes puis le texte. En Récit, le texte est celui de la chronique ; en Libre, une zone de saisie s'ouvre (« Écris ce que tu aurais dit »). Aucun son n'est capté ni joué. |
| **Dessin** dans la Boîte, illustration du merci par le Scribe | En Récit : trois vignettes SVG toutes faites (les Lego côté d'Inès, la fusée de Noé, la lampe de poche dans la cabane). En Libre : une ardoise au doigt, dont le tracé n'est gardé que le temps de la séance. |
| **Photos** des membres, de la page d'acquis, de la page du cahier | Les membres sont des marques (disque et emblème) ; l'option dit « chacun touche sa propre photo », le démonstrateur dit « sa marque ». Les photos du Grand Livre sont des cadres dessinés ; le cahier est une page lignée dessinée. |
| **Gong, sablier sonore** | Aucun son. Le gong dessiné frémit une fois ; le sablier est muet. |
| **Sabliers et minutages** | Temps réel en mode Libre, avec l'interrupteur « Sabliers accélérés » (× 20 : une minute dure trois secondes). Figés en mode Récit, où l'heure est celle du pas. L'horloge du conseil part de l'heure réglée (18 h), jamais de l'horloge du système. |
| **Minuteur d'écran** de l'accord | Un dialogue demande « Combien de minutes en vrai ? » ; le moteur calcule dépassement et dette (`ecran_session`). |
| **Tableau de liège et post-it à QR code** | Un dessin du panneau à quatre zones (Boîte, À l'essai, Adopté, Classé) dans le coin des adultes, rempli d'après l'état ; aucun scan. |
| **Impression** : charte pour le frigo, insignes en carton, cartes de l'Inventaire, Grand Livre imprimé | Un aperçu à l'écran (planche à découper, couverture du livre). « Commander » enregistre seulement `effacement.livreCommande`. |
| **Notification** hebdomadaire aux adultes | Un aperçu d'écran de téléphone dans le coin des adultes, et, au pas 13 du récit, un billet « Notification (simulée) : Conseil demain, 3 sujets ». |
| **Synchronisation** entre la tablette de la cuisine et les téléphones | Un seul état, dans la page. La version téléphone est la même page à 390 px. |
| **Identité** : qui touche l'écran | Le sélecteur « Qui agit ? ». Le code des adultes est `1234`, affiché. |
| **Calendrier** | La date est celle de la régie ; « Jour suivant » et « Semaine suivante » la font avancer. Le calendrier scolaire se réduit aux vacances déclarées. |
| **Aléa** : Roue, Guetteurs, Défi au chapeau | Générateur à graine fixe : le récit rejoue toujours les mêmes tirages ; en Libre, les tirages suivent la graine et le compteur `tirages`. |
| **Luminosité** (carte « Aux chandelles ») | Un voile sombre sur la page. |
| **Persistance** | Aucune requise ; « Réinitialiser » ramène à l'état de fin de J0 (pas 6). |
| **Les autres familles** | Aperçu de la Roue et tests du moteur seulement (sections 1 et 9.13). |

## 11. Critères d'acceptation

Chaque ligne se vérifie en regardant l'écran ou en lançant `node --test tests/`. « Récit n » : après avoir atteint le pas n par « Suivant » **et** par « Aller à… » quand le pas y figure.

### 11.1 Moteur (tests)

1. `plancherSeuil` : 7 → 4 ; 4 → 2 ; 3 → 2 ; 1 → 1. `verdictRepere` : 6 encoches, seuil 6 → tenu ; 6, seuil 7 → à moitié ; 3, seuil 7 → pas tenu ; 3, seuil 3 → tenu ; 2, seuil 3 → à moitié ; 1, seuil 3 → pas tenu.
2. « Pas eu l'occasion » sur 4 occasions, seuil 3 → 3 occasions, seuil 2 ; sur 2 occasions, seuil 1 → 1 occasion, seuil 1.
3. `rolesDeLaSemaine` : à quatre, crans 0 à 3 → Présidence Thomas, Noé, Inès, Samia ; Noé a le Temps ou l'Hôte une semaine sur deux. À cinq : cinq rôles distincts, dont le Veilleur. À trois : Présidence, Temps + Hôte, Scribe. À deux : Présidence + Hôte et Temps + Scribe, échangés au cran suivant. Un absent : la Roue est lue sur les présents.
4. `guetteursTires` : personne ne se guette soi-même ; à quatre, aucun couple de la semaine précédente n'est repris ; même graine, même tirage.
5. `minutage` : sommes 25, 15, 15, 10, 45, 45, 10 pour ordinaire, court, court à sujet, minimal, Grand Conseil, fondateur, éclair ; cinq pas = 8.
6. `etatAuPas(6)` est égal à l'état initial de la section 3 ; `etatAuPas(20)`, `(23)`, `(28)`, `(33)` et `(35)` portent les valeurs des sections 7.2 et 8, champ par champ.
7. Refus : marque d'un jour passé (R1) ; marque pour un autre (R2) ; quatrième sujet (R5) ; sujet qui touche quelqu'un sans lui en avoir parlé, après l'adoption de `r4` seulement (R6) ; clôture sans sortie après un « pas tenu » (R10) ; treizième règle (R11) ; second engagement avant le conseil de la semaine 4 (R13) ; engagement prosocial compté (R15). Un refus ne change pas l'état.
8. Verdict : le moteur accepte un verdict différent du repère (6 encoches, seuil 6, verdict « à moitié ») et l'archive tel quel.
9. Acquis : proposé au quatrième « tenu », jamais avant ; un « à moitié » intercalé ne remet pas `tenus` à zéro (Noé : acquis au conseil n° 5) ; une reformulation le remet à zéro (Thomas).
10. Accord écrans : session de 55 min pour 45 → dette 10, session suivante permise 35 ; deux dépassements dans la semaine → accord « en révision », cadre de 30 min ; la dette d'un enfant ne touche pas l'autre.
11. Fantaisie due aux conseils n° 4, 9, 14 et 18 de la chronique, jamais à un conseil minimal ni à un Grand Conseil.
12. Chronique : après la semaine 26, 22 conseils tenus dont 2 minimaux, 2 dimanches en vacances, 2 sautés ; `tenus` = 3 pour chaque engagement actif ; 4 acquis ; Inventaire 13, 14, 5, 4.
13. Aucune fonction du moteur ne lit l'horloge ni `Math.random` ; `rejouer(journal)` redonne l'état.

### 11.2 Récit et régie

14. La régie affiche « n / 35 », la date du pas, la légende (deux phrases au plus) et la réplique ; « Précédent » revient exactement à l'état d'avant.
15. Récit 6 : Table avec Thomas 1 encoche sur 7 cases (seuil 6), Samia 0 sur 4 (seuil 3), Inès 1 sur 7 (seuil 7), Noé 0 sur 4 (seuil 3) ; Défi 1 sur 5 ; « Boîte vide » ; « Conseil dans 7 jours ».
16. Récit 8 : un cercle vide dans la ligne de Samia, case du lundi. Récit 10 : la case du mercredi d'Inès est vide, et la ligne « Ce soir à table : le point de trois minutes » est visible.
17. Récit 11 : le billet « Une encoche, c'est quand c'est fait. » s'affiche ; la ligne d'Inès compte 4 encoches, pas 5.
18. Récit 12 : le voile de la Pause montre « Camembert ! », les deux coins, les trois phrases ; après fermeture, « Boîte : 2 sujets ».
19. Récit 13 : « Défi tenu » sans aucune animation ; « 3 sujets » ; « Conseil demain » ; billet de notification simulée.
20. Récit 14 à 20 : le chapelet avance d'une perle par pas ; l'heure affichée est 18 h 00, 18 h 01, 18 h 05, 18 h 10, 18 h 13, 18 h 21, 18 h 24 ; le conseil est levé à 18 h 26.
21. Récit 16 : la ligne d'Inès montre 6 encoches et « seuil 7 » ; le point de repère est sous « À moitié » ; la carte « Déplacer » est choisie. Récit 20 : sa nouvelle ligne a 6 cases, sans mercredi, « seuil 5 ».
22. Récit 18 : la règle de la planche apparaît dans la Charte, « À l'essai — revue au conseil du 24 janvier », avec trois pouces levés et un à plat.
23. Récit 21 : le pupitre porte le texte mot à mot et « Copilote : Thomas ». Récit 28 : le pupitre ne porte plus que des titres. Récit 29 : une seule page, « La tablette est retournée. Bon conseil. »
24. Récit 23 : page d'acquis « Le manteau de Noé » ; la place de Noé ne montre plus le manteau mais les couverts. Aucune mention de série, de record ni de jours consécutifs, nulle part.
25. Récit 25 : bandeau « Conseil minimal : Noé a quitté la table. » ; le chapelet a quatre perles ; la Boîte garde ses 3 sujets.
26. Récit 31 : rien, dans aucun écran, ne trace le geste d'Inès. Récit 32 : le merci de Noé est sur la page du conseil n° 20 ; aucun compte de mercis par personne n'existe.
27. Récit 33 : le sommaire du Grand Livre porte « 22 conseils tenus, dont 2 minimaux · 2 dimanches en vacances · 2 dimanches sautés » ; la Table ne montre d'encoches que pour Noé.
28. Récit 35 : la Table est remplacée par la couverture du Grand Livre ; « Commandé. » s'affiche ; 36 pages au sommaire.
29. « Réinitialiser » ramène à l'état du pas 6, en mode Libre.

### 11.3 Mode Libre

30. Toucher une place ouvre le volet de ce membre ; « Fait » ajoute une entaille dans la case du jour et nulle part ailleurs ; « Pas eu l'occasion » hachure la case et affiche le nouveau seuil.
31. « Jour suivant » déplace le cerne du jour et décrémente « Conseil dans N jours » ; le samedi affiche « Conseil demain », le dimanche « Conseil ce soir, 18 h » et le bouton « Ouvrir le conseil ».
32. Un dépôt complet (type, support, texte) ajoute un papier plié et incrémente « N sujets » ; un merci n'incrémente rien de visible.
33. Un conseil ordinaire se tient d'un bout à l'autre au doigt : ouverture, quatre mercis, quatre verdicts, Défi, un problème en cinq pas jusqu'à la règle à l'essai, engagements, Défi tiré, Guetteurs tirés, quatre signatures, temps doux. À la clôture : une page de plus au Grand Livre, les rôles ont tourné d'un cran, les lignes sont neuves.
34. Après un « pas tenu », « Le conseil est levé. » reste refusé tant qu'aucune sortie n'est choisie ; après un « à moitié », « Garder tel quel » est offert.
35. « Quelqu'un quitte la table » fait passer le conseil en minimal à tout moment avant le temps 5.
36. Le sablier d'une minute s'écoule (trois secondes en accéléré), le gong frémit, « Retourner le sablier » le relance ; l'horloge du conseil avance.
37. Le rabat du Guetteur montre un prénom différent pour chaque membre et se referme seul.
38. Dans le coin des adultes : marquer Thomas absent le dimanche donne des rôles à trois (Temps et Hôte réunis) ; passer à l'étape « Cahier » retire phrases et Défi de la Table ; revenir en arrière les rend.
39. La pesée affiche pour Inès et Noé : 10 et 7 minutes par jour, 70 et 49 par semaine, et « raison manquante » tant qu'aucun article des âges ne couvre la différence.

### 11.4 Présentation

40. À 1180 × 820, la Table et le mode Conseil tiennent sans défilement au-dessus de la régie ; à 390 × 844, tout se lit en une colonne, sans défilement horizontal.
41. Le mode Conseil est sombre (`nuit`), tout le reste clair (`papier`) ; le texte du Président fait au moins 24 px ; toute cible fait au moins 44 px.
42. Aucune étoile, aucun trophée, aucun pourcentage, aucun total par personne, aucune couleur verte ou rouge pour un résultat ; les trois verdicts se distinguent par leur forme, en `encre`.
43. Les quatre marques (dé, fougère, plume, fusée) et les cinq insignes sont des SVG en ligne ; aucune image externe ; les polices ont leurs replis.
44. Avec `prefers-reduced-motion`, la flamme et le sable sont fixes et le sablier affiche un décompte en chiffres.
45. Tout texte est en français, avec espaces insécables devant « : ; ? ! » et guillemets français ; les messages sont ceux des sections 4.5, 5 et 9, au mot près.
46. Chaque simulation porte la mention « simulé dans ce démonstrateur » ; aucun appel à `alert`, `confirm`, `prompt`, `print`, `open`, au micro ni à la caméra.
47. La page s'ouvre par double-clic sur `index.html`, sans serveur ni compilation ; `node --test tests/` passe.
