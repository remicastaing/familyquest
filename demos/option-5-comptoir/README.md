# Option 5 — Le Comptoir : démonstrateur

Un registre de petit commerce tenu par une famille : trois monnaies qui ne se
convertissent pas (galets, briques, Minutes), un Marché le dimanche, et un
Escalier de retrait qui mène, routine par routine, à la fermeture du comptoir
au bout d'un an. La famille est fictive : les Petit-Diallo, qui vivent une
semaine à cinq, une semaine à trois.

Spécification : `docs/conception/realisation/option-5-dossier.md` (elle fait
foi). Contrat commun des démonstrateurs : `demos/README.md`.

## Ouvrir

Ouvrir `index.html` dans un navigateur, sans serveur ni installation. Tout est
écrit à la main (HTML, CSS, JavaScript classique) ; le seul appel au réseau est
une feuille de polices Google, avec des polices système de repli. Pensé pour
une tablette en paysage (1180 × 820), utilisable sur téléphone (390 × 844).

En bas, la **régie** du démonstrateur (elle ne fait pas partie du produit) :
mode **Récit** — 33 pas, de l'installation du 3 janvier 2027 à la fermeture du
2 janvier 2028 — ou mode **Libre**, où l'on touche à tout au nom de n'importe
quel membre. La légende du pas en cours se lit juste au-dessus.

## Le tour en dix gestes

1. **Suivant ▶** jusqu'au pas 3 : l'Ardoise du lundi, une colonne par personne
   présente. Une seule bourse à l'écran : celle du cachet choisi.
2. Pas 4 : le Comptoir d'Emma — 3 galets au bocal, un bon « histoire du soir »
   à remettre.
3. Pas 9 : le sablier de Jules — « 25 de trop : demain, il t'en reste 35 ».
4. Pas 14 à 20 : le Marché du dimanche en sept temps. Au pas 15, le relevé de
   Karim commence par « Ce que je n'ai pas tenu » ; au pas 16, la Grande Caisse
   annonce 82 briques pour un objectif de 78 ; au pas 18, la seule descente est
   celle d'un adulte.
5. Pas 18, puis **Escalier** dans le rail : le Dos de Karim est redescendu d'une
   marche — « Un palier de moins pour deux semaines. Ta bourse ne bouge pas. »
6. Pas 22 : le lundi du retour, « Jour de reprise » dans les colonnes d'Emma et
   de Jules. Pas 24 : le Journal, onglet « Rappels donnés ».
7. **Aller à… → Mois 3**, puis pas 27 : le premier acquis, son tampon et son
   droit. Pas 28 : depuis avril, plus de bouton « Fait » sur les lignes.
8. **Aller à… → Mois 12** : « Ce qui reste » — cinq règles de maison, les droits
   acquis et leur date, plus aucun compteur.
9. **Aller à… → Samedi 9**, mode **Libre**, cachet d'Ilyès, Comptoir, onglet
   « Étal personnel » : échanger la partie de console à deux (20 galets : la
   bourse passe de 32 à 12).
   Puis cachet d'Emma et une ligne d'Ilyès sur l'Ardoise : le comptoir refuse,
   et dit pourquoi.
10. Toujours en Libre : **Jour suivant**, écran **Marché**, « Ouvrir le
    Marché », et le jouer de bout en bout (déclarer les jours de Jules, voter
    à cinq, appliquer la règle des paliers, prendre ses lignes, clore).

Les trois écrans à regarder d'abord : **l'Ardoise du jour** (pas 3),
**l'Escalier** (pas 18 pour Karim, pas 27 pour Ilyès), **le Marché** (pas 14
à 20).

## Ce qui est réel

- **Le moteur de règles** (`js/engine.js`) est une fonction pure
  `état + événement → nouvel état`. Chaque geste de l'interface émet un
  événement ; l'affichage se déduit de l'état. Le Récit rejoue les événements
  du scénario par ce même moteur, et l'on peut revenir en arrière.
- Les galets selon le réglage (pas à pas, par bloc, demi-palier, à la semaine),
  les rappels et leur registre nominatif, les briques, la part et son plafond,
  l'objectif de Caisse au prorata des présents, les deux Caisses (à cinq, à
  trois), le vote, la visée, les Minutes (budget, report, débit du lendemain,
  sablier d'adulte lancé par le Témoin), les échanges et les bons, le Carnet
  sans compteur, la Trêve et sa réparation, les levées et leur quota, les
  corrections à deux signatures, le Miroir des adultes, le ratio, les critères
  de palier par routine (jour de reprise exclu), les retours de deux semaines,
  les droits provisoires puis définitifs, les contrôles d'un acquis, le
  calendrier de fermeture en cinq étapes, la sortie anticipée de l'étal, les
  prolongations et le relevé de clôture.
- **Les refus** : ce que le moteur n'accepte pas s'affiche en clair, avec les
  mots de l'option (« Ce n'est pas ta colonne. », « Cela se décide au
  Marché. »…). Aucun bouton ne donne ni ne retire un galet à la main.
