# Option 4 — Le Compagnonnage : avancement du démonstrateur

Spécification : `docs/conception/realisation/option-4-dossier.md`.
Brief : cinq jalons, un enregistrement git par jalon.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `tests/engine.test.js`) — fait : 29 tests passent, les 35 pas du récit sont conformes au dossier
- [ ] 2. Ossature de l'interface (coque, navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [ ] 3. Écrans (Maison, Carnet, Carte, Trousseau, Livre d'or, feuilles) et Établi guidé
- [ ] 4. Étapes d'effacement et états de saut (mois 1, 3, 6, 12 ; sommeil)
- [ ] 5. Finition visuelle, test de parcours (`tests/parcours.js`), README
- [ ] (dernier lot) Les Lefèvre en mode Libre

## État courant

Jalon 1 terminé (moteur, données, tests). Jalon 2 à commencer : `index.html`, coque, régie.

Correction apportée au dossier : la clé `remis` du correctif de `saut` (employée au pas 21) manquait au tableau du § 4.11.

## Pour reprendre

- Le moteur de référence de l'audit (Python, hors dépôt) a servi de modèle au
  moteur JavaScript ; le dossier fait foi.
- `tests/attendus.js` est tiré de la section 7 du dossier (états attendus).
