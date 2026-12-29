# Démonstrateur — option 2, Le Monde commun

Une famille, une vallée dessinée. Chaque coup de main ajoute une bûche au tas
de tous ; quand le bois, les pierres et les braises sont là, on inaugure un
ouvrage, et chacun à son tour signe un morceau de la carte. Personne n'a de
score : la Vallée *constate*, elle ne félicite pas. Ce dossier contient le
démonstrateur cliquable de cette option : la famille Lefèvre (Zoé, six ans,
Malo, neuf ans, Léna, douze ans, Aurélie et David), de l'installation du
dimanche 10 janvier 2027 à la carte affichée dans le couloir, un an plus tard,
en trente pas racontés ou en jeu libre.

Spécification : `docs/conception/realisation/option-2-dossier.md` (elle
prévaut). Document d'option : `docs/conception/option-2-monde-commun.md`.
Contrat commun aux cinq démonstrateurs : `demos/README.md`.

## Ouvrir

Double-cliquer sur `index.html`. Rien à installer, rien à construire : des
fichiers HTML, CSS et JavaScript écrits à la main, sans dépendance. La page
fonctionne hors ligne ; seule la feuille de polices (Fraunces, Atkinson
Hyperlegible et Caveat, Google Fonts) demande le réseau, et des polices du
système prennent le relais sans elle.

Format de référence : tablette en paysage (1180 × 820). La page reste
utilisable sur un téléphone en portrait (390 × 844) : le rail devient une barre
d'onglets au-dessus de la régie, la carte défile de gauche à droite, la
Cueillette passe en plein écran, et la légende du Récit se tient à cinq lignes
(le bouton ▾ la déplie).

## La visite en dix gestes

1. **Suivant ▶**, dans la régie en bas : le Récit avance d'un pas. La légende,
   juste au-dessus, raconte (au pas 1, elle dit aussi en deux phrases ce qu'est
   le Monde commun) ; l'écran utile s'affiche tout seul. Au pas 2, la Vallée
   est vide : un pré sous la neige, une rivière, un Feu, des piquets.
2. Pas 3 à 14, **la Vallée** : le tas de bois monte, l'échafaudage de la ruche
   se remplit, la première empreinte se pose sur le sentier, la première fleur
   dans la Prairie. Au pas 4, « Tes bras sont pleins » : le plafond, dit avec
   les mots de l'option.
3. Pas 15 à 20 : **la Veillée** du dimanche, guidée, une pierre par temps — le
   Feu, on écoute, les fleurs, les accords (pouces levés), le chantier
   (inauguration, signatures, vote), les pousses, la carte de la semaine.
4. Toucher un visage puis un besoin du jour, ou l'inverse : dès le premier
   geste, le démonstrateur passe en **Libre** à partir de l'état affiché. Le
   panier ouvre la **Cueillette** (tout ce qui se fait dans une maison) ; à deux
   visages, la bûche de plus.
5. L'œil (**« J'ai vu que… »**), la fleur (**offrir**), le Feu sur la carte (un
   moment ensemble donne une braise), le tas de pierres (une réparation). La
   pousse à côté de chaque visage boit une goutte par jour.
6. **Le Carnet** (troisième bouton du rail) : la pousse, les arbres, les cairns
   et les douze savoir-faire d'un habitant — pointillé (pas encore), hachuré
   (avec quelqu'un), plein (tout seul). Toucher une tuile vide, « Je l'ai fait
   tout seul », puis toucher la carte pour **poser le cairn** où l'on veut.
7. **Le Chantier** : l'ouvrage en cours, les trois jauges, le tour de
   signature. Toucher un ouvrage bâti ouvre son cartel : qui a choisi quoi.
8. En Libre, **Jour suivant** jusqu'au dimanche, puis **la Veillée** : « Ouvrir
   la Veillée » ou « Veillée express ». Tout se joue : la récolte des coups de
   main oubliés, un accord non tenu deux semaines de suite à réécrire avant de
   clore, une égalité au vote que le Gardien tranche, un tour de signature
   gardé « pour plus tard ».
9. **Aller à… → Mois 1, Mois 3, Mois 6, Mois 12**, puis le dernier pas : les
   cinq grains de l'effacement. La brume après des jours sans saisie (pas 24,
   quatre tableaux), la brassée du jour, la tablette dans le tiroir et la
   seule question du dimanche, le dernier chantier « un vrai », et pour finir
   l'affiche : « La Vallée est sur le mur. »
