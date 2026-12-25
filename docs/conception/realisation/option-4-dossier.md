---
type: conception
titre: Option 4 — Le Compagnonnage : dossier de réalisation
cree_le: 2026-12-24
statut: 🟡 BROUILLON — à valider
tags: [conception, realisation, option, compagnonnage, demonstrateur, phase-2]
---

# Option 4 — Le Compagnonnage : dossier de réalisation

> 🟡 BROUILLON — à valider. Dossier de construction du démonstrateur de
> [[option-4-compagnonnage]], selon le contrat commun de `demos/README.md`.
> Les familles sont **fictives** ([[personas]]). Ce dossier ne change aucun
> choix de conception : il tranche les ambiguïtés, formalise les règles et
> fixe les données. Ce qui a été ajouté pour que le démonstrateur soit
> complet (identifiants, raisons des seuils d'âge, critères « fait » des
> postes, inventaire des charges d'adulte, détail des semaines entre deux
> scènes du récit) est compatible avec le récit et signalé comme tel. Tous
> les chiffres de la section 7 sortent d'un script de rejeu ; ils concordent
> avec le document de l'option après les corrections de son journal (§ 12).

## 1. Périmètre du démonstrateur

**Ce qu'il montre.** La maison d'Élodie Garnier (36 ans) et de Tom (9 ans),
avec Mamie Jo en adulte de passage, depuis la fin de J0 (samedi 2 janvier
2027) jusqu'au dimanche 12 décembre 2027. Six écrans : la Maison, Mon
carnet, la Carte, le Trousseau, le Livre d'or, et l'Établi guidé en plein
écran. Les Garnier n'ont pas de tablette : tout est conçu **d'abord pour le
téléphone** (390 × 844), puis étendu à la tablette (1180 × 820).

**Les trois pièces maîtresses.** (1) **Le carnet et ses quarts** : un geste,
une pastille qui se remplit par quarts, trois gros boutons, et la question
« Qui t'a montré ? » qui pose le quatrième quart chez quelqu'un d'autre.
(2) **L'Établi guidé**, un temps par écran, cinq temps, quinze à vingt
minutes. (3) **La Charpente** : seize brevets porteurs, dessinés comme une
ferme de charpente où l'on lit qui porte quoi, et le compte « N sur 16 ».

**Les deux modes.** *Récit* : 35 pas, de J0 au mois 12 (section 7) ; chaque
pas applique des événements au moteur et affiche un écran. *Libre* : on
choisit « qui tient le téléphone » et l'on agit à sa place ; « Jour
suivant » avance d'un jour, « Semaine suivante » joue une semaine ordinaire.

**L'effacement.** Les cinq étapes (0 à 4) découlent de la date simulée ; on
les voit aux sauts Mois 1 (étape 0), Mois 3 (étape 1), Mois 6 (étape 2), au
pas 32 et 33 (étape 3) et Mois 12 (étape 4, app en sommeil).

**La famille secondaire.** Les Lefèvre sont **jouables en mode Libre
seulement** : second jeu de données (§ 9.12), chargé depuis le panneau
« Réinitialiser », figé à la fin de leur J0 (dimanche 3 janvier 2027). Ils
servent à vérifier ce que les Garnier ne montrent pas : le seuil de trois
épaules, trois charges différentes, un enfant sous le seuil d'âge, la
doublure entre enfants, la mise en page tablette. À construire en dernier.

