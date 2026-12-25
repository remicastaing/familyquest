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

## Fichiers

- `index.html` — la page ; `css/style.css` (le jour), `css/conseil.css` (le mode Conseil, de nuit), `css/regie.css`.
- `js/data.js` — catalogues, famille, Récit en 35 pas, chronique ; `js/engine.js` — le moteur ; `js/icons.js` — dessins SVG ; `js/app.js` — état, régie, Récit et Libre ; `js/ecrans.js` — Table, Ma page, Boîte, Pause ; `js/registres.js` — Charte, Grand Livre, coin des adultes ; `js/conseil.js` — antichambre et conseil guidé.
- `tests/` — `node --test tests/` (moteur et rendu) ; `node tests/parcours.js` (navigateur, captures dans `tests/captures/`).
- `RECETTE.md` — la recette indépendante : défauts trouvés et corrigés, ce qui reste imparfait, la visite en cinq minutes.
