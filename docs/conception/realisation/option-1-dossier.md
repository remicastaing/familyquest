---
type: conception
titre: Option 1 — L'Équipage — dossier de réalisation du démonstrateur
cree_le: 2026-12-24
statut: 🟡 BROUILLON — à valider
tags: [conception, realisation, demonstrateur, option-1, equipage, phase-2]
---

# Option 1 — L'Équipage : dossier de réalisation

> 🟡 BROUILLON — à valider. Dossier de construction du démonstrateur de
> [[option-1-equipage]], à lire avec `demos/README.md` (contrat commun) et
> [[personas]]. Il fixe tout ce que le document de l'option laissait ouvert.
> Les familles sont fictives ; les valeurs marquées **(dossier)** ont été
> fixées ici parce que le récit ne les donne pas.

Conventions : un identifiant s'écrit `ainsi` ; les jours sont indexés
lundi = 0 … dimanche = 6 ; les dates sont au format `AAAA-MM-JJ`.

## 1. Périmètre du démonstrateur

**Ce qu'il montre.** L'équipage du *Narval* (les Morel : Sacha, 8 ans ;
Hugo, 11 ans ; Claire ; Julien), installé à la fin de J0, dimanche 3 janvier
2027. Les sept écrans de la section 3.12 de l'option, branchés sur un moteur
de règles pur : le Pont et sa carte marine, où **le bateau avance selon les
milles**, Mon poste, le tableau des manœuvres, le Livre de bord, le Carré
en six temps guidés, la Carte, l'Armement. Les trois unités (Souffle
plafonné à 10, milles collectifs, fanaux), les cinq rôles et leurs dix
pouvoirs, le Bosco tournant, le pavillon gris, la brèche sans nom et sa
réparation, la mise à la cape, la carte Météo hebdomadaire (douze cartes),
les escales, le mouillage automatique, et les six étapes d'effacement.

**Les deux modes.** Le mode Récit rejoue la chronique en 34 pas (section 7)
et le mode Libre laisse agir à la place de n'importe quel marin, jour après
jour, à partir de n'importe quel pas.

**Ce qu'il laisse de côté.**

- L'installation elle-même (les 45 minutes de J0) : l'état de fin de J0 est
  donné ; l'Armement se consulte et se modifie à la marge, il ne se rejoue
  pas.
- L'embarquement d'une nouvelle traversée en mode Libre (choix des rôles,
  dessin de la route) : il n'existe que par les états de saut.
- Le mousse, l'équipier à plus de cinq porteurs de rôle, les passagers, la
  garde alternée : le moteur les prévoit dans son modèle (section 4), aucun
  écran ne les met en scène.
- Tout ce qui est matériel ou sonore : voir la section 10.
- Les trois autres familles (Benali-Rousseau, Lefèvre, Petit-Diallo) :
  données seulement comme modèles de réglages (catalogue 9.14).

**Famille secondaire : jouable, en mode Libre seulement, en second lot.**
*Le Poulpe* (Élodie et Tom Garnier) réutilise les mêmes écrans et le même
moteur avec un autre jeu de données : deux rôles chacun, étape de 100
milles, postes à la semaine dès le départ. Il se charge depuis l'Armement
(« Voir un autre équipage ») et n'a pas de récit. Le constructeur le livre
**après** que tous les critères de la section 11 concernant les Morel sont
verts ; les règles qu'il met en jeu (répartition à deux, étape, étape
d'effacement 2) sont de toute façon couvertes par les tests du moteur.

## 2. Décisions d'arbitrage

Chaque ligne tranche une ambiguïté relevée à l'audit. « Corrigé » signale
que le document de l'option a été retouché en conséquence (son journal,
section 12).

