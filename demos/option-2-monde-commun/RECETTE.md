# Recette indépendante — option 2, Le Monde commun

Date : 25 décembre 2026. Recette menée par un agent qui n'a pas construit le
démonstrateur : la page ouverte en `file://` et pilotée comme un utilisateur
(Playwright, souris puis toucher), aux formats tablette 1180 × 820 et
téléphone 390 × 844, avec un contrôle à 360 × 740. Les captures ont été
relues une à une. Le budget étant compté, la recette a été resserrée : ce qui
n'a pas été regardé est dit plus bas.

## Ce qui a été vérifié

- **Les deux séries de tests**, avant et après chaque série de corrections.
- **Le contrat** : aucun `alert`, `confirm`, `prompt`, `window.print`,
  `window.open`, `fetch`, module ES, presse-papiers, micro ni caméra ; seules
  requêtes réseau observées, la feuille Google Fonts et ses polices ;
  `<!DOCTYPE html>`, `<title>` suivi de `<meta name="claude:search">` ; les
  trois accès à `localStorage` sous `try/catch` ; la page **sans
  `localStorage`** (bloqué par `addInitScript`) : Récit, passage en Libre,
  jour et semaine suivants, réinitialisation, rechargement, sans erreur ; la
  reprise après rechargement quand la conservation existe ; la régie
  (anthracite, libellés et ordre du contrat, pastille « Régie » une fois
  repliée) ; les étiquettes « simulé dans ce démonstrateur » (voix, marques,
  tableau à étiquettes, impression, sablier) ; aucun émoji.
