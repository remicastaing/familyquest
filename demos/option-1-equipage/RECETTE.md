# Recette indépendante — démonstrateur option 1, L'Équipage

Date : 25 décembre 2026. Recette faite par un agent qui n'a pas construit le
démonstrateur, en le pilotant comme un utilisateur (Playwright, Chromium, URL
`file://`), aux formats tablette 1180 × 820 et téléphone 390 × 844, captures
regardées une à une. Budget compté : la recette est resserrée, et dit plus bas
ce qu'elle n'a pas couvert.

## Ce qui a été vérifié

- **Les deux séries de tests fournies**, avant toute correction puis après
  chaque série de corrections.
- **Le contrat commun** : recherche dans le code de `alert(`, `confirm(`,
  `prompt(`, `window.print`, `window.open`, `fetch(`, `import`, `type="module"`,
  presse-papiers, géolocalisation, micro : rien. Seule adresse externe : la
  feuille Google Fonts. `localStorage` : trois accès, tous sous `try/catch`.
  `<!DOCTYPE html>`, `<title>` suivi de `<meta name="claude:search">` (trois
  phrases, personne n'est nommé), `viewport` classique. Ancres simples
  (`#pont`, `#carre`…). Aucun émoji. **Page rechargée avec `localStorage`
  bloqué** (accès qui lève une exception) : tout fonctionne, aucune erreur.
- **La régie** : position, couleurs (`#1f2329`, `#f2f2f0`), police du système,
  56 px sur tablette, libellés et ordre du contrat, pastille « Régie » une fois
  repliée, légende refermable au-dessus. Deux ajouts du constructeur, sans
  conflit avec le contrat : « ◀ Défaire » en mode Libre, « Légende » pour la
  rouvrir.
- **Le premier regard**, aux deux formats.
- **Le Récit** : les 34 pas joués en avant puis à rebours sans erreur ; à
  chaque pas, écran, date, bandeau, texte de l'écran et chiffres relevés et
  comparés à la section 7 du dossier (cumul, distance à l'escale, Souffle des
  quatre marins, fanaux, Bosco, étape d'effacement). Captures regardées aux
  pas 1, 3, 5, 9, 12, 13, 15, 17 à 20, 23, 24, 26, 27, 31 à 34 sur tablette,
  et 1, 3, 12, 17, 19, 25, 31 sur téléphone. Tous les chiffres à l'écran sont
  ceux du dossier ; **le dossier n'a pas eu à être corrigé**.
- **Le mode Libre** : un pouvoir lancé par rôle (Gabier, Barreur, Coq ; le
  Navigateur n'a qu'un Souffle au pas 3 et la page l'explique) ; refus par
  Souffle insuffisant, par jour interdit (*Veille prolongée* un lundi), par
  cible manquante ; un pouvoir ne propose jamais son porteur comme cible ;
  plafond à 10 (ligne « Souffle au plafond », compteur inchangé) ; manœuvre de
  fond d'un autre, manœuvre sous sa taille pour un adulte, seconde manœuvre du
  jour proposée en initiative ; « ◀ Défaire » ; brèche signalée sans nom puis
  réparée ; merci dicté (simulé) et fanal allumé ; point du soir refusé à qui
  n'est pas Bosco, clos par le Bosco, puis blocs refusés ; quatre jours sans
  point du soir : mouillage « depuis lundi », ancre levée ; deux semaines
  d'avance (Bosco : Hugo, puis Claire) ; réinitialisation.
- **Le Carré guidé**, joué à la main du samedi au lundi : ordre du jour hors
  dimanche, ouverture, position refusée à qui n'est pas Navigateur puis
  reportée, minuteur réel, quatre mercis, point « à voir » adopté, dialogue du
  Règlement, manœuvres de fond, trois propositions d'escale et choix, passation
  du sifflet ; le lundi, Hugo est Bosco et porte quatre pouvoirs.
- **Les étapes d'effacement** : étape 3 (plus de boutons de quart au pas 26),
  étape 4 (voile hors du dimanche, visible avec « Jour suivant »), étape 5
  (aucun chiffre de milles ni de Souffle sur les six écrans au pas 32),
  étape 6 (rail à deux entrées, page de garde).
- **Les critères d'acceptation 13 à 36** du dossier, un par un (les critères
  1 à 12 sont ceux des tests du moteur).
- ***Le Poulpe*** : chargé depuis l'Armement, deux portraits, étape de
  100 milles, trois rôles pour Tom Bosco, poste coté au carré.
- **Qualité visuelle et langue** : sur 9 pas × 7 écrans × 2 formats, recherche
  automatique des débordements, des cibles tactiles de moins de 44 px et des
  textes suspects (« undefined », « NaN », « null », anglais) ; planches de
  cartes marines regardées pour les traversées 1, 2 et 4.

## Défauts trouvés

| # | Gravité | Défaut | État |
|---|---|---|---|
| 1 | casse | *Le Poulpe* : Tom était « en déplacement » le jour de l'armement (3 janvier), alors que le dossier ne le fait partir qu'aux week-ends des 16-17 janvier — la semaine type s'appliquait à la semaine 0 (`estPresent`, moteur) | corrigé |
| 2 | trompe | Pas 18 : l'écran disait « Rien à voir. » quand la légende raconte l'adoption de la veille de retour | corrigé : le point tranché s'affiche, « Adopté au carré, ce dimanche » |
| 3 | trompe | Pas 34 : le Livre n'affichait pas « Imprimé le… — simulé dans ce démonstrateur », exigé par le dossier | corrigé |
| 4 | trompe | Critère 21 : la croix du dimanche n'est jamais datée au pas 17, le bateau étant dessus | corrigé : rappel sous la carte, « Dernière croix : 10 janv. — 255 milles » |
| 5 | trompe | Pas 22 : la manœuvre de fond du samedi d'Hugo (« le plat pour tous ») n'apparaissait nulle part | corrigé : Mon poste et Manœuvres |
| 6 | trompe | « 210 milles avant îles Scilly » : article manquant | corrigé (« avant les îles Scilly », « avant le cap Horn ») |
| 7 | trompe | En mode Libre, un refus restait affiché après le geste réussi qui le suivait | corrigé |
| 8 | trompe | Pas 26 : la réponse au mouillage se lisait comme deux options encore ouvertes | corrigé : étiquette « Réponse du carré » |
| 9 | trompe | `README.md` : « la régie défile horizontalement » n'était plus vrai | corrigé |
| 10 | gêne | Premier regard : rien ne disait ce qu'est la page ni quoi toucher | corrigé : un cartouche d'accueil (le pari, la famille, « Suivant ▶ », « Libre »), qui laisse voir la régie et se referme au premier geste |
| 11 | gêne | Téléphone : l'onglet de l'écran courant sortait de la bande d'onglets | corrigé : il est ramené en vue |
| 12 | gêne | Téléphone : « Aller à… » tronqué en « Alle » dans la régie | corrigé |
| 13 | gêne | Carte : le bateau masquait le nom de l'escale qu'il approche (Hébrides au pas 23) | corrigé : le nom passe au-dessus des voiles ou sous la coque |
| 14 | gêne | Cartes des traversées 2 à 5 : deux bandes couleur de mer hors du cadre | corrigé |
| 15 | gêne | Téléphone : noms d'escale à 9 px | corrigé : 10 à 11 px (sauf le nom le plus long, qui sortirait du cadre) |
| 16 | gêne | Cibles de moins de 44 px : cases de présence (26 px), nom du bateau (29 px), liens de la page de garde (22 px) | corrigé |
| 17 | gêne | Téléphone : tableau des présences de l'Armement coupé après le mardi | corrigé : les sept jours tiennent |
| 18 | gêne | Légende : « : », « ; » ou « ? » pouvaient passer en début de ligne | corrigé : espaces insécables |
| 19 | gêne | Mode Libre : lancer un pouvoir ou prendre une permission ne donnait aucun retour visible | corrigé : la ligne du Livre est redite dans une bande |

19 défauts : 1 qui casse, 8 qui trompent, 10 qui gênent. Tous corrigés.
Fichiers touchés : `js/app.js`, `js/carte.js`, `js/ecrans-1.js`,
`js/ecrans-2.js`, `js/engine.js` (une ligne), `css/style.css`,
`css/regie.css`, `tests/engine.test.js`, `tests/parcours.js`, `README.md`,
`STATUS.md`.

## Résultat des tests

- `node --test tests/` : 27 tests sur 27 avant corrections ; **28 sur 28**
  après (un test ajouté pour le défaut 1).
- `node tests/parcours.js` : **tout passe** aux deux formats (Récit de 1 à 34,
  écrans, mode Libre, carré guidé, gestes moins courants, *Le Poulpe*, régie),
  avant et après corrections. Le parcours vérifie désormais aussi le cartouche
  d'accueil (présent à l'ouverture, refermé d'un geste).

## Ce qui reste imparfait

- **Régie au téléphone** : deux lignes en mode Récit, mais **trois en mode
  Libre** (« Réinitialiser » passe seul à la ligne). Rien ne défile, rien n'est
  masqué, mais la régie prend alors 150 px.
- **Téléphone, premiers pas** : légende et régie occupent ensemble près de
  40 % de l'écran ; la légende se referme d'une touche. Le démonstrateur reste
  pensé pour la tablette.
- **Bande d'annonce** (« Ouessant est en vue… ») : elle recouvre cinq secondes
  le bas de l'écran, parfois une ligne de contenu.
- **Cases de présence au téléphone** : 36 × 44 px.
- **Pas 21 à 34** : états chargés tels quels, comme le dit le README. Vérifiés
  pas par pas, mais le Livre n'y contient que les lignes du dossier.
- **Chemins peu explorés** : rattrapage au lever de l'ancre, remise du brevet,
  choix du rôle vacant — seul le chemin simple a été joué, par le test de
  parcours. Les étapes 2 à 5 n'ont pas été jouées longuement en mode Libre.
- **Un seul navigateur** : Chromium. Ni Safari ni vraie tablette.
- Les textes n'ont été lus ni par des enfants ni par des parents.

## La visite en cinq minutes

1. À l'ouverture, lire le cartouche, puis **Suivre le récit**.
2. **Suivant ▶** jusqu'au pas 5 : la carte Météo écartée par Hugo, les
   premières manœuvres (45 milles), le point du soir lu à voix haute, le
   premier merci qui allume un fanal.
3. Pas 11 à 13 : la brèche du jeudi — une entaille rouge sur la coque, aucun
   nom — et sa réparation du vendredi, signée par Julien.
4. Pas 15 : « Tous sur le pont », 210 milles, Ouessant ; « Escale ce soir ».
5. Pas 17 à 19 : le Carré du dimanche, ses six temps, la passation du sifflet.
6. **Libre**, puis **Aller à… → Lundi**. Toucher le portrait de Sacha : Mon
   poste. Lancer *Tous sur le pont* : quatre Souffle, dix milles pour le
   bateau.
7. Toucher le portrait de Claire, ouvrir **Manœuvres**, toucher « Arroser les
   plantes » : le moteur refuse — « Sous ta taille : laisse-la aux plus
   petits. »
8. **Livre de bord → Brèche** : aucune question sur le coupable. Retour au
   Pont : la marque sur la coque, le bouton « Réparer ».
9. Revenir en **Récit**, puis **Aller à… → Mois 6**, **Mois 12**, et
   **Suivant ▶** jusqu'au bout : la tablette qui dort, la navigation sans
   instruments, le bateau désarmé.
10. **La Carte** en souvenir, puis **L'Armement** (portrait d'un adulte) et
    *Le Poulpe*, l'équipage à deux d'Élodie et Tom.
