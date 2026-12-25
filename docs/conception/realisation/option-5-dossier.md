---
type: conception
titre: Option 5 — Le Comptoir : dossier de réalisation
cree_le: 2026-12-24
statut: 🟡 BROUILLON — à valider
tags: [conception, realisation, demonstrateur, option-5, economie-de-jetons, phase-2]
---

# Option 5 — Le Comptoir : dossier de réalisation

> 🟡 BROUILLON — à valider. Dossier de construction du démonstrateur de
> [[option-5-comptoir]], à lire avec le contrat commun (`demos/README.md`).
> Il ne change aucun choix de conception : il tranche ce que l'option
> laissait ouvert (section 2) et fixe les données, les règles, les écrans et
> le scénario. Les familles sont **fictives** ; tous les seuils sont des
> **hypothèses de conception**. La première semaine, le mois 1, les deux
> Caisses et la chronologie des paliers ont été recalculés par un script à
> partir des règles de la section 4 ; les bourses des états de saut sont
> posées à la main et vérifiées par addition.

## 1. Périmètre du démonstrateur

**Ce qu'il montre.** La tablette de cuisine des Petit-Diallo, installée (fin
du dimanche 3 janvier 2027), avec ses sept écrans : l'Ardoise du jour, le
Comptoir, le Carnet des mercis, le Marché, les Règles, le Journal,
l'Escalier. Toute la mécanique passe par le moteur : trois monnaies non
convertibles (Galets, Briques, Minutes), le Merci sans valeur, les trois
réglages, les parts et leur plafond, une Caisse par configuration de la
maison, les trois étals, le sablier et le débit du dépassement, le ratio, la
Trêve et les réparations, les Levées, le Miroir des adultes, le Témoin,
l'Escalier palier par palier, le Marché en sept étapes, et les cinq étapes
du calendrier de fermeture.

**Les deux modes.** Le mode Récit rejoue la chronique en 33 pas (section 7).
Le mode Libre laisse agir à la place de n'importe quel membre, à partir de
l'état du pas courant ; la régie y fait avancer les jours et les semaines.

**Ce qu'il laisse de côté.**

- L'installation elle-même (choix des routines, gel de l'argent de poche,
  semaine de relevé initial) : l'état de départ est déjà installé. L'écran
  Règles montre le résultat, pas l'assistant.
- Le tableau physique à codes QR, le bocal, l'impression, la dictée : montrés
  et étiquetés « simulé dans ce démonstrateur » (section 10).
- Les vacances scolaires, les anniversaires (les âges ne changent pas), les
  heures réelles (un geste porte l'indication « à l'heure » ou « après
  l'heure »), les comptes et la synchronisation.
- Les trois familles de la section 7 de l'option et leurs réglages (« sans
  étal », « minimal », téléphone seul).

**Famille secondaire.** Les Morel sont **jouables en mode Libre seulement**,
par un état préchargé (dimanche 31 janvier 2027, section 8.6) : mêmes
écrans, autre jeu de données, une seule Caisse. Ils montrent ce que le récit
principal montre peu : trois levées dont une hors quota, le Miroir des
adultes, la part au prorata, une Trêve inscrite. Priorité 2 : à faire après
que tout le reste passe la recette ; aucun pas du mode Récit n'en dépend.

**Vocabulaire à tenir.** Un objet, un nom : Galet, Brique, Minute, Merci,
Bourse, Caisse (Grande, Petite), Part, Ligne, Étal (petit étal du soir, étal
personnel, étal commun), Réglage (pas à pas, par bloc, à la semaine),
Escalier, palier, Acquis, droit acquis, Marché, Caissier, Témoin, Sablier,
Trêve, Levée, Sommeil, Ardoise, Carnet, Journal, Miroir. Trois mots ont deux
sens dans l'option ; l'interface les distingue toujours :