- **La mémoire locale** : l'état du mode Libre est gardé dans le navigateur
  (`localStorage`, sous try/catch). Sans elle, tout fonctionne ; on repart
  simplement du début à chaque ouverture.

## Ce qui est simulé (et étiqueté comme tel à l'écran)

- **Le temps** : pas d'horloge. « après l'heure » se touche avant de valider ;
  la validation d'office de 21 h passe avec « Jour suivant ».
- **Le sablier** : il avance quand on touche « + 5 min » ou « + 15 min ».
- **Le bocal, le muret, le tableau de la cuisine** : des dessins. « À la
  maison, un vrai bocal. » La photo du tableau et l'impression (barème, feuille
  de passage, relevé de clôture) ouvrent un aperçu, rien de plus.
- **La dictée** d'un merci : un bouton qui remplit une phrase d'exemple.
- **Les signatures** : toucher son cachet. Pas de comptes, pas de code, pas de
  synchronisation entre appareils : une seule tablette, passée de main en main.
- **Les dix minutes de la Trêve** : un bouton « Dix minutes passées ».
- **L'argent de poche** des Morel, tenu hors du comptoir : une note signée au
  barème.

## Structure

```
index.html
css/comptoir.css      l'application
css/regie.css         la régie du démonstrateur
js/data.js            catalogues, familles, récit (33 pas), états de saut
js/engine.js          le moteur de règles (global Comptoir, et module.exports)
js/icones.js          pictogrammes, cachets, bocal, muret, sablier, escalier (SVG)
js/ui.js              cadre, régie, Récit et Libre, émission des événements
js/ecrans.js          Ardoise, Comptoir, Carnet, Règles, Journal, Escalier
js/marche.js          le Marché du dimanche en sept temps
js/dialogues.js       sablier, Trêve, levée, correction, rattrapage, etc.
tests/engine.test.js  41 tests du moteur        →  node --test tests/
tests/parcours.js     parcours Playwright       →  node tests/parcours.js
```

`tests/parcours.js` ouvre `index.html` en `file://`, échoue à la moindre erreur
de console, joue le Récit de 1 à 33 puis à rebours, vérifie les critères
d'acceptation 13 à 33 du dossier, rejoue un Marché complet et la fermeture en
mode Libre, repasse sur téléphone et sans mémoire locale, et dépose des
captures dans `tests/captures/` (non suivies par git).

## Décisions prises en route

Le porteur du projet n'était pas joignable ; chaque point a été tranché et
noté ici.

- **Correction du dossier** (§ 8.3, état ES-M12). Le dossier donnait Emma
  caissière pour la semaine du 27 décembre 2027 ; la règle de rotation A48,
  appliquée par le moteur, donne **Ilyès caissier et Jules Témoin**. Le dossier
  a été corrigé, avec une note.
- **États de saut.** Les pas 25 et 28 à 33 partent d'états chargés tels quels
  (ES-M3 à ES-M12) ; entre deux sauts, le moteur calcule. Dans un état de saut,
  le cumul des « rappels donnés » repart de la date du saut, et le Carnet garde
  les mercis de la semaine 1.
- **Ce que montre un pas.** Chaque pas a des événements joués jusqu'à l'instant
  montré, et parfois une suite (`apres`) jouée en le quittant — la fin d'un
  Marché, par exemple. L'état attendu par le dossier est celui d'après la
  suite ; les tests le vérifient.
- **Ajouts au scénario par rapport au dossier**, pour que tout passe par le
  moteur : passages d'étape du Marché explicites, cosignataires nommés, un
  contrôle d'acquis au pas 29, la proposition « garage » tranchée avec son
  ajout au barème, la date des achats votés.
- **Jour blanc.** Le moteur ne compte un jour blanc que s'il y avait quelque
  chose à toucher ce jour-là (une ligne à l'étape 1 du calendrier, ou une
  routine pas à pas ou par bloc attendue). Sinon, à partir d'avril, chaque
  semaine ordinaire aurait ouvert le Rattrapage. Tranché à la recette : c'est
  fidèle à l'option (le silence de la tablette est alors l'effet du plan
  d'effacement) ; la décision A47 du dossier a été précisée dans ce sens.