| N° | Question | Décision | Raison |
|---|---|---|---|
| A01 | Arrondi de l'étape | `8 × jours de marin`, arrondi à la dizaine la plus proche, le 5 vers le haut ; calculée à l'embarquement sur la semaine type, fixe ensuite | 208 → 210, 96 → 100, 252 → 250 : seul arrondi compatible avec les cinq familles. Corrigé |
| A02 | Qu'est-ce qu'un jour de marin ? | un jour où le marin est à bord le soir ; mousse 0,5 ; équipier libre 1 ; une absence imprévue ne change pas l'étape | Julien, rentré jeudi à 19 h, compte jeudi ; 28 − 2 = 26 |
| A03 | Quels blocs le week-end ? | deux blocs marqués `weekend` par marin (enfants : matin et soir) ; le troisième n'est « pas dû » | 3 × 5 + 2 × 2 = 19. Corrigé |
| A04 | Taille d'un bloc | un à quatre gestes ; les adultes nomment leurs blocs « journée », « retour », « soir » | les postes de Claire et de Julien n'ont qu'un geste par bloc. Corrigé |
| A05 | Souffle d'un absent | seul le bloc marqué `absence` (la liaison radio) se déclare : +1 par jour au plus ; aucun quart ; sa manœuvre de fond est libre pour les autres, comme manœuvre du jour | explique les 10 Souffle de Julien vendredi. Corrigé |
| A06 | Gain au plafond | l'excédent est perdu ; l'ordre des événements compte | « le plafond oblige à s'en servir ». Corrigé |
| A07 | Souffle entre deux traversées | conservé ; gelé au mouillage, en relâche, au carénage | « rien n'est jamais remis à zéro » |
| A08 | « À sa taille ou au-dessus » | vaut pour la manœuvre du jour ; la manœuvre de fond peut être une taille en dessous si le carré l'accepte ; initiative et orpheline : aucune condition de taille | Hugo (L) vide le lave-vaisselle (M), Tom (M) met le couvert (S). Corrigé |
| A09 | Pénurie de manœuvres XL | le catalogue n'en a que quatre pour deux adultes : les Morel en ajoutent trois à l'armement (`M18` à `M20`) | variante minimale ; sans elle, un adulte n'a pas de manœuvre du jour. Corrigé |
| A10 | Une manœuvre, combien de fois par jour ? | une seule | « premier arrivé, premier servi ». Corrigé |
| A11 | Quand une manœuvre devient-elle orpheline ? | la manœuvre de fond d'un marin qui hisse le pavillon gris ou touche « je laisse filer » ; jusqu'à la fin du jour ; prise par un enfant, elle **est** son initiative du jour (+5) ; prise par un adulte, 0 mille | « qui la prend marque une initiative » |
| A12 | Initiative | une par enfant et par jour, +5 ; un adulte peut l'écrire, sans mille | 3.4 |
| A13 | Pavillon gris | un par semaine civile et par marin ; hissable jusqu'à la clôture du point du soir ; ce qui est déjà déclaré reste ; le reste du quart n'est plus dû ; les blocs de poste ne changent pas ; « d'infirmerie » : illimité, ne consomme pas le droit | Sacha gagne ses trois blocs le mardi du pavillon |
| A14 | Fond non fait, sans rien dire | à la clôture du point du soir la ligne « pas faite » est écrite, sans nom de fautif ni effet | « laisser filer » |
| A15 | Cible d'un pouvoir | jamais le porteur lui-même quand le pouvoir vise un marin ; pour *Échange de quarts*, le porteur peut être l'un des deux | règle d'or ; Sacha échange avec Hugo |
| A16 | Limites des pouvoirs | *Tous sur le pont* une fois par jour ; *Route libre* une fois par semaine, le lundi avant la clôture ; *Bien vu* une fois par ligne, jamais sur soi ; *Ration chaude* une fois par bénéficiaire et par jour ; *Veille prolongée* vendredi ou samedi ; *Table du coq* une fois par jour | évite la pompe à milles et le transfert de Souffle en boucle |
| A17 | *Bien vu* et valeur doublée | double la valeur courante de la ligne (5 → 10 ; 10 → 20 un jour de *Vent arrière*) | « double les milles » |
| A18 | *Main-forte* | ligne écrite par le Gabier, 5 milles, réputée faite par le marin aidé ; à la mesure du Gabier (manœuvre du tableau à sa taille si celle de l'aidé le dépasse) ; ne consomme pas son initiative | Sacha (S) aide Hugo (L), Tom (M) aide Élodie (XL). Corrigé |
| A19 | *Changement d'amure* | la manœuvre visée s'ajoute au quart du lendemain du marin ; 5 milles si elle est faite, rien sinon ; un seul report par manœuvre | « reporte au lendemain, sans perte » |
| A20 | *Route libre* | la carte est écartée, le Bosco en tire une autre ; la carte écartée retourne au paquet | le récit dit « Sacha retire : Calme plat ». Corrigé |
| A21 | Rôle vacant tenu par le Bosco | pouvoirs, privilège et devoir compris | Sacha, Bosco, lance *Bien vu* |
| A22 | Rotation du Bosco | âge croissant, un cran chaque lundi du calendrier, sans pause ni remise à zéro ; au point du soir, un Bosco absent est remplacé par le suivant présent, qui n'hérite pas du rôle vacant | donne Claire en semaine 3 et Hugo en semaine 10, comme le récit. Corrigé |
| A23 | Ordre de choix des rôles | tiré au sort à la traversée 1, inversé à chaque traversée | la règle est gardée ; le récit promettait à tort « tu choisis le premier ». Corrigé |
| A24 | Privilège et devoir | le privilège est en vigueur dès que le devoir du jour est déclaré, jusqu'à minuit ; Navigateur : devoir hebdomadaire, au carré | « suspendu les jours où le devoir n'est pas fait » |
| A25 | Fanal | les sept lanternes de la semaine civile ; auteur ≠ destinataire ; plusieurs mercis le même jour : un fanal ; un merci peut porter sur un geste déjà compté en milles ; aucun total cumulé | Claire remercie Sacha pour les plantes, qui étaient une initiative |
| A26 | Brèche | ni auteur ni signaleur enregistrés ; la réparation peut être signée, si son auteur le veut | « aucun nom n'est demandé » ; Julien se nomme lui-même |
| A27 | Brèche ouverte par un parent qui a levé une règle | elle se referme par la réparation de la règle constitutive `R6` (le dire, porter une proposition au carré) ; un point « à voir » est créé ; les enfants ne doivent rien | jeudi et vendredi du récit. Corrigé |
| A28 | Mise à la cape | à la troisième brèche ouverte, `position` est figée ; `cumul` continue ; dès qu'il en reste moins de trois, `position = cumul` et les escales franchies sont déclenchées | « tout est crédité » |
| A29 | « À reprendre » | le jour même, par un autre que l'auteur ; impossible sur une ligne « bien vue » ; retire les milles de la ligne ; la manœuvre redevient libre | Corrigé |
| A30 | « À voir au carré » | gèle la discussion, pas les compteurs ; le carré maintient ou retire | une ligne gelée ne doit pas servir d'arme entre frères |
| A31 | Fausse déclaration | constatée par le Bosco (le suivant s'il est partie) ou par le carré ; seuls les milles de la ligne sont retirés ; navigation à vue les trois jours civils suivants : les manœuvres du marin ne comptent qu'une fois contresignées par un contresignataire désigné aux réglages (les adultes, chez les Morel) | S4 |
| A32 | Escale | atteinte quand `position` franchit son seuil ; prévue le premier samedi ou dimanche à partir de ce jour-là où aucune autre escale n'est prévue ; « tenue » par une touche ; choisie à la majorité des présents, la voix du Bosco départage | « une seule par week-end » |
| A33 | Traversée non finie aux vacances | elle reprend à la rentrée ; l'embarquement suivant a lieu au carré qui suit l'arrivée ; l'effacement suit le calendrier, pas l'arrivée | « ne pas arriver ne coûte rien » |
| A34 | Relâche | les jours entre l'arrivée et les vacances, puis les vacances : ni quart, ni Souffle, ni carte Météo ; le Bosco tourne | 3.4 |
| A35 | Mouillage automatique | à la fin du troisième jour de suite, hors relâche, sans point du soir clos ; daté du premier jour manqué ; levé d'une touche, avec rattrapage facultatif des deux derniers jours | 3.11 et 3.15 disaient deux choses. Corrigé |
| A36 | Semaine de compte | du lundi 0 h au dimanche minuit ; le carré de 18 h ne l'arrête pas ; la position reportée est celle de l'instant | 255 au carré et 255 en fin de semaine |
| A37 | Carré non tenu | le Bosco tourne quand même, les manœuvres de fond sont reconduites, le carré peut se tenir en retard jusqu'au samedi | robustesse |
| A38 | Choix des manœuvres de fond | à tour de rôle, le prochain Bosco d'abord, puis par âge croissant ; jamais la même pour deux marins ; un marin absent du carré choisit après ; une exception par jour de semaine est possible | Hugo cuisine le samedi. Corrigé |
| A39 | Paquet Météo | tirage sans remise pendant la traversée ; toujours douze cartes : à chaque embarquement l'équipage peut en remplacer quatre par les siennes ; le Bosco fixe le jour des cartes « un jour », « un soir » | 3.9. Corrigé |
| A40 | Permissions | l'achat vaut usage, immédiat ou daté ; pas de stock ; contraintes de jour vérifiées ; « offrir » = payer pour un autre ; coucher : quinze minutes de plus au maximum par soir, toutes sources confondues | 4.6 |
| A41 | Brevet d'officier | droit acquis à 11 ans, remis n'importe quel jour par une touche d'adulte | Hugo l'avait depuis l'armement. Corrigé |
| A42 | Galon | donné à l'arrivée, pour le rôle choisi à l'embarquement ; pas pour le rôle vacant tenu comme Bosco | 3.3 |
| A43 | Étape d'effacement 2 | au temps 1 du carré, chaque marin cote ses trois blocs (3, 2 ou 1) ; crédit immédiat, plafonné ; rien au mouillage | 3.15 |
| A44 | Étape 3 | +6 Souffle chaque lundi, plafond 10 ; au point du soir, un verdict : belle 10, moyenne 5, en panne 0 mille **par marin présent** ; *Bien vu* vaut +5, *Tous sur le pont* +10 ; plus d'initiative comptée | « en panne » remplace « à la cape », déjà pris. Corrigé |
| A45 | Étape 4 | saisie le dimanche seulement ; au carré, « étape tenue ? » : oui = + une étape de milles ; trois cartes de pouvoir par marin et par semaine, sans coût ; le Souffle (+6 par semaine) ne sert plus qu'aux permissions ; les mercis sont saisis le dimanche avec leur jour | 3.15, S11 |
| A46 | Étape 5 | ni milles ni Souffle ; position « à l'estime » (semaine *k* sur 6 de la route) ; pouvoirs sur parole ; neuf cartes Météo (sans les trois cartes à milles) | « navigation sans instruments » |
| A47 | Étape 6 | mode journal : Livre lisible, mercis, impression simulée | 3.15 |
| A48 | Allègement anticipé | avance d'une étape ; à chaque embarquement, étape = max(étape courante, étape prévue) | les Morel passent à l'étape 3 le 14 mars et y restent à la traversée 3 |
| A49 | Milles par marin | jamais affichés ; ils n'existent que dans les états attendus des tests | 3.2 ; le récit les donne en narrateur |
| A50 | Sablier de console | visible sur le Pont et sur Mon poste ; simulé en accéléré ; un dépassement **propose** une brèche, ne l'ouvre jamais seul | S10 |
| A51 | Trêve | un minuteur de cinq minutes, rien d'écrit | « rien n'est enregistré » |
| A52 | Erreur de doigt | l'auteur d'une ligne peut l'annuler le jour même | saisie à un doigt |
| A53 | Défi de traversée, caps personnels | affichés sur la Carte, cochés « tenu » au carré ; aucun compteur | 3.4 |
| A54 | Calendrier scolaire | hypothèse **(dossier)** : zone B ; dates des traversées en 9.11 | le dernier dimanche avant les vacances d'hiver est bien le 14 février |
| A55 | Chiffres des traversées 2 à 5 | fixés ici **(dossier)**, cohérents avec les règles | le document ne chiffre que la traversée 1 |
| A56 | Vocabulaire | « devoir » et « privilège du rôle » (et non « de poste ») ; « livre de bord » partout | « poste » désigne les routines. Corrigé |

**Choix jugé fragile, gardé tel quel.** L'ordre inversé (A23) ne donne
jamais à Sacha le premier choix en cinq traversées ; une rotation d'un cran
serait plus équitable. La règle de l'option est conservée ; la remarque est
laissée à la décision de Rémi.

## 3. Modèle de données

L'état est un objet JSON sérialisable ; le moteur n'y lit ni horloge ni
hasard (le tirage Météo prend la carte en paramètre ou la première de
`paquet.pioche`).

```jsonc
{
  "version": 1,
  "famille": "morel",
  "bateau": { "nom": "Le Narval", "portAttache": "Saint-Malo" },
  "date": "2027-01-03",            // date simulée, jour courant
  "premierLundi": "2027-01-04",    // origine du numéro de semaine
  "mode": "navigation",            // navigation | mouillage | relache | carenage | desarme
  "effacement": 1,                 // étape d'effacement, 1 à 6 (9.12)

  "membres": [{
    "id": "sacha", "prenom": "Sacha", "naissance": "2018-09-12",
    "adulte": false, "statut": "marin",     // marin | mousse | equipier_libre
    "taille": "S",                           // dérivée de l'âge, recalculée au changement de jour
    "pavillonSignal": "S",                   // marque visuelle (6.4)
    "role": "gabier",                        // rôle choisi à l'embarquement, ou null
    "souffle": 5,
    "blocs": [
      { "id": "matin",  "nom": "Poste du matin",  "gestes": ["levé", "habillé", "dents", "sac prêt à 7 h 40"], "weekend": true,  "absence": false },
      { "id": "retour", "nom": "Poste du retour", "gestes": ["goûter rangé", "cartable vidé", "devoirs faits avant le dîner"], "weekend": false, "absence": false },
      { "id": "soir",   "nom": "Poste du soir",   "gestes": ["douche", "linge au panier", "dents", "lumière à 20 h 30"], "weekend": true,  "absence": false }
    ],
    "fond": "M01", "fondExceptions": {},     // { "5": "M13" } = le samedi
    "galons": [],                            // [{ "role": "gabier", "traversee": 1 }]
    "brevetOfficier": false,
    "capPersonnel": { "id": "C01", "tenu": false },
    "teteATeteUtilise": false,
    "navigationAVueJusquAu": null,           // date incluse, ou null
    "cartesPouvoir": 0                       // étape 4 : cartes restantes cette semaine
  }],

  "reglages": {
    "milleParManoeuvre": 5, "milleParJourDeMarin": 8,
    "souffleDepart": 5, "soufflePlafond": 10,
    "etapesParTraversee": 6,
    "console": { "semaine": 30, "weekend": 60 },
    "carre": { "jour": 6, "heure": "18:00" },
    "pointDuSoir": "fin du dîner",
    "permissionsActives": true,
    "contresignataires": ["claire", "julien"],
    "mouillageSiAbsent": [],                  // marins dont l'absence met le bateau au mouillage (Garnier : ["tom"])
    "tableau": ["M01","M02","M03","M04","M06","M07","M08","M09","M10","M11","M12","M13","M14","M15","M16","M17","M18","M19","M20"]
  },

  "presence": {
    "semaineType": { "julien": [true, false, false, true, true, true, true] },  // absent mardi, mercredi ; les autres : toujours présents
    "exceptions": [],                         // [{ "qui": "julien", "du": "2027-01-19", "au": "2027-01-21" }]
    "relaches": [{ "du": "2027-02-15", "au": "2027-03-07", "motif": "relâche, puis vacances d'hiver" }]
  },

  "traversee": {
    "numero": 1, "nom": "Cap sur l'Islande", "carte": "detail_nord",
    "route": [ { "id": "saint_malo", "nom": "Saint-Malo", "seuil": 0 }, { "id": "ouessant", "nom": "Ouessant", "seuil": 210 } /* … 9.10 */ ],
    "etape": 210, "departCumul": 0,
    "debut": "2027-01-04", "arriveeLe": null,
    "ordreChoix": ["hugo", "sacha", "claire", "julien"],
    "defi": { "id": "D01", "tenu": false }
  },

  "navire": { "cumul": 0, "position": 0, "aLaCape": false,
              "mouillage": null },            // { "depuis": "2027-03-09", "motif": "automatique" }

  "semaine": {
    "numero": 0, "lundi": null,
    "bosco": "sacha", "roleVacant": "vigie",
    "milles": 0,
    "fanaux": [false, false, false, false, false, false, false],
    "pavillons": {},                          // { "sacha": "2027-01-05" }
    "meteo": { "carte": null, "jour": null, "ecartee": null, "routeLibre": false, "declenchee": false, "texteLibre": null },
    "pointsDuSoir": [false, false, false, false, false, false, false],
    "carreTenu": false
  },

  "jour": {                                   // remis à neuf à chaque changement de jour
    "blocs": {},                              // { "sacha": ["matin", "retour"] }
    "devoirs": [],                            // ["sacha:vigie"]
    "initiatives": [],                        // ["sacha"]
    "orphelines": [],                         // ["M01"]
    "reports": [],                            // manœuvres dues aujourd'hui par Changement d'amure : [{ "qui": "hugo", "manoeuvre": "M09" }]
    "echanges": [],
    "tousSurLePont": false, "tableDuCoq": false,
    "rations": [],                            // bénéficiaires du jour
    "verdict": null,                          // étape 3 : belle | moyenne | en_panne
    "sabliers": {}                            // { "hugo": { "ecoule": 50, "du": 30 } } — simulé
  },

  "reglement": [ { "id": "R1", "texte": "Un seul coup de sifflet par chose et par jour", "qui": "tous, parents d'abord", "reparation": "s'excuser et laisser faire", "origine": "defaut", "amendements": [] } /* … 9.5 */ ],
  "breches": [],                              // [{ "id": "B1", "regle": "R3", "ouverteLe": "2027-01-07", "refermeeLe": null, "reparation": null, "signeePar": null }]
  "aVoir": [],                                // [{ "id": "V1", "texte": "…", "ligne": null, "ouvertLe": "…", "decision": null }]
  "escales": [ { "point": "ouessant", "propositions": ["E02", "E03", "E01"], "choix": "E01", "atteinteLe": null, "prevueLe": null, "tenueLe": null } ],
  "paquet": { "pioche": ["brume", "calme_plat", "vent_arriere", "courrier_du_bord", "homme_a_la_mer", "dauphins", "silence_radio", "petole", "quart_inverse", "avarie_de_cambuse", "visite_au_port", "carte_blanche"], "jouees": [] },
  "historique": [],                           // un « point » par carré : [{ "semaine": 1, "date": "2027-01-10", "milles": 255, "cumul": 255, "fanaux": 4, "bosco": "sacha", "meteo": "calme_plat" }]
  "journal": [],                              // les lignes du Livre de bord (ci-dessous)
  "livreImprime": false
}
```

**Une ligne du journal.**

```jsonc
{ "n": 12,                    // numéro d'ordre, croissant, jamais réutilisé
  "date": "2027-01-06",
  "type": "manoeuvre",        // un des types d'événements de 4.2
  "par": "hugo",              // absent pour une brèche
  "manoeuvre": "M06", "genre": "fond",     // paramètres de l'événement
  "milles": 10,               // effet collectif crédité par la ligne (0 s'il n'y en a pas)
  "souffle": { "sacha": -3 }, // variations de Souffle causées par la ligne, s'il y en a
  "statut": "faite",          // faite | a_reprendre | retiree | en_attente (contresignature) | annulee
  "marques": ["bien_vu"] }    // bien_vu, a_voir, main_forte_pour:hugo, orpheline
```

Invariants que les tests vérifient : `navire.cumul` = somme des `milles`
des lignes non retirées ; `0 ≤ souffle ≤ 10` ; `position ≤ cumul` ;
`position = cumul` sauf à la cape ; aucune ligne ne porte de total par
marin.

**État initial des Morel (fin de J0).** Les champs non cités valent ceux du
gabarit ci-dessus.

| Champ | Sacha | Hugo | Claire | Julien |
|---|---|---|---|---|
| `naissance` **(dossier)** | 2018-09-12 | 2015-11-20 | 1985-04-02 | 1983-06-17 |
| âge à J0, `taille` | 8 ans, S | 11 ans, L | 41 ans, XL | 43 ans, XL |
| `pavillonSignal` | S | H | C | J |
| `role` | gabier | navigateur | barreur | coq |
| `souffle` | 5 | 5 | 5 | 5 |
| `fond` | `M01` couvert | `M06` lave-vaisselle (une taille en dessous, accepté) | `M16` lessive complète | `M14` dîner |
| `capPersonnel` | `C01` | `C03` | `C05` | `C04` |
| `brevetOfficier` | non | non (droit acquis, pas encore remis) | — | — |

| Marin | Bloc 1 | Bloc 2 | Bloc 3 |
|---|---|---|---|
| Sacha | `matin` ✦ : levé, habillé, dents, sac prêt à 7 h 40 | `retour` : goûter rangé, cartable vidé, devoirs faits avant le dîner | `soir` ✦ : douche, linge au panier, dents, lumière à 20 h 30 |
| Hugo | `matin` ✦ : levé, habillé, dents, sac prêt à 7 h 45 | `retour` : goûter rangé, cartable vidé, devoirs faits avant le dîner | `soir` ✦ : douche, linge au panier, dents, lumière à 21 h 15 |
| Claire | `journee` ✦ : ne pas refaire derrière un marin — dire « à reprendre » ou laisser | `retour` : dix minutes assise en rentrant, avant toute tâche | `soir` ✦ : écran éteint à 22 h 30 |
| Julien | `journee` ✦ : « je ne change pas de cap tout seul » | `retour` : mes affaires rangées en rentrant (chaussures, veste, sacoche) | `soir` ✦ ⚓ : téléphone professionnel dans la cale de 18 h 30 à 20 h 30 — en déplacement : liaison radio à 19 h 30 |

✦ = `weekend: true` ; ⚓ = `absence: true`.

Autres valeurs de J0 : `semaine.numero` 0, `semaine.bosco` `sacha`,
`semaine.roleVacant` `vigie` ; `traversee.etape` 210 ; route en 9.10 ;
`reglement` = `R1` à `R5` et `R6` (9.5) ; `escales[0]` = Ouessant, choix
`E01` (tournoi de console à quatre) ; `paquet.pioche` dans l'ordre donné
plus haut (Brume, puis Calme plat : c'est le tirage du lundi) ; journal
vide ; `historique` vide.

## 4. Règles formalisées

### 4.1 Forme du moteur

`js/engine.js` expose un objet `FQ` (variable globale et `module.exports`).
Aucune fonction ne touche au DOM, à l'horloge ni à `Math.random`.

| Fonction | Entrées | Retour |
|---|---|---|
| `FQ.creerEtat(donneesFamille)` | un jeu de données de `js/data.js` | l'état de fin de J0 |
| `FQ.appliquer(etat, evenement)` | état, événement `{ type, … }` | `{ etat, ligne, erreur }` : un **nouvel** état (l'ancien n'est jamais modifié) ; en cas de refus, `etat` inchangé et `erreur = { code, message }`, message en français, prêt à afficher |
| `FQ.rejouer(etat, evenements)` | état, liste | état final ; s'arrête à la première erreur et la renvoie |
| `FQ.peut(etat, evenement)` | état, événement | `null` si permis, sinon l'erreur ; sert à griser les boutons |
| `FQ.vue(etat)` | état | les compteurs dérivés affichés (4.4) |
| `FQ.calculerEtape(membres, presence)` | — | milles d'une étape |
| `FQ.joursDeMarin(membres, presence)` | — | nombre, demi-marins compris |
| `FQ.bosco(etat, numeroSemaine)` | — | identifiant du Bosco |
| `FQ.rolesDe(etat, idMembre)` | — | liste des rôles tenus cette semaine (rôle choisi, rôle vacant si Bosco) |
| `FQ.repartirRoles(porteurs, choix, bosco)` | — | attribution selon l'effectif (R03) |
| `FQ.positionSurRoute(traversee, position)` | — | `{ segment, fraction, prochaine, resteAvant }` |
| `FQ.manoeuvresDuJour(etat, idMembre)` | — | pour chaque manœuvre du tableau : `libre`, `prise`, `reservee`, `sous_ta_taille`, `orpheline` |

Messages d'erreur : voir 9.13 (`ERR_…`).

### 4.2 Types d'événements

Vocabulaire commun au mode Récit et au mode Libre. `par` désigne toujours
le marin qui agit. Sauf mention, l'événement écrit une ligne au journal.

| Type | Paramètres | Effet résumé | Règle |
|---|---|---|---|
| `passer_au_jour_suivant` | — | avance `date` d'un jour ; changement de semaine le lundi | R20, R21 |
| `tirer_meteo` | `carte?`, `jour?` | la carte de la semaine | R17 |
| `fixer_jour_meteo` | `jour` (date) | fixe le jour d'une carte « un jour » | R17 |
| `declencher_meteo` | `texte?` | *Homme à la mer* (+10), *Carte blanche* (texte) | R17 |
| `declarer_bloc` | `par`, `bloc`, `jour?` (rattrapage) | +1 Souffle | R04 |
| `declarer_devoir` | `par`, `role` | privilège en vigueur | R03 |
| `declarer_manoeuvre` | `par`, `manoeuvre?`, `genre` (`fond`, `jour`, `initiative`, `report`), `texte?`, `jour?` (rattrapage) | +5 milles | R05, R06 |
| `annuler_ligne` | `par`, `ligne` | défait sa propre ligne du jour | R05 |
| `laisser_filer` | `par` | la manœuvre de fond devient orpheline | R07 |
| `hisser_pavillon` | `par`, `infirmerie?` | pavillon gris | R08 |
| `lancer_pouvoir` | `par`, `pouvoir`, `cible?`, `ligne?`, `manoeuvre?`, `marins?` | selon le pouvoir | R09 |
| `prendre_permission` | `par`, `permission`, `pour?`, `le?` | −coût en Souffle | R10 |
| `ecrire_merci` | `de`, `a`, `texte`, `jour?` | fanal du jour | R11 |
| `signaler_breche` | `regle` | brèche ouverte, sans nom | R12 |
| `reparer_breche` | `breche`, `reparation?` (`R6`), `signeePar?`, `proposition?` | brèche refermée | R12, R13 |
| `dire_a_reprendre` | `par`, `ligne` | la ligne perd ses milles | R14 |
| `marquer_a_voir` | `par`, `ligne?`, `texte?` | point pour le carré | R15 |
| `trancher_a_voir` | `aVoir`, `decision` (`maintenu`, `retire`, `adopte`, `rejete`) | — | R15 |
| `constater_fausse_declaration` | `par`, `ligne` | milles retirés, navigation à vue | R16 |
| `contresigner` | `par`, `ligne` | crédite une ligne en attente | R16 |
| `clore_point_du_soir` | `par` | clôt la journée | R19 |
| `juger_journee` | `verdict` | étape 3 : milles du jour | R24 |
| `tenir_escale` | `point` | escale tenue | R18 |
| `lever_l_ancre` | `par`, `rattrapage?` | fin du mouillage | R22 |
| `mettre_au_mouillage` | `par` | mouillage volontaire | R22 |
| `repondre_mouillage` | `reponse` (`lever`, `alleger`, `rester`) | question du carré | R22, R26 |
| `ouvrir_carre` | — | début du carré | R23 |
| `reporter_position` | `par` | point de la semaine sur la Carte | R23 |
| `evaluer_postes` | `par`, `notes` (`[3,2,1]`) | étape 2 : Souffle de la semaine | R24 |
| `juger_etape` | `tenue` (booléen) | étape 4 : + une étape | R24 |
| `choisir_fond` | `par`, `manoeuvre`, `jour?` | manœuvre de fond | R23 |
| `proposer_escales` | `par`, `point`, `propositions` (3) | — | R18 |
| `choisir_escale` | `point`, `choix` | — | R18 |
| `modifier_reglement` | `action` (`ajouter`, `amender`, `retirer`), `regle` | — | R13 |
| `cocher_defi`, `cocher_cap` | `par?` | « tenu » | R23 |
| `passer_le_sifflet` | — | clôt le carré | R23 |
| `remettre_brevet` | `a` | brevet d'officier | R25 |
| `tete_a_tete` | `par`, `avec` | une fois par traversée | R10 |
| `declarer_absence` | `qui`, `du`, `au` | exception de présence | R02 |
| `lancer_sablier`, `arreter_sablier` | `par`, `minutes` | simulé ; propose une brèche | R12 |
| `choisir_role_vacant` | `par` (Bosco), `role` | à trois porteurs : le rôle vacant de la semaine | R03 |
| `alleger` | — | pendant un carré : étape d'effacement suivante | R26 |
| `embarquer` | `traversee`, `roles`, `defi`, `caps`, `cartesEcrites?` | nouvelle traversée | R27 |
| `ouvrir_carenage`, `desarmer`, `imprimer_livre` | `garde?`, `abandonne?` | fin de saison, fin du jeu | R26 |

### 4.3 Les règles

Chaque règle donne : ce qu'elle lit, ce qu'elle change, ses bornes, et un
exemple tiré du récit.

**R01 — Étape.** `calculerEtape` : `E = arrondi10(8 × J)`,
`arrondi10(x) = floor((x + 5) / 10) × 10`, où `J = Σ sur les marins du
nombre de jours présents dans presence.semaineType` (mousse : 0,5 par
jour ; si la présence suit un cycle de deux semaines, moyenne des deux).
Calculée à `embarquer`, stockée dans `traversee.etape`. Seuil de l'escale
*i* = `i × E`. Exemples : Morel 26 → 208 → **210** ; Garnier (14 + 10) / 2
= 12 → 96 → **100** ; Benali-Rousseau 28 → **220** ; Lefèvre 31,5 → 252 →
**250** ; Petit-Diallo (35 + 21) / 2 = 28 → **220**.

**R02 — Présence.** `estPresent(etat, id, date)` : vrai si
`semaineType[id][jour]` n'est pas faux et qu'aucune exception ne couvre la
date. Un absent ne peut ni `declarer_manoeuvre`, ni hisser le pavillon, ni
recevoir une *Ration chaude* ; il peut `declarer_bloc` sur son seul bloc
`absence`, et `ecrire_merci`. Exemple : mardi 5, Julien déclare `soir`
(liaison radio) : 7 → 8.

**R03 — Rôles et Bosco.** `bosco(etat, n) = ordre[(n − 1) mod k]`, `ordre`
= les membres non mousses par âge croissant, `k` leur nombre, `n` le
numéro de semaine calendaire (`n = floor((date − premierLundi) / 7) + 1`).
`repartirRoles` selon le nombre `p` de porteurs (marins ayant choisi un
rôle) :

| `p` | Attribution | Rôle vacant du Bosco |
|---|---|---|
| 2 | deux rôles chacun (« navigation en double ») | le cinquième |
| 3 | un rôle chacun | l'un des deux restants, choisi par le Bosco le lundi (événement `choisir_role_vacant`, paramètre `role`) |
| 4 | un rôle chacun | le cinquième |
| 5 | un rôle chacun | aucun |
| > 5 | non géré : `ERR_EFFECTIF` | — |

`rolesDe(etat, id)` = rôle(s) choisi(s) + `semaine.roleVacant` si `id` est
le Bosco. Un équipier libre n'a ni rôle ni pouvoir, mais reste dans l'ordre
du Bosco. Devoir : `declarer_devoir` ajoute `"id:role"` à `jour.devoirs` ;
le privilège de ce rôle est « en vigueur » si la clé est présente, sinon
« en attente du devoir ». Exemple : semaine 1, `rolesDe(sacha)` =
`[gabier, vigie]` ; semaine 2, `rolesDe(hugo)` = `[navigateur, vigie]`.

**R04 — Bloc de poste (étape 1).** `declarer_bloc` : refusé si le bloc est
déjà dans `jour.blocs[par]`, si c'est le week-end et que `weekend` est
faux, si le marin est absent et que `absence` est faux, si `effacement ≥ 2`
ou si `mode ≠ navigation`. Effet : `souffle = min(10, souffle + 1)` ; la
ligne note le gain réel (0 au plafond, avec la marque `plafond`). Exemple :
lundi, Hugo déclare `retour` et `soir`, pas `matin` : 1 → 3.

**R05 — Manœuvre.** `declarer_manoeuvre` avec `genre` :

- `fond` : `manoeuvre` doit être `fondDuJour(par)` (= `fondExceptions[jour]`
  ou `fond`), ou la manœuvre reçue par un *Échange de quarts* ; refusé si
  pavillon hissé ou `laisser_filer` aujourd'hui.
- `report` : une manœuvre inscrite pour ce marin dans `jour.reports`
  (*Changement d'amure* de la veille) ; elle s'ajoute au quart du jour.
- `jour` : au tableau, non faite aujourd'hui, non réservée comme fond d'un
  marin présent, non orpheline, de taille ≥ celle du marin (ordre S < M < L
  < XL) ; une seule manœuvre `jour` par marin et par jour.
- `initiative` : voir R06.

Effet : ligne à `milles = valeurDuJour` (5 ; 10 un jour de *Vent arrière*),
`cumul += milles`, `semaine.milles += milles`, puis R18 (position). En
navigation à vue (R16), la ligne est `en_attente` et ne crédite rien.
`annuler_ligne` : par l'auteur, le jour même, sur une ligne `manoeuvre` ou
`bloc` non « bien vue » ; retire exactement ce que la ligne avait donné (le
Souffle ne descend pas sous 0). Exemple : lundi, neuf lignes de 5 milles :
45.

**R06 — Initiative.** Enfants (`adulte = false`, non mousse) : une par
jour (`jour.initiatives`), +valeurDuJour. `manoeuvre` peut être une
manœuvre libre du tableau, une orpheline (marque `orpheline`), ou `null`
avec un `texte` (« j'ai vu que… alors j'ai… »). Adultes : la ligne est
écrite avec `milles = 0`. Exemples : lundi, Sacha arrose les plantes
(`M04`) ; mardi, Hugo prend le couvert orphelin (`M01`).

**R07 — Laisser filer.** `laisser_filer` : la manœuvre de fond du jour
rejoint `jour.orphelines` ; le marin ne peut plus la déclarer comme `fond`.
Aucune autre trace, aucun mille.

**R08 — Pavillon gris.** `hisser_pavillon` : refusé si
`semaine.pavillons[par]` existe (sauf `infirmerie: true`, qui ne l'écrit
pas) ou si le point du soir est clos. Effet : `semaine.pavillons[par] =
date` ; sa manœuvre de fond, si elle n'est pas faite, devient orpheline ;
il ne peut plus déclarer de manœuvre `fond` ni `jour` aujourd'hui (une
initiative reste possible). Les blocs ne sont pas touchés. Remise à zéro le
lundi. Exemples : Sacha mardi 5, Claire vendredi 8.

**R09 — Pouvoirs.** `lancer_pouvoir` : `pouvoir` doit appartenir à l'un des
`rolesDe(par)` ; `souffle[par] ≥ coût` (étapes 1 à 3) ; étape 4 :
`cartesPouvoir[par] ≥ 1`, pas de coût ; étape 5 : simple ligne. Le coût est
débité d'abord, puis l'effet :

| `pouvoir` | Coût | Paramètres | Vérifications | Effet sur l'état |
|---|---|---|---|---|
| `dernier_appel` | 1 | `cible` | cible ≠ par, présente | ligne seule (le second coup de sifflet est permis, le bloc compte encore) |
| `bien_vu` | 3 | `ligne` | ligne `manoeuvre` du jour, `faite`, d'un autre marin, sans marque `bien_vu` | `g = ligne.milles` ; `ligne.milles += g` ; marque `bien_vu` ; `cumul += g` (étapes 3 et 4 : `ligne` absent, `cible` requis, +5 milles) |
| `main_forte` | 3 | `cible`, `manoeuvre` | cible ≠ par, présente ; manœuvre = fond ou manœuvre du jour non faite de la cible, ou, si elle dépasse la taille du Gabier, une manœuvre libre à sa taille | ligne `manoeuvre` de +valeurDuJour, marque `main_forte_pour:cible` ; le quart de la cible est réputé fait pour cette manœuvre |
| `tous_sur_le_pont` | 4 | — | une fois par jour ; au moins deux présents | +10 milles |
| `ration_chaude` | 2 | `cible` | cible ≠ par, présente, pas déjà servie aujourd'hui | `souffle[cible] = min(10, souffle[cible] + 2)` |
| `table_du_coq` | 4 | — | une fois par jour | ligne seule ; le Pont affiche « Repas de bord ce soir » |
| `changement_d_amure` | 2 | `cible`, `manoeuvre` | cible ≠ par ; manœuvre de fond ou du jour de la cible, non faite, non déjà reportée | ajoute `{ qui, manoeuvre }` aux reports du lendemain ; aujourd'hui elle n'est ni due ni orpheline |
| `veille_prolongee` | 4 | `cible` | cible ≠ par ; vendredi ou samedi ; pas déjà quinze minutes de plus ce soir | ligne seule |
| `echange_de_quarts` | 2 | `marins` (2), `manoeuvres` (2) | deux marins présents et distincts (le porteur peut en être) ; chacune des deux manœuvres est due aujourd'hui par l'un d'eux et non faite | pour aujourd'hui, chacun doit la manœuvre de l'autre, taille levée (`jour.echanges`) |
| `route_libre` | 4 | — | lundi, point du soir non clos, `meteo.carte` non nulle, `meteo.routeLibre` faux | `meteo.ecartee = carte` ; la carte retourne en fin de `paquet.pioche` ; `meteo.carte = null` ; `routeLibre = true` ; un nouveau `tirer_meteo` est attendu |

Exemples : lundi, Hugo, `route_libre` : 5 → 1. Mercredi, Sacha, `bien_vu`
sur la ligne du lave-vaisselle d'Hugo : 10 → 7, la ligne passe de 5 à 10.
Vendredi, Julien, `ration_chaude` pour Claire : 10 → 8 et 8 → 10. Samedi,
Sacha, `tous_sur_le_pont` : 10 → 6, 195 → 205.

**R10 — Permissions.** `prendre_permission` : `reglages.permissionsActives`
vrai ; étapes 1 à 4 ; `souffle[par] ≥ coût` ; contraintes de la permission
(9.7 : jours permis, une fois par semaine, adulte seulement). `pour` = un
autre marin : c'est « offrir », même coût, même contraintes appliquées au
bénéficiaire. Effet : `souffle[par] −= coût`, ligne. `tete_a_tete` : coût
0, refusé si `teteATeteUtilise` ; remis à faux à chaque embarquement.
Exemples : mercredi, Claire, `heure_tranquille` : 10 → 4 ; samedi, Hugo,
`quart_d_heure_de_rab` : 10 → 6.

**R11 — Merci et fanal.** `ecrire_merci` : `de ≠ a` (sinon
`ERR_MERCI_A_SOI`) ; `texte` de 1 à 140 caractères. Effet :
`semaine.fanaux[jour] = true` ; aucun mille, aucun Souffle. `jour`
(facultatif) : une date de la semaine en cours, pour les étapes 4 et 5.
`vue.fanaux` = nombre de vrais. Exemple : semaine 1, mercis lundi, mardi,
vendredi, samedi : quatre fanaux sur sept.

**R12 — Brèche.** `signaler_breche` : `regle` dans `reglement` ; ajoute
`{ id, regle, ouverteLe: date }` ; la ligne du journal n'a pas de `par`.
Puis `navire.aLaCape = (brèches ouvertes ≥ 3)` ; si elle passe à vrai,
`position` reste où elle est. `reparer_breche` : `refermeeLe = date`,
`reparation` = l'identifiant de la règle dont on applique la réparation (la
règle enfreinte par défaut, `R6` si un parent avait levé la règle),
`signeePar` facultatif. Avec `R6`, `proposition` (texte) est obligatoire et
crée un point dans `aVoir`. Ensuite, si moins de trois brèches restent
ouvertes : `aLaCape = false`, `position = cumul`, escales franchies
déclenchées (R18). Exemple : jeudi, brèche `R3`, sans nom ; vendredi,
réparée par `R6`, signée Julien, proposition « veille de retour ».

**R13 — Règlement.** `modifier_reglement` n'est accepté qu'entre
`ouvrir_carre` et `passer_le_sifflet` (sinon `ERR_HORS_CARRE`). `R6` ne se
retire ni ne s'amende. Au plus six règles hors `R6`. Exemple : dimanche 10,
`amender` `R3` : « veille de retour : quinze minutes de plus le soir où
Julien rentre, si le poste du retour est tenu ».

**R14 — À reprendre.** `dire_a_reprendre` : ligne `manoeuvre` du jour,
`faite`, d'un autre marin, sans marque `bien_vu`. Effet : `statut =
a_reprendre`, `cumul −= ligne.milles`, `semaine.milles −= ligne.milles`,
`ligne.milles = 0` ; la manœuvre redevient déclarable par n'importe qui (si
c'était une manœuvre du jour, son auteur retrouve le droit d'en déclarer
une). Exemple : mercredi, lavabo d'Hugo : 75 → 70, puis refait : 75.

**R15 — À voir.** `marquer_a_voir` : ajoute un point (ligne marquée
`a_voir`, ou texte libre). Aucun compteur ne bouge. `trancher_a_voir`,
pendant le carré seulement : `maintenu` et `rejete` ferment le point ;
`retire` applique R16 à la ligne ; `adopte` ferme le point (une
proposition de règle est alors suivie d'un `modifier_reglement`).

**R16 — Fausse déclaration et navigation à vue.**
`constater_fausse_declaration` : `par` est le Bosco de la semaine (ou, si
la ligne est la sienne, le suivant dans l'ordre), ou bien l'événement
vient de `trancher_a_voir`. Effet : la ligne est `retiree`, ses milles
déduits de `cumul` (seule soustraction du jeu avec R14) ;
`navigationAVueJusquAu = date + 3 jours`. Tant que `date ≤` cette valeur,
les manœuvres de ce marin naissent `en_attente` ; `contresigner` par un
membre de `reglages.contresignataires` les passe à `faite` et crédite
leurs milles au jour de la contresignature. Les blocs ne sont pas
concernés.

**R17 — Météo.** `tirer_meteo` : par le Bosco, étapes 1 à 5, une carte
active au plus. La carte est `carte` si le paramètre est donné (mode
Récit), sinon `paquet.pioche[0]` ; elle passe de `pioche` à `jouees`.
`jour` : pour une carte « à jour libre » (9.8), le Bosco le fixe dans la
semaine en cours (`fixer_jour_meteo`), pas avant aujourd'hui. Effets
calculés : `valeurDuJour(date)` = 10 si la carte est `vent_arriere` et
`meteo.jour = date`, sinon 5 ; `petole` : au passage au mercredi, +20
milles (ligne `meteo`), et toute `declarer_manoeuvre` est refusée ce
jour-là (`ERR_PETOLE`) ; `homme_a_la_mer` : `declencher_meteo` par le
Bosco, une fois, +10 milles ; `visite_au_port` : le jour dit, un `bien_vu`
gratuit peut être lancé avec `par: "passager"`. Les autres cartes n'ont
aucun effet de compteur. Exemple : lundi 4, Brume tirée, écartée par
*Route libre*, Calme plat tiré, fixé au mardi 5.

**R18 — Position, escales, arrivée.** Après toute variation de `cumul` :
si `aLaCape` est faux, `ancienne = position`, `position = cumul`. Pour
chaque point de la route dont `departCumul + seuil` est dans `]ancienne,
position]` : `atteinteLe = date` ; `prevueLe` = le premier jour, samedi ou
dimanche, `≥ date`, d'un week-end dont ni le samedi ni le dimanche ne porte
déjà une escale prévue ou tenue (une seule escale par week-end). Si c'est le dernier point : `traversee.arriveeLe = date`,
un galon par porteur pour son rôle choisi, et `mode = relache` à partir du
lendemain. `tenir_escale` : à partir de `prevueLe`, écrit `tenueLe`.
`positionSurRoute` : `p = position − departCumul` ; `segment = min(5,
floor(p / etape))` ; `fraction = (p − segment × etape) / etape` ;
`resteAvant = (segment + 1) × etape − p`. Le bateau est dessiné à la
fraction `fraction` de la longueur **dessinée** du tronçon `segment` (6.5).
Exemples : samedi 9 janvier, 205 → 210 : Ouessant atteinte, prévue le soir
même ; dimanche 14 février, Reykjavik atteinte alors que les Féroé ont été
tenues la veille : prévue le samedi 20.

**R19 — Point du soir.** `clore_point_du_soir` : `par` est le Bosco ou, s'il
est absent, le premier présent après lui dans l'ordre. Effet :
`semaine.pointsDuSoir[jour] = true` ; chaque manœuvre de fond due et non
faite reçoit une ligne `pas_faite` (sans nom d'auteur dans le texte
affiché : « Le couvert n'a pas été mis. ») ; plus aucune déclaration pour
ce jour, hors rattrapage (R22). À l'étape 3, il exige un `juger_journee`
préalable.

**R20 — Changement de jour.** `passer_au_jour_suivant` : `date += 1` ;
`jour` remis à neuf (les reports de la veille deviennent dus) ; tailles
recalculées (anniversaire de 9 ou 11 ans : ligne « Sacha passe en taille
M ») ; `mode` mis à jour d'après `presence.relaches` ; mouillage
automatique (R22) ; `petole` (R17).

**R21 — Changement de semaine.** Si la nouvelle date est un lundi : un
point est ajouté à `historique` si le carré ne l'a pas fait ; `semaine` =
`{ numero + 1, bosco: bosco(n), roleVacant, milles: 0, fanaux: 7 × faux,
pavillons: {}, meteo vide, pointsDuSoir: 7 × faux, carreTenu: false }` ;
étapes 3 et 4 : chaque marin présent cette semaine reçoit `min(10, souffle
+ 6)` ; étape 4 : `cartesPouvoir = 3`.

**R22 — Mouillage.** Automatique : au changement de jour, si `mode =
navigation` et que les trois jours qui viennent de finir — tous en
navigation et à partir de `traversee.debut` — n'ont pas de point du soir
clos, `navire.mouillage = { depuis: premier de ces trois jours,
motif: "automatique" }`, `mode = mouillage`. Au mouillage : toute
déclaration est refusée (`ERR_MOUILLAGE`), sauf `ecrire_merci` ; rien n'est
retiré. `lever_l_ancre` : `mode = navigation`, `mouillage = null` ;
`rattrapage: true` autorise, jusqu'au prochain point du soir, des
`declarer_manoeuvre` et `declarer_bloc` portant un paramètre `jour` égal à
la veille ou à l'avant-veille. Au carré suivant un mouillage automatique,
`ouvrir_carre` met `vue.questionMouillage` à vrai ; `repondre_mouillage` :
`lever` = `lever_l_ancre` ; `alleger` = R26 puis `lever_l_ancre` ; `rester`
= le mouillage dure, la question reviendra au carré suivant. Enfin, si un
marin de `reglages.mouillageSiAbsent` est absent, le jour est au mouillage
(motif `equipage_reduit`), sans question ni compte des trois jours.

**R23 — Carré.** Séquence d'événements, dans l'ordre des six temps :

1. `ouvrir_carre` ; `reporter_position` par un porteur du rôle
   `navigateur` (à défaut le Bosco) : ajoute à `historique` `{ semaine,
   date, milles: semaine.milles, cumul, fanaux, bosco, meteo }` et vaut
   devoir du Navigateur. Étape 2 : `evaluer_postes` pour chaque présent.
   Étape 4 : `juger_etape`.
2. Lecture des mercis : aucun événement (l'écran lit le journal de la
   semaine).
3. Un `trancher_a_voir` par point ouvert ; `modifier_reglement` s'il y a
   lieu ; `cocher_defi`, `cocher_cap`.
4. `choisir_fond` : ordre = Bosco de la semaine suivante, puis âge
   croissant ; refusé si un autre marin a déjà cette manœuvre
   (`ERR_FOND_PRIS`) ou si elle est plus d'une taille en dessous de celle du
   marin ; `jour` facultatif pour une exception d'un jour. Hors carré,
   `choisir_fond` n'est accepté que le dimanche après `ouvrir_carre` ou le
   lundi, pour un marin qui n'a pas encore choisi.
5. `proposer_escales` par le Navigateur, si son devoir est fait, pour la
   prochaine escale sans choix (trois identifiants de 9.9), puis
   `choisir_escale`.
6. `passer_le_sifflet` : `semaine.carreTenu = true`. Le Bosco ne change
   qu'au lundi (R21).

**R24 — Comptes allégés.** Étape 2, `evaluer_postes` : `notes` = trois
valeurs parmi 3 (tenu), 2 (à moitié), 1 (pas tenu) ; `souffle = min(10,
souffle + somme)`, une fois par marin et par semaine. Étape 3,
`juger_journee` : `milles = bareme[verdict] × nombre de marins présents ce
jour` (demi-marin : 0,5, arrondi au multiple de 5 supérieur), barème belle
10, moyenne 5, en panne 0, doublé si *Vent arrière* ce jour ; une fois par
jour ; à cette étape `declarer_manoeuvre` et `declarer_bloc` sont refusés.
Étape 4, `juger_etape` : `tenue: true` ajoute `traversee.etape` milles
(ligne `etape`) ; `false` n'ajoute rien ; une fois par carré. Exemple :
mercredi 7 avril, belle journée à trois présents : +30.

**R25 — Âge.** `age(naissance, date)` en années révolues. Taille : < 7
mousse ; 7–8 S ; 9–10 M ; 11–17 L ; adulte XL. `remettre_brevet` : refusé
avant 11 ans ; `par` adulte.

**R26 — Effacement.** `effacement` vaut 1 à 6 (9.12). `repondre_mouillage:
alleger` et l'événement `alleger` (pendant un carré) font `effacement =
min(6, effacement + 1)`. `embarquer` fait `effacement = max(effacement,
etapePrevue(numeroTraversee))`. `ouvrir_carenage` : `mode = carenage`.
`desarmer` : `effacement = 6`, `mode = desarme`, `garde` et `abandonne`
copiés dans l'état pour l'écran de fin. `imprimer_livre` : `livreImprime =
true` (simulé).

**R27 — Embarquement.** `embarquer` (hors mode Libre : il ne sert qu'à
construire les états de saut et aux tests) : `traversee` = la nouvelle
route, `departCumul = cumul`, `etape = calculerEtape(…)`, `ordreChoix` =
l'ordre précédent inversé ; chaque porteur reçoit le rôle de `roles`,
refusé s'il le tenait à la traversée précédente ; `teteATeteUtilise =
false` ; `escales` = les six points de la route, sans choix ; `paquet` = les
douze cartes (au plus quatre remplacées par `cartesEcrites`), rien de
joué ; `effacement = max(effacement, etapePrevue(numero))` avec
`etapePrevue(n) = n` ; le Souffle et le cumul sont conservés.

### 4.4 Ce que `FQ.vue` calcule

| Clé | Formule | Affichée où |
|---|---|---|
| `cumulTraversee` | `position − departCumul` | Pont, Carte |
| `resteAvantEscale`, `prochaineEscale` | R18 | Pont |
| `enAttenteALaCape` | `cumul − position` | Pont, à la cape |
| `etapeSurSix` | `segment + 1` | bandeau |
| `fanaux` | nombre de vrais | Pont |
| `brechesOuvertes` | liste | Pont, Livre |
| `pavillonsHisses` | marins dont le pavillon porte la date du jour | Pont |
| `pavillonDisponible[id]` | pas d'entrée dans `semaine.pavillons` | Mon poste |
| `escaleDuSoir` | escale non tenue dont `prevueLe ≤ date` | Pont |
| `blocsDus[id]` | selon jour, présence, étape | Mon poste |
| `quart[id]` | fond du jour, manœuvre du jour, reports, échanges, état de chacun | Mon poste, tableau |
| `privileges[id]` | par rôle : en vigueur ou en attente | Mon poste |
| `questionMouillage` | R22 | Carré |
| `semaineSurSix`, `positionEstimee` | étape 5 : rang de la semaine dans la traversée, de 1 à 6 | Pont, Carte |

`vue` ne contient **aucun** total de milles par marin.

## 5. Écrans

### 5.1 Cadre commun

Tablette en paysage (1180 × 820), de haut en bas :

| Zone | Contenu | Source |
|---|---|---|
| **Bandeau de bord** (64 px) | à gauche : « *Le Narval* — Saint-Malo → Reykjavik · étape 1 sur 6 » ; au centre : la date en toutes lettres (« lundi 4 janvier ») ; à droite : « Bosco : Sacha » et la **rangée des portraits** (médaillons de 48 px) | `bateau`, `traversee`, `vue.etapeSurSix`, `date`, `semaine.bosco`, `membres` |
| **Rail** (88 px, à gauche) | sept entrées, pictogramme et mot : Le Pont, Mon poste, Manœuvres, Livre de bord, Le Carré, La Carte, L'Armement | ancres `#pont`, `#poste`, `#manoeuvres`, `#livre`, `#carre`, `#carte`, `#armement` |
| **Écran** | l'un des sept écrans | — |
| **Légende du récit**, puis **régie** | hors produit, selon le contrat commun | — |

