# Démonstrateur option 1 — L'Équipage : avancement

Liste de contrôle des cinq jalons. Tenue à jour à chaque étape : si le
travail est interrompu, reprendre à la première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `js/geo.js`, `tests/engine.test.js`)
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [ ] 3. Les sept écrans et le Carré guidé
- [ ] 4. Étapes d'effacement et états de saut
- [ ] 5. Finition visuelle, test de parcours, README

## État

Jalons 1 et 2 terminés. `node --test tests/` passe (27 tests) ; `node tests/parcours.js`
passe (Récit de 1 à 34, sept écrans à six moments, une journée en mode Libre,
carré guidé, régie), en 1180 × 820 et en 390 × 844. Aucune contradiction trouvée
entre le moteur et le dossier : rien n'a été corrigé dans le dossier.

Les sept écrans, les dialogues et le Carré guidé sont écrits et s'affichent ;
restent à faire : la revue écran par écran (jalon 3), la revue des étapes
d'effacement et des états de saut (jalon 4), la finition visuelle sur captures
et le README (jalon 5).
