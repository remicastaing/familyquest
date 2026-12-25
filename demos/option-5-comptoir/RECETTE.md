# Option 5 — Le Comptoir : recette indépendante

Recette du 25 décembre 2026, par un agent qui n'a pas construit le
démonstrateur. **En cours** : ce fichier est complété au fil des corrections.

## Ce qui a été vérifié

- Les deux séries de tests fournies, avant toute correction : `node --test
  tests/` (41 sur 41) et `node tests/parcours.js` (462 vérifications, aucune
  erreur de console).
- Le mode Récit, pas à pas, de 1 à 33, à la tablette (1180 × 820) et au
  téléphone (390 × 844), captures relues : écran affiché, légende, date de la
  régie, absence de « undefined », « NaN », « null », de débordement
  horizontal.

## Défauts trouvés

| # | Gravité | Défaut | État |
|---|---|---|---|
| 1 | gêne | Téléphone : la régie défilait horizontalement ; « Aller à… », « Réinitialiser » et le bouton de repli étaient hors de l'écran. | corrigé : deux lignes, libellés entiers, aucun défilement (vérifié à 390, 360 et 320 px) |
| 2 | gêne | Téléphone : le rail n'affichait que cinq des sept écrans, les autres en défilant. | corrigé : les sept entrées tiennent dans la largeur |
| 3 | gêne | Légendes : un guillemet fermant « » » pouvait se retrouver seul en début de ligne. | corrigé : espaces insécables autour des guillemets et de la ponctuation haute |
| 4 | gêne | Premier regard : rien ne disait qui est cette famille ni quoi toucher. | corrigé : au pas 1, une ligne d'accueil sous la légende |
| 5 | gêne | Téléphone, mode Libre : la légende générale prenait trop de place. | corrigé : légende compacte en mode Libre |

## Résultat des tests

À compléter en fin de recette.
