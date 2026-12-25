# Option 3 — Le Conseil : état d'avancement

Tenu à jour au fil du travail. Si le travail est interrompu, reprendre ici.

## Jalons

- [x] 1. Moteur et données — `js/engine.js`, `js/data.js`, `tests/engine.test.js`, `tests/rendu.test.js` : `node --test tests/` → 21 tests, 21 réussis
- [x] 2. Ossature de l'interface — `index.html`, navigation, régie, Récit, Libre, réinitialisation, sauvegarde facultative
- [x] 3. Les écrans, puis le conseil guidé — `node tests/parcours.js` joue le Récit, les sauts, puis un conseil ordinaire et un conseil minimal en Libre, aux deux formats (première passe : à finir visuellement)
- [x] 4. Les étapes d'effacement et les états de saut — mois 1, 3, 6, 12, plus « Mois 7 (cahier) » ; le parcours tient un conseil en tablette retournée (dictée) et un conseil au cahier (photo simulée)
- [x] 5. Finition visuelle, test de parcours, README — `node --test tests/` → 21 réussis ; `node tests/parcours.js` → réussi aux deux formats (1180 × 820 et 390 × 844)

## Journal

- Dossier lu en entier (sections 1 à 11) ainsi que les sections 1, 2, 3, 5 et 12 du document de l'option.
- Jalon 1 : le moteur rejoue les 35 pas du Récit ; les états attendus du dossier (3.2, 7.2, 8, 11.1) sont tous retrouvés, sans correction du dossier. Seul refus du Récit : le pas 11 (« Une encoche, c'est quand c'est fait. »).
- Pour reprendre : `js/engine.js` expose `FQ3Engine` (`appliquer`, `rejouer`, `etatAuPas(n)`, `etatDuPasAvant(n, type)` et toutes les lectures) ; `js/data.js` expose `FQ3Data` (catalogues, `RECIT`, `CHRONIQUE`, `SAUTS`, `PAS_INITIAL`).
- Jalons 2 et 3 : `js/icons.js` (dessins SVG), `js/app.js` (état, régie, Récit/Libre, sauvegarde), `js/ecrans.js` (Table, Ma page, Boîte, Pause), `js/registres.js` (Charte, Grand Livre, coin des adultes), `js/conseil.js` (antichambre et mode guidé, tous formats), `css/style.css` (jour), `css/conseil.css` (nuit), `css/regie.css`. Reste : vérifier chaque étape d'effacement à l'œil, finir le visuel, écrire le README.
- Jalons 4 et 5 : captures relues aux deux formats (Table, conseil guidé, Grand Livre, antichambre, étapes d'effacement, téléphone). Limites franches dans le README. Aucune correction du dossier ni du document de l'option.
