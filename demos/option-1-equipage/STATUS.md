# Démonstrateur option 1 — L'Équipage : avancement

Liste de contrôle des cinq jalons. Tenue à jour à chaque étape : si le
travail est interrompu, reprendre à la première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `js/geo.js`, `tests/engine.test.js`)
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [x] 3. Les sept écrans et le Carré guidé
- [x] 4. Étapes d'effacement et états de saut
- [ ] 5. Finition visuelle, test de parcours, README

## État

Jalons 1 à 4 terminés. `node --test tests/` passe (27 tests) ; `node tests/parcours.js`
passe aux deux formats (Récit de 1 à 34, sept écrans à six moments, une journée
en mode Libre, carré guidé, gestes moins courants — pavillon, permission,
escale, « à reprendre », mouillage, verdict du soir de l'étape 3, voile de
l'étape 4, désarmement —, Le Poulpe, « Aller à… », régie). Un essai systématique
de tous les boutons (6 252 gestes, 13 pas, chaque marin) n'a levé ni exception
ni texte « undefined ». Rien n'a été corrigé dans le dossier.

Étapes d'effacement revues sur captures : étape 2 (postes lus, cotés au carré),
étape 3 (verdict du soir, quart lu), étape 4 (affiche, voile en semaine,
cartons), étape 5 (sans instruments, escale de la semaine à l'estime),
étape 6 (page de garde, rail réduit).

Reste : la dernière passe visuelle sur captures (jalon 5).
