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
- [ ] **3. Les écrans** — Vallée (carte SVG), Cueillette, Chantier, Carnet,
  Veillée guidée, Journal et Album, Atelier. *Écrits et branchés ; reste à
  éprouver chaque geste en mode Libre et à relire chaque écran sur capture.*
- [ ] **4. Effacement et sauts** — cinq grains, mois 1, 3, 6, 12.
- [ ] **5. Finition** — captures tablette et téléphone, `tests/parcours.js`,
  README, seconde famille (Benali-Rousseau, mode Libre).

## Notes pour qui reprend

- Le récit de `js/data.js` et `tests/attendus.js` ont été extraits du § 7 du
  dossier de réalisation par script : ne pas les retoucher à la main sans
  retoucher le dossier.
- `node --test tests/` charge `tests/index.js` (Node 22 traite un dossier
  passé à `--test` comme un module) ; le test de parcours se lance à part.
