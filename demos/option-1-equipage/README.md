# Démonstrateur — option 1, L'Équipage

Une famille, un voilier, une carte marine. Chacun tient son poste, les manœuvres
font avancer le bateau de tous, et le dimanche on se retrouve au carré. Ce
dossier contient le démonstrateur cliquable de cette option : la famille Morel
à bord du *Narval*, de la mise à l'eau (dimanche 3 janvier 2027) au désarmement
(décembre), en trente-quatre pas racontés ou en jeu libre.

Spécification : `docs/conception/realisation/option-1-dossier.md` (elle prévaut).
Contrat commun aux cinq démonstrateurs : `demos/README.md`.

## Ouvrir

Double-cliquer sur `index.html`. Rien à installer, rien à construire : des
fichiers HTML, CSS et JavaScript écrits à la main, lisibles tels quels. La page
fonctionne hors ligne ; seule la feuille de polices (Source Serif 4 et IBM Plex
Mono, Google Fonts) demande le réseau, et des polices du système prennent le
relais sans elle.

Format de référence : tablette en paysage (1180 × 820). La page reste utilisable
sur un téléphone en portrait (390 × 844) : le rail devient une bande d'onglets,
chaque écran passe sur une colonne.

## La visite en dix gestes

À l'ouverture, un cartouche dit en trois phrases ce qu'est la page et quoi
toucher ; il se referme au premier geste. `RECETTE.md` donne une visite plus
courte, en cinq minutes.

1. **Suivant ▶**, dans la régie en bas : le Récit avance d'un pas. La légende,
   juste au-dessus, dit ce qui se passe ; l'écran utile s'affiche tout seul.
   Aller jusqu'au pas 4 : le bateau a quitté Saint-Malo.
2. Pas 6 à 13, **Le Pont** : le chiffre des milles, la réglette, les fanaux qui
   s'allument, la carte Météo, la brèche rouge du jeudi et sa réparation du
   vendredi.
3. Pas 15 : Sacha lance « Tous sur le pont », Hugo passe l'aspirateur sans rien
   dire — 210 milles, Ouessant est en vue. Le bouton magenta « L'escale a eu
   lieu » est le seul moyen de la franchir.
4. Pas 17 à 20 : **Le Carré** du dimanche, en six temps guidés (la position,
   les mercis, « à voir », les manœuvres de fond, l'escale à venir, la passation
   du sifflet).
5. Passer en **Libre** (sélecteur de la régie). Toucher un portrait, en haut à
   droite, pour agir à sa place, puis ouvrir **Mon poste** : tenir un bloc,
   déclarer une manœuvre, lancer un pouvoir (il ne sert jamais son seul
   porteur), prendre ou offrir une permission.
6. **Manœuvres** : prendre une manœuvre du jour à sa taille ; toucher celle
   d'un autre pour lire le refus du moteur, dans les mots de l'option. Le lien
   « Pourquoi ce n'est pas pareil ? » ouvre les deux cartes de marin côte à côte.
7. **Livre de bord** : écrire un merci (le premier du jour allume le fanal),
   signaler une brèche, puis « Point du soir » : le Bosco lit les lignes à voix
   haute et clôt la journée.
8. **Jour suivant** et **Semaine suivante**, dans la régie : le temps passe,
   le pavillon gris se recharge, le Bosco change, la carte Météo se retire.
   **◀ Défaire** annule le dernier geste.
9. **Récit**, puis **Aller à… → Mois 3, Mois 6, Mois 12** : les étapes d'effacement. À six
   mois la tablette dort en semaine ; à douze mois il n'y a plus ni milles ni
   Souffle (« navigation sans instruments »), puis *Le Narval* est désarmé : il
   reste le Livre de bord, la Carte en souvenir et une page de garde.
10. **La Carte** : les cinq traversées, les croix du dimanche (touchez-en une),
    les escales tenues. **L'Armement** (porte adulte) : présences de la semaine,
    tableau des manœuvres, paquet Météo, étapes d'effacement, et l'autre
    équipage — Élodie et Tom à bord du *Poulpe*.