10. **Le Journal** (une phrase par geste, « … » pour retirer une ligne) et
    **l'Album** (une page par saison, aperçu d'impression). **L'Atelier** :
    présences de la semaine, invité, pause, besoins du jour, Charte,
    fêtes, réglages, frise de l'effacement, tableau de liège à étiquettes — et
    l'autre famille, les Benali-Rousseau, en mode Libre.

Les deux outils en bas du rail : **l'oreille** (toucher n'importe quoi pour
l'entendre — le texte s'affiche à la place de la voix ; un appui long fait de
même) et **le sablier** (trente secondes pour ranger). **La lune** apparaît
quand le sentier est éclairé : la Vallée de nuit.

« Réinitialiser » ramène au pas 1.

## Ce qui est réel

- **Le moteur** (`js/engine.js`) : une fonction pure, `appliquer(état,
  événement)`. Toutes les règles du dossier y sont : valeurs des coups de main
  selon l'âge, plafond et bras pleins, bûche à plusieurs, journée à toutes
  mains, gouttes et pousses, braises et lanternes, réparations, premières fois
  et cairns, accords et réécriture, chantier, coûts, inauguration, tour de
  signature, vote, zones qui s'ouvrent, cartes de la semaine, brume, pause,
  présences, cinq grains. Un refus rend l'état intact et une clé ; l'interface
  le dit avec les mots de l'option.
- **Le Récit** n'est pas un film : chaque pas applique ses événements au même
  moteur, et le retour arrière rejoue tout depuis le premier jour. Les trente
  états attendus du dossier sont vérifiés un par un (`tests/engine.test.js`).
- **La carte** (`js/carte.js`, `js/dessins.js`) : un seul SVG dessiné par le
  code à partir de l'état — saisons, tas, Feu, échafaudage qui se remplit,
  douze ouvrages et leurs variantes signées, arbres au ruban de chacun,
  cairns, fleurs, empreintes, lanternes, animaux, zones qui s'ouvrent, brume,
  nuit. Rien n'est une image.
- **Tous les gestes** des écrans émettent un événement traité par le moteur.
- **La conservation** : la partie est gardée dans le navigateur
  (`localStorage`, clé `fq-monde-commun-v1`) quand il le permet ; sans lui,
  tout fonctionne, on repart simplement du pas 1.

## Ce qui est simulé (et étiqueté comme tel à l'écran)

- **La voix.** Pas de micro, pas de son : les mémos de « J'ai vu que… » et des
  fleurs se choisissent parmi trois phrases ou s'écrivent ; la lecture à voix
  haute des pictogrammes devient une bulle de texte.
- **Les marques des habitants** : dans l'application chacun dessine la sienne
  au doigt ; ici elles sont fournies.
- **L'impression** de l'Album et de l'affiche : un aperçu dans la page.
- **Le tableau de liège** à étiquettes : de faux codes, un bouton « scanner ».
- **Le chantier réel** du grain de la saison : quatre étapes cochées à la
  main, puis l'inauguration.
- **Le tirage** de la carte de la semaine : au hasard, dans l'interface (le
  moteur reçoit la carte tirée). **Les photos** de l'Album : un cadre vide.
- **Le temps** : la date est celle de la régie, jamais celle de l'appareil.

## Décisions prises en construisant

Le dossier fait foi ; voici ce qu'il ne tranchait pas, ou pas d'une seule voix.

