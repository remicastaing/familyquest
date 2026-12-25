# Recette indépendante — option 4, Le Compagnonnage

Date : 25 décembre 2026. Recette faite par un agent qui n'a pas construit le
démonstrateur, pilotée avec Playwright sur `file://…/index.html`, aux formats
téléphone 390 × 844 (format premier de cette option) et tablette 1180 × 820.

La recette a été interrompue deux fois par une limite d'usage et conclue
avec un budget compté. Ce qui suit distingue donc franchement ce qui a été
regardé de ce qui ne l'a pas été.

## Ce qui a été vérifié

- **Les deux séries de tests fournies**, avant et après corrections.
- **Le mode Récit, les 35 pas, sur téléphone** : légende, date, écran et
  personne affichés relevés à chaque pas ; quatorze captures regardées
  (pas 1, 2, 3, 4, 10, 11, 12, 18, 24, 28, 31, 34, 35). Les légendes ont été
  relues contre le récit du document de l'option (§ 5) : chiffres et
  répliques concordent. Sur tablette : sept captures regardées (pas 1, 10,
  11, 12, 22, 35 et l'accueil). Le retour d'un pas est couvert par le
  parcours automatique.
- **Le contrat** : aucun `alert`, `confirm`, `prompt`, `window.print`,
  `window.open`, `fetch`, `import` ni `type="module"` ; seule adresse
  externe, la feuille Google Fonts ; `localStorage` toujours sous
  `try/catch` ; `<!DOCTYPE html>`, `<title>`, puis `<meta name="claude:search">`
  (357 caractères, personne n'y est nommé) ; ancres simples (`#maison`,
  `#carnet`…) ; pas d'émoji en guise d'icône (pictogrammes SVG, et les
  signes ◀ ▶ ⋯ × de la régie).
- **Sans `localStorage`** (accès bloqué par `addInitScript`, il lève une
  erreur) : chargement, 35 pas du récit, puis 45 « Semaine suivante » en
  mode Libre, aux deux formats, sans erreur de console ni texte
  « undefined », « NaN », « null ».
- **L'effacement en mode Libre** : en avançant de 45 semaines depuis J0,
  les étapes 1, 2, 3 puis 4 et le sommeil (semaine 40) arrivent aux dates
  prévues.
- **Les contrastes**, mesurés (formule WCAG) sur tous les textes visibles
  d'une quarantaine d'états (13 pas, les cinq onglets à cinq dates, blocs
  dépliés, deux formats) : tout le texte lu est à 4,5:1 ou plus. Restent en
  dessous : les boutons **désactivés** de la régie (2,2 à 2,9 : « Précédent »
  au pas 1, « Suivant » au pas 35) et le tiret « — » d'une colonne vide du
  tableau de liège (2,9, décoratif). Les initiales dessinées dans la
  Charpente n'ont pas été mesurées par l'outil ; d'après la palette :
  feuille sur laiton 6,1, encre sur feuille 15,2.
- **La régie** : 56 px sur tablette, une ligne, ordre et libellés du
  contrat. Sur téléphone, 68 px en deux lignes (elle en faisait 73 en
  réalité : resserrée) ; elle ne recouvre rien, c'est une bande à part.
  Écarts acceptés sur téléphone : « ◀ » sans le mot « Précédent » ;
  « Aller à… », « Réinitialiser » et « Replier » dans le panneau « ⋯ ».
- **Les polices** : le réseau d'ici ne sert pas Google Fonts. Vérifié avec
  les polices de repli (toutes les captures), puis en substituant des
  polices nettement plus larges (DejaVu) à Zilla Slab et Source Sans 3 :
  aucun débordement sur dix pas, aux deux formats.
- **Le temps 4 de l'Établi** (pas de glisser-déposer) : les liens « Changer
  les jours », « Passer en doublure », « Laisser » et le bouton « Ajouter un
  poste » sont clairs ; les colonnes par enfant se voient chez les Lefèvre.

## Ce qui n'a pas été vérifié

- **Le mode Libre à la main, geste par geste.** Je m'en suis remis au
  parcours automatique (pli, quarts sur trois jours, « Qui t'a montré ? »,
  refus du même jour, refus d'âge, plaques, relève, merci, Établi entier,
  plafond de charge, demande, « pas encore », « acquis », remise de clé,
  réveil) sans retenter chaque geste de chaque écran.
- **La clôture de saison et l'ouvrage commun en mode Libre** (« C'est
  fait », « Clore la saison », choix du nouvel ouvrage) : **non essayés**.
  Constat fait au passage : « Semaine suivante » ne prend aucune décision
  (D59), donc la saison 1 n'est jamais close si l'on avance ainsi ; je n'ai
  pas vérifié qu'on peut encore la clore après la treizième semaine.