**Ce qu'il laisse de côté.** Les trois autres familles du § 7 de l'option ;
l'écran de paramétrage (les réglages sont dans les données) ; la saisie de
la reconnaissance d'acquis (J0 est déjà fait, on en voit le résultat) ;
l'édition du contrat d'écran (lecture seule) ; les vacances scolaires
(l'alternance suit strictement la parité des semaines) ; tout ce que liste
la section 10.

## 2. Décisions d'arbitrage

Chaque ligne tranche un point que le document de l'option laissait ouvert.
Aucune ne modifie un choix de conception ; les trois variantes minimales
retenues face à une difficulté réelle sont à la fin, marquées ⚠ (V1 à V3).

### Calendrier et présence

| N° | Point | Décision | Raison |
|---|---|---|---|
| D1 | Dates | J0 Garnier = samedi 2 janvier 2027 ; semaine 1 = lundi 4 au dimanche 10 janvier ; semaine *n* = lundi 4 janvier + 7 (*n* − 1) jours. J0 Lefèvre = dimanche 3 janvier 2027. | Le récit dit « un samedi » pour les uns, « un dimanche » pour les autres. |
| D2 | Semaine | Semaine civile, du lundi au dimanche. L'Établi (le jeudi chez les Garnier) regarde la semaine en cours ; ses décisions sur les postes prennent effet le lundi suivant. | Un échange décidé le jeudi ne peut pas réécrire la semaine. |
| D3 | Garde alternée | Semaines impaires : Tom part le vendredi à 18 h, est absent le samedi, rentre le dimanche à 18 h. Semaines paires : présent sept jours. | Toutes les scènes du récit tombent juste avec cette parité. |
| D4 | Jour de présence | Un jour compte s'il **commence** à la maison (présent, ou départ dans la journée). Semaine impaire : 5 jours ; paire : 7. | Donne 75 et 105 minutes de charge, comme le récit. |
| D5 | Pas d'horloge | Cinq moments fixes : matin 7 h 30, journée 12 h, après l'école 17 h, soir 19 h 30, coucher 21 h. Un poste est dû si le jour est prévu, si c'est un jour de présence et si le titulaire est là au moment du poste. Un pli se coche si la personne est là au moment du pli. | Le vendredi du départ, la table du soir n'est pas due ; le dimanche du retour, la tenue du lendemain se prépare. |
| D6 | École | Pas de classe le mercredi ; pas de vacances scolaires dans le démonstrateur. | Le pli « matin sans rappel » vaut quatre matins par semaine. |
| D7 | Âge | Calculé à la date simulée ; la charge d'une semaine se calcule avec l'âge au lundi. | Tom a 10 ans le mardi 21 septembre 2027. |

### Gestes et quarts

| N° | Point | Décision | Raison |
|---|---|---|---|
| D8 | Premier quart | « Vu » se pose seul, avec « par qui » facultatif ou « ailleurs » (le « retour »). | Tom a vu son père réparer une crevaison. |
| D9 | Deuxième quart | « Fait avec » enregistre la personne. Un premier « fait seul » sans « fait avec » pose aussi le deuxième quart. | On ne force pas à déclarer un accompagnement qui n'a pas eu lieu. |
| D10 | Troisième quart | Un « fait seul » par geste et par jour ; le troisième, à trois jours différents, pose le quart. Avant le seuil d'âge du brevet, « fait seul » est refusé, avec la raison du seuil. | « Avant le seuil d'âge, deux quarts seulement. » |
| D11 | Gestes de routine | Neuf gestes (§ 9.3) passent au troisième quart quand leur pli est pris ; le bouton « fait seul » y est remplacé par le compteur du pli. | § 3.2 corrigé. |
| D12 | Gestes de récit | Treize gestes du Soin et de l'Entente passent au troisième quart après trois récits confirmés par l'autre personne, un par jour au plus. | L'option les atteste « par récits », sans mise en scène. |
| D13 | Quatrième quart | Quand son geste atteint le troisième quart, l'apprenti répond à « Qui t'a montré ? » parmi ceux qui ont « fait avec » lui, ou « personne ». Le geste du passeur passe au quatrième quart à la première transmission ; les suivantes s'ajoutent à sa liste. | Posé par l'apprenti, jamais par le passeur. |
| D14 | Poste et quart | Tenir un poste ne pose aucun quart. | Deux registres distincts : la contribution, le savoir-faire. |
| D15 | Totaux | L'écran ne montre jamais un nombre de gestes ni de brevets : il montre les pastilles. Les totaux de la section 7 sont des contrôles du moteur. | « L'app n'affiche aucun total. » |

### Brevets, témoins, clés

| N° | Point | Décision | Raison |
|---|---|---|---|
| D16 | Ordre | Dans un métier : Apprenti, puis Compagnon, puis Passeur. Seuils 7, 9, 11 ans à la date de la demande ; les adultes en sont dispensés. | Lecture la plus simple de la carte. |
| D17 | « Prêt » | Les quatre gestes au troisième quart ; pour Passeur, en plus, deux gestes du même métier, de niveau Compagnon ou Passeur, au quatrième quart. Seul l'intéressé voit le bouton. | § 3.3 corrigé. |
| D18 | L'ouvrage fait foi | Depuis la carte, on peut demander le chef-d'œuvre sans carnet rempli si l'âge et l'ordre sont respectés. « Acquis » pose alors les quatre gestes au troisième quart. | Léna n'ouvre jamais son carnet. |
| D19 | Demande | Une demande à la fois par personne : ouvrage (texte), jour prévu, témoin. Témoins possibles, le candidat exclu : les détenteurs du brevet (enfants compris) et tous les adultes, du foyer ou de passage ; si cet ensemble est vide, les membres d'au moins 9 ans. Brevet ▲ : adultes seulement. Brevet attesté par récits : aussi les personnes qui ont confirmé ces récits. | § 3.3 corrigé ; Mamie Jo est témoin de Tom à la Table, Tom d'Élodie à l'Atelier (détenteur) et à l'Entente (récits). |
| D20 | « Pas encore » | Le témoin dit ce qui manque ; la phrase s'affiche une fois, puis la demande disparaît. L'état redevient exactement celui d'avant la demande ; rien n'est daté, compté ni listé. On peut redemander aussitôt. | « Aucune trace de la tentative. » |
| D21 | « Acquis » | Phrase obligatoire commençant par « J'ai vu que ». Le brevet compte aussitôt (Charpente, doublure, charge). | Le récit compte « 3 sur 16 » le mardi. |
| D22 | Remise | À l'Établi suivant, au premier temps, après les mercis : le breveté nomme qui lui a montré et choisit d'annoncer ou non. La clé devient active à ce moment. | Le récit accroche la clé le jeudi. |
| D23 | Clé à seuil | Si l'âge manque à la remise, la clé « attend l'âge ». Le jour de l'anniversaire, elle est remise d'office (« revue des seuils »). | Clé du pain, le 21 septembre. |
| D24 | Passeur adulte | À J0, les gestes de niveau Passeur d'un adulte sont reconnus, pas le brevet. Quand deux transmissions sont faites, le brevet est remis à l'Établi sans chef-d'œuvre ; la phrase est celle du dernier apprenti. Un enfant passe, lui, un chef-d'œuvre. | Élodie « Passeuse de la Table » en semaine 6. |
| D25 | Reconnaissance d'acquis | À J0, pour tous : un brevet est reconnu quand ses quatre gestes le sont, dans le respect de l'âge et de l'ordre ; ses clés sont actives le jour même. Tom a six gestes reconnus, aucun brevet complet. | « Rien n'est retiré à l'installation » ; Léna a sept brevets à J0. |
| D26 | États d'une clé | À venir (brevet non détenu) ; attend l'âge ; à remettre ; active ; en reprise. | Le trousseau distingue ces cas. |
| D27 | Oubli de tenue | Noté par n'importe qui, un par clé et par jour. À l'Établi, trois oublis non soldés dans les quatorze jours (du jour − 13 au jour) permettent de constater la reprise ; ils sont alors soldés. | § 3.4 corrigé. |
| D28 | Incident de sécurité | Reprise immédiate. Clé d'un enfant : constat par un adulte. Clé d'un adulte : constat par tout titulaire actif de la même clé. | Tom met la clé des feux d'Élodie en reprise. |
| D29 | Reprise | Faite « avec » un titulaire actif de la même clé ou un adulte ; la clé redevient active aussitôt. Le brevet, la Charpente et la doublure ne changent pas pendant la reprise. | « Le brevet reste. » |
| D30 | Couleur des clés | Ruban vert (Apprenti), rouge (Compagnon), bleu nuit (Passeur). | « Une clé verte », « la clé des feux est rouge ». |

### Postes, charge, plis

| N° | Point | Décision | Raison |
|---|---|---|---|
| D31 | Charge d'un enfant | Jours de présence × minutes par jour (5, 10, 15, 20 selon l'âge). C'est un repère. « Pris » = minutes des occurrences dues dans la semaine, postes et usages confondus. Plafond = partie entière de 150 % de la charge ; il est vérifié sur les deux semaines qui suivent l'Établi. | Tom prend 100 minutes pour une charge de 105, puis 120 au mois 12. |
| D32 | Doublure | Calculée : le titulaire n'a pas le brevet exigé (ou, pour le pain, la clé active). Elle peut aussi être **demandée** à l'Établi par le titulaire d'un poste mal tenu (« passer en doublure », § 3.10) : champ `doublure_voulue`. Dans les deux cas elle compte pleinement pour l'enfant et n'allège pas l'adulte. L'âge minimum du poste vaut même en doublure. | § 3.7 corrigé ; troisième suite du § 3.10. |
| D33 | Charge d'un adulte | Total listé à J0, moins les minutes de semaine pleine (durée × jours prévus) des postes et usages qu'il a cédés et qu'aucun adulte n'accompagne. Affichée en heures et minutes. | Reproduit 11 h, 9 h 45, 9 h 35, 9 h 30, 9 h 15. |
| D34 | Doublure tenue par un enfant | Si l'accompagnant est un enfant qui détient le brevet, les minutes comptent aussi dans son « pris », et l'adulte est allégé. | Malo compte les poules de Zoé dans ses 105 minutes. |
| D35 | Plaque | À tenir ; tenue ; en attente (déclarée, ou d'office en fin de journée) ; relève (par un autre, le jour même). Une plaque en attente peut encore être tenue le jour même. | Trois colonnes du tableau de liège, plus la relève. |
| D36 | Semaine tenue | Au moins la moitié des occurrences dues sont tenues (la relève ne compte pas) ; une semaine sans occurrence due est ignorée. Le compte affiché = semaines closes tenues + 1 si la semaine en cours l'est déjà. | Permet de constater l'usage à l'Établi de la semaine 8. |
| D37 | Usage | Constaté à l'Établi quand le compte atteint 8. L'usage n'a plus de plaque et ne se coche plus ; il reste dans la charge. Un poste en doublure peut devenir un usage (le tri), sauf si son brevet est ▲. | Le récit fait passer les trois premiers postes ensemble. |
| D38 | Usage remis au tableau | Les plaques reviennent le lundi suivant, pour un nombre de semaines convenu (quatre dans le récit) ; la charge ne s'interrompt pas. Ces semaines tenues, l'Établi propose le retour à l'usage. | Crise des semaines 9 à 11. |
| D39 | Deux semaines non tenues de suite | Au quatrième temps de l'Établi, le poste ne peut pas être « gardé » tel quel : jours changés, échangé ou laissé. | § 3.10. |
| D40 | Ordre du choix | Le plus jeune d'abord, à égalité le plus récemment né. L'écran présente les personnes dans cet ordre ; il n'impose pas le tour par tour. | Simplicité au téléphone. |
| D41 | Postes des adultes | Réputés tenus ; l'adulte ne note que « pas tenu », lu à son tour à l'Établi. | § 3.12. |
| D42 | Pli | Trente coches, pas forcément de suite ; une par jour, aux jours prévus. Trois plis en cours au plus ; un pli peut être mis de côté sans perdre son compte. L'âge indiqué est un conseil, pas un verrou. Le pli « ne pas refaire derrière » ne se coche qu'un jour où un enfant est présent. | Zoé, 6 ans, peut prendre un pli ; son geste attendra ses 7 ans. |
| D43 | Plantes des Garnier | Deux arrosages par semaine (lundi, jeudi) : 10 minutes. | « Dix minutes contre dix. » |

### Collectif, rituel, effacement

| N° | Point | Décision | Raison |
|---|---|---|---|
| D44 | Charpente | Seize brevets porteurs (Apprenti et Compagnon des huit métiers). Un brevet « tient » sur 2 épaules, 3 si le foyer compte quatre membres ou plus. Les adultes de passage ne comptent pas. | § 3.15. |
| D45 | Saison | Treize semaines. Objectif = Charpente au début + 3, plafonné à 16. Close à l'Établi de la treizième semaine, sans sanction si l'objectif est manqué. | § 3.5. |
| D46 | Rythme de l'Établi | Chaque semaine (étapes 0 à 2) ; les semaines paires (étape 3) ; le premier jour d'Établi du mois (étape 4). Un Établi dû et non tenu dans la semaine compte comme « sauté ». | § 3.16. |
| D47 | Reprise après une pause | Après deux Établis sautés de suite, l'ouverture ne propose que « Reprendre où on en était » : pas de bilan des semaines manquées, l'adulte parle le premier. | Semaine 11 du récit. |
| D48 | Meneur | À tour de rôle parmi les membres d'au moins 9 ans. | « Mener l'Établi », 9 ans et plus. |
| D49 | Moments d'atelier | Deux par enfant et par semaine, placés au troisième temps (étapes 0 à 2) ; à la demande ensuite. Ils ne sont qu'un rappel : aucun quart n'en découle seul. | § 3.5. |
| D50 | Étapes d'effacement | 0 : semaines 1 à 4 ; 1 : 5 à 13 ; 2 : 14 à 26 ; 3 : 27 à 39 ; 4 : à partir de 40. Déduites de la date, sans réglage manuel. | § 3.16 corrigé. |
| D51 | Quarts à l'étape 2 | À partir de la semaine 14, les trois boutons ne sont actifs qu'au troisième temps de l'Établi (« report des carnets »). C'est une règle d'écran ; le moteur accepte l'événement. | « Les quarts ne se saisissent plus qu'à l'Établi. » |
| D52 | Sommeil | À l'entrée dans la semaine 40, l'app passe en sommeil : la Maison devient une page fixe. « Rouvrir pour une envie nouvelle » la réveille. | § 3.16. |
| D53 | Adultes de passage | Carnet réduit aux gestes transmis ou appris ; peuvent être témoins, passeurs, apprentis ; exclus de la Charpente, des postes, de la charge et de la taille du foyer. | Mamie Jo. |
| D54 | « Ce qui ne se gagne pas » | Liste en lecture seule, visible au trousseau et au pied de la Maison. Aucune clé du catalogue n'y touche. | § 3.4. |

### Démonstrateur

| N° | Point | Décision | Raison |
|---|---|---|---|
| D55 | Un seul téléphone | Un sélecteur « Qui tient le téléphone ? » désigne la personne qui agit. Le carnet de Tom porte la mention « Carnet de papier, reporté à l'Établi ». | Les Garnier n'ont pas de tablette ; Tom a son carnet dans le cartable. |
| D56 | Personnes à l'écran | Un poinçon d'artisan (initiale dans un double cercle), jamais de portrait ni d'avatar. | Pas de mascotte, pas d'esthétique enfantine. |
| D57 | Navigation | Cinq onglets en bas (Maison, Carnet, Carte, Trousseau, Livre), au-dessus de la régie ; l'Établi s'ouvre depuis la Maison et couvre les onglets. | Usage à une main. |
| D58 | Mode Récit | L'app y est en lecture : on peut naviguer et déplier, pas agir. « Libre » repart de l'état du pas affiché. | Les états attendus restent exacts. |
| D59 | « Semaine suivante » | Joue une semaine ordinaire : postes dus tenus, plis en cours cochés, Établi tenu sans décision s'il est dû. « Jour suivant » n'agit pour personne. | Évite de fabriquer une crise à chaque clic. |
| D60 | « Aller à… » | J0 → pas 1 ; lundi → 5 ; mardi → 7 ; mercredi → 8 ; jeudi → 10 ; vendredi → 14 ; samedi et dimanche → 15 ; mois 1 → 19 ; mois 3 → 27 ; mois 6 → 31 ; mois 12 → 34. | Chaque saut tombe sur un état complet de la section 7. |
| D61 | Sauts du récit | Entre deux scènes éloignées, un événement `saut` porte des valeurs absolues (§ 4.11). Il n'existe qu'en mode Récit. | Rejouer onze mois jour par jour n'apporterait rien. |

### Points repris des § 3.6 à 3.11

| N° | Point | Décision | Raison |
|---|---|---|---|
| D62 | Aucun adulte sans chantier | Chaque adulte déclare ses chantiers à J0. Si aucun geste n'y est en cours (premier ou deuxième quart, ou pli lié en cours), son carnet l'écrit, sans rien bloquer. | § 3.6 ; Élodie n'a pas toujours un geste en cours entre deux brevets. |
| D63 | Métier d'élection | Au troisième temps de l'Établi, les gestes du métier d'élection de l'enfant sont proposés en premier ; si deux enfants veulent le même passeur le même jour, celui dont c'est le métier d'élection passe d'abord. | § 3.9. |
| D64 | « Occasion » | N'importe qui peut déclarer une occasion : c'est un moment d'atelier placé le jour même, hors du compte de deux par semaine. | § 3.11. |
| D65 | Phrase d'équité | Depuis le trousseau d'un autre, « Pourquoi cette clé ? » produit une phrase (§ 4.7) : le brevet et l'âge qu'elle exige, puis ce qui manque à celui qui demande. Elle nomme la clé plutôt que de reformuler le droit. | § 3.9 ; une seule tournure pour vingt-cinq clés. |
| D66 | Désaccord sur une attestation | Après un « pas encore », le candidat peut redemander avec un autre témoin admissible. L'Établi n'a pas d'écran d'arbitrage : on y parle. | § 3.6. |

### Variantes minimales (⚠)

| N° | Difficulté | Variante retenue |
|---|---|---|
| V1 ⚠ | Le « pas encore sans trace » contredit un journal d'événements complet. | Le moteur ne conserve aucun historique dans l'état. En mode Libre, le journal stocké par la régie retire la demande et l'attestation dès qu'un « pas encore » est appliqué ; en mode Récit, l'événement n'existe que dans le script. Aucune vue de l'app ne le montre. Test : état après « pas encore » = état avant la demande. |
| V2 ⚠ | Un poste en doublure devenu usage (le tri) suppose un accompagnement sans fin. | L'usage garde la mention « en doublure » et n'allège pas l'adulte tant que le brevet manque ; il s'allège de lui-même le jour du brevet. |
| V3 ⚠ | Le seul adulte du foyer n'a pas de témoin pour un brevet ▲ que personne d'autre ne détient. | Un adulte de passage peut témoigner ; à défaut, le brevet attend. Le démonstrateur n'ouvre aucun autre contournement. |

## 3. Modèle de données

L'état est un objet JSON sérialisable ; les dates sont des chaînes
`AAAA-MM-JJ`. Tout ce qui se déduit (âge, semaine, étape, charge, « pris »,
plafond, doublure, état d'une clé, « prêt », Charpente, semaines tenues
affichées) est **calculé**, jamais stocké. Les catalogues (§ 9) sont dans
`data.js` et ne font pas partie de l'état.

```js
// État initial des Garnier : fin de J0, samedi 2 janvier 2027.
{
  version: 1,
  famille: "garnier",
  date: "2027-01-02",
  reglages: {
    j0: "2027-01-02",
    semaine1: "2027-01-04",              // lundi de la semaine 1
    jour_etabli: 4,                      // 1 = lundi … 7 = dimanche
    etabli_libelle: "le jeudi, au dessert",
    seuils_brevet: { A: 7, C: 9, P: 11 },
    charge_par_jour: [[6, 5], [8, 10], [10, 15], [200, 20]], // [âge maximum, minutes]
    plafond: 1.5,
    seuil_pli: 30,
    seuil_usage: 8,
    moments: { matin: "07:30", journee: "12:00", apres_ecole: "17:00", soir: "19:30", coucher: "21:00" },
    ne_se_gagne_pas: ["l'histoire du soir", "le cinéma du samedi", "l'argent de poche", "les week-ends chez papa"]
  },
  membres: {
    elodie: { prenom: "Élodie", initiale: "É", role: "adulte", ne: "1990-05-14",
              presence: { type: "toujours" }, support: "telephone",
              chantiers: ["ATE", "ECR"],  // « aucun adulte sans chantier »
              base_min: 660 },            // 11 h : inventaire au § 9.11
    tom:    { prenom: "Tom", initiale: "T", role: "enfant", ne: "2017-09-21",
              presence: { type: "alternance", parite: "impaire",
                          depart: { jour: 5, heure: "18:00" }, absent: [6],
                          retour: { jour: 7, heure: "18:00" } },
              support: "papier", metier_election: "TAB" },
    jo:     { prenom: "Mamie Jo", initiale: "J", role: "passage", ne: "1955-03-08",
              presence: { type: "jours", jours: [3] }, support: "papier" }
  },
  // Un geste absent vaut { q: 0 }. q : 0 rien, 1 vu, 2 fait avec, 3 fait seul, 4 transmis.
  gestes: {
    tom: {
      "TAB-A-1": { q: 2, seuls: [], avec: [], vu_par: null, ailleurs: false,
                   recits: [], montre_par: null, transmis_a: [], origine: "j0" },
      "SOI-A-1": { q: 3, origine: "j0" }, "CAP-A-3": { q: 3, origine: "j0" },
      "CAP-A-4": { q: 3, origine: "j0" }, "ATE-A-2": { q: 3, origine: "j0" },
      "ATE-A-3": { q: 3, origine: "j0" }, "ECR-A-4": { q: 3, origine: "j0" }
    },
    elodie: {
      // 64 gestes à q = 3, origine "j0" : les 12 gestes de chacun des métiers
      // TAB, LIN, LOG, CAP, SOI (60), plus ATE-A-1, ATE-A-2, ATE-A-4, ATE-C-3.
    },
    jo: {}
  },
  // etat : "en_cours" | "de_cote" | "pris". dernier : date de la dernière coche.
  plis: {
    tom:    { tenue:    { n: 0, etat: "en_cours", jours: [1,2,3,4,5,6,7], dernier: null, pris_le: null },
              matin:    { n: 0, etat: "en_cours", jours: [1,2,4,5],       dernier: null, pris_le: null } },
    elodie: { appareil: { n: 0, etat: "en_cours", jours: [1,2,3,4,5,6,7], dernier: null, pris_le: null },
              refaire:  { n: 0, etat: "en_cours", jours: [1,2,3,4,5,6,7], dernier: null, pris_le: null } }
  },
  // statut : "tableau" | "usage" | "laisse". cede_par : l'adulte qui tenait le poste.
  // doublure_par : qui accompagne tant que la doublure est due (calculée, § 4.4).
  postes: {
    table:    { modele: "table",    titulaire: "tom", cede_par: "elodie", doublure_par: "elodie",
                doublure_voulue: false,
                jours: [1,2,3,4,5,6,7], statut: "tableau", depuis: "2027-01-04",
                plaque_depuis: null, jusqu: null, usage_le: null, laisse_le: null,
                semaines_tenues: 0, non_tenues_suite: 0,
                retour_apres: null, retour_compte: 0,
                jours_prochains: null, effet: null },
    debarras: { modele: "debarras", titulaire: "tom", cede_par: "elodie", doublure_par: "elodie",
                jours: [1,2,3,4,5], statut: "tableau", depuis: "2027-01-04" /* … mêmes champs */ },
    tri:      { modele: "tri",      titulaire: "tom", cede_par: "elodie", doublure_par: "elodie",
                jours: [1,3,5],     statut: "tableau", depuis: "2027-01-04" /* … */ }
  },
  // Occurrences de la semaine en cours : "a_tenir" | "tenu" | "en_attente" | "releve".
  // Vide à J0 ; engendrée à chaque passage au lundi (§ 4.10).
  semaine: { lundi: "2026-12-28", occ: {}, releves: {} },
  // voie : "j0" | "chef_oeuvre" | "ouvrage" | "transmission".
  brevets: [
    // Dix brevets d'Élodie, tous de cette forme :
    { membre: "elodie", brevet: "TAB-A", voie: "j0", acquis_le: "2027-01-02", temoin: null,
      phrase: null, ouvrage: null, remis_le: "2027-01-02", montre_par: [], annonce: true }
    // … TAB-C, LIN-A, LIN-C, LOG-A, LOG-C, CAP-A, CAP-C, SOI-A, SOI-C.
  ],
  demandes: [],        // { membre, brevet, voie, ouvrage, prevu_le, temoin, date }
  remises: {           // "membre|cle" → date de remise
    "elodie|gouter": "2027-01-02", "elodie|feux": "2027-01-02", "elodie|penderie": "2027-01-02",
    "elodie|machine": "2027-01-02", "elodie|chambre": "2027-01-02", "elodie|decor": "2027-01-02",
    "elodie|matin": "2027-01-02", "elodie|agenda": "2027-01-02", "elodie|pain": "2027-01-02",
    "elodie|bains": "2027-01-02", "elodie|quartdheure": "2027-01-02"
  },
  reprises: {},        // "membre|cle" → { motif: "securite" | "oublis", depuis, par, fait }
  oublis: [],          // { membre, cle, date, solde }
  envies: [],          // { membre, geste, passeur }
  moments: [           // moments d'atelier placés ; occasion: true pour une « occasion »
    { date: "2027-01-05", apprenti: "tom", passeur: "elodie", geste: "TAB-C-1" },
    { date: "2027-01-06", apprenti: "tom", passeur: "jo",     geste: "TAB-A-2" }
  ],
  livre: [],           // { genre: "merci", date, de, pour, texte, lu_le }
                       // { genre: "ouvrage", date, titre, texte, parts: { membre: "sa part" } }
  etablis: { tenus: 0, sautes: 0, ouvert: false, meneur: null, dernier: null,
             reprise: false, tours: [], pas_tenu: [] },
  saison: { n: 1, debut: "2027-01-04", fin: "2027-04-04", depart: 0, objectif: 3,
            ouvrage: "o1", realise: null },
  saisons_closes: [],  // { n, atteint, charpente, objectif }
  sommeil: false,
  livre_imprime_le: null
}
```

Valeurs dérivées à la fin de J0, à vérifier par un test : Élodie détient
10 brevets et 11 clés actives ; Tom, aucun brevet, aucune clé, six gestes au
troisième quart et un au deuxième ; Charpente 0 sur 16 (dix brevets sur
Élodie seule, six sur personne) ; charge d'Élodie 11 h ; semaine 1 de Tom :
5 jours de présence, charge 75 minutes, « pris » 75, plafond 112.

Stockage : `localStorage`, clé `fq-compagnonnage-v1`, valeur
`{ mode, pas, famille, etat, journal }` où `journal` est la liste des
événements du mode Libre depuis le dernier point de départ (c'est le
« journal des événements » de la régie ; il ne fait pas partie de l'état
et aucune vue de l'app ne le lit, voir V1). Tout accès est
dans un `try/catch` ; sans stockage, le démonstrateur fonctionne en mémoire.

## 4. Règles formalisées

Le moteur (`js/engine.js`) est un ensemble de fonctions pures. Deux
familles : des **lectures** `f(etat, …) → valeur`, et une **transition**
`appliquer(etat, evenement) → { etat, refus }` qui renvoie un nouvel état,
ou l'état inchangé avec un code de refus. Rien ne lit l'horloge : la date
est dans l'état. `data.js` fournit les catalogues, l'état initial de chaque
famille et la liste des pas du récit.

### 4.1 Calendrier et présence

| Fonction | Entrées | Formule | Exemple |
|---|---|---|---|
| `lundiDe(date)` | date | date − (jour ISO − 1) jours | mardi 30 mars 2027 → 29 mars |
| `numeroSemaine(etat, date)` | date | ⌊(lundiDe(date) − `semaine1`) / 7⌋ + 1 ; 0 avant la semaine 1 (affiché « J0 ») | 30 mars 2027 → 13 ; 21 septembre 2027 → 38 |
| `etape(etat, date)` | date | semaine ≤ 4 → 0 ; ≤ 13 → 1 ; ≤ 26 → 2 ; ≤ 39 → 3 ; sinon 4 | 21 avril (semaine 16) → 2 |
| `age(etat, membre, date)` | date | années révolues | Tom : 9 ans le 20 septembre 2027, 10 ans le 21 |
| `presence(etat, membre, date)` | date | `toujours` → présent. `jours` → présent ces jours-là. `alternance` : semaine de la parité indiquée → départ (heure) le jour de départ, absent les jours listés, retour (heure) le jour de retour ; présent sinon | Tom, semaine 1 : vendredi 8 départ 18 h ; samedi 9 absent ; dimanche 10 retour 18 h |
| `jourDePresence(…)` | date | vrai si présent ou départ | vendredi 8 : oui ; dimanche 10 : non |
| `presentAu(…, moment)` | date, moment | présent → vrai ; absent → faux ; départ → heure du moment < heure de départ ; retour → heure du moment ≥ heure de retour | vendredi 8 : après l'école oui, soir non ; dimanche 10 : soir oui |

### 4.2 Charge

| Fonction | Formule, plafonds, cas limites | Exemple chiffré |
|---|---|---|
| `chargeJour(age)` | 5 min jusqu'à 6 ans, 10 jusqu'à 8, 15 jusqu'à 10, 20 au-delà | Tom : 15 |
| `chargeSemaine(etat, enfant, lundi)` | jours de présence de la semaine × `chargeJour(âge au lundi)` | semaine 1 : 5 × 15 = 75 ; semaine 2 : 7 × 15 = 105 |
| `plafond(…)` | ⌊1,5 × charge⌋ | 112 ; 157 |
| `occurrenceDue(etat, poste, date)` | statut ≠ « laisse », `depuis` ≤ date ≤ `jusqu` (s'il existe), jour ∈ `jours`, jour de présence du titulaire, titulaire présent au moment du poste | table, semaine 1 : lundi à jeudi (4) ; tri : lundi, mercredi, vendredi (3) |
| `minutesPrises(etat, enfant, lundi)` | Σ durée × occurrences dues de la semaine, sur les postes « tableau » et « usage » dont l'enfant est titulaire, ou accompagnant d'un autre enfant (D34) | semaine 1 : 4 × 5 + 4 × 10 + 3 × 5 = 75 ; semaine 2 : 35 + 40 + 15 + 10 = 100 |
| `enDoublure(etat, poste)` | le titulaire ne détient pas le brevet exigé (pour `pain`, sa clé n'est pas active), ou `doublure_voulue` est vrai | à J0, les trois postes de Tom ; le 27 janvier, table et débarras cessent de l'être |
| `minutesPleines(poste)` | durée du modèle × nombre de jours prévus (sans tenir compte de la présence) | table 35 ; débarras à 4 jours 40 ; plantes à 2 jours 10 |
| `chargeAdulte(etat, adulte)` | `base_min` − Σ `minutesPleines` des postes « tableau » ou « usage » cédés par lui, commencés, non terminés, tenus par un enfant, et qu'aucun adulte n'accompagne (pas en doublure, ou doublure tenue par un enfant breveté). Un usage remis au tableau continue de compter. | Élodie : 660 − 0 = 11 h à J0 ; 660 − 35 − 40 = 9 h 45 le 27 janvier ; − 10 (plantes) = 9 h 35 le 13 février ; 660 − 35 − 15 − 40 = 9 h 30 en mai ; 660 − 35 − 40 − 30 = 9 h 15 en décembre |

Le plafond s'applique au choix des postes : `poste_choisir` et
`poste_modifier` sont refusés si `minutesPrises` dépasse `plafond` pour le
lundi suivant ou pour celui d'après (une semaine paire, une impaire).
Exemple au mois 12 : 35 + 40 + 15 + 30 = 120 ≤ 157 en semaine paire ;
20 + 40 + 15 + 15 = 90 ≤ 112 en semaine impaire.

### 4.3 Gestes et quarts

| Événement | Paramètres | Conditions (code de refus) | Effet |
|---|---|---|---|
| `quart_vu` | membre, geste, par?, ailleurs? | — | q = max(q, 1) ; note `vu_par` ou `ailleurs` |
| `quart_fait_avec` | membre, geste, avec | — | q = max(q, 2) ; ajoute `avec` à la liste |
| `quart_fait_seul` | membre, geste | geste ordinaire (`geste_routine`, `geste_recit`) ; âge ≥ seuil du brevet, sauf adulte (`age`) ; q < 3 (`deja_su`) ; pas déjà noté ce jour (`deja_aujourdhui`) | ajoute la date à `seuls` ; q = max(q, 2) ; à la troisième date, q = 3 |
| `recit_raconter` | membre, geste, texte, confirme_par | geste de récit ; un par jour ; confirme_par ≠ membre | ajoute `{ date, texte, confirme_par, confirme: false }` à `recits` ; q = max(q, 2) |
| `recit_confirmer` | membre, geste, par | un récit en attente adressé à `par` | le marque confirmé ; au troisième récit confirmé, q = 3 si l'âge le permet |
| `quart_transmis` | apprenti, passeur, geste | geste de l'apprenti à q ≥ 3 (`pas_su`) ; passeur ∈ `avec` (`pas_accompagne`) ; geste du passeur à q ≥ 3, sauf adulte de passage (`passeur_ne_sait_pas`) | apprenti : `montre_par` = passeur ; passeur : q = 4, apprenti ajouté à `transmis_a` |
| `envie_dire` | membre, geste, passeur? | — | ajoute une envie (« Tu me montres ? ») |
| `atelier_placer` | apprenti, passeur, geste, jour, occasion? | — | ajoute un moment d'atelier ; retire l'envie correspondante ; `occasion: true` le place le jour même, hors du compte de deux par semaine |
| `chantierOuvert(etat, adulte)` (lecture) | — | — | vrai si l'adulte a, dans un de ses `chantiers`, un geste à q = 1 ou 2, ou un pli en cours lié à un geste de ce métier |

Exemple : « mettre et débarrasser une table » (`TAB-A-1`) est au deuxième
quart à J0 ; Tom note « fait seul » le lundi 4, le mardi 5 et le mercredi 6
janvier : troisième quart le 6. Le lave-vaisselle (`TAB-A-4`), vu et fait
avec Élodie le lundi, seul le mardi et le mercredi, en est à « seul 2 sur
3 » le dimanche. Bilan de la semaine 1 pour Tom : ◔ 1 · ◑ 3 · ◕ 7.

Cas limites. Un geste de routine ne reçoit jamais `quart_fait_seul` : son
troisième quart vient du pli (§ 4.5). Le jour d'un anniversaire, la « revue
des seuils » pose le troisième quart des gestes de routine dont le pli
était pris avant l'âge. Un brevet obtenu par « l'ouvrage fait foi » pose
les quatre gestes à 3 sans date dans `seuls`.

### 4.4 Postes, plaques, usages

| Événement | Paramètres | Conditions (code de refus) | Effet |
|---|---|---|---|
| `poste_tenir` | poste | occurrence du jour « à tenir » ou « en attente » (`pas_du`) | « tenu » |
| `poste_attente` | poste | occurrence du jour « à tenir » | « en attente » |
| `poste_releve` | poste, par | occurrence du jour « en attente » ; par ≠ titulaire | « relève » ; note qui |
| `poste_choisir` | poste, modele, titulaire, jours, doublure_par?, a_partir_du | âge ≥ âge minimum du modèle (`age_poste`) ; plafond (`plafond`) ; `a_partir_du` est un lundi | crée le poste, statut « tableau », `depuis` = ce lundi, `cede_par` = l'adulte qui le tenait |
| `poste_modifier` | poste, jours?, doublure_voulue?, doublure_par?, a_partir_du | plafond | note `jours_prochains` et `effet`, appliqués au passage de ce lundi ; la doublure demandée ou levée vaut dès ce lundi |
| `poste_laisser` | poste, a_partir_du | — | `jusqu` = veille de ce lundi ; statut « laisse » au passage du lundi |
| `usage_constater` | poste | Établi ouvert ; `semainesTenues` ≥ 8, ou `retour_compte` (+ 1 si la semaine en cours est tenue) ≥ `retour_apres` (`pas_huit_semaines`) ; pas un poste ▲ en doublure (`temoin_adulte`) | statut « usage » ; la semaine en cours, si elle est tenue, est comptée ; les plaques de la semaine disparaissent |
| `usage_remettre` | poste, semaines, a_partir_du | statut « usage » | statut « tableau », `retour_apres` = semaines, `retour_compte` = 0, `plaque_depuis` = ce lundi |
| `adulte_pas_tenu` | membre, texte | adulte | ajouté à `etablis.pas_tenu`, lu au deuxième temps |

Lectures : `semaineTenue(poste)` = occurrences dues > 0 et 2 × tenues ≥
dues ; `semainesTenues(poste)` = `semaines_tenues` + (1 si
`semaineTenue`). Exemple : jeudi 7 janvier, la table est à 4 sur 4, le
débarras à 3 sur 4 avec une relève, le tri à 2 sur 3 ; les trois semaines
sont déjà « tenues ». Jeudi 25 février (semaine 8) : sept semaines closes
tenues + la semaine en cours = 8, les trois postes deviennent des usages.

Cas limites. Les minutes d'une relève ne sont créditées à personne : elles
s'affichent (« relève 10 min ») et le titulaire peut écrire un merci. Un
poste laissé ou un usage ne produit aucune plaque. Un usage remis au
tableau dont les plaques ne commencent que lundi apparaît « à partir de
lundi » et reste dans « pris » et dans la charge de l'adulte.

### 4.5 Plis

| Événement | Paramètres | Conditions (code de refus) | Effet |
|---|---|---|---|
| `pli_choisir` | membre, modele, jours? | moins de trois plis en cours (`trois_plis`) | crée le pli à 0, ou reprend un pli mis de côté avec son compte |
| `pli_cocher` | membre, pli | pli en cours ; pas déjà coché ce jour (`deja_aujourdhui`) ; jour prévu (`pas_prevu`) ; présent au moment du pli (`absent`) ; pour `refaire`, un enfant a un jour de présence (`pas_d_enfant`) | n + 1 ; à 30 : état « pris », `pris_le`, et troisième quart des gestes liés si l'âge le permet |
| `pli_mettre_de_cote` | membre, pli | pli en cours | état « de_cote », compte conservé |

Exemple : semaine 1, Tom coche « matin sans rappel » lundi, mardi et
vendredi (jeudi, sa mère a rappelé les chaussures ; mercredi, pas d'école) :
3 sur 30. « Tenue du lendemain » : lundi, mardi, mercredi, jeudi, dimanche
soir : 5 sur 30. Élodie : téléphone 6 sur 30 ; « ne pas refaire derrière »
3 sur 30 (mercredi, jeudi, vendredi). Le 24 février, la routine du soir de
Tom atteint 30 : le pli quitte le carnet et `CAP-A-2` passe au troisième
quart.

### 4.6 Brevets et Charpente

| Fonction ou événement | Paramètres | Conditions (code de refus) | Effet |
|---|---|---|---|
| `pret(etat, membre, brevet)` | — | brevet non détenu ; âge ≥ seuil (sauf adulte) ; brevet précédent détenu ; quatre gestes à q ≥ 3 ; pour `P`, deux gestes du métier, de niveau C ou P, à q = 4 | booléen |
| `temoinsPossibles(etat, membre, brevet)` | — | D19 | liste de membres |
| `brevet_demander` | membre, brevet, ouvrage, prevu_le, temoin, voie? | pas de demande en cours (`deja_une_demande`) ; `pret`, ou voie « ouvrage » avec âge et ordre respectés (`pas_pret`) ; témoin admissible (`temoin`) | ajoute la demande |
| `brevet_attester` | membre, brevet, issue, phrase ou manque | une demande existe (`pas_de_demande`) ; « acquis » : phrase commençant par « J'ai vu que » (`phrase`) | retire la demande. « acquis » : ajoute le brevet (`acquis_le` = date, `remis_le` = null) et pose les quatre gestes à 3. « pas_encore » : rien d'autre (D20) |
| `brevet_remettre` | membre, brevet, montre_par, annonce, voie?, par?, phrase? | Établi ouvert ; brevet acquis non remis, ou adulte `pret` pour un brevet P avec voie « transmission » (`pas_acquis`) | `remis_le` = date ; `montre_par`, `annonce` ; chaque clé du brevet dont l'âge est atteint est remise ce jour |
| `charpente(etat)` | — | — | `{ n, seuil, porteurs: { brevet: [membres] } }` : n = brevets porteurs détenus par au moins `seuil` membres du foyer |

Exemple : le 21 janvier, les quatre gestes de `TAB-A` sont au troisième
quart ; `temoinsPossibles(tom, TAB-A)` renvoie `[elodie, jo]` et Tom choisit
Mamie Jo. Le 27, « acquis » : `TAB-A` est porté par Élodie et Tom,
Charpente 1 sur 16, la charge d'Élodie passe à 9 h 45. Le 28, à l'Établi,
la clé du goûter devient active. Autres cas du récit : pour Élodie et
`ATE-A` le 24 février, `[tom, jo]` (Tom détient le brevet depuis le 13) ;
pour Élodie et `ECR-A` le 5 mai, `[jo]` ; pour Élodie et `ENT-A` le
17 juin, `[jo, tom]` (Tom a confirmé ses récits).

Cas limites. Un brevet attesté par récits (`SOI-A`, `ENT-A`) n'a pas de
chef-d'œuvre : la demande porte « Récits confirmés par … » comme ouvrage et
le jour même comme date. Pour `SOI-C` et `ENT-C`, récits et ouvrage sont
tous deux requis. Un brevet de Passeur remis à un adulte par la voie
« transmission » a pour `temoin` le dernier apprenti et pour `phrase` la
sienne ; il n'y a ni demande ni attestation.

### 4.7 Clés

| Fonction ou événement | Paramètres | Conditions (code de refus) | Effet |
|---|---|---|---|
| `etatCle(etat, membre, cle)` | — | — | brevet non détenu → `a_venir` ; âge < seuil de la clé → `attend_age` ; pas de remise → `a_remettre` ; reprise en cours → `en_reprise` ; sinon `active` |
| `ceQuiManque(etat, membre, cle)` | — | — | pour une clé à venir : brevets précédents manquants, gestes du brevet sous le troisième quart (« 2 gestes sur 4 »), âge |
| `tenue_oubliee` | membre, cle, par | clé active ; pas déjà noté ce jour pour cette clé | ajoute un oubli non soldé |
| `cle_reprise_constater` | membre, cle | Établi ouvert ; trois oublis non soldés du jour − 13 au jour (`moins_de_trois`) | solde ces oublis ; reprise, motif « oublis » |
| `incident_securite` | membre, cle, constate_par, fait | clé active ; D28 (`constat`) | reprise immédiate, motif « securite » |
| `reprise_faire` | membre, cle, avec | clé en reprise ; avec = titulaire actif de la même clé, ou adulte ; avec ≠ membre | la reprise disparaît ; clé active |
| `phraseEquite(etat, demandeur, titulaire, cle)` (lecture) | — | la clé du titulaire est active | « *Titulaire* a la clé *nom* : brevet de *niveau* *du métier*[, et *N* ans]. » puis, selon le demandeur : âge manquant → « Tu auras l'âge dans *durée* ; le brevet, tu peux le préparer dès maintenant. » ; âge atteint, brevet manquant → « Tu as l'âge. Il te manque le brevet : *ceQuiManque*. » ; brevet détenu, âge manquant → la formule du calendrier (§ 5.5). Durée : 18 mois ou plus → arrondi en années (« dans deux ans ») ; de 12 à 17 mois → « dans un an » ; moins → « dans *m* mois » |

Exemple de phrase, chez les Lefèvre à J0, Malo regardant la clé du pain de
Léna : « Léna a la clé du pain : brevet de Compagnon du Cap, et 10 ans. Tu
auras l'âge dans dix mois ; le brevet, tu peux le préparer dès
maintenant. »

Exemple : oublis de la clé du goûter les 7, 12 et 18 mai ; à l'Établi du
jeudi 20 mai, la fenêtre va du 7 au 20 mai : trois oublis, reprise
constatée, faite le soir même avec Élodie. Le 21 avril, Tom, titulaire
actif de la clé des feux, constate l'incident d'Élodie ; le 22, elle
cuisine avec lui : la clé revient.

### 4.8 Établi, Livre d'or, saison

| Événement | Paramètres | Conditions | Effet |
|---|---|---|---|
| `etabli_ouvrir` | meneur | Établi fermé | `ouvert` = vrai ; `reprise` = (`sautes` ≥ 2) |
| `etabli_mercis_lus` | — | Établi ouvert | `lu_le` = date pour chaque merci non lu |
| `etabli_tour` | membre, besoin? | Établi ouvert | ajouté à `tours` (remis à vide à la clôture) |
| `etabli_clore` | duree_min | Établi ouvert | `ouvert` = faux ; `tenus` + 1 ; `sautes` = 0 ; `dernier` = date ; `tours` et `pas_tenu` vidés |
| `merci_ecrire` | de, pour, texte | de ≠ pour ; texte de 1 à 140 caractères | ajoute un merci non lu |
| `ouvrage_realiser` | titre, texte, parts | — | `saison.realise` = date ; page d'ouvrage au Livre d'or |
| `saison_clore` | ouvrage | Établi ouvert | archive `{ n, atteint: charpente ≥ objectif, charpente, objectif }` ; nouvelle saison : début = lendemain de la fin, 13 semaines, `depart` = Charpente, `objectif` = min(16, Charpente + 3), ouvrage choisi |
| `app_reveiller` | — | `sommeil` vrai | `sommeil` = faux |

Exemple : le jeudi 1ᵉʳ avril (semaine 13), Charpente 3 sur 16 pour un
objectif de 3 : saison 1 « atteinte » ; la saison 2 va du 5 avril au
4 juillet, objectif 6, ouvrage `o3`.

### 4.9 Lecture de contrôle : `resume(etat)`

Les tests comparent, à chaque pas, les chaînes renvoyées par `resume` aux
lignes « État attendu » de la section 7. Format exact :

| Clé | Format |
|---|---|
| `date` | « jeudi 7 janvier 2027 · semaine 1 · étape 0 » ; avant la semaine 1 : « samedi 2 janvier 2027 · J0 · étape 0 » ; « 1er » pour le premier du mois |
| `<enfant>.quarts`, `<adulte>.quarts` | « ◔ a · ◑ b · ◕ c · ● d » : nombre de gestes à q = 1, 2, 3, 4 |
| `….en_cours` | gestes à q = 1 ou 2, triés par identifiant : « TAB-A-4 ◑ seul 2/3 » (« seul k/3 » seulement si k > 0), séparés par « , » ; « — » si aucun |
| `….plis` | plis en cours dans l'ordre du choix, « tenue 5/30 », ou « aucun en cours » ; puis « ; pris : k » |
| `<enfant>.brevets` | « k : » puis les identifiants dans l'ordre d'acquisition ; « 0 » si aucun |
| `<adulte>.brevets` | « k (p porteurs, q Passeur) » |
| `….cles` | « actives k » (pour un enfant, suivi des identifiants entre parenthèses, ordre du catalogue) ; puis, s'il y a lieu, « · en reprise : … », « · à remettre : … », « · attend l'âge : … » |
| `<enfant>.semaine` | « 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 60 min · relève 10 min » : « tenu » et « relève » = durée × occurrences de la semaine dans cet état ; à J0, la semaine 1 |
| `<adulte>.charge` | « 11 h », « 9 h 45 » |
| `tableau` | par poste au tableau cette semaine, ordre de création : « debarras 3/4 (doublure) [1 relève] — 1 sem. tenues », séparés par « ; » ; « vide » ; puis « ; à partir de lundi : … » pour les plaques qui commencent lundi |
| `usages` | identifiants, « (doublure) » s'il y a lieu ; « aucun » |
| `charpente` | « 3 sur 16 (TAB-A, TAB-C, ATE-A) », brevets dans l'ordre de la carte |
| `livre` | « 2 merci(s) dont 1 à lire · 0 ouvrage(s) » |
| `etablis` | « tenus 4 · sautés de suite 0 », suivi de « · ouvert » tant que l'Établi n'est pas clos, ou de « · ouvert en reprise » (D47) |
| `saison` | « n° 1 · objectif 3 sur 16 · ouvrage o1 (réalisé) · saisons closes : 0 » |
| `demandes` | « tom TAB-A (témoin jo, le 2027-01-27) » ; clé absente s'il n'y en a pas |

### 4.10 Le passage d'un jour : `jour_suivant`

Dans l'ordre : (1) les plaques du jour encore « à tenir » passent « en
attente » ; (2) la date avance d'un jour ; (3) si c'est un lundi : clôture
de la semaine écoulée — pour chaque poste au tableau ayant des occurrences
dues, `semaines_tenues` + 1 et `non_tenues_suite` = 0 si la semaine est
tenue (et `retour_compte` + 1 si un retour est convenu), sinon
`non_tenues_suite` + 1 ; si un Établi était dû cette semaine-là (D46,
semaines ≥ 1) et qu'aucun n'a été clos, `etablis.sautes` + 1 ; application
des changements datés de ce lundi (`jours_prochains`, postes laissés) ;
création des occurrences de la nouvelle semaine pour les postes au
tableau (à partir de `plaque_depuis` pour un usage remis au tableau) ; (4) anniversaires : revue des seuils (clés à seuil remises
d'office, gestes de routine dont le pli est pris) ; (5) à l'entrée dans la
semaine 40, `sommeil` = vrai.

« Semaine suivante » (mode Libre) répète sept fois : tenir toutes les
plaques dues du jour, cocher tous les plis en cours prévus et possibles,
puis, le jour de l'Établi s'il est dû, `etabli_ouvrir` (meneur suivant),
`etabli_mercis_lus`, `etabli_clore { duree_min: 15 }`, enfin
`jour_suivant`.

### 4.11 L'événement `saut` (mode Récit)

`{ type: "saut", date, correctif }` place la date puis impose des valeurs
**absolues**. Il ne s'emploie que vers l'avant. Clés du correctif, toutes
facultatives :

| Clé | Sens |
|---|---|
| `plis` | par membre et par pli : un nombre = compte en cours (créé s'il n'existe pas) ; une date = pli pris ce jour-là (n = 30) |
| `gestes` | par membre et par geste : `q` (jamais en baisse), et s'ils sont donnés `seuls` (nombre de « seul » déjà notés, dates inconnues), `avec`, `vu_par`, `montre_par`, `transmis_a`, `ailleurs`, `recits` (nombre de récits confirmés) |
| `brevets` | brevets à ajouter : `membre`, `brevet`, `acquis_le`, `remis_le` (absent = à remettre), `temoin`, `phrase`, `ouvrage`, `voie` (défaut « chef_oeuvre ») |
| `remises` | triplets `[membre, cle, date]` |
| `remis` | quadruplets `[membre, brevet, date, montre_par]` : remise, à cette date, d'un brevet déjà acquis (employé au pas 21) |
| `oublis` | triplets `[membre, cle, date]`, non soldés |
| `postes` | par poste : champs à remplacer (`semaines_tenues`, `jours`, `statut`, `usage_le`, `laisse_le`, `retour_apres`, `retour_compte`…) ; un poste inconnu est créé (titulaire Tom, cédé par Élodie) avec `modele`, `jours`, `depuis`, `doublure_par` |
| `semaine` | par poste au tableau, sept caractères du lundi au dimanche : `T` tenu, `A` en attente, `R` relève, `?` à tenir, `-` non dû. Doit concorder avec `occurrenceDue` |
| `livre` | entrées à ajouter ; `mercis_lus_le` marque comme lus les mercis antérieurs |
| `etablis`, `saison`, `demandes`, `sommeil`, `livre_imprime_le` | valeurs de remplacement ; `saisons_closes` : entrées à ajouter |

Après le correctif, deux dérivations : tout brevet détenu met ses quatre
gestes à q ≥ 3 ; tout pli pris met ses gestes liés à q ≥ 3 si l'âge le
permet. Puis les occurrences de la semaine sont reconstruites à partir de
`semaine`.

### 4.12 Codes de refus et messages

| Code | Message affiché |
|---|---|
| `deja_aujourdhui` | « Déjà noté aujourd'hui. Un geste se confirme sur trois jours différents. » (geste) ; « Déjà coché aujourd'hui. » (pli) |
| `age` | « Ce geste s'ouvre à 9 ans : *raison du seuil*. D'ici là, tu peux le voir et le faire avec quelqu'un. » |
| `geste_routine` | « Ce geste est une habitude : il passe au troisième quart quand le pli “*nom*” est pris. » |
| `geste_recit` | « Ce geste se raconte : trois récits, confirmés par l'autre personne. » |
| `deja_su` | « Ce geste est déjà su. » |
| `pas_accompagne` | « Cette personne n'a pas fait ce geste avec toi. » |
| `pas_du` | « Ce poste n'est pas dû aujourd'hui. » |
| `age_poste` | « Ce poste se prend à partir de 9 ans. » |
| `plafond` | « Au-delà de 157 minutes, c'est trop pour une semaine. » |
| `pas_huit_semaines` | « Ce poste n'a pas encore été tenu huit semaines. » |
| `temoin_adulte` | « Ce brevet demande un témoin adulte. » |
| `trois_plis` | « Trois plis à la fois, pas plus. Mets-en un de côté. » |
| `pas_prevu`, `absent`, `pas_d_enfant` | « Ce pli n'est pas prévu aujourd'hui. » |
| `pas_pret` | « Il manque encore : *liste de `ceQuiManque`*. » |
| `deja_une_demande` | « Un chef-d'œuvre à la fois. » |
| `phrase` | « Dis ce que tu as vu : “J'ai vu que…” » |
| `moins_de_trois` | « Moins de trois oublis en quatorze jours : la clé reste active. » |
| `constat` | « Un incident se constate par un adulte, ou par quelqu'un qui tient la même clé. » |

## 5. Écrans

Ton de tous les textes : sobre, concret, au présent, sans point
d'exclamation, sans félicitation (« bravo », « super » sont proscrits),
sans points ni niveaux chiffrés. On tutoie les enfants et les adultes.
L'app constate, elle ne juge pas : « Tenu », « En attente », « Pas
encore ».

### 5.1 La coque

De haut en bas, sur téléphone : (a) l'en-tête de l'app, 48 px : « Maison
Garnier » à gauche, à droite le poinçon de la personne qui tient le
téléphone ; (b) le contenu de l'écran, qui défile ; (c) les cinq onglets,
56 px : Maison, Carnet, Carte, Trousseau, Livre ; (d) la bande de légende
du mode Récit ; (e) la barre de régie du contrat commun.

| Composant | Source d'état | Geste → événement ou effet |
|---|---|---|
| Poinçon actif | variable d'interface `acteur` (défaut : Élodie ; en Récit, la vue indiquée par le pas) | toucher → feuille « Qui tient le téléphone ? » : É Élodie, T Tom, J Mamie Jo (grisée hors mercredi, mais sélectionnable). Aucun événement. |
| Onglets | variable d'interface `ecran` ; ancres `#maison`, `#carnet`, `#carte`, `#trousseau`, `#livre`, `#etabli` | toucher → change d'écran |
| Feuilles | montent du bas, 80 % de la hauteur au plus, bouton « Fermer » | — |
| Avis | bandeau d'une ligne au-dessus des onglets, 4 secondes, `aria-live="polite"` | affiche le message d'un refus (§ 4.12) ou d'un constat |

En mode Récit, les boutons qui émettraient un événement sont inactifs et
portent l'infobulle « Mode Récit : passe en mode Libre pour agir. »

**Tablette (à partir de 900 px de large).** Les onglets deviennent une
colonne de navigation à gauche (88 px, pictogramme et mot) ; le contenu
passe sur deux colonnes ; les feuilles deviennent des panneaux à droite
(420 px). Les cibles gardent 44 px au moins.

### 5.2 La Maison (`#maison`)

*But.* Voir d'un regard ce qui tient la maison et ce qui est dû
aujourd'hui.

| Zone (de haut en bas) | Contenu et source | Gestes → événements | État vide, messages exacts |
|---|---|---|---|
| 1. Le jour | « Jeudi 7 janvier — semaine 1 ». Ligne de présence tirée de `presence` : « Tom part chez son père à 18 h. », « Tom est chez son père. », « Tom rentre à 18 h. », « Mamie Jo est là aujourd'hui. » | — | à J0 : « Samedi 2 janvier — l'installation est faite. Les postes commencent lundi. » |
| 2. La Charpente | SVG (§ 6) : huit poutres, deux assemblages chacune, initiales des porteurs ; `charpente(etat)`. Dessous : « 1 sur 16 » et « Rien ne repose sur un seul. » | toucher un assemblage → feuille : « La Table, Apprenti. Porté par Élodie et Tom. » / « Porté par Élodie seule. » / « Porté par personne. » | « 0 sur 16. Dix brevets reposent sur Élodie seule, six sur personne. » |
| 3. À constater | Cartes pour l'acteur : témoin d'une demande (« Tu es témoin : le goûter de Tom, mercredi 27 janvier. ») ; récit à confirmer (« Tom raconte : … C'est ce qui s'est passé ? ») | « Attester » → feuille d'attestation (§ 5.8) ; « Oui, c'est ça » → `recit_confirmer` | zone absente s'il n'y a rien |
| 4. Les postes du jour | Une plaque par occurrence du jour (`semaine.occ`) : pictogramme du métier, nom, poinçon du titulaire, « en doublure avec Élodie » si `enDoublure`. Phrase de tête : « Ce soir, la table compte sur Tom. » | toucher une plaque ouvre la seule phrase prévue, « Tu le tiens, tu l'échanges ou tu le laisses en attente ? » : « Tenu » → `poste_tenir` ; « En attente » → `poste_attente` ; « L'échange se décide à l'Établi. » ; sur une plaque en attente, pour un acteur autre que le titulaire : « Je prends la relève » → `poste_releve` | « Aucun poste aujourd'hui. » ; Tom absent : « Tom est chez son père : ses postes ne sont pas dus. » |
| 5. La semaine | Par enfant, la jauge de charge (§ 6) : « Pris 75 min · repère 75 · plafond 112 », et « tenu 60 min · relève 10 min ». Par adulte : « Élodie : 11 h cette semaine. » | toucher → la Carte, sous-onglet Postes | — |
| 6. Les usages | Une ligne repliée : « Usages de la maison : la table, le dîner du mardi (Tom). » | déplier | absente s'il n'y en a pas |
| 7. La saison | « Saison 1 — objectif : 3 sur 16. Ouvrage commun : le déjeuner pour Mamie Jo. » ; si réalisé : « Fait le dimanche 28 mars. » | toucher → le Livre d'or | — |
| 8. L'Établi | Le jour de l'Établi : bouton principal « L'Établi, c'est ce soir : au dessert. » ; les autres jours : lien « Tenir l'Établi aujourd'hui ». Si une demande, une remise ou un merci attend : « À l'Établi : une clé à remettre, un merci à lire. » (sans nombre au-delà de « un », « des ») | → ouvre `#etabli` | étape 3, semaine impaire : « Prochain Établi : jeudi 12 août. » |
| 9. Pied | Lien « Ce qui ne se gagne pas ». | → Trousseau, bas de page | — |

*Téléphone.* Une colonne ; la Charpente tient en 344 × 200 px ; les plaques
sont des lignes de 64 px avec deux boutons de 44 px. *Tablette.* Charpente
à gauche (jusqu'à 560 px), à droite le **tableau de liège** à trois
colonnes « À tenir », « Tenu », « En attente », où les plaques se déplacent
par glisser ou par toucher puis choix de colonne.

*En sommeil (étape 4).* La Maison est remplacée par une page fixe : la
Charpente, « La maison tourne sans l'app. », « Prochain Établi : jeudi
6 janvier, sans téléphone. », « Revue des seuils : Tom, 11 ans le
21 septembre 2028. », et deux boutons : « Le Livre de la maison » (→
Livre d'or) et « Rouvrir pour une envie nouvelle » (→ `app_reveiller`).

### 5.3 Mon carnet (`#carnet`)

*But.* Noter un quart, cocher un pli, dire « je me sens prêt ». Moins de
deux minutes par jour.

| Zone | Contenu et source | Gestes → événements | État vide, messages exacts |
|---|---|---|---|
| 1. En-tête | Poinçon, prénom, âge. Enfant : « Métier d'élection : la Table. » Adulte : « Chantiers : l'Atelier, les Écrans. » Si `support` = papier : « Carnet de papier, reporté à l'Établi. » | — | adulte, si `chantierOuvert` est faux : « Aucun geste en cours dans tes chantiers. Qui peut te montrer ? » |
| 2. Reconnu à l'installation (étape 0 seulement) | Élodie : « Dix brevets reconnus : ce que tu fais déjà seule. Passeuse : zéro. » Tom : « Six gestes reconnus. Rien n'est retiré. » | déplier la liste | — |
| 3. Mes plis | Un bloc par pli en cours : nom, grille de 30 cases, « 5 sur 30 », bouton « Fait aujourd'hui ». Liens « Prendre un pli » (catalogue § 9.6), « Mettre de côté ». | `pli_cocher`, `pli_choisir`, `pli_mettre_de_cote` | « Aucun pli en cours. Tu peux en prendre un, ou pas. » ; bouton inactif : « Coché aujourd'hui. », « Pas prévu aujourd'hui. » ; à 30 : « Trente fois. Le pli est pris : il quitte ton carnet. » |
| 4. Mes gestes en cours | Gestes à q = 1 ou 2 : pastille, libellé, métier, « seul 2 sur 3 ». Moments d'atelier à venir : « Mardi : les pâtes, avec Élodie. » Liens « Ajouter un geste » (→ Carte) et « Occasion » (une panne, un malade, un invité). | toucher un geste → feuille des trois boutons (§ 5.8) ; « Occasion » → geste, passeur → `atelier_placer { occasion: true }` | « Aucun geste en cours. La carte montre tout ce qui s'apprend ici. » |
| 5. Je me sens prêt | Pour chaque brevet où `pret` : bouton « Je me sens prêt — la Table, Apprenti ». Demande en cours : « Chef-d'œuvre prévu mercredi 27 janvier : le goûter pour Mamie Jo et sa voisine. Témoin : Mamie Jo. » | → feuille de demande (§ 5.8) → `brevet_demander` | zone absente si rien n'est prêt : aucun « il te manque… » n'est affiché ici |
| 6. Ce que je sais | Par métier, replié : les gestes à q = 3 ou 4, avec leur pastille. Les gestes au quatrième quart portent « montré à Tom ». Aucun nombre. | déplier | — |
| 7. Plis pris | Replié : « Tenue du lendemain — pris le 10 février. » | — | — |
| 8. Adulte : mes postes | « Tes postes sont réputés tenus : 11 h cette semaine. » Lien « Je n'ai pas tenu… » (texte libre). | `adulte_pas_tenu` | — |

*Étapes 2 et suivantes.* Dans la feuille d'un geste, les trois boutons sont
remplacés par « Les quarts ne se saisissent plus qu'à l'Établi. » (formule
de D51) ; les plis restent actifs.

### 5.4 La carte (`#carte`)

*But.* La même carte pour tous : ce qui s'apprend, à quel âge, pourquoi,
et ce que cela ouvre. Deux sous-onglets : « Métiers » et « Postes ».

| Zone | Contenu et source | Gestes → événements | Messages exacts |
|---|---|---|---|
| Métiers | Huit blocs repliables (pictogramme, nom). Dans chacun, trois brevets : niveau, « dès 9 ans : *raison du seuil* », ▲ « témoin adulte », chef-d'œuvre type, clé, droit et tenue. Sous chaque brevet, ses quatre gestes avec la pastille de l'acteur et les poinçons de « qui peut montrer » (membres à q ≥ 3). | toucher un geste → feuille des trois boutons ; « Tu me montres ? » → choix d'un passeur → `envie_dire` ; « Demander le chef-d'œuvre sans le carnet » (si âge et ordre respectés, brevet non détenu) → feuille de demande, voie « ouvrage » | seuil non atteint : « Dès 11 ans. Ce n'est pas toi, c'est le calendrier. » ; brevet détenu : « Acquis le 27 janvier. Témoin : Mamie Jo. “J'ai vu que tu as lavé le couteau avant de le ranger.” » |
| Postes | Les douze postes du catalogue (§ 9.5) : durée, jours, minutes par semaine pleine, brevet qui dispense de doublure, critère « fait ». Ceux de la maison portent le poinçon du titulaire et « tableau » ou « usage ». | — (le choix se fait à l'Établi) | « Les postes se choisissent à l'Établi, pour la semaine suivante. » |

*Téléphone.* Un métier ouvert à la fois. *Tablette.* Grille de huit
métiers à gauche, le métier ouvert à droite.

### 5.5 Le trousseau (`#trousseau`)

*But.* Mes droits, ce qui les tient, ce qui manque pour les suivants. Le
trousseau est public, comme le porte-clés de l'entrée : un sélecteur « Le
trousseau de : É · T » permet de voir celui d'un autre.

| Zone | Contenu et source (`etatCle`) | Gestes → événements | Messages exacts |
|---|---|---|---|
| 1. Clés actives | Clé pleine, ruban de couleur, nom, droit, tenue. | « Pourquoi cette clé ? » (trousseau d'un autre) → avis portant `phraseEquite` ; « Tenue oubliée aujourd'hui » → `tenue_oubliee` (acteur quelconque) ; « Constater un incident de sécurité » (visible si l'acteur y est autorisé, D28) → texte du fait → `incident_securite` | « Aucune clé pour l'instant. Rien n'est retiré de ce que tu faisais déjà. » |
| 2. En reprise | Clé à l'envers, ruban orange. | « Reprise faite avec moi » (acteur admissible, D29) → `reprise_faire` | « Le brevet reste. La clé demande une reprise : le geste, une fois, avec quelqu'un. » |
| 3. À remettre | Clé en pointillé. | — | « Brevet acquis. La clé sera remise à l'Établi. » |
| 4. Il manque l'âge | Clé en contour, petit calendrier. | — | « Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. Le 21 septembre 2027. » suivi de la raison du seuil |
| 5. À venir | Clés grises, repliées par métier ; `ceQuiManque`. | toucher → la Carte, sur le brevet | « Il manque : deux gestes sur quatre. » ; « Il manque : le brevet d'Apprenti de la Table. » ; « Il manque : l'âge, 11 ans. » |
| 6. Ce qui ne se gagne pas | Liste de `reglages.ne_se_gagne_pas`. | — | « Ce qui ne dépend d'aucun brevet : l'histoire du soir, le cinéma du samedi, l'argent de poche, les week-ends chez papa. » |

Avis après constat d'incident : « Clé des feux en reprise. C'est la
règle, pour tout le monde. » Après reprise : « Reprise faite. La clé est de
nouveau active. »

### 5.6 L'Établi (`#etabli`)

*But.* Le rituel de la semaine, guidé : un temps par écran, un bouton
« Temps suivant », un fil d'Ariane « 1 · 2 · 3 · 4 · 5 ». Plein écran : les
onglets sont couverts, la régie reste. On peut fermer et reprendre tant
que l'Établi n'est pas clos.

| Temps | Ce que l'écran montre (source) | Gestes → événements | Messages exacts |
|---|---|---|---|
| Ouverture | « L'Établi — jeudi 7 janvier. C'est Élodie qui mène. Quinze à vingt minutes. » Meneur proposé : le suivant du tour (D48), modifiable. | « Commencer » → `etabli_ouvrir` | reprise (D47) : seulement « Deux Établis n'ont pas eu lieu. On ne refait pas le compte. » et le bouton « Reprendre où on en était », qui mène au temps 2, l'adulte en premier ; tant que cet Établi est ouvert, son titre reste « Reprendre où on en était » et le temps 2 n'affiche aucun compte par poste |
| 1. Les mercis | Mercis non lus, un par carte, « à lire à voix haute ». Puis **les remises** : pour chaque brevet acquis non remis, la phrase du témoin, la clé, « Qui t'a montré ? » (choix multiple parmi les personnes en `avec` des quatre gestes, ou « j'ai appris seul »), « On l'annonce aux autres ? ». Pour un adulte prêt à un brevet de Passeur : « Deux gestes transmis : Passeuse de la Table. », phrase de l'apprenti. | « Lus » → `etabli_mercis_lus` ; « Remettre la clé » → `brevet_remettre` | « Pas de merci cette semaine. On passe. » ; clé à seuil : « La clé du pain attend tes 10 ans. » |
| 2. Le tour des postes | Une carte par personne, adultes compris. Enfant : par poste, « Table : 4 sur 4. », « Débarras : 3 sur 4, une relève d'Élodie. », « Tri : 2 sur 3. » ; champ « Ce dont j'ai besoin ». Adulte : ses « pas tenu » de la semaine, champ pour en ajouter. Propositions du moteur : usage (« Tenue huit semaines : la table devient un usage et quitte le tableau. »), reprise d'une clé (« Clé du goûter : trois oublis de tenue en quatorze jours. »), poste à changer (D39). | `etabli_tour`, `adulte_pas_tenu`, `usage_constater`, `cle_reprise_constater` | aucun commentaire sur les chiffres ; « Deux semaines de suite sans le tenir : on change quelque chose au temps 4. » |
| 3. Les envies | « Qui veut apprendre quoi ? » Chacun choisit un geste et un passeur (pour un enfant, les gestes de son métier d'élection viennent en tête) ; puis on place les moments d'atelier sur les sept jours à venir (deux par enfant). Aux étapes 2 et suivantes : « Report des carnets », la liste des gestes en cours avec les trois boutons. | `envie_dire`, `atelier_placer`, `quart_*` | « Aucune envie cette semaine. Ça arrive. » ; « Un moment d'atelier se place sur une tâche qui aurait lieu de toute façon. » |
| 4. Les postes | « Pour la semaine du lundi 11 janvier. » Une carte par enfant, le plus jeune d'abord : ses postes (garder, changer les jours, échanger, passer en doublure, laisser), « Ajouter un poste » (catalogue filtré par l'âge ; « en doublure avec … » si le brevet manque), la jauge « 100 min · repère 105 · plafond 157 » pour la semaine à venir. Usages : « Remettre au tableau » (durée en semaines). Adultes : « Élodie : 9 h 35 → 9 h 30. », ou « Élodie : 11 h, inchangé tant que les postes sont en doublure. » | `poste_modifier`, `poste_choisir`, `poste_laisser`, `usage_remettre` | refus du plafond (§ 4.12) ; « Un usage peut revenir au tableau, sans commentaire. » |
| 5. L'ouvrage commun | La saison : ouvrage, objectif, Charpente. Bouton « C'est fait » (titre, une phrase, la part de chacun). En treizième semaine : « Clore la saison » puis choix du prochain ouvrage (§ 9.8). | `ouvrage_realiser`, `saison_clore` | objectif atteint : « La saison se ferme à 3 sur 16. C'était l'objectif. » ; manqué : « La saison se ferme à 2 sur 16. L'objectif était 3. On en choisit un nouveau. » |
| Clôture | « Établi tenu. Prochain : jeudi 14 janvier. » | « Clore » → `etabli_clore` (durée : 15 par défaut en mode Libre) | — |

*Téléphone.* Un temps = un écran qui défile ; au temps 4, une carte par
personne, l'ajout par toucher. *Tablette.* Au temps 4, colonnes par
personne côte à côte et postes à glisser sous chaque prénom ; le toucher
reste possible.

### 5.7 Le Livre d'or (`#livre`)

*But.* Garder les mercis et les ouvrages communs. Sans compteur.

| Zone | Contenu et source (`livre`) | Gestes → événements | Messages exacts |
|---|---|---|---|
| 1. Écrire un merci | Bouton en tête. | feuille : « Pour qui ? », texte de 140 caractères → `merci_ecrire` (de = acteur) | « Un merci se lit à l'Établi. » |
| 2. Le fil | Par date décroissante : mercis (« Merci maman pour la relève. » — Tom, pour Élodie, jeudi 7 janvier) et pages d'ouvrage (titre, phrase, part de chacun). Un merci non lu porte « à lire à l'Établi ». Ni total, ni tri par personne. | — | « Le Livre d'or est vide. Il se remplit quand quelqu'un dit merci. » |
| 3. Le Livre de la maison (étape 4) | Feuillet imprimable : les usages et qui les tient ; les clés de chacun ; « qui peut montrer quoi », par métier. | « Voir la page imprimée » → aperçu à l'écran (§ 10) | « Imprimé le 7 octobre 2027. » |

### 5.8 Les feuilles

| Feuille | Contenu | Événements | Messages exacts |
|---|---|---|---|
| Un geste | Libellé, pastille, brevet, seuil et raison. Trois boutons de 56 px : « Vu », « Fait avec », « Fait seul ». « Vu » demande « Qui te l'a montré ? » (membres, ou « ailleurs ») ; « Fait avec » demande « Avec qui ? ». Geste de routine : le compteur du pli à la place de « Fait seul ». Geste de récit : « Raconter » (texte, « Qui était là ? »). | `quart_vu`, `quart_fait_avec`, `quart_fait_seul`, `recit_raconter` | « Seul, une fois. Encore deux, à deux autres jours. » ; « Seul, deux fois. Encore une, un autre jour. » ; « Troisième quart. Tu sais le faire. » |
| Qui t'a montré ? | S'ouvre quand un geste atteint le troisième quart et que `avec` n'est pas vide. Poinçons des personnes, et « Personne ». | `quart_transmis` | chez le passeur, au prochain affichage de son carnet : « Tom dit que c'est toi qui lui as montré : quatrième quart. » |
| Demande | « Quel ouvrage ? » (prérempli avec le chef-d'œuvre type), « Quel jour ? », « Quel témoin ? » (`temoinsPossibles`). | `brevet_demander` | « Un ouvrage réel, un jour ordinaire. Le témoin sera dans les parages, occupé à autre chose. » |
| Attestation (acteur = témoin) | Trois questions lues : « Cela a-t-il servi à quelqu'un ? L'as-tu fait sans qu'on te dise les étapes ? Était-ce sûr ? » Deux boutons : « Acquis » (champ commençant par « J'ai vu que ») et « Pas encore » (champ « Il manque… », une seule chose). | `brevet_attester` | après « pas encore », chez le candidat, une fois : « Pas encore. Il manque : le bouchon de la valve. Tu recommences quand tu veux. » |

### 5.9 Ce qui change à chaque étape d'effacement

| Étape | Semaines | Ce qui disparaît de l'écran | Ce qui reste |
|---|---|---|---|
| 0 | 1 à 4 | rien | tout ; bloc « Reconnu à l'installation » visible |
| 1 | 5 à 13 | le bloc « Reconnu à l'installation » ; les plis pris quittent le carnet (zone repliée) ; à partir de huit semaines tenues, les postes deviennent des usages et perdent leur plaque | Établi chaque semaine, deux moments d'atelier, plaques, plis |
| 2 | 14 à 26 | Maison : les zones « La semaine » et « Les usages » (seuls les postes au tableau, donc nouveaux, s'affichent) ; carnet et carte : les trois boutons hors de l'Établi | Établi chaque semaine, où l'on reporte les quarts ; plis |
| 3 | 27 à 39 | le bouton de l'Établi les semaines impaires ; au temps 3, le placement des moments d'atelier (« à la demande ») | carte et trousseau, consultés à l'occasion ; Établi une semaine sur deux |
| 4 | 40 et après | la Maison ordinaire (page de sommeil) ; plus aucune plaque ni pli si le tableau est vide | Livre de la maison, revue des seuils aux anniversaires, Établi mensuel sans téléphone, « Rouvrir pour une envie nouvelle » |

## 6. Direction visuelle

**Intention.** Un carnet d'atelier et un tableau de liège : du papier, de
l'encre, un peu de bois et de laiton, rien qui brille. Les formes sont
celles d'outils et de pièces qu'on accroche — plaques, clés, poinçons,
poutres — et l'on doit pouvoir tout lire sans couleur, par la seule forme
des quarts. L'ensemble convient autant à une comptable de 36 ans qu'à un
garçon de 9 ans : ni mascotte, ni dessin enfantin, ni confettis, ni
compteur qui grimpe.

**Palette.** Contrastes calculés (formule WCAG 2.1).

| Nom | Hex | Rôle | Contraste vérifié |
|---|---|---|---|
| Papier | `#F4EFE4` | fond général | — |
| Feuille | `#FCFAF4` | cartes, feuilles, champs | — |
| Carton | `#E9E1CF` | zones secondaires, onglets, cases vides | — |
| Encre | `#25221D` | texte, quarts pleins, traits | 13,8 sur papier ; 15,2 sur feuille ; 12,2 sur carton ; 6,1 sur bois |
| Encre douce | `#5B5448` | texte secondaire, légendes | 6,5 sur papier ; 7,2 sur feuille ; 5,8 sur carton |
| Bleu de travail | `#2A4A6E` | action principale, liens, onglet actif | 8,0 sur papier ; 8,7 avec texte feuille dessus |
| Laiton | `#7A5A12` | Charpente tenue, filets d'accent, anneau des clés | 5,6 sur papier ; 6,1 sur feuille |
| Vert Apprenti | `#3C6A4C` | ruban et étiquette du niveau Apprenti | 5,5 sur papier ; 6,0 avec texte feuille dessus |
| Rouge Compagnon | `#9A3A28` | ruban et étiquette du niveau Compagnon | 6,1 sur papier ; 6,7 avec texte feuille dessus |
| Bleu nuit Passeur | `#1E2D44` | ruban et étiquette du niveau Passeur | 12,1 sur papier ; 13,3 avec texte feuille dessus |
| Orange de reprise | `#A14F0E` | clé en reprise, plaque en attente | 5,0 sur papier ; 5,5 sur feuille |
| Bois | `#C19A6B` | plaques, tableau de liège | porte du texte encre (6,1) |
| Bois sombre | `#6B4A27` | contour des plaques, trou d'accroche | 3,1 sur bois (trait) ; 7,0 sur papier |
| Gris d'atelier | `#8B857A` | contours des composants inactifs, clés à venir | 3,2 sur papier ; 3,5 sur feuille (trait seulement, jamais de texte) |
| Filet | `#B9AE96` | lignes du carnet, séparateurs décoratifs | décoratif (1,9) : ne porte aucune information |
| Régie | `#1F2329` / `#F2F2F0` | barre du contrat commun | 14,1 |

Aucune information ne repose sur la seule couleur : le niveau d'un brevet
est écrit (« Apprenti »), l'état d'une clé se lit à sa forme (pleine, à
l'envers, pointillée, en contour), celui d'une plaque à sa colonne et à
son motif.

**Typographie.** Titres, chiffres et poinçons : « Zilla Slab » (600, 700),
repli `Rockwell, "Roboto Slab", Georgia, serif`. Texte et boutons :
« Source Sans 3 » (400, 600), repli `system-ui, "Segoe UI", Roboto,
sans-serif`. Corps 16 px, secondaire 14 px, titres d'écran 22 px, compte
de la Charpente 28 px. Les polices Google se chargent par une feuille
`<link>` ; hors ligne ou en `file://` sans réseau, les replis suffisent et
la mise en page ne doit pas en dépendre.

**Formes, textures, mouvement.** Coins de 8 px pour les cartes, 4 px pour
les cases ; traits de 2 px, extrémités arrondies. Carnet : lignes
horizontales au filet tous les 32 px (`repeating-linear-gradient`).
Tableau de liège : fond bois semé de points bois sombre à 10 % d'opacité
(`radial-gradient` répété). Ombres courtes et nettes (0 1 px 0 du bois
sombre), jamais de flou large. Mouvements de 150 à 200 ms, sans rebond :
la plaque se retourne (rotation sur l'axe horizontal), le quart se remplit
par balayage, la clé remise descend de 8 px et se pose. Avec
`prefers-reduced-motion`, tout est instantané. Aucun son. Focus visible :
contour de 3 px bleu de travail, décalé de 2 px.

**Éléments SVG à dessiner (en ligne, `currentColor` quand c'est possible).**

| Élément | Dessin | États |
|---|---|---|
| Quart | cercle de 24 px, trait encre de 2 px ; secteurs pleins de 90° à partir de midi, dans le sens des aiguilles | 0 vide ; 1 ◔ ; 2 ◑ ; 3 ◕ ; 4 disque plein. `aria-label` : « deuxième quart : fait avec » |
| Charpente | `viewBox 0 0 344 200`. Une ferme : deux arbalétriers en triangle, un entrait, et huit poteaux portant chacun deux assemblages superposés (36 × 40) : Apprenti en bas, Compagnon en haut. Sous chaque poteau, le pictogramme du métier et trois lettres (« Tab », « Lin », « Log », « Ate », « Cap », « Soi », « Ent », « Écr »). | assemblage tenu : plein laiton, initiales en feuille ; sur une seule épaule (ou moins que le seuil) : hachures encre douce, initiales ; sur personne : contour gris d'atelier, vide |
| Clé | anneau (cercle de 7 px), tige, panneton à deux dents ; ruban de la couleur du niveau noué à l'anneau | active : pleine ; à remettre : trait pointillé ; attend l'âge : contour et petit calendrier ; en reprise : tournée de 180°, ruban orange ; à venir : contour gris |
| Plaque | rectangle bois aux coins de 8 px, trou d'accroche en haut au centre, pictogramme du métier, nom | à tenir : face bois ; tenue : face feuille, coche tracée à l'encre ; en attente : hachures diagonales orange ; relève : poinçon de celui qui l'a prise |
| Poinçon | double cercle de 32 px, initiale en Zilla Slab 700 | membre du foyer : trait plein ; adulte de passage : cercle extérieur en tirets ; acteur : fond bleu de travail, initiale feuille |
| Grille de pli | 30 cases de 8 px, trois rangées de dix | case cochée : pleine encre ; vide : carton |
| Jauge de charge | barre horizontale : rempli = « pris », repère vertical à la charge, extrémité = plafond (150 %) | texte toujours présent à côté, en minutes |
| Pictogrammes des métiers | huit dessins au trait de 2 px, 24 px (§ 9.1) | — |
| ▲ | petit triangle plein encre, suivi de « témoin adulte » | — |
| Icônes d'onglet | maison (pignon), carnet (livre ouvert), carte (plan plié), trousseau (clé), livre (plume) | actif : bleu de travail et trait de 3 px dessous |

## 7. Scénario du mode Récit

Trente-cinq pas. `data.js` les expose dans `RECIT` : pour chaque pas, la
date attendue, l'écran (et la personne dont on voit le carnet ou le
trousseau), la légende, la liste ordonnée des événements. L'état d'un pas
se calcule toujours de la même façon :
`etatAuPas(n) = pas[1..n].reduce(appliquerTout, etatInitial("garnier"))`.
« Précédent » recalcule depuis J0 ; il n'y a pas d'annulation.

Conventions. Les événements s'appliquent à la date courante de l'état ;
`jour_suivant` l'avance d'un jour ; `saut` (§ 4.11) la place et impose des
valeurs absolues pour ce qui s'est passé entre deux scènes. Les pas 1 à 4
n'ont aucun événement : ce sont quatre regards sur l'état de fin de J0.
Deux pas (12 et 24) laissent l'Établi ouvert pour qu'on en voie un temps ;
le pas suivant commence par le clore. Les
lignes « État attendu » sont les chaînes de `resume(etat)` (§ 4.9) ; quand
seules certaines lignes sont listées, les autres n'ont pas changé depuis
le pas précédent. Aucun événement de ce scénario ne doit être refusé par le
moteur : un refus est un échec de test.

Ce que le rejeu confirme du document de l'option : le bilan de la semaine 1
(pas 15) ; la première clé et « 1 sur 16 » (pas 18 et 19) ; les usages de
la semaine 8 et « 2 sur 16 » (pas 21 et 22) ; « ne pas refaire derrière »
à 19 sur 30 pendant la crise (pas 24) ; « 3 sur 16 » et l'objectif de
saison atteint (pas 26 et 27) ; sept brevets, « 7 sur 16 » et 9 h 30 au
mois 6 (pas 31) ; la clé du pain, qui attend puis se remet le jour des dix ans (pas 32 et
33) ; onze brevets, « 11 sur 16 » et 9 h 15 au mois 12 (pas 34).

Ajouts nécessaires, compatibles avec le récit : le détail des plis entre
deux scènes, les dates exactes des brevets des mois 4 à 11, deux ouvrages
communs (le week-end à vélo, le départ en vacances), trois mercis, les
phrases « j'ai vu que… » que le document ne cite pas.

### P01 — samedi 2 janvier 2027 · J0 · étape 0

Écran : `carnet`, vue Élodie · « Aller à… » : J0.

> Samedi, à la table de la cuisine, Élodie coche ce qu'elle fait déjà seule : dix brevets d'un coup, mais il lui manque un geste à l'Atelier, gonfler un pneu. Tom lit par-dessus son épaule : « Passeuse : zéro. »

Événements : aucun (état de fin de J0).

État attendu (complet) :

- Tom · quarts : ◔ 0 · ◑ 1 · ◕ 6 · ● 0
- Tom · gestes en cours : TAB-A-1 ◑
- Tom · plis : tenue 0/30, matin 0/30 ; pris : 0
- Tom · brevets : 0
- Tom · clés : actives 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 0 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 64 · ● 0
- Élodie · gestes en cours : —
- Élodie · plis : appareil 0/30, refaire 0/30 ; pris : 0
- Élodie · brevets : 10 (10 porteurs, 0 Passeur)
- Élodie · clés : actives 11
- Élodie · charge : 11 h
- Tableau (semaine en cours) : vide ; à partir de lundi : table, debarras, tri
- Usages : aucun
- Charpente : 0 sur 16
- Livre d'or : 0 merci(s) dont 0 à lire · 0 ouvrage(s)
- Établis : tenus 0 · sautés de suite 0
- Saison : n° 1 · objectif 3 sur 16 · ouvrage o1 · saisons closes : 0

### P02 — samedi 2 janvier 2027 · J0 · étape 0

Écran : `carnet`, vue Tom.

> Tom a déjà six gestes au troisième quart et « mettre la table » au deuxième. Il choisit deux plis : sa tenue la veille, le matin sans rappel. « Y a pas de points ? — Non. »

Événements : aucun (état de fin de J0).

État attendu : inchangé.

### P03 — samedi 2 janvier 2027 · J0 · étape 0

Écran : `trousseau`, vue Tom.

> Tom s'arrête sur la clé des feux. « On gagne quoi, alors ? — Des clés. — Je pourrais faire à manger tout seul ? Pour de vrai ? »

Événements : aucun (état de fin de J0).

État attendu : inchangé.

### P04 — samedi 2 janvier 2027 · J0 · étape 0

Écran : `maison`.

> Sur seize brevets porteurs, dix reposent sur Élodie seule et six sur personne : 0 sur 16. Tom prend trois postes en doublure, 75 minutes pour cinq jours de présence. « Si t'es malade, on mange quoi ? »

Événements : aucun (état de fin de J0).

État attendu : inchangé.

### P05 — lundi 4 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Tom · « Aller à… » : lundi.

> Tom met la table seul et coche un premier « seul ». Pour le lave-vaisselle, il regarde, puis remplit le panier du haut avec sa mère : deux quarts.

```js
[
{type: "jour_suivant"},
{type: "jour_suivant"},
{type: "pli_cocher", membre: "tom", pli: "matin"},
{type: "poste_tenir", poste: "tri"},
{type: "poste_tenir", poste: "table"},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1"},
{type: "quart_vu", membre: "tom", geste: "TAB-A-4", par: "elodie"},
{type: "quart_fait_avec", membre: "tom", geste: "TAB-A-4", avec: "elodie"},
{type: "poste_tenir", poste: "debarras"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 0 · ◑ 2 · ◕ 6 · ● 0
- Tom · gestes en cours : TAB-A-1 ◑ seul 1/3, TAB-A-4 ◑
- Tom · plis : tenue 0/30, matin 1/30 ; pris : 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 20 min · relève 0 min
- Tableau (semaine en cours) : table 1/4 (doublure) — 0 sem. tenues ; debarras 1/4 (doublure) — 0 sem. tenues ; tri 1/3 (doublure) — 0 sem. tenues

### P06 — lundi 4 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Élodie.

> Élodie a réaligné les fourchettes derrière lui, et il l'a vu : son pli « ne pas refaire derrière » reste à zéro, tandis que le téléphone dort dans l'entrée. « C'était pas bien ? — Si. C'est moi. »

```js
[
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : tenue 1/30, matin 1/30 ; pris : 0
- Élodie · plis : appareil 1/30, refaire 0/30 ; pris : 0

### P07 — mardi 5 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Tom · « Aller à… » : mardi.

> Moment d'atelier : les pâtes, qu'elle montre une fois avant de le laisser faire. À l'égouttage, elle tend la main vers la passoire. « Maman. Mains dans le dos. »

```js
[
{type: "jour_suivant"},
{type: "pli_cocher", membre: "tom", pli: "matin"},
{type: "quart_vu", membre: "tom", geste: "TAB-C-1", par: "elodie"},
{type: "quart_fait_avec", membre: "tom", geste: "TAB-C-1", avec: "elodie"},
{type: "poste_tenir", poste: "table"},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1"},
{type: "poste_tenir", poste: "debarras"},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-A-4"},
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 0 · ◑ 3 · ◕ 6 · ● 0
- Tom · gestes en cours : TAB-A-1 ◑ seul 2/3, TAB-A-4 ◑ seul 1/3, TAB-C-1 ◑
- Tom · plis : tenue 2/30, matin 2/30 ; pris : 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 35 min · relève 0 min
- Élodie · plis : appareil 2/30, refaire 0/30 ; pris : 0
- Tableau (semaine en cours) : table 2/4 (doublure) — 1 sem. tenues ; debarras 2/4 (doublure) — 1 sem. tenues ; tri 1/3 (doublure) — 0 sem. tenues

### P08 — mercredi 6 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Tom · « Aller à… » : mercredi.

> Chez Mamie Jo, le goûter froid : elle montre, il refait avec elle, deux quarts et une signature. « C'est pas pour beurrer, Mamie, c'est pour que tu signes. »

```js
[
{type: "jour_suivant"},
{type: "quart_vu", membre: "tom", geste: "TAB-A-2", par: "jo"},
{type: "quart_fait_avec", membre: "tom", geste: "TAB-A-2", avec: "jo"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 0 · ◑ 4 · ◕ 6 · ● 0
- Tom · gestes en cours : TAB-A-1 ◑ seul 2/3, TAB-A-2 ◑, TAB-A-4 ◑ seul 1/3, TAB-C-1 ◑

### P09 — mercredi 6 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Tom.

> Troisième « seul » pour la table, à trois jours différents : le geste passe au troisième quart. Le lave-vaisselle en est à deux.

```js
[
{type: "poste_tenir", poste: "tri"},
{type: "poste_tenir", poste: "table"},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1"},
{type: "poste_tenir", poste: "debarras"},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-A-4"},
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
{type: "pli_cocher", membre: "elodie", pli: "refaire"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 0 · ◑ 3 · ◕ 7 · ● 0
- Tom · gestes en cours : TAB-A-2 ◑, TAB-A-4 ◑ seul 2/3, TAB-C-1 ◑
- Tom · plis : tenue 3/30, matin 2/30 ; pris : 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 55 min · relève 0 min
- Élodie · plis : appareil 3/30, refaire 1/30 ; pris : 0
- Tableau (semaine en cours) : table 3/4 (doublure) — 1 sem. tenues ; debarras 3/4 (doublure) — 1 sem. tenues ; tri 2/3 (doublure) — 1 sem. tenues

### P10 — jeudi 7 janvier 2027 · semaine 1 · étape 0

Écran : `maison` · « Aller à… » : jeudi.

> Jeudi, piscine et fatigue : Tom laisse le débarras en attente et sa mère prend la relève. « J'ai pas envie de débarrasser. — Tu le tiens, tu l'échanges ou tu le laisses en attente ? »

```js
[
{type: "jour_suivant"},
{type: "poste_tenir", poste: "table"},
{type: "poste_attente", poste: "debarras"},
{type: "poste_releve", poste: "debarras", par: "elodie"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 60 min · relève 10 min
- Tableau (semaine en cours) : table 4/4 (doublure) — 1 sem. tenues ; debarras 3/4 (doublure) [1 relève] — 1 sem. tenues ; tri 2/3 (doublure) — 1 sem. tenues

### P11 — jeudi 7 janvier 2027 · semaine 1 · étape 0

Écran : `etabli`, temps 2.

> Au dessert, premier Établi : table 4 sur 4, débarras 3 sur 4, tri 2 sur 3. Élodie fait son tour aussi. « Je n'ai pas tenu “ne pas refaire derrière”, ni lundi ni mardi. »

```js
[
{type: "etabli_ouvrir", meneur: "elodie"},
{type: "etabli_mercis_lus"},
{type: "etabli_tour", membre: "tom", besoin: "Pas le lave-vaisselle le jeudi."},
{type: "adulte_pas_tenu", membre: "elodie", texte: "Je n'ai pas tenu « ne pas refaire derrière », ni lundi ni mardi."},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Établis : tenus 0 · sautés de suite 0 · ouvert

### P12 — jeudi 7 janvier 2027 · semaine 1 · étape 0

Écran : `etabli`, temps 4.

> Tom échange le lave-vaisselle du jeudi contre les plantes : dix minutes contre dix, à partir de lundi. L'Établi a duré dix-huit minutes. « Ce dont j'ai besoin : pas le lave-vaisselle le jeudi. »

```js
[
{type: "envie_dire", membre: "tom", geste: "TAB-A-3", passeur: "elodie"},
{type: "envie_dire", membre: "elodie", geste: "ATE-A-3", passeur: "tom"},
{type: "atelier_placer", apprenti: "tom", passeur: "elodie", geste: "TAB-A-3", jour: "2027-01-12"},
{type: "atelier_placer", apprenti: "elodie", passeur: "tom", geste: "ATE-A-3", jour: "2027-01-16"},
{type: "poste_modifier", poste: "debarras", jours: [1, 2, 3, 5], a_partir_du: "2027-01-11"},
{type: "poste_choisir", poste: "plantes", modele: "plantes", titulaire: "tom", jours: [1, 4], doublure_par: "elodie", a_partir_du: "2027-01-11"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tableau (semaine en cours) : table 4/4 (doublure) — 1 sem. tenues ; debarras 3/4 (doublure) [1 relève] — 1 sem. tenues ; tri 2/3 (doublure) — 1 sem. tenues ; à partir de lundi : plantes

### P13 — jeudi 7 janvier 2027 · semaine 1 · étape 0

Écran : `livre`.

> Tom écrit de lui-même une ligne au Livre d'or. Ce soir-là, Élodie fait défiler son téléphone au lit jusqu'à 23 h : pas de coche. « Merci maman pour la relève. »

```js
[
{type: "etabli_clore", duree_min: 18},
{type: "merci_ecrire", de: "tom", pour: "elodie", texte: "Merci maman pour la relève."},
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "elodie", pli: "refaire"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : tenue 4/30, matin 2/30 ; pris : 0
- Élodie · plis : appareil 3/30, refaire 2/30 ; pris : 0
- Livre d'or : 1 merci(s) dont 1 à lire · 0 ouvrage(s)
- Établis : tenus 1 · sautés de suite 0

### P14 — vendredi 8 janvier 2027 · semaine 1 · étape 0

Écran : `maison` · « Aller à… » : vendredi.

> Tri descendu, 3 sur 3 ; à 18 h, son père passe et Tom glisse le carnet dans son sac. L'écran annonce son départ et ne lui compte aucun poste du soir.

```js
[
{type: "jour_suivant"},
{type: "pli_cocher", membre: "tom", pli: "matin"},
{type: "poste_tenir", poste: "tri"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
{type: "pli_cocher", membre: "elodie", pli: "refaire"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : tenue 4/30, matin 3/30 ; pris : 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 65 min · relève 10 min
- Élodie · plis : appareil 4/30, refaire 3/30 ; pris : 0
- Tableau (semaine en cours) : table 4/4 (doublure) — 1 sem. tenues ; debarras 3/4 (doublure) [1 relève] — 1 sem. tenues ; tri 3/3 (doublure) — 1 sem. tenues ; à partir de lundi : plantes

### P15 — dimanche 10 janvier 2027 · semaine 1 · étape 0

Écran : `carnet`, vue Tom · « Aller à… » : samedi et dimanche.

> Dimanche, 18 h : un geste vu ailleurs compte pour un premier quart. Bilan de la semaine : 65 minutes tenues sur 75, dix en relève. « Papa a changé la chambre à air de mon vélo. J'ai tout regardé. »

```js
[
{type: "jour_suivant"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
{type: "jour_suivant"},
{type: "quart_vu", membre: "tom", geste: "ATE-C-2", ailleurs: true},
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
]
```

État attendu (complet) :

- Tom · quarts : ◔ 1 · ◑ 3 · ◕ 7 · ● 0
- Tom · gestes en cours : ATE-C-2 ◔, TAB-A-2 ◑, TAB-A-4 ◑ seul 2/3, TAB-C-1 ◑
- Tom · plis : tenue 5/30, matin 3/30 ; pris : 0
- Tom · brevets : 0
- Tom · clés : actives 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 65 min · relève 10 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 64 · ● 0
- Élodie · gestes en cours : —
- Élodie · plis : appareil 6/30, refaire 3/30 ; pris : 0
- Élodie · brevets : 10 (10 porteurs, 0 Passeur)
- Élodie · clés : actives 11
- Élodie · charge : 11 h
- Tableau (semaine en cours) : table 4/4 (doublure) — 1 sem. tenues ; debarras 3/4 (doublure) [1 relève] — 1 sem. tenues ; tri 3/3 (doublure) — 1 sem. tenues ; à partir de lundi : plantes
- Usages : aucun
- Charpente : 0 sur 16
- Livre d'or : 1 merci(s) dont 1 à lire · 0 ouvrage(s)
- Établis : tenus 1 · sautés de suite 0
- Saison : n° 1 · objectif 3 sur 16 · ouvrage o1 · saisons closes : 0

### P16 — samedi 16 janvier 2027 · semaine 2 · étape 0

Écran : `carnet`, vue Élodie.

> Semaine 2, week-end ensemble : dans la cave, c'est Tom qui montre la pompe à sa mère. « Tu visses d'abord, sinon l'air repart. »

```js
[
{type: "saut", date: "2027-01-16", correctif: {
  plis: {
    tom: {tenue: 10, matin: 7, soir: 1},
    elodie: {appareil: 11, refaire: 6},
  },
  gestes: {
    tom: {"TAB-A-3": {q: 2, seuls: 2, avec: ["elodie"]}, "TAB-A-2": {q: 2, seuls: 1}, "ATE-A-1": {q: 2, seuls: 1, avec: ["elodie"]}},
  },
  postes: {
    table: {semaines_tenues: 1},
    debarras: {semaines_tenues: 1, jours: [1, 2, 3, 5]},
    tri: {semaines_tenues: 1},
  },
  semaine: {table: "TTTTT??", debarras: "TTT-T--", tri: "T-T-T--", plantes: "T--T---"},
  etablis: {tenus: 2},
  mercis_lus_le: "2027-01-14",
}},
{type: "quart_vu", membre: "tom", geste: "ATE-A-4", par: "elodie"},
{type: "quart_fait_avec", membre: "tom", geste: "ATE-A-4", avec: "elodie"},
{type: "quart_vu", membre: "elodie", geste: "ATE-A-3", par: "tom"},
{type: "quart_fait_avec", membre: "elodie", geste: "ATE-A-3", avec: "tom"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 6 · ◕ 7 · ● 0
- Tom · gestes en cours : ATE-A-1 ◑ seul 1/3, ATE-A-4 ◑, ATE-C-2 ◔, TAB-A-2 ◑ seul 1/3, TAB-A-3 ◑ seul 2/3, TAB-A-4 ◑ seul 2/3, TAB-C-1 ◑
- Tom · plis : tenue 10/30, matin 7/30, soir 1/30 ; pris : 0
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 90 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 1 · ◕ 64 · ● 0
- Élodie · gestes en cours : ATE-A-3 ◑
- Élodie · plis : appareil 11/30, refaire 6/30 ; pris : 0
- Tableau (semaine en cours) : table 5/7 (doublure) — 2 sem. tenues ; debarras 4/4 (doublure) — 2 sem. tenues ; tri 3/3 (doublure) — 2 sem. tenues ; plantes 2/2 (doublure) — 1 sem. tenues
- Livre d'or : 1 merci(s) dont 0 à lire · 0 ouvrage(s)
- Établis : tenus 2 · sautés de suite 0

### P17 — jeudi 21 janvier 2027 · semaine 3 · étape 0

Écran : `carnet`, vue Tom.

> Semaine 3 : le lave-vaisselle, le grille-pain puis le goûter froid ont atteint leur troisième quart. Le jeudi, Tom appuie sur « je me sens prêt ».

```js
[
{type: "saut", date: "2027-01-21", correctif: {
  plis: {
    tom: {tenue: 14, matin: 10, soir: 5},
    elodie: {appareil: 16, refaire: 9},
  },
  gestes: {
    tom: {"TAB-A-4": {q: 3, montre_par: "elodie"}, "TAB-A-3": {q: 3, montre_par: "elodie"}, "TAB-A-2": {q: 3, montre_par: "jo"}, "ATE-A-1": {q: 3, montre_par: "elodie"}, "TAB-C-1": {q: 2, seuls: 1}},
    elodie: {"TAB-A-4": {q: 4, transmis_a: ["tom"]}, "TAB-A-3": {q: 4, transmis_a: ["tom"]}, "ATE-A-1": {q: 4, transmis_a: ["tom"]}},
    jo: {"TAB-A-2": {q: 4, transmis_a: ["tom"]}},
  },
  postes: {
    table: {semaines_tenues: 2},
    debarras: {semaines_tenues: 2},
    tri: {semaines_tenues: 2},
    plantes: {semaines_tenues: 1},
  },
  semaine: {table: "TTTT---", debarras: "TTT----", tri: "T-T-?--", plantes: "T--T---"},
}},
{type: "etabli_ouvrir", meneur: "elodie"},
{type: "etabli_mercis_lus"},
{type: "brevet_demander", membre: "tom", brevet: "TAB-A", ouvrage: "Le goûter pour Mamie Jo et sa voisine", prevu_le: "2027-01-27", temoin: "jo"},
{type: "etabli_clore", duree_min: 15},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 2 · ◕ 11 · ● 0
- Tom · gestes en cours : ATE-A-4 ◑, ATE-C-2 ◔, TAB-C-1 ◑ seul 1/3
- Tom · plis : tenue 14/30, matin 10/30, soir 5/30 ; pris : 0
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 70 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 1 · ◕ 61 · ● 3
- Élodie · plis : appareil 16/30, refaire 9/30 ; pris : 0
- Tableau (semaine en cours) : table 4/4 (doublure) — 3 sem. tenues ; debarras 3/3 (doublure) — 3 sem. tenues ; tri 2/3 (doublure) — 3 sem. tenues ; plantes 2/2 (doublure) — 2 sem. tenues
- Établis : tenus 3 · sautés de suite 0
- Demande en cours : tom TAB-A (témoin jo, le 2027-01-27)

### P18 — mercredi 27 janvier 2027 · semaine 4 · étape 0

Écran : `carnet`, vue Tom.

> Chef-d'œuvre chez Mamie Jo : tartines, salade de fruits, table mise, cuisine rangée, pendant qu'elle fait ses mots croisés à côté. Dans le carnet, de son écriture penchée : « Acquis. J'ai vu que tu as lavé le couteau avant de le ranger. »

```js
[
{type: "saut", date: "2027-01-27", correctif: {
  plis: {
    tom: {tenue: 18, matin: 12, soir: 8},
    elodie: {appareil: 22, refaire: 11},
  },
  gestes: {
    tom: {"TAB-C-1": {q: 2, seuls: 2}},
  },
  postes: {
    table: {semaines_tenues: 3},
    debarras: {semaines_tenues: 3},
    tri: {semaines_tenues: 3},
    plantes: {semaines_tenues: 2},
  },
  semaine: {table: "TT?????", debarras: "TT?-?--", tri: "T-?-?--", plantes: "T--?---"},
  etablis: {tenus: 3},
}},
{type: "brevet_attester", membre: "tom", brevet: "TAB-A", issue: "acquis", phrase: "J'ai vu que tu as lavé le couteau avant de le ranger."},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · gestes en cours : ATE-A-4 ◑, ATE-C-2 ◔, TAB-C-1 ◑ seul 2/3
- Tom · plis : tenue 18/30, matin 12/30, soir 8/30 ; pris : 0
- Tom · brevets : 1 : TAB-A
- Tom · clés : actives 0 · à remettre : gouter
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 40 min · relève 0 min
- Élodie · plis : appareil 22/30, refaire 11/30 ; pris : 0
- Élodie · charge : 9 h 45
- Tableau (semaine en cours) : table 2/7 — 3 sem. tenues ; debarras 2/4 — 4 sem. tenues ; tri 1/3 (doublure) — 3 sem. tenues ; plantes 1/2 (doublure) — 3 sem. tenues
- Charpente : 1 sur 16 (TAB-A)
- Demande en cours : aucune

### P19 — jeudi 28 janvier 2027 · semaine 4 · étape 0

Écran : `trousseau`, vue Tom · « Aller à… » : mois 1.

> Le jeudi, à l'Établi, Élodie accroche une clé verte dans l'entrée. La Table Apprenti tient sur deux épaules : 1 sur 16. « Qui t'a montré ? — Mamie. Et toi un peu. »

```js
[
{type: "poste_tenir", poste: "tri"},
{type: "poste_tenir", poste: "table"},
{type: "poste_tenir", poste: "debarras"},
{type: "pli_cocher", membre: "tom", pli: "tenue"},
{type: "pli_cocher", membre: "tom", pli: "soir"},
{type: "pli_cocher", membre: "elodie", pli: "appareil"},
{type: "pli_cocher", membre: "elodie", pli: "refaire"},
{type: "jour_suivant"},
{type: "pli_cocher", membre: "tom", pli: "matin"},
{type: "poste_tenir", poste: "plantes"},
{type: "poste_tenir", poste: "table"},
{type: "etabli_ouvrir", meneur: "tom"},
{type: "etabli_mercis_lus"},
{type: "brevet_remettre", membre: "tom", brevet: "TAB-A", montre_par: ["jo", "elodie"], annonce: true},
{type: "etabli_clore", duree_min: 15},
]
```

État attendu (complet) :

- Tom · quarts : ◔ 1 · ◑ 2 · ◕ 11 · ● 0
- Tom · gestes en cours : ATE-A-4 ◑, ATE-C-2 ◔, TAB-C-1 ◑ seul 2/3
- Tom · plis : tenue 19/30, matin 13/30, soir 9/30 ; pris : 0
- Tom · brevets : 1 : TAB-A
- Tom · clés : actives 1 (gouter)
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 70 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 1 · ◕ 61 · ● 3
- Élodie · gestes en cours : ATE-A-3 ◑
- Élodie · plis : appareil 23/30, refaire 12/30 ; pris : 0
- Élodie · brevets : 10 (10 porteurs, 0 Passeur)
- Élodie · clés : actives 11
- Élodie · charge : 9 h 45
- Tableau (semaine en cours) : table 4/7 — 4 sem. tenues ; debarras 3/4 — 4 sem. tenues ; tri 2/3 (doublure) — 4 sem. tenues ; plantes 2/2 (doublure) — 3 sem. tenues
- Usages : aucun
- Charpente : 1 sur 16 (TAB-A)
- Livre d'or : 1 merci(s) dont 0 à lire · 0 ouvrage(s)
- Établis : tenus 4 · sautés de suite 0
- Saison : n° 1 · objectif 3 sur 16 · ouvrage o1 · saisons closes : 0

### P20 — dimanche 14 février 2027 · semaine 6 · étape 1

Écran : `carnet`, vue Élodie.

> Semaine 6 : le pli du téléphone est pris et a quitté l'écran, Tom a son brevet d'Apprenti de l'Atelier. Élodie est Passeuse de la Table, depuis qu'il a posé son quatrième quart sur les pâtes et l'omelette. « Merci pour mon vélo : il roule. »

```js
[
{type: "saut", date: "2027-02-14", correctif: {
  plis: {
    tom: {tenue: "2027-02-10", matin: 21, soir: 22, minuteur: 2},
    elodie: {appareil: "2027-02-03", refaire: 17, minuteur: 8},
  },
  gestes: {
    tom: {"TAB-C-1": {q: 3, montre_par: "elodie"}, "TAB-C-2": {q: 3, avec: ["elodie"], montre_par: "elodie"}, "ATE-A-4": {q: 3, montre_par: "elodie"}, "LOG-A-2": {q: 2, seuls: 2, avec: ["elodie"]}},
    elodie: {"TAB-C-1": {q: 4, transmis_a: ["tom"]}, "TAB-C-2": {q: 4, transmis_a: ["tom"]}, "ATE-A-4": {q: 4, transmis_a: ["tom"]}, "ATE-A-3": {q: 3}},
  },
  brevets: [
    {membre: "tom", brevet: "ATE-A", acquis_le: "2027-02-13", temoin: "elodie", phrase: "J'ai vu que tu as resserré le frein avant de regonfler.", ouvrage: "Les deux vélos remis en état pour la balade"},
    {membre: "elodie", brevet: "TAB-P", voie: "transmission", acquis_le: "2027-02-11", remis_le: "2027-02-11", temoin: "tom", phrase: "J'ai vu que tu as gardé les mains dans le dos."},
  ],
  remises: [["elodie", "four", "2027-02-11"]],
  postes: {
    table: {semaines_tenues: 5},
    debarras: {semaines_tenues: 5},
    tri: {semaines_tenues: 5},
    plantes: {semaines_tenues: 4},
  },
  semaine: {table: "TTTTTTT", debarras: "TTT-T--", tri: "T-T-T--", plantes: "T--T---"},
  etablis: {tenus: 6},
}},
{type: "quart_transmis", apprenti: "elodie", passeur: "tom", geste: "ATE-A-3"},
{type: "merci_ecrire", de: "elodie", pour: "tom", texte: "Merci pour mon vélo : il roule."},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 1 · ◕ 14 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔, LOG-A-2 ◑ seul 2/3
- Tom · plis : matin 21/30, soir 22/30, minuteur 2/30 ; pris : 1
- Tom · brevets : 2 : TAB-A, ATE-A
- Tom · clés : actives 1 (gouter) · à remettre : caisse
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 100 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 60 · ● 6
- Élodie · gestes en cours : —
- Élodie · plis : refaire 17/30, minuteur 8/30 ; pris : 1
- Élodie · brevets : 11 (10 porteurs, 1 Passeur)
- Élodie · clés : actives 12
- Élodie · charge : 9 h 35
- Tableau (semaine en cours) : table 7/7 — 6 sem. tenues ; debarras 4/4 — 6 sem. tenues ; tri 3/3 (doublure) — 6 sem. tenues ; plantes 2/2 — 5 sem. tenues
- Livre d'or : 2 merci(s) dont 1 à lire · 0 ouvrage(s)
- Établis : tenus 6 · sautés de suite 0

### P21 — mercredi 24 février 2027 · semaine 8 · étape 1

Écran : `carnet`, vue Élodie.

> Semaine 8, chef-d'œuvre d'Élodie à l'Atelier, Tom témoin ; elle revisse le bouchon et recommence aussitôt. « Pas encore. Il manque le bouchon de la valve. » Puis : « Acquis. J'ai vu que tu as vérifié avec le pouce. »

```js
[
{type: "saut", date: "2027-02-24", correctif: {
  plis: {
    tom: {matin: 26, soir: 29, minuteur: 10},
    elodie: {refaire: 19, minuteur: 15},
  },
  gestes: {
    tom: {"TAB-C-3": {q: 2, seuls: 1, avec: ["elodie"]}, "LOG-A-2": {q: 3, montre_par: "elodie"}},
    elodie: {"LOG-A-2": {q: 4, transmis_a: ["tom"]}},
  },
  remis: [["tom", "ATE-A", "2027-02-18", ["elodie"]]],
  remises: [["tom", "caisse", "2027-02-18"]],
  demandes: [
    {membre: "elodie", brevet: "ATE-A", ouvrage: "Mon vélo remis en état de rouler", prevu_le: "2027-02-24", temoin: "tom"},
  ],
  postes: {
    table: {semaines_tenues: 7},
    debarras: {semaines_tenues: 7},
    tri: {semaines_tenues: 7},
    plantes: {semaines_tenues: 6},
  },
  semaine: {table: "TTT????", debarras: "TTT-?--", tri: "T-T-?--", plantes: "T--?---"},
  etablis: {tenus: 7},
  mercis_lus_le: "2027-02-18",
}},
{type: "brevet_attester", membre: "elodie", brevet: "ATE-A", issue: "pas_encore", manque: "le bouchon de la valve"},
{type: "brevet_demander", membre: "elodie", brevet: "ATE-A", ouvrage: "Mon vélo remis en état de rouler", prevu_le: "2027-02-24", temoin: "tom"},
{type: "brevet_attester", membre: "elodie", brevet: "ATE-A", issue: "acquis", phrase: "J'ai vu que tu as vérifié avec le pouce."},
{type: "pli_cocher", membre: "tom", pli: "soir"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 1 · ◕ 16 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔, TAB-C-3 ◑ seul 1/3
- Tom · plis : matin 26/30, minuteur 10/30 ; pris : 2
- Tom · clés : actives 2 (gouter, caisse)
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 60 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 59 · ● 7
- Élodie · plis : refaire 19/30, minuteur 15/30 ; pris : 1
- Élodie · brevets : 12 (11 porteurs, 1 Passeur)
- Élodie · clés : actives 12 · à remettre : caisse
- Tableau (semaine en cours) : table 3/7 — 7 sem. tenues ; debarras 3/4 — 8 sem. tenues ; tri 2/3 (doublure) — 8 sem. tenues ; plantes 1/2 — 7 sem. tenues
- Charpente : 2 sur 16 (TAB-A, ATE-A)
- Livre d'or : 2 merci(s) dont 0 à lire · 0 ouvrage(s)
- Établis : tenus 7 · sautés de suite 0

### P22 — jeudi 25 février 2027 · semaine 8 · étape 1

Écran : `maison`.

> À l'Établi, l'Atelier Apprenti tient sur deux épaules : 2 sur 16. Les trois premiers postes, tenus huit semaines, deviennent des usages et quittent la feuille du frigo.

```js
[
{type: "jour_suivant"},
{type: "pli_cocher", membre: "tom", pli: "matin"},
{type: "poste_tenir", poste: "plantes"},
{type: "poste_tenir", poste: "table"},
{type: "etabli_ouvrir", meneur: "tom"},
{type: "etabli_mercis_lus"},
{type: "brevet_remettre", membre: "elodie", brevet: "ATE-A", montre_par: ["tom"], annonce: true},
{type: "usage_constater", poste: "table"},
{type: "usage_constater", poste: "debarras"},
{type: "usage_constater", poste: "tri"},
{type: "pli_choisir", membre: "tom", modele: "appareil"},
{type: "etabli_clore", duree_min: 17},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : matin 27/30, minuteur 10/30, appareil 0/30 ; pris : 2
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 10 min · relève 0 min
- Élodie · clés : actives 13
- Tableau (semaine en cours) : plantes 2/2 — 7 sem. tenues
- Usages : table, debarras, tri (doublure)
- Établis : tenus 8 · sautés de suite 0

### P23 — jeudi 11 mars 2027 · semaine 10 · étape 1

Écran : `maison`.

> Semaines 9 et 10 : bilans au cabinet, deux Établis annulés, Élodie refait tout elle-même et plus aucune plaque ne rappelle la table. L'app n'a rien envoyé : aucune notification n'existe. « De toute façon tu préfères le faire toi. Ça va plus vite. »

```js
[
{type: "saut", date: "2027-03-11", correctif: {
  plis: {
    tom: {matin: 28, minuteur: 15, appareil: 7},
    elodie: {minuteur: 19},
  },
  gestes: {
    tom: {"TAB-C-3": {q: 2, seuls: 2}, "TAB-C-4": {q: 2, seuls: 1, avec: ["elodie"]}},
  },
  postes: {
    plantes: {semaines_tenues: 8},
  },
  semaine: {plantes: "T--A---"},
  etablis: {tenus: 8, sautes: 2},
}},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 2 · ◕ 16 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔, TAB-C-3 ◑ seul 2/3, TAB-C-4 ◑ seul 1/3
- Tom · plis : matin 28/30, minuteur 15/30, appareil 7/30 ; pris : 2
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 5 min · relève 0 min
- Élodie · plis : refaire 19/30, minuteur 19/30 ; pris : 1
- Tableau (semaine en cours) : plantes 1/2 [1 en attente] — 9 sem. tenues
- Établis : tenus 8 · sautés de suite 2

### P24 — jeudi 18 mars 2027 · semaine 11 · étape 1

Écran : `etabli`, temps 4, en mode reprise.

> Le jeudi de la semaine 11, l'écran propose seulement « Reprendre où on en était ». Les trois usages reviennent au tableau pour quatre semaines. « J'ai repris tes postes sans passer par l'Établi. C'est moi qui n'ai pas tenu. »

```js
[
{type: "saut", date: "2027-03-18", correctif: {
  plis: {
    tom: {matin: 29, minuteur: 17, appareil: 11},
    elodie: {minuteur: 21},
  },
  gestes: {
    tom: {"TAB-C-3": {q: 3, montre_par: "elodie"}},
    elodie: {"TAB-C-3": {q: 4, transmis_a: ["tom"]}},
  },
  postes: {
    plantes: {semaines_tenues: 9},
  },
  semaine: {plantes: "T--T---"},
}},
{type: "etabli_ouvrir", meneur: "elodie"},
{type: "etabli_mercis_lus"},
{type: "adulte_pas_tenu", membre: "elodie", texte: "J'ai repris tes postes sans passer par l'Établi. C'est moi qui n'ai pas tenu."},
{type: "usage_remettre", poste: "table", semaines: 4, a_partir_du: "2027-03-22"},
{type: "usage_remettre", poste: "debarras", semaines: 4, a_partir_du: "2027-03-22"},
{type: "usage_remettre", poste: "tri", semaines: 4, a_partir_du: "2027-03-22"},
{type: "usage_constater", poste: "plantes"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 1 · ◕ 17 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔, TAB-C-4 ◑ seul 1/3
- Tom · plis : matin 29/30, minuteur 17/30, appareil 11/30 ; pris : 2
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 0 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 58 · ● 8
- Élodie · plis : refaire 19/30, minuteur 21/30 ; pris : 1
- Tableau (semaine en cours) : vide ; à partir de lundi : table, debarras, tri
- Usages : plantes
- Établis : tenus 8 · sautés de suite 2 · ouvert en reprise

### P25 — dimanche 28 mars 2027 · semaine 12 · étape 1

Écran : `livre`.

> Dimanche, l'ouvrage commun : Mamie Jo vient déjeuner et, pour une fois, n'apporte rien. Tom a fait l'entrée et la table, Élodie le plat.

```js
[
{type: "etabli_clore", duree_min: 14},
{type: "saut", date: "2027-03-28", correctif: {
  plis: {
    tom: {matin: "2027-03-22", minuteur: 24, appareil: 19, linge: 3},
    elodie: {refaire: 24, minuteur: 26},
  },
  gestes: {
    tom: {"TAB-C-4": {q: 2, seuls: 2}},
  },
  semaine: {table: "TTTTTT?", debarras: "TTT-T--", tri: "T-T-T--"},
  etablis: {tenus: 10},
}},
{type: "quart_fait_seul", membre: "tom", geste: "TAB-C-4"},
{type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-C-4"},
{type: "ouvrage_realiser", titre: "Le déjeuner pour Mamie Jo", texte: "Mamie Jo est venue déjeuner et n'a rien apporté.", parts: {tom: "l'entrée et la table", elodie: "le plat"}},
{type: "brevet_demander", membre: "tom", brevet: "TAB-C", ouvrage: "Omelette aux pommes de terre, carottes râpées, yaourts", prevu_le: "2027-03-30", temoin: "elodie"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 0 · ◕ 19 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔
- Tom · plis : minuteur 24/30, appareil 19/30, linge 3/30 ; pris : 3
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 85 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 57 · ● 9
- Élodie · plis : refaire 24/30, minuteur 26/30 ; pris : 1
- Tableau (semaine en cours) : table 6/7 — 9 sem. tenues ; debarras 4/4 — 9 sem. tenues ; tri 3/3 (doublure) — 9 sem. tenues
- Livre d'or : 2 merci(s) dont 0 à lire · 1 ouvrage(s)
- Établis : tenus 10 · sautés de suite 0
- Saison : n° 1 · objectif 3 sur 16 · ouvrage o1 (réalisé) · saisons closes : 0
- Demande en cours : tom TAB-C (témoin elodie, le 2027-03-30)

### P26 — mardi 30 mars 2027 · semaine 13 · étape 1

Écran : `carnet`, vue Tom.

> Mardi, chef-d'œuvre de Compagnon : omelette aux pommes de terre, carottes râpées, yaourts, et c'est lui qui parle le premier. La Charpente passe à 3 sur 16. « La prochaine fois je coupe plus petit. — Acquis. J'ai vu que tu as baissé le feu quand l'huile a fumé. »

```js
[
{type: "saut", date: "2027-03-30", correctif: {
  plis: {
    tom: {minuteur: 27, appareil: 21, linge: 5},
    elodie: {refaire: 25, minuteur: 28},
  },
  postes: {
    table: {semaines_tenues: 9, retour_compte: 1},
    debarras: {semaines_tenues: 9, retour_compte: 1},
    tri: {semaines_tenues: 9, retour_compte: 1},
  },
  semaine: {table: "T???---", debarras: "T??----", tri: "T-?-?--"},
}},
{type: "poste_tenir", poste: "table"},
{type: "brevet_attester", membre: "tom", brevet: "TAB-C", issue: "acquis", phrase: "J'ai vu que tu as baissé le feu quand l'huile a fumé."},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : minuteur 27/30, appareil 21/30, linge 5/30 ; pris : 3
- Tom · brevets : 3 : TAB-A, ATE-A, TAB-C
- Tom · clés : actives 2 (gouter, caisse) · à remettre : feux
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 25 min · relève 0 min
- Élodie · plis : refaire 25/30, minuteur 28/30 ; pris : 1
- Tableau (semaine en cours) : table 2/4 — 10 sem. tenues ; debarras 1/3 — 9 sem. tenues ; tri 1/3 (doublure) — 9 sem. tenues
- Charpente : 3 sur 16 (TAB-A, TAB-C, ATE-A)
- Demande en cours : aucune

### P27 — jeudi 1er avril 2027 · semaine 13 · étape 1

Écran : `trousseau`, vue Tom · « Aller à… » : mois 3.

> La clé des feux est rouge, et le dîner du mardi est désormais à lui, en échange du débarras. L'objectif de la saison est atteint, tout juste.

```js
[
{type: "saut", date: "2027-04-01", correctif: {
  plis: {
    tom: {minuteur: 28, appareil: 23, linge: 7},
    elodie: {refaire: 26, minuteur: 29},
  },
  semaine: {table: "TTTT---", debarras: "TTT----", tri: "T-T-?--"},
}},
{type: "etabli_ouvrir", meneur: "elodie"},
{type: "etabli_mercis_lus"},
{type: "brevet_remettre", membre: "tom", brevet: "TAB-C", montre_par: ["elodie"], annonce: true},
{type: "poste_laisser", poste: "debarras", a_partir_du: "2027-04-05"},
{type: "poste_choisir", poste: "diner", modele: "diner", titulaire: "tom", jours: [2], a_partir_du: "2027-04-05"},
{type: "saison_clore", ouvrage: "o3"},
{type: "etabli_clore", duree_min: 17},
]
```

État attendu (complet) :

- Tom · quarts : ◔ 1 · ◑ 0 · ◕ 19 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔
- Tom · plis : minuteur 28/30, appareil 23/30, linge 7/30 ; pris : 3
- Tom · brevets : 3 : TAB-A, ATE-A, TAB-C
- Tom · clés : actives 3 (gouter, feux, caisse)
- Tom · semaine : 5 jours de présence · charge 75 min · pris 75 min (plafond 112) · tenu au tableau 60 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 0 · ◕ 57 · ● 9
- Élodie · gestes en cours : —
- Élodie · plis : refaire 26/30, minuteur 29/30 ; pris : 1
- Élodie · brevets : 12 (11 porteurs, 1 Passeur)
- Élodie · clés : actives 13
- Élodie · charge : 9 h 35
- Tableau (semaine en cours) : table 4/4 — 10 sem. tenues ; debarras 3/3 — 10 sem. tenues ; tri 2/3 (doublure) — 10 sem. tenues ; à partir de lundi : diner
- Usages : plantes
- Charpente : 3 sur 16 (TAB-A, TAB-C, ATE-A)
- Livre d'or : 2 merci(s) dont 0 à lire · 1 ouvrage(s)
- Établis : tenus 11 · sautés de suite 0
- Saison : n° 2 · objectif 6 sur 16 · ouvrage o3 · saisons closes : 1

### P28 — mercredi 21 avril 2027 · semaine 16 · étape 2

Écran : `trousseau`, vue Élodie.

> Mois 4 : Élodie oublie une poêle sur le feu pendant un appel, et Tom éteint. « Clé des feux en reprise, maman. C'est la règle. »

```js
[
{type: "saut", date: "2027-04-21", correctif: {
  plis: {
    tom: {minuteur: "2027-04-05", appareil: "2027-04-09", linge: 22, devoirs: 7},
    elodie: {refaire: "2027-04-13", minuteur: "2027-04-02"},
  },
  gestes: {
    tom: {"LOG-A-1": {q: 3}, "LOG-A-3": {q: 3, montre_par: "elodie"}, "LOG-A-4": {q: 2, seuls: 2, avec: ["elodie"]}},
    elodie: {"LOG-A-3": {q: 4, transmis_a: ["tom"]}, "ECR-A-4": {q: 2, seuls: 1}},
  },
  brevets: [
    {membre: "tom", brevet: "CAP-A", acquis_le: "2027-04-16", temoin: "elodie", phrase: "J'ai vu que tu as regardé l'heure avant moi, tous les matins.", ouvrage: "Une semaine d'école sans aucun rappel"},
  ],
  postes: {
    table: {statut: "usage", usage_le: "2027-04-15", semaines_tenues: 12, retour_apres: null},
    tri: {statut: "usage", usage_le: "2027-04-15", semaines_tenues: 12, retour_apres: null},
    debarras: {statut: "laisse"},
    diner: {semaines_tenues: 2},
  },
  semaine: {diner: "-T-----"},
  etablis: {tenus: 13},
}},
{type: "incident_securite", membre: "elodie", cle: "feux", constate_par: "tom", fait: "Une poêle oubliée sur le feu pendant un appel."},
{type: "merci_ecrire", de: "elodie", pour: "tom", texte: "Merci d'avoir éteint sous la poêle."},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 1 · ◕ 24 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔, LOG-A-4 ◑ seul 2/3
- Tom · plis : linge 22/30, devoirs 7/30 ; pris : 5
- Tom · brevets : 4 : TAB-A, ATE-A, TAB-C, CAP-A
- Tom · clés : actives 3 (gouter, feux, caisse) · à remettre : matin
- Tom · semaine : 7 jours de présence · charge 105 min · pris 100 min (plafond 157) · tenu au tableau 40 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 1 · ◕ 58 · ● 10
- Élodie · gestes en cours : ECR-A-4 ◑ seul 1/3
- Élodie · plis : aucun en cours ; pris : 3
- Élodie · clés : actives 12 · en reprise : feux
- Tableau (semaine en cours) : diner 1/1 — 3 sem. tenues
- Usages : table, tri (doublure), plantes
- Charpente : 4 sur 16 (TAB-A, TAB-C, ATE-A, CAP-A)
- Livre d'or : 3 merci(s) dont 1 à lire · 1 ouvrage(s)
- Établis : tenus 13 · sautés de suite 0

### P29 — jeudi 22 avril 2027 · semaine 16 · étape 2

Écran : `trousseau`, vue Élodie.

> Le lendemain, elle cuisine « avec » lui et la clé revient. À l'Établi, Tom reçoit la clé du matin : plus aucun rappel d'adulte.

```js
[
{type: "pli_cocher", membre: "tom", pli: "linge"},
{type: "jour_suivant"},
{type: "reprise_faire", membre: "elodie", cle: "feux", avec: "tom"},
{type: "etabli_ouvrir", meneur: "tom"},
{type: "etabli_mercis_lus"},
{type: "brevet_remettre", membre: "tom", brevet: "CAP-A", montre_par: ["elodie"], annonce: true},
{type: "etabli_clore", duree_min: 15},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · plis : linge 23/30, devoirs 7/30 ; pris : 5
- Tom · clés : actives 4 (gouter, feux, caisse, matin)
- Élodie · clés : actives 13
- Livre d'or : 3 merci(s) dont 0 à lire · 1 ouvrage(s)
- Établis : tenus 14 · sautés de suite 0

### P30 — jeudi 20 mai 2027 · semaine 20 · étape 2

Écran : `trousseau`, vue Tom.

> Mois 5 : plan de travail collant trois fois en quatorze jours, la clé du goûter passe en reprise. La reprise est faite le soir même, en quatre minutes, en boudant. « T'avais dit que ça se perdait pas ! — Le brevet reste. La clé demande une reprise : une fois avec moi. »

```js
[
{type: "saut", date: "2027-05-20", correctif: {
  plis: {
    tom: {linge: "2027-04-30", devoirs: 22},
  },
  gestes: {
    elodie: {"ENT-A-1": {q: 2, recits: 2}, "ENT-A-2": {q: 2, recits: 1}},
  },
  brevets: [
    {membre: "tom", brevet: "LOG-A", acquis_le: "2027-04-24", remis_le: "2027-04-29", temoin: "elodie", phrase: "J'ai vu que tu as secoué le tapis par la fenêtre.", ouvrage: "Le séjour prêt à recevoir Mamie Jo", montre_par: ["elodie"]},
    {membre: "elodie", brevet: "ECR-A", acquis_le: "2027-05-05", remis_le: "2027-05-06", temoin: "jo", phrase: "J'ai vu que ton téléphone est resté dans l'entrée tout l'après-midi.", ouvrage: "Deux semaines, téléphone hors de la table et de la chambre"},
    {membre: "tom", brevet: "ECR-A", acquis_le: "2027-05-19", temoin: "elodie", phrase: "J'ai vu que l'appareil était sur son socle avant que je lève les yeux.", ouvrage: "Deux semaines sans qu'un adulte regarde l'heure"},
  ],
  remises: [["tom", "chambre", "2027-04-29"], ["elodie", "minuteur", "2027-05-06"]],
  oublis: [["tom", "gouter", "2027-05-07"], ["tom", "gouter", "2027-05-12"], ["tom", "gouter", "2027-05-18"]],
  postes: {
    plantes: {statut: "laisse", laisse_le: "2027-04-29"},
    aspirateur: {modele: "aspirateur", jours: [3], doublure_par: "elodie", depuis: "2027-05-03", semaines_tenues: 1},
    diner: {semaines_tenues: 6},
  },
  semaine: {diner: "-T-----", aspirateur: "--T----"},
  etablis: {tenus: 17},
  mercis_lus_le: "2027-05-13",
}},
{type: "etabli_ouvrir", meneur: "tom"},
{type: "etabli_mercis_lus"},
{type: "cle_reprise_constater", membre: "tom", cle: "gouter"},
{type: "brevet_remettre", membre: "tom", brevet: "ECR-A", montre_par: ["elodie"], annonce: true},
{type: "etabli_clore", duree_min: 16},
{type: "reprise_faire", membre: "tom", cle: "gouter", avec: "elodie"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 1 · ◑ 0 · ◕ 26 · ● 1
- Tom · gestes en cours : ATE-C-2 ◔
- Tom · plis : devoirs 22/30 ; pris : 6
- Tom · brevets : 6 : TAB-A, ATE-A, TAB-C, CAP-A, LOG-A, ECR-A
- Tom · clés : actives 6 (gouter, feux, chambre, caisse, matin, minuteur)
- Tom · semaine : 7 jours de présence · charge 105 min · pris 105 min (plafond 157) · tenu au tableau 55 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 2 · ◕ 59 · ● 10
- Élodie · gestes en cours : ENT-A-1 ◑, ENT-A-2 ◑
- Élodie · brevets : 13 (12 porteurs, 1 Passeur)
- Élodie · clés : actives 14
- Élodie · charge : 9 h 30
- Tableau (semaine en cours) : diner 1/1 — 7 sem. tenues ; aspirateur 1/1 (doublure) — 2 sem. tenues
- Usages : table, tri
- Charpente : 6 sur 16 (TAB-A, TAB-C, LOG-A, ATE-A, CAP-A, ECR-A)
- Établis : tenus 18 · sautés de suite 0

### P31 — jeudi 1er juillet 2027 · semaine 26 · étape 2

Écran : `maison` · « Aller à… » : mois 6.

> Mois 6 : Tom détient sept brevets, sept tiennent sur deux épaules, et il reste deux plaques sur le frigo. La charge d'Élodie est passée de 11 h à 9 h 30 : le gain de temps est mince, mais elle n'est plus seule à savoir.

```js
[
{type: "saut", date: "2027-07-01", correctif: {
  plis: {
    tom: {devoirs: "2027-06-03"},
  },
  brevets: [
    {membre: "tom", brevet: "LIN-A", acquis_le: "2027-06-09", remis_le: "2027-06-10", temoin: "elodie", phrase: "J'ai vu que tu as plié les serviettes en trois, comme elles tiennent dans le placard.", ouvrage: "Une lessive pliée et rangée, la sienne et celle de sa mère", montre_par: ["elodie"]},
    {membre: "elodie", brevet: "ENT-A", acquis_le: "2027-06-17", remis_le: "2027-06-17", temoin: "tom", phrase: "J'ai vu que tu as dit « je suis fatiguée » au lieu de crier.", ouvrage: "Récits confirmés par Tom"},
  ],
  remises: [["tom", "penderie", "2027-06-10"], ["elodie", "pause", "2027-06-17"]],
  gestes: {
    tom: {"LIN-C-2": {q: 2, seuls: 1, avec: ["elodie"]}, "LOG-C-1": {q: 2, seuls: 2, avec: ["elodie"]}, "CAP-C-2": {q: 2, seuls: 0, avec: ["elodie"]}, "TAB-P-1": {q: 2, seuls: 0, avec: ["elodie"]}, "ATE-C-2": {q: 2, seuls: 0, ailleurs: true}, "SOI-A-2": {q: 3}},
    elodie: {"ATE-C-2": {q: 1, vu_par: "tom"}},
  },
  postes: {
    diner: {statut: "usage", usage_le: "2027-05-27", semaines_tenues: 8},
    aspirateur: {semaines_tenues: 6},
    machine: {modele: "machine", jours: [6], doublure_par: "elodie", depuis: "2027-06-14", semaines_tenues: 1},
  },
  semaine: {aspirateur: "--T----", machine: "-----?-"},
  etablis: {tenus: 23},
  mercis_lus_le: "2027-06-24",
  livre: [
    {genre: "ouvrage", date: "2027-06-20", titre: "Le week-end à vélo", texte: "Deux jours, quarante kilomètres, une crevaison réparée au bord du canal.", parts: {tom: "les vélos et les sacoches", elodie: "l'itinéraire et les repas"}, lu_le: "2027-06-20"},
  ],
  saison: {n: 2, debut: "2027-04-05", fin: "2027-07-04", depart: 3, objectif: 6, ouvrage: "o3", realise: "2027-06-20"},
}},
{type: "etabli_ouvrir", meneur: "elodie"},
{type: "etabli_mercis_lus"},
{type: "saison_clore", ouvrage: "o10"},
{type: "etabli_clore", duree_min: 15},
]
```

État attendu (complet) :

- Tom · quarts : ◔ 0 · ◑ 5 · ◕ 30 · ● 1
- Tom · gestes en cours : ATE-C-2 ◑, CAP-C-2 ◑, LIN-C-2 ◑ seul 1/3, LOG-C-1 ◑ seul 2/3, TAB-P-1 ◑
- Tom · plis : aucun en cours ; pris : 7
- Tom · brevets : 7 : TAB-A, ATE-A, TAB-C, CAP-A, LOG-A, ECR-A, LIN-A
- Tom · clés : actives 7 (gouter, feux, penderie, chambre, caisse, matin, minuteur)
- Tom · semaine : 7 jours de présence · charge 105 min · pris 115 min (plafond 157) · tenu au tableau 15 min · relève 0 min
- Élodie · quarts : ◔ 1 · ◑ 0 · ◕ 63 · ● 10
- Élodie · gestes en cours : ATE-C-2 ◔
- Élodie · plis : aucun en cours ; pris : 3
- Élodie · brevets : 14 (13 porteurs, 1 Passeur)
- Élodie · clés : actives 15
- Élodie · charge : 9 h 30
- Tableau (semaine en cours) : aspirateur 1/1 (doublure) — 7 sem. tenues ; machine 0/1 (doublure) — 1 sem. tenues
- Usages : table, tri, diner
- Charpente : 7 sur 16 (TAB-A, TAB-C, LIN-A, LOG-A, ATE-A, CAP-A, ECR-A)
- Livre d'or : 3 merci(s) dont 0 à lire · 2 ouvrage(s)
- Établis : tenus 24 · sautés de suite 0
- Saison : n° 3 · objectif 10 sur 16 · ouvrage o10 · saisons closes : 2

### P32 — lundi 20 septembre 2027 · semaine 38 · étape 3

Écran : `trousseau`, vue Tom.

> Mois 9, veille de ses dix ans : Tom détient le Cap Compagnon depuis un mois et la clé du pain attend. « Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. »

```js
[
{type: "saut", date: "2027-09-20", correctif: {
  brevets: [
    {membre: "tom", brevet: "SOI-A", acquis_le: "2027-07-29", remis_le: "2027-07-29", temoin: "elodie", phrase: "J'ai vu que tu m'as demandé : de l'aide, un câlin, ou qu'on te laisse ?", ouvrage: "Trois récits confirmés"},
    {membre: "tom", brevet: "CAP-C", acquis_le: "2027-08-24", remis_le: "2027-08-26", temoin: "elodie", phrase: "J'ai vu que ton sac était prêt la veille, liste cochée.", ouvrage: "Une semaine de centre aéré organisée seul", montre_par: ["elodie"]},
    {membre: "elodie", brevet: "CAP-P", voie: "transmission", acquis_le: "2027-08-26", remis_le: "2027-08-26", temoin: "tom", phrase: "J'ai vu que tu m'as laissé me tromper d'heure, une fois."},
  ],
  remises: [["tom", "bains", "2027-07-29"], ["tom", "agenda", "2027-08-26"], ["elodie", "porte", "2027-08-26"]],
  gestes: {
    tom: {"CAP-C-2": {q: 3, montre_par: "elodie"}, "CAP-C-3": {q: 3, avec: ["elodie"], montre_par: "elodie"}},
    elodie: {"CAP-C-2": {q: 4, transmis_a: ["tom"]}, "CAP-C-3": {q: 4, transmis_a: ["tom"]}},
  },
  postes: {
    aspirateur: {statut: "usage", usage_le: "2027-07-08", semaines_tenues: 8},
    machine: {semaines_tenues: 6},
  },
  semaine: {machine: "-----?-"},
  etablis: {tenus: 29},
  mercis_lus_le: "2027-09-09",
  livre: [
    {genre: "ouvrage", date: "2027-08-14", titre: "Le départ en vacances", texte: "Sacs faits la veille, listes cochées, maison laissée propre.", parts: {tom: "son sac, les plantes confiées à la voisine", elodie: "les papiers, le frigo"}, lu_le: "2027-08-14"},
  ],
  saison: {n: 3, debut: "2027-07-05", fin: "2027-10-03", depart: 7, objectif: 10, ouvrage: "o10", realise: "2027-08-14"},
}},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · quarts : ◔ 0 · ◑ 4 · ◕ 35 · ● 1
- Tom · gestes en cours : ATE-C-2 ◑, LIN-C-2 ◑ seul 1/3, LOG-C-1 ◑ seul 2/3, TAB-P-1 ◑
- Tom · brevets : 9 : TAB-A, ATE-A, TAB-C, CAP-A, LOG-A, ECR-A, LIN-A, SOI-A, CAP-C
- Tom · clés : actives 9 (gouter, feux, penderie, chambre, caisse, matin, agenda, bains, minuteur) · attend l'âge : pain
- Tom · semaine : 7 jours de présence · charge 105 min · pris 115 min (plafond 157) · tenu au tableau 0 min · relève 0 min
- Élodie · quarts : ◔ 1 · ◑ 0 · ◕ 61 · ● 12
- Élodie · brevets : 15 (13 porteurs, 2 Passeur)
- Élodie · clés : actives 16
- Tableau (semaine en cours) : machine 0/1 (doublure) — 6 sem. tenues
- Usages : table, tri, diner, aspirateur (doublure)
- Charpente : 9 sur 16 (TAB-A, TAB-C, LIN-A, LOG-A, ATE-A, CAP-A, CAP-C, SOI-A, ECR-A)
- Livre d'or : 3 merci(s) dont 0 à lire · 3 ouvrage(s)
- Établis : tenus 29 · sautés de suite 0
- Saison : n° 3 · objectif 10 sur 16 · ouvrage o10 (réalisé) · saisons closes : 2

### P33 — mardi 21 septembre 2027 · semaine 38 · étape 3

Écran : `trousseau`, vue Tom.

> Tom a dix ans : le jour de son anniversaire, la revue des seuils lui remet la clé du pain. Le samedi, il descend seul à la boulangerie et rapporte la monnaie dans son poing fermé.

```js
[
{type: "jour_suivant"},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · clés : actives 10 (gouter, feux, penderie, chambre, caisse, matin, agenda, pain, bains, minuteur)

### P34 — jeudi 2 décembre 2027 · semaine 48 · étape 4

Écran : `livre`, feuillet « Livre de la maison » · « Aller à… » : mois 12.

> Onze brevets pour Tom, treize brevets porteurs pour Élodie, Passeuse de trois métiers : 11 sur 16. L'app dort depuis le mois 10 ; l'Établi se tient le premier jeudi du mois, sans téléphone.

```js
[
{type: "saut", date: "2027-12-02", correctif: {
  brevets: [
    {membre: "tom", brevet: "ENT-A", acquis_le: "2027-09-23", remis_le: "2027-09-23", temoin: "elodie", phrase: "J'ai vu que tu es revenu en parler après la pause.", ouvrage: "Récits confirmés par Élodie"},
    {membre: "tom", brevet: "LIN-C", acquis_le: "2027-10-27", remis_le: "2027-11-04", temoin: "elodie", phrase: "J'ai vu que tu as retourné le pull noir avant de l'étendre.", ouvrage: "Une lessive menée du panier à l'armoire", montre_par: ["elodie"]},
    {membre: "elodie", brevet: "LIN-P", voie: "transmission", acquis_le: "2027-11-04", remis_le: "2027-11-04", temoin: "tom", phrase: "J'ai vu que tu n'as pas replié derrière moi."},
  ],
  remises: [["tom", "pause", "2027-09-23"], ["tom", "machine", "2027-11-04"], ["elodie", "garderobe", "2027-11-04"]],
  gestes: {
    tom: {"LIN-C-1": {q: 3, avec: ["elodie"], montre_par: "elodie"}, "LIN-C-2": {q: 3, montre_par: "elodie"}, "ATE-C-2": {q: 3, ailleurs: true}, "ECR-C-4": {q: 4, transmis_a: ["jo"]}},
    elodie: {"LIN-C-1": {q: 4, transmis_a: ["tom"]}, "LIN-C-2": {q: 4, transmis_a: ["tom"]}, "ATE-C-2": {q: 2, seuls: 0, avec: ["tom"]}},
    jo: {"ECR-C-4": {q: 3, avec: ["tom"], montre_par: "tom"}},
  },
  postes: {
    tri: {statut: "laisse", laisse_le: "2027-09-23"},
    machine: {statut: "laisse", laisse_le: "2027-11-04"},
    pain: {modele: "pain", jours: [3, 6], depuis: "2027-09-27", statut: "usage", usage_le: "2027-12-02", semaines_tenues: 9},
  },
  etablis: {tenus: 32},
  mercis_lus_le: "2027-11-04",
  saison: {n: 4, debut: "2027-10-04", fin: "2028-01-02", depart: 10, objectif: 13, ouvrage: "o9", realise: null},
  saisons_closes: [{n: 3, atteint: true, charpente: 10, objectif: 10}],
  sommeil: true,
  livre_imprime_le: "2027-10-07",
}},
]
```

État attendu (complet) :

- Tom · quarts : ◔ 0 · ◑ 2 · ◕ 44 · ● 2
- Tom · gestes en cours : LOG-C-1 ◑ seul 2/3, TAB-P-1 ◑
- Tom · plis : aucun en cours ; pris : 7
- Tom · brevets : 11 : TAB-A, ATE-A, TAB-C, CAP-A, LOG-A, ECR-A, LIN-A, SOI-A, CAP-C, ENT-A, LIN-C
- Tom · clés : actives 12 (gouter, feux, penderie, machine, chambre, caisse, matin, agenda, pain, bains, pause, minuteur)
- Tom · semaine : 7 jours de présence · charge 105 min · pris 120 min (plafond 157) · tenu au tableau 0 min · relève 0 min
- Élodie · quarts : ◔ 0 · ◑ 1 · ◕ 59 · ● 14
- Élodie · gestes en cours : ATE-C-2 ◑
- Élodie · plis : aucun en cours ; pris : 3
- Élodie · brevets : 16 (13 porteurs, 3 Passeur)
- Élodie · clés : actives 17
- Élodie · charge : 9 h 15
- Tableau (semaine en cours) : vide
- Usages : table, diner, aspirateur (doublure), pain
- Charpente : 11 sur 16 (TAB-A, TAB-C, LIN-A, LIN-C, LOG-A, ATE-A, CAP-A, CAP-C, SOI-A, ENT-A, ECR-A)
- Livre d'or : 3 merci(s) dont 0 à lire · 3 ouvrage(s)
- Établis : tenus 32 · sautés de suite 0
- Saison : n° 4 · objectif 13 sur 16 · ouvrage o9 · saisons closes : 3

### P35 — dimanche 12 décembre 2027 · semaine 49 · étape 4

Écran : `maison`, en sommeil.

> Un dimanche de retour, Élodie a de la fièvre ; Tom pose son sac et sort la casserole. Rien n'est noté nulle part : le carnet est dans un tiroir. « Si t'es malade, on mange des pâtes. »

```js
[
{type: "saut", date: "2027-12-12", correctif: {}},
]
```

État attendu (lignes modifiées ; les autres sont inchangées) :

- Tom · semaine : 5 jours de présence · charge 75 min · pris 90 min (plafond 112) · tenu au tableau 0 min · relève 0 min

## 8. États de saut

« Aller à… » place le récit sur un pas ; l'état est celui de `etatAuPas`.
En mode Libre, le même choix charge cet état et l'on repart de là. Les
quatre sauts de mois tombent sur des pas dont l'état attendu est donné en
entier à la section 7 ; ce tableau ajoute ce que `resume` ne dit pas.

| Saut | Pas, date | Étape active | Ce qu'on voit | Ce qui a disparu de l'écran |
|---|---|---|---|---|
| J0 | 1, samedi 2 janvier | 0 | Carnet d'Élodie, bloc « Reconnu à l'installation » : dix brevets, onze clés, « Passeuse : zéro ». Charpente 0 sur 16. Trois postes « à partir de lundi ». | rien |
| Lundi à dimanche | 5, 7, 8, 10, 14, 15 | 0 | La semaine 1 pas à pas ; au pas 15, le bilan : 65 minutes tenues sur 75, 10 en relève ; plis 5, 3, 6 et 3 sur 30. | rien |
| Mois 1 | 19, jeudi 28 janvier (semaine 4) | 0 | Trousseau de Tom : la clé du goûter, verte, remise à l'Établi. Charpente 1 sur 16 (`TAB-A`). Table et débarras ne sont plus en doublure ; Élodie à 9 h 45. Quatre plaques au tableau (table, débarras, tri, plantes). Plis de Tom : tenue 19, matin 13, soir 9. | rien : l'étape 0 n'efface rien |
| Mois 3 | 27, jeudi 1ᵉʳ avril (semaine 13) | 1 | Établi de fin de saison : clé des feux (rouge) remise, Charpente 3 sur 16, objectif atteint, saison 2 ouverte (objectif 6, ouvrage « le week-end à vélo »). Élodie Passeuse de la Table depuis le 11 février. Au tableau : table, débarras, tri, revenus pour quatre semaines après la crise ; le dîner du mardi à partir de lundi. | le bloc « Reconnu à l'installation » ; quatre plis pris (Tom : tenue le 10 février, soir le 24 février, matin le 22 mars ; Élodie : téléphone le 3 février) ; la plaque des plantes, devenues un usage le 18 mars |
| Mois 6 | 31, jeudi 1ᵉʳ juillet (semaine 26) | 2 | Sept brevets pour Tom, Charpente 7 sur 16, Élodie à 9 h 30 ; deux plaques, en doublure : aspirateur (mercredi), machine (samedi). Saison 3 ouverte (objectif 10, ouvrage « le départ en vacances »). Deux ouvrages au Livre d'or. | Maison : les zones « La semaine » et « Les usages » ; les trois boutons du carnet hors de l'Établi ; tous les plis (Tom : sept pris, le dernier, les devoirs, le 3 juin ; Élodie : trois pris) ; les plaques de la table, du tri et du dîner, devenus usages |
| (étape 3) | 32 et 33, lundi 20 et mardi 21 septembre (semaine 38) | 3 | Trousseau de Tom : la veille, la clé du pain « attend l'âge » ; le jour de ses dix ans, elle est remise d'office. Neuf brevets, Charpente 9 sur 16. Une plaque : la machine du samedi. | le bouton de l'Établi les semaines impaires ; le placement des moments d'atelier |
| Mois 12 | 34, jeudi 2 décembre (semaine 48) | 4 | Le Livre de la maison, imprimé le 7 octobre : quatre usages (table, dîner du mardi, aspirateur en doublure, pain du mercredi et du samedi), douze clés pour Tom, dix-sept pour Élodie, « qui peut montrer quoi ». Onze brevets pour Tom, Charpente 11 sur 16, Élodie à 9 h 15. Le pas 35 montre la Maison en sommeil. | la Maison ordinaire ; toute plaque (tableau vide) ; tout pli ; l'Établi hebdomadaire (il est mensuel, sans téléphone) |

Brevets par date, pour les vues « Acquis le… » de la carte :

| Date d'acquis | Qui | Brevet | Témoin | Remise |
|---|---|---|---|---|
| 2 janvier | Élodie | `TAB-A`, `TAB-C`, `LIN-A`, `LIN-C`, `LOG-A`, `LOG-C`, `CAP-A`, `CAP-C`, `SOI-A`, `SOI-C` | reconnaissance d'acquis | le jour même |
| 27 janvier | Tom | `TAB-A` | Mamie Jo | 28 janvier |
| 11 février | Élodie | `TAB-P` | transmission (Tom) | 11 février |
| 13 février | Tom | `ATE-A` | Élodie | 18 février |
| 24 février | Élodie | `ATE-A` | Tom | 25 février |
| 30 mars | Tom | `TAB-C` | Élodie | 1ᵉʳ avril |
| 16 avril | Tom | `CAP-A` | Élodie | 22 avril |
| 24 avril | Tom | `LOG-A` | Élodie | 29 avril |
| 5 mai | Élodie | `ECR-A` | Mamie Jo | 6 mai |
| 19 mai | Tom | `ECR-A` | Élodie | 20 mai |
| 9 juin | Tom | `LIN-A` | Élodie | 10 juin |
| 17 juin | Élodie | `ENT-A` | Tom (récits) | 17 juin |
| 29 juillet | Tom | `SOI-A` | Élodie (récits) | 29 juillet |
| 24 août | Tom | `CAP-C` | Élodie | 26 août ; clé du pain le 21 septembre |
| 26 août | Élodie | `CAP-P` | transmission (Tom) | 26 août |
| 23 septembre | Tom | `ENT-A` | Élodie (récits) | 23 septembre |
| 27 octobre | Tom | `LIN-C` | Élodie | 4 novembre |
| 4 novembre | Élodie | `LIN-P` | transmission (Tom) | 4 novembre |

Pour les Lefèvre, « Aller à… » ne propose que J0 (§ 9.12).

## 9. Catalogues complets

Identifiants courts et stables, repris tels quels dans `data.js`, dans les
événements et dans les tests. Par rapport au document de l'option, ces
catalogues ajoutent ce que le démonstrateur doit afficher et que les
tableaux du § 4 n'avaient pas la place de donner : la **raison de chaque
seuil d'âge**, le **mode d'attestation** et la durée des chefs-d'œuvre qui
s'étalent, le **type** de chaque geste (ordinaire, routine, récit), la
raison du seuil de chaque clé, le **critère « fait »**, le moment et les
jours de chaque poste, le moment et les jours de chaque pli. Les libellés
des 96 gestes, des 25 clés, des postes et des ouvrages sont ceux de
l'option, mot pour mot.

### 9.1 Les huit métiers

| Id | Nom | Pictogramme (SVG, trait 2 px) |
|---|---|---|
| `TAB` | la Table | assiette et couverts |
| `LIN` | le Linge | cintre |
| `LOG` | le Logis | maison au toit pointu |
| `ATE` | l'Atelier | marteau |
| `CAP` | le Cap | boussole |
| `SOI` | le Soin | croix dans un cercle |
| `ENT` | l'Entente | deux bulles qui se touchent |
| `ECR` | les Écrans | rectangle arrondi et point |

### 9.2 Les 24 brevets

Niveaux : `A` Apprenti (dès 7 ans), `C` Compagnon (9 ans), `P` Passeur (11 ans). ▲ : témoin adulte obligatoire. « Durée » : nombre de jours du chef-d'œuvre quand il s'étale (la demande porte la date de fin). Attestation : `ouvrage`, `recits` (trois récits confirmés, sans mise en scène) ou les deux.

| Id | Seuil | ▲ | Raison affichée du seuil | Attestation | Durée | Chef-d'œuvre type | Clé(s) |
|---|---|---|---|---|---|---|---|
| `TAB-A` | 7 ans |  | taille : atteindre le plan de travail et le placard ; aucun feu | ouvrage |  | le goûter de la maisonnée, servi et rangé | `gouter` |
| `TAB-C` | 9 ans | ▲ | danger : plaques chaudes, eau bouillante, lame | ouvrage |  | un dîner simple et complet, cuisine rendue propre | `feux` |
| `TAB-P` | 11 ans | ▲ | danger : four ; et un budget à tenir | ouvrage |  | un repas d'invités prévu, acheté et cuisiné | `four` |
| `LIN-A` | 7 ans |  | taille : atteindre la penderie et le panier | ouvrage |  | une lessive pliée et rangée, la sienne et celle d'un autre | `penderie` |
| `LIN-C` | 9 ans |  | taille et force : charger le tambour, étendre en hauteur, lire une étiquette | ouvrage |  | une lessive menée du panier à l'armoire | `machine` |
| `LIN-P` | 11 ans | ▲ | danger : fer chaud, aiguille, détachants | ouvrage | 7 j | tenir le linge de la maison une semaine | `garderobe` |
| `LOG-A` | 7 ans |  | force : porter un sac de tri, manier le balai | ouvrage |  | le séjour prêt à recevoir quelqu'un | `chambre` |
| `LOG-C` | 9 ans |  | force et taille : manœuvrer l'aspirateur, porter la poubelle | ouvrage |  | une pièce nettoyée de fond en comble | `decor` |
| `LOG-P` | 11 ans | ▲ | danger : produits ménagers | ouvrage |  | mener « l'heure du logis » de la maisonnée | `lieux` |
| `ATE-A` | 7 ans |  | force : visser, pomper ; outils sans lame | ouvrage |  | les vélos de la maison remis en état de rouler | `caisse` |
| `ATE-C` | 9 ans | ▲ | danger : scie, courant électrique | ouvrage |  | un objet utile fabriqué ou réparé | `etabli` |
| `ATE-P` | 11 ans | ▲ | danger : outil électrique | ouvrage |  | un chantier mené du plan au rangement | `chantier` |
| `CAP-A` | 7 ans |  | lecture de l'heure et de l'emploi du temps | ouvrage | 5 j | une semaine d'école sans aucun rappel | `matin` |
| `CAP-C` | 9 ans |  | anticiper sur une semaine entière ; compter son argent | ouvrage | 7 j | une semaine chargée organisée seul | `agenda`, `pain` |
| `CAP-P` | 11 ans | ▲ | danger : la rue, les trajets, l'argent ; âge de l'entrée au collège | ouvrage |  | une sortie préparée et conduite | `porte` |
| `SOI-A` | 7 ans |  | toilette en autonomie ; soins sans gravité | recits |  | trois récits confirmés | `bains` |
| `SOI-C` | 9 ans |  | sang-froid : donner une adresse, lire un thermomètre ; eau chaude | ouvrage+recits |  | récits confirmés ; appel de secours joué, téléphone éteint | `quartdheure` |
| `SOI-P` | 11 ans | ▲ | responsabilité d'un plus petit que soi | ouvrage |  | une demi-journée auprès de quelqu'un, qui la raconte | `garde` |
| `ENT-A` | 7 ans |  | âge où l'on sait parler de soi en « je » | recits |  | récits confirmés par l'autre personne | `pause` |
| `ENT-C` | 9 ans |  | tenir un accord dans la durée ; mener une réunion | ouvrage+recits |  | un Établi mené de bout en bout, plus les récits | `adeux` |
| `ENT-P` | 11 ans |  | se mettre à la place de deux personnes à la fois | ouvrage |  | une soirée ou une sortie organisée pour tous | `regle` |
| `ECR-A` | 7 ans |  | lecture d'un minuteur | ouvrage | 14 j | deux semaines sans qu'un adulte regarde l'heure | `minuteur` |
| `ECR-C` | 9 ans |  | planifier sur une semaine ; lire d'un œil critique | ouvrage | 7 j | une semaine d'enveloppe tenue, bilan fait soi-même | `enveloppe` |
| `ECR-P` | 11 ans |  | comptes personnels ; âge de l'entrée au collège | ouvrage |  | un album ou un montage utile à la maison | `code` |

### 9.3 Les 96 gestes

Type : *ordinaire* (troisième quart par trois « seul » à trois jours différents) ; *routine* (troisième quart quand le pli nommé est pris) ; *récit* (troisième quart par trois récits confirmés).

| Id | Geste | Type |
|---|---|---|
| `TAB-A-1` | mettre et débarrasser une table complète | ordinaire |
| `TAB-A-2` | préparer un goûter froid, fruit lavé et coupé | ordinaire |
| `TAB-A-3` | se servir du micro-ondes et du grille-pain | ordinaire |
| `TAB-A-4` | remplir et vider le lave-vaisselle | ordinaire |
| `TAB-C-1` | cuire et égoutter des pâtes ou du riz | ordinaire |
| `TAB-C-2` | cuire un œuf ou une omelette | ordinaire |
| `TAB-C-3` | couper des légumes au couteau d'office | ordinaire |
| `TAB-C-4` | suivre une recette écrite jusqu'au bout | ordinaire |
| `TAB-P-1` | se servir du four | ordinaire |
| `TAB-P-2` | composer trois menus et leur liste de courses | ordinaire |
| `TAB-P-3` | cuisiner des restes | ordinaire |
| `TAB-P-4` | cadencer un repas | ordinaire |
| `LIN-A-1` | mettre son linge au panier, clair et foncé séparés | routine → pli `linge` |
| `LIN-A-2` | plier et ranger son linge propre | ordinaire |
| `LIN-A-3` | préparer sa tenue du lendemain selon la météo | routine → pli `tenue` |
| `LIN-A-4` | faire son lit | ordinaire |
| `LIN-C-1` | lire les étiquettes et trier | ordinaire |
| `LIN-C-2` | lancer une machine (programme, dose) | ordinaire |
| `LIN-C-3` | étendre sans plis | ordinaire |
| `LIN-C-4` | changer ses draps | ordinaire |
| `LIN-P-1` | repasser une pièce simple | ordinaire |
| `LIN-P-2` | recoudre un bouton | ordinaire |
| `LIN-P-3` | détacher | ordinaire |
| `LIN-P-4` | planifier les machines d'une semaine | ordinaire |
| `LOG-A-1` | ranger sa chambre (sol libre, lit fait) | ordinaire |
| `LOG-A-2` | trier les déchets et descendre le tri | ordinaire |
| `LOG-A-3` | passer l'éponge et balayer sous la table | ordinaire |
| `LOG-A-4` | remettre une pièce commune en état en cinq minutes | ordinaire |
| `LOG-C-1` | passer l'aspirateur | ordinaire |
| `LOG-C-2` | nettoyer lavabo et miroir | ordinaire |
| `LOG-C-3` | sortir les poubelles et remettre un sac | ordinaire |
| `LOG-C-4` | aérer et faire les poussières | ordinaire |
| `LOG-P-1` | nettoyer les WC et la douche | ordinaire |
| `LOG-P-2` | laver un sol | ordinaire |
| `LOG-P-3` | organiser un rangement et trier ce qu'on donne | ordinaire |
| `LOG-P-4` | répartir un ménage à plusieurs | ordinaire |
| `ATE-A-1` | arroser les plantes ou nourrir un animal selon son besoin | ordinaire |
| `ATE-A-2` | visser, dévisser, changer des piles | ordinaire |
| `ATE-A-3` | gonfler un pneu ou un ballon | ordinaire |
| `ATE-A-4` | ranger chaque outil à sa place | ordinaire |
| `ATE-C-1` | mesurer, tracer, scier un tasseau à la main | ordinaire |
| `ATE-C-2` | réparer une crevaison | ordinaire |
| `ATE-C-3` | changer une ampoule, courant coupé | ordinaire |
| `ATE-C-4` | semer et repiquer, ou nettoyer le poulailler | ordinaire |
| `ATE-P-1` | se servir de la perceuse-visseuse | ordinaire |
| `ATE-P-2` | monter un meuble d'après sa notice | ordinaire |
| `ATE-P-3` | trouver une panne simple (siphon, chaîne) | ordinaire |
| `ATE-P-4` | chiffrer un petit chantier | ordinaire |
| `CAP-A-1` | tenir sa routine du matin sans rappel | routine → pli `matin` |
| `CAP-A-2` | tenir sa routine du soir | routine → pli `soir` |
| `CAP-A-3` | faire son cartable avec l'emploi du temps | routine → pli `cartable` |
| `CAP-A-4` | lire l'heure et partir à l'heure | ordinaire |
| `CAP-C-1` | se mettre seul à ses devoirs et dire quand on a besoin d'aide | routine → pli `devoirs` |
| `CAP-C-2` | tenir l'agenda de sa semaine | ordinaire |
| `CAP-C-3` | tenir ses comptes d'argent de poche | ordinaire |
| `CAP-C-4` | préparer son sac (sport, week-end) | ordinaire |
| `CAP-P-1` | faire seul un trajet connu | ordinaire |
| `CAP-P-2` | faire une course avec une liste et un budget | ordinaire |
| `CAP-P-3` | planifier un travail long sur plusieurs jours | ordinaire |
| `CAP-P-4` | téléphoner ou écrire à un adulte pour régler une affaire | ordinaire |
| `SOI-A-1` | se laver entièrement seul | ordinaire |
| `SOI-A-2` | nettoyer une écorchure et poser un pansement | ordinaire |
| `SOI-A-3` | dire qu'on a faim, froid, sommeil | récit |
| `SOI-A-4` | demander à qui va mal : « de l'aide, un câlin, ou qu'on te laisse ? » | récit |
| `SOI-C-1` | appeler les secours (15, 112 : qui, où, quoi) | ordinaire |
| `SOI-C-2` | s'occuper d'un malade (eau, couverture, thermomètre) | ordinaire |
| `SOI-C-3` | préparer une boisson chaude ou une bouillotte | ordinaire |
| `SOI-C-4` | écouter sans couper ni conseiller | récit |
| `SOI-P-1` | garder un plus petit trente minutes | ordinaire |
| `SOI-P-2` | accompagner une personne âgée ou fatiguée | récit |
| `SOI-P-3` | voir ce dont quelqu'un a besoin et le proposer | récit |
| `SOI-P-4` | premiers gestes (saignement, brûlure) | ordinaire |
| `ENT-A-1` | dire ce qui ne va pas en « je », sans crier ni taper | récit |
| `ENT-A-2` | demander une pause et revenir | récit |
| `ENT-A-3` | s'excuser et réparer par un geste concret | récit |
| `ENT-A-4` | attendre son tour de parole | récit |
| `ENT-C-1` | chercher deux solutions avec l'autre et en choisir une | récit |
| `ENT-C-2` | négocier un tour ou un partage et s'y tenir | récit |
| `ENT-C-3` | dire non sans blesser, entendre un non | récit |
| `ENT-C-4` | mener l'Établi | ordinaire |
| `ENT-P-1` | aider deux personnes à se parler, à leur demande | récit |
| `ENT-P-2` | proposer une règle et la défendre | ordinaire |
| `ENT-P-3` | organiser un moment commun | ordinaire |
| `ENT-P-4` | accueillir un invité | ordinaire |
| `ECR-A-1` | lancer soi-même le minuteur | routine → pli `minuteur` |
| `ECR-A-2` | s'arrêter à la sonnerie | routine → pli `minuteur` |
| `ECR-A-3` | ranger l'appareil à sa place de charge, hors de la chambre | routine → pli `appareil` |
| `ECR-A-4` | demander avant d'installer ou d'acheter | ordinaire |
| `ECR-C-1` | répartir son temps d'écran sur la semaine | ordinaire |
| `ECR-C-2` | choisir à l'avance ce qu'on va regarder | ordinaire |
| `ECR-C-3` | reconnaître une publicité, un piège à clic, un inconnu | ordinaire |
| `ECR-C-4` | régler un appareil (mode nuit, limite) | ordinaire |
| `ECR-P-1` | tenir son propre contrat d'écran et en faire le bilan honnête | ordinaire |
| `ECR-P-2` | protéger ses comptes et l'image des autres | ordinaire |
| `ECR-P-3` | dire ce qui met mal à l'aise, bloquer, signaler | ordinaire |
| `ECR-P-4` | créer ou apprendre avec un écran | ordinaire |

### 9.4 Le trousseau : 25 clés

Couleur du ruban : vert (clé d'un brevet Apprenti), rouge (Compagnon), bleu nuit (Passeur). Une clé « à seuil » exige le brevet **et** l'âge.

| Id | Clé | Brevet | Âge | Raison du seuil | Droit ouvert | Tenue |
|---|---|---|---|---|---|---|
| `gouter` | du goûter | `TAB-A` | — | — | se faire son goûter seul, sans demander | plan de travail rendu propre |
| `feux` | des feux | `TAB-C` | 9 ans | danger : le feu | plaques seul, un adulte dans le logement ; un dîner par semaine à soi | cuisine rendue ; le dîner a lieu |
| `four` | du four | `TAB-P` | 11 ans | danger : le four ; un budget | four seul ; deux menus de la semaine à soi ; inviter un ami à dîner | courses dans le budget |
| `penderie` | de la penderie | `LIN-A` | — | — | choisir sa tenue chaque jour ; armoire rangée à sa façon | linge au panier |
| `machine` | de la machine | `LIN-C` | — | — | lancer une machine quand on en a besoin | étendre ce qu'on a lancé |
| `garderobe` | de la garde-robe | `LIN-P` | 11 ans | un budget à tenir | choisir ses vêtements à l'achat, dans le budget fixé par les parents | entretenir ce qu'on a choisi |
| `chambre` | de la chambre | `LOG-A` | — | — | on frappe avant d'entrer ; les adultes n'y rangent plus | sol libre le jour de l'aspirateur |
| `decor` | du décor | `LOG-C` | — | — | disposer et décorer sa chambre ; un coin à soi dans le séjour | remettre en état après usage |
| `lieux` | des lieux | `LOG-P` | 11 ans | recevoir engage toute la maison | recevoir un ami à dormir ; une voix sur l'aménagement des pièces communes | préparer et remettre en état soi-même |
| `caisse` | de la caisse | `ATE-A` | — | — | outils simples en accès libre ; une plante ou une bête à son nom | outils rangés, bête nourrie |
| `etabli` | de l'établi | `ATE-C` | 9 ans | danger : outils tranchants | marteau, scie à main, clés, un adulte dans le logement ; régler son vélo | atelier rangé |
| `chantier` | du chantier | `ATE-P` | 11 ans | danger : outil électrique ; un budget | perceuse ; un projet à soi avec un budget de matériel | chantier fini et nettoyé |
| `matin` | du matin | `CAP-A` | — | — | plus aucun rappel d'adulte, matin et soir ; quinze minutes de lecture, lumière éteinte par soi | être prêt à l'heure |
| `agenda` | de l'agenda | `CAP-C` | — | — | choisir l'heure de ses devoirs ; argent de poche dépensé sans avis | devoirs faits avant le dîner |
| `pain` | du pain | `CAP-C` | 10 ans | la rue : traverser et payer seul | course d'appoint seul, trajet de moins de dix minutes | rapporter la monnaie, rentrer directement |
| `porte` | de la porte | `CAP-P` | 11 ans | la rue ; âge de l'entrée au collège | la clé du logement ; trajets connus seul | prévenir au départ et à l'arrivée |
| `bains` | de la salle de bains | `SOI-A` | — | — | porte fermée ; trousse à pansements en accès libre | salle de bains rendue |
| `quartdheure` | du quart d'heure | `SOI-C` | 9 ans | être seul demande du sang-froid | rester seul au logement 15 à 30 minutes | porte fermée, téléphone à portée |
| `garde` | de la garde | `SOI-P` | 12 ans | responsabilité d'un plus petit | garder un plus petit trente minutes | ne jamais le laisser seul |
| `pause` | de la pause | `ENT-A` | — | — | dire « pause » dans une dispute, même avec un adulte, et être laissé tranquille dix minutes | revenir en parler |
| `adeux` | du à-deux | `ENT-C` | — | — | régler un désaccord sans qu'un adulte s'en mêle, sauf appel | pas de coups ; tenir l'accord |
| `regle` | de la règle | `ENT-P` | — | — | toute règle qu'on propose est mise à l'essai deux semaines ; une sortie de famille par saison | bilan de l'essai à l'Établi |
| `minuteur` | du minuteur | `ECR-A` | — | — | gérer seul son créneau : aucun adulte ne surveille l'heure | appareil rangé à la sonnerie |
| `enveloppe` | de l'enveloppe | `ECR-C` | — | — | temps d'écran de la semaine réparti à sa guise, dans les plages permises | bilan le jour de l'Établi |
| `code` | du code | `ECR-P` | 12 ans | comptes personnels | son propre code ; une voix sur le contrat d'écran, parents compris | parler de ce qui dérange |

### 9.5 Les postes (contribution au collectif)

Jours : valeur par défaut, modifiable à l'Établi. Minutes en semaine pleine = durée × nombre de jours. Exigence : brevet (ou clé) qui dispense de doublure.

| Id | Poste | Âge mini | Durée | Jours par défaut | Semaine pleine | Moment | Exigence | Critère « fait » |
|---|---|---|---|---|---|---|---|---|
| `table` | Table du dîner | 7 ans | 5 min | tous | 35 min | soir (19 h 30) | `TAB-A` | assiettes, verres, couverts, eau et pain pour chaque convive, avant qu'on s'assoie |
| `debarras` | Débarrasser, lancer le lave-vaisselle | 7 ans | 10 min | lun, mar, mer, jeu, ven | 50 min | soir (19 h 30) | `TAB-A` | table vide et essuyée, lave-vaisselle chargé et lancé s'il est plein |
| `gouter` | Goûter de la maisonnée | 7 ans | 15 min | mer, sam | 30 min | après l'école (17 h) | `TAB-A` | goûter servi pour chacun, plan de travail rendu propre |
| `diner` | Le dîner d'un soir | 9 ans | 40 min | mar | 40 min | soir (19 h 30) | `TAB-C` ▲ | un plat et un accompagnement servis à l'heure, cuisine rendue |
| `menus` | Menus et liste de courses | 11 ans | 20 min | sam | 20 min | journée (12 h) | `TAB-P` ▲ | trois menus écrits et la liste de courses qui va avec, avant les courses |
| `machine` | Trier et lancer une machine | 9 ans | 10 min | mer, sam | 20 min | journée (12 h) | `LIN-C` | linge trié, bon programme, bonne dose, machine lancée |
| `etendre` | Étendre, plier, distribuer | 7 ans | 15 min | mer, sam | 30 min | journée (12 h) | `LIN-A` | rien ne reste dans le tambour ; linge sec plié et posé sur chaque lit |
| `tri` | Tri et poubelles | 7 ans | 5 min | lun, mer, ven | 15 min | après l'école (17 h) | `LOG-A` | bacs de tri descendus, sacs remis |
| `aspirateur` | Aspirateur du séjour | 9 ans | 15 min | sam | 15 min | journée (12 h) | `LOG-C` | sol du séjour aspiré, sous la table compris ; aspirateur rangé |
| `plantes` | Plantes, poules ou chat | 6 ans | 5 min | tous | 35 min | après l'école (17 h) | `ATE-A` | chaque plante ou bête a eu ce qu'il lui faut, pas plus |
| `poulailler` | Poulailler ou litière | 9 ans | 20 min | sam | 20 min | journée (12 h) | `ATE-C` ▲ | litière ou paille changée, eau propre, sol balayé |
| `pain` | Le pain | 10 ans | 15 min | mer, sam | 30 min | journée (12 h) | clé `pain` | pain rapporté, monnaie rendue, retour direct |

### 9.6 Les plis (routine individuelle)

| Id | Pli | Âge | Durée indicative | Moment | Jours par défaut | Geste(s) lié(s) | Particularité |
|---|---|---|---|---|---|---|---|
| `matin` | Routine du matin sans rappel | 7 ans | 25 min | matin (7 h 30) | lun, mar, jeu, ven | `CAP-A-1` |  |
| `soir` | Routine du soir | 7 ans | 20 min | coucher (21 h) | tous | `CAP-A-2` |  |
| `cartable` | Cartable la veille | 7 ans | 5 min | soir (19 h 30) | lun, mar, jeu, dim | `CAP-A-3` |  |
| `tenue` | Tenue du lendemain | 7 ans | 3 min | soir (19 h 30) | tous | `LIN-A-3` |  |
| `linge` | Linge sale au panier | 7 ans | 1 min | coucher (21 h) | tous | `LIN-A-1` |  |
| `devoirs` | Devoirs commencés seul, à l'heure choisie | 9 ans | 20 à 30 min | après l'école (17 h) | lun, mar, jeu, ven | `CAP-C-1` |  |
| `minuteur` | Lancer son minuteur, s'arrêter à la sonnerie | 7 ans | — | journée (12 h) | tous | `ECR-A-1`, `ECR-A-2` |  |
| `appareil` | Appareil à sa place de charge, hors de la table et de la chambre | 7 ans | — | coucher (21 h) | tous | `ECR-A-3` |  |
| `refaire` | Ne pas refaire derrière | adulte | 0 min | coucher (21 h) | tous | aucun | réservé aux adultes ; ne se coche que si un enfant est présent ce jour-là |

### 9.7 Les autres contributions du § 4.3 de l'option

Tout ce qui n'est ni un poste ni un pli passe par un mécanisme déjà décrit.

| Contribution (type) | Âge | Mécanisme dans le démonstrateur |
|---|---|---|
| Sac de sport ou de week-end (routine) | 9+ | geste `CAP-C-4`, trois fois seul |
| Montrer un geste à qui le demande (prosocial) | tous | `envie_dire` puis `quart_transmis`, posé par l'apprenti |
| Prendre la relève d'un poste (prosocial) | tous | `poste_releve` ; le titulaire peut écrire un merci ; jamais compté |
| S'occuper de quelqu'un de malade (prosocial) | 9+ | merci éventuel ; peut nourrir le geste `SOI-C-2` |
| Consoler, écouter (prosocial) | 7+ | merci éventuel ; récit confirmé pour `SOI-A-4` ou `SOI-C-4` |
| Mener l'Établi (rituel) | 9+ | `etabli_ouvrir { meneur }` ; le meneur peut noter « fait seul » sur `ENT-C-4` |
| Moment d'atelier (rituel) | tous | `atelier_placer`, deux par enfant et par semaine |
| Ouvrage commun de saison (rituel) | tous | `ouvrage_realiser` : une page au Livre d'or |
| « Le retour » : raconter un geste vu ailleurs (rituel) | tous | `quart_vu { ailleurs: true }` |
| Lancer son minuteur, s'arrêter à la sonnerie (régulation) | 7+ | pli `minuteur` |
| Répartir son enveloppe d'écran (régulation) | 9+ | geste `ECR-C-1` ; la tenue de la clé `enveloppe` est le bilan à l'Établi |
| Demander une pause et revenir (régulation) | 7+ | récit confirmé, geste `ENT-A-2` |
| Régler un désaccord à deux (régulation) | 9+ | récit confirmé, geste `ENT-C-1` |
| Postes d'adulte listés et chiffrés (collectif) | adulte | `base_min` et inventaire (§ 9.11) ; « pas tenu » à l'Établi |
| Moment d'atelier donné « mains dans le dos » (rituel) | adulte | quatrième quart de l'adulte quand l'apprenti sait |
| Ne pas refaire derrière (régulation) | adulte | pli `refaire` |
| Téléphone hors de la table et de la chambre (régulation) | adulte | pli `appareil` |
| Ne plus rappeler le matin (régulation) | adulte | condition du chef-d'œuvre `CAP-A` de l'enfant, rappelée dans la feuille de demande : « Pendant ces cinq jours, aucun rappel d'adulte. » |
| Apprendre un geste de l'Atelier, de la Table ou du Linge (routine) | adulte | quarts, comme tout le monde ; l'enfant peut être témoin |
| Apprendre d'un enfant (prosocial) | adulte | `quart_transmis` avec l'enfant pour passeur |
| Demander de l'aide plutôt que tout faire (régulation) | adulte | récit confirmé, geste `ENT-A-1` |
| Être témoin d'un chef-d'œuvre (rituel) | adulte | `brevet_attester` |

### 9.8 Les dix ouvrages communs de saison

| Id | Ouvrage | Métiers mobilisés | Chez les Garnier |
|---|---|---|---|
| `o1` | Le repas pour un grand-parent | `TAB`, `ENT` | saison 1 : « Le déjeuner pour Mamie Jo », dimanche 28 mars |
| `o2` | Le grand tri (placards, dons) | `LOG`, `LIN` | — |
| `o3` | Le week-end à vélo | `ATE`, `CAP`, `TAB` | saison 2 : dimanche 20 juin |
| `o4` | Le potager ou la jardinière | `ATE`, `TAB` | — |
| `o5` | Une chambre réaménagée | `ATE`, `LOG` | — |
| `o6` | Un anniversaire organisé par la maisonnée | `ENT`, `TAB`, `CAP` | — |
| `o7` | Le poulailler ou la cabane remis à neuf | `ATE` | (saison 1 des Lefèvre) |
| `o8` | La semaine où les enfants tiennent les dîners | `TAB`, `CAP` | — |
| `o9` | Le livre de recettes de la famille | `TAB`, `ECR` | saison 4, en cours au mois 12 |
| `o10` | Le départ en vacances (sacs, listes, maison laissée propre) | `CAP`, `LIN`, `LOG` | saison 3 : samedi 14 août |

### 9.9 « Ce qui ne se gagne pas »

| Modèle fourni (§ 3.4 de l'option) | Garnier | Lefèvre |
|---|---|---|
| l'attention | l'histoire du soir | l'histoire du soir de Zoé |
| l'histoire du soir | le cinéma du samedi | le samedi d'atelier avec papa |
| l'argent de poche | l'argent de poche | l'argent de poche |
| le téléphone personnel | les week-ends chez papa | le téléphone de Léna |
| le nombre d'heures d'écran | (le temps d'écran est au contrat, § 9.10) | (idem) |

### 9.10 Le contrat d'écran (modèle, lecture seule)

Ajout nécessaire : l'option cite un « modèle fourni » sans le donner. Le
démonstrateur l'affiche dans la carte, sous le métier des Écrans.

| Article | Valeur chez les Garnier |
|---|---|
| Temps | 30 minutes les jours d'école, après les devoirs ; 1 heure le mercredi, le samedi et le dimanche (5 heures par semaine pleine) |
| Lieux | pas à table, pas dans la chambre la nuit |
| Place de charge | l'entrée, pour tous les appareils, parents compris |
| Ce que change le brevet d'Apprenti | plus aucun adulte ne surveille l'heure : le minuteur est à soi |
| Ce que change le brevet de Compagnon | les 5 heures se répartissent à sa guise dans les plages permises, bilan à l'Établi |
| Ce que change le brevet de Passeur | son propre code, et une voix sur ce contrat |
| Ce qui ne change jamais | le nombre d'heures : les brevets n'achètent pas des minutes, ils enlèvent le surveillant |

### 9.11 L'inventaire des charges d'adulte

Ajout nécessaire : l'option donne le total d'Élodie (11 h) sans le détail.
Ces lignes s'affichent dans le carnet de l'adulte, repliées.

| Élodie Garnier | Minutes par semaine | Ce qui en sort quand un enfant tient le poste sans doublure |
|---|---|---|
| Repas (cuisine) | 240 | le dîner du mardi : 40 |
| Table du dîner | 35 | table : 35 |
| Débarrasser, lave-vaisselle | 50 | débarras : 50, ou 40 à quatre jours |
| Courses, pain compris | 75 | pain : 30 |
| Linge | 80 | machine du samedi : 10 ; étendre : 30 |
| Logis (tri 15, aspirateur 15, sanitaires et sols 30) | 60 | tri : 15 ; aspirateur : 15 |
| Plantes | 10 | plantes : 10 |
| Comptes, papiers, école | 40 | — |
| Trajets | 70 | — |
| **Total** | **660 (11 h)** | |

| Aurélie Lefèvre | Minutes | David Lefèvre | Minutes |
|---|---|---|---|
| Repas | 300 | Poules, poulailler, jardin | 90 |
| Courses | 90 | Débarrasser, vaisselle | 50 |
| Linge | 150 | Bricolage, entretien | 120 |
| Trajets | 180 | Trajets | 120 |
| Comptes, papiers, école | 60 | Repas du samedi, goûters | 100 |
| Logis | 60 | Logis (aspirateur, tri, sols) | 120 |
| **Total** | **840 (14 h)** | **Total** | **600 (10 h)** |

### 9.12 Le jeu de données des Lefèvre (mode Libre)

État de fin de J0, dimanche 3 janvier 2027 ; semaine 1 à partir du lundi
4 janvier ; Établi le dimanche à 18 h (`jour_etabli: 7`) ; tous présents
tous les jours ; foyer de cinq : **seuil de trois épaules**. Ce qui suit
vient du § 6 de l'option ; les dates de naissance, les plis, le détail des
gestes de Zoé et les inventaires sont ajoutés.

| Membre | Né(e) le | Âge à J0 | Rôle, support | Brevets reconnus à J0 | Clés actives | Plis en cours | Métier d'élection ou chantier |
|---|---|---|---|---|---|---|---|
| Aurélie (A) | 2 juin 1988 | 38 | adulte, tablette | `TAB-A`, `TAB-C`, `LIN-A`, `LIN-C`, `LOG-A`, `LOG-C`, `CAP-A`, `CAP-C`, `SOI-A`, `SOI-C` ; les 60 gestes de ces cinq métiers au troisième quart | les onze d'Élodie | `refaire` 0/30 | chantier : l'Entente (« demander avant de crier ») |
| David (D) | 19 mars 1984 | 42 | adulte, tablette | `TAB-A`, `LOG-A`, `LOG-C`, `ATE-A`, `ATE-C`, `CAP-A`, `CAP-C`, `SOI-A`, `SOI-C` ; en plus, les quatre gestes `ATE-P` au troisième quart (« tout l'Atelier, sauf le titre ») | `gouter`, `chambre`, `decor`, `caisse`, `etabli`, `matin`, `agenda`, `pain`, `bains`, `quartdheure` | `appareil` 0/30 | chantier : le Linge (il n'a jamais lancé une machine) |
| Léna (L) | 11 avril 2014 | 12 | enfant, tablette | `TAB-A`, `TAB-C`, `LIN-A`, `LOG-A`, `SOI-A`, `CAP-A`, `CAP-C` | `gouter`, `feux`, `penderie`, `chambre`, `matin`, `agenda`, `pain`, `bains` | `appareil` 0/30 | le Cap (elle vise la clé de la porte) |
| Malo (M) | 5 novembre 2017 | 9 | enfant, tablette | `ATE-A`, `CAP-A` | `caisse`, `matin` | `tenue` 0/30, `linge` 0/30 | l'Atelier |
| Zoé (Z) | 19 juillet 2020 | 6 | enfant, tablette (pictogrammes) | aucun ; cinq gestes au deuxième quart : `TAB-A-1`, `LIN-A-1`, `SOI-A-1` (avec Aurélie), `LOG-A-1` (avec Léna), `ATE-A-1` (avec Malo) | aucune | `linge` 0/30 | l'Atelier (les poules) |

| Poste | Titulaire | Jours | Minutes | Cédé par | Doublure |
|---|---|---|---|---|---|
| `plantes` (« nourrir les poules ») | Zoé | tous | 35 | David | avec Malo, qui détient `ATE-A` : compte aussi pour lui, et David est allégé (D34) |
| `poulailler` | Malo | samedi | 20 | David | avec David (`ATE-C` ▲) |
| `table` | Malo | tous | 35 | Aurélie | avec Aurélie |
| `tri` | Malo | lundi, mercredi, vendredi | 15 | David | avec David |
| `diner` | Léna | mercredi | 40 | Aurélie | non |
| `machine` | Léna | mercredi, samedi | 20 | Aurélie | avec Aurélie (`LIN-C`) |
| `etendre` | Léna | mercredi, samedi | 30 | Aurélie | non |
| `debarras` | Léna | lundi à vendredi | 50 | David | non |

Valeurs à vérifier par les tests, fin de J0 :

| Lecture | Valeur attendue |
|---|---|
| Charge, « pris », plafond de Zoé | 35, 35, 52 |
| Charge, « pris », plafond de Malo | 105, 105 (poules 35 + poulailler 20 + table 35 + tri 15), 157 |
| Charge, « pris », plafond de Léna | 140, 140, 210 |
| Charge d'Aurélie | 840 − 40 − 30 = 770 min, soit 12 h 50 |
| Charge de David | 600 − 50 − 35 = 515 min, soit 8 h 35 |
| Charpente | 5 sur 16 : `TAB-A` (Aurélie, David, Léna), `LOG-A` (Aurélie, David, Léna), `CAP-A` (Aurélie, David, Léna, Malo), `CAP-C` (Aurélie, David, Léna), `SOI-A` (Aurélie, David, Léna) |
| Brevets sur moins de trois épaules | `TAB-C`, `LIN-A`, `LOG-C`, `ATE-A`, `SOI-C` : deux ; `LIN-C`, `ATE-C` : une ; `ENT-A`, `ENT-C`, `ECR-A`, `ECR-C` : aucune |
| Brevets ouverts par l'âge | Léna 24, Malo 16, Zoé 0 (7 ans le 19 juillet 2027) |
| Zoé, « fait seul » sur `ATE-A-1` | refusé, code `age` : « Ce geste s'ouvre à 7 ans : force : visser, pomper ; outils sans lame. D'ici là, tu peux le voir et le faire avec quelqu'un. » |
| Léna, « je me sens prêt » pour `CAP-P` | absent : il lui manque les gestes `CAP-P` et deux gestes du Cap transmis ; son seul apprenti possible est Malo |
| Saison | n° 1, du 4 janvier au 4 avril, objectif 8 sur 16 ; visée affichée : « le Linge Compagnon sur trois épaules » (champ facultatif `saison.vise: ["LIN-C"]`) ; ouvrage `o7` |
| Meneur du premier Établi | Malo (tour : Malo, Léna, Aurélie, David) |

Particularités d'écran. Zoé ne lit pas : dans son carnet, chaque geste et
chaque pli porte le pictogramme de son métier en 32 px et la pastille des
quarts ; les libellés restent présents pour qui lit à sa place. Léna
n'ouvre pas son carnet : depuis la carte, « Demander le chef-d'œuvre sans
le carnet » est son chemin ordinaire.

## 10. Ce qui est simulé

| Dans la vraie vie de l'option | Dans le démonstrateur |
|---|---|
| Le carnet de papier de Tom, ses gommettes à QR code, ses quarts coloriés, reportés à l'Établi | La saisie se fait directement à la place de Tom ; son carnet porte la mention « Carnet de papier, reporté à l'Établi ». Aucune caméra, aucun QR code. |
| Le tableau de liège et ses post-it, lus par la caméra de la tablette | Le tableau à trois colonnes de la Maison (tablette) ou la liste de plaques (téléphone). C'est l'écran qui fait foi. |
| Le porte-clés mural, une clé en bois par brevet, à l'envers en reprise | Le dessin des clés du trousseau. |
| L'impression du « Livre de la maison » | Un aperçu de page à l'écran, daté « Imprimé le 7 octobre 2027 ». Aucun appel à l'impression du navigateur. |
| Les notifications | Il n'y en a pas, par conception : l'option n'envoie rien, et le démonstrateur non plus. Le récit de la crise (pas 23) le dit dans sa légende. |
| La synchronisation entre appareils, les comptes | Un seul navigateur, un seul état, `localStorage`. « Qui tient le téléphone ? » remplace l'identification. |
| Un mémo vocal ou une photo | L'option n'en prévoit pas : mercis, récits et phrases du témoin sont des textes courts saisis au clavier. Ni micro ni caméra. |
| Le temps qui passe | La date simulée de la régie ; cinq moments fixes dans la journée, pas d'horloge. « Jour suivant » et « Semaine suivante » en mode Libre ; `saut` en mode Récit. |
| La durée de l'Établi (15 à 20 minutes) | Un paramètre de l'événement de clôture ; aucun chronomètre. |
| Le minuteur d'écran | Aucun minuteur réel : le pli `minuteur` se coche. |
| L'installation (30 minutes) et la reconnaissance d'acquis | Déjà faites : l'état initial est la fin de J0, et le bloc « Reconnu à l'installation » en montre le résultat. |
| Le père de Tom, la voisine de Mamie Jo | Hors système : ils n'apparaissent que dans les légendes et les textes. |
| Ce qui s'est passé entre deux scènes éloignées du récit | Résumé par un correctif (§ 4.11), vérifié par le script de rejeu. |

## 11. Critères d'acceptation

### Contrat commun

1. `index.html` s'ouvre en `file://`, sans serveur ni étape de construction ; `node --test tests/` passe.
2. La barre de régie est conforme : mention « Démonstrateur — famille fictive », date simulée, Récit / Libre, « ◀ Précédent », « Suivant ▶ » avec « 7 / 35 », « Aller à… » (J0, les jours de la semaine 1, mois 1, 3, 6, 12), « Jour suivant » et « Semaine suivante » en mode Libre, « Réinitialiser » (panneau intégré : « Les Garnier, depuis J0 » ou « Les Lefèvre, mode Libre »).
3. Aucun `alert`, `confirm`, `prompt`, impression ni ouverture de fenêtre ; aucun accès au micro ni à la caméra ; `localStorage` protégé.
4. À 390 × 844 : aucun défilement horizontal, cibles d'au moins 44 px, focus visible, mouvements coupés avec `prefers-reduced-motion`. À 1180 × 820 : navigation en colonne, Maison sur deux colonnes, tableau de liège à trois colonnes.

### Moteur

5. Un test rejoue les 35 pas : aucun événement refusé, et après chaque pas `resume(etat)` égale, chaîne pour chaîne, l'« État attendu » de la section 7.
6. État initial : Élodie 10 brevets et 11 clés actives, 64 gestes au troisième quart ; Tom ◔ 0 · ◑ 1 · ◕ 6 ; Charpente 0 sur 16 ; charge d'Élodie 11 h ; semaine 1 de Tom : 5 jours, 75, 75, plafond 112.
7. Semaine 1 (pas 15) : tenu 65 minutes, relève 10 ; table 4 sur 4, débarras 3 sur 4 avec une relève, tri 3 sur 3 ; plis de Tom 5 et 3 sur 30, d'Élodie 6 et 3 sur 30 ; Tom ◔ 1 · ◑ 3 · ◕ 7.
8. « Pas encore » ne laisse aucune trace : l'état après l'événement est identique, champ pour champ, à l'état d'avant la demande.
9. Charpente : 1 sur 16 au pas 18, 2 au pas 21, 3 au pas 26, 4 au pas 28, 6 au pas 30, 7 au pas 31, 9 au pas 32, 11 au pas 34.
10. Charge d'Élodie : 11 h jusqu'au pas 17 ; 9 h 45 aux pas 18 et 19 ; 9 h 35 des pas 20 à 29 ; 9 h 30 des pas 30 à 33 ; 9 h 15 aux pas 34 et 35.
11. Refus vérifiés un par un : second « fait seul » le même jour ; « fait seul » sous le seuil d'âge ; « fait seul » sur un geste de routine ; quatrième pli ; pli coché deux fois ; plaque non due (table, vendredi 8 janvier) ; relève par le titulaire ; poste au-delà du plafond ; usage avant huit semaines ; témoin enfant pour un brevet ▲ ; reprise constatée avec deux oublis ; incident constaté par un enfant sur la clé d'un autre enfant.
12. Clé à seuil : au pas 32, `pain` est « attend l'âge » ; au pas 33, elle est active, sans autre événement que `jour_suivant`.
13. Reprise : au pas 28, la clé des feux d'Élodie est en reprise, son brevet et la Charpente inchangés ; au pas 29, elle est active.
14. Lefèvre : les valeurs du tableau du § 9.12 (charges 35, 105, 140 ; 12 h 50 et 8 h 35 ; Charpente 5 sur 16 avec un seuil de 3 ; refus d'âge pour Zoé) ; `phraseEquite(malo, lena, pain)` rend la phrase du § 4.7, mot pour mot.
15. « Semaine suivante », depuis le pas 15 : la date passe au dimanche 17 janvier, toutes les plaques dues sont tenues, les plis en cours ont avancé d'autant de jours prévus, un Établi est compté.

### Écrans, en mode Récit

16. Pas 1 : le carnet d'Élodie montre « Dix brevets reconnus » et « Passeuse : zéro ».
17. Pas 4 : la Charpente affiche « 0 sur 16 », dix assemblages hachurés aux initiales « É », six vides.
18. Pas 9 : la pastille de « mettre et débarrasser une table » montre trois quarts ; le lave-vaisselle indique « seul 2 sur 3 ».
19. Pas 10 : la plaque du débarras est dans l'état « relève », avec le poinçon d'Élodie.
20. Pas 12 : l'Établi est au quatrième temps ; les plantes apparaissent « à partir de lundi » ; la jauge de la semaine à venir indique 100 minutes, repère 105, plafond 157.
21. Pas 18 puis 19 : la clé du goûter est « à remettre », puis active avec un ruban vert ; la Charpente passe à « 1 sur 16 » dès le pas 18.
22. Pas 21 : aucun écran ne mentionne la première tentative d'Élodie ; son brevet d'Atelier porte la phrase « J'ai vu que tu as vérifié avec le pouce. »
23. Pas 22 : les plaques de la table, du débarras et du tri ont disparu ; la ligne « Usages de la maison » les nomme.
24. Pas 24 : l'Établi est ouvert en mode reprise : son titre est « Reprendre où on en était », aucun compte des semaines 9 et 10 n'est affiché, et la table, le débarras et le tri sont annoncés « à partir de lundi ». En mode Libre, depuis le pas 23, l'ouverture ne propose que ce bouton.
25. Pas 28 : dans le trousseau d'Élodie, la clé des feux est dessinée à l'envers, ruban orange, avec « Le brevet reste. »
26. Pas 31 (étape 2) : la Maison n'a plus les zones « La semaine » ni « Les usages » ; hors de l'Établi, la feuille d'un geste dit « Les quarts ne se saisissent plus qu'à l'Établi. »
27. Pas 32 : le trousseau de Tom affiche « Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. Le 21 septembre 2027. »
28. Pas 34 : le Livre de la maison liste quatre usages et « Imprimé le 7 octobre 2027 ». Pas 35 : la Maison est la page de sommeil, avec « Rouvrir pour une envie nouvelle ».

### Ton et forme

29. Aucun écran n'affiche un nombre de gestes ni de brevets par personne ; aucun classement, aucun point, aucun pourcentage de progression.
30. Aucun des mots « bravo », « super », « félicitations », « gagné », « récompense » n'apparaît ; aucun confetti, aucune mascotte, aucun avatar.
31. Chaque état se lit sans la couleur : quarts par leur forme, clés par leur position et leur trait, plaques par leur colonne ou leur motif, niveaux par leur nom.
32. Les couleurs de texte respectent les contrastes de la section 6 (4,5 au moins pour le texte, 3 au moins pour les traits porteurs de sens).

### Mode Libre

33. Depuis J0, en tenant le téléphone à la place de Tom, on peut cocher un pli, tenir une plaque, poser les trois premiers quarts d'un geste sur trois jours, répondre à « Qui t'a montré ? », et voir le quatrième quart apparaître dans le carnet d'Élodie.
34. On peut mener un Établi entier, temps par temps, et retrouver à la Maison, le lundi suivant, les postes choisis.
35. On peut demander un chef-d'œuvre, changer de personne, attester « pas encore » puis « acquis », remettre la clé à l'Établi.
36. Le jeu de données des Lefèvre se charge depuis « Réinitialiser » ; le carnet de Zoé est lisible par pictogrammes ; la Charpente montre un seuil de trois épaules.