- **Tableaux à l'intérieur d'un pas.** Les pas 13 et 24 montrent plusieurs
  écrans (la Vallée puis les présences ; la brume, la brume levée, la récolte,
  la décision du grain). La régie affiche toujours « n / 30 » ; de petits
  points dans la légende disent le tableau.
- **Récit → Libre.** Tout geste fait en Récit bascule en Libre à partir de
  l'état du pas affiché. « Précédent » et « Suivant » ne sont visibles qu'en
  Récit, « Jour suivant » et « Semaine suivante » qu'en Libre. « Semaine
  suivante » mène au lundi suivant.
- **La légende** est dans le flux, juste au-dessus de la régie : elle pousse le
  produit au lieu de le recouvrir. En Récit, un changement de grain s'y annonce
  sur une étiquette claire (« Un passage ») ; en Libre, sur une feuille.
- **La carte** est élargie (repère de −54 à 1254 sur 600) pour remplir la
  largeur d'une tablette ; les coordonnées du dossier sont inchangées.
- **Poser un cairn** : on touche la carte, puis « Le poser ici » (pas de
  glisser-déposer) ; « Plus tard » le laisse attendre près du Feu, où on le
  reprend en le touchant.
- **Les fleurs** portent la couleur du donneur, une forme de pétales par
  donneur, et un cœur à la couleur de celui qui reçoit ; la marque, trop fine à
  cette taille, se lit dans la bulle (les deux médaillons). Partout ailleurs,
  toute trace colorée est cernée et porte la marque.
- **« Avec quelqu'un »** ne propose que les habitants qui savent déjà le faire
  seuls : c'est ce qui permet au cairn suivant de dire « montré par ».
- **Au grain de la saison**, le rail garde l'Atelier et perd la Veillée (le
  dossier dit les deux à deux endroits) ; la page du mois s'écrit depuis
  l'Album. Une fois le chantier réel inauguré, le Chantier dit « Plus de
  chantier sur l'écran ».
- **Un ouvrage posé « autour du Feu »** se dessine juste derrière lui, pour que
  le Feu reste visible.
- **La Veillée relue.** Aux pas où la Veillée est déjà close, le même écran la
  rejoue en lecture seule (« relue, rien ne se saisit ici »).
- **Le moteur** tient quelques champs de plus que le dossier pour que
  l'interface n'invente rien : le déroulé de la Veillée en cours et de la
  précédente, la date d'ouverture du grand chantier, un événement `etape` pour
  le chantier réel.
- **Aucun total par personne**, affiché ou caché : le Journal donne le total
  du jour pour la Vallée, jamais par habitant ; le Carnet ne compte rien.

Aucune correction n'a été apportée au dossier ni au document d'option, ni en
construisant ni à la recette (`RECETTE.md`).

## Limites connues

- **Téléphone.** Tout est utilisable, mais serré : la régie tient sur deux
  lignes, la légende sur cinq (elle se déplie d'un ▾, se ferme d'une croix),
  les visages et la carte défilent de gauche à droite, la pose d'un emplacement
  à la Veillée demande de faire défiler. C'est un démonstrateur de tablette.
- **Clavier.** Tout bouton est atteignable et le focus est visible ; la pose
  libre d'un cairn sur la carte se fait au doigt ou à la souris (au clavier,
  « Plus tard » le laisse près du Feu).
- **Petites cibles sur la carte.** Les gestes (visages, besoins, Feu, tas de
  pierres, Chantier) font au moins 44 px sur tablette ; les traces que l'on
  écoute (fleurs, empreintes, cairns) ont une zone sensible d'au moins 24 px
  sur tablette, 18 px sur téléphone, où tout rétrécit de près de moitié et où
  la Cueillette offre les mêmes gestes en grand.
- **Les mois 2 à 12 du Récit** passent par des ellipses : des lots
  d'événements écrits d'avance qui amènent l'état exact du dossier. Entre deux
  ellipses, les journaux sont plausibles mais résumés ; le Journal y montre des
  semaines entières en une ligne.
