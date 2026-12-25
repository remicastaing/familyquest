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

- **Régie sur téléphone** : 44 px de commandes, surmontées d'une ligne fine
  (mention et date), soit 68 px au lieu des 56 du contrat (mesurés à la
  recette ; « Suivant ▶ » y reste écrit en toutes lettres, « ◀ » seul). Tenir la date,
  le sélecteur et des cibles de 44 px sur 390 px de large ne laissait pas
  d'autre choix. À partir de 720 px, la barre fait 56 px sur une ligne.
  « Aller à… », « Réinitialiser » et « Replier » passent, sur téléphone,
  dans le panneau du bouton « ⋯ ».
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
- **Les contrastes** ont été mesurés à la recette (voir `RECETTE.md`) :
  tout le texte lu dépasse 4,5:1, hors boutons désactivés de la régie.
- **Le parcours automatique** remplace les polices distantes par celles de
  repli : le rendu avec Zilla Slab et Source Sans 3 n'a jamais été vu. La
  recette a seulement vérifié que des polices plus larges ne font rien
  déborder.
- **Saisons et ouvrage commun** en mode Libre : « C'est fait » et « Clore la
  saison » ont été essayés à l'écran une fois, à la main ; le parcours
  automatique ne les rejoue pas.
- En mode Récit, les champs de texte restent saisissables ; rien n'en sort.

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