**La rangée des portraits** est la seule identification (« chacun déclare
pour soi en touchant son portrait », ni mot de passe ni compte). Toucher un
portrait fait de ce marin l'**acteur** (état d'interface, hors moteur) et
ouvre Mon poste. Le médaillon de l'acteur est cerclé de magenta ; celui
d'un absent est hachuré, avec « en déplacement ». Sans acteur, les boutons
d'action affichent « Touche d'abord ton portrait. »

**Erreurs.** Tout refus du moteur s'affiche dans une bande en bas de
l'écran, quatre secondes, texte de `erreur.message` (9.13). Jamais de
fenêtre système.

**Téléphone (390 × 844).** Le rail devient une bande d'onglets défilante
sous le bandeau ; le bandeau se réduit au nom du bateau, à la date courte
(« lun. 4 janv. ») et aux portraits (36 px, défilants) ; chaque écran passe
sur une colonne, dans l'ordre indiqué.

### 5.2 Le Pont (`#pont`)

**But.** Ce que la tablette de la cuisine montre en permanence : où est le
bateau, ce qu'il reste à faire ensemble, l'état du bord.

| Zone | Composant | Ce qu'il affiche | Source |
|---|---|---|---|
| A. Carte (gauche, 62 %) | carte marine SVG | côtes, route, escales (passées : ancre pleine ; à venir : cercle), sillage des points du dimanche, **le bateau** à `positionSurRoute` | `traversee`, `navire.position`, `historique` |
| | marques de coque | une entaille rouge sur la coque par brèche ouverte (0 à 3) | `vue.brechesOuvertes` |
| | pavillons | un petit pavillon gris à la drisse par marin qui l'a hissé aujourd'hui, avec son initiale | `vue.pavillonsHisses` |
| | réglette | « **165 milles** avant Ouessant » et une règle graduée de 0 à 210, remplie au prorata | `vue.resteAvantEscale`, `traversee.etape` |
| B. Fanaux | sept lanternes L M M J V S D | allumée (ambre) ou éteinte (contour) ; légende « 2 fanaux cette semaine » | `semaine.fanaux` |
| C. Météo | la carte de la semaine | titre, texte, jour fixé (« mardi soir ») ; avant tirage : dos de carte et « Le Bosco tire la carte du lundi. » | `semaine.meteo` |
| D. Brèches | liste | « La console s'arrête au sablier — ouverte jeudi » ; bouton « Réparer » ; vide : « Coque saine. » | `breches` |
| E. Escale | encart | « Prochaine escale : Ouessant — tournoi de console à quatre » ; le jour dit : « **Escale ce soir** » et bouton « L'escale a eu lieu » | `escales`, `vue.escaleDuSoir` |
| F. Équipage | quatre vignettes | portrait, prénom, rôle(s) (« Gabier · Vigie (Bosco) »), pavillon gris s'il est hissé, « en déplacement » | `membres`, `rolesDe` |
| G. Barre du Pont | trois boutons | « Point du soir », « Trêve », « Sablier » | — |

Ni Souffle ni mille par marin sur le Pont.

| Geste | Événement |
|---|---|
| toucher une vignette ou un portrait | choisit l'acteur, ouvre Mon poste |
| « Tirer la carte » (Bosco, lundi) | `tirer_meteo`, puis, si la carte le demande, choix du jour : `fixer_jour_meteo` |
| « Donner le signal » (*Homme à la mer*) | `declencher_meteo` |
| « Réparer » sur une brèche | dialogue : la réparation prévue est rappelée ; case « Un parent avait levé la règle : je porte une proposition au carré » (champ de texte) ; case « Signer » ; → `reparer_breche` |
| « L'escale a eu lieu » | `tenir_escale` |
| « Point du soir » | ouvre le Livre de bord en mode point du soir (5.5) |
| « Trêve » | minuteur plein écran de cinq minutes, « Trêve. Cinq minutes, chacun de son côté, parents compris. » ; rien n'est écrit |
| « Sablier » | choix de l'enfant, puis sablier de console simulé (10.) |

**États particuliers** (bandeau sur la carte, voiles affalées) :

| État | Message exact |
|---|---|
| mouillage | « *Le Narval* est au mouillage depuis mardi. Rien n'est perdu. » — bouton « Lever l'ancre » |
| à la cape | « À la cape : trois brèches ouvertes. 35 milles attendent ; réparez-en une pour repartir. » |
| relâche | « Relâche jusqu'au 7 mars. Le bateau reste où il est. » |
| arrivée | « Reykjavik. 1 260 milles. Grande escale samedi 20 février. » |
| carénage | « Grand carénage. Aucun jeu jusqu'en septembre. » |
| escale atteinte | « Ouessant est en vue : escale ce soir. » (une fois, quatre secondes) |

**Téléphone.** Ordre : carte (hauteur 300 px) et réglette, escale, fanaux,
météo, brèches, équipage, barre du Pont.

### 5.3 Mon poste (`#poste`)