- **La seconde famille** (Benali-Rousseau : Noé, Inès, Samia et Thomas ; six
  besoins du jour, la cabane à livres pour premier chantier) n'a pas de Récit :
  mode Libre seulement, depuis son premier jour. Le parcours y joue un coup de
  main et visite chaque écran ; les quatre scènes du § 9.11 du dossier sont
  vérifiées dans les tests du moteur, pas rejouées une à une à l'écran.
- **Un seul appareil, un seul état** : pas de comptes, pas de synchronisation.
- **La carte très pleine** (fin d'année, téléphone) devient dense : les rubans
  de noms peuvent se chevaucher autour du Feu.
- Les polices tracées à la main (Caveat) dépendent du réseau ; hors ligne, la
  police de repli est moins manuscrite.

## Passe design (skill ui-ux-pro-max)

Une passe de design seulement : ni règle, ni chiffre, ni texte du Récit n'a
changé (`js/engine.js` et `js/data.js` sont intacts). Captures avant et après
dans `tests/captures/` (hors dépôt), sous les noms `design-avant-<écran>-…` et
`design-apres-<écran>-…`, en tablette et en téléphone.

### Requêtes lancées, et ce qu'elles ont rendu

| Requête | Ce qu'elle a rendu d'utile |
|---|---|
| `"hand-drawn storybook nature family calm" --design-system` | Style « Minimalism & Swiss », palette bleu `#2563EB` sur gris ardoise, polices Kalam et Patrick Hand : rien à garder, sauf la liste de contrôle (survols de 150 à 300 ms, focus visible, `prefers-reduced-motion`, 375 px). |
| `"hand-drawn illustration storybook organic" --domain style` | « Anti-Polish / Raw » (papier, trait à la main, imperfection voulue) et « Organic Biophilic » (coins de 16 à 24 px, ombres douces, tons de terre) : confirment la direction existante, n'y ajoutent rien. |
| `"nature earthy organic calm" --domain color` | Palettes « suivi de plantes », « santé », « méditation » (vert `#15803D`, fonds blancs bleutés) : écartées. |
| `"storybook serif handwritten legible" --domain typography` | « Caveat, à employer avec parcimonie, pour les accents » : c'est l'emploi actuel (prénoms, noms d'ouvrages). Le couple Kalam et Patrick Hand est écarté. |
| `"icon navigation non-readers children" --domain ux` | Rien de propre aux non-lecteurs ; rappel : l'écran courant doit se voir dans la navigation autrement que par la couleur. |
| `"touch target size spacing" --domain ux` | 44 px au doigt, 8 px entre deux cibles, et le plancher du web (24 px, WCAG 2.2) pour ce qui ne peut pas grandir. |
| `"map dense markers small targets" --domain ux` | Regrouper les points (sans objet ici, chaque trace est une histoire) ; ne jamais coder une catégorie par la seule teinte (déjà la règle de l'option). |
| `"bottom banner collapsible mobile content priority" --domain ux` | « Tronquer avec une suite à déplier » (`line-clamp` et bouton) : retenu pour la légende au téléphone. |
| `"reduced motion easing duration" --domain ux` | Durées partagées plutôt qu'une valeur copiée partout ; décélérer à l'arrivée. |
| `"press feedback hover state" --domain ux` | Un état d'appui et un état de survol sur tout ce qui se touche ; rien d'important au seul survol. |
| `"heading line balance orphan" --domain ux` | `text-wrap: balance` sur les titres courts, avec une mesure bornée. |
| `"focus not obscured sticky" --domain ux` | Le focus ne doit pas passer sous un bandeau fixe : la légende reste dans le flux. |

### Retenu du skill, et où

- **Priorités 1 et 2 (accessibilité, toucher)** : contrastes recalculés ; focus
  visible sur fond sombre (Veillée) ; zones sensibles des traces de la carte
  élargies ; survol et appui sur chaque pièce touchable, sans rien déplacer
  autour (`css/produit.css`, bloc « Survol »).
- **Priorité 5 (mise en page)** : au téléphone, le contenu d'abord — légende
  tronquée à cinq lignes avec un bouton pour la déplier, régie de 100 px au
  lieu de 106 ; plus de débordement en tablette tenue debout (Carnet).
- **Priorités 6 et 7 (typographie, couleur, mouvement)** : une échelle de sept
  corps (14 · 16 · 18 · 20 · 22 · 26 · 30, et 38 pour le seul nom d'un cartel)
  à la place de dix-sept valeurs ;
  interligne du texte courant à 1,5 ; jetons de rôle (`--touche`, `--filet`,
  `--focus`, `--ombre-piece`) ; trois durées (`--d-appui` 110 ms, `--d-etat`
  200 ms, `--d-pose` 300 ms) et une courbe qui décélère à l'arrivée.
- **Liste de contrôle de `pro-rules.md`** : passée ; aucun émoji, une seule
  famille de pictogrammes, états désactivés distincts (`cursor: not-allowed`),
  essais à 360, 390, 820, 1180 et 1440 px de large.

### Écarté, et pourquoi

- **Le style, la palette et les polices proposés** (suisse minimal, bleu et
  vert vifs sur blanc, Kalam et Patrick Hand, Baloo) : c'est soit un tableau de
  bord, soit l'application pour petits que le projet a écartée. La gouache sur
  papier crème, Fraunces, Atkinson Hyperlegible et Caveat restent.
- **« Navigation du bas : cinq entrées au plus, avec leur libellé »** : le rail
  a six écrans et reste sans texte, parce qu'un habitant de six ans ne lit
  pas ; chaque pictogramme dit son nom (l'oreille, l'appui long, `aria-label`).
- **Regrouper les marqueurs denses** : chaque fleur, chaque empreinte est une
  phrase de quelqu'un ; on ne les fond pas en un compteur.
- **Ressorts, entrées en cascade, transitions de page** : le mouvement de
  l'option est « lent et rare ».
- **« Cible de 44 px partout »** pour les traces de la carte : impossible sans
  les faire se recouvrir ; le plancher de 24 px est tenu sur tablette.

### Changements, écran par écran

- **La Vallée.** La carte est une feuille : proportions gardées, coins doux,
  cernée de brou, posée au milieu de la place libre (elle flottait sans bord
  entre deux bandes de papier). Les rangées qui l'entourent sont resserrées, et
  au grain de la saison la date rejoint la ligne du mot : en tablette, la
  carte de fin d'année gagne 11 % (1056 × 484 px au lieu de 947 × 434), celle
  de la première semaine 3 % (1003 × 460 au lieu de 972 × 446). Chiffres des tas
  plus grands (17 au lieu de 15 unités). Zones sensibles : fleurs de 18 à 34
  unités, empreintes de 30 à 34, tas de pierres et Chantier portés à 44 px.
  Pastille de marque des empreintes agrandie. Noms de zones à pleine encre. Un
  besoin fait pâlit son pictogramme mais garde sa coche nette.
- **La saisie et la Cueillette.** Tuiles et phrases sur un même fond de pièce,
  survol et appui partout, phrase de résultat équilibrée sur deux lignes.
- **Le Chantier, le Carnet.** Corps alignés sur l'échelle ; tuiles « pas
  encore » plus lisibles ; la grille des savoir-faire se replie au lieu de
  déborder en tablette tenue debout.
- **La Veillée.** Focus couleur de lueur sur le fond de nuit ; pierres à venir
  moins effacées ; le constat d'un accord tient sur une ligne ; un peu d'air
  au-dessus du titre.
- **Le Journal et l'Album.** Onglets, bouton d'impression et pages alignés sur
  la même largeur ; lignes du Journal à 48 px.
- **L'Atelier (premier écran du Récit).** Il s'ouvre sur une feuille large : la
  Vallée du jour en vignette (« La Vallée des Lefèvre ») à côté des cinq
  médaillons, avant les réglages.
- **Rail.** L'écran courant porte un trait d'encre au bord, en plus de la
  couleur et de l'anneau.
- **Téléphone.** Légende à cinq lignes et dépliable (68 à 110 px, contre 75 à
  269) ; carte plus haute (324 px au lieu de 300, donc 8 % plus grande) ; la
  phrase de constat et le titre de chaque écran prennent toute la largeur ;
  cinq visages tiennent sur une ligne dans les feuilles.
- **Test.** `tests/parcours.js` vérifie en plus que la légende se déplie sur
  petit écran sans quitter le Récit (784 vérifications au lieu de 777).

### Contrastes mesurés (rapport WCAG calculé)

| Paire | Avant | Après |
|---|---|---|
| Anneau de focus sur le fond de la Veillée (bord, puis centre) | 2,65 et 2,05 | 8,34 et 6,45 |
| Pictogramme d'une tuile « pas encore » sur papier clair | 2,78 | 3,81 |
| Pierre à venir dans le fil de la Veillée | 2,98 | 3,74 |
| Nom de zone sur le sol ombré d'automne, puis d'été | 3,36 et 3,41 | 4,49 et 4,53 |
| Texte indicatif d'un champ sur blanc (avant : gris par défaut du navigateur) | 4,61 | 5,98 |

Inchangés et bons : encre douce sur papier 6,5, sur papier clair 7,2, sur le
rail 5,8 ; papier clair sur forêt 7,2 ; encre sur terre 8,7 ; texte de la
Veillée 5,5 à 8,4 ; légende 12,0.

### Ce qui reste imparfait

- **La carte de fin d'année reste dense autour du Feu** : elle est plus
  grande, pas moins peuplée. Le ruban « Le Banc du Feu » passe encore devant
  le tas de pierres, et les cairns s'y serrent.
- **Au téléphone**, les traces de la carte ont une zone sensible de 18 px, le
  Feu et le tas de pierres de 38 à 50 px ; les cases de présence font 34 × 44.
  Dans la Vallée, la rangée des trois gestes (œil, fleur, panier) dépasse d'un
  tiers sous le rail quand la légende est ouverte : il faut faire défiler.
- **Les polices Google** n'ont pas pu être vues ici (réseau fermé) : les
  captures montrent les replis ; l'échelle a été réglée sur eux.
- **Sans requêtes de conteneur** (navigateurs d'avant 2023), la carte revient
  à l'ancien affichage, sans cadre.

## Tests

```
node --test tests/        # le moteur : 60 tests (états du Récit, règles, seconde famille)
node tests/parcours.js    # le parcours : Récit entier, légende, gestes en Libre, Veillée, grains (Playwright)
```

Le parcours échoue à la moindre erreur de console, exception de page, texte
« undefined » ou « NaN », ou débordement en largeur ; il dépose ses captures
(tablette et téléphone) dans `tests/captures/`, hors dépôt.
`node tests/parcours.js --vite` joue la tablette seule, sans captures.

## Fichiers

```
index.html         la page (régie, rail, scène)
css/produit.css    le produit : papier, encre, gouache
css/regie.css      la régie et la légende, hors du produit
js/data.js         familles, catalogues, terrain, ellipses, les 30 pas du Récit
js/engine.js       le moteur de règles (pur, sans interface)
js/dessins.js      ouvrages, arbres, cairns, fleurs, animaux (SVG)
js/carte.js        la carte de la Vallée
js/pictos.js       pictogrammes et médaillons
js/textes.js       les phrases de la Vallée, les refus, le Journal
js/app.js          magasin, Récit, Libre, régie, rendu, conservation
js/ecrans.js       Vallée, Cueillette, Chantier, Carnet, Journal, Album, Atelier
js/veillee.js      la Veillée guidée
tests/             attendus du dossier, tests du moteur, parcours
STATUS.md          avancement par jalons
```
