---
type: conception
titre: Option 2 — Le Monde commun — dossier de réalisation
cree_le: 2026-12-24
statut: 🟡 BROUILLON — à valider
tags: [conception, realisation, demonstrateur, option, monde-commun, phase-2]
---

# Option 2 — Le Monde commun : dossier de réalisation

> 🟡 BROUILLON — à valider. Dossier de construction du démonstrateur de
> [[option-2-monde-commun]], pour un constructeur qui n'a lu que ce dossier,
> le document de l'option et `demos/README.md`. Les familles sont
> **fictives** ([[personas]]). Tous les chiffres du récit ont été rejoués
> par script ; les valeurs données ici pour les mois 1 à 12, que le récit ne
> fixe pas, sont des **compléments de démonstration**, cohérents avec les
> règles, et non des résultats.

## 1. Périmètre du démonstrateur

**Ce qu'il montre.** La Vallée des Lefèvre, du dimanche 10 janvier 2027
(J0) au lundi 10 janvier 2028, sur une tablette en paysage :

- les **sept écrans** du § 3.13 de l'option (Vallée, Cueillette, Chantier,
  Carnet d'habitant, Veillée, Journal et Album, Atelier), tous branchés sur
  le moteur de règles ;
- la **carte illustrée en SVG**, qui se transforme : tas qui montent,
  échafaudage, ouvrages signés, zones qui s'ouvrent, arbres, cairns,
  fleurs, empreintes, lanternes, animaux, saisons, brume, vue de nuit ;
- la **saisie par pictogrammes**, utilisable sans savoir lire : visage,
  puis pictogramme ; chaque élément « parle » à l'appui long ;
- la **Veillée guidée** en sept étapes et sa version express, jouables de
  bout en bout en mode Libre ;
- le **mode Récit** en 30 pas (§ 7) et le **mode Libre** ;
- les **cinq grains** de l'effacement (geste, jour, semaine, saison,
  éteint), avec ce qui disparaît de l'interface à chacun.

**Famille secondaire.** Les Benali-Rousseau sont **jouables en mode Libre
seulement**, à partir de leur état J0 (§ 9.11) : mêmes écrans, autre jeu de
données, aucun récit. C'est le dernier lot : il ne se construit qu'une fois
tous les critères du § 11 passés pour les Lefèvre. Le changement de famille
se fait dans l'Atelier (encart « Démonstrateur »), pas dans la régie.

