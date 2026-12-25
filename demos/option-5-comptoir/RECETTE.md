# Option 5 — Le Comptoir : recette indépendante

Recette du 25 décembre 2026, par un agent qui n'a pas construit le
démonstrateur. Elle a été interrompue deux fois par une limite d'usage et
conclue court : la liste de ce qui n'a **pas** été vérifié est plus bas,
sans fard.

## Ce qui a été vérifié

- **Les deux séries de tests fournies**, avant et après corrections.
- **Le mode Récit, pas à pas, de 1 à 33**, à la tablette (1180 × 820) et au
  téléphone (390 × 844), par un script Playwright écrit pour la recette : à
  chaque pas, écran affiché, date de la régie et légende comparés au
  scénario du dossier (§ 7) ; recherche de « undefined », « NaN », « null »,
  « [object » ; recherche de débordement horizontal ; aucune erreur de
  console. Les 33 légendes sont fidèles au dossier.
- **Captures réellement regardées** : pas 1, 3, 4, 16 et 33 à la tablette ;
  pas 1 et 3 au téléphone ; mode Libre au téléphone ; l'Ardoise des Morel.
- **La régie** aux largeurs 1180, 390, 360 et 320 px : Récit, Libre,
  confirmation de réinitialisation, menu « Aller à… », repli.
- **Le contrat**, par recherche dans le code : aucun `alert(`, `confirm(`,
  `prompt(`, `window.print`, `window.open`, `fetch(`, `import`, module ES ;
  aucune URL externe hors Google Fonts ; les trois accès à `localStorage`
  sont sous `try/catch` ; `<!DOCTYPE html>`, `<title>` puis
  `<meta name="claude:search">`.
- **La décision A47** (jour blanc), jugée sur le texte de l'option (S3) et le
  code du moteur.

## Défauts trouvés

| # | Gravité | Défaut | État |
|---|---|---|---|
| 1 | gêne | Téléphone : la régie défilait horizontalement ; « Aller à… », « Réinitialiser », « Jour suivant », « Semaine suivante » et le bouton de repli étaient hors de l'écran. | corrigé : deux lignes, libellés entiers, aucun défilement (mesuré à 390, 360 et 320 px ; cibles de 44 px) |
| 2 | gêne | Téléphone : le rail ne montrait que cinq des sept écrans ; Journal et Escalier demandaient de défiler. | corrigé : les sept entrées tiennent dans la largeur |
| 3 | gêne | Premier regard : rien ne disait qui est cette famille ni quoi toucher. | corrigé : au pas 1, une ligne d'accueil sous la légende (la famille, « Suivant ▶ », « Libre ») |
| 4 | gêne | Téléphone, mode Libre : la légende générale était encombrante. | corrigé : légende compacte (66 px au lieu de 118), toujours refermable |
| 5 | gêne | Un guillemet fermant pouvait se retrouver seul en début de ligne. | corrigé : espaces insécables autour des guillemets et avant « : ; ? ! » dans tout le texte affiché |
| 6 | trompe | La « validation à deux » après trois corrections s'inscrit au Journal comme une règle en vigueur, alors que le moteur ne l'applique pas. | corrigé : l'inscription porte « inscrite seulement : simulé dans ce démonstrateur » |
| 7 | trompe (dossier) | Écart entre le code et la décision A47 : le dossier comptait comme « blanc » tout jour sans geste ; le moteur exige qu'il y ait eu quelque chose à toucher. | tranché en faveur du code, dossier aligné (voir ci-dessous) |

Aucun défaut qui casse (erreur, écran vide, chiffre faux, geste sans effet)
n'a été trouvé dans ce qui a été vérifié.

### Décision A47 — le « jour blanc »

Le Rattrapage existe pour que « les enfants ne paient pas l'absence des
adultes » (option, S3). À partir d'avril, les lignes ne se saisissent plus
et presque toutes les routines se déclarent le dimanche : une tablette que
personne ne touche du lundi au samedi est alors l'effet voulu du plan
d'effacement, pas une absence. Compter ces jours comme blancs aurait ouvert
le Rattrapage chaque semaine ordinaire. L'écart du constructeur est donc
fidèle à l'esprit de l'option. **Le code est gardé tel quel ; la décision
A47 et la ligne `JOUR_SUIVANT` du § 4.3 du dossier
(`docs/conception/realisation/option-5-dossier.md`) ont été précisées.** Le
document de l'option n'a pas été modifié : S3 reste juste.

## Résultat final des tests

- `node --test tests/` : **41 tests sur 41**.
- `node tests/parcours.js` : **462 vérifications réussies, aucune erreur de
  console** (tablette, téléphone, sans mémoire locale).

## Ce qui reste imparfait, et ce qui n'a pas été vérifié

**Non vérifié par cette recette** (seuls les tests du constructeur le
couvrent) :

- le mode Libre geste par geste : je n'ai pas agi moi-même à la place de
  chaque membre, ni provoqué chaque plafond et chaque refus ;
- le Marché guidé joué à la main de bout en bout, l'avance de plusieurs
  semaines, les dialogues (Trêve, levée, correction, Rattrapage, nouvelle
  routine) ;
- les critères d'acceptation 13 à 33 un par un, à la main ;
- le retour en arrière pas à pas, la page sans `localStorage` ;
- les captures des pas 2, 5 à 15, 17 à 32 ont été prises mais pas toutes
  regardées ;
- les étiquettes « simulé dans ce démonstrateur » élément par élément, et
  l'absence d'émoji ;
- le rendu avec les polices Google (le réseau d'ici ne les sert pas) : seul
  le repli (Georgia et police système) a été vu, et il est soigné.

**Imparfait, connu :**

- Au téléphone, la régie fait 100 px de haut (deux lignes) au lieu des
  56 px du contrat ; avec le rail et la légende, le bas de l'écran est
  chargé. La légende et la régie se referment d'une touche. Au pas 1, la
  légende et sa ligne d'accueil occupent environ 200 px.
- Le droit D08 (gérer seul ses Minutes) figure au catalogue mais n'est
  jamais attribué ni appliqué.
- Les Morel : un seul état (dimanche 31 janvier 2027), sans Récit ; leurs
  lignes sont « sans titulaire cette semaine », chacune avec son bouton
  « Fait ». L'écran est lisible et rien n'y est cassé ; il n'a pas été
  développé davantage.
- Les états de saut reprennent le cumul des rappels à la date du saut : non
  vérifié.
- En avançant de plusieurs semaines sans rien toucher, les Marchés manqués
  s'accumulent sans autre effet que le bandeau.
- Sous 350 px de large, le contenu du produit déborde légèrement (hors
  cible : le contrat vise 390 px).

## La visite en cinq minutes

1. À l'ouverture (pas 1) : lire la ligne d'accueil, puis **Suivant ▶**
   jusqu'au **pas 3** — l'Ardoise du lundi, une colonne par personne, une
   seule bourse visible : celle du cachet choisi.
2. **Pas 4** : le Comptoir d'Emma — 3 galets au bocal, un bon « histoire du
   soir » à remettre.
3. **Pas 9** : le sablier de Jules — « 25 de trop : demain, il t'en reste
   35 ».
4. **Pas 15 et 16** : le Marché du dimanche — le relevé de Karim commence
   par « Ce que je n'ai pas tenu » ; la Grande Caisse annonce 82 briques
   pour un objectif de 78.
5. **Pas 18**, puis **Escalier** dans le rail : le Dos de Karim redescend
   d'une marche — « Ta bourse ne bouge pas. » La règle vaut pour un adulte.
6. **Pas 24** : le Journal, « Rappels donnés » — 9, 6, 0.
7. **Aller à… → Mois 3**, puis **pas 27** : le premier acquis, son tampon
   et son droit ; **pas 28** : plus de bouton « Fait » sur les lignes.
8. **Aller à… → Mois 12** : « Ce qui reste » — cinq règles de maison, les
   droits acquis et leur date, plus aucun compteur.
9. **Aller à… → Samedi 9**, mode **Libre**, cachet d'Ilyès, Comptoir,
   « Étal personnel » : échanger la partie de console (la bourse passe de
   32 à 12). Puis cachet d'Emma et une ligne d'Ilyès sur l'Ardoise : le
   comptoir refuse, et dit pourquoi.
10. Toujours en Libre : **Jour suivant**, écran **Marché**, « Ouvrir le
    Marché », et le jouer jusqu'à la clôture.
