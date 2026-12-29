# Option 3 — Le Conseil : démonstrateur

Un conseil de famille du dimanche, tenu autour d'une table, d'une bougie, d'un objet de parole et d'un registre. Pas de fiction, pas de points : un cérémonial. Ce démonstrateur montre le produit tel que la famille fictive Benali-Rousseau (Samia, Thomas, Inès 10 ans, Noé 7 ans) le vivrait pendant un an, jusqu'à ce que l'application s'efface au profit d'un cahier.

Spécification : `docs/conception/realisation/option-3-dossier.md` (elle fait foi). Contrat commun aux cinq démonstrateurs : `demos/README.md`.

## Ouvrir

Double-cliquer sur `index.html` (aucun serveur, aucune installation, aucun réseau requis). Les trois polices (Fraunces, Atkinson Hyperlegible, Caveat) viennent de Google Fonts si le réseau est là ; sinon des polices de repli prennent le relais.

La **régie** est la barre sombre du bas : elle n'appartient pas au produit. Elle se replie par le chevron de droite.

## La visite en dix gestes

1. Lire les trois phrases d'accueil, puis **Suivant ▶**, pas à pas, de 1 à 6 : le Socle écrit par les adultes, puis le conseil fondateur en neuf pages (nom, objet de parole, Inventaire, Roue des rôles, engagements).
2. Pas 7 à 13 : la première semaine. Une encoche, un refus (« Une encoche, c'est quand c'est fait. »), un dépôt à la Boîte, une Pause (« Camembert ! ») qui se feuillette en quatre pages.
3. Pas 14 à 20 : le premier conseil, temps par temps, jusqu'à la page du Grand Livre.
4. **Aller à… → Mois 3**, puis **Mois 6**, **Mois 7 (cahier)**, **Mois 12** : les quatre étapes d'effacement. Regarder chaque fois la Table.
5. **Réinitialiser** : on est dimanche 3 janvier au soir, en mode **Libre**.
6. **Jour suivant**, toucher la place de Noé, puis « Fait » : l'encoche se pose. Toucher la page d'un autre : refus expliqué.
7. La Boîte : déposer « Un problème » en trois temps. Essayer d'en déposer un quatrième.
8. Le bouton rond **Pause** : cinq minutes (accélérées), trois phrases, une réparation.
9. Sur la Table, « Tenir conseil aujourd'hui » sous la plaque (« Ouvrir le conseil » si c'est dimanche) : tenir le conseil de bout en bout (bougie, mercis sous le rabat, verdicts, sujet en cinq pas, engagements, signatures). Recommencer en « minimal, 10 min ».
10. Le cadenas, code **1234** : réglages, présence, « La Roue à deux, à trois, à cinq », passage d'étape.

## Ce qui est réel, ce qui est simulé

**Réel** : toutes les règles. Le moteur (`js/engine.js`) est pur : un état, un événement, un nouvel état ou un refus. Seuils et planchers, Roue des rôles (y compris les absents et les membres sans geste), tirage des Guetteurs sans réciprocité, minutage et plafond des formats, sorties dues après un « pas tenu », reformulation après deux, acquis au quatrième « tenu », règles à l'essai revues deux conseils plus tard, plafonds de la charte, accord écrans, cartes Fantaisie, étapes d'effacement. Le Récit applique ses événements par ce même moteur ; l'affichage se déduit de l'état.

