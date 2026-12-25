# Option 3 — Le Conseil : état d'avancement

Tenu à jour au fil du travail. Si le travail est interrompu, reprendre ici.

## Jalons

- [x] 1. Moteur et données — `js/engine.js`, `js/data.js`, `tests/engine.test.js` : `node --test tests/` → 20 tests, 20 réussis
- [ ] 2. Ossature de l'interface — `index.html`, navigation, régie, Récit, Libre (en cours)
- [ ] 3. Les écrans, puis le conseil guidé
- [ ] 4. Les étapes d'effacement et les états de saut
- [ ] 5. Finition visuelle, test de parcours, README

## Journal

- Dossier lu en entier (sections 1 à 11) ainsi que les sections 1, 2, 3, 5 et 12 du document de l'option.
- Jalon 1 : le moteur rejoue les 35 pas du Récit ; les états attendus du dossier (3.2, 7.2, 8, 11.1) sont tous retrouvés, sans correction du dossier. Seul refus du Récit : le pas 11 (« Une encoche, c'est quand c'est fait. »).
- Pour reprendre : `js/engine.js` expose `FQ3Engine` (`appliquer`, `rejouer`, `etatAuPas(n)`, `etatDuPasAvant(n, type)` et toutes les lectures) ; `js/data.js` expose `FQ3Data` (catalogues, `RECIT`, `CHRONIQUE`, `SAUTS`, `PAS_INITIAL`).