**But.** Tout ce qu'un marin déclare et dépense, pour lui-même. Lisible par
tous : on peut ouvrir le poste d'un autre, les boutons y sont alors inertes
(« C'est le poste de Hugo. »).

| Zone | Composant | Ce qu'il affiche | Source |
|---|---|---|---|
| A. En-tête | portrait, prénom, rôles, « Bosco cette semaine » | — | `membres`, `rolesDe` |
| B. Souffle | dix crans (souffles de vent) ; « Souffle : 8 sur 10 » | à 10 : « Plafond atteint. Sers-t'en. » | `souffle` |
| C. Poste | **trois boutons**, un par bloc, avec ses gestes en petit | états : « à tenir », « tenu, +1 », « pas dû aujourd'hui », « plafond : tenu, +0 » | `blocs`, `vue.blocsDus`, `jour.blocs` |
| D. Quart | **deux boutons** : « Manœuvre de fond : mettre le couvert » ; « Manœuvre du jour : choisir au tableau » ; pour un enfant, un troisième, plus discret : « J'ai vu que… » | états : « à faire », « faite, +5 milles pour le bateau », « à reprendre », « reportée à demain », « échangée avec Hugo », « orpheline » | `vue.quart` |
| E. Pavillon gris | bouton « Hisser le pavillon gris » | « Un par semaine. Il t'en reste un. » / « Déjà hissé mardi. » | `vue.pavillonDisponible` |
| F. Pouvoirs | une carte par pouvoir (deux, ou quatre pour le Bosco à quatre) | nom, effet, coût, bouton « Lancer » ; grisé : « Il te manque 2 Souffle. » | `rolesDe`, 9.2 |
| G. Rôle | devoir et privilège | « Devoir : annonce le menu, met l'eau et le pain » — bouton « Fait » ; « Privilège : choisit un dîner par semaine — en vigueur aujourd'hui » ou « — en attente du devoir » | `vue.privileges` |
| H. Permissions | liste | intitulé, coût, « Prendre », « Offrir » | 9.7 |
| I. Carte de marin | carton | « Sacha, 8 ans, taille S. Passe en M à 9 ans. » ; galons ; brevet ; cap personnel ; « Tête-à-tête : disponible » | `membres` |

| Geste | Événement |
|---|---|
| toucher un bloc « à tenir » | `declarer_bloc` |
| toucher « Manœuvre de fond » | `declarer_manoeuvre` (`genre: fond`) |
| toucher « Manœuvre du jour » | ouvre le tableau (5.4) |
| « J'ai vu que… » | dialogue de dictée simulée ou de saisie → `declarer_manoeuvre` (`genre: initiative`, `texte`) |
| retoucher une ligne faite | « Annuler ? » → `annuler_ligne` |
| « Je laisse filer » (lien sous le quart) | `laisser_filer` ; message : « Le couvert est orphelin. Qui le prend marque une initiative. » |
| « Hisser le pavillon gris » | confirmation : « Pavillon gris : ton quart n'est plus dû aujourd'hui, et personne ne te le reprochera. » → `hisser_pavillon` |
| « Lancer » un pouvoir | dialogue de cible (marins présents sauf soi ; lignes du jour pour *Bien vu* ; manœuvres dues pour *Changement d'amure*, *Main-forte*, *Échange*) → `lancer_pouvoir` |
| « Fait » (devoir) | `declarer_devoir` |
| « Prendre », « Offrir » | `prendre_permission` |
| « Demander un tête-à-tête » | choix du marin → `tete_a_tete` |

**Dans le dialogue de cible**, la règle d'or est écrite : « Un pouvoir ne
sert jamais son seul porteur. »

**Téléphone.** Ordre : A, B, C, D, E, F, G, H, I.

### 5.4 Le tableau des manœuvres (`#manoeuvres`)

**But.** Voir ce qu'il y a à faire pour la maison aujourd'hui, et prendre.

| Zone | Contenu | Source |
|---|---|---|
| A. De fond | une ligne par marin : portrait, manœuvre, état (« à faire », « faite », « pavillon gris », « en déplacement : libre aujourd'hui ») | `vue.quart` |
| B. Du jour | les manœuvres du tableau, par taille (S, M, L, XL), avec durée ; état : « libre », « faite par Hugo », « sous ta taille » | `manoeuvresDuJour(acteur)` |
| C. Orphelines | « Le couvert — orphelin. » ; vide : « Aucune manœuvre orpheline. » | `jour.orphelines` |
| D. Bouton | « J'ai vu que… alors j'ai… » (enfants) | — |

| Geste | Événement |
|---|---|
| toucher une manœuvre libre, à sa taille ou au-dessus | `declarer_manoeuvre` (`genre: jour`) |
| toucher une manœuvre « sous ta taille » | aucun ; message : « Sous ta taille : laisse-la aux plus petits. » |
| toucher une orpheline (enfant) | `declarer_manoeuvre` (`genre: initiative`) ; adulte : même événement, 0 mille, message : « Pris, sans mille : les initiatives des adultes ne font pas avancer le bateau. » |
| toucher une manœuvre libre quand la manœuvre du jour est déjà faite (enfant) | propose : « La compter comme initiative ? » |

Chaque carte de marin rappelle la raison des tailles : un lien « Pourquoi
ce n'est pas pareil ? » ouvre côte à côte les cartes de marin des deux
enfants (S2). **Téléphone :** A, C, B, D.

### 5.5 Le Livre de bord (`#livre`)

**But.** Le fil de tout ce qui a été déclaré, lisible par tous, sans total.

| Zone | Contenu | Source |
|---|---|---|
| A. Barre | boutons « Merci », « Brèche », « À voir au carré » | — |
| B. Fil | les lignes du journal groupées par jour, le plus récent en haut ; chaque ligne : pictogramme, phrase, effet (« +5 milles », « −3 Souffle ») | `journal` |
| C. Mode point du soir | la journée seule, en grands caractères, à lire à voix haute ; puis « Ce qui n'a pas été dit » (blocs dus non déclarés, quarts non faits, par marin) ; puis « Mercis ? » ; puis « Clore le point du soir » | `journal`, `vue.blocsDus`, `vue.quart` |

Phrases des lignes : 9.13. Vide : « Livre ouvert. Rien encore
aujourd'hui. »

| Geste | Événement |
|---|---|
| « Merci » | dialogue : à qui (portraits sauf soi), pour quoi (texte ou dictée simulée) ; rappel : « Un merci réclamé ne s'écrit pas. » → `ecrire_merci` |
| « Brèche » | dialogue : quelle règle (liste du Règlement) ; rappel : « Aucun nom n'est demandé. » → `signaler_breche` |
| appui sur une ligne de manœuvre d'un autre | « À reprendre » → `dire_a_reprendre` ; « À voir au carré » → `marquer_a_voir` |
| appui sur sa propre ligne du jour | « Annuler » → `annuler_ligne` |
| Bosco, sur une ligne : « Ce n'était pas fait » | `constater_fausse_declaration` |
| adulte désigné, sur une ligne en attente | « Contresigner » → `contresigner` |
| « Clore le point du soir » (Bosco ou remplaçant) | `clore_point_du_soir` |

**Téléphone :** barre fixe en haut, fil dessous.

### 5.6 Le Carré (`#carre`)

**But.** Guider le conseil du dimanche en six temps, quinze minutes.
L'écran est un **parcours** : une frise des six temps en haut, le temps en
cours au centre, un minuteur (minutes réelles, simple repère : il ne
bloque rien et ne sonne pas), un bouton « Temps suivant ». Hors dimanche :
« Le carré se tient dimanche à 18 heures. » avec l'ordre du jour en
préparation (points « à voir », escale à choisir) et un lien « Tenir le
carré maintenant ».

| Temps | Durée | Ce que l'écran montre | Gestes → événements | Messages |
|---|---|---|---|---|
| 1. La position | 2 min | la carte, le chiffre de la semaine (« 255 milles cette semaine ; 255 depuis Saint-Malo »), l'étape (« Ouessant franchie samedi ») | le Navigateur touche « Reporter la position » → `ouvrir_carre` (à l'entrée dans le temps 1) puis `reporter_position` : une croix datée s'inscrit sur la route | « Hugo, Navigateur, fait le point. » |
| 2. Les mercis | 2 min | les mercis de la semaine, un par carte, en grand ; les fanaux | aucun ; « Suivant » fait défiler | « Quatre fanaux sur sept. » ; aucun merci : « Pas de merci cette semaine. Cela arrive. » |
| 3. À voir | 4 min | les points ouverts, un à la fois ; rappel : « Chacun parle une minute. À défaut d'accord, le Bosco décide, pour une semaine. » | « Maintenu », « Retiré », « Adopté », « Rejeté » → `trancher_a_voir` ; « Écrire la règle » → `modifier_reglement` ; défi et caps : « Tenu » → `cocher_defi`, `cocher_cap` | vide : « Rien à voir. » |
| 4. Les manœuvres de fond | 3 min | à tour de rôle (le prochain Bosco d'abord), le tableau filtré pour le marin dont c'est le tour | toucher une manœuvre → `choisir_fond` ; « Je garde la mienne » → même événement | « À Hugo de choisir. » ; absent : « Julien choisira en rentrant. » |
| 5. L'escale à venir | 3 min | la prochaine escale sans choix ; le Navigateur compose trois propositions parmi les dix | `proposer_escales`, puis un vote à main levée et une touche → `choisir_escale` | devoir non fait : « Pas de position reportée, pas de propositions : le Bosco propose. » |
| 6. La passation | 1 min | « Sacha passe le sifflet à Hugo. » ; rappel du rôle vacant que tiendra le nouveau Bosco | `passer_le_sifflet` | « Bon vent. À dimanche. » |

Si `vue.questionMouillage` est vrai, le carré s'ouvre sur **une seule
question**, avant le temps 1 : « Trois soirs sans point du soir. On lève
l'ancre, on allège, ou on reste au port ? » — trois boutons →
`repondre_mouillage`. « Alléger » affiche ce qui change (ligne suivante de
9.12).

**Téléphone :** la frise devient « Temps 3 sur 6 » ; le reste en colonne.

### 5.7 La Carte (`#carte`)

**But.** La route entière, ce qui a été parcouru, ce que l'équipage s'est
promis.

| Zone | Contenu | Source |
|---|---|---|
| A. Carte en grand | la même carte que le Pont, plein cadre, avec le **sillage** : une croix datée par dimanche (« 10 janv. — 255 ») | `historique` |
| B. Escales | liste : nom, seuil, état (« tenue le 9 janvier : tournoi de console à quatre », « prévue samedi », « à 165 milles ») | `escales` |
| C. Défi et caps | « Défi : vider le garage pour y installer une table de ping-pong » ; un cap par marin ; « tenu » ou « en route » | `traversee.defi`, `capPersonnel` |
| D. Traversées | les cinq traversées de l'année, la courante développée ; galons obtenus | 9.11, `galons` |

Aucun geste d'écriture hors carré. Toucher une croix du sillage affiche le
point de cette semaine (milles, fanaux, Bosco, carte Météo). **Téléphone :**
A (300 px), B, C, D.

### 5.8 L'Armement (`#armement`)

**But.** Les réglages. À l'entrée : « L'Armement s'ouvre avec un adulte. »
— il faut qu'un adulte soit l'acteur, ou, pour un officier, cocher « Un
adulte est à côté de moi ».

| Section | Contenu | Modifiable dans le démonstrateur |
|---|---|---|
| Le bateau | nom, port d'attache, traversée, étape et son calcul (« 26 jours de marin × 8 = 208, soit 210 milles ») | non |
| L'équipage | âge, taille, rôle, semaine type de présence | la présence, par des cases (`declarer_absence`) |
| Les postes | les trois blocs de chacun | non |
| Le tableau | les manœuvres cochées | oui (cases) |
| Le Règlement | lecture seule : « Le Règlement ne se change qu'au carré. » | non |
| La console | 30 minutes en semaine, 60 le week-end | non |
| Le rythme | carré le dimanche à 18 heures ; point du soir en fin de dîner | non |
| Le paquet Météo | les douze cartes, lisibles en entier | non |
| L'effacement | les six étapes, l'étape en cours surlignée, les dates prévues | non (l'allègement se décide au carré) |
| Le tableau de liège | variante physique | simulé (10.) |
| Le Livre imprimé | « Imprimer le Livre de bord » | simulé (10.) |
| Un autre équipage | « Voir *Le Poulpe* (Élodie et Tom) » | charge la famille secondaire en mode Libre |

### 5.9 Ce qui change à chaque étape d'effacement

| Écran | Étape 2 — postes à la semaine | Étape 3 — une touche par jour | Étape 4 — tablette du dimanche | Étape 5 — sans instruments | Étape 6 — désarmé |
|---|---|---|---|---|---|
| Bandeau, rail | inchangés | inchangés | du lundi au samedi, un voile : « La tablette dort. Tout se joue sur le liège et les cartons. À dimanche. » | idem | rail réduit à Livre de bord et Carte |
| Pont | inchangé | la réglette reste ; plus de pavillons ni d'orphelines | affiche de la semaine, sans bouton ; le bateau avance par étape entière | plus de réglette ni de chiffre ; bateau « à l'estime », mention « Navigation sans instruments — semaine 3 sur 6 » | disparaît ; remplacé par une page de garde : « *Le Narval* est désarmé. » |
| Mon poste | les trois boutons de bloc deviennent trois lignes lues (« évalué au carré ») | le Souffle affiche « +6 chaque lundi » ; plus de boutons de quart : une ligne « Ton quart : le couvert, et une manœuvre du jour » | Souffle pour les permissions seulement ; pouvoirs remplacés par « Trois cartons cette semaine » | plus de Souffle, plus de permissions ; restent rôle, devoir, privilège, carte de marin | disparaît |
| Manœuvres | inchangé | tableau lu, sans saisie ; l'initiative ne se compte plus | lu le dimanche | lu le dimanche | disparaît |
| Livre de bord | plus de lignes de bloc | point du soir = une touche : « Belle journée », « Journée moyenne », « En panne » (`juger_journee`) ; mercis, brèches | saisie des mercis le dimanche, avec leur jour | mercis, brèches | lecture, mercis, « Imprimer » |
| Carré | temps 1 : chacun cote ses trois blocs — « tenu », « à moitié », « pas tenu » (`evaluer_postes`) | temps 1 sans cotation | temps 1 : « L'étape est-elle tenue ? » — « Oui », « Pas encore » (`juger_etape`) ; temps 6 : le nouveau Bosco tire la carte de la semaine | temps 1 : « Où en est-on ? », tour de parole sans chiffre | dernier carré : vote de ce que l'on garde (`desarmer`) |
| Carte | inchangée | inchangée | sillage par étapes | route sans chiffres | les cinq routes de l'année, en souvenir |
| Armement | étape 2 surlignée | étape 3 | étape 4 | étape 5 | « Mode journal » |

## 6. Direction visuelle

### 6.1 Intention

Une **carte marine et son livre de bord** : papier crème, mer pâle, terres
chamois, traits fins à l'encre, et le magenta des cartes marines pour tout
ce qui est route ou action. Le ton est celui de la navigation réelle,
sobre, un peu pince-sans-rire : ni pirates, ni trésor, ni mascotte, ni
confettis, ni jingle. L'écran doit pouvoir rester allumé dans une cuisine
sans ressembler à un jeu vidéo, et un adulte doit pouvoir y toucher
« pavillon gris » sans se sentir déguisé.

### 6.2 Palette

Contrastes calculés (rapport WCAG) ; seuil visé : 4,5 pour le texte, 3 pour
les formes.

| Variable | Hex | Rôle | Contrastes vérifiés |
|---|---|---|---|
| `--papier` | `#f3eee1` | fond des écrans, pages du Livre | — |
| `--papier-ombre` | `#e9e2d0` | cartouches, lignes alternées, rail | encre 12,3 |
| `--blanc` | `#fffdf7` | objets posés sur le papier : cartes Météo, cartes de pouvoir, champs | encre 15,6 |
| `--mer` | `#d7e6e6` | la mer | encre 12,3 |
| `--haut-fond` | `#bfd8dc` | liseré côtier, hauts-fonds | encre 10,6 |
| `--terre` | `#e6d5a4` | les terres | encre 10,9 |
| `--encre` | `#16242e` | texte, traits, coque | sur papier 13,7 |
| `--encre-2` | `#4a5a63` | texte secondaire, graduations | sur papier 6,2 ; sur mer 5,6 |
| `--magenta` | `#9c1a5b` | route, bateau actif, acteur, bouton principal | sur papier 6,7 ; sur mer 6,0 ; blanc dessus 7,6 |
| `--bleu` | `#1f4e79` | pavillons de signalisation, liens | sur papier 7,5 ; blanc dessus 8,5 |
| `--rouge` | `#a8261d` | brèche, pavillons de signalisation | sur papier 6,1 ; blanc dessus 7,0 |
| `--vert` | `#2a6548` | « tenu », « faite » | sur papier 5,9 ; blanc dessus 6,8 |
| `--gris` | `#56616a` | pavillon gris, états inertes | sur papier 5,5 ; blanc dessus 6,2 |
| `--ambre` | `#f2c14e` | fanal allumé (remplissage seulement) | encre dessus 9,4 ; sur nuit 10,3 |
| `--ambre-fonce` | `#c97a12` | halo et contour du fanal ; **jamais de texte** | sur papier 2,9 (forme doublée d'un contour encre) |
| `--nuit` | `#0f1c26` | minuteur de trêve, page de désarmement | papier dessus 14,9 |

La régie garde ses couleurs propres (`#1f2329`, `#f2f2f0`). Un état n'est
jamais signalé par la couleur seule : toujours un mot ou un pictogramme
avec.

### 6.3 Typographie

| Usage | Famille (Google Fonts) | Replis |
|---|---|---|
| texte, titres, noms de lieux | **Source Serif 4** (400, 600, italique 400) | `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` |
| chiffres, lignes du Livre, étiquettes | **IBM Plex Mono** (400, 500) | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` |

Convention des cartes marines : les noms de mer et de large en *italique*,
les noms de terre en romain. Étiquettes en petites capitales espacées
(`letter-spacing: 0.08em`). Corps de base 17 px sur tablette, 16 px sur
téléphone ; chiffre du Pont (« 165 milles ») 44 px ; lecture du point du
soir 24 px. Chiffres tabulaires.

### 6.4 Formes, textures, mouvement

- **Formes.** Angles vifs (rayon 2 px) ; filets d'un pixel à l'encre ; la
  carte est bordée du double filet gradué des cartes marines. Seuls les
  objets « que l'on prend en main » (carte Météo, carte de pouvoir, carte
  de marin) ont un rayon de 4 px et une ombre portée d'un pixel. Boutons :
  fond `--blanc`, filet encre, 48 px de haut au moins ; bouton principal :
  fond `--magenta`, texte `--blanc`. Focus : contour de 3 px `--bleu`,
  décalé de 2 px.
- **Textures.** Aucune image. Sur la mer : un canevas de méridiens et de
  parallèles (0,5 px, encre à 15 %), une rose des vents, une échelle
  graduée, quelques sondes en italique. Rien d'autre.
- **Mouvement.** Le bateau glisse le long de la route quand les milles
  changent (600 ms, accélération douce, gîte de 4°) ; un fanal s'allume en
  fondu (400 ms) ; une brèche apparaît d'un trait. Rien ne rebondit, rien
  ne clignote, rien ne tombe du ciel. Avec `prefers-reduced-motion`, tout
  est instantané.

**Marques des marins.** Pas de visages : chaque marin a pour portrait un
médaillon (disque `--blanc`, anneau encre) portant le **pavillon du code
international des signaux** de son initiale, et son prénom en petites
capitales dessous.

| Initiale | Pavillon | Dessin |
|---|---|---|
| S (Sacha) | Sierra | blanc, rectangle bleu au centre (un tiers du côté) |
| H (Hugo) | Hotel | moitié gauche blanche, moitié droite rouge |
| C (Claire) | Charlie | cinq bandes horizontales : bleu, blanc, rouge, blanc, bleu |
| J (Julien) | Juliet | trois bandes horizontales : bleu, blanc, bleu |
| E (Élodie) | Echo | moitié haute bleue, moitié basse rouge |
| T (Tom) | Tango | trois bandes verticales : rouge, blanc, bleu |

**À dessiner en SVG en ligne** (trait de 1,5 px, encre, sans remplissage
sauf mention ; grille de 24 px) :

| Objet | Dessin |
|---|---|
| le bateau | goélette à deux mâts de profil, coque encre, voiles `--blanc` ; 44 px de long sur le Pont ; voiles affalées et ancre au mouillage ; voile d'avant à contre à la cape |
| escale | ancre (pleine : tenue ; contour : à venir) |
| point du dimanche | petite croix et date, comme un point porté au crayon |
| fanal | lanterne de bord, verre `--ambre` allumé ou vide |
| pavillon gris | flamme rectangulaire `--gris` sur une drisse |
| brèche | entaille en zigzag `--rouge` |
| Souffle | trois traits de vent courbes ; la jauge en aligne dix |
| mille | une ligne de loch (losange au bout d'un filin) |
| sifflet | sifflet de manœuvre du bosco |
| rôles | Vigie : longue-vue ; Gabier : nœud de chaise ; Coq : bol fumant ; Barreur : barre à roue ; Navigateur : compas à pointes sèches |
| écrans du rail | Pont : bateau ; Mon poste : médaillon ; Manœuvres : taquet ; Livre : livre ouvert ; Carré : table vue de dessus ; Carte : rose des vents ; Armement : clé à molette |
| carte Météo | dos : baromètre ; face : titre, filet, texte |
| sablier | sablier simple |
| cale | boîte à couvercle |

### 6.5 Géométrie des cartes

Deux fonds de carte, dessinés à partir de listes de points (longitude,
latitude), tracé schématique assumé. Projection plate ; `x` et `y` en
unités de `viewBox`.

**Carte de détail `detail_nord`** (traversée 1). `viewBox="0 0 693 699"` ;
`x = (lon + 34) × 18` ; `y = (67,5 − lat) × 32,5`. Méridiens tous les 5°,
parallèles tous les 2°. Cartouche (titre « DE SAINT-MALO À REYKJAVIK »,
échelle, rose des vents) dans le quart sud-ouest, vide de terres.

| Terre | Points (lon, lat), dans l'ordre, polygone fermé |
|---|---|
| France et continent | (−1.9, 46.0) (−2.2, 46.9) (−2.5, 47.3) (−3.1, 47.5) (−4.3, 47.8) (−4.7, 48.0) (−4.3, 48.2) (−4.8, 48.4) (−4.6, 48.6) (−3.9, 48.7) (−3.0, 48.85) (−2.0, 48.65) (−1.5, 48.65) (−1.6, 49.2) (−1.9, 49.7) (−1.3, 49.7) (−1.1, 49.35) (0.1, 49.45) (1.1, 49.95) (1.6, 50.7) (2.4, 51.05) (3.4, 51.4) (4.0, 52.0) (4.5, 52.5) (4.5, 46.0) |
| Grande-Bretagne | (−5.7, 50.05) (−5.0, 50.4) (−4.2, 51.2) (−3.0, 51.2) (−2.7, 51.6) (−3.2, 51.4) (−4.2, 51.55) (−5.3, 51.9) (−4.1, 52.5) (−4.7, 52.8) (−4.6, 53.3) (−3.0, 53.4) (−3.0, 54.0) (−3.6, 54.5) (−3.0, 54.95) (−5.0, 54.65) (−4.7, 55.5) (−5.6, 55.3) (−5.6, 56.3) (−6.2, 56.7) (−5.7, 57.4) (−5.3, 58.2) (−5.0, 58.6) (−3.1, 58.65) (−4.0, 57.6) (−1.8, 57.6) (−2.1, 57.1) (−2.8, 56.3) (−3.2, 56.0) (−2.0, 55.8) (−1.4, 55.0) (−0.1, 54.1) (0.1, 53.6) (0.3, 53.1) (1.3, 52.9) (1.75, 52.5) (1.0, 51.8) (0.7, 51.5) (1.4, 51.35) (1.35, 51.1) (0.2, 50.75) (−1.3, 50.75) (−2.5, 50.55) (−3.5, 50.5) (−3.6, 50.2) (−4.2, 50.35) (−5.2, 49.95) |
| Irlande | (−6.35, 52.17) (−7.6, 52.05) (−8.3, 51.8) (−9.5, 51.45) (−10.2, 51.8) (−10.4, 52.15) (−9.7, 52.6) (−9.2, 53.15) (−10.1, 53.5) (−10.0, 54.25) (−8.5, 54.3) (−8.7, 54.65) (−8.3, 55.2) (−7.4, 55.38) (−6.0, 55.2) (−5.6, 54.65) (−6.1, 54.0) (−6.1, 53.3) (−6.0, 52.9) |
| Hébrides extérieures | (−6.2, 58.5) (−6.15, 58.2) (−6.7, 57.85) (−7.1, 57.6) (−7.25, 57.1) (−7.5, 56.95) (−7.6, 57.3) (−7.2, 57.75) (−7.1, 58.1) (−6.7, 58.35) |
| Skye | (−6.3, 57.7) (−5.7, 57.3) (−6.0, 57.05) (−6.6, 57.35) |
| Orcades | (−3.3, 59.15) (−2.6, 59.3) (−2.7, 58.85) (−3.3, 58.9) |
| Shetland | (−1.6, 60.7) (−0.9, 60.75) (−1.1, 60.15) (−1.3, 59.9) (−1.6, 60.3) |
| Féroé | (−7.4, 62.3) (−6.5, 62.35) (−6.55, 61.9) (−6.8, 61.45) (−7.2, 61.8) |
| Islande | (−22.7, 63.8) (−22.0, 64.1) (−22.1, 64.4) (−24.0, 64.85) (−22.2, 65.0) (−22.0, 65.35) (−24.5, 65.5) (−23.2, 66.4) (−22.4, 66.45) (−21.3, 65.6) (−20.3, 66.1) (−18.3, 66.15) (−16.2, 66.5) (−14.6, 66.35) (−14.9, 65.7) (−13.5, 65.1) (−14.5, 64.4) (−16.0, 63.9) (−18.0, 63.45) (−19.1, 63.4) (−20.3, 63.55) (−21.2, 63.85) |
| Points isolés | Ouessant (−5.10, 48.46) ; Scilly (−6.30, 49.92), trois points ; Rockall (−13.7, 57.6) |

Noms à écrire : en romain, FRANCE, ANGLETERRE, IRLANDE, ÉCOSSE, ISLANDE,
Féroé, Hébrides ; en italique, *Manche*, *mer Celtique*, *mer d'Irlande*,
*océan Atlantique*, *mer de Norvège*.

**Route de la traversée 1** (les points nommés sont les escales ; les
autres, de simples points de passage) :

| Tronçon | Points (lon, lat) |
|---|---|
| 1. Saint-Malo → Ouessant | **(−2.02, 48.65)** (−2.6, 48.95) (−3.6, 49.0) (−4.6, 48.8) **(−5.13, 48.47)** |
| 2. → îles Scilly | **(−6.30, 49.92)** |
| 3. → Cork | **(−8.27, 51.78)** |
| 4. → Hébrides (Barra) | (−9.9, 51.3) (−10.9, 52.2) (−10.8, 54.3) (−9.0, 55.6) **(−7.49, 56.95)** |
| 5. → Féroé (Tórshavn) | (−8.1, 57.4) (−7.6, 58.6) (−6.3, 61.3) **(−6.55, 62.0)** |
| 6. → Reykjavik | (−6.2, 62.5) (−10.0, 63.1) (−16.0, 63.1) (−20.5, 63.0) (−23.0, 63.6) (−22.7, 64.1) **(−21.95, 64.15)** |

**Placement du bateau.** Chaque tronçon vaut une étape (210 milles), quelle
que soit sa longueur dessinée. Le bateau est à la fraction `fraction` (R18)
de la longueur de la polyligne du tronçon `segment`. La partie parcourue de
la route est en trait plein magenta, le reste en tirets.

**Carte générale `atlantique`** (traversées 2 à 5). `x = (lon + 75) × 6` ;
`y = (68 − lat) × 6` ; carte entière `viewBox="0 0 540 768"`. Chaque
traversée cadre sur sa fenêtre : T2 lon −40 à 0, lat 34 à 68 ; T3 lon −36 à
−4, lat 10 à 42 ; T4 lon −75 à −10, lat −60 à 20 ; T5 lon −75 à 5, lat −60
à 52. Méditerranée, golfe du Saint-Laurent, détroits et Antilles sont
volontairement omis.

| Terre | Points (lon, lat) |
|---|---|
| Europe et Afrique | (15, 68) (12.0, 65.5) (10.5, 64.0) (5.0, 62.0) (5.0, 59.0) (7.5, 58.0) (8.5, 57.1) (8.1, 55.5) (8.7, 54.0) (7.0, 53.5) (4.8, 53.0) (3.4, 51.4) (1.6, 50.9) (0.1, 49.5) (−1.9, 49.7) (−1.5, 48.6) (−4.8, 48.4) (−4.3, 47.8) (−2.2, 47.0) (−1.2, 46.0) (−1.1, 44.6) (−1.8, 43.4) (−8.0, 43.7) (−9.3, 43.0) (−8.8, 41.2) (−9.5, 38.8) (−8.9, 37.0) (−6.4, 36.8) (−5.6, 36.0) (−5.9, 35.8) (−6.8, 34.0) (−9.8, 31.5) (−9.7, 30.4) (−13.0, 27.9) (−14.5, 26.1) (−16.0, 23.7) (−17.05, 20.9) (−16.2, 19.4) (−16.0, 18.1) (−16.5, 16.0) (−17.5, 14.7) (−16.6, 13.5) (−16.7, 12.3) (−15.0, 10.9) (−13.3, 8.5) (−11.4, 6.8) (−7.6, 4.4) (−2.0, 4.8) (1.2, 6.1) (4.4, 6.3) (6.0, 4.3) (8.5, 4.5) (9.7, 3.8) (9.3, 1.0) (8.8, −0.7) (11.8, −4.8) (13.2, −8.8) (12.2, −15.2) (11.8, −18.0) (14.5, −22.9) (15, −26.6) |
| Amérique du Nord | (−75, 68) (−68, 68) (−61.5, 66.6) (−64.5, 63.2) (−64.4, 60.4) (−61.7, 56.5) (−57.0, 53.7) (−55.6, 51.6) (−53.0, 48.6) (−52.7, 47.5) (−53.1, 46.6) (−59.3, 47.6) (−59.9, 45.9) (−63.5, 44.6) (−65.7, 43.5) (−67.0, 44.8) (−70.2, 43.6) (−70.0, 41.7) (−74.0, 40.5) (−75, 38.9) |
| Groenland | (−53.5, 68) (−53.0, 66.9) (−51.7, 64.2) (−49.7, 62.0) (−48.0, 60.8) (−45.0, 60.0) (−43.9, 59.8) (−42.5, 61.0) (−42.0, 62.5) (−40.4, 64.5) (−37.6, 65.6) (−34.0, 66.7) (−30.0, 68) |
| Islande | (−24.5, 65.5) (−22.4, 66.45) (−16.2, 66.5) (−13.5, 65.1) (−16.0, 63.8) (−19.0, 63.4) (−22.7, 63.8) (−24.0, 64.85) |
| Grande-Bretagne | (−5.7, 50.05) (−5.3, 51.9) (−4.6, 53.3) (−3.0, 53.4) (−3.0, 54.95) (−5.0, 54.65) (−5.6, 56.3) (−5.0, 58.6) (−3.1, 58.65) (−1.8, 57.6) (−3.2, 56.0) (−1.4, 55.0) (0.3, 53.1) (1.75, 52.5) (1.4, 51.35) (0.2, 50.75) (−3.5, 50.4) |
| Irlande | (−6.35, 52.17) (−9.8, 51.45) (−10.4, 52.15) (−10.0, 54.25) (−8.3, 55.2) (−7.4, 55.38) (−5.6, 54.65) (−6.1, 53.3) |
| Amérique du Sud | (−75, 11.0) (−71.7, 12.4) (−70.0, 12.2) (−68.0, 10.6) (−64.7, 10.2) (−61.9, 10.7) (−60.0, 8.5) (−57.0, 6.0) (−54.0, 5.8) (−51.7, 4.4) (−50.0, 1.0) (−48.4, −0.7) (−44.3, −2.5) (−38.5, −3.7) (−35.2, −5.5) (−34.8, −8.1) (−38.5, −13.0) (−39.0, −17.8) (−40.3, −20.3) (−41.0, −22.0) (−42.0, −23.0) (−43.2, −23.0) (−46.3, −24.0) (−48.6, −26.2) (−48.5, −28.5) (−52.1, −32.1) (−53.4, −33.8) (−54.9, −34.95) (−58.4, −34.6) (−57.0, −36.4) (−57.55, −38.0) (−62.0, −38.9) (−62.2, −40.8) (−65.0, −40.8) (−63.6, −42.8) (−65.3, −44.9) (−67.5, −46.0) (−65.9, −47.8) (−67.7, −49.3) (−69.2, −51.6) (−68.4, −52.4) (−68.6, −53.8) (−65.1, −54.7) (−67.27, −55.98) (−70.0, −55.3) (−73.5, −53.2) (−75, −52.0) |
| Malouines | (−61.2, −51.3) (−57.7, −51.4) (−58.5, −52.3) (−60.8, −52.2) |
| Îles (points) | Açores (−31.2, 39.45) (−28.63, 38.53) (−25.67, 37.74) ; Madère (−16.9, 32.7) ; Canaries (−17.9, 28.7) (−16.6, 28.3) (−15.4, 28.1) (−13.6, 29.0) ; Cap-Vert (−24.98, 16.89) (−23.5, 14.93) (−22.9, 16.1) ; Fernando de Noronha (−32.42, −3.85) ; Ascension (−14.4, −7.95) ; Sainte-Hélène (−5.7, −15.97) ; Tristan da Cunha (−12.28, −37.11) ; Rockall (−13.7, 57.6) ; Féroé (−6.9, 62.0) |

Les routes des traversées 2 à 5 sont en 9.10.

## 7. Scénario du mode Récit

**34 pas.** Chaque pas donne la date simulée, l'écran à montrer et l'acteur
à sélectionner, la légende, les événements à appliquer dans l'ordre, et
l'état attendu. Les pas 1 à 20 s'enchaînent sur l'état de fin de J0 ; à
partir du pas 21, un pas peut commencer par **charger** un état de saut
(section 8) avant d'appliquer ses événements. Revenir en arrière rejoue
depuis le dernier état chargé.

**Notation des événements** (à transcrire en objets `{ type, … }`) :

| Abrégé | Événement |
|---|---|
| `jour+` | `passer_au_jour_suivant` |
| `man(hugo, M06, fond)` | `declarer_manoeuvre` ; troisième argument : `fond`, `jour` ou `initiative` ; `man(sacha, —, initiative, « … »)` pour une initiative libre |
| `blocs(sacha : matin, retour, soir)` | un `declarer_bloc` par bloc cité |
| `pouvoir(hugo, route_libre)` | `lancer_pouvoir` ; arguments nommés ensuite |
| `@M06` | la dernière ligne du jour pour cette manœuvre (résolue par le lecteur de scénario, pas par le moteur) |
| les autres | par leur nom de 4.2 |

**État attendu**, toujours dans cet ordre : milles cumulés · milles de la
semaine · prochaine escale et distance · Souffle de Sacha, Hugo, Claire,
Julien · fanaux de la semaine · brèches ouvertes · pavillons hissés cette
semaine · Bosco · carte Météo. Un champ non cité à partir du pas 21 est
celui de l'état chargé.

### J0

**Pas 1 — dimanche 3 janvier 2027 · La Carte · sans acteur.**
*Légende.* Quarante-cinq minutes autour de la tablette : le bateau
s'appellera *Le Narval* et, parce que Sacha a perdu au dé, c'est lui qui
choisit la destination. Six étapes de 210 milles : Julien est absent deux
jours par semaine, soit 26 jours de marin.
« — L'Islande. Y a des volcans. »
*Événements.* Aucun.
*État attendu.* 0 · 0 · Ouessant à 210 · 5, 5, 5, 5 · 0 fanal · 0 brèche ·
aucun pavillon · Bosco Sacha · pas de carte.

**Pas 2 — dimanche 3 janvier · Le Pont · sans acteur.**
*Légende.* Hugo prend Navigateur, Sacha Gabier, Claire Barreur, Julien
hérite de Coq ; Sacha, le plus jeune, est le premier Bosco et tient la
Vigie. Chacun part avec 5 Souffle.
« — Dans un tableau d'étoiles, je ne risque rien. Là, si je te répète deux
fois la même chose, c'est moi qui ouvre une brèche. »
*Événements.* Aucun. *État attendu.* Celui du pas 1.

### Semaine 1

**Pas 3 — lundi 4 janvier · Le Pont · Hugo.**
*Légende.* Sacha tire la carte Météo : *Brume*, un dîner en chuchotant.
Hugo paie 4 Souffle pour une *Route libre* ; Sacha retire : *Calme plat*,
mardi soir sans écran.
« — Trop nul. *Route libre*. »
*Événements.* `jour+` ; `tirer_meteo(brume)` ; `pouvoir(hugo, route_libre)`
; `tirer_meteo(calme_plat, jour : 2027-01-05)`.
*État attendu.* 0 · 0 · Ouessant à 210 · 5, **1**, 5, 5 · 0 · 0 · aucun ·
Sacha · Calme plat (mardi) ; `paquet.jouees` = [calme_plat], Brume en fin
de pioche.

**Pas 4 — lundi 4 janvier · Manœuvres · Hugo.**
*Légende.* Hugo a vidé le lave-vaisselle et sorti les bacs ; Sacha a mis le
couvert, rangé l'entrée, et arrosé les plantes « parce qu'elles avaient
soif » : une initiative. Toute manœuvre vaut 5 milles, à toute taille.
« — Il a 8 ans, taille S. Tu en as 11, taille L. Chacun porte à sa
taille. »
*Événements.* `man(hugo, M06, fond)` ; `man(hugo, M09, jour)` ;
`man(sacha, M01, fond)` ; `man(sacha, M03, jour)` ; `man(sacha, M04,
initiative)` ; `man(claire, M16, fond)` ; `man(claire, M17, jour)` ;
`man(julien, M14, fond)` ; `man(julien, M18, jour)`.
*État attendu.* **45** · 45 · Ouessant à 165 · 5, 1, 5, 5 · 0 · 0 · aucun
· Sacha · Calme plat.

**Pas 5 — lundi 4 janvier · Livre de bord, point du soir · Sacha.**
*Légende.* Point du soir : *Le Narval* est à 45 milles. Hugo n'était pas
prêt à 7 h 45, les chaussures de Julien sont restées dans l'entrée ; Claire
écrit un merci à Sacha pour les plantes : premier fanal.
« — Papa, t'as pas tenu ton poste. »
*Événements.* `blocs(sacha : matin, retour, soir)` ; `blocs(hugo : retour,
soir)` ; `blocs(claire : journee, retour, soir)` ; `blocs(julien : journee,
soir)` ; `ecrire_merci(claire, sacha, « Pour les plantes, qui avaient
soif. »)` ; `clore_point_du_soir(sacha)`.
*État attendu.* 45 · 45 · Ouessant à 165 · **8, 3, 8, 7** · **1** (lundi) ·
0 · aucun · Sacha · Calme plat.

**Pas 6 — mardi 5 janvier · Mon poste · Sacha.**
*Légende.* Julien est parti. Sacha rentre de la piscine, touche son
portrait, puis le pavillon gris : le couvert est orphelin, et Hugo le
prend — une initiative.
« — Bon. Mais c'est pour le bateau, pas pour lui. »
*Événements.* `jour+` ; `hisser_pavillon(sacha)` ; `man(hugo, M06, fond)` ;
`man(hugo, M10, jour)` ; `man(hugo, M01, initiative)` ; `man(claire, M16,
fond)` ; `man(claire, M14, jour)`.
*État attendu.* **70** · 70 · Ouessant à 140 · 8, 3, 8, 7 · 1 · 0 ·
**Sacha** · Sacha · Calme plat (ce soir). Julien : « en déplacement ».

**Pas 7 — mardi 5 janvier · Livre de bord, point du soir · Sacha.**
*Légende.* À 19 h 30, liaison radio : Julien demande où en est *Le Narval* ;
calme plat oblige, on sort le Uno. Sacha plafonne à 10 Souffle et dicte un
merci.
« — À Hugo, pour le couvert. »
*Événements.* `blocs(julien : soir)` ; `blocs(sacha : matin, retour, soir)`
(le troisième est perdu au plafond) ; `blocs(hugo : matin, retour, soir)` ;
`blocs(claire : journee, retour, soir)` (le troisième est perdu) ;
`ecrire_merci(sacha, hugo, « À Hugo, pour le couvert. »)` ;
`clore_point_du_soir(sacha)`.
*État attendu.* 70 · 70 · Ouessant à 140 · **10, 6, 10, 8** · **2** (lundi,
mardi) · 0 · Sacha · Sacha · Calme plat.

**Pas 8 — mercredi 6 janvier · Livre de bord · Sacha.**
*Légende.* Hugo déclare le lavabo nettoyé ; Claire voit le dentifrice
séché, ne frotte pas, et touche « à reprendre ». Sacha, Vigie cette semaine,
remarque les couverts rangés dans le bon sens : trois Souffle, et le
lave-vaisselle d'Hugo vaut 10 milles au lieu de 5.
« — *Bien vu*, Hugo ! »
*Événements.* `jour+` ; `man(hugo, M12, jour)` ; `dire_a_reprendre(claire,
@M12)` ; `man(hugo, M12, jour)` ; `man(hugo, M06, fond)` ; `pouvoir(sacha,
bien_vu, ligne : @M06)`.
*État attendu.* **85** · 85 · Ouessant à 125 · **7**, 6, 10, 8 · 2 · 0 ·
Sacha · Sacha · Calme plat. Après le deuxième événement, le cumul est
repassé par 70.

**Pas 9 — mercredi 6 janvier · Mon poste · Claire.**
*Légende.* Claire s'offre *Une heure tranquille* : 6 Souffle, de 10 à 4 ;
les garçons se débrouillent seuls de 17 à 18 heures et la regardent lire,
médusés. Au point du soir, *Le Narval* est à 110 milles.
*Événements.* `prendre_permission(claire, heure_tranquille)` ; `man(sacha,
M01, fond)` ; `man(sacha, M02, jour)` ; `man(sacha, —, initiative, « J'ai vu
que le courrier était par terre, alors je l'ai mis sur le buffet. »)` ;
`man(claire, M16, fond)` ; `man(claire, M14, jour)` ; `blocs(sacha : matin,
retour, soir)` ; `blocs(hugo : matin, retour, soir)` ; `blocs(claire :
journee, retour, soir)` ; `blocs(julien : soir)` ;
`clore_point_du_soir(sacha)`.
*État attendu.* **110** · 110 · Ouessant à 100 · **10, 9, 7, 9** · 2 · 0 ·
Sacha · Sacha · Calme plat. Juste après le premier événement, Claire est
à 4.

**Pas 10 — jeudi 7 janvier · Le Pont · Julien.**
*Légende.* Julien rentre à 19 heures, pizzas sous le bras. Le sablier
d'Hugo est fini depuis vingt minutes, ses devoirs ne sont pas faits.
« — Ce soir, console tant que vous voulez. »
*Événements.* `jour+` ; `man(sacha, M01, fond)` ; `man(sacha, M03, jour)` ;
`man(claire, M16, fond)` ; `man(claire, M17, jour)` ; `man(hugo, M06,
fond)` ; `man(julien, M18, jour)` ; `lancer_sablier(hugo, minutes : 30)` ;
`arreter_sablier(hugo, minutes : 50)`.
*État attendu.* **140** · 140 · Ouessant à 70 · 10, 9, 7, 9 · 2 · 0 · Sacha
· Sacha · Calme plat. Le sablier d'Hugo affiche « dépassé de 20 minutes ».

**Pas 11 — jeudi 7 janvier · Le Pont · Claire.**
*Légende.* Hugo dit « trêve » ; cinq minutes plus tard, Claire touche
« brèche », puis « la console s'arrête au sablier » : aucun nom n'est
demandé, une marque rouge apparaît sur la coque. Julien ne peut cocher
qu'un bloc sur trois ; pas de fanal ce jeudi.
« — Trêve. »
*Événements.* `signaler_breche(R3)` ; `blocs(julien : retour)` ;
`blocs(hugo : matin)` ; `blocs(sacha : matin, retour)` ; `blocs(claire :
retour)` ; `clore_point_du_soir(sacha)`.
*État attendu.* 140 · 140 · Ouessant à 70 · **10, 10, 8, 10** · 2 · **1**
(`R3`) · Sacha · Sacha · Calme plat. La ligne « pas faite » du dîner de
Julien est écrite.

**Pas 12 — vendredi 8 janvier · Mon poste · Julien.**
*Légende.* Claire, rentrée d'une journée dure, hisse le pavillon gris.
Julien, Coq, lance une *Ration chaude* : deux Souffle en moins pour lui,
deux en plus pour elle ; elle lui écrit un merci.
« — Les parents aussi ils ont le droit ? — Un par semaine, comme toi. »
*Événements.* `jour+` ; `hisser_pavillon(claire)` ; `pouvoir(julien,
ration_chaude, cible : claire)` ; `ecrire_merci(claire, julien, « Pour le
thé, et pour les pâtes. »)` ; `man(julien, M14, fond)` ; `man(julien, M18,
jour)` ; `man(hugo, M06, fond)` ; `man(hugo, M09, jour)` ; `man(hugo, M16,
initiative)` ; `man(sacha, M01, fond)` ; `man(sacha, M02, jour)` ;
`man(sacha, —, initiative, « J'ai vu que maman était à plat, alors j'ai
rangé ses chaussures et sa sacoche. »)`.
*État attendu.* **180** · 180 · Ouessant à 30 · 10, 10, **10, 8** · **3**
(lundi, mardi, vendredi) · 1 · Sacha, **Claire** · Sacha · Calme plat.

**Pas 13 — vendredi 8 janvier · Le Pont · Julien.**
*Légende.* Au point du soir, Julien répare : il portera au carré une
« veille de retour ». La marque rouge s'efface ; 180 milles, trente de
Ouessant.
« — La brèche d'hier, c'est moi. J'ai changé de cap tout seul. »
*Événements.* `reparer_breche(B1, reparation : R6, signeePar : julien,
proposition : « Veille de retour : un quart d'heure de console en plus le
soir où Julien rentre, si le poste du retour est tenu. »)` ; `blocs(julien :
journee, retour, soir)` (le dernier est perdu) ; `blocs(claire : retour,
soir)` (perdus) ; `blocs(sacha : matin, retour, soir)` (perdus) ;
`blocs(hugo : matin, retour, soir)` (perdus) ; `clore_point_du_soir(sacha)`.
*État attendu.* 180 · 180 · Ouessant à 30 · **10, 10, 10, 10** · 3 · **0**
· Sacha, Claire · Sacha · Calme plat. Un point « à voir » : la veille de
retour.

**Pas 14 — samedi 9 janvier · Le Pont · Sacha.**
*Légende.* Claire travaille. À 10 heures, couvert du petit-déjeuner,
lave-vaisselle et courses faits, *Le Narval* est à 195.
« — Il manque quinze ! »
*Événements.* `jour+` ; `man(sacha, M01, fond)` ; `man(hugo, M06, fond)` ;
`man(julien, M15, jour)`.
*État attendu.* **195** · 195 · Ouessant à **15** · 10, 10, 10, 10 · 3 · 0
· Sacha, Claire · Sacha · Calme plat.

**Pas 15 — samedi 9 janvier · Le Pont · Sacha.**
*Légende.* Sacha lance *Tous sur le pont* : quatre Souffle, cinq minutes
dans le salon, 205. Hugo prend l'aspirateur sans rien dire : 210, Ouessant ;
Julien, témoin, lui écrit un merci.
« — *Tous sur le pont !* »
*Événements.* `pouvoir(sacha, tous_sur_le_pont)` ; `man(hugo, M10, jour)` ;
`ecrire_merci(julien, hugo, « Pour l'aspirateur, pris sans qu'on demande
rien. »)`.
*État attendu.* **210** · 210 · îles Scilly à 210 · **6**, 10, 10, 10 ·
**4** (lundi, mardi, vendredi, samedi) · 0 · Sacha, Claire · Sacha · Calme
plat. Ouessant : atteinte et prévue le 9 janvier ; le bateau est sur
l'ancre d'Ouessant. Après le premier événement : 205.

**Pas 16 — samedi 9 janvier · Le Pont · Julien.**
*Légende.* Le soir, tournoi à quatre. Julien dépense 4 Souffle pour une
*Table du coq* — pique-nique sur le tapis du salon, manettes posées — et
Hugo s'achète un *Quart d'heure de rab* ; la journée finit à 225 milles.
*Événements.* `tenir_escale(ouessant)` ; `pouvoir(julien, table_du_coq)` ;
`prendre_permission(hugo, quart_d_heure_de_rab)` ; `man(julien, M14,
fond)` ; `man(sacha, M02, jour)` ; `man(claire, M16, fond)` ; `blocs(sacha :
matin, soir)` ; `blocs(hugo : matin)` ; `blocs(claire : journee, soir)`
(perdus) ; `blocs(julien : journee, soir)` ; `clore_point_du_soir(sacha)`.
*État attendu.* **225** · 225 · îles Scilly à 195 · **8, 7, 10, 8** · 4 · 0
· Sacha, Claire · Sacha · Calme plat. Ouessant : tenue le 9 janvier.

**Pas 17 — dimanche 10 janvier · Le Carré, temps 1 et 2 · Hugo.**
*Légende.* Premier carré : 255 milles, quatre fanaux sur sept. Hugo,
Navigateur, reporte la position sur la carte ; on lit les mercis.
*Événements.* `jour+` ; `man(sacha, M01, fond)` ; `man(sacha, M03, jour)` ;
`man(hugo, M06, fond)` ; `man(hugo, M12, jour)` ; `man(claire, M16, fond)` ;
`man(julien, M14, fond)` ; `ouvrir_carre` ; `reporter_position(hugo)`.
*État attendu.* **255** · 255 · îles Scilly à 165 · 8, 7, 10, 8 · 4 · 0 ·
Sacha, Claire · Sacha · Calme plat. `historique` : un point (semaine 1, 255
milles, 4 fanaux). Les quatre mercis s'affichent au temps 2.

**Pas 18 — dimanche 10 janvier · Le Carré, temps 3 · Claire.**
*Légende.* Point « à voir » : la veille de retour, adoptée à quatre voix —
Claire lève la main la dernière.
*Événements.* `trancher_a_voir(V1, adopte)` ; `modifier_reglement(amender,
R3, « Veille de retour : un quart d'heure de plus le soir où Julien rentre,
si le poste du retour est tenu. »)`.
*État attendu.* Compteurs du pas 17. `R3` porte un amendement daté du 10
janvier ; plus aucun point « à voir ».

**Pas 19 — dimanche 10 janvier · Le Carré, temps 4 à 6 · Sacha.**
*Légende.* Chacun garde sa manœuvre de fond ; pour les Scilly, ce sera une
soirée crêpes. Puis Sacha passe le sifflet à Hugo, Bosco de la semaine 2.
*Événements.* `choisir_fond(hugo, M06)` ; `choisir_fond(sacha, M01)` ;
`choisir_fond(claire, M16)` ; `choisir_fond(julien, M14)` ;
`proposer_escales(hugo, scilly, [E02, E03, E04])` ; `choisir_escale(scilly,
E03)` ; `passer_le_sifflet` ; `blocs(sacha : matin, soir)` ; `blocs(hugo :
matin, soir)` ; `blocs(claire : journee, soir)` (perdus) ; `blocs(julien :
journee, soir)` ; `clore_point_du_soir(sacha)`.
*État attendu.* 255 · 255 · îles Scilly à 165 (soirée crêpes) · **10, 9,
10, 10** · 4 · 0 · Sacha, Claire · Sacha (jusqu'à minuit) · Calme plat.

**Pas 20 — lundi 11 janvier · Le Pont · Hugo.**
*Légende.* Lundi : Hugo est Bosco et tient la Vigie à son tour ; les
pavillons gris sont rendus, les fanaux éteints, le compteur de la semaine
repart de zéro. Rien n'est retiré de ce qui est acquis.
*Événements.* `jour+` ; `tirer_meteo(vent_arriere, jour : 2027-01-13)`.
*État attendu.* 255 · **0** · îles Scilly à 165 · 10, 9, 10, 10 · **0** · 0
· **aucun** · **Hugo** (Navigateur et Vigie) · Vent arrière (mercredi).

**Contrôle de la semaine 1** (milles par marin : pour les tests seulement,
jamais à l'écran).

| Jour | Sacha | Hugo | Claire | Julien | Commun | Jour | Cumul |
|---|---|---|---|---|---|---|---|
| lundi 4 | 15 | 10 | 10 | 10 | — | 45 | 45 |
| mardi 5 | 0 | 15 | 10 | absent | — | 25 | 70 |
| mercredi 6 | 15 | 15 | 10 | absent | — | 40 | 110 |
| jeudi 7 | 10 | 5 | 10 | 5 | — | 30 | 140 |
| vendredi 8 | 15 | 15 | 0 | 10 | — | 40 | 180 |
| samedi 9 | 10 | 10 | 5 | 10 | 10 | 45 | 225 |
| dimanche 10 | 10 | 10 | 5 | 5 | — | 30 | 255 |

### Mois 1

**Pas 21 — dimanche 24 janvier · Le Carré, temps 1 · Claire.** Charge
`M1_CRISE`.
*Légende.* Semaine 3 : la nouveauté retombe, Julien est parti trois nuits,
140 milles seulement. Le bateau est à 620, à dix milles de Cork : pas
d'escale, et la porte d'Hugo claque. Claire, Bosco, s'en tient à ce qui est
écrit : le Livre ne fait de total pour personne.
« — C'est la faute d'Hugo ! Mercredi il a rien fait ! — Ton jeu de bébé,
j'en ai rien à faire. »
*Événements.* `ouvrir_carre` ; `reporter_position(hugo)`.
*État attendu.* **620** · 140 · Cork à **10** · 6, 8, 7, 4 · 2 · 0 · aucun
· Claire · Courrier du bord. Escales tenues : Ouessant, Scilly ; aucune ce
week-end. `historique` : trois points.

**Pas 22 — dimanche 24 janvier · Mon poste · Hugo.**
*Légende.* Le soir, Julien frappe à la cabine d'Hugo et lui propose son
tête-à-tête. Deux décisions suivent, dans les règles : Hugo reçoit enfin
son brevet d'officier et dessinera la traversée 2 ; le samedi, c'est lui
qui cuisinera.
Hugo, sur les cases à cocher : « c'est pour les petits ».
*Événements.* `tete_a_tete(julien, hugo)` ; `remettre_brevet(hugo)` ;
`choisir_fond(hugo, M13, jour : 5)`.
*État attendu.* Compteurs du pas 21. Carte de marin d'Hugo : « Officier » ;
manœuvre de fond : « lave-vaisselle ; le samedi : un plat pour tous ».
Tête-à-tête de Julien : utilisé.

**Pas 23 — dimanche 31 janvier · La Carte · sans acteur.** Charge
`M1_CORK`.
*Légende.* Semaine 4 : 190 milles, cumul 810, escale de Cork. Au 31
janvier : trois escales, un week-end en mer, aucune brèche ouverte.
*Événements.* `ouvrir_carre` ; `reporter_position(hugo)`.
*État attendu.* **810** · 190 · Hébrides à **30** · 9, 7, 10, 6 · 4 · 0 ·
aucun · Julien · Homme à la mer. Escales tenues : Ouessant (9 janvier),
Scilly (16), Cork (30). `historique` : quatre points (255, 480, 620, 810).

**Pas 24 — dimanche 14 février · Le Pont · Sacha.** Charge `T1_FIN`.
*Légende.* Le dernier dimanche avant les vacances, à 17 heures, *Le Narval*
est à 1 245. Sacha lance un *Tous sur le pont*, Hugo prend une manœuvre
orpheline : 1 260, Reykjavik.
*Événements.* `pouvoir(sacha, tous_sur_le_pont)` ; `man(hugo, M16,
initiative)`.
*État attendu.* **1 260** · 235 · arrivée · **5**, 6, 5, 8 · 5 · 0 · Claire
· Hugo · Silence radio. `traversee.arriveeLe` = 14 février ; Reykjavik
atteinte, grande escale prévue le **samedi 20 février** (ce week-end a déjà
eu les Féroé) ; un galon chacun (Sacha Gabier, Hugo Navigateur, Claire
Barreur, Julien Coq) ; relâche à partir du 15. Après le premier événement :
1 255.

### Mois 3

**Pas 25 — dimanche 7 mars · La Carte · Sacha.** Charge
`M3_EMBARQUEMENT`.
*Légende.* Traversée 2, dessinée par Hugo : Reykjavik – Horta, aux Açores,
« pour les cachalots ». L'ordre s'inverse : Julien prend Barreur, Claire
Gabier, et tous deux laissent à Sacha Navigateur, enfin ; Hugo prend Coq.
Les postes passent à la semaine.
*Événements.* Aucun.
*État attendu.* 1 260 (traversée 2 : 0 sur 1 260) · 0 · îles Vestmann à
210 · 7, 6, 7, 9 · 0 · 0 · aucun · Sacha (Hugo dès lundi) · pas de carte ·
étape d'effacement **2**.

**Pas 26 — dimanche 14 mars · Le Carré · Hugo.** Charge `M3_MOUILLAGE`.
*Légende.* Semaine 10 : Julien s'absente trois nuits, Claire travaille de
nuit, trois jours sans point du soir — mouillage automatique. Au carré,
Hugo, Bosco, lit la seule question : lever l'ancre, alléger, ou rester au
port ?
« — Alléger. Je n'en peux plus de cocher. »
*Événements.* `ouvrir_carre` ; `repondre_mouillage(alleger)`.
*État attendu.* 1 300 (traversée 2 : 40) · 40 · îles Vestmann à 170 · 7, 6,
7, 9 · 1 · 0 · aucun · Hugo · Banc de cachalots · étape d'effacement **3**,
mouillage levé. Avant les événements : « au mouillage depuis mardi ».

**Pas 27 — mercredi 7 avril · Mon poste · Sacha.** Charge `M3_AVRIL`.
*Légende.* Un soir d'avril, Sacha, sans qu'on lui demande rien, lance un
*Échange de quarts* pour qu'Hugo n'ait pas les poubelles le soir de son
match. La journée se juge d'une touche : belle, à trois présents.
*Événements.* `pouvoir(sacha, echange_de_quarts, marins : [sacha, hugo],
manoeuvres : [M01, M09])` ; `juger_journee(belle)` ;
`clore_point_du_soir(hugo)`.
*État attendu.* **2 010** (traversée 2 : 750) · 100 · Point Cachalot à 90 ·
**6**, 6, 9, 4 · 1 · 0 · aucun · Hugo · Vent debout. Avant les événements :
1 980 et Sacha à 8.

**Pas 28 — jeudi 8 avril · Livre de bord · Hugo.**
*Légende.* Le lendemain, une ligne au Livre. Le premier merci d'Hugo à son
frère.
« Merci Sacha. H. »
*Événements.* `jour+` ; `ecrire_merci(hugo, sacha, « Merci Sacha. H. »)`.
*État attendu.* 2 010 · 100 · Point Cachalot à 90 · 6, 6, 9, 4 · **2**
(mardi, jeudi) · 0 · aucun · Hugo · Vent debout.

### Mois 6

**Pas 29 — dimanche 27 juin · Le Carré, temps 3 · Claire.** Charge `M6`.
*Légende.* Troisième traversée bouclée. Ce qui tient : le couvert et la
table, les chaussures de Julien, le carré trois dimanches sur quatre, le
dîner du samedi d'Hugo ; ce qui ne tient pas : le matin de Sacha quand
Julien n'est pas là, et Claire, qui refait encore derrière. Au dernier
carré avant l'été, on vote la règle du futur téléphone d'Hugo, avant qu'il
n'arrive : il dormira dans la cale.
*Événements.* `ouvrir_carre` ; `modifier_reglement(ajouter, { id : R7,
texte : « La nuit, les téléphones dorment dans la cale », qui : « tous »,
reparation : « téléphone dans la cale dès le dîner, le lendemain » })`.
*État attendu.* **3 780** (traversée 3 : 1 260 sur 1 260, Dakar) · 0 ·
arrivée · 10, 4, 8, 6 · 2 · 0 · aucun · Sacha · pas de carte (relâche) ·
étape 3. Règlement : six règles et la règle constitutive.

**Pas 30 — dimanche 27 juin · Le Pont · sans acteur.**
*Légende.* Puis grand carénage : aucun jeu jusqu'en septembre.
*Événements.* `passer_le_sifflet` ; `ouvrir_carenage`.
*État attendu.* Compteurs du pas 29 ; `mode` = carénage ; le Pont affiche
« Grand carénage. Aucun jeu jusqu'en septembre. »

### Mois 12

**Pas 31 — dimanche 10 octobre · Le Carré, temps 1 · Julien.** Charge
`M12_T4`.
*Légende.* Traversée 4 : la tablette ne sort plus que le dimanche, les
pouvoirs sont trois cartons par semaine, et l'étape se juge au carré.
Hugo, en 6e, joue mollement.
*Événements.* `ouvrir_carre` ; `juger_etape(true)` ; `ecrire_merci(claire,
sacha, « Pour la musique du trajet de jeudi. », jour : 2027-10-07)`.
*État attendu.* **4 830** (traversée 4 : 1 050, Mar del Plata) · 210 · cap
Horn à 210 · 10, 10, 6, 8 · 1 (jeudi) · 0 · — · Julien · étape **4**. Mar
del Plata atteinte, escale prévue le samedi 16 octobre. Sacha : 9 ans,
taille M. Avant les événements : 4 620.

**Pas 32 — dimanche 28 novembre · Le Pont · Sacha.** Charge `M12_T5`.
*Légende.* Traversée 5, navigation sans instruments : plus de milles, plus
de Souffle ; restent les rôles, les mercis, le carré. Hugo ne prend plus de
rôle ; il vient au carré, cuisine le samedi, et dit toujours « trêve ».
*Événements.* `ecrire_merci(sacha, hugo, « Pour le gratin de samedi. »,
jour : 2027-11-27)`.
*État attendu.* Aucun chiffre de milles ni de Souffle à l'écran · position
à l'estime : semaine 3 sur 6, bateau à Sainte-Hélène · 1 fanal (samedi) · 0
brèche · Bosco Claire (elle tient Gabier et, comme Bosco, Barreur) · étape
**5**. Hugo : « équipier libre ».

**Pas 33 — dimanche 19 décembre · Le Carré · Hugo.** Charge `M12_FIN`.
*Légende.* Désarmement. On garde le carré deux dimanches par mois, le coup
de sifflet unique, le pavillon gris, la trêve, la cale, une escale par
mois ; on abandonne les milles, le Souffle, les cartes, la tablette.
*Événements.* `ouvrir_carre` ; `desarmer(garde : [« le carré, deux
dimanches par mois », « le coup de sifflet unique », « le pavillon gris »,
« la trêve », « la cale », « une escale par mois »], abandonne : [« les
milles », « le Souffle », « les cartes », « la tablette »])`.
*État attendu.* étape **6** · `mode` = désarmé · le rail ne garde que le
Livre de bord et la Carte ; la page de garde liste ce que l'on garde.

**Pas 34 — dimanche 19 décembre · Livre de bord · Sacha.**
*Légende.* Le Livre de bord, imprimé, est sous le sapin.
« — Et on repartira un jour ? — Quand tu veux. C'est toi qui traces la
route. »
*Événements.* `imprimer_livre`.
*État attendu.* `livreImprime` vrai ; le Livre affiche « Imprimé le 19
décembre 2027 — simulé dans ce démonstrateur ».

**Menu « Aller à… » de la régie.** J0 → pas 1 ; lundi → 3 ; mardi → 6 ;
mercredi → 8 ; jeudi → 10 ; vendredi → 12 ; samedi → 14 ; dimanche → 17 ;
mois 1 → 21 ; mois 3 → 25 ; mois 6 → 29 ; mois 12 → 31.

## 8. États de saut

**Façon de les dériver.** `js/data.js` contient dix **correctifs** ; un état
de saut = l'état obtenu en rejouant les pas 1 à 20, sur lequel on applique
par fusion profonde les correctifs successifs jusqu'à celui demandé (un
tableau remplace le tableau précédent). Le journal d'un état de saut
commence par une ligne `solde` (« Milles acquis auparavant : 480 ») dont
les `milles` complètent ceux des lignes détaillées, de sorte que
l'invariant `cumul = somme des milles` reste vrai. Tout ce qui n'est pas
dans le récit de l'option est une valeur **(dossier)**.

Les menus de la régie mènent : mois 1 → `M1_CRISE` ; mois 3 →
`M3_EMBARQUEMENT` ; mois 6 → `M6` ; mois 12 → `M12_T4`.

### 8.1 Traversée 1 (étape d'effacement 1)

| Champ | `M1_CRISE` | `M1_CORK` | `T1_FIN` |
|---|---|---|---|
| `date` | 2027-01-24 | 2027-01-31 | 2027-02-14 |
| `semaine.numero`, `bosco` | 3, claire | 4, julien | 6, hugo |
| `navire.cumul` = `position` | 620 | 810 | 1 245 |
| `semaine.milles` | 140 | 190 | 220 |
| `semaine.fanaux` (L→D) | ●○○○●○○ | ●●○●○●○ | ●●○●●●○ |
| `semaine.pavillons` | — | — | claire : 2027-02-14 |
| `semaine.meteo.carte` | courrier_du_bord | homme_a_la_mer (déclenchée) | silence_radio (jeudi 11) |
| Souffle S, H, C, J | 6, 8, 7, 4 | 9, 7, 10, 6 | 9, 6, 5, 8 |
| `presence.exceptions` | julien, du 19 au 21 janvier | idem | idem |
| Hugo | brevet non remis ; fond `M06` | brevet remis ; fond `M06`, samedi `M13` ; tête-à-tête de Julien utilisé | idem |
| Escales tenues | Ouessant 9 janv. (`E01`), Scilly 16 janv. (`E03`) | + Cork 30 janv. (`E05`), atteinte le 25 | + Hébrides 6 févr. (`E02`), Féroé 13 févr. (`E06`), atteinte le 8 |
| Escale suivante | Cork, `E05`, à 10 | Hébrides, `E02`, à 30 | Reykjavik, `E10`, à 15 |
| `historique` (cumul des points) | 255, 480 | 255, 480, 620 | 255, 480, 620, 810, 1 025 |
| `paquet.jouees` | calme_plat, vent_arriere, courrier_du_bord | + homme_a_la_mer | + dauphins, silence_radio |
| `jour` | — | — | orphelines : `M16` ; déjà faites : `M01`, `M03` (Sacha), `M06`, `M09` (Hugo), `M17` (Julien) |
| Règlement | `R3` amendée (veille de retour) | idem | idem |
| Lignes du journal à fournir | lun. 18 : merci de Claire à Hugo, « Pour les bacs sortis sous la pluie. » ; mar. 19 : *Main-forte* de Sacha pour Hugo (`M06`) ; mer. 20 : Hugo laisse filer, « Le lave-vaisselle n'a pas été vidé. » ; ven. 22 : merci de Julien à Sacha, « Pour m'avoir attendu avant de lancer le film. » | sam. 30 : escale de Cork tenue ; quatre mercis de la semaine | dim. 14 : pavillon gris de Claire ; les cinq manœuvres du jour |

Points de `historique` complets : semaine 1 — 255 milles, 4 fanaux, Sacha,
Calme plat ; semaine 2 — 225, 5, Hugo, Vent arrière ; semaine 3 — 140, 2,
Claire, Courrier du bord ; semaine 4 — 190, 4, Julien, Homme à la mer ;
semaine 5 — 215, 5, Sacha, Dauphins à l'étrave ; semaine 6 — 235, 5, Hugo,
Silence radio.

### 8.2 Traversée 2 (étapes 2, puis 3)

| Champ | `M3_EMBARQUEMENT` | `M3_MOUILLAGE` | `M3_AVRIL` |
|---|---|---|---|
| `date` | 2027-03-07 | 2027-03-14 | 2027-04-07 |
| `mode` | relâche (dernier jour) | mouillage, depuis le 2027-03-09, automatique | navigation |
| `effacement` | 2 | 2 | 3 |
| `traversee` | n° 2, « Les cachalots », carte `atlantique`, `departCumul` 1 260, début 2027-03-08, ordre de choix julien, claire, sacha, hugo, défi `D03` | idem | idem |
| `navire.cumul` = `position` | 1 260 | 1 300 | 1 980 |
| `semaine.numero`, `bosco` | 9, sacha | 10, hugo | 14, hugo |
| `semaine.milles` | 0 | 40 | 70 |
| `semaine.fanaux` | ○○○○○○○ | ●○○○○○○ | ○●○○○○○ |
| `semaine.meteo.carte` | — | banc_de_cachalots (vendredi 12) | vent_debout (vendredi 9) |
| `semaine.pointsDuSoir` | — | lundi seulement | lundi, mardi |
| Rôles | Sacha navigateur, Hugo coq, Claire gabier, Julien barreur | idem | idem |
| Souffle S, H, C, J | 7, 6, 7, 9 | 7, 6, 7, 9 | 8, 6, 9, 4 |
| Fonds | Sacha `M01`, Hugo `M09` (samedi `M13`), Claire `M16`, Julien `M14` | idem | idem |
| Galons | un chacun, traversée 1 | idem | idem |
| `presence.exceptions` | — | julien, du 9 au 11 mars | idem |
| Escales | îles Vestmann, `E04`, à 210 | à 170 | tenues : Vestmann 20 mars (`E04`), Rockall 27 mars (`E07`), Porcupine 3 avril (`E09`) ; Point Cachalot, `E02`, à 120 |
| `historique` | les six points de la traversée 1 | idem | + semaines 10 (40 ; 1 300), 11 (200 ; 1 500), 12 (220 ; 1 720), 13 (190 ; 1 910) |
| Défi et caps | `D01` de la traversée 1 : tenu ; caps reconduits | idem | idem |
| `paquet` | paquet de la traversée 2 (9.8), rien de joué | banc_de_cachalots joué | + quart_de_nuit, vent_arriere, dauphins, vent_debout |

### 8.3 Traversées 3 à 5

| Champ | `M6` | `M12_T4` | `M12_T5` | `M12_FIN` |
|---|---|---|---|---|
| `date` | 2027-06-27 | 2027-10-10 | 2027-11-28 | 2027-12-19 |
| `mode` | relâche (arrivée le 20 juin) | navigation | navigation | navigation |
| `effacement` | 3 | 4 | 5 | 5 |
| `traversee` | n° 3, « Les alizés », `departCumul` 2 520, du 10 mai au 20 juin, ordre hugo, sacha, claire, julien, défi `D04` tenu | n° 4, « Le Grand Sud », `departCumul` 3 780, début 6 sept., ordre inversé, défi `D05` | n° 5, « Le retour », `departCumul` 5 040, début 8 nov. | idem |
| `navire.cumul` = `position` | 3 780 | 4 620 | 5 040 | 5 040 |
| `semaine.numero`, `bosco` | 25, sacha | 40, julien | 47, claire (rôle vacant : barreur) | 50, hugo (équipier libre : aucun rôle vacant tenu cette semaine) |
| Rôles | Hugo barreur, Sacha coq, Claire navigateur, Julien gabier | Julien navigateur, Claire coq, Sacha barreur, Hugo gabier | Sacha navigateur, Claire gabier, Julien coq ; Hugo `equipier_libre` | idem |
| Souffle S, H, C, J | 10, 4, 8, 6 | 10, 10, 6, 8 | non affiché | non affiché |
| `cartesPouvoir` | — | 1, 3, 2, 0 | — | — |
| Sacha | 8 ans, S | 9 ans, M (anniversaire le 12 septembre) | idem | idem |
| `semaine.fanaux` | ○○●○○●○ | ○○○○○○○ | ○○○○○○○ | ○●○○●○○ |
| Escales | les six de la traversée 3 tenues ; grande escale le 26 juin | Mindelo, Fernando de Noronha, Salvador, Rio (9 oct.) tenues | une escale par mois, décidée au carré | idem |
| Galons | trois chacun (9.11) | idem | quatre chacun | idem |
| Caps | Hugo `C03` tenu ; Sacha `C01`, Claire `C05`, Julien `C04` en route | idem | idem | idem |
| `vue.semaineSurSix` | — | — | 3 | 6 |

### 8.4 Ce qui a disparu de l'interface à chaque saut

| Saut | Étape | Disparu |
|---|---|---|
| mois 1 | 1 | rien |
| mois 3 (7 mars) | 2 | les trois boutons de bloc de Mon poste |
| mois 3 (à partir du 14 mars) | 3 | de plus : les boutons de quart, le tableau en saisie, les orphelines, l'initiative comptée, les pavillons sur le Pont ; le point du soir tient en une touche |
| mois 6 | 3, puis carénage | tout est figé pendant l'été |
| mois 12 (octobre) | 4 | de plus : toute saisie en semaine, les cartes de pouvoir à l'écran, la réglette en milles fins |
| mois 12 (novembre) | 5 | de plus : milles, Souffle, permissions, réglette |
| mois 12 (19 décembre) | 6 | tout, sauf le Livre de bord et la Carte |

## 9. Catalogues complets

### 9.1 Rôles

| Id | Rôle | Service | Pouvoirs | Privilège | Devoir | Rythme du devoir |
|---|---|---|---|---|---|---|
| `vigie` | Vigie | voit et fait voir | `dernier_appel`, `bien_vu` | choisit sa place en premier (table, canapé, banquette) | annonce le programme du jour au petit-déjeuner | jour |
| `gabier` | Gabier | prête ses bras | `main_forte`, `tous_sur_le_pont` | réserve en premier sa manœuvre du jour | vérifie le soir que l'entrée est dégagée | jour |
| `coq` | Coq | réconforte | `ration_chaude`, `table_du_coq` | choisit un dîner par semaine dans la liste | annonce le menu, met l'eau et le pain | jour |
| `barreur` | Barreur | donne le tempo | `changement_d_amure`, `veille_prolongee` | choisit la musique (voiture, petit-déjeuner du samedi) | annonce « départ dans dix minutes » le matin | jour |
| `navigateur` | Navigateur | trace la route | `echange_de_quarts`, `route_libre` | prépare les trois propositions d'escale | reporte la position sur la carte au carré | semaine |

### 9.2 Pouvoirs (texte des cartes)

| Id | Nom | Coût | Texte de la carte |
|---|---|---|---|
| `dernier_appel` | Dernier appel | 1 | Un second coup de sifflet, amical. Après lui, la chose compte encore. |
| `bien_vu` | Bien vu | 3 | Double les milles d'une manœuvre faite par un autre aujourd'hui. |
| `main_forte` | Main-forte | 3 | Tu fais la manœuvre d'un marin qui l'accepte. Elle compte pour lui. |
| `tous_sur_le_pont` | Tous sur le pont | 4 | Cinq minutes, tous les présents sur un même chantier : +10 milles. |
| `ration_chaude` | Ration chaude | 2 | Tu prépares une boisson ou un goûter à un marin. Il gagne 2 Souffle. |
| `table_du_coq` | Table du coq | 4 | Ce soir, le dîner devient repas de bord : pique-nique au salon, bougies. |
| `changement_d_amure` | Changement d'amure | 2 | Tu reportes à demain, sans perte, la manœuvre d'un autre. |
| `veille_prolongee` | Veille prolongée | 4 | Quinze minutes de plus avant l'extinction des feux, pour un autre. Vendredi ou samedi. |
| `echange_de_quarts` | Échange de quarts | 2 | Tu permutes les manœuvres de deux marins qui sont d'accord. |
| `route_libre` | Route libre | 4 | Tu fais écarter la carte Météo de la semaine. Le Bosco en tire une autre. |

### 9.3 Postes (gestes proposés à la composition des blocs)

| Id | Bloc ou geste | Qui | Durée |
|---|---|---|---|
| `G01` | Poste du matin : levé, habillé, dents, sac prêt à l'heure | 7 ans et plus | 20 min |
| `G02` | Poste du retour : goûter rangé, cartable vidé, devoirs faits avant le dîner | 7 ans et plus | 20 à 45 min |
| `G03` | Poste du soir : douche, linge au panier, dents, lumière à l'heure | 7 ans et plus | 20 min |
| `G04` | Dix minutes assis au retour du travail avant toute tâche | parent | 10 min |
| `G05` | Téléphone professionnel dans la cale de 18 h 30 à 20 h 30 | parent | — |
| `G06` | Écran éteint à 22 h 30 | parent | — |
| `G07` | Ses affaires rangées en rentrant (chaussures, veste, sacoche) | parent | 2 min |
| `G08` | Liaison radio : appel à 19 h 30 quand on est en déplacement | parent | 5 min |
| `G09` | Ne pas refaire derrière un marin : dire « à reprendre » ou laisser | parent | — |
| `G10` | « Je ne change pas de cap tout seul » : aucune règle levée sans le carré | parent | — |

### 9.4 Manœuvres — 5 milles chacune

| Id | Manœuvre | Taille | Durée | Phrase au Livre (après le prénom) |
|---|---|---|---|---|
| `M01` | Mettre le couvert | S | 5 min | a mis le couvert |
| `M02` | Débarrasser la table et passer l'éponge | S | 5 min | a débarrassé la table |
| `M03` | Ranger chaussures et manteaux de l'entrée | S | 5 min | a rangé l'entrée |
| `M04` | Arroser les plantes | S | 5 min | a arrosé les plantes |
| `M05` | Nourrir les animaux, changer l'eau | S | 5 min | a nourri les animaux |
| `M06` | Vider le lave-vaisselle | M | 8 min | a vidé le lave-vaisselle |
| `M07` | Remplir et lancer le lave-vaisselle | M | 8 min | a lancé le lave-vaisselle |
| `M08` | Plier et distribuer le linge | M | 10 min | a plié et distribué le linge |
| `M09` | Sortir les poubelles et rentrer les bacs | L | 10 min | a sorti les bacs |
| `M10` | Passer l'aspirateur dans une pièce commune | L | 15 min | a passé l'aspirateur |
| `M11` | Lancer une machine et l'étendre | L | 15 min | a lancé et étendu une machine |
| `M12` | Nettoyer lavabo et miroir de la salle de bains | L | 10 min | a nettoyé le lavabo |
| `M13` | Préparer un plat simple pour tous | L | 15 min | a préparé un plat pour tous |
| `M14` | Préparer le dîner | XL | 30 min | a préparé le dîner |
| `M15` | Faire les courses de la semaine | XL | 60 min | a fait les courses |
| `M16` | Lessive complète : lancer, étendre, plier | XL | 30 min | a fait la lessive |
| `M17` | Papiers, rendez-vous, inscriptions | XL | 20 min | a fait les papiers |
| `M18` | Remettre la cuisine en ordre après le dîner (ajout des Morel) | XL | 15 min | a remis la cuisine en ordre |
| `M19` | Ménage à fond d'une pièce (ajout des Morel) | XL | 20 min | a fait une pièce à fond |
| `M20` | Trajets d'activités : conduire et ramener (ajout des Morel) | XL | 30 min | a fait les trajets |
| — | Initiative : « j'ai vu que… alors j'ai… » (enfants, une par jour) | toutes | libre | texte dicté |

Par défaut `M01` à `M17` sont cochées ; les Morel décochent `M05` (pas
d'animaux) et ajoutent `M18` à `M20`.

### 9.5 Règlement de bord

| Id | Règle | Qui | Réparation prévue | Origine |
|---|---|---|---|---|
| `R1` | Un seul coup de sifflet par chose et par jour | tous, parents d'abord | s'excuser et laisser faire | défaut |
| `R2` | Pas d'écran à table, téléphones dans la cale | tous | téléphone dans la cale jusqu'au lendemain soir | défaut |
| `R3` | La console s'arrête au sablier | enfants ; parents pour leurs séries | minutes en trop rendues le lendemain, une pour une | défaut |
| `R4` | Ni coups ni insultes : on demande la trêve | tous | rituel de paix, puis une manœuvre à deux | défaut |
| `R5` | On frappe avant d'entrer dans une cabine | tous | s'excuser, ressortir, frapper | enfants (Hugo) |
| `R6` | On ne change le Règlement qu'au carré | parents | le dire au point du soir et porter la proposition au carré | constitutive |
| `R7` | La nuit, les téléphones dorment dans la cale (votée le 27 juin) | tous | téléphone dans la cale dès le dîner, le lendemain | carré |

### 9.6 Gestes et rituels (sans mille ni Souffle)

| Id | Exemple de merci proposé dans le dialogue |
|---|---|
| `T01` | Pour l'aide aux devoirs. |
| `T02` | Pour m'avoir consolé. — Pour le jeu, quand je m'ennuyais. |
| `T03` | Pour m'avoir prêté ses affaires sans que je demande. |
| `T04` | Pour le verre d'eau et la couverture. |
| `T05` | Pour avoir fait ma manœuvre, sans pouvoir et sans le dire. |
| `T06` | Pour s'être excusé après s'être emporté. (à un parent) |

| Rituel | Qui, durée | Ce que l'application en garde |
|---|---|---|
| Point du soir | tous, 2 min par jour | la clôture |
| Carré du dimanche | tous, 15 min | le point de la semaine |
| Escale | tous, une soirée | « tenue le… » |
| Embarquement | tous, 30 min, au début de chaque traversée | route, rôles, défi, caps |
| Rembarquement après une absence | 5 min | une ligne au Livre |

### 9.7 Permissions et déblocages

| Id | Intitulé | Coût | Contraintes vérifiées par le moteur |
|---|---|---|---|
| `premier_servi` | Premier servi à un repas | 1 | — |
| `musique_trajet` | Choisir la musique d'un trajet (prime, pour ce trajet, sur le privilège du Barreur) | 2 | — |
| `quart_d_heure_de_rab` | Quart d'heure de rab : coucher retardé de 15 min | 4 | vendredi ou samedi ; pas déjà quinze minutes ce soir |
| `console_en_plus` | Quinze minutes de console en plus | 4 | samedi ou dimanche ; une fois par semaine et par marin |
| `grasse_matinee` | Grasse matinée : pas de poste du matin | 4 | pour un samedi ou un dimanche de la semaine (`le`) ; avant que ce bloc ne soit déclaré ; le bloc n'est « pas dû » ce jour-là |
| `film` | Choisir le film de la soirée | 5 | — |
| `diner_au_choix` | Dîner de son choix dans la liste | 5 | — |
| `heure_tranquille` | Une heure tranquille : personne ne me demande rien (parents compris) | 6 | — |
| `petit_dejeuner_au_lit` | Petit-déjeuner au lit le dimanche, servi par un volontaire | 6 | paramètre `volontaire` : un autre marin |
| `soiree_libre` | Soirée libre : les autres tiennent la maison | 8 | adulte |
| `copain_a_dormir` | Inviter un copain à dormir | 10 | enfant ; crée un point « à voir » : fixer la date |
| (offrir) | Offrir une permission à un autre marin | son coût | paramètre `pour` |
| `tete_a_tete` | Tête-à-tête de 30 min avec le marin de son choix | gratuit | une fois par traversée |

| Déblocage | Condition | Effet |
|---|---|---|
| Galon du rôle | rôle tenu une traversée entière | une barrette sur la carte de marin |
| Changement de taille | anniversaires de 9 et 11 ans | taille M, puis L ; ligne au Livre |
| Brevet d'officier | 11 ans, remis au carré ou par un adulte | tracer la traversée, écrire des cartes Météo, ouvrir l'Armement avec un adulte |
| Jours de relâche | traversée finie avant les vacances | `mode` relâche |

### 9.8 Le paquet Météo

Les douze cartes par défaut. « Jour » : *libre* = le Bosco le fixe au
tirage ; sinon jour imposé.

| Id | Carte | Texte lu | Jour | Effet dans le moteur |
|---|---|---|---|---|
| `calme_plat` | Calme plat | Un soir sans écran pour personne après 18 h. On sort un jeu. | libre | aucun |
| `vent_arriere` | Vent arrière | Un jour, chaque manœuvre vaut 10 milles. | libre | `valeurDuJour` = 10 ce jour-là (initiatives comprises ; pas *Tous sur le pont*) ; étape 3 : verdict doublé |
| `brume` | Brume | Un dîner entier en chuchotant. | libre | aucun |
| `quart_inverse` | Quart inversé | Un jour, parents et enfants échangent leurs manœuvres de fond. | libre | ce jour-là, la manœuvre de fond d'un adulte se déclare par un enfant et inversement, taille levée, une chacun |
| `avarie_de_cambuse` | Avarie de cambuse | Les enfants composent un dîner avec ce qu'il y a. | libre | ce soir-là, `M14` se déclare par un enfant, taille levée |
| `dauphins` | Dauphins à l'étrave | Rien à faire : dessert pour tous mardi. | mardi | aucun |
| `courrier_du_bord` | Courrier du bord | Chacun écrit un mot à un marin ; lecture au carré. | semaine | une rubrique « Courrier » au temps 2 du carré ; ce ne sont pas des mercis |
| `homme_a_la_mer` | Homme à la mer (exercice) | Au signal du Bosco, tous sur un chantier cinq minutes : +10 milles. | au signal | `declencher_meteo` : +10, une fois |
| `petole` | Pétole | Mercredi sans quart ; le bateau dérive seul de 20 milles. | mercredi | +20 au passage au mercredi ; aucune manœuvre ce jour-là |
| `visite_au_port` | Visite au port | On invite quelqu'un à dîner ; les marins lui expliquent le bord. | libre | un *Bien vu* gratuit au nom du passager |
| `silence_radio` | Silence radio | Un soir, les parents n'ont droit à aucun coup de sifflet. | libre | aucun (un coup de sifflet ce soir-là est une brèche `R1`) |
| `carte_blanche` | Carte blanche | Le Bosco invente l'événement ; l'équipage l'approuve. | libre | `declencher_meteo(texte)` : 140 caractères, aucun effet de compteur |

Ordre de la pioche à J0 : brume, calme_plat, vent_arriere,
courrier_du_bord, homme_a_la_mer, dauphins, silence_radio, petole,
quart_inverse, avarie_de_cambuse, visite_au_port, carte_blanche.

**Quatre cartes écrites par l'équipage à la traversée 2 (dossier).** Elles
remplacent Brume, Courrier du bord, Visite au port et Avarie de cambuse.

| Id | Carte | Texte lu | Jour | Effet |
|---|---|---|---|---|
| `banc_de_cachalots` | Banc de cachalots | Un soir, on éteint tout et on écoute un disque en entier. | libre | aucun |
| `quart_de_nuit` | Quart de nuit | Un dîner aux bougies, toutes lumières éteintes. | libre | aucun |
| `escale_technique` | Escale technique | Samedi, on répare ensemble quelque chose qui traîne : +10 milles. | samedi | comme `homme_a_la_mer` |
| `vent_debout` | Vent debout | Un jour, on fait tout à l'envers : le dessert d'abord. | libre | aucun |

Ordre de la pioche à l'embarquement de la traversée 2 : banc_de_cachalots,
quart_de_nuit, vent_arriere, dauphins, vent_debout, calme_plat,
escale_technique, homme_a_la_mer, silence_radio, petole, quart_inverse,
carte_blanche.

À l'étape 5, le paquet se joue sans les cartes à milles (Vent arrière,
Homme à la mer, Pétole, Escale technique).

### 9.9 Escales, défis, caps

| Id | Escale |
|---|---|
| `E01` | Tournoi de console à quatre, parents inclus |
| `E02` | Film choisi ensemble |
| `E03` | Soirée crêpes |
| `E04` | Grand jeu de société |
| `E05` | Dîner du port : on cuisine un plat du pays de l'escale |
| `E06` | Bivouac dans le salon |
| `E07` | Balade à vélo et goûter dehors |
| `E08` | Piscine |
| `E09` | Soirée cartes et bougies |
| `E10` | Grande escale de fin de traversée : une demi-journée (mer, patinoire ou randonnée) |

| Id | Défi de traversée | Morel |
|---|---|---|
| `D01` | Vider le garage pour y installer une table de ping-pong | traversée 1 |
| `D02` | Un repas complet cuisiné par les enfants pour les grands-parents | — |
| `D03` | Tout le monde sait lancer une machine | traversée 2 |
| `D04` | Un potager en bacs | traversée 3 |
| `D05` | L'album photo de l'année | traversée 4 |

| Id | Cap personnel | Pour | Morel |
|---|---|---|---|
| `C01` | Être prêt le matin sans coup de sifflet | 8 ans | Sacha |
| `C02` | Cuire des pâtes seul | 9 ans | (Tom) |
| `C03` | Cuisiner le dîner du samedi | 11 ans | Hugo |
| `C04` | Être rentré pour le dîner du vendredi | parent | Julien |
| `C05` | Ne plus repasser derrière les enfants | parent | Claire |
| `C06` | Laisser faire, même quand c'est plus lent | parent | (Élodie) |

### 9.10 Routes

Seuils en milles depuis le départ de la traversée, pour une étape de 210.
Coordonnées (lon, lat) pour le tracé ; les points entre parenthèses sont de
simples points de passage.

| Traversée | Carte | Départ, puis escales 1 à 6 |
|---|---|---|
| 1 « Cap sur l'Islande » | `detail_nord` | `saint_malo` Saint-Malo · `ouessant` Ouessant 210 · `scilly` îles Scilly 420 · `cork` Cork 630 · `hebrides` Hébrides 840 · `feroe` Féroé 1 050 · `reykjavik` Reykjavik 1 260 — tracé en 6.5 |
| 2 « Les cachalots » | `atlantique` | `reykjavik` (−21.95, 64.15) · (−22.9, 63.6) · `vestmann` îles Vestmann (−20.3, 63.3) 210 · `rockall` Rockall (−13.7, 57.6) 420 · `porcupine` banc de Porcupine (−13.9, 53.3) 630 · `point_cachalot` Point Cachalot (−20.0, 46.0) 840 · `flores` Flores (−31.2, 39.45) 1 050 · `horta` Horta (−28.63, 38.53) 1 260 |
| 3 « Les alizés » | `atlantique` | `horta` · `ponta_delgada` Ponta Delgada (−25.67, 37.74) · `funchal` Madère (−16.91, 32.65) · `las_palmas` Las Palmas (−15.43, 28.13) · `dakhla` Dakhla (−16.4, 23.7) · `cap_blanc` cap Blanc (−17.3, 20.9) · `dakar` Dakar (−17.7, 14.7) |
| 4 « Le Grand Sud » | `atlantique` | `dakar` · `mindelo` Mindelo (−24.98, 16.89) · `fernando` Fernando de Noronha (−32.42, −3.85) · `salvador` Salvador de Bahia (−38.3, −13.0) · (−37.5, −18.0) (−40.5, −23.5) · `rio` Rio de Janeiro (−43.1, −23.1) · (−45.5, −27.5) (−53.0, −36.0) · `mar_del_plata` Mar del Plata (−57.3, −38.1) · (−60.0, −45.0) (−63.5, −53.5) (−65.0, −55.6) · `cap_horn` cap Horn (−67.27, −56.0) |
| 5 « Le retour » | `atlantique` | `cap_horn` · `malouines` îles Malouines (−57.8, −51.7) · `tristan` Tristan da Cunha (−12.28, −37.11) · `sainte_helene` Sainte-Hélène (−5.7, −15.97) · `praia` Cap-Vert (−23.5, 14.93) · `horta` Açores (−28.63, 38.53) · (−10.0, 46.5) (−5.5, 48.6) (−3.0, 49.1) · `saint_malo` Saint-Malo (−2.02, 48.65) |

### 9.11 Calendrier simulé (dossier)

| Période | Dates | Étape d'effacement prévue | Rôles des Morel (S, H, C, J) |
|---|---|---|---|
| Armement | dim. 3 janvier 2027 | — | — |
| Traversée 1 | lun. 4 janvier – dim. 14 février (semaines 1 à 6) | 1 | gabier, navigateur, barreur, coq |
| Relâche, vacances d'hiver | 15 février – 7 mars | — | — |
| Traversée 2 | lun. 8 mars – dim. 9 mai (interrompue par les vacances du 17 avril au 2 mai) | 2, puis 3 dès le 14 mars | navigateur, coq, gabier, barreur |
| Traversée 3 | lun. 10 mai – dim. 20 juin ; relâche jusqu'au 27 juin | 3 | coq, barreur, navigateur, gabier |
| Grand carénage | 28 juin – 5 septembre | — | — |
| Traversée 4 | lun. 6 septembre – dim. 17 octobre | 4 | barreur, gabier, coq, navigateur |
| Vacances | 18 octobre – 7 novembre | — | — |
| Traversée 5 | lun. 8 novembre – dim. 19 décembre | 5 | navigateur, —, gabier, coq |
| Désarmement | dim. 19 décembre 2027 | 6 | — |

Milles par semaine de la traversée 2 : 40, 200, 220, 190, 210, 200, puis
200 à la reprise (arrivée à Horta le 9 mai). Traversée 3 : 205, 215, 190,
220, 210, 220. Galons en fin d'année : un par traversée achevée et par
porteur ; Hugo n'en reçoit pas à la traversée 5.

### 9.12 Étapes d'effacement

| Étape | Nom affiché | Prévue pour | Poste | Quart et milles | Souffle | Pouvoirs | Tablette |
|---|---|---|---|---|---|---|---|
| 1 | Règles complètes | traversée 1 | trois touches par jour | une touche par manœuvre | +1 par bloc | payés en Souffle | tous les jours |
| 2 | Postes à la semaine | traversée 2 | coté au carré : 3, 2 ou 1 par bloc | inchangé | 3 à 9 par semaine | inchangés | tous les jours |
| 3 | Une touche par jour | traversée 3 | plus de cote | un verdict par jour : 10, 5 ou 0 mille par marin présent | +6 le lundi | inchangés | une fois par jour |
| 4 | Tablette du dimanche | traversée 4 | — | l'étape, jugée au carré | +6 le lundi, pour les permissions | trois cartons par semaine | le dimanche |
| 5 | Sans instruments | traversée 5 | — | plus de milles ; position à l'estime | plus de Souffle | sur parole | le dimanche |
| 6 | Désarmé, mode journal | à partir du dernier carré | — | — | — | — | à volonté, pour lire |

### 9.13 Phrases du Livre et messages d'erreur

| Type de ligne | Phrase (les variables entre crochets) |
|---|---|
| `bloc` | « [Prénom] a tenu son poste [du matin]. +1 Souffle » ; au plafond : « … Souffle au plafond. » |
| `manoeuvre` | « [Prénom] [phrase de 9.4]. +5 milles pour le bateau » |
| initiative libre | « [Prénom] : “[texte]”. +5 milles » |
| orpheline prise | « [Prénom] a pris [la manœuvre] orpheline. +5 milles » |
| `pas_faite` | « [La manœuvre] n'a pas été faite. » |
| `pavillon` | « [Prénom] hisse le pavillon gris. Aucun reproche. » |
| `pouvoir` | « [Prénom], [Rôle], lance [Pouvoir] pour [Prénom]. −[n] Souffle » |
| `permission` | « [Prénom] prend : [intitulé]. −[n] Souffle » |
| `merci` | « Merci à [Prénom] : “[texte]” — [Prénom] » |
| `breche` | « Une brèche : [règle]. » |
| `reparation` | « Brèche refermée : [réparation]. » ; signée : « … — [Prénom] » |
| `a_reprendre` | « À reprendre : [la manœuvre]. » |
| `a_voir` | « À voir au carré : [texte]. » |
| `meteo` | « Carte Météo : [titre]. [texte] » ; « Carte écartée : [titre]. » |
| `escale` | « [Lieu] est en vue. Escale [samedi]. » ; « Escale tenue : [intitulé]. » |
| `carre` | « Le point : [n] milles cette semaine, [n] fanaux. » ; « [Prénom] passe le sifflet à [Prénom]. » |
| `mouillage` | « Au mouillage. Rien n'est perdu. » ; « On lève l'ancre. » |
| `taille` | « [Prénom] a [n] ans : taille [M]. » |
| `verdict` | « Belle journée : +[n] milles. » ; « Journée moyenne : +[n] milles. » ; « En panne aujourd'hui. Demain est un autre jour. » |

| Code | Message |
|---|---|
| `ERR_SOUFFLE` | Il te manque [n] Souffle. |
| `ERR_PAS_TON_POUVOIR` | Ce pouvoir n'est pas à ton rôle cette semaine. |
| `ERR_POUR_SOI` | Un pouvoir ne sert jamais son seul porteur. |
| `ERR_DEJA_FAIT` | Déjà fait aujourd'hui. |
| `ERR_SOUS_TA_TAILLE` | Sous ta taille : laisse-la aux plus petits. |
| `ERR_RESERVEE` | C'est la manœuvre de fond de [Prénom]. |
| `ERR_UNE_PAR_JOUR` | Une seule initiative par jour. |
| `ERR_PAVILLON_DEJA` | Ton pavillon gris de la semaine est déjà hissé. |
| `ERR_PAVILLON_HISSE` | Pavillon gris : ton quart n'est pas dû aujourd'hui. |
| `ERR_ABSENT` | [Prénom] n'est pas à bord aujourd'hui. |
| `ERR_PAS_DU` | Ce bloc n'est pas dû aujourd'hui. |
| `ERR_MERCI_A_SOI` | On ne s'écrit pas un merci à soi-même. |
| `ERR_PAS_LE_BOSCO` | C'est au Bosco de la semaine. |
| `ERR_HORS_CARRE` | Le Règlement ne se change qu'au carré. |
| `ERR_FOND_PRIS` | [Prénom] a déjà choisi cette manœuvre. |
| `ERR_MOUILLAGE` | Le bateau est au mouillage. Levez l'ancre d'abord. |
| `ERR_PETOLE` | Pétole : pas de quart aujourd'hui. |
| `ERR_PAS_LE_JOUR` | Pas aujourd'hui : [contrainte]. |
| `ERR_BIEN_VU` | Cette manœuvre a été « bien vue » : on ne la reprend pas. |
| `ERR_CLOS` | Le point du soir est clos. À demain. |
| `ERR_ETAPE` | Cela ne se compte plus à cette étape. |
| `ERR_EFFECTIF` | Plus de cinq porteurs de rôle : non prévu. |
| `ERR_ADULTE` | L'Armement s'ouvre avec un adulte. |

### 9.14 Modèles de réglages par famille

Données de référence ; seuls les Morel et les Garnier sont chargés.

| Réglage | Morel | Garnier | Benali-Rousseau | Lefèvre | Petit-Diallo |
|---|---|---|---|---|---|
| Jours de marin | 26 | 14 et 10, moyenne 12 | 28 | 31,5 (Zoé, mousse) | 35 et 21, moyenne 28 |
| Étape | 210 | 100 | 220 | 250 | 220 |
| Porteurs de rôle | 4 ; le Bosco tient le cinquième | 2 ; deux rôles chacun, le cinquième au Bosco | 4 | 4 et une mousse | 5 ; rôles de Jules et d'Emma au Bosco en leur absence |
| Étape d'effacement de départ | 1 | 2 | 1 | 3 | 1 |
| Permissions | actives | actives | **supprimées** | actives | actives |
| Support | tablette | carte imprimée, bouchons, photo du jour | tablette | tableau physique dès le premier jour | tablette |
| Particularités | trois manœuvres XL ajoutées | Mamie Jo, pilote du mercredi et juge de port ; mouillage quand Tom est absent | pictogrammes pour Noé ; sa manœuvre de fond avec un parent le premier mois | pictogrammes pour Zoé ; Léna officier d'emblée, « équipière libre » possible | blocs d'Emma en trois balises matérielles ; rembarquement chaque lundi de reprise |
| Contresignataires | les deux parents | Élodie | les deux parents | les deux parents | Sophie et Karim |

### 9.15 Le jeu de données du *Poulpe* (lot 2, mode Libre)

| Champ | Valeur |
|---|---|
| Bateau | *Le Poulpe*, même route que la traversée 1 **(dossier)**, étape 100 : seuils 100 à 600 |
| Tom | né le 2017-05-30 **(dossier)**, 9 ans, taille M, pavillon T ; rôles `gabier` et `navigateur` ; fond `M01` (une taille en dessous, accepté) ; cap `C02` ; blocs : matin (levé, habillé, dents, sac prêt à 8 h), retour (goûter rangé, cartable vidé, devoirs faits avant le dîner), soir (douche, linge au panier, dents, lumière à 21 h) |
| Élodie | née le 1990-08-14 **(dossier)**, 36 ans, XL, pavillon E ; rôles `coq` et `barreur` ; fond `M14` ; cap `C06` ; blocs : journée (ne pas refaire derrière un marin), retour (dix minutes assise en rentrant), soir (écran éteint à 22 h 30) |
| Bosco | Tom les semaines impaires, Élodie les semaines paires ; rôle vacant : `vigie` |
| Étape d'effacement | 2 dès le départ ; point du soir « de trente secondes » |
| Présence | Tom absent un week-end sur deux, à partir des 16 et 17 janvier ; ces jours-là `mode` = mouillage (`reglages.mouillageSiAbsent: ["tom"]`), sans question au carré |
| Tableau | `M01` à `M17` sauf `M05` |
| Règlement **(dossier)** | `R1`, `R2`, `R4`, `R5`, et `R6` |
| Défi **(dossier)**, escale | `D03` ; première escale `E06`, bivouac dans le salon |
| Tiers | Mamie Jo : le mercredi, les lignes de Tom portent « signé Mamie Jo » (simulé) ; « juge de port » : un point « à voir » peut lui être soumis le mercredi (texte seulement) |
| Souffle de départ | 5 chacun |

Vérifications propres : étape = 100 ; `rolesDe(tom)` en semaine 1 = gabier,
navigateur, vigie ; *Changement d'amure* d'Élodie ne peut viser que Tom ;
*Main-forte* de Tom pour Élodie se fait sur une manœuvre à sa taille ; au
carré, `evaluer_postes` crédite de 3 à 9 Souffle.

## 10. Ce qui est simulé

Tout élément simulé porte l'étiquette « simulé dans ce démonstrateur »
(petites capitales, `--encre-2`, filet pointillé).

| Élément | Dans le produit | Dans le démonstrateur |
|---|---|---|
| Mémo vocal (merci dicté, « j'ai vu que… ») | dictée au micro | un bouton « Dicter » remplit le champ avec la phrase prévue par le scénario, ou avec un exemple de 9.6 ; aucun accès au micro |
| Tableau de liège à codes QR | une photo du tableau enregistre la journée | dans l'Armement, un dessin du tableau (colonnes par marin, étiquettes, bouchons) et un bouton « Photographier le tableau » qui montre trois lignes reconnues, sans les écrire |
| Cartes de pouvoir en carton (étape 4) | objets réels | dessinées, non cliquables ; le compteur « cartons restants » se règle le dimanche |
| Impression du Livre de bord | livre imprimé | un aperçu en page dans l'écran (couverture, une semaine par double page) ; aucune impression, aucun téléchargement |
| Notifications | il n'y en a aucune | rien ; l'Armement l'écrit : « *Le Narval* n'envoie aucune notification. » |
| Synchronisation tablette et téléphone | état partagé | une mention fixe dans l'Armement |
| Sablier de console | minuteur réel | une seconde vaut une minute ; boutons « Lancer », « Arrêter » ; dépassement : « Dépassé de 20 minutes. Signaler une brèche ? » |
| Minuteurs du carré et de la trêve | réels | réels, avec un bouton « Passer » |
| Signature de Mamie Jo | sur le carnet | une case à cocher |
| Sauvegarde | — | facultative, dans `localStorage`, sous `try/catch` ; sans elle, tout fonctionne et « Réinitialiser » ramène à J0 |
| Le temps | le calendrier réel | la date simulée de la régie ; « Jour suivant » = `passer_au_jour_suivant`, « Semaine suivante » = sept fois |

## 11. Critères d'acceptation

**Moteur (tests `node --test`).**

1. `calculerEtape` rend 210, 100, 220, 250, 220 pour les cinq familles.
2. Rejouer les pas 3 à 20 donne, après chaque pas, exactement l'état
   attendu de la section 7 ; le tableau de contrôle de la semaine 1 est
   retrouvé jour par jour (45, 25, 40, 30, 40, 45, 30).
3. En fin de pas 19 : cumul 255, Souffle 10, 9, 10, 10, quatre fanaux,
   aucune brèche ouverte, deux pavillons utilisés.
4. `bosco` rend sacha, hugo, claire, julien pour les semaines 1 à 4, et
   hugo pour la semaine 10.
5. Le Souffle ne dépasse jamais 10 et ne passe jamais sous 0 ; un gain au
   plafond écrit une ligne à 0.
6. Un pouvoir visant son porteur est refusé (`ERR_POUR_SOI`) ; un pouvoir
   d'un autre rôle est refusé ; Sacha, Bosco de la semaine 1, peut lancer
   *Bien vu*, plus en semaine 2.
7. Une deuxième initiative le même jour est refusée ; l'initiative d'un
   adulte écrit une ligne à 0 mille.
8. Un deuxième pavillon gris dans la semaine est refusé ; le lundi suivant
   il est de nouveau disponible.
9. Trois brèches ouvertes : `position` se fige pendant que `cumul` monte ;
   une réparation : `position = cumul`, et une escale franchie entre-temps
   est déclenchée.
10. Trois jours sans point du soir clos : mouillage daté du premier ; toute
    déclaration est refusée ; `lever_l_ancre` rétablit.
11. Chaque état de saut chargé puis suivi de ses événements donne l'état
    attendu des pas 21 à 34 (620 ; 810 ; 1 260 ; 1 300 et étape 3 ; 2 010 ;
    3 780 ; 4 830 ; étape 6).
12. Aucune fonction du moteur ne rend de total de milles par marin.

**Interface, mode Récit.**

13. Au pas 1, la Carte montre *Le Narval* à Saint-Malo, six tronçons en
    tirets, « Ouessant à 210 milles ».
14. Au pas 3, le Souffle d'Hugo affiche 1 et la carte Météo du Pont est
    « Calme plat — mardi soir ».
15. Au pas 5, une lanterne (lundi) est allumée ; le Livre montre le merci
    de Claire ; le Pont affiche « 165 milles avant Ouessant ».
16. Au pas 6, un pavillon gris marqué S flotte sur le Pont, Julien est
    « en déplacement », et le couvert apparaît puis disparaît de la colonne
    des orphelines.
17. Au pas 8, la ligne du lavabo porte « à reprendre », celle du
    lave-vaisselle « bien vu, 10 milles ».
18. Au pas 11, une entaille rouge est dessinée sur la coque, et la ligne de
    brèche du Livre ne porte aucun prénom.
19. Au pas 13, l'entaille a disparu ; la réparation est signée Julien ; le
    Carré annonce un point « à voir ».
20. Entre le pas 14 et le pas 15, le bateau se déplace visiblement le long
    de la route et s'arrête sur l'ancre d'Ouessant ; le Pont annonce
    « Escale ce soir ».
21. Au pas 17, une croix datée « 10 janv. — 255 » est sur la route, au-delà
    d'Ouessant ; le temps 2 du carré affiche quatre mercis.
22. Au pas 20, les sept lanternes sont éteintes, « Bosco : Hugo », et Mon
    poste d'Hugo montre quatre cartes de pouvoir.
23. Au pas 24, le bateau entre à Reykjavik et quatre galons apparaissent
    sur les cartes de marin.
24. Au pas 26, le carré s'ouvre sur la seule question du mouillage ; après
    « Alléger », Mon poste n'a plus de boutons de quart.
25. Au pas 31, un voile couvre l'application hors du dimanche (visible avec
    « Jour suivant ») ; au pas 32, plus aucun chiffre de milles ni de
    Souffle n'est affiché ; au pas 33, le rail n'a plus que deux entrées.
26. Le récit se joue du pas 1 au pas 34 puis à rebours sans erreur de
    console ; chaque légende tient en deux phrases et une réplique.

**Interface, mode Libre.**

27. Toucher un portrait ouvre Mon poste de ce marin ; sans acteur, les
    boutons d'action demandent de toucher un portrait.
28. Déclarer une manœuvre augmente la réglette de 5 milles et déplace le
    bateau ; l'annuler le ramène.
29. Un adulte ne peut pas prendre une manœuvre S, M ou L comme manœuvre du
    jour ; un enfant de taille S peut en prendre une de taille L.
30. Depuis le pas 2, « Jour suivant » quatre fois (jeudi 7 janvier) met le
    bateau au mouillage « depuis lundi », faute de point du soir ; huit
    fois (lundi 11) : « Bosco : Hugo ».
31. Le carré guidé se joue en entier un dimanche : six temps, minuteur,
    passation ; hors dimanche, il propose l'ordre du jour.
32. Aucun écran n'affiche de total, de rang ni de comparaison par marin.

**Contrat commun.**

33. La page s'ouvre en `file://`, sans réseau ; aucune des fonctions
    interdites (`alert`, `confirm`, `prompt`, impression, téléchargement)
    n'est appelée ; tout fonctionne sans `localStorage`.
34. Formats 1180 × 820 et 390 × 844 : rien ne déborde, cibles tactiles de
    44 px au moins, focus visible, `prefers-reduced-motion` respecté.
35. La régie est conforme au contrat, et le menu « Aller à… » mène aux pas
    indiqués en fin de section 7.

**Lot 2.** 36. Depuis l'Armement, *Le Poulpe* se charge en mode Libre :
deux portraits, trois rôles pour le Bosco, étape de 100 milles, poste coté
au carré.
