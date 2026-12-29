# Démonstrateur — option 4, Le Compagnonnage

Une maison où les tâches s'apprennent comme un métier : des gestes notés par
quarts, des brevets attestés par un témoin, des clés qui ouvrent des droits,
un rendez-vous hebdomadaire, l'Établi. Et une image : la Charpente, huit
poutres portant les initiales de ceux qui les tiennent. « Rien ne repose sur
un seul. »

Famille fictive : Élodie Garnier et Tom, 9 ans, en garde alternée ; Mamie Jo,
de passage. Pas de tablette chez eux : l'écran est pensé d'abord pour un
téléphone tenu debout (390 × 844), et reste lisible sur tablette couchée
(1180 × 820).

La spécification qui fait foi est
`docs/conception/realisation/option-4-dossier.md`.

## Ouvrir

Ouvrir `index.html` dans un navigateur, directement depuis le disque. Aucun
serveur, aucune installation, aucune étape de construction. Les polices
(Zilla Slab, Source Sans 3) viennent de Google Fonts si le réseau est là ;
sinon des polices de repli prennent le relais et tout fonctionne.

    node --test tests/        # le moteur : 29 tests, dont le rejeu des 35 pas
    node tests/parcours.js    # le parcours à l'écran (Playwright), deux formats

## Visite conseillée, en dix gestes

À l'ouverture, un accueil présente l'option et la famille ; « Commencer le
récit » (ou « Suivant ▶ ») le referme et montre le pas 1.

1. **Pas 1 à 4 avec « Suivant ▶ ».** L'installation : le carnet d'Élodie
   (« Dix brevets reconnus… Passeuse : zéro »), celui de Tom, le trousseau
   vide, puis la Maison et sa Charpente à 0 sur 16, hachurée de « É ».
2. **Pas 5 à 9.** Le carnet de Tom, un jour après l'autre : les pastilles se
   remplissent par quarts. Toucher un geste ouvre sa feuille et ses trois
   boutons.
3. **Pas 10.** Jeudi : une plaque en attente, la relève d'Élodie, sans
   commentaire.
4. **Pas 11 et 12.** L'Établi guidé. Le fil 1 · 2 · 3 · 4 · 5 se parcourt
   librement, même en mode Récit.
5. **« Aller à… » → mois 1.** La première clé accrochée, ruban vert ;
   la Charpente à 1 sur 16.
6. **Pas 23 et 24.** La crise : deux Établis sautés, et la reprise qui ne
   refait pas le compte.
7. **Pas 28.** Élodie oublie une poêle : sa clé des feux pend à l'envers.
   Le brevet reste.
8. **Pas 32 et 33.** La clé du pain attend l'âge, puis arrive le jour des
   dix ans, sans autre événement que le jour qui passe.
9. **Pas 34 et 35.** L'app s'endort : le Livre de la maison, puis la page de
   sommeil.
