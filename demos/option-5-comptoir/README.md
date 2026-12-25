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
- En mode Libre, la légende générale occupe de la place sur téléphone : on la
  ferme d'une touche (bouton « Légende » pour la rouvrir).
- Sur téléphone, la régie tient sur deux lignes (100 px au lieu de 56) : en
  haut l'étiquette, la date, Récit / Libre et « Réinitialiser » ; en bas les
  pas du Récit ou, en mode Libre, « Jour suivant » et « Semaine suivante ».
- Pas de retour arrière en mode Libre (le Journal garde tout, les corrections
  s'y ajoutent) ; pour repartir, « Récit » ou « Réinitialiser ».
- Les polices Spectral et IBM Plex viennent de Google Fonts ; hors ligne, le
  navigateur prend Georgia et la police système, et la mise en page tient.
