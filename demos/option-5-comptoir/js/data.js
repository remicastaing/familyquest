/*
 * Le Comptoir — données du démonstrateur.
 * Familles fictives, catalogues, scénario du mode Récit, états de saut.
 * Aucune logique ici : les règles vivent dans engine.js.
 * Exposé comme variable globale (ComptoirDonnees) et par module.exports.
 */
(function (racine) {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. Catalogues (section 9 du dossier de réalisation)                 */
  /* ------------------------------------------------------------------ */

  var modeles = {
    R01: { nom: 'Matin', court: 'matin', age: '7–10 ans', duree: '30 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'habille', libelle: 'Habillé(e)', picto: 'vetement' },
        { id: 'bol', libelle: 'Bol à l\u2019évier', picto: 'bol' },
        { id: 'dents', libelle: 'Dents', picto: 'brosse' },
        { id: 'sac', libelle: 'Sac et chaussures à l\u2019heure', picto: 'cartable' }] },
    R02: { nom: 'Soir', court: 'soir', age: '7–10 ans', duree: '40 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'agenda', libelle: 'Agenda montré', picto: 'agenda' },
        { id: 'douche', libelle: 'Douche', picto: 'douche' },
        { id: 'pyjama', libelle: 'Pyjama et dents', picto: 'pyjama' },
        { id: 'lit', libelle: 'Au lit à l\u2019heure', picto: 'lit' }] },
    R03: { nom: 'Devoirs', court: 'devoirs', age: '8–12 ans', duree: '20–45 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'assis', libelle: 'Assis à l\u2019heure convenue', picto: 'agenda' },
        { id: 'ouvert', libelle: 'Agenda ouvert', picto: 'agenda' },
        { id: 'commence', libelle: 'Devoirs commencés', picto: 'agenda' },
        { id: 'montre', libelle: 'Agenda montré', picto: 'agenda' }] },
    R04: { nom: 'Départ', court: 'depart', age: '11–12 ans', duree: '—', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'leve', libelle: 'Levé seul', picto: 'lit' },
        { id: 'dejeune', libelle: 'Petit-déjeuner pris', picto: 'bol' },
        { id: 'pret', libelle: 'Sac prêt', picto: 'cartable' },
        { id: 'parti', libelle: 'Parti à l\u2019heure', picto: 'cartable' }] },
    R05: { nom: 'Travail', court: 'travail', age: '11–12 ans', duree: '30–60 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'ajour', libelle: 'Agenda à jour sans demande', picto: 'agenda' },
        { id: 'commence', libelle: 'Devoirs commencés sans demande', picto: 'agenda' },
        { id: 'faits', libelle: 'Devoirs faits', picto: 'agenda' },
        { id: 'range', libelle: 'Affaires rangées', picto: 'cartable' }] },
    R06: { nom: 'Chambre du samedi', court: 'chambre', age: '7–12 ans', duree: '15 min', jours: [6], valeur: '4 galets par semaine',
      etapes: [
        { id: 'lit', libelle: 'Lit fait', picto: 'lit' },
        { id: 'linge', libelle: 'Linge au panier', picto: 'vetement' },
        { id: 'sol', libelle: 'Sol dégagé', picto: 'tapis' },
        { id: 'bureau', libelle: 'Bureau dégagé', picto: 'agenda' }] },
    R07: { nom: 'Sac de sport', court: 'sac', age: '9–12 ans', duree: '10 min', jours: [2, 4], valeur: '4 galets par jour concerné',
      etapes: [
        { id: 'veille', libelle: 'Sac prêt la veille', picto: 'cartable' },
        { id: 'gourde', libelle: 'Gourde remplie', picto: 'bol' },
        { id: 'douche', libelle: 'Douche au retour', picto: 'douche' },
        { id: 'linge', libelle: 'Linge au sale', picto: 'vetement' }] },
    R08: { nom: 'Lendemain prêt', court: 'lendemain', age: 'adulte', duree: '15 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'repas', libelle: 'Repas prêt', picto: 'repas' },
        { id: 'sac', libelle: 'Sac prêt', picto: 'cartable' },
        { id: 'cles', libelle: 'Clés au crochet', picto: 'cles' },
        { id: 'ordi', libelle: 'Ordinateur fermé à 21 h', picto: 'ecran' }] },
    R09: { nom: 'Retour rangé', court: 'retour', age: 'adulte', duree: '5 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'sac', libelle: 'Sac posé', picto: 'cartable' },
        { id: 'chaussures', libelle: 'Chaussures rangées', picto: 'cartable' },
        { id: 'gamelle', libelle: 'Gamelle au lave-vaisselle', picto: 'repas' },
        { id: 'manteau', libelle: 'Manteau accroché', picto: 'vetement' }] },
    R10: { nom: 'Marche de midi ou étirements du dos', court: 'marche', age: 'adulte', duree: '10–20 min', jours: [1, 2, 3, 4, 5], valeur: '4 galets par jour',
      etapes: [
        { id: 'pret', libelle: 'Chaussures mises ou tapis déroulé', picto: 'tapis' },
        { id: 'cinq', libelle: 'Cinq minutes', picto: 'tapis' },
        { id: 'dix', libelle: 'Dix minutes', picto: 'tapis' },
        { id: 'range', libelle: 'Retour à l\u2019heure ou tapis rangé', picto: 'tapis' }] }
  };

  /* Lignes de contribution. ageMin : âge d'un enfant ; adulte : réservée aux adultes. */
  var lignes = {
    L01: { nom: 'Mettre la table', ageMin: 7, age: '7 ans et plus', duree: '5 min', valeur: 1, max: 7, fini: 'une assiette, un verre et des couverts par personne ; eau et pain posés' },
    L02: { nom: 'Débarrasser et essuyer la table', ageMin: 7, age: '7 ans et plus', duree: '10 min', valeur: 2, max: 7, fini: 'table vide ; table essuyée ; chaises rentrées' },
    L03: { nom: 'Vider le lave-vaisselle', ageMin: 8, age: '8 ans et plus', duree: '10 min', valeur: 2, max: 7, fini: 'machine vide ; tout est rangé à sa place' },
    L04: { nom: 'Remplir et lancer le lave-vaisselle', ageMin: 9, age: '9 ans et plus', duree: '10 min', valeur: 2, max: 7, fini: 'évier vide ; pastille mise ; machine lancée' },
    L05: { nom: 'Sortir les poubelles et le tri', ageMin: 9, age: '9 ans et plus', duree: '5 min', valeur: 1, max: 3, fini: 'sacs sortis ; sacs neufs en place' },
    L06: { nom: 'Arroser les plantes', ageMin: 7, age: '7 ans et plus', duree: '5 min', valeur: 1, max: 2, fini: 'toutes les plantes ; arrosoir rangé' },
    L07: { nom: 'Nourrir les animaux', ageMin: 7, age: '7 ans et plus', duree: '5 min', valeur: 1, max: 7, fini: 'gamelle pleine ; eau changée' },
    L08: { nom: 'Étendre une lessive', ageMin: 9, age: '9 ans et plus', duree: '15 min', valeur: 3, max: 3, fini: 'tout est étendu ; panier rangé' },
    L09: { nom: 'Plier et distribuer le linge', ageMin: 8, age: '8 ans et plus', duree: '20 min', valeur: 4, max: 2, fini: 'linge plié ; une pile par chambre' },
    L10: { nom: 'Aspirateur d\u2019une pièce commune', ageMin: 9, age: '9 ans et plus', duree: '15 min', valeur: 3, max: 2, fini: 'sol entier ; aspirateur rangé' },
    L11: { nom: 'Préparer l\u2019entrée ou le dessert', ageMin: 7, age: '8 ans et plus (7 avec un adulte)', duree: '15 min', valeur: 3, max: 3, fini: 'plat prêt à servir ; plan de travail propre' },
    L12: { nom: 'Cuisiner le repas', ageMin: 11, age: '11 ans et plus, et adultes', duree: '40 min', valeur: 8, max: 7, fini: 'repas servi ; cuisinière éteinte' },
    L13: { nom: 'Nettoyer la salle de bain', ageMin: 11, age: '11 ans et plus, et adultes', duree: '20 min', valeur: 4, max: 1, fini: 'lavabo, douche, miroir' },
    L14: { nom: 'Courses de la semaine', adulte: true, age: 'adulte', duree: '60 min', valeur: 12, max: 1, fini: 'courses faites ; tout est rangé' },
    L14b: { nom: 'Accompagner les courses', ageMin: 7, age: '7 ans et plus', duree: '20 min', valeur: 4, max: 1, fini: 'présent du début à la fin ; aide au rangement' },
    L15: { nom: 'Lessive complète : tri, machine, étendage', adulte: true, age: 'adulte', duree: '30 min', valeur: 6, max: 2, fini: 'machine lancée ; linge étendu' },
    L16: { nom: 'Chantier voté au Marché', chantier: true, ageMin: 7, age: 'tous', duree: 'variable', valeur: 1, max: 12, fini: 'décidé au Marché ; plusieurs titulaires possibles' }
  };

  var horsComptoir = [
    { id: 'X01', type: 'entraide', ligne: 'Aider quelqu\u2019un à finir sa routine', dit: 'aucune valeur ; Merci possible' },
    { id: 'X02', type: 'entraide', ligne: 'Relais de ligne : faire la ligne d\u2019un autre à sa demande', dit: 'rien pour le relayeur ; briques à la part du relayé ; deux reçus au plus par semaine' },
    { id: 'X03', type: 'entraide', ligne: 'Consoler, tenir compagnie à un malade', dit: 'aucune valeur ; Merci possible' },
    { id: 'X04', type: 'entraide', ligne: 'Prêter, partager (manette, jeu, chambre)', dit: 'aucune valeur ; Merci possible' },
    { id: 'X05', type: 'entraide', ligne: 'Apprendre un geste à un plus jeune (lacets, recette)', dit: 'aucune valeur ; Merci possible' },
    { id: 'X06', type: 'entraide', ligne: 'Préparer le retour de ceux qui reviennent le lundi', dit: 'aucune valeur ; Merci possible' },
    { id: 'X07', type: 'entraide', ligne: 'Adulte — prendre le tour d\u2019un autre adulte épuisé', dit: 'aucune valeur ; Merci possible' },
    { id: 'T01', type: 'rituel', ligne: 'Marché du dimanche (15 à 20 min)', dit: 'on y vote ; il ne rapporte rien' },
    { id: 'T02', type: 'rituel', ligne: 'Repas du soir à table, sans écran', dit: 'aucune valeur' },
    { id: 'T03', type: 'rituel', ligne: 'Temps à deux échangé à l\u2019étal', dit: 'se paie en galets' },
    { id: 'T04', type: 'rituel', ligne: 'Sortie de la Caisse', dit: 'se paie en briques' },
    { id: 'T05', type: 'rituel', ligne: 'Adulte — préparer l\u2019étal de saison', dit: 'aucune valeur' },
    { id: 'G01', type: 'régulation', ligne: 'Tenir son budget d\u2019écran du jour', dit: 'report : 30 Minutes au plus vers le week-end' },
    { id: 'G02', type: 'régulation', ligne: 'Téléphone au panier à l\u2019heure convenue (11–12 ans)', dit: 'condition du droit « gérer seul ses Minutes »' },
    { id: 'G03', type: 'régulation', ligne: 'Dire « Trêve » plutôt que taper ou crier', dit: 'aucune valeur' },
    { id: 'G04', type: 'régulation', ligne: 'Faire sa réparation après une Trêve', dit: 'inscrite au Journal' },
    { id: 'G05', type: 'régulation', ligne: 'Adulte — téléphone hors de table, 30 minutes au plus entre 18 h et 21 h', dit: 'Minutes' },
    { id: 'G06', type: 'régulation', ligne: 'Adulte — déclarer ses levées, pas plus de 2 par mois', dit: 'Journal' },
    { id: 'G07', type: 'régulation', ligne: 'Adulte — un seul rappel, muet pour le pas à pas', dit: 'compté dans le ratio' }
  ];

  var etals = {
    S1: { nom: 'Choisir la musique du petit-déjeuner de demain', court: 'la musique du petit-déjeuner', etal: 'soir', prix: 3, nature: 'privilège' },
    S2: { nom: 'Choisir l\u2019histoire du soir, lue à deux', court: 'l\u2019histoire lue à deux', bon: 'histoire du soir, lue à deux', etal: 'soir', prix: 4, nature: 'temps à deux' },
    S3: { nom: 'Dix minutes de cartes avec un adulte', court: 'dix minutes de cartes', etal: 'soir', prix: 5, nature: 'temps à deux' },
    S4: { nom: 'Choisir le dessert de demain', court: 'le dessert de demain', etal: 'soir', prix: 6, nature: 'privilège' },
    P01: { nom: 'Coucher retardé un vendredi ou un samedi', court: 'un coucher retardé', etal: 'personnel', prix: 10, nature: 'privilège',
      selonAge: [{ max: 8, texte: '20 minutes' }, { max: 10, texte: '30 minutes' }, { max: 12, texte: '45 minutes' }] },
    P02: { nom: 'Choisir le menu d\u2019un repas du week-end', court: 'le menu d\u2019un repas du week-end', etal: 'personnel', prix: 12, nature: 'privilège' },
    P03: { nom: 'Partie de console à deux avec un parent, 30 min, hors Minutes', court: 'une partie de console à deux', etal: 'personnel', prix: 20, nature: 'temps à deux' },
    P04: { nom: 'Inviter un ami à goûter', court: 'un ami à goûter', etal: 'personnel', prix: 20, nature: 'privilège' },
    P05: { nom: 'Atelier cuisine à deux', court: 'l\u2019atelier cuisine', etal: 'personnel', prix: 30, nature: 'temps à deux' },
    P06: { nom: 'Inviter un ami à dormir', court: 'un ami à dormir', etal: 'personnel', prix: 40, nature: 'privilège' },
    P07: { nom: 'Soirée seul avec un parent, film choisi', court: 'une soirée seul avec un parent', etal: 'personnel', prix: 40, nature: 'temps à deux' },
    P08: { nom: 'Visite du dépôt de bus avec Karim', court: 'la visite du dépôt de bus', etal: 'personnel', prix: 45, nature: 'expérience' },
    P09: { nom: 'Nuit « cabane » dans le salon', court: 'la nuit cabane', etal: 'personnel', prix: 50, nature: 'expérience' },
    P10: { nom: 'Demi-journée à deux, programme choisi par soi', court: 'la demi-journée à deux', etal: 'personnel', prix: 60, nature: 'temps à deux' },
    P11: { nom: 'Ligne maison « objet »', court: 'la ligne objet', etal: 'personnel', prix: 60, nature: 'objet' },
    A1: { nom: 'Une heure porte fermée, garantie par tous', court: 'une heure porte fermée', etal: 'personnel', prix: 15, nature: 'temps pour soi', adulte: true },
    A2: { nom: 'Choisir le programme du dimanche après-midi', court: 'le programme du dimanche', etal: 'personnel', prix: 20, nature: 'privilège', adulte: true },
    A3: { nom: 'Grasse matinée du dimanche jusqu\u2019à 9 h 30', court: 'la grasse matinée', etal: 'personnel', prix: 25, nature: 'privilège', adulte: true },
    C1: { nom: 'Crêpes du dimanche soir', court: 'les crêpes', etal: 'commun', prix: 25, nature: 'temps partagé' },
    C2: { nom: 'Soirée à la maison au choix : film, match, tournoi de console', court: 'la soirée à la maison', etal: 'commun', prix: 40, nature: 'temps partagé' },
    C3: { nom: 'Soirée jeux, coucher + 30 min pour tous', court: 'la soirée jeux', etal: 'commun', prix: 50, nature: 'temps partagé' },
    C4: { nom: 'Pique-nique et vélo', court: 'le pique-nique', etal: 'commun', prix: 80, nature: 'expérience' },
    C5: { nom: 'Piscine', court: 'la piscine', etal: 'commun', prix: 120, nature: 'expérience' },
    C6: { nom: 'Bowling ou patinoire', court: 'le bowling', etal: 'commun', prix: 200, nature: 'expérience' },
    C7: { nom: 'Journée dehors (mer, forêt, accrobranche)', court: 'la journée dehors', etal: 'commun', prix: 400, nature: 'expérience' }
  };

  var droits = {
    D01: { nom: 'Lumière de lecture 15 minutes de plus, tous les soirs', modeles: ['R02'], ageMin: 7, ageMax: 9 },
    D02: { nom: 'Plus personne n\u2019entre dans la chambre le matin', modeles: ['R01'], ageMin: 9, ageMax: 12 },
    D03: { nom: 'Gérer seul son réveil', modeles: ['R04'], ageMin: 10, ageMax: 12 },
    D04: { nom: 'Faire ses devoirs où l\u2019on veut ; agenda vu une fois par semaine', modeles: ['R03'], ageMin: 9, ageMax: 12 },
    D05: { nom: 'Agenda vu seulement sur demande', modeles: ['R05'], ageMin: 11, ageMax: 12 },
    D06: { nom: 'Aller seul(e) à la boulangerie', modeles: ['R01', 'R02'], ageMin: 8, ageMax: 10 },
    D07: { nom: 'Heure d\u2019extinction décidée par soi le vendredi et le samedi', modeles: ['R02', 'R04'], ageMin: 10, ageMax: 12 },
    D08: { nom: 'Gérer seul ses Minutes, sans sablier', modeles: [], ageMin: 11, ageMax: 12, horsEscalier: true },
    D09: { nom: 'Organiser seul sa chambre : plus de contrôle du samedi', modeles: ['R06'], ageMin: 9, ageMax: 12 },
    D10: { nom: 'Une soirée libre par mois, garantie par l\u2019autre adulte', adulte: true },
    D11: { nom: 'Aller seul à l\u2019entraînement', modeles: ['R07'], ageMin: 10, ageMax: 12 },
    D12: { nom: 'Une heure de sport par semaine, garantie par l\u2019autre adulte', adulte: true },
    D13: { nom: 'Un samedi matin pour soi par mois', adulte: true }
  };

  var reparations = {
    RP01: 'Dire ce que l\u2019on a fait, sans « mais »',
    RP02: 'Remettre en état ce qui a été cassé ou dérangé',
    RP03: 'Refaire avec l\u2019autre ce qui a été défait',
    RP04: 'Laisser l\u2019autre choisir le prochain tour ou la prochaine partie',
    RP05: 'Prêter l\u2019objet du litige pendant un tour entier',
    RP06: 'Écrire ou dessiner un mot',
    RP07: 'Faire une partie du jeu choisi par l\u2019autre',
    RP08: 'Rendre un service choisi par l\u2019autre, de cinq minutes au plus',
    RP09: 'Proposer une règle pour la prochaine fois, portée au Marché',
    RP10: 'Pour un adulte : s\u2019excuser devant tous au repas'
  };

  var phrases = {
    PH01: { situation: '« Tu me donnes combien si… ? »', phrase: 'Rien ne se négocie ici. Propose-le dimanche.' },
    PH02: { situation: '« Et ça, ça vaut combien ? »', phrase: 'Ça ne passe pas par le comptoir.' },
    PH03: { situation: '« C\u2019est pas au barème. »', phrase: 'Non. Je te le demande, c\u2019est tout.' },
    PH04: { situation: 'Étape réussie', phrase: 'Chaussures aux pieds à 8 h 03.', note: 'on décrit, on ne note pas' },
    PH05: { situation: 'Étape manquée', phrase: 'Pas de galet de douche ce soir. On n\u2019en parle plus.' },
    PH06: { situation: 'Refus d\u2019une ligne', phrase: 'Tu peux la faire, la décaler, ou demander un relais de ligne.' },
    PH07: { situation: 'Retour d\u2019un palier', phrase: 'Un palier de moins pour deux semaines. Ta bourse ne bouge pas.' },
    PH08: { situation: 'Passage au palier Relais', phrase: 'Ça, tu sais le faire. Quel droit choisis-tu ?' },
    PH09: { situation: 'Adulte en défaut', phrase: 'Ce que je n\u2019ai pas tenu cette semaine : …' },
    PH10: { situation: 'Demande de hausse de prix', phrase: 'Une brique, c\u2019est cinq minutes. Pour tout le monde.' }
  };

  var justifications = {
    J01: { sujet: 'pas à pas', phrase: 'Pas à pas paie l\u2019étape, parce que l\u2019étape est le défi.' },
    J02: { sujet: 'par bloc', phrase: 'Par bloc paie l\u2019enchaînement, parce que le défi est de finir sans rappel.' },
    J03: { sujet: 'à la semaine', phrase: 'À la semaine paie le jour, parce qu\u2019à douze ans le défi est de tenir seul.' },
    J04: { sujet: 'maximum', phrase: 'Même maximum pour tous : quatre galets par routine et par jour.' },
    J05: { sujet: 'parts', phrase: 'Une brique par année d\u2019âge. Jules : 12 ans, 12 briques. Emma : 8 ans, 8 briques.' },
    J06: { sujet: 'Minutes', phrase: 'Cinq minutes d\u2019écran par année d\u2019âge, les jours d\u2019école. Les charges et les droits grandissent ensemble.' },
    J07: { sujet: 'prix', phrase: 'Même prix, privilège plus grand : pour 10 galets, 20, 30 ou 45 minutes selon l\u2019âge.' },
    J08: { sujet: 'adultes', phrase: 'Les adultes comptent 24 briques par convention ; le reste de leur travail est hors comptoir.' },
    J09: { sujet: 'présence', phrase: 'Le comptoir compte par semaine de présence : qui vit là deux fois plus gagne et dépense deux fois plus, pas davantage par semaine.' },
    J10: { sujet: 'Témoin', phrase: 'Le Témoin est toujours un enfant : il contresigne les adultes.' }
  };

  var paliers = [
    { n: 0, nom: 'Relevé initial', court: 'Relevé', paye: 'rien', delai: '—', accompagne: 'on compte', duree: 'une semaine, avant l\u2019installation', reussite: '—' },
    { n: 1, nom: 'Pas à pas', court: 'Pas à pas', paye: '1 galet par étape à l\u2019heure', delai: 'le soir même', accompagne: 'une phrase descriptive par étape, puis par routine', duree: 2, reussite: 'au moins 80 % des étapes' },
    { n: 2, nom: 'Par bloc', court: 'Par bloc', paye: '4 galets ; 2 avec un rappel ; 0 sinon', delai: 'le week-end', accompagne: 'une phrase par jour', duree: 3, reussite: 'au moins 80 % de blocs sans rappel' },
    { n: 3, nom: 'À la semaine', court: 'À la semaine', paye: '4 galets par jour tenu, déclarés', delai: 'au Marché', accompagne: 'l\u2019intéressé s\u2019évalue, un adulte cosigne', duree: 3, reussite: '4 jours sur 5' },
    { n: 4, nom: 'Relais', court: 'Relais', paye: 'rien ; droit provisoire', delai: '—', accompagne: 'retour descriptif au Marché ; dernière semaine comptée sans commentaire', duree: 4, reussite: '4 jours sur 5' },
    { n: 5, nom: 'Acquis', court: 'Acquis', paye: 'rien ; droit définitif', delai: '—', accompagne: 'deux contrôles, puis plus rien', duree: '—', reussite: '—' }
  ];

  var calendrierFermeture = [
    { etape: 1, periode: 'mois 1 à 3', change: 'trois monnaies actives, saisie au jour le jour' },
    { etape: 2, periode: 'mois 4 à 6', change: 'les briques se déclarent au Marché : « part tenue »' },
    { etape: 3, periode: 'mois 7 à 9', change: 'la Caisse devient un calendrier de sorties ; sablier facultatif' },
    { etape: 4, periode: 'mois 10 à 12', change: 'plus de nouvelle routine ; les étals personnels ferment à mesure des acquis' },
    { etape: 5, periode: 'après', change: 'fermé : restent le Marché, le Carnet papier, les règles de maison, les droits acquis' }
  ];

  var catalogues = {
    modeles: modeles, lignes: lignes, horsComptoir: horsComptoir, etals: etals, droits: droits,
    reparations: reparations, phrases: phrases, justifications: justifications, paliers: paliers,
    calendrierFermeture: calendrierFermeture,
    horsBareme: 'Hors barème, pour toujours : lire, dessiner, jouer de la musique.',
    avertissementObjet: 'Un objet à l\u2019étal donne un prix aux choses. Une seule ligne, 60 galets au plus.',
    mercisExemples: [
      'Merci d\u2019avoir attendu que je finisse mon dessin.',
      'Merci de m\u2019avoir aidé à retrouver mes clés.',
      'Merci pour le thé, sans que je demande.'
    ]
  };

  /* ------------------------------------------------------------------ */
  /* 2. Familles                                                         */
  /* ------------------------------------------------------------------ */

  var petitDiallo = {
    id: 'petit-diallo', nom: 'Petit-Diallo',
    installation: '2027-01-03',
    membres: [
      { id: 'emma', prenom: 'Emma', de: 'd\u2019Emma', role: 'enfant', genre: 'f', age: 8, part: 8, minutes: 40, cachet: { forme: 'rond', couleur: '#1F6F8B' } },
      { id: 'ilyes', prenom: 'Ilyès', de: 'd\u2019Ilyès', role: 'enfant', genre: 'm', age: 10, part: 10, minutes: 50, cachet: { forme: 'hexagone', couleur: '#8A5A0A' } },
      { id: 'jules', prenom: 'Jules', de: 'de Jules', role: 'enfant', genre: 'm', age: 12, part: 12, minutes: 60, cachet: { forme: 'carre', couleur: '#3D4A8F' } },
      { id: 'sophie', prenom: 'Sophie', de: 'de Sophie', role: 'adulte', genre: 'f', age: 40, part: 24, minutes: 30, cachet: { forme: 'ovale', couleur: '#7A3B5E' } },
      { id: 'karim', prenom: 'Karim', de: 'de Karim', role: 'adulte', genre: 'm', age: 44, part: 24, minutes: 30, cachet: { forme: 'ecusson', couleur: '#6B4A2B' } }
    ],
    calendrier: {
      reference: '2027-01-04',
      alternance: ['grande', 'petite'],
      exceptions: { '2027-12-27': 'grande' },
      configurations: {
        grande: { nom: 'Grande Caisse', libelle: 'semaine à cinq', membres: ['emma', 'ilyes', 'jules', 'sophie', 'karim'] },
        petite: { nom: 'Petite Caisse', libelle: 'semaine à trois', membres: ['ilyes', 'sophie', 'karim'] }
      },
      ordreTemoin: ['jules', 'emma', 'ilyes'],
      joursEcole: [1, 2, 3, 4, 5],
      sommeils: []
    },
    reglesMaison: [
      { id: 'RM1', texte: 'On ne tape pas et on n\u2019insulte pas : on dit « Trêve ».', court: 'on ne tape pas' },
      { id: 'RM2', texte: 'Pas d\u2019écran à table.', court: 'pas d\u2019écran à table' },
      { id: 'RM3', texte: 'Chacun son budget d\u2019écran.', court: 'chacun son budget d\u2019écran' },
      { id: 'RM4', texte: 'Un seul rappel.', court: 'un seul rappel' },
      { id: 'RM5', texte: 'Ce qui n\u2019est pas au barème se demande comme avant.', court: 'hors barème, comme avant' }
    ],
    routines: [
      { id: 'emma-matin', personne: 'emma', modele: 'R01', nom: 'Matin', palier: 1, heureFin: '08:05' },
      { id: 'emma-soir', personne: 'emma', modele: 'R02', nom: 'Soir', palier: 1, heureFin: '21:00' },
      { id: 'ilyes-matin', personne: 'ilyes', modele: 'R01', nom: 'Matin', palier: 2, heureFin: '08:05' },
      { id: 'ilyes-devoirs', personne: 'ilyes', modele: 'R03', nom: 'Devoirs', palier: 2, heureFin: '17:30' },
      { id: 'jules-depart', personne: 'jules', modele: 'R04', nom: 'Départ', palier: 3, heureFin: '07:40' },
      { id: 'jules-travail', personne: 'jules', modele: 'R05', nom: 'Travail', palier: 3, heureFin: '20:00' },
      { id: 'sophie-lendemain', personne: 'sophie', modele: 'R08', nom: 'Lendemain prêt', palier: 1, heureFin: '21:00' },
      { id: 'sophie-marche', personne: 'sophie', modele: 'R10', nom: 'Marche de midi', palier: 2, heureFin: '14:00' },
      { id: 'karim-retour', personne: 'karim', modele: 'R09', nom: 'Retour rangé', palier: 2, heureFin: '14:30' },
      { id: 'karim-dos', personne: 'karim', modele: 'R10', nom: 'Dos', palier: 2, heureFin: '20:30' }
    ],
    bareme: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L08', 'L09', 'L10', 'L11', 'L12', 'L14'],
    etals: {
      soir: ['S1', 'S2', 'S3', 'S4'],
      personnel: {
        emma: ['P01', 'P02', 'P05', 'P09', 'P10'],
        ilyes: ['P01', 'P03', 'P04', 'P06', 'P08'],
        jules: ['P01', 'P02', 'P06', 'P07', 'P10'],
        sophie: ['A1', 'A2', 'A3', 'P05', 'P10'],
        karim: ['A1', 'A2', 'A3', 'P05', 'P10']
      },
      commun: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7']
    },
    titulaires: {
      L01: 'emma', L11: 'emma', L03: 'ilyes', L06: 'ilyes', L10: 'jules', L05: 'jules',
      L14: 'sophie', L09: 'sophie', L08: 'sophie', L04: 'sophie', L12: 'karim', L02: 'karim'
    },
    releveInitial: {
      emma: '16 étapes sur 40',
      ilyes: 'Matin : 3 jours sur 5',
      jules: 'Départ : 4 sur 5 ; Travail : 2 sur 5'
    },
    notesBareme: []
  };

  /* Les Morel : mode Libre seulement, état préchargé (dossier, § 8.6). */
  var morel = {
    id: 'morel', nom: 'Morel',
    installation: '2027-01-03',
    membres: [
      { id: 'sacha', prenom: 'Sacha', de: 'de Sacha', role: 'enfant', genre: 'm', age: 8, part: 8, minutes: 40, cachet: { forme: 'rond', couleur: '#1F6F8B' } },
      { id: 'hugo', prenom: 'Hugo', de: 'd\u2019Hugo', role: 'enfant', genre: 'm', age: 11, part: 11, minutes: 55, cachet: { forme: 'carre', couleur: '#3D4A8F' } },
      { id: 'claire', prenom: 'Claire', de: 'de Claire', role: 'adulte', genre: 'f', age: 41, part: 24, minutes: 30, cachet: { forme: 'ovale', couleur: '#7A3B5E' } },
      { id: 'julien', prenom: 'Julien', de: 'de Julien', role: 'adulte', genre: 'm', age: 43, part: 24, joursParSemaine: 5, minutes: 30, cachet: { forme: 'ecusson', couleur: '#6B4A2B' } }
    ],
    calendrier: {
      reference: '2027-01-04',
      alternance: ['caisse'],
      exceptions: {},
      configurations: {
        caisse: { nom: 'La Caisse', libelle: 'semaine à quatre', membres: ['sacha', 'hugo', 'claire', 'julien'] }
      },
      ordreCaissier: ['claire', 'julien', 'sacha', 'hugo'],
      ordreTemoin: ['hugo', 'sacha'],
      joursEcole: [1, 2, 3, 4, 5],
      sommeils: []
    },
    reglesMaison: [
      { id: 'RM1', texte: 'On ne tape pas et on n\u2019insulte pas : on dit « Trêve ».', court: 'on ne tape pas' },
      { id: 'RM2', texte: 'Pas d\u2019écran à table.', court: 'pas d\u2019écran à table' },
      { id: 'RM3', texte: 'Chacun son budget d\u2019écran.', court: 'la règle console' },
      { id: 'RM4', texte: 'Un seul rappel.', court: 'un seul rappel' },
      { id: 'RM5', texte: 'Sablier de manette : tours de 20 minutes.', court: 'le sablier de manette' }
    ],
    routines: [
      { id: 'hugo-depart', personne: 'hugo', modele: 'R04', nom: 'Départ à 7 h 50', palier: 3, heureFin: '07:50' },
      { id: 'hugo-travail', personne: 'hugo', modele: 'R05', nom: 'Travail', palier: 3, heureFin: '20:00' },
      { id: 'sacha-matin', personne: 'sacha', modele: 'R01', nom: 'Matin', palier: 2, heureFin: '08:05' },
      { id: 'sacha-soir', personne: 'sacha', modele: 'R02', nom: 'Soir', palier: 2, heureFin: '20:45' },
      { id: 'claire-lendemain', personne: 'claire', modele: 'R08', nom: 'Lendemain prêt', palier: 3, heureFin: '21:00' },
      { id: 'claire-marche', personne: 'claire', modele: 'R10', nom: 'Marche de midi', palier: 3, heureFin: '14:00' },
      { id: 'julien-retour', personne: 'julien', modele: 'R09', nom: 'Retour rangé', palier: 2, heureFin: '19:30' },
      { id: 'julien-lendemain', personne: 'julien', modele: 'R08', nom: 'Lendemain prêt', palier: 2, heureFin: '21:30' }
    ],
    bareme: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L08', 'L09', 'L10', 'L11', 'L12', 'L14'],
    etals: {
      soir: ['S1', 'S2', 'S3', 'S4'],
      personnel: {
        sacha: ['P01', 'P02', 'P03', 'P05', 'P09'],
        hugo: ['P01', 'P03', 'P04', 'P06', 'P07'],
        claire: ['A1', 'A2', 'A3', 'P05', 'P10'],
        julien: ['A1', 'A2', 'A3', 'P05', 'P10']
      },
      commun: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7']
    },
    titulaires: {
      L01: 'sacha', L02: 'sacha', L06: 'sacha', L03: 'hugo', L05: 'hugo', L10: 'hugo',
      L14: 'claire', L12: 'claire', L09: 'claire', L08: 'claire', L04: 'julien', L11: 'julien'
    },
    releveInitial: {
      hugo: 'Départ : 3 sur 5 ; Travail : 2 sur 5',
      sacha: 'Matin : 2 jours sur 5 ; Soir : 3 sur 5'
    },
    notesBareme: ['Argent de poche : forfait fixe, hors comptoir — signé Claire et Julien.'],
    /* État préchargé : dimanche 31 janvier 2027, quatrième semaine, avant le Marché. */
    precharge: {
      date: '2027-01-31', moment: 'soir',
      bourses: { hugo: 44, sacha: 38, claire: 30, julien: 22 },
      caisses: { caisse: { solde: 124, visee: 'C6' } },
      semaine: {
        caissier: 'hugo', temoin: 'sacha',
        briques: { hugo: 11, sacha: 6, claire: 26, julien: 14 },
        lignesFaites: { hugo: 6, sacha: 4, claire: 5, julien: 5 },
        galets: { hugo: 0, sacha: 26, claire: 0, julien: 28 },
        rappelsRecus: { hugo: 0, sacha: 4, claire: 0, julien: 1 },
        mercisRecus: { hugo: 0, sacha: 1, claire: 0, julien: 0 },
        parRoutine: {
          'sacha-matin': { brut: [3, 5], critere: [3, 5] },
          'sacha-soir': { brut: [3, 5], critere: [3, 5] },
          'julien-retour': { brut: [4, 5], critere: [4, 5] },
          'julien-lendemain': { brut: [3, 5], critere: [3, 5] }
        }
      },
      routines: {
        'hugo-depart': { semaines: 3, suite: 1 }, 'hugo-travail': { semaines: 3 },
        'sacha-matin': { semaines: 3 }, 'sacha-soir': { semaines: 3, suite: 1 },
        'claire-lendemain': { semaines: 3, suite: 3 }, 'claire-marche': { semaines: 3, suite: 1 },
        'julien-retour': { semaines: 3, suite: 1 }, 'julien-lendemain': { semaines: 3 }
      },
      cumul: {
        rappels: { claire: { sacha: 12, julien: 2 }, julien: { sacha: 1 } },
        deTrop: { claire: 3, julien: 0 },
        resumesLus: { claire: 19, julien: 4 }, resumesDOffice: 5
      },
      levees: [
        { date: '2027-01-21', adulte: 'julien', regle: 'RM3', pour: ['hugo', 'sacha'], horsQuota: false },
        { date: '2027-01-23', adulte: 'julien', regle: 'RM3', pour: ['hugo', 'sacha'], horsQuota: false },
        { date: '2027-01-28', adulte: 'julien', regle: 'RM3', pour: ['hugo', 'sacha'], horsQuota: true }
      ],
      treves: [
        { date: '2027-01-27', ditePar: 'sacha', entre: ['sacha', 'hugo'], objet: 'la manette', reparation: { par: 'hugo', id: 'RP05' } }
      ],
      aVoirDimanche: [
        { id: 'AV1', date: '2027-01-26', sujet: 'L\u2019aspirateur à cinq briques ?', par: 'hugo', tranche: null }
      ],
      carnet: [
        { id: 'M1', date: '2027-01-29', de: 'claire', a: 'sacha', texte: 'Merci Sacha d\u2019avoir mis la table sans que je le demande.', luLe: null }
      ],
      journal: [
        { type: 'note', date: '2027-01-03', detail: 'Inscriptions antérieures : non reprises dans ce démonstrateur.' },
        { type: 'marche', date: '2027-01-24', detail: 'Vote de la Caisse : tournoi de console à quatre (40 briques). Reste 124.', montant: -40, monnaie: 'brique' },
        { type: 'levee', date: '2027-01-21', qui: 'julien', par: 'julien', detail: 'Julien a levé la règle console, jeudi (1ʳᵉ levée de janvier sur 2).' },
        { type: 'levee', date: '2027-01-23', qui: 'julien', par: 'julien', detail: 'Julien a levé la règle console, samedi (2ᵉ levée de janvier sur 2).' },
        { type: 'treve', date: '2027-01-27', qui: 'sacha', par: 'sacha', detail: 'Trêve dite par Sacha, entre Sacha et Hugo. Objet posé : la manette. Réparation choisie par Hugo : prêter l\u2019objet du litige pendant un tour entier.' },
        { type: 'levee', date: '2027-01-28', qui: 'julien', par: 'julien', detail: 'Julien a levé la règle console, jeudi — levée hors quota.', horsQuota: true }
      ]
    }
  };

  /* ------------------------------------------------------------------ */
  /* 3. Chronologie des paliers (dossier, § 8.2) — source des états de saut */
  /* ------------------------------------------------------------------ */

  /* Chaque jalon : palier, date du lundi d'effet, et selon le cas demi, retour, droit.
     « acquis » est daté du dimanche du Marché. */
  var chronologie = {
    'emma-matin': [
      { palier: 1, le: '2027-01-04' }, { palier: 2, le: '2027-03-01' },
      { palier: 1, le: '2027-03-15', retour: true }, { palier: 2, le: '2027-04-12', demi: true },
      { palier: 2, le: '2027-05-10' }, { palier: 3, le: '2027-10-25' },
      { palier: 4, le: '2027-12-06', droit: 'D06' }],
    'emma-soir': [
      { palier: 1, le: '2027-01-04' }, { palier: 2, le: '2027-03-01' }, { palier: 3, le: '2027-04-12' },
      { palier: 4, le: '2027-05-24', droit: 'D01' }, { palier: 5, le: '2027-07-11' }],
    'ilyes-matin': [
      { palier: 2, le: '2027-01-04' }, { palier: 3, le: '2027-01-25' },
      { palier: 4, le: '2027-02-15', droit: 'D02' }, { palier: 5, le: '2027-03-14' }],
    'ilyes-devoirs': [
      { palier: 2, le: '2027-01-04' }, { palier: 3, le: '2027-02-08' },
      { palier: 4, le: '2027-03-29', droit: 'D04' }, { palier: 5, le: '2027-04-25' }],
    'ilyes-sac': [
      { palier: 2, le: '2027-03-15' }, { palier: 3, le: '2027-04-05' },
      { palier: 4, le: '2027-04-26', droit: 'D11' }, { palier: 5, le: '2027-05-23' }],
    'jules-depart': [
      { palier: 3, le: '2027-01-04' }, { palier: 4, le: '2027-02-15', droit: 'D07' }, { palier: 5, le: '2027-04-04' }],
    'jules-travail': [
      { palier: 3, le: '2027-01-04' }, { palier: 4, le: '2027-05-24', droit: 'D05', sortie: true }, { palier: 5, le: '2027-09-19' }],
    'sophie-lendemain': [
      { palier: 1, le: '2027-01-04' }, { palier: 2, le: '2027-01-18' }, { palier: 3, le: '2027-02-08' },
      { palier: 4, le: '2027-03-01', droit: 'D10' }, { palier: 5, le: '2027-03-28' }],
    'sophie-marche': [
      { palier: 2, le: '2027-01-04' }, { palier: 3, le: '2027-01-25' },
      { palier: 4, le: '2027-04-05', droit: 'D12' }, { palier: 5, le: '2027-05-02' }],
    'karim-retour': [
      { palier: 2, le: '2027-01-04' }, { palier: 3, le: '2027-01-25' },
      { palier: 4, le: '2027-02-22', droit: 'D10' }, { palier: 5, le: '2027-03-21' }],
    'karim-dos': [
      { palier: 2, le: '2027-01-04' }, { palier: 1, le: '2027-01-11', retour: true },
      { palier: 2, le: '2027-01-25', demi: true }, { palier: 2, le: '2027-02-08' },
      { palier: 3, le: '2027-03-15' }, { palier: 4, le: '2027-08-16', droit: 'D13' }, { palier: 5, le: '2027-09-12' }]
  };

  /* ------------------------------------------------------------------ */
  /* 4. États de saut (dossier, § 8.3)                                   */
  /* ------------------------------------------------------------------ */

  var mercisSemaine1 = [
    { id: 'M1', date: '2027-01-06', de: 'sophie', a: 'karim', texte: 'Merci Karim d\u2019avoir pris le coucher ce soir.', luLe: '2027-01-10' },
    { id: 'M2', date: '2027-01-07', de: 'emma', a: 'ilyes', texte: 'Merci Ilyès pour mon cartable. T\u2019es pas que le chef de la maison.', luLe: '2027-01-10' },
    { id: 'M3', date: '2027-01-08', de: 'ilyes', a: 'emma', texte: 'Merci Emma de m\u2019avoir prêté tes feutres pour mon exposé.', luLe: '2027-01-10' }
  ];
  var titulairesGrande = {
    L03: 'ilyes', L12: 'sophie', L01: 'sophie', L14: 'karim', L02: 'karim', L05: 'karim', L08: 'karim',
    L06: 'emma', L11: 'emma', L10: 'jules', L04: 'jules'
  };
  var nouvelleRoutineSac = { id: 'ilyes-sac', personne: 'ilyes', modele: 'R07', nom: 'Sac de sport', palier: 2, heureFin: '20:00', jours: [2, 4] };

  var sauts = {
    'ES-M3': {
      libelle: 'jeudi 4 mars 2027, matin',
      date: '2027-03-04', moment: 'matin',
      bourses: { emma: 30, ilyes: 50, jules: 48, sophie: 40, karim: 33 },
      caisses: { grande: { solde: 6, visee: 'C6' }, petite: { solde: 5, visee: 'C6' } },
      semaine: {
        titulaires: titulairesGrande,
        briques: { emma: 3, ilyes: 4, jules: 5, sophie: 9, karim: 10 },
        lignesFaites: { emma: 2, ilyes: 2, jules: 2, sophie: 3, karim: 2 },
        galets: { emma: 8, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
        parRoutine: {
          'emma-matin': { brut: [0, 3], critere: [0, 2], zeros: 3 },
          'emma-soir': { brut: [2, 3], critere: [2, 2], zeros: 1 }
        }
      },
      jour: { routines: { 'emma-matin': { bloc: 0, tard: true, touche: true, galets: 0 } }, geste: true },
      routines: {
        'emma-matin': { semaines: 0 }, 'emma-soir': { semaines: 0 },
        'ilyes-matin': { semaines: 2, suite: 2 }, 'ilyes-devoirs': { semaines: 3 },
        'jules-depart': { semaines: 1, suite: 1 }, 'jules-travail': { semaines: 4 },
        'sophie-lendemain': { semaines: 0 }, 'sophie-marche': { semaines: 5 },
        'karim-retour': { semaines: 1, suite: 1 }, 'karim-dos': { semaines: 3 }
      },
      carnet: mercisSemaine1
    },
    'ES-M4': {
      libelle: 'lundi 12 avril 2027, matin',
      date: '2027-04-12', moment: 'matin',
      bourses: { emma: 38, ilyes: 48, jules: 60, sophie: 39, karim: 52 },
      caisses: { grande: { solde: 42, visee: 'C7' }, petite: { solde: 184, visee: 'C6' } },
      semaine: { titulaires: titulairesGrande },
      routinesAjoutees: [nouvelleRoutineSac],
      routines: {
        'emma-matin': { semaines: 0 }, 'emma-soir': { semaines: 0 },
        'ilyes-devoirs': { semaines: 2, suite: 2 }, 'ilyes-sac': { semaines: 1, suite: 1 },
        'jules-travail': { semaines: 7 }, 'sophie-marche': { semaines: 1, suite: 1 }, 'karim-dos': { semaines: 4 }
      },
      carnet: mercisSemaine1
    },
    'ES-M5': {
      libelle: 'dimanche 16 mai 2027, soir',
      date: '2027-05-16', moment: 'soir',
      bourses: { emma: 34, ilyes: 36, jules: 52, sophie: 15, karim: 28 },
      caisses: { grande: { solde: 178, visee: 'C7' }, petite: { solde: 100, visee: 'C5' } },
      semaine: {
        titulaires: titulairesGrande,
        galets: { emma: 12, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
        parRoutine: { 'emma-matin': { brut: [3, 5], critere: [3, 4], zeros: 2 } }
      },
      routinesAjoutees: [nouvelleRoutineSac],
      routines: {
        'emma-matin': { semaines: 0 }, 'emma-soir': { semaines: 2, suite: 1 },
        'ilyes-sac': { semaines: 2, suite: 2 }, 'jules-travail': { semaines: 9 }, 'karim-dos': { semaines: 8 },
        'ilyes-matin': { controles: [{ le: '2027-04-18', resultat: 'tenu' }, { le: '2027-05-16', resultat: null }] }
      },
      carnet: mercisSemaine1
    },
    'ES-M6': {
      libelle: 'dimanche 13 juin 2027, soir',
      date: '2027-06-13', moment: 'soir',
      bourses: { emma: 46, ilyes: 16, jules: 0, sophie: 0, karim: 17 },
      caisses: { grande: { solde: 334, visee: 'C7' }, petite: { solde: 96, visee: 'C6' } },
      semaine: {
        titulaires: titulairesGrande,
        galets: { emma: 16, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
        mercisRecus: { emma: 0, ilyes: 0, jules: 0, sophie: 0, karim: 1 },
        parRoutine: { 'emma-matin': { brut: [4, 5], critere: [4, 4], zeros: 1 } }
      },
      routinesAjoutees: [nouvelleRoutineSac],
      etalsFermes: { jules: { le: '2027-05-16', motif: 'sortie' } },
      routines: {
        'emma-matin': { semaines: 2 }, 'emma-soir': { semaines: 1, suite: 1 },
        'jules-travail': { semaines: 1 }, 'karim-dos': { semaines: 12 },
        'ilyes-matin': { controles: [{ le: '2027-04-18', resultat: 'tenu' }, { le: '2027-05-16', resultat: 'tenu' }] }
      },
      carnet: mercisSemaine1.concat([
        { id: 'M4', date: '2027-06-12', de: 'jules', a: 'karim', texte: 'Merci Karim d\u2019être venu me chercher à 23 h sans faire de commentaire.', luLe: null }
      ])
    },
    'ES-M7': {
      libelle: 'dimanche 11 juillet 2027, soir',
      date: '2027-07-11', moment: 'soir',
      bourses: { emma: 30, ilyes: 16, jules: 0, sophie: 0, karim: 20 },
      caisses: { grande: { solde: 10, visee: null }, petite: { solde: 12, visee: null } },
      semaine: {
        titulaires: titulairesGrande,
        galets: { emma: 12, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
        parRoutine: { 'emma-matin': { brut: [3, 5], critere: [3, 4], zeros: 2 } }
      },
      routinesAjoutees: [nouvelleRoutineSac],
      etalsFermes: { jules: { le: '2027-05-16', motif: 'sortie' } },
      routines: {
        'emma-matin': { semaines: 4 }, 'emma-soir': { semaines: 3, suite: 3 },
        'jules-travail': { semaines: 3 }, 'karim-dos': { semaines: 16 },
        'ilyes-matin': { controles: [{ le: '2027-04-18', resultat: 'tenu' }, { le: '2027-05-16', resultat: 'tenu' }] }
      },
      sorties: [],
      carnet: mercisSemaine1.concat([
        { id: 'M4', date: '2027-06-12', de: 'jules', a: 'karim', texte: 'Merci Karim d\u2019être venu me chercher à 23 h sans faire de commentaire.', luLe: '2027-06-13' }
      ])
    },
    'ES-M10': {
      libelle: 'dimanche 17 octobre 2027, soir',
      date: '2027-10-17', moment: 'soir',
      bourses: { emma: 26, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
      caisses: { grande: { solde: 10, visee: null }, petite: { solde: 12, visee: null } },
      semaine: {
        titulaires: titulairesGrande,
        galets: { emma: 16, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
        parRoutine: { 'emma-matin': { brut: [4, 5], critere: [4, 4], zeros: 1 } }
      },
      routinesAjoutees: [nouvelleRoutineSac],
      etalsFermes: {
        jules: { le: '2027-05-16', motif: 'sortie' },
        ilyes: { le: '2027-10-04', motif: 'acquis' },
        sophie: { le: '2027-10-04', motif: 'acquis' },
        karim: { le: '2027-10-04', motif: 'acquis' }
      },
      routines: { 'emma-matin': { semaines: 11, suite: 1 } },
      sorties: [
        { date: '2027-10-02', config: 'grande', ligne: 'C4', choisieLe: '2027-09-19' },
        { date: '2027-10-30', config: 'grande', ligne: 'C5', choisieLe: '2027-10-03' }
      ],
      carnet: mercisSemaine1.concat([
        { id: 'M4', date: '2027-06-12', de: 'jules', a: 'karim', texte: 'Merci Karim d\u2019être venu me chercher à 23 h sans faire de commentaire.', luLe: '2027-06-13' }
      ])
    },
    'ES-M12': {
      libelle: 'dimanche 2 janvier 2028, soir',
      date: '2028-01-02', moment: 'soir',
      bourses: { emma: 14, ilyes: 0, jules: 0, sophie: 0, karim: 0 },
      caisses: { grande: { solde: 10, visee: null }, petite: { solde: 12, visee: null } },
      semaine: { titulaires: titulairesGrande },
      routinesAjoutees: [nouvelleRoutineSac],
      etalsFermes: {
        jules: { le: '2027-05-16', motif: 'sortie' },
        ilyes: { le: '2027-10-04', motif: 'acquis' },
        sophie: { le: '2027-10-04', motif: 'acquis' },
        karim: { le: '2027-10-04', motif: 'acquis' }
      },
      routines: { 'emma-matin': { semaines: 2, suite: 1 } },
      sorties: [],
      carnet: mercisSemaine1.concat([
        { id: 'M4', date: '2027-06-12', de: 'jules', a: 'karim', texte: 'Merci Karim d\u2019être venu me chercher à 23 h sans faire de commentaire.', luLe: '2027-06-13' }
      ])
    }
  };

  /* ------------------------------------------------------------------ */
  /* 5. Scénario du mode Récit (dossier, § 7)                            */
  /* ------------------------------------------------------------------ */

  function etapes(routine, ids) {
    return ids.map(function (id) { return { type: 'ETAPE_FAITE', routine: routine, etape: id }; });
  }
  function tard(routine, id) { return { type: 'ETAPE_FAITE', routine: routine, etape: id, aLHeure: false }; }
  function rappel(routine, par) { return { type: 'RAPPEL_DONNE', routine: routine, par: par }; }
  function bloc(routine) { return { type: 'BLOC_DECLARE', routine: routine }; }
  function ligne(l, par) { return { type: 'LIGNE_FAITE', ligne: l, par: par }; }
  function echange(qui, etal, l) { return { type: 'ECHANGE', qui: qui, etal: etal, ligne: l }; }
  function moment(m) { return { type: 'MOMENT', moment: m }; }
  function jours(routine, n, cosignePar, options) {
    var e = { type: 'JOURS_DECLARES', routine: routine, jours: n, cosignePar: cosignePar };
    if (options) { Object.keys(options).forEach(function (k) { e[k] = options[k]; }); }
    return e;
  }
  function parts(ids) {
    return ids.map(function (id) { return { type: 'PART_DECLAREE', qui: id, tenue: true }; });
  }
  function aplatir(liste) {
    var r = [];
    liste.forEach(function (x) { if (Array.isArray(x)) { r = r.concat(aplatir(x)); } else { r.push(x); } });
    return r;
  }
  var JOUR = { type: 'JOUR_SUIVANT' };
  var MARCHE = { type: 'MARCHE_OUVERT' };
  var CLOS = { type: 'MARCHE_CLOS' };
  var PALIERS = { type: 'PALIERS_APPLIQUES' };
  function etapeMarche(n) { return { type: 'MARCHE_ETAPE', etape: n }; }
  var LES_CINQ = ['emma', 'ilyes', 'jules', 'sophie', 'karim'];
  var LES_TROIS = ['ilyes', 'sophie', 'karim'];

  /* Les résumés de semaine (dossier, § 7 ; « résumés lus » ajoutés par le démonstrateur). */
  var resumes = {
    R21: { type: 'SEMAINE_RESUMEE',
      routines: {
        'ilyes-matin': { galets: 20, brut: [5, 5], critere: [5, 5] },
        'ilyes-devoirs': { galets: 14, brut: [3, 5], critere: [3, 5] },
        'sophie-lendemain': { galets: 18, brut: [18, 20], critere: [18, 20] },
        'sophie-marche': { galets: 16, brut: [4, 5], critere: [4, 5] },
        'karim-retour': { galets: 20, brut: [5, 5], critere: [5, 5] },
        'karim-dos': { galets: 14, brut: [14, 20], critere: [14, 20] } },
      briques: { ilyes: { brutes: 13, lignes: 8 }, sophie: { brutes: 24, lignes: 5 }, karim: { brutes: 30, lignes: 4 } },
      parLigne: { L16: 12 },
      rappels: [{ par: 'karim', a: 'ilyes', routine: 'ilyes-devoirs', n: 3 }],
      resumesLus: { sophie: 3, karim: 3 } },
    R23: { type: 'SEMAINE_RESUMEE',
      routines: {
        'emma-matin': { galets: 12, brut: [12, 16], critere: [12, 16] },
        'emma-soir': { galets: 12, brut: [12, 16], critere: [12, 16] },
        'ilyes-matin': { galets: 18, brut: [4, 5], critere: [4, 5] },
        'ilyes-devoirs': { galets: 14, brut: [3, 5], critere: [3, 5] },
        'sophie-lendemain': { galets: 16, brut: [4, 5], critere: [4, 5] },
        'sophie-marche': { galets: 16, brut: [4, 5], critere: [4, 5] },
        'karim-retour': { galets: 20, brut: [5, 5], critere: [5, 5] },
        'karim-dos': { galets: 16, brut: [16, 20], critere: [16, 20] } },
      briques: { emma: { brutes: 8, lignes: 4 }, ilyes: { brutes: 10, lignes: 5 }, jules: { brutes: 12, lignes: 5 },
        sophie: { brutes: 25, lignes: 4 }, karim: { brutes: 25, lignes: 8 } },
      rappels: [
        { par: 'karim', a: 'emma', routine: 'emma-soir', n: 3 },
        { par: 'sophie', a: 'emma', routine: 'emma-matin', n: 1 },
        { par: 'sophie', a: 'ilyes', routine: 'ilyes-matin', n: 1 },
        { par: 'karim', a: 'ilyes', routine: 'ilyes-devoirs', n: 2 }],
      echanges: [{ qui: 'emma', etal: 'soir', ligne: 'S2' }, { qui: 'emma', etal: 'soir', ligne: 'S4' }],
      resumesLus: { sophie: 3, karim: 2 } },
    R24: { type: 'SEMAINE_RESUMEE',
      routines: {
        'ilyes-devoirs': { galets: 18, brut: [4, 5], critere: [4, 5] },
        'sophie-lendemain': { galets: 20, brut: [5, 5], critere: [5, 5] },
        'karim-dos': { galets: 16, brut: [8, 10], critere: [8, 10] } },
      briques: { ilyes: { brutes: 10, lignes: 10 }, sophie: { brutes: 26, lignes: 5 }, karim: { brutes: 24, lignes: 3 } },
      rappels: [{ par: 'karim', a: 'ilyes', routine: 'ilyes-devoirs', n: 1 }],
      resumesLus: { sophie: 4, karim: 2 } },
    R26: { type: 'SEMAINE_RESUMEE',
      routines: {
        'emma-matin': { galets: 4, brut: [1, 1], critere: [1, 1] },
        'emma-soir': { galets: 8, brut: [2, 2], critere: [2, 2] },
        'karim-dos': { galets: 16, brut: [4, 5], critere: [4, 5] } },
      briques: { emma: { brutes: 5, lignes: 4 }, ilyes: { brutes: 6, lignes: 3 }, jules: { brutes: 7, lignes: 3 },
        sophie: { brutes: 15, lignes: 3 }, karim: { brutes: 13, lignes: 3 } },
      resumesLus: { sophie: 2, karim: 1 } },
    R27: { type: 'SEMAINE_RESUMEE',
      routines: { 'karim-dos': { galets: 16, brut: [4, 5], critere: [4, 5] } },
      briques: { ilyes: { brutes: 10, lignes: 5 }, sophie: { brutes: 26, lignes: 5 }, karim: { brutes: 25, lignes: 4 } },
      resumesLus: { sophie: 3, karim: 2 } }
  };

  /*
   * Un pas : n, date (affichage), ecran, vue (ce que l'interface ouvre), legende, replique,
   * depart (état de saut éventuel), evenements (joués jusqu'à l'instant montré),
   * apres (joués en quittant le pas : la fin du Marché, quand le pas montre un Marché en cours).
   */
  var pas = [
    { n: 1, titre: 'J0 — l\u2019installation', vue: { ecran: 'regles', onglet: 'reglages' },
      legende: 'Les cinq sont à table ; Sophie présente le comptoir. Trois monnaies, pas d\u2019argent, pas d\u2019amende, fermeture dans un an.',
      replique: '« Tu contresignes Karim et moi. »',
      evenements: [] },
    { n: 2, titre: 'J0 — l\u2019Ardoise', vue: { ecran: 'ardoise' },
      legende: 'Chacun a ses routines, son réglage, sa part ; sur l\u2019Ardoise s\u2019affiche la date de fermeture.',
      replique: '« Et quand ils sont pas là, j\u2019ai quoi, moi ? — Une Caisse à trois. »',
      evenements: [] },
    { n: 3, titre: 'Lundi 4, matin', vue: { ecran: 'ardoise', qui: 'emma' },
      legende: '7 h 10 : Sophie pose le pictogramme « habillée » et ne dit rien. Emma lâche quatre galets dans son bocal ; Ilyès, prêt à 8 h 04, touche son bloc.',
      evenements: aplatir([JOUR, etapes('emma-matin', ['habille', 'bol', 'dents', 'sac']), bloc('ilyes-matin')]) },
    { n: 4, titre: 'Lundi 4, soir', vue: { ecran: 'comptoir', qui: 'emma', onglet: 'soir' },
      legende: 'Emma fait trois étapes sur quatre, au lit à 21 h 05. Au petit étal, elle échange 4 galets contre l\u2019histoire lue à deux.',
      evenements: aplatir([
        moment('journee'), bloc('sophie-marche'), bloc('karim-retour'),
        moment('soir'), bloc('karim-dos'), bloc('ilyes-devoirs'),
        ligne('L01', 'emma'), ligne('L12', 'karim'), ligne('L03', 'ilyes'), ligne('L05', 'jules'), ligne('L04', 'sophie'),
        rappel('emma-soir', 'karim'), etapes('emma-soir', ['agenda', 'douche', 'pyjama']), tard('emma-soir', 'lit'),
        echange('emma', 'soir', 'S2'),
        etapes('sophie-lendemain', ['repas', 'sac', 'cles', 'ordi']),
        { type: 'RESUME_LU', par: 'sophie' }]) },
    { n: 5, titre: 'Mardi 5', vue: { ecran: 'ardoise', qui: 'ilyes' },
      legende: 'Emma : 3 le matin, 4 le soir. Ilyès tente de négocier le garage.',
      replique: '« C\u2019est pas au barème. Propose-le dimanche. »',
      evenements: aplatir([
        JOUR, rappel('emma-matin', 'sophie'), etapes('emma-matin', ['habille', 'bol', 'dents']), tard('emma-matin', 'sac'),
        bloc('ilyes-matin'), moment('journee'), bloc('sophie-marche'), bloc('karim-retour'),
        moment('soir'), rappel('ilyes-devoirs', 'karim'), bloc('ilyes-devoirs'),
        { type: 'A_VOIR_DIMANCHE', sujet: 'Ranger le garage : un chantier ?', par: 'ilyes' },
        ligne('L01', 'emma'), ligne('L12', 'karim'), ligne('L03', 'ilyes'), ligne('L08', 'sophie'), ligne('L02', 'karim'),
        etapes('emma-soir', ['agenda', 'douche', 'pyjama', 'lit']),
        etapes('sophie-lendemain', ['repas', 'sac', 'cles']), tard('sophie-lendemain', 'ordi'),
        { type: 'RESUME_LU', par: 'sophie' }]) },
    { n: 6, titre: 'Mercredi 6, 18 h 45', vue: { ecran: 'comptoir', qui: 'emma', onglet: 'soir' },
      legende: 'Quatre galets le matin, puis Emma en échange 5 contre dix minutes de bataille avec Karim. Jules passe l\u2019aspirateur : 3 briques.',
      evenements: aplatir([
        JOUR, etapes('emma-matin', ['habille', 'bol', 'dents', 'sac']),
        rappel('ilyes-matin', 'sophie'), bloc('ilyes-matin'), moment('journee'), bloc('karim-retour'),
        ligne('L10', 'jules'), ligne('L05', 'jules'), moment('soir'), echange('emma', 'soir', 'S3')]) },
    { n: 7, titre: 'Mercredi 6, soir', vue: { ecran: 'ardoise', qui: 'sophie' },
      legende: 'Emma refuse la douche et hurle ; Sophie montre le pictogramme une fois. Deux étapes sur quatre ; la partie de cartes, déjà jouée, n\u2019est pas remise en cause.',
      replique: '« Pas de galet de douche ce soir. On n\u2019en parle plus. »',
      evenements: aplatir([
        bloc('ilyes-devoirs'), ligne('L01', 'emma'), ligne('L03', 'ilyes'), ligne('L06', 'ilyes'), ligne('L04', 'sophie'), ligne('L09', 'sophie'),
        rappel('emma-soir', 'sophie'), etapes('emma-soir', ['agenda', 'pyjama']), tard('emma-soir', 'lit'),
        etapes('sophie-lendemain', ['repas', 'sac', 'cles', 'ordi']),
        { type: 'MERCI_ECRIT', de: 'sophie', a: 'karim', texte: 'Merci Karim d\u2019avoir pris le coucher ce soir.' },
        { type: 'RESUME_LU', par: 'karim' }]) },
    { n: 8, titre: 'Jeudi 7, matin', vue: { ecran: 'carnet', qui: 'ilyes' },
      legende: 'Ilyès, sans qu\u2019on lui demande rien, refait le cartable d\u2019Emma. Aucun bouton n\u2019existe pour le payer.',
      replique: '« Et ça, ça vaut combien ? — Ça ne passe pas par le comptoir. »',
      evenements: aplatir([
        JOUR, rappel('emma-matin', 'sophie'), etapes('emma-matin', ['habille', 'bol', 'sac']), bloc('ilyes-matin')]) },
    { n: 9, titre: 'Jeudi 7, 18 h 35', vue: { ecran: 'ardoise', qui: 'jules', dialogue: { type: 'sablier', qui: 'jules' } },
      legende: 'Le sablier de Jules a sonné à 18 h 10 ; à 18 h 35 il est toujours sur son téléphone. Vingt-cinq minutes de trop : demain, il lui en reste trente-cinq.',
      replique: '« T\u2019es pas mon père. — Non. Et ce n\u2019est pas ma règle : tu l\u2019as signée dimanche. »',
      evenements: aplatir([
        moment('journee'), bloc('sophie-marche'), bloc('karim-retour'), moment('soir'),
        { type: 'ECRAN_UTILISE', qui: 'jules', minutes: 85, lancePar: 'jules' }]) },
    { n: 10, titre: 'Jeudi 7, soir', vue: { ecran: 'carnet', qui: 'emma' },
      legende: 'Emma dicte un mot dans le Carnet. Trois étapes ce soir.',
      replique: '« Merci Ilyès pour mon cartable. T\u2019es pas que le chef de la maison. »',
      evenements: aplatir([
        bloc('ilyes-devoirs'), rappel('karim-dos', 'sophie'), bloc('karim-dos'),
        ligne('L01', 'emma'), ligne('L12', 'karim'), ligne('L03', 'ilyes'), ligne('L02', 'karim'), ligne('L08', 'sophie'),
        { type: 'MERCI_ECRIT', de: 'emma', a: 'ilyes', texte: 'Merci Ilyès pour mon cartable. T\u2019es pas que le chef de la maison.' },
        rappel('emma-soir', 'karim'), etapes('emma-soir', ['agenda', 'douche', 'pyjama']), tard('emma-soir', 'lit'),
        etapes('sophie-lendemain', ['repas', 'sac', 'cles']), tard('sophie-lendemain', 'ordi'),
        { type: 'RESUME_LU', par: 'sophie' }]) },
    { n: 11, titre: 'Vendredi 8', vue: { ecran: 'ardoise', qui: 'emma' },
      legende: 'Emma : 4 et 4, sans un mot de Sophie entre 7 h 10 et 8 h 05. Ilyès : deux rappels aux devoirs, zéro galet.',
      replique: '« Chaussures aux pieds à 8 h 01. »',
      evenements: aplatir([
        JOUR, etapes('emma-matin', ['habille', 'bol', 'dents', 'sac']), bloc('ilyes-matin'),
        moment('journee'), bloc('karim-retour'), moment('soir'),
        rappel('ilyes-devoirs', 'karim'), rappel('ilyes-devoirs', 'karim'), bloc('ilyes-devoirs'),
        ligne('L01', 'emma'), ligne('L05', 'jules'),
        { type: 'MERCI_ECRIT', de: 'ilyes', a: 'emma', texte: 'Merci Emma de m\u2019avoir prêté tes feutres pour mon exposé.' },
        etapes('emma-soir', ['agenda', 'douche', 'pyjama', 'lit']),
        etapes('sophie-lendemain', ['sac', 'cles', 'ordi'])]) },
    { n: 12, titre: 'Vendredi 8, 19 h 42', vue: { ecran: 'ardoise', qui: 'jules', dialogue: { type: 'sablier', qui: 'karim' } },
      legende: 'Karim regarde des vidéos ; Jules, Témoin, lance le sablier adulte sans rien dire. Quarante-deux minutes.',
      replique: '« Douze de trop. — Douze. Demain j\u2019en ai dix-huit. Bien vu. »',
      evenements: [{ type: 'ECRAN_UTILISE', qui: 'karim', minutes: 42, lancePar: 'jules' }] },
    { n: 13, titre: 'Samedi 9', vue: { ecran: 'comptoir', qui: 'emma', onglet: 'personnel' },
      legende: 'Emma échange 10 galets contre un coucher retardé de 20 minutes. Elle prépare une salade de carottes avec Sophie : 3 briques.',
      evenements: aplatir([
        JOUR, moment('journee'), echange('emma', 'personnel', 'P01'),
        ligne('L11', 'emma'), ligne('L01', 'emma'), ligne('L14', 'sophie'), ligne('L10', 'jules'), ligne('L06', 'ilyes'),
        { type: 'RESUME_LU', par: 'karim' }]) },

    /* Le premier Marché */
    { n: 14, titre: 'Dimanche 10 — Marché, le Carnet', vue: { ecran: 'marche', qui: 'emma' },
      legende: 'Premier Marché ; Emma est caissière, aidée par Sophie. On lit le Carnet : trois mercis, aucun total.',
      evenements: [JOUR, moment('soir'), MARCHE] },
    { n: 15, titre: 'Marché — les relevés', vue: { ecran: 'marche', qui: 'karim', releve: 'karim' },
      legende: 'Chacun dit son relevé ; les adultes commencent par ce qu\u2019ils n\u2019ont pas tenu. Jules déclare sa semaine, Sophie cosigne.',
      replique: '« Ce que je n\u2019ai pas tenu : mon dos, trois jours sur cinq, et douze minutes vendredi. »',
      evenements: [
        etapeMarche(2),
        { type: 'RELEVE_CONTRESIGNE', adulte: 'karim', par: 'jules' },
        { type: 'RELEVE_CONTRESIGNE', adulte: 'sophie', par: 'jules' },
        jours('jules-depart', 5, 'sophie'), jours('jules-travail', 3, 'sophie')] },
    { n: 16, titre: 'Marché — la Caisse et le vote', vue: { ecran: 'marche', qui: 'emma' },
      legende: 'Grande Caisse : 82 briques pour un objectif de 78. Vote : crêpes ce soir (25) ; reste 57, on vise la piscine.',
      evenements: [
        etapeMarche(3),
        { type: 'VOTE_CAISSE', ligne: 'C1', pour: LES_CINQ, contre: [], date: '2027-01-10' },
        { type: 'VISEE_CHOISIE', ligne: 'C5' }] },
    { n: 17, titre: 'Marché — les échanges', vue: { ecran: 'marche', qui: 'ilyes' },
      legende: 'Ilyès échange 20 galets contre une partie de console avec son père.',
      evenements: [etapeMarche(4), echange('ilyes', 'personnel', 'P03')] },
    { n: 18, titre: 'Marché — les paliers', vue: { ecran: 'marche', qui: 'karim' },
      legende: 'Une seule descente : le Dos de Karim, tenu deux jours sur cinq, repasse au pas à pas pour deux semaines. La règle vaut pour les adultes.',
      replique: '« Un palier de moins pour deux semaines. Ta bourse ne bouge pas. »',
      evenements: [etapeMarche(5), PALIERS] },
    { n: 19, titre: 'Marché — règles et propositions', vue: { ecran: 'marche', qui: 'sophie' },
      legende: 'Ratio d\u2019Emma : 42 pour 5, soit 8,4 pour 1. Jules conteste ; Sophie ouvre la fiche d\u2019équité, et le garage d\u2019Ilyès devient un chantier.',
      replique: '« Même maximum : quarante. Tu veux passer au pas à pas ? — Non merci. »',
      evenements: [
        etapeMarche(6),
        { type: 'PROPOSITION_TRANCHEE', id: 'AV1', decision: 'acceptee', signatures: ['sophie', 'karim'], ajoute: { ligne: 'L16', note: 'Ranger le garage — 12 briques au plus' } }] },
    { n: 20, titre: 'Marché — les lignes', vue: { ecran: 'marche', qui: 'emma' },
      legende: 'Le plus jeune d\u2019abord : chacun prend ses lignes. Emma et Jules, qui partent demain, choisissent déjà celles de leur retour.',
      evenements: [
        etapeMarche(7),
        { type: 'LIGNES_CHOISIES', semaine: '2027-01-11',
          titulaires: { L01: 'ilyes', L05: 'ilyes', L16: ['ilyes', 'karim'], L12: 'karim', L14: 'sophie', L08: 'sophie', L09: 'sophie', L04: 'sophie' } },
        { type: 'LIGNES_CHOISIES', semaine: '2027-01-18',
          titulaires: { L06: 'emma', L11: 'emma', L10: 'jules', L04: 'jules' } }],
      apres: [CLOS] },

    /* Le mois 1 */
    { n: 21, titre: 'Dimanche 17 janvier — semaine à trois', vue: { ecran: 'marche', qui: 'ilyes' },
      legende: 'Semaine à trois : garage rangé à deux, 6 briques chacun. Petite Caisse : 67 ; une soirée kebab maison et match (40), reste 27.',
      replique: '« Ce qu\u2019on y met à trois, on le dépense à trois. »',
      evenements: [
        JOUR, resumes.R21, MARCHE, etapeMarche(2),
        { type: 'RELEVE_CONTRESIGNE', adulte: 'sophie', par: 'ilyes' },
        { type: 'RELEVE_CONTRESIGNE', adulte: 'karim', par: 'ilyes' },
        etapeMarche(3),
        { type: 'VOTE_CAISSE', ligne: 'C2', pour: LES_TROIS, contre: [], date: '2027-01-17' }],
      apres: [
        etapeMarche(4), echange('sophie', 'personnel', 'A1'),
        etapeMarche(5), PALIERS, etapeMarche(7),
        { type: 'LIGNES_CHOISIES', semaine: '2027-01-18',
          titulaires: { L03: 'ilyes', L12: 'sophie', L01: 'sophie', L14: 'karim', L02: 'karim', L05: 'karim', L08: 'karim' } },
        CLOS] },
    { n: 22, titre: 'Lundi 18 janvier — la reprise', vue: { ecran: 'ardoise', qui: 'emma' },
      legende: 'Emma revient de chez son père, où rien de tout cela n\u2019existe ; le jour de reprise ne compte pas. Devant la porte, première monnaie de singe.',
      replique: '« Je mets pas mon manteau si j\u2019ai pas un galet. — Le manteau n\u2019est pas au comptoir. Il fait deux degrés. »',
      evenements: aplatir([
        JOUR, rappel('emma-matin', 'sophie'), etapes('emma-matin', ['habille']),
        moment('soir'), rappel('emma-soir', 'karim'), etapes('emma-soir', ['agenda', 'pyjama'])]) },
    { n: 23, titre: 'Dimanche 24 janvier', vue: { ecran: 'escalier', qui: 'emma' },
      legende: 'Semaine dure pour Emma : 27 étapes sur 40, palier 1 maintenu. La Grande Caisse reçoit 80 briques : 137, de quoi payer la piscine (120) ; reste 17.',
      evenements: [
        resumes.R23, MARCHE, etapeMarche(2),
        jours('jules-depart', 5, 'sophie', { repriseTenue: true }),
        jours('jules-travail', 3, 'sophie', { repriseTenue: false }),
        etapeMarche(3),
        { type: 'VOTE_CAISSE', ligne: 'C5', pour: LES_CINQ, contre: [], date: '2027-02-06' }],
      apres: [
        etapeMarche(4), echange('ilyes', 'personnel', 'P06'), echange('jules', 'personnel', 'P01'),
        echange('sophie', 'personnel', 'A3'), echange('karim', 'personnel', 'A2'), echange('karim', 'personnel', 'A3'),
        etapeMarche(5), PALIERS, CLOS] },
    { n: 24, titre: 'Lundi 1ᵉʳ février — le Journal', vue: { ecran: 'journal', qui: 'karim', onglet: 'rappels' },
      legende: 'Jules accuse Karim de tout passer à Ilyès. Karim ouvre le Journal : en quatre semaines, 9 rappels à Ilyès, 6 à Emma, 0 à Jules.',
      replique: '« Ouais. Parce qu\u2019à moi tu me parles pas. — C\u2019est vrai. »',
      evenements: [
        JOUR, resumes.R24, MARCHE, etapeMarche(2),
        jours('ilyes-matin', 5, 'karim'), jours('sophie-marche', 4, 'ilyes'), jours('karim-retour', 5, 'ilyes'),
        etapeMarche(4), echange('ilyes', 'personnel', 'P03'), echange('sophie', 'personnel', 'P05'),
        echange('sophie', 'personnel', 'A1'), echange('karim', 'personnel', 'P10'),
        etapeMarche(5), PALIERS, CLOS, JOUR] },

    /* Le mois 3 */
    { n: 25, titre: 'Jeudi 4 mars — la crise', depart: 'ES-M3', vue: { ecran: 'ardoise', qui: 'emma' },
      legende: 'Passée « par bloc », Emma tient le Soir mais pas le Matin. À 8 h 06, elle renverse son bocal : pas un galet du matin depuis lundi.',
      replique: '« J\u2019ai zéro ! J\u2019y arrive pas ! Avant j\u2019en avais trois ! »',
      evenements: [] },
    { n: 26, titre: 'Dimanche 7 mars — le Matin redescend', vue: { ecran: 'marche', qui: 'emma' },
      legende: 'Un bloc sur cinq : moins de 50 %. Le Matin, et lui seul, redescend d\u2019un palier pour deux semaines.',
      replique: '« Je suis rétrogradée ? — Le Matin redescend. Le Soir, tu le gardes. »',
      evenements: [
        resumes.R26, MARCHE, etapeMarche(2),
        jours('ilyes-matin', 5, 'sophie'), jours('ilyes-devoirs', 3, 'sophie'),
        jours('jules-depart', 5, 'sophie', { repriseTenue: true }),
        jours('jules-travail', 3, 'sophie', { repriseTenue: false }),
        jours('sophie-lendemain', 5, 'emma'), jours('sophie-marche', 3, 'emma'), jours('karim-retour', 5, 'emma'),
        etapeMarche(4), echange('ilyes', 'personnel', 'P01'),
        etapeMarche(5), PALIERS],
      apres: [CLOS] },
    { n: 27, titre: 'Dimanche 14 mars — premier acquis', vue: { ecran: 'escalier', qui: 'ilyes' },
      legende: 'Le Matin d\u2019Ilyès est acquis. Il choisit son droit et prend une nouvelle routine, le Sac de sport.',
      replique: '« Plus personne n\u2019entre dans ma chambre le matin. »',
      evenements: [
        JOUR, resumes.R27, MARCHE, etapeMarche(2),
        jours('ilyes-matin', 5, 'karim', { controle: true }), jours('ilyes-devoirs', 3, 'karim'),
        jours('sophie-lendemain', 5, 'ilyes'), jours('sophie-marche', 4, 'ilyes'), jours('karim-retour', 5, 'ilyes'),
        etapeMarche(4), echange('ilyes', 'personnel', 'P04'), echange('sophie', 'personnel', 'A3'), echange('karim', 'personnel', 'A1'),
        etapeMarche(5), PALIERS, etapeMarche(6),
        { type: 'ROUTINE_AJOUTEE', qui: 'ilyes', modele: 'R07', palier: 2, jours: [2, 4] }],
      apres: [CLOS] },
    { n: 28, titre: 'Lundi 12 avril — le demi-palier', depart: 'ES-M4', vue: { ecran: 'ardoise', qui: 'emma' },
      legende: 'Après 18 puis 17 étapes sur 20, Emma remonte par demi-palier : deux moitiés de 2 galets. Depuis avril, les briques ne se saisissent plus ligne à ligne et le petit étal est fermé.',
      evenements: [
        { type: 'MOITIE_DECLAREE', routine: 'emma-matin', moitie: 1 },
        { type: 'MOITIE_DECLAREE', routine: 'emma-matin', moitie: 2 }] },

    /* Le mois 6 */
    { n: 29, titre: 'Dimanche 16 mai — Jules sort de l\u2019étal', depart: 'ES-M5', vue: { ecran: 'marche', qui: 'jules' },
      legende: 'Jules sort de l\u2019étal : il échange 40 de ses 52 galets contre une nuit avec son copain Nathan, les 12 autres s\u2019éteignent. Son Travail passe directement au palier Relais.',
      replique: '« Gardez vos galets. — D\u2019accord. Tu gardes ta part, les règles et le Marché. »',
      evenements: aplatir([
        MARCHE, etapeMarche(2), parts(LES_CINQ),
        jours('emma-soir', 5, 'sophie', { repriseTenue: true }), jours('ilyes-sac', 2, 'sophie'), jours('karim-dos', 3, 'jules'),
        jours('ilyes-matin', 5, 'karim', { controle: true }),
        etapeMarche(5), PALIERS, { type: 'DROIT_CHOISI', routine: 'emma-soir', droit: 'D01' },
        etapeMarche(6), { type: 'SORTIE_ANTICIPEE', qui: 'jules' },
        echange('jules', 'personnel', 'P06'),
        { type: 'DROIT_CHOISI', routine: 'jules-travail', droit: 'D05' }]),
      apres: [CLOS] },
    { n: 30, titre: 'Dimanche 13 juin — la journée à la mer', depart: 'ES-M6', vue: { ecran: 'marche', qui: 'ilyes' },
      legende: 'Ilyès, caissier, annonce la Grande Caisse ; vote unanime, la journée à la mer (400). Dans le Carnet, un mot de Jules.',
      replique: '« Merci Karim d\u2019être venu me chercher à 23 h sans faire de commentaire. »',
      evenements: aplatir([
        MARCHE, etapeMarche(2), parts(LES_CINQ),
        jours('emma-soir', 5, 'sophie', { repriseTenue: true }),
        jours('jules-travail', 3, 'sophie', { repriseTenue: false }), jours('karim-dos', 3, 'jules'),
        etapeMarche(3), { type: 'VOTE_CAISSE', ligne: 'C7', pour: LES_CINQ, contre: [], date: '2027-06-26' }]),
      apres: [etapeMarche(5), PALIERS, CLOS] },

    /* Le mois 12 */
    { n: 31, titre: 'Dimanche 11 juillet — le Soir d\u2019Emma', depart: 'ES-M7', vue: { ecran: 'escalier', qui: 'emma' },
      legende: 'Le Soir d\u2019Emma est acquis ; sa lumière de lecture devient définitive. Depuis l\u2019été, la Caisse est un calendrier : une sortie par quinzaine.',
      evenements: aplatir([
        MARCHE, etapeMarche(2), parts(LES_CINQ),
        jours('emma-soir', 5, 'sophie', { controle: true, repriseTenue: true }),
        jours('jules-travail', 4, 'karim', { repriseTenue: true }), jours('karim-dos', 3, 'emma'),
        etapeMarche(3), { type: 'SORTIE_QUINZAINE', ligne: 'C4', date: '2027-07-24' },
        etapeMarche(5), PALIERS]),
      apres: [CLOS] },
    { n: 32, titre: 'Dimanche 17 octobre — un seul escalier', depart: 'ES-M10', vue: { ecran: 'escalier', qui: 'emma' },
      legende: 'Aucune nouvelle routine depuis octobre ; les étals ferment à mesure des acquis. Il ne reste qu\u2019un escalier en cours : le Matin d\u2019Emma.',
      evenements: aplatir([MARCHE, etapeMarche(2), parts(LES_CINQ), etapeMarche(5), PALIERS]),
      apres: [CLOS] },
    { n: 33, titre: 'Dimanche 2 janvier 2028 — la fermeture', depart: 'ES-M12', vue: { ecran: 'ardoise' },
      legende: 'Dernier Marché avec registre : le relevé de clôture est aimanté sur le réfrigérateur. Restent le Marché, le Carnet, cinq règles de maison, les droits acquis — et Emma demande encore parfois si « ça compte ».',
      replique: '« Ce n\u2019est plus un jeu qu\u2019on arrête, c\u2019est une aide. »',
      evenements: aplatir([
        MARCHE, etapeMarche(2), parts(LES_CINQ),
        jours('emma-matin', 4, 'sophie'),
        etapeMarche(4), echange('emma', 'personnel', 'P01'),
        etapeMarche(6), { type: 'PROLONGATION', routine: 'emma-matin', mode: 'aide-papier' },
        { type: 'FERMETURE' }]) }
  ];

  var allerA = [
    { libelle: 'J0 — dimanche 3 janvier', pas: 1 },
    { libelle: 'Lundi 4', pas: 3 },
    { libelle: 'Mardi 5', pas: 5 },
    { libelle: 'Mercredi 6', pas: 6 },
    { libelle: 'Jeudi 7', pas: 8 },
    { libelle: 'Vendredi 8', pas: 11 },
    { libelle: 'Samedi 9', pas: 13 },
    { libelle: 'Dimanche 10 — premier Marché', pas: 14 },
    { libelle: 'Mois 1', pas: 21 },
    { libelle: 'Mois 3', pas: 25 },
    { libelle: 'Mois 6', pas: 29 },
    { libelle: 'Mois 12', pas: 33 },
    { libelle: 'Chez les Morel — dimanche 31 janvier 2027 (mode Libre)', famille: 'morel' }
  ];

  var donnees = {
    catalogues: catalogues,
    familles: { 'petit-diallo': petitDiallo, 'morel': morel },
    chronologie: chronologie,
    sauts: sauts,
    resumes: resumes,
    recit: { pas: pas, allerA: allerA }
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = donnees; }
  racine.ComptoirDonnees = donnees;
})(typeof globalThis !== 'undefined' ? globalThis : this);
