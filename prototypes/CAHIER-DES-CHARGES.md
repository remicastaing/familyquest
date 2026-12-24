# Cahier des charges commun aux prototypes

But : permettre à Rémi de se rendre compte du fonctionnement de quatre options
de FQ, en les voyant vivre **la même semaine** de **la même famille**. Ce sont
des maquettes jouables, pas des débuts de produit.

| Dossier | Option | Ce qu'elle teste |
|---|---|---|
| `a-equipage/` | Équipage en expédition | l'entraide par des rôles complémentaires |
| `b-village/` | Village à faire grandir | la progression collective visible, sans points individuels |
| `c-conseil/` | Conseil de famille | l'autonomie et l'adhésion des 11-12 ans, presque sans fiction |
| `d-tableau/` | Tableau de points | le témoin : points contre privilèges (hypothèse H1) |

## 1. Scénario imposé
`commun/scenario.js` décrit la famille (Nina, 8 ans ; Malo, 11 ans ; Claire et
Karim, parents joueurs) et sept jours d'événements. Chaque prototype le charge
sans le modifier et doit montrer ce que son option fait de **chaque**
événement, y compris quand la réponse est « rien, volontairement ».

La semaine contient exprès des moments difficiles : un refus, une tâche ratée
par un parent, une tâche déclarée mais pas faite, une dispute, une aide
spontanée, une plainte d'injustice liée à l'âge.

## 2. Ce que chaque prototype doit montrer
1. **L'accueil familial** : ce qu'on voit en passant devant la tablette.
2. **La semaine jouée jour par jour**, avec un bouton pour avancer d'un jour et
   un autre pour recommencer.
3. **Une saisie manuelle** : ajouter une contribution en moins de 10 secondes.
4. **Un choix réel fait par un enfant** (tâche, moment, rôle ou privilège).
5. **La réponse à un raté ou à un refus.**
6. **Les parents joueurs**, soumis aux mêmes règles visibles.
7. **Le rituel du dimanche**, qui doit se passer surtout hors écran.
8. **La semaine 12** : une vue de ce que devient le système quand il s'efface.
9. **« Pourquoi ? »** : une aide courte, accessible partout, qui explique la
   règle appliquée avec des mots d'enfant de 8 ans.

## 3. Contraintes techniques
- Trois fichiers par option : `index.html`, `style.css`, `app.js`. HTML, CSS et
  JavaScript simples : ni bibliothèque, ni compilation, ni module ES.
- Charger le scénario par `<script src="../commun/scenario.js"></script>` avant
  `app.js`. La page doit fonctionner ouverte directement depuis le disque.
- Aucune requête réseau : polices du système, images en SVG ou en CSS.
- Tablette en paysage, 1024 × 768, tactile : cibles d'au moins 48 px, aucune
  information accessible seulement au survol. Rester lisible à 768 × 1024.
- État conservé dans `localStorage`, clé préfixée par le nom du dossier
  (`a-equipage:`…).
- Texte lisible à 8 ans : phrases courtes, icône accompagnée d'un mot, contraste
  suffisant, information jamais portée par la seule couleur.

## 4. Règles de conception
Les 7 principes de `docs/recherche/cadre-theorique.md` s'appliquent aux options
A, B et C.

**L'option D est un témoin** : elle est dispensée des principes 2 (monnaies
séparées), 6 (métaphore) et 7 (effacement). Elle doit être développée avec autant
de soin que les autres : un témoin bâclé ne prouverait rien. Pour ne tester
qu'une seule chose, elle n'a ni classement entre enfants ni argent réel.

Interdits pour toutes les options :
- classement entre frère et sœur, humiliation, échec affiché publiquement ;
- séries à ne pas casser, compte à rebours, tirage au sort payant, notifications
  culpabilisantes ;
- surveillance d'un enfant à son insu ;
- reprise des noms, classes ou visuels de Classcraft ou d'un autre jeu existant.

## 5. Livrables

| Fichier | Auteur | Contenu |
|---|---|---|
| `<option>/CONCEPTION.md` | le coéquipier de l'option | une page, structure ci-dessous |
| `critique/DEBAT.md` | le critique | objections, réponses, points non résolus |
| `<option>/index.html`, `style.css`, `app.js` | le coéquipier de l'option | le prototype |
| `critique/EVALUATION.md` | le critique | la grille SDT appliquée aux quatre options |
| `COMPARAISON.md` | le responsable | synthèse pour Rémi, deux pages au plus |

**Structure de `CONCEPTION.md`** : l'idée en trois phrases ; une journée type ;
la règle pour chacun des 5 types de comportements ; la réponse aux six moments
difficiles ; ce que fait le parent ; la semaine 12 ; ce qui pourrait échouer ;
puis, après le débat, ce qui a changé.

## 6. Évaluation
Appliquer la grille SDT (7 critères, −1 / 0 / +1, avec ses critères
éliminatoires) aux quatre options de la même façon. Chaque note cite un moment
précis du scénario. Le critique ne part pas du principe que D doit perdre : si
le témoin fait mieux sur un critère, il l'écrit.

Un avis d'agent n'est **pas** une preuve : la grille sert à préparer l'essai avec
de vrais enfants, pas à le remplacer. `COMPARAISON.md` se termine donc par les
questions à observer pendant cet essai.

## 7. Un prototype est terminé quand
- les neuf éléments du §2 sont présents ;
- les sept jours se jouent jusqu'au bout, puis recommencent, sans erreur ;
- `node --check app.js` passe ;
- la page a été ouverte dans un navigateur, ou son auteur dit clairement qu'elle
  ne l'a pas été.
