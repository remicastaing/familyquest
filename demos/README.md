# Démonstrateurs FQ

Cinq démonstrateurs cliquables, un par option de réalisation décrite dans
`docs/conception/`. Chacun fait vivre la mécanique complète de son option
dans la famille fictive de son récit, pour que l'on puisse **voir et
essayer** ce que racontent les documents, puis choisir ou combiner.

| Dossier | Option | Famille du récit | Dossier de réalisation |
|---|---|---|---|
| `option-1-equipage/` | L'Équipage | Morel | `docs/conception/realisation/option-1-dossier.md` |
| `option-2-monde-commun/` | Le Monde commun | Lefèvre | `docs/conception/realisation/option-2-dossier.md` |
| `option-3-conseil/` | Le Conseil | Benali-Rousseau | `docs/conception/realisation/option-3-dossier.md` |
| `option-4-compagnonnage/` | Le Compagnonnage | Garnier | `docs/conception/realisation/option-4-dossier.md` |
| `option-5-comptoir/` | Le Comptoir | Petit-Diallo | `docs/conception/realisation/option-5-dossier.md` |

Pages hébergées (privées, ouvrables par leur seul propriétaire depuis
l'application Claude) :

| Option | Page | Récit | Recette |
|---|---|---|---|
| 1 L'Équipage | <https://claude.ai/artifact/9PbbV3zuCyyBCXV1AFfPoL> | 34 pas | `option-1-equipage/RECETTE.md` |
| 2 Le Monde commun | <https://claude.ai/artifact/N3zbWLJxwSp5HTdyEcFqhY> | 30 pas | `option-2-monde-commun/RECETTE.md` |
| 3 Le Conseil | <https://claude.ai/artifact/965L1vouhvFHAJWx38V2oF> | 35 pas | `option-3-conseil/RECETTE.md` |
| 4 Le Compagnonnage | <https://claude.ai/artifact/BzUxfXj2wm4DaYK2Nb2X3S> | 35 pas | `option-4-compagnonnage/RECETTE.md` |
| 5 Le Comptoir | <https://claude.ai/artifact/AC6zMf2hycCDVF3F3wLaXM> | 33 pas | `option-5-comptoir/RECETTE.md` |

Chaque dossier contient un `README.md` (visite conseillée, ce qui est réel,
ce qui est simulé, limites connues) et un `RECETTE.md` (ce qui a été
vérifié, ce qui ne l'a pas été).

Ce sont des **démonstrateurs**, pas des produits : aucune donnée réelle,
aucun compte, aucun serveur. Les familles sont fictives.

## Ouvrir un démonstrateur

Double-cliquer sur `index.html` dans le dossier de l'option : tout
fonctionne hors ligne, sans installation. Les tests du moteur de règles se
lancent avec `node --test tests/` depuis le dossier de l'option.

## Contrat commun

Les cinq démonstrateurs respectent le même contrat, pour être comparables.

### 1. Technique

- Site **statique** : HTML, CSS et JavaScript écrits à la main. Aucune
  étape de construction, aucune dépendance, aucun cadriciel, rien de
  minifié.
- **Scripts classiques** uniquement (`<script src="js/…">`), pas de
  modules ES, pas de `fetch` de fichiers locaux : la page doit fonctionner
  ouverte en `file://` comme hébergée.
- Aucun appel réseau. Seule exception permise : une feuille de style Google
  Fonts (`fonts.googleapis.com`), avec des polices système de repli
  crédibles ; la page doit rester belle sans elle.
- Images : **SVG en ligne** ou dessinées en CSS. Aucune image distante,
  aucun fichier binaire.
- Structure d'un dossier :

  ```
  option-N-nom/
    index.html
    css/              feuilles de style
    js/engine.js      moteur de règles : fonctions pures, aucun accès au DOM
    js/data.js        famille, catalogues, scénario du récit
    js/…              interface
    tests/            tests du moteur (node --test) et test de parcours (Playwright)
    README.md         ce qui est fait, ce qui est simulé, comment l'essayer
    STATUS.md         liste de contrôle d'avancement, tenue à jour
    RECETTE.md        résultat de la recette indépendante
  ```
- `js/engine.js` et `js/data.js` s'exposent à la fois comme variables
  globales du navigateur et par `module.exports`, pour être testés par Node.

### 2. Compatibilité avec la publication en page hébergée

Les démonstrateurs sont aussi publiés comme pages privées ; le cadre
d'affichage interdit certaines choses. Donc :

- jamais `alert`, `confirm`, `prompt`, `window.print`, `window.open` ni
  téléchargement déclenché par la page : les dialogues sont construits dans
  la page ;
- ni micro, ni caméra, ni géolocalisation, ni presse-papiers en lecture ;
- `localStorage` peut manquer ou lever une erreur : tout accès est protégé
  par `try/catch` et le démonstrateur fonctionne entièrement sans ;
- si l'on route sur l'ancre, uniquement des noms simples (`#veillee`,
  jamais `#/chemin` ni `#cle=valeur`), et aucun des mots `settings`,
  `sidebar`, `customize`, `upgrade`, `downloads` ;
- `index.html` commence par `<!DOCTYPE html>`, porte un `<title>` suivi
  immédiatement d'une balise `<meta name="claude:search" content="…">` de
  deux à quatre phrases simples (moins de 600 caractères) qui décrit la
  page sans nommer personne ;
- balise `viewport` classique, sans `viewport-fit=cover`.

### 3. Ce que chaque démonstrateur donne à voir

- **La famille du récit**, déjà installée (fin du jour J0), avec ses
  réglages, tels que le document de l'option les raconte.
- **Tous les écrans** décrits dans la section 3 de l'option, avec la
  mécanique réelle : chaque geste passe par le moteur de règles et les
  compteurs affichés en découlent. Rien n'est affiché « en dur ».
- **Le rituel hebdomadaire** en mode guidé, jouable de bout en bout.
- **Le mode Récit** : on avance pas à pas dans la chronique de la famille
  (J0, puis lundi à dimanche de la première semaine, puis mois 1, 3, 6 et
  12). À chaque pas, une légende courte (deux phrases au plus, plus une
  réplique éventuelle) raconte ce qui se passe, et les événements sont
  appliqués par le moteur : les chiffres à l'écran sont ceux du document.
- **Le mode Libre** : on touche un portrait pour agir à la place de
  n'importe quel membre de la famille, enfant ou parent.
- **Les étapes d'effacement** : on voit l'interface s'alléger aux dates
  prévues par l'option, jusqu'à l'état final.
- Ce qui ne peut pas être réel ici (mémo vocal, lecture d'un tableau à
  codes QR, impression du livre) est montré, et étiqueté « simulé dans ce
  démonstrateur ».

### 4. La régie

Une barre de régie, **visuellement distincte du produit** pour qu'on ne la
confonde pas avec lui, identique dans les cinq démonstrateurs :

- fixée en bas de l'écran, repliable, fond anthracite `#1f2329`, texte
  `#f2f2f0`, police système, hauteur 56 px dépliée ; repliée, il reste une
  pastille « Régie » ;
- de gauche à droite : l'étiquette « Démonstrateur — famille fictive », la
  date simulée, le sélecteur **Récit / Libre**, les boutons **◀ Précédent**
  et **Suivant ▶** du récit avec le numéro du pas (« 7 / 24 »), le menu
  **Aller à…** (J0, chaque jour de la semaine 1, mois 1, 3, 6, 12), et en
  mode Libre **Jour suivant** et **Semaine suivante**, puis
  **Réinitialiser** ;
- la légende du pas en cours s'affiche dans un bandeau juste au-dessus de
  la régie, refermable.

### 5. Écrans et accessibilité

- Conçu d'abord pour une tablette en paysage (1180 × 820) ; utilisable
  sur un téléphone en portrait (390 × 844). L'option 4, dont la famille n'a
  pas de tablette, est conçue d'abord pour le téléphone.
- Cibles tactiles d'au moins 44 px, contrastes lisibles, focus visible,
  `prefers-reduced-motion` respecté.
- Tout le texte en français, dans le ton propre à l'option.

### 6. Qualité

- Tests du moteur : ils rejouent la première semaine du récit et
  vérifient que les totaux sont ceux du document. Si le document se trompe,
  on corrige le document et on le note.
- Test de parcours : la page se charge sans erreur de console, le mode
  Récit se joue jusqu'au dernier pas, et des captures d'écran sont prises
  au format tablette et au format téléphone.
