# Option 5 — Le Comptoir : avancement du démonstrateur

Mis à jour à chaque jalon. Si le travail est interrompu, reprendre à la
première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `tests/engine.test.js`) — fait : 41 tests, les 33 pas du récit rejoués, tous les états attendus du dossier retrouvés
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde) — fait : `index.html`, `css/`, `js/ui.js` ; les 33 pas s'affichent sans erreur aux deux formats
- [x] 3. Les écrans, puis le Marché guidé — fait : six écrans, Marché en sept temps jouable en mode Libre, refus expliqués ; `node tests/parcours.js` passe (440 vérifications)
- [ ] 4. Étapes d'effacement et états de saut (mois 1, 3, 6, 12)
- [ ] 5. Finition visuelle, test de parcours, README
- [ ] (priorité 2) Les Morel en mode Libre

## Journal

- Démarrage : dossier lu en entier ; structure créée.
- Jalon 1 : `node --test tests/` passe (41 tests). Une correction au dossier : rôles de la semaine du 27 décembre 2027 (Ilyès caissier, non Emma). Chaque pas du récit a des `evenements` (jusqu'à l'instant montré) et parfois des `apres` (fin du Marché, joués en quittant le pas) : l'état attendu du dossier est celui d'après `apres`.
- Jalon 2 : interface en place. Fichiers : `js/ui.js` (cadre, régie, Récit, émission d'événements, mémoire), `js/ecrans.js` (six écrans), `js/marche.js` (Marché en sept temps), `js/dialogues.js`, `js/icones.js` (SVG), `css/comptoir.css`, `css/regie.css`. Reste : relecture visuelle par captures, `tests/parcours.js`, README.
- Jalon 3 : `tests/parcours.js` écrit (critères 13 à 33 du dossier, tablette, téléphone, sans mémoire locale) et vert. Reste : éprouver les dialogues un à un (Trêve, levée, correction, rattrapage, nouvelle routine, allègement), relecture visuelle, README.
