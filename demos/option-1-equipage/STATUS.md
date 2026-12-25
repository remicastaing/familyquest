# Démonstrateur option 1 — L'Équipage : avancement

Liste de contrôle des cinq jalons. Tenue à jour à chaque étape : si le
travail est interrompu, reprendre à la première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `js/geo.js`, `tests/engine.test.js`)
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [x] 3. Les sept écrans et le Carré guidé
- [ ] 4. Étapes d'effacement et états de saut
- [ ] 5. Finition visuelle, test de parcours, README

## État

Jalons 1 à 3 terminés. `node --test tests/` passe (27 tests) ; `node tests/parcours.js`
passe aux deux formats (Récit de 1 à 34, sept écrans à six moments, une journée
en mode Libre, carré guidé, gestes moins courants, Le Poulpe, régie). Un essai
systématique de tous les boutons (6 252 gestes, 13 pas, chaque marin) n'a levé
ni exception ni texte « undefined ». Rien n'a été corrigé dans le dossier.

Restent : la revue des étapes d'effacement et des états de saut (jalon 4), la
dernière passe visuelle sur captures (jalon 5).
