# Option 3 — Le Conseil : recette indépendante

Recette faite le 25 décembre 2026 par un agent qui n'a pas construit le démonstrateur, au navigateur (Chromium piloté par Playwright), sur l'URL `file://` de `index.html`, aux formats tablette 1180 × 820 et téléphone 390 × 844. Recette **resserrée** (budget compté) : voir « Ce qui n'a pas été vérifié ».

## Ce qui a été vérifié

- Les deux séries de tests fournies, avant et après corrections.
- Le contrat commun (`demos/README.md`) : recherche dans le code des appels interdits, des URL externes, des accès à `localStorage` ; en-tête de `index.html` ; régie ; étiquettes « simulé » ; fonctionnement sans `localStorage`.
- Le premier regard, aux deux formats.
- Le Récit sur captures regardées une à une : pas 1, 3, 6, 10, 12, 14 à 20, 23, 28, 33, 34, 35 (tablette) et 1, 6, 12, 16 (téléphone), comparés aux sections 5, 7.2 et 8 du dossier.
- Le mode Libre, au doigt : encoches (« Fait », « Pas eu l'occasion »), rabat du Guetteur, dépôts à la Boîte jusqu'au plafond de trois sujets, deux Pauses de suite entre les mêmes, un conseil ordinaire de 25 minutes en entier.

(Section complétée au fil de la recette : voir plus bas.)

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

## Résultat des tests

(à compléter)

## Ce qui reste imparfait

(à compléter)

## La visite en cinq minutes

(à compléter)