- **Rattrapage.** Il crédite la semaine en cours et mène à son dimanche ; une
  semaine sans aucun mouvement n'entre pas dans la moyenne.
- **Récit et Libre.** En mode Récit, changer d'écran ou de cachet ne quitte pas
  le Récit ; le premier geste accepté par le moteur fait passer en mode Libre,
  à partir de l'état affiché. « Réinitialiser » demande une seconde touche en
  mode Libre.
- **Au Marché**, ouvrir le relevé de quelqu'un pose son cachet : la tablette
  passe de main en main. Seuls le Caissier ou un adulte font avancer les temps.
- **Après une levée**, on arrive au Journal, onglet « Levées » : la levée se
  lit là où elle est inscrite.
- **Nouvelle routine** : les modèles proposés sont ceux d'un adulte pour un
  adulte, ceux d'un enfant pour un enfant ; les âges conseillés sont affichés,
  non imposés.
- **Semaine suivante** : c'est « Jour suivant » répété jusqu'au lundi ; un
  Marché ouvert doit d'abord être clos (le comptoir le dit).

## Limites connues

- **Les Morel** (priorité 2) : un seul état préchargé, le dimanche 31 janvier
  2027, en mode Libre (« Aller à… → Chez les Morel »). Leur Récit n'existe pas.
  Leurs lignes n'ont pas de titulaire cette semaine-là : elles s'affichent
  « sans titulaire ».
- Le droit D08 (gérer seul ses Minutes) s'affiche mais ne change pas le
  sablier. La « validation à deux » après trois corrections en quatorze jours
  n'est qu'une inscription au Journal.
- En avançant de plusieurs semaines en mode Libre sans rien toucher, les
  Marchés manqués s'accumulent : le bandeau le dit, sans autre conséquence.
- Sur téléphone, la légende tient en deux lignes (le chevron la déplie, la
  croix la ferme, « Légende » la rouvre) ; au pas 1 elle s'ouvre entière,
  avec sa ligne d'accueil.
- Sur téléphone, la régie tient sur deux lignes (96 px au lieu de 56) : en
  haut l'étiquette, la date, Récit / Libre et « Réinitialiser » ; en bas les
  pas du Récit ou, en mode Libre, « Jour suivant » et « Semaine suivante ».