| Mot | Sens 1 (libellé à l'écran) | Sens 2 (libellé à l'écran) |
|---|---|---|
| relais | « relais de ligne » (faire la ligne d'un autre) | « palier Relais » (palier 4) |
| relevé | « relevé initial » (palier 0) | « relevé de la semaine », « relevé de clôture » |
| réglage | « réglage » (pas à pas, par bloc, à la semaine) | — jamais pour les paramètres : on écrit « paramètre » |

On n'écrit jamais « portrait » ni « avatar » : chaque membre a un **cachet**
(section 6).

## 2. Décisions d'arbitrage

Toutes les ambiguïtés relevées pendant l'audit, et la décision retenue. Les
lignes marquées ✎ ont aussi été reportées dans le document de l'option
(§ 12 de celui-ci).

| # | Question laissée ouverte | Décision | Raison |
|---|---|---|---|
| A01 | Bornes de la semaine | Du lundi au dimanche ; le Marché du dimanche la clôt ; ce qui est fait après le Marché compte pour la suivante. | Le récit compte ainsi. |
| A02 | Jours des routines, « jour d'école » | Routines cibles du lundi au vendredi (sauf Chambre : samedi ; Sac de sport : jours choisis). Le mercredi est un jour d'école. Ni vacances ni jours fériés. | 40 étapes par semaine = 2 × 4 × 5. |
| A03 | Date de fermeture « J0 + 12 mois » | Le 52ᵉ dimanche après J0 : dimanche 2 janvier 2028. Les étapes du calendrier changent un lundi : 5 avril, 5 juillet, 4 octobre 2027, 3 janvier 2028. ✎ | Trimestres de 13 semaines ; concorde avec « Marché de saison (semaine 13) ». |
| A04 | Semaine du 27 décembre 2027, impaire donc « à trois » | Exception de calendrier : semaine à cinq (vacances de Noël chez Sophie, comme à J0). | Le dernier Marché réunit les cinq. |
| A05 | Jour de reprise | Premier jour de présence après au moins un jour d'absence. Pour Emma et Jules : chaque lundi de semaine à cinq, sauf le 4 janvier 2027 (ils étaient là à J0). Il paie normalement mais ne compte pas dans les critères. | § 3.18 de l'option. |
| A06 | Pas à pas : routine de moins de quatre étapes | Au pas à pas, une routine a toujours quatre étapes (découpage en § 9.1) et paie 1 galet par étape faite à l'heure. Une routine allégée perd une étape et paie 3 au plus au pas à pas, toujours 4 par bloc. | « 1 galet par étape » et « jamais de hausse de prix ». |
| A07 | Étape faite en retard | Inscrite « après l'heure », 0 galet, comptée comme non réussie. | Récit : « au lit à 21 h 05 ». |
| A08 | Second rappel | Il est inscrit, compte comme inscription négative et apparaît au Miroir (« rappel de trop »). Par bloc : 0 galet. Pas à pas : sans effet sur les galets. | Règle de maison « un seul rappel » ; récit du vendredi 8. |
| A09 | Qui rappelle un adulte | L'autre adulte ou le Témoin. | Sophie rappelle le Dos de Karim. |
| A10 | À la semaine : quand arrivent les galets | Au Marché, étape 2 : l'intéressé déclare ses jours tenus, un adulte cosigne (le Témoin pour un adulte). Sans cosignature, rien n'est crédité et le point part « à voir dimanche ». La bourse reste donc inchangée en semaine. | § 3.3 de l'option. |
| A11 | Plafond de la bourse (60) | Constaté au Marché, à la fin de l'étape 4 : ce qui dépasse 60 après les échanges s'éteint, inscrit « excédent éteint ». Jamais de coupe en semaine. ✎ | Aucune perte surprise ; l'échange a lieu le week-end. |
| A12 | Plafond de 150 % | `floor(1,5 × part)` : 12, 15, 18, 36 ; 16 pour 11 ans. Au-delà, la ligne est inscrite mais n'ajoute rien à la Caisse. ✎ | Empêche de tout rafler. |
| A13 | Part d'une semaine incomplète | `ceil(part × jours de présence / 7)`. Julien Morel : 18. Vaut aussi pour le Sommeil. ✎ | Seule formule qui donne 18. |
| A14 | Objectif d'une Caisse | Somme des parts des présents. Purement indicatif : ni prime ni manque. | « Aucune amende ». |
| A15 | Quand les briques entrent en Caisse | Au geste. Le solde affiché = solde reporté + apport de la semaine − dépense. | Lisible à tout moment. |
| A16 | Vote de la Caisse | Un seul achat par Marché ; majorité simple des membres de la configuration (un absent peut laisser sa voix) ; égalité : rien n'est dépensé. On peut ne rien acheter et fixer une « visée ». | Marché court. |
| A17 | Tenue d'une ligne | Chaque ligne a un titulaire par semaine (ou reste « libre »). Le titulaire la fait au plus une fois par jour et N fois par semaine (§ 9.2). Une ligne libre se fait par qui a l'âge. Faire la ligne d'un autre exige sa demande : c'est un relais de ligne. | Rend le relais vérifiable. |
| A18 | Rotation « deux semaines de suite » | Comptée en semaines de présence de la personne ; à la troisième, le moteur refuse. | Garde alternée. |
| A19 | Choix des lignes en garde alternée | Ceux qui partent le lundi choisissent, avant de partir, leurs lignes de leur prochaine semaine de présence (« choix anticipé ») ; les autres choisissent pour la semaine qui vient. | Ils sont absents du Marché précédent leur retour. |
| A20 | Relais de ligne et ratio | Les briques vont à la part du relayé ; aucune inscription positive pour personne. | Hors marché. |
| A21 | Quand les étals sont ouverts | Petit étal du soir : du lundi au vendredi, pour qui a au moins une routine au palier 1, un échange par soir. Étal personnel : samedi et dimanche, pour tous. Étal commun : au Marché, étape 3. | Résout les délais de § 3.3 pour qui a deux réglages. |
| A22 | Ce qu'un échange produit | Un **bon** « à remettre », que le Caissier ou un adulte marque « remis ». | « Le Caissier remet les privilèges ». |
| A23 | Minutes : jours doublés | Samedi et dimanche pour les enfants. Adultes : 30 chaque jour où un enfant est présent, sans doublement ni report. | § 3.1. |
| A24 | Minutes : report | Chaque soir d'école, le reste du jour s'ajoute au report, plafonné à 30 ; il s'utilise samedi et dimanche après le budget du jour ; remis à zéro le lundi. ✎ | « Report de 30 vers le week-end ». |
| A25 | Minutes : débit | `min(dépassement, budget du lendemain)`, appliqué au prochain jour de présence. Un jour débité = une inscription négative, quel que soit le nombre de minutes. | « Une pour une, dans la limite du lendemain ». |
| A26 | Ratio : unité de compte | Positives = galets gagnés (un par un) + lignes faites + mercis reçus. Négatives = rappels reçus + jours débités. Lu à la clôture de la semaine seulement. ✎ | Seule lecture qui donne 42 pour 5. |
| A27 | Ratio : seuils | Aucune négative : « aucune inscription négative ». ≥ 8 : « cible tenue ». De 5 à 8 : « sous la cible ». < 5 : « alerte », et l'écran Règles propose d'alléger la routine la plus rappelée. | § 3.9. |
| A28 | Critères : par routine ou par personne | Par routine. ✎ | La crise d'Emma ne touche que le Matin. |
| A29 | Bornes des critères | ≥ 80 % : réussie. De 50 % inclus à 80 % exclu : rester. < 50 % : effondrement. | Ilyès monte à 80 % juste. |
| A30 | Semaine comptée ou non | Comptée si les jours comptables (hors reprise, Sommeil, jours blancs) font au moins 60 % des jours attendus. Sinon elle ne change rien. | Emma : 4 jours sur 5. |
| A31 | Moment du changement de palier | Au Marché, étape 5, sans discrétion : le moteur applique la règle, le Caissier lit le résultat ; effet le lundi suivant. ✎ | « Au Marché, la règle s'applique ». |
| A32 | Demi-palier | Bloc en deux moitiés (2 galets ; 1 avec le rappel ; 0). Deux semaines de présence réussies de suite, puis palier entier, durée minimale remise à zéro. ✎ | § 3.18, complété. |
| A33 | Effondrement au palier 1 | Pas de descente : proposition d'alléger. | Rien en dessous. |
| A34 | Effondrement aux paliers 3 et 4 | Retour au palier précédent pour deux semaines (galets de nouveau payés), puis remontée directe, durée minimale remise à zéro. Au palier 4, le droit provisoire est suspendu pendant le retour. | Généralise la règle. |
| A35 | Effondrement pendant un retour | Compte pour un retour de plus et relance les deux semaines, sans descendre davantage. | « Un palier, pas deux ». |
| A36 | Palier 4 : comment on compte | L'intéressé déclare ses jours au Marché, sans galets. En S12, c'est un adulte qui compte, sans commentaire. | « Semaine de contrôle ». |
| A37 | Contrôles après l'acquis | Les 5ᵉ et 9ᵉ semaines de présence après l'acquis (S17 et S21), comptées par un adulte et constatées au Marché qui les clôt. Un contrôle raté n'enlève rien : il inscrit un point « à voir dimanche ». | « Le droit devient définitif ». |
| A38 | Premier Marché : le Dos de Karim | 1 bloc sans rappel sur 5 (20 %) : la règle s'applique, retour au pas à pas pour deux semaines. ✎ | Conséquence directe de § 3.18. |
| A39 | « Trois routines au plus, six sur l'année » | Trois routines **en cours** (non acquises) ; six ouvertes au total. Plus aucune ouverture à partir du 4 octobre 2027. | Ilyès en prend une troisième. |
| A40 | Droit acquis manquant | Trois droits ajoutés au catalogue (D11 à D13) : le Sac de sport et les secondes routines d'adultes n'en avaient pas. Un droit ne se prend qu'une fois par personne. | « Ilyès : trois acquis ». |
| A41 | Droit n° 8 « gérer seul ses Minutes » | Hors Escalier : proposé au Marché après quatre semaines de présence sans jour débité. Non joué dans le récit. ✎ | Il n'existe pas de « routine d'écran ». |
| A42 | Sortie anticipée | Au Marché : l'étal personnel se ferme pour de bon ; un dernier échange est possible, le reste s'éteint ; les routines en cours passent au palier 4. | Jules, mai. |
| A43 | Levée | Deux par adulte et par **mois civil** ; la troisième est inscrite « hors quota ». Seule la levée de la règle « chacun son budget d'écran » a un effet mécanique : pas de débit ce jour-là pour les personnes nommées. | Morel : trois levées en janvier. |
| A44 | Qui voit quoi | Tout le monde voit tout, sauf le Miroir, lisible seulement quand un adulte « touche ». Aucun écran n'affiche deux bourses à la fois : la bourse ne paraît que pour la personne qui touche. | « Aucun écran ne met deux bourses côte à côte ». |
| A45 | Validation | Le compteur bouge au geste. L'inscription passe de « déclarée » à « validée » quand un adulte lit le résumé du jour, sinon d'office au changement de jour. | Emma dépense le soir même. |
| A46 | Correction | Deux signatures de personnes différentes, dont l'intéressé ; l'effet de l'inscription est annulé, sans rien de plus. Trois corrections en quatorze jours sur une routine : sept jours de « validation à deux ». | § 3.5 et S4. |
| A47 | Jours sans aucun geste | Un jour où personne n'a rien touché **alors qu'il y avait quelque chose à toucher** (une ligne à valider, tant que le calendrier est à l'étape 1, ou une routine pas à pas ou par bloc attendue ce jour-là) est un « jour blanc » : il ne compte pour personne. Un jour sans geste où rien n'était à toucher (à partir d'avril, quand presque tout se déclare le dimanche) est un jour ordinaire : il n'ajoute rien au décompte et ne le remet pas à zéro. Cinq jours blancs de suite ouvrent le Rattrapage : « Semaine comme d'habitude ? » crédite la moyenne (arrondie à l'entier inférieur) des deux dernières semaines de présence. | S3. Précisé à la recette du démonstrateur (25 décembre 2026) : sans cette condition, chaque semaine ordinaire d'après avril ouvrait le Rattrapage, alors que le silence de la tablette est alors l'effet voulu du plan d'effacement, non une absence des adultes. |
| A48 | Rôles tournants | Caissier : tous, du plus jeune au plus âgé, par configuration. Témoin : enfants, ordre Jules, Emma, Ilyès. Pas de cumul sauf si un seul enfant est présent : le rôle de Témoin passe au suivant. | Donne Ilyès caissier le 13 juin. |
| A49 | Part déclarée (étape 2 du calendrier) | « Part tenue » crédite la part entière ; « part pas tenue » ne crédite rien. | « En un geste ». |
| A50 | Caisse devenue calendrier (étape 3) | Un Marché de présence sur deux, par configuration, à commencer par le premier de l'étape 3 : si au moins 80 % des parts des deux dernières semaines de présence ont été dites « tenues », on choisit la sortie de la quinzaine parmi les lignes de 120 briques au plus. Le solde restant devient une « réserve », encore votable, éteinte à la fermeture. | « Une sortie par quinzaine, de droit ». |
| A51 | Gel de l'argent de poche | Un engagement signé des deux adultes, sans aucun montant saisi. ✎ | « Pas de champ en euros ». |
| A52 | Trêve et ratio | La Trêve et la réparation sont inscrites au Journal et ne comptent ni en positif ni en négatif. | « Ni gain ni perte ». |
| A53 | Carnet | Un merci est visible dès qu'il est écrit ; le Marché le relit. Le moteur ne tient aucun total par auteur ; seul le ratio de la semaine en tient compte. | « Sans compteur ». |
| A54 | Total de la grille de l'option | +3, le Fading compté 0. ✎ | L'addition donnait +4. |
| A55 | Routine « à la semaine » ou au palier Relais non déclarée au Marché | Semaine non comptée, inscrite « non déclarée » ; aucun galet, aucun effet sur le palier. | Jules, le 16 mai. |
| A56 | Format des nombres | Ratio à une décimale, virgule française, arrondi au plus proche (9,75 → 9,8) ; pourcentages arrondis à l'entier. | Lisibilité. |
| A57 | Étal personnel d'un adulte | Les trois lignes « Adulte » (A1 à A3), plus P05 et P10 lues de son côté (un atelier cuisine, une demi-journée avec l'enfant de son choix). | « Cinq lignes, dont deux temps à deux ». |
| A58 | Résumés de semaine | Un `SEMAINE_RESUMEE` ajoute des totaux sans vérifier titulaires ni rotation ; ces contrôles ne valent que pour les gestes joués un à un. | Le récit saute des semaines. |

**Choix de conception relevé comme fragile, non modifié.** Le ratio compte
les galets un par un : il favorise mécaniquement le pas à pas (40 unités
possibles) et serait à revoir avant un pilote. Variante minimale retenue :
ne lire l'alerte qu'à la clôture de la semaine (A26).

## 3. Modèle de données

L'état est un objet JSON sérialisable, jamais modifié en place. Les
catalogues (section 9) vivent dans `js/data.js` et sont référencés par
identifiant.

```jsonc
{
  "version": 1,
  "famille": { "id": "petit-diallo", "nom": "Petit-Diallo" },
  "horloge": { "date": "2027-01-03", "moment": "soir" },   // moment : matin | journee | soir (affichage)
  "comptoir": { "installation": "2027-01-03", "fermeture": "2028-01-02",
                "etape": 1,          // étape du calendrier de fermeture : 1 à 5
                "ferme": false },
  "membres": [
    { "id": "emma",   "prenom": "Emma",   "role": "enfant", "age": 8,  "part": 8,  "minutes": 40,
      "cachet": { "forme": "rond",     "couleur": "#1F6F8B" }, "etal": "ouvert" },   // ouvert | ferme
    { "id": "ilyes",  "prenom": "Ilyès",  "role": "enfant", "age": 10, "part": 10, "minutes": 50,
      "cachet": { "forme": "hexagone", "couleur": "#8A5A0A" }, "etal": "ouvert" },
    { "id": "jules",  "prenom": "Jules",  "role": "enfant", "age": 12, "part": 12, "minutes": 60,
      "cachet": { "forme": "carre",    "couleur": "#3D4A8F" }, "etal": "ouvert" },
    { "id": "sophie", "prenom": "Sophie", "role": "adulte", "age": 40, "part": 24, "minutes": 30,
      "cachet": { "forme": "ovale",    "couleur": "#7A3B5E" }, "etal": "ouvert" },
    { "id": "karim",  "prenom": "Karim",  "role": "adulte", "age": 44, "part": 24, "minutes": 30,
      "cachet": { "forme": "ecusson",  "couleur": "#6B4A2B" }, "etal": "ouvert" }
  ],
  "calendrier": {
    "reference": "2027-01-04",            // lundi d'indice 0
    "alternance": ["grande", "petite"],   // indice de semaine pair → grande, impair → petite
    "exceptions": { "2027-12-27": "grande" },
    "configurations": {
      "grande": { "nom": "Grande Caisse", "libelle": "semaine à cinq",
                  "membres": ["emma", "ilyes", "jules", "sophie", "karim"] },
      "petite": { "nom": "Petite Caisse", "libelle": "semaine à trois",
                  "membres": ["ilyes", "sophie", "karim"] } },
    "joursEcole": [1, 2, 3, 4, 5],        // 1 = lundi
    "sommeils": []                         // { "qui": "emma" | "tous", "du": date, "au": date, "motif": "maladie" }
  },
  "reglesMaison": ["RM1", "RM2", "RM3", "RM4", "RM5"],
  "routines": [
    { "id": "emma-matin", "personne": "emma", "modele": "R01", "nom": "Matin", "jours": [1,2,3,4,5],
      "heureFin": "08:05", "etapes": ["habille", "bol", "dents", "sac"],
      "palier": 1,            // 0 à 5
      "demi": false,          // demi-palier
      "depuis": "2027-01-04", // lundi d'entrée au palier
      "semaines": 0,          // semaines comptées à ce palier
      "suite": 0,             // semaines réussies de suite (≥ 80 %)
      "retours": 0,           // retours déjà subis (2 au plus)
      "retourRestant": 0,     // semaines de retour encore à faire
      "droit": null,          // { "id": "D01", "statut": "provisoire" | "definitif" | "suspendu" }
      "acquisLe": null, "controles": [], "conjointeJusquAu": null }
    // … les neuf autres : tableau ci-dessous
  ],
  "bareme": ["L01","L02","L03","L04","L05","L06","L08","L09","L10","L11","L12","L14"],
  "etals": {
    "soir": ["S1", "S2", "S3", "S4"],
    "personnel": {
      "emma":   ["P01", "P02", "P05", "P09", "P10"],
      "ilyes":  ["P01", "P03", "P04", "P06", "P08"],
      "jules":  ["P01", "P02", "P06", "P07", "P10"],
      "sophie": ["A1", "A2", "A3", "P05", "P10"],
      "karim":  ["A1", "A2", "A3", "P05", "P10"] },
    "commun": ["C1", "C2", "C3", "C4", "C5", "C6", "C7"] },
  "bourses": { "emma": 0, "ilyes": 0, "jules": 0, "sophie": 0, "karim": 0 },
  "caisses": { "grande": { "solde": 0, "visee": null }, "petite": { "solde": 0, "visee": null } },
  "semaine": {                 // la semaine en cours (ici : celle qui s'ouvre le 4 janvier)
    "lundi": "2027-01-04", "config": "grande", "caissier": "emma", "temoin": "jules",
    "titulaires": { "L01": "emma", "L11": "emma", "L03": "ilyes", "L06": "ilyes",
                    "L10": "jules", "L05": "jules",
                    "L14": "sophie", "L09": "sophie", "L08": "sophie", "L04": "sophie",
                    "L12": "karim", "L02": "karim" },
    "choixAnticipes": {},      // { "2027-01-18": { "L06": "emma", … } }
    "galets":    { "emma": 0, "ilyes": 0, "jules": 0, "sophie": 0, "karim": 0 },
    "depenses":  { "emma": 0, "ilyes": 0, "jules": 0, "sophie": 0, "karim": 0 },
    "briques":   { "emma": 0, "ilyes": 0, "jules": 0, "sophie": 0, "karim": 0 },   // brutes, avant plafond
    "lignesFaites": { "emma": 0, "ilyes": 0, "jules": 0, "sophie": 0, "karim": 0 },
    "faitesParLigne": {},      // { "L01": 3 } pour le maximum hebdomadaire
    "mercisRecus": { }, "rappelsRecus": { }, "joursDebites": { }, "relaisRecus": { },
    "parRoutine": { },         // { "emma-matin": { "brut": [0, 0], "critere": [0, 0] } }  [réussites, possibles]
    "partsDeclarees": { },     // étape 2 et suivantes : { "emma": true }
    "depenseCaisse": 0, "soldeReporte": 0, "report": { "emma": 0, "ilyes": 0, "jules": 0 } },
  "jour": { },                 // { "emma-matin": { "etapes": { "habille": "heure" | "tard" }, "rappels": [ "sophie" ],
                               //   "bloc": null | 4 | 2 | 0, "moities": [null, null] }, "lignes": { "L01": "emma" },
                               //   "echangeSoir": { "emma": true }, "geste": false, "resumeLuPar": null }
  "minutes": { },              // { "jules": { "alloue": 60, "debit": 0, "disponible": 60, "utilise": 0, "depassement": 0 } }
  "debitsEnAttente": { },      // { "jules": 25 } : débit à appliquer au prochain jour de présence
  "carnet": [],                // { "id", "date", "de", "a", "texte", "luLe": null }
  "journal": [],               // { "n", "date", "moment", "type", "qui", "par", "valide": "declare" | "d'office" | "<id adulte>", "detail", "montant", "monnaie" }
  "aVoirDimanche": [],         // { "id", "date", "sujet", "par", "tranche": null }
  "levees": [],                // { "date", "adulte", "regle", "pour": [], "horsQuota": false }
  "treves": [],                // { "date", "ditePar", "entre": [], "objet", "reparation": { "par", "id" } }
  "bons": [],                  // { "id", "qui", "ligne", "date", "remisLe": null }
  "bilans": [],                // un par semaine close : voir cloturerSemaine
  "sorties": [],               // étape 3 et suivantes : { "date", "config", "ligne" }
  "marche": null,              // pendant le Marché : { "etape": 1..7, "releves": {}, "verdicts": [], … }
  "marchesManques": 0,
  "releveInitial": { "emma": "16 étapes sur 40", "ilyes": "Matin : 3 jours sur 5",
                     "jules": "Départ : 4 sur 5 ; Travail : 2 sur 5" }
}
```

**Les dix routines à la fin de J0** (toutes : `depuis` 2027-01-04, compteurs
à zéro, `droit` nul).

| id | Personne | Modèle | Nom affiché | Palier d'entrée | Heure de fin | Étapes (ordre) |
|---|---|---|---|---|---|---|
| emma-matin | Emma | R01 | Matin | 1 — pas à pas | 8 h 05 | habille, bol, dents, sac |
| emma-soir | Emma | R02 | Soir | 1 — pas à pas | 21 h 00 | agenda, douche, pyjama, lit |
| ilyes-matin | Ilyès | R01 | Matin | 2 — par bloc | 8 h 05 | les mêmes |
| ilyes-devoirs | Ilyès | R03 | Devoirs | 2 — par bloc | 17 h 30 | § 9.1 |
| jules-depart | Jules | R04 | Départ | 3 — à la semaine | 7 h 40 | § 9.1 |
| jules-travail | Jules | R05 | Travail | 3 — à la semaine | 20 h 00 | § 9.1 |
| sophie-lendemain | Sophie | R08 | Lendemain prêt | 1 — pas à pas | 21 h 00 | repas, sac, cles, ordi |
| sophie-marche | Sophie | R10 | Marche de midi | 2 — par bloc | 14 h 00 | § 9.1 |
| karim-retour | Karim | R09 | Retour rangé | 2 — par bloc | 14 h 30 | § 9.1 |
| karim-dos | Karim | R10 | Dos | 2 — par bloc | 20 h 30 | § 9.1 |

**État initial, en clair.** Dimanche 3 janvier 2027 au soir ; étape 1 ;
bourses 0 ; Grande Caisse 0, Petite Caisse 0 ; semaine du 4 janvier ouverte
en « semaine à cinq », Emma caissière, Jules Témoin, titulaires comme
ci-dessus ; Carnet, Journal, levées vides ; objectif de la Grande Caisse 78
(8 + 10 + 12 + 24 + 24), de la Petite 58 (10 + 24 + 24) ; fermeture
affichée : « dimanche 2 janvier 2028 ».

## 4. Règles formalisées

### 4.1 Conventions du moteur

`js/engine.js` expose `Comptoir` (variable globale et `module.exports`),
sans accès au DOM, sans horloge réelle, sans aléa.

| Fonction | Rôle |
|---|---|
| `etatInitial(donnees)` | construit l'état de fin de J0 à partir de `data.js` |
| `peut(etat, evenement)` | → `{ ok, raison }` ; sert à griser un bouton et à choisir le message (§ 5.10) |
| `appliquer(etat, evenement)` | → nouvel état ; lève une erreur si `peut` dit non ; ajoute les inscriptions au Journal |
| `rejouer(etat, evenements)` | applique une liste dans l'ordre |
| sélecteurs purs | `presents`, `configuration`, `estJourDeReprise`, `part`, `plafondBriques`, `briquesComptees`, `objectif`, `soldeCaisse`, `minutesDuJour`, `ratio`, `tauxRoutine`, `verdictPalier`, `ilManque`, `etalOuvert`, `quotaLevees`, `miroir`, `roles`, `etapeCalendrier` |

### 4.2 Types d'événements

Vocabulaire commun au mode Récit et au mode Libre. `qui` désigne toujours
la personne concernée, `par` celle qui touche.

| Type | Paramètres | Écran d'origine |
|---|---|---|
| `ETAPE_FAITE` | `routine`, `etape`, `aLHeure` (vrai par défaut) | Ardoise |
| `RAPPEL_DONNE` | `routine`, `par` | Ardoise |
| `BLOC_DECLARE` | `routine`, `aLHeure` | Ardoise |
| `MOITIE_DECLAREE` | `routine`, `moitie` (1 ou 2), `aLHeure` | Ardoise |
| `JOURS_DECLARES` | `routine`, `jours`, `repriseTenue` (booléen), `cosignePar`, `controle` (booléen) | Marché 2 |
| `LIGNE_FAITE` | `ligne`, `par`, `tranches` (chantier seulement) | Ardoise |
| `RELAIS_DE_LIGNE` | `ligne`, `par`, `pour` | Ardoise |
| `LIGNE_DECALEE` | `ligne`, `par` | Ardoise |
| `PART_DECLAREE` | `qui`, `tenue` | Marché 2 (étape 2 du calendrier et suivantes) |
| `ECHANGE` | `qui`, `etal` (`soir`, `personnel`), `ligne` | Comptoir, Marché 4 |
| `BON_REMIS` | `bon`, `par` | Comptoir |
| `ECRAN_UTILISE` | `qui`, `minutes`, `lancePar` | Sablier |
| `MERCI_ECRIT` | `de`, `a`, `texte` | Carnet |
| `TREVE_DITE` | `par`, `entre` (deux ids), `objet` | Ardoise |
| `TREVE_CLOSE` | `reparationPar`, `reparation` (id RP) | Ardoise |
| `LEVEE_DECLAREE` | `adulte`, `regle` (id RM), `pour` (ids) | Ardoise, Journal |
| `A_VOIR_DIMANCHE` | `sujet`, `par` | partout |
| `RESUME_LU` | `par` (adulte) | Ardoise |
| `CORRECTION` | `inscription` (n°), `signatures` (deux ids) | Journal |
| `SOMMEIL` | `qui` (id ou `tous`), `du`, `au`, `motif` | Règles |
| `JOUR_SUIVANT` | — | régie |
| `MARCHE_OUVERT` | — | Marché |
| `MARCHE_ETAPE` | `etape` (2 à 7) | Marché |
| `RELEVE_CONTRESIGNE` | `adulte`, `par` (Témoin) | Marché 2 |
| `VOTE_CAISSE` | `ligne`, `pour` (ids), `contre` (ids), `date` (facultative) | Marché 3 |
| `VISEE_CHOISIE` | `ligne` | Marché 3 |
| `SORTIE_QUINZAINE` | `ligne`, `date` | Marché 3 (étape 3 et suivantes) |
| `PALIERS_APPLIQUES` | — | Marché 5 |
| `DROIT_CHOISI` | `routine`, `droit` (id D) | Marché 5 |
| `PROPOSITION_TRANCHEE` | `id`, `decision` (`acceptee`, `refusee`, `reportee`), `signatures` | Marché 6 |
| `ROUTINE_AJOUTEE` | `qui`, `modele`, `palier`, `jours` | Marché 6 |
| `ROUTINE_ALLEGEE` | `routine`, `mode` (`etape`, `heure`), `signatures` | Marché 6 |
| `SORTIE_ANTICIPEE` | `qui` | Marché 6 |
| `LIGNES_CHOISIES` | `semaine` (lundi), `titulaires` (ligne → id) | Marché 7 |
| `MARCHE_CLOS` | — | Marché |
| `SEMAINE_RESUMEE` | voir § 4.4 | récit, régie, Rattrapage |
| `PROLONGATION` | `routine`, `mode` (`trois-mois`, `aide-papier`) | Marché de clôture |
| `FERMETURE` | — | Marché de clôture |

### 4.3 Les règles, une par une

| Fonction du moteur | Entrées | Effet, formule, plafonds | Cas limites | Exemple chiffré |
|---|---|---|---|---|
| `configuration(etat, lundi)` | lundi | `exceptions[lundi]`, sinon `alternance[indice mod 2]`, indice = semaines depuis `reference`. | Lundi antérieur à la référence : `grande`. | 11 janv. : indice 1, « petite ». |
| `presents(etat, date)` | date | Membres de la configuration, moins ceux en Sommeil ce jour-là. | Sommeil `tous` : liste vide, aucun geste possible sauf le lever. | Mardi 12 janv. : Ilyès, Sophie, Karim. |
| `estJourDeReprise(etat, qui, date)` | — | Vrai si `qui` est présent ce jour et absent la veille. | Faux le 4 janv. 2027 (présents à J0). | Emma, lundi 18 janv. : vrai. |
| `payerEtape` (`ETAPE_FAITE`) | routine au palier 1 | `aLHeure` : +1 galet, brut +1, critère +1 si le jour compte. Sinon inscription « après l'heure », 0. | Une étape se touche une fois par jour ; retouchée, rien. | Emma, lundi soir : 3 étapes à l'heure, `lit` après l'heure : +3. |
| `donnerRappel` (`RAPPEL_DONNE`) | routine, adulte ou Témoin | Inscription négative pour l'intéressé, portée au Journal sous le nom de `par`. | Second rappel du jour : inscrit, marqué « de trop ». Interdit aux réglages « à la semaine ». | Mardi : Karim rappelle les Devoirs d'Ilyès. |
| `payerBloc` (`BLOC_DECLARE`) | routine au palier 2 entier | Rappels du jour : 0 → 4 galets, réussite ; 1 → 2 galets ; 2 ou plus, ou `aLHeure` faux → 0. | Une déclaration par jour. | Ilyès, vendredi, deux rappels : 0. |
| `payerMoitie` (`MOITIE_DECLAREE`) | routine au demi-palier | Par moitié : 2 galets, réussite ; 1 si le rappel du jour est tombé avant elle ; 0 après l'heure. Moitié 1 : étapes 1 et 2 avant l'heure intermédiaire ; moitié 2 : étapes 3 et 4 avant l'heure de fin. | Le rappel unique ne pénalise qu'une moitié. | Emma, 12 avril : 2 + 2. |
| `declarerJours` (`JOURS_DECLARES`) | routine au palier 3 ou 4 | Palier 3 : + 4 × `jours`. Palier 4 : aucun galet. Critère : `(jours − a) / (attendus − b)`, avec b = 1 si la semaine a un jour de reprise, et a = 1 si ce jour-là est déclaré tenu (`repriseTenue`). | `cosignePar` obligatoire et différent de l'intéressé ; adulte pour un enfant, Témoin pour un adulte. | Jules, 10 janv. : Départ 5 → 20 ; Travail 3 → 12. |
| `faireLigne` (`LIGNE_FAITE`) | ligne, par | + valeur aux briques brutes de `par` ; + 1 ligne faite. `briquesComptees = min(brutes, floor(1,5 × part))`. | Refus : pas titulaire d'une ligne tenue ; âge ; déjà faite ce jour ; maximum hebdomadaire. Chantier : 1 brique par tranche, 12 au plus par semaine pour tous. | Emma, samedi : L11, +3 → 9 sur 8 (plafond 12). |
| `relayerLigne` (`RELAIS_DE_LIGNE`) | ligne, par, pour | Briques à la part de `pour` ; rien pour `par`. | Deux relais reçus au plus par semaine ; `par` doit avoir l'âge de la ligne. | — |
| `part(etat, qui, lundi)` | — | `ceil(part × jours de présence / 7)`. | 7 jours : part entière. | Julien Morel, 5 jours : 18. |
| `objectif(etat)` | — | Somme des `part` des présents de la semaine. | Indicatif. | 78 ; 58. |
| `soldeCaisse(etat, config)` | — | `soldeReporte + Σ briquesComptees − depenseCaisse` pour la configuration en cours ; `solde` mémorisé pour l'autre. | — | 10 janv. : 0 + 82 − 25 = 57. |
| `voterCaisse` (`VOTE_CAISSE`) | ligne, voix | Si `pour > contre` et solde ≥ prix : dépense, crée un bon commun. | Un achat par Marché ; égalité : rien. | Crêpes : 5 voix, −25. |
| `echanger` (`ECHANGE`) | qui, étal, ligne | − prix à la bourse ; + bon « à remettre ». | `etalOuvert` (A21) ; bourse suffisante ; étal non fermé. | Emma, lundi : S2, 7 − 4 = 3. |
| `plafonnerBourses` | fin de l'étape 4 du Marché | Pour chaque présent : `excedent = max(0, bourse − 60)` ; s'éteint ; inscription « excédent éteint ». | Semaine sans Marché : au changement de semaine. | Aucun excédent dans le récit. |
| `minutesDuJour(etat, qui)` | — | Enfant : `age × 5`, doublé samedi et dimanche. Adulte : 30 si un enfant est présent. `disponible = alloue − debit`. Samedi et dimanche : le report (30 au plus) s'ajoute. | Droit D08 : plus de sablier. Étape 3 : sablier facultatif. | Jules, vendredi 8 : 60 − 25 = 35. |
| `utiliserEcran` (`ECRAN_UTILISE`) | qui, minutes | `utilise += minutes` ; `depassement = max(0, utilise − disponible)`, le report étant ajouté au disponible le samedi et le dimanche. Premier dépassement du jour : une inscription négative. | Levée de RM3 pour `qui` ce jour : pas de débit. Écran regardé ensemble : aucun événement. | Jules : 85 − 60 = 25. Karim : 42 − 30 = 12. |
| `passerAuJourSuivant` (`JOUR_SUIVANT`) | — | Valide d'office les inscriptions « déclarées ». Jour d'école : `report = min(30, report + reste)`. `debit du lendemain = min(depassement, budget du lendemain)`, mis en attente si la personne s'absente. Jour sans aucun geste alors qu'il y avait quelque chose à toucher : jour blanc (A47). Remet `jour` à zéro. Le lundi : nouvelle semaine (configuration, rôles, titulaires choisis, report à zéro, plafond si pas de Marché). | Dimanche sans Marché : `marchesManques + 1` ; à 2, message de l'Ardoise. | Samedi 9 : Karim 30 − 12 = 18 ; reports 30. |
| `ratio(etat, qui)` | semaine en cours ou bilan | `positives = galets + lignesFaites + mercisRecus` ; `negatives = rappelsRecus + joursDebites` ; niveau selon A27. | `negatives = 0` : pas de quotient. | Emma : 42 / 5 = 8,4. |
| `tauxRoutine(etat, routine)` | compteurs de la semaine | `critere[0] / critere[1]`. Palier 1 : étapes ; palier 2 : blocs à 4 ; demi : moitiés à 2 ; paliers 3 et 4 : jours. | Non comptée si jours comptables < 60 % des jours attendus. | Ilyès, Matin : 4 / 5 = 80 %. |
| `verdictPalier` puis `PALIERS_APPLIQUES` | chaque routine des présents | Dans l'ordre : (1) semaine non comptée → rien. (2) `semaines + 1` ; `suite + 1` si ≥ 80 %, sinon 0. (3) En retour : < 50 % → `retours + 1`, `retourRestant = 2` ; sinon `retourRestant − 1` ; à 0 → palier + 1, `demi` vrai si l'on revient au palier 2, compteurs à zéro. (4) < 50 % : palier 1 → proposition d'alléger ; `retours = 2` → « à redéfinir » ; sinon `retours + 1`, palier − 1, `retourRestant = 2`. (5) `demi` et `suite ≥ 2` → palier entier, compteurs à zéro. (6) `semaines ≥ duree[palier]` et `suite ≥ 2` → palier + 1, compteurs à zéro. | `duree = {1: 2, 2: 3, 3: 3, 4: 4}`. Entrée au palier 4 : `DROIT_CHOISI` exigé, droit provisoire. Entrée au palier 5 : `acquisLe`, droit définitif, deux contrôles (A37). | Karim, Dos, 10 janv. : 1 / 5 → retour au palier 1. Ilyès, Matin : 80, 100, 80 % → palier 3 le 25 janv. |
| `declarerLevee` (`LEVEE_DECLAREE`) | adulte, règle | Rang dans le mois civil ; `horsQuota` si rang > 2. | N'interdit rien. | Julien Morel : 21, 23, puis 28 janv. hors quota. |
| `miroir(etat)` | — | Par adulte, depuis J0 et sur 14 jours : rappels donnés par destinataire, dont « de trop » ; résumés lus ; levées (quota, hors quota) ; corrections signées. | Visible seulement si un adulte touche. | 1ᵉʳ févr. : Karim 9, 6, 0. |
| `corriger` (`CORRECTION`) | inscription, deux signatures | Annule l'effet (galet, brique, rappel) ; l'inscription reste, barrée. | Signatures distinctes, dont l'intéressé. Trois en 14 jours sur une routine : `conjointeJusquAu = date + 7`. | S4 de l'option. |
| `roles(etat, lundi)` | — | A48. | — | Semaine du 7 juin : Ilyès caissier, Jules Témoin. |
| `declarerPart` (`PART_DECLAREE`) | qui, tenue | Tenue : briques brutes = part. | À partir de l'étape 2 du calendrier, `LIGNE_FAITE` n'existe plus. | 16 mai : 5 parts tenues, +78. |
| `sortirDeLEtal` (`SORTIE_ANTICIPEE`) | qui | `etal = ferme` après les échanges du jour ; bourse restante éteinte à `MARCHE_CLOS` ; routines en cours → palier 4 le lundi. | Irréversible. | Jules : 52 − 40 = 12 éteints. |
| `etapeCalendrier(date)` | — | 1 jusqu'au 4 avril 2027 ; 2 dès le 5 avril ; 3 dès le 5 juillet ; 4 dès le 4 octobre ; 5 après `FERMETURE`. | — | 12 avril : 2. |
| `fermer` (`FERMETURE`) | — | `ferme` vrai ; bourses et réserves éteintes ; produit le relevé de clôture (acquis datés, routines prolongées, ce qui reste). | Une routine non acquise : `PROLONGATION` avant. | 2 janv. 2028. |

### 4.4 `SEMAINE_RESUMEE`

Applique d'un coup le reste d'une semaine (le récit saute des jours ; la
régie et le Rattrapage s'en servent aussi). Tout s'**ajoute** à ce qui a
déjà été joué ; la date passe au dimanche de la semaine, moment « soir ».

```jsonc
{ "type": "SEMAINE_RESUMEE",
  "routines": { "ilyes-devoirs": { "galets": 14, "brut": [3, 5], "critere": [3, 5] } },  // réussites, possibles
  "briques":  { "ilyes": { "brutes": 13, "lignes": 8 } },
  "rappels":  [ { "par": "karim", "a": "ilyes", "routine": "ilyes-devoirs", "n": 3 } ],
  "joursDebites": { }, "mercis": [ ], "echanges": [ { "qui": "emma", "etal": "soir", "ligne": "S2" } ],
  "resumesLus": { "sophie": 4, "karim": 2 } }
```

Les routines aux paliers 3 et 4 n'y figurent pas : elles se déclarent au
Marché.

### 4.5 Ordre d'application au Marché

`MARCHE_OUVERT` (les mercis passent « lus ») → étape 2 : déclarations et
contresignatures → étape 3 : vote → étape 4 : échanges, puis
`plafonnerBourses` → étape 5 : `PALIERS_APPLIQUES`, puis les `DROIT_CHOISI`
→ étape 6 : propositions, ratio, routines → étape 7 : `LIGNES_CHOISIES` →
`MARCHE_CLOS` : écrit le bilan de la semaine dans `bilans`, mémorise le
solde de la Caisse, remet `marchesManques` à zéro.

## 5. Écrans

### 5.1 Le cadre commun

De haut en bas : **bandeau** (fond ardoise) — le nom « Le Comptoir », la
date en toutes lettres suivie de « semaine à cinq » ou « semaine à trois »,
puis la rangée **« Qui touche ? »** : les cachets des présents (44 px au
moins) ; les absents sont grisés avec la mention « en sommeil ». Le cachet
choisi a un double filet. **Rail de gauche** : sept entrées, pictogramme et
mot. **Zone de l'écran**. **Pied du produit** : « Fermeture du comptoir :
dimanche 2 janvier 2028 — dans 52 semaines ». La régie vient en dessous.

Ancres : `#ardoise`, `#comptoir`, `#carnet`, `#marche`, `#regles`,
`#journal`, `#escalier`. Sans cachet choisi, tout se lit et rien ne se
touche ; le message est « Touche ton cachet d'abord. »

**Téléphone (390 × 844).** Le rail devient une barre d'onglets défilante
au-dessus de la régie ; « Qui touche ? » se réduit à un cachet qui ouvre
une feuille ; l'Ardoise montre une colonne à la fois, avec des points de
pagination ; les tableaux deviennent des listes.

### 5.2 L'Ardoise du jour

**But.** Faire et voir la journée, en deux secondes par geste.

| Zone | Composant | Affiche (source) | Geste → événement |
|---|---|---|---|
| Colonnes | une par présent : cachet, prénom, insignes « Caissier », « Témoin » (`semaine`) ; mention « Jour de reprise — ne compte pas pour l'Escalier » (`estJourDeReprise`) | — | toucher l'en-tête choisit la personne |
| Routine, palier 1 | quatre boutons-pictogrammes, cochés ou « après l'heure » (`jour`) | galets du jour en pastilles | touche → `ETAPE_FAITE` ; petit bouton « après l'heure » → `aLHeure: false` |
| Routine, palier 2 | un bouton « Bloc fait » ; résultat « 4 », « 2 » ou « 0 » | pastille « 1 rappel » | `BLOC_DECLARE` ; petit bouton « après l'heure » |
| Routine, demi-palier | deux boutons : « Avant 7 h 45 — habillée, bol » et « Avant 8 h 05 — dents, sac » | — | `MOITIE_DECLAREE` |
| Routine, palier 3 | texte « Tu déclares dimanche. » | — | aucun |
| Routine, palier 4 | texte « Palier Relais — rien à toucher. » et le droit provisoire | `droit` | aucun |
| Routine acquise | tampon « ACQUIS · 14 mars » et le droit | `acquisLe` | ouvre l'Escalier |
| Rappel | bouton « Rappel » sous la routine d'un autre, si un adulte ou le Témoin touche | « Un seul. Muet au pas à pas : montre le pictogramme. » | `RAPPEL_DONNE` |
| Lignes | les lignes dont la personne est titulaire ; boutons « Fait », « Décaler », « Relais de ligne » | valeur en briques, « fini quand : … » | `LIGNE_FAITE`, `LIGNE_DECALEE`, `RELAIS_DE_LIGNE` |
| Sablier | pastille « 60 min » (`minutesDuJour`) ; « 35 min (25 retirées hier) » ; le week-end « 120 min + 30 de report » | — | ouvre le Sablier (§ 5.9) |
| Bas | la Caisse de la semaine : nom, solde, « cette semaine : 44 sur 78 », visée « il manque 63 briques pour la piscine » | `soldeCaisse`, `objectif`, `visee` | ouvre le Comptoir |
| Bas | boutons « Trêve », « À voir dimanche », et pour un adulte « Levée », « Résumé du jour » | — | § 5.9 |

**États vides.** Aucune ligne : « Pas de ligne cette semaine. » Personne en
Sommeil : colonne absente. Samedi et dimanche : « Pas de routine
aujourd'hui. » Deux Marchés manqués : bandeau « On le tient, on le déplace,
ou on met le comptoir en sommeil ? »

**Ce que l'Ardoise n'affiche jamais** : une bourse ailleurs que dans la
colonne de la personne qui touche (« Il te manque 6 galets pour l'atelier
cuisine »), un total comparé, un classement.

### 5.3 Le Comptoir

**But.** Voir ce que l'on peut obtenir, et échanger. Trois onglets.

| Zone | Affiche | Geste |
|---|---|---|
| En-tête | « Bourse d'Emma : 15 galets » et les galets dessinés (jusqu'à 60) — pour la seule personne qui touche | — |
| Petit étal du soir | S1 à S4 ; état : « Échanger », « Il te manque 2 galets », « Réservé aux routines pas à pas », « Déjà un échange ce soir », « Ouvert du lundi au vendredi » | `ECHANGE` (confirmation en page : « 4 galets contre l'histoire lue à deux ? ») |
| Étal personnel | les cinq lignes de la personne, la durée selon l'âge ; en semaine : « Ouvre samedi. » | `ECHANGE` |
| Étal commun | la Caisse en cours, C1 à C7 : « Il manque 63 briques » ou « Possible — se vote au Marché » | aucun hors Marché |
| Bons | « À remettre : coucher retardé de 20 minutes (Emma, samedi 9) » | « Remis » → `BON_REMIS` (Caissier ou adulte) |

États vides : « Rien à remettre. » ; étal fermé : « Tu es sorti de l'étal
le 16 mai. Ta part, les règles et le Marché restent. »

### 5.4 Le Carnet des mercis

Liste de mots datés, du plus récent au plus ancien : « jeudi 7 janvier —
Emma à Ilyès » puis le texte. Aucun compteur, aucun tri par personne.
Bouton « Écrire un merci » : destinataire (un cachet, jamais soi-même),
texte de 140 caractères au plus, bouton « Dicter — simulé » qui dépose une
phrase d'exemple → `MERCI_ECRIT`. Mention sous chaque mot : « à relire
dimanche » puis « lu au Marché du 10 janvier ». État vide : « Rien encore.
Un merci s'écrit par celui qui a été aidé. » Aucun bouton pour demander un
merci.

### 5.5 Le Marché

Mode guidé (§ 5.11). Hors dimanche : « Le Marché se tient dimanche. » et
la liste « À voir dimanche ».

### 5.6 Les Règles

Six onglets, tous en lecture hors Marché.

| Onglet | Contenu |
|---|---|
| Barème | routines et lignes du barème, valeurs, « fini quand » ; bouton « Imprimer — simulé » ; signatures des cinq |
| Réglages | par personne et par routine : réglage, phrase de justification (§ 9.8) |
| Équité | la fiche « cinq minutes par année d'âge » : pour chacun, âge, part, Minutes ; « Une brique vaut une brique à tout âge : c'est la part qui change. » |
| Règles de maison | RM1 à RM5, signées ; « valables pour les adultes » |
| Ratio | par personne, dernière semaine close : « 42 inscriptions positives pour 5 rappels : 8,4 pour 1 — cible tenue » ; semaine en cours : les deux nombres, sans niveau |
| Calendrier | les cinq étapes de la fermeture, l'étape en cours marquée, les dates ; Sommeil (« Mettre en sommeil ») |

Message d'alerte du ratio : « Moins de 5 pour 1 cette semaine. Proposition :
alléger le Matin — une étape de moins, ou dix minutes de plus. On ne monte
jamais le prix. »

### 5.7 Le Journal

**But.** Le registre complet, où chaque inscription porte un nom.

| Zone | Contenu | Geste |
|---|---|---|
| Filtres | personne, type (galets, briques, Minutes, rappels, échanges, levées, Trêves, corrections), auteur | — |
| Registre | lignes numérotées : « n° 37 — mar. 5 — Rappel — Devoirs d'Ilyès — par Karim — validé par Sophie » | « Corriger » : deux cachets à toucher → `CORRECTION` |
| Rappels donnés | tableau adulte × destinataire, depuis J0 | — |
| Levées | « Julien a levé la règle console, jeudi » ; quota du mois : « 1 sur 2 » ; « levée hors quota » | « Déclarer une levée » |
| Miroir des adultes | si un adulte touche : rappels, résumés lus, levées, côte à côte pour les deux adultes | sinon : « Le Miroir se lit au Point des adultes. » |

État vide : « Registre ouvert le 3 janvier 2027. Aucune inscription. »

### 5.8 L'Escalier

Une carte par routine de la personne qui touche (les autres se déplient).
Chaque carte : un escalier de six marches (0 Relevé initial, 1 Pas à pas,
2 Par bloc, 3 À la semaine, 4 Relais, 5 Acquis), un repère sur la marche
en cours ; « depuis le 4 janvier — semaine 1 sur 3 au moins » ; le critère
en clair : « Pour monter : 80 % deux semaines de présence de suite. Cette
semaine : 4 blocs sur 5, 80 %. » ; l'historique des semaines en pastilles
de pourcentage ; « Retours : 1 sur 2 » ; le droit acquis, « provisoire » ou
« définitif » ; les contrôles à venir. En retour : « Palier 1 pour deux
semaines (1 sur 2). Ta bourse ne bouge pas. » Routine acquise : tampon
« ACQUIS » et la date.

### 5.9 Les dialogues (dans la page, jamais `alert`)

| Dialogue | Contenu | Événement |
|---|---|---|
| Sablier | cadran, « 60 min » ; boutons « + 5 min », « + 15 min », « Il sonne », « Arrêter » ; mention « simulé : le temps avance quand on touche ». À l'arrêt : « 85 minutes. 25 de trop : demain, il t'en reste 35. » | `ECRAN_UTILISE` |
| Trêve | « Qui ? » (deux cachets), « L'objet posé : … », sablier de dix minutes (bouton « Dix minutes passées — simulé »), « Une phrase chacun », puis les dix réparations | `TREVE_DITE`, `TREVE_CLOSE` |
| Levée | règle levée, pour qui ; « 2ᵉ levée de janvier sur 2 » ou « hors quota : elle sera inscrite » | `LEVEE_DECLAREE` |
| À voir dimanche | une ligne de texte | `A_VOIR_DIMANCHE` |
| Résumé du jour | les inscriptions du jour ; « Tout est juste » | `RESUME_LU` |
| Refus d'une ligne | « Tu peux la faire, la décaler, ou demander un relais de ligne. » | selon le bouton |
| Rattrapage | par personne : « Semaine comme d'habitude ? » Oui / Non ; « Ces jours ne comptent pas pour l'Escalier. » | `SEMAINE_RESUMEE` |
| Relevé de clôture | acquis datés, droits, ce qui reste ; « Imprimer — simulé » | — |

### 5.10 Messages de refus (`peut` → texte)

| Raison | Texte |
|---|---|
| `PAS_TA_COLONNE` | « Ce n'est pas ta colonne. » |
| `ETAL_SEMAINE` | « L'étal personnel ouvre samedi. » |
| `BOURSE` | « Il te manque 6 galets. » |
| `PETIT_ETAL` | « Le petit étal est réservé aux routines pas à pas. » |
| `LIGNE_TENUE` | « Cette ligne est à Jules cette semaine. Il peut te demander un relais de ligne. » |
| `LIGNE_AGE` | « Cette ligne se prend à partir de 9 ans. » |
| `RELAIS_MAX` | « Deux relais de ligne reçus cette semaine : c'est le maximum. » |
| `ROTATION` | « Tu as eu cette ligne deux semaines de suite. Choisis-en une autre. » |
| `CAISSE` | « Il manque 63 briques. » |
| `COSIGNATURE` | « Il faut une seconde signature. » |
| `AU_MARCHE` | « Cela se décide au Marché. Touche “À voir dimanche”. » |
| `ROUTINES_MAX` | « Trois routines en cours au plus. » |
| `PLUS_DE_ROUTINE` | « Plus de nouvelle routine depuis octobre. » |
| `PAS_DE_PRIX` | « Rien ne se négocie ici. Propose-le dimanche. » |
| `FERME` | « Le comptoir a fermé le 2 janvier 2028. » |

### 5.11 Le parcours guidé du Marché, temps par temps

Barre de sept pastilles numérotées ; bouton « Étape suivante » (le Caissier
ou un adulte) ; durée indicative affichée, sans chronomètre.

| # | Étape (durée) | Ce que l'écran montre | Gestes | Texte lu par le Caissier |
|---|---|---|---|---|
| 1 | Le Carnet (2 min) | les mercis de la semaine, un par un, plein écran | « Suivant » | « On lit le Carnet. » |
| 2 | Les relevés (5 min) | **un** relevé à la fois, adultes d'abord : galets gagnés, dépensés, bourse ; briques sur part ; « ce que je n'ai pas tenu » (routines à zéro, minutes de trop) ; pour les réglages « à la semaine », un sélecteur de jours 0 à 5 par routine ; à partir de l'étape 2 du calendrier, deux boutons « Part tenue », « Part pas tenue » | `JOURS_DECLARES`, `RELEVE_CONTRESIGNE`, `PART_DECLAREE` | « Karim, ton relevé. Tu commences par ce que tu n'as pas tenu. » |
| 3 | La Caisse et le vote (3 min) | « Grande Caisse : 82 briques pour un objectif de 78 » ; les lignes de l'étal commun, possibles ou non ; les cachets pour voter | `VOTE_CAISSE` ou `VISEE_CHOISIE` | « Qu'est-ce qu'on s'offre, ou qu'est-ce qu'on vise ? » |
| 4 | Les échanges (3 min) | pour la personne qui touche : son étal personnel ; si sa bourse dépasse 60 : « Tu as 74 galets : au-delà de 60, l'excédent s'éteint. Échange au moins 14. » | `ECHANGE` | « L'étal est ouvert. » |
| 5 | Les paliers (3 min) | par routine : le taux, le verdict (« monte », « reste », « un palier de moins »), et la phrase ; à l'entrée au palier 4, le choix du droit | `PALIERS_APPLIQUES`, `DROIT_CHOISI` | phrases PH07 et PH08 |
| 6 | Les règles et les propositions (3 min) | le ratio de chacun ; la liste « À voir dimanche » ; boutons « Acceptée », « Refusée », « Reportée » (deux signatures d'adultes pour toucher au barème) ; « Nouvelle routine », « Sortir de l'étal » | `PROPOSITION_TRANCHEE`, `ROUTINE_AJOUTEE`, `ROUTINE_ALLEGEE`, `SORTIE_ANTICIPEE` | « Une brique, c'est cinq minutes. Pour tout le monde. » |
| 7 | Les lignes (2 min) | les lignes du barème ; tour de rôle, le plus jeune d'abord ; pour ceux qui partent lundi : « Tu choisis pour ton retour, le 18 janvier. » | `LIGNES_CHOISIES`, puis `MARCHE_CLOS` | « Emma, tu commences. » |

Fin : « Marché clos. Prochain Marché : dimanche 17 janvier. »

### 5.12 Ce qui change à chaque étape du calendrier

| Écran | Étape 1 (jusqu'au 4 avril) | Étape 2 (5 avril) | Étape 3 (5 juillet) | Étape 4 (4 octobre) | Étape 5 (après le 2 janvier 2028) |
|---|---|---|---|---|---|
| Ardoise | tout | plus de bouton « Fait » sur les lignes : leur nom seul | sablier marqué « facultatif » ; la Caisse du bas devient « Prochaine sortie : samedi 24 juillet » | colonnes sans routine en cours : « Rien à toucher. » | remplacée par « Ce qui reste » : règles de maison, droits acquis, date du prochain Marché |
| Comptoir | trois étals | petit étal masqué s'il n'a plus de titulaire (« fermé depuis avril ») | l'étal commun devient « Calendrier des sorties » et « Réserve : 10 briques » | étals personnels fermés un à un : « Fermé : toutes tes routines sont acquises. » | « Le comptoir est fermé. » |
| Carnet | tout | tout | tout | tout | lecture seule ; « Le Carnet continue sur papier. » |
| Marché | sept étapes | étape 2 : « Part tenue » | étape 3 : le constat « la maison tourne » et la sortie de quinzaine | étape 6 : plus de « Nouvelle routine » | quatre temps : Carnet, ce que je n'ai pas tenu, sortie, règles |
| Règles | tout | Barème : les lignes sans valeur à saisir | budget d'écran « écrit, sans sablier obligatoire » | — | règles de maison et relevé de clôture |
| Journal | tout | plus d'inscriptions de briques ligne à ligne | plus d'inscriptions de Minutes, sauf sablier lancé | — | lecture seule |
| Escalier | tout | tout | tout | bouton « Nouvelle routine » absent | liste des acquis, datés |

## 6. Direction visuelle

**Intention.** Le registre d'un petit commerce de quartier : du papier
ligné, de l'encre, un filet rouge de marge, des tampons. Rien ne joue, rien
ne clignote ; l'écran a l'exactitude un peu sèche d'un livret de règles, et
la seule chaleur vient des matières — le verre des galets, le bois des
briques, le sable du sablier. Un enfant de 8 ans y voit des objets à
compter, un enfant de 12 ans un relevé de compte, un adulte un budget.

**Palette.** Contrastes calculés (WCAG) ; tout texte dépasse 4,5 pour 1.

| Rôle | Couleur | Emploi | Contraste |
|---|---|---|---|
| Papier | `#F4EFE3` | fond de page | — |
| Carte | `#FBF8F1` | fiches, colonnes, dialogues | — |
| Encre | `#1F2A33` | texte | 12,7 sur papier ; 13,8 sur carte |
| Encre douce | `#55606B` | texte secondaire, dates | 5,6 ; 6,1 |
| Ardoise | `#2C4A44` | bandeau du haut, en-têtes ; texte `#F4EFE3` | 8,4 |
| Filet | `#C9BFA8` | lignes du registre (décor) | — |
| Filet fort | `#8C8371` | contours de boutons et de champs | 3,3 (non textuel) |
| Marge | `#B23A2E` | filet vertical de marge ; « hors quota » | 5,2 |
| Galet | `#1F6F8B` ; clair `#D6E8EE` | tout ce qui est galet ; texte blanc sur fond galet | 4,9 sur papier ; blanc : 5,7 |
| Brique | `#A4492C` ; clair `#F0DDD3` | tout ce qui est brique | 5,1 ; blanc : 5,9 |
| Sable | texte `#7A5600` ; fond `#E8B93C` ; clair `#F6E7B8` | Minutes, sablier ; encre sur fond sable | 5,8 ; encre : 8,0 |
| Prune | `#7A3B5E` | le Carnet, les mercis | 7,0 |
| Vert tampon | `#2F6B4A` | « ACQUIS », droits acquis | 5,5 |
| Focus | `#0B57D0` | anneau de focus, 3 px, décalé de 2 px | 5,6 |

Une monnaie, une couleur, partout : le bleu ne sert qu'aux galets, la terre
cuite qu'aux briques, le sable qu'aux Minutes, la prune qu'aux mercis. Un
zéro n'est jamais rouge : c'est un cercle vide en encre douce. L'ardoise
verte du bandeau reste en haut de l'écran, loin de la régie anthracite.

**Typographie.** Titres : *Spectral* (600), repli `Georgia, "Times New
Roman", serif`. Texte : *IBM Plex Sans* (400, 600), repli `system-ui,
"Segoe UI", Roboto, sans-serif`. Chiffres, dates, numéros d'inscription :
*IBM Plex Mono* (500) avec `font-variant-numeric: tabular-nums`, repli
`ui-monospace, Consolas, monospace`. Corps 17 px sur tablette, 16 px sur
téléphone ; chiffres des compteurs 28 px ; petites capitales espacées pour
les en-têtes de colonnes du registre.

**Formes, textures, mouvement.** Angles presque droits (rayon 3 px), filets
d'un pixel, pas d'ombre portée : les fiches sont posées, pas flottantes. Le
fond porte un lignage horizontal très pâle (dégradé CSS répété tous les
32 px) et un filet de marge vertical à gauche des registres. Les boutons
sont des étiquettes encadrées ; l'action principale est pleine, couleur
encre. Les tampons (« ACQUIS », « REMIS », « HORS QUOTA ») sont en
capitales, inclinés de 4 degrés, cadre double. Mouvements : un galet tombe
dans le bocal en 250 ms, une brique se pose en 200 ms, le sable s'écoule
par paliers ; rien d'autre ne bouge. Avec `prefers-reduced-motion`, tout
est instantané. Ni confettis, ni étoiles, ni jauge qui pulse.

**À dessiner en SVG en ligne**, au trait de 1,5 px, deux couleurs au plus
par dessin, sur une grille de 24 px :

| Objet | Dessin |
|---|---|
| Cachets des cinq membres | une initiale en Spectral dans une forme pleine de sa couleur : rond (Emma), hexagone (Ilyès), carré (Jules), ovale (Sophie), écusson (Karim) ; double filet si la personne touche ; hachuré si en sommeil. Aucun visage. |
| Galet | ovale irrégulier, bleu, un reflet clair |
| Bocal | bocal de verre au trait ; les galets s'y empilent par rangs de six (60 au plus) |
| Brique | pavé de bois à trois faces, terre cuite ; la Caisse est un muret : dix briques par rang, une ligne repère à l'objectif |
| Sablier | deux ampoules, sable ocre ; cinq niveaux de remplissage |
| Escalier | six marches en coupe, numérotées ; le cachet de la personne posé sur la marche en cours ; une flèche descendante fine pour un retour |
| Pictogrammes d'étapes | douze : vêtement, bol, brosse à dents, cartable et chaussures, agenda, douche, pyjama, lit, repas, clés, écran fermé, tapis |
| Pictogrammes du rail | ardoise, comptoir (auvent), carnet, balance (Marché), règle graduée, registre, escalier |
| Tampons | cadre double et texte |
| Cloche de Trêve | une sonnette de comptoir |

Sobriété : pas de dégradés hors le reflet du galet, pas de personnage, pas
de décor de boutique ; l'auvent du rail est le seul rappel du commerce.

## 7. Scénario du mode Récit

**Notation des événements.** `ÉTAPES r : a, b` = un `ETAPE_FAITE` à l'heure
par étape citée ; `TARD r : a` = `ETAPE_FAITE` avec `aLHeure: false` ;
`RAPPEL r ← x` = `RAPPEL_DONNE` par x ; `BLOC r (4)` = `BLOC_DECLARE`, le
résultat attendu entre parenthèses ; `LIGNE L01 · x` = `LIGNE_FAITE` ;
`ECHANGE x · étal · ligne`. Les autres types sont écrits en entier.

**Notation des états.** **B** = bourses Emma / Ilyès / Jules / Sophie /
Karim. **G** = galets gagnés dans la semaine, même ordre. **Br** = briques
comptées de la semaine, même ordre. **GC**, **PC** = soldes de la Grande et
de la Petite Caisse. Ce qui n'est pas répété n'a pas changé.

**Menu « Aller à… ».** J0 → pas 1 ; lundi → 3 ; mardi → 5 ; mercredi → 6 ;
jeudi → 8 ; vendredi → 11 ; samedi → 13 ; dimanche → 14 ; mois 1 → 21 ;
mois 3 → 25 ; mois 6 → 29 ; mois 12 → 33. Les pas 1 à 24 se déduisent de
l'état initial en rejouant les événements ; les pas 25, 28, 29, 30, 31, 32
et 33 partent d'un état de saut (section 8), puis appliquent leurs
événements.

### J0 et la première semaine

| # | Date simulée | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|---|
| 1 | dim. 3 janv. 2027, soir | Règles, onglet Réglages | Les cinq sont à table ; Sophie présente le comptoir. Trois monnaies, pas d'argent, pas d'amende, fermeture dans un an. — « Tu contresignes Karim et moi. » | aucun | état initial ; B 0/0/0/0/0 ; GC 0 ; PC 0 |
| 2 | dim. 3 janv., soir | Ardoise | Chacun a ses routines, son réglage, sa part ; sur l'Ardoise s'affiche la date de fermeture. — « Et quand ils sont pas là, j'ai quoi, moi ? — Une Caisse à trois. » | aucun | pied : « dimanche 2 janvier 2028 » ; objectifs 78 et 58 |
| 3 | lun. 4 janv., matin | Ardoise | 7 h 10 : Sophie pose le pictogramme « habillée » et ne dit rien. Emma lâche quatre galets dans son bocal ; Ilyès, prêt à 8 h 04, touche son bloc. | `JOUR_SUIVANT` ; ÉTAPES emma-matin : habille, bol, dents, sac ; BLOC ilyes-matin (4) | B 4/4/0/0/0 ; G 4/4/0/0/0 ; GC 0 |
| 4 | lun. 4 janv., soir | Comptoir (Emma touche) | Emma fait trois étapes sur quatre, au lit à 21 h 05. Au petit étal, elle échange 4 galets contre l'histoire lue à deux. | BLOC sophie-marche (4) ; BLOC karim-retour (4) ; BLOC karim-dos (4) ; BLOC ilyes-devoirs (4) ; LIGNE L01 · emma ; L12 · karim ; L03 · ilyes ; L05 · jules ; L04 · sophie ; RAPPEL emma-soir ← karim ; ÉTAPES emma-soir : agenda, douche, pyjama ; TARD emma-soir : lit ; ECHANGE emma · soir · S2 ; ÉTAPES sophie-lendemain : repas, sac, cles, ordi ; `RESUME_LU` sophie | B 3/8/0/8/8 ; G 7/8/0/8/8 ; Br 1/2/1/2/8 ; GC 14 ; un bon « histoire » à remettre |
| 5 | mar. 5 janv. | Ardoise | Emma : 3 le matin, 4 le soir. Ilyès tente de négocier le garage. — « C'est pas au barème. Propose-le dimanche. » | `JOUR_SUIVANT` ; RAPPEL emma-matin ← sophie ; ÉTAPES emma-matin : habille, bol, dents ; TARD emma-matin : sac ; BLOC ilyes-matin (4) ; BLOC sophie-marche (4) ; BLOC karim-retour (4) ; RAPPEL ilyes-devoirs ← karim ; BLOC ilyes-devoirs (2) ; `A_VOIR_DIMANCHE` « Ranger le garage : un chantier ? » par ilyes ; LIGNE L01 · emma ; L12 · karim ; L03 · ilyes ; L08 · sophie ; L02 · karim ; ÉTAPES emma-soir : agenda, douche, pyjama, lit ; ÉTAPES sophie-lendemain : repas, sac, cles ; TARD sophie-lendemain : ordi ; `RESUME_LU` sophie | B 10/14/0/15/12 ; G 14/14/0/15/12 ; Br 2/4/1/5/18 ; GC 30 ; 1 point « à voir dimanche » |
| 6 | mer. 6 janv., 18 h 45 | Comptoir (Emma touche) | Quatre galets le matin, puis Emma en échange 5 contre dix minutes de bataille avec Karim. Jules passe l'aspirateur : 3 briques. | `JOUR_SUIVANT` ; ÉTAPES emma-matin : habille, bol, dents, sac ; RAPPEL ilyes-matin ← sophie ; BLOC ilyes-matin (2) ; BLOC karim-retour (4) ; LIGNE L10 · jules ; L05 · jules ; ECHANGE emma · soir · S3 | B 9/16/0/15/16 ; G 18/16/0/15/16 ; Br 2/4/5/5/18 ; GC 34 |
| 7 | mer. 6 janv., soir | Ardoise | Emma refuse la douche et hurle ; Sophie montre le pictogramme une fois. Deux étapes sur quatre ; la partie de cartes, déjà jouée, n'est pas remise en cause. — « Pas de galet de douche ce soir. On n'en parle plus. » | BLOC ilyes-devoirs (4) ; LIGNE L01 · emma ; L03 · ilyes ; L06 · ilyes ; L04 · sophie ; L09 · sophie ; RAPPEL emma-soir ← sophie ; ÉTAPES emma-soir : agenda, pyjama ; TARD emma-soir : lit ; ÉTAPES sophie-lendemain : repas, sac, cles, ordi ; `MERCI_ECRIT` sophie → karim : « Merci Karim d'avoir pris le coucher ce soir. » ; `RESUME_LU` karim | B 11/20/0/19/16 ; G 20/20/0/19/16 ; Br 3/7/5/11/18 ; GC 44 ; Carnet : 1 mot |
| 8 | jeu. 7 janv., matin | Carnet (vide de ce geste) | Ilyès, sans qu'on lui demande rien, refait le cartable d'Emma. Aucun bouton n'existe pour le payer. — « Et ça, ça vaut combien ? — Ça ne passe pas par le comptoir. » | `JOUR_SUIVANT` ; RAPPEL emma-matin ← sophie ; ÉTAPES emma-matin : habille, bol, sac ; BLOC ilyes-matin (4) | B 14/24/0/19/16 ; G 23/24/0/19/16 ; GC 44 |
| 9 | jeu. 7 janv., 18 h 35 | Ardoise, sablier de Jules | Le sablier de Jules a sonné à 18 h 10 ; à 18 h 35 il est toujours sur son téléphone. Vingt-cinq minutes de trop : demain, il lui en reste trente-cinq. — « T'es pas mon père. — Non. Et ce n'est pas ma règle : tu l'as signée dimanche. » | BLOC sophie-marche (4) ; BLOC karim-retour (4) ; `ECRAN_UTILISE` jules, 85 minutes, lancé par jules | B 14/24/0/23/20 ; Jules : disponible 60, utilisé 85, dépassement 25, 1 jour débité |
| 10 | jeu. 7 janv., soir | Carnet | Emma dicte un mot dans le Carnet. Trois étapes ce soir. — « Merci Ilyès pour mon cartable. T'es pas que le chef de la maison. » | BLOC ilyes-devoirs (4) ; RAPPEL karim-dos ← sophie ; BLOC karim-dos (2) ; LIGNE L01 · emma ; L12 · karim ; L03 · ilyes ; L02 · karim ; L08 · sophie ; `MERCI_ECRIT` emma → ilyes (texte de la légende) ; RAPPEL emma-soir ← karim ; ÉTAPES emma-soir : agenda, douche, pyjama ; TARD emma-soir : lit ; ÉTAPES sophie-lendemain : repas, sac, cles ; TARD sophie-lendemain : ordi ; `RESUME_LU` sophie | B 17/28/0/26/22 ; G 26/28/0/26/22 ; Br 4/9/5/14/28 ; GC 60 ; Carnet : 2 mots |
| 11 | ven. 8 janv. | Ardoise | Emma : 4 et 4, sans un mot de Sophie entre 7 h 10 et 8 h 05. Ilyès : deux rappels aux devoirs, zéro galet. — « Chaussures aux pieds à 8 h 01. » | `JOUR_SUIVANT` ; ÉTAPES emma-matin : habille, bol, dents, sac ; BLOC ilyes-matin (4) ; BLOC karim-retour (4) ; RAPPEL ilyes-devoirs ← karim, deux fois ; BLOC ilyes-devoirs (0) ; LIGNE L01 · emma ; L05 · jules ; `MERCI_ECRIT` ilyes → emma : « Merci Emma de m'avoir prêté tes feutres pour mon exposé. » ; ÉTAPES emma-soir : agenda, douche, pyjama, lit ; ÉTAPES sophie-lendemain : sac, cles, ordi | B 25/32/0/29/26 ; G 34/32/0/29/26 ; Br 5/9/6/14/28 ; GC 62 ; Jules : disponible 35 ; Carnet : 3 mots |
| 12 | ven. 8 janv., 19 h 42 | Ardoise, sablier de Karim | Karim regarde des vidéos ; Jules, Témoin, lance le sablier adulte sans rien dire. Quarante-deux minutes. — « Douze de trop. — Douze. Demain j'en ai dix-huit. Bien vu. » | `ECRAN_UTILISE` karim, 42 minutes, lancé par jules | Karim : disponible 30, utilisé 42, dépassement 12, 1 jour débité ; le reste inchangé |
| 13 | sam. 9 janv. | Comptoir (Emma touche) | Emma échange 10 galets contre un coucher retardé de 20 minutes. Elle prépare une salade de carottes avec Sophie : 3 briques. | `JOUR_SUIVANT` (vendredi validé d'office) ; ECHANGE emma · personnel · P01 ; LIGNE L11 · emma ; L01 · emma ; L14 · sophie ; L10 · jules ; L06 · ilyes ; `RESUME_LU` karim | B 15/32/0/29/26 ; Br 9/10/9/26/28 ; GC 82 ; Karim : disponible 18 ; Minutes du jour 80/100/120, reports 30/30/30 |

### Le premier Marché (dimanche 10 janvier 2027)

| # | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|
| 14 | Marché, étape 1 | Premier Marché ; Emma est caissière, aidée par Sophie. On lit le Carnet : trois mercis, aucun total. | `JOUR_SUIVANT` ; `MARCHE_OUVERT` | 3 mercis « lus au Marché du 10 janvier » |
| 15 | Marché, étape 2 | Chacun dit son relevé ; les adultes commencent par ce qu'ils n'ont pas tenu. Jules déclare sa semaine, Sophie cosigne. — « Ce que je n'ai pas tenu : mon dos, trois jours sur cinq, et douze minutes vendredi. » | `MARCHE_ETAPE` 2 ; `RELEVE_CONTRESIGNE` karim, par jules ; `RELEVE_CONTRESIGNE` sophie, par jules ; `JOURS_DECLARES` jules-depart, 5, cosigné sophie ; `JOURS_DECLARES` jules-travail, 3, cosigné sophie | B 15/32/32/29/26 ; G 34/32/32/29/26 ; dépensés 19/0/0/0/0 ; Br 9/10/9/26/28 sur parts 8/10/12/24/24 |
| 16 | Marché, étape 3 | Grande Caisse : 82 briques pour un objectif de 78. Vote : crêpes ce soir (25) ; reste 57, on vise la piscine. | `MARCHE_ETAPE` 3 ; `VOTE_CAISSE` C1, pour : les cinq ; `VISEE_CHOISIE` C5 | GC 57 ; « il manque 63 briques pour la piscine » |
| 17 | Marché, étape 4 | Ilyès échange 20 galets contre une partie de console avec son père. | `MARCHE_ETAPE` 4 ; ECHANGE ilyes · personnel · P03 | B 15/12/32/29/26 ; aucun excédent éteint |
| 18 | Marché, étape 5 | Une seule descente : le Dos de Karim, tenu deux jours sur cinq, repasse au pas à pas pour deux semaines. La règle vaut pour les adultes. — « Un palier de moins pour deux semaines. Ta bourse ne bouge pas. » | `MARCHE_ETAPE` 5 ; `PALIERS_APPLIQUES` | taux : emma-matin 18/20 (90 %), emma-soir 16/20 (80 %), ilyes-matin 4/5 (80 %), ilyes-devoirs 3/5 (60 %), jules-depart 5/5, jules-travail 3/5 (60 %), sophie-lendemain 17/20 (85 %), sophie-marche 3/5 (60 %), karim-retour 5/5, karim-dos 1/5 (20 %) ; karim-dos : palier 1, `retours` 1, `retourRestant` 2 ; toutes les autres restent (`semaines` 1) |
| 19 | Marché, étape 6 | Ratio d'Emma : 42 pour 5, soit 8,4 pour 1. Jules conteste ; Sophie ouvre la fiche d'équité, et le garage d'Ilyès devient un chantier. — « Même maximum : quarante. Tu veux passer au pas à pas ? — Non merci. » | `MARCHE_ETAPE` 6 ; `PROPOSITION_TRANCHEE` (garage), acceptée, signatures sophie et karim : L16 entre au barème de la semaine du 11 janvier, 12 briques au plus | ratios : Emma 42/5 = 8,4 ; Ilyès 39/4 = 9,8 ; Jules 37/1 = 37 ; Sophie 35, aucune négative ; Karim 32/2 = 16 |
| 20 | Marché, étape 7 | Le plus jeune d'abord : chacun prend ses lignes. Emma et Jules, qui partent demain, choisissent déjà celles de leur retour. | `MARCHE_ETAPE` 7 ; `LIGNES_CHOISIES` semaine 2027-01-11 : L01 et L05 ilyes, L16 ilyes et karim, L12 karim, L14, L08, L09, L04 sophie ; `LIGNES_CHOISIES` semaine 2027-01-18 (choix anticipé) : L06 et L11 emma, L10 et L04 jules ; `MARCHE_CLOS` | bilan de la semaine 1 écrit ; GC 57 mémorisé ; « Prochain Marché : dimanche 17 janvier » |

Décompte de la semaine 1, pour les tests : lignes faites 7/6/5/6/5 ;
mercis reçus 1/1/0/0/1 ; rappels reçus 5/4/0/0/1 ; jours débités
0/0/1/0/1 ; rappels donnés : Sophie 5 (Emma 3, Ilyès 1, Karim 1), Karim 5
(Emma 2, Ilyès 3) ; résumés lus : Sophie 3, Karim 2, d'office 1.

### Le mois 1

| # | Date simulée | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|---|
| 21 | dim. 17 janv. | Marché, étape 3 | Semaine à trois : garage rangé à deux, 6 briques chacun. Petite Caisse : 67 ; une soirée kebab maison et match (40), reste 27. — « Ce qu'on y met à trois, on le dépense à trois. » | `JOUR_SUIVANT` (lundi 11, semaine à trois, Ilyès caissier et Témoin) ; `SEMAINE_RESUMEE` R21 ; `MARCHE_OUVERT` ; `RELEVE_CONTRESIGNE` sophie puis karim, par ilyes ; `VOTE_CAISSE` C2, pour : les trois ; ECHANGE sophie · personnel · A1 ; `PALIERS_APPLIQUES` ; `LIGNES_CHOISIES` semaine 2027-01-18 : L03 ilyes ; L12, L01 sophie ; L14, L02, L05, L08 karim ; `MARCHE_CLOS` | B 15/46/32/48/60 ; G –/34/–/34/34 ; Br –/13/–/24/30 ; PC 67 puis 27 ; GC 57 ; sophie-lendemain : palier 2 dès le 18 ; karim-dos : retour 1 sur 2 ; ratio d'Ilyès 42/3 = 14 |
| 22 | lun. 18 janv. | Ardoise | Emma revient de chez son père, où rien de tout cela n'existe ; le jour de reprise ne compte pas. Devant la porte, première monnaie de singe. — « Je mets pas mon manteau si j'ai pas un galet. — Le manteau n'est pas au comptoir. Il fait deux degrés. » | `JOUR_SUIVANT` (semaine à cinq, Ilyès caissier, Emma Témoin) ; RAPPEL emma-matin ← sophie ; ÉTAPES emma-matin : habille ; RAPPEL emma-soir ← karim ; ÉTAPES emma-soir : agenda, pyjama | B 18/46/32/48/60 ; colonnes d'Emma et de Jules marquées « Jour de reprise » ; critères d'Emma : 0 sur 0 |
| 23 | dim. 24 janv. | Escalier (Emma), puis Marché, étape 3 | Semaine dure pour Emma : 27 étapes sur 40, palier 1 maintenu. La Grande Caisse reçoit 80 briques : 137, de quoi payer la piscine (120) ; reste 17. | `SEMAINE_RESUMEE` R23 ; `MARCHE_OUVERT` ; `JOURS_DECLARES` jules-depart, 5, `repriseTenue` vrai ; jules-travail, 3, `repriseTenue` faux (cosignés sophie) ; `VOTE_CAISSE` C5, pour : les cinq, date 2027-02-06 ; ECHANGE ilyes · personnel · P06 ; jules · P01 ; sophie · A3 ; karim · A2 puis A3 ; `PALIERS_APPLIQUES` ; `MARCHE_CLOS` | B 32/38/54/55/51 ; G 27/32/32/32/36 ; Br 8/10/12/25/25 ; GC 137 puis 17 ; PC 27 ; emma-matin : 13/20 brut, critère 12/16 (75 %) ; emma-soir : 14/20, 12/16 (75 %) ; les deux restent au palier 1 (`semaines` 2, `suite` 0) ; ilyes-matin, karim-retour, sophie-marche : palier 3 dès le 25 ; karim-dos : demi-palier ; ratio d'Emma 31/6 = 5,2, « sous la cible » |
| 24 | lun. 1ᵉʳ févr. | Journal, « Rappels donnés » | Jules accuse Karim de tout passer à Ilyès. Karim ouvre le Journal : en quatre semaines, 9 rappels à Ilyès, 6 à Emma, 0 à Jules. — « Ouais. Parce qu'à moi tu me parles pas. — C'est vrai. » | `JOUR_SUIVANT` (lundi 25, semaine à trois, Sophie caissière) ; `SEMAINE_RESUMEE` R24 ; `MARCHE_OUVERT` ; `JOURS_DECLARES` ilyes-matin, 5, cosigné karim ; sophie-marche, 4, cosigné ilyes ; karim-retour, 5, cosigné ilyes ; ECHANGE ilyes · personnel · P03 ; sophie · P05 puis A1 ; karim · P10 ; `PALIERS_APPLIQUES` ; `MARCHE_CLOS` ; `JOUR_SUIVANT` (lundi 1ᵉʳ, semaine à cinq, Jules caissier, Ilyès Témoin) | B 32/56/54/46/27 ; PC 87 ; GC 17 ; rappels donnés depuis J0 : Karim → Ilyès 9, Emma 6, Jules 0 ; Sophie → Emma 5, Ilyès 2, Karim 1 |

**Les trois résumés du mois 1** (`routine : galets, brut, critère`).

| Résumé | Routines | Briques (brutes, lignes) | Rappels | Échanges du soir |
|---|---|---|---|---|
| R21 (11–17 janv.) | ilyes-matin 20, 5/5, 5/5 ; ilyes-devoirs 14, 3/5, 3/5 ; sophie-lendemain 18, 18/20, 18/20 ; sophie-marche 16, 4/5, 4/5 ; karim-retour 20, 5/5, 5/5 ; karim-dos (palier 1) 14, 14/20, 14/20 | ilyes 13, 8 (dont L16 : 6) ; sophie 24, 5 ; karim 30, 4 (dont L16 : 6) | karim → ilyes-devoirs 3 | — |
| R23 (reste de la semaine du 18 janv.) | emma-matin 12, 12/16, 12/16 ; emma-soir 12, 12/16, 12/16 ; ilyes-matin 18, 4/5, 4/5 ; ilyes-devoirs 14, 3/5, 3/5 ; sophie-lendemain (palier 2) 16, 4/5, 4/5 ; sophie-marche 16, 4/5, 4/5 ; karim-retour 20, 5/5, 5/5 ; karim-dos (palier 1) 16, 16/20, 16/20 | emma 8, 4 ; ilyes 10, 5 ; jules 12, 5 ; sophie 25, 4 ; karim 25, 8 | karim → emma 3 ; sophie → emma 1 ; sophie → ilyes-matin 1 ; karim → ilyes-devoirs 2 | emma : S2 puis S4 |
| R24 (25–31 janv.) | ilyes-devoirs 18, 4/5, 4/5 ; sophie-lendemain 20, 5/5, 5/5 ; karim-dos (demi-palier) 16, 8/10, 8/10 | ilyes 10, 10 ; sophie 26, 5 ; karim 24, 3 | karim → ilyes-devoirs 1 | — |

### Le mois 3

| # | Date simulée | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|---|
| 25 | jeu. 4 mars, matin | Ardoise (Emma touche) | Passée « par bloc », Emma tient le Soir mais pas le Matin. À 8 h 06, elle renverse son bocal : pas un galet du matin depuis lundi. — « J'ai zéro ! J'y arrive pas ! Avant j'en avais trois ! » | état de saut ES-M3 ; aucun événement | B 30/50/48/40/33 ; GC 37 ; PC 5 ; emma-matin : palier 2, quatre matins à 0 ; emma-soir : palier 2, 0 puis 4 et 4 |
| 26 | dim. 7 mars | Marché, étape 5 | Un bloc sur cinq : moins de 50 %. Le Matin, et lui seul, redescend d'un palier pour deux semaines. — « Je suis rétrogradée ? — Le Matin redescend. Le Soir, tu le gardes. » | `SEMAINE_RESUMEE` R26 ; `MARCHE_OUVERT` ; `JOURS_DECLARES` ilyes-matin 5 ; ilyes-devoirs 3 ; jules-depart 5 (`repriseTenue` vrai) ; jules-travail 3 (`repriseTenue` faux) ; sophie-lendemain 5 ; sophie-marche 3 ; karim-retour 5 ; ECHANGE ilyes · personnel · P01 ; `PALIERS_APPLIQUES` ; `MARCHE_CLOS` | B 42/52/60/52/49 ; Br 8/10/12/24/23 ; GC 83 ; emma-matin : 1/5 brut, critère 1/4 (25 %) → palier 1 dès le 15 mars, `retours` 1, `retourRestant` 2 ; emma-soir : 4/5, critère 4/4, reste (`semaines` 1, `suite` 1) |
| 27 | dim. 14 mars | Escalier (Ilyès touche) | Le Matin d'Ilyès est acquis. Il choisit son droit et prend une nouvelle routine, le Sac de sport. — « Plus personne n'entre dans ma chambre le matin. » | `JOUR_SUIVANT` (lundi 8, semaine à trois, Sophie caissière) ; `SEMAINE_RESUMEE` R27 ; `MARCHE_OUVERT` ; `JOURS_DECLARES` ilyes-matin 5, `controle` vrai, cosigné karim ; ilyes-devoirs 3 ; sophie-lendemain 5 ; sophie-marche 4 ; karim-retour 5 ; ECHANGE ilyes · personnel · P04 ; sophie · A3 ; karim · A1 ; `PALIERS_APPLIQUES` ; `ROUTINE_AJOUTEE` ilyes, R07, palier 2, jours mardi et jeudi ; `MARCHE_CLOS` | B 42/44/60/43/50 ; PC 66 ; GC 83 ; ilyes-matin : acquise le 14 mars 2027, droit D02 définitif, contrôles aux Marchés des 18 avril et 16 mai ; ilyes-sac : palier 2 dès le 15 mars ; karim-dos : palier 3 dès le 15 mars |
| 28 | lun. 12 avr. | Ardoise (Emma touche) | Après 18 puis 17 étapes sur 20, Emma remonte par demi-palier : deux moitiés de 2 galets. Depuis avril, les briques ne se saisissent plus ligne à ligne et le petit étal est fermé. | état de saut ES-M4 ; `MOITIE_DECLAREE` emma-matin, 1 ; `MOITIE_DECLAREE` emma-matin, 2 | B 42/48/60/39/52 ; étape 2 du calendrier ; emma-matin : palier 2, `demi` vrai ; emma-soir : palier 3 ; GC 42 ; PC 184 |

| Résumé | Routines | Briques (brutes, lignes) |
|---|---|---|
| R26 (reste de la semaine du 1ᵉʳ mars) | emma-matin 4, 1/1, 1/1 ; emma-soir 8, 2/2, 2/2 ; karim-dos 16, 4/5, 4/5 | emma 5, 4 ; ilyes 6, 3 ; jules 7, 3 ; sophie 15, 3 ; karim 13, 3 |
| R27 (8–14 mars) | karim-dos 16, 4/5, 4/5 | ilyes 10, 5 ; sophie 26, 5 ; karim 25, 4 |

### Le mois 6

| # | Date simulée | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|---|
| 29 | dim. 16 mai | Marché, étape 6 | Jules sort de l'étal : il échange 40 de ses 52 galets contre une nuit avec son copain Nathan, les 12 autres s'éteignent. Son Travail passe directement au palier Relais. — « Gardez vos galets. — D'accord. Tu gardes ta part, les règles et le Marché. » | état de saut ES-M5 ; `MARCHE_OUVERT` ; `PART_DECLAREE` tenue, pour les cinq ; `JOURS_DECLARES` emma-soir 5 (`repriseTenue` vrai, cosigné sophie) ; ilyes-sac 2 ; karim-dos 3 ; jules-travail non déclaré ; `SORTIE_ANTICIPEE` jules ; ECHANGE jules · personnel · P06 ; `PALIERS_APPLIQUES` ; `DROIT_CHOISI` emma-soir, D01 ; `DROIT_CHOISI` jules-travail, D05 ; `MARCHE_CLOS` | B 54/36/0/15/40 ; 12 galets de Jules « éteints à la sortie » ; étal de Jules fermé ; GC 178 puis 256 ; emma-soir et jules-travail : palier 4 dès le 24 mai, droits provisoires |
| 30 | dim. 13 juin | Marché, étape 3 | Ilyès, caissier, annonce la Grande Caisse ; vote unanime, la journée à la mer (400). Dans le Carnet, un mot de Jules. — « Merci Karim d'être venu me chercher à 23 h sans faire de commentaire. » | état de saut ES-M6 ; `MARCHE_OUVERT` ; `PART_DECLAREE` tenue, pour les cinq ; `JOURS_DECLARES` emma-soir 5 (`repriseTenue` vrai) ; jules-travail 3 (`repriseTenue` faux) ; karim-dos 3 ; `VOTE_CAISSE` C7, pour : les cinq ; `PALIERS_APPLIQUES` (aucun changement) ; `MARCHE_CLOS` | GC 334, puis 412, puis 12 ; B 46/16/0/0/29 ; le merci de Jules « lu au Marché du 13 juin » ; emma-matin : palier 2 entier, 4 blocs sur 5 |

### Le mois 12

| # | Date simulée | Écran | Légende | Événements | État attendu |
|---|---|---|---|---|---|
| 31 | dim. 11 juil. | Escalier (Emma touche) | Le Soir d'Emma est acquis ; sa lumière de lecture devient définitive. Depuis l'été, la Caisse est un calendrier : une sortie par quinzaine. | état de saut ES-M7 ; `MARCHE_OUVERT` ; `PART_DECLAREE` tenue, pour les cinq ; `JOURS_DECLARES` emma-soir 5, `controle` vrai, cosigné sophie ; `JOURS_DECLARES` jules-travail 4 (`repriseTenue` vrai) ; karim-dos 3 ; `PALIERS_APPLIQUES` ; `SORTIE_QUINZAINE` C4, date 2027-07-24 ; `MARCHE_CLOS` | étape 3 du calendrier ; emma-soir : acquise le 11 juillet 2027, D01 définitif ; prochaine sortie : « pique-nique et vélo, samedi 24 juillet » ; réserves GC 10, PC 12 ; B 30/16/0/0/32 |
| 32 | dim. 17 oct. | Escalier, puis Comptoir | Aucune nouvelle routine depuis octobre ; les étals ferment à mesure des acquis. Il ne reste qu'un escalier en cours : le Matin d'Emma. | état de saut ES-M10 ; `MARCHE_OUVERT` ; `PART_DECLAREE` tenue, pour les cinq ; `PALIERS_APPLIQUES` ; `MARCHE_CLOS` | étape 4 du calendrier ; B 26/0/0/0/0 ; quatre étals personnels fermés ; emma-matin : 4 blocs sur 5, palier 3 dès le 25 octobre ; plus de bouton « Nouvelle routine » |
| 33 | dim. 2 janv. 2028 | Marché de clôture, puis « Ce qui reste » | Dernier Marché avec registre : le relevé de clôture est aimanté sur le réfrigérateur. Restent le Marché, le Carnet, cinq règles de maison, les droits acquis — et Emma demande encore parfois si « ça compte ». — « Ce n'est plus un jeu qu'on arrête, c'est une aide. » | état de saut ES-M12 ; `MARCHE_OUVERT` ; `PART_DECLAREE` tenue, pour les cinq ; `JOURS_DECLARES` emma-matin 4 (palier 4, cosigné sophie) ; ECHANGE emma · personnel · P01 ; `PROLONGATION` emma-matin, `aide-papier` ; `FERMETURE` | comptoir fermé ; bourses à 0 (4 galets d'Emma et les réserves 10 et 12 éteints) ; relevé de clôture : Ilyès 3 acquis, Jules 2, Emma 1 et le Matin « aide sur papier », Sophie 2, Karim 2 |

## 8. États de saut

### 8.1 Façon de les construire

Un état de saut est l'état initial (section 3) dans lequel on remplace : la
date, l'étape du calendrier, la semaine en cours (configuration, rôles), les
bourses, les Caisses, les routines (d'après la chronologie 8.2), les
compteurs de la semaine en cours quand ils sont donnés, le Carnet et le
Journal (réduits aux inscriptions citées, précédées de la ligne
« Inscriptions antérieures : non reprises dans ce démonstrateur »), et le
dernier bilan de chaque routine. `titulaires` reprend ceux de la dernière
semaine jouée de la même configuration. `semaines` vaut le nombre de
semaines de présence closes depuis `depuis`.

### 8.2 Chronologie des paliers (source unique)

Chaque date est le **lundi** où le palier prend effet ; l'acquis est daté
du dimanche du Marché.

| Routine | Chronologie |
|---|---|
| emma-matin | P1 04/01 · P2 01/03 · retour P1 15/03 (deux semaines) · P2 demi 12/04 · P2 entier 10/05 · P3 25/10 · P4 06/12 (D06 provisoire) · non acquise à la fermeture |
| emma-soir | P1 04/01 · P2 01/03 · P3 12/04 · P4 24/05 (D01) · acquise le 11/07 |
| ilyes-matin | P2 04/01 · P3 25/01 · P4 15/02 (D02) · acquise le 14/03 |
| ilyes-devoirs | P2 04/01 · P3 08/02 · P4 29/03 (D04) · acquise le 25/04 |
| ilyes-sac | P2 15/03 · P3 05/04 · P4 26/04 (D11) · acquise le 23/05 |
| jules-depart | P3 04/01 · P4 15/02 (D07) · acquise le 04/04 |
| jules-travail | P3 04/01 · P4 24/05, par sortie anticipée (D05) · acquise le 19/09 |
| sophie-lendemain | P1 04/01 · P2 18/01 · P3 08/02 · P4 01/03 (D10) · acquise le 28/03 |
| sophie-marche | P2 04/01 · P3 25/01 · P4 05/04 (D12) · acquise le 02/05 |
| karim-retour | P2 04/01 · P3 25/01 · P4 22/02 (D10) · acquise le 21/03 |
| karim-dos | P2 04/01 · retour P1 11/01 · P2 demi 25/01 · P2 entier 08/02 · P3 15/03 · P4 16/08 (D13) · acquise le 12/09 |

### 8.3 Les sept états

`sem.` = `semaines` ; `suite` vaut 0 sauf mention ; `retours` vaut 0 sauf
pour emma-matin et karim-dos (1) à partir de leur retour.

| État | Date, moment | Étape | Semaine (configuration, Caissier, Témoin) | B | GC | PC |
|---|---|---|---|---|---|---|
| ES-M3 | jeu. 4 mars 2027, matin | 1 | 1ᵉʳ mars, grande, Karim, Emma | 30/50/48/40/33 | 37 (reporté 6 ; Br de la semaine 3/4/5/9/10) | 5 |
| ES-M4 | lun. 12 avr. 2027, matin | 2 | 12 avr., grande, Jules, Emma | 38/48/60/39/52 | 42 (visée C7) | 184 |
| ES-M5 | dim. 16 mai 2027, soir | 2 | 10 mai, grande, Karim, Jules | 34/36/52/15/28 | 178 | 100 |
| ES-M6 | dim. 13 juin 2027, soir | 2 | 7 juin, grande, Ilyès, Jules | 46/16/0/0/17 | 334 | 96 |
| ES-M7 | dim. 11 juil. 2027, soir | 3 | 5 juil., grande, Sophie, Emma | 30/16/0/0/20 | réserve 10 | réserve 12 |
| ES-M10 | dim. 17 oct. 2027, soir | 4 | 11 oct., grande, Emma, Ilyès | 26/0/0/0/0 | réserve 10 | réserve 12 |
| ES-M12 | dim. 2 janv. 2028, soir | 4 | 27 déc., grande (exception), Ilyès, Jules | 14/0/0/0/0 | réserve 10 | réserve 12 |

**Routines en cours dans chaque état** (les autres sont acquises, à la date
de 8.2).

| État | Routines en cours |
|---|---|
| ES-M3 | emma-matin P2, sem. 0 ; emma-soir P2, sem. 0 ; ilyes-matin P4, sem. 2, suite 2 ; ilyes-devoirs P3, sem. 3 ; jules-depart P4, sem. 1, suite 1 ; jules-travail P3, sem. 4 ; sophie-lendemain P4, sem. 0 ; sophie-marche P3, sem. 5 ; karim-retour P4, sem. 1, suite 1 ; karim-dos P2 entier, sem. 3. Semaine en cours : emma-matin brut 0/4, critère 0/3 ; emma-soir brut 2/3, critère 2/2 |
| ES-M4 | emma-matin P2 demi, sem. 0 ; emma-soir P3, sem. 0 ; ilyes-devoirs P4, sem. 2, suite 2 ; ilyes-sac P3, sem. 1, suite 1 ; jules-travail P3, sem. 7 ; sophie-marche P4, sem. 1, suite 1 ; karim-dos P3, sem. 4 |
| ES-M5 | emma-matin P2 entier, sem. 0, semaine en cours 3/5 brut, critère 3/4 ; emma-soir P3, sem. 2, suite 1 ; ilyes-sac P4, sem. 2, suite 2 ; jules-travail P3, sem. 9 ; karim-dos P3, sem. 8 |
| ES-M6 | emma-matin P2 entier, sem. 2, semaine en cours 4/5 brut, critère 4/4 ; emma-soir P4, sem. 1, suite 1 ; jules-travail P4, sem. 1 ; karim-dos P3, sem. 12 |
| ES-M7 | emma-matin P2 entier, sem. 4 ; emma-soir P4, sem. 3, suite 3 ; jules-travail P4, sem. 3 ; karim-dos P3, sem. 16 |
| ES-M10 | emma-matin P2 entier, sem. 11, suite 1, semaine en cours 4/5 brut, critère 4/4 (16 galets déjà dans la bourse) |
| ES-M12 | emma-matin P4, sem. 2, suite 1, D06 provisoire |

> Correction apportée à la construction du démonstrateur : pour la semaine
> du 27 décembre 2027 (27ᵉ semaine à cinq), la règle A48 donne **Ilyès**
> caissier (et non Emma) ; Ilyès étant aussi le Témoin du tour, le rôle
> passe à Jules. Le moteur recalcule tous les autres rôles du tableau à
> l'identique.

**Contenu particulier.** ES-M5 : la Grande Caisse n'a pas encore reçu la
semaine (178) ; Jules n'a rien déclaré. ES-M6 : Carnet avec le mot non lu
« Jules à Karim, samedi 12 juin » ; `visee` C7. ES-M7 : `sorties` vide.
ES-M10 : étals fermés pour Ilyès, Jules, Sophie, Karim (« fermé le
4 octobre : toutes tes routines sont acquises ») ; prochaine sortie :
« piscine, samedi 30 octobre ». ES-M12 : Emma a 14 galets et son étal
ouvert.

### 8.4 Ce qui a disparu, saut par saut

| Saut | Étape active | Ce qui a disparu de l'interface | Ce qui est apparu |
|---|---|---|---|
| Mois 1 (pas 21) | 1 | rien | la colonne « en sommeil » d'Emma et de Jules ; la Petite Caisse |
| Mois 3 (pas 25) | 1 | rien ; trois routines n'ont plus de bouton (palier Relais) | droits provisoires ; le retour d'un palier |
| Mois 6 (pas 29) | 2 | les boutons « Fait » des lignes ; le petit étal ; l'étal de Jules | « Part tenue » au Marché ; les tampons « ACQUIS » |
| Mois 12 (pas 33) | 4 puis 5 | l'Ardoise du jour, les étals, la Caisse, le sablier, l'Escalier actif, le bouton « Nouvelle routine » | « Ce qui reste », le relevé de clôture |

Les pas 31 et 32 montrent les étapes 3 et 4 (tableau 5.12).

### 8.5 Mouvements des Caisses entre les sauts (pour mémoire)

Grande Caisse, aux Marchés des semaines à cinq : 24 janv. 137 → piscine →
17 ; 7 févr. +79 = 96 → soirée jeux → 46 ; 21 févr. +80 = 126 → piscine →
6 ; 7 mars +77 = 83 ; 21 mars +79 = 162 ; 4 avr. +80 = 242 → bowling →
42 ; 18 avr. +70 = 112 ; 2 mai +66 = 178 ; 16 mai +78 = 256 ; 30 mai +78 =
334 ; 13 juin +78 = 412 → journée dehors → 12 ; 27 juin +78 = 90 →
pique-nique et vélo → 10. Petite Caisse : 31 janv. 87 ; 14 févr. 147 ;
28 févr. 205 → bowling → 5 ; 14 mars 66 ; 28 mars 126 ; 11 avr. 184 ;
25 avr. 242 → bowling → 42 ; 9 mai 100 ; 23 mai 158 ; 6 juin 216 →
piscine → 96 ; 20 juin 154 ; 4 juil. 212 → bowling → 12.

### 8.6 Les Morel (mode Libre, priorité 2)

Menu « Aller à… », dernière entrée : « Chez les Morel — dimanche
31 janvier 2027 ». État : J0 le 3 janvier 2027 ; une seule configuration
(« la Caisse », quatre membres) ; étape 1 ; quatrième semaine, avant le
Marché ; Hugo caissier, Sacha Témoin.

| Membre | Âge | Cachet | Part | Minutes | Routines (palier) | Bourse |
|---|---|---|---|---|---|---|
| Hugo | 11 | carré, `#3D4A8F` | 11 | 55 | Départ à 7 h 50 (3), Travail (3) | 44 |
| Sacha | 8 | rond, `#1F6F8B` | 8 | 40 | Matin (2), Soir (2) | 38 |
| Claire | 41 | ovale, `#7A3B5E` | 24 | 30 | Lendemain prêt (3), Marche de midi (3) | 30 |
| Julien | 43 | écusson, `#6B4A2B` | 18 (cinq jours sur sept) | 30 | Retour rangé (2), Lendemain prêt (2) | 22 |

Objectif 61. Caisse : 164 au Marché du 24 janvier, moins 40 (C2, « tournoi
de console à quatre »), soit 124, plus la semaine en cours 57 (Hugo 11,
Sacha 6, Claire 26, Julien 14) : **181**. Levées de Julien, règle RM3 pour
Hugo et Sacha : jeudi 21 et samedi 23 janvier, puis jeudi 28, « hors
quota ». Rappels donnés depuis J0 : Claire 14 (Sacha 12, Julien 2), Julien 1
(Sacha) ; levées 0 contre 3. Une Trêve au Journal : mercredi 27, dite par
Sacha, entre Sacha et Hugo, objet « la manette », réparation RP05 par Hugo.
Un point « à voir dimanche » : « L'aspirateur à cinq briques ? » (Hugo).
Cinquième règle de maison propre aux Morel : « Sablier de manette : tours
de 20 minutes. » Le gel de l'argent de poche figure dans l'onglet Barème :
« Argent de poche : forfait fixe, hors comptoir — signé Claire et Julien. »

## 9. Catalogues complets

Les identifiants sont stables ; les libellés sont ceux de l'option. Ce que
le dossier **ajoute** (l'option ne le donnait pas) est marqué ⊕.

### 9.1 Routines individuelles (galets)

Toutes valent 4 galets par jour, sauf mention. Les quatre étapes servent au
pas à pas ; par bloc, la routine entière se déclare d'un geste. L'heure
intermédiaire du demi-palier est l'heure de fin moins 20 minutes.

| id | Routine | Âge | Durée | Jours | Les quatre étapes (id : libellé) | Valeur |
|---|---|---|---|---|---|---|
| R01 | Matin | 7–10 | 30 min | lun.–ven. | `habille` : Habillé(e) ; `bol` : Bol à l'évier ; `dents` : Dents ; `sac` : Sac et chaussures à l'heure | 4 G par jour |
| R02 | Soir | 7–10 | 40 min | lun.–ven. | `agenda` : Agenda montré ; `douche` : Douche ; `pyjama` : Pyjama et dents ; `lit` : Au lit à l'heure | 4 G par jour |
| R03 | Devoirs | 8–12 | 20–45 min | lun.–ven. | `assis` : Assis à l'heure convenue ⊕ ; `ouvert` : Agenda ouvert ⊕ ; `commence` : Devoirs commencés ; `montre` : Agenda montré | 4 G par jour |
| R04 | Départ | 11–12 | — | lun.–ven. | `leve` : Levé seul ; `dejeune` : Petit-déjeuner pris ⊕ ; `pret` : Sac prêt ⊕ ; `parti` : Parti à l'heure | 4 G par jour |
| R05 | Travail | 11–12 | 30–60 min | lun.–ven. | `ajour` : Agenda à jour sans demande ; `commence` : Devoirs commencés sans demande ⊕ ; `faits` : Devoirs faits ; `range` : Affaires rangées ⊕ | 4 G par jour |
| R06 | Chambre du samedi | 7–12 | 15 min | samedi | `lit` : Lit fait ; `linge` : Linge au panier ; `sol` : Sol dégagé ; `bureau` : Bureau dégagé ⊕ | 4 G par semaine |
| R07 | Sac de sport | 9–12 | 10 min | jours d'entraînement | `veille` : Sac prêt la veille ; `gourde` : Gourde remplie ⊕ ; `douche` : Douche au retour ; `linge` : Linge au sale | 4 G par jour concerné |
| R08 | Adulte — Lendemain prêt | adulte | 15 min | lun.–ven. | `repas` : Repas prêt ; `sac` : Sac prêt ; `cles` : Clés au crochet ; `ordi` : Ordinateur fermé à 21 h | 4 G par jour |
| R09 | Adulte — Retour rangé | adulte | 5 min | lun.–ven. | `sac` : Sac posé ; `chaussures` : Chaussures rangées ; `gamelle` : Gamelle au lave-vaisselle ; `manteau` : Manteau accroché ⊕ | 4 G par jour |
| R10 | Adulte — Marche de midi ou étirements du dos (affichée « Marche de midi » ou « Dos ») | adulte | 10–20 min | lun.–ven. | `pret` : Chaussures mises ou tapis déroulé ⊕ ; `cinq` : Cinq minutes ⊕ ; `dix` : Dix minutes ⊕ ; `range` : Retour à l'heure ou tapis rangé ⊕ | 4 G par jour |

Hors barème, pour toujours : lire, dessiner, jouer de la musique.

### 9.2 Lignes de contribution (briques)

Une brique = cinq minutes. « Par semaine » = nombre de fois où la ligne
peut être faite (une fois par jour au plus). Les douze lignes du barème des
Petit-Diallo sont marquées ●.

| id | Ligne | Âge | Durée | Valeur | Par semaine | Fini quand ⊕ |
|---|---|---|---|---|---|---|
| L01 ● | Mettre la table | 7+ | 5 min | 1 B | 7 | une assiette, un verre et des couverts par personne ; eau et pain posés |
| L02 ● | Débarrasser et essuyer la table | 7+ | 10 min | 2 B | 7 | table vide ; table essuyée ; chaises rentrées |
| L03 ● | Vider le lave-vaisselle | 8+ | 10 min | 2 B | 7 | machine vide ; tout est rangé à sa place |
| L04 ● | Remplir et lancer le lave-vaisselle | 9+ | 10 min | 2 B | 7 | évier vide ; pastille mise ; machine lancée |
| L05 ● | Sortir les poubelles et le tri | 9+ | 5 min | 1 B | 3 | sacs sortis ; sacs neufs en place |
| L06 ● | Arroser les plantes | 7+ | 5 min | 1 B | 2 | toutes les plantes ; arrosoir rangé |
| L07 | Nourrir les animaux | 7+ | 5 min | 1 B | 7 | gamelle pleine ; eau changée |
| L08 ● | Étendre une lessive | 9+ | 15 min | 3 B | 3 | tout est étendu ; panier rangé |
| L09 ● | Plier et distribuer le linge | 8+ | 20 min | 4 B | 2 | linge plié ; une pile par chambre |
| L10 ● | Aspirateur d'une pièce commune | 9+ | 15 min | 3 B | 2 | sol entier ; aspirateur rangé |
| L11 ● | Préparer l'entrée ou le dessert | 8+ (7 avec un adulte) | 15 min | 3 B | 3 | plat prêt à servir ; plan de travail propre |
| L12 ● | Cuisiner le repas | 11+ et adultes | 40 min | 8 B | 7 | repas servi ; cuisinière éteinte |
| L13 | Nettoyer la salle de bain | 11+ et adultes | 20 min | 4 B | 1 | lavabo, douche, miroir |
| L14 ● | Adulte — Courses de la semaine | adulte | 60 min | 12 B | 1 | courses faites ; tout est rangé |
| L14b | Enfant accompagnant les courses | 7+ | 20 min | 4 B | 1 | présent du début à la fin ; aide au rangement |
| L15 | Adulte — Lessive complète : tri, machine, étendage | adulte | 30 min | 6 B | 2 | machine lancée ; linge étendu |
| L16 | Chantier voté au Marché (garage, jardin, voiture) | tous | variable | 1 B par 5 min | 12 B au plus pour tous | décidé au Marché ; plusieurs titulaires possibles |

### 9.3 Ce qui n'a pas de valeur

Ces lignes figurent dans l'onglet Barème sous le titre « Ça ne passe pas
par le comptoir » ; aucune n'a de bouton.

| id | Type | Ligne | Âge | Ce que l'écran en dit |
|---|---|---|---|---|
| X01 | prosocial | Aider quelqu'un à finir sa routine | tous | aucune valeur ; Merci possible |
| X02 | prosocial | Relais de ligne : faire la ligne d'un autre à sa demande | 8+ | rien pour le relayeur ; briques à la part du relayé ; deux reçus au plus par semaine |
| X03 | prosocial | Consoler, tenir compagnie à un malade | tous | aucune valeur ; Merci possible |
| X04 | prosocial | Prêter, partager (manette, jeu, chambre) | tous | aucune valeur ; Merci possible |
| X05 | prosocial | Apprendre un geste à un plus jeune (lacets, recette) | 9+ | aucune valeur ; Merci possible |
| X06 | prosocial | Préparer le retour de ceux qui reviennent le lundi | tous | aucune valeur ; Merci possible |
| X07 | prosocial | Adulte — Prendre le tour d'un autre adulte épuisé | adulte | aucune valeur ; Merci possible |
| T01 | rituel | Marché du dimanche (15–20 min) | tous | on y vote ; il ne rapporte rien |
| T02 | rituel | Repas du soir à table, sans écran (30 min) | tous | aucune valeur |
| T03 | rituel | Temps à deux échangé à l'étal (10–180 min) | tous | se paie en galets |
| T04 | rituel | Sortie de la Caisse (1 h – 1 jour) | tous | se paie en briques |
| T05 | rituel | Adulte — Préparer l'étal de saison (20 min par trimestre) | adulte | aucune valeur |
| G01 | régulation | Tenir son budget d'écran du jour | tous | report : 30 Minutes au plus vers le week-end |
| G02 | régulation | Téléphone au panier à l'heure convenue | 11–12 | condition du droit D08 |
| G03 | régulation | Dire « Trêve » plutôt que taper ou crier (10 min) | tous | aucune valeur |
| G04 | régulation | Faire sa réparation après une Trêve (5–15 min) | tous | inscrite au Journal |
| G05 | régulation | Adulte — Téléphone hors de table, 30 minutes au plus entre 18 h et 21 h | adulte | Minutes |
| G06 | régulation | Adulte — Déclarer ses levées, pas plus de 2 par mois | adulte | Journal |
| G07 | régulation | Adulte — Un seul rappel, muet pour le pas à pas | adulte | compté dans le ratio |

### 9.4 Les trois étals

| id | Ligne | Étal | Prix | Nature |
|---|---|---|---|---|
| S1 | Choisir la musique du petit-déjeuner de demain | soir | 3 G | privilège |
| S2 | Choisir l'histoire du soir, lue à deux | soir | 4 G | temps à deux |
| S3 | Dix minutes de cartes avec un adulte | soir | 5 G | temps à deux |
| S4 | Choisir le dessert de demain | soir | 6 G | privilège |
| P01 | Coucher retardé un vendredi ou un samedi : 20 min (7–8 ans), 30 min (9–10 ans), 45 min (11–12 ans) | personnel | 10 G | privilège |
| P02 | Choisir le menu d'un repas du week-end | personnel | 12 G | privilège |
| P03 | Partie de console à deux avec un parent, 30 min, hors Minutes | personnel | 20 G | temps à deux |
| P04 | Inviter un ami à goûter | personnel | 20 G | privilège |
| P05 | Atelier cuisine à deux | personnel | 30 G | temps à deux |
| P06 | Inviter un ami à dormir (10–12 ans) | personnel | 40 G | privilège |
| P07 | Soirée seul avec un parent, film choisi | personnel | 40 G | temps à deux |
| P08 | Ligne maison « expérience » : visite du dépôt de bus avec Karim | personnel | 45 G | expérience |
| P09 | Nuit « cabane » dans le salon | personnel | 50 G | expérience |
| P10 | Demi-journée à deux, programme choisi par l'enfant (par l'adulte, à l'étal d'un adulte) | personnel | 60 G | temps à deux |
| P11 | Ligne maison « objet » (une seule par étal ; déconseillée ; avertissement affiché une fois) | personnel | 60 G | objet |
| A1 | Adulte — Une heure porte fermée, garantie par tous | personnel | 15 G | temps pour soi |
| A2 | Adulte — Choisir le programme du dimanche après-midi | personnel | 20 G | privilège |
| A3 | Adulte — Grasse matinée du dimanche jusqu'à 9 h 30 | personnel | 25 G | privilège |
| C1 | Crêpes du dimanche soir | commun | 25 B | temps partagé |
| C2 | Soirée à la maison au choix : film et pop-corn, match, tournoi de console | commun | 40 B | temps partagé |
| C3 | Soirée jeux, coucher + 30 min pour tous | commun | 50 B | temps partagé |
| C4 | Pique-nique et vélo | commun | 80 B | expérience |
| C5 | Piscine | commun | 120 B | expérience |
| C6 | Bowling ou patinoire | commun | 200 B | expérience |
| C7 | Journée dehors (mer, forêt, accrobranche) | commun | 400 B | expérience |

Avertissement de P11 : « Un objet à l'étal donne un prix aux choses. Une
seule ligne, 60 galets au plus. » Aucun champ en euros, nulle part.

### 9.5 Droits acquis

| id | Droit acquis | Routine d'origine | Âge |
|---|---|---|---|
| D01 | Lumière de lecture 15 minutes de plus, tous les soirs | Soir | 7–9 |
| D02 | Plus personne n'entre dans la chambre le matin | Matin | 9–12 |
| D03 | Gérer seul son réveil | Départ | 10–12 |
| D04 | Faire ses devoirs où l'on veut ; agenda vu une fois par semaine | Devoirs | 9–12 |
| D05 | Agenda vu seulement sur demande de l'enfant | Travail | 11–12 |
| D06 | Aller seul à la boulangerie | Matin ou Soir | 8–10 |
| D07 | Heure d'extinction décidée par soi le vendredi et le samedi | Soir ou Départ | 10–12 |
| D08 | Gérer seul ses Minutes, sans sablier | régulation (A41) | 11–12 |
| D09 | Organiser seul sa chambre : plus de contrôle du samedi | Chambre | 9–12 |
| D10 | Adulte — Une soirée libre par mois, garantie par l'autre adulte | toute routine | adulte |
| D11 ⊕ | Aller seul à l'entraînement | Sac de sport | 10–12 |
| D12 ⊕ | Adulte — Une heure de sport par semaine, garantie par l'autre adulte | toute routine | adulte |
| D13 ⊕ | Adulte — Un samedi matin pour soi par mois | toute routine | adulte |

### 9.6 Réparations après une Trêve

| id | Réparation |
|---|---|
| RP01 | Dire ce que l'on a fait, sans « mais » |
| RP02 | Remettre en état ce qui a été cassé ou dérangé |
| RP03 | Refaire avec l'autre ce qui a été défait (construction, rangement) |
| RP04 | Laisser l'autre choisir le prochain tour ou la prochaine partie |
| RP05 | Prêter l'objet du litige pendant un tour entier |
| RP06 | Écrire ou dessiner un mot |
| RP07 | Faire une partie du jeu choisi par l'autre |
| RP08 | Rendre un service choisi par l'autre, de cinq minutes au plus |
| RP09 | Proposer une règle pour la prochaine fois, portée au Marché |
| RP10 | Pour un adulte : s'excuser devant tous au repas |

### 9.7 Les phrases du comptoir

Affichées dans l'onglet Règles de maison (« Les phrases ») et aux endroits
indiqués.

| id | Situation | Phrase | Où elle s'affiche |
|---|---|---|---|
| PH01 | « Tu me donnes combien si… ? » | « Rien ne se négocie ici. Propose-le dimanche. » | dialogue « À voir dimanche » |
| PH02 | « Et ça, ça vaut combien ? » | « Ça ne passe pas par le comptoir. » | titre de 9.3 dans le Barème |
| PH03 | « C'est pas au barème. » | « Non. Je te le demande, c'est tout. » | Règles de maison, sous RM5 |
| PH04 | Étape réussie | « Chaussures aux pieds à 8 h 03. » (on décrit, on ne note pas) | Réglages, pas à pas |
| PH05 | Étape manquée | « Pas de galet de douche ce soir. On n'en parle plus. » | Ardoise, étape « après l'heure » (adulte) |
| PH06 | Refus d'une ligne | « Tu peux la faire, la décaler, ou demander un relais. » | dialogue de refus d'une ligne |
| PH07 | Retour d'un palier | « Un palier de moins pour deux semaines. Ta bourse ne bouge pas. » | Marché 5, Escalier |
| PH08 | Passage au palier Relais | « Ça, tu sais le faire. Quel droit choisis-tu ? » | Marché 5 |
| PH09 | Adulte en défaut | « Ce que je n'ai pas tenu cette semaine : … » | Marché 2 |
| PH10 | Demande de hausse de prix | « Une brique, c'est cinq minutes. Pour tout le monde. » | Marché 6 |

### 9.8 Règles de maison et phrases de justification

| id | Règle de maison des Petit-Diallo |
|---|---|
| RM1 | On ne tape pas et on n'insulte pas : on dit « Trêve ». |
| RM2 | Pas d'écran à table. |
| RM3 | Chacun son budget d'écran. |
| RM4 | Un seul rappel. |
| RM5 | Ce qui n'est pas au barème se demande comme avant. |

| id | Différence | Phrase affichée (onglets Réglages et Équité) |
|---|---|---|
| J01 | pas à pas | « Pas à pas paie l'étape, parce que l'étape est le défi. » |
| J02 | par bloc | « Par bloc paie l'enchaînement, parce que le défi est de finir sans rappel. » ⊕ |
| J03 | à la semaine | « À la semaine paie le jour, parce qu'à douze ans le défi est de tenir seul. » |
| J04 | maximum | « Même maximum pour tous : quatre galets par routine et par jour. » |
| J05 | parts | « Une brique par année d'âge. Jules : 12 ans, 12 briques. Emma : 8 ans, 8 briques. » |
| J06 | Minutes | « Cinq minutes d'écran par année d'âge, les jours d'école. Les charges et les droits grandissent ensemble. » |
| J07 | prix | « Même prix, privilège plus grand : pour 10 galets, 20, 30 ou 45 minutes selon l'âge. » |
| J08 | adultes | « Les adultes comptent 24 briques par convention ; le reste de leur travail est hors comptoir. » |
| J09 | présence | « Le comptoir compte par semaine de présence : qui vit là deux fois plus gagne et dépense deux fois plus, pas davantage par semaine. » |
| J10 | Témoin | « Le Témoin est toujours un enfant : il contresigne les adultes. » ⊕ |

### 9.9 Paliers et modèles de réglages

| Palier | Nom | Ce qui est payé | Délai d'échange | Ce qui accompagne | Durée minimale | Réussite d'une semaine |
|---|---|---|---|---|---|---|
| 0 | Relevé initial | rien | — | on compte | une semaine, avant J0 | — |
| 1 | Pas à pas | 1 galet par étape à l'heure | le soir même | une phrase descriptive par étape (S1), puis par routine (S2) | 2 | ≥ 80 % des étapes |
| 2 | Par bloc | 4 galets ; 2 avec un rappel ; 0 | le week-end | une phrase par jour | 3 | ≥ 80 % de blocs sans rappel |
| 2 ½ | Demi-palier | deux moitiés de 2 galets | le week-end | une phrase par jour | 2 réussies de suite | ≥ 80 % de moitiés sans rappel |
| 3 | À la semaine | 4 galets par jour tenu, déclarés | au Marché | l'intéressé s'évalue, un adulte cosigne | 3 | 4 jours sur 5 |
| 4 | Relais | rien ; droit provisoire | — | retour descriptif au Marché ; un dimanche sur deux en S11 ; S12 comptée sans commentaire | 4 | 4 jours sur 5 |
| 5 | Acquis | rien ; droit définitif | — | cérémonie ; contrôles en S17 et S21 | — | — |

| Âge | Réglage d'entrée | Semaine d'entrée | Ajouts |
|---|---|---|---|
| 7–8 ans | pas à pas | S1 | bocal, minuteur visible, petit étal du soir, rappel muet |
| 9–10 ans | par bloc | S3 | — |
| 11–12 ans et adultes | à la semaine | S6 | — |

Autres paramètres par défaut : 2 routines cibles par personne (3 en cours
au plus) ; 12 lignes au barème ; étal personnel de 5 lignes, dont au moins
deux privilèges et deux temps à deux ; étal commun de 7 lignes ; 5 règles de
maison au plus ; bourse plafonnée à 60 ; Minutes : âge × 5.

### 9.10 Calendrier de fermeture

| Étape | Période | Dates (Petit-Diallo) | Ce qui change |
|---|---|---|---|
| 1 | mois 1 à 3 | 3 janv. – 4 avr. 2027 | trois monnaies actives, saisie au jour le jour |
| 2 | mois 4 à 6 | 5 avr. – 4 juil. 2027 | briques déclarées au Marché : « part tenue » |
| 3 | mois 7 à 9 | 5 juil. – 3 oct. 2027 | la Caisse devient un calendrier de sorties ; sablier facultatif |
| 4 | mois 10 à 12 | 4 oct. 2027 – 2 janv. 2028 | plus de nouvelle routine ; les étals personnels ferment à mesure des acquis |
| 5 | après | dès le 3 janv. 2028 | fermé : Marché, Carnet papier, règles de maison, droits acquis |

Marchés de saison (renouvellement des étals) : 4 avril, 4 juillet,
3 octobre 2027.

## 10. Ce qui est simulé

Chaque élément porte l'étiquette « simulé dans ce démonstrateur », en
petites capitales, encre douce, à côté du bouton ou du titre.

| Élément réel | Dans le démonstrateur |
|---|---|
| L'heure | Aucune horloge : un geste est « à l'heure » par défaut ; un petit bouton l'inscrit « après l'heure ». La validation de 21 h a lieu au « Jour suivant » de la régie. |
| Le sablier | Un cadran que l'on fait avancer par boutons (« + 5 min », « + 15 min », « Il sonne ») ; aucun minuteur réel, aucun son. |
| Le bocal de galets de verre | Le bocal dessiné du Comptoir ; mention : « À la maison, un vrai bocal. » |
| La boîte de briques de bois | Le muret dessiné de la Caisse. |
| Le tableau à post-it et codes QR | Dans l'onglet Barème, un encart illustré « Le tableau de la cuisine » (trois colonnes « à faire », « fait », « acquis ») et un bouton « Photographier le tableau — simulé » qui affiche : « Le dimanche, le Caissier photographie le tableau et le registre se met à jour. Ici, rien n'est lu. » |
| La dictée d'un merci | Bouton « Dicter — simulé » : dépose une phrase d'exemple dans le champ. |
| L'impression (barème, feuille de passage, relevé de clôture) | Bouton « Imprimer — simulé » : ouvre la page à imprimer dans un dialogue, sans `window.print`. |
| La feuille de passage pour l'autre foyer | Un dialogue depuis l'onglet Calendrier : routines d'Emma et de Jules, sans aucun galet. |
| Les signatures | Toucher son cachet. |
| Le message des deux Marchés manqués | Un bandeau sur l'Ardoise ; aucune notification. |
| La synchronisation, les comptes | Absents : un seul appareil, état en mémoire ; `localStorage` facultatif, protégé. |
| Le gel de l'argent de poche | Une ligne signée dans le Barème (Morel) ; aucun montant. |
| L'installation et la semaine de relevé initial | Non jouées : `releveInitial` s'affiche en marche 0 de l'Escalier. |

## 11. Critères d'acceptation

**Moteur (tests Node).**

1. Rejouer les pas 1 à 20 donne, après chaque pas, les valeurs **B**,
   **G**, **Br** et **GC** de la section 7.
2. Après le pas 15 : galets gagnés 34/32/32/29/26, dépensés 19/0/0/0/0,
   bourses 15/32/32/29/26, briques 9/10/9/26/28, apport 82, objectifs 78
   et 58.
3. Après le pas 16 : Grande Caisse 57. Après le pas 17 : bourse d'Ilyès 12.
4. Après le pas 18 : karim-dos au palier 1, `retourRestant` 2 ; les neuf
   autres routines inchangées.
5. Au pas 19 : `ratio` d'Emma = 42 positives, 5 négatives, 8,4, « cible
   tenue ».
6. Au pas 9 : dépassement de Jules 25 ; au pas 11, disponible 35. Au
   pas 12 : dépassement de Karim 12 ; au pas 13, disponible 18.
7. Après le pas 21 : Petite Caisse 27, bourse d'Ilyès 46. Après le pas 23 :
   Grande Caisse 17, taux d'Emma 75 % et 75 %, palier 1. Après le pas 24 :
   rappels de Karim 9, 6 et 0.
8. Après le pas 26 : emma-matin au palier 1 pour deux semaines, emma-soir au
   palier 2, bourse d'Emma 42. Après le pas 27 : ilyes-matin acquise le
   14 mars 2027.
9. Après le pas 29 : bourse de Jules 0, étal fermé, 12 galets éteints.
   Après le pas 30 : Grande Caisse 12. Après le pas 33 : `ferme` vrai.
10. `peut` refuse : un échange à l'étal personnel un mardi ; un troisième
    relais de ligne ; une troisième semaine de suite sur la même ligne ;
    un `JOURS_DECLARES` sans cosignataire ; un vote au-delà du solde.
11. `plafondBriques` : 12, 15, 18, 36, et 16 pour une part de 11 ;
    `part` au prorata de cinq jours sur sept pour 24 : 18.
12. Une troisième levée du même adulte dans le mois civil est `horsQuota`.

**Parcours (Playwright, tablette 1180 × 820 et téléphone 390 × 844).**

13. La page se charge sans erreur de console ; le mode Récit va du pas 1
    au pas 33 avec « Suivant », et revient avec « Précédent ».
14. Au pas 2, le pied affiche « Fermeture du comptoir : dimanche 2 janvier
    2028 ».
15. Au pas 4, le Comptoir affiche « Bourse d'Emma : 3 galets » et un bon
    « histoire du soir » à remettre.
16. Aux pas 3 à 13, aucun écran n'affiche deux bourses à la fois : la
    bourse n'apparaît que pour le cachet choisi.
17. Au pas 9, le sablier de Jules affiche « 25 de trop : demain, il t'en
    reste 35 ».
18. Au pas 10, le Carnet affiche le mot d'Emma à Ilyès, daté du jeudi
    7 janvier, sans aucun compteur ni total.
19. Au pas 15, le relevé de Karim commence par « Ce que je n'ai pas tenu »
    et un seul relevé est visible à la fois.
20. Au pas 16, l'écran affiche « Grande Caisse : 82 briques pour un
    objectif de 78 », puis 57 après le vote.
21. Au pas 18, l'Escalier de Karim montre le Dos au palier 1 avec « Un
    palier de moins pour deux semaines. Ta bourse ne bouge pas. »
22. Au pas 22, les colonnes d'Emma et de Jules portent « Jour de reprise ».
    Au pas 21, elles sont absentes ou « en sommeil ».
23. Au pas 24, le Journal affiche le tableau des rappels donnés : 9, 6, 0
    pour Karim.
24. Au pas 27, l'Escalier d'Ilyès porte le tampon « ACQUIS » et le droit
    D02.
25. Au pas 28, l'Ardoise n'a plus de bouton « Fait » sur les lignes, le
    petit étal a disparu, et le Matin d'Emma montre deux moitiés.
26. Au pas 31, la Caisse est remplacée par « Prochaine sortie : samedi
    24 juillet ». Au pas 32, le bouton « Nouvelle routine » est absent et
    quatre étals sont fermés.
27. Au pas 33, l'écran « Ce qui reste » liste cinq règles de maison et les
    acquis datés ; plus aucun étal ni sablier.
28. En mode Libre, au pas 13 : toucher le cachet d'Ilyès puis l'étal
    personnel permet d'échanger P03 (bourse 32 → 12) ; toucher le cachet
    d'Emma puis une étape d'Ilyès affiche « Ce n'est pas ta colonne. »
29. En mode Libre, il n'existe aucun bouton pour donner un galet, en
    retirer un, payer une aide ou écrire un merci à la place d'un autre.
30. Le Marché se joue de l'étape 1 à l'étape 7 en mode Libre à partir du
    pas 13 (après « Jour suivant »).
31. Chaque élément de la section 10 porte l'étiquette « simulé dans ce
    démonstrateur » ; aucun `alert`, `confirm`, `prompt`, `window.print`.
32. Cibles tactiles d'au moins 44 px ; focus visible ; avec
    `prefers-reduced-motion`, aucun mouvement.
33. Priorité 2 : « Aller à… → Chez les Morel » affiche une Caisse de 181,
    trois levées de Julien dont une « hors quota », et, si un adulte
    touche, le Miroir : rappels 14 et 1, levées 0 et 3.