« Réinitialiser » ramène au pas 1.

## Ce qui est réel

- **Le moteur de règles** (`js/engine.js`) : état + événement → nouvel état, sans
  effet de bord. Tout geste de l'interface émet un événement ; le Récit rejoue
  les événements du scénario par le même moteur. Les plafonds et les refus
  (Souffle à 10, manœuvre réservée, sous la taille, un pavillon par semaine,
  pouvoir qui se servirait soi-même, mouillage, à la cape à trois brèches…)
  viennent du moteur et s'affichent dans la page.
- **Les données** (`js/data.js`) : les Morel et les Garnier, vingt manœuvres,
  dix pouvoirs, douze cartes Météo, dix escales, cinq routes, le Règlement de
  bord, les six étapes d'effacement, les 34 pas du Récit.
- **La carte** (`js/carte.js`, `js/geo.js`) : dessinée en SVG à partir de
  coordonnées ; le bateau est placé d'après les milles (chaque tronçon vaut une
  étape, quelle que soit sa longueur dessinée) et glisse en 600 ms.
- **Les minuteurs** du carré et de la trêve sont réels (bouton « Passer »).

## Ce qui est simulé

Chaque élément simulé porte la mention « simulé dans ce démonstrateur ».

| Élément | Dans le démonstrateur |
|---|---|
| Dictée (merci, « j'ai vu que… alors j'ai… ») | le bouton « Dicter » écrit une phrase d'exemple ; aucun accès au micro |
| Tableau de liège | un dessin, dans l'Armement ; rien n'est photographié |
| Livre de bord imprimé | un aperçu en page ; aucune impression, aucun téléchargement |
| Cartons de pouvoir (étape 4) | dessinés ; les pouvoirs se lancent « sur parole » |
| Notifications | il n'y en a pas, et l'Armement le dit |
| Sablier de console | une seconde vaut une minute |
| Le temps | la date de la régie ; « Jour suivant » et « Semaine suivante » |
| Sauvegarde | facultative, dans `localStorage` sous `try/catch` ; sans elle tout fonctionne |
| Porte adulte de l'Armement | un simple bouton, sans code |

Les états des mois 1, 3, 6 et 12 (pas 21 à 34) sont des **états de saut** : le
dossier les donne tels quels (valeurs marquées « (dossier) »), le moteur les
charge puis applique les événements du pas. Ils ne résultent pas d'une
simulation jour par jour des semaines intermédiaires.

## Fichiers

```
index.html
css/style.css      la carte marine et le livre de bord (dossier, section 6)
css/regie.css      la régie du contrat commun et la légende
js/geo.js          côtes, sondes, noms : les deux fonds de carte
js/data.js         catalogues, familles, récit
js/engine.js       le moteur de règles (global FQ, et module.exports)
js/icones.js       pictogrammes au trait, médaillons à pavillon
js/carte.js        dessin de la carte et du bateau
js/ecrans-1.js     Pont, Mon poste, Manœuvres, page de garde
js/ecrans-2.js     Livre de bord, Carré, Carte, Armement
js/dialogues.js    les fenêtres de saisie, dans la page
js/app.js          état d'interface, régie, Récit et Libre, gestes
tests/engine.test.js   node --test tests/
tests/parcours.js      node tests/parcours.js
```

## Tests

- `node --test tests/` — 28 tests du moteur : les 34 pas du Récit et leurs états
  attendus, le tableau de contrôle de la semaine 1 (45, 25, 40, 30, 40, 45, 30),
  les critères d'acceptation 1 à 12 du dossier, les dix pouvoirs, les états de
  saut, *Le Poulpe*.