10. **« Aller à… » → lundi, puis « Libre ».** Toucher l'initiale en haut à
    droite pour passer le téléphone à Tom, cocher un pli, noter « fait
    seul » deux fois le même jour (le refus s'explique), tenir une plaque,
    « Jour suivant », mener un Établi jusqu'à « Clore ».

« Réinitialiser » propose aussi **les Lefèvre** (cinq personnes, seuil de
trois épaules, carnet de Zoé à pictogrammes), en mode Libre seulement.

## Ce qui est réel

- **Le moteur** (`js/engine.js`) : fonctions pures, sans écran, sans horloge,
  sans stockage. `appliquer(etat, evenement)` rend un nouvel état ou un
  refus motivé. Tout ce que montre l'écran en est déduit.
- **Chaque geste à l'écran émet un événement** traité par ce moteur. Le mode
  Récit applique les événements du scénario par le même chemin ; reculer
  d'un pas rejoue depuis J0.
- **Les 35 pas du récit**, comparés chaîne pour chaîne aux « états
  attendus » du dossier (`tests/attendus.js` en est extrait
  mécaniquement).
- Les règles : quarts sur trois jours différents, seuils d'âge, gestes de
  routine et de récit, plis sur 30, plaques, relève, charge et plafond,
  doublure, usages après huit semaines, témoins, « pas encore » sans trace,
  clés à seuil, reprise, Charpente, saisons, rythme de l'Établi, étapes
  d'effacement, sommeil.
- La sauvegarde dans `localStorage`, sous `try/catch` : sans elle, tout
  fonctionne en mémoire.

## Ce qui est simulé

Chaque élément simulé porte à l'écran la mention « simulé dans ce
démonstrateur » :

- le carnet de papier de Tom et ses gommettes : on saisit à sa place ;
- le porte-clés de l'entrée : le dessin des clés du trousseau ;
- l'impression du Livre de la maison : un aperçu à l'écran, rien ne part à
  l'imprimante.

Et, sans mention parce qu'il n'y a rien à montrer : aucune notification
(l'option n'en envoie pas), aucun compte ni synchronisation (un sélecteur
« Qui tient le téléphone ? »), aucune horloge (une date simulée, cinq
moments fixes dans la journée), aucun minuteur d'écran, aucun chronomètre
d'Établi.

## Décisions prises en construisant

- **Régie sur téléphone** : 56 px, comme sur tablette et comme le veut le
  contrat (elle en faisait 68 avant la passe design). Une ligne fine porte
  la mention et la date ; dessous, les commandes gardent une cible de 44 px
  mais leur plaque dessinée n'en fait que 34. « Suivant ▶ » reste écrit en
  toutes lettres, « ◀ » seul. « Aller à… », « Réinitialiser » et
  « Replier » passent, sur téléphone, dans le panneau du bouton « ⋯ ».
- **Légende repliable** : le chevron de la légende la replie sur une ligne
  (45 px), où le début du texte reste lisible ; elle reste repliée d'un pas
  à l'autre, jusqu'à ce qu'on la rouvre.
- **Mode Récit en lecture** (D58) : les boutons gardent leur allure et
  expliquent, au toucher, « Mode Récit : passe en mode Libre pour agir ».
  On peut naviguer, déplier, ouvrir les feuilles, parcourir les temps de
  l'Établi.
- **Mise en scène des pas** : à chaque pas, l'écran défile jusqu'au bloc
  dont parle la légende et déplie ce qu'il faut (par exemple la phrase du
  témoin au pas 18).
- **Phrase du témoin au carnet** : dans « Ce que je sais », un métier
  déplié montre le niveau détenu et la phrase « J'ai vu que… ». Le dossier
  ne la plaçait que sur la carte ; la légende du pas 18 la dit « dans le
  carnet ».
- **Charpente** : sur téléphone, le cadre déborde de 8 px de chaque côté
  pour que chaque assemblage offre une cible de 44 px.
  Sous chaque poteau, le nom du métier en entier, sans son article
  (« Table », « Linge », « Atelier »…) : le dossier prévoyait trois lettres
  (« Tab », « Lin », « Ate »), qui ne disaient rien à qui découvre l'écran.
- **`saut`** accepte une clé de correctif `remis` (brevet déjà acquis,
  remis à une date), nécessaire au pas 21 et absente du tableau du § 4.11 :
  le dossier a été corrigé.
- **`node --test tests/`** : avec Node 22, un dossier passé à `--test` est
  résolu comme un module ; `tests/index.js` charge donc le fichier de
  tests.
- **Établis sautés** : comptés au passage du lundi, pour les semaines où le
  rythme en prévoyait un, jamais pendant le sommeil.
- **Revue des seuils** aux anniversaires : elle remet les clés à seuil d'un
  brevet déjà remis, et pose le troisième quart des gestes de récit ou de
  routine qui n'attendaient que l'âge.
- **« Qui t'a montré ? » → « Personne »** n'émet rien ; la question reste
  proposée dans « Ce que je sais ».
- **« Aller à… » en mode Libre** repart de l'état du pas choisi (§ 8).
- **Meneur de l'Établi** : le suivant du tour, modifiable à l'ouverture.

## Limites connues

- **Temps 4 de l'Établi sur tablette** : colonnes côte à côte, mais pas de
  glisser-déposer ; tout se fait au toucher.
