# Option 5 — Le Comptoir : avancement du démonstrateur

Mis à jour à chaque jalon. Si le travail est interrompu, reprendre à la
première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `tests/engine.test.js`) — fait : 41 tests, les 33 pas du récit rejoués, tous les états attendus du dossier retrouvés
- [ ] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde)
- [ ] 3. Les écrans, puis le Marché guidé
- [ ] 4. Étapes d'effacement et états de saut (mois 1, 3, 6, 12)
- [ ] 5. Finition visuelle, test de parcours, README
- [ ] (priorité 2) Les Morel en mode Libre

## Journal

- Démarrage : dossier lu en entier ; structure créée.
- Jalon 1 : `node --test tests/` passe (41 tests). Une correction au dossier : rôles de la semaine du 27 décembre 2027 (Ilyès caissier, non Emma). Chaque pas du récit a des `evenements` (jusqu'à l'instant montré) et parfois des `apres` (fin du Marché, joués en quittant le pas) : l'état attendu du dossier est celui d'après `apres`.