- `node tests/parcours.js` — Playwright, en `file://`, aux deux formats : joue
  le Récit du pas 1 au pas 34 (bon écran, légende, ni « undefined » ni « NaN »,
  pas de débordement horizontal), ouvre les sept écrans à six moments, joue une
  journée en mode Libre (bloc, manœuvre, refus, pouvoir, merci, brèche, point du
  soir, trêve, jour et semaine suivants, défaire, rechargement), un carré guidé
  entier, une série de gestes moins courants (pavillon gris, permission,
  escale, à reprendre, mouillage, verdict du soir, désarmement, *Le Poulpe*),
  puis la régie. Il échoue à la moindre erreur de console ou exception de page.
  Seule tolérance : l'échec de chargement de la feuille Google Fonts quand la
  machine n'a pas de réseau. Compter trois à quatre minutes. Les captures vont
  dans `tests/captures/` (hors git) ; `--sans-captures` les évite.

## Décisions prises en construisant

Le dossier a été suivi ; aucune contradiction n'a été trouvée entre le moteur
et les valeurs calculables du dossier, qui **n'a donc pas été corrigé**. Là où
il fallait trancher :

- **Pont** : la colonne de la carte fait environ 500 px (le dossier dit 62 %) —
  la carte est presque carrée et devait tenir à l'écran avec la réglette ; la
  réglette et le chiffre des milles sont en tête de la colonne de droite. Sur
  téléphone, la carte prend la largeur avec ses proportions.
- **Mon poste** montre toujours le marin qui agit (le portrait choisi) ; pas de
  vue « poste d'un autre » en lecture seule.
- **Récit et gestes** : en mode Récit, un geste qui émet un événement fait
  passer en mode Libre à partir du pas courant, et le dit. « Aller à… » en mode
  Libre charge l'état du pas choisi et reste en Libre. « ◀ Défaire » existe en
  mode Libre. La légende se rouvre à chaque pas.
- **Gestes du Bosco** (tirer la carte Météo, donner le signal, clore le point du
  soir) : le moteur ne vérifie pas tous ces auteurs ; l'interface les réserve au
  Bosco et dit quel portrait toucher.
- **Ajouts au moteur** par rapport à la liste du dossier : l'événement
  `regler_tableau` (cases du tableau des manœuvres, dans l'Armement) et quelques
  codes de refus supplémentaires, dont `ERR_FOND_TENU` (« C'est la manœuvre de
  fond de … : elle reste au tableau. »).
- **Carte** : les étiquettes s'écartent du bateau ; un nom d'île déjà porté par
  une escale n'est pas répété ; « mer Celtique » est écrit plus au large pour ne
  pas passer sous la route ; les croix du dimanche ne portent leur date que si
  la place est libre (les toucher donne le point de la semaine). Les fenêtres
  des traversées 2 à 5 sont cadrées sur leur route ; la 4 monte jusqu'à 24° N
  pour que Dakar et Mindelo ne touchent pas le cadre.
- **Étape 5** (sans instruments) : le Pont montre « l'escale de la semaine »,
  celle où l'estime place le bateau.
- **Désarmé** : le rail ne garde que le Livre de bord et la Carte ; le nom du
  bateau, dans le bandeau, ramène à la page de garde, qui donne un lien vers
  l'Armement.
- **Lever l'ancre** depuis le Pont se fait sans le rattrapage détaillé du
  dossier (le moteur l'accepte, l'interface ne le propose pas).
- **Second équipage** : *Le Poulpe* (Élodie et Tom) se charge depuis l'Armement,
  en mode Libre seulement ; il n'a pas de Récit.

## Limites connues

- Les pas 21 à 34 chargent des états de saut : entre deux sauts, le Livre de
  bord ne contient que les lignes que le dossier donne.
- En mode Libre, rien n'empêche de jouer des journées incohérentes (tout cocher
  pour tout le monde) : c'est un banc d'essai, pas une partie surveillée.
- Le rattrapage au lever de l'ancre, la remise du brevet d'officier et le choix
  d'un rôle vacant par le Bosco existent dans le moteur ; l'interface n'en
  montre que le chemin le plus simple.
- Les côtes sont stylisées à la main : reconnaissables, pas exactes.
- Sur téléphone, la régie tient sur deux lignes en mode Récit et sur trois en
  mode Libre ; c'est un outil de démonstration, pas une partie du produit.
- Aucune revue par des enfants ni par des parents : les textes sont ceux du
  dossier, pas encore éprouvés à voix haute.