- **Échanger un poste entre deux enfants** n'existe pas en un geste : il
  faut le laisser d'un côté et l'ajouter de l'autre.
- **Le journal du mode Libre** est tenu et sauvegardé, mais aucun écran ne
  l'affiche.
- **Les Lefèvre** n'ont pas de récit ; leur état de départ est la fin de
  leur J0. Le carnet de Zoé « à pictogrammes » ajoute le pictogramme du
  métier devant chaque geste, sans supprimer le texte.
- **Le contrat d'écran** est en lecture seule.
- **Les contrastes** ont été mesurés à la recette puis à la passe design
  (voir plus bas) : tout le texte lu dépasse 4,5:1, boutons désactivés de
  la régie compris.
- **Le parcours automatique** remplace les polices distantes par celles de
  repli : le rendu avec Zilla Slab et Source Sans 3 n'a jamais été vu. La
  recette a seulement vérifié que des polices plus larges ne font rien
  déborder.
- **Saisons et ouvrage commun** en mode Libre : « C'est fait » et « Clore la
  saison » ont été essayés à l'écran une fois, à la main ; le parcours
  automatique ne les rejoue pas.
- En mode Récit, les champs de texte restent saisissables ; rien n'en sort.

## Passe design (skill ui-ux-pro-max)

Passe faite le 29 décembre 2026 avec le skill installé dans
`.claude/skills/ui-ux-pro-max/`. Rien n'a changé dans les règles, le
moteur, les données ni les textes du récit. Avant et après ont été
photographiés aux deux formats (`tests/captures/design-avant-…` et
`design-apres-…`, hors git).

### Requêtes lancées, et ce qu'elles ont rendu