- Pas de retour arrière en mode Libre (le Journal garde tout, les corrections
  s'y ajoutent) ; pour repartir, « Récit » ou « Réinitialiser ».
- Les polices Spectral et IBM Plex viennent de Google Fonts ; hors ligne, le
  navigateur prend Georgia et la police système, et la mise en page tient.

## Passe design (skill ui-ux-pro-max)

Passe du 29 décembre 2026, avec le skill installé dans
`.claude/skills/ui-ux-pro-max/`. Ni les règles, ni les chiffres, ni le moteur,
ni les textes du récit n'ont changé : feuilles de style surtout, et quelques
retouches de balisage dans `js/ui.js`, `js/ecrans.js`, `js/marche.js`,
`js/icones.js` et `js/dialogues.js`.

### Requêtes lancées, et ce qu'elles ont rendu

| Requête | Ce qu'elle a rendu | Suite donnée |
|---|---|---|
| `"ledger bookkeeping family chores register calm data-dense" --design-system` | style *Flat Design* (aplats, pas d'ombre, survol par la couleur, transitions de 150 à 200 ms) ; palette bleu et vert « famille » ; polices Varela Round et Nunito Sans ; gabarit de page d'accueil commerciale | style retenu (il décrit l'existant) ; palette, polices et gabarit écartés |
| `"ledger editorial serif paper" --domain style` | *E-Ink / Paper* : encre sur blanc cassé, transitions sèches, peu de chrome, pas de dégradé | retenu comme garde-fou : rien n'est animé hors les trois gestes du dossier |
| `"bookkeeping ledger receipt" --domain typography` | aucun résultat | — |
| `"tabular figures data table monospace"`, `"serif editorial classic elegant" --domain typography` | Fira Code et Fira Sans ; Playfair Display et Inter ; Cormorant et Libre Baskerville | écartés : Spectral et IBM Plex portent déjà le livre de comptes |
| `"Spectral IBM Plex" --domain google-fonts` | les variantes d'IBM Plex seulement | polices inchangées, replis complétés |
| `"paper ink warm neutral bookkeeping" --domain color` | « Notes & Writing App » : encre chaude sur crème, accent ambre | confirme la palette du dossier ; aucune couleur reprise |
| `"data dense table mobile columns" --domain ux` | tableaux en cartes sur téléphone | déjà en place ; alignement des cellules corrigé |
| `"status badge label wraps" --domain ux` | une étiquette compacte reste sur une ligne ; une collection d'étiquettes passe à la ligne avant de rétrécir | onglets du téléphone |
| `"tabs overflow mobile wrap"`, `"sticky bottom bar content hidden" --domain ux` | ne pas rogner un contenu ; compenser toute barre fixe | onglets, marges de défilement |
| `"focus not obscured sticky" --domain ux` | WCAG 2.2 : le focus ne passe pas sous une barre fixe ; `scroll-padding` | appliqué |
| `"press feedback hover transition duration"`, `"disabled state button"`, `"empty state helpful message" --domain ux` | un état de survol et un état d'appui visibles ; état désactivé lisible ; état vide qui parle | appliqués |
| `"receipt ledger stamp" --domain icons` | aucun résultat | pictogrammes maison gardés |

Lus en entier : `SKILL.md`, `references/pro-rules.md` (liste de contrôle) et
les sections 1 à 3 et 5 à 7 de `references/quick-reference.md`.

### Retenu du skill

- **Accessibilité et toucher** (priorités 1, 2 et 5) : contraste de 4,5 pour
  tout texte ; aucun texte sous 12 px ; cibles de 44 px séparées de 8 px
  (`touch-spacing`) ; survol, appui et focus visibles sur chaque commande ;
  `touch-action: manipulation` ; `scroll-padding` pour que le focus ne passe
  ni sous le bandeau ni sous la légende (`focus-not-obscured`) ; une
  information jamais portée par la seule couleur (`color-not-only`) ; aucun
  défilement horizontal (`horizontal-scroll`, `chip-collection-reflow`).
- **Typographie** (priorité 6) : une échelle de neuf corps (`font-scale`),
  interligne du texte à 1,5 (`line-height`), chiffres tabulaires dans des
  colonnes fixes (`number-tabular`), titres équilibrés (`heading-line-balance`).
- **Couleur** : des jetons sémantiques pour tous les états (`color-semantic`) ;
  plus aucun code hexadécimal dans les composants de la feuille de style
  (restent neuf transparences du papier et de l'encre, et les dessins SVG).
- **Mouvement** (priorité 7) : une durée et une courbe communes (120 ms),
  sur les couleurs seulement (`motion-consistency`, `layout-shift-avoid`) ;
  `prefers-reduced-motion` coupe tout, comme avant.
- **Contenu d'abord au téléphone** (`content-priority`) : la légende réduite.

### Écarté, et pourquoi

- La **palette** bleu et vert et les **polices** rondes (Varela Round, Nunito
  Sans) de la recommandation d'ensemble : c'est l'esthétique « application
  pour petits » que le projet a écartée. Les autres appariements proposés
  (Fira, Playfair et Inter) n'apportent rien que Spectral et IBM Plex ne
  fassent déjà.
- Le **gabarit de page d'accueil** (bandeau, témoignages, appel à l'action) :
  sans objet pour un registre.
- L'**échelle à l'appui** (0,95), les **courbes à ressort**, l'**entrée
  animée des dialogues** et l'apparition décalée des listes : le dossier dit
  « rien ne joue, rien ne clignote ». Seules les couleurs changent à l'appui ;
  les trois mouvements du dossier (galet, brique, sable) restent les seuls.
- Les **ombres d'élévation** : les fiches sont posées, pas flottantes.
- Le **mode sombre** : hors du dossier.
- La **navigation basse à cinq entrées au plus** : le rail du téléphone en
  garde sept, corrigé à la recette pour que tout écran soit à une touche.
- Les règles propres aux applications natives de `pro-rules.md` (zones
  sûres, retour haptique, gestes système) : la page est un site statique.

### Changements, écran par écran

- **Partout.** Échelle typographique : 12, 13, 14, 15, 17, 19, 22, 26 et
  30 px (28 px pour les compteurs), au lieu de vingt-six corps de 10,5 à
  32 px ; au téléphone, le corps passe à 16 px et les deux plus grands titres
  à 22 et 26 px. Boutons : survol (le cadre s'encre), appui (le papier
  fonce), état désactivé ; mêmes états pour les cachets, les onglets, le
  rail, les étapes, les jours, le sablier. Espaces entre cibles portés de 4
  ou 6 à 8 px. Polices de repli complétées pour les chiffres.
- **L'Ardoise du jour.** Sur chaque ligne, « Fait » porte le geste (plus
  large, gras, cadre brique) ; « Décaler » et « Relais » passent au second
  rang ; les trois sont à 8 px l'un de l'autre. Chiffre de la bourse plus
  foncé, libellé à sa droite. Rythme des colonnes resserré sur des pas de 4 px. État
  vide (« Pas de ligne cette semaine. ») décollé du filet. **Au téléphone**,
  la rangée de cachets porte les prénoms, occupe toute la largeur et reste
  collée sous le bandeau : on change de personne sans remonter la page.
- **Les Morel.** Les lignes sans titulaire forment un vrai registre : une
  ligne par rangée, valeur alignée, bouton « Fait » à droite, sur trois
  colonnes à la tablette et une au téléphone (c'était un paragraphe de
  boutons).
- **Le Comptoir, la Caisse du Marché.** Colonnes fixes dans les étals : les
  prix tombent les uns sous les autres, quel que soit le geste à droite.
- **Le Marché.** Les temps faits sont cochés d'une pastille verte (et dits
  « fait » aux lecteurs d'écran), plus seulement teintés.
- **Le Journal.** Colonnes élargies : la date ne touche plus le type ;
  montants alignés à droite. Au téléphone, chiffres et zéros du tableau des
  rappels sur une même ligne.
- **L'Escalier.** Noms des marches en 12 unités au lieu de 8,6 (sur deux
  lignes quand il le faut), numéros en 13 : lisibles au téléphone.
- **Les Règles, le Journal, le Comptoir au téléphone.** Les onglets
  deviennent des étiquettes qui passent à la ligne ; plus aucun onglet coupé
  au bord de l'écran.
- **Le bandeau au téléphone.** La date tient sur une ligne (l'année se lit
  dans la régie).
- **La légende au téléphone.** Réduite à deux lignes, titre en tête ; un
  chevron la déplie, la croix la ferme. Rail à 50 px, régie à 96 px. Le bas
  de l'écran occupait en moyenne 272 px sur 844 au fil des 33 pas (354 px au
  pas 1) ; il en occupe 207 (322 au pas 1, où la légende s'ouvre entière).
- **Le sablier.** Le deux-points ne se détache plus en début de ligne
  (« 25 de trop : demain… »).

### Contrastes et tailles mesurés

Calculés (formule WCAG) sur les couleurs réellement rendues, par un script
qui parcourt chaque texte de seize écrans aux deux formats.

| Élément | Avant | Après |
|---|---|---|
| Chiffre de la bourse sur fond galet clair | `#1F6F8B` sur `#D6E8EE` : 4,49 | `#17586F` : 6,25 |
| « Fait » survolé, sur fond brique clair (état nouveau) | `#A4492C` aurait donné 4,48 | `#8C3D24` : 5,69 |
| « en sommeil », insignes, mention de semaine, rail du téléphone | 10,5 à 11,5 px | 12 px |
| Noms des marches de l'Escalier, au téléphone | environ 8 px | environ 12 px |
| Espace entre « Fait », « Décaler » et « Relais » | 4 px | 8 px |
| Lien d'évitement | 43 px de haut | 44 px |

Vérifiés et laissés tels quels : encre douce sur papier 5,59, sur carte
6,05 ; brique sur carte 5,55 ; galet sur carte 5,34 ; vert sur carte 5,96 ;
marge sur carte 5,60 ; sable sur sable clair 5,40 ; papier sur ardoise 8,43 ;
blanc sur brique 5,89, sur galet 5,67, sur prune 8,03 ; filet fort (cadres)
sur carte 3,54. Après la passe : aucun texte sous 4,5, aucune cible sous
44 px, aucun débordement horizontal à 1180, 1024, 820, 390, 375 et 360 px.

### Ce qui reste imparfait

- Au pas 1, sur téléphone, la légende s'ouvre entière (accueil compris) : le
  bas de l'écran occupe encore 322 px. Dès le pas 2, 203 px.
- La légende réduite coupe le texte après deux lignes : il faut toucher le
  chevron pour tout lire (le choix est gardé d'un pas à l'autre).
- La régie du téléphone reste sur deux lignes (96 px) : ses libellés et leur
  ordre sont ceux du contrat. Vers 820 px de large, elle défile encore
  horizontalement.
- L'Ardoise à cinq colonnes reste dense à la tablette : c'est le parti de
  l'option (une colonne par personne présente).
- Le dessin du « tableau de la cuisine » (onglet Barème) garde des libellés
  de 11 px : c'est une photo simulée.
- Les Morel n'ont toujours ni Récit ni titulaires : l'écran est rangé, pas
  enrichi.
- Les polices Google n'ont pas pu être vues (le réseau ne les sert pas) :
  les captures montrent Georgia et la police système.
- Captures avant et après : `tests/captures/design-avant-*.png` et
  `design-apres-*.png` (hors git).
