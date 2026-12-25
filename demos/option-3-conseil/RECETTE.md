# Option 3 — Le Conseil : recette indépendante

Recette faite le 25 décembre 2026 par un agent qui n'a pas construit le démonstrateur, au navigateur (Chromium piloté par Playwright), sur l'URL `file://` de `index.html`, aux formats tablette 1180 × 820 et téléphone 390 × 844. Recette **resserrée** (budget compté) : voir « Ce qui n'a pas été vérifié ».

## Ce qui a été vérifié

- Les deux séries de tests fournies, avant et après corrections.
- Le contrat commun (`demos/README.md`) : recherche dans le code des appels interdits, des URL externes, des accès à `localStorage` ; en-tête de `index.html` ; régie ; étiquettes « simulé » ; fonctionnement sans `localStorage`.
- Le premier regard, aux deux formats.
- Le Récit sur captures regardées une à une : pas 1, 3, 6, 10, 12, 14 à 20, 23, 28, 33, 34, 35 (tablette) et 1, 6, 12, 16 (téléphone), comparés aux sections 5, 7.2 et 8 du dossier.
- Le mode Libre, au doigt, à 1180 × 820 : encoches (« Fait », « Pas eu l'occasion » et son nouveau seuil), rabat du Guetteur, trois dépôts à la Boîte puis le refus du quatrième, deux Pauses de suite entre les mêmes (sablier, trois phrases, réparation proposée et acceptée, « Ça revient »), puis :
  - **un conseil ordinaire de 25 minutes en entier** : bougie refusée tant qu'elle n'est pas allumée, sablier d'une minute et gong, quatre mercis sous le rabat, verdict dit contre le repère (accepté), « pas tenu » sans sortie (refusé), « à moitié » et « Garder tel quel », Défi constaté, bougeotte, un problème en cinq pas jusqu'à la règle à l'essai, engagement ajusté jusqu'au plancher du seuil, signatures, temps doux, page du Grand Livre, rôles tournés d'un cran, revue de la règle au bon conseil ;
  - **un Grand Conseil de bout en bout** (semaine 13) : charte relue avec une règle retirée, Inventaire avec une carte déplacée et le relevé, quatre fiertés, projet de saison, clôture, page du Grand Livre ;
  - **un conseil court** avec une demande d'accord : l'accord conclu se retrouve dans la Charte et sur la page d'Inès ;
  - **un conseil éclair** : la semaine n'est pas close, les lignes et les rôles restent ;
  - **la pesée** (« C'est pas juste ») : 10 et 7 minutes par jour, 70 et 49 par semaine, « raison manquante » ; **la question au Socle**, posée depuis la Charte, inscrite au conseil, réponse due ;
  - « Quelqu'un quitte la table » (conseil minimal, quatre perles), une absence le dimanche (rôles à trois, Temps et Hôte réunis), le passage à l'étape Cahier et le retour, cinq « Semaine suivante ».
- Les sauts mois 1, 3, 6, 7 (cahier) et 12 : Table, Grand Livre et couverture regardés ; les autres écrans de ces états ne l'ont été que par le test de parcours.
- La langue : balayage automatique des 35 pas sur six écrans (ponctuation, espaces insécables, mots anglais, « undefined », « NaN », « null ») : rien.
- `prefers-reduced-motion` : aucune animation active.

### Ce qui n'a pas été vérifié

- Les 47 critères d'acceptation n'ont pas été repris un par un : seulement ceux que croisent les parcours ci-dessus (15 à 21, 23 en partie, 25, 27 à 39 sauf 36 et 37 en détail, 40 à 47 par sondage).
- Les pas 2, 4, 5, 7 à 9, 11, 13, 21, 22, 24 à 27 et 29 à 32 du Récit n'ont pas été regardés sur capture (le test de parcours les traverse sans erreur).
- Au téléphone, le mode Libre n'a été regardé que sur les captures du test de parcours (Table, bilan, couverture du mois 12).
- Le coin des adultes n'a été essayé que pour la présence et l'effacement ; l'écriture du Socle, les réglages, l'accord écrans et son minuteur, les cartes Fantaisie, les acquis en Libre, la reprise après vacances ne l'ont pas été.
- Aucun appareil tactile réel, aucun lecteur d'écran.

## Défauts trouvés

| N° | Gravité | Défaut | État |
|---|---|---|---|
| 1 | Casse | En conseil, au pas « Les faits » : après avoir écrit dans le champ, le premier toucher sur « Les faits sont notés » était perdu (le champ redessinait l'écran en perdant le curseur, sous le doigt). | Corrigé (`js/app.js`) |
| 2 | Casse | Formulaire d'engagement : la liste « Piocher dans les exemples » affichait neuf lignes « Quand null, alors … » (règles et rituels du catalogue, qui n'ont pas de « quand »). | Corrigé (`js/conseil.js`) |
| 3 | Casse | Conseil fondateur, colonne du sablier : « Cture du Socle : encore 5 min » (l'article « Le » était retiré de « Lecture »). | Corrigé |
| 4 | Trompe | Au bilan, l'en-tête « Thomas — 1 sur 4 », « Samia — 2 sur 4 »… se lisait comme une note par personne, dans une option qui n'en a aucune. | Corrigé : « Au tour de Thomas — engagement 1 sur 4 » |
| 5 | Trompe | Premier regard : rien ne disait ce qu'est le démonstrateur ni quoi toucher (une table vide et quatre prénoms). | Corrigé : trois phrases d'accueil au pas 1, dans le bandeau de la régie |
| 6 | Trompe | Téléphone : l'étiquette « Démonstrateur — famille fictive » n'apparaissait nulle part. | Corrigé : une ligne fine au-dessus des boutons de la régie |
| 7 | Trompe | Légendes des pas 12, 15, 16, 18, 25 et 27 : la réplique, rejetée en fin de légende, inversait l'ordre du récit (Noé « rosit » avant le merci, « CAMEMBERT ! » après la réparation). Pas 20 : « levé à 18 h 26 » dit deux fois. Pas 1 et 35 : l'année manquait (2026, 2028). | Corrigé (`js/data.js`, `js/app.js`) |
| 8 | Trompe | Récit, pas 12 : le voile de la Pause s'ouvrait sur sa troisième page ; ni « Camembert ! », ni les coins, ni les trois phrases n'étaient visibles, et « Fermer » répondait « Mode Récit ». | Corrigé : la Pause se feuillette en quatre pages depuis la première ; « Fermer » montre la Table et ses 2 sujets |
| 9 | Gêne | Pupitre du Président : « Le sujet : … quand je dois partir.. Inès, tu relis » (deux points de suite quand le sujet finit par un point). | Corrigé |
| 10 | Gêne | Zéro barré d'Atkinson Hyperlegible : « dimanche 1Ø janvier », « 1Ø min sur 25 ». | Corrigé : le seul chiffre zéro vient d'une police du système |
| 11 | Gêne | Lien « Tenir conseil aujourd'hui » : 34 px de haut. | Corrigé : 44 px |
| 12 | Trompe | Conseil éclair : l'ordre du jour de l'ouverture annonçait « Les mercis, Le bilan » et taisait le sujet ; sa page du Grand Livre listait quatre verdicts « non dit » et un Défi « non constaté ». | Corrigé (`js/conseil.js`, `js/registres.js`) |
| 13 | Trompe | Récit, pas 16 : le récapitulatif du bilan ne montrait plus ce que comptaient les encoches (critère 21 : « 6 encoches, seuil 7 »). | Corrigé : le compte reste écrit, en petit, à côté du verdict dit |
| 14 | Gêne | Inventaire (conseil fondateur et Grand Conseil) : cartes de 30 px de haut ; au pas 4 du Récit, le relevé « 19, 12, 4, 1 » de la légende était sous la ligne de flottaison. | Corrigé : 44 px en Libre ; en Récit, le relevé passe en tête |
| 15 | Gêne | Grand Conseil : « Page suivante : l'inventaire » (minuscule). | Corrigé |
| 16 | Gêne | Pupitre du Président trop long pour son carton au temps 6 quand la légende du Récit est ouverte : la fin du texte se lit en faisant défiler le carton. | Non corrigé |
| 17 | Gêne | Coin des adultes, grille de présence : cases de 30 × 44 px (28 jours ne tiennent pas autrement en largeur). | Non corrigé |
| 18 | Gêne | Apostrophes droites (') partout, et non typographiques (’). | Non corrigé |

Bilan : 18 défauts, dont 3 qui cassent (3 corrigés), 7 qui trompent (7 corrigés), 8 qui gênent (5 corrigés).

Le point signalé par le constructeur au pas 35 n'est pas un défaut : la couverture annonce « Prochain Grand Conseil : 2 avril » parce que le récit est à 19 h le dimanche 2 janvier 2028, après le Grand Conseil de ce jour (fiche de la semaine 52 du dossier) ; treize semaines plus tard, c'est bien le 2 avril. Le « 2 janvier » de la section 5.11 du dossier vaut pour les semaines 40 à 51. Ni le dossier ni le document de l'option n'ont été modifiés.

## Résultat des tests

Après la dernière correction :

- `node --test tests/` : 21 tests, 21 réussis, 0 échec.
- `node tests/parcours.js` : réussi aux deux formats (Récit complet, sauts, mode Libre, conseils ordinaire, minimal, tablette retournée et cahier), sans erreur de console.
- Sans `localStorage` (accès bloqué dans le navigateur) : la page se charge, le Récit, le mode Libre, les sauts et la réinitialisation fonctionnent ; au rechargement on repart du pas 1.

Le test de parcours ne tient toujours pas le Grand Conseil, le conseil court ni le conseil éclair : ils l'ont été à la main pendant cette recette, une fois chacun, à la tablette seulement.

## Ce qui reste imparfait

- Les défauts 16, 17 et 18 du tableau.
- Au téléphone, la régie et la légende prennent 200 à 240 px sur 844 (400 px au tout premier pas, avec l'accueil) : refermer la légende (la croix) ou replier la régie (le chevron) rend la place. En conseil, le pupitre du Président occupe tout le premier écran : il faut faire défiler pour atteindre les trois verdicts.
- Les scènes du conseil défilent à l'intérieur de leur cadre quand elles sont longues (sujet en cinq pas, engagements, Inventaire) ; la page, elle, ne défile pas.
- Le dépôt d'un quatrième sujet n'est refusé qu'à la dernière étape du dépôt, pas à la première.
- Au pas « Les idées », on peut passer au choix avec moins de trois idées et sans idée du cadet : le « 3 au moins, dont une de Noé » est un repère affiché, pas une règle. De même, les fiertés du Grand Conseil peuvent être sautées, et le projet de saison se note sans pouces.
- La minute de bougeotte n'a pas de sablier à elle.
- Les paraphes des signatures sont de petits traits peu lisibles.
- Atteindre un Grand Conseil en Libre demande douze « Semaine suivante » depuis la réinitialisation (ou « Aller à… → Mois 1 », puis sept) : rien ne le dit à l'écran.
- Le zéro non barré vient d'une police du système (Helvetica Neue, Roboto, Segoe UI ou Arial) : sur un appareil qui n'en aurait aucune, le zéro barré d'Atkinson revient.

## La visite en cinq minutes

1. **Lire les trois phrases d'accueil**, puis **Suivant ▶** jusqu'au pas 6 : le Socle des adultes, le conseil fondateur, et la Table telle qu'elle reste dans la cuisine — une phrase par personne, une ligne d'encoches, aucun total.
2. **Suivant ▶** jusqu'au pas 11 : Inès veut rattraper son encoche de la veille. « Une encoche, c'est quand c'est fait. »
3. **Pas 12** : la Pause. Feuilleter ses quatre pages (« Camembert ! », les trois phrases, la réparation, « Si ça revient… »).
4. **Pas 14 à 20** : le premier conseil, temps par temps. S'arrêter au pas 16 : Inès a six encoches pour un seuil de sept, elle dit « À moitié », et on lui répond « Merci de l'avoir dit. »
5. **Aller à… → Mois 3**, **Mois 6**, **Mois 7 (cahier)**, **Mois 12**, en revenant chaque fois à « La Table » : l'application s'efface, jusqu'à n'être plus qu'une couverture de livre.
6. **Réinitialiser** (mode Libre), **Jour suivant**, toucher la place de Noé, « Fait » : l'encoche se pose, et rien d'autre.
7. **La Boîte** → « Un problème », trois étapes, « Glisser dans la Boîte ».
8. Sur la Table, **« Tenir conseil aujourd'hui »**, puis « Ouvrir le conseil » : allumer la bougie, lever un rabat de Guetteur, et au bilan dire un verdict **différent** de celui que désigne le point : l'écran l'accepte sans un mot. Dire « Pas tenu » : il demande seulement une sortie.
9. Aller jusqu'au sujet : les cinq pas, les pouces, la règle « à l'essai », revue deux conseils plus tard. Signer, lever le conseil : la page est au Grand Livre.
10. **Le cadenas** (code 1234) → « L'effacement » : passer soi-même à l'étape suivante et regarder ce que la Table perd.
