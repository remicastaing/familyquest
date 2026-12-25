# Démonstrateur option 1 — L'Équipage : avancement

Liste de contrôle des cinq jalons. Tenue à jour à chaque étape : si le
travail est interrompu, reprendre à la première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `js/geo.js`, `tests/engine.test.js`)
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [x] 3. Les sept écrans et le Carré guidé
- [x] 4. Étapes d'effacement et états de saut
- [x] 5. Finition visuelle, test de parcours, README

## État

Les cinq jalons sont terminés. `node --test tests/` passe (28 tests) ; `node tests/parcours.js`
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

Finition : captures regardées aux deux formats (1180 × 820 et 390 × 844) à
plusieurs reprises ; corrigés en chemin le cartouche et la rose des cinq cartes,
les étiquettes qui se chevauchaient, la frise du Carré, la page de garde, le
poste de l'étape 5, la trêve (qui laisse voir la régie), les dialogues hauts.

Fragile ou manquant : voir « Limites connues » dans `README.md`. Second lot :
Le Poulpe se charge depuis l'Armement, en mode Libre, et le parcours le joue.

## Recette indépendante (25 décembre 2026)

Faite : voir `RECETTE.md`. Dix-neuf défauts trouvés et corrigés (un état faux
du *Poulpe* dans le moteur, huit libellés ou écrans infidèles, dix gênes de
lisibilité ou de toucher) ; un cartouche d'accueil a été ajouté. Les deux
séries de tests passent après corrections. Le dossier n'a pas été modifié.