**Ce qu'il laisse de côté.** L'enregistrement de la voix (simulé par du
texte), le dessin de la marque au doigt (les marques sont fournies), la
photo, l'impression réelle, le tableau physique à QR codes (montré, § 10),
l'ajout ou le retrait d'un habitant permanent, la création d'un ouvrage ou
d'un pictogramme libres, les réglages propres aux trois autres familles
(semaines pleines des Petit-Diallo, pousse à étapes d'Emma), toute
synchronisation entre appareils. Il n'y a aucune notification à simuler :
l'option n'en a pas.

**Année de référence.** 2027. J0 est le dimanche 10 janvier 2027 ; la
semaine 1 court du lundi 11 au dimanche 17 janvier ; la semaine *n* commence
le lundi `2027-01-11 + 7 × (n − 1)`.

## 2. Décisions d'arbitrage

Chaque ligne tranche un point que le document de l'option laissait ouvert.
« Doc » renvoie à une retouche du document (son § 12).

### 2.1 Bûches, plafond, toutes mains

| # | Question | Décision | Raison |
|---|---|---|---|
| D1 | Bornes des tailles | 1 = jusqu'à 5 min ; 2 = plus de 5 et jusqu'à 15 ; 3 = plus de 15 (doc) | le catalogue et le récit comptent 1 pour 5 min |
| D2 | Valeur d'un pictogramme | la valeur du catalogue, jamais la durée réelle | saisie en une touche, pas de chronomètre |
| D3 | Âges du catalogue | indicatifs : ils ordonnent les suggestions, ne bloquent rien | Zoé, 6 ans, vide le lave-vaisselle (7+) avec sa mère |
| D4 | Qui saisit | le moteur ne connaît que **qui a fait** ; l'auteur de la saisie n'est pas enregistré | parole d'habitant, aucun compte à ouvrir |
| D5 | Ordre de calcul d'un coup de main | plafond → valeur de base → petites mains → +1 à plusieurs → tas → toutes mains → savoir-faire ★ → Journal | un seul ordre, testable |
| D6 | Coup de main à plusieurs et plafond | il compte pour chaque participant qui a moins de 3 coups comptés ; les autres sont « bras pleins » pour ce geste | « cela compte dans le plafond de la personne vue » |
| D7 | +1 à plusieurs | une fois, si **au moins deux** participants sont comptés | un habitant aux bras pleins ne doit pas continuer d'apporter du bois en se joignant |
| D8 | Tous les participants ont les bras pleins | 0 bûche, le geste entre au Journal | § 3.5 |
| D9 | Petites mains | un seul participant, âgé de moins de 8 ans à la date du geste : +1, plafonné à 3 ; jamais cumulé avec le +1 ; pas sur « J'ai vu que… » (doc) ni sur une brassée | Zoé seule : 2 ; Zoé avec sa mère : 2 + 1 ; Noé : 1 pour un « petit » |
| D10 | « J'ai vu que… » | c'est un coup de main sans pictogramme : il entre dans le plafond, peut être fait à plusieurs (+1), laisse **toujours** une empreinte, même bras pleins | « même valeur qu'un autre coup de main » |
| D11 | Affichage « bras pleins » | dès le troisième coup compté, le médaillon porte les bras chargés et la phrase est dite une fois ; elle est redite à chaque geste suivant | Zoé (4ᵉ geste) et Inès (« affiché avant 18 h ») |
| D12 | Toutes mains : quand | dès que la condition est vraie, une fois par jour ; un soleil se lève sur la carte jusqu'au lendemain | vendredi, le soleil suit le geste de Léna |
| D13 | Toutes mains : qui compte | les habitants (pas les invités) non absents ce jour-là ; il en faut au moins deux ; un geste « bras pleins » ou un « J'ai vu que… » compte, un geste de récolte de mémoire non | « chaque habitant présent » |
| D14 | Changement de présence | une absence **régulière** vaut à partir du lendemain ; une absence **du jour** vaut tout de suite | samedi 16 : pas de soleil rétroactif, total 79 |
| D15 | Besoin du jour déjà pris | il reste touchable (la table se met deux fois par jour) ; il est coché et pâli jusqu'au lendemain | « personne n'y est affecté » |

### 2.2 Braises, fleurs, gouttes, pierres

| # | Question | Décision | Raison |
|---|---|---|---|
| D16 | Plafond de braises | 3 par jour hors Veillée ; un moment qui dépasse est **tronqué** (2 demandées, 1 restante : 1) | plafond simple, rien de refusé |
| D17 | Qui doit être là | parole d'habitant : le moteur ne vérifie rien ; la règle dite est « à deux au moins, et pour un repas tous les présents » | samedi, la soupe à quatre compte |
| D18 | Feu plein | le Feu garde 20 braises ; chaque braise en trop devient **une** lanterne ; les 3 braises de la Veillée débordent de même | « les braises au-delà de 20 » |
| D19 | Lanternes sur la carte | compteur sans limite, 40 emplacements dessinés au plus | 212 lanternes en un an ne tiennent pas sur une carte |
| D20 | Fleur | un donneur, un receveur, différents ; 2 offertes par donneur et par jour, la troisième est refusée avec une phrase ; un absent ou un invité peut en recevoir | plafond du § 3.1 |
| D21 | Fleur d'un témoin | même geste : le donneur est le témoin | « ou par un témoin » |
| D22 | Goutte | 1 par habitant et par jour, sur sa propre pousse, pas de rattrapage ; le compteur s'arrête au seuil | « borné à 15 » |
| D23 | « Pas encore » | le seuil passe de 15 à 20, puis 25… ; la question revient à la première Veillée où le seuil est atteint | Zoé : 15 le 31 janvier, 20 le 7 février |
| D24 | Après « oui » | arbre planté, pousse retirée ; l'habitant peut en choisir une autre, ou aucune | Léna n'a plus de pousse au mois 6 |
| D25 | Changer d'habitude | à la Veillée seulement ; les gouttes repartent de 0 | David, « ranger l'établi » |
| D26 | Suggestions d'habitude | les trois habitudes du catalogue dont l'âge minimal est le plus proche de l'âge, à égalité dans l'ordre du catalogue ; adultes : les trois lignes (P) | Zoé : dents, gourde, pyjama |
| D27 | Réparation | 1 pierre par jour **pour toute la Vallée**, deux habitants différents ; une seconde réparation le même jour entre au Journal sans pierre | « une fois par jour au plus » |
| D28 | Accord tenu | déclaratif : « tenu par tous » (2 pierres) ou « pas cette semaine » (1) | pouces levés |
| D29 | Deux semaines de suite | on compte les Veillées **tenues** ; au deuxième « pas cette semaine » d'affilée, l'accord doit être réécrit avant de clore l'étape ; il vaut 1 pierre ce soir-là ; le compteur repart de 0 | § 3.5 |
| D30 | Nombre d'accords | 3 à 5 ; proposition et retrait à l'étape 4 | § 3.5 |

### 2.3 Chantier, vote, signature

| # | Question | Décision | Raison |
|---|---|---|---|
| D31 | Effectif | somme des quotités des habitants (1, ou 0,5 à mi-temps), arrondie à l'entier supérieur ; les invités comptent 0 | Petit-Diallo : 3 + 2 × 0,5 = 4 |
| D32 | Coût | fixé au vote : bûches = taux × effectif ; ne change plus ensuite | pas de cible mouvante |
| D33 | Paiement | à la Veillée seulement (étape 5), si les trois matières suffisent ; une inauguration par Veillée ; le surplus reste | § 3.3 |
| D34 | État du chantier hors Veillée | « en cours », « il manque du temps ensemble » (bois et pierres complets, braises non), « prêt à inaugurer » | § 3.5, rituels |
| D35 | Premier chantier | les trois petits ouvrages « toutes saisons » | J0 : ruche, banc, cabane à livres |
| D36 | Propositions de l'application | parmi les ouvrages non bâtis **de la saison** : le premier petit, le premier ouvrage, le grand de la saison (si aucun grand n'a été ouvert cette saison) ; on complète à trois dans l'ordre du catalogue | reproduit tous les votes du récit |
| D37 | Ouvrage ajouté | un par habitant, pris dans tout le catalogue, hors saison compris (doc) ; pas d'ouvrage inventé dans le démonstrateur | le kiosque de Léna en janvier |
| D38 | Vote | un habitant présent, une voix ; abstention permise ; majorité relative ; égalité : le Gardien choisit parmi les ex æquo ; aucune voix : pas de chantier | § 3.2 |
| D39 | Un grand par saison | on ne peut **ouvrir** qu'un grand chantier par saison ; inachevé, il passe la saison | le refuge finit au printemps |
| D40 | Chaque ouvrage | se bâtit une seule fois | douze ouvrages, une année |
| D41 | Choix à signer | 3 : emplacement, forme, nom ; 5 : + couleur, détail ; 7 : + plantation, enseigne ; le nom est toujours le dernier | « emplacement, forme, couleur, détail, nom… » |
| D42 | Tour de signature | ordre des naissances, du plus jeune au plus âgé, sans les invités ; les choix sont **attribués** à l'inauguration, dans l'ordre des types | ruche : Zoé, Malo, Léna ; pont : Aurélie… Léna |
| D43 | Absent ou refus | son choix reste « en attente » et se signe plus tard depuis le cartel de l'ouvrage ; forme, couleur et détail prennent la valeur par défaut, le nom affiche « sans nom » ; sans emplacement, l'ouvrage attend à côté du Chantier | « Un absent garde son tour » ; le pont sans nom |
| D44 | Ouverture d'une zone | à l'inauguration du premier pont (rive d'en face) et du premier grand ouvrage (colline) ; le suivant dans le tour la nomme ; l'ouvrage qui ouvre la zone peut y être posé | § 4.2 |
| D45 | Fête d'inauguration | prise à tour de rôle dans la liste de la taille (grand ouvrage : liste des fêtes de saison) | « choisis à l'installation » |
| D46 | Gardien | même ordre que le tour ; il passe la main à la clôture de la Veillée ; une Veillée sautée ne fait pas tourner | Zoé, puis Malo |
| D47 | Chantier réel | à partir du grain de la saison, le chantier voté devient réel et gratuit ; inauguré, il est dessiné sur la carte et compte parmi les ouvrages (doc) | « neuf ouvrages » au mois 12 |

### 2.4 Traces

| # | Question | Décision | Raison |
|---|---|---|---|
| D48 | « Visage » | un médaillon rond à la couleur de ruban de l'habitant, portant sa marque ; ni photo ni personnage | « ni avatar ni créature » ; aucun fichier binaire |
| D49 | Grille ★ | douze savoir-faire dans le démonstrateur : les cinq du catalogue et sept ajoutés (§ 9.1) | 23 cairns au mois 12 |
| D50 | État initial de la grille | réglé à l'installation : ce qu'un habitant sait déjà est « tout seul », **sans cairn** | David étend le linge mardi sans cairn |
| D51 | ★ fait à plusieurs | si l'un des participants sait déjà : les autres passent à « avec quelqu'un », montré par lui ; si personne ne sait : le premier visage touché a le cairn, les autres « avec quelqu'un », montré par lui | Léna et David vendredi ; Léna et Malo le 10 avril |
| D52 | ★ fait seul | passage à « tout seul » et cairn, portant le « montré par » déjà noté au carnet | Malo, en juin |
| D53 | Cairn hors grain du geste | par le Carnet (geste « première fois »), jusqu'à la semaine 35 ; ensuite par la page du mois | il n'y a plus de pictogrammes à partir de la semaine 9 |
| D54 | Pose du cairn | là où l'on touche, sur terre ouverte, hors de l'eau ; sinon posé d'office près du Feu et déplaçable | « il le pose où il veut » |
| D55 | Écoute à la Veillée | les cinq plus anciennes empreintes et les trois plus anciennes fleurs non encore écoutées ; les autres restent écoutables sur la carte | « cinq au plus », « deux ou trois » |
| D56 | Déblocages (5 arbres, 20 fleurs, 10 lanternes, 10 cairns) | acquis une fois pour toutes | rien ne se perd |

### 2.5 Temps, Veillée, cartes, effacement

| # | Question | Décision | Raison |
|---|---|---|---|
| D57 | Semaine | du lundi au dimanche ; une Veillée par semaine au plus ; elle peut se tenir un autre jour que le jour réglé | « jour de la Veillée » est un réglage |
| D58 | Veillée sautée | rien n'est perdu ; accords non examinés, compteurs inchangés ; la carte et le Gardien restent | S3 |
| D59 | Récolte de mémoire | étape 2 ; trois gestes par habitant et par Veillée ; hors plafond du jour ; valeurs ordinaires (petites mains, +1) ; pas de toutes mains ; au grain du jour : trois brassées de 2 ; ensuite : plus de récolte | 15 gestes, 22 bûches le 7 mars |
| D60 | Veillée express | étapes 1, 4 et 5, puis clôture ; la carte en cours reste | § 3.3 |
| D61 | Carte : paquet | on tire parmi les cartes ni réussies ni en cours ; une carte non réussie retourne au paquet ; une carte liée aux besoins du jour ne se tire plus après la semaine 8 ; plus de carte après la semaine 35 | vingt cartes, trente-cinq semaines |
| D62 | Carte : bilan | déclaratif, à l'étape 7 suivante ; réussie : l'animal s'installe | parole d'habitant |
| D63 | Brume | active si la date courante est au moins 3 jours après la dernière saisie (doc) ; une saisie est toute ligne du Journal ; pas de brume en pause ni à partir du grain de la semaine | « au troisième jour » |
| D64 | Pause | gèle toute saisie ; le calendrier des grains ne se décale pas | vacances |
| D65 | Invité | médaillon gris « invité », valable le jour même ; ses coups de main comptent (plafond 3) ; ni toutes mains, ni vote, ni tour, ni pousse | S9 |
| D66 | Passage de grain | proposé à la Veillée qui clôt les semaines 8, 17, 35 et 52 (ou à la première Veillée tenue ensuite) ; accepté, il vaut **dès le lendemain** ; un seul report de quatre semaines par passage ; les passages suivants gardent leur date | § 3.16 |
| D67 | Grain du jour | une brassée par habitant et par jour (2 bûches) ; toutes mains maintenu ; « J'ai vu que… » : empreinte, et brassée du jour pour ceux qui ne l'ont pas | § 3.16 |
| D68 | Grain de la semaine | une réponse commune, 6, 9 ou 12 × effectif ; plus de toutes mains ni de brume ; fleurs, braises, pierres, « J'ai vu que… » (sans bûche) restent saisissables, mêmes plafonds ; gouttes déclarées à l'étape 6 (0 à 7) | « on s'accorde sur bonne : 45 » |
| D69 | Grain de la saison | plus aucune matière ; une page par mois (texte, premières fois) ; le chantier est réel | § 3.16 |
| D70 | Éteint | seul l'Album reste, en lecture | S11 |
| D71 | Saisons | changement les 21 mars, 21 juin, 21 septembre, 21 décembre ; la Fête et la Page de saison ont lieu à la première Veillée à partir de cette date | Fête d'hiver le dimanche 21 mars |
| D72 | Annulation | « Retirer » sur une ligne de la semaine en cours ; la journée est **recomptée** en entier (plafonds, soleil) et les tas ajustés, sans descendre sous 0 | S4 |
| D73 | Sablier | outil toujours disponible, 30 minutes (30 secondes dans le démonstrateur), sonne une fois, ne produit rien | S10 |
| D74 | Appui long | 500 ms ; doublé d'un mode « oreille » où un simple toucher fait parler ; la voix est une bulle de texte | accessibilité, pas de synthèse vocale |
| D75 | Chiffres à l'écran | les tas, le chantier et les gouttes portent des chiffres ; aucun total par personne n'est calculé, stocké ni affiché | « aucun total par personne, affiché ou caché » |

## 3. Modèle de données

Un seul objet `etat`, sérialisable en JSON, jamais modifié en place : le
moteur rend un nouvel état. Les identifiants sont des chaînes courtes sans
accent ; les dates sont au format ISO `AAAA-MM-JJ`. **Aucun champ ne
contient de total par personne** : ce qui se compte par habitant (plafond du
jour, fleurs du jour, goutte du jour) se **dérive** des lignes du Journal du
jour et n'est jamais cumulé.

```js
etat = {
  version: 1,
  famille: { id, nom, installeLe, lundi1 },     // lundi1 = lundi de la semaine 1
  date: "2027-01-10",                           // date simulée courante
  habitants: [{
    id, prenom, naissance,                      // l'âge se calcule à la date du geste
    adulte: false,                              // affiche les lignes (P)
    ruban: "#E0A526", marque: "spirale",        // couleur et signe (§ 6.5)
    quotite: 1,                                 // 1, ou 0.5 à mi-temps (coût des ouvrages)
    invite: false, inviteLe: null               // un invité ne vaut que le jour inviteLe
  }],
  reglages: {
    besoins: [{ id, geste, moment }],           // 6 à 10 ; moment : "matin" | "soir" | null
    jourVeillee: 7, heureVeillee: "18:30",      // 1 = lundi … 7 = dimanche
    plafondCoups: 3, bonusPlusieurs: 1, agePetitesMains: 8,
    brume: true, brumeJours: 3,
    fetes: { petit: [ids], ouvrage: [ids], saison: [ids] },
    rangFete: { petit: 0, ouvrage: 0, saison: 0 }   // prochaine fête de chaque liste
  },
  presence: {
    reguliere: [{ habitant, jour, depuis }],    // absent chaque « jour » (1…7) à partir de « depuis »
    ponctuelle: [{ habitant, date }],           // absent ce jour-là
    pause: false
  },
  charte: [{ id, modele, texte, consequence, version: 1, nonTenuDeSuite: 0, aReecrire: false }],
  matieres: { buches: 0, pierres: 0, braises: 3, lanternes: 0 },
  chantier: {                                   // null s'il n'y en a pas
    ouvrage: "ruche", ouvertLe, reel: false,
    cout: { buches: 50, pierres: 3, braises: 3 },   // null si reel
    etapes: []                                  // chantier réel : [{ texte, fait }]
  },
  ouvrages: [{                                  // ouvrages inaugurés, dans l'ordre
    id: "o1", ouvrage: "ruche", inaugureLe, fete: "crepes", reel: false,
    signatures: [{ choix: "emplacement", habitant: "zoe", valeur: "P2", signeLe }]  // valeur null = en attente
  }],
  zones: { rive:    { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null },
           colline: { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null } },
  tour: { ordre: [ids], prochain: 0 },          // index dans « ordre »
  gardien: "zoe",
  pousses: { zoe: { habitude, libelle: null, gouttes: 0, seuil: 15, depuis } },   // valeur null : pas de pousse
  arbres: [{ id, habitant, habitude, libelle, planteLe, essence, place }],        // place : rang au Verger, à partir de 0
  savoirs: { lena: { gouter: { etat: "seul", montrePar: [], depuis: null } } },   // absent = « pas encore » ; etat : "avec" | "seul"
  cairns: [{ id, habitant, savoir, libelle, date, montrePar: [], x, y }],         // x, y null tant qu'il n'est pas posé
  empreintes: [{ id, habitants: [], date, taille, voix, ecoutee: false, journal }],
  fleurs: [{ id, de, a, date, voix, ecoutee: false, journal }],
  carte: { enCours: null, tireeLe: null, refusUtilise: false, reussies: [] },
  animaux: [{ carte, installeLe }],
  deblocages: { vergerBanc: false, preFleuri: false, sentierEclaire: false, sentierPremieresFois: false },
  veillee: {
    tenues: 0, derniere: "2027-01-10",          // l'installation vaut première Veillée (non comptée dans « tenues »)
    enCours: null                               // ou { express, feu, accordsVus: [ids], paye, vote, recolte: { id: n } }
  },
  grain: {
    passages: [                                 // « fait » = date d'effet, null tant que non décidé
      { vers: "jour",    semaine: 9,  reports: 0, fait: null },
      { vers: "semaine", semaine: 18, reports: 0, fait: null },
      { vers: "saison",  semaine: 36, reports: 0, fait: null },
      { vers: "eteint",  semaine: 53, reports: 0, fait: null } ]
  },
  pages: [{ saison, annee, date }],             // Pages de saison
  pagesMois: [{ mois, texte, date }],
  derniereSaisie: "2027-01-10",
  journal: [{                                   // chronique, du plus ancien au plus récent
    id: "j1", date, type,                       // type = nom de l'événement
    donnees: { /* paramètres de l'événement */ },
    gain: { buches: 2, pierres: 0, braises: 0 },
    comptes: ["zoe"],                           // participants comptés dans le plafond
    note: "petites_mains",                      // "a_plusieurs" | "bras_pleins" | "toutes_mains" | "recolte" | null
    annule: false
  }],
  seq: 1                                        // prochain numéro d'identifiant
}
```

**Valeurs dérivées** (fonctions pures, jamais stockées) : `semaine(etat)`,
`saison(date)`, `grain(etat)` (le dernier passage dont `fait ≤ date`, sinon
`"geste"`), `presents(etat)`, `coupsComptes(etat, habitant)` (lignes du jour
où il figure dans `comptes`), `fleursOffertes(etat, habitant)`,
`aBuAujourdhui(etat, habitant)`, `braisesDuJour(etat)`,
`reparationFaite(etat)`, `soleil(etat)` (une ligne `toutes_mains` existe ce
jour), `enBrume(etat)`, `etatChantier(etat)`, `effectif(etat)`.

**État initial des Lefèvre (fin de J0).**

```js
{
  version: 1,
  famille: { id: "lefevre", nom: "Lefèvre", installeLe: "2027-01-10", lundi1: "2027-01-11" },
  date: "2027-01-10",
  habitants: [
    { id: "zoe",     prenom: "Zoé",     naissance: "2020-05-14", adulte: false, ruban: "#E0A526", marque: "spirale",   quotite: 1, invite: false, inviteLe: null },
    { id: "malo",    prenom: "Malo",    naissance: "2017-09-03", adulte: false, ruban: "#B5432E", marque: "eclair",    quotite: 1, invite: false, inviteLe: null },
    { id: "lena",    prenom: "Léna",    naissance: "2014-03-22", adulte: false, ruban: "#75508F", marque: "croissant", quotite: 1, invite: false, inviteLe: null },
    { id: "aurelie", prenom: "Aurélie", naissance: "1988-06-30", adulte: true,  ruban: "#1F7772", marque: "feuille",   quotite: 1, invite: false, inviteLe: null },
    { id: "david",   prenom: "David",   naissance: "1984-11-08", adulte: true,  ruban: "#33507E", marque: "equerre",   quotite: 1, invite: false, inviteLe: null }
  ],
  reglages: {
    besoins: [
      { id: "poules_matin",   geste: "poules",         moment: "matin" },
      { id: "poules_soir",    geste: "poules",         moment: "soir" },
      { id: "table",          geste: "table",          moment: null },
      { id: "debarrasser",    geste: "debarrasser",    moment: null },
      { id: "lave_vaisselle", geste: "lave_vaisselle", moment: null },
      { id: "linge",          geste: "linge",          moment: null },
      { id: "bois",           geste: "bois",           moment: null },
      { id: "compost",        geste: "compost",        moment: null } ],
    jourVeillee: 7, heureVeillee: "18:30",
    plafondCoups: 3, bonusPlusieurs: 1, agePetitesMains: 8,
    brume: true, brumeJours: 3,
    fetes: { petit: ["crepes", "chocolat"], ouvrage: ["film_matelas", "feu_jardin"], saison: ["sortie"] },
    rangFete: { petit: 0, ouvrage: 0, saison: 0 }
  },
  presence: { reguliere: [], ponctuelle: [], pause: false },
  charte: [
    { id: "a1", modele: "at1", texte: "À table, pas d'écran, pour les cinq.", consequence: "l'écran sort de la pièce", version: 1, nonTenuDeSuite: 0, aReecrire: false },
    { id: "a2", modele: "at2", texte: "Quand ça chauffe, on se sépare, puis on répare.", consequence: "la réparation est un acte", version: 1, nonTenuDeSuite: 0, aReecrire: false },
    { id: "a3", modele: "at3", texte: "À 21 h, les téléphones dorment au panier, parents compris.", consequence: "le lendemain, panier à 20 h 30", version: 1, nonTenuDeSuite: 0, aReecrire: false } ],
  matieres: { buches: 0, pierres: 0, braises: 3, lanternes: 0 },
  chantier: { ouvrage: "ruche", ouvertLe: "2027-01-10", reel: false, cout: { buches: 50, pierres: 3, braises: 3 }, etapes: [] },
  ouvrages: [],
  zones: { rive: { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null }, colline: { ouverte: false, nom: null, aNommerPar: null, nommeeLe: null } },
  tour: { ordre: ["zoe", "malo", "lena", "aurelie", "david"], prochain: 0 },
  gardien: "zoe",
  pousses: {
    zoe:     { habitude: "pyjama",   libelle: null, gouttes: 0, seuil: 15, depuis: "2027-01-10" },
    malo:    { habitude: "cartable", libelle: null, gouttes: 0, seuil: 15, depuis: "2027-01-10" },
    lena:    { habitude: "gourde",   libelle: null, gouttes: 0, seuil: 15, depuis: "2027-01-10" },
    aurelie: { habitude: "asseoir",  libelle: null, gouttes: 0, seuil: 15, depuis: "2027-01-10" },
    david:   { habitude: "coucher",  libelle: null, gouttes: 0, seuil: 15, depuis: "2027-01-10" } },
  arbres: [],
  savoirs: {
    zoe: {}, malo: {},
    lena:    { gouter: { etat: "seul", montrePar: [], depuis: null } },
    aurelie: { /* « seul », depuis null, pour les douze ★ sauf "reparer" */ },
    david:   { /* « seul », depuis null, pour les douze ★ sauf "recoudre" et "repasser" */ } },
  cairns: [], empreintes: [], fleurs: [],
  carte: { enCours: null, tireeLe: null, refusUtilise: false, reussies: [] },
  animaux: [],
  deblocages: { vergerBanc: false, preFleuri: false, sentierEclaire: false, sentierPremieresFois: false },
  veillee: { tenues: 0, derniere: "2027-01-10", enCours: null },
  grain: { passages: [
    { vers: "jour", semaine: 9, reports: 0, fait: null }, { vers: "semaine", semaine: 18, reports: 0, fait: null },
    { vers: "saison", semaine: 36, reports: 0, fait: null }, { vers: "eteint", semaine: 53, reports: 0, fait: null } ] },
  pages: [], pagesMois: [],
  derniereSaisie: "2027-01-10",
  journal: [
    { id: "j1", date: "2027-01-10", type: "installation", donnees: { vote: { zoe: "ruche", malo: "ruche", david: "banc", aurelie: "cabane", lena: null } },
      gain: { buches: 0, pierres: 0, braises: 3 }, comptes: [], note: null, annule: false } ],
  seq: 2
}
```

Le vote de J0 (ruche : Zoé et Malo ; banc : David ; cabane à livres :
Aurélie ; Léna s'abstient) et les trois braises de l'installation sont déjà
dans cet état : le démonstrateur s'ouvre **après** eux.

## 4. Règles formalisées

Le moteur (`js/engine.js`) expose un objet global `FQMoteur`, aussi exporté
par `module.exports`. Il ne touche ni au DOM ni à l'horloge.

```js
FQMoteur.creerEtat(donneesFamille)        // → etat (fin de J0)
FQMoteur.appliquer(etat, evenement)       // → { etat, effets }  — fonction pure
FQMoteur.rejouer(donneesFamille, evts)    // → etat, en enchaînant « appliquer »
```

`effets` est la liste de ce que l'interface doit dire ou animer :
`{ type: "gain", matiere, n }`, `{ type: "message", cle, variables }`,
`{ type: "soleil", n }`, `{ type: "lanterne", n }`, `{ type: "cairn", id }`,
`{ type: "arbre", id }`, `{ type: "animal", carte }`, `{ type: "zone", id }`,
`{ type: "deblocage", id }`, `{ type: "refus", cle }`. Un événement refusé
rend l'état **inchangé** et un seul effet `refus`.

### 4.1 Types d'événements

Vocabulaire commun au mode Récit et au mode Libre. Un événement est un
objet `{ t: "coup", … }` : `t` porte le type, les autres clés sont les
paramètres ; la ligne de Journal recopie `t` dans `type` et les paramètres
dans `donnees`. `h` désigne un habitant ou une liste d'habitants.

| Événement | Paramètres | Admis quand | Entre au Journal |
|---|---|---|---|
| `date` | `d` (≥ date courante) | toujours | non |
| `coup` | `h: [ids]`, `g: geste`, `besoin?` | grain du geste | oui |
| `vu` | `h: [ids]`, `taille?: 1\|2\|3`, `voix?` | grains du geste, du jour, de la semaine | oui |
| `brassee` | `h: id` | grain du jour | oui |
| `fleur` | `de`, `a`, `voix?` | jusqu'au grain de la semaine | oui |
| `goutte` | `h: id` | grains du geste et du jour | oui |
| `braise` | `m: moment` | jusqu'au grain de la semaine | oui |
| `reparation` | `h: [id, id]` | jusqu'au grain de la semaine | oui |
| `premiere_fois` | `h: id`, `s: savoir`, `avec?: [ids]`, `libelle?` | jusqu'au grain de la semaine | oui |
| `cairn_poser` | `c: id`, `x`, `y` | cairn existant | non |
| `annuler` | `j: id de ligne` | ligne de la semaine en cours | marque la ligne |
| `absence` | `h`, `d`, `absent: bool` | toujours | non |
| `presence_reguliere` | `h`, `jour: 1…7`, `absent: bool` | toujours | non |
| `pause` | `active: bool` | toujours | oui |
| `invite` | `prenom` | toujours | non |
| `reglage` | `cle`, `valeur` | toujours | non |
| `veillee_ouvrir` | `express: bool` | pas de Veillée cette semaine | oui (une ligne par Veillée) |
| `feu` | — | Veillée ouverte, une fois | oui |
| `ecoute` | — | Veillée ouverte | non |
| `recolte` | `h: [ids]`, `g` ou `taille` | Veillée ouverte, grains du geste et du jour | oui |
| `accord` | `a: id`, `tenu: bool` | Veillée ouverte, une fois par accord | oui |
| `accord_reecrire` | `a`, `texte`, `consequence` | accord `aReecrire` | oui |
| `accord_proposer` / `accord_retirer` | `texte`, `consequence` / `a` | Veillée ouverte, 3 à 5 accords | oui |
| `semaine` | `niveau: "petite"\|"bonne"\|"grande"` | Veillée ouverte, grain de la semaine, une fois | oui |
| `inaugurer` | — | Veillée ouverte, chantier payable, une fois | oui |
| `signer` | `o: ouvrage`, `choix`, `valeur` | signature en attente | oui |
| `zone_nommer` | `z`, `nom` | zone ouverte sans nom | oui |
| `proposer` | `h`, `o: ouvrage` | Veillée ouverte, pas de chantier, un par habitant | non |
| `voter` | `voix: { id: ouvrage\|null }`, `departage?` | Veillée ouverte, pas de chantier | oui |
| `pousse_reponse` | `h`, `tient: bool` | Veillée ouverte, gouttes ≥ seuil | oui |
| `pousse_choisir` | `h`, `habitude`, `libelle?` | Veillée ouverte | oui |
| `gouttes_semaine` | `h`, `n: 0…7` | Veillée ouverte, grain de la semaine, une fois par habitant | oui |
| `carte_bilan` | `reussie: bool` | Veillée ouverte, carte en cours | oui |
| `carte_tirer` / `carte_refuser` | `c: carte` | Veillée ouverte, pas de carte en cours / refus non utilisé | oui |
| `grain_decider` | `vers`, `accepte: bool` | Veillée ouverte, passage dû | oui |
| `fete_saison` | `saison` | Veillée ouverte (ou grain de la saison), saison changée depuis la dernière page | oui |
| `veillee_clore` | — | Veillée ouverte, aucun accord `aReecrire` | non |
| `page_mois` | `mois`, `texte`, `premieres?: [ids de cairns]` | grain de la saison | oui |
| `reel_inaugurer` | `o`, `nom`, `forme`, `fete`, `gestes: [{ h, geste }]` | chantier réel | oui |
| `ellipse` | `id` | mode Récit seulement | une ligne « le temps passe » |

### 4.2 Les fonctions, règle par règle

**R1 — `valeurCoup(etat, h, g)` : la valeur d'un coup de main.**
Entrées : participants, geste. `comptes` = participants dont
`coupsComptes < plafondCoups`. Si `comptes` est vide : valeur 0, note
`bras_pleins`. Sinon `v = catalogue[g].buches` ; si un seul participant et
`age < agePetitesMains` et `v < 3` : `v += 1` (note `petites_mains`) ; si
`comptes.length ≥ 2` : `v += bonusPlusieurs` (note `a_plusieurs`).
*Exemples :* Zoé seule aux poules : 1 + 1 = 2. Zoé et Aurélie au
lave-vaisselle : 2 + 1 = 3. David et Léna à la porte : 3 + 1 = 4. Zoé au
balai après trois gestes comptés : 0.

**R2 — `coup` : saisir un coup de main.** Ajoute `v` au tas de bûches, écrit
la ligne (avec `comptes`), coche le besoin du jour s'il y en a un, met à
jour `derniereSaisie`, puis applique R3 et R12. Effets : `gain`, et
`message "bras_pleins"` pour tout participant qui atteint ou dépasse son
plafond.

**R3 — `toutesMains(etat)` : la journée à toutes mains.** Après chaque
`coup`, `vu` ou `brassee` : si aucune ligne `toutes_mains` n'existe ce jour,
si `presents(etat)` compte au moins deux habitants et si chacun figure dans
au moins une ligne du jour de type `coup`, `vu` ou `brassee` (comptée ou
non), ajoute une ligne `toutes_mains` de gain `presents.length` bûches.
`presents` = habitants non invités, sans absence régulière en vigueur ni
ponctuelle ce jour. *Exemple :* vendredi 15 janvier, 13 + 5 = 18. Ne
s'applique plus au grain de la semaine.

**R4 — `vu` : « J'ai vu que… ».** Crée toujours une empreinte. Au grain du
geste : comme R1 avec `v = taille` et sans petites mains ; entre dans le
plafond ; puis R3. Au grain du jour : chaque participant qui n'a pas sa
brassée du jour la reçoit (2 bûches chacun), puis R3. Au grain de la
semaine : empreinte seule. *Exemples :* Malo, mercredi, taille 2 : +2. Léna
et Malo, 10 avril : +4.

**R5 — `brassee`.** Une par habitant et par jour : +2 bûches, puis R3. Une
seconde est refusée (`deja_brassee`).

**R6 — `fleur`.** Refusée si `de = a` (`fleur_a_soi`) ou si le donneur en a
déjà offert 2 ce jour (`fleurs_pleines`). Sinon ajoute la fleur. Aucune
matière.

**R7 — `goutte`.** Refusée si l'habitant n'a pas de pousse ou a déjà bu ce
jour (`deja_bu`). Sinon `gouttes = min(seuil, gouttes + 1)` ; au seuil,
message `seuil_atteint`.

**R8 — `braise`.** `g = min(catalogue[m].braises, 3 − braisesDuJour)` ; si
`g = 0`, ligne au Journal sans gain et message `feu_nourri`. Puis
`ajouterBraises(g)` : `braises += g` ; si `braises > 20`, l'excédent passe en
`lanternes` et `braises = 20`. *Exemple :* dimanche 17 janvier, repas 1 puis
jeu 2 : 13 braises.

**R9 — `reparation`.** Deux habitants différents. Première du jour :
+1 pierre. Suivantes : ligne sans gain, message `pierre_deja_posee`.

**R10 — `annuler` et `recompter(etat, date)`.** Marque la ligne `annule`.
Pour `coup`, `vu`, `brassee` : rejoue dans l'ordre les lignes non annulées
du jour (R1, R3, R4, R5) depuis des compteurs à zéro, réécrit leurs `gain`,
`comptes` et `note`, supprime ou crée la ligne `toutes_mains`, et applique
aux bûches la **différence** entre l'ancien et le nouveau total du jour
(plancher 0). Pour `fleur` : retire la fleur. Pour `vu` : retire aussi
l'empreinte. Pour `goutte` : −1 (plancher 0). Pour `braise` : recalcule les
braises du jour et retire la différence (plancher 0 ; les lanternes ne
bougent pas). Pour `reparation` : −1 pierre si elle en avait donné une.
Pour `premiere_fois` ou un `coup` ayant créé un cairn : le cairn disparaît
et la case du carnet revient à son état précédent (gardé dans la ligne).
Arbres, ouvrages, animaux et déblocages ne se défont pas. *Exemple (S4) :*
Zoé seule aux poules (+2), « Retirer » (−2), puis Zoé et David (+2).

**R11 — `date`, brume, pause.** `date` avance la date courante ; rien ne
s'accumule ni ne se perd. `enBrume = reglages.brume && !pause && grain ∈
{geste, jour} && jours(date − derniereSaisie) ≥ brumeJours`. La première
saisie remet `derniereSaisie` à la date du jour : effet `message
"brume_levee"`. En pause, toute saisie est refusée (`vallee_dort`).
*Exemple :* dernière saisie le jeudi 25 février ; brume du dimanche 28
février au dimanche 7 mars, levée par les poules de Zoé.

**R12 — `savoirFaire(etat, h, g)` : carnet et cairns.** Si `g` est un ★ :
`sachants` = participants dont la case est « seul ». S'il y en a : chaque
autre participant passe à « avec », `montrePar = [premier sachant]`. S'il
n'y en a pas : le **premier** participant passe à « seul », reçoit un cairn
(`montrePar` = celui de sa case, s'il y en avait un) ; les autres passent à
« avec », montré par lui. `premiere_fois` applique la même règle à
`[h, …avec]`. Le cairn naît sans position ; `cairn_poser` la fixe.
*Exemples :* vendredi, David sait, Léna passe à « avec, montré par David ».
Le 10 avril, ni Léna ni Malo ne savent : cairn pour Léna, Malo « avec,
montré par Léna ».

**R13 — La Veillée.** `veillee_ouvrir` est refusé si une Veillée a déjà été
tenue dans la semaine en cours. `feu` : `ajouterBraises(3)`, hors plafond du
jour. `ecoute` : marque écoutées les cinq plus anciennes empreintes et les
trois plus anciennes fleurs non écoutées. `recolte` : au plus
`3` par participant et par Veillée ; valeur selon R1 **sans** regarder le
plafond du jour (tous les participants sont comptés) ; au grain du jour,
2 bûches ; note `recolte` ; pas de R3. `veillee_clore` : `tenues += 1`,
`derniere = date`, le Gardien devient le suivant de `tour.ordre`, la
Veillée en cours se ferme. En version express, seuls `feu`, `accord`,
`accord_reecrire`, `semaine`, `inaugurer`, `signer`, `zone_nommer`,
`proposer`, `voter` et `veillee_clore` sont proposés.

**R14 — `accord`.** `tenu` : +2 pierres, `nonTenuDeSuite = 0`. Sinon :
+1 pierre, `nonTenuDeSuite += 1` ; à 2, `aReecrire = true` et message
`accord_a_reecrire`. `accord_reecrire` : remplace texte et conséquence,
`version += 1`, `nonTenuDeSuite = 0`, `aReecrire = false`, aucune pierre.
*Exemple :* 17 janvier, 1 + 2 + 1 = 4 pierres.

**R15 — `etatChantier(etat)` et `inaugurer`.** `etatChantier` rend, pour
chaque matière, `{ a, cout, manque }`, et un état : `"en_cours"`,
`"manque_braises"` (bois et pierres complets), `"pret"`, `"reel"`,
`"aucun"`. `inaugurer` (si `"pret"`) : retire le coût des trois matières ;
crée l'ouvrage ; lui attribue la fête `fetes[liste][rangFete]` et avance le
rang, en boucle (liste `saison` pour un grand ouvrage) ; attribue les choix (R16) ;
ouvre la zone s'il y a lieu (rive : premier `pont` ; colline : premier
ouvrage de taille `grand`) et note `aNommerPar = tour.ordre[prochain]`, puis
avance le tour d'un cran ; met `chantier` à `null`. *Exemple :* 17 janvier,
96 − 50 = 46, 5 − 3 = 2, 16 − 3 = 13.

**R16 — Le tour de signature et `signer`.** À l'inauguration, pour chaque
type de choix de la taille (§ 2, D41), dans l'ordre : `habitant =
tour.ordre[prochain]`, `prochain = (prochain + 1) mod n`. `signer` remplit
la valeur si elle est permise : `emplacement` parmi les emplacements libres
d'une zone ouverte et du bon genre (§ 6.4) ; `forme`, `couleur`, `detail`,
`plantation`, `enseigne` dans les listes du § 9.4 ; `nom` de 1 à 24
caractères. *Exemple :* ruche — Zoé, Malo, Léna ; pont — Aurélie, David,
Zoé, Malo, Léna ; la rive est à nommer par Aurélie ; le moulin commence à
David.

**R17 — `propositions(etat)`, `proposer`, `voter`.** `propositions` suit D35
et D36. `voter` : compte les voix des habitants présents ; le maximum
l'emporte ; à égalité, `departage` (choix du Gardien) est exigé ; ouvre le
chantier avec `cout = { buches: taux × effectif, pierres, braises }` (taux
10, 30, 60 ; pierres 3, 10, 20 ; braises 3, 6, 12). Un grand ouvrage est
refusé si un grand a déjà été ouvert dans la saison. *Exemple :* 17 janvier,
pont 4 voix, kiosque 1 : 150 bûches, 10 pierres, 6 braises.

**R18 — Les pousses à la Veillée.** `pousse_reponse` : `tient` → un arbre
(`essence` = la suivante de la liste du § 9.3, `place` = nombre d'arbres
déjà plantés), `pousses[h] = null` ; sinon `seuil += 5`. `pousse_choisir` :
nouvelle pousse à 0 goutte, seuil 15 ; `suggestions(etat, h)` rend les
trois habitudes proposées (D26). `gouttes_semaine` : `gouttes = min(
seuil, gouttes + n)`. *Exemple :* Zoé, 31 janvier, 15 gouttes, « pas
encore » : seuil 20 ; 7 février, 20 gouttes, « oui » : pommier.

**R19 — La carte de la semaine.** `carte_bilan` : réussie → ajoute l'animal
et la carte à `reussies` ; dans tous les cas `enCours = null`. `carte_tirer` :
la carte doit être tirable (D61) ; `refusUtilise = false`. `carte_refuser` :
une fois par tirage, remplace la carte par une autre tirable. Le hasard est
dans l'interface (mode Libre) : le moteur reçoit la carte choisie.

**R20 — Les grains.** `passageDu(etat)` : le premier passage non fait dont
`semaine + 4 × reports ≤ semaine(etat) + 1`. `grain_decider` : accepté →
`fait = date + 1 jour` ; sinon `reports = 1` (un second refus est
impossible : le passage est alors appliqué). Au passage vers `saison`, le
chantier en cours devient réel (`reel: true`, `cout: null`). `semaine` :
`buches += { petite: 6, bonne: 9, grande: 12 }[niveau] × effectif`.
*Exemple :* 11 juillet, « bonne » : 9 × 5 = 45.

**R21 — Saisons et pages.** `saison(date)` : hiver du 21 décembre au 20
mars, printemps du 21 mars au 20 juin, été du 21 juin au 20 septembre,
automne du 21 septembre au 20 décembre. `fete_saison` ajoute la Page de la
saison qui vient de finir. `page_mois` ajoute la page et, pour chaque
identifiant de `premieres`, le cairn décrit au § 8.4. `reel_inaugurer`
ajoute l'ouvrage réel (emplacement `FEU` pour le banc) et ferme le chantier.

**R22 — Déblocages.** Après chaque événement : `vergerBanc` si arbres ≥ 5,
`preFleuri` si fleurs ≥ 20, `sentierEclaire` si lanternes ≥ 10,
`sentierPremieresFois` si cairns ≥ 10. Un déblocage acquis le reste.

**R23 — `interface(etat)` : ce qui est visible.** Rend, selon le grain, les
drapeaux du § 5.10 ; l'interface n'interroge que cette fonction pour
décider de montrer ou de cacher.

**R24 — `ellipse`.** Remplace les champs listés au § 8.2 par leurs valeurs,
complète les listes de traces jusqu'aux rangs indiqués et ajoute une ligne
de Journal « Le temps passe ». Réservé au mode Récit.

## 5. Écrans

### 5.1 Charpente commune

Tablette en paysage, 1180 × 820. La régie occupe les 56 px du bas ; le
produit dispose de 1180 × 764 et ne passe jamais sous la régie.

- **Rail de gauche** (72 px) : six boutons ronds de 56 px, pictogramme seul,
  de haut en bas — Vallée (`#vallee`), Chantier (`#chantier`), Carnet
  (`#carnet`), Veillée (`#veillee`), Journal et Album (`#journal`), Atelier
  (`#atelier`). La Cueillette (`#cueillette`) n'est pas au rail : elle
  s'ouvre en touchant un visage. En bas du rail, trois outils : **oreille**
  (mode écoute), **lune** (vue de nuit, après le déblocage `sentierEclaire`),
  **sablier**.
- **Parler.** Tout élément porte un attribut `data-dit` : la phrase qu'il
  « dit ». Appui long de 500 ms, ou simple toucher en mode oreille : une
  bulle de papier s'ouvre près de l'élément, avec la phrase et la mention
  « lu à voix haute dans l'application — simulé ici ». La bulle se ferme au
  toucher suivant. Les mêmes phrases servent d'`aria-label`.
- **Ligne de constat.** Sous l'en-tête de chaque écran, une ligne
  (`aria-live="polite"`) affiche la dernière phrase de la Vallée. Elle
  constate, sans point d'exclamation ni félicitation.
- **Dialogues** : construits dans la page (feuille de papier centrée, fond
  assombri), jamais de dialogue du navigateur.

### 5.2 La Vallée

**But.** Tout voir d'un regard et saisir en deux touches. C'est l'écran de
repos.

| Zone (de haut en bas) | Contenu | Source dans l'état |
|---|---|---|
| Besoins du jour (92 px) | un bouton rond de 68 px par besoin : pictogramme, petit soleil levant (matin) ou croissant (soir) ; coché et pâli (opacité 0,55) s'il a été pris aujourd'hui | `reglages.besoins`, lignes `coup` du jour portant `besoin` |
| Ligne de constat (36 px) | dernière phrase ; à droite le jour en toutes lettres et le pictogramme de la saison | `effets`, `date` |
| Carte (≈ 500 px) | le SVG du § 6.4 | tout l'état |
| Habitants (136 px) | par habitant : médaillon de 72 px, prénom, sa pousse (bouton de 44 × 52 px) ; à droite trois grands pictogrammes : œil, fleur, panier (Cueillette) | `habitants`, `pousses`, `presence` |

**Composants de la carte et ce qu'ils disent.**

| Élément | Affichage | Toucher | Appui long (phrase dite) |
|---|---|---|---|
| Le Feu | flammes à 4 tailles selon les braises (0, 1–6, 7–13, 14–20) | ouvre le choix du moment partagé | « Le Feu a {n} braises. Elles viennent du temps passé ensemble. » |
| Tas de bois | 5 hauteurs (0, 1–24, 25–74, 75–149, 150 et plus), chiffre dessous | — | « {n} bûches. » |
| Tas de pierres | 4 hauteurs (0, 1–4, 5–12, 13 et plus), chiffre dessous | ouvre la réparation | « {n} pierres. » |
| Chantier | échafaudage et silhouette de l'ouvrage | ouvre le Chantier | « Le chantier : {l'ouvrage}. » |
| Ouvrage | dessin signé (§ 6.4) | ouvre son cartel | « {Nom}. L'emplacement, c'est {X} ; la forme, c'est {Y} ; … » |
| Cairn | pile de pierres au fanion du ruban | cartel | « Première fois tout seul : {savoir} — {prénom}, {date}. Montré par {prénom}. » |
| Arbre | arbre au ruban | cartel | « {Essence} de {prénom} : {habitude}. Planté le {date}. » |
| Fleur | fleur à deux couleurs | bulle « De {X} à {Y}, {date}. » et sa voix | idem |
| Empreinte | deux pas sur le sentier | bulle : la voix | « J'ai vu que… — {prénom}, {date}. » |
| Soleil | se lève derrière les collines le jour d'une journée à toutes mains | — | « Journée à toutes mains : tout le monde a mis la main à la pâte. » |
| Animal | petit animal à sa place | bulle : la carte | « {L'animal} s'est installé le {date}. » |

**Gestes.**

| Geste | Enchaînement | Événement |
|---|---|---|
| Coup de main | un ou plusieurs médaillons (ils se soulèvent et gardent un anneau), puis un besoin du jour ; ou le panier, puis un pictogramme de la Cueillette. L'ordre inverse est admis : un besoin touché d'abord attend un visage (« Qui l'a fait ? ») | `coup` |
| Goutte | la pousse placée sous un médaillon | `goutte` |
| « J'ai vu que… » | œil → visage(s) s'il n'y en a pas de choisi → taille (trois bûches de taille croissante) → voix facultative | `vu` |
| Fleur | fleur → « De qui ? » (si aucun visage choisi) → « Pour qui ? » → voix facultative | `fleur` |
| Braise | le Feu → quatre moments en pictogrammes | `braise` |
| Réparation | le tas de pierres → « Touchez vos deux visages. » | `reparation` |

La sélection de visages se vide après le geste, ou au bout de 20 secondes.

**États particuliers.**

| État | Affichage | Phrase |
|---|---|---|
| Bras pleins | deux bras chargés de bûches autour du médaillon, jusqu'au lendemain | « Tes bras sont pleins. » ; aux gestes suivants : « Tes bras sont pleins. La Vallée le saura ; elle ne le compte pas. » |
| Absent | médaillon hachuré, non sélectionnable pour un coup de main | « {Prénom} n'est pas là aujourd'hui. » |
| Brume | voile immobile sur la carte (§ 6.4) ; tout reste touchable | « La Vallée est dans la brume. Elle attend. » ; à la première saisie : « La brume se lève. Rien n'a bougé. » |
| Pause | carte bleutée, médaillons inactifs, un seul bouton « Réveiller la Vallée » | « La Vallée dort. » ; au réveil : « La Vallée se réveille. Rien n'a bougé. » |
| Aucun chantier | emplacement du Chantier vide, piquets et ficelle | « Pas de chantier. On choisit le prochain à la Veillée. » |
| Cairn à poser | la carte s'éclaircit, le cairn suit le doigt | « {Prénom}, pose ton cairn où tu veux. » |

**Téléphone (390 × 844).** De haut en bas : besoins du jour en bandeau
défilant ; carte de 390 × 300 que l'on fait glisser horizontalement (largeur
réelle 600 px, centrée sur le Feu) ; ligne de constat ; habitants en bandeau
défilant ; barre d'onglets de six pictogrammes au-dessus de la régie.

### 5.3 La Cueillette

**But.** Choisir ce qu'on a fait, sans lire.

Panneau qui monte du bas (300 px sur tablette, plein écran sur téléphone).

| Zone | Contenu |
|---|---|
| En-tête | les médaillons choisis (touchables pour en ajouter ou en retirer), une croix pour fermer |
| Besoins du jour | ceux qui ne sont pas encore pris aujourd'hui, en premier rang |
| Grille | tous les coups de main du § 9.1, boutons de 96 px, six par rang, classés par durée ; les lignes (P) n'apparaissent que si un adulte est choisi ; un ★ marque les savoir-faire ; sous chaque pictogramme, une, deux ou trois petites bûches (la valeur de base) |
| Autres gestes | œil, fleur, flamme, pierre, pousse |

Après un toucher : le panneau montre deux secondes le résultat (les bûches
glissent vers le tas ; phrase de constat), puis se ferme.

| Résultat | Phrase |
|---|---|
| Geste compté | « Le tas de bois a grandi. » |
| Petites mains (appui long sur les bûches gagnées) | « {Prénom} a {âge} ans. Pour des petites mains, c'est un plus gros travail. À huit ans, ça s'arrête. » |
| À plusieurs | « À plusieurs : une bûche de plus. » |
| Bras pleins | « Tes bras sont pleins. La Vallée le saura ; elle ne le compte pas. » — appui long : « Trois coups de main comptés par jour, pour chacun. Au-delà, la Vallée a besoin d'autres mains. » |
| Toutes mains | « Journée à toutes mains. {n} bûches de plus, une par habitant. » |
| Premier ★ tout seul | « Première fois tout seul. Un cairn t'attend. » |
| ★ avec quelqu'un qui sait | « C'est noté dans ton carnet : avec {prénom}. » |
| « J'ai vu que… » | « Une empreinte sur le sentier. On l'écoutera à la Veillée. » |
| Fleur | « Une fleur pousse dans la Prairie. » ; refus : « Deux fleurs offertes aujourd'hui. La suivante attendra demain. » ; à soi : « Une fleur s'offre à quelqu'un d'autre. » |
| Goutte | « Une goutte pour ta pousse. » ; déjà bu : « Ta pousse a déjà bu aujourd'hui. » ; seuil : « {Quinze} gouttes. On en parle à la Veillée. » |
| Braise | « Le Feu a pris. » ; plafond : « Le Feu est bien nourri pour aujourd'hui. » ; Feu plein : « Le Feu est plein : une lanterne s'allume sur le sentier. » |
| Réparation | « Une pierre de plus. » ; déjà une ce jour : « La pierre du jour est déjà posée. La réparation compte quand même. » |

**La voix (simulée).** Là où l'application enregistrerait dix secondes, le
démonstrateur ouvre une feuille : trois phrases proposées (§ 9.10) et un
champ libre de 140 caractères, sous la mention « mémo vocal — simulé dans ce
démonstrateur ». « Sans voix » est toujours possible.

### 5.4 Le Chantier

**But.** Voir ce qui manque et à qui revient le prochain choix.

| Zone | Contenu | Source |
|---|---|---|
| Ouvrage en cours (moitié gauche) | grand échafaudage autour de la silhouette en pointillé ; nom de l'ouvrage ; trois jauges (bûche, pierre, braise) avec « 46 / 150 » ; une phrase | `chantier`, `etatChantier` |
| Tour de signature (moitié droite, haut) | les médaillons en ligne dans l'ordre du tour ; une plume sur le prochain ; dessous, l'attribution prévue : « Emplacement : Aurélie · Forme : David · … » | `tour`, taille de l'ouvrage |
| Ouvrages bâtis (droite, bas) | vignettes dans l'ordre ; une pastille « à signer » si un choix attend | `ouvrages` |

| Situation | Phrase |
|---|---|
| En cours | « Il manque {n} bûches et {n} pierres. » (on ne cite que ce qui manque) |
| Bois complet | « Le bois de {l'ouvrage} est complet. » |
| Manque de braises | « Il manque du temps ensemble : {n} braises. » |
| Prêt | « Tout est là. On inaugure à la Veillée. » |
| Aucun chantier | « Pas de chantier. On choisit le prochain à la Veillée. » |
| Appui long sur le tour | « On habite ici, donc on choisit. Personne ne gagne sa place. » |
| Choix en attente | « Le tour de {prénom} est gardé. » |

**Cartel d'un ouvrage** (feuille) : dessin, nom en écriture manuscrite,
date, fête, puis une ligne par choix avec la marque du signataire :
« L'emplacement, c'est Zoé. La forme, c'est Malo. Le nom, c'est Léna. » Un
choix en attente porte le bouton « Signer », qui ouvre le sélecteur
correspondant (carte, formes, couleurs, détails, champ de nom) et déclenche
`signer`.

**Téléphone.** Les trois zones s'empilent : ouvrage, tour, ouvrages bâtis.

### 5.5 Le Carnet d'habitant

**But.** Qu'un habitant voie ce qu'il a appris et choisi. Un seul carnet à
l'écran : aucune vue ne met deux habitants côte à côte, aucun total.

| Zone | Contenu | Source |
|---|---|---|
| Choix du carnet | les médaillons en haut ; celui du carnet ouvert est agrandi ; les autres ne montrent rien d'autre qu'eux-mêmes | `habitants` |
| Sa pousse | grande pousse à quatre stades, nom de l'habitude, rangée de gouttes (autant de contours que le seuil, remplis jusqu'à `gouttes`), « Depuis le {date}. » | `pousses[h]` |
| Ses arbres | petits arbres en rang, avec l'habitude et la date | `arbres` |
| Ses cairns | piles en rang, avec le savoir-faire, la date, « montré par » | `cairns` |
| Ses savoir-faire ★ | douze tuiles de 96 px en trois états : contour (pas encore), demi-teinte et marque de celui qui a montré (avec quelqu'un), plein et petit cairn (tout seul) | `savoirs[h]` |

Toucher une tuile ★ : feuille « {Savoir-faire} » avec deux boutons, « Je l'ai
fait avec quelqu'un » (puis choix du visage) et « Je l'ai fait tout seul » ;
tous deux déclenchent `premiere_fois`. États vides : « Pas de pousse en ce
moment. » avec le bouton « Choisir une habitude » (actif pendant la
Veillée ; ailleurs : « On choisit son habitude à la Veillée. ») ; « Pas
encore d'arbre. » ; « Pas encore de cairn. » **Téléphone :** une colonne,
tuiles ★ par trois.

### 5.6 La Veillée

**But.** Conduire la réunion sans que personne ait à lire un règlement.

Écran plein, fond sombre et chaud, le Feu au centre. En haut, sept pierres
marquent les étapes (trois en version express) ; en bas à droite un grand
bouton « Suite » ; à gauche le médaillon du Gardien. Hors Veillée, l'écran
montre le Feu éteint, « La Veillée, c'est {dimanche} à {18 h 30}. C'est
{prénom} qui ouvre. » et deux boutons : « Ouvrir la Veillée » et « Veillée
express (5 minutes) ». Si elle a déjà eu lieu cette semaine : « La Veillée
de cette semaine a eu lieu. » Le parcours détaillé est au § 5.9.

### 5.7 Le Journal et l'Album

**But.** Relire ce qui s'est fait ; défaire une saisie ; feuilleter les
saisons.

Deux onglets. **Journal** : un bloc par jour, du plus récent au plus
ancien ; en-tête « Lundi 11 janvier — 13 bûches, 1 braise » (totaux
**communs** du jour) ; puis une ligne par saisie : médaillon(s),
pictogramme, phrase, gain en petits pictogrammes.

| Ligne | Phrase type |
|---|---|
| `coup` | « Zoé a nourri les poules. » · « Zoé et Aurélie ont vidé le lave-vaisselle. » |
| `coup` non compté | « Zoé a passé le balai. Bras pleins : la Vallée le sait, elle ne le compte pas. » |
| `toutes_mains` | « Journée à toutes mains : 5 bûches. » |
| `vu` | « Malo a vu que… » (la voix se lit au toucher) |
| `fleur` | « Une fleur de Zoé à Malo. » |
| `braise` | « Un repas ensemble. » |
| `reparation` | « Malo et Zoé ont réparé. » |
| Veillée | « La Veillée : 3 braises, 4 pierres, la ruche inaugurée, le pont choisi. » |
| `ellipse` | « Le temps passe. » |

Appui long (ou bouton « … ») sur une ligne de la semaine en cours : feuille
« Retirer cette ligne ? Une bûche qui n'existe pas ne tient pas le pont. »,
boutons « Retirer » et « Laisser ». Une ligne retirée reste lisible, barrée.
Il n'existe ni filtre par personne ni somme par personne. État vide : « Rien
encore aujourd'hui. »

**Album** : une carte par Page de saison (« Hiver 2027 ») : la carte de la
Vallée telle qu'elle était à la date de la page (rendu du SVG limité aux
traces datées d'avant), les ouvrages inaugurés dans la saison avec leurs
signatures, les cairns de la saison, trois fleurs, un cadre « photo —
simulée ». Au grain de la saison s'ajoutent les pages du mois. Bouton
« Imprimer l'Album » (§ 10). État vide : « La première page viendra à la fin
de la saison. » **Téléphone :** une colonne ; les pages se feuillettent
horizontalement.

### 5.8 L'Atelier

**But.** Régler ensemble. Aucun verrou, aucun code parental.

| Section | Contenu et gestes | Événement |
|---|---|---|
| Habitants | médaillons, prénoms, dates de naissance, quotité (lecture seule) | — |
| Présence | grille habitants × sept jours (case décochée = absent ce jour chaque semaine : « vaut à partir de demain ») ; par habitant « absent aujourd'hui » ; « Un invité aujourd'hui » (prénom) ; « Mettre la Vallée en pause » | `presence_reguliere`, `absence`, `invite`, `pause` |
| Besoins du jour | les gestes du catalogue en pastilles ; 6 à 10 cochés | `reglage` |
| Charte | les accords et leur conséquence, en lecture : « La Charte se change à la Veillée. » | — |
| Fêtes | les trois listes, modifiables parmi le § 9.5 | `reglage` |
| Veillée | jour et heure | `reglage` |
| Règles | plafond de coups de main (1 à 5), bonus à plusieurs (0 à 2), brume (oui/non, 2 à 7 jours) | `reglage` |
| Effacement | frise des cinq grains avec leurs dates ; le grain courant est encré | lecture |
| Tableau physique | § 10 | `coup` |
| Démonstrateur | « Voir une autre famille : les Benali-Rousseau » | réinitialise |

Phrase d'en-tête : « L'Atelier s'ouvre ensemble. » Sous la brume : « Aucune
notification, jamais. » **Téléphone :** sections en accordéon.

### 5.9 Le parcours guidé de la Veillée

Chaque temps est un écran ; la phrase en gras est affichée en grand et dite.

| Temps | Écran | Gestes et événements | Phrases |
|---|---|---|---|
| **1. Le Feu** | Feu éteint, médaillon du Gardien | le Gardien touche le Feu → `veillee_ouvrir`, `feu` | **« {Zoé}, allume le Feu. »** puis « Trois braises. Le Feu en a {16}. » |
| **2. On écoute** | jusqu'à cinq empreintes, l'une après l'autre : médaillon, bouton d'écoute, texte de la voix | « Suite » après la dernière → `ecoute` | **« Ce qu'on a vu cette semaine. »** ; sans empreinte : « Pas d'empreinte cette semaine. » ; puis **« Chacun dit une chose qu'il a vu quelqu'un d'autre faire. »** (rien à saisir : les médaillons s'éclairent tour à tour) |
| 2 bis. Récolte de mémoire | mini-Cueillette ; trois petits paniers vides par visage choisi | visage(s) → pictogramme → `recolte` ; « Rien d'oublié » passe | **« Un coup de main oublié ? Trois au plus chacun. »** |
| **3. Les fleurs** | jusqu'à trois fleurs : « De {X} à {Y} », bouton d'écoute | lecture seule | **« Les fleurs de la semaine. »** ; « Les autres restent dans la Prairie. » ; sans fleur : « Pas de fleur cette semaine. » |
| **4. Les accords** | un accord par écran, en grand, sa conséquence dessous | pouce levé « Tenu par tous » ou pouce de côté « Pas cette semaine » → `accord` | **« Pouces levés ? »** ; « Deux pierres. » / « Une pierre : on en a parlé. » |
| 4 bis. Réécrire | texte de l'accord modifiable, liste des accords-types, champ « conséquence » | « C'est réécrit » → `accord_reecrire` | **« Deux semaines de suite. Cet accord est à réécrire : un accord que personne ne tient est un mauvais accord. »** ; « Si ce sont les parents qui ne sont pas d'accord : cinq minutes à deux avant la Veillée. » |
| 5 a. La semaine (grain de la semaine) | trois paniers de taille croissante | un toucher → `semaine` | **« Petite, bonne ou grande semaine ? »** ; « {45} bûches. » |
| **5 b. Le chantier** | l'ouvrage sous échafaudage et ses trois jauges | si prêt : « Inaugurer » → `inaugurer` ; l'échafaudage tombe | prêt : **« Tout est là. On inaugure {la ruche} ? »** puis « Il reste {46} bûches, {2} pierres, {13} braises. » et « La fête : {crêpes}. » ; sinon : « {Le refuge} n'est pas fini : il manque {88} bûches et {3} pierres. Rien ne presse. » |
| 5 c. Les signatures | un écran par choix, dans l'ordre du tour : carte aux emplacements libres, trois formes, six couleurs, six détails, trois plantations, six enseignes, champ de nom | choix → `signer` ; « Plus tard » laisse en attente | **« {Zoé}, où la poses-tu ? »** · « {Malo}, quelle forme ? » · « {Zoé}, quelle couleur ? » · « {Malo}, quel détail ? » · « {Aurélie}, que plante-t-on au pied ? » · « {David}, quelle enseigne ? » · « {Léna}, quel nom ? » ; attente : « Le tour de {Léna} est gardé. » |
| 5 d. La zone | la carte, la zone nouvelle éclairée | nom → `zone_nommer` | **« {La rive d'en face} s'ouvre. {Aurélie}, comment s'appelle-t-elle ? »** |
| 5 e. Le prochain chantier | trois cartes d'ouvrage (dessin, nom, trois jauges de coût) ; « Ajouter un ouvrage » | chaque habitant touche son visage puis une carte ; « Compter les voix » → `proposer`, `voter` | **« Que bâtit-on ensuite ? Un habitant, une voix. »** ; « {Le pont} : {quatre} voix. » ; égalité : « Égalité. {Zoé} tranche. » |
| 5 f. La fête de saison | la Page de saison | « Garder la page » → `fete_saison` | **« {L'hiver} se termine. Voici sa page. »** |
| **6. Les pousses** | un écran par habitant au seuil | « Oui, ça tient » ou « Pas encore » → `pousse_reponse` ; puis choix d'une habitude → `pousse_choisir` | **« {Zoé} : {quinze} gouttes. Est-ce que ça tient tout seul ? »** ; « Un {pommier} au ruban {jaune} est planté au Verger. » / « Cinq gouttes de plus. » ; personne au seuil : « Aucune pousse n'a encore quinze gouttes. » ; grain de la semaine : « {Prénom}, combien de jours cette semaine ? » (sept gouttes à toucher) → `gouttes_semaine` |
| **7. La carte** | la carte en cours, puis le dos du paquet | « Oui » ou « Pas cette fois » → `carte_bilan` ; le Gardien touche le paquet → `carte_tirer` ; « Une autre » → `carte_refuser` | **« La carte de la semaine : {le hérisson}. C'est fait ? »** ; « {Un hérisson} s'installe. » / « La carte retourne au paquet. » ; **« {Zoé}, tire la carte. »** ; « On la garde » / « Une autre (une seule fois) » |
| 7 bis. Le grain | si un passage est dû | « On y passe demain » ou « Dans quatre semaines » → `grain_decider` | § 9.10, clés `grain_*` |
| Clôture | le Feu, le médaillon du prochain Gardien | « Clore la Veillée » → `veillee_clore` | **« {Malo} sera Gardien. »** ; « La Veillée est close. » |

**Version express** : temps 1, 4 (et 4 bis), 5 (a à f), clôture. Les temps
sautés ne sont pas affichés ; la carte en cours reste jusqu'à la Veillée
suivante.

### 5.10 Ce qui change à chaque grain

`interface(etat)` rend ces drapeaux ; l'interface s'y conforme.

| Élément | Geste (sem. 1–8) | Jour (9–17) | Semaine (18–35) | Saison (36–52) | Éteint |
|---|---|---|---|---|---|
| Besoins du jour (Vallée) | oui | **retirés** | non | non | non |
| Grille de la Cueillette | tous les pictogrammes | **une brassée** (fagot) et les autres gestes | autres gestes seuls | — | — |
| Bras pleins | oui | non | non | non | non |
| Soleil des toutes mains | oui | oui | non | non | non |
| « J'ai vu que… » | avec taille | sans taille | sans bûche | non | non |
| Fleur, braise, réparation | oui | oui | oui | non | non |
| Goutte du jour | oui | oui | à la Veillée (0 à 7) | non | non |
| Brume | oui | oui | non | non | non |
| Écran de repos | Vallée complète | Vallée sans besoins | carte seule et mot « La tablette vit dans le tiroir. Elle sort le dimanche. » | carte seule | affiche de la carte |
| Veillée guidée | 7 temps | 7 temps, récolte en brassées | 7 temps, question de la semaine, sans récolte | un seul temps : la page du mois, et la Page de saison quand elle est due | non |
| Carte de la semaine | oui | oui (sans le renard) | oui | non | non |
| Chantier | ouvrages | ouvrages | ouvrages | **réel** : étapes cochées à la main | lecture |
| Tas et chiffres | vivants | vivants | vivants | figés, sans chiffres | absents |
| Carnet | complet | complet | complet, pousse sans goutte du jour | lecture ; premières fois par la page du mois | lecture |
| Journal | ligne par geste | ligne par brassée | un bloc par semaine | pages du mois | lecture |
| Atelier | complet | sans « besoins du jour » | sans « besoins », « règles » réduites à la Veillée | présence et Veillée seulement | absent |
| Rail | six boutons | six | six | Vallée, Chantier, Carnet, Album | Album seul |

À chaque passage, une feuille s'affiche une fois à l'ouverture : le texte
`grain_fait_*` du § 9.10. À l'état éteint, l'écran unique montre la carte en
affiche, le bouton « Feuilleter l'Album » et la phrase « La Vallée est sur
le mur. »

## 6. Direction visuelle

### 6.1 Intention

Une carte de famille peinte à la gouache sur papier crème, cernée d'un
trait brun un peu irrégulier, où tout ce qui s'ajoute a l'air posé à la
main. Le ton est celui d'un album de randonnée ou d'une planche de
naturaliste, pas d'un jeu : calme, mat, sans brillance ni compteur
clignotant. C'est un lieu qu'un enfant de six ans peut lire sans texte et
qu'une adolescente n'a pas honte de regarder : ni personnage, ni mascotte,
ni couleurs acidulées, ni pluie de confettis.

### 6.2 Palette

| Rôle | Nom | Code | Emploi |
|---|---|---|---|
| Fond | papier | `#F3ECDD` | fond des écrans |
| Surface | papier clair | `#FBF7EE` | feuilles, bulles, cartels |
| Texte | encre | `#2B2620` | texte courant, titres |
| Texte second | encre douce | `#5B5247` | dates, mentions |
| Trait | brou | `#3A332B` | tous les contours du SVG (1,5 à 2 px) |
| Action | forêt profonde | `#3F5A3C` | bouton principal, texte papier clair |
| Sol | pré | `#9DB57A` | sol (été) ; varie avec la saison |
| Sol ombré | pré ombre | `#7E9A62` | reliefs, sous-bois |
| Eau | rivière | `#8DB4BC` | rivière ; reflets `#5F8F9B` |
| Sentier | terre | `#D9C39A` | sentiers, place du Feu |
| Bûche | bois | `#8A5A2B` | pictogrammes et tas ; aubier `#D2A56B` |
| Pierre | pierre | `#7C786F` | tas, cairns ; lumière `#C9C5BA` |
| Braise | braise | `#C24A22` | Feu, lanternes ; lueur `#F2B24A` |
| Fleur | églantine | `#B8506E` | pictogramme de la fleur |
| Goutte | eau vive | `#2F6A8E` | gouttes, pousse |
| Brume | brume | `#E6EAE7` | voile de brume, fond de pause |
| Nuit | nuit | `#22304A` | vue de nuit, fond de la Veillée |
| Bras pleins | écorce / sable | `#6E4520` sur `#F1DFC2` | bulle « bras pleins » |

**Rubans des habitants** (médaillon, ruban d'arbre, fanion de cairn,
pétales) : Zoé `#E0A526` (jaune, marque à l'encre), Malo `#B5432E`
(brique), Léna `#75508F` (prune), Aurélie `#1F7772` (sarcelle), David
`#33507E` (bleu) ; marque en papier clair sur les quatre derniers. Invité :
`#A8A398`, marque à l'encre (rapport 6,0).

**Teintes d'ouvrage** (choix « couleur ») : rose `#D98CA0`, ocre `#D9A441`,
bleu `#5E8FB0`, vert `#6E9B6A`, rouge `#B9553F`, blanc cassé `#EFE8D8`.

**Contrastes vérifiés** (rapport WCAG calculé) :

| Paire | Rapport |
|---|---|
| encre sur papier / sur papier clair | 12,7 / 14,0 |
| encre douce sur papier / sur papier clair | 6,5 / 7,2 |
| papier clair sur forêt profonde | 7,2 |
| brou sur pré / sur rivière / sur terre | 5,5 / 5,6 / 7,2 |
| écorce sur sable (bras pleins) | 6,3 |
| bois, braise, eau vive, églantine, pierre sur papier (pictogrammes) | 5,0 / 4,2 / 5,0 / 4,1 / 3,7 |
| encre sur jaune (Zoé) | 6,8 |
| papier clair sur brique / prune / sarcelle / bleu | 5,2 / 6,0 / 5,0 / 7,6 |
| papier sur nuit ; lueur sur nuit | 11,2 / 7,1 |
| encre sur brume | 12,3 |

Les rubans posés sur le pré n'atteignent pas 3 pour 1 (le jaune : 1,0) :
**toute trace colorée de la carte est cernée de brou** et porte la marque
de l'habitant ; la couleur n'est jamais le seul signe.

### 6.3 Typographie, formes, mouvement

| Emploi | Famille Google Fonts | Repli |
|---|---|---|
| Titres, phrases de la Vallée | Fraunces (500, 600) | Georgia, « Times New Roman », serif |
| Texte, boutons, chiffres | Atkinson Hyperlegible (400, 700) | system-ui, « Segoe UI », Roboto, sans-serif |
| Prénoms, noms d'ouvrages, signatures | Caveat (500, 700) | « Segoe Print », « Bradley Hand », cursive |

Corps de base 18 px sur tablette, 16 px sur téléphone ; phrases de la Vallée
en Fraunces 22 px ; chiffres des tas en Atkinson 700, 20 px, chiffres
tabulaires.

**Formes.** Coins arrondis de 14 px sur les feuilles, boutons ronds pour les
pictogrammes, bord de papier légèrement ombré (`box-shadow: 0 1px 0
#d8cdb6, 0 6px 14px rgba(58, 51, 43, .12)`). Traits du SVG en
`stroke-linecap: round` et `stroke-linejoin: round`, jamais de dégradé
brillant. **Texture.** Un seul grain de papier : un filtre SVG
`feTurbulence` (fréquence 0,8, opacité 6 %) appliqué au fond de page, pas à
la carte. **Mouvement.** Lent et rare : un objet qui apparaît se pose en
300 ms (léger rebond de 4 px) ; les bûches glissent vers le tas en 500 ms ;
le Feu respire (échelle 1 à 1,03, 4 s) ; l'échafaudage tombe en 600 ms.
Avec `prefers-reduced-motion`, tout devient un fondu de 150 ms et le Feu ne
bouge plus. Aucune particule, aucun éclat, aucun son.

### 6.4 La carte de la Vallée (SVG en ligne)

Un seul `<svg viewBox="0 0 1200 600">`, en couches (`<g>`) dans cet ordre :
ciel et lointains, sol, rivière, sentiers, Prairie, Verger, tas et Feu,
ouvrages, cairns, traces (fleurs, empreintes, lanternes, animaux), Chantier,
soleil, voile (brume, nuit, pause). L'attribut `data-saison` de la racine
règle les couleurs par variables CSS.

**Le terrain (fixe).**

| Élément | Géométrie | Dessin |
|---|---|---|
| Lointains | bande y = 0 à 70 | deux lignes de collines superposées, plus pâles que le sol |
| Rivière | ligne médiane `M 300,40 C 360,140 500,180 540,255 C 580,335 560,400 660,460 C 740,510 860,515 940,600`, largeur 44, cernée | aplat `--eau`, trois traits de courant |
| Rive natale | tout ce qui est à gauche et en dessous de la rivière | `--sol` |
| Rive d'en face | à droite de la rivière | fermée : hachures claires et pointillé de brou ; ouverte : `--sol` |
| Colline | butte centrée en (1030, 170), 300 × 200 | fermée : silhouette grise en pointillé ; ouverte : `--sol-ombre`, sentier en lacet |
| Place du Feu | disque `--terre` de rayon 46 en (350, 345) | le Feu au centre : trois bûches en étoile, flammes selon les braises |
| Tas de bois | (410, 385) | bûches empilées, cinq hauteurs |
| Tas de pierres | (290, 390) | galets, quatre hauteurs |
| Chantier | (455, 300) | piquets et ficelle ; échafaudage quand un chantier est ouvert |
| Verger | vingt places : x = 70 + 42 × i (i = 0…4), y = 130 + 44 × j (j = 0…3), remplies par rangées | herbe plus claire, clôture basse |
| Prairie | ellipse centrée en (190, 485), rayons 160 × 80 | herbe piquetée |

**Sentiers** (trait `--terre` de 12 px, cerné) :

| Sentier | Tracé | Visible |
|---|---|---|
| de la maison | `M 400,600 C 390,520 370,430 352,365` | toujours |
| du Verger | `M 338,335 C 300,290 270,240 235,215` | toujours |
| de la rivière | vers le gué G2 `M 368,345 C 440,340 520,350 560,362` tant qu'il n'y a pas de pont ; ensuite vers le gué du pont : G1 `M 360,330 C 380,260 400,200 428,157`, G2 `M 368,345 C 440,340 520,350 578,365`, G3 `M 365,360 C 480,430 660,500 800,517` | toujours |
| d'en face | du gué du pont au carrefour (820, 330) : depuis G1 `M 428,157 C 560,150 720,240 820,330` ; G2 `M 578,365 C 660,350 750,335 820,330` ; G3 `M 800,517 C 830,450 830,390 820,330` | rive ouverte |
| de la colline | `M 820,330 C 880,280 950,230 1010,180` | colline ouverte |
| des premières fois | ligne pointillée fine reliant les cairns dans l'ordre des dates | déblocage `sentierPremieresFois` |

**Emplacements d'ouvrage.** Chaque ouvrage a un genre de pose (§ 9.4).

| Genre | Emplacements (x, y) | Condition |
|---|---|---|
| gué (pont) | G1 (428, 157) · G2 (578, 365) · G3 (800, 517) | — |
| rive (moulin, embarcadère) | B1 (385, 175) · B2 (520, 300) · B3 (615, 475) · B4 (740, 560) | — |
| terre | Prairie : P1 (90, 430) · P2 (250, 440) · P3 (140, 540) · P4 (300, 545) ; clairière : C1 (255, 330) · C2 (440, 450) · C3 (300, 265) | — |
| terre | rive d'en face : R1 (640, 120) · R2 (720, 260) · R3 (900, 420) · R4 (1040, 470) | rive ouverte |
| terre | colline : K1 (1010, 160) · K2 (1110, 250) · K3 (930, 215) | colline ouverte |
| autour du Feu | FEU (350, 345) | banc réel seulement |

Un emplacement libre se montre, pendant une signature, par un rond de
terre battue de 30 px de rayon cerné de pointillés ; un emplacement pris ne
se propose plus.

**Ce qui apparaît quand la famille bâtit.**

| Objet | Apparition | Dessin (origine au pied, au centre) |
|---|---|---|
| Échafaudage | à l'ouverture d'un chantier, au Chantier | quatre perches, deux planches, une échelle ; à l'intérieur, la forme 1 de l'ouvrage en pointillé ; il se remplit de bas en haut selon `bûches / coût` (quatre paliers : 0, 25, 50, 75 %) ; un drapeau de papier quand il est prêt |
| Ouvrage | à la signature de l'emplacement | boîte de 64 × 56 (petit), 110 × 90 (ouvrage), 150 × 130 (grand) ; la forme choisie ; la pièce peinte (toit, bardage ou tablier) prend la teinte ; le détail s'accroche au point haut ; la plantation se dessine au pied ; l'enseigne au-dessus de la porte ; le nom en Caveat 16 px dessous, sur un ruban de papier ; « sans nom » en encre douce s'il attend |
| Ouvrage sans emplacement | à côté du Chantier (510, 290), sur des tréteaux | même dessin à 70 % |
| Zone ouverte | à l'inauguration | les hachures s'effacent, le sentier se trace, le nom de la zone s'écrit en Caveat 20 px, incliné |
| Arbre | à l'enracinement, à sa place au Verger | tronc de 8 × 22, houppier de 34 px selon l'essence (§ 9.3), nœud de ruban à la couleur de l'habitant à mi-tronc, fruits en saison |
| Banc et oiseaux du Verger | déblocage `vergerBanc` | petit banc en (150, 300), trois oiseaux posés sur la clôture |
| Cairn | à sa pose (x, y) | quatre galets empilés (22 × 30) ; tant qu'il n'a pas de position, il attend près du Feu en (380, 320) ; fanion triangulaire à la couleur du ruban portant la marque ; un second fanion, plus petit et plus bas, par « montré par » |
| Fleur | à chaque fleur, dans la Prairie | position du rang *n* (à partir de 0) : angle = *n* × 137,5°, rayon = 9 × √*n*, soit x = 190 + 2 × r × cos, y = 485 + r × sin ; tige de 10 px, cinq pétales à la couleur du **donneur**, cœur à la couleur du **receveur**, cernés ; une fleur qui tomberait à moins de 34 px d'un ouvrage est repoussée de 34 px vers l'extérieur |
| Pré fleuri | déblocage `preFleuri` | la Prairie s'élargit (rayons 190 × 95), semis de petites fleurs blanches, trois papillons immobiles |
| Empreinte | à chaque « J'ai vu que… » | deux pas (ovales de 5 × 8, décalés) à la couleur du ruban du premier participant, cernés ; la *n*ᵉ se place à 30 + 24 × *n* px du Feu le long du sentier de la maison, puis de la rivière, puis d'en face ; seules les 30 dernières se dessinent ; au bout du dernier sentier ouvert, on repart du Feu, décalé de 8 px |
| Lanterne | une par braise en trop | petit fût et globe `--lueur` ; places : tous les 36 px le long des sentiers visibles, dans l'ordre maison, rivière, Verger, d'en face, colline ; 40 au plus |
| Sentier éclairé, vue de nuit | déblocage `sentierEclaire` | le bouton lune du rail voile la carte de nuit (`#22304A`, 72 %) ; lanternes, Feu et fenêtres des ouvrages restent en lueur |
| Soleil | journée à toutes mains | disque `--lueur` de 28 px qui monte de (120, 70) à (120, 34), huit rayons courts ; il reste jusqu'au lendemain |
| Animal | carte réussie | dessin de 26 à 34 px à la place indiquée au § 9.6 |

**Saisons** (`data-saison`) :

| Variable | hiver | printemps | été | automne |
|---|---|---|---|---|
| `--sol` | `#E4E6DC` | `#A9C283` | `#B4BE72` | `#C9B77A` |
| `--sol-ombre` | `#C9D2C4` | `#8BAA6A` | `#94A35C` | `#AE9A5E` |
| `--feuillage` | `#6F8572` | `#6FA05C` | `#4F7B4A` | `#C7772E` |
| `--eau` | `#9FB9C4` | `#8DB4BC` | `#7FAFC0` | `#86A6AD` |
| `--ciel` | `#E9EEF0` | `#EAF1EC` | `#F3EBD3` | `#EFE6D6` |
| Marques propres | feuillus nus, six plaques de neige, bord de glace sur la rivière | fleurs roses sur les arbres du Verger | fruits aux arbres, carré de blé en (60, 380) | quelques feuilles au sol, fruits tombés |

Le démonstrateur s'ouvre donc en **hiver** : sol pâle, arbres nus, et le Feu
pour seule tache chaude.

**Voiles.** *Brume* : la carte perd 60 % de sa saturation (`filter:
saturate(.4)` sur le groupe), trois bancs elliptiques `#E6EAE7` (opacités
0,85, 0,7, 0,55) la traversent, immobiles ; le Feu reste visible. C'est une
belle image, pas une alerte : aucun pictogramme d'avertissement. *Pause* :
voile `#E6EAE7` à 50 %, un croissant de lune en haut à droite. *Nuit* :
voile `#22304A` à 72 %.

### 6.5 Médaillons et marques

Un médaillon est un disque de 72 px (56 px au rail, 40 px dans les lignes)
à la couleur du ruban, cerné de brou, portant la marque en trait rond de
5 px. Il n'y a ni visage dessiné ni photo. Marques (`viewBox="0 0 48 48"`,
tracé indicatif, à garder d'allure manuscrite) :

| Habitant | Marque | Tracé |
|---|---|---|
| Zoé | spirale | `M24 25 c0-3 5-3 5 1 c0 6-10 6-10-1 c0-9 15-9 15 1 c0 12-20 12-20-2 c0-13 24-13 25 2` |
| Malo | éclair | `M30 6 L16 26 L27 26 L18 42` |
| Léna | croissant et point | `M31 8 a16 16 0 1 0 8 26 a12 12 0 1 1 -8 -26` et un point en (35, 14) |
| Aurélie | feuille | `M10 38 C10 18 26 8 40 10 C40 28 28 40 10 38 M10 38 L30 20` |
| David | équerre | `M12 10 L12 38 L40 38 M12 28 L22 38` |
| Invité | rond ouvert | `M34 14 a14 14 0 1 0 4 10` |

États du médaillon : *choisi* (soulevé de 4 px, anneau de brou de 3 px),
*bras pleins* (deux bras en arc portant trois bûches, de part et d'autre),
*absent* (hachures de papier, opacité 0,5), *Gardien* (petite flamme en
haut à droite).

### 6.6 Pictogrammes

Tous sur une grille de 48 × 48, trait de brou de 2,5 px, **un seul aplat de
couleur** par pictogramme, pas de texte. Chacun a une phrase dite (§ 9.1).

| Groupe | Pictogrammes à dessiner |
|---|---|
| Matières | bûche (rondin vu de biais, cernes) · pierre (galet) · braise (flamme à trois langues) · fleur (cinq pétales) · goutte |
| Coups de main | poule · assiette et couverts (table) · pile d'assiettes (débarrasser) · seau à épluchures (compost) · panier de lave-vaisselle · corde à linge · fagot porté (bois) · arrosoir · panier de rangement · balai et aspirateur · tartine et bol (goûter) · hublot de machine · lavabo · casserole fumante · tournevis et marteau croisés · cabas · volant · enveloppe · drap plié · gâteau · brouette et paille (poulailler) · poêle à bois · aiguille et bouton · ampoule · fer à repasser |
| Moments | table à plusieurs couverts · livre ouvert et deux têtes · dé et pion · chaussures de marche |
| Gestes | œil · fleur tendue (offrir) · deux mains sur une pierre (réparer) · pousse à deux feuilles · fagot (brassée) · panier (Cueillette) |
| Tailles | petite, moyenne, grande bûche |
| Veillée | pouce levé · pouce de côté · dos de carte (feuille de chêne) · plume (signature) · trois paniers (petite, bonne, grande semaine) |
| Outils | oreille · lune · sablier · carnet · livre (Journal) · établi (Atelier) · échafaudage (Chantier) |
| Carnet ★ | trois états de tuile : contour, demi-teinte, plein avec petit cairn |

**Sobriété.** Pas plus de trois couleurs vives à l'écran hors de la carte ;
aucun pictogramme animé au repos ; aucun badge, aucune étoile de
récompense, aucun chiffre en pastille rouge. Le seul ★ du produit est celui
des savoir-faire, dessiné comme une marque de tâcheron (une petite étoile à
cinq traits, à l'encre), pas comme une récompense.

## 7. Scénario du mode Récit

Trente pas. Chaque pas donne la date simulée, l'écran à montrer, la légende
(et sa réplique, en italique), la liste ordonnée des événements à passer à
`FQMoteur.appliquer`, et l'état attendu **après** le pas. Le commentaire à
droite d'un événement est l'effet que le moteur doit produire.

**Règles de lecture.**

- Le démonstrateur atteint le pas *n* en **rejouant** depuis l'état initial
  tous les événements des pas 1 à *n* : « Précédent » et « Aller à… » ne
  demandent donc aucun état enregistré.
- L'état attendu se lit : bûches, pierres, braises et lanternes au tas ;
  chantier (bûches, pierres, braises sur leur coût) ; gouttes par habitant
  (Z Zoé, M Malo, L Léna, A Aurélie, D David ; « — » : pas de pousse) ;
  nombres de fleurs, d'empreintes, de cairns, d'arbres, d'ouvrages
  inaugurés, d'animaux ; « comptés » : coups de main comptés ce jour-là
  pour chacun (au grain du jour : brassée prise) ; soleil ; Gardien ;
  « tour → » : le prochain à signer ; carte en cours ; grain ; brume.
- Menu « Aller à… » de la régie : J0 → pas 1 ; lundi → 3 ; mardi → 6 ;
  mercredi → 8 ; jeudi → 10 ; vendredi → 11 ; samedi → 13 ; dimanche → 14 ;
  la Veillée → 15 ; mois 1 → 21 ; mois 3 → 24 ; mois 6 → 27 ; mois 12 → 29.
- En passant du mode Récit au mode Libre, on garde l'état du pas en cours.
- Pendant un pas de Veillée (15 à 20), l'écran Veillée montre le temps
  indiqué, déjà joué ; la navigation du produit reste libre.
- Les voix des fleurs du 16 janvier et du 10 avril, que le récit ne cite
  pas, sont des compléments de démonstration.

#### Pas 1 — dimanche 10 janvier 2027 (J0) · écran : Atelier

> Trente minutes après le déjeuner : chacun dessine sa marque au doigt. Léna trace la sienne en vingt secondes, puis refait celles des quatre autres.

Aucun événement.

**État attendu :** bûches **0** · pierres **0** · braises **3** · lanternes 0 · chantier ruche 0/50, 0/3, 3/3 · gouttes Z0 M0 L0 A0 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 2 — dimanche 10 janvier (J0) · écran : Vallée

> Cinq habitants, huit besoins du jour, trois accords, une pousse chacun. Premier chantier, au vote : la ruche ; Zoé, la plus jeune, est Gardienne.

Aucun événement.

**État attendu :** bûches **0** · pierres **0** · braises **3** · lanternes 0 · chantier ruche 0/50, 0/3, 3/3 · gouttes Z0 M0 L0 A0 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 3 — lundi 11 janvier, 7 h 20 · écran : Vallée

> Zoé, en pyjama et en bottes, revient du poulailler, touche son visage, puis la poule. Appui long : « Zoé a six ans. Pour des petites mains, c'est un plus gros travail. À huit ans, ça s'arrête. »
> *— Deux bûches ! Pourquoi deux ? demande Malo. Moi j'en aurais une.*

```js
{t: "date", d: "2027-01-11"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
```

**État attendu :** bûches **2** · pierres **0** · braises **3** · lanternes 0 · chantier ruche 2/50, 0/3, 3/3 · gouttes Z0 M0 L0 A0 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z1 M0 L0 A0 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 4 — lundi 11 janvier, le soir · écran : Cueillette

> Malo met la table, Zoé débarrasse, puis vide le lave-vaisselle avec sa mère : c'est son troisième coup de main. Elle veut encore balayer : « Tes bras sont pleins. »
> *— Balaie si tu veux, dit Aurélie. La Vallée le saura. Elle ne le compte pas, c'est tout.*

```js
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "coup", h: ["zoe", "aurelie"], g: "lave_vaisselle", besoin: "lave_vaisselle"}   // +3 bûches (à plusieurs)
{t: "coup", h: ["zoe"], g: "aspirateur"}   // 0 bûche : bras pleins, le geste entre au Journal
```

**État attendu :** bûches **8** · pierres **0** · braises **3** · lanternes 0 · chantier ruche 8/50, 0/3, 3/3 · gouttes Z0 M0 L0 A0 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z3 M1 L0 A1 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 5 — lundi 11 janvier, après le dîner · écran : Vallée

> David a rentré le bois ; Zoé saisit le repas pour sa mère. Le dîner pris ensemble nourrit le Feu, et quatre pousses reçoivent leur goutte.

```js
{t: "coup", h: ["david"], g: "bois", besoin: "bois"}   // +2 bûches
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "braise", m: "repas"}   // +1 braise
{t: "goutte", h: "zoe"}
{t: "goutte", h: "malo"}
{t: "goutte", h: "aurelie"}
{t: "goutte", h: "lena"}
```

**État attendu :** bûches **13** · pierres **0** · braises **4** · lanternes 0 · chantier ruche 13/50, 0/3, 4/3 · gouttes Z1 M1 L1 A1 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z3 M1 L0 A2 D1 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 6 — mardi 12 janvier · écran : Vallée

> Six coups de main, dont le linge étendu par David. Au dîner, son téléphone sonne ; il répond, puis sort finir son appel.
> *— Papa, l'accord.*

```js
{t: "date", d: "2027-01-12"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "coup", h: ["david"], g: "linge", besoin: "linge"}   // +2 bûches
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "compost", besoin: "compost"}   // +1 bûche
{t: "braise", m: "repas"}   // +1 braise
```

**État attendu :** bûches **24** · pierres **0** · braises **5** · lanternes 0 · chantier ruche 24/50, 0/3, 5/3 · gouttes Z1 M1 L1 A1 D0 · fleurs 0 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M2 L0 A1 D1 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 7 — mardi 12 janvier, le soir · écran : Vallée

> Zoé touche la fleur, puis le visage de Malo, qui a décoincé pour elle le loquet gelé du poulailler. La fleur pousse dans la Prairie.
> *— T'as dit quoi dedans ? — C'est secret jusqu'à dimanche.*

```js
{t: "fleur", de: "zoe", a: "malo", voix: "Merci Malo pour le loquet qui était tout gelé."}   // une fleur dans la Prairie
{t: "goutte", h: "zoe"}
{t: "goutte", h: "malo"}
{t: "goutte", h: "david"}
```

**État attendu :** bûches **24** · pierres **0** · braises **5** · lanternes 0 · chantier ruche 24/50, 0/3, 5/3 · gouttes Z2 M2 L1 A1 D1 · fleurs 1 · empreintes 0 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M2 L0 A1 D1 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 8 — mercredi 13 janvier · écran : Vallée

> Personne n'a rien demandé à Malo. Il touche l'œil, parle, choisit la taille moyenne : une empreinte apparaît sur le sentier.
> *« J'ai vu que l'eau des poules était gelée, alors j'ai cassé la glace et j'ai mis de l'eau tiède. »*

```js
{t: "date", d: "2027-01-13"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "vu", h: ["malo"], taille: 2, voix: "J'ai vu que l'eau des poules était gelée, alors j'ai cassé la glace et j'ai mis de l'eau tiède."}   // empreinte, +2 bûches
```

**État attendu :** bûches **28** · pierres **0** · braises **5** · lanternes 0 · chantier ruche 28/50, 0/3, 5/3 · gouttes Z2 M2 L1 A1 D1 · fleurs 1 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z1 M1 L0 A0 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 9 — mercredi 13 janvier, le soir · écran : Vallée

> Malo rentre le bois avec David : deux bûches, plus une parce qu'ils sont deux. Puis la table, le repas, et une histoire du soir.

```js
{t: "coup", h: ["malo", "david"], g: "bois", besoin: "bois"}   // +3 bûches (à plusieurs)
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "braise", m: "repas"}   // +1 braise
{t: "braise", m: "histoire"}   // +1 braise
{t: "goutte", h: "zoe"}
{t: "goutte", h: "malo"}
{t: "goutte", h: "aurelie"}
```

**État attendu :** bûches **37** · pierres **0** · braises **7** · lanternes 0 · chantier ruche 37/50, 0/3, 7/3 · gouttes Z3 M3 L1 A2 D1 · fleurs 1 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M3 L0 A1 D1 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 10 — jeudi 14 janvier, 18 h 40 · écran : Vallée

> Malo fait tomber la tour en Kapla de Zoé. On se sépare ; dix minutes plus tard il l'aide à la refaire, plus haute, et ils touchent la pierre, leurs deux visages.
> *— L'accord. On se sépare.*

```js
{t: "date", d: "2027-01-14"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "coup", h: ["david"], g: "bois", besoin: "bois"}   // +2 bûches
{t: "coup", h: ["malo"], g: "compost", besoin: "compost"}   // +1 bûche
{t: "reparation", h: ["malo", "zoe"]}   // +1 pierre
{t: "braise", m: "repas"}   // +1 braise
{t: "goutte", h: "zoe"}
{t: "goutte", h: "malo"}
{t: "goutte", h: "lena"}
```

**État attendu :** bûches **48** · pierres **1** · braises **8** · lanternes 0 · chantier ruche 48/50, 1/3, 8/3 · gouttes Z4 M4 L2 A2 D1 · fleurs 1 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M2 L0 A1 D1 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 11 — vendredi 15 janvier, 7 h 40 · écran : Chantier

> Les poules de Zoé font passer le tas à 50 : le bois de la ruche est complet.
> *— Il manque des pierres, dit Malo. Une sur trois. — Je peux me disputer avec toi ? — Non, dit David.*

```js
{t: "date", d: "2027-01-15"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
```

**État attendu :** bûches **50** · pierres **1** · braises **8** · lanternes 0 · chantier ruche 50/50, 1/3, 8/3 · gouttes Z4 M4 L2 A2 D1 · fleurs 1 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z1 M0 L0 A0 D0 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 12 — vendredi 15 janvier, le soir · écran : Vallée

> David répare la porte du poulailler ; vingt minutes plus tard, c'est Léna qui visse la charnière, et Zoé tape : deux visages, l'outil. Chacun des cinq a fait un coup de main : journée à toutes mains.
> *— T'es obligée de le mettre ? — Oui. T'as tenu la porte.*

```js
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "compost", besoin: "compost"}   // +1 bûche
{t: "coup", h: ["david", "lena"], g: "reparer"}   // +4 bûches (à plusieurs) ; carnet de Léna : reparer « avec quelqu'un », montré par David ; toutes mains +5
{t: "braise", m: "repas"}   // +1 braise
{t: "goutte", h: "zoe"}
{t: "goutte", h: "malo"}
{t: "goutte", h: "aurelie"}
```

**État attendu :** bûches **66** · pierres **1** · braises **9** · lanternes 0 · chantier ruche 66/50, 1/3, 9/3 · gouttes Z5 M5 L2 A3 D1 · fleurs 1 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M2 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 13 — samedi 16 janvier · écran : Vallée, puis Atelier

> Aurélie travaille jusqu'à 19 h 45. David et Malo vont à la déchetterie, Malo saisit le lave-vaisselle pour Léna, Aurélie laisse une fleur à David ; à l'Atelier, elle sera « absente » le samedi, à partir du suivant.
> *— On n'a pas le soleil, dit Malo. Maman a rien fait. — Maman a travaillé toute la journée.*

```js
{t: "date", d: "2027-01-16"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "coup", h: ["david", "malo"], g: "courses"}   // +4 bûches (à plusieurs)
{t: "coup", h: ["lena"], g: "lave_vaisselle", besoin: "lave_vaisselle"}   // +2 bûches
{t: "coup", h: ["zoe"], g: "table", besoin: "table"}   // +2 bûches (petites mains)
{t: "coup", h: ["david"], g: "repas"}   // +3 bûches
{t: "braise", m: "repas"}   // +1 braise
{t: "fleur", de: "aurelie", a: "david", voix: "Merci pour la soupe qui m'attendait."}   // une fleur dans la Prairie
{t: "goutte", h: "zoe"}
{t: "goutte", h: "david"}
{t: "presence_reguliere", h: "aurelie", jour: 6, absent: true}   // vaut à partir du lendemain
```

**État attendu :** bûches **79** · pierres **1** · braises **10** · lanternes 0 · chantier ruche 79/50, 1/3, 10/3 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M1 L1 A0 D2 · soleil non · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 14 — dimanche 17 janvier · écran : Vallée

> Aurélie plie le linge sur le canapé ; Léna s'assoit et plie en parlant de son amie Jade. Journée à toutes mains, un repas, un jeu de société.

```js
{t: "date", d: "2027-01-17"}
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["aurelie", "lena"], g: "linge", besoin: "linge"}   // +3 bûches (à plusieurs) ; carnet de Léna : linge « avec quelqu'un », montré par Aurélie
{t: "coup", h: ["david"], g: "bois", besoin: "bois"}   // +2 bûches ; toutes mains +5
{t: "braise", m: "repas"}   // +1 braise
{t: "coup", h: ["zoe"], g: "debarrasser", besoin: "debarrasser"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "compost", besoin: "compost"}   // +1 bûche
{t: "braise", m: "jeu"}   // +2 braises
{t: "coup", h: ["malo"], g: "poules", besoin: "poules_soir"}   // +1 bûche
```

**État attendu :** bûches **96** · pierres **1** · braises **13** · lanternes 0 · chantier ruche 96/50, 1/3, 13/3 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 15 — dimanche 17 janvier, 18 h 30 · écran : Veillée, étape 1

> La première Veillée. Zoé, Gardienne, allume le Feu.

```js
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
```

**État attendu :** bûches **96** · pierres **1** · braises **16** · lanternes 0 · chantier ruche 96/50, 1/3, 16/3 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 16 — dimanche 17 janvier · écran : Veillée, étapes 2 et 3

> On écoute Malo et son eau gelée, puis les fleurs de la semaine. Malo rougit.
> *« Merci Malo pour le loquet qui était tout gelé. »*

```js
{t: "ecoute"}
```

**État attendu :** bûches **96** · pierres **1** · braises **16** · lanternes 0 · chantier ruche 96/50, 1/3, 16/3 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 17 — dimanche 17 janvier · écran : Veillée, étape 4

> Les accords, pouces levés : la table sans écran vaut une pierre, « on se sépare, puis on répare » deux, le panier une. Avec celle de jeudi, cinq pierres.
> *— Papa a répondu au téléphone mardi. — C'est vrai.*

```js
{t: "accord", a: "a1", tenu: false}   // +1 pierre
{t: "accord", a: "a2", tenu: true}   // +2 pierres
{t: "accord", a: "a3", tenu: false}   // +1 pierre
```

**État attendu :** bûches **96** · pierres **5** · braises **16** · lanternes 0 · chantier ruche 96/50, 5/3, 16/3 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 0 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Zoé · carte — · grain geste · brume non.

#### Pas 18 — dimanche 17 janvier · écran : Veillée, étape 5 (inauguration)

> La ruche est payée : il reste 46 bûches, 2 pierres, 13 braises. Zoé la pose dans la Prairie, Malo choisit un tronc creux, Léna soupire et donne le nom.
> *— … Le Bzzness.*

```js
{t: "inaugurer"}   // −50 bûches, −3 pierres, −3 braises ; tour : emplacement Zoé, forme Malo, nom Léna
{t: "signer", o: "ruche", choix: "emplacement", valeur: "P2"}   // signé par Zoé
{t: "signer", o: "ruche", choix: "forme", valeur: "tronc"}   // signé par Malo
{t: "signer", o: "ruche", choix: "nom", valeur: "Le Bzzness"}   // signé par Léna
```

**État attendu :** bûches **46** · pierres **2** · braises **13** · lanternes 0 · chantier aucun · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 1 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Aurélie · carte — · grain geste · brume non.

#### Pas 19 — dimanche 17 janvier · écran : Veillée, étape 5 (vote)

> Crêpes. Prochain chantier : le pont, quatre voix contre une — celle de Léna, pour le kiosque.

```js
{t: "proposer", h: "lena", o: "kiosque"}
{t: "voter", voix: {zoe: "pont", malo: "pont", lena: "kiosque", aurelie: "pont", david: "pont"}}   // pont (4 voix) : 150 bûches, 10 pierres, 6 braises
```

**État attendu :** bûches **46** · pierres **2** · braises **13** · lanternes 0 · chantier pont 46/150, 2/10, 13/6 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 1 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Zoé · tour → Aurélie · carte — · grain geste · brume non.

#### Pas 20 — dimanche 17 janvier · écran : Veillée, étapes 6 et 7

> Aucune pousse n'a encore quinze gouttes. Zoé tire la carte : le hérisson ; Malo sera Gardien.

```js
{t: "carte_tirer", c: "herisson"}
{t: "veillee_clore"}   // Gardien suivant : Malo
```

**État attendu :** bûches **46** · pierres **2** · braises **13** · lanternes 0 · chantier pont 46/150, 2/10, 13/6 · gouttes Z6 M5 L2 A3 D2 · fleurs 2 · empreintes 1 · cairns 0 · arbres 0 · ouvrages 1 · animaux 0 · comptés Z2 M3 L1 A1 D1 · soleil oui · Gardien Malo · tour → Aurélie · carte herisson · grain geste · brume non.

#### Pas 21 — dimanche 31 janvier (mois 1) · écran : Veillée, étape 5

> Le pont est payé : le tour donne l'emplacement à Aurélie, la forme à David, la couleur à Zoé, le détail à Malo et le nom à Léna. La porte claque, le pont reste sans nom ; appui long sur le tour : « On habite ici, donc on choisit. Personne ne gagne sa place. »
> *— Elle a presque rien fait ! Moi je nourris les poules tous les soirs et c'est ELLE qui donne le nom ? Encore ?*

```js
{t: "ellipse", id: "e1"}   // état de saut (§ 8.2) ; brume non
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
{t: "ecoute"}
{t: "accord", a: "a1", tenu: false}   // +1 pierre
{t: "accord", a: "a2", tenu: true}   // +2 pierres
{t: "accord", a: "a3", tenu: false}   // +1 pierre
{t: "inaugurer"}   // −150 bûches, −10 pierres, −6 braises ; tour : emplacement Aurélie, forme David, couleur Zoé, detail Malo, nom Léna ; la rive d'en face s'ouvre
{t: "signer", o: "pont", choix: "emplacement", valeur: "G2"}   // signé par Aurélie
{t: "signer", o: "pont", choix: "forme", valeur: "arche"}   // signé par David
{t: "signer", o: "pont", choix: "couleur", valeur: "rose"}   // signé par Zoé
{t: "signer", o: "pont", choix: "detail", valeur: "girouette"}   // signé par Malo
{t: "zone_nommer", z: "rive", nom: "La Rive aux Noisetiers"}   // nommée par Aurélie
{t: "voter", voix: {zoe: "moulin", malo: "moulin", aurelie: "moulin", david: "refuge"}}   // moulin (3 voix) : 150 bûches, 10 pierres, 6 braises
{t: "pousse_reponse", h: "zoe", tient: false}   // pas encore : seuil 20
{t: "carte_bilan", reussie: true}   // réussie : un animal s'installe
{t: "carte_tirer", c: "blaireau"}
{t: "veillee_clore"}   // Gardien suivant : Aurélie
```

**État attendu :** bûches **26** · pierres **1** · braises **14** · lanternes 19 · chantier moulin 26/150, 1/10, 14/6 · gouttes Z15 M11 L5 A8 D4 · fleurs 7 · empreintes 4 · cairns 0 · arbres 0 · ouvrages 2 · animaux 2 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Aurélie · tour → David · carte blaireau · grain geste · brume non.

#### Pas 22 — mercredi 3 février · écran : Chantier (cartel du pont)

> Le tour de Léna était gardé. Elle descend chercher un yaourt, regarde la tablette, touche son visage et dit au micro : « Pont Malo. »
> *— Comme ça t'arrêtes de râler.*

```js
{t: "ellipse", id: "e2"}   // état de saut (§ 8.2) ; brume non
{t: "signer", o: "pont", choix: "nom", valeur: "Pont Malo"}   // signé par Léna
```

**État attendu :** bûches **53** · pierres **1** · braises **19** · lanternes 19 · chantier moulin 53/150, 1/10, 19/6 · gouttes Z18 M12 L5 A9 D4 · fleurs 8 · empreintes 5 · cairns 0 · arbres 0 · ouvrages 2 · animaux 2 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Aurélie · tour → David · carte blaireau · grain geste · brume non.

#### Pas 23 — dimanche 7 février · écran : Veillée, étape 6

> À quinze gouttes, la Veillée avait répondu « pas encore » : cinq de plus. Ce soir, la pousse de Zoé est enracinée : un pommier à ruban jaune, premier arbre du Verger ; et l'accord du panier, non tenu deux semaines de suite, est réécrit.

```js
{t: "ellipse", id: "e3"}   // état de saut (§ 8.2) ; brume non
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
{t: "ecoute"}
{t: "accord", a: "a1", tenu: true}   // +2 pierres
{t: "accord", a: "a2", tenu: false}   // +1 pierre
{t: "accord", a: "a3", tenu: false}   // +1 pierre ; deuxième semaine de suite : à réécrire
{t: "accord_reecrire", a: "a3", texte: "Les soirs d'école, à 21 h, les téléphones dorment au panier, parents compris.", consequence: "le lendemain, panier à 20 h 30"}   // accord réécrit, compteur remis à zéro
{t: "pousse_reponse", h: "zoe", tient: true}   // enracinée : un arbre au Verger
{t: "pousse_choisir", h: "zoe", habitude: "dents"}
{t: "carte_bilan", reussie: true}   // réussie : un animal s'installe
{t: "carte_tirer", c: "rouge_gorge"}
{t: "veillee_clore"}   // Gardien suivant : David
```

**État attendu :** bûches **88** · pierres **5** · braises **20** · lanternes 26 · chantier moulin 88/150, 5/10, 20/6 · gouttes Z0 M14 L6 A11 D5 · fleurs 10 · empreintes 6 · cairns 0 · arbres 1 · ouvrages 2 · animaux 3 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien David · tour → David · carte rouge_gorge · grain geste · brume non.

#### Pas 24 — dimanche 7 mars (mois 3) · écran : Vallée dans la brume, puis Veillée

> Inventaire au magasin, cuisine à livrer : neuf jours sans une saisie, pas de Veillée le 28. Zoé touche la tablette ; à la Veillée, chacun ajoute ses trois coups de main oubliés — 22 bûches — et l'on décide de passer au grain du jour.
> *« La brume se lève. Rien n'a bougé. »*

```js
{t: "ellipse", id: "e4"}   // état de saut (§ 8.2) ; brume oui
{t: "coup", h: ["zoe"], g: "poules", besoin: "poules_matin"}   // +2 bûches (petites mains)
{t: "coup", h: ["malo"], g: "table", besoin: "table"}   // +1 bûche
{t: "coup", h: ["aurelie"], g: "repas"}   // +3 bûches
{t: "braise", m: "repas"}   // +1 braise
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
{t: "ecoute"}
{t: "recolte", h: ["zoe"], g: "poules"}   // +2
{t: "recolte", h: ["zoe"], g: "table"}   // +2
{t: "recolte", h: ["zoe"], g: "debarrasser"}   // +2
{t: "recolte", h: ["malo"], g: "poules"}   // +1
{t: "recolte", h: ["malo"], g: "compost"}   // +1
{t: "recolte", h: ["malo"], g: "bois"}   // +2
{t: "recolte", h: ["lena"], g: "lave_vaisselle"}   // +2
{t: "recolte", h: ["lena"], g: "table"}   // +1
{t: "recolte", h: ["lena"], g: "compost"}   // +1
{t: "recolte", h: ["aurelie"], g: "linge"}   // +2
{t: "recolte", h: ["aurelie"], g: "table"}   // +1
{t: "recolte", h: ["aurelie"], g: "poules"}   // +1
{t: "recolte", h: ["david"], g: "bois"}   // +2
{t: "recolte", h: ["david"], g: "compost"}   // +1
{t: "recolte", h: ["david"], g: "debarrasser"}   // +1
{t: "accord", a: "a1", tenu: false}   // +1 pierre
{t: "accord", a: "a2", tenu: true}   // +2 pierres
{t: "accord", a: "a3", tenu: false}   // +1 pierre
{t: "carte_bilan", reussie: false}   // pas cette fois : la carte retourne au paquet
{t: "carte_tirer", c: "lucioles"}
{t: "grain_decider", vers: "jour", accepte: true}   // grain « jour » dès le lendemain
{t: "veillee_clore"}   // Gardien suivant : Léna
```

**État attendu :** bûches **122** · pierres **8** · braises **20** · lanternes 56 · chantier refuge 122/300, 8/20, 20/12 · gouttes Z13 M8 L9 A13 D6 · fleurs 17 · empreintes 12 · cairns 1 · arbres 2 · ouvrages 3 · animaux 5 · comptés Z1 M1 L0 A1 D0 · soleil non · Gardien Léna · tour → David · carte lucioles · grain geste (jour dès le 08/03) · brume non.

#### Pas 25 — dimanche 21 mars · écran : Album (Page d'hiver)

> Fête d'hiver. Le refuge n'est pas fini — 212 bûches sur 300, 17 pierres sur 20 : il passe la saison sans rien perdre, et l'on imprime la Page d'hiver.

```js
{t: "ellipse", id: "e5"}   // état de saut (§ 8.2) ; brume non
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
{t: "ecoute"}
{t: "accord", a: "a1", tenu: false}   // +1 pierre
{t: "accord", a: "a2", tenu: true}   // +2 pierres
{t: "accord", a: "a3", tenu: false}   // +1 pierre
{t: "fete_saison", saison: "hiver"}   // Page d'hiver créée
{t: "carte_bilan", reussie: true}   // réussie : un animal s'installe
{t: "carte_tirer", c: "castor"}
{t: "veillee_clore"}   // Gardien suivant : David
```

**État attendu :** bûches **212** · pierres **17** · braises **20** · lanternes 80 · chantier refuge 212/300, 17/20, 20/12 · gouttes Z6 M12 L10 A14 D6 · fleurs 21 · empreintes 16 · cairns 2 · arbres 3 · ouvrages 3 · animaux 7 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien David · tour → David · carte castor · grain jour · brume non.

#### Pas 26 — samedi 10 avril · écran : Vallée

> Aurélie rentre à 20 h : le couvert est mis, il y a des pâtes au pesto, et personne n'avait rien demandé. Sur la tablette, une empreinte, un cairn — premier repas sans adulte, Léna — et, dans le carnet de Malo, « avec quelqu'un, montré par Léna ».
> *« J'ai vu qu'il était sept heures et que Papa était encore à l'atelier, alors on a fait des pâtes avec Malo. Zoé a mis la table. C'est Malo qui a égoutté. »*

```js
{t: "ellipse", id: "e6"}   // état de saut (§ 8.2) ; brume non
{t: "vu", h: ["lena", "malo"], voix: "J'ai vu qu'il était sept heures et que Papa était encore à l'atelier, alors on a fait des pâtes avec Malo. Zoé a mis la table. C'est Malo qui a égoutté."}   // empreinte, brassées +4 bûches
{t: "brassee", h: "zoe"}   // +2 bûches
{t: "premiere_fois", h: "lena", s: "cuisiner", avec: ["malo"], libelle: "Premier repas sans adulte"}   // cairn pour Léna (cuisiner) ; carnet de Malo : cuisiner « avec quelqu'un », montré par Léna
{t: "cairn_poser", c: "c4", x: 395, y: 300}
{t: "braise", m: "repas"}   // +1 braise
{t: "fleur", de: "aurelie", a: "lena", voix: "Merci pour les pâtes. Je n'avais rien demandé."}   // une fleur dans la Prairie
{t: "fleur", de: "aurelie", a: "malo", voix: "Merci d'avoir égoutté sans te brûler."}   // une fleur dans la Prairie
{t: "fleur", de: "david", a: "zoe", voix: "Merci pour la table, elle était belle."}   // une fleur dans la Prairie
```

**État attendu :** bûches **40** · pierres **6** · braises **15** · lanternes 104 · chantier serre 40/150, 6/10, 15/6 · gouttes Z12 M14 L12 A5 D7 · fleurs 30 · empreintes 22 · cairns 4 · arbres 4 · ouvrages 4 · animaux 8 · comptés Z1 M1 L1 A0 D0 · soleil non · Gardien Malo · tour → Léna · carte ecureuil · grain jour · brume non.

#### Pas 27 — dimanche 11 juillet (mois 6) · écran : Veillée (grain de la semaine)

> La tablette vit dans un tiroir et sort le dimanche. Pour le bois, une seule question : petite, bonne ou grande semaine ?
> *— Grande, dit Zoé. — Bonne, dit Malo. On s'accorde sur « bonne » : 45 bûches.*

```js
{t: "ellipse", id: "e7"}   // état de saut (§ 8.2) ; brume non
{t: "braise", m: "repas"}   // +1 braise
{t: "braise", m: "jeu"}   // +2 braises
{t: "veillee_ouvrir", express: false}
{t: "feu"}   // +3 braises
{t: "ecoute"}
{t: "accord", a: "a1", tenu: true}   // +2 pierres
{t: "accord", a: "a2", tenu: false}   // +1 pierre
{t: "accord", a: "a3", tenu: true}   // +2 pierres
{t: "semaine", niveau: "bonne"}   // +45 bûches
{t: "gouttes_semaine", h: "zoe", n: 5}
{t: "gouttes_semaine", h: "malo", n: 4}
{t: "gouttes_semaine", h: "aurelie", n: 3}
{t: "gouttes_semaine", h: "david", n: 4}
{t: "carte_bilan", reussie: true}   // réussie : un animal s'installe
{t: "carte_tirer", c: "mesange"}
{t: "veillee_clore"}   // Gardien suivant : David
```

**État attendu :** bûches **236** · pierres **45** · braises **20** · lanternes 188 · chantier observatoire 236/300, 45/20, 20/12 · gouttes Z9 M13 L— A10 D7 · fleurs 58 · empreintes 49 · cairns 10 · arbres 11 · ouvrages 6 · animaux 18 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien David · tour → Léna · carte mesange · grain semaine · brume non.

#### Pas 28 — dimanche 11 juillet · écran : Carnet de Malo

> Six ouvrages, onze arbres, l'observatoire en cours ; en juin, Malo a fait des pâtes seul, et son cairn porte « montré par Léna ». Léna n'a plus de pousse et ne touche plus la tablette, mais elle vient à la Veillée.
> *— Parce que c'est là qu'on décide.*

Aucun événement.

**État attendu :** bûches **236** · pierres **45** · braises **20** · lanternes 188 · chantier observatoire 236/300, 45/20, 20/12 · gouttes Z9 M13 L— A10 D7 · fleurs 58 · empreintes 49 · cairns 10 · arbres 11 · ouvrages 6 · animaux 18 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien David · tour → Léna · carte mesange · grain semaine · brume non.

#### Pas 29 — dimanche 28 novembre (mois 12) · écran : Chantier (réel)

> Depuis la mi-septembre, plus rien ne se compte. Le dernier chantier n'était pas sur l'écran : quatre week-ends pour bâtir, avec David, un vrai banc circulaire autour du foyer du jardin, inauguré avec un feu.

```js
{t: "ellipse", id: "e8"}   // état de saut (§ 8.2) ; brume non
{t: "reel_inaugurer", o: "banc", nom: "Le Banc du Feu", forme: "rond", fete: "feu_jardin", gestes: [{h: "lena", geste: "a dessiné le plan"}, {h: "malo", geste: "a poncé"}, {h: "zoe", geste: "a verni ce qui était à sa hauteur"}, {h: "david", geste: "a montré"}]}   // neuvième ouvrage sur la carte
{t: "page_mois", mois: "2027-11", texte: "Quatre week-ends pour un banc. On l'a inauguré avec un feu.", premieres: ["c19", "c20", "c21"]}   // 3 cairns ajoutés
```

**État attendu :** bûches **86** · pierres **46** · braises **20** · lanternes 212 · chantier aucun · gouttes Z6 M9 L— A— D11 · fleurs 104 · empreintes 62 · cairns 21 · arbres 14 · ouvrages 9 · animaux 19 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Malo · tour → David · carte — · grain saison · brume non.

#### Pas 30 — lundi 10 janvier 2028 · écran : Album

> L'Album est imprimé : quatre pages, et la carte en affiche dans le couloir — neuf ouvrages, quatorze arbres, vingt-trois cairns, plus de cent fleurs. La tablette est éteinte ; restent la Veillée du dimanche, sans écran, et une expression de famille : « j'ai vu que ».

```js
{t: "ellipse", id: "e9"}   // état de saut (§ 8.2) ; brume non
```

**État attendu :** bûches **86** · pierres **46** · braises **20** · lanternes 212 · chantier aucun · gouttes Z6 M9 L— A— D11 · fleurs 104 · empreintes 62 · cairns 23 · arbres 14 · ouvrages 9 · animaux 19 · comptés Z0 M0 L0 A0 D0 · soleil non · Gardien Malo · tour → David · carte — · grain eteint · brume non.

## 8. États de saut

### 8.1 Principe

Le récit saute des semaines entières. Plutôt que de stocker quatre états
complets, le démonstrateur applique un événement `ellipse` : il **remplace**
les champs du tableau 8.2 et **complète** les listes de traces à partir des
tableaux 8.3 à 8.6 (« jusqu'à o3 » : les ouvrages o1 à o3 sont présents).
Tout champ non cité garde sa valeur. Après l'ellipse, R22 (déblocages)
s'applique. Les valeurs sont celles d'un grand livre hebdomadaire tenu
selon les règles (accords alternés, plafonds, coûts) ; elles concordent
avec tous les chiffres du récit.

### 8.2 Les neuf ellipses

Colonnes : e1 (avant le pas 21), e2 (22), e3 (23), e4 (24), e5 (25), e6
(26), e7 (27), e8 (29), e9 (30). « = » : inchangé.

| Champ | e1 | e2 | e3 | e4 | e5 | e6 | e7 | e8 | e9 |
|---|---|---|---|---|---|---|---|---|---|
| `date` | 2027-01-31 | 02-03 | 02-07 | 03-07 | 03-21 | 04-10 | 07-11 | 11-28 | 2028-01-10 |
| bûches | 176 | 53 | 88 | 94 | 212 | 34 | 191 | 86 | = |
| pierres | 7 | 1 | 1 | 4 | 13 | 6 | 40 | 46 | = |
| braises | 20 | 19 | 20 | 20 | 20 | 14 | 20 | 20 | = |
| lanternes | 16 | 19 | 23 | 52 | 77 | 104 | 182 | 212 | = |
| ouvrages jusqu'à | o1 | = | = | o3 | = | o4 | o6 | o8 | = |
| `chantier` | pont | moulin | = | refuge 300/20/12, ouvert 02-21 | = | serre 150/10/6, ouvert 04-04 | observatoire 300/20/12, ouvert 05-23 | banc, réel, quatre étapes faites | `null` |
| zones | = | = | = | = | = | colline ouverte, « Le Mont Poulet », par Malo, 04-04 | = | = | = |
| `tour.prochain` | 3 (Aurélie) | 4 (David) | = | 4 (David) | = | 2 (Léna) | 2 (Léna) | 4 (David) | = |
| `gardien` | lena | aurelie | = | malo | aurelie | malo | aurelie | malo | = |
| pousse de Zoé | pyjama 15/15 | 18/20 | 20/20 | dents 13/15, depuis 02-07 | linge_sale 6, depuis 03-14 | 12 | cartable 4, depuis 06-20 | devoirs 6, depuis 08-29 | = |
| pousse de Malo | cartable 11 | 12 | 14 | devoirs 8, depuis 02-14 | 12 | 14 | linge_sale 9, depuis 06-06 | gourde 9, depuis 08-01 | = |
| pousse de Léna | gourde 5 | 5 | 6 | 9 | 10 | 12 | `null` | `null` | = |
| pousse d'Aurélie | asseoir 8 | 9 | 11 | 13 | 14 | libre « Marcher dix minutes après le dîner » 5, depuis 03-28 | etabli (libellé « Ranger le bureau chaque soir ») 7, depuis 05-30 | `null` | = |
| pousse de David | coucher 4 | 4 | 5 | 6 | 6 | 7 | asseoir 3, depuis 06-27 | asseoir 11 | = |
| arbres jusqu'à | — | — | — | ar2 | ar3 | ar4 | ar11 | ar14 | = |
| cairns jusqu'à | — | — | — | c1 | c2 | c3 | c10 | c18 | c23 |
| fleurs (total) | 7 | 8 | 10 | 17 | 21 | 27 | 58 | 104 | = |
| empreintes (total) | 4 | 5 | 6 | 12 | 16 | 21 | 49 | 62 | = |
| animaux jusqu'au rang | 1 | = | = | 5 | 6 | 8 | 17 | 19 | = |
| `carte.enCours` | cigogne | blaireau | = | tortue | hirondelles | ecureuil | pic_vert | `null` | = |
| accords : `nonTenuDeSuite` a1, a2, a3 | 0, 1, 0 | 1, 0, 1 | = | 0, 1, 0 | 0, 1, 0 | 1, 0, 1 | 1, 0, 1 | = | = |
| accord a3 : version | 2 | = | = | 3 | = | = | = | = | = |
| `veillee.tenues` / `derniere` | 2 / 01-24 | 3 / 01-31 | = | 6 / 02-21 | 8 / 03-14 | 11 / 04-04 | 23 / 07-04 | 31 / 09-12 | = |
| `derniereSaisie` | 01-31 | 02-03 | 02-07 | **02-25** | 03-21 | 04-09 | 07-04 | 10-31 | 12-26 |
| grain (date d'effet) | = | = | = | = | jour (03-08) | = | semaine (05-10) | saison (09-13) | éteint (2028-01-10) |
| Pages de saison | — | — | — | — | — | = (hiver, créée au pas 25) | + printemps (06-27) | + été (09-26) | + automne (12-26) |
| pages du mois | — | — | — | — | — | — | — | octobre (10-31) | + décembre (12-26) |

Précisions. Les colonnes e2, e3, e5 et e6 reprennent, pour ce qui est
marqué « = », l'état laissé par le pas précédent (par exemple le chantier
« moulin » ouvert au pas 21, la carte tirée, le Gardien suivant). Dans e1,
le texte de l'accord a3 est la version 2 (24 janvier) : « À 21 h, les
téléphones dorment au panier, parents compris ; le vendredi et le samedi, à
22 h. » ; la version 3 est écrite au pas 23. L'absence régulière d'Aurélie
le samedi (pas 13) reste en vigueur toute l'année. Les carnets suivent les
cairns : pour chaque cairn présent, la case correspondante est « tout seul »
(avec son « montré par ») ; s'y ajoutent les deux cases « avec quelqu'un »
de Léna acquises en semaine 1, tant qu'un cairn ne les remplace pas, et, à
partir de e7, « ranger l'établi » pour David (arbre ar11).

**Contrôle du grand livre.** Pierres : 2 après la ruche ; +4 le 24 janvier,
+1 (réparation) puis +4 le 31 : 11, moins 10 pour le pont ; +4, +4, +5
jusqu'au 21 février : 14, moins 10 pour le moulin ; +4, +5, +4 jusqu'au 21
mars : 17. Chaque semaine vaut 4 ou 5 pierres parce qu'un accord non tenu
doit l'être la semaine suivante, sauf réécriture (a3, les 24 janvier et 7
février). Bûches : 46 + 66 + 64 = 176 ; 26 + 62 + 58 + 60 = 206, moins 150 ;
56 + 38 = 94 ; + 6 + 22 = 122 ; + 48 + 42 = 212. Après le pas 27 : 236 + 45 + 45 = 326, moins 300 pour l'observatoire ; 26 + 45 + 30 + 45 + 45 = 191, moins 150 pour le kiosque ; 41 + 45 = 86. Pierres : 45, puis + 4 + 5 = 54, moins 20 ; 34 + 4 + 5 + 4 + 5 = 52, moins 10 ; 42 + 4 = 46.

### 8.3 Les ouvrages bâtis

| Id | Ouvrage | Inauguré | Fête | Signatures (choix : habitant → valeur) |
|---|---|---|---|---|
| o1 | ruche | 2027-01-17 | crepes | emplacement : Zoé → P2 · forme : Malo → tronc · nom : Léna → « Le Bzzness » |
| o2 | pont | 01-31 | film_matelas | emplacement : Aurélie → G2 · forme : David → arche · couleur : Zoé → rose · détail : Malo → girouette · nom : Léna → « Pont Malo » (signé le 02-03) ; la rive est nommée par Aurélie : « La Rive aux Noisetiers » |
| o3 | moulin | 02-21 | feu_jardin | emplacement : David → B2 · forme : Zoé → eau · couleur : Malo → rouge · détail : Léna → lanterne · nom : Aurélie → « Le Moulin du Loquet » |
| o4 | refuge | 04-04 | sortie | emplacement : David → K1 · forme : Zoé → chalet · couleur : Malo → bleu · détail : Léna → cloche · plantation : Aurélie → fougeres · enseigne : David → etoile · nom : Zoé → « La Maison des Nuages » ; la colline est nommée par Malo |
| o5 | serre | 04-25 | film_matelas | emplacement : Léna → C1 · forme : Aurélie → deux_pans · couleur : David → blanc · détail : Zoé → jardiniere · nom : Malo → « La Tomaterie » |
| o6 | embarcadere | 05-23 | feu_jardin | emplacement : Léna → B4 · forme : Aurélie → barque · couleur : David → ocre · détail : Zoé → fanion · nom : Malo → « Le Port des Poules » |
| o7 | observatoire | 07-25 | sortie | emplacement : Léna → K3 · forme : Aurélie → coupole · couleur : David → vert · détail : Zoé → girouette · plantation : Malo → tournesols · enseigne : Léna → lune · nom : Aurélie → « L'Œil de la Nuit » |
| o8 | kiosque | 09-05 | film_matelas | emplacement : David → R2 · forme : Zoé → rond · couleur : Malo → rouge · détail : Léna → lanterne · nom : Aurélie → « Le Kiosque de Léna » |
| o9 | banc (réel) | 11-28 | feu_jardin | emplacement FEU, forme rond, « Le Banc du Feu » ; gestes réels : Léna a dessiné le plan, Malo a poncé, Zoé a verni ce qui était à sa hauteur, David a montré |

Seuls o1 (pas 18), o2 (pas 21 et 22) et o9 (pas 29) naissent d'événements ;
les autres arrivent par les ellipses. Les noms, formes et teintes de o3 à
o8 sont des compléments de démonstration.

### 8.4 Les arbres et les cairns

| Arbre | Planté | Habitant | Habitude | Essence |
|---|---|---|---|---|
| ar1 | 2027-02-07 | Zoé | pyjama | pommier |
| ar2 | 02-14 | Malo | cartable | poirier |
| ar3 | 03-14 | Zoé | dents | cerisier |
| ar4 | 03-28 | Aurélie | asseoir | prunier |
| ar5 | 04-11 | Malo | devoirs | noisetier |
| ar6 | 04-25 | Zoé | linge_sale | noyer |
| ar7 | 05-09 | Léna | gourde | figuier |
| ar8 | 05-30 | Aurélie | libre : « Marcher dix minutes après le dîner » | cognassier |
| ar9 | 06-06 | Malo | dents | pêcher |
| ar10 | 06-20 | Zoé | gourde | amandier |
| ar11 | 06-27 | David | etabli | châtaignier |
| ar12 | 08-01 | Malo | linge_sale | sureau |
| ar13 | 08-29 | Zoé | cartable | mirabellier |
| ar14 | 09-12 | Aurélie | etabli (« Ranger le bureau chaque soir ») | néflier |

Au 11 juillet : quatre arbres pour Zoé, trois pour Malo, deux pour Aurélie,
un pour Léna, un pour David. ar1 naît d'un événement (pas 23).

| Cairn | Date | Habitant | Savoir-faire | Montré par | x, y |
|---|---|---|---|---|---|
| c1 | 2027-02-10 | Malo | linge | David | 300, 430 |
| c2 | 03-13 | Léna | reparer | David | 470, 250 |
| c3 | 03-24 | Zoé | gouter | Léna | 120, 380 |
| c4 | 04-10 | Léna | cuisiner (« Premier repas sans adulte ») | — | 395, 300 |
| c5 | 04-28 | Léna | machine | Aurélie | 700, 180 |
| c6 | 05-12 | Aurélie | reparer | David | 520, 430 |
| c7 | 05-29 | Malo | gouter | — | 215, 365 |
| c8 | 06-09 | David | recoudre | Aurélie | 860, 300 |
| c9 | 06-19 | Malo | cuisiner | Léna | 330, 280 |
| c10 | 07-03 | Zoé | linge | Malo | 60, 330 |
| c11 | 07-21 | Léna | gateau | — | 960, 130 |
| c12 | 08-04 | Malo | reparer | David | 760, 400 |
| c13 | 08-25 | Zoé | draps | Aurélie | 160, 300 |
| c14 | 09-01 | Malo | machine | Léna | 980, 380 |
| c15 | 09-08 | Léna | repasser | Aurélie | 1090, 190 |
| c16 | 09-11 | David | repasser | Aurélie | 640, 540 |
| c17 | 10-09 | Malo | poulailler | — | 380, 520 |
| c18 | 10-23 | Léna | ampoule | David | 880, 480 |
| c19 | 11-06 | Zoé | gateau | Léna | 270, 300 |
| c20 | 11-13 | Malo | draps | — | 1120, 420 |
| c21 | 11-20 | Léna | poele | David | 250, 385 |
| c22 | 12-11 | Zoé | machine | Malo | 760, 300 |
| c23 | 12-18 | Malo | gateau | Léna | 1050, 330 |

c4 naît des événements du pas 26, c19 à c21 de la page du mois du pas 29.
Les positions sont indicatives : le constructeur peut décaler un cairn de
20 px s'il chevauche un ouvrage.

### 8.5 Les cartes tirées et les animaux

| Rang | Animal | Installé | Carte tirée le |
|---|---|---|---|
| 1 | herisson | 2027-01-24 | 01-17 (pas 20) |
| 2 | cigogne | 01-31 (pas 21) | 01-24 |
| 3 | blaireau | 02-07 (pas 23) | 01-31 (pas 21) |
| 4 | rouge_gorge | 02-14 | 02-07 (pas 23) |
| 5 | renard | 02-21 | 02-14 |
| 6 | lucioles | 03-14 | 03-07 (pas 24) |
| 7 | hirondelles | 03-21 (pas 25) | 03-14 |
| 8 | chouette | 04-04 | 03-28 |
| 9 | ecureuil | 04-11 | 04-04 |
| 10 | heron | 04-18 | 04-11 |
| 11 | abeilles | 04-25 | 04-18 |
| 12 | loutre | 05-02 | 04-25 |
| 13 | chevreuil | 05-16 | 05-09 |
| 14 | grenouilles | 05-23 | 05-16 |
| 15 | lievre | 06-06 | 05-30 |
| 16 | martin_pecheur | 06-20 | 06-06 |
| 17 | castor | 06-27 | 06-20 |
| 18 | pic_vert | 07-11 (pas 27) | 07-04 |
| 19 | mesange | 07-18 | 07-11 (pas 27) |

Cartes tirées sans succès : tortue (21 février, puis 27 juin), castor (21
mars), pic_vert (2 mai), mesange (23 mai). La tortue — « une semaine sans
dire “dépêche-toi” le matin » — ne s'installe jamais : c'est voulu. À partir du 18 juillet, elle est la
seule carte restée au paquet : elle est tirée, et y retourne, à chaque
Veillée jusqu'au 12 septembre.
`carte.reussies` contient les animaux jusqu'au rang indiqué en 8.2.

### 8.6 Fleurs et empreintes de complément

Les fleurs **nommées** sont celles des pas 7, 13 et 26. Pour atteindre le
total d'une ellipse, on ajoute des fleurs « sans voix », déjà écoutées : la
*k*ᵉ fleur de la liste (*k* à partir de 0) prend la paire `PAIRES[k mod 20]`,
et les dates sont réparties régulièrement entre l'ellipse précédente et
celle-ci.

`PAIRES` (donneur → receveur) : zoe→malo, malo→lena, aurelie→zoe,
david→malo, lena→aurelie, zoe→david, malo→zoe, aurelie→lena, david→aurelie,
zoe→lena, malo→david, lena→malo, aurelie→malo, david→zoe, zoe→aurelie,
malo→aurelie, lena→zoe, david→lena, aurelie→david, lena→david.

De même pour les empreintes, de taille 2, déjà écoutées, sans voix (bulle :
« mémo vocal non reproduit dans ce démonstrateur ») : la *k*ᵉ est de
`AUTEURS[k mod 10]`, avec `AUTEURS` = malo, zoe, malo, lena, aurelie, malo,
david, zoe, malo, lena. Les empreintes nommées sont celles des pas 8 et 26.

### 8.7 Les quatre sauts

| Saut | Pas | Grain actif | Ce qui a disparu de l'interface | Ce qui est apparu sur la carte | Compteurs après le pas |
|---|---|---|---|---|---|
| Mois 1 | 21 | geste | rien | la ruche, le pont (sans nom), la rive d'en face ouverte et son sentier, 19 lanternes et le bouton lune, deux animaux, 7 fleurs, 4 empreintes | 26 bûches, 1 pierre, 14 braises ; chantier : moulin |
| Mois 3 | 24 | geste, puis jour dès le lendemain (pas 25 et 26) | au pas 25 : besoins du jour, grille de pictogrammes, bras pleins ; la Cueillette n'offre plus que la brassée et les autres gestes | la brume, puis sa levée ; le moulin ; deux arbres ; un cairn | 122 bûches, 8 pierres, 20 braises ; chantier : refuge |
| Mois 6 | 27 | semaine | en plus : brassée, soleil, brume, goutte du jour ; l'écran de repos est la carte seule ; la Veillée pose la question de la semaine | six ouvrages, la colline ouverte, onze arbres et le banc du Verger, dix cairns et le sentier des premières fois, le pré fleuri, 18 animaux, palette d'été | 236 bûches, 45 pierres, 20 braises ; chantier : observatoire |
| Mois 12 | 29 | saison ; éteint au pas 30 | en plus : fleur, braise, réparation, « J'ai vu que… », cartes, tas chiffrés, Veillée guidée (reste la page du mois) ; au pas 30, tout sauf l'Album | huit ouvrages puis le banc réel autour du Feu, quatorze arbres, 21 puis 23 cairns, 104 fleurs, palette d'automne puis d'hiver | 86 bûches, 46 pierres, 20 braises (figés) ; pas de chantier |

## 9. Catalogues complets

Les lignes marquées ＋ sont **ajoutées** par ce dossier pour compléter les
catalogues d'exemples de l'option ; elles en suivent les règles.

### 9.1 Coups de main (27) et savoir-faire ★ (12)

`buches` est la valeur de base (D1). « Phrase » : ce que dit le Journal
après le prénom ; « dit » : la phrase de l'appui long sur le pictogramme.

| Id | Libellé (dit) | Phrase du Journal | Âge | Durée | Bûches | ★ | (P) | Pictogramme |
|---|---|---|---|---|---|---|---|---|
| `poules` | Nourrir les poules | a nourri les poules | 5+ | 5 min | 1 | | | poule |
| `table` | Mettre la table | a mis la table | 5+ | 5 min | 1 | | | assiette et couverts |
| `debarrasser` | Débarrasser la table | a débarrassé | 5+ | 5 min | 1 | | | pile d'assiettes |
| `compost` | Sortir le compost, les poubelles | a sorti le compost | 7+ | 5 min | 1 | | | seau |
| `lave_vaisselle` | Vider le lave-vaisselle | a vidé le lave-vaisselle | 7+ | 10 min | 2 | | | panier de lave-vaisselle |
| `linge` | Étendre ou plier le linge | a étendu ou plié le linge | 7+ | 15 min | 2 | ★ | | corde à linge |
| `bois` | Rentrer le bois | a rentré le bois | 8+ | 10 min | 2 | | | fagot porté |
| `arroser` | Arroser le potager, les plantes | a arrosé | 8+ | 10 min | 2 | | | arrosoir |
| `ranger` | Ranger une pièce commune | a rangé une pièce commune | 6+ | 10 min | 2 | | | panier de rangement |
| `aspirateur` | Passer l'aspirateur ou le balai | a passé le balai | 8+ | 15 min | 2 | | | balai |
| `gouter` | Préparer le goûter pour tous | a préparé le goûter | 7+ | 10 min | 2 | ★ | | tartine et bol |
| `machine` | Lancer une machine | a lancé une machine | 9+ | 10 min | 2 | ★ | | hublot |
| `salle_de_bains` | Nettoyer le lavabo, la salle de bains | a nettoyé la salle de bains | 9+ | 15 min | 2 | | | lavabo |
| `cuisiner` | Cuisiner un plat chaud | a cuisiné un plat chaud | 10+ (8+ accompagné) | 30 min | 3 | ★ | | casserole fumante |
| `reparer` | Réparer, bricoler, visser | a réparé | 9+ accompagné | 20 min | 3 | ★ | | tournevis et marteau |
| `courses` | Faire les courses, aller à la déchetterie | a fait les courses | 6+ accompagné | 45 min | 3 | | | cabas |
| `repas` | Préparer le repas du soir | a préparé le repas | adulte | 30 min | 3 | | P | marmite |
| `lessive` | Faire une lessive complète | a fait une lessive | adulte | 20 min | 3 | | P | panier à linge plein |
| `conduire` | Conduire aux activités | a conduit | adulte | 30 min | 3 | | P | volant |
| `papiers` | Papiers, rendez-vous, inscriptions | s'est occupé des papiers | adulte | 10 min | 2 | | P | enveloppe |
| `draps` ＋ | Changer les draps | a changé les draps | 8+ | 15 min | 2 | ★ | | drap plié |
| `gateau` ＋ | Faire un gâteau | a fait un gâteau | 8+ accompagné | 30 min | 3 | ★ | | gâteau |
| `poulailler` ＋ | Nettoyer le poulailler ou la litière | a nettoyé le poulailler | 8+ | 20 min | 3 | ★ | | brouette et paille |
| `poele` ＋ | Allumer le poêle ou le feu | a allumé le poêle | 11+ accompagné | 10 min | 2 | ★ | | poêle à bois |
| `recoudre` ＋ | Recoudre un bouton | a recousu un bouton | 9+ | 10 min | 2 | ★ | | aiguille et bouton |
| `ampoule` ＋ | Changer une ampoule ou une pile | a changé une ampoule | 9+ | 5 min | 1 | ★ | | ampoule |
| `repasser` ＋ | Repasser un vêtement | a repassé | 11+ | 15 min | 2 | ★ | | fer à repasser |

Remarques. La ligne « Rentrer le bois, arroser le potager » de l'option est
scindée en `bois` et `arroser`, de même valeur. Les identifiants sont propres
à chaque catalogue (`repas` est un coup de main ici et un moment au § 9.7 ;
`sortie` un moment et une fête). « J'ai vu que… » n'a pas de ligne : sa taille est
choisie (1, 2 ou 3) et sa phrase est « a vu que… ». Avec deux participants
ou plus, le Journal met le verbe au pluriel (« ont vidé »).

### 9.2 Habitudes pour les pousses (10)

| Id | Habitude (dit) | Âge | (P) |
|---|---|---|---|
| `pyjama` | Mettre son pyjama seul | 5+ | |
| `dents` | Se brosser les dents sans rappel | 6+ | |
| `linge_sale` | Mettre son linge sale au panier | 5+ | |
| `gourde` | Remplir sa gourde le matin | 6+ | |
| `cartable` | Préparer son cartable la veille | 7+ | |
| `devoirs` | Commencer ses devoirs à l'heure choisie | 7+ | |
| `telephone` | Poser son téléphone au panier à 21 h | 11+ | |
| `asseoir` | S'asseoir dix minutes en rentrant du travail | adulte | P |
| `coucher` | Se coucher avant 23 h | adulte | P |
| `etabli` | Ranger l'établi ou le bureau chaque soir | adulte | P |
| `libre` | texte saisi par l'habitant (60 caractères) | tous | |

Stades de la pousse (dessin) : graine (0 à 3 gouttes), deux feuilles (4 à
7), tige et quatre feuilles (8 à 11), bouton (12 et plus).

### 9.3 Essences du Verger (dans l'ordre de plantation)

pommier (fruits rouges), poirier (jaunes), cerisier (rouge vif, par paires),
prunier (violets), noisetier (houppier en touffe), noyer (houppier large),
figuier (feuilles lobées), cognassier (fruits dorés), pêcher (rosés),
amandier (houppier clair), châtaignier (bogues), sureau (ombelles noires),
mirabellier (petits fruits jaunes), néflier, abricotier, tilleul, puis on
recommence au pommier. Trois silhouettes de houppier suffisent (rond, en
touffe, large) ; l'essence se distingue par le fruit.

### 9.4 Ouvrages (12) et leurs variantes

Coût : bûches = taux × effectif ; pour cinq habitants, 50, 150 ou 300.

| Id | Nom | Taille | Saisons | Pose | Écho réel | Teinte par défaut | Formes (la première est celle de l'échafaudage) |
|---|---|---|---|---|---|---|---|
| `banc` | Le banc près du Feu | petit | toutes | terre (FEU s'il est réel) | — | ocre | `planches` banc droit · `rond` banc circulaire · `dossier` banc à dossier sculpté |
| `ruche` | La ruche | petit | toutes | terre | planter des fleurs à abeilles | ocre | `tronc` tronc creux · `paille` dôme tressé · `cadres` caisse à toit |
| `cabane` | La cabane à livres | petit | toutes | terre | une étagère commune | bleu | `maisonnette` sur pied · `niches` tronc à niches · `auvent` étagère sous auvent |
| `pont` | Le pont | ouvrage | toutes | gué | — | ocre | `arche` arche en bois · `cordes` passerelle à cordes · `dalles` pierres plates |
| `moulin` | Le moulin | ouvrage | hiver, automne | rive | faire du pain | rouge | `eau` roue à aubes · `vent` ailes · `tour` tour ronde |
| `serre` | La serre | ouvrage | printemps | terre | semis | blanc | `deux_pans` · `dome` · `adossee` |
| `embarcadere` | L'embarcadère | ouvrage | printemps, été | rive | — | ocre | `droit` ponton droit · `barque` ponton en L et barque · `couvert` ponton à auvent |
| `kiosque` | Le kiosque à musique | ouvrage | été | terre | une soirée musique | rose | `rond` toit pointu · `carre` · `coquille` |
| `refuge` | Le refuge | grand | hiver | terre | — | rouge | `chalet` toit pentu · `pilotis` cabane sur pilotis · `lauzes` refuge de pierre |
| `observatoire` | L'observatoire | grand | printemps | terre | une nuit des étoiles | bleu | `coupole` tour à coupole · `arbre` plateforme dans un arbre · `lunette` lunette sur un rocher |
| `grande_roue` | La grande roue | grand | été | terre | — | rose | `nacelles` · `godets` roue à eau · `manege` roue basse |
| `halle` | La halle | grand | automne | terre | un repas avec invités | vert | `piliers` piliers de bois · `arcades` · `tente` grande tente |

| Taille | Taux de bûches | Pierres | Braises | Choix, dans l'ordre |
|---|---|---|---|---|
| petit | 10 | 3 | 3 | emplacement, forme, nom |
| ouvrage | 30 | 10 | 6 | emplacement, forme, couleur, detail, nom |
| grand | 60 | 20 | 12 | emplacement, forme, couleur, detail, plantation, enseigne, nom |

| Choix | Valeurs |
|---|---|
| `couleur` | `rose`, `ocre`, `bleu`, `vert`, `rouge`, `blanc` (§ 6.2) |
| `detail` (au point haut) | `girouette` en forme de poule · `fanion` · `lanterne` · `nichoir` · `cloche` · `jardiniere` |
| `plantation` (au pied) | `fougeres` · `tournesols` · `roseaux` |
| `enseigne` (au-dessus de la porte) | `soleil` · `lune` · `etoile` · `poule` · `feuille` · `vague` |

Dessin d'un ouvrage : silhouette simple en trois à six formes, une pièce
peinte à la teinte, une porte ou une ouverture sombre, le tout cerné. Les
neuf ouvrages du récit, dans la forme signée (§ 8.3), doivent être dessinés
avec le plus de soin ; les autres formes peuvent être des variations (toit,
appui) de la première.

### 9.5 Ce que l'on obtient (20)

| Id | Quoi | Sorte | Condition |
|---|---|---|---|
| `crepes` | Crêpes d'inauguration | fête, petit | petit ouvrage inauguré |
| `chocolat` | Chocolat chaud et histoire lue à tous | fête, petit | petit ouvrage |
| `dessert_vote` | Dessert choisi par vote | fête, petit | petit ouvrage |
| `film_matelas` | Soirée film sur matelas au salon | fête, ouvrage | ouvrage inauguré |
| `feu_jardin` | Feu au jardin | fête, ouvrage | ouvrage |
| `diner_envers` | Dîner à l'envers (dessert d'abord) | fête, ouvrage | ouvrage |
| `sortie` | Sortie choisie ensemble | fête, saison | grand ouvrage ou Fête de saison |
| `visite` | Inviter grands-parents ou cousins à visiter la Vallée | fête, saison | Fête de saison |
| `rive` | La rive d'en face | zone | premier pont |
| `colline` | La colline | zone | premier grand ouvrage |
| `vergerBanc` | Le banc et les oiseaux du Verger | déblocage | 5 arbres |
| `preFleuri` | Le pré fleuri et ses papillons | déblocage | 20 fleurs |
| `sentierEclaire` | Le sentier éclairé, vue de nuit | déblocage | 10 lanternes |
| `sentierPremieresFois` | Le sentier des premières fois | déblocage | 10 cairns |
| `animal` | Un animal installé | trace | carte de la semaine réussie |
| `signer` | Signer un choix d'ouvrage | droit d'habitant | son tour |
| `nommer` | Nommer un lieu de la carte | droit d'habitant | son tour, à l'ouverture d'une zone |
| `gardien` | Être Gardien : ouvrir la Veillée, choisir le goûter | droit d'habitant | son tour |
| `proposer` | Proposer un ouvrage ou un accord | droit d'habitant | à chaque Veillée, pour tous |
| `album` | La Page de saison, puis l'Album imprimé | trace | fin de saison, fin d'année |

Fêtes ＋ pour les Benali-Rousseau : `lecture` (Lecture à voix haute, petit),
`promenade_nuit` (Promenade de nuit, ouvrage).

### 9.6 Cartes de la semaine (20)

« Place » : où l'animal se dessine ; après le point-virgule, la place de
repli si l'ouvrage n'existe pas. « Limite » : dernier grain où la carte se
tire.

| Id | Carte | Invitation | S'installe | Place (x, y) | Limite |
|---|---|---|---|---|---|
| `herisson` | Le hérisson | quelqu'un apprend quelque chose de nouveau à quelqu'un | un hérisson sous la ruche | au pied de la ruche ; (90, 455) | semaine |
| `cigogne` | La cigogne | trois repas pris à table tous ensemble | un nid | sur un poteau en (265, 170) | semaine |
| `castor` | Le castor | deux coups de main faits à trois ou plus | un barrage | sur la rivière en (500, 205) | semaine |
| `chouette` | La chouette | une soirée sans aucun écran pour tous | une chouette au moulin | sur le toit du moulin ; clôture du Verger (238, 130) | semaine |
| `hirondelles` | Les hirondelles | cinq « J'ai vu que… » | un vol d'hirondelles | dans le ciel en (700, 50) | semaine |
| `renard` | Le renard | chacun essaie un besoin du jour qu'il n'a jamais pris | un renard | à la lisière en (30, 350) | **geste** |
| `lucioles` | Les lucioles | une promenade tous ensemble à la nuit tombée | des lucioles | sur la Prairie en (150, 440), en lueur la nuit | semaine |
| `tortue` | La tortue | une semaine sans dire « dépêche-toi » le matin (parents) | une tortue | près de l'eau en (650, 520) | semaine |
| `rouge_gorge` | Le rouge-gorge | chacun offre une fleur à quelqu'un qui n'en a jamais reçu de lui | un rouge-gorge | sur le tas de bois (410, 368) | semaine |
| `blaireau` | Le blaireau | un accord de la Charte est réécrit | un terrier | en (60, 565) | semaine |
| `ecureuil` ＋ | L'écureuil | on range ensemble un coin commun, dix minutes au minuteur | un écureuil | dans le premier arbre du Verger ; clôture (238, 262) | semaine |
| `abeilles` ＋ | Les abeilles | une recette faite à trois ou plus, de l'épluchage à la vaisselle | un essaim | autour de la ruche ; Prairie (220, 470) | semaine |
| `heron` ＋ | Le héron | un quart d'heure dehors tous ensemble, sans rien faire d'utile | un héron | dans la rivière en (340, 95) | semaine |
| `loutre` ＋ | La loutre | un jeu choisi par le plus jeune, joué par tous | une loutre | dans la rivière en (605, 420) | semaine |
| `pic_vert` ＋ | Le pic-vert | quelqu'un répare un objet au lieu de le jeter, et montre comment | un pic-vert | sur le deuxième arbre du Verger ; perche du Chantier (455, 280) | semaine |
| `grenouilles` ＋ | Les grenouilles | une soirée où l'on chante ou écoute de la musique ensemble | des grenouilles | sur l'embarcadère ; rive en (815, 545) | semaine |
| `chevreuil` ＋ | Le chevreuil | chacun se joint une fois à ce qu'un autre est en train de faire | un chevreuil | à la lisière en (30, 210) | semaine |
| `mesange` ＋ | La mésange | un parent demande à un enfant de lui apprendre quelque chose | une mésange | sur le banc du Verger ; clôture (70, 120) | semaine |
| `lievre` ＋ | Le lièvre | une lettre ou un dessin fait à plusieurs pour quelqu'un de la famille qui habite loin | un lièvre | dans la Prairie en (60, 500) | semaine |
| `martin_pecheur` ＋ | Le martin-pêcheur | on invite quelqu'un à manger, et tout le monde prépare | un martin-pêcheur | sur le garde-corps du pont ; branche en (560, 250) | semaine |

Toutes sont des invitations collectives, à effet connu d'avance, sans
malus ; aucun animal ne demande à être nourri. Le dos des cartes porte une
feuille de chêne ; la face, l'animal, son nom et l'invitation en une phrase.

### 9.7 Moments partagés, gestes de fleur, gestes de pierre

| Id | Moment (dit) | Durée | Braises | Pictogramme |
|---|---|---|---|---|
| `repas` | Un repas pris ensemble, sans écran | 30 min | 1 | table à plusieurs couverts |
| `histoire` | Une histoire du soir, un moment à deux | 10 min | 1 | livre et deux têtes |
| `jeu` | Un jeu de société, une cuisine à plusieurs | 30 min et plus | 2 | dé et pion |
| `sortie` | Une sortie, une promenade | 1 h et plus | 2 | chaussures de marche |
| `veillee` | La Veillée | 15 min | 3 | le Feu (automatique, jamais au choix) |

Gestes de fleur (exemples dits à l'appui long sur la fleur, aucun n'est à
choisir) : aider un plus petit à s'habiller ou à lacer (7+) ; consoler
quelqu'un ; expliquer un devoir (8+) ; prêter ou partager sans qu'on le
demande ; montrer un savoir-faire (8+, donne aussi le « montré par ») ; (P)
écouter celui qui a eu une mauvaise journée.

| Geste de pierre | Qui | Pierres |
|---|---|---|
| Accord examiné à la Veillée | tous | 1 |
| Accord tenu par tous dans la semaine | tous | +1 |
| Dispute réparée par un acte (les deux touchent) | tous | 1, une fois par jour |
| (P) Dire « je me suis énervé, je recommence » | adulte | compte comme une réparation |
| (P) Téléphone hors de la table | adulte | compte dans l'accord |

### 9.8 Accords-types pour la Charte (10)

| Id | Accord | Conséquence écrite d'avance |
|---|---|---|
| `at1` | À table, pas d'écran — pour tous | l'écran sort de la pièce |
| `at2` | Quand ça chauffe, on se sépare, puis on répare | la réparation est un acte |
| `at3` | À 21 h, les téléphones dorment au panier, parents compris | le lendemain, panier à 20 h 30 |
| `at4` | Écrans : chacun retourne son sablier (30 min en semaine) | les minutes dépassées sont rendues le lendemain |
| `at5` | On frappe avant d'entrer dans une chambre | on ressort et on recommence |
| `at6` | Dans la chambre partagée, on demande avant de toucher | on remet comme c'était |
| `at7` | Le matin, personne ne crie : un minuteur sonne à l'heure du départ | on en parle à la Veillée |
| `at8` | On ne se moque pas de ce que quelqu'un a mal fait | on refait ensemble |
| `at9` | Ce qui est sorti dans une pièce commune est rangé avant le dîner | l'objet attend au panier jusqu'au lendemain |
| `at10` | Chacun peut dire « pas maintenant » une fois par jour, et dire quand | on tient l'heure annoncée |

### 9.9 Réglages par défaut (modèle d'installation)

| Réglage | Valeur par défaut | Bornes |
|---|---|---|
| Besoins du jour | 8 | 6 à 10 |
| Accords de la Charte | 3 | 3 à 5 |
| Pousse | 1 par habitant, seuil 15 | — |
| Fêtes | 2 petites, 2 fêtes, 1 fête de saison | au moins 1 par liste |
| Veillée | dimanche, 18 h 30 | tout jour |
| Plafond de coups de main | 3 par jour | 1 à 5 |
| Bonus à plusieurs | +1 | 0 à 2 |
| Petites mains | avant 8 ans | fixe |
| Brume | oui, au troisième jour | 2 à 7 jours, ou non |
| Présence | tous présents, quotité 1 | — |
| Grains | semaines 9, 18, 36, 53 | un report de 4 semaines chacun |
| Plafonds fixes | 2 fleurs offertes par habitant et par jour ; 3 braises par jour hors Veillée ; 1 pierre de réparation par jour ; 1 goutte par jour ; 3 gestes de récolte par habitant et par Veillée ; Feu : 20 braises | non réglables |

### 9.10 Phrases de l'application

Les phrases des écrans sont données au § 5. S'y ajoutent :

| Clé | Phrase |
|---|---|
| `qui` | « Qui l'a fait ? Touche un visage. » |
| `vallee_dort` | « La Vallée dort. » |
| `veillee_deja` | « La Veillée de cette semaine a eu lieu. » |
| `grain_jour` | « Huit semaines. On peut voir plus large : une brassée par jour pour qui a mis la main à la pâte, au lieu de chaque geste. Les besoins du jour s'en vont. » |
| `grain_semaine` | « Dix-sept semaines. La tablette peut quitter le plan de travail : le dimanche, une seule question — petite, bonne ou grande semaine ? » |
| `grain_saison` | « Trente-cinq semaines. On ne compte plus : une page par mois, et un dernier chantier, un vrai. » |
| `grain_eteint` | « Un an. L'Album est prêt. On éteint la tablette ; la Veillée continue sans elle. » |
| `grain_fait_jour` | « À partir d'aujourd'hui : une brassée par jour. » |
| `grain_fait_semaine` | « La tablette vit dans le tiroir. Elle sort le dimanche. » |
| `grain_fait_saison` | « On ne compte plus. Le dernier chantier est un vrai. » |
| `grain_fait_eteint` | « La Vallée est sur le mur. » |
| `grain_report` | « Dans quatre semaines, alors. » |
| `chantier_reel` | « Le dernier chantier ne se bâtit pas ici. » |
| `page_mois` | « Une page pour ce mois : ce qu'on a fait, ce qu'on a appris. » |
| `sablier_vide` | « Le sablier de {prénom} est vide. » (une seule fois) |
| `invite` | « {Prénom} est invité aujourd'hui. Ses coups de main comptent. » |
| `ellipse` | « Le temps passe. » |

Âges et nombres s'écrivent en toutes lettres dans les phrases dites (« six
ans », « quinze gouttes »).

**Voix proposées** (mémo vocal simulé). « J'ai vu que… » : « J'ai vu que le
panier à bois était vide, alors je l'ai rempli. » · « J'ai vu que les
chaussures traînaient dans l'entrée, alors je les ai rangées. » · « J'ai vu
que la table était collante, alors j'ai passé l'éponge. » Fleur : « Merci de
m'avoir aidé. » · « Merci, tu m'as bien dépanné. » · « Merci d'avoir pensé à
moi. »

### 9.11 La famille secondaire : les Benali-Rousseau (état J0)

Mêmes structure et valeurs par défaut que l'état des Lefèvre (§ 3), avec :

| Champ | Valeur |
|---|---|
| `famille` | id `benali_rousseau`, installée le 2027-01-10, `lundi1` 2027-01-11 |
| Habitants (ordre du tour) | Noé, 2019-10-02, ruban `#DD8233`, marque `etoile` (`M24 6 L24 42 M8 16 L40 32 M40 16 L8 32`) · Inès, 2016-04-18, ruban `#1F7772`, marque `noeud` (`M10 24 C10 10 24 10 24 24 C24 38 38 38 38 24 C38 10 24 10 24 24 C24 38 10 38 10 24`) · Samia, 1987-08-11, adulte, ruban `#75508F`, marque `feuille` · Thomas, 1986-02-25, adulte, ruban `#33507E`, marque `chevrons` (`M18 12 L8 24 L18 36 M30 12 L40 24 L30 36`) |
| Effectif et coûts | 4 habitants : 40, 120, 240 bûches |
| Besoins du jour (6) | `table`, `debarrasser`, `lave_vaisselle`, `linge`, `ranger`, `arroser` |
| Charte | a1 `at6` « Dans la chambre partagée, on demande avant de toucher. » · a2 `at1` « À table, pas d'écran — pour tous. » · a3 `at8` « On ne se moque pas de ce que quelqu'un a mal fait. » |
| Pousses | Noé : `devoirs` · Inès : libre « Lire dix minutes avant d'éteindre » · Samia : libre « Ne plus corriger de copies après 21 h » · Thomas : libre « Fermer l'ordinateur à 18 h les jours de télétravail » |
| Fêtes (sans achat) | petit : `lecture`, `dessert_vote` · ouvrage : `promenade_nuit`, `diner_envers` · saison : `sortie` |
| Savoir-faire déjà acquis | Samia : tous sauf `reparer` · Thomas : tous sauf `recoudre` · Inès : `gouter`, `linge` · Noé : aucun |
| Premier chantier | `cabane` (40 bûches, 3 pierres, 3 braises) ; Gardien : Noé |
| Matières | 0 bûche, 0 pierre, 3 braises |

La marque de Noé se trace à l'encre sur son orange (rapport 5,2) ; celles
des trois autres en papier clair. Scènes que le mode Libre doit permettre
de rejouer : Inès met la table (1), vide le lave-vaisselle (2), range le
salon (2), puis un quatrième geste : « Tes bras sont pleins » ; Noé, 7 ans,
« J'ai vu que… » en taille petite : 1 bûche (pas de petites mains) ; Inès
et Noé au linge : 2 + 1 = 3, et le carnet de Noé note « avec quelqu'un,
montré par Inès » ; Noé seul au linge plus tard : cairn à deux fanions.

## 10. Ce qui est simulé

Chaque élément simulé porte, à l'écran, la mention « simulé dans ce
démonstrateur » en encre douce.

| Dans le produit | Dans le démonstrateur |
|---|---|
| **Mémo vocal** de dix secondes (« J'ai vu que… », fleur, nom d'ouvrage dit au micro) | une feuille de texte : en mode Récit, la phrase du scénario est déjà écrite ; en mode Libre, trois phrases proposées (§ 9.10) ou un champ de 140 caractères. « Écouter » affiche le texte dans une bulle, précédé d'un pictogramme de haut-parleur ; aucun son, aucun micro |
| **Lecture à voix haute** à l'appui long | une bulle de texte (attribut `data-dit`) ; le mode oreille la déclenche au simple toucher |
| **Dessin de la marque au doigt** (J0) | les marques sont fournies (§ 6.5) ; l'écran Atelier du pas 1 les montre comme déjà dessinées |
| **Tableau physique** aimanté, à étiquettes QR | à l'Atelier, un panneau dessiné : un tableau de liège, les huit besoins du jour en étiquettes à faux QR (motif fixe de carrés). Toucher une étiquette, puis « Scanner (simulé) », puis un visage : cela produit un vrai événement `coup` |
| **Impression** de la Page de saison, de l'Album, de l'affiche | un aperçu dans la page, au format A4 (ou A3 pour l'affiche), dans une feuille défilante, avec le tampon « aperçu — l'impression est simulée » ; aucun appel à l'impression du navigateur |
| **Photo** de famille sur la Page de saison | un cadre vide hachuré, légende « photo — simulée » |
| **Notifications** | il n'y en a pas dans le produit non plus : rien à simuler ; l'Atelier le dit |
| **Synchronisation** entre la tablette et les téléphones | un seul appareil, un seul état ; la vue téléphone est le même état dans une autre mise en page |
| **Sablier** d'écran de trente minutes | le sablier du rail : choix d'un visage, puis un sablier qui s'écoule en trente secondes (« accéléré pour la démonstration ») ; à la fin, la phrase `sablier_vide`, une fois, sans son ni blocage |
| **Le temps** | la date est celle de la régie (« Jour suivant », « Semaine suivante », « Aller à… ») ; l'horloge réelle n'est jamais lue ; les heures des légendes sont du récit |
| **Les semaines sautées** | l'événement `ellipse` (§ 8) et les traces de complément (§ 8.6) |
| **Le hasard** du tirage des cartes | en mode Récit, la carte du scénario ; en mode Libre, un tirage par `Math.random` dans l'interface, hors du moteur |
| **Conservation** | `localStorage`, clé `fq-monde-commun-v1` : famille, mode, numéro du pas, événements du mode Libre ; lecture et écriture protégées ; « Réinitialiser » efface la clé |
| **Le chantier réel** (le banc) | quatre étapes à cocher (plan, découpe, ponçage, vernis), déjà faites au pas 29 ; aucune photo |

En mode Libre, « Jour suivant » produit un événement `date` au lendemain, et
« Semaine suivante » un événement `date` au lundi suivant. Si la Veillée de
la semaine n'a pas été tenue, rien ne se passe : il n'y a pas de pénalité à
simuler. Les passages de grain ne sont proposés qu'à une Veillée ; pour les
voir sans jouer huit semaines, on utilise « Aller à… ».

## 11. Critères d'acceptation

Chaque ligne se vérifie à l'écran ou par un test du moteur. « Pas *n* » : en
mode Récit, après être allé à ce pas.

**Moteur et récit**

1. Rejouer les pas 1 à 20 depuis l'état initial donne, à chaque pas, l'état
   attendu du § 7 ; en fin de semaine 1 : 46 bûches, 2 pierres, 13 braises,
   un ouvrage, le chantier du pont à 150, 10 et 6.
2. Les totaux de bûches du Journal pour la semaine 1 sont, jour par jour :
   13, 11, 13, 11, 18, 13, 17.
3. Rejouer les trente pas donne au pas 30 : neuf ouvrages, quatorze arbres,
   vingt-trois cairns, 104 fleurs, grain éteint.
4. Aller directement au mois 1, 3, 6 ou 12 donne le même état que d'y
   arriver pas à pas.
5. `appliquer` ne modifie jamais l'état reçu ; un événement refusé rend le
   même état et un effet `refus`.
6. Aucun champ de l'état ne contient un total par habitant ; aucune vue
   n'affiche deux habitants côte à côte avec des nombres.

**Saisie sans lire**

7. Pas 3 : les poules de Zoé ont ajouté 2 bûches ; l'appui long sur le
   gain fait dire la phrase des petites mains. En mode Libre, toucher Zoé
   puis la poule donne le même résultat.
8. Pas 4 : le quatrième geste de Zoé affiche les bras pleins, écrit une
   ligne au Journal et n'ajoute aucune bûche.
9. Un coup de main se saisit en deux touches, dans un ordre ou dans
   l'autre, sans aucun mot à lire ; toutes les cibles font au moins 44 px.
10. Tout élément de la Vallée, tout pictogramme et tout médaillon répond à
    l'appui long par une phrase.
11. En mode Libre : une troisième fleur du même donneur dans la journée est
    refusée avec sa phrase ; une deuxième goutte aussi ; une quatrième
    braise du jour ne nourrit plus le Feu.
12. En mode Libre : retirer une ligne du Journal recalcule la journée (S4 :
    2, puis 0, puis 2 bûches) et la ligne reste lisible, barrée.

**La carte**

13. Pas 2 : carte d'hiver, Feu à trois braises, échafaudage de la ruche,
    rive d'en face et colline fermées, aucune trace.
14. Pas 7 : une fleur à pétales jaunes et cœur brique dans la Prairie.
    Pas 8 : une empreinte brique sur le sentier, dont le toucher affiche
    la voix de Malo.
15. Pas 12 et 14 : le soleil est levé. Pas 13 : il ne l'est pas, et
    Aurélie n'est marquée absente qu'à partir du samedi suivant.
16. Pas 18 : l'échafaudage tombe ; la ruche en tronc creux apparaît en P2
    avec son nom, « Le Bzzness » ; son cartel dit les trois signatures.
17. Pas 21 : le pont en arche, rose, à girouette, en G2, « sans nom » ; la
    rive d'en face perd ses hachures et porte son nom ; le sentier d'en
    face se trace. Pas 22 : le pont s'appelle « Pont Malo ».
18. Pas 23 : un pommier au ruban jaune à la première place du Verger.
19. Pas 24 : la carte s'ouvre dans la brume, sans aucun signe d'alerte ; la
    première saisie la lève avec la phrase « La brume se lève. Rien n'a
    bougé. » ; les tas n'ont pas diminué.
20. Pas 26 : un cairn au fanion prune en (395, 300) ; le carnet de Malo
    montre « cuisiner » en demi-teinte, avec la marque de Léna.
21. Pas 27 : palette d'été, six ouvrages, la colline ouverte, onze arbres,
    le banc du Verger, le sentier pointillé des premières fois, le pré
    fleuri, le bouton lune actif.
22. Pas 29 : le banc circulaire autour du Feu, les tas sans chiffres.
23. Toute trace colorée est cernée et porte une marque ; la carte reste
    lisible en niveaux de gris.

**Veillée, chantier, tour**

24. Pas 15 à 20 : la Veillée se déroule en sept temps dans l'ordre du
    § 5.9 ; les phrases affichées sont celles du dossier.
25. Pas 17 : 1 + 2 + 1 pierres. Pas 23 : l'accord du panier, non tenu deux
    fois de suite, impose l'écran de réécriture avant la clôture.
26. Pas 19 : le pont l'emporte par quatre voix contre une ; son coût
    affiché est 150 bûches, 10 pierres, 6 braises.
27. Pas 21 : le Chantier montre le tour (Aurélie, David, Zoé, Malo, Léna) ;
    l'appui long dit « On habite ici, donc on choisit. Personne ne gagne sa
    place. » ; le nom en attente garde le tour de Léna.
28. En mode Libre : la version express ne montre que le Feu, les accords,
    le chantier et la clôture ; une seconde Veillée la même semaine est
    refusée.

**Effacement**

29. Pas 25 : plus de besoins du jour ni de pictogrammes de coups de main ;
    la Cueillette propose la brassée. Pas 27 : écran de repos réduit à la
    carte, question « petite, bonne ou grande semaine ? ». Pas 29 : plus
    de matières ni de cartes. Pas 30 : l'Album seul, « La Vallée est sur le
    mur. »
30. L'Atelier montre la frise des cinq grains avec leurs dates (8 mars,
    10 mai, 13 septembre 2027, 10 janvier 2028).

**Seconde famille, téléphone, contrat**

31. Depuis l'Atelier, « les Benali-Rousseau » charge une Vallée à quatre
    habitants, six besoins du jour, la cabane à 40 bûches ; les quatre
    scènes du § 9.11 se rejouent avec les valeurs indiquées.
32. À 390 × 844 : la carte défile horizontalement, la barre d'onglets est
    au-dessus de la régie, rien ne déborde, la saisie en deux touches
    reste possible.
33. Aucune requête réseau hormis la feuille Google Fonts ; sans elle, les
    polices de repli s'appliquent et rien ne casse. Aucun dialogue du
    navigateur, ni micro, ni caméra, ni impression.
34. Avec `prefers-reduced-motion`, aucune animation de déplacement.
35. Nulle part : ni « Bravo », ni confettis, ni mascotte, ni classement, ni
    notification, ni total par personne, ni écran réservé aux parents.