- `"craftsman workshop workbook family skills mobile" --design-system` :
  style « Minimalism & Swiss », bleu `#2563EB` et vert, polices Outfit et
  Work Sans, plan de page d'atterrissage. Générique : seule la liste de
  contrôle finale a servi (contraste 4,5:1, focus visible, mouvement
  réduit, pas d'émoji en icône).
- `"slab serif workshop craft" --domain typography` : Amatic SC et Cabin
  (« fait main »), Cormorant, EB Garamond. Aucune ne vaut Zilla Slab pour
  un atelier.
- `"slab serif" --domain google-fonts` : Zilla Slab Highlight, Hepta Slab,
  Josefin Slab, Arvo. Confirme que Zilla Slab est un bon choix ; rien à
  changer.
- `"blueprint paper ink editorial" --domain style` : le style « E-Ink /
  Paper » (papier mat, encre, contraste fort, transitions nettes, pas de
  dégradé) décrit déjà l'existant ; il a confirmé les ombres courtes sans
  flou et les mouvements brefs.
- `"craft workshop wood brass paper" --domain color` : une palette de
  brasserie, bordeaux et or. Écartée.
- `--domain ux`, neuf requêtes : `bottom navigation mobile labels`,
  `dragging movements alternative buttons`, `press feedback touch target`,
  `abbreviation label truncation icon`, `progress steps indicator
  multi-step`, `disabled state clarity`, `empty state`, `focus not obscured
  sticky`. Utiles : « Dragging Movements » (des boutons à la place du
  glisser), « Active States » (un retour visible à l'appui), « Compact
  Label Overflow » (un libellé court reste entier sur sa ligne et dit tout),
  « Empty States », « Focus Not Obscured » (marge de défilement sous les
  en-têtes collants), et la remarque que les boutons désactivés manquent
  souvent de contraste.
- Lus en entier : `SKILL.md`, `references/pro-rules.md`, et les sections
  1, 2, 3, 5, 6 et 7 de `references/quick-reference.md`.

### Retenu

- **Accessibilité et toucher (priorités 1 et 2)** : contrastes corrigés
  (tableau plus bas) ; `touch-action: manipulation` et retour d'appui sur
  tout ce qui se touche (boutons, lignes de geste, plaques, métiers,
  onglets, poinçons, assemblages de la Charpente) ; survol réservé aux
  appareils qui survolent ; marges de défilement pour que le focus ne
  passe pas sous un en-tête collant ; aucune information portée par la
  seule couleur ou la seule opacité.
- **Mise en page (priorité 5)** : téléphone d'abord, vérifié à 360, 375 et
  390 px sans débordement ; espacements ramenés sur une base de 4 (4, 8,
  12, 16, 24, 32, et 6 pour quelques retraits internes) ; libellés courts qui ne se coupent plus (« Mettre de
  côté », légende de la Charpente).
- **Typographie et couleur (priorité 6)** : huit corps au lieu de dix-sept
  (12, 13, 14, 16, 18, 20, 22, 28), chacun avec un rôle, en jetons
  `--c-…` ; interligne du texte à 1,5 ; chiffres tabulaires ; titres
  équilibrés (`text-wrap: balance`) ; plus aucun code de couleur
  hexadécimal dans les composants (sept jetons ajoutés ; restent des
  ombres et des voiles en `rgba`).
- **Mouvement (priorité 7)** : deux durées (120 ms pour l'appui, 180 à
  200 ms pour ce qui arrive), une courbe sans rebond, la sortie plus
  courte que l'entrée ; `prefers-reduced-motion` coupe tout, comme avant.
- **Un seul bouton plein par écran** : les « Fait aujourd'hui » des plis
  passent en contour bleu.

### Écarté

- La palette, les polices et le style proposés par `--design-system` :
  c'est l'esthétique d'application générique que le projet a écartée. La
  palette papier, encre, bois, laiton et le couple Zilla Slab / Source
  Sans 3 du dossier restent.
- Le plan « Hero + Features + CTA » : ce n'est pas une page d'atterrissage.
- Les courbes à ressort et le léger grossissement à l'appui (section 7) :
  le dossier demande des mouvements sans rebond. L'appui enfonce le bouton
  de la hauteur de son ombre.
- Le retour haptique, les zones sûres (`viewport-fit=cover` est interdit
  par le contrat), le mode sombre : sans objet ici.
- Le texte de 12 px au moins : tenu partout dans le produit ; la ligne de
  mention de la régie fait 11 px sur téléphone, prix des 56 px.

### Changements, écran par écran

- **Régie et légende (téléphone)** : régie de 68 à 56 px ; légende de
  83–143 px à 75–114 px (corps 13,5, le bouton flotte et le texte reprend
  toute la largeur à la troisième ligne) ; repliable sur une ligne de
  45 px ; accueil de 290 à 267 px. Entre l'en-tête et les onglets, il
  reste 570 à 609 px d'écran (529 à 589 avant, d'après les mesures de la
  recette), 639 px légende repliée. Boutons désactivés en tirets, lisibles.
- **En-tête** : le nom de la maison descend à 18 px pour laisser le titre
  de l'écran dominer ; un chevron dit qu'on peut changer de personne.
- **La Maison** : noms des métiers en entier sous la Charpente,
  pictogrammes à l'encre pleine ; devise en laiton ; légende en trois
  étiquettes insécables ; plaques aux coins de 8 px avec une ombre de
  bois ; étiquettes du tableau de liège épinglées ; jauge plus haute,
  bord visible.
- **Mon carnet** : grille de pli en cases de 10 px ; « Coché aujourd'hui »
  porte une coche ; chevron au bout de chaque geste ; état vide marqué
  d'un filet.
- **La Carte** : lignes de métier de 64 px, brevets mieux séparés (24 px),
  fiche du brevet en texte secondaire régulier.
- **Le Trousseau** : tringle avec son ombre, messages de clé en carte à
  filet, fiches aérées.
- **L'Établi** : étape en cours cerclée dans le fil ; au temps 4, « Changer
  les jours », « Passer en doublure » et « Laisser » sont des boutons à
  contour et non plus des liens soulignés ; la liste des postes à ajouter
  garde son libellé entier (le bouton passe dessous sur téléphone) ; un
  poste laissé est barré au lieu d'être voilé.
- **Le Livre d'or** : chaque merci porte un filet de laiton.
- **Page de sommeil** : titre à 28 px, devise en laiton clair, légende
  lisible sur le fond de nuit.
- **Feuilles** : marges régulières, choix de personne au bord visible,
  voile qui arrive en fondu.

### Contrastes mesurés (formule WCAG 2.1)

| Élément | Avant | Après |
|---|---|---|
| Boutons désactivés de la régie (« ◀ » au pas 1, « Suivant ▶ » au pas 35) | 2,9 et 3,4 | 6,1 |
| Tiret d'une colonne vide du tableau de liège | 2,9 | 6,1 |
| Poste laissé à l'Établi (nom, puis détail) | 4,2 et 2,8 | 7,2 |
| Bord des choix de personne (trait, sur feuille) | 2,1 | 3,5 |
| Bord de la jauge de charge, qui porte le plafond (trait) | 2,1 sur feuille, 1,9 sur papier | 3,5 et 3,2 |
| Hachures d'un assemblage porté par un seul | 2,5 | 4,4 |
| Trait du fil de l'Établi | 2,1 | 5,8 |

Mesure automatique sur 40 états aux deux formats (texte visible, fond
réel) : aucun texte sous 4,5:1, aucune cible sous 44 px. L'outil signale
à tort quatre libellés de la régie sur téléphone, dont la plaque est
dessinée par un pseudo-élément qu'il ne voit pas ; leurs contrastes réels
sont 14,1 (« Récit », « Suivant ▶ ») et 10,0 (« Libre »).

### Ce qui reste imparfait

- Le rendu avec Zilla Slab et Source Sans 3 n'a toujours pas été vu : le
  réseau d'ici ne sert pas Google Fonts, toutes les captures montrent les
  polices de repli.
- Sous la Charpente, les noms font 11 px à l'écran sur téléphone, et
  « Entente » et « Écrans » se suivent de près (3 à 4 px).
- La ligne de mention de la régie fait 11 px sur téléphone ; les cibles
  de la régie s'y touchent presque (4 px), seules leurs plaques sont
  espacées.
- L'accueil occupe encore 267 px sur téléphone.
- Les sept boutons de jours de l'Établi sont à 2 px l'un de l'autre.
- Pas de glisser-déposer à l'Établi : choix assumé, les boutons le
  remplacent.
- Les six défauts mineurs 9 à 14 de la recette restent tels quels (ce
  sont des défauts de texte ou de règle, hors du champ de cette passe).
- Non vérifié : un vrai appareil, un lecteur d'écran, la navigation au
  clavier de bout en bout.

## Écarts relevés dans les documents

Je n'ai pas fait de comparaison systématique entre le dossier et le
document de l'option ; voici ce que la construction a fait apparaître.

- **§ 4.11 du dossier** : clé `remis` manquante (corrigé, voir plus haut).
- **Formule de l'étape 2** : la décision D51 donnait « Les quarts ne se
  saisissent plus qu'à l'Établi. », le § 5.3 et le critère 26 « Les quarts
  se notent à l'Établi. ». Tranché à la recette : le tableau des décisions
  l'emporte. La feuille d'un geste, le § 5.3 et le critère 26 du dossier
  disent désormais tous « Les quarts ne se saisissent plus qu'à l'Établi. »
- **Code `temoin_adulte`** : le dossier le réemploie pour un poste ▲ en
  doublure qu'on voudrait constater comme usage, avec un message qui parle
  de brevet. Le démonstrateur garde le code et dit : « Ce poste demande un
  adulte tant que le brevet manque : il reste au tableau. »

## Fichiers

    index.html
    css/app.css        le produit
    css/regie.css      la régie du démonstrateur
    js/data.js         catalogues, familles, scénario du récit
    js/engine.js       le moteur de règles
    js/dessins.js      quarts, poinçons, clés, pictogrammes, Charpente (SVG)
    js/app.js          état, événements, navigation, stockage
    js/ecrans.js       Maison, carnet, carte, trousseau, Livre d'or
    js/feuilles.js     les feuilles
    js/etabli.js       l'Établi guidé
    js/regie.js        la régie
    tests/             engine.test.js, attendus.js, parcours.js
    RECETTE.md         la recette indépendante
