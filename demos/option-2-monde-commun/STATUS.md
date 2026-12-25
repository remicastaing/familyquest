# Option 2 — Le Monde commun : avancement du démonstrateur

Liste de contrôle des cinq jalons du brief. Tenue à jour à chaque jalon ;
un agent qui reprend le travail repart de la première case non cochée.

- [x] **1. Moteur et données** — `js/data.js` (familles, catalogues, ellipses,
  30 pas du récit), `js/engine.js` (règles R1 à R24), `tests/engine.test.js`
  (60 tests : les 30 états attendus du dossier, les critères 1 à 6, les
  règles une à une, la seconde famille). `node --test tests/` passe.
- [x] **2. Ossature de l'interface** — `index.html`, `css/produit.css`,
  `css/regie.css`, `js/app.js` (magasin, régie, Récit rejoué par le moteur,
  Libre, réinitialisation, sauvegarde sous try/catch), `js/textes.js`,
  `js/pictos.js`, `js/carte.js`, `js/ecrans.js`, `js/veillee.js`. Les trente
  pas du Récit défilent sans erreur de console (1180 × 820).
- [x] **3. Les écrans** — Vallée (carte SVG), Cueillette, Chantier, Carnet,
  Veillée guidée (sept temps, version express, réécriture d'un accord, vote,
  départage, signatures, tour gardé), Journal et Album, Atelier. Chaque geste
  éprouvé en mode Libre par des parcours Playwright, écrans relus sur capture.
- [x] **4. Effacement et sauts** — cinq grains (geste, jour, semaine, saison,
  éteint) : brassée du jour, question de la semaine et gouttes à la Veillée,
  chantier réel et page du mois, affiche finale ; sauts mois 1, 3, 6, 12.
- [x] **5. Finition** — mise en page téléphone (390 × 844), captures relues
  aux deux formats, `tests/parcours.js` (Récit entier, gestes en Libre,
  Veillée en sept temps, grains, seconde famille, reprise, réinitialisation),
  `README.md`. Seconde famille (Benali-Rousseau) : jouable en Libre depuis
  l'Atelier ; ses quatre scènes sont vérifiées par les tests du moteur.

- [x] **6. Recette indépendante** — voir `RECETTE.md` : seize défauts
  trouvés, quatorze corrigés, un en partie, un laissé et noté ; les deux
  séries repassent.

État des deux séries : `node --test tests/` — 60 tests passent ;
`node tests/parcours.js` — passe à 1180 × 820 et à 390 × 844.

## Notes pour qui reprend

- Le récit de `js/data.js` et `tests/attendus.js` ont été extraits du § 7 du
  dossier de réalisation par script : ne pas les retoucher à la main sans
  retoucher le dossier.
- `node --test tests/` charge `tests/index.js` (Node 22 traite un dossier
  passé à `--test` comme un module) ; le test de parcours se lance à part.
- Les décisions prises en construisant et les limites connues sont dans
  `README.md`. `RECETTE.md` revient à la recette indépendante.