- **Les Lefèvre** : trois captures regardées (Maison et temps 4 de l'Établi
  sur tablette, carnet de Zoé sur téléphone), plus ce que rejoue le
  parcours. Aucun geste tenté à la main.
- **Les critères d'acceptation un par un.** Les critères 5 à 15 reposent
  sur les tests du moteur ; 16, 17, 19, 20, 24, 25, 27 et 28 ont été vus sur
  capture ; les autres (18, 21, 22, 23, 29 à 36) n'ont pas été contrôlés
  individuellement par moi.
- **Le rendu avec les vraies polices Google**, jamais vu.
- **Les cibles tactiles** : contrôlées par le seul parcours automatique
  (44 px sur chaque état qu'il visite), pas mesurées à part.
- La navigation au clavier, `prefers-reduced-motion`, un vrai appareil.

## Défauts trouvés

| N° | Gravité | Défaut | Suite |
|---|---|---|---|
| 1 | trompe | Deux formules pour l'étape 2 : D51 dit « Les quarts ne se saisissent plus qu'à l'Établi. », le § 5.3, le critère 26 et la feuille d'un geste disaient « Les quarts se notent à l'Établi. » | Corrigé : le tableau des décisions l'emporte. Code (`js/feuilles.js`), dossier (§ 5.3, critère 26) et test alignés sur D51. |
| 2 | gêne (forte) | Page de sommeil sur tablette (pas 35, mois 12) : la Charpente occupait toute la largeur ; « Prochain Établi », « Revue des seuils » et les deux boutons étaient hors de l'écran. | Corrigé : deux colonnes, tout est visible. |
| 3 | gêne | Premier regard : la page s'ouvrait sur le carnet d'Élodie et une légende en plein récit ; rien ne disait ce qu'est l'option ni quoi toucher. | Corrigé : un accueil dans la bande de la régie (l'option en une phrase, la famille, « Suivant ▶ » et « Libre »), montré une fois avant le pas 1. |
| 4 | gêne | Pas 12 : la légende parle des plantes « à partir de lundi » et la jauge 100 / 105 / 157 était sous le pli, aux deux formats. | Corrigé : l'écran se cadre sur les plantes ; l'en-tête de l'Établi reste collé en haut pour qu'on sache où l'on est. |
| 5 | gêne | Régie sur téléphone : 73 px mesurés (le README annonçait 68) ; « Suivant » réduit à « ▶ ». | Corrigé : 68 px, et « Suivant ▶ » écrit en toutes lettres. |
| 6 | gêne | Typographie : guillemets, deux-points et « h » orphelins en bout ou en début de ligne (un « » » seul sur sa ligne dans la légende du pas 12). | Corrigé : espaces insécables posées à l'affichage (légendes, écrans, avis). |
| 7 | mineur | Tableau de liège : le semis de pointes barrait les titres « À tenir » et « En attente ». | Corrigé : titres sur une étiquette de papier. |
| 8 | mineur | Un avis en cours restait affiché après un changement de famille. | Corrigé. |
| 9 | mineur | Le poste des plantes de Tom s'appelle « Plantes, poules ou chat » (nom du catalogue) alors que le récit dit « les plantes ». | Non corrigé : le moteur ne prend pas de libellé propre à la création d'un poste. |
| 10 | mineur | Établi, temps 2, pas 11 : guillemets imbriqués « Je n'ai pas tenu « ne pas refaire derrière »… ». | Non corrigé. |
| 11 | mineur | Pas 11 : la carte de Tom montre déjà « Pas le lave-vaisselle le jeudi. », que la légende ne raconte qu'au pas 12. | Non corrigé (l'événement est au pas 11 dans le dossier). |
| 12 | mineur | Apostrophes droites partout ; « 1er » sans exposant. | Non corrigé. |
| 13 | mineur | Temps 4 de l'Établi : les trois liens d'un poste se replient inégalement (un seul, puis deux). | Non corrigé. |
| 14 | mineur | La saison ne se clôt jamais si l'on avance par « Semaine suivante ». | Non corrigé, conforme à D59 ; voir « non vérifié ». |

Bilan : 14 défauts ; aucun qui casse ; 1 qui trompe (corrigé) ; 5 qui
gênent (corrigés) ; 8 mineurs, dont 2 corrigés et 6 laissés.

## Résultat final des tests

- `node --test tests/` : 29 tests, 29 réussis.
- `node tests/parcours.js` : 4466 vérifications, 0 échec, aux deux formats.

## Ce qui reste imparfait

- Les six défauts mineurs 9 à 14.
- La légende prend, sur téléphone, de 83 à 143 px selon le pas, en plus des
  68 px de la régie : il reste 520 à 580 px d'écran utile. On peut la fermer
  (×) ; elle revient au pas suivant.
- L'accueil occupe près de 290 px sur téléphone ; il ne paraît qu'une fois.
- La clôture de saison, l'ouvrage commun et les Lefèvre restent peu
  éprouvés (voir plus haut).
- Tant que l'accueil est affiché, « Suivant ▶ » le referme sans quitter le
  pas 1 : le compteur reste à « 1 / 35 » un clic de plus.

## La visite en cinq minutes

1. Lire l'accueil, toucher **« Commencer le récit »**, puis « Suivant ▶ »
   jusqu'au **pas 4** : la Charpente à 0 sur 16, hachurée de « É ».
2. **Pas 5 à 9** : le carnet de Tom ; les pastilles se remplissent par
   quarts. Toucher un geste pour voir sa feuille et ses trois boutons.
3. **Pas 10** : « J'ai pas envie de débarrasser » ; la plaque en attente,
   la relève d'Élodie, sans commentaire.
4. **Pas 11 et 12** : l'Établi guidé ; toucher les numéros 1 à 5 du fil pour
   parcourir les cinq temps.
5. **Pas 18 et 19** : « J'ai vu que tu as lavé le couteau… », puis la
   première clé verte au trousseau ; la Charpente passe à 1 sur 16.
6. **Pas 23 et 24** : la crise et « Reprendre où on en était ».
7. **Pas 28** : la clé des feux d'Élodie pend à l'envers. « Le brevet
   reste. »
8. **Pas 31, puis 34 et 35** : l'interface allégée, le Livre de la maison,
   la page de sommeil.
9. **« Aller à… » → lundi, puis « Libre »** : toucher le poinçon en haut à
   droite, choisir Tom, ouvrir le Carnet, cocher un pli, noter « fait
   seul » deux fois (le refus s'explique), tenir une plaque à la Maison.
10. **« Jour suivant »** jusqu'au jeudi, puis mener l'Établi jusqu'à
    « Clore ».

## Captures finales

Dans `tests/captures/` (hors git) : `final-accueil-telephone.png`,
`final-accueil-tablette.png`, `final-rituel-tablette.png` (pas 11, deuxième
temps de l'Établi), `final-mois12-tablette.png` (pas 35, page de sommeil).