- **Le premier regard** aux deux formats.
- **Le Récit** sur captures aux pas 1, 2, 4, 8, 12, 13, 15 à 21, 23, 24, 26 à
  30, tablette et téléphone, chiffres à l'écran comparés aux états attendus
  du § 7 du dossier : pas 8 (28 bûches, 5 braises, une fleur, une empreinte),
  pas 12 (66, 1, 9, soleil levé), pas 15 (le Feu à seize), pas 17
  (1 + 2 + 1 pierres), pas 18 (il reste 46, 2, 13), pas 19 (le pont, quatre
  voix contre une ; 150, 10, 6), pas 21 (26, 1, 14 ; pont « sans nom », rive
  nommée), pas 26 (40, 6, 15 ; journal du jour : 6 bûches, 1 braise), pas 27
  et 28 (236, 45, 20), pas 29 (neuf ouvrages, tas sans chiffres, banc autour
  du Feu), pas 30 (l'affiche, « La Vallée est sur le mur. »). Tous
  concordent ; le dossier et le document d'option n'ont pas eu à être
  corrigés. Le retour arrière et les sauts « Aller à… » sont couverts par le
  parcours.
- **Le mode Libre, au toucher**, aux deux formats : Zoé puis la poule
  (2 bûches, et la phrase des petites mains à l'appui long), besoin puis
  visage, une goutte et le refus de la seconde, trois braises et la quatrième
  qui ne nourrit plus le Feu, une réparation (une pierre), deux fleurs et le
  refus de la troisième, les bras pleins au quatrième geste de Zoé, un « J'ai
  vu que… », le sablier, un savoir-faire « tout seul » et la **pose du cairn
  d'un toucher**, le tableau à étiquettes, trois jours sans geste (la brume,
  puis « La brume se lève. Rien n'a bougé. », tas intacts).
- **La Veillée** : guidée en entier trois fois (récolte de mémoire, accords,
  réécriture imposée après deux semaines non tenues, pousses, carte, clôture),
  la version express (le Feu, les accords, le chantier, la clôture), le refus
  d'une seconde Veillée la même semaine, trois semaines d'avance, la **fête de
  saison** (« L'hiver se termine. Voici sa page. ») et la décision de grain au
  21 mars ; inauguration, tour de signature, vote et égalité tranchée par le
  Gardien sur les captures du parcours.
- **Les Benali-Rousseau à l'écran** : quatre habitants, six besoins, la
  cabane à 40 bûches, un coup de main de chacun (journée à toutes mains),
  Chantier, Carnet, Journal, Veillée, retour aux Lefèvre.
- **La Vallée à six moments de l'année** (10 janvier, 31 janvier, 7 mars dans
  la brume, 10 avril, 11 juillet de jour et de nuit, 28 novembre, l'affiche).
- **Cibles tactiles, débordements, textes suspects** par un contrôle
  automatique sur tous les écrans de sept pas, aux deux formats.
- **Critères d'acceptation du dossier** : 1 à 5 par les tests du moteur ;
  7, 8, 11, 13, 14, 16 à 19, 21, 22, 24 à 28, 30, 32 et 33 vus à l'écran ;
  15, 20 et 29 vus en partie (le reste par l'état ou par le parcours) ; 31
  pour l'état de départ et un coup de main de chacun, ses quatre scènes par
  le moteur. Non vérifiés : 9 et 10 de façon exhaustive, 12, 23, 34, 35 au-delà
  d'une recherche de mots (« Bravo », classement, notification : absents).

## Défauts trouvés

Seize : un qui casse, cinq qui trompent, neuf qui gênent, un mineur.
Quatorze sont corrigés, un l'est en partie, un est laissé.

| # | Gravité | Défaut | État |
|---|---|---|---|
| 1 | Casse | Téléphone : dès le pas 10 (« 10 / 30 » est plus large que « 9 / 30 »), **Réinitialiser** passait sur une troisième ligne, hors de la régie : invisible, inatteignable jusqu'à la fin du Récit. | Corrigé (`css/regie.css`) ; tient aussi à 360 px. La disposition sur deux lignes n'a pas été refaite. |
| 2 | Trompe | Pas 8 : l'empreinte de Malo, sujet de la légende et du critère 14, était dessinée **sous** le compteur de braises : invisible, intouchable. | Corrigé (`js/carte.js`) : les empreintes commencent plus loin sur le sentier. |
| 3 | Trompe | Veillée, les accords : « Quatre pierres au tas. » alors que le tas en compte cinq (pas 17). | Corrigé : « Quatre pierres de plus au tas. » |
| 4 | Trompe | Chantier : « Les ouvrages bâtis » n'en montrait que trois sur neuf en fin d'année (rangée qui défile, sans indice). | Corrigé : une grille qui les montre tous. |
| 5 | Trompe | Journal du 10 avril : « Léna : cuisiner un plat chaud, avec Malo. » pour une première fois faite seule et montrée à Malo. | Corrigé : « … tout seul ; montré à Malo. » |
| 6 | Trompe | Nombres en lettres jamais accordés : « un pierre », « un braise », « vingt et un bûches » possibles (bulle du tas, moments du Feu, Veillée). | Corrigé (`js/textes.js`). |
| 7 | Gêne | Téléphone, pas 4 : la Cueillette plein écran recouvrait le haut de la légende et la barre d'onglets. | Corrigé : Cueillette et feuilles s'arrêtent au-dessus de la légende. |
| 8 | Gêne | Téléphone : la phrase de la Vallée s'écrivait sur une colonne étroite à côté de la date. | Corrigé : la phrase prend la largeur, la date passe dessous. |
| 9 | Gêne | Premier regard : la page s'ouvre sur l'Atelier, sans un mot sur ce que c'est ni sur quoi toucher. | Corrigé : deux phrases d'accueil dans la légende du pas 1. |
| 10 | Gêne | Atelier, la présence : le tableau débordait de sa carte (tablette) ; sur téléphone la colonne « aujourd'hui » était coupée, son bouton inatteignable. | Corrigé ; sur téléphone les prénoms du tableau laissent la place aux seuls médaillons. |
| 11 | Gêne | Carte : le nom de la rive d'en face était coupé par un sapin du décor, du pas 21 à l'affiche. | Corrigé (sapin déplacé). |
| 12 | Gêne | Téléphone : trois visages sur cinq à l'écran, rien n'indiquait les deux autres. | Corrigé : le quatrième dépasse, la rangée se fait défiler. |
| 13 | Gêne | Téléphone : le sablier était coupé au bord de la barre d'onglets. | Corrigé ; quand la lune s'ajoute (été), la barre défile de nouveau. |
| 14 | Gêne | Téléphone, dernier pas : l'affiche tenait en 340 px, noms illisibles. | Corrigé : elle garde la taille de la carte et défile. |
| 15 | Gêne | Cibles trop petites sur la carte : le tas de pierres (39 × 30 px), les empreintes (13 px), les lignes du Journal (25 px de haut). | En partie : tas de pierres et lignes du Journal à 44 px et plus sur tablette, empreintes à 21 px. Voir « Ce qui reste imparfait ». |
| 16 | Mineur | « Je l'ai fait tout seul », « Première fois tout seul » pour Léna ou Zoé : jamais accordé. | Laissé : c'est le mot du dossier et de l'option, et les habitants n'ont pas de genre dans les données. |

Les points que le constructeur signalait : la régie du téléphone tenait sur
deux lignes mais perdait un bouton (défaut 1) ; la légende recouverte au pas
4 et le titre en colonne étroite sont corrigés (7 et 8) ; le sablier, le
tableau à étiquettes et la fête de saison, relus sur capture, sont justes ;
la pose d'un cairn fonctionne au toucher ; les Benali-Rousseau se jouent à
l'écran sans erreur.

## Résultat final des tests

```
node --test tests/        60 tests, 60 réussis, 0 échec
node tests/parcours.js    777 vérifications, 0 problème (1180 × 820 et 390 × 844)
```

## Ce qui reste imparfait

- **Le téléphone reste serré.** En Récit, la légende, la barre d'onglets et la
  régie prennent près de la moitié de l'écran ; la croix de la légende rend la
  place. L'étiquette de la régie y est abrégée (« Démonstrat… ») et le menu
  « Aller à… » étroit. C'est un démonstrateur de tablette.
- **Petites cibles sur la carte.** Fleurs, empreintes et cairns, que l'on
  touche pour les écouter, font de 13 à 25 px sur tablette ; les ouvrages,
  43 px. Sur téléphone la carte est à demi-échelle : le Feu fait 46 × 40 px,
  le tas de pierres 31 px ; la Cueillette offre ces mêmes gestes en grand.
  Les cases de présence font 32 × 44 px sur téléphone.
- **La carte de fin d'année est dense autour du Feu** : le ruban « Le Banc du
  Feu » touche celui de la Tomaterie, les cairns se serrent. Lisible sur
  tablette, à la limite sur téléphone.
- **De nuit, la serre** s'allume d'un seul aplat jaune, moins fin que le
  reste.
- **« Tout seul »** ne s'accorde pas (défaut 16).
- **Le premier écran est l'Atelier**, fidèle au récit du jour de
  l'installation, mais c'est un écran de réglages : la Vallée n'apparaît qu'au
  deuxième pas. La phrase d'accueil le compense sans le changer.
- **Non vérifié, faute de budget** : les pas 3, 5 à 7, 9 à 11, 14, 22 et 25
  n'ont pas été relus sur capture (le parcours y passe sans erreur et le
  moteur y vérifie les trente états) ; la lisibilité de la carte en niveaux
  de gris (critère 23) ; la navigation au clavier ; l'effet de
  `prefers-reduced-motion` (la règle CSS existe, critère 34) ; le rendu sans
  réseau, avec les polices de repli ; le retrait d'une ligne du Journal n'a
  été vu que par le parcours (critère 12) ; les quatre scènes du § 9.11 des
  Benali-Rousseau restent vérifiées par le moteur seul.

## La visite en cinq minutes

Sur une tablette tenue en paysage.

1. **Lire la légende du pas 1**, puis toucher **Suivant ▶** : au pas 2, la
   Vallée vide — un pré sous la neige, une rivière, un Feu, un échafaudage.
2. **Suivant ▶ jusqu'au pas 4** : les poules de Zoé valent deux bûches, puis
   « Tes bras sont pleins. La Vallée le saura ; elle ne le compte pas. »
3. **Pas 8** : toucher l'empreinte brique sous le Feu — la voix de Malo,
   « J'ai vu que l'eau des poules était gelée… ».
4. **Pas 15 à 20, la Veillée** : le Feu, on écoute, les fleurs, les accords
   pouces levés, la ruche inaugurée et signée à trois, le vote du pont, le
   hérisson.
5. **Jouer soi-même** : au pas 12, toucher le visage de Léna puis un besoin
   du jour encore libre ; la régie passe en **Libre**. Toucher la fleur pour
   en offrir une, l'œil pour un « J'ai vu que… », le Feu pour un moment
   partagé.
6. **Le Carnet** (troisième bouton du rail) : une tuile en pointillé, « Je
   l'ai fait tout seul », puis toucher la carte pour **poser le cairn**.
7. **Aller à… → Mois 3** : la Vallée dans la brume, sans reproche ;
   **Suivant ▶** : « La brume se lève. Rien n'a bougé. »
8. **Aller à… → Mois 6** : l'été, six ouvrages, onze arbres ; toucher **la
   lune** en bas du rail pour la Vallée de nuit, puis un ouvrage pour son
   cartel — qui a choisi quoi.
9. **Aller à… → Mois 12**, puis **Suivant ▶** : plus rien ne se compte, le
   dernier chantier est un vrai banc ; puis l'affiche, « La Vallée est sur le
   mur. »
10. **Réinitialiser**, et, s'il reste une minute, **l'Atelier → « les
    Benali-Rousseau »** : la même Vallée pour une autre famille.

## Captures finales

Dans `tests/captures/` (hors dépôt) : `final-accueil-tablette.png`,
`final-rituel-tablette.png`, `final-accueil-telephone.png`,
`final-mois12-tablette.png`, et en complément
`final-mois12-vallee-tablette.png`, `final-affiche-tablette.png`,
`final-vallee-telephone.png`.
