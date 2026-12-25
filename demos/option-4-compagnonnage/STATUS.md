# Option 4 — Le Compagnonnage : état du démonstrateur

Dernière mise à jour : jalon 5 terminé.

## Jalons

- [x] 1. Moteur et données (`js/engine.js`, `js/data.js`, `tests/engine.test.js`) — 29 tests, les 35 pas du récit conformes au dossier, chaîne pour chaîne.
- [x] 2. Ossature (`index.html`, coque, cinq onglets, régie du contrat commun, mode Récit branché sur le moteur, mode Libre, réinitialisation, sauvegarde facultative).
- [x] 3. Écrans : Maison (Charpente, tableau des plaques), Mon carnet, Carte (métiers et postes), Trousseau, Livre d'or, feuilles (geste, « Qui t'a montré ? », demande, attestation, plaque, plis, merci, incident), Établi guidé en cinq temps.
- [x] 4. Étapes d'effacement 0 à 4 et états de saut (mois 1, 3, 6, 12), page de sommeil, Livre de la maison.
- [x] 5. Finition visuelle vérifiée sur captures (390 × 844 et 1180 × 820), `tests/parcours.js`, `README.md`.
- [x] Dernier lot : les Lefèvre en mode Libre (depuis « Réinitialiser »).

## Vérifications, à la dernière exécution

- `node --test tests/` : 29 tests, 29 réussis.
- `node tests/parcours.js` : 4466 vérifications, aucun échec, dans les deux formats.
- Recette indépendante faite : voir `RECETTE.md` (8 défauts corrigés, 6 mineurs laissés).

## Pour reprendre

Tout est enregistré et poussé. Ce qui resterait à faire est listé dans
`README.md`, section « Limites connues ». La recette indépendante
(`RECETTE.md`) n'est pas de mon ressort.

## Corrections apportées au dossier de réalisation

- § 5.3 et critère 26 (recette) : formule de l'étape 2 alignée sur D51, « Les quarts ne se saisissent plus qu'à l'Établi. »
- § 4.11 : la clé `remis` du correctif de `saut` (employée au pas 21) manquait au tableau ; ligne ajoutée.
