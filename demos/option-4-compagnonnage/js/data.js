/* Le Compagnonnage — données du démonstrateur.
 *
 * Catalogues (métiers, brevets, gestes, clés, postes, plis, ouvrages), familles
 * fictives et scénario du mode Récit. Source : le dossier de réalisation
 * (docs/conception/realisation/option-4-dossier.md), sections 3, 7 et 9.
 * Aucune logique ici : les règles sont dans engine.js.
 */
(function (racine) {
  "use strict";

  // ---------------------------------------------------------------- § 9.1
  var METIERS = [
    { id: "TAB", nom: "la Table", de: "de la Table", court: "Tab" },
    { id: "LIN", nom: "le Linge", de: "du Linge", court: "Lin" },
    { id: "LOG", nom: "le Logis", de: "du Logis", court: "Log" },
    { id: "ATE", nom: "l'Atelier", de: "de l'Atelier", court: "Ate" },
    { id: "CAP", nom: "le Cap", de: "du Cap", court: "Cap" },
    { id: "SOI", nom: "le Soin", de: "du Soin", court: "Soi" },
    { id: "ENT", nom: "l'Entente", de: "de l'Entente", court: "Ent" },
    { id: "ECR", nom: "les Écrans", de: "des Écrans", court: "Écr" },
  ];

  // Seuils d'âge par défaut : 7, 9, 11 ans. Couleur du ruban des clés (D30).
  var NIVEAUX = {
    A: { nom: "Apprenti", seuil: 7, ruban: "vert" },
    C: { nom: "Compagnon", seuil: 9, ruban: "rouge" },
    P: { nom: "Passeur", seuil: 11, ruban: "nuit" }
  };

  // ---------------------------------------------------------------- § 9.2
  // adulte : témoin adulte obligatoire (▲). attestation : "ouvrage", "recits"
  // ou "ouvrage+recits". duree : jours du chef-d'œuvre quand il s'étale.
  var BREVETS = [
    { id: "TAB-A", metier: "TAB", niveau: "A", adulte: false, attestation: "ouvrage", duree: 0, raison: "taille : atteindre le plan de travail et le placard ; aucun feu", chef_oeuvre: "le goûter de la maisonnée, servi et rangé" },
    { id: "TAB-C", metier: "TAB", niveau: "C", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : plaques chaudes, eau bouillante, lame", chef_oeuvre: "un dîner simple et complet, cuisine rendue propre" },
    { id: "TAB-P", metier: "TAB", niveau: "P", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : four ; et un budget à tenir", chef_oeuvre: "un repas d'invités prévu, acheté et cuisiné" },
    { id: "LIN-A", metier: "LIN", niveau: "A", adulte: false, attestation: "ouvrage", duree: 0, raison: "taille : atteindre la penderie et le panier", chef_oeuvre: "une lessive pliée et rangée, la sienne et celle d'un autre" },
    { id: "LIN-C", metier: "LIN", niveau: "C", adulte: false, attestation: "ouvrage", duree: 0, raison: "taille et force : charger le tambour, étendre en hauteur, lire une étiquette", chef_oeuvre: "une lessive menée du panier à l'armoire" },
    { id: "LIN-P", metier: "LIN", niveau: "P", adulte: true, attestation: "ouvrage", duree: 7, raison: "danger : fer chaud, aiguille, détachants", chef_oeuvre: "tenir le linge de la maison une semaine" },
    { id: "LOG-A", metier: "LOG", niveau: "A", adulte: false, attestation: "ouvrage", duree: 0, raison: "force : porter un sac de tri, manier le balai", chef_oeuvre: "le séjour prêt à recevoir quelqu'un" },
    { id: "LOG-C", metier: "LOG", niveau: "C", adulte: false, attestation: "ouvrage", duree: 0, raison: "force et taille : manœuvrer l'aspirateur, porter la poubelle", chef_oeuvre: "une pièce nettoyée de fond en comble" },
    { id: "LOG-P", metier: "LOG", niveau: "P", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : produits ménagers", chef_oeuvre: "mener « l'heure du logis » de la maisonnée" },
    { id: "ATE-A", metier: "ATE", niveau: "A", adulte: false, attestation: "ouvrage", duree: 0, raison: "force : visser, pomper ; outils sans lame", chef_oeuvre: "les vélos de la maison remis en état de rouler" },
    { id: "ATE-C", metier: "ATE", niveau: "C", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : scie, courant électrique", chef_oeuvre: "un objet utile fabriqué ou réparé" },
    { id: "ATE-P", metier: "ATE", niveau: "P", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : outil électrique", chef_oeuvre: "un chantier mené du plan au rangement" },
    { id: "CAP-A", metier: "CAP", niveau: "A", adulte: false, attestation: "ouvrage", duree: 5, raison: "lecture de l'heure et de l'emploi du temps", chef_oeuvre: "une semaine d'école sans aucun rappel" },
    { id: "CAP-C", metier: "CAP", niveau: "C", adulte: false, attestation: "ouvrage", duree: 7, raison: "anticiper sur une semaine entière ; compter son argent", chef_oeuvre: "une semaine chargée organisée seul" },
    { id: "CAP-P", metier: "CAP", niveau: "P", adulte: true, attestation: "ouvrage", duree: 0, raison: "danger : la rue, les trajets, l'argent ; âge de l'entrée au collège", chef_oeuvre: "une sortie préparée et conduite" },
    { id: "SOI-A", metier: "SOI", niveau: "A", adulte: false, attestation: "recits", duree: 0, raison: "toilette en autonomie ; soins sans gravité", chef_oeuvre: "trois récits confirmés" },
    { id: "SOI-C", metier: "SOI", niveau: "C", adulte: false, attestation: "ouvrage+recits", duree: 0, raison: "sang-froid : donner une adresse, lire un thermomètre ; eau chaude", chef_oeuvre: "récits confirmés ; appel de secours joué, téléphone éteint" },
    { id: "SOI-P", metier: "SOI", niveau: "P", adulte: true, attestation: "ouvrage", duree: 0, raison: "responsabilité d'un plus petit que soi", chef_oeuvre: "une demi-journée auprès de quelqu'un, qui la raconte" },
    { id: "ENT-A", metier: "ENT", niveau: "A", adulte: false, attestation: "recits", duree: 0, raison: "âge où l'on sait parler de soi en « je »", chef_oeuvre: "récits confirmés par l'autre personne" },
    { id: "ENT-C", metier: "ENT", niveau: "C", adulte: false, attestation: "ouvrage+recits", duree: 0, raison: "tenir un accord dans la durée ; mener une réunion", chef_oeuvre: "un Établi mené de bout en bout, plus les récits" },
    { id: "ENT-P", metier: "ENT", niveau: "P", adulte: false, attestation: "ouvrage", duree: 0, raison: "se mettre à la place de deux personnes à la fois", chef_oeuvre: "une soirée ou une sortie organisée pour tous" },
    { id: "ECR-A", metier: "ECR", niveau: "A", adulte: false, attestation: "ouvrage", duree: 14, raison: "lecture d'un minuteur", chef_oeuvre: "deux semaines sans qu'un adulte regarde l'heure" },
    { id: "ECR-C", metier: "ECR", niveau: "C", adulte: false, attestation: "ouvrage", duree: 7, raison: "planifier sur une semaine ; lire d'un œil critique", chef_oeuvre: "une semaine d'enveloppe tenue, bilan fait soi-même" },
    { id: "ECR-P", metier: "ECR", niveau: "P", adulte: false, attestation: "ouvrage", duree: 0, raison: "comptes personnels ; âge de l'entrée au collège", chef_oeuvre: "un album ou un montage utile à la maison" },
  ];

  // ---------------------------------------------------------------- § 9.3
  // type : "ordinaire" (trois « seul » à trois jours différents), "routine"
  // (le pli nommé, une fois pris), "recit" (trois récits confirmés).
  var GESTES = [
    { id: "TAB-A-1", brevet: "TAB-A", libelle: "mettre et débarrasser une table complète", type: "ordinaire" },
    { id: "TAB-A-2", brevet: "TAB-A", libelle: "préparer un goûter froid, fruit lavé et coupé", type: "ordinaire" },
    { id: "TAB-A-3", brevet: "TAB-A", libelle: "se servir du micro-ondes et du grille-pain", type: "ordinaire" },
    { id: "TAB-A-4", brevet: "TAB-A", libelle: "remplir et vider le lave-vaisselle", type: "ordinaire" },
    { id: "TAB-C-1", brevet: "TAB-C", libelle: "cuire et égoutter des pâtes ou du riz", type: "ordinaire" },
    { id: "TAB-C-2", brevet: "TAB-C", libelle: "cuire un œuf ou une omelette", type: "ordinaire" },
    { id: "TAB-C-3", brevet: "TAB-C", libelle: "couper des légumes au couteau d'office", type: "ordinaire" },
    { id: "TAB-C-4", brevet: "TAB-C", libelle: "suivre une recette écrite jusqu'au bout", type: "ordinaire" },
    { id: "TAB-P-1", brevet: "TAB-P", libelle: "se servir du four", type: "ordinaire" },
    { id: "TAB-P-2", brevet: "TAB-P", libelle: "composer trois menus et leur liste de courses", type: "ordinaire" },
    { id: "TAB-P-3", brevet: "TAB-P", libelle: "cuisiner des restes", type: "ordinaire" },
    { id: "TAB-P-4", brevet: "TAB-P", libelle: "cadencer un repas", type: "ordinaire" },
    { id: "LIN-A-1", brevet: "LIN-A", libelle: "mettre son linge au panier, clair et foncé séparés", type: "routine", pli: "linge" },
    { id: "LIN-A-2", brevet: "LIN-A", libelle: "plier et ranger son linge propre", type: "ordinaire" },
    { id: "LIN-A-3", brevet: "LIN-A", libelle: "préparer sa tenue du lendemain selon la météo", type: "routine", pli: "tenue" },
    { id: "LIN-A-4", brevet: "LIN-A", libelle: "faire son lit", type: "ordinaire" },
    { id: "LIN-C-1", brevet: "LIN-C", libelle: "lire les étiquettes et trier", type: "ordinaire" },
    { id: "LIN-C-2", brevet: "LIN-C", libelle: "lancer une machine (programme, dose)", type: "ordinaire" },
    { id: "LIN-C-3", brevet: "LIN-C", libelle: "étendre sans plis", type: "ordinaire" },
    { id: "LIN-C-4", brevet: "LIN-C", libelle: "changer ses draps", type: "ordinaire" },
    { id: "LIN-P-1", brevet: "LIN-P", libelle: "repasser une pièce simple", type: "ordinaire" },
    { id: "LIN-P-2", brevet: "LIN-P", libelle: "recoudre un bouton", type: "ordinaire" },
    { id: "LIN-P-3", brevet: "LIN-P", libelle: "détacher", type: "ordinaire" },
    { id: "LIN-P-4", brevet: "LIN-P", libelle: "planifier les machines d'une semaine", type: "ordinaire" },
    { id: "LOG-A-1", brevet: "LOG-A", libelle: "ranger sa chambre (sol libre, lit fait)", type: "ordinaire" },
    { id: "LOG-A-2", brevet: "LOG-A", libelle: "trier les déchets et descendre le tri", type: "ordinaire" },
    { id: "LOG-A-3", brevet: "LOG-A", libelle: "passer l'éponge et balayer sous la table", type: "ordinaire" },
    { id: "LOG-A-4", brevet: "LOG-A", libelle: "remettre une pièce commune en état en cinq minutes", type: "ordinaire" },
    { id: "LOG-C-1", brevet: "LOG-C", libelle: "passer l'aspirateur", type: "ordinaire" },
    { id: "LOG-C-2", brevet: "LOG-C", libelle: "nettoyer lavabo et miroir", type: "ordinaire" },
    { id: "LOG-C-3", brevet: "LOG-C", libelle: "sortir les poubelles et remettre un sac", type: "ordinaire" },
    { id: "LOG-C-4", brevet: "LOG-C", libelle: "aérer et faire les poussières", type: "ordinaire" },
    { id: "LOG-P-1", brevet: "LOG-P", libelle: "nettoyer les WC et la douche", type: "ordinaire" },
    { id: "LOG-P-2", brevet: "LOG-P", libelle: "laver un sol", type: "ordinaire" },
    { id: "LOG-P-3", brevet: "LOG-P", libelle: "organiser un rangement et trier ce qu'on donne", type: "ordinaire" },
    { id: "LOG-P-4", brevet: "LOG-P", libelle: "répartir un ménage à plusieurs", type: "ordinaire" },
    { id: "ATE-A-1", brevet: "ATE-A", libelle: "arroser les plantes ou nourrir un animal selon son besoin", type: "ordinaire" },
    { id: "ATE-A-2", brevet: "ATE-A", libelle: "visser, dévisser, changer des piles", type: "ordinaire" },
    { id: "ATE-A-3", brevet: "ATE-A", libelle: "gonfler un pneu ou un ballon", type: "ordinaire" },
    { id: "ATE-A-4", brevet: "ATE-A", libelle: "ranger chaque outil à sa place", type: "ordinaire" },
    { id: "ATE-C-1", brevet: "ATE-C", libelle: "mesurer, tracer, scier un tasseau à la main", type: "ordinaire" },
    { id: "ATE-C-2", brevet: "ATE-C", libelle: "réparer une crevaison", type: "ordinaire" },
    { id: "ATE-C-3", brevet: "ATE-C", libelle: "changer une ampoule, courant coupé", type: "ordinaire" },
    { id: "ATE-C-4", brevet: "ATE-C", libelle: "semer et repiquer, ou nettoyer le poulailler", type: "ordinaire" },
    { id: "ATE-P-1", brevet: "ATE-P", libelle: "se servir de la perceuse-visseuse", type: "ordinaire" },
    { id: "ATE-P-2", brevet: "ATE-P", libelle: "monter un meuble d'après sa notice", type: "ordinaire" },
    { id: "ATE-P-3", brevet: "ATE-P", libelle: "trouver une panne simple (siphon, chaîne)", type: "ordinaire" },
    { id: "ATE-P-4", brevet: "ATE-P", libelle: "chiffrer un petit chantier", type: "ordinaire" },
    { id: "CAP-A-1", brevet: "CAP-A", libelle: "tenir sa routine du matin sans rappel", type: "routine", pli: "matin" },
    { id: "CAP-A-2", brevet: "CAP-A", libelle: "tenir sa routine du soir", type: "routine", pli: "soir" },
    { id: "CAP-A-3", brevet: "CAP-A", libelle: "faire son cartable avec l'emploi du temps", type: "routine", pli: "cartable" },
    { id: "CAP-A-4", brevet: "CAP-A", libelle: "lire l'heure et partir à l'heure", type: "ordinaire" },
    { id: "CAP-C-1", brevet: "CAP-C", libelle: "se mettre seul à ses devoirs et dire quand on a besoin d'aide", type: "routine", pli: "devoirs" },
    { id: "CAP-C-2", brevet: "CAP-C", libelle: "tenir l'agenda de sa semaine", type: "ordinaire" },
    { id: "CAP-C-3", brevet: "CAP-C", libelle: "tenir ses comptes d'argent de poche", type: "ordinaire" },
    { id: "CAP-C-4", brevet: "CAP-C", libelle: "préparer son sac (sport, week-end)", type: "ordinaire" },
    { id: "CAP-P-1", brevet: "CAP-P", libelle: "faire seul un trajet connu", type: "ordinaire" },
    { id: "CAP-P-2", brevet: "CAP-P", libelle: "faire une course avec une liste et un budget", type: "ordinaire" },
    { id: "CAP-P-3", brevet: "CAP-P", libelle: "planifier un travail long sur plusieurs jours", type: "ordinaire" },
    { id: "CAP-P-4", brevet: "CAP-P", libelle: "téléphoner ou écrire à un adulte pour régler une affaire", type: "ordinaire" },
    { id: "SOI-A-1", brevet: "SOI-A", libelle: "se laver entièrement seul", type: "ordinaire" },
    { id: "SOI-A-2", brevet: "SOI-A", libelle: "nettoyer une écorchure et poser un pansement", type: "ordinaire" },
    { id: "SOI-A-3", brevet: "SOI-A", libelle: "dire qu'on a faim, froid, sommeil", type: "recit" },
    { id: "SOI-A-4", brevet: "SOI-A", libelle: "demander à qui va mal : « de l'aide, un câlin, ou qu'on te laisse ? »", type: "recit" },
    { id: "SOI-C-1", brevet: "SOI-C", libelle: "appeler les secours (15, 112 : qui, où, quoi)", type: "ordinaire" },
    { id: "SOI-C-2", brevet: "SOI-C", libelle: "s'occuper d'un malade (eau, couverture, thermomètre)", type: "ordinaire" },
    { id: "SOI-C-3", brevet: "SOI-C", libelle: "préparer une boisson chaude ou une bouillotte", type: "ordinaire" },
    { id: "SOI-C-4", brevet: "SOI-C", libelle: "écouter sans couper ni conseiller", type: "recit" },
    { id: "SOI-P-1", brevet: "SOI-P", libelle: "garder un plus petit trente minutes", type: "ordinaire" },
    { id: "SOI-P-2", brevet: "SOI-P", libelle: "accompagner une personne âgée ou fatiguée", type: "recit" },
    { id: "SOI-P-3", brevet: "SOI-P", libelle: "voir ce dont quelqu'un a besoin et le proposer", type: "recit" },
    { id: "SOI-P-4", brevet: "SOI-P", libelle: "premiers gestes (saignement, brûlure)", type: "ordinaire" },
    { id: "ENT-A-1", brevet: "ENT-A", libelle: "dire ce qui ne va pas en « je », sans crier ni taper", type: "recit" },
    { id: "ENT-A-2", brevet: "ENT-A", libelle: "demander une pause et revenir", type: "recit" },
    { id: "ENT-A-3", brevet: "ENT-A", libelle: "s'excuser et réparer par un geste concret", type: "recit" },
    { id: "ENT-A-4", brevet: "ENT-A", libelle: "attendre son tour de parole", type: "recit" },
    { id: "ENT-C-1", brevet: "ENT-C", libelle: "chercher deux solutions avec l'autre et en choisir une", type: "recit" },
    { id: "ENT-C-2", brevet: "ENT-C", libelle: "négocier un tour ou un partage et s'y tenir", type: "recit" },
    { id: "ENT-C-3", brevet: "ENT-C", libelle: "dire non sans blesser, entendre un non", type: "recit" },
    { id: "ENT-C-4", brevet: "ENT-C", libelle: "mener l'Établi", type: "ordinaire" },
    { id: "ENT-P-1", brevet: "ENT-P", libelle: "aider deux personnes à se parler, à leur demande", type: "recit" },
    { id: "ENT-P-2", brevet: "ENT-P", libelle: "proposer une règle et la défendre", type: "ordinaire" },
    { id: "ENT-P-3", brevet: "ENT-P", libelle: "organiser un moment commun", type: "ordinaire" },
    { id: "ENT-P-4", brevet: "ENT-P", libelle: "accueillir un invité", type: "ordinaire" },
    { id: "ECR-A-1", brevet: "ECR-A", libelle: "lancer soi-même le minuteur", type: "routine", pli: "minuteur" },
    { id: "ECR-A-2", brevet: "ECR-A", libelle: "s'arrêter à la sonnerie", type: "routine", pli: "minuteur" },
    { id: "ECR-A-3", brevet: "ECR-A", libelle: "ranger l'appareil à sa place de charge, hors de la chambre", type: "routine", pli: "appareil" },
    { id: "ECR-A-4", brevet: "ECR-A", libelle: "demander avant d'installer ou d'acheter", type: "ordinaire" },
    { id: "ECR-C-1", brevet: "ECR-C", libelle: "répartir son temps d'écran sur la semaine", type: "ordinaire" },
    { id: "ECR-C-2", brevet: "ECR-C", libelle: "choisir à l'avance ce qu'on va regarder", type: "ordinaire" },
    { id: "ECR-C-3", brevet: "ECR-C", libelle: "reconnaître une publicité, un piège à clic, un inconnu", type: "ordinaire" },
    { id: "ECR-C-4", brevet: "ECR-C", libelle: "régler un appareil (mode nuit, limite)", type: "ordinaire" },
    { id: "ECR-P-1", brevet: "ECR-P", libelle: "tenir son propre contrat d'écran et en faire le bilan honnête", type: "ordinaire" },
    { id: "ECR-P-2", brevet: "ECR-P", libelle: "protéger ses comptes et l'image des autres", type: "ordinaire" },
    { id: "ECR-P-3", brevet: "ECR-P", libelle: "dire ce qui met mal à l'aise, bloquer, signaler", type: "ordinaire" },
    { id: "ECR-P-4", brevet: "ECR-P", libelle: "créer ou apprendre avec un écran", type: "ordinaire" },
  ];

  // ---------------------------------------------------------------- § 9.4
  // age : 0 = le brevet suffit ; sinon clé « à seuil » (brevet et âge).
  var CLES = [
    { id: "gouter", nom: "du goûter", brevet: "TAB-A", age: 0, raison: "", droit: "se faire son goûter seul, sans demander", tenue: "plan de travail rendu propre" },
    { id: "feux", nom: "des feux", brevet: "TAB-C", age: 9, raison: "danger : le feu", droit: "plaques seul, un adulte dans le logement ; un dîner par semaine à soi", tenue: "cuisine rendue ; le dîner a lieu" },
    { id: "four", nom: "du four", brevet: "TAB-P", age: 11, raison: "danger : le four ; un budget", droit: "four seul ; deux menus de la semaine à soi ; inviter un ami à dîner", tenue: "courses dans le budget" },
    { id: "penderie", nom: "de la penderie", brevet: "LIN-A", age: 0, raison: "", droit: "choisir sa tenue chaque jour ; armoire rangée à sa façon", tenue: "linge au panier" },
    { id: "machine", nom: "de la machine", brevet: "LIN-C", age: 0, raison: "", droit: "lancer une machine quand on en a besoin", tenue: "étendre ce qu'on a lancé" },
    { id: "garderobe", nom: "de la garde-robe", brevet: "LIN-P", age: 11, raison: "un budget à tenir", droit: "choisir ses vêtements à l'achat, dans le budget fixé par les parents", tenue: "entretenir ce qu'on a choisi" },
    { id: "chambre", nom: "de la chambre", brevet: "LOG-A", age: 0, raison: "", droit: "on frappe avant d'entrer ; les adultes n'y rangent plus", tenue: "sol libre le jour de l'aspirateur" },
    { id: "decor", nom: "du décor", brevet: "LOG-C", age: 0, raison: "", droit: "disposer et décorer sa chambre ; un coin à soi dans le séjour", tenue: "remettre en état après usage" },
    { id: "lieux", nom: "des lieux", brevet: "LOG-P", age: 11, raison: "recevoir engage toute la maison", droit: "recevoir un ami à dormir ; une voix sur l'aménagement des pièces communes", tenue: "préparer et remettre en état soi-même" },
    { id: "caisse", nom: "de la caisse", brevet: "ATE-A", age: 0, raison: "", droit: "outils simples en accès libre ; une plante ou une bête à son nom", tenue: "outils rangés, bête nourrie" },
    { id: "etabli", nom: "de l'établi", brevet: "ATE-C", age: 9, raison: "danger : outils tranchants", droit: "marteau, scie à main, clés, un adulte dans le logement ; régler son vélo", tenue: "atelier rangé" },
    { id: "chantier", nom: "du chantier", brevet: "ATE-P", age: 11, raison: "danger : outil électrique ; un budget", droit: "perceuse ; un projet à soi avec un budget de matériel", tenue: "chantier fini et nettoyé" },
    { id: "matin", nom: "du matin", brevet: "CAP-A", age: 0, raison: "", droit: "plus aucun rappel d'adulte, matin et soir ; quinze minutes de lecture, lumière éteinte par soi", tenue: "être prêt à l'heure" },
    { id: "agenda", nom: "de l'agenda", brevet: "CAP-C", age: 0, raison: "", droit: "choisir l'heure de ses devoirs ; argent de poche dépensé sans avis", tenue: "devoirs faits avant le dîner" },
    { id: "pain", nom: "du pain", brevet: "CAP-C", age: 10, raison: "la rue : traverser et payer seul", droit: "course d'appoint seul, trajet de moins de dix minutes", tenue: "rapporter la monnaie, rentrer directement" },
    { id: "porte", nom: "de la porte", brevet: "CAP-P", age: 11, raison: "la rue ; âge de l'entrée au collège", droit: "la clé du logement ; trajets connus seul", tenue: "prévenir au départ et à l'arrivée" },
    { id: "bains", nom: "de la salle de bains", brevet: "SOI-A", age: 0, raison: "", droit: "porte fermée ; trousse à pansements en accès libre", tenue: "salle de bains rendue" },
    { id: "quartdheure", nom: "du quart d'heure", brevet: "SOI-C", age: 9, raison: "être seul demande du sang-froid", droit: "rester seul au logement 15 à 30 minutes", tenue: "porte fermée, téléphone à portée" },
    { id: "garde", nom: "de la garde", brevet: "SOI-P", age: 12, raison: "responsabilité d'un plus petit", droit: "garder un plus petit trente minutes", tenue: "ne jamais le laisser seul" },
    { id: "pause", nom: "de la pause", brevet: "ENT-A", age: 0, raison: "", droit: "dire « pause » dans une dispute, même avec un adulte, et être laissé tranquille dix minutes", tenue: "revenir en parler" },
    { id: "adeux", nom: "du à-deux", brevet: "ENT-C", age: 0, raison: "", droit: "régler un désaccord sans qu'un adulte s'en mêle, sauf appel", tenue: "pas de coups ; tenir l'accord" },
    { id: "regle", nom: "de la règle", brevet: "ENT-P", age: 0, raison: "", droit: "toute règle qu'on propose est mise à l'essai deux semaines ; une sortie de famille par saison", tenue: "bilan de l'essai à l'Établi" },
    { id: "minuteur", nom: "du minuteur", brevet: "ECR-A", age: 0, raison: "", droit: "gérer seul son créneau : aucun adulte ne surveille l'heure", tenue: "appareil rangé à la sonnerie" },
    { id: "enveloppe", nom: "de l'enveloppe", brevet: "ECR-C", age: 0, raison: "", droit: "temps d'écran de la semaine réparti à sa guise, dans les plages permises", tenue: "bilan le jour de l'Établi" },
    { id: "code", nom: "du code", brevet: "ECR-P", age: 12, raison: "comptes personnels", droit: "son propre code ; une voix sur le contrat d'écran, parents compris", tenue: "parler de ce qui dérange" },
  ];

  // ---------------------------------------------------------------- § 9.5
  // exigence : brevet (ou clé active) qui dispense de doublure.
  var POSTES = [
    { id: "table", nom: "Table du dîner", court: "la table", plaque: "Table", age_min: 7, duree: 5, jours: [1, 2, 3, 4, 5, 6, 7], moment: "soir", exigence: { brevet: "TAB-A" }, critere: "assiettes, verres, couverts, eau et pain pour chaque convive, avant qu'on s'assoie" },
    { id: "debarras", nom: "Débarrasser, lancer le lave-vaisselle", court: "le débarras", plaque: "Débarras", age_min: 7, duree: 10, jours: [1, 2, 3, 4, 5], moment: "soir", exigence: { brevet: "TAB-A" }, critere: "table vide et essuyée, lave-vaisselle chargé et lancé s'il est plein" },
    { id: "gouter", nom: "Goûter de la maisonnée", court: "le goûter", plaque: "Goûter", age_min: 7, duree: 15, jours: [3, 6], moment: "apres_ecole", exigence: { brevet: "TAB-A" }, critere: "goûter servi pour chacun, plan de travail rendu propre" },
    { id: "diner", nom: "Le dîner d'un soir", court: "le dîner", plaque: "Dîner", age_min: 9, duree: 40, jours: [2], moment: "soir", exigence: { brevet: "TAB-C" }, critere: "un plat et un accompagnement servis à l'heure, cuisine rendue" },
    { id: "menus", nom: "Menus et liste de courses", court: "les menus", plaque: "Menus", age_min: 11, duree: 20, jours: [6], moment: "journee", exigence: { brevet: "TAB-P" }, critere: "trois menus écrits et la liste de courses qui va avec, avant les courses" },
    { id: "machine", nom: "Trier et lancer une machine", court: "la machine", plaque: "Machine", age_min: 9, duree: 10, jours: [3, 6], moment: "journee", exigence: { brevet: "LIN-C" }, critere: "linge trié, bon programme, bonne dose, machine lancée" },
    { id: "etendre", nom: "Étendre, plier, distribuer", court: "le linge à étendre", plaque: "Étendre", age_min: 7, duree: 15, jours: [3, 6], moment: "journee", exigence: { brevet: "LIN-A" }, critere: "rien ne reste dans le tambour ; linge sec plié et posé sur chaque lit" },
    { id: "tri", nom: "Tri et poubelles", court: "le tri", plaque: "Tri", age_min: 7, duree: 5, jours: [1, 3, 5], moment: "apres_ecole", exigence: { brevet: "LOG-A" }, critere: "bacs de tri descendus, sacs remis" },
    { id: "aspirateur", nom: "Aspirateur du séjour", court: "l'aspirateur", plaque: "Aspirateur", age_min: 9, duree: 15, jours: [6], moment: "journee", exigence: { brevet: "LOG-C" }, critere: "sol du séjour aspiré, sous la table compris ; aspirateur rangé" },
    { id: "plantes", nom: "Plantes, poules ou chat", court: "les plantes", plaque: "Plantes", age_min: 6, duree: 5, jours: [1, 2, 3, 4, 5, 6, 7], moment: "apres_ecole", exigence: { brevet: "ATE-A" }, critere: "chaque plante ou bête a eu ce qu'il lui faut, pas plus" },
    { id: "poulailler", nom: "Poulailler ou litière", court: "le poulailler", plaque: "Poulailler", age_min: 9, duree: 20, jours: [6], moment: "journee", exigence: { brevet: "ATE-C" }, critere: "litière ou paille changée, eau propre, sol balayé" },
    { id: "pain", nom: "Le pain", court: "le pain", plaque: "Pain", age_min: 10, duree: 15, jours: [3, 6], moment: "journee", exigence: { cle: "pain" }, critere: "pain rapporté, monnaie rendue, retour direct" },
  ];

  // ---------------------------------------------------------------- § 9.6
  var PLIS = [
    { id: "matin", nom: "Routine du matin sans rappel", age: 7, duree: "25 min", moment: "matin", jours: [1, 2, 4, 5], gestes: ["CAP-A-1"], adulte: false, enfant_present: false },
    { id: "soir", nom: "Routine du soir", age: 7, duree: "20 min", moment: "coucher", jours: [1, 2, 3, 4, 5, 6, 7], gestes: ["CAP-A-2"], adulte: false, enfant_present: false },
    { id: "cartable", nom: "Cartable la veille", age: 7, duree: "5 min", moment: "soir", jours: [1, 2, 4, 7], gestes: ["CAP-A-3"], adulte: false, enfant_present: false },
    { id: "tenue", nom: "Tenue du lendemain", age: 7, duree: "3 min", moment: "soir", jours: [1, 2, 3, 4, 5, 6, 7], gestes: ["LIN-A-3"], adulte: false, enfant_present: false },
    { id: "linge", nom: "Linge sale au panier", age: 7, duree: "1 min", moment: "coucher", jours: [1, 2, 3, 4, 5, 6, 7], gestes: ["LIN-A-1"], adulte: false, enfant_present: false },
    { id: "devoirs", nom: "Devoirs commencés seul, à l'heure choisie", age: 9, duree: "20 à 30 min", moment: "apres_ecole", jours: [1, 2, 4, 5], gestes: ["CAP-C-1"], adulte: false, enfant_present: false },
    { id: "minuteur", nom: "Lancer son minuteur, s'arrêter à la sonnerie", age: 7, duree: "—", moment: "journee", jours: [1, 2, 3, 4, 5, 6, 7], gestes: ["ECR-A-1", "ECR-A-2"], adulte: false, enfant_present: false },
    { id: "appareil", nom: "Appareil à sa place de charge, hors de la table et de la chambre", age: 7, duree: "—", moment: "coucher", jours: [1, 2, 3, 4, 5, 6, 7], gestes: ["ECR-A-3"], adulte: false, enfant_present: false },
    { id: "refaire", nom: "Ne pas refaire derrière", age: 0, duree: "0 min", moment: "coucher", jours: [1, 2, 3, 4, 5, 6, 7], gestes: [], adulte: true, enfant_present: true },
  ];

  // ---------------------------------------------------------------- § 9.8
  var OUVRAGES = [
    { id: "o1", nom: "Le repas pour un grand-parent", metiers: ["TAB", "ENT"] },
    { id: "o2", nom: "Le grand tri (placards, dons)", metiers: ["LOG", "LIN"] },
    { id: "o3", nom: "Le week-end à vélo", metiers: ["ATE", "CAP", "TAB"] },
    { id: "o4", nom: "Le potager ou la jardinière", metiers: ["ATE", "TAB"] },
    { id: "o5", nom: "Une chambre réaménagée", metiers: ["ATE", "LOG"] },
    { id: "o6", nom: "Un anniversaire organisé par la maisonnée", metiers: ["ENT", "TAB", "CAP"] },
    { id: "o7", nom: "Le poulailler ou la cabane remis à neuf", metiers: ["ATE"] },
    { id: "o8", nom: "La semaine où les enfants tiennent les dîners", metiers: ["TAB", "CAP"] },
    { id: "o9", nom: "Le livre de recettes de la famille", metiers: ["TAB", "ECR"] },
    { id: "o10", nom: "Le départ en vacances (sacs, listes, maison laissée propre)", metiers: ["CAP", "LIN", "LOG"] },
  ];

  // ---------------------------------------------------------------- § 9.10
  // Le contrat d'écran (modèle, lecture seule), affiché sous le métier des Écrans.
  var CONTRAT_ECRAN = [
    { article: "Temps", valeur: "30 minutes les jours d'école, après les devoirs ; 1 heure le mercredi, le samedi et le dimanche (5 heures par semaine pleine)" },
    { article: "Lieux", valeur: "pas à table, pas dans la chambre la nuit" },
    { article: "Place de charge", valeur: "l'entrée, pour tous les appareils, parents compris" },
    { article: "Ce que change le brevet d'Apprenti", valeur: "plus aucun adulte ne surveille l'heure : le minuteur est à soi" },
    { article: "Ce que change le brevet de Compagnon", valeur: "les 5 heures se répartissent à sa guise dans les plages permises, bilan à l'Établi" },
    { article: "Ce que change le brevet de Passeur", valeur: "son propre code, et une voix sur ce contrat" },
    { article: "Ce qui ne change jamais", valeur: "le nombre d'heures : les brevets n'achètent pas des minutes, ils enlèvent le surveillant" }
  ];

  // Les cinq moments fixes de la journée (D5) : il n'y a pas d'horloge.
  var MOMENTS = {
    matin: { heure: "07:30", nom: "le matin", court: "matin" },
    journee: { heure: "12:00", nom: "dans la journée", court: "journée" },
    apres_ecole: { heure: "17:00", nom: "après l'école", court: "après l'école" },
    soir: { heure: "19:30", nom: "le soir", court: "ce soir" },
    coucher: { heure: "21:00", nom: "au coucher", court: "coucher" }
  };

  // ---------------------------------------------------------------- § 4.12
  // Messages des refus du moteur. {x} : valeur fournie par le refus.
  var REFUS = {
    deja_aujourdhui: "Déjà noté aujourd'hui. Un geste se confirme sur trois jours différents.",
    deja_coche: "Déjà coché aujourd'hui.",
    age: "Ce geste s'ouvre à {seuil} ans : {raison}. D'ici là, tu peux le voir et le faire avec quelqu'un.",
    geste_routine: "Ce geste est une habitude : il passe au troisième quart quand le pli “{pli}” est pris.",
    geste_recit: "Ce geste se raconte : trois récits, confirmés par l'autre personne.",
    pas_recit: "Ce geste ne se raconte pas : il se fait, seul, trois jours différents.",
    deja_su: "Ce geste est déjà su.",
    pas_su: "Ce geste n'est pas encore au troisième quart.",
    pas_accompagne: "Cette personne n'a pas fait ce geste avec toi.",
    passeur_ne_sait_pas: "Cette personne n'a pas encore ce geste au troisième quart.",
    pas_du: "Ce poste n'est pas dû aujourd'hui.",
    pas_en_attente: "Cette plaque n'est pas en attente.",
    releve_titulaire: "La relève se prend par quelqu'un d'autre. Toi, tu peux encore le tenir.",
    age_poste: "Ce poste se prend à partir de {age} ans.",
    plafond: "Au-delà de {plafond} minutes, c'est trop pour une semaine.",
    pas_lundi: "Les décisions de l'Établi prennent effet un lundi.",
    poste_existe: "Ce poste est déjà au tableau.",
    pas_huit_semaines: "Ce poste n'a pas encore été tenu huit semaines.",
    pas_usage: "Ce poste n'est pas un usage.",
    temoin_adulte: "Ce brevet demande un témoin adulte.",
    temoin: "Cette personne ne peut pas être témoin de ce brevet.",
    trois_plis: "Trois plis à la fois, pas plus. Mets-en un de côté.",
    pli_adulte: "Ce pli est réservé aux adultes.",
    pli_pris: "Ce pli est déjà pris.",
    pas_prevu: "Ce pli n'est pas prévu aujourd'hui.",
    absent: "Ce pli n'est pas prévu aujourd'hui.",
    pas_d_enfant: "Ce pli n'est pas prévu aujourd'hui.",
    pas_pret: "Il manque encore : {manque}.",
    deja_acquis: "Ce brevet est déjà acquis.",
    deja_une_demande: "Un chef-d'œuvre à la fois.",
    pas_de_demande: "Aucune demande en cours pour ce brevet.",
    phrase: "Dis ce que tu as vu : “J'ai vu que…”",
    manque: "Dis ce qui manque : une seule chose.",
    pas_acquis: "Ce brevet n'est pas encore acquis.",
    etabli_ferme: "Cela se décide à l'Établi.",
    etabli_ouvert: "L'Établi est déjà ouvert.",
    cle_inactive: "Cette clé n'est pas active.",
    oubli_deja_note: "Déjà noté aujourd'hui pour cette clé.",
    moins_de_trois: "Moins de trois oublis en quatorze jours : la clé reste active.",
    constat: "Un incident se constate par un adulte, ou par quelqu'un qui tient la même clé.",
    pas_en_reprise: "Cette clé n'est pas en reprise.",
    reprise_avec: "La reprise se fait avec un adulte, ou avec quelqu'un qui tient la même clé.",
    merci: "Un merci s'écrit pour quelqu'un d'autre, en 140 caractères au plus.",
    pas_adulte: "Seul un adulte note « pas tenu » : ses postes sont réputés tenus.",
    pas_en_sommeil: "L'app ne dort pas.",
    recit_a_soi: "Un récit se confirme par l'autre personne.",
    pas_de_recit: "Aucun récit n'attend cette personne.",
    inconnu: "Ce geste n'est pas possible."
  };

  // ---------------------------------------------------------------- § 3
  function geste(q, plus) {
    var g = { q: q, seuls: [], avec: [], vu_par: null, ailleurs: false, recits: [],
              montre_par: null, transmis_a: [], origine: "j0" };
    for (var k in (plus || {})) g[k] = plus[k];
    return g;
  }
  function gestesDe(brevets, q) {          // les quatre gestes de chaque brevet
    var r = {};
    brevets.forEach(function (b) { for (var i = 1; i <= 4; i++) r[b + "-" + i] = geste(q); });
    return r;
  }
  function pli(jours) { return { n: 0, etat: "en_cours", jours: jours, dernier: null, pris_le: null }; }
  function pliModele(id) {
    for (var i = 0; i < PLIS.length; i++) if (PLIS[i].id === id) return pli(PLIS[i].jours.slice());
    return null;
  }
  function poste(modele, titulaire, cede_par, doublure_par, jours, depuis, plus) {
    var p = { modele: modele, titulaire: titulaire, cede_par: cede_par, doublure_par: doublure_par,
              doublure_voulue: false, jours: jours, statut: "tableau", depuis: depuis,
              plaque_depuis: null, jusqu: null, usage_le: null, laisse_le: null,
              semaines_tenues: 0, non_tenues_suite: 0, retour_apres: null, retour_compte: 0,
              jours_prochains: null, effet: null };
    for (var k in (plus || {})) p[k] = plus[k];
    return p;
  }
  function brevetJ0(membre, brevet, date) {
    return { membre: membre, brevet: brevet, voie: "j0", acquis_le: date, temoin: null,
             phrase: null, ouvrage: null, remis_le: date, montre_par: [], annonce: true };
  }
  // Clés remises à J0 : celles des brevets reconnus dont l'âge est atteint (D25).
  function remisesJ0(membre, brevets, age, date) {
    var r = {};
    CLES.forEach(function (c) {
      if (brevets.indexOf(c.brevet) >= 0 && age >= c.age) r[membre + "|" + c.id] = date;
    });
    return r;
  }
  function fusion() {
    var r = {};
    for (var i = 0; i < arguments.length; i++) for (var k in arguments[i]) r[k] = arguments[i][k];
    return r;
  }
  function reglagesCommuns(plus) {
    var r = { seuils_brevet: { A: 7, C: 9, P: 11 },
              charge_par_jour: [[6, 5], [8, 10], [10, 15], [200, 20]],   // [âge maximum, minutes]
              plafond: 1.5, seuil_pli: 30, seuil_usage: 8,
              moments: { matin: "07:30", journee: "12:00", apres_ecole: "17:00", soir: "19:30", coucher: "21:00" } };
    for (var k in plus) r[k] = plus[k];
    return r;
  }
  var TOUS = ["A", "C", "P"];
  function trois(metiers) {                // les douze gestes de chaque métier
    var b = [];
    metiers.forEach(function (m) { TOUS.forEach(function (n) { b.push(m + "-" + n); }); });
    return b;
  }

  // ------------------------------------------------- Les Garnier, fin de J0
  function etatGarnier() {
    var J0 = "2027-01-02", L1 = "2027-01-04";
    var bElodie = ["TAB-A", "TAB-C", "LIN-A", "LIN-C", "LOG-A", "LOG-C", "CAP-A", "CAP-C", "SOI-A", "SOI-C"];
    var gElodie = gestesDe(trois(["TAB", "LIN", "LOG", "CAP", "SOI"]), 3);
    ["ATE-A-1", "ATE-A-2", "ATE-A-4", "ATE-C-3"].forEach(function (g) { gElodie[g] = geste(3); });
    var gTom = { "TAB-A-1": geste(2) };
    ["SOI-A-1", "CAP-A-3", "CAP-A-4", "ATE-A-2", "ATE-A-3", "ECR-A-4"].forEach(function (g) { gTom[g] = geste(3); });
    return {
      version: 1,
      famille: "garnier",
      date: J0,
      reglages: reglagesCommuns({
        j0: J0, semaine1: L1, jour_etabli: 4, etabli_libelle: "le jeudi, au dessert", etabli_court: "au dessert",
        ne_se_gagne_pas: ["l'histoire du soir", "le cinéma du samedi", "l'argent de poche", "les week-ends chez papa"]
      }),
      membres: {
        elodie: { prenom: "Élodie", initiale: "É", role: "adulte", f: true, ne: "1990-05-14",
                  presence: { type: "toujours" }, support: "telephone",
                  chantiers: ["ATE", "ECR"], base_min: 660 },
        tom:    { prenom: "Tom", initiale: "T", role: "enfant", f: false, ne: "2017-09-21",
                  presence: { type: "alternance", parite: "impaire", chez: "son père",
                              depart: { jour: 5, heure: "18:00" }, absent: [6],
                              retour: { jour: 7, heure: "18:00" } },
                  support: "papier", metier_election: "TAB" },
        jo:     { prenom: "Mamie Jo", initiale: "J", role: "passage", f: true, ne: "1955-03-08",
                  presence: { type: "jours", jours: [3] }, support: "papier" }
      },
      gestes: { elodie: gElodie, tom: gTom, jo: {} },
      plis: {
        tom:    { tenue: pliModele("tenue"), matin: pliModele("matin") },
        elodie: { appareil: pliModele("appareil"), refaire: pliModele("refaire") },
        jo:     {}
      },
      postes: {
        table:    poste("table", "tom", "elodie", "elodie", [1, 2, 3, 4, 5, 6, 7], L1),
        debarras: poste("debarras", "tom", "elodie", "elodie", [1, 2, 3, 4, 5], L1),
        tri:      poste("tri", "tom", "elodie", "elodie", [1, 3, 5], L1)
      },
      semaine: { lundi: "2026-12-28", occ: {}, releves: {} },
      brevets: bElodie.map(function (b) { return brevetJ0("elodie", b, J0); }),
      demandes: [],
      remises: remisesJ0("elodie", bElodie, 36, J0),
      reprises: {},
      oublis: [],
      envies: [],
      moments: [
        { date: "2027-01-05", apprenti: "tom", passeur: "elodie", geste: "TAB-C-1" },
        { date: "2027-01-06", apprenti: "tom", passeur: "jo", geste: "TAB-A-2" }
      ],
      livre: [],
      etablis: { tenus: 0, sautes: 0, ouvert: false, meneur: null, dernier: null,
                 reprise: false, tours: [], pas_tenu: [] },
      saison: { n: 1, debut: L1, fin: "2027-04-04", depart: 0, objectif: 3, ouvrage: "o1", realise: null },
      saisons_closes: [],
      sommeil: false,
      livre_imprime_le: null
    };
  }

  // ------------------------------------------------- Les Lefèvre, fin de J0 (§ 9.12)
  function etatLefevre() {
    var J0 = "2027-01-03", L1 = "2027-01-04";
    var bAurelie = ["TAB-A", "TAB-C", "LIN-A", "LIN-C", "LOG-A", "LOG-C", "CAP-A", "CAP-C", "SOI-A", "SOI-C"];
    var bDavid = ["TAB-A", "LOG-A", "LOG-C", "ATE-A", "ATE-C", "CAP-A", "CAP-C", "SOI-A", "SOI-C"];
    var bLena = ["TAB-A", "TAB-C", "LIN-A", "LOG-A", "SOI-A", "CAP-A", "CAP-C"];
    var bMalo = ["ATE-A", "CAP-A"];
    var brevets = [];
    [["aurelie", bAurelie], ["david", bDavid], ["lena", bLena], ["malo", bMalo]].forEach(function (x) {
      x[1].forEach(function (b) { brevets.push(brevetJ0(x[0], b, J0)); });
    });
    return {
      version: 1,
      famille: "lefevre",
      date: J0,
      reglages: reglagesCommuns({
        j0: J0, semaine1: L1, jour_etabli: 7, etabli_libelle: "le dimanche, à 18 h", etabli_court: "à 18 h",
        ne_se_gagne_pas: ["l'histoire du soir de Zoé", "le samedi d'atelier avec papa", "l'argent de poche", "le téléphone de Léna"]
      }),
      membres: {
        aurelie: { prenom: "Aurélie", initiale: "A", role: "adulte", f: true, ne: "1988-06-02",
                   presence: { type: "toujours" }, support: "tablette", chantiers: ["ENT"], base_min: 840 },
        david:   { prenom: "David", initiale: "D", role: "adulte", f: false, ne: "1984-03-19",
                   presence: { type: "toujours" }, support: "tablette", chantiers: ["LIN"], base_min: 600 },
        lena:    { prenom: "Léna", initiale: "L", role: "enfant", f: true, ne: "2014-04-11",
                   presence: { type: "toujours" }, support: "tablette", metier_election: "CAP" },
        malo:    { prenom: "Malo", initiale: "M", role: "enfant", f: false, ne: "2017-11-05",
                   presence: { type: "toujours" }, support: "tablette", metier_election: "ATE" },
        zoe:     { prenom: "Zoé", initiale: "Z", role: "enfant", f: true, ne: "2020-07-19",
                   presence: { type: "toujours" }, support: "tablette", pictogrammes: true, metier_election: "ATE" }
      },
      gestes: {
        aurelie: gestesDe(trois(["TAB", "LIN", "LOG", "CAP", "SOI"]), 3),
        david:   gestesDe(bDavid.concat(["ATE-P"]), 3),
        lena:    gestesDe(bLena, 3),
        malo:    gestesDe(bMalo, 3),
        zoe: {
          "TAB-A-1": geste(2, { avec: ["aurelie"] }), "LIN-A-1": geste(2, { avec: ["aurelie"] }),
          "SOI-A-1": geste(2, { avec: ["aurelie"] }), "LOG-A-1": geste(2, { avec: ["lena"] }),
          "ATE-A-1": geste(2, { avec: ["malo"] })
        }
      },
      plis: {
        aurelie: { refaire: pliModele("refaire") },
        david:   { appareil: pliModele("appareil") },
        lena:    { appareil: pliModele("appareil") },
        malo:    { tenue: pliModele("tenue"), linge: pliModele("linge") },
        zoe:     { linge: pliModele("linge") }
      },
      postes: {
        plantes:    poste("plantes", "zoe", "david", "malo", [1, 2, 3, 4, 5, 6, 7], L1, { libelle: "Nourrir les poules", court: "les poules" }),
        poulailler: poste("poulailler", "malo", "david", "david", [6], L1),
        table:      poste("table", "malo", "aurelie", "aurelie", [1, 2, 3, 4, 5, 6, 7], L1),
        tri:        poste("tri", "malo", "david", "david", [1, 3, 5], L1),
        diner:      poste("diner", "lena", "aurelie", null, [3], L1),
        machine:    poste("machine", "lena", "aurelie", "aurelie", [3, 6], L1),
        etendre:    poste("etendre", "lena", "aurelie", null, [3, 6], L1),
        debarras:   poste("debarras", "lena", "david", null, [1, 2, 3, 4, 5], L1)
      },
      semaine: { lundi: "2026-12-28", occ: {}, releves: {} },
      brevets: brevets,
      demandes: [],
      remises: fusion(remisesJ0("aurelie", bAurelie, 38, J0), remisesJ0("david", bDavid, 42, J0),
                      remisesJ0("lena", bLena, 12, J0), remisesJ0("malo", bMalo, 9, J0)),
      reprises: {},
      oublis: [],
      envies: [{ membre: "zoe", geste: "ATE-A-1", passeur: "malo" }],
      moments: [
        { date: "2027-01-09", apprenti: "malo", passeur: "david", geste: "ATE-C-1" },
        { date: "2027-01-09", apprenti: "zoe", passeur: "david", geste: "ATE-A-2" }
      ],
      livre: [],
      etablis: { tenus: 0, sautes: 0, ouvert: false, meneur: null, dernier: null,
                 reprise: false, tours: [], pas_tenu: [] },
      saison: { n: 1, debut: L1, fin: "2027-04-04", depart: 5, objectif: 8, ouvrage: "o7", realise: null,
                vise: ["LIN-C"] },
      saisons_closes: [],
      sommeil: false,
      livre_imprime_le: null
    };
  }

  // Ce que la régie et les écrans doivent savoir d'une famille, hors de l'état :
  // qui tient aujourd'hui chaque poste du catalogue (pour « cédé par »), et
  // l'inventaire des charges d'adulte (§ 9.11).
  var FAMILLES = {
    garnier: {
      nom: "Maison Garnier", titre: "Les Garnier", recit: true, etatInitial: etatGarnier,
      ouvrage_saison: { o1: "le déjeuner pour Mamie Jo" },
      postes_adultes: {},                       // tout à Élodie
      adulte_defaut: "elodie",
      charges: {
        elodie: [
          { nom: "Repas (cuisine)", min: 240, sort: "le dîner du mardi : 40" },
          { nom: "Table du dîner", min: 35, sort: "table : 35" },
          { nom: "Débarrasser, lave-vaisselle", min: 50, sort: "débarras : 50, ou 40 à quatre jours" },
          { nom: "Courses, pain compris", min: 75, sort: "pain : 30" },
          { nom: "Linge", min: 80, sort: "machine du samedi : 10 ; étendre : 30" },
          { nom: "Logis (tri 15, aspirateur 15, sanitaires et sols 30)", min: 60, sort: "tri : 15 ; aspirateur : 15" },
          { nom: "Plantes", min: 10, sort: "plantes : 10" },
          { nom: "Comptes, papiers, école", min: 40, sort: null },
          { nom: "Trajets", min: 70, sort: null }
        ]
      }
    },
    lefevre: {
      nom: "Maison Lefèvre", titre: "Les Lefèvre", recit: false, etatInitial: etatLefevre,
      ouvrage_saison: { o7: "refaire le poulailler" },
      postes_adultes: { plantes: "david", poulailler: "david", debarras: "david", tri: "david", aspirateur: "david", gouter: "david" },
      adulte_defaut: "aurelie",
      charges: {
        aurelie: [
          { nom: "Repas", min: 300, sort: null }, { nom: "Courses", min: 90, sort: null },
          { nom: "Linge", min: 150, sort: null }, { nom: "Trajets", min: 180, sort: null },
          { nom: "Comptes, papiers, école", min: 60, sort: null }, { nom: "Logis", min: 60, sort: null }
        ],
        david: [
          { nom: "Poules, poulailler, jardin", min: 90, sort: null }, { nom: "Débarrasser, vaisselle", min: 50, sort: null },
          { nom: "Bricolage, entretien", min: 120, sort: null }, { nom: "Trajets", min: 120, sort: null },
          { nom: "Repas du samedi, goûters", min: 100, sort: null }, { nom: "Logis (aspirateur, tri, sols)", min: 120, sort: null }
        ]
      }
    }
  };


  // ---------------------------------------------------------------- § 7
  // Les 35 pas du mode Récit. etatAuPas(n) = les événements des pas 1 à n,
  // appliqués à l'état initial des Garnier. « saut » (§ 4.11) n'existe qu'ici.
  var RECIT = [
    {
      n: 1, date_attendue: "samedi 2 janvier 2027 · J0 · étape 0", ecran: "carnet", vue: "elodie", aller: "J0",
      legende: "Samedi, à la table de la cuisine, Élodie coche ce qu'elle fait déjà seule : dix brevets d'un coup, mais il lui manque un geste à l'Atelier, gonfler un pneu. Tom lit par-dessus son épaule : « Passeuse : zéro. »",
      evenements: []
    },
    {
      n: 2, date_attendue: "samedi 2 janvier 2027 · J0 · étape 0", ecran: "carnet", vue: "tom",
      legende: "Tom a déjà six gestes au troisième quart et « mettre la table » au deuxième. Il choisit deux plis : sa tenue la veille, le matin sans rappel. « Y a pas de points ? — Non. »",
      evenements: []
    },
    {
      n: 3, date_attendue: "samedi 2 janvier 2027 · J0 · étape 0", ecran: "trousseau", vue: "tom",
      legende: "Tom s'arrête sur la clé des feux. « On gagne quoi, alors ? — Des clés. — Je pourrais faire à manger tout seul ? Pour de vrai ? »",
      evenements: []
    },
    {
      n: 4, date_attendue: "samedi 2 janvier 2027 · J0 · étape 0", ecran: "maison",
      legende: "Sur seize brevets porteurs, dix reposent sur Élodie seule et six sur personne : 0 sur 16. Tom prend trois postes en doublure, 75 minutes pour cinq jours de présence. « Si t'es malade, on mange quoi ? »",
      evenements: []
    },
    {
      n: 5, date_attendue: "lundi 4 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "tom", aller: "lundi",
      legende: "Tom met la table seul et coche un premier « seul ». Pour le lave-vaisselle, il regarde, puis remplit le panier du haut avec sa mère : deux quarts.",
      evenements: [
        { type: "jour_suivant" },
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "tom", pli: "matin" },
        { type: "poste_tenir", poste: "tri" },
        { type: "poste_tenir", poste: "table" },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1" },
        { type: "quart_vu", membre: "tom", geste: "TAB-A-4", par: "elodie" },
        { type: "quart_fait_avec", membre: "tom", geste: "TAB-A-4", avec: "elodie" },
        { type: "poste_tenir", poste: "debarras" }
      ]
    },
    {
      n: 6, date_attendue: "lundi 4 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "elodie",
      legende: "Élodie a réaligné les fourchettes derrière lui, et il l'a vu : son pli « ne pas refaire derrière » reste à zéro, tandis que le téléphone dort dans l'entrée. « C'était pas bien ? — Si. C'est moi. »",
      evenements: [
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" }
      ]
    },
    {
      n: 7, date_attendue: "mardi 5 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "tom", aller: "mardi",
      legende: "Moment d'atelier : les pâtes, qu'elle montre une fois avant de le laisser faire. À l'égouttage, elle tend la main vers la passoire. « Maman. Mains dans le dos. »",
      evenements: [
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "tom", pli: "matin" },
        { type: "quart_vu", membre: "tom", geste: "TAB-C-1", par: "elodie" },
        { type: "quart_fait_avec", membre: "tom", geste: "TAB-C-1", avec: "elodie" },
        { type: "poste_tenir", poste: "table" },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1" },
        { type: "poste_tenir", poste: "debarras" },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-4" },
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" }
      ]
    },
    {
      n: 8, date_attendue: "mercredi 6 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "tom", aller: "mercredi",
      legende: "Chez Mamie Jo, le goûter froid : elle montre, il refait avec elle, deux quarts et une signature. « C'est pas pour beurrer, Mamie, c'est pour que tu signes. »",
      evenements: [
        { type: "jour_suivant" },
        { type: "quart_vu", membre: "tom", geste: "TAB-A-2", par: "jo" },
        { type: "quart_fait_avec", membre: "tom", geste: "TAB-A-2", avec: "jo" }
      ]
    },
    {
      n: 9, date_attendue: "mercredi 6 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "tom",
      legende: "Troisième « seul » pour la table, à trois jours différents : le geste passe au troisième quart. Le lave-vaisselle en est à deux.",
      evenements: [
        { type: "poste_tenir", poste: "tri" },
        { type: "poste_tenir", poste: "table" },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-1" },
        { type: "poste_tenir", poste: "debarras" },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-A-4" },
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" },
        { type: "pli_cocher", membre: "elodie", pli: "refaire" }
      ]
    },
    {
      n: 10, date_attendue: "jeudi 7 janvier 2027 · semaine 1 · étape 0", ecran: "maison", aller: "jeudi",
      legende: "Jeudi, piscine et fatigue : Tom laisse le débarras en attente et sa mère prend la relève. « J'ai pas envie de débarrasser. — Tu le tiens, tu l'échanges ou tu le laisses en attente ? »",
      evenements: [
        { type: "jour_suivant" },
        { type: "poste_tenir", poste: "table" },
        { type: "poste_attente", poste: "debarras" },
        { type: "poste_releve", poste: "debarras", par: "elodie" }
      ]
    },
    {
      n: 11, date_attendue: "jeudi 7 janvier 2027 · semaine 1 · étape 0", ecran: "etabli", temps: 2,
      legende: "Au dessert, premier Établi : table 4 sur 4, débarras 3 sur 4, tri 2 sur 3. Élodie fait son tour aussi. « Je n'ai pas tenu “ne pas refaire derrière”, ni lundi ni mardi. »",
      evenements: [
        { type: "etabli_ouvrir", meneur: "elodie" },
        { type: "etabli_mercis_lus" },
        { type: "etabli_tour", membre: "tom", besoin: "Pas le lave-vaisselle le jeudi." },
        { type: "adulte_pas_tenu", membre: "elodie", texte: "Je n'ai pas tenu « ne pas refaire derrière », ni lundi ni mardi." }
      ]
    },
    {
      n: 12, date_attendue: "jeudi 7 janvier 2027 · semaine 1 · étape 0", ecran: "etabli", temps: 4,
      legende: "Tom échange le lave-vaisselle du jeudi contre les plantes : dix minutes contre dix, à partir de lundi. L'Établi a duré dix-huit minutes. « Ce dont j'ai besoin : pas le lave-vaisselle le jeudi. »",
      evenements: [
        { type: "envie_dire", membre: "tom", geste: "TAB-A-3", passeur: "elodie" },
        { type: "envie_dire", membre: "elodie", geste: "ATE-A-3", passeur: "tom" },
        { type: "atelier_placer", apprenti: "tom", passeur: "elodie", geste: "TAB-A-3", jour: "2027-01-12" },
        { type: "atelier_placer", apprenti: "elodie", passeur: "tom", geste: "ATE-A-3", jour: "2027-01-16" },
        { type: "poste_modifier", poste: "debarras", jours: [1, 2, 3, 5], a_partir_du: "2027-01-11" },
        { type: "poste_choisir", poste: "plantes", modele: "plantes", titulaire: "tom", jours: [1, 4], doublure_par: "elodie", a_partir_du: "2027-01-11" }
      ]
    },
    {
      n: 13, date_attendue: "jeudi 7 janvier 2027 · semaine 1 · étape 0", ecran: "livre",
      legende: "Tom écrit de lui-même une ligne au Livre d'or. Ce soir-là, Élodie fait défiler son téléphone au lit jusqu'à 23 h : pas de coche. « Merci maman pour la relève. »",
      evenements: [
        { type: "etabli_clore", duree_min: 18 },
        { type: "merci_ecrire", de: "tom", pour: "elodie", texte: "Merci maman pour la relève." },
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "elodie", pli: "refaire" }
      ]
    },
    {
      n: 14, date_attendue: "vendredi 8 janvier 2027 · semaine 1 · étape 0", ecran: "maison", aller: "vendredi",
      legende: "Tri descendu, 3 sur 3 ; à 18 h, son père passe et Tom glisse le carnet dans son sac. L'écran annonce son départ et ne lui compte aucun poste du soir.",
      evenements: [
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "tom", pli: "matin" },
        { type: "poste_tenir", poste: "tri" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" },
        { type: "pli_cocher", membre: "elodie", pli: "refaire" }
      ]
    },
    {
      n: 15, date_attendue: "dimanche 10 janvier 2027 · semaine 1 · étape 0", ecran: "carnet", vue: "tom", aller: "samedi et dimanche",
      legende: "Dimanche, 18 h : un geste vu ailleurs compte pour un premier quart. Bilan de la semaine : 65 minutes tenues sur 75, dix en relève. « Papa a changé la chambre à air de mon vélo. J'ai tout regardé. »",
      evenements: [
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" },
        { type: "jour_suivant" },
        { type: "quart_vu", membre: "tom", geste: "ATE-C-2", ailleurs: true },
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" }
      ]
    },
    {
      n: 16, date_attendue: "samedi 16 janvier 2027 · semaine 2 · étape 0", ecran: "carnet", vue: "elodie",
      legende: "Semaine 2, week-end ensemble : dans la cave, c'est Tom qui montre la pompe à sa mère. « Tu visses d'abord, sinon l'air repart. »",
      evenements: [
        { type: "saut", date: "2027-01-16", correctif: {
          plis: {
            tom: { tenue: 10, matin: 7, soir: 1 },
            elodie: { appareil: 11, refaire: 6 }
          },
          gestes: {
            tom: { "TAB-A-3": { q: 2, seuls: 2, avec: ["elodie"] }, "TAB-A-2": { q: 2, seuls: 1 }, "ATE-A-1": { q: 2, seuls: 1, avec: ["elodie"] } }
          },
          postes: {
            table: { semaines_tenues: 1 },
            debarras: { semaines_tenues: 1, jours: [1, 2, 3, 5] },
            tri: { semaines_tenues: 1 }
          },
          semaine: { table: "TTTTT??", debarras: "TTT-T--", tri: "T-T-T--", plantes: "T--T---" },
          etablis: { tenus: 2 },
          mercis_lus_le: "2027-01-14"
        } },
        { type: "quart_vu", membre: "tom", geste: "ATE-A-4", par: "elodie" },
        { type: "quart_fait_avec", membre: "tom", geste: "ATE-A-4", avec: "elodie" },
        { type: "quart_vu", membre: "elodie", geste: "ATE-A-3", par: "tom" },
        { type: "quart_fait_avec", membre: "elodie", geste: "ATE-A-3", avec: "tom" }
      ]
    },
    {
      n: 17, date_attendue: "jeudi 21 janvier 2027 · semaine 3 · étape 0", ecran: "carnet", vue: "tom",
      legende: "Semaine 3 : le lave-vaisselle, le grille-pain puis le goûter froid ont atteint leur troisième quart. Le jeudi, Tom appuie sur « je me sens prêt ».",
      evenements: [
        { type: "saut", date: "2027-01-21", correctif: {
          plis: {
            tom: { tenue: 14, matin: 10, soir: 5 },
            elodie: { appareil: 16, refaire: 9 }
          },
          gestes: {
            tom: { "TAB-A-4": { q: 3, montre_par: "elodie" }, "TAB-A-3": { q: 3, montre_par: "elodie" }, "TAB-A-2": { q: 3, montre_par: "jo" }, "ATE-A-1": { q: 3, montre_par: "elodie" }, "TAB-C-1": { q: 2, seuls: 1 } },
            elodie: { "TAB-A-4": { q: 4, transmis_a: ["tom"] }, "TAB-A-3": { q: 4, transmis_a: ["tom"] }, "ATE-A-1": { q: 4, transmis_a: ["tom"] } },
            jo: { "TAB-A-2": { q: 4, transmis_a: ["tom"] } }
          },
          postes: {
            table: { semaines_tenues: 2 },
            debarras: { semaines_tenues: 2 },
            tri: { semaines_tenues: 2 },
            plantes: { semaines_tenues: 1 }
          },
          semaine: { table: "TTTT---", debarras: "TTT----", tri: "T-T-?--", plantes: "T--T---" }
        } },
        { type: "etabli_ouvrir", meneur: "elodie" },
        { type: "etabli_mercis_lus" },
        { type: "brevet_demander", membre: "tom", brevet: "TAB-A", ouvrage: "Le goûter pour Mamie Jo et sa voisine", prevu_le: "2027-01-27", temoin: "jo" },
        { type: "etabli_clore", duree_min: 15 }
      ]
    },
    {
      n: 18, date_attendue: "mercredi 27 janvier 2027 · semaine 4 · étape 0", ecran: "carnet", vue: "tom",
      legende: "Chef-d'œuvre chez Mamie Jo : tartines, salade de fruits, table mise, cuisine rangée, pendant qu'elle fait ses mots croisés à côté. Dans le carnet, de son écriture penchée : « Acquis. J'ai vu que tu as lavé le couteau avant de le ranger. »",
      evenements: [
        { type: "saut", date: "2027-01-27", correctif: {
          plis: {
            tom: { tenue: 18, matin: 12, soir: 8 },
            elodie: { appareil: 22, refaire: 11 }
          },
          gestes: {
            tom: { "TAB-C-1": { q: 2, seuls: 2 } }
          },
          postes: {
            table: { semaines_tenues: 3 },
            debarras: { semaines_tenues: 3 },
            tri: { semaines_tenues: 3 },
            plantes: { semaines_tenues: 2 }
          },
          semaine: { table: "TT?????", debarras: "TT?-?--", tri: "T-?-?--", plantes: "T--?---" },
          etablis: { tenus: 3 }
        } },
        { type: "brevet_attester", membre: "tom", brevet: "TAB-A", issue: "acquis", phrase: "J'ai vu que tu as lavé le couteau avant de le ranger." }
      ]
    },
    {
      n: 19, date_attendue: "jeudi 28 janvier 2027 · semaine 4 · étape 0", ecran: "trousseau", vue: "tom", aller: "mois 1",
      legende: "Le jeudi, à l'Établi, Élodie accroche une clé verte dans l'entrée. La Table Apprenti tient sur deux épaules : 1 sur 16. « Qui t'a montré ? — Mamie. Et toi un peu. »",
      evenements: [
        { type: "poste_tenir", poste: "tri" },
        { type: "poste_tenir", poste: "table" },
        { type: "poste_tenir", poste: "debarras" },
        { type: "pli_cocher", membre: "tom", pli: "tenue" },
        { type: "pli_cocher", membre: "tom", pli: "soir" },
        { type: "pli_cocher", membre: "elodie", pli: "appareil" },
        { type: "pli_cocher", membre: "elodie", pli: "refaire" },
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "tom", pli: "matin" },
        { type: "poste_tenir", poste: "plantes" },
        { type: "poste_tenir", poste: "table" },
        { type: "etabli_ouvrir", meneur: "tom" },
        { type: "etabli_mercis_lus" },
        { type: "brevet_remettre", membre: "tom", brevet: "TAB-A", montre_par: ["jo", "elodie"], annonce: true },
        { type: "etabli_clore", duree_min: 15 }
      ]
    },
    {
      n: 20, date_attendue: "dimanche 14 février 2027 · semaine 6 · étape 1", ecran: "carnet", vue: "elodie",
      legende: "Semaine 6 : le pli du téléphone est pris et a quitté l'écran, Tom a son brevet d'Apprenti de l'Atelier. Élodie est Passeuse de la Table, depuis qu'il a posé son quatrième quart sur les pâtes et l'omelette. « Merci pour mon vélo : il roule. »",
      evenements: [
        { type: "saut", date: "2027-02-14", correctif: {
          plis: {
            tom: { tenue: "2027-02-10", matin: 21, soir: 22, minuteur: 2 },
            elodie: { appareil: "2027-02-03", refaire: 17, minuteur: 8 }
          },
          gestes: {
            tom: { "TAB-C-1": { q: 3, montre_par: "elodie" }, "TAB-C-2": { q: 3, avec: ["elodie"], montre_par: "elodie" }, "ATE-A-4": { q: 3, montre_par: "elodie" }, "LOG-A-2": { q: 2, seuls: 2, avec: ["elodie"] } },
            elodie: { "TAB-C-1": { q: 4, transmis_a: ["tom"] }, "TAB-C-2": { q: 4, transmis_a: ["tom"] }, "ATE-A-4": { q: 4, transmis_a: ["tom"] }, "ATE-A-3": { q: 3 } }
          },
          brevets: [
            { membre: "tom", brevet: "ATE-A", acquis_le: "2027-02-13", temoin: "elodie", phrase: "J'ai vu que tu as resserré le frein avant de regonfler.", ouvrage: "Les deux vélos remis en état pour la balade" },
            { membre: "elodie", brevet: "TAB-P", voie: "transmission", acquis_le: "2027-02-11", remis_le: "2027-02-11", temoin: "tom", phrase: "J'ai vu que tu as gardé les mains dans le dos." }
          ],
          remises: [["elodie", "four", "2027-02-11"]],
          postes: {
            table: { semaines_tenues: 5 },
            debarras: { semaines_tenues: 5 },
            tri: { semaines_tenues: 5 },
            plantes: { semaines_tenues: 4 }
          },
          semaine: { table: "TTTTTTT", debarras: "TTT-T--", tri: "T-T-T--", plantes: "T--T---" },
          etablis: { tenus: 6 }
        } },
        { type: "quart_transmis", apprenti: "elodie", passeur: "tom", geste: "ATE-A-3" },
        { type: "merci_ecrire", de: "elodie", pour: "tom", texte: "Merci pour mon vélo : il roule." }
      ]
    },
    {
      n: 21, date_attendue: "mercredi 24 février 2027 · semaine 8 · étape 1", ecran: "carnet", vue: "elodie",
      legende: "Semaine 8, chef-d'œuvre d'Élodie à l'Atelier, Tom témoin ; elle revisse le bouchon et recommence aussitôt. « Pas encore. Il manque le bouchon de la valve. » Puis : « Acquis. J'ai vu que tu as vérifié avec le pouce. »",
      evenements: [
        { type: "saut", date: "2027-02-24", correctif: {
          plis: {
            tom: { matin: 26, soir: 29, minuteur: 10 },
            elodie: { refaire: 19, minuteur: 15 }
          },
          gestes: {
            tom: { "TAB-C-3": { q: 2, seuls: 1, avec: ["elodie"] }, "LOG-A-2": { q: 3, montre_par: "elodie" } },
            elodie: { "LOG-A-2": { q: 4, transmis_a: ["tom"] } }
          },
          remis: [["tom", "ATE-A", "2027-02-18", ["elodie"]]],
          remises: [["tom", "caisse", "2027-02-18"]],
          demandes: [
            { membre: "elodie", brevet: "ATE-A", ouvrage: "Mon vélo remis en état de rouler", prevu_le: "2027-02-24", temoin: "tom" }
          ],
          postes: {
            table: { semaines_tenues: 7 },
            debarras: { semaines_tenues: 7 },
            tri: { semaines_tenues: 7 },
            plantes: { semaines_tenues: 6 }
          },
          semaine: { table: "TTT????", debarras: "TTT-?--", tri: "T-T-?--", plantes: "T--?---" },
          etablis: { tenus: 7 },
          mercis_lus_le: "2027-02-18"
        } },
        { type: "brevet_attester", membre: "elodie", brevet: "ATE-A", issue: "pas_encore", manque: "le bouchon de la valve" },
        { type: "brevet_demander", membre: "elodie", brevet: "ATE-A", ouvrage: "Mon vélo remis en état de rouler", prevu_le: "2027-02-24", temoin: "tom" },
        { type: "brevet_attester", membre: "elodie", brevet: "ATE-A", issue: "acquis", phrase: "J'ai vu que tu as vérifié avec le pouce." },
        { type: "pli_cocher", membre: "tom", pli: "soir" }
      ]
    },
    {
      n: 22, date_attendue: "jeudi 25 février 2027 · semaine 8 · étape 1", ecran: "maison",
      legende: "À l'Établi, l'Atelier Apprenti tient sur deux épaules : 2 sur 16. Les trois premiers postes, tenus huit semaines, deviennent des usages et quittent la feuille du frigo.",
      evenements: [
        { type: "jour_suivant" },
        { type: "pli_cocher", membre: "tom", pli: "matin" },
        { type: "poste_tenir", poste: "plantes" },
        { type: "poste_tenir", poste: "table" },
        { type: "etabli_ouvrir", meneur: "tom" },
        { type: "etabli_mercis_lus" },
        { type: "brevet_remettre", membre: "elodie", brevet: "ATE-A", montre_par: ["tom"], annonce: true },
        { type: "usage_constater", poste: "table" },
        { type: "usage_constater", poste: "debarras" },
        { type: "usage_constater", poste: "tri" },
        { type: "pli_choisir", membre: "tom", modele: "appareil" },
        { type: "etabli_clore", duree_min: 17 }
      ]
    },
    {
      n: 23, date_attendue: "jeudi 11 mars 2027 · semaine 10 · étape 1", ecran: "maison",
      legende: "Semaines 9 et 10 : bilans au cabinet, deux Établis annulés, Élodie refait tout elle-même et plus aucune plaque ne rappelle la table. L'app n'a rien envoyé : aucune notification n'existe. « De toute façon tu préfères le faire toi. Ça va plus vite. »",
      evenements: [
        { type: "saut", date: "2027-03-11", correctif: {
          plis: {
            tom: { matin: 28, minuteur: 15, appareil: 7 },
            elodie: { minuteur: 19 }
          },
          gestes: {
            tom: { "TAB-C-3": { q: 2, seuls: 2 }, "TAB-C-4": { q: 2, seuls: 1, avec: ["elodie"] } }
          },
          postes: {
            plantes: { semaines_tenues: 8 }
          },
          semaine: { plantes: "T--A---" },
          etablis: { tenus: 8, sautes: 2 }
        } }
      ]
    },
    {
      n: 24, date_attendue: "jeudi 18 mars 2027 · semaine 11 · étape 1", ecran: "etabli", temps: 4, reprise: true,
      legende: "Le jeudi de la semaine 11, l'écran propose seulement « Reprendre où on en était ». Les trois usages reviennent au tableau pour quatre semaines. « J'ai repris tes postes sans passer par l'Établi. C'est moi qui n'ai pas tenu. »",
      evenements: [
        { type: "saut", date: "2027-03-18", correctif: {
          plis: {
            tom: { matin: 29, minuteur: 17, appareil: 11 },
            elodie: { minuteur: 21 }
          },
          gestes: {
            tom: { "TAB-C-3": { q: 3, montre_par: "elodie" } },
            elodie: { "TAB-C-3": { q: 4, transmis_a: ["tom"] } }
          },
          postes: {
            plantes: { semaines_tenues: 9 }
          },
          semaine: { plantes: "T--T---" }
        } },
        { type: "etabli_ouvrir", meneur: "elodie" },
        { type: "etabli_mercis_lus" },
        { type: "adulte_pas_tenu", membre: "elodie", texte: "J'ai repris tes postes sans passer par l'Établi. C'est moi qui n'ai pas tenu." },
        { type: "usage_remettre", poste: "table", semaines: 4, a_partir_du: "2027-03-22" },
        { type: "usage_remettre", poste: "debarras", semaines: 4, a_partir_du: "2027-03-22" },
        { type: "usage_remettre", poste: "tri", semaines: 4, a_partir_du: "2027-03-22" },
        { type: "usage_constater", poste: "plantes" }
      ]
    },
    {
      n: 25, date_attendue: "dimanche 28 mars 2027 · semaine 12 · étape 1", ecran: "livre",
      legende: "Dimanche, l'ouvrage commun : Mamie Jo vient déjeuner et, pour une fois, n'apporte rien. Tom a fait l'entrée et la table, Élodie le plat.",
      evenements: [
        { type: "etabli_clore", duree_min: 14 },
        { type: "saut", date: "2027-03-28", correctif: {
          plis: {
            tom: { matin: "2027-03-22", minuteur: 24, appareil: 19, linge: 3 },
            elodie: { refaire: 24, minuteur: 26 }
          },
          gestes: {
            tom: { "TAB-C-4": { q: 2, seuls: 2 } }
          },
          semaine: { table: "TTTTTT?", debarras: "TTT-T--", tri: "T-T-T--" },
          etablis: { tenus: 10 }
        } },
        { type: "quart_fait_seul", membre: "tom", geste: "TAB-C-4" },
        { type: "quart_transmis", apprenti: "tom", passeur: "elodie", geste: "TAB-C-4" },
        { type: "ouvrage_realiser", titre: "Le déjeuner pour Mamie Jo", texte: "Mamie Jo est venue déjeuner et n'a rien apporté.", parts: { tom: "l'entrée et la table", elodie: "le plat" } },
        { type: "brevet_demander", membre: "tom", brevet: "TAB-C", ouvrage: "Omelette aux pommes de terre, carottes râpées, yaourts", prevu_le: "2027-03-30", temoin: "elodie" }
      ]
    },
    {
      n: 26, date_attendue: "mardi 30 mars 2027 · semaine 13 · étape 1", ecran: "carnet", vue: "tom",
      legende: "Mardi, chef-d'œuvre de Compagnon : omelette aux pommes de terre, carottes râpées, yaourts, et c'est lui qui parle le premier. La Charpente passe à 3 sur 16. « La prochaine fois je coupe plus petit. — Acquis. J'ai vu que tu as baissé le feu quand l'huile a fumé. »",
      evenements: [
        { type: "saut", date: "2027-03-30", correctif: {
          plis: {
            tom: { minuteur: 27, appareil: 21, linge: 5 },
            elodie: { refaire: 25, minuteur: 28 }
          },
          postes: {
            table: { semaines_tenues: 9, retour_compte: 1 },
            debarras: { semaines_tenues: 9, retour_compte: 1 },
            tri: { semaines_tenues: 9, retour_compte: 1 }
          },
          semaine: { table: "T???---", debarras: "T??----", tri: "T-?-?--" }
        } },
        { type: "poste_tenir", poste: "table" },
        { type: "brevet_attester", membre: "tom", brevet: "TAB-C", issue: "acquis", phrase: "J'ai vu que tu as baissé le feu quand l'huile a fumé." }
      ]
    },
    {
      n: 27, date_attendue: "jeudi 1er avril 2027 · semaine 13 · étape 1", ecran: "trousseau", vue: "tom", aller: "mois 3",
      legende: "La clé des feux est rouge, et le dîner du mardi est désormais à lui, en échange du débarras. L'objectif de la saison est atteint, tout juste.",
      evenements: [
        { type: "saut", date: "2027-04-01", correctif: {
          plis: {
            tom: { minuteur: 28, appareil: 23, linge: 7 },
            elodie: { refaire: 26, minuteur: 29 }
          },
          semaine: { table: "TTTT---", debarras: "TTT----", tri: "T-T-?--" }
        } },
        { type: "etabli_ouvrir", meneur: "elodie" },
        { type: "etabli_mercis_lus" },
        { type: "brevet_remettre", membre: "tom", brevet: "TAB-C", montre_par: ["elodie"], annonce: true },
        { type: "poste_laisser", poste: "debarras", a_partir_du: "2027-04-05" },
        { type: "poste_choisir", poste: "diner", modele: "diner", titulaire: "tom", jours: [2], a_partir_du: "2027-04-05" },
        { type: "saison_clore", ouvrage: "o3" },
        { type: "etabli_clore", duree_min: 17 }
      ]
    },
    {
      n: 28, date_attendue: "mercredi 21 avril 2027 · semaine 16 · étape 2", ecran: "trousseau", vue: "elodie",
      legende: "Mois 4 : Élodie oublie une poêle sur le feu pendant un appel, et Tom éteint. « Clé des feux en reprise, maman. C'est la règle. »",
      evenements: [
        { type: "saut", date: "2027-04-21", correctif: {
          plis: {
            tom: { minuteur: "2027-04-05", appareil: "2027-04-09", linge: 22, devoirs: 7 },
            elodie: { refaire: "2027-04-13", minuteur: "2027-04-02" }
          },
          gestes: {
            tom: { "LOG-A-1": { q: 3 }, "LOG-A-3": { q: 3, montre_par: "elodie" }, "LOG-A-4": { q: 2, seuls: 2, avec: ["elodie"] } },
            elodie: { "LOG-A-3": { q: 4, transmis_a: ["tom"] }, "ECR-A-4": { q: 2, seuls: 1 } }
          },
          brevets: [
            { membre: "tom", brevet: "CAP-A", acquis_le: "2027-04-16", temoin: "elodie", phrase: "J'ai vu que tu as regardé l'heure avant moi, tous les matins.", ouvrage: "Une semaine d'école sans aucun rappel" }
          ],
          postes: {
            table: { statut: "usage", usage_le: "2027-04-15", semaines_tenues: 12, retour_apres: null },
            tri: { statut: "usage", usage_le: "2027-04-15", semaines_tenues: 12, retour_apres: null },
            debarras: { statut: "laisse" },
            diner: { semaines_tenues: 2 }
          },
          semaine: { diner: "-T-----" },
          etablis: { tenus: 13 }
        } },
        { type: "incident_securite", membre: "elodie", cle: "feux", constate_par: "tom", fait: "Une poêle oubliée sur le feu pendant un appel." },
        { type: "merci_ecrire", de: "elodie", pour: "tom", texte: "Merci d'avoir éteint sous la poêle." }
      ]
    },
    {
      n: 29, date_attendue: "jeudi 22 avril 2027 · semaine 16 · étape 2", ecran: "trousseau", vue: "elodie",
      legende: "Le lendemain, elle cuisine « avec » lui et la clé revient. À l'Établi, Tom reçoit la clé du matin : plus aucun rappel d'adulte.",
      evenements: [
        { type: "pli_cocher", membre: "tom", pli: "linge" },
        { type: "jour_suivant" },
        { type: "reprise_faire", membre: "elodie", cle: "feux", avec: "tom" },
        { type: "etabli_ouvrir", meneur: "tom" },
        { type: "etabli_mercis_lus" },
        { type: "brevet_remettre", membre: "tom", brevet: "CAP-A", montre_par: ["elodie"], annonce: true },
        { type: "etabli_clore", duree_min: 15 }
      ]
    },
    {
      n: 30, date_attendue: "jeudi 20 mai 2027 · semaine 20 · étape 2", ecran: "trousseau", vue: "tom",
      legende: "Mois 5 : plan de travail collant trois fois en quatorze jours, la clé du goûter passe en reprise. La reprise est faite le soir même, en quatre minutes, en boudant. « T'avais dit que ça se perdait pas ! — Le brevet reste. La clé demande une reprise : une fois avec moi. »",
      evenements: [
        { type: "saut", date: "2027-05-20", correctif: {
          plis: {
            tom: { linge: "2027-04-30", devoirs: 22 }
          },
          gestes: {
            elodie: { "ENT-A-1": { q: 2, recits: 2 }, "ENT-A-2": { q: 2, recits: 1 } }
          },
          brevets: [
            { membre: "tom", brevet: "LOG-A", acquis_le: "2027-04-24", remis_le: "2027-04-29", temoin: "elodie", phrase: "J'ai vu que tu as secoué le tapis par la fenêtre.", ouvrage: "Le séjour prêt à recevoir Mamie Jo", montre_par: ["elodie"] },
            { membre: "elodie", brevet: "ECR-A", acquis_le: "2027-05-05", remis_le: "2027-05-06", temoin: "jo", phrase: "J'ai vu que ton téléphone est resté dans l'entrée tout l'après-midi.", ouvrage: "Deux semaines, téléphone hors de la table et de la chambre" },
            { membre: "tom", brevet: "ECR-A", acquis_le: "2027-05-19", temoin: "elodie", phrase: "J'ai vu que l'appareil était sur son socle avant que je lève les yeux.", ouvrage: "Deux semaines sans qu'un adulte regarde l'heure" }
          ],
          remises: [["tom", "chambre", "2027-04-29"], ["elodie", "minuteur", "2027-05-06"]],
          oublis: [["tom", "gouter", "2027-05-07"], ["tom", "gouter", "2027-05-12"], ["tom", "gouter", "2027-05-18"]],
          postes: {
            plantes: { statut: "laisse", laisse_le: "2027-04-29" },
            aspirateur: { modele: "aspirateur", jours: [3], doublure_par: "elodie", depuis: "2027-05-03", semaines_tenues: 1 },
            diner: { semaines_tenues: 6 }
          },
          semaine: { diner: "-T-----", aspirateur: "--T----" },
          etablis: { tenus: 17 },
          mercis_lus_le: "2027-05-13"
        } },
        { type: "etabli_ouvrir", meneur: "tom" },
        { type: "etabli_mercis_lus" },
        { type: "cle_reprise_constater", membre: "tom", cle: "gouter" },
        { type: "brevet_remettre", membre: "tom", brevet: "ECR-A", montre_par: ["elodie"], annonce: true },
        { type: "etabli_clore", duree_min: 16 },
        { type: "reprise_faire", membre: "tom", cle: "gouter", avec: "elodie" }
      ]
    },
    {
      n: 31, date_attendue: "jeudi 1er juillet 2027 · semaine 26 · étape 2", ecran: "maison", aller: "mois 6",
      legende: "Mois 6 : Tom détient sept brevets, sept tiennent sur deux épaules, et il reste deux plaques sur le frigo. La charge d'Élodie est passée de 11 h à 9 h 30 : le gain de temps est mince, mais elle n'est plus seule à savoir.",
      evenements: [
        { type: "saut", date: "2027-07-01", correctif: {
          plis: {
            tom: { devoirs: "2027-06-03" }
          },
          brevets: [
            { membre: "tom", brevet: "LIN-A", acquis_le: "2027-06-09", remis_le: "2027-06-10", temoin: "elodie", phrase: "J'ai vu que tu as plié les serviettes en trois, comme elles tiennent dans le placard.", ouvrage: "Une lessive pliée et rangée, la sienne et celle de sa mère", montre_par: ["elodie"] },
            { membre: "elodie", brevet: "ENT-A", acquis_le: "2027-06-17", remis_le: "2027-06-17", temoin: "tom", phrase: "J'ai vu que tu as dit « je suis fatiguée » au lieu de crier.", ouvrage: "Récits confirmés par Tom" }
          ],
          remises: [["tom", "penderie", "2027-06-10"], ["elodie", "pause", "2027-06-17"]],
          gestes: {
            tom: { "LIN-C-2": { q: 2, seuls: 1, avec: ["elodie"] }, "LOG-C-1": { q: 2, seuls: 2, avec: ["elodie"] }, "CAP-C-2": { q: 2, seuls: 0, avec: ["elodie"] }, "TAB-P-1": { q: 2, seuls: 0, avec: ["elodie"] }, "ATE-C-2": { q: 2, seuls: 0, ailleurs: true }, "SOI-A-2": { q: 3 } },
            elodie: { "ATE-C-2": { q: 1, vu_par: "tom" } }
          },
          postes: {
            diner: { statut: "usage", usage_le: "2027-05-27", semaines_tenues: 8 },
            aspirateur: { semaines_tenues: 6 },
            machine: { modele: "machine", jours: [6], doublure_par: "elodie", depuis: "2027-06-14", semaines_tenues: 1 }
          },
          semaine: { aspirateur: "--T----", machine: "-----?-" },
          etablis: { tenus: 23 },
          mercis_lus_le: "2027-06-24",
          livre: [
            { genre: "ouvrage", date: "2027-06-20", titre: "Le week-end à vélo", texte: "Deux jours, quarante kilomètres, une crevaison réparée au bord du canal.", parts: { tom: "les vélos et les sacoches", elodie: "l'itinéraire et les repas" }, lu_le: "2027-06-20" }
          ],
          saison: { n: 2, debut: "2027-04-05", fin: "2027-07-04", depart: 3, objectif: 6, ouvrage: "o3", realise: "2027-06-20" }
        } },
        { type: "etabli_ouvrir", meneur: "elodie" },
        { type: "etabli_mercis_lus" },
        { type: "saison_clore", ouvrage: "o10" },
        { type: "etabli_clore", duree_min: 15 }
      ]
    },
    {
      n: 32, date_attendue: "lundi 20 septembre 2027 · semaine 38 · étape 3", ecran: "trousseau", vue: "tom",
      legende: "Mois 9, veille de ses dix ans : Tom détient le Cap Compagnon depuis un mois et la clé du pain attend. « Tu as le savoir-faire. Il te manque l'âge : ce n'est pas toi, c'est le calendrier. »",
      evenements: [
        { type: "saut", date: "2027-09-20", correctif: {
          brevets: [
            { membre: "tom", brevet: "SOI-A", acquis_le: "2027-07-29", remis_le: "2027-07-29", temoin: "elodie", phrase: "J'ai vu que tu m'as demandé : de l'aide, un câlin, ou qu'on te laisse ?", ouvrage: "Trois récits confirmés" },
            { membre: "tom", brevet: "CAP-C", acquis_le: "2027-08-24", remis_le: "2027-08-26", temoin: "elodie", phrase: "J'ai vu que ton sac était prêt la veille, liste cochée.", ouvrage: "Une semaine de centre aéré organisée seul", montre_par: ["elodie"] },
            { membre: "elodie", brevet: "CAP-P", voie: "transmission", acquis_le: "2027-08-26", remis_le: "2027-08-26", temoin: "tom", phrase: "J'ai vu que tu m'as laissé me tromper d'heure, une fois." }
          ],
          remises: [["tom", "bains", "2027-07-29"], ["tom", "agenda", "2027-08-26"], ["elodie", "porte", "2027-08-26"]],
          gestes: {
            tom: { "CAP-C-2": { q: 3, montre_par: "elodie" }, "CAP-C-3": { q: 3, avec: ["elodie"], montre_par: "elodie" } },
            elodie: { "CAP-C-2": { q: 4, transmis_a: ["tom"] }, "CAP-C-3": { q: 4, transmis_a: ["tom"] } }
          },
          postes: {
            aspirateur: { statut: "usage", usage_le: "2027-07-08", semaines_tenues: 8 },
            machine: { semaines_tenues: 6 }
          },
          semaine: { machine: "-----?-" },
          etablis: { tenus: 29 },
          mercis_lus_le: "2027-09-09",
          livre: [
            { genre: "ouvrage", date: "2027-08-14", titre: "Le départ en vacances", texte: "Sacs faits la veille, listes cochées, maison laissée propre.", parts: { tom: "son sac, les plantes confiées à la voisine", elodie: "les papiers, le frigo" }, lu_le: "2027-08-14" }
          ],
          saison: { n: 3, debut: "2027-07-05", fin: "2027-10-03", depart: 7, objectif: 10, ouvrage: "o10", realise: "2027-08-14" }
        } }
      ]
    },
    {
      n: 33, date_attendue: "mardi 21 septembre 2027 · semaine 38 · étape 3", ecran: "trousseau", vue: "tom",
      legende: "Tom a dix ans : le jour de son anniversaire, la revue des seuils lui remet la clé du pain. Le samedi, il descend seul à la boulangerie et rapporte la monnaie dans son poing fermé.",
      evenements: [
        { type: "jour_suivant" }
      ]
    },
    {
      n: 34, date_attendue: "jeudi 2 décembre 2027 · semaine 48 · étape 4", ecran: "livre", feuillet: true, aller: "mois 12",
      legende: "Onze brevets pour Tom, treize brevets porteurs pour Élodie, Passeuse de trois métiers : 11 sur 16. L'app dort depuis le mois 10 ; l'Établi se tient le premier jeudi du mois, sans téléphone.",
      evenements: [
        { type: "saut", date: "2027-12-02", correctif: {
          brevets: [
            { membre: "tom", brevet: "ENT-A", acquis_le: "2027-09-23", remis_le: "2027-09-23", temoin: "elodie", phrase: "J'ai vu que tu es revenu en parler après la pause.", ouvrage: "Récits confirmés par Élodie" },
            { membre: "tom", brevet: "LIN-C", acquis_le: "2027-10-27", remis_le: "2027-11-04", temoin: "elodie", phrase: "J'ai vu que tu as retourné le pull noir avant de l'étendre.", ouvrage: "Une lessive menée du panier à l'armoire", montre_par: ["elodie"] },
            { membre: "elodie", brevet: "LIN-P", voie: "transmission", acquis_le: "2027-11-04", remis_le: "2027-11-04", temoin: "tom", phrase: "J'ai vu que tu n'as pas replié derrière moi." }
          ],
          remises: [["tom", "pause", "2027-09-23"], ["tom", "machine", "2027-11-04"], ["elodie", "garderobe", "2027-11-04"]],
          gestes: {
            tom: { "LIN-C-1": { q: 3, avec: ["elodie"], montre_par: "elodie" }, "LIN-C-2": { q: 3, montre_par: "elodie" }, "ATE-C-2": { q: 3, ailleurs: true }, "ECR-C-4": { q: 4, transmis_a: ["jo"] } },
            elodie: { "LIN-C-1": { q: 4, transmis_a: ["tom"] }, "LIN-C-2": { q: 4, transmis_a: ["tom"] }, "ATE-C-2": { q: 2, seuls: 0, avec: ["tom"] } },
            jo: { "ECR-C-4": { q: 3, avec: ["tom"], montre_par: "tom" } }
          },
          postes: {
            tri: { statut: "laisse", laisse_le: "2027-09-23" },
            machine: { statut: "laisse", laisse_le: "2027-11-04" },
            pain: { modele: "pain", jours: [3, 6], depuis: "2027-09-27", statut: "usage", usage_le: "2027-12-02", semaines_tenues: 9 }
          },
          etablis: { tenus: 32 },
          mercis_lus_le: "2027-11-04",
          saison: { n: 4, debut: "2027-10-04", fin: "2028-01-02", depart: 10, objectif: 13, ouvrage: "o9", realise: null },
          saisons_closes: [
            { n: 3, atteint: true, charpente: 10, objectif: 10 }
          ],
          sommeil: true,
          livre_imprime_le: "2027-10-07"
        } }
      ]
    },
    {
      n: 35, date_attendue: "dimanche 12 décembre 2027 · semaine 49 · étape 4", ecran: "maison", sommeil: true,
      legende: "Un dimanche de retour, Élodie a de la fièvre ; Tom pose son sac et sort la casserole. Rien n'est noté nulle part : le carnet est dans un tiroir. « Si t'es malade, on mange des pâtes. »",
      evenements: [
        { type: "saut", date: "2027-12-12", correctif: {  } }
      ]
    }
  ];

  // « Aller à… » (D60) : chaque saut tombe sur un pas dont l'état est complet.
  var ALLER_A = [
    { nom: "J0", pas: 1 }, { nom: "Lundi", pas: 5 }, { nom: "Mardi", pas: 7 }, { nom: "Mercredi", pas: 8 },
    { nom: "Jeudi", pas: 10 }, { nom: "Vendredi", pas: 14 }, { nom: "Samedi et dimanche", pas: 15 },
    { nom: "Mois 1", pas: 19 }, { nom: "Mois 3", pas: 27 }, { nom: "Mois 6", pas: 31 }, { nom: "Mois 12", pas: 34 }
  ];

  function index(liste) {
    var r = {};
    liste.forEach(function (x) { r[x.id] = x; });
    return r;
  }

  var FQ_DATA = {
    METIERS: METIERS, NIVEAUX: NIVEAUX, BREVETS: BREVETS, GESTES: GESTES, CLES: CLES,
    POSTES: POSTES, PLIS: PLIS, OUVRAGES: OUVRAGES, CONTRAT_ECRAN: CONTRAT_ECRAN,
    MOMENTS: MOMENTS, REFUS: REFUS, FAMILLES: FAMILLES, RECIT: RECIT, ALLER_A: ALLER_A,
    // Accès par identifiant.
    METIER: index(METIERS), BREVET: index(BREVETS), GESTE: index(GESTES), CLE: index(CLES),
    POSTE: index(POSTES), PLI: index(PLIS), OUVRAGE: index(OUVRAGES),
    // Les seize brevets porteurs de la Charpente, dans l'ordre de la carte.
    PORTEURS: BREVETS.filter(function (b) { return b.niveau !== "P"; }).map(function (b) { return b.id; }),
    geste: geste, pliModele: pliModele, poste: poste
  };

  racine.FQ_DATA = FQ_DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = FQ_DATA;
})(typeof window !== "undefined" ? window : globalThis);