**Simulé, et marqué comme tel à l'écran** : les sabliers (vingt fois plus vite par défaut ; en quittant un temps du conseil, on lui compte sa durée prévue), la dictée et la voix, la notification sur téléphone, la photo de la page du cahier, les illustrations du Scribe, l'impression de la charte et la commande du livre, les codes des post-it. Les tirages au sort sont déterministes (graine dans l'état).

Aucun compte, aucun serveur. La sauvegarde locale est facultative (`localStorage` sous `try/catch`) : sans elle, tout fonctionne, on repart seulement du début.

## Décisions prises (personne n'était là pour répondre)

- **Le verdict est prononcé, jamais calculé.** L'écran montre les encoches et un point discret sous le bouton que désigne le repère ; il ne coche rien. À la dictée du Scribe, aucun verdict n'est présélectionné.
- **Aucune étoile, aucun point, aucun total par personne** : un test de rendu le vérifie sur tous les écrans.
- **« Mois 7 (cahier) »** ajouté au menu « Aller à… », en plus de ceux du contrat : dans le Récit, l'étape Cahier commence au mois 7 et aucun des quatre sauts prévus ne la montrait (mois 6 est en « tablette retournée »).
- Première ouverture : Récit, pas 1. « Réinitialiser » mène au pas 6 (soir du conseil fondateur), en mode Libre, sur la Table. « Aller à… » garde le mode courant ; passer en Libre garde l'état courant.
- Noms d'événements : `papier` (et non `type`) dans `boite_deposer`, `nature` (RI, CC, PS, RT, RG) dans les événements d'engagement, pour ne pas écraser le champ `type` de l'événement.
- Événements ajoutés à ceux du dossier, pour que chaque geste de l'écran passe par le moteur : `plan_de_route_dessiner`, `question_socle_inscrire`, `inventaire_relever`, `merci_garder` (avec `aucun`), `nouvelle_dire`, `dictee_enregistrer`, `page_photographier`, `tic`.
- Trois modes de conseil : `guide` ; `retournee` (une page « La tablette est retournée. Bon conseil. », puis la dictée, sans signatures) ; `cahier` (la photo clôt le conseil).
- En conseil minimal, les signatures se recueillent au dernier temps (« Les engagements »), puisqu'il n'y a pas de Clôture.
- Au conseil fondateur en mode Libre, un bouton « Faire comme les Benali-Rousseau » rejoue pour chaque page les événements du Récit : trier quarante-huit cartes à la main n'apprend rien sur le produit.
- La Table tient sans défiler à 1180 × 820, même avec deux engagements par personne : le second est alors réduit à une ligne.
- Téléphone : le plateau de bois devient trois tuiles, les places s'empilent ; au conseil, le chapelet devient « Temps 3 sur 7 », le pupitre et la scène s'empilent, le bouton du Président reste en bas.
- Les familles secondaires ne sont pas jouables : seulement l'aperçu de la Roue à deux, trois et cinq, dans le coin des adultes.

## Contradictions entre le dossier et le moteur

Aucune sur un point calculable : les états attendus des sections 3.2, 7.2, 8 et 11.1 du dossier sont tous retrouvés par le moteur (tests 6a à 6f). Ni le dossier ni le document de l'option n'ont été modifiés.

Un écart d'affichage, cohérent avec l'état : au pas 35, la couverture annonce « Prochain Grand Conseil : 2 avril » et non « 2 janvier » comme l'exemple de la section 5.11, parce que le Grand Conseil du 2 janvier vient d'être tenu.

## Limites connues

- Les semaines 2 à 26 du Récit sont inventées (prévenu par le dossier) ; les semaines 27 à 52 sont résumées par des macros du moteur, pas jouées geste à geste.
- Grand Conseil, conseil court et conseil éclair sont jouables en Libre mais **le test de parcours ne les tient pas de bout en bout** (il tient l'ordinaire, le minimal, la tablette retournée et le cahier). La recette les a tenus à la main, une fois chacun, à la tablette (voir `RECETTE.md`). Le Grand Conseil est aussi couvert par le Récit (pas 28) et par les tests du moteur.
- La pesée (« C'est pas juste »), l'accord et la question au Socle ont leurs écrans ; la recette les a joués à la main une fois chacun, pas davantage.
- Le sablier de parole ne tourne que si on le retourne ; le temps d'un conseil en Libre est donc reconstitué, pas mesuré.
- L'ardoise de dessin est rudimentaire ; le dessin n'est pas conservé au-delà de la session.
- Atkinson Hyperlegible barre ses zéros : le chiffre zéro est donc pris à une police du système (Helvetica Neue, Roboto, Segoe UI ou Arial) ; sans aucune d'elles, « 10 janvier » retrouve son zéro barré.
- Pas de test sur un vrai appareil tactile ; pas de lecteur d'écran essayé (rôles ARIA et focus visibles posés, non vérifiés avec une aide technique).

## Passe design (skill ui-ux-pro-max)

Passe faite le 29 décembre 2026 avec le skill installé dans `.claude/skills/ui-ux-pro-max/`, sur captures avant et après (`tests/captures/design-avant-…` et `design-apres-…`, tablette 1180 × 820 et téléphone 390 × 844 ; le réseau d'ici ne sert pas les polices Google, les captures montrent donc les replis). Ni les règles, ni le moteur, ni les données, ni les textes du Récit n'ont été touchés. Les défauts 16, 17 et 18 de `RECETTE.md` sont corrigés.

### Requêtes lancées, et ce qu'elles ont rendu

| Requête | Ce qui en est sorti |
|---|---|
| `--design-system` « ceremonial family meeting ritual warm wood paper serif editorial » | Style « Swiss Modernism 2.0 », gabarit « Newsletter », palette marine et or (« Scholarly navy + citation gold + serif accent »), Crimson Pro avec Atkinson Hyperlegible. La palette et le texte courant recoupent l'existant ; le style et le gabarit ne conviennent pas. |
| `typography` « serif editorial handwritten accent » | « Handwritten Charm » (Caveat : « à employer avec parcimonie, en accent »), « Editorial Classic ». Confirme l'emploi de Caveat pour la seule parole des personnes. |
| `style` « warm paper wood vintage » | « Vintage Analog / Retro Film » (grain, sépia, fuites de lumière) et « E-Ink / Paper » (mat, calme, grain léger, transitions nettes). Le second décrit déjà le jour de l'option. |
| `style` « dark reading mode focus » | « Dark Mode (OLED) » : noir pur et accents néon. |
| `color` « heritage warm parchment brown » | Palettes « journal intime » et « carnet de lecture » : crème `#FFFBEB`, brun, ambre. Même famille que papier, bois et flamme. |
| `ux` « step indicator multi-step progress » | Montrer l'étape en cours d'un parcours (« Step 2 of 4 »). |
| `ux` « touch target size spacing » | Cibles de 44 px, 8 px entre deux cibles. |
| `ux` « truncation overflow text wrap » | Un texte essentiel ne se tronque pas : on le fait passer à la ligne, on le réduit ou on donne un accès visible à la suite. |
| `ux` « focus not obscured sticky » | Les barres fixes ne doivent pas cacher l'élément qui a le focus (`scroll-padding`). |
| `ux` « animation duration easing reduced motion » | Des durées partagées plutôt qu'une durée par règle ; décélération à l'arrivée ; `prefers-reduced-motion`. |
| `ux` « disabled state button pressed feedback » | État désactivé lisible (opacité, curseur). |
| `ux` « line height line length reading » | Interligne de 1,5 pour le courant, lignes de 65 à 75 signes, titres courts équilibrés. |
| `ux` « fixed bottom bar content hidden mobile » | Tenir compte des éléments fixes empilés. |
| `ux` « timer tabular numbers », `google-fonts` « Fraunces », `web` « safe area touch target label » | Rien d'utile (hors sujet, ou règles d'applications natives). Les chiffres tabulaires viennent de la liste de référence du skill (`number-tabular`). |

### Retenu du skill

- **Ergonomie (priorités 1, 2 et 5), sans réserve** : cibles de 44 px, texte essentiel jamais tronqué, focus visible et non masqué, retour à l'appui, états désactivés, pas de défilement en largeur, contenu d'abord au téléphone.
- **Typographie, couleur, mouvement (priorités 6 et 7)** : une échelle de corps resserrée (14, 15, 17, puis 18, 20, 24, 28, 34, 40 pour les titres ; 26, ou 22 s'il est long, pour le texte du Président ; 20 à 30 pour la main), interligne courant de 1,5, titres équilibrés (`text-wrap: balance`), chiffres tabulaires pour l'heure et les décomptes, jetons de surface (`--feuille`, `--champ`) à la place de codes répétés, trois durées et une courbe partagées (`--vite`, `--pose`, `--lent`, `--arrive`).
- **Ses propositions de style, là où elles prolongent l'option** : la retenue du « papier » (mat, grain léger, peu de mouvement) et la consigne « Caveat en accent seulement » confirment la direction du dossier ; rien n'a eu besoin d'être remplacé.

### Écarté, et pourquoi

- **« Swiss Modernism 2.0 » et le gabarit « Newsletter »** : une grille de site éditorial, sans table, sans bougie, sans registre. L'option est un cérémonial, pas une page à lire.
- **Crimson Pro, Playfair, Cormorant** à la place de Fraunces : Fraunces a déjà le caractère de registre voulu, et le dossier fixe les trois familles.
- **« Dark Mode (OLED) »** (noir pur, accents néon, halos) : le conseil n'est pas un mode sombre d'écran, c'est une pièce tamisée ; `nuit` et `lueur` restent chauds.
- **« Vintage Analog »** (grain de pellicule, fuites de lumière, sépia sur l'image) : du décor, contraire à la sobriété demandée (« aucun fond illustré »).
- **Les effets de survol « ressort » ou d'échelle** : le dossier interdit le rebond. L'appui est un déplacement d'un pixel, le survol une ombre un peu plus longue.
- **La palette bleue et les polices rondes** que le skill propose pour une « application familiale » : c'est l'esthétique que le projet a écartée.

### Changements, écran par écran

- **Partout** : apostrophes typographiques dans tout le texte affiché (posées au rendu, hors balises et hors zones de saisie : les données, les valeurs des champs et les tests ne changent pas) ; survol, appui et état désactivé des boutons, onglets, cartes, liens ; champs avec halo de focus ; ouverture des volets en fondu ; ombres ramenées à trois niveaux.
- **La Table** : le plateau de bois occupe tout l'écran et les sets y sont entièrement posés (ils dépassaient en haut et en bas) ; reflet et vignette légers sur le bois ; bougie, ammonite et boîte un peu plus grandes, avec une ombre courte ; plaque de laiton à double filet ; une place absente reste lisible (papier terni, bord pointillé) au lieu d'être rendue transparente. Tient toujours sans défiler à 1180 × 820, avec deux engagements par personne.
- **Ma page, la Boîte, la Charte, le Grand Livre** : rythme vertical régulier (titres de bloc, cartes, marges) ; les trois dépôts de la Boîte sont des cartes posées ; numéros du Socle en italique discret ; sommaire du Grand Livre à 48 px de haut, avec survol.
- **Le Conseil guidé** : pupitre élargi (36 % au lieu de 34 %) ; le texte du Président passe à 22 px quand il est long, et **tient en entier au temps 6, légende ouverte** ; si un carton devait encore défiler, une ombre le signale en haut et en bas ; les rôles tiennent sur deux lignes au lieu de quatre ; le fil du chapelet s'éclaire derrière les temps passés ; bouton du Président avec survol et appui ; à la clôture, les signatures sont quatre lignes de registre (les paraphes se chevauchaient).
- **Le Conseil au téléphone** : pupitre resserré (titre et durée sur une ligne, texte à 20 px) : la scène commence 120 à 190 px plus haut selon le temps (497 → 348 px au bilan, légende ouverte) ; bouton du Président sur deux lignes centrées.
- **Coin des adultes, présence** : une grille par semaine, **cases de 44 × 44 px** (30 × 44 avant), deux semaines de front sur la tablette, une par ligne au téléphone ; plus de défilement en largeur ; bord des cases contrasté.
- **Téléphone, bandeau** : en mode Libre, le bouton « C'est qui ? » était réduit à 8 px de large et sa marque cachée : il est revenu (44 px).
- **Régie et légende au téléphone** : en Récit, l'étiquette « Démonstrateur — famille fictive » se range à gauche de la première rangée (une rangée de moins) ; légende plus serrée ; un chevron la **replie en une ligne**, et elle reste repliée d'un pas à l'autre. La zone du bas passe de 200–240 px à 176–214 px, et à 148 px légende repliée (402 → 371 px au premier pas). La régie garde son fond, son texte, sa police, ses libellés et leur ordre ; à la tablette, rien ne change (56 px, la croix referme la légende).
- **Tablette tenue debout** (761 à 1000 px, hors contrat) : la question du jour passait mot par mot dans une colonne étroite ; elle occupe maintenant toute la largeur.

### Contrastes mesurés (WCAG 2)

Les couples principaux étaient déjà bons et n'ont pas bougé : encre sur papier 12,9 ; encre-douce sur papier 5,7 ; lueur sur nuit 14,3 et sur nuit-claire 11,5 ; encre sur le carton du pupitre 12,7 ; blanc sur laiton 5,4 ; textes atténués du conseil 5,4 au moins.

| Couple | Avant | Après |
|---|---|---|
| Place absente, prénom (encre à 55 % d'opacité sur papier terni) | 4,0 | 5,0 (encre-douce sur papier-ombre) |
| Place absente, mention « absence » | 2,6 | 5,0 |
| Étape d'effacement passée (texte à 60 % d'opacité) | 4,0 | 5,7 |
| Bord des cases de présence sur leur fond | 2,4 | 6,4 |

Cibles tactiles mesurées sur dix-huit écrans aux deux formats : il ne reste sous 44 px que les cases à cocher, dont l'étiquette entière (44 px de haut) est la cible.

### Ce qui reste imparfait

- Les cases de présence sont séparées de 2 px, non des 8 px recommandés entre deux cibles.
- Au téléphone, en Récit, la régie et la légende dépliée prennent encore 176 à 214 px ; sous 380 px de large, l'étiquette de la régie reprend sa ligne (122 px) et la grille de présence défile en largeur.
- Le pli de la légende n'existe qu'au téléphone ; le rangement de l'étiquette emploie `:has()` (sans lui, l'étiquette garde sa ligne).
- Les polices Google n'ont pas été vues : la largeur des rôles du pupitre et le seuil du « texte long » ont été réglés sur les replis.
- L'échelle des corps est resserrée, pas réduite à ses seuls crans : il reste du 16 et du 22 par endroits.
- À la clôture, les signatures prennent deux rangées : la liste des temps doux commence sous la ligne de flottaison.
- Au téléphone, le pied du conseil reste serré (deux liens sur deux lignes à côté du bouton du Président).
- Toujours aucun appareil tactile réel ni lecteur d'écran.

## Fichiers

- `index.html` — la page ; `css/style.css` (le jour), `css/conseil.css` (le mode Conseil, de nuit), `css/regie.css`.
- `js/data.js` — catalogues, famille, Récit en 35 pas, chronique ; `js/engine.js` — le moteur ; `js/icons.js` — dessins SVG ; `js/app.js` — état, régie, Récit et Libre ; `js/ecrans.js` — Table, Ma page, Boîte, Pause ; `js/registres.js` — Charte, Grand Livre, coin des adultes ; `js/conseil.js` — antichambre et conseil guidé.
- `tests/` — `node --test tests/` (moteur et rendu) ; `node tests/parcours.js` (navigateur, captures dans `tests/captures/`).
- `RECETTE.md` — la recette indépendante : défauts trouvés et corrigés, ce qui reste imparfait, la visite en cinq minutes.
