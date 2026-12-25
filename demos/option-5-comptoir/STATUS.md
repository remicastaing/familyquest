# Option 5 — Le Comptoir : avancement du démonstrateur

Mis à jour à chaque jalon. Si le travail est interrompu, reprendre à la
première case non cochée.

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `tests/engine.test.js`) — fait : 41 tests, les 33 pas du récit rejoués, tous les états attendus du dossier retrouvés
- [x] 2. Ossature de l'interface (navigation, régie, Récit, Libre, réinitialisation, sauvegarde) — fait : `index.html`, `css/`, `js/ui.js` ; les 33 pas s'affichent sans erreur aux deux formats
- [x] 3. Les écrans, puis le Marché guidé — fait : six écrans, Marché en sept temps jouable en mode Libre, refus expliqués ; `node tests/parcours.js` passe (440 vérifications)
- [x] 4. Étapes d'effacement et états de saut (mois 1, 3, 6, 12) — fait : pas 25 à 33 vérifiés à l'écran ; en mode Libre, un Marché complet rejoué depuis chaque état de saut, et la fermeture (prolongations, relevé de clôture) depuis le pas 32
- [x] 5. Finition visuelle, test de parcours, README — fait : captures relues aux deux formats (1180 × 820 et 390 × 844), `node tests/parcours.js` passe (462 vérifications), README écrit
- [x] (priorité 2) Les Morel en mode Libre — fait : état préchargé du dimanche 31 janvier 2027 (« Aller à… → Chez les Morel »), critère 33 vérifié par le parcours

## Journal

- Démarrage : dossier lu en entier ; structure créée.
- Jalon 1 : `node --test tests/` passe (41 tests). Une correction au dossier : rôles de la semaine du 27 décembre 2027 (Ilyès caissier, non Emma). Chaque pas du récit a des `evenements` (jusqu'à l'instant montré) et parfois des `apres` (fin du Marché, joués en quittant le pas) : l'état attendu du dossier est celui d'après `apres`.
- Jalon 2 : interface en place. Fichiers : `js/ui.js` (cadre, régie, Récit, émission d'événements, mémoire), `js/ecrans.js` (six écrans), `js/marche.js` (Marché en sept temps), `js/dialogues.js`, `js/icones.js` (SVG), `css/comptoir.css`, `css/regie.css`. Reste : relecture visuelle par captures, `tests/parcours.js`, README.
- Jalon 3 : `tests/parcours.js` écrit (critères 13 à 33 du dossier, tablette, téléphone, sans mémoire locale) et vert. Reste : éprouver les dialogues un à un (Trêve, levée, correction, rattrapage, nouvelle routine, allègement), relecture visuelle, README.
- Jalon 4 : dialogues éprouvés un à un (sablier, Trêve, levée, à voir dimanche, résumé, relais, correction, sommeil, rattrapage, nouvelle routine, allègement, sortie de l'étal, fermeture). Décision moteur : un « jour blanc » suppose qu'il y avait quelque chose à toucher (sinon, à partir d'avril, chaque semaine ordinaire ouvrait le Rattrapage). Reste : finition visuelle, README.
- Jalon 5 : finition (régie et dialogues qui s'arrêtent au-dessus de la légende, pourcentages, escalier), parcours étendu (Trêve, levées, correction, fermeture en mode Libre), README. Les deux suites passent : `node --test tests/` (41) et `node tests/parcours.js` (462 vérifications).
