# Recette indépendante — option 2, Le Monde commun

Date : 25 décembre 2026. Recette menée par un agent qui n'a pas construit le
démonstrateur, au navigateur piloté (Playwright, `file://`), aux formats
tablette 1180 × 820 et téléphone 390 × 844 (plus un contrôle à 360 × 740),
captures relues une à une.

*(Document en cours : complété au fil de la recette.)*

## Défauts trouvés

| # | Gravité | Défaut | État |
|---|---|---|---|
| 1 | Casse | Téléphone : à partir du pas 10 (« 10 / 30 » plus large que « 9 / 30 »), le bouton **Réinitialiser** passait sur une troisième ligne, hors de la régie : invisible et inatteignable. | Corrigé (`css/regie.css`) ; tient aussi à 360 px. |
| 2 | Trompe | Pas 8 : l'empreinte de Malo, sujet de la légende, était dessinée **sous** le compteur de braises : invisible à l'écran. | Corrigé (`js/carte.js` : les empreintes commencent plus loin sur le sentier). |
| 3 | Gêne | Téléphone, pas 4 : la Cueillette plein écran recouvrait le haut de la légende et la barre d'onglets. | Corrigé : les panneaux fixes s'arrêtent au-dessus de la légende (`--legende`). |
| 4 | Gêne | Téléphone : la phrase de la Vallée s'écrivait sur une colonne étroite à côté de la date. | Corrigé : la phrase prend toute la largeur, la date passe dessous. |
| 5 | Gêne | Premier regard : la page s'ouvre sur l'Atelier, sans un mot sur ce que c'est ni sur quoi toucher. | Corrigé : une phrase d'accueil dans la légende du pas 1. |
| 6 | Gêne | Téléphone : le sablier, dernier outil de la barre d'onglets, était coupé au bord. | Corrigé (barre resserrée). |
